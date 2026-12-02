import { cT as G, j as n, cU as A, cV as j, cW as K, cX as q, c as i, r as u, l as w, cY as m, cZ as X, c_ as Y, c$ as L, d0 as x, d1 as J, d2 as D, d3 as C, d4 as S, a as b, d5 as Q, H as z, O as ee, d6 as I, d7 as U, a9 as ae, a8 as ne, a2 as te, d8 as _, d9 as E, da as P, db as le, dc as se, dd as re, de as oe, df as ie, dg as ce, dh as de, di as ue, dj as he, dk as me, dl as ge } from "./cards-BD6wm4iy.js";
import { E as W, P as xe } from "./Plug01Icon-COkwvIHg.js";
const pe = [
  ["path", { d: "M16 5.5H8C5.17157 5.5 3.75736 5.5 2.87868 6.37868C2 7.25736 2 8.67157 2 11.5V15C2 17.8284 2 19.2426 2.87868 20.1213C3.75736 21 5.17157 21 8 21H16C18.8284 21 20.2426 21 21.1213 20.1213C22 19.2426 22 17.8284 22 15V11.5C22 8.67157 22 7.25736 21.1213 6.37868C20.2426 5.5 18.8284 5.5 16 5.5Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12.5 9L10 13H14L11.5 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9 5.5V4.75C9 4.04777 9 3.69665 8.83147 3.44443C8.75851 3.33524 8.66476 3.24149 8.55557 3.16853C8.30335 3 7.95223 3 7.25 3C6.54777 3 6.19665 3 5.94443 3.16853C5.83524 3.24149 5.74149 3.33524 5.66853 3.44443C5.5 3.69665 5.5 4.04777 5.5 4.75V5.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M18.5 5.5V4.75C18.5 4.04777 18.5 3.69665 18.3315 3.44443C18.2585 3.33524 18.1648 3.24149 18.0556 3.16853C17.8033 3 17.4522 3 16.75 3C16.0478 3 15.6967 3 15.4444 3.16853C15.3352 3.24149 15.2415 3.33524 15.1685 3.44443C15 3.69665 15 4.04777 15 4.75V5.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], fe = [
  ["path", { d: "M5.17157 3.17148C4 4.34305 4 6.22867 4 9.99991L4 13.9999C4 17.7711 4 19.6568 5.17157 20.8283M5.17157 3.17148C6.34315 1.99991 8.22876 1.99991 12 1.99991C15.7712 1.99991 17.6569 1.99991 18.8284 3.17148M5.17157 3.17148C5.17157 3.17148 5.17157 3.17148 5.17157 3.17148ZM5.17157 20.8283C6.34315 21.9999 8.22876 21.9999 12 21.9999C15.7712 21.9999 17.6569 21.9999 18.8284 20.8283M5.17157 20.8283C5.17157 20.8283 5.17157 20.8283 5.17157 20.8283ZM18.8284 20.8283C20 19.6568 20 17.7711 20 13.9999L20 9.99991C20 6.22867 20 4.34305 18.8284 3.17148M18.8284 20.8283C18.8284 20.8283 18.8284 20.8283 18.8284 20.8283ZM18.8284 3.17148C18.8284 3.17148 18.8284 3.17148 18.8284 3.17148Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 10.9999L12 12.9999", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 5.49991L12 7.49991", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12 16.4999L12 18.4999", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], O = 800;
function V({
  name: e,
  locked: a,
  available: t,
  onLock: s,
  onUnlock: o,
  compact: l,
  full: d,
  className: h
}) {
  const [r, c] = u.useState(!1), [g, k] = u.useState(!1), y = u.useRef(void 0), $ = u.useRef(void 0), p = u.useRef(!1), v = u.useRef(!1);
  u.useEffect(
    () => () => {
      window.clearTimeout(y.current), window.clearTimeout($.current);
    },
    []
  ), u.useEffect(() => {
    c(!1), k(!1);
  }, [a]);
  const H = () => {
    window.clearTimeout(y.current), y.current = window.setTimeout(() => c(!1), 4e3);
  };
  if (!t) return null;
  const F = a ? r ? l ? "Hold" : "Hold to unlock" : "Unlock" : "Lock";
  return /* @__PURE__ */ n.jsxs(
    w,
    {
      size: "sm",
      variant: a && !r ? "secondary" : "primary",
      "data-tile-control": "",
      "aria-label": `${e}: ${a ? r ? "press and hold to unlock" : "unlock" : "lock"}`,
      onPressStart: () => {
        p.current = !1, !(!a || !r) && (window.clearTimeout(y.current), v.current = !0, k(!0), $.current = window.setTimeout(() => {
          p.current = !0, v.current = !1, k(!1), o();
        }, O));
      },
      onPressEnd: () => {
        v.current && (v.current = !1, window.clearTimeout($.current), k(!1), p.current || H());
      },
      onPress: () => {
        if (p.current) {
          p.current = !1;
          return;
        }
        if (!a) return s();
        r || (c(!0), H());
      },
      className: i("relative min-w-0 shrink-0 overflow-hidden rounded-full font-semibold", l ? "h-8 px-3 text-[12px]" : "h-9 px-4 text-[13px]", d && "w-full", h),
      style: a ? r ? { background: "color-mix(in srgb, hsl(36 95% 50%) 40%, var(--surface))", color: "hsl(30 70% 16%)" } : void 0 : { background: m, color: "white" },
      children: [
        a && r ? /* @__PURE__ */ n.jsx("span", { "aria-hidden": !0, className: "absolute inset-y-0 left-0 bg-[hsl(36_95%_50%)]", style: { width: g ? "100%" : "0%", transition: g ? `width ${O}ms linear` : "width 150ms ease-out" } }) : null,
        /* @__PURE__ */ n.jsx("span", { className: "relative", children: F })
      ]
    }
  );
}
function be({ e, size: a, act: t }) {
  const s = G(e), o = /* @__PURE__ */ n.jsx(
    V,
    {
      name: e.name,
      locked: e.state === "locked",
      available: e.available,
      onLock: () => t({ type: "lock", cmd: "lock" }),
      onUnlock: () => t({ type: "lock", cmd: "unlock" }),
      compact: a === "xs",
      full: a !== "xs" && a !== "w"
    }
  ), l = e.available ? { background: `linear-gradient(160deg, color-mix(in srgb, ${s.hue} ${s.safe ? 10 : 18}%, var(--surface)), var(--surface) 70%)` } : void 0, d = (h) => /* @__PURE__ */ n.jsx("span", { className: i("font-semibold leading-none tracking-[-0.02em]", h), style: { color: s.hue }, children: s.word });
  return /* @__PURE__ */ n.jsx(
    A,
    {
      size: a,
      label: e.name,
      name: a === "xs" ? s.word : e.name,
      className: i(!e.available && "pro-surface opacity-60", e.available && "shadow-[0_1px_2px_rgba(0,0,0,0.06)]"),
      style: l,
      state: a === "xs" ? e.name : d(a === "s" ? "text-[22px]" : a === "l" ? "text-[34px]" : "text-[24px]"),
      detail: /* @__PURE__ */ n.jsxs("span", { className: "flex flex-wrap items-center gap-x-2", children: [
        q(e),
        /* @__PURE__ */ n.jsx(j, { battery: e.battery, always: a === "l" })
      ] }),
      visual: (h) => a === "xs" || a === "w" ? null : /* @__PURE__ */ n.jsx(K, { icon: s.icon, hue: s.hue, px: a === "s" ? 34 : Math.round(h * 0.45) }),
      aside: a === "xs" || a === "w" ? o : a === "s" ? /* @__PURE__ */ n.jsx(j, { battery: e.battery }) : void 0,
      strip: a === "s" || a === "t" || a === "l" ? o : void 0
    }
  );
}
function ke({ e, size: a }) {
  const t = X(e), s = e.events.length, o = e.available ? s ? `${s}× in 6 h` : "None in 6 h" : "";
  return /* @__PURE__ */ n.jsx(
    A,
    {
      size: a,
      label: e.name,
      name: e.name,
      className: i("pro-surface", !e.available && "opacity-60"),
      state: /* @__PURE__ */ n.jsxs("span", { children: [
        /* @__PURE__ */ n.jsx("span", { className: "font-semibold", style: { color: e.isOn && e.available ? L : void 0 }, children: t.word }),
        o && a !== "t" && a !== "l" ? /* @__PURE__ */ n.jsxs("span", { className: "opacity-80", children: [
          " · ",
          o
        ] }) : null
      ] }),
      detail: a === "t" || a === "l" ? `${t.detail}${o ? ` · ${o}` : ""}` : t.detail,
      visual: (l) => a === "w" ? null : /* @__PURE__ */ n.jsx(K, { icon: J(e), hue: e.isOn && e.available ? L : x, px: a === "xs" ? 36 : a === "s" ? 34 : Math.round(l * 0.45), solid: e.isOn && e.available }),
      aside: /* @__PURE__ */ n.jsx(j, { battery: e.battery }),
      strip: e.available ? /* @__PURE__ */ n.jsx(Y, { times: e.events, hue: L, labels: a !== "s" }) : void 0
    }
  );
}
function ye({ s: e, px: a }) {
  const t = D(e), s = e.available ? t.alarm ? S : m : C, o = e.available ? t.alarm ? "motion-safe:animate-[had-blink_0.5s_steps(2)_infinite]" : "motion-safe:animate-[had-blink_3s_ease-in-out_infinite]" : "", l = e.battery;
  return /* @__PURE__ */ n.jsxs("span", { "aria-hidden": !0, className: "relative grid shrink-0 place-items-center", style: { width: a, height: a }, children: [
    /* @__PURE__ */ n.jsx("span", { className: "absolute inset-[6%] rounded-full bg-[linear-gradient(160deg,hsl(0_0%_100%),hsl(220_10%_88%))] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35),inset_0_-3px_0_rgba(0,0,0,0.06)] dark:bg-[linear-gradient(160deg,hsl(225_8%_34%),hsl(225_10%_20%))]" }),
    /* @__PURE__ */ n.jsx("span", { className: "absolute inset-[22%] rounded-full border border-black/5 dark:border-white/10" }),
    /* @__PURE__ */ n.jsx("span", { className: i("relative rounded-full", o), style: { width: Math.max(6, a * 0.12), height: Math.max(6, a * 0.12), background: s, boxShadow: `0 0 ${Math.round(a * 0.12)}px ${s}` } }),
    /* @__PURE__ */ n.jsx(b, { icon: Q(e), size: Math.round(a * 0.16), className: "absolute bottom-[26%] opacity-35" }),
    l !== null && a >= 80 ? /* @__PURE__ */ n.jsx("span", { className: "absolute bottom-[10%] h-1 w-[34%] overflow-hidden rounded-full bg-black/10 dark:bg-white/15", children: /* @__PURE__ */ n.jsx("span", { className: "block h-full rounded-full", style: { width: `${l}%`, background: l <= 20 ? S : m } }) }) : null
  ] });
}
function ve({ e, size: a }) {
  const t = D(e);
  return /* @__PURE__ */ n.jsx(
    A,
    {
      size: a,
      label: e.name,
      name: e.name,
      className: i("pro-surface", t.alarm && "ring-2 ring-inset ring-[hsl(4_82%_54%)]"),
      state: /* @__PURE__ */ n.jsx("span", { style: { color: t.hue }, children: t.alarm || !e.available ? t.word : a === "xs" || a === "s" ? t.detail : t.word }),
      detail: /* @__PURE__ */ n.jsxs("span", { className: "flex flex-wrap items-center gap-x-2", children: [
        t.detail,
        e.battery !== null ? /* @__PURE__ */ n.jsx(j, { battery: e.battery, always: !0 }) : null
      ] }),
      visual: (s) => /* @__PURE__ */ n.jsx(ye, { s: e, px: a === "xs" ? 46 : a === "s" ? 58 : s })
    }
  );
}
const N = "hsl(152 60% 42%)", T = "hsl(22 95% 56%)", R = (e) => e >= 60 ? `${Math.floor(e / 60)}h ${e % 60 ? `${e % 60}m` : ""}`.trim() : `${e}m`;
function Z(e) {
  return e.battery === null ? x : e.charging === "charging" ? N : e.battery <= 20 ? S : e.battery <= 35 ? C : m;
}
function f(e, a, t, s = !1) {
  const o = !e.available;
  switch (a) {
    case "battery":
      return {
        key: a,
        label: "Battery",
        value: e.battery === null ? "—" : `${e.battery}%`,
        sub: o ? "Asleep" : e.charging === "charging" ? `Charging${e.chargeMinutes ? ` · ${R(e.chargeMinutes)} to ${e.chargeLimit ?? 100}%` : ""}` : e.battery !== null && e.battery <= 20 ? "Low, charge soon" : e.charging === "plugged" ? "Plugged in" : "Not charging",
        icon: e.charging === "charging" ? W : pe,
        hue: Z(e),
        lit: e.charging === "charging"
      };
    case "range":
      return {
        key: a,
        label: "Range",
        value: e.rangeKm === null ? "—" : `${e.rangeKm} km`,
        sub: o ? "Asleep" : e.rangeKm !== null && e.rangeKm < 80 ? "Low range" : `${e.battery ?? "—"}% battery`,
        icon: fe,
        hue: e.rangeKm !== null && e.rangeKm < 80 ? C : x,
        lit: !1
      };
    case "charging": {
      const l = e.charging === "charging", d = e.can.charge && e.available && e.charging !== "unplugged" && e.charging !== null;
      return {
        key: a,
        label: "Charging",
        value: o ? "—" : l ? `${e.chargeKw ?? 0} kW` : e.charging === "plugged" ? "Plugged in" : "Unplugged",
        sub: o ? "Asleep" : l ? `${e.chargeMinutes ? `${R(e.chargeMinutes)} to ${e.chargeLimit ?? 100}%` : "Charging"}` : e.charging === "plugged" ? `Limit ${e.chargeLimit ?? 100}%` : "Not connected",
        icon: l ? W : xe,
        hue: l ? N : e.charging === "plugged" ? m : x,
        lit: l,
        control: d ? /* @__PURE__ */ n.jsx(w, { size: "sm", variant: l ? "secondary" : "primary", "data-tile-control": "", "aria-label": `${e.name}: ${l ? "stop" : "start"} charging`, onPress: () => t({ type: "charge", on: !l }), className: i("min-w-0 shrink-0 rounded-full font-semibold", s ? "h-8 px-3 text-[12px]" : "h-9 px-4 text-[13px]"), style: l ? void 0 : { background: N, color: "white" }, children: l ? "Stop" : "Charge" }) : void 0
      };
    }
    case "lock":
      return {
        key: a,
        label: "Doors",
        value: e.locked === null ? "—" : e.locked ? "Locked" : "Unlocked",
        sub: o ? "Asleep" : e.lastChanged ? `${e.locked ? "Locked" : "Unlocked"} ${I(e.lastChanged).toLowerCase()}` : "",
        icon: e.locked === !1 ? ae : ne,
        hue: e.locked === null ? x : e.locked ? m : C,
        lit: e.locked === !1,
        control: e.can.lock ? /* @__PURE__ */ n.jsx(V, { name: e.name, locked: !!e.locked, available: e.available && e.locked !== null, onLock: () => t({ type: "lock", cmd: "lock" }), onUnlock: () => t({ type: "lock", cmd: "unlock" }), compact: s }) : void 0
      };
    case "climate": {
      const l = !!e.climateOn;
      return {
        key: a,
        label: "Climate",
        value: e.cabinTemp === null ? "—" : `${e.cabinTemp.toFixed(1)}°`,
        sub: o ? "Asleep" : l ? `Heating to ${e.climateTarget ?? 21}°` : "Climate off",
        icon: U,
        hue: l ? T : x,
        lit: l,
        control: e.can.climate && e.available && e.climateOn !== null ? /* @__PURE__ */ n.jsx(w, { size: "sm", variant: l ? "secondary" : "primary", "data-tile-control": "", "aria-label": `${e.name}: climate ${l ? "off" : "on"}`, onPress: () => t({ type: "carClimate", on: !l }), className: i("min-w-0 shrink-0 rounded-full font-semibold", s ? "h-8 px-3 text-[12px]" : "h-9 px-4 text-[13px]"), style: l ? void 0 : { background: T, color: "white" }, children: l ? "Stop" : s ? "Heat" : "Precondition" }) : void 0
      };
    }
    default: {
      const l = e.location === "Home";
      return {
        key: a,
        label: "Location",
        value: e.location ?? "—",
        sub: o ? "Asleep" : e.lastChanged && !l ? `Since ${I(e.lastChanged).toLowerCase()}` : l ? "Parked at home" : "",
        icon: l ? z : ee,
        hue: l ? m : "hsl(205 85% 55%)",
        lit: !l && e.location !== null
      };
    }
  }
}
function B({ e, px: a, solid: t }) {
  const s = Math.round(a * 0.5);
  return /* @__PURE__ */ n.jsx("span", { "aria-hidden": !0, className: "grid shrink-0 place-items-center rounded-full", style: { width: a, height: a, background: t ? e.hue : `color-mix(in srgb, ${e.hue} 15%, transparent)`, color: t ? "white" : e.hue }, children: /* @__PURE__ */ n.jsx(b, { icon: e.icon, size: s, style: { width: s, height: s } }) });
}
function je({ c: e, act: a, px: t = 32 }) {
  const s = !!e.climateOn, o = e.available && e.climateOn !== null;
  return e.can.climate ? /* @__PURE__ */ n.jsx(
    w,
    {
      isIconOnly: !0,
      size: "sm",
      variant: s ? "primary" : "secondary",
      "data-tile-control": "",
      "aria-label": `${e.name}: ${s ? "stop preconditioning" : "precondition"}`,
      "aria-pressed": s,
      isDisabled: !o,
      onPress: () => a({ type: "carClimate", on: !s }),
      className: "min-w-0 shrink-0 rounded-full p-0",
      style: { width: t, height: t, ...s ? { background: T, color: "white" } : {} },
      children: /* @__PURE__ */ n.jsx(b, { icon: U, size: Math.round(t * 0.5) })
    }
  ) : null;
}
function we({ c: e, className: a }) {
  const t = e.uploadedPicture ?? e.picture;
  return /* @__PURE__ */ n.jsx("div", { "aria-hidden": !0, className: i("relative grid shrink-0 place-items-center", !e.available && "opacity-50 grayscale", a), children: t ? /* @__PURE__ */ n.jsx("img", { src: t, alt: "", draggable: !1, className: "absolute inset-0 h-full w-full object-contain" }) : /* @__PURE__ */ n.jsx(b, { icon: te, className: "h-4/5 w-auto opacity-20" }) });
}
const M = (e) => i("pro-surface", !e.available && "opacity-60");
function Ce({ c: e, className: a }) {
  const t = e.battery ?? 0;
  return /* @__PURE__ */ n.jsxs("div", { "aria-hidden": !0, className: i("relative h-2.5 overflow-hidden rounded-full bg-[color-mix(in_srgb,currentColor_8%,transparent)]", a), children: [
    /* @__PURE__ */ n.jsx("div", { className: i("absolute inset-y-0 left-0 rounded-full", e.charging === "charging" && "motion-safe:animate-pulse"), style: { width: `${t}%`, background: Z(e) } }),
    e.chargeLimit !== null ? /* @__PURE__ */ n.jsx("span", { className: "absolute inset-y-0 w-0.5 bg-current opacity-40", style: { left: `${e.chargeLimit}%` } }) : null
  ] });
}
function Ne({ e, size: a, act: t }) {
  if (a === "xs" || a === "s") {
    const r = f(e, e.focus, t, !0), c = e.focus === "climate" ? null : r.control, g = /* @__PURE__ */ n.jsx(je, { c: e, act: t, px: a === "xs" ? 34 : 36 });
    return a === "xs" ? /* @__PURE__ */ n.jsx(_, { label: `${e.name} ${r.label}`, className: M(e), children: /* @__PURE__ */ n.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
      /* @__PURE__ */ n.jsx(B, { e: r, px: 38, solid: r.lit }),
      /* @__PURE__ */ n.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ n.jsx(E, { className: "line-clamp-1 truncate text-[14px]", children: r.value }),
        /* @__PURE__ */ n.jsxs(P, { className: "text-[12px]", children: [
          e.name,
          " · ",
          r.label
        ] })
      ] }),
      c ?? g
    ] }) }) : /* @__PURE__ */ n.jsx(_, { label: `${e.name} ${r.label}`, className: M(e), children: /* @__PURE__ */ n.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ n.jsx(B, { e: r, px: 40, solid: r.lit }),
        /* @__PURE__ */ n.jsx("span", { className: "pt-0.5 text-[11px] font-semibold uppercase tracking-wide opacity-50", children: r.label })
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "mt-auto flex items-end gap-2", children: [
        /* @__PURE__ */ n.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ n.jsx("p", { className: "truncate text-[22px] font-semibold leading-none tracking-[-0.02em] tabular-nums", style: { color: r.lit ? r.hue : void 0 }, children: r.value }),
          /* @__PURE__ */ n.jsx(P, { className: "mt-1 text-[12px]", children: c ? e.name : r.sub || e.name })
        ] }),
        c ? null : g
      ] }),
      c ? /* @__PURE__ */ n.jsxs("div", { className: "mt-2 flex items-center gap-2", children: [
        /* @__PURE__ */ n.jsx("div", { className: "min-w-0 flex-1 [&>button]:w-full", children: c }),
        g
      ] }) : null
    ] }) });
  }
  const s = f(e, "battery", t), o = (a === "w" ? ["lock", "climate", "location"] : ["climate", "location"]).map((r) => f(e, r, t)), l = f(e, "lock", t, a === "w").control, d = f(e, "climate", t, a === "w").control, h = /* @__PURE__ */ n.jsxs("div", { className: "flex items-baseline gap-2", children: [
    /* @__PURE__ */ n.jsx("p", { className: i("font-semibold leading-none tracking-[-0.03em] tabular-nums", a === "l" ? "text-[36px]" : "text-[28px]"), style: { color: e.charging === "charging" ? N : void 0 }, children: s.value }),
    /* @__PURE__ */ n.jsx("p", { className: "text-[13px] opacity-60", children: e.rangeKm !== null ? `${e.rangeKm} km` : "" })
  ] });
  return /* @__PURE__ */ n.jsx(_, { label: e.name, className: M(e), children: /* @__PURE__ */ n.jsxs("div", { className: i("flex h-full", a === "w" ? "gap-3 p-3.5" : "flex-col p-4", a === "l" && "p-5"), children: [
    /* @__PURE__ */ n.jsxs("div", { className: i("flex min-w-0 flex-col", a === "w" ? "w-[46%] shrink-0 justify-between" : ""), children: [
      /* @__PURE__ */ n.jsx("div", { className: "flex items-start gap-2", children: /* @__PURE__ */ n.jsx(E, { className: "line-clamp-1 flex-1", children: e.name }) }),
      /* @__PURE__ */ n.jsx("div", { className: i("relative", a === "w" ? "h-14" : a === "t" ? "my-1 h-14" : "my-2 h-20"), children: /* @__PURE__ */ n.jsx(we, { c: e, className: "absolute inset-0" }) }),
      /* @__PURE__ */ n.jsx(Ce, { c: e })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: i("flex min-w-0 flex-1 flex-col", a === "w" ? "justify-between py-0.5" : "mt-2.5 gap-2"), children: [
      h,
      a === "t" ? null : /* @__PURE__ */ n.jsx("p", { className: "-mt-1 truncate text-[12px] opacity-60", children: s.sub }),
      /* @__PURE__ */ n.jsx("div", { className: "flex flex-wrap gap-1", children: o.map((r) => /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold", style: { background: `color-mix(in srgb, ${r.hue} ${r.lit ? 18 : 9}%, transparent)`, color: r.lit ? r.hue : void 0 }, children: [
        /* @__PURE__ */ n.jsx(b, { icon: r.icon, size: 12, style: { color: r.hue } }),
        r.value
      ] }, r.key)) }),
      a !== "w" ? /* @__PURE__ */ n.jsxs("div", { className: i("mt-auto flex gap-2", a === "t" && "flex-col [&>button]:w-full"), children: [
        l,
        d
      ] }) : null
    ] })
  ] }) });
}
const $e = {
  light: ge,
  switch: me,
  fan: he,
  climate: ue,
  cover: de,
  reading: ce,
  media: ie,
  scene: oe,
  camera: re,
  lock: be,
  opening: se,
  motion: ke,
  safety: ve,
  vacuum: le,
  car: Ne
};
function Me({ e, size: a, act: t }) {
  const s = $e[e.kind];
  return /* @__PURE__ */ n.jsx(s, { e, size: a, act: t });
}
export {
  Me as C,
  V as G,
  fe as R
};
