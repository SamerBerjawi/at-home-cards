import { V as i, A as m, C as r } from "./cards-C9ynHw3g.js";
const c = (e, o, t) => m(e, (s) => s.value, r(t)).map((s) => s.value).filter((s) => !r(o).includes(s));
function l(e, o) {
  const t = { ...e }, s = i.map((a) => a.value).filter((a) => !(o.pages ?? []).includes(a));
  s.length ? t.hide_views = s : delete t.hide_views;
  const h = i.map((a) => a.value).filter((a) => (o.pages ?? []).includes(a));
  return (o.pages ?? []).join() !== h.join() ? t.view_order = o.pages ?? [] : delete t.view_order, o.ha_theme ? t.ha_theme = !0 : delete t.ha_theme, t;
}
const u = [
  { name: "pages", selector: { select: { multiple: !0, reorder: !0, options: i } } },
  { name: "ha_theme", selector: { boolean: {} } }
], d = { pages: "Pages", ha_theme: "Use my Home Assistant theme colour" }, p = {
  pages: "Drag to reorder. A page shows only when your home has what it needs. The Overview is always first. To arrange a page’s cards, open it and select Customize.",
  ha_theme: "Every card takes your HA theme’s primary colour instead of HAD’s page colours."
}, n = "at-home-strategy-editor";
customElements.get(n) || customElements.define(n, class extends HTMLElement {
  constructor() {
    super(), this.config = { type: "custom:at-home" }, this.form = document.createElement("ha-form"), this.attachShadow({ mode: "open" }).append(this.form), this.form.schema = u, this.form.computeLabel = (e) => d[e.name] ?? e.name, this.form.computeHelper = (e) => p[e.name] ?? "", this.form.addEventListener("value-changed", (e) => {
      e.stopPropagation(), this.config = l(this.config, e.detail.value), this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: !0, composed: !0 }));
    });
  }
  set hass(e) {
    this.form.hass = e;
  }
  setConfig(e) {
    this.config = e, this.form.data = {
      pages: c(i, e.hide_views, e.view_order),
      ha_theme: e.ha_theme === !0
    };
  }
});
export {
  l as toOptions
};
