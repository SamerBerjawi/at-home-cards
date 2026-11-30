import { b8 as U, d0 as ie, e8 as Ut, b as Se, d as Vt, r as f, ah as Gt, j as n, a5 as D, a as h, br as Pe, aE as Q, e9 as Zt, c as R, ea as tt, e3 as Ae, eb as qt, ec as Qt, ed as Jt, A as nt, bK as Fe, by as Ue, U as He, z as be, aw as Kt, E as st } from "./cards-uD8TN-5a.js";
import { u as Yt } from "./pageHeaderContext-D1F2P7uM.js";
import { q as ot, s as rt, g as Xt } from "./haStatisticsStorage-CEoEjCVT.js";
import { readRouter as at, readAdGuard as it, readSpeedTest as lt, routerPresence as Et, routerEvents as en } from "./network-BxL332VM.js";
import { f as se, C as w, U as ct, k as Te, F as ee, T as I, S as X, N as xe, e as A, b as Ve, A as oe, w as tn, a as Ge, d as me, L as Ze, i as nn, W as sn, P as on, g as rn, h as an } from "./LineChart-BiZlnZZc.js";
import { A as ln } from "./AreaChart-Dsl2jVmk.js";
import { s as dt } from "./BandDial-Bxs5PUQg.js";
import { F as V } from "./FilterIcon-B4zeuCFA.js";
import { D as ge, R as y, a as cn, A as dn, U as Ie } from "./storageKit-D48PFfro.js";
import { T as re } from "./Timer01Icon-DMwmsOfN.js";
import { P as un } from "./PackageIcon-BI2ehaJ5.js";
import { S as le } from "./index-CXC0BPL8.js";
import { R as _e } from "./Refresh01Icon-C62dr1gI.js";
import { D as pn } from "./Delete02Icon-CdrNWcOz.js";
import { P as qe } from "./PinIcon-CihPhBp_.js";
import { R as G, L as Qe } from "./Router01Icon-Dl5zqUc1.js";
import { C as hn } from "./CpuIcon-4_8a6xVT.js";
import { C as ut } from "./Clock01Icon-C3kZ5xpy.js";
import { g as xn } from "./GaugeChart-C2TwDs0s.js";
import { S as pt } from "./Settings02Icon-dh5clwb3.js";
import { R as mn } from "./RefreshIcon-CI2wbMT6.js";
const gn = [
  ["path", { d: "M12 19C10.1793 19 8.63149 19.8722 8.06509 21.033C7.82107 21.5331 8.30096 22 8.87606 22H15.1239C15.699 22 16.1789 21.5331 15.9349 21.033C15.3685 19.8722 13.8207 19 12 19Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 16L11.9883 19", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M12.0001 16C15.3341 16 16.8193 12.6958 17.481 9.47415C17.8181 7.83255 17.9415 6.07048 17.9866 4.49139C17.992 4.30176 17.9963 4.11477 17.9997 3.93095C18.0194 2.86463 17.1162 2.00002 16.0093 2.00002L7.99052 2C6.88381 2 5.98074 2.86438 6.00031 3.93054C6.00358 4.10833 6.00768 4.28907 6.01283 4.47231C6.05734 6.05627 6.18024 7.82593 6.51875 9.47415C7.18043 12.6958 8.66606 16 12.0001 16Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M18 4.5L19.4447 4.68748C20.9062 4.87714 22 6.122 22 7.59578C22 8.99373 21.0133 10.1973 19.6425 10.4715L17.5 11", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M6 4.5L4.55527 4.68748C3.09375 4.87714 2 6.122 2 7.59578C2 8.99373 2.98673 10.1973 4.35754 10.4715L6.5 11", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], ht = [
  ["path", { d: "M10 16C10.4561 16.6072 11.1822 17 12 17C12.8178 17 13.5439 16.6072 14 16", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M15.625 11.258V11.611M8.375 11.258V11.611M8.75 11.5C8.75 11.2239 8.58211 11 8.375 11C8.16789 11 8 11.2239 8 11.5C8 11.7761 8.16789 12 8.375 12C8.58211 12 8.75 11.7761 8.75 11.5ZM16 11.5C16 11.2239 15.8321 11 15.625 11C15.4179 11 15.25 11.2239 15.25 11.5C15.25 11.7761 15.4179 12 15.625 12C15.8321 12 16 11.7761 16 11.5Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M3.1856 10.1728C2.48694 10.4846 2 11.1855 2 12C2 12.8145 2.48694 13.5154 3.1856 13.8272C4.02998 17.9217 7.6555 21 12 21C16.3445 21 19.97 17.9217 20.8144 13.8272C21.5131 13.5154 22 12.8145 22 12C22 11.1855 21.5131 10.4846 20.8144 10.1728C19.97 6.07831 16.3445 3 12 3C7.6555 3 4.02998 6.07831 3.1856 10.1728Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M12 3C14 3 15.5 4.26953 15.5 5.71181C15.5 6.64505 15.0282 8 13.5 8C12.6809 8 12.1578 7.39447 12 7", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], xt = [
  ["path", { d: "M2.99969 17.0002C2.99969 17.9302 2.99969 18.3952 3.10192 18.7767C3.37932 19.8119 4.18796 20.6206 5.22324 20.898C5.60474 21.0002 6.06972 21.0002 6.99969 21.0002L16.9997 21.0002C17.9297 21.0002 18.3947 21.0002 18.7762 20.898C19.8114 20.6206 20.6201 19.8119 20.8975 18.7767C20.9997 18.3952 20.9997 17.9302 20.9997 17.0002", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16.4998 11.5002C16.4998 11.5002 13.1856 16.0002 11.9997 16.0002C10.8139 16.0002 7.49976 11.5002 7.49976 11.5002M11.9997 15.0002V3.00016", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], mt = [
  ["path", { d: "M16 4H8C5.17157 4 3.75736 4 2.87868 4.87868C2 5.75736 2 7.17157 2 10V12.5C2 13.8978 2 14.5967 2.22836 15.1481C2.53284 15.8831 3.11687 16.4672 3.85195 16.7716C4.40326 17 5.10218 17 6.5 17L7.20092 17.8411C8.08561 18.9027 8.52795 19.4335 9.13266 19.7168C9.73737 20 10.4283 20 11.8102 20H12.1898C13.5717 20 14.2626 20 14.8673 19.7168C15.4721 19.4335 15.9144 18.9027 16.7991 17.8411L17.5 17C18.8978 17 19.5967 17 20.1481 16.7716C20.8831 16.4672 21.4672 15.8831 21.7716 15.1481C22 14.5967 22 13.8978 22 12.5V10C22 7.17157 22 5.75736 21.1213 4.87868C20.2426 4 18.8284 4 16 4Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6 8V11", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M10 8V11", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M14 8V11", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M18 8V11", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }]
], K = [
  ["path", { d: "M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M20 5.69899C19.0653 5.76636 17.8681 6.12824 17.0379 7.20277C15.5385 9.14361 14.039 9.30556 13.0394 8.65861C11.5399 7.6882 12.8 6.11636 11.0401 5.26215C9.89313 4.70542 9.73321 3.19045 10.3716 2", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M2 11C2.7625 11.6621 3.83046 12.2682 5.08874 12.2682C7.68843 12.2682 8.20837 12.7649 8.20837 14.7518C8.20837 16.7387 8.20837 16.7387 8.72831 18.2288C9.06651 19.1981 9.18472 20.1674 8.5106 21", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M22 13.4523C21.1129 12.9411 20 12.7308 18.8734 13.5405C16.7177 15.0898 15.2314 13.806 14.5619 15.0889C13.5765 16.9775 17.0957 17.5711 14 22", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], gt = [
  ["path", { d: "M9.89128 7.55559C9.34109 7.8715 7.89853 8.51654 8.77715 9.32371C9.20634 9.71801 9.68436 10 10.2853 10H13.7147C14.3156 10 14.7937 9.71801 15.2229 9.32371C16.1015 8.51654 14.6589 7.8715 14.1087 7.55559C12.8185 6.8148 11.1815 6.8148 9.89128 7.55559Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13.5 3.5C13.5 4.32843 12.8284 5 12 5C11.1716 5 10.5 4.32843 10.5 3.5C10.5 2.67157 11.1716 2 12 2C12.8284 2 13.5 2.67157 13.5 3.5Z", stroke: "currentColor", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M16.3913 19.5556C15.8411 19.8715 14.3985 20.5165 15.2771 21.3237C15.7063 21.718 16.1844 22 16.7853 22H20.2147C20.8156 22 21.2937 21.718 21.7229 21.3237C22.6015 20.5165 21.1589 19.8715 20.6087 19.5556C19.3185 18.8148 17.6815 18.8148 16.3913 19.5556Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M20 15.5C20 16.3284 19.3284 17 18.5 17C17.6716 17 17 16.3284 17 15.5C17 14.6716 17.6716 14 18.5 14C19.3284 14 20 14.6716 20 15.5Z", stroke: "currentColor", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M3.39128 19.5556C2.84109 19.8715 1.39853 20.5165 2.27715 21.3237C2.70634 21.718 3.18436 22 3.78534 22H7.21466C7.81564 22 8.29366 21.718 8.72285 21.3237C9.60147 20.5165 8.15891 19.8715 7.60872 19.5556C6.31854 18.8148 4.68146 18.8148 3.39128 19.5556Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M7 15.5C7 16.3284 6.32843 17 5.5 17C4.67157 17 4 16.3284 4 15.5C4 14.6716 4.67157 14 5.5 14C6.32843 14 7 14.6716 7 15.5Z", stroke: "currentColor", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M12 13V15.5M12 15.5L14.5 17M12 15.5L9.5 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "6" }]
], ft = [
  ["path", { d: "M3 12.4896V15C3 18.2998 3 19.9497 4.02513 20.9749C5.05025 22 6.70017 22 10 22H14C17.2998 22 18.9497 22 19.9749 20.9749C21 19.9497 21 18.2998 21 15V12.4896C21 10.8083 21 9.96773 20.6441 9.24005C20.2882 8.51237 19.6247 7.99628 18.2976 6.96411L16.2976 5.40855C14.2331 3.80285 13.2009 3 12 3C10.7991 3 9.76689 3.80285 7.70242 5.40855L5.70241 6.96411C4.37533 7.99628 3.71179 8.51237 3.3559 9.24005C3 9.96773 3 10.8083 3 12.4896Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M9.5 14.8647C10.2106 14.2981 11.0929 13.9904 12.0018 13.9922C12.9106 13.994 13.7917 14.3053 14.5 14.8747M12 18H12.01M7 11.755C8.4189 10.619 10.1824 10 12 10C13.8176 10 15.5811 10.619 17 11.755", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], kt = [
  ["path", { d: "M8.99982 17.75H14.9998V18.75C14.9998 20.4069 13.6567 21.75 11.9998 21.75C10.343 21.75 8.99982 20.4069 8.99982 18.75V17.75Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.4999 9.25C18.4999 11.2841 17.7019 12.7372 16.7278 13.9223C16.0414 14.7574 15.6981 15.1749 15.5397 15.5091C15.3813 15.8432 15.3026 16.2369 15.1451 17.0241L14.9999 17.75H8.99994L8.73649 16.4327C8.62453 15.8729 8.56855 15.593 8.44739 15.3519C8.32624 15.1108 8.10619 14.8668 7.66608 14.3788C6.52285 13.1112 5.49994 11.553 5.49994 9.25C5.49994 5.39531 8.13395 2.25 11.9999 2.25C15.8659 2.25 18.4999 5.39531 18.4999 9.25Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M8.55237 8.24942C8.77971 6.88805 9.74194 5.78703 11.0011 5.39935", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M21.4989 13.6115L20.7854 13.3181M21.4988 3.31989L20.7852 3.61319M2.5011 13.7486L3.21463 13.4553M2.50122 3.45705L3.21476 3.75035", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], fn = [
  ["path", { d: "M8.00002 8C8.00002 7.42459 8.00002 7.17765 8.04465 6.92457C8.21993 5.93047 8.89355 5.09255 9.83302 4.70001C10.0723 4.60003 10.3559 4.53526 10.9232 4.40573L13.6508 3.78286C17.0405 3.00882 18.7353 2.6218 19.8677 3.51317C21 4.40454 21 6.1257 21 9.56803L21 14.432C21 17.8743 21 19.5955 19.8676 20.4868C18.7353 21.3782 17.0405 20.9912 13.6508 20.2171L10.9232 19.5943C10.3559 19.4647 10.0723 19.4 9.833 19.3C8.89353 18.9074 8.21991 18.0695 8.04462 17.0754C8 16.8224 8 16.5754 8 16", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M13 9C13 9 16 11.2095 16 12C16 12.7906 13 15 13 15M15.5 12H3", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], kn = [
  ["path", { d: "M15.5 8.04045C15.4588 6.87972 15.3216 6.15451 14.8645 5.58671C14.2114 4.77536 13.0944 4.52064 10.8605 4.01121L9.85915 3.78286C6.4649 3.00882 4.76777 2.6218 3.63388 3.51317C2.5 4.40454 2.5 6.1257 2.5 9.56803V14.432C2.5 17.8743 2.5 19.5955 3.63388 20.4868C4.76777 21.3782 6.4649 20.9912 9.85915 20.2171L10.8605 19.9888C13.0944 19.4794 14.2114 19.2246 14.8645 18.4133C15.3216 17.8455 15.4588 17.1203 15.5 15.9595", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.5 9.01172C18.5 9.01172 21.5 11.2212 21.5 12.0117C21.5 12.8023 18.5 15.0117 18.5 15.0117M21 12.0117H8.49998", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], jt = [
  ["path", { d: "M12.8809 7.01656L17.6538 8.28825M11.8578 10.8134L14.2442 11.4492M11.9765 17.9664L12.9311 18.2208C15.631 18.9401 16.981 19.2998 18.0445 18.6893C19.108 18.0787 19.4698 16.7363 20.1932 14.0516L21.2163 10.2548C21.9398 7.57005 22.3015 6.22768 21.6875 5.17016C21.0735 4.11264 19.7235 3.75295 17.0235 3.03358L16.0689 2.77924C13.369 2.05986 12.019 1.70018 10.9555 2.31074C9.89196 2.9213 9.53023 4.26367 8.80678 6.94841L7.78366 10.7452C7.0602 13.4299 6.69848 14.7723 7.3125 15.8298C7.92652 16.8874 9.27651 17.2471 11.9765 17.9664Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 20.9462L11.0477 21.2055C8.35403 21.939 7.00722 22.3057 5.94619 21.6832C4.88517 21.0607 4.52429 19.692 3.80253 16.9546L2.78182 13.0833C2.06006 10.3459 1.69918 8.97718 2.31177 7.89892C2.84167 6.96619 4 7.00015 5.5 7.00003", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
], jn = [
  ["path", { d: "M18 22H6C4.11438 22 3.17157 22 2.58579 21.4142C2 20.8284 2 19.8856 2 18C2 16.1144 2 15.1716 2.58579 14.5858C3.17157 14 4.11438 14 6 14H18C19.8856 14 20.8284 14 21.4142 14.5858C22 15.1716 22 16.1144 22 18C22 19.8856 22 20.8284 21.4142 21.4142C20.8284 22 19.8856 22 18 22Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M14 14V6.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M20.2755 10.5C22.5748 8.15279 22.5748 4.34721 20.2755 2M17.5 7.66667C18.2664 6.88426 18.2664 5.61574 17.5 4.83333", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M10.125 18H10M10.25 18C10.25 18.1381 10.1381 18.25 10 18.25C9.86193 18.25 9.75 18.1381 9.75 18C9.75 17.8619 9.86193 17.75 10 17.75C10.1381 17.75 10.25 17.8619 10.25 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M14.125 18H14M14.25 18C14.25 18.1381 14.1381 18.25 14 18.25C13.8619 18.25 13.75 18.1381 13.75 18C13.75 17.8619 13.8619 17.75 14 17.75C14.1381 17.75 14.25 17.8619 14.25 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M6.125 18H6M6.25 18C6.25 18.1381 6.13807 18.25 6 18.25C5.86193 18.25 5.75 18.1381 5.75 18C5.75 17.8619 5.86193 17.75 6 17.75C6.13807 17.75 6.25 17.8619 6.25 18Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }]
], te = [
  ["path", { d: "M18.7088 3.49534C16.8165 2.55382 14.5009 2 12 2C9.4991 2 7.1835 2.55382 5.29116 3.49534C4.36318 3.95706 3.89919 4.18792 3.4496 4.91378C3 5.63965 3 6.34248 3 7.74814V11.2371C3 16.9205 7.54236 20.0804 10.173 21.4338C10.9067 21.8113 11.2735 22 12 22C12.7265 22 13.0933 21.8113 13.8269 21.4338C16.4576 20.0804 21 16.9205 21 11.2371L21 7.74814C21 6.34249 21 5.63966 20.5504 4.91378C20.1008 4.18791 19.6368 3.95706 18.7088 3.49534Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M10 10V8.5C10 7.39543 10.8954 6.5 12 6.5C13.1046 6.5 14 7.39543 14 8.5V10", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M14 10H10C9.17157 10 8.5 10.6716 8.5 11.5V13C8.5 13.8284 9.17157 14.5 10 14.5H14C14.8284 14.5 15.5 13.8284 15.5 13V11.5C15.5 10.6716 14.8284 10 14 10Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], Ct = [
  ["path", { d: "M21 11.1835V8.28041C21 6.64041 21 5.82041 20.5959 5.28541C20.1918 4.75042 19.2781 4.49068 17.4507 3.97122C16.2022 3.61632 15.1016 3.18875 14.2223 2.79841C13.0234 2.26622 12.424 2.00012 12 2.00012C11.576 2.00012 10.9766 2.26622 9.77771 2.79841C8.89839 3.18875 7.79784 3.61632 6.54933 3.97122C4.72193 4.49068 3.80822 4.75042 3.40411 5.28541C3 5.82041 3 6.64041 3 8.28041V11.1835C3 16.8086 8.06277 20.1836 10.594 21.5195C11.2011 21.8399 11.5046 22.0001 12 22.0001C12.4954 22.0001 12.7989 21.8399 13.406 21.5195C15.9372 20.1836 21 16.8086 21 11.1835Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12 16.0001C12.1396 16.0001 12.2694 15.9365 12.5289 15.8093L14.6152 14.7869C15.5384 14.3345 16 14.1083 16 13.7501V9.25012M12 16.0001C11.8604 16.0001 11.7306 15.9365 11.4711 15.8093L9.38478 14.7869C8.4616 14.3345 8 14.1083 8 13.7501V9.25012M12 16.0001V11.5001M8 9.25012C8 9.60834 8.46159 9.83454 9.38478 10.2869L11.4711 11.3093C11.7306 11.4365 11.8604 11.5001 12 11.5001C12.1396 11.5001 12.2694 11.4365 12.5289 11.3093L14.6152 10.2869C15.5384 9.83454 16 9.60834 16 9.25012C16 8.89191 15.5384 8.6657 14.6152 8.2133L12.5289 7.19092C12.2694 7.06372 12.1396 7.00012 12 7.00012C11.8604 7.00012 11.7306 7.06372 11.4711 7.19092L9.38478 8.2133C8.46159 8.6657 8 8.89191 8 9.25012Z", stroke: "currentColor", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], $e = [
  ["path", { d: "M5 10L5 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5.80844 9.28111C5.43534 9.76037 5.2488 10 5 10C4.7512 10 4.56466 9.76037 4.19156 9.28112L3.44578 8.32312C2.37255 6.94451 1.83594 6.25521 2.04429 5.68812C2.06552 5.63034 2.0916 5.57458 2.12224 5.52145C2.423 5 3.282 5 5 5C6.718 5 7.577 5 7.87776 5.52145C7.9084 5.57458 7.93448 5.63034 7.95571 5.68812C8.16406 6.25521 7.62745 6.94451 6.55422 8.32312L5.80844 9.28111Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9 14V19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M13 11L13 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M17 10L17 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M21 7L21 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "5" }]
], bt = [
  ["path", { d: "M6 10L6 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M6.80844 9.28111C6.43534 9.76037 6.2488 10 6 10C5.7512 10 5.56466 9.76037 5.19156 9.28112L4.44578 8.32312C3.37255 6.94451 2.83594 6.25521 3.04429 5.68812C3.06552 5.63034 3.0916 5.57458 3.12224 5.52145C3.423 5 4.282 5 6 5C7.718 5 8.577 5 8.87776 5.52145C8.9084 5.57458 8.93448 5.63034 8.95571 5.68812C9.16406 6.25521 8.62745 6.94451 7.55422 8.32312L6.80844 9.28111Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M10 13V19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M13 19L14 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M17 19L18 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M21 19L22 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "5" }]
], wt = [
  ["path", { d: "M5 10L5 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M5.80844 9.28111C5.43534 9.76037 5.2488 10 5 10C4.7512 10 4.56466 9.76037 4.19156 9.28112L3.44578 8.32312C2.37255 6.94451 1.83594 6.25521 2.04429 5.68812C2.06552 5.63034 2.0916 5.57458 2.12224 5.52145C2.423 5 3.282 5 5 5C6.718 5 7.577 5 7.87776 5.52145C7.9084 5.57458 7.93448 5.63034 7.95571 5.68812C8.16406 6.25521 7.62745 6.94451 6.55422 8.32312L5.80844 9.28111Z", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M9 13V19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M13 11L13 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M17 10L17 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "4" }],
  ["path", { d: "M21 19L22 19", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "5" }]
], yt = [
  ["path", { d: "M2.99994 17C2.99994 17.93 2.99994 18.395 3.10216 18.7765C3.37956 19.8117 4.18821 20.6204 5.22348 20.8978C5.60498 21 6.06997 21 6.99994 21L16.9999 21C17.9299 21 18.3949 21 18.7764 20.8978C19.8117 20.6204 20.6203 19.8117 20.8977 18.7765C20.9999 18.395 20.9999 17.93 20.9999 17", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M16.5 7.49993C16.5 7.49993 13.1858 2.99997 12 2.99996C10.8141 2.99995 7.50002 7.49996 7.50002 7.49996M12 3.99996V16", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }]
], fe = [
  ["path", { d: "M3 20.5002C3.28417 16.8058 6.3 13.7193 10.0008 13.5379C10.3134 13.5226 10.6446 13.5097 11 13.5L11.995 13.5663C12.6939 13.6129 13.3665 13.7543 14 13.9777", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18 15.5V21.5M21 18.5L15 18.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "11", cy: "6.5", r: "4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], Nt = [
  ["path", { d: "M11.993 13.5646L10.998 13.4983C10.6426 13.508 10.3113 13.5209 9.99881 13.5362C6.29798 13.7176 3.28216 16.8041 2.99799 20.4985", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M19.498 16.9983V15.4983C19.498 14.3937 18.6026 13.4983 17.498 13.4983C16.3934 13.4983 15.498 14.3937 15.498 15.4983V16.9983M19.498 16.9983H19.998C20.5503 16.9983 20.998 17.446 20.998 17.9983V20.4983C20.998 21.0506 20.5503 21.4983 19.998 21.4983H14.998C14.4457 21.4983 13.998 21.0506 13.998 20.4983V17.9983C13.998 17.446 14.4457 16.9983 14.998 16.9983H15.498M19.498 16.9983H15.498", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["circle", { cx: "10.998", cy: "6.49829", r: "4", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }]
], Y = [
  ["path", { d: "M8.25 14.5C10.25 12.5 13.75 12.5 15.75 14.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.5 11.5C14.7324 8.16667 9.5 8.16667 5.5 11.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M2 8.5C8.31579 3.16669 15.6842 3.16668 22 8.49989", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["circle", { cx: "12", cy: "18", r: "1.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], De = [
  ["path", { d: "M8.5 14.5C9.62137 13.3944 10.9643 12.887 12.5 13.0212", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18.5 11.5C17.0073 10.1794 15.2848 9.27433 13.5 9.00012", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M5.5 11.4999C6.59299 10.5891 7.778 9.91296 9 9.49989", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M22 8.49989C18.0717 5.18273 13.7362 3.92879 9.5 4.73808", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }],
  ["path", { d: "M2 8.5C3.22409 7.46632 4.5 6.5 5.5 6", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "4" }],
  ["circle", { cx: "12", cy: "18", r: "1.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "5" }],
  ["path", { d: "M2 2L22 22", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "6" }]
];
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Home Assistant AdGuard Statistics Service
 * Ingests live telemetry directly from the 4 native AdGuard Home sensors:
 * - sensor.adguard_home_dns_queries
 * - sensor.adguard_home_dns_queries_blocked
 * - sensor.adguard_home_safe_browsing_blocked
 * - sensor.adguard_home_parental_control_blocked
 * 
 * Queries Home Assistant recorder statistics and historical state changes.
 * Zero hardcoded metrics and zero synthetic reverse calculations.
 */
const ce = {
  total: "sensor.adguard_home_dns_queries",
  blocked: "sensor.adguard_home_dns_queries_blocked",
  safeBrowsing: "sensor.adguard_home_safe_browsing_blocked",
  parental: "sensor.adguard_home_parental_control_blocked"
};
function Oe(e) {
  const t = /* @__PURE__ */ new Date();
  let s = 24, o = "hour";
  switch (e) {
    case "24H":
    case "1D":
      s = 24, o = "hour";
      break;
    case "7D":
    case "1W":
      s = 168, o = "hour";
      break;
    case "30D":
    case "1M":
      s = 720, o = "day";
      break;
    case "90D":
    case "3M":
    default:
      s = 2160, o = "day";
      break;
  }
  const i = o === "hour" ? 3600 * 1e3 : 24 * 3600 * 1e3, r = new Date(t.getTime() - s * 3600 * 1e3).toISOString(), l = t.toISOString();
  return { startTime: r, endTime: l, period: o, totalHours: s, stepMs: i };
}
function Cn(e, t = 0) {
  if (typeof e == "number") return isNaN(e) ? t : e;
  if (typeof e == "string") {
    const s = e.replace(/[^0-9.-]/g, ""), o = parseFloat(s);
    return isNaN(o) ? t : o;
  }
  return t;
}
const de = /* @__PURE__ */ new Map(), bn = 24;
function ue(e, t) {
  const o = /* @__PURE__ */ new Map();
  for (const l of e || []) {
    const a = Ut(l.start), c = typeof l.mean == "number" ? l.mean : typeof l.state == "number" ? l.state : null;
    !isNaN(a) && c !== null && !isNaN(c) && o.set(Math.floor(a / 36e5) * 36e5, c);
  }
  const i = /* @__PURE__ */ new Map();
  let r = null;
  for (const l of t) {
    const a = o.get(l);
    if (a !== void 0) {
      if (r !== null) {
        const c = r / bn;
        i.set(l, Math.max(0, a - r + c));
      }
      r = a;
    }
  }
  return i;
}
function pe(e, t, s) {
  if (s <= 3600 * 1e3) return e;
  const o = /* @__PURE__ */ new Map();
  for (const [i, r] of e) {
    const l = Math.floor(i / s) * s;
    o.set(l, (o.get(l) || 0) + r);
  }
  return o;
}
function he(e, t, s) {
  const o = /* @__PURE__ */ new Map();
  if (!e || e.length === 0) return o;
  const i = e.map((l) => ({ time: l.timestamp, value: Cn(l.state, NaN) })).filter((l) => !isNaN(l.time) && !isNaN(l.value)).sort((l, a) => l.time - a.time);
  if (i.length === 0) return o;
  let r = i[0].value;
  for (let l = 0; l < t.length; l++) {
    const a = t[l], c = a + s, d = i.filter((p) => p.time >= a && p.time < c);
    if (d.length >= 2) {
      const p = d[0].value, m = d[d.length - 1].value, x = m >= p ? m - p : m;
      o.set(a, Math.max(0, x)), r = m;
    } else if (d.length === 1) {
      const p = d[0].value, m = p >= r ? p - r : p;
      o.set(a, Math.max(0, m)), r = p;
    } else {
      const p = i.filter((m) => m.time < c);
      if (p.length > 0) {
        const m = p[p.length - 1].value, x = m >= r ? m - r : 0;
        o.set(a, Math.max(0, x)), r = m;
      } else
        o.set(a, 0);
    }
  }
  return o;
}
async function wn(e) {
  try {
    const t = await fetch("/api/adguard/stats", { headers: await Xt(), signal: AbortSignal.timeout(1e4) });
    if (!t.ok) return null;
    const s = await t.json(), o = s.dns_queries;
    if (!Array.isArray(o) || o.length === 0) return null;
    const i = s.time_units === "days" ? 24 * 3600 * 1e3 : 3600 * 1e3, { totalHours: r } = Oe(e), l = Math.max(1, Math.round(r * 3600 * 1e3 / i)), a = o.length, c = Math.max(0, a - l), d = Date.now(), p = (x, C) => Number(x == null ? void 0 : x[C]) || 0, m = [];
    for (let x = c; x < a; x++)
      m.push({
        date: new Date(d - (a - 1 - x) * i),
        totalQueries: p(o, x),
        blockedQueries: p(s.blocked_filtering, x),
        safeBrowsingBlocked: p(s.replaced_safebrowsing, x),
        parentalBlocked: p(s.replaced_parental, x)
      });
    return m;
  } catch {
    return null;
  }
}
async function yn(e, t, s) {
  const { startTime: o, endTime: i, stepMs: r } = Oe(e), l = (s == null ? void 0 : s.totalId) || ce.total, a = (s == null ? void 0 : s.blockedId) || ce.blocked, c = (s == null ? void 0 : s.safeBrowsingId) || ce.safeBrowsing, d = (s == null ? void 0 : s.parentalId) || ce.parental, p = [l, a, c, d], m = `${e}_${p.join(",")}`, x = de.get(m);
  if (x && x.expiresAt > Date.now())
    return x.data;
  const C = new Date(o).getTime(), L = new Date(i).getTime(), M = Math.floor(C / r) * r, k = Math.floor(L / r) * r, u = [];
  for (let b = M; b <= k; b += r)
    u.push(b);
  const _ = await wn(e);
  if (_)
    return de.set(m, { data: _, expiresAt: Date.now() + 6e4 }), _;
  if (U.isDemo() || U.getStatus() !== "connected")
    return Nn(e);
  try {
    const H = [];
    for (let T = Math.floor(C / 36e5) * 36e5; T <= L; T += 36e5) H.push(T);
    let N = await ot(p, o, i, "hour");
    if (N || (N = await U.sendRequest(
      "recorder/statistics_during_period",
      {
        start_time: o,
        end_time: i,
        statistic_ids: p,
        period: "hour",
        types: ["change", "sum", "mean", "state", "max", "min"]
      }
    ).catch(() => null), N && typeof N == "object" && rt(N, "hour")), N && typeof N == "object") {
      const T = pe(ue(N[l] || [], H), u, r), B = pe(ue(N[a] || [], H), u, r), Z = pe(ue(N[c] || [], H), u, r), F = pe(ue(N[d] || [], H), u, r), O = u.map((v) => ({
        date: new Date(v),
        totalQueries: Math.round(T.get(v) || 0),
        blockedQueries: Math.round(B.get(v) || 0),
        safeBrowsingBlocked: Math.round(Z.get(v) || 0),
        parentalBlocked: Math.round(F.get(v) || 0)
      }));
      if (O.some((v) => v.totalQueries > 0 || v.blockedQueries > 0 || v.safeBrowsingBlocked > 0 || v.parentalBlocked > 0))
        return de.set(m, { data: O, expiresAt: Date.now() + 6e4 }), O;
    }
  } catch (b) {
    console.debug("[haAdGuardStatistics] recorder/statistics_during_period error:", b);
  }
  try {
    const [b, H, N, T] = await Promise.all([
      ie(l, o, i),
      ie(a, o, i),
      ie(c, o, i),
      ie(d, o, i)
    ]), B = he(b, u, r), Z = he(H, u, r), F = he(N, u, r), O = he(T, u, r), v = u.map((W) => ({
      date: new Date(W),
      totalQueries: Math.round(B.get(W) || 0),
      blockedQueries: Math.round(Z.get(W) || 0),
      safeBrowsingBlocked: Math.round(F.get(W) || 0),
      parentalBlocked: Math.round(O.get(W) || 0)
    }));
    if (v.some((W) => W.totalQueries > 0 || W.blockedQueries > 0 || W.safeBrowsingBlocked > 0 || W.parentalBlocked > 0))
      return de.set(m, { data: v, expiresAt: Date.now() + 6e4 }), v;
  } catch (b) {
    console.debug("[haAdGuardStatistics] fetchLiveEntityHistory error:", b);
  }
  return u.map((b) => ({
    date: new Date(b),
    totalQueries: 0,
    blockedQueries: 0,
    safeBrowsingBlocked: 0,
    parentalBlocked: 0
  }));
}
function Nn(e, t) {
  const { totalHours: s, period: o, stepMs: i } = Oe(e), r = Date.now(), l = o === "hour" ? s : Math.round(s / 24), a = Math.floor((r - s * 3600 * 1e3) / i) * i, c = [], d = 0, p = 0;
  for (let m = 0; m < l; m++)
    c.push({
      date: new Date(a + m * i),
      totalQueries: Math.round(d / Math.max(1, l)),
      blockedQueries: Math.round(p / Math.max(1, l)),
      safeBrowsingBlocked: 0,
      parentalBlocked: 0
    });
  return c;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Home Assistant Ookla Speedtest Statistics Service
 * Ingests live recorder history via `recorder/statistics_during_period` and `history/history_during_period`
 * strictly from Home Assistant without hardcoded data in live mode.
 */
const j = {
  download: ["sensor.ookla_speedtest_download", "sensor.speedtest_download", "sensor.speedtest_download_speed"],
  upload: ["sensor.ookla_speedtest_upload", "sensor.speedtest_upload", "sensor.speedtest_upload_speed"],
  ping: ["sensor.ookla_speedtest_ping", "sensor.speedtest_ping", "sensor.speedtest_latency"],
  jitter: ["sensor.ookla_speedtest_jitter", "sensor.speedtest_jitter"]
};
function vn(e) {
  const t = /* @__PURE__ */ new Date();
  let s = 24, o = "hour";
  switch (e) {
    case "24H":
    case "1D":
      s = 24, o = "hour";
      break;
    case "7D":
    case "1W":
      s = 168, o = "day";
      break;
    case "30D":
    case "1M":
      s = 720, o = "day";
      break;
    case "90D":
    case "3M":
    default:
      s = 2160, o = "day";
      break;
  }
  const i = new Date(t.getTime() - s * 3600 * 1e3).toISOString(), r = t.toISOString();
  return { startTime: i, endTime: r, period: o, totalHours: s };
}
async function Ln(e, t) {
  const { startTime: s, endTime: o, period: i } = vn(e), r = [
    j.download[0],
    j.upload[0],
    j.ping[0],
    j.jitter[0],
    ...j.download,
    ...j.upload,
    ...j.ping,
    ...j.jitter
  ], l = Array.from(new Set(r));
  try {
    let a = await ot(l, s, o, i);
    if (a || (a = await U.sendRequest(
      "recorder/statistics_during_period",
      {
        start_time: s,
        end_time: o,
        statistic_ids: l,
        period: i,
        types: ["mean", "state", "max"]
      }
    ).catch(() => null), a && typeof a == "object" && rt(a, i)), a && typeof a == "object" && Object.keys(a).some((c) => (a[c] || []).length > 0)) {
      const c = (M) => {
        for (const k of M)
          if (a[k] && a[k].length > 0) return a[k];
        return [];
      }, d = c(t != null && t.downloadId ? [t.downloadId, ...j.download] : j.download), p = c(t != null && t.uploadId ? [t.uploadId, ...j.upload] : j.upload), m = c(t != null && t.pingId ? [t.pingId, ...j.ping] : j.ping), x = c(t != null && t.jitterId ? [t.jitterId, ...j.jitter] : j.jitter), C = /* @__PURE__ */ new Map(), L = (M, k) => {
        for (const u of M) {
          const _ = typeof u.start == "number" ? u.start : new Date(u.start).getTime();
          let $ = 0;
          u.mean !== void 0 && u.mean !== null && !isNaN(u.mean) ? $ = Number(u.mean) : u.state !== void 0 && u.state !== null && !isNaN(u.state) ? $ = Number(u.state) : u.max !== void 0 && u.max !== null && !isNaN(u.max) && ($ = Number(u.max)), C.has(_) || C.set(_, { down: 0, up: 0, ping: 0, jitter: 0 }), C.get(_)[k] = $;
        }
      };
      if (L(d, "down"), L(p, "up"), L(m, "ping"), L(x, "jitter"), C.size > 0)
        return Array.from(C.keys()).sort((k, u) => k - u).map((k) => {
          const u = C.get(k);
          return {
            date: new Date(k),
            downloadMbps: u.down,
            uploadMbps: u.up,
            pingMs: u.ping,
            jitterMs: u.jitter
          };
        });
    }
  } catch (a) {
    console.warn("[HA Statistics] Failed to query recorder/statistics_during_period for speedtest:", a);
  }
  try {
    const a = await U.sendRequest(
      "history/history_during_period",
      {
        start_time: s,
        end_time: o,
        entity_ids: l,
        minimal_response: !0,
        significant_changes_only: !1
      }
    ).catch(() => null);
    if (a && typeof a == "object") {
      const c = (M) => {
        for (const k of M)
          if (a[k] && a[k].length > 0) return a[k];
        return [];
      }, d = c(t != null && t.downloadId ? [t.downloadId, ...j.download] : j.download), p = c(t != null && t.uploadId ? [t.uploadId, ...j.upload] : j.upload), m = c(t != null && t.pingId ? [t.pingId, ...j.ping] : j.ping), x = c(t != null && t.jitterId ? [t.jitterId, ...j.jitter] : j.jitter), C = /* @__PURE__ */ new Map(), L = (M, k) => {
        for (const u of M) {
          const _ = parseFloat(u.state);
          if (isNaN(_)) continue;
          const $ = new Date(u.last_updated).getTime(), b = Math.floor($ / (900 * 1e3)) * (900 * 1e3);
          C.has(b) || C.set(b, { down: 0, up: 0, ping: 0, jitter: 0 }), C.get(b)[k] = _;
        }
      };
      if (L(d, "down"), L(p, "up"), L(m, "ping"), L(x, "jitter"), C.size > 0)
        return Array.from(C.keys()).sort((k, u) => k - u).map((k) => {
          const u = C.get(k);
          return {
            date: new Date(k),
            downloadMbps: u.down,
            uploadMbps: u.up,
            pingMs: u.ping,
            jitterMs: u.jitter
          };
        });
    }
  } catch (a) {
    console.warn("[HA Statistics] Failed to query history/history_during_period for speedtest:", a);
  }
  return null;
}
const Mn = { "1D": 24, "1W": 168, "1M": 720, "3M": 2160 }, Sn = 168;
function _n(e) {
  const { states: t, connection: s, loading: o, registry: i, devices: r, callHAService: l } = Se(
    Vt((g) => ({ states: g.rawStates, connection: g.connectionStatus, loading: g.isLoading, registry: g.rawEntityRegistry, devices: g.rawDevices, callHAService: g.callHAService }))
  ), a = f.useMemo(() => at(t, i, r), [t, i, r]), c = f.useMemo(() => it(t), [t]), d = f.useMemo(() => lt(t), [t]), [p, m] = f.useState("1D"), [x, C] = f.useState(null), [L, M] = f.useState([]), [k, u] = f.useState([]), [_, $] = f.useState(!1), b = a ? a.clients.map((g) => g.entityId).join("|") : "", H = c ? JSON.stringify(c.ids) : "", N = !!d, T = f.useCallback(async () => {
    $(!0);
    const g = Date.now();
    try {
      if (e === "router") {
        const S = g - Math.min(Mn[p], Sn) * 36e5, E = b && !U.isDemo() ? await U.sendRequest("history/history_during_period", { start_time: new Date(S).toISOString(), entity_ids: b.split("|"), minimal_response: !0, no_attributes: !0, significant_changes_only: !1 }).catch((Ft) => (console.warn("[Network] Router history failed", Ft), null)) : null;
        C(E ? { start: S, end: g, spans: Et(E, S, g) } : null);
      } else if (e === "adguard" && H) {
        const S = await yn(p, void 0, JSON.parse(H)).catch(() => []);
        M(S.some((E) => E.totalQueries || E.blockedQueries) ? S : []);
      } else e === "speed" && N && u(await Ln(p).catch(() => null) ?? []);
    } finally {
      $(!1);
    }
  }, [e, p, b, H, N]);
  f.useEffect(() => {
    T();
  }, [T]);
  const { call: B, setOptimistic: Z } = Gt(), F = f.useCallback(
    (g, S) => {
      Z(g, S ? "on" : "off"), B("switch", S ? "turn_on" : "turn_off", {}, g);
    },
    [B, Z]
  ), O = f.useCallback((g) => void B("button", "press", {}, g), [B]), v = f.useCallback(
    (g, S) => {
      a != null && a.deviceId && l("tplink_router", g, { device: a.deviceId, ...S }).catch(() => {
      });
    },
    [l, a == null ? void 0 : a.deviceId]
  ), W = f.useCallback(() => {
    var g;
    a != null && a.adminUrl && ((g = a.dataFetching) != null && g.on && F(a.dataFetching.entityId, !1), window.open(a.adminUrl, "_blank", "noopener,noreferrer"));
  }, [a == null ? void 0 : a.adminUrl, a == null ? void 0 : a.dataFetching, F]), zt = f.useCallback(() => {
    const g = d == null ? void 0 : d.run;
    g && (g.kind === "button" ? O(g.entityId) : g.kind === "ookla" ? l("ookla_speedtest", "run_speedtest", {}).catch(() => {
    }) : l("homeassistant", "update_entity", { entity_id: g.entityId }).catch(() => {
    }));
  }, [d == null ? void 0 : d.run, O, l]), Pt = f.useCallback(
    (g, S) => l("adguard", g, S).catch(() => {
    }),
    [l]
  ), Be = !!(a || c || d), Ne = s === "disconnected", ze = !Be && (o || !Ne && !(i != null && i.length));
  return { router: a, adguard: c, speed: d, range: p, setRange: m, presence: x, routerService: v, pauseForAdmin: W, runTest: zt, adguardService: Pt, adguardHistory: L, speedHistory: k, loadingHistory: _, refresh: T, toggle: F, press: O, loading: ze, notSetUp: !Be && !ze && !Ne, offline: Ne };
}
const z = (e) => e == null ? "—" : Math.round(e).toLocaleString(), P = (e) => e == null ? "—" : `${e.toFixed(e < 10 ? 1 : 0)} ms`, ke = (e, t = "Mbit/s") => e == null ? "—" : `${e.toFixed(e < 100 ? 1 : 0)} ${t}`, Wn = (e) => {
  if (e == null) return "";
  const t = Math.round((Date.now() - e) / 36e5);
  return t < 1 ? "less than an hour ago" : t < 48 ? `${t} h ago` : `${Math.round(t / 24)} days ago`;
}, q = [
  { grade: "A+", upTo: 5, tone: "success", words: "No lag under load" },
  { grade: "A", upTo: 30, tone: "success", words: "Smooth calls and games" },
  { grade: "B", upTo: 60, tone: "success", words: "Fine for most uses" },
  { grade: "C", upTo: 120, tone: "warning", words: "Calls stutter under load" },
  { grade: "D", upTo: 300, tone: "warning", words: "Lag while the line is busy" },
  { grade: "E", upTo: 600, tone: "danger", words: "Heavy lag under load" },
  { grade: "F", upTo: 1 / 0, tone: "danger", words: "Unusable under load" }
], Re = (e) => q.find((t) => t.grade === e.trim().toUpperCase()) ?? null, An = (e) => e >= 80 ? "success" : e >= 50 ? "warning" : "danger", Hn = (e) => e >= 80 ? "As promised" : e >= 50 ? "Below plan" : "Far below plan", vt = (e, t) => e != null && t != null && t > 0 ? e / (t / 100) : null, Tn = (e) => !!e.grade || e.pingDown != null || e.pingUp != null || e.jitterDown != null;
function Lt(e) {
  const [t, s] = f.useState(null);
  return { toggle: (r, l) => {
    if (l) return e.act.toggle(r.entityId, !0);
    if (r.key === "protection") return s({ id: r.entityId, title: "Turn AdGuard protection off?", body: "Every device’s DNS goes through unfiltered: ads, trackers and the threat filters stop until you turn it back on.", label: "Turn off", icon: Q, danger: !0 });
    if (r.key === "query_log") return s({ id: r.entityId, title: "Turn the query log off?", body: "AdGuard stops counting, so every AdGuard sensor in Home Assistant stops updating and this page freezes until it is back on.", label: "Turn off", icon: jt, danger: !0 });
    e.act.toggle(r.entityId, !1);
  }, dialog: /* @__PURE__ */ n.jsx(se, { ask: t, onClose: () => s(null), onConfirm: (r) => e.act.toggle(r.id, !1), page: "network" }) };
}
function In({ s: e, label: t = "Run a test" }) {
  const [s, o] = f.useState(null);
  return e.s.run ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsxs(D, { size: "sm", variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => o({ id: "run", title: "Run a speed test?", body: "It fills your internet line for about half a minute, so calls, games and streams may stutter meanwhile.", label: "Run", icon: Pe }), children: [
      /* @__PURE__ */ n.jsx(h, { icon: Pe, size: 15 }),
      t
    ] }),
    /* @__PURE__ */ n.jsx(se, { ask: s, onClose: () => o(null), onConfirm: () => e.act.run(), page: "network" })
  ] }) : null;
}
const $n = (e) => e < 50 ? "success" : e < 150 ? "warning" : "danger", Dn = (e) => e == null ? "—" : `${e.toFixed(1)}%`;
function On(e) {
  const t = e.length > 1 && +e[e.length - 1].date - +e[0].date > 1728e5;
  return e.map((s) => t ? s.date.toLocaleDateString([], { day: "numeric", month: "short" }) : s.date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
}
function Rn(e) {
  var s;
  const t = ((s = e.protection) == null ? void 0 : s.on) ?? !0;
  return { on: t, tone: t ? "success" : "danger", words: t ? "Protecting" : "Protection off", sub: t ? "Filtering DNS for the whole network" : "Every request goes through unfiltered" };
}
function Bn({ a: e }) {
  return !e.version && !e.latest ? null : /* @__PURE__ */ n.jsxs("span", { className: "flex flex-wrap items-center gap-2 text-[13px] text-muted", children: [
    /* @__PURE__ */ n.jsx(h, { icon: un, size: 14 }),
    e.version ? `AdGuard Home ${e.version}` : "AdGuard Home",
    e.latest ? /* @__PURE__ */ n.jsx(X, { tone: "warning", children: `${e.latest} available in Home Assistant` }) : null
  ] });
}
function zn({ a: e }) {
  const { a: t } = e, s = Rn(t), { toggle: o, dialog: i } = Lt(e), r = t.total != null && t.blocked != null ? t.total - t.blocked : null;
  return /* @__PURE__ */ n.jsxs(w, { title: "AdGuard Home", icon: Q, aside: /* @__PURE__ */ n.jsx(X, { tone: s.tone, children: s.words }), children: [
    /* @__PURE__ */ n.jsxs("div", { className: "grid items-center gap-4 @[640px]:grid-cols-[220px_1fr]", children: [
      t.ratio != null ? /* @__PURE__ */ n.jsx("div", { className: "mx-auto w-full max-w-[220px]", children: /* @__PURE__ */ n.jsx(ct, { value: t.ratio, text: Dn(t.ratio), label: "blocked", icon: V, warn: 40, bad: 70, range: dt(e.history.map((l) => l.totalQueries ? l.blockedQueries / l.totalQueries * 100 : null)) }) }) : null,
      /* @__PURE__ */ n.jsxs("div", { className: "flex min-w-0 flex-col gap-2", children: [
        t.protection ? /* @__PURE__ */ n.jsx(Te, { icon: Q, label: "Protection", sub: s.sub, on: s.on, onChange: (l) => o(t.protection, l) }) : null,
        /* @__PURE__ */ n.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
          /* @__PURE__ */ n.jsx(ee, { icon: K, label: "Queries", value: z(t.total) }),
          /* @__PURE__ */ n.jsx(ee, { icon: Q, label: "Allowed", value: z(r) }),
          /* @__PURE__ */ n.jsx(ee, { icon: V, label: "Blocked", value: z(t.blocked) })
        ] }),
        /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted", children: [
          t.rules != null ? /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ n.jsx(h, { icon: ge, size: 14 }),
            z(t.rules),
            " filter rules"
          ] }) : null,
          t.speed != null ? /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-1.5", style: { color: I[$n(t.speed)] }, children: [
            /* @__PURE__ */ n.jsx(h, { icon: re, size: 14 }),
            `${t.speed.toFixed(1)} ${t.speedUnit} to answer`
          ] }) : null
        ] }),
        /* @__PURE__ */ n.jsx(Bn, { a: t })
      ] })
    ] }),
    i
  ] });
}
const Pn = [
  { key: "totalQueries", label: "DNS queries", now: (e) => e.total, icon: K, color: "var(--accent)" },
  { key: "blockedQueries", label: "Blocked by filters", now: (e) => e.blocked, icon: V, color: "var(--danger)" },
  { key: "safeBrowsingBlocked", label: "Malware and phishing", now: (e) => e.safeBrowsing, icon: Ct, color: "var(--warning)" },
  { key: "parentalBlocked", label: "Adult sites", now: (e) => e.parental, icon: ht, color: "var(--warning)" }
], Fn = "Each point is AdGuard’s count over the 24 hours before it.";
function Un({ a: e }) {
  const t = On(e.history), s = Pn.filter((o) => o.now(e.a) != null);
  return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ n.jsx("div", { className: "grid gap-3 @[640px]:grid-cols-2 @[1100px]:grid-cols-4", children: s.map((o) => /* @__PURE__ */ n.jsxs(w, { title: o.label, icon: o.icon, children: [
      /* @__PURE__ */ n.jsx("span", { className: "text-[24px] font-semibold tabular-nums tracking-tight", children: z(o.now(e.a)) }),
      e.history.length ? /* @__PURE__ */ n.jsx(ln, { data: e.history.map((i, r) => ({ label: t[r], value: i[o.key] })), height: 96, showValueLabels: !1, accentColor: o.color, formatValue: (i) => Math.round(i).toLocaleString(), ariaLabel: `${o.label} history` }) : /* @__PURE__ */ n.jsx(xe, { loading: e.loading, height: 96 })
    ] }, o.key)) }),
    /* @__PURE__ */ n.jsx("span", { className: "px-1 text-[12px] text-muted", children: Fn })
  ] });
}
const Vn = { filtering: V, safe_browsing: Ct, parental_control: ht, safe_search: Zt, query_log: jt }, Je = {
  filtering: "Blocks ads and trackers from your lists",
  safe_browsing: "Blocks known malware and phishing sites",
  parental_control: "Blocks adult sites",
  safe_search: "Forces safe results on search engines and YouTube",
  query_log: "Keeps the counts every AdGuard sensor reads"
};
function Mt(e, t) {
  const s = t === "filtering" ? e.blocked : t === "safe_browsing" ? e.safeBrowsing : t === "parental_control" ? e.parental : t === "safe_search" ? e.safeSearches : null;
  return s == null ? null : { n: s, words: t === "safe_search" ? "searches made safe" : "blocked" };
}
const Gn = (e, t, s) => {
  if (t.key === "query_log") return t.on ? Je.query_log : "Off: the AdGuard sensors have stopped updating";
  if (s) return "Paused while protection is off";
  const o = Mt(e, t.key);
  return t.on ? o ? `${z(o.n)} ${o.words} in 24 h` : Je[t.key] ?? "" : "Off";
};
function Zn({ a: e }) {
  const { a: t } = e, s = t.protection ? !t.protection.on : !1, { toggle: o, dialog: i } = Lt(e);
  return /* @__PURE__ */ n.jsxs("div", { className: "grid grid-cols-1 gap-3 @[560px]:grid-cols-2 @[1000px]:grid-cols-5", children: [
    t.policies.map((r) => {
      const l = Mt(t, r.key), a = r.key === "query_log" && !r.on;
      return /* @__PURE__ */ n.jsxs("div", { className: R("pro-surface flex min-w-0 flex-col gap-2 rounded-[24px] p-4", (!r.on || s && r.key !== "query_log") && "opacity-70"), children: [
        /* @__PURE__ */ n.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ n.jsx(h, { icon: Vn[r.key] ?? V, size: 17, className: r.on ? "text-[var(--accent)]" : "text-muted" }),
          /* @__PURE__ */ n.jsx("span", { className: "min-w-0 flex-1 truncate text-[14px] font-semibold", children: r.label }),
          /* @__PURE__ */ n.jsx(le, { size: "sm", isSelected: r.on, onChange: (c) => o(r, c), "aria-label": r.label, children: /* @__PURE__ */ n.jsx(le.Content, { children: /* @__PURE__ */ n.jsx(le.Control, { children: /* @__PURE__ */ n.jsx(le.Thumb, {}) }) }) })
        ] }),
        /* @__PURE__ */ n.jsx("span", { className: "text-[26px] font-semibold leading-none tabular-nums tracking-tight", children: l ? z(l.n) : r.on ? "On" : "Off" }),
        /* @__PURE__ */ n.jsx("span", { className: R("text-[12px]", a ? "text-[var(--danger)]" : "text-muted"), children: l ? `${l.words} in 24 h` : Gn(t, r, s) })
      ] }, r.entityId);
    }),
    i
  ] });
}
const qn = [
  { name: "AdGuard DNS filter", url: "https://adguardteam.github.io/HostlistsRegistry/assets/filter_1.txt", what: "AdGuard’s own list: ads and trackers" },
  { name: "AdAway Default Blocklist", url: "https://adguardteam.github.io/HostlistsRegistry/assets/filter_2.txt", what: "Mobile ads" },
  { name: "OISD Big", url: "https://big.oisd.nl", what: "Ads, trackers and malware, few false blocks" },
  { name: "Steven Black hosts", url: "https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts", what: "Ads and malware, merged from many lists" }
];
function Qn(e) {
  const [t, s] = f.useState(null), o = (c, d) => e.act.service(c, d), i = (c, d) => s({
    ask: { id: "add", title: `Add ${c}?`, body: `AdGuard downloads ${d} and refreshes your lists, so the rule count and what is blocked change. If you already have this list, nothing changes.`, label: "Add and refresh", icon: tt },
    run: async () => {
      await o("add_url", { name: c, url: d }), await o("refresh", { force: !0 });
    }
  }), r = (c, d) => s({
    ask: { id: c, title: c === "remove_url" ? "Remove this list?" : c === "enable_url" ? "Turn this list on?" : "Turn this list off?", body: `${d}${c === "remove_url" ? " is removed from AdGuard; you can add it again by its address." : c === "enable_url" ? " starts blocking again." : " stops blocking until you turn it back on."}`, label: c === "remove_url" ? "Remove" : c === "enable_url" ? "Turn on" : "Turn off", icon: c === "remove_url" ? pn : c === "enable_url" ? qt : Qt, danger: c === "remove_url" },
    run: () => o(c, { url: d })
  }), l = () => void o("refresh", { force: !0 }), a = /* @__PURE__ */ n.jsx(se, { ask: (t == null ? void 0 : t.ask) ?? null, onClose: () => s(null), onConfirm: () => void (t == null ? void 0 : t.run()), page: "network" });
  return { add: i, change: r, refresh: l, dialog: a };
}
function Jn({ onPress: e }) {
  return /* @__PURE__ */ n.jsxs(D, { size: "sm", variant: "secondary", className: "gap-1.5 rounded-full", onPress: e, children: [
    /* @__PURE__ */ n.jsx(h, { icon: _e, size: 15 }),
    "Refresh lists"
  ] });
}
const Kn = "Home Assistant can’t list the lists you have, so HAD can’t show them; AdGuard’s own page does.";
function Yn() {
  return /* @__PURE__ */ n.jsxs("span", { className: "flex items-start gap-1.5 text-[12px] text-muted", children: [
    /* @__PURE__ */ n.jsx(h, { icon: Ae, size: 13, className: "mt-px shrink-0" }),
    Kn
  ] });
}
function Xn({ a: e }) {
  const { a: t } = e, s = Qn(e);
  return /* @__PURE__ */ n.jsxs(w, { title: "Filter lists", icon: ge, aside: /* @__PURE__ */ n.jsx(Jn, { onPress: s.refresh }), children: [
    /* @__PURE__ */ n.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ n.jsx(ee, { icon: ge, label: "Rules across your lists", value: z(t.rules) }),
      /* @__PURE__ */ n.jsx(ee, { icon: re, label: "Answer time", value: t.speed == null ? "—" : `${t.speed.toFixed(1)} ${t.speedUnit}` })
    ] }),
    /* @__PURE__ */ n.jsx("span", { className: "text-[13px] font-semibold", children: "Well-known lists" }),
    /* @__PURE__ */ n.jsx("div", { className: "grid gap-2 @[640px]:grid-cols-2", children: qn.map((o) => /* @__PURE__ */ n.jsxs("div", { className: "pro-soft flex min-w-0 items-center gap-3 rounded-[18px] px-3.5 py-2.5", children: [
      /* @__PURE__ */ n.jsx(h, { icon: V, size: 16, className: "shrink-0 text-muted" }),
      /* @__PURE__ */ n.jsxs("span", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ n.jsx("span", { className: "block truncate text-[14px] font-medium", children: o.name }),
        /* @__PURE__ */ n.jsx("span", { className: "block truncate text-[12px] text-muted", children: o.what })
      ] }),
      /* @__PURE__ */ n.jsxs(D, { size: "sm", variant: "tertiary", className: "shrink-0 gap-1 rounded-full", onPress: () => s.add(o.name, o.url), children: [
        /* @__PURE__ */ n.jsx(h, { icon: tt, size: 14 }),
        "Add"
      ] })
    ] }, o.url)) }),
    /* @__PURE__ */ n.jsx(Yn, {}),
    s.dialog
  ] });
}
function En({ net: e }) {
  const t = e.adguard, s = f.useMemo(
    () => ({ a: t, history: e.adguardHistory, loading: e.loadingHistory, act: { toggle: e.toggle, service: e.adguardService } }),
    [t, e.adguardHistory, e.loadingHistory, e.toggle, e.adguardService]
  );
  return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-7", children: [
    /* @__PURE__ */ n.jsx(A, { id: "adguard-overview", title: "Protection", summary: t.version || void 0, icon: Q, children: /* @__PURE__ */ n.jsx(zn, { a: s }) }),
    /* @__PURE__ */ n.jsx(A, { id: "adguard-traffic", title: "DNS traffic", summary: "Last 24 hours", icon: K, children: /* @__PURE__ */ n.jsx(Un, { a: s }) }),
    t.policies.length ? /* @__PURE__ */ n.jsx(A, { id: "adguard-policies", title: "Policies", icon: V, children: /* @__PURE__ */ n.jsx(Zn, { a: s }) }) : null,
    /* @__PURE__ */ n.jsx(A, { id: "adguard-lists", title: "Filter lists", icon: ge, children: /* @__PURE__ */ n.jsx(Xn, { a: s }) })
  ] });
}
const ae = { main: Y, guest: Nt, iot: kt, wired: mt, unknown: Y }, je = { main: "Home Wi-Fi", guest: "Guest", iot: "IoT", wired: "Wired", unknown: "Wi-Fi" }, We = { main: "var(--accent)", guest: "var(--muted)", iot: "var(--warning)", wired: "var(--success)", unknown: "var(--accent)" }, ne = (e) => e == null ? "—" : e >= 1e6 ? `${(e / 1e6).toFixed(1)} MB/s` : e >= 1e3 ? `${Math.round(e / 1e3)} kB/s` : `${Math.round(e)} B/s`, es = (e) => e == null ? "—" : e >= 1e9 ? `${(e / 1e9).toFixed(1)} GB` : e >= 1e6 ? `${Math.round(e / 1e6)} MB` : `${Math.round(e / 1e3)} kB`, St = (e) => {
  if (e == null) return "—";
  const t = Math.floor(e / 86400), s = Math.floor(e % 86400 / 3600);
  return t ? `${t} d ${s} h` : s ? `${s} h ${Math.floor(e % 3600 / 60)} min` : `${Math.max(1, Math.round(e / 60))} min`;
}, we = (e) => {
  const t = typeof e == "number" ? e : Date.parse(e);
  if (!Number.isFinite(t)) return "";
  const s = Math.round((Date.now() - t) / 6e4);
  return s < 1 ? "just now" : s < 60 ? `${s} min ago` : s < 1440 ? `${Math.round(s / 60)} h ago` : `${Math.round(s / 1440)} d ago`;
}, ts = (e) => new Date(e).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
function _t(e) {
  return e == null ? null : e >= -60 ? { bars: 3, tone: "success", word: "Strong" } : e >= -70 ? { bars: 2, tone: "success", word: "Good" } : e >= -80 ? { bars: 1, tone: "warning", word: "Weak" } : { bars: 1, tone: "danger", word: "Very weak" };
}
const Ke = (e) => e.online && e.signal != null && e.signal < -70, ns = (e) => e.online && e.band === "2.4 GHz" && e.signal != null && e.signal >= -60;
function ye({ dbm: e, label: t = !0 }) {
  const s = _t(e);
  return s ? /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-1 text-[12px] font-medium tabular-nums", style: { color: I[s.tone] }, title: `${e} dBm`, children: [
    /* @__PURE__ */ n.jsx(h, { icon: s.bars === 3 ? $e : s.bars === 2 ? wt : bt, size: 14 }),
    t ? `${e} dBm` : null
  ] }) : null;
}
function Wt({ c: e }) {
  return /* @__PURE__ */ n.jsxs(Ve, { size: "sm", variant: "soft", children: [
    /* @__PURE__ */ n.jsx(h, { icon: ae[e.net], size: 12 }),
    /* @__PURE__ */ n.jsx(Ve.Label, { children: [je[e.net], e.band].filter(Boolean).join(" · ") })
  ] });
}
function ve({ c: e, onOpen: t, meta: s }) {
  return /* @__PURE__ */ n.jsx("li", { className: "border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] first:border-t-0", children: /* @__PURE__ */ n.jsxs(D, { variant: "ghost", className: "h-auto w-full justify-start gap-3 rounded-2xl px-1 py-2.5 text-left", onPress: () => t(e), "aria-label": `${e.name}, details`, children: [
    /* @__PURE__ */ n.jsx("span", { className: R("pro-soft grid size-9 shrink-0 place-items-center rounded-full", !e.online && "opacity-60"), children: /* @__PURE__ */ n.jsx(h, { icon: e.online ? ae[e.net] : De, size: 16 }) }),
    /* @__PURE__ */ n.jsxs("span", { className: "min-w-0 flex-1", children: [
      /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-1.5 truncate text-[15px] font-medium", children: [
        e.name,
        e.blocked ? /* @__PURE__ */ n.jsx(h, { icon: te, size: 13, className: "shrink-0 text-[var(--danger)]", "aria-label": "Blocked" }) : null
      ] }),
      /* @__PURE__ */ n.jsx("span", { className: "block truncate font-mono text-[12px] text-muted", children: [e.ip, e.online ? "" : we(e.since)].filter(Boolean).join(" · ") || e.mac })
    ] }),
    s ?? /* @__PURE__ */ n.jsxs("span", { className: "flex shrink-0 items-center gap-2", children: [
      e.online ? /* @__PURE__ */ n.jsx(ye, { dbm: e.signal }) : null,
      /* @__PURE__ */ n.jsx("span", { className: "hidden @[480px]:inline-flex", children: /* @__PURE__ */ n.jsx(Wt, { c: e }) })
    ] })
  ] }) });
}
function At() {
  const [e, t] = f.useState(null);
  return { open: e, setOpen: t, close: () => t(null) };
}
function Ht({ v: e, c: t, onClose: s }) {
  var d;
  const [o, i] = f.useState(null), r = e.r, l = !!r.access && !!(t != null && t.mac) && !!r.deviceId, a = r.reservations != null && !!(t != null && t.mac) && !!(t != null && t.ip) && !!r.deviceId, c = r.access && (!r.access.on || r.access.mode !== "blacklist") ? r.access.mode === "whitelist" ? "Access Control is in whitelist mode: the block list does nothing until it is in blacklist mode." : "Access Control is off: the router keeps the block list but doesn’t enforce it." : "";
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx(Jt, { isOpen: t !== null, onOpenChange: (p) => !p && s(), title: (t == null ? void 0 : t.name) ?? "", subtitle: t ? `${je[t.net]}${t.band ? ` · ${t.band}` : ""} · ${t.online ? "online" : "offline"}` : "", icon: t ? ae[t.net] : Y, page: "network", size: "md", children: t ? /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col", children: [
        /* @__PURE__ */ n.jsx(y, { label: "IP address", children: t.ip || "—" }),
        /* @__PURE__ */ n.jsx(y, { label: "MAC address", children: /* @__PURE__ */ n.jsx("span", { className: "font-mono", children: t.mac || "—" }) }),
        t.reservedIp ? /* @__PURE__ */ n.jsx(y, { label: "Reserved IP", children: t.reservedIp }) : null,
        t.signal != null ? /* @__PURE__ */ n.jsxs(y, { label: "Signal", children: [
          /* @__PURE__ */ n.jsx(ye, { dbm: t.signal }),
          " ",
          (d = _t(t.signal)) == null ? void 0 : d.word
        ] }) : null,
        t.txRate != null ? /* @__PURE__ */ n.jsx(y, { label: "Link rate", children: `${t.txRate} ↑ / ${t.rxRate ?? "—"} ↓ Mbit/s` }) : null,
        t.down != null || t.up != null ? /* @__PURE__ */ n.jsx(y, { label: "Right now", children: /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-1", children: [
          /* @__PURE__ */ n.jsx(h, { icon: xt, size: 12 }),
          ne(t.down),
          /* @__PURE__ */ n.jsx(h, { icon: yt, size: 12, className: "ml-2" }),
          ne(t.up)
        ] }) }) : null,
        t.traffic != null ? /* @__PURE__ */ n.jsx(y, { label: "Data used", children: es(t.traffic) }) : null,
        /* @__PURE__ */ n.jsx(y, { label: t.online ? "Online for" : "Offline since", children: t.online ? St(t.onlineFor) : we(t.since) }),
        t.ap ? /* @__PURE__ */ n.jsx(y, { label: "Connected through", children: t.ap }) : null,
        t.firstSeen != null ? /* @__PURE__ */ n.jsx(y, { label: "First seen", children: new Date(t.firstSeen).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" }) }) : null
      ] }),
      t.isHost ? /* @__PURE__ */ n.jsxs("p", { className: "pro-soft flex items-start gap-2 rounded-2xl px-3 py-2.5 text-[13px]", children: [
        /* @__PURE__ */ n.jsx(h, { icon: Ae, size: 16, className: "mt-0.5 shrink-0" }),
        "This is the machine Home Assistant runs on. Blocking it would cut Home Assistant off from the router until you unblock it on the router’s own page, so HAD won’t."
      ] }) : null,
      l && !t.isHost && c ? /* @__PURE__ */ n.jsxs("p", { className: "pro-soft flex items-start gap-2 rounded-2xl px-3 py-2.5 text-[13px]", children: [
        /* @__PURE__ */ n.jsx(h, { icon: nt, size: 16, className: "mt-0.5 shrink-0 text-[var(--warning)]" }),
        c
      ] }) : null,
      r.access ? null : /* @__PURE__ */ n.jsx("p", { className: "text-[12px] text-muted", children: "Your router doesn’t offer Access Control to Home Assistant, so devices can’t be blocked from here." }),
      /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        l && !t.isHost ? /* @__PURE__ */ n.jsxs(
          D,
          {
            size: "sm",
            variant: t.blocked ? "secondary" : "danger-soft",
            className: "gap-1.5 rounded-full",
            onPress: () => i(
              t.blocked ? { id: t.entityId, title: `Unblock ${t.name}?`, body: "It can use the network again.", label: "Unblock", icon: Fe, run: () => e.act.service("unblock_device", { mac: t.mac }) } : { id: t.entityId, title: `Block ${t.name}?`, body: `${t.name} is added to the router’s block list and loses the network${c ? " once Access Control is on in blacklist mode" : ""}.`, label: "Block", icon: te, danger: !0, run: () => e.act.service("block_device", { mac: t.mac, name: t.name }) }
            ),
            children: [
              /* @__PURE__ */ n.jsx(h, { icon: t.blocked ? Fe : te, size: 15 }),
              t.blocked ? "Unblock" : "Block"
            ]
          }
        ) : null,
        a ? /* @__PURE__ */ n.jsxs(
          D,
          {
            size: "sm",
            variant: "secondary",
            className: "gap-1.5 rounded-full",
            onPress: () => i(
              t.reservedIp ? { id: t.entityId, title: `Stop reserving ${t.reservedIp}?`, body: `${t.name} may get a different address next time it connects.`, label: "Remove", icon: Ue, run: () => e.act.service("delete_reservation", { mac: t.mac }) } : { id: t.entityId, title: `Always give ${t.name} ${t.ip}?`, body: "The router reserves this address for it.", label: "Reserve", icon: qe, run: () => e.act.service("add_reservation", { mac: t.mac, ip: t.ip, comment: t.name }) }
            ),
            children: [
              /* @__PURE__ */ n.jsx(h, { icon: t.reservedIp ? Ue : qe, size: 15 }),
              t.reservedIp ? "Remove reservation" : "Reserve this IP"
            ]
          }
        ) : null
      ] })
    ] }) : null }),
    /* @__PURE__ */ n.jsx(se, { ask: o, onClose: () => i(null), onConfirm: () => o == null ? void 0 : o.run(), page: "network" })
  ] });
}
function Ce({ r: e, className: t }) {
  return e.traffic ? /* @__PURE__ */ n.jsxs("span", { className: R("inline-flex items-center gap-3 text-[13px] font-semibold tabular-nums", t), children: [
    /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-1", children: [
      /* @__PURE__ */ n.jsx(h, { icon: xt, size: 14, className: "text-[var(--accent)]" }),
      ne(e.traffic.down)
    ] }),
    /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-1", children: [
      /* @__PURE__ */ n.jsx(h, { icon: yt, size: 14, className: "text-[var(--warning)]" }),
      ne(e.traffic.up)
    ] })
  ] }) : null;
}
const Tt = (e) => e.clients.filter((t) => t.online), ss = (e) => e.counts.total ?? Tt(e).length, os = (e) => e.internet ? tn(e.internet) : "warning", rs = (e) => e.internet ? e.internet[0].toUpperCase() + e.internet.slice(1) : "Not reported", as = (e) => [
  e.cpu != null && { key: "cpu", label: "Processor", icon: hn, value: e.cpu, tone: Ge(e.cpu, 60, 85), word: e.cpu < 60 ? "Optimal" : e.cpu < 85 ? "Elevated" : "High" },
  e.memory != null && { key: "mem", label: "Memory", icon: cn, value: e.memory, tone: Ge(e.memory, 70, 90), word: e.memory < 70 ? "Optimal" : e.memory < 90 ? "Elevated" : "Critical" }
].filter((t) => !!t);
function is({ v: e }) {
  const t = e.r, [s, o] = f.useState(null);
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    t.adminUrl ? /* @__PURE__ */ n.jsxs(
      D,
      {
        size: "sm",
        variant: "secondary",
        className: "gap-1.5 rounded-full",
        onPress: () => {
          var i;
          return o({
            id: "admin",
            title: "Open the router’s page?",
            body: (i = t.dataFetching) != null && i.on ? "The router lets one admin sign in at a time, so HAD pauses Home Assistant’s polling first. It starts again by itself (after 20 minutes unless you changed it)." : "Home Assistant’s polling is already paused, so you can sign in.",
            label: "Open",
            icon: Qe
          });
        },
        children: [
          /* @__PURE__ */ n.jsx(h, { icon: Qe, size: 15 }),
          "Router page"
        ]
      }
    ) : null,
    t.reboot ? /* @__PURE__ */ n.jsxs(D, { size: "sm", variant: "secondary", className: "gap-1.5 rounded-full", onPress: () => o({ id: t.reboot, title: "Restart the router?", body: "Every device loses the network for a few minutes, Home Assistant included.", label: "Restart", icon: _e, danger: !0 }), children: [
      /* @__PURE__ */ n.jsx(h, { icon: _e, size: 15 }),
      "Restart"
    ] }) : null,
    /* @__PURE__ */ n.jsx(se, { ask: s, onClose: () => o(null), onConfirm: (i) => i.id === "admin" ? e.act.pauseForAdmin() : e.act.press(i.id), page: "network" })
  ] });
}
const ls = { dynamic_ip: "Dynamic IP", static_ip: "Static IP", pppoe: "PPPoE", l2tp: "L2TP", pptp: "PPTP", dslite: "DS-Lite" }, cs = (e) => ls[e.toLowerCase()] ?? e.replace(/_/g, " ");
function Le({ icon: e, label: t, sub: s, tone: o }) {
  const i = I[o];
  return /* @__PURE__ */ n.jsxs("div", { className: "flex w-[72px] min-w-0 shrink-0 flex-col items-center text-center @[560px]:w-[96px] @[700px]:w-[120px]", children: [
    /* @__PURE__ */ n.jsxs("span", { className: "relative grid size-14 place-items-center rounded-[20px] @[700px]:size-[72px] @[700px]:rounded-[24px]", style: { background: `color-mix(in oklab, ${i} 14%, transparent)`, color: i }, children: [
      /* @__PURE__ */ n.jsx(h, { icon: e, size: 28 }),
      /* @__PURE__ */ n.jsx("span", { className: "absolute -top-0.5 -right-0.5 size-3 rounded-full ring-[3px] ring-[var(--surface)]", style: { background: i } })
    ] }),
    /* @__PURE__ */ n.jsx("span", { className: "mt-2.5 max-w-full truncate text-[15px] font-semibold", children: t }),
    /* @__PURE__ */ n.jsx("span", { className: "max-w-full truncate text-[12px] text-muted", children: s })
  ] });
}
function Ye({ tone: e, children: t }) {
  const s = I[e], o = e === "success";
  return /* @__PURE__ */ n.jsxs("div", { className: "flex min-w-[16px] flex-1 flex-col items-center gap-1.5 pt-[25px] @[700px]:pt-[33px]", children: [
    /* @__PURE__ */ n.jsxs("svg", { "aria-hidden": !0, className: "h-1.5 w-full overflow-visible", children: [
      /* @__PURE__ */ n.jsx("line", { x1: "3", x2: "100%", y1: "3", y2: "3", stroke: s, strokeOpacity: o ? 0.25 : 0.7, strokeWidth: "2", strokeLinecap: "round", strokeDasharray: o ? void 0 : "6 6" }),
      o ? /* @__PURE__ */ n.jsx("line", { x1: "3", x2: "100%", y1: "3", y2: "3", stroke: s, strokeWidth: "2", strokeLinecap: "round", strokeDasharray: "6 14", className: "motion-safe:[animation:pro-cable_1.1s_linear_infinite]" }) : null
    ] }),
    /* @__PURE__ */ n.jsx("span", { className: "hidden text-[11px] text-muted @[560px]:inline", children: t })
  ] });
}
function Xe({ icon: e, children: t }) {
  return /* @__PURE__ */ n.jsxs("p", { className: "mb-1 flex items-center gap-1.5 border-b border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] pb-2 text-[12px] font-semibold uppercase tracking-wide text-muted", children: [
    /* @__PURE__ */ n.jsx(h, { icon: e, size: 14 }),
    t
  ] });
}
function ds({ r: e }) {
  const t = e.r, s = os(t), o = as(t), i = o.some((l) => l.tone === "danger") ? "danger" : o.some((l) => l.tone === "warning") ? "warning" : "success", r = t.connectionType ? cs(t.connectionType) : "";
  return /* @__PURE__ */ n.jsxs(w, { title: "From the internet to your home", icon: oe, aside: /* @__PURE__ */ n.jsx(is, { v: e }), children: [
    /* @__PURE__ */ n.jsxs("div", { className: "flex items-start justify-between gap-1 @[700px]:gap-3", children: [
      /* @__PURE__ */ n.jsx(Le, { icon: s === "danger" ? De : K, label: "Internet", sub: rs(t), tone: s }),
      /* @__PURE__ */ n.jsx(Ye, { tone: s, children: r }),
      /* @__PURE__ */ n.jsx(Le, { icon: G, label: t.name, sub: t.model || "Router", tone: i }),
      /* @__PURE__ */ n.jsx(Ye, { tone: "success", children: /* @__PURE__ */ n.jsx(Ce, { r: t, className: "text-[11px] font-medium" }) }),
      /* @__PURE__ */ n.jsx(Le, { icon: ft, label: "Home", sub: `${ss(t)} devices`, tone: "success" })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-muted @[560px]:hidden", children: [
      r ? /* @__PURE__ */ n.jsx("span", { children: r }) : null,
      /* @__PURE__ */ n.jsx(Ce, { r: t, className: "font-medium" })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "grid gap-x-10 gap-y-4 @[700px]:grid-cols-2", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col", children: [
        /* @__PURE__ */ n.jsx(Xe, { icon: K, children: "Internet" }),
        r ? /* @__PURE__ */ n.jsx(y, { label: "Connection", children: r }) : null,
        t.wanIp ? /* @__PURE__ */ n.jsx(y, { label: "WAN address", children: t.wanIp }) : null,
        t.wanIpv6 ? /* @__PURE__ */ n.jsx(y, { label: "IPv6", children: t.wanIpv6 }) : null,
        t.publicIp ? /* @__PURE__ */ n.jsx(y, { label: "Public IP", children: t.publicIp }) : null,
        t.wanUptime != null ? /* @__PURE__ */ n.jsx(y, { label: "Up for", children: St(t.wanUptime) }) : null
      ] }),
      /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col", children: [
        /* @__PURE__ */ n.jsx(Xe, { icon: G, children: "Router" }),
        t.lanIp ? /* @__PURE__ */ n.jsx(y, { label: "Address", children: t.lanIp }) : null,
        o.map((l) => /* @__PURE__ */ n.jsx(y, { label: l.label, children: /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-2.5", children: [
          /* @__PURE__ */ n.jsx("span", { "aria-hidden": !0, className: "h-1.5 w-16 overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--foreground)_10%,transparent)]", children: /* @__PURE__ */ n.jsx("span", { className: "block h-full rounded-full", style: { width: `${Math.min(100, l.value)}%`, background: I[l.tone] } }) }),
          /* @__PURE__ */ n.jsxs("span", { style: { color: I[l.tone] }, children: [
            l.value.toFixed(0),
            "%"
          ] }),
          /* @__PURE__ */ n.jsx("span", { className: "font-medium text-muted", children: l.word })
        ] }) }, l.key))
      ] })
    ] })
  ] });
}
const It = [
  { g: "Main", name: "Home", icon: ft, net: "main" },
  { g: "Guest", name: "Guest", icon: Nt, net: "guest" },
  { g: "IoT", name: "IoT", icon: kt, net: "iot" },
  { g: "MLO", name: "MLO", icon: Y }
], us = (e) => It.filter((t) => e.radios.some((s) => s.group === t.g)), Ee = (e, t, s) => Tt(e).filter((o) => {
  var i;
  return (t === "MLO" ? o.band === "MLO" : o.net === ((i = It.find((r) => r.g === t)) == null ? void 0 : i.net) && o.band !== "MLO") && (!s || o.band === s);
}).length;
function ps({ v: e }) {
  const t = e.r.dataFetching;
  return t ? /* @__PURE__ */ n.jsx(Te, { icon: oe, label: "Router data fetching", sub: t.on ? "Home Assistant polls the router for these numbers" : "Paused: the numbers here are frozen", on: t.on, onChange: (s) => e.act.toggle(t.entityId, s) }) : null;
}
function hs({ r: e }) {
  const t = e.r;
  return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ n.jsx("div", { className: "grid gap-3 @[700px]:grid-cols-2 @[1100px]:grid-cols-4", children: us(t).map((s) => {
      const o = t.radios.filter((r) => r.group === s.g), i = o.some((r) => r.on);
      return /* @__PURE__ */ n.jsx(w, { title: `${s.name} network`, icon: s.icon, aside: /* @__PURE__ */ n.jsx(X, { tone: i ? "success" : "warning", children: i ? `${Ee(t, s.g)} devices` : "Off" }), children: /* @__PURE__ */ n.jsx("div", { className: "flex flex-col", children: o.map((r) => /* @__PURE__ */ n.jsx(Te, { icon: Y, label: r.band, sub: r.on ? `${Ee(t, s.g, r.band)} connected` : "Off", on: r.on, onChange: (l) => e.act.toggle(r.entityId, l) }, r.entityId)) }) }, s.g);
    }) }),
    t.dataFetching ? /* @__PURE__ */ n.jsx(w, { children: /* @__PURE__ */ n.jsx(ps, { v: e }) }) : null
  ] });
}
const xs = (e, t) => t.clients ?? e.clients.filter((s) => s.online && s.ap === t.name).length, ms = (e) => e.main ? "Internet" : e.connection.toLowerCase().includes("wire") && !e.connection.toLowerCase().includes("wireless") ? "Wired" : "Wireless", gs = { 1: bt, 2: wt, 3: $e }, $t = (e) => e == null || e >= 2 ? "success" : "warning";
function fs({ n: e }) {
  return e.main ? null : e.connected ? ms(e) === "Wired" ? /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-1 text-[12px] text-muted", children: [
    /* @__PURE__ */ n.jsx(h, { icon: mt, size: 13 }),
    "Wired"
  ] }) : /* @__PURE__ */ n.jsxs("span", { className: "inline-flex items-center gap-1 text-[12px] font-medium", style: { color: I[$t(e.bars)] }, children: [
    /* @__PURE__ */ n.jsx(h, { icon: gs[e.bars ?? 3] ?? $e, size: 13 }),
    e.bars === 1 ? "Weak link" : "Wireless"
  ] }) : /* @__PURE__ */ n.jsx("span", { className: "text-[12px] text-[var(--danger)]", children: "Disconnected" });
}
function et({ r: e, n: t, big: s }) {
  const o = t.connected ? $t(t.bars) : "danger";
  return /* @__PURE__ */ n.jsxs("div", { className: R("pro-soft flex min-w-0 flex-col items-center gap-1.5 rounded-[22px] px-4 py-3 text-center", s ? "w-[220px]" : "w-[170px]", !t.connected && "opacity-70"), children: [
    /* @__PURE__ */ n.jsxs("span", { className: "relative grid size-12 place-items-center rounded-2xl bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)]", children: [
      /* @__PURE__ */ n.jsx(h, { icon: t.main ? G : jn, size: 24, className: "opacity-70" }),
      /* @__PURE__ */ n.jsx("span", { className: "absolute top-1.5 right-1.5 size-2 rounded-full", style: { background: I[o] } })
    ] }),
    /* @__PURE__ */ n.jsx("span", { className: "max-w-full truncate text-[15px] font-semibold", children: t.name }),
    /* @__PURE__ */ n.jsx("span", { className: "max-w-full truncate text-[12px] text-muted", children: [t.model, t.main ? "main" : "satellite"].filter(Boolean).join(" · ") }),
    /* @__PURE__ */ n.jsx("span", { className: "text-[13px] font-medium tabular-nums", children: t.connected ? `${xs(e, t)} devices` : "—" }),
    /* @__PURE__ */ n.jsx(fs, { n: t })
  ] });
}
const ks = /* @__PURE__ */ n.jsx("p", { className: "text-[13px] text-muted", children: "No satellites: your router is the only unit in the mesh." });
function js({ r: e }) {
  const t = e.r, s = t.mesh.find((i) => i.main) ?? t.mesh[0], o = t.mesh.filter((i) => i !== s);
  return s ? /* @__PURE__ */ n.jsx(w, { title: "Mesh", icon: gt, aside: /* @__PURE__ */ n.jsxs("span", { className: "text-[13px] text-muted", children: [
    t.mesh.length,
    " units"
  ] }), children: /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col items-center", children: [
    /* @__PURE__ */ n.jsx(et, { r: t, n: s, big: !0 }),
    o.length ? /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
      /* @__PURE__ */ n.jsx("span", { className: "h-5 w-0.5 bg-[color-mix(in_oklab,var(--foreground)_18%,transparent)]" }),
      /* @__PURE__ */ n.jsxs("div", { className: "relative flex flex-wrap justify-center gap-4 pt-5", children: [
        /* @__PURE__ */ n.jsx("span", { className: "absolute top-0 right-[85px] left-[85px] h-0.5 bg-[color-mix(in_oklab,var(--foreground)_18%,transparent)]" }),
        o.map((i) => /* @__PURE__ */ n.jsxs("div", { className: "relative flex flex-col items-center", children: [
          /* @__PURE__ */ n.jsx("span", { className: R("absolute -top-5 h-5 w-0.5", i.connected ? "bg-[color-mix(in_oklab,var(--foreground)_18%,transparent)]" : "border-l-2 border-dashed border-[var(--danger)]") }),
          /* @__PURE__ */ n.jsx(et, { r: t, n: i })
        ] }, i.entityId))
      ] })
    ] }) : /* @__PURE__ */ n.jsx("div", { className: "mt-3", children: ks })
  ] }) }) : null;
}
const Cs = (e) => e.presence ? en(e.presence.spans, e.r.clients, e.presence.start) : [], bs = (e) => e.presence ? `last ${Math.round((e.presence.end - e.presence.start) / 36e5) >= 48 ? `${Math.round((e.presence.end - e.presence.start) / 864e5)} days` : `${Math.round((e.presence.end - e.presence.start) / 36e5)} h`}` : "";
function ws({ p: e, c: t }) {
  const s = e.end - e.start, o = (e.spans[t.entityId] ?? []).filter((i) => i.on);
  return /* @__PURE__ */ n.jsx("span", { className: "relative h-3.5 overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)]", role: "img", "aria-label": `${t.name}: online ${Math.round(o.reduce((i, r) => i + r.to - r.from, 0) / s * 100)}% of the window`, children: o.map((i) => /* @__PURE__ */ n.jsx("span", { className: "absolute inset-y-0 rounded-full bg-[var(--success)]", style: { left: `${(i.from - e.start) / s * 100}%`, width: `${Math.max(0.6, (i.to - i.from) / s * 100)}%` } }, i.from)) });
}
function ys({ p: e }) {
  const t = e.end - e.start;
  return /* @__PURE__ */ n.jsx("span", { className: "flex justify-between font-mono text-[11px] text-muted tabular-nums", children: [0, 0.25, 0.5, 0.75, 1].map((s) => e.start + s * t).map((s) => /* @__PURE__ */ n.jsx("span", { children: t > 2 * 864e5 ? new Date(s).toLocaleDateString([], { weekday: "short" }) : ts(s) }, s)) });
}
function Ns({ v: e }) {
  var a;
  const t = Cs(e), s = (c) => t.filter((d) => d.kind === c).length, o = /* @__PURE__ */ new Map();
  for (const c of t) c.kind !== "joined" && o.set(c.entityId, (o.get(c.entityId) ?? 0) + 1);
  const i = [...o.entries()].sort((c, d) => d[1] - c[1])[0], r = i ? (a = e.r.clients.find((c) => c.entityId === i[0])) == null ? void 0 : a.name : "", l = [
    { icon: fe, label: "New devices", value: String(s("joined")), color: "var(--accent)" },
    { icon: fn, label: "Came online", value: String(s("online")), color: "var(--success)" },
    { icon: kn, label: "Went offline", value: String(s("offline")), color: "var(--muted)" },
    { icon: oe, label: "Most restless", value: r || "—", sub: i ? `${i[1]} changes` : void 0, color: "var(--warning)" }
  ];
  return /* @__PURE__ */ n.jsx("div", { className: "grid grid-cols-2 gap-3 @[760px]:grid-cols-4", children: l.map((c) => /* @__PURE__ */ n.jsxs("div", { className: "pro-soft flex min-w-0 flex-col gap-1 rounded-[20px] px-4 py-3", children: [
    /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-1.5 text-[12px] font-medium text-muted", children: [
      /* @__PURE__ */ n.jsx(h, { icon: c.icon, size: 14, style: { color: c.color } }),
      c.label
    ] }),
    /* @__PURE__ */ n.jsx("span", { className: "truncate text-[19px] font-semibold tabular-nums", children: c.value }),
    c.sub ? /* @__PURE__ */ n.jsx("span", { className: "text-[12px] text-muted", children: c.sub }) : null
  ] }, c.label)) });
}
const vs = ["main", "guest", "iot", "wired"], J = (e) => (e.down ?? 0) + (e.up ?? 0), Ls = (e, t = 5) => e.clients.filter((s) => s.online && J(s) > 0).sort((s, o) => J(o) - J(s)).slice(0, t), Dt = (e) => e.firstSeen != null && Date.now() - e.firstSeen < 7 * 864e5, Ot = (e) => e.net === "unknown" ? "main" : e.net;
function Rt({ r: e }) {
  const t = e.clients.filter((o) => o.online), s = vs.map((o) => ({ n: o, k: t.filter((i) => Ot(i) === o).length })).filter((o) => o.k);
  return t.length ? /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ n.jsx("div", { className: "flex h-2.5 w-full overflow-hidden rounded-full", role: "img", "aria-label": s.map((o) => `${je[o.n]} ${o.k}`).join(", "), children: s.map((o) => /* @__PURE__ */ n.jsx("span", { style: { width: `${o.k / t.length * 100}%`, background: We[o.n] } }, o.n)) }),
    /* @__PURE__ */ n.jsx("div", { className: "flex flex-wrap gap-x-4 gap-y-1 text-[12px]", children: s.map((o) => /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ n.jsx(h, { icon: ae[o.n], size: 13, style: { color: We[o.n] } }),
      /* @__PURE__ */ n.jsx("span", { className: "text-muted", children: je[o.n] }),
      /* @__PURE__ */ n.jsx("span", { className: "font-semibold tabular-nums", children: o.k })
    ] }, o.n)) })
  ] }) : null;
}
function Ms({ r: e, all: t = !0 }) {
  const s = e.r, o = At(), i = Ls(s), r = Math.max(1, ...i.map(J)), l = s.clients.filter((d) => Ke(d) || ns(d)), a = s.clients.filter((d) => d.blocked || Dt(d)), c = s.clients.filter((d) => d.online);
  return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "grid gap-3 @[860px]:grid-cols-3", children: [
      /* @__PURE__ */ n.jsx(w, { title: "Using the most now", icon: dn, children: i.length ? /* @__PURE__ */ n.jsx("ul", { className: "flex flex-col gap-2.5", children: i.map((d) => /* @__PURE__ */ n.jsxs("li", { className: "flex flex-col gap-1", children: [
        /* @__PURE__ */ n.jsxs("span", { className: "flex items-baseline justify-between gap-2 text-[14px]", children: [
          /* @__PURE__ */ n.jsx("span", { className: "truncate font-medium", children: d.name }),
          /* @__PURE__ */ n.jsx("span", { className: "shrink-0 font-mono text-[12px] tabular-nums", children: ne(J(d)) })
        ] }),
        /* @__PURE__ */ n.jsx("span", { className: "h-1.5 overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--foreground)_10%,transparent)]", children: /* @__PURE__ */ n.jsx("span", { className: "block h-full rounded-full", style: { width: `${J(d) / r * 100}%`, background: We[Ot(d)] } }) })
      ] }, d.entityId)) }) : /* @__PURE__ */ n.jsx("p", { className: "text-[13px] text-muted", children: "Your router doesn’t report per-device speeds." }) }),
      /* @__PURE__ */ n.jsx(w, { title: "Weak Wi-Fi", icon: nt, aside: /* @__PURE__ */ n.jsx("span", { className: "text-[13px] text-muted", children: l.length || "none" }), children: l.length ? /* @__PURE__ */ n.jsx("ul", { className: "flex flex-col", children: l.map((d) => /* @__PURE__ */ n.jsx(ve, { c: d, onOpen: o.setOpen, meta: /* @__PURE__ */ n.jsx("span", { className: "flex shrink-0 flex-col items-end gap-0.5", children: Ke(d) ? /* @__PURE__ */ n.jsx(ye, { dbm: d.signal }) : /* @__PURE__ */ n.jsx("span", { className: "text-[12px] text-muted", children: "could use 5 GHz" }) }) }, d.entityId)) }) : /* @__PURE__ */ n.jsx("p", { className: "text-[13px] text-muted", children: "Every Wi-Fi device has a good signal." }) }),
      /* @__PURE__ */ n.jsx(w, { title: "New and blocked", icon: fe, children: a.length ? /* @__PURE__ */ n.jsx("ul", { className: "flex flex-col", children: a.map((d) => /* @__PURE__ */ n.jsx(
        ve,
        {
          c: d,
          onOpen: o.setOpen,
          meta: /* @__PURE__ */ n.jsxs("span", { className: "flex shrink-0 items-center gap-1 text-[12px] font-medium", style: { color: d.blocked ? "var(--danger)" : "var(--accent)" }, children: [
            /* @__PURE__ */ n.jsx(h, { icon: d.blocked ? te : fe, size: 13 }),
            d.blocked ? "Blocked" : `new ${we(d.firstSeen)}`
          ] })
        },
        d.entityId
      )) }) : /* @__PURE__ */ n.jsx("p", { className: "text-[13px] text-muted", children: "No new devices this week and nothing blocked." }) })
    ] }),
    t ? /* @__PURE__ */ n.jsxs(w, { title: `All clients · ${c.length} online`, icon: He, aside: /* @__PURE__ */ n.jsx(Ce, { r: s, className: "text-muted" }), children: [
      /* @__PURE__ */ n.jsx(Rt, { r: s }),
      /* @__PURE__ */ n.jsx("ul", { className: "grid gap-x-6 @[860px]:grid-cols-2", children: [...c, ...s.clients.filter((d) => !d.online)].map((d) => /* @__PURE__ */ n.jsx(ve, { c: d, onOpen: o.setOpen }, d.entityId)) })
    ] }) : null,
    /* @__PURE__ */ n.jsx(Ht, { v: e, c: o.open, onClose: o.close })
  ] });
}
function Ss({ r: e }) {
  const t = e.r, s = e.presence, o = At(), i = t.clients.filter((a) => a.online), r = [...i, ...t.clients.filter((a) => !a.online)], l = s ? "grid-cols-1 @[640px]:grid-cols-[220px_1fr_170px]" : "grid-cols-[minmax(0,1fr)_auto]";
  return /* @__PURE__ */ n.jsxs(w, { title: `All clients · ${i.length} online`, icon: He, aside: /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-3 text-muted", children: [
    /* @__PURE__ */ n.jsx(Ce, { r: t }),
    s ? /* @__PURE__ */ n.jsx("span", { className: "text-[13px]", children: bs(e) }) : null
  ] }), children: [
    /* @__PURE__ */ n.jsx(Rt, { r: t }),
    s ? /* @__PURE__ */ n.jsx(Ns, { v: e }) : /* @__PURE__ */ n.jsx(xe, { loading: e.loading, height: 64 }),
    /* @__PURE__ */ n.jsx("ul", { className: "flex flex-col", children: r.map((a) => /* @__PURE__ */ n.jsx("li", { className: "border-t border-[color-mix(in_oklab,var(--foreground)_8%,transparent)] first:border-t-0", children: /* @__PURE__ */ n.jsxs(D, { variant: "ghost", className: `grid h-auto w-full items-center gap-x-4 gap-y-1.5 rounded-2xl px-1 py-2.5 text-left ${l}`, onPress: () => o.setOpen(a), "aria-label": `${a.name}, details`, children: [
      /* @__PURE__ */ n.jsxs("span", { className: "flex min-w-0 items-center gap-3", children: [
        /* @__PURE__ */ n.jsx("span", { className: R("pro-soft grid size-9 shrink-0 place-items-center rounded-full", !a.online && "opacity-60"), children: /* @__PURE__ */ n.jsx(h, { icon: a.online ? ae[a.net] : De, size: 16 }) }),
        /* @__PURE__ */ n.jsxs("span", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-1.5 truncate text-[15px] font-medium", children: [
            a.name,
            a.blocked ? /* @__PURE__ */ n.jsx(h, { icon: te, size: 13, className: "shrink-0 text-[var(--danger)]", "aria-label": "Blocked" }) : null,
            Dt(a) ? /* @__PURE__ */ n.jsx(h, { icon: fe, size: 13, className: "shrink-0 text-[var(--accent)]", "aria-label": "New this week" }) : null
          ] }),
          /* @__PURE__ */ n.jsx("span", { className: "block truncate font-mono text-[12px] text-muted", children: [a.ip, a.online ? "" : we(a.since)].filter(Boolean).join(" · ") || a.mac })
        ] })
      ] }),
      s ? /* @__PURE__ */ n.jsx(ws, { p: s, c: a }) : null,
      /* @__PURE__ */ n.jsxs("span", { className: "hidden shrink-0 items-center justify-end gap-2 @[640px]:flex", children: [
        a.online ? /* @__PURE__ */ n.jsx(ye, { dbm: a.signal, label: !1 }) : null,
        /* @__PURE__ */ n.jsx(Wt, { c: a })
      ] })
    ] }) }, a.entityId)) }),
    s ? /* @__PURE__ */ n.jsxs("div", { className: "hidden grid-cols-[220px_1fr_170px] gap-x-4 px-1 @[640px]:grid", children: [
      /* @__PURE__ */ n.jsx("span", {}),
      /* @__PURE__ */ n.jsx(ys, { p: s })
    ] }) : null,
    /* @__PURE__ */ n.jsx(Ht, { v: e, c: o.open, onClose: o.close })
  ] });
}
function _s({ net: e }) {
  const t = e.router, s = f.useMemo(
    () => ({ r: t, presence: e.presence, loading: e.loadingHistory, act: { toggle: e.toggle, press: e.press, service: e.routerService, pauseForAdmin: e.pauseForAdmin } }),
    [t, e.presence, e.loadingHistory, e.toggle, e.press, e.routerService, e.pauseForAdmin]
  ), o = t.clients.filter((i) => i.online).length;
  return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-7", children: [
    /* @__PURE__ */ n.jsx(A, { id: "router-overview", title: t.name, summary: [t.model, t.firmware].filter(Boolean).join(" · "), icon: G, children: /* @__PURE__ */ n.jsx(ds, { r: s }) }),
    t.mesh.length ? /* @__PURE__ */ n.jsx(A, { id: "router-mesh", title: "Mesh", summary: `${t.mesh.length} ${t.mesh.length === 1 ? "unit" : "units"}`, icon: gt, children: /* @__PURE__ */ n.jsx(js, { r: s }) }) : null,
    t.radios.length || t.dataFetching ? /* @__PURE__ */ n.jsx(A, { id: "router-wifi", title: "Wi-Fi", summary: `${t.radios.filter((i) => i.on).length} of ${t.radios.length} radios on`, icon: Y, children: /* @__PURE__ */ n.jsx(hs, { r: s }) }) : null,
    t.clients.length ? /* @__PURE__ */ n.jsxs(A, { id: "router-clients", title: "Clients", summary: `${o} online`, icon: He, children: [
      /* @__PURE__ */ n.jsx(Ms, { r: s, all: !1 }),
      /* @__PURE__ */ n.jsx(Ss, { r: s })
    ] }) : null
  ] });
}
const Ws = (e) => e == null ? "—" : e.toFixed(e < 100 ? 1 : 0);
function As(e) {
  const t = e.length > 1 && +e[e.length - 1].date - +e[0].date > 1728e5;
  return e.map((s) => t ? s.date.toLocaleDateString([], { day: "numeric", month: "short" }) : s.date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
}
function Hs({ s: e }) {
  return e.s.resultUrl ? /* @__PURE__ */ n.jsxs(D, { size: "sm", variant: "ghost", className: "gap-1.5 rounded-full", onPress: () => window.open(e.s.resultUrl, "_blank", "noopener,noreferrer"), children: [
    /* @__PURE__ */ n.jsx(h, { icon: Kt, size: 15 }),
    "Result"
  ] }) : null;
}
function Ts({ s: e }) {
  const t = e.s.lastTest;
  return /* @__PURE__ */ n.jsxs("span", { className: "flex items-center gap-1.5 text-[13px] text-muted", children: [
    /* @__PURE__ */ n.jsx(h, { icon: ut, size: 14 }),
    t ? `Last test ${Wn(t)}` : "When it last ran isn’t reported"
  ] });
}
function Me({ icon: e, text: t }) {
  return /* @__PURE__ */ n.jsxs("span", { className: "flex min-w-0 items-center gap-1.5 text-muted", children: [
    /* @__PURE__ */ n.jsx(h, { icon: e, size: 14, className: "shrink-0" }),
    /* @__PURE__ */ n.jsx("span", { className: "truncate", children: t })
  ] });
}
function Is({ s: e }) {
  const { s: t } = e, s = Re(t.grade);
  return /* @__PURE__ */ n.jsxs(w, { children: [
    /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-baseline gap-x-5 gap-y-2", children: [
      [
        { icon: be, x: t.download, color: "var(--accent)" },
        { icon: Ie, x: t.upload, color: "var(--warning)" }
      ].map((o, i) => /* @__PURE__ */ n.jsxs("span", { className: "flex items-baseline gap-1.5", children: [
        /* @__PURE__ */ n.jsx(h, { icon: o.icon, size: 18, style: { color: o.color }, className: "self-center" }),
        /* @__PURE__ */ n.jsx("span", { className: "text-[30px] font-light leading-none tabular-nums", children: Ws(o.x) }),
        /* @__PURE__ */ n.jsx("span", { className: "text-[13px] text-muted", children: t.unit })
      ] }, i)),
      t.ping != null ? /* @__PURE__ */ n.jsxs("span", { className: "flex items-baseline gap-1.5", children: [
        /* @__PURE__ */ n.jsx(h, { icon: re, size: 18, className: "self-center text-muted" }),
        /* @__PURE__ */ n.jsx("span", { className: "text-[30px] font-light leading-none tabular-nums", children: t.ping.toFixed(t.ping < 10 ? 1 : 0) }),
        /* @__PURE__ */ n.jsx("span", { className: "text-[13px] text-muted", children: "ms" })
      ] }) : null,
      s ? /* @__PURE__ */ n.jsx(X, { tone: s.tone, children: s.words }) : null,
      /* @__PURE__ */ n.jsxs("div", { className: "ml-auto flex items-center gap-2 self-center", children: [
        /* @__PURE__ */ n.jsx(Hs, { s: e }),
        /* @__PURE__ */ n.jsx(In, { s: e, label: "Run" })
      ] })
    ] }),
    /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]", children: [
      /* @__PURE__ */ n.jsx(Ts, { s: e }),
      t.jitter != null ? /* @__PURE__ */ n.jsx(Me, { icon: oe, text: `Jitter ${P(t.jitter)}` }) : null,
      t.isp ? /* @__PURE__ */ n.jsx(Me, { icon: K, text: t.isp }) : null,
      t.server ? /* @__PURE__ */ n.jsx(Me, { icon: G, text: t.server }) : null
    ] })
  ] });
}
function $s(e) {
  const t = As(e.history);
  return e.history.map((s, o) => ({ label: t[o], values: { down: s.downloadMbps || null, up: s.uploadMbps || null, ping: s.pingMs || null, jitter: s.jitterMs || null } }));
}
function Ds({ s: e }) {
  const { s: t } = e, s = $s(e), o = s.some((i) => i.values.jitter != null);
  return /* @__PURE__ */ n.jsxs("div", { className: "grid gap-3 @[860px]:grid-cols-2", children: [
    /* @__PURE__ */ n.jsxs(w, { title: "Bandwidth", icon: be, children: [
      /* @__PURE__ */ n.jsx(me, { items: [{ label: "Download", value: ke(t.download, t.unit), color: "var(--accent)" }, { label: "Upload", value: ke(t.upload, t.unit), color: "var(--warning)" }] }),
      s.length ? /* @__PURE__ */ n.jsx(Ze, { data: s, series: [{ key: "down", label: "Download", color: "var(--accent)" }, { key: "up", label: "Upload", color: "var(--warning)" }], formatValue: (i) => i.toFixed(0), ariaLabel: "Speed test bandwidth history" }) : /* @__PURE__ */ n.jsx(xe, { loading: e.loading })
    ] }),
    /* @__PURE__ */ n.jsxs(w, { title: "Latency", icon: re, children: [
      /* @__PURE__ */ n.jsx(me, { items: [{ label: "Ping", value: P(t.ping), color: "var(--accent)" }, ...o ? [{ label: "Jitter", value: P(t.jitter), color: "var(--warning)" }] : []] }),
      s.length ? /* @__PURE__ */ n.jsx(Ze, { data: s, series: [{ key: "ping", label: "Ping", color: "var(--accent)" }, ...o ? [{ key: "jitter", label: "Jitter", color: "var(--warning)" }] : []], fit: !0, formatValue: (i) => `${i.toFixed(0)} ms`, ariaLabel: "Speed test latency history" }) : /* @__PURE__ */ n.jsx(xe, { loading: e.loading })
    ] })
  ] });
}
function Bt({ icon: e = Ae, children: t }) {
  return /* @__PURE__ */ n.jsx(w, { children: /* @__PURE__ */ n.jsxs("span", { className: "flex items-start gap-2 text-[14px] text-muted", children: [
    /* @__PURE__ */ n.jsx(h, { icon: e, size: 16, className: "mt-0.5 shrink-0" }),
    t
  ] }) });
}
const Os = (e) => {
  var t;
  return ((t = e.run) == null ? void 0 : t.kind) === "update" ? "The Speedtest.net integration measures ping only while idle, so latency under load isn’t available. The Ookla Speedtest integration (HACS) adds it." : "Turn on the Ookla Speedtest latency sensors in Home Assistant (Settings → Devices & services → Ookla Speedtest → entities: download ping, upload ping and jitters are disabled by default), then run a test.";
};
function Rs(e) {
  return [
    { label: "Idle", icon: re, ping: e.ping, max: e.pingMax, jitter: e.jitter },
    { label: "While downloading", icon: be, ping: e.pingDown, max: e.pingDownMax, jitter: e.jitterDown },
    { label: "While uploading", icon: Ie, ping: e.pingUp, max: e.pingUpMax, jitter: e.jitterUp }
  ].filter((t) => t.ping != null || t.jitter != null);
}
function Bs({ s: e, jitter: t = !1 }) {
  const s = Rs(e), o = Math.max(1, ...s.map((r) => r.max ?? r.ping ?? 0)) * 1.08, i = e.ping ?? 0;
  return /* @__PURE__ */ n.jsx("div", { className: "flex flex-col gap-3", children: s.map((r) => {
    var d;
    const l = (r.ping ?? 0) - i, a = r.label === "Idle" ? null : ((d = q.find((p) => l <= p.upTo)) == null ? void 0 : d.tone) ?? "danger", c = a ? I[a] : "var(--accent)";
    return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-1", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "flex items-center gap-2 text-[13px]", children: [
        /* @__PURE__ */ n.jsx(h, { icon: r.icon, size: 14, className: "text-muted" }),
        /* @__PURE__ */ n.jsx("span", { className: "text-muted", children: r.label }),
        t && r.jitter != null ? /* @__PURE__ */ n.jsx("span", { className: "hidden text-[12px] text-muted @[480px]:inline", children: `jitter ${P(r.jitter)}` }) : null,
        /* @__PURE__ */ n.jsx("span", { className: "ml-auto font-mono font-semibold tabular-nums", children: r.ping != null ? P(r.ping) : "" }),
        r.label !== "Idle" && r.ping != null ? /* @__PURE__ */ n.jsx("span", { className: "w-16 text-right font-mono text-[12px] tabular-nums", style: { color: c }, children: `+${Math.max(0, l).toFixed(0)} ms` }) : /* @__PURE__ */ n.jsx("span", { className: "w-16" })
      ] }),
      r.ping != null ? /* @__PURE__ */ n.jsxs("div", { className: "relative h-3 rounded-full bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)]", children: [
        /* @__PURE__ */ n.jsx("span", { className: "absolute inset-y-0 left-0 rounded-full", style: { width: `${r.ping / o * 100}%`, background: c } }),
        r.max != null ? /* @__PURE__ */ n.jsx("span", { className: "absolute -inset-y-0.5 w-0.5 rounded-full opacity-70", style: { left: `${r.max / o * 100}%`, background: c }, title: `Highest ${P(r.max)}` }) : null
      ] }) : null,
      t && r.jitter != null ? /* @__PURE__ */ n.jsx("span", { className: "text-[12px] text-muted @[480px]:hidden", children: `Jitter ${P(r.jitter)}` }) : null
    ] }, r.label);
  }) });
}
function zs({ s: e }) {
  const t = Re(e.grade), s = t ? q.indexOf(t) : -1, o = s > 0 ? q[s - 1].upTo : 0, i = t && Number.isFinite(t.upTo) ? t.upTo : o * 2, r = e.bloat != null && s >= 0 ? Math.min(1, Math.max(0, (e.bloat - o) / (i - o || 1))) : 0.5, l = s >= 0 ? (s + r) / q.length * 100 : null;
  return /* @__PURE__ */ n.jsxs("div", { className: "relative min-w-0 pt-6", children: [
    l != null && e.bloat != null ? /* @__PURE__ */ n.jsx("span", { className: "absolute top-0 -translate-x-1/2 whitespace-nowrap text-[13px] font-semibold tabular-nums", style: { left: `${Math.min(92, Math.max(8, l))}%` }, children: `+${e.bloat.toFixed(0)} ms` }) : null,
    /* @__PURE__ */ n.jsx("div", { className: "flex gap-1", children: q.map((a, c) => /* @__PURE__ */ n.jsxs("div", { className: "flex min-w-0 flex-1 flex-col items-center gap-1", children: [
      /* @__PURE__ */ n.jsx("span", { className: R("h-3 w-full rounded-full", c === s ? "" : "opacity-35"), style: { background: I[a.tone] } }),
      /* @__PURE__ */ n.jsx("span", { className: R("text-[13px] tabular-nums", c === s ? "font-semibold" : "text-muted"), children: a.grade }),
      /* @__PURE__ */ n.jsx("span", { className: "hidden text-[11px] text-muted @[560px]:block", children: Number.isFinite(a.upTo) ? `≤ ${a.upTo}` : "> 600" })
    ] }, a.grade)) }),
    l != null ? /* @__PURE__ */ n.jsx("span", { className: "absolute top-[22px] h-5 w-0.5 -translate-x-1/2 rounded-full bg-[var(--foreground)]", style: { left: `${l}%` } }) : null
  ] });
}
function Ps({ s: e }) {
  const { s: t } = e;
  if (!Tn(t)) return /* @__PURE__ */ n.jsx(Bt, { children: Os(t) });
  const s = Re(t.grade);
  return /* @__PURE__ */ n.jsxs(w, { title: "Bufferbloat", icon: gn, aside: s ? /* @__PURE__ */ n.jsx(X, { tone: s.tone, children: s.words }) : null, children: [
    /* @__PURE__ */ n.jsxs("div", { className: "grid items-center gap-x-6 gap-y-3 @[640px]:grid-cols-[minmax(160px,auto)_1fr]", children: [
      /* @__PURE__ */ n.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ n.jsx("span", { className: "text-[56px] font-light leading-none", style: { color: s ? I[s.tone] : void 0 }, children: t.grade || "—" }),
        /* @__PURE__ */ n.jsx("span", { className: "max-w-[160px] text-[13px] text-muted", children: t.bloat != null ? `Ping rises by ${P(t.bloat)} while the line is busy` : "How much ping rises while the line is busy" })
      ] }),
      s ? /* @__PURE__ */ n.jsx(zs, { s: t }) : null
    ] }),
    /* @__PURE__ */ n.jsx(Bs, { s: t, jitter: !0 }),
    /* @__PURE__ */ n.jsx(me, { items: [{ label: "Average ping", color: "var(--accent)" }, { label: "Line: highest ping", color: "var(--muted)" }] })
  ] });
}
const Fs = (e) => {
  var t;
  return ((t = e.run) == null ? void 0 : t.kind) === "update" ? "The Speedtest.net integration doesn’t know your plan, so HAD can’t compare. The Ookla Speedtest integration (HACS) does." : "Set the speeds you pay for in the Ookla Speedtest options (Settings → Devices & services → Ookla Speedtest → Configure) and turn on its plan compliance sensors.";
};
function Us(e) {
  return [
    { label: "Download", icon: be, x: e.download, pct: e.downloadPlan, key: "downloadMbps" },
    { label: "Upload", icon: Ie, x: e.upload, pct: e.uploadPlan, key: "uploadMbps" }
  ].filter((t) => t.pct != null);
}
function Vs(e, t) {
  const s = vt(t.x, t.pct);
  return s ? dt(e.history.map((o) => o[t.key] / s * 100)) : null;
}
function Gs({ s: e }) {
  const { s: t } = e, s = Us(t);
  return s.length ? /* @__PURE__ */ n.jsx("div", { className: "grid gap-3 @[640px]:grid-cols-2", children: s.map((o) => /* @__PURE__ */ n.jsxs(w, { title: o.label, icon: o.icon, aside: /* @__PURE__ */ n.jsx(X, { tone: An(o.pct), children: Hn(o.pct) }), children: [
    /* @__PURE__ */ n.jsx("div", { className: "mx-auto w-full max-w-[220px]", children: /* @__PURE__ */ n.jsx(ct, { value: Math.min(100, o.pct), text: `${o.pct.toFixed(0)}%`, label: "of the plan", icon: o.icon, zones: xn(50, 80), range: Vs(e, o) }) }),
    /* @__PURE__ */ n.jsx(me, { items: [{ label: "Measured", value: ke(o.x, t.unit), color: "var(--accent)" }, { label: "Plan", value: ke(vt(o.x, o.pct), t.unit), color: "var(--muted)" }] })
  ] }, o.label)) }) : /* @__PURE__ */ n.jsx(Bt, { icon: pt, children: Fs(t) });
}
function Zs({ net: e }) {
  const t = e.speed, s = f.useMemo(() => ({ s: t, history: e.speedHistory, loading: e.loadingHistory, act: { run: e.runTest } }), [t, e.speedHistory, e.loadingHistory, e.runTest]);
  return /* @__PURE__ */ n.jsxs("div", { className: "flex flex-col gap-7", children: [
    /* @__PURE__ */ n.jsx(A, { id: "speed-overview", title: "Speed test", summary: t.isp || void 0, icon: st, children: /* @__PURE__ */ n.jsx(Is, { s }) }),
    /* @__PURE__ */ n.jsx(A, { id: "speed-history", title: "History", summary: "Hourly, from the recorder", icon: ut, children: /* @__PURE__ */ n.jsx(Ds, { s }) }),
    /* @__PURE__ */ n.jsx(A, { id: "speed-bufferbloat", title: "Latency under load", summary: "Bufferbloat", icon: oe, children: /* @__PURE__ */ n.jsx(Ps, { s }) }),
    /* @__PURE__ */ n.jsx(A, { id: "speed-plan", title: "Your plan", summary: "Measured against the speed you pay for", icon: pt, children: /* @__PURE__ */ n.jsx(Gs, { s }) })
  ] });
}
const qs = [
  { id: "1D", label: "Day" },
  { id: "1W", label: "Week" },
  { id: "1M", label: "Month" },
  { id: "3M", label: "3 months" }
], Qs = [
  { id: "router", title: "Router", icon: G },
  { id: "adguard", title: "AdGuard Home", icon: Q },
  { id: "speed", title: "Speed test", icon: st }
];
function fo() {
  var m;
  const e = Se((x) => x.rawStates), t = Se((x) => x.serverUrl), s = f.useMemo(() => ({ router: !!at(e), adguard: !!it(e), speed: !!lt(e) }), [e]), o = Qs.filter((x) => s[x.id]), [i, r] = f.useState("router"), l = s[i] ? i : ((m = o[0]) == null ? void 0 : m.id) ?? "router", a = _n(l), c = f.useRef(a.refresh);
  c.current = a.refresh;
  const d = f.useMemo(() => [{ id: "refresh", label: "Refresh history", icon: mn, onAction: () => void c.current() }], []);
  Yt({ menu: d });
  const p = /* @__PURE__ */ n.jsxs("div", { className: "@container flex flex-col gap-6", children: [
    /* @__PURE__ */ n.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
      o.length > 1 ? /* @__PURE__ */ n.jsx(nn, { items: o, value: l, onChange: (x) => r(x), label: "Network sections", mobileIconOnlyInactive: !0, className: "min-w-0" }) : null,
      /* @__PURE__ */ n.jsx("div", { className: "ml-auto", children: /* @__PURE__ */ n.jsx(sn, { options: qs, value: a.range, onChange: (x) => a.setRange(x) }) })
    ] }),
    l === "router" && a.router ? /* @__PURE__ */ n.jsx(_s, { net: a }) : l === "adguard" && a.adguard ? /* @__PURE__ */ n.jsx(En, { net: a }) : l === "speed" && a.speed ? /* @__PURE__ */ n.jsx(Zs, { net: a }) : null
  ] });
  return /* @__PURE__ */ n.jsx("div", { className: "min-w-0", children: a.loading ? /* @__PURE__ */ n.jsx(on, {}) : a.offline ? /* @__PURE__ */ n.jsx(rn, { children: o.length ? p : null }) : a.notSetUp ? /* @__PURE__ */ n.jsx(an, { haUrl: t, icon: G, title: "Nothing to show yet", body: "Add your TP-Link router, AdGuard Home or the Ookla speed test integration in Home Assistant to see them here." }) : p });
}
export {
  fo as default
};
