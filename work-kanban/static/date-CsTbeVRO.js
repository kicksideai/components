import { defineComponent as a, openBlock as s, createElementBlock as o, createElementVNode as n, toDisplayString as c } from "vue";
const i = { class: "kanban-status-value" }, l = ["data-status-tone"], r = ["title"], m = /* @__PURE__ */ a({
  __name: "IssueStatus",
  props: {
    label: {},
    tone: {}
  },
  setup(t) {
    return (e, d) => (s(), o("span", i, [
      n("span", {
        class: "kanban-column-signal",
        "data-status-tone": t.tone,
        "aria-hidden": "true"
      }, null, 8, l),
      n("span", { title: t.label }, c(t.label), 9, r)
    ]));
  }
});
function _(t) {
  const e = new Date(/^\d{4}-\d{2}-\d{2}$/.test(t) ? t + "T00:00:00" : t);
  return Number.isNaN(e.valueOf()) ? t : e.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
}
export {
  m as _,
  _ as d
};
