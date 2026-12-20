import { u as N, b as S, a as V, i as C, v as E, s as O } from "./api-DHd09S7T.js";
import { defineComponent as U, ref as g, computed as c, watch as B, onUnmounted as D, openBlock as l, createElementBlock as u, toDisplayString as b, Fragment as J, renderList as R, createVNode as T, unref as h, createTextVNode as j, createBlock as A } from "vue";
import I from "primevue/select";
import L from "primevue/checkbox";
import { on as P } from "@wippy-fe/proxy";
import { l as q } from "./latestRequest-CNHIcZBr.js";
const F = {
  key: 0,
  class: "kx-err"
}, H = {
  key: 1,
  class: "row",
  style: { "flex-wrap": "wrap", gap: "6px" }
}, $ = /* @__PURE__ */ U({
  __name: "LocationPicker",
  setup(G) {
    const n = N(), f = S(), r = g([]), i = g(""), m = q(), k = c(() => {
      const e = n.value.value;
      if (typeof e != "string" || e === "") return null;
      try {
        return JSON.parse(e);
      } catch {
        return null;
      }
    }), _ = c(() => n.value.cardinality === "list" || n.value.cardinality === "set"), d = c(() => n.value.readonly === !0), s = c(() => {
      const e = k.value, o = (a) => a && typeof a == "object" && "ref" in a ? a.ref[1] : null;
      if (Array.isArray(e)) return e.map(o).filter((a) => !!a);
      const t = o(e);
      return t ? [t] : [];
    });
    function y(e) {
      return { ref: [n.value.kind ?? "inventory.location", e] };
    }
    function w(e) {
      n.value.readonly || f("change", { value: e ? y(e) : void 0 });
    }
    function x(e, o) {
      if (n.value.readonly) return;
      const t = s.value.filter((a) => a !== e);
      o && t.push(e), f("change", { value: t.map(y) });
    }
    async function p() {
      const e = m(), o = n.value.catalogId;
      if (!o) {
        r.value = [];
        return;
      }
      i.value = "";
      try {
        const t = await C.locations(o);
        e() && (r.value = t);
      } catch (t) {
        e() && (i.value = t instanceof Error ? t.message : "Could not load locations.");
      }
    }
    let v = () => {
    };
    return B(() => n.value.catalogId, (e, o) => {
      v(), v = e ? P(`component.${e}`, () => {
        p();
      }) : () => {
      }, o !== void 0 && p();
    }, { immediate: !0 }), V(p), D(() => {
      v(), m();
    }), (e, o) => i.value ? (l(), u("div", F, b(i.value), 1)) : _.value ? (l(), u("div", H, [
      (l(!0), u(J, null, R(r.value, (t) => (l(), u("label", {
        key: t.location_id,
        class: "row"
      }, [
        T(h(L), {
          "model-value": s.value.includes(t.location_id),
          disabled: d.value,
          "onUpdate:modelValue": (a) => x(t.location_id, a),
          binary: ""
        }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"]),
        j(" " + b(t.title), 1)
      ]))), 128))
    ])) : (l(), A(h(I), {
      key: 2,
      class: "pim-picker",
      "model-value": s.value[0] ?? null,
      placeholder: "No location",
      "show-clear": !d.value && s.value.length > 0,
      disabled: d.value,
      "onUpdate:modelValue": o[0] || (o[0] = (t) => w(t)),
      options: r.value.map((t) => ({ value: t.location_id, label: String(t.title) + (t.active ? "" : " (inactive)") })),
      "option-label": "label",
      "option-value": "value",
      appendTo: "self"
    }, null, 8, ["model-value", "show-clear", "disabled", "options"]));
  }
}), z = E(import.meta.url, $, {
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
    value: {
      type: "string",
      default: "null",
      description: "JSON reference or reference array."
    },
    readonly: {
      type: "boolean",
      default: !1,
      description: "Disables changes to the selected locations."
    },
    cardinality: {
      type: "string",
      default: "one",
      description: "Declared one, list or set cardinality."
    },
    context: {
      type: "string",
      default: "{}",
      description: "JSON value context of the edited attribute."
    }
  }
}, O);
async function Z() {
  return z;
}
export {
  Z as webComponent
};
