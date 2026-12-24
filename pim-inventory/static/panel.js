import { u as Q, a as G, i as k, k as J, A as K, v as W, s as X } from "./api-Bnhu-VtL.js";
import { defineComponent as Y, ref as d, computed as I, watch as A, onUnmounted as Z, openBlock as s, createElementBlock as r, createElementVNode as l, createVNode as v, unref as c, toDisplayString as n, createCommentVNode as w, createBlock as j, Fragment as H, renderList as O, normalizeClass as ee, withCtx as x, createTextVNode as N, withModifiers as te } from "vue";
import $ from "primevue/tag";
import le from "primevue/inputnumber";
import ae from "primevue/selectbutton";
import oe from "primevue/inputtext";
import ne from "primevue/select";
import z from "primevue/button";
import { _ as ie } from "./EmptyState.vue_vue_type_script_setup_true_lang-B8_XrLEw.js";
import { Icon as se } from "@iconify/vue";
import { on as ue } from "@wippy-fe/proxy";
import { l as de } from "./latestRequest-CNHIcZBr.js";
function re(S) {
  const i = new Date(S);
  return Number.isNaN(i.getTime()) ? S : i.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
const ce = { class: "pim-stock-surface" }, me = { class: "pim-panel-head" }, ve = { class: "muted small" }, pe = { class: "pim-panel-body pim-stack" }, fe = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ye = {
  key: 2,
  class: "pim-grid pim-stock-grid"
}, be = ["title"], ge = { class: "pim-location-cell" }, _e = { class: "muted small mono" }, he = { class: "num" }, ke = { class: "num" }, we = { key: 0 }, Ve = { class: "num" }, Ie = {
  key: 4,
  class: "pim-stack tight"
}, xe = ["title"], Ne = { class: "muted pim-one-line" }, Se = /* @__PURE__ */ Y({
  __name: "StockPanel",
  setup(S) {
    const i = Q(), p = d([]), C = d([]), T = d([]), f = d(""), u = d(!1), b = d("receive"), g = d(""), _ = d(null), V = d(""), m = d(null), U = de(), E = I(() => p.value.filter((a) => a.active || C.value.some((e) => e.location_id === a.location_id)).map((a) => {
      const e = C.value.find((t) => t.location_id === a.location_id);
      return { location: a, on_hand: e?.on_hand ?? 0, reserved: e?.reserved ?? 0, available: e?.available ?? 0 };
    })), L = I(() => E.value.reduce((a, e) => a + e.available, 0)), P = I(() => i.value.readonly === !0), B = I(() => p.value.filter((a) => a.active));
    function q(a) {
      return p.value.find((e) => e.location_id === a)?.title || "Unknown location";
    }
    async function h() {
      const a = i.value.catalogId, e = i.value.productId;
      if (!a || !e) return;
      const t = U();
      f.value = "";
      try {
        const [o, y] = await Promise.all([k.locations(a), k.stock(a, [e])]);
        if (!t()) return;
        p.value = o, C.value = y.stock, T.value = y.held, !g.value && o.length && (g.value = (o.find((F) => F.active) ?? o[0]).location_id);
      } catch (o) {
        t() && (f.value = o instanceof Error ? o.message : "Could not load the stock.");
      }
    }
    async function D() {
      const a = i.value.catalogId, e = i.value.productId, t = Number(_.value);
      if (!a || !e || _.value === null || !g.value || !Number.isSafeInteger(t) || u.value) return;
      m.value ??= { catalog: a, product: e, mode: b.value, location: g.value, amount: t, note: V.value || void 0, key: J() };
      const o = m.value;
      u.value = !0, f.value = "";
      try {
        o.mode === "receive" ? await k.receive(o.catalog, o.product, o.location, o.amount, o.key, o.note) : await k.adjust(o.catalog, o.product, o.location, o.amount, o.key, o.note), m.value = null, _.value = null, V.value = "", await h();
      } catch (y) {
        y instanceof K && ["unknown_location", "product_not_found", "plugin_disabled", "reserved_exceeds", "insufficient_stock", "idempotency_mismatch"].includes(String(y.details?.code)) && (m.value = null), f.value = y instanceof Error ? y.message : "Could not complete the command.";
      } finally {
        u.value = !1;
      }
    }
    async function M(a) {
      const e = i.value.catalogId;
      if (e) {
        u.value = !0;
        try {
          await k.release(e, a.reservation_id), await h();
        } catch (t) {
          f.value = t instanceof Error ? t.message : "The release was refused.";
        } finally {
          u.value = !1;
        }
      }
    }
    A(() => [i.value.catalogId, i.value.productId], () => {
      h();
    });
    let R = () => {
    };
    return A(() => i.value.catalogId, (a) => {
      R(), R = a ? ue(`component.${a}`, () => {
        h();
      }) : () => {
      };
    }, { immediate: !0 }), G(h), Z(() => {
      R(), U();
    }), (a, e) => (s(), r("div", ce, [
      l("header", me, [
        v(c(se), {
          icon: "tabler:building-warehouse",
          "aria-hidden": "true"
        }),
        e[4] || (e[4] = l("h3", null, "Stock", -1)),
        l("span", ve, n(L.value) + " available · " + n(p.value.length) + " " + n(p.value.length === 1 ? "location" : "locations"), 1)
      ]),
      l("div", pe, [
        f.value ? (s(), r("div", fe, n(f.value), 1)) : w("", !0),
        p.value.length === 0 ? (s(), j(ie, {
          key: 1,
          icon: "tabler:map-pin",
          title: "No locations yet",
          hint: "A catalog administrator adds them from Locations on the catalog page."
        })) : (s(), r("table", ye, [
          e[8] || (e[8] = l("thead", null, [
            l("tr", null, [
              l("th", null, "Location"),
              l("th", { class: "num" }, "On hand"),
              l("th", { class: "num" }, "Held"),
              l("th", { class: "num" }, "Available")
            ])
          ], -1)),
          l("tbody", null, [
            (s(!0), r(H, null, O(E.value, (t) => (s(), r("tr", {
              key: t.location.location_id
            }, [
              l("td", {
                title: t.location.title
              }, [
                l("span", ge, [
                  l("span", null, n(t.location.title), 1),
                  l("span", _e, n(t.location.code), 1)
                ])
              ], 8, be),
              l("td", he, n(t.on_hand), 1),
              l("td", {
                class: ee(["num", { muted: t.reserved === 0 }])
              }, n(t.reserved), 3),
              l("td", ke, [
                v(c($), {
                  class: "kx-tag-sm",
                  severity: t.available > 0 ? "success" : "warn"
                }, {
                  default: x(() => [
                    N(n(t.available), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ])
            ]))), 128))
          ]),
          E.value.length > 1 ? (s(), r("tfoot", we, [
            l("tr", null, [
              e[5] || (e[5] = l("td", { class: "muted small" }, "Total available", -1)),
              e[6] || (e[6] = l("td", null, null, -1)),
              e[7] || (e[7] = l("td", null, null, -1)),
              l("td", Ve, n(L.value), 1)
            ])
          ])) : w("", !0)
        ])),
        !P.value && B.value.length ? (s(), r("form", {
          key: 3,
          id: "stock-change",
          class: "pim-stock-command",
          onSubmit: te(D, ["prevent"])
        }, [
          v(c(ae), {
            disabled: u.value || !!m.value,
            modelValue: b.value,
            "onUpdate:modelValue": e[0] || (e[0] = (t) => b.value = t),
            options: [{ label: "Receive", value: "receive" }, { label: "Count", value: "adjust" }],
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Change"
          }, null, 8, ["disabled", "modelValue"]),
          v(c(le), {
            disabled: u.value || !!m.value,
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
          v(c(ne), {
            disabled: u.value || !!m.value,
            modelValue: g.value,
            "onUpdate:modelValue": e[2] || (e[2] = (t) => g.value = t),
            "aria-label": "Location",
            options: [...B.value.map((t) => ({ value: t.location_id, label: String(t.title) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["disabled", "modelValue", "options"]),
          v(c(oe), {
            disabled: u.value || !!m.value,
            modelValue: V.value,
            "onUpdate:modelValue": e[3] || (e[3] = (t) => V.value = t),
            type: "text",
            placeholder: "Note",
            "aria-label": "Note",
            class: "pim-stock-note"
          }, null, 8, ["disabled", "modelValue"]),
          v(c(z), {
            type: "submit",
            disabled: u.value || _.value === null
          }, {
            default: x(() => [
              N(n(m.value ? "Retry command" : b.value === "receive" ? "Receive stock" : "Record count"), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 32)) : w("", !0),
        T.value.length ? (s(), r("div", Ie, [
          e[11] || (e[11] = l("div", { class: "small muted" }, "Holds in flight", -1)),
          (s(!0), r(H, null, O(T.value, (t) => (s(), r("div", {
            key: t.reservation_id,
            class: "row small pim-hold"
          }, [
            v(c($), {
              class: "kx-tag-sm",
              severity: "warn"
            }, {
              default: x(() => [
                N(n(t.qty), 1)
              ]),
              _: 2
            }, 1024),
            l("span", {
              class: "pim-one-line",
              title: q(t.location_id)
            }, n(q(t.location_id)), 9, xe),
            l("span", Ne, "until " + n(c(re)(t.expires_at)), 1),
            e[10] || (e[10] = l("span", { class: "pim-grow" }, null, -1)),
            P.value ? w("", !0) : (s(), j(c(z), {
              key: 0,
              type: "button",
              disabled: u.value,
              onClick: (o) => M(t),
              text: "",
              severity: "secondary",
              size: "small"
            }, {
              default: x(() => [...e[9] || (e[9] = [
                N("Release", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "onClick"]))
          ]))), 128))
        ])) : w("", !0)
      ])
    ]));
  }
}), Ce = W(import.meta.url, Se, {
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
    },
    readonly: {
      type: "boolean",
      default: !1,
      description: "Shows stock without the commands that change it."
    }
  }
}, X);
async function $e() {
  return Ce;
}
export {
  $e as webComponent
};
