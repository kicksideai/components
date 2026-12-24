import { u as E, T, m as d, W as S, s as V, t as I } from "./styles-BVNDvN56.js";
import { P as w } from "./primevue-plugin-DFE0p_oY.js";
import { defineComponent as L, computed as u, ref as N, watch as b, openBlock as h, createBlock as P, unref as _, withCtx as B, createElementBlock as D, createElementVNode as K, toDisplayString as A, createVNode as U, createCommentVNode as O } from "vue";
import W from "primevue/select";
import { b as v, r as $, f as y, m as j } from "./frame-Bx8LibqI.js";
import "@iconify/vue";
import { define as q } from "@wippy-fe/proxy";
const k = "all";
function f(o) {
  return `o:${o}`;
}
function g(o, e, s) {
  const { frame: a, error: t } = $(o);
  if (!a)
    return { options: [], error: t };
  const c = y(a, e);
  if (c < 0)
    return { options: [], error: j(`The frame has no field "${e}".`, e) };
  const r = y(a, s), m = [];
  for (const p of a.rows) {
    const i = v(p[c]);
    if (i === null)
      continue;
    const l = r < 0 ? null : v(p[r]);
    m.push({ value: i, label: l ?? i });
  }
  return { options: m, error: null };
}
function R(o, e, s) {
  const a = [{ key: k, value: null, label: s }];
  for (const t of o)
    a.push({ key: f(t.value), value: t.value, label: t.label });
  return e !== null && e !== "" && !o.some((t) => t.value === e) && a.push({ key: f(e), value: e, label: e }), a;
}
function Y(o) {
  const e = Object.keys(o)[0];
  return e === void 0 ? { name: null, value: null } : { name: e, value: v(o[e]) };
}
const z = {
  key: 0,
  class: "dash-select"
}, C = "dash-select-label", F = /* @__PURE__ */ L({
  __name: "dash-select",
  setup(o) {
    const e = E({
      main: (l, n) => g(l, d(n.fields, "value"), d(n.fields, "label")).error
    }), s = u(() => Y(e.params.value)), a = N(s.value.value);
    b(() => s.value.value, (l) => {
      a.value = l;
    });
    const t = u(() => {
      const l = e.data("main");
      return l === null ? null : g(l, e.fieldName("value"), e.fieldName("label")).options;
    }), c = u(() => typeof e.options.value.all_label == "string" && e.options.value.all_label.trim() ? e.options.value.all_label : "All"), r = u(() => R(t.value ?? [], a.value, c.value)), m = u(() => a.value === null || a.value === "" && !t.value?.some((l) => l.value === "") ? k : f(a.value));
    b([t, () => e.config.value.requestId], ([l]) => {
      l !== null && e.emitTileEvent("options", { options: l });
    }, { immediate: !0 });
    const p = u(() => {
      const l = e.options.value.label;
      return typeof l == "string" && l !== "" ? l : s.value.name ?? "Select";
    });
    function i(l) {
      const n = r.value.find((x) => x.key === l);
      !n || n.value === a.value || (a.value = n.value, e.emitTileEvent("change", { value: n.value, label: n.label }));
    }
    return (l, n) => (h(), P(_(T), null, {
      default: B(() => [
        t.value !== null ? (h(), D("div", z, [
          K("p", {
            id: C,
            class: "dash-select__label",
            part: "label"
          }, A(p.value), 1),
          U(_(W), {
            class: "dash-select__control",
            part: "control",
            "model-value": m.value,
            options: r.value,
            "scroll-height": "min(32rem, calc(100vh - 2rem))",
            "option-label": "label",
            "option-value": "key",
            "aria-labelledby": C,
            "onUpdate:modelValue": i
          }, null, 8, ["model-value", "options"])
        ])) : O("", !0)
      ]),
      _: 1
    }));
  }
});
class G extends S {
  static get wippyConfig() {
    return {
      propsSchema: I,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: V
    };
  }
  static get vueConfig() {
    return {
      rootComponent: F,
      plugins: [w]
    };
  }
}
q(import.meta.url, G);
