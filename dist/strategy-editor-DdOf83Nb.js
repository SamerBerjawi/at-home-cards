import { g as I, h as d, i as p, C as _, k as f, V as v, o as H, s as w, l as A, T as S } from "./cards-Bp1C300k.js";
const n = "size:", m = "default", y = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {}, h = (e, s, o) => H(e, (t) => t.value, w(o)).map((t) => t.value).filter((t) => !w(s).includes(t));
function L(e, s, o = []) {
  const t = { ...e }, l = (r, i, E, c) => {
    const g = E.map((a) => a.value).filter((a) => !c.includes(a));
    if (g.length ? t[r] = g : delete t[r], !i) return;
    const j = E.map((a) => a.value).filter((a) => c.includes(a));
    c.join() !== j.join() ? t[i] = c : delete t[i];
  };
  l("hide_views", "view_order", v, s.pages ?? []), l("hide_sections", "section_order", f, s.sections ?? []), l("hide_cards", null, _, s.cards ?? []), o.length && l("hide_rooms", "room_order", o, s.rooms ?? []);
  const b = (r, i) => {
    Object.keys(i).length ? t[r] = i : delete t[r];
  };
  return b("card_sizes", Object.fromEntries(d.map((r) => [r.value, s[n + r.value]]).filter(([, r]) => typeof r == "string" && r !== m))), b("room_options", Object.fromEntries(Object.keys(p).filter((r) => r in s && s[r] !== p[r]).map((r) => [r, s[r]]))), s.room_size && s.room_size !== m ? t.room_size = s.room_size : delete t.room_size, s.ha_theme ? t.ha_theme = !0 : delete t.ha_theme, t;
}
const u = (e, s) => ({ select: { multiple: !0, reorder: s, options: e } }), x = (e) => S[e] ? `Tile ${e.replace("x", " × ")}` : e === "2x0.5" ? "Strip 2 × ½" : e.replace("x", " × ");
function O(e) {
  var o;
  const s = ((o = customElements.get(`at-home-${e}-card`)) == null ? void 0 : o.sizes) ?? A.filter((t) => t !== "2x0.5");
  return { select: { mode: "dropdown", options: [m, ...Object.keys(S), ...s].map((t) => ({ value: t, label: t === m ? "Default" : x(t) })) } };
}
const z = (e) => [
  { name: "pages", selector: u(v, !0) },
  { name: "sections", selector: u(f, !0) },
  { name: "cards", selector: u(_, !1) },
  { type: "expandable", name: "", flatten: !0, title: "Card sizes", schema: d.map((s) => ({ name: n + s.value, selector: O(s.value) })) },
  { type: "expandable", name: "", flatten: !0, title: "Room tiles", schema: [
    ...e.length ? [{ name: "rooms", selector: u(e, !0) }] : [],
    { name: "room_size", selector: O("room") },
    { name: "metric", selector: { select: { options: [{ value: "temperature", label: "Temperature" }, { value: "humidity", label: "Humidity" }] } } },
    ...Object.keys(p).filter((s) => s !== "metric").map((s) => ({ name: s, selector: { boolean: {} } }))
  ] },
  { name: "ha_theme", selector: { boolean: {} } }
], D = { ...I, pages: "Pages", sections: "Overview sections", cards: "Overview cards", rooms: "Rooms", room_size: "Room tile size", ha_theme: "Use my Home Assistant theme colour" }, T = {
  pages: "Drag to reorder. A page shows only when your home has what it needs. The Overview is always first.",
  sections: "Drag to reorder the Overview’s sections.",
  cards: "A card shows only when your home has what it needs.",
  rooms: "Drag to reorder the Rooms view; remove a room to hide its tile. Its own view stays.",
  room_size: "Every room tile on the Rooms view.",
  ha_theme: "Every card takes your HA theme’s primary colour instead of HAD’s page colours."
}, C = "at-home-strategy-editor";
customElements.get(C) || customElements.define(C, class extends HTMLElement {
  constructor() {
    super(), this.config = { type: "custom:at-home" }, this.rooms = [], this.form = document.createElement("ha-form"), this.attachShadow({ mode: "open" }).append(this.form), this.form.schema = z([]), this.form.computeLabel = (e) => {
      var s;
      return (e.name.startsWith(n) ? (s = d.find((o) => n + o.value === e.name)) == null ? void 0 : s.label : D[e.name]) ?? e.name;
    }, this.form.computeHelper = (e) => T[e.name] ?? "", this.form.addEventListener("value-changed", (e) => {
      e.stopPropagation(), this.config = L(this.config, e.detail.value, this.rooms), this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
    });
  }
  set hass(e) {
    this.form.hass = e;
    const s = Object.values(e.areas ?? {}).sort((o, t) => o.name.localeCompare(t.name)).map((o) => ({ value: o.area_id, label: o.name }));
    s.map((o) => o.value + o.label).join() !== this.rooms.map((o) => o.value + o.label).join() && (this.rooms = s, this.form.schema = z(s), this.setConfig(this.config));
  }
  setConfig(e) {
    this.config = e;
    const s = y(e.card_sizes);
    this.form.data = {
      pages: h(v, e.hide_views, e.view_order),
      sections: h(f, e.hide_sections, e.section_order),
      cards: h(_, e.hide_cards, null),
      ...Object.fromEntries(d.map((o) => [n + o.value, typeof s[o.value] == "string" ? s[o.value] : m])),
      rooms: h(this.rooms, e.hide_rooms, e.room_order),
      room_size: typeof e.room_size == "string" ? e.room_size : m,
      ...p,
      ...y(e.room_options),
      ha_theme: e.ha_theme === !0
    };
  }
});
export {
  L as toOptions
};
