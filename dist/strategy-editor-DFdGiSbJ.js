import { C as c, g as m, V as l, o as _, s as p } from "./cards-uD8TN-5a.js";
const i = (e, o, s) => _(e, (t) => t.value, p(s)).map((t) => t.value).filter((t) => !p(o).includes(t));
function w(e, o) {
  const s = { ...e }, t = (d, n, u, r) => {
    const f = u.map((a) => a.value).filter((a) => !r.includes(a));
    if (f.length ? s[d] = f : delete s[d], !n) return;
    const v = u.map((a) => a.value).filter((a) => r.includes(a));
    r.join() !== v.join() ? s[n] = r : delete s[n];
  };
  return t("hide_views", "view_order", l, o.pages ?? []), t("hide_sections", "section_order", m, o.sections ?? []), t("hide_cards", null, c, o.cards ?? []), o.ha_theme ? s.ha_theme = !0 : delete s.ha_theme, s;
}
const h = (e, o) => ({ select: { multiple: !0, reorder: o, options: e } }), E = [
  { name: "pages", selector: h(l, !0) },
  { name: "sections", selector: h(m, !0) },
  { name: "cards", selector: h(c, !1) },
  { name: "ha_theme", selector: { boolean: {} } }
], C = { pages: "Pages", sections: "Overview sections", cards: "Overview cards", ha_theme: "Use my Home Assistant theme colour" }, H = {
  pages: "Drag to reorder. A page shows only when your home has what it needs. The Overview is always first.",
  sections: "Drag to reorder the Overview’s sections.",
  cards: "A card shows only when your home has what it needs.",
  ha_theme: "Every card takes your HA theme’s primary colour instead of HAD’s page colours."
}, g = "at-home-strategy-editor";
customElements.get(g) || customElements.define(g, class extends HTMLElement {
  constructor() {
    super(), this.config = { type: "custom:at-home" }, this.form = document.createElement("ha-form"), this.attachShadow({ mode: "open" }).append(this.form), this.form.schema = E, this.form.computeLabel = (e) => C[e.name] ?? e.name, this.form.computeHelper = (e) => H[e.name] ?? "", this.form.addEventListener("value-changed", (e) => {
      e.stopPropagation(), this.config = w(this.config, e.detail.value), this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
    });
  }
  set hass(e) {
    this.form.hass = e;
  }
  setConfig(e) {
    this.config = e, this.form.data = {
      pages: i(l, e.hide_views, e.view_order),
      sections: i(m, e.hide_sections, e.section_order),
      cards: i(c, e.hide_cards, null),
      ha_theme: e.ha_theme === !0
    };
  }
});
export {
  w as toOptions
};
