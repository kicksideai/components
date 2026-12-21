import { defineComponent as de, useId as ue, useModel as ce, ref as S, shallowRef as ve, computed as y, watch as E, openBlock as n, createBlock as C, unref as a, withCtx as U, createElementVNode as f, withModifiers as J, createElementBlock as _, createTextVNode as X, toDisplayString as N, createCommentVNode as k, createVNode as I, Fragment as T, renderList as $, normalizeClass as pe, mergeModels as Y } from "vue";
import { f as me, i as fe, u as be, c as ye, a as _e, t as he, p as Z, b as j, K as ke, d as ge, q as we } from "./kanban-page-DrPvbhrR.js";
import { Icon as Ve } from "@iconify/vue";
import { _ as qe } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import R from "primevue/button";
import Ce from "primevue/dialog";
import ee from "primevue/select";
import { _ as F } from "./FieldControl.vue_vue_type_script_setup_true_lang-BoUCaoiO.js";
function le(o) {
  return o.item_types.filter((v) => !v.plugin);
}
function M(o) {
  return !!o?.parent_types.length && !o.parent_types.includes(!1);
}
function ae(o) {
  return le(o).find((v) => !M(v));
}
function xe(o, v) {
  const b = o.processes.find((s) => s.id === v?.process), i = b?.states.find((s) => s.id === b.initial), x = new Set(i?.require ?? []), p = me(o, v, i?.require).filter((s) => !s.transition_only && !s.formula && !s.rollup);
  return {
    required: p.filter((s) => x.has(s.code)),
    optional: p.filter((s) => !x.has(s.code))
  };
}
function Pe(o, v) {
  return {
    where: { field: "type", op: "in", value: o.parent_types.filter((b) => typeof b == "string") },
    limit: fe,
    ...v === void 0 ? {} : { after: v }
  };
}
const Se = { class: "kanban-modal-heading" }, Ue = { class: "kx-modal-head-icon" }, Ie = { class: "kx-modal-head-text" }, Me = ["id"], Oe = ["id"], Ne = {
  key: 0,
  class: "kx-notice error",
  role: "alert"
}, Be = { key: 0 }, Ee = { class: "issue-create-context" }, Te = { class: "issue-create-field" }, $e = ["for"], je = {
  key: 0,
  class: "issue-create-field"
}, Re = ["for"], Fe = {
  key: 0,
  "aria-hidden": "true"
}, Le = {
  key: 0,
  role: "alert"
}, ze = {
  key: 1,
  class: "issue-create-support"
}, De = { class: "issue-create-form" }, Ye = /* @__PURE__ */ de({
  __name: "CreateIssue",
  props: /* @__PURE__ */ Y({
    board: {},
    schema: {},
    work: {}
  }, {
    visible: { type: Boolean, required: !0 },
    visibleModifiers: {}
  }),
  emits: /* @__PURE__ */ Y(["created", "denied"], ["update:visible"]),
  setup(o, { emit: v }) {
    const b = be(), i = o, x = v, p = ue(), s = ce(o, "visible"), d = S(!1), u = S(!1), P = S(), g = S(), c = S({}), h = ve(), w = y(() => ye(i.schema)), L = y(() => le(w.value)), m = y(() => L.value.find((e) => e.id === P.value)), te = y(() => m.value?.parent_types.filter((e) => typeof e == "string") ?? []), q = y(() => xe(w.value, m.value)), z = ["description", "priority", "assignee"], D = y(() => z.flatMap((e) => q.value.optional.filter((t) => t.code === e))), K = y(() => q.value.optional.filter((e) => !z.includes(e.code))), V = _e(
      (e) => m.value ? we(i.work, i.board.board_id, Pe(m.value, e)) : Promise.resolve({ rows: [] }),
      (e) => e.id
    ), { rows: oe, after: se, pending: ie, error: O } = V, re = y(() => oe.value.map((e) => ({ id: e.id, label: e.key + " · " + he(e) }))), Q = y(() => !m.value || M(m.value) && !g.value || q.value.required.some((e) => !Z(c.value[e.code]) || typeof c.value[e.code] == "string" && !String(c.value[e.code]).trim())), W = /* @__PURE__ */ new Map();
    function A(e) {
      let t = W.get(e);
      return t || (t = new ke((l) => ge(i.work, e, l)), W.set(e, t)), t;
    }
    function B(e) {
      P.value = e;
      const t = new Set([...q.value.required, ...q.value.optional].map((l) => l.code));
      c.value = Object.fromEntries(Object.entries(c.value).filter(([l]) => t.has(l))), g.value = void 0, h.value = void 0, V.reset();
    }
    E(() => i.board.board_id, () => {
      s.value = !1, P.value = void 0, g.value = void 0, c.value = {}, h.value = void 0, d.value = !1, u.value = A(i.board.board_id).uncertain, V.reset();
    }), E(() => i.board.access.write, (e) => {
      e || (s.value = !1);
    }), E(s, (e) => {
      e && !m.value && B(ae(w.value)?.id);
    }, { immediate: !0 });
    function G(e) {
      (e || !d.value && !u.value) && (s.value = e);
    }
    async function ne() {
      if (d.value || !i.board.access.write || !u.value && Q.value) return;
      const e = i.board.board_id, t = Object.fromEntries(Object.entries(c.value).filter(([, r]) => Z(r)));
      typeof t.title == "string" && (t.title = t.title.trim());
      const l = A(e);
      d.value = !0, h.value = void 0;
      try {
        const r = await l.submit({
          ops: [{ op: "create", type: P.value, values: t, ...g.value ? { parent: g.value } : {} }]
        });
        if (e !== i.board.board_id) return;
        const H = r.outcomes[0]?.item;
        s.value = !1, c.value = {}, B(ae(w.value)?.id), H && x("created", H, r.seq ?? r.as_of, r.token);
      } catch (r) {
        if (e !== i.board.board_id) return;
        h.value = r, x("denied", r);
      } finally {
        e === i.board.board_id && (d.value = !1, u.value = l.uncertain);
      }
    }
    return (e, t) => (n(), C(a(Ce), {
      visible: s.value,
      modal: "",
      draggable: !1,
      closable: !d.value && !u.value,
      "close-on-escape": !d.value && !u.value,
      "aria-labelledby": a(p) + "-heading",
      style: { width: "min(35rem, calc(100% - 1.5rem))" },
      "onUpdate:visible": G
    }, {
      header: U(() => [
        f("div", Se, [
          f("span", Ue, [
            I(a(Ve), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          f("span", Ie, [
            f("span", {
              class: "kx-modal-head-title",
              id: a(p) + "-heading"
            }, "Create " + N(a(b).one), 9, Me)
          ])
        ])
      ]),
      footer: U(() => [
        I(a(R), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: d.value || u.value,
          onClick: t[3] || (t[3] = (l) => G(!1))
        }, null, 8, ["disabled"]),
        I(a(R), {
          type: "submit",
          form: a(p) + "-form",
          label: u.value ? "Retry creation" : "Create " + a(b).one,
          loading: d.value,
          disabled: !u.value && Q.value
        }, null, 8, ["form", "label", "loading", "disabled"])
      ]),
      default: U(() => [
        f("form", {
          id: a(p) + "-form",
          class: "issue-create-form",
          onSubmit: J(ne, ["prevent"])
        }, [
          h.value ? (n(), _("div", Ne, [
            X(N(a(j)(h.value, w.value).message) + " ", 1),
            a(j)(h.value, w.value).code ? (n(), _("small", Be, N(a(j)(h.value, w.value).code), 1)) : k("", !0)
          ])) : k("", !0),
          f("div", Ee, [
            f("div", Te, [
              f("label", {
                for: a(p) + "-type"
              }, N(a(b).One) + " type", 9, $e),
              I(a(ee), {
                class: "issue-field-select",
                "input-id": a(p) + "-type",
                "aria-label": a(b).One + " type",
                "model-value": P.value,
                options: L.value,
                "option-label": "title",
                "option-value": "id",
                fluid: "",
                disabled: d.value || u.value,
                "onUpdate:modelValue": B
              }, null, 8, ["input-id", "aria-label", "model-value", "options", "disabled"])
            ]),
            te.value.length ? (n(), _("div", je, [
              f("label", {
                for: a(p) + "-parent"
              }, [
                t[4] || (t[4] = X("Parent ", -1)),
                a(M)(m.value) ? (n(), _("span", Fe, "*")) : k("", !0)
              ], 8, Re),
              I(a(ee), {
                modelValue: g.value,
                "onUpdate:modelValue": t[1] || (t[1] = (l) => g.value = l),
                class: "issue-field-select",
                "input-id": a(p) + "-parent",
                "aria-label": "Parent",
                "aria-required": a(M)(m.value),
                options: re.value,
                "option-label": "label",
                "option-value": "id",
                filter: "",
                fluid: "",
                placeholder: "Select a parent",
                "show-clear": !a(M)(m.value),
                disabled: d.value || u.value,
                loading: a(ie),
                "empty-message": "No eligible parents",
                onShow: t[2] || (t[2] = (l) => !a(V).loaded.value && a(V).load())
              }, {
                footer: U(() => [
                  a(O) ? (n(), _("span", Le, "Could not load eligible parents.")) : k("", !0),
                  a(se) || a(O) ? (n(), C(a(R), {
                    key: 1,
                    type: "button",
                    size: "small",
                    text: "",
                    label: a(O) ? "Retry" : "Load more parents",
                    onClick: t[0] || (t[0] = J((l) => a(O) ? a(V).retry() : a(V).load(!0), ["stop"]))
                  }, null, 8, ["label"])) : k("", !0)
                ]),
                _: 1
              }, 8, ["modelValue", "input-id", "aria-required", "options", "show-clear", "disabled", "loading"])
            ])) : k("", !0)
          ]),
          (n(!0), _(T, null, $(q.value.required, (l) => (n(), C(F, {
            key: l.code,
            modelValue: c.value[l.code],
            "onUpdate:modelValue": (r) => c.value[l.code] = r,
            field: l,
            board: o.board.board_id,
            work: o.work,
            required: "",
            disabled: d.value || u.value,
            autofocus: l.code === "title"
          }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "board", "work", "disabled", "autofocus"]))), 128)),
          D.value.length ? (n(), _("div", ze, [
            (n(!0), _(T, null, $(D.value, (l) => (n(), C(F, {
              key: l.code,
              modelValue: c.value[l.code],
              "onUpdate:modelValue": (r) => c.value[l.code] = r,
              class: pe({ "issue-create-wide": l.code === "description" }),
              field: l,
              board: o.board.board_id,
              work: o.work,
              disabled: d.value || u.value
            }, null, 8, ["modelValue", "onUpdate:modelValue", "class", "field", "board", "work", "disabled"]))), 128))
          ])) : k("", !0),
          K.value.length ? (n(), C(qe, {
            key: 2,
            label: "More fields"
          }, {
            default: U(() => [
              f("div", De, [
                (n(!0), _(T, null, $(K.value, (l) => (n(), C(F, {
                  key: l.code,
                  modelValue: c.value[l.code],
                  "onUpdate:modelValue": (r) => c.value[l.code] = r,
                  field: l,
                  board: o.board.board_id,
                  work: o.work,
                  disabled: d.value || u.value
                }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "board", "work", "disabled"]))), 128))
              ])
            ]),
            _: 1
          })) : k("", !0)
        ], 40, Oe)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-labelledby"]));
  }
});
export {
  Ye as default
};
