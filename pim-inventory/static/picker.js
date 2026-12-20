import { u as N, b as S, a as V, i as C, v as E, s as O } from "./api-C1sby4lx.js";
import { defineComponent as U, ref as g, computed as s, watch as B, onUnmounted as D, openBlock as l, createElementBlock as c, toDisplayString as b, Fragment as J, renderList as R, createVNode as T, unref as k, createTextVNode as j, createBlock as A } from "vue";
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
    const n = N(), v = S(), r = g([]), i = g(""), f = q(), h = s(() => {
      const e = n.value.value;
      if (typeof e != "string" || e === "") return null;
      try {
        return JSON.parse(e);
      } catch {
        return null;
      }
    }), _ = s(() => n.value.cardinality === "list" || n.value.cardinality === "set"), m = s(() => n.value.readonly === !0), u = s(() => {
      const e = h.value, o = (a) => a && typeof a == "object" && "ref" in a ? a.ref[1] : null;
      if (Array.isArray(e)) return e.map(o).filter((a) => !!a);
      const t = o(e);
      return t ? [t] : [];
    });
    function y(e) {
      return { ref: [n.value.kind ?? "inventory.location", e] };
    }
    function w(e) {
      n.value.readonly || v("change", { value: e ? y(e) : void 0 });
    }
    function x(e, o) {
      if (n.value.readonly) return;
      const t = u.value.filter((a) => a !== e);
      o && t.push(e), v("change", { value: t.map(y) });
    }
    async function d() {
      const e = f(), o = n.value.catalogId;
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
    let p = () => {
    };
    return B(() => n.value.catalogId, (e, o) => {
      p(), p = e ? P(`component.${e}`, () => {
        d();
      }) : () => {
      }, o !== void 0 && d();
    }, { immediate: !0 }), V(d), D(() => {
      p(), f();
    }), (e, o) => i.value ? (l(), c("div", F, b(i.value), 1)) : _.value ? (l(), c("div", H, [
      (l(!0), c(J, null, R(r.value, (t) => (l(), c("label", {
        key: t.location_id,
        class: "row"
      }, [
        T(k(L), {
          "model-value": u.value.includes(t.location_id),
          disabled: m.value,
          "onUpdate:modelValue": (a) => x(t.location_id, a),
          binary: ""
        }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"]),
        j(" " + b(t.title), 1)
      ]))), 128))
    ])) : (l(), A(k(I), {
      key: 2,
      "model-value": u.value[0] ?? "",
      disabled: m.value,
      "onUpdate:modelValue": o[0] || (o[0] = (t) => w(t)),
      options: [{ value: "", label: "No location" }, ...r.value.map((t) => ({ value: t.location_id, label: String(t.title) + (t.active ? "" : " (inactive)") }))],
      "option-label": "label",
      "option-value": "value",
      appendTo: "self"
    }, null, 8, ["model-value", "disabled", "options"]));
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
