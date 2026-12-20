import { u as M, a as F, i as k, k as Q, A as G, v as J, s as K } from "./api-DM1Va4fF.js";
import { defineComponent as W, ref as d, computed as R, watch as q, onUnmounted as X, openBlock as u, createElementBlock as r, createElementVNode as l, createVNode as v, unref as c, toDisplayString as n, createCommentVNode as V, createBlock as Y, Fragment as A, renderList as j, normalizeClass as Z, withCtx as I, createTextVNode as x, withModifiers as ee } from "vue";
import H from "primevue/tag";
import te from "primevue/inputnumber";
import le from "primevue/selectbutton";
import ae from "primevue/inputtext";
import oe from "primevue/select";
import O from "primevue/button";
import { _ as ne } from "./EmptyState.vue_vue_type_script_setup_true_lang-g4VEanZH.js";
import { Icon as ie } from "@iconify/vue";
import { on as se } from "@wippy-fe/proxy";
import { l as ue } from "./latestRequest-CNHIcZBr.js";
function de(N) {
  const i = new Date(N);
  return Number.isNaN(i.getTime()) ? N : i.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
const re = { class: "pim-stock-surface" }, ce = { class: "pim-panel-head" }, me = { class: "muted small" }, ve = { class: "pim-panel-body pim-stack" }, pe = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, fe = {
  key: 2,
  class: "pim-grid"
}, be = ["title"], ye = { class: "pim-location-cell" }, ge = { class: "muted small mono" }, _e = { class: "num" }, he = { class: "num" }, ke = { key: 0 }, we = { class: "num" }, Ve = {
  key: 4,
  class: "pim-stack tight"
}, Ie = ["title"], xe = { class: "muted pim-one-line" }, Ne = /* @__PURE__ */ W({
  __name: "StockPanel",
  setup(N) {
    const i = M(), p = d([]), C = d([]), S = d([]), f = d(""), s = d(!1), y = d("receive"), g = d(""), _ = d(null), w = d(""), m = d(null), U = ue(), T = R(() => p.value.filter((a) => a.active || C.value.some((e) => e.location_id === a.location_id)).map((a) => {
      const e = C.value.find((t) => t.location_id === a.location_id);
      return { location: a, on_hand: e?.on_hand ?? 0, reserved: e?.reserved ?? 0, available: e?.available ?? 0 };
    })), L = R(() => T.value.reduce((a, e) => a + e.available, 0)), P = R(() => p.value.filter((a) => a.active));
    function B(a) {
      return p.value.find((e) => e.location_id === a)?.title || "Unknown location";
    }
    async function h() {
      const a = i.value.catalogId, e = i.value.productId;
      if (!a || !e) return;
      const t = U();
      f.value = "";
      try {
        const [o, b] = await Promise.all([k.locations(a), k.stock(a, [e])]);
        if (!t()) return;
        p.value = o, C.value = b.stock, S.value = b.held, !g.value && o.length && (g.value = (o.find((D) => D.active) ?? o[0]).location_id);
      } catch (o) {
        t() && (f.value = o instanceof Error ? o.message : "Could not load the stock.");
      }
    }
    async function $() {
      const a = i.value.catalogId, e = i.value.productId, t = Number(_.value);
      if (!a || !e || _.value === null || !g.value || !Number.isSafeInteger(t) || s.value) return;
      m.value ??= { catalog: a, product: e, mode: y.value, location: g.value, amount: t, note: w.value || void 0, key: Q() };
      const o = m.value;
      s.value = !0, f.value = "";
      try {
        o.mode === "receive" ? await k.receive(o.catalog, o.product, o.location, o.amount, o.key, o.note) : await k.adjust(o.catalog, o.product, o.location, o.amount, o.key, o.note), m.value = null, _.value = null, w.value = "", await h();
      } catch (b) {
        b instanceof G && ["unknown_location", "product_not_found", "plugin_disabled", "reserved_exceeds", "insufficient_stock", "idempotency_mismatch"].includes(String(b.details?.code)) && (m.value = null), f.value = b instanceof Error ? b.message : "Could not complete the command.";
      } finally {
        s.value = !1;
      }
    }
    async function z(a) {
      const e = i.value.catalogId;
      if (e) {
        s.value = !0;
        try {
          await k.release(e, a.reservation_id), await h();
        } catch (t) {
          f.value = t instanceof Error ? t.message : "The release was refused.";
        } finally {
          s.value = !1;
        }
      }
    }
    q(() => [i.value.catalogId, i.value.productId], () => {
      h();
    });
    let E = () => {
    };
    return q(() => i.value.catalogId, (a) => {
      E(), E = a ? se(`component.${a}`, () => {
        h();
      }) : () => {
      };
    }, { immediate: !0 }), F(h), X(() => {
      E(), U();
    }), (a, e) => (u(), r("div", re, [
      l("header", ce, [
        v(c(ie), {
          icon: "tabler:building-warehouse",
          "aria-hidden": "true"
        }),
        e[4] || (e[4] = l("h3", null, "Stock", -1)),
        l("span", me, n(L.value) + " available · " + n(p.value.length) + " " + n(p.value.length === 1 ? "location" : "locations"), 1)
      ]),
      l("div", ve, [
        f.value ? (u(), r("div", pe, n(f.value), 1)) : V("", !0),
        p.value.length === 0 ? (u(), Y(ne, {
          key: 1,
          icon: "tabler:map-pin",
          title: "No locations yet",
          hint: "A catalog administrator adds them from Locations on the catalog page."
        })) : (u(), r("table", fe, [
          e[8] || (e[8] = l("thead", null, [
            l("tr", null, [
              l("th", null, "Location"),
              l("th", { class: "num" }, "On hand"),
              l("th", { class: "num" }, "Held"),
              l("th", { class: "num" }, "Available")
            ])
          ], -1)),
          l("tbody", null, [
            (u(!0), r(A, null, j(T.value, (t) => (u(), r("tr", {
              key: t.location.location_id
            }, [
              l("td", {
                title: t.location.title
              }, [
                l("span", ye, [
                  l("span", null, n(t.location.title), 1),
                  l("span", ge, n(t.location.code), 1)
                ])
              ], 8, be),
              l("td", _e, n(t.on_hand), 1),
              l("td", {
                class: Z(["num", { muted: t.reserved === 0 }])
              }, n(t.reserved), 3),
              l("td", he, [
                v(c(H), {
                  class: "kx-tag-sm",
                  severity: t.available > 0 ? "success" : "warn"
                }, {
                  default: I(() => [
                    x(n(t.available), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ])
            ]))), 128))
          ]),
          T.value.length > 1 ? (u(), r("tfoot", ke, [
            l("tr", null, [
              e[5] || (e[5] = l("td", { class: "muted small" }, "Total available", -1)),
              e[6] || (e[6] = l("td", null, null, -1)),
              e[7] || (e[7] = l("td", null, null, -1)),
              l("td", we, n(L.value), 1)
            ])
          ])) : V("", !0)
        ])),
        P.value.length ? (u(), r("form", {
          key: 3,
          id: "stock-change",
          class: "pim-stock-command",
          onSubmit: ee($, ["prevent"])
        }, [
          v(c(le), {
            disabled: s.value || !!m.value,
            modelValue: y.value,
            "onUpdate:modelValue": e[0] || (e[0] = (t) => y.value = t),
            options: [{ label: "Receive", value: "receive" }, { label: "Count", value: "adjust" }],
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Change"
          }, null, 8, ["disabled", "modelValue"]),
          v(c(te), {
            disabled: s.value || !!m.value,
            modelValue: _.value,
            "onUpdate:modelValue": e[1] || (e[1] = (t) => _.value = t),
            min: y.value === "receive" ? 1 : 0,
            placeholder: y.value === "receive" ? "Units" : "On hand",
            "aria-label": "Quantity",
            required: "",
            class: "pim-stock-quantity",
            step: 1,
            "use-grouping": !1
          }, null, 8, ["disabled", "modelValue", "min", "placeholder"]),
          v(c(oe), {
            disabled: s.value || !!m.value,
            modelValue: g.value,
            "onUpdate:modelValue": e[2] || (e[2] = (t) => g.value = t),
            "aria-label": "Location",
            options: [...P.value.map((t) => ({ value: t.location_id, label: String(t.title) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["disabled", "modelValue", "options"]),
          v(c(ae), {
            disabled: s.value || !!m.value,
            modelValue: w.value,
            "onUpdate:modelValue": e[3] || (e[3] = (t) => w.value = t),
            type: "text",
            placeholder: "Note",
            "aria-label": "Note",
            class: "pim-stock-note"
          }, null, 8, ["disabled", "modelValue"]),
          v(c(O), {
            type: "submit",
            disabled: s.value || _.value === null
          }, {
            default: I(() => [
              x(n(m.value ? "Retry command" : y.value === "receive" ? "Receive stock" : "Record count"), 1)
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 32)) : V("", !0),
        S.value.length ? (u(), r("div", Ve, [
          e[11] || (e[11] = l("div", { class: "small muted" }, "Holds in flight", -1)),
          (u(!0), r(A, null, j(S.value, (t) => (u(), r("div", {
            key: t.reservation_id,
            class: "row small pim-hold"
          }, [
            v(c(H), {
              class: "kx-tag-sm",
              severity: "warn"
            }, {
              default: I(() => [
                x(n(t.qty), 1)
              ]),
              _: 2
            }, 1024),
            l("span", {
              class: "pim-one-line",
              title: B(t.location_id)
            }, n(B(t.location_id)), 9, Ie),
            l("span", xe, "until " + n(c(de)(t.expires_at)), 1),
            e[10] || (e[10] = l("span", { class: "pim-grow" }, null, -1)),
            v(c(O), {
              type: "button",
              disabled: s.value,
              onClick: (o) => z(t),
              text: "",
              severity: "secondary",
              size: "small"
            }, {
              default: I(() => [...e[9] || (e[9] = [
                x("Release", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "onClick"])
          ]))), 128))
        ])) : V("", !0)
      ])
    ]));
  }
}), Ce = J(import.meta.url, Ne, {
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
async function Oe() {
  return Ce;
}
export {
  Oe as webComponent
};
