import { u as y, T as x, m as g, W as b, s as k, t as w } from "./styles-BnjNhIOc.js";
import { defineComponent as C, computed as a, ref as T, onMounted as N, openBlock as l, createBlock as S, unref as o, withCtx as A, createElementVNode as M, normalizeClass as B, createElementBlock as s, toDisplayString as d, createCommentVNode as c, Fragment as D } from "vue";
import { loadByTagName as E, define as R } from "@wippy-fe/proxy";
import { M as W } from "./format-CmfKx6IO.js";
import { M as K, b as U, a as G } from "./markdown-KWX8WGXx.js";
import { r as _, a as I, i as L } from "./text-Zknyo-Py.js";
import "@iconify/vue";
const O = {
  key: 0,
  class: "dash-text__label",
  part: "label"
}, V = {
  key: 1,
  class: "dash-text__none",
  part: "body",
  "data-missing": ""
}, F = ["^allowed-tags", "^allowed-attributes", "content"], z = {
  key: 1,
  class: "dash-text__plain",
  part: "body"
}, P = /* @__PURE__ */ C({
  __name: "dash-text",
  setup(v) {
    const r = y({
      main: (e, p) => _(e, g(p.fields, "text")).error
    }), i = a(() => {
      const e = r.data("main");
      return e === null ? null : _(e, r.fieldName("text"));
    }), t = a(() => i.value?.text ?? null), f = a(() => i.value?.missing === !0), u = a(() => {
      const e = r.options.value.label;
      return i.value !== null && typeof e == "string" ? e.trim() : "";
    }), m = a(() => t.value !== null && I(t.value, u.value) ? "" : u.value), h = a(() => u.value !== "" && t.value !== null && L(t.value)), n = T("loading");
    return N(async () => {
      try {
        await E(K), n.value = "ready";
      } catch {
        n.value = "failed";
      }
    }), (e, p) => (l(), S(o(x), null, {
      default: A(() => [
        M("div", {
          class: B(["dash-text", { "dash-text--labelled": m.value !== "", "dash-text--statement": h.value }])
        }, [
          m.value ? (l(), s("p", O, d(m.value), 1)) : c("", !0),
          f.value ? (l(), s("p", V, d(o(W)), 1)) : t.value !== null ? (l(), s(D, { key: 2 }, [
            n.value === "ready" ? (l(), s("wippy-markdown", {
              key: 0,
              class: "dash-text__markdown",
              part: "body",
              "^allowed-tags": o(G),
              "^allowed-attributes": o(U),
              content: t.value
            }, null, 8, F)) : n.value === "failed" ? (l(), s("p", z, d(t.value), 1)) : c("", !0)
          ], 64)) : c("", !0)
        ], 2)
      ]),
      _: 1
    }));
  }
});
class j extends b {
  static get wippyConfig() {
    return {
      propsSchema: w,
      hostCssKeys: ["themeConfigUrl", "markdownCssUrl", "iframeCssUrl"],
      inlineCss: k
    };
  }
  static get vueConfig() {
    return {
      rootComponent: P
    };
  }
}
R(import.meta.url, j);
