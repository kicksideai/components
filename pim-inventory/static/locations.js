import { u as I, b as N, i as _, v as U, s as B } from "./api-BqRnBl3w.js";
import { defineComponent as D, ref as r, openBlock as c, createElementBlock as p, Fragment as x, createVNode as i, unref as n, withCtx as g, createTextVNode as w, createElementVNode as a, toDisplayString as v, createCommentVNode as S, createBlock as $, renderList as q, withModifiers as z } from "vue";
import C from "primevue/inputtext";
import P from "primevue/toggleswitch";
import { Icon as j } from "@iconify/vue";
import k from "primevue/button";
import F from "primevue/dialog";
import { _ as M } from "./EmptyState.vue_vue_type_script_setup_true_lang-g4VEanZH.js";
const G = { class: "pim-stack" }, H = { class: "muted small" }, J = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, K = {
  key: 2,
  class: "pim-grid pim-table"
}, O = ["title"], Q = ["title"], R = { class: "pim-dialog-actions" }, W = /* @__PURE__ */ D({
  __name: "LocationsAction",
  setup(Y) {
    const y = I(), L = N(), b = r(!1), d = r([]), s = r(""), l = r(!1), u = r(""), m = r(""), f = r(!1);
    async function h() {
      const o = y.value.catalogId;
      if (o) {
        s.value = "";
        try {
          d.value = await _.locations(o);
        } catch (e) {
          s.value = e instanceof Error ? e.message : "Could not load the locations.";
        }
      }
    }
    function T() {
      b.value = !0, h();
    }
    function V() {
      b.value = !1, f.value && (f.value = !1, L("done", {}));
    }
    async function E() {
      const o = y.value.catalogId;
      if (!(!o || !u.value.trim() || !m.value.trim())) {
        l.value = !0, s.value = "";
        try {
          await _.upsertLocation(o, { code: u.value.trim().toLowerCase(), title: m.value.trim() }), u.value = "", m.value = "", f.value = !0, await h();
        } catch (e) {
          s.value = e instanceof Error ? e.message : "The location was refused.";
        } finally {
          l.value = !1;
        }
      }
    }
    async function A(o) {
      const e = y.value.catalogId;
      if (e) {
        l.value = !0;
        try {
          await _.upsertLocation(e, { id: o.location_id, code: o.code, title: o.title, active: !o.active }), f.value = !0, await h();
        } catch (t) {
          s.value = t instanceof Error ? t.message : "The change was refused.";
        } finally {
          l.value = !1;
        }
      }
    }
    return (o, e) => (c(), p(x, null, [
      i(n(k), {
        type: "button",
        onClick: T,
        severity: "secondary",
        outlined: ""
      }, {
        default: g(() => [
          i(n(j), {
            icon: "tabler:map-pin",
            "aria-hidden": "true"
          }),
          e[3] || (e[3] = w(" Locations", -1))
        ]),
        _: 1
      }),
      i(n(F), {
        visible: b.value,
        modal: "",
        draggable: !1,
        closable: !l.value,
        "close-on-escape": !l.value,
        header: "Locations",
        class: "pim-dialog",
        "append-to": "self",
        "onUpdate:visible": e[2] || (e[2] = (t) => {
          t || V();
        })
      }, {
        default: g(() => [
          a("div", G, [
            a("p", H, v(d.value.length) + " " + v(d.value.length === 1 ? "location" : "locations") + " in this catalog", 1),
            s.value ? (c(), p("div", J, v(s.value), 1)) : S("", !0),
            d.value.length === 0 ? (c(), $(M, {
              key: 1,
              icon: "tabler:map-pin",
              title: "No locations yet",
              hint: "Add a location to track stock."
            })) : (c(), p("table", K, [
              e[4] || (e[4] = a("thead", null, [
                a("tr", null, [
                  a("th", null, "Code"),
                  a("th", null, "Title"),
                  a("th", null, "Active")
                ])
              ], -1)),
              a("tbody", null, [
                (c(!0), p(x, null, q(d.value, (t) => (c(), p("tr", {
                  key: t.location_id
                }, [
                  a("td", {
                    class: "mono pim-one-line",
                    title: t.code
                  }, v(t.code), 9, O),
                  a("td", {
                    class: "pim-one-line",
                    title: t.title
                  }, v(t.title), 9, Q),
                  a("td", null, [
                    i(n(P), {
                      disabled: l.value,
                      "onUpdate:modelValue": (Z) => A(t),
                      class: "row",
                      "model-value": t.active,
                      "aria-label": `Active ${t.title}`
                    }, null, 8, ["disabled", "onUpdate:modelValue", "model-value", "aria-label"])
                  ])
                ]))), 128))
              ])
            ])),
            a("form", {
              id: "location-create",
              class: "pim-location-form",
              onSubmit: z(E, ["prevent"])
            }, [
              i(n(C), {
                modelValue: u.value,
                "onUpdate:modelValue": e[0] || (e[0] = (t) => u.value = t),
                type: "text",
                placeholder: "code",
                "aria-label": "Location code",
                pattern: "[a-z0-9][a-z0-9_-]*",
                required: "",
                class: "mono pim-location-code"
              }, null, 8, ["modelValue"]),
              i(n(C), {
                modelValue: m.value,
                "onUpdate:modelValue": e[1] || (e[1] = (t) => m.value = t),
                type: "text",
                placeholder: "Title",
                "aria-label": "Location title",
                required: "",
                class: "pim-location-title"
              }, null, 8, ["modelValue"]),
              i(n(k), {
                type: "submit",
                disabled: l.value
              }, {
                default: g(() => [...e[5] || (e[5] = [
                  w("Add", -1)
                ])]),
                _: 1
              }, 8, ["disabled"])
            ], 32),
            a("div", R, [
              i(n(k), {
                type: "button",
                disabled: l.value,
                onClick: V,
                severity: "secondary",
                outlined: ""
              }, {
                default: g(() => [...e[6] || (e[6] = [
                  w("Done", -1)
                ])]),
                _: 1
              }, 8, ["disabled"])
            ])
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "close-on-escape"])
    ], 64));
  }
}), X = U(import.meta.url, W, {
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
}, B);
async function re() {
  return X;
}
export {
  re as webComponent
};
