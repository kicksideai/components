import { u as N, b as S, a as V, i as C, v as O, s as U } from "./api-C2CX0yjU.js";
import { defineComponent as B, ref as g, computed as c, watch as D, onUnmounted as E, openBlock as r, createElementBlock as u, toDisplayString as b, Fragment as J, renderList as T, createVNode as j, unref as k, createTextVNode as A, createBlock as I } from "vue";
import L from "primevue/select";
import P from "primevue/checkbox";
import { on as R } from "@wippy-fe/proxy";
import { r as q } from "./requests-DURZVYr8.js";
const F = {
  key: 0,
  class: "kx-err"
}, G = {
  key: 1,
  class: "row",
  style: { "flex-wrap": "wrap", gap: "6px" }
}, H = /* @__PURE__ */ B({
  __name: "LocationPicker",
  setup($) {
    const n = N(), f = S(), l = g([]), i = g(""), s = q(), h = c(() => {
      const e = n.value.value;
      if (typeof e != "string" || e === "") return null;
      try {
        return JSON.parse(e);
      } catch {
        return null;
      }
    }), _ = c(() => n.value.cardinality === "list" || n.value.cardinality === "set"), y = c(() => n.value.readonly === !0), d = c(() => {
      const e = h.value, o = (a) => a && typeof a == "object" && "ref" in a ? a.ref[1] : null;
      if (Array.isArray(e)) return e.map(o).filter((a) => !!a);
      const t = o(e);
      return t ? [t] : [];
    });
    function m(e) {
      return { ref: [n.value.kind ?? "inventory.location", e] };
    }
    function w(e) {
      n.value.readonly || f("change", { value: e ? m(e) : void 0 });
    }
    function x(e, o) {
      if (n.value.readonly) return;
      const t = d.value.filter((a) => a !== e);
      o && t.push(e), f("change", { value: t.map(m) });
    }
    async function p() {
      const e = s.begin(), o = n.value.catalogId;
      if (!o) {
        l.value = [];
        return;
      }
      i.value = "";
      try {
        const t = await C.locations(o);
        s.current(e) && (l.value = t);
      } catch (t) {
        s.current(e) && (i.value = t instanceof Error ? t.message : "Could not load locations.");
      }
    }
    let v = () => {
    };
    return D(() => n.value.catalogId, (e, o) => {
      v(), v = e ? R(`component.${e}`, () => {
        p();
      }) : () => {
      }, o !== void 0 && p();
    }, { immediate: !0 }), V(p), E(() => {
      v(), s.begin();
    }), (e, o) => i.value ? (r(), u("div", F, b(i.value), 1)) : _.value ? (r(), u("div", G, [
      (r(!0), u(J, null, T(l.value, (t) => (r(), u("label", {
        key: t.location_id,
        class: "row"
      }, [
        j(k(P), {
          "model-value": d.value.includes(t.location_id),
          disabled: y.value,
          "onUpdate:modelValue": (a) => x(t.location_id, a),
          binary: ""
        }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"]),
        A(" " + b(t.title), 1)
      ]))), 128))
    ])) : (r(), I(k(L), {
      key: 2,
      "model-value": d.value[0] ?? "",
      disabled: y.value,
      "onUpdate:modelValue": o[0] || (o[0] = (t) => w(t)),
      options: [{ value: "", label: "No location" }, ...l.value.map((t) => ({ value: t.location_id, label: String(t.title) + (t.active ? "" : " (inactive)") }))],
      "option-label": "label",
      "option-value": "value",
      appendTo: "self"
    }, null, 8, ["model-value", "disabled", "options"]));
  }
});
O(import.meta.url, H, {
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
}, U);
//# sourceMappingURL=picker.js.map
