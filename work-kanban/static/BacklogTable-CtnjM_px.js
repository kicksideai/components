import { defineComponent as V, computed as w, ref as z, shallowRef as L, onDeactivated as P, openBlock as r, createElementBlock as k, createVNode as y, unref as s, withCtx as f, Fragment as R, renderList as q, createBlock as x, createElementVNode as v, normalizeStyle as F, toDisplayString as p, mergeProps as j, createCommentVNode as E, renderSlot as J, createTextVNode as K } from "vue";
import { u as G, D as H, y as S, R as Q, k as U, z as T, _ as W } from "./kanban-page-vQ48-uLt.js";
import { Icon as X } from "@iconify/vue";
import B from "primevue/button";
import A from "primevue/column";
import Y from "primevue/datatable";
import Z from "primevue/menu";
import { d as _, _ as ee } from "./date-CsTbeVRO.js";
const te = ["title", "state", "priority", "assignee", "story_points"];
function ne(t, a, u = "Issue") {
  const g = new Map(a.map((i) => [i.code, i])), m = t?.length ? t : te, d = [{ code: "title", header: u, kind: "issue" }];
  for (const i of m) {
    if (i === "title" || d.some((h) => h.code === i)) continue;
    if (i === "state") {
      d.push({ code: i, header: "Status", kind: "status" });
      continue;
    }
    const o = g.get(i);
    if (!o) continue;
    const b = o.title ?? i;
    i === "priority" && o.type === "option" ? d.push({ code: i, header: b, kind: "priority", field: o }) : o.type === "principal" ? d.push({ code: i, header: b, kind: "principal", field: o }) : o.form === "int" || o.form === "float" ? d.push({ code: i, header: b, kind: "number", field: o }) : d.push({ code: i, header: b, kind: "text", field: o });
  }
  return d;
}
function D(t, a) {
  return a === null ? "" : typeof a == "string" && t?.form === "time" ? _(a) : typeof a == "string" ? t?.options?.find((u) => u.id === a)?.label ?? a : typeof a == "number" || typeof a == "boolean" ? String(a) : Array.isArray(a) ? a.map((u) => D(t, u)).filter(Boolean).join(", ") : JSON.stringify(a);
}
function I(t, a) {
  return a === void 0 ? "" : D(t.field, a);
}
const ae = ["aria-label", "aria-busy"], se = ["data-backlog-id"], ie = ["aria-label", "title", "onClick"], oe = {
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
}, be = { "aria-current": "page" }, ve = /* @__PURE__ */ V({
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
  setup(t, { expose: a, emit: u }) {
    const g = G(), m = t, d = w(() => ne(m.columns, m.context.fields, g.value.One)), i = w(() => Math.max(0, ...m.page.items.map((l) => l.key.length))), o = (l) => ({ marginInlineEnd: i.value - l.key.length + "ch" }), b = u, h = z(), N = L([]), C = z();
    P(() => h.value?.hide());
    function M(l, c) {
      N.value = [{ label: "Edit fields", command: () => b("edit", c) }], h.value?.toggle(l);
    }
    function O(l) {
      const c = C.value?.querySelector('[data-backlog-id="' + CSS.escape(l) + '"] button');
      c ? c.focus() : C.value?.focus();
    }
    a({ restore: O });
    function $(l) {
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
      y(s(Y), {
        value: t.page.items,
        "data-key": "id",
        size: "small",
        class: "kanban-backlog-table",
        pt: { table: { "aria-label": t.label + " " + s(g).many } }
      }, {
        empty: f(() => [
          J(l.$slots, "empty", {}, () => [
            K("No " + p(s(g).many) + " in the backlog.", 1)
          ])
        ]),
        default: f(() => [
          (r(!0), k(R, null, q(d.value, (e) => (r(), x(s(A), {
            key: e.code,
            header: e.header,
            "header-class": $(e.kind),
            "body-class": $(e.kind)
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
                  "aria-label": n.key + " " + s(S)(n),
                  title: s(S)(n),
                  onClick: (ue) => b("open", n)
                }, [
                  v("span", {
                    class: "kanban-backlog-key",
                    style: F(o(n))
                  }, p(n.key), 5),
                  v("span", oe, p(s(S)(n)), 1)
                ], 8, ie)
              ], 8, se)) : e.kind === "status" ? (r(), x(ee, j({
                key: 1,
                ref_for: !0
              }, s(Q)(t.context, n.state)), null, 16)) : e.kind === "priority" && typeof n.values[e.code] == "string" ? (r(), x(U, {
                key: 2,
                priority: n.values[e.code],
                label: t.context.priorityLabels[n.values[e.code]],
                text: ""
              }, null, 8, ["priority", "label"])) : e.kind === "principal" && s(T)(n.values[e.code]) ? (r(), x(W, {
                key: 3,
                id: s(T)(n.values[e.code]).id,
                name: t.person(n, e.code),
                text: ""
              }, null, 8, ["id", "name"])) : e.kind === "number" && typeof n.values[e.code] == "number" ? (r(), k("span", le, p(n.values[e.code]), 1)) : s(I)(e, n.values[e.code]) ? (r(), k("span", {
                key: 5,
                class: "kanban-backlog-text",
                title: s(I)(e, n.values[e.code])
              }, p(s(I)(e, n.values[e.code])), 9, re)) : (r(), k("span", ce, "—"))
            ]),
            _: 2
          }, 1032, ["header", "header-class", "body-class"]))), 128)),
          t.writable && t.canEdit ? (r(), x(s(A), {
            key: 0,
            "header-class": "kanban-backlog-actions",
            "body-class": "kanban-backlog-actions"
          }, {
            header: f(() => [...c[2] || (c[2] = [
              v("span", { class: "kanban-visually-hidden" }, "Actions", -1)
            ])]),
            body: f(({ data: e }) => [
              y(s(B), {
                "aria-label": "Actions for " + e.key,
                text: "",
                size: "small",
                severity: "secondary",
                disabled: t.pendingIds.has(e.id),
                onClick: (n) => M(n, e)
              }, {
                icon: f(() => [
                  y(s(X), { icon: "tabler:dots" })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"])
            ]),
            _: 1
          })) : E("", !0)
        ]),
        _: 3
      }, 8, ["value", "pt"]),
      t.page.after || t.pageIndex ? (r(), k("div", de, [
        y(s(B), {
          label: "Previous",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.pageIndex || t.fetching,
          onClick: c[0] || (c[0] = (e) => b("page", -1))
        }, null, 8, ["disabled"]),
        v("span", be, "Page " + p(t.pageIndex + 1), 1),
        y(s(B), {
          label: "Next",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.page.after || t.fetching,
          onClick: c[1] || (c[1] = (e) => b("page", 1))
        }, null, 8, ["disabled"])
      ])) : E("", !0),
      y(s(Z), {
        ref_key: "menu",
        ref: h,
        model: N.value,
        popup: ""
      }, null, 8, ["model"])
    ], 8, ae));
  }
});
export {
  ve as default
};
