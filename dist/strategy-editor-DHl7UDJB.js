import { A as y, C as l, V as h, E as w, G as f, I as z, T as v } from "./cards-BmBoi7uw.js";
const n = "default", j = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {}, d = (e, t, s) => w(e, (o) => o.value, f(s)).map((o) => o.value).filter((o) => !f(t).includes(o));
function L(e, t, s = []) {
  const o = { ...e }, c = (r, a, u, i) => {
    const p = u.map((m) => m.value).filter((m) => !i.includes(m));
    if (p.length ? o[r] = p : delete o[r], !a) return;
    const E = u.map((m) => m.value).filter((m) => i.includes(m));
    i.join() !== E.join() ? o[a] = i : delete o[a];
  };
  return c("hide_views", "view_order", h, t.pages ?? []), s.length && c("hide_rooms", "room_order", s, t.rooms ?? []), ((r, a) => {
    Object.keys(a).length ? o[r] = a : delete o[r];
  })("room_options", Object.fromEntries(Object.keys(l).filter((r) => r in t && t[r] !== l[r]).map((r) => [r, t[r]]))), t.room_size && t.room_size !== n ? o.room_size = t.room_size : delete o.room_size, t.ha_theme ? o.ha_theme = !0 : delete o.ha_theme, o;
}
const _ = (e, t) => ({ select: { multiple: !0, reorder: t, options: e } }), A = (e) => v[e] ? `Tile ${e.replace("x", " × ")}` : e === "2x0.5" ? "Strip 2 × ½" : e.replace("x", " × ");
function O(e) {
  var s;
  const t = ((s = customElements.get(`at-home-${e}-card`)) == null ? void 0 : s.sizes) ?? z.filter((o) => o !== "2x0.5");
  return { select: { mode: "dropdown", options: [n, ...Object.keys(v), ...t].map((o) => ({ value: o, label: o === n ? "Default" : A(o) })) } };
}
const g = (e) => [
  { name: "pages", selector: _(h, !0) },
  { type: "expandable", name: "", flatten: !0, title: "Room tiles", schema: [
    ...e.length ? [{ name: "rooms", selector: _(e, !0) }] : [],
    { name: "room_size", selector: O("room") },
    { name: "metric", selector: { select: { options: [{ value: "temperature", label: "Temperature" }, { value: "humidity", label: "Humidity" }] } } },
    ...Object.keys(l).filter((t) => t !== "metric").map((t) => ({ name: t, selector: { boolean: {} } }))
  ] },
  { name: "ha_theme", selector: { boolean: {} } }
], S = { ...y, pages: "Pages", rooms: "Rooms", room_size: "Room tile size", ha_theme: "Use my Home Assistant theme colour" }, x = {
  pages: "Drag to reorder. A page shows only when your home has what it needs. The Overview is always first. To arrange a page’s cards, open it and select Customize.",
  rooms: "Drag to reorder the Rooms view; remove a room to hide its tile. Its own view stays.",
  room_size: "Every room tile on the Rooms view.",
  ha_theme: "Every card takes your HA theme’s primary colour instead of HAD’s page colours."
}, b = "at-home-strategy-editor";
customElements.get(b) || customElements.define(b, class extends HTMLElement {
  constructor() {
    super(), this.config = { type: "custom:at-home" }, this.rooms = [], this.form = document.createElement("ha-form"), this.attachShadow({ mode: "open" }).append(this.form), this.form.schema = g([]), this.form.computeLabel = (e) => S[e.name] ?? e.name, this.form.computeHelper = (e) => x[e.name] ?? "", this.form.addEventListener("value-changed", (e) => {
      e.stopPropagation(), this.config = L(this.config, e.detail.value, this.rooms), this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
    });
  }
  set hass(e) {
    this.form.hass = e;
    const t = Object.values(e.areas ?? {}).sort((s, o) => s.name.localeCompare(o.name)).map((s) => ({ value: s.area_id, label: s.name }));
    t.map((s) => s.value + s.label).join() !== this.rooms.map((s) => s.value + s.label).join() && (this.rooms = t, this.form.schema = g(t), this.setConfig(this.config));
  }
  setConfig(e) {
    this.config = e, this.form.data = {
      pages: d(h, e.hide_views, e.view_order),
      rooms: d(this.rooms, e.hide_rooms, e.room_order),
      room_size: typeof e.room_size == "string" ? e.room_size : n,
      ...l,
      ...j(e.room_options),
      ha_theme: e.ha_theme === !0
    };
  }
});
export {
  L as toOptions
};
