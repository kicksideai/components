import { defineComponent as P, computed as N, ref as $, shallowRef as V, onDeactivated as D, openBlock as l, createElementBlock as k, createVNode as y, unref as s, normalizeStyle as L, withCtx as f, Fragment as q, renderList as F, createBlock as h, createElementVNode as x, toDisplayString as p, mergeProps as R, createCommentVNode as z, renderSlot as j, createTextVNode as J } from "vue";
import { u as W, B as _, v as B, P as G, g as H, x as E, _ as K } from "./kanban-page-B081xNnL.js";
import { Icon as Q } from "@iconify/vue";
import S from "primevue/button";
import T from "primevue/column";
import U from "primevue/datatable";
import X from "primevue/menu";
import { d as Y, _ as Z } from "./date-CsTbeVRO.js";
const ee = ["title", "state", "priority", "assignee", "story_points"];
function te(t, a, u = "Issue") {
  const g = new Map(a.map((i) => [i.code, i])), m = t?.length ? t : ee, d = [{ code: "title", header: u, kind: "issue" }];
  for (const i of m) {
    if (i === "title" || d.some((v) => v.code === i)) continue;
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
function A(t, a) {
  return a === null ? "" : typeof a == "string" && t?.form === "time" ? Y(a) : typeof a == "string" ? t?.options?.find((u) => u.id === a)?.label ?? a : typeof a == "number" || typeof a == "boolean" ? String(a) : Array.isArray(a) ? a.map((u) => A(t, u)).filter(Boolean).join(", ") : JSON.stringify(a);
}
function w(t, a) {
  return a === void 0 ? "" : A(t.field, a);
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
}, be = { "aria-current": "page" }, ve = /* @__PURE__ */ P({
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
    const g = W(), m = t, d = N(() => te(m.columns, m.context.fields, g.value.One)), i = N(() => Math.max(0, ...m.page.items.map((c) => c.key.length)) + "ch"), o = u, b = $(), v = V([]), C = $();
    D(() => b.value?.hide());
    function M(c, r) {
      v.value = [{ label: "Edit fields", command: () => o("edit", r) }], b.value?.toggle(c);
    }
    function O(c) {
      const r = C.value?.querySelector('[data-backlog-id="' + CSS.escape(c) + '"] button');
      r ? r.focus() : C.value?.focus();
    }
    a({ restore: O });
    function I(c) {
      return c === "issue" ? "kanban-backlog-issue-cell" : c === "status" ? "kanban-backlog-status" : "kanban-backlog-secondary";
    }
    return (c, r) => (l(), k("section", {
      ref_key: "viewport",
      ref: C,
      class: "kanban-backlog kx-focus-outline",
      "aria-label": t.label,
      tabindex: "-1",
      "aria-busy": t.fetching
    }, [
      y(s(U), {
        value: t.page.items,
        "data-key": "id",
        size: "small",
        class: "kanban-backlog-table",
        style: L({ "--kanban-key-width": i.value }),
        pt: { table: { "aria-label": t.label + " " + s(g).many } }
      }, {
        empty: f(() => [
          j(c.$slots, "empty", {}, () => [
            J("No " + p(s(g).many) + " in the backlog.", 1)
          ])
        ]),
        default: f(() => [
          (l(!0), k(q, null, F(d.value, (e) => (l(), h(s(T), {
            key: e.code,
            header: e.header,
            "header-class": I(e.kind),
            "body-class": I(e.kind)
          }, {
            body: f(({ data: n }) => [
              e.kind === "issue" ? (l(), k("div", {
                key: 0,
                class: "kanban-backlog-issue",
                "data-backlog-id": n.id
              }, [
                y(_, {
                  type: n.type,
                  label: t.context.typeLabels[n.type]
                }, null, 8, ["type", "label"]),
                x("button", {
                  type: "button",
                  class: "kanban-backlog-title kx-focus-outline",
                  "aria-label": n.key + " " + s(B)(n),
                  title: s(B)(n),
                  onClick: (ue) => o("open", n)
                }, [
                  x("span", ie, p(n.key), 1),
                  x("span", oe, p(s(B)(n)), 1)
                ], 8, se)
              ], 8, ae)) : e.kind === "status" ? (l(), h(Z, R({
                key: 1,
                ref_for: !0
              }, s(G)(t.context, n.state)), null, 16)) : e.kind === "priority" && typeof n.values[e.code] == "string" ? (l(), h(H, {
                key: 2,
                priority: n.values[e.code],
                label: t.context.priorityLabels[n.values[e.code]],
                text: ""
              }, null, 8, ["priority", "label"])) : e.kind === "principal" && s(E)(n.values[e.code]) ? (l(), h(K, {
                key: 3,
                id: s(E)(n.values[e.code]).id,
                name: t.person(n, e.code),
                text: ""
              }, null, 8, ["id", "name"])) : e.kind === "number" && typeof n.values[e.code] == "number" ? (l(), k("span", le, p(n.values[e.code]), 1)) : s(w)(e, n.values[e.code]) ? (l(), k("span", {
                key: 5,
                class: "kanban-backlog-text",
                title: s(w)(e, n.values[e.code])
              }, p(s(w)(e, n.values[e.code])), 9, re)) : (l(), k("span", ce, "—"))
            ]),
            _: 2
          }, 1032, ["header", "header-class", "body-class"]))), 128)),
          t.writable && t.canEdit ? (l(), h(s(T), {
            key: 0,
            "header-class": "kanban-backlog-actions",
            "body-class": "kanban-backlog-actions"
          }, {
            header: f(() => [...r[2] || (r[2] = [
              x("span", { class: "kanban-visually-hidden" }, "Actions", -1)
            ])]),
            body: f(({ data: e }) => [
              y(s(S), {
                "aria-label": "Actions for " + e.key,
                text: "",
                size: "small",
                severity: "secondary",
                disabled: t.pendingIds.has(e.id),
                onClick: (n) => M(n, e)
              }, {
                icon: f(() => [
                  y(s(Q), { icon: "tabler:dots" })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"])
            ]),
            _: 1
          })) : z("", !0)
        ]),
        _: 3
      }, 8, ["value", "style", "pt"]),
      t.page.after || t.pageIndex ? (l(), k("div", de, [
        y(s(S), {
          label: "Previous",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.pageIndex || t.fetching,
          onClick: r[0] || (r[0] = (e) => o("page", -1))
        }, null, 8, ["disabled"]),
        x("span", be, "Page " + p(t.pageIndex + 1), 1),
        y(s(S), {
          label: "Next",
          text: "",
          size: "small",
          severity: "secondary",
          disabled: !t.page.after || t.fetching,
          onClick: r[1] || (r[1] = (e) => o("page", 1))
        }, null, 8, ["disabled"])
      ])) : z("", !0),
      y(s(X), {
        ref_key: "menu",
        ref: b,
        model: v.value,
        popup: ""
      }, null, 8, ["model"])
    ], 8, ne));
  }
});
export {
  ve as default
};
