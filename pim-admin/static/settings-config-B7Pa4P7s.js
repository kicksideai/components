import { u as vt, a as Jl, b as Kl, P as Gl } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as fe, computed as T, ref as W, watch as ve, openBlock as e, createBlock as R, resolveDynamicComponent as fl, normalizeProps as Yl, guardReactiveProps as Zl, createSlots as Ae, withCtx as C, createElementVNode as l, normalizeClass as Pe, createElementBlock as s, Fragment as ee, renderList as se, toDisplayString as b, createCommentVNode as d, unref as a, renderSlot as we, useId as Se, withModifiers as Be, createVNode as h, onUnmounted as et, createStaticVNode as Ql, createTextVNode as ae, normalizeStyle as Dt, withKeys as ct, nextTick as Fe, provide as gl, inject as Nt, useModel as Bt, Transition as bl, withDirectives as Mt, vShow as Et, mergeModels as Ct, onBeforeUnmount as Xl, toRaw as ea, onMounted as ta, useSlots as la, mergeProps as aa } from "vue";
import { c as ia, d as ze, a as ot, e as Wt, p as he, b as Le, r as Qe, f as sa, _ as xt, g as na, S as oa } from "./NativeDialog.vue_vue_type_script_setup_true_lang-DXForKKf.js";
import { Icon as de } from "@iconify/vue";
import Ve from "primevue/tag";
import Q from "primevue/button";
import da from "primevue/checkbox";
import je from "primevue/message";
import Xe from "primevue/inputtext";
import Oe from "primevue/select";
import yl from "primevue/textarea";
import { api as Ht, on as hl, host as We, loadByTagName as ra } from "@wippy-fe/proxy";
import Jt from "primevue/selectbutton";
import kl from "primevue/multiselect";
import pt from "primevue/toggleswitch";
import ua from "primevue/inputnumber";
const ca = ["aria-label"], pa = {
  key: 0,
  class: "kx-settings-rail-group"
}, ma = ["aria-current", "onClick"], va = { class: "kx-settings-rail-label" }, fa = /* @__PURE__ */ fe({
  __name: "SettingsRail",
  props: {
    label: {},
    title: {},
    count: {},
    value: {},
    groups: {},
    leadingItem: {}
  },
  emits: ["update:value"],
  setup(t) {
    const r = t, i = T(() => r.leadingItem ? [{ items: [r.leadingItem] }, ...r.groups] : r.groups), n = W(), o = T(() => i.value.some((u) => u.items.some((p) => p.value === r.value)));
    ve([n, o, () => r.value], () => {
      n.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { flush: "post" });
    function m(u) {
      const p = [...u.currentTarget.querySelectorAll(".kx-settings-rail-item")], $ = p.indexOf(u.target);
      if ($ < 0) return;
      let O;
      switch (u.key) {
        case "ArrowDown":
        case "ArrowRight":
          O = ($ + 1) % p.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          O = ($ + p.length - 1) % p.length;
          break;
        case "Home":
          O = 0;
          break;
        case "End":
          O = p.length - 1;
          break;
        default:
          return;
      }
      u.preventDefault(), p[O]?.focus();
    }
    return (u, p) => (e(), R(fl(t.title ? ia : "div"), Yl(Zl(t.title ? { title: t.title, count: t.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), Ae({
      default: C(() => [
        l("nav", {
          ref_key: "rail",
          ref: n,
          class: Pe(["kx-settings-rail", { "kx-settings-rail-framed": t.title }]),
          "aria-label": t.label,
          onKeydown: m
        }, [
          (e(!0), s(ee, null, se(i.value, ($, O) => (e(), s("div", {
            key: $.items[0]?.value ?? O,
            class: Pe(["kx-settings-rail-section", { "kx-settings-rail-leading": t.leadingItem && O === 0 }])
          }, [
            $.heading ? (e(), s("div", pa, b($.heading), 1)) : d("", !0),
            (e(!0), s(ee, null, se($.items, (j) => (e(), s("button", {
              key: j.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": j.value === t.value ? "true" : void 0,
              onClick: (H) => u.$emit("update:value", j.value)
            }, [
              j.icon ? (e(), R(a(de), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: j.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : d("", !0),
              l("span", va, b(j.label), 1)
            ], 8, ma))), 128))
          ], 2))), 128))
        ], 42, ca)
      ]),
      _: 2
    }, [
      t.title && u.$slots.actions ? {
        name: "actions",
        fn: C(() => [
          we(u.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), ga = { class: "pim-identity-row" }, ba = ["for"], ya = { class: "pim-identity-row" }, ha = { class: "pim-identity-main" }, ka = ["id"], _a = {
  key: 0,
  class: "pim-identity-grid"
}, wa = { class: "pim-stack tight" }, $a = { class: "pim-stack tight" }, Ca = ["value", "inert"], xa = {
  key: 1,
  class: "muted small"
}, Va = {
  key: 0,
  class: "pim-identity-footer"
}, Sa = {
  key: 1,
  class: "muted small",
  role: "status"
}, Ua = {
  key: 2,
  class: "pim-identity-actions"
}, Oa = /* @__PURE__ */ fe({
  __name: "CatalogIdentity",
  props: {
    catalogId: {},
    catalog: {},
    uiApps: {},
    editable: { type: Boolean }
  },
  emits: ["saved", "dirty-change"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = W(!1), m = W(""), u = W(""), p = W(""), $ = W(""), O = W(!1), j = W(!1), H = W(), M = W(""), L = Se(), _ = Se(), S = W({ title: "", description: "", icon: "", app: "" }), c = T(() => ({
      title: i.catalog?.title ?? "",
      description: i.catalog?.description ?? "",
      icon: i.catalog?.icon ?? "",
      app: i.catalog?.ui_app ?? ""
    })), w = T(() => [
      { id: "", title: "Default Products UI" },
      ...(i.uiApps ?? []).map((oe) => ({ id: oe.id, title: oe.title })),
      ...i.catalog?.ui_app && !i.uiApps?.some((oe) => oe.id === i.catalog?.ui_app) ? [{ id: i.catalog.ui_app, title: i.uiApps ? "Unavailable app" : "Configured catalog app", disabled: !0 }] : []
    ]), A = T(() => w.value.find((oe) => oe.id === $.value)?.title), V = T(() => !!i.uiApps?.length || !!i.catalog?.ui_app);
    function q() {
      S.value = c.value, m.value = c.value.title, u.value = c.value.description, p.value = c.value.icon, $.value = c.value.app;
    }
    function te() {
      Wt("wc-icon-picker").then((oe) => {
        O.value = oe;
      });
    }
    const N = T(() => {
      const oe = {};
      return m.value.trim() !== S.value.title && (oe.title = m.value.trim()), u.value.trim() !== S.value.description && (oe.description = u.value.trim()), p.value.trim() !== S.value.icon && (oe.icon = p.value.trim()), $.value !== S.value.app && (oe.ui_app = $.value), oe;
    }), ne = T(() => Object.keys(N.value).length > 0);
    ve(c, () => {
      ne.value || q();
    }, { immediate: !0 }), ve(() => i.catalogId, () => {
      H.value = void 0, M.value = "", q();
    }), ve(o, (oe) => {
      oe && te();
    }), ve(() => i.editable, (oe) => {
      oe || xe();
    }), ve(ne, (oe) => n("dirty-change", oe), { immediate: !0 });
    function xe() {
      H.value = void 0, M.value = "", q();
    }
    async function $e() {
      if (!i.editable || j.value || !m.value.trim()) return;
      const oe = N.value;
      if (!Object.keys(oe).length) {
        M.value = "Nothing changed.";
        return;
      }
      j.value = !0, H.value = void 0, M.value = "";
      try {
        const X = await he.updateCatalogSettings(i.catalogId, oe);
        m.value = X.title ?? m.value.trim(), u.value = X.description ?? "", p.value = X.icon ?? "", $.value = X.ui_app ?? "", S.value = { title: m.value, description: u.value, icon: p.value, app: $.value }, M.value = "Catalog details saved.", n("saved", X);
      } catch (X) {
        H.value = Le(X, "Could not save catalog details.");
      } finally {
        j.value = !1;
      }
    }
    return (oe, X) => (e(), s("form", {
      class: "pim-catalog-identity form",
      "aria-label": "Edit catalog details",
      onSubmit: Be($e, ["prevent"])
    }, [
      l("div", ga, [
        l("label", {
          for: a(L),
          class: "pim-identity-main"
        }, [...X[5] || (X[5] = [
          l("span", { class: "pim-identity-title" }, "Catalog name", -1)
        ])], 8, ba),
        h(a(Xe), {
          id: a(L),
          modelValue: m.value,
          "onUpdate:modelValue": X[0] || (X[0] = (K) => m.value = K),
          required: "",
          disabled: j.value || !t.editable
        }, null, 8, ["id", "modelValue", "disabled"])
      ]),
      l("div", ya, [
        l("div", ha, [
          l("h3", {
            class: "pim-identity-title",
            id: a(_)
          }, "Catalog app", 8, ka),
          X[6] || (X[6] = l("p", { class: "muted small" }, "Opens this catalog from KickSide navigation.", -1))
        ]),
        h(a(Oe), {
          modelValue: $.value,
          "onUpdate:modelValue": X[1] || (X[1] = (K) => $.value = K),
          "aria-labelledby": a(_),
          options: w.value,
          placeholder: A.value,
          optionLabel: "title",
          optionValue: "id",
          optionDisabled: "disabled",
          appendTo: "self",
          disabled: j.value || !t.editable || !V.value
        }, null, 8, ["modelValue", "aria-labelledby", "options", "placeholder", "disabled"])
      ]),
      h(ze, {
        open: o.value,
        "onUpdate:open": X[4] || (X[4] = (K) => o.value = K),
        class: "pim-identity-appearance",
        label: "Catalog description and icon"
      }, {
        default: C(() => [
          o.value ? (e(), s("div", _a, [
            l("label", wa, [
              X[7] || (X[7] = l("span", { class: "small muted" }, "Description", -1)),
              h(a(yl), {
                modelValue: u.value,
                "onUpdate:modelValue": X[2] || (X[2] = (K) => u.value = K),
                rows: "2",
                disabled: j.value || !t.editable,
                placeholder: "What products does this catalog hold?"
              }, null, 8, ["modelValue", "disabled"])
            ]),
            l("div", $a, [
              X[8] || (X[8] = l("span", { class: "small muted" }, "Catalog icon", -1)),
              O.value ? (e(), s("wc-icon-picker", {
                key: 0,
                value: p.value,
                fallback: "tabler:packages",
                inert: j.value || !t.editable || void 0,
                onSelect: X[3] || (X[3] = (K) => p.value = K.detail)
              }, null, 40, Ca)) : (e(), s("p", xa, "The icon picker is unavailable."))
            ])
          ])) : d("", !0)
        ]),
        _: 1
      }, 8, ["open"]),
      ne.value || H.value || M.value ? (e(), s("div", Va, [
        H.value ? (e(), R(ot, {
          key: 0,
          error: H.value
        }, null, 8, ["error"])) : M.value && !ne.value ? (e(), s("p", Sa, b(M.value), 1)) : d("", !0),
        ne.value ? (e(), s("div", Ua, [
          h(a(Q), {
            label: "Save catalog details",
            type: "submit",
            size: "small",
            disabled: !m.value.trim() || j.value || !t.editable,
            loading: j.value
          }, null, 8, ["disabled", "loading"]),
          h(a(Q), {
            label: "Cancel",
            type: "button",
            severity: "secondary",
            text: "",
            size: "small",
            disabled: j.value,
            onClick: xe
          }, null, 8, ["disabled"])
        ])) : d("", !0)
      ])) : d("", !0)
    ], 32));
  }
}), Aa = { class: "pim-stack" }, ja = { class: "form pim-access-card pim-ia-action" }, Pa = { class: "pim-access-summary" }, Ra = ["config"], Ia = /* @__PURE__ */ fe({
  __name: "CatalogShare",
  props: {
    catalogId: {},
    title: {},
    access: {}
  },
  setup(t) {
    const r = t, i = W(!1), n = W(!1), o = W(""), m = W(), u = W(!1), p = Qe(), $ = T(() => "/api/v1/component-access/grants/" + encodeURIComponent(r.catalogId)), O = T(() => JSON.stringify({
      resource_id: r.catalogId,
      title: r.title,
      access_url: $.value,
      share_url: "/api/v1/component-access/share/" + encodeURIComponent(r.catalogId)
    })), j = T(() => {
      if (!r.access.admin) return "Only catalog administrators can manage sharing.";
      if (!m.value) return u.value ? "Member counts are unavailable." : "Loading members…";
      const { people: L, groups: _ } = m.value;
      return L + (L === 1 ? " person" : " people") + " and " + _ + (_ === 1 ? " group" : " groups") + " with direct access";
    });
    async function H() {
      if (!r.access.admin) return;
      const L = p.begin();
      u.value = !1;
      try {
        const { data: _ } = await Ht.get($.value);
        if (!p.current(L)) return;
        if (!_?.success || !Array.isArray(_.access)) throw new Error("Grants unavailable");
        const S = _.access.filter((c) => c.subject_type === "group").length;
        m.value = { people: _.access.length - S, groups: S };
      } catch {
        p.current(L) && (m.value = void 0, u.value = !0);
      }
    }
    vt(H), et(() => {
      p.begin();
    });
    async function M() {
      n.value = !0, o.value = "", await Wt("kickside-share") ? i.value = !0 : o.value = "Could not open sharing. Try again.", n.value = !1;
    }
    return (L, _) => (e(), s("div", Aa, [
      l("section", ja, [
        l("div", null, [
          _[1] || (_[1] = l("h3", null, "Members and sharing", -1)),
          l("p", Pa, b(j.value), 1)
        ]),
        t.access.admin ? (e(), R(a(Q), {
          key: 0,
          type: "button",
          label: "Share catalog",
          loading: n.value,
          onClick: M
        }, {
          icon: C(() => [
            h(a(de), {
              icon: "tabler:share",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : d("", !0),
        u.value ? (e(), R(a(Q), {
          key: 1,
          type: "button",
          label: "Reload member counts",
          severity: "secondary",
          text: "",
          onClick: H
        })) : d("", !0)
      ]),
      _[2] || (_[2] = Ql('<section class="form pim-access-card pim-stack" aria-labelledby="pim-access-roles-heading"><h3 id="pim-access-roles-heading">What members can do</h3><dl class="pim-access-roles"><div><dt>Read</dt><dd>View products and their details.</dd></div><div><dt>Write</dt><dd>Create products and update their values.</dd></div><div><dt>Delete</dt><dd>Move products to trash.</dd></div><div><dt>Admin</dt><dd>Manage catalog settings and who has access.</dd></div></dl></section>', 1)),
      i.value ? (e(), s("kickside-share", {
        key: 0,
        config: O.value,
        onClose: _[0] || (_[0] = (S) => i.value = !1),
        onChanged: H
      }, null, 40, Ra)) : d("", !0),
      o.value ? (e(), R(a(je), {
        key: 1,
        severity: "error",
        role: "alert"
      }, {
        default: C(() => [
          ae(b(o.value), 1)
        ]),
        _: 1
      })) : d("", !0)
    ]));
  }
});
function Je(t) {
  return t?.access.admin === !0 && t.can_edit_schema === !0;
}
function Ta(t, r, i = {}) {
  const n = JSON.stringify(t), o = JSON.stringify(i);
  return {
    declaration: JSON.parse(n),
    generation: r,
    pluginConfigs: JSON.parse(o),
    matches: (m, u, p = {}) => r === u && n === JSON.stringify(m) && o === JSON.stringify(p)
  };
}
function rl(t, r) {
  const i = {};
  for (const [n, o] of Object.entries(r)) {
    const m = o.filter((u) => n === "plugins" ? !t.plugins?.some((p) => p.use === u) : n === "scopes" ? !t.scopes?.includes(u) : n === "attributes" ? !t.aspects?.some((p) => p.attributes?.some(($) => p.namespace + "." + $.code === u)) : n === "aspects" ? !t.aspects?.some((p) => p.namespace === u) : n === "dimensions" ? !t.dimensions?.some((p) => p.name === u) : n === "vocabularies" || n === "families" ? !t[n]?.some((p) => p.code === u) : !t[n]?.some((p) => p.id === u));
    m.length && (i[n] = m);
  }
  return i;
}
const ul = (t) => !!t && typeof t == "object" && !Array.isArray(t), ge = ["string"], _l = { "*": "string" }, qa = { id: "number", code: "string!", type: "string!", scope: ge, cardinality: "string", index: "string", index_contexts: [_l], unique: "boolean", vocabulary: "string", default: "json", config: "object", width: "string" }, Da = {
  dimensions: [{ name: "string!", members: ge, fallback: { "*": ge } }],
  vocabularies: [{ code: "string!", hierarchical: "boolean" }],
  aspects: [{ namespace: "string!", write: { sources: ge }, attributes: [qa] }],
  families: [{ code: "string!", aspects: ge, variation: [{ axes: ge, own: ge }], requirements: [{ id: "string!", context: _l, require: ge, authored: ge }], checks: [{ check: "string!", reads: ge, cost: "string", config: "object", enforce: "string" }] }],
  sources: [{ id: "string!", ordering: "string", writes: ge, principals: ge, audit: "boolean" }],
  channels: [{ id: "string!", requirements: ge, families: ge }],
  plugins: [{ use: "string!", schema: "json" }],
  scopes: ge,
  policy: { "*": "policy" },
  remove: { dimensions: ge, vocabularies: ge, aspects: ge, families: ge, sources: ge, channels: ge, attributes: ge, scopes: ge, plugins: ge }
};
function Ft(t, r, i) {
  if (typeof r == "string") {
    const n = r.replace("!", "");
    if (!(n === "json" || (n === "object" ? ul(t) : n === "policy" ? t === !1 || typeof t == "string" || typeof t == "number" : typeof t === n)) || r.endsWith("!") && (typeof t != "string" || !t.trim())) throw new Error(`${i} has an invalid ${n} value.`);
  } else if (Array.isArray(r)) {
    if (!Array.isArray(t)) throw new Error(`${i} must be an array.`);
    t.forEach((n, o) => Ft(n, r[0], `${i}[${o}]`));
  } else {
    if (!ul(t)) throw new Error(`${i} must be an object.`);
    for (const [n, o] of Object.entries(r)) if (typeof o == "string" && o.endsWith("!") && t[n] === void 0) throw new Error(`${i}.${n} is required.`);
    for (const [n, o] of Object.entries(t)) {
      const m = r[n] ?? r["*"];
      if (!m) throw new Error(`${i}.${n} is not an editor field.`);
      Ft(o, m, `${i}.${n}`);
    }
  }
}
function Na(t) {
  const r = JSON.parse(t);
  Ft(r, Da, "Declaration");
  const i = r;
  for (const n of i.dimensions ?? []) n.members ??= [];
  return i;
}
function it(t) {
  return JSON.parse(JSON.stringify(t));
}
const cl = /^[a-z][a-z0-9_]*$/;
function Fa(t) {
  return t.trim().normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function Ze(t, r, i) {
  i.length ? t[r] = i : delete t[r];
}
function wt(t, r, i) {
  if (i < 0 || i >= t.length || r === i) return;
  const [n] = t.splice(r, 1);
  t.splice(i, 0, n);
}
function me(t, r) {
  return !t || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(t) ? r : t;
}
function ut(t) {
  return t ? me(t.title, "Field type") : "Unknown type";
}
async function wl(t, r) {
  const i = [...new Set(r)].map((o) => ({ type: "user", id: o }));
  if (!i.length) return {};
  const n = await sa(`/api/v1/pim-admin/catalogs/${encodeURIComponent(t)}/principal_labels`, { refs: i }, "People");
  return Object.fromEntries((n.principals ?? []).map((o) => [o.id, me(o.label, "Person")]));
}
const $t = [
  { value: "quarter", label: "¼", span: 3 },
  { value: "third", label: "⅓", span: 4 },
  { value: "half", label: "½", span: 6 },
  { value: "full", label: "1", span: 12 }
];
function zt(t, r, i) {
  return i.width ?? t.attributes[r + "." + i.code]?.width ?? "half";
}
const za = (t) => new Date(t).toLocaleString();
function Lt(t) {
  const r = Math.abs(t.m).toString(), i = t.m < 0 ? "-" : "";
  if (t.e >= 0) return i + r + "0".repeat(t.e);
  const n = -t.e, o = r.padStart(n + 1, "0");
  return i + o.slice(0, o.length - n) + "." + o.slice(o.length - n);
}
function Y(t) {
  const i = (t.includes(".") ? t.slice(t.indexOf(".") + 1) : t).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return i ? i[0].toUpperCase() + i.slice(1) : t;
}
function Vt(t, r) {
  const i = t.properties;
  return me(i?.[r]?.title, me(Y(r), "This setting"));
}
function Ye(t) {
  return t.labels.en ?? Object.values(t.labels)[0] ?? t.code;
}
function $l(t) {
  const r = /* @__PURE__ */ new Map();
  for (const i of t ?? [])
    if (i.code !== "generic")
      for (const n of i.aspects ?? []) {
        const o = r.get(n) ?? [];
        o.push(Y(i.code)), r.set(n, o);
      }
  return new Map([...r].map(([i, n]) => [i, "Used by " + n.join(", ")]));
}
function mt(t, r) {
  if (t == null) return "";
  const i = (n) => {
    if (n == null) return "";
    if (typeof n == "object" && "ref" in n) {
      const o = n;
      if (o.ref[0] === "term") {
        const m = o.ref[1].slice(o.ref[1].indexOf(":") + 1), u = o.ref[1].slice(0, o.ref[1].indexOf(":")), p = r?.[u]?.find(($) => $.code === m);
        return p ? Ye(p) : m;
      }
      return "Linked " + Y(o.ref[0]).toLocaleLowerCase();
    }
    if (typeof n == "object" && "v" in n) {
      const o = n;
      return Lt(o.v) + " " + o.u;
    }
    return typeof n == "object" && "m" in n ? Lt(n) : typeof n == "boolean" ? n ? "Yes" : "No" : typeof n == "object" ? JSON.stringify(n) : me(String(n), "Linked record");
  };
  return Array.isArray(t) ? t.map(i).join(", ") : i(t);
}
function La(t, r, i) {
  const n = mt(r), o = mt(i);
  return !o && n ? `${t} cleared (was ${n})` : n ? `${t}: ${n} → ${o}` : `${t} set to ${o}`;
}
const Ba = { class: "pim-table form pim-layout" }, Ma = {
  key: 0,
  class: "pim-layout-help muted"
}, Ea = {
  key: 1,
  class: "kx-empty"
}, Wa = { class: "pim-aspect-head pim-list-header" }, Ha = { class: "muted small" }, Ja = ["draggable", "onDragstart", "onDragover", "onDrop"], Ka = { class: "pim-lcard-top" }, Ga = {
  key: 0,
  class: "pim-grip",
  "aria-hidden": "true"
}, Ya = { class: "pim-lcard-name" }, Za = { class: "pim-lcard-type" }, Qa = {
  key: 1,
  class: "pim-lcard-move"
}, Xa = { class: "pim-aspect-head" }, ei = { class: "muted small" }, ti = { class: "pim-canvas" }, li = { class: "pim-lcard-top" }, ai = { class: "pim-lcard-name" }, ii = { class: "pim-lcard-type" }, si = /* @__PURE__ */ fe({
  __name: "LayoutEditor",
  props: {
    draft: {},
    schema: {},
    types: {}
  },
  emits: ["families"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = T(() => Je(i.schema)), m = T(() => i.draft?.aspects ?? []), u = T(() => new Map(i.types.map((c) => [c.id, ut(c)]))), p = T(() => $l(i.draft.families)), $ = T(() => {
      if (!i.schema) return [];
      const c = new Set((i.draft?.aspects ?? []).map((A) => A.namespace)), w = /* @__PURE__ */ new Map();
      for (const [A, V] of Object.entries(i.schema.attributes)) {
        const q = A.split(".")[0];
        c.has(q) || !V.plugin || (w.has(q) || w.set(q, { aspect: q, plugin: V.plugin, codes: [] }), w.get(q).codes.push(A));
      }
      return [...w.values()];
    });
    function O(c, w) {
      return $t.find((A) => A.value === zt(i.schema, c, w))?.span ?? 6;
    }
    const j = W(null), H = W(null);
    function M(c, w, A) {
      o.value && (j.value = { ns: c, index: w }, A.dataTransfer?.setData("text/plain", c + ":" + w), A.dataTransfer && (A.dataTransfer.effectAllowed = "move"));
    }
    function L(c, w, A) {
      !j.value || j.value.ns !== c || (A.preventDefault(), H.value = { ns: c, index: w });
    }
    function _(c, w) {
      o.value && j.value?.ns === c.namespace && wt(c.attributes ?? [], j.value.index, w), j.value = null, H.value = null;
    }
    function S() {
      j.value = null, H.value = null;
    }
    return (c, w) => (e(), s("div", Ba, [
      o.value ? (e(), s("p", Ma, "Arrange fields within each group and choose their widths. Review changes before applying the layout.")) : d("", !0),
      m.value.length === 0 ? (e(), s("div", Ea, [
        w[2] || (w[2] = ae("This catalog has no field groups yet.", -1)),
        o.value ? (e(), s(ee, { key: 0 }, [
          ae(" Add a field group in Fields.")
        ], 64)) : d("", !0)
      ])) : d("", !0),
      (e(!0), s(ee, null, se(m.value, (A) => (e(), s("section", {
        key: A.namespace,
        class: "pim-aspect"
      }, [
        l("header", Wa, [
          l("div", null, [
            l("h3", null, b(a(Y)(A.namespace)), 1),
            l("p", Ha, b(p.value.get(A.namespace) ?? "No named family uses this group yet."), 1)
          ]),
          o.value && !p.value.has(A.namespace) ? (e(), R(a(Q), {
            key: 0,
            label: "Open families",
            type: "button",
            text: "",
            size: "small",
            onClick: w[0] || (w[0] = (V) => n("families"))
          })) : d("", !0)
        ]),
        l("div", {
          class: "pim-canvas",
          onDragover: w[1] || (w[1] = Be(() => {
          }, ["prevent"]))
        }, [
          (e(!0), s(ee, null, se(A.attributes ?? [], (V, q) => (e(), s("div", {
            key: V.code,
            class: Pe(["pim-lcard", { dragging: j.value?.ns === A.namespace && j.value?.index === q, over: H.value?.ns === A.namespace && H.value?.index === q }]),
            style: Dt({ gridColumn: "span " + O(A.namespace, V) }),
            draggable: o.value,
            onDragstart: (te) => M(A.namespace, q, te),
            onDragover: (te) => L(A.namespace, q, te),
            onDrop: Be((te) => _(A, q), ["prevent"]),
            onDragend: S
          }, [
            l("div", Ka, [
              o.value ? (e(), s("span", Ga, [
                h(a(de), { icon: "tabler:grip-vertical" })
              ])) : d("", !0),
              l("span", Ya, b(a(Y)(V.code)), 1),
              l("span", Za, b(u.value.get(V.type) ?? a(ut)(void 0)), 1),
              o.value ? (e(), s("span", Qa, [
                h(a(Q), {
                  type: "button",
                  disabled: q === 0,
                  "aria-label": "Move " + a(Y)(V.code) + " earlier",
                  onClick: (te) => a(wt)(A.attributes ?? [], q, q - 1),
                  class: "kx-iconbtn sm",
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: C(() => [
                    h(a(de), { icon: "tabler:arrow-left" })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"]),
                h(a(Q), {
                  type: "button",
                  disabled: q === (A.attributes ?? []).length - 1,
                  "aria-label": "Move " + a(Y)(V.code) + " later",
                  onClick: (te) => a(wt)(A.attributes ?? [], q, q + 1),
                  class: "kx-iconbtn sm",
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: C(() => [
                    h(a(de), { icon: "tabler:arrow-right" })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])) : d("", !0)
            ]),
            h(a(Jt), {
              disabled: !o.value,
              "model-value": a(zt)(t.schema, A.namespace, V),
              options: a($t),
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Width of " + a(Y)(V.code),
              "onUpdate:modelValue": (te) => V.width = te
            }, null, 8, ["disabled", "model-value", "options", "aria-label", "onUpdate:modelValue"])
          ], 46, Ja))), 128))
        ], 32)
      ]))), 128)),
      (e(!0), s(ee, null, se($.value, (A) => (e(), s("section", {
        key: A.aspect,
        class: "pim-aspect"
      }, [
        l("header", Xa, [
          l("div", null, [
            l("h3", null, b(a(Y)(A.aspect)), 1),
            l("p", ei, b(p.value.get(A.aspect) ?? "No named family uses this group yet."), 1)
          ]),
          w[3] || (w[3] = l("span", { class: "muted small" }, "Provided by a plugin", -1))
        ]),
        l("div", ti, [
          (e(!0), s(ee, null, se(A.codes, (V) => (e(), s("div", {
            key: V,
            class: "pim-lcard fixed",
            style: Dt({ gridColumn: "span " + (a($t).find((q) => q.value === t.schema.attributes[V].width)?.span ?? 6) })
          }, [
            l("div", li, [
              l("span", ai, b(a(Y)(V)), 1),
              l("span", ii, b(u.value.get(t.schema.attributes[V].type) ?? a(ut)(void 0)), 1)
            ])
          ], 4))), 128))
        ])
      ]))), 128))
    ]));
  }
}), ni = {
  class: "pim-history",
  "aria-label": "Catalog history"
}, oi = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, di = { class: "pim-table pim-responsive-table" }, ri = ["id"], ui = ["aria-labelledby"], ci = {
  key: 0,
  scope: "col"
}, pi = { class: "muted small" }, mi = ["datetime"], vi = {
  key: 0,
  class: "small"
}, fi = {
  key: 0,
  class: "muted"
}, gi = { class: "mono small" }, bi = {
  key: 0,
  class: "muted"
}, yi = {
  key: 0,
  class: "muted small"
}, hi = ["aria-labelledby"], ki = { class: "pim-stacked-meta muted small" }, _i = { key: 0 }, wi = { key: 1 }, $i = ["datetime"], Ci = {
  key: 1,
  class: "kx-empty"
}, xi = { class: "pim-table-foot" }, Vi = /* @__PURE__ */ fe({
  __name: "HistoryPanel",
  props: {
    catalogId: {},
    canResolveActors: { type: Boolean }
  },
  setup(t) {
    const r = t, i = W([]), n = W({}), o = W(), m = W(!1), u = W(), p = Qe(), $ = Se(), O = T(() => i.value.map((_) => ({
      key: `${_.seq}:${_.n}`,
      at: _.at,
      date: za(_.at),
      actor: n.value[_.actor] ?? me(_.actor, "Person"),
      source: _.source ? me(Y(_.source), "Data source") : "",
      product: H(_),
      context: _.ctx ? me(_.ctx, "Product context") : "",
      change: M(_)
    })));
    async function j(_ = !1) {
      const S = p.begin();
      m.value = !0, u.value = void 0;
      try {
        const c = await he.history(r.catalogId, { limit: 50, before: _ ? o.value : void 0 });
        if (!p.current(S)) return;
        if (i.value = _ ? [...i.value, ...c.entries] : c.entries, o.value = c.next, r.canResolveActors)
          try {
            const w = await wl(r.catalogId, c.entries.map((A) => A.actor));
            p.current(S) && (n.value = { ...n.value, ...w });
          } catch {
          }
      } catch (c) {
        if (!p.current(S)) return;
        u.value = Le(c, "Could not load the history.");
      } finally {
        p.current(S) && (m.value = !1);
      }
    }
    function H(_) {
      return _.sku ? _.sku : _.subject.startsWith("p:") ? "purged product" : _.subject.startsWith("t:") ? _.subject.slice(2) : _.subject.startsWith("r:") ? "Release" : me(_.subject, "Catalog");
    }
    function M(_) {
      if (_.attribute)
        return La(Y(_.attribute), _.before, _.after);
      switch (_.kind) {
        case "schema":
          return "Catalog settings applied";
        case "term": {
          const S = _.after ?? {}, c = S.labels?.en ?? Object.values(S.labels ?? {})[0];
          return S.retired ? "Term retired" : c ? `Term labelled "${c}"` + (S.parent ? ` under ${S.parent}` : "") : "Term changed";
        }
        case "created": {
          const S = _.after ?? {};
          return `Created as ${Y(S.family ?? "product")}` + (S.level ? ` at level ${S.level}` : "");
        }
        case "released": {
          const S = _.after ?? {};
          return `Released v${S.version ?? ""} to ${(S.channels ?? []).join(", ")}`;
        }
        case "withdrawn":
          return `Withdrawn from ${((_.after ?? {}).channels ?? []).join(", ")}`;
        case "status":
          return `Status ${String(_.before ?? "")} → ${String(_.after ?? "")}`;
        case "moved":
          return "Moved under another parent";
        default:
          return Y(_.kind);
      }
    }
    let L = () => {
    };
    return ve(() => r.catalogId, () => {
      L(), p.begin(), i.value = [], n.value = {}, o.value = void 0, u.value = void 0, L = hl(`component.${r.catalogId}`, () => {
        j();
      });
    }, { immediate: !0 }), ve(() => r.catalogId, () => {
      j();
    }), vt(() => j()), et(() => {
      L(), p.begin();
    }), (_, S) => (e(), s("section", ni, [
      u.value ? (e(), R(ot, {
        key: 0,
        error: u.value
      }, {
        default: C(() => [
          h(a(Q), {
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: S[0] || (S[0] = (c) => j())
          }, {
            default: C(() => [...S[2] || (S[2] = [
              ae("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["error"])) : d("", !0),
      m.value ? (e(), s("div", oi, "Loading history…")) : d("", !0),
      l("div", di, [
        l("p", {
          id: a($),
          class: "pim-history-caption muted small"
        }, "Catalog changes, newest first", 8, ri),
        O.value.length ? (e(), s(ee, { key: 0 }, [
          l("table", {
            class: "pim-grid",
            "aria-labelledby": a($)
          }, [
            l("thead", null, [
              l("tr", null, [
                S[3] || (S[3] = l("th", { scope: "col" }, "When", -1)),
                t.canResolveActors ? (e(), s("th", ci, "Who")) : d("", !0),
                S[4] || (S[4] = l("th", { scope: "col" }, "What", -1)),
                S[5] || (S[5] = l("th", { scope: "col" }, "Change", -1))
              ])
            ]),
            l("tbody", null, [
              (e(!0), s(ee, null, se(O.value, (c) => (e(), s("tr", {
                key: c.key
              }, [
                l("td", pi, [
                  l("time", {
                    datetime: c.at
                  }, b(c.date), 9, mi)
                ]),
                t.canResolveActors ? (e(), s("td", vi, [
                  ae(b(c.actor), 1),
                  c.source ? (e(), s("span", fi, " via " + b(c.source), 1)) : d("", !0)
                ])) : d("", !0),
                l("td", gi, [
                  ae(b(c.product), 1),
                  c.context ? (e(), s("span", bi, " · " + b(c.context), 1)) : d("", !0)
                ]),
                l("td", null, [
                  ae(b(c.change), 1),
                  !t.canResolveActors && c.source ? (e(), s("span", yi, " via " + b(c.source), 1)) : d("", !0)
                ])
              ]))), 128))
            ])
          ], 8, ui),
          l("ol", {
            role: "list",
            class: "pim-stacked-list",
            "aria-labelledby": a($)
          }, [
            (e(!0), s(ee, null, se(O.value, (c) => (e(), s("li", {
              key: c.key,
              class: "pim-stacked-row"
            }, [
              l("div", null, b(c.change), 1),
              l("div", ki, [
                t.canResolveActors ? (e(), s("span", _i, [
                  l("span", null, b(c.actor), 1),
                  c.source ? (e(), s(ee, { key: 0 }, [
                    ae(" via " + b(c.source), 1)
                  ], 64)) : d("", !0)
                ])) : c.source ? (e(), s("span", wi, "Via " + b(c.source), 1)) : d("", !0),
                l("time", {
                  datetime: c.at
                }, b(c.date), 9, $i),
                l("span", null, [
                  ae(b(c.product), 1),
                  c.context ? (e(), s(ee, { key: 0 }, [
                    ae(" · " + b(c.context), 1)
                  ], 64)) : d("", !0)
                ])
              ])
            ]))), 128))
          ], 8, hi)
        ], 64)) : !m.value && !u.value ? (e(), s("div", Ci, "Nothing recorded yet.")) : d("", !0),
        l("div", xi, [
          l("span", null, b(O.value.length) + " change" + b(O.value.length === 1 ? "" : "s") + " shown", 1),
          o.value ? (e(), R(a(Q), {
            key: 0,
            type: "button",
            disabled: m.value,
            onClick: S[1] || (S[1] = (c) => j(!0)),
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: C(() => [
              h(a(de), {
                icon: "tabler:adjustments",
                "aria-hidden": "true"
              }),
              S[6] || (S[6] = ae(" Load older", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : d("", !0)
        ])
      ])
    ]));
  }
}), Si = { class: "system-section-head" }, Ui = { class: "system-section-head-text" }, Oi = {
  key: 0,
  class: "kx-head-actions"
}, Ai = /* @__PURE__ */ fe({
  __name: "SettingsSectionHead",
  props: {
    title: {},
    description: {}
  },
  setup(t) {
    return (r, i) => (e(), s("header", Si, [
      l("div", Ui, [
        l("h1", null, b(t.title), 1),
        l("p", null, b(t.description), 1)
      ]),
      r.$slots.actions ? (e(), s("div", Oi, [
        we(r.$slots, "actions")
      ])) : d("", !0)
    ]));
  }
}), ji = /* @__PURE__ */ fe({
  __name: "SettingsDraftActions",
  props: {
    busy: { type: Boolean },
    discardDisabled: { type: Boolean },
    reviewDisabled: { type: Boolean }
  },
  emits: ["discard", "review"],
  setup(t) {
    return (r, i) => (e(), s(ee, null, [
      h(a(Ve), {
        severity: "warn",
        value: "Unsaved changes"
      }),
      h(a(Q), {
        label: "Discard",
        type: "button",
        severity: "secondary",
        outlined: "",
        disabled: t.busy || t.discardDisabled,
        onClick: i[0] || (i[0] = (n) => r.$emit("discard"))
      }, {
        icon: C(() => [
          h(a(de), {
            icon: "tabler:restore",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["disabled"]),
      h(a(Q), {
        label: "Review changes",
        type: "button",
        disabled: t.busy || t.reviewDisabled,
        loading: t.busy,
        onClick: i[1] || (i[1] = (n) => r.$emit("review", n.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
}), Pi = ["onKeydown"], Ri = { class: "row pim-add-actions" }, Ii = ["id"], He = /* @__PURE__ */ fe({
  __name: "AddSchemaCode",
  props: {
    label: {},
    action: {},
    existing: {},
    fromName: { type: Boolean },
    regular: { type: Boolean }
  },
  emits: ["add"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = W(""), m = W(!1), u = W(), p = Se(), $ = T(() => {
      const _ = o.value.trim();
      return i.fromName ? Fa(_) : _;
    }), O = T(() => o.value.trim() ? i.existing?.includes($.value) ? i.fromName ? "This name is already in use." : "This code is already in use." : i.fromName && !cl.test($.value) ? "Use a name that starts with a letter from A to Z." : cl.test($.value) ? "" : "Start with a lowercase letter and use only lowercase letters, numbers or underscores." : ""), j = T(() => !!$.value && !O.value);
    async function H() {
      m.value = !0, await Fe(), u.value?.querySelector("input")?.focus();
    }
    async function M() {
      m.value = !1, o.value = "", await Fe(), u.value?.querySelector("button")?.focus();
    }
    function L() {
      j.value && (n("add", $.value), M());
    }
    return (_, S) => (e(), s("div", {
      ref_key: "row",
      ref: u,
      class: "row pim-add-row"
    }, [
      m.value ? (e(), s("div", {
        key: 1,
        class: "row pim-add-editor",
        onKeydown: ct(Be(M, ["stop", "prevent"]), ["esc"])
      }, [
        h(a(Xe), {
          modelValue: o.value,
          "onUpdate:modelValue": S[0] || (S[0] = (c) => o.value = c),
          type: "text",
          placeholder: t.label,
          "aria-label": t.label,
          invalid: !!O.value,
          "aria-describedby": O.value ? a(p) : void 0,
          class: Pe({ mono: !t.fromName }),
          onKeydown: ct(Be(L, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "aria-label", "invalid", "aria-describedby", "class", "onKeydown"]),
        l("div", Ri, [
          h(a(Q), {
            type: "button",
            disabled: !j.value,
            onClick: L
          }, {
            default: C(() => [
              ae(b(t.action), 1)
            ]),
            _: 1
          }, 8, ["disabled"]),
          h(a(Q), {
            type: "button",
            label: "Cancel",
            outlined: "",
            severity: "secondary",
            onClick: M
          })
        ]),
        O.value ? (e(), s("p", {
          key: 0,
          id: a(p),
          role: "status",
          class: "pim-add-code-error small"
        }, b(O.value), 9, Ii)) : d("", !0)
      ], 40, Pi)) : (e(), R(a(Q), {
        key: 0,
        type: "button",
        "aria-expanded": "false",
        severity: "secondary",
        outlined: "",
        size: t.regular ? void 0 : "small",
        onClick: H
      }, {
        default: C(() => [
          h(a(de), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          ae(" " + b(t.action), 1)
        ]),
        _: 1
      }, 8, ["size"])),
      we(_.$slots, "default")
    ], 512));
  }
}), Cl = Symbol("definitionColumns"), Ti = { code: "Code", kind: "Kind", details: "Details", usage: "Used by" }, qi = {
  code: "minmax(120px, 1fr)",
  kind: "140px",
  details: "minmax(120px, 1.2fr)",
  usage: "120px"
}, Di = {
  class: "pim-definition-scroll",
  tabindex: "0",
  "aria-label": "Definitions"
}, Ni = { class: "pim-definition-grid" }, Fi = {
  key: 0,
  class: "pim-definition-columns",
  "aria-hidden": "true"
}, zi = { class: "pim-definition-actions-heading" }, st = /* @__PURE__ */ fe({
  __name: "DefinitionList",
  props: {
    count: {},
    columns: { default: () => ["code"] },
    showActions: { type: Boolean }
  },
  setup(t) {
    const r = t;
    gl(Cl, T(() => r.columns));
    const i = T(() => ["48px", "minmax(160px, 1.4fr)", ...r.columns.map((n) => qi[n]), r.showActions ? "100px" : "80px"].join(" "));
    return (n, o) => (e(), s("section", {
      class: "form pim-definition-list",
      style: Dt({ "--pim-definition-columns": i.value })
    }, [
      we(n.$slots, "head"),
      l("div", Di, [
        l("div", Ni, [
          t.count > 3 ? (e(), s("div", Fi, [
            o[0] || (o[0] = l("span", null, null, -1)),
            o[1] || (o[1] = l("span", null, "Name", -1)),
            (e(!0), s(ee, null, se(t.columns, (m) => (e(), s("span", {
              key: m,
              class: Pe("pim-definition-" + m)
            }, b(a(Ti)[m]), 3))), 128)),
            l("span", zi, b(t.showActions ? "Actions" : ""), 1)
          ])) : d("", !0),
          we(n.$slots, "default")
        ])
      ]),
      we(n.$slots, "add")
    ], 4));
  }
}), Li = ["aria-label"], Bi = /* @__PURE__ */ fe({
  __name: "InteractiveSurface",
  props: {
    label: {}
  },
  setup(t) {
    return (r, i) => (e(), s("button", {
      type: "button",
      class: "pim-interactive",
      "aria-label": t.label
    }, [
      we(r.$slots, "default")
    ], 8, Li));
  }
}), Kt = Symbol("section row"), Mi = { class: "pim-definition" }, Ei = {
  class: "pim-definition-lead",
  "data-column": "lead"
}, Wi = {
  class: "pim-row-title",
  "data-column": "name"
}, Hi = { class: "pim-definition-meta" }, Ji = ["data-column"], Ki = {
  key: 0,
  class: "mono"
}, Gi = {
  class: "pim-definition-actions",
  "data-column": "actions"
}, Yi = ["id"], nt = /* @__PURE__ */ fe({
  __name: "DefinitionRow",
  props: /* @__PURE__ */ Ct({
    title: {},
    code: {},
    kind: {},
    usage: {},
    headClass: {},
    toggleClass: {},
    keepMounted: { type: Boolean },
    routeSection: {},
    routeId: {}
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(t) {
    const r = t, i = Nt(Cl, T(() => [
      ...r.code ? ["code"] : [],
      ...r.kind ? ["kind"] : []
    ])), n = Bt(t, "open"), o = Se(), m = Nt(Kt, void 0);
    function u($) {
      return !!r.routeSection && !!r.routeId && $ === r.routeSection + "/" + r.routeId;
    }
    ve(() => m?.selected.value, ($, O) => {
      u($) ? n.value = !0 : u(O) && (n.value = !1);
    }, { immediate: !0 });
    function p() {
      const $ = !n.value;
      n.value = $, r.routeSection && r.routeId && m?.choose(r.routeSection, r.routeId, $);
    }
    return ($, O) => (e(), s("section", Mi, [
      l("header", {
        class: Pe(["pim-definition-head", t.headClass])
      }, [
        h(Bi, {
          class: Pe(["pim-definition-toggle", t.toggleClass]),
          "aria-expanded": n.value,
          "aria-controls": n.value ? a(o) : void 0,
          onClick: p
        }, {
          default: C(() => [
            l("span", Ei, [
              h(a(de), {
                icon: "tabler:chevron-right",
                class: "pim-definition-chevron",
                "aria-hidden": "true"
              })
            ]),
            l("span", Wi, b(t.title), 1),
            l("span", Hi, [
              (e(!0), s(ee, null, se(a(i), (j) => (e(), s("span", {
                key: j,
                class: Pe("pim-definition-" + j),
                "data-column": j
              }, [
                j === "code" && t.code ? (e(), s("code", Ki, b(t.code), 1)) : j === "kind" && t.kind ? (e(), R(a(Ve), {
                  key: 1,
                  severity: "secondary",
                  value: t.kind
                }, null, 8, ["value"])) : j === "details" ? we($.$slots, "details", {}, void 0, void 0, 2) : j === "usage" ? we($.$slots, "usage", {}, () => [
                  ae(b(t.usage), 1)
                ], void 0, 3) : d("", !0)
              ], 10, Ji))), 128))
            ])
          ]),
          _: 3
        }, 8, ["class", "aria-expanded", "aria-controls"]),
        l("div", Gi, [
          we($.$slots, "actions")
        ])
      ], 2),
      h(bl, { name: "pim-expand" }, {
        default: C(() => [
          n.value || t.keepMounted ? Mt((e(), s("div", {
            key: 0,
            id: a(o),
            class: "pim-definition-body"
          }, [
            we($.$slots, "default")
          ], 8, Yi)), [
            [Et, n.value]
          ]) : d("", !0)
        ]),
        _: 3
      })
    ]));
  }
}), Zi = { class: "pim-chips pim-picker-chips" }, Qi = {
  key: 0,
  class: "muted"
}, Xi = {
  key: 0,
  class: "muted small"
}, es = {
  key: 0,
  class: "muted"
}, ts = {
  key: 0,
  class: "muted"
}, qe = /* @__PURE__ */ fe({
  __name: "ChipPicker",
  props: {
    modelValue: {},
    options: {},
    free: { type: Boolean },
    placeholder: {},
    disabled: { type: Boolean },
    dropdown: { type: Boolean },
    labelledby: {}
  },
  emits: ["update:modelValue"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = W("");
    function m(H) {
      return i.modelValue.includes(H);
    }
    function u(H) {
      i.disabled || !H || n("update:modelValue", m(H) ? i.modelValue.filter((M) => M !== H) : [...i.modelValue, H]);
    }
    function p() {
      const H = o.value.trim();
      if (!H || m(H)) {
        o.value = "";
        return;
      }
      n("update:modelValue", [...i.modelValue, H]), o.value = "";
    }
    function $(H) {
      n("update:modelValue", i.modelValue.filter((M) => M !== H));
    }
    const O = T(() => i.modelValue.map((H) => i.options?.find((M) => M.value === H) ?? { value: H }));
    function j(H) {
      const M = H.label ?? H.value;
      return H.detail ? M + " " + H.detail : M;
    }
    return (H, M) => (e(), s("div", Zi, [
      t.disabled ? (e(), s(ee, { key: 0 }, [
        (e(!0), s(ee, null, se(O.value, (L) => (e(), s("span", {
          key: L.value
        }, [
          ae(b(L.label ?? L.value) + " ", 1),
          L.detail ? (e(), s("small", Qi, b(L.detail), 1)) : d("", !0)
        ]))), 128)),
        t.modelValue.length ? d("", !0) : (e(), s("span", Xi, "None"))
      ], 64)) : t.options && (t.dropdown || t.options.length > 10) ? (e(), s(ee, { key: 1 }, [
        (e(!0), s(ee, null, se(O.value, (L) => (e(), s("span", {
          key: L.value,
          class: "row"
        }, [
          l("span", null, [
            ae(b(L.label ?? L.value) + " ", 1),
            L.detail ? (e(), s("small", es, b(L.detail), 1)) : d("", !0)
          ]),
          h(a(Q), {
            type: "button",
            "aria-label": "Remove " + j(L),
            onClick: (_) => $(L.value),
            size: "small",
            text: "",
            severity: "secondary"
          }, {
            default: C(() => [
              h(a(de), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])
        ]))), 128)),
        t.disabled ? d("", !0) : (e(), R(a(Oe), {
          key: 0,
          "model-value": null,
          placeholder: t.placeholder ?? "Add…",
          "aria-labelledby": t.labelledby,
          "aria-label": t.placeholder ?? "Add",
          "onUpdate:modelValue": M[0] || (M[0] = (L) => u(L)),
          class: "pim-chip-entry",
          options: t.options.filter((L) => !m(L.value)),
          "option-label": j,
          "option-value": "value",
          appendTo: "self"
        }, {
          option: C(({ option: L }) => [
            l("span", null, [
              ae(b(L.label ?? L.value) + " ", 1),
              L.detail ? (e(), s("small", ts, b(L.detail), 1)) : d("", !0)
            ])
          ]),
          _: 1
        }, 8, ["placeholder", "aria-labelledby", "aria-label", "options"]))
      ], 64)) : t.options ? (e(), s(ee, { key: 2 }, [
        h(a(Jt), {
          "model-value": t.modelValue.filter((L) => t.options.some((_) => _.value === L)),
          options: t.options.map((L) => ({ value: L.value, label: L.label ?? L.value })),
          "option-label": "label",
          "option-value": "value",
          multiple: "",
          disabled: t.disabled,
          "aria-labelledby": t.labelledby,
          "aria-label": t.placeholder ?? "Selected values",
          "onUpdate:modelValue": M[1] || (M[1] = (L) => n("update:modelValue", [...L, ...t.modelValue.filter((_) => !t.options.some((S) => S.value === _))]))
        }, null, 8, ["model-value", "options", "disabled", "aria-labelledby", "aria-label"]),
        (e(!0), s(ee, null, se(t.modelValue.filter((L) => !t.options.some((_) => _.value === L)), (L) => (e(), s("span", {
          key: L,
          class: "row"
        }, [
          ae(b(L), 1),
          h(a(Q), {
            type: "button",
            "aria-label": "Remove " + L,
            onClick: (_) => $(L),
            size: "small",
            text: "",
            severity: "secondary"
          }, {
            default: C(() => [
              h(a(de), { icon: "tabler:x" })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])
        ]))), 128))
      ], 64)) : (e(!0), s(ee, { key: 3 }, se(t.modelValue, (L) => (e(), s("span", {
        key: L,
        class: "row"
      }, [
        ae(b(L), 1),
        h(a(Q), {
          type: "button",
          "aria-label": "Remove " + L,
          onClick: (_) => $(L),
          size: "small",
          text: "",
          severity: "secondary"
        }, {
          default: C(() => [
            h(a(de), { icon: "tabler:x" })
          ]),
          _: 1
        }, 8, ["aria-label", "onClick"])
      ]))), 128)),
      t.free && !t.disabled ? (e(), R(a(Xe), {
        key: 4,
        modelValue: o.value,
        "onUpdate:modelValue": M[2] || (M[2] = (L) => o.value = L),
        type: "text",
        "aria-labelledby": t.labelledby,
        placeholder: t.placeholder ?? "Add…",
        onKeydown: ct(Be(p, ["prevent"]), ["enter"]),
        onBlur: p,
        class: "pim-chip-entry"
      }, null, 8, ["modelValue", "aria-labelledby", "placeholder", "onKeydown"])) : d("", !0)
    ]));
  }
}), ls = { key: 0 }, as = {
  key: 0,
  class: "pim-config-overrides"
}, is = {
  key: 1,
  class: "muted small"
}, ss = { key: 3 }, ns = ["schema", "config", "field-errors"], os = {
  key: 1,
  class: "muted small",
  role: "status"
}, Gt = /* @__PURE__ */ fe({
  __name: "ConfigForm",
  props: {
    schema: {},
    modelValue: {},
    disabled: { type: Boolean },
    problem: {},
    pluginId: {},
    refusal: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(t, { expose: r, emit: i }) {
    const n = t, o = i, m = W(), u = W(0), p = W("pending"), $ = T(() => {
      const A = n.schema.properties;
      return !A || typeof A != "object" ? n.schema : {
        ...n.schema,
        properties: Object.fromEntries(Object.entries(A).map(([V, q]) => [
          V,
          q && typeof q == "object" ? {
            ...q,
            title: Vt(n.schema, V)
          } : q
        ]))
      };
    }), O = T(() => n.refusal ?? (n.problem?.field ? { field: n.problem.field, message: /missing required property/i.test(n.problem.message) ? "A value is required." : n.problem.message } : void 0)), j = T(() => {
      const A = O.value;
      return A && Object.hasOwn($.value.properties ?? {}, A.field) ? { [A.field]: A.message } : {};
    }), H = T(() => Object.keys(j.value).length || n.disabled ? "" : n.refusal?.message ?? (n.problem ? "The saved settings don’t meet the plugin’s requirements. Update the configuration below." : "")), M = T(() => Object.entries(n.modelValue).map(([A, V]) => ({
      key: A,
      label: Vt(n.schema, A),
      value: V !== null && typeof V == "object" ? JSON.stringify(V) : mt(V)
    })));
    async function L() {
      p.value = "pending", p.value = await Wt("wc-schema-form") ? "ready" : "failed";
    }
    ve(() => n.disabled, (A) => {
      A || L();
    }, { immediate: !0 });
    function _() {
      return m.value?.reportValidity();
    }
    function S(A) {
      const V = A.detail, q = Object.entries(V.errors).some(([te, N]) => j.value[te] !== N);
      o("validity", V.valid, q);
    }
    function c() {
      u.value++, o("update:modelValue", {});
    }
    Xl(() => o("validity", !0, !1)), r({ reportValidity: _ });
    function w(A) {
      const V = A.detail;
      V && typeof V == "object" && !Array.isArray(V) && o("update:modelValue", V);
    }
    return (A, V) => (e(), s(ee, null, [
      H.value ? (e(), R(a(je), {
        key: 0,
        severity: "warn",
        role: "alert"
      }, {
        default: C(() => [
          ae(b(H.value), 1)
        ]),
        _: 1
      })) : d("", !0),
      t.problem ? (e(), R(ze, {
        key: 1,
        class: "small pim-error-code pim-ia-disclosure",
        label: "Technical details"
      }, {
        default: C(() => [
          t.pluginId ? (e(), s("p", ls, [
            V[0] || (V[0] = ae("Plugin ", -1)),
            l("code", null, b(t.pluginId), 1)
          ])) : d("", !0),
          l("p", null, b(t.problem.message), 1)
        ]),
        _: 1
      })) : d("", !0),
      t.disabled ? (e(), s(ee, { key: 2 }, [
        M.value.length ? (e(), s("dl", as, [
          (e(!0), s(ee, null, se(M.value, (q) => (e(), s(ee, {
            key: q.key
          }, [
            l("dt", null, b(q.label), 1),
            l("dd", null, b(q.value), 1)
          ], 64))), 128))
        ])) : (e(), s("span", is, "No overrides"))
      ], 64)) : (e(), s("div", ss, [
        p.value === "ready" ? (e(), s("wc-schema-form", {
          key: u.value,
          ref_key: "widget",
          ref: m,
          "allow-unset": "",
          schema: JSON.stringify($.value),
          config: JSON.stringify(t.modelValue),
          "field-errors": JSON.stringify(j.value),
          onConfigChanged: w,
          onValidityChanged: S
        }, null, 40, ns)) : p.value === "pending" ? (e(), s("span", os, "Configuration form is loading.")) : (e(), R(a(je), {
          key: 2,
          role: "alert",
          severity: "error"
        }, {
          default: C(() => [
            V[2] || (V[2] = ae("Configuration form could not be loaded. ", -1)),
            h(a(Q), {
              type: "button",
              onClick: L,
              severity: "secondary",
              outlined: "",
              size: "small"
            }, {
              default: C(() => [...V[1] || (V[1] = [
                ae("Retry", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        })),
        t.problem ? d("", !0) : (e(), R(a(Q), {
          key: 3,
          type: "button",
          onClick: c,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: C(() => [
            h(a(de), {
              icon: "tabler:restore",
              "aria-hidden": "true"
            }),
            V[3] || (V[3] = ae(" Reset overrides", -1))
          ]),
          _: 1
        }))
      ]))
    ], 64));
  }
}), ds = { key: 0 }, rs = /* @__PURE__ */ fe({
  __name: "DefaultValue",
  props: {
    attribute: {},
    type: {},
    disabled: { type: Boolean }
  },
  emits: ["change"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = T(() => {
      const $ = i.type?.form;
      let O = { type: "string" };
      return $ === "bool" ? O = { type: "boolean" } : $ === "int" ? O = { type: "integer" } : $ === "dec" ? O = { type: "string", pattern: "^-?\\d+(\\.\\d+)?$", description: "Exact number, for example 12.50." } : $ === "quantity" ? O = { type: "object", required: ["value", "unit"], properties: { value: { type: "string", title: "Amount" }, unit: { type: "string", title: "Unit", enum: Object.keys(i.attribute.config?.units ?? {}) } }, additionalProperties: !1 } : $ === "record" ? O = { type: "object", additionalProperties: !0 } : $ === "ref" && (O = { type: "object", required: ["ref"], properties: { ref: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 2, description: `Reference kind (${i.type?.target ?? "link kind"}) and identity.` } }, additionalProperties: !1 }), (i.attribute.cardinality ?? "one") !== "one" && (O = { type: "array", items: O, uniqueItems: i.attribute.cardinality === "set" }), { type: "object", properties: { value: { ...O, title: "Default value" } } };
    });
    function m($) {
      return $ && typeof $ == "object" && "m" in $ && "e" in $ ? Lt($) : $;
    }
    function u($) {
      return i.type?.form === "dec" ? m($) : i.type?.form === "quantity" && $ && typeof $ == "object" && "v" in $ && "u" in $ ? { value: m($.v), unit: $.u } : $;
    }
    const p = T(() => i.attribute.default === void 0 ? {} : { value: Array.isArray(i.attribute.default) ? i.attribute.default.map(u) : u(i.attribute.default) });
    return ($, O) => t.disabled ? (e(), s("span", ds, b(t.attribute.default == null ? "No default" : a(mt)(t.attribute.default)), 1)) : (e(), R(Gt, {
      key: 1,
      schema: o.value,
      "model-value": p.value,
      "onUpdate:modelValue": O[0] || (O[0] = (j) => n("change", j.value))
    }, null, 8, ["schema", "model-value"]));
  }
}), us = { class: "pim-stack" }, cs = {
  key: 0,
  class: "pim-ia-action"
}, ps = {
  key: 1,
  class: "form pim-card-body pad muted"
}, ms = { class: "pim-bsection-head pim-list-header" }, vs = { class: "small muted" }, fs = { class: "row pim-list-actions" }, gs = { class: "pim-fields" }, bs = { class: "pim-f pim-w-third" }, ys = { class: "pim-f-label" }, hs = ["id"], ks = { class: "pim-f pim-w-third" }, _s = { class: "pim-f-label" }, ws = ["id"], $s = {
  key: 0,
  class: "pim-f pim-w-third"
}, Cs = { class: "pim-f-label" }, xs = ["id"], Vs = {
  key: 1,
  class: "pim-f pim-w-full muted small"
}, Ss = {
  key: 2,
  class: "pim-f pim-w-full muted small"
}, Us = {
  key: 3,
  class: "pim-f pim-w-third"
}, Os = { class: "pim-f-label" }, As = ["id"], js = { class: "pim-f pim-w-third" }, Ps = { class: "pim-f-label" }, Rs = ["id"], Is = { class: "pim-f pim-w-half" }, Ts = { class: "pim-f-label" }, qs = ["id"], Ds = ["aria-labelledby"], Ns = { class: "pim-f-label" }, Fs = ["id"], zs = ["aria-labelledby"], Ls = { class: "pim-f-label" }, Bs = ["id"], Ms = { class: "pim-fields" }, Es = { class: "pim-f pim-w-third" }, Ws = { class: "pim-f-label" }, Hs = ["for"], Js = {
  key: 0,
  class: "pim-f-note"
}, Ks = { class: "pim-f pim-w-third" }, Gs = { class: "pim-f-label" }, Ys = ["id"], Zs = { class: "pim-f pim-w-half" }, Qs = { class: "pim-f-label" }, Xs = ["for"], en = { class: "row" }, tn = {
  key: 0,
  class: "pim-f pim-w-full"
}, ln = { class: "pim-f-label" }, an = ["id"], sn = ["aria-labelledby"], nn = ["id"], on = {
  key: 0,
  class: "row end"
}, dn = { class: "pim-ia-dialog-head" }, rn = {
  tabindex: "-1",
  autofocus: ""
}, un = { class: "pim-source-permissions" }, cn = ["id"], pn = { class: "dialog-actions pim-group-dialog-actions" }, mn = /* @__PURE__ */ fe({
  __name: "BuilderFields",
  props: /* @__PURE__ */ Ct({
    draft: {},
    schema: {},
    options: {}
  }, {
    family: { default: "" },
    familyModifiers: {}
  }),
  emits: /* @__PURE__ */ Ct(["remove", "layout"], ["update:family"]),
  setup(t, { emit: r }) {
    const i = t, n = Bt(t, "family"), o = r, m = $t.map((z) => z.value), u = [{ value: "one", label: "Single value" }, { value: "list", label: "Ordered list" }, { value: "set", label: "Unique set" }], p = T(() => Je(i.schema)), $ = T(() => i.draft.aspects ?? []), O = T(() => (i.draft.families ?? []).filter((z) => z.code !== "generic"));
    ve(O, (z) => {
      n.value && !z.some((B) => B.code === n.value) && (n.value = "");
    }, { immediate: !0 });
    const j = T(() => [{ value: "", label: "All families" }, ...O.value.map((z) => ({ value: z.code, label: Y(z.code) }))]), H = T(() => {
      const z = O.value.find((B) => B.code === n.value);
      return z ? $.value.filter((B) => z.aspects?.includes(B.namespace)) : $.value;
    }), M = T(() => (i.draft.dimensions ?? []).map((z) => ({ value: z.name, label: Y(z.name) }))), L = T(() => (i.draft.vocabularies ?? []).map((z) => z.code)), _ = T(() => (i.draft.sources ?? []).map((z) => ({ value: z.id, label: Y(z.id) }))), S = T(() => [...i.options.types].sort((z, B) => z.form.localeCompare(B.form)).map((z) => ({ value: z.id, label: ut(z) })));
    function c(z) {
      return i.options.types.find((B) => B.id === z.type);
    }
    function w(z) {
      return c(z)?.target === "term";
    }
    function A(z) {
      return c(z)?.target === "asset";
    }
    function V(z) {
      const B = c(z);
      return !!B && B.form === "ref" && !B.target;
    }
    const q = T(() => $l(i.draft.families)), te = { none: "None", key: "Exact match", number: "Number range", text: "Text search" }, N = W({}), ne = Se(), xe = /* @__PURE__ */ new WeakMap();
    let $e = 0;
    function oe(z, B) {
      if (B.id !== void 0) return z + "." + B.id;
      const E = ea(B);
      let x = xe.get(E);
      return x === void 0 && (x = ++$e, xe.set(E, x)), z + ".draft-" + x;
    }
    function X(z, B, E) {
      return ne + "-" + oe(z, B) + "-" + E;
    }
    function K(z, B) {
      z.type = B;
      const E = c(z);
      if (E && z.index && !E.indexes.includes(z.index) && delete z.index, w(z) || delete z.vocabulary, A(z) && delete z.default, !V(z) && z.config && "target" in z.config) {
        const { target: x, ...pe } = z.config;
        z.config = Object.keys(pe).length ? pe : void 0, z.config || delete z.config;
      }
    }
    function I(z, B) {
      Object.keys(B).length ? z.config = B : delete z.config;
    }
    function f(z, B) {
      const E = { ...z.config ?? {} };
      B ? E.target = B : delete E.target, I(z, E);
    }
    function k(z, B) {
      B.length ? z.scope = B : delete z.scope, B.length || delete z.index_contexts;
    }
    function J(z, B, E) {
      E === void 0 || E === "" || E === !1 && B !== "default" ? delete z[B] : z[B] = E;
    }
    function F(z) {
      return z.index_contexts ?? [];
    }
    function g(z) {
      return (i.draft.dimensions ?? []).find((B) => B.name === z)?.members ?? [];
    }
    function D(z) {
      const B = {};
      for (const x of z.scope ?? []) B[x] = g(x)[0] ?? "";
      (z.index_contexts ?? (z.index_contexts = [])).push(B);
    }
    const U = W(), le = T(() => U.value ? Y(U.value.namespace) + " settings" : "");
    async function G(z, B, E, x) {
      const pe = z.currentTarget, Z = pe.parentElement;
      wt(B, E, x), await Fe(), (pe.isConnected ? pe : Z?.querySelector("button"))?.focus({ preventScroll: !0 });
    }
    function Ce(z) {
      (i.draft.aspects ??= []).push({ namespace: z, attributes: [] });
    }
    function ke(z) {
      U.value = void 0;
      const B = $.value.indexOf(z);
      B >= 0 && $.value.splice(B, 1), i.schema.declaration.aspects?.some((E) => E.namespace === z.namespace) && o("remove", "aspects", z.namespace);
    }
    function Re(z, B) {
      const E = i.options.types.find((pe) => pe.id === "kickside.pim.types:text") ?? i.options.types[0], x = { code: B, type: E?.id ?? "" };
      (z.attributes ??= []).push(x), N.value[oe(z.namespace, x)] = !0;
    }
    function Ke(z, B) {
      const E = z.attributes ?? [], x = E.indexOf(B);
      x >= 0 && E.splice(x, 1);
      const pe = B.id === void 0 ? void 0 : i.schema.declaration.aspects?.find((Z) => Z.namespace === z.namespace)?.attributes?.find((Z) => Z.id === B.id);
      pe && o("remove", "attributes", z.namespace + "." + pe.code);
    }
    return (z, B) => (e(), s("div", us, [
      O.value.length || p.value && !n.value || $.value.length ? (e(), s("div", cs, [
        O.value.length ? (e(), R(a(Oe), {
          key: 0,
          modelValue: n.value,
          "onUpdate:modelValue": B[0] || (B[0] = (E) => n.value = E),
          class: "pim-family-filter",
          "aria-label": "Show fields for a family",
          placeholder: "All families",
          options: j.value,
          "option-label": "label",
          "option-value": "value",
          "append-to": "self"
        }, null, 8, ["modelValue", "options"])) : d("", !0),
        p.value && !n.value ? (e(), R(He, {
          key: 1,
          label: "Field group name",
          action: "Add field group",
          "from-name": "",
          regular: "",
          existing: $.value.map((E) => E.namespace),
          onAdd: Ce
        }, null, 8, ["existing"])) : d("", !0),
        $.value.length ? (e(), R(a(Q), {
          key: 2,
          label: "Open form layout",
          type: "button",
          text: "",
          size: "small",
          onClick: B[1] || (B[1] = (E) => o("layout"))
        })) : d("", !0)
      ])) : d("", !0),
      n.value && !H.value.length ? (e(), s("p", ps, "This family has no field groups yet. Open the family to choose which groups it uses.")) : d("", !0),
      (e(!0), s(ee, null, se(H.value, (E) => (e(), R(st, {
        key: E.namespace,
        count: E.attributes?.length ?? 0,
        columns: ["kind", "details"],
        "show-actions": p.value
      }, {
        head: C(() => [
          l("header", ms, [
            l("div", null, [
              l("h3", null, b(a(Y)(E.namespace)), 1),
              l("p", vs, b(q.value.get(E.namespace) ?? "Unused by families"), 1)
            ]),
            l("div", fs, [
              p.value ? (e(), R(He, {
                key: 0,
                label: "Field name",
                action: "Add field",
                "from-name": "",
                existing: E.attributes?.map((x) => x.code),
                onAdd: (x) => Re(E, x)
              }, null, 8, ["existing", "onAdd"])) : d("", !0),
              h(a(Q), {
                type: "button",
                "aria-label": a(Y)(E.namespace) + " settings",
                title: a(Y)(E.namespace) + " settings",
                "aria-haspopup": "dialog",
                severity: "secondary",
                text: "",
                size: "small",
                onClick: (x) => U.value = E
              }, {
                default: C(() => [
                  h(a(de), {
                    icon: "tabler:settings",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "title", "onClick"])
            ])
          ])
        ]),
        default: C(() => [
          (e(!0), s(ee, null, se(E.attributes ?? [], (x, pe) => (e(), R(nt, {
            "route-section": "fields",
            "route-id": x.id === void 0 ? void 0 : oe(E.namespace, x),
            key: oe(E.namespace, x),
            open: N.value[oe(E.namespace, x)],
            "onUpdate:open": (Z) => N.value[oe(E.namespace, x)] = Z,
            title: a(Y)(x.code),
            kind: a(ut)(c(x)),
            class: "pim-attr",
            "head-class": "pim-attr-row",
            "toggle-class": "field-toggle"
          }, Ae({
            details: C(() => [
              x.cardinality && x.cardinality !== "one" ? (e(), R(a(Ve), {
                key: 0,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: C(() => [
                  ae(b(u.find((Z) => Z.value === x.cardinality)?.label), 1)
                ]),
                _: 2
              }, 1024)) : d("", !0),
              x.scope?.length ? (e(), R(a(Ve), {
                key: 1,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: C(() => [
                  ae("per " + b(x.scope.map(a(Y)).join(", ")), 1)
                ]),
                _: 2
              }, 1024)) : d("", !0),
              x.index && x.index !== "none" ? (e(), R(a(Ve), {
                key: 2,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: C(() => [
                  ae(b(te[x.index] || "Filterable"), 1)
                ]),
                _: 2
              }, 1024)) : d("", !0),
              x.unique ? (e(), R(a(Ve), {
                key: 3,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: C(() => [...B[7] || (B[7] = [
                  ae("unique", -1)
                ])]),
                _: 1
              })) : d("", !0)
            ]),
            default: C(() => [
              l("div", gs, [
                l("div", bs, [
                  l("div", ys, [
                    l("label", {
                      id: X(E.namespace, x, "type")
                    }, "Type", 8, hs)
                  ]),
                  h(a(Oe), {
                    disabled: !p.value,
                    "aria-labelledby": X(E.namespace, x, "type"),
                    "model-value": x.type,
                    options: S.value,
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self",
                    "onUpdate:modelValue": (Z) => K(x, Z)
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                l("div", ks, [
                  l("div", _s, [
                    l("label", {
                      id: X(E.namespace, x, "values")
                    }, "Values", 8, ws)
                  ]),
                  h(a(Oe), {
                    disabled: !p.value,
                    "aria-labelledby": X(E.namespace, x, "values"),
                    "model-value": x.cardinality ?? "one",
                    options: u,
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self",
                    "onUpdate:modelValue": (Z) => J(x, "cardinality", Z === "one" ? void 0 : Z)
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue"])
                ]),
                w(x) ? (e(), s("div", $s, [
                  l("div", Cs, [
                    l("label", {
                      id: X(E.namespace, x, "vocabulary")
                    }, "Vocabulary", 8, xs)
                  ]),
                  h(a(Oe), {
                    disabled: !p.value,
                    "aria-labelledby": X(E.namespace, x, "vocabulary"),
                    "model-value": x.vocabulary ?? "",
                    "onUpdate:modelValue": (Z) => J(x, "vocabulary", Z),
                    options: [{ value: "", label: "Choose…" }, ...L.value.map((Z) => ({ value: Z, label: a(Y)(Z) }))],
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue", "options"])
                ])) : d("", !0),
                A(x) ? (e(), s("p", Vs, "Choose the media types and file size this field accepts. Catalog readers can access attached files.")) : c(x)?.form === "ref" && !w(x) ? (e(), s("p", Ss, b(V(x) ? "A link points to something managed by an installed plugin." : "A product reference points to another product in this catalog."), 1)) : d("", !0),
                V(x) ? (e(), s("div", Us, [
                  l("div", Os, [
                    l("label", {
                      id: X(E.namespace, x, "link")
                    }, "Link destination", 8, As),
                    B[8] || (B[8] = l("span", { class: "pim-f-note" }, "choose what the field can point to", -1))
                  ]),
                  h(a(Oe), {
                    disabled: !p.value,
                    "aria-labelledby": X(E.namespace, x, "link"),
                    "model-value": x.config?.target ?? "",
                    "onUpdate:modelValue": (Z) => f(x, Z),
                    options: [{ value: "", label: "Choose…" }, ...t.options.link_kinds.map((Z) => ({ value: Z.kind, label: a(me)(Z.title, "Link kind") }))],
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue", "options"])
                ])) : d("", !0),
                l("div", js, [
                  l("div", Ps, [
                    l("label", {
                      id: X(E.namespace, x, "width")
                    }, "Width", 8, Rs),
                    B[9] || (B[9] = l("span", { class: "pim-f-note" }, "of a form row", -1))
                  ]),
                  h(a(Jt), {
                    disabled: !p.value,
                    "aria-labelledby": X(E.namespace, x, "width"),
                    "model-value": a(zt)(t.schema, E.namespace, x),
                    options: a(m),
                    "allow-empty": !1,
                    "onUpdate:modelValue": (Z) => x.width = Z
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                l("div", Is, [
                  l("div", Ts, [
                    l("label", {
                      id: X(E.namespace, x, "scope")
                    }, "Varies per", 8, qs),
                    B[10] || (B[10] = l("span", { class: "pim-f-note" }, "dimensions the value depends on", -1))
                  ]),
                  h(qe, {
                    disabled: !p.value,
                    labelledby: X(E.namespace, x, "scope"),
                    "model-value": x.scope ?? [],
                    options: M.value,
                    "onUpdate:modelValue": (Z) => k(x, Z)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                A(x) ? d("", !0) : (e(), s("div", {
                  key: 4,
                  class: "pim-f pim-w-half",
                  role: "group",
                  "aria-labelledby": X(E.namespace, x, "default")
                }, [
                  l("div", Ns, [
                    l("label", {
                      id: X(E.namespace, x, "default")
                    }, "Default", 8, Fs),
                    B[11] || (B[11] = l("span", { class: "pim-f-note" }, "when no value is set", -1))
                  ]),
                  h(rs, {
                    disabled: !p.value,
                    attribute: x,
                    type: c(x),
                    onChange: (Z) => J(x, "default", Z)
                  }, null, 8, ["disabled", "attribute", "type", "onChange"])
                ], 8, Ds)),
                c(x)?.config_schema ? (e(), s("div", {
                  key: 5,
                  class: "pim-f pim-w-full",
                  role: "group",
                  "aria-labelledby": X(E.namespace, x, "config")
                }, [
                  l("div", Ls, [
                    l("label", {
                      id: X(E.namespace, x, "config")
                    }, "Type configuration", 8, Bs)
                  ]),
                  h(Gt, {
                    disabled: !p.value,
                    schema: c(x).config_schema,
                    "model-value": x.config ?? {},
                    "onUpdate:modelValue": (Z) => I(x, Z)
                  }, null, 8, ["disabled", "schema", "model-value", "onUpdate:modelValue"])
                ], 8, zs)) : d("", !0)
              ]),
              h(ze, {
                class: "pim-field-advanced pim-ia-disclosure",
                label: "Advanced"
              }, {
                default: C(() => [
                  l("div", Ms, [
                    l("div", Es, [
                      l("div", Ws, [
                        l("label", {
                          for: X(E.namespace, x, "code")
                        }, "Integration key", 8, Hs),
                        x.id !== void 0 ? (e(), s("span", Js, "renaming keeps stored values")) : d("", !0)
                      ]),
                      h(a(Xe), {
                        disabled: !p.value,
                        id: X(E.namespace, x, "code"),
                        type: "text",
                        value: x.code,
                        onInput: (Z) => x.code = Z.target.value,
                        class: "mono"
                      }, null, 8, ["disabled", "id", "value", "onInput"])
                    ]),
                    l("div", Ks, [
                      l("div", Gs, [
                        l("label", {
                          id: X(E.namespace, x, "index")
                        }, "Search and filters", 8, Ys),
                        B[12] || (B[12] = l("span", { class: "pim-f-note" }, "choose how this field can be matched", -1))
                      ]),
                      h(a(Oe), {
                        disabled: !p.value,
                        "aria-labelledby": X(E.namespace, x, "index"),
                        "model-value": x.index ?? "none",
                        options: (c(x)?.indexes ?? ["none"]).map((Z) => ({ value: Z, label: te[Z] || a(Y)(Z) })),
                        "option-label": "label",
                        "option-value": "value",
                        appendTo: "self",
                        "onUpdate:modelValue": (Z) => J(x, "index", Z === "none" ? void 0 : Z)
                      }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                    ]),
                    l("div", Zs, [
                      l("div", Qs, [
                        l("label", {
                          for: X(E.namespace, x, "unique")
                        }, "Unique", 8, Xs),
                        B[13] || (B[13] = l("span", { class: "pim-f-note" }, "one holder per value, catalog wide", -1))
                      ]),
                      l("div", en, [
                        h(a(pt), {
                          "input-id": X(E.namespace, x, "unique"),
                          "model-value": x.unique === !0,
                          disabled: !p.value || !!x.scope?.length || (x.cardinality ?? "one") !== "one",
                          "onUpdate:modelValue": (Z) => J(x, "unique", Z)
                        }, null, 8, ["input-id", "model-value", "disabled", "onUpdate:modelValue"]),
                        l("span", null, b(x.unique ? "Yes" : "No"), 1)
                      ])
                    ]),
                    (x.scope?.length ?? 0) > 0 && x.index && x.index !== "none" ? (e(), s("div", tn, [
                      l("div", ln, [
                        l("label", {
                          id: X(E.namespace, x, "contexts")
                        }, "Filterable combinations", 8, an),
                        B[14] || (B[14] = l("span", { class: "pim-f-note" }, "which combinations get an index", -1))
                      ]),
                      l("div", {
                        class: "pim-contexts",
                        role: "group",
                        "aria-labelledby": X(E.namespace, x, "contexts")
                      }, [
                        (e(!0), s(ee, null, se(F(x), (Z, re) => (e(), s("div", {
                          key: re,
                          class: "pim-context-row"
                        }, [
                          (e(!0), s(ee, null, se(x.scope, (ye) => (e(), s("div", {
                            key: ye,
                            class: "pim-context-field"
                          }, [
                            l("span", {
                              id: X(E.namespace, x, "context-" + re + "-" + ye),
                              class: "small muted"
                            }, b(a(Y)(ye)), 9, nn),
                            h(a(Oe), {
                              disabled: !p.value,
                              "aria-labelledby": X(E.namespace, x, "context-" + re + "-" + ye),
                              "model-value": Z[ye] ?? "",
                              options: g(ye),
                              class: "narrow",
                              appendTo: "self",
                              "onUpdate:modelValue": (De) => Z[ye] = De
                            }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                          ]))), 128)),
                          p.value ? (e(), R(a(Q), {
                            key: 0,
                            type: "button",
                            "aria-label": "Remove context",
                            onClick: (ye) => F(x).splice(re, 1),
                            text: "",
                            severity: "secondary",
                            size: "small"
                          }, {
                            default: C(() => [
                              h(a(de), { icon: "tabler:x" })
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : d("", !0)
                        ]))), 128)),
                        p.value ? (e(), R(a(Q), {
                          key: 0,
                          type: "button",
                          onClick: (Z) => D(x),
                          severity: "secondary",
                          outlined: "",
                          size: "small"
                        }, {
                          default: C(() => [
                            h(a(de), {
                              icon: "tabler:plus",
                              "aria-hidden": "true"
                            }),
                            B[15] || (B[15] = ae(" Add context", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : d("", !0)
                      ], 8, sn)
                    ])) : d("", !0)
                  ])
                ]),
                _: 2
              }, 1024),
              p.value ? (e(), s("div", on, [
                h(a(Q), {
                  type: "button",
                  onClick: (Z) => Ke(E, x),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: C(() => [
                    h(a(de), { icon: "tabler:trash" }),
                    B[16] || (B[16] = ae(" Remove field", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ])) : d("", !0)
            ]),
            _: 2
          }, [
            p.value ? {
              name: "actions",
              fn: C(() => [
                pe > 0 ? (e(), R(a(Q), {
                  key: 0,
                  type: "button",
                  "aria-label": "Move " + a(Y)(x.code) + " earlier",
                  onClick: (Z) => G(Z, E.attributes, pe, pe - 1),
                  text: "",
                  size: "small",
                  severity: "secondary"
                }, {
                  default: C(() => [
                    h(a(de), {
                      icon: "tabler:arrow-up",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : d("", !0),
                pe < (E.attributes?.length ?? 0) - 1 ? (e(), R(a(Q), {
                  key: 1,
                  type: "button",
                  class: "pim-move-later",
                  "aria-label": "Move " + a(Y)(x.code) + " later",
                  onClick: (Z) => G(Z, E.attributes, pe, pe + 1),
                  text: "",
                  size: "small",
                  severity: "secondary"
                }, {
                  default: C(() => [
                    h(a(de), {
                      icon: "tabler:arrow-down",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : d("", !0)
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["route-id", "open", "onUpdate:open", "title", "kind"]))), 128))
        ]),
        _: 2
      }, 1032, ["count", "show-actions"]))), 128)),
      h(xt, {
        visible: !!U.value,
        label: le.value,
        onClose: B[6] || (B[6] = (E) => U.value = void 0)
      }, {
        default: C(() => [
          U.value ? (e(), s("section", {
            key: 0,
            class: "pim-ia-dialog",
            onKeydown: B[5] || (B[5] = ct(Be((E) => U.value = void 0, ["prevent"]), ["esc"]))
          }, [
            l("header", dn, [
              l("h2", rn, b(le.value), 1)
            ]),
            l("div", un, [
              l("label", {
                id: a(ne) + "-writers"
              }, "Sources allowed to write", 8, cn),
              h(a(kl), {
                disabled: !p.value,
                "aria-labelledby": a(ne) + "-writers",
                "model-value": U.value.write?.sources ?? [],
                options: _.value,
                "option-label": "label",
                "option-value": "value",
                placeholder: "Any source",
                "append-to": "self",
                "onUpdate:modelValue": B[2] || (B[2] = (E) => U.value.write = { sources: E })
              }, null, 8, ["disabled", "aria-labelledby", "model-value", "options"])
            ]),
            l("footer", pn, [
              p.value ? (e(), R(a(Q), {
                key: 0,
                type: "button",
                label: "Remove field group",
                severity: "danger",
                text: "",
                onClick: B[3] || (B[3] = (E) => ke(U.value))
              })) : d("", !0),
              h(a(Q), {
                type: "button",
                label: "Done",
                severity: "secondary",
                outlined: "",
                onClick: B[4] || (B[4] = (E) => U.value = void 0)
              })
            ])
          ], 32)) : d("", !0)
        ]),
        _: 1
      }, 8, ["visible", "label"])
    ]));
  }
}), vn = { class: "muted small" }, fn = { class: "pim-aspect" }, gn = {
  key: 0,
  class: "small muted"
}, bn = { class: "pim-fields" }, yn = { class: "pim-f pim-w-full" }, hn = { class: "pim-f-label" }, kn = ["id"], _n = { class: "pim-f-label" }, wn = ["id"], $n = /* @__PURE__ */ fe({
  __name: "BuilderDimensions",
  props: {
    draft: {},
    schema: {}
  },
  emits: ["remove"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = T(() => Je(i.schema)), m = T(() => i.draft.dimensions ?? []), u = Se();
    function p(_, S) {
      return u + "-" + _.name + "-" + S;
    }
    function $(_) {
      (i.draft.dimensions ??= []).push({ name: _, members: [] });
    }
    function O(_) {
      const S = [];
      for (const c of i.draft.aspects ?? []) for (const w of c.attributes ?? []) w.scope?.includes(_.name) && S.push(`${Y(w.code)} (${Y(c.namespace)})`);
      for (const c of i.draft.families ?? []) for (const w of c.requirements ?? []) w.context && _.name in w.context && S.push(`${Y(w.id)} (${Y(c.code)})`);
      return S;
    }
    function j(_) {
      O(_).length || (m.value.splice(m.value.indexOf(_), 1), i.schema.declaration.dimensions?.some((S) => S.name === _.name) && n("remove", "dimensions", _.name));
    }
    function H(_, S) {
      if (_.members = S, _.fallback)
        for (const c of Object.keys(_.fallback)) S.includes(c) || delete _.fallback[c];
    }
    function M(_, S) {
      return _.fallback?.[S] ?? [];
    }
    function L(_, S, c) {
      const w = { ..._.fallback ?? {} };
      c.length ? w[S] = c : delete w[S], Object.keys(w).length ? _.fallback = w : delete _.fallback;
    }
    return (_, S) => (e(), R(st, {
      count: m.value.length,
      columns: ["details", "usage"]
    }, Ae({
      default: C(() => [
        (e(!0), s(ee, null, se(m.value, (c) => (e(), R(nt, {
          "route-section": "dimensions",
          "route-id": c.name,
          title: a(Y)(c.name),
          key: c.name,
          usage: O(c).length ? "Used in " + O(c).length + " places" : "Unused"
        }, Ae({
          details: C(() => [
            l("span", vn, b(c.members.map(a(Y)).join(", ") || "No allowed values"), 1)
          ]),
          default: C(() => [
            l("div", fn, [
              O(c).length ? (e(), s("p", gn, "Used by " + b(O(c).join(", ")), 1)) : d("", !0),
              l("div", bn, [
                l("div", yn, [
                  l("div", hn, [
                    l("label", {
                      id: p(c, "members")
                    }, "Allowed values", 8, kn),
                    S[0] || (S[0] = l("span", { class: "pim-f-note" }, "for example, English and French for Language", -1))
                  ]),
                  h(qe, {
                    disabled: !o.value,
                    labelledby: p(c, "members"),
                    "model-value": c.members,
                    free: "",
                    placeholder: "add member",
                    "onUpdate:modelValue": (w) => H(c, w)
                  }, null, 8, ["disabled", "labelledby", "model-value", "onUpdate:modelValue"])
                ]),
                (e(!0), s(ee, null, se(c.members, (w) => (e(), s("div", {
                  key: w,
                  class: "pim-f pim-w-half"
                }, [
                  l("div", _n, [
                    l("label", {
                      id: p(c, "fallback-" + encodeURIComponent(w))
                    }, b(w) + " falls back to", 9, wn),
                    S[1] || (S[1] = l("span", { class: "pim-f-note" }, "in order, when it has no value", -1))
                  ]),
                  h(qe, {
                    disabled: !o.value,
                    labelledby: p(c, "fallback-" + encodeURIComponent(w)),
                    "model-value": M(c, w),
                    options: c.members.filter((A) => A !== w).map((A) => ({ value: A })),
                    "onUpdate:modelValue": (A) => L(c, w, A)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]))), 128))
              ])
            ])
          ]),
          _: 2
        }, [
          o.value ? {
            name: "actions",
            fn: C(() => [
              h(a(Q), {
                type: "button",
                disabled: O(c).length > 0,
                "aria-label": "Remove " + a(Y)(c.name),
                title: O(c).length ? "Take the dimension off these first" : "",
                onClick: (w) => j(c),
                text: "",
                severity: "secondary",
                size: "small"
              }, {
                default: C(() => [
                  h(a(de), { icon: "tabler:trash" })
                ]),
                _: 1
              }, 8, ["disabled", "aria-label", "title", "onClick"])
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["route-id", "title", "usage"]))), 128))
      ]),
      _: 2
    }, [
      o.value ? {
        name: "add",
        fn: C(() => [
          h(He, {
            label: "Dimension name",
            "from-name": "",
            action: "Add dimension",
            existing: m.value.map((c) => c.name),
            onAdd: $
          }, {
            default: C(() => [...S[2] || (S[2] = [
              l("span", { class: "muted small" }, "A dimension lets a value differ per member, with fallbacks between members.", -1)
            ])]),
            _: 1
          }, 8, ["existing"])
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["count"]));
  }
}), Cn = { class: "muted small" }, xn = { class: "pim-aspect" }, Vn = { class: "row small" }, Sn = {
  key: 1,
  class: "muted small"
}, Un = {
  key: 2,
  class: "pim-stack tight pim-terms"
}, On = {
  key: 0,
  class: "muted small"
}, An = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, jn = {
  key: 3,
  class: "pim-responsive-table"
}, Pn = {
  class: "pim-grid compact",
  "aria-label": "Vocabulary terms"
}, Rn = { key: 0 }, In = { key: 1 }, Tn = {
  key: 0,
  class: "muted"
}, qn = {
  key: 1,
  class: "num"
}, Dn = {
  role: "list",
  class: "pim-stacked-list",
  "aria-label": "Vocabulary terms"
}, Nn = {
  key: 0,
  class: "pim-stacked-meta muted small"
}, Fn = {
  key: 4,
  class: "muted small"
}, zn = { class: "row wrap" }, Ln = {
  key: 5,
  class: "row wrap pim-add-row"
}, Bn = {
  key: 0,
  class: "pim-config-overrides"
}, Mn = /* @__PURE__ */ fe({
  __name: "BuilderVocabularies",
  props: {
    catalogId: {},
    draft: {},
    schema: {}
  },
  emits: ["remove"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}(?![\s\S])/, m = T(() => Je(i.schema)), u = T(() => i.schema.access.admin && i.schema.access.write), p = T(() => i.draft.vocabularies ?? []);
    function $(K) {
      (i.draft.vocabularies ??= []).push({ code: K });
    }
    function O(K) {
      p.value.splice(p.value.indexOf(K), 1), i.schema.declaration.vocabularies?.some((I) => I.code === K.code) && n("remove", "vocabularies", K.code);
    }
    function j(K) {
      return !!i.schema.vocabularies[K];
    }
    const H = W({}), M = W({}), L = W({}), _ = W({}), S = W({}), c = W({}), w = W({}), A = W({});
    function V(K) {
      return !!(S.value[K] || c.value[K]);
    }
    async function q(K, I) {
      S.value[K] = !0, delete w.value[K];
      try {
        const f = await he.termsPage(i.catalogId, K, I);
        M.value[K] = f.terms, _.value[K] = I, L.value[K] = f.next;
        const k = N(K);
        f.terms.some((J) => J.retired && J.code === k.parent) && (k.parent = "");
      } catch (f) {
        w.value[K] = { errors: [Le(f, "Could not load terms.")], read: { after: I } };
      } finally {
        S.value[K] = !1;
      }
    }
    function te(K) {
      H.value[K] = !H.value[K], H.value[K] && !V(K) && !M.value[K] && !w.value[K] && q(K);
    }
    function N(K) {
      return A.value[K] ?? (A.value[K] = { code: "", label: "", parent: "" });
    }
    function ne(K, I) {
      const f = M.value[K]?.find((k) => k.code === I);
      return f ? Ye(f) : Y(I);
    }
    function xe(K) {
      return [{ value: "", label: "No parent" }, ...(M.value[K] ?? []).filter((I) => !I.retired).map((I) => ({ value: I.code, label: Ye(I) }))];
    }
    function $e(K, I, f) {
      w.value[K] = { errors: I?.findings?.length ? I.findings.map((k) => ({ message: k.message ?? f, code: k.code })) : [{ message: f }] };
    }
    async function oe(K) {
      const I = N(K.code);
      if (!(!u.value || !o.test(I.code))) {
        c.value[K.code] = !0, delete w.value[K.code];
        try {
          const f = { term: { vocabulary: K.code, code: I.code }, labels: { en: I.label || Y(I.code) } };
          K.hierarchical && I.parent && (f.parent = I.parent);
          const J = (await he.apply(i.catalogId, [f])).outcomes[0];
          if (J?.outcome !== "created" && J?.outcome !== "updated") {
            $e(K.code, J, "The term was not accepted.");
            return;
          }
          A.value[K.code] = { code: "", label: "", parent: "" }, he.invalidateTerms(i.catalogId), await q(K.code, _.value[K.code]);
        } catch (f) {
          w.value[K.code] = { errors: [Le(f, "Could not add the term.")] };
        } finally {
          c.value[K.code] = !1;
        }
      }
    }
    async function X(K, I, f) {
      if (u.value && !(f && !await We.confirm({ header: "Retire term?", message: `Retire ${Ye(I)}? Term changes save immediately. You can restore this term later.`, acceptLabel: "Retire", rejectLabel: "Cancel" }))) {
        c.value[K.code] = !0, delete w.value[K.code];
        try {
          const J = (await he.apply(i.catalogId, [{ term: { vocabulary: K.code, code: I.code }, retired: f }])).outcomes[0];
          if (!J || !["updated", "unchanged"].includes(J.outcome)) {
            $e(K.code, J, "The term change was not accepted.");
            return;
          }
          f && N(K.code).parent === I.code && (N(K.code).parent = ""), he.invalidateTerms(i.catalogId), await q(K.code, _.value[K.code]);
        } catch (k) {
          w.value[K.code] = { errors: [Le(k, "Could not change the term.")] };
        } finally {
          c.value[K.code] = !1;
        }
      }
    }
    return (K, I) => (e(), R(st, {
      count: p.value.length,
      columns: ["details"]
    }, Ae({
      default: C(() => [
        (e(!0), s(ee, null, se(p.value, (f) => (e(), R(nt, {
          "route-section": "vocabularies",
          "route-id": f.code,
          title: a(Y)(f.code),
          key: f.code
        }, {
          details: C(() => [
            l("span", Cn, b(f.hierarchical ? "Hierarchical" : "Flat"), 1)
          ]),
          actions: C(() => [
            m.value ? (e(), R(a(Q), {
              key: 0,
              type: "button",
              "aria-label": "Remove " + a(Y)(f.code),
              onClick: (k) => O(f),
              text: "",
              severity: "secondary",
              size: "small"
            }, {
              default: C(() => [
                h(a(de), { icon: "tabler:trash" })
              ]),
              _: 1
            }, 8, ["aria-label", "onClick"])) : d("", !0)
          ]),
          default: C(() => [
            l("div", xn, [
              l("label", Vn, [
                h(a(pt), {
                  disabled: !m.value,
                  "aria-label": "Hierarchical " + a(Y)(f.code),
                  "model-value": f.hierarchical === !0,
                  "onUpdate:modelValue": (k) => k ? f.hierarchical = !0 : delete f.hierarchical
                }, null, 8, ["disabled", "aria-label", "model-value", "onUpdate:modelValue"]),
                I[0] || (I[0] = l("span", null, "Hierarchical", -1))
              ]),
              j(f.code) ? (e(), R(a(Q), {
                key: 0,
                type: "button",
                onClick: (k) => te(f.code),
                severity: "secondary",
                outlined: "",
                size: "small"
              }, {
                default: C(() => [
                  h(a(de), {
                    icon: "tabler:adjustments",
                    "aria-hidden": "true"
                  }),
                  ae(" " + b(H.value[f.code] ? "Hide terms" : "Terms"), 1)
                ]),
                _: 2
              }, 1032, ["onClick"])) : m.value ? (e(), s("span", Sn, "Apply the schema before adding terms.")) : d("", !0),
              H.value[f.code] ? (e(), s("div", Un, [
                u.value ? (e(), s("p", On, "Term changes save immediately.")) : d("", !0),
                S.value[f.code] ? (e(), s("div", An, "Loading terms…")) : w.value[f.code] ? (e(!0), s(ee, { key: 2 }, se(w.value[f.code].errors, (k, J) => (e(), R(ot, {
                  key: J,
                  error: k
                }, {
                  default: C(() => [
                    w.value[f.code].read ? (e(), R(a(Q), {
                      key: 0,
                      type: "button",
                      onClick: (F) => q(f.code, w.value[f.code].read?.after),
                      severity: "secondary",
                      outlined: "",
                      size: "small"
                    }, {
                      default: C(() => [...I[1] || (I[1] = [
                        ae("Retry", -1)
                      ])]),
                      _: 1
                    }, 8, ["onClick"])) : d("", !0)
                  ]),
                  _: 2
                }, 1032, ["error"]))), 128)) : d("", !0),
                (M.value[f.code] ?? []).length ? (e(), s("div", jn, [
                  l("table", Pn, [
                    l("thead", null, [
                      l("tr", null, [
                        I[2] || (I[2] = l("th", null, "Term", -1)),
                        f.hierarchical ? (e(), s("th", Rn, "Parent")) : d("", !0),
                        t.schema.access.admin ? (e(), s("th", In)) : d("", !0)
                      ])
                    ]),
                    l("tbody", null, [
                      (e(!0), s(ee, null, se(M.value[f.code], (k) => (e(), s("tr", {
                        key: k.code,
                        class: Pe({ muted: k.retired })
                      }, [
                        l("td", null, [
                          ae(b(a(Ye)(k)) + " ", 1),
                          k.retired ? (e(), R(a(Ve), {
                            key: 0,
                            severity: "secondary",
                            value: "Retired"
                          })) : d("", !0)
                        ]),
                        f.hierarchical ? (e(), s("td", Tn, b(k.parent ? ne(f.code, k.parent) : "—"), 1)) : d("", !0),
                        t.schema.access.admin ? (e(), s("td", qn, [
                          h(a(Q), {
                            type: "button",
                            disabled: !u.value || V(f.code),
                            onClick: (J) => X(f, k, !k.retired),
                            text: "",
                            severity: "secondary",
                            size: "small"
                          }, {
                            default: C(() => [
                              ae(b(k.retired ? "Restore" : "Retire"), 1)
                            ]),
                            _: 2
                          }, 1032, ["disabled", "onClick"])
                        ])) : d("", !0)
                      ], 2))), 128))
                    ])
                  ]),
                  l("ul", Dn, [
                    (e(!0), s(ee, null, se(M.value[f.code], (k) => (e(), s("li", {
                      key: k.code,
                      class: Pe(["pim-stacked-row", { muted: k.retired }])
                    }, [
                      l("div", null, [
                        ae(b(a(Ye)(k)) + " ", 1),
                        k.retired ? (e(), R(a(Ve), {
                          key: 0,
                          severity: "secondary",
                          value: "Retired"
                        })) : d("", !0)
                      ]),
                      f.hierarchical && k.parent ? (e(), s("div", Nn, "Parent: " + b(ne(f.code, k.parent)), 1)) : d("", !0),
                      t.schema.access.admin ? (e(), R(a(Q), {
                        key: 1,
                        type: "button",
                        disabled: !u.value || V(f.code),
                        onClick: (J) => X(f, k, !k.retired),
                        text: "",
                        severity: "secondary",
                        size: "small"
                      }, {
                        default: C(() => [
                          ae(b(k.retired ? "Restore" : "Retire"), 1)
                        ]),
                        _: 2
                      }, 1032, ["disabled", "onClick"])) : d("", !0)
                    ], 2))), 128))
                  ])
                ])) : M.value[f.code] && !V(f.code) && !w.value[f.code] ? (e(), s("p", Fn, "No terms yet.")) : d("", !0),
                l("div", zn, [
                  h(a(Q), {
                    type: "button",
                    disabled: V(f.code) || !_.value[f.code],
                    onClick: (k) => q(f.code),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: C(() => [
                      h(a(de), {
                        icon: "tabler:chevrons-left",
                        "aria-hidden": "true"
                      }),
                      I[3] || (I[3] = ae(" First terms", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled", "onClick"]),
                  h(a(Q), {
                    type: "button",
                    disabled: V(f.code) || !L.value[f.code],
                    onClick: (k) => q(f.code, L.value[f.code]),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: C(() => [
                      h(a(de), {
                        icon: "tabler:chevron-right",
                        "aria-hidden": "true"
                      }),
                      I[4] || (I[4] = ae(" Next terms", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled", "onClick"])
                ]),
                t.schema.access.admin ? (e(), s("div", Ln, [
                  h(a(Xe), {
                    modelValue: N(f.code).label,
                    "onUpdate:modelValue": (k) => N(f.code).label = k,
                    disabled: !u.value || V(f.code),
                    "aria-label": "Term name in English",
                    type: "text",
                    placeholder: "Term name"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                  h(a(Xe), {
                    modelValue: N(f.code).code,
                    "onUpdate:modelValue": (k) => N(f.code).code = k,
                    disabled: !u.value || V(f.code),
                    type: "text",
                    "aria-label": "Short term name",
                    placeholder: "Short name for imports",
                    class: "narrow"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                  f.hierarchical ? (e(), R(a(Oe), {
                    key: 0,
                    modelValue: N(f.code).parent,
                    "onUpdate:modelValue": (k) => N(f.code).parent = k,
                    disabled: !u.value || V(f.code),
                    class: "narrow",
                    "aria-label": "Parent term",
                    placeholder: "No parent",
                    options: xe(f.code),
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "options"])) : d("", !0),
                  h(a(Q), {
                    type: "button",
                    disabled: !u.value || V(f.code) || !o.test(N(f.code).code),
                    onClick: (k) => oe(f),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: C(() => [
                      h(a(de), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      I[5] || (I[5] = ae(" Add term", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled", "onClick"])
                ])) : d("", !0),
                h(ze, {
                  class: "pim-ia-disclosure",
                  label: "Integration keys"
                }, {
                  default: C(() => [
                    (M.value[f.code] ?? []).length ? (e(), s("dl", Bn, [
                      (e(!0), s(ee, null, se(M.value[f.code], (k) => (e(), s(ee, {
                        key: k.code
                      }, [
                        l("dt", null, b(a(Ye)(k)), 1),
                        l("dd", null, [
                          l("code", null, b(k.code), 1)
                        ])
                      ], 64))), 128))
                    ])) : d("", !0)
                  ]),
                  _: 2
                }, 1024)
              ])) : d("", !0)
            ])
          ]),
          _: 2
        }, 1032, ["route-id", "title"]))), 128))
      ]),
      _: 2
    }, [
      m.value ? {
        name: "add",
        fn: C(() => [
          h(He, {
            label: "Vocabulary name",
            "from-name": "",
            action: "Add vocabulary",
            existing: p.value.map((f) => f.code),
            onAdd: $
          }, {
            default: C(() => [...I[6] || (I[6] = [
              l("span", { class: "muted small" }, "Select fields pick their values from a vocabulary's terms.", -1)
            ])]),
            _: 1
          }, 8, ["existing"])
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["count"]));
  }
}), En = { class: "pim-stack" }, Wn = { class: "muted small" }, Hn = { class: "muted small" }, Jn = { class: "pim-aspect" }, Kn = { class: "pim-ia-action pim-family-fields" }, Gn = { class: "pim-f" }, Yn = { class: "pim-f-label" }, Zn = ["id"], Qn = ["id"], Xn = { class: "pim-aspect" }, eo = { class: "pim-stack tight" }, to = { class: "pim-level-head" }, lo = { class: "pim-fields" }, ao = { class: "pim-f pim-w-half" }, io = { class: "pim-f-label" }, so = ["id"], no = { class: "pim-f pim-w-half" }, oo = { class: "pim-f-label" }, ro = ["id"], uo = { class: "pim-aspect" }, co = { class: "pim-stack tight" }, po = { class: "pim-level-head" }, mo = { class: "muted small" }, vo = { class: "pim-fields" }, fo = { class: "pim-f-label" }, go = ["id"], bo = { class: "pim-f pim-w-half" }, yo = { class: "pim-f-label" }, ho = ["id"], ko = { class: "pim-f pim-w-half" }, _o = { class: "pim-f-label" }, wo = ["id"], $o = {
  key: 0,
  class: "pim-aspect pim-family-remove"
}, Co = /* @__PURE__ */ fe({
  __name: "BuilderFamilies",
  props: {
    draft: {},
    schema: {},
    options: {}
  },
  emits: ["remove", "fields", "variant-field"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = Se();
    function m(I, f) {
      return o + "-" + I.code + "-" + f;
    }
    const u = T(() => Je(i.schema)), p = T(() => (i.draft.families ?? []).filter((I) => I.code !== "generic")), $ = T(() => {
      const I = new Set(i.draft.plugins?.map((f) => f.use));
      return Object.entries(i.schema.attributes).filter(([, f]) => f.plugin && I.has(f.plugin));
    }), O = T(() => {
      const I = (i.draft.aspects ?? []).map((k) => k.namespace), f = [...new Set($.value.map(([k]) => k.split(".")[0]))];
      return [...I, ...f.filter((k) => !I.includes(k))].map((k) => ({ value: k, label: Y(k) }));
    });
    function j(I) {
      const f = O.value, k = (I.aspects ?? []).filter((J) => !f.some((F) => F.value === J));
      return [...f, ...k.map((J) => ({ value: J, label: Y(J) }))];
    }
    const H = T(() => new Map(i.options.types.map((I) => [I.id, I.form])));
    function M(I, f = []) {
      const k = /* @__PURE__ */ new Map();
      return [.../* @__PURE__ */ new Set([...I, ...f])].map((F) => {
        const [g, D] = F.split(".", 2), U = Y(D ?? g);
        return k.set(U, (k.get(U) ?? 0) + 1), { value: F, label: U, group: D ? Y(g) : void 0 };
      }).map(({ value: F, label: g, group: D }) => ({
        value: F,
        label: g,
        detail: k.get(g) > 1 ? D : void 0
      }));
    }
    const L = T(() => {
      const I = /* @__PURE__ */ new Map();
      function f(k, J, F = [], g = "one") {
        const D = !!J && J !== "text" && J !== "record" && F.length === 0 && g === "one";
        I.set(k, D);
      }
      for (const k of i.draft.aspects ?? [])
        for (const J of k.attributes ?? []) {
          const F = k.namespace + "." + J.code;
          f(F, H.value.get(J.type), J.scope, J.cardinality);
        }
      for (const [k, J] of $.value) f(k, J.form, J.scope, J.cardinality);
      return I;
    });
    function _(I) {
      return [...L.value.keys()].filter((f) => I.aspects?.includes(f.split(".")[0]));
    }
    function S(I, f, k) {
      const J = f[k] ?? [], F = new Set(N(I).flatMap((D) => [...D.axes ?? [], ...D.own ?? []])), g = _(I).filter((D) => J.includes(D) || !F.has(D) && (k === "own" || L.value.get(D)));
      return M(g, J);
    }
    const c = T(() => i.draft.channels ?? []);
    function w(I, f) {
      return c.value.filter((k) => (!k.families?.length || k.families.includes(I.code)) && (!f || k.requirements?.includes(f))).map((k) => Y(k.id));
    }
    const A = T(() => i.draft.dimensions ?? []), V = W({});
    function q(I) {
      (i.draft.families ??= []).push({ code: I, aspects: [] }), V.value[I] = !0;
    }
    function te(I) {
      i.draft.families.splice(i.draft.families.indexOf(I), 1), i.schema.declaration.families?.some((f) => f.code === I.code) && n("remove", "families", I.code);
    }
    function N(I) {
      return I.variation ?? [];
    }
    function ne(I) {
      return N(I).map((f) => ({
        level: f,
        axes: S(I, f, "axes"),
        own: S(I, f, "own")
      }));
    }
    function xe(I) {
      (I.variation ??= []).push({ axes: [] });
    }
    function $e(I) {
      return I.requirements ?? [];
    }
    function oe(I, f) {
      (I.requirements ??= []).push({ id: f, require: [] });
    }
    function X(I, f) {
      return I.context?.[f] ?? "";
    }
    function K(I, f, k) {
      const J = { ...I.context ?? {} };
      k ? J[f] = k : delete J[f], Object.keys(J).length ? I.context = J : delete I.context;
    }
    return (I, f) => (e(), s("div", En, [
      h(st, {
        count: p.value.length,
        columns: ["details"]
      }, Ae({
        default: C(() => [
          (e(!0), s(ee, null, se(p.value, (k) => (e(), R(nt, {
            "route-section": "families",
            "route-id": k.code,
            key: k.code,
            open: V.value[k.code],
            "onUpdate:open": (J) => V.value[k.code] = J,
            title: a(Y)(k.code)
          }, {
            details: C(() => [
              l("span", Wn, b(_(k).length) + " fields", 1),
              N(k).length ? (e(), R(a(Ve), {
                key: 0,
                severity: "secondary",
                value: N(k).length + (N(k).length === 1 ? " variant level" : " variant levels")
              }, null, 8, ["value"])) : d("", !0),
              l("span", Hn, b(w(k).join(", ") || "No release channels"), 1)
            ]),
            default: C(() => [
              l("div", Jn, [
                l("div", Kn, [
                  l("div", Gn, [
                    l("div", Yn, [
                      l("label", {
                        id: m(k, "groups")
                      }, "Field groups", 8, Zn)
                    ]),
                    l("p", {
                      id: m(k, "groups-help"),
                      class: "muted small pim-axis-help"
                    }, "Choose the groups that appear on this family’s product forms.", 8, Qn),
                    h(a(kl), {
                      disabled: !u.value,
                      "aria-labelledby": m(k, "groups"),
                      "aria-describedby": m(k, "groups-help"),
                      "model-value": k.aspects ?? [],
                      options: j(k),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "Choose field groups",
                      display: "chip",
                      "append-to": "self",
                      "onUpdate:modelValue": (J) => a(Ze)(k, "aspects", J)
                    }, null, 8, ["disabled", "aria-labelledby", "aria-describedby", "model-value", "options", "onUpdate:modelValue"])
                  ]),
                  k.aspects?.length ? (e(), R(a(Q), {
                    key: 0,
                    type: "button",
                    label: "View family fields",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: (J) => n("fields", k.code)
                  }, null, 8, ["onClick"])) : d("", !0)
                ])
              ]),
              l("div", Xn, [
                f[4] || (f[4] = l("header", { class: "pim-aspect-head" }, [
                  l("h3", null, "Variants")
                ], -1)),
                f[5] || (f[5] = l("p", { class: "muted small pim-axis-help" }, "Choose what makes one variant different from another. Each field can be used once.", -1)),
                l("div", eo, [
                  (e(!0), s(ee, null, se(ne(k), ({ level: J, axes: F, own: g }, D) => (e(), s("div", {
                    key: D,
                    class: "pim-level"
                  }, [
                    l("div", to, [
                      l("strong", null, "Level " + b(D + 1), 1),
                      u.value ? (e(), R(a(Q), {
                        key: 0,
                        type: "button",
                        "aria-label": "Remove level",
                        onClick: (U) => N(k).splice(D, 1),
                        text: "",
                        severity: "secondary",
                        size: "small"
                      }, {
                        default: C(() => [
                          h(a(de), { icon: "tabler:x" })
                        ]),
                        _: 1
                      }, 8, ["onClick"])) : d("", !0)
                    ]),
                    l("div", lo, [
                      l("div", ao, [
                        l("div", io, [
                          l("label", {
                            id: m(k, D + "-axes")
                          }, "Distinguish variants by", 8, so)
                        ]),
                        f[1] || (f[1] = l("p", { class: "muted small pim-axis-help" }, "Use a field with a single value and no dimensions, such as Integer. Text and record fields are excluded.", -1)),
                        u.value && !F.length ? (e(), s(ee, { key: 0 }, [
                          f[0] || (f[0] = l("p", { class: "muted small pim-axis-help" }, "No eligible field is available in this family. Choose its field group above, or create the field first and choose its group when you return.", -1)),
                          h(a(Q), {
                            type: "button",
                            label: "Create a field in Fields",
                            severity: "secondary",
                            outlined: "",
                            size: "small",
                            class: "pim-form-action",
                            onClick: (U) => n("variant-field", k.code)
                          }, null, 8, ["onClick"])
                        ], 64)) : (e(), R(qe, {
                          key: 1,
                          disabled: !u.value,
                          dropdown: "",
                          labelledby: m(k, D + "-axes"),
                          "model-value": J.axes ?? [],
                          options: F,
                          placeholder: "Choose a field",
                          "onUpdate:modelValue": (U) => J.axes = U
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"]))
                      ]),
                      l("div", no, [
                        l("div", oo, [
                          l("label", {
                            id: m(k, D + "-owned")
                          }, "Other fields edited here", 8, ro)
                        ]),
                        f[2] || (f[2] = l("p", { class: "muted small pim-axis-help" }, "Other fields you edit at this level.", -1)),
                        h(qe, {
                          disabled: !u.value,
                          dropdown: "",
                          labelledby: m(k, D + "-owned"),
                          "model-value": J.own ?? [],
                          options: g,
                          placeholder: "Add a field",
                          "onUpdate:modelValue": (U) => U.length ? J.own = U : delete J.own
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                      ])
                    ])
                  ]))), 128)),
                  u.value ? (e(), R(a(Q), {
                    key: 0,
                    type: "button",
                    class: "pim-add-level",
                    onClick: (J) => xe(k),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: C(() => [
                      h(a(de), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      f[3] || (f[3] = ae(" Add level", -1))
                    ]),
                    _: 1
                  }, 8, ["onClick"])) : d("", !0)
                ])
              ]),
              l("div", uo, [
                f[8] || (f[8] = l("header", { class: "pim-family-requirements-head" }, [
                  l("h3", null, "Release requirements"),
                  l("p", { class: "muted small" }, "Choose what products need before they can be released to a channel.")
                ], -1)),
                l("div", co, [
                  (e(!0), s(ee, null, se($e(k), (J, F) => (e(), s("div", {
                    key: J.id,
                    class: "pim-level"
                  }, [
                    l("div", po, [
                      l("div", null, [
                        l("strong", null, b(a(Y)(J.id)), 1),
                        l("p", mo, b(w(k, J.id).join(", ") || "Unused by channels"), 1)
                      ]),
                      u.value ? (e(), R(a(Q), {
                        key: 0,
                        type: "button",
                        "aria-label": "Remove requirement",
                        onClick: (g) => $e(k).splice(F, 1),
                        text: "",
                        severity: "secondary",
                        size: "small"
                      }, {
                        default: C(() => [
                          h(a(de), { icon: "tabler:x" })
                        ]),
                        _: 1
                      }, 8, ["onClick"])) : d("", !0)
                    ]),
                    l("div", vo, [
                      (e(!0), s(ee, null, se(A.value, (g) => (e(), s("div", {
                        key: g.name,
                        class: "pim-f pim-w-third"
                      }, [
                        l("div", fo, [
                          l("label", {
                            id: m(k, J.id + "-context-" + g.name)
                          }, b(a(Y)(g.name)), 9, go)
                        ]),
                        h(a(Oe), {
                          disabled: !u.value,
                          "aria-labelledby": m(k, J.id + "-context-" + g.name),
                          "model-value": X(J, g.name),
                          "onUpdate:modelValue": (D) => K(J, g.name, D),
                          options: [{ value: "", label: "not stated" }, { value: "all", label: "all members" }, ...g.members.map((D) => ({ value: D, label: String(D) }))],
                          "option-label": "label",
                          "option-value": "value",
                          appendTo: "self"
                        }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue", "options"])
                      ]))), 128)),
                      l("div", bo, [
                        l("div", yo, [
                          l("label", {
                            id: m(k, J.id + "-required")
                          }, "Required", 8, ho)
                        ]),
                        f[6] || (f[6] = l("p", { class: "muted small pim-axis-help" }, "These fields must have a value.", -1)),
                        h(qe, {
                          disabled: !u.value,
                          dropdown: "",
                          labelledby: m(k, J.id + "-required"),
                          "model-value": J.require ?? [],
                          placeholder: "Add a required field",
                          options: M(_(k), J.require),
                          "onUpdate:modelValue": (g) => a(Ze)(J, "require", g)
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                      ]),
                      l("div", ko, [
                        l("div", _o, [
                          l("label", {
                            id: m(k, J.id + "-authored")
                          }, "Entered for this context", 8, wo)
                        ]),
                        f[7] || (f[7] = l("p", { class: "muted small pim-axis-help" }, "These fields need a value set directly for the selected context.", -1)),
                        h(qe, {
                          disabled: !u.value,
                          dropdown: "",
                          labelledby: m(k, J.id + "-authored"),
                          "model-value": J.authored ?? [],
                          placeholder: "Add a field to author",
                          options: M(_(k), J.authored),
                          "onUpdate:modelValue": (g) => a(Ze)(J, "authored", g)
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                      ])
                    ])
                  ]))), 128)),
                  u.value ? (e(), R(He, {
                    key: 0,
                    label: "Requirement name",
                    action: "Add requirement",
                    "from-name": "",
                    existing: $e(k).map((J) => J.id),
                    onAdd: (J) => oe(k, J)
                  }, null, 8, ["existing", "onAdd"])) : d("", !0)
                ])
              ]),
              u.value ? (e(), s("div", $o, [
                h(a(Q), {
                  type: "button",
                  label: "Remove family",
                  severity: "danger",
                  text: "",
                  size: "small",
                  onClick: (J) => te(k)
                }, null, 8, ["onClick"])
              ])) : d("", !0)
            ]),
            _: 2
          }, 1032, ["route-id", "open", "onUpdate:open", "title"]))), 128))
        ]),
        _: 2
      }, [
        u.value ? {
          name: "head",
          fn: C(() => [
            h(He, {
              label: "Family name",
              action: "Add family",
              "from-name": "",
              existing: p.value.map((k) => k.code),
              onAdd: q
            }, null, 8, ["existing"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])
    ]));
  }
}), xo = { class: "pim-principal-list" }, Vo = {
  key: 1,
  class: "row wrap"
}, So = {
  key: 1,
  class: "small muted"
}, Uo = { class: "pim-f" }, Oo = ["for"], Ao = ["id"], jo = /* @__PURE__ */ fe({
  __name: "PrincipalList",
  props: {
    modelValue: {},
    catalogId: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = W(!1), m = W(""), u = Se(), p = Se(), $ = W({}), O = W();
    let j = 0;
    ve(() => i.modelValue, async (S) => {
      const c = ++j;
      try {
        const w = await wl(i.catalogId ?? "", S);
        c === j && ($.value = w, O.value = void 0);
      } catch (w) {
        c === j && ($.value = {}, O.value = Le(w, "Could not load the names of these people."));
      }
    }, { immediate: !0, deep: !0 }), et(() => {
      j++;
    });
    function H(S) {
      return $.value[S] ?? me(S, "Person");
    }
    ta(async () => {
      try {
        await ra("wc-principal-picker"), o.value = !0;
      } catch {
        o.value = !1;
      }
    });
    function M(S) {
      i.disabled || !S.trim() || i.modelValue.includes(S.trim()) || (n("update:modelValue", [...i.modelValue, S.trim()]), m.value = "");
    }
    function L(S) {
      const c = S.detail;
      if (!c || typeof c != "object") return;
      const w = c, A = w.principal_id ?? w.id;
      typeof A == "string" && M(A);
    }
    function _(S) {
      i.disabled || n("update:modelValue", i.modelValue.filter((c) => c !== S));
    }
    return (S, c) => (e(), s("div", xo, [
      O.value ? (e(), R(ot, {
        key: 0,
        error: O.value
      }, null, 8, ["error"])) : d("", !0),
      t.modelValue.length ? (e(), s("div", Vo, [
        (e(!0), s(ee, null, se(t.modelValue, (w) => (e(), R(a(Ve), {
          key: w,
          severity: "secondary"
        }, {
          default: C(() => [
            l("span", null, b(H(w)), 1),
            t.disabled ? d("", !0) : (e(), R(a(Q), {
              key: 0,
              text: "",
              size: "small",
              "aria-label": "Remove " + H(w),
              onClick: (A) => _(w)
            }, {
              default: C(() => [
                h(a(de), { icon: "tabler:x" })
              ]),
              _: 1
            }, 8, ["aria-label", "onClick"]))
          ]),
          _: 2
        }, 1024))), 128))
      ])) : d("", !0),
      t.disabled ? d("", !0) : (e(), s(ee, { key: 2 }, [
        o.value ? (e(), s("wc-principal-picker", {
          key: 0,
          config: "{}",
          kinds: "user",
          placeholder: "Add a person…",
          onConfigChanged: Be(L, ["stop"])
        }, null, 32)) : (e(), s("span", So, "The person picker is unavailable.")),
        l("div", Uo, [
          l("label", {
            for: a(u),
            class: "small muted"
          }, "Service account ID", 8, Oo),
          h(a(Xe), {
            modelValue: m.value,
            "onUpdate:modelValue": c[0] || (c[0] = (w) => m.value = w),
            id: a(u),
            "aria-describedby": a(p),
            disabled: t.disabled,
            onKeydown: c[1] || (c[1] = ct(Be((w) => M(m.value), ["prevent"]), ["enter"]))
          }, null, 8, ["modelValue", "id", "aria-describedby", "disabled"]),
          l("p", {
            id: a(p),
            class: "small muted pim-axis-help"
          }, "Ask whoever manages the service account for its principal ID.", 8, Ao)
        ]),
        h(a(Q), {
          type: "button",
          severity: "secondary",
          outlined: "",
          size: "small",
          class: "pim-form-action",
          disabled: t.disabled || !m.value.trim(),
          onClick: c[2] || (c[2] = (w) => M(m.value))
        }, {
          default: C(() => [
            h(a(de), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            c[3] || (c[3] = ae(" Add service account", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64))
    ]));
  }
}), Po = { class: "pim-stack" }, Ro = { class: "muted small" }, Io = { class: "muted small" }, To = { class: "pim-fields" }, qo = { class: "pim-f pim-w-half" }, Do = { class: "pim-f-label" }, No = ["id"], Fo = { class: "muted small pim-axis-help" }, zo = { class: "pim-f pim-w-half" }, Lo = { class: "pim-f-label" }, Bo = ["id"], Mo = { class: "muted small" }, Eo = { class: "muted small" }, Wo = { class: "pim-fields" }, Ho = ["aria-labelledby", "aria-describedby"], Jo = { class: "pim-f-label" }, Ko = ["id"], Go = ["id"], Yo = { key: 1 }, Zo = { class: "pim-f pim-w-half" }, Qo = { class: "pim-f-label" }, Xo = ["id"], ed = { class: "pim-f pim-w-full" }, td = { class: "mono" }, ld = { class: "pim-f pim-w-half" }, ad = { class: "pim-f-label" }, id = ["id"], sd = { class: "pim-f pim-w-half" }, nd = { class: "pim-f-label" }, od = ["for"], dd = { class: "row" }, rd = /* @__PURE__ */ fe({
  __name: "BuilderChannels",
  props: {
    catalogId: {},
    draft: {},
    schema: {},
    view: {}
  },
  emits: ["remove", "requirements"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = Se();
    function m(q, te) {
      return o + "-" + q + "-" + te;
    }
    const u = T(() => Je(i.schema)), p = T(() => i.draft.channels ?? []), $ = T(() => i.draft.sources ?? []), O = T(() => {
      const q = /* @__PURE__ */ new Map();
      for (const te of i.draft.families ?? [])
        for (const { id: N } of te.requirements ?? []) {
          const ne = q.get(N) ?? [];
          ne.push(Y(te.code)), q.set(N, ne);
        }
      return new Map([...q].map(([te, N]) => [te, Y(te) + " · " + N.join(", ")]));
    }), j = T(() => [...O.value].map(([q, te]) => ({ value: q, label: te }))), H = T(() => (i.draft.families ?? []).filter((q) => q.code !== "generic").map((q) => ({ value: q.code, label: Y(q.code) }))), M = T(() => (i.draft.aspects ?? []).map((q) => ({ value: q.namespace, label: Y(q.namespace) }))), L = W({}), _ = W({});
    function S(q) {
      const te = q.principals?.length ?? 0;
      return te ? te + (te === 1 ? " allowed account" : " allowed accounts") : "Any catalog writer";
    }
    function c(q) {
      (i.draft.channels ??= []).push({ id: q, requirements: [] }), L.value[q] = !0;
    }
    function w(q) {
      p.value.splice(p.value.indexOf(q), 1), i.schema.declaration.channels?.some((te) => te.id === q.id) && n("remove", "channels", q.id);
    }
    function A(q) {
      (i.draft.sources ??= []).push({ id: q, ordering: "none", writes: [] }), _.value[q] = !0;
    }
    function V(q) {
      $.value.splice($.value.indexOf(q), 1), i.schema.declaration.sources?.some((te) => te.id === q.id) && n("remove", "sources", q.id);
    }
    return (q, te) => (e(), s("div", Po, [
      t.view !== "sources" ? (e(), R(st, {
        key: 0,
        count: p.value.length,
        columns: ["details"]
      }, Ae({
        default: C(() => [
          (e(!0), s(ee, null, se(p.value, (N) => (e(), R(nt, {
            key: N.id,
            open: L.value[N.id],
            "onUpdate:open": (ne) => L.value[N.id] = ne,
            "route-section": "channels",
            "route-id": N.id,
            title: a(Y)(N.id)
          }, Ae({
            details: C(() => [
              l("span", Ro, b(N.families?.length ? N.families.map(a(Y)).join(", ") : "All families"), 1),
              l("span", Io, b(N.requirements?.length ? N.requirements.map((ne) => O.value.get(ne) ?? a(Y)(ne)).join(", ") : "No release requirements"), 1)
            ]),
            default: C(() => [
              l("div", To, [
                l("div", qo, [
                  l("div", Do, [
                    l("label", {
                      id: m(N.id, "requirements")
                    }, "Release requirements", 8, No)
                  ]),
                  l("p", Fo, b(j.value.length ? "Choose what products must meet before release to this channel." : "No family has defined a release requirement yet."), 1),
                  j.value.length || N.requirements?.length ? (e(), R(qe, {
                    key: 0,
                    disabled: !u.value,
                    labelledby: m(N.id, "requirements"),
                    "model-value": N.requirements ?? [],
                    options: j.value,
                    "onUpdate:modelValue": (ne) => a(Ze)(N, "requirements", ne)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])) : d("", !0),
                  u.value ? (e(), R(a(Q), {
                    key: 1,
                    type: "button",
                    label: "Create a requirement in Families",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    class: "pim-form-action",
                    onClick: (ne) => n("requirements", N.id)
                  }, null, 8, ["onClick"])) : d("", !0)
                ]),
                l("div", zo, [
                  l("div", Lo, [
                    l("label", {
                      id: m(N.id, "families")
                    }, "Families", 8, Bo)
                  ]),
                  te[0] || (te[0] = l("p", { class: "muted small pim-axis-help" }, "Applies to every family unless you choose specific families.", -1)),
                  h(qe, {
                    disabled: !u.value,
                    labelledby: m(N.id, "families"),
                    "model-value": N.families ?? [],
                    options: H.value,
                    "onUpdate:modelValue": (ne) => a(Ze)(N, "families", ne)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ])
              ])
            ]),
            _: 2
          }, [
            u.value ? {
              name: "actions",
              fn: C(() => [
                h(a(Q), {
                  type: "button",
                  onClick: (ne) => w(N),
                  "aria-label": "Remove " + a(Y)(N.id),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: C(() => [
                    h(a(de), { icon: "tabler:trash" })
                  ]),
                  _: 1
                }, 8, ["onClick", "aria-label"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["open", "onUpdate:open", "route-id", "title"]))), 128))
        ]),
        _: 2
      }, [
        u.value ? {
          name: "head",
          fn: C(() => [
            h(He, {
              label: "Channel name",
              action: "Add channel",
              "from-name": "",
              existing: p.value.map((N) => N.id),
              onAdd: c
            }, null, 8, ["existing"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])) : d("", !0),
      t.view !== "channels" ? (e(), R(st, {
        key: 1,
        count: $.value.length,
        columns: ["details"]
      }, Ae({
        default: C(() => [
          (e(!0), s(ee, null, se($.value, (N) => (e(), R(nt, {
            key: N.id,
            open: _.value[N.id],
            "onUpdate:open": (ne) => _.value[N.id] = ne,
            "route-section": "sources",
            "route-id": N.id,
            title: a(Y)(N.id)
          }, Ae({
            details: C(() => [
              l("span", Mo, b(S(N)), 1),
              l("span", Eo, b(N.writes?.length ? N.writes.map(a(Y)).join(", ") : "No writable field groups"), 1)
            ]),
            default: C(() => [
              l("div", Wo, [
                l("div", {
                  class: "pim-f pim-w-half",
                  role: "group",
                  "aria-labelledby": m(N.id, "people"),
                  "aria-describedby": m(N.id, "people-help")
                }, [
                  l("div", Jo, [
                    l("label", {
                      id: m(N.id, "people")
                    }, "People and service accounts", 8, Ko)
                  ]),
                  l("p", {
                    id: m(N.id, "people-help"),
                    class: "muted small pim-axis-help"
                  }, "If you leave this empty, anyone who can write to the catalog can use this source.", 8, Go),
                  t.schema.access.admin ? (e(), R(jo, {
                    key: 0,
                    disabled: !u.value,
                    "catalog-id": t.catalogId,
                    "model-value": N.principals ?? [],
                    "onUpdate:modelValue": (ne) => a(Ze)(N, "principals", ne)
                  }, null, 8, ["disabled", "catalog-id", "model-value", "onUpdate:modelValue"])) : (e(), s("span", Yo, b(S(N)), 1))
                ], 8, Ho),
                l("div", Zo, [
                  l("div", Qo, [
                    l("label", {
                      id: m(N.id, "writes")
                    }, "Field groups it can update", 8, Xo)
                  ]),
                  te[1] || (te[1] = l("p", { class: "muted small pim-axis-help" }, "If you leave this empty, this source cannot update any field values.", -1)),
                  h(qe, {
                    disabled: !u.value,
                    labelledby: m(N.id, "writes"),
                    "model-value": N.writes ?? [],
                    options: M.value,
                    "onUpdate:modelValue": (ne) => a(Ze)(N, "writes", ne)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                l("div", ed, [
                  te[2] || (te[2] = l("div", { class: "pim-f-label" }, [
                    l("strong", null, "Source identifier")
                  ], -1)),
                  te[3] || (te[3] = l("p", { class: "muted small pim-axis-help" }, [
                    ae("Send this exact identifier in the "),
                    l("code", null, "source"),
                    ae(" field of the update request.")
                  ], -1)),
                  l("div", null, [
                    l("code", td, b(N.id), 1)
                  ])
                ]),
                l("div", ld, [
                  l("div", ad, [
                    l("label", {
                      id: m(N.id, "ordering")
                    }, "Handle incoming updates", 8, id)
                  ]),
                  te[4] || (te[4] = l("p", { class: "muted small pim-axis-help" }, "Use the sender’s sequence numbers to prevent late deliveries from overwriting newer values.", -1)),
                  h(a(Oe), {
                    disabled: !u.value,
                    "aria-labelledby": m(N.id, "ordering"),
                    "model-value": N.ordering ?? "none",
                    "onUpdate:modelValue": (ne) => N.ordering = ne,
                    options: [{ value: "none", label: "Use arrival order" }, { value: "sequence", label: "Use the source’s sequence" }],
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue"])
                ]),
                l("div", sd, [
                  l("div", nd, [
                    l("label", {
                      for: m(N.id, "audit")
                    }, "Track value changes", 8, od)
                  ]),
                  l("div", dd, [
                    h(a(pt), {
                      disabled: !u.value,
                      "input-id": m(N.id, "audit"),
                      "model-value": N.audit !== !1,
                      "onUpdate:modelValue": (ne) => ne ? delete N.audit : N.audit = !1
                    }, null, 8, ["disabled", "input-id", "model-value", "onUpdate:modelValue"]),
                    l("span", null, b(N.audit === !1 ? "Off for this source" : "Follow catalog audit settings"), 1)
                  ])
                ])
              ])
            ]),
            _: 2
          }, [
            u.value ? {
              name: "actions",
              fn: C(() => [
                h(a(Q), {
                  type: "button",
                  onClick: (ne) => V(N),
                  "aria-label": "Remove " + a(Y)(N.id),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: C(() => [
                    h(a(de), { icon: "tabler:trash" })
                  ]),
                  _: 1
                }, 8, ["onClick", "aria-label"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["open", "onUpdate:open", "route-id", "title"]))), 128))
        ]),
        _: 2
      }, [
        u.value ? {
          name: "head",
          fn: C(() => [
            h(He, {
              label: "Source name",
              action: "Add source",
              "from-name": "",
              existing: $.value.map((N) => N.id),
              onAdd: A
            }, null, 8, ["existing"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])) : d("", !0)
    ]));
  }
}), ud = ["aria-labelledby"], cd = {
  key: 0,
  class: "kx-settings-group-head"
}, pd = ["id"], md = {
  key: 0,
  class: "kx-settings-group-count"
}, vd = { class: "kx-settings-group-list" }, pl = /* @__PURE__ */ fe({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(t) {
    const r = Se();
    return (i, n) => (e(), s("section", {
      class: "kx-settings-group",
      "aria-labelledby": t.title ? a(r) : void 0
    }, [
      t.title ? (e(), s("div", cd, [
        l("h2", {
          id: a(r),
          class: "kx-settings-group-title"
        }, b(t.title), 9, pd),
        t.count !== void 0 ? (e(), s("span", md, b(t.count), 1)) : d("", !0)
      ])) : d("", !0),
      l("div", vd, [
        we(i.$slots, "default")
      ])
    ], 8, ud));
  }
}), fd = { class: "kx-settings-item-head" }, gd = { class: "kx-settings-item-main" }, bd = { class: "kx-settings-item-line" }, yd = { class: "kx-settings-item-title" }, hd = {
  key: 0,
  class: "kx-settings-item-desc"
}, kd = {
  key: 1,
  class: "kx-settings-item-meta"
}, _d = { class: "kx-settings-item-actions" }, wd = ["aria-expanded", "aria-controls", "aria-label"], $d = ["id", "inert"], Cd = { class: "kx-settings-item-clip" }, xd = { class: "kx-settings-item-body" }, ml = /* @__PURE__ */ fe({
  __name: "SettingsItem",
  props: /* @__PURE__ */ Ct({
    title: {},
    description: {},
    expandLabel: {},
    keepMounted: { type: Boolean }
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(t) {
    const r = t, i = Bt(t, "open"), n = la(), o = Se(), m = W(i.value);
    return ve(i, (u) => {
      u && (m.value = !0);
    }), (u, p) => (e(), s("article", {
      class: Pe(["kx-settings-item", { "kx-settings-item-open": i.value && a(n).default }])
    }, [
      l("div", fd, [
        l("div", gd, [
          l("div", bd, [
            l("h3", yd, b(t.title), 1),
            we(u.$slots, "status")
          ]),
          t.description ? (e(), s("p", hd, b(t.description), 1)) : d("", !0),
          a(n).meta ? (e(), s("p", kd, [
            we(u.$slots, "meta")
          ])) : d("", !0)
        ]),
        l("div", _d, [
          a(n).default ? (e(), s("button", {
            key: 0,
            type: "button",
            class: "kx-settings-item-expand",
            "aria-expanded": i.value,
            "aria-controls": a(o),
            "aria-label": (t.expandLabel || "Details") + " " + t.title,
            onClick: p[0] || (p[0] = ($) => i.value = !i.value)
          }, [
            l("span", null, b(t.expandLabel || "Details"), 1),
            h(a(de), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            })
          ], 8, wd)) : d("", !0),
          we(u.$slots, "actions")
        ])
      ]),
      a(n).default ? (e(), R(bl, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: C(() => [
          m.value || r.keepMounted ? Mt((e(), s("div", {
            key: 0,
            id: a(o),
            inert: !i.value,
            class: "kx-settings-item-panel"
          }, [
            l("div", Cd, [
              l("div", xd, [
                we(u.$slots, "default")
              ])
            ])
          ], 8, $d)), [
            [Et, i.value]
          ]) : d("", !0)
        ]),
        _: 3
      })) : d("", !0)
    ], 2));
  }
});
function Vd(t, r, i) {
  const n = /* @__PURE__ */ new Map();
  for (const m of t) {
    const u = r(m)?.trim() ?? "", p = n.get(u);
    p ? p.push(m) : n.set(u, [m]);
  }
  const o = [...n].map(([m, u]) => ({
    title: m,
    rows: [...u.filter(i), ...u.filter((p) => !i(p))]
  }));
  return o.length === 1 && o[0].title === "" ? o : o.map((m) => m.title ? m : { ...m, title: "Other" }).sort((m, u) => m.title === "Other" ? 1 : u.title === "Other" ? -1 : m.title.localeCompare(u.title));
}
function vl(t) {
  return t.length < 2 ? t[0] ?? "" : t.slice(0, -1).join(", ") + " and " + t[t.length - 1];
}
const Sd = {
  failed: { label: "Setup failed", severity: "danger" },
  paused: { label: "Paused", severity: "warn" },
  degraded: { label: "Needs attention", severity: "warn" },
  catchingUp: { label: "Catching up", severity: "info" },
  config: { label: "Needs configuration", severity: "warn" },
  reset: { label: "Stopped", severity: "warn" },
  notAdmitted: { label: "Not admitted", severity: "warn" },
  uninstalled: { label: "Not installed", severity: "warn" },
  pending: { label: "Setting up", severity: "info" },
  stale: { label: "Update pending", severity: "warn" },
  cleanup: { label: "Cleanup pending", severity: "warn" }
};
function xl(t, r) {
  return !t.parked && (t.bootstrapping || t.last_seq < r);
}
function Ud(t, r) {
  return !t.active || !t.installed || t.problem || t.lifecycle.state === "failed" || t.lifecycle.state === "stale" ? !1 : t.lifecycle.state === "pending" || Object.values(t.projections).some((i) => xl(i, r));
}
function Od(t, r) {
  const i = t.lifecycle.error?.code === "plugin_cleanup_unavailable", n = i ? t.lifecycle.error : t.problem ?? t.lifecycle.error, o = Object.entries(t.projections), m = o.find(([, p]) => p.parked) ?? o.find(([, p]) => p.error) ?? o.find(([, p]) => xl(p, r));
  let u;
  return i ? u = "cleanup" : t.problem?.code === "plugin_not_admitted" ? u = "notAdmitted" : t.active && !t.installed ? u = "uninstalled" : n?.code === "plugin_config_invalid" ? u = "config" : n?.code === "plugin_projection_history_pruned" ? u = "reset" : n || t.lifecycle.state === "failed" ? u = "failed" : t.active && t.lifecycle.state === "stale" ? u = "stale" : t.active && m?.[1].parked ? u = "paused" : t.active && m?.[1].error ? u = "degraded" : t.active && m ? u = "catchingUp" : t.active && t.lifecycle.state === "pending" && (u = "pending"), u ? { kind: u, ...Sd[u], error: n, projection: m } : void 0;
}
function Ad(t) {
  return (t.problem ?? t.lifecycle.error)?.code === "plugin_interface_version_unsupported";
}
function jd({
  catalogId: t,
  shouldPoll: r,
  schema: i,
  options: n,
  busy: o,
  stale: m,
  editable: u,
  saved: p,
  clearError: $,
  reportError: O
}) {
  const j = Qe(), H = Qe();
  ve(t, H.begin), et(() => {
    j.begin(), H.begin();
  });
  async function M(w = !1) {
    const A = t(), V = i.value, q = j.begin();
    try {
      const [te, N] = await Promise.all([he.schema(A), w ? he.schemaOptions(A) : void 0]);
      return !V || !j.current(q) || A !== t() || i.value !== V ? !1 : (V.access = te.access, V.can_edit_schema = te.can_edit_schema, V.plugins = te.plugins, V.as_of = te.as_of, N && (n.value = N), !0);
    } catch (te) {
      return w && j.current(q) && A === t() && O(te, "Could not check plugin status."), !1;
    }
  }
  async function L(w) {
    const A = t(), V = i.value?.plugins.find((te) => te.plugin === w && te.active && te.installed);
    if (!V?.config || o.value || m.value || !u.value || !await We.confirm({
      header: "Reset background updates?",
      message: "Background updates will start from a new catalog event. Current product data will be rebuilt into the plugin’s index. Earlier events will be skipped.",
      acceptLabel: "Reset background updates",
      rejectLabel: "Cancel"
    }) || t() !== A || o.value) return;
    const q = H.begin();
    j.begin(), o.value = !0, $(), p.value = "";
    try {
      await he.configurePlugin(A, w, it(V.config), !0), H.current(q) && await M(!0) && H.current(q) && (p.value = "Background update reset requested.");
    } catch (te) {
      H.current(q) && O(te, "Could not reset background updates.");
    } finally {
      H.current(q) && (o.value = !1);
    }
  }
  async function _(w, A) {
    const V = t();
    if (!(o.value || m.value || !u.value)) {
      o.value = !0, $(), p.value = "";
      try {
        await he.resumePluginProjection(V, w, A), t() === V && await M(!0) && (p.value = "Background update resumed.");
      } catch (q) {
        t() === V && O(q, "Could not resume the background update.");
      } finally {
        t() === V && (o.value = !1);
      }
    }
  }
  async function S(w) {
    const A = t();
    if (!(o.value || m.value || !u.value) && !(!await We.confirm({
      header: "Clear catalog app binding?",
      message: "The catalog will use the default app after this setting is saved.",
      acceptLabel: "Clear binding",
      rejectLabel: "Cancel"
    }) || t() !== A || o.value || !u.value || !i.value?.plugins.some((V) => V.references?.shell_bindings.includes(w)))) {
      o.value = !0, $(), p.value = "";
      try {
        if (await he.updateCatalogApp(A, ""), t() !== A) return;
        await M(!0) && (p.value = "Catalog app binding cleared.");
      } catch (V) {
        t() === A && O(V, "Could not clear the catalog app binding.");
      } finally {
        t() === A && (o.value = !1);
      }
    }
  }
  const c = T(() => r() && !o.value && i.value?.plugins.some((w) => Ud(w, i.value.as_of)) === !0);
  return ve(c, (w, A, V) => {
    if (!w) return;
    let q, te = !0;
    const N = () => {
      q = setTimeout(async () => {
        await M() && te && c.value && N();
      }, 2e3);
    };
    N(), V(() => {
      te = !1, clearTimeout(q);
    });
  }), { refreshPluginStatus: M, resetPlugin: L, resumePluginProjection: _, clearShellBinding: S };
}
const Pd = { class: "pim-stack pim-plugins" }, Rd = {
  key: 0,
  class: "muted small",
  role: "status"
}, Id = {
  key: 1,
  class: "muted"
}, Td = { key: 0 }, qd = { key: 1 }, Dd = { key: 2 }, Nd = { class: "pim-stack pim-plugin-recovery" }, Fd = { key: 0 }, zd = { key: 1 }, Ld = {
  key: 2,
  class: "small"
}, Bd = { class: "row pim-plugin-action" }, Md = {
  key: 0,
  class: "small"
}, Ed = {
  key: 1,
  class: "row pim-plugin-action"
}, Wd = { key: 0 }, Hd = { key: 1 }, Jd = { key: 2 }, Kd = { key: 3 }, Gd = { class: "small" }, Yd = { class: "row pim-plugin-action" }, Zd = { key: 0 }, Qd = { key: 1 }, Xd = { class: "row pim-plugin-action" }, er = {
  key: 4,
  class: "muted small"
}, tr = {
  key: 6,
  class: "muted small"
}, lr = { class: "pim-stack" }, ar = { key: 0 }, ir = { key: 1 }, sr = { key: 2 }, nr = { key: 3 }, or = { key: 4 }, dr = { key: 0 }, rr = { key: 5 }, ur = { key: 6 }, cr = {
  key: 0,
  class: "pim-ia-dialog"
}, pr = { class: "pim-ia-dialog-head" }, mr = { key: 1 }, vr = { key: 2 }, fr = { class: "row pim-ia-dialog-actions" }, gr = { class: "row wrap muted small" }, br = /* @__PURE__ */ fe({
  __name: "BuilderPlugins",
  props: {
    draft: {},
    schema: {},
    options: {},
    pluginConfigs: { default: () => ({}) },
    refusal: {},
    stale: { type: Boolean }
  },
  emits: ["remove", "reset", "resume", "refresh", "review", "clearShellBinding", "clearRefusal", "invalid-draft"],
  setup(t, { expose: r, emit: i }) {
    const n = t, o = i, m = /* @__PURE__ */ new Map([
      ["eq", "Equals"],
      ["in", "Is one of"],
      ["gt", "Greater than"],
      ["gte", "At least"],
      ["lt", "Less than"],
      ["lte", "At most"]
    ]), u = W({}), p = /* @__PURE__ */ new Map(), $ = W(/* @__PURE__ */ new Set()), O = W(/* @__PURE__ */ new Set());
    ve(() => O.value.size > 0, (F) => o("invalid-draft", F));
    function j(F, g, D) {
      g ? $.value.delete(F) : $.value.add(F), D ? O.value.add(F) : O.value.delete(F);
    }
    function H() {
      const F = q.value.find(({ plugin: g, chosen: D }) => D && $.value.has(g.plugin) && (O.value.has(g.plugin) || Object.hasOwn(n.pluginConfigs, g.plugin) || !g.active || n.refusal?.plugin === g.plugin));
      return F ? (u.value[F.plugin.plugin] = !0, Fe(() => p.get(F.plugin.plugin)?.reportValidity()), !1) : !0;
    }
    r({ reportValidity: H }), ve(() => n.refusal, (F) => {
      F && (u.value[F.plugin] = !0);
    }, { immediate: !0 });
    const M = W(), L = T(() => q.value.find((F) => F.plugin.plugin === M.value)), _ = T(() => L.value?.plugin), S = T(() => n.schema.access.admin), c = T(() => Je(n.schema)), w = T(() => n.draft.plugins ?? []), A = T(() => new Map(n.schema.plugins.map((F) => [F.plugin, F]))), V = T(() => {
      const F = /* @__PURE__ */ new Map();
      for (const [g, D] of Object.entries(n.schema.attributes)) {
        if (!D.plugin) continue;
        const U = F.get(D.plugin) ?? [];
        U.push(Y(g)), F.set(D.plugin, U);
      }
      return F;
    }), q = T(() => n.options.plugins.map((F) => {
      const g = A.value.get(F.plugin) ?? F, D = Od(g, n.schema.as_of), U = w.value.some((G) => G.use === g.plugin), le = n.refusal?.plugin === g.plugin ? n.refusal : void 0;
      return {
        option: F,
        plugin: g,
        status: D,
        chosen: U,
        refusal: le,
        title: me(g.title ?? F.title, g.installed ? "Plugin" : "Unavailable plugin"),
        label: le || O.value.has(g.plugin) ? "Needs configuration" : !g.active && D?.kind === "failed" ? "Unavailable" : D?.label ?? (U ? g.active ? "Enabled" : "Turns on when applied" : g.active ? "Turns off when applied" : "Available"),
        severity: le || O.value.has(g.plugin) ? "warn" : D?.severity ?? (U === g.active ? U ? "success" : "secondary" : "info"),
        configurable: U && g.installed && D?.kind !== "failed" && D?.kind !== "notAdmitted" && (Object.keys(F.config_schema.properties ?? {}).length > 0 || D?.kind === "config"),
        needs: F.requires.map(ne),
        usedBy: n.options.plugins.filter((G) => G.requires.includes(g.plugin) && w.value.some((Ce) => Ce.use === G.plugin)).map((G) => ne(G.plugin)),
        open: u.value[g.plugin] ?? (U && (!g.active || !!n.pluginConfigs[g.plugin]) || !!(g.active && D && D.kind !== "pending"))
      };
    })), te = T(() => Vd(q.value, (F) => F.option.category, (F) => F.plugin.active)), N = Nt(Kt, void 0);
    ve(() => N?.selected.value, (F, g) => {
      for (const [D, U] of [[g, !1], [F, !0]])
        D?.startsWith("plugins/") && (u.value[D.slice(8)] = U);
    }, { immediate: !0 });
    function ne(F) {
      return me(n.options.plugins.find((g) => g.plugin === F)?.title, "Another plugin");
    }
    function xe(F, g) {
      u.value[F] = g, N?.choose("plugins", F, g);
    }
    function $e(F, g) {
      const D = g.map((U) => m.get(U)).filter(Boolean);
      return [Y(F), D.join(", ")].filter(Boolean).join(" · ");
    }
    function oe(F, g) {
      c.value && (g && !w.value.some((D) => D.use === F) && ((n.draft.plugins ??= []).push({ use: F }), u.value[F] = !0), g || (u.value[F] = !1, n.draft.plugins = w.value.filter((D) => D.use !== F), delete n.pluginConfigs[F], n.refusal?.plugin === F && o("clearRefusal"), A.value.get(F)?.active && o("remove", "plugins", F)));
    }
    function X(F, g) {
      u.value[F] = !0;
      const D = n.pluginConfigs[F] ?? A.value.get(F)?.config ?? {};
      n.pluginConfigs[F] = g, n.refusal?.plugin === F && JSON.stringify(D[n.refusal.field]) !== JSON.stringify(g[n.refusal.field]) && o("clearRefusal");
    }
    const K = T(() => n.draft.scopes ?? []);
    function I(F) {
      return K.value.includes(F.id);
    }
    function f(F, g) {
      c.value && (g && !I(F) && (n.draft.scopes ??= []).push(F.id), !g && I(F) && (K.value.splice(K.value.indexOf(F.id), 1), n.schema.declaration.scopes?.includes(F.id) && o("remove", "scopes", F.id)));
    }
    const k = T(() => {
      const F = _.value;
      if (!F) return [];
      const g = F.references;
      return [
        { label: "Fields", items: (g?.fields ?? Object.entries(n.schema.attributes).filter(([, U]) => U.plugin === F.plugin).map(([U]) => U)).map((U) => ({ id: U, title: me(Y(U), "Field") })) },
        { label: "Product filter sets", items: (g?.scopes ?? []).map((U) => ({
          id: U,
          title: me(n.options.scopes.find((le) => le.id === U)?.title, "Unavailable filter set")
        })) },
        { label: "Catalog app binding", items: (g?.shell_bindings ?? []).map((U) => ({ id: U, title: "Catalog app" })) },
        { label: "Readiness checks", items: (g?.checks ?? []).map((U) => ({ id: U, title: "Readiness check" })) },
        { label: "Dependent plugins", items: (g?.plugins ?? []).map((U) => ({
          id: U,
          title: me(A.value.get(U)?.title, "Dependent plugin")
        })) }
      ].filter((U) => U.items.length);
    });
    function J(F) {
      for (const g of F.references?.scopes ?? [])
        K.value.includes(g) && (n.draft.scopes = K.value.filter((D) => D !== g), o("remove", "scopes", g));
      M.value = void 0, oe(F.plugin, !1), o("review");
    }
    return (F, g) => (e(), s("div", Pd, [
      S.value && q.value.some((D) => D.chosen !== D.plugin.active || Object.hasOwn(t.pluginConfigs, D.plugin.plugin)) ? (e(), s("p", Rd, "Plugin changes take effect after you review and apply them.")) : d("", !0),
      q.value.length === 0 ? (e(), s("p", Id, "No plugin is installed.")) : d("", !0),
      (e(!0), s(ee, null, se(te.value, (D) => (e(), R(pl, {
        key: D.title,
        title: D.title || void 0,
        count: D.title ? D.rows.length : void 0
      }, {
        default: C(() => [
          (e(!0), s(ee, null, se(D.rows, ({ option: U, plugin: le, status: G, chosen: Ce, title: ke, label: Re, severity: Ke, refusal: z, configurable: B, needs: E, usedBy: x, open: pe }) => (e(), R(ml, {
            key: le.plugin,
            "data-plugin": le.plugin,
            title: ke,
            description: U.description && a(me)(U.description, "") || void 0,
            "expand-label": B ? "Configure" : "Details",
            "keep-mounted": O.value.has(le.plugin),
            open: pe,
            "onUpdate:open": (Z) => xe(le.plugin, Z)
          }, Ae({
            status: C(() => [
              h(a(Ve), {
                class: "kx-tag-sm pim-plugin-state",
                severity: Ke,
                value: Re
              }, null, 8, ["severity", "value"])
            ]),
            default: C(() => [
              l("div", Nd, [
                G?.kind === "failed" ? (e(), R(a(je), {
                  key: 0,
                  severity: "warn",
                  role: "alert"
                }, {
                  default: C(() => [
                    a(Ad)(le) ? (e(), s("p", Fd, "This package uses a plugin interface this deployment cannot run. Restore a compatible package to use this plugin.")) : (e(), s("p", zd, "The catalog could not set up this plugin. Check the status after resolving the setup problem.")),
                    le.active && G.projection?.[1].parked ? (e(), s("p", Ld, "Background update: Paused")) : d("", !0),
                    l("div", Bd, [
                      S.value && le.references ? (e(), R(a(Q), {
                        key: 0,
                        label: "Review references",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: (Z) => M.value = le.plugin
                      }, null, 8, ["onClick"])) : (e(), R(a(Q), {
                        key: 1,
                        label: "Check status",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: g[0] || (g[0] = (Z) => o("refresh"))
                      }))
                    ])
                  ]),
                  _: 2
                }, 1024)) : G?.kind === "reset" ? (e(), R(a(je), {
                  key: 1,
                  severity: "warn"
                }, {
                  default: C(() => [
                    g[6] || (g[6] = l("p", null, "The event history this background update needs was removed.", -1)),
                    G.error?.max_pruned_seq !== void 0 ? (e(), s("p", Md, "Earliest retained position " + b(G.error.max_pruned_seq + 1) + ".", 1)) : d("", !0),
                    S.value ? (e(), s("div", Ed, [
                      h(a(Q), {
                        label: "Reset background updates",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: t.stale,
                        onClick: (Z) => o("reset", le.plugin)
                      }, null, 8, ["disabled", "onClick"])
                    ])) : d("", !0)
                  ]),
                  _: 2
                }, 1024)) : G?.projection && (G.kind === "paused" || G.kind === "degraded" || G.kind === "catchingUp") ? (e(), R(a(je), {
                  key: 2,
                  severity: G.kind === "catchingUp" ? "info" : "warn"
                }, {
                  default: C(() => [
                    G.projection[1].status === "paused" ? (e(), s("p", Wd, "This update was paused.")) : G.kind === "paused" ? (e(), s("p", Hd, "The background worker stopped.")) : G.kind === "degraded" ? (e(), s("p", Jd, "The background worker reported an error.")) : (e(), s("p", Kd, "This update is processing catalog changes.")),
                    l("p", Gd, "Last applied position " + b(G.projection[1].last_seq) + ".", 1),
                    l("div", Yd, [
                      S.value && G.projection[1].status === "paused" ? (e(), R(a(Q), {
                        key: 0,
                        label: "Resume background update",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: t.stale,
                        onClick: (Z) => o("resume", le.plugin, G.projection[0])
                      }, null, 8, ["disabled", "onClick"])) : G.kind === "paused" && S.value ? (e(), R(a(Q), {
                        key: 1,
                        label: "Reset background updates",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: t.stale,
                        onClick: (Z) => o("reset", le.plugin)
                      }, null, 8, ["disabled", "onClick"])) : (e(), R(a(Q), {
                        key: 2,
                        label: "Check status",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: g[1] || (g[1] = (Z) => o("refresh"))
                      }))
                    ])
                  ]),
                  _: 2
                }, 1032, ["severity"])) : G?.kind === "notAdmitted" || G?.kind === "uninstalled" ? (e(), R(a(je), {
                  key: 3,
                  severity: "warn"
                }, {
                  default: C(() => [
                    G.kind === "notAdmitted" ? (e(), s("p", Zd, "This deployment has not admitted this plugin.")) : (e(), s("p", Qd, "The package was removed while it was still enabled for this catalog.")),
                    l("div", Xd, [
                      h(a(Q), {
                        label: "Review references",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: (Z) => M.value = le.plugin
                      }, null, 8, ["onClick"])
                    ])
                  ]),
                  _: 2
                }, 1024)) : d("", !0),
                V.value.get(le.plugin)?.length ? (e(), s("p", er, " Adds fields for " + b(V.value.get(le.plugin)?.join(", ")) + ". ", 1)) : d("", !0),
                B ? (e(), R(Gt, {
                  key: 5,
                  ref_for: !0,
                  ref: (Z) => {
                    Z ? a(p).set(le.plugin, Z) : a(p).delete(le.plugin);
                  },
                  disabled: !S.value,
                  schema: U.config_schema,
                  "model-value": t.pluginConfigs[le.plugin] ?? le.config ?? {},
                  problem: G?.kind === "config" && !Object.hasOwn(t.pluginConfigs, le.plugin) ? G.error : void 0,
                  "plugin-id": G?.kind === "config" ? le.plugin : void 0,
                  refusal: z,
                  onValidity: (Z, re) => j(le.plugin, Z, re),
                  "onUpdate:modelValue": (Z) => X(le.plugin, Z)
                }, null, 8, ["disabled", "schema", "model-value", "problem", "plugin-id", "refusal", "onValidity", "onUpdate:modelValue"])) : !G || G.kind === "pending" ? (e(), s("p", tr, b(Ce ? "This plugin has no settings for this catalog." : "Turn the plugin on to use it in this catalog."), 1)) : d("", !0),
                h(ze, {
                  class: "small pim-ia-disclosure pim-error-code",
                  label: "Technical details"
                }, {
                  default: C(() => [
                    l("dl", lr, [
                      l("div", null, [
                        g[7] || (g[7] = l("dt", null, "Plugin ID", -1)),
                        l("dd", null, [
                          l("code", null, b(le.plugin), 1)
                        ])
                      ]),
                      (le.interface_version ?? U.interface_version) != null ? (e(), s("div", ar, [
                        g[8] || (g[8] = l("dt", null, "Interface version", -1)),
                        l("dd", null, b(le.interface_version ?? U.interface_version), 1)
                      ])) : d("", !0),
                      G?.error?.message ? (e(), s("div", ir, [
                        g[9] || (g[9] = l("dt", null, "Error", -1)),
                        l("dd", null, b(G.error.message), 1)
                      ])) : d("", !0),
                      G?.error?.code ? (e(), s("div", sr, [
                        g[10] || (g[10] = l("dt", null, "Error code", -1)),
                        l("dd", null, [
                          l("code", null, b(G.error.code), 1)
                        ])
                      ])) : d("", !0),
                      G?.error?.projection ? (e(), s("div", nr, [
                        g[11] || (g[11] = l("dt", null, "Background update", -1)),
                        l("dd", null, [
                          l("code", null, b(G.error.projection), 1)
                        ])
                      ])) : d("", !0),
                      G?.projection && (G.kind === "paused" || G.kind === "degraded" || G.kind === "catchingUp") ? (e(), s("div", or, [
                        g[12] || (g[12] = l("dt", null, "Background update", -1)),
                        l("dd", null, [
                          l("code", null, b(G.projection[0]), 1),
                          G.projection[1].error ? (e(), s("span", dr, " · " + b(G.projection[1].error), 1)) : d("", !0)
                        ])
                      ])) : d("", !0),
                      le.installed ? (e(), s("div", rr, [...g[13] || (g[13] = [
                        l("dt", null, "Configuration tool", -1),
                        l("dd", null, [
                          l("code", null, "PIMConfigurePlugin")
                        ], -1)
                      ])])) : d("", !0),
                      le.tools.length ? (e(), s("div", ur, [
                        g[14] || (g[14] = l("dt", null, "Plugin tools", -1)),
                        l("dd", null, [
                          l("ul", null, [
                            (e(!0), s(ee, null, se(le.tools, (Z) => (e(), s("li", { key: Z }, [
                              l("code", null, b(Z), 1)
                            ]))), 128))
                          ])
                        ])
                      ])) : d("", !0)
                    ])
                  ]),
                  _: 2
                }, 1024)
              ])
            ]),
            _: 2
          }, [
            E.length || x.length ? {
              name: "meta",
              fn: C(() => [
                E.length ? (e(), s("span", Td, "Needs " + b(a(vl)(E)), 1)) : d("", !0),
                E.length && x.length ? (e(), s("span", qd, " · ")) : d("", !0),
                x.length ? (e(), s("span", Dd, "Used by " + b(a(vl)(x)), 1)) : d("", !0)
              ]),
              key: "0"
            } : void 0,
            c.value && le.installed && (!G || G.kind === "pending") ? {
              name: "actions",
              fn: C(() => [
                h(a(pt), {
                  "aria-label": "Enable " + ke,
                  "model-value": Ce,
                  "onUpdate:modelValue": (Z) => oe(le.plugin, Z)
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ]),
              key: "1"
            } : void 0
          ]), 1032, ["data-plugin", "title", "description", "expand-label", "keep-mounted", "open", "onUpdate:open"]))), 128))
        ]),
        _: 2
      }, 1032, ["title", "count"]))), 128)),
      h(xt, {
        visible: !!_.value,
        label: "Plugin references",
        onClose: g[5] || (g[5] = (D) => M.value = void 0)
      }, {
        default: C(() => [
          L.value && _.value ? (e(), s("section", cr, [
            l("header", pr, [
              l("div", null, [
                g[15] || (g[15] = l("h2", null, "Plugin references", -1)),
                l("p", null, b(L.value.title), 1)
              ])
            ]),
            k.value.length ? (e(), s(ee, { key: 0 }, [
              g[16] || (g[16] = l("p", null, "Replace or remove these references before deactivating the plugin. You can also restore the package to keep using them.", -1)),
              (e(!0), s(ee, null, se(k.value, (D) => (e(), s("div", {
                key: D.label
              }, [
                l("h3", null, b(D.label), 1),
                l("ul", null, [
                  (e(!0), s(ee, null, se(D.items, (U) => (e(), s("li", {
                    key: U.id
                  }, b(U.title), 1))), 128))
                ])
              ]))), 128))
            ], 64)) : (e(), s("p", mr, "Use the catalog review to see what deactivating this plugin would change.")),
            _.value.references?.scopes.length && !_.value.references?.shell_bindings.length ? (e(), s("p", vr, "Reviewing removal also includes these product filter sets.")) : d("", !0),
            h(ze, {
              class: "small pim-error-code pim-ia-disclosure",
              label: "Technical details"
            }, {
              default: C(() => [
                l("p", null, [
                  g[17] || (g[17] = ae("Plugin ", -1)),
                  l("code", null, b(_.value.plugin), 1)
                ]),
                (e(!0), s(ee, null, se(k.value, (D) => (e(), s("div", {
                  key: D.label
                }, [
                  l("p", null, b(D.label), 1),
                  l("ul", null, [
                    (e(!0), s(ee, null, se(D.items, (U) => (e(), s("li", {
                      key: U.id
                    }, [
                      l("code", null, b(U.id), 1)
                    ]))), 128))
                  ])
                ]))), 128))
              ]),
              _: 1
            }),
            l("div", fr, [
              S.value && _.value.references?.shell_bindings.length ? (e(), R(a(Q), {
                key: 0,
                label: "Clear catalog app binding",
                severity: "secondary",
                outlined: "",
                disabled: t.stale,
                onClick: g[2] || (g[2] = (D) => o("clearShellBinding", _.value.references.shell_bindings[0]))
              }, null, 8, ["disabled"])) : c.value ? (e(), R(a(Q), {
                key: 1,
                label: "Review removal",
                disabled: t.stale,
                onClick: g[3] || (g[3] = (D) => J(_.value))
              }, null, 8, ["disabled"])) : d("", !0),
              h(a(Q), {
                label: "Close",
                severity: "secondary",
                outlined: "",
                onClick: g[4] || (g[4] = (D) => M.value = void 0)
              })
            ])
          ])) : d("", !0)
        ]),
        _: 1
      }, 8, ["visible"]),
      t.options.scopes.length ? (e(), R(pl, {
        key: 2,
        title: "Product filters",
        count: t.options.scopes.length
      }, {
        default: C(() => [
          (e(!0), s(ee, null, se(t.options.scopes, (D) => (e(), R(ml, {
            key: D.id,
            title: a(me)(D.title, "Filter set"),
            description: "Adds ways to filter products in this catalog.",
            "expand-label": "Details",
            open: !!u.value["scope:" + D.id],
            "onUpdate:open": (U) => xe("scope:" + D.id, U)
          }, Ae({
            status: C(() => [
              h(a(Ve), {
                class: "kx-tag-sm pim-plugin-state",
                severity: I(D) ? "success" : "secondary",
                value: I(D) ? "In use" : "Available"
              }, null, 8, ["severity", "value"])
            ]),
            default: C(() => [
              l("div", gr, [
                g[18] || (g[18] = l("span", null, "Filters", -1)),
                (e(!0), s(ee, null, se(D.filters, (U, le) => (e(), R(a(Ve), {
                  key: le,
                  class: "kx-tag-sm small",
                  severity: "secondary",
                  value: $e(le, U.ops)
                }, null, 8, ["value"]))), 128)),
                l("span", null, b(a(Y)(D.access)) + " access required", 1)
              ]),
              h(ze, {
                class: "small pim-ia-disclosure",
                label: "Technical details"
              }, {
                default: C(() => [
                  l("p", null, [
                    g[19] || (g[19] = ae("Filter set ID ", -1)),
                    l("code", null, b(D.id), 1),
                    g[20] || (g[20] = ae(". Product filter sets are ", -1)),
                    g[21] || (g[21] = l("code", null, "scopes", -1)),
                    g[22] || (g[22] = ae(" in ", -1)),
                    g[23] || (g[23] = l("code", null, "PIMQuery", -1)),
                    g[24] || (g[24] = ae("; use the ID in ", -1)),
                    g[25] || (g[25] = l("code", null, "scopes[].id", -1)),
                    g[26] || (g[26] = ae(".", -1))
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, [
            c.value ? {
              name: "actions",
              fn: C(() => [
                h(a(pt), {
                  "aria-label": "Use " + a(me)(D.title, "Filter set"),
                  "model-value": I(D),
                  "onUpdate:modelValue": (U) => f(D, U)
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["title", "open", "onUpdate:open"]))), 128))
        ]),
        _: 1
      }, 8, ["count"])) : d("", !0)
    ]));
  }
});
async function yr(t) {
  const r = await na(`/api/v1/pim-admin/catalogs/${encodeURIComponent(t)}/policy_defaults`, "policy defaults");
  if (r.audit !== "fields" && r.audit !== "off" || !["audit_days", "trash_days", "tombstone_days"].every((i) => typeof r[i] == "number" && Number.isSafeInteger(r[i])))
    throw new Error("Policy defaults are unavailable.");
  for (const [i, n] of Object.entries(Vl)) {
    const o = r[i];
    if (typeof o != "number" || !Number.isSafeInteger(o) || o < n.min || o > n.max) throw new Error(`Policy ${i} is unavailable.`);
  }
  return r;
}
const Vl = {
  proposal_days: {
    min: 1,
    max: 3650,
    title: "Proposal retention (days)",
    global: !1
  },
  completed_work_days: {
    min: 1,
    max: 3650,
    title: "Completed release work retention (days)",
    global: !1
  },
  abandoned_work_days: {
    min: 1,
    max: 3650,
    title: "Abandoned release work retention (days)",
    global: !1
  },
  import_days: {
    min: 1,
    max: 3650,
    title: "Completed import retention (days)",
    global: !1
  },
  pending_creation_days: {
    min: 1,
    max: 3650,
    title: "Unfinished catalog expiry (days)",
    global: !0
  },
  proposal_count: {
    min: 1,
    max: 1e3,
    title: "Proposal quota",
    global: !1
  },
  proposal_bytes: {
    min: 1024,
    max: 262144,
    title: "Proposal size (bytes)",
    global: !1
  },
  command_deadline_ms: {
    min: 100,
    max: 5e3,
    title: "Time limit per catalog change (ms)",
    global: !1
  },
  maintenance_rows: {
    min: 20,
    max: 500,
    title: "Records per cleanup pass",
    global: !0
  },
  maintenance_catalogs: {
    min: 1,
    max: 10,
    title: "Catalogs per cleanup pass",
    global: !0
  },
  rebuild_rows: {
    min: 1,
    max: 500,
    title: "Products per rebuild step",
    global: !1
  },
  job_batches: {
    min: 1,
    max: 20,
    title: "Product groups per work session",
    global: !1
  },
  import_rows: {
    min: 1,
    max: 200,
    title: "Products per import step",
    global: !1
  }
}, hr = { class: "form" }, kr = {
  key: 0,
  class: "muted small pim-policy-intro"
}, _r = {
  key: 1,
  class: "muted small pim-policy-status",
  role: "status"
}, wr = {
  key: 0,
  class: "pim-bsection-head"
}, $r = { class: "pim-policy-copy" }, Cr = ["for"], xr = ["id"], Vr = { key: 0 }, Sr = {
  key: 0,
  class: "pim-policy-value"
}, Ur = {
  key: 0,
  class: "muted small"
}, Or = /* @__PURE__ */ fe({
  __name: "BuilderPolicy",
  props: {
    draft: {},
    catalogId: {},
    defaults: {},
    disabled: { type: Boolean },
    defaultsOnly: { type: Boolean }
  },
  setup(t) {
    const r = t, i = W(), n = T(() => r.defaults ?? i.value), o = W(), m = W(!1);
    async function u() {
      if (!(r.defaults || r.disabled)) {
        o.value = void 0, m.value = !0;
        try {
          i.value = await yr(r.catalogId ?? "");
        } catch (c) {
          o.value = Le(c, "Could not read policy defaults.");
        } finally {
          m.value = !1;
        }
      }
    }
    vt(u);
    const p = T(() => r.draft.policy ?? {}), $ = [
      { key: "audit", title: "Audit trail", hint: "Fields records each value change. Off records only lifecycle, schema and release history.", kind: "enum" },
      { key: "audit_days", title: "Audit retention (days)", hint: "0 uses the 365-day default. History always expires.", kind: "int", min: 0, max: 106751 },
      { key: "trash_days", title: "Trash window (days)", hint: "How long a deleted product stays restorable.", kind: "int", min: 1, max: 106751 },
      { key: "tombstone_days", title: "Deleted product notices (days)", hint: "How long feeds report a purged product as deleted.", kind: "int", min: 1, max: 106751 }
    ], O = {
      proposal_days: "How long proposals stay in this catalog before removal.",
      proposal_count: "Maximum number of stored proposals in this catalog.",
      completed_work_days: "How long finished release work stays in this catalog.",
      abandoned_work_days: "How long unfinished release work stays before removal.",
      import_days: "How long finished imports stay in this catalog.",
      pending_creation_days: "How long an unfinished catalog creation stays before removal.",
      proposal_bytes: "Maximum data size of one proposal in this catalog.",
      command_deadline_ms: "Maximum time one catalog change can run before it stops.",
      maintenance_rows: "Maximum records cleaned up in one maintenance pass.",
      maintenance_catalogs: "Maximum catalogs cleaned up in one maintenance pass.",
      rebuild_rows: "Maximum products updated together during a catalog rebuild.",
      job_batches: "Maximum groups of products processed in one background work session.",
      import_rows: "Maximum products read together from an import."
    };
    function j(c) {
      const w = Vl[c];
      return { key: c, ...w, kind: "int", hint: O[c] };
    }
    $.push(...["completed_work_days", "abandoned_work_days", "import_days"].map(j));
    const H = ["proposal_days", "proposal_count"].map(j), M = ["command_deadline_ms", "rebuild_rows", "job_batches", "import_rows", "proposal_bytes", "maintenance_rows", "maintenance_catalogs", "pending_creation_days"].map(j), L = [
      { id: "retention", title: "Retention", keys: $ },
      { id: "proposals", title: "Proposals", keys: H },
      { id: "advanced", title: "", keys: M }
    ], _ = T(() => [
      { value: "inherited", label: n.value ? `${n.value.audit === "fields" ? "Fields" : "Off"} (default)` : "Deployment default" },
      { value: "fields", label: "Fields" },
      { value: "off", label: "Off" }
    ]);
    function S(c, w) {
      const A = r.draft.policy ?? (r.draft.policy = {});
      A[c] = w == null || w === "" || w === "inherited" ? !1 : w;
    }
    return (c, w) => (e(), s("section", hr, [
      t.defaultsOnly ? d("", !0) : (e(), s("p", kr, "Empty fields inherit the deployment settings.")),
      m.value ? (e(), s("p", _r, "Loading deployment defaults…")) : d("", !0),
      o.value ? (e(), R(ot, {
        key: 2,
        error: o.value
      }, {
        default: C(() => [
          h(a(Q), {
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: u
          }, {
            default: C(() => [...w[0] || (w[0] = [
              ae("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["error"])) : d("", !0),
      (e(), s(ee, null, se(L, (A) => h(fl(A.id === "advanced" ? ze : "section"), aa({
        key: A.id,
        ref_for: !0
      }, A.id === "advanced" ? { label: "Advanced processing settings" } : { "aria-label": A.title }, {
        "data-policy-group": A.id,
        class: "pim-policy-group"
      }), {
        default: C(() => [
          A.title ? (e(), s("header", wr, [
            l("h3", null, b(A.title), 1)
          ])) : d("", !0),
          (e(!0), s(ee, null, se(A.keys, (V) => (e(), s("div", {
            key: V.key,
            class: "pim-policy-row"
          }, [
            l("div", $r, [
              l("label", {
                for: "pol-" + V.key
              }, b(V.title), 9, Cr),
              l("p", {
                id: "pol-help-" + V.key
              }, [
                ae(b(V.hint), 1),
                V.global ? (e(), s("span", Vr, " Managed in deployment settings.")) : d("", !0)
              ], 8, xr)
            ]),
            t.defaultsOnly ? (e(), s("p", Sr, [
              ae(b(n.value?.[V.key] === "fields" ? "Record field changes" : n.value?.[V.key] === "off" ? "Lifecycle and release history" : n.value?.[V.key] ?? "Unavailable") + " ", 1),
              p.value[V.key] !== void 0 && p.value[V.key] !== !1 ? (e(), s("span", Ur, " · Catalog override applies")) : d("", !0)
            ])) : V.kind === "enum" ? (e(), R(a(Oe), {
              key: 1,
              disabled: t.disabled,
              "input-id": "pol-" + V.key,
              "aria-describedby": "pol-help-" + V.key,
              class: "pim-policy-control",
              "model-value": typeof p.value[V.key] == "string" ? p.value[V.key] : "inherited",
              options: _.value,
              "option-label": "label",
              "option-value": "value",
              appendTo: "self",
              "onUpdate:modelValue": (q) => S(V.key, q)
            }, null, 8, ["disabled", "input-id", "aria-describedby", "model-value", "options", "onUpdate:modelValue"])) : (e(), R(a(ua), {
              key: 2,
              disabled: t.disabled || V.global,
              "input-id": "pol-" + V.key,
              "aria-describedby": "pol-help-" + V.key,
              class: "pim-policy-control",
              "model-value": V.global ? Number(n.value?.[V.key] ?? 0) || null : typeof p.value[V.key] == "number" ? Number(p.value[V.key]) : null,
              min: V.min ?? (V.key === "audit_days" ? 0 : 1),
              max: V.max,
              step: 1,
              placeholder: n.value ? "Default: " + n.value[V.key] : "Deployment default",
              "onUpdate:modelValue": (q) => S(V.key, q)
            }, null, 8, ["disabled", "input-id", "aria-describedby", "model-value", "min", "max", "placeholder", "onUpdate:modelValue"]))
          ]))), 128))
        ]),
        _: 2
      }, 1040, ["data-policy-group"])), 64))
    ]));
  }
}), Ar = { class: "form" }, jr = { class: "pim-aspect" }, Pr = { class: "pim-aspect-head" }, Rr = {
  key: 0,
  class: "muted small"
}, Ir = /* @__PURE__ */ fe({
  __name: "BuilderDeclaration",
  props: {
    draft: {},
    readonly: { type: Boolean }
  },
  emits: ["replace", "validity"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = W(JSON.stringify(i.draft, null, 2)), m = W("");
    et(() => n("validity", !0)), ve(() => i.draft, (p) => {
      o.value = JSON.stringify(p, null, 2), m.value = "";
    }, { deep: !0 });
    function u() {
      if (!i.readonly)
        try {
          const p = Na(o.value);
          m.value = "", n("validity", !0), n("replace", p);
        } catch (p) {
          n("validity", !1), m.value = "Invalid declaration: " + (p instanceof Error ? p.message : String(p));
        }
    }
    return (p, $) => (e(), s("section", Ar, [
      l("div", jr, [
        l("header", Pr, [
          $[1] || ($[1] = l("h3", null, "Declaration", -1)),
          t.readonly ? d("", !0) : (e(), s("span", Rr, "edits apply to the draft when the JSON parses"))
        ]),
        m.value ? (e(), R(a(je), {
          key: 0,
          severity: "error",
          role: "alert"
        }, {
          default: C(() => [
            ae(b(m.value), 1)
          ]),
          _: 1
        })) : d("", !0),
        h(a(yl), {
          modelValue: o.value,
          "onUpdate:modelValue": $[0] || ($[0] = (O) => o.value = O),
          readonly: t.readonly,
          "aria-label": "Catalog declaration",
          rows: "28",
          spellcheck: "false",
          onInput: u,
          onBlur: u,
          class: "mono pim-json-edit"
        }, null, 8, ["modelValue", "readonly"])
      ])
    ]));
  }
});
let Tt;
function Tr() {
  if (!Tt) {
    let t;
    try {
      t = Promise.resolve(Ht.get("/api/v1/settings/tabs"));
    } catch {
      t = Promise.reject(new Error("unavailable"));
    }
    Tt = t.then(
      (r) => {
        const i = r?.data;
        return i?.success !== !0 || !Array.isArray(i.tabs) ? /* @__PURE__ */ new Set() : new Set(i.tabs.map((n) => n?.key).filter((n) => typeof n == "string"));
      },
      () => /* @__PURE__ */ new Set()
    );
  }
  return Tt;
}
function qr(t) {
  return Tr().then((r) => r.has(t));
}
function Dr(t) {
  const r = W(!1);
  return qr(t).then((i) => {
    r.value = i;
  }), r;
}
let qt;
function Nr() {
  if (!qt) {
    let t;
    try {
      t = Promise.resolve(Ht.get("/api/v1/nav/list"));
    } catch {
      t = Promise.reject(new Error("unavailable"));
    }
    qt = t.then(
      (r) => {
        const i = r?.data;
        return i?.success !== !0 || !Array.isArray(i.items) ? /* @__PURE__ */ new Set() : new Set(i.items.map((n) => n?.path).filter((n) => typeof n == "string"));
      },
      () => /* @__PURE__ */ new Set()
    );
  }
  return qt;
}
function Fr(t) {
  return Nr().then((r) => r.has(t));
}
function zr(t) {
  const r = W(!1);
  return Fr(t).then((i) => {
    r.value = i;
  }), r;
}
const Lr = { class: "pim-section-layout" }, Br = { class: "kx-main" }, Mr = ["aria-label"], Er = { class: "pim-builder-main" }, Wr = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, Hr = ["disabled", "inert"], Jr = {
  key: 0,
  class: "form pim-card-body pad pim-ia-action"
}, Kr = {
  key: 0,
  class: "muted small"
}, Gr = {
  key: 1,
  class: "muted small"
}, Yr = { class: "pim-overview-grid" }, Zr = { class: "kx-head-icon" }, Qr = { class: "kx-card-id" }, Xr = { class: "kx-card-name" }, eu = { class: "kx-card-meta" }, tu = {
  key: 0,
  class: "kx-card-desc"
}, lu = { class: "pim-overview-actions" }, au = { class: "pim-advanced-actions" }, iu = {
  key: 0,
  class: "pim-ia-action"
}, su = { class: "pim-ia-action" }, nu = {
  key: 2,
  class: "pim-ia-content"
}, ou = { class: "pim-ia-dialog" }, du = { class: "pim-ia-dialog-head" }, ru = {
  key: 0,
  class: "dialog-actions"
}, uu = ["aria-labelledby"], cu = { class: "pim-ia-dialog-head" }, pu = ["id"], mu = { class: "pim-ia-review-impact" }, vu = { key: 0 }, fu = { key: 1 }, gu = { key: 2 }, bu = { key: 3 }, yu = { key: 4 }, hu = { key: 5 }, ku = { key: 0 }, _u = {
  key: 0,
  class: "pim-plan-list"
}, wu = { key: 1 }, $u = {
  key: 1,
  class: "pim-plan-list"
}, Cu = {
  key: 2,
  class: "pim-ia-review-impact"
}, xu = {
  key: 0,
  class: "row pim-review-confirm"
}, Vu = ["for"], Su = { class: "dialog-actions pim-ia-dialog-actions" }, Uu = /* @__PURE__ */ fe({
  __name: "SchemaBuilder",
  props: {
    catalogId: {},
    embedded: { type: Boolean },
    title: {},
    catalog: {},
    backLabel: {},
    focusBack: { type: Boolean },
    route: {}
  },
  emits: ["applied", "back", "dirty-changed", "navigate", "catalog-updated"],
  setup(t, { emit: r }) {
    const i = t, n = r, o = Dr("settings"), m = zr("/pim"), u = {
      General: { question: "Catalog setup", items: [
        { label: "Overview", icon: "tabler:layout-dashboard" },
        { label: "History", icon: "tabler:history" }
      ] },
      Products: { question: "What does a product look like?", items: [
        { label: "Families", icon: "tabler:packages" },
        { label: "Fields", icon: "tabler:list-details" },
        { label: "Form layout", icon: "tabler:layout" }
      ] },
      Values: { question: "Which values can products use?", items: [
        { label: "Dimensions", icon: "tabler:dimensions" },
        { label: "Vocabularies", icon: "tabler:book" }
      ] },
      Channels: { question: "Where does product data come from and go?", items: [
        { label: "Channels", icon: "tabler:broadcast" },
        { label: "Sources", icon: "tabler:database-import" }
      ] },
      Access: { question: "Who can use this catalog?", items: [{ label: "Access", icon: "tabler:users" }] },
      Plugins: { question: "What can this catalog do?", items: [{ label: "Plugins", icon: "tabler:puzzle" }] }
    }, p = {
      Overview: "overview",
      History: "history",
      Families: "families",
      Fields: "fields",
      "Form layout": "form-layout",
      Dimensions: "dimensions",
      Vocabularies: "vocabularies",
      Channels: "channels",
      Sources: "sources",
      Access: "access",
      Plugins: "plugins"
    }, $ = W(""), O = W("General"), j = W("Overview"), H = W(""), M = W(), L = T(() => M.value?.from === "Channels" ? "Families" : M.value ? "Fields" : void 0), _ = W(), S = W(!1), c = W(), w = W(""), A = Object.keys(u).map((y) => ({
      heading: y === "Channels" ? "Publishing and imports" : y,
      items: u[y].items.map((v) => ({ ...v, value: v.label, section: y }))
    })), V = [
      ...A.filter((y) => y.items.length > 1),
      { heading: "Manage catalog", items: A.filter((y) => y.items.length === 1).flatMap((y) => y.items) }
    ], q = V.flatMap((y) => y.items), te = T(() => U.value && le.value ? [
      { ...V[0], heading: i.title || "Catalog" },
      ...V.slice(1)
    ] : []), N = T(() => i.backLabel ? {
      value: "all-catalogs",
      label: i.embedded ? "All catalogs" : i.backLabel,
      icon: "tabler:table"
    } : void 0), ne = W();
    ve(ne, (y) => {
      i.focusBack && y?.$el.querySelector(".kx-settings-rail-item")?.focus();
    }, { flush: "post", once: !0 });
    function xe(y) {
      if (y === "all-catalogs") {
        n("back");
        return;
      }
      const v = q.find((P) => P.label === y);
      v && X(v.section, v.label);
    }
    function $e(y, v, P = "") {
      const ie = j.value !== v;
      O.value = y, j.value = v, $.value = P ? p[v] + "/" + P : "", ie && (w.value = "", c.value && (c.value.scrollTop = 0));
    }
    function oe(y, v, P = "") {
      $e(y, v, P), i.route !== void 0 && n("navigate", [p[v], ...P ? [encodeURIComponent(P)] : []].join("/"));
    }
    function X(y, v = u[y].items[0].label) {
      (O.value !== y || j.value !== v) && (M.value = void 0, oe(y, v));
    }
    function K(y, v, P) {
      if (i.route === void 0 || p[j.value] !== y || !P && $.value !== y + "/" + v) return;
      const ie = U.value;
      (y === "families" ? ie?.families[v] : y === "fields" ? ie?.declaration.aspects?.some((ce) => ce.attributes?.some((_e) => ce.namespace + "." + _e.id === v)) : y === "dimensions" ? ie?.dimensions.some((ce) => ce.name === v) : y === "vocabularies" ? ie?.vocabularies[v] : y === "channels" ? ie?.channels[v] : y === "sources" ? ie?.sources[v] : y === "plugins" && (le.value?.plugins.some((ce) => ce.plugin === v) || le.value?.scopes.some((ce) => "scope:" + ce.id === v))) && oe(O.value, j.value, P ? v : "");
    }
    gl(Kt, { selected: $, choose: K }), ve(() => i.route, (y) => {
      if (y === void 0) return;
      const [v, P] = y.split("/"), ie = q.find((ce) => p[ce.label] === v);
      ie?.label !== L.value && (M.value = void 0);
      let ue = "";
      try {
        P && (ue = decodeURIComponent(P));
      } catch {
      }
      ie?.label === "Fields" && ue && $.value !== "fields/" + ue && (H.value = ""), $e(ie?.section ?? "General", ie?.label ?? "Overview", ue);
    }, { immediate: !0 });
    function I(y) {
      _.value = y, S.value = !0;
    }
    function f(y) {
      H.value = y, X("Products", "Fields");
    }
    async function k(y, v, P = "") {
      oe(y, v, P), await Fe(), c.value?.focus({ preventScroll: !0 });
    }
    function J(y) {
      M.value = { from: "Channels", id: y };
      const v = tl.value.find((ie) => ie.id === y)?.families, P = kt.value.filter((ie) => !v?.length || v.includes(ie.code));
      k("Products", "Families", P.length === 1 ? P[0].code : void 0);
    }
    function F(y) {
      H.value = "", M.value = { from: "Families", id: y }, k("Products", "Fields");
    }
    function g() {
      if (!M.value) return;
      const { from: y, id: v } = M.value;
      M.value = void 0, k(y === "Channels" ? "Channels" : "Products", y, v);
    }
    function D(y, v, P = v + "s") {
      return y + " " + (y === 1 ? v : P);
    }
    const U = W(null), le = W(null), G = W({}), Ce = W({}), ke = W({}), Re = W(), Ke = W(), z = W(!1), B = W(0), E = T(() => Object.fromEntries(Object.entries(ke.value).filter(([y]) => G.value.plugins?.some((v) => v.use === y) && !U.value?.plugins.some((v) => v.plugin === y && v.active)))), x = W(), pe = W(!1), Z = W(null), re = W(!1), ye = T(() => U.value?.access.admin === !0), De = T(() => Je(U.value)), be = W(null), ft = W(!1), gt = W(!1), Yt = W(null), bt = Se(), Sl = {
      unchanged: "No changes",
      initial: "First schema",
      cosmetic: "Presentation only",
      additive: "New fields or options",
      semantic: "Affects product data",
      refused: "Changes blocked"
    }, Ul = {
      "attribute order": "Change the order on product forms",
      added: "Add to this catalog",
      removed: "Remove from this catalog",
      adopted: "Enable these product filters",
      dropped: "Disable these product filters",
      chosen: "Enable this plugin",
      changed: "Update what this plugin adds",
      audit: "Change which updates are recorded",
      checks: "Change installed readiness checks",
      "check implementation revised": "Use the updated readiness check",
      requirements: "Change what products need before release",
      fallback: "Change where missing values come from",
      "catalog policy": "Change the catalog override",
      "variation axes": "Change which fields distinguish variants",
      cardinality: "Number of values",
      default: "Default value",
      scope: "Dimensions",
      form: "Value format",
      index: "How products can be filtered or sorted",
      type: "Field type",
      unique: "Unique values",
      width: "Change the width on product forms"
    }, tt = W(null), Me = W(!0), Ne = Qe(), Zt = T(() => ft.value && Ue.value && (!Rt.value.length || gt.value) && !pe.value && Me.value && !!be.value && be.value.class !== "refused" && !!tt.value?.matches(Ge.value, U.value?.schema_generation ?? -1, ke.value)), Qt = T(() => be.value ? [...be.value.refused, ...be.value.changes.filter((y) => y.class !== "refused")] : []), dt = Qe(), St = W(!1);
    let Ut = 0;
    ve([G, Ce, ke], () => {
      Ut++, w.value = "", Ie();
    }, { deep: !0, flush: "sync" });
    async function lt(y = !1, v = !1) {
      if (Ue.value && !y) return;
      const P = dt.begin(), ie = Ut, ue = i.catalogId, ce = v ? Object.entries(ke.value).filter(([_e]) => U.value?.plugins.some((Te) => Te.plugin === _e && Te.active)) : [];
      St.value = !0, x.value = void 0, Re.value = void 0;
      try {
        const [_e, Te] = await Promise.all([he.schema(ue), he.schemaOptions(ue)]);
        if (!dt.current(P) || ie !== Ut || ue !== i.catalogId) return !1;
        const Ee = w.value;
        return U.value = _e, le.value = Te, G.value = it(_e.declaration), Ce.value = {}, ke.value = Object.fromEntries(ce.filter(([Hl]) => _e.plugins.some((dl) => dl.plugin === Hl && dl.active))), Ie(), Me.value = !0, pe.value = !1, w.value = Ee, !0;
      } catch (_e) {
        return dt.current(P) && (x.value = Le(_e, "Could not load settings.")), !1;
      } finally {
        dt.current(P) && (St.value = !1);
      }
    }
    let Ot = () => {
    };
    ve(() => i.catalogId, (y) => {
      Ot(), Ot = hl(`component.${y}`, () => {
        !Ue.value && !re.value ? lt() : j.value === "Plugins" && !re.value && yt();
      });
    }, { immediate: !0 });
    const Ol = vt(async () => {
      !Ue.value && !re.value ? await lt() : j.value === "Plugins" && !re.value && await yt();
    });
    et(() => {
      Ot(), Ne.begin(), dt.begin();
    });
    const { refreshPluginStatus: yt, resetPlugin: Al, resumePluginProjection: jl, clearShellBinding: Pl } = jd({
      catalogId: () => i.catalogId,
      shouldPoll: () => Ol.value !== !1 && j.value === "Plugins",
      schema: U,
      options: le,
      busy: re,
      stale: pe,
      editable: ye,
      saved: w,
      clearError: () => {
        x.value = void 0;
      },
      reportError: It
    });
    ve(() => i.catalogId, () => {
      Ne.begin(), re.value = !1, pe.value = !1, U.value = null, le.value = null, _t(), lt();
    });
    const Rl = T(() => Object.values(rl(G.value, Ce.value)).reduce((y, v) => y + (v?.length ?? 0), 0)), At = T(() => !!U.value && (JSON.stringify(G.value) !== JSON.stringify(U.value.declaration) || Rl.value > 0 || Object.keys(E.value).length > 0)), ht = T(() => ye.value && (!At.value || De.value)), Ue = T(() => z.value || At.value || Object.keys(ke.value).length > 0), rt = W(!1);
    ve(() => i.catalogId, () => {
      rt.value = !1;
    }), ve([Ue, rt], ([y, v]) => n("dirty-changed", y || v), { immediate: !0 });
    const jt = T(() => i.catalog?.ui_app ? le.value?.ui_apps.find((y) => y.id === i.catalog?.ui_app) : void 0), Pt = T(() => {
      if (i.catalog?.ui_app) {
        const y = jt.value?.page;
        return y && y.startsWith("/") ? `${y.replace(/\/+$/, "")}/${encodeURIComponent(i.catalogId)}` : void 0;
      }
      return m.value ? `/pim/${encodeURIComponent(i.catalogId)}` : void 0;
    });
    async function Il() {
      const y = Pt.value;
      y && ((Ue.value || rt.value) && !await We.confirm({
        header: "Leave this catalog?",
        message: "Your unsaved catalog changes will be discarded.",
        acceptLabel: "Discard and open app",
        rejectLabel: "Keep editing"
      }) || (_t(), rt.value = !1, We.navigate(y)));
    }
    function Tl(y) {
      n("catalog-updated", y);
    }
    const kt = T(() => G.value.families?.filter((y) => y.code !== "generic") ?? []), Xt = T(() => G.value.aspects ?? []), el = T(() => Xt.value.reduce((y, v) => y + (v.attributes?.length ?? 0), 0)), ql = T(() => {
      const y = new Set(G.value.plugins?.map((v) => v.use));
      return Object.values(U.value?.attributes ?? {}).filter((v) => v.plugin && y.has(v.plugin)).length;
    }), Dl = T(() => !el.value && !Xt.value.length && !kt.value.length), tl = T(() => G.value.channels ?? []), Nl = T(() => G.value.sources ?? []), ll = T(() => U.value?.plugins.filter((y) => y.active) ?? []), al = T(() => i.catalog?.product_count ?? i.catalog?.item_count), Fl = T(() => [
      {
        section: "Products",
        label: "Product setup",
        icon: "tabler:packages",
        summary: [
          ...typeof al.value == "number" ? [D(al.value, "product")] : [],
          D(kt.value.length, "family", "families"),
          D(el.value + ql.value, "field")
        ].join(" · "),
        detail: kt.value.map((y) => Y(y.code)).join(", ") || (De.value ? "Create a family for products that share the same fields." : "")
      },
      {
        section: "Values",
        label: "Allowed values",
        icon: "tabler:list-details",
        summary: [D(G.value.dimensions?.length ?? 0, "dimension"), D(G.value.vocabularies?.length ?? 0, "vocabulary", "vocabularies")].join(" · "),
        detail: G.value.dimensions?.map((y) => Y(y.name)).join(", ") || (De.value ? "Add dimensions when values vary by language, region or another context." : "")
      },
      {
        section: "Channels",
        label: "Publishing and imports",
        icon: "tabler:arrows-exchange",
        summary: [D(tl.value.length, "channel"), D(Nl.value.length, "source")].join(" · "),
        detail: "Channels define where products are published. Sources define where updates come from."
      },
      {
        section: "Plugins",
        label: "Catalog tools",
        icon: "tabler:puzzle",
        summary: D(ll.value.length, "plugin") + " enabled",
        detail: ll.value.map((y) => me(y.title, "Catalog plugin")).join(", ") || (De.value ? "Open Plugins to see which tools you can enable." : "")
      }
    ]), zl = {
      Overview: u.General.question,
      History: "What changed in this catalog?",
      Families: "Choose what each family collects, how products vary, and what they need before release.",
      Fields: "Manage product fields and the groups that families share.",
      "Form layout": "In what order will editors see fields?",
      Dimensions: "Where can product values differ?",
      Vocabularies: "Which terms can product editors choose?",
      Channels: "Choose where each family can publish and what products need before release.",
      Sources: "Control who can send product updates and which fields each source can change.",
      Access: u.Access.question,
      Plugins: u.Plugins.question
    }, Ge = T(() => {
      const y = it(G.value), v = rl(y, Ce.value);
      for (const [P, ie] of Object.entries(v)) {
        const ue = y.remove ??= {};
        ue[P] = [.../* @__PURE__ */ new Set([...ue[P] ?? [], ...ie])];
      }
      return y;
    });
    function Ll(y) {
      const [v, P] = y.split(" ", 2);
      if (v === "plugin" && P) return me(le.value?.plugins.find((ce) => ce.plugin === P)?.title, "Plugin");
      if (v === "scope" && P) return me(le.value?.scopes.find((ce) => ce.id === P)?.title, "Product filter set");
      if (P) return me(Y(P), Y(v)) + (v === "aspect" ? " field group" : "");
      if (y.startsWith("kickside.")) return "Catalog setting";
      const [ie, ue] = y.split(".", 2);
      return ue ? `${me(Y(ue), "Field")} (${me(Y(ie), "Field group")})` : me(Y(y), "Catalog setting");
    }
    function Bl(y) {
      return y.startsWith("renamed from ") ? "Rename from " + Y(y.slice(13)) : y.startsWith("config.") ? "Change " + Y(y.slice(7)) : y.endsWith(" owning level") ? "Move a field to another variant level" : Ul[y] ?? Y(y);
    }
    const Rt = T(() => {
      const y = Ge.value.remove;
      return [
        ...y?.attributes?.length || y?.aspects?.length ? ["Removing fields deletes the values stored in those fields."] : [],
        ...y?.vocabularies?.length ? ["Removing a vocabulary deletes its saved terms."] : [],
        ...y?.channels?.length ? ["Removing a release destination withdraws products already published to it."] : []
      ];
    }), il = T(() => {
      const y = U.value?.declaration;
      return y ? [
        ...(G.value.channels ?? []).flatMap((v) => {
          const P = y.channels?.find((ie) => ie.id === v.id);
          return JSON.stringify(v) === JSON.stringify(P) ? [] : [{ subject: Y(v.id), effect: P ? "Change which products can be released here and what they need first" : "Add a release destination" }];
        }),
        ...(Ge.value.remove?.channels ?? []).map((v) => ({ subject: Y(v), effect: "Remove this release destination" })),
        ...(G.value.sources ?? []).flatMap((v) => {
          const P = y.sources?.find((ie) => ie.id === v.id);
          return JSON.stringify(v) === JSON.stringify(P) ? [] : [{ subject: Y(v.id), effect: P ? "Update how this source can send product data" : "Let this source send product updates" }];
        }),
        ...(Ge.value.remove?.sources ?? []).map((v) => ({ subject: Y(v), effect: "Stop accepting updates from this source" }))
      ] : [];
    }), sl = T(() => {
      const y = tt.value;
      if (!y) return [];
      const v = y.declaration.plugins?.filter((ie) => !U.value?.plugins.some((ue) => ue.plugin === ie.use && ue.active)) ?? [];
      return [.../* @__PURE__ */ new Set([...v.map((ie) => ie.use), ...Object.keys(y.activeConfigs)])].flatMap((ie) => {
        const ue = le.value?.plugins.find((Te) => Te.plugin === ie);
        if (!ue || !Object.keys(ue.config_schema.properties ?? {}).length) return [];
        const ce = y.pluginConfigs[ie] ?? {}, _e = Object.entries(ce).map(([Te, Ee]) => Vt(ue.config_schema, Te) + " · " + mt(Ee));
        if (ie in y.activeConfigs) {
          const Te = U.value?.plugins.find((Ee) => Ee.plugin === ie)?.config ?? {};
          for (const Ee of Object.keys(Te))
            Ee in ce || _e.push(Vt(ue.config_schema, Ee) + " · Uses default");
        }
        return [{ id: ie, title: me(ue.title, "Plugin"), fields: _e.length ? _e : ["Uses defaults"] }];
      });
    });
    function It(y, v) {
      const P = Le(y, v), ie = P.pluginConfig, ue = le.value?.plugins.find((ce) => ce.installed && ce.plugin === ie?.plugin);
      if (ie && ue && G.value.plugins?.some((ce) => ce.use === ie.plugin)) {
        Re.value = ie, X("Plugins");
        return;
      }
      x.value = P, P.code === oa && (pe.value = !0, Ie());
    }
    async function Ml() {
      if (!(Ue.value && !await We.confirm({
        header: "Discard unsaved changes?",
        message: "Reloading will discard unsaved settings and plugin changes.",
        acceptLabel: "Discard and reload",
        rejectLabel: "Cancel"
      }))) {
        re.value = !0, w.value = "";
        try {
          await lt(!0);
        } finally {
          re.value = !1;
        }
      }
    }
    async function nl() {
      if (!U.value || !ht.value || !Ue.value || !Me.value || pe.value || re.value || (z.value && O.value !== "Plugins" && (X("Plugins"), await Fe()), Ke.value && !Ke.value.reportValidity())) return;
      const y = Ne.begin(), v = {
        ...Ta(Ge.value, U.value.schema_generation, ke.value),
        schemaChanges: At.value,
        initialConfigs: it(E.value),
        activeConfigs: it(Object.fromEntries(Object.entries(ke.value).filter(([P]) => U.value?.plugins.some((ie) => ie.plugin === P && ie.active) && !Ge.value.remove?.plugins?.includes(P))))
      };
      re.value = !0, x.value = void 0;
      try {
        const P = v.schemaChanges ? await he.planSchema(i.catalogId, v.declaration, v.generation, v.initialConfigs) : { generation: v.generation, class: "configuration", changes: [], refused: [] };
        if (!Ne.current(y) || !v.matches(Ge.value, U.value.schema_generation, ke.value) || !Me.value) return;
        tt.value = v, gt.value = !1, be.value = P, ft.value = !0, await Fe(), Yt.value?.focus();
      } catch (P) {
        if (!Ne.current(y)) return;
        It(P, "Could not review the change."), Ie(), await Fe(), Z.value?.$el.focus();
      } finally {
        Ne.current(y) && (re.value = !1);
      }
    }
    async function El() {
      if (!U.value || !ht.value || !Ue.value || !Zt.value || !tt.value) return;
      const y = i.catalogId, v = Ne.begin(), P = tt.value, ie = () => y === i.catalogId && Ne.current(v);
      re.value = !0, x.value = void 0, w.value = "";
      let ue = !1;
      try {
        if (P.schemaChanges) {
          const ce = await he.applySchema(y, P.declaration, P.generation, P.initialConfigs);
          if (!ie()) return;
          const _e = await lt(!0, !0);
          if (!ie() || (n("applied", ce.generation), !_e)) return;
        }
        try {
          for (const [ce, _e] of Object.entries(P.activeConfigs)) {
            if (await he.configurePlugin(y, ce, _e), !ie()) return;
            ue = !0, delete ke.value[ce];
          }
        } finally {
          ue && ie() && await yt(!0);
        }
        if (!ie() || x.value) return;
        Re.value = void 0, w.value = "Catalog changes applied.";
      } catch (ce) {
        if (!ie()) return;
        Ie(), It(ce, "Could not apply the change."), await Fe(), Z.value?.$el.focus();
      } finally {
        Ne.current(v) && (re.value = !1);
      }
    }
    async function Wl() {
      Ue.value && !await We.confirm({
        header: "Leave this catalog?",
        message: "Your unsaved catalog changes will be discarded.",
        acceptLabel: "Discard and open settings",
        rejectLabel: "Keep editing"
      }) || (_t(), S.value = !1, We.navigate("/system/settings"));
    }
    function Ie() {
      ft.value = !1, tt.value = null;
    }
    function ol() {
      S.value = !1, Me.value = !0;
    }
    function _t() {
      M.value = void 0, ke.value = {}, z.value = !1, B.value++, Re.value = void 0, Me.value = !0, U.value && (G.value = it(U.value.declaration)), Ce.value = {}, Ie(), w.value = "";
    }
    function at(y, v) {
      const P = Ce.value[y] ?? [];
      P.includes(v) || (Ce.value = { ...Ce.value, [y]: [...P, v] });
    }
    return (y, v) => (e(), s("section", {
      class: Pe(["pim-builder", { embedded: t.embedded }])
    }, [
      l("div", Lr, [
        N.value || U.value && le.value ? (e(), R(fa, {
          key: 0,
          ref_key: "rail",
          ref: ne,
          label: "Catalog settings sections",
          value: j.value,
          groups: te.value,
          "leading-item": N.value,
          "onUpdate:value": xe
        }, null, 8, ["value", "groups", "leading-item"])) : d("", !0),
        l("div", Br, [
          l("section", {
            ref_key: "content",
            ref: c,
            class: "kx-main-scroll",
            "aria-label": j.value,
            tabindex: "-1"
          }, [
            U.value && le.value ? (e(), R(Ai, {
              key: 0,
              title: j.value,
              description: zl[j.value]
            }, Ae({ _: 2 }, [
              ye.value && Ue.value || Pt.value ? {
                name: "actions",
                fn: C(() => [
                  Pt.value ? (e(), R(a(Q), {
                    key: 0,
                    type: "button",
                    label: "Open in app",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    disabled: re.value,
                    title: jt.value ? "Open in " + jt.value.title : "Open in Products",
                    onClick: Il
                  }, {
                    icon: C(() => [
                      h(a(de), {
                        icon: "tabler:external-link",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["disabled", "title"])) : d("", !0),
                  ye.value && Ue.value ? (e(), R(ji, {
                    key: 1,
                    busy: re.value,
                    "review-disabled": !ht.value || !Me.value || pe.value,
                    onDiscard: _t,
                    onReview: nl
                  }, null, 8, ["busy", "review-disabled"])) : d("", !0)
                ]),
                key: "0"
              } : void 0
            ]), 1032, ["title", "description"])) : d("", !0),
            l("div", Er, [
              x.value ? (e(), R(ot, {
                key: 0,
                ref_key: "errorPanel",
                ref: Z,
                error: x.value,
                tabindex: "-1"
              }, {
                default: C(() => [
                  pe.value ? (e(), R(a(Q), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    disabled: re.value,
                    onClick: Ml
                  }, {
                    default: C(() => [...v[16] || (v[16] = [
                      ae("Reload settings", -1)
                    ])]),
                    _: 1
                  }, 8, ["disabled"])) : !U.value || !le.value ? (e(), R(a(Q), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: v[0] || (v[0] = (P) => lt())
                  }, {
                    default: C(() => [...v[17] || (v[17] = [
                      ae("Retry", -1)
                    ])]),
                    _: 1
                  })) : d("", !0)
                ]),
                _: 1
              }, 8, ["error"])) : d("", !0),
              w.value ? (e(), R(a(je), {
                key: 1,
                severity: "success",
                role: "status"
              }, {
                default: C(() => [
                  ae(b(w.value), 1)
                ]),
                _: 1
              })) : d("", !0),
              U.value?.rebuilding && j.value === "Overview" ? (e(), R(a(je), {
                key: 2,
                severity: "info",
                role: "status"
              }, {
                default: C(() => [...v[18] || (v[18] = [
                  ae("Updating product readiness", -1)
                ])]),
                _: 1
              })) : d("", !0),
              St.value && (!U.value || !le.value) ? (e(), s("div", Wr, "Loading catalog settings…")) : U.value && le.value ? (e(), s("fieldset", {
                key: 4,
                class: "pim-editor-surface",
                disabled: re.value,
                inert: re.value
              }, [
                ye.value ? d("", !0) : (e(), R(a(je), {
                  key: 0,
                  severity: "info"
                }, {
                  default: C(() => [...v[19] || (v[19] = [
                    ae("You can view this catalog’s settings.", -1)
                  ])]),
                  _: 1
                })),
                O.value !== "Plugins" ? (e(), s("div", {
                  key: j.value,
                  class: "pim-ia-content"
                }, [
                  M.value && j.value === L.value ? (e(), s("div", Jr, [
                    l("div", null, [
                      M.value.from === "Channels" ? (e(), s("p", Kr, "Open the family that defines what products need before release, then add a release requirement.")) : (e(), s("p", Gr, "Add a field with a single value and no dimensions, such as Integer. When you return, select its group under Field groups."))
                    ]),
                    h(a(Q), {
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      onClick: g
                    }, {
                      default: C(() => [
                        h(a(de), {
                          icon: "tabler:arrow-left",
                          "aria-hidden": "true"
                        }),
                        ae(" Back to " + b(a(Y)(M.value.id)), 1)
                      ]),
                      _: 1
                    })
                  ])) : d("", !0),
                  O.value === "General" && j.value === "History" ? (e(), R(Vi, {
                    key: 1,
                    "catalog-id": t.catalogId,
                    "can-resolve-actors": ye.value
                  }, null, 8, ["catalog-id", "can-resolve-actors"])) : O.value === "General" ? (e(), s(ee, { key: 2 }, [
                    h(Oa, {
                      "catalog-id": t.catalogId,
                      catalog: t.catalog ?? { catalog_id: t.catalogId, title: t.title || "Catalog", access: U.value.access },
                      "ui-apps": le.value.ui_apps,
                      editable: ye.value,
                      onSaved: Tl,
                      onDirtyChange: v[1] || (v[1] = (P) => rt.value = P)
                    }, null, 8, ["catalog-id", "catalog", "ui-apps", "editable"]),
                    l("div", Yr, [
                      (e(!0), s(ee, null, se(Fl.value, (P) => (e(), s("section", {
                        key: P.section,
                        class: "kx-card pim-overview-card"
                      }, [
                        l("span", Zr, [
                          h(a(de), {
                            icon: P.icon,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"])
                        ]),
                        l("div", Qr, [
                          l("h3", Xr, b(P.label), 1),
                          l("p", eu, b(P.summary), 1)
                        ]),
                        P.detail ? (e(), s("p", tu, b(P.detail), 1)) : d("", !0),
                        l("div", lu, [
                          h(a(Q), {
                            type: "button",
                            text: "",
                            class: "pim-overview-action",
                            onClick: (ie) => X(P.section)
                          }, {
                            default: C(() => [
                              ae(b(P.section === "Products" ? Dl.value && De.value ? "Set up products" : "View families" : "View " + P.section.toLowerCase()) + " ", 1),
                              h(a(de), {
                                icon: "tabler:arrow-right",
                                "aria-hidden": "true"
                              })
                            ]),
                            _: 2
                          }, 1032, ["onClick"]),
                          P.section === "Channels" ? (e(), R(a(Q), {
                            key: 0,
                            type: "button",
                            text: "",
                            class: "pim-overview-action",
                            onClick: v[2] || (v[2] = (ie) => X("Channels", "Sources"))
                          }, {
                            default: C(() => [
                              ae(b(De.value ? "Manage sources" : "View sources") + " ", 1),
                              h(a(de), {
                                icon: "tabler:arrow-right",
                                "aria-hidden": "true"
                              })
                            ]),
                            _: 1
                          })) : d("", !0)
                        ])
                      ]))), 128))
                    ]),
                    h(ze, { label: "Advanced" }, {
                      default: C(() => [
                        l("div", au, [
                          ye.value ? (e(), s("div", iu, [
                            v[20] || (v[20] = l("div", null, [
                              l("h3", null, "Application defaults"),
                              l("p", null, "Review the audit, retention and processing settings this catalog inherits.")
                            ], -1)),
                            h(a(Q), {
                              label: "View defaults",
                              severity: "secondary",
                              outlined: "",
                              onClick: v[3] || (v[3] = (P) => I("defaults"))
                            })
                          ])) : d("", !0),
                          l("div", su, [
                            v[21] || (v[21] = l("div", null, [
                              l("h3", null, "Technical schema"),
                              l("p", null, "Inspect the complete definition, including integration keys and settings used by installed extensions.")
                            ], -1)),
                            h(a(Q), {
                              label: "Open declaration",
                              severity: "secondary",
                              outlined: "",
                              onClick: v[4] || (v[4] = (P) => I("declaration"))
                            })
                          ])
                        ])
                      ]),
                      _: 1
                    })
                  ], 64)) : O.value === "Products" ? (e(), s(ee, { key: 3 }, [
                    j.value === "Families" ? (e(), R(Co, {
                      key: 0,
                      draft: G.value,
                      schema: U.value,
                      options: le.value,
                      onRemove: at,
                      onFields: f,
                      onVariantField: F
                    }, null, 8, ["draft", "schema", "options"])) : j.value === "Fields" ? (e(), R(mn, {
                      key: 1,
                      family: H.value,
                      "onUpdate:family": v[5] || (v[5] = (P) => H.value = P),
                      draft: G.value,
                      schema: U.value,
                      options: le.value,
                      onRemove: at,
                      onLayout: v[6] || (v[6] = (P) => X("Products", "Form layout"))
                    }, null, 8, ["family", "draft", "schema", "options"])) : (e(), R(si, {
                      key: 2,
                      draft: G.value,
                      schema: U.value,
                      types: le.value.types,
                      onFamilies: v[7] || (v[7] = (P) => X("Products", "Families"))
                    }, null, 8, ["draft", "schema", "types"]))
                  ], 64)) : O.value === "Values" ? (e(), s(ee, { key: 4 }, [
                    j.value === "Dimensions" ? (e(), R($n, {
                      key: 0,
                      draft: G.value,
                      schema: U.value,
                      onRemove: at
                    }, null, 8, ["draft", "schema"])) : (e(), R(Mn, {
                      key: 1,
                      "catalog-id": t.catalogId,
                      draft: G.value,
                      schema: U.value,
                      onRemove: at
                    }, null, 8, ["catalog-id", "draft", "schema"]))
                  ], 64)) : O.value === "Channels" ? (e(), R(rd, {
                    key: 5,
                    "catalog-id": t.catalogId,
                    draft: G.value,
                    schema: U.value,
                    view: j.value === "Sources" ? "sources" : "channels",
                    onRemove: at,
                    onRequirements: J
                  }, null, 8, ["catalog-id", "draft", "schema", "view"])) : O.value === "Access" ? (e(), R(Ia, {
                    key: 6,
                    "catalog-id": t.catalogId,
                    title: t.title || "Catalog",
                    access: U.value.access
                  }, null, 8, ["catalog-id", "title", "access"])) : d("", !0)
                ])) : d("", !0),
                O.value === "Plugins" || z.value ? Mt((e(), s("div", nu, [
                  (e(), R(br, {
                    key: B.value,
                    ref_key: "pluginEditor",
                    ref: Ke,
                    draft: G.value,
                    schema: U.value,
                    options: le.value,
                    "plugin-configs": ke.value,
                    refusal: Re.value,
                    stale: pe.value,
                    onRemove: at,
                    onReset: a(Al),
                    onClearRefusal: v[8] || (v[8] = (P) => Re.value = void 0),
                    onInvalidDraft: v[9] || (v[9] = (P) => z.value = P),
                    onRefresh: v[10] || (v[10] = (P) => a(yt)(!0)),
                    onResume: a(jl),
                    onReview: nl,
                    onClearShellBinding: a(Pl)
                  }, null, 8, ["draft", "schema", "options", "plugin-configs", "refusal", "stale", "onReset", "onResume", "onClearShellBinding"]))
                ], 512)), [
                  [Et, O.value === "Plugins"]
                ]) : d("", !0),
                _.value ? (e(), R(xt, {
                  key: 3,
                  visible: S.value,
                  label: _.value === "defaults" ? "Application defaults" : "Technical schema",
                  onClose: ol,
                  onClosed: v[13] || (v[13] = (P) => _.value = void 0)
                }, {
                  default: C(() => [
                    l("div", ou, [
                      l("header", du, [
                        l("h2", null, b(_.value === "defaults" ? "Application defaults" : "Technical schema"), 1),
                        h(a(Q), {
                          type: "button",
                          "aria-label": "Close",
                          text: "",
                          severity: "secondary",
                          onClick: ol
                        }, {
                          default: C(() => [
                            h(a(de), {
                              icon: "tabler:x",
                              "aria-hidden": "true"
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _.value === "defaults" ? (e(), s(ee, { key: 0 }, [
                        v[22] || (v[22] = l("p", { class: "muted" }, "These settings apply across the application. Catalogs with an explicit override keep their chosen value.", -1)),
                        h(Or, {
                          "catalog-id": t.catalogId,
                          draft: G.value,
                          disabled: !ye.value,
                          "defaults-only": ""
                        }, null, 8, ["catalog-id", "draft", "disabled"]),
                        ye.value && a(o) ? (e(), s("div", ru, [
                          h(a(Q), {
                            type: "button",
                            label: "Open application settings",
                            severity: "secondary",
                            outlined: "",
                            onClick: Wl
                          })
                        ])) : d("", !0)
                      ], 64)) : (e(), R(Ir, {
                        key: 1,
                        draft: G.value,
                        readonly: !De.value,
                        onReplace: v[11] || (v[11] = (P) => G.value = P),
                        onValidity: v[12] || (v[12] = (P) => {
                          Me.value = P, Ie();
                        })
                      }, null, 8, ["draft", "readonly"]))
                    ])
                  ]),
                  _: 1
                }, 8, ["visible", "label"])) : d("", !0)
              ], 8, Hr)) : d("", !0),
              h(xt, {
                class: "pim-review-dialog",
                visible: ft.value,
                busy: re.value,
                label: "Review changes",
                onClose: Ie,
                onClosed: v[15] || (v[15] = (P) => be.value = null)
              }, {
                default: C(() => [
                  be.value ? (e(), s("section", {
                    key: 0,
                    class: "pim-ia-dialog pim-plan",
                    "aria-labelledby": a(bt)
                  }, [
                    l("header", cu, [
                      l("div", null, [
                        l("h2", {
                          id: a(bt),
                          ref_key: "reviewHeading",
                          ref: Yt,
                          tabindex: "-1",
                          autofocus: ""
                        }, "Review changes", 8, pu),
                        l("p", null, "Check what will happen when you apply this draft to " + b(t.title || "the catalog") + ".", 1)
                      ]),
                      h(a(Q), {
                        type: "button",
                        "aria-label": "Close review",
                        disabled: re.value,
                        text: "",
                        severity: "secondary",
                        onClick: Ie
                      }, {
                        default: C(() => [
                          h(a(de), {
                            icon: "tabler:x",
                            "aria-hidden": "true"
                          })
                        ]),
                        _: 1
                      }, 8, ["disabled"])
                    ]),
                    l("div", mu, [
                      l("h3", null, b(be.value.class === "configuration" ? "Plugin configuration" : Sl[be.value.class] || "Catalog changes"), 1),
                      be.value.class === "configuration" ? (e(), s("p", vu, "These settings will apply to the enabled plugins in this catalog.")) : be.value.class === "unchanged" ? (e(), s("p", fu, "The catalog already matches this draft.")) : be.value.class === "initial" ? (e(), s("p", gu, "Product editors will use these settings for new products.")) : be.value.class === "cosmetic" ? (e(), s("p", bu, "Catalog settings will update. Stored product values are kept.")) : be.value.class === "additive" ? (e(), s("p", yu, "The new options become available. Existing product values are kept.")) : be.value.class === "semantic" ? (e(), s("p", hu, "Applying changes can recalculate product values or release readiness across this catalog.")) : be.value.class === "refused" ? (e(), R(a(je), {
                        key: 6,
                        severity: "error"
                      }, {
                        default: C(() => [
                          v[23] || (v[23] = ae(" These changes can’t be applied. ", -1)),
                          be.value.migration && be.value.refused.some((P) => U.value?.attributes[P.code]) ? (e(), s("span", ku, " To change how a field stores values, add a new field and copy the existing values into it. Then remove the original field and give the new field its name. ")) : d("", !0)
                        ]),
                        _: 1
                      })) : d("", !0)
                    ]),
                    Qt.value.length || il.value.length ? (e(), s("ul", _u, [
                      (e(!0), s(ee, null, se(Qt.value, (P, ie) => (e(), s("li", { key: ie }, [
                        P.class === "refused" ? (e(), R(a(Ve), {
                          key: 0,
                          class: "kx-tag-sm small",
                          severity: "danger"
                        }, {
                          default: C(() => [...v[24] || (v[24] = [
                            ae("Blocked", -1)
                          ])]),
                          _: 1
                        })) : d("", !0),
                        P.code ? (e(), s("strong", wu, b(Ll(P.code)), 1)) : d("", !0),
                        l("span", null, b(Bl(P.what)), 1)
                      ]))), 128)),
                      (e(!0), s(ee, null, se(il.value, (P) => (e(), s("li", {
                        key: P.subject + P.effect
                      }, [
                        l("strong", null, b(P.subject), 1),
                        l("span", null, b(P.effect), 1)
                      ]))), 128))
                    ])) : d("", !0),
                    sl.value.length ? (e(), s("ul", $u, [
                      (e(!0), s(ee, null, se(sl.value, (P) => (e(), s("li", {
                        key: P.id
                      }, [
                        l("strong", null, b(P.title), 1),
                        l("div", null, [
                          (e(!0), s(ee, null, se(P.fields, (ie, ue) => (e(), s("p", { key: ue }, b(ie), 1))), 128))
                        ])
                      ]))), 128))
                    ])) : d("", !0),
                    Rt.value.length ? (e(), s("div", Cu, [
                      v[25] || (v[25] = l("h3", null, "Permanent changes", -1)),
                      (e(!0), s(ee, null, se(Rt.value, (P) => (e(), s("p", { key: P }, b(P), 1))), 128)),
                      be.value.class !== "refused" ? (e(), s("div", xu, [
                        h(a(da), {
                          modelValue: gt.value,
                          "onUpdate:modelValue": v[14] || (v[14] = (P) => gt.value = P),
                          "input-id": a(bt) + "-acknowledge",
                          binary: "",
                          disabled: re.value
                        }, null, 8, ["modelValue", "input-id", "disabled"]),
                        l("label", {
                          for: a(bt) + "-acknowledge"
                        }, "I understand the effects of these removals", 8, Vu)
                      ])) : d("", !0)
                    ])) : d("", !0),
                    l("footer", Su, [
                      h(a(Q), {
                        type: "button",
                        label: "Back to editing",
                        severity: "secondary",
                        outlined: "",
                        disabled: re.value,
                        onClick: Ie
                      }, null, 8, ["disabled"]),
                      ht.value && be.value.class !== "refused" ? (e(), R(a(Q), {
                        key: 0,
                        disabled: !Ue.value || re.value || !Zt.value,
                        loading: re.value,
                        onClick: El
                      }, {
                        default: C(() => [
                          ae(b(j.value === "Form layout" ? "Apply layout" : "Apply changes"), 1)
                        ]),
                        _: 1
                      }, 8, ["disabled", "loading"])) : d("", !0)
                    ])
                  ], 8, uu)) : d("", !0)
                ]),
                _: 1
              }, 8, ["visible", "busy"])
            ])
          ], 8, Mr)
        ])
      ])
    ], 2));
  }
}), Ou = /* @__PURE__ */ fe({
  __name: "SettingsApp",
  setup(t) {
    const r = Jl(), i = Kl(), n = W(), o = T(() => r.value.catalogId ?? ""), m = Qe();
    async function u() {
      const O = m.begin(), j = o.value;
      try {
        const H = await he.catalogSummary(j);
        m.current(O) && (n.value = H);
      } catch {
        m.current(O) && (n.value = void 0);
      }
    }
    ve(o, () => {
      n.value = void 0, u();
    }), vt(u), et(() => {
      m.begin();
    });
    function p() {
      r.value.embedded ? i("open-catalog-picker", {}) : i("navigate", { route: "" });
    }
    function $(O) {
      n.value ? n.value = {
        ...n.value,
        title: O.title ?? n.value.title,
        description: O.description,
        icon: O.icon,
        ui_app: O.ui_app
      } : u();
    }
    return (O, j) => o.value ? (e(), R(Uu, {
      key: o.value,
      "catalog-id": o.value,
      title: n.value?.title || "Catalog",
      catalog: n.value,
      embedded: a(r).embedded,
      "focus-back": a(r).focusBack,
      route: a(r).route,
      onNavigate: j[0] || (j[0] = (H) => a(i)("navigate", { route: H })),
      "back-label": a(r).embedded ? "Back to catalogs" : "Back to catalog settings",
      onBack: p,
      onDirtyChanged: j[1] || (j[1] = (H) => a(i)("dirty-change", { dirty: H })),
      onCatalogUpdated: $
    }, null, 8, ["catalog-id", "title", "catalog", "embedded", "focus-back", "route", "back-label"])) : d("", !0);
  }
}), Hu = { rootComponent: Ou, plugins: [Gl] };
export {
  Hu as config
};
