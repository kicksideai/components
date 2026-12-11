import { W as i, l as o } from "./wc-runtime-DvT3xAp0.js";
import { s } from "./styles-BzqXAoPX.js";
import { define as n } from "@wippy-fe/proxy";
const r = { type: "object", properties: { config: { type: "object" } } };
class e extends i {
  static get wippyConfig() {
    return { propsSchema: r, containerClasses: ["mail-mount"], hostCssKeys: ["themeConfigUrl", "primeVueCssUrl", "iframeCssUrl"], inlineCss: s };
  }
  static get vueConfig() {
    return o(() => import("./mount-BB3Lihh2.js").then((t) => t.config), { surface: "compact", loading: "Loading mail delivery settings…", failed: "Could not load the mail delivery settings. Reload the page to try again.", delay: 200, timeout: 3e4 });
  }
}
async function c() {
  return e;
}
n(import.meta.url, e);
export {
  c as webComponent
};
