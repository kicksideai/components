import { W as o, l as s } from "./wc-runtime-B1KVFPvU.js";
import { s as r } from "./styles-DYh2Klza.js";
import { define as n } from "@wippy-fe/proxy";
const i = { type: "object", properties: {} };
class e extends o {
  static get wippyConfig() {
    return { propsSchema: i, containerClasses: ["work-defaults-mount"], hostCssKeys: ["themeConfigUrl", "primeVueCssUrl", "iframeCssUrl"], inlineCss: r };
  }
  static get vueConfig() {
    return s(() => import("./defaults-config-mArEuPV7.js").then((t) => t.config), { surface: "compact", loading: "Loading Work settings…", failed: "Could not load the Work settings. Reload the page to try again.", delay: 200, timeout: 3e4 });
  }
}
async function f() {
  return e;
}
n(import.meta.url, e);
export {
  f as webComponent
};
//# sourceMappingURL=defaults.js.map
