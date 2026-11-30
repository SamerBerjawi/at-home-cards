import { b as us, d as en, ac as sn, r as $, b8 as Ze, ah as tn, d0 as an, dh as nn, j as e, c, a as N, af as ln, bK as V, F as ze, A as I, cO as d, cQ as u, cP as x, q as Me, t as rn, B as ya, aA as Te, ee as Y, ef as We, eg as wa, P as Zs, eh as Na, bt as et, a5 as B, br as Gs, ei as Ae, e7 as st, ea as tt, dd as ne, ej as sa, ek as ta, el as at, J as Ns, K as nt, cC as le, cK as xe, cJ as F, bB as Qe, d_ as on, em as ka, L as ks, c9 as cn, y as dn, d1 as hn } from "./cards-uD8TN-5a.js";
import { a as mn, c as vs, r as Cs, p as Ie, B as L, b as va, w as O, I as v, d as es, V as g, e as re, N as Z, h as U, f as De, g as W, T as pe, i as xs, s as aa, j as un, o as lt, k as ye, u as xn, l as pn, W as M, m as Ca, O as K, n as $s, q as na, t as fn, v as la, x as $a } from "./vehicleTileKit-EjRbFqin.js";
import { N as rt, r as gn, s as jn, w as bn, m as yn, a as it, y as La, b as ce, c as S, d as wn, e as Nn } from "./sampleVehicles-De3FMb1C.js";
import { buildMobilityHome as kn, mobilityCalls as vn } from "./index-CkHDP8YV.js";
import { u as Cn } from "./useMinuteTick-BgP8ZpJm.js";
import { G as Sa, R as ot, C as $n } from "./chosenTiles-DLQ0siKj.js";
import { S as ra, G as Ln } from "./RoomGrid-udosesaO.js";
import { B as Sn, R as Ls } from "./Route01Icon-C_LziV_y.js";
import { W as Mn } from "./WindPowerIcon-CSbtZDNv.js";
import { M as ct } from "./Megaphone01Icon-BrGdZ0iP.js";
import { C as we } from "./Calendar03Icon-CIoB1bC6.js";
import { S as Ue, A as Ve, R as Tn, L as Wn } from "./Refresh01Icon-C62dr1gI.js";
const An = [
  ["path", { d: "M3 17.5V15.6326C3 14.3931 3 13.7733 3.14742 13.1797C3.16894 13.0931 3.19276 13.0071 3.21888 12.9217C3.39786 12.3369 3.71673 11.8054 4.35447 10.7426C4.4233 10.6278 4.45773 10.5705 4.48413 10.5093C4.48799 10.5003 4.49173 10.4913 4.49533 10.4822C4.51993 10.4203 4.53615 10.3554 4.5686 10.2256L4.8638 9.04478C5.40947 6.86211 5.68231 5.77077 6.49609 5.13538C7.30988 4.5 8.4348 4.5 10.6847 4.5H13.3153C15.5652 4.5 16.6901 4.5 17.5039 5.13538C18.3177 5.77077 18.5905 6.86211 19.1362 9.04478L19.4314 10.2256C19.4638 10.3554 19.4801 10.4203 19.5047 10.4822C19.5083 10.4913 19.512 10.5003 19.5159 10.5093C19.5423 10.5705 19.5767 10.6278 19.6455 10.7426C20.2833 11.8054 20.6021 12.3369 20.7811 12.9217C20.8072 13.0071 20.8311 13.0931 20.8526 13.1797C21 13.7733 21 14.3931 21 15.6326V17.5C21 18.4428 21 18.9142 20.7071 19.2071C20.4142 19.5 19.9428 19.5 19 19.5C18.0572 19.5 17.5858 19.5 17.2929 19.2071C17 18.9142 17 18.4428 17 17.5V17H7V17.5C7 18.4428 7 18.9142 6.70711 19.2071C6.41421 19.5 5.94281 19.5 5 19.5C4.05719 19.5 3.58579 19.5 3.29289 19.2071C3 18.9142 3 18.4428 3 17.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19 10L21 9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M5 10L3 9.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M5 10H6.55556H15.4444H19", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M3.5 13.5H5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M19 13.5H20.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M8 13.5H16", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "6" }]
], dt = [
  ["path", { d: "M9 2L9 5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15 2L15 5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 18L12 22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12.6939 8.5L10.6029 10.6749C10.3788 10.9079 10.5394 11.2433 10.9048 11.3053L13.0952 11.6773C13.4848 11.7434 13.6334 12.1147 13.361 12.3413L10.7666 14.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M14.3066 5L9.69342 5C7.5551 5 6.48594 5 5.89527 5.69774C5.3046 6.39548 5.46717 7.46639 5.79232 9.60823L6.31604 13.0581C6.83606 16.4836 8.28588 18 12 18C15.7141 18 17.1639 16.4836 17.684 13.0581L18.2077 9.60823C18.5328 7.46639 18.6954 6.39548 18.1047 5.69774C17.5141 5 16.4449 5 14.3066 5Z", stroke: "currentColor", strokeWidth: "1.5", key: "4" }]
], Rn = [
  ["path", { d: "M6.5 3H10M10 3H13.5M10 3V5.5", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.5 16H22M22 16V13M22 16V19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M8.07037 20.5H16.5C17.4428 20.5 17.9142 20.5 18.2071 20.2071C18.5 19.9142 18.5 19.4428 18.5 18.5V13.5C18.5 12.5572 18.5 12.0858 18.2071 11.7929C17.9142 11.5 17.4428 11.5 16.5 11.5M14.0937 9.3906C13.8031 8.95463 13.6578 8.73665 13.4367 8.61833C13.2156 8.5 12.9536 8.5 12.4296 8.5H7.73607C7.13466 8.5 6.83395 8.5 6.5923 8.64935C6.35065 8.7987 6.21617 9.06766 5.94721 9.60557L5 11.5H4C3.05719 11.5 2.58579 11.5 2.29289 11.7929C2 12.0858 2 12.5572 2 13.5V15.5C2 16.4428 2 16.9142 2.29289 17.2071C2.58579 17.5 3.05719 17.5 4 17.5H5L5.35157 18.0274", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M3 21L21 3", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "3" }]
], Ma = [
  ["path", { d: "M6.5 3.25H10M10 3.25H13.5M10 3.25V5.75", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.5 16.25H22M22 16.25V13.25M22 16.25V19.25", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M5.94721 9.85557L5 11.75H4C3.05719 11.75 2.58579 11.75 2.29289 12.0429C2 12.3358 2 12.8072 2 13.75V15.75C2 16.6928 2 17.1642 2.29289 17.4571C2.58579 17.75 3.05719 17.75 4 17.75H5L6.40627 19.8594C6.69691 20.2954 6.84223 20.5133 7.06333 20.6317C7.28442 20.75 7.5464 20.75 8.07037 20.75H16.5C17.4428 20.75 17.9142 20.75 18.2071 20.4571C18.5 20.1642 18.5 19.6928 18.5 18.75V13.75C18.5 12.8072 18.5 12.3358 18.2071 12.0429C17.9142 11.75 17.4428 11.75 16.5 11.75H15.5L14.0937 9.6406C13.8031 9.20463 13.6578 8.98665 13.4367 8.86833C13.2156 8.75 12.9536 8.75 12.4296 8.75H7.73607C7.13466 8.75 6.83395 8.75 6.5923 8.89935C6.35065 9.0487 6.21617 9.31766 5.94721 9.85557Z", stroke: "currentColor", strokeLinecap: "square", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], Pn = [
  ["path", { d: "M19.4626 3.99352C16.7809 2.3486 14.4404 3.01148 13.0344 4.06738C12.4578 4.50033 12.1696 4.7168 12 4.7168C11.8304 4.7168 11.5422 4.50033 10.9656 4.06738C9.55962 3.01148 7.21909 2.3486 4.53744 3.99352C1.01807 6.1523 0.221719 13.2742 8.33953 19.2827C9.88572 20.4272 10.6588 20.9994 12 20.9994C13.3412 20.9994 14.1143 20.4272 15.6605 19.2827C23.7783 13.2742 22.9819 6.1523 19.4626 3.99352Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 9V15M9 12L15 12", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], Ta = [
  ["path", { d: "M18 8C18.9751 8.09652 19.6314 8.31467 20.1213 8.80768C21 9.69197 21 11.1152 21 13.9617C21 16.8082 21 18.2314 20.1213 19.1157C19.2426 20 17.8284 20 15 20H9C6.17157 20 4.75736 20 3.87868 19.1157C3 18.2314 3 16.8082 3 13.9617C3 11.1152 3 9.69197 3.87868 8.80768C4.36857 8.31467 5.02492 8.09652 6 8", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18 20V22M6 20V22", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12 12V16", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M16 12V16", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M8 12V16", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M14.5 8C16.2321 5 12.7679 5 14.5 2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M9.5 8C11.2321 5 7.76795 5 9.5 2", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "6" }]
], os = [
  ["path", { d: "M7 18V11.5C7 10.6716 6.32843 10 5.5 10C4.67157 10 4 10.6716 4 11.5V16C4 17.1046 4.89543 18 6 18H7Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M20 16V11.5C20 10.6716 19.3284 10 18.5 10C17.6716 10 17 10.6716 17 11.5V18H18C19.1046 18 20 17.1046 20 16Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M17 14H7V18H17V14Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M14.5 22H9.5V18H14.5V22Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M7 22H17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M18.5 10V8C18.5 5.17157 18.5 3.75736 17.6213 2.87868C16.7426 2 15.3284 2 12.5 2H11.5C8.67157 2 7.25736 2 6.37868 2.87868C5.5 3.75736 5.5 5.17157 5.5 8V10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
], Wa = [
  ["path", { d: "M18.7088 3.49546C16.8165 2.55394 14.5009 2.00012 12 2.00012C9.4991 2.00012 7.1835 2.55394 5.29116 3.49547C4.36318 3.95718 3.89919 4.18804 3.4496 4.91391C3 5.63978 3 6.3426 3 7.74826V11.2372C3 16.9206 7.54236 20.0805 10.173 21.4339C10.9067 21.8114 11.2735 22.0001 12 22.0001C12.7265 22.0001 13.0933 21.8114 13.8269 21.4339C16.4576 20.0805 21 16.9206 21 11.2372L21 7.74827C21 6.34261 21 5.63978 20.5504 4.91391C20.1008 4.18804 19.6368 3.95718 18.7088 3.49546Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 9.00012V10.0001M11 9.50012C11 9.76534 11.1054 10.0197 11.2929 10.2072C11.4804 10.3948 11.7348 10.5001 12 10.5001C12.2652 10.5001 12.5196 10.3948 12.7071 10.2072C12.8946 10.0197 13 9.76534 13 9.50012C13 9.23491 12.8946 8.98055 12.7071 8.79302C12.5196 8.60548 12.2652 8.50012 12 8.50012C11.7348 8.50012 11.4804 8.60548 11.2929 8.79302C11.1054 8.98055 11 9.23491 11 9.50012Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12.75 14.0001H11.25L12 10.5001L12.75 14.0001Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], ht = [
  ["path", { d: "M10 10C10 11.1046 10.8954 12 12 12C13.1046 12 14 11.1046 14 10C14 8.89543 13.1046 8 12 8C10.8954 8 10 8.89543 10 10Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.2454 15C19.3433 13.6304 20 11.8919 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 11.8919 4.65672 13.6304 5.75463 15", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3 18.5C3 17.0955 3 16.3933 3.30335 15.8889C3.43468 15.6705 3.60343 15.483 3.79997 15.3371C4.25398 15 4.88598 15 6.15 15H17.85C19.114 15 19.746 15 20.2 15.3371C20.3966 15.483 20.5653 15.6705 20.6966 15.8889C21 16.3933 21 17.0955 21 18.5C21 19.9045 21 20.6067 20.6966 21.1111C20.5653 21.3295 20.3966 21.517 20.2 21.6629C19.746 22 19.114 22 17.85 22H6.15C4.88598 22 4.25398 22 3.79997 21.6629C3.60343 21.517 3.43468 21.3295 3.30335 21.1111C3 20.6067 3 19.9045 3 18.5Z", stroke: "currentColor", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M11 18H13", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M15.8904 6.61055L17.9018 4.59912", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], In = [
  ["path", { d: "M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.9181 10.4125C17.9491 10.8367 16.4851 11.218 15.1595 10.7168C13.2638 10 12.2893 10 12 10C11.7107 10 10.7362 10 8.84049 10.7168C7.51492 11.218 6.05092 10.8367 5.08186 10.4125M19 13.2548C16.8546 13.6631 13.6079 14.878 13.5238 19M10.4762 19C10.3921 14.878 7.14544 13.6631 5 13.2548", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12.008 13L11.999 13", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", key: "2" }]
], ps = [
  ["path", { d: "M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M14 2.20004C13.3538 2.06886 12.6849 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 11.3151 21.9311 10.6462 21.8 10", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12.0303 11.9625L16.5832 7.4096M19.7404 4.34462L19.1872 2.35748C19.0853 2.03011 18.6914 1.89965 18.4259 2.11662C16.9898 3.29018 15.4254 4.87091 16.703 7.36419C19.2771 8.56455 20.7466 6.94584 21.8733 5.5853C22.0975 5.3146 21.9623 4.90767 21.6247 4.81005L19.7404 4.34462Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
];
function Dn(s, t) {
  const n = s.deviceId ? t[s.deviceId] : void 0;
  return n === rt ? { ...s, image: null, picture: null } : n ? { ...s, image: n } : s;
}
function On(s, t) {
  const n = s.deviceId ? t[s.deviceId] : void 0;
  return n === rt ? "none" : n ? "upload" : "entity";
}
const Bn = (s) => [...new Set([s.image, s.picture].filter((t) => !!t))], Hn = (s) => /\/api\/(image|camera)_proxy\/[^?]+\?(?:.*&)?token=/.test(s), En = 15 * 6e4;
function Fn(s, t, n = (a) => a) {
  const a = s.map((o) => ({ t: o.timestamp, v: Number.parseFloat(o.state) })).filter((o) => Number.isFinite(o.v) && Number.isFinite(o.t)).sort((o, h) => o.t - h.t), l = [];
  let r = 0, i = 0;
  for (let o = 95; o >= 0; o--) {
    const h = t - o * En;
    let m = i;
    for (; r < a.length && a[r].t <= h; )
      m = Math.max(m, a[r].v), i = a[r].v, r++;
    l.push(Math.max(0, Math.round(n(m))));
  }
  return l;
}
function _n() {
  var qt, Xt, Jt, zt;
  const { states: s, registry: t, devices: n, zones: a, connection: l, loading: r } = us(
    en((j) => ({ states: j.states, registry: j.rawEntityRegistry, devices: j.rawDevices, zones: j.resolvedZones, connection: j.connectionStatus, loading: j.isLoading }))
  ), { config: i, updateConfig: o, uploadVehicleAsset: h } = sn(), m = $.useMemo(() => gn(i.preferences), [i.preferences]), p = $.useMemo(() => {
    var j, R, C, P;
    return { car: ((R = (j = i.mobility) == null ? void 0 : j.car) == null ? void 0 : R.vehicleImageUrl) ?? null, bike: ((P = (C = i.mobility) == null ? void 0 : C.bike) == null ? void 0 : P.bikeImageUrl) ?? null };
  }, [(Xt = (qt = i.mobility) == null ? void 0 : qt.car) == null ? void 0 : Xt.vehicleImageUrl, (zt = (Jt = i.mobility) == null ? void 0 : Jt.bike) == null ? void 0 : zt.bikeImageUrl]), f = Cn(), [y, w] = $.useState({}), T = $.useMemo(
    () => kn({ states: s, registry: t, devices: n, zones: a, now: Date.now(), speeds: y, images: p }),
    // `tick` refreshes the "2 min ago" lines on an idle page.
    [s, t, n, a, y, p, f]
  ), q = T.sources.map((j) => j.speedEntity).filter((j) => !!j).join(",");
  $.useEffect(() => {
    if (!q) return;
    let j = !1;
    const R = async () => {
      var Fe, is;
      const P = Date.now(), rs = {};
      for (const _e of q.split(",")) {
        const ea = await an(_e, new Date(P - 108e6).toISOString(), new Date(P).toISOString()).catch(() => []), Ja = String(((is = (Fe = us.getState().states[_e]) == null ? void 0 : Fe.attributes) == null ? void 0 : is.unit_of_measurement) ?? "");
        rs[_e] = ea.length ? Fn(ea, P, Ja === "m/s" ? (za) => za * 3.6 : void 0) : [];
      }
      j || w(rs);
    };
    R();
    const C = setInterval(() => void R(), 5 * 6e4);
    return () => {
      j = !0, clearInterval(C);
    };
  }, [q]);
  const A = T.sources.map((j) => j.odometerEntity).filter((j) => !!j).join(","), [ke, ts] = $.useState({});
  $.useEffect(() => {
    if (!A) return;
    let j = !1;
    const R = async () => {
      const P = /* @__PURE__ */ new Date(), rs = new Date(P.getFullYear(), P.getMonth() - 23, 1), Fe = await Ze.sendRequest("recorder/statistics_during_period", { start_time: rs.toISOString(), end_time: P.toISOString(), statistic_ids: A.split(","), period: "month", types: ["change", "state", "max"] }).catch(() => null);
      !j && Fe && ts(Object.fromEntries(Object.entries(Fe).map(([is, _e]) => [is, yn(_e ?? [])])));
    };
    R();
    const C = setInterval(() => void R(), 36e5);
    return () => {
      j = !0, clearInterval(C);
    };
  }, [A]);
  const z = Ze.isDemo() && T.home.vehicles.length === 0, [Ds, ie] = $.useState(() => jn("fleet")), oe = l === "disconnected", [as, ns] = $.useState(null);
  $.useEffect(() => {
    !oe && T.home.vehicles.length && ns(Date.now());
  }, [oe, T.home]);
  const { call: Oe, setOptimistic: Be } = tn(), He = $.useRef(T.sources);
  He.current = T.sources;
  const ls = $.useCallback(
    (j, R) => {
      if (z) {
        ie((C) => ({ ...C, vehicles: C.vehicles.map((P) => P.id === j ? mn(P, R) : P) }));
        return;
      }
      for (const C of vn(He.current, j, R))
        C.optimistic && Be(C.entityId, C.optimistic.state, C.optimistic.attributes), Oe(C.domain, C.service, C.data, C.entityId);
    },
    [Oe, Be, z]
  ), b = $.useMemo(() => {
    const j = new Map(T.sources.map((C) => [C.vehicle.id, C.odometerEntity])), R = (C) => {
      const P = ke[j.get(C.id) ?? ""];
      return P != null && P.length ? { ...C, history: { months: P, allowance: null, price: null } } : C;
    };
    return { ...T.home, vehicles: T.home.vehicles.map((C) => R(Dn(C, m))) };
  }, [T.home, T.sources, m, ke]), H = z ? Ds : b, [ae, Gt] = $.useState(null), [Ee, Os] = $.useState(null), Bs = $.useCallback(
    (j, R) => o((C) => ({ ...C, preferences: bn(C.preferences, j, R) })),
    [o]
  ), Xa = $.useMemo(
    () => z ? null : {
      source: (j) => On(j, m),
      hasOwn: (j) => !!j.picture,
      busy: (j) => ae === j.id,
      error: (j) => ae === null && (Ee != null && Ee.startsWith(`${j.id}|`)) ? Ee.slice(j.id.length + 1) : null,
      choose: (j, R) => {
        j.deviceId && (Os(null), Bs(j.deviceId, R === "none" ? rt : null));
      },
      upload: async (j, R) => {
        if (j.deviceId) {
          Gt(j.id), Os(null);
          try {
            const C = await h(R, `car_${j.deviceId}`.slice(0, 30));
            await Bs(j.deviceId, C);
          } catch {
            Os(`${j.id}|Could not upload the picture. PNG, JPEG or WebP up to 5 MB; uploading needs an admin.`);
          } finally {
            Gt(null);
          }
        }
      }
    },
    [z, m, ae, Ee, Bs, h]
  ), Kt = H.vehicles.length === 0, Qt = Kt && !z && (r || !oe && t.length === 0);
  return { home: H, act: ls, loading: Qt, notSetUp: Kt && !Qt && !oe, offline: oe, lastSeen: as, demo: z, pictures: Xa };
}
$.lazy(() => import("./CarMap-C19AH3mY.js"));
const ee = { good: "hsl(152 55% 42%)", info: "hsl(212 80% 54%)", warn: "hsl(36 95% 50%)", bad: "hsl(4 82% 54%)" }, Un = (s) => s === "good" ? V : s === "info" ? ze : I, Vn = (s) => s.kind === "bike" ? Sn : An;
$.createContext("plain");
function Aa({ v: s, size: t = 96, className: n, stage: a }) {
  const l = Bn(s), [r, i] = $.useState([]), o = l.find((w) => !r.includes(w)) ?? null, h = us((w) => w.serverUrl), m = o && Hn(o) ? nn(o, h) : null, p = ln(m ? null : o), f = m || p, y = t * (a ? 2.3 : 1.6);
  return o && f ? /* @__PURE__ */ e.jsx("img", { src: f, alt: "", onError: () => i((w) => [...w, o]), className: c("object-contain", n), style: { width: y, height: t } }) : a ? /* @__PURE__ */ e.jsx(Ra, { kind: s.kind, className: n, style: { width: y, height: t } }) : /* @__PURE__ */ e.jsx("span", { "aria-hidden": !0, className: c("grid shrink-0 place-items-center rounded-[30%] bg-[color-mix(in_oklab,var(--accent)_14%,transparent)] text-[var(--accent)]", n), style: { width: t, height: t }, children: /* @__PURE__ */ e.jsx(N, { icon: Vn(s), size: Math.round(t * 0.5), strokeWidth: 1.4 }) });
}
function Ra({ kind: s, className: t, style: n }) {
  const a = $.useId().replace(/:/g, ""), l = "color-mix(in oklab, var(--foreground) 62%, transparent)", r = "color-mix(in oklab, var(--foreground) 26%, transparent)";
  return s === "bike" ? /* @__PURE__ */ e.jsxs("svg", { "aria-hidden": !0, viewBox: "0 0 400 160", className: t, style: n, preserveAspectRatio: "xMidYMax meet", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", children: [
    [110, 290].map((i) => /* @__PURE__ */ e.jsxs("g", { children: [
      /* @__PURE__ */ e.jsx("circle", { cx: i, cy: 110, r: 44, stroke: l, strokeWidth: 1.6 }),
      /* @__PURE__ */ e.jsx("circle", { cx: i, cy: 110, r: 37, stroke: r, strokeWidth: 1 }),
      /* @__PURE__ */ e.jsx("circle", { cx: i, cy: 110, r: 4, stroke: l, strokeWidth: 1.2 })
    ] }, i)),
    /* @__PURE__ */ e.jsx("path", { d: "M110 110 L176 46 L262 46 L290 110 M176 46 L196 110 L262 46 M196 110 L110 110", stroke: l, strokeWidth: 2.2 }),
    /* @__PURE__ */ e.jsx("path", { d: "M164 32 L192 32 M262 46 L252 18 L282 14", stroke: l, strokeWidth: 2 }),
    /* @__PURE__ */ e.jsx("rect", { x: 184, y: 52, width: 56, height: 11, rx: 5.5, stroke: r, strokeWidth: 1.2 })
  ] }) : /* @__PURE__ */ e.jsxs("svg", { "aria-hidden": !0, viewBox: "0 0 400 140", className: t, style: n, preserveAspectRatio: "xMidYMax meet", fill: "none", strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e.jsx("defs", { children: /* @__PURE__ */ e.jsxs("linearGradient", { id: `b${a}`, x1: "0", y1: "0", x2: "0", y2: "1", children: [
      /* @__PURE__ */ e.jsx("stop", { offset: "0", stopColor: "var(--foreground)", stopOpacity: 0.07 }),
      /* @__PURE__ */ e.jsx("stop", { offset: "1", stopColor: "var(--foreground)", stopOpacity: 0.01 })
    ] }) }),
    /* @__PURE__ */ e.jsx(
      "path",
      {
        d: "M30 104 C26 96 26 86 31 80 L40 68 C74 56 112 36 160 30 C200 26 236 27 262 34 C284 41 300 51 314 60 C342 63 366 67 378 75 C386 81 388 92 384 102 L376 106 L346 106 A36 36 0 0 0 274 106 L128 106 A36 36 0 0 0 56 106 Z",
        fill: `url(#b${a})`,
        stroke: l,
        strokeWidth: 1.5
      }
    ),
    /* @__PURE__ */ e.jsx("path", { d: "M78 65 C110 48 140 40 170 37 C210 34 240 36 258 40 C272 44 284 51 294 60 Z", fill: "var(--foreground)", fillOpacity: 0.06, stroke: l, strokeWidth: 1.2 }),
    /* @__PURE__ */ e.jsx("path", { d: "M198 36 L195 62", stroke: l, strokeWidth: 1.2 }),
    /* @__PURE__ */ e.jsx("path", { d: "M38 82 C150 74 260 70 372 79", stroke: r, strokeWidth: 1 }),
    /* @__PURE__ */ e.jsx("path", { d: "M194 66 L192 104 M118 70 L118 104", stroke: r, strokeWidth: 1 }),
    /* @__PURE__ */ e.jsx("path", { d: "M222 76 L238 76 M146 78 L160 78", stroke: l, strokeWidth: 1.4 }),
    /* @__PURE__ */ e.jsx("path", { d: "M356 70 C366 72 374 74 380 78", stroke: l, strokeWidth: 2.4 }),
    /* @__PURE__ */ e.jsx("path", { d: "M33 77 L48 69", stroke: l, strokeWidth: 2.4 }),
    [92, 310].map((i) => /* @__PURE__ */ e.jsxs("g", { children: [
      /* @__PURE__ */ e.jsx("circle", { cx: i, cy: 106, r: 30, stroke: l, strokeWidth: 1.5 }),
      /* @__PURE__ */ e.jsx("circle", { cx: i, cy: 106, r: 21, stroke: r, strokeWidth: 1 }),
      [0, 72, 144, 216, 288].map((o) => /* @__PURE__ */ e.jsx("path", { d: `M${i} 106 L${i + 20 * Math.cos(o * Math.PI / 180)} ${106 + 20 * Math.sin(o * Math.PI / 180)}`, stroke: r, strokeWidth: 1 }, o)),
      /* @__PURE__ */ e.jsx("circle", { cx: i, cy: 106, r: 4.5, stroke: l, strokeWidth: 1.2 })
    ] }, i))
  ] });
}
const qe = (s) => {
  var t;
  return ((t = s.charging) == null ? void 0 : t.state) === "charging" ? Me : (s.level ?? 100) < 20 ? rn : ya;
}, D = (s) => s.kind === "bike" ? "Battery" : "Charge";
function cs({ v: s, px: t, children: n }) {
  var y, w;
  const a = Ie(s.level), l = vs(s), r = Math.max(5, Math.round(t * 0.08)), i = t / 2 - r / 2 - 2, o = t / 2, h = (T) => Y + We * T / 100, m = s.kind === "car" ? ((y = s.charging) == null ? void 0 : y.target) ?? null : null, p = m !== null ? [o + (i - r) * Math.cos(h(m) * Math.PI / 180), o + (i - r) * Math.sin(h(m) * Math.PI / 180), o + (i + r) * Math.cos(h(m) * Math.PI / 180), o + (i + r) * Math.sin(h(m) * Math.PI / 180)] : null, f = ((w = s.charging) == null ? void 0 : w.state) === "charging";
  return /* @__PURE__ */ e.jsxs("div", { className: "relative shrink-0", style: { width: t, height: t }, role: "img", "aria-label": `${a}% charge${m !== null ? `, limit ${m}%` : ""}`, children: [
    /* @__PURE__ */ e.jsxs("svg", { "aria-hidden": !0, width: t, height: t, className: "absolute inset-0", children: [
      /* @__PURE__ */ e.jsx("path", { d: Te(o, o, i, Y, Y + We), fill: "none", stroke: "currentColor", strokeOpacity: 0.12, strokeWidth: r, strokeLinecap: "round" }),
      a > 0 ? /* @__PURE__ */ e.jsx("path", { d: Te(o, o, i, Y, Math.max(Y + 0.5, h(a))), fill: "none", stroke: l, strokeWidth: r, strokeLinecap: "round", style: { filter: `drop-shadow(0 0 ${r}px color-mix(in srgb, ${l} 55%, transparent))` }, className: c(f && "motion-safe:animate-pulse") }) : null,
      p ? /* @__PURE__ */ e.jsx("line", { x1: p[0], y1: p[1], x2: p[2], y2: p[3], stroke: "currentColor", strokeOpacity: 0.7, strokeWidth: 2, strokeLinecap: "round" }) : null
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "absolute inset-0 grid place-items-center", children: n })
  ] });
}
function Yn({ v: s, size: t }) {
  var o, h;
  const n = vs(s), a = Cs(s), l = s.kind === "car" ? ((o = s.charging) == null ? void 0 : o.target) ?? null : null, r = { backgroundImage: `radial-gradient(90% 80% at 20% 20%, color-mix(in srgb, ${n} ${Math.round(8 + Ie(s.level) / 6)}%, transparent), transparent 70%)` }, i = /* @__PURE__ */ e.jsx(N, { icon: qe(s), size: 18, style: { color: n } });
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: D(s), className: "pro-surface", style: r, children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    /* @__PURE__ */ e.jsx(cs, { v: s, px: 44, children: /* @__PURE__ */ e.jsx(N, { icon: qe(s), size: 15, style: { color: n } }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsxs("p", { className: "text-[15px] font-semibold tabular-nums", children: [
        s.level ?? "—",
        "%"
      ] }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: a ?? D(s) })
    ] })
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: D(s), className: "pro-surface", style: r, children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(cs, { v: s, px: 66, children: /* @__PURE__ */ e.jsxs("span", { className: "text-[15px] font-semibold tabular-nums", children: [
      s.level ?? "—",
      /* @__PURE__ */ e.jsx("span", { className: "text-[10px] opacity-60", children: "%" })
    ] }) }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: D(s) }),
    /* @__PURE__ */ e.jsx(u, { children: [a, l !== null ? `limit ${l}%` : null].filter(Boolean).join(" · ") })
  ] }) }) : t === "w" ? /* @__PURE__ */ e.jsx(d, { label: D(s), className: "pro-surface", style: r, children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-4 p-4", children: [
    /* @__PURE__ */ e.jsx(cs, { v: s, px: 112, children: i }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ e.jsx(x, { children: D(s) }),
      /* @__PURE__ */ e.jsx(L, { n: s.level ?? "—", unit: "%", className: "mt-1 text-[40px]" }),
      /* @__PURE__ */ e.jsx(u, { className: "mt-1.5", children: [a ? `${a} range` : null, l !== null ? `limit ${l}%` : null].filter(Boolean).join(" · ") })
    ] })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: D(s), className: "pro-surface", style: r, children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col items-center p-5", children: [
    /* @__PURE__ */ e.jsx(x, { className: "self-start text-[17px]", children: D(s) }),
    /* @__PURE__ */ e.jsx(cs, { v: s, px: 176, children: /* @__PURE__ */ e.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ e.jsx(L, { n: s.level ?? "—", unit: "%", className: "text-[44px]" }),
      a ? /* @__PURE__ */ e.jsx("p", { className: "mt-1 text-[13px] opacity-60 tabular-nums", children: a }) : null
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto grid w-full grid-cols-3 gap-2 text-center text-[12px]", children: [
      /* @__PURE__ */ e.jsx(Hs, { label: "Range", value: a ?? "—" }),
      /* @__PURE__ */ e.jsx(Hs, { label: "Limit", value: l !== null ? `${l}%` : "—" }),
      /* @__PURE__ */ e.jsx(Hs, { label: "Last session", value: ((h = s.charging) == null ? void 0 : h.lastSessionKwh) != null ? `${s.charging.lastSessionKwh} kWh` : "—" })
    ] })
  ] }) });
}
function Hs({ label: s, value: t }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
    /* @__PURE__ */ e.jsx("p", { className: "truncate opacity-60", children: s }),
    /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold tabular-nums", children: t })
  ] });
}
function Es({ v: s }) {
  var r, i;
  const t = Ie(s.level), n = vs(s), a = s.kind === "car" ? ((r = s.charging) == null ? void 0 : r.target) ?? null : null, l = ((i = s.charging) == null ? void 0 : i.state) === "charging";
  return /* @__PURE__ */ e.jsxs("div", { "aria-hidden": !0, className: "pointer-events-none absolute inset-0 -z-10", children: [
    /* @__PURE__ */ e.jsx("div", { className: "absolute inset-y-0 left-0 overflow-hidden transition-[width] duration-500", style: { width: `${t}%`, background: `linear-gradient(90deg, color-mix(in srgb, ${n} 10%, transparent), color-mix(in srgb, ${n} 30%, transparent))`, borderRight: `2px solid color-mix(in srgb, ${n} 70%, transparent)` }, children: l ? /* @__PURE__ */ e.jsx("span", { className: "pro-battery-sheen absolute inset-0", style: { background: `linear-gradient(90deg, transparent, color-mix(in srgb, ${n} 35%, transparent), transparent)` } }) : null }),
    a !== null ? /* @__PURE__ */ e.jsx("span", { className: "absolute inset-y-3 w-px border-l border-dashed border-current opacity-35", style: { left: `${a}%` } }) : null
  ] });
}
function Zn({ v: s, size: t }) {
  var i, o, h, m;
  const n = Cs(s), a = s.kind === "car" ? ((i = s.charging) == null ? void 0 : i.target) ?? null : null, l = vs(s), r = `${D(s)}: ${s.level ?? "—"}%${n ? `, ${n}` : ""}`;
  return t === "xs" ? /* @__PURE__ */ e.jsxs(d, { label: r, className: "pro-surface", children: [
    /* @__PURE__ */ e.jsx(Es, { v: s }),
    /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center justify-between gap-2 px-3.5", children: [
      /* @__PURE__ */ e.jsx(L, { n: s.level ?? "—", unit: "%", className: "text-[22px]" }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: n ?? "" })
    ] })
  ] }) : t === "s" ? /* @__PURE__ */ e.jsxs(d, { label: r, className: "pro-surface", children: [
    /* @__PURE__ */ e.jsx(Es, { v: s }),
    /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ e.jsx(N, { icon: qe(s), size: 16, style: { color: l } }),
        /* @__PURE__ */ e.jsx(x, { className: "text-[14px]", children: D(s) })
      ] }),
      /* @__PURE__ */ e.jsx(L, { n: s.level ?? "—", unit: "%", className: "mt-auto text-[38px]" }),
      /* @__PURE__ */ e.jsx(u, { className: "mt-1", children: n ?? "" })
    ] })
  ] }) : /* @__PURE__ */ e.jsxs(d, { label: r, className: "pro-surface", children: [
    /* @__PURE__ */ e.jsx(Es, { v: s }),
    /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ e.jsx(N, { icon: qe(s), size: 17, style: { color: l } }),
        /* @__PURE__ */ e.jsx(x, { className: "flex-1", children: D(s) }),
        a !== null ? /* @__PURE__ */ e.jsxs("span", { className: "text-[12px] opacity-60 tabular-nums", children: [
          "limit ",
          a,
          "%"
        ] }) : null
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "mt-auto flex items-end gap-5", children: [
        /* @__PURE__ */ e.jsx(L, { n: s.level ?? "—", unit: "%", className: t === "l" ? "text-[72px]" : "text-[46px]" }),
        n ? /* @__PURE__ */ e.jsx(L, { n: Math.round(s.range ?? 0).toLocaleString(), unit: s.unit, className: c("pb-1 opacity-80", t === "l" ? "text-[34px]" : "text-[24px]") }) : null
      ] }),
      t === "l" ? /* @__PURE__ */ e.jsxs(u, { className: "mt-2", children: [
        ((o = s.charging) == null ? void 0 : o.state) === "charging" ? "Charging" : (h = s.charging) != null && h.plugged ? "Plugged in" : "Not plugged in",
        ((m = s.charging) == null ? void 0 : m.lastSessionKwh) != null ? ` · last session ${s.charging.lastSessionKwh} kWh` : ""
      ] }) : null
    ] })
  ] });
}
function ia({ v: s, labels: t }) {
  var r;
  const n = Ie(s.level), a = va(s), l = s.kind === "car" ? ((r = s.charging) == null ? void 0 : r.target) ?? null : null;
  return /* @__PURE__ */ e.jsxs("div", { "aria-hidden": !0, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "relative h-2 rounded-full bg-[color-mix(in_srgb,currentColor_9%,transparent)]", children: [
      /* @__PURE__ */ e.jsx("div", { className: "absolute inset-y-0 left-0 rounded-full", style: { width: "20%", background: "color-mix(in srgb, hsl(36 95% 52%) 30%, transparent)" } }),
      l !== null ? /* @__PURE__ */ e.jsx("span", { className: "absolute -inset-y-1 w-0.5 rounded-full bg-current opacity-50", style: { left: `${l}%` } }) : null,
      /* @__PURE__ */ e.jsx("span", { className: "absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[var(--surface)]", style: { left: `${n}%`, background: a.hue } })
    ] }),
    t ? /* @__PURE__ */ e.jsxs("div", { className: "relative mt-1.5 h-3 text-[10px] tabular-nums opacity-50", children: [
      /* @__PURE__ */ e.jsx("span", { className: "absolute left-0", children: "0" }),
      /* @__PURE__ */ e.jsx("span", { className: "absolute left-[20%] -translate-x-1/2", children: "20" }),
      l !== null && l <= 85 ? /* @__PURE__ */ e.jsx("span", { className: "absolute -translate-x-1/2", style: { left: `${l}%` }, children: "limit" }) : null,
      /* @__PURE__ */ e.jsx("span", { className: "absolute right-0", children: l !== null && l > 85 ? `limit ${l} · 100` : "100" })
    ] }) : null
  ] });
}
function Gn({ v: s, size: t }) {
  const n = va(s), a = Cs(s), l = [`${s.level ?? "—"}%`, a].filter(Boolean).join(" · "), r = ({ className: o }) => /* @__PURE__ */ e.jsx("p", { className: c("font-semibold leading-[1.05] tracking-[-0.02em]", o), style: { color: n.hue }, children: n.word }), i = (o) => /* @__PURE__ */ e.jsx(v, { icon: qe(s), hue: n.hue, px: o });
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: D(s), style: O(n.hue), className: "shadow-[0_1px_2px_rgba(0,0,0,0.06)]", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    i(34),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ e.jsx(r, { className: "truncate text-[15px]" }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: l })
    ] })
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: D(s), style: O(n.hue), children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    i(),
    /* @__PURE__ */ e.jsx(r, { className: "mt-auto text-[21px]" }),
    /* @__PURE__ */ e.jsx("p", { className: "mt-1 line-clamp-1 text-[12px] leading-tight opacity-75", children: n.advice }),
    /* @__PURE__ */ e.jsx(u, { className: "mt-1 text-[12px]", children: `${D(s)} · ${l}` })
  ] }) }) : t === "w" ? /* @__PURE__ */ e.jsx(d, { label: D(s), style: O(n.hue), children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-4", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
      i(),
      /* @__PURE__ */ e.jsx(x, { className: "line-clamp-1 flex-1", children: D(s) }),
      /* @__PURE__ */ e.jsx("span", { className: "text-[17px] font-semibold tabular-nums", children: l })
    ] }),
    /* @__PURE__ */ e.jsx(r, { className: "mt-auto truncate text-[26px]" }),
    /* @__PURE__ */ e.jsx("p", { className: "mt-1 truncate text-[13px] opacity-75", children: n.advice }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-3", children: /* @__PURE__ */ e.jsx(ia, { v: s }) })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: D(s), style: O(n.hue), children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2.5", children: [
      i(38),
      /* @__PURE__ */ e.jsx(x, { className: "flex-1 text-[17px]", children: D(s) })
    ] }),
    /* @__PURE__ */ e.jsx(r, { className: "mt-auto text-[40px]" }),
    /* @__PURE__ */ e.jsx("p", { className: "mt-2 text-[15px] opacity-75", children: n.advice }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-5 flex items-end gap-5", children: [
      /* @__PURE__ */ e.jsx(L, { n: s.level ?? "—", unit: "%", className: "text-[28px]" }),
      a ? /* @__PURE__ */ e.jsx(L, { n: Math.round(s.range ?? 0).toLocaleString(), unit: s.unit, className: "text-[28px]" }) : null
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-3", children: /* @__PURE__ */ e.jsx(ia, { v: s, labels: !0 }) })
  ] }) });
}
function mt(s, t) {
  const n = s.charging, a = (n == null ? void 0 : n.state) === "charging";
  return { can: !!(n != null && n.plugged) && n.state !== "complete" && (a ? U(s, "charge-pause") : U(s, "charge-start")), charging: a, label: a ? "Pause charging" : "Start charging", run: () => t({ type: "charge", on: !a }) };
}
function Pa({ v: s, className: t }) {
  var l;
  const n = Ie(s.level), a = ((l = s.charging) == null ? void 0 : l.target) ?? 100;
  return /* @__PURE__ */ e.jsxs("div", { "aria-hidden": !0, className: c("relative h-1.5 rounded-full bg-[color-mix(in_srgb,currentColor_10%,transparent)]", t), children: [
    /* @__PURE__ */ e.jsx("div", { className: "absolute inset-y-0 left-0 rounded-full", style: { width: `${Math.min(n, a)}%`, background: g.charge, boxShadow: `0 0 10px -1px ${g.charge}` } }),
    /* @__PURE__ */ e.jsx("span", { className: "absolute -inset-y-1 w-0.5 rounded-full bg-current opacity-60", style: { left: `${a}%` } })
  ] });
}
function ut() {
  return /* @__PURE__ */ e.jsx(d, { label: "Charging", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: Zs, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Charging" }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function Kn({ v: s, size: t, act: n }) {
  var m, p, f, y, w;
  if (!s.charging) return /* @__PURE__ */ e.jsx(ut, {});
  const a = es(s), l = mt(s, n), r = a.tone === "on", i = a.tone === "warn" ? g.low : g.charge, o = wa(i, r ? 0.9 : a.tone === "done" ? 0.35 : a.tone === "warn" ? 0.4 : 0, "85% 15%"), h = (T) => /* @__PURE__ */ e.jsx(Na, { icon: l.charging ? et : dt, label: l.label, on: r, color: g.charge, size: T, isDisabled: !l.can, onPress: l.run });
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Charging", className: "pro-surface", style: o, children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    h(40),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", children: a.word }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: a.detail || "Charging" })
    ] })
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: "Charging", className: "pro-surface", style: o, children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between", children: [
      /* @__PURE__ */ e.jsx(v, { icon: Zs, hue: i, on: a.tone !== "idle" }),
      h(44)
    ] }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: a.word }),
    /* @__PURE__ */ e.jsx(u, { children: a.detail || ((m = s.charging) != null && m.plugged ? "Plugged in" : "Not plugged in") })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Charging", className: "pro-surface", style: o, children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 items-center gap-2.5", children: [
        /* @__PURE__ */ e.jsx(N, { icon: Zs, size: 22, style: { color: a.tone === "idle" ? void 0 : i }, className: c(a.tone === "idle" && "opacity-60") }),
        /* @__PURE__ */ e.jsx("p", { className: c("truncate font-semibold tracking-[-0.02em]", t === "l" ? "text-[30px]" : "text-[24px]"), children: a.word })
      ] }),
      h(t === "l" ? 60 : 52)
    ] }),
    t === "l" && ((p = s.charging) == null ? void 0 : p.power) != null && r ? /* @__PURE__ */ e.jsx(L, { n: s.charging.power.toFixed(1), unit: "kW", className: "mt-4 text-[56px]", style: { color: i } }) : null,
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsx(x, { className: "text-[15px]", children: "Charging" }),
      /* @__PURE__ */ e.jsx(u, { children: a.detail || ((f = s.charging) != null && f.plugged ? "Plugged in" : "Not plugged in") }),
      (y = s.charging) != null && y.plugged ? /* @__PURE__ */ e.jsx(Pa, { v: s, className: "mt-3" }) : null,
      t === "l" && ((w = s.charging) == null ? void 0 : w.lastSessionKwh) != null ? /* @__PURE__ */ e.jsxs("p", { className: "mt-3 text-[12px] opacity-60", children: [
        "Last session ",
        s.charging.lastSessionKwh,
        " kWh"
      ] }) : null
    ] })
  ] }) });
}
function oa({ v: s, width: t, height: n }) {
  var p, f;
  const a = !!((p = s.charging) != null && p.plugged), l = ((f = s.charging) == null ? void 0 : f.state) === "charging", r = n / 2, i = t - 22, o = a ? i - 22 : i - 46, h = "color-mix(in oklab, currentColor 55%, transparent)", m = `M 0 ${r + 10} C ${t * 0.3} ${r + 10}, ${t * 0.35} ${r}, ${o} ${r}`;
  return /* @__PURE__ */ e.jsxs("svg", { "aria-hidden": !0, width: t, height: n, viewBox: `0 0 ${t} ${n}`, className: "overflow-visible", style: { width: "100%", maxWidth: t, height: "auto", aspectRatio: `${t} / ${n}` }, children: [
    /* @__PURE__ */ e.jsx("path", { d: m, fill: "none", stroke: h, strokeWidth: 4, strokeLinecap: "round" }),
    l ? /* @__PURE__ */ e.jsx("path", { d: m, fill: "none", stroke: g.charge, strokeWidth: 2.5, strokeDasharray: "3 7", strokeLinecap: "round", className: "pro-mob-cable", style: { filter: `drop-shadow(0 0 4px ${g.charge})` } }) : null,
    /* @__PURE__ */ e.jsx("rect", { x: o, y: r - 9, width: 16, height: 18, rx: 4, fill: "currentColor", opacity: 0.85 }),
    /* @__PURE__ */ e.jsx("path", { d: `M ${o + 16} ${r - 4} h 6 M ${o + 16} ${r + 4} h 6`, stroke: "currentColor", strokeOpacity: 0.85, strokeWidth: 2.5, strokeLinecap: "round" }),
    /* @__PURE__ */ e.jsx("rect", { x: i, y: r - 15, width: 20, height: 30, rx: 8, fill: "none", stroke: l ? g.charge : "currentColor", strokeOpacity: l ? 1 : 0.5, strokeWidth: 2, style: l ? { filter: `drop-shadow(0 0 6px ${g.charge})` } : void 0 }),
    /* @__PURE__ */ e.jsx("circle", { cx: i + 10, cy: r - 5, r: 2, fill: "currentColor", opacity: 0.5 }),
    /* @__PURE__ */ e.jsx("circle", { cx: i + 10, cy: r + 5, r: 2, fill: "currentColor", opacity: 0.5 })
  ] });
}
function Qn({ v: s, size: t, act: n }) {
  var m, p, f;
  if (!s.charging) return /* @__PURE__ */ e.jsx(ut, {});
  const a = es(s), l = mt(s, n), r = a.tone === "warn" ? g.low : g.charge, i = a.tone === "on" || a.tone === "done", o = /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
    /* @__PURE__ */ e.jsx(x, { className: c(t === "l" && "text-[20px]"), children: /* @__PURE__ */ e.jsx("span", { style: i ? { color: r } : void 0, children: a.word }) }),
    /* @__PURE__ */ e.jsx(u, { children: a.detail || ((m = s.charging) != null && m.plugged ? "Plugged in" : "Plug in to charge") })
  ] }), h = (y, w) => l.can ? /* @__PURE__ */ e.jsx(B, { variant: "ghost", "aria-label": l.label, onPress: l.run, "data-tile-control": "", className: "h-auto w-full min-w-0 justify-start rounded-2xl p-1 data-[hovered=true]:bg-[color-mix(in_srgb,currentColor_6%,transparent)]", children: /* @__PURE__ */ e.jsx(oa, { v: s, width: y, height: w }) }) : /* @__PURE__ */ e.jsx("div", { className: "w-full p-1", children: /* @__PURE__ */ e.jsx(oa, { v: s, width: y, height: w }) });
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Charging", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", style: i ? { color: r } : void 0, children: a.word }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: a.detail || ((p = s.charging) != null && p.plugged ? "Plugged in" : "Unplugged") })
    ] }),
    a.tone === "done" ? /* @__PURE__ */ e.jsx(N, { icon: V, size: 20, style: { color: r } }) : /* @__PURE__ */ e.jsx("div", { className: "w-[68px] shrink-0", children: h(56, 30) })
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: "Charging", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx("div", { className: "-ml-1", children: h(128, 52) }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: o })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Charging", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "Charging" }),
      l.can ? /* @__PURE__ */ e.jsxs("span", { className: "text-[12px] opacity-60", children: [
        "Tap the plug to ",
        l.charging ? "pause" : "start"
      ] }) : null
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "my-auto", children: h(300, t === "l" ? 96 : 60) }),
    o,
    t === "l" && ((f = s.charging) != null && f.plugged) ? /* @__PURE__ */ e.jsx(Pa, { v: s, className: "mt-3" }) : null
  ] }) });
}
function ca({ v: s, now: t, labels: n }) {
  const a = s.charging, l = (a == null ? void 0 : a.state) === "charging", r = (a == null ? void 0 : a.readyAt) ?? null, i = s.level ?? 0, o = (a == null ? void 0 : a.target) ?? 100, h = (a == null ? void 0 : a.state) === "complete";
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "relative h-8", children: [
      /* @__PURE__ */ e.jsx(
        "span",
        {
          className: "absolute inset-x-1.5 top-1/2 h-0.5 -translate-y-1/2 rounded-full",
          style: {
            background: l ? `linear-gradient(90deg, ${g.charge}, color-mix(in srgb, ${g.charge} 25%, transparent))` : a != null && a.plugged ? "color-mix(in srgb, currentColor 18%, transparent)" : "repeating-linear-gradient(90deg, color-mix(in srgb, currentColor 30%, transparent) 0 6px, transparent 6px 11px)"
          }
        }
      ),
      /* @__PURE__ */ e.jsx("span", { className: "absolute left-0 top-1/2 size-3.5 -translate-y-1/2 rounded-full border-[3px] border-[var(--surface)]", style: { background: l || h ? g.charge : "color-mix(in srgb, currentColor 50%, transparent)" } }),
      /* @__PURE__ */ e.jsx("span", { className: "absolute right-0 top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2", style: { borderColor: h ? g.charge : "color-mix(in srgb, currentColor 40%, transparent)", background: h ? g.charge : "var(--surface)" } })
    ] }),
    n ? /* @__PURE__ */ e.jsxs("div", { className: "flex justify-between text-[12px] tabular-nums", children: [
      /* @__PURE__ */ e.jsxs("span", { children: [
        /* @__PURE__ */ e.jsxs("b", { className: "font-semibold", children: [
          i,
          "%"
        ] }),
        " ",
        /* @__PURE__ */ e.jsxs("span", { className: "opacity-60", children: [
          "now · ",
          re(t)
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("span", { className: "text-right", children: [
        /* @__PURE__ */ e.jsxs("b", { className: "font-semibold", children: [
          o,
          "%"
        ] }),
        " ",
        /* @__PURE__ */ e.jsx("span", { className: "opacity-60", children: h ? "reached" : r ? `by ${re(r)}` : l ? "limit" : a != null && a.plugged ? "when started" : "when plugged in" })
      ] })
    ] }) : null
  ] });
}
function qn({ v: s, size: t, act: n, now: a }) {
  var m, p, f, y;
  if (!s.charging) return /* @__PURE__ */ e.jsx(ut, {});
  const l = es(s), r = mt(s, n), i = l.tone === "warn" ? g.low : g.charge, o = (w) => r.can ? /* @__PURE__ */ e.jsxs(B, { size: "sm", variant: r.charging ? "secondary" : "primary", onPress: r.run, "data-tile-control": "", className: c("shrink-0 gap-1 rounded-full", w ? "h-8 px-3 text-[12px]" : "h-9 px-4"), children: [
    /* @__PURE__ */ e.jsx(N, { icon: r.charging ? et : Gs, size: 14 }),
    r.charging ? "Pause" : "Start"
  ] }) : null, h = /* @__PURE__ */ e.jsxs("p", { className: "font-semibold tracking-[-0.02em]", style: l.tone !== "idle" ? { color: i } : void 0, children: [
    l.word,
    ((m = s.charging) == null ? void 0 : m.state) === "charging" && s.charging.readyAt ? /* @__PURE__ */ e.jsxs("span", { className: "font-normal text-[var(--foreground)] opacity-70", children: [
      ", ready ",
      re(s.charging.readyAt)
    ] }) : null
  ] });
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Charging", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", style: l.tone !== "idle" ? { color: i } : void 0, children: l.word }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: (p = s.charging) != null && p.readyAt && s.charging.state === "charging" ? `ready ${re(s.charging.readyAt)}` : l.detail || "Charging" })
    ] }),
    o(!0)
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: "Charging", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx("div", { className: "text-[18px] leading-tight", children: h }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsx(ca, { v: s, now: a, labels: !1 }),
      /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex justify-between text-[12px] tabular-nums opacity-70", children: [
        /* @__PURE__ */ e.jsxs("span", { children: [
          s.level ?? "—",
          "%"
        ] }),
        /* @__PURE__ */ e.jsxs("span", { children: [
          ((f = s.charging) == null ? void 0 : f.target) ?? 100,
          "%"
        ] })
      ] })
    ] })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Charging", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ e.jsx("div", { className: c("min-w-0", t === "l" ? "text-[26px]" : "text-[20px]"), children: h }),
      o(!1)
    ] }),
    t === "l" ? /* @__PURE__ */ e.jsx(u, { className: "mt-1", children: l.detail }) : null,
    /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: /* @__PURE__ */ e.jsx(ca, { v: s, now: a, labels: !0 }) }),
    t === "l" && ((y = s.charging) == null ? void 0 : y.lastSessionKwh) != null ? /* @__PURE__ */ e.jsxs("p", { className: "mt-4 text-[12px] opacity-60", children: [
      "Last session ",
      s.charging.lastSessionKwh,
      " kWh"
    ] }) : null
  ] }) });
}
function xt(s) {
  const t = s.charging, n = t != null && t.targets.length ? [...t.targets].sort((i, o) => i - o) : [], a = (t == null ? void 0 : t.target) ?? null, l = !!t && n.length > 0 && U(s, "target"), r = a !== null ? n.indexOf(a) : -1;
  return { steps: n, target: a, can: l, prev: r > 0 ? n[r - 1] : null, next: r >= 0 && r < n.length - 1 ? n[r + 1] : null };
}
const Xn = (s, t) => s.filter((n) => n % 10 === 0 || n === t);
function pt({ v: s }) {
  var t;
  return /* @__PURE__ */ e.jsx(d, { label: "Charge limit", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: ps, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Charge limit" }),
    /* @__PURE__ */ e.jsx(u, { children: ((t = s.charging) == null ? void 0 : t.target) != null ? `${s.charging.target}% · set in the car` : Z })
  ] }) });
}
function Jn({ v: s, size: t, act: n }) {
  const a = xt(s);
  if (!a.can || a.target === null) return /* @__PURE__ */ e.jsx(pt, { v: s });
  const l = Xn(a.steps, a.target), r = (o) => n({ type: "target", pct: o }), i = ({ s: o, vertical: h }) => {
    const m = o <= a.target, p = o === a.target;
    return /* @__PURE__ */ e.jsx(
      B,
      {
        variant: "ghost",
        "aria-label": `Charge to ${o}%`,
        "aria-pressed": p,
        onPress: () => r(o),
        "data-tile-control": "",
        className: c("min-w-0 rounded-[10px] p-0 text-[12px] font-semibold tabular-nums transition-colors", h ? "h-auto w-full flex-1" : "h-full w-full flex-1"),
        style: { background: m ? `color-mix(in srgb, ${g.charge} ${p ? 85 : 30}%, transparent)` : "color-mix(in srgb, currentColor 8%, transparent)", color: p ? "hsl(160 40% 12%)" : void 0 },
        children: o
      }
    );
  };
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Charge limit", className: "pro-surface", children: /* @__PURE__ */ e.jsx("div", { className: "flex h-full items-center gap-1 px-2.5", children: l.slice(-4).map((o) => /* @__PURE__ */ e.jsx("div", { className: "h-9 flex-1", children: /* @__PURE__ */ e.jsx(i, { s: o }) }, o)) }) }) : t === "s" || t === "t" ? /* @__PURE__ */ e.jsx(d, { label: "Charge limit", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full gap-3 p-3.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ e.jsx(v, { icon: ps, hue: g.charge }),
      /* @__PURE__ */ e.jsx(L, { n: a.target, unit: "%", className: "mt-auto text-[30px]" }),
      /* @__PURE__ */ e.jsx(u, { className: "mt-1", children: "Charge limit" })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "flex w-12 flex-col-reverse gap-1", children: l.map((o) => /* @__PURE__ */ e.jsx(i, { s: o, vertical: !0 }, o)) })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Charge limit", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ e.jsx(v, { icon: ps, hue: g.charge }),
      /* @__PURE__ */ e.jsx(x, { className: "flex-1", children: "Charge limit" }),
      /* @__PURE__ */ e.jsx(L, { n: a.target, unit: "%", className: "text-[24px]" })
    ] }),
    t === "l" ? /* @__PURE__ */ e.jsxs("p", { className: "mt-3 text-[13px] opacity-70", children: [
      "Stops charging at ",
      a.target,
      "%. Up to 80–90% for every day keeps the battery healthy; 100% before a long trip."
    ] }) : null,
    /* @__PURE__ */ e.jsx("div", { className: c("mt-auto flex gap-1.5", t === "l" ? "h-14" : "h-11"), children: l.map((o) => /* @__PURE__ */ e.jsx(i, { s: o }, o)) }),
    /* @__PURE__ */ e.jsxs("p", { className: "mt-2 text-[12px] opacity-60 tabular-nums", children: [
      "Charge now ",
      s.level ?? "—",
      "%"
    ] })
  ] }) });
}
function zn({ v: s, l: t, set: n, labels: a }) {
  const l = t.steps[0] ?? 50, r = (o) => `${(Math.max(l, Math.min(100, o)) - l) / (100 - l) * 100}%`, i = Ie(s.level);
  return /* @__PURE__ */ e.jsxs("div", { className: "relative pt-5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "relative flex h-6 items-end justify-between", children: [
      Array.from({ length: (100 - l) / 5 + 1 }, (o, h) => l + h * 5).map((o) => /* @__PURE__ */ e.jsx(B, { variant: "ghost", "aria-label": `Charge to ${o}%`, isDisabled: !t.steps.includes(o), onPress: () => n(o), "data-tile-control": "", className: "h-full w-3 min-w-0 rounded-none p-0 data-[disabled=true]:opacity-100", children: /* @__PURE__ */ e.jsx("span", { className: "block w-px bg-current", style: { height: o % 10 === 0 ? 14 : 8, opacity: o % 10 === 0 ? 0.45 : 0.25 } }) }, o)),
      /* @__PURE__ */ e.jsx("span", { "aria-hidden": !0, className: "pointer-events-none absolute bottom-0 h-1 rounded-full", style: { left: r(i), right: `calc(100% - ${r(t.target ?? 100)})`, background: i < (t.target ?? 0) ? `color-mix(in srgb, ${g.charge} 55%, transparent)` : "transparent" } })
    ] }),
    /* @__PURE__ */ e.jsx("span", { "aria-hidden": !0, className: "pointer-events-none absolute top-[18px] size-3 -translate-x-1/2 rounded-full border-2 border-[var(--surface)] bg-current", style: { left: r(i) } }),
    /* @__PURE__ */ e.jsxs("span", { "aria-hidden": !0, className: "pointer-events-none absolute top-0 flex -translate-x-1/2 flex-col items-center", style: { left: r(t.target ?? 100) }, children: [
      /* @__PURE__ */ e.jsx("span", { className: "size-4 rounded-full border-[3px] border-[var(--surface)]", style: { background: g.charge, boxShadow: `0 0 10px ${g.charge}` } }),
      /* @__PURE__ */ e.jsx("span", { className: "h-6 w-0.5", style: { background: g.charge } })
    ] }),
    a ? /* @__PURE__ */ e.jsxs("div", { className: "mt-1.5 flex justify-between text-[10px] tabular-nums opacity-50", children: [
      /* @__PURE__ */ e.jsx("span", { children: l }),
      /* @__PURE__ */ e.jsx("span", { children: Math.round((l + 100) / 2) }),
      /* @__PURE__ */ e.jsx("span", { children: "100" })
    ] }) : null
  ] });
}
function el({ v: s, size: t, act: n }) {
  const a = xt(s);
  if (!a.can || a.target === null) return /* @__PURE__ */ e.jsx(pt, { v: s });
  const l = (i) => n({ type: "target", pct: i }), r = (i) => /* @__PURE__ */ e.jsxs("div", { className: "flex gap-1.5", children: [
    /* @__PURE__ */ e.jsx(Ae, { icon: st, label: "Lower the limit", size: i, onPress: () => a.prev !== null && l(a.prev), className: "bg-[color-mix(in_srgb,currentColor_8%,transparent)]" }),
    /* @__PURE__ */ e.jsx(Ae, { icon: tt, label: "Raise the limit", size: i, onPress: () => a.next !== null && l(a.next), className: "bg-[color-mix(in_srgb,currentColor_8%,transparent)]" })
  ] });
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Charge limit", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ e.jsxs("p", { className: "text-[15px] font-semibold tabular-nums", style: { color: g.charge }, children: [
        a.target,
        "%"
      ] }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: "Charge limit" })
    ] }),
    r(30)
  ] }) }) : t === "s" || t === "t" ? /* @__PURE__ */ e.jsx(d, { label: "Charge limit", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx("div", { className: "flex items-start justify-between", children: /* @__PURE__ */ e.jsx(x, { className: "text-[14px]", children: "Charge limit" }) }),
    /* @__PURE__ */ e.jsx(L, { n: a.target, unit: "%", className: "mt-auto text-[34px]", style: { color: g.charge } }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-2 flex items-center justify-between", children: [
      /* @__PURE__ */ e.jsxs(u, { className: "text-[12px]", children: [
        "now ",
        s.level ?? "—",
        "%"
      ] }),
      r(30)
    ] })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Charge limit", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx(x, { children: "Charge limit" }),
        /* @__PURE__ */ e.jsx(L, { n: a.target, unit: "%", className: c("mt-1", t === "l" ? "text-[56px]" : "text-[34px]"), style: { color: g.charge } })
      ] }),
      r(t === "l" ? 40 : 34)
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsx(zn, { v: s, l: a, set: l, labels: t === "l" }),
      t === "l" ? /* @__PURE__ */ e.jsxs("p", { className: "mt-3 text-[12px] opacity-60", children: [
        "Dot: the charge now (",
        s.level ?? "—",
        "%). Tap the ruler to move the limit."
      ] }) : null
    ] })
  ] }) });
}
function sl(s) {
  const t = (n) => s.includes(n) ? n : [...s].sort((a, l) => Math.abs(a - n) - Math.abs(l - n))[0];
  return [
    { id: "daily", label: "Daily", short: "Daily", pct: s.includes(90) ? 90 : t(80), hue: g.charge, why: "Kind to the battery for everyday driving" },
    { id: "trip", label: "Long trip", short: "Trip", pct: 100, hue: g.info, why: "Full, for a long drive tomorrow" }
  ].filter((n, a, l) => s.includes(n.pct) && l.findIndex((r) => r.pct === n.pct) === a);
}
function tl({ v: s, size: t, act: n }) {
  const a = xt(s);
  if (!a.can || a.target === null) return /* @__PURE__ */ e.jsx(pt, { v: s });
  const l = sl(a.steps), r = l.find((p) => p.pct === a.target), i = (r == null ? void 0 : r.hue) ?? g.idle, o = r ? r.label : "Custom", h = (p) => n({ type: "target", pct: p }), m = (p) => /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1.5", children: l.map((f) => {
    const y = f.pct === a.target;
    return /* @__PURE__ */ e.jsxs(
      B,
      {
        size: "sm",
        variant: "ghost",
        "aria-pressed": y,
        onPress: () => h(f.pct),
        "data-tile-control": "",
        className: c("min-w-0 gap-1 rounded-full font-semibold", p ? "h-7 px-2 text-[11px]" : "h-9 px-3.5 text-[13px]"),
        style: y ? { background: f.hue, color: "hsl(200 40% 10%)" } : { background: "color-mix(in srgb, currentColor 8%, transparent)" },
        children: [
          p ? f.short : f.label,
          " ",
          /* @__PURE__ */ e.jsxs("span", { className: "font-normal opacity-70 tabular-nums", children: [
            f.pct,
            "%"
          ] })
        ]
      },
      f.id
    );
  }) });
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Charge limit", style: O(i), children: /* @__PURE__ */ e.jsx("div", { className: "flex h-full items-center justify-between gap-2 px-3", children: /* @__PURE__ */ e.jsxs("p", { className: "truncate text-[15px] font-semibold", style: { color: i }, children: [
    o,
    " ",
    /* @__PURE__ */ e.jsxs("span", { className: "font-normal text-[var(--foreground)] opacity-70 tabular-nums", children: [
      a.target,
      "%"
    ] })
  ] }) }) }) : t === "s" || t === "t" ? /* @__PURE__ */ e.jsx(d, { label: "Charge limit", style: O(i), children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: "Charge limit" }),
    /* @__PURE__ */ e.jsxs("p", { className: "text-[22px] font-semibold leading-tight tracking-[-0.02em]", style: { color: i }, children: [
      o,
      " ",
      /* @__PURE__ */ e.jsxs("span", { className: "text-[15px] font-normal text-[var(--foreground)] opacity-70 tabular-nums", children: [
        a.target,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: m(!0) })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Charge limit", style: O(i), children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ e.jsx(v, { icon: ps, hue: i }),
      /* @__PURE__ */ e.jsx(x, { className: "flex-1", children: "Charge limit" })
    ] }),
    /* @__PURE__ */ e.jsxs("p", { className: c("mt-auto font-semibold tracking-[-0.02em]", t === "l" ? "text-[38px]" : "text-[26px]"), style: { color: i }, children: [
      o,
      " ",
      /* @__PURE__ */ e.jsxs("span", { className: "font-normal text-[var(--foreground)] opacity-70 tabular-nums", children: [
        a.target,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: "mb-3 truncate text-[13px] opacity-70", children: (r == null ? void 0 : r.why) ?? `Stops at ${a.target}%` }),
    m(!1),
    t === "l" ? /* @__PURE__ */ e.jsxs("div", { className: "mt-4 flex items-center gap-2 text-[12px] opacity-70", children: [
      /* @__PURE__ */ e.jsx("span", { children: "Custom" }),
      /* @__PURE__ */ e.jsx(Ae, { icon: st, label: "Lower the limit", size: 28, onPress: () => a.prev !== null && h(a.prev), className: "bg-[color-mix(in_srgb,currentColor_8%,transparent)]" }),
      /* @__PURE__ */ e.jsxs("span", { className: "tabular-nums", children: [
        a.target,
        "%"
      ] }),
      /* @__PURE__ */ e.jsx(Ae, { icon: tt, label: "Raise the limit", size: 28, onPress: () => a.next !== null && h(a.next), className: "bg-[color-mix(in_srgb,currentColor_8%,transparent)]" })
    ] }) : null
  ] }) });
}
const Fs = 15;
function Ia(s, t) {
  const n = s.climate, a = !!(n != null && n.running), l = n != null && n.remoteStart ? "Start the car" : "Start climate", r = n != null && n.remoteStart ? "Stop the car" : "Stop climate";
  return { can: !!n && U(s, "climate"), on: a, label: a ? r : l, run: () => t({ type: "climate", on: !a }) };
}
function ft({ v: s }) {
  return /* @__PURE__ */ e.jsx(d, { label: "Climate", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: ne, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Climate" }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function al({ v: s, size: t, act: n }) {
  if (!s.climate) return /* @__PURE__ */ e.jsx(ft, { v: s });
  const a = De(s), l = Ia(s, n), r = wa(a.hue, a.on ? 0.85 : 0, "85% 15%"), i = (o) => {
    var h;
    return /* @__PURE__ */ e.jsx(Na, { icon: (h = s.climate) != null && h.remoteStart ? l.on ? Rn : Ma : ne, label: l.label, on: a.on, color: a.hue, size: o, isDisabled: !l.can, onPress: l.run });
  };
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: a.name, className: "pro-surface", style: r, children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    i(40),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", children: a.on ? a.word : a.name }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: a.on ? a.detail : a.detail || "Off" })
    ] })
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: a.name, className: "pro-surface", style: r, children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between", children: [
      /* @__PURE__ */ e.jsx(v, { icon: ne, hue: a.hue, on: a.on }),
      i(44)
    ] }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: a.name }),
    /* @__PURE__ */ e.jsx(u, { children: a.on ? `${a.word}${s.climate.minutesLeft != null ? ` · ${s.climate.minutesLeft} min` : ""}` : a.detail || "Off" })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: a.name, className: "pro-surface", style: r, children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e.jsx("p", { className: c("truncate font-semibold tracking-[-0.02em]", t === "l" ? "text-[30px]" : "text-[24px]"), style: a.on ? { color: a.hue } : void 0, children: a.on ? a.word : "Off" }),
        a.on && s.climate.minutesLeft != null ? /* @__PURE__ */ e.jsxs(u, { className: "mt-0.5", children: [
          s.climate.minutesLeft,
          " min left"
        ] }) : null
      ] }),
      i(t === "l" ? 60 : 52)
    ] }),
    t === "l" && s.climate.cabin != null ? /* @__PURE__ */ e.jsx(L, { n: W(s.climate.cabin), className: "mt-4 text-[56px]" }) : null,
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsx(x, { className: "text-[15px]", children: a.name }),
      /* @__PURE__ */ e.jsx(u, { children: [s.climate.cabin != null ? `${W(s.climate.cabin)} inside` : null, s.climate.outside != null ? `${W(s.climate.outside)} outside` : null, s.climate.target != null ? `set ${W(s.climate.target)}` : null].filter(Boolean).join(" · ") || "Tap to start" })
    ] })
  ] }) });
}
function _s({ v: s, px: t }) {
  const n = s.climate, a = De(s), l = n.running ? Math.max(0, Math.min(Fs, n.minutesLeft ?? Fs)) : 0, r = t / 2, i = r - 4, o = Y + We * l / Fs;
  return /* @__PURE__ */ e.jsxs("svg", { "aria-hidden": !0, width: t, height: t, viewBox: `0 0 ${t} ${t}`, className: "shrink-0", children: [
    /* @__PURE__ */ e.jsx("path", { d: Te(r, r, i, Y, Y + We), fill: "none", stroke: "currentColor", strokeOpacity: 0.12, strokeWidth: t > 60 ? 6 : 4, strokeLinecap: "round" }),
    l > 0 ? /* @__PURE__ */ e.jsx("path", { d: Te(r, r, i, Y, o), fill: "none", stroke: a.hue, strokeWidth: t > 60 ? 6 : 4, strokeLinecap: "round", style: { filter: `drop-shadow(0 0 5px ${a.hue})` } }) : null,
    /* @__PURE__ */ e.jsx("text", { x: r, y: r + (t > 60 ? 2 : 1), textAnchor: "middle", dominantBaseline: "middle", fill: "currentColor", className: "font-semibold tabular-nums", style: { fontSize: t * (t > 60 ? 0.26 : 0.3), letterSpacing: "-0.03em" }, children: n.running && n.minutesLeft != null ? n.minutesLeft : W(n.cabin) }),
    t > 60 ? /* @__PURE__ */ e.jsx("text", { x: r, y: r + t * 0.22, textAnchor: "middle", fill: "currentColor", opacity: 0.6, style: { fontSize: t * 0.1 }, children: n.running && n.minutesLeft != null ? "min left" : "inside" }) : null
  ] });
}
function Ge({ v: s, act: t, compact: n }) {
  const a = Ia(s, t);
  return a.can ? n ? /* @__PURE__ */ e.jsx(Ae, { icon: a.on ? sa : Gs, label: a.label, pressed: a.on, size: 34, onPress: a.run, className: a.on ? "bg-[color-mix(in_srgb,currentColor_10%,transparent)]" : "bg-[var(--accent)] text-[var(--accent-foreground)]" }) : /* @__PURE__ */ e.jsxs(B, { size: "sm", variant: a.on ? "secondary" : "primary", onPress: a.run, "data-tile-control": "", className: "h-9 shrink-0 gap-1 rounded-full px-4", children: [
    /* @__PURE__ */ e.jsx(N, { icon: a.on ? sa : Gs, size: 14 }),
    a.on ? "Stop" : "Start"
  ] }) : null;
}
function nl({ v: s, size: t, act: n }) {
  if (!s.climate) return /* @__PURE__ */ e.jsx(ft, { v: s });
  const a = De(s);
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: a.name, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
    /* @__PURE__ */ e.jsx(_s, { v: s, px: 44 }),
    /* @__PURE__ */ e.jsx("p", { className: "min-w-0 flex-1 truncate text-[13px] font-semibold leading-tight", style: a.on ? { color: a.hue } : void 0, children: a.on ? s.climate.minutesLeft != null ? "min left" : "On" : "Off" }),
    /* @__PURE__ */ e.jsx(Ge, { v: s, act: n, compact: !0 })
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: a.name, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(_s, { v: s, px: 56 }),
      /* @__PURE__ */ e.jsx(Ge, { v: s, act: n, compact: !0 })
    ] }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: a.name }),
    /* @__PURE__ */ e.jsx(u, { children: a.on ? a.word : a.detail || "Off" })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: a.name, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full items-center gap-4", t === "l" ? "flex-col justify-center p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(_s, { v: s, px: t === "l" ? 150 : 112 }),
    /* @__PURE__ */ e.jsxs("div", { className: c("flex min-w-0 flex-col gap-1", t === "l" ? "items-center text-center" : "flex-1"), children: [
      /* @__PURE__ */ e.jsx(x, { className: c(t === "l" && "text-[20px]"), children: /* @__PURE__ */ e.jsx("span", { style: a.on ? { color: a.hue } : void 0, children: a.on ? a.word : a.name }) }),
      /* @__PURE__ */ e.jsx(u, { children: [s.climate.cabin != null ? `${W(s.climate.cabin)} inside` : null, s.climate.target != null ? `set ${W(s.climate.target)}` : null].filter(Boolean).join(" · ") || (a.on ? "On" : "Off") }),
      /* @__PURE__ */ e.jsx("div", { className: "mt-2", children: /* @__PURE__ */ e.jsx(Ge, { v: s, act: n }) })
    ] })
  ] }) });
}
function da({ v: s, labels: t }) {
  const n = s.climate, a = De(s), l = Math.min(n.cabin ?? pe, pe) - 2, r = xs + 2, i = (f) => (Math.min(r, Math.max(l, f ?? pe)) - l) / (r - l) * 100, o = i(n.cabin), h = i(n.target), m = Math.min(o, h), p = Math.max(o, h);
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "relative h-8", children: [
      /* @__PURE__ */ e.jsx("span", { className: "absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded-full", style: { background: "color-mix(in srgb, currentColor 14%, transparent)" } }),
      n.cabin != null && n.target != null ? /* @__PURE__ */ e.jsx(
        "span",
        {
          className: "absolute top-1/2 h-1 -translate-y-1/2 rounded-full",
          style: { left: `${m}%`, width: `${p - m}%`, background: a.on ? `linear-gradient(90deg, ${g.cool}, ${a.hue})` : "color-mix(in srgb, currentColor 30%, transparent)", boxShadow: a.on ? `0 0 10px -1px ${a.hue}` : void 0 }
        }
      ) : null,
      n.outside != null && n.outside >= l ? /* @__PURE__ */ e.jsx("span", { className: "absolute top-1/2 h-3 w-0.5 -translate-y-1/2 rounded-full bg-current opacity-35", style: { left: `${i(n.outside)}%` } }) : null,
      n.cabin != null ? /* @__PURE__ */ e.jsx("span", { className: "absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[var(--surface)]", style: { left: `${o}%`, background: a.on ? a.hue : "color-mix(in srgb, currentColor 55%, transparent)" } }) : null,
      n.target != null ? /* @__PURE__ */ e.jsx("span", { className: "absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2", style: { left: `${h}%`, borderColor: a.on ? a.hue : "color-mix(in srgb, currentColor 45%, transparent)", background: "var(--surface)" } }) : null
    ] }),
    t ? /* @__PURE__ */ e.jsxs("div", { className: "flex justify-between text-[12px] tabular-nums", children: [
      /* @__PURE__ */ e.jsxs("span", { children: [
        /* @__PURE__ */ e.jsx("b", { className: "font-semibold", children: W(n.cabin) }),
        " ",
        /* @__PURE__ */ e.jsxs("span", { className: "opacity-60", children: [
          "inside",
          n.outside != null ? ` · ${W(n.outside)} out` : ""
        ] })
      ] }),
      n.target != null ? /* @__PURE__ */ e.jsxs("span", { className: "text-right", children: [
        /* @__PURE__ */ e.jsx("b", { className: "font-semibold", children: W(n.target) }),
        " ",
        /* @__PURE__ */ e.jsx("span", { className: "opacity-60", children: "set" })
      ] }) : null
    ] }) : null
  ] });
}
function ll({ v: s, size: t, act: n }) {
  if (!s.climate) return /* @__PURE__ */ e.jsx(ft, { v: s });
  const a = De(s), l = /* @__PURE__ */ e.jsxs("p", { className: "font-semibold tracking-[-0.02em]", style: a.on ? { color: a.hue } : void 0, children: [
    a.on ? a.word : a.name,
    a.on && s.climate.minutesLeft != null ? /* @__PURE__ */ e.jsxs("span", { className: "font-normal text-[var(--foreground)] opacity-70", children: [
      ", ",
      s.climate.minutesLeft,
      " min"
    ] }) : null
  ] });
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: a.name, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ e.jsx("div", { className: "truncate text-[15px]", children: l }),
      /* @__PURE__ */ e.jsxs(u, { className: "text-[12px]", children: [
        W(s.climate.cabin),
        " inside",
        s.climate.target != null ? ` → ${W(s.climate.target)}` : ""
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(Ge, { v: s, act: n, compact: !0 })
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: a.name, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx("div", { className: "text-[18px] leading-tight", children: l }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsx(da, { v: s, labels: !1 }),
      /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex justify-between text-[12px] tabular-nums opacity-70", children: [
        /* @__PURE__ */ e.jsx("span", { children: W(s.climate.cabin) }),
        /* @__PURE__ */ e.jsx("span", { children: W(s.climate.target) })
      ] })
    ] })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: a.name, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ e.jsx("div", { className: c("min-w-0", t === "l" ? "text-[26px]" : "text-[20px]"), children: l }),
      /* @__PURE__ */ e.jsx(Ge, { v: s, act: n })
    ] }),
    t === "l" ? /* @__PURE__ */ e.jsx(u, { className: "mt-1", children: a.on ? s.climate.remoteStart ? "The car is running; it stops by itself." : "The cabin is being conditioned." : "Start it 10–15 minutes before you leave." }) : null,
    /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: /* @__PURE__ */ e.jsx(da, { v: s, labels: !0 }) })
  ] }) });
}
const fs = (s) => s < 20 ? g.cool : s > 22 ? g.heat : "hsl(36 85% 56%)";
function gt({ v: s }) {
  return /* @__PURE__ */ e.jsx(d, { label: "Temperature", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: ne, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Temperature" }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function fe({ v: s, act: t, px: n = 36 }) {
  const a = s.climate.target;
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(ta, { icon: st, label: "Cooler", size: n, isDisabled: a <= pe, onPress: () => t({ type: "temp", value: aa(a, -0.5) }) }),
    /* @__PURE__ */ e.jsx(ta, { icon: tt, label: "Warmer", size: n, isDisabled: a >= xs, onPress: () => t({ type: "temp", value: aa(a, 0.5) }) })
  ] });
}
function rl({ v: s, size: t, act: n }) {
  var i;
  const a = (i = s.climate) == null ? void 0 : i.target;
  if (a == null) return /* @__PURE__ */ e.jsx(gt, { v: s });
  const l = fs(a), r = s.climate.cabin != null ? `${W(s.climate.cabin)} inside` : "Set temperature";
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Temperature", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-1.5 px-3", children: [
    /* @__PURE__ */ e.jsx(L, { n: W(a), className: "min-w-0 flex-1 text-[26px]" }),
    /* @__PURE__ */ e.jsx(fe, { v: s, act: n, px: 34 })
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: "Temperature", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ e.jsx(v, { icon: ne, hue: l }),
      /* @__PURE__ */ e.jsx("div", { className: "flex gap-1.5", children: /* @__PURE__ */ e.jsx(fe, { v: s, act: n, px: 34 }) })
    ] }),
    /* @__PURE__ */ e.jsx(L, { n: W(a), className: "mt-auto text-[38px]" }),
    /* @__PURE__ */ e.jsx(u, { className: "mt-1", children: r })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Temperature", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(x, { children: "Temperature" }),
    /* @__PURE__ */ e.jsx(u, { children: r }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto flex items-end justify-between gap-3", children: [
      /* @__PURE__ */ e.jsx(L, { n: W(a), className: t === "l" ? "text-[88px]" : "text-[56px]" }),
      /* @__PURE__ */ e.jsx("div", { className: "flex gap-2 pb-1", children: /* @__PURE__ */ e.jsx(fe, { v: s, act: n, px: t === "l" ? 52 : 44 }) })
    ] })
  ] }) });
}
function Us({ v: s, px: t }) {
  const n = s.climate, a = n.target, l = t / 2, r = l - 6, i = (y) => Y + We * (Math.min(xs, Math.max(pe, y)) - pe) / (xs - pe), o = fs(a), h = (y) => {
    const w = i(y) * Math.PI / 180;
    return [l + r * Math.cos(w), l + r * Math.sin(w)];
  }, [m, p] = n.cabin != null ? h(n.cabin) : [0, 0], f = t > 100;
  return /* @__PURE__ */ e.jsxs("svg", { "aria-hidden": !0, width: t, height: t, viewBox: `0 0 ${t} ${t}`, className: "shrink-0", children: [
    /* @__PURE__ */ e.jsx("path", { d: Te(l, l, r, Y, Y + We), fill: "none", stroke: "currentColor", strokeOpacity: 0.12, strokeWidth: f ? 8 : 5, strokeLinecap: "round" }),
    /* @__PURE__ */ e.jsx("path", { d: Te(l, l, r, Y, Math.max(Y + 0.5, i(a))), fill: "none", stroke: o, strokeWidth: f ? 8 : 5, strokeLinecap: "round", style: { filter: `drop-shadow(0 0 6px ${o})` } }),
    n.cabin != null ? /* @__PURE__ */ e.jsx("circle", { cx: m, cy: p, r: f ? 5 : 3.5, fill: "var(--surface)", stroke: "currentColor", strokeWidth: 2 }) : null,
    /* @__PURE__ */ e.jsx("text", { x: l, y: l + 1, textAnchor: "middle", dominantBaseline: "middle", fill: "currentColor", className: "font-semibold tabular-nums", style: { fontSize: t * 0.27, letterSpacing: "-0.03em" }, children: W(a) }),
    f && n.cabin != null ? /* @__PURE__ */ e.jsxs("text", { x: l, y: l + t * 0.2, textAnchor: "middle", fill: "currentColor", opacity: 0.6, style: { fontSize: t * 0.085 }, children: [
      W(n.cabin),
      " inside"
    ] }) : null
  ] });
}
function il({ v: s, size: t, act: n }) {
  var l;
  if (((l = s.climate) == null ? void 0 : l.target) == null) return /* @__PURE__ */ e.jsx(gt, { v: s });
  const a = De(s);
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Temperature", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-1.5 px-2.5", children: [
    /* @__PURE__ */ e.jsx(Us, { v: s, px: 52 }),
    /* @__PURE__ */ e.jsx("span", { className: "flex-1" }),
    /* @__PURE__ */ e.jsx(fe, { v: s, act: n, px: 32 })
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: "Temperature", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col items-center p-3", children: [
    /* @__PURE__ */ e.jsx(Us, { v: s, px: 92 }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-auto flex gap-2", children: /* @__PURE__ */ e.jsx(fe, { v: s, act: n, px: 32 }) })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Temperature", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full items-center gap-4", t === "l" ? "flex-col justify-center p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(Us, { v: s, px: t === "l" ? 180 : 116 }),
    /* @__PURE__ */ e.jsxs("div", { className: c("flex min-w-0 flex-col gap-1", t === "l" ? "items-center text-center" : "flex-1"), children: [
      /* @__PURE__ */ e.jsx(x, { children: "Temperature" }),
      /* @__PURE__ */ e.jsx(u, { children: a.on ? a.word : "Used when the climate starts" }),
      /* @__PURE__ */ e.jsx("div", { className: "mt-2 flex gap-2", children: /* @__PURE__ */ e.jsx(fe, { v: s, act: n, px: t === "l" ? 48 : 40 }) })
    ] })
  ] }) });
}
const ha = [
  { id: "cool", name: "Cool", t: 19, why: "A hot day" },
  { id: "comfort", name: "Comfort", t: 21, why: "Most days" },
  { id: "warm", name: "Warm", t: 23, why: "A cold morning" }
];
function ol({ v: s, size: t, act: n }) {
  var h;
  const a = (h = s.climate) == null ? void 0 : h.target;
  if (a == null) return /* @__PURE__ */ e.jsx(gt, { v: s });
  const l = ha.find((m) => m.t === a), r = fs(a), i = (m) => /* @__PURE__ */ e.jsx("div", { className: c("flex gap-1.5", m ? "flex-nowrap" : "flex-wrap"), children: ha.map((p) => {
    const f = p.t === a, y = fs(p.t);
    return /* @__PURE__ */ e.jsx(
      at,
      {
        label: `${p.name} ${p.t}°`,
        active: f,
        onPress: () => n({ type: "temp", value: p.t }),
        className: c(m ? "h-7 px-2" : "h-8 px-3", !f && "bg-[color-mix(in_srgb,currentColor_7%,transparent)]"),
        style: f ? { background: `color-mix(in srgb, ${y} 22%, transparent)`, color: y } : void 0,
        children: m ? `${p.t}°` : `${p.name} ${p.t}°`
      },
      p.id
    );
  }) }), o = l ? l.name : "Custom";
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Temperature", className: "pro-surface", children: /* @__PURE__ */ e.jsx("div", { className: "flex h-full items-center px-3 [&>div]:w-full [&>div]:justify-between", children: i(!0) }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: "Temperature", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(x, { children: "Temperature" }),
    /* @__PURE__ */ e.jsxs("p", { className: "mt-0.5 text-[13px]", children: [
      /* @__PURE__ */ e.jsx("b", { className: "font-semibold", style: { color: r }, children: o }),
      " ",
      /* @__PURE__ */ e.jsx("span", { className: "opacity-70", children: W(a) })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: i(!0) })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Temperature", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(x, { children: "Temperature" }),
    /* @__PURE__ */ e.jsxs("p", { className: c("mt-1 font-semibold tracking-[-0.02em]", t === "l" ? "text-[30px]" : "text-[22px]"), children: [
      /* @__PURE__ */ e.jsx("span", { style: { color: r }, children: o }),
      " ",
      /* @__PURE__ */ e.jsx("span", { className: "font-normal opacity-70", children: W(a) })
    ] }),
    /* @__PURE__ */ e.jsx(u, { children: l ? l.why : "Your own setting" }),
    t === "l" ? /* @__PURE__ */ e.jsxs("div", { className: "mt-4 flex items-center gap-2", children: [
      /* @__PURE__ */ e.jsx(fe, { v: s, act: n, px: 40 }),
      /* @__PURE__ */ e.jsx("span", { className: "text-[12px] opacity-60", children: "Fine-tune in halves" })
    ] }) : null,
    /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: i(!1) })
  ] }) });
}
const jt = { windscreen: Mn, rear: Ta, wheel: In, "seat-driver": os, "seat-passenger": os, "seat-rear-left": os, "seat-rear-right": os }, Da = { windscreen: "Front", rear: "Rear", wheel: "Wheel", "seat-driver": "Driver", "seat-passenger": "Passenger", "seat-rear-left": "Rear L", "seat-rear-right": "Rear R" }, G = g.heat, bt = (s) => {
  var t;
  return ((t = s.climate) == null ? void 0 : t.extras) ?? [];
}, Ks = (s) => s.filter((t) => t.on).length, Oa = (s) => s.filter((t) => t.available !== !1).length, gs = (s) => Ks(s) ? `${Ks(s)} of ${Oa(s)} on` : "All off", yt = (s, t) => () => s({ type: "extra", id: t.id, on: !t.on });
function wt({ v: s }) {
  return /* @__PURE__ */ e.jsx(d, { label: "Extras", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: Ta, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Extras" }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function js({ e: s, act: t, px: n }) {
  return /* @__PURE__ */ e.jsx(
    Ae,
    {
      icon: jt[s.id] ?? ne,
      label: s.available === !1 ? `${s.label}: not available on this car` : `${s.label} ${s.on ? "on" : "off"}`,
      pressed: s.on,
      size: n,
      onPress: yt(t, s),
      isDisabled: s.available === !1,
      className: c(s.on ? void 0 : "bg-[color-mix(in_srgb,currentColor_8%,transparent)]", s.available === !1 && "opacity-35"),
      style: s.on ? { background: `color-mix(in srgb, ${G} 24%, var(--surface))`, color: G, boxShadow: `0 0 14px -3px ${G}` } : void 0
    }
  );
}
function Ba({ v: s, size: t, act: n }) {
  const a = bt(s);
  if (!a.length) return /* @__PURE__ */ e.jsx(wt, { v: s });
  if (t === "xs")
    return /* @__PURE__ */ e.jsx(d, { label: "Extras", className: "pro-surface", children: /* @__PURE__ */ e.jsx("div", { className: "flex h-full items-center gap-1 px-2.5", children: a.map((r) => /* @__PURE__ */ e.jsx(js, { e: r, act: n, px: a.length > 4 ? 26 : 30 }, r.id)) }) });
  const l = (r, i) => /* @__PURE__ */ e.jsxs(
    at,
    {
      label: `${r.label} ${r.on ? "on" : "off"}`,
      active: r.on,
      onPress: yt(n, r),
      isDisabled: r.available === !1,
      className: c("gap-1 px-2.5", t === "l" ? "h-9" : "h-8", !r.on && "bg-[color-mix(in_srgb,currentColor_7%,transparent)]", r.available === !1 && "opacity-35"),
      style: r.on ? { background: `color-mix(in srgb, ${G} 22%, transparent)`, color: G } : void 0,
      children: [
        /* @__PURE__ */ e.jsx(N, { icon: jt[r.id] ?? ne, size: 14 }),
        i ? Da[r.id] ?? r.label : r.label
      ]
    },
    r.id
  );
  return /* @__PURE__ */ e.jsx(d, { label: "Extras", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(x, { children: "Extras" }),
    /* @__PURE__ */ e.jsx(u, { children: gs(a) }),
    t === "s" ? (
      // Small has no room for named chips under the name: the icons alone.
      /* @__PURE__ */ e.jsx("div", { className: "mt-auto flex gap-1", children: a.map((r) => /* @__PURE__ */ e.jsx(js, { e: r, act: n, px: a.length > 4 ? 26 : 30 }, r.id)) })
    ) : /* @__PURE__ */ e.jsx("div", { className: "mt-auto flex flex-wrap gap-1.5", children: a.map((r) => l(r, t !== "l")) })
  ] }) });
}
const ms = { windscreen: [74, 50], rear: [15, 50], wheel: [60, 30], "seat-driver": [45, 30], "seat-passenger": [45, 70], "seat-rear-left": [30, 30], "seat-rear-right": [30, 70] };
function cl({ x: s, act: t, spot: n }) {
  const a = (r) => {
    var i;
    return (i = s.find((o) => o.id === r)) == null ? void 0 : i.on;
  }, l = (r) => a(r) ? `color-mix(in srgb, ${G} 45%, transparent)` : "color-mix(in srgb, currentColor 10%, transparent)";
  return /* @__PURE__ */ e.jsxs("div", { className: "relative w-full", style: { aspectRatio: "200 / 90" }, children: [
    /* @__PURE__ */ e.jsxs("svg", { "aria-hidden": !0, viewBox: "0 0 200 90", className: "absolute inset-0 size-full", children: [
      /* @__PURE__ */ e.jsx("rect", { x: 6, y: 8, width: 188, height: 74, rx: 30, fill: "color-mix(in srgb, currentColor 5%, transparent)", stroke: "currentColor", strokeOpacity: 0.35, strokeWidth: 1.5 }),
      /* @__PURE__ */ e.jsx("rect", { x: 46, y: 18, width: 86, height: 54, rx: 10, fill: "none", stroke: "currentColor", strokeOpacity: 0.15, strokeWidth: 1 }),
      /* @__PURE__ */ e.jsx("path", { d: "M 132 20 L 152 13 Q 156 45 152 77 L 132 70 Z", fill: l("windscreen"), stroke: "currentColor", strokeOpacity: 0.3, strokeWidth: 1, style: a("windscreen") ? { filter: `drop-shadow(0 0 5px ${G})` } : void 0 }),
      /* @__PURE__ */ e.jsx("path", { d: "M 46 22 L 30 25 Q 27 45 30 65 L 46 68 Z", fill: l("rear"), stroke: "currentColor", strokeOpacity: 0.3, strokeWidth: 1, style: a("rear") ? { filter: `drop-shadow(0 0 5px ${G})` } : void 0 })
    ] }),
    s.filter((r) => ms[r.id]).map((r) => /* @__PURE__ */ e.jsx("span", { className: "absolute -translate-x-1/2 -translate-y-1/2", style: { left: `${ms[r.id][0]}%`, top: `${ms[r.id][1]}%` }, children: /* @__PURE__ */ e.jsx(js, { e: r, act: t, px: n }) }, r.id))
  ] });
}
function dl({ v: s, size: t, act: n }) {
  const a = bt(s);
  if (!a.length) return /* @__PURE__ */ e.jsx(wt, { v: s });
  const l = a.filter((r) => !ms[r.id]);
  return t === "xs" ? /* @__PURE__ */ e.jsx(Ba, { v: s, size: "xs", act: n, now: 0 }) : /* @__PURE__ */ e.jsx(d, { label: "Extras", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "Extras" }),
      /* @__PURE__ */ e.jsx(u, { className: "shrink-0", children: gs(a) })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: c("my-auto", t === "w" && "mx-auto w-[78%]"), children: /* @__PURE__ */ e.jsx(cl, { x: a, act: n, spot: t === "s" ? 24 : t === "l" ? 36 : 30 }) }),
    l.length ? /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1.5", children: l.map((r) => /* @__PURE__ */ e.jsx(js, { e: r, act: n, px: 28 }, r.id)) }) : null
  ] }) });
}
function hl({ e: s, act: t, dense: n }) {
  return /* @__PURE__ */ e.jsxs(
    B,
    {
      variant: "ghost",
      "aria-pressed": s.on,
      "aria-label": s.available === !1 ? `${s.label}: not available on this car` : `${s.label} ${s.on ? "on" : "off"}`,
      onPress: yt(t, s),
      isDisabled: s.available === !1,
      "data-tile-control": "",
      className: c("h-auto w-full min-w-0 justify-start gap-2 rounded-xl px-2 text-left text-[var(--foreground)] data-[hovered=true]:bg-[color-mix(in_srgb,currentColor_6%,transparent)]", n ? "py-1" : "py-1.5"),
      children: [
        /* @__PURE__ */ e.jsx(N, { icon: jt[s.id] ?? ne, size: 16, style: s.on ? { color: G } : void 0, className: s.on ? void 0 : "opacity-60" }),
        /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 truncate text-[13px] font-medium", children: n ? Da[s.id] ?? s.label : s.label }),
        /* @__PURE__ */ e.jsx("span", { className: "text-[12px] font-semibold tabular-nums", style: s.on ? { color: G } : { opacity: 0.45 }, children: s.available === !1 ? "n/a" : s.on ? "On" : "Off" })
      ]
    }
  );
}
function ml({ v: s, size: t, act: n }) {
  const a = bt(s);
  if (!a.length) return /* @__PURE__ */ e.jsx(wt, { v: s });
  if (t === "xs") {
    const r = Ks(a) === Oa(a);
    return /* @__PURE__ */ e.jsx(d, { label: "Extras", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", children: "Extras" }),
        /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: gs(a) })
      ] }),
      /* @__PURE__ */ e.jsx(
        at,
        {
          label: r ? "Turn all extras off" : "Turn all extras on",
          onPress: () => a.filter((i) => i.on === r && i.available !== !1).forEach((i) => n({ type: "extra", id: i.id, on: !r })),
          className: c(!r && "bg-[color-mix(in_srgb,currentColor_7%,transparent)]"),
          style: r ? { background: `color-mix(in srgb, ${G} 22%, transparent)`, color: G } : void 0,
          children: r ? "All off" : "All on"
        }
      )
    ] }) });
  }
  const l = t === "s" ? a.slice(0, 3) : a;
  return /* @__PURE__ */ e.jsx(d, { label: "Extras", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-4" : "p-3"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2 px-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "Extras" }),
      /* @__PURE__ */ e.jsx(u, { className: "shrink-0", children: gs(a) })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: c("mt-auto grid gap-x-2", t === "w" && "grid-cols-2"), children: l.map((r) => /* @__PURE__ */ e.jsx(hl, { e: r, act: n, dense: t !== "l" }, r.id)) }),
    l.length < a.length ? /* @__PURE__ */ e.jsxs("p", { className: "px-2 text-[12px] opacity-60", children: [
      "+",
      a.length - l.length,
      " more on Wide"
    ] }) : null
  ] }) });
}
const ul = { safe: le, watch: F, alarm: xe, idle: g.idle };
function Nt({ v: s }) {
  return /* @__PURE__ */ e.jsx(d, { label: "Doors", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: Ns, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Doors" }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function ge({ v: s, act: t, compact: n, full: a }) {
  const l = !!s.security.locked;
  return /* @__PURE__ */ e.jsx(Sa, { name: s.name, locked: l, available: U(s, l ? "unlock" : "lock"), onLock: () => t({ type: "lock" }), onUnlock: () => t({ type: "unlock" }), compact: n, full: a });
}
const bs = (s) => s.security.locked ? "Locked" : "Unlocked", Ha = (s) => s.security.locked ? le : F;
function xl({ v: s, size: t, act: n }) {
  if (s.security.locked === null) return /* @__PURE__ */ e.jsx(Nt, { v: s });
  const a = Ha(s), l = s.security.locked ? Ns : nt, r = s.security.locked ? s.security.alarm === "armed" ? "Alarm set" : "Doors" : "Lock it before you go";
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Doors", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
    /* @__PURE__ */ e.jsx("p", { className: "min-w-0 flex-1 truncate text-[15px] font-semibold", style: { color: a }, children: bs(s) }),
    /* @__PURE__ */ e.jsx(ge, { v: s, act: n, compact: !0 })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Doors", className: "pro-surface", style: s.security.locked ? void 0 : O(F), children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(v, { icon: l, hue: a, px: t === "l" ? 40 : 32 }),
      t === "w" ? /* @__PURE__ */ e.jsx(ge, { v: s, act: n }) : null
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsx(x, { className: "opacity-70", children: "Doors" }),
      /* @__PURE__ */ e.jsx("p", { className: c("font-semibold tracking-[-0.02em]", t === "l" ? "text-[34px]" : "text-[22px]"), style: { color: a }, children: bs(s) }),
      t !== "s" ? /* @__PURE__ */ e.jsx(u, { children: r }) : null,
      t !== "w" ? /* @__PURE__ */ e.jsx("div", { className: "mt-2.5", children: /* @__PURE__ */ e.jsx(ge, { v: s, act: n, full: !0 }) }) : null
    ] })
  ] }) });
}
function pl(s) {
  const t = s.security;
  return [
    { id: "lock", ok: !!t.locked, text: t.locked ? "Locked" : "Unlocked" },
    s.kind === "car" ? { id: "open", ok: t.open.length === 0, text: t.open.length ? t.open.length === 1 ? `${lt(t.open[0])} open` : `${t.open.length} open` : "All closed" } : null,
    t.alarm ? { id: "alarm", ok: t.alarm === "armed", text: t.alarm === "armed" ? "Alarm set" : t.alarm === "triggered" ? "Alarm going off" : "Alarm off" } : null
  ].filter((n) => n !== null);
}
function fl({ v: s, size: t, act: n }) {
  if (s.security.locked === null) return /* @__PURE__ */ e.jsx(Nt, { v: s });
  const a = un(s), l = ul[a.tone], r = a.tone === "safe", i = r ? "Secure" : a.word, o = (m) => /* @__PURE__ */ e.jsx("span", { className: "grid shrink-0 place-items-center rounded-full", style: { width: m, height: m, background: `color-mix(in srgb, ${l} 16%, transparent)`, color: l, boxShadow: r ? void 0 : `0 0 18px -4px ${l}` }, children: /* @__PURE__ */ e.jsx(N, { icon: r ? Qe : I, size: Math.round(m * 0.5) }) }), h = /* @__PURE__ */ e.jsx("ul", { className: "flex flex-col gap-1", children: pl(s).map((m) => /* @__PURE__ */ e.jsxs("li", { className: "flex items-center gap-1.5 text-[13px]", children: [
    /* @__PURE__ */ e.jsx(N, { icon: m.ok ? V : I, size: 15, style: { color: m.ok ? le : m.id === "alarm" && s.security.alarm === "triggered" ? xe : F } }),
    /* @__PURE__ */ e.jsx("span", { className: c(m.ok && "opacity-75"), children: m.text })
  ] }, m.id)) });
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Doors", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
    o(34),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", style: { color: l }, children: i }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: a.detail })
    ] })
  ] }) }) : t === "s" ? /* @__PURE__ */ e.jsx(d, { label: "Doors", className: "pro-surface", style: r ? void 0 : O(l), children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      o(40),
      /* @__PURE__ */ e.jsx(ge, { v: s, act: n, compact: !0 })
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: "mt-auto truncate text-[18px] font-semibold tracking-[-0.02em]", style: { color: l }, children: i }),
    /* @__PURE__ */ e.jsx(u, { children: a.detail })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Doors", className: "pro-surface", style: r ? void 0 : O(l), children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full", t === "l" ? "flex-col p-5" : "gap-4 p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: c("flex flex-col", t === "w" && "min-w-0 flex-1"), children: [
      o(t === "l" ? 56 : 44),
      /* @__PURE__ */ e.jsx("p", { className: c("mt-auto font-semibold tracking-[-0.02em]", t === "l" ? "pt-4 text-[30px]" : "text-[22px]"), style: { color: l }, children: i })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: c("flex flex-col justify-between gap-3", t === "w" ? "shrink-0" : "mt-4 flex-1"), children: [
      h,
      /* @__PURE__ */ e.jsx(ge, { v: s, act: n, full: t === "l" })
    ] })
  ] }) });
}
function gl({ v: s, size: t, act: n }) {
  if (s.security.locked === null) return /* @__PURE__ */ e.jsx(Nt, { v: s });
  const a = Ha(s), l = s.security.locked ? Ns : nt, r = (i) => /* @__PURE__ */ e.jsxs("div", { className: "relative mx-auto", style: { width: i }, children: [
    /* @__PURE__ */ e.jsx(Ra, { kind: s.kind, className: "w-full", style: { filter: `drop-shadow(0 0 10px color-mix(in srgb, ${a} 35%, transparent))` } }),
    /* @__PURE__ */ e.jsx("span", { className: "absolute left-[50%] top-[46%] grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ring-2 ring-[var(--surface)]", style: { width: "18%", aspectRatio: "1", background: a, color: "white" }, children: /* @__PURE__ */ e.jsx(N, { icon: l, className: "h-1/2 w-1/2" }) })
  ] });
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Doors", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
    /* @__PURE__ */ e.jsx("div", { className: "min-w-0 flex-1", title: bs(s), children: r("100%") }),
    /* @__PURE__ */ e.jsx(ge, { v: s, act: n, compact: !0 })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Doors", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "Doors" }),
      /* @__PURE__ */ e.jsx("span", { className: "text-[13px] font-semibold", style: { color: a }, children: bs(s) })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "my-auto py-1", children: r(t === "s" ? "100%" : t === "w" ? "62%" : "88%") }),
    /* @__PURE__ */ e.jsx(ge, { v: s, act: n, compact: t === "s", full: !0 })
  ] }) });
}
function kt() {
  return /* @__PURE__ */ e.jsx(d, { label: "Openings", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: on, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Doors & windows" }),
    /* @__PURE__ */ e.jsx(u, { children: "Not on a bike" })
  ] }) });
}
const Xe = (s) => s.length === 0 ? "All closed" : s.length === 1 ? `${lt(s[0])} open` : `${s.length} open`;
function Ea({ v: s, size: t }) {
  if (s.kind !== "car") return /* @__PURE__ */ e.jsx(kt, {});
  const n = s.security.open, a = n.length === 0, l = a ? le : F, r = a ? V : I;
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Openings", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
    /* @__PURE__ */ e.jsx(v, { icon: r, hue: l, px: 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", style: a ? void 0 : { color: l }, children: Xe(n) }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: "Doors & windows" })
    ] })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Openings", className: "pro-surface", style: a ? void 0 : O(F), children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(v, { icon: r, hue: l, px: t === "l" ? 40 : 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsx(x, { className: "opacity-70", children: "Doors & windows" }),
      a || t === "s" ? /* @__PURE__ */ e.jsx("p", { className: c("font-semibold tracking-[-0.02em]", t === "l" ? "text-[30px]" : "text-[20px]"), style: a ? void 0 : { color: l }, children: Xe(n) }) : /* @__PURE__ */ e.jsx("ul", { className: "mt-1 flex flex-col gap-0.5", children: n.map((i, o) => /* @__PURE__ */ e.jsx("li", { className: c("font-semibold", t === "l" ? "text-[20px]" : "text-[16px]"), style: { color: l }, children: lt(i) }, o)) })
    ] })
  ] }) });
}
function jl(s) {
  if (s.what === "boot") return { part: "boot", front: !1, left: !0 };
  if (s.what === "bonnet") return { part: "bonnet", front: !0, left: !0 };
  if (s.what === "charge-port") return { part: "port", front: !0, left: !0 };
  const t = s.where.toLowerCase(), n = /left|driver/.test(t), a = /right|passenger/.test(t);
  return !n && !a ? null : { part: s.what === "window" ? "window" : "door", front: !/rear|back/.test(t), left: n };
}
function bl({ open: s }) {
  const t = s.map(jl), n = (o, h, m) => t.some((p) => p && p.part === o && (h === void 0 || p.front === h) && (m === void 0 || p.left === m)), a = "color-mix(in srgb, currentColor 30%, transparent)", l = { stroke: F, strokeWidth: 4, style: { filter: `drop-shadow(0 0 4px ${F})` } }, r = (o, h, m) => {
    const p = m ? 8 : 82;
    return n("door", h, m) ? /* @__PURE__ */ e.jsx("path", { d: `M ${o} ${p} L ${o + 34} ${p + (m ? -14 : 14)}`, fill: "none", strokeLinecap: "round", ...l }) : /* @__PURE__ */ e.jsx("path", { d: `M ${o} ${p} H ${o + 36}`, stroke: a, strokeWidth: 2 });
  }, i = (o, h, m) => n("window", h, m) ? /* @__PURE__ */ e.jsx("path", { d: `M ${o + 4} ${m ? 18 : 72} H ${o + 32}`, strokeLinecap: "round", ...l }) : null;
  return /* @__PURE__ */ e.jsxs("svg", { "aria-hidden": !0, viewBox: "-4 -12 208 114", className: "w-full overflow-visible", children: [
    /* @__PURE__ */ e.jsx("rect", { x: 6, y: 8, width: 188, height: 74, rx: 30, fill: "color-mix(in srgb, currentColor 5%, transparent)", stroke: "currentColor", strokeOpacity: 0.35, strokeWidth: 1.5 }),
    /* @__PURE__ */ e.jsx("rect", { x: 46, y: 18, width: 86, height: 54, rx: 10, fill: "none", stroke: "currentColor", strokeOpacity: 0.15 }),
    r(60, !1, !0),
    r(98, !0, !0),
    r(60, !1, !1),
    r(98, !0, !1),
    i(60, !1, !0),
    i(98, !0, !0),
    i(60, !1, !1),
    i(98, !0, !1),
    n("boot") ? /* @__PURE__ */ e.jsx("path", { d: "M 10 22 Q 2 45 10 68", fill: "none", strokeLinecap: "round", ...l }) : null,
    n("bonnet") ? /* @__PURE__ */ e.jsx("path", { d: "M 152 14 Q 196 45 152 76", fill: "none", strokeLinecap: "round", ...l }) : /* @__PURE__ */ e.jsx("path", { d: "M 152 14 Q 160 45 152 76", fill: "none", stroke: a, strokeWidth: 1.5 }),
    n("port") ? /* @__PURE__ */ e.jsx("circle", { cx: 160, cy: 10, r: 5, fill: F, style: { filter: `drop-shadow(0 0 4px ${F})` } }) : null
  ] });
}
function yl({ v: s, size: t }) {
  if (s.kind !== "car") return /* @__PURE__ */ e.jsx(kt, {});
  const n = s.security.open, a = n.length === 0;
  return t === "xs" ? /* @__PURE__ */ e.jsx(Ea, { v: s, size: "xs", act: () => {
  }, now: 0 }) : /* @__PURE__ */ e.jsx(d, { label: "Openings", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "Doors & windows" }),
      t !== "s" ? /* @__PURE__ */ e.jsx("span", { className: "shrink-0 text-[13px] font-semibold", style: { color: a ? le : F }, children: Xe(n) }) : null
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: c("my-auto", t === "w" && "mx-auto w-[56%]"), children: /* @__PURE__ */ e.jsx(bl, { open: n }) }),
    t === "s" ? /* @__PURE__ */ e.jsx(u, { className: c(!a && "font-semibold opacity-100"), children: /* @__PURE__ */ e.jsx("span", { style: a ? void 0 : { color: F }, children: Xe(n) }) }) : null
  ] }) });
}
const ma = [
  { id: "door", name: "Doors" },
  { id: "window", name: "Windows" },
  { id: "boot", name: "Boot" },
  { id: "bonnet", name: "Bonnet" }
];
function wl({ v: s, size: t }) {
  if (s.kind !== "car") return /* @__PURE__ */ e.jsx(kt, {});
  const n = s.security.open;
  return t === "xs" || t === "s" ? /* @__PURE__ */ e.jsx(d, { label: "Openings", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full", t === "xs" ? "items-center gap-2 px-3" : "flex-col p-3.5"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: c("min-w-0", t === "xs" && "flex-1"), children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", style: n.length ? { color: F } : void 0, children: Xe(n) }),
      t === "s" ? /* @__PURE__ */ e.jsx(u, { children: "Doors & windows" }) : null
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: c("flex gap-1", t === "s" && "mt-auto justify-between"), children: ma.map((a) => {
      const l = n.some((r) => r.what === a.id);
      return /* @__PURE__ */ e.jsxs("span", { className: "flex flex-col items-center gap-0.5", children: [
        /* @__PURE__ */ e.jsx(N, { icon: l ? I : V, size: t === "xs" ? 16 : 20, style: { color: l ? F : le }, "aria-label": `${a.name} ${l ? "open" : "closed"}` }),
        t === "s" ? /* @__PURE__ */ e.jsx("span", { className: "text-[10px] opacity-60", children: a.name }) : null
      ] }, a.id);
    }) })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Openings", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(x, { children: "Doors & windows" }),
    /* @__PURE__ */ e.jsx("ul", { className: c("mt-auto grid gap-x-4 gap-y-1.5", t === "w" && "grid-cols-2"), children: ma.map((a) => {
      const l = n.filter((i) => i.what === a.id), r = l.length > 0;
      return /* @__PURE__ */ e.jsxs("li", { className: "flex min-w-0 items-center gap-2 text-[14px]", children: [
        /* @__PURE__ */ e.jsx(N, { icon: r ? I : V, size: 17, style: { color: r ? F : le } }),
        /* @__PURE__ */ e.jsx("span", { className: "font-medium", children: a.name }),
        /* @__PURE__ */ e.jsx("span", { className: "min-w-0 truncate opacity-60", style: r ? { color: F, opacity: 1 } : void 0, children: r ? l.map((i) => i.where || "open").join(", ") : "Closed" })
      ] }, a.id);
    }) })
  ] }) });
}
function vt(s) {
  const t = s.security;
  return t.alarm === "triggered" ? { word: "Going off", detail: "The alarm is sounding", hue: xe, alert: !0 } : t.stolen ? { word: "Stolen", detail: "Reported stolen; tracking is on", hue: xe, alert: !0 } : t.crashed ? { word: "Crash", detail: "A crash was detected", hue: xe, alert: !0 } : t.alarm === "armed" ? { word: "Set", detail: "Alarm set", hue: le, alert: !1 } : t.alarm === "disarmed" ? { word: "Off", detail: "Alarm off", hue: g.idle, alert: !1 } : s.kind === "bike" ? { word: "All well", detail: "No theft or crash", hue: le, alert: !1 } : null;
}
function Ct() {
  return /* @__PURE__ */ e.jsx(d, { label: "Alarm", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: Wa, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Alarm" }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function Ke({ v: s, act: t, compact: n, full: a }) {
  return U(s, "honk") ? /* @__PURE__ */ e.jsxs(B, { size: "sm", variant: "secondary", onPress: () => t({ type: "honk" }), "data-tile-control": "", className: c("shrink-0 gap-1.5 rounded-full", n ? "h-8 px-3 text-[12px]" : "h-9 px-4", a && "w-full"), children: [
    /* @__PURE__ */ e.jsx(N, { icon: ct, size: 14 }),
    n ? "Honk" : "Honk & flash"
  ] }) : null;
}
function Nl({ v: s, size: t, act: n }) {
  const a = vt(s);
  if (!a && !U(s, "honk")) return /* @__PURE__ */ e.jsx(Ct, {});
  const l = (a == null ? void 0 : a.hue) ?? g.idle, r = a != null && a.alert ? I : (a == null ? void 0 : a.word) === "Set" ? Qe : Wa, i = a ? a.alert ? a.word : `Alarm ${a.word.toLowerCase()}` : "Find the car";
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Alarm", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-3", children: [
    /* @__PURE__ */ e.jsx(v, { icon: r, hue: l, px: 32 }),
    /* @__PURE__ */ e.jsx("p", { className: "min-w-0 flex-1 truncate text-[15px] font-semibold", style: a != null && a.alert ? { color: l } : void 0, children: i }),
    /* @__PURE__ */ e.jsx(Ke, { v: s, act: n, compact: !0 })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Alarm", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(v, { icon: r, hue: l, px: t === "l" ? 40 : 32 }),
      t === "w" ? /* @__PURE__ */ e.jsx(Ke, { v: s, act: n }) : null
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsx("p", { className: c("font-semibold tracking-[-0.02em]", t === "l" ? "text-[30px]" : "text-[20px]"), style: a != null && a.alert ? { color: l } : void 0, children: i }),
      /* @__PURE__ */ e.jsx(u, { children: a != null && a.alert ? a.detail : U(s, "honk") ? "Honk and flash to find it" : (a == null ? void 0 : a.detail) ?? "" }),
      t !== "w" && U(s, "honk") ? /* @__PURE__ */ e.jsx("div", { className: "mt-2.5", children: /* @__PURE__ */ e.jsx(Ke, { v: s, act: n, compact: t === "s", full: !0 }) }) : null
    ] })
  ] }) });
}
function ua({ v: s, act: t, px: n }) {
  const [a, l] = $.useState(0), r = "hsl(40 95% 58%)";
  return /* @__PURE__ */ e.jsxs("div", { className: "relative grid shrink-0 place-items-center", style: { width: n, height: n }, children: [
    a ? [0, 1].map((i) => /* @__PURE__ */ e.jsx(
      "span",
      {
        "aria-hidden": !0,
        className: "pro-mob-ping absolute inset-0 rounded-full",
        style: { border: `2px solid ${r}`, animationDelay: `${i * 0.35}s` }
      },
      `${a}-${i}`
    )) : null,
    /* @__PURE__ */ e.jsx(
      B,
      {
        isIconOnly: !0,
        variant: "ghost",
        "aria-label": "Honk and flash the lights",
        isDisabled: !U(s, "honk"),
        onPress: () => {
          t({ type: "honk" }), l((i) => i + 1);
        },
        "data-tile-control": "",
        className: "relative min-w-0 rounded-full p-0 text-[hsl(30_40%_14%)]",
        style: { width: n * 0.78, height: n * 0.78, background: `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${r} 55%, white), ${r})`, boxShadow: `0 0 24px -4px ${r}` },
        children: /* @__PURE__ */ e.jsx(N, { icon: ct, size: Math.round(n * 0.32) })
      }
    )
  ] });
}
function kl({ v: s, size: t, act: n }) {
  const a = vt(s);
  if (!U(s, "honk")) return a ? /* @__PURE__ */ e.jsx(Fa, { v: s, size: t, act: n, now: 0 }) : /* @__PURE__ */ e.jsx(Ct, {});
  const l = a ? /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1 text-[12px] font-semibold", style: { color: a.hue }, children: [
    /* @__PURE__ */ e.jsx(N, { icon: a.alert ? I : Qe, size: 14 }),
    a.alert ? a.word : `Alarm ${a.word.toLowerCase()}`
  ] }) : null;
  return t === "xs" ? /* @__PURE__ */ e.jsx(d, { label: "Find", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2 px-2.5", children: [
    /* @__PURE__ */ e.jsx(ua, { v: s, act: n, px: 52 }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", children: "Find" }),
      /* @__PURE__ */ e.jsx("div", { className: "truncate", children: l })
    ] })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Find", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full", t === "w" ? "items-center gap-4 p-4" : "flex-col items-center p-3.5 text-center"), children: [
    /* @__PURE__ */ e.jsx(ua, { v: s, act: n, px: t === "l" ? 150 : t === "w" ? 104 : 84 }),
    /* @__PURE__ */ e.jsxs("div", { className: c("min-w-0", t === "w" ? "flex-1" : "mt-auto"), children: [
      /* @__PURE__ */ e.jsx(x, { className: c(t === "l" && "text-[20px]"), children: "Find the car" }),
      t !== "s" ? /* @__PURE__ */ e.jsx(u, { children: "Honk and flash the lights" }) : null,
      l ? /* @__PURE__ */ e.jsx("div", { className: c(t !== "s" && "mt-1.5"), children: l }) : null
    ] })
  ] }) });
}
function Fa({ v: s, size: t, act: n }) {
  const a = vt(s);
  if (!a && !U(s, "honk")) return /* @__PURE__ */ e.jsx(Ct, {});
  if (a != null && a.alert)
    return /* @__PURE__ */ e.jsx(d, { label: "Alarm", className: "text-white", style: { background: `linear-gradient(150deg, ${xe}, color-mix(in srgb, ${xe} 70%, black))` }, children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full", t === "xs" ? "items-center gap-2 px-3" : "flex-col p-4"), children: [
      /* @__PURE__ */ e.jsx("span", { className: "grid size-9 shrink-0 place-items-center rounded-full bg-white/20", children: /* @__PURE__ */ e.jsx(N, { icon: I, size: 18 }) }),
      /* @__PURE__ */ e.jsxs("div", { className: c("min-w-0", t === "xs" ? "flex-1" : "mt-auto"), children: [
        /* @__PURE__ */ e.jsx("p", { className: c("truncate font-semibold tracking-[-0.02em]", t === "l" ? "text-[32px]" : t === "xs" ? "text-[15px]" : "text-[22px]"), children: a.word }),
        t !== "xs" ? /* @__PURE__ */ e.jsx("p", { className: "text-[13px] opacity-85", children: a.detail }) : null
      ] }),
      t !== "xs" && U(s, "honk") ? /* @__PURE__ */ e.jsxs(B, { size: "sm", variant: "secondary", onPress: () => n({ type: "honk" }), "data-tile-control": "", className: "mt-3 h-9 w-full gap-1.5 rounded-full bg-white/90 text-[hsl(4_70%_30%)]", children: [
        /* @__PURE__ */ e.jsx(N, { icon: ct, size: 14 }),
        "Honk & flash"
      ] }) : null
    ] }) });
  const l = a ? a.word === "Set" ? "Alarm set" : a.detail : "No alarm";
  return t === "xs" || t === "s" ? /* @__PURE__ */ e.jsx(d, { label: "Alarm", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full", t === "xs" ? "items-center gap-2 px-3" : "flex-col p-3.5"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: c("flex min-w-0 items-center gap-1.5", t === "xs" && "flex-1"), children: [
      /* @__PURE__ */ e.jsx(N, { icon: Qe, size: 16, style: { color: a == null ? void 0 : a.hue }, className: a ? void 0 : "opacity-50" }),
      /* @__PURE__ */ e.jsx("span", { className: "truncate text-[13px] opacity-75", children: l })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: c(t === "s" && "mt-auto"), children: /* @__PURE__ */ e.jsx(Ke, { v: s, act: n, compact: !0, full: t === "s" }) })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Alarm", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-4", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ e.jsx(N, { icon: Qe, size: 16, style: { color: a == null ? void 0 : a.hue } }),
      /* @__PURE__ */ e.jsx("span", { className: "text-[13px] opacity-75", children: l })
    ] }),
    /* @__PURE__ */ e.jsx(u, { className: "mt-auto", children: "Lost it in a car park?" }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-2", children: /* @__PURE__ */ e.jsx(Ke, { v: s, act: n, full: t === "l" }) })
  ] }) });
}
const vl = $.lazy(() => import("./CarMap-C19AH3mY.js")), Le = g.info;
function Ss(s, t) {
  var l, r, i;
  const n = s.place, a = !!((l = s.motion) != null && l.moving);
  return {
    moving: a,
    title: a ? "Driving" : n.zone ?? n.address ?? "Away",
    line: a ? [n.address ? `near ${n.address}` : null, (r = s.motion) != null && r.gear ? `Gear ${s.motion.gear}` : null].filter(Boolean).join(" · ") : [n.zone && n.address ? n.address : null, n.at ? `seen ${ye(n.at, t)}` : null].filter(Boolean).join(" · "),
    speed: a && ((i = s.motion) == null ? void 0 : i.speed) != null ? Math.round(s.motion.speed) : null
  };
}
function $t() {
  return /* @__PURE__ */ e.jsx(d, { label: "Location", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: ks, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Location" }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function _a({ v: s, label: t }) {
  const [n, a] = xn();
  return /* @__PURE__ */ e.jsx("div", { ref: n, className: "absolute inset-0 bg-[color-mix(in_srgb,currentColor_6%,transparent)]", children: /* @__PURE__ */ e.jsx($.Suspense, { fallback: null, children: /* @__PURE__ */ e.jsx(vl, { lat: s.place.lat, lon: s.place.lon, dark: a, label: t, className: "h-full w-full" }, String(a)) }) });
}
function Lt({ v: s, now: t }) {
  const n = Ss(s, t);
  return /* @__PURE__ */ e.jsx(d, { label: "Location", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    /* @__PURE__ */ e.jsx(v, { icon: n.moving ? ka : ks, hue: n.moving ? Le : void 0, on: n.moving, px: 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", children: n.speed !== null ? `${n.speed} ${s.unit === "mi" ? "mph" : "km/h"}` : n.title }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: n.moving ? "Driving" : s.place.at ? ye(s.place.at, t) : "" })
    ] })
  ] }) });
}
function Cl({ v: s, size: t, now: n }) {
  if (!s.place) return /* @__PURE__ */ e.jsx($t, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(Lt, { v: s, now: n });
  const a = Ss(s, n);
  return /* @__PURE__ */ e.jsxs(d, { label: "Location", className: "pro-surface", children: [
    /* @__PURE__ */ e.jsx(_a, { v: s, label: `${s.name}: ${a.title}` }),
    /* @__PURE__ */ e.jsxs("div", { className: "pointer-events-none absolute inset-x-2 bottom-2 rounded-[18px] bg-[color-mix(in_srgb,var(--surface)_78%,transparent)] px-3 py-2 backdrop-blur-md", children: [
      /* @__PURE__ */ e.jsx("p", { className: c("truncate font-semibold tracking-[-0.01em]", t === "l" ? "text-[20px]" : "text-[15px]"), style: a.moving ? { color: Le } : void 0, children: a.speed !== null ? `Driving · ${a.speed} ${s.unit === "mi" ? "mph" : "km/h"}` : a.title }),
      t !== "s" && a.line ? /* @__PURE__ */ e.jsx("p", { className: "truncate text-[12px] opacity-70", children: a.line }) : null
    ] })
  ] });
}
function $l({ v: s, size: t, now: n }) {
  var l;
  if (!s.place) return /* @__PURE__ */ e.jsx($t, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(Lt, { v: s, now: n });
  const a = Ss(s, n);
  return /* @__PURE__ */ e.jsx(d, { label: "Location", className: "pro-surface", style: a.moving ? { background: `linear-gradient(150deg, color-mix(in srgb, ${Le} 14%, var(--surface)), var(--surface) 75%)` } : void 0, children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(v, { icon: a.moving ? ka : ks, hue: a.moving ? Le : void 0, on: a.moving, px: t === "l" ? 40 : 32 }),
      a.moving && ((l = s.motion) != null && l.gear) && t !== "s" ? /* @__PURE__ */ e.jsx("span", { className: "rounded-full bg-[color-mix(in_srgb,currentColor_8%,transparent)] px-2.5 py-1 text-[12px] font-semibold", children: s.motion.gear }) : null
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto min-w-0", children: [
      a.speed !== null ? /* @__PURE__ */ e.jsx(L, { n: a.speed, unit: s.unit === "mi" ? "mph" : "km/h", className: t === "l" ? "text-[64px]" : "text-[34px]", style: { color: Le } }) : /* @__PURE__ */ e.jsx("p", { className: c("truncate font-semibold tracking-[-0.02em]", t === "l" ? "text-[34px]" : t === "s" ? "text-[20px]" : "text-[26px]"), children: a.title }),
      /* @__PURE__ */ e.jsx(u, { className: "mt-1", children: a.line || " " })
    ] })
  ] }) });
}
function Ll({ v: s, size: t, now: n }) {
  if (!s.place) return /* @__PURE__ */ e.jsx($t, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(Lt, { v: s, now: n });
  const a = Ss(s, n), l = /* @__PURE__ */ e.jsx("div", { className: c("relative shrink-0 overflow-hidden rounded-[18px]", t === "s" ? "h-[76px] w-full" : t === "w" ? "aspect-square h-full" : "h-[58%] w-full"), children: /* @__PURE__ */ e.jsx(_a, { v: s, label: `${s.name}: ${a.title}` }) });
  return /* @__PURE__ */ e.jsx(d, { label: "Location", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full gap-3", t === "w" ? "p-2.5 pr-4" : "flex-col p-2.5"), children: [
    l,
    /* @__PURE__ */ e.jsxs("div", { className: c("flex min-w-0 flex-1 flex-col justify-end", t === "w" ? "py-1.5" : "px-1.5 pb-1.5"), children: [
      t === "w" ? /* @__PURE__ */ e.jsx(x, { className: "mb-auto pt-1 opacity-70", children: "Location" }) : null,
      /* @__PURE__ */ e.jsx("p", { className: c("truncate font-semibold tracking-[-0.02em]", t === "l" ? "text-[26px]" : "text-[17px]"), style: a.moving ? { color: Le } : void 0, children: a.speed !== null ? `${a.speed} ${s.unit === "mi" ? "mph" : "km/h"}` : a.title }),
      t !== "s" ? /* @__PURE__ */ e.jsx(u, { children: a.line }) : /* @__PURE__ */ e.jsxs("p", { className: "flex items-center gap-1 truncate text-[12px] opacity-70", children: [
        /* @__PURE__ */ e.jsx(N, { icon: ks, size: 12 }),
        s.place.at ? ye(s.place.at, n) : ""
      ] })
    ] })
  ] }) });
}
$.lazy(() => import("./CarMap-C19AH3mY.js"));
function Sl(s, t) {
  var a;
  if (!((a = s.motion) != null && a.speeds.length)) return [];
  const n = new Date(t);
  return n.setHours(0, 0, 0, 0), pn(s.motion.speeds, t).filter((l) => l.to > n.getTime());
}
const Se = g.info, St = (s) => new Date(s).setHours(0, 0, 0, 0);
function Ms(s, t) {
  const n = Sl(s, t), a = Math.round(n.reduce((r, i) => r + (Math.min(i.to, t) - Math.max(i.from, St(t))) / 6e4, 0)), l = s.today ?? (n.length ? Math.round(n.reduce((r, i) => r + i.distance, 0) * 10) / 10 : null);
  return { drives: n, minutes: a, distance: l, rough: s.today === null };
}
const Mt = (s) => {
  var t;
  return s.today !== null || !!((t = s.motion) != null && t.speeds.length);
}, Tt = (s) => s < 60 ? `${s} min` : `${Math.floor(s / 60)} h ${s % 60 ? `${s % 60} min` : ""}`.trim(), Re = (s, t) => `${t} ${s.kind === "bike" ? t === 1 ? "ride" : "rides" : t === 1 ? "drive" : "drives"}`;
function Wt() {
  return /* @__PURE__ */ e.jsx(d, { label: "Today", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: we, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Today" }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function At({ v: s, now: t }) {
  const n = Ms(s, t);
  return /* @__PURE__ */ e.jsx(d, { label: "Today", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    /* @__PURE__ */ e.jsx(v, { icon: we, hue: Se, on: n.drives.length > 0, px: 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", children: n.distance !== null ? `${n.rough ? "≈ " : ""}${n.distance} ${s.unit}` : Re(s, n.drives.length) }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: n.drives.length ? `Today · ${Re(s, n.drives.length)}` : "Not driven today" })
    ] })
  ] }) });
}
function Ml({ drives: s, now: t, labels: n }) {
  const a = St(t), l = a + 24 * 36e5, r = (i) => (Math.max(a, Math.min(l, i)) - a) / (l - a) * 100;
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsxs("div", { className: "relative h-3 overflow-hidden rounded-full bg-[color-mix(in_srgb,currentColor_8%,transparent)]", children: [
      /* @__PURE__ */ e.jsx("span", { className: "absolute inset-y-0 left-0 bg-[color-mix(in_srgb,currentColor_6%,transparent)]", style: { width: `${r(t)}%` } }),
      s.map((i) => /* @__PURE__ */ e.jsx("span", { className: "absolute inset-y-0 rounded-full", style: { left: `${r(i.from)}%`, width: `max(4px, ${r(i.to) - r(i.from)}%)`, background: Se, boxShadow: `0 0 8px -1px ${Se}` } }, i.from)),
      /* @__PURE__ */ e.jsx("span", { className: "absolute inset-y-0 w-0.5 bg-current opacity-50", style: { left: `${r(t)}%` } })
    ] }),
    n ? /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex justify-between text-[11px] tabular-nums opacity-55", children: [
      /* @__PURE__ */ e.jsx("span", { children: "00" }),
      /* @__PURE__ */ e.jsx("span", { children: "06" }),
      /* @__PURE__ */ e.jsx("span", { children: "12" }),
      /* @__PURE__ */ e.jsx("span", { children: "18" }),
      /* @__PURE__ */ e.jsx("span", { children: "24" })
    ] }) : null
  ] });
}
function Tl({ v: s, size: t, now: n }) {
  if (!Mt(s)) return /* @__PURE__ */ e.jsx(Wt, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(At, { v: s, now: n });
  const a = Ms(s, n);
  return /* @__PURE__ */ e.jsx(d, { label: "Today", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(x, { className: "opacity-70", children: "Today" }),
    a.distance !== null ? /* @__PURE__ */ e.jsx(L, { n: `${a.rough ? "≈" : ""}${a.distance}`, unit: s.unit, className: c("mt-1", t === "l" ? "text-[56px]" : "text-[28px]") }) : /* @__PURE__ */ e.jsx("p", { className: "mt-1 text-[22px] font-semibold", children: Re(s, a.drives.length) }),
    /* @__PURE__ */ e.jsx(u, { className: "mt-0.5", children: a.drives.length ? `${Re(s, a.drives.length)} · ${Tt(a.minutes)}` : "Not driven today" }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: /* @__PURE__ */ e.jsx(Ml, { drives: a.drives, now: n, labels: t === "l" }) })
  ] }) });
}
function Wl({ v: s, size: t, now: n }) {
  if (!Mt(s)) return /* @__PURE__ */ e.jsx(Wt, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(At, { v: s, now: n });
  const a = Ms(s, n), l = [
    { label: "Distance", value: a.distance !== null ? `${a.rough ? "≈ " : ""}${a.distance} ${s.unit}` : "—" },
    { label: s.kind === "bike" ? "Rides" : "Drives", value: String(a.drives.length) },
    { label: "Time", value: a.minutes ? Tt(a.minutes) : "—" }
  ], r = a.drives.at(-1);
  return /* @__PURE__ */ e.jsx(d, { label: "Today", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ e.jsx(N, { icon: we, size: 16, className: "opacity-60" }),
      /* @__PURE__ */ e.jsx(x, { children: "Today" })
    ] }),
    /* @__PURE__ */ e.jsx("dl", { className: c("mt-auto grid gap-x-4 gap-y-2", t === "s" ? "grid-cols-1" : "grid-cols-3"), children: (t === "s" ? l.slice(0, 2) : l).map((i) => /* @__PURE__ */ e.jsxs("div", { className: c(t === "s" && "flex items-baseline justify-between gap-2"), children: [
      /* @__PURE__ */ e.jsx("dt", { className: "text-[12px] opacity-60", children: i.label }),
      /* @__PURE__ */ e.jsx("dd", { className: c("whitespace-nowrap font-semibold tabular-nums tracking-[-0.02em]", t === "l" ? "text-[24px]" : t === "s" ? "text-[17px]" : "text-[20px]"), children: i.value })
    ] }, i.label)) }),
    t === "l" && r ? /* @__PURE__ */ e.jsxs(u, { className: "mt-3", children: [
      "Last out ",
      re(r.from),
      "–",
      re(r.to)
    ] }) : null
  ] }) });
}
function Al({ v: s, now: t, height: n }) {
  var q;
  const a = ((q = s.motion) == null ? void 0 : q.speeds) ?? [], l = 15 * 6e4, r = t - (a.length - 1) * l, i = St(t), o = a.map((A, ke) => ({ t: r + ke * l, s: A })).filter((A) => A.t >= i), h = Math.max(30, ...o.map((A) => A.s)), m = 300, p = (A) => (A - i) / (24 * 36e5) * m, f = (A) => n - 2 - A / h * (n - 6), y = o.map((A) => `${p(A.t).toFixed(1)},${f(A.s).toFixed(1)}`), w = y.length ? `M ${y.join(" L ")}` : "", T = y.length ? `${w} L ${p(o.at(-1).t).toFixed(1)},${n} L ${p(o[0].t).toFixed(1)},${n} Z` : "";
  return /* @__PURE__ */ e.jsxs("svg", { "aria-hidden": !0, viewBox: `0 0 ${m} ${n}`, preserveAspectRatio: "none", className: "w-full", style: { height: n }, children: [
    /* @__PURE__ */ e.jsx("defs", { children: /* @__PURE__ */ e.jsxs("linearGradient", { id: "today-trace", x1: "0", x2: "0", y1: "0", y2: "1", children: [
      /* @__PURE__ */ e.jsx("stop", { offset: "0", stopColor: Se, stopOpacity: 0.35 }),
      /* @__PURE__ */ e.jsx("stop", { offset: "1", stopColor: Se, stopOpacity: 0 })
    ] }) }),
    /* @__PURE__ */ e.jsx("line", { x1: 0, x2: m, y1: n - 1, y2: n - 1, stroke: "currentColor", strokeOpacity: 0.12 }),
    T ? /* @__PURE__ */ e.jsx("path", { d: T, fill: "url(#today-trace)" }) : null,
    w ? /* @__PURE__ */ e.jsx("path", { d: w, fill: "none", stroke: Se, strokeWidth: 1.8, vectorEffect: "non-scaling-stroke", strokeLinejoin: "round" }) : null,
    /* @__PURE__ */ e.jsx("line", { x1: p(t), x2: p(t), y1: 0, y2: n, stroke: "currentColor", strokeOpacity: 0.35, strokeDasharray: "2 3", vectorEffect: "non-scaling-stroke" })
  ] });
}
function Rl({ v: s, size: t, now: n }) {
  var r;
  if (!Mt(s)) return /* @__PURE__ */ e.jsx(Wt, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(At, { v: s, now: n });
  const a = Ms(s, n), l = a.drives.length ? Math.max(...a.drives.map((i) => i.top)) : null;
  return /* @__PURE__ */ e.jsx(d, { label: "Today", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "Today" }),
      /* @__PURE__ */ e.jsx("span", { className: "shrink-0 text-[13px] font-semibold tabular-nums", children: a.distance !== null ? `${a.rough ? "≈ " : ""}${a.distance} ${s.unit}` : Re(s, a.drives.length) })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      (r = s.motion) != null && r.speeds.length ? /* @__PURE__ */ e.jsx(Al, { v: s, now: n, height: t === "l" ? 150 : t === "s" ? 56 : 64 }) : /* @__PURE__ */ e.jsx(u, { children: "No speed history" }),
      t !== "s" ? /* @__PURE__ */ e.jsx(u, { className: "mt-1.5", children: a.drives.length ? `${Re(s, a.drives.length)} · ${Tt(a.minutes)}${l ? ` · top ${Math.round(l)} ${s.unit === "mi" ? "mph" : "km/h"}` : ""}` : "Not driven today" }) : null
    ] })
  ] }) });
}
const Ce = g.info, te = (s) => s.kind === "bike" ? "Last ride" : "Last trip", Pe = (s) => s < 60 ? `${s} min` : `${Math.floor(s / 60)} h ${s % 60 ? `${s % 60} min` : ""}`.trim(), Qs = (s) => s.energyKwh !== null && s.distance > 0.5 ? Math.round(s.energyKwh / s.distance * 1e3) / 10 : null;
function Ua(s) {
  return s.energyKwh !== null ? `${s.energyKwh.toFixed(1)} kWh` : s.co2SavedKg !== null ? `${s.co2SavedKg} kg CO₂ saved` : s.calories !== null ? `${s.calories} kcal` : null;
}
function Rt({ v: s }) {
  return /* @__PURE__ */ e.jsx(d, { label: te(s), className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: Ls, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: te(s) }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function Pt({ v: s, t, now: n }) {
  return /* @__PURE__ */ e.jsx(d, { label: te(s), className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    /* @__PURE__ */ e.jsx(v, { icon: Ls, hue: Ce, px: 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsxs("p", { className: "truncate text-[15px] font-semibold tabular-nums", children: [
        t.distance.toFixed(1),
        " ",
        s.unit,
        " · ",
        Pe(t.minutes)
      ] }),
      /* @__PURE__ */ e.jsxs(u, { className: "text-[12px]", children: [
        te(s),
        " · ",
        ye(t.endedAt, n)
      ] })
    ] })
  ] }) });
}
function Va({ v: s, size: t, now: n }) {
  const a = s.lastTrip;
  if (!a) return /* @__PURE__ */ e.jsx(Rt, { v: s });
  if (t === "xs") return /* @__PURE__ */ e.jsx(Pt, { v: s, t: a, now: n });
  const l = Ua(a);
  return /* @__PURE__ */ e.jsx(d, { label: te(s), className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { className: "opacity-70", children: te(s) }),
      t !== "s" ? /* @__PURE__ */ e.jsx("span", { className: "shrink-0 text-[12px] opacity-60", children: ye(a.endedAt, n) }) : null
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto flex items-end justify-between gap-3", children: [
      /* @__PURE__ */ e.jsx(L, { n: a.distance.toFixed(1), unit: s.unit, className: t === "l" ? "text-[56px]" : t === "s" ? "text-[30px]" : "text-[38px]" }),
      t !== "s" ? /* @__PURE__ */ e.jsxs("div", { className: "pb-1 text-right text-[13px] tabular-nums", children: [
        /* @__PURE__ */ e.jsx("p", { className: "font-semibold", children: Pe(a.minutes) }),
        l ? /* @__PURE__ */ e.jsx("p", { className: "opacity-70", children: l }) : null
      ] }) : null
    ] }),
    t === "s" ? /* @__PURE__ */ e.jsx(u, { className: "mt-1", children: [Pe(a.minutes), l].filter(Boolean).join(" · ") }) : null,
    t === "l" && Qs(a) !== null ? /* @__PURE__ */ e.jsxs(u, { className: "mt-3", children: [
      Qs(a),
      " kWh / 100 ",
      s.unit
    ] }) : null
  ] }) });
}
const Vs = 12, xa = 30;
function Pl({ value: s, labels: t }) {
  const n = (Math.min(xa, Math.max(Vs, s)) - Vs) / (xa - Vs) * 100;
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx("div", { className: "relative h-2 rounded-full", style: { background: `linear-gradient(90deg, ${g.charge}, hsl(48 90% 55%), ${g.low})`, opacity: 0.85 }, children: /* @__PURE__ */ e.jsx("span", { className: "absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[var(--surface)] bg-[var(--foreground)]", style: { left: `${n}%` } }) }),
    t ? /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex justify-between text-[11px] opacity-55", children: [
      /* @__PURE__ */ e.jsx("span", { children: "Frugal" }),
      /* @__PURE__ */ e.jsx("span", { children: "Thirsty" })
    ] }) : null
  ] });
}
function Il({ v: s, size: t, now: n }) {
  const a = s.lastTrip;
  if (!a) return /* @__PURE__ */ e.jsx(Rt, { v: s });
  const l = Qs(a);
  if (l === null || t === "xs") return t === "xs" ? /* @__PURE__ */ e.jsx(Pt, { v: s, t: a, now: n }) : /* @__PURE__ */ e.jsx(Va, { v: s, size: t, act: () => {
  }, now: n });
  const r = l < 17 ? "Frugal" : l < 22 ? "Typical" : "Thirsty";
  return /* @__PURE__ */ e.jsx(d, { label: te(s), className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(x, { className: "opacity-70", children: te(s) }),
    /* @__PURE__ */ e.jsxs("p", { className: c("mt-1 font-semibold tracking-[-0.02em]", t === "l" ? "text-[30px]" : "text-[20px]"), children: [
      r,
      " ",
      /* @__PURE__ */ e.jsx("span", { className: "font-normal opacity-60", children: l }),
      t !== "s" ? /* @__PURE__ */ e.jsxs("span", { className: "text-[0.55em] font-medium opacity-60", children: [
        " kWh/100 ",
        s.unit
      ] }) : null
    ] }),
    /* @__PURE__ */ e.jsxs(u, { className: c(t === "s" && "hidden"), children: [
      a.distance.toFixed(1),
      " ",
      s.unit,
      " · ",
      Pe(a.minutes),
      t !== "s" ? ` · ${ye(a.endedAt, n)}` : ""
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: /* @__PURE__ */ e.jsx(Pl, { value: l, labels: t === "l" }) })
  ] }) });
}
function Dl({ v: s, size: t, now: n }) {
  const a = s.lastTrip;
  if (!a) return /* @__PURE__ */ e.jsx(Rt, { v: s });
  if (t === "xs") return /* @__PURE__ */ e.jsx(Pt, { v: s, t: a, now: n });
  const l = a.endedAt - a.minutes * 6e4, r = Ua(a);
  return /* @__PURE__ */ e.jsx(d, { label: te(s), className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: te(s) }),
      t !== "s" ? /* @__PURE__ */ e.jsx("span", { className: "shrink-0 text-[12px] opacity-60", children: ye(a.endedAt, n) }) : null
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "relative flex h-8 items-center", children: [
        /* @__PURE__ */ e.jsx("span", { className: "absolute inset-x-1.5 top-1/2 h-0.5 -translate-y-1/2 rounded-full", style: { background: `linear-gradient(90deg, ${Ce}, color-mix(in srgb, ${Ce} 35%, transparent))` } }),
        /* @__PURE__ */ e.jsx("span", { className: "absolute left-0 size-3.5 rounded-full border-[3px] border-[var(--surface)]", style: { background: Ce } }),
        /* @__PURE__ */ e.jsxs("span", { className: "relative mx-auto inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-2 text-[13px] font-semibold tabular-nums", children: [
          /* @__PURE__ */ e.jsx(N, { icon: Ls, size: 13, style: { color: Ce } }),
          a.distance.toFixed(1),
          " ",
          s.unit
        ] }),
        /* @__PURE__ */ e.jsx("span", { className: "absolute right-0 size-3.5 rounded-full border-2", style: { borderColor: Ce, background: "var(--surface)" } })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex justify-between text-[12px] tabular-nums", children: [
        /* @__PURE__ */ e.jsx("span", { children: /* @__PURE__ */ e.jsx("b", { className: "font-semibold", children: re(l) }) }),
        t !== "s" ? /* @__PURE__ */ e.jsx("span", { className: "opacity-60", children: [Pe(a.minutes), r].filter(Boolean).join(" · ") }) : null,
        /* @__PURE__ */ e.jsx("span", { children: /* @__PURE__ */ e.jsx("b", { className: "font-semibold", children: re(a.endedAt) }) })
      ] }),
      t === "s" ? /* @__PURE__ */ e.jsx(u, { className: "mt-1", children: Pe(a.minutes) }) : null
    ] })
  ] }) });
}
const Ya = { fl: "Front left", fr: "Front right", rl: "Rear left", rr: "Rear right" }, je = (s, t) => s[t] !== null && s[t] < s.low, Ts = (s) => s === null ? "—" : s.toFixed(1);
function It() {
  return /* @__PURE__ */ e.jsx(d, { label: "Tyres", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: V, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "Tyres" }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function Ws(s) {
  const t = Ca(s.condition.tyres);
  return t.length === 0 ? { word: "All good", hue: K, ok: !0 } : { word: t.length === 1 ? `${t[0].replace(/^./, (n) => n.toUpperCase())} low` : `${t.length} tyres low`, hue: M, ok: !1 };
}
function Dt({ v: s, t }) {
  const n = Ws(s);
  return /* @__PURE__ */ e.jsx(d, { label: "Tyres", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    /* @__PURE__ */ e.jsx(v, { icon: n.ok ? V : I, hue: n.hue, px: 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", style: n.ok ? void 0 : { color: n.hue }, children: n.ok ? "Tyres" : n.word }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: n.ok ? `All good · ${t.unit}` : `${Ts(Math.min(...["fl", "fr", "rl", "rr"].map((a) => t[a] ?? 99)))} ${t.unit}` })
    ] })
  ] }) });
}
const he = { fl: [76, 4], fr: [76, 96], rl: [22, 4], rr: [22, 96] };
function Ol({ v: s, size: t }) {
  const n = s.condition.tyres;
  if (!n) return /* @__PURE__ */ e.jsx(It, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(Dt, { v: s, t: n });
  const a = Ws(s);
  return /* @__PURE__ */ e.jsx(d, { label: "Tyres", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "Tyres" }),
      /* @__PURE__ */ e.jsx("span", { className: "shrink-0 text-[12px] font-semibold", style: a.ok ? { opacity: 0.6 } : { color: a.hue }, children: a.ok ? n.unit : t === "s" ? "Low" : a.word })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: c("relative my-auto", t === "w" ? "mx-auto w-[60%]" : t === "s" ? "mx-1" : "mx-4"), style: { aspectRatio: "200 / 90" }, children: [
      /* @__PURE__ */ e.jsxs("svg", { "aria-hidden": !0, viewBox: "0 0 200 90", className: "absolute inset-0 size-full", children: [
        /* @__PURE__ */ e.jsx("rect", { x: 6, y: 8, width: 188, height: 74, rx: 30, fill: "color-mix(in srgb, currentColor 5%, transparent)", stroke: "currentColor", strokeOpacity: 0.3, strokeWidth: 1.5 }),
        Object.keys(he).map((l) => /* @__PURE__ */ e.jsx("rect", { x: he[l][0] * 2 - 14, y: he[l][1] < 50 ? 2 : 78, width: 28, height: 10, rx: 4, fill: je(n, l) ? M : "currentColor", fillOpacity: je(n, l) ? 0.9 : 0.25 }, l))
      ] }),
      Object.keys(he).map((l) => /* @__PURE__ */ e.jsx(
        "span",
        {
          className: c("absolute -translate-x-1/2 font-semibold tabular-nums", t === "l" ? "text-[18px]" : t === "s" ? "text-[12px]" : "text-[14px]"),
          style: { left: `${he[l][0]}%`, top: he[l][1] < 50 ? "22%" : void 0, bottom: he[l][1] > 50 ? "22%" : void 0, color: je(n, l) ? M : void 0 },
          children: Ts(n[l])
        },
        l
      ))
    ] }),
    t === "l" ? /* @__PURE__ */ e.jsx(u, { children: `${n.unit} · low under ${n.low}` }) : null
  ] }) });
}
function Bl({ v: s, size: t }) {
  const n = s.condition.tyres;
  if (!n) return /* @__PURE__ */ e.jsx(It, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(Dt, { v: s, t: n });
  const a = Ws(s), l = (r) => /* @__PURE__ */ e.jsxs("div", { className: "rounded-xl px-2 py-1.5", style: { background: je(n, r) ? `color-mix(in srgb, ${M} 16%, transparent)` : "color-mix(in srgb, currentColor 5%, transparent)" }, children: [
    t !== "s" ? /* @__PURE__ */ e.jsx("p", { className: "text-[11px] opacity-60", children: Ya[r] }) : null,
    /* @__PURE__ */ e.jsx("p", { className: c("font-semibold tabular-nums tracking-[-0.02em]", t === "l" ? "text-[26px]" : "text-[17px]"), style: je(n, r) ? { color: M } : void 0, children: Ts(n[r]) })
  ] }, r);
  return /* @__PURE__ */ e.jsx(d, { label: "Tyres", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "Tyres" }),
      /* @__PURE__ */ e.jsx("span", { className: "shrink-0 text-[12px] font-semibold", style: { color: a.ok ? void 0 : a.hue, opacity: a.ok ? 0.6 : 1 }, children: a.ok ? n.unit : t === "s" ? "Low" : a.word })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: c("mt-auto grid gap-1.5", t === "w" ? "grid-cols-4" : "grid-cols-2"), children: ["fl", "fr", "rl", "rr"].map(l) })
  ] }) });
}
const ve = (s) => `color-mix(in oklab, currentColor ${s}%, transparent)`;
function Hl({ t: s, height: t }) {
  const n = (a, l, r) => /* @__PURE__ */ e.jsx("rect", { x: a, y: l, width: 11, height: 30, rx: 4, fill: je(s, r) ? M : ve(55) }, r);
  return /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 96 168", className: "w-auto shrink-0", style: { height: t }, "aria-hidden": !0, children: [
    n(6, 30, "fl"),
    n(79, 30, "fr"),
    n(6, 118, "rl"),
    n(79, 118, "rr"),
    /* @__PURE__ */ e.jsx("rect", { x: 14, y: 6, width: 68, height: 156, rx: 26, fill: ve(8), stroke: ve(30), strokeWidth: 1.5 }),
    /* @__PURE__ */ e.jsx("path", { d: "M24 52 Q48 40 72 52 L68 70 Q48 64 28 70 Z", fill: ve(22) }),
    /* @__PURE__ */ e.jsx("path", { d: "M28 120 Q48 126 68 120 L71 134 Q48 142 25 134 Z", fill: ve(22) }),
    /* @__PURE__ */ e.jsx("rect", { x: 30, y: 76, width: 36, height: 38, rx: 8, fill: ve(12) })
  ] });
}
function ds({ t: s, k: t, align: n, px: a, named: l }) {
  const r = je(s, t);
  return /* @__PURE__ */ e.jsxs("div", { className: c("flex min-w-0 flex-col", n === "right" ? "items-end text-right" : "items-start"), children: [
    /* @__PURE__ */ e.jsx("span", { className: "font-light leading-none tabular-nums tracking-tight", style: { fontSize: a, ...r ? { color: M } : {} }, children: Ts(s[t]) }),
    l ? /* @__PURE__ */ e.jsxs("span", { className: "mt-1 truncate text-[12px] opacity-60", style: r ? { color: M, opacity: 1 } : void 0, children: [
      Ya[t],
      r ? ", low" : ""
    ] }) : null
  ] });
}
function Ys({ t: s, car: t, px: n, named: a }) {
  const l = Math.round(t * 0.12);
  return /* @__PURE__ */ e.jsxs("div", { className: "grid grid-cols-[1fr_auto_1fr] grid-rows-2 items-center gap-x-3", children: [
    /* @__PURE__ */ e.jsx("div", { className: "self-start", style: { paddingTop: l }, children: /* @__PURE__ */ e.jsx(ds, { t: s, k: "fl", align: "right", px: n, named: a }) }),
    /* @__PURE__ */ e.jsx("div", { className: "row-span-2 flex justify-center", children: /* @__PURE__ */ e.jsx(Hl, { t: s, height: t }) }),
    /* @__PURE__ */ e.jsx("div", { className: "self-start", style: { paddingTop: l }, children: /* @__PURE__ */ e.jsx(ds, { t: s, k: "fr", align: "left", px: n, named: a }) }),
    /* @__PURE__ */ e.jsx("div", { className: "self-end", style: { paddingBottom: l }, children: /* @__PURE__ */ e.jsx(ds, { t: s, k: "rl", align: "right", px: n, named: a }) }),
    /* @__PURE__ */ e.jsx("div", { className: "self-end", style: { paddingBottom: l }, children: /* @__PURE__ */ e.jsx(ds, { t: s, k: "rr", align: "left", px: n, named: a }) })
  ] });
}
function El({ v: s, size: t }) {
  const n = s.condition.tyres;
  if (!n) return /* @__PURE__ */ e.jsx(It, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(Dt, { v: s, t: n });
  const a = Ws(s), l = /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ e.jsx(N, { icon: a.ok ? V : I, size: 18, style: { color: a.hue } }),
    /* @__PURE__ */ e.jsx(x, { children: "Tyres" }),
    t === "s" ? /* @__PURE__ */ e.jsx("span", { className: "ml-auto shrink-0 text-[12px] font-semibold", style: a.ok ? { opacity: 0.6 } : { color: a.hue }, children: a.ok ? n.unit : "Low" }) : null
  ] }), r = /* @__PURE__ */ e.jsx("p", { className: c("font-semibold tracking-[-0.02em]", t === "l" ? "text-[26px]" : "text-[19px]"), style: a.ok ? void 0 : { color: a.hue }, children: a.word });
  return t === "s" ? /* @__PURE__ */ e.jsx(d, { label: "Tyres", className: "pro-surface", style: a.ok ? void 0 : O(M), children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3", children: [
    l,
    /* @__PURE__ */ e.jsx("div", { className: "mt-auto", children: /* @__PURE__ */ e.jsx(Ys, { t: n, car: 98, px: 17, named: !1 }) })
  ] }) }) : t === "w" ? /* @__PURE__ */ e.jsx(d, { label: "Tyres", className: "pro-surface", style: a.ok ? void 0 : O(M), children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col px-4 pb-2 pt-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
      l,
      /* @__PURE__ */ e.jsx("span", { className: "truncate text-[14px] font-semibold", style: a.ok ? { opacity: 0.6 } : { color: a.hue }, children: a.ok ? `All good · ${n.unit}` : a.word })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "mx-auto mt-auto", children: /* @__PURE__ */ e.jsx(Ys, { t: n, car: 100, px: 19, named: !0 }) })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Tyres", className: "pro-surface", style: a.ok ? void 0 : O(M), children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-5", children: [
    l,
    /* @__PURE__ */ e.jsx("div", { className: "mt-1", children: r }),
    /* @__PURE__ */ e.jsx("div", { className: "my-auto", children: /* @__PURE__ */ e.jsx(Ys, { t: n, car: 168, px: 30, named: !0 }) }),
    /* @__PURE__ */ e.jsx(u, { children: `${n.unit} · low under ${n.low}` })
  ] }) });
}
function Ot() {
  return /* @__PURE__ */ e.jsx(d, { label: "Health", className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: Pn, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: "12 V & battery" }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function ys(s) {
  var a, l;
  const t = $s(s), n = t.filter((r) => r.hue !== K && r.note !== "Good" && r.id !== "temp");
  return { r: t, ok: n.length === 0, word: n.length === 0 ? "All good" : n.length === 1 ? `${n[0].name.replace("Battery ", "")} ${n[0].id === "oil" ? "low" : n[0].id === "health" ? "worn" : "low"}` : `${n.length} to check`, hue: ((a = n[0]) == null ? void 0 : a.hue) ?? K, advice: ((l = n[0]) == null ? void 0 : l.note) ?? "" };
}
function Bt({ v: s }) {
  const t = ys(s), n = t.ok ? t.r[0] : t.r.find((a) => a.hue === t.hue);
  return /* @__PURE__ */ e.jsx(d, { label: "Health", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    /* @__PURE__ */ e.jsx(v, { icon: t.ok ? V : I, hue: t.hue, px: 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold tabular-nums", style: t.ok ? void 0 : { color: t.hue }, children: n.value }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: n.name })
    ] })
  ] }) });
}
function Fl({ v: s, size: t }) {
  const n = $s(s);
  if (!n.length) return /* @__PURE__ */ e.jsx(Ot, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(Bt, { v: s });
  const a = t === "s" ? n.slice(0, 3) : n;
  return /* @__PURE__ */ e.jsx(d, { label: "Health", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(x, { children: "Health" }),
    /* @__PURE__ */ e.jsx("ul", { className: c("mt-auto grid gap-x-4 gap-y-1.5", t === "w" && "grid-cols-2"), children: a.map((l) => /* @__PURE__ */ e.jsxs("li", { className: "flex min-w-0 items-center gap-2 text-[13px]", children: [
      /* @__PURE__ */ e.jsx("span", { className: "size-2 shrink-0 rounded-full", style: { background: l.hue } }),
      /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 truncate opacity-75", children: t === "s" ? l.name.replace("Battery ", "").replace(/^./, (r) => r.toUpperCase()) : l.name }),
      /* @__PURE__ */ e.jsx("span", { className: "font-semibold tabular-nums", style: l.hue !== K ? { color: l.hue } : void 0, children: l.value })
    ] }, l.id)) }),
    t === "l" ? /* @__PURE__ */ e.jsx(u, { className: "mt-3", children: ys(s).ok ? "Everything reads well." : ys(s).advice }) : null
  ] }) });
}
function _l({ v: s, size: t }) {
  const n = ys(s);
  return n.r.length ? t === "xs" ? /* @__PURE__ */ e.jsx(Bt, { v: s }) : /* @__PURE__ */ e.jsx(d, { label: "Health", className: "pro-surface", style: n.ok ? void 0 : O(n.hue), children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ e.jsx(N, { icon: n.ok ? V : I, size: 18, style: { color: n.hue } }),
      /* @__PURE__ */ e.jsx(x, { children: "Health" })
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: c("mt-auto font-semibold tracking-[-0.02em]", t === "l" ? "text-[32px]" : "text-[21px]"), style: n.ok ? void 0 : { color: n.hue }, children: n.word }),
    /* @__PURE__ */ e.jsx(u, { children: n.ok ? n.r.map((a) => a.value).join(" · ") : n.advice }),
    t === "l" ? /* @__PURE__ */ e.jsx("p", { className: "mt-3 text-[12px] tabular-nums opacity-60", children: n.r.map((a) => `${a.name} ${a.value}`).join(" · ") }) : null
  ] }) }) : /* @__PURE__ */ e.jsx(Ot, {});
}
function Ul({ v: s, size: t }) {
  const n = $s(s);
  if (!n.length) return /* @__PURE__ */ e.jsx(Ot, {});
  if (t === "xs") return /* @__PURE__ */ e.jsx(Bt, { v: s });
  const a = t === "s" ? n.slice(0, 2) : n;
  return /* @__PURE__ */ e.jsx(d, { label: "Health", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(x, { children: "Health" }),
    /* @__PURE__ */ e.jsx("div", { className: c("mt-auto grid gap-x-4 gap-y-2.5", t === "w" && "grid-cols-2"), children: a.map((l) => /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2 text-[12px]", children: [
        /* @__PURE__ */ e.jsx("span", { className: "truncate opacity-70", children: l.name }),
        /* @__PURE__ */ e.jsx("span", { className: "font-semibold tabular-nums", style: l.hue !== K ? { color: l.hue } : void 0, children: l.value })
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "mt-1 h-1.5 overflow-hidden rounded-full bg-[color-mix(in_srgb,currentColor_10%,transparent)]", children: /* @__PURE__ */ e.jsx("div", { className: "h-full rounded-full", style: { width: `${Math.round((l.share ?? 0) * 100)}%`, background: l.hue } }) })
    ] }, l.id)) })
  ] }) });
}
const Vl = { good: K, info: g.info, warn: M, bad: "hsl(4 82% 54%)" }, X = (s) => s.kind === "bike" ? "Firmware" : "Software", qs = (s) => new Date(s).toLocaleDateString(void 0, { day: "numeric", month: "short" });
function Ht({ v: s }) {
  return /* @__PURE__ */ e.jsx(d, { label: X(s), className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: ht, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: X(s) }),
    /* @__PURE__ */ e.jsx(u, { children: Z })
  ] }) });
}
function As(s, t, n) {
  const a = fn(t, s.kind, n);
  return { ...a, hue: Vl[a.tone] ?? g.idle, idle: t.stage === "idle" };
}
function Et({ v: s, s: t, now: n }) {
  const a = As(s, t, n);
  return /* @__PURE__ */ e.jsx(d, { label: X(s), className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    /* @__PURE__ */ e.jsx(v, { icon: a.tone === "warn" ? I : a.idle ? V : ht, hue: a.hue, on: !a.idle || !0, px: 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", style: a.idle ? void 0 : { color: a.hue }, children: a.idle ? "Up to date" : a.value }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: t.installed ? `${X(s)} ${t.installed}` : X(s) })
    ] })
  ] }) });
}
function Za({ v: s, size: t, now: n }) {
  const a = s.condition.software;
  if (!a) return /* @__PURE__ */ e.jsx(Ht, { v: s });
  if (t === "xs") return /* @__PURE__ */ e.jsx(Et, { v: s, s: a, now: n });
  const l = As(s, a, n);
  return /* @__PURE__ */ e.jsx(d, { label: X(s), className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(v, { icon: l.tone === "warn" ? I : l.idle ? V : ht, hue: l.hue, px: t === "l" ? 40 : 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto min-w-0", children: [
      /* @__PURE__ */ e.jsx(x, { className: "opacity-70", children: X(s) }),
      /* @__PURE__ */ e.jsx("p", { className: c("font-semibold leading-tight tracking-[-0.02em]", t === "l" ? "text-[26px]" : "text-[17px]", t === "s" ? "line-clamp-2" : "truncate"), style: l.idle ? void 0 : { color: l.hue }, children: l.idle ? "Up to date" : l.value }),
      t !== "s" ? /* @__PURE__ */ e.jsx(u, { children: [a.installed ? `Version ${a.installed}` : null, a.lastUpdate ? `updated ${qs(a.lastUpdate)}` : null, a.auto !== null ? a.auto ? "automatic" : "manual" : null].filter(Boolean).join(" · ") }) : null
    ] })
  ] }) });
}
const pa = [
  { id: "available", name: "Ready" },
  { id: "downloading", name: "Download" },
  { id: "queued", name: "Waiting" },
  { id: "installing", name: "Install" }
];
function Yl({ v: s, size: t, now: n }) {
  const a = s.condition.software;
  if (!a) return /* @__PURE__ */ e.jsx(Ht, { v: s });
  if (t === "xs" || a.stage === "idle") return t === "xs" ? /* @__PURE__ */ e.jsx(Et, { v: s, s: a, now: n }) : /* @__PURE__ */ e.jsx(Za, { v: s, size: t, act: () => {
  }, now: n });
  const l = As(s, a, n), r = a.stage === "failed" ? 3 : pa.findIndex((i) => i.id === a.stage);
  return /* @__PURE__ */ e.jsx(d, { label: X(s), className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs(x, { children: [
      X(s),
      " update"
    ] }),
    /* @__PURE__ */ e.jsx(u, { className: c(t === "s" && "line-clamp-2 whitespace-normal"), children: /* @__PURE__ */ e.jsx("span", { style: { color: l.hue }, children: l.value }) }),
    /* @__PURE__ */ e.jsx("ol", { className: "mt-auto flex items-center gap-1", children: pa.map((i, o) => /* @__PURE__ */ e.jsxs("li", { className: "flex min-w-0 flex-1 flex-col gap-1", children: [
      /* @__PURE__ */ e.jsx("span", { className: "h-1.5 rounded-full", style: { background: o < r ? `color-mix(in srgb, ${l.hue} 45%, transparent)` : o === r ? l.hue : "color-mix(in srgb, currentColor 10%, transparent)", boxShadow: o === r ? `0 0 8px -1px ${l.hue}` : void 0 } }),
      t !== "s" ? /* @__PURE__ */ e.jsx("span", { className: c("truncate text-[11px]", o === r ? "font-semibold" : "opacity-50"), style: o === r ? { color: l.hue } : void 0, children: a.stage === "failed" && o === r ? "Failed" : i.name }) : null
    ] }, i.id)) })
  ] }) });
}
function Zl({ v: s, size: t, now: n }) {
  const a = s.condition.software;
  if (!a) return /* @__PURE__ */ e.jsx(Ht, { v: s });
  if (t === "xs") return /* @__PURE__ */ e.jsx(Et, { v: s, s: a, now: n });
  const l = As(s, a, n);
  return /* @__PURE__ */ e.jsx(d, { label: X(s), className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: X(s) }),
      a.installed && t !== "s" ? /* @__PURE__ */ e.jsx("span", { className: "shrink-0 text-[12px] tabular-nums opacity-60", children: a.installed }) : null
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: c("font-semibold leading-tight tracking-[-0.02em]", t === "l" ? "text-[24px]" : "text-[16px]", t === "s" && "line-clamp-2"), style: l.idle ? void 0 : { color: l.hue }, children: l.idle ? "Up to date" : l.value }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "relative h-8", children: [
        /* @__PURE__ */ e.jsx("span", { className: "absolute inset-x-1.5 top-1/2 h-0.5 -translate-y-1/2 rounded-full", style: { background: a.nextWindow ? `linear-gradient(90deg, color-mix(in srgb, currentColor 25%, transparent), ${l.hue})` : "color-mix(in srgb, currentColor 18%, transparent)" } }),
        /* @__PURE__ */ e.jsx("span", { className: "absolute left-0 top-1/2 size-3.5 -translate-y-1/2 rounded-full border-[3px] border-[var(--surface)]", style: { background: "color-mix(in srgb, currentColor 50%, transparent)" } }),
        /* @__PURE__ */ e.jsx("span", { className: "absolute right-0 top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2", style: { borderColor: l.idle ? "color-mix(in srgb, currentColor 35%, transparent)" : l.hue, background: a.nextWindow ? l.hue : "var(--surface)" } })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex justify-between text-[12px] tabular-nums", children: [
        /* @__PURE__ */ e.jsx("span", { className: "opacity-70", children: a.lastUpdate ? t === "s" ? qs(a.lastUpdate) : `Updated ${qs(a.lastUpdate)}` : t === "s" ? "" : "Last update —" }),
        /* @__PURE__ */ e.jsx("span", { className: "text-right", style: a.nextWindow ? { color: l.hue } : { opacity: 0.6 }, children: a.nextWindow ? t === "s" ? na(a.nextWindow, n) : `Next ${na(a.nextWindow, n)}` : l.idle ? "Nothing waiting" : "Not scheduled" })
      ] })
    ] })
  ] }) });
}
const Ga = (s) => /* @__PURE__ */ e.jsx(d, { label: "Warnings", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full", s === "xs" ? "items-center gap-2.5 px-3" : "flex-col p-3.5"), children: [
  /* @__PURE__ */ e.jsx(v, { icon: V, hue: K, px: 32 }),
  /* @__PURE__ */ e.jsxs("div", { className: c("min-w-0", s !== "xs" && "mt-auto"), children: [
    /* @__PURE__ */ e.jsx(x, { children: "No warnings" }),
    /* @__PURE__ */ e.jsx(u, { className: c(s === "xs" && "text-[12px]"), children: "Nothing from the car" })
  ] })
] }) });
function Ka({ v: s, size: t }) {
  const n = s.condition.warnings;
  if (!n.length) return Ga(t);
  if (t === "xs")
    return /* @__PURE__ */ e.jsx(d, { label: "Warnings", className: "pro-surface", style: O(M), children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
      /* @__PURE__ */ e.jsx(v, { icon: I, hue: M, px: 32 }),
      /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold", style: { color: M }, children: n[0] }),
        /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: n.length > 1 ? `+${n.length - 1} more` : "Warning" })
      ] })
    ] }) });
  const a = t === "s" ? n.slice(0, 3) : t === "w" ? n.slice(0, 4) : n;
  return /* @__PURE__ */ e.jsx(d, { label: "Warnings", className: "pro-surface", style: O(M), children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(x, { children: "Warnings" }),
    /* @__PURE__ */ e.jsx("ul", { className: c("mt-auto grid gap-x-4 gap-y-1", t === "w" && "grid-cols-2"), children: a.map((l) => /* @__PURE__ */ e.jsxs("li", { className: "flex min-w-0 items-center gap-1.5 text-[13px] font-medium", children: [
      /* @__PURE__ */ e.jsx(N, { icon: I, size: 14, style: { color: M }, className: "shrink-0" }),
      /* @__PURE__ */ e.jsx("span", { className: "truncate", children: l })
    ] }, l)) }),
    a.length < n.length ? /* @__PURE__ */ e.jsxs("p", { className: "mt-1 text-[12px] opacity-60", children: [
      "+",
      n.length - a.length,
      " more"
    ] }) : null
  ] }) });
}
function Gl({ v: s, size: t }) {
  const n = s.condition.warnings;
  return n.length ? t === "xs" ? /* @__PURE__ */ e.jsx(Ka, { v: s, size: "xs", act: () => {
  }, now: 0 }) : /* @__PURE__ */ e.jsx(d, { label: "Warnings", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", t === "l" ? "p-5" : t === "s" ? "p-3.5" : "p-4"), children: [
    /* @__PURE__ */ e.jsx(x, { children: "Warnings" }),
    /* @__PURE__ */ e.jsx("p", { className: c("mt-auto font-semibold leading-none tracking-[-0.03em] tabular-nums", t === "l" ? "text-[72px]" : "text-[44px]"), style: { color: M }, children: n.length }),
    /* @__PURE__ */ e.jsx(u, { className: "mt-1", children: n[0] })
  ] }) }) : Ga(t);
}
function Kl({ v: s, size: t }) {
  const n = s.condition.warnings;
  return n.length ? /* @__PURE__ */ e.jsx(d, { label: "Warnings", className: "text-[hsl(30_70%_14%)]", style: { background: `linear-gradient(150deg, color-mix(in srgb, ${M} 80%, white), ${M})` }, children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full", t === "xs" ? "items-center gap-2 px-3" : "flex-col p-4"), children: [
    /* @__PURE__ */ e.jsx("span", { className: "grid size-9 shrink-0 place-items-center rounded-full bg-white/35", children: /* @__PURE__ */ e.jsx(N, { icon: I, size: 18 }) }),
    /* @__PURE__ */ e.jsxs("div", { className: c("min-w-0", t === "xs" ? "flex-1" : "mt-auto"), children: [
      /* @__PURE__ */ e.jsx("p", { className: c("truncate font-semibold tracking-[-0.02em]", t === "l" ? "text-[28px]" : t === "xs" ? "text-[15px]" : "text-[19px]"), children: n.length === 1 ? n[0] : `${n.length} warnings` }),
      t !== "xs" && n.length > 1 ? /* @__PURE__ */ e.jsx("p", { className: "truncate text-[13px] opacity-80", children: n.join(" · ") }) : null
    ] })
  ] }) }) : /* @__PURE__ */ e.jsx(d, { label: "Warnings", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full items-center gap-1.5", t === "xs" ? "px-3" : "items-end p-3.5"), children: [
    /* @__PURE__ */ e.jsx(N, { icon: V, size: 16, style: { color: K } }),
    /* @__PURE__ */ e.jsx("span", { className: "text-[13px] opacity-70", children: "No warnings" })
  ] }) });
}
const _ = "var(--accent)", Ne = "color-mix(in srgb, currentColor 14%, transparent)", Q = (s) => s === "l" ? "p-5" : s === "s" ? "p-3.5" : "p-4", k = (s) => Math.round(s).toLocaleString();
function Rs({ title: s, icon: t, text: n }) {
  return /* @__PURE__ */ e.jsx(d, { label: s, className: "pro-surface opacity-70", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col p-3.5", children: [
    /* @__PURE__ */ e.jsx(v, { icon: t, on: !1 }),
    /* @__PURE__ */ e.jsx(x, { className: "mt-auto", children: s }),
    /* @__PURE__ */ e.jsx(u, { children: n })
  ] }) });
}
function J({ title: s, icon: t, hue: n = _, value: a, label: l }) {
  return /* @__PURE__ */ e.jsx(d, { label: s, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: "flex h-full items-center gap-2.5 px-3", children: [
    /* @__PURE__ */ e.jsx(v, { icon: t, hue: n, px: 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[15px] font-semibold tabular-nums", children: a }),
      /* @__PURE__ */ e.jsx(u, { className: "text-[12px]", children: l })
    ] })
  ] }) });
}
function Ft({ values: s, colors: t, labels: n, className: a, max: l }) {
  const r = l ?? Math.max(1, ...s);
  return /* @__PURE__ */ e.jsxs("div", { className: c("flex min-h-0 flex-col", a), children: [
    /* @__PURE__ */ e.jsx("div", { className: "flex min-h-0 flex-1 items-end gap-[3px]", children: s.map((i, o) => /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 rounded-[3px]", style: { height: `${Math.max(4, i / r * 100)}%`, background: t[o] ?? Ne } }, o)) }),
    n ? /* @__PURE__ */ e.jsx("div", { className: "mt-1 flex gap-[3px] text-[10px] leading-none opacity-50", children: n.map((i, o) => /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 truncate text-center", children: i }, o)) }) : null
  ] });
}
function Xs(s, t, n, a, l, r = s.length) {
  const i = l - a || 1;
  return s.map((o, h) => o === null ? null : `${h / Math.max(1, r - 1) * t},${n - (o - a) / i * n}`).filter(Boolean).map((o, h) => `${h ? "L" : "M"}${o}`).join(" ");
}
const ss = (s) => new Date(s).toLocaleDateString(void 0, { month: "narrow" }), de = "Distance", _t = /* @__PURE__ */ e.jsx(Rs, { title: de, icon: ot, text: "No history yet" }), fa = (s) => Math.abs(s) < 0.02 ? "Same as last year" : `${ce(s)} on last year`, Ps = (s) => {
  var t;
  return (t = s.history) != null && t.months.length ? s.history : null;
};
function Qa({ v: s, now: t }) {
  const n = it(Ps(s), t);
  return /* @__PURE__ */ e.jsx(J, { title: de, icon: ot, value: `${k(n.sofar)} ${s.unit}`, label: `${S(t)} so far${n.vsLast !== null ? ` · ${ce(n.vsLast)}` : ""}` });
}
function Ql({ v: s, size: t, now: n }) {
  const a = Ps(s);
  if (!a) return _t;
  if (t === "xs") return /* @__PURE__ */ e.jsx(Qa, { v: s, now: n });
  const l = it(a, n), r = La(a, n), i = a.months.slice(t === "s" ? -6 : -12), o = i.map((m, p) => p === i.length - 1 ? Math.max(m.distance, l.heading) : m.distance), h = i.map((m, p) => p === i.length - 1 ? `linear-gradient(to top, ${_} ${Math.round(l.sofar / Math.max(1, l.heading) * 100)}%, color-mix(in srgb, ${_} 30%, transparent) 0)` : null);
  return /* @__PURE__ */ e.jsx(d, { label: de, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: de }),
      t !== "s" ? /* @__PURE__ */ e.jsx("span", { className: "text-[12px] tabular-nums opacity-60", children: l.vsLast !== null ? `${ce(l.vsLast)} on ${S(l.last.start)}` : "" }) : null
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: c("flex min-h-0 flex-1 gap-4", t === "w" ? "items-end" : "flex-col"), children: [
      /* @__PURE__ */ e.jsxs("div", { className: c("min-w-0 shrink-0", t === "w" ? "w-[42%]" : "mt-1"), children: [
        /* @__PURE__ */ e.jsx(L, { n: k(l.sofar), unit: s.unit, className: t === "l" ? "text-[40px]" : "text-[28px]" }),
        /* @__PURE__ */ e.jsx(u, { className: "truncate", children: t === "s" ? `${S(n)} so far` : t === "w" ? `${S(n)} so far · ≈ ${k(l.heading)}` : `${S(n, !0)} so far · heading for ${k(l.heading)}` })
      ] }),
      /* @__PURE__ */ e.jsx(Ft, { values: o, colors: h, labels: t === "s" ? void 0 : i.map((m) => ss(m.start)), className: c("min-w-0 flex-1", t === "w" ? "h-full" : "min-h-[36px]") })
    ] }),
    t === "l" ? /* @__PURE__ */ e.jsxs("div", { className: "mt-3 grid grid-cols-3 gap-2 text-[12px]", children: [
      /* @__PURE__ */ e.jsxs("p", { children: [
        /* @__PURE__ */ e.jsx("span", { className: "block opacity-60", children: "This year" }),
        /* @__PURE__ */ e.jsxs("span", { className: "font-semibold tabular-nums", children: [
          k(r.ytd),
          " ",
          s.unit
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("p", { children: [
        /* @__PURE__ */ e.jsx("span", { className: "block opacity-60", children: "A day" }),
        /* @__PURE__ */ e.jsxs("span", { className: "font-semibold tabular-nums", children: [
          k(r.perDay),
          " ",
          s.unit
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("p", { children: [
        /* @__PURE__ */ e.jsx("span", { className: "block opacity-60", children: "Best month" }),
        /* @__PURE__ */ e.jsx("span", { className: "font-semibold tabular-nums", children: r.best ? `${S(r.best.start)} ${new Date(r.best.start).getFullYear() % 100}` : "—" })
      ] })
    ] }) : null
  ] }) });
}
function ql({ v: s, size: t, now: n }) {
  const a = Ps(s);
  if (!a) return _t;
  if (t === "xs") return /* @__PURE__ */ e.jsx(Qa, { v: s, now: n });
  const l = it(a, n), r = [
    { name: `${S(n)} (heading)`, km: l.heading, hue: _ },
    l.last ? { name: S(l.last.start), km: l.last.distance, hue: null } : null,
    l.lastYear ? { name: `${S(l.lastYear.start)} ${new Date(l.lastYear.start).getFullYear()}`, km: l.lastYear.distance, hue: null } : null
  ].filter((h) => !!h), i = Math.max(1, ...r.map((h) => h.km)), o = l.vsLast === null ? "First month" : Math.abs(l.vsLast) < 0.05 ? "About the same" : l.vsLast > 0 ? `${ce(l.vsLast)} more` : `${ce(l.vsLast)} less`;
  return /* @__PURE__ */ e.jsx(d, { label: de, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsx(x, { children: de }),
    t === "l" ? /* @__PURE__ */ e.jsx(u, { children: l.last ? `${S(n)} against ${S(l.last.start)}` : S(n, !0) }) : null,
    /* @__PURE__ */ e.jsxs("div", { className: c("mt-auto flex gap-4", t === "w" ? "items-end" : "flex-col gap-3"), children: [
      /* @__PURE__ */ e.jsxs("div", { className: c("min-w-0 shrink-0", t === "w" && "w-[44%]"), children: [
        /* @__PURE__ */ e.jsx("p", { className: c("font-semibold leading-none tracking-[-0.03em] tabular-nums", t === "l" ? "text-[36px]" : t === "s" ? "text-[28px]" : "text-[22px]", t === "w" && "line-clamp-2"), style: { color: _ }, children: t === "s" ? l.vsLast === null || Math.abs(l.vsLast) < 0.05 ? "Same" : ce(l.vsLast) : o }),
        t === "s" && l.last ? /* @__PURE__ */ e.jsx("p", { className: "mt-1 text-[12px] opacity-60", children: `against ${S(l.last.start)}` }) : null,
        /* @__PURE__ */ e.jsx("p", { className: "mt-1 text-[12px] tabular-nums opacity-60", children: `${k(l.sofar)} ${s.unit} so far` })
      ] }),
      t !== "s" ? /* @__PURE__ */ e.jsx("ul", { className: "flex min-w-0 flex-1 flex-col gap-1.5", children: r.map((h) => /* @__PURE__ */ e.jsxs("li", { className: "text-[12px]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex justify-between gap-2", children: [
          /* @__PURE__ */ e.jsx("span", { className: "truncate opacity-70", children: h.name }),
          /* @__PURE__ */ e.jsx("span", { className: "font-semibold tabular-nums", children: k(h.km) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "mt-0.5 h-1.5 rounded-full", style: { width: `${h.km / i * 100}%`, background: h.hue ?? Ne } })
      ] }, h.name)) }) : null
    ] }),
    t === "l" && l.vsLastYear !== null ? /* @__PURE__ */ e.jsx(u, { className: "mt-3", children: `${ce(l.vsLastYear)} on ${S(n)} last year` }) : null
  ] }) });
}
function Xl({ v: s, size: t, now: n }) {
  const a = Ps(s);
  if (!a) return _t;
  const l = La(a, n);
  if (t === "xs") return /* @__PURE__ */ e.jsx(J, { title: de, icon: ot, value: `${k(l.ytd)} ${s.unit}`, label: `This year${l.vs !== null ? ` · ${ce(l.vs)}` : ""}` });
  const r = Math.max(1, l.thisYear.at(-1) ?? 0, l.lastYear.at(-1) ?? 0), i = 100, o = 40;
  return /* @__PURE__ */ e.jsx(d, { label: de, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "This year" }),
      t !== "s" && l.vs !== null ? /* @__PURE__ */ e.jsx("span", { className: "text-[12px] tabular-nums opacity-60", children: fa(l.vs) }) : null
    ] }),
    /* @__PURE__ */ e.jsx(L, { n: k(l.ytd), unit: s.unit, className: c("mt-1", t === "l" ? "text-[40px]" : "text-[28px]") }),
    t === "s" ? /* @__PURE__ */ e.jsx(u, { children: l.vs !== null ? fa(l.vs) : `${k(l.perDay)} ${s.unit} a day` }) : null,
    /* @__PURE__ */ e.jsxs("svg", { viewBox: `0 0 ${i} ${o}`, preserveAspectRatio: "none", className: "mt-auto h-[38%] min-h-[28px] w-full overflow-visible", "aria-hidden": !0, children: [
      /* @__PURE__ */ e.jsx("path", { d: Xs([0, ...l.lastYear], i, o, 0, r, 13), fill: "none", stroke: "color-mix(in srgb, currentColor 35%, transparent)", strokeWidth: 2, vectorEffect: "non-scaling-stroke", strokeDasharray: "3 3" }),
      /* @__PURE__ */ e.jsx("path", { d: Xs([0, ...l.thisYear], i, o, 0, r, 13), fill: "none", stroke: _, strokeWidth: 2.5, strokeLinecap: "round", vectorEffect: "non-scaling-stroke" })
    ] }),
    t !== "s" ? /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex justify-between text-[11px] tabular-nums opacity-60", children: [
      /* @__PURE__ */ e.jsx("span", { children: "Jan" }),
      /* @__PURE__ */ e.jsx("span", { children: t === "l" ? `${k(l.perDay)} ${s.unit} a day · last year dashed` : "last year dashed" }),
      /* @__PURE__ */ e.jsx("span", { children: "Dec" })
    ] }) : null
  ] }) });
}
const be = "Efficiency", Js = (s) => `kWh/100 ${s.unit}`, Ut = (s) => {
  var t;
  return (((t = s.history) == null ? void 0 : t.months) ?? []).filter((n) => n.per100 !== null).slice(-12);
}, zs = (s) => s.reduce((t, n) => t + n, 0) / Math.max(1, s.length), ue = (s) => s.toFixed(1);
function ws({ v: s, text: t }) {
  var n;
  return /* @__PURE__ */ e.jsx(Rs, { title: be, icon: ze, text: t ?? ((n = s.history) != null && n.months.length ? "Not recorded yet" : "No history yet") });
}
function Jl({ v: s, size: t }) {
  const n = Ut(s);
  if (!n.length) return /* @__PURE__ */ e.jsx(ws, { v: s });
  const a = n.map((f) => f.per100), l = a.at(-1), r = zs(a);
  if (t === "xs") return /* @__PURE__ */ e.jsx(J, { title: be, icon: ze, value: `${ue(l)} kWh`, label: `per 100 ${s.unit} · year ${ue(r)}` });
  const i = Math.min(...a) - 1, o = Math.max(...a) + 1, h = 100, m = 40, p = m - (r - i) / (o - i) * m;
  return /* @__PURE__ */ e.jsx(d, { label: be, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: be }),
      t !== "s" ? /* @__PURE__ */ e.jsx("span", { className: "text-[12px] tabular-nums opacity-60", children: `12-month average ${ue(r)}` }) : null
    ] }),
    /* @__PURE__ */ e.jsx(L, { n: ue(l), unit: Js(s), className: c("mt-1", t === "l" ? "text-[40px]" : "text-[28px]") }),
    /* @__PURE__ */ e.jsx(u, { children: l > r * 1.05 ? `${S(n.at(-1).start)}: above average` : l < r * 0.95 ? `${S(n.at(-1).start)}: better than average` : `${S(n.at(-1).start)}: about average` }),
    /* @__PURE__ */ e.jsxs("svg", { viewBox: `0 0 ${h} ${m}`, preserveAspectRatio: "none", className: "mt-auto h-[38%] min-h-[28px] w-full overflow-visible", "aria-hidden": !0, children: [
      /* @__PURE__ */ e.jsx("line", { x1: 0, x2: h, y1: p, y2: p, stroke: Ne, strokeWidth: 1.5, strokeDasharray: "3 3", vectorEffect: "non-scaling-stroke" }),
      /* @__PURE__ */ e.jsx("path", { d: Xs(a, h, m, i, o), fill: "none", stroke: _, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" })
    ] }),
    t !== "s" ? /* @__PURE__ */ e.jsx("div", { className: "mt-1 flex justify-between text-[11px] opacity-50", children: n.map((f, y) => /* @__PURE__ */ e.jsx("span", { className: c(t === "w" && y % 2 && "invisible"), children: ss(f.start) }, f.start)) }) : null
  ] }) });
}
const zl = (s) => s === null ? Ne : `color-mix(in oklab, ${g.cool} ${Math.round(Math.max(0, Math.min(1, 1 - s / 20)) * 100)}%, ${g.heat})`;
function er({ v: s, size: t }) {
  const n = Ut(s);
  if (!n.length) return /* @__PURE__ */ e.jsx(ws, { v: s });
  const a = n.filter((o) => (o.outside ?? 99) < 8).map((o) => o.per100), l = n.filter((o) => (o.outside ?? -99) >= 14).map((o) => o.per100), r = a.length && l.length ? zs(a) / zs(l) - 1 : null, i = n.at(-1);
  return t === "xs" ? /* @__PURE__ */ e.jsx(J, { title: be, icon: ze, value: `${ue(i.per100)} kWh`, label: `per 100 ${s.unit}${i.outside !== null ? ` · ${i.outside}° out` : ""}` }) : /* @__PURE__ */ e.jsx(d, { label: be, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsx(x, { children: be }),
    /* @__PURE__ */ e.jsx("p", { className: c("mt-1 font-semibold leading-tight tracking-[-0.02em]", t === "l" ? "text-[26px]" : "text-[18px]"), children: r !== null ? `Winter uses ${Math.round(r * 100)}% more` : `${ue(i.per100)} ${Js(s)}` }),
    t !== "s" ? /* @__PURE__ */ e.jsx(u, { children: `${ue(i.per100)} ${Js(s)} in ${S(i.start)}${i.outside !== null ? `, ${i.outside}° outside` : ""}` }) : null,
    /* @__PURE__ */ e.jsx(Ft, { values: n.map((o) => o.per100), colors: n.map((o) => zl(o.outside)), labels: t === "s" ? void 0 : n.map((o) => ss(o.start)), className: "mt-auto h-[42%] min-h-[30px]" }),
    t === "l" ? /* @__PURE__ */ e.jsxs("div", { className: "mt-2 flex items-center gap-2 text-[11px] opacity-60", children: [
      /* @__PURE__ */ e.jsx("span", { children: "Cold" }),
      /* @__PURE__ */ e.jsx("span", { className: "h-1.5 flex-1 rounded-full", style: { background: `linear-gradient(90deg, ${g.cool}, ${g.heat})` } }),
      /* @__PURE__ */ e.jsx("span", { children: "Warm" })
    ] }) : null
  ] }) });
}
const me = (s, t, n = 0) => new Intl.NumberFormat(void 0, { style: "currency", currency: t.currency, maximumFractionDigits: n, minimumFractionDigits: n }).format(s);
function sr({ v: s, size: t }) {
  var o;
  const n = Ut(s), a = ((o = s.history) == null ? void 0 : o.price) ?? null;
  if (!n.length) return /* @__PURE__ */ e.jsx(ws, { v: s });
  if (!a) return /* @__PURE__ */ e.jsx(ws, { v: s, text: "Set a tariff on the Energy page" });
  const l = n.map((h) => wn(h, a)), r = l.at(-1), i = l.at(-2) ?? null;
  return t === "xs" ? /* @__PURE__ */ e.jsx(J, { title: "Energy cost", icon: ze, value: me(r.total, a), label: `${S(n.at(-1).start)} so far · ${me(r.per100, a, 2)}/100` }) : /* @__PURE__ */ e.jsx(d, { label: "Energy cost", className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "Energy cost" }),
      t !== "s" && i ? /* @__PURE__ */ e.jsx("span", { className: "text-[12px] tabular-nums opacity-60", children: `${S(n.at(-2).start)} ${me(i.total, a)}` }) : null
    ] }),
    /* @__PURE__ */ e.jsx(L, { n: me(r.total, a), className: c("mt-1", t === "l" ? "text-[40px]" : "text-[28px]") }),
    /* @__PURE__ */ e.jsx(u, { children: t === "s" ? `${me(r.per100, a, 2)} per 100 ${s.unit}` : `${S(n.at(-1).start)} so far · ${me(r.per100, a, 2)} per 100 ${s.unit}` }),
    /* @__PURE__ */ e.jsx(Ft, { values: l.map((h) => h.total), colors: l.map((h, m) => m === l.length - 1 ? _ : null), labels: t === "s" ? void 0 : n.map((h) => ss(h.start)), className: "mt-auto h-[38%] min-h-[28px]" }),
    t === "l" ? /* @__PURE__ */ e.jsx(u, { className: "mt-2", children: `At ${me(a.perKwh, a, 2)} a kWh, the home tariff. Charging away is not priced.` }) : null
  ] }) });
}
const Je = "Charging history", Is = (s) => {
  var t;
  return (((t = s.history) == null ? void 0 : t.months) ?? []).filter((n) => !!n.charges).slice(-12);
}, Vt = (s) => {
  var t;
  return /* @__PURE__ */ e.jsx(Rs, { title: Je, icon: Me, text: (t = s.history) != null && t.months.length ? "Not recorded yet" : "No history yet" });
};
function tr({ v: s, size: t }) {
  const n = Is(s);
  if (!n.length) return Vt(s);
  const a = n.at(-1);
  if (t === "xs") return /* @__PURE__ */ e.jsx(J, { title: Je, icon: Me, value: `${a.charges.sessions} charges`, label: `${S(a.start)} · ${k(a.charges.kwh)} kWh` });
  const l = t === "s" ? n.slice(-6) : n, r = Math.max(1, ...l.map((i) => i.charges.kwh));
  return /* @__PURE__ */ e.jsx(d, { label: Je, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: "Charging" }),
      t !== "s" ? /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-2 text-[11px] opacity-60", children: [
        /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1", children: [
          /* @__PURE__ */ e.jsx("span", { className: "size-2 rounded-full", style: { background: _ } }),
          "Home"
        ] }),
        /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1", children: [
          /* @__PURE__ */ e.jsx("span", { className: "size-2 rounded-full", style: { background: `color-mix(in srgb, ${_} 35%, transparent)` } }),
          "Away"
        ] })
      ] }) : null
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: c("flex min-h-0 flex-1", t === "w" ? "items-end gap-4" : "flex-col"), children: [
      /* @__PURE__ */ e.jsxs("div", { className: c("min-w-0 shrink-0", t === "w" ? "w-[40%]" : "mt-1"), children: [
        /* @__PURE__ */ e.jsx(L, { n: a.charges.sessions, unit: a.charges.sessions === 1 ? "charge" : "charges", className: t === "l" ? "text-[40px]" : "text-[28px]" }),
        /* @__PURE__ */ e.jsx(u, { className: c(t === "w" && "line-clamp-2 whitespace-normal"), children: `${k(a.charges.kwh)} kWh in ${S(a.start)}${t !== "s" ? `, ${Math.round(a.charges.home * 100)}% at home` : ""}` })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1 flex flex-col justify-end self-stretch", children: [
        /* @__PURE__ */ e.jsx("div", { className: c("flex items-end gap-[3px]", t === "w" ? "min-h-0 flex-1" : "mt-auto h-[64%] min-h-[30px]"), children: l.map((i) => /* @__PURE__ */ e.jsxs("span", { className: "flex h-full min-w-0 flex-1 flex-col justify-end", children: [
          /* @__PURE__ */ e.jsx("span", { className: "rounded-t-[3px]", style: { height: `${i.charges.kwh * (1 - i.charges.home) / r * 100}%`, background: `color-mix(in srgb, ${_} 35%, transparent)` } }),
          /* @__PURE__ */ e.jsx("span", { className: "rounded-b-[3px]", style: { height: `${Math.max(3, i.charges.kwh * i.charges.home / r * 100)}%`, background: _ } })
        ] }, i.start)) }),
        t !== "s" ? /* @__PURE__ */ e.jsx("div", { className: "mt-1 flex gap-[3px] text-[10px] leading-none opacity-50", children: l.map((i) => /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 text-center", children: ss(i.start) }, i.start)) }) : null
      ] })
    ] })
  ] }) });
}
function ga({ from: s, to: t, hue: n = _, thin: a }) {
  return /* @__PURE__ */ e.jsx("div", { className: c("relative rounded-full", a ? "h-1.5" : "h-3"), style: { background: Ne }, children: /* @__PURE__ */ e.jsx("span", { className: "absolute inset-y-0 rounded-full", style: { left: `${s}%`, width: `${Math.max(2, t - s)}%`, background: n } }) });
}
function ar({ v: s, size: t }) {
  const n = Is(s);
  if (!n.length) return Vt(s);
  const a = n.slice(-3), l = Math.round(a.reduce((o, h) => o + h.charges.from, 0) / a.length), r = Math.round(a.reduce((o, h) => o + h.charges.to, 0) / a.length), i = Math.round(a.reduce((o, h) => o + h.charges.sessions, 0) / a.length);
  return t === "xs" ? /* @__PURE__ */ e.jsx(J, { title: Je, icon: Me, value: `${l} → ${r}%`, label: `Usually · ${i} a month` }) : /* @__PURE__ */ e.jsx(d, { label: Je, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsx(x, { children: "Charging habit" }),
    /* @__PURE__ */ e.jsxs("p", { className: c("mt-1 font-semibold leading-none tracking-[-0.03em] tabular-nums", t === "l" ? "text-[36px]" : "text-[24px]"), children: [
      l,
      /* @__PURE__ */ e.jsx("span", { className: "mx-1 opacity-40", children: "→" }),
      r,
      /* @__PURE__ */ e.jsx("span", { className: "ml-0.5 text-[0.5em] font-medium opacity-60", children: "%" })
    ] }),
    /* @__PURE__ */ e.jsx(u, { children: t === "s" ? `${i} charges a month` : `Where it usually starts and stops · ${i} charges a month` }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      t === "l" ? /* @__PURE__ */ e.jsx("ul", { className: "mb-3 flex flex-col gap-1.5", children: n.slice(-6).map((o) => /* @__PURE__ */ e.jsxs("li", { className: "grid grid-cols-[2.5rem_1fr] items-center gap-2 text-[11px]", children: [
        /* @__PURE__ */ e.jsx("span", { className: "opacity-60", children: S(o.start) }),
        /* @__PURE__ */ e.jsx(ga, { from: o.charges.from, to: o.charges.to, thin: !0, hue: `color-mix(in srgb, ${_} 55%, transparent)` })
      ] }, o.start)) }) : null,
      /* @__PURE__ */ e.jsx(ga, { from: l, to: r }),
      t !== "s" ? /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex justify-between text-[11px] tabular-nums opacity-50", children: [
        /* @__PURE__ */ e.jsx("span", { children: "0" }),
        /* @__PURE__ */ e.jsx("span", { children: "50" }),
        /* @__PURE__ */ e.jsx("span", { children: "100%" })
      ] }) : null
    ] })
  ] }) });
}
function nr(s) {
  const t = Is(s).slice(-3), n = t.reduce((i, o) => i + o.charges.full, 0), a = Math.min(...t.map((i) => i.charges.from)), l = t.reduce((i, o) => i + o.charges.home, 0) / Math.max(1, t.length), r = n <= 3 && a >= 15;
  return { full: n, low: a, home: l, gentle: r, word: r ? "Kind to the battery" : n > 3 ? "Often to 100%" : "Runs low", advice: r ? "Mostly 20–90%, as makers advise" : n > 3 ? "Keep 100% for long trips" : "Charge before it drops under 15%" };
}
function lr({ v: s, size: t }) {
  if (!Is(s).length) return Vt(s);
  const n = nr(s), a = n.gentle ? K : M;
  if (t === "xs") return /* @__PURE__ */ e.jsx(J, { title: "Battery care", icon: Me, hue: a, value: n.gentle ? "Gentle" : n.word, label: `${n.full}× to 100% · 3 months` });
  const l = [
    { name: "To 100%", value: `${n.full}×`, note: "last 3 months" },
    { name: "Lowest", value: `${n.low}%`, note: "before a charge" },
    { name: "At home", value: `${Math.round(n.home * 100)}%`, note: "of the energy" }
  ];
  return /* @__PURE__ */ e.jsx(d, { label: "Battery care", className: "pro-surface", style: n.gentle ? void 0 : O(M), children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsx(v, { icon: Me, hue: a, px: t === "l" ? 40 : 32 }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto min-w-0", children: [
      /* @__PURE__ */ e.jsx(x, { className: "opacity-70", children: "Battery care" }),
      /* @__PURE__ */ e.jsx("p", { className: c("font-semibold leading-tight tracking-[-0.02em]", t === "l" ? "text-[26px]" : "text-[17px]", t === "s" ? "line-clamp-2" : "truncate"), style: { color: a }, children: n.word }),
      t !== "s" ? /* @__PURE__ */ e.jsx(u, { children: n.advice }) : null,
      t === "l" || t === "w" ? /* @__PURE__ */ e.jsx("div", { className: c("mt-3 grid grid-cols-3 gap-2 text-[12px]", t === "w" && "mt-2"), children: l.map((r) => /* @__PURE__ */ e.jsxs("p", { children: [
        /* @__PURE__ */ e.jsx("span", { className: "block opacity-60", children: r.name }),
        /* @__PURE__ */ e.jsx("span", { className: "font-semibold tabular-nums", children: r.value }),
        t === "l" ? /* @__PURE__ */ e.jsx("span", { className: "block text-[11px] opacity-50", children: r.note }) : null
      ] }, r.name)) }) : null
    ] })
  ] }) });
}
const se = "Allowance", Yt = /* @__PURE__ */ e.jsx(Rs, { title: se, icon: we, text: "Set a yearly allowance" }), $e = (s) => new Date(s).toLocaleDateString(void 0, { month: "short", year: "numeric" });
function Zt(s, t) {
  const n = s.history ? Nn(s.history, s.odometer, t) : null;
  if (!n) return null;
  const a = Math.abs(n.ahead) < n.total * 0.02, l = a ? "On pace" : n.ahead > 0 ? `${k(n.ahead)} ${s.unit} over pace` : `${k(-n.ahead)} ${s.unit} under`;
  return { ...n, on: a, word: l, hue: n.ahead > n.total * 0.02 ? M : K };
}
function rr({ v: s, size: t, now: n }) {
  const a = Zt(s, n);
  return a ? t === "xs" ? /* @__PURE__ */ e.jsx(J, { title: se, icon: we, hue: a.hue, value: a.word, label: `${k(a.used)} of ${k(a.total)} ${s.unit}` }) : /* @__PURE__ */ e.jsx(d, { label: se, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsx(x, { children: se }),
    /* @__PURE__ */ e.jsx("p", { className: c("mt-1 font-semibold leading-tight tracking-[-0.02em]", t === "l" ? "text-[28px]" : "text-[18px]", t === "s" && "line-clamp-2"), style: { color: a.hue }, children: a.word }),
    t !== "s" ? /* @__PURE__ */ e.jsx(u, { children: `${k(a.used)} of ${k(a.total)} ${s.unit} · ends ${$e(a.end)}` }) : null,
    /* @__PURE__ */ e.jsxs("div", { className: "mt-auto", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "relative h-3 rounded-full", style: { background: Ne }, children: [
        /* @__PURE__ */ e.jsx("span", { className: "absolute inset-y-0 left-0 rounded-full", style: { width: `${Math.min(100, a.used / a.total * 100)}%`, background: a.on || a.ahead < 0 ? _ : a.hue } }),
        /* @__PURE__ */ e.jsx("span", { className: "absolute -inset-y-1 w-0.5 rounded-full bg-[var(--foreground)]", style: { left: `${a.elapsed * 100}%` }, "aria-hidden": !0 })
      ] }),
      t !== "s" ? /* @__PURE__ */ e.jsxs("div", { className: "mt-1.5 flex justify-between text-[11px] tabular-nums opacity-60", children: [
        /* @__PURE__ */ e.jsx("span", { children: `Today’s mark ${k(a.allowedNow)}` }),
        /* @__PURE__ */ e.jsx("span", { children: k(a.total) })
      ] }) : /* @__PURE__ */ e.jsx("p", { className: "mt-1 text-[11px] tabular-nums opacity-60", children: `${k(a.used)} / ${k(a.total)}` }),
      t === "l" && a.over !== null ? /* @__PURE__ */ e.jsx(u, { className: "mt-2", children: a.over > 0 ? `At this pace, ${k(a.over)} ${s.unit} over at the end` : `At this pace, ${k(-a.over)} ${s.unit} to spare at the end` }) : null
    ] })
  ] }) }) : Yt;
}
function ir({ v: s, size: t, now: n }) {
  const a = Zt(s, n);
  if (!a) return Yt;
  if (t === "xs") return /* @__PURE__ */ e.jsx(J, { title: se, icon: we, hue: a.hue, value: a.projected !== null ? `≈ ${k(a.projected)} ${s.unit}` : a.word, label: `at the end · of ${k(a.total)}` });
  const l = s.history.allowance, r = 100, i = 40, o = Math.max(a.total, a.projected ?? 0) * 1.05, h = (w) => (w - l.since) / (a.end - l.since) * r, m = (w) => i - w / o * i;
  let p = 0;
  const f = s.history.months.filter((w) => new Date(w.start).getFullYear() * 12 + new Date(w.start).getMonth() >= new Date(l.since).getFullYear() * 12 + new Date(l.since).getMonth()).map((w) => {
    p += w.distance;
    const T = new Date(new Date(w.start).getFullYear(), new Date(w.start).getMonth() + 1, 1).getTime();
    return `${h(Math.min(T, n))},${m(p)}`;
  }), y = `M0,${i} L${f.join(" L")} L${h(n)},${m(a.used)}`;
  return /* @__PURE__ */ e.jsx(d, { label: se, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline justify-between gap-2", children: [
      /* @__PURE__ */ e.jsx(x, { children: se }),
      t !== "s" ? /* @__PURE__ */ e.jsx("span", { className: "text-[12px] tabular-nums opacity-60", children: `${k(l.perYear)} ${s.unit} a year` }) : null
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: c("mt-1 font-semibold leading-tight tracking-[-0.02em] tabular-nums", t === "l" ? "text-[28px]" : "text-[18px]"), style: { color: a.hue }, children: a.over === null ? a.word : a.over > 0 ? `≈ ${k(a.over)} over` : `≈ ${k(-a.over)} to spare` }),
    t !== "w" ? /* @__PURE__ */ e.jsx(u, { children: t === "s" ? `at the end, ${$e(a.end)}` : `At this pace, at the end in ${$e(a.end)}` }) : null,
    /* @__PURE__ */ e.jsxs("svg", { viewBox: `0 0 ${r} ${i}`, preserveAspectRatio: "none", className: "mt-auto h-[42%] min-h-[30px] w-full overflow-visible", "aria-hidden": !0, children: [
      /* @__PURE__ */ e.jsx("line", { x1: 0, y1: i, x2: r, y2: m(a.total), stroke: Ne, strokeWidth: 2, vectorEffect: "non-scaling-stroke" }),
      a.projected !== null ? /* @__PURE__ */ e.jsx("line", { x1: h(n), y1: m(a.used), x2: r, y2: m(a.projected), stroke: a.hue, strokeWidth: 2, strokeDasharray: "3 3", vectorEffect: "non-scaling-stroke" }) : null,
      /* @__PURE__ */ e.jsx("path", { d: y, fill: "none", stroke: _, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", vectorEffect: "non-scaling-stroke" })
    ] }),
    t !== "s" ? /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex justify-between text-[11px] tabular-nums opacity-60", children: [
      /* @__PURE__ */ e.jsx("span", { children: $e(l.since) }),
      /* @__PURE__ */ e.jsx("span", { children: t === "l" ? "allowance · driven · at this pace" : "today" }),
      /* @__PURE__ */ e.jsx("span", { children: $e(a.end) })
    ] }) : null
  ] }) });
}
function or({ v: s, size: t, now: n }) {
  const a = Zt(s, n);
  if (!a) return Yt;
  const l = a.used / Math.max(1, (n - s.history.allowance.since) / 864e5), r = a.perDayLeft < l * 0.95, i = r ? M : K;
  return t === "xs" ? /* @__PURE__ */ e.jsx(J, { title: se, icon: we, hue: i, value: `${k(a.perDayLeft)} ${s.unit} a day`, label: `left · you drive ${k(l)}` }) : /* @__PURE__ */ e.jsx(d, { label: se, className: "pro-surface", children: /* @__PURE__ */ e.jsxs("div", { className: c("flex h-full flex-col", Q(t)), children: [
    /* @__PURE__ */ e.jsx(x, { children: se }),
    /* @__PURE__ */ e.jsx(u, { children: t === "s" ? "Left a day" : `Left a day, to stay within ${k(a.total)} ${s.unit}` }),
    /* @__PURE__ */ e.jsx(L, { n: k(a.perDayLeft), unit: `${s.unit} a day`, className: c("mt-auto", t === "l" ? "text-[48px]" : "text-[30px]"), style: { color: i } }),
    /* @__PURE__ */ e.jsx(u, { className: "mt-1", children: r ? `You drive ${k(l)} a day` : `More than the ${k(l)} you drive` }),
    t === "l" ? /* @__PURE__ */ e.jsxs("div", { className: "mt-3 grid grid-cols-3 gap-2 text-[12px]", children: [
      /* @__PURE__ */ e.jsxs("p", { children: [
        /* @__PURE__ */ e.jsx("span", { className: "block opacity-60", children: "Left" }),
        /* @__PURE__ */ e.jsx("span", { className: "font-semibold tabular-nums", children: `${k(Math.max(0, a.total - a.used))} ${s.unit}` })
      ] }),
      /* @__PURE__ */ e.jsxs("p", { children: [
        /* @__PURE__ */ e.jsx("span", { className: "block opacity-60", children: "A month" }),
        /* @__PURE__ */ e.jsx("span", { className: "font-semibold tabular-nums", children: `${k(a.perDayLeft * 30.4)} ${s.unit}` })
      ] }),
      /* @__PURE__ */ e.jsxs("p", { children: [
        /* @__PURE__ */ e.jsx("span", { className: "block opacity-60", children: "Ends" }),
        /* @__PURE__ */ e.jsx("span", { className: "font-semibold tabular-nums", children: $e(a.end) })
      ] })
    ] }) : null
  ] }) });
}
const hs = ["xs", "s", "w", "l"], cr = [
  {
    id: "distance",
    chosen: "A",
    title: "Distance",
    batch: 7,
    reads: "the odometer by month (HA long-term statistics)",
    job: "How far it goes, month by month, and whether this month is a big one.",
    sizes: hs,
    recommended: "A",
    why: "Bars is the odometer per month you asked for, read at a glance, with this month lit and where it is heading. Compare answers “more or less than usual?” in words; Year is for the long view.",
    concepts: [
      {
        id: "A",
        name: "Bars",
        Component: Ql,
        idea: "The last twelve months as bars (six on Small), this month lit: solid for what is driven so far, a faint cap for where it is heading. Large adds the year so far, the daily average and the best month.",
        interaction: "Read only (the section’s Month | Year | All switch comes with the page).",
        strengths: ["The odometer per month, as asked", "This month in context", "Same bars as the Energy page"],
        tradeoffs: ["Months only, no days", "A partial month needs the cap to read right"]
      },
      {
        id: "B",
        name: "Compare",
        Component: ql,
        idea: "“12% more” in big type: this month (where it is heading) against last month, and the same month last year as bars under it.",
        interaction: "Read only.",
        strengths: ["Answers “a lot this month?” in words", "Fair to a month half gone"],
        tradeoffs: ["No long trend", "Needs a full year for the last row"]
      },
      {
        id: "C",
        name: "Year",
        Component: Xl,
        idea: "This year’s running total as a line over last year’s (dashed), year to date big and the change in words.",
        interaction: "Read only.",
        strengths: ["The evolution over time at a glance", "Year to date in one number"],
        tradeoffs: ["Flat early in the year", "Months hidden in the line"]
      }
    ]
  },
  {
    id: "efficiency",
    chosen: "B",
    title: "Efficiency",
    batch: 7,
    reads: "kWh per 100 by month, outside temperature, the home tariff",
    job: "How much energy it uses, why it changes, and what it costs.",
    sizes: hs,
    recommended: "B",
    why: "Weather explains the number everyone notices (winter range) by colouring each month with its temperature. Trend is the plain number; Cost turns it into money with the Energy page’s tariff.",
    concepts: [
      {
        id: "A",
        name: "Trend",
        Component: Jl,
        idea: "kWh/100 over twelve months as a line, this month big, the average dashed, a word on whether it is better or worse.",
        interaction: "Read only.",
        strengths: ["Plain and exact", "Shows a change in driving"],
        tradeoffs: ["Does not say why", "kWh/100 is jargon for some"]
      },
      {
        id: "B",
        name: "Weather",
        Component: er,
        idea: "A bar per month in the colour of its outside temperature (blue cold, amber warm); the headline is how much more winter uses.",
        interaction: "Read only.",
        strengths: ["Explains winter range", "One sentence anyone gets"],
        tradeoffs: ["Needs the outside temperature (FordPass has it)", "Colour carries meaning (the headline says it too)"]
      },
      {
        id: "C",
        name: "Cost",
        Component: sr,
        idea: "This month’s energy cost at the home tariff, per 100 under it, the months as bars.",
        interaction: "Read only (the tariff is the Energy page’s).",
        strengths: ["Money, not kWh", "Ties the car to the house’s energy"],
        tradeoffs: ["Public charging is not priced", "Greyed until a tariff is set"]
      }
    ]
  },
  {
    id: "sessions",
    chosen: "A",
    title: "Charging history",
    batch: 7,
    reads: "charging sessions by month: kWh, home or away, start and end %",
    job: "How often and where it charges, and whether that is kind to the battery.",
    sizes: hs,
    recommended: "A",
    why: "Sessions shows where the energy comes from (home or away) month by month. Habit is the one number a careful owner watches; Care says it in a verdict, like the Condition tiles.",
    concepts: [
      {
        id: "A",
        name: "Sessions",
        Component: tr,
        idea: "kWh added by month as bars, home solid and away faint on top; this month’s charges big.",
        interaction: "Read only.",
        strengths: ["Home against public at a glance", "Pairs with Cost"],
        tradeoffs: ["Needs the server’s session log", "Starts on the day it is turned on"]
      },
      {
        id: "B",
        name: "Habit",
        Component: ar,
        idea: "“30 → 90%”: where charging usually starts and stops, as a band on a 0–100 track; Large adds a band per month.",
        interaction: "Read only.",
        strengths: ["The number battery-minded owners watch", "Calm"],
        tradeoffs: ["Averages hide the odd 100%"]
      },
      {
        id: "C",
        name: "Care",
        Component: lr,
        idea: "A verdict (“Kind to the battery”, “Often to 100%”) from the last three months, the facts under it.",
        interaction: "Read only.",
        strengths: ["Advice, not numbers", "Same voice as the Condition tiles"],
        tradeoffs: ["The thresholds are a rule of thumb", "Amber can nag"]
      }
    ]
  },
  {
    id: "allowance",
    chosen: "B",
    title: "Allowance",
    batch: 7,
    reads: "the owner’s lease allowance (per year, years, start) and the odometer",
    job: "For a leased car: am I on pace, and how much can I still drive?",
    sizes: hs,
    recommended: "A",
    why: "Pace answers the question in one bar with today’s mark on it. Projection shows where it ends; Budget turns it into what is left per day.",
    concepts: [
      {
        id: "A",
        name: "Pace",
        Component: rr,
        idea: "The contract as a bar: driven so far, with a tick where you should be today; “1,600 km over pace” in amber or “On pace”.",
        interaction: "Read only (the allowance is set in the page’s Customize).",
        strengths: ["One look: ahead or behind", "Works on every size"],
        tradeoffs: ["Does not say the end result"]
      },
      {
        id: "B",
        name: "Projection",
        Component: ir,
        idea: "The allowance as a straight line from start to end, the odometer over it, and a dashed line to where it ends at this pace.",
        interaction: "Read only.",
        strengths: ["Shows the end before it comes", "The evolution over time"],
        tradeoffs: ["A chart to read", "Early months project wildly"]
      },
      {
        id: "C",
        name: "Budget",
        Component: or,
        idea: "“25 km a day” left to stay within the allowance, against what you usually drive.",
        interaction: "Read only.",
        strengths: ["Something you can act on", "Big and simple"],
        tradeoffs: ["Hides how far over you are"]
      }
    ]
  }
], E = ["xs", "s", "w", "l"], qa = [
  {
    id: "battery",
    title: "Battery & range",
    batch: 1,
    reads: "level, range, charge limit, last session",
    chosen: "B",
    job: "How much charge, and how far it gets you: the first thing anyone checks.",
    sizes: E,
    recommended: "A",
    why: "Halo makes the charge an object you recognise from across the room, in the same family as the Light tile, and keeps the limit visible. Fill reads fastest; Status says what it means for today.",
    concepts: [
      {
        id: "A",
        name: "Halo",
        Component: Yn,
        idea: "The charge as a glowing ring around the battery (the Light tile’s halo); the charge limit is a tick on the ring. Wide puts the % big beside it; Large adds range, limit and last session.",
        interaction: "Read-only (the controls live on Charging and Charge limit).",
        strengths: ["Same family as the Room page’s Light tile", "Charge and limit in one shape", "Pulses while charging"],
        tradeoffs: ["The ring takes room on Small", "Range is second"]
      },
      {
        id: "B",
        name: "Fill",
        Component: Zn,
        idea: "The tile is the battery: it fills with charge from the left, the limit a dashed hairline, a soft sheen sweeping while it charges. % and range in big type.",
        interaction: "Read-only.",
        strengths: ["Reads from across the room", "Range as big as the %", "No extra graphic"],
        tradeoffs: ["Less like a Room tile", "The fill fights text at high charge"]
      },
      {
        id: "C",
        name: "Status",
        Component: Gn,
        idea: "The verdict first, as the Reading tile does: “Plenty”, “Enough”, “Low, charge tonight”, in green or amber; % and range second; a band meter with the low zone and the limit from Wide up.",
        interaction: "Read-only.",
        strengths: ["Says what it means", "Same as the rail’s readings", "Warnings stand out"],
        tradeoffs: ["The number is smaller", "Words are a judgement"]
      }
    ]
  },
  {
    id: "charging",
    title: "Charging",
    batch: 1,
    reads: "plugged in, charging state, power, ready by, limit, start / pause",
    chosen: "C",
    job: "Is it plugged in and charging, when will it be ready; start or pause in one tap.",
    sizes: E,
    recommended: "A",
    why: "Orb is the Room page’s Ambient switch and fan: one glowing button that does the one thing, the state as a word. Plug is the most delightful; Timeline answers “when” best.",
    concepts: [
      {
        id: "A",
        name: "Orb",
        Component: Kn,
        idea: "The Ambient family: the state word big (Charging, Charged, Paused, Unplugged), a glowing power orb to start or pause, kW and “ready by” under it, a slim bar to the limit.",
        interaction: "Tap the orb to start or pause (only when plugged in and the car allows it).",
        strengths: ["Same as the Room page’s fan and switches", "One obvious control", "Glows while charging"],
        tradeoffs: ["“Ready by” is only words", "Large has space to spare"]
      },
      {
        id: "B",
        name: "Plug",
        Component: Qn,
        idea: "The cable and the car’s socket drawn: apart when unplugged, joined when plugged in, energy flowing along the cable while it charges; a check when charged.",
        interaction: "Tap the plug to start or pause.",
        strengths: ["Plugged in or not at a glance", "Charging is visibly happening", "Memorable"],
        tradeoffs: ["Illustrative, less like the other tiles", "The control is less obvious"]
      },
      {
        id: "C",
        name: "Timeline",
        Component: qn,
        idea: "Tonight as a line from now to “ready by”, the charge at each end (61% now · 90% by 07:10); dashed when unplugged; Start or Pause as a button.",
        interaction: "Start / Pause button.",
        strengths: ["Answers “when will it be ready?”", "Plain and calm", "Clear button"],
        tradeoffs: ["Needs a ready time to shine", "Least glanceable state"]
      }
    ]
  },
  {
    id: "limit",
    title: "Charge limit",
    batch: 1,
    reads: "charge limit and the steps the car accepts",
    chosen: "C",
    job: "Where charging stops, set in one tap; only the steps the car accepts (FordPass: 50–100).",
    sizes: E,
    recommended: "A",
    why: "Ladder is the Blind tile’s Positions: every choice visible, one tap, no dragging. Scale is the Thermostat’s ruler (the charge now as a dot); Presets explain the why.",
    concepts: [
      {
        id: "A",
        name: "Ladder",
        Component: Jn,
        idea: "The steps as rungs (every ten, plus the chosen one), filled up to the limit; the chosen rung solid. Stands up on Small, lies down on Wide.",
        interaction: "Tap a rung.",
        strengths: ["Every choice visible", "Same as the Blind tile", "One tap"],
        tradeoffs: ["85% and 95% only show when chosen", "Busy on X-small"]
      },
      {
        id: "B",
        name: "Scale",
        Component: el,
        idea: "A ruler from the lowest step to 100: the charge now a dot, the limit a glowing pin, the stretch between them filled; − / + step through the car’s choices.",
        interaction: "− / +, or tap the ruler.",
        strengths: ["Shows how far it still has to charge", "Same as the Thermostat tile", "Fine steps"],
        tradeoffs: ["Small targets on the ruler", "Two taps to go far"]
      },
      {
        id: "C",
        name: "Presets",
        Component: tl,
        idea: "What the limit is for: Daily (90%, or 80% when the car has no 90) or Long trip 100%, the chosen one in its colour with why; anything else is Custom (− / + on Large).",
        interaction: "Tap a preset.",
        strengths: ["Explains the choice", "Two taps cover most days", "Tinted when set for a trip"],
        tradeoffs: ["Custom values need Large", "Words are opinions"]
      }
    ]
  },
  {
    id: "climate",
    chosen: "C",
    title: "Remote start & climate",
    batch: 2,
    reads: "running, minutes left, cabin, outside, set temperature",
    job: "Is the cabin being warmed, how long is left; start or stop in one tap (FordPass: by starting the car).",
    sizes: E,
    recommended: "C",
    why: "Warm-up is your Charging pick (Timeline) for the cabin: the same line, the same Start / Stop button, so the two tiles read as a pair. Orb is the Room page’s fan; Countdown shows best that a remote start stops by itself.",
    concepts: [
      {
        id: "A",
        name: "Orb",
        Component: al,
        idea: "The Ambient family, as Charging A: the state word big (Warming up, Comfortable, Off), a glowing orb with the engine to start or stop, minutes left and the cabin under it; warm glow while heating, cool while cooling.",
        interaction: "Tap the orb.",
        strengths: ["Same as the Room page’s fan and switches", "One obvious control", "Glows while it runs"],
        tradeoffs: ["Different from your Charging pick", "Minutes left are only words"]
      },
      {
        id: "B",
        name: "Countdown",
        Component: nl,
        idea: "The 15 minutes of a remote start as a ring running down, the minutes in the middle (the cabin temperature when off); Start / Stop beside it.",
        interaction: "Start / Stop button.",
        strengths: ["Shows it stops by itself", "Readable from across the room", "Same ring as the Thermostat"],
        tradeoffs: ["The ring is empty most of the day", "The cabin temperature is second"]
      },
      {
        id: "C",
        name: "Warm-up",
        Component: ll,
        idea: "The cabin now to the set temperature as a line (6° → 21°), outside a faint tick, the stretch glowing from cool to warm while it runs; Start / Stop as a button.",
        interaction: "Start / Stop button.",
        strengths: ["Pairs with your Charging Timeline", "Says how far it still has to go", "Calm when off"],
        tradeoffs: ["Needs the cabin temperature", "Least glanceable state"]
      }
    ]
  },
  {
    id: "temp",
    chosen: "C",
    title: "Set temperature",
    batch: 2,
    reads: "set temperature, cabin",
    job: "What the climate aims for, through the values the car accepts (16–28° in halves).",
    sizes: E,
    recommended: "C",
    why: "Presets is your Charge limit pick (Presets) for the cabin: Comfort for most days, Warm or Cool when the weather says so, in two taps. Stepper is the plainest; Dial is the Room page’s Thermostat.",
    concepts: [
      {
        id: "A",
        name: "Stepper",
        Component: rl,
        idea: "The number big, − / + beside it in round glass buttons; the cabin temperature under it.",
        interaction: "− / + in halves.",
        strengths: ["Plainest", "The number reads from across the room", "Fits X-small"],
        tradeoffs: ["Many taps to go far", "No sense of the range"]
      },
      {
        id: "B",
        name: "Dial",
        Component: il,
        idea: "The Thermostat’s ring from 16 to 28°, the set point a glowing arc (cool blue to warm orange), the cabin now a dot on it; − / + under it.",
        interaction: "− / + in halves.",
        strengths: ["Same as the Room page’s Thermostat", "Cabin and set point on one shape"],
        tradeoffs: ["Takes the most room", "The ring cannot be dragged yet"]
      },
      {
        id: "C",
        name: "Presets",
        Component: ol,
        idea: "Cool 19°, Comfort 21°, Warm 23°, the chosen one in its colour with why; anything else is Custom (− / + on Large).",
        interaction: "Tap a preset.",
        strengths: ["Pairs with your Charge limit Presets", "One tap covers most days", "Says what it is for"],
        tradeoffs: ["Custom values need Large", "The three values are a guess"]
      }
    ]
  },
  {
    id: "extras",
    chosen: "B",
    title: "Extras",
    batch: 2,
    reads: "windscreen, rear window, steering wheel, seats (what the car offers)",
    job: "What comes on with the climate, each one tap.",
    sizes: E,
    recommended: "B",
    why: "Car plan puts each part where it is in the car, so nothing needs reading: the windscreen glows at the front, the seat where you sit. Chips are the most compact; Rows the calmest.",
    concepts: [
      {
        id: "A",
        name: "Chips",
        Component: Ba,
        idea: "One chip per extra with its icon, lit warm when on; X-small is the icons alone.",
        interaction: "Tap a chip.",
        strengths: ["Compact", "Fits any number of extras", "Same chips as the Room tiles"],
        tradeoffs: ["Reads as a list of words", "Icons alone on X-small"]
      },
      {
        id: "B",
        name: "Car plan",
        Component: dl,
        idea: "The car from above: the windscreen and rear window as glass that glows when heated, the wheel and seats as round buttons where they sit; parts it cannot place get a button below.",
        interaction: "Tap the part.",
        strengths: ["No reading needed", "Delightful, and still one tap", "Shows what is heating at a glance"],
        tradeoffs: ["Illustrative, the least like a Room tile", "Small targets on Small"]
      },
      {
        id: "C",
        name: "Rows",
        Component: ml,
        idea: "A quiet list: icon, name and On / Off per row; X-small is the count and All on / All off.",
        interaction: "Tap a row; All on / off on X-small.",
        strengths: ["Calmest", "Full names", "All on / off in one tap"],
        tradeoffs: ["Small shows three rows", "Least visual"]
      }
    ]
  },
  {
    id: "doors",
    chosen: "A",
    title: "Doors",
    batch: 3,
    reads: "locked, and the openings and alarm for the verdict",
    job: "Is it locked; lock in one press, unlock in two (press, then hold while it fills: the Room page’s rule).",
    sizes: E,
    recommended: "A",
    why: "Status is the Room page’s chosen Lock tile for the car, with the same two-step unlock, so locking reads the same everywhere. Shield answers “is it secure?” in one word; Car is the most visual.",
    concepts: [
      {
        id: "A",
        name: "Status",
        Component: xl,
        idea: "The Room page’s Lock · Status: Locked in green or Unlocked in amber, by word, the padlock chip, one button (Lock; Unlock then hold).",
        interaction: "Lock in a press; Unlock: press, then hold.",
        strengths: ["Same as the Room page’s lock", "The word reads from across the room", "Unlock never by a stray tap"],
        tradeoffs: ["Only the lock", "Plain"]
      },
      {
        id: "B",
        name: "Shield",
        Component: fl,
        idea: "The whole verdict as a shield: Secure, Unlocked, Rear left window open; its three checks (locked, all closed, alarm set) beside it; the same button.",
        interaction: "Lock in a press; Unlock: press, then hold.",
        strengths: ["Answers “is it secure?”", "Says what is wrong", "One tile for the section on phone"],
        tradeoffs: ["Repeats the Openings and Alarm tiles", "X-small has no button"]
      },
      {
        id: "C",
        name: "Car",
        Component: gl,
        idea: "The car’s side in fine line, a padlock badge on the front door, green when locked and amber when not, glowing softly; the button under it.",
        interaction: "Lock in a press; Unlock: press, then hold.",
        strengths: ["Most visual", "Uses the page’s car drawing", "Your car at a glance"],
        tradeoffs: ["The drawing takes the room", "Less like a Room tile"]
      }
    ]
  },
  {
    id: "openings",
    chosen: "A",
    title: "Openings",
    batch: 3,
    reads: "doors, windows, boot, bonnet, charge port (FordPass: doorstatus, windowposition)",
    job: "Is anything open, and where. Read only.",
    sizes: E,
    recommended: "B",
    why: "Car plan matches your Extras pick: the same car from above, the open door or window drawn amber where it is, so you see it before you read it. List is the plainest; Checklist shows every kind was checked.",
    concepts: [
      {
        id: "A",
        name: "List",
        Component: Ea,
        idea: "“All closed” with a green check, or the open ones named in amber (Rear left window), the tile washed amber.",
        interaction: "Read only.",
        strengths: ["Plainest", "Names what is open", "Calm when closed"],
        tradeoffs: ["No sense of where", "A long list on Small"]
      },
      {
        id: "B",
        name: "Car plan",
        Component: yl,
        idea: "The car from above (as Extras · Car plan), facing right: an open door swings out amber, an open window is an amber bar, the boot or bonnet glows; the summary beside it.",
        interaction: "Read only.",
        strengths: ["Pairs with your Extras pick", "Where, at a glance", "Calm when all is closed"],
        tradeoffs: ["Needs “front / rear, left / right” from the car", "Illustrative"]
      },
      {
        id: "C",
        name: "Checklist",
        Component: wl,
        idea: "Doors, Windows, Boot, Bonnet, each with a check or what is open; Small and X-small as four checks.",
        interaction: "Read only.",
        strengths: ["Shows every kind was checked", "Same as the condition list"],
        tradeoffs: ["Busy when all is fine", "Words over picture"]
      }
    ]
  },
  {
    id: "alarm",
    chosen: "B",
    title: "Alarm & find",
    batch: 3,
    reads: "alarm (set, off, going off), stolen and crashed (bike), honk & flash",
    job: "Is the alarm set or going off; find the car by honking and flashing.",
    sizes: E,
    recommended: "C",
    why: "Quiet stays out of the way while all is well (the alarm is set nearly always) and takes over in red when it matters, with Honk & flash ready. Status is the plainest; Find makes finding the car the point.",
    concepts: [
      {
        id: "A",
        name: "Status",
        Component: Nl,
        idea: "The alarm as a word with its shield (Alarm set, Alarm off, Going off in red); Honk & flash as a button.",
        interaction: "Honk & flash button.",
        strengths: ["Plain", "Same as the Doors tile", "Bikes: stolen, crashed"],
        tradeoffs: ["Says “Alarm set” all day", "The button is second"]
      },
      {
        id: "B",
        name: "Find",
        Component: kl,
        idea: "One big round Honk & flash button in warm light; rings ripple out after each press; the alarm small under it.",
        interaction: "Tap the button.",
        strengths: ["Made for the car park", "Delightful feedback", "Big target"],
        tradeoffs: ["The alarm is small", "Big for a rare action"]
      },
      {
        id: "C",
        name: "Quiet",
        Component: Fa,
        idea: "A small “Alarm set” and Honk & flash while all is well; the whole tile turns red with what happened when the alarm goes off or the bike is stolen or crashed.",
        interaction: "Honk & flash button.",
        strengths: ["Out of the way until it matters", "Impossible to miss when it does", "Bikes too"],
        tradeoffs: ["Little to see most days", "Red is loud on a calm page"]
      }
    ]
  },
  {
    id: "location",
    chosen: "A",
    title: "Location",
    batch: 4,
    reads: "position, zone, address, last seen; speed and gear while driving",
    job: "Where it is, or that it is on the move and how fast.",
    sizes: E,
    recommended: "A",
    why: "Map makes the tile the place, as the Room page’s camera tiles are the picture, and still says the zone in words along the bottom. Place is the calmest and best while driving; Split keeps map and words apart.",
    concepts: [
      {
        id: "A",
        name: "Map",
        Component: Cl,
        idea: "The map fills the tile, the car’s pin on it; a frosted label along the bottom: “Home”, or “Driving · 54 km/h”, the address and when it was seen.",
        interaction: "Read only.",
        strengths: ["Where, at a glance", "Same as the camera tiles", "Driving reads too"],
        tradeoffs: ["X-small has no map", "The map is busy behind words"]
      },
      {
        id: "B",
        name: "Place",
        Component: $l,
        idea: "Words only: the zone or street big, the address and “seen 4 min ago” under it; while driving, the speed big in blue with the gear.",
        interaction: "Read only.",
        strengths: ["Calmest", "Speed reads from across the room", "No map to load"],
        tradeoffs: ["No sense of where away from home", "Plain when parked"]
      },
      {
        id: "C",
        name: "Split",
        Component: Ll,
        idea: "A square map beside the words (Small and Large: the map on top), the place and when it was seen under it.",
        interaction: "Read only.",
        strengths: ["Map and words both clear", "Works on every size"],
        tradeoffs: ["Smaller map", "Two things in one tile"]
      }
    ]
  },
  {
    id: "today",
    chosen: "A",
    title: "Today",
    batch: 4,
    reads: "drives today (from the speed history), distance today when reported",
    job: "How much it has been used today, and when.",
    sizes: E,
    recommended: "A",
    why: "Day bar shows when as well as how much, on the same line language as your Charging and Warm-up picks. Numbers are plainest; Trace is the richest but needs the speed history.",
    concepts: [
      {
        id: "A",
        name: "Day bar",
        Component: Tl,
        idea: "Midnight to midnight as a bar, each drive a blue block where it happened, now a tick; the distance big (≈ when summed from the drives, as FordPass gives no distance today).",
        interaction: "Read only.",
        strengths: ["When and how much", "Same line as your other picks", "Calm on a quiet day"],
        tradeoffs: ["Short drives are thin", "Distance is rough for FordPass"]
      },
      {
        id: "B",
        name: "Numbers",
        Component: Wl,
        idea: "Distance, drives and time driving in a row, the Reading tile’s way; Large adds when it was last out.",
        interaction: "Read only.",
        strengths: ["Plainest", "Three facts at once"],
        tradeoffs: ["No sense of when", "Numbers only"]
      },
      {
        id: "C",
        name: "Trace",
        Component: Rl,
        idea: "Today’s speed as a soft blue area from midnight, the drives as its hills, now a dashed line; distance and top speed beside it.",
        interaction: "Read only.",
        strengths: ["Richest", "Shows how it was driven"],
        tradeoffs: ["Needs the speed history", "A chart on a dashboard tile"]
      }
    ]
  },
  {
    id: "trip",
    chosen: "C",
    title: "Last trip",
    batch: 4,
    reads: "distance, time, energy (FordPass: lastenergyconsumed), when it ended",
    job: "The last drive or ride: how far, how long, how much energy.",
    sizes: E,
    recommended: "C",
    why: "Timeline is your Charging and Warm-up line again (start to end, the distance on it), so the page reads as one. Numbers are plainest; Efficiency says whether it was a thirsty drive.",
    concepts: [
      {
        id: "A",
        name: "Numbers",
        Component: Va,
        idea: "The distance big, time and energy beside it, when it ended; Large adds kWh per 100 km.",
        interaction: "Read only.",
        strengths: ["Plainest", "Distance reads from across the room"],
        tradeoffs: ["No judgement", "Like the Today tile"]
      },
      {
        id: "B",
        name: "Efficiency",
        Component: Il,
        idea: "kWh per 100 km as a word (Frugal, Typical, Thirsty) and a mark on a green-to-amber band; distance and time under it. Bikes get the numbers.",
        interaction: "Read only.",
        strengths: ["Says how it was driven", "Useful in winter"],
        tradeoffs: ["One scale for every EV", "Needs the trip’s energy"]
      },
      {
        id: "C",
        name: "Timeline",
        Component: Dl,
        idea: "Start to end as a line (17:17 → 17:48), the distance in the middle of it, time and energy under it.",
        interaction: "Read only.",
        strengths: ["Pairs with your Timeline and Warm-up picks", "When and how far"],
        tradeoffs: ["Energy is small", "Start time is estimated from the duration"]
      }
    ]
  },
  {
    id: "tyres",
    chosen: "C",
    title: "Tyres",
    batch: 5,
    reads: "four pressures and the low mark (FordPass: under 80% of the placard)",
    job: "Are the tyres fine, and which one is low.",
    sizes: E,
    recommended: "C",
    why: "Status says it first (All good, Front left low) and only then the numbers, the way the Battery and Doors picks lead with a word. Car plan is the most visual; Grid the plainest.",
    concepts: [
      {
        id: "A",
        name: "Car plan",
        Component: Ol,
        idea: "The car from above (as your Extras pick), each pressure printed at its wheel, a low wheel and its number amber.",
        interaction: "Read only.",
        strengths: ["Which wheel, at a glance", "Pairs with Extras · Car plan"],
        tradeoffs: ["Small numbers on Small", "Illustrative"]
      },
      {
        id: "B",
        name: "Grid",
        Component: Bl,
        idea: "Four numbers in the car’s order (front row above rear), a low one on an amber patch; Wide puts them in one row.",
        interaction: "Read only.",
        strengths: ["Plainest", "Every number readable"],
        tradeoffs: ["No verdict word", "Front / rear by position only"]
      },
      {
        id: "C",
        name: "Status",
        Component: El,
        idea: "The verdict first (All good, Front left low), then the car from above with each pressure and its wheel’s name beside it (the earlier Condition card’s drawing); a low wheel and its number amber.",
        interaction: "Read only.",
        strengths: ["Says what it means", "Calm when fine", "Same as your other word-first picks"],
        tradeoffs: ["Three numbers are small", "Which wheel is in words"]
      }
    ]
  },
  {
    id: "health",
    chosen: "C",
    title: "12 V battery & oil",
    batch: 5,
    reads: "12 V battery, oil life, battery health and temperature (what the car reports)",
    job: "Will it start, does it need oil, how is the battery.",
    sizes: E,
    recommended: "B",
    why: "Verdict leads with one word (All good, 12 V low) and what to do, so a healthy car is one calm line. Readings lists them all; Meters shows how far each is from trouble.",
    concepts: [
      {
        id: "A",
        name: "Readings",
        Component: Fl,
        idea: "A row per reading: a dot in its verdict’s colour, the name, the value.",
        interaction: "Read only.",
        strengths: ["Every reading at once", "Same as the rail’s facts"],
        tradeoffs: ["No advice", "A list"]
      },
      {
        id: "B",
        name: "Verdict",
        Component: _l,
        idea: "One word first (All good, 12 V low, Oil low), what to do in a line, the readings small under it; washed amber when something is off.",
        interaction: "Read only.",
        strengths: ["Says what to do", "Calm when fine"],
        tradeoffs: ["The numbers are small", "One problem at a time"]
      },
      {
        id: "C",
        name: "Meters",
        Component: Ul,
        idea: "A slim bar per reading with its value, green or amber.",
        interaction: "Read only.",
        strengths: ["How far from trouble", "Every reading at once"],
        tradeoffs: ["Bars for 12 V volts are a judgement", "Small shows two"]
      }
    ]
  },
  {
    id: "software",
    chosen: "B",
    title: "Software",
    batch: 5,
    reads: "update stage, version, last update, next install window, what blocks it",
    job: "Is it up to date; when will the waiting update install, and what stops it.",
    sizes: E,
    recommended: "C",
    why: "Timeline is your Timeline line again: the last update on the left, the next install window on the right, what blocks it in the words above. Status is the plainest; Steps shows how far an update has come.",
    concepts: [
      {
        id: "A",
        name: "Status",
        Component: Za,
        idea: "The stage as a word (Up to date, Downloading update, Installs Tue 02:00, Waiting: 12 V battery low) with the version and when it last updated.",
        interaction: "Read only.",
        strengths: ["Plainest", "The blocking reason in words"],
        tradeoffs: ["No sense of progress"]
      },
      {
        id: "B",
        name: "Steps",
        Component: Yl,
        idea: "Ready → Download → Waiting → Install as four short bars, the current one lit; when up to date it reads as Status.",
        interaction: "Read only.",
        strengths: ["How far an update has come", "Familiar from phones"],
        tradeoffs: ["Ford skips steps", "Busy for a rare event"]
      },
      {
        id: "C",
        name: "Timeline",
        Component: Zl,
        idea: "The last update to the next install window as a line, the stage (with what blocks it) above it.",
        interaction: "Read only.",
        strengths: ["Pairs with your Timeline picks", "When it will install"],
        tradeoffs: ["Needs the schedule (FordPass has it)", "Empty when nothing waits"]
      }
    ]
  },
  {
    id: "warnings",
    chosen: "C",
    title: "Warnings",
    batch: 5,
    reads: "the car’s warning lights (FordPass: indicators) and messages",
    job: "What the car itself says is wrong.",
    sizes: E,
    recommended: "C",
    why: "Quiet stays out of the way while there are none (almost always) and turns amber with what the car says when there are, like Alarm C. List is the plainest; Count reads from across the room.",
    concepts: [
      {
        id: "A",
        name: "List",
        Component: Ka,
        idea: "No warnings with a check, or each warning as an amber row.",
        interaction: "Read only.",
        strengths: ["Plainest", "Every warning named"],
        tradeoffs: ["Long names truncate", "A tile for “nothing”"]
      },
      {
        id: "B",
        name: "Count",
        Component: Gl,
        idea: "The number big in amber, the first warning under it.",
        interaction: "Read only.",
        strengths: ["Reads from across the room"],
        tradeoffs: ["Only the first is named"]
      },
      {
        id: "C",
        name: "Quiet",
        Component: Kl,
        idea: "A small “No warnings” while all is well; the whole tile amber with the warning (or how many) when the car reports any.",
        interaction: "Read only.",
        strengths: ["Out of the way until it matters", "Impossible to miss when it does"],
        tradeoffs: ["Little to see most days", "Amber is loud"]
      }
    ]
  },
  ...cr
], dr = (s, t, n = !0) => ({ entityId: s, name: t, available: n, isOn: !1, lastChanged: null });
function hr(s) {
  const t = { where: [] };
  return s.odometer !== null && t.where.push({ key: "odometer", model: mr("odometer", "Odometer", "distance", s.odometer, s.unit), size: "xs" }), t;
}
function mr(s, t, n, a, l) {
  return { ...dr(`sensor.${s}`, t, a !== null), kind: "reading", deviceClass: n, value: a, unit: l, history: [] };
}
function ur({ icon: s, text: t, hue: n }) {
  return /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1.5 text-[15px]", children: [
    /* @__PURE__ */ e.jsx(N, { icon: s, size: 17, style: n ? { color: n } : void 0, className: n ? void 0 : "opacity-60" }),
    t
  ] });
}
function xr(s) {
  var a, l;
  const t = [];
  s.level !== null && t.push({ icon: ya, text: `${s.level}%`, hue: ee.good });
  const n = Cs(s);
  return n && t.push({ icon: Ls, text: n }), s.security.locked !== null && t.push({ icon: s.security.locked ? Ns : nt, text: s.security.locked ? "Locked" : "Unlocked", hue: s.security.locked ? void 0 : ee.warn }), (a = s.charging) != null && a.plugged && t.push({ icon: dt, text: es(s).word, hue: s.charging.state === "charging" ? ee.good : void 0 }), ((l = s.climate) == null ? void 0 : l.cabin) != null && t.push({ icon: ne, text: `${s.climate.cabin}° inside`, hue: s.climate.running ? "hsl(22 95% 58%)" : void 0 }), t;
}
function pr({ v: s }) {
  return /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-x-4 gap-y-1.5", children: xr(s).map((t) => /* @__PURE__ */ e.jsx(ur, { ...t }, t.text)) });
}
function ja({ v: s, px: t }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[26px]", style: { background: "radial-gradient(120% 90% at 50% 100%, color-mix(in oklab, var(--foreground) 10%, transparent), transparent 60%), linear-gradient(180deg, color-mix(in oklab, var(--foreground) 4%, var(--surface)), var(--surface))" }, children: [
    /* @__PURE__ */ e.jsx("span", { "aria-hidden": !0, className: "absolute bottom-[18%] left-1/2 h-4 w-[70%] -translate-x-1/2 rounded-[50%]", style: { background: "radial-gradient(closest-side, color-mix(in oklab, var(--foreground) 22%, transparent), transparent)" } }),
    /* @__PURE__ */ e.jsx(Aa, { v: s, size: t, stage: !0 })
  ] });
}
function fr({ r: s, compact: t }) {
  return /* @__PURE__ */ e.jsxs("div", { className: c("flex items-center gap-3 rounded-[22px]", t ? "p-2.5" : "p-3.5"), style: { background: `linear-gradient(150deg, color-mix(in srgb, ${ee[s.tone]} 16%, var(--surface)), var(--surface) 80%)` }, children: [
    /* @__PURE__ */ e.jsx("span", { className: c("grid shrink-0 place-items-center rounded-full", t ? "size-8" : "size-10"), style: { background: `color-mix(in srgb, ${ee[s.tone]} 18%, transparent)`, color: ee[s.tone] }, children: /* @__PURE__ */ e.jsx(N, { icon: Un(s.tone), size: t ? 15 : 18 }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ e.jsx("p", { className: c("truncate font-semibold", t ? "text-[15px]" : "text-[17px]"), style: { color: ee[s.tone] }, children: s.title }),
      /* @__PURE__ */ e.jsx("p", { className: "truncate text-[13px] opacity-70", children: s.detail })
    ] })
  ] });
}
function gr(s) {
  var a, l;
  const t = /* @__PURE__ */ new Set(), n = s.charging;
  return ((n == null ? void 0 : n.state) === "charging" || (n == null ? void 0 : n.state) === "stopped") && t.add("charging"), (a = s.climate) != null && a.running && t.add("climate"), s.security.locked === !1 && t.add("doors"), s.security.open.length && t.add("openings"), (s.security.alarm === "triggered" || s.security.stolen || s.security.crashed) && t.add("alarm"), (l = s.motion) != null && l.moving && t.add("location"), Ca(s.condition.tyres).length && t.add("tyres"), $s(s).some((r) => r.hue !== K && r.id !== "temp") && t.add("health"), s.condition.software && s.condition.software.stage !== "idle" && t.add("software"), s.condition.warnings.length && t.add("warnings"), (s.level ?? 100) < 20 && t.add("battery"), t;
}
function jr(s) {
  var a, l, r;
  const t = {}, n = gr(s);
  return (n.has("doors") || n.has("openings") || n.has("alarm")) && (t.security = "needs a look"), (n.has("tyres") || n.has("health") || n.has("warnings")) && (t.condition = "needs a look"), (a = s.motion) != null && a.moving && (t.where = "driving"), ((l = s.charging) == null ? void 0 : l.state) === "charging" && (t.energy = "charging"), (r = s.climate) != null && r.running && (t.cabin = "running"), t;
}
const br = (s) => (s.concepts.find((t) => t.id === s.chosen) ?? s.concepts.find((t) => t.id === s.recommended)).Component, Ye = (s, t) => qa.filter((n) => n.batch === t && $a(n.id, s)), yr = (s, t) => t.map((n) => qa.find((a) => a.id === n)).filter((n) => $a(n.id, s)), wr = (s) => /* @__PURE__ */ e.jsx("p", { className: "mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-muted", children: s });
function Nr({ home: s, width: t, act: n }) {
  var oe, as, ns, Oe, Be, He, ls;
  const [a, l] = $.useState(((oe = s.vehicles[0]) == null ? void 0 : oe.id) ?? ""), r = s.vehicles.find((b) => b.id === a) ?? s.vehicles[0];
  if (!r) return null;
  const i = t < 640, o = t >= 860, h = la(r, s.now), m = (b) => n(r.id, b), p = { battery: "w", charging: i ? "w" : "s", limit: i ? "w" : "s", climate: "w", temp: "s", extras: "s", doors: "s", alarm: "s", openings: "w", location: "w", today: "s", trip: "s", tyres: "s", health: "s", software: "s", warnings: "s", distance: "w", efficiency: i ? "w" : "s", sessions: i ? "w" : "s", allowance: "w" }, f = (b) => b.map((H) => {
    const ae = br(H);
    return /* @__PURE__ */ e.jsx("li", { className: c("min-w-0", ra[p[H.id]]), children: /* @__PURE__ */ e.jsx(ae, { v: r, size: p[H.id], act: m, now: s.now }) }, H.id);
  }), y = hr(r).where.map((b) => /* @__PURE__ */ e.jsx("li", { className: c("min-w-0", ra[b.size]), children: /* @__PURE__ */ e.jsx($n, { e: b.model, size: b.size, act: () => {
  } }) }, b.key)), w = (as = r.history) == null ? void 0 : as.months.at(-1), T = [
    { id: "energy", title: "Energy", summary: r.charging ? es(r).word : r.level !== null ? `${r.level}%` : "", body: f(Ye(r, 1)) },
    { id: "cabin", title: (ns = r.climate) != null && ns.remoteStart ? "Remote start" : "Cabin", summary: r.climate ? r.climate.running ? `On, ${r.climate.target}°` : "Off" : "", body: f(Ye(r, 2)) },
    // Doors and alarm first so two Smalls share a row on phone, Openings (Wide) under them.
    { id: "security", title: "Security", summary: r.security.locked === !1 ? "Unlocked" : r.security.open.length ? `${r.security.open.length} open` : "All closed", body: f(yr(r, ["doors", "alarm", "openings"])) },
    { id: "where", title: "Where", summary: (Oe = r.motion) != null && Oe.moving ? "Driving" : ((Be = r.place) == null ? void 0 : Be.zone) ?? "Away", body: [...f(Ye(r, 4)), ...y] },
    { id: "condition", title: "Condition", summary: h.checks.some((b) => b.tone === "warn" || b.tone === "bad") ? "Needs a look" : "All fine", body: f(Ye(r, 5)) },
    { id: "stats", title: "Statistics", summary: w ? `${Math.round(w.distance).toLocaleString()} ${r.unit} this month` : "", body: f(Ye(r, 7)) }
  ].filter((b) => b.body.length), q = jr(r), A = [...T].sort((b, H) => (q[b.id] ? 0 : 1) - (q[H.id] ? 0 : 1)), ke = (b) => {
    var H;
    return (H = document.getElementById(`vehicle-${b}`)) == null ? void 0 : H.scrollIntoView({ behavior: "smooth", block: "start" });
  }, ts = /* @__PURE__ */ e.jsx("div", { className: "@container flex min-w-0 flex-1 flex-col gap-7", children: A.map((b) => /* @__PURE__ */ e.jsxs("section", { id: `vehicle-${b.id}`, "aria-label": b.title, className: "flex scroll-mt-32 flex-col gap-3", children: [
    /* @__PURE__ */ e.jsxs("h2", { className: "flex items-baseline gap-2.5 px-1", children: [
      /* @__PURE__ */ e.jsx("span", { className: "text-[19px] font-semibold", children: b.title }),
      /* @__PURE__ */ e.jsx("span", { className: "truncate text-[15px] opacity-60", children: b.summary }),
      q[b.id] ? /* @__PURE__ */ e.jsxs("span", { className: "ml-auto shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold", style: { background: "color-mix(in srgb, var(--accent) 18%, transparent)", color: "var(--accent)" }, children: [
        "First: ",
        q[b.id]
      ] }) : null
    ] }),
    /* @__PURE__ */ e.jsx("ul", { className: Ln, style: { gridAutoRows: "68px" }, children: b.body })
  ] }, b.id)) });
  if (o)
    return /* @__PURE__ */ e.jsxs("div", { className: "flex items-start gap-6 pb-8", children: [
      /* @__PURE__ */ e.jsxs("aside", { "aria-label": "Garage", className: "sticky top-[72px] flex max-h-[calc(100vh-88px)] w-[248px] shrink-0 flex-col gap-2 overflow-y-auto [scrollbar-width:thin]", children: [
        wr("Garage"),
        s.vehicles.map((b) => {
          const H = b.id === r.id, ae = la(b, s.now);
          return /* @__PURE__ */ e.jsxs("div", { className: c("rounded-[22px] transition-colors", H && "bg-[var(--surface)] p-3"), children: [
            /* @__PURE__ */ e.jsxs(B, { variant: "ghost", onPress: () => l(b.id), "aria-pressed": H, className: "h-auto w-full min-w-0 justify-start gap-3 rounded-2xl px-2 py-2 text-left text-[var(--foreground)]", children: [
              /* @__PURE__ */ e.jsx("span", { className: "w-16 shrink-0", children: /* @__PURE__ */ e.jsx(Aa, { v: b, size: 28, stage: !0 }) }),
              /* @__PURE__ */ e.jsxs("span", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ e.jsx("span", { className: "block truncate text-[16px] font-semibold", children: b.name }),
                /* @__PURE__ */ e.jsx("span", { className: "block truncate text-[13px]", style: { color: ee[ae.tone] }, children: ae.title })
              ] })
            ] }),
            H ? /* @__PURE__ */ e.jsxs("div", { className: "mt-2 flex flex-col gap-3 px-1", children: [
              /* @__PURE__ */ e.jsx(ja, { v: b, px: 92 }),
              /* @__PURE__ */ e.jsx(pr, { v: b }),
              /* @__PURE__ */ e.jsx(fr, { r: ae, compact: !0 })
            ] }) : null
          ] }, b.id);
        })
      ] }),
      ts
    ] });
  const z = s.vehicles.indexOf(r), Ds = s.vehicles.length > 1, ie = ((He = r.charging) == null ? void 0 : He.state) === "charging";
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ e.jsxs("header", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ e.jsx("div", { className: "w-24 shrink-0", children: /* @__PURE__ */ e.jsx(ja, { v: r, px: 40 }) }),
      /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
        Ds ? /* @__PURE__ */ e.jsxs(B, { variant: "ghost", className: "h-auto min-w-0 gap-1.5 rounded-xl px-0 text-left text-[var(--foreground)] data-[hovered=true]:bg-transparent", onPress: () => l(s.vehicles[(z + 1) % s.vehicles.length].id), "aria-label": `${r.name}: switch to ${s.vehicles[(z + 1) % s.vehicles.length].name}`, children: [
          /* @__PURE__ */ e.jsx("span", { className: "truncate text-[24px] font-semibold tracking-[-0.03em]", children: r.name }),
          /* @__PURE__ */ e.jsx(N, { icon: cn, size: 18, className: "shrink-0 opacity-60" })
        ] }) : /* @__PURE__ */ e.jsx("p", { className: "truncate text-[24px] font-semibold tracking-[-0.03em]", children: r.name }),
        /* @__PURE__ */ e.jsx("p", { className: "truncate text-[14px] font-semibold", style: { color: ee[h.tone] }, children: h.title }),
        /* @__PURE__ */ e.jsx("p", { className: "truncate text-[12px] opacity-60", children: h.detail })
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("nav", { "aria-label": "On this page", className: "sticky top-0 z-10 -mx-4 flex gap-2 overflow-x-auto bg-[var(--background)]/85 px-4 py-2 backdrop-blur-md [scrollbar-width:none]", children: A.map((b) => /* @__PURE__ */ e.jsx(B, { size: "sm", variant: "secondary", onPress: () => ke(b.id), className: "h-8 shrink-0 rounded-full px-3 text-[13px]", children: b.title }, b.id)) }),
    ts,
    /* @__PURE__ */ e.jsxs("div", { className: "sticky bottom-[88px] z-10 -mx-1 mt-2 flex items-center gap-2 rounded-full bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] py-2 pl-4 pr-2 shadow-lg backdrop-blur-md", children: [
      /* @__PURE__ */ e.jsx("span", { className: "size-2.5 shrink-0 rounded-full", style: { background: ee[h.tone] } }),
      /* @__PURE__ */ e.jsx("p", { className: "min-w-0 flex-1 truncate text-[14px] font-semibold", children: h.title }),
      r.security.locked !== null ? /* @__PURE__ */ e.jsx(Sa, { name: r.name, locked: !!r.security.locked, available: U(r, r.security.locked ? "unlock" : "lock"), onLock: () => m({ type: "lock" }), onUnlock: () => m({ type: "unlock" }), compact: !0 }) : null,
      r.climate && U(r, "climate") ? /* @__PURE__ */ e.jsx(B, { isIconOnly: !0, size: "sm", variant: r.climate.running ? "primary" : "secondary", "aria-label": r.climate.running ? "Stop remote start" : "Remote start", "aria-pressed": r.climate.running, onPress: () => m({ type: "climate", on: !r.climate.running }), className: "size-9 min-w-0 rounded-full", children: /* @__PURE__ */ e.jsx(N, { icon: Ma, size: 16 }) }) : null,
      (ls = r.charging) != null && ls.plugged && U(r, ie ? "charge-pause" : "charge-start") ? /* @__PURE__ */ e.jsx(B, { isIconOnly: !0, size: "sm", variant: ie ? "primary" : "secondary", "aria-label": ie ? "Pause charging" : "Start charging", "aria-pressed": ie, onPress: () => m({ type: "charge", on: !ie }), className: "size-9 min-w-0 rounded-full", children: /* @__PURE__ */ e.jsx(N, { icon: ie ? et : dt, size: 16 }) }) : null
    ] })
  ] });
}
const kr = $.createContext(null);
function ba({ width: s }) {
  const t = s < 640, n = s >= 1e3;
  return /* @__PURE__ */ e.jsxs("div", { "aria-busy": "true", "aria-label": "Loading vehicles", className: "flex flex-col gap-5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ e.jsx(Ue, { className: "h-10 w-32 rounded-full" }),
      /* @__PURE__ */ e.jsx(Ue, { className: "h-10 w-28 rounded-full" })
    ] }),
    /* @__PURE__ */ e.jsx(Ue, { className: "rounded-[28px]", style: { height: t ? 260 : 220 } }),
    /* @__PURE__ */ e.jsx("div", { className: "grid gap-4", style: { gridTemplateColumns: `repeat(${n ? 3 : t ? 1 : 2}, minmax(0, 1fr))` }, children: Array.from({ length: n ? 3 : 2 }, (a, l) => /* @__PURE__ */ e.jsx(Ue, { className: "h-64 rounded-[26px]" }, l)) }),
    /* @__PURE__ */ e.jsx(Ue, { className: "rounded-[26px]", style: { height: t ? 480 : 340 } })
  ] });
}
function vr({ haUrl: s }) {
  return /* @__PURE__ */ e.jsxs("section", { "aria-label": "No vehicles", className: "pro-surface flex flex-col items-center gap-4 rounded-[32px] px-6 py-14 text-center", children: [
    /* @__PURE__ */ e.jsx("span", { className: "pro-soft grid size-16 place-items-center rounded-[22px]", children: /* @__PURE__ */ e.jsx(N, { icon: dn, size: 30 }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "max-w-md", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "text-[26px] font-light tracking-tight", children: "No vehicles yet" }),
      /* @__PURE__ */ e.jsx("p", { className: "mt-2 text-[15px] text-muted", children: "Add your car or e-bike’s integration in Home Assistant. FordPass and Cowboy show everything here: charge, controls, where it is, trips and condition." }),
      /* @__PURE__ */ e.jsx("p", { className: "mt-2 text-sm text-muted", children: "Other makes appear too when their integration reports a battery level and a range; their own controls come with their adapter." })
    ] }),
    s ? /* @__PURE__ */ e.jsxs(B, { variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => window.open(`${s.replace(/\/$/, "")}/config/integrations/dashboard`, "_blank", "noopener,noreferrer"), children: [
      /* @__PURE__ */ e.jsx(N, { icon: Wn, size: 16 }),
      "Add an integration in Home Assistant"
    ] }) : null
  ] });
}
function Cr({ lastSeen: s, onRetry: t, children: n }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ e.jsxs(Ve, { status: "danger", className: "items-center rounded-[22px]", children: [
      /* @__PURE__ */ e.jsx(Ve.Indicator, { children: /* @__PURE__ */ e.jsx(N, { icon: I, size: 18 }) }),
      /* @__PURE__ */ e.jsxs(Ve.Content, { children: [
        /* @__PURE__ */ e.jsx(Ve.Title, { children: "Can’t reach Home Assistant" }),
        /* @__PURE__ */ e.jsxs(Ve.Description, { children: [
          s ? `Showing what your vehicles last reported, at ${re(s)}.` : "Your vehicles will appear once it’s back.",
          " The controls are paused until then."
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs(B, { size: "sm", variant: "danger", className: "shrink-0 gap-1.5 rounded-full", onPress: t, children: [
        /* @__PURE__ */ e.jsx(N, { icon: Tn, size: 15 }),
        "Retry"
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("div", { "aria-disabled": "true", inert: !0, className: "pointer-events-none opacity-55 grayscale-[35%]", children: n })
  ] });
}
function Br() {
  const { home: s, act: t, loading: n, notSetUp: a, offline: l, lastSeen: r, pictures: i } = _n(), o = hn({ width: 375, height: 0 }), h = o.width, m = us((y) => y.serverUrl), p = () => {
    const y = Ze.getCurrentUrl(), w = Ze.getCurrentToken();
    y && w && Ze.connect(y, w, !0);
  }, f = /* @__PURE__ */ e.jsx(kr.Provider, { value: i, children: /* @__PURE__ */ e.jsx(Nr, { home: s, width: h, act: t }) });
  return /* @__PURE__ */ e.jsx("div", { ref: o.ref, className: "min-w-0", children: /* @__PURE__ */ e.jsx("div", { children: n ? /* @__PURE__ */ e.jsx(ba, { width: h }) : l ? /* @__PURE__ */ e.jsx(Cr, { lastSeen: r, onRetry: p, children: s.vehicles.length ? f : /* @__PURE__ */ e.jsx(ba, { width: h }) }) : a ? /* @__PURE__ */ e.jsx(vr, { haUrl: m }) : f }) });
}
export {
  Br as default
};
