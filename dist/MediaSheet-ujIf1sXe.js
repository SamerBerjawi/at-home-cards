import { r as f, cA as se, j as t, B as I, H as C, b$ as b, bf as U, cO as ne, cM as oe, c as v, c0 as Z, dE as G, aI as K, dF as J, dG as ae, dH as M, d as re, dI as le, dJ as ie, dK as ce, dL as de, N as ue, O as me, Q as T, ap as W, dM as pe, aq as xe, Z as V, R as fe, dN as q, _ as he, an as R, dO as ge, cv as ye } from "./cards-D4xllC4t.js";
import { V as je } from "./VolumeHighIcon-Mfjv3Rgz.js";
import { T as ve } from "./ControlParts-D6heHA5z.js";
import { g as ke } from "./sheetLists-C_TLGBXH.js";
import { R as we } from "./RepeatOne01Icon-Cjax8GcI.js";
const Ne = [
  ["path", { d: "M3 15C3 12.1911 3 10.7866 3.67412 9.77772C3.96596 9.34096 4.34096 8.96596 4.77772 8.67412C5.78661 8 7.19108 8 10 8H14C16.8089 8 18.2134 8 19.2223 8.67412C19.659 8.96596 20.034 9.34096 20.3259 9.77772C21 10.7866 21 12.1911 21 15C21 17.8089 21 19.2134 20.3259 20.2223C20.034 20.659 19.659 21.034 19.2223 21.3259C18.2134 22 16.8089 22 14 22H10C7.19108 22 5.78661 22 4.77772 21.3259C4.34096 21.034 3.96596 20.659 3.67412 20.2223C3 19.2134 3 17.8089 3 15Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M12.5 16.5C12.5 17.3284 11.8284 18 11 18C10.1716 18 9.5 17.3284 9.5 16.5C9.5 15.6716 10.1716 15 11 15C11.8284 15 12.5 15.6716 12.5 16.5ZM12.5 16.5V11.5C12.5 11.5 12.9 13.2333 14.5 13.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M19 8C18.9821 6.76022 18.89 6.05733 18.4182 5.58579C17.8321 5 16.8888 5 15.0022 5H8.99783C7.11118 5 6.16786 5 5.58176 5.58579C5.10996 6.05733 5.01794 6.76022 5 8", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "2" }],
  ["path", { d: "M17 5C17 4.06812 17 3.60218 16.8478 3.23463C16.6448 2.74458 16.2554 2.35523 15.7654 2.15224C15.3978 2 14.9319 2 14 2H10C9.06812 2 8.60218 2 8.23463 2.15224C7.74458 2.35523 7.35523 2.74458 7.15224 3.23463C7 3.60218 7 4.06812 7 5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "3" }]
], $ = [
  ["path", { d: "M3.5 10C3.5 6.22876 3.5 4.34315 4.7448 3.17157C5.98959 2 7.99306 2 12 2C16.0069 2 18.0104 2 19.2552 3.17157C20.5 4.34315 20.5 6.22876 20.5 10V14C20.5 17.7712 20.5 19.6569 19.2552 20.8284C18.0104 22 16.0069 22 12 22C7.99306 22 5.98959 22 4.7448 20.8284C3.5 19.6569 3.5 17.7712 3.5 14V10Z", stroke: "currentColor", strokeWidth: "1.5", key: "0" }],
  ["circle", { cx: "12", cy: "14.5", r: "3.5", stroke: "currentColor", strokeWidth: "1.5", key: "1" }],
  ["path", { d: "M10 6H14", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "2" }]
], Ce = [
  ["path", { d: "M14 14.8135V9.18646C14 6.04126 14 4.46866 13.0747 4.0773C12.1494 3.68593 11.0603 4.79793 8.88232 7.02192C7.75439 8.17365 7.11085 8.42869 5.50604 8.42869C4.10257 8.42869 3.40084 8.42869 2.89675 8.77262C1.85035 9.48655 2.00852 10.882 2.00852 12C2.00852 13.118 1.85035 14.5134 2.89675 15.2274C3.40084 15.5713 4.10257 15.5713 5.50604 15.5713C7.11085 15.5713 7.75439 15.8264 8.88232 16.9781C11.0603 19.2021 12.1494 20.3141 13.0747 19.9227C14 19.5313 14 17.9587 14 14.8135Z", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "1.5", key: "0" }],
  ["path", { d: "M18 10L22 14M18 14L22 10", stroke: "currentColor", strokeLinecap: "round", strokeWidth: "1.5", key: "1" }]
];
function Pe() {
  const n = f.useContext(se), [c, d] = f.useState(() => typeof document > "u" || document.documentElement.classList.contains("dark") ? !0 : !!document.querySelector(".pro.dark"));
  return f.useEffect(() => {
    if (typeof document > "u") return;
    const h = () => {
      d(
        document.documentElement.classList.contains("dark") || !!document.querySelector(".pro.dark")
      );
    };
    h();
    const u = new MutationObserver(h);
    u.observe(document.documentElement, { attributes: !0, attributeFilter: ["class"] });
    const l = document.querySelector(".pro");
    return l && u.observe(l, { attributes: !0, attributeFilter: ["class"] }), () => u.disconnect();
  }, []), n ?? c;
}
function X({
  rawImage: n,
  alt: c,
  serverUrl: d,
  sizeClass: h,
  palette: u,
  iconSize: l = 22
}) {
  const { imageUrl: o } = J(n || void 0);
  return /* @__PURE__ */ t.jsx(
    "div",
    {
      className: v(
        "relative shrink-0 overflow-hidden shadow-sm ring-1 ring-black/10 dark:ring-white/10",
        h
      ),
      style: o ? void 0 : {
        background: `linear-gradient(135deg, ${u.badgeBg}, transparent 120%)`
      },
      children: o ? /* @__PURE__ */ t.jsx(
        "img",
        {
          src: o,
          alt: c,
          loading: "lazy",
          decoding: "async",
          className: "size-full object-cover"
        }
      ) : /* @__PURE__ */ t.jsx("div", { className: "grid size-full place-items-center", style: { color: u.primary }, children: /* @__PURE__ */ t.jsx(C, { icon: K, size: l }) })
    }
  );
}
function be({
  volumePct: n,
  isMuted: c,
  isDisabled: d,
  accentColor: h,
  onToggleMute: u,
  onCommitVolume: l
}) {
  const [o, p] = f.useState(null), m = c ? 0 : o ?? n;
  return /* @__PURE__ */ t.jsxs(
    "div",
    {
      className: "flex min-w-0 items-center gap-2",
      "data-card-click": "ignore",
      onPointerDown: (i) => i.stopPropagation(),
      children: [
        /* @__PURE__ */ t.jsx(
          I,
          {
            isIconOnly: !0,
            size: "sm",
            variant: "ghost",
            "aria-label": c ? "Unmute volume" : "Mute volume",
            className: "size-7 min-w-7 shrink-0",
            onPress: u,
            children: /* @__PURE__ */ t.jsx(
              C,
              {
                icon: c || m === 0 ? Ce : je,
                size: 15,
                className: c ? "text-danger" : "text-muted"
              }
            )
          }
        ),
        /* @__PURE__ */ t.jsx(
          b,
          {
            "aria-label": "Speaker volume",
            minValue: 0,
            maxValue: 100,
            step: 1,
            value: m,
            isDisabled: d,
            onChange: (i) => p(Array.isArray(i) ? i[0] : i),
            onChangeEnd: (i) => {
              const k = Array.isArray(i) ? i[0] : i;
              p(null), l(k);
            },
            className: "min-w-0 flex-1",
            style: { "--accent": h },
            children: /* @__PURE__ */ t.jsxs(b.Track, { children: [
              /* @__PURE__ */ t.jsx(b.Fill, {}),
              /* @__PURE__ */ t.jsx(b.Thumb, {})
            ] })
          }
        ),
        /* @__PURE__ */ t.jsxs("span", { className: "w-8 shrink-0 text-right font-mono text-[11px] font-semibold text-foreground", children: [
          Math.round(m),
          "%"
        ] })
      ]
    }
  );
}
function Se({
  tracks: n,
  queueSource: c,
  sourceList: d,
  activeSource: h,
  serverUrl: u,
  palette: l,
  isExpanded: o,
  onToggleExpand: p,
  onPlayTrack: m,
  onSelectSource: i,
  onNextTrack: k,
  supportsNext: L,
  compact: j = !1,
  showToggleHeader: w = !0
}) {
  return /* @__PURE__ */ t.jsxs(
    "div",
    {
      className: "flex flex-col gap-2",
      "data-card-click": "ignore",
      onPointerDown: (e) => e.stopPropagation(),
      children: [
        w ? /* @__PURE__ */ t.jsxs(
          I,
          {
            size: "sm",
            variant: "tertiary",
            className: v("w-full justify-between px-2.5", j ? "h-8 text-xs" : "h-9 text-xs"),
            "aria-expanded": o,
            onPress: p,
            children: [
              /* @__PURE__ */ t.jsxs("span", { className: "inline-flex items-center gap-2 font-semibold", children: [
                /* @__PURE__ */ t.jsx(C, { icon: Ne, size: 14, style: { color: l.primary } }),
                /* @__PURE__ */ t.jsx("span", { children: "Up next" })
              ] }),
              /* @__PURE__ */ t.jsxs("span", { className: "inline-flex items-center gap-1.5", children: [
                n.length > 0 ? /* @__PURE__ */ t.jsx(
                  U,
                  {
                    size: "sm",
                    variant: "soft",
                    color: "accent",
                    className: "static transform-none! min-h-4.5 min-w-0 rounded-full border-0 px-1.5 py-0 text-[10px] font-semibold",
                    children: /* @__PURE__ */ t.jsx(U.Label, { className: "font-mono", children: n.length })
                  }
                ) : null,
                /* @__PURE__ */ t.jsx(C, { icon: o ? ne : oe, size: 14 })
              ] })
            ]
          }
        ) : null,
        o ? /* @__PURE__ */ t.jsx("div", { className: "flex flex-col gap-1.5 rounded-xl bg-default/55 p-2 backdrop-blur-xs", children: n.length > 0 ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
          /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between px-1 text-[10px] font-medium text-muted", children: [
            /* @__PURE__ */ t.jsx("span", { children: c === "live" ? "Playing next queue" : "Queued next (Demo)" }),
            /* @__PURE__ */ t.jsx("span", { children: "Tap a track to play" })
          ] }),
          /* @__PURE__ */ t.jsx("div", { className: v("flex flex-col gap-1", j && "max-h-40 overflow-y-auto"), children: n.map((e, S) => /* @__PURE__ */ t.jsxs(
            I,
            {
              variant: "ghost",
              className: "h-auto w-full justify-between gap-2.5 rounded-lg px-2 py-1.5 text-left",
              onPress: () => m(e),
              children: [
                /* @__PURE__ */ t.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2.5", children: [
                  /* @__PURE__ */ t.jsx("span", { className: "w-3.5 shrink-0 font-mono text-[10px] text-muted", children: S + 1 }),
                  /* @__PURE__ */ t.jsx(
                    X,
                    {
                      rawImage: e.albumArt,
                      alt: e.title,
                      serverUrl: u,
                      sizeClass: "size-8 rounded-lg",
                      palette: l,
                      iconSize: 14
                    }
                  ),
                  /* @__PURE__ */ t.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
                    /* @__PURE__ */ t.jsx("span", { className: "truncate text-xs font-semibold text-foreground", children: e.title }),
                    /* @__PURE__ */ t.jsx("span", { className: "truncate text-[11px] text-muted", children: e.artist })
                  ] })
                ] }),
                /* @__PURE__ */ t.jsxs("span", { className: "flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-muted", children: [
                  /* @__PURE__ */ t.jsx("span", { children: e.durationLabel }),
                  /* @__PURE__ */ t.jsx(C, { icon: Z, size: 12, style: { color: l.primary } })
                ] })
              ]
            },
            e.id
          )) })
        ] }) : /* @__PURE__ */ t.jsxs("div", { className: "flex flex-col gap-2 px-1 py-1 text-xs text-muted", children: [
          /* @__PURE__ */ t.jsx("p", { children: "Home Assistant does not expose an Up Next queue for this speaker." }),
          /* @__PURE__ */ t.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
            L && k ? /* @__PURE__ */ t.jsxs(I, { size: "sm", variant: "secondary", onPress: k, children: [
              /* @__PURE__ */ t.jsx(C, { icon: G, size: 13 }),
              "Skip to next track"
            ] }) : null,
            i && d.slice(0, 3).map((e) => /* @__PURE__ */ t.jsx(
              I,
              {
                size: "sm",
                variant: h === e ? "primary" : "tertiary",
                onPress: () => i(e),
                children: e
              },
              e
            ))
          ] })
        ] }) }) : null
      ]
    }
  );
}
function Me({
  title: n,
  artist: c,
  duration: d,
  currentPosition: h,
  isPlaying: u,
  isDisabled: l = !1,
  onSeek: o,
  onScrubbingChange: p,
  palette: m,
  darkMode: i,
  barCount: k = 40,
  layout: L = "stacked",
  compact: j = !1
}) {
  const w = f.useRef(null), [e, S] = f.useState(null), [N, O] = f.useState(null), x = d > 0 ? d : 220, z = f.useMemo(
    () => ae(n, c, x, k),
    [n, c, x, k]
  ), P = Math.max(
    0,
    Math.min(x, e !== null ? e : h)
  ), s = x > 0 ? P / x : 0, a = Math.min(z.length - 1, Math.floor(s * z.length)), D = i ? m.light : m.badgeText || m.primary, A = e ?? N, B = A !== null && x > 0 ? Math.max(0.06, Math.min(0.94, A / x)) : null, _ = (r) => {
    const y = w.current;
    if (!y) return null;
    const g = y.getBoundingClientRect();
    if (g.width <= 0) return null;
    const H = Math.max(0, Math.min(1, (r - g.left) / g.width));
    return Math.round(H * x);
  }, Y = (r) => {
    const y = Array.isArray(r) ? r[0] : r, g = Math.round(y);
    S(g), p == null || p(!0, g);
  }, ee = (r) => {
    const y = Array.isArray(r) ? r[0] : r, g = Math.round(y);
    S(null), p == null || p(!1, null), o(g);
  }, E = /* @__PURE__ */ t.jsxs(
    "div",
    {
      ref: w,
      className: "relative min-w-0 flex-1 select-none",
      "data-card-click": "ignore",
      onPointerDown: (r) => r.stopPropagation(),
      onPointerMove: (r) => {
        l || O(_(r.clientX));
      },
      onPointerLeave: () => O(null),
      children: [
        A !== null && B !== null ? /* @__PURE__ */ t.jsx(
          "div",
          {
            className: "pointer-events-none absolute -top-6 z-20 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-1.5 py-0.5 font-mono text-[10px] font-semibold text-background shadow-sm",
            style: { left: `${B * 100}%` },
            children: M(A)
          }
        ) : null,
        /* @__PURE__ */ t.jsx(
          b,
          {
            "aria-label": `Seek ${n}`,
            minValue: 0,
            maxValue: x,
            step: 1,
            value: P,
            isDisabled: l,
            onChange: Y,
            onChangeEnd: ee,
            className: "w-full gap-0",
            children: /* @__PURE__ */ t.jsxs(
              b.Track,
              {
                className: v(
                  "pro-waveform-track relative flex w-full cursor-pointer items-center justify-between gap-[1.5px] overflow-visible rounded-lg bg-transparent px-0.5",
                  j ? "h-7" : "h-9"
                ),
                children: [
                  z.map((r, y) => {
                    const g = y <= a, H = u && y === a, te = u && Math.abs(y - a) === 1;
                    return /* @__PURE__ */ t.jsx(
                      "span",
                      {
                        "aria-hidden": "true",
                        className: v(
                          "pointer-events-none relative flex h-full min-w-[1.5px] flex-1 items-center justify-center"
                        ),
                        children: /* @__PURE__ */ t.jsx(
                          "span",
                          {
                            className: v(
                              "w-full rounded-full transition-[transform,opacity,background-color] duration-150",
                              g ? "opacity-100" : i ? "bg-white/20 opacity-85" : "bg-foreground/15 opacity-85",
                              H && "scale-y-115 animate-pulse",
                              te && "scale-y-105"
                            ),
                            style: {
                              height: `${r}%`,
                              minHeight: "3px",
                              background: g ? m.waveformPlayedGradient : void 0,
                              boxShadow: g ? `0 0 6px ${m.glowSubtle}` : void 0
                            }
                          }
                        )
                      },
                      y
                    );
                  }),
                  /* @__PURE__ */ t.jsx(
                    b.Thumb,
                    {
                      className: v(
                        "pro-waveform-thumb top-1/2 z-10 h-full w-[3px] rounded-full border-0 shadow-none ring-0 transition-[left] duration-75",
                        j ? "h-6" : "h-8"
                      ),
                      style: {
                        backgroundColor: i ? m.light : m.primary,
                        boxShadow: `0 0 8px ${m.glow}`
                      }
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  );
  return L === "inline" ? /* @__PURE__ */ t.jsxs(
    "div",
    {
      className: v("flex w-full items-center select-none", j ? "gap-1.5" : "gap-2"),
      "data-card-click": "ignore",
      onPointerDown: (r) => r.stopPropagation(),
      children: [
        /* @__PURE__ */ t.jsx(
          "span",
          {
            className: v(
              "shrink-0 font-mono text-[10px] font-semibold",
              j ? "min-w-6.5" : "min-w-8"
            ),
            style: { color: D },
            children: M(P)
          }
        ),
        E,
        /* @__PURE__ */ t.jsx(
          "span",
          {
            className: v(
              "shrink-0 text-right font-mono text-[10px] font-medium text-muted",
              j ? "min-w-6.5" : "min-w-8"
            ),
            children: d > 0 ? M(d) : M(x)
          }
        )
      ]
    }
  ) : /* @__PURE__ */ t.jsxs(
    "div",
    {
      className: "flex w-full flex-col gap-1 select-none",
      "data-card-click": "ignore",
      onPointerDown: (r) => r.stopPropagation(),
      children: [
        E,
        /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between px-0.5 font-mono text-[11px]", children: [
          /* @__PURE__ */ t.jsx("span", { className: "font-semibold", style: { color: D }, children: M(P) }),
          /* @__PURE__ */ t.jsx("span", { className: "font-medium text-muted", children: d > 0 ? `-${M(Math.max(0, d - P))}` : "Live" })
        ] })
      ]
    }
  );
}
const F = "h-8 gap-1.5 rounded-full px-3 text-xs", Q = (n) => /tv|television|shield|chromecast|apple tv/i.test(`${n.deviceKindLabel} ${n.name}`);
function Ae({ model: n, itemId: c, onClose: d, page: h }) {
  const u = re((s) => s.serverUrl) ?? "", l = le((s) => s.select), o = ie(n), p = Pe(), [m, i] = f.useState(!0), [k, L] = f.useState(!1), [j, w] = f.useState(null);
  f.useEffect(() => {
    c && l(c);
  }, [c, l]);
  const e = n.activePlayer, { imageUrl: S } = J((e == null ? void 0 : e.rawImage) || void 0), N = ce(S || null, { title: e == null ? void 0 : e.title, artist: e == null ? void 0 : e.artist, darkMode: p }), { currentPosition: O, duration: x } = de(n.activeEntity, k, j, !!e), z = f.useMemo(() => ke(n.players, (s) => s.roomName, ["Other"]), [n.players]), P = (s) => {
    e && (w(s), o.seek(e.entityId, s), window.setTimeout(() => w(null), 900));
  };
  return /* @__PURE__ */ t.jsx(
    ue,
    {
      page: h,
      title: "Media details",
      onClose: d,
      hero: /* @__PURE__ */ t.jsx(
        he,
        {
          icon: e && Q(e) ? q : $,
          eyebrow: e ? [e.shortName, e.roomName].filter(Boolean).join(" · ") : "Media",
          background: e && !e.isOff ? `linear-gradient(150deg, ${N.primary}, ${N.dark})` : void 0,
          tone: "night",
          headline: e ? e.isOff ? "Off" : e.title || e.state : "No players",
          sub: e && !e.isOff ? [e.artist, e.album].filter(Boolean).join(" · ") || void 0 : n.totalCount > 0 ? n.subtitleText : void 0,
          aside: e && !e.isOff ? /* @__PURE__ */ t.jsx(X, { rawImage: e.rawImage, alt: e.title, serverUrl: u, sizeClass: "size-20 sm:size-28 rounded-2xl", palette: N, iconSize: 30 }) : null,
          onClose: d,
          actions: e && !e.isOff && e.supportsPlayPause ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
            e.supportsNextPrev ? /* @__PURE__ */ t.jsx(R, { icon: ge, ariaLabel: "Previous", onPress: () => o.prev(e.entityId), children: /* @__PURE__ */ t.jsx("span", { className: "sr-only", children: "Previous" }) }) : null,
            /* @__PURE__ */ t.jsx(R, { icon: e.isPlaying ? ye : Z, solid: !0, onPress: () => o.playPause(e.entityId), children: e.isPlaying ? "Pause" : "Play" }),
            e.supportsNextPrev ? /* @__PURE__ */ t.jsx(R, { icon: G, ariaLabel: "Next", onPress: () => o.next(e.entityId), children: /* @__PURE__ */ t.jsx("span", { className: "sr-only", children: "Next" }) }) : null
          ] }) : null
        }
      ),
      toolbar: n.players.length > 1 && e ? /* @__PURE__ */ t.jsx(V, { label: "Player", value: e.entityId, onChange: l, options: n.players.map((s) => ({ id: s.entityId, label: s.shortName, icon: s.isPlaying ? K : void 0 })) }) : null,
      children: e ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
        e.isOff ? null : /* @__PURE__ */ t.jsx(T, { title: "Playback", plain: !0, children: /* @__PURE__ */ t.jsxs("div", { className: "pro-surface flex flex-col gap-3 rounded-[18px] p-3.5", children: [
          e.durationSecs > 0 || x > 0 ? /* @__PURE__ */ t.jsx(
            Me,
            {
              title: e.title,
              artist: e.artist,
              duration: x || e.durationSecs,
              currentPosition: O,
              isPlaying: e.isPlaying,
              isDisabled: !e.supportsSeek,
              onSeek: P,
              onScrubbingChange: (s, a) => {
                L(s), w(a);
              },
              palette: N,
              darkMode: p,
              barCount: 48,
              layout: "stacked"
            }
          ) : null,
          e.supportsVolume ? /* @__PURE__ */ t.jsx(
            be,
            {
              volumePct: e.volumePct,
              isMuted: e.isMuted,
              isDisabled: !e.supportsVolume,
              accentColor: N.primary,
              onToggleMute: () => o.toggleMute(e.entityId, !e.isMuted),
              onCommitVolume: (s) => o.setVolume(e.entityId, s)
            }
          ) : null,
          e.supportsShuffle || e.supportsRepeat ? /* @__PURE__ */ t.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
            e.supportsShuffle ? /* @__PURE__ */ t.jsxs(W, { size: "sm", isSelected: e.shuffle, onChange: () => o.toggleShuffle(e.entityId, !e.shuffle), className: F, children: [
              /* @__PURE__ */ t.jsx(C, { icon: pe, size: 14 }),
              "Shuffle"
            ] }) : null,
            e.supportsRepeat ? /* @__PURE__ */ t.jsxs(W, { size: "sm", isSelected: e.repeat !== "off", onChange: () => o.cycleRepeat(e.entityId, e.repeat), className: F, children: [
              /* @__PURE__ */ t.jsx(C, { icon: e.repeat === "one" ? we : xe, size: 14 }),
              e.repeat === "one" ? "Repeat one" : e.repeat === "all" ? "Repeat all" : "Repeat"
            ] }) : null
          ] }) : null
        ] }) }),
        !e.isOff && e.upNextQueue.length > 0 ? /* @__PURE__ */ t.jsx(T, { title: "Up next", plain: !0, children: /* @__PURE__ */ t.jsx(
          Se,
          {
            tracks: e.upNextQueue,
            queueSource: e.queueSource,
            sourceList: e.sourceList,
            activeSource: e.source,
            serverUrl: u,
            palette: N,
            isExpanded: m,
            onToggleExpand: () => i((s) => !s),
            onPlayTrack: (s) => o.playQueueTrack(e.entityId, s),
            onSelectSource: (s) => o.selectSource(e.entityId, s),
            onNextTrack: () => o.next(e.entityId),
            supportsNext: e.supportsNextPrev,
            showToggleHeader: !1
          }
        ) }) : null,
        e.sourceList.length > 1 ? /* @__PURE__ */ t.jsx(T, { title: "Source", plain: !0, children: /* @__PURE__ */ t.jsx(V, { label: `${e.name} source`, value: e.source ?? "", onChange: (s) => o.selectSource(e.entityId, s), options: e.sourceList.map((s) => ({ id: s, label: s })) }) }) : null,
        e.soundModeList.length > 1 ? /* @__PURE__ */ t.jsx(T, { title: "Sound", plain: !0, children: /* @__PURE__ */ t.jsx(V, { label: `${e.name} sound mode`, value: e.soundMode ?? "", onChange: (s) => o.selectSoundMode(e.entityId, s), options: e.soundModeList.map((s) => ({ id: s, label: s })) }) }) : null,
        z.map((s) => /* @__PURE__ */ t.jsx(T, { title: s.key, children: s.items.map((a) => /* @__PURE__ */ t.jsx(
          fe,
          {
            icon: Q(a) ? q : $,
            tone: a.isPlaying ? "active" : "default",
            title: a.shortName,
            subtitle: a.isOff ? "Off" : a.isPlaying ? [a.title, a.artist].filter(Boolean).join(" · ") || "Playing" : a.isPaused ? `Paused${a.title ? ` · ${a.title}` : ""}` : a.state,
            trailing: /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
              a.entityId !== e.entityId ? /* @__PURE__ */ t.jsx(I, { size: "sm", variant: "ghost", onPress: () => l(a.entityId), className: "h-8 rounded-full px-2.5 text-xs", children: "Show" }) : /* @__PURE__ */ t.jsx("span", { className: "px-1 text-xs font-medium text-[var(--accent)]", children: "Shown" }),
              a.supportsTurnOnOff ? /* @__PURE__ */ t.jsx(ve, { isSelected: !a.isOff, onChange: () => o.togglePower(a.entityId), label: `${a.name} ${a.isOff ? "off" : "on"}` }) : null
            ] })
          },
          a.entityId
        )) }, s.key))
      ] }) : /* @__PURE__ */ t.jsx(me, { icon: $, title: "No media players yet", text: "Speakers and TVs from Home Assistant show up here." })
    }
  );
}
export {
  Ae as default
};
