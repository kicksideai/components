import { defineComponent as u, openBlock as n, createElementBlock as a, createElementVNode as l, createVNode as s, unref as o, toDisplayString as r, renderSlot as h, createTextVNode as k, createCommentVNode as m, createBlock as y, createSlots as f, withCtx as v, normalizeClass as x } from "vue";
import { Icon as d } from "@iconify/vue";
import C from "primevue/button";
const B = { class: "kx-empty" }, I = { class: "kx-empty-ico" }, N = { class: "kx-empty-title" }, S = {
  key: 0,
  class: "kx-empty-sub"
}, E = /* @__PURE__ */ u({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(t) {
    return (e, c) => (n(), a("div", B, [
      l("div", I, [
        s(o(d), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      l("div", N, r(t.title), 1),
      t.hint || e.$slots.hint ? (n(), a("p", S, [
        h(e.$slots, "hint", {}, () => [
          k(r(t.hint), 1)
        ])
      ])) : m("", !0),
      t.cta ? (n(), y(o(C), {
        key: 1,
        label: t.cta,
        onClick: c[0] || (c[0] = (i) => e.$emit("cta"))
      }, f({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: v(({ class: i }) => [
            s(o(d), {
              icon: t.ctaIcon,
              class: x(i),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : m("", !0)
    ]));
  }
});
export {
  E as _
};
