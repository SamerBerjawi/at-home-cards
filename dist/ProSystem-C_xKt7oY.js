import { d as je, r as d, bc as Se, E as Ye, j as a, H as u, aE as E, c as ve, B as qe, dQ as Qe, fM as Je, a7 as V, x as Xe, cB as Ne, ap as G, a6 as me, al as ne, ba as es, F as be, d7 as ss, aY as as } from "./cards-D4xllC4t.js";
import { u as ts } from "./pageHeaderContext-GNWPiFKL.js";
import { useSystemHost as ns } from "./useSystemHost-v5N1IO5n.js";
import { t as te, w as L, C as m, T as y, U as I, S as h, a as K, N as ce, L as W, b as S, F as x } from "./systemKit-lDXgGx98.js";
import { readNas as He, nasStorageIds as os, nasGaugeIds as ls, NAS_RATE_IDS as rs, nasHistoryPoints as is, bucketHistory as cs, nasGaugeSpans as ds } from "./nas-CJXnM2sI.js";
import { S as ms } from "./SmoothTab-DQFCTAp1.js";
import { B as We, s as De } from "./BandDial-C8MuoM-C.js";
import { a as Ie, A as Le, l as Me } from "./GaugeChart-BOwF1cGS.js";
import { R as p, a as Z, A as we, U as ue, e as us, E as ps, h as xs, L as hs, s as Ue, b as gs, c as fs, D as oe } from "./storageKit-DJ-0RgN1.js";
import { L as de, S as ze, A as $, C as js, W as bs, P as ks, U as ys, N as vs } from "./LineChart-BwwKeMKu.js";
import { C as N } from "./CpuIcon-4_8a6xVT.js";
import { A as Ns } from "./Analytics01Icon-DBkwonVG.js";
import { P as ws } from "./PackageIcon-BI2ehaJ5.js";
import { w as Cs, C as Ss } from "./CustomPage-CsKQcvEv.js";
import { C as D } from "./index-BlFLw60Q.js";
import { C as Is } from "./Clock01Icon-C3kZ5xpy.js";
import { R as Ls } from "./Refresh01Icon-C5SkETsL.js";
import { L as Ce } from "./Layers01Icon-CpQf5s7M.js";
import { S as $e } from "./Settings02Icon-dh5clwb3.js";
import { R as Ms } from "./RefreshIcon-CI2wbMT6.js";
const Us = [
  ["path", { d: "M12.001 4.00101V20.001", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M20.001 12.001L4.00098 12.001", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], le = [
  ["ellipse", { cx: "12", cy: "5", rx: "8", ry: "3", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M7 10.842C7.60158 11.0229 8.27434 11.1718 9 11.282", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M20 12C20 13.6569 16.4183 15 12 15C7.58172 15 4 13.6569 4 12", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M7 17.842C7.60158 18.0229 8.27434 18.1718 9 18.282", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M20 5V19C20 20.6569 16.4183 22 12 22C7.58172 22 4 20.6569 4 19V5", stroke: "currentColor", strokeWidth: "1.5", key: "4" }]
], $s = [
  ["path", { d: "M13.6656 6.49446H16C18.8284 6.49446 20.2426 6.49446 21.1213 7.37314C22 8.25182 22 9.66603 22 12.4945V14.5C22 17.3284 22 18.7426 21.1213 19.6213C20.2426 20.5 18.8284 20.5 16 20.5H8C5.17157 20.5 3.75736 20.5 2.87868 19.6213C2 18.7426 2 17.3284 2 14.5V8.99183C2 6.65409 2 5.48521 2.61604 4.67881C2.7778 4.46706 2.96706 4.2778 3.17881 4.11604C3.98521 3.5 5.15409 3.5 7.49183 3.5C8.16633 3.5 8.50358 3.5 8.81392 3.60442C8.8976 3.63257 8.97932 3.66623 9.05854 3.70518C9.35239 3.84965 9.59179 4.08719 10.0706 4.56227L10.8483 5.33389C11.4254 5.9066 11.714 6.19295 12.08 6.3437C12.446 6.49446 12.8525 6.49446 13.6656 6.49446Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }]
], M = [
  ["path", { d: "M20.7104 8.70122L21.9186 12.7288C21.9578 12.8592 21.9773 12.9244 21.9879 12.9914L21.9908 13.0118C22 13.079 22 13.147 22 13.2831C22 16.7797 22 18.528 20.9812 19.6669C20.8824 19.7774 20.7774 19.8824 20.6669 19.9812C19.528 21 17.7797 21 14.2831 21H9.71685C6.22026 21 4.47197 21 3.33311 19.9812C3.22259 19.8824 3.11765 19.7774 3.01877 19.6669C2 18.528 2 16.7797 2 13.2831C2 13.147 2 13.079 2.00915 13.0118L2.01215 12.9914C2.02269 12.9244 2.04225 12.8592 2.08136 12.7288L3.28963 8.70122C4.11355 5.95484 4.5255 4.58166 5.5884 3.79083C6.6513 3 8.08495 3 10.9522 3H13.0478C15.9151 3 17.3487 3 18.4116 3.79083C19.4745 4.58166 19.8865 5.95484 20.7104 8.70122Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M2 13H22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M18.125 17H18M14.125 17H14M18.25 17C18.25 17.1381 18.1381 17.25 18 17.25C17.8619 17.25 17.75 17.1381 17.75 17C17.75 16.8619 17.8619 16.75 18 16.75C18.1381 16.75 18.25 16.8619 18.25 17ZM14.25 17C14.25 17.1381 14.1381 17.25 14 17.25C13.8619 17.25 13.75 17.1381 13.75 17C13.75 16.8619 13.8619 16.75 14 16.75C14.1381 16.75 14.25 16.8619 14.25 17Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], Ts = [
  ["path", { d: "M20.1088 3.89124C21.5 5.28249 21.5 7.52166 21.5 12C21.5 16.4783 21.5 18.7175 20.1088 20.1088C18.7175 21.5 16.4783 21.5 12 21.5C7.52166 21.5 5.28249 21.5 3.89124 20.1088C2.5 18.7175 2.5 16.4783 2.5 12C2.5 7.52166 2.5 5.28249 3.89124 3.89124C5.28249 2.5 7.52166 2.5 12 2.5C16.4783 2.5 18.7175 2.5 20.1088 3.89124Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M21.5 12L2.5 12", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 2.5L12 21.5", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }]
], re = [
  ["path", { d: "M8.05653 3.5C2.04493 6.12883 0.629484 14.3347 5.20143 18.8641C9.86407 23.4835 17.9985 21.756 20.5 15.8278", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M20.9063 8.60378C20.3946 7.36853 19.6447 6.24615 18.6993 5.30073C17.7538 4.35531 16.6315 3.60536 15.3962 3.0937C14.034 2.52946 13.3529 2.24733 12.4664 2.79477C12.4333 2.81523 12.3766 2.85309 12.345 2.87587C11.5 3.4854 11.5 4.42922 11.5 6.31686V8.42748C11.5 10.3473 11.5 11.3072 12.0964 11.9036C12.6928 12.5 13.6527 12.5 15.5725 12.5H17.6831C19.5708 12.5 20.5146 12.5 21.1241 11.655C21.1469 11.6234 21.1848 11.5667 21.2052 11.5336C21.7527 10.6471 21.4705 9.966 20.9063 8.60378Z", stroke: "currentColor", strokeWidth: "1.5", key: "1" }]
], Rs = [
  ["path", { d: "M19 9C19.6254 9.81968 20 10.8634 20 12C20 13.1366 19.6254 14.1803 19 15", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16 14.8135V9.18646C16 6.04126 16 4.46866 15.0747 4.0773C14.1494 3.68593 13.0604 4.79793 10.8823 7.02192C9.7544 8.17365 9.11086 8.42869 7.50605 8.42869C6.10259 8.42869 5.40086 8.42869 4.89677 8.77262C3.85036 9.48655 4.00854 10.882 4.00854 12C4.00854 13.118 3.85036 14.5134 4.89677 15.2274C5.40086 15.5713 6.10259 15.5713 7.50605 15.5713C9.11086 15.5713 9.7544 15.8264 10.8823 16.9781C13.0604 19.2021 14.1494 20.3141 15.0747 19.9227C16 19.5313 16 17.9587 16 14.8135Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
];
function Os() {
  const s = je((r) => r.rawStates), e = d.useMemo(() => He(s), [s]), t = e != null, [n, o] = d.useState("24h"), [l, c] = d.useState([]), [v, g] = d.useState([]), [j, k] = d.useState({}), [Q, J] = d.useState(!1), f = ((e == null ? void 0 : e.disks) ?? []).map((r) => r.bay).join(","), T = n === "1h" ? 1 : n === "6h" ? 6 : 24, z = d.useCallback(async () => {
    if (!t || Se.isDemo())
      return g([]), k({}), c([]);
    const r = f ? f.split(",").map(Number) : [], U = os(r), ae = ls(r);
    J(!0);
    const O = Date.now(), A = O - T * 36e5, i = await Se.sendRequest("history/history_during_period", {
      start_time: new Date(A).toISOString(),
      entity_ids: [.../* @__PURE__ */ new Set([...Object.values(rs).flat(), ...Object.values(U).flat(), ...Object.values(ae).flat()])],
      minimal_response: !0,
      no_attributes: !0,
      significant_changes_only: !1
    }).catch(() => null), b = T === 1 ? 30 : 48;
    c(i ? is(i, A, O, b) : []), g(i ? cs(i, U, A, O, b) : []), k(i ? ds(i, ae, A, O) : {}), J(!1);
  }, [t, T, f]);
  d.useEffect(() => {
    z();
  }, [z]);
  const { call: R, setOptimistic: B } = Ye(), X = d.useCallback((r) => void R("button", "press", {}, r), [R]), ee = d.useCallback(
    (r, U) => {
      B(r, U), R("select", "select_option", { option: U }, r);
    },
    [R, B]
  ), se = d.useMemo(() => {
    const r = e ?? Te, U = (i, b) => ({ label: te(i.date), values: Object.fromEntries(Object.entries(b).map(([w, Ze]) => [w, i.values[Ze] ?? null])) }), ae = Object.fromEntries(r.disks.map((i) => [i.bay, v.some((b) => b.values[`r${i.bay}`] != null || b.values[`w${i.bay}`] != null) ? v.map((b) => U(b, { read: `r${i.bay}`, write: `w${i.bay}` })) : []])), O = l.length ? l.map((i, b) => {
      const w = v[b];
      return { label: te(i.date), values: { read: i.values.volRead, write: i.values.volWrite, rIops: (w == null ? void 0 : w.values.rIops) ?? null, wIops: (w == null ? void 0 : w.values.wIops) ?? null } };
    }) : [], A = l.map((i) => ({ label: te(i.date), values: i.values }));
    return { nas: r, diskHistory: ae, volumeHistory: O, rateHistory: A, spans: j };
  }, [e, l, v, j]);
  return { model: e ?? Te, present: t, history: l, storage: se, loadingHistory: Q, timeRange: n, setTimeRange: o, refresh: z, press: X, choose: ee };
}
const Te = He({ "sensor.ugreen_nas_": { state: "" } }), As = ["cpuUsage", "cpuTemp", "load1m", "load5m", "load15m", "memoryUsage", "diskUsage", "networkInRate", "networkOutRate", "packetsInRate", "packetsOutRate"], Ps = (s) => s.map((e) => ({ label: te(e.date), values: Object.fromEntries(As.map((t) => [t, Number.isFinite(e[t]) ? e[t] : null])) })), Fs = (s) => new Date(Date.now() - s * 864e5).toISOString();
Fs(26.4);
function Be(s) {
  const e = s.buttons;
  return [
    e.wake && { id: e.wake, label: "Wake", title: "Wake the NAS?", body: "Sends a wake-on-LAN packet.", icon: Qe },
    e.adopt && { id: e.adopt, label: "Adopt disks", title: "Adopt the stand-alone disks?", body: "Takes in disks not in a pool yet.", icon: Us },
    e.reboot && { id: e.reboot, label: "Restart", title: "Restart the NAS?", body: "Shares and apps stop for a few minutes.", icon: Ls },
    e.shutdown && { id: e.shutdown, label: "Shut down", title: "Shut the NAS down?", body: "Off until started on the NAS or woken.", icon: Je, danger: !0 }
  ].filter((t) => !!t);
}
const ke = (s) => Math.min(100, s / 90 * 100), Hs = (s) => s ? [ke(s[0]), ke(s[1])] : null, _e = (s) => K(s, 60, 75), Ee = (s) => ["Cool", "Warm", "Hot"][["success", "warning", "danger"].indexOf(_e(s))], Re = (s, e = 60, t = 85) => ["Optimal", "Elevated", "High"][["success", "warning", "danger"].indexOf(K(s, e, t))], Ws = (...s) => s.filter(Boolean).join(" · ");
function Ds({ v: s, className: e }) {
  const t = Be(s.nas);
  return t.length ? /* @__PURE__ */ a.jsx("div", { className: ve("flex flex-wrap gap-2", e), children: t.map((n) => /* @__PURE__ */ a.jsxs(qe, { size: "sm", variant: n.danger ? "danger-soft" : "secondary", className: "gap-1.5 rounded-full", onPress: () => {
    var o;
    return (o = s.act) == null ? void 0 : o.press(n.id);
  }, children: [
    /* @__PURE__ */ a.jsx(u, { icon: n.icon, size: 15 }),
    n.label
  ] }, n.id)) }) : null;
}
function zs({ nas: s }) {
  const e = Math.max(s.bays ?? 0, ...s.disks.map((t) => t.bay), 1);
  return /* @__PURE__ */ a.jsxs("div", { className: "flex w-[120px] shrink-0 flex-col gap-1.5 rounded-[18px] bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)] p-2.5", role: "img", "aria-label": `${s.disks.length} of ${e} bays in use`, children: [
    Array.from({ length: e }, (t, n) => {
      const o = s.disks.find((l) => l.bay === n + 1);
      return /* @__PURE__ */ a.jsx("div", { className: ve("flex h-5 items-center justify-end rounded-md px-1.5", o ? "bg-[color-mix(in_oklab,var(--foreground)_14%,transparent)]" : "border border-dashed border-[color-mix(in_oklab,var(--foreground)_18%,transparent)]"), children: o ? /* @__PURE__ */ a.jsx("span", { className: "size-1.5 rounded-full", style: { background: y[L(o.status || o.smart)] } }) : null }, n);
    }),
    /* @__PURE__ */ a.jsx("span", { className: "mt-1 text-center font-mono text-[10px] text-muted", children: s.model || "NAS" })
  ] });
}
function Bs({ v: s }) {
  const e = s.nas, t = L(e.status), n = [
    ["Model", Ws(e.model, e.bays && `${e.bays} bays`)],
    ["UGOS", e.os],
    ["Serial", e.serial],
    ["Owner", e.owner],
    ["Type", e.type],
    ["Last boot", e.lastBoot]
  ];
  return /* @__PURE__ */ a.jsx(m, { className: "gap-4", children: /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-4 @[560px]:flex-row @[560px]:items-start @[560px]:gap-5", children: [
    /* @__PURE__ */ a.jsx(zs, { nas: e }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-4", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center gap-x-5 gap-y-3", children: [
        /* @__PURE__ */ a.jsxs("span", { className: "flex min-w-0 items-center gap-3", children: [
          /* @__PURE__ */ a.jsxs("span", { className: "relative flex size-3", children: [
            /* @__PURE__ */ a.jsx("span", { className: "absolute inline-flex size-full animate-ping rounded-full opacity-40 motion-reduce:animate-none", style: { background: y[t] } }),
            /* @__PURE__ */ a.jsx("span", { className: "relative inline-flex size-3 rounded-full", style: { background: y[t] } })
          ] }),
          /* @__PURE__ */ a.jsxs("span", { className: "flex min-w-0 flex-col", children: [
            /* @__PURE__ */ a.jsxs("span", { className: "text-[18px] font-semibold", children: [
              e.name || "NAS",
              " · ",
              e.status || "Unknown"
            ] }),
            e.message ? /* @__PURE__ */ a.jsx("span", { className: "truncate text-[13px] text-muted", children: e.message }) : null
          ] })
        ] }),
        /* @__PURE__ */ a.jsxs("span", { className: "ml-auto flex flex-wrap gap-x-5 gap-y-1 text-[13px]", children: [
          e.runtime ? /* @__PURE__ */ a.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ a.jsx(u, { icon: Is, size: 14, className: "text-muted" }),
            "Up ",
            /* @__PURE__ */ a.jsx("b", { className: "font-semibold", children: e.runtime })
          ] }) : null,
          e.temp != null ? /* @__PURE__ */ a.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ a.jsx(u, { icon: E, size: 14, style: { color: y[_e(e.temp)] } }),
            /* @__PURE__ */ a.jsxs("b", { className: "font-semibold", children: [
              e.temp.toFixed(0),
              " °C"
            ] }),
            " ",
            e.tempMessage || Ee(e.temp)
          ] }) : null
        ] })
      ] }),
      /* @__PURE__ */ a.jsx("div", { className: "grid gap-x-6 @[720px]:grid-cols-2", children: n.filter(([, o]) => o).map(([o, l]) => /* @__PURE__ */ a.jsx(p, { label: o, children: o === "Serial" ? /* @__PURE__ */ a.jsx("span", { className: "font-mono", children: l }) : l }, o)) }),
      /* @__PURE__ */ a.jsx(Ds, { v: s })
    ] })
  ] }) });
}
function Oe(s) {
  const e = /([\d.]+)\s*(TB|GB|MB|KB)?/i.exec(s);
  if (!e) return null;
  const t = Number(e[1]), n = (e[2] || "GB").toUpperCase();
  return n === "TB" ? t * 1024 : n === "MB" ? t / 1024 : n === "KB" ? t / 1048576 : t;
}
const _s = [
  { key: "ramUsed", label: "Used", color: "var(--accent)" },
  { key: "ramCache", label: "Cache", color: "var(--warning)" },
  { key: "ramFree", label: "Free", color: "color-mix(in oklab, var(--foreground) 14%, transparent)" }
];
function Es({ m: s, height: e = 12 }) {
  const t = _s.map((o) => ({ ...o, text: s[o.key], gb: Oe(s[o.key]) ?? 0 })).filter((o) => o.text), n = Oe(s.ramTotal) || t.reduce((o, l) => o + l.gb, 0);
  return !n || !t.length ? null : /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ a.jsx("div", { className: "flex w-full gap-0.5 overflow-hidden rounded-full", style: { height: e }, role: "img", "aria-label": t.map((o) => `${o.label} ${o.text}`).join(", "), children: t.map((o) => /* @__PURE__ */ a.jsx("span", { className: "h-full first:rounded-l-full last:rounded-r-full", style: { width: `${o.gb / n * 100}%`, background: o.color } }, o.key)) }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap gap-x-4 gap-y-1 text-[12px]", children: [
      t.map((o) => /* @__PURE__ */ a.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ a.jsx("span", { className: "size-2 rounded-full", style: { background: o.color } }),
        /* @__PURE__ */ a.jsx("span", { className: "text-muted", children: o.label }),
        /* @__PURE__ */ a.jsx("span", { className: "font-mono font-semibold", children: o.text })
      ] }, o.key)),
      s.ramUsable ? /* @__PURE__ */ a.jsxs("span", { className: "text-muted", children: [
        s.ramUsable,
        " usable"
      ] }) : null,
      s.ramTotal ? /* @__PURE__ */ a.jsxs("span", { className: "ml-auto font-mono font-semibold", children: [
        s.ramTotal,
        " total"
      ] }) : null
    ] })
  ] });
}
const Vs = (s) => [
  s.cores && { icon: N, text: `${s.cores} cores` },
  s.threads && { icon: N, text: `${s.threads} threads` },
  s.speed && { icon: V, text: s.speed }
].filter((e) => !!e);
function Gs({ m: s }) {
  return /* @__PURE__ */ a.jsx("span", { className: "flex flex-wrap gap-1.5", children: Vs(s).map((e) => /* @__PURE__ */ a.jsxs(D, { size: "sm", variant: "soft", children: [
    /* @__PURE__ */ a.jsx(u, { icon: e.icon, size: 12 }),
    /* @__PURE__ */ a.jsx(D.Label, { children: e.text })
  ] }, e.text)) });
}
function Ks({ v: s }) {
  var t, n, o;
  const e = s.nas;
  return /* @__PURE__ */ a.jsxs("div", { className: "grid gap-3 @[860px]:grid-cols-2", children: [
    /* @__PURE__ */ a.jsxs(m, { title: e.cpuModel || "Processor", icon: N, aside: e.cpu != null ? /* @__PURE__ */ a.jsx(h, { tone: K(e.cpu, 60, 85), children: Re(e.cpu) }) : null, children: [
      /* @__PURE__ */ a.jsx(Gs, { m: e }),
      /* @__PURE__ */ a.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
        e.cpu != null ? /* @__PURE__ */ a.jsx(I, { value: e.cpu, label: "Use", icon: N, range: (t = s.spans) == null ? void 0 : t.cpu }) : null,
        e.temp != null ? /* @__PURE__ */ a.jsx(I, { value: ke(e.temp), text: `${e.temp.toFixed(0)}°C`, label: e.tempMessage.length <= 12 && e.tempMessage ? e.tempMessage : Ee(e.temp), icon: E, warn: 60 / 90 * 100, bad: 75 / 90 * 100, range: Hs((n = s.spans) == null ? void 0 : n.temp) }) : null
      ] })
    ] }),
    /* @__PURE__ */ a.jsxs(m, { title: "Memory", icon: Z, aside: e.ram != null ? /* @__PURE__ */ a.jsx(h, { tone: K(e.ram, 70, 90), children: Re(e.ram, 70, 90) }) : null, children: [
      /* @__PURE__ */ a.jsxs("div", { className: "grid items-center gap-3 @[420px]:grid-cols-[1fr_1.3fr]", children: [
        e.ram != null ? /* @__PURE__ */ a.jsx(I, { value: e.ram, label: e.ramTotal ? `of ${e.ramTotal}` : "used", icon: Z, warn: 70, bad: 90, range: (o = s.spans) == null ? void 0 : o.ram }) : null,
        /* @__PURE__ */ a.jsx("div", { className: "flex flex-col", children: [
          ["Used", e.ramUsed],
          ["Cache", e.ramCache],
          ["Free", e.ramFree],
          ["Usable", e.ramUsable],
          ["Total", e.ramTotal]
        ].filter(([, l]) => l).map(([l, c]) => /* @__PURE__ */ a.jsx(p, { label: l, children: /* @__PURE__ */ a.jsx("span", { className: "font-mono", children: c }) }, l)) })
      ] }),
      /* @__PURE__ */ a.jsx(Es, { m: e, height: 8 })
    ] })
  ] });
}
const pe = [
  { key: "load1m", label: "1 min", color: "var(--accent)" },
  { key: "load5m", label: "5 min", color: "var(--warning)" },
  { key: "load15m", label: "15 min", color: "var(--success)" }
], Zs = (s, e) => e === "load1m" ? s.load1m : e === "load5m" ? s.load5m : s.load15m, Ys = { load: ["Optimal", "Elevated", "High"], temp: ["Cool", "Warm", "Hot"], memory: ["Optimal", "Elevated", "Critical"], disk: ["Healthy", "Filling", "Critical"] }, Ae = { load: [60, 85], temp: [60, 75], memory: [70, 90], disk: [80, 95] }, Y = (s, e) => K(e, Ae[s][0], Ae[s][1]), ie = (s, e) => Ys[s][["success", "warning", "danger"].indexOf(Y(s, e))], H = (s) => Math.min(100, s / 90 * 100);
function qs(s) {
  const e = Date.parse(s);
  if (!Number.isFinite(e)) return { since: s, span: "" };
  const t = Math.max(0, (Date.now() - e) / 36e5), n = t >= 48 ? `${Math.floor(t / 24)} days` : t >= 1 ? `${Math.floor(t)} h` : `${Math.round(t * 60)} min`;
  return { since: new Date(e).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }), span: n };
}
const P = (s, e) => `${s.toFixed(1)} ${e}`, Qs = (s, e) => s.history.some((t) => e.some((n) => t.values[n.key] != null));
function q({ h: s, lines: e, label: t, format: n, height: o }) {
  return Qs(s, e) ? /* @__PURE__ */ a.jsx(de, { data: s.history, series: e, ariaLabel: t, formatValue: n, height: o, fit: !0 }) : /* @__PURE__ */ a.jsx(ce, { loading: s.loading, height: o });
}
const _ = (s) => `${s.toFixed(0)}%`, Ve = (s) => `${s.m.cpuTemp.toFixed(0)}${s.m.cpuTempUnit || "°C"}`;
function Ge(s) {
  const { m: e, has: t } = s;
  return [
    { g: "load", on: t.cpu, name: "Processor", icon: N, v: e.cpuUsage, dial: e.cpuUsage, text: _(e.cpuUsage) },
    { g: "temp", on: t.temp, name: "Temperature", icon: E, v: e.cpuTemp, dial: H(e.cpuTemp), text: Ve(s) },
    { g: "memory", on: t.memory, name: "Memory", icon: Z, v: e.memoryUsagePercent, dial: e.memoryUsagePercent, text: _(e.memoryUsagePercent) },
    { g: "disk", on: t.disk, name: "Disk", icon: M, v: e.diskUsagePercent, dial: e.diskUsagePercent, text: _(e.diskUsagePercent) }
  ].filter((o) => o.on).map((o) => ({ ...o, tone: Y(o.g, o.v), word: ie(o.g, o.v) }));
}
function Js(s) {
  const e = Ge(s).filter((t) => t.tone !== "success");
  return e.length ? { tone: e.some((t) => t.tone === "danger") ? "danger" : "warning", text: e.map((t) => `${t.name} ${t.word.toLowerCase()}`).join(", ") } : { tone: "success", text: "All normal" };
}
const Xs = { load: "cpuUsage", temp: "cpuTemp", memory: "memoryUsage", disk: "diskUsage" }, ye = (s, e) => {
  const t = De(s.history.map((n) => n.values[Xs[e]]));
  return t && e === "temp" ? [H(t[0]), H(t[1])] : t;
};
function ea({ tone: s }) {
  return /* @__PURE__ */ a.jsxs("div", { className: "relative grid h-[86px] w-[120px] shrink-0 place-items-center rounded-[18px] bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)]", role: "img", "aria-label": "Home Assistant host", children: [
    /* @__PURE__ */ a.jsx(u, { icon: ze, size: 34, className: "opacity-60" }),
    /* @__PURE__ */ a.jsxs("span", { className: "absolute top-2.5 right-2.5 flex size-2.5", children: [
      /* @__PURE__ */ a.jsx("span", { className: "absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:animate-none", style: { background: y[s] } }),
      /* @__PURE__ */ a.jsx("span", { className: "relative inline-flex size-2.5 rounded-full", style: { background: y[s] } })
    ] })
  ] });
}
function sa({ h: s }) {
  const e = qs(s.m.uptime), t = Js(s);
  return /* @__PURE__ */ a.jsx(m, { children: /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-5 @[760px]:flex-row @[760px]:items-center", children: [
    /* @__PURE__ */ a.jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-4", children: [
      /* @__PURE__ */ a.jsx(ea, { tone: t.tone }),
      /* @__PURE__ */ a.jsxs("div", { className: "flex min-w-0 flex-1 flex-col gap-1.5", children: [
        /* @__PURE__ */ a.jsx("p", { className: "text-[19px] font-semibold", children: "Home Assistant host" }),
        /* @__PURE__ */ a.jsx(h, { tone: t.tone, children: t.text }),
        /* @__PURE__ */ a.jsxs("div", { className: "mt-1 flex max-w-[360px] flex-col gap-1", children: [
          s.has.uptime ? /* @__PURE__ */ a.jsx(p, { label: "Up for", children: e.span ? `${e.span} · since ${e.since}` : e.since }) : null,
          s.has.ip ? /* @__PURE__ */ a.jsx(p, { label: "IPv4 · end0", children: s.m.ipv4Address }) : null
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a.jsx("div", { className: "grid grid-cols-2 gap-3 @[480px]:grid-cols-4 @[760px]:w-[460px]", children: Ge(s).map((n) => /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col items-center gap-1 text-center", children: [
      /* @__PURE__ */ a.jsx(We, { value: n.dial, range: ye(s, n.g), hue: y[n.tone], px: 96, fluid: !0 }),
      /* @__PURE__ */ a.jsx("span", { className: "-mt-[22%] text-[17px] font-semibold tabular-nums", children: n.text }),
      /* @__PURE__ */ a.jsxs("span", { className: "flex items-center gap-1 text-[12px] font-medium", style: { color: y[n.tone] }, children: [
        /* @__PURE__ */ a.jsx(u, { icon: n.icon, size: 12 }),
        n.name
      ] })
    ] }, n.g)) })
  ] }) });
}
function Pe(s, e, t, n) {
  const o = s.history.map((l) => l.values[e]).filter((l) => l != null);
  return [
    { label: "Now", value: n(t) },
    { label: "Average", value: o.length ? n(o.reduce((l, c) => l + c, 0) / o.length) : "—" },
    { label: "Peak", value: o.length ? n(Math.max(...o)) : "—" }
  ];
}
function aa({ h: s }) {
  const [e, t] = d.useState(!1);
  return /* @__PURE__ */ a.jsxs(
    m,
    {
      title: "Load averages",
      icon: Xe,
      aside: /* @__PURE__ */ a.jsxs(Ne, { "aria-label": "Load chart", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([e ? "apart" : "one"]), onSelectionChange: (n) => t([...n][0] === "apart"), children: [
        /* @__PURE__ */ a.jsxs(G, { id: "one", className: "gap-1 text-[13px]", children: [
          /* @__PURE__ */ a.jsx(u, { icon: Ns, size: 14 }),
          "Together"
        ] }),
        /* @__PURE__ */ a.jsxs(G, { id: "apart", className: "gap-1 text-[13px]", children: [
          /* @__PURE__ */ a.jsx(u, { icon: Ts, size: 14 }),
          "Apart"
        ] })
      ] }),
      children: [
        /* @__PURE__ */ a.jsx(W, { items: pe.map((n) => ({ label: n.label, value: Zs(s.m, n.key).toFixed(2), color: n.color })) }),
        e ? /* @__PURE__ */ a.jsx("div", { className: "grid gap-3 @[560px]:grid-cols-3", children: pe.map((n) => /* @__PURE__ */ a.jsxs("div", { className: "pro-soft rounded-[20px] px-2 pt-2", children: [
          /* @__PURE__ */ a.jsx("p", { className: "px-2 text-[12px] font-medium text-muted", children: n.label }),
          /* @__PURE__ */ a.jsx(q, { h: s, lines: [n], label: `${n.label} load`, format: (o) => o.toFixed(2), height: 120 })
        ] }, n.key)) }) : /* @__PURE__ */ a.jsx(q, { h: s, lines: pe, label: "Load averages", format: (n) => n.toFixed(2) })
      ]
    }
  );
}
function ta({ h: s }) {
  const { m: e, has: t } = s;
  return /* @__PURE__ */ a.jsxs("div", { className: "grid gap-3 @[860px]:grid-cols-[5fr_7fr]", children: [
    t.cpu || t.temp ? /* @__PURE__ */ a.jsxs("div", { className: "grid gap-3 @[560px]:grid-cols-2 @[860px]:grid-cols-1 @[1100px]:grid-cols-2", children: [
      t.cpu ? /* @__PURE__ */ a.jsx(Ie, { title: "Use", icon: N, meta: /* @__PURE__ */ a.jsx(h, { tone: Y("load", e.cpuUsage), children: ie("load", e.cpuUsage) }), stats: Pe(s, "cpuUsage", e.cpuUsage, _), children: /* @__PURE__ */ a.jsx(Le, { className: "w-full", value: e.cpuUsage, centerText: _(e.cpuUsage), label: "Processor", icon: N, zones: Me(60, 85), range: ye(s, "load") }) }) : null,
      t.temp ? /* @__PURE__ */ a.jsx(Ie, { title: "Temperature", icon: E, meta: /* @__PURE__ */ a.jsx(h, { tone: Y("temp", e.cpuTemp), children: ie("temp", e.cpuTemp) }), stats: Pe(s, "cpuTemp", e.cpuTemp, (n) => `${n.toFixed(0)}°C`), children: /* @__PURE__ */ a.jsx(Le, { className: "w-full", value: H(e.cpuTemp), centerText: Ve(s), label: "Processor", icon: E, zones: Me(H(60), H(75)), range: ye(s, "temp") }) }) : null
    ] }) : null,
    t.load ? /* @__PURE__ */ a.jsx(aa, { h: s }) : null
  ] });
}
function na(s) {
  const { m: e, has: t } = s;
  return [
    t.memory && { g: "memory", name: "Memory", icon: Z, pct: e.memoryUsagePercent, used: t.memoryUsed ? P(e.memoryUsed, e.memoryUsedUnit) : "", free: t.memoryFree ? P(e.memoryFree, e.memoryFreeUnit) : "", total: t.memoryUsed && t.memoryFree && e.memoryTotal ? P(e.memoryTotal, e.memoryTotalUnit) : "", key: "memoryUsage" },
    t.disk && { g: "disk", name: "Disk", icon: M, pct: e.diskUsagePercent, used: t.diskUsed ? P(e.diskUsed, e.diskUsedUnit) : "", free: t.diskFree ? P(e.diskFree, e.diskFreeUnit) : "", total: t.diskUsed && t.diskFree && e.diskTotal ? P(e.diskTotal, e.diskTotalUnit) : "", key: "diskUsage" }
  ].filter((n) => !!n).map((n) => ({ ...n, tone: Y(n.g, n.pct), word: ie(n.g, n.pct) }));
}
function oa({ h: s }) {
  return /* @__PURE__ */ a.jsx("div", { className: "grid gap-3 @[960px]:grid-cols-2", children: na(s).map((e) => /* @__PURE__ */ a.jsx(m, { title: e.name, icon: e.icon, aside: /* @__PURE__ */ a.jsx(h, { tone: e.tone, children: e.word }), children: /* @__PURE__ */ a.jsxs("div", { className: "grid gap-4 @[560px]:grid-cols-[150px_1fr] @[960px]:grid-cols-1 @[1180px]:grid-cols-[150px_1fr]", children: [
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col items-center gap-2", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "flex w-full max-w-[150px] flex-col items-center", children: [
        /* @__PURE__ */ a.jsx(We, { value: e.pct, range: De(s.history.map((t) => t.values[e.key])), hue: y[e.tone], px: 120, fluid: !0 }),
        /* @__PURE__ */ a.jsxs("span", { className: "-mt-[18%] text-[22px] font-semibold tabular-nums", children: [
          e.pct.toFixed(0),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "flex w-full flex-col gap-1", children: [
        e.used ? /* @__PURE__ */ a.jsx(p, { label: "Used", children: e.used }) : null,
        e.free ? /* @__PURE__ */ a.jsx(p, { label: "Free", children: e.free }) : null,
        e.total ? /* @__PURE__ */ a.jsx(p, { label: "Total", children: e.total }) : null
      ] })
    ] }),
    /* @__PURE__ */ a.jsx(q, { h: s, lines: [{ key: e.key, label: `${e.name} used`, color: y[e.tone] }], label: `${e.name} history`, format: (t) => `${t.toFixed(0)}%`, height: 180 })
  ] }) }, e.g)) });
}
const xe = [
  { key: "networkInRate", label: "In", color: "var(--accent)" },
  { key: "networkOutRate", label: "Out", color: "var(--warning)" }
], he = [
  { key: "packetsInRate", label: "In", color: "var(--success)" },
  { key: "packetsOutRate", label: "Out", color: "var(--warning)" }
], ge = (s) => Math.round(s).toLocaleString(), la = (s) => [`${s.networkInRate} ${s.networkInUnit}`, `${s.networkOutRate} ${s.networkOutUnit}`];
function ra({ h: s }) {
  const { m: e, has: t } = s, [n, o] = la(e);
  return /* @__PURE__ */ a.jsxs("div", { className: "grid gap-3 @[860px]:grid-cols-2", children: [
    t.network ? /* @__PURE__ */ a.jsxs(m, { title: "Throughput", icon: we, aside: /* @__PURE__ */ a.jsx("span", { className: "text-[12px] text-muted", children: "end0" }), children: [
      /* @__PURE__ */ a.jsx(W, { items: [{ label: "In", value: n, color: xe[0].color }, { label: "Out", value: o, color: xe[1].color }] }),
      /* @__PURE__ */ a.jsx(q, { h: s, lines: xe, label: "Network throughput" })
    ] }) : null,
    t.packets ? /* @__PURE__ */ a.jsxs(m, { title: "Packets", icon: ws, children: [
      /* @__PURE__ */ a.jsx(W, { items: [{ label: "In", value: ge(e.packetsIn), color: he[0].color }, { label: "Out", value: ge(e.packetsOut), color: he[1].color }] }),
      /* @__PURE__ */ a.jsx(q, { h: s, lines: he, label: "Network packets", format: ge })
    ] }) : null
  ] });
}
function ia({ m: s, history: e, has: t, loadingHistory: n, live: o }) {
  const l = d.useMemo(() => ({ m: s, has: t, history: Ps(e), loading: n }), [s, t, e, n]);
  return [
    { id: "host-overview", title: "Host", node: /* @__PURE__ */ a.jsx(S, { id: "host-overview", title: "Host", summary: "Home Assistant’s own machine", icon: ze, aside: /* @__PURE__ */ a.jsx(h, { tone: "success", children: o ? "Live" : "Demo" }), children: /* @__PURE__ */ a.jsx(sa, { h: l }) }) },
    ...t.cpu || t.temp || t.load ? [{ id: "host-cpu", title: "Processor", node: /* @__PURE__ */ a.jsx(S, { id: "host-cpu", title: "Processor", summary: "Use, temperature and load", icon: N, children: /* @__PURE__ */ a.jsx(ta, { h: l }) }) }] : [],
    ...t.memory || t.disk ? [{ id: "host-storage", title: "Memory and disk", node: /* @__PURE__ */ a.jsx(S, { id: "host-storage", title: "Memory and disk", icon: Z, children: /* @__PURE__ */ a.jsx(oa, { h: l }) }) }] : [],
    ...t.network || t.packets ? [{ id: "host-network", title: "Network", node: /* @__PURE__ */ a.jsx(S, { id: "host-network", title: "Network", summary: "end0", icon: we, children: /* @__PURE__ */ a.jsx(ra, { h: l }) }) }] : []
  ];
}
const C = {
  net: { title: "Network", icon: we, lines: [{ key: "netDown", label: "Download", icon: me }, { key: "netUp", label: "Upload", icon: ue }], live: (s) => [s.net.down, s.net.up] },
  disk: { title: "Disks", icon: M, lines: [{ key: "diskRead", label: "Read", icon: me }, { key: "diskWrite", label: "Write", icon: ue }], live: (s) => [s.disk.read, s.disk.write] },
  vol: { title: "Volume", icon: le, lines: [{ key: "volRead", label: "Read", icon: me }, { key: "volWrite", label: "Write", icon: ue }], live: (s) => [s.volumeRate.read, s.volumeRate.write] }
}, Ke = ["var(--accent)", "var(--warning)"], ca = (s) => `${s.toFixed(1)} MB/s`, da = (s) => C[s].lines.map((e, t) => ({ key: e.key, label: e.label, color: Ke[t] })), ma = (s, e) => s.rateHistory.some((t) => C[e].lines.some((n) => t.values[n.key] != null));
function ua({ v: s, f: e, height: t }) {
  return ma(s, e) ? /* @__PURE__ */ a.jsx(de, { data: s.rateHistory, series: da(e), height: t, formatValue: ca, ariaLabel: `${C[e].title} history` }) : /* @__PURE__ */ a.jsx(ce, { height: t ?? 120 });
}
function pa({ v: s }) {
  return /* @__PURE__ */ a.jsx("div", { className: "grid gap-3 @[1000px]:grid-cols-3", children: Object.keys(C).map((e) => /* @__PURE__ */ a.jsxs(m, { title: C[e].title, icon: C[e].icon, children: [
    /* @__PURE__ */ a.jsx(W, { items: C[e].lines.map((t, n) => ({ label: t.label, value: C[e].live(s.nas)[n] || "—", color: Ke[n] })) }),
    /* @__PURE__ */ a.jsx(ua, { v: s, f: e, height: 130 })
  ] }, e)) });
}
const xa = { quiet: Rs, standard: ne, "full speed": V, performance: V, balanced: be, "power saving": es }, ha = (s) => [
  { label: "Processor fan", rpm: s.fans.cpu },
  { label: "Case fan", rpm: s.fans.device }
].filter((e) => e.rpm);
function Fe({ v: s, label: e, icon: t, sel: n }) {
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ a.jsxs("span", { className: "flex items-center gap-1.5 text-[12px] font-medium text-muted", children: [
      /* @__PURE__ */ a.jsx(u, { icon: t, size: 14 }),
      e
    ] }),
    n.options.length ? /* @__PURE__ */ a.jsx(Ne, { "aria-label": e, size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([n.value]), onSelectionChange: (o) => {
      var l;
      return (l = s.act) == null ? void 0 : l.choose(n.entityId, String([...o][0]));
    }, className: "flex-wrap", children: n.options.map((o) => /* @__PURE__ */ a.jsxs(G, { id: o, className: "gap-1.5 text-[13px]", children: [
      /* @__PURE__ */ a.jsx(u, { icon: xa[o.toLowerCase()] ?? t, size: 14 }),
      o
    ] }, o)) }) : /* @__PURE__ */ a.jsx("span", { className: "text-[15px] font-semibold", children: n.value })
  ] });
}
const ga = ({ m: s }) => s.fans.overall ? /* @__PURE__ */ a.jsx(h, { tone: L(s.fans.overall.replace(/^(normal|fast)$/i, "ok")), children: `Fans ${s.fans.overall.toLowerCase()}` }) : null;
function fa({ rpm: s }) {
  var n;
  const e = Number(((n = /\d+/.exec(s.replace(/,/g, ""))) == null ? void 0 : n[0]) ?? 0), t = e > 0 ? Math.max(0.3, 1800 / e) : 0;
  return /* @__PURE__ */ a.jsx("span", { className: "grid size-16 place-items-center rounded-full bg-[color-mix(in_oklab,var(--success)_14%,transparent)] text-[var(--success)]", children: /* @__PURE__ */ a.jsx(u, { icon: ne, size: 34, className: ve(t ? "animate-spin motion-reduce:animate-none" : ""), style: t ? { animationDuration: `${t}s` } : void 0 }) });
}
function ja({ v: s }) {
  const e = s.nas, t = ha(e);
  return /* @__PURE__ */ a.jsxs("div", { className: "grid gap-3 @[860px]:grid-cols-[1fr_1fr]", children: [
    /* @__PURE__ */ a.jsx(m, { title: "Fans", icon: ne, aside: /* @__PURE__ */ a.jsx(ga, { m: e }), children: t.length ? /* @__PURE__ */ a.jsx("div", { className: "grid grid-cols-2 gap-3", children: t.map((n) => /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col items-center gap-2 text-center", children: [
      /* @__PURE__ */ a.jsx(fa, { rpm: n.rpm }),
      /* @__PURE__ */ a.jsx("span", { className: "font-mono text-[20px] font-semibold tabular-nums", children: n.rpm }),
      /* @__PURE__ */ a.jsx("span", { className: "text-[12px] text-muted", children: n.label })
    ] }, n.label)) }) : /* @__PURE__ */ a.jsx("span", { className: "text-[13px] text-muted", children: "The integration doesn’t report the fan speeds." }) }),
    /* @__PURE__ */ a.jsxs(m, { title: "Modes", icon: V, children: [
      e.fanMode ? /* @__PURE__ */ a.jsx(Fe, { v: s, label: "Fan mode", icon: ne, sel: e.fanMode }) : null,
      e.powerMode ? /* @__PURE__ */ a.jsx(Fe, { v: s, label: "Power mode", icon: V, sel: e.powerMode }) : null
    ] })
  ] });
}
const ba = [
  { key: "read", label: "Read", color: "var(--accent)" },
  { key: "write", label: "Write", color: "var(--warning)" }
], ka = (s) => `${s.toFixed(1)} MB/s`, F = (...s) => s.filter(Boolean).join(" · "), fe = (s) => Math.min(100, s / 70 * 100);
function ya({ d: s, spans: e }) {
  if (s.temperature == null) return null;
  const t = e == null ? void 0 : e[`t${s.bay}`];
  return /* @__PURE__ */ a.jsx(I, { value: fe(s.temperature), text: `${s.temperature}°`, label: "Temperature", icon: ss, warn: 45 / 70 * 100, bad: 55 / 70 * 100, range: t ? [fe(t[0]), fe(t[1])] : null });
}
function va({ d: s, spans: e }) {
  return s.utilization == null ? null : /* @__PURE__ */ a.jsx(I, { value: s.utilization, label: fs(s) ? "Asleep" : "Busy", icon: $, warn: 70, bad: 90, range: e == null ? void 0 : e[`u${s.bay}`] });
}
function Na({ d: s }) {
  return s.smart ? /* @__PURE__ */ a.jsx(h, { tone: L(s.smart), children: `SMART ${s.smart}` }) : /* @__PURE__ */ a.jsx("span", { className: "text-muted", children: "—" });
}
function wa({ d: s, history: e, spans: t }) {
  const n = xs(s.hours);
  return /* @__PURE__ */ a.jsxs(m, { className: "gap-4", children: [
    /* @__PURE__ */ a.jsxs("div", { className: "flex min-w-0 items-start gap-3", children: [
      /* @__PURE__ */ a.jsxs("span", { className: "pro-soft relative grid size-11 shrink-0 place-items-center rounded-2xl", children: [
        /* @__PURE__ */ a.jsx(u, { icon: M, size: 20 }),
        /* @__PURE__ */ a.jsx("span", { className: "absolute right-1.5 bottom-1.5", children: /* @__PURE__ */ a.jsx(hs, { d: s }) })
      ] }),
      /* @__PURE__ */ a.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center gap-x-2 gap-y-1", children: [
          /* @__PURE__ */ a.jsxs("span", { className: "text-[17px] font-semibold", children: [
            "Bay ",
            s.bay
          ] }),
          s.brand ? /* @__PURE__ */ a.jsxs(D, { size: "sm", variant: "soft", color: "accent", children: [
            /* @__PURE__ */ a.jsx(u, { icon: M, size: 12 }),
            /* @__PURE__ */ a.jsx(D.Label, { children: s.brand })
          ] }) : null
        ] }),
        /* @__PURE__ */ a.jsx("span", { className: "block truncate font-mono text-[12px] text-muted", title: s.model, children: s.model || "Disk" })
      ] }),
      s.status ? /* @__PURE__ */ a.jsx(h, { tone: L(s.status), children: s.status }) : null
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
      /* @__PURE__ */ a.jsx(ya, { d: s, spans: t }),
      /* @__PURE__ */ a.jsx(va, { d: s, spans: t })
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col divide-y divide-[color-mix(in_oklab,var(--foreground)_8%,transparent)]", children: [
      /* @__PURE__ */ a.jsx(p, { label: "Capacity and type", children: F(s.size, s.type) || "—" }),
      /* @__PURE__ */ a.jsx(p, { label: "Serial and slot", children: /* @__PURE__ */ a.jsx("span", { className: "font-mono", children: F(s.serial, s.slot) || "—" }) }),
      s.iface ? /* @__PURE__ */ a.jsx(p, { label: "Interface", children: s.iface.toUpperCase() }) : null,
      /* @__PURE__ */ a.jsx(p, { label: "SMART", children: /* @__PURE__ */ a.jsx(Na, { d: s }) }),
      s.smartLast || s.smartNext ? /* @__PURE__ */ a.jsx(p, { label: "Tests", children: F(s.smartLast && `last ${Ue(s.smartLast)}`, s.smartNext && `next ${Ue(s.smartNext)}`) }) : null,
      s.hours ? /* @__PURE__ */ a.jsx(p, { label: "Powered on", children: F(n.hours, s.powerOnCount && `${s.powerOnCount} starts`) }) : null,
      s.sleep ? /* @__PURE__ */ a.jsx(p, { label: "Sleep", children: gs(s.sleep) }) : null,
      s.usedFor ? /* @__PURE__ */ a.jsx(p, { label: "Used for", children: s.usedFor }) : null
    ] }),
    /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ a.jsx(W, { items: [{ label: "Read", value: F(s.read, s.readIops) || "—", color: "var(--accent)" }, { label: "Write", value: F(s.write, s.writeIops) || "—", color: "var(--warning)" }] }),
      e != null && e.length ? /* @__PURE__ */ a.jsx(de, { data: e, series: ba, height: 96, formatValue: ka, ariaLabel: `Bay ${s.bay} throughput` }) : /* @__PURE__ */ a.jsx(ce, { height: 96 })
    ] })
  ] });
}
function Ca({ v: s, onAdopt: e }) {
  const t = us(s.nas);
  return /* @__PURE__ */ a.jsxs("div", { className: "grid gap-3 @[640px]:grid-cols-2 @[960px]:grid-cols-4", children: [
    s.nas.disks.map((n) => /* @__PURE__ */ a.jsx(wa, { d: n, history: s.diskHistory[n.bay], spans: s.spans }, n.bay)),
    t.map((n) => /* @__PURE__ */ a.jsx(ps, { bay: n, adopt: s.nas.buttons.adopt, onAdopt: e }, n))
  ] });
}
const Sa = (s) => s.label || s.name || "Storage pool", Ia = (s) => {
  const e = /raid\s*(\d+)/i.exec(s);
  return e ? Number(e[1]) : null;
};
function La(s, e) {
  const t = Ia(s);
  return t === 1 ? Math.max(0, e - 1) : t === 5 || t === 10 ? 1 : t === 6 ? 2 : 0;
}
const Ma = (s) => s === 0 ? "No disk can fail without losing data" : s === 1 ? "Keeps your data if one disk fails" : `Keeps your data if ${s} disks fail`, Ua = (s, e) => s.nas.disks.filter((t) => !t.usedFor || t.usedFor === e.name || /pool/i.test(t.usedFor));
function $a({ p: s }) {
  return /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
    /* @__PURE__ */ a.jsx(u, { icon: oe, size: 18, className: "text-[var(--accent)]" }),
    /* @__PURE__ */ a.jsx("span", { className: "text-[17px] font-semibold", children: Sa(s) }),
    s.label && s.name ? /* @__PURE__ */ a.jsx("span", { className: "font-mono text-[12px] text-muted", children: s.name }) : null,
    /* @__PURE__ */ a.jsxs("span", { className: "ml-auto flex flex-wrap gap-1.5", children: [
      s.level ? /* @__PURE__ */ a.jsxs(D, { size: "sm", variant: "soft", color: "accent", children: [
        /* @__PURE__ */ a.jsx(u, { icon: Ce, size: 12 }),
        /* @__PURE__ */ a.jsx(D.Label, { children: s.level.replace(/raid\s*/i, "RAID ") })
      ] }) : null,
      s.status ? /* @__PURE__ */ a.jsx(h, { tone: L(s.status), children: s.status }) : null
    ] })
  ] });
}
function Ta({ v: s }) {
  var o;
  const e = s.nas.pool;
  if (!e) return null;
  const t = e.usedPct, n = Number(e.disks) || Ua(s, e).length;
  return /* @__PURE__ */ a.jsxs(m, { className: "gap-4", children: [
    /* @__PURE__ */ a.jsx($a, { p: e }),
    /* @__PURE__ */ a.jsxs("div", { className: "grid items-center gap-4 @[720px]:grid-cols-[260px_1fr]", children: [
      t != null ? /* @__PURE__ */ a.jsx("div", { className: "mx-auto w-full max-w-[260px]", children: /* @__PURE__ */ a.jsx(I, { value: t, label: `of ${e.total}`, icon: oe, warn: 80, bad: 90, range: (o = s.spans) == null ? void 0 : o.poolPct }) }) : null,
      /* @__PURE__ */ a.jsxs("div", { className: "grid grid-cols-2 gap-2 @[1000px]:grid-cols-3", children: [
        /* @__PURE__ */ a.jsx(x, { icon: Ce, label: "RAID level", value: e.level.replace(/raid\s*/i, "RAID ") || "—", sub: e.level ? Ma(La(e.level, n)) : void 0 }),
        /* @__PURE__ */ a.jsx(x, { icon: as, label: "Status", value: e.status || "—" }),
        /* @__PURE__ */ a.jsx(x, { icon: M, label: "Disks", value: e.disks || String(n) }),
        /* @__PURE__ */ a.jsx(x, { icon: re, label: "Used", value: e.used || "—" }),
        /* @__PURE__ */ a.jsx(x, { icon: re, label: "Free", value: e.free || "—", sub: e.available && e.available !== e.free ? `${e.available} available` : void 0 }),
        /* @__PURE__ */ a.jsx(x, { icon: oe, label: "Total", value: e.total || "—" })
      ] })
    ] })
  ] });
}
const Ra = (s) => s.label || s.name || "Volume", Oa = (s) => /^true$/i.test(s) ? "SSD cache on" : /^false$/i.test(s) ? "No SSD cache" : s, Aa = [
  { key: "read", label: "Read", color: "var(--accent)" },
  { key: "write", label: "Write", color: "var(--warning)" }
], Pa = [
  { key: "rIops", label: "Read IOPS", color: "var(--accent)" },
  { key: "wIops", label: "Write IOPS", color: "var(--warning)" }
], Fa = (s) => `${s.toFixed(1)} MB/s`, Ha = (s) => `${Math.round(s).toLocaleString()} IOPS`;
function Wa({ vol: s }) {
  return /* @__PURE__ */ a.jsxs("span", { className: "flex flex-wrap gap-1.5", children: [
    s.health ? /* @__PURE__ */ a.jsx(h, { tone: L(s.health), children: s.health }) : null,
    s.status ? /* @__PURE__ */ a.jsx(h, { tone: L(s.status.replace(/^mounted$/i, "ok")), children: s.status }) : null
  ] });
}
const Da = (s) => [
  { label: "Read", value: s.volumeRate.read || "—", color: "var(--accent)" },
  { label: "Write", value: s.volumeRate.write || "—", color: "var(--warning)" }
], za = (s) => [
  { label: "Read IOPS", value: s.readIops || "—", color: "var(--accent)" },
  { label: "Write IOPS", value: s.writeIops || "—", color: "var(--warning)" }
];
function Ba({ v: s }) {
  var o, l, c;
  const e = s.nas.volume, [t, n] = d.useState("rate");
  return e ? /* @__PURE__ */ a.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ a.jsxs("div", { className: "grid gap-3 @[860px]:grid-cols-3", children: [
      /* @__PURE__ */ a.jsxs(m, { title: Ra(e), icon: $s, aside: /* @__PURE__ */ a.jsx(Wa, { vol: e }), children: [
        e.usedPct != null ? /* @__PURE__ */ a.jsx("div", { className: "mx-auto w-full max-w-[220px]", children: /* @__PURE__ */ a.jsx(I, { value: e.usedPct, label: `of ${e.total}`, icon: re, warn: 80, bad: 90, range: (o = s.spans) == null ? void 0 : o.volPct }) }) : null,
        /* @__PURE__ */ a.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ a.jsx(x, { icon: re, label: "Used", value: e.used || "—" }),
          /* @__PURE__ */ a.jsx(x, { icon: oe, label: "Available", value: e.available || "—" })
        ] })
      ] }),
      /* @__PURE__ */ a.jsxs(m, { title: "Busy", icon: $, children: [
        e.utilization != null ? /* @__PURE__ */ a.jsx("div", { className: "mx-auto w-full max-w-[220px]", children: /* @__PURE__ */ a.jsx(I, { value: e.utilization, label: "of the time", icon: $, warn: 70, bad: 90, range: (l = s.spans) == null ? void 0 : l.volBusy }) }) : /* @__PURE__ */ a.jsx("span", { className: "text-[13px] text-muted", children: "The integration doesn’t report how busy the volume is." }),
        /* @__PURE__ */ a.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ a.jsx(x, { icon: $, label: "Read IOPS", value: e.readIops || "—" }),
          /* @__PURE__ */ a.jsx(x, { icon: $, label: "Write IOPS", value: e.writeIops || "—" })
        ] })
      ] }),
      /* @__PURE__ */ a.jsx(m, { title: "Set-up", icon: $e, children: /* @__PURE__ */ a.jsxs("div", { className: "grid grid-cols-1 gap-2", children: [
        /* @__PURE__ */ a.jsx(x, { icon: $e, label: "File system", value: e.filesystem ? e.filesystem.replace(/^btrfs$/i, "Btrfs") : "—" }),
        /* @__PURE__ */ a.jsx(x, { icon: Ce, label: "Assigned pool", value: e.poolName || ((c = s.nas.pool) == null ? void 0 : c.name) || "—" }),
        /* @__PURE__ */ a.jsx(x, { icon: be, label: "SSD cache", value: e.hasCache ? Oa(e.hasCache) : "—" })
      ] }) })
    ] }),
    /* @__PURE__ */ a.jsxs(
      m,
      {
        title: "Throughput",
        icon: $,
        aside: /* @__PURE__ */ a.jsxs(Ne, { "aria-label": "Chart", size: "sm", selectionMode: "single", disallowEmptySelection: !0, selectedKeys: /* @__PURE__ */ new Set([t]), onSelectionChange: (v) => n([...v][0]), children: [
          /* @__PURE__ */ a.jsxs(G, { id: "rate", className: "gap-1.5 text-xs", children: [
            /* @__PURE__ */ a.jsx(u, { icon: $, size: 13 }),
            "MB/s"
          ] }),
          /* @__PURE__ */ a.jsxs(G, { id: "iops", className: "gap-1.5 text-xs", children: [
            /* @__PURE__ */ a.jsx(u, { icon: be, size: 13 }),
            "IOPS"
          ] })
        ] }),
        children: [
          /* @__PURE__ */ a.jsx(W, { items: t === "rate" ? Da(s.nas) : za(e) }),
          s.volumeHistory.length ? /* @__PURE__ */ a.jsx(de, { data: s.volumeHistory, series: t === "rate" ? Aa : Pa, formatValue: t === "rate" ? Fa : Ha, ariaLabel: `Volume ${t}` }, t) : /* @__PURE__ */ a.jsx(ce, {})
        ]
      }
    )
  ] }) : null;
}
function _a({ nas: s }) {
  const { model: e, press: t, choose: n } = s, [o, l] = d.useState(null), c = {
    ...s.storage,
    act: {
      press: (g) => {
        const j = Be(e).find((k) => k.id === g);
        j && l({ id: g, title: j.title, body: j.body, label: j.label, icon: j.icon, danger: j.danger });
      },
      choose: n
    }
  };
  return { parts: [
    { id: "nas-overview", title: e.name || "NAS", node: /* @__PURE__ */ a.jsxs(S, { id: "nas-overview", title: e.name || "NAS", summary: [e.model, e.os].filter(Boolean).join(" · "), icon: le, children: [
      /* @__PURE__ */ a.jsx(Bs, { v: c }),
      e.cpu != null || e.ram != null ? /* @__PURE__ */ a.jsx(Ks, { v: c }) : null,
      /* @__PURE__ */ a.jsx(pa, { v: c }),
      e.fanMode || e.powerMode || e.fans.cpu || e.fans.device ? /* @__PURE__ */ a.jsx(ja, { v: c }) : null
    ] }) },
    ...e.pool ? [{ id: "nas-pool", title: "Storage pool", node: /* @__PURE__ */ a.jsx(S, { id: "nas-pool", title: "Storage pool", summary: [e.pool.name, e.pool.level].filter(Boolean).join(" · "), icon: le, children: /* @__PURE__ */ a.jsx(Ta, { v: c }) }) }] : [],
    ...e.volume ? [{ id: "nas-volume", title: "Volume", node: /* @__PURE__ */ a.jsx(S, { id: "nas-volume", title: "Volume", summary: [e.volume.filesystem, e.volume.total].filter(Boolean).join(" · "), icon: M, children: /* @__PURE__ */ a.jsx(Ba, { v: c }) }) }] : [],
    ...e.disks.length || e.bays ? [{ id: "nas-disks", title: "Disks", node: /* @__PURE__ */ a.jsx(S, { id: "nas-disks", title: "Disks", summary: `${e.disks.length}${e.bays ? ` of ${e.bays}` : ""} bays in use`, icon: M, children: /* @__PURE__ */ a.jsx(Ca, { v: c, onAdopt: e.buttons.adopt ? () => {
      var g;
      return (g = c.act) == null ? void 0 : g.press(e.buttons.adopt);
    } : void 0 }) }) }] : []
  ], dialog: /* @__PURE__ */ a.jsx(js, { ask: o, onClose: () => l(null), onConfirm: (g) => t(g.id), page: "system" }) };
}
const Ea = [
  { id: "1h", label: "1 h" },
  { id: "6h", label: "6 h" },
  { id: "24h", label: "24 h" }
];
function mt() {
  var ee, se;
  const s = ns(), e = Os(), t = je((r) => r.serverUrl), n = je((r) => r.isLiveMode), o = d.useRef(() => {
  });
  o.current = () => {
    s.refreshHistory(), e.present && e.refresh();
  };
  const l = d.useMemo(() => [{ id: "refresh", label: "Refresh history", icon: Ms, onAction: () => o.current() }], []);
  ts({ menu: l });
  const c = (r) => {
    s.setTimeRange(r), e.setTimeRange(r);
  }, v = ia({ m: s.metrics, history: s.historyData, has: s.has, loadingHistory: s.isLoadingHistory, live: n }), { parts: g, dialog: j } = _a({ nas: e }), k = [
    ...s.notSetUp ? [] : [{ id: "host", title: "Home Assistant", icon: N }],
    ...e.present ? [{ id: "nas", title: e.model.name || "NAS", icon: le }] : []
  ], [Q, J] = d.useState("host"), f = k.some((r) => r.id === Q) ? Q : ((ee = k[0]) == null ? void 0 : ee.id) ?? "host", T = ((se = k.find((r) => r.id === f)) == null ? void 0 : se.title) ?? (f === "nas" ? "NAS" : "Home Assistant"), z = (f === "nas" ? g : v).map((r) => Cs(r.id, f, r.title, r.node)), R = /* @__PURE__ */ a.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
    k.length > 1 ? /* @__PURE__ */ a.jsx(ms, { items: k, value: f, onChange: (r) => J(r), label: "System sections", mobileIconOnlyInactive: !0, className: "min-w-0" }) : null,
    /* @__PURE__ */ a.jsx("div", { className: "ml-auto", children: /* @__PURE__ */ a.jsx(bs, { options: Ea, value: s.timeRange, onChange: (r) => c(r) }) })
  ] }), B = /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx(Ss, { id: `system:${f}`, label: T, sections: [{ id: f, title: T, bare: !0 }], cards: z, header: R }, f),
    j
  ] }), X = s.notSetUp && !e.present;
  return /* @__PURE__ */ a.jsx("div", { className: "min-w-0", children: s.loading && !e.present ? /* @__PURE__ */ a.jsx(ks, {}) : s.offline ? /* @__PURE__ */ a.jsx(ys, { children: X ? null : B }) : X ? /* @__PURE__ */ a.jsx(vs, { haUrl: t, title: "Nothing to show yet", body: "Add Home Assistant’s System Monitor integration to see its processor, memory, disk and network here. A UGreen NAS appears from its integration." }) : B });
}
export {
  mt as default
};
