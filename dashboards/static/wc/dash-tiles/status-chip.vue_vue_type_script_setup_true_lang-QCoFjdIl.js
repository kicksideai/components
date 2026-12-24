import { defineComponent as a, openBlock as n, createElementBlock as o, createElementVNode as s, toDisplayString as l } from "vue";
const d = ["data-tone", "title"], i = { class: "dash-table__status-text" }, _ = /* @__PURE__ */ a({
  __name: "status-chip",
  props: {
    text: {},
    tone: {}
  },
  setup(t) {
    return (r, e) => (n(), o("span", {
      class: "dash-table__status",
      part: "status",
      "data-tone": t.tone,
      title: t.text
    }, [
      e[0] || (e[0] = s("span", {
        class: "dash-table__status-dot",
        "aria-hidden": "true"
      }, null, -1)),
      s("span", i, l(t.text), 1)
    ], 8, d));
  }
});
export {
  _
};
