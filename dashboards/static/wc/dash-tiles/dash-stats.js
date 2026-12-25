import { u as w, T as S, W as T, s as N, t as D } from "./styles-BnjNhIOc.js";
import { defineComponent as E, computed as l, openBlock as a, createBlock as p, unref as i, withCtx as V, createElementBlock as n, toDisplayString as m, createCommentVNode as _, normalizeStyle as B, normalizeClass as v, Fragment as y, renderList as W, createElementVNode as k, createTextVNode as z } from "vue";
import { b as L } from "./format-CmfKx6IO.js";
import { k as U } from "./kpi-C69Iw8Iw.js";
import { s as $, r as F, i as K, n as P, _ as R, v as j } from "./delta-chip.vue_vue_type_script_setup_true_lang-CjfSirxv.js";
import { _ as q } from "./status-chip.vue_vue_type_script_setup_true_lang-QCoFjdIl.js";
import "@iconify/vue";
import { define as A } from "@wippy-fe/proxy";
const G = {
  key: 0,
  class: "dash-stats__title",
  part: "title"
}, H = ["aria-label"], I = { part: "label" }, J = ["title", "data-missing"], M = {
  key: 0,
  class: "dash-stats__change"
}, O = {
  key: 1,
  part: "delta"
}, Q = /* @__PURE__ */ E({
  __name: "dash-stats",
  setup(x) {
    const e = w({ main: (s, o) => j(s, o.options.items ?? []) }), u = l(() => typeof e.options.value.label == "string" ? e.options.value.label : ""), h = l(() => e.options.value.items ?? []), b = l(() => $(e.data("main"), h.value, L())), f = l(() => h.value.map((s, o) => {
      const t = F(e.data("main"), s), { value: r = null, before: C = null, shown: c } = b.value[o] ?? {};
      return {
        label: s.label,
        missing: t === null && r === null,
        shown: t ?? c?.current,
        exact: t ? void 0 : c?.current.exact,
        tone: t?.tone,
        words: t !== null,
        // Yes and no are readings, and a text is something to read.
        text: t !== null && !t.tone && typeof e.data("main")[s.field] == "string",
        note: K(e.data("main"), s),
        compared: s.previous !== void 0,
        delta: U(r, C, s.good_direction ?? "up", s),
        previous: c?.previous.text
      };
    })), d = l(() => e.options.value.layout === "list"), g = l(() => {
      if (d.value)
        return {};
      const s = e.options.value.columns, o = P(f.value.map((t) => t.note), s);
      return { ...s === void 0 ? {} : { "--dash-stats-columns": String(s) }, ...o ? { "--dash-stats-tracks": o } : {} };
    });
    return (s, o) => (a(), p(i(S), null, {
      default: V(() => [
        u.value && i(e).data("main") !== null ? (a(), n("p", G, m(u.value), 1)) : _("", !0),
        i(e).data("main") !== null ? (a(), n("dl", {
          key: 1,
          class: v(["dash-stats", { "dash-stats--list": d.value, "dash-stats--columns": !d.value && i(e).options.value.columns !== void 0, "dash-stats--note": "--dash-stats-tracks" in g.value }]),
          part: "list",
          "aria-label": u.value || void 0,
          style: B(g.value)
        }, [
          (a(!0), n(y, null, W(f.value, (t, r) => (a(), n("div", {
            key: r,
            class: v(["dash-stats__item", { "dash-stats__item--note": t.note }]),
            part: "item"
          }, [
            k("dt", I, m(t.label), 1),
            k("dd", {
              part: "value",
              class: v({ "dash-stats__text": t.words, "dash-stats__prose": t.text }),
              title: t.exact,
              "data-missing": t.missing ? "" : void 0
            }, [
              t.tone ? (a(), p(q, {
                key: 0,
                text: t.shown?.text ?? "",
                tone: t.tone
              }, null, 8, ["text", "tone"])) : (a(), n(y, { key: 1 }, [
                z(m(t.shown?.text), 1)
              ], 64))
            ], 10, J),
            t.compared ? (a(), n("dd", M, [
              t.delta ? (a(), p(R, {
                key: 0,
                delta: t.delta,
                previous: t.previous
              }, null, 8, ["delta", "previous"])) : (a(), n("span", O, "Change unavailable"))
            ])) : _("", !0)
          ], 2))), 128))
        ], 14, H)) : _("", !0)
      ]),
      _: 1
    }));
  }
});
class X extends T {
  static get wippyConfig() {
    return {
      propsSchema: D,
      hostCssKeys: ["themeConfigUrl", "iframeCssUrl"],
      inlineCss: N
    };
  }
  static get vueConfig() {
    return { rootComponent: Q };
  }
}
A(import.meta.url, X);
