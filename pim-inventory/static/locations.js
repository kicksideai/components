import { u as $, b as D, i as _, v as U, s as S } from "./api-C2CX0yjU.js";
import { defineComponent as E, ref as d, watch as M, onMounted as j, onBeforeUnmount as q, openBlock as m, createElementBlock as f, renderSlot as z, nextTick as P, Fragment as T, createVNode as r, unref as c, withCtx as h, createTextVNode as x, createElementVNode as a, toDisplayString as C, createCommentVNode as F, renderList as R, withModifiers as G } from "vue";
import L from "primevue/inputtext";
import H from "primevue/toggleswitch";
import { Icon as B } from "@iconify/vue";
import V from "primevue/button";
import { _ as J } from "./PageHead.vue_vue_type_script_setup_true_lang-Dr8LNmuK.js";
const K = ["aria-label", "aria-busy"], O = /* @__PURE__ */ E({
  __name: "NativeDialog",
  props: {
    visible: { type: Boolean },
    label: {},
    busy: { type: Boolean }
  },
  emits: ["close"],
  setup(p, { emit: g }) {
    const y = p, b = g, s = d(null);
    let l = null;
    async function i() {
      await P();
      const t = s.value;
      t && (y.visible && !t.open ? (l = t.getRootNode().activeElement, t.showModal()) : !y.visible && t.open && (t.close(), l?.focus()));
    }
    function v(t) {
      t.preventDefault(), y.busy || b("close");
    }
    return M(() => y.visible, i), j(i), q(() => {
      s.value?.open && s.value.close(), l?.focus();
    }), (t, u) => (m(), f("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "native-dialog",
      "aria-label": p.label,
      "aria-modal": "true",
      "aria-busy": p.busy || void 0,
      onCancel: v,
      onClose: u[0] || (u[0] = () => {
        p.visible && !p.busy && b("close");
      })
    }, [
      z(t.$slots, "default")
    ], 40, K));
  }
}), Q = { class: "pim-sheet" }, W = { class: "pim-page-body pim-stack" }, X = {
  key: 0,
  class: "kx-err"
}, Y = {
  key: 1,
  class: "kx-empty"
}, Z = {
  key: 2,
  class: "pim-grid pim-table"
}, ee = { class: "mono" }, te = /* @__PURE__ */ E({
  __name: "LocationsAction",
  setup(p) {
    const g = $(), y = D(), b = d(!1), s = d([]), l = d(""), i = d(!1), v = d(""), t = d(""), u = d(!1);
    async function w() {
      const n = g.value.catalogId;
      if (n) {
        l.value = "";
        try {
          s.value = await _.locations(n);
        } catch (e) {
          l.value = e instanceof Error ? e.message : "Could not load the locations.";
        }
      }
    }
    function N() {
      b.value = !0, w();
    }
    function k() {
      b.value = !1, u.value && (u.value = !1, y("done", {}));
    }
    async function A() {
      const n = g.value.catalogId;
      if (!(!n || !v.value.trim() || !t.value.trim())) {
        i.value = !0, l.value = "";
        try {
          await _.upsertLocation(n, { code: v.value.trim().toLowerCase(), title: t.value.trim() }), v.value = "", t.value = "", u.value = !0, await w();
        } catch (e) {
          l.value = e instanceof Error ? e.message : "The location was refused.";
        } finally {
          i.value = !1;
        }
      }
    }
    async function I(n) {
      const e = g.value.catalogId;
      if (e) {
        i.value = !0;
        try {
          await _.upsertLocation(e, { id: n.location_id, code: n.code, title: n.title, active: !n.active }), u.value = !0, await w();
        } catch (o) {
          l.value = o instanceof Error ? o.message : "The change was refused.";
        } finally {
          i.value = !1;
        }
      }
    }
    return (n, e) => (m(), f(T, null, [
      r(c(V), {
        type: "button",
        onClick: N,
        severity: "secondary",
        outlined: ""
      }, {
        default: h(() => [
          r(c(B), { icon: "tabler:map-pin" }),
          e[2] || (e[2] = x(" Locations", -1))
        ]),
        _: 1
      }),
      r(O, {
        visible: b.value,
        label: "Locations",
        busy: i.value,
        onClose: k
      }, {
        default: h(() => [
          a("div", Q, [
            r(J, {
              pane: "",
              title: "Locations",
              subtitle: s.value.length + (s.value.length === 1 ? " location" : " locations") + " in this catalog",
              icon: "tabler:map-pin",
              "back-label": "Close locations",
              onBack: k
            }, {
              default: h(() => [
                r(c(V), {
                  type: "button",
                  disabled: i.value,
                  onClick: k,
                  severity: "secondary",
                  outlined: ""
                }, {
                  default: h(() => [
                    r(c(B), {
                      icon: "tabler:adjustments",
                      "aria-hidden": "true"
                    }),
                    e[3] || (e[3] = x(" Done", -1))
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                r(c(V), {
                  type: "submit",
                  form: "location-create",
                  disabled: i.value
                }, {
                  default: h(() => [...e[4] || (e[4] = [
                    x("Add", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ]),
              _: 1
            }, 8, ["subtitle"]),
            a("div", W, [
              l.value ? (m(), f("div", X, C(l.value), 1)) : F("", !0),
              s.value.length === 0 ? (m(), f("div", Y, "No locations yet. Add a location to track stock.")) : (m(), f("table", Z, [
                e[5] || (e[5] = a("thead", null, [
                  a("tr", null, [
                    a("th", null, "Code"),
                    a("th", null, "Title"),
                    a("th", null, "Active")
                  ])
                ], -1)),
                a("tbody", null, [
                  (m(!0), f(T, null, R(s.value, (o) => (m(), f("tr", {
                    key: o.location_id
                  }, [
                    a("td", ee, C(o.code), 1),
                    a("td", null, C(o.title), 1),
                    a("td", null, [
                      r(c(H), {
                        disabled: i.value,
                        "onUpdate:modelValue": (oe) => I(o),
                        class: "row",
                        "model-value": o.active,
                        "aria-label": `Active ${o.title}`
                      }, null, 8, ["disabled", "onUpdate:modelValue", "model-value", "aria-label"])
                    ])
                  ]))), 128))
                ])
              ])),
              a("form", {
                id: "location-create",
                class: "row",
                onSubmit: G(A, ["prevent"])
              }, [
                r(c(L), {
                  modelValue: v.value,
                  "onUpdate:modelValue": e[0] || (e[0] = (o) => v.value = o),
                  type: "text",
                  placeholder: "code",
                  pattern: "[a-z0-9][a-z0-9_-]*",
                  required: "",
                  style: { width: "140px" },
                  class: "mono"
                }, null, 8, ["modelValue"]),
                r(c(L), {
                  modelValue: t.value,
                  "onUpdate:modelValue": e[1] || (e[1] = (o) => t.value = o),
                  type: "text",
                  placeholder: "Title",
                  required: "",
                  style: { flex: "1" }
                }, null, 8, ["modelValue"])
              ], 32)
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy"])
    ], 64));
  }
});
U(import.meta.url, te, {
  type: "object",
  properties: {
    "catalog-id": {
      type: "string",
      default: "",
      description: "Catalog whose inventory is read or changed."
    },
    "product-ids": {
      type: "array",
      default: [],
      description: "Product IDs on the visible grid page or action selection."
    },
    target: {
      type: "string",
      default: "catalog",
      description: "Action target declared by the extension."
    }
  }
}, S);
//# sourceMappingURL=locations.js.map
