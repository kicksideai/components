import { u as ct, a as Fl, b as zl, P as Bl } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as ce, computed as N, ref as J, watch as be, openBlock as e, createBlock as R, resolveDynamicComponent as dl, normalizeProps as Ml, guardReactiveProps as Ll, createSlots as xe, withCtx as x, createElementVNode as t, normalizeClass as Oe, createElementBlock as s, Fragment as X, renderList as se, toDisplayString as g, createCommentVNode as r, unref as a, renderSlot as we, onUnmounted as Ze, createVNode as k, createStaticVNode as El, createTextVNode as te, withModifiers as Le, normalizeStyle as Rt, useId as Ue, withKeys as dt, nextTick as Ne, provide as rl, inject as Pt, useModel as Dt, Transition as ul, withDirectives as Nt, vShow as Ft, mergeModels as _t, onBeforeUnmount as Wl, toRaw as Hl, onMounted as Jl, useSlots as Kl, mergeProps as Gl } from "vue";
import { d as Yl, e as cl, r as Ye, f as Zl, b as mt, p as he, c as Be, a as Me, _ as wt, g as Ql, S as Xl } from "./NativeDialog.vue_vue_type_script_setup_true_lang-Cq9w1-rE.js";
import { Icon as ie } from "@iconify/vue";
import Ce from "primevue/tag";
import Q from "primevue/button";
import ea from "primevue/checkbox";
import je from "primevue/message";
import { api as ml, on as pl, host as lt, loadByTagName as ta } from "@wippy-fe/proxy";
import zt from "primevue/selectbutton";
import at from "primevue/inputtext";
import vl from "primevue/multiselect";
import rt from "primevue/toggleswitch";
import Se from "primevue/select";
import la from "primevue/inputnumber";
import aa from "primevue/textarea";
const sa = ["aria-label"], ia = {
  key: 0,
  class: "kx-settings-rail-group"
}, na = ["aria-current", "onClick"], oa = { class: "kx-settings-rail-label" }, da = /* @__PURE__ */ ce({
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
    const u = l, i = N(() => u.leadingItem ? [{ items: [u.leadingItem] }, ...u.groups] : u.groups), n = J(), o = N(() => i.value.some((c) => c.items.some((m) => m.value === u.value)));
    be([n, o, () => u.value], () => {
      n.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { flush: "post" });
    function v(c) {
      const m = [...c.currentTarget.querySelectorAll(".kx-settings-rail-item")], w = m.indexOf(c.target);
      if (w < 0) return;
      let j;
      switch (c.key) {
        case "ArrowDown":
        case "ArrowRight":
          j = (w + 1) % m.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          j = (w + m.length - 1) % m.length;
          break;
        case "Home":
          j = 0;
          break;
        case "End":
          j = m.length - 1;
          break;
        default:
          return;
      }
      c.preventDefault(), m[j]?.focus();
    }
    return (c, m) => (e(), R(dl(l.title ? Yl : "div"), Ml(Ll(l.title ? { title: l.title, count: l.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), xe({
      default: x(() => [
        t("nav", {
          ref_key: "rail",
          ref: n,
          class: Oe(["kx-settings-rail", { "kx-settings-rail-framed": l.title }]),
          "aria-label": l.label,
          onKeydown: v
        }, [
          (e(!0), s(X, null, se(i.value, (w, j) => (e(), s("div", {
            key: w.items[0]?.value ?? j,
            class: Oe(["kx-settings-rail-section", { "kx-settings-rail-leading": l.leadingItem && j === 0 }])
          }, [
            w.heading ? (e(), s("div", ia, g(w.heading), 1)) : r("", !0),
            (e(!0), s(X, null, se(w.items, (W) => (e(), s("button", {
              key: W.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": W.value === l.value ? "true" : void 0,
              onClick: (H) => c.$emit("update:value", W.value)
            }, [
              W.icon ? (e(), R(a(ie), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: W.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : r("", !0),
              t("span", oa, g(W.label), 1)
            ], 8, na))), 128))
          ], 2))), 128))
        ], 42, sa)
      ]),
      _: 2
    }, [
      l.title && c.$slots.actions ? {
        name: "actions",
        fn: x(() => [
          we(c.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), ra = { class: "pim-stack" }, ua = { class: "form pim-access-card pim-ia-action" }, ca = { class: "pim-access-summary" }, ma = ["config"], pa = /* @__PURE__ */ ce({
  __name: "CatalogShare",
  props: {
    catalogId: {},
    title: {},
    access: {}
  },
  setup(l) {
    const u = l, i = J(!1), n = J(!1), o = J(""), v = J(), c = J(!1), m = Ye(), w = N(() => "/api/v1/component-access/grants/" + encodeURIComponent(u.catalogId)), j = N(() => JSON.stringify({
      resource_id: u.catalogId,
      title: u.title,
      access_url: w.value,
      share_url: "/api/v1/component-access/share/" + encodeURIComponent(u.catalogId)
    })), W = N(() => {
      if (!u.access.admin) return "Only catalog administrators can manage sharing.";
      if (!v.value) return c.value ? "Member counts are unavailable." : "Loading members…";
      const { people: B, groups: _ } = v.value;
      return B + (B === 1 ? " person" : " people") + " and " + _ + (_ === 1 ? " group" : " groups") + " with direct access";
    });
    async function H() {
      if (!u.access.admin) return;
      const B = m.begin();
      c.value = !1;
      try {
        const { data: _ } = await ml.get(w.value);
        if (!m.current(B)) return;
        if (!_?.success || !Array.isArray(_.access)) throw new Error("Grants unavailable");
        const O = _.access.filter((d) => d.subject_type === "group").length;
        v.value = { people: _.access.length - O, groups: O };
      } catch {
        m.current(B) && (v.value = void 0, c.value = !0);
      }
    }
    ct(H), Ze(() => {
      m.begin();
    });
    async function Y() {
      n.value = !0, o.value = "", await cl("kickside-share") ? i.value = !0 : o.value = "Could not open sharing. Try again.", n.value = !1;
    }
    return (B, _) => (e(), s("div", ra, [
      t("section", ua, [
        t("div", null, [
          _[1] || (_[1] = t("h3", null, "Members and sharing", -1)),
          t("p", ca, g(W.value), 1)
        ]),
        l.access.admin ? (e(), R(a(Q), {
          key: 0,
          type: "button",
          label: "Share catalog",
          loading: n.value,
          onClick: Y
        }, {
          icon: x(() => [
            k(a(ie), {
              icon: "tabler:share",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : r("", !0),
        c.value ? (e(), R(a(Q), {
          key: 1,
          type: "button",
          label: "Reload member counts",
          severity: "secondary",
          text: "",
          onClick: H
        })) : r("", !0)
      ]),
      _[2] || (_[2] = El('<section class="form pim-access-card pim-stack" aria-labelledby="pim-access-roles-heading"><h3 id="pim-access-roles-heading">What members can do</h3><dl class="pim-access-roles"><div><dt>Read</dt><dd>View products and their details.</dd></div><div><dt>Write</dt><dd>Create products and update their values.</dd></div><div><dt>Delete</dt><dd>Move products to trash.</dd></div><div><dt>Admin</dt><dd>Manage catalog settings and who has access.</dd></div></dl></section>', 1)),
      i.value ? (e(), s("kickside-share", {
        key: 0,
        config: j.value,
        onClose: _[0] || (_[0] = (O) => i.value = !1),
        onChanged: H
      }, null, 40, ma)) : r("", !0),
      o.value ? (e(), R(a(je), {
        key: 1,
        severity: "error",
        role: "alert"
      }, {
        default: x(() => [
          te(g(o.value), 1)
        ]),
        _: 1
      })) : r("", !0)
    ]));
  }
});
function We(l) {
  return l?.access.admin === !0 && l.can_edit_schema === !0;
}
function va(l, u, i = {}) {
  const n = JSON.stringify(l), o = JSON.stringify(i);
  return {
    declaration: JSON.parse(n),
    generation: u,
    pluginConfigs: JSON.parse(o),
    matches: (v, c, m = {}) => u === c && n === JSON.stringify(v) && o === JSON.stringify(m)
  };
}
function ll(l, u) {
  const i = {};
  for (const [n, o] of Object.entries(u)) {
    const v = o.filter((c) => n === "plugins" ? !l.plugins?.some((m) => m.use === c) : n === "scopes" ? !l.scopes?.includes(c) : n === "attributes" ? !l.aspects?.some((m) => m.attributes?.some((w) => m.namespace + "." + w.code === c)) : n === "aspects" ? !l.aspects?.some((m) => m.namespace === c) : n === "dimensions" ? !l.dimensions?.some((m) => m.name === c) : n === "vocabularies" || n === "families" ? !l[n]?.some((m) => m.code === c) : !l[n]?.some((m) => m.id === c));
    v.length && (i[n] = v);
  }
  return i;
}
const al = (l) => !!l && typeof l == "object" && !Array.isArray(l), pe = ["string"], fl = { "*": "string" }, fa = { id: "number", code: "string!", type: "string!", scope: pe, cardinality: "string", index: "string", index_contexts: [fl], unique: "boolean", vocabulary: "string", default: "json", config: "object", width: "string" }, ba = {
  dimensions: [{ name: "string!", members: pe, fallback: { "*": pe } }],
  vocabularies: [{ code: "string!", hierarchical: "boolean" }],
  aspects: [{ namespace: "string!", write: { sources: pe }, attributes: [fa] }],
  families: [{ code: "string!", aspects: pe, variation: [{ axes: pe, own: pe }], requirements: [{ id: "string!", context: fl, require: pe, authored: pe }], checks: [{ check: "string!", reads: pe, cost: "string", config: "object", enforce: "string" }] }],
  sources: [{ id: "string!", ordering: "string", writes: pe, principals: pe, audit: "boolean" }],
  channels: [{ id: "string!", requirements: pe, families: pe }],
  plugins: [{ use: "string!", schema: "json" }],
  scopes: pe,
  policy: { "*": "policy" },
  remove: { dimensions: pe, vocabularies: pe, aspects: pe, families: pe, sources: pe, channels: pe, attributes: pe, scopes: pe, plugins: pe }
};
function Tt(l, u, i) {
  if (typeof u == "string") {
    const n = u.replace("!", "");
    if (!(n === "json" || (n === "object" ? al(l) : n === "policy" ? l === !1 || typeof l == "string" || typeof l == "number" : typeof l === n)) || u.endsWith("!") && (typeof l != "string" || !l.trim())) throw new Error(`${i} has an invalid ${n} value.`);
  } else if (Array.isArray(u)) {
    if (!Array.isArray(l)) throw new Error(`${i} must be an array.`);
    l.forEach((n, o) => Tt(n, u[0], `${i}[${o}]`));
  } else {
    if (!al(l)) throw new Error(`${i} must be an object.`);
    for (const [n, o] of Object.entries(u)) if (typeof o == "string" && o.endsWith("!") && l[n] === void 0) throw new Error(`${i}.${n} is required.`);
    for (const [n, o] of Object.entries(l)) {
      const v = u[n] ?? u["*"];
      if (!v) throw new Error(`${i}.${n} is not an editor field.`);
      Tt(o, v, `${i}.${n}`);
    }
  }
}
function ga(l) {
  const u = JSON.parse(l);
  Tt(u, ba, "Declaration");
  const i = u;
  for (const n of i.dimensions ?? []) n.members ??= [];
  return i;
}
function tt(l) {
  return JSON.parse(JSON.stringify(l));
}
const sl = /^[a-z][a-z0-9_]*$/;
function ya(l) {
  return l.trim().normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
}
function Ge(l, u, i) {
  i.length ? l[u] = i : delete l[u];
}
function ht(l, u, i) {
  if (i < 0 || i >= l.length || u === i) return;
  const [n] = l.splice(u, 1);
  l.splice(i, 0, n);
}
function ue(l, u) {
  return !l || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(l) ? u : l;
}
function ot(l) {
  return l ? ue(l.title, "Field type") : "Unknown type";
}
async function bl(l, u) {
  const i = [...new Set(u)].map((o) => ({ type: "user", id: o }));
  if (!i.length) return {};
  const n = await Zl(`/api/v1/pim-admin/catalogs/${encodeURIComponent(l)}/principal_labels`, { refs: i }, "People");
  return Object.fromEntries((n.principals ?? []).map((o) => [o.id, ue(o.label, "Person")]));
}
const kt = [
  { value: "quarter", label: "¼", span: 3 },
  { value: "third", label: "⅓", span: 4 },
  { value: "half", label: "½", span: 6 },
  { value: "full", label: "1", span: 12 }
];
function It(l, u, i) {
  return i.width ?? l.attributes[u + "." + i.code]?.width ?? "half";
}
const ha = (l) => new Date(l).toLocaleString();
function qt(l) {
  const u = Math.abs(l.m).toString(), i = l.m < 0 ? "-" : "";
  if (l.e >= 0) return i + u + "0".repeat(l.e);
  const n = -l.e, o = u.padStart(n + 1, "0");
  return i + o.slice(0, o.length - n) + "." + o.slice(o.length - n);
}
function K(l) {
  const i = (l.includes(".") ? l.slice(l.indexOf(".") + 1) : l).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return i ? i[0].toUpperCase() + i.slice(1) : l;
}
function $t(l, u) {
  const i = l.properties;
  return ue(i?.[u]?.title, ue(K(u), "This setting"));
}
function Ke(l) {
  return l.labels.en ?? Object.values(l.labels)[0] ?? l.code;
}
function gl(l) {
  const u = /* @__PURE__ */ new Map();
  for (const i of l ?? [])
    if (i.code !== "generic")
      for (const n of i.aspects ?? []) {
        const o = u.get(n) ?? [];
        o.push(K(i.code)), u.set(n, o);
      }
  return new Map([...u].map(([i, n]) => [i, "Used by " + n.join(", ")]));
}
function ut(l, u) {
  if (l == null) return "";
  const i = (n) => {
    if (n == null) return "";
    if (typeof n == "object" && "ref" in n) {
      const o = n;
      if (o.ref[0] === "term") {
        const v = o.ref[1].slice(o.ref[1].indexOf(":") + 1), c = o.ref[1].slice(0, o.ref[1].indexOf(":")), m = u?.[c]?.find((w) => w.code === v);
        return m ? Ke(m) : v;
      }
      return "Linked " + K(o.ref[0]).toLocaleLowerCase();
    }
    if (typeof n == "object" && "v" in n) {
      const o = n;
      return qt(o.v) + " " + o.u;
    }
    return typeof n == "object" && "m" in n ? qt(n) : typeof n == "boolean" ? n ? "Yes" : "No" : typeof n == "object" ? JSON.stringify(n) : ue(String(n), "Linked record");
  };
  return Array.isArray(l) ? l.map(i).join(", ") : i(l);
}
function ka(l, u, i) {
  const n = ut(u), o = ut(i);
  return !o && n ? `${l} cleared (was ${n})` : n ? `${l}: ${n} → ${o}` : `${l} set to ${o}`;
}
const _a = { class: "pim-table form pim-layout" }, wa = {
  key: 0,
  class: "pim-layout-help muted"
}, $a = {
  key: 1,
  class: "kx-empty"
}, Ca = { class: "pim-aspect-head pim-list-header" }, xa = { class: "muted small" }, Va = ["draggable", "onDragstart", "onDragover", "onDrop"], Sa = { class: "pim-lcard-top" }, ja = {
  key: 0,
  class: "pim-grip",
  "aria-hidden": "true"
}, Oa = { class: "pim-lcard-name" }, Ua = { class: "pim-lcard-type" }, Aa = {
  key: 1,
  class: "pim-lcard-move"
}, Ra = { class: "pim-aspect-head" }, Pa = { class: "muted small" }, Ta = { class: "pim-canvas" }, Ia = { class: "pim-lcard-top" }, qa = { class: "pim-lcard-name" }, Da = { class: "pim-lcard-type" }, Na = /* @__PURE__ */ ce({
  __name: "LayoutEditor",
  props: {
    draft: {},
    schema: {},
    types: {}
  },
  emits: ["families"],
  setup(l, { emit: u }) {
    const i = l, n = u, o = N(() => We(i.schema)), v = N(() => i.draft?.aspects ?? []), c = N(() => new Map(i.types.map((d) => [d.id, ot(d)]))), m = N(() => gl(i.draft.families)), w = N(() => {
      if (!i.schema) return [];
      const d = new Set((i.draft?.aspects ?? []).map((U) => U.namespace)), V = /* @__PURE__ */ new Map();
      for (const [U, S] of Object.entries(i.schema.attributes)) {
        const I = U.split(".")[0];
        d.has(I) || !S.plugin || (V.has(I) || V.set(I, { aspect: I, plugin: S.plugin, codes: [] }), V.get(I).codes.push(U));
      }
      return [...V.values()];
    });
    function j(d, V) {
      return kt.find((U) => U.value === It(i.schema, d, V))?.span ?? 6;
    }
    const W = J(null), H = J(null);
    function Y(d, V, U) {
      o.value && (W.value = { ns: d, index: V }, U.dataTransfer?.setData("text/plain", d + ":" + V), U.dataTransfer && (U.dataTransfer.effectAllowed = "move"));
    }
    function B(d, V, U) {
      !W.value || W.value.ns !== d || (U.preventDefault(), H.value = { ns: d, index: V });
    }
    function _(d, V) {
      o.value && W.value?.ns === d.namespace && ht(d.attributes ?? [], W.value.index, V), W.value = null, H.value = null;
    }
    function O() {
      W.value = null, H.value = null;
    }
    return (d, V) => (e(), s("div", _a, [
      o.value ? (e(), s("p", wa, "Arrange fields within each group and choose their widths. Review changes before applying the layout.")) : r("", !0),
      v.value.length === 0 ? (e(), s("div", $a, [
        V[2] || (V[2] = te("This catalog has no field groups yet.", -1)),
        o.value ? (e(), s(X, { key: 0 }, [
          te(" Add a field group in Fields.")
        ], 64)) : r("", !0)
      ])) : r("", !0),
      (e(!0), s(X, null, se(v.value, (U) => (e(), s("section", {
        key: U.namespace,
        class: "pim-aspect"
      }, [
        t("header", Ca, [
          t("div", null, [
            t("h3", null, g(a(K)(U.namespace)), 1),
            t("p", xa, g(m.value.get(U.namespace) ?? "No named family uses this group yet."), 1)
          ]),
          o.value && !m.value.has(U.namespace) ? (e(), R(a(Q), {
            key: 0,
            label: "Open families",
            type: "button",
            text: "",
            size: "small",
            onClick: V[0] || (V[0] = (S) => n("families"))
          })) : r("", !0)
        ]),
        t("div", {
          class: "pim-canvas",
          onDragover: V[1] || (V[1] = Le(() => {
          }, ["prevent"]))
        }, [
          (e(!0), s(X, null, se(U.attributes ?? [], (S, I) => (e(), s("div", {
            key: S.code,
            class: Oe(["pim-lcard", { dragging: W.value?.ns === U.namespace && W.value?.index === I, over: H.value?.ns === U.namespace && H.value?.index === I }]),
            style: Rt({ gridColumn: "span " + j(U.namespace, S) }),
            draggable: o.value,
            onDragstart: (ee) => Y(U.namespace, I, ee),
            onDragover: (ee) => B(U.namespace, I, ee),
            onDrop: Le((ee) => _(U, I), ["prevent"]),
            onDragend: O
          }, [
            t("div", Sa, [
              o.value ? (e(), s("span", ja, [
                k(a(ie), { icon: "tabler:grip-vertical" })
              ])) : r("", !0),
              t("span", Oa, g(a(K)(S.code)), 1),
              t("span", Ua, g(c.value.get(S.type) ?? a(ot)(void 0)), 1),
              o.value ? (e(), s("span", Aa, [
                k(a(Q), {
                  type: "button",
                  disabled: I === 0,
                  "aria-label": "Move " + a(K)(S.code) + " earlier",
                  onClick: (ee) => a(ht)(U.attributes ?? [], I, I - 1),
                  class: "kx-iconbtn sm",
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: x(() => [
                    k(a(ie), { icon: "tabler:arrow-left" })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"]),
                k(a(Q), {
                  type: "button",
                  disabled: I === (U.attributes ?? []).length - 1,
                  "aria-label": "Move " + a(K)(S.code) + " later",
                  onClick: (ee) => a(ht)(U.attributes ?? [], I, I + 1),
                  class: "kx-iconbtn sm",
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: x(() => [
                    k(a(ie), { icon: "tabler:arrow-right" })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ])) : r("", !0)
            ]),
            k(a(zt), {
              disabled: !o.value,
              "model-value": a(It)(l.schema, U.namespace, S),
              options: a(kt),
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Width of " + a(K)(S.code),
              "onUpdate:modelValue": (ee) => S.width = ee
            }, null, 8, ["disabled", "model-value", "options", "aria-label", "onUpdate:modelValue"])
          ], 46, Va))), 128))
        ], 32)
      ]))), 128)),
      (e(!0), s(X, null, se(w.value, (U) => (e(), s("section", {
        key: U.aspect,
        class: "pim-aspect"
      }, [
        t("header", Ra, [
          t("div", null, [
            t("h3", null, g(a(K)(U.aspect)), 1),
            t("p", Pa, g(m.value.get(U.aspect) ?? "No named family uses this group yet."), 1)
          ]),
          V[3] || (V[3] = t("span", { class: "muted small" }, "Provided by a plugin", -1))
        ]),
        t("div", Ta, [
          (e(!0), s(X, null, se(U.codes, (S) => (e(), s("div", {
            key: S,
            class: "pim-lcard fixed",
            style: Rt({ gridColumn: "span " + (a(kt).find((I) => I.value === l.schema.attributes[S].width)?.span ?? 6) })
          }, [
            t("div", Ia, [
              t("span", qa, g(a(K)(S)), 1),
              t("span", Da, g(c.value.get(l.schema.attributes[S].type) ?? a(ot)(void 0)), 1)
            ])
          ], 4))), 128))
        ])
      ]))), 128))
    ]));
  }
}), Fa = {
  class: "pim-history",
  "aria-label": "Catalog history"
}, za = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Ba = { class: "pim-table pim-responsive-table" }, Ma = ["id"], La = ["aria-labelledby"], Ea = {
  key: 0,
  scope: "col"
}, Wa = { class: "muted small" }, Ha = ["datetime"], Ja = {
  key: 0,
  class: "small"
}, Ka = {
  key: 0,
  class: "muted"
}, Ga = { class: "mono small" }, Ya = {
  key: 0,
  class: "muted"
}, Za = {
  key: 0,
  class: "muted small"
}, Qa = ["aria-labelledby"], Xa = { class: "pim-stacked-meta muted small" }, es = { key: 0 }, ts = { key: 1 }, ls = ["datetime"], as = {
  key: 1,
  class: "kx-empty"
}, ss = { class: "pim-table-foot" }, is = /* @__PURE__ */ ce({
  __name: "HistoryPanel",
  props: {
    catalogId: {},
    canResolveActors: { type: Boolean }
  },
  setup(l) {
    const u = l, i = J([]), n = J({}), o = J(), v = J(!1), c = J(), m = Ye(), w = Ue(), j = N(() => i.value.map((_) => ({
      key: `${_.seq}:${_.n}`,
      at: _.at,
      date: ha(_.at),
      actor: n.value[_.actor] ?? ue(_.actor, "Person"),
      source: _.source ? ue(K(_.source), "Data source") : "",
      product: H(_),
      context: _.ctx ? ue(_.ctx, "Product context") : "",
      change: Y(_)
    })));
    async function W(_ = !1) {
      const O = m.begin();
      v.value = !0, c.value = void 0;
      try {
        const d = await he.history(u.catalogId, { limit: 50, before: _ ? o.value : void 0 });
        if (!m.current(O)) return;
        if (i.value = _ ? [...i.value, ...d.entries] : d.entries, o.value = d.next, u.canResolveActors)
          try {
            const V = await bl(u.catalogId, d.entries.map((U) => U.actor));
            m.current(O) && (n.value = { ...n.value, ...V });
          } catch {
          }
      } catch (d) {
        if (!m.current(O)) return;
        c.value = Be(d, "Could not load the history.");
      } finally {
        m.current(O) && (v.value = !1);
      }
    }
    function H(_) {
      return _.sku ? _.sku : _.subject.startsWith("p:") ? "purged product" : _.subject.startsWith("t:") ? _.subject.slice(2) : _.subject.startsWith("r:") ? "Release" : ue(_.subject, "Catalog");
    }
    function Y(_) {
      if (_.attribute)
        return ka(K(_.attribute), _.before, _.after);
      switch (_.kind) {
        case "schema":
          return "Catalog settings applied";
        case "term": {
          const O = _.after ?? {}, d = O.labels?.en ?? Object.values(O.labels ?? {})[0];
          return O.retired ? "Term retired" : d ? `Term labelled "${d}"` + (O.parent ? ` under ${O.parent}` : "") : "Term changed";
        }
        case "created": {
          const O = _.after ?? {};
          return `Created as ${K(O.family ?? "product")}` + (O.level ? ` at level ${O.level}` : "");
        }
        case "released": {
          const O = _.after ?? {};
          return `Released v${O.version ?? ""} to ${(O.channels ?? []).join(", ")}`;
        }
        case "withdrawn":
          return `Withdrawn from ${((_.after ?? {}).channels ?? []).join(", ")}`;
        case "status":
          return `Status ${String(_.before ?? "")} → ${String(_.after ?? "")}`;
        case "moved":
          return "Moved under another parent";
        default:
          return K(_.kind);
      }
    }
    let B = () => {
    };
    return be(() => u.catalogId, () => {
      B(), m.begin(), i.value = [], n.value = {}, o.value = void 0, c.value = void 0, B = pl(`component.${u.catalogId}`, () => {
        W();
      });
    }, { immediate: !0 }), be(() => u.catalogId, () => {
      W();
    }), ct(() => W()), Ze(() => {
      B(), m.begin();
    }), (_, O) => (e(), s("section", Fa, [
      c.value ? (e(), R(mt, {
        key: 0,
        error: c.value
      }, {
        default: x(() => [
          k(a(Q), {
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: O[0] || (O[0] = (d) => W())
          }, {
            default: x(() => [...O[2] || (O[2] = [
              te("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["error"])) : r("", !0),
      v.value ? (e(), s("div", za, "Loading history…")) : r("", !0),
      t("div", Ba, [
        t("p", {
          id: a(w),
          class: "pim-history-caption muted small"
        }, "Catalog changes, newest first", 8, Ma),
        j.value.length ? (e(), s(X, { key: 0 }, [
          t("table", {
            class: "pim-grid",
            "aria-labelledby": a(w)
          }, [
            t("thead", null, [
              t("tr", null, [
                O[3] || (O[3] = t("th", { scope: "col" }, "When", -1)),
                l.canResolveActors ? (e(), s("th", Ea, "Who")) : r("", !0),
                O[4] || (O[4] = t("th", { scope: "col" }, "What", -1)),
                O[5] || (O[5] = t("th", { scope: "col" }, "Change", -1))
              ])
            ]),
            t("tbody", null, [
              (e(!0), s(X, null, se(j.value, (d) => (e(), s("tr", {
                key: d.key
              }, [
                t("td", Wa, [
                  t("time", {
                    datetime: d.at
                  }, g(d.date), 9, Ha)
                ]),
                l.canResolveActors ? (e(), s("td", Ja, [
                  te(g(d.actor), 1),
                  d.source ? (e(), s("span", Ka, " via " + g(d.source), 1)) : r("", !0)
                ])) : r("", !0),
                t("td", Ga, [
                  te(g(d.product), 1),
                  d.context ? (e(), s("span", Ya, " · " + g(d.context), 1)) : r("", !0)
                ]),
                t("td", null, [
                  te(g(d.change), 1),
                  !l.canResolveActors && d.source ? (e(), s("span", Za, " via " + g(d.source), 1)) : r("", !0)
                ])
              ]))), 128))
            ])
          ], 8, La),
          t("ol", {
            role: "list",
            class: "pim-stacked-list",
            "aria-labelledby": a(w)
          }, [
            (e(!0), s(X, null, se(j.value, (d) => (e(), s("li", {
              key: d.key,
              class: "pim-stacked-row"
            }, [
              t("div", null, g(d.change), 1),
              t("div", Xa, [
                l.canResolveActors ? (e(), s("span", es, [
                  t("span", null, g(d.actor), 1),
                  d.source ? (e(), s(X, { key: 0 }, [
                    te(" via " + g(d.source), 1)
                  ], 64)) : r("", !0)
                ])) : d.source ? (e(), s("span", ts, "Via " + g(d.source), 1)) : r("", !0),
                t("time", {
                  datetime: d.at
                }, g(d.date), 9, ls),
                t("span", null, [
                  te(g(d.product), 1),
                  d.context ? (e(), s(X, { key: 0 }, [
                    te(" · " + g(d.context), 1)
                  ], 64)) : r("", !0)
                ])
              ])
            ]))), 128))
          ], 8, Qa)
        ], 64)) : !v.value && !c.value ? (e(), s("div", as, "Nothing recorded yet.")) : r("", !0),
        t("div", ss, [
          t("span", null, g(j.value.length) + " change" + g(j.value.length === 1 ? "" : "s") + " shown", 1),
          o.value ? (e(), R(a(Q), {
            key: 0,
            type: "button",
            disabled: v.value,
            onClick: O[1] || (O[1] = (d) => W(!0)),
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: x(() => [
              k(a(ie), {
                icon: "tabler:adjustments",
                "aria-hidden": "true"
              }),
              O[6] || (O[6] = te(" Load older", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : r("", !0)
        ])
      ])
    ]));
  }
}), ns = { class: "system-section-head" }, os = { class: "system-section-head-text" }, ds = {
  key: 0,
  class: "kx-head-actions"
}, rs = /* @__PURE__ */ ce({
  __name: "SettingsSectionHead",
  props: {
    title: {},
    description: {}
  },
  setup(l) {
    return (u, i) => (e(), s("header", ns, [
      t("div", os, [
        t("h1", null, g(l.title), 1),
        t("p", null, g(l.description), 1)
      ]),
      u.$slots.actions ? (e(), s("div", ds, [
        we(u.$slots, "actions")
      ])) : r("", !0)
    ]));
  }
}), us = /* @__PURE__ */ ce({
  __name: "SettingsDraftActions",
  props: {
    busy: { type: Boolean },
    discardDisabled: { type: Boolean },
    reviewDisabled: { type: Boolean }
  },
  emits: ["discard", "review"],
  setup(l) {
    return (u, i) => (e(), s(X, null, [
      k(a(Ce), {
        severity: "warn",
        value: "Unsaved changes"
      }),
      k(a(Q), {
        label: "Discard",
        type: "button",
        severity: "secondary",
        outlined: "",
        disabled: l.busy || l.discardDisabled,
        onClick: i[0] || (i[0] = (n) => u.$emit("discard"))
      }, {
        icon: x(() => [
          k(a(ie), {
            icon: "tabler:restore",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["disabled"]),
      k(a(Q), {
        label: "Review changes",
        type: "button",
        disabled: l.busy || l.reviewDisabled,
        loading: l.busy,
        onClick: i[1] || (i[1] = (n) => u.$emit("review", n.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
}), cs = ["onKeydown"], ms = { class: "row pim-add-actions" }, ps = ["id"], Ee = /* @__PURE__ */ ce({
  __name: "AddSchemaCode",
  props: {
    label: {},
    action: {},
    existing: {},
    fromName: { type: Boolean },
    regular: { type: Boolean }
  },
  emits: ["add"],
  setup(l, { emit: u }) {
    const i = l, n = u, o = J(""), v = J(!1), c = J(), m = Ue(), w = N(() => {
      const _ = o.value.trim();
      return i.fromName ? ya(_) : _;
    }), j = N(() => o.value.trim() ? i.existing?.includes(w.value) ? i.fromName ? "This name is already in use." : "This code is already in use." : i.fromName && !sl.test(w.value) ? "Use a name that starts with a letter from A to Z." : sl.test(w.value) ? "" : "Start with a lowercase letter and use only lowercase letters, numbers or underscores." : ""), W = N(() => !!w.value && !j.value);
    async function H() {
      v.value = !0, await Ne(), c.value?.querySelector("input")?.focus();
    }
    async function Y() {
      v.value = !1, o.value = "", await Ne(), c.value?.querySelector("button")?.focus();
    }
    function B() {
      W.value && (n("add", w.value), Y());
    }
    return (_, O) => (e(), s("div", {
      ref_key: "row",
      ref: c,
      class: "row pim-add-row"
    }, [
      v.value ? (e(), s("div", {
        key: 1,
        class: "row pim-add-editor",
        onKeydown: dt(Le(Y, ["stop", "prevent"]), ["esc"])
      }, [
        k(a(at), {
          modelValue: o.value,
          "onUpdate:modelValue": O[0] || (O[0] = (d) => o.value = d),
          type: "text",
          placeholder: l.label,
          "aria-label": l.label,
          invalid: !!j.value,
          "aria-describedby": j.value ? a(m) : void 0,
          class: Oe({ mono: !l.fromName }),
          onKeydown: dt(Le(B, ["prevent"]), ["enter"])
        }, null, 8, ["modelValue", "placeholder", "aria-label", "invalid", "aria-describedby", "class", "onKeydown"]),
        t("div", ms, [
          k(a(Q), {
            type: "button",
            disabled: !W.value,
            onClick: B
          }, {
            default: x(() => [
              te(g(l.action), 1)
            ]),
            _: 1
          }, 8, ["disabled"]),
          k(a(Q), {
            type: "button",
            label: "Cancel",
            outlined: "",
            severity: "secondary",
            onClick: Y
          })
        ]),
        j.value ? (e(), s("p", {
          key: 0,
          id: a(m),
          role: "status",
          class: "pim-add-code-error small"
        }, g(j.value), 9, ps)) : r("", !0)
      ], 40, cs)) : (e(), R(a(Q), {
        key: 0,
        type: "button",
        "aria-expanded": "false",
        severity: "secondary",
        outlined: "",
        size: l.regular ? void 0 : "small",
        onClick: H
      }, {
        default: x(() => [
          k(a(ie), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          te(" " + g(l.action), 1)
        ]),
        _: 1
      }, 8, ["size"])),
      we(_.$slots, "default")
    ], 512));
  }
}), yl = Symbol("definitionColumns"), vs = { code: "Code", kind: "Kind", details: "Details", usage: "Used by" }, fs = {
  code: "minmax(120px, 1fr)",
  kind: "140px",
  details: "minmax(120px, 1.2fr)",
  usage: "120px"
}, bs = {
  class: "pim-definition-scroll",
  tabindex: "0",
  "aria-label": "Definitions"
}, gs = { class: "pim-definition-grid" }, ys = {
  key: 0,
  class: "pim-definition-columns",
  "aria-hidden": "true"
}, hs = { class: "pim-definition-actions-heading" }, st = /* @__PURE__ */ ce({
  __name: "DefinitionList",
  props: {
    count: {},
    columns: { default: () => ["code"] },
    showActions: { type: Boolean }
  },
  setup(l) {
    const u = l;
    rl(yl, N(() => u.columns));
    const i = N(() => ["48px", "minmax(160px, 1.4fr)", ...u.columns.map((n) => fs[n]), u.showActions ? "100px" : "80px"].join(" "));
    return (n, o) => (e(), s("section", {
      class: "form pim-definition-list",
      style: Rt({ "--pim-definition-columns": i.value })
    }, [
      we(n.$slots, "head"),
      t("div", bs, [
        t("div", gs, [
          l.count > 3 ? (e(), s("div", ys, [
            o[0] || (o[0] = t("span", null, null, -1)),
            o[1] || (o[1] = t("span", null, "Name", -1)),
            (e(!0), s(X, null, se(l.columns, (v) => (e(), s("span", {
              key: v,
              class: Oe("pim-definition-" + v)
            }, g(a(vs)[v]), 3))), 128)),
            t("span", hs, g(l.showActions ? "Actions" : ""), 1)
          ])) : r("", !0),
          we(n.$slots, "default")
        ])
      ]),
      we(n.$slots, "add")
    ], 4));
  }
}), ks = ["aria-label"], _s = /* @__PURE__ */ ce({
  __name: "InteractiveSurface",
  props: {
    label: {}
  },
  setup(l) {
    return (u, i) => (e(), s("button", {
      type: "button",
      class: "pim-interactive",
      "aria-label": l.label
    }, [
      we(u.$slots, "default")
    ], 8, ks));
  }
}), Bt = Symbol("section row"), ws = { class: "pim-definition" }, $s = {
  class: "pim-definition-lead",
  "data-column": "lead"
}, Cs = {
  class: "pim-row-title",
  "data-column": "name"
}, xs = { class: "pim-definition-meta" }, Vs = ["data-column"], Ss = {
  key: 0,
  class: "mono"
}, js = {
  class: "pim-definition-actions",
  "data-column": "actions"
}, Os = ["id"], it = /* @__PURE__ */ ce({
  __name: "DefinitionRow",
  props: /* @__PURE__ */ _t({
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
    const u = l, i = Pt(yl, N(() => [
      ...u.code ? ["code"] : [],
      ...u.kind ? ["kind"] : []
    ])), n = Dt(l, "open"), o = Ue(), v = Pt(Bt, void 0);
    function c(w) {
      return !!u.routeSection && !!u.routeId && w === u.routeSection + "/" + u.routeId;
    }
    be(() => v?.selected.value, (w, j) => {
      c(w) ? n.value = !0 : c(j) && (n.value = !1);
    }, { immediate: !0 });
    function m() {
      const w = !n.value;
      n.value = w, u.routeSection && u.routeId && v?.choose(u.routeSection, u.routeId, w);
    }
    return (w, j) => (e(), s("section", ws, [
      t("header", {
        class: Oe(["pim-definition-head", l.headClass])
      }, [
        k(_s, {
          class: Oe(["pim-definition-toggle", l.toggleClass]),
          "aria-expanded": n.value,
          "aria-controls": n.value ? a(o) : void 0,
          onClick: m
        }, {
          default: x(() => [
            t("span", $s, [
              k(a(ie), {
                icon: "tabler:chevron-right",
                class: "pim-definition-chevron",
                "aria-hidden": "true"
              })
            ]),
            t("span", Cs, g(l.title), 1),
            t("span", xs, [
              (e(!0), s(X, null, se(a(i), (W) => (e(), s("span", {
                key: W,
                class: Oe("pim-definition-" + W),
                "data-column": W
              }, [
                W === "code" && l.code ? (e(), s("code", Ss, g(l.code), 1)) : W === "kind" && l.kind ? (e(), R(a(Ce), {
                  key: 1,
                  severity: "secondary",
                  value: l.kind
                }, null, 8, ["value"])) : W === "details" ? we(w.$slots, "details", {}, void 0, void 0, 2) : W === "usage" ? we(w.$slots, "usage", {}, () => [
                  te(g(l.usage), 1)
                ], void 0, 3) : r("", !0)
              ], 10, Vs))), 128))
            ])
          ]),
          _: 3
        }, 8, ["class", "aria-expanded", "aria-controls"]),
        t("div", js, [
          we(w.$slots, "actions")
        ])
      ], 2),
      k(ul, { name: "pim-expand" }, {
        default: x(() => [
          n.value || l.keepMounted ? Nt((e(), s("div", {
            key: 0,
            id: a(o),
            class: "pim-definition-body"
          }, [
            we(w.$slots, "default")
          ], 8, Os)), [
            [Ft, n.value]
          ]) : r("", !0)
        ]),
        _: 3
      })
    ]));
  }
}), Us = { class: "pim-chips pim-picker-chips" }, As = {
  key: 0,
  class: "muted"
}, Rs = {
  key: 0,
  class: "muted small"
}, Ps = {
  key: 0,
  class: "muted"
}, Ts = {
  key: 0,
  class: "muted"
}, Ie = /* @__PURE__ */ ce({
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
  setup(l, { emit: u }) {
    const i = l, n = u, o = J("");
    function v(H) {
      return i.modelValue.includes(H);
    }
    function c(H) {
      i.disabled || !H || n("update:modelValue", v(H) ? i.modelValue.filter((Y) => Y !== H) : [...i.modelValue, H]);
    }
    function m() {
      const H = o.value.trim();
      if (!H || v(H)) {
        o.value = "";
        return;
      }
      n("update:modelValue", [...i.modelValue, H]), o.value = "";
    }
    function w(H) {
      n("update:modelValue", i.modelValue.filter((Y) => Y !== H));
    }
    const j = N(() => i.modelValue.map((H) => i.options?.find((Y) => Y.value === H) ?? { value: H }));
    function W(H) {
      const Y = H.label ?? H.value;
      return H.detail ? Y + " " + H.detail : Y;
    }
    return (H, Y) => (e(), s("div", Us, [
      l.disabled ? (e(), s(X, { key: 0 }, [
        (e(!0), s(X, null, se(j.value, (B) => (e(), s("span", {
          key: B.value
        }, [
          te(g(B.label ?? B.value) + " ", 1),
          B.detail ? (e(), s("small", As, g(B.detail), 1)) : r("", !0)
        ]))), 128)),
        l.modelValue.length ? r("", !0) : (e(), s("span", Rs, "None"))
      ], 64)) : l.options && (l.dropdown || l.options.length > 10) ? (e(), s(X, { key: 1 }, [
        (e(!0), s(X, null, se(j.value, (B) => (e(), s("span", {
          key: B.value,
          class: "row"
        }, [
          t("span", null, [
            te(g(B.label ?? B.value) + " ", 1),
            B.detail ? (e(), s("small", Ps, g(B.detail), 1)) : r("", !0)
          ]),
          k(a(Q), {
            type: "button",
            "aria-label": "Remove " + W(B),
            onClick: (_) => w(B.value),
            size: "small",
            text: "",
            severity: "secondary"
          }, {
            default: x(() => [
              k(a(ie), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])
        ]))), 128)),
        l.disabled ? r("", !0) : (e(), R(a(Se), {
          key: 0,
          "model-value": null,
          placeholder: l.placeholder ?? "Add…",
          "aria-labelledby": l.labelledby,
          "aria-label": l.placeholder ?? "Add",
          "onUpdate:modelValue": Y[0] || (Y[0] = (B) => c(B)),
          class: "pim-chip-entry",
          options: l.options.filter((B) => !v(B.value)),
          "option-label": W,
          "option-value": "value",
          appendTo: "self"
        }, {
          option: x(({ option: B }) => [
            t("span", null, [
              te(g(B.label ?? B.value) + " ", 1),
              B.detail ? (e(), s("small", Ts, g(B.detail), 1)) : r("", !0)
            ])
          ]),
          _: 1
        }, 8, ["placeholder", "aria-labelledby", "aria-label", "options"]))
      ], 64)) : l.options ? (e(), s(X, { key: 2 }, [
        k(a(zt), {
          "model-value": l.modelValue.filter((B) => l.options.some((_) => _.value === B)),
          options: l.options.map((B) => ({ value: B.value, label: B.label ?? B.value })),
          "option-label": "label",
          "option-value": "value",
          multiple: "",
          disabled: l.disabled,
          "aria-labelledby": l.labelledby,
          "aria-label": l.placeholder ?? "Selected values",
          "onUpdate:modelValue": Y[1] || (Y[1] = (B) => n("update:modelValue", [...B, ...l.modelValue.filter((_) => !l.options.some((O) => O.value === _))]))
        }, null, 8, ["model-value", "options", "disabled", "aria-labelledby", "aria-label"]),
        (e(!0), s(X, null, se(l.modelValue.filter((B) => !l.options.some((_) => _.value === B)), (B) => (e(), s("span", {
          key: B,
          class: "row"
        }, [
          te(g(B), 1),
          k(a(Q), {
            type: "button",
            "aria-label": "Remove " + B,
            onClick: (_) => w(B),
            size: "small",
            text: "",
            severity: "secondary"
          }, {
            default: x(() => [
              k(a(ie), { icon: "tabler:x" })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])
        ]))), 128))
      ], 64)) : (e(!0), s(X, { key: 3 }, se(l.modelValue, (B) => (e(), s("span", {
        key: B,
        class: "row"
      }, [
        te(g(B), 1),
        k(a(Q), {
          type: "button",
          "aria-label": "Remove " + B,
          onClick: (_) => w(B),
          size: "small",
          text: "",
          severity: "secondary"
        }, {
          default: x(() => [
            k(a(ie), { icon: "tabler:x" })
          ]),
          _: 1
        }, 8, ["aria-label", "onClick"])
      ]))), 128)),
      l.free && !l.disabled ? (e(), R(a(at), {
        key: 4,
        modelValue: o.value,
        "onUpdate:modelValue": Y[2] || (Y[2] = (B) => o.value = B),
        type: "text",
        "aria-labelledby": l.labelledby,
        placeholder: l.placeholder ?? "Add…",
        onKeydown: dt(Le(m, ["prevent"]), ["enter"]),
        onBlur: m,
        class: "pim-chip-entry"
      }, null, 8, ["modelValue", "aria-labelledby", "placeholder", "onKeydown"])) : r("", !0)
    ]));
  }
}), Is = { key: 0 }, qs = {
  key: 0,
  class: "pim-config-overrides"
}, Ds = {
  key: 1,
  class: "muted small"
}, Ns = { key: 3 }, Fs = ["schema", "config", "field-errors"], zs = {
  key: 1,
  class: "muted small",
  role: "status"
}, Mt = /* @__PURE__ */ ce({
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
  setup(l, { expose: u, emit: i }) {
    const n = l, o = i, v = J(), c = J(0), m = J("pending"), w = N(() => {
      const U = n.schema.properties;
      return !U || typeof U != "object" ? n.schema : {
        ...n.schema,
        properties: Object.fromEntries(Object.entries(U).map(([S, I]) => [
          S,
          I && typeof I == "object" ? {
            ...I,
            title: $t(n.schema, S)
          } : I
        ]))
      };
    }), j = N(() => n.refusal ?? (n.problem?.field ? { field: n.problem.field, message: /missing required property/i.test(n.problem.message) ? "A value is required." : n.problem.message } : void 0)), W = N(() => {
      const U = j.value;
      return U && Object.hasOwn(w.value.properties ?? {}, U.field) ? { [U.field]: U.message } : {};
    }), H = N(() => Object.keys(W.value).length || n.disabled ? "" : n.refusal?.message ?? (n.problem ? "The saved settings don’t meet the plugin’s requirements. Update the configuration below." : "")), Y = N(() => Object.entries(n.modelValue).map(([U, S]) => ({
      key: U,
      label: $t(n.schema, U),
      value: S !== null && typeof S == "object" ? JSON.stringify(S) : ut(S)
    })));
    async function B() {
      m.value = "pending", m.value = await cl("wc-schema-form") ? "ready" : "failed";
    }
    be(() => n.disabled, (U) => {
      U || B();
    }, { immediate: !0 });
    function _() {
      return v.value?.reportValidity();
    }
    function O(U) {
      const S = U.detail, I = Object.entries(S.errors).some(([ee, T]) => W.value[ee] !== T);
      o("validity", S.valid, I);
    }
    function d() {
      c.value++, o("update:modelValue", {});
    }
    Wl(() => o("validity", !0, !1)), u({ reportValidity: _ });
    function V(U) {
      const S = U.detail;
      S && typeof S == "object" && !Array.isArray(S) && o("update:modelValue", S);
    }
    return (U, S) => (e(), s(X, null, [
      H.value ? (e(), R(a(je), {
        key: 0,
        severity: "warn",
        role: "alert"
      }, {
        default: x(() => [
          te(g(H.value), 1)
        ]),
        _: 1
      })) : r("", !0),
      l.problem ? (e(), R(Me, {
        key: 1,
        class: "small pim-error-code pim-ia-disclosure",
        label: "Technical details"
      }, {
        default: x(() => [
          l.pluginId ? (e(), s("p", Is, [
            S[0] || (S[0] = te("Plugin ", -1)),
            t("code", null, g(l.pluginId), 1)
          ])) : r("", !0),
          t("p", null, g(l.problem.message), 1)
        ]),
        _: 1
      })) : r("", !0),
      l.disabled ? (e(), s(X, { key: 2 }, [
        Y.value.length ? (e(), s("dl", qs, [
          (e(!0), s(X, null, se(Y.value, (I) => (e(), s(X, {
            key: I.key
          }, [
            t("dt", null, g(I.label), 1),
            t("dd", null, g(I.value), 1)
          ], 64))), 128))
        ])) : (e(), s("span", Ds, "No overrides"))
      ], 64)) : (e(), s("div", Ns, [
        m.value === "ready" ? (e(), s("wc-schema-form", {
          key: c.value,
          ref_key: "widget",
          ref: v,
          "allow-unset": "",
          schema: JSON.stringify(w.value),
          config: JSON.stringify(l.modelValue),
          "field-errors": JSON.stringify(W.value),
          onConfigChanged: V,
          onValidityChanged: O
        }, null, 40, Fs)) : m.value === "pending" ? (e(), s("span", zs, "Configuration form is loading.")) : (e(), R(a(je), {
          key: 2,
          role: "alert",
          severity: "error"
        }, {
          default: x(() => [
            S[2] || (S[2] = te("Configuration form could not be loaded. ", -1)),
            k(a(Q), {
              type: "button",
              onClick: B,
              severity: "secondary",
              outlined: "",
              size: "small"
            }, {
              default: x(() => [...S[1] || (S[1] = [
                te("Retry", -1)
              ])]),
              _: 1
            })
          ]),
          _: 1
        })),
        l.problem ? r("", !0) : (e(), R(a(Q), {
          key: 3,
          type: "button",
          onClick: d,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: x(() => [
            k(a(ie), {
              icon: "tabler:restore",
              "aria-hidden": "true"
            }),
            S[3] || (S[3] = te(" Reset overrides", -1))
          ]),
          _: 1
        }))
      ]))
    ], 64));
  }
}), Bs = { key: 0 }, Ms = /* @__PURE__ */ ce({
  __name: "DefaultValue",
  props: {
    attribute: {},
    type: {},
    disabled: { type: Boolean }
  },
  emits: ["change"],
  setup(l, { emit: u }) {
    const i = l, n = u, o = N(() => {
      const w = i.type?.form;
      let j = { type: "string" };
      return w === "bool" ? j = { type: "boolean" } : w === "int" ? j = { type: "integer" } : w === "dec" ? j = { type: "string", pattern: "^-?\\d+(\\.\\d+)?$", description: "Exact number, for example 12.50." } : w === "quantity" ? j = { type: "object", required: ["value", "unit"], properties: { value: { type: "string", title: "Amount" }, unit: { type: "string", title: "Unit", enum: Object.keys(i.attribute.config?.units ?? {}) } }, additionalProperties: !1 } : w === "record" ? j = { type: "object", additionalProperties: !0 } : w === "ref" && (j = { type: "object", required: ["ref"], properties: { ref: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 2, description: `Reference kind (${i.type?.target ?? "link kind"}) and identity.` } }, additionalProperties: !1 }), (i.attribute.cardinality ?? "one") !== "one" && (j = { type: "array", items: j, uniqueItems: i.attribute.cardinality === "set" }), { type: "object", properties: { value: { ...j, title: "Default value" } } };
    });
    function v(w) {
      return w && typeof w == "object" && "m" in w && "e" in w ? qt(w) : w;
    }
    function c(w) {
      return i.type?.form === "dec" ? v(w) : i.type?.form === "quantity" && w && typeof w == "object" && "v" in w && "u" in w ? { value: v(w.v), unit: w.u } : w;
    }
    const m = N(() => i.attribute.default === void 0 ? {} : { value: Array.isArray(i.attribute.default) ? i.attribute.default.map(c) : c(i.attribute.default) });
    return (w, j) => l.disabled ? (e(), s("span", Bs, g(l.attribute.default == null ? "No default" : a(ut)(l.attribute.default)), 1)) : (e(), R(Mt, {
      key: 1,
      schema: o.value,
      "model-value": m.value,
      "onUpdate:modelValue": j[0] || (j[0] = (W) => n("change", W.value))
    }, null, 8, ["schema", "model-value"]));
  }
}), Ls = { class: "pim-stack" }, Es = {
  key: 0,
  class: "pim-ia-action"
}, Ws = {
  key: 1,
  class: "form pim-card-body pad muted"
}, Hs = { class: "pim-bsection-head pim-list-header" }, Js = { class: "small muted" }, Ks = { class: "row pim-list-actions" }, Gs = { class: "pim-fields" }, Ys = { class: "pim-f pim-w-third" }, Zs = { class: "pim-f-label" }, Qs = ["id"], Xs = { class: "pim-f pim-w-third" }, ei = { class: "pim-f-label" }, ti = ["id"], li = {
  key: 0,
  class: "pim-f pim-w-third"
}, ai = { class: "pim-f-label" }, si = ["id"], ii = {
  key: 1,
  class: "pim-f pim-w-full muted small"
}, ni = {
  key: 2,
  class: "pim-f pim-w-full muted small"
}, oi = {
  key: 3,
  class: "pim-f pim-w-third"
}, di = { class: "pim-f-label" }, ri = ["id"], ui = { class: "pim-f pim-w-third" }, ci = { class: "pim-f-label" }, mi = ["id"], pi = { class: "pim-f pim-w-half" }, vi = { class: "pim-f-label" }, fi = ["id"], bi = ["aria-labelledby"], gi = { class: "pim-f-label" }, yi = ["id"], hi = ["aria-labelledby"], ki = { class: "pim-f-label" }, _i = ["id"], wi = { class: "pim-fields" }, $i = { class: "pim-f pim-w-third" }, Ci = { class: "pim-f-label" }, xi = ["for"], Vi = {
  key: 0,
  class: "pim-f-note"
}, Si = { class: "pim-f pim-w-third" }, ji = { class: "pim-f-label" }, Oi = ["id"], Ui = { class: "pim-f pim-w-half" }, Ai = { class: "pim-f-label" }, Ri = ["for"], Pi = { class: "row" }, Ti = {
  key: 0,
  class: "pim-f pim-w-full"
}, Ii = { class: "pim-f-label" }, qi = ["id"], Di = ["aria-labelledby"], Ni = ["id"], Fi = {
  key: 0,
  class: "row end"
}, zi = { class: "pim-ia-dialog-head" }, Bi = {
  tabindex: "-1",
  autofocus: ""
}, Mi = { class: "pim-source-permissions" }, Li = ["id"], Ei = { class: "dialog-actions pim-group-dialog-actions" }, Wi = /* @__PURE__ */ ce({
  __name: "BuilderFields",
  props: /* @__PURE__ */ _t({
    draft: {},
    schema: {},
    options: {}
  }, {
    family: { default: "" },
    familyModifiers: {}
  }),
  emits: /* @__PURE__ */ _t(["remove", "layout"], ["update:family"]),
  setup(l, { emit: u }) {
    const i = l, n = Dt(l, "family"), o = u, v = kt.map((z) => z.value), c = [{ value: "one", label: "Single value" }, { value: "list", label: "Ordered list" }, { value: "set", label: "Unique set" }], m = N(() => We(i.schema)), w = N(() => i.draft.aspects ?? []), j = N(() => (i.draft.families ?? []).filter((z) => z.code !== "generic"));
    be(j, (z) => {
      n.value && !z.some((L) => L.code === n.value) && (n.value = "");
    }, { immediate: !0 });
    const W = N(() => [{ value: "", label: "All families" }, ...j.value.map((z) => ({ value: z.code, label: K(z.code) }))]), H = N(() => {
      const z = j.value.find((L) => L.code === n.value);
      return z ? w.value.filter((L) => z.aspects?.includes(L.namespace)) : w.value;
    }), Y = N(() => (i.draft.dimensions ?? []).map((z) => ({ value: z.name, label: K(z.name) }))), B = N(() => (i.draft.vocabularies ?? []).map((z) => z.code)), _ = N(() => (i.draft.sources ?? []).map((z) => ({ value: z.id, label: K(z.id) }))), O = N(() => [...i.options.types].sort((z, L) => z.form.localeCompare(L.form)).map((z) => ({ value: z.id, label: ot(z) })));
    function d(z) {
      return i.options.types.find((L) => L.id === z.type);
    }
    function V(z) {
      return d(z)?.target === "term";
    }
    function U(z) {
      return d(z)?.target === "asset";
    }
    function S(z) {
      const L = d(z);
      return !!L && L.form === "ref" && !L.target;
    }
    const I = N(() => gl(i.draft.families)), ee = { none: "None", key: "Exact match", number: "Number range", text: "Text search" }, T = J({}), ne = Ue(), Ve = /* @__PURE__ */ new WeakMap();
    let $e = 0;
    function fe(z, L) {
      if (L.id !== void 0) return z + "." + L.id;
      const D = Hl(L);
      let C = Ve.get(D);
      return C === void 0 && (C = ++$e, Ve.set(D, C)), z + ".draft-" + C;
    }
    function oe(z, L, D) {
      return ne + "-" + fe(z, L) + "-" + D;
    }
    function G(z, L) {
      z.type = L;
      const D = d(z);
      if (D && z.index && !D.indexes.includes(z.index) && delete z.index, V(z) || delete z.vocabulary, U(z) && delete z.default, !S(z) && z.config && "target" in z.config) {
        const { target: C, ...me } = z.config;
        z.config = Object.keys(me).length ? me : void 0, z.config || delete z.config;
      }
    }
    function P(z, L) {
      Object.keys(L).length ? z.config = L : delete z.config;
    }
    function f(z, L) {
      const D = { ...z.config ?? {} };
      L ? D.target = L : delete D.target, P(z, D);
    }
    function y(z, L) {
      L.length ? z.scope = L : delete z.scope, L.length || delete z.index_contexts;
    }
    function E(z, L, D) {
      D === void 0 || D === "" || D === !1 && L !== "default" ? delete z[L] : z[L] = D;
    }
    function q(z) {
      return z.index_contexts ?? [];
    }
    function p(z) {
      return (i.draft.dimensions ?? []).find((L) => L.name === z)?.members ?? [];
    }
    function h(z) {
      const L = {};
      for (const C of z.scope ?? []) L[C] = p(C)[0] ?? "";
      (z.index_contexts ?? (z.index_contexts = [])).push(L);
    }
    const M = J(), Z = N(() => M.value ? K(M.value.namespace) + " settings" : "");
    async function le(z, L, D, C) {
      const me = z.currentTarget, F = me.parentElement;
      ht(L, D, C), await Ne(), (me.isConnected ? me : F?.querySelector("button"))?.focus({ preventScroll: !0 });
    }
    function ge(z) {
      (i.draft.aspects ??= []).push({ namespace: z, attributes: [] });
    }
    function Ae(z) {
      M.value = void 0;
      const L = w.value.indexOf(z);
      L >= 0 && w.value.splice(L, 1), i.schema.declaration.aspects?.some((D) => D.namespace === z.namespace) && o("remove", "aspects", z.namespace);
    }
    function He(z, L) {
      const D = i.options.types.find((me) => me.id === "kickside.pim.types:text") ?? i.options.types[0], C = { code: L, type: D?.id ?? "" };
      (z.attributes ??= []).push(C), T.value[fe(z.namespace, C)] = !0;
    }
    function qe(z, L) {
      const D = z.attributes ?? [], C = D.indexOf(L);
      C >= 0 && D.splice(C, 1);
      const me = L.id === void 0 ? void 0 : i.schema.declaration.aspects?.find((F) => F.namespace === z.namespace)?.attributes?.find((F) => F.id === L.id);
      me && o("remove", "attributes", z.namespace + "." + me.code);
    }
    return (z, L) => (e(), s("div", Ls, [
      j.value.length || m.value && !n.value || w.value.length ? (e(), s("div", Es, [
        j.value.length ? (e(), R(a(Se), {
          key: 0,
          modelValue: n.value,
          "onUpdate:modelValue": L[0] || (L[0] = (D) => n.value = D),
          class: "pim-family-filter",
          "aria-label": "Show fields for a family",
          placeholder: "All families",
          options: W.value,
          "option-label": "label",
          "option-value": "value",
          "append-to": "self"
        }, null, 8, ["modelValue", "options"])) : r("", !0),
        m.value && !n.value ? (e(), R(Ee, {
          key: 1,
          label: "Field group name",
          action: "Add field group",
          "from-name": "",
          regular: "",
          existing: w.value.map((D) => D.namespace),
          onAdd: ge
        }, null, 8, ["existing"])) : r("", !0),
        w.value.length ? (e(), R(a(Q), {
          key: 2,
          label: "Open form layout",
          type: "button",
          text: "",
          size: "small",
          onClick: L[1] || (L[1] = (D) => o("layout"))
        })) : r("", !0)
      ])) : r("", !0),
      n.value && !H.value.length ? (e(), s("p", Ws, "This family has no field groups yet. Open the family to choose which groups it uses.")) : r("", !0),
      (e(!0), s(X, null, se(H.value, (D) => (e(), R(st, {
        key: D.namespace,
        count: D.attributes?.length ?? 0,
        columns: ["kind", "details"],
        "show-actions": m.value
      }, {
        head: x(() => [
          t("header", Hs, [
            t("div", null, [
              t("h3", null, g(a(K)(D.namespace)), 1),
              t("p", Js, g(I.value.get(D.namespace) ?? "Unused by families"), 1)
            ]),
            t("div", Ks, [
              m.value ? (e(), R(Ee, {
                key: 0,
                label: "Field name",
                action: "Add field",
                "from-name": "",
                existing: D.attributes?.map((C) => C.code),
                onAdd: (C) => He(D, C)
              }, null, 8, ["existing", "onAdd"])) : r("", !0),
              k(a(Q), {
                type: "button",
                "aria-label": a(K)(D.namespace) + " settings",
                title: a(K)(D.namespace) + " settings",
                "aria-haspopup": "dialog",
                severity: "secondary",
                text: "",
                size: "small",
                onClick: (C) => M.value = D
              }, {
                default: x(() => [
                  k(a(ie), {
                    icon: "tabler:settings",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "title", "onClick"])
            ])
          ])
        ]),
        default: x(() => [
          (e(!0), s(X, null, se(D.attributes ?? [], (C, me) => (e(), R(it, {
            "route-section": "fields",
            "route-id": C.id === void 0 ? void 0 : fe(D.namespace, C),
            key: fe(D.namespace, C),
            open: T.value[fe(D.namespace, C)],
            "onUpdate:open": (F) => T.value[fe(D.namespace, C)] = F,
            title: a(K)(C.code),
            kind: a(ot)(d(C)),
            class: "pim-attr",
            "head-class": "pim-attr-row",
            "toggle-class": "field-toggle"
          }, xe({
            details: x(() => [
              C.cardinality && C.cardinality !== "one" ? (e(), R(a(Ce), {
                key: 0,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: x(() => [
                  te(g(c.find((F) => F.value === C.cardinality)?.label), 1)
                ]),
                _: 2
              }, 1024)) : r("", !0),
              C.scope?.length ? (e(), R(a(Ce), {
                key: 1,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: x(() => [
                  te("per " + g(C.scope.map(a(K)).join(", ")), 1)
                ]),
                _: 2
              }, 1024)) : r("", !0),
              C.index && C.index !== "none" ? (e(), R(a(Ce), {
                key: 2,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: x(() => [
                  te(g(ee[C.index] || "Filterable"), 1)
                ]),
                _: 2
              }, 1024)) : r("", !0),
              C.unique ? (e(), R(a(Ce), {
                key: 3,
                class: "kx-tag-sm",
                severity: "secondary"
              }, {
                default: x(() => [...L[7] || (L[7] = [
                  te("unique", -1)
                ])]),
                _: 1
              })) : r("", !0)
            ]),
            default: x(() => [
              t("div", Gs, [
                t("div", Ys, [
                  t("div", Zs, [
                    t("label", {
                      id: oe(D.namespace, C, "type")
                    }, "Type", 8, Qs)
                  ]),
                  k(a(Se), {
                    disabled: !m.value,
                    "aria-labelledby": oe(D.namespace, C, "type"),
                    "model-value": C.type,
                    options: O.value,
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self",
                    "onUpdate:modelValue": (F) => G(C, F)
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                t("div", Xs, [
                  t("div", ei, [
                    t("label", {
                      id: oe(D.namespace, C, "values")
                    }, "Values", 8, ti)
                  ]),
                  k(a(Se), {
                    disabled: !m.value,
                    "aria-labelledby": oe(D.namespace, C, "values"),
                    "model-value": C.cardinality ?? "one",
                    options: c,
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self",
                    "onUpdate:modelValue": (F) => E(C, "cardinality", F === "one" ? void 0 : F)
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue"])
                ]),
                V(C) ? (e(), s("div", li, [
                  t("div", ai, [
                    t("label", {
                      id: oe(D.namespace, C, "vocabulary")
                    }, "Vocabulary", 8, si)
                  ]),
                  k(a(Se), {
                    disabled: !m.value,
                    "aria-labelledby": oe(D.namespace, C, "vocabulary"),
                    "model-value": C.vocabulary ?? "",
                    "onUpdate:modelValue": (F) => E(C, "vocabulary", F),
                    options: [{ value: "", label: "Choose…" }, ...B.value.map((F) => ({ value: F, label: a(K)(F) }))],
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue", "options"])
                ])) : r("", !0),
                U(C) ? (e(), s("p", ii, "Choose the media types and file size this field accepts. Catalog readers can access attached files.")) : d(C)?.form === "ref" && !V(C) ? (e(), s("p", ni, g(S(C) ? "A link points to something managed by an installed plugin." : "A product reference points to another product in this catalog."), 1)) : r("", !0),
                S(C) ? (e(), s("div", oi, [
                  t("div", di, [
                    t("label", {
                      id: oe(D.namespace, C, "link")
                    }, "Link destination", 8, ri),
                    L[8] || (L[8] = t("span", { class: "pim-f-note" }, "choose what the field can point to", -1))
                  ]),
                  k(a(Se), {
                    disabled: !m.value,
                    "aria-labelledby": oe(D.namespace, C, "link"),
                    "model-value": C.config?.target ?? "",
                    "onUpdate:modelValue": (F) => f(C, F),
                    options: [{ value: "", label: "Choose…" }, ...l.options.link_kinds.map((F) => ({ value: F.kind, label: a(ue)(F.title, "Link kind") }))],
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue", "options"])
                ])) : r("", !0),
                t("div", ui, [
                  t("div", ci, [
                    t("label", {
                      id: oe(D.namespace, C, "width")
                    }, "Width", 8, mi),
                    L[9] || (L[9] = t("span", { class: "pim-f-note" }, "of a form row", -1))
                  ]),
                  k(a(zt), {
                    disabled: !m.value,
                    "aria-labelledby": oe(D.namespace, C, "width"),
                    "model-value": a(It)(l.schema, D.namespace, C),
                    options: a(v),
                    "allow-empty": !1,
                    "onUpdate:modelValue": (F) => C.width = F
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                t("div", pi, [
                  t("div", vi, [
                    t("label", {
                      id: oe(D.namespace, C, "scope")
                    }, "Varies per", 8, fi),
                    L[10] || (L[10] = t("span", { class: "pim-f-note" }, "dimensions the value depends on", -1))
                  ]),
                  k(Ie, {
                    disabled: !m.value,
                    labelledby: oe(D.namespace, C, "scope"),
                    "model-value": C.scope ?? [],
                    options: Y.value,
                    "onUpdate:modelValue": (F) => y(C, F)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                U(C) ? r("", !0) : (e(), s("div", {
                  key: 4,
                  class: "pim-f pim-w-half",
                  role: "group",
                  "aria-labelledby": oe(D.namespace, C, "default")
                }, [
                  t("div", gi, [
                    t("label", {
                      id: oe(D.namespace, C, "default")
                    }, "Default", 8, yi),
                    L[11] || (L[11] = t("span", { class: "pim-f-note" }, "when no value is set", -1))
                  ]),
                  k(Ms, {
                    disabled: !m.value,
                    attribute: C,
                    type: d(C),
                    onChange: (F) => E(C, "default", F)
                  }, null, 8, ["disabled", "attribute", "type", "onChange"])
                ], 8, bi)),
                d(C)?.config_schema ? (e(), s("div", {
                  key: 5,
                  class: "pim-f pim-w-full",
                  role: "group",
                  "aria-labelledby": oe(D.namespace, C, "config")
                }, [
                  t("div", ki, [
                    t("label", {
                      id: oe(D.namespace, C, "config")
                    }, "Type configuration", 8, _i)
                  ]),
                  k(Mt, {
                    disabled: !m.value,
                    schema: d(C).config_schema,
                    "model-value": C.config ?? {},
                    "onUpdate:modelValue": (F) => P(C, F)
                  }, null, 8, ["disabled", "schema", "model-value", "onUpdate:modelValue"])
                ], 8, hi)) : r("", !0)
              ]),
              k(Me, {
                class: "pim-field-advanced pim-ia-disclosure",
                label: "Advanced"
              }, {
                default: x(() => [
                  t("div", wi, [
                    t("div", $i, [
                      t("div", Ci, [
                        t("label", {
                          for: oe(D.namespace, C, "code")
                        }, "Integration key", 8, xi),
                        C.id !== void 0 ? (e(), s("span", Vi, "renaming keeps stored values")) : r("", !0)
                      ]),
                      k(a(at), {
                        disabled: !m.value,
                        id: oe(D.namespace, C, "code"),
                        type: "text",
                        value: C.code,
                        onInput: (F) => C.code = F.target.value,
                        class: "mono"
                      }, null, 8, ["disabled", "id", "value", "onInput"])
                    ]),
                    t("div", Si, [
                      t("div", ji, [
                        t("label", {
                          id: oe(D.namespace, C, "index")
                        }, "Search and filters", 8, Oi),
                        L[12] || (L[12] = t("span", { class: "pim-f-note" }, "choose how this field can be matched", -1))
                      ]),
                      k(a(Se), {
                        disabled: !m.value,
                        "aria-labelledby": oe(D.namespace, C, "index"),
                        "model-value": C.index ?? "none",
                        options: (d(C)?.indexes ?? ["none"]).map((F) => ({ value: F, label: ee[F] || a(K)(F) })),
                        "option-label": "label",
                        "option-value": "value",
                        appendTo: "self",
                        "onUpdate:modelValue": (F) => E(C, "index", F === "none" ? void 0 : F)
                      }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                    ]),
                    t("div", Ui, [
                      t("div", Ai, [
                        t("label", {
                          for: oe(D.namespace, C, "unique")
                        }, "Unique", 8, Ri),
                        L[13] || (L[13] = t("span", { class: "pim-f-note" }, "one holder per value, catalog wide", -1))
                      ]),
                      t("div", Pi, [
                        k(a(rt), {
                          "input-id": oe(D.namespace, C, "unique"),
                          "model-value": C.unique === !0,
                          disabled: !m.value || !!C.scope?.length || (C.cardinality ?? "one") !== "one",
                          "onUpdate:modelValue": (F) => E(C, "unique", F)
                        }, null, 8, ["input-id", "model-value", "disabled", "onUpdate:modelValue"]),
                        t("span", null, g(C.unique ? "Yes" : "No"), 1)
                      ])
                    ]),
                    (C.scope?.length ?? 0) > 0 && C.index && C.index !== "none" ? (e(), s("div", Ti, [
                      t("div", Ii, [
                        t("label", {
                          id: oe(D.namespace, C, "contexts")
                        }, "Filterable combinations", 8, qi),
                        L[14] || (L[14] = t("span", { class: "pim-f-note" }, "which combinations get an index", -1))
                      ]),
                      t("div", {
                        class: "pim-contexts",
                        role: "group",
                        "aria-labelledby": oe(D.namespace, C, "contexts")
                      }, [
                        (e(!0), s(X, null, se(q(C), (F, ke) => (e(), s("div", {
                          key: ke,
                          class: "pim-context-row"
                        }, [
                          (e(!0), s(X, null, se(C.scope, (_e) => (e(), s("div", {
                            key: _e,
                            class: "pim-context-field"
                          }, [
                            t("span", {
                              id: oe(D.namespace, C, "context-" + ke + "-" + _e),
                              class: "small muted"
                            }, g(a(K)(_e)), 9, Ni),
                            k(a(Se), {
                              disabled: !m.value,
                              "aria-labelledby": oe(D.namespace, C, "context-" + ke + "-" + _e),
                              "model-value": F[_e] ?? "",
                              options: p(_e),
                              class: "narrow",
                              appendTo: "self",
                              "onUpdate:modelValue": (ve) => F[_e] = ve
                            }, null, 8, ["disabled", "aria-labelledby", "model-value", "options", "onUpdate:modelValue"])
                          ]))), 128)),
                          m.value ? (e(), R(a(Q), {
                            key: 0,
                            type: "button",
                            "aria-label": "Remove context",
                            onClick: (_e) => q(C).splice(ke, 1),
                            text: "",
                            severity: "secondary",
                            size: "small"
                          }, {
                            default: x(() => [
                              k(a(ie), { icon: "tabler:x" })
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : r("", !0)
                        ]))), 128)),
                        m.value ? (e(), R(a(Q), {
                          key: 0,
                          type: "button",
                          onClick: (F) => h(C),
                          severity: "secondary",
                          outlined: "",
                          size: "small"
                        }, {
                          default: x(() => [
                            k(a(ie), {
                              icon: "tabler:plus",
                              "aria-hidden": "true"
                            }),
                            L[15] || (L[15] = te(" Add context", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : r("", !0)
                      ], 8, Di)
                    ])) : r("", !0)
                  ])
                ]),
                _: 2
              }, 1024),
              m.value ? (e(), s("div", Fi, [
                k(a(Q), {
                  type: "button",
                  onClick: (F) => qe(D, C),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: x(() => [
                    k(a(ie), { icon: "tabler:trash" }),
                    L[16] || (L[16] = te(" Remove field", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ])) : r("", !0)
            ]),
            _: 2
          }, [
            m.value ? {
              name: "actions",
              fn: x(() => [
                me > 0 ? (e(), R(a(Q), {
                  key: 0,
                  type: "button",
                  "aria-label": "Move " + a(K)(C.code) + " earlier",
                  onClick: (F) => le(F, D.attributes, me, me - 1),
                  text: "",
                  size: "small",
                  severity: "secondary"
                }, {
                  default: x(() => [
                    k(a(ie), {
                      icon: "tabler:arrow-up",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : r("", !0),
                me < (D.attributes?.length ?? 0) - 1 ? (e(), R(a(Q), {
                  key: 1,
                  type: "button",
                  class: "pim-move-later",
                  "aria-label": "Move " + a(K)(C.code) + " later",
                  onClick: (F) => le(F, D.attributes, me, me + 1),
                  text: "",
                  size: "small",
                  severity: "secondary"
                }, {
                  default: x(() => [
                    k(a(ie), {
                      icon: "tabler:arrow-down",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : r("", !0)
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["route-id", "open", "onUpdate:open", "title", "kind"]))), 128))
        ]),
        _: 2
      }, 1032, ["count", "show-actions"]))), 128)),
      k(wt, {
        visible: !!M.value,
        label: Z.value,
        onClose: L[6] || (L[6] = (D) => M.value = void 0)
      }, {
        default: x(() => [
          M.value ? (e(), s("section", {
            key: 0,
            class: "pim-ia-dialog",
            onKeydown: L[5] || (L[5] = dt(Le((D) => M.value = void 0, ["prevent"]), ["esc"]))
          }, [
            t("header", zi, [
              t("h2", Bi, g(Z.value), 1)
            ]),
            t("div", Mi, [
              t("label", {
                id: a(ne) + "-writers"
              }, "Sources allowed to write", 8, Li),
              k(a(vl), {
                disabled: !m.value,
                "aria-labelledby": a(ne) + "-writers",
                "model-value": M.value.write?.sources ?? [],
                options: _.value,
                "option-label": "label",
                "option-value": "value",
                placeholder: "Any source",
                "append-to": "self",
                "onUpdate:modelValue": L[2] || (L[2] = (D) => M.value.write = { sources: D })
              }, null, 8, ["disabled", "aria-labelledby", "model-value", "options"])
            ]),
            t("footer", Ei, [
              m.value ? (e(), R(a(Q), {
                key: 0,
                type: "button",
                label: "Remove field group",
                severity: "danger",
                text: "",
                onClick: L[3] || (L[3] = (D) => Ae(M.value))
              })) : r("", !0),
              k(a(Q), {
                type: "button",
                label: "Done",
                severity: "secondary",
                outlined: "",
                onClick: L[4] || (L[4] = (D) => M.value = void 0)
              })
            ])
          ], 32)) : r("", !0)
        ]),
        _: 1
      }, 8, ["visible", "label"])
    ]));
  }
}), Hi = { class: "muted small" }, Ji = { class: "pim-aspect" }, Ki = {
  key: 0,
  class: "small muted"
}, Gi = { class: "pim-fields" }, Yi = { class: "pim-f pim-w-full" }, Zi = { class: "pim-f-label" }, Qi = ["id"], Xi = { class: "pim-f-label" }, en = ["id"], tn = /* @__PURE__ */ ce({
  __name: "BuilderDimensions",
  props: {
    draft: {},
    schema: {}
  },
  emits: ["remove"],
  setup(l, { emit: u }) {
    const i = l, n = u, o = N(() => We(i.schema)), v = N(() => i.draft.dimensions ?? []), c = Ue();
    function m(_, O) {
      return c + "-" + _.name + "-" + O;
    }
    function w(_) {
      (i.draft.dimensions ??= []).push({ name: _, members: [] });
    }
    function j(_) {
      const O = [];
      for (const d of i.draft.aspects ?? []) for (const V of d.attributes ?? []) V.scope?.includes(_.name) && O.push(`${K(V.code)} (${K(d.namespace)})`);
      for (const d of i.draft.families ?? []) for (const V of d.requirements ?? []) V.context && _.name in V.context && O.push(`${K(V.id)} (${K(d.code)})`);
      return O;
    }
    function W(_) {
      j(_).length || (v.value.splice(v.value.indexOf(_), 1), i.schema.declaration.dimensions?.some((O) => O.name === _.name) && n("remove", "dimensions", _.name));
    }
    function H(_, O) {
      if (_.members = O, _.fallback)
        for (const d of Object.keys(_.fallback)) O.includes(d) || delete _.fallback[d];
    }
    function Y(_, O) {
      return _.fallback?.[O] ?? [];
    }
    function B(_, O, d) {
      const V = { ..._.fallback ?? {} };
      d.length ? V[O] = d : delete V[O], Object.keys(V).length ? _.fallback = V : delete _.fallback;
    }
    return (_, O) => (e(), R(st, {
      count: v.value.length,
      columns: ["details", "usage"]
    }, xe({
      default: x(() => [
        (e(!0), s(X, null, se(v.value, (d) => (e(), R(it, {
          "route-section": "dimensions",
          "route-id": d.name,
          title: a(K)(d.name),
          key: d.name,
          usage: j(d).length ? "Used in " + j(d).length + " places" : "Unused"
        }, xe({
          details: x(() => [
            t("span", Hi, g(d.members.map(a(K)).join(", ") || "No allowed values"), 1)
          ]),
          default: x(() => [
            t("div", Ji, [
              j(d).length ? (e(), s("p", Ki, "Used by " + g(j(d).join(", ")), 1)) : r("", !0),
              t("div", Gi, [
                t("div", Yi, [
                  t("div", Zi, [
                    t("label", {
                      id: m(d, "members")
                    }, "Allowed values", 8, Qi),
                    O[0] || (O[0] = t("span", { class: "pim-f-note" }, "for example, English and French for Language", -1))
                  ]),
                  k(Ie, {
                    disabled: !o.value,
                    labelledby: m(d, "members"),
                    "model-value": d.members,
                    free: "",
                    placeholder: "add member",
                    "onUpdate:modelValue": (V) => H(d, V)
                  }, null, 8, ["disabled", "labelledby", "model-value", "onUpdate:modelValue"])
                ]),
                (e(!0), s(X, null, se(d.members, (V) => (e(), s("div", {
                  key: V,
                  class: "pim-f pim-w-half"
                }, [
                  t("div", Xi, [
                    t("label", {
                      id: m(d, "fallback-" + encodeURIComponent(V))
                    }, g(V) + " falls back to", 9, en),
                    O[1] || (O[1] = t("span", { class: "pim-f-note" }, "in order, when it has no value", -1))
                  ]),
                  k(Ie, {
                    disabled: !o.value,
                    labelledby: m(d, "fallback-" + encodeURIComponent(V)),
                    "model-value": Y(d, V),
                    options: d.members.filter((U) => U !== V).map((U) => ({ value: U })),
                    "onUpdate:modelValue": (U) => B(d, V, U)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]))), 128))
              ])
            ])
          ]),
          _: 2
        }, [
          o.value ? {
            name: "actions",
            fn: x(() => [
              k(a(Q), {
                type: "button",
                disabled: j(d).length > 0,
                "aria-label": "Remove " + a(K)(d.name),
                title: j(d).length ? "Take the dimension off these first" : "",
                onClick: (V) => W(d),
                text: "",
                severity: "secondary",
                size: "small"
              }, {
                default: x(() => [
                  k(a(ie), { icon: "tabler:trash" })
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
        fn: x(() => [
          k(Ee, {
            label: "Dimension name",
            "from-name": "",
            action: "Add dimension",
            existing: v.value.map((d) => d.name),
            onAdd: w
          }, {
            default: x(() => [...O[2] || (O[2] = [
              t("span", { class: "muted small" }, "A dimension lets a value differ per member, with fallbacks between members.", -1)
            ])]),
            _: 1
          }, 8, ["existing"])
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["count"]));
  }
}), ln = { class: "muted small" }, an = { class: "pim-aspect" }, sn = { class: "row small" }, nn = {
  key: 1,
  class: "muted small"
}, on = {
  key: 2,
  class: "pim-stack tight pim-terms"
}, dn = {
  key: 0,
  class: "muted small"
}, rn = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, un = {
  key: 3,
  class: "pim-responsive-table"
}, cn = {
  class: "pim-grid compact",
  "aria-label": "Vocabulary terms"
}, mn = { key: 0 }, pn = { key: 1 }, vn = {
  key: 0,
  class: "muted"
}, fn = {
  key: 1,
  class: "num"
}, bn = {
  role: "list",
  class: "pim-stacked-list",
  "aria-label": "Vocabulary terms"
}, gn = {
  key: 0,
  class: "pim-stacked-meta muted small"
}, yn = {
  key: 4,
  class: "muted small"
}, hn = { class: "row wrap" }, kn = {
  key: 5,
  class: "row wrap pim-add-row"
}, _n = {
  key: 0,
  class: "pim-config-overrides"
}, wn = /* @__PURE__ */ ce({
  __name: "BuilderVocabularies",
  props: {
    catalogId: {},
    draft: {},
    schema: {}
  },
  emits: ["remove"],
  setup(l, { emit: u }) {
    const i = l, n = u, o = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}(?![\s\S])/, v = N(() => We(i.schema)), c = N(() => i.schema.access.admin && i.schema.access.write), m = N(() => i.draft.vocabularies ?? []);
    function w(G) {
      (i.draft.vocabularies ??= []).push({ code: G });
    }
    function j(G) {
      m.value.splice(m.value.indexOf(G), 1), i.schema.declaration.vocabularies?.some((P) => P.code === G.code) && n("remove", "vocabularies", G.code);
    }
    function W(G) {
      return !!i.schema.vocabularies[G];
    }
    const H = J({}), Y = J({}), B = J({}), _ = J({}), O = J({}), d = J({}), V = J({}), U = J({});
    function S(G) {
      return !!(O.value[G] || d.value[G]);
    }
    async function I(G, P) {
      O.value[G] = !0, delete V.value[G];
      try {
        const f = await he.termsPage(i.catalogId, G, P);
        Y.value[G] = f.terms, _.value[G] = P, B.value[G] = f.next;
        const y = T(G);
        f.terms.some((E) => E.retired && E.code === y.parent) && (y.parent = "");
      } catch (f) {
        V.value[G] = { errors: [Be(f, "Could not load terms.")], read: { after: P } };
      } finally {
        O.value[G] = !1;
      }
    }
    function ee(G) {
      H.value[G] = !H.value[G], H.value[G] && !S(G) && !Y.value[G] && !V.value[G] && I(G);
    }
    function T(G) {
      return U.value[G] ?? (U.value[G] = { code: "", label: "", parent: "" });
    }
    function ne(G, P) {
      const f = Y.value[G]?.find((y) => y.code === P);
      return f ? Ke(f) : K(P);
    }
    function Ve(G) {
      return [{ value: "", label: "No parent" }, ...(Y.value[G] ?? []).filter((P) => !P.retired).map((P) => ({ value: P.code, label: Ke(P) }))];
    }
    function $e(G, P, f) {
      V.value[G] = { errors: P?.findings?.length ? P.findings.map((y) => ({ message: y.message ?? f, code: y.code })) : [{ message: f }] };
    }
    async function fe(G) {
      const P = T(G.code);
      if (!(!c.value || !o.test(P.code))) {
        d.value[G.code] = !0, delete V.value[G.code];
        try {
          const f = { term: { vocabulary: G.code, code: P.code }, labels: { en: P.label || K(P.code) } };
          G.hierarchical && P.parent && (f.parent = P.parent);
          const E = (await he.apply(i.catalogId, [f])).outcomes[0];
          if (E?.outcome !== "created" && E?.outcome !== "updated") {
            $e(G.code, E, "The term was not accepted.");
            return;
          }
          U.value[G.code] = { code: "", label: "", parent: "" }, he.invalidateTerms(i.catalogId), await I(G.code, _.value[G.code]);
        } catch (f) {
          V.value[G.code] = { errors: [Be(f, "Could not add the term.")] };
        } finally {
          d.value[G.code] = !1;
        }
      }
    }
    async function oe(G, P, f) {
      if (c.value && !(f && !await lt.confirm({ header: "Retire term?", message: `Retire ${Ke(P)}? Term changes save immediately. You can restore this term later.`, acceptLabel: "Retire", rejectLabel: "Cancel" }))) {
        d.value[G.code] = !0, delete V.value[G.code];
        try {
          const E = (await he.apply(i.catalogId, [{ term: { vocabulary: G.code, code: P.code }, retired: f }])).outcomes[0];
          if (!E || !["updated", "unchanged"].includes(E.outcome)) {
            $e(G.code, E, "The term change was not accepted.");
            return;
          }
          f && T(G.code).parent === P.code && (T(G.code).parent = ""), he.invalidateTerms(i.catalogId), await I(G.code, _.value[G.code]);
        } catch (y) {
          V.value[G.code] = { errors: [Be(y, "Could not change the term.")] };
        } finally {
          d.value[G.code] = !1;
        }
      }
    }
    return (G, P) => (e(), R(st, {
      count: m.value.length,
      columns: ["details"]
    }, xe({
      default: x(() => [
        (e(!0), s(X, null, se(m.value, (f) => (e(), R(it, {
          "route-section": "vocabularies",
          "route-id": f.code,
          title: a(K)(f.code),
          key: f.code
        }, {
          details: x(() => [
            t("span", ln, g(f.hierarchical ? "Hierarchical" : "Flat"), 1)
          ]),
          actions: x(() => [
            v.value ? (e(), R(a(Q), {
              key: 0,
              type: "button",
              "aria-label": "Remove " + a(K)(f.code),
              onClick: (y) => j(f),
              text: "",
              severity: "secondary",
              size: "small"
            }, {
              default: x(() => [
                k(a(ie), { icon: "tabler:trash" })
              ]),
              _: 1
            }, 8, ["aria-label", "onClick"])) : r("", !0)
          ]),
          default: x(() => [
            t("div", an, [
              t("label", sn, [
                k(a(rt), {
                  disabled: !v.value,
                  "aria-label": "Hierarchical " + a(K)(f.code),
                  "model-value": f.hierarchical === !0,
                  "onUpdate:modelValue": (y) => y ? f.hierarchical = !0 : delete f.hierarchical
                }, null, 8, ["disabled", "aria-label", "model-value", "onUpdate:modelValue"]),
                P[0] || (P[0] = t("span", null, "Hierarchical", -1))
              ]),
              W(f.code) ? (e(), R(a(Q), {
                key: 0,
                type: "button",
                onClick: (y) => ee(f.code),
                severity: "secondary",
                outlined: "",
                size: "small"
              }, {
                default: x(() => [
                  k(a(ie), {
                    icon: "tabler:adjustments",
                    "aria-hidden": "true"
                  }),
                  te(" " + g(H.value[f.code] ? "Hide terms" : "Terms"), 1)
                ]),
                _: 2
              }, 1032, ["onClick"])) : v.value ? (e(), s("span", nn, "Apply the schema before adding terms.")) : r("", !0),
              H.value[f.code] ? (e(), s("div", on, [
                c.value ? (e(), s("p", dn, "Term changes save immediately.")) : r("", !0),
                O.value[f.code] ? (e(), s("div", rn, "Loading terms…")) : V.value[f.code] ? (e(!0), s(X, { key: 2 }, se(V.value[f.code].errors, (y, E) => (e(), R(mt, {
                  key: E,
                  error: y
                }, {
                  default: x(() => [
                    V.value[f.code].read ? (e(), R(a(Q), {
                      key: 0,
                      type: "button",
                      onClick: (q) => I(f.code, V.value[f.code].read?.after),
                      severity: "secondary",
                      outlined: "",
                      size: "small"
                    }, {
                      default: x(() => [...P[1] || (P[1] = [
                        te("Retry", -1)
                      ])]),
                      _: 1
                    }, 8, ["onClick"])) : r("", !0)
                  ]),
                  _: 2
                }, 1032, ["error"]))), 128)) : r("", !0),
                (Y.value[f.code] ?? []).length ? (e(), s("div", un, [
                  t("table", cn, [
                    t("thead", null, [
                      t("tr", null, [
                        P[2] || (P[2] = t("th", null, "Term", -1)),
                        f.hierarchical ? (e(), s("th", mn, "Parent")) : r("", !0),
                        l.schema.access.admin ? (e(), s("th", pn)) : r("", !0)
                      ])
                    ]),
                    t("tbody", null, [
                      (e(!0), s(X, null, se(Y.value[f.code], (y) => (e(), s("tr", {
                        key: y.code,
                        class: Oe({ muted: y.retired })
                      }, [
                        t("td", null, [
                          te(g(a(Ke)(y)) + " ", 1),
                          y.retired ? (e(), R(a(Ce), {
                            key: 0,
                            severity: "secondary",
                            value: "Retired"
                          })) : r("", !0)
                        ]),
                        f.hierarchical ? (e(), s("td", vn, g(y.parent ? ne(f.code, y.parent) : "—"), 1)) : r("", !0),
                        l.schema.access.admin ? (e(), s("td", fn, [
                          k(a(Q), {
                            type: "button",
                            disabled: !c.value || S(f.code),
                            onClick: (E) => oe(f, y, !y.retired),
                            text: "",
                            severity: "secondary",
                            size: "small"
                          }, {
                            default: x(() => [
                              te(g(y.retired ? "Restore" : "Retire"), 1)
                            ]),
                            _: 2
                          }, 1032, ["disabled", "onClick"])
                        ])) : r("", !0)
                      ], 2))), 128))
                    ])
                  ]),
                  t("ul", bn, [
                    (e(!0), s(X, null, se(Y.value[f.code], (y) => (e(), s("li", {
                      key: y.code,
                      class: Oe(["pim-stacked-row", { muted: y.retired }])
                    }, [
                      t("div", null, [
                        te(g(a(Ke)(y)) + " ", 1),
                        y.retired ? (e(), R(a(Ce), {
                          key: 0,
                          severity: "secondary",
                          value: "Retired"
                        })) : r("", !0)
                      ]),
                      f.hierarchical && y.parent ? (e(), s("div", gn, "Parent: " + g(ne(f.code, y.parent)), 1)) : r("", !0),
                      l.schema.access.admin ? (e(), R(a(Q), {
                        key: 1,
                        type: "button",
                        disabled: !c.value || S(f.code),
                        onClick: (E) => oe(f, y, !y.retired),
                        text: "",
                        severity: "secondary",
                        size: "small"
                      }, {
                        default: x(() => [
                          te(g(y.retired ? "Restore" : "Retire"), 1)
                        ]),
                        _: 2
                      }, 1032, ["disabled", "onClick"])) : r("", !0)
                    ], 2))), 128))
                  ])
                ])) : Y.value[f.code] && !S(f.code) && !V.value[f.code] ? (e(), s("p", yn, "No terms yet.")) : r("", !0),
                t("div", hn, [
                  k(a(Q), {
                    type: "button",
                    disabled: S(f.code) || !_.value[f.code],
                    onClick: (y) => I(f.code),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: x(() => [
                      k(a(ie), {
                        icon: "tabler:chevrons-left",
                        "aria-hidden": "true"
                      }),
                      P[3] || (P[3] = te(" First terms", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled", "onClick"]),
                  k(a(Q), {
                    type: "button",
                    disabled: S(f.code) || !B.value[f.code],
                    onClick: (y) => I(f.code, B.value[f.code]),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: x(() => [
                      k(a(ie), {
                        icon: "tabler:chevron-right",
                        "aria-hidden": "true"
                      }),
                      P[4] || (P[4] = te(" Next terms", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled", "onClick"])
                ]),
                l.schema.access.admin ? (e(), s("div", kn, [
                  k(a(at), {
                    modelValue: T(f.code).label,
                    "onUpdate:modelValue": (y) => T(f.code).label = y,
                    disabled: !c.value || S(f.code),
                    "aria-label": "Term name in English",
                    type: "text",
                    placeholder: "Term name"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                  k(a(at), {
                    modelValue: T(f.code).code,
                    "onUpdate:modelValue": (y) => T(f.code).code = y,
                    disabled: !c.value || S(f.code),
                    type: "text",
                    "aria-label": "Short term name",
                    placeholder: "Short name for imports",
                    class: "narrow"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                  f.hierarchical ? (e(), R(a(Se), {
                    key: 0,
                    modelValue: T(f.code).parent,
                    "onUpdate:modelValue": (y) => T(f.code).parent = y,
                    disabled: !c.value || S(f.code),
                    class: "narrow",
                    "aria-label": "Parent term",
                    placeholder: "No parent",
                    options: Ve(f.code),
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "options"])) : r("", !0),
                  k(a(Q), {
                    type: "button",
                    disabled: !c.value || S(f.code) || !o.test(T(f.code).code),
                    onClick: (y) => fe(f),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: x(() => [
                      k(a(ie), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      P[5] || (P[5] = te(" Add term", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled", "onClick"])
                ])) : r("", !0),
                k(Me, {
                  class: "pim-ia-disclosure",
                  label: "Integration keys"
                }, {
                  default: x(() => [
                    (Y.value[f.code] ?? []).length ? (e(), s("dl", _n, [
                      (e(!0), s(X, null, se(Y.value[f.code], (y) => (e(), s(X, {
                        key: y.code
                      }, [
                        t("dt", null, g(a(Ke)(y)), 1),
                        t("dd", null, [
                          t("code", null, g(y.code), 1)
                        ])
                      ], 64))), 128))
                    ])) : r("", !0)
                  ]),
                  _: 2
                }, 1024)
              ])) : r("", !0)
            ])
          ]),
          _: 2
        }, 1032, ["route-id", "title"]))), 128))
      ]),
      _: 2
    }, [
      v.value ? {
        name: "add",
        fn: x(() => [
          k(Ee, {
            label: "Vocabulary name",
            "from-name": "",
            action: "Add vocabulary",
            existing: m.value.map((f) => f.code),
            onAdd: w
          }, {
            default: x(() => [...P[6] || (P[6] = [
              t("span", { class: "muted small" }, "Select fields pick their values from a vocabulary's terms.", -1)
            ])]),
            _: 1
          }, 8, ["existing"])
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["count"]));
  }
}), $n = { class: "pim-stack" }, Cn = { class: "muted small" }, xn = { class: "muted small" }, Vn = { class: "pim-aspect" }, Sn = { class: "pim-ia-action pim-family-fields" }, jn = { class: "pim-f" }, On = { class: "pim-f-label" }, Un = ["id"], An = ["id"], Rn = { class: "pim-aspect" }, Pn = { class: "pim-stack tight" }, Tn = { class: "pim-level-head" }, In = { class: "pim-fields" }, qn = { class: "pim-f pim-w-half" }, Dn = { class: "pim-f-label" }, Nn = ["id"], Fn = { class: "pim-f pim-w-half" }, zn = { class: "pim-f-label" }, Bn = ["id"], Mn = { class: "pim-aspect" }, Ln = { class: "pim-stack tight" }, En = { class: "pim-level-head" }, Wn = { class: "muted small" }, Hn = { class: "pim-fields" }, Jn = { class: "pim-f-label" }, Kn = ["id"], Gn = { class: "pim-f pim-w-half" }, Yn = { class: "pim-f-label" }, Zn = ["id"], Qn = { class: "pim-f pim-w-half" }, Xn = { class: "pim-f-label" }, eo = ["id"], to = {
  key: 0,
  class: "pim-aspect pim-family-remove"
}, lo = /* @__PURE__ */ ce({
  __name: "BuilderFamilies",
  props: {
    draft: {},
    schema: {},
    options: {}
  },
  emits: ["remove", "fields", "variant-field"],
  setup(l, { emit: u }) {
    const i = l, n = u, o = Ue();
    function v(P, f) {
      return o + "-" + P.code + "-" + f;
    }
    const c = N(() => We(i.schema)), m = N(() => (i.draft.families ?? []).filter((P) => P.code !== "generic")), w = N(() => {
      const P = new Set(i.draft.plugins?.map((f) => f.use));
      return Object.entries(i.schema.attributes).filter(([, f]) => f.plugin && P.has(f.plugin));
    }), j = N(() => {
      const P = (i.draft.aspects ?? []).map((y) => y.namespace), f = [...new Set(w.value.map(([y]) => y.split(".")[0]))];
      return [...P, ...f.filter((y) => !P.includes(y))].map((y) => ({ value: y, label: K(y) }));
    });
    function W(P) {
      const f = j.value, y = (P.aspects ?? []).filter((E) => !f.some((q) => q.value === E));
      return [...f, ...y.map((E) => ({ value: E, label: K(E) }))];
    }
    const H = N(() => new Map(i.options.types.map((P) => [P.id, P.form])));
    function Y(P, f = []) {
      const y = /* @__PURE__ */ new Map();
      return [.../* @__PURE__ */ new Set([...P, ...f])].map((q) => {
        const [p, h] = q.split(".", 2), M = K(h ?? p);
        return y.set(M, (y.get(M) ?? 0) + 1), { value: q, label: M, group: h ? K(p) : void 0 };
      }).map(({ value: q, label: p, group: h }) => ({
        value: q,
        label: p,
        detail: y.get(p) > 1 ? h : void 0
      }));
    }
    const B = N(() => {
      const P = /* @__PURE__ */ new Map();
      function f(y, E, q = [], p = "one") {
        const h = !!E && E !== "text" && E !== "record" && q.length === 0 && p === "one";
        P.set(y, h);
      }
      for (const y of i.draft.aspects ?? [])
        for (const E of y.attributes ?? []) {
          const q = y.namespace + "." + E.code;
          f(q, H.value.get(E.type), E.scope, E.cardinality);
        }
      for (const [y, E] of w.value) f(y, E.form, E.scope, E.cardinality);
      return P;
    });
    function _(P) {
      return [...B.value.keys()].filter((f) => P.aspects?.includes(f.split(".")[0]));
    }
    function O(P, f, y) {
      const E = f[y] ?? [], q = new Set(T(P).flatMap((h) => [...h.axes ?? [], ...h.own ?? []])), p = _(P).filter((h) => E.includes(h) || !q.has(h) && (y === "own" || B.value.get(h)));
      return Y(p, E);
    }
    const d = N(() => i.draft.channels ?? []);
    function V(P, f) {
      return d.value.filter((y) => (!y.families?.length || y.families.includes(P.code)) && (!f || y.requirements?.includes(f))).map((y) => K(y.id));
    }
    const U = N(() => i.draft.dimensions ?? []), S = J({});
    function I(P) {
      (i.draft.families ??= []).push({ code: P, aspects: [] }), S.value[P] = !0;
    }
    function ee(P) {
      i.draft.families.splice(i.draft.families.indexOf(P), 1), i.schema.declaration.families?.some((f) => f.code === P.code) && n("remove", "families", P.code);
    }
    function T(P) {
      return P.variation ?? [];
    }
    function ne(P) {
      return T(P).map((f) => ({
        level: f,
        axes: O(P, f, "axes"),
        own: O(P, f, "own")
      }));
    }
    function Ve(P) {
      (P.variation ??= []).push({ axes: [] });
    }
    function $e(P) {
      return P.requirements ?? [];
    }
    function fe(P, f) {
      (P.requirements ??= []).push({ id: f, require: [] });
    }
    function oe(P, f) {
      return P.context?.[f] ?? "";
    }
    function G(P, f, y) {
      const E = { ...P.context ?? {} };
      y ? E[f] = y : delete E[f], Object.keys(E).length ? P.context = E : delete P.context;
    }
    return (P, f) => (e(), s("div", $n, [
      k(st, {
        count: m.value.length,
        columns: ["details"]
      }, xe({
        default: x(() => [
          (e(!0), s(X, null, se(m.value, (y) => (e(), R(it, {
            "route-section": "families",
            "route-id": y.code,
            key: y.code,
            open: S.value[y.code],
            "onUpdate:open": (E) => S.value[y.code] = E,
            title: a(K)(y.code)
          }, {
            details: x(() => [
              t("span", Cn, g(_(y).length) + " fields", 1),
              T(y).length ? (e(), R(a(Ce), {
                key: 0,
                severity: "secondary",
                value: T(y).length + (T(y).length === 1 ? " variant level" : " variant levels")
              }, null, 8, ["value"])) : r("", !0),
              t("span", xn, g(V(y).join(", ") || "No release channels"), 1)
            ]),
            default: x(() => [
              t("div", Vn, [
                t("div", Sn, [
                  t("div", jn, [
                    t("div", On, [
                      t("label", {
                        id: v(y, "groups")
                      }, "Field groups", 8, Un)
                    ]),
                    t("p", {
                      id: v(y, "groups-help"),
                      class: "muted small pim-axis-help"
                    }, "Choose the groups that appear on this family’s product forms.", 8, An),
                    k(a(vl), {
                      disabled: !c.value,
                      "aria-labelledby": v(y, "groups"),
                      "aria-describedby": v(y, "groups-help"),
                      "model-value": y.aspects ?? [],
                      options: W(y),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "Choose field groups",
                      display: "chip",
                      "append-to": "self",
                      "onUpdate:modelValue": (E) => a(Ge)(y, "aspects", E)
                    }, null, 8, ["disabled", "aria-labelledby", "aria-describedby", "model-value", "options", "onUpdate:modelValue"])
                  ]),
                  y.aspects?.length ? (e(), R(a(Q), {
                    key: 0,
                    type: "button",
                    label: "View family fields",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: (E) => n("fields", y.code)
                  }, null, 8, ["onClick"])) : r("", !0)
                ])
              ]),
              t("div", Rn, [
                f[4] || (f[4] = t("header", { class: "pim-aspect-head" }, [
                  t("h3", null, "Variants")
                ], -1)),
                f[5] || (f[5] = t("p", { class: "muted small pim-axis-help" }, "Choose what makes one variant different from another. Each field can be used once.", -1)),
                t("div", Pn, [
                  (e(!0), s(X, null, se(ne(y), ({ level: E, axes: q, own: p }, h) => (e(), s("div", {
                    key: h,
                    class: "pim-level"
                  }, [
                    t("div", Tn, [
                      t("strong", null, "Level " + g(h + 1), 1),
                      c.value ? (e(), R(a(Q), {
                        key: 0,
                        type: "button",
                        "aria-label": "Remove level",
                        onClick: (M) => T(y).splice(h, 1),
                        text: "",
                        severity: "secondary",
                        size: "small"
                      }, {
                        default: x(() => [
                          k(a(ie), { icon: "tabler:x" })
                        ]),
                        _: 1
                      }, 8, ["onClick"])) : r("", !0)
                    ]),
                    t("div", In, [
                      t("div", qn, [
                        t("div", Dn, [
                          t("label", {
                            id: v(y, h + "-axes")
                          }, "Distinguish variants by", 8, Nn)
                        ]),
                        f[1] || (f[1] = t("p", { class: "muted small pim-axis-help" }, "Use a field with a single value and no dimensions, such as Integer. Text and record fields are excluded.", -1)),
                        c.value && !q.length ? (e(), s(X, { key: 0 }, [
                          f[0] || (f[0] = t("p", { class: "muted small pim-axis-help" }, "No eligible field is available in this family. Choose its field group above, or create the field first and choose its group when you return.", -1)),
                          k(a(Q), {
                            type: "button",
                            label: "Create a field in Fields",
                            severity: "secondary",
                            outlined: "",
                            size: "small",
                            class: "pim-form-action",
                            onClick: (M) => n("variant-field", y.code)
                          }, null, 8, ["onClick"])
                        ], 64)) : (e(), R(Ie, {
                          key: 1,
                          disabled: !c.value,
                          dropdown: "",
                          labelledby: v(y, h + "-axes"),
                          "model-value": E.axes ?? [],
                          options: q,
                          placeholder: "Choose a field",
                          "onUpdate:modelValue": (M) => E.axes = M
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"]))
                      ]),
                      t("div", Fn, [
                        t("div", zn, [
                          t("label", {
                            id: v(y, h + "-owned")
                          }, "Other fields edited here", 8, Bn)
                        ]),
                        f[2] || (f[2] = t("p", { class: "muted small pim-axis-help" }, "Other fields you edit at this level.", -1)),
                        k(Ie, {
                          disabled: !c.value,
                          dropdown: "",
                          labelledby: v(y, h + "-owned"),
                          "model-value": E.own ?? [],
                          options: p,
                          placeholder: "Add a field",
                          "onUpdate:modelValue": (M) => M.length ? E.own = M : delete E.own
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                      ])
                    ])
                  ]))), 128)),
                  c.value ? (e(), R(a(Q), {
                    key: 0,
                    type: "button",
                    class: "pim-add-level",
                    onClick: (E) => Ve(y),
                    severity: "secondary",
                    outlined: "",
                    size: "small"
                  }, {
                    default: x(() => [
                      k(a(ie), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      }),
                      f[3] || (f[3] = te(" Add level", -1))
                    ]),
                    _: 1
                  }, 8, ["onClick"])) : r("", !0)
                ])
              ]),
              t("div", Mn, [
                f[8] || (f[8] = t("header", { class: "pim-family-requirements-head" }, [
                  t("h3", null, "Release requirements"),
                  t("p", { class: "muted small" }, "Choose what products need before they can be released to a channel.")
                ], -1)),
                t("div", Ln, [
                  (e(!0), s(X, null, se($e(y), (E, q) => (e(), s("div", {
                    key: E.id,
                    class: "pim-level"
                  }, [
                    t("div", En, [
                      t("div", null, [
                        t("strong", null, g(a(K)(E.id)), 1),
                        t("p", Wn, g(V(y, E.id).join(", ") || "Unused by channels"), 1)
                      ]),
                      c.value ? (e(), R(a(Q), {
                        key: 0,
                        type: "button",
                        "aria-label": "Remove requirement",
                        onClick: (p) => $e(y).splice(q, 1),
                        text: "",
                        severity: "secondary",
                        size: "small"
                      }, {
                        default: x(() => [
                          k(a(ie), { icon: "tabler:x" })
                        ]),
                        _: 1
                      }, 8, ["onClick"])) : r("", !0)
                    ]),
                    t("div", Hn, [
                      (e(!0), s(X, null, se(U.value, (p) => (e(), s("div", {
                        key: p.name,
                        class: "pim-f pim-w-third"
                      }, [
                        t("div", Jn, [
                          t("label", {
                            id: v(y, E.id + "-context-" + p.name)
                          }, g(a(K)(p.name)), 9, Kn)
                        ]),
                        k(a(Se), {
                          disabled: !c.value,
                          "aria-labelledby": v(y, E.id + "-context-" + p.name),
                          "model-value": oe(E, p.name),
                          "onUpdate:modelValue": (h) => G(E, p.name, h),
                          options: [{ value: "", label: "not stated" }, { value: "all", label: "all members" }, ...p.members.map((h) => ({ value: h, label: String(h) }))],
                          "option-label": "label",
                          "option-value": "value",
                          appendTo: "self"
                        }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue", "options"])
                      ]))), 128)),
                      t("div", Gn, [
                        t("div", Yn, [
                          t("label", {
                            id: v(y, E.id + "-required")
                          }, "Required", 8, Zn)
                        ]),
                        f[6] || (f[6] = t("p", { class: "muted small pim-axis-help" }, "These fields must have a value.", -1)),
                        k(Ie, {
                          disabled: !c.value,
                          dropdown: "",
                          labelledby: v(y, E.id + "-required"),
                          "model-value": E.require ?? [],
                          placeholder: "Add a required field",
                          options: Y(_(y), E.require),
                          "onUpdate:modelValue": (p) => a(Ge)(E, "require", p)
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                      ]),
                      t("div", Qn, [
                        t("div", Xn, [
                          t("label", {
                            id: v(y, E.id + "-authored")
                          }, "Entered for this context", 8, eo)
                        ]),
                        f[7] || (f[7] = t("p", { class: "muted small pim-axis-help" }, "These fields need a value set directly for the selected context.", -1)),
                        k(Ie, {
                          disabled: !c.value,
                          dropdown: "",
                          labelledby: v(y, E.id + "-authored"),
                          "model-value": E.authored ?? [],
                          placeholder: "Add a field to author",
                          options: Y(_(y), E.authored),
                          "onUpdate:modelValue": (p) => a(Ge)(E, "authored", p)
                        }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                      ])
                    ])
                  ]))), 128)),
                  c.value ? (e(), R(Ee, {
                    key: 0,
                    label: "Requirement name",
                    action: "Add requirement",
                    "from-name": "",
                    existing: $e(y).map((E) => E.id),
                    onAdd: (E) => fe(y, E)
                  }, null, 8, ["existing", "onAdd"])) : r("", !0)
                ])
              ]),
              c.value ? (e(), s("div", to, [
                k(a(Q), {
                  type: "button",
                  label: "Remove family",
                  severity: "danger",
                  text: "",
                  size: "small",
                  onClick: (E) => ee(y)
                }, null, 8, ["onClick"])
              ])) : r("", !0)
            ]),
            _: 2
          }, 1032, ["route-id", "open", "onUpdate:open", "title"]))), 128))
        ]),
        _: 2
      }, [
        c.value ? {
          name: "head",
          fn: x(() => [
            k(Ee, {
              label: "Family name",
              action: "Add family",
              "from-name": "",
              existing: m.value.map((y) => y.code),
              onAdd: I
            }, null, 8, ["existing"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])
    ]));
  }
}), ao = { class: "pim-principal-list" }, so = {
  key: 1,
  class: "row wrap"
}, io = {
  key: 1,
  class: "small muted"
}, no = { class: "pim-f" }, oo = ["for"], ro = ["id"], uo = /* @__PURE__ */ ce({
  __name: "PrincipalList",
  props: {
    modelValue: {},
    catalogId: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(l, { emit: u }) {
    const i = l, n = u, o = J(!1), v = J(""), c = Ue(), m = Ue(), w = J({}), j = J();
    let W = 0;
    be(() => i.modelValue, async (O) => {
      const d = ++W;
      try {
        const V = await bl(i.catalogId ?? "", O);
        d === W && (w.value = V, j.value = void 0);
      } catch (V) {
        d === W && (w.value = {}, j.value = Be(V, "Could not load the names of these people."));
      }
    }, { immediate: !0, deep: !0 }), Ze(() => {
      W++;
    });
    function H(O) {
      return w.value[O] ?? ue(O, "Person");
    }
    Jl(async () => {
      try {
        await ta("wc-principal-picker"), o.value = !0;
      } catch {
        o.value = !1;
      }
    });
    function Y(O) {
      i.disabled || !O.trim() || i.modelValue.includes(O.trim()) || (n("update:modelValue", [...i.modelValue, O.trim()]), v.value = "");
    }
    function B(O) {
      const d = O.detail;
      if (!d || typeof d != "object") return;
      const V = d, U = V.principal_id ?? V.id;
      typeof U == "string" && Y(U);
    }
    function _(O) {
      i.disabled || n("update:modelValue", i.modelValue.filter((d) => d !== O));
    }
    return (O, d) => (e(), s("div", ao, [
      j.value ? (e(), R(mt, {
        key: 0,
        error: j.value
      }, null, 8, ["error"])) : r("", !0),
      l.modelValue.length ? (e(), s("div", so, [
        (e(!0), s(X, null, se(l.modelValue, (V) => (e(), R(a(Ce), {
          key: V,
          severity: "secondary"
        }, {
          default: x(() => [
            t("span", null, g(H(V)), 1),
            l.disabled ? r("", !0) : (e(), R(a(Q), {
              key: 0,
              text: "",
              size: "small",
              "aria-label": "Remove " + H(V),
              onClick: (U) => _(V)
            }, {
              default: x(() => [
                k(a(ie), { icon: "tabler:x" })
              ]),
              _: 1
            }, 8, ["aria-label", "onClick"]))
          ]),
          _: 2
        }, 1024))), 128))
      ])) : r("", !0),
      l.disabled ? r("", !0) : (e(), s(X, { key: 2 }, [
        o.value ? (e(), s("wc-principal-picker", {
          key: 0,
          config: "{}",
          kinds: "user",
          placeholder: "Add a person…",
          onConfigChanged: Le(B, ["stop"])
        }, null, 32)) : (e(), s("span", io, "The person picker is unavailable.")),
        t("div", no, [
          t("label", {
            for: a(c),
            class: "small muted"
          }, "Service account ID", 8, oo),
          k(a(at), {
            modelValue: v.value,
            "onUpdate:modelValue": d[0] || (d[0] = (V) => v.value = V),
            id: a(c),
            "aria-describedby": a(m),
            disabled: l.disabled,
            onKeydown: d[1] || (d[1] = dt(Le((V) => Y(v.value), ["prevent"]), ["enter"]))
          }, null, 8, ["modelValue", "id", "aria-describedby", "disabled"]),
          t("p", {
            id: a(m),
            class: "small muted pim-axis-help"
          }, "Ask whoever manages the service account for its principal ID.", 8, ro)
        ]),
        k(a(Q), {
          type: "button",
          severity: "secondary",
          outlined: "",
          size: "small",
          class: "pim-form-action",
          disabled: l.disabled || !v.value.trim(),
          onClick: d[2] || (d[2] = (V) => Y(v.value))
        }, {
          default: x(() => [
            k(a(ie), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            d[3] || (d[3] = te(" Add service account", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64))
    ]));
  }
}), co = { class: "pim-stack" }, mo = { class: "muted small" }, po = { class: "muted small" }, vo = { class: "pim-fields" }, fo = { class: "pim-f pim-w-half" }, bo = { class: "pim-f-label" }, go = ["id"], yo = { class: "muted small pim-axis-help" }, ho = { class: "pim-f pim-w-half" }, ko = { class: "pim-f-label" }, _o = ["id"], wo = { class: "muted small" }, $o = { class: "muted small" }, Co = { class: "pim-fields" }, xo = ["aria-labelledby", "aria-describedby"], Vo = { class: "pim-f-label" }, So = ["id"], jo = ["id"], Oo = { key: 1 }, Uo = { class: "pim-f pim-w-half" }, Ao = { class: "pim-f-label" }, Ro = ["id"], Po = { class: "pim-f pim-w-full" }, To = { class: "mono" }, Io = { class: "pim-f pim-w-half" }, qo = { class: "pim-f-label" }, Do = ["id"], No = { class: "pim-f pim-w-half" }, Fo = { class: "pim-f-label" }, zo = ["for"], Bo = { class: "row" }, Mo = /* @__PURE__ */ ce({
  __name: "BuilderChannels",
  props: {
    catalogId: {},
    draft: {},
    schema: {},
    view: {}
  },
  emits: ["remove", "requirements"],
  setup(l, { emit: u }) {
    const i = l, n = u, o = Ue();
    function v(I, ee) {
      return o + "-" + I + "-" + ee;
    }
    const c = N(() => We(i.schema)), m = N(() => i.draft.channels ?? []), w = N(() => i.draft.sources ?? []), j = N(() => {
      const I = /* @__PURE__ */ new Map();
      for (const ee of i.draft.families ?? [])
        for (const { id: T } of ee.requirements ?? []) {
          const ne = I.get(T) ?? [];
          ne.push(K(ee.code)), I.set(T, ne);
        }
      return new Map([...I].map(([ee, T]) => [ee, K(ee) + " · " + T.join(", ")]));
    }), W = N(() => [...j.value].map(([I, ee]) => ({ value: I, label: ee }))), H = N(() => (i.draft.families ?? []).filter((I) => I.code !== "generic").map((I) => ({ value: I.code, label: K(I.code) }))), Y = N(() => (i.draft.aspects ?? []).map((I) => ({ value: I.namespace, label: K(I.namespace) }))), B = J({}), _ = J({});
    function O(I) {
      const ee = I.principals?.length ?? 0;
      return ee ? ee + (ee === 1 ? " allowed account" : " allowed accounts") : "Any catalog writer";
    }
    function d(I) {
      (i.draft.channels ??= []).push({ id: I, requirements: [] }), B.value[I] = !0;
    }
    function V(I) {
      m.value.splice(m.value.indexOf(I), 1), i.schema.declaration.channels?.some((ee) => ee.id === I.id) && n("remove", "channels", I.id);
    }
    function U(I) {
      (i.draft.sources ??= []).push({ id: I, ordering: "none", writes: [] }), _.value[I] = !0;
    }
    function S(I) {
      w.value.splice(w.value.indexOf(I), 1), i.schema.declaration.sources?.some((ee) => ee.id === I.id) && n("remove", "sources", I.id);
    }
    return (I, ee) => (e(), s("div", co, [
      l.view !== "sources" ? (e(), R(st, {
        key: 0,
        count: m.value.length,
        columns: ["details"]
      }, xe({
        default: x(() => [
          (e(!0), s(X, null, se(m.value, (T) => (e(), R(it, {
            key: T.id,
            open: B.value[T.id],
            "onUpdate:open": (ne) => B.value[T.id] = ne,
            "route-section": "channels",
            "route-id": T.id,
            title: a(K)(T.id)
          }, xe({
            details: x(() => [
              t("span", mo, g(T.families?.length ? T.families.map(a(K)).join(", ") : "All families"), 1),
              t("span", po, g(T.requirements?.length ? T.requirements.map((ne) => j.value.get(ne) ?? a(K)(ne)).join(", ") : "No release requirements"), 1)
            ]),
            default: x(() => [
              t("div", vo, [
                t("div", fo, [
                  t("div", bo, [
                    t("label", {
                      id: v(T.id, "requirements")
                    }, "Release requirements", 8, go)
                  ]),
                  t("p", yo, g(W.value.length ? "Choose what products must meet before release to this channel." : "No family has defined a release requirement yet."), 1),
                  W.value.length || T.requirements?.length ? (e(), R(Ie, {
                    key: 0,
                    disabled: !c.value,
                    labelledby: v(T.id, "requirements"),
                    "model-value": T.requirements ?? [],
                    options: W.value,
                    "onUpdate:modelValue": (ne) => a(Ge)(T, "requirements", ne)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])) : r("", !0),
                  c.value ? (e(), R(a(Q), {
                    key: 1,
                    type: "button",
                    label: "Create a requirement in Families",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    class: "pim-form-action",
                    onClick: (ne) => n("requirements", T.id)
                  }, null, 8, ["onClick"])) : r("", !0)
                ]),
                t("div", ho, [
                  t("div", ko, [
                    t("label", {
                      id: v(T.id, "families")
                    }, "Families", 8, _o)
                  ]),
                  ee[0] || (ee[0] = t("p", { class: "muted small pim-axis-help" }, "Applies to every family unless you choose specific families.", -1)),
                  k(Ie, {
                    disabled: !c.value,
                    labelledby: v(T.id, "families"),
                    "model-value": T.families ?? [],
                    options: H.value,
                    "onUpdate:modelValue": (ne) => a(Ge)(T, "families", ne)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ])
              ])
            ]),
            _: 2
          }, [
            c.value ? {
              name: "actions",
              fn: x(() => [
                k(a(Q), {
                  type: "button",
                  onClick: (ne) => V(T),
                  "aria-label": "Remove " + a(K)(T.id),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: x(() => [
                    k(a(ie), { icon: "tabler:trash" })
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
        c.value ? {
          name: "head",
          fn: x(() => [
            k(Ee, {
              label: "Channel name",
              action: "Add channel",
              "from-name": "",
              existing: m.value.map((T) => T.id),
              onAdd: d
            }, null, 8, ["existing"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])) : r("", !0),
      l.view !== "channels" ? (e(), R(st, {
        key: 1,
        count: w.value.length,
        columns: ["details"]
      }, xe({
        default: x(() => [
          (e(!0), s(X, null, se(w.value, (T) => (e(), R(it, {
            key: T.id,
            open: _.value[T.id],
            "onUpdate:open": (ne) => _.value[T.id] = ne,
            "route-section": "sources",
            "route-id": T.id,
            title: a(K)(T.id)
          }, xe({
            details: x(() => [
              t("span", wo, g(O(T)), 1),
              t("span", $o, g(T.writes?.length ? T.writes.map(a(K)).join(", ") : "No writable field groups"), 1)
            ]),
            default: x(() => [
              t("div", Co, [
                t("div", {
                  class: "pim-f pim-w-half",
                  role: "group",
                  "aria-labelledby": v(T.id, "people"),
                  "aria-describedby": v(T.id, "people-help")
                }, [
                  t("div", Vo, [
                    t("label", {
                      id: v(T.id, "people")
                    }, "People and service accounts", 8, So)
                  ]),
                  t("p", {
                    id: v(T.id, "people-help"),
                    class: "muted small pim-axis-help"
                  }, "If you leave this empty, anyone who can write to the catalog can use this source.", 8, jo),
                  l.schema.access.admin ? (e(), R(uo, {
                    key: 0,
                    disabled: !c.value,
                    "catalog-id": l.catalogId,
                    "model-value": T.principals ?? [],
                    "onUpdate:modelValue": (ne) => a(Ge)(T, "principals", ne)
                  }, null, 8, ["disabled", "catalog-id", "model-value", "onUpdate:modelValue"])) : (e(), s("span", Oo, g(O(T)), 1))
                ], 8, xo),
                t("div", Uo, [
                  t("div", Ao, [
                    t("label", {
                      id: v(T.id, "writes")
                    }, "Field groups it can update", 8, Ro)
                  ]),
                  ee[1] || (ee[1] = t("p", { class: "muted small pim-axis-help" }, "If you leave this empty, this source cannot update any field values.", -1)),
                  k(Ie, {
                    disabled: !c.value,
                    labelledby: v(T.id, "writes"),
                    "model-value": T.writes ?? [],
                    options: Y.value,
                    "onUpdate:modelValue": (ne) => a(Ge)(T, "writes", ne)
                  }, null, 8, ["disabled", "labelledby", "model-value", "options", "onUpdate:modelValue"])
                ]),
                t("div", Po, [
                  ee[2] || (ee[2] = t("div", { class: "pim-f-label" }, [
                    t("strong", null, "Source identifier")
                  ], -1)),
                  ee[3] || (ee[3] = t("p", { class: "muted small pim-axis-help" }, [
                    te("Send this exact identifier in the "),
                    t("code", null, "source"),
                    te(" field of the update request.")
                  ], -1)),
                  t("div", null, [
                    t("code", To, g(T.id), 1)
                  ])
                ]),
                t("div", Io, [
                  t("div", qo, [
                    t("label", {
                      id: v(T.id, "ordering")
                    }, "Handle incoming updates", 8, Do)
                  ]),
                  ee[4] || (ee[4] = t("p", { class: "muted small pim-axis-help" }, "Use the sender’s sequence numbers to prevent late deliveries from overwriting newer values.", -1)),
                  k(a(Se), {
                    disabled: !c.value,
                    "aria-labelledby": v(T.id, "ordering"),
                    "model-value": T.ordering ?? "none",
                    "onUpdate:modelValue": (ne) => T.ordering = ne,
                    options: [{ value: "none", label: "Use arrival order" }, { value: "sequence", label: "Use the source’s sequence" }],
                    "option-label": "label",
                    "option-value": "value",
                    appendTo: "self"
                  }, null, 8, ["disabled", "aria-labelledby", "model-value", "onUpdate:modelValue"])
                ]),
                t("div", No, [
                  t("div", Fo, [
                    t("label", {
                      for: v(T.id, "audit")
                    }, "Track value changes", 8, zo)
                  ]),
                  t("div", Bo, [
                    k(a(rt), {
                      disabled: !c.value,
                      "input-id": v(T.id, "audit"),
                      "model-value": T.audit !== !1,
                      "onUpdate:modelValue": (ne) => ne ? delete T.audit : T.audit = !1
                    }, null, 8, ["disabled", "input-id", "model-value", "onUpdate:modelValue"]),
                    t("span", null, g(T.audit === !1 ? "Off for this source" : "Follow catalog audit settings"), 1)
                  ])
                ])
              ])
            ]),
            _: 2
          }, [
            c.value ? {
              name: "actions",
              fn: x(() => [
                k(a(Q), {
                  type: "button",
                  onClick: (ne) => S(T),
                  "aria-label": "Remove " + a(K)(T.id),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: x(() => [
                    k(a(ie), { icon: "tabler:trash" })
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
        c.value ? {
          name: "head",
          fn: x(() => [
            k(Ee, {
              label: "Source name",
              action: "Add source",
              "from-name": "",
              existing: w.value.map((T) => T.id),
              onAdd: U
            }, null, 8, ["existing"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])) : r("", !0)
    ]));
  }
}), Lo = ["aria-labelledby"], Eo = {
  key: 0,
  class: "kx-settings-group-head"
}, Wo = ["id"], Ho = {
  key: 0,
  class: "kx-settings-group-count"
}, Jo = { class: "kx-settings-group-list" }, il = /* @__PURE__ */ ce({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(l) {
    const u = Ue();
    return (i, n) => (e(), s("section", {
      class: "kx-settings-group",
      "aria-labelledby": l.title ? a(u) : void 0
    }, [
      l.title ? (e(), s("div", Eo, [
        t("h2", {
          id: a(u),
          class: "kx-settings-group-title"
        }, g(l.title), 9, Wo),
        l.count !== void 0 ? (e(), s("span", Ho, g(l.count), 1)) : r("", !0)
      ])) : r("", !0),
      t("div", Jo, [
        we(i.$slots, "default")
      ])
    ], 8, Lo));
  }
}), Ko = { class: "kx-settings-item-head" }, Go = { class: "kx-settings-item-main" }, Yo = { class: "kx-settings-item-line" }, Zo = { class: "kx-settings-item-title" }, Qo = {
  key: 0,
  class: "kx-settings-item-desc"
}, Xo = {
  key: 1,
  class: "kx-settings-item-meta"
}, ed = { class: "kx-settings-item-actions" }, td = ["aria-expanded", "aria-controls", "aria-label"], ld = ["id", "inert"], ad = { class: "kx-settings-item-clip" }, sd = { class: "kx-settings-item-body" }, nl = /* @__PURE__ */ ce({
  __name: "SettingsItem",
  props: /* @__PURE__ */ _t({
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
    const u = l, i = Dt(l, "open"), n = Kl(), o = Ue(), v = J(i.value);
    return be(i, (c) => {
      c && (v.value = !0);
    }), (c, m) => (e(), s("article", {
      class: Oe(["kx-settings-item", { "kx-settings-item-open": i.value && a(n).default }])
    }, [
      t("div", Ko, [
        t("div", Go, [
          t("div", Yo, [
            t("h3", Zo, g(l.title), 1),
            we(c.$slots, "status")
          ]),
          l.description ? (e(), s("p", Qo, g(l.description), 1)) : r("", !0),
          a(n).meta ? (e(), s("p", Xo, [
            we(c.$slots, "meta")
          ])) : r("", !0)
        ]),
        t("div", ed, [
          a(n).default ? (e(), s("button", {
            key: 0,
            type: "button",
            class: "kx-settings-item-expand",
            "aria-expanded": i.value,
            "aria-controls": a(o),
            "aria-label": (l.expandLabel || "Details") + " " + l.title,
            onClick: m[0] || (m[0] = (w) => i.value = !i.value)
          }, [
            t("span", null, g(l.expandLabel || "Details"), 1),
            k(a(ie), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            })
          ], 8, td)) : r("", !0),
          we(c.$slots, "actions")
        ])
      ]),
      a(n).default ? (e(), R(ul, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: x(() => [
          v.value || u.keepMounted ? Nt((e(), s("div", {
            key: 0,
            id: a(o),
            inert: !i.value,
            class: "kx-settings-item-panel"
          }, [
            t("div", ad, [
              t("div", sd, [
                we(c.$slots, "default")
              ])
            ])
          ], 8, ld)), [
            [Ft, i.value]
          ]) : r("", !0)
        ]),
        _: 3
      })) : r("", !0)
    ], 2));
  }
});
function id(l, u, i) {
  const n = /* @__PURE__ */ new Map();
  for (const v of l) {
    const c = u(v)?.trim() ?? "", m = n.get(c);
    m ? m.push(v) : n.set(c, [v]);
  }
  const o = [...n].map(([v, c]) => ({
    title: v,
    rows: [...c.filter(i), ...c.filter((m) => !i(m))]
  }));
  return o.length === 1 && o[0].title === "" ? o : o.map((v) => v.title ? v : { ...v, title: "Other" }).sort((v, c) => v.title === "Other" ? 1 : c.title === "Other" ? -1 : v.title.localeCompare(c.title));
}
function ol(l) {
  return l.length < 2 ? l[0] ?? "" : l.slice(0, -1).join(", ") + " and " + l[l.length - 1];
}
const nd = {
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
function hl(l, u) {
  return !l.parked && (l.bootstrapping || l.last_seq < u);
}
function od(l, u) {
  return !l.active || !l.installed || l.problem || l.lifecycle.state === "failed" || l.lifecycle.state === "stale" ? !1 : l.lifecycle.state === "pending" || Object.values(l.projections).some((i) => hl(i, u));
}
function dd(l, u) {
  const i = l.lifecycle.error?.code === "plugin_cleanup_unavailable", n = i ? l.lifecycle.error : l.problem ?? l.lifecycle.error, o = Object.entries(l.projections), v = o.find(([, m]) => m.parked) ?? o.find(([, m]) => m.error) ?? o.find(([, m]) => hl(m, u));
  let c;
  return i ? c = "cleanup" : l.problem?.code === "plugin_not_admitted" ? c = "notAdmitted" : l.active && !l.installed ? c = "uninstalled" : n?.code === "plugin_config_invalid" ? c = "config" : n?.code === "plugin_projection_history_pruned" ? c = "reset" : n || l.lifecycle.state === "failed" ? c = "failed" : l.active && l.lifecycle.state === "stale" ? c = "stale" : l.active && v?.[1].parked ? c = "paused" : l.active && v?.[1].error ? c = "degraded" : l.active && v ? c = "catchingUp" : l.active && l.lifecycle.state === "pending" && (c = "pending"), c ? { kind: c, ...nd[c], error: n, projection: v } : void 0;
}
function rd(l) {
  return (l.problem ?? l.lifecycle.error)?.code === "plugin_interface_version_unsupported";
}
function ud({
  catalogId: l,
  shouldPoll: u,
  schema: i,
  options: n,
  busy: o,
  stale: v,
  editable: c,
  saved: m,
  clearError: w,
  reportError: j
}) {
  const W = Ye(), H = Ye();
  be(l, H.begin), Ze(() => {
    W.begin(), H.begin();
  });
  async function Y(V = !1) {
    const U = l(), S = i.value, I = W.begin();
    try {
      const [ee, T] = await Promise.all([he.schema(U), V ? he.schemaOptions(U) : void 0]);
      return !S || !W.current(I) || U !== l() || i.value !== S ? !1 : (S.access = ee.access, S.can_edit_schema = ee.can_edit_schema, S.plugins = ee.plugins, S.as_of = ee.as_of, T && (n.value = T), !0);
    } catch (ee) {
      return V && W.current(I) && U === l() && j(ee, "Could not check plugin status."), !1;
    }
  }
  async function B(V) {
    const U = l(), S = i.value?.plugins.find((ee) => ee.plugin === V && ee.active && ee.installed);
    if (!S?.config || o.value || v.value || !c.value || !await lt.confirm({
      header: "Reset background updates?",
      message: "Background updates will start from a new catalog event. Current product data will be rebuilt into the plugin’s index. Earlier events will be skipped.",
      acceptLabel: "Reset background updates",
      rejectLabel: "Cancel"
    }) || l() !== U || o.value) return;
    const I = H.begin();
    W.begin(), o.value = !0, w(), m.value = "";
    try {
      await he.configurePlugin(U, V, tt(S.config), !0), H.current(I) && await Y(!0) && H.current(I) && (m.value = "Background update reset requested.");
    } catch (ee) {
      H.current(I) && j(ee, "Could not reset background updates.");
    } finally {
      H.current(I) && (o.value = !1);
    }
  }
  async function _(V, U) {
    const S = l();
    if (!(o.value || v.value || !c.value)) {
      o.value = !0, w(), m.value = "";
      try {
        await he.resumePluginProjection(S, V, U), l() === S && await Y(!0) && (m.value = "Background update resumed.");
      } catch (I) {
        l() === S && j(I, "Could not resume the background update.");
      } finally {
        l() === S && (o.value = !1);
      }
    }
  }
  async function O(V) {
    const U = l();
    if (!(o.value || v.value || !c.value) && !(!await lt.confirm({
      header: "Clear catalog app binding?",
      message: "The catalog will use the default app after this setting is saved.",
      acceptLabel: "Clear binding",
      rejectLabel: "Cancel"
    }) || l() !== U || o.value || !c.value || !i.value?.plugins.some((S) => S.references?.shell_bindings.includes(V)))) {
      o.value = !0, w(), m.value = "";
      try {
        if (await he.updateCatalogApp(U, ""), l() !== U) return;
        await Y(!0) && (m.value = "Catalog app binding cleared.");
      } catch (S) {
        l() === U && j(S, "Could not clear the catalog app binding.");
      } finally {
        l() === U && (o.value = !1);
      }
    }
  }
  const d = N(() => u() && !o.value && i.value?.plugins.some((V) => od(V, i.value.as_of)) === !0);
  return be(d, (V, U, S) => {
    if (!V) return;
    let I, ee = !0;
    const T = () => {
      I = setTimeout(async () => {
        await Y() && ee && d.value && T();
      }, 2e3);
    };
    T(), S(() => {
      ee = !1, clearTimeout(I);
    });
  }), { refreshPluginStatus: Y, resetPlugin: B, resumePluginProjection: _, clearShellBinding: O };
}
const cd = { class: "pim-stack pim-plugins" }, md = {
  key: 0,
  class: "muted small",
  role: "status"
}, pd = {
  key: 1,
  class: "muted"
}, vd = { key: 0 }, fd = { key: 1 }, bd = { key: 2 }, gd = { class: "pim-stack pim-plugin-recovery" }, yd = { key: 0 }, hd = { key: 1 }, kd = {
  key: 2,
  class: "small"
}, _d = { class: "row pim-plugin-action" }, wd = {
  key: 0,
  class: "small"
}, $d = {
  key: 1,
  class: "row pim-plugin-action"
}, Cd = { key: 0 }, xd = { key: 1 }, Vd = { key: 2 }, Sd = { key: 3 }, jd = { class: "small" }, Od = { class: "row pim-plugin-action" }, Ud = { key: 0 }, Ad = { key: 1 }, Rd = { class: "row pim-plugin-action" }, Pd = {
  key: 4,
  class: "muted small"
}, Td = {
  key: 6,
  class: "muted small"
}, Id = { class: "pim-stack" }, qd = { key: 0 }, Dd = { key: 1 }, Nd = { key: 2 }, Fd = { key: 3 }, zd = { key: 4 }, Bd = { key: 0 }, Md = { key: 5 }, Ld = { key: 6 }, Ed = {
  key: 0,
  class: "pim-ia-dialog"
}, Wd = { class: "pim-ia-dialog-head" }, Hd = { key: 1 }, Jd = { key: 2 }, Kd = { class: "row pim-ia-dialog-actions" }, Gd = { class: "row wrap muted small" }, Yd = /* @__PURE__ */ ce({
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
  setup(l, { expose: u, emit: i }) {
    const n = l, o = i, v = /* @__PURE__ */ new Map([
      ["eq", "Equals"],
      ["in", "Is one of"],
      ["gt", "Greater than"],
      ["gte", "At least"],
      ["lt", "Less than"],
      ["lte", "At most"]
    ]), c = J({}), m = /* @__PURE__ */ new Map(), w = J(/* @__PURE__ */ new Set()), j = J(/* @__PURE__ */ new Set());
    be(() => j.value.size > 0, (q) => o("invalid-draft", q));
    function W(q, p, h) {
      p ? w.value.delete(q) : w.value.add(q), h ? j.value.add(q) : j.value.delete(q);
    }
    function H() {
      const q = I.value.find(({ plugin: p, chosen: h }) => h && w.value.has(p.plugin) && (j.value.has(p.plugin) || Object.hasOwn(n.pluginConfigs, p.plugin) || !p.active || n.refusal?.plugin === p.plugin));
      return q ? (c.value[q.plugin.plugin] = !0, Ne(() => m.get(q.plugin.plugin)?.reportValidity()), !1) : !0;
    }
    u({ reportValidity: H }), be(() => n.refusal, (q) => {
      q && (c.value[q.plugin] = !0);
    }, { immediate: !0 });
    const Y = J(), B = N(() => I.value.find((q) => q.plugin.plugin === Y.value)), _ = N(() => B.value?.plugin), O = N(() => n.schema.access.admin), d = N(() => We(n.schema)), V = N(() => n.draft.plugins ?? []), U = N(() => new Map(n.schema.plugins.map((q) => [q.plugin, q]))), S = N(() => {
      const q = /* @__PURE__ */ new Map();
      for (const [p, h] of Object.entries(n.schema.attributes)) {
        if (!h.plugin) continue;
        const M = q.get(h.plugin) ?? [];
        M.push(K(p)), q.set(h.plugin, M);
      }
      return q;
    }), I = N(() => n.options.plugins.map((q) => {
      const p = U.value.get(q.plugin) ?? q, h = dd(p, n.schema.as_of), M = V.value.some((le) => le.use === p.plugin), Z = n.refusal?.plugin === p.plugin ? n.refusal : void 0;
      return {
        option: q,
        plugin: p,
        status: h,
        chosen: M,
        refusal: Z,
        title: ue(p.title ?? q.title, p.installed ? "Plugin" : "Unavailable plugin"),
        label: Z || j.value.has(p.plugin) ? "Needs configuration" : !p.active && h?.kind === "failed" ? "Unavailable" : h?.label ?? (M ? p.active ? "Enabled" : "Turns on when applied" : p.active ? "Turns off when applied" : "Available"),
        severity: Z || j.value.has(p.plugin) ? "warn" : h?.severity ?? (M === p.active ? M ? "success" : "secondary" : "info"),
        configurable: M && p.installed && h?.kind !== "failed" && h?.kind !== "notAdmitted" && (Object.keys(q.config_schema.properties ?? {}).length > 0 || h?.kind === "config"),
        needs: q.requires.map(ne),
        usedBy: n.options.plugins.filter((le) => le.requires.includes(p.plugin) && V.value.some((ge) => ge.use === le.plugin)).map((le) => ne(le.plugin)),
        open: c.value[p.plugin] ?? (M && (!p.active || !!n.pluginConfigs[p.plugin]) || !!(p.active && h && h.kind !== "pending"))
      };
    })), ee = N(() => id(I.value, (q) => q.option.category, (q) => q.plugin.active)), T = Pt(Bt, void 0);
    be(() => T?.selected.value, (q, p) => {
      for (const [h, M] of [[p, !1], [q, !0]])
        h?.startsWith("plugins/") && (c.value[h.slice(8)] = M);
    }, { immediate: !0 });
    function ne(q) {
      return ue(n.options.plugins.find((p) => p.plugin === q)?.title, "Another plugin");
    }
    function Ve(q, p) {
      c.value[q] = p, T?.choose("plugins", q, p);
    }
    function $e(q, p) {
      const h = p.map((M) => v.get(M)).filter(Boolean);
      return [K(q), h.join(", ")].filter(Boolean).join(" · ");
    }
    function fe(q, p) {
      d.value && (p && !V.value.some((h) => h.use === q) && ((n.draft.plugins ??= []).push({ use: q }), c.value[q] = !0), p || (c.value[q] = !1, n.draft.plugins = V.value.filter((h) => h.use !== q), delete n.pluginConfigs[q], n.refusal?.plugin === q && o("clearRefusal"), U.value.get(q)?.active && o("remove", "plugins", q)));
    }
    function oe(q, p) {
      c.value[q] = !0;
      const h = n.pluginConfigs[q] ?? U.value.get(q)?.config ?? {};
      n.pluginConfigs[q] = p, n.refusal?.plugin === q && JSON.stringify(h[n.refusal.field]) !== JSON.stringify(p[n.refusal.field]) && o("clearRefusal");
    }
    const G = N(() => n.draft.scopes ?? []);
    function P(q) {
      return G.value.includes(q.id);
    }
    function f(q, p) {
      d.value && (p && !P(q) && (n.draft.scopes ??= []).push(q.id), !p && P(q) && (G.value.splice(G.value.indexOf(q.id), 1), n.schema.declaration.scopes?.includes(q.id) && o("remove", "scopes", q.id)));
    }
    const y = N(() => {
      const q = _.value;
      if (!q) return [];
      const p = q.references;
      return [
        { label: "Fields", items: (p?.fields ?? Object.entries(n.schema.attributes).filter(([, M]) => M.plugin === q.plugin).map(([M]) => M)).map((M) => ({ id: M, title: ue(K(M), "Field") })) },
        { label: "Product filter sets", items: (p?.scopes ?? []).map((M) => ({
          id: M,
          title: ue(n.options.scopes.find((Z) => Z.id === M)?.title, "Unavailable filter set")
        })) },
        { label: "Catalog app binding", items: (p?.shell_bindings ?? []).map((M) => ({ id: M, title: "Catalog app" })) },
        { label: "Readiness checks", items: (p?.checks ?? []).map((M) => ({ id: M, title: "Readiness check" })) },
        { label: "Dependent plugins", items: (p?.plugins ?? []).map((M) => ({
          id: M,
          title: ue(U.value.get(M)?.title, "Dependent plugin")
        })) }
      ].filter((M) => M.items.length);
    });
    function E(q) {
      for (const p of q.references?.scopes ?? [])
        G.value.includes(p) && (n.draft.scopes = G.value.filter((h) => h !== p), o("remove", "scopes", p));
      Y.value = void 0, fe(q.plugin, !1), o("review");
    }
    return (q, p) => (e(), s("div", cd, [
      O.value && I.value.some((h) => h.chosen !== h.plugin.active || Object.hasOwn(l.pluginConfigs, h.plugin.plugin)) ? (e(), s("p", md, "Plugin changes take effect after you review and apply them.")) : r("", !0),
      I.value.length === 0 ? (e(), s("p", pd, "No plugin is installed.")) : r("", !0),
      (e(!0), s(X, null, se(ee.value, (h) => (e(), R(il, {
        key: h.title,
        title: h.title || void 0,
        count: h.title ? h.rows.length : void 0
      }, {
        default: x(() => [
          (e(!0), s(X, null, se(h.rows, ({ option: M, plugin: Z, status: le, chosen: ge, title: Ae, label: He, severity: qe, refusal: z, configurable: L, needs: D, usedBy: C, open: me }) => (e(), R(nl, {
            key: Z.plugin,
            "data-plugin": Z.plugin,
            title: Ae,
            description: M.description && a(ue)(M.description, "") || void 0,
            "expand-label": L ? "Configure" : "Details",
            "keep-mounted": j.value.has(Z.plugin),
            open: me,
            "onUpdate:open": (F) => Ve(Z.plugin, F)
          }, xe({
            status: x(() => [
              k(a(Ce), {
                class: "kx-tag-sm pim-plugin-state",
                severity: qe,
                value: He
              }, null, 8, ["severity", "value"])
            ]),
            default: x(() => [
              t("div", gd, [
                le?.kind === "failed" ? (e(), R(a(je), {
                  key: 0,
                  severity: "warn",
                  role: "alert"
                }, {
                  default: x(() => [
                    a(rd)(Z) ? (e(), s("p", yd, "This package uses a plugin interface this deployment cannot run. Restore a compatible package to use this plugin.")) : (e(), s("p", hd, "The catalog could not set up this plugin. Check the status after resolving the setup problem.")),
                    Z.active && le.projection?.[1].parked ? (e(), s("p", kd, "Background update: Paused")) : r("", !0),
                    t("div", _d, [
                      O.value && Z.references ? (e(), R(a(Q), {
                        key: 0,
                        label: "Review references",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: (F) => Y.value = Z.plugin
                      }, null, 8, ["onClick"])) : (e(), R(a(Q), {
                        key: 1,
                        label: "Check status",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: p[0] || (p[0] = (F) => o("refresh"))
                      }))
                    ])
                  ]),
                  _: 2
                }, 1024)) : le?.kind === "reset" ? (e(), R(a(je), {
                  key: 1,
                  severity: "warn"
                }, {
                  default: x(() => [
                    p[6] || (p[6] = t("p", null, "The event history this background update needs was removed.", -1)),
                    le.error?.max_pruned_seq !== void 0 ? (e(), s("p", wd, "Earliest retained position " + g(le.error.max_pruned_seq + 1) + ".", 1)) : r("", !0),
                    O.value ? (e(), s("div", $d, [
                      k(a(Q), {
                        label: "Reset background updates",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: l.stale,
                        onClick: (F) => o("reset", Z.plugin)
                      }, null, 8, ["disabled", "onClick"])
                    ])) : r("", !0)
                  ]),
                  _: 2
                }, 1024)) : le?.projection && (le.kind === "paused" || le.kind === "degraded" || le.kind === "catchingUp") ? (e(), R(a(je), {
                  key: 2,
                  severity: le.kind === "catchingUp" ? "info" : "warn"
                }, {
                  default: x(() => [
                    le.projection[1].status === "paused" ? (e(), s("p", Cd, "This update was paused.")) : le.kind === "paused" ? (e(), s("p", xd, "The background worker stopped.")) : le.kind === "degraded" ? (e(), s("p", Vd, "The background worker reported an error.")) : (e(), s("p", Sd, "This update is processing catalog changes.")),
                    t("p", jd, "Last applied position " + g(le.projection[1].last_seq) + ".", 1),
                    t("div", Od, [
                      O.value && le.projection[1].status === "paused" ? (e(), R(a(Q), {
                        key: 0,
                        label: "Resume background update",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: l.stale,
                        onClick: (F) => o("resume", Z.plugin, le.projection[0])
                      }, null, 8, ["disabled", "onClick"])) : le.kind === "paused" && O.value ? (e(), R(a(Q), {
                        key: 1,
                        label: "Reset background updates",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: l.stale,
                        onClick: (F) => o("reset", Z.plugin)
                      }, null, 8, ["disabled", "onClick"])) : (e(), R(a(Q), {
                        key: 2,
                        label: "Check status",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: p[1] || (p[1] = (F) => o("refresh"))
                      }))
                    ])
                  ]),
                  _: 2
                }, 1032, ["severity"])) : le?.kind === "notAdmitted" || le?.kind === "uninstalled" ? (e(), R(a(je), {
                  key: 3,
                  severity: "warn"
                }, {
                  default: x(() => [
                    le.kind === "notAdmitted" ? (e(), s("p", Ud, "This deployment has not admitted this plugin.")) : (e(), s("p", Ad, "The package was removed while it was still enabled for this catalog.")),
                    t("div", Rd, [
                      k(a(Q), {
                        label: "Review references",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: (F) => Y.value = Z.plugin
                      }, null, 8, ["onClick"])
                    ])
                  ]),
                  _: 2
                }, 1024)) : r("", !0),
                S.value.get(Z.plugin)?.length ? (e(), s("p", Pd, " Adds fields for " + g(S.value.get(Z.plugin)?.join(", ")) + ". ", 1)) : r("", !0),
                L ? (e(), R(Mt, {
                  key: 5,
                  ref_for: !0,
                  ref: (F) => {
                    F ? a(m).set(Z.plugin, F) : a(m).delete(Z.plugin);
                  },
                  disabled: !O.value,
                  schema: M.config_schema,
                  "model-value": l.pluginConfigs[Z.plugin] ?? Z.config ?? {},
                  problem: le?.kind === "config" && !Object.hasOwn(l.pluginConfigs, Z.plugin) ? le.error : void 0,
                  "plugin-id": le?.kind === "config" ? Z.plugin : void 0,
                  refusal: z,
                  onValidity: (F, ke) => W(Z.plugin, F, ke),
                  "onUpdate:modelValue": (F) => oe(Z.plugin, F)
                }, null, 8, ["disabled", "schema", "model-value", "problem", "plugin-id", "refusal", "onValidity", "onUpdate:modelValue"])) : !le || le.kind === "pending" ? (e(), s("p", Td, g(ge ? "This plugin has no settings for this catalog." : "Turn the plugin on to use it in this catalog."), 1)) : r("", !0),
                k(Me, {
                  class: "small pim-ia-disclosure pim-error-code",
                  label: "Technical details"
                }, {
                  default: x(() => [
                    t("dl", Id, [
                      t("div", null, [
                        p[7] || (p[7] = t("dt", null, "Plugin ID", -1)),
                        t("dd", null, [
                          t("code", null, g(Z.plugin), 1)
                        ])
                      ]),
                      (Z.interface_version ?? M.interface_version) != null ? (e(), s("div", qd, [
                        p[8] || (p[8] = t("dt", null, "Interface version", -1)),
                        t("dd", null, g(Z.interface_version ?? M.interface_version), 1)
                      ])) : r("", !0),
                      le?.error?.message ? (e(), s("div", Dd, [
                        p[9] || (p[9] = t("dt", null, "Error", -1)),
                        t("dd", null, g(le.error.message), 1)
                      ])) : r("", !0),
                      le?.error?.code ? (e(), s("div", Nd, [
                        p[10] || (p[10] = t("dt", null, "Error code", -1)),
                        t("dd", null, [
                          t("code", null, g(le.error.code), 1)
                        ])
                      ])) : r("", !0),
                      le?.error?.projection ? (e(), s("div", Fd, [
                        p[11] || (p[11] = t("dt", null, "Background update", -1)),
                        t("dd", null, [
                          t("code", null, g(le.error.projection), 1)
                        ])
                      ])) : r("", !0),
                      le?.projection && (le.kind === "paused" || le.kind === "degraded" || le.kind === "catchingUp") ? (e(), s("div", zd, [
                        p[12] || (p[12] = t("dt", null, "Background update", -1)),
                        t("dd", null, [
                          t("code", null, g(le.projection[0]), 1),
                          le.projection[1].error ? (e(), s("span", Bd, " · " + g(le.projection[1].error), 1)) : r("", !0)
                        ])
                      ])) : r("", !0),
                      Z.installed ? (e(), s("div", Md, [...p[13] || (p[13] = [
                        t("dt", null, "Configuration tool", -1),
                        t("dd", null, [
                          t("code", null, "PIMConfigurePlugin")
                        ], -1)
                      ])])) : r("", !0),
                      Z.tools.length ? (e(), s("div", Ld, [
                        p[14] || (p[14] = t("dt", null, "Plugin tools", -1)),
                        t("dd", null, [
                          t("ul", null, [
                            (e(!0), s(X, null, se(Z.tools, (F) => (e(), s("li", { key: F }, [
                              t("code", null, g(F), 1)
                            ]))), 128))
                          ])
                        ])
                      ])) : r("", !0)
                    ])
                  ]),
                  _: 2
                }, 1024)
              ])
            ]),
            _: 2
          }, [
            D.length || C.length ? {
              name: "meta",
              fn: x(() => [
                D.length ? (e(), s("span", vd, "Needs " + g(a(ol)(D)), 1)) : r("", !0),
                D.length && C.length ? (e(), s("span", fd, " · ")) : r("", !0),
                C.length ? (e(), s("span", bd, "Used by " + g(a(ol)(C)), 1)) : r("", !0)
              ]),
              key: "0"
            } : void 0,
            d.value && Z.installed && (!le || le.kind === "pending") ? {
              name: "actions",
              fn: x(() => [
                k(a(rt), {
                  "aria-label": "Enable " + Ae,
                  "model-value": ge,
                  "onUpdate:modelValue": (F) => fe(Z.plugin, F)
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ]),
              key: "1"
            } : void 0
          ]), 1032, ["data-plugin", "title", "description", "expand-label", "keep-mounted", "open", "onUpdate:open"]))), 128))
        ]),
        _: 2
      }, 1032, ["title", "count"]))), 128)),
      k(wt, {
        visible: !!_.value,
        label: "Plugin references",
        onClose: p[5] || (p[5] = (h) => Y.value = void 0)
      }, {
        default: x(() => [
          B.value && _.value ? (e(), s("section", Ed, [
            t("header", Wd, [
              t("div", null, [
                p[15] || (p[15] = t("h2", null, "Plugin references", -1)),
                t("p", null, g(B.value.title), 1)
              ])
            ]),
            y.value.length ? (e(), s(X, { key: 0 }, [
              p[16] || (p[16] = t("p", null, "Replace or remove these references before deactivating the plugin. You can also restore the package to keep using them.", -1)),
              (e(!0), s(X, null, se(y.value, (h) => (e(), s("div", {
                key: h.label
              }, [
                t("h3", null, g(h.label), 1),
                t("ul", null, [
                  (e(!0), s(X, null, se(h.items, (M) => (e(), s("li", {
                    key: M.id
                  }, g(M.title), 1))), 128))
                ])
              ]))), 128))
            ], 64)) : (e(), s("p", Hd, "Use the catalog review to see what deactivating this plugin would change.")),
            _.value.references?.scopes.length && !_.value.references?.shell_bindings.length ? (e(), s("p", Jd, "Reviewing removal also includes these product filter sets.")) : r("", !0),
            k(Me, {
              class: "small pim-error-code pim-ia-disclosure",
              label: "Technical details"
            }, {
              default: x(() => [
                t("p", null, [
                  p[17] || (p[17] = te("Plugin ", -1)),
                  t("code", null, g(_.value.plugin), 1)
                ]),
                (e(!0), s(X, null, se(y.value, (h) => (e(), s("div", {
                  key: h.label
                }, [
                  t("p", null, g(h.label), 1),
                  t("ul", null, [
                    (e(!0), s(X, null, se(h.items, (M) => (e(), s("li", {
                      key: M.id
                    }, [
                      t("code", null, g(M.id), 1)
                    ]))), 128))
                  ])
                ]))), 128))
              ]),
              _: 1
            }),
            t("div", Kd, [
              O.value && _.value.references?.shell_bindings.length ? (e(), R(a(Q), {
                key: 0,
                label: "Clear catalog app binding",
                severity: "secondary",
                outlined: "",
                disabled: l.stale,
                onClick: p[2] || (p[2] = (h) => o("clearShellBinding", _.value.references.shell_bindings[0]))
              }, null, 8, ["disabled"])) : d.value ? (e(), R(a(Q), {
                key: 1,
                label: "Review removal",
                disabled: l.stale,
                onClick: p[3] || (p[3] = (h) => E(_.value))
              }, null, 8, ["disabled"])) : r("", !0),
              k(a(Q), {
                label: "Close",
                severity: "secondary",
                outlined: "",
                onClick: p[4] || (p[4] = (h) => Y.value = void 0)
              })
            ])
          ])) : r("", !0)
        ]),
        _: 1
      }, 8, ["visible"]),
      l.options.scopes.length ? (e(), R(il, {
        key: 2,
        title: "Product filters",
        count: l.options.scopes.length
      }, {
        default: x(() => [
          (e(!0), s(X, null, se(l.options.scopes, (h) => (e(), R(nl, {
            key: h.id,
            title: a(ue)(h.title, "Filter set"),
            description: "Adds ways to filter products in this catalog.",
            "expand-label": "Details",
            open: !!c.value["scope:" + h.id],
            "onUpdate:open": (M) => Ve("scope:" + h.id, M)
          }, xe({
            status: x(() => [
              k(a(Ce), {
                class: "kx-tag-sm pim-plugin-state",
                severity: P(h) ? "success" : "secondary",
                value: P(h) ? "In use" : "Available"
              }, null, 8, ["severity", "value"])
            ]),
            default: x(() => [
              t("div", Gd, [
                p[18] || (p[18] = t("span", null, "Filters", -1)),
                (e(!0), s(X, null, se(h.filters, (M, Z) => (e(), R(a(Ce), {
                  key: Z,
                  class: "kx-tag-sm small",
                  severity: "secondary",
                  value: $e(Z, M.ops)
                }, null, 8, ["value"]))), 128)),
                t("span", null, g(a(K)(h.access)) + " access required", 1)
              ]),
              k(Me, {
                class: "small pim-ia-disclosure",
                label: "Technical details"
              }, {
                default: x(() => [
                  t("p", null, [
                    p[19] || (p[19] = te("Filter set ID ", -1)),
                    t("code", null, g(h.id), 1),
                    p[20] || (p[20] = te(". Product filter sets are ", -1)),
                    p[21] || (p[21] = t("code", null, "scopes", -1)),
                    p[22] || (p[22] = te(" in ", -1)),
                    p[23] || (p[23] = t("code", null, "PIMQuery", -1)),
                    p[24] || (p[24] = te("; use the ID in ", -1)),
                    p[25] || (p[25] = t("code", null, "scopes[].id", -1)),
                    p[26] || (p[26] = te(".", -1))
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, [
            d.value ? {
              name: "actions",
              fn: x(() => [
                k(a(rt), {
                  "aria-label": "Use " + a(ue)(h.title, "Filter set"),
                  "model-value": P(h),
                  "onUpdate:modelValue": (M) => f(h, M)
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["title", "open", "onUpdate:open"]))), 128))
        ]),
        _: 1
      }, 8, ["count"])) : r("", !0)
    ]));
  }
});
async function Zd(l) {
  const u = await Ql(`/api/v1/pim-admin/catalogs/${encodeURIComponent(l)}/policy_defaults`, "policy defaults");
  if (u.audit !== "fields" && u.audit !== "off" || !["audit_days", "trash_days", "tombstone_days"].every((i) => typeof u[i] == "number" && Number.isSafeInteger(u[i])))
    throw new Error("Policy defaults are unavailable.");
  for (const [i, n] of Object.entries(kl)) {
    const o = u[i];
    if (typeof o != "number" || !Number.isSafeInteger(o) || o < n.min || o > n.max) throw new Error(`Policy ${i} is unavailable.`);
  }
  return u;
}
const kl = {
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
}, Qd = { class: "form" }, Xd = {
  key: 0,
  class: "muted small pim-policy-intro"
}, er = {
  key: 1,
  class: "muted small pim-policy-status",
  role: "status"
}, tr = {
  key: 0,
  class: "pim-bsection-head"
}, lr = { class: "pim-policy-copy" }, ar = ["for"], sr = ["id"], ir = { key: 0 }, nr = {
  key: 0,
  class: "pim-policy-value"
}, or = {
  key: 0,
  class: "muted small"
}, dr = /* @__PURE__ */ ce({
  __name: "BuilderPolicy",
  props: {
    draft: {},
    catalogId: {},
    defaults: {},
    disabled: { type: Boolean },
    defaultsOnly: { type: Boolean }
  },
  setup(l) {
    const u = l, i = J(), n = N(() => u.defaults ?? i.value), o = J(), v = J(!1);
    async function c() {
      if (!(u.defaults || u.disabled)) {
        o.value = void 0, v.value = !0;
        try {
          i.value = await Zd(u.catalogId ?? "");
        } catch (d) {
          o.value = Be(d, "Could not read policy defaults.");
        } finally {
          v.value = !1;
        }
      }
    }
    ct(c);
    const m = N(() => u.draft.policy ?? {}), w = [
      { key: "audit", title: "Audit trail", hint: "Fields records each value change. Off records only lifecycle, schema and release history.", kind: "enum" },
      { key: "audit_days", title: "Audit retention (days)", hint: "0 uses the 365-day default. History always expires.", kind: "int", min: 0, max: 106751 },
      { key: "trash_days", title: "Trash window (days)", hint: "How long a deleted product stays restorable.", kind: "int", min: 1, max: 106751 },
      { key: "tombstone_days", title: "Deleted product notices (days)", hint: "How long feeds report a purged product as deleted.", kind: "int", min: 1, max: 106751 }
    ], j = {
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
    function W(d) {
      const V = kl[d];
      return { key: d, ...V, kind: "int", hint: j[d] };
    }
    w.push(...["completed_work_days", "abandoned_work_days", "import_days"].map(W));
    const H = ["proposal_days", "proposal_count"].map(W), Y = ["command_deadline_ms", "rebuild_rows", "job_batches", "import_rows", "proposal_bytes", "maintenance_rows", "maintenance_catalogs", "pending_creation_days"].map(W), B = [
      { id: "retention", title: "Retention", keys: w },
      { id: "proposals", title: "Proposals", keys: H },
      { id: "advanced", title: "", keys: Y }
    ], _ = N(() => [
      { value: "inherited", label: n.value ? `${n.value.audit === "fields" ? "Fields" : "Off"} (default)` : "Deployment default" },
      { value: "fields", label: "Fields" },
      { value: "off", label: "Off" }
    ]);
    function O(d, V) {
      const U = u.draft.policy ?? (u.draft.policy = {});
      U[d] = V == null || V === "" || V === "inherited" ? !1 : V;
    }
    return (d, V) => (e(), s("section", Qd, [
      l.defaultsOnly ? r("", !0) : (e(), s("p", Xd, "Empty fields inherit the deployment settings.")),
      v.value ? (e(), s("p", er, "Loading deployment defaults…")) : r("", !0),
      o.value ? (e(), R(mt, {
        key: 2,
        error: o.value
      }, {
        default: x(() => [
          k(a(Q), {
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: c
          }, {
            default: x(() => [...V[0] || (V[0] = [
              te("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["error"])) : r("", !0),
      (e(), s(X, null, se(B, (U) => k(dl(U.id === "advanced" ? Me : "section"), Gl({
        key: U.id,
        ref_for: !0
      }, U.id === "advanced" ? { label: "Advanced processing settings" } : { "aria-label": U.title }, {
        "data-policy-group": U.id,
        class: "pim-policy-group"
      }), {
        default: x(() => [
          U.title ? (e(), s("header", tr, [
            t("h3", null, g(U.title), 1)
          ])) : r("", !0),
          (e(!0), s(X, null, se(U.keys, (S) => (e(), s("div", {
            key: S.key,
            class: "pim-policy-row"
          }, [
            t("div", lr, [
              t("label", {
                for: "pol-" + S.key
              }, g(S.title), 9, ar),
              t("p", {
                id: "pol-help-" + S.key
              }, [
                te(g(S.hint), 1),
                S.global ? (e(), s("span", ir, " Managed in deployment settings.")) : r("", !0)
              ], 8, sr)
            ]),
            l.defaultsOnly ? (e(), s("p", nr, [
              te(g(n.value?.[S.key] === "fields" ? "Record field changes" : n.value?.[S.key] === "off" ? "Lifecycle and release history" : n.value?.[S.key] ?? "Unavailable") + " ", 1),
              m.value[S.key] !== void 0 && m.value[S.key] !== !1 ? (e(), s("span", or, " · Catalog override applies")) : r("", !0)
            ])) : S.kind === "enum" ? (e(), R(a(Se), {
              key: 1,
              disabled: l.disabled,
              "input-id": "pol-" + S.key,
              "aria-describedby": "pol-help-" + S.key,
              class: "pim-policy-control",
              "model-value": typeof m.value[S.key] == "string" ? m.value[S.key] : "inherited",
              options: _.value,
              "option-label": "label",
              "option-value": "value",
              appendTo: "self",
              "onUpdate:modelValue": (I) => O(S.key, I)
            }, null, 8, ["disabled", "input-id", "aria-describedby", "model-value", "options", "onUpdate:modelValue"])) : (e(), R(a(la), {
              key: 2,
              disabled: l.disabled || S.global,
              "input-id": "pol-" + S.key,
              "aria-describedby": "pol-help-" + S.key,
              class: "pim-policy-control",
              "model-value": S.global ? Number(n.value?.[S.key] ?? 0) || null : typeof m.value[S.key] == "number" ? Number(m.value[S.key]) : null,
              min: S.min ?? (S.key === "audit_days" ? 0 : 1),
              max: S.max,
              step: 1,
              placeholder: n.value ? "Default: " + n.value[S.key] : "Deployment default",
              "onUpdate:modelValue": (I) => O(S.key, I)
            }, null, 8, ["disabled", "input-id", "aria-describedby", "model-value", "min", "max", "placeholder", "onUpdate:modelValue"]))
          ]))), 128))
        ]),
        _: 2
      }, 1040, ["data-policy-group"])), 64))
    ]));
  }
}), rr = { class: "form" }, ur = { class: "pim-aspect" }, cr = { class: "pim-aspect-head" }, mr = {
  key: 0,
  class: "muted small"
}, pr = /* @__PURE__ */ ce({
  __name: "BuilderDeclaration",
  props: {
    draft: {},
    readonly: { type: Boolean }
  },
  emits: ["replace", "validity"],
  setup(l, { emit: u }) {
    const i = l, n = u, o = J(JSON.stringify(i.draft, null, 2)), v = J("");
    Ze(() => n("validity", !0)), be(() => i.draft, (m) => {
      o.value = JSON.stringify(m, null, 2), v.value = "";
    }, { deep: !0 });
    function c() {
      if (!i.readonly)
        try {
          const m = ga(o.value);
          v.value = "", n("validity", !0), n("replace", m);
        } catch (m) {
          n("validity", !1), v.value = "Invalid declaration: " + (m instanceof Error ? m.message : String(m));
        }
    }
    return (m, w) => (e(), s("section", rr, [
      t("div", ur, [
        t("header", cr, [
          w[1] || (w[1] = t("h3", null, "Declaration", -1)),
          l.readonly ? r("", !0) : (e(), s("span", mr, "edits apply to the draft when the JSON parses"))
        ]),
        v.value ? (e(), R(a(je), {
          key: 0,
          severity: "error",
          role: "alert"
        }, {
          default: x(() => [
            te(g(v.value), 1)
          ]),
          _: 1
        })) : r("", !0),
        k(a(aa), {
          modelValue: o.value,
          "onUpdate:modelValue": w[0] || (w[0] = (j) => o.value = j),
          readonly: l.readonly,
          "aria-label": "Catalog declaration",
          rows: "28",
          spellcheck: "false",
          onInput: c,
          onBlur: c,
          class: "mono pim-json-edit"
        }, null, 8, ["modelValue", "readonly"])
      ])
    ]));
  }
});
let At;
function vr() {
  if (!At) {
    let l;
    try {
      l = Promise.resolve(ml.get("/api/v1/settings/tabs"));
    } catch {
      l = Promise.reject(new Error("unavailable"));
    }
    At = l.then(
      (u) => {
        const i = u?.data;
        return i?.success !== !0 || !Array.isArray(i.tabs) ? /* @__PURE__ */ new Set() : new Set(i.tabs.map((n) => n?.key).filter((n) => typeof n == "string"));
      },
      () => /* @__PURE__ */ new Set()
    );
  }
  return At;
}
function fr(l) {
  return vr().then((u) => u.has(l));
}
function br(l) {
  const u = J(!1);
  return fr(l).then((i) => {
    u.value = i;
  }), u;
}
const gr = { class: "pim-section-layout" }, yr = { class: "kx-main" }, hr = ["aria-label"], kr = { class: "pim-builder-main" }, _r = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, wr = ["disabled", "inert"], $r = {
  key: 0,
  class: "form pim-card-body pad pim-ia-action"
}, Cr = {
  key: 0,
  class: "muted small"
}, xr = {
  key: 1,
  class: "muted small"
}, Vr = { class: "pim-overview-grid" }, Sr = { class: "kx-head-icon" }, jr = { class: "kx-card-id" }, Or = { class: "kx-card-name" }, Ur = { class: "kx-card-meta" }, Ar = {
  key: 0,
  class: "kx-card-desc"
}, Rr = { class: "pim-overview-actions" }, Pr = { class: "pim-advanced-actions" }, Tr = {
  key: 0,
  class: "pim-ia-action"
}, Ir = { class: "pim-ia-action" }, qr = {
  key: 2,
  class: "pim-ia-content"
}, Dr = { class: "pim-ia-dialog" }, Nr = { class: "pim-ia-dialog-head" }, Fr = {
  key: 0,
  class: "dialog-actions"
}, zr = ["aria-labelledby"], Br = { class: "pim-ia-dialog-head" }, Mr = ["id"], Lr = { class: "pim-ia-review-impact" }, Er = { key: 0 }, Wr = { key: 1 }, Hr = { key: 2 }, Jr = { key: 3 }, Kr = { key: 4 }, Gr = { key: 5 }, Yr = { key: 0 }, Zr = {
  key: 0,
  class: "pim-plan-list"
}, Qr = { key: 1 }, Xr = {
  key: 1,
  class: "pim-plan-list"
}, eu = {
  key: 2,
  class: "pim-ia-review-impact"
}, tu = {
  key: 0,
  class: "row pim-review-confirm"
}, lu = ["for"], au = { class: "dialog-actions pim-ia-dialog-actions" }, su = /* @__PURE__ */ ce({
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
  setup(l, { emit: u }) {
    const i = l, n = u, o = br("settings"), v = {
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
    }, c = {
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
    }, m = J(""), w = J("General"), j = J("Overview"), W = J(""), H = J(), Y = N(() => H.value?.from === "Channels" ? "Families" : H.value ? "Fields" : void 0), B = J(), _ = J(!1), O = J(), d = J(""), V = Object.keys(v).map(($) => ({
      heading: $ === "Channels" ? "Publishing and imports" : $,
      items: v[$].items.map((b) => ({ ...b, value: b.label, section: $ }))
    })), U = [
      ...V.filter(($) => $.items.length > 1),
      { heading: "Manage catalog", items: V.filter(($) => $.items.length === 1).flatMap(($) => $.items) }
    ], S = U.flatMap(($) => $.items), I = N(() => h.value && M.value ? [
      { ...U[0], heading: i.title || "Catalog" },
      ...U.slice(1)
    ] : []), ee = N(() => i.backLabel ? {
      value: "all-catalogs",
      label: i.embedded ? "All catalogs" : i.backLabel,
      icon: "tabler:table"
    } : void 0), T = J();
    be(T, ($) => {
      i.focusBack && $?.$el.querySelector(".kx-settings-rail-item")?.focus();
    }, { flush: "post", once: !0 });
    function ne($) {
      if ($ === "all-catalogs") {
        n("back");
        return;
      }
      const b = S.find((A) => A.label === $);
      b && fe(b.section, b.label);
    }
    function Ve($, b, A = "") {
      const ae = j.value !== b;
      w.value = $, j.value = b, m.value = A ? c[b] + "/" + A : "", ae && (d.value = "", O.value && (O.value.scrollTop = 0));
    }
    function $e($, b, A = "") {
      Ve($, b, A), i.route !== void 0 && n("navigate", [c[b], ...A ? [encodeURIComponent(A)] : []].join("/"));
    }
    function fe($, b = v[$].items[0].label) {
      (w.value !== $ || j.value !== b) && (H.value = void 0, $e($, b));
    }
    function oe($, b, A) {
      if (i.route === void 0 || c[j.value] !== $ || !A && m.value !== $ + "/" + b) return;
      const ae = h.value;
      ($ === "families" ? ae?.families[b] : $ === "fields" ? ae?.declaration.aspects?.some((re) => re.attributes?.some((ye) => re.namespace + "." + ye.id === b)) : $ === "dimensions" ? ae?.dimensions.some((re) => re.name === b) : $ === "vocabularies" ? ae?.vocabularies[b] : $ === "channels" ? ae?.channels[b] : $ === "sources" ? ae?.sources[b] : $ === "plugins" && (M.value?.plugins.some((re) => re.plugin === b) || M.value?.scopes.some((re) => "scope:" + re.id === b))) && $e(w.value, j.value, A ? b : "");
    }
    rl(Bt, { selected: m, choose: oe }), be(() => i.route, ($) => {
      if ($ === void 0) return;
      const [b, A] = $.split("/"), ae = S.find((re) => c[re.label] === b);
      ae?.label !== Y.value && (H.value = void 0);
      let de = "";
      try {
        A && (de = decodeURIComponent(A));
      } catch {
      }
      ae?.label === "Fields" && de && m.value !== "fields/" + de && (W.value = ""), Ve(ae?.section ?? "General", ae?.label ?? "Overview", de);
    }, { immediate: !0 });
    function G($) {
      B.value = $, _.value = !0;
    }
    function P($) {
      W.value = $, fe("Products", "Fields");
    }
    async function f($, b, A = "") {
      $e($, b, A), await Ne(), O.value?.focus({ preventScroll: !0 });
    }
    function y($) {
      H.value = { from: "Channels", id: $ };
      const b = Kt.value.find((ae) => ae.id === $)?.families, A = yt.value.filter((ae) => !b?.length || b.includes(ae.code));
      f("Products", "Families", A.length === 1 ? A[0].code : void 0);
    }
    function E($) {
      W.value = "", H.value = { from: "Families", id: $ }, f("Products", "Fields");
    }
    function q() {
      if (!H.value) return;
      const { from: $, id: b } = H.value;
      H.value = void 0, f($ === "Channels" ? "Channels" : "Products", $, b);
    }
    function p($, b, A = b + "s") {
      return $ + " " + ($ === 1 ? b : A);
    }
    const h = J(null), M = J(null), Z = J({}), le = J({}), ge = J({}), Ae = J(), He = J(), qe = J(!1), z = J(0), L = N(() => Object.fromEntries(Object.entries(ge.value).filter(([$]) => Z.value.plugins?.some((b) => b.use === $) && !h.value?.plugins.some((b) => b.plugin === $ && b.active)))), D = J(), C = J(!1), me = J(null), F = J(!1), ke = N(() => h.value?.access.admin === !0), _e = N(() => We(h.value)), ve = J(null), pt = J(!1), vt = J(!1), Lt = J(null), ft = Ue(), _l = {
      unchanged: "No changes",
      initial: "First schema",
      cosmetic: "Presentation only",
      additive: "New fields or options",
      semantic: "Affects product data",
      refused: "Changes blocked"
    }, wl = {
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
    }, Qe = J(null), Fe = J(!0), De = Ye(), Et = N(() => pt.value && Re.value && (!jt.value.length || vt.value) && !C.value && Fe.value && !!ve.value && ve.value.class !== "refused" && !!Qe.value?.matches(Je.value, h.value?.schema_generation ?? -1, ge.value)), Wt = N(() => ve.value ? [...ve.value.refused, ...ve.value.changes.filter(($) => $.class !== "refused")] : []), nt = Ye(), Ct = J(!1);
    let xt = 0;
    be([Z, le, ge], () => {
      xt++, d.value = "", Pe();
    }, { deep: !0, flush: "sync" });
    async function Xe($ = !1, b = !1) {
      if (Re.value && !$) return;
      const A = nt.begin(), ae = xt, de = i.catalogId, re = b ? Object.entries(ge.value).filter(([ye]) => h.value?.plugins.some((Te) => Te.plugin === ye && Te.active)) : [];
      Ct.value = !0, D.value = void 0, Ae.value = void 0;
      try {
        const [ye, Te] = await Promise.all([he.schema(de), he.schemaOptions(de)]);
        if (!nt.current(A) || ae !== xt || de !== i.catalogId) return !1;
        const ze = d.value;
        return h.value = ye, M.value = Te, Z.value = tt(ye.declaration), le.value = {}, ge.value = Object.fromEntries(re.filter(([Nl]) => ye.plugins.some((tl) => tl.plugin === Nl && tl.active))), Pe(), Fe.value = !0, C.value = !1, d.value = ze, !0;
      } catch (ye) {
        return nt.current(A) && (D.value = Be(ye, "Could not load settings.")), !1;
      } finally {
        nt.current(A) && (Ct.value = !1);
      }
    }
    let Vt = () => {
    };
    be(() => i.catalogId, ($) => {
      Vt(), Vt = pl(`component.${$}`, () => {
        !Re.value && !F.value ? Xe() : j.value === "Plugins" && !F.value && bt();
      });
    }, { immediate: !0 });
    const $l = ct(async () => {
      !Re.value && !F.value ? await Xe() : j.value === "Plugins" && !F.value && await bt();
    });
    Ze(() => {
      Vt(), De.begin(), nt.begin();
    });
    const { refreshPluginStatus: bt, resetPlugin: Cl, resumePluginProjection: xl, clearShellBinding: Vl } = ud({
      catalogId: () => i.catalogId,
      shouldPoll: () => $l.value !== !1 && j.value === "Plugins",
      schema: h,
      options: M,
      busy: F,
      stale: C,
      editable: ke,
      saved: d,
      clearError: () => {
        D.value = void 0;
      },
      reportError: Ot
    });
    be(() => i.catalogId, () => {
      De.begin(), F.value = !1, C.value = !1, h.value = null, M.value = null, Ut(), Xe();
    });
    const Sl = N(() => Object.values(ll(Z.value, le.value)).reduce(($, b) => $ + (b?.length ?? 0), 0)), St = N(() => !!h.value && (JSON.stringify(Z.value) !== JSON.stringify(h.value.declaration) || Sl.value > 0 || Object.keys(L.value).length > 0)), gt = N(() => ke.value && (!St.value || _e.value)), Re = N(() => qe.value || St.value || Object.keys(ge.value).length > 0);
    be(Re, ($) => n("dirty-changed", $), { immediate: !0 });
    const yt = N(() => Z.value.families?.filter(($) => $.code !== "generic") ?? []), Ht = N(() => Z.value.aspects ?? []), Jt = N(() => Ht.value.reduce(($, b) => $ + (b.attributes?.length ?? 0), 0)), jl = N(() => {
      const $ = new Set(Z.value.plugins?.map((b) => b.use));
      return Object.values(h.value?.attributes ?? {}).filter((b) => b.plugin && $.has(b.plugin)).length;
    }), Ol = N(() => !Jt.value && !Ht.value.length && !yt.value.length), Kt = N(() => Z.value.channels ?? []), Ul = N(() => Z.value.sources ?? []), Gt = N(() => h.value?.plugins.filter(($) => $.active) ?? []), Yt = N(() => i.catalog?.product_count ?? i.catalog?.item_count), Al = N(() => [
      {
        section: "Products",
        label: "Product setup",
        icon: "tabler:packages",
        summary: [
          ...typeof Yt.value == "number" ? [p(Yt.value, "product")] : [],
          p(yt.value.length, "family", "families"),
          p(Jt.value + jl.value, "field")
        ].join(" · "),
        detail: yt.value.map(($) => K($.code)).join(", ") || (_e.value ? "Create a family for products that share the same fields." : "")
      },
      {
        section: "Values",
        label: "Allowed values",
        icon: "tabler:list-details",
        summary: [p(Z.value.dimensions?.length ?? 0, "dimension"), p(Z.value.vocabularies?.length ?? 0, "vocabulary", "vocabularies")].join(" · "),
        detail: Z.value.dimensions?.map(($) => K($.name)).join(", ") || (_e.value ? "Add dimensions when values vary by language, region or another context." : "")
      },
      {
        section: "Channels",
        label: "Publishing and imports",
        icon: "tabler:arrows-exchange",
        summary: [p(Kt.value.length, "channel"), p(Ul.value.length, "source")].join(" · "),
        detail: "Channels define where products are published. Sources define where updates come from."
      },
      {
        section: "Plugins",
        label: "Catalog tools",
        icon: "tabler:puzzle",
        summary: p(Gt.value.length, "plugin") + " enabled",
        detail: Gt.value.map(($) => ue($.title, "Catalog plugin")).join(", ") || (_e.value ? "Open Plugins to see which tools you can enable." : "")
      }
    ]), Rl = {
      Overview: v.General.question,
      History: "What changed in this catalog?",
      Families: "Choose what each family collects, how products vary, and what they need before release.",
      Fields: "Manage product fields and the groups that families share.",
      "Form layout": "In what order will editors see fields?",
      Dimensions: "Where can product values differ?",
      Vocabularies: "Which terms can product editors choose?",
      Channels: "Choose where each family can publish and what products need before release.",
      Sources: "Control who can send product updates and which fields each source can change.",
      Access: v.Access.question,
      Plugins: v.Plugins.question
    }, Je = N(() => {
      const $ = tt(Z.value), b = ll($, le.value);
      for (const [A, ae] of Object.entries(b)) {
        const de = $.remove ??= {};
        de[A] = [.../* @__PURE__ */ new Set([...de[A] ?? [], ...ae])];
      }
      return $;
    });
    function Pl($) {
      const [b, A] = $.split(" ", 2);
      if (b === "plugin" && A) return ue(M.value?.plugins.find((re) => re.plugin === A)?.title, "Plugin");
      if (b === "scope" && A) return ue(M.value?.scopes.find((re) => re.id === A)?.title, "Product filter set");
      if (A) return ue(K(A), K(b)) + (b === "aspect" ? " field group" : "");
      if ($.startsWith("kickside.")) return "Catalog setting";
      const [ae, de] = $.split(".", 2);
      return de ? `${ue(K(de), "Field")} (${ue(K(ae), "Field group")})` : ue(K($), "Catalog setting");
    }
    function Tl($) {
      return $.startsWith("renamed from ") ? "Rename from " + K($.slice(13)) : $.startsWith("config.") ? "Change " + K($.slice(7)) : $.endsWith(" owning level") ? "Move a field to another variant level" : wl[$] ?? K($);
    }
    const jt = N(() => {
      const $ = Je.value.remove;
      return [
        ...$?.attributes?.length || $?.aspects?.length ? ["Removing fields deletes the values stored in those fields."] : [],
        ...$?.vocabularies?.length ? ["Removing a vocabulary deletes its saved terms."] : [],
        ...$?.channels?.length ? ["Removing a release destination withdraws products already published to it."] : []
      ];
    }), Zt = N(() => {
      const $ = h.value?.declaration;
      return $ ? [
        ...(Z.value.channels ?? []).flatMap((b) => {
          const A = $.channels?.find((ae) => ae.id === b.id);
          return JSON.stringify(b) === JSON.stringify(A) ? [] : [{ subject: K(b.id), effect: A ? "Change which products can be released here and what they need first" : "Add a release destination" }];
        }),
        ...(Je.value.remove?.channels ?? []).map((b) => ({ subject: K(b), effect: "Remove this release destination" })),
        ...(Z.value.sources ?? []).flatMap((b) => {
          const A = $.sources?.find((ae) => ae.id === b.id);
          return JSON.stringify(b) === JSON.stringify(A) ? [] : [{ subject: K(b.id), effect: A ? "Update how this source can send product data" : "Let this source send product updates" }];
        }),
        ...(Je.value.remove?.sources ?? []).map((b) => ({ subject: K(b), effect: "Stop accepting updates from this source" }))
      ] : [];
    }), Qt = N(() => {
      const $ = Qe.value;
      if (!$) return [];
      const b = $.declaration.plugins?.filter((ae) => !h.value?.plugins.some((de) => de.plugin === ae.use && de.active)) ?? [];
      return [.../* @__PURE__ */ new Set([...b.map((ae) => ae.use), ...Object.keys($.activeConfigs)])].flatMap((ae) => {
        const de = M.value?.plugins.find((Te) => Te.plugin === ae);
        if (!de || !Object.keys(de.config_schema.properties ?? {}).length) return [];
        const re = $.pluginConfigs[ae] ?? {}, ye = Object.entries(re).map(([Te, ze]) => $t(de.config_schema, Te) + " · " + ut(ze));
        if (ae in $.activeConfigs) {
          const Te = h.value?.plugins.find((ze) => ze.plugin === ae)?.config ?? {};
          for (const ze of Object.keys(Te))
            ze in re || ye.push($t(de.config_schema, ze) + " · Uses default");
        }
        return [{ id: ae, title: ue(de.title, "Plugin"), fields: ye.length ? ye : ["Uses defaults"] }];
      });
    });
    function Ot($, b) {
      const A = Be($, b), ae = A.pluginConfig, de = M.value?.plugins.find((re) => re.installed && re.plugin === ae?.plugin);
      if (ae && de && Z.value.plugins?.some((re) => re.use === ae.plugin)) {
        Ae.value = ae, fe("Plugins");
        return;
      }
      D.value = A, A.code === Xl && (C.value = !0, Pe());
    }
    async function Il() {
      if (!(Re.value && !await lt.confirm({
        header: "Discard unsaved changes?",
        message: "Reloading will discard unsaved settings and plugin changes.",
        acceptLabel: "Discard and reload",
        rejectLabel: "Cancel"
      }))) {
        F.value = !0, d.value = "";
        try {
          await Xe(!0);
        } finally {
          F.value = !1;
        }
      }
    }
    async function Xt() {
      if (!h.value || !gt.value || !Re.value || !Fe.value || C.value || F.value || (qe.value && w.value !== "Plugins" && (fe("Plugins"), await Ne()), He.value && !He.value.reportValidity())) return;
      const $ = De.begin(), b = {
        ...va(Je.value, h.value.schema_generation, ge.value),
        schemaChanges: St.value,
        initialConfigs: tt(L.value),
        activeConfigs: tt(Object.fromEntries(Object.entries(ge.value).filter(([A]) => h.value?.plugins.some((ae) => ae.plugin === A && ae.active) && !Je.value.remove?.plugins?.includes(A))))
      };
      F.value = !0, D.value = void 0;
      try {
        const A = b.schemaChanges ? await he.planSchema(i.catalogId, b.declaration, b.generation, b.initialConfigs) : { generation: b.generation, class: "configuration", changes: [], refused: [] };
        if (!De.current($) || !b.matches(Je.value, h.value.schema_generation, ge.value) || !Fe.value) return;
        Qe.value = b, vt.value = !1, ve.value = A, pt.value = !0, await Ne(), Lt.value?.focus();
      } catch (A) {
        if (!De.current($)) return;
        Ot(A, "Could not review the change."), Pe(), await Ne(), me.value?.$el.focus();
      } finally {
        De.current($) && (F.value = !1);
      }
    }
    async function ql() {
      if (!h.value || !gt.value || !Re.value || !Et.value || !Qe.value) return;
      const $ = i.catalogId, b = De.begin(), A = Qe.value, ae = () => $ === i.catalogId && De.current(b);
      F.value = !0, D.value = void 0, d.value = "";
      let de = !1;
      try {
        if (A.schemaChanges) {
          const re = await he.applySchema($, A.declaration, A.generation, A.initialConfigs);
          if (!ae()) return;
          const ye = await Xe(!0, !0);
          if (!ae() || (n("applied", re.generation), !ye)) return;
        }
        try {
          for (const [re, ye] of Object.entries(A.activeConfigs)) {
            if (await he.configurePlugin($, re, ye), !ae()) return;
            de = !0, delete ge.value[re];
          }
        } finally {
          de && ae() && await bt(!0);
        }
        if (!ae() || D.value) return;
        Ae.value = void 0, d.value = "Catalog changes applied.";
      } catch (re) {
        if (!ae()) return;
        Pe(), Ot(re, "Could not apply the change."), await Ne(), me.value?.$el.focus();
      } finally {
        De.current(b) && (F.value = !1);
      }
    }
    async function Dl() {
      Re.value && !await lt.confirm({
        header: "Leave this catalog?",
        message: "Your unsaved catalog changes will be discarded.",
        acceptLabel: "Discard and open settings",
        rejectLabel: "Keep editing"
      }) || (Ut(), _.value = !1, lt.navigate("/system/settings"));
    }
    function Pe() {
      pt.value = !1, Qe.value = null;
    }
    function el() {
      _.value = !1, Fe.value = !0;
    }
    function Ut() {
      H.value = void 0, ge.value = {}, qe.value = !1, z.value++, Ae.value = void 0, Fe.value = !0, h.value && (Z.value = tt(h.value.declaration)), le.value = {}, Pe(), d.value = "";
    }
    function et($, b) {
      const A = le.value[$] ?? [];
      A.includes(b) || (le.value = { ...le.value, [$]: [...A, b] });
    }
    return ($, b) => (e(), s("section", {
      class: Oe(["pim-builder", { embedded: l.embedded }])
    }, [
      t("div", gr, [
        ee.value || h.value && M.value ? (e(), R(da, {
          key: 0,
          ref_key: "rail",
          ref: T,
          label: "Catalog settings sections",
          value: j.value,
          groups: I.value,
          "leading-item": ee.value,
          "onUpdate:value": ne
        }, null, 8, ["value", "groups", "leading-item"])) : r("", !0),
        t("div", yr, [
          t("section", {
            ref_key: "content",
            ref: O,
            class: "kx-main-scroll",
            "aria-label": j.value,
            tabindex: "-1"
          }, [
            h.value && M.value ? (e(), R(rs, {
              key: 0,
              title: j.value,
              description: Rl[j.value]
            }, xe({ _: 2 }, [
              ke.value && Re.value ? {
                name: "actions",
                fn: x(() => [
                  k(us, {
                    busy: F.value,
                    "review-disabled": !gt.value || !Fe.value || C.value,
                    onDiscard: Ut,
                    onReview: Xt
                  }, null, 8, ["busy", "review-disabled"])
                ]),
                key: "0"
              } : void 0
            ]), 1032, ["title", "description"])) : r("", !0),
            t("div", kr, [
              D.value ? (e(), R(mt, {
                key: 0,
                ref_key: "errorPanel",
                ref: me,
                error: D.value,
                tabindex: "-1"
              }, {
                default: x(() => [
                  C.value ? (e(), R(a(Q), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    disabled: F.value,
                    onClick: Il
                  }, {
                    default: x(() => [...b[15] || (b[15] = [
                      te("Reload settings", -1)
                    ])]),
                    _: 1
                  }, 8, ["disabled"])) : !h.value || !M.value ? (e(), R(a(Q), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: b[0] || (b[0] = (A) => Xe())
                  }, {
                    default: x(() => [...b[16] || (b[16] = [
                      te("Retry", -1)
                    ])]),
                    _: 1
                  })) : r("", !0)
                ]),
                _: 1
              }, 8, ["error"])) : r("", !0),
              d.value ? (e(), R(a(je), {
                key: 1,
                severity: "success",
                role: "status"
              }, {
                default: x(() => [
                  te(g(d.value), 1)
                ]),
                _: 1
              })) : r("", !0),
              h.value?.rebuilding && j.value === "Overview" ? (e(), R(a(je), {
                key: 2,
                severity: "info",
                role: "status"
              }, {
                default: x(() => [...b[17] || (b[17] = [
                  te("Updating product readiness", -1)
                ])]),
                _: 1
              })) : r("", !0),
              Ct.value && (!h.value || !M.value) ? (e(), s("div", _r, "Loading catalog settings…")) : h.value && M.value ? (e(), s("fieldset", {
                key: 4,
                class: "pim-editor-surface",
                disabled: F.value,
                inert: F.value
              }, [
                ke.value ? r("", !0) : (e(), R(a(je), {
                  key: 0,
                  severity: "info"
                }, {
                  default: x(() => [...b[18] || (b[18] = [
                    te("You can view this catalog’s settings.", -1)
                  ])]),
                  _: 1
                })),
                w.value !== "Plugins" ? (e(), s("div", {
                  key: j.value,
                  class: "pim-ia-content"
                }, [
                  H.value && j.value === Y.value ? (e(), s("div", $r, [
                    t("div", null, [
                      H.value.from === "Channels" ? (e(), s("p", Cr, "Open the family that defines what products need before release, then add a release requirement.")) : (e(), s("p", xr, "Add a field with a single value and no dimensions, such as Integer. When you return, select its group under Field groups."))
                    ]),
                    k(a(Q), {
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      onClick: q
                    }, {
                      default: x(() => [
                        k(a(ie), {
                          icon: "tabler:arrow-left",
                          "aria-hidden": "true"
                        }),
                        te(" Back to " + g(a(K)(H.value.id)), 1)
                      ]),
                      _: 1
                    })
                  ])) : r("", !0),
                  w.value === "General" && j.value === "History" ? (e(), R(is, {
                    key: 1,
                    "catalog-id": l.catalogId,
                    "can-resolve-actors": ke.value
                  }, null, 8, ["catalog-id", "can-resolve-actors"])) : w.value === "General" ? (e(), s(X, { key: 2 }, [
                    t("div", Vr, [
                      (e(!0), s(X, null, se(Al.value, (A) => (e(), s("section", {
                        key: A.section,
                        class: "kx-card pim-overview-card"
                      }, [
                        t("span", Sr, [
                          k(a(ie), {
                            icon: A.icon,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"])
                        ]),
                        t("div", jr, [
                          t("h3", Or, g(A.label), 1),
                          t("p", Ur, g(A.summary), 1)
                        ]),
                        A.detail ? (e(), s("p", Ar, g(A.detail), 1)) : r("", !0),
                        t("div", Rr, [
                          k(a(Q), {
                            type: "button",
                            text: "",
                            class: "pim-overview-action",
                            onClick: (ae) => fe(A.section)
                          }, {
                            default: x(() => [
                              te(g(A.section === "Products" ? Ol.value && _e.value ? "Set up products" : "View families" : "View " + A.section.toLowerCase()) + " ", 1),
                              k(a(ie), {
                                icon: "tabler:arrow-right",
                                "aria-hidden": "true"
                              })
                            ]),
                            _: 2
                          }, 1032, ["onClick"]),
                          A.section === "Channels" ? (e(), R(a(Q), {
                            key: 0,
                            type: "button",
                            text: "",
                            class: "pim-overview-action",
                            onClick: b[1] || (b[1] = (ae) => fe("Channels", "Sources"))
                          }, {
                            default: x(() => [
                              te(g(_e.value ? "Manage sources" : "View sources") + " ", 1),
                              k(a(ie), {
                                icon: "tabler:arrow-right",
                                "aria-hidden": "true"
                              })
                            ]),
                            _: 1
                          })) : r("", !0)
                        ])
                      ]))), 128))
                    ]),
                    k(Me, { label: "Advanced" }, {
                      default: x(() => [
                        t("div", Pr, [
                          ke.value ? (e(), s("div", Tr, [
                            b[19] || (b[19] = t("div", null, [
                              t("h3", null, "Application defaults"),
                              t("p", null, "Review the audit, retention and processing settings this catalog inherits.")
                            ], -1)),
                            k(a(Q), {
                              label: "View defaults",
                              severity: "secondary",
                              outlined: "",
                              onClick: b[2] || (b[2] = (A) => G("defaults"))
                            })
                          ])) : r("", !0),
                          t("div", Ir, [
                            b[20] || (b[20] = t("div", null, [
                              t("h3", null, "Technical schema"),
                              t("p", null, "Inspect the complete definition, including integration keys and settings used by installed extensions.")
                            ], -1)),
                            k(a(Q), {
                              label: "Open declaration",
                              severity: "secondary",
                              outlined: "",
                              onClick: b[3] || (b[3] = (A) => G("declaration"))
                            })
                          ])
                        ])
                      ]),
                      _: 1
                    })
                  ], 64)) : w.value === "Products" ? (e(), s(X, { key: 3 }, [
                    j.value === "Families" ? (e(), R(lo, {
                      key: 0,
                      draft: Z.value,
                      schema: h.value,
                      options: M.value,
                      onRemove: et,
                      onFields: P,
                      onVariantField: E
                    }, null, 8, ["draft", "schema", "options"])) : j.value === "Fields" ? (e(), R(Wi, {
                      key: 1,
                      family: W.value,
                      "onUpdate:family": b[4] || (b[4] = (A) => W.value = A),
                      draft: Z.value,
                      schema: h.value,
                      options: M.value,
                      onRemove: et,
                      onLayout: b[5] || (b[5] = (A) => fe("Products", "Form layout"))
                    }, null, 8, ["family", "draft", "schema", "options"])) : (e(), R(Na, {
                      key: 2,
                      draft: Z.value,
                      schema: h.value,
                      types: M.value.types,
                      onFamilies: b[6] || (b[6] = (A) => fe("Products", "Families"))
                    }, null, 8, ["draft", "schema", "types"]))
                  ], 64)) : w.value === "Values" ? (e(), s(X, { key: 4 }, [
                    j.value === "Dimensions" ? (e(), R(tn, {
                      key: 0,
                      draft: Z.value,
                      schema: h.value,
                      onRemove: et
                    }, null, 8, ["draft", "schema"])) : (e(), R(wn, {
                      key: 1,
                      "catalog-id": l.catalogId,
                      draft: Z.value,
                      schema: h.value,
                      onRemove: et
                    }, null, 8, ["catalog-id", "draft", "schema"]))
                  ], 64)) : w.value === "Channels" ? (e(), R(Mo, {
                    key: 5,
                    "catalog-id": l.catalogId,
                    draft: Z.value,
                    schema: h.value,
                    view: j.value === "Sources" ? "sources" : "channels",
                    onRemove: et,
                    onRequirements: y
                  }, null, 8, ["catalog-id", "draft", "schema", "view"])) : w.value === "Access" ? (e(), R(pa, {
                    key: 6,
                    "catalog-id": l.catalogId,
                    title: l.title || "Catalog",
                    access: h.value.access
                  }, null, 8, ["catalog-id", "title", "access"])) : r("", !0)
                ])) : r("", !0),
                w.value === "Plugins" || qe.value ? Nt((e(), s("div", qr, [
                  (e(), R(Yd, {
                    key: z.value,
                    ref_key: "pluginEditor",
                    ref: He,
                    draft: Z.value,
                    schema: h.value,
                    options: M.value,
                    "plugin-configs": ge.value,
                    refusal: Ae.value,
                    stale: C.value,
                    onRemove: et,
                    onReset: a(Cl),
                    onClearRefusal: b[7] || (b[7] = (A) => Ae.value = void 0),
                    onInvalidDraft: b[8] || (b[8] = (A) => qe.value = A),
                    onRefresh: b[9] || (b[9] = (A) => a(bt)(!0)),
                    onResume: a(xl),
                    onReview: Xt,
                    onClearShellBinding: a(Vl)
                  }, null, 8, ["draft", "schema", "options", "plugin-configs", "refusal", "stale", "onReset", "onResume", "onClearShellBinding"]))
                ], 512)), [
                  [Ft, w.value === "Plugins"]
                ]) : r("", !0),
                B.value ? (e(), R(wt, {
                  key: 3,
                  visible: _.value,
                  label: B.value === "defaults" ? "Application defaults" : "Technical schema",
                  onClose: el,
                  onClosed: b[12] || (b[12] = (A) => B.value = void 0)
                }, {
                  default: x(() => [
                    t("div", Dr, [
                      t("header", Nr, [
                        t("h2", null, g(B.value === "defaults" ? "Application defaults" : "Technical schema"), 1),
                        k(a(Q), {
                          type: "button",
                          "aria-label": "Close",
                          text: "",
                          severity: "secondary",
                          onClick: el
                        }, {
                          default: x(() => [
                            k(a(ie), {
                              icon: "tabler:x",
                              "aria-hidden": "true"
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      B.value === "defaults" ? (e(), s(X, { key: 0 }, [
                        b[21] || (b[21] = t("p", { class: "muted" }, "These settings apply across the application. Catalogs with an explicit override keep their chosen value.", -1)),
                        k(dr, {
                          "catalog-id": l.catalogId,
                          draft: Z.value,
                          disabled: !ke.value,
                          "defaults-only": ""
                        }, null, 8, ["catalog-id", "draft", "disabled"]),
                        ke.value && a(o) ? (e(), s("div", Fr, [
                          k(a(Q), {
                            type: "button",
                            label: "Open application settings",
                            severity: "secondary",
                            outlined: "",
                            onClick: Dl
                          })
                        ])) : r("", !0)
                      ], 64)) : (e(), R(pr, {
                        key: 1,
                        draft: Z.value,
                        readonly: !_e.value,
                        onReplace: b[10] || (b[10] = (A) => Z.value = A),
                        onValidity: b[11] || (b[11] = (A) => {
                          Fe.value = A, Pe();
                        })
                      }, null, 8, ["draft", "readonly"]))
                    ])
                  ]),
                  _: 1
                }, 8, ["visible", "label"])) : r("", !0)
              ], 8, wr)) : r("", !0),
              k(wt, {
                class: "pim-review-dialog",
                visible: pt.value,
                busy: F.value,
                label: "Review changes",
                onClose: Pe,
                onClosed: b[14] || (b[14] = (A) => ve.value = null)
              }, {
                default: x(() => [
                  ve.value ? (e(), s("section", {
                    key: 0,
                    class: "pim-ia-dialog pim-plan",
                    "aria-labelledby": a(ft)
                  }, [
                    t("header", Br, [
                      t("div", null, [
                        t("h2", {
                          id: a(ft),
                          ref_key: "reviewHeading",
                          ref: Lt,
                          tabindex: "-1",
                          autofocus: ""
                        }, "Review changes", 8, Mr),
                        t("p", null, "Check what will happen when you apply this draft to " + g(l.title || "the catalog") + ".", 1)
                      ]),
                      k(a(Q), {
                        type: "button",
                        "aria-label": "Close review",
                        disabled: F.value,
                        text: "",
                        severity: "secondary",
                        onClick: Pe
                      }, {
                        default: x(() => [
                          k(a(ie), {
                            icon: "tabler:x",
                            "aria-hidden": "true"
                          })
                        ]),
                        _: 1
                      }, 8, ["disabled"])
                    ]),
                    t("div", Lr, [
                      t("h3", null, g(ve.value.class === "configuration" ? "Plugin configuration" : _l[ve.value.class] || "Catalog changes"), 1),
                      ve.value.class === "configuration" ? (e(), s("p", Er, "These settings will apply to the enabled plugins in this catalog.")) : ve.value.class === "unchanged" ? (e(), s("p", Wr, "The catalog already matches this draft.")) : ve.value.class === "initial" ? (e(), s("p", Hr, "Product editors will use these settings for new products.")) : ve.value.class === "cosmetic" ? (e(), s("p", Jr, "Catalog settings will update. Stored product values are kept.")) : ve.value.class === "additive" ? (e(), s("p", Kr, "The new options become available. Existing product values are kept.")) : ve.value.class === "semantic" ? (e(), s("p", Gr, "Applying changes can recalculate product values or release readiness across this catalog.")) : ve.value.class === "refused" ? (e(), R(a(je), {
                        key: 6,
                        severity: "error"
                      }, {
                        default: x(() => [
                          b[22] || (b[22] = te(" These changes can’t be applied. ", -1)),
                          ve.value.migration && ve.value.refused.some((A) => h.value?.attributes[A.code]) ? (e(), s("span", Yr, " To change how a field stores values, add a new field and copy the existing values into it. Then remove the original field and give the new field its name. ")) : r("", !0)
                        ]),
                        _: 1
                      })) : r("", !0)
                    ]),
                    Wt.value.length || Zt.value.length ? (e(), s("ul", Zr, [
                      (e(!0), s(X, null, se(Wt.value, (A, ae) => (e(), s("li", { key: ae }, [
                        A.class === "refused" ? (e(), R(a(Ce), {
                          key: 0,
                          class: "kx-tag-sm small",
                          severity: "danger"
                        }, {
                          default: x(() => [...b[23] || (b[23] = [
                            te("Blocked", -1)
                          ])]),
                          _: 1
                        })) : r("", !0),
                        A.code ? (e(), s("strong", Qr, g(Pl(A.code)), 1)) : r("", !0),
                        t("span", null, g(Tl(A.what)), 1)
                      ]))), 128)),
                      (e(!0), s(X, null, se(Zt.value, (A) => (e(), s("li", {
                        key: A.subject + A.effect
                      }, [
                        t("strong", null, g(A.subject), 1),
                        t("span", null, g(A.effect), 1)
                      ]))), 128))
                    ])) : r("", !0),
                    Qt.value.length ? (e(), s("ul", Xr, [
                      (e(!0), s(X, null, se(Qt.value, (A) => (e(), s("li", {
                        key: A.id
                      }, [
                        t("strong", null, g(A.title), 1),
                        t("div", null, [
                          (e(!0), s(X, null, se(A.fields, (ae, de) => (e(), s("p", { key: de }, g(ae), 1))), 128))
                        ])
                      ]))), 128))
                    ])) : r("", !0),
                    jt.value.length ? (e(), s("div", eu, [
                      b[24] || (b[24] = t("h3", null, "Permanent changes", -1)),
                      (e(!0), s(X, null, se(jt.value, (A) => (e(), s("p", { key: A }, g(A), 1))), 128)),
                      ve.value.class !== "refused" ? (e(), s("div", tu, [
                        k(a(ea), {
                          modelValue: vt.value,
                          "onUpdate:modelValue": b[13] || (b[13] = (A) => vt.value = A),
                          "input-id": a(ft) + "-acknowledge",
                          binary: "",
                          disabled: F.value
                        }, null, 8, ["modelValue", "input-id", "disabled"]),
                        t("label", {
                          for: a(ft) + "-acknowledge"
                        }, "I understand the effects of these removals", 8, lu)
                      ])) : r("", !0)
                    ])) : r("", !0),
                    t("footer", au, [
                      k(a(Q), {
                        type: "button",
                        label: "Back to editing",
                        severity: "secondary",
                        outlined: "",
                        disabled: F.value,
                        onClick: Pe
                      }, null, 8, ["disabled"]),
                      gt.value && ve.value.class !== "refused" ? (e(), R(a(Q), {
                        key: 0,
                        disabled: !Re.value || F.value || !Et.value,
                        loading: F.value,
                        onClick: ql
                      }, {
                        default: x(() => [
                          te(g(j.value === "Form layout" ? "Apply layout" : "Apply changes"), 1)
                        ]),
                        _: 1
                      }, 8, ["disabled", "loading"])) : r("", !0)
                    ])
                  ], 8, zr)) : r("", !0)
                ]),
                _: 1
              }, 8, ["visible", "busy"])
            ])
          ], 8, hr)
        ])
      ])
    ], 2));
  }
}), iu = /* @__PURE__ */ ce({
  __name: "SettingsApp",
  setup(l) {
    const u = Fl(), i = zl(), n = J(), o = N(() => u.value.catalogId ?? ""), v = Ye();
    async function c() {
      const w = v.begin(), j = o.value;
      try {
        const W = await he.catalogSummary(j);
        v.current(w) && (n.value = W);
      } catch {
        v.current(w) && (n.value = void 0);
      }
    }
    be(o, () => {
      n.value = void 0, c();
    }), ct(c), Ze(() => {
      v.begin();
    });
    function m() {
      u.value.embedded ? i("open-catalog-picker", {}) : i("navigate", { route: "" });
    }
    return (w, j) => o.value ? (e(), R(su, {
      key: o.value,
      "catalog-id": o.value,
      title: n.value?.title || "Catalog",
      catalog: n.value,
      embedded: a(u).embedded,
      "focus-back": a(u).focusBack,
      route: a(u).route,
      onNavigate: j[0] || (j[0] = (W) => a(i)("navigate", { route: W })),
      "back-label": a(u).embedded ? "Back to catalogs" : "Back to catalog settings",
      onBack: m,
      onDirtyChanged: j[1] || (j[1] = (W) => a(i)("dirty-change", { dirty: W }))
    }, null, 8, ["catalog-id", "title", "catalog", "embedded", "focus-back", "route", "back-label"])) : r("", !0);
  }
}), wu = { rootComponent: iu, plugins: [Bl] };
export {
  wu as config
};
