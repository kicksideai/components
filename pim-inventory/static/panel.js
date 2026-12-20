import { u as M, a as F, i as h, k as G, A as Q, v as J, s as K } from "./api-C2CX0yjU.js";
import { defineComponent as W, ref as r, computed as P, watch as q, onUnmounted as X, openBlock as i, createElementBlock as u, createVNode as v, createElementVNode as o, toDisplayString as d, createCommentVNode as I, Fragment as A, renderList as B, createTextVNode as w, normalizeClass as Y, unref as m, withCtx as N, withModifiers as Z } from "vue";
import j from "primevue/tag";
import ee from "primevue/inputnumber";
import te from "primevue/selectbutton";
import le from "primevue/inputtext";
import ae from "primevue/select";
import H from "primevue/button";
import { _ as oe } from "./PageHead.vue_vue_type_script_setup_true_lang-Dr8LNmuK.js";
import { on as ne } from "@wippy-fe/proxy";
import { r as se } from "./requests-DURZVYr8.js";
function ie(S) {
  const n = new Date(S);
  return Number.isNaN(n.getTime()) ? S : n.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
const ue = { class: "pim-stock-surface" }, de = { class: "pim-page-body pim-stack" }, re = {
  key: 0,
  class: "kx-err"
}, ce = {
  key: 1,
  class: "kx-empty"
}, ve = {
  key: 2,
  class: "pim-grid"
}, me = { class: "muted small mono" }, pe = { class: "num" }, fe = { class: "num" }, ye = { key: 0 }, be = { class: "num" }, ge = {
  key: 4,
  class: "pim-stack",
  style: { gap: "6px" }
}, _e = { class: "muted" }, ke = /* @__PURE__ */ W({
  __name: "StockPanel",
  setup(S) {
    const n = M(), p = r([]), C = r([]), T = r([]), f = r(""), s = r(!1), b = r("receive"), g = r(""), _ = r(null), V = r(""), c = r(null), x = se(), U = P(() => p.value.filter((l) => l.active || C.value.some((e) => e.location_id === l.location_id)).map((l) => {
      const e = C.value.find((t) => t.location_id === l.location_id);
      return { location: l, on_hand: e?.on_hand ?? 0, reserved: e?.reserved ?? 0, available: e?.available ?? 0 };
    })), R = P(() => U.value.reduce((l, e) => l + e.available, 0)), L = P(() => p.value.filter((l) => l.active));
    function O(l) {
      return p.value.find((e) => e.location_id === l)?.title || "Unknown location";
    }
    async function k() {
      const l = n.value.catalogId, e = n.value.productId;
      if (!l || !e) return;
      const t = x.begin();
      f.value = "";
      try {
        const [a, y] = await Promise.all([h.locations(l), h.stock(l, [e])]);
        if (!x.current(t)) return;
        p.value = a, C.value = y.stock, T.value = y.held, !g.value && a.length && (g.value = (a.find((D) => D.active) ?? a[0]).location_id);
      } catch (a) {
        x.current(t) && (f.value = a instanceof Error ? a.message : "Could not load the stock.");
      }
    }
    async function $() {
      const l = n.value.catalogId, e = n.value.productId, t = Number(_.value);
      if (!l || !e || _.value === null || !g.value || !Number.isSafeInteger(t) || s.value) return;
      c.value ??= { catalog: l, product: e, mode: b.value, location: g.value, amount: t, note: V.value || void 0, key: G() };
      const a = c.value;
      s.value = !0, f.value = "";
      try {
        a.mode === "receive" ? await h.receive(a.catalog, a.product, a.location, a.amount, a.key, a.note) : await h.adjust(a.catalog, a.product, a.location, a.amount, a.key, a.note), c.value = null, _.value = null, V.value = "", await k();
      } catch (y) {
        y instanceof Q && ["unknown_location", "product_not_found", "plugin_disabled", "reserved_exceeds", "insufficient_stock", "idempotency_mismatch"].includes(String(y.details?.code)) && (c.value = null), f.value = y instanceof Error ? y.message : "Could not complete the command.";
      } finally {
        s.value = !1;
      }
    }
    async function z(l) {
      const e = n.value.catalogId;
      if (e) {
        s.value = !0;
        try {
          await h.release(e, l.reservation_id), await k();
        } catch (t) {
          f.value = t instanceof Error ? t.message : "The release was refused.";
        } finally {
          s.value = !1;
        }
      }
    }
    q(() => [n.value.catalogId, n.value.productId], () => {
      k();
    });
    let E = () => {
    };
    return q(() => n.value.catalogId, (l) => {
      E(), E = l ? ne(`component.${l}`, () => {
        k();
      }) : () => {
      };
    }, { immediate: !0 }), F(k), X(() => {
      E(), x.begin();
    }), (l, e) => (i(), u("div", ue, [
      v(oe, {
        pane: "",
        title: "Stock",
        subtitle: R.value + " available · " + p.value.length + (p.value.length === 1 ? " location" : " locations"),
        icon: "tabler:building-warehouse"
      }, null, 8, ["subtitle"]),
      o("div", de, [
        f.value ? (i(), u("div", re, d(f.value), 1)) : I("", !0),
        p.value.length === 0 ? (i(), u("div", ce, "No locations yet. Add them from the catalog page.")) : (i(), u("table", ve, [
          e[7] || (e[7] = o("thead", null, [
            o("tr", null, [
              o("th", null, "Location"),
              o("th", { class: "num" }, "On hand"),
              o("th", { class: "num" }, "Held"),
              o("th", { class: "num" }, "Available")
            ])
          ], -1)),
          o("tbody", null, [
            (i(!0), u(A, null, B(U.value, (t) => (i(), u("tr", {
              key: t.location.location_id
            }, [
              o("td", null, [
                w(d(t.location.title) + " ", 1),
                o("span", me, d(t.location.code), 1)
              ]),
              o("td", pe, d(t.on_hand), 1),
              o("td", {
                class: Y(["num", { muted: t.reserved === 0 }])
              }, d(t.reserved), 3),
              o("td", fe, [
                v(m(j), {
                  class: "kx-tag-sm",
                  severity: t.available > 0 ? "success" : "warn"
                }, {
                  default: N(() => [
                    w(d(t.available), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ])
            ]))), 128))
          ]),
          U.value.length > 1 ? (i(), u("tfoot", ye, [
            o("tr", null, [
              e[4] || (e[4] = o("td", { class: "muted small" }, "Total available", -1)),
              e[5] || (e[5] = o("td", null, null, -1)),
              e[6] || (e[6] = o("td", null, null, -1)),
              o("td", be, d(R.value), 1)
            ])
          ])) : I("", !0)
        ])),
        L.value.length ? (i(), u("form", {
          key: 3,
          id: "stock-change",
          class: "pim-stock-command",
          onSubmit: Z($, ["prevent"])
        }, [
          v(m(te), {
            disabled: s.value || !!c.value,
            modelValue: b.value,
            "onUpdate:modelValue": e[0] || (e[0] = (t) => b.value = t),
            options: [{ label: "Receive", value: "receive" }, { label: "Count", value: "adjust" }],
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Change"
          }, null, 8, ["disabled", "modelValue"]),
          v(m(ee), {
            disabled: s.value || !!c.value,
            modelValue: _.value,
            "onUpdate:modelValue": e[1] || (e[1] = (t) => _.value = t),
            min: b.value === "receive" ? 1 : 0,
            placeholder: b.value === "receive" ? "Units" : "On hand",
            "aria-label": "Quantity",
            required: "",
            class: "pim-stock-quantity",
            step: 1,
            "use-grouping": !1
          }, null, 8, ["disabled", "modelValue", "min", "placeholder"]),
          v(m(ae), {
            disabled: s.value || !!c.value,
            modelValue: g.value,
            "onUpdate:modelValue": e[2] || (e[2] = (t) => g.value = t),
            "aria-label": "Location",
            options: [...L.value.map((t) => ({ value: t.location_id, label: String(t.title) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["disabled", "modelValue", "options"]),
          v(m(le), {
            disabled: s.value || !!c.value,
            modelValue: V.value,
            "onUpdate:modelValue": e[3] || (e[3] = (t) => V.value = t),
            type: "text",
            placeholder: "Note",
            "aria-label": "Note",
            class: "pim-stock-note"
          }, null, 8, ["disabled", "modelValue"]),
          v(m(H), {
            type: "submit",
            disabled: s.value || _.value === null
          }, {
            default: N(() => [
              w(d(c.value ? "Retry command" : b.value === "receive" ? "Receive stock" : "Record count"), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 32)) : I("", !0),
        T.value.length ? (i(), u("div", ge, [
          e[10] || (e[10] = o("div", { class: "small muted" }, "Holds in flight", -1)),
          (i(!0), u(A, null, B(T.value, (t) => (i(), u("div", {
            key: t.reservation_id,
            class: "row small"
          }, [
            v(m(j), {
              class: "kx-tag-sm",
              severity: "warn"
            }, {
              default: N(() => [
                w(d(t.qty), 1)
              ]),
              _: 2
            }, 1024),
            o("span", null, d(O(t.location_id)), 1),
            o("span", _e, "until " + d(m(ie)(t.expires_at)), 1),
            e[9] || (e[9] = o("span", { style: { flex: "1" } }, null, -1)),
            v(m(H), {
              type: "button",
              disabled: s.value,
              onClick: (a) => z(t),
              text: "",
              severity: "secondary",
              size: "small"
            }, {
              default: N(() => [...e[8] || (e[8] = [
                w("Release", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "onClick"])
          ]))), 128))
        ])) : I("", !0)
      ])
    ]));
  }
});
J(import.meta.url, ke, {
  type: "object",
  properties: {
    "catalog-id": {
      type: "string",
      default: "",
      description: "Catalog whose inventory is read or changed."
    },
    "product-id": {
      type: "string",
      default: "",
      description: "Product displayed by this view."
    },
    family: {
      type: "string",
      default: "",
      description: "Product family supplied by the PIM editor."
    }
  }
}, K);
//# sourceMappingURL=panel.js.map
