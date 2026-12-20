import { defineComponent as h, openBlock as a, createElementBlock as k, normalizeClass as f, createBlock as o, unref as i, withCtx as s, createVNode as c, createCommentVNode as x, createElementVNode as t, resolveDynamicComponent as v, createTextVNode as y, toDisplayString as d, renderSlot as r } from "vue";
import p from "primevue/button";
import { Icon as m } from "@iconify/vue";
const C = { class: "kx-head-icon" }, B = { class: "kx-head-text" }, N = { class: "pim-title-line" }, V = ["title"], L = { class: "kx-head-actions" }, D = /* @__PURE__ */ h({
  __name: "PageHead",
  props: {
    title: {},
    subtitle: {},
    icon: {},
    backLabel: {},
    pane: { type: Boolean }
  },
  emits: ["back"],
  setup(e, { emit: u }) {
    const b = u;
    return (l, n) => (a(), k("header", {
      class: f(["kx-head", { "pim-panel-head": e.pane }])
    }, [
      e.backLabel ? (a(), o(i(p), {
        key: 0,
        type: "button",
        "aria-label": e.backLabel,
        onClick: n[0] || (n[0] = ($) => b("back")),
        text: "",
        severity: "secondary",
        size: "small"
      }, {
        default: s(() => [
          c(i(m), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["aria-label"])) : x("", !0),
      t("div", C, [
        c(i(m), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      t("div", B, [
        t("div", N, [
          (a(), o(v(e.pane ? "h2" : "h1"), { class: "kx-title" }, {
            default: s(() => [
              y(d(e.title), 1)
            ]),
            _: 1
          })),
          r(l.$slots, "meta")
        ]),
        t("p", {
          class: "kx-head-sub",
          title: e.subtitle
        }, d(e.subtitle), 9, V)
      ]),
      t("div", L, [
        r(l.$slots, "default")
      ])
    ], 2));
  }
});
export {
  D as _
};
//# sourceMappingURL=PageHead.vue_vue_type_script_setup_true_lang-Dr8LNmuK.js.map
