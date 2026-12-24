import { u as ct, a as ql, b as Dl, P as Nl } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as pe, computed as z, ref as H, watch as fe, openBlock as e, createBlock as A, resolveDynamicComponent as nl, normalizeProps as Fl, guardReactiveProps as zl, createSlots as xe, withCtx as $, createElementVNode as t, normalizeClass as je, createElementBlock as s, Fragment as Q, renderList as se, toDisplayString as g, createCommentVNode as u, unref as a, renderSlot as he, onUnmounted as Ge, createVNode as k, createStaticVNode as Bl, createTextVNode as ee, withModifiers as Me, normalizeStyle as Ut, useId as Oe, withKeys as dt, nextTick as qe, provide as ol, inject as At, useModel as It, Transition as dl, withDirectives as qt, vShow as Dt, mergeModels as kt, onBeforeUnmount as Ml, toRaw as Ll, onMounted as El, useSlots as Wl, mergeProps as Hl } from "vue";
import { d as Jl, e as rl, r as Ke, f as Kl, b as mt, p as ye, c as ze, a as Be, _ as _t, g as Gl, S as Yl } from "./NativeDialog.vue_vue_type_script_setup_true_lang-Cq9w1-rE.js";
import { Icon as oe } from "@iconify/vue";
import we from "primevue/tag";
import Z from "primevue/button";
import Zl from "primevue/checkbox";
import Se from "primevue/message";
import { api as Ql, on as ul, host as lt, loadByTagName as Xl } from "@wippy-fe/proxy";
import Nt from "primevue/selectbutton";
import at from "primevue/inputtext";
import cl from "primevue/multiselect";
import rt from "primevue/toggleswitch";
import Ve from "primevue/select";
import ea from "primevue/inputnumber";
import ta from "primevue/textarea";
const la = ["aria-label"], aa = {
  key: 0,
  class: "kx-settings-rail-group"
}, sa = ["aria-current", "onClick"], ia = { class: "kx-settings-rail-label" }, na = /* @__PURE__ */ pe({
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
  setup(l) {
    const p = l, i = z(() => p.leadingItem ? [{ items: [p.leadingItem] }, ...p.groups] : p.groups), n = H(), d = z(() => i.value.some((m) => m.items.some((r) => r.value === p.value)));
    fe([n, d, () => p.value], () => {
      n.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { flush: "post" });
    function v(m) {
      const r = [...m.currentTarget.querySelectorAll(".kx-settings-rail-item")], y = r.indexOf(m.target);
      if (y < 0) return;
      let I;
      switch (m.key) {
        case "ArrowDown":
        case "ArrowRight":
          I = (y + 1) % r.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          I = (y + r.length - 1) % r.length;
          break;
        case "Home":
          I = 0;
          break;
        case "End":
          I = r.length - 1;
          break;
        default:
          return;
      }
      m.preventDefault(), r[I]?.focus();
    }
    return (m, r) => (e(), A(nl(l.title ? Jl : "div"), Fl(zl(l.title ? { title: l.title, count: l.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), xe({
      default: $(() => [
        t("nav", {
          ref_key: "rail",
          ref: n,
          class: je(["kx-settings-rail", { "kx-settings-rail-framed": l.title }]),
          "aria-label": l.label,
          onKeydown: v
        }, [
          (e(!0), s(Q, null, se(i.value, (y, I) => (e(), s("div", {
            key: y.items[0]?.value ?? I,
            class: je(["kx-settings-rail-section", { "kx-settings-rail-leading": l.leadingItem && I === 0 }])
          }, [
            y.heading ? (e(), s("div", aa, g(y.heading), 1)) : u("", !0),
            (e(!0), s(Q, null, se(y.items, (M) => (e(), s("button", {
              key: M.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": M.value === l.value ? "true" : void 0,
              onClick: (Y) => m.$emit("update:value", M.value)
            }, [
              M.icon ? (e(), A(a(oe), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: M.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : u("", !0),
              t("span", ia, g(M.label), 1)
            ], 8, sa))), 128))
          ], 2))), 128))
        ], 42, la)
      ]),
      _: 2
    }, [
      l.title && m.$slots.actions ? {
        name: "actions",
        fn: $(() => [
          he(m.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), oa = { class: "pim-stack" }, da = { class: "form pim-access-card pim-ia-action" }, ra = { class: "pim-access-summary" }, ua = ["config"], ca = /* @__PURE__ */ pe({
  __name: "CatalogShare",
  props: {
    catalogId: {},
    title: {},
    access: {}
  },
  setup(l) {
    const p = l, i = H(!1), n = H(!1), d = H(""), v = H(), m = H(!1), r = Ke(), y = z(() => "/api/v1/component-access/grants/" + encodeURIComponent(p.catalogId)), I = z(() => JSON.stringify({
      resource_id: p.catalogId,
      title: p.title,
      access_url: y.value,
      share_url: "/api/v1/component-access/share/" + encodeURIComponent(p.catalogId)
    })), M = z(() => {
      if (!p.access.admin) return "Only catalog administrators can manage sharing.";
      if (!v.value) return m.value ? "Member counts are unavailable." : "Loading members…";
      const { people: L, groups: _ } = v.value;
      return L + (L === 1 ? " person" : " people") + " and " + _ + (_ === 1 ? " group" : " groups") + " with direct access";
    });
    async function Y() {
      if (!p.access.admin) return;
      const L = r.begin();
      m.value = !1;
      try {
        const { data: _ } = await Ql.get(y.value);
        if (!r.current(L)) return;
        if (!_?.success || !Array.isArray(_.access)) throw new Error("Grants unavailable");
        const x = _.access.filter((c) => c.subject_type === "group").length;
        v.value = { people: _.access.length - x, groups: x };
      } catch {
        r.current(L) && (v.value = void 0, m.value = !0);
      }
    }
    ct(Y), Ge(() => {
      r.begin();
    });
    async function K() {
      n.value = !0, d.value = "", await rl("kickside-share") ? i.value = !0 : d.value = "Could not open sharing. Try again.", n.value = !1;
    }
    return (L, _) => (e(), s("div", oa, [
      t("section", da, [
        t("div", null, [
          _[1] || (_[1] = t("h3", null, "Members and sharing", -1)),
          t("p", ra, g(M.value), 1)
        ]),
        l.access.admin ? (e(), A(a(Z), {
          key: 0,
          type: "button",
          label: "Share catalog",
          loading: n.value,
          onClick: K
        }, {
          icon: $(() => [
            k(a(oe), {
              icon: "tabler:share",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : u("", !0),
        m.value ? (e(), A(a(Z), {
          key: 1,
          type: "button",
          label: "Reload member counts",
          severity: "secondary",
          text: "",
          onClick: Y
        })) : u("", !0)
      ]),
      _[2] || (_[2] = Bl('<section class="form pim-access-card pim-stack" aria-labelledby="pim-access-roles-heading"><h3 id="pim-access-roles-heading">What members can do</h3><dl class="pim-access-roles"><div><dt>Read</dt><dd>View products and their details.</dd></div><div><dt>Write</dt><dd>Create products and update their values.</dd></div><div><dt>Delete</dt><dd>Move products to trash.</dd></div><div><dt>Admin</dt><dd>Manage catalog settings and who has access.</dd></div></dl></section>', 1)),
      i.value ? (e(), s("kickside-share", {
        key: 0,
        config: I.value,
        onClose: _[0] || (_[0] = (x) => i.value = !1),
        onChanged: Y
      }, null, 40, ua)) : u("", !0),
      d.value ? (e(), A(a(Se), {
        key: 1,
        severity: "error",
        role: "alert"
      }, {
        default: $(() => [
          ee(g(d.value), 1)
        ]),
        _: 1
      })) : u("", !0)
    ]));
  }
});
function Ee(l) {
  return l?.access.admin === !0 && l.can_edit_schema === !0;
}
function ma(l, p, i = {}) {
  const n = JSON.stringify(l), d = JSON.stringify(i);
  return {
    declaration: JSON.parse(n),
    generation: p,
    pluginConfigs: JSON.parse(d),
    matches: (v, m, r = {}) => p === m && n === JSON.stringify(v) && d === JSON.stringify(r)
  };
}
function el(l, p) {
  const i = {};
  for (const [n, d] of Object.entries(p)) {
    const v = d.filter((m) => n === "plugins" ? !l.plugins?.some((r) => r.use === m) : n === "scopes" ? !l.scopes?.includes(m) : n === "attributes" ? !l.aspects?.some((r) => r.attributes?.some((y) => r.namespace + "." + y.code === m)) : n === "aspects" ? !l.aspects?.some((r) => r.namespace === m) : n === "dimensions" ? !l.dimensions?.some((r) => r.name === m) : n === "vocabularies" || n === "families" ? !l[n]?.some((r) => r.code === m) : !l[n]?.some((r) => r.id === m));
    v.length && (i[n] = v);
  }
  return i;
}
const tl = (l) => !!l && typeof l == "object" && !Array.isArray(l), ve = ["string"], ml = { "*": "string" }, pa = { id: "number", code: "string!", type: "string!", scope: ve, cardinality: "string", index: "string", index_contexts: [ml], unique: "boolean", vocabulary: "string", default: "json", config: "object", width: "string" }, va = {
  dimensions: [{ name: "string!", members: ve, fallback: { "*": ve } }],
  vocabularies: [{ code: "string!", hierarchical: "boolean" }],
  aspects: [{ namespace: "string!", write: { sources: ve }, attributes: [pa] }],
  families: [{ code: "string!", aspects: ve, variation: [{ axes: ve, own: ve }], requirements: [{ id: "string!", context: ml, require: ve, authored: ve }], checks: [{ check: "string!", reads: ve, cost: "string", config: "object", enforce: "string" }] }],
  sources: [{ id: "string!", ordering: "string", writes: ve, principals: ve, audit: "boolean" }],
  channels: [{ id: "string!", requirements: ve, families: ve }],
  plugins: [{ use: "string!", schema: "json" }],
  scopes: ve,
  policy: { "*": "policy" },
  remove: { dimensions: ve, vocabularies: ve, aspects: ve, families: ve, sources: ve, channels: ve, attributes: ve, scopes: ve, plugins: ve }
};
function Rt(l, p, i) {
  if (typeof p == "string") {
    const n = p.replace("!", "");
    if (!(n === "json" || (n === "object" ? tl(l) : n === "policy" ? l === !1 || typeof l == "string" || typeof l == "number" : typeof l === n)) || p.endsWith("!") && (typeof l != "string" || !l.trim())) throw new Error(`${i} has an invalid ${n} value.`);
  } else if (Array.isArray(p)) {
    if (!Array.isArray(l)) throw new Error(`${i} must be an array.`);
    l.forEach((n, d) => Rt(n, p[0], `${i}[${d}]`));
  } else {
    if (!tl(l)) throw new Error(`${i} must be an object.`);
    for (const [n, d] of Object.entries(p)) if (typeof d == "string" && d.endsWith("!") && l[n] === void 0) throw new Error(`${i}.${n} is required.`);
    for (const [n, d] of Object.entries(l)) {
      const v = p[n] ?? p["*"];
      if (!v) throw new Error(`${i}.${n} is not an editor field.`);
      Rt(d, v, `${i}.${n}`);
    }
  }
}
function fa(l) {
  const p = JSON.parse(l);
  Rt(p, va, "Declaration");
  const i = p;
  for (const n of i.dimensions ?? []) n.members ??= [];
  return i;
}
function tt(l) {
  return JSON.parse(JSON.stringify(l));
}
const ll = /^[a-z][a-z0-9_]*$/;
function ba(l) {
  return l.trim().normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function Je(l, p, i) {
  i.length ? l[p] = i : delete l[p];
}
function yt(l, p, i) {
  if (i < 0 || i >= l.length || p === i) return;
  const [n] = l.splice(p, 1);
  l.splice(i, 0, n);
}
function me(l, p) {
  return !l || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(l) ? p : l;
}
function ot(l) {
  return l ? me(l.title, "Field type") : "Unknown type";
}
async function pl(l, p) {
  const i = [...new Set(p)].map((d) => ({ type: "user", id: d }));
  if (!i.length) return {};
  const n = await Kl(`/api/v1/pim-admin/catalogs/${encodeURIComponent(l)}/principal_labels`, { refs: i }, "People");
  return Object.fromEntries((n.principals ?? []).map((d) => [d.id, me(d.label, "Person")]));
}
const ht = [
  { value: "quarter", label: "¼", span: 3 },
  { value: "third", label: "⅓", span: 4 },
  { value: "half", label: "½", span: 6 },
  { value: "full", label: "1", span: 12 }
];
function Pt(l, p, i) {
  return i.width ?? l.attributes[p + "." + i.code]?.width ?? "half";
}
const ga = (l) => new Date(l).toLocaleString();
function Tt(l) {
  const p = Math.abs(l.m).toString(), i = l.m < 0 ? "-" : "";
  if (l.e >= 0) return i + p + "0".repeat(l.e);
  const n = -l.e, d = p.padStart(n + 1, "0");
  return i + d.slice(0, d.length - n) + "." + d.slice(d.length - n);
}
function J(l) {
  const i = (l.includes(".") ? l.slice(l.indexOf(".") + 1) : l).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return i ? i[0].toUpperCase() + i.slice(1) : l;
}
function wt(l, p) {
  const i = l.properties;
  return me(i?.[p]?.title, me(J(p), "This setting"));
}
function He(l) {
  return l.labels.en ?? Object.values(l.labels)[0] ?? l.code;
}
function vl(l) {
  const p = /* @__PURE__ */ new Map();
  for (const i of l ?? [])
    if (i.code !== "generic")
      for (const n of i.aspects ?? []) {
        const d = p.get(n) ?? [];
        d.push(J(i.code)), p.set(n, d);
      }
  return new Map([...p].map(([i, n]) => [i, "Used by " + n.join(", ")]));
}
function ut(l, p) {
  if (l == null) return "";
  const i = (n) => {
    if (n == null) return "";
    if (typeof n == "object" && "ref" in n) {
      const d = n;
      if (d.ref[0] === "term") {
        const v = d.ref[1].slice(d.ref[1].indexOf(":") + 1), m = d.ref[1].slice(0, d.ref[1].indexOf(":")), r = p?.[m]?.find((y) => y.code === v);
        return r ? He(r) : v;
      }
      return "Linked " + J(d.ref[0]).toLocaleLowerCase();
    }
    if (typeof n == "object" && "v" in n) {
      const d = n;
      return Tt(d.v) + " " + d.u;
    }
    return typeof n == "object" && "m" in n ? Tt(n) : typeof n == "boolean" ? n ? "Yes" : "No" : typeof n == "object" ? JSON.stringify(n) : me(String(n), "Linked record");
  };
  return Array.isArray(l) ? l.map(i).join(", ") : i(l);
}
function ya(l, p, i) {
  const n = ut(p), d = ut(i);
  return !d && n ? `${l} cleared (was ${n})` : n ? `${l}: ${n} → ${d}` : `${l} set to ${d}`;
}
const ha = { class: "pim-table form pim-layout" }, ka = {
  key: 0,
  class: "pim-layout-help muted"
}, _a = {
  key: 1,
  class: "kx-empty"
}, wa = { class: "pim-aspect-head pim-list-header" }, $a = { class: "muted small" }, Ca = ["draggable", "onDragstart", "onDragover", "onDrop"], xa = { class: "pim-lcard-top" }, Va = {
  key: 0,
  class: "pim-grip",
  "aria-hidden": "true"
}, Sa = { class: "pim-lcard-name" }, ja = { class: "pim-lcard-type" }, Oa = {
  key: 1,
  class: "pim-lcard-move"
}, Ua = { class: "pim-aspect-head" }, Aa = { class: "muted small" }, Ra = { class: "pim-canvas" }, Pa = { class: "pim-lcard-top" }, Ta = { class: "pim-lcard-name" }, Ia = { class: "pim-lcard-type" }, qa = /* @__PURE__ */ pe({
  __name: "LayoutEditor",
  props: {
    draft: {},
    schema: {},
    types: {}
  },
  emits: ["families"],
  setup(l, { emit: p }) {
    const i = l, n = p, d = z(() => Ee(i.schema)), v = z(() => i.draft?.aspects ?? []), m = z(() => new Map(i.types.map((c) => [c.id, ot(c)]))), r = z(() => vl(i.draft.families)), y = z(() => {
      if (!i.schema) return [];
      const c = new Set((i.draft?.aspects ?? []).map((O) => O.namespace)), C = /* @__PURE__ */ new Map();
      for (const [O, V] of Object.entries(i.schema.attributes)) {
        const q = O.split(".")[0];
        c.has(q) || !V.plugin || (C.has(q) || C.set(q, { aspect: q, plugin: V.plugin, codes: [] }), C.get(q).codes.push(O));
      }
      return [...C.values()];
    });
    function I(c, C) {
      return ht.find((O) => O.value === Pt(i.schema, c, C))?.span ?? 6;
    }
    const M = H(null), Y = H(null);
    function K(c, C, O) {
      d.value && (M.value = { ns: c, index: C }, O.dataTransfer?.setData("text/plain", c + ":" + C), O.dataTransfer && (O.dataTransfer.effectAllowed = "move"));
    }
    function L(c, C, O) {
      !M.value || M.value.ns !== c || (O.preventDefault(), Y.value = { ns: c, index: C });
    }
    function _(c, C) {
      d.value && M.value?.ns === c.namespace && yt(c.attributes ?? [], M.value.index, C), M.value = null, Y.value = null;
    }
    function x() {
      M.value = null, Y.value = null;
    }
    return (c, C) => (e(), s("div", ha, [
      d.value ? (e(), s("p", ka, "Arrange fields within each group and choose their widths. Review changes before applying the layout.")) : u("", !0),
      v.value.length === 0 ? (e(), s("div", _a, [
        C[2] || (C[2] = ee("This catalog has no field groups yet.", -1)),
        d.value ? (e(), s(Q, { key: 0 }, [
          ee(" Add a field group in Fields.")
        ], 64)) : u("", !0)
      ])) : u("", !0),
      (e(!0), s(Q, null, se(v.value, (O) => (e(), s("section", {
        key: O.namespace,
        class: "pim-aspect"
      }, [
        t("header", wa, [
          t("div", null, [
            t("h3", null, g(a(J)(O.namespace)), 1),
            t("p", $a, g(r.value.get(O.namespace) ?? "No named family uses this group yet."), 1)
          ]),
          d.value && !r.value.has(O.namespace) ? (e(), A(a(Z), {
            key: 0,
            label: "Open families",
            type: "button",
            text: "",
            size: "small",
            onClick: C[0] || (C[0] = (V) => n("families"))
          })) : u("", !0)
        ]),
        t("div", {
          class: "pim-canvas",
          onDragover: C[1] || (C[1] = Me(() => {
          }, ["prevent"]))
        }, [
          (e(!0), s(Q, null, se(O.attributes ?? [], (V, q) => (e(), s("div", {
            key: V.code,
            class: je(["pim-lcard", { dragging: M.value?.ns === O.namespace && M.value?.index === q, over: Y.value?.ns === O.namespace && Y.value?.index === q }]),
            style: Ut({ gridColumn: "span " + I(O.namespace, V) }),
            draggable: d.value,
            onDragstart: (X) => K(O.namespace, q, X),
            onDragover: (X) => L(O.namespace, q, X),
            onDrop: Me((X) => _(O, q), ["prevent"]),
            onDragend: x
          }, [
            t("div", xa, [
              d.value ? (e(), s("span", Va, [
                k(a(oe), { icon: "tabler:grip-vertical" })
              ])) : u("", !0),
              t("span", Sa, g(a(J)(V.code)), 1),
              t("span", ja, g(m.value.get(V.type) ?? a(ot)(void 0)), 1),
              d.value ? (e(), s("span", Oa, [
                k(a(Z), {
                  type: "button",
                  disabled: q === 0,
                  "aria-label": "Move " + a(J)(V.code) + " earlier",
                  onClick: (X) => a(yt)(O.attributes ?? [], q, q - 1),
                  class: "kx-iconbtn sm",
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: $(() => [
                    k(a(oe), { icon: "tabler:arrow-left" })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"]),
                k(a(Z), {
                  type: "button",
                  disabled: q === (O.attributes ?? []).length - 1,
                  "aria-label": "Move " + a(J)(V.code) + " later",
                  onClick: (X) => a(yt)(O.attributes ?? [], q, q + 1),
                  class: "kx-iconbtn sm",
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: $(() => [
                    k(a(oe), { icon: "tabler:arrow-right" })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])) : u("", !0)
            ]),
            k(a(Nt), {
              disabled: !d.value,
              "model-value": a(Pt)(l.schema, O.namespace, V),
              options: a(ht),
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Width of " + a(J)(V.code),
              "onUpdate:modelValue": (X) => V.width = X
            }, null, 8, ["disabled", "model-value", "options", "aria-label", "onUpdate:modelValue"])
          ], 46, Ca))), 128))
        ], 32)
      ]))), 128)),
      (e(!0), s(Q, null, se(y.value, (O) => (e(), s("section", {
        key: O.aspect,
        class: "pim-aspect"
      }, [
        t("header", Ua, [
          t("div", null, [
            t("h3", null, g(a(J)(O.aspect)), 1),
            t("p", Aa, g(r.value.get(O.aspect) ?? "No named family uses this group yet."), 1)
          ]),
          C[3] || (C[3] = t("span", { class: "muted small" }, "Provided by a plugin", -1))
        ]),
        t("div", Ra, [
          (e(!0), s(Q, null, se(O.codes, (V) => (e(), s("div", {
            key: V,
            class: "pim-lcard fixed",
            style: Ut({ gridColumn: "span " + (a(ht).find((q) => q.value === l.schema.attributes[V].width)?.span ?? 6) })
          }, [
            t("div", Pa, [
              t("span", Ta, g(a(J)(V)), 1),
              t("span", Ia, g(m.value.get(l.schema.attributes[V].type) ?? a(ot)(void 0)), 1)
            ])
          ], 4))), 128))
        ])
      ]))), 128))
    ]));
  }
}), Da = {
  class: "pim-history",
  "aria-label": "Catalog history"
}, Na = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Fa = { class: "pim-table pim-responsive-table" }, za = ["id"], Ba = ["aria-labelledby"], Ma = {
  key: 0,
  scope: "col"
}, La = { class: "muted small" }, Ea = ["datetime"], Wa = {
  key: 0,
  class: "small"
}, Ha = {
  key: 0,
  class: "muted"
}, Ja = { class: "mono small" }, Ka = {
  key: 0,
  class: "muted"
}, Ga = {
  key: 0,
  class: "muted small"
}, Ya = ["aria-labelledby"], Za = { class: "pim-stacked-meta muted small" }, Qa = { key: 0 }, Xa = { key: 1 }, es = ["datetime"], ts = {
  key: 1,
  class: "kx-empty"
}, ls = { class: "pim-table-foot" }, as = /* @__PURE__ */ pe({
  __name: "HistoryPanel",
  props: {
    catalogId: {},
    canResolveActors: { type: Boolean }
  },
  setup(l) {
    const p = l, i = H([]), n = H({}), d = H(), v = H(!1), m = H(), r = Ke(), y = Oe(), I = z(() => i.value.map((_) => ({
      key: `${_.seq}:${_.n}`,
      at: _.at,
      date: ga(_.at),
      actor: n.value[_.actor] ?? me(_.actor, "Person"),
      source: _.source ? me(J(_.source), "Data source") : "",
      product: Y(_),
      context: _.ctx ? me(_.ctx, "Product context") : "",
      change: K(_)
    })));
    async function M(_ = !1) {
      const x = r.begin();
      v.value = !0, m.value = void 0;
      try {
        const c = await ye.history(p.catalogId, { limit: 50, before: _ ? d.value : void 0 });
        if (!r.current(x)) return;
        if (i.value = _ ? [...i.value, ...c.entries] : c.entries, d.value = c.next, p.canResolveActors)
          try {
            const C = await pl(p.catalogId, c.entries.map((O) => O.actor));
            r.current(x) && (n.value = { ...n.value, ...C });
          } catch {
          }
      } catch (c) {
        if (!r.current(x)) return;
        m.value = ze(c, "Could not load the history.");
      } finally {
        r.current(x) && (v.value = !1);
      }
    }
    function Y(_) {
      return _.sku ? _.sku : _.subject.startsWith("p:") ? "purged product" : _.subject.startsWith("t:") ? _.subject.slice(2) : _.subject.startsWith("r:") ? "Release" : me(_.subject, "Catalog");
    }
    function K(_) {
      if (_.attribute)
        return ya(J(_.attribute), _.before, _.after);
      switch (_.kind) {
        case "schema":
          return "Catalog settings applied";
        case "term": {
          const x = _.after ?? {}, c = x.labels?.en ?? Object.values(x.labels ?? {})[0];
          return x.retired ? "Term retired" : c ? `Term labelled "${c}"` + (x.parent ? ` under ${x.parent}` : "") : "Term changed";
        }
        case "created": {
          const x = _.after ?? {};
          return `Created as ${J(x.family ?? "product")}` + (x.level ? ` at level ${x.level}` : "");
        }
        case "released": {
          const x = _.after ?? {};
          return `Released v${x.version ?? ""} to ${(x.channels ?? []).join(", ")}`;
        }
        case "withdrawn":
          return `Withdrawn from ${((_.after ?? {}).channels ?? []).join(", ")}`;
        case "status":
          return `Status ${String(_.before ?? "")} → ${String(_.after ?? "")}`;
        case "moved":
          return "Moved under another parent";
        default:
          return J(_.kind);
      }
    }
    let L = () => {
    };
    return fe(() => p.catalogId, () => {
      L(), r.begin(), i.value = [], n.value = {}, d.value = void 0, m.value = void 0, L = ul(`component.${p.catalogId}`, () => {
        M();
      });
    }, { immediate: !0 }), fe(() => p.catalogId, () => {
      M();
    }), ct(() => M()), Ge(() => {
      L(), r.begin();
    }), (_, x) => (e(), s("section", Da, [
      m.value ? (e(), A(mt, {
        key: 0,
        error: m.value
      }, {
        default: $(() => [
          k(a(Z), {
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: x[0] || (x[0] = (c) => M())
          }, {
            default: $(() => [...x[2] || (x[2] = [
              ee("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["error"])) : u("", !0),
      v.value ? (e(), s("div", Na, "Loading history…")) : u("", !0),
      t("div", Fa, [
        t("p", {
          id: a(y),
          class: "pim-history-caption muted small"
        }, "Catalog changes, newest first", 8, za),
        I.value.length ? (e(), s(Q, { key: 0 }, [
          t("table", {
            class: "pim-grid",
            "aria-labelledby": a(y)
          }, [
            t("thead", null, [
              t("tr", null, [
                x[3] || (x[3] = t("th", { scope: "col" }, "When", -1)),
                l.canResolveActors ? (e(), s("th", Ma, "Who")) : u("", !0),
                x[4] || (x[4] = t("th", { scope: "col" }, "What", -1)),
                x[5] || (x[5] = t("th", { scope: "col" }, "Change", -1))
              ])
            ]),
            t("tbody", null, [
              (e(!0), s(Q, null, se(I.value, (c) => (e(), s("tr", {
                key: c.key
              }, [
                t("td", La, [
                  t("time", {
                    datetime: c.at
                  }, g(c.date), 9, Ea)
                ]),
                l.canResolveActors ? (e(), s("td", Wa, [
                  ee(g(c.actor), 1),
                  c.source ? (e(), s("span", Ha, " via " + g(c.source), 1)) : u("", !0)
                ])) : u("", !0),
                t("td", Ja, [
                  ee(g(c.product), 1),
                  c.context ? (e(), s("span", Ka, " · " + g(c.context), 1)) : u("", !0)
                ]),
                t("td", null, [
                  ee(g(c.change), 1),
                  !l.canResolveActors && c.source ? (e(), s("span", Ga, " via " + g(c.source), 1)) : u("", !0)
                ])
              ]))), 128))
            ])
          ], 8, Ba),
          t("ol", {
            role: "list",
            class: "pim-stacked-list",
            "aria-labelledby": a(y)
          }, [
            (e(!0), s(Q, null, se(I.value, (c) => (e(), s("li", {
              key: c.key,
              class: "pim-stacked-row"
            }, [
              t("div", null, g(c.change), 1),
              t("div", Za, [
                l.canResolveActors ? (e(), s("span", Qa, [
                  t("span", null, g(c.actor), 1),
                  c.source ? (e(), s(Q, { key: 0 }, [
                    ee(" via " + g(c.source), 1)
                  ], 64)) : u("", !0)
                ])) : c.source ? (e(), s("span", Xa, "Via " + g(c.source), 1)) : u("", !0),
                t("time", {
                  datetime: c.at
                }, g(c.date), 9, es),
                t("span", null, [
                  ee(g(c.product), 1),
                  c.context ? (e(), s(Q, { key: 0 }, [
                    ee(" · " + g(c.context), 1)
                  ], 64)) : u("", !0)
                ])
              ])
            ]))), 128))
          ], 8, Ya)
        ], 64)) : !v.value && !m.value ? (e(), s("div", ts, "Nothing recorded yet.")) : u("", !0),
        t("div", ls, [
          t("span", null, g(I.value.length) + " change" + g(I.value.length === 1 ? "" : "s") + " shown", 1),
          d.value ? (e(), A(a(Z), {
            key: 0,
            type: "button",
            disabled: v.value,
            onClick: x[1] || (x[1] = (c) => M(!0)),
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: $(() => [
              k(a(oe), {
                icon: "tabler:adjustments",
                "aria-hidden": "true"
              }),
              x[6] || (x[6] = ee(" Load older", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : u("", !0)
        ])
      ])
    ]));
  }
}), ss = { class: "system-section-head" }, is = { class: "system-section-head-text" }, ns = {
  key: 0,
  class: "kx-head-actions"
}, os = /* @__PURE__ */ pe({
  __name: "SettingsSectionHead",
  props: {
    title: {},
    description: {}
  },
  setup(l) {
    return (p, i) => (e(), s("header", ss, [
      t("div", is, [
        t("h1", null, g(l.title), 1),
        t("p", null, g(l.description), 1)
      ]),
      p.$slots.actions ? (e(), s("div", ns, [
        he(p.$slots, "actions")
      ])) : u("", !0)
    ]));
  }
}), ds = /* @__PURE__ */ pe({
  __name: "SettingsDraftActions",
  props: {
    busy: { type: Boolean },
    discardDisabled: { type: Boolean },
    reviewDisabled: { type: Boolean }
  },
  emits: ["discard", "review"],
  setup(l) {
    return (p, i) => (e(), s(Q, null, [
      k(a(we), {
        severity: "warn",
        value: "Unsaved changes"
      }),
      k(a(Z), {
        label: "Discard",
        type: "button",
        severity: "secondary",
        outlined: "",
        disabled: l.busy || l.discardDisabled,
        onClick: i[0] || (i[0] = (n) => p.$emit("discard"))
      }, {
        icon: $(() => [
          k(a(oe), {
            icon: "tabler:restore",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["disabled"]),
      k(a(Z), {
        label: "Review changes",
        type: "button",
        disabled: l.busy || l.reviewDisabled,
        loading: l.busy,
        onClick: i[1] || (i[1] = (n) => p.$emit("review", n.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
}), rs = ["onKeydown"], us = { class: "row pim-add-actions" }, cs = ["id"], Le = /* @__PURE__ */ pe({
  __name: "AddSchemaCode",
  props: {
    label: {},
    action: {},
    existing: {},
    fromName: { type: Boolean },
    regular: { type: Boolean }
  },
  emits: ["add"],
  setup(l, { emit: p }) {
    const i = l, n = p, d = H(""), v = H(!1), m = H(), r = Oe(), y = z(() => {
      const _ = d.value.trim();
      return i.fromName ? ba(_) : _;
    }), I = z(() => d.value.trim() ? i.existing?.includes(y.value) ? i.fromName ? "This name is already in use." : "This code is already in use." : i.fromName && !ll.test(y.value) ? "Use a name that starts with a letter from A to Z." : ll.test(y.value) ? "" : "Start with a lowercase letter and use only lowercase letters, numbers or underscores." : ""), M = z(() => !!y.value && !I.value);
    async function Y() {
      v.value = !0, await qe(), m.value?.querySelector("input")?.focus();
    }
    async function K() {
      v.value = !1, d.value = "", await qe(), m.value?.querySelector("button")?.focus();
    }
    function L() {
      M.value && (n("add", y.value), K());
    }
    return (_, x) => (e(), s("div", {
      ref_key: "row",
      ref: m,
      class: "row pim-add-row"
    }, [
      v.value ? (e(), s("div", {
        key: 1,
        class: "row pim-add-editor",
        onKeydown: dt(Me(K, ["stop", "prevent"]), ["esc"])
      }, [
        k(a(at), {
          modelValue: d.value,
          "onUpdate:modelValue": x[0] || (x[0] = (c) => d.value = c),
          type: "text",
          placeholder: l.label,
          "aria-label": l.label,
          invalid: !!I.value,
          "aria-describedby": I.value ? a(r) : void 0,
          class: je({ mono: !l.fromName }),
          onKeydown: dt(Me(L, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "aria-label", "invalid", "aria-describedby", "class", "onKeydown"]),
        t("div", us, [
          k(a(Z), {
            type: "button",
            disabled: !M.value,
            onClick: L
          }, {
            default: $(() => [
              ee(g(l.action), 1)
            ]),
            _: 1
          }, 8, ["disabled"]),
          k(a(Z), {
            type: "button",
            label: "Cancel",
            outlined: "",
            severity: "secondary",
            onClick: K
          })
        ]),
        I.value ? (e(), s("p", {
          key: 0,
          id: a(r),
          role: "status",
          class: "pim-add-code-error small"
        }, g(I.value), 9, cs)) : u("", !0)
      ], 40, rs)) : (e(), A(a(Z), {
        key: 0,
        type: "button",
        "aria-expanded": "false",
        severity: "secondary",
        outlined: "",
        size: l.regular ? void 0 : "small",
        onClick: Y
      }, {
        default: $(() => [
          k(a(oe), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          ee(" " + g(l.action), 1)
        ]),
        _: 1
      }, 8, ["size"])),
      he(_.$slots, "default")
    ], 512));
  }
}), fl = Symbol("definitionColumns"), ms = { code: "Code", kind: "Kind", details: "Details", usage: "Used by" }, ps = {
  code: "minmax(120px, 1fr)",
  kind: "140px",
  details: "minmax(120px, 1.2fr)",
  usage: "120px"
}, vs = {
  class: "pim-definition-scroll",
  tabindex: "0",
  "aria-label": "Definitions"
}, fs = { class: "pim-definition-grid" }, bs = {
  key: 0,
  class: "pim-definition-columns",
  "aria-hidden": "true"
}, gs = { class: "pim-definition-actions-heading" }, st = /* @__PURE__ */ pe({
  __name: "DefinitionList",
  props: {
    count: {},
    columns: { default: () => ["code"] },
    showActions: { type: Boolean }
  },
  setup(l) {
    const p = l;
    ol(fl, z(() => p.columns));
    const i = z(() => ["48px", "minmax(160px, 1.4fr)", ...p.columns.map((n) => ps[n]), p.showActions ? "100px" : "80px"].join(" "));
    return (n, d) => (e(), s("section", {
      class: "form pim-definition-list",
      style: Ut({ "--pim-definition-columns": i.value })
    }, [
      he(n.$slots, "head"),
      t("div", vs, [
        t("div", fs, [
          l.count > 3 ? (e(), s("div", bs, [
            d[0] || (d[0] = t("span", null, null, -1)),
            d[1] || (d[1] = t("span", null, "Name", -1)),
            (e(!0), s(Q, null, se(l.columns, (v) => (e(), s("span", {
              key: v,
              class: je("pim-definition-" + v)
            }, g(a(ms)[v]), 3))), 128)),
            t("span", gs, g(l.showActions ? "Actions" : ""), 1)
          ])) : u("", !0),
          he(n.$slots, "default")
        ])
      ]),
      he(n.$slots, "add")
    ], 4));
  }
}), ys = ["aria-label"], hs = /* @__PURE__ */ pe({
  __name: "InteractiveSurface",
  props: {
    label: {}
  },
  setup(l) {
    return (p, i) => (e(), s("button", {
      type: "button",
      class: "pim-interactive",
      "aria-label": l.label
    }, [
      he(p.$slots, "default")
    ], 8, ys));
  }
}), Ft = Symbol("section row"), ks = { class: "pim-definition" }, _s = {
  class: "pim-definition-lead",
  "data-column": "lead"
}, ws = {
  class: "pim-row-title",
  "data-column": "name"
}, $s = { class: "pim-definition-meta" }, Cs = ["data-column"], xs = {
  key: 0,
  class: "mono"
}, Vs = {
  class: "pim-definition-actions",
  "data-column": "actions"
}, Ss = ["id"], it = /* @__PURE__ */ pe({
  __name: "DefinitionRow",
  props: /* @__PURE__ */ kt({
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
  setup(l) {
    const p = l, i = At(fl, z(() => [
      ...p.code ? ["code"] : [],
      ...p.kind ? ["kind"] : []
    ])), n = It(l, "open"), d = Oe(), v = At(Ft, void 0);
    function m(y) {
      return !!p.routeSection && !!p.routeId && y === p.routeSection + "/" + p.routeId;
    }
    fe(() => v?.selected.value, (y, I) => {
      m(y) ? n.value = !0 : m(I) && (n.value = !1);
    }, { immediate: !0 });
    function r() {
      const y = !n.value;
      n.value = y, p.routeSection && p.routeId && v?.choose(p.routeSection, p.routeId, y);
    }
    return (y, I) => (e(), s("section", ks, [
      t("header", {
        class: je(["pim-definition-head", l.headClass])
      }, [
        k(hs, {
          class: je(["pim-definition-toggle", l.toggleClass]),
          "aria-expanded": n.value,
          "aria-controls": n.value ? a(d) : void 0,
          onClick: r
        }, {
          default: $(() => [
            t("span", _s, [
              k(a(oe), {
                icon: "tabler:chevron-right",
                class: "pim-definition-chevron",
                "aria-hidden": "true"
              })
            ]),
            t("span", ws, g(l.title), 1),
            t("span", $s, [
              (e(!0), s(Q, null, se(a(i), (M) => (e(), s("span", {
                key: M,
                class: je("pim-definition-" + M),
                "data-column": M
              }, [
                M === "code" && l.code ? (e(), s("code", xs, g(l.code), 1)) : M === "kind" && l.kind ? (e(), A(a(we), {
                  key: 1,
                  severity: "secondary",
                  value: l.kind
                }, null, 8, ["value"])) : M === "details" ? he(y.$slots, "details", {}, void 0, void 0, 2) : M === "usage" ? he(y.$slots, "usage", {}, () => [
                  ee(g(l.usage), 1)
                ], void 0, 3) : u("", !0)
              ], 10, Cs))), 128))
            ])
          ]),
          _: 3
        }, 8, ["class", "aria-expanded", "aria-controls"]),
        t("div", Vs, [
          he(y.$slots, "actions")
        ])
      ], 2),
      k(dl, { name: "pim-expand" }, {
        default: $(() => [
          n.value || l.keepMounted ? qt((e(), s("div", {
            key: 0,
            id: a(d),
            class: "pim-definition-body"
          }, [
            he(y.$slots, "default")
          ], 8, Ss)), [
            [Dt, n.value]
          ]) : u("", !0)
        ]),
        _: 3
      })
    ]));
  }
}), js = { class: "pim-chips pim-picker-chips" }, Os = {
  key: 0,
  class: "muted"
}, Us = {
  key: 0,
  class: "muted small"
}, As = {
  key: 0,
  class: "muted"
}, Rs = {
  key: 0,
  class: "muted"
}, Pe = /* @__PURE__ */ pe({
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
  setup(l, { emit: p }) {
    const i = l, n = p, d = H("");
    function v(Y) {
      return i.modelValue.includes(Y);
    }
    function m(Y) {
      i.disabled || !Y || n("update:modelValue", v(Y) ? i.modelValue.filter((K) => K !== Y) : [...i.modelValue, Y]);
    }
    function r() {
      const Y = d.value.trim();
      if (!Y || v(Y)) {
        d.value = "";
        return;
      }
      n("update:modelValue", [...i.modelValue, Y]), d.value = "";
    }
    function y(Y) {
      n("update:modelValue", i.modelValue.filter((K) => K !== Y));
    }
    const I = z(() => i.modelValue.map((Y) => i.options?.find((K) => K.value === Y) ?? { value: Y }));
    function M(Y) {
      const K = Y.label ?? Y.value;
      return Y.detail ? K + " " + Y.detail : K;
    }
    return (Y, K) => (e(), s("div", js, [
      l.disabled ? (e(), s(Q, { key: 0 }, [
        (e(!0), s(Q, null, se(I.value, (L) => (e(), s("span", {
          key: L.value
        }, [
          ee(g(L.label ?? L.value) + " ", 1),
          L.detail ? (e(), s("small", Os, g(L.detail), 1)) : u("", !0)
        ]))), 128)),
        l.modelValue.length ? u("", !0) : (e(), s("span", Us, "None"))
      ], 64)) : l.options && (l.dropdown || l.options.length > 10) ? (e(), s(Q, { key: 1 }, [
        (e(!0), s(Q, null, se(I.value, (L) => (e(), s("span", {
          key: L.value,
          class: "row"
        }, [
          t("span", null, [
            ee(g(L.label ?? L.value) + " ", 1),
            L.detail ? (e(), s("small", As, g(L.detail), 1)) : u("", !0)
          ]),
          k(a(Z), {
            type: "button",
            "aria-label": "Remove " + M(L),
            onClick: (_) => y(L.value),
            size: "small",
            text: "",
            severity: "secondary"
          }, {
            default: $(() => [
              k(a(oe), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])
        ]))), 128)),
        l.disabled ? u("", !0) : (e(), A(a(Ve), {
          key: 0,
          "model-value": null,
          placeholder: l.placeholder ?? "Add…",
          "aria-labelledby": l.labelledby,
          "aria-label": l.placeholder ?? "Add",
          "onUpdate:modelValue": K[0] || (K[0] = (L) => m(L)),
          class: "pim-chip-entry",
          options: l.options.filter((L) => !v(L.value)),
          "option-label": M,
          "option-value": "value",
          appendTo: "self"
        }, {
          option: $(({ option: L }) => [
            t("span", null, [
              ee(g(L.label ?? L.value) + " ", 1),
              L.detail ? (e(), s("small", Rs, g(L.detail), 1)) : u("", !0)
            ])
          ]),
          _: 1
        }, 8, ["placeholder", "aria-labelledby", "aria-label", "options"]))
      ], 64)) : l.options ? (e(), s(Q, { key: 2 }, [
        k(a(Nt), {
          "model-value": l.modelValue.filter((L) => l.options.some((_) => _.value === L)),
          options: l.options.map((L) => ({ value: L.value, label: L.label ?? L.value })),
          "option-label": "label",
          "option-value": "value",
          multiple: "",
          disabled: l.disabled,
          "aria-labelledby": l.labelledby,
          "aria-label": l.placeholder ?? "Selected values",
          "onUpdate:modelValue": K[1] || (K[1] = (L) => n("update:modelValue", [...L, ...l.modelValue.filter((_) => !l.options.some((x) => x.value === _))]))
        }, null, 8, ["model-value", "options", "disabled", "aria-labelledby", "aria-label"]),
        (e(!0), s(Q, null, se(l.modelValue.filter((L) => !l.options.some((_) => _.value === L)), (L) => (e(), s("span", {
          key: L,
          class: "row"
        }, [
          ee(g(L), 1),
          k(a(Z), {
            type: "button",
            "aria-label": "Remove " + L,
            onClick: (_) => y(L),
            size: "small",
            text: "",
            severity: "secondary"
          }, {
            default: $(() => [
              k(a(oe), { icon: "tabler:x" })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])
        ]))), 128))
      ], 64)) : (e(!0), s(Q, { key: 3 }, se(l.modelValue, (L) => (e(), s("span", {
        key: L,
        class: "row"
      }, [
        ee(g(L), 1),
        k(a(Z), {
          type: "button",
          "aria-label": "Remove " + L,
          onClick: (_) => y(L),
          size: "small",
          text: "",
          severity: "secondary"
        }, {
          default: $(() => [
            k(a(oe), { icon: "tabler:x" })
          ]),
          _: 1
        }, 8, ["aria-label", "onClick"])
      ]))), 128)),
      l.free && !l.disabled ? (e(), A(a(at), {
        key: 4,
        modelValue: d.value,
        "onUpdate:modelValue": K[2] || (K[2] = (L) => d.value = L),
        type: "text",
        "aria-labelledby": l.labelledby,
        placeholder: l.placeholder ?? "Add…",
        onKeydown: dt(Me(r, ["prevent"]), ["enter"]),
        onBlur: r,
        class: "pim-chip-entry"
      }, null, 8, ["modelValue", "aria-labelledby", "placeholder", "onKeydown"])) : u("", !0)
    ]));
  }
}), Ps = { key: 0 }, Ts = {
  key: 0,
  class: "pim-config-overrides"
}, Is = {
  key: 1,
  class: "muted small"
}, qs = { key: 3 }, Ds = ["schema", "config", "field-errors"], Ns = {
  key: 1,
  class: "muted small",
  role: "status"
}, zt = /* @__PURE__ */ pe({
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
  setup(l, { expose: p, emit: i }) {
    const n = l, d = i, v = H(), m = H(0), r = H("pending"), y = z(() => {
      const O = n.schema.properties;
      return !O || typeof O != "object" ? n.schema : {
        ...n.schema,
        properties: Object.fromEntries(Object.entries(O).map(([V, q]) => [
          V,
          q && typeof q == "object" ? {
            ...q,
            title: wt(n.schema, V)
          } : q
        ]))
      };
    }), I = z(() => n.refusal ?? (n.problem?.field ? { field: n.problem.field, message: /missing required property/i.test(n.problem.message) ? "A value is required." : n.problem.message } : void 0)), M = z(() => {
      const O = I.value;
      return O && Object.hasOwn(y.value.properties ?? {}, O.field) ? { [O.field]: O.message } : {};
    }), Y = z(() => Object.keys(M.value).length || n.disabled ? "" : n.refusal?.message ?? (n.problem ? "The saved settings don’t meet the plugin’s requirements. Update the configuration below." : "")), K = z(() => Object.entries(n.modelValue).map(([O, V]) => ({
      key: O,
      label: wt(n.schema, O),
      value: V !== null && typeof V == "object" ? JSON.stringify(V) : ut(V)
    })));
    async function L() {
      r.value = "pending", r.value = await rl("wc-schema-form") ? "ready" : "failed";
    }
    fe(() => n.disabled, (O) => {
      O || L();
    }, { immediate: !0 });
    function _() {
      return v.value?.reportValidity();
    }
    function x(O) {
      const V = O.detail, q = Object.entries(V.errors).some(([X, D]) => M.value[X] !== D);
      d("validity", V.valid, q);
    }
    function c() {
      m.value++, d("update:modelValue", {});
    }
    Ml(() => d("validity", !0, !1)), p({ reportValidity: _ });
    function C(O) {
      const V = O.detail;
      V && typeof V == "object" && !Array.isArray(V) && d("update:modelValue", V);
    }
    return (O, V) => (e(), s(Q, null, [
      Y.value ? (e(), A(a(Se), {
        key: 0,
        severity: "warn",
        role: "alert"
      }, {
        default: $(() => [
          ee(g(Y.value), 1)
        ]),
        _: 1
      })) : u("", !0),
      l.problem ? (e(), A(Be, {
        key: 1,
        class: "small pim-error-code pim-ia-disclosure",
        label: "Technical details"
      }, {
        default: $(() => [
          l.pluginId ? (e(), s("p", Ps, [
            V[0] || (V[0] = ee("Plugin ", -1)),
            t("code", null, g(l.pluginId), 1)
          ])) : u("", !0),
          t("p", null, g(l.problem.message), 1)
        ]),
        _: 1
      })) : u("", !0),
      l.disabled ? (e(), s(Q, { key: 2 }, [
        K.value.length ? (e(), s("dl", Ts, [
          (e(!0), s(Q, null, se(K.value, (q) => (e(), s(Q, {
            key: q.key
          }, [
            t("dt", null, g(q.label), 1),
            t("dd", null, g(q.value), 1)
          ], 64))), 128))
        ])) : (e(), s("span", Is, "No overrides"))
      ], 64)) : (e(), s("div", qs, [
        r.value === "ready" ? (e(), s("wc-schema-form", {
          key: m.value,
          ref_key: "widget",
          ref: v,
          "allow-unset": "",
          schema: JSON.stringify(y.value),
          config: JSON.stringify(l.modelValue),
          "field-errors": JSON.stringify(M.value),
          onConfigChanged: C,
          onValidityChanged: x
        }, null, 40, Ds)) : r.value === "pending" ? (e(), s("span", Ns, "Configuration form is loading.")) : (e(), A(a(Se), {
          key: 2,
          role: "alert",
          severity: "error"
        }, {
          default: $(() => [
            V[2] || (V[2] = ee("Configuration form could not be loaded. ", -1)),
            k(a(Z), {
              type: "button",
              onClick: L,
              severity: "secondary",
              outlined: "",
              size: "small"
            }, {
              default: $(() => [...V[1] || (V[1] = [
                ee("Retry", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        })),
        l.problem ? u("", !0) : (e(), A(a(Z), {
          key: 3,
          type: "button",
          onClick: c,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: $(() => [
            k(a(oe), {
              icon: "tabler:restore",
              "aria-hidden": "true"
            }),
            V[3] || (V[3] = ee(" Reset overrides", -1))
          ]),
          _: 1
        }))
      ]))
    ], 64));
  }
}), Fs = { key: 0 }, zs = /* @__PURE__ */ pe({
  __name: "DefaultValue",
  props: {
    attribute: {},
    type: {},
    disabled: { type: Boolean }
  },
  emits: ["change"],
  setup(l, { emit: p }) {
    const i = l, n = p, d = z(() => {
      const y = i.type?.form;
      let I = { type: "string" };
      return y === "bool" ? I = { type: "boolean" } : y === "int" ? I = { type: "integer" } : y === "dec" ? I = { type: "string", pattern: "^-?\\d+(\\.\\d+)?$", description: "Exact number, for example 12.50." } : y === "quantity" ? I = { type: "object", required: ["value", "unit"], properties: { value: { type: "string", title: "Amount" }, unit: { type: "string", title: "Unit", enum: Object.keys(i.attribute.config?.units ?? {}) } }, additionalProperties: !1 } : y === "record" ? I = { type: "object", additionalProperties: !0 } : y === "ref" && (I = { type: "object", required: ["ref"], properties: { ref: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 2, description: `Reference kind (${i.type?.target ?? "link kind"}) and identity.` } }, additionalProperties: !1 }), (i.attribute.cardinality ?? "one") !== "one" && (I = { type: "array", items: I, uniqueItems: i.attribute.cardinality === "set" }), { type: "object", properties: { value: { ...I, title: "Default value" } } };
    });
    function v(y) {
      return y && typeof y == "object" && "m" in y && "e" in y ? Tt(y) : y;
    }
    function m(y) {
      return i.type?.form === "dec" ? v(y) : i.type?.form === "quantity" && y && typeof y == "object" && "v" in y && "u" in y ? { value: v(y.v), unit: y.u } : y;
    }
    const r = z(() => i.attribute.default === void 0 ? {} : { value: Array.isArray(i.attribute.default) ? i.attribute.default.map(m) : m(i.attribute.default) });
    return (y, I) => l.disabled ? (e(), s("span", Fs, g(l.attribute.default == null ? "No default" : a(ut)(l.attribute.default)), 1)) : (e(), A(zt, {
      key: 1,
      schema: d.value,
      "model-value": r.value,
      "onUpdate:modelValue": I[0] || (I[0] = (M) => n("change", M.value))
    }, null, 8, ["schema", "model-value"]));
  }
}), Bs = { class: "pim-stack" }, Ms = {
  key: 0,
  class: "pim-ia-action"
}, Ls = {
  key: 1,
  class: "form pim-card-body pad muted"
}, Es = { class: "pim-bsection-head pim-list-header" }, Ws = { class: "small muted" }, Hs = { class: "row pim-list-actions" }, Js = { class: "pim-fields" }, Ks = { class: "pim-f pim-w-third" }, Gs = { class: "pim-f-label" }, Ys = ["id"], Zs = { class: "pim-f pim-w-third" }, Qs = { class: "pim-f-label" }, Xs = ["id"], ei = {
  key: 0,
  class: "pim-f pim-w-third"
}, ti = { class: "pim-f-label" }, li = ["id"], ai = {
  key: 1,
  class: "pim-f pim-w-full muted small"
}, si = {
  key: 2,
  class: "pim-f pim-w-full muted small"
}, ii = {
  key: 3,
  class: "pim-f pim-w-third"
}, ni = { class: "pim-f-label" }, oi = ["id"], di = { class: "pim-f pim-w-third" }, ri = { class: "pim-f-label" }, ui = ["id"], ci = { class: "pim-f pim-w-half" }, mi = { class: "pim-f-label" }, pi = ["id"], vi = ["aria-labelledby"], fi = { class: "pim-f-label" }, bi = ["id"], gi = ["aria-labelledby"], yi = { class: "pim-f-label" }, hi = ["id"], ki = { class: "pim-fields" }, _i = { class: "pim-f pim-w-third" }, wi = { class: "pim-f-label" }, $i = ["for"], Ci = {
  key: 0,
  class: "pim-f-note"
}, xi = { class: "pim-f pim-w-third" }, Vi = { class: "pim-f-label" }, Si = ["id"], ji = { class: "pim-f pim-w-half" }, Oi = { class: "pim-f-label" }, Ui = ["for"], Ai = { class: "row" }, Ri = {
  key: 0,
  class: "pim-f pim-w-full"
}, Pi = { class: "pim-f-label" }, Ti = ["id"], Ii = ["aria-labelledby"], qi = ["id"], Di = {
  key: 0,
  class: "row end"
}, Ni = { class: "pim-ia-dialog-head" }, Fi = {
  tabindex: "-1",
  autofocus: ""
}, zi = { class: "pim-source-permissions" }, Bi = ["id"], Mi = { class: "dialog-actions pim-group-dialog-actions" }, Li = /* @__PURE__ */ pe({
  __name: "BuilderFields",
  props: /* @__PURE__ */ kt({
    draft: {},
    schema: {},
    options: {}
  }, {
    family: { default: "" },
    familyModifiers: {}
  }),
  emits: /* @__PURE__ */ kt(["remove", "layout"], ["update:family"]),
  setup(l, { emit: p }) {
    const i = l, n = It(l, "family"), d = p, v = ht.map((B) => B.value), m = [{ value: "one", label: "Single value" }, { value: "list", label: "Ordered list" }, { value: "set", label: "Unique set" }], r = z(() => Ee(i.schema)), y = z(() => i.draft.aspects ?? []), I = z(() => (i.draft.families ?? []).filter((B) => B.code !== "generic"));
    fe(I, (B) => {
      n.value && !B.some((N) => N.code === n.value) && (n.value = "");
    }, { immediate: !0 });
    const M = z(() => [{ value: "", label: "All families" }, ...I.value.map((B) => ({ value: B.code, label: J(B.code) }))]), Y = z(() => {
      const B = I.value.find((N) => N.code === n.value);
      return B ? y.value.filter((N) => B.aspects?.includes(N.namespace)) : y.value;
    }), K = z(() => (i.draft.dimensions ?? []).map((B) => ({ value: B.name, label: J(B.name) }))), L = z(() => (i.draft.vocabularies ?? []).map((B) => B.code)), _ = z(() => (i.draft.sources ?? []).map((B) => ({ value: B.id, label: J(B.id) }))), x = z(() => [...i.options.types].sort((B, N) => B.form.localeCompare(N.form)).map((B) => ({ value: B.id, label: ot(B) })));
    function c(B) {
      return i.options.types.find((N) => N.id === B.type);
    }
    function C(B) {
      return c(B)?.target === "term";
    }
    function O(B) {
      return c(B)?.target === "asset";
    }
    function V(B) {
      const N = c(B);
      return !!N && N.form === "ref" && !N.target;
    }
    const q = z(() => vl(i.draft.families)), X = { none: "None", key: "Exact match", number: "Number range", text: "Text search" }, D = H({}), ne = Oe(), $e = /* @__PURE__ */ new WeakMap();
    let be = 0;
    function ke(B, N) {
      if (N.id !== void 0) return B + "." + N.id;
      const F = Ll(N);
      let S = $e.get(F);
      return S === void 0 && (S = ++be, $e.set(F, S)), B + ".draft-" + S;
    }
    function de(B, N, F) {
      return ne + "-" + ke(B, N) + "-" + F;
    }
    function G(B, N) {
      B.type = N;
      const F = c(B);
      if (F && B.index && !F.indexes.includes(B.index) && delete B.index, C(B) || delete B.vocabulary, O(B) && delete B.default, !V(B) && B.config && "target" in B.config) {
        const { target: S, ...ie } = B.config;
        B.config = Object.keys(ie).length ? ie : void 0, B.config || delete B.config;
      }
    }
    function R(B, N) {
      Object.keys(N).length ? B.config = N : delete B.config;
    }
    function f(B, N) {
      const F = { ...B.config ?? {} };
      N ? F.target = N : delete F.target, R(B, F);
    }
    function h(B, N) {
      N.length ? B.scope = N : delete B.scope, N.length || delete B.index_contexts;
    }
    function E(B, N, F) {
      F === void 0 || F === "" || F === !1 && N !== "default" ? delete B[N] : B[N] = F;
    }
    function P(B) {
      return B.index_contexts ?? [];
    }
    function o(B) {
      return (i.draft.dimensions ?? []).find((N) => N.name === B)?.members ?? [];
    }
    function j(B) {
      const N = {};
      for (const S of B.scope ?? []) N[S] = o(S)[0] ?? "";
      (B.index_contexts ?? (B.index_contexts = [])).push(N);
    }
    const T = H(), ae = z(() => T.value ? J(T.value.namespace) + " settings" : "");
    async function te(B, N, F, S) {
      const ie = B.currentTarget, W = ie.parentElement;
      yt(N, F, S), await qe(), (ie.isConnected ? ie : W?.querySelector("button"))?.focus({ preventScroll: !0 });
    }
    function Ce(B) {
      (i.draft.aspects ??= []).push({ namespace: B, attributes: [] });
    }
    function De(B) {
      T.value = void 0;
      const N = y.value.indexOf(B);
      N >= 0 && y.value.splice(N, 1), i.schema.declaration.aspects?.some((F) => F.namespace === B.namespace) && d("remove", "aspects", B.namespace);
    }
    function Te(B, N) {
      const F = i.options.types.find((ie) => ie.id === "kickside.pim.types:text") ?? i.options.types[0], S = { code: N, type: F?.id ?? "" };
      (B.attributes ??= []).push(S), D.value[ke(B.namespace, S)] = !0;
    }
    function Ye(B, N) {
      const F = B.attributes ?? [], S = F.indexOf(N);
      S >= 0 && F.splice(S, 1);
      const ie = N.id === void 0 ? void 0 : i.schema.declaration.aspects?.find((W) => W.namespace === B.namespace)?.attributes?.find((W) => W.id === N.id);
      ie && d("remove", "attributes", B.namespace + "." + ie.code);
    }
    return (B, N) => (e(), s("div", Bs, [
      I.value.length || r.value && !n.value || y.value.length ? (e(), s("div", Ms, [
        I.value.length ? (e(), A(a(Ve), {
          key: 0,
          modelValue: n.value,
          "onUpdate:modelValue": N[0] || (N[0] = (F) => n.value = F),
          class: "pim-family-filter",
          "aria-label": "Show fields for a family",
          placeholder: "All families",
          options: M.value,
          "option-label": "label",
          "option-value": "value",
          "append-to": "self"
        }, null, 8, ["modelValue", "options"])) : u("", !0),
        r.value && !n.value ? (e(), A(Le, {
          key: 1,
          label: "Field group name",
          action: "Add field group",
          "from-name": "",
          regular: "",
          existing: y.value.map((F) => F.namespace),
          onAdd: Ce
        }, null, 8, ["existing"])) : u("", !0),
        y.value.length ? (e(), A(a(Z), {
          key: 2,
          label: "Open form layout",
          type: "button",
          text: "",
          size: "small",
          onClick: N[1] || (N[1] = (F) => d("layout"))
        })) : u("", !0)
      ])) : u("", !0),
      n.value && !Y.value.length ? (e(), s("p", Ls, "This family has no field groups yet. Open the family to choose which groups it uses.")) : u("", !0),
      (e(!0), s(Q, null, se(Y.value, (F) => (e(), A(st, {
        key: F.namespace,
        count: F.attributes?.length ?? 0,
        columns: ["kind", "details"],
        "show-actions": r.value
      }, {
        head: $(() => [
          t("header", Es, [
            t("div", null, [
              t("h3", null, g(a(J)(F.namespace)), 1),
              t("p", Ws, g(q.value.get(F.namespace) ?? "Unused by families"), 1)
            ]),
            t("div", Hs, [
              r.value ? (e(), A(Le, {
                key: 0,
                label: "Field name",
                action: "Add field",
                "from-name": "",
                existing: F.attributes?.map((S) => S.code),
                onAdd: (S) => Te(F, S)
              }, null, 8, ["existing", "onAdd"])) : u("", !0),
              k(a(Z), {
                type: "button",
                "aria-label": a(J)(F.namespace) + " settings",
                title: a(J)(F.namespace) + " settings",
                "aria-haspopup": "dialog",
                severity: "secondary",
                text: "",
                size: "small",
                onClick: (S) => T.value = F
              }, {
                default: $(() => [
                  k(a(oe), {
                    icon: "tabler:settings",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "title", "onClick"])
            ])
          ])
        ]),
        default: $(() => [
          (e(!0), s(Q, null, se(F.attributes ?? [], (S, ie) => (e(), A(it, {
            "route-section": "fields",
            "route-id": S.id === void 0 ? void 0 : ke(F.namespace, S),
            key: ke(F.namespace, S),
            open: D.value[ke(F.namespace, S)],
            "onUpdate:open": (W) => D.value[ke(F.namespace, S)] = W,
            title: a(J)(S.code),
            kind: a(ot)(c(S)),
            class: "pim-attr",
            "head-class": "pim-attr-row",
            "toggle-class": "field-toggle"
          }, xe({
            details: $(() => [
              S.cardinality && S.cardinality !== "one" ? (e(), A(a(we), {
                key: 0,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: $(() => [
                  ee(g(m.find((W) => W.value === S.cardinality)?.label), 1)
                ]),
                _: 2
              }, 1024)) : u("", !0),
              S.scope?.length ? (e(), A(a(we), {
                key: 1,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: $(() => [
                  ee("per " + g(S.scope.map(a(J)).join(", ")), 1)
                ]),
                _: 2
              }, 1024)) : u("", !0),
              S.index && S.index !== "none" ? (e(), A(a(we), {
                key: 2,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: $(() => [
                  ee(g(X[S.index] || "Filterable"), 1)
                ]),
                _: 2
              }, 1024)) : u("", !0),
              S.unique ? (e(), A(a(we), {
                key: 3,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: $(() => [...N[7] || (N[7] = [
                  ee("unique", -1)
                ])]),
                _: 1
              })) : u("", !0)
            ]),
            default: $(() => [
              t("div", Js, [
                t("div", Ks, [
                  t("div", Gs, [
                    t("label", {
                      id: de(F.namespace, S, "type")
                    }, "Type", 8, Ys)
                  ]),
                  k(a(Ve), {
                    disabled: !r.value,
                    "aria-labelledby": de(F.namespace, S, "type"),
                    "model-value": S.type,
                    options: x.value,
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self",
                    "onUpdate:modelValue": (W) => G(S, W)
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                t("div", Zs, [
                  t("div", Qs, [
                    t("label", {
                      id: de(F.namespace, S, "values")
                    }, "Values", 8, Xs)
                  ]),
                  k(a(Ve), {
                    disabled: !r.value,
                    "aria-labelledby": de(F.namespace, S, "values"),
                    "model-value": S.cardinality ?? "one",
                    options: m,
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self",
                    "onUpdate:modelValue": (W) => E(S, "cardinality", W === "one" ? void 0 : W)
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue"])
                ]),
                C(S) ? (e(), s("div", ei, [
                  t("div", ti, [
                    t("label", {
                      id: de(F.namespace, S, "vocabulary")
                    }, "Vocabulary", 8, li)
                  ]),
                  k(a(Ve), {
                    disabled: !r.value,
                    "aria-labelledby": de(F.namespace, S, "vocabulary"),
                    "model-value": S.vocabulary ?? "",
                    "onUpdate:modelValue": (W) => E(S, "vocabulary", W),
                    options: [{ value: "", label: "Choose…" }, ...L.value.map((W) => ({ value: W, label: a(J)(W) }))],
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue", "options"])
                ])) : u("", !0),
                O(S) ? (e(), s("p", ai, "Choose the media types and file size this field accepts. Catalog readers can access attached files.")) : c(S)?.form === "ref" && !C(S) ? (e(), s("p", si, g(V(S) ? "A link points to something managed by an installed plugin." : "A product reference points to another product in this catalog."), 1)) : u("", !0),
                V(S) ? (e(), s("div", ii, [
                  t("div", ni, [
                    t("label", {
                      id: de(F.namespace, S, "link")
                    }, "Link destination", 8, oi),
                    N[8] || (N[8] = t("span", { class: "pim-f-note" }, "choose what the field can point to", -1))
                  ]),
                  k(a(Ve), {
                    disabled: !r.value,
                    "aria-labelledby": de(F.namespace, S, "link"),
                    "model-value": S.config?.target ?? "",
                    "onUpdate:modelValue": (W) => f(S, W),
                    options: [{ value: "", label: "Choose…" }, ...l.options.link_kinds.map((W) => ({ value: W.kind, label: a(me)(W.title, "Link kind") }))],
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue", "options"])
                ])) : u("", !0),
                t("div", di, [
                  t("div", ri, [
                    t("label", {
                      id: de(F.namespace, S, "width")
                    }, "Width", 8, ui),
                    N[9] || (N[9] = t("span", { class: "pim-f-note" }, "of a form row", -1))
                  ]),
                  k(a(Nt), {
                    disabled: !r.value,
                    "aria-labelledby": de(F.namespace, S, "width"),
                    "model-value": a(Pt)(l.schema, F.namespace, S),
                    options: a(v),
                    "allow-empty": !1,
                    "onUpdate:modelValue": (W) => S.width = W
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                t("div", ci, [
                  t("div", mi, [
                    t("label", {
                      id: de(F.namespace, S, "scope")
                    }, "Varies per", 8, pi),
                    N[10] || (N[10] = t("span", { class: "pim-f-note" }, "dimensions the value depends on", -1))
                  ]),
                  k(Pe, {
                    disabled: !r.value,
                    labelledby: de(F.namespace, S, "scope"),
                    "model-value": S.scope ?? [],
                    options: K.value,
                    "onUpdate:modelValue": (W) => h(S, W)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                O(S) ? u("", !0) : (e(), s("div", {
                  key: 4,
                  class: "pim-f pim-w-half",
                  role: "group",
                  "aria-labelledby": de(F.namespace, S, "default")
                }, [
                  t("div", fi, [
                    t("label", {
                      id: de(F.namespace, S, "default")
                    }, "Default", 8, bi),
                    N[11] || (N[11] = t("span", { class: "pim-f-note" }, "when no value is set", -1))
                  ]),
                  k(zs, {
                    disabled: !r.value,
                    attribute: S,
                    type: c(S),
                    onChange: (W) => E(S, "default", W)
                  }, null, 8, ["disabled", "attribute", "type", "onChange"])
                ], 8, vi)),
                c(S)?.config_schema ? (e(), s("div", {
                  key: 5,
                  class: "pim-f pim-w-full",
                  role: "group",
                  "aria-labelledby": de(F.namespace, S, "config")
                }, [
                  t("div", yi, [
                    t("label", {
                      id: de(F.namespace, S, "config")
                    }, "Type configuration", 8, hi)
                  ]),
                  k(zt, {
                    disabled: !r.value,
                    schema: c(S).config_schema,
                    "model-value": S.config ?? {},
                    "onUpdate:modelValue": (W) => R(S, W)
                  }, null, 8, ["disabled", "schema", "model-value", "onUpdate:modelValue"])
                ], 8, gi)) : u("", !0)
              ]),
              k(Be, {
                class: "pim-field-advanced pim-ia-disclosure",
                label: "Advanced"
              }, {
                default: $(() => [
                  t("div", ki, [
                    t("div", _i, [
                      t("div", wi, [
                        t("label", {
                          for: de(F.namespace, S, "code")
                        }, "Integration key", 8, $i),
                        S.id !== void 0 ? (e(), s("span", Ci, "renaming keeps stored values")) : u("", !0)
                      ]),
                      k(a(at), {
                        disabled: !r.value,
                        id: de(F.namespace, S, "code"),
                        type: "text",
                        value: S.code,
                        onInput: (W) => S.code = W.target.value,
                        class: "mono"
                      }, null, 8, ["disabled", "id", "value", "onInput"])
                    ]),
                    t("div", xi, [
                      t("div", Vi, [
                        t("label", {
                          id: de(F.namespace, S, "index")
                        }, "Search and filters", 8, Si),
                        N[12] || (N[12] = t("span", { class: "pim-f-note" }, "choose how this field can be matched", -1))
                      ]),
                      k(a(Ve), {
                        disabled: !r.value,
                        "aria-labelledby": de(F.namespace, S, "index"),
                        "model-value": S.index ?? "none",
                        options: (c(S)?.indexes ?? ["none"]).map((W) => ({ value: W, label: X[W] || a(J)(W) })),
                        "option-label": "label",
                        "option-value": "value",
                        appendTo: "self",
                        "onUpdate:modelValue": (W) => E(S, "index", W === "none" ? void 0 : W)
                      }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                    ]),
                    t("div", ji, [
                      t("div", Oi, [
                        t("label", {
                          for: de(F.namespace, S, "unique")
                        }, "Unique", 8, Ui),
                        N[13] || (N[13] = t("span", { class: "pim-f-note" }, "one holder per value, catalog wide", -1))
                      ]),
                      t("div", Ai, [
                        k(a(rt), {
                          "input-id": de(F.namespace, S, "unique"),
                          "model-value": S.unique === !0,
                          disabled: !r.value || !!S.scope?.length || (S.cardinality ?? "one") !== "one",
                          "onUpdate:modelValue": (W) => E(S, "unique", W)
                        }, null, 8, ["input-id", "model-value", "disabled", "onUpdate:modelValue"]),
                        t("span", null, g(S.unique ? "Yes" : "No"), 1)
                      ])
                    ]),
                    (S.scope?.length ?? 0) > 0 && S.index && S.index !== "none" ? (e(), s("div", Ri, [
                      t("div", Pi, [
                        t("label", {
                          id: de(F.namespace, S, "contexts")
                        }, "Filterable combinations", 8, Ti),
                        N[14] || (N[14] = t("span", { class: "pim-f-note" }, "which combinations get an index", -1))
                      ]),
                      t("div", {
                        class: "pim-contexts",
                        role: "group",
                        "aria-labelledby": de(F.namespace, S, "contexts")
                      }, [
                        (e(!0), s(Q, null, se(P(S), (W, _e) => (e(), s("div", {
                          key: _e,
                          class: "pim-context-row"
                        }, [
                          (e(!0), s(Q, null, se(S.scope, (ce) => (e(), s("div", {
                            key: ce,
                            class: "pim-context-field"
                          }, [
                            t("span", {
                              id: de(F.namespace, S, "context-" + _e + "-" + ce),
                              class: "small muted"
                            }, g(a(J)(ce)), 9, qi),
                            k(a(Ve), {
                              disabled: !r.value,
                              "aria-labelledby": de(F.namespace, S, "context-" + _e + "-" + ce),
                              "model-value": W[ce] ?? "",
                              options: o(ce),
                              class: "narrow",
                              appendTo: "self",
                              "onUpdate:modelValue": (Ze) => W[ce] = Ze
                            }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                          ]))), 128)),
                          r.value ? (e(), A(a(Z), {
                            key: 0,
                            type: "button",
                            "aria-label": "Remove context",
                            onClick: (ce) => P(S).splice(_e, 1),
                            text: "",
                            severity: "secondary",
                            size: "small"
                          }, {
                            default: $(() => [
                              k(a(oe), { icon: "tabler:x" })
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : u("", !0)
                        ]))), 128)),
                        r.value ? (e(), A(a(Z), {
                          key: 0,
                          type: "button",
                          onClick: (W) => j(S),
                          severity: "secondary",
                          outlined: "",
                          size: "small"
                        }, {
                          default: $(() => [
                            k(a(oe), {
                              icon: "tabler:plus",
                              "aria-hidden": "true"
                            }),
                            N[15] || (N[15] = ee(" Add context", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : u("", !0)
                      ], 8, Ii)
                    ])) : u("", !0)
                  ])
                ]),
                _: 2
              }, 1024),
              r.value ? (e(), s("div", Di, [
                k(a(Z), {
                  type: "button",
                  onClick: (W) => Ye(F, S),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: $(() => [
                    k(a(oe), { icon: "tabler:trash" }),
                    N[16] || (N[16] = ee(" Remove field", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ])) : u("", !0)
            ]),
            _: 2
          }, [
            r.value ? {
              name: "actions",
              fn: $(() => [
                ie > 0 ? (e(), A(a(Z), {
                  key: 0,
                  type: "button",
                  "aria-label": "Move " + a(J)(S.code) + " earlier",
                  onClick: (W) => te(W, F.attributes, ie, ie - 1),
                  text: "",
                  size: "small",
                  severity: "secondary"
                }, {
                  default: $(() => [
                    k(a(oe), {
                      icon: "tabler:arrow-up",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : u("", !0),
                ie < (F.attributes?.length ?? 0) - 1 ? (e(), A(a(Z), {
                  key: 1,
                  type: "button",
                  class: "pim-move-later",
                  "aria-label": "Move " + a(J)(S.code) + " later",
                  onClick: (W) => te(W, F.attributes, ie, ie + 1),
                  text: "",
                  size: "small",
                  severity: "secondary"
                }, {
                  default: $(() => [
                    k(a(oe), {
                      icon: "tabler:arrow-down",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : u("", !0)
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["route-id", "open", "onUpdate:open", "title", "kind"]))), 128))
        ]),
        _: 2
      }, 1032, ["count", "show-actions"]))), 128)),
      k(_t, {
        visible: !!T.value,
        label: ae.value,
        onClose: N[6] || (N[6] = (F) => T.value = void 0)
      }, {
        default: $(() => [
          T.value ? (e(), s("section", {
            key: 0,
            class: "pim-ia-dialog",
            onKeydown: N[5] || (N[5] = dt(Me((F) => T.value = void 0, ["prevent"]), ["esc"]))
          }, [
            t("header", Ni, [
              t("h2", Fi, g(ae.value), 1)
            ]),
            t("div", zi, [
              t("label", {
                id: a(ne) + "-writers"
              }, "Sources allowed to write", 8, Bi),
              k(a(cl), {
                disabled: !r.value,
                "aria-labelledby": a(ne) + "-writers",
                "model-value": T.value.write?.sources ?? [],
                options: _.value,
                "option-label": "label",
                "option-value": "value",
                placeholder: "Any source",
                "append-to": "self",
                "onUpdate:modelValue": N[2] || (N[2] = (F) => T.value.write = { sources: F })
              }, null, 8, ["disabled", "aria-labelledby", "model-value", "options"])
            ]),
            t("footer", Mi, [
              r.value ? (e(), A(a(Z), {
                key: 0,
                type: "button",
                label: "Remove field group",
                severity: "danger",
                text: "",
                onClick: N[3] || (N[3] = (F) => De(T.value))
              })) : u("", !0),
              k(a(Z), {
                type: "button",
                label: "Done",
                severity: "secondary",
                outlined: "",
                onClick: N[4] || (N[4] = (F) => T.value = void 0)
              })
            ])
          ], 32)) : u("", !0)
        ]),
        _: 1
      }, 8, ["visible", "label"])
    ]));
  }
}), Ei = { class: "muted small" }, Wi = { class: "pim-aspect" }, Hi = {
  key: 0,
  class: "small muted"
}, Ji = { class: "pim-fields" }, Ki = { class: "pim-f pim-w-full" }, Gi = { class: "pim-f-label" }, Yi = ["id"], Zi = { class: "pim-f-label" }, Qi = ["id"], Xi = /* @__PURE__ */ pe({
  __name: "BuilderDimensions",
  props: {
    draft: {},
    schema: {}
  },
  emits: ["remove"],
  setup(l, { emit: p }) {
    const i = l, n = p, d = z(() => Ee(i.schema)), v = z(() => i.draft.dimensions ?? []), m = Oe();
    function r(_, x) {
      return m + "-" + _.name + "-" + x;
    }
    function y(_) {
      (i.draft.dimensions ??= []).push({ name: _, members: [] });
    }
    function I(_) {
      const x = [];
      for (const c of i.draft.aspects ?? []) for (const C of c.attributes ?? []) C.scope?.includes(_.name) && x.push(`${J(C.code)} (${J(c.namespace)})`);
      for (const c of i.draft.families ?? []) for (const C of c.requirements ?? []) C.context && _.name in C.context && x.push(`${J(C.id)} (${J(c.code)})`);
      return x;
    }
    function M(_) {
      I(_).length || (v.value.splice(v.value.indexOf(_), 1), i.schema.declaration.dimensions?.some((x) => x.name === _.name) && n("remove", "dimensions", _.name));
    }
    function Y(_, x) {
      if (_.members = x, _.fallback)
        for (const c of Object.keys(_.fallback)) x.includes(c) || delete _.fallback[c];
    }
    function K(_, x) {
      return _.fallback?.[x] ?? [];
    }
    function L(_, x, c) {
      const C = { ..._.fallback ?? {} };
      c.length ? C[x] = c : delete C[x], Object.keys(C).length ? _.fallback = C : delete _.fallback;
    }
    return (_, x) => (e(), A(st, {
      count: v.value.length,
      columns: ["details", "usage"]
    }, xe({
      default: $(() => [
        (e(!0), s(Q, null, se(v.value, (c) => (e(), A(it, {
          "route-section": "dimensions",
          "route-id": c.name,
          title: a(J)(c.name),
          key: c.name,
          usage: I(c).length ? "Used in " + I(c).length + " places" : "Unused"
        }, xe({
          details: $(() => [
            t("span", Ei, g(c.members.map(a(J)).join(", ") || "No allowed values"), 1)
          ]),
          default: $(() => [
            t("div", Wi, [
              I(c).length ? (e(), s("p", Hi, "Used by " + g(I(c).join(", ")), 1)) : u("", !0),
              t("div", Ji, [
                t("div", Ki, [
                  t("div", Gi, [
                    t("label", {
                      id: r(c, "members")
                    }, "Allowed values", 8, Yi),
                    x[0] || (x[0] = t("span", { class: "pim-f-note" }, "for example, English and French for Language", -1))
                  ]),
                  k(Pe, {
                    disabled: !d.value,
                    labelledby: r(c, "members"),
                    "model-value": c.members,
                    free: "",
                    placeholder: "add member",
                    "onUpdate:modelValue": (C) => Y(c, C)
                  }, null, 8, ["disabled", "labelledby", "model-value", "onUpdate:modelValue"])
                ]),
                (e(!0), s(Q, null, se(c.members, (C) => (e(), s("div", {
                  key: C,
                  class: "pim-f pim-w-half"
                }, [
                  t("div", Zi, [
                    t("label", {
                      id: r(c, "fallback-" + encodeURIComponent(C))
                    }, g(C) + " falls back to", 9, Qi),
                    x[1] || (x[1] = t("span", { class: "pim-f-note" }, "in order, when it has no value", -1))
                  ]),
                  k(Pe, {
                    disabled: !d.value,
                    labelledby: r(c, "fallback-" + encodeURIComponent(C)),
                    "model-value": K(c, C),
                    options: c.members.filter((O) => O !== C).map((O) => ({ value: O })),
                    "onUpdate:modelValue": (O) => L(c, C, O)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]))), 128))
              ])
            ])
          ]),
          _: 2
        }, [
          d.value ? {
            name: "actions",
            fn: $(() => [
              k(a(Z), {
                type: "button",
                disabled: I(c).length > 0,
                "aria-label": "Remove " + a(J)(c.name),
                title: I(c).length ? "Take the dimension off these first" : "",
                onClick: (C) => M(c),
                text: "",
                severity: "secondary",
                size: "small"
              }, {
                default: $(() => [
                  k(a(oe), { icon: "tabler:trash" })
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
      d.value ? {
        name: "add",
        fn: $(() => [
          k(Le, {
            label: "Dimension name",
            "from-name": "",
            action: "Add dimension",
            existing: v.value.map((c) => c.name),
            onAdd: y
          }, {
            default: $(() => [...x[2] || (x[2] = [
              t("span", { class: "muted small" }, "A dimension lets a value differ per member, with fallbacks between members.", -1)
            ])]),
            _: 1
          }, 8, ["existing"])
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["count"]));
  }
}), en = { class: "muted small" }, tn = { class: "pim-aspect" }, ln = { class: "row small" }, an = {
  key: 1,
  class: "muted small"
}, sn = {
  key: 2,
  class: "pim-stack tight pim-terms"
}, nn = {
  key: 0,
  class: "muted small"
}, on = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, dn = {
  key: 3,
  class: "pim-responsive-table"
}, rn = {
  class: "pim-grid compact",
  "aria-label": "Vocabulary terms"
}, un = { key: 0 }, cn = { key: 1 }, mn = {
  key: 0,
  class: "muted"
}, pn = {
  key: 1,
  class: "num"
}, vn = {
  role: "list",
  class: "pim-stacked-list",
  "aria-label": "Vocabulary terms"
}, fn = {
  key: 0,
  class: "pim-stacked-meta muted small"
}, bn = {
  key: 4,
  class: "muted small"
}, gn = { class: "row wrap" }, yn = {
  key: 5,
  class: "row wrap pim-add-row"
}, hn = {
  key: 0,
  class: "pim-config-overrides"
}, kn = /* @__PURE__ */ pe({
  __name: "BuilderVocabularies",
  props: {
    catalogId: {},
    draft: {},
    schema: {}
  },
  emits: ["remove"],
  setup(l, { emit: p }) {
    const i = l, n = p, d = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}(?![\s\S])/, v = z(() => Ee(i.schema)), m = z(() => i.schema.access.admin && i.schema.access.write), r = z(() => i.draft.vocabularies ?? []);
    function y(G) {
      (i.draft.vocabularies ??= []).push({ code: G });
    }
    function I(G) {
      r.value.splice(r.value.indexOf(G), 1), i.schema.declaration.vocabularies?.some((R) => R.code === G.code) && n("remove", "vocabularies", G.code);
    }
    function M(G) {
      return !!i.schema.vocabularies[G];
    }
    const Y = H({}), K = H({}), L = H({}), _ = H({}), x = H({}), c = H({}), C = H({}), O = H({});
    function V(G) {
      return !!(x.value[G] || c.value[G]);
    }
    async function q(G, R) {
      x.value[G] = !0, delete C.value[G];
      try {
        const f = await ye.termsPage(i.catalogId, G, R);
        K.value[G] = f.terms, _.value[G] = R, L.value[G] = f.next;
        const h = D(G);
        f.terms.some((E) => E.retired && E.code === h.parent) && (h.parent = "");
      } catch (f) {
        C.value[G] = { errors: [ze(f, "Could not load terms.")], read: { after: R } };
      } finally {
        x.value[G] = !1;
      }
    }
    function X(G) {
      Y.value[G] = !Y.value[G], Y.value[G] && !V(G) && !K.value[G] && !C.value[G] && q(G);
    }
    function D(G) {
      return O.value[G] ?? (O.value[G] = { code: "", label: "", parent: "" });
    }
    function ne(G, R) {
      const f = K.value[G]?.find((h) => h.code === R);
      return f ? He(f) : J(R);
    }
    function $e(G) {
      return [{ value: "", label: "No parent" }, ...(K.value[G] ?? []).filter((R) => !R.retired).map((R) => ({ value: R.code, label: He(R) }))];
    }
    function be(G, R, f) {
      C.value[G] = { errors: R?.findings?.length ? R.findings.map((h) => ({ message: h.message ?? f, code: h.code })) : [{ message: f }] };
    }
    async function ke(G) {
      const R = D(G.code);
      if (!(!m.value || !d.test(R.code))) {
        c.value[G.code] = !0, delete C.value[G.code];
        try {
          const f = { term: { vocabulary: G.code, code: R.code }, labels: { en: R.label || J(R.code) } };
          G.hierarchical && R.parent && (f.parent = R.parent);
          const E = (await ye.apply(i.catalogId, [f])).outcomes[0];
          if (E?.outcome !== "created" && E?.outcome !== "updated") {
            be(G.code, E, "The term was not accepted.");
            return;
          }
          O.value[G.code] = { code: "", label: "", parent: "" }, ye.invalidateTerms(i.catalogId), await q(G.code, _.value[G.code]);
        } catch (f) {
          C.value[G.code] = { errors: [ze(f, "Could not add the term.")] };
        } finally {
          c.value[G.code] = !1;
        }
      }
    }
    async function de(G, R, f) {
      if (m.value && !(f && !await lt.confirm({ header: "Retire term?", message: `Retire ${He(R)}? Term changes save immediately. You can restore this term later.`, acceptLabel: "Retire", rejectLabel: "Cancel" }))) {
        c.value[G.code] = !0, delete C.value[G.code];
        try {
          const E = (await ye.apply(i.catalogId, [{ term: { vocabulary: G.code, code: R.code }, retired: f }])).outcomes[0];
          if (!E || !["updated", "unchanged"].includes(E.outcome)) {
            be(G.code, E, "The term change was not accepted.");
            return;
          }
          f && D(G.code).parent === R.code && (D(G.code).parent = ""), ye.invalidateTerms(i.catalogId), await q(G.code, _.value[G.code]);
        } catch (h) {
          C.value[G.code] = { errors: [ze(h, "Could not change the term.")] };
        } finally {
          c.value[G.code] = !1;
        }
      }
    }
    return (G, R) => (e(), A(st, {
      count: r.value.length,
      columns: ["details"]
    }, xe({
      default: $(() => [
        (e(!0), s(Q, null, se(r.value, (f) => (e(), A(it, {
          "route-section": "vocabularies",
          "route-id": f.code,
          title: a(J)(f.code),
          key: f.code
        }, {
          details: $(() => [
            t("span", en, g(f.hierarchical ? "Hierarchical" : "Flat"), 1)
          ]),
          actions: $(() => [
            v.value ? (e(), A(a(Z), {
              key: 0,
              type: "button",
              "aria-label": "Remove " + a(J)(f.code),
              onClick: (h) => I(f),
              text: "",
              severity: "secondary",
              size: "small"
            }, {
              default: $(() => [
                k(a(oe), { icon: "tabler:trash" })
              ]),
              _: 1
            }, 8, ["aria-label", "onClick"])) : u("", !0)
          ]),
          default: $(() => [
            t("div", tn, [
              t("label", ln, [
                k(a(rt), {
                  disabled: !v.value,
                  "aria-label": "Hierarchical " + a(J)(f.code),
                  "model-value": f.hierarchical === !0,
                  "onUpdate:modelValue": (h) => h ? f.hierarchical = !0 : delete f.hierarchical
                }, null, 8, ["disabled", "aria-label", "model-value", "onUpdate:modelValue"]),
                R[0] || (R[0] = t("span", null, "Hierarchical", -1))
              ]),
              M(f.code) ? (e(), A(a(Z), {
                key: 0,
                type: "button",
                onClick: (h) => X(f.code),
                severity: "secondary",
                outlined: "",
                size: "small"
              }, {
                default: $(() => [
                  k(a(oe), {
                    icon: "tabler:adjustments",
                    "aria-hidden": "true"
                  }),
                  ee(" " + g(Y.value[f.code] ? "Hide terms" : "Terms"), 1)
                ]),
                _: 2
              }, 1032, ["onClick"])) : v.value ? (e(), s("span", an, "Apply the schema before adding terms.")) : u("", !0),
              Y.value[f.code] ? (e(), s("div", sn, [
                m.value ? (e(), s("p", nn, "Term changes save immediately.")) : u("", !0),
                x.value[f.code] ? (e(), s("div", on, "Loading terms…")) : C.value[f.code] ? (e(!0), s(Q, { key: 2 }, se(C.value[f.code].errors, (h, E) => (e(), A(mt, {
                  key: E,
                  error: h
                }, {
                  default: $(() => [
                    C.value[f.code].read ? (e(), A(a(Z), {
                      key: 0,
                      type: "button",
                      onClick: (P) => q(f.code, C.value[f.code].read?.after),
                      severity: "secondary",
                      outlined: "",
                      size: "small"
                    }, {
                      default: $(() => [...R[1] || (R[1] = [
                        ee("Retry", -1)
                      ])]),
                      _: 1
                    }, 8, ["onClick"])) : u("", !0)
                  ]),
                  _: 2
                }, 1032, ["error"]))), 128)) : u("", !0),
                (K.value[f.code] ?? []).length ? (e(), s("div", dn, [
                  t("table", rn, [
                    t("thead", null, [
                      t("tr", null, [
                        R[2] || (R[2] = t("th", null, "Term", -1)),
                        f.hierarchical ? (e(), s("th", un, "Parent")) : u("", !0),
                        l.schema.access.admin ? (e(), s("th", cn)) : u("", !0)
                      ])
                    ]),
                    t("tbody", null, [
                      (e(!0), s(Q, null, se(K.value[f.code], (h) => (e(), s("tr", {
                        key: h.code,
                        class: je({ muted: h.retired })
                      }, [
                        t("td", null, [
                          ee(g(a(He)(h)) + " ", 1),
                          h.retired ? (e(), A(a(we), {
                            key: 0,
                            severity: "secondary",
                            value: "Retired"
                          })) : u("", !0)
                        ]),
                        f.hierarchical ? (e(), s("td", mn, g(h.parent ? ne(f.code, h.parent) : "—"), 1)) : u("", !0),
                        l.schema.access.admin ? (e(), s("td", pn, [
                          k(a(Z), {
                            type: "button",
                            disabled: !m.value || V(f.code),
                            onClick: (E) => de(f, h, !h.retired),
                            text: "",
                            severity: "secondary",
                            size: "small"
                          }, {
                            default: $(() => [
                              ee(g(h.retired ? "Restore" : "Retire"), 1)
                            ]),
                            _: 2
                          }, 1032, ["disabled", "onClick"])
                        ])) : u("", !0)
                      ], 2))), 128))
                    ])
                  ]),
                  t("ul", vn, [
                    (e(!0), s(Q, null, se(K.value[f.code], (h) => (e(), s("li", {
                      key: h.code,
                      class: je(["pim-stacked-row", { muted: h.retired }])
                    }, [
                      t("div", null, [
                        ee(g(a(He)(h)) + " ", 1),
                        h.retired ? (e(), A(a(we), {
                          key: 0,
                          severity: "secondary",
                          value: "Retired"
                        })) : u("", !0)
                      ]),
                      f.hierarchical && h.parent ? (e(), s("div", fn, "Parent: " + g(ne(f.code, h.parent)), 1)) : u("", !0),
                      l.schema.access.admin ? (e(), A(a(Z), {
                        key: 1,
                        type: "button",
                        disabled: !m.value || V(f.code),
                        onClick: (E) => de(f, h, !h.retired),
                        text: "",
                        severity: "secondary",
                        size: "small"
                      }, {
                        default: $(() => [
                          ee(g(h.retired ? "Restore" : "Retire"), 1)
                        ]),
                        _: 2
                      }, 1032, ["disabled", "onClick"])) : u("", !0)
                    ], 2))), 128))
                  ])
                ])) : K.value[f.code] && !V(f.code) && !C.value[f.code] ? (e(), s("p", bn, "No terms yet.")) : u("", !0),
                t("div", gn, [
                  k(a(Z), {
                    type: "button",
                    disabled: V(f.code) || !_.value[f.code],
                    onClick: (h) => q(f.code),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: $(() => [
                      k(a(oe), {
                        icon: "tabler:chevrons-left",
                        "aria-hidden": "true"
                      }),
                      R[3] || (R[3] = ee(" First terms", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled", "onClick"]),
                  k(a(Z), {
                    type: "button",
                    disabled: V(f.code) || !L.value[f.code],
                    onClick: (h) => q(f.code, L.value[f.code]),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: $(() => [
                      k(a(oe), {
                        icon: "tabler:chevron-right",
                        "aria-hidden": "true"
                      }),
                      R[4] || (R[4] = ee(" Next terms", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled", "onClick"])
                ]),
                l.schema.access.admin ? (e(), s("div", yn, [
                  k(a(at), {
                    modelValue: D(f.code).label,
                    "onUpdate:modelValue": (h) => D(f.code).label = h,
                    disabled: !m.value || V(f.code),
                    "aria-label": "Term name in English",
                    type: "text",
                    placeholder: "Term name"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                  k(a(at), {
                    modelValue: D(f.code).code,
                    "onUpdate:modelValue": (h) => D(f.code).code = h,
                    disabled: !m.value || V(f.code),
                    type: "text",
                    "aria-label": "Short term name",
                    placeholder: "Short name for imports",
                    class: "narrow"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                  f.hierarchical ? (e(), A(a(Ve), {
                    key: 0,
                    modelValue: D(f.code).parent,
                    "onUpdate:modelValue": (h) => D(f.code).parent = h,
                    disabled: !m.value || V(f.code),
                    class: "narrow",
                    "aria-label": "Parent term",
                    placeholder: "No parent",
                    options: $e(f.code),
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "options"])) : u("", !0),
                  k(a(Z), {
                    type: "button",
                    disabled: !m.value || V(f.code) || !d.test(D(f.code).code),
                    onClick: (h) => ke(f),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: $(() => [
                      k(a(oe), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      R[5] || (R[5] = ee(" Add term", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled", "onClick"])
                ])) : u("", !0),
                k(Be, {
                  class: "pim-ia-disclosure",
                  label: "Integration keys"
                }, {
                  default: $(() => [
                    (K.value[f.code] ?? []).length ? (e(), s("dl", hn, [
                      (e(!0), s(Q, null, se(K.value[f.code], (h) => (e(), s(Q, {
                        key: h.code
                      }, [
                        t("dt", null, g(a(He)(h)), 1),
                        t("dd", null, [
                          t("code", null, g(h.code), 1)
                        ])
                      ], 64))), 128))
                    ])) : u("", !0)
                  ]),
                  _: 2
                }, 1024)
              ])) : u("", !0)
            ])
          ]),
          _: 2
        }, 1032, ["route-id", "title"]))), 128))
      ]),
      _: 2
    }, [
      v.value ? {
        name: "add",
        fn: $(() => [
          k(Le, {
            label: "Vocabulary name",
            "from-name": "",
            action: "Add vocabulary",
            existing: r.value.map((f) => f.code),
            onAdd: y
          }, {
            default: $(() => [...R[6] || (R[6] = [
              t("span", { class: "muted small" }, "Select fields pick their values from a vocabulary's terms.", -1)
            ])]),
            _: 1
          }, 8, ["existing"])
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["count"]));
  }
}), _n = { class: "pim-stack" }, wn = { class: "muted small" }, $n = { class: "muted small" }, Cn = { class: "pim-aspect" }, xn = { class: "pim-ia-action pim-family-fields" }, Vn = { class: "pim-f" }, Sn = { class: "pim-f-label" }, jn = ["id"], On = ["id"], Un = { class: "pim-aspect" }, An = { class: "pim-stack tight" }, Rn = { class: "pim-level-head" }, Pn = { class: "pim-fields" }, Tn = { class: "pim-f pim-w-half" }, In = { class: "pim-f-label" }, qn = ["id"], Dn = { class: "pim-f pim-w-half" }, Nn = { class: "pim-f-label" }, Fn = ["id"], zn = { class: "pim-aspect" }, Bn = { class: "pim-stack tight" }, Mn = { class: "pim-level-head" }, Ln = { class: "muted small" }, En = { class: "pim-fields" }, Wn = { class: "pim-f-label" }, Hn = ["id"], Jn = { class: "pim-f pim-w-half" }, Kn = { class: "pim-f-label" }, Gn = ["id"], Yn = { class: "pim-f pim-w-half" }, Zn = { class: "pim-f-label" }, Qn = ["id"], Xn = {
  key: 0,
  class: "pim-aspect pim-family-remove"
}, eo = /* @__PURE__ */ pe({
  __name: "BuilderFamilies",
  props: {
    draft: {},
    schema: {},
    options: {}
  },
  emits: ["remove", "fields", "variant-field"],
  setup(l, { emit: p }) {
    const i = l, n = p, d = Oe();
    function v(R, f) {
      return d + "-" + R.code + "-" + f;
    }
    const m = z(() => Ee(i.schema)), r = z(() => (i.draft.families ?? []).filter((R) => R.code !== "generic")), y = z(() => {
      const R = new Set(i.draft.plugins?.map((f) => f.use));
      return Object.entries(i.schema.attributes).filter(([, f]) => f.plugin && R.has(f.plugin));
    }), I = z(() => {
      const R = (i.draft.aspects ?? []).map((h) => h.namespace), f = [...new Set(y.value.map(([h]) => h.split(".")[0]))];
      return [...R, ...f.filter((h) => !R.includes(h))].map((h) => ({ value: h, label: J(h) }));
    });
    function M(R) {
      const f = I.value, h = (R.aspects ?? []).filter((E) => !f.some((P) => P.value === E));
      return [...f, ...h.map((E) => ({ value: E, label: J(E) }))];
    }
    const Y = z(() => new Map(i.options.types.map((R) => [R.id, R.form])));
    function K(R, f = []) {
      const h = /* @__PURE__ */ new Map();
      return [.../* @__PURE__ */ new Set([...R, ...f])].map((P) => {
        const [o, j] = P.split(".", 2), T = J(j ?? o);
        return h.set(T, (h.get(T) ?? 0) + 1), { value: P, label: T, group: j ? J(o) : void 0 };
      }).map(({ value: P, label: o, group: j }) => ({
        value: P,
        label: o,
        detail: h.get(o) > 1 ? j : void 0
      }));
    }
    const L = z(() => {
      const R = /* @__PURE__ */ new Map();
      function f(h, E, P = [], o = "one") {
        const j = !!E && E !== "text" && E !== "record" && P.length === 0 && o === "one";
        R.set(h, j);
      }
      for (const h of i.draft.aspects ?? [])
        for (const E of h.attributes ?? []) {
          const P = h.namespace + "." + E.code;
          f(P, Y.value.get(E.type), E.scope, E.cardinality);
        }
      for (const [h, E] of y.value) f(h, E.form, E.scope, E.cardinality);
      return R;
    });
    function _(R) {
      return [...L.value.keys()].filter((f) => R.aspects?.includes(f.split(".")[0]));
    }
    function x(R, f, h) {
      const E = f[h] ?? [], P = new Set(D(R).flatMap((j) => [...j.axes ?? [], ...j.own ?? []])), o = _(R).filter((j) => E.includes(j) || !P.has(j) && (h === "own" || L.value.get(j)));
      return K(o, E);
    }
    const c = z(() => i.draft.channels ?? []);
    function C(R, f) {
      return c.value.filter((h) => (!h.families?.length || h.families.includes(R.code)) && (!f || h.requirements?.includes(f))).map((h) => J(h.id));
    }
    const O = z(() => i.draft.dimensions ?? []), V = H({});
    function q(R) {
      (i.draft.families ??= []).push({ code: R, aspects: [] }), V.value[R] = !0;
    }
    function X(R) {
      i.draft.families.splice(i.draft.families.indexOf(R), 1), i.schema.declaration.families?.some((f) => f.code === R.code) && n("remove", "families", R.code);
    }
    function D(R) {
      return R.variation ?? [];
    }
    function ne(R) {
      return D(R).map((f) => ({
        level: f,
        axes: x(R, f, "axes"),
        own: x(R, f, "own")
      }));
    }
    function $e(R) {
      (R.variation ??= []).push({ axes: [] });
    }
    function be(R) {
      return R.requirements ?? [];
    }
    function ke(R, f) {
      (R.requirements ??= []).push({ id: f, require: [] });
    }
    function de(R, f) {
      return R.context?.[f] ?? "";
    }
    function G(R, f, h) {
      const E = { ...R.context ?? {} };
      h ? E[f] = h : delete E[f], Object.keys(E).length ? R.context = E : delete R.context;
    }
    return (R, f) => (e(), s("div", _n, [
      k(st, {
        count: r.value.length,
        columns: ["details"]
      }, xe({
        default: $(() => [
          (e(!0), s(Q, null, se(r.value, (h) => (e(), A(it, {
            "route-section": "families",
            "route-id": h.code,
            key: h.code,
            open: V.value[h.code],
            "onUpdate:open": (E) => V.value[h.code] = E,
            title: a(J)(h.code)
          }, {
            details: $(() => [
              t("span", wn, g(_(h).length) + " fields", 1),
              D(h).length ? (e(), A(a(we), {
                key: 0,
                severity: "secondary",
                value: D(h).length + (D(h).length === 1 ? " variant level" : " variant levels")
              }, null, 8, ["value"])) : u("", !0),
              t("span", $n, g(C(h).join(", ") || "No release channels"), 1)
            ]),
            default: $(() => [
              t("div", Cn, [
                t("div", xn, [
                  t("div", Vn, [
                    t("div", Sn, [
                      t("label", {
                        id: v(h, "groups")
                      }, "Field groups", 8, jn)
                    ]),
                    t("p", {
                      id: v(h, "groups-help"),
                      class: "muted small pim-axis-help"
                    }, "Choose the groups that appear on this family’s product forms.", 8, On),
                    k(a(cl), {
                      disabled: !m.value,
                      "aria-labelledby": v(h, "groups"),
                      "aria-describedby": v(h, "groups-help"),
                      "model-value": h.aspects ?? [],
                      options: M(h),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "Choose field groups",
                      display: "chip",
                      "append-to": "self",
                      "onUpdate:modelValue": (E) => a(Je)(h, "aspects", E)
                    }, null, 8, ["disabled", "aria-labelledby", "aria-describedby", "model-value", "options", "onUpdate:modelValue"])
                  ]),
                  h.aspects?.length ? (e(), A(a(Z), {
                    key: 0,
                    type: "button",
                    label: "View family fields",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: (E) => n("fields", h.code)
                  }, null, 8, ["onClick"])) : u("", !0)
                ])
              ]),
              t("div", Un, [
                f[4] || (f[4] = t("header", { class: "pim-aspect-head" }, [
                  t("h3", null, "Variants")
                ], -1)),
                f[5] || (f[5] = t("p", { class: "muted small pim-axis-help" }, "Choose what makes one variant different from another. Each field can be used once.", -1)),
                t("div", An, [
                  (e(!0), s(Q, null, se(ne(h), ({ level: E, axes: P, own: o }, j) => (e(), s("div", {
                    key: j,
                    class: "pim-level"
                  }, [
                    t("div", Rn, [
                      t("strong", null, "Level " + g(j + 1), 1),
                      m.value ? (e(), A(a(Z), {
                        key: 0,
                        type: "button",
                        "aria-label": "Remove level",
                        onClick: (T) => D(h).splice(j, 1),
                        text: "",
                        severity: "secondary",
                        size: "small"
                      }, {
                        default: $(() => [
                          k(a(oe), { icon: "tabler:x" })
                        ]),
                        _: 1
                      }, 8, ["onClick"])) : u("", !0)
                    ]),
                    t("div", Pn, [
                      t("div", Tn, [
                        t("div", In, [
                          t("label", {
                            id: v(h, j + "-axes")
                          }, "Distinguish variants by", 8, qn)
                        ]),
                        f[1] || (f[1] = t("p", { class: "muted small pim-axis-help" }, "Use a field with a single value and no dimensions, such as Integer. Text and record fields are excluded.", -1)),
                        m.value && !P.length ? (e(), s(Q, { key: 0 }, [
                          f[0] || (f[0] = t("p", { class: "muted small pim-axis-help" }, "No eligible field is available in this family. Choose its field group above, or create the field first and choose its group when you return.", -1)),
                          k(a(Z), {
                            type: "button",
                            label: "Create a field in Fields",
                            severity: "secondary",
                            outlined: "",
                            size: "small",
                            class: "pim-form-action",
                            onClick: (T) => n("variant-field", h.code)
                          }, null, 8, ["onClick"])
                        ], 64)) : (e(), A(Pe, {
                          key: 1,
                          disabled: !m.value,
                          dropdown: "",
                          labelledby: v(h, j + "-axes"),
                          "model-value": E.axes ?? [],
                          options: P,
                          placeholder: "Choose a field",
                          "onUpdate:modelValue": (T) => E.axes = T
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"]))
                      ]),
                      t("div", Dn, [
                        t("div", Nn, [
                          t("label", {
                            id: v(h, j + "-owned")
                          }, "Other fields edited here", 8, Fn)
                        ]),
                        f[2] || (f[2] = t("p", { class: "muted small pim-axis-help" }, "Other fields you edit at this level.", -1)),
                        k(Pe, {
                          disabled: !m.value,
                          dropdown: "",
                          labelledby: v(h, j + "-owned"),
                          "model-value": E.own ?? [],
                          options: o,
                          placeholder: "Add a field",
                          "onUpdate:modelValue": (T) => T.length ? E.own = T : delete E.own
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                      ])
                    ])
                  ]))), 128)),
                  m.value ? (e(), A(a(Z), {
                    key: 0,
                    type: "button",
                    class: "pim-add-level",
                    onClick: (E) => $e(h),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: $(() => [
                      k(a(oe), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      f[3] || (f[3] = ee(" Add level", -1))
                    ]),
                    _: 1
                  }, 8, ["onClick"])) : u("", !0)
                ])
              ]),
              t("div", zn, [
                f[8] || (f[8] = t("header", { class: "pim-family-requirements-head" }, [
                  t("h3", null, "Release requirements"),
                  t("p", { class: "muted small" }, "Choose what products need before they can be released to a channel.")
                ], -1)),
                t("div", Bn, [
                  (e(!0), s(Q, null, se(be(h), (E, P) => (e(), s("div", {
                    key: E.id,
                    class: "pim-level"
                  }, [
                    t("div", Mn, [
                      t("div", null, [
                        t("strong", null, g(a(J)(E.id)), 1),
                        t("p", Ln, g(C(h, E.id).join(", ") || "Unused by channels"), 1)
                      ]),
                      m.value ? (e(), A(a(Z), {
                        key: 0,
                        type: "button",
                        "aria-label": "Remove requirement",
                        onClick: (o) => be(h).splice(P, 1),
                        text: "",
                        severity: "secondary",
                        size: "small"
                      }, {
                        default: $(() => [
                          k(a(oe), { icon: "tabler:x" })
                        ]),
                        _: 1
                      }, 8, ["onClick"])) : u("", !0)
                    ]),
                    t("div", En, [
                      (e(!0), s(Q, null, se(O.value, (o) => (e(), s("div", {
                        key: o.name,
                        class: "pim-f pim-w-third"
                      }, [
                        t("div", Wn, [
                          t("label", {
                            id: v(h, E.id + "-context-" + o.name)
                          }, g(a(J)(o.name)), 9, Hn)
                        ]),
                        k(a(Ve), {
                          disabled: !m.value,
                          "aria-labelledby": v(h, E.id + "-context-" + o.name),
                          "model-value": de(E, o.name),
                          "onUpdate:modelValue": (j) => G(E, o.name, j),
                          options: [{ value: "", label: "not stated" }, { value: "all", label: "all members" }, ...o.members.map((j) => ({ value: j, label: String(j) }))],
                          "option-label": "label",
                          "option-value": "value",
                          appendTo: "self"
                        }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue", "options"])
                      ]))), 128)),
                      t("div", Jn, [
                        t("div", Kn, [
                          t("label", {
                            id: v(h, E.id + "-required")
                          }, "Required", 8, Gn)
                        ]),
                        f[6] || (f[6] = t("p", { class: "muted small pim-axis-help" }, "These fields must have a value.", -1)),
                        k(Pe, {
                          disabled: !m.value,
                          dropdown: "",
                          labelledby: v(h, E.id + "-required"),
                          "model-value": E.require ?? [],
                          placeholder: "Add a required field",
                          options: K(_(h), E.require),
                          "onUpdate:modelValue": (o) => a(Je)(E, "require", o)
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                      ]),
                      t("div", Yn, [
                        t("div", Zn, [
                          t("label", {
                            id: v(h, E.id + "-authored")
                          }, "Entered for this context", 8, Qn)
                        ]),
                        f[7] || (f[7] = t("p", { class: "muted small pim-axis-help" }, "These fields need a value set directly for the selected context.", -1)),
                        k(Pe, {
                          disabled: !m.value,
                          dropdown: "",
                          labelledby: v(h, E.id + "-authored"),
                          "model-value": E.authored ?? [],
                          placeholder: "Add a field to author",
                          options: K(_(h), E.authored),
                          "onUpdate:modelValue": (o) => a(Je)(E, "authored", o)
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                      ])
                    ])
                  ]))), 128)),
                  m.value ? (e(), A(Le, {
                    key: 0,
                    label: "Requirement name",
                    action: "Add requirement",
                    "from-name": "",
                    existing: be(h).map((E) => E.id),
                    onAdd: (E) => ke(h, E)
                  }, null, 8, ["existing", "onAdd"])) : u("", !0)
                ])
              ]),
              m.value ? (e(), s("div", Xn, [
                k(a(Z), {
                  type: "button",
                  label: "Remove family",
                  severity: "danger",
                  text: "",
                  size: "small",
                  onClick: (E) => X(h)
                }, null, 8, ["onClick"])
              ])) : u("", !0)
            ]),
            _: 2
          }, 1032, ["route-id", "open", "onUpdate:open", "title"]))), 128))
        ]),
        _: 2
      }, [
        m.value ? {
          name: "head",
          fn: $(() => [
            k(Le, {
              label: "Family name",
              action: "Add family",
              "from-name": "",
              existing: r.value.map((h) => h.code),
              onAdd: q
            }, null, 8, ["existing"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])
    ]));
  }
}), to = { class: "pim-principal-list" }, lo = {
  key: 1,
  class: "row wrap"
}, ao = {
  key: 1,
  class: "small muted"
}, so = { class: "pim-f" }, io = ["for"], no = ["id"], oo = /* @__PURE__ */ pe({
  __name: "PrincipalList",
  props: {
    modelValue: {},
    catalogId: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(l, { emit: p }) {
    const i = l, n = p, d = H(!1), v = H(""), m = Oe(), r = Oe(), y = H({}), I = H();
    let M = 0;
    fe(() => i.modelValue, async (x) => {
      const c = ++M;
      try {
        const C = await pl(i.catalogId ?? "", x);
        c === M && (y.value = C, I.value = void 0);
      } catch (C) {
        c === M && (y.value = {}, I.value = ze(C, "Could not load the names of these people."));
      }
    }, { immediate: !0, deep: !0 }), Ge(() => {
      M++;
    });
    function Y(x) {
      return y.value[x] ?? me(x, "Person");
    }
    El(async () => {
      try {
        await Xl("wc-principal-picker"), d.value = !0;
      } catch {
        d.value = !1;
      }
    });
    function K(x) {
      i.disabled || !x.trim() || i.modelValue.includes(x.trim()) || (n("update:modelValue", [...i.modelValue, x.trim()]), v.value = "");
    }
    function L(x) {
      const c = x.detail;
      if (!c || typeof c != "object") return;
      const C = c, O = C.principal_id ?? C.id;
      typeof O == "string" && K(O);
    }
    function _(x) {
      i.disabled || n("update:modelValue", i.modelValue.filter((c) => c !== x));
    }
    return (x, c) => (e(), s("div", to, [
      I.value ? (e(), A(mt, {
        key: 0,
        error: I.value
      }, null, 8, ["error"])) : u("", !0),
      l.modelValue.length ? (e(), s("div", lo, [
        (e(!0), s(Q, null, se(l.modelValue, (C) => (e(), A(a(we), {
          key: C,
          severity: "secondary"
        }, {
          default: $(() => [
            t("span", null, g(Y(C)), 1),
            l.disabled ? u("", !0) : (e(), A(a(Z), {
              key: 0,
              text: "",
              size: "small",
              "aria-label": "Remove " + Y(C),
              onClick: (O) => _(C)
            }, {
              default: $(() => [
                k(a(oe), { icon: "tabler:x" })
              ]),
              _: 1
            }, 8, ["aria-label", "onClick"]))
          ]),
          _: 2
        }, 1024))), 128))
      ])) : u("", !0),
      l.disabled ? u("", !0) : (e(), s(Q, { key: 2 }, [
        d.value ? (e(), s("wc-principal-picker", {
          key: 0,
          config: "{}",
          kinds: "user",
          placeholder: "Add a person…",
          onConfigChanged: Me(L, ["stop"])
        }, null, 32)) : (e(), s("span", ao, "The person picker is unavailable.")),
        t("div", so, [
          t("label", {
            for: a(m),
            class: "small muted"
          }, "Service account ID", 8, io),
          k(a(at), {
            modelValue: v.value,
            "onUpdate:modelValue": c[0] || (c[0] = (C) => v.value = C),
            id: a(m),
            "aria-describedby": a(r),
            disabled: l.disabled,
            onKeydown: c[1] || (c[1] = dt(Me((C) => K(v.value), ["prevent"]), ["enter"]))
          }, null, 8, ["modelValue", "id", "aria-describedby", "disabled"]),
          t("p", {
            id: a(r),
            class: "small muted pim-axis-help"
          }, "Ask whoever manages the service account for its principal ID.", 8, no)
        ]),
        k(a(Z), {
          type: "button",
          severity: "secondary",
          outlined: "",
          size: "small",
          class: "pim-form-action",
          disabled: l.disabled || !v.value.trim(),
          onClick: c[2] || (c[2] = (C) => K(v.value))
        }, {
          default: $(() => [
            k(a(oe), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            c[3] || (c[3] = ee(" Add service account", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64))
    ]));
  }
}), ro = { class: "pim-stack" }, uo = { class: "muted small" }, co = { class: "muted small" }, mo = { class: "pim-fields" }, po = { class: "pim-f pim-w-half" }, vo = { class: "pim-f-label" }, fo = ["id"], bo = { class: "muted small pim-axis-help" }, go = { class: "pim-f pim-w-half" }, yo = { class: "pim-f-label" }, ho = ["id"], ko = { class: "muted small" }, _o = { class: "muted small" }, wo = { class: "pim-fields" }, $o = ["aria-labelledby", "aria-describedby"], Co = { class: "pim-f-label" }, xo = ["id"], Vo = ["id"], So = { key: 1 }, jo = { class: "pim-f pim-w-half" }, Oo = { class: "pim-f-label" }, Uo = ["id"], Ao = { class: "pim-f pim-w-full" }, Ro = { class: "mono" }, Po = { class: "pim-f pim-w-half" }, To = { class: "pim-f-label" }, Io = ["id"], qo = { class: "pim-f pim-w-half" }, Do = { class: "pim-f-label" }, No = ["for"], Fo = { class: "row" }, zo = /* @__PURE__ */ pe({
  __name: "BuilderChannels",
  props: {
    catalogId: {},
    draft: {},
    schema: {},
    view: {}
  },
  emits: ["remove", "requirements"],
  setup(l, { emit: p }) {
    const i = l, n = p, d = Oe();
    function v(q, X) {
      return d + "-" + q + "-" + X;
    }
    const m = z(() => Ee(i.schema)), r = z(() => i.draft.channels ?? []), y = z(() => i.draft.sources ?? []), I = z(() => {
      const q = /* @__PURE__ */ new Map();
      for (const X of i.draft.families ?? [])
        for (const { id: D } of X.requirements ?? []) {
          const ne = q.get(D) ?? [];
          ne.push(J(X.code)), q.set(D, ne);
        }
      return new Map([...q].map(([X, D]) => [X, J(X) + " · " + D.join(", ")]));
    }), M = z(() => [...I.value].map(([q, X]) => ({ value: q, label: X }))), Y = z(() => (i.draft.families ?? []).filter((q) => q.code !== "generic").map((q) => ({ value: q.code, label: J(q.code) }))), K = z(() => (i.draft.aspects ?? []).map((q) => ({ value: q.namespace, label: J(q.namespace) }))), L = H({}), _ = H({});
    function x(q) {
      const X = q.principals?.length ?? 0;
      return X ? X + (X === 1 ? " allowed account" : " allowed accounts") : "Any catalog writer";
    }
    function c(q) {
      (i.draft.channels ??= []).push({ id: q, requirements: [] }), L.value[q] = !0;
    }
    function C(q) {
      r.value.splice(r.value.indexOf(q), 1), i.schema.declaration.channels?.some((X) => X.id === q.id) && n("remove", "channels", q.id);
    }
    function O(q) {
      (i.draft.sources ??= []).push({ id: q, ordering: "none", writes: [] }), _.value[q] = !0;
    }
    function V(q) {
      y.value.splice(y.value.indexOf(q), 1), i.schema.declaration.sources?.some((X) => X.id === q.id) && n("remove", "sources", q.id);
    }
    return (q, X) => (e(), s("div", ro, [
      l.view !== "sources" ? (e(), A(st, {
        key: 0,
        count: r.value.length,
        columns: ["details"]
      }, xe({
        default: $(() => [
          (e(!0), s(Q, null, se(r.value, (D) => (e(), A(it, {
            key: D.id,
            open: L.value[D.id],
            "onUpdate:open": (ne) => L.value[D.id] = ne,
            "route-section": "channels",
            "route-id": D.id,
            title: a(J)(D.id)
          }, xe({
            details: $(() => [
              t("span", uo, g(D.families?.length ? D.families.map(a(J)).join(", ") : "All families"), 1),
              t("span", co, g(D.requirements?.length ? D.requirements.map((ne) => I.value.get(ne) ?? a(J)(ne)).join(", ") : "No release requirements"), 1)
            ]),
            default: $(() => [
              t("div", mo, [
                t("div", po, [
                  t("div", vo, [
                    t("label", {
                      id: v(D.id, "requirements")
                    }, "Release requirements", 8, fo)
                  ]),
                  t("p", bo, g(M.value.length ? "Choose what products must meet before release to this channel." : "No family has defined a release requirement yet."), 1),
                  M.value.length || D.requirements?.length ? (e(), A(Pe, {
                    key: 0,
                    disabled: !m.value,
                    labelledby: v(D.id, "requirements"),
                    "model-value": D.requirements ?? [],
                    options: M.value,
                    "onUpdate:modelValue": (ne) => a(Je)(D, "requirements", ne)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])) : u("", !0),
                  m.value ? (e(), A(a(Z), {
                    key: 1,
                    type: "button",
                    label: "Create a requirement in Families",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    class: "pim-form-action",
                    onClick: (ne) => n("requirements", D.id)
                  }, null, 8, ["onClick"])) : u("", !0)
                ]),
                t("div", go, [
                  t("div", yo, [
                    t("label", {
                      id: v(D.id, "families")
                    }, "Families", 8, ho)
                  ]),
                  X[0] || (X[0] = t("p", { class: "muted small pim-axis-help" }, "Applies to every family unless you choose specific families.", -1)),
                  k(Pe, {
                    disabled: !m.value,
                    labelledby: v(D.id, "families"),
                    "model-value": D.families ?? [],
                    options: Y.value,
                    "onUpdate:modelValue": (ne) => a(Je)(D, "families", ne)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ])
              ])
            ]),
            _: 2
          }, [
            m.value ? {
              name: "actions",
              fn: $(() => [
                k(a(Z), {
                  type: "button",
                  onClick: (ne) => C(D),
                  "aria-label": "Remove " + a(J)(D.id),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: $(() => [
                    k(a(oe), { icon: "tabler:trash" })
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
        m.value ? {
          name: "head",
          fn: $(() => [
            k(Le, {
              label: "Channel name",
              action: "Add channel",
              "from-name": "",
              existing: r.value.map((D) => D.id),
              onAdd: c
            }, null, 8, ["existing"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])) : u("", !0),
      l.view !== "channels" ? (e(), A(st, {
        key: 1,
        count: y.value.length,
        columns: ["details"]
      }, xe({
        default: $(() => [
          (e(!0), s(Q, null, se(y.value, (D) => (e(), A(it, {
            key: D.id,
            open: _.value[D.id],
            "onUpdate:open": (ne) => _.value[D.id] = ne,
            "route-section": "sources",
            "route-id": D.id,
            title: a(J)(D.id)
          }, xe({
            details: $(() => [
              t("span", ko, g(x(D)), 1),
              t("span", _o, g(D.writes?.length ? D.writes.map(a(J)).join(", ") : "No writable field groups"), 1)
            ]),
            default: $(() => [
              t("div", wo, [
                t("div", {
                  class: "pim-f pim-w-half",
                  role: "group",
                  "aria-labelledby": v(D.id, "people"),
                  "aria-describedby": v(D.id, "people-help")
                }, [
                  t("div", Co, [
                    t("label", {
                      id: v(D.id, "people")
                    }, "People and service accounts", 8, xo)
                  ]),
                  t("p", {
                    id: v(D.id, "people-help"),
                    class: "muted small pim-axis-help"
                  }, "If you leave this empty, anyone who can write to the catalog can use this source.", 8, Vo),
                  l.schema.access.admin ? (e(), A(oo, {
                    key: 0,
                    disabled: !m.value,
                    "catalog-id": l.catalogId,
                    "model-value": D.principals ?? [],
                    "onUpdate:modelValue": (ne) => a(Je)(D, "principals", ne)
                  }, null, 8, ["disabled", "catalog-id", "model-value", "onUpdate:modelValue"])) : (e(), s("span", So, g(x(D)), 1))
                ], 8, $o),
                t("div", jo, [
                  t("div", Oo, [
                    t("label", {
                      id: v(D.id, "writes")
                    }, "Field groups it can update", 8, Uo)
                  ]),
                  X[1] || (X[1] = t("p", { class: "muted small pim-axis-help" }, "If you leave this empty, this source cannot update any field values.", -1)),
                  k(Pe, {
                    disabled: !m.value,
                    labelledby: v(D.id, "writes"),
                    "model-value": D.writes ?? [],
                    options: K.value,
                    "onUpdate:modelValue": (ne) => a(Je)(D, "writes", ne)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                t("div", Ao, [
                  X[2] || (X[2] = t("div", { class: "pim-f-label" }, [
                    t("strong", null, "Source identifier")
                  ], -1)),
                  X[3] || (X[3] = t("p", { class: "muted small pim-axis-help" }, [
                    ee("Send this exact identifier in the "),
                    t("code", null, "source"),
                    ee(" field of the update request.")
                  ], -1)),
                  t("div", null, [
                    t("code", Ro, g(D.id), 1)
                  ])
                ]),
                t("div", Po, [
                  t("div", To, [
                    t("label", {
                      id: v(D.id, "ordering")
                    }, "Handle incoming updates", 8, Io)
                  ]),
                  X[4] || (X[4] = t("p", { class: "muted small pim-axis-help" }, "Use the sender’s sequence numbers to prevent late deliveries from overwriting newer values.", -1)),
                  k(a(Ve), {
                    disabled: !m.value,
                    "aria-labelledby": v(D.id, "ordering"),
                    "model-value": D.ordering ?? "none",
                    "onUpdate:modelValue": (ne) => D.ordering = ne,
                    options: [{ value: "none", label: "Use arrival order" }, { value: "sequence", label: "Use the source’s sequence" }],
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue"])
                ]),
                t("div", qo, [
                  t("div", Do, [
                    t("label", {
                      for: v(D.id, "audit")
                    }, "Track value changes", 8, No)
                  ]),
                  t("div", Fo, [
                    k(a(rt), {
                      disabled: !m.value,
                      "input-id": v(D.id, "audit"),
                      "model-value": D.audit !== !1,
                      "onUpdate:modelValue": (ne) => ne ? delete D.audit : D.audit = !1
                    }, null, 8, ["disabled", "input-id", "model-value", "onUpdate:modelValue"]),
                    t("span", null, g(D.audit === !1 ? "Off for this source" : "Follow catalog audit settings"), 1)
                  ])
                ])
              ])
            ]),
            _: 2
          }, [
            m.value ? {
              name: "actions",
              fn: $(() => [
                k(a(Z), {
                  type: "button",
                  onClick: (ne) => V(D),
                  "aria-label": "Remove " + a(J)(D.id),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: $(() => [
                    k(a(oe), { icon: "tabler:trash" })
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
        m.value ? {
          name: "head",
          fn: $(() => [
            k(Le, {
              label: "Source name",
              action: "Add source",
              "from-name": "",
              existing: y.value.map((D) => D.id),
              onAdd: O
            }, null, 8, ["existing"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])) : u("", !0)
    ]));
  }
}), Bo = ["aria-labelledby"], Mo = {
  key: 0,
  class: "kx-settings-group-head"
}, Lo = ["id"], Eo = {
  key: 0,
  class: "kx-settings-group-count"
}, Wo = { class: "kx-settings-group-list" }, al = /* @__PURE__ */ pe({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(l) {
    const p = Oe();
    return (i, n) => (e(), s("section", {
      class: "kx-settings-group",
      "aria-labelledby": l.title ? a(p) : void 0
    }, [
      l.title ? (e(), s("div", Mo, [
        t("h2", {
          id: a(p),
          class: "kx-settings-group-title"
        }, g(l.title), 9, Lo),
        l.count !== void 0 ? (e(), s("span", Eo, g(l.count), 1)) : u("", !0)
      ])) : u("", !0),
      t("div", Wo, [
        he(i.$slots, "default")
      ])
    ], 8, Bo));
  }
}), Ho = { class: "kx-settings-item-head" }, Jo = { class: "kx-settings-item-main" }, Ko = { class: "kx-settings-item-line" }, Go = { class: "kx-settings-item-title" }, Yo = {
  key: 0,
  class: "kx-settings-item-desc"
}, Zo = {
  key: 1,
  class: "kx-settings-item-meta"
}, Qo = { class: "kx-settings-item-actions" }, Xo = ["aria-expanded", "aria-controls", "aria-label"], ed = ["id", "inert"], td = { class: "kx-settings-item-clip" }, ld = { class: "kx-settings-item-body" }, sl = /* @__PURE__ */ pe({
  __name: "SettingsItem",
  props: /* @__PURE__ */ kt({
    title: {},
    description: {},
    expandLabel: {},
    keepMounted: { type: Boolean }
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(l) {
    const p = l, i = It(l, "open"), n = Wl(), d = Oe(), v = H(i.value);
    return fe(i, (m) => {
      m && (v.value = !0);
    }), (m, r) => (e(), s("article", {
      class: je(["kx-settings-item", { "kx-settings-item-open": i.value && a(n).default }])
    }, [
      t("div", Ho, [
        t("div", Jo, [
          t("div", Ko, [
            t("h3", Go, g(l.title), 1),
            he(m.$slots, "status")
          ]),
          l.description ? (e(), s("p", Yo, g(l.description), 1)) : u("", !0),
          a(n).meta ? (e(), s("p", Zo, [
            he(m.$slots, "meta")
          ])) : u("", !0)
        ]),
        t("div", Qo, [
          a(n).default ? (e(), s("button", {
            key: 0,
            type: "button",
            class: "kx-settings-item-expand",
            "aria-expanded": i.value,
            "aria-controls": a(d),
            "aria-label": (l.expandLabel || "Details") + " " + l.title,
            onClick: r[0] || (r[0] = (y) => i.value = !i.value)
          }, [
            t("span", null, g(l.expandLabel || "Details"), 1),
            k(a(oe), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            })
          ], 8, Xo)) : u("", !0),
          he(m.$slots, "actions")
        ])
      ]),
      a(n).default ? (e(), A(dl, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: $(() => [
          v.value || p.keepMounted ? qt((e(), s("div", {
            key: 0,
            id: a(d),
            inert: !i.value,
            class: "kx-settings-item-panel"
          }, [
            t("div", td, [
              t("div", ld, [
                he(m.$slots, "default")
              ])
            ])
          ], 8, ed)), [
            [Dt, i.value]
          ]) : u("", !0)
        ]),
        _: 3
      })) : u("", !0)
    ], 2));
  }
});
function ad(l, p, i) {
  const n = /* @__PURE__ */ new Map();
  for (const v of l) {
    const m = p(v)?.trim() ?? "", r = n.get(m);
    r ? r.push(v) : n.set(m, [v]);
  }
  const d = [...n].map(([v, m]) => ({
    title: v,
    rows: [...m.filter(i), ...m.filter((r) => !i(r))]
  }));
  return d.length === 1 && d[0].title === "" ? d : d.map((v) => v.title ? v : { ...v, title: "Other" }).sort((v, m) => v.title === "Other" ? 1 : m.title === "Other" ? -1 : v.title.localeCompare(m.title));
}
function il(l) {
  return l.length < 2 ? l[0] ?? "" : l.slice(0, -1).join(", ") + " and " + l[l.length - 1];
}
const sd = {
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
function bl(l, p) {
  return !l.parked && (l.bootstrapping || l.last_seq < p);
}
function id(l, p) {
  return !l.active || !l.installed || l.problem || l.lifecycle.state === "failed" || l.lifecycle.state === "stale" ? !1 : l.lifecycle.state === "pending" || Object.values(l.projections).some((i) => bl(i, p));
}
function nd(l, p) {
  const i = l.lifecycle.error?.code === "plugin_cleanup_unavailable", n = i ? l.lifecycle.error : l.problem ?? l.lifecycle.error, d = Object.entries(l.projections), v = d.find(([, r]) => r.parked) ?? d.find(([, r]) => r.error) ?? d.find(([, r]) => bl(r, p));
  let m;
  return i ? m = "cleanup" : l.problem?.code === "plugin_not_admitted" ? m = "notAdmitted" : l.active && !l.installed ? m = "uninstalled" : n?.code === "plugin_config_invalid" ? m = "config" : n?.code === "plugin_projection_history_pruned" ? m = "reset" : n || l.lifecycle.state === "failed" ? m = "failed" : l.active && l.lifecycle.state === "stale" ? m = "stale" : l.active && v?.[1].parked ? m = "paused" : l.active && v?.[1].error ? m = "degraded" : l.active && v ? m = "catchingUp" : l.active && l.lifecycle.state === "pending" && (m = "pending"), m ? { kind: m, ...sd[m], error: n, projection: v } : void 0;
}
function od(l) {
  return (l.problem ?? l.lifecycle.error)?.code === "plugin_interface_version_unsupported";
}
function dd({
  catalogId: l,
  shouldPoll: p,
  schema: i,
  options: n,
  busy: d,
  stale: v,
  editable: m,
  saved: r,
  clearError: y,
  reportError: I
}) {
  const M = Ke(), Y = Ke();
  fe(l, Y.begin), Ge(() => {
    M.begin(), Y.begin();
  });
  async function K(C = !1) {
    const O = l(), V = i.value, q = M.begin();
    try {
      const [X, D] = await Promise.all([ye.schema(O), C ? ye.schemaOptions(O) : void 0]);
      return !V || !M.current(q) || O !== l() || i.value !== V ? !1 : (V.access = X.access, V.can_edit_schema = X.can_edit_schema, V.plugins = X.plugins, V.as_of = X.as_of, D && (n.value = D), !0);
    } catch (X) {
      return C && M.current(q) && O === l() && I(X, "Could not check plugin status."), !1;
    }
  }
  async function L(C) {
    const O = l(), V = i.value?.plugins.find((X) => X.plugin === C && X.active && X.installed);
    if (!V?.config || d.value || v.value || !m.value || !await lt.confirm({
      header: "Reset background updates?",
      message: "Background updates will start from a new catalog event. Current product data will be rebuilt into the plugin’s index. Earlier events will be skipped.",
      acceptLabel: "Reset background updates",
      rejectLabel: "Cancel"
    }) || l() !== O || d.value) return;
    const q = Y.begin();
    M.begin(), d.value = !0, y(), r.value = "";
    try {
      await ye.configurePlugin(O, C, tt(V.config), !0), Y.current(q) && await K(!0) && Y.current(q) && (r.value = "Background update reset requested.");
    } catch (X) {
      Y.current(q) && I(X, "Could not reset background updates.");
    } finally {
      Y.current(q) && (d.value = !1);
    }
  }
  async function _(C, O) {
    const V = l();
    if (!(d.value || v.value || !m.value)) {
      d.value = !0, y(), r.value = "";
      try {
        await ye.resumePluginProjection(V, C, O), l() === V && await K(!0) && (r.value = "Background update resumed.");
      } catch (q) {
        l() === V && I(q, "Could not resume the background update.");
      } finally {
        l() === V && (d.value = !1);
      }
    }
  }
  async function x(C) {
    const O = l();
    if (!(d.value || v.value || !m.value) && !(!await lt.confirm({
      header: "Clear catalog app binding?",
      message: "The catalog will use the default app after this setting is saved.",
      acceptLabel: "Clear binding",
      rejectLabel: "Cancel"
    }) || l() !== O || d.value || !m.value || !i.value?.plugins.some((V) => V.references?.shell_bindings.includes(C)))) {
      d.value = !0, y(), r.value = "";
      try {
        if (await ye.updateCatalogApp(O, ""), l() !== O) return;
        await K(!0) && (r.value = "Catalog app binding cleared.");
      } catch (V) {
        l() === O && I(V, "Could not clear the catalog app binding.");
      } finally {
        l() === O && (d.value = !1);
      }
    }
  }
  const c = z(() => p() && !d.value && i.value?.plugins.some((C) => id(C, i.value.as_of)) === !0);
  return fe(c, (C, O, V) => {
    if (!C) return;
    let q, X = !0;
    const D = () => {
      q = setTimeout(async () => {
        await K() && X && c.value && D();
      }, 2e3);
    };
    D(), V(() => {
      X = !1, clearTimeout(q);
    });
  }), { refreshPluginStatus: K, resetPlugin: L, resumePluginProjection: _, clearShellBinding: x };
}
const rd = { class: "pim-stack pim-plugins" }, ud = {
  key: 0,
  class: "muted small",
  role: "status"
}, cd = {
  key: 1,
  class: "muted"
}, md = { key: 0 }, pd = { key: 1 }, vd = { key: 2 }, fd = { class: "pim-stack pim-plugin-recovery" }, bd = { key: 0 }, gd = { key: 1 }, yd = {
  key: 2,
  class: "small"
}, hd = { class: "row pim-plugin-action" }, kd = {
  key: 0,
  class: "small"
}, _d = {
  key: 1,
  class: "row pim-plugin-action"
}, wd = { key: 0 }, $d = { key: 1 }, Cd = { key: 2 }, xd = { key: 3 }, Vd = { class: "small" }, Sd = { class: "row pim-plugin-action" }, jd = { key: 0 }, Od = { key: 1 }, Ud = { class: "row pim-plugin-action" }, Ad = {
  key: 4,
  class: "muted small"
}, Rd = {
  key: 6,
  class: "muted small"
}, Pd = { class: "pim-stack" }, Td = { key: 0 }, Id = { key: 1 }, qd = { key: 2 }, Dd = { key: 3 }, Nd = { key: 4 }, Fd = { key: 0 }, zd = { key: 5 }, Bd = { key: 6 }, Md = {
  key: 0,
  class: "pim-ia-dialog"
}, Ld = { class: "pim-ia-dialog-head" }, Ed = { key: 1 }, Wd = { key: 2 }, Hd = { class: "row pim-ia-dialog-actions" }, Jd = { class: "row wrap muted small" }, Kd = /* @__PURE__ */ pe({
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
  setup(l, { expose: p, emit: i }) {
    const n = l, d = i, v = /* @__PURE__ */ new Map([
      ["eq", "Equals"],
      ["in", "Is one of"],
      ["gt", "Greater than"],
      ["gte", "At least"],
      ["lt", "Less than"],
      ["lte", "At most"]
    ]), m = H({}), r = /* @__PURE__ */ new Map(), y = H(/* @__PURE__ */ new Set()), I = H(/* @__PURE__ */ new Set());
    fe(() => I.value.size > 0, (P) => d("invalid-draft", P));
    function M(P, o, j) {
      o ? y.value.delete(P) : y.value.add(P), j ? I.value.add(P) : I.value.delete(P);
    }
    function Y() {
      const P = q.value.find(({ plugin: o, chosen: j }) => j && y.value.has(o.plugin) && (I.value.has(o.plugin) || Object.hasOwn(n.pluginConfigs, o.plugin) || !o.active || n.refusal?.plugin === o.plugin));
      return P ? (m.value[P.plugin.plugin] = !0, qe(() => r.get(P.plugin.plugin)?.reportValidity()), !1) : !0;
    }
    p({ reportValidity: Y }), fe(() => n.refusal, (P) => {
      P && (m.value[P.plugin] = !0);
    }, { immediate: !0 });
    const K = H(), L = z(() => q.value.find((P) => P.plugin.plugin === K.value)), _ = z(() => L.value?.plugin), x = z(() => n.schema.access.admin), c = z(() => Ee(n.schema)), C = z(() => n.draft.plugins ?? []), O = z(() => new Map(n.schema.plugins.map((P) => [P.plugin, P]))), V = z(() => {
      const P = /* @__PURE__ */ new Map();
      for (const [o, j] of Object.entries(n.schema.attributes)) {
        if (!j.plugin) continue;
        const T = P.get(j.plugin) ?? [];
        T.push(J(o)), P.set(j.plugin, T);
      }
      return P;
    }), q = z(() => n.options.plugins.map((P) => {
      const o = O.value.get(P.plugin) ?? P, j = nd(o, n.schema.as_of), T = C.value.some((te) => te.use === o.plugin), ae = n.refusal?.plugin === o.plugin ? n.refusal : void 0;
      return {
        option: P,
        plugin: o,
        status: j,
        chosen: T,
        refusal: ae,
        title: me(o.title ?? P.title, o.installed ? "Plugin" : "Unavailable plugin"),
        label: ae || I.value.has(o.plugin) ? "Needs configuration" : !o.active && j?.kind === "failed" ? "Unavailable" : j?.label ?? (T ? o.active ? "Enabled" : "Turns on when applied" : o.active ? "Turns off when applied" : "Available"),
        severity: ae || I.value.has(o.plugin) ? "warn" : j?.severity ?? (T === o.active ? T ? "success" : "secondary" : "info"),
        configurable: T && o.installed && j?.kind !== "failed" && j?.kind !== "notAdmitted" && (Object.keys(P.config_schema.properties ?? {}).length > 0 || j?.kind === "config"),
        needs: P.requires.map(ne),
        usedBy: n.options.plugins.filter((te) => te.requires.includes(o.plugin) && C.value.some((Ce) => Ce.use === te.plugin)).map((te) => ne(te.plugin)),
        open: m.value[o.plugin] ?? (T && (!o.active || !!n.pluginConfigs[o.plugin]) || !!(o.active && j && j.kind !== "pending"))
      };
    })), X = z(() => ad(q.value, (P) => P.option.category, (P) => P.plugin.active)), D = At(Ft, void 0);
    fe(() => D?.selected.value, (P, o) => {
      for (const [j, T] of [[o, !1], [P, !0]])
        j?.startsWith("plugins/") && (m.value[j.slice(8)] = T);
    }, { immediate: !0 });
    function ne(P) {
      return me(n.options.plugins.find((o) => o.plugin === P)?.title, "Another plugin");
    }
    function $e(P, o) {
      m.value[P] = o, D?.choose("plugins", P, o);
    }
    function be(P, o) {
      const j = o.map((T) => v.get(T)).filter(Boolean);
      return [J(P), j.join(", ")].filter(Boolean).join(" · ");
    }
    function ke(P, o) {
      c.value && (o && !C.value.some((j) => j.use === P) && ((n.draft.plugins ??= []).push({ use: P }), m.value[P] = !0), o || (m.value[P] = !1, n.draft.plugins = C.value.filter((j) => j.use !== P), delete n.pluginConfigs[P], n.refusal?.plugin === P && d("clearRefusal"), O.value.get(P)?.active && d("remove", "plugins", P)));
    }
    function de(P, o) {
      m.value[P] = !0;
      const j = n.pluginConfigs[P] ?? O.value.get(P)?.config ?? {};
      n.pluginConfigs[P] = o, n.refusal?.plugin === P && JSON.stringify(j[n.refusal.field]) !== JSON.stringify(o[n.refusal.field]) && d("clearRefusal");
    }
    const G = z(() => n.draft.scopes ?? []);
    function R(P) {
      return G.value.includes(P.id);
    }
    function f(P, o) {
      c.value && (o && !R(P) && (n.draft.scopes ??= []).push(P.id), !o && R(P) && (G.value.splice(G.value.indexOf(P.id), 1), n.schema.declaration.scopes?.includes(P.id) && d("remove", "scopes", P.id)));
    }
    const h = z(() => {
      const P = _.value;
      if (!P) return [];
      const o = P.references;
      return [
        { label: "Fields", items: (o?.fields ?? Object.entries(n.schema.attributes).filter(([, T]) => T.plugin === P.plugin).map(([T]) => T)).map((T) => ({ id: T, title: me(J(T), "Field") })) },
        { label: "Product filter sets", items: (o?.scopes ?? []).map((T) => ({
          id: T,
          title: me(n.options.scopes.find((ae) => ae.id === T)?.title, "Unavailable filter set")
        })) },
        { label: "Catalog app binding", items: (o?.shell_bindings ?? []).map((T) => ({ id: T, title: "Catalog app" })) },
        { label: "Readiness checks", items: (o?.checks ?? []).map((T) => ({ id: T, title: "Readiness check" })) },
        { label: "Dependent plugins", items: (o?.plugins ?? []).map((T) => ({
          id: T,
          title: me(O.value.get(T)?.title, "Dependent plugin")
        })) }
      ].filter((T) => T.items.length);
    });
    function E(P) {
      for (const o of P.references?.scopes ?? [])
        G.value.includes(o) && (n.draft.scopes = G.value.filter((j) => j !== o), d("remove", "scopes", o));
      K.value = void 0, ke(P.plugin, !1), d("review");
    }
    return (P, o) => (e(), s("div", rd, [
      x.value && q.value.some((j) => j.chosen !== j.plugin.active || Object.hasOwn(l.pluginConfigs, j.plugin.plugin)) ? (e(), s("p", ud, "Plugin changes take effect after you review and apply them.")) : u("", !0),
      q.value.length === 0 ? (e(), s("p", cd, "No plugin is installed.")) : u("", !0),
      (e(!0), s(Q, null, se(X.value, (j) => (e(), A(al, {
        key: j.title,
        title: j.title || void 0,
        count: j.title ? j.rows.length : void 0
      }, {
        default: $(() => [
          (e(!0), s(Q, null, se(j.rows, ({ option: T, plugin: ae, status: te, chosen: Ce, title: De, label: Te, severity: Ye, refusal: B, configurable: N, needs: F, usedBy: S, open: ie }) => (e(), A(sl, {
            key: ae.plugin,
            "data-plugin": ae.plugin,
            title: De,
            description: T.description && a(me)(T.description, "") || void 0,
            "expand-label": N ? "Configure" : "Details",
            "keep-mounted": I.value.has(ae.plugin),
            open: ie,
            "onUpdate:open": (W) => $e(ae.plugin, W)
          }, xe({
            status: $(() => [
              k(a(we), {
                class: "kx-tag-sm pim-plugin-state",
                severity: Ye,
                value: Te
              }, null, 8, ["severity", "value"])
            ]),
            default: $(() => [
              t("div", fd, [
                te?.kind === "failed" ? (e(), A(a(Se), {
                  key: 0,
                  severity: "warn",
                  role: "alert"
                }, {
                  default: $(() => [
                    a(od)(ae) ? (e(), s("p", bd, "This package uses a plugin interface this deployment cannot run. Restore a compatible package to use this plugin.")) : (e(), s("p", gd, "The catalog could not set up this plugin. Check the status after resolving the setup problem.")),
                    ae.active && te.projection?.[1].parked ? (e(), s("p", yd, "Background update: Paused")) : u("", !0),
                    t("div", hd, [
                      x.value && ae.references ? (e(), A(a(Z), {
                        key: 0,
                        label: "Review references",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: (W) => K.value = ae.plugin
                      }, null, 8, ["onClick"])) : (e(), A(a(Z), {
                        key: 1,
                        label: "Check status",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: o[0] || (o[0] = (W) => d("refresh"))
                      }))
                    ])
                  ]),
                  _: 2
                }, 1024)) : te?.kind === "reset" ? (e(), A(a(Se), {
                  key: 1,
                  severity: "warn"
                }, {
                  default: $(() => [
                    o[6] || (o[6] = t("p", null, "The event history this background update needs was removed.", -1)),
                    te.error?.max_pruned_seq !== void 0 ? (e(), s("p", kd, "Earliest retained position " + g(te.error.max_pruned_seq + 1) + ".", 1)) : u("", !0),
                    x.value ? (e(), s("div", _d, [
                      k(a(Z), {
                        label: "Reset background updates",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: l.stale,
                        onClick: (W) => d("reset", ae.plugin)
                      }, null, 8, ["disabled", "onClick"])
                    ])) : u("", !0)
                  ]),
                  _: 2
                }, 1024)) : te?.projection && (te.kind === "paused" || te.kind === "degraded" || te.kind === "catchingUp") ? (e(), A(a(Se), {
                  key: 2,
                  severity: te.kind === "catchingUp" ? "info" : "warn"
                }, {
                  default: $(() => [
                    te.projection[1].status === "paused" ? (e(), s("p", wd, "This update was paused.")) : te.kind === "paused" ? (e(), s("p", $d, "The background worker stopped.")) : te.kind === "degraded" ? (e(), s("p", Cd, "The background worker reported an error.")) : (e(), s("p", xd, "This update is processing catalog changes.")),
                    t("p", Vd, "Last applied position " + g(te.projection[1].last_seq) + ".", 1),
                    t("div", Sd, [
                      x.value && te.projection[1].status === "paused" ? (e(), A(a(Z), {
                        key: 0,
                        label: "Resume background update",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: l.stale,
                        onClick: (W) => d("resume", ae.plugin, te.projection[0])
                      }, null, 8, ["disabled", "onClick"])) : te.kind === "paused" && x.value ? (e(), A(a(Z), {
                        key: 1,
                        label: "Reset background updates",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: l.stale,
                        onClick: (W) => d("reset", ae.plugin)
                      }, null, 8, ["disabled", "onClick"])) : (e(), A(a(Z), {
                        key: 2,
                        label: "Check status",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: o[1] || (o[1] = (W) => d("refresh"))
                      }))
                    ])
                  ]),
                  _: 2
                }, 1032, ["severity"])) : te?.kind === "notAdmitted" || te?.kind === "uninstalled" ? (e(), A(a(Se), {
                  key: 3,
                  severity: "warn"
                }, {
                  default: $(() => [
                    te.kind === "notAdmitted" ? (e(), s("p", jd, "This deployment has not admitted this plugin.")) : (e(), s("p", Od, "The package was removed while it was still enabled for this catalog.")),
                    t("div", Ud, [
                      k(a(Z), {
                        label: "Review references",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: (W) => K.value = ae.plugin
                      }, null, 8, ["onClick"])
                    ])
                  ]),
                  _: 2
                }, 1024)) : u("", !0),
                V.value.get(ae.plugin)?.length ? (e(), s("p", Ad, " Adds fields for " + g(V.value.get(ae.plugin)?.join(", ")) + ". ", 1)) : u("", !0),
                N ? (e(), A(zt, {
                  key: 5,
                  ref_for: !0,
                  ref: (W) => {
                    W ? a(r).set(ae.plugin, W) : a(r).delete(ae.plugin);
                  },
                  disabled: !x.value,
                  schema: T.config_schema,
                  "model-value": l.pluginConfigs[ae.plugin] ?? ae.config ?? {},
                  problem: te?.kind === "config" && !Object.hasOwn(l.pluginConfigs, ae.plugin) ? te.error : void 0,
                  "plugin-id": te?.kind === "config" ? ae.plugin : void 0,
                  refusal: B,
                  onValidity: (W, _e) => M(ae.plugin, W, _e),
                  "onUpdate:modelValue": (W) => de(ae.plugin, W)
                }, null, 8, ["disabled", "schema", "model-value", "problem", "plugin-id", "refusal", "onValidity", "onUpdate:modelValue"])) : !te || te.kind === "pending" ? (e(), s("p", Rd, g(Ce ? "This plugin has no settings for this catalog." : "Turn the plugin on to use it in this catalog."), 1)) : u("", !0),
                k(Be, {
                  class: "small pim-ia-disclosure pim-error-code",
                  label: "Technical details"
                }, {
                  default: $(() => [
                    t("dl", Pd, [
                      t("div", null, [
                        o[7] || (o[7] = t("dt", null, "Plugin ID", -1)),
                        t("dd", null, [
                          t("code", null, g(ae.plugin), 1)
                        ])
                      ]),
                      (ae.interface_version ?? T.interface_version) != null ? (e(), s("div", Td, [
                        o[8] || (o[8] = t("dt", null, "Interface version", -1)),
                        t("dd", null, g(ae.interface_version ?? T.interface_version), 1)
                      ])) : u("", !0),
                      te?.error?.message ? (e(), s("div", Id, [
                        o[9] || (o[9] = t("dt", null, "Error", -1)),
                        t("dd", null, g(te.error.message), 1)
                      ])) : u("", !0),
                      te?.error?.code ? (e(), s("div", qd, [
                        o[10] || (o[10] = t("dt", null, "Error code", -1)),
                        t("dd", null, [
                          t("code", null, g(te.error.code), 1)
                        ])
                      ])) : u("", !0),
                      te?.error?.projection ? (e(), s("div", Dd, [
                        o[11] || (o[11] = t("dt", null, "Background update", -1)),
                        t("dd", null, [
                          t("code", null, g(te.error.projection), 1)
                        ])
                      ])) : u("", !0),
                      te?.projection && (te.kind === "paused" || te.kind === "degraded" || te.kind === "catchingUp") ? (e(), s("div", Nd, [
                        o[12] || (o[12] = t("dt", null, "Background update", -1)),
                        t("dd", null, [
                          t("code", null, g(te.projection[0]), 1),
                          te.projection[1].error ? (e(), s("span", Fd, " · " + g(te.projection[1].error), 1)) : u("", !0)
                        ])
                      ])) : u("", !0),
                      ae.installed ? (e(), s("div", zd, [...o[13] || (o[13] = [
                        t("dt", null, "Configuration tool", -1),
                        t("dd", null, [
                          t("code", null, "PIMConfigurePlugin")
                        ], -1)
                      ])])) : u("", !0),
                      ae.tools.length ? (e(), s("div", Bd, [
                        o[14] || (o[14] = t("dt", null, "Plugin tools", -1)),
                        t("dd", null, [
                          t("ul", null, [
                            (e(!0), s(Q, null, se(ae.tools, (W) => (e(), s("li", { key: W }, [
                              t("code", null, g(W), 1)
                            ]))), 128))
                          ])
                        ])
                      ])) : u("", !0)
                    ])
                  ]),
                  _: 2
                }, 1024)
              ])
            ]),
            _: 2
          }, [
            F.length || S.length ? {
              name: "meta",
              fn: $(() => [
                F.length ? (e(), s("span", md, "Needs " + g(a(il)(F)), 1)) : u("", !0),
                F.length && S.length ? (e(), s("span", pd, " · ")) : u("", !0),
                S.length ? (e(), s("span", vd, "Used by " + g(a(il)(S)), 1)) : u("", !0)
              ]),
              key: "0"
            } : void 0,
            c.value && ae.installed && (!te || te.kind === "pending") ? {
              name: "actions",
              fn: $(() => [
                k(a(rt), {
                  "aria-label": "Enable " + De,
                  "model-value": Ce,
                  "onUpdate:modelValue": (W) => ke(ae.plugin, W)
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ]),
              key: "1"
            } : void 0
          ]), 1032, ["data-plugin", "title", "description", "expand-label", "keep-mounted", "open", "onUpdate:open"]))), 128))
        ]),
        _: 2
      }, 1032, ["title", "count"]))), 128)),
      k(_t, {
        visible: !!_.value,
        label: "Plugin references",
        onClose: o[5] || (o[5] = (j) => K.value = void 0)
      }, {
        default: $(() => [
          L.value && _.value ? (e(), s("section", Md, [
            t("header", Ld, [
              t("div", null, [
                o[15] || (o[15] = t("h2", null, "Plugin references", -1)),
                t("p", null, g(L.value.title), 1)
              ])
            ]),
            h.value.length ? (e(), s(Q, { key: 0 }, [
              o[16] || (o[16] = t("p", null, "Replace or remove these references before deactivating the plugin. You can also restore the package to keep using them.", -1)),
              (e(!0), s(Q, null, se(h.value, (j) => (e(), s("div", {
                key: j.label
              }, [
                t("h3", null, g(j.label), 1),
                t("ul", null, [
                  (e(!0), s(Q, null, se(j.items, (T) => (e(), s("li", {
                    key: T.id
                  }, g(T.title), 1))), 128))
                ])
              ]))), 128))
            ], 64)) : (e(), s("p", Ed, "Use the catalog review to see what deactivating this plugin would change.")),
            _.value.references?.scopes.length && !_.value.references?.shell_bindings.length ? (e(), s("p", Wd, "Reviewing removal also includes these product filter sets.")) : u("", !0),
            k(Be, {
              class: "small pim-error-code pim-ia-disclosure",
              label: "Technical details"
            }, {
              default: $(() => [
                t("p", null, [
                  o[17] || (o[17] = ee("Plugin ", -1)),
                  t("code", null, g(_.value.plugin), 1)
                ]),
                (e(!0), s(Q, null, se(h.value, (j) => (e(), s("div", {
                  key: j.label
                }, [
                  t("p", null, g(j.label), 1),
                  t("ul", null, [
                    (e(!0), s(Q, null, se(j.items, (T) => (e(), s("li", {
                      key: T.id
                    }, [
                      t("code", null, g(T.id), 1)
                    ]))), 128))
                  ])
                ]))), 128))
              ]),
              _: 1
            }),
            t("div", Hd, [
              x.value && _.value.references?.shell_bindings.length ? (e(), A(a(Z), {
                key: 0,
                label: "Clear catalog app binding",
                severity: "secondary",
                outlined: "",
                disabled: l.stale,
                onClick: o[2] || (o[2] = (j) => d("clearShellBinding", _.value.references.shell_bindings[0]))
              }, null, 8, ["disabled"])) : c.value ? (e(), A(a(Z), {
                key: 1,
                label: "Review removal",
                disabled: l.stale,
                onClick: o[3] || (o[3] = (j) => E(_.value))
              }, null, 8, ["disabled"])) : u("", !0),
              k(a(Z), {
                label: "Close",
                severity: "secondary",
                outlined: "",
                onClick: o[4] || (o[4] = (j) => K.value = void 0)
              })
            ])
          ])) : u("", !0)
        ]),
        _: 1
      }, 8, ["visible"]),
      l.options.scopes.length ? (e(), A(al, {
        key: 2,
        title: "Product filters",
        count: l.options.scopes.length
      }, {
        default: $(() => [
          (e(!0), s(Q, null, se(l.options.scopes, (j) => (e(), A(sl, {
            key: j.id,
            title: a(me)(j.title, "Filter set"),
            description: "Adds ways to filter products in this catalog.",
            "expand-label": "Details",
            open: !!m.value["scope:" + j.id],
            "onUpdate:open": (T) => $e("scope:" + j.id, T)
          }, xe({
            status: $(() => [
              k(a(we), {
                class: "kx-tag-sm pim-plugin-state",
                severity: R(j) ? "success" : "secondary",
                value: R(j) ? "In use" : "Available"
              }, null, 8, ["severity", "value"])
            ]),
            default: $(() => [
              t("div", Jd, [
                o[18] || (o[18] = t("span", null, "Filters", -1)),
                (e(!0), s(Q, null, se(j.filters, (T, ae) => (e(), A(a(we), {
                  key: ae,
                  class: "kx-tag-sm small",
                  severity: "secondary",
                  value: be(ae, T.ops)
                }, null, 8, ["value"]))), 128)),
                t("span", null, g(a(J)(j.access)) + " access required", 1)
              ]),
              k(Be, {
                class: "small pim-ia-disclosure",
                label: "Technical details"
              }, {
                default: $(() => [
                  t("p", null, [
                    o[19] || (o[19] = ee("Filter set ID ", -1)),
                    t("code", null, g(j.id), 1),
                    o[20] || (o[20] = ee(". Product filter sets are ", -1)),
                    o[21] || (o[21] = t("code", null, "scopes", -1)),
                    o[22] || (o[22] = ee(" in ", -1)),
                    o[23] || (o[23] = t("code", null, "PIMQuery", -1)),
                    o[24] || (o[24] = ee("; use the ID in ", -1)),
                    o[25] || (o[25] = t("code", null, "scopes[].id", -1)),
                    o[26] || (o[26] = ee(".", -1))
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, [
            c.value ? {
              name: "actions",
              fn: $(() => [
                k(a(rt), {
                  "aria-label": "Use " + a(me)(j.title, "Filter set"),
                  "model-value": R(j),
                  "onUpdate:modelValue": (T) => f(j, T)
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["title", "open", "onUpdate:open"]))), 128))
        ]),
        _: 1
      }, 8, ["count"])) : u("", !0)
    ]));
  }
});
async function Gd(l) {
  const p = await Gl(`/api/v1/pim-admin/catalogs/${encodeURIComponent(l)}/policy_defaults`, "policy defaults");
  if (p.audit !== "fields" && p.audit !== "off" || !["audit_days", "trash_days", "tombstone_days"].every((i) => typeof p[i] == "number" && Number.isSafeInteger(p[i])))
    throw new Error("Policy defaults are unavailable.");
  for (const [i, n] of Object.entries(gl)) {
    const d = p[i];
    if (typeof d != "number" || !Number.isSafeInteger(d) || d < n.min || d > n.max) throw new Error(`Policy ${i} is unavailable.`);
  }
  return p;
}
const gl = {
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
}, Yd = { class: "form" }, Zd = {
  key: 0,
  class: "muted small pim-policy-intro"
}, Qd = {
  key: 1,
  class: "muted small pim-policy-status",
  role: "status"
}, Xd = {
  key: 0,
  class: "pim-bsection-head"
}, er = { class: "pim-policy-copy" }, tr = ["for"], lr = ["id"], ar = { key: 0 }, sr = {
  key: 0,
  class: "pim-policy-value"
}, ir = {
  key: 0,
  class: "muted small"
}, nr = /* @__PURE__ */ pe({
  __name: "BuilderPolicy",
  props: {
    draft: {},
    catalogId: {},
    defaults: {},
    disabled: { type: Boolean },
    defaultsOnly: { type: Boolean }
  },
  setup(l) {
    const p = l, i = H(), n = z(() => p.defaults ?? i.value), d = H(), v = H(!1);
    async function m() {
      if (!(p.defaults || p.disabled)) {
        d.value = void 0, v.value = !0;
        try {
          i.value = await Gd(p.catalogId ?? "");
        } catch (c) {
          d.value = ze(c, "Could not read policy defaults.");
        } finally {
          v.value = !1;
        }
      }
    }
    ct(m);
    const r = z(() => p.draft.policy ?? {}), y = [
      { key: "audit", title: "Audit trail", hint: "Fields records each value change. Off records only lifecycle, schema and release history.", kind: "enum" },
      { key: "audit_days", title: "Audit retention (days)", hint: "0 uses the 365-day default. History always expires.", kind: "int", min: 0, max: 106751 },
      { key: "trash_days", title: "Trash window (days)", hint: "How long a deleted product stays restorable.", kind: "int", min: 1, max: 106751 },
      { key: "tombstone_days", title: "Deleted product notices (days)", hint: "How long feeds report a purged product as deleted.", kind: "int", min: 1, max: 106751 }
    ], I = {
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
    function M(c) {
      const C = gl[c];
      return { key: c, ...C, kind: "int", hint: I[c] };
    }
    y.push(...["completed_work_days", "abandoned_work_days", "import_days"].map(M));
    const Y = ["proposal_days", "proposal_count"].map(M), K = ["command_deadline_ms", "rebuild_rows", "job_batches", "import_rows", "proposal_bytes", "maintenance_rows", "maintenance_catalogs", "pending_creation_days"].map(M), L = [
      { id: "retention", title: "Retention", keys: y },
      { id: "proposals", title: "Proposals", keys: Y },
      { id: "advanced", title: "", keys: K }
    ], _ = z(() => [
      { value: "inherited", label: n.value ? `${n.value.audit === "fields" ? "Fields" : "Off"} (default)` : "Deployment default" },
      { value: "fields", label: "Fields" },
      { value: "off", label: "Off" }
    ]);
    function x(c, C) {
      const O = p.draft.policy ?? (p.draft.policy = {});
      O[c] = C == null || C === "" || C === "inherited" ? !1 : C;
    }
    return (c, C) => (e(), s("section", Yd, [
      l.defaultsOnly ? u("", !0) : (e(), s("p", Zd, "Empty fields inherit the deployment settings.")),
      v.value ? (e(), s("p", Qd, "Loading deployment defaults…")) : u("", !0),
      d.value ? (e(), A(mt, {
        key: 2,
        error: d.value
      }, {
        default: $(() => [
          k(a(Z), {
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: m
          }, {
            default: $(() => [...C[0] || (C[0] = [
              ee("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["error"])) : u("", !0),
      (e(), s(Q, null, se(L, (O) => k(nl(O.id === "advanced" ? Be : "section"), Hl({
        key: O.id,
        ref_for: !0
      }, O.id === "advanced" ? { label: "Advanced processing settings" } : { "aria-label": O.title }, {
        "data-policy-group": O.id,
        class: "pim-policy-group"
      }), {
        default: $(() => [
          O.title ? (e(), s("header", Xd, [
            t("h3", null, g(O.title), 1)
          ])) : u("", !0),
          (e(!0), s(Q, null, se(O.keys, (V) => (e(), s("div", {
            key: V.key,
            class: "pim-policy-row"
          }, [
            t("div", er, [
              t("label", {
                for: "pol-" + V.key
              }, g(V.title), 9, tr),
              t("p", {
                id: "pol-help-" + V.key
              }, [
                ee(g(V.hint), 1),
                V.global ? (e(), s("span", ar, " Managed in deployment settings.")) : u("", !0)
              ], 8, lr)
            ]),
            l.defaultsOnly ? (e(), s("p", sr, [
              ee(g(n.value?.[V.key] === "fields" ? "Record field changes" : n.value?.[V.key] === "off" ? "Lifecycle and release history" : n.value?.[V.key] ?? "Unavailable") + " ", 1),
              r.value[V.key] !== void 0 && r.value[V.key] !== !1 ? (e(), s("span", ir, " · Catalog override applies")) : u("", !0)
            ])) : V.kind === "enum" ? (e(), A(a(Ve), {
              key: 1,
              disabled: l.disabled,
              "input-id": "pol-" + V.key,
              "aria-describedby": "pol-help-" + V.key,
              class: "pim-policy-control",
              "model-value": typeof r.value[V.key] == "string" ? r.value[V.key] : "inherited",
              options: _.value,
              "option-label": "label",
              "option-value": "value",
              appendTo: "self",
              "onUpdate:modelValue": (q) => x(V.key, q)
            }, null, 8, ["disabled", "input-id", "aria-describedby", "model-value", "options", "onUpdate:modelValue"])) : (e(), A(a(ea), {
              key: 2,
              disabled: l.disabled || V.global,
              "input-id": "pol-" + V.key,
              "aria-describedby": "pol-help-" + V.key,
              class: "pim-policy-control",
              "model-value": V.global ? Number(n.value?.[V.key] ?? 0) || null : typeof r.value[V.key] == "number" ? Number(r.value[V.key]) : null,
              min: V.min ?? (V.key === "audit_days" ? 0 : 1),
              max: V.max,
              step: 1,
              placeholder: n.value ? "Default: " + n.value[V.key] : "Deployment default",
              "onUpdate:modelValue": (q) => x(V.key, q)
            }, null, 8, ["disabled", "input-id", "aria-describedby", "model-value", "min", "max", "placeholder", "onUpdate:modelValue"]))
          ]))), 128))
        ]),
        _: 2
      }, 1040, ["data-policy-group"])), 64))
    ]));
  }
}), or = { class: "form" }, dr = { class: "pim-aspect" }, rr = { class: "pim-aspect-head" }, ur = {
  key: 0,
  class: "muted small"
}, cr = /* @__PURE__ */ pe({
  __name: "BuilderDeclaration",
  props: {
    draft: {},
    readonly: { type: Boolean }
  },
  emits: ["replace", "validity"],
  setup(l, { emit: p }) {
    const i = l, n = p, d = H(JSON.stringify(i.draft, null, 2)), v = H("");
    Ge(() => n("validity", !0)), fe(() => i.draft, (r) => {
      d.value = JSON.stringify(r, null, 2), v.value = "";
    }, { deep: !0 });
    function m() {
      if (!i.readonly)
        try {
          const r = fa(d.value);
          v.value = "", n("validity", !0), n("replace", r);
        } catch (r) {
          n("validity", !1), v.value = "Invalid declaration: " + (r instanceof Error ? r.message : String(r));
        }
    }
    return (r, y) => (e(), s("section", or, [
      t("div", dr, [
        t("header", rr, [
          y[1] || (y[1] = t("h3", null, "Declaration", -1)),
          l.readonly ? u("", !0) : (e(), s("span", ur, "edits apply to the draft when the JSON parses"))
        ]),
        v.value ? (e(), A(a(Se), {
          key: 0,
          severity: "error",
          role: "alert"
        }, {
          default: $(() => [
            ee(g(v.value), 1)
          ]),
          _: 1
        })) : u("", !0),
        k(a(ta), {
          modelValue: d.value,
          "onUpdate:modelValue": y[0] || (y[0] = (I) => d.value = I),
          readonly: l.readonly,
          "aria-label": "Catalog declaration",
          rows: "28",
          spellcheck: "false",
          onInput: m,
          onBlur: m,
          class: "mono pim-json-edit"
        }, null, 8, ["modelValue", "readonly"])
      ])
    ]));
  }
}), mr = { class: "pim-section-layout" }, pr = { class: "kx-main" }, vr = ["aria-label"], fr = { class: "pim-builder-main" }, br = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, gr = ["disabled", "inert"], yr = {
  key: 0,
  class: "form pim-card-body pad pim-ia-action"
}, hr = {
  key: 0,
  class: "muted small"
}, kr = {
  key: 1,
  class: "muted small"
}, _r = { class: "pim-overview-grid" }, wr = { class: "kx-head-icon" }, $r = { class: "kx-card-id" }, Cr = { class: "kx-card-name" }, xr = { class: "kx-card-meta" }, Vr = {
  key: 0,
  class: "kx-card-desc"
}, Sr = { class: "pim-overview-actions" }, jr = { class: "pim-advanced-actions" }, Or = {
  key: 0,
  class: "pim-ia-action"
}, Ur = { class: "pim-ia-action" }, Ar = {
  key: 2,
  class: "pim-ia-content"
}, Rr = { class: "pim-ia-dialog" }, Pr = { class: "pim-ia-dialog-head" }, Tr = {
  key: 0,
  class: "dialog-actions"
}, Ir = ["aria-labelledby"], qr = { class: "pim-ia-dialog-head" }, Dr = ["id"], Nr = { class: "pim-ia-review-impact" }, Fr = { key: 0 }, zr = { key: 1 }, Br = { key: 2 }, Mr = { key: 3 }, Lr = { key: 4 }, Er = { key: 5 }, Wr = { key: 0 }, Hr = {
  key: 0,
  class: "pim-plan-list"
}, Jr = { key: 1 }, Kr = {
  key: 1,
  class: "pim-plan-list"
}, Gr = {
  key: 2,
  class: "pim-ia-review-impact"
}, Yr = {
  key: 0,
  class: "row pim-review-confirm"
}, Zr = ["for"], Qr = { class: "dialog-actions pim-ia-dialog-actions" }, Xr = /* @__PURE__ */ pe({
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
  emits: ["applied", "back", "dirty-changed", "navigate"],
  setup(l, { emit: p }) {
    const i = l, n = p, d = {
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
    }, v = {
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
    }, m = H(""), r = H("General"), y = H("Overview"), I = H(""), M = H(), Y = z(() => M.value?.from === "Channels" ? "Families" : M.value ? "Fields" : void 0), K = H(), L = H(!1), _ = H(), x = H(""), c = Object.keys(d).map((w) => ({
      heading: w === "Channels" ? "Publishing and imports" : w,
      items: d[w].items.map((b) => ({ ...b, value: b.label, section: w }))
    })), C = [
      ...c.filter((w) => w.items.length > 1),
      { heading: "Manage catalog", items: c.filter((w) => w.items.length === 1).flatMap((w) => w.items) }
    ], O = C.flatMap((w) => w.items), V = z(() => o.value && j.value ? [
      { ...C[0], heading: i.title || "Catalog" },
      ...C.slice(1)
    ] : []), q = z(() => i.backLabel ? {
      value: "all-catalogs",
      label: i.embedded ? "All catalogs" : i.backLabel,
      icon: "tabler:table"
    } : void 0), X = H();
    fe(X, (w) => {
      i.focusBack && w?.$el.querySelector(".kx-settings-rail-item")?.focus();
    }, { flush: "post", once: !0 });
    function D(w) {
      if (w === "all-catalogs") {
        n("back");
        return;
      }
      const b = O.find((U) => U.label === w);
      b && be(b.section, b.label);
    }
    function ne(w, b, U = "") {
      const le = y.value !== b;
      r.value = w, y.value = b, m.value = U ? v[b] + "/" + U : "", le && (x.value = "", _.value && (_.value.scrollTop = 0));
    }
    function $e(w, b, U = "") {
      ne(w, b, U), i.route !== void 0 && n("navigate", [v[b], ...U ? [encodeURIComponent(U)] : []].join("/"));
    }
    function be(w, b = d[w].items[0].label) {
      (r.value !== w || y.value !== b) && (M.value = void 0, $e(w, b));
    }
    function ke(w, b, U) {
      if (i.route === void 0 || v[y.value] !== w || !U && m.value !== w + "/" + b) return;
      const le = o.value;
      (w === "families" ? le?.families[b] : w === "fields" ? le?.declaration.aspects?.some((ue) => ue.attributes?.some((ge) => ue.namespace + "." + ge.id === b)) : w === "dimensions" ? le?.dimensions.some((ue) => ue.name === b) : w === "vocabularies" ? le?.vocabularies[b] : w === "channels" ? le?.channels[b] : w === "sources" ? le?.sources[b] : w === "plugins" && (j.value?.plugins.some((ue) => ue.plugin === b) || j.value?.scopes.some((ue) => "scope:" + ue.id === b))) && $e(r.value, y.value, U ? b : "");
    }
    ol(Ft, { selected: m, choose: ke }), fe(() => i.route, (w) => {
      if (w === void 0) return;
      const [b, U] = w.split("/"), le = O.find((ue) => v[ue.label] === b);
      le?.label !== Y.value && (M.value = void 0);
      let re = "";
      try {
        U && (re = decodeURIComponent(U));
      } catch {
      }
      le?.label === "Fields" && re && m.value !== "fields/" + re && (I.value = ""), ne(le?.section ?? "General", le?.label ?? "Overview", re);
    }, { immediate: !0 });
    function de(w) {
      K.value = w, L.value = !0;
    }
    function G(w) {
      I.value = w, be("Products", "Fields");
    }
    async function R(w, b, U = "") {
      $e(w, b, U), await qe(), _.value?.focus({ preventScroll: !0 });
    }
    function f(w) {
      M.value = { from: "Channels", id: w };
      const b = Ht.value.find((le) => le.id === w)?.families, U = gt.value.filter((le) => !b?.length || b.includes(le.code));
      R("Products", "Families", U.length === 1 ? U[0].code : void 0);
    }
    function h(w) {
      I.value = "", M.value = { from: "Families", id: w }, R("Products", "Fields");
    }
    function E() {
      if (!M.value) return;
      const { from: w, id: b } = M.value;
      M.value = void 0, R(w === "Channels" ? "Channels" : "Products", w, b);
    }
    function P(w, b, U = b + "s") {
      return w + " " + (w === 1 ? b : U);
    }
    const o = H(null), j = H(null), T = H({}), ae = H({}), te = H({}), Ce = H(), De = H(), Te = H(!1), Ye = H(0), B = z(() => Object.fromEntries(Object.entries(te.value).filter(([w]) => T.value.plugins?.some((b) => b.use === w) && !o.value?.plugins.some((b) => b.plugin === w && b.active)))), N = H(), F = H(!1), S = H(null), ie = H(!1), W = z(() => o.value?.access.admin === !0), _e = z(() => Ee(o.value)), ce = H(null), Ze = H(!1), pt = H(!1), Bt = H(null), vt = Oe(), yl = {
      unchanged: "No changes",
      initial: "First schema",
      cosmetic: "Presentation only",
      additive: "New fields or options",
      semantic: "Affects product data",
      refused: "Changes blocked"
    }, hl = {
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
    }, Qe = H(null), Ne = H(!0), Ie = Ke(), Mt = z(() => Ze.value && Ue.value && (!St.value.length || pt.value) && !F.value && Ne.value && !!ce.value && ce.value.class !== "refused" && !!Qe.value?.matches(We.value, o.value?.schema_generation ?? -1, te.value)), Lt = z(() => ce.value ? [...ce.value.refused, ...ce.value.changes.filter((w) => w.class !== "refused")] : []), nt = Ke(), $t = H(!1);
    let Ct = 0;
    fe([T, ae, te], () => {
      Ct++, x.value = "", Ae();
    }, { deep: !0, flush: "sync" });
    async function Xe(w = !1, b = !1) {
      if (Ue.value && !w) return;
      const U = nt.begin(), le = Ct, re = i.catalogId, ue = b ? Object.entries(te.value).filter(([ge]) => o.value?.plugins.some((Re) => Re.plugin === ge && Re.active)) : [];
      $t.value = !0, N.value = void 0, Ce.value = void 0;
      try {
        const [ge, Re] = await Promise.all([ye.schema(re), ye.schemaOptions(re)]);
        if (!nt.current(U) || le !== Ct || re !== i.catalogId) return !1;
        const Fe = x.value;
        return o.value = ge, j.value = Re, T.value = tt(ge.declaration), ae.value = {}, te.value = Object.fromEntries(ue.filter(([Il]) => ge.plugins.some((Xt) => Xt.plugin === Il && Xt.active))), Ae(), Ne.value = !0, F.value = !1, x.value = Fe, !0;
      } catch (ge) {
        return nt.current(U) && (N.value = ze(ge, "Could not load settings.")), !1;
      } finally {
        nt.current(U) && ($t.value = !1);
      }
    }
    let xt = () => {
    };
    fe(() => i.catalogId, (w) => {
      xt(), xt = ul(`component.${w}`, () => {
        !Ue.value && !ie.value ? Xe() : y.value === "Plugins" && !ie.value && ft();
      });
    }, { immediate: !0 });
    const kl = ct(async () => {
      !Ue.value && !ie.value ? await Xe() : y.value === "Plugins" && !ie.value && await ft();
    });
    Ge(() => {
      xt(), Ie.begin(), nt.begin();
    });
    const { refreshPluginStatus: ft, resetPlugin: _l, resumePluginProjection: wl, clearShellBinding: $l } = dd({
      catalogId: () => i.catalogId,
      shouldPoll: () => kl.value !== !1 && y.value === "Plugins",
      schema: o,
      options: j,
      busy: ie,
      stale: F,
      editable: W,
      saved: x,
      clearError: () => {
        N.value = void 0;
      },
      reportError: jt
    });
    fe(() => i.catalogId, () => {
      Ie.begin(), ie.value = !1, F.value = !1, o.value = null, j.value = null, Ot(), Xe();
    });
    const Cl = z(() => Object.values(el(T.value, ae.value)).reduce((w, b) => w + (b?.length ?? 0), 0)), Vt = z(() => !!o.value && (JSON.stringify(T.value) !== JSON.stringify(o.value.declaration) || Cl.value > 0 || Object.keys(B.value).length > 0)), bt = z(() => W.value && (!Vt.value || _e.value)), Ue = z(() => Te.value || Vt.value || Object.keys(te.value).length > 0);
    fe(Ue, (w) => n("dirty-changed", w), { immediate: !0 });
    const gt = z(() => T.value.families?.filter((w) => w.code !== "generic") ?? []), Et = z(() => T.value.aspects ?? []), Wt = z(() => Et.value.reduce((w, b) => w + (b.attributes?.length ?? 0), 0)), xl = z(() => {
      const w = new Set(T.value.plugins?.map((b) => b.use));
      return Object.values(o.value?.attributes ?? {}).filter((b) => b.plugin && w.has(b.plugin)).length;
    }), Vl = z(() => !Wt.value && !Et.value.length && !gt.value.length), Ht = z(() => T.value.channels ?? []), Sl = z(() => T.value.sources ?? []), Jt = z(() => o.value?.plugins.filter((w) => w.active) ?? []), Kt = z(() => i.catalog?.product_count ?? i.catalog?.item_count), jl = z(() => [
      {
        section: "Products",
        label: "Product setup",
        icon: "tabler:packages",
        summary: [
          ...typeof Kt.value == "number" ? [P(Kt.value, "product")] : [],
          P(gt.value.length, "family", "families"),
          P(Wt.value + xl.value, "field")
        ].join(" · "),
        detail: gt.value.map((w) => J(w.code)).join(", ") || (_e.value ? "Create a family for products that share the same fields." : "")
      },
      {
        section: "Values",
        label: "Allowed values",
        icon: "tabler:list-details",
        summary: [P(T.value.dimensions?.length ?? 0, "dimension"), P(T.value.vocabularies?.length ?? 0, "vocabulary", "vocabularies")].join(" · "),
        detail: T.value.dimensions?.map((w) => J(w.name)).join(", ") || (_e.value ? "Add dimensions when values vary by language, region or another context." : "")
      },
      {
        section: "Channels",
        label: "Publishing and imports",
        icon: "tabler:arrows-exchange",
        summary: [P(Ht.value.length, "channel"), P(Sl.value.length, "source")].join(" · "),
        detail: "Channels define where products are published. Sources define where updates come from."
      },
      {
        section: "Plugins",
        label: "Catalog tools",
        icon: "tabler:puzzle",
        summary: P(Jt.value.length, "plugin") + " enabled",
        detail: Jt.value.map((w) => me(w.title, "Catalog plugin")).join(", ") || (_e.value ? "Open Plugins to see which tools you can enable." : "")
      }
    ]), Ol = {
      Overview: d.General.question,
      History: "What changed in this catalog?",
      Families: "Choose what each family collects, how products vary, and what they need before release.",
      Fields: "Manage product fields and the groups that families share.",
      "Form layout": "In what order will editors see fields?",
      Dimensions: "Where can product values differ?",
      Vocabularies: "Which terms can product editors choose?",
      Channels: "Choose where each family can publish and what products need before release.",
      Sources: "Control who can send product updates and which fields each source can change.",
      Access: d.Access.question,
      Plugins: d.Plugins.question
    }, We = z(() => {
      const w = tt(T.value), b = el(w, ae.value);
      for (const [U, le] of Object.entries(b)) {
        const re = w.remove ??= {};
        re[U] = [.../* @__PURE__ */ new Set([...re[U] ?? [], ...le])];
      }
      return w;
    });
    function Ul(w) {
      const [b, U] = w.split(" ", 2);
      if (b === "plugin" && U) return me(j.value?.plugins.find((ue) => ue.plugin === U)?.title, "Plugin");
      if (b === "scope" && U) return me(j.value?.scopes.find((ue) => ue.id === U)?.title, "Product filter set");
      if (U) return me(J(U), J(b)) + (b === "aspect" ? " field group" : "");
      if (w.startsWith("kickside.")) return "Catalog setting";
      const [le, re] = w.split(".", 2);
      return re ? `${me(J(re), "Field")} (${me(J(le), "Field group")})` : me(J(w), "Catalog setting");
    }
    function Al(w) {
      return w.startsWith("renamed from ") ? "Rename from " + J(w.slice(13)) : w.startsWith("config.") ? "Change " + J(w.slice(7)) : w.endsWith(" owning level") ? "Move a field to another variant level" : hl[w] ?? J(w);
    }
    const St = z(() => {
      const w = We.value.remove;
      return [
        ...w?.attributes?.length || w?.aspects?.length ? ["Removing fields deletes the values stored in those fields."] : [],
        ...w?.vocabularies?.length ? ["Removing a vocabulary deletes its saved terms."] : [],
        ...w?.channels?.length ? ["Removing a release destination withdraws products already published to it."] : []
      ];
    }), Gt = z(() => {
      const w = o.value?.declaration;
      return w ? [
        ...(T.value.channels ?? []).flatMap((b) => {
          const U = w.channels?.find((le) => le.id === b.id);
          return JSON.stringify(b) === JSON.stringify(U) ? [] : [{ subject: J(b.id), effect: U ? "Change which products can be released here and what they need first" : "Add a release destination" }];
        }),
        ...(We.value.remove?.channels ?? []).map((b) => ({ subject: J(b), effect: "Remove this release destination" })),
        ...(T.value.sources ?? []).flatMap((b) => {
          const U = w.sources?.find((le) => le.id === b.id);
          return JSON.stringify(b) === JSON.stringify(U) ? [] : [{ subject: J(b.id), effect: U ? "Update how this source can send product data" : "Let this source send product updates" }];
        }),
        ...(We.value.remove?.sources ?? []).map((b) => ({ subject: J(b), effect: "Stop accepting updates from this source" }))
      ] : [];
    }), Yt = z(() => {
      const w = Qe.value;
      if (!w) return [];
      const b = w.declaration.plugins?.filter((le) => !o.value?.plugins.some((re) => re.plugin === le.use && re.active)) ?? [];
      return [.../* @__PURE__ */ new Set([...b.map((le) => le.use), ...Object.keys(w.activeConfigs)])].flatMap((le) => {
        const re = j.value?.plugins.find((Re) => Re.plugin === le);
        if (!re || !Object.keys(re.config_schema.properties ?? {}).length) return [];
        const ue = w.pluginConfigs[le] ?? {}, ge = Object.entries(ue).map(([Re, Fe]) => wt(re.config_schema, Re) + " · " + ut(Fe));
        if (le in w.activeConfigs) {
          const Re = o.value?.plugins.find((Fe) => Fe.plugin === le)?.config ?? {};
          for (const Fe of Object.keys(Re))
            Fe in ue || ge.push(wt(re.config_schema, Fe) + " · Uses default");
        }
        return [{ id: le, title: me(re.title, "Plugin"), fields: ge.length ? ge : ["Uses defaults"] }];
      });
    });
    function jt(w, b) {
      const U = ze(w, b), le = U.pluginConfig, re = j.value?.plugins.find((ue) => ue.installed && ue.plugin === le?.plugin);
      if (le && re && T.value.plugins?.some((ue) => ue.use === le.plugin)) {
        Ce.value = le, be("Plugins");
        return;
      }
      N.value = U, U.code === Yl && (F.value = !0, Ae());
    }
    async function Rl() {
      if (!(Ue.value && !await lt.confirm({
        header: "Discard unsaved changes?",
        message: "Reloading will discard unsaved settings and plugin changes.",
        acceptLabel: "Discard and reload",
        rejectLabel: "Cancel"
      }))) {
        ie.value = !0, x.value = "";
        try {
          await Xe(!0);
        } finally {
          ie.value = !1;
        }
      }
    }
    async function Zt() {
      if (!o.value || !bt.value || !Ue.value || !Ne.value || F.value || ie.value || (Te.value && r.value !== "Plugins" && (be("Plugins"), await qe()), De.value && !De.value.reportValidity())) return;
      const w = Ie.begin(), b = {
        ...ma(We.value, o.value.schema_generation, te.value),
        schemaChanges: Vt.value,
        initialConfigs: tt(B.value),
        activeConfigs: tt(Object.fromEntries(Object.entries(te.value).filter(([U]) => o.value?.plugins.some((le) => le.plugin === U && le.active) && !We.value.remove?.plugins?.includes(U))))
      };
      ie.value = !0, N.value = void 0;
      try {
        const U = b.schemaChanges ? await ye.planSchema(i.catalogId, b.declaration, b.generation, b.initialConfigs) : { generation: b.generation, class: "configuration", changes: [], refused: [] };
        if (!Ie.current(w) || !b.matches(We.value, o.value.schema_generation, te.value) || !Ne.value) return;
        Qe.value = b, pt.value = !1, ce.value = U, Ze.value = !0, await qe(), Bt.value?.focus();
      } catch (U) {
        if (!Ie.current(w)) return;
        jt(U, "Could not review the change."), Ae(), await qe(), S.value?.$el.focus();
      } finally {
        Ie.current(w) && (ie.value = !1);
      }
    }
    async function Pl() {
      if (!o.value || !bt.value || !Ue.value || !Mt.value || !Qe.value) return;
      const w = i.catalogId, b = Ie.begin(), U = Qe.value, le = () => w === i.catalogId && Ie.current(b);
      ie.value = !0, N.value = void 0, x.value = "";
      let re = !1;
      try {
        if (U.schemaChanges) {
          const ue = await ye.applySchema(w, U.declaration, U.generation, U.initialConfigs);
          if (!le()) return;
          const ge = await Xe(!0, !0);
          if (!le() || (n("applied", ue.generation), !ge)) return;
        }
        try {
          for (const [ue, ge] of Object.entries(U.activeConfigs)) {
            if (await ye.configurePlugin(w, ue, ge), !le()) return;
            re = !0, delete te.value[ue];
          }
        } finally {
          re && le() && await ft(!0);
        }
        if (!le() || N.value) return;
        Ce.value = void 0, x.value = "Catalog changes applied.";
      } catch (ue) {
        if (!le()) return;
        Ae(), jt(ue, "Could not apply the change."), await qe(), S.value?.$el.focus();
      } finally {
        Ie.current(b) && (ie.value = !1);
      }
    }
    async function Tl() {
      Ue.value && !await lt.confirm({
        header: "Leave this catalog?",
        message: "Your unsaved catalog changes will be discarded.",
        acceptLabel: "Discard and open settings",
        rejectLabel: "Keep editing"
      }) || (Ot(), L.value = !1, lt.navigate("/system/settings"));
    }
    function Ae() {
      Ze.value = !1, Qe.value = null;
    }
    function Qt() {
      L.value = !1, Ne.value = !0;
    }
    function Ot() {
      M.value = void 0, te.value = {}, Te.value = !1, Ye.value++, Ce.value = void 0, Ne.value = !0, o.value && (T.value = tt(o.value.declaration)), ae.value = {}, Ae(), x.value = "";
    }
    function et(w, b) {
      const U = ae.value[w] ?? [];
      U.includes(b) || (ae.value = { ...ae.value, [w]: [...U, b] });
    }
    return (w, b) => (e(), s("section", {
      class: je(["pim-builder", { embedded: l.embedded }])
    }, [
      t("div", mr, [
        q.value || o.value && j.value ? (e(), A(na, {
          key: 0,
          ref_key: "rail",
          ref: X,
          label: "Catalog settings sections",
          value: y.value,
          groups: V.value,
          "leading-item": q.value,
          "onUpdate:value": D
        }, null, 8, ["value", "groups", "leading-item"])) : u("", !0),
        t("div", pr, [
          t("section", {
            ref_key: "content",
            ref: _,
            class: "kx-main-scroll",
            "aria-label": y.value,
            tabindex: "-1"
          }, [
            o.value && j.value ? (e(), A(os, {
              key: 0,
              title: y.value,
              description: Ol[y.value]
            }, xe({ _: 2 }, [
              W.value && Ue.value ? {
                name: "actions",
                fn: $(() => [
                  k(ds, {
                    busy: ie.value,
                    "review-disabled": !bt.value || !Ne.value || F.value,
                    onDiscard: Ot,
                    onReview: Zt
                  }, null, 8, ["busy", "review-disabled"])
                ]),
                key: "0"
              } : void 0
            ]), 1032, ["title", "description"])) : u("", !0),
            t("div", fr, [
              N.value ? (e(), A(mt, {
                key: 0,
                ref_key: "errorPanel",
                ref: S,
                error: N.value,
                tabindex: "-1"
              }, {
                default: $(() => [
                  F.value ? (e(), A(a(Z), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    disabled: ie.value,
                    onClick: Rl
                  }, {
                    default: $(() => [...b[15] || (b[15] = [
                      ee("Reload settings", -1)
                    ])]),
                    _: 1
                  }, 8, ["disabled"])) : !o.value || !j.value ? (e(), A(a(Z), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: b[0] || (b[0] = (U) => Xe())
                  }, {
                    default: $(() => [...b[16] || (b[16] = [
                      ee("Retry", -1)
                    ])]),
                    _: 1
                  })) : u("", !0)
                ]),
                _: 1
              }, 8, ["error"])) : u("", !0),
              x.value ? (e(), A(a(Se), {
                key: 1,
                severity: "success",
                role: "status"
              }, {
                default: $(() => [
                  ee(g(x.value), 1)
                ]),
                _: 1
              })) : u("", !0),
              o.value?.rebuilding && y.value === "Overview" ? (e(), A(a(Se), {
                key: 2,
                severity: "info",
                role: "status"
              }, {
                default: $(() => [...b[17] || (b[17] = [
                  ee("Updating product readiness", -1)
                ])]),
                _: 1
              })) : u("", !0),
              $t.value && (!o.value || !j.value) ? (e(), s("div", br, "Loading catalog settings…")) : o.value && j.value ? (e(), s("fieldset", {
                key: 4,
                class: "pim-editor-surface",
                disabled: ie.value,
                inert: ie.value
              }, [
                W.value ? u("", !0) : (e(), A(a(Se), {
                  key: 0,
                  severity: "info"
                }, {
                  default: $(() => [...b[18] || (b[18] = [
                    ee("You can view this catalog’s settings.", -1)
                  ])]),
                  _: 1
                })),
                r.value !== "Plugins" ? (e(), s("div", {
                  key: y.value,
                  class: "pim-ia-content"
                }, [
                  M.value && y.value === Y.value ? (e(), s("div", yr, [
                    t("div", null, [
                      M.value.from === "Channels" ? (e(), s("p", hr, "Open the family that defines what products need before release, then add a release requirement.")) : (e(), s("p", kr, "Add a field with a single value and no dimensions, such as Integer. When you return, select its group under Field groups."))
                    ]),
                    k(a(Z), {
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      onClick: E
                    }, {
                      default: $(() => [
                        k(a(oe), {
                          icon: "tabler:arrow-left",
                          "aria-hidden": "true"
                        }),
                        ee(" Back to " + g(a(J)(M.value.id)), 1)
                      ]),
                      _: 1
                    })
                  ])) : u("", !0),
                  r.value === "General" && y.value === "History" ? (e(), A(as, {
                    key: 1,
                    "catalog-id": l.catalogId,
                    "can-resolve-actors": W.value
                  }, null, 8, ["catalog-id", "can-resolve-actors"])) : r.value === "General" ? (e(), s(Q, { key: 2 }, [
                    t("div", _r, [
                      (e(!0), s(Q, null, se(jl.value, (U) => (e(), s("section", {
                        key: U.section,
                        class: "kx-card pim-overview-card"
                      }, [
                        t("span", wr, [
                          k(a(oe), {
                            icon: U.icon,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"])
                        ]),
                        t("div", $r, [
                          t("h3", Cr, g(U.label), 1),
                          t("p", xr, g(U.summary), 1)
                        ]),
                        U.detail ? (e(), s("p", Vr, g(U.detail), 1)) : u("", !0),
                        t("div", Sr, [
                          k(a(Z), {
                            type: "button",
                            text: "",
                            class: "pim-overview-action",
                            onClick: (le) => be(U.section)
                          }, {
                            default: $(() => [
                              ee(g(U.section === "Products" ? Vl.value && _e.value ? "Set up products" : "View families" : "View " + U.section.toLowerCase()) + " ", 1),
                              k(a(oe), {
                                icon: "tabler:arrow-right",
                                "aria-hidden": "true"
                              })
                            ]),
                            _: 2
                          }, 1032, ["onClick"]),
                          U.section === "Channels" ? (e(), A(a(Z), {
                            key: 0,
                            type: "button",
                            text: "",
                            class: "pim-overview-action",
                            onClick: b[1] || (b[1] = (le) => be("Channels", "Sources"))
                          }, {
                            default: $(() => [
                              ee(g(_e.value ? "Manage sources" : "View sources") + " ", 1),
                              k(a(oe), {
                                icon: "tabler:arrow-right",
                                "aria-hidden": "true"
                              })
                            ]),
                            _: 1
                          })) : u("", !0)
                        ])
                      ]))), 128))
                    ]),
                    k(Be, { label: "Advanced" }, {
                      default: $(() => [
                        t("div", jr, [
                          W.value ? (e(), s("div", Or, [
                            b[19] || (b[19] = t("div", null, [
                              t("h3", null, "Application defaults"),
                              t("p", null, "Review the audit, retention and processing settings this catalog inherits.")
                            ], -1)),
                            k(a(Z), {
                              label: "View defaults",
                              severity: "secondary",
                              outlined: "",
                              onClick: b[2] || (b[2] = (U) => de("defaults"))
                            })
                          ])) : u("", !0),
                          t("div", Ur, [
                            b[20] || (b[20] = t("div", null, [
                              t("h3", null, "Technical schema"),
                              t("p", null, "Inspect the complete definition, including integration keys and settings used by installed extensions.")
                            ], -1)),
                            k(a(Z), {
                              label: "Open declaration",
                              severity: "secondary",
                              outlined: "",
                              onClick: b[3] || (b[3] = (U) => de("declaration"))
                            })
                          ])
                        ])
                      ]),
                      _: 1
                    })
                  ], 64)) : r.value === "Products" ? (e(), s(Q, { key: 3 }, [
                    y.value === "Families" ? (e(), A(eo, {
                      key: 0,
                      draft: T.value,
                      schema: o.value,
                      options: j.value,
                      onRemove: et,
                      onFields: G,
                      onVariantField: h
                    }, null, 8, ["draft", "schema", "options"])) : y.value === "Fields" ? (e(), A(Li, {
                      key: 1,
                      family: I.value,
                      "onUpdate:family": b[4] || (b[4] = (U) => I.value = U),
                      draft: T.value,
                      schema: o.value,
                      options: j.value,
                      onRemove: et,
                      onLayout: b[5] || (b[5] = (U) => be("Products", "Form layout"))
                    }, null, 8, ["family", "draft", "schema", "options"])) : (e(), A(qa, {
                      key: 2,
                      draft: T.value,
                      schema: o.value,
                      types: j.value.types,
                      onFamilies: b[6] || (b[6] = (U) => be("Products", "Families"))
                    }, null, 8, ["draft", "schema", "types"]))
                  ], 64)) : r.value === "Values" ? (e(), s(Q, { key: 4 }, [
                    y.value === "Dimensions" ? (e(), A(Xi, {
                      key: 0,
                      draft: T.value,
                      schema: o.value,
                      onRemove: et
                    }, null, 8, ["draft", "schema"])) : (e(), A(kn, {
                      key: 1,
                      "catalog-id": l.catalogId,
                      draft: T.value,
                      schema: o.value,
                      onRemove: et
                    }, null, 8, ["catalog-id", "draft", "schema"]))
                  ], 64)) : r.value === "Channels" ? (e(), A(zo, {
                    key: 5,
                    "catalog-id": l.catalogId,
                    draft: T.value,
                    schema: o.value,
                    view: y.value === "Sources" ? "sources" : "channels",
                    onRemove: et,
                    onRequirements: f
                  }, null, 8, ["catalog-id", "draft", "schema", "view"])) : r.value === "Access" ? (e(), A(ca, {
                    key: 6,
                    "catalog-id": l.catalogId,
                    title: l.title || "Catalog",
                    access: o.value.access
                  }, null, 8, ["catalog-id", "title", "access"])) : u("", !0)
                ])) : u("", !0),
                r.value === "Plugins" || Te.value ? qt((e(), s("div", Ar, [
                  (e(), A(Kd, {
                    key: Ye.value,
                    ref_key: "pluginEditor",
                    ref: De,
                    draft: T.value,
                    schema: o.value,
                    options: j.value,
                    "plugin-configs": te.value,
                    refusal: Ce.value,
                    stale: F.value,
                    onRemove: et,
                    onReset: a(_l),
                    onClearRefusal: b[7] || (b[7] = (U) => Ce.value = void 0),
                    onInvalidDraft: b[8] || (b[8] = (U) => Te.value = U),
                    onRefresh: b[9] || (b[9] = (U) => a(ft)(!0)),
                    onResume: a(wl),
                    onReview: Zt,
                    onClearShellBinding: a($l)
                  }, null, 8, ["draft", "schema", "options", "plugin-configs", "refusal", "stale", "onReset", "onResume", "onClearShellBinding"]))
                ], 512)), [
                  [Dt, r.value === "Plugins"]
                ]) : u("", !0),
                K.value ? (e(), A(_t, {
                  key: 3,
                  visible: L.value,
                  label: K.value === "defaults" ? "Application defaults" : "Technical schema",
                  onClose: Qt,
                  onClosed: b[12] || (b[12] = (U) => K.value = void 0)
                }, {
                  default: $(() => [
                    t("div", Rr, [
                      t("header", Pr, [
                        t("h2", null, g(K.value === "defaults" ? "Application defaults" : "Technical schema"), 1),
                        k(a(Z), {
                          type: "button",
                          "aria-label": "Close",
                          text: "",
                          severity: "secondary",
                          onClick: Qt
                        }, {
                          default: $(() => [
                            k(a(oe), {
                              icon: "tabler:x",
                              "aria-hidden": "true"
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      K.value === "defaults" ? (e(), s(Q, { key: 0 }, [
                        b[21] || (b[21] = t("p", { class: "muted" }, "These settings apply across the application. Catalogs with an explicit override keep their chosen value.", -1)),
                        k(nr, {
                          "catalog-id": l.catalogId,
                          draft: T.value,
                          disabled: !W.value,
                          "defaults-only": ""
                        }, null, 8, ["catalog-id", "draft", "disabled"]),
                        W.value ? (e(), s("div", Tr, [
                          k(a(Z), {
                            type: "button",
                            label: "Open application settings",
                            severity: "secondary",
                            outlined: "",
                            onClick: Tl
                          })
                        ])) : u("", !0)
                      ], 64)) : (e(), A(cr, {
                        key: 1,
                        draft: T.value,
                        readonly: !_e.value,
                        onReplace: b[10] || (b[10] = (U) => T.value = U),
                        onValidity: b[11] || (b[11] = (U) => {
                          Ne.value = U, Ae();
                        })
                      }, null, 8, ["draft", "readonly"]))
                    ])
                  ]),
                  _: 1
                }, 8, ["visible", "label"])) : u("", !0)
              ], 8, gr)) : u("", !0),
              k(_t, {
                class: "pim-review-dialog",
                visible: Ze.value,
                busy: ie.value,
                label: "Review changes",
                onClose: Ae,
                onClosed: b[14] || (b[14] = (U) => ce.value = null)
              }, {
                default: $(() => [
                  ce.value ? (e(), s("section", {
                    key: 0,
                    class: "pim-ia-dialog pim-plan",
                    "aria-labelledby": a(vt)
                  }, [
                    t("header", qr, [
                      t("div", null, [
                        t("h2", {
                          id: a(vt),
                          ref_key: "reviewHeading",
                          ref: Bt,
                          tabindex: "-1",
                          autofocus: ""
                        }, "Review changes", 8, Dr),
                        t("p", null, "Check what will happen when you apply this draft to " + g(l.title || "the catalog") + ".", 1)
                      ]),
                      k(a(Z), {
                        type: "button",
                        "aria-label": "Close review",
                        disabled: ie.value,
                        text: "",
                        severity: "secondary",
                        onClick: Ae
                      }, {
                        default: $(() => [
                          k(a(oe), {
                            icon: "tabler:x",
                            "aria-hidden": "true"
                          })
                        ]),
                        _: 1
                      }, 8, ["disabled"])
                    ]),
                    t("div", Nr, [
                      t("h3", null, g(ce.value.class === "configuration" ? "Plugin configuration" : yl[ce.value.class] || "Catalog changes"), 1),
                      ce.value.class === "configuration" ? (e(), s("p", Fr, "These settings will apply to the enabled plugins in this catalog.")) : ce.value.class === "unchanged" ? (e(), s("p", zr, "The catalog already matches this draft.")) : ce.value.class === "initial" ? (e(), s("p", Br, "Product editors will use these settings for new products.")) : ce.value.class === "cosmetic" ? (e(), s("p", Mr, "Catalog settings will update. Stored product values are kept.")) : ce.value.class === "additive" ? (e(), s("p", Lr, "The new options become available. Existing product values are kept.")) : ce.value.class === "semantic" ? (e(), s("p", Er, "Applying changes can recalculate product values or release readiness across this catalog.")) : ce.value.class === "refused" ? (e(), A(a(Se), {
                        key: 6,
                        severity: "error"
                      }, {
                        default: $(() => [
                          b[22] || (b[22] = ee(" These changes can’t be applied. ", -1)),
                          ce.value.migration && ce.value.refused.some((U) => o.value?.attributes[U.code]) ? (e(), s("span", Wr, " To change how a field stores values, add a new field and copy the existing values into it. Then remove the original field and give the new field its name. ")) : u("", !0)
                        ]),
                        _: 1
                      })) : u("", !0)
                    ]),
                    Lt.value.length || Gt.value.length ? (e(), s("ul", Hr, [
                      (e(!0), s(Q, null, se(Lt.value, (U, le) => (e(), s("li", { key: le }, [
                        U.class === "refused" ? (e(), A(a(we), {
                          key: 0,
                          class: "kx-tag-sm small",
                          severity: "danger"
                        }, {
                          default: $(() => [...b[23] || (b[23] = [
                            ee("Blocked", -1)
                          ])]),
                          _: 1
                        })) : u("", !0),
                        U.code ? (e(), s("strong", Jr, g(Ul(U.code)), 1)) : u("", !0),
                        t("span", null, g(Al(U.what)), 1)
                      ]))), 128)),
                      (e(!0), s(Q, null, se(Gt.value, (U) => (e(), s("li", {
                        key: U.subject + U.effect
                      }, [
                        t("strong", null, g(U.subject), 1),
                        t("span", null, g(U.effect), 1)
                      ]))), 128))
                    ])) : u("", !0),
                    Yt.value.length ? (e(), s("ul", Kr, [
                      (e(!0), s(Q, null, se(Yt.value, (U) => (e(), s("li", {
                        key: U.id
                      }, [
                        t("strong", null, g(U.title), 1),
                        t("div", null, [
                          (e(!0), s(Q, null, se(U.fields, (le, re) => (e(), s("p", { key: re }, g(le), 1))), 128))
                        ])
                      ]))), 128))
                    ])) : u("", !0),
                    St.value.length ? (e(), s("div", Gr, [
                      b[24] || (b[24] = t("h3", null, "Permanent changes", -1)),
                      (e(!0), s(Q, null, se(St.value, (U) => (e(), s("p", { key: U }, g(U), 1))), 128)),
                      ce.value.class !== "refused" ? (e(), s("div", Yr, [
                        k(a(Zl), {
                          modelValue: pt.value,
                          "onUpdate:modelValue": b[13] || (b[13] = (U) => pt.value = U),
                          "input-id": a(vt) + "-acknowledge",
                          binary: "",
                          disabled: ie.value
                        }, null, 8, ["modelValue", "input-id", "disabled"]),
                        t("label", {
                          for: a(vt) + "-acknowledge"
                        }, "I understand the effects of these removals", 8, Zr)
                      ])) : u("", !0)
                    ])) : u("", !0),
                    t("footer", Qr, [
                      k(a(Z), {
                        type: "button",
                        label: "Back to editing",
                        severity: "secondary",
                        outlined: "",
                        disabled: ie.value,
                        onClick: Ae
                      }, null, 8, ["disabled"]),
                      bt.value && ce.value.class !== "refused" ? (e(), A(a(Z), {
                        key: 0,
                        disabled: !Ue.value || ie.value || !Mt.value,
                        loading: ie.value,
                        onClick: Pl
                      }, {
                        default: $(() => [
                          ee(g(y.value === "Form layout" ? "Apply layout" : "Apply changes"), 1)
                        ]),
                        _: 1
                      }, 8, ["disabled", "loading"])) : u("", !0)
                    ])
                  ], 8, Ir)) : u("", !0)
                ]),
                _: 1
              }, 8, ["visible", "busy"])
            ])
          ], 8, vr)
        ])
      ])
    ], 2));
  }
}), eu = /* @__PURE__ */ pe({
  __name: "SettingsApp",
  setup(l) {
    const p = ql(), i = Dl(), n = H(), d = z(() => p.value.catalogId ?? ""), v = Ke();
    async function m() {
      const y = v.begin(), I = d.value;
      try {
        const M = await ye.catalogSummary(I);
        v.current(y) && (n.value = M);
      } catch {
        v.current(y) && (n.value = void 0);
      }
    }
    fe(d, () => {
      n.value = void 0, m();
    }), ct(m), Ge(() => {
      v.begin();
    });
    function r() {
      p.value.embedded ? i("open-catalog-picker", {}) : i("navigate", { route: "" });
    }
    return (y, I) => d.value ? (e(), A(Xr, {
      key: d.value,
      "catalog-id": d.value,
      title: n.value?.title || "Catalog",
      catalog: n.value,
      embedded: a(p).embedded,
      "focus-back": a(p).focusBack,
      route: a(p).route,
      onNavigate: I[0] || (I[0] = (M) => a(i)("navigate", { route: M })),
      "back-label": a(p).embedded ? "Back to catalogs" : "Back to catalog settings",
      onBack: r,
      onDirtyChanged: I[1] || (I[1] = (M) => a(i)("dirty-change", { dirty: M }))
    }, null, 8, ["catalog-id", "title", "catalog", "embedded", "focus-back", "route", "back-label"])) : u("", !0);
  }
}), gu = { rootComponent: eu, plugins: [Nl] };
export {
  gu as config
};
