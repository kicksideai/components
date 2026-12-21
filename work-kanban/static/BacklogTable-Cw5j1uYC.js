import { defineComponent as V, computed as j, ref as w, shallowRef as D, onDeactivated as M, openBlock as c, createElementBlock as k, createVNode as f, unref as i, withCtx as y, Fragment as O, renderList as q, createBlock as g, createElementVNode as m, toDisplayString as h, createCommentVNode as N, renderSlot as F, createTextVNode as P } from "vue";
import { Icon as R } from "@iconify/vue";
import C from "primevue/button";
import A from "primevue/column";
import J from "primevue/datatable";
import G from "primevue/menu";
import { y as H, m as B, A as K, L as Q, n as E, g as U } from "./kanban-page-bdnKvf34.js";
import { _ as W } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
const X = ["title", "state", "priority", "assignee", "story_points"];
function Y(t, a) {
  const b = new Map(a.map((s) => [s.code, s])), v = t?.length ? t : X, d = [{ code: "title", header: "Issue", kind: "issue" }];
  for (const s of v) {
    if (s === "title" || d.some((p) => p.code === s)) continue;
    if (s === "state") {
      d.push({ code: s, header: "Status", kind: "status" });
      continue;
    }
    const o = b.get(s);
    if (!o) continue;
    const u = o.title ?? s;
    s === "priority" && o.type === "option" ? d.push({ code: s, header: u, kind: "priority", field: o }) : o.type === "principal" ? d.push({ code: s, header: u, kind: "principal", field: o }) : o.form === "int" || o.form === "float" ? d.push({ code: s, header: u, kind: "number", field: o }) : d.push({ code: s, header: u, kind: "text", field: o });
  }
  return d;
}
function L(t, a) {
  return a === null ? "" : typeof a == "string" ? t?.options?.find((b) => b.id === a)?.label ?? a : typeof a == "number" || typeof a == "boolean" ? String(a) : Array.isArray(a) ? a.map((b) => L(t, b)).filter(Boolean).join(", ") : JSON.stringify(a);
}
function S(t, a) {
  return a === void 0 ? "" : L(t.field, a);
}
const Z = ["aria-label", "aria-busy"], _ = ["data-backlog-id"], ee = ["aria-label", "title", "onClick"], te = { class: "kanban-backlog-key" }, ne = {
  class: "kanban-backlog-summary",
  dir: "auto"
}, se = {
  key: 4,
  class: "kanban-points"
}, ae = ["title"], ie = {
  key: 6,
  class: "kanban-empty-value"
}, oe = {
  key: 0,
  class: "kanban-backlog-pager"
}, le = { "aria-current": "page" }, pe = /* @__PURE__ */ V({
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
    const v = t, d = j(() => Y(v.columns, v.context.fields)), s = b, o = w(), u = D([]), p = w();
    M(() => o.value?.hide());
    function x(r) {
      return typeof r.state == "string" ? r.state : Object.values(r.state).join(", ");
    }
    function z(r, l) {
      u.value = [{ label: "Edit fields", command: () => s("edit", l) }], o.value?.toggle(r);
    }
    function T(r) {
      const l = p.value?.querySelector('[data-backlog-id="' + CSS.escape(r) + '"] button');
      l ? l.focus() : p.value?.focus();
    }
    a({ restore: T });
    function I(r) {
      return r === "issue" ? "kanban-backlog-issue-cell" : r === "status" ? "kanban-backlog-status" : "kanban-backlog-secondary";
    }
    return (r, l) => (c(), k("section", {
      ref_key: "viewport",
      ref: p,
      class: "kanban-backlog kx-focus-outline",
      "aria-label": t.label,
      tabindex: "-1",
      "aria-busy": t.fetching
    }, [
      f(i(J), {
        value: t.page.items,
        "data-key": "id",
        size: "small",
        class: "kanban-backlog-table",
        pt: { table: { "aria-label": t.label + " issues" } }
      }, {
        empty: y(() => [
          F(r.$slots, "empty", {}, () => [
            l[2] || (l[2] = P("No issues in the backlog.", -1))
          ])
        ]),
        default: y(() => [
          (c(!0), k(O, null, q(d.value, (e) => (c(), g(i(A), {
            key: e.code,
            header: e.header,
            "header-class": I(e.kind),
            "body-class": I(e.kind)
          }, {
            body: y(({ data: n }) => [
              e.kind === "issue" ? (c(), k("div", {
                key: 0,
                class: "kanban-backlog-issue",
                "data-backlog-id": n.id
              }, [
                f(H, {
                  type: n.type,
                  label: t.context.typeLabels[n.type]
                }, null, 8, ["type", "label"]),
                m("button", {
                  type: "button",
                  class: "kanban-backlog-title kx-focus-outline",
                  "aria-label": n.key + " " + i(B)(n),
                  title: i(B)(n),
                  onClick: ($) => s("open", n)
                }, [
                  m("span", te, h(n.key), 1),
                  m("span", ne, h(i(B)(n)), 1)
                ], 8, ee)
              ], 8, _)) : e.kind === "status" ? (c(), g(W, {
                key: 1,
                label: t.context.statusLabels[x(n)] ?? x(n),
                tone: i(K)(t.context.statuses.find(($) => $.id === x(n)))
              }, null, 8, ["label", "tone"])) : e.kind === "priority" && typeof n.values[e.code] == "string" ? (c(), g(Q, {
                key: 2,
                priority: n.values[e.code],
                label: t.context.priorityLabels[n.values[e.code]],
                text: ""
              }, null, 8, ["priority", "label"])) : e.kind === "principal" && i(E)(n.values[e.code]) ? (c(), g(U, {
                key: 3,
                id: i(E)(n.values[e.code]).id,
                name: t.person(n, e.code),
                text: ""
              }, null, 8, ["id", "name"])) : e.kind === "number" && typeof n.values[e.code] == "number" ? (c(), k("span", se, h(n.values[e.code]), 1)) : i(S)(e, n.values[e.code]) ? (c(), k("span", {
                key: 5,
                class: "kanban-backlog-text",
                title: i(S)(e, n.values[e.code])
              }, h(i(S)(e, n.values[e.code])), 9, ae)) : (c(), k("span", ie, "—"))
            ]),
            _: 2
          }, 1032, ["header", "header-class", "body-class"]))), 128)),
          t.writable && t.canEdit ? (c(), g(i(A), {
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
                onClick: (n) => z(n, e)
              }, {
                icon: y(() => [
                  f(i(R), { icon: "tabler:dots" })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"])
            ]),
            _: 1
          })) : N("", !0)
        ]),
        _: 3
      }, 8, ["value", "pt"]),
      t.page.after || t.pageIndex ? (c(), k("div", oe, [
        f(i(C), {
          label: "Previous",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.pageIndex || t.fetching,
          onClick: l[0] || (l[0] = (e) => s("page", -1))
        }, null, 8, ["disabled"]),
        m("span", le, "Page " + h(t.pageIndex + 1), 1),
        f(i(C), {
          label: "Next",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.page.after || t.fetching,
          onClick: l[1] || (l[1] = (e) => s("page", 1))
        }, null, 8, ["disabled"])
      ])) : N("", !0),
      f(i(G), {
        ref_key: "menu",
        ref: o,
        model: u.value,
        popup: ""
      }, null, 8, ["model"])
    ], 8, Z));
  }
});
export {
  pe as default
};
