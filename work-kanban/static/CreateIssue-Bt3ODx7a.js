import { defineComponent as ue, useId as ce, useModel as ve, ref as M, shallowRef as me, computed as b, watch as T, openBlock as n, createBlock as C, unref as e, withCtx as P, createElementVNode as p, withModifiers as Y, createElementBlock as _, createTextVNode as Z, toDisplayString as S, createCommentVNode as k, createVNode as O, mergeProps as pe, normalizeStyle as fe, Fragment as E, renderList as $, normalizeClass as be, mergeModels as ee } from "vue";
import { f as ye, i as _e, u as he, c as ge, a as ke, t as we, e as Ve, p as ae, b as L, d as qe, g as xe, K as Ce, h as Pe, q as Se } from "./kanban-page-CVi5nPZe.js";
import { Icon as Ue } from "@iconify/vue";
import { _ as Ie } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import j from "primevue/button";
import Me from "primevue/dialog";
import te from "primevue/select";
import { _ as R } from "./FieldControl.vue_vue_type_script_setup_true_lang-BMwSQJc7.js";
function oe(o) {
  return o.item_types.filter((v) => !v.plugin);
}
function B(o) {
  return !!o?.parent_types.length && !o.parent_types.includes(!1);
}
function le(o) {
  return oe(o).find((v) => !B(v));
}
function Oe(o, v) {
  const y = o.processes.find((s) => s.id === v?.process), i = y?.states.find((s) => s.id === y.initial), U = new Set(i?.require ?? []), m = ye(o, v, i?.require).filter((s) => !s.transition_only && !s.formula && !s.rollup);
  return {
    required: m.filter((s) => U.has(s.code)),
    optional: m.filter((s) => !U.has(s.code))
  };
}
function Be(o, v) {
  return {
    where: { field: "type", op: "in", value: o.parent_types.filter((y) => typeof y == "string") },
    limit: _e,
    ...v === void 0 ? {} : { after: v }
  };
}
const Le = { class: "kanban-modal-heading" }, Ne = { class: "kx-modal-head-icon" }, Te = { class: "kx-modal-head-text" }, Ee = ["id"], $e = ["id"], je = {
  key: 0,
  class: "kx-notice error",
  role: "alert"
}, Re = { key: 0 }, ze = { class: "issue-create-context" }, Fe = { class: "issue-create-field" }, De = ["for"], Ke = {
  key: 0,
  class: "issue-create-field"
}, Qe = ["for"], We = {
  key: 0,
  "aria-hidden": "true"
}, Ae = ["title"], Ge = {
  key: 0,
  role: "alert"
}, He = {
  key: 1,
  class: "issue-create-support"
}, Je = { class: "issue-create-form" }, sa = /* @__PURE__ */ ue({
  __name: "CreateIssue",
  props: /* @__PURE__ */ ee({
    board: {},
    schema: {},
    work: {}
  }, {
    visible: { type: Boolean, required: !0 },
    visibleModifiers: {}
  }),
  emits: /* @__PURE__ */ ee(["created", "denied"], ["update:visible"]),
  setup(o, { emit: v }) {
    const y = he(), i = o, U = v, m = ce(), s = ve(o, "visible"), d = M(!1), u = M(!1), I = M(), w = M(), c = M({}), h = me(), V = b(() => ge(i.schema)), z = b(() => oe(V.value)), f = b(() => z.value.find((a) => a.id === I.value)), se = b(() => f.value?.parent_types.filter((a) => typeof a == "string") ?? []), q = b(() => Oe(V.value, f.value)), F = ["description", "priority", "assignee"], D = b(() => F.flatMap((a) => q.value.optional.filter((l) => l.code === a))), K = b(() => q.value.optional.filter((a) => !F.includes(a.code))), g = ke(
      (a) => f.value ? Se(i.work, i.board.board_id, Be(f.value, a)) : Promise.resolve({ rows: [] }),
      (a) => a.id
    ), { rows: Q, after: ie, pending: re, error: x } = g, ne = b(() => Q.value.map((a) => ({ id: a.id, label: a.key + " · " + we(a) }))), W = b(() => Ve(g, "Loading parents…", "No eligible parents")), A = b(() => !f.value || B(f.value) && !w.value || q.value.required.some((a) => !ae(c.value[a.code]) || typeof c.value[a.code] == "string" && !String(c.value[a.code]).trim())), G = /* @__PURE__ */ new Map();
    function H(a) {
      let l = G.get(a);
      return l || (l = new Ce((t) => Pe(i.work, a, t)), G.set(a, l)), l;
    }
    function N(a) {
      I.value = a;
      const l = new Set([...q.value.required, ...q.value.optional].map((t) => t.code));
      c.value = Object.fromEntries(Object.entries(c.value).filter(([t]) => l.has(t))), w.value = void 0, h.value = void 0, g.reset();
    }
    T(() => i.board.board_id, () => {
      s.value = !1, I.value = void 0, w.value = void 0, c.value = {}, h.value = void 0, d.value = !1, u.value = H(i.board.board_id).uncertain, g.reset();
    }), T(() => i.board.access.write, (a) => {
      a || (s.value = !1);
    }), T(s, (a) => {
      a && !f.value && N(le(V.value)?.id);
    }, { immediate: !0 });
    function J(a) {
      (a || !d.value && !u.value) && (s.value = a);
    }
    async function de() {
      if (d.value || !i.board.access.write || !u.value && A.value) return;
      const a = i.board.board_id, l = Object.fromEntries(Object.entries(c.value).filter(([, r]) => ae(r)));
      typeof l.title == "string" && (l.title = l.title.trim());
      const t = H(a);
      d.value = !0, h.value = void 0;
      try {
        const r = await t.submit({
          ops: [{ op: "create", type: I.value, values: l, ...w.value ? { parent: w.value } : {} }]
        });
        if (a !== i.board.board_id) return;
        const X = r.outcomes[0]?.item;
        s.value = !1, c.value = {}, N(le(V.value)?.id), X && U("created", X, r.seq ?? r.as_of, r.token);
      } catch (r) {
        if (a !== i.board.board_id) return;
        h.value = r, U("denied", r);
      } finally {
        a === i.board.board_id && (d.value = !1, u.value = t.uncertain);
      }
    }
    return (a, l) => (n(), C(e(Me), {
      visible: s.value,
      modal: "",
      draggable: !1,
      closable: !d.value && !u.value,
      "close-on-escape": !d.value && !u.value,
      "aria-labelledby": e(m) + "-heading",
      style: { width: "min(35rem, calc(100% - 1.5rem))" },
      "onUpdate:visible": J
    }, {
      header: P(() => [
        p("div", Le, [
          p("span", Ne, [
            O(e(Ue), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          p("span", Te, [
            p("span", {
              class: "kx-modal-head-title",
              id: e(m) + "-heading"
            }, "Create " + S(e(y).one), 9, Ee)
          ])
        ])
      ]),
      footer: P(() => [
        O(e(j), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: d.value || u.value,
          onClick: l[3] || (l[3] = (t) => J(!1))
        }, null, 8, ["disabled"]),
        O(e(j), {
          type: "submit",
          form: e(m) + "-form",
          label: u.value ? "Retry creation" : "Create " + e(y).one,
          loading: d.value,
          disabled: !u.value && A.value
        }, null, 8, ["form", "label", "loading", "disabled"])
      ]),
      default: P(() => [
        p("form", {
          id: e(m) + "-form",
          class: "issue-create-form",
          onSubmit: Y(de, ["prevent"])
        }, [
          h.value ? (n(), _("div", je, [
            Z(S(e(L)(h.value, V.value).message) + " ", 1),
            e(L)(h.value, V.value).code ? (n(), _("small", Re, S(e(L)(h.value, V.value).code), 1)) : k("", !0)
          ])) : k("", !0),
          p("div", ze, [
            p("div", Fe, [
              p("label", {
                for: e(m) + "-type"
              }, S(e(y).One) + " type", 9, De),
              O(e(te), {
                class: "issue-field-select",
                "input-id": e(m) + "-type",
                "aria-label": e(y).One + " type",
                "model-value": I.value,
                options: z.value,
                "option-label": "title",
                "option-value": "id",
                fluid: "",
                disabled: d.value || u.value,
                "onUpdate:modelValue": N
              }, null, 8, ["input-id", "aria-label", "model-value", "options", "disabled"])
            ]),
            se.value.length ? (n(), _("div", Ke, [
              p("label", {
                for: e(m) + "-parent"
              }, [
                l[4] || (l[4] = Z("Parent ", -1)),
                e(B)(f.value) ? (n(), _("span", We, "*")) : k("", !0)
              ], 8, Qe),
              O(e(te), pe({
                modelValue: w.value,
                "onUpdate:modelValue": l[1] || (l[1] = (t) => w.value = t),
                class: "issue-field-select",
                "input-id": e(m) + "-parent",
                "aria-label": "Parent",
                "aria-required": e(B)(f.value),
                options: ne.value,
                "option-label": "label",
                "option-value": "id",
                filter: "",
                fluid: ""
              }, e(qe), {
                placeholder: "Select a parent",
                "show-clear": !e(B)(f.value),
                disabled: d.value || u.value,
                "empty-message": W.value,
                "empty-filter-message": e(re) || e(x) ? W.value : void 0,
                onBeforeShow: l[2] || (l[2] = (t) => !e(g).loaded.value && e(g).load())
              }), {
                option: P(({ option: t }) => [
                  p("span", {
                    style: fe(e(xe)),
                    title: t.label
                  }, S(t.label), 13, Ae)
                ]),
                footer: P(() => [
                  e(x) && e(Q).length ? (n(), _("span", Ge, S(e(L)(e(x)).message), 1)) : k("", !0),
                  e(ie) || e(x) ? (n(), C(e(j), {
                    key: 1,
                    type: "button",
                    size: "small",
                    text: "",
                    label: e(x) ? "Retry" : "Load more parents",
                    onClick: l[0] || (l[0] = Y((t) => e(x) ? e(g).retry() : e(g).load(!0), ["stop"]))
                  }, null, 8, ["label"])) : k("", !0)
                ]),
                _: 1
              }, 16, ["modelValue", "input-id", "aria-required", "options", "show-clear", "disabled", "empty-message", "empty-filter-message"])
            ])) : k("", !0)
          ]),
          (n(!0), _(E, null, $(q.value.required, (t) => (n(), C(R, {
            key: t.code,
            modelValue: c.value[t.code],
            "onUpdate:modelValue": (r) => c.value[t.code] = r,
            field: t,
            board: o.board.board_id,
            work: o.work,
            required: "",
            disabled: d.value || u.value,
            autofocus: t.code === "title"
          }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "board", "work", "disabled", "autofocus"]))), 128)),
          D.value.length ? (n(), _("div", He, [
            (n(!0), _(E, null, $(D.value, (t) => (n(), C(R, {
              key: t.code,
              modelValue: c.value[t.code],
              "onUpdate:modelValue": (r) => c.value[t.code] = r,
              class: be({ "issue-create-wide": t.code === "description" }),
              field: t,
              board: o.board.board_id,
              work: o.work,
              disabled: d.value || u.value
            }, null, 8, ["modelValue", "onUpdate:modelValue", "class", "field", "board", "work", "disabled"]))), 128))
          ])) : k("", !0),
          K.value.length ? (n(), C(Ie, {
            key: 2,
            label: "More fields"
          }, {
            default: P(() => [
              p("div", Je, [
                (n(!0), _(E, null, $(K.value, (t) => (n(), C(R, {
                  key: t.code,
                  modelValue: c.value[t.code],
                  "onUpdate:modelValue": (r) => c.value[t.code] = r,
                  field: t,
                  board: o.board.board_id,
                  work: o.work,
                  disabled: d.value || u.value
                }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "board", "work", "disabled"]))), 128))
              ])
            ]),
            _: 1
          })) : k("", !0)
        ], 40, $e)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-labelledby"]));
  }
});
export {
  sa as default
};
