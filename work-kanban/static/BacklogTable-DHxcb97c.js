import { defineComponent as w, ref as x, shallowRef as N, onDeactivated as z, openBlock as i, createElementBlock as c, createVNode as s, unref as a, withCtx as o, createElementVNode as r, toDisplayString as k, createBlock as p, createCommentVNode as C, renderSlot as E, createTextVNode as L } from "vue";
import { Icon as P } from "@iconify/vue";
import f from "primevue/button";
import b from "primevue/column";
import V from "primevue/datatable";
import A from "primevue/menu";
import { x as D, m as v, z as T, L as j, n as B, g as M } from "./kanban-page-CqLFArSa.js";
import { _ as O } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
const R = ["aria-busy"], q = ["data-backlog-id"], F = ["aria-label", "title", "onClick"], G = { class: "kanban-backlog-key" }, H = {
  class: "kanban-backlog-summary",
  dir: "auto"
}, J = {
  key: 1,
  class: "kanban-empty-value"
}, K = {
  key: 1,
  class: "kanban-empty-value"
}, Q = {
  key: 0,
  class: "kanban-points"
}, U = {
  key: 1,
  class: "kanban-empty-value"
}, W = {
  key: 0,
  class: "kanban-backlog-pager"
}, X = { "aria-current": "page" }, le = /* @__PURE__ */ w({
  __name: "BacklogTable",
  props: {
    page: {},
    pageIndex: {},
    context: {},
    writable: { type: Boolean },
    canEdit: { type: Boolean },
    fetching: { type: Boolean },
    pendingIds: {},
    person: { type: Function }
  },
  emits: ["open", "page", "edit"],
  setup(t, { expose: I, emit: _ }) {
    const d = _, y = x(), h = N([]), g = x();
    z(() => y.value?.hide());
    function m(l) {
      return typeof l.state == "string" ? l.state : Object.values(l.state).join(", ");
    }
    function $(l, n) {
      h.value = [{ label: "Edit fields", command: () => d("edit", n) }], y.value?.toggle(l);
    }
    function S(l) {
      const n = g.value?.querySelector('[data-backlog-id="' + CSS.escape(l) + '"] button');
      n ? n.focus() : g.value?.focus();
    }
    return I({ restore: S }), (l, n) => (i(), c("section", {
      ref_key: "viewport",
      ref: g,
      class: "kanban-backlog kx-focus-outline",
      "aria-label": "Backlog",
      tabindex: "-1",
      "aria-busy": t.fetching
    }, [
      s(a(V), {
        value: t.page.items,
        "data-key": "id",
        size: "small",
        class: "kanban-backlog-table",
        pt: { table: { "aria-label": "Backlog issues" } }
      }, {
        empty: o(() => [
          E(l.$slots, "empty", {}, () => [
            n[2] || (n[2] = L("No issues in the backlog.", -1))
          ])
        ]),
        default: o(() => [
          s(a(b), { header: "Issue" }, {
            body: o(({ data: e }) => [
              r("div", {
                class: "kanban-backlog-issue",
                "data-backlog-id": e.id
              }, [
                s(D, {
                  type: e.type,
                  label: t.context.typeLabels[e.type]
                }, null, 8, ["type", "label"]),
                r("button", {
                  type: "button",
                  class: "kanban-backlog-title kx-focus-outline",
                  "aria-label": e.key + " " + a(v)(e),
                  title: a(v)(e),
                  onClick: (u) => d("open", e)
                }, [
                  r("span", G, k(e.key), 1),
                  r("span", H, k(a(v)(e)), 1)
                ], 8, F)
              ], 8, q)
            ]),
            _: 1
          }),
          s(a(b), {
            header: "Status",
            "header-class": "kanban-backlog-status",
            "body-class": "kanban-backlog-status"
          }, {
            body: o(({ data: e }) => [
              s(O, {
                label: t.context.statusLabels[m(e)] ?? m(e),
                tone: a(T)(t.context.statuses.find((u) => u.id === m(e)))
              }, null, 8, ["label", "tone"])
            ]),
            _: 1
          }),
          s(a(b), {
            header: "Priority",
            "header-class": "kanban-backlog-secondary",
            "body-class": "kanban-backlog-secondary"
          }, {
            body: o(({ data: e }) => [
              typeof e.values.priority == "string" ? (i(), p(j, {
                key: 0,
                priority: e.values.priority,
                label: t.context.priorityLabels[e.values.priority],
                text: ""
              }, null, 8, ["priority", "label"])) : (i(), c("span", J, "—"))
            ]),
            _: 1
          }),
          s(a(b), {
            header: "Assignee",
            "header-class": "kanban-backlog-secondary",
            "body-class": "kanban-backlog-secondary"
          }, {
            body: o(({ data: e }) => [
              a(B)(e.values.assignee) ? (i(), p(M, {
                key: 0,
                id: a(B)(e.values.assignee).id,
                name: t.person(e),
                text: ""
              }, null, 8, ["id", "name"])) : (i(), c("span", K, "—"))
            ]),
            _: 1
          }),
          s(a(b), {
            header: "Points",
            "header-class": "kanban-backlog-secondary",
            "body-class": "kanban-backlog-secondary"
          }, {
            body: o(({ data: e }) => [
              typeof e.values.story_points == "number" ? (i(), c("span", Q, k(e.values.story_points), 1)) : (i(), c("span", U, "—"))
            ]),
            _: 1
          }),
          t.writable && t.canEdit ? (i(), p(a(b), {
            key: 0,
            "header-class": "kanban-backlog-actions",
            "body-class": "kanban-backlog-actions"
          }, {
            header: o(() => [...n[3] || (n[3] = [
              r("span", { class: "kanban-visually-hidden" }, "Actions", -1)
            ])]),
            body: o(({ data: e }) => [
              s(a(f), {
                "aria-label": "Actions for " + e.key,
                text: "",
                size: "small",
                severity: "secondary",
                disabled: t.pendingIds.has(e.id),
                onClick: (u) => $(u, e)
              }, {
                icon: o(() => [
                  s(a(P), { icon: "tabler:dots" })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"])
            ]),
            _: 1
          })) : C("", !0)
        ]),
        _: 3
      }, 8, ["value"]),
      t.page.after || t.pageIndex ? (i(), c("div", W, [
        s(a(f), {
          label: "Previous",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.pageIndex || t.fetching,
          onClick: n[0] || (n[0] = (e) => d("page", -1))
        }, null, 8, ["disabled"]),
        r("span", X, "Page " + k(t.pageIndex + 1), 1),
        s(a(f), {
          label: "Next",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.page.after || t.fetching,
          onClick: n[1] || (n[1] = (e) => d("page", 1))
        }, null, 8, ["disabled"])
      ])) : C("", !0),
      s(a(A), {
        ref_key: "menu",
        ref: y,
        model: h.value,
        popup: ""
      }, null, 8, ["model"])
    ], 8, R));
  }
});
export {
  le as default
};
