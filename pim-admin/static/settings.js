import { W as o, l as a } from "./wc-runtime-DSnT_U8F.js";
import { s } from "./styles-D24PsdEw.js";
import { define as n } from "@wippy-fe/proxy";
const i = { type: "object", properties: { "catalog-id": { type: "string", default: "" }, embedded: { type: "boolean", default: !1 }, route: { type: "string" }, "focus-back": { type: "boolean", default: !1 } } };
class e extends o {
  static get wippyConfig() {
    return { propsSchema: i, containerClasses: ["pim-mount"], hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"], inlineCss: s };
  }
  static get vueConfig() {
    return a(() => import("./settings-config-BYVE8pAf.js").then((t) => t.config), { surface: "page", loading: "Loading catalog settings…", failed: "Could not load the catalog settings. Reload the page to try again.", timeout: 3e4 });
  }
}
async function m() {
  return e;
}
n(import.meta.url, e);
export {
  m as webComponent
};
//# sourceMappingURL=settings.js.map
