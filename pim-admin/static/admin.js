import { W as i, l as o } from "./wc-runtime-DSnT_U8F.js";
import { s as n } from "./styles-D24PsdEw.js";
import { define as s } from "@wippy-fe/proxy";
const r = { type: "object", properties: { route: { type: "string", default: "" } } };
class e extends i {
  static get wippyConfig() {
    return { propsSchema: r, containerClasses: ["pim-mount"], hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"], inlineCss: n };
  }
  static get vueConfig() {
    return o(() => import("./admin-config-CEZM7gLN.js").then((t) => t.config), { surface: "page", loading: "Loading…", failed: "Could not load Catalogs administration. Reload the page to try again.", timeout: 3e4 });
  }
}
async function u() {
  return e;
}
s(import.meta.url, e);
export {
  u as webComponent
};
//# sourceMappingURL=admin.js.map
