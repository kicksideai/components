import { i as y, u as f, v as k, s as _ } from "./api-MD0Cu2p-.js";
import { shallowRef as u, watch as w, onUnmounted as b, defineComponent as C, computed as h, openBlock as d, createElementBlock as p, normalizeClass as S, toDisplayString as I } from "vue";
const v = /* @__PURE__ */ new Map(), m = 48;
async function P(l, e) {
  const o = { stock: [], held: [] };
  for (let t = 0; t < e.length; t += m) {
    const s = await y.stock(l, e.slice(t, t + m));
    o.stock.push(...s.stock), o.held.push(...s.held);
  }
  return o;
}
function x(l) {
  const e = u(null);
  let o = () => {
  };
  return w(() => JSON.stringify(l()), () => {
    o();
    const { catalog: t, ids: s, revision: n } = l();
    if (!t || !s.length) {
      e.value = null;
      return;
    }
    const r = JSON.stringify([t, s, n]);
    let a = v.get(r);
    if (!a) {
      a = { data: u(null), error: u(""), readers: 0 }, v.set(r, a);
      const g = a;
      P(t, s).then(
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
    o = () => {
      --c.readers === 0 && v.delete(r);
    };
  }, { immediate: !0 }), b(() => o()), e;
}
const B = ["title"], E = {
  key: 1,
  class: "cell muted"
}, z = /* @__PURE__ */ C({
  __name: "AvailableCell",
  setup(l) {
    const e = f(), o = x(() => ({ catalog: e.value.catalogId ?? "", ids: e.value.productIds ?? [], revision: e.value.revision ?? 0 })), t = h(() => o.value?.error.value), s = h(() => {
      const n = o.value?.data.value?.stock, r = new Set(e.value.groupIds?.length ? e.value.groupIds : [e.value.productId]);
      return n ? n.filter((a) => r.has(a.product_id)).reduce((a, c) => a + c.available, 0) : null;
    });
    return (n, r) => t.value ? (d(), p("span", {
      key: 0,
      class: "cell muted",
      role: "alert",
      title: t.value
    }, "Stock unavailable", 8, B)) : s.value === null ? (d(), p("span", E, "…")) : (d(), p("span", {
      key: 2,
      class: S(["cell", { zero: s.value === 0 }])
    }, I(s.value), 3));
  }
}), A = k(import.meta.url, z, {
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
async function N() {
  return A;
}
export {
  N as webComponent
};
