import { u as x, a as h, i as w, v as b, s as C } from "./api-Bnhu-VtL.js";
import { defineComponent as E, ref as d, computed as V, watch as B, onUnmounted as D, openBlock as o, createElementBlock as p, toDisplayString as m, createTextVNode as v, createElementVNode as I, createBlock as y, unref as g, withCtx as _, createCommentVNode as N } from "vue";
import k from "primevue/tag";
import { on as R } from "@wippy-fe/proxy";
import { l as T } from "./latestRequest-CNHIcZBr.js";
const L = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, j = { key: 1 }, q = { class: "muted small mono" }, H = {
  key: 3,
  class: "muted"
}, P = /* @__PURE__ */ E({
  __name: "LocationDetail",
  setup(U) {
    const i = x(), l = d([]), r = d(!1), a = d(""), f = T(), n = V(() => l.value.find((e) => e.location_id === i.value.target));
    async function c() {
      const e = f(), t = i.value.catalogId;
      if (!t) {
        l.value = [];
        return;
      }
      a.value = "", r.value = !1;
      try {
        const s = await w.locations(t);
        e() && (l.value = s);
      } catch (s) {
        e() && (a.value = s instanceof Error ? s.message : "Could not load locations.");
      } finally {
        e() && (r.value = !0);
      }
    }
    let u = () => {
    };
    return B(() => i.value.catalogId, (e, t) => {
      u(), u = e ? R(`component.${e}`, () => {
        c();
      }) : () => {
      }, t !== void 0 && c();
    }, { immediate: !0 }), h(c), D(() => {
      u(), f();
    }), (e, t) => a.value ? (o(), p("span", L, m(a.value), 1)) : n.value ? (o(), p("span", j, [
      v(m(n.value.title) + " ", 1),
      I("span", q, m(n.value.code), 1),
      n.value.active ? N("", !0) : (o(), y(g(k), {
        key: 0,
        class: "kx-tag-sm",
        style: { "margin-left": "6px" },
        severity: "warn"
      }, {
        default: _(() => [...t[0] || (t[0] = [
          v("inactive", -1)
        ])]),
        _: 1
      }))
    ])) : r.value ? (o(), y(g(k), {
      key: 2,
      class: "kx-tag-sm",
      severity: "danger"
    }, {
      default: _(() => [...t[1] || (t[1] = [
        v("unavailable", -1)
      ])]),
      _: 1
    })) : (o(), p("span", H, "…"));
  }
}), S = b(import.meta.url, P, {
  type: "object",
  properties: {
    "catalog-id": {
      type: "string",
      default: "",
      description: "Catalog whose inventory is read or changed."
    },
    kind: {
      type: "string",
      default: "inventory.location",
      description: "Registered link kind."
    },
    target: {
      type: "string",
      default: "",
      description: "Location ID whose label and status are displayed."
    }
  }
}, C);
async function J() {
  return S;
}
export {
  J as webComponent
};
