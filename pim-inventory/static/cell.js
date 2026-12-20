import { i as y, u as f, v as k, s as _ } from "./api-C2CX0yjU.js";
import { shallowRef as u, watch as w, onUnmounted as b, defineComponent as S, computed as h, openBlock as d, createElementBlock as p, normalizeClass as C, toDisplayString as I } from "vue";
const v = /* @__PURE__ */ new Map(), m = 48;
async function P(l, e) {
  const s = { stock: [], held: [] };
  for (let t = 0; t < e.length; t += m) {
    const o = await y.stock(l, e.slice(t, t + m));
    s.stock.push(...o.stock), s.held.push(...o.held);
  }
  return s;
}
function B(l) {
  const e = u(null);
  let s = () => {
  };
  return w(() => JSON.stringify(l()), () => {
    s();
    const { catalog: t, ids: o, revision: n } = l();
    if (!t || !o.length) {
      e.value = null;
      return;
    }
    const r = JSON.stringify([t, o, n]);
    let a = v.get(r);
    if (!a) {
      a = { data: u(null), error: u(""), readers: 0 }, v.set(r, a);
      const g = a;
      P(t, o).then(
        (i) => {
          g.data.value = i;
        },
        (i) => {
          g.error.value = i instanceof Error ? i.message : "Could not load stock.";
        }
      );
    }
    a.readers++, e.value = a;
    const c = a;
    s = () => {
      --c.readers === 0 && v.delete(r);
    };
  }, { immediate: !0 }), b(() => s()), e;
}
const x = ["title"], z = {
  key: 1,
  class: "cell muted"
}, A = /* @__PURE__ */ S({
  __name: "AvailableCell",
  setup(l) {
    const e = f(), s = B(() => ({ catalog: e.value.catalogId ?? "", ids: e.value.productIds ?? [], revision: e.value.revision ?? 0 })), t = h(() => s.value?.error.value), o = h(() => {
      const n = s.value?.data.value?.stock, r = new Set(e.value.groupIds?.length ? e.value.groupIds : [e.value.productId]);
      return n ? n.filter((a) => r.has(a.product_id)).reduce((a, c) => a + c.available, 0) : null;
    });
    return (n, r) => t.value ? (d(), p("span", {
      key: 0,
      class: "cell muted",
      role: "alert",
      title: t.value
    }, "Stock unavailable", 8, x)) : o.value === null ? (d(), p("span", z, "…")) : (d(), p("span", {
      key: 2,
      class: C(["cell", { zero: o.value === 0 }])
    }, I(o.value), 3));
  }
});
k(import.meta.url, A, {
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
    "product-ids": {
      type: "array",
      default: [],
      description: "Product IDs on the visible grid page or action selection."
    },
    "group-ids": {
      type: "array",
      default: [],
      description: "Sellable variants whose available units are summed for a model row."
    },
    revision: {
      type: "number",
      default: 0,
      description: "Page revision that invalidates the shared stock read."
    }
  }
}, _);
//# sourceMappingURL=cell.js.map
