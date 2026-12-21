import { defineComponent as S, shallowRef as O, ref as h, computed as j, watch as D, openBlock as a, createBlock as p, unref as s, withCtx as R, createElementBlock as d, createCommentVNode as f, createTextVNode as U, toDisplayString as C, createVNode as x, Fragment as B, createElementVNode as N, withModifiers as $, renderList as z, resolveDynamicComponent as F } from "vue";
import b from "primevue/button";
import J from "primevue/dialog";
import { R as I, Q as y } from "./kanban-page-YSCAzT6C.js";
function L(e, k, c) {
  const i = {}, l = [];
  for (const o of c) {
    if (e.field_edit?.[o] !== "editable" || !Object.hasOwn(k, o)) continue;
    const u = e.item.values[o], r = k[o];
    JSON.stringify(u) !== JSON.stringify(r) && (r === null || r === "" ? u != null && l.push(o) : i[o] = r);
  }
  if (!(!Object.keys(i).length && !l.length))
    return {
      op: "set",
      item: e.item.id,
      expect_version: e.item.version,
      ...Object.keys(i).length ? { values: i } : {},
      ...l.length ? { clear: l } : {}
    };
}
const M = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, P = {
  key: 1,
  class: "kx-notice error",
  role: "alert"
}, Q = {
  key: 0,
  class: "kx-notice error kanban-view-notice",
  role: "alert"
}, T = { key: 0 }, q = { class: "kanban-row-actions" }, A = { key: 2 }, X = /* @__PURE__ */ S({
  __name: "BacklogEditor",
  props: {
    board: {},
    work: {},
    item: {},
    fields: {},
    fieldControl: {},
    pending: { type: Boolean },
    locked: { type: Boolean },
    mutationError: {}
  },
  emits: ["close", "apply", "retry"],
  setup(e, { emit: k }) {
    const c = e, i = k, l = O(), o = h({}), u = O(), r = h(!1), E = h(0), g = j(() => c.fields.filter((m) => ["story_points", "assignee"].includes(m.code) && l.value?.access.write && l.value.field_edit?.[m.code] === "editable"));
    D(E, async (m, n, t) => {
      let v = !0;
      t(() => {
        v = !1;
      }), u.value = void 0, r.value = !0;
      try {
        const w = await I(c.work, c.board, c.item.id);
        v && (l.value = w);
      } catch (w) {
        v && (u.value = w);
      } finally {
        v && (r.value = !1);
      }
    }, { immediate: !0 });
    function V() {
      if (!l.value || c.locked) return;
      const m = L(l.value, o.value, g.value.map((n) => n.code));
      m ? i("apply", [m]) : i("close");
    }
    return (m, n) => (a(), p(s(J), {
      visible: !0,
      modal: "",
      closable: !e.pending,
      "close-on-escape": !e.pending,
      class: "kanban-row-dialog",
      header: "Edit " + e.item.key,
      "onUpdate:visible": n[3] || (n[3] = (t) => {
        t || i("close");
      })
    }, {
      default: R(() => [
        r.value ? (a(), d("p", M, "Checking editable fields…")) : f("", !0),
        u.value ? (a(), d("div", P, [
          U(C(s(y)(u.value).message) + " ", 1),
          x(s(b), {
            label: "Retry",
            text: "",
            size: "small",
            onClick: n[0] || (n[0] = (t) => E.value++)
          })
        ])) : !r.value && l.value ? (a(), d(B, { key: 2 }, [
          e.mutationError ? (a(), d("div", Q, [
            N("span", null, C(s(y)(e.mutationError).message), 1),
            s(y)(e.mutationError).code ? (a(), d("small", T, C(s(y)(e.mutationError).code), 1)) : f("", !0),
            e.locked ? (a(), p(s(b), {
              key: 1,
              label: "Retry write",
              text: "",
              size: "small",
              disabled: e.pending,
              onClick: n[1] || (n[1] = (t) => i("retry"))
            }, null, 8, ["disabled"])) : f("", !0)
          ])) : f("", !0),
          g.value.length ? (a(), d("form", {
            key: 1,
            class: "kanban-row-form",
            onSubmit: $(V, ["prevent"])
          }, [
            (a(!0), d(B, null, z(g.value, (t) => (a(), p(F(e.fieldControl), {
              key: t.code,
              field: t,
              board: e.board,
              work: e.work,
              "model-value": Object.hasOwn(o.value, t.code) ? o.value[t.code] : l.value.item.values[t.code],
              disabled: e.pending || e.locked,
              "onUpdate:modelValue": (v) => {
                o.value[t.code] = v ?? null;
              }
            }, null, 8, ["field", "board", "work", "model-value", "disabled", "onUpdate:modelValue"]))), 128)),
            N("div", q, [
              x(s(b), {
                type: "button",
                label: "Cancel",
                severity: "secondary",
                outlined: "",
                disabled: e.pending,
                onClick: n[2] || (n[2] = (t) => i("close"))
              }, null, 8, ["disabled"]),
              x(s(b), {
                type: "submit",
                label: "Save",
                loading: e.pending,
                disabled: e.locked
              }, null, 8, ["loading", "disabled"])
            ])
          ], 32)) : (a(), d("p", A, "Points and assignee are read-only."))
        ], 64)) : f("", !0)
      ]),
      _: 1
    }, 8, ["closable", "close-on-escape", "header"]));
  }
});
export {
  X as default
};
