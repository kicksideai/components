// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import {
  WippyVueElement,
  define,
  lazyVueConfig,
} from "@wippy-fe/webcomponent-vue";
import stylesText from "./style.css?inline";
import pkg from "../package.json";

class DockerElement extends WippyVueElement {
  static get wippyConfig() {
    return {
      propsSchema: pkg.wippy.props,
      hostCssKeys: ["themeConfigUrl" as const],
      containerClasses: ["docker-mount"],
      inlineCss: stylesText,
    };
  }
  static get vueConfig() {
    return lazyVueConfig(
      () =>
        import("./App.vue").then(({ default: rootComponent }) => ({
          rootComponent,
        })),
      {
        surface: "page",
        loading: "Loading Docker…",
        failed: "Could not load Docker. Reload to try again.",
        timeout: 30000,
      },
    );
  }
}
export async function webComponent() {
  return DockerElement;
}
define(import.meta.url, DockerElement);
