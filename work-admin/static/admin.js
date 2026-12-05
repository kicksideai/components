import { W as o, l as r } from "./wc-runtime-DvT3xAp0.js";
import { s as i } from "./styles-B5gm6NeE.js";
import { define as n } from "@wippy-fe/proxy";
const s = { type: "object", properties: { route: { type: "string", default: "" } } };
class e extends o {
  static get wippyConfig() {
    return { propsSchema: s, containerClasses: ["work-page-mount"], hostCssKeys: ["themeConfigUrl", "primeVueCssUrl", "iframeCssUrl"], inlineCss: i };
  }
  static get vueConfig() {
    return r(() => import("./admin-config-CXFGx5G3.js").then((t) => t.config), { surface: "page", loading: "Loading…", failed: "Could not load Work administration. Reload the page to try again.", timeout: 3e4 });
  }
}
async function u() {
  return e;
}
n(import.meta.url, e);
export {
  u as webComponent
};
