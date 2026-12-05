import { W as o, l as r } from "./wc-runtime-B1KVFPvU.js";
import { s as i } from "./styles-DYh2Klza.js";
import { define as n } from "@wippy-fe/proxy";
const s = { type: "object", properties: { route: { type: "string", default: "" } } };
class e extends o {
  static get wippyConfig() {
    return { propsSchema: s, containerClasses: ["work-page-mount"], hostCssKeys: ["themeConfigUrl", "primeVueCssUrl", "iframeCssUrl"], inlineCss: i };
  }
  static get vueConfig() {
    return r(() => import("./admin-config-DIg7yrop.js").then((t) => t.config), { surface: "page", loading: "Loading…", failed: "Could not load Work administration. Reload the page to try again.", timeout: 3e4 });
  }
}
async function u() {
  return e;
}
n(import.meta.url, e);
export {
  u as webComponent
};
//# sourceMappingURL=admin.js.map
