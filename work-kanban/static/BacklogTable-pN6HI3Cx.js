import { defineComponent as T, computed as V, ref as $, shallowRef as j, onDeactivated as D, openBlock as r, createElementBlock as k, createVNode as f, unref as i, withCtx as y, Fragment as M, renderList as O, createBlock as g, createElementVNode as m, toDisplayString as h, createCommentVNode as w, renderSlot as q, createTextVNode as F } from "vue";
import { Icon as P } from "@iconify/vue";
import C from "primevue/button";
import N from "primevue/column";
import R from "primevue/datatable";
import J from "primevue/menu";
import { y as G, m as B, A as H, L as K, n as A, g as Q } from "./kanban-page-653EQbjP.js";
import { _ as U } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
const W = ["title", "state", "priority", "assignee", "story_points"];
function X(t, a) {
  const b = new Map(a.map((s) => [s.code, s])), v = t?.length ? t : W, c = [{ code: "title", header: "Issue", kind: "issue" }];
  for (const s of v) {
    if (s === "title" || c.some((p) => p.code === s)) continue;
    if (s === "state") {
      c.push({ code: s, header: "Status", kind: "status" });
      continue;
    }
    const o = b.get(s);
    if (!o) continue;
    const u = o.title ?? s;
    s === "priority" && o.type === "option" ? c.push({ code: s, header: u, kind: "priority", field: o }) : o.type === "principal" ? c.push({ code: s, header: u, kind: "principal", field: o }) : o.form === "int" || o.form === "float" ? c.push({ code: s, header: u, kind: "number", field: o }) : c.push({ code: s, header: u, kind: "text", field: o });
  }
  return c;
}
function E(t, a) {
  return a === null ? "" : typeof a == "string" ? t?.options?.find((b) => b.id === a)?.label ?? a : typeof a == "number" || typeof a == "boolean" ? String(a) : Array.isArray(a) ? a.map((b) => E(t, b)).filter(Boolean).join(", ") : JSON.stringify(a);
}
function S(t, a) {
  return a === void 0 ? "" : E(t.field, a);
}
const Y = ["aria-label", "aria-busy"], Z = ["data-backlog-id"], _ = ["aria-label", "title", "onClick"], ee = { class: "kanban-backlog-key" }, te = {
  class: "kanban-backlog-summary",
  dir: "auto"
}, ne = {
  key: 4,
  class: "kanban-points"
}, se = ["title"], ae = {
  key: 6,
  class: "kanban-empty-value"
}, ie = {
  key: 0,
  class: "kanban-backlog-pager"
}, oe = { "aria-current": "page" }, ye = /* @__PURE__ */ T({
  __name: "BacklogTable",
  props: {
    page: {},
    pageIndex: {},
    label: {},
    columns: {},
    context: {},
    writable: { type: Boolean },
    canEdit: { type: Boolean },
    fetching: { type: Boolean },
    pendingIds: {},
    person: { type: Function }
  },
  emits: ["open", "page", "edit"],
  setup(t, { expose: a, emit: b }) {
    const v = t, c = V(() => X(v.columns, v.context.fields)), s = b, o = $(), u = j([]), p = $();
    D(() => o.value?.hide());
    function x(d) {
      return typeof d.state == "string" ? d.state : Object.values(d.state).join(", ");
    }
    function L(d, l) {
      u.value = [{ label: "Edit fields", command: () => s("edit", l) }], o.value?.toggle(d);
    }
    function z(d) {
      const l = p.value?.querySelector('[data-backlog-id="' + CSS.escape(d) + '"] button');
      l ? l.focus() : p.value?.focus();
    }
    return a({ restore: z }), (d, l) => (r(), k("section", {
      ref_key: "viewport",
      ref: p,
      class: "kanban-backlog kx-focus-outline",
      "aria-label": t.label,
      tabindex: "-1",
      "aria-busy": t.fetching
    }, [
      f(i(R), {
        value: t.page.items,
        "data-key": "id",
        size: "small",
        class: "kanban-backlog-table",
        pt: { table: { "aria-label": t.label + " issues" } }
      }, {
        empty: y(() => [
          q(d.$slots, "empty", {}, () => [
            l[2] || (l[2] = F("No issues in the backlog.", -1))
          ])
        ]),
        default: y(() => [
          (r(!0), k(M, null, O(c.value, (e) => (r(), g(i(N), {
            key: e.code,
            header: e.header,
            "header-class": e.kind === "issue" ? void 0 : e.kind === "status" ? "kanban-backlog-status" : "kanban-backlog-secondary",
            "body-class": e.kind === "issue" ? void 0 : e.kind === "status" ? "kanban-backlog-status" : "kanban-backlog-secondary"
          }, {
            body: y(({ data: n }) => [
              e.kind === "issue" ? (r(), k("div", {
                key: 0,
                class: "kanban-backlog-issue",
                "data-backlog-id": n.id
              }, [
                f(G, {
                  type: n.type,
                  label: t.context.typeLabels[n.type]
                }, null, 8, ["type", "label"]),
                m("button", {
                  type: "button",
                  class: "kanban-backlog-title kx-focus-outline",
                  "aria-label": n.key + " " + i(B)(n),
                  title: i(B)(n),
                  onClick: (I) => s("open", n)
                }, [
                  m("span", ee, h(n.key), 1),
                  m("span", te, h(i(B)(n)), 1)
                ], 8, _)
              ], 8, Z)) : e.kind === "status" ? (r(), g(U, {
                key: 1,
                label: t.context.statusLabels[x(n)] ?? x(n),
                tone: i(H)(t.context.statuses.find((I) => I.id === x(n)))
              }, null, 8, ["label", "tone"])) : e.kind === "priority" && typeof n.values[e.code] == "string" ? (r(), g(K, {
                key: 2,
                priority: n.values[e.code],
                label: t.context.priorityLabels[n.values[e.code]],
                text: ""
              }, null, 8, ["priority", "label"])) : e.kind === "principal" && i(A)(n.values[e.code]) ? (r(), g(Q, {
                key: 3,
                id: i(A)(n.values[e.code]).id,
                name: t.person(n, e.code),
                text: ""
              }, null, 8, ["id", "name"])) : e.kind === "number" && typeof n.values[e.code] == "number" ? (r(), k("span", ne, h(n.values[e.code]), 1)) : i(S)(e, n.values[e.code]) ? (r(), k("span", {
                key: 5,
                class: "kanban-backlog-text",
                title: i(S)(e, n.values[e.code])
              }, h(i(S)(e, n.values[e.code])), 9, se)) : (r(), k("span", ae, "—"))
            ]),
            _: 2
          }, 1032, ["header", "header-class", "body-class"]))), 128)),
          t.writable && t.canEdit ? (r(), g(i(N), {
            key: 0,
            "header-class": "kanban-backlog-actions",
            "body-class": "kanban-backlog-actions"
          }, {
            header: y(() => [...l[3] || (l[3] = [
              m("span", { class: "kanban-visually-hidden" }, "Actions", -1)
            ])]),
            body: y(({ data: e }) => [
              f(i(C), {
                "aria-label": "Actions for " + e.key,
                text: "",
                size: "small",
                severity: "secondary",
                disabled: t.pendingIds.has(e.id),
                onClick: (n) => L(n, e)
              }, {
                icon: y(() => [
                  f(i(P), { icon: "tabler:dots" })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"])
            ]),
            _: 1
          })) : w("", !0)
        ]),
        _: 3
      }, 8, ["value", "pt"]),
      t.page.after || t.pageIndex ? (r(), k("div", ie, [
        f(i(C), {
          label: "Previous",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.pageIndex || t.fetching,
          onClick: l[0] || (l[0] = (e) => s("page", -1))
        }, null, 8, ["disabled"]),
        m("span", oe, "Page " + h(t.pageIndex + 1), 1),
        f(i(C), {
          label: "Next",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.page.after || t.fetching,
          onClick: l[1] || (l[1] = (e) => s("page", 1))
        }, null, 8, ["disabled"])
      ])) : w("", !0),
      f(i(J), {
        ref_key: "menu",
        ref: o,
        model: u.value,
        popup: ""
      }, null, 8, ["model"])
    ], 8, Y));
  }
});
export {
  ye as default
};
