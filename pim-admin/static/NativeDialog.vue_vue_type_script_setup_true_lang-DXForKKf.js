import { defineComponent as _, useId as B, openBlock as f, createElementBlock as C, unref as u, normalizeClass as M, createElementVNode as l, createTextVNode as R, toDisplayString as h, createCommentVNode as U, renderSlot as g, useModel as O, createBlock as E, withCtx as m, createVNode as $, mergeModels as P, ref as T, watch as j, onMounted as L, onBeforeUnmount as V, nextTick as D } from "vue";
import q from "primevue/accordion";
import H from "primevue/accordioncontent";
import J from "primevue/accordionheader";
import z from "primevue/accordionpanel";
import F from "primevue/message";
import { api as w, loadByTagName as G } from "@wippy-fe/proxy";
function me() {
  let e = 0;
  return { begin: () => ++e, current: (t) => t === e };
}
const K = ["aria-labelledby"], W = { class: "kx-railhead" }, Y = ["id"], Q = { key: 0 }, X = { class: "kx-railhead-acts" }, Z = { class: "kx-rail-body" }, ge = /* @__PURE__ */ _({
  __name: "ListRail",
  props: {
    title: {},
    count: {},
    settings: { type: Boolean }
  },
  setup(e) {
    const t = B();
    return (n, o) => (f(), C("aside", {
      class: M(["kx-rail", { "kx-settings-list-rail": e.settings }]),
      "aria-labelledby": u(t)
    }, [
      l("div", W, [
        l("span", {
          id: u(t),
          class: "kx-railhead-title"
        }, [
          R(h(e.title), 1),
          e.count !== void 0 ? (f(), C("b", Q, h(e.count), 1)) : U("", !0)
        ], 8, Y),
        l("div", X, [
          g(n.$slots, "actions")
        ])
      ]),
      g(n.$slots, "toolbar"),
      l("div", Z, [
        g(n.$slots, "default")
      ])
    ], 10, K));
  }
}), ee = /* @__PURE__ */ _({
  __name: "Disclosure",
  props: /* @__PURE__ */ P({
    label: {}
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(e) {
    const t = O(e, "open");
    return (n, o) => (f(), E(u(q), {
      class: "kx-disclosure",
      value: t.value ? "content" : void 0,
      "onUpdate:value": o[0] || (o[0] = (s) => t.value = s === "content")
    }, {
      default: m(() => [
        $(u(z), {
          class: "kx-disclosure-panel",
          value: "content"
        }, {
          default: m(() => [
            $(u(J), { class: "kx-disclosure-toggle" }, {
              default: m(() => [
                R(h(e.label), 1)
              ]),
              _: 1
            }),
            $(u(H), { pt: {
              transition: { name: "kx-disclosure-motion" },
              contentWrapper: { class: "kx-disclosure-content" }
            } }, {
              default: m(() => [
                g(n.$slots, "default")
              ]),
              _: 3
            })
          ]),
          _: 3
        })
      ]),
      _: 3
    }, 8, ["value"]));
  }
}), te = { class: "row wrap pim-error-content" }, fe = /* @__PURE__ */ _({
  __name: "AdminError",
  props: {
    error: {}
  },
  setup(e) {
    return (t, n) => (f(), E(u(F), {
      severity: "error",
      role: "alert"
    }, {
      default: m(() => [
        l("div", te, [
          l("div", null, [
            l("div", null, h(e.error.message), 1),
            e.error.code ? (f(), E(ee, {
              key: 0,
              class: "small pim-error-code pim-ia-disclosure",
              label: "Technical details"
            }, {
              default: m(() => [
                n[0] || (n[0] = R(" Error code ", -1)),
                l("code", null, h(e.error.code), 1)
              ]),
              _: 1
            })) : U("", !0)
          ]),
          g(t.$slots, "default")
        ])
      ]),
      _: 3
    }));
  }
});
class v extends Error {
  constructor(t, n, o) {
    super(t.message ?? t.error ?? `${n} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = o;
  }
}
function y(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function S(e, t, n) {
  return new v({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: y(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, n);
}
function ne(e, t) {
  if (e instanceof v) return e;
  if (y(e) && y(e.response) && y(e.response.data)) {
    const { data: n, status: o } = e.response;
    return S(n, t, typeof o == "number" ? o : void 0);
  }
  return e instanceof Error ? e : new v({ kind: "UNAVAILABLE" }, t);
}
async function A(e, t) {
  let n;
  try {
    n = (await e()).data;
  } catch (o) {
    throw ne(o, t);
  }
  if (n?.success === !0 && n.data !== void 0) return n.data;
  throw n?.success === !1 ? S(n, t) : new v({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const oe = "schema_generation_conflict", x = {
  [oe]: "This catalog’s settings changed while you were editing.",
  catalog_contention: "Catalog data changed. Review your draft again.",
  catalog_access_denied: "You don’t have access to this catalog.",
  plugin_cleanup_unavailable: "Restore the plugin package before removing it. The catalog needs the package to clean up the plugin’s data."
};
function he(e, t) {
  const n = e instanceof v ? e.details : void 0, o = n?.code, s = typeof o == "string" && o ? o : void 0, r = e instanceof Error && e.message ? e.message : t;
  return s === "plugin_config_invalid" && typeof n?.plugin == "string" && typeof n.field == "string" ? { message: r, code: s, pluginConfig: { plugin: n.plugin, field: n.field, message: r } } : { message: s && Object.prototype.hasOwnProperty.call(x, s) ? x[s] : r, code: s };
}
function c(e, t, n) {
  return A(() => w.get(e, { params: n }), t);
}
function d(e, t, n) {
  return A(() => w.post(e, t), n);
}
const a = "/api/v1/pim/catalogs", p = /* @__PURE__ */ new Map();
function se(e, t, n) {
  return A(async () => {
    const { data: o } = await w.put(
      `/api/v1/threads/${encodeURIComponent(e)}/projections/resume`,
      { kind: n, projection_key: `kickside.pim.plugin:${t}`, cursor_key: "default" }
    );
    return o?.success !== !0 ? { data: o } : { data: typeof o.status == "string" ? { success: !0, data: o } : void 0 };
  }, "resume background update");
}
const ve = {
  catalogSummary: (e) => c(`${a}/${encodeURIComponent(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => c(a, "catalog list", {
    admin_only: "true",
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  listPacks: () => c("/api/v1/pim/packs", "catalog packs"),
  createCatalog: (e, t, n, o = {}, s = {}) => d(a, {
    idempotency_key: t,
    title: e,
    declaration: n,
    plugin_configs: o,
    ...Object.fromEntries(Object.entries(s).filter(([, r]) => r !== void 0))
  }, "catalog create"),
  history: (e, t = {}) => c(`${a}/${encodeURIComponent(e)}/history`, "catalog history", Object.fromEntries(Object.entries(t).filter(([, n]) => n !== void 0).map(([n, o]) => [n, String(o)]))),
  schema: (e) => c(`${a}/${encodeURIComponent(e)}/schema`, "schema"),
  applySchema: (e, t, n, o = {}) => d(`${a}/${encodeURIComponent(e)}/schema`, { declaration: t, expected_generation: n, plugin_configs: o }, "schema apply"),
  planSchema: (e, t, n, o = {}) => d(`${a}/${encodeURIComponent(e)}/schema/plan`, { declaration: t, expected_generation: n, plugin_configs: o }, "schema plan"),
  resumePluginProjection: se,
  updateCatalogApp: (e, t) => d(`${a}/${encodeURIComponent(e)}/settings`, { ui_app: t }, "catalog app settings"),
  updateCatalogSettings: (e, t) => d(`${a}/${encodeURIComponent(e)}/settings`, t, "catalog settings"),
  configurePlugin: (e, t, n, o = !1) => d(`${a}/${encodeURIComponent(e)}/plugins/configure`, { plugin: t, config: n, ...o ? { reset: !0 } : {} }, "plugin configuration"),
  schemaOptions: (e) => c(`${a}/${encodeURIComponent(e)}/schema/options`, "schema options"),
  apply: (e, t) => d(`${a}/${encodeURIComponent(e)}/apply`, { items: t }, "term change"),
  termsPage: (e, t, n) => {
    const o = JSON.stringify([e, t, n]);
    let s = p.get(o);
    return s || (s = c(`${a}/${encodeURIComponent(e)}/terms`, "terms", { vocabulary: t, retired: "true", limit: "50", ...n ? { after: n } : {} }), p.set(o, s), s.catch(() => {
      p.get(o) === s && p.delete(o);
    })), s;
  },
  invalidateTerms: (e) => {
    for (const t of p.keys()) JSON.parse(t)[0] === e && p.delete(t);
  }
}, b = /* @__PURE__ */ new Map();
function ye(e) {
  let t = b.get(e);
  return t || (t = Promise.resolve().then(() => G(e)).then(() => !0, () => (b.delete(e), !1)), b.set(e, t)), t;
}
const ae = ["aria-label", "aria-busy"], _e = /* @__PURE__ */ _({
  __name: "NativeDialog",
  props: {
    visible: { type: Boolean },
    label: {},
    busy: { type: Boolean }
  },
  emits: ["close", "closed"],
  setup(e, { emit: t }) {
    const n = e, o = t, s = T(null);
    let r = null;
    async function I() {
      await D();
      const i = s.value;
      i && (n.visible && !i.open ? (r = i.getRootNode().activeElement, i.showModal()) : !n.visible && i.open && (i.close(), r?.focus(), await Promise.allSettled(i.getAnimations?.().map((k) => k.finished) ?? []), n.visible || o("closed")));
    }
    function N(i) {
      i.preventDefault(), n.busy || o("close");
    }
    return j(() => n.visible, I), L(I), V(() => {
      s.value?.open && s.value.close(), r?.focus();
    }), (i, k) => (f(), C("dialog", {
      ref_key: "dialog",
      ref: s,
      class: "native-dialog",
      "aria-label": e.label,
      "aria-modal": "true",
      "aria-busy": e.busy || void 0,
      onCancel: N
    }, [
      g(i.$slots, "default")
    ], 40, ae));
  }
});
export {
  oe as S,
  _e as _,
  fe as a,
  he as b,
  ge as c,
  ee as d,
  ye as e,
  d as f,
  c as g,
  ve as p,
  me as r
};
