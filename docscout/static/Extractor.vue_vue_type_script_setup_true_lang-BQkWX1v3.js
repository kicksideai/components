import { defineComponent as K, useModel as Le, openBlock as a, createElementBlock as n, withModifiers as be, createElementVNode as t, mergeModels as Xe, computed as N, withKeys as Ue, unref as p, normalizeClass as X, createVNode as f, toDisplayString as d, Fragment as F, renderList as H, createCommentVNode as g, createTextVNode as A, createBlock as J, ref as R, toRaw as lt, useId as ke, watch as me, withDirectives as G, vModelText as ee, vModelSelect as Ge, resolveComponent as ot, renderSlot as Fe, withCtx as ve, mergeProps as gt, vShow as Ke, onMounted as qe, nextTick as Ee, normalizeStyle as Oe, onBeforeUnmount as St, createSlots as rl, vModelDynamic as cl } from "vue";
import { B as vl, L as ml, d as ze, v as Ae, e as pl, U as fl, I as ht, c as bl, g as Ct, b as gl } from "./wc-runtime-CBjtO5xN.js";
import { loadByTagName as Ze, on as yt } from "@wippy-fe/proxy";
import { i as Qe, f as Et, t as at, a as xe, b as it, d as hl, m as Ut, e as Q, M as Be, g as qt, h as Nt, j as nt, k as yl, l as kl, o as $l, p as xl, q as wl, r as At, u as Vl, v as Sl, w as Cl, x as El, y as kt, z as Ul, A as et, B as ql, C as Pe, D as Nl, E as Mt, s as ce, n as $t, F as Al, G as Ml, c as he } from "./index-c2UiBMav.js";
import { Icon as L } from "@iconify/vue";
/*! SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 */
var Fl = vl.extend({
  name: "focustrap-directive"
}), Bl = pl.extend({
  style: Fl
});
function Te(e) {
  "@babel/helpers - typeof";
  return Te = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(s) {
    return typeof s;
  } : function(s) {
    return s && typeof Symbol == "function" && s.constructor === Symbol && s !== Symbol.prototype ? "symbol" : typeof s;
  }, Te(e);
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
  var s = Ol(e, "string");
  return Te(s) == "symbol" ? s : s + "";
}
function Ol(e, s) {
  if (Te(e) != "object" || !e) return e;
  var l = e[Symbol.toPrimitive];
  if (l !== void 0) {
    var u = l.call(e, s);
    if (Te(u) != "object") return u;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (s === "string" ? String : Number)(e);
}
var Pl = Bl.extend("focustrap", {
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
      var u = this, i = l.value || {}, m = i.onFocusIn, b = i.onFocusOut;
      s.$_pfocustrap_mutationobserver = new MutationObserver(function(r) {
        r.forEach(function(y) {
          if (y.type === "childList" && !s.contains(document.activeElement)) {
            var q = function(w) {
              var h = ht(w) ? ht(w, u.getComputedSelector(s.$_pfocustrap_focusableselector)) ? w : Ae(s, u.getComputedSelector(s.$_pfocustrap_focusableselector)) : Ae(w);
              return bl(h) ? h : w.nextSibling && q(w.nextSibling);
            };
            ze(q(y.nextSibling));
          }
        });
      }), s.$_pfocustrap_mutationobserver.disconnect(), s.$_pfocustrap_mutationobserver.observe(s, {
        childList: !0
      }), s.$_pfocustrap_focusinlistener = function(r) {
        return m && m(r);
      }, s.$_pfocustrap_focusoutlistener = function(r) {
        return b && b(r);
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
      var u = l.value || {}, i = u.autoFocusSelector, m = i === void 0 ? "" : i, b = u.firstFocusableSelector, r = b === void 0 ? "" : b, y = u.autoFocus, q = y === void 0 ? !1 : y, B = Ae(s, "[autofocus]".concat(this.getComputedSelector(m)));
      q && !B && (B = Ae(s, this.getComputedSelector(r))), ze(B);
    },
    onFirstHiddenElementFocus: function(s) {
      var l, u = s.currentTarget, i = s.relatedTarget, m = i === u.$_pfocustrap_lasthiddenfocusableelement || !((l = this.$el) !== null && l !== void 0 && l.contains(i)) ? Ae(u.parentElement, this.getComputedSelector(u.$_pfocustrap_focusableselector)) : u.$_pfocustrap_lasthiddenfocusableelement;
      ze(m);
    },
    onLastHiddenElementFocus: function(s) {
      var l, u = s.currentTarget, i = s.relatedTarget, m = i === u.$_pfocustrap_firsthiddenfocusableelement || !((l = this.$el) !== null && l !== void 0 && l.contains(i)) ? ml(u.parentElement, this.getComputedSelector(u.$_pfocustrap_focusableselector)) : u.$_pfocustrap_firsthiddenfocusableelement;
      ze(m);
    },
    createHiddenFocusableElements: function(s, l) {
      var u = this, i = l.value || {}, m = i.tabIndex, b = m === void 0 ? 0 : m, r = i.firstFocusableSelector, y = r === void 0 ? "" : r, q = i.lastFocusableSelector, B = q === void 0 ? "" : q, w = function(c) {
        return fl("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: b,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: c?.bind(u)
        });
      }, h = w(this.onFirstHiddenElementFocus), C = w(this.onLastHiddenElementFocus);
      h.$_pfocustrap_lasthiddenfocusableelement = C, h.$_pfocustrap_focusableselector = y, h.setAttribute("data-pc-section", "firstfocusableelement"), C.$_pfocustrap_firsthiddenfocusableelement = h, C.$_pfocustrap_focusableselector = B, C.setAttribute("data-pc-section", "lastfocusableelement"), s.prepend(h), s.append(C);
    }
  }
});
const Tl = ["aria-checked", "aria-label", "disabled"], _ = /* @__PURE__ */ K({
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
    ])], 8, Tl));
  }
}), jl = ["aria-label"], Dl = { class: "node-icon" }, Il = { class: "node-main" }, zl = { class: "node-title" }, Wl = { class: "node-summary" }, Hl = {
  key: 0,
  class: "chips"
}, Gl = ["aria-label", "title"], Kl = {
  key: 1,
  class: "trace-line"
}, Ql = { class: "node-side" }, Jl = {
  key: 0,
  class: "chip model"
}, Ve = /* @__PURE__ */ K({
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
    const l = e, u = s, i = N(() => Qe(l.config, l.stage)), m = N(() => l.config.stages[l.stage].model), b = N({ get: () => i.value, set: (h) => {
      l.config.stages[l.stage].enabled = h;
    } }), r = N(() => {
      const h = l.config, C = h.stages;
      switch (l.stage) {
        case "map":
          return h.fields.filter((o) => o.search_within === "sections").map((o) => ({ text: o.name || "New field", tone: "primary" }));
        case "prefetch":
          return [...C.prefetch.queries.map((o) => ({ text: o.name || "Untitled query", tone: "" })), ...h.fields.filter((o) => o.search_hints.trim()).map((o) => ({ text: o.name, tone: "hint" }))];
        case "scout":
          return C.scout.mode === "agent" ? C.scout.tools.map((o) => ({ text: at(o).toLowerCase(), tone: "" })) : [];
        case "deep":
          return h.fields.filter((o) => o.strategy === "deep").map((o) => ({ text: o.name || "New field", tone: "primary" }));
        case "extract":
          return Et(h).map((o) => ({ text: `${o.name} · ${o.fields.length}`, tone: "" }));
        default:
          return [];
      }
    }), y = N(() => r.value.slice(0, 3)), q = N(() => r.value.slice(3)), B = N(() => q.value.map((h) => h.text).join(", ")), w = (h) => [`${(h.duration_ms / 1e3).toFixed(1)}s`, `${(h.input_tokens + h.output_tokens).toLocaleString()} tokens`, h.queries?.length ? `${h.queries.length} queries` : "", h.message ?? ""].filter(Boolean).join(" · ");
    return (h, C) => (a(), n("div", {
      class: X(["node kx-focus-halo", { active: e.active, off: !i.value, fixed: e.stage === "extract" }]),
      role: "button",
      tabindex: "0",
      "aria-label": p(xe)[e.stage],
      onClick: C[1] || (C[1] = (o) => u("select")),
      onKeydown: [
        C[2] || (C[2] = Ue((o) => u("select"), ["enter"])),
        C[3] || (C[3] = Ue(be((o) => u("select"), ["prevent"]), ["space"]))
      ]
    }, [
      t("span", Dl, [
        f(p(L), {
          icon: p(it)[e.stage]
        }, null, 8, ["icon"])
      ]),
      t("span", Il, [
        t("span", zl, d(p(xe)[e.stage]), 1),
        t("span", Wl, d(i.value ? p(hl)(e.stage, e.config) : "Off"), 1),
        i.value && r.value.length ? (a(), n("span", Hl, [
          (a(!0), n(F, null, H(y.value, (o) => (a(), n("span", {
            key: o.text,
            class: X(["chip", { primary: o.tone === "primary", "muted-chip": o.tone === "hint" }])
          }, d(o.text), 3))), 128)),
          q.value.length ? (a(), n("span", {
            key: 0,
            class: "chip chip-overflow",
            "aria-label": `${q.value.length} more: ${B.value}`,
            title: B.value
          }, "+" + d(q.value.length) + " more", 9, Gl)) : g("", !0)
        ])) : g("", !0),
        e.trace ? (a(), n("span", Kl, [
          f(p(L), {
            icon: e.trace.status === "failed" ? "tabler:alert-circle" : "tabler:circle-check"
          }, null, 8, ["icon"]),
          A(d(w(e.trace)), 1)
        ])) : g("", !0)
      ]),
      t("span", Ql, [
        i.value && m.value ? (a(), n("span", Jl, d(p(Ut)(m.value)), 1)) : g("", !0),
        e.stage !== "extract" && !e.readonly ? (a(), J(_, {
          key: 1,
          modelValue: b.value,
          "onUpdate:modelValue": C[0] || (C[0] = (o) => b.value = o),
          label: `Enable ${p(xe)[e.stage]}`
        }, null, 8, ["modelValue", "label"])) : g("", !0)
      ])
    ], 42, jl));
  }
}), Yl = ["aria-labelledby"], Xl = ["aria-label", "aria-checked", "tabindex", "disabled", "onClick", "onKeydown"], ye = /* @__PURE__ */ K({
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
    const s = e, l = Le(e, "modelValue"), u = R([]);
    function i(m, b) {
      const r = s.options.length - 1, y = { ArrowRight: b + 1, ArrowDown: b + 1, ArrowLeft: b - 1, ArrowUp: b - 1, Home: 0, End: r }[m.key];
      if (y === void 0) return;
      m.preventDefault();
      const q = (y + s.options.length) % s.options.length;
      l.value = s.options[q].value, u.value[q]?.focus();
    }
    return (m, b) => (a(), n("div", {
      class: "segmented",
      role: "radiogroup",
      "aria-labelledby": e.labelledBy
    }, [
      (a(!0), n(F, null, H(e.options, (r, y) => (a(), n("button", {
        key: r.value,
        ref_for: !0,
        ref_key: "buttons",
        ref: u,
        type: "button",
        class: "kx-btn kx-btn-ghost kx-focus-halo",
        role: "radio",
        "aria-label": e.name ? `${e.name}: ${r.label}` : void 0,
        "aria-checked": l.value === r.value,
        tabindex: l.value === r.value ? 0 : -1,
        disabled: e.disabled,
        onClick: (q) => l.value = r.value,
        onKeydown: (q) => i(q, y)
      }, [
        r.icon ? (a(), J(p(L), {
          key: 0,
          icon: r.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : g("", !0),
        t("span", null, d(r.label), 1)
      ], 40, Xl))), 128))
    ], 8, Yl));
  }
}), de = (e, s) => `${e}:${s.join("/")}`, Ft = [
  { value: "text", label: "Text", icon: "tabler:typography" },
  { value: "number", label: "Number", icon: "tabler:123" },
  { value: "boolean", label: "Yes / no", icon: "tabler:toggle-right" },
  { value: "date", label: "Date", icon: "tabler:calendar" },
  { value: "enum", label: "One of a set", icon: "tabler:list-details" },
  { value: "list", label: "List", icon: "tabler:brackets" },
  { value: "object", label: "Object", icon: "tabler:braces" }
], Zl = (e) => Ft.find((s) => s.value === e).icon;
function Je(e) {
  const s = [];
  function l(u, i, m, b) {
    s.push({ field: i, trail: m, shape: u, path: b, depth: m.length + 1, key: de(i, m) }), u.properties?.forEach((r, y) => l(r, i, [...m, y], `${b}.${r.name || "New property"}`)), u.item && l(u.item, i, [...m, "item"], `${b}[]`);
  }
  return e.forEach((u, i) => l(u, i, [], Q(u) || "New field")), s;
}
function st(e) {
  return 1 + Math.max(0, ...(e.properties ?? []).map(st), e.item ? st(e.item) : 0);
}
function _l(e, s) {
  return Je(e).filter((l) => l.shape.type === "object" && ((l.shape.properties?.length ?? 0) < 100 || l.field === s.field && de(l.field, l.trail) === de(s.field, s.trail.slice(0, -1))) && l.depth + st(s.shape) <= Be && !(l.field === s.field && s.trail.every((u, i) => l.trail[i] === u)));
}
function ea(e, s, l) {
  const u = { ...Nt(), ...structuredClone(lt(s.shape)), name: s.shape.name };
  s.trail.length ? Je(e).find((b) => b.key === de(s.field, s.trail.slice(0, -1))).shape.properties.splice(s.trail.at(-1), 1) : e.splice(s.field, 1);
  let i;
  if (l) {
    const { name: m, type: b, description: r, enum_values: y, expected_format: q, required: B, properties: w, item: h, nullable: C, max_length: o } = u;
    i = { name: m, type: b, description: r, enum_values: y, expected_format: q, required: B, ...w ? { properties: w } : {}, ...h ? { item: h } : {}, ...C !== void 0 ? { nullable: C } : {}, ...o !== void 0 ? { max_length: o } : {} }, l.shape.properties.push(i), i = l.shape.properties.at(-1);
  } else {
    const { nullable: m, max_length: b, ...r } = u;
    i = { ...nt(), ...r, group: "" }, e.push(i), i = e.at(-1);
  }
  return Je(e).find((m) => m.shape === i);
}
function Vt(e, s = !1) {
  function l(i) {
    return i.type === "object" ? Object.fromEntries((i.properties ?? []).map((m) => [m.name || "unnamed", l(m)])) : i.type === "list" ? i.item ? [l(i.item)] : [] : s ? i.enum_values?.length ? i.enum_values[0] : { text: "Example value", number: 42, boolean: !0, date: "2026-01-15", enum: null }[i.type] : i.type === "enum" ? i.enum_values?.join(" | ") || "enum" : i.type;
  }
  const u = {};
  return e.forEach((i) => qt(u, Q(i) || "unnamed", l(i))), u;
}
const ta = { class: "shape-editor" }, la = { key: 0 }, aa = ["aria-label", "aria-invalid", "aria-describedby"], na = { class: "label-block" }, sa = ["id"], oa = { key: 0 }, ia = ["id"], ua = {
  key: 2,
  class: "label-block"
}, da = { class: "chips" }, ra = ["aria-label", "onClick"], ca = {
  key: 0,
  class: "row"
}, va = ["onKeydown"], ma = {
  key: 1,
  class: "field-error",
  role: "alert"
}, pa = { key: 3 }, fa = ["placeholder"], ba = {
  key: 4,
  class: "toggle-row"
}, ga = { class: "toggle-row" }, ha = { key: 0 }, ya = { class: "muted" }, ka = ["aria-label", "disabled"], $a = /* @__PURE__ */ K({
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
    const l = e, u = s, i = N(() => l.shape), m = N(() => l.named ? l.depth === 1 ? "Field type" : "Property type" : "Item type"), b = N(() => Ft.filter(($) => l.depth < Be || !["object", "list"].includes($.value))), r = N({ get: () => l.shape.type, set: ($) => {
      l.shape.type = $, delete l.shape.properties, delete l.shape.item, l.shape.enum_values = [], ["text", "date", "enum"].includes($) || delete i.value.max_length, $ === "object" && (l.shape.properties = []), $ === "list" && (l.shape.item = yl());
    } }), y = N(() => l.named && l.depth > 1), q = N({ get: () => i.value.nullable === !0, set: ($) => {
      $ ? i.value.nullable = !0 : delete i.value.nullable;
    } }), B = N({ get: () => i.value.max_length ?? "", set: ($) => {
      $ === "" ? delete i.value.max_length : i.value.max_length = Number($);
    } }), w = ke(), h = ke(), C = R(""), o = R("");
    me(() => l.shape, () => {
      C.value = "", o.value = "";
    });
    const c = N(() => l.validationError || (l.named ? kl(i.value.name, l.siblingNames) : "") || $l(l.shape, l.depth));
    function W() {
      const $ = C.value.trim(), U = l.shape.enum_values ?? [];
      if (!$ || $.length > 200) {
        o.value = "Enter 1 to 200 characters.";
        return;
      }
      if (U.includes($)) {
        o.value = "This value already exists.";
        return;
      }
      if (U.length >= 100) {
        o.value = "Use at most 100 allowed values.";
        return;
      }
      l.shape.enum_values = [...U, $], C.value = "", o.value = "";
    }
    return ($, U) => (a(), n("div", ta, [
      e.named ? (a(), n("label", la, [
        U[10] || (U[10] = A("Name", -1)),
        G(t("input", {
          "onUpdate:modelValue": U[0] || (U[0] = (P) => i.value.name = P),
          "aria-label": e.depth === 1 ? "Field name" : "Property name",
          "aria-invalid": !!c.value,
          "aria-describedby": c.value ? p(h) : void 0,
          maxlength: "80",
          spellcheck: "false",
          class: "mono-input"
        }, null, 8, aa), [
          [
            ee,
            i.value.name,
            void 0,
            { trim: !0 }
          ]
        ])
      ])) : g("", !0),
      t("div", na, [
        t("span", { id: p(w) }, d(e.named ? "Data type" : "Item type"), 9, sa),
        f(ye, {
          modelValue: r.value,
          "onUpdate:modelValue": U[1] || (U[1] = (P) => r.value = P),
          class: "type-picker",
          options: b.value,
          "labelled-by": p(w),
          name: m.value,
          disabled: e.readonly
        }, null, 8, ["modelValue", "options", "labelled-by", "name", "disabled"]),
        e.depth === p(Be) ? (a(), n("small", oa, "Level four · choose a value type.")) : g("", !0)
      ]),
      c.value ? (a(), n("p", {
        key: 1,
        id: p(h),
        class: "field-error",
        role: "alert"
      }, d(c.value), 9, ia)) : g("", !0),
      p(xl)(e.shape, e.named) ? (a(), n("div", ua, [
        t("span", null, d(e.shape.type === "enum" ? "Allowed values" : "Allowed items (optional)"), 1),
        t("div", da, [
          (a(!0), n(F, null, H(e.shape.enum_values, (P, M) => (a(), n("span", {
            key: P,
            class: "chip primary"
          }, [
            A(d(P), 1),
            e.readonly ? g("", !0) : (a(), n("button", {
              key: 0,
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Remove allowed value ${P}`,
              onClick: (T) => e.shape.enum_values.splice(M, 1)
            }, [
              f(p(L), { icon: "tabler:x" })
            ], 8, ra))
          ]))), 128))
        ]),
        e.readonly ? g("", !0) : (a(), n("div", ca, [
          G(t("input", {
            "onUpdate:modelValue": U[2] || (U[2] = (P) => C.value = P),
            "aria-label": "New allowed value",
            placeholder: "Add a value…",
            maxlength: "200",
            onKeydown: Ue(be(W, ["prevent"]), ["enter"])
          }, null, 40, va), [
            [ee, C.value]
          ]),
          t("button", {
            type: "button",
            class: "kx-btn kx-btn-ghost kx-focus-halo",
            onClick: W
          }, "Add")
        ])),
        o.value ? (a(), n("p", ma, d(o.value), 1)) : g("", !0)
      ])) : g("", !0),
      t("label", null, [
        U[11] || (U[11] = A("Description", -1)),
        G(t("textarea", {
          "onUpdate:modelValue": U[3] || (U[3] = (P) => e.shape.description = P),
          rows: "3",
          maxlength: "4000",
          placeholder: "What this value means in the document"
        }, null, 512), [
          [ee, e.shape.description]
        ])
      ]),
      ["boolean", "enum"].includes(e.shape.type) ? g("", !0) : (a(), n("label", pa, [
        U[12] || (U[12] = A("Expected format", -1)),
        G(t("input", {
          "onUpdate:modelValue": U[4] || (U[4] = (P) => e.shape.expected_format = P),
          maxlength: "400",
          placeholder: p(wl)(e.shape)
        }, null, 8, fa), [
          [ee, e.shape.expected_format]
        ])
      ])),
      e.named ? (a(), n("div", ba, [
        U[13] || (U[13] = t("span", null, "Required", -1)),
        f(_, {
          modelValue: i.value.required,
          "onUpdate:modelValue": U[5] || (U[5] = (P) => i.value.required = P),
          label: "Required",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ])) : g("", !0),
      y.value ? (a(), n(F, { key: 5 }, [
        t("div", ga, [
          U[14] || (U[14] = t("span", null, [
            A("May be absent"),
            t("small", null, "A missing member has no value.")
          ], -1)),
          f(_, {
            modelValue: q.value,
            "onUpdate:modelValue": U[6] || (U[6] = (P) => q.value = P),
            label: "May be absent",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        ["text", "date", "enum"].includes(e.shape.type) ? (a(), n("label", ha, [
          U[15] || (U[15] = A("Maximum characters", -1)),
          G(t("input", {
            "onUpdate:modelValue": U[7] || (U[7] = (P) => B.value = P),
            type: "number",
            min: "1",
            step: "1",
            "aria-label": "Maximum characters"
          }, null, 512), [
            [ee, B.value]
          ]),
          U[16] || (U[16] = t("small", null, "Optional. Longer values fail extraction.", -1))
        ])) : g("", !0)
      ], 64)) : g("", !0),
      e.shape.type === "object" ? (a(), n(F, { key: 6 }, [
        t("p", ya, d(e.shape.properties?.length ?? 0) + " properties · Select a property in the tree to edit it.", 1),
        !e.readonly && e.depth < p(Be) ? (a(), n("button", {
          key: 0,
          type: "button",
          class: "kx-btn kx-btn-ghost kx-focus-halo",
          "aria-label": `Add property to ${e.label}`,
          disabled: (e.shape.properties?.length ?? 0) >= 100,
          onClick: U[8] || (U[8] = (P) => u("add"))
        }, [
          f(p(L), { icon: "tabler:plus" }),
          U[17] || (U[17] = A("Add property", -1))
        ], 8, ka)) : g("", !0)
      ], 64)) : g("", !0),
      e.shape.type === "list" && e.shape.item ? (a(), n("button", {
        key: 7,
        type: "button",
        class: "kx-btn kx-btn-ghost kx-focus-halo",
        onClick: U[9] || (U[9] = (P) => u("selectItem"))
      }, [
        f(p(L), { icon: "tabler:brackets" }),
        A("Edit item shape · " + d(e.shape.item.type), 1)
      ])) : g("", !0)
    ]));
  }
}), xa = ["disabled"], wa = { class: "grid" }, Va = { class: "context-stepper" }, Sa = ["disabled"], Ca = ["disabled"], Ea = {
  key: 0,
  class: "field-note"
}, Ua = { class: "label-block" }, qa = {
  key: 1,
  class: "field-error"
}, Na = { id: "docscout-groups" }, Aa = ["value"], Ma = { class: "toggle-row" }, Fa = /* @__PURE__ */ K({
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
    const l = e, u = s, i = N(() => !l.depth || l.depth === 1), m = N(() => At(l.field, l.otherNames));
    return (b, r) => (a(), n("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      f($a, {
        shape: e.shape ?? e.field,
        depth: e.depth ?? 1,
        label: e.shape?.name || e.field.name || "field",
        named: i.value || !!e.shape?.name || !!e.siblingNames,
        "sibling-names": e.siblingNames,
        "validation-error": i.value ? m.value : void 0,
        readonly: e.readonly,
        onAdd: r[0] || (r[0] = (y) => u("add")),
        onSelectItem: r[1] || (r[1] = (y) => u("selectItem"))
      }, null, 8, ["shape", "depth", "label", "named", "sibling-names", "validation-error", "readonly"]),
      i.value ? (a(), n(F, { key: 0 }, [
        r[25] || (r[25] = t("h4", null, "Finding it", -1)),
        t("label", null, [
          r[12] || (r[12] = A("Search hints", -1)),
          G(t("textarea", {
            "onUpdate:modelValue": r[2] || (r[2] = (y) => e.field.search_hints = y),
            rows: "2",
            maxlength: "4000",
            placeholder: "One query per line"
          }, null, 512), [
            [ee, e.field.search_hints]
          ]),
          r[13] || (r[13] = t("small", null, "Each line is an extra search for this field in Prefetch and Deep analysis.", -1))
        ]),
        t("div", wa, [
          t("label", null, [
            r[15] || (r[15] = A("Strategy", -1)),
            G(t("select", {
              "onUpdate:modelValue": r[3] || (r[3] = (y) => e.field.strategy = y)
            }, [...r[14] || (r[14] = [
              t("option", { value: "standard" }, "Standard", -1),
              t("option", { value: "deep" }, "Deep analysis", -1)
            ])], 512), [
              [Ge, e.field.strategy]
            ])
          ]),
          t("label", null, [
            r[16] || (r[16] = A("Chunks to read", -1)),
            t("span", Va, [
              G(t("input", {
                "onUpdate:modelValue": r[4] || (r[4] = (y) => e.field.chunks = y),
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
                onClick: r[5] || (r[5] = (y) => e.field.chunks--)
              }, "−", 8, Sa),
              t("button", {
                type: "button",
                class: "kx-btn kx-btn-ghost kx-focus-halo",
                "aria-label": "Increase chunks to read",
                disabled: e.field.chunks >= 1e3 || e.readonly,
                onClick: r[6] || (r[6] = (y) => e.field.chunks++)
              }, "+", 8, Ca)
            ]),
            r[17] || (r[17] = t("small", null, "Per search hint", -1))
          ])
        ]),
        e.field.strategy === "deep" && !e.deepEnabled ? (a(), n("p", Ea, [
          f(p(L), { icon: "tabler:info-circle" }),
          r[18] || (r[18] = A("Deep analysis is off in the flow, so this field runs as standard.", -1))
        ])) : g("", !0),
        t("div", Ua, [
          r[19] || (r[19] = t("span", { id: "within-label" }, "Search within", -1)),
          f(ye, {
            modelValue: e.field.search_within,
            "onUpdate:modelValue": r[7] || (r[7] = (y) => e.field.search_within = y),
            "labelled-by": "within-label",
            options: [{ value: "document", label: "Whole document" }, { value: "sections", label: "Map's sections" }]
          }, null, 8, ["modelValue"]),
          t("small", null, d(e.field.search_within === "sections" ? "Map picks the sections that should hold this value; search and reading stay inside them." : "Search covers the whole document."), 1)
        ]),
        e.field.search_within === "sections" && !e.mapEnabled ? (a(), n("p", qa, [
          f(p(L), { icon: "tabler:alert-circle" }),
          r[20] || (r[20] = A("Turn on Map the document to read sections.", -1))
        ])) : g("", !0),
        t("label", null, [
          r[21] || (r[21] = A("Group", -1)),
          G(t("input", {
            "onUpdate:modelValue": r[8] || (r[8] = (y) => e.field.group = y),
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
          t("datalist", Na, [
            (a(!0), n(F, null, H(e.groups, (y) => (a(), n("option", {
              key: y,
              value: y
            }, null, 8, Aa))), 128))
          ]),
          r[22] || (r[22] = t("small", null, "Use dotted snake_case names. Values nest under this path.", -1))
        ]),
        r[26] || (r[26] = t("h4", null, "Checking it", -1)),
        t("label", null, [
          r[23] || (r[23] = A("Validation hints", -1)),
          G(t("textarea", {
            "onUpdate:modelValue": r[9] || (r[9] = (y) => e.field.validation_hints = y),
            rows: "2",
            maxlength: "4000",
            placeholder: "Rules the value must satisfy"
          }, null, 512), [
            [ee, e.field.validation_hints]
          ])
        ]),
        t("div", Ma, [
          r[24] || (r[24] = t("span", null, [
            A("Evidence required"),
            t("small", null, "The value must cite a quote from the document.")
          ], -1)),
          f(_, {
            modelValue: e.field.evidence_required,
            "onUpdate:modelValue": r[10] || (r[10] = (y) => e.field.evidence_required = y),
            label: "Evidence required",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ])
      ], 64)) : g("", !0),
      !e.readonly && (i.value || e.siblingNames) ? (a(), n("button", {
        key: 1,
        type: "button",
        class: "kx-btn kx-btn-danger kx-focus-halo",
        onClick: r[11] || (r[11] = (y) => u("remove"))
      }, d(i.value ? "Remove field" : "Remove property"), 1)) : g("", !0)
    ], 8, xa));
  }
}), Ba = { class: "field-groups" }, Ra = {
  key: 0,
  class: "rows"
}, La = ["aria-label"], Oa = { class: "field-group-head" }, Pa = ["aria-label", "aria-expanded", "aria-controls", "onClick"], Ta = { class: "group-title" }, ja = ["id"], Da = { class: "group-title" }, Re = /* @__PURE__ */ K({
  __name: "FieldGroups",
  props: {
    node: {}
  },
  setup(e) {
    const s = R(/* @__PURE__ */ new Set()), l = ke();
    function u(m) {
      s.value.has(m) ? s.value.delete(m) : s.value.add(m);
    }
    const i = (m) => m.indices.length + m.children.reduce((b, r) => b + i(r), 0);
    return (m, b) => {
      const r = ot("FieldGroups", !0);
      return a(), n("div", Ba, [
        e.node.indices.length ? (a(), n("ul", Ra, [
          (a(!0), n(F, null, H(e.node.indices, (y) => (a(), n("li", { key: y }, [
            Fe(m.$slots, "default", { index: y })
          ]))), 128))
        ])) : g("", !0),
        (a(!0), n(F, null, H(e.node.children, (y, q) => (a(), n("section", {
          key: y.path,
          class: "field-group",
          "aria-label": `Group ${y.path}`
        }, [
          t("header", Oa, [
            t("button", {
              type: "button",
              class: "tree-toggle kx-iconbtn kx-focus-outline",
              "aria-label": `${s.value.has(y.path) ? "Expand" : "Collapse"} group ${y.path}`,
              "aria-expanded": !s.value.has(y.path),
              "aria-controls": `${p(l)}-${y.path}`,
              onClick: (B) => u(y.path)
            }, [
              f(p(L), {
                icon: s.value.has(y.path) ? "tabler:chevron-right" : "tabler:chevron-down"
              }, null, 8, ["icon"])
            ], 8, Pa),
            Fe(m.$slots, "header", {
              path: y.path,
              label: y.name,
              count: i(y),
              first: q === 0,
              last: q === e.node.children.length - 1
            }, () => [
              t("span", Ta, d(y.name), 1)
            ])
          ]),
          G(t("div", {
            id: `${p(l)}-${y.path}`,
            class: "group-content"
          }, [
            f(r, { node: y }, {
              default: ve((B) => [
                Fe(m.$slots, "default", gt({ ref_for: !0 }, B))
              ]),
              header: ve((B) => [
                Fe(m.$slots, "header", gt({ ref_for: !0 }, B), () => [
                  t("span", Da, d(B.label), 1)
                ])
              ]),
              _: 3
            }, 8, ["node"])
          ], 8, ja), [
            [Ke, !s.value.has(y.path)]
          ])
        ], 8, La))), 128))
      ]);
    };
  }
}), Ia = ["aria-label", "maxlength", "aria-invalid", "aria-describedby", "onKeydown"], za = ["aria-label", "title"], Wa = ["aria-label", "title"], Ha = ["id"], Bt = /* @__PURE__ */ K({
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
    const l = e, u = s, i = R(l.initialValue), m = R(""), b = R(), r = ke();
    qe(() => {
      b.value.focus(), b.value.select();
    });
    function y() {
      const q = i.value.trim();
      if (!q || !Vl.test(q)) {
        m.value = "Use a dotted path of snake_case group names.";
        return;
      }
      if (q.length > l.maxLength) {
        m.value = "The group and its nested paths must fit within 320 characters.";
        return;
      }
      u("save", q);
    }
    return (q, B) => (a(), n("form", {
      class: "group-path-editor",
      onSubmit: be(y, ["prevent"])
    }, [
      G(t("input", {
        ref_key: "input",
        ref: b,
        "onUpdate:modelValue": B[0] || (B[0] = (w) => i.value = w),
        "aria-label": e.inputLabel,
        maxlength: e.maxLength,
        "aria-invalid": !!m.value,
        "aria-describedby": m.value ? p(r) : void 0,
        "aria-required": "true",
        autocomplete: "off",
        spellcheck: "false",
        placeholder: "parties.borrower",
        onKeydown: [
          Ue(be(y, ["prevent"]), ["enter"]),
          B[1] || (B[1] = Ue(be((w) => u("cancel"), ["stop", "prevent"]), ["esc"]))
        ]
      }, null, 40, Ia), [
        [ee, i.value]
      ]),
      t("button", {
        type: "submit",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": e.saveLabel,
        title: e.saveLabel
      }, [
        f(p(L), { icon: "tabler:check" })
      ], 8, za),
      t("button", {
        type: "button",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": e.cancelLabel,
        title: e.cancelLabel,
        onClick: B[2] || (B[2] = (w) => u("cancel"))
      }, [
        f(p(L), { icon: "tabler:x" })
      ], 8, Wa),
      m.value ? (a(), n("p", {
        key: 0,
        id: p(r),
        class: "field-error",
        role: "alert"
      }, d(m.value), 9, Ha)) : g("", !0)
    ], 32));
  }
}), Ga = ["title"], Ka = ["aria-label", "data-group-rename", "title"], Qa = ["aria-label"], Ja = {
  key: 2,
  class: "group-actions"
}, Ya = ["aria-label", "disabled"], Xa = ["aria-label", "aria-expanded", "aria-controls"], Za = /* @__PURE__ */ K({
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
    const l = e, u = s, i = R(!1), m = R(!1), b = R(), r = R(), y = R(), q = ke(), B = N(() => [
      { label: "Move up", disabled: l.first, command: () => u("reorder", -1) },
      { label: "Move down", disabled: l.last, command: () => u("reorder", 1) },
      { separator: !0 },
      { label: "Delete group and its fields", command: () => u("remove") }
    ]);
    function w() {
      i.value = !0;
    }
    async function h() {
      i.value = !1, await Ee(), r.value.focus();
    }
    async function C(o) {
      const c = b.value.closest(".field-tree");
      i.value = !1, u("rename", o), await Ee(), c.querySelector(`[data-group-rename="${o}"]`).focus();
    }
    return (o, c) => (a(), n("div", {
      ref_key: "heading",
      ref: b,
      class: "group-heading"
    }, [
      i.value ? (a(), J(Bt, {
        key: 0,
        "initial-value": e.path,
        "input-label": `Group path for ${e.path}`,
        "save-label": "Save group name",
        "cancel-label": "Cancel group rename",
        "max-length": e.maxLength,
        onSave: C,
        onCancel: h
      }, null, 8, ["initial-value", "input-label", "max-length"])) : (a(), n(F, { key: 1 }, [
        e.readonly ? (a(), n("span", {
          key: 0,
          class: "group-title",
          title: e.path
        }, d(e.name), 9, Ga)) : (a(), n("button", {
          key: 1,
          ref_key: "renameButton",
          ref: r,
          type: "button",
          class: "group-title group-name-button kx-btn kx-btn-ghost kx-focus-halo",
          "aria-label": `Rename group ${e.path}`,
          "data-group-rename": e.path,
          title: e.path,
          onClick: w
        }, [
          t("span", null, d(e.name), 1),
          f(p(L), {
            icon: "tabler:pencil",
            "aria-hidden": "true"
          })
        ], 8, Ka)),
        t("span", {
          class: "count group-count",
          "aria-label": `${e.count} fields`
        }, d(e.count), 9, Qa),
        e.readonly ? g("", !0) : (a(), n("div", Ja, [
          t("button", {
            type: "button",
            class: "kx-iconbtn kx-focus-outline",
            "aria-label": `Add field to ${e.path}`,
            disabled: !e.canAdd,
            title: "Add field",
            onClick: c[0] || (c[0] = (W) => u("add"))
          }, [
            f(p(L), { icon: "tabler:plus" })
          ], 8, Ya),
          t("button", {
            type: "button",
            class: "kx-iconbtn kx-focus-outline",
            "aria-label": `Actions for group ${e.path}`,
            "aria-haspopup": "menu",
            "aria-expanded": m.value,
            "aria-controls": p(q),
            onClick: c[1] || (c[1] = (W) => y.value.toggle(W))
          }, [
            f(p(L), { icon: "tabler:dots" })
          ], 8, Xa),
          f(p(Ct), {
            id: p(q),
            ref_key: "menu",
            ref: y,
            model: B.value,
            popup: "",
            "append-to": "self",
            onShow: c[2] || (c[2] = (W) => m.value = !0),
            onHide: c[3] || (c[3] = (W) => m.value = !1)
          }, null, 8, ["id", "model"])
        ]))
      ], 64))
    ], 512));
  }
}), _a = ["aria-label", "aria-expanded"], en = {
  key: 1,
  class: "tree-indent"
}, tn = ["aria-label", "aria-current"], ln = { class: "row-copy" }, an = { class: "row-name" }, nn = ["title"], sn = { class: "field-badges" }, on = { class: "chip field-type" }, un = { class: "field-flags" }, dn = {
  key: 0,
  class: "chip field-flag",
  role: "img",
  "aria-label": "Required",
  title: "Required"
}, rn = {
  key: 1,
  class: "chip field-flag primary",
  role: "img",
  "aria-label": "Deep analysis",
  title: "Deep analysis"
}, cn = {
  key: 2,
  class: "chip field-flag",
  role: "img",
  "aria-label": "Reads sections",
  title: "Reads sections"
}, vn = {
  key: 3,
  class: "chip field-flag",
  role: "img",
  "aria-label": "Evidence required",
  title: "Evidence required"
}, mn = {
  key: 2,
  class: "row-actions"
}, pn = ["aria-label", "disabled"], fn = ["aria-label", "disabled"], bn = ["aria-label", "aria-expanded", "aria-controls"], gn = {
  key: 0,
  class: "tree-children"
}, hn = { key: 0 }, yn = { key: 1 }, kn = ["aria-label", "disabled"], $n = /* @__PURE__ */ K({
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
    const l = e, u = s, i = ke(), m = R(), b = R(!1), r = N(() => [
      { label: "Move up", disabled: l.first, command: () => u("reorder", l.field, l.trail, -1) },
      { label: "Move down", disabled: l.last, command: () => u("reorder", l.field, l.trail, 1) }
    ]), y = R(!0);
    me(() => l.selected, (o) => {
      const c = de(l.field, l.trail);
      o !== c && o.startsWith(c + (l.trail.length ? "/" : "")) && (y.value = !0);
    });
    const q = N(() => l.trail.at(-1) !== "item"), B = N(() => q.value ? l.shape.name || "New field" : "Each item"), w = N(() => l.trail.length ? void 0 : l.shape), h = N(() => l.shape.type === "object" || l.shape.type === "list");
    function C(o) {
      o.key === "ArrowRight" && h.value && (y.value = !0, o.preventDefault(), o.stopPropagation()), o.key === "ArrowLeft" && h.value && (y.value = !1, o.preventDefault(), o.stopPropagation());
    }
    return (o, c) => {
      const W = ot("ShapeTree", !0);
      return a(), n("div", {
        class: "shape-tree-node",
        onKeydown: C
      }, [
        t("div", {
          class: X(["row-item", { active: e.selected === p(de)(e.field, e.trail) }])
        }, [
          h.value ? (a(), n("button", {
            key: 0,
            class: "tree-toggle kx-iconbtn kx-focus-outline",
            type: "button",
            "aria-label": `${y.value ? "Collapse" : "Expand"} ${e.path}`,
            "aria-expanded": y.value,
            onClick: c[0] || (c[0] = ($) => y.value = !y.value)
          }, [
            f(p(L), {
              icon: y.value ? "tabler:chevron-down" : "tabler:chevron-right"
            }, null, 8, ["icon"])
          ], 8, _a)) : (a(), n("span", en)),
          t("button", {
            type: "button",
            class: "row-main kx-focus-halo",
            "aria-label": `Edit ${e.path}`,
            "aria-current": e.selected === p(de)(e.field, e.trail) ? "true" : void 0,
            onClick: c[1] || (c[1] = ($) => u("select", e.field, e.trail))
          }, [
            t("span", ln, [
              t("span", an, [
                f(p(L), {
                  icon: p(Zl)(e.shape.type),
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                t("span", {
                  class: "row-label",
                  title: B.value
                }, d(B.value), 9, nn),
                e.error ? (a(), J(p(L), {
                  key: 0,
                  icon: "tabler:alert-circle",
                  class: "row-warn",
                  "aria-label": e.error,
                  title: e.error
                }, null, 8, ["aria-label", "title"])) : g("", !0)
              ])
            ]),
            t("span", sn, [
              t("span", on, d(e.shape.type), 1),
              t("span", un, [
                q.value && e.shape.required ? (a(), n("span", dn, [
                  f(p(L), {
                    icon: "tabler:asterisk",
                    "aria-hidden": "true"
                  })
                ])) : g("", !0),
                w.value?.strategy === "deep" ? (a(), n("span", rn, [
                  f(p(L), {
                    icon: "tabler:microscope",
                    "aria-hidden": "true"
                  })
                ])) : g("", !0),
                w.value?.search_within === "sections" ? (a(), n("span", cn, [
                  f(p(L), {
                    icon: "tabler:layout-list",
                    "aria-hidden": "true"
                  })
                ])) : g("", !0),
                w.value?.evidence_required ? (a(), n("span", vn, [
                  f(p(L), {
                    icon: "tabler:file-search",
                    "aria-hidden": "true"
                  })
                ])) : g("", !0)
              ])
            ])
          ], 8, tn),
          !e.readonly && q.value ? (a(), n("span", mn, [
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Move ${e.path} up`,
              disabled: e.first,
              onClick: c[2] || (c[2] = ($) => u("reorder", e.field, e.trail, -1))
            }, [
              f(p(L), { icon: "tabler:chevron-up" })
            ], 8, pn),
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Move ${e.path} down`,
              disabled: e.last,
              onClick: c[3] || (c[3] = ($) => u("reorder", e.field, e.trail, 1))
            }, [
              f(p(L), { icon: "tabler:chevron-down" })
            ], 8, fn)
          ])) : g("", !0),
          !e.readonly && q.value ? (a(), n("div", {
            key: 3,
            class: "row-overflow",
            onKeydown: c[7] || (c[7] = be(() => {
            }, ["stop"]))
          }, [
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Actions for ${e.path}`,
              "aria-haspopup": "menu",
              "aria-expanded": b.value,
              "aria-controls": p(i),
              onClick: c[4] || (c[4] = ($) => m.value.toggle($))
            }, [
              f(p(L), { icon: "tabler:dots" })
            ], 8, bn),
            f(p(Ct), {
              id: p(i),
              ref_key: "menu",
              ref: m,
              model: r.value,
              popup: "",
              "append-to": "self",
              onShow: c[5] || (c[5] = ($) => b.value = !0),
              onHide: c[6] || (c[6] = ($) => b.value = !1)
            }, null, 8, ["id", "model"])
          ], 32)) : g("", !0)
        ], 2),
        h.value && y.value ? (a(), n("ul", gn, [
          (a(!0), n(F, null, H(e.shape.properties, ($, U) => (a(), n("li", { key: U }, [
            f(W, {
              shape: $,
              field: e.field,
              trail: [...e.trail, U],
              path: `${e.path}.${$.name || "New property"}`,
              selected: e.selected,
              readonly: e.readonly,
              first: U === 0,
              last: U === e.shape.properties.length - 1,
              onSelect: c[8] || (c[8] = (P, M) => u("select", P, M)),
              onAdd: c[9] || (c[9] = (P, M) => u("add", P, M)),
              onReorder: c[10] || (c[10] = (P, M, T) => u("reorder", P, M, T))
            }, null, 8, ["shape", "field", "trail", "path", "selected", "readonly", "first", "last"])
          ]))), 128)),
          e.shape.item ? (a(), n("li", hn, [
            f(W, {
              shape: e.shape.item,
              field: e.field,
              trail: [...e.trail, "item"],
              path: `${e.path}[]`,
              selected: e.selected,
              readonly: e.readonly,
              onSelect: c[11] || (c[11] = ($, U) => u("select", $, U)),
              onAdd: c[12] || (c[12] = ($, U) => u("add", $, U)),
              onReorder: c[13] || (c[13] = ($, U, P) => u("reorder", $, U, P))
            }, null, 8, ["shape", "field", "trail", "path", "selected", "readonly"])
          ])) : g("", !0),
          !e.readonly && e.shape.type === "object" && e.trail.length + 1 < p(Be) ? (a(), n("li", yn, [
            t("button", {
              type: "button",
              class: "kx-btn kx-btn-ghost kx-focus-halo sm",
              "aria-label": `Add property to ${e.path}`,
              disabled: (e.shape.properties?.length ?? 0) >= 100,
              onClick: c[14] || (c[14] = ($) => u("add", e.field, e.trail))
            }, [
              f(p(L), { icon: "tabler:plus" }),
              c[15] || (c[15] = A("Add property", -1))
            ], 8, kn)
          ])) : g("", !0)
        ])) : g("", !0)
      ], 32);
    };
  }
}), xn = { class: "label-block" }, wn = {
  key: 0,
  class: "muted"
}, Vn = ["config"], Sn = {
  key: 2,
  class: "field-error",
  role: "alert"
}, Cn = {
  key: 3,
  role: "status",
  class: "muted picker-pending picker-pending--list"
}, En = /* @__PURE__ */ K({
  __name: "AgentPicker",
  props: {
    value: {},
    readonly: { type: Boolean }
  },
  emits: ["select"],
  setup(e, { emit: s }) {
    const l = s, u = R(!!customElements.get("wc-agent-picker")), i = R("");
    qe(async () => {
      if (!u.value)
        try {
          await Ze("wc-agent-picker", { timeoutMs: 8e3 }), u.value = !0;
        } catch (b) {
          i.value = b instanceof Error ? b.message : String(b);
        }
    });
    function m(b) {
      if (b.composedPath()[0] !== b.currentTarget) return;
      const r = b.detail;
      l("select", r.agent_id);
    }
    return (b, r) => (a(), n("div", xn, [
      r[0] || (r[0] = t("span", null, "Scout agent", -1)),
      e.readonly ? (a(), n("p", wn, d(e.value || "Built-in scout"), 1)) : u.value ? (a(), n("wc-agent-picker", {
        key: 1,
        config: JSON.stringify({ agent_id: e.value || "" }),
        "aria-label": "Scout agent",
        placeholder: "Choose your agent…",
        onChange: m
      }, null, 40, Vn)) : i.value ? (a(), n("p", Sn, "Could not load agent picker: " + d(i.value), 1)) : (a(), n("span", Cn, "Loading agents…")),
      r[1] || (r[1] = t("small", null, "Leave empty to use the built-in scout.", -1))
    ]));
  }
}), Un = ["value", "capability", "aria-labelledby"], qn = {
  key: 1,
  class: "dz-error",
  role: "alert"
}, Nn = {
  key: 2,
  class: "dz-muted picker-pending",
  role: "status"
}, fe = /* @__PURE__ */ K({
  __name: "ModelPicker",
  props: {
    value: {},
    capability: {},
    labelledBy: {}
  },
  emits: ["select"],
  setup(e, { emit: s }) {
    const l = s, u = R(!!customElements.get("wc-model-picker")), i = R("");
    qe(async () => {
      if (!u.value)
        try {
          await Ze("wc-model-picker", { timeoutMs: 8e3 }), u.value = !0;
        } catch (b) {
          i.value = b instanceof Error ? b.message : String(b);
        }
    });
    function m(b) {
      const r = b.detail;
      typeof r == "string" && l("select", r);
    }
    return (b, r) => u.value ? (a(), n("wc-model-picker", {
      key: 0,
      value: e.value,
      capability: e.capability,
      "aria-labelledby": e.labelledBy,
      onSelect: m
    }, null, 40, Un)) : i.value ? (a(), n("p", qn, "Could not load model picker: " + d(i.value), 1)) : (a(), n("span", Nn, "Loading models…"));
  }
}), An = { class: "slider" }, Mn = { class: "slider-head" }, Fn = { class: "slider-value" }, Bn = ["aria-label", "aria-valuetext", "disabled"], Rn = {
  key: 0,
  class: "slider-hints"
}, Ln = { key: 1 }, Se = 1e3, ae = /* @__PURE__ */ K({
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
    const s = e, l = Le(e, "modelValue"), u = N(() => s.percent ? `${Math.round(l.value * 100)}%` : `${l.value.toLocaleString()}${s.unit ? ` ${s.unit}` : ""}`), i = (r) => s.log ? Math.log(r / s.min) / Math.log(s.max / s.min) * Se : (r - s.min) / (s.max - s.min) * Se;
    function m(r) {
      const y = s.log ? s.min * Math.pow(s.max / s.min, r / Se) : s.min + (s.max - s.min) * r / Se, q = Math.round(y / s.step) * s.step;
      return Math.min(s.max, Math.max(s.min, Number(q.toFixed(4))));
    }
    const b = N({ get: () => Math.round(i(l.value)), set: (r) => {
      l.value = m(r);
    } });
    return (r, y) => (a(), n("div", An, [
      t("div", Mn, [
        t("span", null, d(e.label), 1),
        t("output", Fn, d(u.value), 1)
      ]),
      G(t("input", {
        "onUpdate:modelValue": y[0] || (y[0] = (q) => b.value = q),
        type: "range",
        min: "0",
        max: Se,
        step: "1",
        "aria-label": e.label,
        "aria-valuetext": u.value,
        disabled: e.disabled,
        style: Oe({ "--fill": `${b.value / Se * 100}%` })
      }, null, 12, Bn), [
        [
          ee,
          b.value,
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
}), On = {
  class: "diagram flow-diagram",
  "aria-hidden": "true"
}, Pn = { class: "fd-track" }, Tn = { class: "fd-node" }, jn = { class: "fd-dots" }, Dn = { class: "fd-more" }, In = { class: "fd-node goal" }, zn = /* @__PURE__ */ K({
  __name: "ScoutDiagram",
  props: {
    rounds: {},
    confidence: {},
    extra: {}
  },
  setup(e) {
    const s = e;
    return (l, u) => (a(), n("figure", On, [
      t("div", Pn, [
        u[2] || (u[2] = t("span", { class: "fd-node solid" }, "Pass", -1)),
        (a(!0), n(F, null, H(Math.min(s.rounds, 8), (i) => (a(), n(F, { key: i }, [
          u[0] || (u[0] = t("span", { class: "fd-link" }, null, -1)),
          t("span", Tn, [
            t("span", null, "R" + d(i), 1),
            t("span", jn, [
              (a(!0), n(F, null, H(Math.min(s.extra, 6), (m) => (a(), n("i", { key: m }))), 128))
            ])
          ])
        ], 64))), 128)),
        s.rounds > 8 ? (a(), n(F, { key: 0 }, [
          u[1] || (u[1] = t("span", { class: "fd-link" }, null, -1)),
          t("span", Dn, "+" + d(s.rounds - 8), 1)
        ], 64)) : g("", !0),
        u[3] || (u[3] = t("span", { class: "fd-link" }, null, -1)),
        t("span", In, "≥ " + d(Math.round(s.confidence * 100)) + "%", 1)
      ]),
      t("figcaption", null, d(s.rounds ? `One pass, then up to ${s.rounds} rounds with up to ${s.extra} new queries each, stopping as soon as confidence reaches ${Math.round(s.confidence * 100)}%.` : "One pass only; no follow-up rounds."), 1)
    ]));
  }
}), Wn = {
  class: "diagram flow-diagram",
  "aria-hidden": "true"
}, Hn = { class: "fd-grid" }, Gn = { class: "fd-node solid" }, Kn = { class: "fd-node" }, Qn = { class: "fd-node" }, Jn = { class: "fd-node goal" }, Yn = /* @__PURE__ */ K({
  __name: "DeepDiagram",
  props: {
    fields: {},
    parallel: {},
    queries: {},
    perQuery: {},
    cap: {}
  },
  setup(e) {
    const s = e, l = N(() => Math.min(s.queries * s.perQuery, s.cap));
    return (u, i) => (a(), n("figure", Wn, [
      t("div", Hn, [
        t("span", Gn, [
          t("b", null, d(e.fields), 1),
          A(" field" + d(e.fields === 1 ? "" : "s"), 1),
          t("small", null, d(e.parallel) + " at a time", 1)
        ]),
        t("span", Kn, [
          t("b", null, d(e.queries), 1),
          i[0] || (i[0] = A(" queries", -1)),
          i[1] || (i[1] = t("small", null, "per field", -1))
        ]),
        t("span", Qn, [
          t("b", null, d(e.perQuery), 1),
          i[2] || (i[2] = A(" chunks", -1)),
          i[3] || (i[3] = t("small", null, "per query", -1))
        ]),
        t("span", Jn, [
          t("b", null, d(l.value), 1),
          i[4] || (i[4] = A(" chunks", -1)),
          t("small", null, d(e.queries * e.perQuery > e.cap ? `capped at ${e.cap}` : "read per field"), 1)
        ])
      ]),
      t("figcaption", null, "Each deep field gets its own queries; up to " + d(l.value) + " chunks are read for it before analysis.", 1)
    ]));
  }
}), Xn = ["disabled"], Zn = { class: "muted" }, _n = { class: "toggle-row" }, es = { class: "label-block" }, ts = { class: "toggle-row" }, ls = {
  id: "model-map",
  class: "model-role"
}, as = {
  key: 0,
  class: "chips"
}, ns = {
  key: 1,
  class: "muted"
}, ss = { class: "toggle-row" }, os = { class: "grid" }, is = ["onUpdate:modelValue"], us = ["onUpdate:modelValue"], ds = ["onUpdate:modelValue"], rs = ["onClick"], cs = {
  key: 0,
  class: "muted"
}, vs = { class: "toggle-row" }, ms = { class: "label-block" }, ps = {
  id: "model-scout",
  class: "model-role"
}, fs = {
  key: 3,
  class: "muted"
}, bs = {
  key: 4,
  class: "toggle-row"
}, gs = { class: "toggle-row" }, hs = { class: "toggle-row" }, ys = { class: "label-block" }, ks = {
  id: "model-deep",
  class: "model-role"
}, $s = {
  id: "model-deep-query",
  class: "model-role"
}, xs = { class: "label-block" }, ws = {
  id: "model-extract",
  class: "model-role"
}, Vs = { class: "output-list" }, Ss = { class: "chip" }, Cs = {
  key: 1,
  class: "muted"
}, Es = { class: "toggle-row" }, Us = { class: "toggle-row" }, qs = { class: "toggle-row" }, Ns = { class: "toggle-row" }, As = {
  id: "model-verify",
  class: "model-role"
}, Ms = /* @__PURE__ */ K({
  __name: "StepInspector",
  props: {
    stage: {},
    config: {},
    readonly: { type: Boolean }
  },
  setup(e) {
    const s = e, l = N(() => s.config.stages), u = (C) => Ul(s.stage, C), i = Sl(), m = N(() => s.config.fields.filter((C) => C.strategy === "deep").length), b = N(() => s.config.fields.filter((C) => C.search_within === "sections").map((C) => C.name || "New field")), r = N(() => Et(s.config)), y = N({ get: () => l.value.extract.reads ?? "text", set: (C) => {
      l.value.extract.reads = C, C === "pages" && l.value.extract.max_pages === void 0 && (l.value.extract.max_pages = 8);
    } }), q = N({ get: () => l.value.extract.max_pages ?? 8, set: (C) => {
      l.value.extract.max_pages = C;
    } });
    function B(C) {
      l.value.verify.check_support = C, C || (l.value.verify.check_completeness = !1);
    }
    function w(C) {
      C ? l.value.scout.agent_id = C : delete l.value.scout.agent_id;
    }
    function h(C, o) {
      const c = l.value.scout.tools.filter((W) => W !== C);
      l.value.scout.tools = o ? [...c, C] : c;
    }
    return (C, o) => (a(), n("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      t("p", Zn, d(p(Cl)[e.stage]), 1),
      e.stage === "map" ? (a(), n(F, { key: 0 }, [
        t("div", _n, [
          o[35] || (o[35] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.map.enabled,
            "onUpdate:modelValue": o[0] || (o[0] = (c) => l.value.map.enabled = c),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", es, [
          o[36] || (o[36] = t("span", { id: "outline-label" }, "Outline", -1)),
          f(ye, {
            modelValue: l.value.map.outline,
            "onUpdate:modelValue": o[1] || (o[1] = (c) => l.value.map.outline = c),
            "labelled-by": "outline-label",
            options: [{ value: "find_or_build", label: "Use contents first" }, { value: "build", label: "Always build" }]
          }, null, 8, ["modelValue"]),
          o[37] || (o[37] = t("small", null, "The document's own headings are used when it has them; otherwise the model builds an outline.", -1))
        ]),
        t("div", ts, [
          o[38] || (o[38] = t("span", null, [
            A("Section summaries"),
            t("small", null, "A short summary per section helps pick the right sections in long documents.")
          ], -1)),
          f(_, {
            modelValue: l.value.map.section_summaries,
            "onUpdate:modelValue": o[2] || (o[2] = (c) => l.value.map.section_summaries = c),
            label: "Section summaries",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        o[40] || (o[40] = t("h4", null, "Models", -1)),
        t("div", ls, [
          o[39] || (o[39] = t("span", null, "Outliner", -1)),
          f(fe, {
            value: l.value.map.model,
            capability: "generate",
            "labelled-by": "model-map",
            onSelect: o[3] || (o[3] = (c) => l.value.map.model = c)
          }, null, 8, ["value"])
        ]),
        o[41] || (o[41] = t("h4", null, "Fields that read sections", -1)),
        b.value.length ? (a(), n("p", as, [
          (a(!0), n(F, null, H(b.value, (c) => (a(), n("span", {
            key: c,
            class: "chip primary"
          }, d(c), 1))), 128))
        ])) : (a(), n("p", ns, 'None. Set "Search within" on a field to read only the sections Map picks for it.'))
      ], 64)) : g("", !0),
      e.stage === "prefetch" ? (a(), n(F, { key: 1 }, [
        t("div", ss, [
          o[42] || (o[42] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.prefetch.enabled,
            "onUpdate:modelValue": o[4] || (o[4] = (c) => l.value.prefetch.enabled = c),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        o[46] || (o[46] = t("h4", null, "Queries", -1)),
        (a(!0), n(F, null, H(l.value.prefetch.queries, (c, W) => (a(), n("div", {
          key: W,
          class: "query-row"
        }, [
          t("div", os, [
            t("label", null, [
              o[43] || (o[43] = A("Name", -1)),
              G(t("input", {
                "onUpdate:modelValue": ($) => c.name = $,
                placeholder: "Parties"
              }, null, 8, is), [
                [ee, c.name]
              ])
            ]),
            t("label", null, [
              o[44] || (o[44] = A("Chunks", -1)),
              G(t("input", {
                "onUpdate:modelValue": ($) => c.chunks = $,
                type: "number",
                min: "1",
                max: "1000"
              }, null, 8, us), [
                [
                  ee,
                  c.chunks,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ]),
          t("label", null, [
            o[45] || (o[45] = A("Query", -1)),
            G(t("textarea", {
              "onUpdate:modelValue": ($) => c.query = $,
              rows: "2",
              placeholder: "Who signed the agreement and on whose behalf"
            }, null, 8, ds), [
              [ee, c.query]
            ])
          ]),
          e.readonly ? g("", !0) : (a(), n("button", {
            key: 0,
            type: "button",
            class: "kx-btn kx-btn-ghost kx-focus-halo sm",
            onClick: ($) => l.value.prefetch.queries.splice(W, 1)
          }, "Remove query", 8, rs))
        ]))), 128)),
        l.value.prefetch.queries.length ? g("", !0) : (a(), n("p", cs, "No fixed queries. Field search hints still run.")),
        e.readonly ? g("", !0) : (a(), n("button", {
          key: 1,
          type: "button",
          class: "kx-btn kx-btn-ghost kx-focus-halo",
          onClick: o[5] || (o[5] = (c) => l.value.prefetch.queries.push(p(El)()))
        }, "Add query"))
      ], 64)) : g("", !0),
      e.stage === "scout" ? (a(), n(F, { key: 2 }, [
        t("div", vs, [
          o[47] || (o[47] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.scout.enabled,
            "onUpdate:modelValue": o[6] || (o[6] = (c) => l.value.scout.enabled = c),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", ms, [
          o[48] || (o[48] = t("span", { id: "mode-label" }, "Mode", -1)),
          f(ye, {
            modelValue: l.value.scout.mode,
            "onUpdate:modelValue": o[7] || (o[7] = (c) => l.value.scout.mode = c),
            "labelled-by": "mode-label",
            options: [{ value: "loop", label: "Structured loop" }, { value: "agent", label: "Agent" }]
          }, null, 8, ["modelValue"]),
          t("small", null, d(l.value.scout.mode === "loop" ? "Each round the model rates the evidence, drops noise and proposes queries; the engine runs them." : "The model reads the document itself with the tools below, following references until confident."), 1)
        ]),
        l.value.scout.mode === "agent" ? (a(), J(En, {
          key: 0,
          value: l.value.scout.agent_id,
          readonly: e.readonly,
          onSelect: w
        }, null, 8, ["value", "readonly"])) : g("", !0),
        l.value.scout.mode === "loop" ? (a(), J(zn, {
          key: 1,
          rounds: l.value.scout.max_rounds,
          confidence: l.value.scout.target_confidence,
          extra: l.value.scout.max_extra_queries
        }, null, 8, ["rounds", "confidence", "extra"])) : g("", !0),
        o[53] || (o[53] = t("h4", null, "Models", -1)),
        t("div", ps, [
          o[49] || (o[49] = t("span", null, "Scout", -1)),
          f(fe, {
            value: l.value.scout.model,
            capability: "generate",
            "labelled-by": "model-scout",
            onSelect: o[8] || (o[8] = (c) => l.value.scout.model = c)
          }, null, 8, ["value"])
        ]),
        o[54] || (o[54] = t("h4", null, "Loop", -1)),
        f(ae, {
          modelValue: l.value.scout.max_rounds,
          "onUpdate:modelValue": o[9] || (o[9] = (c) => l.value.scout.max_rounds = c),
          label: l.value.scout.mode === "agent" ? "Rounds" : "Follow-up rounds",
          min: u("max_rounds").min,
          max: u("max_rounds").max,
          hints: ["Single pass", "Thorough"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "label", "min", "max", "disabled"]),
        l.value.scout.mode === "loop" ? (a(), J(ae, {
          key: 2,
          modelValue: l.value.scout.target_confidence,
          "onUpdate:modelValue": o[10] || (o[10] = (c) => l.value.scout.target_confidence = c),
          label: "Stop at confidence",
          min: u("target_confidence").min,
          max: u("target_confidence").max,
          step: 0.05,
          percent: "",
          hints: ["Stop early", "Keep looking"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])) : g("", !0),
        f(ae, {
          modelValue: l.value.scout.max_extra_queries,
          "onUpdate:modelValue": o[11] || (o[11] = (c) => l.value.scout.max_extra_queries = c),
          label: l.value.scout.mode === "agent" ? "Tool calls per round" : "New queries per round",
          min: u("max_extra_queries").min,
          max: u("max_extra_queries").max,
          disabled: e.readonly
        }, null, 8, ["modelValue", "label", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.scout.max_tokens,
          "onUpdate:modelValue": o[12] || (o[12] = (c) => l.value.scout.max_tokens = c),
          label: "Scout output limit",
          min: u("max_tokens").min,
          max: u("max_tokens").max,
          log: "",
          step: 64,
          unit: "tokens",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        l.value.scout.mode === "agent" ? (a(), n("p", fs, "Tool budget: " + d(l.value.scout.max_rounds * l.value.scout.max_extra_queries) + " calls.", 1)) : g("", !0),
        l.value.scout.mode === "loop" ? (a(), n("div", bs, [
          o[50] || (o[50] = t("span", null, [
            A("Drop noisy chunks"),
            t("small", null, "Chunks no field needs leave the evidence pool; chunks cited for a field always stay.")
          ], -1)),
          f(_, {
            modelValue: l.value.scout.drop_noise,
            "onUpdate:modelValue": o[13] || (o[13] = (c) => l.value.scout.drop_noise = c),
            label: "Drop noisy chunks",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ])) : g("", !0),
        t("div", gs, [
          o[51] || (o[51] = t("span", null, [
            A("Share scout notes with extraction"),
            t("small", null, "Extraction sees what the scout learned.")
          ], -1)),
          f(_, {
            modelValue: l.value.scout.share_notes,
            "onUpdate:modelValue": o[14] || (o[14] = (c) => l.value.scout.share_notes = c),
            label: "Share scout notes with extraction",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        l.value.scout.mode === "agent" ? (a(), n(F, { key: 5 }, [
          o[52] || (o[52] = t("h4", null, "Agent tools", -1)),
          (a(!0), n(F, null, H(p(i), (c) => (a(), n("div", {
            key: c,
            class: "toggle-row"
          }, [
            t("span", null, d(p(at)(c)), 1),
            f(_, {
              "model-value": l.value.scout.tools.includes(c),
              label: p(at)(c),
              disabled: e.readonly,
              "onUpdate:modelValue": (W) => h(c, W)
            }, null, 8, ["model-value", "label", "disabled", "onUpdate:modelValue"])
          ]))), 128))
        ], 64)) : g("", !0)
      ], 64)) : g("", !0),
      e.stage === "deep" ? (a(), n(F, { key: 3 }, [
        t("div", hs, [
          o[55] || (o[55] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.deep.enabled,
            "onUpdate:modelValue": o[15] || (o[15] = (c) => l.value.deep.enabled = c),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        f(Yn, {
          fields: m.value,
          parallel: l.value.deep.parallel_fields,
          queries: l.value.deep.max_queries,
          "per-query": l.value.deep.chunks_per_query,
          cap: l.value.deep.chunk_cap
        }, null, 8, ["fields", "parallel", "queries", "per-query", "cap"]),
        t("div", ys, [
          o[56] || (o[56] = t("span", { id: "read-label" }, "Reads", -1)),
          f(ye, {
            modelValue: l.value.deep.read,
            "onUpdate:modelValue": o[16] || (o[16] = (c) => l.value.deep.read = c),
            "labelled-by": "read-label",
            options: [{ value: "chunks", label: "Retrieved chunks" }, { value: "sections", label: "Whole sections" }]
          }, null, 8, ["modelValue"]),
          o[57] || (o[57] = t("small", null, "Whole sections suit clauses that span many passages; long sections fall back to chunks.", -1))
        ]),
        o[60] || (o[60] = t("h4", null, "Models", -1)),
        t("div", ks, [
          o[58] || (o[58] = t("span", null, "Analysis", -1)),
          f(fe, {
            value: l.value.deep.model,
            capability: "generate",
            "labelled-by": "model-deep",
            onSelect: o[17] || (o[17] = (c) => l.value.deep.model = c)
          }, null, 8, ["value"])
        ]),
        t("div", $s, [
          o[59] || (o[59] = t("span", null, "Query writer", -1)),
          f(fe, {
            value: l.value.deep.query_model,
            capability: "generate",
            "labelled-by": "model-deep-query",
            onSelect: o[18] || (o[18] = (c) => l.value.deep.query_model = c)
          }, null, 8, ["value"])
        ]),
        o[61] || (o[61] = t("h4", null, "Reach", -1)),
        f(ae, {
          modelValue: l.value.deep.parallel_fields,
          "onUpdate:modelValue": o[19] || (o[19] = (c) => l.value.deep.parallel_fields = c),
          label: "Fields at a time",
          min: u("parallel_fields").min,
          max: u("parallel_fields").max,
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.max_queries,
          "onUpdate:modelValue": o[20] || (o[20] = (c) => l.value.deep.max_queries = c),
          label: "Queries per field",
          min: u("max_queries").min,
          max: u("max_queries").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.chunks_per_query,
          "onUpdate:modelValue": o[21] || (o[21] = (c) => l.value.deep.chunks_per_query = c),
          label: "Chunks per query",
          min: u("chunks_per_query").min,
          max: u("chunks_per_query").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.chunk_cap,
          "onUpdate:modelValue": o[22] || (o[22] = (c) => l.value.deep.chunk_cap = c),
          label: "Chunk cap per field",
          min: u("chunk_cap").min,
          max: u("chunk_cap").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.min_similarity,
          "onUpdate:modelValue": o[23] || (o[23] = (c) => l.value.deep.min_similarity = c),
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
        f(ae, {
          modelValue: l.value.deep.query_temperature,
          "onUpdate:modelValue": o[24] || (o[24] = (c) => l.value.deep.query_temperature = c),
          label: "Query writing",
          min: u("query_temperature").min,
          max: u("query_temperature").max,
          step: 0.1,
          hints: ["Precise", "Varied"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.analysis_temperature,
          "onUpdate:modelValue": o[25] || (o[25] = (c) => l.value.deep.analysis_temperature = c),
          label: "Analysis",
          min: u("analysis_temperature").min,
          max: u("analysis_temperature").max,
          step: 0.1,
          hints: ["Precise", "Varied"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])
      ], 64)) : g("", !0),
      e.stage === "extract" ? (a(), n(F, { key: 4 }, [
        t("div", xs, [
          o[63] || (o[63] = t("span", { id: "extract-reads-label" }, "Read values from", -1)),
          f(ye, {
            modelValue: y.value,
            "onUpdate:modelValue": o[26] || (o[26] = (c) => y.value = c),
            "labelled-by": "extract-reads-label",
            name: "Read values from",
            options: [{ value: "text", label: "Text" }, { value: "pages", label: "Page images" }],
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        y.value === "pages" ? (a(), n(F, { key: 0 }, [
          o[64] || (o[64] = t("p", { class: "muted" }, "Extraction and visual support need models with vision. Text retrieval selects pages; section boundaries that share a page are unsupported.", -1)),
          f(ae, {
            modelValue: q.value,
            "onUpdate:modelValue": o[27] || (o[27] = (c) => q.value = c),
            label: "Page images per call",
            min: u("max_pages").min,
            max: u("max_pages").max,
            disabled: e.readonly,
            note: "The context budget can admit fewer pages."
          }, null, 8, ["modelValue", "min", "max", "disabled"])
        ], 64)) : g("", !0),
        o[66] || (o[66] = t("h4", null, "Models", -1)),
        t("div", ws, [
          o[65] || (o[65] = t("span", null, "Extraction", -1)),
          f(fe, {
            value: l.value.extract.model,
            capability: "generate",
            "labelled-by": "model-extract",
            onSelect: o[28] || (o[28] = (c) => l.value.extract.model = c)
          }, null, 8, ["value"])
        ]),
        o[67] || (o[67] = t("h4", null, "Field groups", -1)),
        t("ul", Vs, [
          (a(!0), n(F, null, H(r.value, (c) => (a(), n("li", {
            key: c.name
          }, [
            t("span", null, d(c.name), 1),
            t("span", Ss, d(c.fields.length) + " field" + d(c.fields.length === 1 ? "" : "s"), 1)
          ]))), 128))
        ]),
        r.value.length ? g("", !0) : (a(), n("p", Cs, "No fields yet.")),
        f(ae, {
          modelValue: l.value.extract.max_fields_per_call,
          "onUpdate:modelValue": o[29] || (o[29] = (c) => l.value.extract.max_fields_per_call = c),
          label: "Fields per call",
          min: u("max_fields_per_call").min,
          max: u("max_fields_per_call").max,
          disabled: e.readonly,
          note: `${p(kt)(e.config)} extraction call${p(kt)(e.config) === 1 ? "" : "s"} per document. Groups larger than this are split.`
        }, null, 8, ["modelValue", "min", "max", "disabled", "note"]),
        f(ae, {
          modelValue: l.value.extract.max_output_tokens,
          "onUpdate:modelValue": o[30] || (o[30] = (c) => l.value.extract.max_output_tokens = c),
          label: "Output limit",
          min: u("max_output_tokens").min,
          max: u("max_output_tokens").max,
          log: "",
          step: 64,
          unit: "tokens",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])
      ], 64)) : g("", !0),
      e.stage === "verify" ? (a(), n(F, { key: 5 }, [
        t("div", Es, [
          o[68] || (o[68] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.verify.enabled,
            "onUpdate:modelValue": o[31] || (o[31] = (c) => l.value.verify.enabled = c),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", Us, [
          t("span", null, [
            o[69] || (o[69] = A("Quotes exist", -1)),
            t("small", null, d(y.value === "pages" ? "Text agreement is informational; visual support determines verification." : "Each quote is matched against the document text. No model call."), 1)
          ]),
          f(_, {
            modelValue: l.value.verify.check_quotes,
            "onUpdate:modelValue": o[32] || (o[32] = (c) => l.value.verify.check_quotes = c),
            label: "Quotes exist",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", qs, [
          t("span", null, [
            o[70] || (o[70] = A("Quotes support values", -1)),
            t("small", null, d(y.value === "pages" ? "A vision model checks the quote and value against physical page images." : "A model confirms each quote supports its value."), 1)
          ]),
          f(_, {
            "model-value": l.value.verify.check_support,
            "onUpdate:modelValue": B,
            label: "Quotes support values",
            disabled: e.readonly
          }, null, 8, ["model-value", "disabled"])
        ]),
        l.value.verify.check_support ? (a(), n(F, { key: 0 }, [
          t("div", Ns, [
            o[71] || (o[71] = t("span", null, [
              A("Check completeness"),
              t("small", null, "Check the requested text and lists against additional source passages. Adds input tokens; completeness can remain unknown.")
            ], -1)),
            f(_, {
              "model-value": l.value.verify.check_completeness === !0,
              "onUpdate:modelValue": o[33] || (o[33] = (c) => l.value.verify.check_completeness = c),
              label: "Check completeness",
              disabled: e.readonly
            }, null, 8, ["model-value", "disabled"])
          ]),
          o[73] || (o[73] = t("h4", null, "Models", -1)),
          t("div", As, [
            o[72] || (o[72] = t("span", null, "Checker", -1)),
            f(fe, {
              value: l.value.verify.model,
              capability: "generate",
              "labelled-by": "model-verify",
              onSelect: o[34] || (o[34] = (c) => l.value.verify.model = c)
            }, null, 8, ["value"])
          ])
        ], 64)) : g("", !0)
      ], 64)) : g("", !0)
    ], 8, Xn));
  }
}), Fs = {
  class: "diagram chunk-diagram",
  "aria-hidden": "true"
}, Bs = {
  viewBox: "0 0 100 34",
  preserveAspectRatio: "none"
}, Rs = ["x", "y", "width"], Ls = ["x", "width"], Os = /* @__PURE__ */ K({
  __name: "ChunkDiagram",
  props: {
    size: {},
    overlap: {}
  },
  setup(e) {
    const s = e, l = N(() => Math.min(0.9, Math.max(0, s.overlap / s.size))), u = N(() => {
      const i = 100 / (3 - 2 * l.value);
      return [0, 1, 2].map((m) => ({ x: m * i * (1 - l.value), w: i }));
    });
    return (i, m) => (a(), n("figure", Fs, [
      (a(), n("svg", Bs, [
        (a(!0), n(F, null, H(u.value, (b, r) => (a(), n("rect", {
          key: r,
          x: b.x,
          y: r % 2 ? 14 : 4,
          width: b.w,
          height: "14",
          rx: "2",
          class: "chunk"
        }, null, 8, Rs))), 128)),
        (a(), n(F, null, H([1, 2], (b) => t("rect", {
          key: "o" + b,
          x: u.value[b].x,
          y: 4,
          width: u.value[b - 1].x + u.value[b - 1].w - u.value[b].x,
          height: "24",
          class: "shared"
        }, null, 8, Ls)), 64))
      ])),
      t("figcaption", null, d(e.size.toLocaleString()) + " tokens per chunk · " + d(e.overlap.toLocaleString()) + " shared with the next (" + d(Math.round(l.value * 100)) + "%)", 1)
    ]));
  }
}), Ps = ["disabled"], Ts = { class: "muted" }, js = { class: "toggle-row" }, Ds = { class: "toggle-row" }, Is = { class: "label-block" }, zs = {
  key: 0,
  id: "context-model",
  class: "model-role"
}, Ws = { class: "label-block" }, Hs = {
  id: "embedding-model",
  class: "model-role"
}, Gs = { class: "toggle-row" }, Ks = {
  key: 1,
  id: "highlighter-model",
  class: "model-role"
}, Qs = /* @__PURE__ */ K({
  __name: "DocumentInspector",
  props: {
    config: {},
    retention: {},
    readonly: { type: Boolean }
  },
  setup(e) {
    const s = e, l = N(() => s.config.retrieval), u = N({ get: () => s.config.retention ?? "", set: (B) => {
      B.trim() ? s.config.retention = B.trim() : delete s.config.retention;
    } }), i = [{ value: "keyword", label: "Keyword", note: "Exact words and numbers" }, { value: "semantic", label: "Semantic", note: "Meaning, even with other wording" }, { value: "hybrid", label: "Hybrid", note: "Both, merged by rank" }], m = [{ value: "none", label: "None", note: "Chunks are embedded as they are." }, { value: "headings", label: "Headings", note: 'Each chunk is embedded with its heading path, for example "Article 2 › Purchase price". No model call.' }, { value: "generated", label: "Generated", note: "A model writes one or two sentences placing each chunk in the document before it is embedded. One call per eight chunks, kept with the processed document." }], b = et("chunk_size"), r = et("overlap"), y = et("section_budget"), q = N(() => Math.min(r.max, l.value.chunk_size - 50));
    return (B, w) => (a(), n("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      t("p", Ts, "The upload's text is split into chunks and indexed once per document and settings; processed copies expire after " + d(e.retention) + ".", 1),
      t("label", null, [
        w[12] || (w[12] = A("Retention window", -1)),
        G(t("input", {
          "onUpdate:modelValue": w[0] || (w[0] = (h) => u.value = h),
          "aria-label": "Retention window",
          placeholder: "Global setting"
        }, null, 512), [
          [ee, u.value]
        ]),
        w[13] || (w[13] = t("small", null, "Duration for new processed documents and runs, for example 24h. Leave empty to use the global Docscout setting. Existing records keep their expiry.", -1))
      ]),
      w[22] || (w[22] = t("h4", null, "Chunks", -1)),
      f(Os, {
        size: l.value.chunk_size,
        overlap: l.value.overlap
      }, null, 8, ["size", "overlap"]),
      f(ae, {
        modelValue: l.value.chunk_size,
        "onUpdate:modelValue": w[1] || (w[1] = (h) => l.value.chunk_size = h),
        label: "Chunk size",
        min: p(b).min,
        max: p(b).max,
        step: 50,
        log: "",
        unit: "tokens",
        hints: ["Precise", "More context"],
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      f(ae, {
        modelValue: l.value.overlap,
        "onUpdate:modelValue": w[2] || (w[2] = (h) => l.value.overlap = h),
        label: "Overlap",
        min: p(r).min,
        max: q.value,
        step: 10,
        unit: "tokens",
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      t("div", js, [
        w[14] || (w[14] = t("span", null, [
          A("Split by headings"),
          t("small", null, "A chunk never crosses a heading.")
        ], -1)),
        f(_, {
          modelValue: l.value.split_headings,
          "onUpdate:modelValue": w[3] || (w[3] = (h) => l.value.split_headings = h),
          label: "Split by headings",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      t("div", Ds, [
        w[15] || (w[15] = t("span", null, [
          A("Keep tables whole"),
          t("small", null, "Table rows stay together in one chunk up to the chunk size.")
        ], -1)),
        f(_, {
          modelValue: l.value.keep_tables,
          "onUpdate:modelValue": w[4] || (w[4] = (h) => l.value.keep_tables = h),
          label: "Keep tables whole",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      f(ae, {
        modelValue: l.value.section_budget,
        "onUpdate:modelValue": w[5] || (w[5] = (h) => l.value.section_budget = h),
        label: "Section budget",
        min: p(y).min,
        max: p(y).max,
        step: 100,
        log: "",
        unit: "tokens",
        note: "Sections longer than this are read as chunks instead.",
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      w[23] || (w[23] = t("h4", null, "Context", -1)),
      t("div", Is, [
        w[16] || (w[16] = t("span", { id: "context-label" }, "Chunk context", -1)),
        f(ye, {
          modelValue: l.value.context,
          "onUpdate:modelValue": w[6] || (w[6] = (h) => l.value.context = h),
          "labelled-by": "context-label",
          options: m
        }, null, 8, ["modelValue"]),
        t("small", null, d(m.find((h) => h.value === l.value.context)?.note), 1)
      ]),
      l.value.context === "generated" ? (a(), n("div", zs, [
        w[17] || (w[17] = t("span", null, "Context writer", -1)),
        f(fe, {
          value: l.value.context_model,
          capability: "generate",
          "labelled-by": "context-model",
          onSelect: w[7] || (w[7] = (h) => l.value.context_model = h)
        }, null, 8, ["value"])
      ])) : g("", !0),
      w[24] || (w[24] = t("h4", null, "Search", -1)),
      t("div", Ws, [
        w[18] || (w[18] = t("span", { id: "mode-label" }, "Search mode", -1)),
        f(ye, {
          modelValue: l.value.search_mode,
          "onUpdate:modelValue": w[8] || (w[8] = (h) => l.value.search_mode = h),
          "labelled-by": "mode-label",
          options: i
        }, null, 8, ["modelValue"]),
        t("small", null, d(i.find((h) => h.value === l.value.search_mode)?.note), 1)
      ]),
      w[25] || (w[25] = t("h4", null, "Models", -1)),
      t("div", Hs, [
        w[19] || (w[19] = t("span", null, "Embedding", -1)),
        f(fe, {
          value: l.value.embedding_model,
          capability: "embed",
          "labelled-by": "embedding-model",
          onSelect: w[9] || (w[9] = (h) => l.value.embedding_model = h)
        }, null, 8, ["value"])
      ]),
      t("div", Gs, [
        w[20] || (w[20] = t("span", null, [
          A("Highlighter"),
          t("small", null, "A small model marks what each field needs before extraction.")
        ], -1)),
        f(_, {
          modelValue: l.value.highlighter,
          "onUpdate:modelValue": w[10] || (w[10] = (h) => l.value.highlighter = h),
          label: "Highlighter",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      l.value.highlighter ? (a(), n("div", Ks, [
        w[21] || (w[21] = t("span", null, "Highlighter", -1)),
        f(fe, {
          value: l.value.highlighter_model,
          capability: "generate",
          "labelled-by": "highlighter-model",
          onSelect: w[11] || (w[11] = (h) => l.value.highlighter_model = h)
        }, null, 8, ["value"])
      ])) : g("", !0)
    ], 8, Ps));
  }
}), Js = ["inert"], Ys = { class: "canvas-inner" }, Xs = {
  class: "block fields-block",
  "aria-labelledby": "fields-head"
}, Zs = { class: "block-head" }, _s = ["aria-expanded"], eo = { class: "count" }, to = {
  key: 0,
  class: "block-peek"
}, lo = {
  key: 1,
  class: "field-add-actions push"
}, ao = ["aria-expanded", "aria-controls", "disabled"], no = ["disabled"], so = {
  id: "fields-body",
  class: "block-body"
}, oo = {
  key: 0,
  class: "block-empty"
}, io = { class: "field-tree" }, uo = ["id"], ro = {
  class: "tree-indent",
  "aria-hidden": "true"
}, co = { class: "shape-preview" }, vo = { class: "kx-focus-outline" }, mo = {
  key: 0,
  class: "field-error",
  role: "alert"
}, po = {
  key: 1,
  class: "preview-grid"
}, fo = { "aria-label": "Output shape" }, bo = { "aria-label": "Example output" }, go = {
  class: "block",
  "aria-labelledby": "flow-head"
}, ho = { class: "block-head" }, yo = ["aria-expanded"], ko = { class: "count" }, $o = {
  key: 0,
  class: "block-peek"
}, xo = {
  id: "flow-body",
  class: "flow",
  "aria-label": "Extraction flow"
}, wo = { class: "node-icon" }, Vo = { class: "node-main" }, So = { class: "node-summary" }, Co = { class: "node-side" }, Eo = { class: "chip model" }, Uo = { class: "branches" }, qo = { class: "branch" }, No = { class: "branch" }, Ao = { class: "node-icon" }, Mo = { class: "node-main" }, Fo = { class: "node-summary" }, Bo = ["aria-labelledby", "role", "aria-modal"], Ro = ["aria-valuenow"], Lo = { class: "side-panel-head" }, Oo = { class: "side-panel-icon" }, Po = ["id"], To = ["aria-label", "title"], jo = { class: "node-breadcrumb mono" }, Do = {
  key: 0,
  class: "move-node",
  "aria-label": "Move node"
}, Io = {
  key: 0,
  value: ""
}, zo = {
  key: 1,
  value: "",
  disabled: ""
}, Wo = ["value"], Ho = ["disabled"], Go = ["disabled"], Ko = {
  key: 4,
  class: "inspector-form"
}, Qo = { class: "output-list" }, Jo = { class: "mono" }, Yo = { class: "chip" }, Xo = { class: "rail-label" }, tt = 400, We = 320, Zo = /* @__PURE__ */ K({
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
    const s = e, l = Le(e, "title"), u = Le(e, "description"), i = R({ kind: "document" });
    function m(k, v) {
      try {
        const E = localStorage.getItem(`docscout.${k}`);
        return E === null ? v : E === "1";
      } catch {
        return v;
      }
    }
    function b(k, v) {
      try {
        localStorage.setItem(`docscout.${k}`, v ? "1" : "0");
      } catch {
      }
    }
    const r = R(m("panel", !0)), y = R(m("fields", !0)), q = R(m("flow", !0));
    function B() {
      try {
        const k = Number(localStorage.getItem("docscout.panelWidth"));
        return k >= We ? k : tt;
      } catch {
        return tt;
      }
    }
    const w = R(B()), h = () => {
      const k = j.value?.clientWidth;
      return k ? Math.max(We, k - 420) : Number.POSITIVE_INFINITY;
    };
    function C(k, v = !0) {
      if (w.value = Math.round(Math.min(h(), Math.max(We, k))), v)
        try {
          localStorage.setItem("docscout.panelWidth", String(w.value));
        } catch {
        }
    }
    const o = R(!1);
    function c(k) {
      const v = k.currentTarget, E = k.clientX, Y = w.value;
      v.setPointerCapture(k.pointerId), o.value = !0;
      const Z = (le) => C(Y + (E - le.clientX), !1), ne = () => {
        o.value = !1, C(w.value), v.removeEventListener("pointermove", Z), v.removeEventListener("pointerup", ne);
      };
      v.addEventListener("pointermove", Z), v.addEventListener("pointerup", ne);
    }
    function W(k) {
      k.key === "ArrowLeft" ? (C(w.value + 24), k.preventDefault()) : k.key === "ArrowRight" && (C(w.value - 24), k.preventDefault());
    }
    let $ = null;
    const U = R(), P = ke();
    async function M(k) {
      if (r.value = k, !O.value) {
        b("panel", k);
        return;
      }
      if (!k && $) {
        const v = $;
        $ = null, await Ee(), v.focus();
      }
    }
    function T(k) {
      const v = k === "fields" ? y : q;
      v.value = !v.value, b(k, v.value);
    }
    const j = R(), O = R(!1);
    let re;
    qe(() => {
      re = new ResizeObserver(([k]) => {
        const v = O.value;
        O.value = k.contentRect.width < 1e3, O.value && !v && (r.value = !1), !O.value && v && (r.value = m("panel", !0));
      }), j.value && re.observe(j.value);
    }), St(() => re?.disconnect());
    const ue = R();
    me(i, async () => {
      await Ee(), ue.value && (ue.value.scrollTop = 0);
    });
    async function te(k) {
      O.value && !r.value && ($ = j.value?.getRootNode()?.activeElement), i.value = k, r.value = !0, O.value && (await Ee(), U.value?.focus());
    }
    const se = (k) => JSON.stringify(k) === JSON.stringify(i.value), $e = N(() => i.value.kind === "field" ? s.config.fields[i.value.index] : void 0), z = N(() => Je(s.config.fields)), S = N(() => i.value.kind === "field" ? z.value.find((k) => k.key === de(i.value.index, i.value.trail ?? [])) : void 0), V = N(() => S.value?.key ?? ""), x = N(() => {
      const k = S.value;
      return !k || k.trail.at(-1) === "item" || !k.trail.length ? void 0 : z.value.find((E) => E.key === de(k.field, k.trail.slice(0, -1))).shape.properties.filter((E) => E !== k.shape).map((E) => E.name);
    }), I = R("");
    me(V, () => {
      I.value = "";
    });
    const D = N(() => S.value ? _l(s.config.fields, S.value) : []), ge = N(() => {
      const k = ql(s.config.fields.map(Q));
      return k ? `Group path collides with field ${k}.` : "";
    }), je = N(() => ge.value ? null : Vt(s.config.fields)), Tt = N(() => ge.value ? null : Vt(s.config.fields, !0)), ut = N(() => {
      const k = i.value;
      return k.kind === "stage" ? xe[k.stage] : k.kind === "field" ? S.value?.trail.length ? S.value.path : $e.value?.name || "New field" : k.kind === "document" ? "Read document" : k.kind === "output" ? "Output" : "Details";
    }), jt = N(() => {
      const k = i.value;
      return k.kind === "stage" ? it[k.stage] : k.kind === "field" ? "tabler:forms" : k.kind === "document" ? "tabler:file-text" : k.kind === "output" ? "tabler:braces" : "tabler:info-circle";
    }), Dt = N(() => s.config.fields.filter((k, v) => !(i.value.kind === "field" && i.value.index === v)).map(Q)), It = N(() => s.config.stages.deep.enabled), zt = N(() => s.config.stages.map.enabled), Wt = N(() => Pe(s.config.fields.map(Q))), De = R(!1), dt = R(), rt = ke();
    function Ht(k, v) {
      for (const E of s.config.fields) (E.group === k || E.group.startsWith(k + ".")) && (E.group = v + E.group.slice(k.length));
    }
    const Gt = (k) => 320 - Math.max(0, ...s.config.fields.filter((v) => v.group === k || v.group.startsWith(k + ".")).map((v) => v.group.length - k.length));
    function Kt() {
      y.value = !0, De.value = !0;
    }
    async function ct() {
      De.value = !1, await Ee(), dt.value.focus();
    }
    function Qt(k) {
      s.config.fields.push({ ...nt(), group: k }), ct();
    }
    const Jt = N(() => [...new Set(s.config.fields.map((k) => k.group.trim()).filter(Boolean))]), Yt = (k) => At(s.config.fields[k], s.config.fields.filter((v, E) => E !== k).map(Q)), vt = ["map", "prefetch", "scout", "deep", "extract", "verify"], Xt = N(() => vt.filter((k) => Qe(s.config, k)).map((k) => xe[k]).join(" · ")), Zt = N(() => s.config.fields.map((k) => k.name || "New field").join(", ")), _t = N(() => vt.filter((k) => Qe(s.config, k)).length), we = (k) => s.result?.trace.find((v) => v.kind === k);
    function mt(k = "") {
      s.config.fields.push({ ...nt(), group: k }), y.value = !0, te({ kind: "field", index: s.config.fields.length - 1 });
    }
    function el(k) {
      s.config.fields.splice(k, 1), i.value = { kind: "document" };
    }
    function pe(k, v = []) {
      te({ kind: "field", index: k, ...v.length ? { trail: v } : {} });
    }
    function pt(k, v) {
      const E = z.value.find((Y) => Y.key === de(k, v));
      E.shape.properties.push(Nt()), pe(k, [...v, E.shape.properties.length - 1]);
    }
    function tl() {
      const k = S.value;
      if (!k.trail.length) {
        el(k.field);
        return;
      }
      const v = z.value.find((E) => E.key === de(k.field, k.trail.slice(0, -1)));
      v.shape.properties.splice(k.trail.at(-1), 1), pe(v.field, v.trail);
    }
    function ll(k, v, E) {
      if (v.length) {
        const Z = z.value.find((oe) => oe.key === de(k, v.slice(0, -1))).shape.properties, ne = v.at(-1), le = ne + E;
        if (le < 0 || le >= Z.length) return;
        [Z[ne], Z[le]] = [Z[le], Z[ne]], pe(k, [...v.slice(0, -1), le]);
      } else {
        const Y = s.config.fields.map((le, oe) => le.group === s.config.fields[k].group ? oe : -1).filter((le) => le >= 0), Z = Y[Y.indexOf(k) + E];
        if (Z === void 0) return;
        const ne = s.config.fields;
        [ne[k], ne[Z]] = [ne[Z], ne[k]], pe(Z);
      }
    }
    function al() {
      const k = S.value, v = D.value.find((Y) => Y.key === I.value), E = ea(s.config.fields, k, v);
      pe(E.field, E.trail);
    }
    function nl(k) {
      const v = S.value?.shape;
      s.config.fields.splice(0, s.config.fields.length, ...s.config.fields.filter((Y) => Y.group !== k && !Y.group.startsWith(k + ".")));
      const E = z.value.find((Y) => Y.shape === v);
      E ? pe(E.field, E.trail) : i.value = { kind: "document" };
    }
    function sl(k, v) {
      const E = k.split(".").slice(0, -1).join(".");
      let Z = Pe(s.config.fields.map(Q));
      for (const ie of E.split(".").filter(Boolean)) Z = Z.children.find((dl) => dl.name === ie);
      const ne = Z.children.findIndex((ie) => ie.path === k), le = Z.children[ne + v]?.path;
      if (!le) return;
      const oe = s.config.fields.filter((ie) => ie.group === k || ie.group.startsWith(k + ".")), Ie = s.config.fields.filter((ie) => ie.group === le || ie.group.startsWith(le + ".")), Ne = s.config.fields, il = Math.min(Ne.indexOf(oe[0]), Ne.indexOf(Ie[0])), bt = Ne.filter((ie) => !oe.includes(ie) && !Ie.includes(ie));
      bt.splice(il, 0, ...v > 0 ? [...Ie, ...oe] : [...oe, ...Ie]);
      const ul = S.value?.shape;
      Ne.splice(0, Ne.length, ...bt);
      const _e = z.value.find((ie) => ie.shape === ul);
      _e && pe(_e.field, _e.trail);
    }
    const ol = (k) => k.type === "list" ? `list of ${k.item?.type}` : k.type, ft = N({ get: () => s.config.tags.join(", "), set: (k) => {
      s.config.tags = [...new Set(k.split(",").map((v) => v.trim()).filter(Boolean))];
    } });
    return (k, v) => (a(), n("div", {
      ref_key: "root",
      ref: j,
      class: X(["builder", { narrow: O.value, "panel-open": r.value, resizing: o.value }])
    }, [
      t("div", {
        class: "canvas",
        inert: O.value && r.value
      }, [
        t("div", Ys, [
          t("section", Xs, [
            t("header", Zs, [
              t("button", {
                type: "button",
                class: "collapse",
                "aria-expanded": y.value,
                "aria-controls": "fields-body",
                onClick: v[0] || (v[0] = (E) => T("fields"))
              }, [
                f(p(L), {
                  icon: y.value ? "tabler:chevron-down" : "tabler:chevron-right"
                }, null, 8, ["icon"]),
                v[23] || (v[23] = t("h2", { id: "fields-head" }, "Fields", -1)),
                t("span", eo, d(e.config.fields.length), 1)
              ], 8, _s),
              !y.value && e.config.fields.length ? (a(), n("span", to, d(Zt.value), 1)) : g("", !0),
              e.readonly ? g("", !0) : (a(), n("div", lo, [
                t("button", {
                  ref_key: "addGroupButton",
                  ref: dt,
                  type: "button",
                  class: "kx-btn kx-btn-ghost kx-focus-halo sm",
                  "aria-label": "Add group",
                  "aria-expanded": De.value,
                  "aria-controls": p(rt),
                  disabled: e.config.fields.length >= 100,
                  onClick: Kt
                }, [
                  f(p(L), { icon: "tabler:folder-plus" }),
                  v[24] || (v[24] = A("Add group", -1))
                ], 8, ao),
                t("button", {
                  type: "button",
                  class: "kx-btn kx-btn-ghost kx-focus-halo sm",
                  disabled: e.config.fields.length >= 100,
                  onClick: v[1] || (v[1] = (E) => mt())
                }, [
                  f(p(L), { icon: "tabler:plus" }),
                  v[25] || (v[25] = A("Add field", -1))
                ], 8, no)
              ]))
            ]),
            G(t("div", so, [
              e.config.fields.length ? g("", !0) : (a(), n("p", oo, "Add the values to pull from each document.")),
              t("div", io, [
                De.value && !e.readonly ? (a(), n("div", {
                  key: 0,
                  id: p(rt),
                  class: "group-create-row"
                }, [
                  t("span", ro, [
                    f(p(L), { icon: "tabler:folder-plus" })
                  ]),
                  f(Bt, {
                    "input-label": "New group path",
                    "save-label": "Create group",
                    "cancel-label": "Cancel group creation",
                    onSave: Qt,
                    onCancel: ct
                  })
                ], 8, uo)) : g("", !0),
                f(Re, { node: Wt.value }, {
                  header: ve(({ path: E, label: Y, count: Z, first: ne, last: le }) => [
                    f(Za, {
                      path: E,
                      name: Y,
                      count: Z,
                      first: ne,
                      last: le,
                      "max-length": Gt(E),
                      "can-add": e.config.fields.length < 100,
                      readonly: e.readonly,
                      onRename: (oe) => Ht(E, oe),
                      onAdd: (oe) => mt(E),
                      onReorder: (oe) => sl(E, oe),
                      onRemove: (oe) => nl(E)
                    }, null, 8, ["path", "name", "count", "first", "last", "max-length", "can-add", "readonly", "onRename", "onAdd", "onReorder", "onRemove"])
                  ]),
                  default: ve(({ index: E }) => [
                    f($n, {
                      shape: e.config.fields[E],
                      field: E,
                      trail: [],
                      path: p(Q)(e.config.fields[E]) || "New field",
                      selected: V.value,
                      readonly: e.readonly,
                      error: Yt(E),
                      first: !e.config.fields.slice(0, E).some((Y) => Y.group === e.config.fields[E].group),
                      last: !e.config.fields.slice(E + 1).some((Y) => Y.group === e.config.fields[E].group),
                      onSelect: pe,
                      onAdd: pt,
                      onReorder: ll
                    }, null, 8, ["shape", "field", "path", "selected", "readonly", "error", "first", "last"])
                  ]),
                  _: 1
                }, 8, ["node"])
              ]),
              t("details", co, [
                t("summary", vo, [
                  f(p(L), { icon: "tabler:braces" }),
                  v[26] || (v[26] = A("Output preview", -1))
                ]),
                ge.value ? (a(), n("p", mo, d(ge.value), 1)) : (a(), n("div", po, [
                  t("div", null, [
                    v[27] || (v[27] = t("h3", null, "Output shape", -1)),
                    t("pre", fo, d(JSON.stringify(je.value, null, 2)), 1)
                  ]),
                  t("div", null, [
                    v[28] || (v[28] = t("h3", null, "Example value", -1)),
                    t("pre", bo, d(JSON.stringify(Tt.value, null, 2)), 1)
                  ])
                ])),
                v[29] || (v[29] = t("small", null, "Example values illustrate the shape; extracted values come from your document.", -1))
              ])
            ], 512), [
              [Ke, y.value]
            ])
          ]),
          t("section", go, [
            t("header", ho, [
              t("button", {
                type: "button",
                class: "collapse",
                "aria-expanded": q.value,
                "aria-controls": "flow-body",
                onClick: v[2] || (v[2] = (E) => T("flow"))
              }, [
                f(p(L), {
                  icon: q.value ? "tabler:chevron-down" : "tabler:chevron-right"
                }, null, 8, ["icon"]),
                v[30] || (v[30] = t("h2", { id: "flow-head" }, "Flow", -1)),
                t("span", ko, d(_t.value) + " of 6", 1)
              ], 8, yo),
              q.value ? g("", !0) : (a(), n("span", $o, d(Xt.value), 1)),
              t("button", {
                type: "button",
                class: X(["kx-btn kx-btn-ghost kx-focus-halo sm push", { on: se({ kind: "details" }) }]),
                onClick: v[3] || (v[3] = (E) => te({ kind: "details" }))
              }, [
                f(p(L), { icon: "tabler:info-circle" }),
                v[31] || (v[31] = A("Details", -1))
              ], 2)
            ]),
            G(t("div", xo, [
              t("button", {
                type: "button",
                class: X(["node kx-focus-halo fixed", { active: se({ kind: "document" }) }]),
                onClick: v[4] || (v[4] = (E) => te({ kind: "document" }))
              }, [
                t("span", wo, [
                  f(p(L), { icon: "tabler:file-text" })
                ]),
                t("span", Vo, [
                  v[32] || (v[32] = t("span", { class: "node-title" }, "Read document", -1)),
                  t("span", So, d(p(Nl)(e.config.retrieval)), 1)
                ]),
                t("span", Co, [
                  t("span", Eo, d(p(Ut)(e.config.retrieval.embedding_model)), 1)
                ])
              ], 2),
              v[37] || (v[37] = t("div", { class: "connector" }, null, -1)),
              f(Ve, {
                stage: "map",
                config: e.config,
                active: se({ kind: "stage", stage: "map" }),
                trace: we("map"),
                readonly: e.readonly,
                onSelect: v[5] || (v[5] = (E) => te({ kind: "stage", stage: "map" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              v[38] || (v[38] = t("div", {
                class: "fork",
                "aria-hidden": "true"
              }, [
                t("span")
              ], -1)),
              t("div", Uo, [
                t("div", qo, [
                  v[33] || (v[33] = t("span", { class: "branch-label" }, "Evidence", -1)),
                  f(Ve, {
                    stage: "prefetch",
                    config: e.config,
                    active: se({ kind: "stage", stage: "prefetch" }),
                    trace: we("prefetch"),
                    readonly: e.readonly,
                    onSelect: v[6] || (v[6] = (E) => te({ kind: "stage", stage: "prefetch" }))
                  }, null, 8, ["config", "active", "trace", "readonly"]),
                  v[34] || (v[34] = t("div", { class: "connector" }, null, -1)),
                  f(Ve, {
                    stage: "scout",
                    config: e.config,
                    active: se({ kind: "stage", stage: "scout" }),
                    trace: we("scout"),
                    readonly: e.readonly,
                    onSelect: v[7] || (v[7] = (E) => te({ kind: "stage", stage: "scout" }))
                  }, null, 8, ["config", "active", "trace", "readonly"])
                ]),
                t("div", No, [
                  v[35] || (v[35] = t("span", { class: "branch-label" }, "Deep fields", -1)),
                  f(Ve, {
                    stage: "deep",
                    config: e.config,
                    active: se({ kind: "stage", stage: "deep" }),
                    trace: we("deep"),
                    readonly: e.readonly,
                    onSelect: v[8] || (v[8] = (E) => te({ kind: "stage", stage: "deep" }))
                  }, null, 8, ["config", "active", "trace", "readonly"])
                ])
              ]),
              v[39] || (v[39] = t("div", {
                class: "join",
                "aria-hidden": "true"
              }, [
                t("span")
              ], -1)),
              f(Ve, {
                stage: "extract",
                config: e.config,
                active: se({ kind: "stage", stage: "extract" }),
                trace: we("extract"),
                readonly: e.readonly,
                onSelect: v[9] || (v[9] = (E) => te({ kind: "stage", stage: "extract" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              v[40] || (v[40] = t("div", { class: "connector" }, null, -1)),
              f(Ve, {
                stage: "verify",
                config: e.config,
                active: se({ kind: "stage", stage: "verify" }),
                trace: we("verify"),
                readonly: e.readonly,
                onSelect: v[10] || (v[10] = (E) => te({ kind: "stage", stage: "verify" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              v[41] || (v[41] = t("div", { class: "connector" }, null, -1)),
              t("button", {
                type: "button",
                class: X(["node kx-focus-halo fixed", { active: se({ kind: "output" }) }]),
                onClick: v[11] || (v[11] = (E) => te({ kind: "output" }))
              }, [
                t("span", Ao, [
                  f(p(L), { icon: "tabler:braces" })
                ]),
                t("span", Mo, [
                  v[36] || (v[36] = t("span", { class: "node-title" }, "Output", -1)),
                  t("span", Fo, d(e.config.fields.length ? `${e.config.fields.length} values with evidence` : "No fields yet"), 1)
                ])
              ], 2)
            ], 512), [
              [Ke, q.value]
            ])
          ])
        ])
      ], 8, Js),
      O.value && r.value ? (a(), n("div", {
        key: 0,
        class: "scrim",
        onClick: v[12] || (v[12] = (E) => M(!1))
      })) : g("", !0),
      r.value ? G((a(), n("aside", {
        key: String(O.value),
        class: "side-panel",
        "aria-labelledby": p(P),
        role: O.value ? "dialog" : void 0,
        "aria-modal": O.value ? "true" : void 0,
        style: Oe(O.value ? void 0 : { width: `${w.value}px` }),
        onKeydown: v[21] || (v[21] = Ue((E) => O.value && M(!1), ["esc"]))
      }, [
        O.value ? g("", !0) : (a(), n("div", {
          key: 0,
          class: X(["resizer kx-focus-outline", { active: o.value }]),
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": "Resize panel",
          tabindex: "0",
          "aria-valuenow": w.value,
          "aria-valuemin": We,
          onPointerdown: be(c, ["prevent"]),
          onKeydown: W,
          onDblclick: v[13] || (v[13] = (E) => C(tt))
        }, null, 42, Ro)),
        t("header", Lo, [
          t("span", Oo, [
            f(p(L), { icon: jt.value }, null, 8, ["icon"])
          ]),
          t("h2", { id: p(P) }, d(ut.value), 9, Po),
          t("button", {
            ref_key: "closeButton",
            ref: U,
            type: "button",
            class: "kx-iconbtn kx-focus-outline push",
            "aria-label": O.value ? "Close panel" : "Collapse panel",
            title: O.value ? "Close panel" : "Collapse panel",
            onClick: v[14] || (v[14] = (E) => M(!1))
          }, [
            f(p(L), {
              icon: O.value ? "tabler:x" : "tabler:layout-sidebar-right-collapse"
            }, null, 8, ["icon"])
          ], 8, To)
        ]),
        t("div", {
          ref_key: "panelBody",
          ref: ue,
          class: "side-panel-body"
        }, [
          i.value.kind === "document" ? (a(), J(Qs, {
            key: 0,
            config: e.config,
            retention: e.retention,
            readonly: e.readonly
          }, null, 8, ["config", "retention", "readonly"])) : i.value.kind === "stage" ? (a(), J(Ms, {
            key: 1,
            stage: i.value.stage,
            config: e.config,
            readonly: e.readonly
          }, null, 8, ["stage", "config", "readonly"])) : i.value.kind === "field" && $e.value && S.value ? (a(), n(F, { key: 2 }, [
            t("p", jo, d(S.value.path), 1),
            f(Fa, {
              field: $e.value,
              shape: S.value.shape,
              depth: S.value.depth,
              "sibling-names": x.value,
              "other-names": Dt.value,
              groups: Jt.value,
              "deep-enabled": It.value,
              "map-enabled": zt.value,
              readonly: e.readonly,
              onRemove: tl,
              onAdd: v[15] || (v[15] = (E) => pt(S.value.field, S.value.trail)),
              onSelectItem: v[16] || (v[16] = (E) => pe(S.value.field, [...S.value.trail, "item"]))
            }, null, 8, ["field", "shape", "depth", "sibling-names", "other-names", "groups", "deep-enabled", "map-enabled", "readonly"]),
            !e.readonly && S.value.trail.at(-1) !== "item" ? (a(), n("fieldset", Do, [
              t("label", null, [
                v[42] || (v[42] = A("Move to parent", -1)),
                G(t("select", {
                  "onUpdate:modelValue": v[17] || (v[17] = (E) => I.value = E),
                  "aria-label": "Move to parent"
                }, [
                  S.value.trail.length ? (a(), n("option", Io, "Top-level field")) : (a(), n("option", zo, "Choose an object…")),
                  (a(!0), n(F, null, H(D.value, (E) => (a(), n("option", {
                    key: E.key,
                    value: E.key
                  }, d(E.path), 9, Wo))), 128))
                ], 512), [
                  [Ge, I.value]
                ])
              ]),
              t("button", {
                type: "button",
                class: "kx-btn kx-btn-ghost kx-focus-halo",
                "aria-label": "Move selected node",
                disabled: !I.value && !S.value.trail.length || !I.value && e.config.fields.length >= 100,
                onClick: al
              }, "Move", 8, Ho)
            ])) : g("", !0)
          ], 64)) : i.value.kind === "details" ? (a(), n("fieldset", {
            key: 3,
            class: "inspector-form",
            disabled: e.readonly
          }, [
            t("label", null, [
              v[43] || (v[43] = A("Name", -1)),
              G(t("input", {
                "onUpdate:modelValue": v[18] || (v[18] = (E) => l.value = E),
                "aria-label": "Extractor name"
              }, null, 512), [
                [ee, l.value]
              ])
            ]),
            t("label", null, [
              v[44] || (v[44] = A("Description", -1)),
              G(t("textarea", {
                "onUpdate:modelValue": v[19] || (v[19] = (E) => u.value = E),
                rows: "3",
                placeholder: "What this extractor reads"
              }, null, 512), [
                [ee, u.value]
              ])
            ]),
            t("label", null, [
              v[45] || (v[45] = A("Tags", -1)),
              G(t("input", {
                "onUpdate:modelValue": v[20] || (v[20] = (E) => ft.value = E),
                placeholder: "invoices, finance"
              }, null, 512), [
                [
                  ee,
                  ft.value,
                  void 0,
                  { lazy: !0 }
                ]
              ]),
              v[46] || (v[46] = t("small", null, "Comma separated", -1))
            ])
          ], 8, Go)) : i.value.kind === "output" ? (a(), n("div", Ko, [
            v[47] || (v[47] = t("p", { class: "muted" }, "The Test tab, agents, evaluations and Workflows all run this configuration. Each value comes with its confidence, verification and quotes with section and page; every run is recorded with its step trace.", -1)),
            t("ul", Qo, [
              (a(!0), n(F, null, H(e.config.fields, (E) => (a(), n("li", {
                key: p(Q)(E)
              }, [
                t("span", Jo, d(p(Q)(E) || "New field"), 1),
                t("span", Yo, d(ol(E)), 1)
              ]))), 128))
            ]),
            v[48] || (v[48] = t("p", { class: "muted" }, "Used by people in Test, by agents through the Docscout tools, by evals, and in Workflows as the Extract document fields block.", -1))
          ])) : g("", !0)
        ], 512)
      ], 44, Bo)), [
        [p(Pl), { disabled: !O.value }]
      ]) : O.value ? g("", !0) : (a(), n("button", {
        key: 2,
        type: "button",
        class: "rail",
        "aria-label": "Open panel",
        title: "Open panel",
        onClick: v[22] || (v[22] = (E) => M(!0))
      }, [
        f(p(L), { icon: "tabler:layout-sidebar-right-expand" }),
        t("span", Xo, d(ut.value), 1)
      ]))
    ], 2));
  }
}), _o = ["selected"], ei = {
  key: 1,
  role: "alert"
}, ti = {
  key: 2,
  class: "muted picker-pending picker-pending--list"
}, Rt = /* @__PURE__ */ K({
  __name: "UploadPicker",
  props: {
    value: {}
  },
  emits: ["select"],
  setup(e, { emit: s }) {
    const l = s, u = R(!1), i = R("");
    qe(async () => {
      try {
        await Ze("wc-multiselect", { timeoutMs: 8e3 }), u.value = !0;
      } catch (b) {
        i.value = String(b);
      }
    });
    function m(b) {
      const r = b.detail;
      l("select", r.selected[0] || "", r.labels?.[0] || "");
    }
    return (b, r) => u.value ? (a(), n("wc-multiselect", {
      key: 0,
      source: "/api/v1/uploads/list",
      "response-key": "uploads",
      "id-key": "uuid",
      "label-key": "filename",
      multi: !1,
      selected: JSON.stringify(e.value ? [e.value] : []),
      placeholder: "Choose an upload",
      onChange: m
    }, null, 40, _o)) : i.value ? (a(), n("p", ei, d(i.value), 1)) : (a(), n("span", ti, "Loading uploads…"));
  }
}), Me = (e) => e.status === "completed" || e.status === "partial" || e.status === "failed", Ce = (e) => e.metrics.length ? e.metrics.reduce((s, l) => s + l.accuracy, 0) / e.metrics.length : 0, Lt = (e) => `Visual · ${e.status}`, li = ["data-error-kind", "data-error-code"], ai = { key: 0 }, Ot = /* @__PURE__ */ K({
  __name: "FieldFailure",
  props: {
    error: {}
  },
  setup(e) {
    const s = e, l = N(() => {
      const i = s.error?.details;
      return i && typeof i == "object" && "code" in i && typeof i.code == "string" ? i.code : void 0;
    }), u = N(() => l.value === "context_budget_exceeded");
    return (i, m) => (a(), n("div", {
      class: "field-failure",
      "data-error-kind": e.error?.kind,
      "data-error-code": l.value,
      role: "note",
      "aria-label": "Field failure"
    }, [
      t("p", null, [
        t("strong", null, d(u.value ? "Context budget exceeded" : e.error?.kind), 1),
        A(" · " + d(e.error?.message), 1)
      ]),
      t("small", null, d(e.error?.retryable ? "Retryable" : "Not retryable"), 1),
      e.error?.details ? (a(), n("details", ai, [
        m[0] || (m[0] = t("summary", { class: "kx-focus-outline" }, "Error details", -1)),
        t("pre", null, d(JSON.stringify(e.error.details, null, 2)), 1)
      ])) : g("", !0)
    ], 8, li));
  }
}), ni = { class: "nested-value" }, si = { key: 0 }, oi = {
  key: 0,
  class: "muted"
}, ii = { key: 1 }, ui = { key: 2 }, He = /* @__PURE__ */ K({
  __name: "NestedValue",
  props: {
    value: {},
    schema: {}
  },
  setup(e) {
    const s = e, l = N(() => s.value !== null && typeof s.value == "object" && !Array.isArray(s.value) ? s.value : null), u = N(() => [.../* @__PURE__ */ new Set([...Object.keys(s.schema?.properties ?? {}), ...Object.keys(l.value ?? {})])]);
    function i(b) {
      if (!b) return !1;
      if (Array.isArray(b.type) && b.type.includes("null")) return !0;
      const r = Object.entries(b.properties ?? {});
      return r.length ? r.every(([y, q]) => !b.required?.includes(y) || i(q)) : !!b.items && i(b.items);
    }
    const m = N(() => i(s.schema) ? "Missing" : "—");
    return (b, r) => {
      const y = ot("NestedValue", !0);
      return a(), n("div", ni, [
        Array.isArray(e.value) ? (a(), n("ol", si, [
          (a(!0), n(F, null, H(e.value, (q, B) => (a(), n("li", { key: B }, [
            f(y, {
              value: q,
              schema: e.schema?.items
            }, null, 8, ["value", "schema"])
          ]))), 128)),
          e.value.length ? g("", !0) : (a(), n("li", oi, "Empty list"))
        ])) : l.value ? (a(), n("dl", ii, [
          (a(!0), n(F, null, H(u.value, (q) => (a(), n(F, { key: q }, [
            t("dt", null, d(q), 1),
            t("dd", null, [
              f(y, {
                value: p(Mt)(l.value, q),
                schema: e.schema?.properties?.[q]
              }, null, 8, ["value", "schema"])
            ])
          ], 64))), 128))
        ])) : (a(), n("span", ui, d(e.value === null || e.value === void 0 ? m.value : String(e.value)), 1))
      ]);
    };
  }
}), di = {
  key: 0,
  class: "verify-note",
  role: "status"
}, ri = { class: "value-list" }, ci = ["aria-expanded", "onClick"], vi = ["title"], mi = ["title"], pi = ["title"], fi = {
  key: 1,
  class: "value-checks"
}, bi = ["title"], gi = {
  key: 1,
  class: "chip warn"
}, hi = {
  key: 2,
  class: "chip warn",
  "aria-label": "Context"
}, yi = {
  key: 2,
  class: "evidence"
}, ki = { class: "value-facts" }, $i = { "aria-label": "Verification" }, xi = { key: 0 }, wi = { "aria-label": "Verification method" }, Vi = { key: 1 }, Si = { "aria-label": "Completeness" }, Ci = {
  key: 0,
  class: "muted"
}, Ei = {
  key: 1,
  class: "muted"
}, Pt = /* @__PURE__ */ K({
  __name: "ResultFields",
  props: {
    fields: {},
    pageRange: {}
  },
  setup(e) {
    const s = e, l = N(() => Pe(s.fields.map(($) => $.path))), u = R(), i = ($) => `${Math.round($ * 100)}%`, m = ($) => $ !== null && typeof $ == "object", b = ($) => Array.isArray($) ? `${$.length} items` : m($) ? `${Object.keys($).length} properties` : $ == null ? "—" : String($), r = ($) => $ >= 0.9 ? "high" : $ >= 0.7 ? "mid" : "low", y = ($) => $.codes?.includes("missing_in_sections") ? "Not in the selected sections" + (s.pageRange ? " of the searched pages" : "") : "Not in the document", q = ($) => {
      const U = $.error?.details;
      return !!U && typeof U == "object" && "code" in U && U.code === "context_budget_exceeded";
    }, B = ($) => $.complete === !0 ? "Complete" : $.complete === !1 ? "Incomplete" : "Unknown", w = ($) => !$.failed && !$.verified && !$.reason, h = ($) => !$.failed && !$.verified && !!$.reason, C = N(() => s.fields.some(($) => !$.failed) && s.fields.every(($) => $.failed || w($))), o = ($) => !$.failed && (h($) || !$.missing && $.complete === !1 || !!$.codes?.includes("context_budget_partial")), c = ($) => $.verified ? "Verified" : w($) ? "Not checked" : "Not verified", W = ($) => $.failed ? q($) ? "Context budget exceeded" : "Failed" : $.missing ? y($) : b($.value);
    return ($, U) => (a(), n(F, null, [
      C.value ? (a(), n("p", di, [
        f(p(L), { icon: "tabler:shield-off" }),
        Fe($.$slots, "unchecked", {}, () => [
          U[0] || (U[0] = A("Not verified: no check ran on these values.", -1))
        ])
      ])) : g("", !0),
      t("div", ri, [
        f(Re, { node: l.value }, {
          default: ve(({ index: P }) => [
            (a(!0), n(F, null, H([e.fields[P]], (M) => (a(), n("div", {
              key: M.path,
              class: X(["value-row", { open: u.value === M.path }])
            }, [
              t("button", {
                type: "button",
                class: "value-main",
                "aria-expanded": u.value === M.path,
                onClick: (T) => u.value = u.value === M.path ? void 0 : M.path
              }, [
                t("span", {
                  class: "value-name",
                  title: M.path
                }, d(M.name), 9, vi),
                !M.failed && !M.missing ? (a(), n("span", {
                  key: 0,
                  class: X(["confidence", r(M.confidence)]),
                  title: `Confidence ${i(M.confidence)}`
                }, d(i(M.confidence)), 11, mi)) : g("", !0),
                t("span", {
                  class: X(["value-text", { missing: M.missing }]),
                  title: W(M)
                }, d(W(M)), 11, pi),
                o(M) ? (a(), n("span", fi, [
                  h(M) ? (a(), n("span", {
                    key: 0,
                    class: "chip warn",
                    title: M.reason
                  }, [
                    f(p(L), { icon: "tabler:shield-question" }),
                    U[1] || (U[1] = A("Check", -1))
                  ], 8, bi)) : g("", !0),
                  !M.missing && M.complete === !1 ? (a(), n("span", gi, "Incomplete")) : g("", !0),
                  M.codes?.includes("context_budget_partial") ? (a(), n("span", hi, "Partial context")) : g("", !0)
                ])) : g("", !0),
                f(p(L), {
                  icon: u.value === M.path ? "tabler:chevron-up" : "tabler:chevron-down",
                  class: "value-caret"
                }, null, 8, ["icon"])
              ], 8, ci),
              u.value === M.path && !M.failed && !M.missing && m(M.value) ? (a(), J(He, {
                key: 0,
                class: "structured-value",
                value: M.value,
                schema: M.value_schema
              }, null, 8, ["value", "schema"])) : g("", !0),
              M.failed ? (a(), J(Ot, {
                key: 1,
                error: M.error
              }, null, 8, ["error"])) : g("", !0),
              M.failed ? g("", !0) : G((a(), n("div", yi, [
                t("p", ki, [
                  t("span", null, [
                    U[2] || (U[2] = t("span", { class: "fact-label" }, "Verification", -1)),
                    t("span", $i, d(c(M)), 1)
                  ]),
                  M.verification ? (a(), n("span", xi, [
                    U[3] || (U[3] = t("span", { class: "fact-label" }, "Method", -1)),
                    t("span", wi, d(p(Lt)(M.verification)), 1)
                  ])) : g("", !0),
                  M.missing ? g("", !0) : (a(), n("span", Vi, [
                    U[4] || (U[4] = t("span", { class: "fact-label" }, "Completeness", -1)),
                    t("span", Si, d(B(M)), 1)
                  ]))
                ]),
                (a(!0), n(F, null, H(M.evidence, (T, j) => (a(), n("blockquote", {
                  key: j,
                  class: X({ unfound: T.found === !1 })
                }, [
                  t("p", null, "“" + d(T.quote) + "”", 1),
                  t("cite", null, [
                    A(d(T.section), 1),
                    T.page !== void 0 && T.page !== null ? (a(), n(F, { key: 0 }, [
                      A(" · Page " + d(T.page), 1)
                    ], 64)) : g("", !0),
                    T.found === !1 ? (a(), n(F, { key: 1 }, [
                      A(" · not found word for word in the document")
                    ], 64)) : g("", !0)
                  ])
                ], 2))), 128)),
                M.evidence.length ? g("", !0) : (a(), n("p", Ci, "No evidence.")),
                M.reason ? (a(), n("p", Ei, d(M.reason), 1)) : g("", !0)
              ], 512)), [
                [Ke, u.value === M.path]
              ])
            ], 2))), 128))
          ]),
          _: 1
        }, 8, ["node"])
      ])
    ], 64));
  }
}), Ui = { class: "test" }, qi = { class: "run-bar" }, Ni = { class: "run-input" }, Ai = { class: "muted run-note" }, Mi = {
  key: 0,
  class: "empty"
}, Fi = {
  key: 1,
  class: "run-failed",
  role: "alert"
}, Bi = {
  key: 2,
  class: "eval-warning",
  role: "status"
}, Ri = { class: "block" }, Li = { class: "block-head" }, Oi = { class: "muted push" }, Pi = { class: "block steps" }, Ti = { class: "block-head" }, ji = ["aria-expanded"], Di = { class: "count" }, Ii = {
  key: 0,
  id: "steps-body",
  class: "timeline"
}, zi = { class: "tl-icon" }, Wi = { class: "tl-main" }, Hi = { class: "tl-head" }, Gi = { class: "muted push" }, Ki = { class: "tl-bar" }, Qi = { class: "muted" }, Ji = {
  key: 0,
  class: "tl-msg"
}, Yi = {
  key: 1,
  class: "chips"
}, Xi = /* @__PURE__ */ K({
  __name: "TestPanel",
  props: {
    result: {},
    retention: {},
    running: { type: Boolean },
    canRun: { type: Boolean },
    canEdit: { type: Boolean }
  },
  emits: ["run", "configure"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = R(""), m = (h) => `${(h / 1e3).toFixed(1)}s`, b = N(() => Math.max(1, ...l.result?.trace.map((h) => h.duration_ms) ?? [1])), r = { read: { label: "Read document", icon: "tabler:file-text" }, highlight: { label: "Highlighter", icon: "tabler:highlight" } }, y = (h) => r[h]?.label ?? xe[h] ?? h, q = (h) => r[h]?.icon ?? it[h] ?? "tabler:point", B = R(!1), w = N(() => !!l.result?.trace.some((h) => h.kind === "verify"));
    return me(() => l.result?.run_id, () => {
      B.value = !!l.result?.trace.some((h) => h.status === "failed");
    }, { immediate: !0 }), (h, C) => (a(), n("div", Ui, [
      t("section", qi, [
        t("div", Ni, [
          f(Rt, {
            value: i.value,
            onSelect: C[0] || (C[0] = (o) => i.value = o)
          }, null, 8, ["value"])
        ]),
        f(p(ce), {
          label: e.running ? "Extracting…" : "Run extraction",
          loading: e.running,
          disabled: !i.value || e.running || !e.canRun,
          onClick: C[1] || (C[1] = (o) => u("run", i.value))
        }, null, 8, ["label", "loading", "disabled"]),
        t("p", Ai, d(e.canRun ? "" : "Add fields in the Builder first. ") + "Processed documents and runs expire after " + d(e.retention) + ".", 1)
      ]),
      e.result ? g("", !0) : (a(), n("p", Mi, "No extraction results yet.")),
      e.result?.status === "failed" ? (a(), n("p", Fi, [
        f(p(L), { icon: "tabler:alert-triangle" }),
        A("The run stopped: " + d(e.result.error), 1)
      ])) : g("", !0),
      e.result?.status === "partial" ? (a(), n("p", Bi, [
        f(p(L), { icon: "tabler:alert-triangle" }),
        C[4] || (C[4] = A("Partial result · Some fields failed. Successful values are available below.", -1))
      ])) : g("", !0),
      e.result ? (a(), n(F, { key: 3 }, [
        t("section", Ri, [
          t("header", Li, [
            C[5] || (C[5] = t("h2", { class: "block-title" }, "Values", -1)),
            t("span", Oi, [
              A(d(e.result.tokens.toLocaleString()) + " tokens · " + d(m(e.result.duration_ms)), 1),
              e.result.page_range ? (a(), n(F, { key: 0 }, [
                A(" · Pages " + d(e.result.page_range.first) + "–" + d(e.result.page_range.last), 1)
              ], 64)) : e.result.pages ? (a(), n(F, { key: 1 }, [
                A(" · " + d(e.result.pages) + " pages", 1)
              ], 64)) : g("", !0)
            ])
          ]),
          f(Pt, {
            fields: e.result.fields,
            "page-range": e.result.page_range
          }, rl({ _: 2 }, [
            w.value ? void 0 : {
              name: "unchecked",
              fn: ve(() => [
                C[6] || (C[6] = A("Not verified: this configuration has no Verify step.", -1)),
                e.canEdit ? (a(), n("button", {
                  key: 0,
                  type: "button",
                  class: "kx-btn kx-btn-ghost kx-focus-halo sm",
                  onClick: C[2] || (C[2] = (o) => u("configure"))
                }, "Add verification in the Builder")) : g("", !0)
              ]),
              key: "0"
            }
          ]), 1032, ["fields", "page-range"])
        ]),
        t("section", Pi, [
          t("header", Ti, [
            t("button", {
              type: "button",
              class: "collapse",
              "aria-expanded": B.value,
              "aria-controls": "steps-body",
              onClick: C[3] || (C[3] = (o) => B.value = !B.value)
            }, [
              f(p(L), {
                icon: B.value ? "tabler:chevron-down" : "tabler:chevron-right"
              }, null, 8, ["icon"]),
              C[7] || (C[7] = t("h2", null, "Steps", -1)),
              t("span", Di, d(e.result.trace.length), 1)
            ], 8, ji)
          ]),
          B.value ? (a(), n("ol", Ii, [
            (a(!0), n(F, null, H(e.result.trace, (o, c) => (a(), n("li", {
              key: c,
              class: X(o.status)
            }, [
              t("span", zi, [
                f(p(L), {
                  icon: q(o.kind)
                }, null, 8, ["icon"])
              ]),
              t("div", Wi, [
                t("div", Hi, [
                  t("strong", null, d(y(o.kind)), 1),
                  t("span", Gi, d(m(o.duration_ms)), 1)
                ]),
                t("span", Ki, [
                  t("span", {
                    style: Oe({ width: `${Math.max(4, o.duration_ms / b.value * 100)}%` })
                  }, null, 4)
                ]),
                t("p", Qi, [
                  A(d(o.scope), 1),
                  o.pages ? (a(), n(F, { key: 0 }, [
                    A(" · Pages " + d(o.pages.first) + "–" + d(o.pages.last), 1)
                  ], 64)) : g("", !0),
                  o.model ? (a(), n(F, { key: 1 }, [
                    A(" · " + d(o.model), 1)
                  ], 64)) : g("", !0),
                  A(" · " + d((o.input_tokens + o.output_tokens).toLocaleString()) + " tokens", 1)
                ]),
                o.message ? (a(), n("p", Ji, d(o.message), 1)) : g("", !0),
                o.queries?.length ? (a(), n("div", Yi, [
                  (a(!0), n(F, null, H(o.queries, (W) => (a(), n("span", {
                    key: W,
                    class: "chip"
                  }, d(W), 1))), 128))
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
const Zi = { class: "evals" }, _i = { class: "block eval-run" }, eu = { class: "eval-run-main" }, tu = { class: "block-title" }, lu = {
  key: 0,
  class: "eval-note"
}, au = {
  key: 0,
  class: "eval-progress",
  role: "status"
}, nu = { class: "bar" }, su = { class: "muted" }, ou = { class: "stat-row" }, iu = { class: "stat" }, uu = { class: "stat-label" }, du = { class: "stat-value" }, ru = { class: "stat" }, cu = { class: "stat-value" }, vu = { class: "stat-delta flat" }, mu = { class: "stat" }, pu = { class: "stat-value" }, fu = {
  key: 0,
  class: "stat-delta flat"
}, bu = { class: "stat" }, gu = { class: "stat-value" }, hu = {
  key: 0,
  class: "stat-delta flat"
}, yu = {
  key: 1,
  class: "block"
}, ku = { class: "result-list" }, $u = { class: "result-row" }, xu = ["aria-expanded", "onClick"], wu = {
  key: 0,
  class: "cell-state muted"
}, Vu = ["data-error-kind", "title"], Su = {
  key: 0,
  class: "badge",
  "data-status": "partial"
}, Cu = { class: "case-summary" }, Eu = { class: "case-accuracy" }, Uu = { key: 0 }, qu = {
  key: 0,
  class: "result-detail"
}, Nu = ["data-error-kind", "title"], Au = ["title"], Mu = { class: "cmp" }, Fu = ["title"], Bu = { class: "cmp" }, Ru = ["title"], Lu = { class: "value-checks" }, Ou = {
  key: 0,
  class: "chip warn"
}, Pu = {
  key: 1,
  class: "chip",
  "aria-label": "Verification method"
}, Tu = { class: "muted case-meta" }, ju = {
  key: 2,
  class: "block"
}, Du = { class: "block-head" }, Iu = {
  key: 0,
  class: "compare-pick push"
}, zu = ["value"], Wu = ["value"], Hu = {
  key: 0,
  class: "block-empty"
}, Gu = {
  key: 1,
  class: "accuracy-list"
}, Ku = ["title"], Qu = { class: "acc strong" }, Ju = { class: "bar" }, Yu = { class: "acc-value" }, Xu = ["title"], Zu = {
  key: 0,
  class: "acc-change"
}, _u = ["title"], ed = {
  key: 1,
  class: "muted"
}, td = { class: "block" }, ld = { class: "block-head" }, ad = { class: "count" }, nd = ["title"], sd = ["onUpdate:modelValue"], od = ["onUpdate:modelValue"], id = ["onUpdate:modelValue", "placeholder"], ud = ["onUpdate:modelValue", "type"], dd = {
  key: 0,
  class: "error",
  role: "alert"
}, rd = { class: "row" }, cd = {
  key: 1,
  class: "block-empty"
}, vd = {
  key: 2,
  class: "block-empty"
}, md = {
  key: 3,
  class: "table-scroll"
}, pd = { class: "metric-table case-table" }, fd = { class: "case-values" }, bd = ["title"], gd = ["title"], hd = { class: "num" }, yd = ["aria-label", "disabled", "onClick"], kd = {
  key: 3,
  class: "block"
}, $d = { class: "block-head" }, xd = { class: "count" }, wd = { class: "eval-history" }, Vd = ["aria-current", "onClick"], Sd = ["data-status"], Cd = { class: "muted" }, Ed = { class: "push" }, Ud = /* @__PURE__ */ K({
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
    const l = e, u = s, i = R(!1), m = R(""), b = R({}), r = R("");
    me(() => l.addedCaseId, () => {
      i.value = !1, m.value = "", b.value = {};
    });
    function y(S, V) {
      return S.type === "number" ? Number(V) : S.type === "boolean" ? V === "true" : S.type === "list" || S.type === "object" ? JSON.parse(V) : V;
    }
    function q() {
      r.value = "";
      const S = {};
      try {
        for (const V of l.fields) {
          const x = String(b.value[Q(V)] ?? "").trim();
          x && qt(S, Q(V), y(V, x));
        }
      } catch {
        r.value = 'Lists and objects need valid JSON, for example ["a","b"] or {"city":"Hamburg"}.';
        return;
      }
      u("add-case", { upload_id: m.value, expected: S });
    }
    const B = N(() => l.evaluations.find((S) => !Me(S))), w = N(() => l.evaluations.filter(Me)), h = N(() => l.evaluation), C = N(() => ({ done: (h.value?.results ?? []).filter((V) => V.status !== "queued").length, total: h.value?.case_count ?? 0 })), o = R();
    me(() => h.value?.id, () => {
      o.value = void 0;
    });
    const c = N(() => {
      if (!h.value) return;
      if (o.value) return w.value.find((V) => V.id === o.value);
      const S = w.value.findIndex((V) => V.id === h.value.id);
      return S >= 0 ? w.value[S + 1] : w.value[0];
    }), W = N(() => (h.value?.metrics ?? []).map((S) => ({ ...S, before: c.value?.metrics.find((V) => V.field === S.field) }))), $ = N(() => Pe(l.fields.map(Q))), U = (S) => S.scores.length ? S.scores.reduce((V, x) => V + (x.failed ? 0 : x.score), 0) / S.scores.length : 0, P = (S) => {
      const V = S.scores.map(se);
      return { pass: V.filter((x) => x === "pass").length, partial: V.filter((x) => x === "partial").length, fail: V.filter((x) => x === "fail").length };
    }, M = R(), T = (S) => `${Math.round(S * 100)}%`, j = (S) => {
      const V = Math.round(S * 100);
      return `${V > 0 ? "+" : V < 0 ? "−" : "±"}${Math.abs(V)} pts`;
    }, O = (S) => Math.round(S * 100) > 0 ? "up" : Math.round(S * 100) < 0 ? "down" : "flat", re = (S) => S >= 6e4 ? `${Math.floor(S / 6e4)}m ${Math.round(S % 6e4 / 1e3)}s` : `${(S / 1e3).toFixed(1)}s`, ue = (S) => S == null || S === "" ? "—" : typeof S == "string" ? S : Array.isArray(S) && S.every((V) => typeof V != "object") ? S.join(", ") : JSON.stringify(S), te = (S) => S !== null && typeof S == "object" && !(Array.isArray(S) && S.every((V) => typeof V != "object")), se = (S) => S ? S.failed ? "fail" : S.score >= 0.999 ? "pass" : S.score > 0 ? "partial" : "fail" : "none", $e = (S) => (S.results ?? []).filter((V) => V.status === "completed").length, z = { queued: "Queued", running: "Running", completed: "Completed", partial: "Partial", failed: "Failed" };
    return (S, V) => (a(), n("div", Zi, [
      t("section", _i, [
        t("div", eu, [
          t("div", null, [
            t("h2", tu, "Evaluate revision " + d(e.revision), 1),
            V[6] || (V[6] = t("p", { class: "muted" }, "Runs every case below with the saved configuration and scores each field against the expected value.", -1)),
            e.changed ? (a(), n("p", lu, [
              f(p(L), { icon: "tabler:info-circle" }),
              V[5] || (V[5] = A("Unsaved changes are not evaluated. Save first to measure them.", -1))
            ])) : g("", !0)
          ]),
          f(p(ce), {
            label: B.value ? "Evaluating…" : "Run all cases",
            loading: e.starting || !!B.value,
            disabled: !e.cases.length || !e.fields.length || !!B.value || e.starting,
            onClick: V[0] || (V[0] = (x) => u("evaluate"))
          }, null, 8, ["label", "loading", "disabled"])
        ]),
        h.value && !p(Me)(h.value) ? (a(), n("div", au, [
          t("span", nu, [
            t("span", {
              style: Oe({ width: T(C.value.total ? C.value.done / C.value.total : 0) })
            }, null, 4)
          ]),
          t("span", su, d(z[h.value.status]) + " · " + d(C.value.done) + " of " + d(C.value.total) + " cases", 1)
        ])) : g("", !0)
      ]),
      h.value && p(Me)(h.value) ? (a(), n(F, { key: 0 }, [
        h.value.error ? (a(), n("p", {
          key: 0,
          class: X(h.value.status === "failed" ? "run-failed" : "eval-warning"),
          role: "alert"
        }, [
          f(p(L), { icon: "tabler:alert-triangle" }),
          A(d(h.value.error), 1)
        ], 2)) : g("", !0),
        t("div", ou, [
          t("div", iu, [
            t("span", uu, "Accuracy · revision " + d(h.value.config_revision), 1),
            t("span", du, d(T(p(Ce)(h.value))), 1),
            c.value ? (a(), n("span", {
              key: 0,
              class: X(["stat-delta", O(p(Ce)(h.value) - p(Ce)(c.value))])
            }, d(j(p(Ce)(h.value) - p(Ce)(c.value))) + " vs revision " + d(c.value.config_revision), 3)) : g("", !0)
          ]),
          t("div", ru, [
            V[7] || (V[7] = t("span", { class: "stat-label" }, "Cases", -1)),
            t("span", cu, [
              A(d($e(h.value)), 1),
              t("small", null, " / " + d(h.value.case_count), 1)
            ]),
            t("span", vu, d((h.value.results ?? []).filter((x) => x.status === "partial").length) + " partial · " + d((h.value.results ?? []).filter((x) => x.status === "failed").length) + " failed", 1)
          ]),
          t("div", mu, [
            V[8] || (V[8] = t("span", { class: "stat-label" }, "Tokens", -1)),
            t("span", pu, d(h.value.tokens.toLocaleString()), 1),
            c.value ? (a(), n("span", fu, d(c.value.tokens.toLocaleString()) + " before", 1)) : g("", !0)
          ]),
          t("div", bu, [
            V[9] || (V[9] = t("span", { class: "stat-label" }, "Model time", -1)),
            t("span", gu, d(re(h.value.duration_ms)), 1),
            c.value ? (a(), n("span", hu, d(re(c.value.duration_ms)) + " before", 1)) : g("", !0)
          ])
        ])
      ], 64)) : g("", !0),
      h.value?.results?.length ? (a(), n("section", yu, [
        V[14] || (V[14] = t("header", { class: "block-head" }, [
          t("h2", { class: "block-title" }, "Results by case")
        ], -1)),
        t("ul", ku, [
          (a(!0), n(F, null, H(h.value.results, (x) => (a(), n("li", {
            key: x.case_id,
            class: X({ active: M.value === x.case_id })
          }, [
            t("div", $u, [
              t("button", {
                type: "button",
                class: "case-toggle",
                "aria-expanded": M.value === x.case_id,
                onClick: (I) => M.value = M.value === x.case_id ? void 0 : x.case_id
              }, [
                f(p(L), {
                  icon: M.value === x.case_id ? "tabler:chevron-down" : "tabler:chevron-right",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                A(d(x.upload_name), 1)
              ], 8, xu),
              x.status === "queued" ? (a(), n("span", wu, [
                f(p(L), {
                  icon: "tabler:loader-2",
                  class: "spin"
                }),
                V[10] || (V[10] = A("Waiting", -1))
              ])) : x.status === "failed" ? (a(), n("span", {
                key: 1,
                class: "cell-state fail",
                "data-error-kind": x.error?.kind,
                title: x.error?.kind
              }, [
                f(p(L), { icon: "tabler:alert-triangle" }),
                A(d(x.error?.message), 1)
              ], 8, Vu)) : (a(), n(F, { key: 2 }, [
                x.status === "partial" ? (a(), n("span", Su, "Partial")) : g("", !0),
                t("span", Cu, [
                  t("strong", Eu, d(T(U(x))), 1),
                  t("span", null, d(P(x).pass) + " passed", 1),
                  P(x).partial ? (a(), n("span", Uu, d(P(x).partial) + " partial", 1)) : g("", !0),
                  t("span", {
                    class: X({ fail: P(x).fail })
                  }, d(P(x).fail) + " failed", 3)
                ])
              ], 64))
            ]),
            M.value === x.case_id ? (a(), n("div", qu, [
              x.error ? (a(), n("p", {
                key: 0,
                class: "muted",
                "data-error-kind": x.error.kind,
                title: x.error.kind
              }, d(x.error.message), 9, Nu)) : g("", !0),
              f(Re, {
                node: p(Pe)(x.scores.map((I) => I.field))
              }, {
                default: ve(({ index: I }) => [
                  (a(!0), n(F, null, H([x.scores[I]], (D) => (a(), n("dl", {
                    key: D.field,
                    class: "compare"
                  }, [
                    t("dt", {
                      title: D.field
                    }, d(D.field.split(".").at(-1)), 9, Au),
                    t("dd", null, [
                      t("div", Mu, [
                        V[11] || (V[11] = t("span", { class: "cmp-label" }, "Expected", -1)),
                        te(D.expected) ? (a(), J(He, {
                          key: 0,
                          value: D.expected
                        }, null, 8, ["value"])) : (a(), n("span", {
                          key: 1,
                          class: "cmp-text",
                          title: ue(D.expected)
                        }, d(ue(D.expected)), 9, Fu))
                      ]),
                      t("div", Bu, [
                        V[12] || (V[12] = t("span", { class: "cmp-label" }, "Extracted", -1)),
                        D.failed ? (a(), J(Ot, {
                          key: 0,
                          error: D.error
                        }, null, 8, ["error"])) : te(D.value) ? (a(), J(He, {
                          key: 1,
                          value: D.value
                        }, null, 8, ["value"])) : (a(), n("span", {
                          key: 2,
                          class: "cmp-text",
                          title: ue(D.value)
                        }, d(ue(D.value)), 9, Ru))
                      ]),
                      t("span", Lu, [
                        t("span", {
                          class: X(["cell", se(D)])
                        }, d(D.failed ? "Failed" : T(D.score)), 3),
                        !D.failed && !D.verified ? (a(), n("span", Ou, [
                          f(p(L), { icon: "tabler:shield-question" }),
                          V[13] || (V[13] = A("Unverified", -1))
                        ])) : g("", !0),
                        D.verification ? (a(), n("span", Pu, d(p(Lt)(D.verification)), 1)) : g("", !0)
                      ])
                    ])
                  ]))), 128))
                ]),
                _: 2
              }, 1032, ["node"]),
              t("p", Tu, d(x.tokens.toLocaleString()) + " tokens · " + d(re(x.duration_ms)), 1)
            ])) : g("", !0)
          ], 2))), 128))
        ])
      ])) : g("", !0),
      h.value && p(Me)(h.value) ? (a(), n("section", ju, [
        t("header", Du, [
          V[16] || (V[16] = t("h2", { class: "block-title" }, "Field accuracy", -1)),
          w.value.length > 1 ? (a(), n("label", Iu, [
            V[15] || (V[15] = t("span", { class: "muted" }, "Compare with", -1)),
            t("select", {
              value: c.value?.id,
              "aria-label": "Baseline evaluation",
              onChange: V[1] || (V[1] = (x) => o.value = x.target.value)
            }, [
              (a(!0), n(F, null, H(w.value.filter((x) => x.id !== h.value.id), (x) => (a(), n("option", {
                key: x.id,
                value: x.id
              }, "Revision " + d(x.config_revision) + " · " + d(p(Ye)(x.created_at)), 9, Wu))), 128))
            ], 40, zu)
          ])) : g("", !0)
        ]),
        W.value.length ? (a(), n("ul", Gu, [
          (a(!0), n(F, null, H(W.value, (x) => (a(), n("li", {
            key: x.field,
            class: "accuracy-item"
          }, [
            t("span", {
              class: "field-name",
              title: x.field
            }, d(x.field), 9, Ku),
            t("span", Qu, [
              t("span", Ju, [
                t("span", {
                  style: Oe({ width: T(x.accuracy) })
                }, null, 4)
              ]),
              t("span", Yu, d(T(x.accuracy)), 1)
            ]),
            t("span", {
              class: "acc-verified muted",
              title: `${T(x.verified)} of the values verified`
            }, d(T(x.verified)) + " verified", 9, Xu),
            c.value ? (a(), n("span", Zu, [
              x.before ? (a(), n("span", {
                key: 0,
                class: X(["trend", O(x.accuracy - x.before.accuracy)]),
                title: `Revision ${c.value.config_revision}: ${T(x.before.accuracy)}`
              }, [
                f(p(L), {
                  icon: O(x.accuracy - x.before.accuracy) === "up" ? "tabler:trending-up" : O(x.accuracy - x.before.accuracy) === "down" ? "tabler:trending-down" : "tabler:minus"
                }, null, 8, ["icon"]),
                A(d(j(x.accuracy - x.before.accuracy)), 1)
              ], 10, _u)) : (a(), n("span", ed, "New field"))
            ])) : g("", !0)
          ]))), 128))
        ])) : (a(), n("p", Hu, "No case completed, so there is no accuracy to show."))
      ])) : g("", !0),
      t("section", td, [
        t("header", ld, [
          V[17] || (V[17] = t("h2", { class: "block-title" }, "Cases", -1)),
          t("span", ad, d(e.cases.length), 1),
          f(p(ce), {
            label: "Add case",
            size: "small",
            severity: "secondary",
            class: "push",
            disabled: !e.fields.length,
            onClick: V[2] || (V[2] = (x) => i.value = !i.value)
          }, null, 8, ["disabled"])
        ]),
        i.value ? (a(), n("form", {
          key: 0,
          class: "case-form",
          onSubmit: be(q, ["prevent"])
        }, [
          t("label", null, [
            V[18] || (V[18] = A("Document", -1)),
            f(Rt, {
              value: m.value,
              onSelect: V[3] || (V[3] = (x) => {
                m.value = x;
              })
            }, null, 8, ["value"])
          ]),
          V[21] || (V[21] = t("p", { class: "muted" }, "Enter what the document states. Leave a field blank when the document does not state it; the case then expects Docscout to report it missing.", -1)),
          f(Re, { node: $.value }, {
            default: ve(({ index: x }) => [
              (a(!0), n(F, null, H([e.fields[x]], (I) => (a(), n("label", {
                key: p(Q)(I)
              }, [
                t("span", {
                  class: "mono",
                  title: p(Q)(I)
                }, d(I.name), 9, nd),
                I.type === "boolean" ? G((a(), n("select", {
                  key: 0,
                  "onUpdate:modelValue": (D) => b.value[p(Q)(I)] = D
                }, [...V[19] || (V[19] = [
                  t("option", { value: "" }, "Not stated", -1),
                  t("option", { value: "true" }, "Yes", -1),
                  t("option", { value: "false" }, "No", -1)
                ])], 8, sd)), [
                  [Ge, b.value[p(Q)(I)]]
                ]) : I.type === "enum" ? G((a(), n("select", {
                  key: 1,
                  "onUpdate:modelValue": (D) => b.value[p(Q)(I)] = D
                }, [
                  V[20] || (V[20] = t("option", { value: "" }, "Not stated", -1)),
                  (a(!0), n(F, null, H(I.enum_values, (D) => (a(), n("option", { key: D }, d(D), 1))), 128))
                ], 8, od)), [
                  [Ge, b.value[p(Q)(I)]]
                ]) : I.type === "object" || I.type === "list" ? G((a(), n("textarea", {
                  key: 2,
                  "onUpdate:modelValue": (D) => b.value[p(Q)(I)] = D,
                  rows: "2",
                  placeholder: I.type === "list" ? '["first", "second"]' : '{"key": "value"}'
                }, null, 8, id)), [
                  [ee, b.value[p(Q)(I)]]
                ]) : G((a(), n("input", {
                  key: 3,
                  "onUpdate:modelValue": (D) => b.value[p(Q)(I)] = D,
                  type: I.type === "number" ? "number" : I.type === "date" ? "date" : "text",
                  placeholder: "Not stated"
                }, null, 8, ud)), [
                  [cl, b.value[p(Q)(I)]]
                ])
              ]))), 128))
            ]),
            _: 1
          }, 8, ["node"]),
          r.value ? (a(), n("p", dd, d(r.value), 1)) : g("", !0),
          t("div", rd, [
            f(p(ce), {
              label: "Save case",
              size: "small",
              type: "submit",
              disabled: !m.value,
              loading: e.saving
            }, null, 8, ["disabled", "loading"]),
            f(p(ce), {
              label: "Cancel",
              size: "small",
              severity: "secondary",
              text: "",
              onClick: V[4] || (V[4] = (x) => i.value = !1)
            })
          ])
        ], 32)) : g("", !0),
        e.fields.length ? !e.cases.length && !i.value ? (a(), n("p", vd, "No cases yet. Add a document with the values you expect, then run all cases to measure this configuration.")) : e.cases.length ? (a(), n("div", md, [
          t("table", pd, [
            V[22] || (V[22] = t("thead", null, [
              t("tr", null, [
                t("th", null, "Document"),
                t("th", null, "Expected values"),
                t("th")
              ])
            ], -1)),
            t("tbody", null, [
              (a(!0), n(F, null, H(e.cases, (x) => (a(), n("tr", {
                key: x.id
              }, [
                t("td", null, [
                  f(p(L), {
                    icon: "tabler:file-text",
                    class: "muted"
                  }),
                  A(" " + d(x.upload_name), 1)
                ]),
                t("td", null, [
                  t("div", fd, [
                    f(Re, { node: $.value }, {
                      default: ve(({ index: I }) => [
                        (a(!0), n(F, null, H([p(Mt)(x.expected, p(Q)(e.fields[I]))], (D) => (a(), n("div", {
                          key: I,
                          class: "case-value"
                        }, [
                          t("strong", {
                            title: p(Q)(e.fields[I])
                          }, d(e.fields[I].name), 9, bd),
                          te(D) ? (a(), J(He, {
                            key: 0,
                            value: D
                          }, null, 8, ["value"])) : (a(), n("span", {
                            key: 1,
                            class: X(["case-text", { muted: D === void 0 }]),
                            title: D === void 0 ? "Not stated" : ue(D)
                          }, d(D === void 0 ? "Not stated" : ue(D)), 11, gd))
                        ]))), 128))
                      ]),
                      _: 2
                    }, 1032, ["node"])
                  ])
                ]),
                t("td", hd, [
                  t("button", {
                    type: "button",
                    class: "kx-iconbtn kx-focus-outline",
                    "aria-label": `Remove case ${x.upload_name}`,
                    disabled: e.saving,
                    onClick: (I) => u("delete-case", x.id)
                  }, [
                    f(p(L), { icon: "tabler:trash" })
                  ], 8, yd)
                ])
              ]))), 128))
            ])
          ])
        ])) : g("", !0) : (a(), n("p", cd, "Add a field in the Builder, then add documents with the values you expect."))
      ]),
      e.evaluations.length ? (a(), n("section", kd, [
        t("header", $d, [
          V[23] || (V[23] = t("h2", { class: "block-title" }, "History", -1)),
          t("span", xd, d(e.evaluations.length), 1)
        ]),
        t("ul", wd, [
          (a(!0), n(F, null, H(e.evaluations, (x) => (a(), n("li", {
            key: x.id
          }, [
            t("button", {
              type: "button",
              class: X({ active: h.value?.id === x.id }),
              "aria-current": h.value?.id === x.id,
              onClick: (I) => u("open", x.id)
            }, [
              t("span", {
                class: "badge",
                "data-status": x.status
              }, d(z[x.status]), 9, Sd),
              t("span", null, "Revision " + d(x.config_revision), 1),
              t("span", Cd, d(p(Ye)(x.created_at)), 1),
              t("strong", Ed, d(x.status === "completed" || x.status === "partial" ? T(p(Ce)(x)) : "—"), 1)
            ], 10, Vd)
          ]))), 128))
        ])
      ])) : g("", !0)
    ]));
  }
}), qd = { class: "section-head" }, Nd = { class: "muted" }, Ad = {
  key: 0,
  class: "empty"
}, Md = {
  key: 1,
  class: "table-scroll"
}, Fd = { class: "metric-table runs-table" }, Bd = ["aria-label", "aria-expanded", "onClick"], Rd = { class: "caller" }, Ld = {
  key: 0,
  class: "muted"
}, Od = ["data-status"], Pd = {
  class: "num",
  "data-label": "Time"
}, Td = {
  class: "num",
  "data-label": "Tokens"
}, jd = {
  class: "muted",
  "data-label": "Expires"
}, Dd = {
  key: 0,
  class: "result-detail"
}, Id = { colspan: "6" }, zd = /* @__PURE__ */ K({
  __name: "RunsPanel",
  props: {
    runs: {},
    retention: {}
  },
  setup(e) {
    const s = R(), l = { ui: { label: "Test tab", icon: "tabler:player-play" }, agent: { label: "Agent", icon: "tabler:robot" }, eval: { label: "Evaluation", icon: "tabler:chart-bar" }, workflow: { label: "Workflow", icon: "tabler:route" } };
    return (u, i) => (a(), n(F, null, [
      t("div", qd, [
        i[0] || (i[0] = t("h2", null, "Recent runs", -1)),
        t("span", Nd, "Runs expire after " + d(e.retention), 1)
      ]),
      e.runs.length ? (a(), n("div", Md, [
        t("table", Fd, [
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
            (a(!0), n(F, null, H(e.runs, (m) => (a(), n(F, {
              key: m.id
            }, [
              t("tr", null, [
                t("td", null, [
                  t("button", {
                    type: "button",
                    class: "case-toggle",
                    "aria-label": `Show values for run ${m.id}`,
                    "aria-expanded": s.value === m.id,
                    onClick: (b) => s.value = s.value === m.id ? void 0 : m.id
                  }, [
                    f(p(L), {
                      icon: s.value === m.id ? "tabler:chevron-down" : "tabler:chevron-right"
                    }, null, 8, ["icon"]),
                    A(d(p(Ye)(m.created_at)), 1)
                  ], 8, Bd)
                ]),
                t("td", null, [
                  t("span", Rd, [
                    f(p(L), {
                      icon: l[m.caller].icon
                    }, null, 8, ["icon"]),
                    A(d(l[m.caller].label), 1)
                  ]),
                  m.result.page_range ? (a(), n("span", Ld, " · Pages " + d(m.result.page_range.first) + "–" + d(m.result.page_range.last), 1)) : g("", !0)
                ]),
                t("td", null, [
                  t("span", {
                    class: "badge",
                    "data-status": m.status
                  }, d(m.status === "completed" ? "Completed" : m.status === "partial" ? "Partial" : "Failed"), 9, Od)
                ]),
                t("td", Pd, d((m.duration_ms / 1e3).toFixed(1)) + "s", 1),
                t("td", Td, d(Number(m.tokens).toLocaleString()), 1),
                t("td", jd, d(p(Ye)(m.expires_at)), 1)
              ]),
              s.value === m.id ? (a(), n("tr", Dd, [
                t("td", Id, [
                  f(Pt, {
                    fields: m.result.fields,
                    "page-range": m.result.page_range
                  }, null, 8, ["fields", "page-range"])
                ])
              ])) : g("", !0)
            ], 64))), 128))
          ])
        ])
      ])) : (a(), n("p", Ad, "No runs yet. Runs from the Test tab, agents, evaluations and Workflows appear here."))
    ], 64));
  }
}), Wd = {
  key: 0,
  role: "alert",
  class: "error banner"
}, Hd = /* @__PURE__ */ K({
  __name: "SharePopup",
  props: {
    id: {},
    title: {}
  },
  emits: ["close"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = R(), m = R("");
    return qe(async () => {
      try {
        await Ze("kickside-share", { timeoutMs: 8e3 });
      } catch (y) {
        m.value = `Sharing is unavailable: ${y instanceof Error ? y.message : String(y)}`;
        return;
      }
      const b = document.createElement("kickside-share"), r = encodeURIComponent(l.id);
      b.setAttribute("config", JSON.stringify({ resource_id: l.id, title: l.title, access_url: `/api/v1/component-access/grants/${r}`, share_url: `/api/v1/component-access/share/${r}` })), b.style.display = "block", b.addEventListener("close", () => u("close")), i.value?.appendChild(b);
    }), (b, r) => (a(), n("div", {
      ref_key: "host",
      ref: i
    }, [
      m.value ? (a(), n("p", Wd, d(m.value), 1)) : g("", !0)
    ], 512));
  }
}), Gd = { class: "docscout" }, Kd = { class: "toolbar" }, Qd = { class: "toolbar-lead" }, Jd = { class: "crumb-row" }, Yd = { class: "crumb" }, Xd = {
  class: "tabs",
  role: "tablist",
  "aria-label": "Docscout"
}, Zd = ["id", "aria-selected", "aria-controls", "onClick"], _d = { class: "toolbar-side" }, er = { class: "stats" }, tr = ["title"], lr = {
  key: 2,
  class: "unsaved"
}, ar = {
  key: 0,
  class: "banner row wrap",
  role: "status"
}, nr = {
  key: 1,
  role: "alert",
  class: "error banner"
}, sr = {
  key: 3,
  id: "panel-Builder",
  role: "tabpanel",
  "aria-labelledby": "tab-Builder",
  class: "builder-body"
}, or = ["id", "aria-labelledby"], ir = /* @__PURE__ */ K({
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
    const l = e, u = s, i = R(), m = R(!1), b = R("Builder"), r = R($t()), y = R(""), q = R(""), B = N(() => l.snapshot.can_edit ? ["Builder", "Test", "Evals", "Runs"] : ["Test", "Runs"]);
    me(b, () => {
      i.value && (i.value.scrollTop = 0);
    }, { flush: "post" });
    const w = R(), h = R(), C = N(() => l.snapshot.can_edit && w.value !== l.snapshot.expected_revision), o = N(() => C.value && h.value !== l.snapshot.expected_revision);
    function c(T) {
      return y.value === T.title && q.value === (T.description ?? "") && Ml(r.value, T.config);
    }
    function W() {
      const T = l.snapshot;
      r.value = structuredClone(lt(T.config ?? $t())), y.value = T.title, q.value = T.description ?? "", w.value = T.expected_revision, h.value = void 0;
    }
    me(() => l.snapshot, (T, j) => {
      B.value.includes(b.value) || (b.value = B.value[0]), !(j && T.id === j.id && T.can_edit && j.can_edit && !c(j) && !c(T)) && W();
    }, { immediate: !0 });
    const $ = N(() => l.snapshot.can_edit && !c(l.snapshot)), U = N(() => Al(r.value)), P = N(() => Object.keys(xe).filter((T) => Qe(r.value, T)).length);
    function M() {
      u("save", { title: y.value, description: q.value, config: structuredClone(lt(r.value)), expected_revision: w.value });
    }
    return (T, j) => (a(), n("main", Gd, [
      t("div", Kd, [
        t("div", Qd, [
          t("span", Jd, [
            e.back ? (a(), n("button", {
              key: 0,
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": "All extractors",
              title: "All extractors",
              onClick: j[0] || (j[0] = (O) => u("back"))
            }, [
              f(p(L), { icon: "tabler:arrow-left" })
            ])) : g("", !0),
            t("span", Yd, d(e.snapshot.title), 1)
          ]),
          t("nav", Xd, [
            (a(!0), n(F, null, H(B.value, (O) => (a(), n("button", {
              id: `tab-${O}`,
              key: O,
              role: "tab",
              "aria-selected": b.value === O,
              "aria-controls": `panel-${O}`,
              onClick: (re) => b.value = O
            }, d(O), 9, Zd))), 128))
          ])
        ]),
        t("div", _d, [
          e.snapshot.can_share ? (a(), J(p(ce), {
            key: 0,
            severity: "secondary",
            outlined: "",
            size: "small",
            "aria-label": "Share",
            onClick: j[1] || (j[1] = (O) => m.value = !0)
          }, {
            default: ve(() => [
              f(p(L), { icon: "tabler:share" }),
              j[12] || (j[12] = t("span", { class: "btn-label" }, "Share", -1))
            ]),
            _: 1
          })) : g("", !0),
          t("span", er, [
            A(d(e.snapshot.field_count) + " " + d(e.snapshot.field_count === 1 ? "field" : "fields"), 1),
            e.snapshot.can_edit ? (a(), n(F, { key: 0 }, [
              A(" · " + d(P.value) + " steps · revision " + d(e.snapshot.expected_revision), 1)
            ], 64)) : (a(), n(F, { key: 1 }, [
              A(" · Read access")
            ], 64))
          ]),
          e.snapshot.can_edit ? (a(), n(F, { key: 1 }, [
            C.value && !o.value ? (a(), J(p(ce), {
              key: 0,
              label: "Reload saved",
              severity: "secondary",
              size: "small",
              onClick: W
            })) : g("", !0),
            U.value ? (a(), n("span", {
              key: 1,
              class: "invalid",
              role: "alert",
              title: U.value
            }, [
              f(p(L), { icon: "tabler:alert-circle" }),
              A(d(U.value), 1)
            ], 8, tr)) : $.value ? (a(), n("span", lr, "Unsaved")) : g("", !0),
            f(p(ce), {
              label: "Save",
              size: "small",
              loading: e.saving,
              disabled: !$.value || !!U.value || !y.value.trim(),
              onClick: M
            }, null, 8, ["loading", "disabled"])
          ], 64)) : g("", !0)
        ])
      ]),
      o.value ? (a(), n("div", ar, [
        t("span", null, "Saved configuration changed to revision " + d(e.snapshot.expected_revision) + ". Your edits are kept.", 1),
        f(p(ce), {
          label: "Reload saved",
          severity: "secondary",
          size: "small",
          onClick: W
        }),
        f(p(ce), {
          label: "Keep editing",
          severity: "secondary",
          text: "",
          size: "small",
          onClick: j[2] || (j[2] = (O) => h.value = e.snapshot.expected_revision)
        })
      ])) : g("", !0),
      e.error ? (a(), n("p", nr, d(e.error), 1)) : g("", !0),
      m.value ? (a(), J(Hd, {
        key: 2,
        id: e.snapshot.id,
        title: e.snapshot.title,
        onClose: j[3] || (j[3] = (O) => m.value = !1)
      }, null, 8, ["id", "title"])) : g("", !0),
      b.value === "Builder" && e.snapshot.can_edit ? (a(), n("div", sr, [
        f(Zo, {
          title: y.value,
          "onUpdate:title": j[4] || (j[4] = (O) => y.value = O),
          description: q.value,
          "onUpdate:description": j[5] || (j[5] = (O) => q.value = O),
          config: r.value,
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
          id: `panel-${b.value}`,
          role: "tabpanel",
          "aria-labelledby": `tab-${b.value}`,
          class: "panel"
        }, [
          b.value === "Test" ? (a(), J(Xi, {
            key: 0,
            result: e.result,
            retention: e.snapshot.retention,
            running: e.running,
            "can-run": e.snapshot.field_count > 0,
            "can-edit": e.snapshot.can_edit,
            onRun: j[6] || (j[6] = (O) => u("run", O)),
            onConfigure: j[7] || (j[7] = (O) => b.value = "Builder")
          }, null, 8, ["result", "retention", "running", "can-run", "can-edit"])) : g("", !0),
          b.value === "Evals" && e.snapshot.can_edit ? (a(), J(Ud, {
            key: 1,
            cases: e.snapshot.cases,
            "added-case-id": e.addedCaseId,
            fields: e.snapshot.config.fields,
            evaluations: e.evaluations,
            evaluation: e.evaluation,
            revision: e.snapshot.expected_revision,
            changed: $.value,
            saving: e.saving,
            starting: e.starting,
            onAddCase: j[8] || (j[8] = (O) => u("add-case", O)),
            onDeleteCase: j[9] || (j[9] = (O) => u("delete-case", O)),
            onEvaluate: j[10] || (j[10] = (O) => u("evaluate")),
            onOpen: j[11] || (j[11] = (O) => u("open-evaluation", O))
          }, null, 8, ["cases", "added-case-id", "fields", "evaluations", "evaluation", "revision", "changed", "saving", "starting"])) : g("", !0),
          b.value === "Runs" ? (a(), J(zd, {
            key: 2,
            runs: e.snapshot.runs,
            retention: e.snapshot.retention
          }, null, 8, ["runs", "retention"])) : g("", !0)
        ], 8, or)
      ], 512))
    ]));
  }
}), ur = {
  key: 1,
  class: "error pad-page",
  role: "alert"
}, dr = {
  key: 2,
  class: "empty pad-page",
  role: "status"
}, fr = /* @__PURE__ */ K({
  __name: "Extractor",
  props: {
    id: {},
    back: { type: Boolean }
  },
  emits: ["back"],
  setup(e, { emit: s }) {
    const l = e, u = s, i = R(), m = R(""), b = R(!1), r = R(!1), y = R(!1), q = R(), B = R(null), w = R([]), h = R();
    let C = [], o = 0, c = 0, W = 0, $;
    const U = (z) => z instanceof Error ? z.message : String(z), P = (z) => z === o;
    async function M(z, S) {
      const V = ++W;
      S && ($ = S);
      const x = () => P(z) && V === W;
      try {
        const I = l.id, D = await he.evaluations(I);
        if (!x()) return;
        w.value = D;
        const ge = $ ?? D[0]?.id;
        if (ge) {
          const je = await he.evaluation(I, ge);
          if (!x() || je.id !== ($ ?? ge)) return;
          h.value = je;
        }
      } catch (I) {
        x() && (m.value = U(I));
      }
    }
    async function T(z) {
      const S = ++c, V = () => P(z) && S === c;
      if (!l.id) {
        m.value = "No extractor selected.";
        return;
      }
      try {
        const x = await he.get(l.id);
        if (!V()) return;
        i.value = x, m.value = "", x.can_edit && await M(z);
      } catch (x) {
        V() && (m.value = U(x));
      }
    }
    me(() => l.id, (z, S) => {
      o++, $ = void 0, C.forEach((x) => x()), C = [], q.value = void 0, i.value = void 0, B.value = null, w.value = [], h.value = void 0, m.value = "";
      const V = o;
      l.id && (C = [yt(`component.${l.id}`, () => T(V)), yt(`docscout.runs.${l.id}`, () => T(V))]), S !== void 0 && T(V);
    }, { immediate: !0 }), gl(() => T(o)), St(() => {
      o++, C.forEach((z) => z());
    });
    async function j(z) {
      const S = o;
      b.value = !0, m.value = "";
      try {
        const V = await z();
        if (P(S))
          return await T(S), V;
      } catch (V) {
        P(S) && (m.value = U(V));
      } finally {
        b.value = !1;
      }
    }
    const O = (z) => j(() => he.update(l.id, z));
    async function re(z) {
      const S = o, V = await j(() => he.addCase(l.id, z));
      V && P(S) && (q.value = V.id);
    }
    const ue = (z) => j(() => he.deleteCase(l.id, z));
    async function te(z) {
      const S = o;
      r.value = !0, m.value = "";
      try {
        const V = await he.run(l.id, z);
        P(S) && (B.value = V, await T(S));
      } catch (V) {
        if (P(S)) {
          const x = V?.response?.data?.error;
          m.value = i.value?.config?.stages.extract.reads === "pages" && x ? x : U(V);
        }
      } finally {
        r.value = !1;
      }
    }
    async function se() {
      const z = o;
      y.value = !0, m.value = "";
      try {
        const { eval_id: S } = await he.evaluate(l.id);
        P(z) && await M(z, S);
      } catch (S) {
        P(z) && (m.value = U(S));
      } finally {
        y.value = !1;
      }
    }
    function $e(z) {
      M(o, z);
    }
    return (z, S) => i.value ? (a(), J(ir, {
      key: 0,
      snapshot: i.value,
      "added-case-id": q.value,
      saving: b.value,
      running: r.value,
      starting: y.value,
      result: B.value,
      evaluations: w.value,
      evaluation: h.value,
      error: m.value,
      back: e.back,
      onBack: S[0] || (S[0] = (V) => u("back")),
      onRun: te,
      onSave: O,
      onAddCase: re,
      onDeleteCase: ue,
      onEvaluate: se,
      onOpenEvaluation: $e
    }, null, 8, ["snapshot", "added-case-id", "saving", "running", "starting", "result", "evaluations", "evaluation", "error", "back"])) : m.value ? (a(), n("p", ur, d(m.value), 1)) : (a(), n("p", dr, "Loading Docscout…"));
  }
});
export {
  fr as _,
  Ye as w
};
