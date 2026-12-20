import { u as h, a as x, i as w, v as b, s as C } from "./api-C2CX0yjU.js";
import { defineComponent as V, ref as p, computed as B, watch as D, onUnmounted as E, openBlock as o, createElementBlock as m, toDisplayString as v, createTextVNode as f, createElementVNode as I, createBlock as y, unref as g, withCtx as _, createCommentVNode as N } from "vue";
import k from "primevue/tag";
import { on as T } from "@wippy-fe/proxy";
import { r as L } from "./requests-DURZVYr8.js";
const R = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, j = { key: 1 }, q = { class: "muted small mono" }, G = {
  key: 3,
  class: "muted"
}, H = /* @__PURE__ */ V({
  __name: "LocationDetail",
  setup(P) {
    const i = h(), l = p([]), c = p(!1), n = p(""), a = L(), s = B(() => l.value.find((e) => e.location_id === i.value.target));
    async function u() {
      const e = a.begin(), t = i.value.catalogId;
      if (!t) {
        l.value = [];
        return;
      }
      n.value = "", c.value = !1;
      try {
        const r = await w.locations(t);
        a.current(e) && (l.value = r);
      } catch (r) {
        a.current(e) && (n.value = r instanceof Error ? r.message : "Could not load locations.");
      } finally {
        a.current(e) && (c.value = !0);
      }
    }
    let d = () => {
    };
    return D(() => i.value.catalogId, (e, t) => {
      d(), d = e ? T(`component.${e}`, () => {
        u();
      }) : () => {
      }, t !== void 0 && u();
    }, { immediate: !0 }), x(u), E(() => {
      d(), a.begin();
    }), (e, t) => n.value ? (o(), m("span", R, v(n.value), 1)) : s.value ? (o(), m("span", j, [
      f(v(s.value.title) + " ", 1),
      I("span", q, v(s.value.code), 1),
      s.value.active ? N("", !0) : (o(), y(g(k), {
        key: 0,
        class: "kx-tag-sm",
        style: { "margin-left": "6px" },
        severity: "warn"
      }, {
        default: _(() => [...t[0] || (t[0] = [
          f("inactive", -1)
        ])]),
        _: 1
      }))
    ])) : c.value ? (o(), y(g(k), {
      key: 2,
      class: "kx-tag-sm",
      severity: "danger"
    }, {
      default: _(() => [...t[1] || (t[1] = [
        f("unavailable", -1)
      ])]),
      _: 1
    })) : (o(), m("span", G, "…"));
  }
});
b(import.meta.url, H, {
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
//# sourceMappingURL=detail.js.map
