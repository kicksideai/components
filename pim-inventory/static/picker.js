import { u as S, b as V, a as C, i as E, v as O, s as U } from "./api-CMohaIF2.js";
import { defineComponent as B, ref as g, computed as n, watch as D, onUnmounted as J, openBlock as r, createElementBlock as u, toDisplayString as h, Fragment as L, renderList as R, createVNode as T, unref as k, createTextVNode as j, createBlock as A } from "vue";
import I from "primevue/select";
import P from "primevue/checkbox";
import { on as q } from "@wippy-fe/proxy";
import { l as F } from "./latestRequest-CNHIcZBr.js";
const H = {
  key: 0,
  class: "kx-err"
}, $ = ["aria-label"], z = /* @__PURE__ */ B({
  __name: "LocationPicker",
  setup(K) {
    const o = S(), f = V(), i = g([]), s = g(""), m = F(), _ = n(() => {
      const e = o.value.value;
      if (typeof e != "string" || e === "") return null;
      try {
        return JSON.parse(e);
      } catch {
        return null;
      }
    }), w = n(() => o.value.cardinality === "list" || o.value.cardinality === "set"), y = n(() => o.value.label || "Location"), d = n(() => o.value.readonly === !0), c = n(() => {
      const e = _.value, a = (l) => l && typeof l == "object" && "ref" in l ? l.ref[1] : null;
      if (Array.isArray(e)) return e.map(a).filter((l) => !!l);
      const t = a(e);
      return t ? [t] : [];
    });
    function b(e) {
      return { ref: [o.value.kind ?? "inventory.location", e] };
    }
    function x(e) {
      o.value.readonly || f("change", { value: e ? b(e) : void 0 });
    }
    function N(e, a) {
      if (o.value.readonly) return;
      const t = c.value.filter((l) => l !== e);
      a && t.push(e), f("change", { value: t.map(b) });
    }
    async function p() {
      const e = m(), a = o.value.catalogId;
      if (!a) {
        i.value = [];
        return;
      }
      s.value = "";
      try {
        const t = await E.locations(a);
        e() && (i.value = t);
      } catch (t) {
        e() && (s.value = t instanceof Error ? t.message : "Could not load locations.");
      }
    }
    let v = () => {
    };
    return D(() => o.value.catalogId, (e, a) => {
      v(), v = e ? q(`component.${e}`, () => {
        p();
      }) : () => {
      }, a !== void 0 && p();
    }, { immediate: !0 }), C(p), J(() => {
      v(), m();
    }), (e, a) => s.value ? (r(), u("div", H, h(s.value), 1)) : w.value ? (r(), u("div", {
      key: 1,
      role: "group",
      "aria-label": y.value,
      class: "row",
      style: { "flex-wrap": "wrap", gap: "6px" }
    }, [
      (r(!0), u(L, null, R(i.value, (t) => (r(), u("label", {
        key: t.location_id,
        class: "row"
      }, [
        T(k(P), {
          "model-value": c.value.includes(t.location_id),
          disabled: d.value,
          "onUpdate:modelValue": (l) => N(t.location_id, l),
          binary: ""
        }, null, 8, ["model-value", "disabled", "onUpdate:modelValue"]),
        j(" " + h(t.title), 1)
      ]))), 128))
    ], 8, $)) : (r(), A(k(I), {
      key: 2,
      class: "pim-picker",
      "aria-label": y.value,
      "model-value": c.value[0] ?? null,
      placeholder: "No location",
      "show-clear": !d.value && c.value.length > 0,
      disabled: d.value,
      "onUpdate:modelValue": a[0] || (a[0] = (t) => x(t)),
      options: i.value.map((t) => ({ value: t.location_id, label: String(t.title) + (t.active ? "" : " (inactive)") })),
      "option-label": "label",
      "option-value": "value",
      appendTo: "self"
    }, null, 8, ["aria-label", "model-value", "show-clear", "disabled", "options"]));
  }
}), G = O(import.meta.url, z, {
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
    },
    label: {
      type: "string",
      default: "",
      description: "Name of the edited field, for the control's accessible name."
    }
  }
}, U);
async function ee() {
  return G;
}
export {
  ee as webComponent
};
