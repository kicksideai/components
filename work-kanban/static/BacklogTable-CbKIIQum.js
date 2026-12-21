import { defineComponent as V, computed as z, ref as E, shallowRef as j, onDeactivated as q, openBlock as r, createElementBlock as k, createVNode as y, unref as a, normalizeStyle as F, withCtx as f, Fragment as P, renderList as R, createBlock as h, createElementVNode as v, toDisplayString as p, createCommentVNode as A, renderSlot as J, createTextVNode as W } from "vue";
import { u as G, B as H, v as S, D as K, g as Q, x as D, _ as U } from "./kanban-page-DoI6yhEA.js";
import { Icon as X } from "@iconify/vue";
import w from "primevue/button";
import L from "primevue/column";
import Y from "primevue/datatable";
import Z from "primevue/menu";
import { _ } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
const ee = ["title", "state", "priority", "assignee", "story_points"];
function te(t, s, b = "Issue") {
  const g = new Map(s.map((i) => [i.code, i])), m = t?.length ? t : ee, d = [{ code: "title", header: b, kind: "issue" }];
  for (const i of m) {
    if (i === "title" || d.some((x) => x.code === i)) continue;
    if (i === "state") {
      d.push({ code: i, header: "Status", kind: "status" });
      continue;
    }
    const o = g.get(i);
    if (!o) continue;
    const u = o.title ?? i;
    i === "priority" && o.type === "option" ? d.push({ code: i, header: u, kind: "priority", field: o }) : o.type === "principal" ? d.push({ code: i, header: u, kind: "principal", field: o }) : o.form === "int" || o.form === "float" ? d.push({ code: i, header: u, kind: "number", field: o }) : d.push({ code: i, header: u, kind: "text", field: o });
  }
  return d;
}
function M(t, s) {
  return s === null ? "" : typeof s == "string" ? t?.options?.find((b) => b.id === s)?.label ?? s : typeof s == "number" || typeof s == "boolean" ? String(s) : Array.isArray(s) ? s.map((b) => M(t, b)).filter(Boolean).join(", ") : JSON.stringify(s);
}
function I(t, s) {
  return s === void 0 ? "" : M(t.field, s);
}
const ne = ["aria-label", "aria-busy"], ae = ["data-backlog-id"], se = ["aria-label", "title", "onClick"], ie = { class: "kanban-backlog-key" }, oe = {
  class: "kanban-backlog-summary",
  dir: "auto"
}, le = {
  key: 4,
  class: "kanban-points"
}, re = ["title"], ce = {
  key: 6,
  class: "kanban-empty-value"
}, de = {
  key: 0,
  class: "kanban-backlog-pager"
}, ue = { "aria-current": "page" }, ve = /* @__PURE__ */ V({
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
  setup(t, { expose: s, emit: b }) {
    const g = G(), m = t, d = z(() => te(m.columns, m.context.fields, g.value.One)), i = z(() => Math.max(0, ...m.page.items.map((l) => l.key.length)) + "ch"), o = b, u = E(), x = j([]), C = E();
    q(() => u.value?.hide());
    function B(l) {
      return typeof l.state == "string" ? l.state : Object.values(l.state).join(", ");
    }
    function O(l, c) {
      x.value = [{ label: "Edit fields", command: () => o("edit", c) }], u.value?.toggle(l);
    }
    function T(l) {
      const c = C.value?.querySelector('[data-backlog-id="' + CSS.escape(l) + '"] button');
      c ? c.focus() : C.value?.focus();
    }
    s({ restore: T });
    function N(l) {
      return l === "issue" ? "kanban-backlog-issue-cell" : l === "status" ? "kanban-backlog-status" : "kanban-backlog-secondary";
    }
    return (l, c) => (r(), k("section", {
      ref_key: "viewport",
      ref: C,
      class: "kanban-backlog kx-focus-outline",
      "aria-label": t.label,
      tabindex: "-1",
      "aria-busy": t.fetching
    }, [
      y(a(Y), {
        value: t.page.items,
        "data-key": "id",
        size: "small",
        class: "kanban-backlog-table",
        style: F({ "--kanban-key-width": i.value }),
        pt: { table: { "aria-label": t.label + " " + a(g).many } }
      }, {
        empty: f(() => [
          J(l.$slots, "empty", {}, () => [
            W("No " + p(a(g).many) + " in the backlog.", 1)
          ])
        ]),
        default: f(() => [
          (r(!0), k(P, null, R(d.value, (e) => (r(), h(a(L), {
            key: e.code,
            header: e.header,
            "header-class": N(e.kind),
            "body-class": N(e.kind)
          }, {
            body: f(({ data: n }) => [
              e.kind === "issue" ? (r(), k("div", {
                key: 0,
                class: "kanban-backlog-issue",
                "data-backlog-id": n.id
              }, [
                y(H, {
                  type: n.type,
                  label: t.context.typeLabels[n.type]
                }, null, 8, ["type", "label"]),
                v("button", {
                  type: "button",
                  class: "kanban-backlog-title kx-focus-outline",
                  "aria-label": n.key + " " + a(S)(n),
                  title: a(S)(n),
                  onClick: ($) => o("open", n)
                }, [
                  v("span", ie, p(n.key), 1),
                  v("span", oe, p(a(S)(n)), 1)
                ], 8, se)
              ], 8, ae)) : e.kind === "status" ? (r(), h(_, {
                key: 1,
                label: t.context.statusLabels[B(n)] ?? B(n),
                tone: a(K)(t.context.statuses.find(($) => $.id === B(n)))
              }, null, 8, ["label", "tone"])) : e.kind === "priority" && typeof n.values[e.code] == "string" ? (r(), h(Q, {
                key: 2,
                priority: n.values[e.code],
                label: t.context.priorityLabels[n.values[e.code]],
                text: ""
              }, null, 8, ["priority", "label"])) : e.kind === "principal" && a(D)(n.values[e.code]) ? (r(), h(U, {
                key: 3,
                id: a(D)(n.values[e.code]).id,
                name: t.person(n, e.code),
                text: ""
              }, null, 8, ["id", "name"])) : e.kind === "number" && typeof n.values[e.code] == "number" ? (r(), k("span", le, p(n.values[e.code]), 1)) : a(I)(e, n.values[e.code]) ? (r(), k("span", {
                key: 5,
                class: "kanban-backlog-text",
                title: a(I)(e, n.values[e.code])
              }, p(a(I)(e, n.values[e.code])), 9, re)) : (r(), k("span", ce, "—"))
            ]),
            _: 2
          }, 1032, ["header", "header-class", "body-class"]))), 128)),
          t.writable && t.canEdit ? (r(), h(a(L), {
            key: 0,
            "header-class": "kanban-backlog-actions",
            "body-class": "kanban-backlog-actions"
          }, {
            header: f(() => [...c[2] || (c[2] = [
              v("span", { class: "kanban-visually-hidden" }, "Actions", -1)
            ])]),
            body: f(({ data: e }) => [
              y(a(w), {
                "aria-label": "Actions for " + e.key,
                text: "",
                size: "small",
                severity: "secondary",
                disabled: t.pendingIds.has(e.id),
                onClick: (n) => O(n, e)
              }, {
                icon: f(() => [
                  y(a(X), { icon: "tabler:dots" })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"])
            ]),
            _: 1
          })) : A("", !0)
        ]),
        _: 3
      }, 8, ["value", "style", "pt"]),
      t.page.after || t.pageIndex ? (r(), k("div", de, [
        y(a(w), {
          label: "Previous",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.pageIndex || t.fetching,
          onClick: c[0] || (c[0] = (e) => o("page", -1))
        }, null, 8, ["disabled"]),
        v("span", ue, "Page " + p(t.pageIndex + 1), 1),
        y(a(w), {
          label: "Next",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.page.after || t.fetching,
          onClick: c[1] || (c[1] = (e) => o("page", 1))
        }, null, 8, ["disabled"])
      ])) : A("", !0),
      y(a(Z), {
        ref_key: "menu",
        ref: u,
        model: x.value,
        popup: ""
      }, null, 8, ["model"])
    ], 8, ne));
  }
});
export {
  ve as default
};
