import { defineComponent as j, computed as N, ref as z, shallowRef as D, onDeactivated as O, openBlock as c, createElementBlock as k, createVNode as y, unref as a, normalizeStyle as q, withCtx as f, Fragment as F, renderList as P, createBlock as g, createElementVNode as m, toDisplayString as h, createCommentVNode as A, renderSlot as R, createTextVNode as J } from "vue";
import { Icon as W } from "@iconify/vue";
import S from "primevue/button";
import E from "primevue/column";
import G from "primevue/datatable";
import H from "primevue/menu";
import { A as K, o as B, C as Q, e as U, v as L, _ as X } from "./kanban-page-CRCOt6gi.js";
import { _ as Y } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
const Z = ["title", "state", "priority", "assignee", "story_points"];
function _(t, s) {
  const u = new Map(s.map((i) => [i.code, i])), p = t?.length ? t : Z, d = [{ code: "title", header: "Issue", kind: "issue" }];
  for (const i of p) {
    if (i === "title" || d.some((v) => v.code === i)) continue;
    if (i === "state") {
      d.push({ code: i, header: "Status", kind: "status" });
      continue;
    }
    const o = u.get(i);
    if (!o) continue;
    const b = o.title ?? i;
    i === "priority" && o.type === "option" ? d.push({ code: i, header: b, kind: "priority", field: o }) : o.type === "principal" ? d.push({ code: i, header: b, kind: "principal", field: o }) : o.form === "int" || o.form === "float" ? d.push({ code: i, header: b, kind: "number", field: o }) : d.push({ code: i, header: b, kind: "text", field: o });
  }
  return d;
}
function M(t, s) {
  return s === null ? "" : typeof s == "string" ? t?.options?.find((u) => u.id === s)?.label ?? s : typeof s == "number" || typeof s == "boolean" ? String(s) : Array.isArray(s) ? s.map((u) => M(t, u)).filter(Boolean).join(", ") : JSON.stringify(s);
}
function w(t, s) {
  return s === void 0 ? "" : M(t.field, s);
}
const ee = ["aria-label", "aria-busy"], te = ["data-backlog-id"], ne = ["aria-label", "title", "onClick"], se = { class: "kanban-backlog-key" }, ae = {
  class: "kanban-backlog-summary",
  dir: "auto"
}, ie = {
  key: 4,
  class: "kanban-points"
}, oe = ["title"], le = {
  key: 6,
  class: "kanban-empty-value"
}, re = {
  key: 0,
  class: "kanban-backlog-pager"
}, ce = { "aria-current": "page" }, me = /* @__PURE__ */ j({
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
  setup(t, { expose: s, emit: u }) {
    const p = t, d = N(() => _(p.columns, p.context.fields)), i = N(() => Math.max(0, ...p.page.items.map((l) => l.key.length)) + "ch"), o = u, b = z(), v = D([]), x = z();
    O(() => b.value?.hide());
    function C(l) {
      return typeof l.state == "string" ? l.state : Object.values(l.state).join(", ");
    }
    function T(l, r) {
      v.value = [{ label: "Edit fields", command: () => o("edit", r) }], b.value?.toggle(l);
    }
    function V(l) {
      const r = x.value?.querySelector('[data-backlog-id="' + CSS.escape(l) + '"] button');
      r ? r.focus() : x.value?.focus();
    }
    s({ restore: V });
    function I(l) {
      return l === "issue" ? "kanban-backlog-issue-cell" : l === "status" ? "kanban-backlog-status" : "kanban-backlog-secondary";
    }
    return (l, r) => (c(), k("section", {
      ref_key: "viewport",
      ref: x,
      class: "kanban-backlog kx-focus-outline",
      "aria-label": t.label,
      tabindex: "-1",
      "aria-busy": t.fetching
    }, [
      y(a(G), {
        value: t.page.items,
        "data-key": "id",
        size: "small",
        class: "kanban-backlog-table",
        style: q({ "--kanban-key-width": i.value }),
        pt: { table: { "aria-label": t.label + " issues" } }
      }, {
        empty: f(() => [
          R(l.$slots, "empty", {}, () => [
            r[2] || (r[2] = J("No issues in the backlog.", -1))
          ])
        ]),
        default: f(() => [
          (c(!0), k(F, null, P(d.value, (e) => (c(), g(a(E), {
            key: e.code,
            header: e.header,
            "header-class": I(e.kind),
            "body-class": I(e.kind)
          }, {
            body: f(({ data: n }) => [
              e.kind === "issue" ? (c(), k("div", {
                key: 0,
                class: "kanban-backlog-issue",
                "data-backlog-id": n.id
              }, [
                y(K, {
                  type: n.type,
                  label: t.context.typeLabels[n.type]
                }, null, 8, ["type", "label"]),
                m("button", {
                  type: "button",
                  class: "kanban-backlog-title kx-focus-outline",
                  "aria-label": n.key + " " + a(B)(n),
                  title: a(B)(n),
                  onClick: ($) => o("open", n)
                }, [
                  m("span", se, h(n.key), 1),
                  m("span", ae, h(a(B)(n)), 1)
                ], 8, ne)
              ], 8, te)) : e.kind === "status" ? (c(), g(Y, {
                key: 1,
                label: t.context.statusLabels[C(n)] ?? C(n),
                tone: a(Q)(t.context.statuses.find(($) => $.id === C(n)))
              }, null, 8, ["label", "tone"])) : e.kind === "priority" && typeof n.values[e.code] == "string" ? (c(), g(U, {
                key: 2,
                priority: n.values[e.code],
                label: t.context.priorityLabels[n.values[e.code]],
                text: ""
              }, null, 8, ["priority", "label"])) : e.kind === "principal" && a(L)(n.values[e.code]) ? (c(), g(X, {
                key: 3,
                id: a(L)(n.values[e.code]).id,
                name: t.person(n, e.code),
                text: ""
              }, null, 8, ["id", "name"])) : e.kind === "number" && typeof n.values[e.code] == "number" ? (c(), k("span", ie, h(n.values[e.code]), 1)) : a(w)(e, n.values[e.code]) ? (c(), k("span", {
                key: 5,
                class: "kanban-backlog-text",
                title: a(w)(e, n.values[e.code])
              }, h(a(w)(e, n.values[e.code])), 9, oe)) : (c(), k("span", le, "—"))
            ]),
            _: 2
          }, 1032, ["header", "header-class", "body-class"]))), 128)),
          t.writable && t.canEdit ? (c(), g(a(E), {
            key: 0,
            "header-class": "kanban-backlog-actions",
            "body-class": "kanban-backlog-actions"
          }, {
            header: f(() => [...r[3] || (r[3] = [
              m("span", { class: "kanban-visually-hidden" }, "Actions", -1)
            ])]),
            body: f(({ data: e }) => [
              y(a(S), {
                "aria-label": "Actions for " + e.key,
                text: "",
                size: "small",
                severity: "secondary",
                disabled: t.pendingIds.has(e.id),
                onClick: (n) => T(n, e)
              }, {
                icon: f(() => [
                  y(a(W), { icon: "tabler:dots" })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"])
            ]),
            _: 1
          })) : A("", !0)
        ]),
        _: 3
      }, 8, ["value", "style", "pt"]),
      t.page.after || t.pageIndex ? (c(), k("div", re, [
        y(a(S), {
          label: "Previous",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.pageIndex || t.fetching,
          onClick: r[0] || (r[0] = (e) => o("page", -1))
        }, null, 8, ["disabled"]),
        m("span", ce, "Page " + h(t.pageIndex + 1), 1),
        y(a(S), {
          label: "Next",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.page.after || t.fetching,
          onClick: r[1] || (r[1] = (e) => o("page", 1))
        }, null, 8, ["disabled"])
      ])) : A("", !0),
      y(a(H), {
        ref_key: "menu",
        ref: b,
        model: v.value,
        popup: ""
      }, null, 8, ["model"])
    ], 8, ee));
  }
});
export {
  me as default
};
