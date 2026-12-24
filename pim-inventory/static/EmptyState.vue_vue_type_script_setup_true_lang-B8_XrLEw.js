import { defineComponent as k, openBlock as n, createElementBlock as a, createElementVNode as l, normalizeClass as r, createVNode as s, unref as o, toDisplayString as m, renderSlot as h, createTextVNode as y, createCommentVNode as d, createBlock as f, createSlots as v, withCtx as x } from "vue";
import { Icon as u } from "@iconify/vue";
import C from "primevue/button";
const B = ["role"], I = { class: "kx-empty-title" }, N = {
  key: 0,
  class: "kx-empty-sub"
}, b = /* @__PURE__ */ k({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(t) {
    return (e, i) => (n(), a("div", {
      class: "kx-empty",
      role: t.tone === "error" ? "alert" : void 0
    }, [
      l("div", {
        class: r(["kx-empty-ico", t.tone])
      }, [
        s(o(u), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      l("div", I, m(t.title), 1),
      t.hint || e.$slots.hint ? (n(), a("p", N, [
        h(e.$slots, "hint", {}, () => [
          y(m(t.hint), 1)
        ])
      ])) : d("", !0),
      t.cta ? (n(), f(o(C), {
        key: 1,
        label: t.cta,
        onClick: i[0] || (i[0] = (c) => e.$emit("cta"))
      }, v({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: x(({ class: c }) => [
            s(o(u), {
              icon: t.ctaIcon,
              class: r(c),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : d("", !0)
    ], 8, B));
  }
});
export {
  b as _
};
