import { defineComponent as G, useModel as Le, openBlock as a, createElementBlock as n, withModifiers as be, createElementVNode as t, mergeModels as Xe, computed as q, withKeys as qe, unref as p, normalizeClass as J, createVNode as b, toDisplayString as d, Fragment as M, renderList as W, createCommentVNode as g, createTextVNode as U, createBlock as Y, ref as L, toRaw as lt, useId as ke, watch as ve, withDirectives as H, vModelText as ee, vModelSelect as Ge, resolveComponent as ot, renderSlot as Ie, withCtx as fe, mergeProps as gt, vShow as Ke, onMounted as Ue, nextTick as Ee, normalizeStyle as Be, onBeforeUnmount as St, vModelDynamic as rl } from "vue";
import { B as cl, L as vl, d as ze, v as Ae, e as ml, U as pl, I as ht, c as bl, g as Ct, b as fl } from "./wc-runtime-CBjtO5xN.js";
import { loadByTagName as Ze, on as yt } from "@wippy-fe/proxy";
import { i as Qe, f as Et, t as at, a as xe, b as it, d as gl, m as qt, e as Q, M as Me, g as Ut, h as Nt, j as nt, k as hl, l as yl, o as kl, p as $l, q as xl, r as At, u as wl, v as Vl, w as Sl, x as Cl, y as kt, z as El, A as et, B as ql, C as Oe, D as Ul, E as Ft, s as ce, n as $t, F as Nl, G as Al, c as he } from "./index-c2UiBMav.js";
import { Icon as B } from "@iconify/vue";
/*! SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 */
var Fl = cl.extend({
  name: "focustrap-directive"
}), Ml = ml.extend({
  style: Fl
});
function Pe(e) {
  "@babel/helpers - typeof";
  return Pe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(s) {
    return typeof s;
  } : function(s) {
    return s && typeof Symbol == "function" && s.constructor === Symbol && s !== Symbol.prototype ? "symbol" : typeof s;
  }, Pe(e);
}
function xt(e, s) {
  var l = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    s && (u = u.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), l.push.apply(l, u);
  }
  return l;
}
function wt(e) {
  for (var s = 1; s < arguments.length; s++) {
    var l = arguments[s] != null ? arguments[s] : {};
    s % 2 ? xt(Object(l), !0).forEach(function(u) {
      Rl(e, u, l[u]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(l)) : xt(Object(l)).forEach(function(u) {
      Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(l, u));
    });
  }
  return e;
}
function Rl(e, s, l) {
  return (s = Ll(s)) in e ? Object.defineProperty(e, s, { value: l, enumerable: !0, configurable: !0, writable: !0 }) : e[s] = l, e;
}
function Ll(e) {
  var s = Bl(e, "string");
  return Pe(s) == "symbol" ? s : s + "";
}
function Bl(e, s) {
  if (Pe(e) != "object" || !e) return e;
  var l = e[Symbol.toPrimitive];
  if (l !== void 0) {
    var u = l.call(e, s);
    if (Pe(u) != "object") return u;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (s === "string" ? String : Number)(e);
}
var Ol = Ml.extend("focustrap", {
  mounted: function(s, l) {
    var u = l.value || {}, i = u.disabled;
    i || (this.createHiddenFocusableElements(s, l), this.bind(s, l), this.autoElementFocus(s, l)), s.setAttribute("data-pd-focustrap", !0), this.$el = s;
  },
  updated: function(s, l) {
    var u = l.value || {}, i = u.disabled;
    i && this.unbind(s);
  },
  unmounted: function(s) {
    this.unbind(s);
  },
  methods: {
    getComputedSelector: function(s) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(s ?? "");
    },
    bind: function(s, l) {
      var u = this, i = l.value || {}, m = i.onFocusIn, h = i.onFocusOut;
      s.$_pfocustrap_mutationobserver = new MutationObserver(function(c) {
        c.forEach(function(k) {
          if (k.type === "childList" && !s.contains(document.activeElement)) {
            var E = function($) {
              var y = ht($) ? ht($, u.getComputedSelector(s.$_pfocustrap_focusableselector)) ? $ : Ae(s, u.getComputedSelector(s.$_pfocustrap_focusableselector)) : Ae($);
              return bl(y) ? y : $.nextSibling && E($.nextSibling);
            };
            ze(E(k.nextSibling));
          }
        });
      }), s.$_pfocustrap_mutationobserver.disconnect(), s.$_pfocustrap_mutationobserver.observe(s, {
        childList: !0
      }), s.$_pfocustrap_focusinlistener = function(c) {
        return m && m(c);
      }, s.$_pfocustrap_focusoutlistener = function(c) {
        return h && h(c);
      }, s.addEventListener("focusin", s.$_pfocustrap_focusinlistener), s.addEventListener("focusout", s.$_pfocustrap_focusoutlistener);
    },
    unbind: function(s) {
      s.$_pfocustrap_mutationobserver && s.$_pfocustrap_mutationobserver.disconnect(), s.$_pfocustrap_focusinlistener && s.removeEventListener("focusin", s.$_pfocustrap_focusinlistener) && (s.$_pfocustrap_focusinlistener = null), s.$_pfocustrap_focusoutlistener && s.removeEventListener("focusout", s.$_pfocustrap_focusoutlistener) && (s.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(s) {
      this.autoElementFocus(this.$el, {
        value: wt(wt({}, s), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(s, l) {
      var u = l.value || {}, i = u.autoFocusSelector, m = i === void 0 ? "" : i, h = u.firstFocusableSelector, c = h === void 0 ? "" : h, k = u.autoFocus, E = k === void 0 ? !1 : k, R = Ae(s, "[autofocus]".concat(this.getComputedSelector(m)));
      E && !R && (R = Ae(s, this.getComputedSelector(c))), ze(R);
    },
    onFirstHiddenElementFocus: function(s) {
      var l, u = s.currentTarget, i = s.relatedTarget, m = i === u.$_pfocustrap_lasthiddenfocusableelement || !((l = this.$el) !== null && l !== void 0 && l.contains(i)) ? Ae(u.parentElement, this.getComputedSelector(u.$_pfocustrap_focusableselector)) : u.$_pfocustrap_lasthiddenfocusableelement;
      ze(m);
    },
    onLastHiddenElementFocus: function(s) {
      var l, u = s.currentTarget, i = s.relatedTarget, m = i === u.$_pfocustrap_firsthiddenfocusableelement || !((l = this.$el) !== null && l !== void 0 && l.contains(i)) ? vl(u.parentElement, this.getComputedSelector(u.$_pfocustrap_focusableselector)) : u.$_pfocustrap_firsthiddenfocusableelement;
      ze(m);
    },
    createHiddenFocusableElements: function(s, l) {
      var u = this, i = l.value || {}, m = i.tabIndex, h = m === void 0 ? 0 : m, c = i.firstFocusableSelector, k = c === void 0 ? "" : c, E = i.lastFocusableSelector, R = E === void 0 ? "" : E, $ = function(r) {
        return pl("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: h,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: r?.bind(u)
        });
      }, y = $(this.onFirstHiddenElementFocus), f = $(this.onLastHiddenElementFocus);
      y.$_pfocustrap_lasthiddenfocusableelement = f, y.$_pfocustrap_focusableselector = k, y.setAttribute("data-pc-section", "firstfocusableelement"), f.$_pfocustrap_firsthiddenfocusableelement = y, f.$_pfocustrap_focusableselector = R, f.setAttribute("data-pc-section", "lastfocusableelement"), s.prepend(y), s.append(f);
    }
  }
});
const Pl = ["aria-checked", "aria-label", "disabled"], _ = /* @__PURE__ */ G({
  __name: "Toggle",
  props: /* @__PURE__ */ Xe({
    label: {},
    disabled: { type: Boolean }
  }, {
    modelValue: { type: Boolean, required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const s = Le(e, "modelValue");
    return (l, u) => (a(), n("button", {
      type: "button",
      role: "switch",
      class: "switch",
      "aria-checked": s.value,
      "aria-label": e.label,
      disabled: e.disabled,
      onClick: u[0] || (u[0] = be((i) => s.value = !s.value, ["stop"]))
    }, [...u[1] || (u[1] = [
      t("span", null, null, -1)
    ])], 8, Pl));
  }
}), Tl = ["aria-label"], jl = { class: "node-icon" }, Dl = { class: "node-main" }, Il = { class: "node-title" }, zl = { class: "node-summary" }, Wl = {
  key: 0,
  class: "chips"
}, Hl = ["aria-label", "title"], Gl = {
  key: 1,
  class: "trace-line"
}, Kl = { class: "node-side" }, Ql = {
  key: 0,
  class: "chip model"
}, Ve = /* @__PURE__ */ G({
  __name: "StageNode",
  props: {
    stage: {},
    config: {},
    active: { type: Boolean },
    trace: {},
    readonly: { type: Boolean }
  },
  emits: ["select"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = q(() => Qe(l.config, l.stage)), m = q(() => l.config.stages[l.stage].model), h = q({ get: () => i.value, set: (y) => {
      l.config.stages[l.stage].enabled = y;
    } }), c = q(() => {
      const y = l.config, f = y.stages;
      switch (l.stage) {
        case "map":
          return y.fields.filter((o) => o.search_within === "sections").map((o) => ({ text: o.name || "New field", tone: "primary" }));
        case "prefetch":
          return [...f.prefetch.queries.map((o) => ({ text: o.name || "Untitled query", tone: "" })), ...y.fields.filter((o) => o.search_hints.trim()).map((o) => ({ text: o.name, tone: "hint" }))];
        case "scout":
          return f.scout.mode === "agent" ? f.scout.tools.map((o) => ({ text: at(o).toLowerCase(), tone: "" })) : [];
        case "deep":
          return y.fields.filter((o) => o.strategy === "deep").map((o) => ({ text: o.name || "New field", tone: "primary" }));
        case "extract":
          return Et(y).map((o) => ({ text: `${o.name} · ${o.fields.length}`, tone: "" }));
        default:
          return [];
      }
    }), k = q(() => c.value.slice(0, 3)), E = q(() => c.value.slice(3)), R = q(() => E.value.map((y) => y.text).join(", ")), $ = (y) => [`${(y.duration_ms / 1e3).toFixed(1)}s`, `${(y.input_tokens + y.output_tokens).toLocaleString()} tokens`, y.queries?.length ? `${y.queries.length} queries` : "", y.message ?? ""].filter(Boolean).join(" · ");
    return (y, f) => (a(), n("div", {
      class: J(["node kx-focus-halo", { active: e.active, off: !i.value, fixed: e.stage === "extract" }]),
      role: "button",
      tabindex: "0",
      "aria-label": p(xe)[e.stage],
      onClick: f[1] || (f[1] = (o) => u("select")),
      onKeydown: [
        f[2] || (f[2] = qe((o) => u("select"), ["enter"])),
        f[3] || (f[3] = qe(be((o) => u("select"), ["prevent"]), ["space"]))
      ]
    }, [
      t("span", jl, [
        b(p(B), {
          icon: p(it)[e.stage]
        }, null, 8, ["icon"])
      ]),
      t("span", Dl, [
        t("span", Il, d(p(xe)[e.stage]), 1),
        t("span", zl, d(i.value ? p(gl)(e.stage, e.config) : "Off"), 1),
        i.value && c.value.length ? (a(), n("span", Wl, [
          (a(!0), n(M, null, W(k.value, (o) => (a(), n("span", {
            key: o.text,
            class: J(["chip", { primary: o.tone === "primary", "muted-chip": o.tone === "hint" }])
          }, d(o.text), 3))), 128)),
          E.value.length ? (a(), n("span", {
            key: 0,
            class: "chip chip-overflow",
            "aria-label": `${E.value.length} more: ${R.value}`,
            title: R.value
          }, "+" + d(E.value.length) + " more", 9, Hl)) : g("", !0)
        ])) : g("", !0),
        e.trace ? (a(), n("span", Gl, [
          b(p(B), {
            icon: e.trace.status === "failed" ? "tabler:alert-circle" : "tabler:circle-check"
          }, null, 8, ["icon"]),
          U(d($(e.trace)), 1)
        ])) : g("", !0)
      ]),
      t("span", Kl, [
        i.value && m.value ? (a(), n("span", Ql, d(p(qt)(m.value)), 1)) : g("", !0),
        e.stage !== "extract" && !e.readonly ? (a(), Y(_, {
          key: 1,
          modelValue: h.value,
          "onUpdate:modelValue": f[0] || (f[0] = (o) => h.value = o),
          label: `Enable ${p(xe)[e.stage]}`
        }, null, 8, ["modelValue", "label"])) : g("", !0)
      ])
    ], 42, Tl));
  }
}), Jl = ["aria-labelledby"], Yl = ["aria-label", "aria-checked", "tabindex", "disabled", "onClick", "onKeydown"], ye = /* @__PURE__ */ G({
  __name: "Segmented",
  props: /* @__PURE__ */ Xe({
    options: {},
    labelledBy: {},
    disabled: { type: Boolean },
    name: {}
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const s = e, l = Le(e, "modelValue"), u = L([]);
    function i(m, h) {
      const c = s.options.length - 1, k = { ArrowRight: h + 1, ArrowDown: h + 1, ArrowLeft: h - 1, ArrowUp: h - 1, Home: 0, End: c }[m.key];
      if (k === void 0) return;
      m.preventDefault();
      const E = (k + s.options.length) % s.options.length;
      l.value = s.options[E].value, u.value[E]?.focus();
    }
    return (m, h) => (a(), n("div", {
      class: "segmented",
      role: "radiogroup",
      "aria-labelledby": e.labelledBy
    }, [
      (a(!0), n(M, null, W(e.options, (c, k) => (a(), n("button", {
        key: c.value,
        ref_for: !0,
        ref_key: "buttons",
        ref: u,
        type: "button",
        class: "kx-btn kx-btn-ghost kx-focus-halo",
        role: "radio",
        "aria-label": e.name ? `${e.name}: ${c.label}` : void 0,
        "aria-checked": l.value === c.value,
        tabindex: l.value === c.value ? 0 : -1,
        disabled: e.disabled,
        onClick: (E) => l.value = c.value,
        onKeydown: (E) => i(E, k)
      }, [
        c.icon ? (a(), Y(p(B), {
          key: 0,
          icon: c.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : g("", !0),
        t("span", null, d(c.label), 1)
      ], 40, Yl))), 128))
    ], 8, Jl));
  }
}), de = (e, s) => `${e}:${s.join("/")}`, Mt = [
  { value: "text", label: "Text", icon: "tabler:typography" },
  { value: "number", label: "Number", icon: "tabler:123" },
  { value: "boolean", label: "Yes / no", icon: "tabler:toggle-right" },
  { value: "date", label: "Date", icon: "tabler:calendar" },
  { value: "enum", label: "One of a set", icon: "tabler:list-details" },
  { value: "list", label: "List", icon: "tabler:brackets" },
  { value: "object", label: "Object", icon: "tabler:braces" }
], Xl = (e) => Mt.find((s) => s.value === e).icon;
function Je(e) {
  const s = [];
  function l(u, i, m, h) {
    s.push({ field: i, trail: m, shape: u, path: h, depth: m.length + 1, key: de(i, m) }), u.properties?.forEach((c, k) => l(c, i, [...m, k], `${h}.${c.name || "New property"}`)), u.item && l(u.item, i, [...m, "item"], `${h}[]`);
  }
  return e.forEach((u, i) => l(u, i, [], Q(u) || "New field")), s;
}
function st(e) {
  return 1 + Math.max(0, ...(e.properties ?? []).map(st), e.item ? st(e.item) : 0);
}
function Zl(e, s) {
  return Je(e).filter((l) => l.shape.type === "object" && ((l.shape.properties?.length ?? 0) < 100 || l.field === s.field && de(l.field, l.trail) === de(s.field, s.trail.slice(0, -1))) && l.depth + st(s.shape) <= Me && !(l.field === s.field && s.trail.every((u, i) => l.trail[i] === u)));
}
function _l(e, s, l) {
  const u = { ...Nt(), ...structuredClone(lt(s.shape)), name: s.shape.name };
  s.trail.length ? Je(e).find((h) => h.key === de(s.field, s.trail.slice(0, -1))).shape.properties.splice(s.trail.at(-1), 1) : e.splice(s.field, 1);
  let i;
  if (l) {
    const { name: m, type: h, description: c, enum_values: k, expected_format: E, required: R, properties: $, item: y, nullable: f, max_length: o } = u;
    i = { name: m, type: h, description: c, enum_values: k, expected_format: E, required: R, ...$ ? { properties: $ } : {}, ...y ? { item: y } : {}, ...f !== void 0 ? { nullable: f } : {}, ...o !== void 0 ? { max_length: o } : {} }, l.shape.properties.push(i), i = l.shape.properties.at(-1);
  } else {
    const { nullable: m, max_length: h, ...c } = u;
    i = { ...nt(), ...c, group: "" }, e.push(i), i = e.at(-1);
  }
  return Je(e).find((m) => m.shape === i);
}
function Vt(e, s = !1) {
  function l(i) {
    return i.type === "object" ? Object.fromEntries((i.properties ?? []).map((m) => [m.name || "unnamed", l(m)])) : i.type === "list" ? i.item ? [l(i.item)] : [] : s ? i.enum_values?.length ? i.enum_values[0] : { text: "Example value", number: 42, boolean: !0, date: "2026-01-15", enum: null }[i.type] : i.type === "enum" ? i.enum_values?.join(" | ") || "enum" : i.type;
  }
  const u = {};
  return e.forEach((i) => Ut(u, Q(i) || "unnamed", l(i))), u;
}
const ea = { class: "shape-editor" }, ta = { key: 0 }, la = ["aria-label", "aria-invalid", "aria-describedby"], aa = { class: "label-block" }, na = ["id"], sa = { key: 0 }, oa = ["id"], ia = {
  key: 2,
  class: "label-block"
}, ua = { class: "chips" }, da = ["aria-label", "onClick"], ra = {
  key: 0,
  class: "row"
}, ca = ["onKeydown"], va = {
  key: 1,
  class: "field-error",
  role: "alert"
}, ma = { key: 3 }, pa = ["placeholder"], ba = {
  key: 4,
  class: "toggle-row"
}, fa = { class: "toggle-row" }, ga = { key: 0 }, ha = { class: "muted" }, ya = ["aria-label", "disabled"], ka = /* @__PURE__ */ G({
  __name: "ShapeEditor",
  props: {
    shape: {},
    depth: { default: 1 },
    label: { default: "field" },
    named: { type: Boolean, default: !1 },
    readonly: { type: Boolean },
    siblingNames: { default: () => [] },
    validationError: {}
  },
  emits: ["add", "selectItem"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = q(() => l.shape), m = q(() => l.named ? l.depth === 1 ? "Field type" : "Property type" : "Item type"), h = q(() => Mt.filter((F) => l.depth < Me || !["object", "list"].includes(F.value))), c = q({ get: () => l.shape.type, set: (F) => {
      l.shape.type = F, delete l.shape.properties, delete l.shape.item, l.shape.enum_values = [], ["text", "date", "enum"].includes(F) || delete i.value.max_length, F === "object" && (l.shape.properties = []), F === "list" && (l.shape.item = hl());
    } }), k = q(() => l.named && l.depth > 1), E = q({ get: () => i.value.nullable === !0, set: (F) => {
      F ? i.value.nullable = !0 : delete i.value.nullable;
    } }), R = q({ get: () => i.value.max_length ?? "", set: (F) => {
      F === "" ? delete i.value.max_length : i.value.max_length = Number(F);
    } }), $ = ke(), y = ke(), f = L(""), o = L("");
    ve(() => l.shape, () => {
      f.value = "", o.value = "";
    });
    const r = q(() => l.validationError || (l.named ? yl(i.value.name, l.siblingNames) : "") || kl(l.shape, l.depth));
    function N() {
      const F = f.value.trim(), A = l.shape.enum_values ?? [];
      if (!F || F.length > 200) {
        o.value = "Enter 1 to 200 characters.";
        return;
      }
      if (A.includes(F)) {
        o.value = "This value already exists.";
        return;
      }
      if (A.length >= 100) {
        o.value = "Use at most 100 allowed values.";
        return;
      }
      l.shape.enum_values = [...A, F], f.value = "", o.value = "";
    }
    return (F, A) => (a(), n("div", ea, [
      e.named ? (a(), n("label", ta, [
        A[10] || (A[10] = U("Name", -1)),
        H(t("input", {
          "onUpdate:modelValue": A[0] || (A[0] = (P) => i.value.name = P),
          "aria-label": e.depth === 1 ? "Field name" : "Property name",
          "aria-invalid": !!r.value,
          "aria-describedby": r.value ? p(y) : void 0,
          maxlength: "80",
          spellcheck: "false",
          class: "mono-input"
        }, null, 8, la), [
          [
            ee,
            i.value.name,
            void 0,
            { trim: !0 }
          ]
        ])
      ])) : g("", !0),
      t("div", aa, [
        t("span", { id: p($) }, d(e.named ? "Data type" : "Item type"), 9, na),
        b(ye, {
          modelValue: c.value,
          "onUpdate:modelValue": A[1] || (A[1] = (P) => c.value = P),
          class: "type-picker",
          options: h.value,
          "labelled-by": p($),
          name: m.value,
          disabled: e.readonly
        }, null, 8, ["modelValue", "options", "labelled-by", "name", "disabled"]),
        e.depth === p(Me) ? (a(), n("small", sa, "Level four · choose a value type.")) : g("", !0)
      ]),
      r.value ? (a(), n("p", {
        key: 1,
        id: p(y),
        class: "field-error",
        role: "alert"
      }, d(r.value), 9, oa)) : g("", !0),
      p($l)(e.shape, e.named) ? (a(), n("div", ia, [
        t("span", null, d(e.shape.type === "enum" ? "Allowed values" : "Allowed items (optional)"), 1),
        t("div", ua, [
          (a(!0), n(M, null, W(e.shape.enum_values, (P, K) => (a(), n("span", {
            key: P,
            class: "chip primary"
          }, [
            U(d(P), 1),
            e.readonly ? g("", !0) : (a(), n("button", {
              key: 0,
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Remove allowed value ${P}`,
              onClick: (z) => e.shape.enum_values.splice(K, 1)
            }, [
              b(p(B), { icon: "tabler:x" })
            ], 8, da))
          ]))), 128))
        ]),
        e.readonly ? g("", !0) : (a(), n("div", ra, [
          H(t("input", {
            "onUpdate:modelValue": A[2] || (A[2] = (P) => f.value = P),
            "aria-label": "New allowed value",
            placeholder: "Add a value…",
            maxlength: "200",
            onKeydown: qe(be(N, ["prevent"]), ["enter"])
          }, null, 40, ca), [
            [ee, f.value]
          ]),
          t("button", {
            type: "button",
            class: "kx-btn kx-btn-ghost kx-focus-halo",
            onClick: N
          }, "Add")
        ])),
        o.value ? (a(), n("p", va, d(o.value), 1)) : g("", !0)
      ])) : g("", !0),
      t("label", null, [
        A[11] || (A[11] = U("Description", -1)),
        H(t("textarea", {
          "onUpdate:modelValue": A[3] || (A[3] = (P) => e.shape.description = P),
          rows: "3",
          maxlength: "4000",
          placeholder: "What this value means in the document"
        }, null, 512), [
          [ee, e.shape.description]
        ])
      ]),
      ["boolean", "enum"].includes(e.shape.type) ? g("", !0) : (a(), n("label", ma, [
        A[12] || (A[12] = U("Expected format", -1)),
        H(t("input", {
          "onUpdate:modelValue": A[4] || (A[4] = (P) => e.shape.expected_format = P),
          maxlength: "400",
          placeholder: p(xl)(e.shape)
        }, null, 8, pa), [
          [ee, e.shape.expected_format]
        ])
      ])),
      e.named ? (a(), n("div", ba, [
        A[13] || (A[13] = t("span", null, "Required", -1)),
        b(_, {
          modelValue: i.value.required,
          "onUpdate:modelValue": A[5] || (A[5] = (P) => i.value.required = P),
          label: "Required",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ])) : g("", !0),
      k.value ? (a(), n(M, { key: 5 }, [
        t("div", fa, [
          A[14] || (A[14] = t("span", null, [
            U("May be absent"),
            t("small", null, "A missing member has no value.")
          ], -1)),
          b(_, {
            modelValue: E.value,
            "onUpdate:modelValue": A[6] || (A[6] = (P) => E.value = P),
            label: "May be absent",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        ["text", "date", "enum"].includes(e.shape.type) ? (a(), n("label", ga, [
          A[15] || (A[15] = U("Maximum characters", -1)),
          H(t("input", {
            "onUpdate:modelValue": A[7] || (A[7] = (P) => R.value = P),
            type: "number",
            min: "1",
            step: "1",
            "aria-label": "Maximum characters"
          }, null, 512), [
            [ee, R.value]
          ]),
          A[16] || (A[16] = t("small", null, "Optional. Longer values fail extraction.", -1))
        ])) : g("", !0)
      ], 64)) : g("", !0),
      e.shape.type === "object" ? (a(), n(M, { key: 6 }, [
        t("p", ha, d(e.shape.properties?.length ?? 0) + " properties · Select a property in the tree to edit it.", 1),
        !e.readonly && e.depth < p(Me) ? (a(), n("button", {
          key: 0,
          type: "button",
          class: "kx-btn kx-btn-ghost kx-focus-halo",
          "aria-label": `Add property to ${e.label}`,
          disabled: (e.shape.properties?.length ?? 0) >= 100,
          onClick: A[8] || (A[8] = (P) => u("add"))
        }, [
          b(p(B), { icon: "tabler:plus" }),
          A[17] || (A[17] = U("Add property", -1))
        ], 8, ya)) : g("", !0)
      ], 64)) : g("", !0),
      e.shape.type === "list" && e.shape.item ? (a(), n("button", {
        key: 7,
        type: "button",
        class: "kx-btn kx-btn-ghost kx-focus-halo",
        onClick: A[9] || (A[9] = (P) => u("selectItem"))
      }, [
        b(p(B), { icon: "tabler:brackets" }),
        U("Edit item shape · " + d(e.shape.item.type), 1)
      ])) : g("", !0)
    ]));
  }
}), $a = ["disabled"], xa = { class: "grid" }, wa = { class: "context-stepper" }, Va = ["disabled"], Sa = ["disabled"], Ca = {
  key: 0,
  class: "field-note"
}, Ea = { class: "label-block" }, qa = {
  key: 1,
  class: "field-error"
}, Ua = { id: "docscout-groups" }, Na = ["value"], Aa = { class: "toggle-row" }, Fa = /* @__PURE__ */ G({
  __name: "FieldInspector",
  props: {
    field: {},
    otherNames: {},
    groups: {},
    deepEnabled: { type: Boolean },
    mapEnabled: { type: Boolean },
    readonly: { type: Boolean },
    shape: {},
    depth: {},
    siblingNames: {}
  },
  emits: ["remove", "add", "selectItem"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = q(() => !l.depth || l.depth === 1), m = q(() => At(l.field, l.otherNames));
    return (h, c) => (a(), n("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      b(ka, {
        shape: e.shape ?? e.field,
        depth: e.depth ?? 1,
        label: e.shape?.name || e.field.name || "field",
        named: i.value || !!e.shape?.name || !!e.siblingNames,
        "sibling-names": e.siblingNames,
        "validation-error": i.value ? m.value : void 0,
        readonly: e.readonly,
        onAdd: c[0] || (c[0] = (k) => u("add")),
        onSelectItem: c[1] || (c[1] = (k) => u("selectItem"))
      }, null, 8, ["shape", "depth", "label", "named", "sibling-names", "validation-error", "readonly"]),
      i.value ? (a(), n(M, { key: 0 }, [
        c[25] || (c[25] = t("h4", null, "Finding it", -1)),
        t("label", null, [
          c[12] || (c[12] = U("Search hints", -1)),
          H(t("textarea", {
            "onUpdate:modelValue": c[2] || (c[2] = (k) => e.field.search_hints = k),
            rows: "2",
            maxlength: "4000",
            placeholder: "One query per line"
          }, null, 512), [
            [ee, e.field.search_hints]
          ]),
          c[13] || (c[13] = t("small", null, "Each line is an extra search for this field in Prefetch and Deep analysis.", -1))
        ]),
        t("div", xa, [
          t("label", null, [
            c[15] || (c[15] = U("Strategy", -1)),
            H(t("select", {
              "onUpdate:modelValue": c[3] || (c[3] = (k) => e.field.strategy = k)
            }, [...c[14] || (c[14] = [
              t("option", { value: "standard" }, "Standard", -1),
              t("option", { value: "deep" }, "Deep analysis", -1)
            ])], 512), [
              [Ge, e.field.strategy]
            ])
          ]),
          t("label", null, [
            c[16] || (c[16] = U("Chunks to read", -1)),
            t("span", wa, [
              H(t("input", {
                "onUpdate:modelValue": c[4] || (c[4] = (k) => e.field.chunks = k),
                type: "number",
                min: "1",
                max: "1000",
                "aria-label": "Chunks to read"
              }, null, 512), [
                [
                  ee,
                  e.field.chunks,
                  void 0,
                  { number: !0 }
                ]
              ]),
              t("button", {
                type: "button",
                class: "kx-btn kx-btn-ghost kx-focus-halo",
                "aria-label": "Decrease chunks to read",
                disabled: e.field.chunks <= 1 || e.readonly,
                onClick: c[5] || (c[5] = (k) => e.field.chunks--)
              }, "−", 8, Va),
              t("button", {
                type: "button",
                class: "kx-btn kx-btn-ghost kx-focus-halo",
                "aria-label": "Increase chunks to read",
                disabled: e.field.chunks >= 1e3 || e.readonly,
                onClick: c[6] || (c[6] = (k) => e.field.chunks++)
              }, "+", 8, Sa)
            ]),
            c[17] || (c[17] = t("small", null, "Per search hint", -1))
          ])
        ]),
        e.field.strategy === "deep" && !e.deepEnabled ? (a(), n("p", Ca, [
          b(p(B), { icon: "tabler:info-circle" }),
          c[18] || (c[18] = U("Deep analysis is off in the flow, so this field runs as standard.", -1))
        ])) : g("", !0),
        t("div", Ea, [
          c[19] || (c[19] = t("span", { id: "within-label" }, "Search within", -1)),
          b(ye, {
            modelValue: e.field.search_within,
            "onUpdate:modelValue": c[7] || (c[7] = (k) => e.field.search_within = k),
            "labelled-by": "within-label",
            options: [{ value: "document", label: "Whole document" }, { value: "sections", label: "Map's sections" }]
          }, null, 8, ["modelValue"]),
          t("small", null, d(e.field.search_within === "sections" ? "Map picks the sections that should hold this value; search and reading stay inside them." : "Search covers the whole document."), 1)
        ]),
        e.field.search_within === "sections" && !e.mapEnabled ? (a(), n("p", qa, [
          b(p(B), { icon: "tabler:alert-circle" }),
          c[20] || (c[20] = U("Turn on Map the document to read sections.", -1))
        ])) : g("", !0),
        t("label", null, [
          c[21] || (c[21] = U("Group", -1)),
          H(t("input", {
            "onUpdate:modelValue": c[8] || (c[8] = (k) => e.field.group = k),
            list: "docscout-groups",
            placeholder: "parties.borrower",
            "aria-label": "Field group",
            maxlength: "320"
          }, null, 512), [
            [
              ee,
              e.field.group,
              void 0,
              { trim: !0 }
            ]
          ]),
          t("datalist", Ua, [
            (a(!0), n(M, null, W(e.groups, (k) => (a(), n("option", {
              key: k,
              value: k
            }, null, 8, Na))), 128))
          ]),
          c[22] || (c[22] = t("small", null, "Use dotted snake_case names. Values nest under this path.", -1))
        ]),
        c[26] || (c[26] = t("h4", null, "Checking it", -1)),
        t("label", null, [
          c[23] || (c[23] = U("Validation hints", -1)),
          H(t("textarea", {
            "onUpdate:modelValue": c[9] || (c[9] = (k) => e.field.validation_hints = k),
            rows: "2",
            maxlength: "4000",
            placeholder: "Rules the value must satisfy"
          }, null, 512), [
            [ee, e.field.validation_hints]
          ])
        ]),
        t("div", Aa, [
          c[24] || (c[24] = t("span", null, [
            U("Evidence required"),
            t("small", null, "The value must cite a quote from the document.")
          ], -1)),
          b(_, {
            modelValue: e.field.evidence_required,
            "onUpdate:modelValue": c[10] || (c[10] = (k) => e.field.evidence_required = k),
            label: "Evidence required",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ])
      ], 64)) : g("", !0),
      !e.readonly && (i.value || e.siblingNames) ? (a(), n("button", {
        key: 1,
        type: "button",
        class: "kx-btn kx-btn-danger kx-focus-halo",
        onClick: c[11] || (c[11] = (k) => u("remove"))
      }, d(i.value ? "Remove field" : "Remove property"), 1)) : g("", !0)
    ], 8, $a));
  }
}), Ma = { class: "field-groups" }, Ra = {
  key: 0,
  class: "rows"
}, La = ["aria-label"], Ba = { class: "field-group-head" }, Oa = ["aria-label", "aria-expanded", "aria-controls", "onClick"], Pa = { class: "group-title" }, Ta = ["id"], ja = { class: "group-title" }, Re = /* @__PURE__ */ G({
  __name: "FieldGroups",
  props: {
    node: {}
  },
  setup(e) {
    const s = L(/* @__PURE__ */ new Set()), l = ke();
    function u(m) {
      s.value.has(m) ? s.value.delete(m) : s.value.add(m);
    }
    const i = (m) => m.indices.length + m.children.reduce((h, c) => h + i(c), 0);
    return (m, h) => {
      const c = ot("FieldGroups", !0);
      return a(), n("div", Ma, [
        e.node.indices.length ? (a(), n("ul", Ra, [
          (a(!0), n(M, null, W(e.node.indices, (k) => (a(), n("li", { key: k }, [
            Ie(m.$slots, "default", { index: k })
          ]))), 128))
        ])) : g("", !0),
        (a(!0), n(M, null, W(e.node.children, (k, E) => (a(), n("section", {
          key: k.path,
          class: "field-group",
          "aria-label": `Group ${k.path}`
        }, [
          t("header", Ba, [
            t("button", {
              type: "button",
              class: "tree-toggle kx-iconbtn kx-focus-outline",
              "aria-label": `${s.value.has(k.path) ? "Expand" : "Collapse"} group ${k.path}`,
              "aria-expanded": !s.value.has(k.path),
              "aria-controls": `${p(l)}-${k.path}`,
              onClick: (R) => u(k.path)
            }, [
              b(p(B), {
                icon: s.value.has(k.path) ? "tabler:chevron-right" : "tabler:chevron-down"
              }, null, 8, ["icon"])
            ], 8, Oa),
            Ie(m.$slots, "header", {
              path: k.path,
              label: k.name,
              count: i(k),
              first: E === 0,
              last: E === e.node.children.length - 1
            }, () => [
              t("span", Pa, d(k.name), 1)
            ])
          ]),
          H(t("div", {
            id: `${p(l)}-${k.path}`,
            class: "group-content"
          }, [
            b(c, { node: k }, {
              default: fe((R) => [
                Ie(m.$slots, "default", gt({ ref_for: !0 }, R))
              ]),
              header: fe((R) => [
                Ie(m.$slots, "header", gt({ ref_for: !0 }, R), () => [
                  t("span", ja, d(R.label), 1)
                ])
              ]),
              _: 3
            }, 8, ["node"])
          ], 8, Ta), [
            [Ke, !s.value.has(k.path)]
          ])
        ], 8, La))), 128))
      ]);
    };
  }
}), Da = ["aria-label", "maxlength", "aria-invalid", "aria-describedby", "onKeydown"], Ia = ["aria-label", "title"], za = ["aria-label", "title"], Wa = ["id"], Rt = /* @__PURE__ */ G({
  __name: "GroupPathEditor",
  props: {
    initialValue: { default: "" },
    inputLabel: {},
    saveLabel: {},
    cancelLabel: {},
    maxLength: { default: 320 }
  },
  emits: ["save", "cancel"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = L(l.initialValue), m = L(""), h = L(), c = ke();
    Ue(() => {
      h.value.focus(), h.value.select();
    });
    function k() {
      const E = i.value.trim();
      if (!E || !wl.test(E)) {
        m.value = "Use a dotted path of snake_case group names.";
        return;
      }
      if (E.length > l.maxLength) {
        m.value = "The group and its nested paths must fit within 320 characters.";
        return;
      }
      u("save", E);
    }
    return (E, R) => (a(), n("form", {
      class: "group-path-editor",
      onSubmit: be(k, ["prevent"])
    }, [
      H(t("input", {
        ref_key: "input",
        ref: h,
        "onUpdate:modelValue": R[0] || (R[0] = ($) => i.value = $),
        "aria-label": e.inputLabel,
        maxlength: e.maxLength,
        "aria-invalid": !!m.value,
        "aria-describedby": m.value ? p(c) : void 0,
        "aria-required": "true",
        autocomplete: "off",
        spellcheck: "false",
        placeholder: "parties.borrower",
        onKeydown: [
          qe(be(k, ["prevent"]), ["enter"]),
          R[1] || (R[1] = qe(be(($) => u("cancel"), ["stop", "prevent"]), ["esc"]))
        ]
      }, null, 40, Da), [
        [ee, i.value]
      ]),
      t("button", {
        type: "submit",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": e.saveLabel,
        title: e.saveLabel
      }, [
        b(p(B), { icon: "tabler:check" })
      ], 8, Ia),
      t("button", {
        type: "button",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": e.cancelLabel,
        title: e.cancelLabel,
        onClick: R[2] || (R[2] = ($) => u("cancel"))
      }, [
        b(p(B), { icon: "tabler:x" })
      ], 8, za),
      m.value ? (a(), n("p", {
        key: 0,
        id: p(c),
        class: "field-error",
        role: "alert"
      }, d(m.value), 9, Wa)) : g("", !0)
    ], 32));
  }
}), Ha = ["title"], Ga = ["aria-label", "data-group-rename", "title"], Ka = ["aria-label"], Qa = {
  key: 2,
  class: "group-actions"
}, Ja = ["aria-label", "disabled"], Ya = ["aria-label", "aria-expanded", "aria-controls"], Xa = /* @__PURE__ */ G({
  __name: "GroupHeader",
  props: {
    path: {},
    name: {},
    count: {},
    first: { type: Boolean },
    last: { type: Boolean },
    maxLength: {},
    canAdd: { type: Boolean },
    readonly: { type: Boolean }
  },
  emits: ["rename", "add", "reorder", "remove"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = L(!1), m = L(!1), h = L(), c = L(), k = L(), E = ke(), R = q(() => [
      { label: "Move up", disabled: l.first, command: () => u("reorder", -1) },
      { label: "Move down", disabled: l.last, command: () => u("reorder", 1) },
      { separator: !0 },
      { label: "Delete group and its fields", command: () => u("remove") }
    ]);
    function $() {
      i.value = !0;
    }
    async function y() {
      i.value = !1, await Ee(), c.value.focus();
    }
    async function f(o) {
      const r = h.value.closest(".field-tree");
      i.value = !1, u("rename", o), await Ee(), r.querySelector(`[data-group-rename="${o}"]`).focus();
    }
    return (o, r) => (a(), n("div", {
      ref_key: "heading",
      ref: h,
      class: "group-heading"
    }, [
      i.value ? (a(), Y(Rt, {
        key: 0,
        "initial-value": e.path,
        "input-label": `Group path for ${e.path}`,
        "save-label": "Save group name",
        "cancel-label": "Cancel group rename",
        "max-length": e.maxLength,
        onSave: f,
        onCancel: y
      }, null, 8, ["initial-value", "input-label", "max-length"])) : (a(), n(M, { key: 1 }, [
        e.readonly ? (a(), n("span", {
          key: 0,
          class: "group-title",
          title: e.path
        }, d(e.name), 9, Ha)) : (a(), n("button", {
          key: 1,
          ref_key: "renameButton",
          ref: c,
          type: "button",
          class: "group-title group-name-button kx-btn kx-btn-ghost kx-focus-halo",
          "aria-label": `Rename group ${e.path}`,
          "data-group-rename": e.path,
          title: e.path,
          onClick: $
        }, [
          t("span", null, d(e.name), 1),
          b(p(B), {
            icon: "tabler:pencil",
            "aria-hidden": "true"
          })
        ], 8, Ga)),
        t("span", {
          class: "count group-count",
          "aria-label": `${e.count} fields`
        }, d(e.count), 9, Ka),
        e.readonly ? g("", !0) : (a(), n("div", Qa, [
          t("button", {
            type: "button",
            class: "kx-iconbtn kx-focus-outline",
            "aria-label": `Add field to ${e.path}`,
            disabled: !e.canAdd,
            title: "Add field",
            onClick: r[0] || (r[0] = (N) => u("add"))
          }, [
            b(p(B), { icon: "tabler:plus" })
          ], 8, Ja),
          t("button", {
            type: "button",
            class: "kx-iconbtn kx-focus-outline",
            "aria-label": `Actions for group ${e.path}`,
            "aria-haspopup": "menu",
            "aria-expanded": m.value,
            "aria-controls": p(E),
            onClick: r[1] || (r[1] = (N) => k.value.toggle(N))
          }, [
            b(p(B), { icon: "tabler:dots" })
          ], 8, Ya),
          b(p(Ct), {
            id: p(E),
            ref_key: "menu",
            ref: k,
            model: R.value,
            popup: "",
            "append-to": "self",
            onShow: r[2] || (r[2] = (N) => m.value = !0),
            onHide: r[3] || (r[3] = (N) => m.value = !1)
          }, null, 8, ["id", "model"])
        ]))
      ], 64))
    ], 512));
  }
}), Za = ["aria-label", "aria-expanded"], _a = {
  key: 1,
  class: "tree-indent"
}, en = ["aria-label", "aria-current"], tn = { class: "row-copy" }, ln = { class: "row-name" }, an = ["title"], nn = { class: "field-badges" }, sn = { class: "chip field-type" }, on = { class: "field-flags" }, un = {
  key: 0,
  class: "chip field-flag",
  role: "img",
  "aria-label": "Required",
  title: "Required"
}, dn = {
  key: 1,
  class: "chip field-flag primary",
  role: "img",
  "aria-label": "Deep analysis",
  title: "Deep analysis"
}, rn = {
  key: 2,
  class: "chip field-flag",
  role: "img",
  "aria-label": "Reads sections",
  title: "Reads sections"
}, cn = {
  key: 3,
  class: "chip field-flag",
  role: "img",
  "aria-label": "Evidence required",
  title: "Evidence required"
}, vn = {
  key: 2,
  class: "row-actions"
}, mn = ["aria-label", "disabled"], pn = ["aria-label", "disabled"], bn = ["aria-label", "aria-expanded", "aria-controls"], fn = {
  key: 0,
  class: "tree-children"
}, gn = { key: 0 }, hn = { key: 1 }, yn = ["aria-label", "disabled"], kn = /* @__PURE__ */ G({
  __name: "ShapeTree",
  props: {
    shape: {},
    field: {},
    trail: {},
    path: {},
    selected: {},
    readonly: { type: Boolean },
    first: { type: Boolean },
    last: { type: Boolean },
    error: {}
  },
  emits: ["select", "add", "reorder"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = ke(), m = L(), h = L(!1), c = q(() => [
      { label: "Move up", disabled: l.first, command: () => u("reorder", l.field, l.trail, -1) },
      { label: "Move down", disabled: l.last, command: () => u("reorder", l.field, l.trail, 1) }
    ]), k = L(!0);
    ve(() => l.selected, (o) => {
      const r = de(l.field, l.trail);
      o !== r && o.startsWith(r + (l.trail.length ? "/" : "")) && (k.value = !0);
    });
    const E = q(() => l.trail.at(-1) !== "item"), R = q(() => E.value ? l.shape.name || "New field" : "Each item"), $ = q(() => l.trail.length ? void 0 : l.shape), y = q(() => l.shape.type === "object" || l.shape.type === "list");
    function f(o) {
      o.key === "ArrowRight" && y.value && (k.value = !0, o.preventDefault(), o.stopPropagation()), o.key === "ArrowLeft" && y.value && (k.value = !1, o.preventDefault(), o.stopPropagation());
    }
    return (o, r) => {
      const N = ot("ShapeTree", !0);
      return a(), n("div", {
        class: "shape-tree-node",
        onKeydown: f
      }, [
        t("div", {
          class: J(["row-item", { active: e.selected === p(de)(e.field, e.trail) }])
        }, [
          y.value ? (a(), n("button", {
            key: 0,
            class: "tree-toggle kx-iconbtn kx-focus-outline",
            type: "button",
            "aria-label": `${k.value ? "Collapse" : "Expand"} ${e.path}`,
            "aria-expanded": k.value,
            onClick: r[0] || (r[0] = (F) => k.value = !k.value)
          }, [
            b(p(B), {
              icon: k.value ? "tabler:chevron-down" : "tabler:chevron-right"
            }, null, 8, ["icon"])
          ], 8, Za)) : (a(), n("span", _a)),
          t("button", {
            type: "button",
            class: "row-main kx-focus-halo",
            "aria-label": `Edit ${e.path}`,
            "aria-current": e.selected === p(de)(e.field, e.trail) ? "true" : void 0,
            onClick: r[1] || (r[1] = (F) => u("select", e.field, e.trail))
          }, [
            t("span", tn, [
              t("span", ln, [
                b(p(B), {
                  icon: p(Xl)(e.shape.type),
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                t("span", {
                  class: "row-label",
                  title: R.value
                }, d(R.value), 9, an),
                e.error ? (a(), Y(p(B), {
                  key: 0,
                  icon: "tabler:alert-circle",
                  class: "row-warn",
                  "aria-label": e.error,
                  title: e.error
                }, null, 8, ["aria-label", "title"])) : g("", !0)
              ])
            ]),
            t("span", nn, [
              t("span", sn, d(e.shape.type), 1),
              t("span", on, [
                E.value && e.shape.required ? (a(), n("span", un, [
                  b(p(B), {
                    icon: "tabler:asterisk",
                    "aria-hidden": "true"
                  })
                ])) : g("", !0),
                $.value?.strategy === "deep" ? (a(), n("span", dn, [
                  b(p(B), {
                    icon: "tabler:microscope",
                    "aria-hidden": "true"
                  })
                ])) : g("", !0),
                $.value?.search_within === "sections" ? (a(), n("span", rn, [
                  b(p(B), {
                    icon: "tabler:layout-list",
                    "aria-hidden": "true"
                  })
                ])) : g("", !0),
                $.value?.evidence_required ? (a(), n("span", cn, [
                  b(p(B), {
                    icon: "tabler:file-search",
                    "aria-hidden": "true"
                  })
                ])) : g("", !0)
              ])
            ])
          ], 8, en),
          !e.readonly && E.value ? (a(), n("span", vn, [
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Move ${e.path} up`,
              disabled: e.first,
              onClick: r[2] || (r[2] = (F) => u("reorder", e.field, e.trail, -1))
            }, [
              b(p(B), { icon: "tabler:chevron-up" })
            ], 8, mn),
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Move ${e.path} down`,
              disabled: e.last,
              onClick: r[3] || (r[3] = (F) => u("reorder", e.field, e.trail, 1))
            }, [
              b(p(B), { icon: "tabler:chevron-down" })
            ], 8, pn)
          ])) : g("", !0),
          !e.readonly && E.value ? (a(), n("div", {
            key: 3,
            class: "row-overflow",
            onKeydown: r[7] || (r[7] = be(() => {
            }, ["stop"]))
          }, [
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Actions for ${e.path}`,
              "aria-haspopup": "menu",
              "aria-expanded": h.value,
              "aria-controls": p(i),
              onClick: r[4] || (r[4] = (F) => m.value.toggle(F))
            }, [
              b(p(B), { icon: "tabler:dots" })
            ], 8, bn),
            b(p(Ct), {
              id: p(i),
              ref_key: "menu",
              ref: m,
              model: c.value,
              popup: "",
              "append-to": "self",
              onShow: r[5] || (r[5] = (F) => h.value = !0),
              onHide: r[6] || (r[6] = (F) => h.value = !1)
            }, null, 8, ["id", "model"])
          ], 32)) : g("", !0)
        ], 2),
        y.value && k.value ? (a(), n("ul", fn, [
          (a(!0), n(M, null, W(e.shape.properties, (F, A) => (a(), n("li", { key: A }, [
            b(N, {
              shape: F,
              field: e.field,
              trail: [...e.trail, A],
              path: `${e.path}.${F.name || "New property"}`,
              selected: e.selected,
              readonly: e.readonly,
              first: A === 0,
              last: A === e.shape.properties.length - 1,
              onSelect: r[8] || (r[8] = (P, K) => u("select", P, K)),
              onAdd: r[9] || (r[9] = (P, K) => u("add", P, K)),
              onReorder: r[10] || (r[10] = (P, K, z) => u("reorder", P, K, z))
            }, null, 8, ["shape", "field", "trail", "path", "selected", "readonly", "first", "last"])
          ]))), 128)),
          e.shape.item ? (a(), n("li", gn, [
            b(N, {
              shape: e.shape.item,
              field: e.field,
              trail: [...e.trail, "item"],
              path: `${e.path}[]`,
              selected: e.selected,
              readonly: e.readonly,
              onSelect: r[11] || (r[11] = (F, A) => u("select", F, A)),
              onAdd: r[12] || (r[12] = (F, A) => u("add", F, A)),
              onReorder: r[13] || (r[13] = (F, A, P) => u("reorder", F, A, P))
            }, null, 8, ["shape", "field", "trail", "path", "selected", "readonly"])
          ])) : g("", !0),
          !e.readonly && e.shape.type === "object" && e.trail.length + 1 < p(Me) ? (a(), n("li", hn, [
            t("button", {
              type: "button",
              class: "kx-btn kx-btn-ghost kx-focus-halo sm",
              "aria-label": `Add property to ${e.path}`,
              disabled: (e.shape.properties?.length ?? 0) >= 100,
              onClick: r[14] || (r[14] = (F) => u("add", e.field, e.trail))
            }, [
              b(p(B), { icon: "tabler:plus" }),
              r[15] || (r[15] = U("Add property", -1))
            ], 8, yn)
          ])) : g("", !0)
        ])) : g("", !0)
      ], 32);
    };
  }
}), $n = { class: "label-block" }, xn = {
  key: 0,
  class: "muted"
}, wn = ["config"], Vn = {
  key: 2,
  class: "field-error",
  role: "alert"
}, Sn = {
  key: 3,
  role: "status",
  class: "muted picker-pending picker-pending--list"
}, Cn = /* @__PURE__ */ G({
  __name: "AgentPicker",
  props: {
    value: {},
    readonly: { type: Boolean }
  },
  emits: ["select"],
  setup(e, { emit: s }) {
    const l = s, u = L(!!customElements.get("wc-agent-picker")), i = L("");
    Ue(async () => {
      if (!u.value)
        try {
          await Ze("wc-agent-picker", { timeoutMs: 8e3 }), u.value = !0;
        } catch (h) {
          i.value = h instanceof Error ? h.message : String(h);
        }
    });
    function m(h) {
      if (h.composedPath()[0] !== h.currentTarget) return;
      const c = h.detail;
      l("select", c.agent_id);
    }
    return (h, c) => (a(), n("div", $n, [
      c[0] || (c[0] = t("span", null, "Scout agent", -1)),
      e.readonly ? (a(), n("p", xn, d(e.value || "Built-in scout"), 1)) : u.value ? (a(), n("wc-agent-picker", {
        key: 1,
        config: JSON.stringify({ agent_id: e.value || "" }),
        "aria-label": "Scout agent",
        placeholder: "Choose your agent…",
        onChange: m
      }, null, 40, wn)) : i.value ? (a(), n("p", Vn, "Could not load agent picker: " + d(i.value), 1)) : (a(), n("span", Sn, "Loading agents…")),
      c[1] || (c[1] = t("small", null, "Leave empty to use the built-in scout.", -1))
    ]));
  }
}), En = ["value", "capability", "aria-labelledby"], qn = {
  key: 1,
  class: "dz-error",
  role: "alert"
}, Un = {
  key: 2,
  class: "dz-muted picker-pending",
  role: "status"
}, pe = /* @__PURE__ */ G({
  __name: "ModelPicker",
  props: {
    value: {},
    capability: {},
    labelledBy: {}
  },
  emits: ["select"],
  setup(e, { emit: s }) {
    const l = s, u = L(!!customElements.get("wc-model-picker")), i = L("");
    Ue(async () => {
      if (!u.value)
        try {
          await Ze("wc-model-picker", { timeoutMs: 8e3 }), u.value = !0;
        } catch (h) {
          i.value = h instanceof Error ? h.message : String(h);
        }
    });
    function m(h) {
      const c = h.detail;
      typeof c == "string" && l("select", c);
    }
    return (h, c) => u.value ? (a(), n("wc-model-picker", {
      key: 0,
      value: e.value,
      capability: e.capability,
      "aria-labelledby": e.labelledBy,
      onSelect: m
    }, null, 40, En)) : i.value ? (a(), n("p", qn, "Could not load model picker: " + d(i.value), 1)) : (a(), n("span", Un, "Loading models…"));
  }
}), Nn = { class: "slider" }, An = { class: "slider-head" }, Fn = { class: "slider-value" }, Mn = ["aria-label", "aria-valuetext", "disabled"], Rn = {
  key: 0,
  class: "slider-hints"
}, Ln = { key: 1 }, Se = 1e3, ae = /* @__PURE__ */ G({
  __name: "Slider",
  props: /* @__PURE__ */ Xe({
    label: {},
    min: {},
    max: {},
    step: { default: 1 },
    log: { type: Boolean },
    percent: { type: Boolean },
    unit: {},
    hints: {},
    note: {},
    disabled: { type: Boolean }
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const s = e, l = Le(e, "modelValue"), u = q(() => s.percent ? `${Math.round(l.value * 100)}%` : `${l.value.toLocaleString()}${s.unit ? ` ${s.unit}` : ""}`), i = (c) => s.log ? Math.log(c / s.min) / Math.log(s.max / s.min) * Se : (c - s.min) / (s.max - s.min) * Se;
    function m(c) {
      const k = s.log ? s.min * Math.pow(s.max / s.min, c / Se) : s.min + (s.max - s.min) * c / Se, E = Math.round(k / s.step) * s.step;
      return Math.min(s.max, Math.max(s.min, Number(E.toFixed(4))));
    }
    const h = q({ get: () => Math.round(i(l.value)), set: (c) => {
      l.value = m(c);
    } });
    return (c, k) => (a(), n("div", Nn, [
      t("div", An, [
        t("span", null, d(e.label), 1),
        t("output", Fn, d(u.value), 1)
      ]),
      H(t("input", {
        "onUpdate:modelValue": k[0] || (k[0] = (E) => h.value = E),
        type: "range",
        min: "0",
        max: Se,
        step: "1",
        "aria-label": e.label,
        "aria-valuetext": u.value,
        disabled: e.disabled,
        style: Be({ "--fill": `${h.value / Se * 100}%` })
      }, null, 12, Mn), [
        [
          ee,
          h.value,
          void 0,
          { number: !0 }
        ]
      ]),
      e.hints ? (a(), n("div", Rn, [
        t("span", null, d(e.hints[0]), 1),
        t("span", null, d(e.hints[1]), 1)
      ])) : g("", !0),
      e.note ? (a(), n("small", Ln, d(e.note), 1)) : g("", !0)
    ]));
  }
}), Bn = {
  class: "diagram flow-diagram",
  "aria-hidden": "true"
}, On = { class: "fd-track" }, Pn = { class: "fd-node" }, Tn = { class: "fd-dots" }, jn = { class: "fd-more" }, Dn = { class: "fd-node goal" }, In = /* @__PURE__ */ G({
  __name: "ScoutDiagram",
  props: {
    rounds: {},
    confidence: {},
    extra: {}
  },
  setup(e) {
    const s = e;
    return (l, u) => (a(), n("figure", Bn, [
      t("div", On, [
        u[2] || (u[2] = t("span", { class: "fd-node solid" }, "Pass", -1)),
        (a(!0), n(M, null, W(Math.min(s.rounds, 8), (i) => (a(), n(M, { key: i }, [
          u[0] || (u[0] = t("span", { class: "fd-link" }, null, -1)),
          t("span", Pn, [
            t("span", null, "R" + d(i), 1),
            t("span", Tn, [
              (a(!0), n(M, null, W(Math.min(s.extra, 6), (m) => (a(), n("i", { key: m }))), 128))
            ])
          ])
        ], 64))), 128)),
        s.rounds > 8 ? (a(), n(M, { key: 0 }, [
          u[1] || (u[1] = t("span", { class: "fd-link" }, null, -1)),
          t("span", jn, "+" + d(s.rounds - 8), 1)
        ], 64)) : g("", !0),
        u[3] || (u[3] = t("span", { class: "fd-link" }, null, -1)),
        t("span", Dn, "≥ " + d(Math.round(s.confidence * 100)) + "%", 1)
      ]),
      t("figcaption", null, d(s.rounds ? `One pass, then up to ${s.rounds} rounds with up to ${s.extra} new queries each, stopping as soon as confidence reaches ${Math.round(s.confidence * 100)}%.` : "One pass only; no follow-up rounds."), 1)
    ]));
  }
}), zn = {
  class: "diagram flow-diagram",
  "aria-hidden": "true"
}, Wn = { class: "fd-grid" }, Hn = { class: "fd-node solid" }, Gn = { class: "fd-node" }, Kn = { class: "fd-node" }, Qn = { class: "fd-node goal" }, Jn = /* @__PURE__ */ G({
  __name: "DeepDiagram",
  props: {
    fields: {},
    parallel: {},
    queries: {},
    perQuery: {},
    cap: {}
  },
  setup(e) {
    const s = e, l = q(() => Math.min(s.queries * s.perQuery, s.cap));
    return (u, i) => (a(), n("figure", zn, [
      t("div", Wn, [
        t("span", Hn, [
          t("b", null, d(e.fields), 1),
          U(" field" + d(e.fields === 1 ? "" : "s"), 1),
          t("small", null, d(e.parallel) + " at a time", 1)
        ]),
        t("span", Gn, [
          t("b", null, d(e.queries), 1),
          i[0] || (i[0] = U(" queries", -1)),
          i[1] || (i[1] = t("small", null, "per field", -1))
        ]),
        t("span", Kn, [
          t("b", null, d(e.perQuery), 1),
          i[2] || (i[2] = U(" chunks", -1)),
          i[3] || (i[3] = t("small", null, "per query", -1))
        ]),
        t("span", Qn, [
          t("b", null, d(l.value), 1),
          i[4] || (i[4] = U(" chunks", -1)),
          t("small", null, d(e.queries * e.perQuery > e.cap ? `capped at ${e.cap}` : "read per field"), 1)
        ])
      ]),
      t("figcaption", null, "Each deep field gets its own queries; up to " + d(l.value) + " chunks are read for it before analysis.", 1)
    ]));
  }
}), Yn = ["disabled"], Xn = { class: "muted" }, Zn = { class: "toggle-row" }, _n = { class: "label-block" }, es = { class: "toggle-row" }, ts = {
  id: "model-map",
  class: "model-role"
}, ls = {
  key: 0,
  class: "chips"
}, as = {
  key: 1,
  class: "muted"
}, ns = { class: "toggle-row" }, ss = { class: "grid" }, os = ["onUpdate:modelValue"], is = ["onUpdate:modelValue"], us = ["onUpdate:modelValue"], ds = ["onClick"], rs = {
  key: 0,
  class: "muted"
}, cs = { class: "toggle-row" }, vs = { class: "label-block" }, ms = {
  id: "model-scout",
  class: "model-role"
}, ps = {
  key: 3,
  class: "muted"
}, bs = {
  key: 4,
  class: "toggle-row"
}, fs = { class: "toggle-row" }, gs = { class: "toggle-row" }, hs = { class: "label-block" }, ys = {
  id: "model-deep",
  class: "model-role"
}, ks = {
  id: "model-deep-query",
  class: "model-role"
}, $s = { class: "label-block" }, xs = {
  id: "model-extract",
  class: "model-role"
}, ws = { class: "output-list" }, Vs = { class: "chip" }, Ss = {
  key: 1,
  class: "muted"
}, Cs = { class: "toggle-row" }, Es = { class: "toggle-row" }, qs = { class: "toggle-row" }, Us = { class: "toggle-row" }, Ns = {
  id: "model-verify",
  class: "model-role"
}, As = /* @__PURE__ */ G({
  __name: "StepInspector",
  props: {
    stage: {},
    config: {},
    readonly: { type: Boolean }
  },
  setup(e) {
    const s = e, l = q(() => s.config.stages), u = (f) => El(s.stage, f), i = Vl(), m = q(() => s.config.fields.filter((f) => f.strategy === "deep").length), h = q(() => s.config.fields.filter((f) => f.search_within === "sections").map((f) => f.name || "New field")), c = q(() => Et(s.config)), k = q({ get: () => l.value.extract.reads ?? "text", set: (f) => {
      l.value.extract.reads = f, f === "pages" && l.value.extract.max_pages === void 0 && (l.value.extract.max_pages = 8);
    } }), E = q({ get: () => l.value.extract.max_pages ?? 8, set: (f) => {
      l.value.extract.max_pages = f;
    } });
    function R(f) {
      l.value.verify.check_support = f, f || (l.value.verify.check_completeness = !1);
    }
    function $(f) {
      f ? l.value.scout.agent_id = f : delete l.value.scout.agent_id;
    }
    function y(f, o) {
      const r = l.value.scout.tools.filter((N) => N !== f);
      l.value.scout.tools = o ? [...r, f] : r;
    }
    return (f, o) => (a(), n("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      t("p", Xn, d(p(Sl)[e.stage]), 1),
      e.stage === "map" ? (a(), n(M, { key: 0 }, [
        t("div", Zn, [
          o[35] || (o[35] = t("span", null, "Stage enabled", -1)),
          b(_, {
            modelValue: l.value.map.enabled,
            "onUpdate:modelValue": o[0] || (o[0] = (r) => l.value.map.enabled = r),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", _n, [
          o[36] || (o[36] = t("span", { id: "outline-label" }, "Outline", -1)),
          b(ye, {
            modelValue: l.value.map.outline,
            "onUpdate:modelValue": o[1] || (o[1] = (r) => l.value.map.outline = r),
            "labelled-by": "outline-label",
            options: [{ value: "find_or_build", label: "Use contents first" }, { value: "build", label: "Always build" }]
          }, null, 8, ["modelValue"]),
          o[37] || (o[37] = t("small", null, "The document's own headings are used when it has them; otherwise the model builds an outline.", -1))
        ]),
        t("div", es, [
          o[38] || (o[38] = t("span", null, [
            U("Section summaries"),
            t("small", null, "A short summary per section helps pick the right sections in long documents.")
          ], -1)),
          b(_, {
            modelValue: l.value.map.section_summaries,
            "onUpdate:modelValue": o[2] || (o[2] = (r) => l.value.map.section_summaries = r),
            label: "Section summaries",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        o[40] || (o[40] = t("h4", null, "Models", -1)),
        t("div", ts, [
          o[39] || (o[39] = t("span", null, "Outliner", -1)),
          b(pe, {
            value: l.value.map.model,
            capability: "generate",
            "labelled-by": "model-map",
            onSelect: o[3] || (o[3] = (r) => l.value.map.model = r)
          }, null, 8, ["value"])
        ]),
        o[41] || (o[41] = t("h4", null, "Fields that read sections", -1)),
        h.value.length ? (a(), n("p", ls, [
          (a(!0), n(M, null, W(h.value, (r) => (a(), n("span", {
            key: r,
            class: "chip primary"
          }, d(r), 1))), 128))
        ])) : (a(), n("p", as, 'None. Set "Search within" on a field to read only the sections Map picks for it.'))
      ], 64)) : g("", !0),
      e.stage === "prefetch" ? (a(), n(M, { key: 1 }, [
        t("div", ns, [
          o[42] || (o[42] = t("span", null, "Stage enabled", -1)),
          b(_, {
            modelValue: l.value.prefetch.enabled,
            "onUpdate:modelValue": o[4] || (o[4] = (r) => l.value.prefetch.enabled = r),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        o[46] || (o[46] = t("h4", null, "Queries", -1)),
        (a(!0), n(M, null, W(l.value.prefetch.queries, (r, N) => (a(), n("div", {
          key: N,
          class: "query-row"
        }, [
          t("div", ss, [
            t("label", null, [
              o[43] || (o[43] = U("Name", -1)),
              H(t("input", {
                "onUpdate:modelValue": (F) => r.name = F,
                placeholder: "Parties"
              }, null, 8, os), [
                [ee, r.name]
              ])
            ]),
            t("label", null, [
              o[44] || (o[44] = U("Chunks", -1)),
              H(t("input", {
                "onUpdate:modelValue": (F) => r.chunks = F,
                type: "number",
                min: "1",
                max: "1000"
              }, null, 8, is), [
                [
                  ee,
                  r.chunks,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ]),
          t("label", null, [
            o[45] || (o[45] = U("Query", -1)),
            H(t("textarea", {
              "onUpdate:modelValue": (F) => r.query = F,
              rows: "2",
              placeholder: "Who signed the agreement and on whose behalf"
            }, null, 8, us), [
              [ee, r.query]
            ])
          ]),
          e.readonly ? g("", !0) : (a(), n("button", {
            key: 0,
            type: "button",
            class: "kx-btn kx-btn-ghost kx-focus-halo sm",
            onClick: (F) => l.value.prefetch.queries.splice(N, 1)
          }, "Remove query", 8, ds))
        ]))), 128)),
        l.value.prefetch.queries.length ? g("", !0) : (a(), n("p", rs, "No fixed queries. Field search hints still run.")),
        e.readonly ? g("", !0) : (a(), n("button", {
          key: 1,
          type: "button",
          class: "kx-btn kx-btn-ghost kx-focus-halo",
          onClick: o[5] || (o[5] = (r) => l.value.prefetch.queries.push(p(Cl)()))
        }, "Add query"))
      ], 64)) : g("", !0),
      e.stage === "scout" ? (a(), n(M, { key: 2 }, [
        t("div", cs, [
          o[47] || (o[47] = t("span", null, "Stage enabled", -1)),
          b(_, {
            modelValue: l.value.scout.enabled,
            "onUpdate:modelValue": o[6] || (o[6] = (r) => l.value.scout.enabled = r),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", vs, [
          o[48] || (o[48] = t("span", { id: "mode-label" }, "Mode", -1)),
          b(ye, {
            modelValue: l.value.scout.mode,
            "onUpdate:modelValue": o[7] || (o[7] = (r) => l.value.scout.mode = r),
            "labelled-by": "mode-label",
            options: [{ value: "loop", label: "Structured loop" }, { value: "agent", label: "Agent" }]
          }, null, 8, ["modelValue"]),
          t("small", null, d(l.value.scout.mode === "loop" ? "Each round the model rates the evidence, drops noise and proposes queries; the engine runs them." : "The model reads the document itself with the tools below, following references until confident."), 1)
        ]),
        l.value.scout.mode === "agent" ? (a(), Y(Cn, {
          key: 0,
          value: l.value.scout.agent_id,
          readonly: e.readonly,
          onSelect: $
        }, null, 8, ["value", "readonly"])) : g("", !0),
        l.value.scout.mode === "loop" ? (a(), Y(In, {
          key: 1,
          rounds: l.value.scout.max_rounds,
          confidence: l.value.scout.target_confidence,
          extra: l.value.scout.max_extra_queries
        }, null, 8, ["rounds", "confidence", "extra"])) : g("", !0),
        o[53] || (o[53] = t("h4", null, "Models", -1)),
        t("div", ms, [
          o[49] || (o[49] = t("span", null, "Scout", -1)),
          b(pe, {
            value: l.value.scout.model,
            capability: "generate",
            "labelled-by": "model-scout",
            onSelect: o[8] || (o[8] = (r) => l.value.scout.model = r)
          }, null, 8, ["value"])
        ]),
        o[54] || (o[54] = t("h4", null, "Loop", -1)),
        b(ae, {
          modelValue: l.value.scout.max_rounds,
          "onUpdate:modelValue": o[9] || (o[9] = (r) => l.value.scout.max_rounds = r),
          label: l.value.scout.mode === "agent" ? "Rounds" : "Follow-up rounds",
          min: u("max_rounds").min,
          max: u("max_rounds").max,
          hints: ["Single pass", "Thorough"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "label", "min", "max", "disabled"]),
        l.value.scout.mode === "loop" ? (a(), Y(ae, {
          key: 2,
          modelValue: l.value.scout.target_confidence,
          "onUpdate:modelValue": o[10] || (o[10] = (r) => l.value.scout.target_confidence = r),
          label: "Stop at confidence",
          min: u("target_confidence").min,
          max: u("target_confidence").max,
          step: 0.05,
          percent: "",
          hints: ["Stop early", "Keep looking"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])) : g("", !0),
        b(ae, {
          modelValue: l.value.scout.max_extra_queries,
          "onUpdate:modelValue": o[11] || (o[11] = (r) => l.value.scout.max_extra_queries = r),
          label: l.value.scout.mode === "agent" ? "Tool calls per round" : "New queries per round",
          min: u("max_extra_queries").min,
          max: u("max_extra_queries").max,
          disabled: e.readonly
        }, null, 8, ["modelValue", "label", "min", "max", "disabled"]),
        b(ae, {
          modelValue: l.value.scout.max_tokens,
          "onUpdate:modelValue": o[12] || (o[12] = (r) => l.value.scout.max_tokens = r),
          label: "Scout output limit",
          min: u("max_tokens").min,
          max: u("max_tokens").max,
          log: "",
          step: 64,
          unit: "tokens",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        l.value.scout.mode === "agent" ? (a(), n("p", ps, "Tool budget: " + d(l.value.scout.max_rounds * l.value.scout.max_extra_queries) + " calls.", 1)) : g("", !0),
        l.value.scout.mode === "loop" ? (a(), n("div", bs, [
          o[50] || (o[50] = t("span", null, [
            U("Drop noisy chunks"),
            t("small", null, "Chunks no field needs leave the evidence pool; chunks cited for a field always stay.")
          ], -1)),
          b(_, {
            modelValue: l.value.scout.drop_noise,
            "onUpdate:modelValue": o[13] || (o[13] = (r) => l.value.scout.drop_noise = r),
            label: "Drop noisy chunks",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ])) : g("", !0),
        t("div", fs, [
          o[51] || (o[51] = t("span", null, [
            U("Share scout notes with extraction"),
            t("small", null, "Extraction sees what the scout learned.")
          ], -1)),
          b(_, {
            modelValue: l.value.scout.share_notes,
            "onUpdate:modelValue": o[14] || (o[14] = (r) => l.value.scout.share_notes = r),
            label: "Share scout notes with extraction",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        l.value.scout.mode === "agent" ? (a(), n(M, { key: 5 }, [
          o[52] || (o[52] = t("h4", null, "Agent tools", -1)),
          (a(!0), n(M, null, W(p(i), (r) => (a(), n("div", {
            key: r,
            class: "toggle-row"
          }, [
            t("span", null, d(p(at)(r)), 1),
            b(_, {
              "model-value": l.value.scout.tools.includes(r),
              label: p(at)(r),
              disabled: e.readonly,
              "onUpdate:modelValue": (N) => y(r, N)
            }, null, 8, ["model-value", "label", "disabled", "onUpdate:modelValue"])
          ]))), 128))
        ], 64)) : g("", !0)
      ], 64)) : g("", !0),
      e.stage === "deep" ? (a(), n(M, { key: 3 }, [
        t("div", gs, [
          o[55] || (o[55] = t("span", null, "Stage enabled", -1)),
          b(_, {
            modelValue: l.value.deep.enabled,
            "onUpdate:modelValue": o[15] || (o[15] = (r) => l.value.deep.enabled = r),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        b(Jn, {
          fields: m.value,
          parallel: l.value.deep.parallel_fields,
          queries: l.value.deep.max_queries,
          "per-query": l.value.deep.chunks_per_query,
          cap: l.value.deep.chunk_cap
        }, null, 8, ["fields", "parallel", "queries", "per-query", "cap"]),
        t("div", hs, [
          o[56] || (o[56] = t("span", { id: "read-label" }, "Reads", -1)),
          b(ye, {
            modelValue: l.value.deep.read,
            "onUpdate:modelValue": o[16] || (o[16] = (r) => l.value.deep.read = r),
            "labelled-by": "read-label",
            options: [{ value: "chunks", label: "Retrieved chunks" }, { value: "sections", label: "Whole sections" }]
          }, null, 8, ["modelValue"]),
          o[57] || (o[57] = t("small", null, "Whole sections suit clauses that span many passages; long sections fall back to chunks.", -1))
        ]),
        o[60] || (o[60] = t("h4", null, "Models", -1)),
        t("div", ys, [
          o[58] || (o[58] = t("span", null, "Analysis", -1)),
          b(pe, {
            value: l.value.deep.model,
            capability: "generate",
            "labelled-by": "model-deep",
            onSelect: o[17] || (o[17] = (r) => l.value.deep.model = r)
          }, null, 8, ["value"])
        ]),
        t("div", ks, [
          o[59] || (o[59] = t("span", null, "Query writer", -1)),
          b(pe, {
            value: l.value.deep.query_model,
            capability: "generate",
            "labelled-by": "model-deep-query",
            onSelect: o[18] || (o[18] = (r) => l.value.deep.query_model = r)
          }, null, 8, ["value"])
        ]),
        o[61] || (o[61] = t("h4", null, "Reach", -1)),
        b(ae, {
          modelValue: l.value.deep.parallel_fields,
          "onUpdate:modelValue": o[19] || (o[19] = (r) => l.value.deep.parallel_fields = r),
          label: "Fields at a time",
          min: u("parallel_fields").min,
          max: u("parallel_fields").max,
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        b(ae, {
          modelValue: l.value.deep.max_queries,
          "onUpdate:modelValue": o[20] || (o[20] = (r) => l.value.deep.max_queries = r),
          label: "Queries per field",
          min: u("max_queries").min,
          max: u("max_queries").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        b(ae, {
          modelValue: l.value.deep.chunks_per_query,
          "onUpdate:modelValue": o[21] || (o[21] = (r) => l.value.deep.chunks_per_query = r),
          label: "Chunks per query",
          min: u("chunks_per_query").min,
          max: u("chunks_per_query").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        b(ae, {
          modelValue: l.value.deep.chunk_cap,
          "onUpdate:modelValue": o[22] || (o[22] = (r) => l.value.deep.chunk_cap = r),
          label: "Chunk cap per field",
          min: u("chunk_cap").min,
          max: u("chunk_cap").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        b(ae, {
          modelValue: l.value.deep.min_similarity,
          "onUpdate:modelValue": o[23] || (o[23] = (r) => l.value.deep.min_similarity = r),
          label: "Minimum similarity",
          min: u("min_similarity").min,
          max: u("min_similarity").max,
          step: 0.05,
          percent: "",
          hints: ["Loose", "Strict"],
          note: "Chunks less similar than this are skipped.",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        o[62] || (o[62] = t("h4", null, "Temperature", -1)),
        b(ae, {
          modelValue: l.value.deep.query_temperature,
          "onUpdate:modelValue": o[24] || (o[24] = (r) => l.value.deep.query_temperature = r),
          label: "Query writing",
          min: u("query_temperature").min,
          max: u("query_temperature").max,
          step: 0.1,
          hints: ["Precise", "Varied"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        b(ae, {
          modelValue: l.value.deep.analysis_temperature,
          "onUpdate:modelValue": o[25] || (o[25] = (r) => l.value.deep.analysis_temperature = r),
          label: "Analysis",
          min: u("analysis_temperature").min,
          max: u("analysis_temperature").max,
          step: 0.1,
          hints: ["Precise", "Varied"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])
      ], 64)) : g("", !0),
      e.stage === "extract" ? (a(), n(M, { key: 4 }, [
        t("div", $s, [
          o[63] || (o[63] = t("span", { id: "extract-reads-label" }, "Read values from", -1)),
          b(ye, {
            modelValue: k.value,
            "onUpdate:modelValue": o[26] || (o[26] = (r) => k.value = r),
            "labelled-by": "extract-reads-label",
            name: "Read values from",
            options: [{ value: "text", label: "Text" }, { value: "pages", label: "Page images" }],
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        k.value === "pages" ? (a(), n(M, { key: 0 }, [
          o[64] || (o[64] = t("p", { class: "muted" }, "Extraction and visual support need models with vision. Text retrieval selects pages; section boundaries that share a page are unsupported.", -1)),
          b(ae, {
            modelValue: E.value,
            "onUpdate:modelValue": o[27] || (o[27] = (r) => E.value = r),
            label: "Page images per call",
            min: u("max_pages").min,
            max: u("max_pages").max,
            disabled: e.readonly,
            note: "The context budget can admit fewer pages."
          }, null, 8, ["modelValue", "min", "max", "disabled"])
        ], 64)) : g("", !0),
        o[66] || (o[66] = t("h4", null, "Models", -1)),
        t("div", xs, [
          o[65] || (o[65] = t("span", null, "Extraction", -1)),
          b(pe, {
            value: l.value.extract.model,
            capability: "generate",
            "labelled-by": "model-extract",
            onSelect: o[28] || (o[28] = (r) => l.value.extract.model = r)
          }, null, 8, ["value"])
        ]),
        o[67] || (o[67] = t("h4", null, "Field groups", -1)),
        t("ul", ws, [
          (a(!0), n(M, null, W(c.value, (r) => (a(), n("li", {
            key: r.name
          }, [
            t("span", null, d(r.name), 1),
            t("span", Vs, d(r.fields.length) + " field" + d(r.fields.length === 1 ? "" : "s"), 1)
          ]))), 128))
        ]),
        c.value.length ? g("", !0) : (a(), n("p", Ss, "No fields yet.")),
        b(ae, {
          modelValue: l.value.extract.max_fields_per_call,
          "onUpdate:modelValue": o[29] || (o[29] = (r) => l.value.extract.max_fields_per_call = r),
          label: "Fields per call",
          min: u("max_fields_per_call").min,
          max: u("max_fields_per_call").max,
          disabled: e.readonly,
          note: `${p(kt)(e.config)} extraction call${p(kt)(e.config) === 1 ? "" : "s"} per document. Groups larger than this are split.`
        }, null, 8, ["modelValue", "min", "max", "disabled", "note"]),
        b(ae, {
          modelValue: l.value.extract.max_output_tokens,
          "onUpdate:modelValue": o[30] || (o[30] = (r) => l.value.extract.max_output_tokens = r),
          label: "Output limit",
          min: u("max_output_tokens").min,
          max: u("max_output_tokens").max,
          log: "",
          step: 64,
          unit: "tokens",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])
      ], 64)) : g("", !0),
      e.stage === "verify" ? (a(), n(M, { key: 5 }, [
        t("div", Cs, [
          o[68] || (o[68] = t("span", null, "Stage enabled", -1)),
          b(_, {
            modelValue: l.value.verify.enabled,
            "onUpdate:modelValue": o[31] || (o[31] = (r) => l.value.verify.enabled = r),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", Es, [
          t("span", null, [
            o[69] || (o[69] = U("Quotes exist", -1)),
            t("small", null, d(k.value === "pages" ? "Text agreement is informational; visual support determines verification." : "Each quote is matched against the document text. No model call."), 1)
          ]),
          b(_, {
            modelValue: l.value.verify.check_quotes,
            "onUpdate:modelValue": o[32] || (o[32] = (r) => l.value.verify.check_quotes = r),
            label: "Quotes exist",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", qs, [
          t("span", null, [
            o[70] || (o[70] = U("Quotes support values", -1)),
            t("small", null, d(k.value === "pages" ? "A vision model checks the quote and value against physical page images." : "A model confirms each quote supports its value."), 1)
          ]),
          b(_, {
            "model-value": l.value.verify.check_support,
            "onUpdate:modelValue": R,
            label: "Quotes support values",
            disabled: e.readonly
          }, null, 8, ["model-value", "disabled"])
        ]),
        l.value.verify.check_support ? (a(), n(M, { key: 0 }, [
          t("div", Us, [
            o[71] || (o[71] = t("span", null, [
              U("Check completeness"),
              t("small", null, "Check the requested text and lists against additional source passages. Adds input tokens; completeness can remain unknown.")
            ], -1)),
            b(_, {
              "model-value": l.value.verify.check_completeness === !0,
              "onUpdate:modelValue": o[33] || (o[33] = (r) => l.value.verify.check_completeness = r),
              label: "Check completeness",
              disabled: e.readonly
            }, null, 8, ["model-value", "disabled"])
          ]),
          o[73] || (o[73] = t("h4", null, "Models", -1)),
          t("div", Ns, [
            o[72] || (o[72] = t("span", null, "Checker", -1)),
            b(pe, {
              value: l.value.verify.model,
              capability: "generate",
              "labelled-by": "model-verify",
              onSelect: o[34] || (o[34] = (r) => l.value.verify.model = r)
            }, null, 8, ["value"])
          ])
        ], 64)) : g("", !0)
      ], 64)) : g("", !0)
    ], 8, Yn));
  }
}), Fs = {
  class: "diagram chunk-diagram",
  "aria-hidden": "true"
}, Ms = {
  viewBox: "0 0 100 34",
  preserveAspectRatio: "none"
}, Rs = ["x", "y", "width"], Ls = ["x", "width"], Bs = /* @__PURE__ */ G({
  __name: "ChunkDiagram",
  props: {
    size: {},
    overlap: {}
  },
  setup(e) {
    const s = e, l = q(() => Math.min(0.9, Math.max(0, s.overlap / s.size))), u = q(() => {
      const i = 100 / (3 - 2 * l.value);
      return [0, 1, 2].map((m) => ({ x: m * i * (1 - l.value), w: i }));
    });
    return (i, m) => (a(), n("figure", Fs, [
      (a(), n("svg", Ms, [
        (a(!0), n(M, null, W(u.value, (h, c) => (a(), n("rect", {
          key: c,
          x: h.x,
          y: c % 2 ? 14 : 4,
          width: h.w,
          height: "14",
          rx: "2",
          class: "chunk"
        }, null, 8, Rs))), 128)),
        (a(), n(M, null, W([1, 2], (h) => t("rect", {
          key: "o" + h,
          x: u.value[h].x,
          y: 4,
          width: u.value[h - 1].x + u.value[h - 1].w - u.value[h].x,
          height: "24",
          class: "shared"
        }, null, 8, Ls)), 64))
      ])),
      t("figcaption", null, d(e.size.toLocaleString()) + " tokens per chunk · " + d(e.overlap.toLocaleString()) + " shared with the next (" + d(Math.round(l.value * 100)) + "%)", 1)
    ]));
  }
}), Os = ["disabled"], Ps = { class: "muted" }, Ts = { class: "toggle-row" }, js = { class: "toggle-row" }, Ds = { class: "label-block" }, Is = {
  key: 0,
  id: "context-model",
  class: "model-role"
}, zs = { class: "label-block" }, Ws = {
  id: "embedding-model",
  class: "model-role"
}, Hs = { class: "toggle-row" }, Gs = {
  key: 1,
  id: "highlighter-model",
  class: "model-role"
}, Ks = /* @__PURE__ */ G({
  __name: "DocumentInspector",
  props: {
    config: {},
    retention: {},
    readonly: { type: Boolean }
  },
  setup(e) {
    const s = e, l = q(() => s.config.retrieval), u = q({ get: () => s.config.retention ?? "", set: (R) => {
      R.trim() ? s.config.retention = R.trim() : delete s.config.retention;
    } }), i = [{ value: "keyword", label: "Keyword", note: "Exact words and numbers" }, { value: "semantic", label: "Semantic", note: "Meaning, even with other wording" }, { value: "hybrid", label: "Hybrid", note: "Both, merged by rank" }], m = [{ value: "none", label: "None", note: "Chunks are embedded as they are." }, { value: "headings", label: "Headings", note: 'Each chunk is embedded with its heading path, for example "Article 2 › Purchase price". No model call.' }, { value: "generated", label: "Generated", note: "A model writes one or two sentences placing each chunk in the document before it is embedded. One call per eight chunks, kept with the processed document." }], h = et("chunk_size"), c = et("overlap"), k = et("section_budget"), E = q(() => Math.min(c.max, l.value.chunk_size - 50));
    return (R, $) => (a(), n("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      t("p", Ps, "The upload's text is split into chunks and indexed once per document and settings; processed copies expire after " + d(e.retention) + ".", 1),
      t("label", null, [
        $[12] || ($[12] = U("Retention window", -1)),
        H(t("input", {
          "onUpdate:modelValue": $[0] || ($[0] = (y) => u.value = y),
          "aria-label": "Retention window",
          placeholder: "Global setting"
        }, null, 512), [
          [ee, u.value]
        ]),
        $[13] || ($[13] = t("small", null, "Duration for new processed documents and runs, for example 24h. Leave empty to use the global Docscout setting. Existing records keep their expiry.", -1))
      ]),
      $[22] || ($[22] = t("h4", null, "Chunks", -1)),
      b(Bs, {
        size: l.value.chunk_size,
        overlap: l.value.overlap
      }, null, 8, ["size", "overlap"]),
      b(ae, {
        modelValue: l.value.chunk_size,
        "onUpdate:modelValue": $[1] || ($[1] = (y) => l.value.chunk_size = y),
        label: "Chunk size",
        min: p(h).min,
        max: p(h).max,
        step: 50,
        log: "",
        unit: "tokens",
        hints: ["Precise", "More context"],
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      b(ae, {
        modelValue: l.value.overlap,
        "onUpdate:modelValue": $[2] || ($[2] = (y) => l.value.overlap = y),
        label: "Overlap",
        min: p(c).min,
        max: E.value,
        step: 10,
        unit: "tokens",
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      t("div", Ts, [
        $[14] || ($[14] = t("span", null, [
          U("Split by headings"),
          t("small", null, "A chunk never crosses a heading.")
        ], -1)),
        b(_, {
          modelValue: l.value.split_headings,
          "onUpdate:modelValue": $[3] || ($[3] = (y) => l.value.split_headings = y),
          label: "Split by headings",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      t("div", js, [
        $[15] || ($[15] = t("span", null, [
          U("Keep tables whole"),
          t("small", null, "Table rows stay together in one chunk up to the chunk size.")
        ], -1)),
        b(_, {
          modelValue: l.value.keep_tables,
          "onUpdate:modelValue": $[4] || ($[4] = (y) => l.value.keep_tables = y),
          label: "Keep tables whole",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      b(ae, {
        modelValue: l.value.section_budget,
        "onUpdate:modelValue": $[5] || ($[5] = (y) => l.value.section_budget = y),
        label: "Section budget",
        min: p(k).min,
        max: p(k).max,
        step: 100,
        log: "",
        unit: "tokens",
        note: "Sections longer than this are read as chunks instead.",
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      $[23] || ($[23] = t("h4", null, "Context", -1)),
      t("div", Ds, [
        $[16] || ($[16] = t("span", { id: "context-label" }, "Chunk context", -1)),
        b(ye, {
          modelValue: l.value.context,
          "onUpdate:modelValue": $[6] || ($[6] = (y) => l.value.context = y),
          "labelled-by": "context-label",
          options: m
        }, null, 8, ["modelValue"]),
        t("small", null, d(m.find((y) => y.value === l.value.context)?.note), 1)
      ]),
      l.value.context === "generated" ? (a(), n("div", Is, [
        $[17] || ($[17] = t("span", null, "Context writer", -1)),
        b(pe, {
          value: l.value.context_model,
          capability: "generate",
          "labelled-by": "context-model",
          onSelect: $[7] || ($[7] = (y) => l.value.context_model = y)
        }, null, 8, ["value"])
      ])) : g("", !0),
      $[24] || ($[24] = t("h4", null, "Search", -1)),
      t("div", zs, [
        $[18] || ($[18] = t("span", { id: "mode-label" }, "Search mode", -1)),
        b(ye, {
          modelValue: l.value.search_mode,
          "onUpdate:modelValue": $[8] || ($[8] = (y) => l.value.search_mode = y),
          "labelled-by": "mode-label",
          options: i
        }, null, 8, ["modelValue"]),
        t("small", null, d(i.find((y) => y.value === l.value.search_mode)?.note), 1)
      ]),
      $[25] || ($[25] = t("h4", null, "Models", -1)),
      t("div", Ws, [
        $[19] || ($[19] = t("span", null, "Embedding", -1)),
        b(pe, {
          value: l.value.embedding_model,
          capability: "embed",
          "labelled-by": "embedding-model",
          onSelect: $[9] || ($[9] = (y) => l.value.embedding_model = y)
        }, null, 8, ["value"])
      ]),
      t("div", Hs, [
        $[20] || ($[20] = t("span", null, [
          U("Highlighter"),
          t("small", null, "A small model marks what each field needs before extraction.")
        ], -1)),
        b(_, {
          modelValue: l.value.highlighter,
          "onUpdate:modelValue": $[10] || ($[10] = (y) => l.value.highlighter = y),
          label: "Highlighter",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      l.value.highlighter ? (a(), n("div", Gs, [
        $[21] || ($[21] = t("span", null, "Highlighter", -1)),
        b(pe, {
          value: l.value.highlighter_model,
          capability: "generate",
          "labelled-by": "highlighter-model",
          onSelect: $[11] || ($[11] = (y) => l.value.highlighter_model = y)
        }, null, 8, ["value"])
      ])) : g("", !0)
    ], 8, Os));
  }
}), Qs = ["inert"], Js = { class: "canvas-inner" }, Ys = {
  class: "block fields-block",
  "aria-labelledby": "fields-head"
}, Xs = { class: "block-head" }, Zs = ["aria-expanded"], _s = { class: "count" }, eo = {
  key: 0,
  class: "block-peek"
}, to = {
  key: 1,
  class: "field-add-actions push"
}, lo = ["aria-expanded", "aria-controls", "disabled"], ao = ["disabled"], no = {
  id: "fields-body",
  class: "block-body"
}, so = {
  key: 0,
  class: "block-empty"
}, oo = { class: "field-tree" }, io = ["id"], uo = {
  class: "tree-indent",
  "aria-hidden": "true"
}, ro = { class: "shape-preview" }, co = { class: "kx-focus-outline" }, vo = {
  key: 0,
  class: "field-error",
  role: "alert"
}, mo = {
  key: 1,
  class: "preview-grid"
}, po = { "aria-label": "Output shape" }, bo = { "aria-label": "Example output" }, fo = {
  class: "block",
  "aria-labelledby": "flow-head"
}, go = { class: "block-head" }, ho = ["aria-expanded"], yo = { class: "count" }, ko = {
  key: 0,
  class: "block-peek"
}, $o = {
  id: "flow-body",
  class: "flow",
  "aria-label": "Extraction flow"
}, xo = { class: "node-icon" }, wo = { class: "node-main" }, Vo = { class: "node-summary" }, So = { class: "node-side" }, Co = { class: "chip model" }, Eo = { class: "branches" }, qo = { class: "branch" }, Uo = { class: "branch" }, No = { class: "node-icon" }, Ao = { class: "node-main" }, Fo = { class: "node-summary" }, Mo = ["aria-labelledby", "role", "aria-modal"], Ro = ["aria-valuenow"], Lo = { class: "side-panel-head" }, Bo = { class: "side-panel-icon" }, Oo = ["id"], Po = ["aria-label", "title"], To = { class: "node-breadcrumb mono" }, jo = {
  key: 0,
  class: "move-node",
  "aria-label": "Move node"
}, Do = {
  key: 0,
  value: ""
}, Io = {
  key: 1,
  value: "",
  disabled: ""
}, zo = ["value"], Wo = ["disabled"], Ho = ["disabled"], Go = {
  key: 4,
  class: "inspector-form"
}, Ko = { class: "output-list" }, Qo = { class: "mono" }, Jo = { class: "chip" }, Yo = { class: "rail-label" }, tt = 400, We = 320, Xo = /* @__PURE__ */ G({
  __name: "Builder",
  props: /* @__PURE__ */ Xe({
    config: {},
    retention: {},
    result: {},
    readonly: { type: Boolean }
  }, {
    title: { required: !0 },
    titleModifiers: {},
    description: { required: !0 },
    descriptionModifiers: {}
  }),
  emits: ["update:title", "update:description"],
  setup(e) {
    const s = e, l = Le(e, "title"), u = Le(e, "description"), i = L({ kind: "document" });
    function m(x, v) {
      try {
        const C = localStorage.getItem(`docscout.${x}`);
        return C === null ? v : C === "1";
      } catch {
        return v;
      }
    }
    function h(x, v) {
      try {
        localStorage.setItem(`docscout.${x}`, v ? "1" : "0");
      } catch {
      }
    }
    const c = L(m("panel", !0)), k = L(m("fields", !0)), E = L(m("flow", !0));
    function R() {
      try {
        const x = Number(localStorage.getItem("docscout.panelWidth"));
        return x >= We ? x : tt;
      } catch {
        return tt;
      }
    }
    const $ = L(R()), y = () => {
      const x = D.value?.clientWidth;
      return x ? Math.max(We, x - 420) : Number.POSITIVE_INFINITY;
    };
    function f(x, v = !0) {
      if ($.value = Math.round(Math.min(y(), Math.max(We, x))), v)
        try {
          localStorage.setItem("docscout.panelWidth", String($.value));
        } catch {
        }
    }
    const o = L(!1);
    function r(x) {
      const v = x.currentTarget, C = x.clientX, X = $.value;
      v.setPointerCapture(x.pointerId), o.value = !0;
      const Z = (le) => f(X + (C - le.clientX), !1), ne = () => {
        o.value = !1, f($.value), v.removeEventListener("pointermove", Z), v.removeEventListener("pointerup", ne);
      };
      v.addEventListener("pointermove", Z), v.addEventListener("pointerup", ne);
    }
    function N(x) {
      x.key === "ArrowLeft" ? (f($.value + 24), x.preventDefault()) : x.key === "ArrowRight" && (f($.value - 24), x.preventDefault());
    }
    let F = null;
    const A = L(), P = ke();
    async function K(x) {
      if (c.value = x, !O.value) {
        h("panel", x);
        return;
      }
      if (!x && F) {
        const v = F;
        F = null, await Ee(), v.focus();
      }
    }
    function z(x) {
      const v = x === "fields" ? k : E;
      v.value = !v.value, h(x, v.value);
    }
    const D = L(), O = L(!1);
    let re;
    Ue(() => {
      re = new ResizeObserver(([x]) => {
        const v = O.value;
        O.value = x.contentRect.width < 1e3, O.value && !v && (c.value = !1), !O.value && v && (c.value = m("panel", !0));
      }), D.value && re.observe(D.value);
    }), St(() => re?.disconnect());
    const ue = L();
    ve(i, async () => {
      await Ee(), ue.value && (ue.value.scrollTop = 0);
    });
    async function te(x) {
      O.value && !c.value && (F = D.value?.getRootNode()?.activeElement), i.value = x, c.value = !0, O.value && (await Ee(), A.value?.focus());
    }
    const se = (x) => JSON.stringify(x) === JSON.stringify(i.value), $e = q(() => i.value.kind === "field" ? s.config.fields[i.value.index] : void 0), I = q(() => Je(s.config.fields)), S = q(() => i.value.kind === "field" ? I.value.find((x) => x.key === de(i.value.index, i.value.trail ?? [])) : void 0), w = q(() => S.value?.key ?? ""), V = q(() => {
      const x = S.value;
      return !x || x.trail.at(-1) === "item" || !x.trail.length ? void 0 : I.value.find((C) => C.key === de(x.field, x.trail.slice(0, -1))).shape.properties.filter((C) => C !== x.shape).map((C) => C.name);
    }), j = L("");
    ve(w, () => {
      j.value = "";
    });
    const T = q(() => S.value ? Zl(s.config.fields, S.value) : []), ge = q(() => {
      const x = ql(s.config.fields.map(Q));
      return x ? `Group path collides with field ${x}.` : "";
    }), Te = q(() => ge.value ? null : Vt(s.config.fields)), Tt = q(() => ge.value ? null : Vt(s.config.fields, !0)), ut = q(() => {
      const x = i.value;
      return x.kind === "stage" ? xe[x.stage] : x.kind === "field" ? S.value?.trail.length ? S.value.path : $e.value?.name || "New field" : x.kind === "document" ? "Read document" : x.kind === "output" ? "Output" : "Details";
    }), jt = q(() => {
      const x = i.value;
      return x.kind === "stage" ? it[x.stage] : x.kind === "field" ? "tabler:forms" : x.kind === "document" ? "tabler:file-text" : x.kind === "output" ? "tabler:braces" : "tabler:info-circle";
    }), Dt = q(() => s.config.fields.filter((x, v) => !(i.value.kind === "field" && i.value.index === v)).map(Q)), It = q(() => s.config.stages.deep.enabled), zt = q(() => s.config.stages.map.enabled), Wt = q(() => Oe(s.config.fields.map(Q))), je = L(!1), dt = L(), rt = ke();
    function Ht(x, v) {
      for (const C of s.config.fields) (C.group === x || C.group.startsWith(x + ".")) && (C.group = v + C.group.slice(x.length));
    }
    const Gt = (x) => 320 - Math.max(0, ...s.config.fields.filter((v) => v.group === x || v.group.startsWith(x + ".")).map((v) => v.group.length - x.length));
    function Kt() {
      k.value = !0, je.value = !0;
    }
    async function ct() {
      je.value = !1, await Ee(), dt.value.focus();
    }
    function Qt(x) {
      s.config.fields.push({ ...nt(), group: x }), ct();
    }
    const Jt = q(() => [...new Set(s.config.fields.map((x) => x.group.trim()).filter(Boolean))]), Yt = (x) => At(s.config.fields[x], s.config.fields.filter((v, C) => C !== x).map(Q)), vt = ["map", "prefetch", "scout", "deep", "extract", "verify"], Xt = q(() => vt.filter((x) => Qe(s.config, x)).map((x) => xe[x]).join(" · ")), Zt = q(() => s.config.fields.map((x) => x.name || "New field").join(", ")), _t = q(() => vt.filter((x) => Qe(s.config, x)).length), we = (x) => s.result?.trace.find((v) => v.kind === x);
    function mt(x = "") {
      s.config.fields.push({ ...nt(), group: x }), k.value = !0, te({ kind: "field", index: s.config.fields.length - 1 });
    }
    function el(x) {
      s.config.fields.splice(x, 1), i.value = { kind: "document" };
    }
    function me(x, v = []) {
      te({ kind: "field", index: x, ...v.length ? { trail: v } : {} });
    }
    function pt(x, v) {
      const C = I.value.find((X) => X.key === de(x, v));
      C.shape.properties.push(Nt()), me(x, [...v, C.shape.properties.length - 1]);
    }
    function tl() {
      const x = S.value;
      if (!x.trail.length) {
        el(x.field);
        return;
      }
      const v = I.value.find((C) => C.key === de(x.field, x.trail.slice(0, -1)));
      v.shape.properties.splice(x.trail.at(-1), 1), me(v.field, v.trail);
    }
    function ll(x, v, C) {
      if (v.length) {
        const Z = I.value.find((oe) => oe.key === de(x, v.slice(0, -1))).shape.properties, ne = v.at(-1), le = ne + C;
        if (le < 0 || le >= Z.length) return;
        [Z[ne], Z[le]] = [Z[le], Z[ne]], me(x, [...v.slice(0, -1), le]);
      } else {
        const X = s.config.fields.map((le, oe) => le.group === s.config.fields[x].group ? oe : -1).filter((le) => le >= 0), Z = X[X.indexOf(x) + C];
        if (Z === void 0) return;
        const ne = s.config.fields;
        [ne[x], ne[Z]] = [ne[Z], ne[x]], me(Z);
      }
    }
    function al() {
      const x = S.value, v = T.value.find((X) => X.key === j.value), C = _l(s.config.fields, x, v);
      me(C.field, C.trail);
    }
    function nl(x) {
      const v = S.value?.shape;
      s.config.fields.splice(0, s.config.fields.length, ...s.config.fields.filter((X) => X.group !== x && !X.group.startsWith(x + ".")));
      const C = I.value.find((X) => X.shape === v);
      C ? me(C.field, C.trail) : i.value = { kind: "document" };
    }
    function sl(x, v) {
      const C = x.split(".").slice(0, -1).join(".");
      let Z = Oe(s.config.fields.map(Q));
      for (const ie of C.split(".").filter(Boolean)) Z = Z.children.find((dl) => dl.name === ie);
      const ne = Z.children.findIndex((ie) => ie.path === x), le = Z.children[ne + v]?.path;
      if (!le) return;
      const oe = s.config.fields.filter((ie) => ie.group === x || ie.group.startsWith(x + ".")), De = s.config.fields.filter((ie) => ie.group === le || ie.group.startsWith(le + ".")), Ne = s.config.fields, il = Math.min(Ne.indexOf(oe[0]), Ne.indexOf(De[0])), ft = Ne.filter((ie) => !oe.includes(ie) && !De.includes(ie));
      ft.splice(il, 0, ...v > 0 ? [...De, ...oe] : [...oe, ...De]);
      const ul = S.value?.shape;
      Ne.splice(0, Ne.length, ...ft);
      const _e = I.value.find((ie) => ie.shape === ul);
      _e && me(_e.field, _e.trail);
    }
    const ol = (x) => x.type === "list" ? `list of ${x.item?.type}` : x.type, bt = q({ get: () => s.config.tags.join(", "), set: (x) => {
      s.config.tags = [...new Set(x.split(",").map((v) => v.trim()).filter(Boolean))];
    } });
    return (x, v) => (a(), n("div", {
      ref_key: "root",
      ref: D,
      class: J(["builder", { narrow: O.value, "panel-open": c.value, resizing: o.value }])
    }, [
      t("div", {
        class: "canvas",
        inert: O.value && c.value
      }, [
        t("div", Js, [
          t("section", Ys, [
            t("header", Xs, [
              t("button", {
                type: "button",
                class: "collapse",
                "aria-expanded": k.value,
                "aria-controls": "fields-body",
                onClick: v[0] || (v[0] = (C) => z("fields"))
              }, [
                b(p(B), {
                  icon: k.value ? "tabler:chevron-down" : "tabler:chevron-right"
                }, null, 8, ["icon"]),
                v[23] || (v[23] = t("h2", { id: "fields-head" }, "Fields", -1)),
                t("span", _s, d(e.config.fields.length), 1)
              ], 8, Zs),
              !k.value && e.config.fields.length ? (a(), n("span", eo, d(Zt.value), 1)) : g("", !0),
              e.readonly ? g("", !0) : (a(), n("div", to, [
                t("button", {
                  ref_key: "addGroupButton",
                  ref: dt,
                  type: "button",
                  class: "kx-btn kx-btn-ghost kx-focus-halo sm",
                  "aria-label": "Add group",
                  "aria-expanded": je.value,
                  "aria-controls": p(rt),
                  disabled: e.config.fields.length >= 100,
                  onClick: Kt
                }, [
                  b(p(B), { icon: "tabler:folder-plus" }),
                  v[24] || (v[24] = U("Add group", -1))
                ], 8, lo),
                t("button", {
                  type: "button",
                  class: "kx-btn kx-btn-ghost kx-focus-halo sm",
                  disabled: e.config.fields.length >= 100,
                  onClick: v[1] || (v[1] = (C) => mt())
                }, [
                  b(p(B), { icon: "tabler:plus" }),
                  v[25] || (v[25] = U("Add field", -1))
                ], 8, ao)
              ]))
            ]),
            H(t("div", no, [
              e.config.fields.length ? g("", !0) : (a(), n("p", so, "Add the values to pull from each document.")),
              t("div", oo, [
                je.value && !e.readonly ? (a(), n("div", {
                  key: 0,
                  id: p(rt),
                  class: "group-create-row"
                }, [
                  t("span", uo, [
                    b(p(B), { icon: "tabler:folder-plus" })
                  ]),
                  b(Rt, {
                    "input-label": "New group path",
                    "save-label": "Create group",
                    "cancel-label": "Cancel group creation",
                    onSave: Qt,
                    onCancel: ct
                  })
                ], 8, io)) : g("", !0),
                b(Re, { node: Wt.value }, {
                  header: fe(({ path: C, label: X, count: Z, first: ne, last: le }) => [
                    b(Xa, {
                      path: C,
                      name: X,
                      count: Z,
                      first: ne,
                      last: le,
                      "max-length": Gt(C),
                      "can-add": e.config.fields.length < 100,
                      readonly: e.readonly,
                      onRename: (oe) => Ht(C, oe),
                      onAdd: (oe) => mt(C),
                      onReorder: (oe) => sl(C, oe),
                      onRemove: (oe) => nl(C)
                    }, null, 8, ["path", "name", "count", "first", "last", "max-length", "can-add", "readonly", "onRename", "onAdd", "onReorder", "onRemove"])
                  ]),
                  default: fe(({ index: C }) => [
                    b(kn, {
                      shape: e.config.fields[C],
                      field: C,
                      trail: [],
                      path: p(Q)(e.config.fields[C]) || "New field",
                      selected: w.value,
                      readonly: e.readonly,
                      error: Yt(C),
                      first: !e.config.fields.slice(0, C).some((X) => X.group === e.config.fields[C].group),
                      last: !e.config.fields.slice(C + 1).some((X) => X.group === e.config.fields[C].group),
                      onSelect: me,
                      onAdd: pt,
                      onReorder: ll
                    }, null, 8, ["shape", "field", "path", "selected", "readonly", "error", "first", "last"])
                  ]),
                  _: 1
                }, 8, ["node"])
              ]),
              t("details", ro, [
                t("summary", co, [
                  b(p(B), { icon: "tabler:braces" }),
                  v[26] || (v[26] = U("Output preview", -1))
                ]),
                ge.value ? (a(), n("p", vo, d(ge.value), 1)) : (a(), n("div", mo, [
                  t("div", null, [
                    v[27] || (v[27] = t("h3", null, "Output shape", -1)),
                    t("pre", po, d(JSON.stringify(Te.value, null, 2)), 1)
                  ]),
                  t("div", null, [
                    v[28] || (v[28] = t("h3", null, "Example value", -1)),
                    t("pre", bo, d(JSON.stringify(Tt.value, null, 2)), 1)
                  ])
                ])),
                v[29] || (v[29] = t("small", null, "Example values illustrate the shape; extracted values come from your document.", -1))
              ])
            ], 512), [
              [Ke, k.value]
            ])
          ]),
          t("section", fo, [
            t("header", go, [
              t("button", {
                type: "button",
                class: "collapse",
                "aria-expanded": E.value,
                "aria-controls": "flow-body",
                onClick: v[2] || (v[2] = (C) => z("flow"))
              }, [
                b(p(B), {
                  icon: E.value ? "tabler:chevron-down" : "tabler:chevron-right"
                }, null, 8, ["icon"]),
                v[30] || (v[30] = t("h2", { id: "flow-head" }, "Flow", -1)),
                t("span", yo, d(_t.value) + " of 6", 1)
              ], 8, ho),
              E.value ? g("", !0) : (a(), n("span", ko, d(Xt.value), 1)),
              t("button", {
                type: "button",
                class: J(["kx-btn kx-btn-ghost kx-focus-halo sm push", { on: se({ kind: "details" }) }]),
                onClick: v[3] || (v[3] = (C) => te({ kind: "details" }))
              }, [
                b(p(B), { icon: "tabler:info-circle" }),
                v[31] || (v[31] = U("Details", -1))
              ], 2)
            ]),
            H(t("div", $o, [
              t("button", {
                type: "button",
                class: J(["node kx-focus-halo fixed", { active: se({ kind: "document" }) }]),
                onClick: v[4] || (v[4] = (C) => te({ kind: "document" }))
              }, [
                t("span", xo, [
                  b(p(B), { icon: "tabler:file-text" })
                ]),
                t("span", wo, [
                  v[32] || (v[32] = t("span", { class: "node-title" }, "Read document", -1)),
                  t("span", Vo, d(p(Ul)(e.config.retrieval)), 1)
                ]),
                t("span", So, [
                  t("span", Co, d(p(qt)(e.config.retrieval.embedding_model)), 1)
                ])
              ], 2),
              v[37] || (v[37] = t("div", { class: "connector" }, null, -1)),
              b(Ve, {
                stage: "map",
                config: e.config,
                active: se({ kind: "stage", stage: "map" }),
                trace: we("map"),
                readonly: e.readonly,
                onSelect: v[5] || (v[5] = (C) => te({ kind: "stage", stage: "map" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              v[38] || (v[38] = t("div", {
                class: "fork",
                "aria-hidden": "true"
              }, [
                t("span")
              ], -1)),
              t("div", Eo, [
                t("div", qo, [
                  v[33] || (v[33] = t("span", { class: "branch-label" }, "Evidence", -1)),
                  b(Ve, {
                    stage: "prefetch",
                    config: e.config,
                    active: se({ kind: "stage", stage: "prefetch" }),
                    trace: we("prefetch"),
                    readonly: e.readonly,
                    onSelect: v[6] || (v[6] = (C) => te({ kind: "stage", stage: "prefetch" }))
                  }, null, 8, ["config", "active", "trace", "readonly"]),
                  v[34] || (v[34] = t("div", { class: "connector" }, null, -1)),
                  b(Ve, {
                    stage: "scout",
                    config: e.config,
                    active: se({ kind: "stage", stage: "scout" }),
                    trace: we("scout"),
                    readonly: e.readonly,
                    onSelect: v[7] || (v[7] = (C) => te({ kind: "stage", stage: "scout" }))
                  }, null, 8, ["config", "active", "trace", "readonly"])
                ]),
                t("div", Uo, [
                  v[35] || (v[35] = t("span", { class: "branch-label" }, "Deep fields", -1)),
                  b(Ve, {
                    stage: "deep",
                    config: e.config,
                    active: se({ kind: "stage", stage: "deep" }),
                    trace: we("deep"),
                    readonly: e.readonly,
                    onSelect: v[8] || (v[8] = (C) => te({ kind: "stage", stage: "deep" }))
                  }, null, 8, ["config", "active", "trace", "readonly"])
                ])
              ]),
              v[39] || (v[39] = t("div", {
                class: "join",
                "aria-hidden": "true"
              }, [
                t("span")
              ], -1)),
              b(Ve, {
                stage: "extract",
                config: e.config,
                active: se({ kind: "stage", stage: "extract" }),
                trace: we("extract"),
                readonly: e.readonly,
                onSelect: v[9] || (v[9] = (C) => te({ kind: "stage", stage: "extract" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              v[40] || (v[40] = t("div", { class: "connector" }, null, -1)),
              b(Ve, {
                stage: "verify",
                config: e.config,
                active: se({ kind: "stage", stage: "verify" }),
                trace: we("verify"),
                readonly: e.readonly,
                onSelect: v[10] || (v[10] = (C) => te({ kind: "stage", stage: "verify" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              v[41] || (v[41] = t("div", { class: "connector" }, null, -1)),
              t("button", {
                type: "button",
                class: J(["node kx-focus-halo fixed", { active: se({ kind: "output" }) }]),
                onClick: v[11] || (v[11] = (C) => te({ kind: "output" }))
              }, [
                t("span", No, [
                  b(p(B), { icon: "tabler:braces" })
                ]),
                t("span", Ao, [
                  v[36] || (v[36] = t("span", { class: "node-title" }, "Output", -1)),
                  t("span", Fo, d(e.config.fields.length ? `${e.config.fields.length} values with evidence` : "No fields yet"), 1)
                ])
              ], 2)
            ], 512), [
              [Ke, E.value]
            ])
          ])
        ])
      ], 8, Qs),
      O.value && c.value ? (a(), n("div", {
        key: 0,
        class: "scrim",
        onClick: v[12] || (v[12] = (C) => K(!1))
      })) : g("", !0),
      c.value ? H((a(), n("aside", {
        key: String(O.value),
        class: "side-panel",
        "aria-labelledby": p(P),
        role: O.value ? "dialog" : void 0,
        "aria-modal": O.value ? "true" : void 0,
        style: Be(O.value ? void 0 : { width: `${$.value}px` }),
        onKeydown: v[21] || (v[21] = qe((C) => O.value && K(!1), ["esc"]))
      }, [
        O.value ? g("", !0) : (a(), n("div", {
          key: 0,
          class: J(["resizer kx-focus-outline", { active: o.value }]),
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": "Resize panel",
          tabindex: "0",
          "aria-valuenow": $.value,
          "aria-valuemin": We,
          onPointerdown: be(r, ["prevent"]),
          onKeydown: N,
          onDblclick: v[13] || (v[13] = (C) => f(tt))
        }, null, 42, Ro)),
        t("header", Lo, [
          t("span", Bo, [
            b(p(B), { icon: jt.value }, null, 8, ["icon"])
          ]),
          t("h2", { id: p(P) }, d(ut.value), 9, Oo),
          t("button", {
            ref_key: "closeButton",
            ref: A,
            type: "button",
            class: "kx-iconbtn kx-focus-outline push",
            "aria-label": O.value ? "Close panel" : "Collapse panel",
            title: O.value ? "Close panel" : "Collapse panel",
            onClick: v[14] || (v[14] = (C) => K(!1))
          }, [
            b(p(B), {
              icon: O.value ? "tabler:x" : "tabler:layout-sidebar-right-collapse"
            }, null, 8, ["icon"])
          ], 8, Po)
        ]),
        t("div", {
          ref_key: "panelBody",
          ref: ue,
          class: "side-panel-body"
        }, [
          i.value.kind === "document" ? (a(), Y(Ks, {
            key: 0,
            config: e.config,
            retention: e.retention,
            readonly: e.readonly
          }, null, 8, ["config", "retention", "readonly"])) : i.value.kind === "stage" ? (a(), Y(As, {
            key: 1,
            stage: i.value.stage,
            config: e.config,
            readonly: e.readonly
          }, null, 8, ["stage", "config", "readonly"])) : i.value.kind === "field" && $e.value && S.value ? (a(), n(M, { key: 2 }, [
            t("p", To, d(S.value.path), 1),
            b(Fa, {
              field: $e.value,
              shape: S.value.shape,
              depth: S.value.depth,
              "sibling-names": V.value,
              "other-names": Dt.value,
              groups: Jt.value,
              "deep-enabled": It.value,
              "map-enabled": zt.value,
              readonly: e.readonly,
              onRemove: tl,
              onAdd: v[15] || (v[15] = (C) => pt(S.value.field, S.value.trail)),
              onSelectItem: v[16] || (v[16] = (C) => me(S.value.field, [...S.value.trail, "item"]))
            }, null, 8, ["field", "shape", "depth", "sibling-names", "other-names", "groups", "deep-enabled", "map-enabled", "readonly"]),
            !e.readonly && S.value.trail.at(-1) !== "item" ? (a(), n("fieldset", jo, [
              t("label", null, [
                v[42] || (v[42] = U("Move to parent", -1)),
                H(t("select", {
                  "onUpdate:modelValue": v[17] || (v[17] = (C) => j.value = C),
                  "aria-label": "Move to parent"
                }, [
                  S.value.trail.length ? (a(), n("option", Do, "Top-level field")) : (a(), n("option", Io, "Choose an object…")),
                  (a(!0), n(M, null, W(T.value, (C) => (a(), n("option", {
                    key: C.key,
                    value: C.key
                  }, d(C.path), 9, zo))), 128))
                ], 512), [
                  [Ge, j.value]
                ])
              ]),
              t("button", {
                type: "button",
                class: "kx-btn kx-btn-ghost kx-focus-halo",
                "aria-label": "Move selected node",
                disabled: !j.value && !S.value.trail.length || !j.value && e.config.fields.length >= 100,
                onClick: al
              }, "Move", 8, Wo)
            ])) : g("", !0)
          ], 64)) : i.value.kind === "details" ? (a(), n("fieldset", {
            key: 3,
            class: "inspector-form",
            disabled: e.readonly
          }, [
            t("label", null, [
              v[43] || (v[43] = U("Name", -1)),
              H(t("input", {
                "onUpdate:modelValue": v[18] || (v[18] = (C) => l.value = C),
                "aria-label": "Extractor name"
              }, null, 512), [
                [ee, l.value]
              ])
            ]),
            t("label", null, [
              v[44] || (v[44] = U("Description", -1)),
              H(t("textarea", {
                "onUpdate:modelValue": v[19] || (v[19] = (C) => u.value = C),
                rows: "3",
                placeholder: "What this extractor reads"
              }, null, 512), [
                [ee, u.value]
              ])
            ]),
            t("label", null, [
              v[45] || (v[45] = U("Tags", -1)),
              H(t("input", {
                "onUpdate:modelValue": v[20] || (v[20] = (C) => bt.value = C),
                placeholder: "invoices, finance"
              }, null, 512), [
                [
                  ee,
                  bt.value,
                  void 0,
                  { lazy: !0 }
                ]
              ]),
              v[46] || (v[46] = t("small", null, "Comma separated", -1))
            ])
          ], 8, Ho)) : i.value.kind === "output" ? (a(), n("div", Go, [
            v[47] || (v[47] = t("p", { class: "muted" }, "The Test tab, agents, evaluations and Workflows all run this configuration. Each value comes with its confidence, verification and quotes with section and page; every run is recorded with its step trace.", -1)),
            t("ul", Ko, [
              (a(!0), n(M, null, W(e.config.fields, (C) => (a(), n("li", {
                key: p(Q)(C)
              }, [
                t("span", Qo, d(p(Q)(C) || "New field"), 1),
                t("span", Jo, d(ol(C)), 1)
              ]))), 128))
            ]),
            v[48] || (v[48] = t("p", { class: "muted" }, "Used by people in Test, by agents through the Docscout tools, by evals, and in Workflows as the Extract document fields block.", -1))
          ])) : g("", !0)
        ], 512)
      ], 44, Mo)), [
        [p(Ol), { disabled: !O.value }]
      ]) : O.value ? g("", !0) : (a(), n("button", {
        key: 2,
        type: "button",
        class: "rail",
        "aria-label": "Open panel",
        title: "Open panel",
        onClick: v[22] || (v[22] = (C) => K(!0))
      }, [
        b(p(B), { icon: "tabler:layout-sidebar-right-expand" }),
        t("span", Yo, d(ut.value), 1)
      ]))
    ], 2));
  }
}), Zo = ["selected"], _o = {
  key: 1,
  role: "alert"
}, ei = {
  key: 2,
  class: "muted picker-pending picker-pending--list"
}, Lt = /* @__PURE__ */ G({
  __name: "UploadPicker",
  props: {
    value: {}
  },
  emits: ["select"],
  setup(e, { emit: s }) {
    const l = s, u = L(!1), i = L("");
    Ue(async () => {
      try {
        await Ze("wc-multiselect", { timeoutMs: 8e3 }), u.value = !0;
      } catch (h) {
        i.value = String(h);
      }
    });
    function m(h) {
      const c = h.detail;
      l("select", c.selected[0] || "", c.labels?.[0] || "");
    }
    return (h, c) => u.value ? (a(), n("wc-multiselect", {
      key: 0,
      source: "/api/v1/uploads/list",
      "response-key": "uploads",
      "id-key": "uuid",
      "label-key": "filename",
      multi: !1,
      selected: JSON.stringify(e.value ? [e.value] : []),
      placeholder: "Choose an upload",
      onChange: m
    }, null, 40, Zo)) : i.value ? (a(), n("p", _o, d(i.value), 1)) : (a(), n("span", ei, "Loading uploads…"));
  }
}), Fe = (e) => e.status === "completed" || e.status === "partial" || e.status === "failed", Ce = (e) => e.metrics.length ? e.metrics.reduce((s, l) => s + l.accuracy, 0) / e.metrics.length : 0, Bt = (e) => `Visual · ${e.status}`, ti = ["data-error-kind", "data-error-code"], li = { key: 0 }, Ot = /* @__PURE__ */ G({
  __name: "FieldFailure",
  props: {
    error: {}
  },
  setup(e) {
    const s = e, l = q(() => {
      const i = s.error?.details;
      return i && typeof i == "object" && "code" in i && typeof i.code == "string" ? i.code : void 0;
    }), u = q(() => l.value === "context_budget_exceeded");
    return (i, m) => (a(), n("div", {
      class: "field-failure",
      "data-error-kind": e.error?.kind,
      "data-error-code": l.value,
      role: "note",
      "aria-label": "Field failure"
    }, [
      t("p", null, [
        t("strong", null, d(u.value ? "Context budget exceeded" : e.error?.kind), 1),
        U(" · " + d(e.error?.message), 1)
      ]),
      t("small", null, d(e.error?.retryable ? "Retryable" : "Not retryable"), 1),
      e.error?.details ? (a(), n("details", li, [
        m[0] || (m[0] = t("summary", { class: "kx-focus-outline" }, "Error details", -1)),
        t("pre", null, d(JSON.stringify(e.error.details, null, 2)), 1)
      ])) : g("", !0)
    ], 8, ti));
  }
}), ai = { class: "nested-value" }, ni = { key: 0 }, si = {
  key: 0,
  class: "muted"
}, oi = { key: 1 }, ii = { key: 2 }, He = /* @__PURE__ */ G({
  __name: "NestedValue",
  props: {
    value: {},
    schema: {}
  },
  setup(e) {
    const s = e, l = q(() => s.value !== null && typeof s.value == "object" && !Array.isArray(s.value) ? s.value : null), u = q(() => [.../* @__PURE__ */ new Set([...Object.keys(s.schema?.properties ?? {}), ...Object.keys(l.value ?? {})])]);
    function i(h) {
      if (!h) return !1;
      if (Array.isArray(h.type) && h.type.includes("null")) return !0;
      const c = Object.entries(h.properties ?? {});
      return c.length ? c.every(([k, E]) => !h.required?.includes(k) || i(E)) : !!h.items && i(h.items);
    }
    const m = q(() => i(s.schema) ? "Missing" : "—");
    return (h, c) => {
      const k = ot("NestedValue", !0);
      return a(), n("div", ai, [
        Array.isArray(e.value) ? (a(), n("ol", ni, [
          (a(!0), n(M, null, W(e.value, (E, R) => (a(), n("li", { key: R }, [
            b(k, {
              value: E,
              schema: e.schema?.items
            }, null, 8, ["value", "schema"])
          ]))), 128)),
          e.value.length ? g("", !0) : (a(), n("li", si, "Empty list"))
        ])) : l.value ? (a(), n("dl", oi, [
          (a(!0), n(M, null, W(u.value, (E) => (a(), n(M, { key: E }, [
            t("dt", null, d(E), 1),
            t("dd", null, [
              b(k, {
                value: p(Ft)(l.value, E),
                schema: e.schema?.properties?.[E]
              }, null, 8, ["value", "schema"])
            ])
          ], 64))), 128))
        ])) : (a(), n("span", ii, d(e.value === null || e.value === void 0 ? m.value : String(e.value)), 1))
      ]);
    };
  }
}), ui = { class: "value-list" }, di = ["aria-expanded", "onClick"], ri = ["title"], ci = ["title"], vi = ["title"], mi = {
  key: 1,
  class: "value-checks"
}, pi = ["title"], bi = {
  key: 1,
  class: "chip warn"
}, fi = {
  key: 2,
  class: "chip warn",
  "aria-label": "Context"
}, gi = {
  key: 2,
  class: "evidence"
}, hi = { class: "value-facts" }, yi = { "aria-label": "Verification" }, ki = { "aria-label": "Verification method" }, $i = { key: 0 }, xi = { "aria-label": "Completeness" }, wi = {
  key: 0,
  class: "muted"
}, Vi = {
  key: 1,
  class: "muted"
}, Pt = /* @__PURE__ */ G({
  __name: "ResultFields",
  props: {
    fields: {},
    pageRange: {}
  },
  setup(e) {
    const s = e, l = q(() => Oe(s.fields.map((f) => f.path))), u = L(), i = (f) => `${Math.round(f * 100)}%`, m = (f) => f !== null && typeof f == "object", h = (f) => Array.isArray(f) ? `${f.length} items` : m(f) ? `${Object.keys(f).length} properties` : f == null ? "—" : String(f), c = (f) => f >= 0.9 ? "high" : f >= 0.7 ? "mid" : "low", k = (f) => f.codes?.includes("missing_in_sections") ? "Not in the selected sections" + (s.pageRange ? " of the searched pages" : "") : "Not in the document", E = (f) => {
      const o = f.error?.details;
      return !!o && typeof o == "object" && "code" in o && o.code === "context_budget_exceeded";
    }, R = (f) => f.complete === !0 ? "Complete" : f.complete === !1 ? "Incomplete" : "Unknown", $ = (f) => !f.failed && (!f.verified || !f.missing && f.complete === !1 || !!f.codes?.includes("context_budget_partial")), y = (f) => f.failed ? E(f) ? "Context budget exceeded" : "Failed" : f.missing ? k(f) : h(f.value);
    return (f, o) => (a(), n("div", ui, [
      b(Re, { node: l.value }, {
        default: fe(({ index: r }) => [
          (a(!0), n(M, null, W([e.fields[r]], (N) => (a(), n("div", {
            key: N.path,
            class: J(["value-row", { open: u.value === N.path }])
          }, [
            t("button", {
              type: "button",
              class: "value-main",
              "aria-expanded": u.value === N.path,
              onClick: (F) => u.value = u.value === N.path ? void 0 : N.path
            }, [
              t("span", {
                class: "value-name",
                title: N.path
              }, d(N.name), 9, ri),
              !N.failed && !N.missing ? (a(), n("span", {
                key: 0,
                class: J(["confidence", c(N.confidence)]),
                title: `Confidence ${i(N.confidence)}`
              }, d(i(N.confidence)), 11, ci)) : g("", !0),
              t("span", {
                class: J(["value-text", { missing: N.missing }]),
                title: y(N)
              }, d(y(N)), 11, vi),
              $(N) ? (a(), n("span", mi, [
                N.verified ? g("", !0) : (a(), n("span", {
                  key: 0,
                  class: "chip warn",
                  title: N.reason
                }, [
                  b(p(B), { icon: "tabler:shield-question" }),
                  o[0] || (o[0] = U("Check", -1))
                ], 8, pi)),
                !N.missing && N.complete === !1 ? (a(), n("span", bi, "Incomplete")) : g("", !0),
                N.codes?.includes("context_budget_partial") ? (a(), n("span", fi, "Partial context")) : g("", !0)
              ])) : g("", !0),
              b(p(B), {
                icon: u.value === N.path ? "tabler:chevron-up" : "tabler:chevron-down",
                class: "value-caret"
              }, null, 8, ["icon"])
            ], 8, di),
            u.value === N.path && !N.failed && !N.missing && m(N.value) ? (a(), Y(He, {
              key: 0,
              class: "structured-value",
              value: N.value,
              schema: N.value_schema
            }, null, 8, ["value", "schema"])) : g("", !0),
            N.failed ? (a(), Y(Ot, {
              key: 1,
              error: N.error
            }, null, 8, ["error"])) : g("", !0),
            N.failed ? g("", !0) : H((a(), n("div", gi, [
              t("p", hi, [
                t("span", null, [
                  o[2] || (o[2] = t("span", { class: "fact-label" }, "Verification", -1)),
                  t("span", yi, [
                    U(d(N.verified ? "Verified" : "Not verified"), 1),
                    N.verification ? (a(), n(M, { key: 0 }, [
                      o[1] || (o[1] = U(" · ", -1)),
                      t("span", ki, d(p(Bt)(N.verification)), 1)
                    ], 64)) : g("", !0)
                  ])
                ]),
                N.missing ? g("", !0) : (a(), n("span", $i, [
                  o[3] || (o[3] = t("span", { class: "fact-label" }, "Completeness", -1)),
                  t("span", xi, d(R(N)), 1)
                ]))
              ]),
              (a(!0), n(M, null, W(N.evidence, (F, A) => (a(), n("blockquote", {
                key: A,
                class: J({ unfound: F.found === !1 })
              }, [
                t("p", null, "“" + d(F.quote) + "”", 1),
                t("cite", null, [
                  U(d(F.section), 1),
                  F.page !== void 0 && F.page !== null ? (a(), n(M, { key: 0 }, [
                    U(" · Page " + d(F.page), 1)
                  ], 64)) : g("", !0),
                  F.found === !1 ? (a(), n(M, { key: 1 }, [
                    U(" · not found word for word in the document")
                  ], 64)) : g("", !0)
                ])
              ], 2))), 128)),
              N.evidence.length ? g("", !0) : (a(), n("p", wi, "No evidence.")),
              N.reason || !N.verified && !N.failed ? (a(), n("p", Vi, d(N.reason || "No reason recorded"), 1)) : g("", !0)
            ], 512)), [
              [Ke, u.value === N.path]
            ])
          ], 2))), 128))
        ]),
        _: 1
      }, 8, ["node"])
    ]));
  }
}), Si = { class: "test" }, Ci = { class: "run-bar" }, Ei = { class: "run-input" }, qi = { class: "muted run-note" }, Ui = {
  key: 0,
  class: "empty"
}, Ni = {
  key: 1,
  class: "run-failed",
  role: "alert"
}, Ai = {
  key: 2,
  class: "eval-warning",
  role: "status"
}, Fi = { class: "block" }, Mi = { class: "block-head" }, Ri = { class: "muted push" }, Li = { class: "block steps" }, Bi = { class: "block-head" }, Oi = ["aria-expanded"], Pi = { class: "count" }, Ti = {
  key: 0,
  id: "steps-body",
  class: "timeline"
}, ji = { class: "tl-icon" }, Di = { class: "tl-main" }, Ii = { class: "tl-head" }, zi = { class: "muted push" }, Wi = { class: "tl-bar" }, Hi = { class: "muted" }, Gi = {
  key: 0,
  class: "tl-msg"
}, Ki = {
  key: 1,
  class: "chips"
}, Qi = /* @__PURE__ */ G({
  __name: "TestPanel",
  props: {
    result: {},
    retention: {},
    running: { type: Boolean },
    canRun: { type: Boolean }
  },
  emits: ["run"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = L(""), m = ($) => `${($ / 1e3).toFixed(1)}s`, h = q(() => Math.max(1, ...l.result?.trace.map(($) => $.duration_ms) ?? [1])), c = { read: { label: "Read document", icon: "tabler:file-text" }, highlight: { label: "Highlighter", icon: "tabler:highlight" } }, k = ($) => c[$]?.label ?? xe[$] ?? $, E = ($) => c[$]?.icon ?? it[$] ?? "tabler:point", R = L(!1);
    return ve(() => l.result?.run_id, () => {
      R.value = !!l.result?.trace.some(($) => $.status === "failed");
    }, { immediate: !0 }), ($, y) => (a(), n("div", Si, [
      t("section", Ci, [
        t("div", Ei, [
          b(Lt, {
            value: i.value,
            onSelect: y[0] || (y[0] = (f) => i.value = f)
          }, null, 8, ["value"])
        ]),
        b(p(ce), {
          label: e.running ? "Extracting…" : "Run extraction",
          loading: e.running,
          disabled: !i.value || e.running || !e.canRun,
          onClick: y[1] || (y[1] = (f) => u("run", i.value))
        }, null, 8, ["label", "loading", "disabled"]),
        t("p", qi, d(e.canRun ? "" : "Add fields in the Builder first. ") + "Processed documents and runs expire after " + d(e.retention) + ".", 1)
      ]),
      e.result ? g("", !0) : (a(), n("p", Ui, "No extraction results yet.")),
      e.result?.status === "failed" ? (a(), n("p", Ni, [
        b(p(B), { icon: "tabler:alert-triangle" }),
        U("The run stopped: " + d(e.result.error), 1)
      ])) : g("", !0),
      e.result?.status === "partial" ? (a(), n("p", Ai, [
        b(p(B), { icon: "tabler:alert-triangle" }),
        y[3] || (y[3] = U("Partial result · Some fields failed. Successful values are available below.", -1))
      ])) : g("", !0),
      e.result ? (a(), n(M, { key: 3 }, [
        t("section", Fi, [
          t("header", Mi, [
            y[4] || (y[4] = t("h2", { class: "block-title" }, "Values", -1)),
            t("span", Ri, [
              U(d(e.result.tokens.toLocaleString()) + " tokens · " + d(m(e.result.duration_ms)), 1),
              e.result.page_range ? (a(), n(M, { key: 0 }, [
                U(" · Pages " + d(e.result.page_range.first) + "–" + d(e.result.page_range.last), 1)
              ], 64)) : e.result.pages ? (a(), n(M, { key: 1 }, [
                U(" · " + d(e.result.pages) + " pages", 1)
              ], 64)) : g("", !0)
            ])
          ]),
          b(Pt, {
            fields: e.result.fields,
            "page-range": e.result.page_range
          }, null, 8, ["fields", "page-range"])
        ]),
        t("section", Li, [
          t("header", Bi, [
            t("button", {
              type: "button",
              class: "collapse",
              "aria-expanded": R.value,
              "aria-controls": "steps-body",
              onClick: y[2] || (y[2] = (f) => R.value = !R.value)
            }, [
              b(p(B), {
                icon: R.value ? "tabler:chevron-down" : "tabler:chevron-right"
              }, null, 8, ["icon"]),
              y[5] || (y[5] = t("h2", null, "Steps", -1)),
              t("span", Pi, d(e.result.trace.length), 1)
            ], 8, Oi)
          ]),
          R.value ? (a(), n("ol", Ti, [
            (a(!0), n(M, null, W(e.result.trace, (f, o) => (a(), n("li", {
              key: o,
              class: J(f.status)
            }, [
              t("span", ji, [
                b(p(B), {
                  icon: E(f.kind)
                }, null, 8, ["icon"])
              ]),
              t("div", Di, [
                t("div", Ii, [
                  t("strong", null, d(k(f.kind)), 1),
                  t("span", zi, d(m(f.duration_ms)), 1)
                ]),
                t("span", Wi, [
                  t("span", {
                    style: Be({ width: `${Math.max(4, f.duration_ms / h.value * 100)}%` })
                  }, null, 4)
                ]),
                t("p", Hi, [
                  U(d(f.scope), 1),
                  f.pages ? (a(), n(M, { key: 0 }, [
                    U(" · Pages " + d(f.pages.first) + "–" + d(f.pages.last), 1)
                  ], 64)) : g("", !0),
                  f.model ? (a(), n(M, { key: 1 }, [
                    U(" · " + d(f.model), 1)
                  ], 64)) : g("", !0),
                  U(" · " + d((f.input_tokens + f.output_tokens).toLocaleString()) + " tokens", 1)
                ]),
                f.message ? (a(), n("p", Gi, d(f.message), 1)) : g("", !0),
                f.queries?.length ? (a(), n("div", Ki, [
                  (a(!0), n(M, null, W(f.queries, (r) => (a(), n("span", {
                    key: r,
                    class: "chip"
                  }, d(r), 1))), 128))
                ])) : g("", !0)
              ])
            ], 2))), 128))
          ])) : g("", !0)
        ])
      ], 64)) : g("", !0)
    ]));
  }
});
function Ye(e, s = /* @__PURE__ */ new Date()) {
  const l = new Date(e);
  return l.toDateString() === s.toDateString() ? l.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" }) : l.getFullYear() === s.getFullYear() ? l.toLocaleString(void 0, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : l.toLocaleDateString(void 0, { year: "numeric", month: "short", day: "numeric" });
}
const Ji = { class: "evals" }, Yi = { class: "block eval-run" }, Xi = { class: "eval-run-main" }, Zi = { class: "block-title" }, _i = {
  key: 0,
  class: "eval-note"
}, eu = {
  key: 0,
  class: "eval-progress",
  role: "status"
}, tu = { class: "bar" }, lu = { class: "muted" }, au = { class: "stat-row" }, nu = { class: "stat" }, su = { class: "stat-label" }, ou = { class: "stat-value" }, iu = { class: "stat" }, uu = { class: "stat-value" }, du = { class: "stat-delta flat" }, ru = { class: "stat" }, cu = { class: "stat-value" }, vu = {
  key: 0,
  class: "stat-delta flat"
}, mu = { class: "stat" }, pu = { class: "stat-value" }, bu = {
  key: 0,
  class: "stat-delta flat"
}, fu = {
  key: 1,
  class: "block"
}, gu = { class: "result-list" }, hu = { class: "result-row" }, yu = ["aria-expanded", "onClick"], ku = {
  key: 0,
  class: "cell-state muted"
}, $u = ["data-error-kind", "title"], xu = {
  key: 0,
  class: "badge",
  "data-status": "partial"
}, wu = { class: "case-summary" }, Vu = { class: "case-accuracy" }, Su = { key: 0 }, Cu = {
  key: 0,
  class: "result-detail"
}, Eu = ["data-error-kind", "title"], qu = ["title"], Uu = { class: "cmp" }, Nu = ["title"], Au = { class: "cmp" }, Fu = ["title"], Mu = { class: "value-checks" }, Ru = {
  key: 0,
  class: "chip warn"
}, Lu = {
  key: 1,
  class: "chip",
  "aria-label": "Verification method"
}, Bu = { class: "muted case-meta" }, Ou = {
  key: 2,
  class: "block"
}, Pu = { class: "block-head" }, Tu = {
  key: 0,
  class: "compare-pick push"
}, ju = ["value"], Du = ["value"], Iu = {
  key: 0,
  class: "block-empty"
}, zu = {
  key: 1,
  class: "table-scroll"
}, Wu = { key: 0 }, Hu = { key: 1 }, Gu = ["title"], Ku = { class: "acc strong" }, Qu = { class: "bar" }, Ju = { class: "muted" }, Yu = {
  key: 0,
  class: "muted"
}, Xu = { key: 1 }, Zu = {
  key: 1,
  class: "muted"
}, _u = { class: "block" }, ed = { class: "block-head" }, td = { class: "count" }, ld = ["title"], ad = ["onUpdate:modelValue"], nd = ["onUpdate:modelValue"], sd = ["onUpdate:modelValue", "placeholder"], od = ["onUpdate:modelValue", "type"], id = {
  key: 0,
  class: "error",
  role: "alert"
}, ud = { class: "row" }, dd = {
  key: 1,
  class: "block-empty"
}, rd = {
  key: 2,
  class: "block-empty"
}, cd = {
  key: 3,
  class: "table-scroll"
}, vd = { class: "metric-table case-table" }, md = { class: "case-values" }, pd = ["title"], bd = ["title"], fd = { class: "num" }, gd = ["aria-label", "disabled", "onClick"], hd = {
  key: 3,
  class: "block"
}, yd = { class: "block-head" }, kd = { class: "count" }, $d = { class: "eval-history" }, xd = ["aria-current", "onClick"], wd = ["data-status"], Vd = { class: "muted" }, Sd = { class: "push" }, Cd = /* @__PURE__ */ G({
  __name: "EvalsPanel",
  props: {
    cases: {},
    addedCaseId: {},
    fields: {},
    evaluations: {},
    evaluation: {},
    revision: {},
    changed: { type: Boolean },
    saving: { type: Boolean },
    starting: { type: Boolean }
  },
  emits: ["add-case", "delete-case", "evaluate", "open"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = L(!1), m = L(""), h = L({}), c = L("");
    ve(() => l.addedCaseId, () => {
      i.value = !1, m.value = "", h.value = {};
    });
    function k(S, w) {
      return S.type === "number" ? Number(w) : S.type === "boolean" ? w === "true" : S.type === "list" || S.type === "object" ? JSON.parse(w) : w;
    }
    function E() {
      c.value = "";
      const S = {};
      try {
        for (const w of l.fields) {
          const V = String(h.value[Q(w)] ?? "").trim();
          V && Ut(S, Q(w), k(w, V));
        }
      } catch {
        c.value = 'Lists and objects need valid JSON, for example ["a","b"] or {"city":"Hamburg"}.';
        return;
      }
      u("add-case", { upload_id: m.value, expected: S });
    }
    const R = q(() => l.evaluations.find((S) => !Fe(S))), $ = q(() => l.evaluations.filter(Fe)), y = q(() => l.evaluation), f = q(() => ({ done: (y.value?.results ?? []).filter((w) => w.status !== "queued").length, total: y.value?.case_count ?? 0 })), o = L();
    ve(() => y.value?.id, () => {
      o.value = void 0;
    });
    const r = q(() => {
      if (!y.value) return;
      if (o.value) return $.value.find((w) => w.id === o.value);
      const S = $.value.findIndex((w) => w.id === y.value.id);
      return S >= 0 ? $.value[S + 1] : $.value[0];
    }), N = q(() => (y.value?.metrics ?? []).map((S) => ({ ...S, before: r.value?.metrics.find((w) => w.field === S.field) }))), F = q(() => Oe(l.fields.map(Q))), A = (S) => S.scores.length ? S.scores.reduce((w, V) => w + (V.failed ? 0 : V.score), 0) / S.scores.length : 0, P = (S) => {
      const w = S.scores.map(se);
      return { pass: w.filter((V) => V === "pass").length, partial: w.filter((V) => V === "partial").length, fail: w.filter((V) => V === "fail").length };
    }, K = L(), z = (S) => `${Math.round(S * 100)}%`, D = (S) => {
      const w = Math.round(S * 100);
      return `${w > 0 ? "+" : w < 0 ? "−" : "±"}${Math.abs(w)} pts`;
    }, O = (S) => Math.round(S * 100) > 0 ? "up" : Math.round(S * 100) < 0 ? "down" : "flat", re = (S) => S >= 6e4 ? `${Math.floor(S / 6e4)}m ${Math.round(S % 6e4 / 1e3)}s` : `${(S / 1e3).toFixed(1)}s`, ue = (S) => S == null || S === "" ? "—" : typeof S == "string" ? S : Array.isArray(S) && S.every((w) => typeof w != "object") ? S.join(", ") : JSON.stringify(S), te = (S) => S !== null && typeof S == "object" && !(Array.isArray(S) && S.every((w) => typeof w != "object")), se = (S) => S ? S.failed ? "fail" : S.score >= 0.999 ? "pass" : S.score > 0 ? "partial" : "fail" : "none", $e = (S) => (S.results ?? []).filter((w) => w.status === "completed").length, I = { queued: "Queued", running: "Running", completed: "Completed", partial: "Partial", failed: "Failed" };
    return (S, w) => (a(), n("div", Ji, [
      t("section", Yi, [
        t("div", Xi, [
          t("div", null, [
            t("h2", Zi, "Evaluate revision " + d(e.revision), 1),
            w[6] || (w[6] = t("p", { class: "muted" }, "Runs every case below with the saved configuration and scores each field against the expected value.", -1)),
            e.changed ? (a(), n("p", _i, [
              b(p(B), { icon: "tabler:info-circle" }),
              w[5] || (w[5] = U("Unsaved changes are not evaluated. Save first to measure them.", -1))
            ])) : g("", !0)
          ]),
          b(p(ce), {
            label: R.value ? "Evaluating…" : "Run all cases",
            loading: e.starting || !!R.value,
            disabled: !e.cases.length || !e.fields.length || !!R.value || e.starting,
            onClick: w[0] || (w[0] = (V) => u("evaluate"))
          }, null, 8, ["label", "loading", "disabled"])
        ]),
        y.value && !p(Fe)(y.value) ? (a(), n("div", eu, [
          t("span", tu, [
            t("span", {
              style: Be({ width: z(f.value.total ? f.value.done / f.value.total : 0) })
            }, null, 4)
          ]),
          t("span", lu, d(I[y.value.status]) + " · " + d(f.value.done) + " of " + d(f.value.total) + " cases", 1)
        ])) : g("", !0)
      ]),
      y.value && p(Fe)(y.value) ? (a(), n(M, { key: 0 }, [
        y.value.error ? (a(), n("p", {
          key: 0,
          class: J(y.value.status === "failed" ? "run-failed" : "eval-warning"),
          role: "alert"
        }, [
          b(p(B), { icon: "tabler:alert-triangle" }),
          U(d(y.value.error), 1)
        ], 2)) : g("", !0),
        t("div", au, [
          t("div", nu, [
            t("span", su, "Accuracy · revision " + d(y.value.config_revision), 1),
            t("span", ou, d(z(p(Ce)(y.value))), 1),
            r.value ? (a(), n("span", {
              key: 0,
              class: J(["stat-delta", O(p(Ce)(y.value) - p(Ce)(r.value))])
            }, d(D(p(Ce)(y.value) - p(Ce)(r.value))) + " vs revision " + d(r.value.config_revision), 3)) : g("", !0)
          ]),
          t("div", iu, [
            w[7] || (w[7] = t("span", { class: "stat-label" }, "Cases", -1)),
            t("span", uu, [
              U(d($e(y.value)), 1),
              t("small", null, " / " + d(y.value.case_count), 1)
            ]),
            t("span", du, d((y.value.results ?? []).filter((V) => V.status === "partial").length) + " partial · " + d((y.value.results ?? []).filter((V) => V.status === "failed").length) + " failed", 1)
          ]),
          t("div", ru, [
            w[8] || (w[8] = t("span", { class: "stat-label" }, "Tokens", -1)),
            t("span", cu, d(y.value.tokens.toLocaleString()), 1),
            r.value ? (a(), n("span", vu, d(r.value.tokens.toLocaleString()) + " before", 1)) : g("", !0)
          ]),
          t("div", mu, [
            w[9] || (w[9] = t("span", { class: "stat-label" }, "Model time", -1)),
            t("span", pu, d(re(y.value.duration_ms)), 1),
            r.value ? (a(), n("span", bu, d(re(r.value.duration_ms)) + " before", 1)) : g("", !0)
          ])
        ])
      ], 64)) : g("", !0),
      y.value?.results?.length ? (a(), n("section", fu, [
        w[14] || (w[14] = t("header", { class: "block-head" }, [
          t("h2", { class: "block-title" }, "Results by case")
        ], -1)),
        t("ul", gu, [
          (a(!0), n(M, null, W(y.value.results, (V) => (a(), n("li", {
            key: V.case_id,
            class: J({ active: K.value === V.case_id })
          }, [
            t("div", hu, [
              t("button", {
                type: "button",
                class: "case-toggle",
                "aria-expanded": K.value === V.case_id,
                onClick: (j) => K.value = K.value === V.case_id ? void 0 : V.case_id
              }, [
                b(p(B), {
                  icon: K.value === V.case_id ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                U(d(V.upload_name), 1)
              ], 8, yu),
              V.status === "queued" ? (a(), n("span", ku, [
                b(p(B), {
                  icon: "tabler:loader-2",
                  class: "spin"
                }),
                w[10] || (w[10] = U("Waiting", -1))
              ])) : V.status === "failed" ? (a(), n("span", {
                key: 1,
                class: "cell-state fail",
                "data-error-kind": V.error?.kind,
                title: V.error?.kind
              }, [
                b(p(B), { icon: "tabler:alert-triangle" }),
                U(d(V.error?.message), 1)
              ], 8, $u)) : (a(), n(M, { key: 2 }, [
                V.status === "partial" ? (a(), n("span", xu, "Partial")) : g("", !0),
                t("span", wu, [
                  t("strong", Vu, d(z(A(V))), 1),
                  t("span", null, d(P(V).pass) + " passed", 1),
                  P(V).partial ? (a(), n("span", Su, d(P(V).partial) + " partial", 1)) : g("", !0),
                  t("span", {
                    class: J({ fail: P(V).fail })
                  }, d(P(V).fail) + " failed", 3)
                ])
              ], 64))
            ]),
            K.value === V.case_id ? (a(), n("div", Cu, [
              V.error ? (a(), n("p", {
                key: 0,
                class: "muted",
                "data-error-kind": V.error.kind,
                title: V.error.kind
              }, d(V.error.message), 9, Eu)) : g("", !0),
              b(Re, {
                node: p(Oe)(V.scores.map((j) => j.field))
              }, {
                default: fe(({ index: j }) => [
                  (a(!0), n(M, null, W([V.scores[j]], (T) => (a(), n("dl", {
                    key: T.field,
                    class: "compare"
                  }, [
                    t("dt", {
                      title: T.field
                    }, d(T.field.split(".").at(-1)), 9, qu),
                    t("dd", null, [
                      t("div", Uu, [
                        w[11] || (w[11] = t("span", { class: "cmp-label" }, "Expected", -1)),
                        te(T.expected) ? (a(), Y(He, {
                          key: 0,
                          value: T.expected
                        }, null, 8, ["value"])) : (a(), n("span", {
                          key: 1,
                          class: "cmp-text",
                          title: ue(T.expected)
                        }, d(ue(T.expected)), 9, Nu))
                      ]),
                      t("div", Au, [
                        w[12] || (w[12] = t("span", { class: "cmp-label" }, "Extracted", -1)),
                        T.failed ? (a(), Y(Ot, {
                          key: 0,
                          error: T.error
                        }, null, 8, ["error"])) : te(T.value) ? (a(), Y(He, {
                          key: 1,
                          value: T.value
                        }, null, 8, ["value"])) : (a(), n("span", {
                          key: 2,
                          class: "cmp-text",
                          title: ue(T.value)
                        }, d(ue(T.value)), 9, Fu))
                      ]),
                      t("span", Mu, [
                        t("span", {
                          class: J(["cell", se(T)])
                        }, d(T.failed ? "Failed" : z(T.score)), 3),
                        !T.failed && !T.verified ? (a(), n("span", Ru, [
                          b(p(B), { icon: "tabler:shield-question" }),
                          w[13] || (w[13] = U("Unverified", -1))
                        ])) : g("", !0),
                        T.verification ? (a(), n("span", Lu, d(p(Bt)(T.verification)), 1)) : g("", !0)
                      ])
                    ])
                  ]))), 128))
                ]),
                _: 2
              }, 1032, ["node"]),
              t("p", Bu, d(V.tokens.toLocaleString()) + " tokens · " + d(re(V.duration_ms)), 1)
            ])) : g("", !0)
          ], 2))), 128))
        ])
      ])) : g("", !0),
      y.value && p(Fe)(y.value) ? (a(), n("section", Ou, [
        t("header", Pu, [
          w[16] || (w[16] = t("h2", { class: "block-title" }, "Field accuracy", -1)),
          $.value.length > 1 ? (a(), n("label", Tu, [
            w[15] || (w[15] = t("span", { class: "muted" }, "Compare with", -1)),
            t("select", {
              value: r.value?.id,
              "aria-label": "Baseline evaluation",
              onChange: w[1] || (w[1] = (V) => o.value = V.target.value)
            }, [
              (a(!0), n(M, null, W($.value.filter((V) => V.id !== y.value.id), (V) => (a(), n("option", {
                key: V.id,
                value: V.id
              }, "Revision " + d(V.config_revision) + " · " + d(p(Ye)(V.created_at)), 9, Du))), 128))
            ], 40, ju)
          ])) : g("", !0)
        ]),
        N.value.length ? (a(), n("div", zu, [
          t("table", {
            class: J(["metric-table accuracy-table", { comparing: !!r.value }])
          }, [
            t("thead", null, [
              t("tr", null, [
                w[17] || (w[17] = t("th", null, "Field", -1)),
                w[18] || (w[18] = t("th", null, "Accuracy", -1)),
                w[19] || (w[19] = t("th", null, "Verified", -1)),
                r.value ? (a(), n("th", Wu, "Revision " + d(r.value.config_revision), 1)) : g("", !0),
                r.value ? (a(), n("th", Hu, "Change")) : g("", !0)
              ])
            ]),
            t("tbody", null, [
              (a(!0), n(M, null, W(N.value, (V) => (a(), n("tr", {
                key: V.field
              }, [
                t("td", {
                  class: "field-name",
                  title: V.field
                }, d(V.field), 9, Gu),
                t("td", null, [
                  t("span", Ku, [
                    t("span", Qu, [
                      t("span", {
                        style: Be({ width: z(V.accuracy) })
                      }, null, 4)
                    ]),
                    U(d(z(V.accuracy)), 1)
                  ])
                ]),
                t("td", Ju, d(z(V.verified)), 1),
                r.value ? (a(), n("td", Yu, d(V.before ? z(V.before.accuracy) : "—"), 1)) : g("", !0),
                r.value ? (a(), n("td", Xu, [
                  V.before ? (a(), n("span", {
                    key: 0,
                    class: J(["trend", O(V.accuracy - V.before.accuracy)])
                  }, [
                    b(p(B), {
                      icon: O(V.accuracy - V.before.accuracy) === "up" ? "tabler:trending-up" : O(V.accuracy - V.before.accuracy) === "down" ? "tabler:trending-down" : "tabler:minus"
                    }, null, 8, ["icon"]),
                    U(d(D(V.accuracy - V.before.accuracy)), 1)
                  ], 2)) : (a(), n("span", Zu, "New field"))
                ])) : g("", !0)
              ]))), 128))
            ])
          ], 2)
        ])) : (a(), n("p", Iu, "No case completed, so there is no accuracy to show."))
      ])) : g("", !0),
      t("section", _u, [
        t("header", ed, [
          w[20] || (w[20] = t("h2", { class: "block-title" }, "Cases", -1)),
          t("span", td, d(e.cases.length), 1),
          b(p(ce), {
            label: "Add case",
            size: "small",
            severity: "secondary",
            class: "push",
            disabled: !e.fields.length,
            onClick: w[2] || (w[2] = (V) => i.value = !i.value)
          }, null, 8, ["disabled"])
        ]),
        i.value ? (a(), n("form", {
          key: 0,
          class: "case-form",
          onSubmit: be(E, ["prevent"])
        }, [
          t("label", null, [
            w[21] || (w[21] = U("Document", -1)),
            b(Lt, {
              value: m.value,
              onSelect: w[3] || (w[3] = (V) => {
                m.value = V;
              })
            }, null, 8, ["value"])
          ]),
          w[24] || (w[24] = t("p", { class: "muted" }, "Enter what the document states. Leave a field blank when the document does not state it; the case then expects Docscout to report it missing.", -1)),
          b(Re, { node: F.value }, {
            default: fe(({ index: V }) => [
              (a(!0), n(M, null, W([e.fields[V]], (j) => (a(), n("label", {
                key: p(Q)(j)
              }, [
                t("span", {
                  class: "mono",
                  title: p(Q)(j)
                }, d(j.name), 9, ld),
                j.type === "boolean" ? H((a(), n("select", {
                  key: 0,
                  "onUpdate:modelValue": (T) => h.value[p(Q)(j)] = T
                }, [...w[22] || (w[22] = [
                  t("option", { value: "" }, "Not stated", -1),
                  t("option", { value: "true" }, "Yes", -1),
                  t("option", { value: "false" }, "No", -1)
                ])], 8, ad)), [
                  [Ge, h.value[p(Q)(j)]]
                ]) : j.type === "enum" ? H((a(), n("select", {
                  key: 1,
                  "onUpdate:modelValue": (T) => h.value[p(Q)(j)] = T
                }, [
                  w[23] || (w[23] = t("option", { value: "" }, "Not stated", -1)),
                  (a(!0), n(M, null, W(j.enum_values, (T) => (a(), n("option", { key: T }, d(T), 1))), 128))
                ], 8, nd)), [
                  [Ge, h.value[p(Q)(j)]]
                ]) : j.type === "object" || j.type === "list" ? H((a(), n("textarea", {
                  key: 2,
                  "onUpdate:modelValue": (T) => h.value[p(Q)(j)] = T,
                  rows: "2",
                  placeholder: j.type === "list" ? '["first", "second"]' : '{"key": "value"}'
                }, null, 8, sd)), [
                  [ee, h.value[p(Q)(j)]]
                ]) : H((a(), n("input", {
                  key: 3,
                  "onUpdate:modelValue": (T) => h.value[p(Q)(j)] = T,
                  type: j.type === "number" ? "number" : j.type === "date" ? "date" : "text",
                  placeholder: "Not stated"
                }, null, 8, od)), [
                  [rl, h.value[p(Q)(j)]]
                ])
              ]))), 128))
            ]),
            _: 1
          }, 8, ["node"]),
          c.value ? (a(), n("p", id, d(c.value), 1)) : g("", !0),
          t("div", ud, [
            b(p(ce), {
              label: "Save case",
              size: "small",
              type: "submit",
              disabled: !m.value,
              loading: e.saving
            }, null, 8, ["disabled", "loading"]),
            b(p(ce), {
              label: "Cancel",
              size: "small",
              severity: "secondary",
              text: "",
              onClick: w[4] || (w[4] = (V) => i.value = !1)
            })
          ])
        ], 32)) : g("", !0),
        e.fields.length ? !e.cases.length && !i.value ? (a(), n("p", rd, "No cases yet. Add a document with the values you expect, then run all cases to measure this configuration.")) : e.cases.length ? (a(), n("div", cd, [
          t("table", vd, [
            w[25] || (w[25] = t("thead", null, [
              t("tr", null, [
                t("th", null, "Document"),
                t("th", null, "Expected values"),
                t("th")
              ])
            ], -1)),
            t("tbody", null, [
              (a(!0), n(M, null, W(e.cases, (V) => (a(), n("tr", {
                key: V.id
              }, [
                t("td", null, [
                  b(p(B), {
                    icon: "tabler:file-text",
                    class: "muted"
                  }),
                  U(" " + d(V.upload_name), 1)
                ]),
                t("td", null, [
                  t("div", md, [
                    b(Re, { node: F.value }, {
                      default: fe(({ index: j }) => [
                        (a(!0), n(M, null, W([p(Ft)(V.expected, p(Q)(e.fields[j]))], (T) => (a(), n("div", {
                          key: j,
                          class: "case-value"
                        }, [
                          t("strong", {
                            title: p(Q)(e.fields[j])
                          }, d(e.fields[j].name), 9, pd),
                          te(T) ? (a(), Y(He, {
                            key: 0,
                            value: T
                          }, null, 8, ["value"])) : (a(), n("span", {
                            key: 1,
                            class: J(["case-text", { muted: T === void 0 }]),
                            title: T === void 0 ? "Not stated" : ue(T)
                          }, d(T === void 0 ? "Not stated" : ue(T)), 11, bd))
                        ]))), 128))
                      ]),
                      _: 2
                    }, 1032, ["node"])
                  ])
                ]),
                t("td", fd, [
                  t("button", {
                    type: "button",
                    class: "kx-iconbtn kx-focus-outline",
                    "aria-label": `Remove case ${V.upload_name}`,
                    disabled: e.saving,
                    onClick: (j) => u("delete-case", V.id)
                  }, [
                    b(p(B), { icon: "tabler:trash" })
                  ], 8, gd)
                ])
              ]))), 128))
            ])
          ])
        ])) : g("", !0) : (a(), n("p", dd, "Add a field in the Builder, then add documents with the values you expect."))
      ]),
      e.evaluations.length ? (a(), n("section", hd, [
        t("header", yd, [
          w[26] || (w[26] = t("h2", { class: "block-title" }, "History", -1)),
          t("span", kd, d(e.evaluations.length), 1)
        ]),
        t("ul", $d, [
          (a(!0), n(M, null, W(e.evaluations, (V) => (a(), n("li", {
            key: V.id
          }, [
            t("button", {
              type: "button",
              class: J({ active: y.value?.id === V.id }),
              "aria-current": y.value?.id === V.id,
              onClick: (j) => u("open", V.id)
            }, [
              t("span", {
                class: "badge",
                "data-status": V.status
              }, d(I[V.status]), 9, wd),
              t("span", null, "Revision " + d(V.config_revision), 1),
              t("span", Vd, d(p(Ye)(V.created_at)), 1),
              t("strong", Sd, d(V.status === "completed" || V.status === "partial" ? z(p(Ce)(V)) : "—"), 1)
            ], 10, xd)
          ]))), 128))
        ])
      ])) : g("", !0)
    ]));
  }
}), Ed = { class: "section-head" }, qd = { class: "muted" }, Ud = {
  key: 0,
  class: "empty"
}, Nd = {
  key: 1,
  class: "table-scroll"
}, Ad = { class: "metric-table runs-table" }, Fd = ["aria-label", "aria-expanded", "onClick"], Md = { class: "caller" }, Rd = {
  key: 0,
  class: "muted"
}, Ld = ["data-status"], Bd = {
  class: "num",
  "data-label": "Time"
}, Od = {
  class: "num",
  "data-label": "Tokens"
}, Pd = {
  class: "muted",
  "data-label": "Expires"
}, Td = {
  key: 0,
  class: "result-detail"
}, jd = { colspan: "6" }, Dd = /* @__PURE__ */ G({
  __name: "RunsPanel",
  props: {
    runs: {},
    retention: {}
  },
  setup(e) {
    const s = L(), l = { ui: { label: "Test tab", icon: "tabler:player-play" }, agent: { label: "Agent", icon: "tabler:robot" }, eval: { label: "Evaluation", icon: "tabler:chart-bar" }, workflow: { label: "Workflow", icon: "tabler:route" } };
    return (u, i) => (a(), n(M, null, [
      t("div", Ed, [
        i[0] || (i[0] = t("h2", null, "Recent runs", -1)),
        t("span", qd, "Runs expire after " + d(e.retention), 1)
      ]),
      e.runs.length ? (a(), n("div", Nd, [
        t("table", Ad, [
          i[1] || (i[1] = t("thead", null, [
            t("tr", null, [
              t("th", null, "Started"),
              t("th", null, "From"),
              t("th", null, "Status"),
              t("th", { class: "num" }, "Time"),
              t("th", { class: "num" }, "Tokens"),
              t("th", null, "Expires")
            ])
          ], -1)),
          t("tbody", null, [
            (a(!0), n(M, null, W(e.runs, (m) => (a(), n(M, {
              key: m.id
            }, [
              t("tr", null, [
                t("td", null, [
                  t("button", {
                    type: "button",
                    class: "case-toggle",
                    "aria-label": `Show values for run ${m.id}`,
                    "aria-expanded": s.value === m.id,
                    onClick: (h) => s.value = s.value === m.id ? void 0 : m.id
                  }, [
                    b(p(B), {
                      icon: s.value === m.id ? "tabler:chevron-down" : "tabler:chevron-right"
                    }, null, 8, ["icon"]),
                    U(d(p(Ye)(m.created_at)), 1)
                  ], 8, Fd)
                ]),
                t("td", null, [
                  t("span", Md, [
                    b(p(B), {
                      icon: l[m.caller].icon
                    }, null, 8, ["icon"]),
                    U(d(l[m.caller].label), 1)
                  ]),
                  m.result.page_range ? (a(), n("span", Rd, " · Pages " + d(m.result.page_range.first) + "–" + d(m.result.page_range.last), 1)) : g("", !0)
                ]),
                t("td", null, [
                  t("span", {
                    class: "badge",
                    "data-status": m.status
                  }, d(m.status === "completed" ? "Completed" : m.status === "partial" ? "Partial" : "Failed"), 9, Ld)
                ]),
                t("td", Bd, d((m.duration_ms / 1e3).toFixed(1)) + "s", 1),
                t("td", Od, d(Number(m.tokens).toLocaleString()), 1),
                t("td", Pd, d(p(Ye)(m.expires_at)), 1)
              ]),
              s.value === m.id ? (a(), n("tr", Td, [
                t("td", jd, [
                  b(Pt, {
                    fields: m.result.fields,
                    "page-range": m.result.page_range
                  }, null, 8, ["fields", "page-range"])
                ])
              ])) : g("", !0)
            ], 64))), 128))
          ])
        ])
      ])) : (a(), n("p", Ud, "No runs yet. Runs from the Test tab, agents, evaluations and Workflows appear here."))
    ], 64));
  }
}), Id = {
  key: 0,
  role: "alert",
  class: "error banner"
}, zd = /* @__PURE__ */ G({
  __name: "SharePopup",
  props: {
    id: {},
    title: {}
  },
  emits: ["close"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = L(), m = L("");
    return Ue(async () => {
      try {
        await Ze("kickside-share", { timeoutMs: 8e3 });
      } catch (k) {
        m.value = `Sharing is unavailable: ${k instanceof Error ? k.message : String(k)}`;
        return;
      }
      const h = document.createElement("kickside-share"), c = encodeURIComponent(l.id);
      h.setAttribute("config", JSON.stringify({ resource_id: l.id, title: l.title, access_url: `/api/v1/component-access/grants/${c}`, share_url: `/api/v1/component-access/share/${c}` })), h.style.display = "block", h.addEventListener("close", () => u("close")), i.value?.appendChild(h);
    }), (h, c) => (a(), n("div", {
      ref_key: "host",
      ref: i
    }, [
      m.value ? (a(), n("p", Id, d(m.value), 1)) : g("", !0)
    ], 512));
  }
}), Wd = { class: "docscout" }, Hd = { class: "toolbar" }, Gd = { class: "toolbar-lead" }, Kd = { class: "crumb-row" }, Qd = { class: "crumb" }, Jd = {
  class: "tabs",
  role: "tablist",
  "aria-label": "Docscout"
}, Yd = ["id", "aria-selected", "aria-controls", "onClick"], Xd = { class: "toolbar-side" }, Zd = { class: "stats" }, _d = ["title"], er = {
  key: 2,
  class: "unsaved"
}, tr = {
  key: 0,
  class: "banner row wrap",
  role: "status"
}, lr = {
  key: 1,
  role: "alert",
  class: "error banner"
}, ar = {
  key: 3,
  id: "panel-Builder",
  role: "tabpanel",
  "aria-labelledby": "tab-Builder",
  class: "builder-body"
}, nr = ["id", "aria-labelledby"], sr = /* @__PURE__ */ G({
  __name: "DocscoutPage",
  props: {
    snapshot: {},
    addedCaseId: {},
    result: { default: null },
    evaluations: { default: () => [] },
    evaluation: {},
    saving: { type: Boolean },
    running: { type: Boolean },
    starting: { type: Boolean },
    error: {},
    back: { type: Boolean }
  },
  emits: ["save", "add-case", "delete-case", "back", "run", "evaluate", "open-evaluation"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = L(), m = L(!1), h = L("Builder"), c = L($t()), k = L(""), E = L(""), R = q(() => l.snapshot.can_edit ? ["Builder", "Test", "Evals", "Runs"] : ["Test", "Runs"]);
    ve(h, () => {
      i.value && (i.value.scrollTop = 0);
    }, { flush: "post" });
    const $ = L(), y = L(), f = q(() => l.snapshot.can_edit && $.value !== l.snapshot.expected_revision), o = q(() => f.value && y.value !== l.snapshot.expected_revision);
    function r(z) {
      return k.value === z.title && E.value === (z.description ?? "") && Al(c.value, z.config);
    }
    function N() {
      const z = l.snapshot;
      c.value = structuredClone(lt(z.config ?? $t())), k.value = z.title, E.value = z.description ?? "", $.value = z.expected_revision, y.value = void 0;
    }
    ve(() => l.snapshot, (z, D) => {
      R.value.includes(h.value) || (h.value = R.value[0]), !(D && z.id === D.id && z.can_edit && D.can_edit && !r(D) && !r(z)) && N();
    }, { immediate: !0 });
    const F = q(() => l.snapshot.can_edit && !r(l.snapshot)), A = q(() => Nl(c.value)), P = q(() => Object.keys(xe).filter((z) => Qe(c.value, z)).length);
    function K() {
      u("save", { title: k.value, description: E.value, config: structuredClone(lt(c.value)), expected_revision: $.value });
    }
    return (z, D) => (a(), n("main", Wd, [
      t("div", Hd, [
        t("div", Gd, [
          t("span", Kd, [
            e.back ? (a(), n("button", {
              key: 0,
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": "All extractors",
              title: "All extractors",
              onClick: D[0] || (D[0] = (O) => u("back"))
            }, [
              b(p(B), { icon: "tabler:arrow-left" })
            ])) : g("", !0),
            t("span", Qd, d(e.snapshot.title), 1)
          ]),
          t("nav", Jd, [
            (a(!0), n(M, null, W(R.value, (O) => (a(), n("button", {
              id: `tab-${O}`,
              key: O,
              role: "tab",
              "aria-selected": h.value === O,
              "aria-controls": `panel-${O}`,
              onClick: (re) => h.value = O
            }, d(O), 9, Yd))), 128))
          ])
        ]),
        t("div", Xd, [
          e.snapshot.can_share ? (a(), Y(p(ce), {
            key: 0,
            severity: "secondary",
            outlined: "",
            size: "small",
            "aria-label": "Share",
            onClick: D[1] || (D[1] = (O) => m.value = !0)
          }, {
            default: fe(() => [
              b(p(B), { icon: "tabler:share" }),
              D[11] || (D[11] = t("span", { class: "btn-label" }, "Share", -1))
            ]),
            _: 1
          })) : g("", !0),
          t("span", Zd, [
            U(d(e.snapshot.field_count) + " " + d(e.snapshot.field_count === 1 ? "field" : "fields"), 1),
            e.snapshot.can_edit ? (a(), n(M, { key: 0 }, [
              U(" · " + d(P.value) + " steps · revision " + d(e.snapshot.expected_revision), 1)
            ], 64)) : (a(), n(M, { key: 1 }, [
              U(" · Read access")
            ], 64))
          ]),
          e.snapshot.can_edit ? (a(), n(M, { key: 1 }, [
            f.value && !o.value ? (a(), Y(p(ce), {
              key: 0,
              label: "Reload saved",
              severity: "secondary",
              size: "small",
              onClick: N
            })) : g("", !0),
            A.value ? (a(), n("span", {
              key: 1,
              class: "invalid",
              role: "alert",
              title: A.value
            }, [
              b(p(B), { icon: "tabler:alert-circle" }),
              U(d(A.value), 1)
            ], 8, _d)) : F.value ? (a(), n("span", er, "Unsaved")) : g("", !0),
            b(p(ce), {
              label: "Save",
              size: "small",
              loading: e.saving,
              disabled: !F.value || !!A.value || !k.value.trim(),
              onClick: K
            }, null, 8, ["loading", "disabled"])
          ], 64)) : g("", !0)
        ])
      ]),
      o.value ? (a(), n("div", tr, [
        t("span", null, "Saved configuration changed to revision " + d(e.snapshot.expected_revision) + ". Your edits are kept.", 1),
        b(p(ce), {
          label: "Reload saved",
          severity: "secondary",
          size: "small",
          onClick: N
        }),
        b(p(ce), {
          label: "Keep editing",
          severity: "secondary",
          text: "",
          size: "small",
          onClick: D[2] || (D[2] = (O) => y.value = e.snapshot.expected_revision)
        })
      ])) : g("", !0),
      e.error ? (a(), n("p", lr, d(e.error), 1)) : g("", !0),
      m.value ? (a(), Y(zd, {
        key: 2,
        id: e.snapshot.id,
        title: e.snapshot.title,
        onClose: D[3] || (D[3] = (O) => m.value = !1)
      }, null, 8, ["id", "title"])) : g("", !0),
      h.value === "Builder" && e.snapshot.can_edit ? (a(), n("div", ar, [
        b(Xo, {
          title: k.value,
          "onUpdate:title": D[4] || (D[4] = (O) => k.value = O),
          description: E.value,
          "onUpdate:description": D[5] || (D[5] = (O) => E.value = O),
          config: c.value,
          retention: e.snapshot.retention,
          result: e.result
        }, null, 8, ["title", "description", "config", "retention", "result"])
      ])) : (a(), n("div", {
        key: 4,
        ref_key: "body",
        ref: i,
        class: "page-body"
      }, [
        t("div", {
          id: `panel-${h.value}`,
          role: "tabpanel",
          "aria-labelledby": `tab-${h.value}`,
          class: "panel"
        }, [
          h.value === "Test" ? (a(), Y(Qi, {
            key: 0,
            result: e.result,
            retention: e.snapshot.retention,
            running: e.running,
            "can-run": e.snapshot.field_count > 0,
            onRun: D[6] || (D[6] = (O) => u("run", O))
          }, null, 8, ["result", "retention", "running", "can-run"])) : g("", !0),
          h.value === "Evals" && e.snapshot.can_edit ? (a(), Y(Cd, {
            key: 1,
            cases: e.snapshot.cases,
            "added-case-id": e.addedCaseId,
            fields: e.snapshot.config.fields,
            evaluations: e.evaluations,
            evaluation: e.evaluation,
            revision: e.snapshot.expected_revision,
            changed: F.value,
            saving: e.saving,
            starting: e.starting,
            onAddCase: D[7] || (D[7] = (O) => u("add-case", O)),
            onDeleteCase: D[8] || (D[8] = (O) => u("delete-case", O)),
            onEvaluate: D[9] || (D[9] = (O) => u("evaluate")),
            onOpen: D[10] || (D[10] = (O) => u("open-evaluation", O))
          }, null, 8, ["cases", "added-case-id", "fields", "evaluations", "evaluation", "revision", "changed", "saving", "starting"])) : g("", !0),
          h.value === "Runs" ? (a(), Y(Dd, {
            key: 2,
            runs: e.snapshot.runs,
            retention: e.snapshot.retention
          }, null, 8, ["runs", "retention"])) : g("", !0)
        ], 8, nr)
      ], 512))
    ]));
  }
}), or = {
  key: 1,
  class: "error pad-page",
  role: "alert"
}, ir = {
  key: 2,
  class: "empty pad-page",
  role: "status"
}, mr = /* @__PURE__ */ G({
  __name: "Extractor",
  props: {
    id: {},
    back: { type: Boolean }
  },
  emits: ["back"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = L(), m = L(""), h = L(!1), c = L(!1), k = L(!1), E = L(), R = L(null), $ = L([]), y = L();
    let f = [], o = 0, r = 0, N = 0, F;
    const A = (I) => I instanceof Error ? I.message : String(I), P = (I) => I === o;
    async function K(I, S) {
      const w = ++N;
      S && (F = S);
      const V = () => P(I) && w === N;
      try {
        const j = l.id, T = await he.evaluations(j);
        if (!V()) return;
        $.value = T;
        const ge = F ?? T[0]?.id;
        if (ge) {
          const Te = await he.evaluation(j, ge);
          if (!V() || Te.id !== (F ?? ge)) return;
          y.value = Te;
        }
      } catch (j) {
        V() && (m.value = A(j));
      }
    }
    async function z(I) {
      const S = ++r, w = () => P(I) && S === r;
      if (!l.id) {
        m.value = "No extractor selected.";
        return;
      }
      try {
        const V = await he.get(l.id);
        if (!w()) return;
        i.value = V, m.value = "", V.can_edit && await K(I);
      } catch (V) {
        w() && (m.value = A(V));
      }
    }
    ve(() => l.id, (I, S) => {
      o++, F = void 0, f.forEach((V) => V()), f = [], E.value = void 0, i.value = void 0, R.value = null, $.value = [], y.value = void 0, m.value = "";
      const w = o;
      l.id && (f = [yt(`component.${l.id}`, () => z(w)), yt(`docscout.runs.${l.id}`, () => z(w))]), S !== void 0 && z(w);
    }, { immediate: !0 }), fl(() => z(o)), St(() => {
      o++, f.forEach((I) => I());
    });
    async function D(I) {
      const S = o;
      h.value = !0, m.value = "";
      try {
        const w = await I();
        if (P(S))
          return await z(S), w;
      } catch (w) {
        P(S) && (m.value = A(w));
      } finally {
        h.value = !1;
      }
    }
    const O = (I) => D(() => he.update(l.id, I));
    async function re(I) {
      const S = o, w = await D(() => he.addCase(l.id, I));
      w && P(S) && (E.value = w.id);
    }
    const ue = (I) => D(() => he.deleteCase(l.id, I));
    async function te(I) {
      const S = o;
      c.value = !0, m.value = "";
      try {
        const w = await he.run(l.id, I);
        P(S) && (R.value = w, await z(S));
      } catch (w) {
        if (P(S)) {
          const V = w?.response?.data?.error;
          m.value = i.value?.config?.stages.extract.reads === "pages" && V ? V : A(w);
        }
      } finally {
        c.value = !1;
      }
    }
    async function se() {
      const I = o;
      k.value = !0, m.value = "";
      try {
        const { eval_id: S } = await he.evaluate(l.id);
        P(I) && await K(I, S);
      } catch (S) {
        P(I) && (m.value = A(S));
      } finally {
        k.value = !1;
      }
    }
    function $e(I) {
      K(o, I);
    }
    return (I, S) => i.value ? (a(), Y(sr, {
      key: 0,
      snapshot: i.value,
      "added-case-id": E.value,
      saving: h.value,
      running: c.value,
      starting: k.value,
      result: R.value,
      evaluations: $.value,
      evaluation: y.value,
      error: m.value,
      back: e.back,
      onBack: S[0] || (S[0] = (w) => u("back")),
      onRun: te,
      onSave: O,
      onAddCase: re,
      onDeleteCase: ue,
      onEvaluate: se,
      onOpenEvaluation: $e
    }, null, 8, ["snapshot", "added-case-id", "saving", "running", "starting", "result", "evaluations", "evaluation", "error", "back"])) : m.value ? (a(), n("p", or, d(m.value), 1)) : (a(), n("p", ir, "Loading Docscout…"));
  }
});
export {
  mr as _,
  Ye as w
};
