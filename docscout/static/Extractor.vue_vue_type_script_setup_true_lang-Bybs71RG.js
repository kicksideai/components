import { defineComponent as G, useModel as Re, openBlock as a, createElementBlock as n, withModifiers as pe, createElementVNode as t, mergeModels as Xe, computed as q, withKeys as qe, unref as b, normalizeClass as J, createVNode as f, toDisplayString as r, Fragment as A, renderList as W, createCommentVNode as h, createTextVNode as U, createBlock as Y, ref as R, toRaw as lt, useId as ke, watch as fe, withDirectives as H, vModelText as ee, vModelSelect as Ge, resolveComponent as it, renderSlot as De, withCtx as be, mergeProps as ht, vShow as Ke, onMounted as Ue, nextTick as Ee, normalizeStyle as Le, onBeforeUnmount as Ct, vModelDynamic as rl } from "vue";
import { B as cl, L as vl, d as Ie, v as Fe, e as ml, U as pl, I as yt, c as bl, g as Et, b as fl } from "./wc-runtime-CBjtO5xN.js";
import { loadByTagName as Ze, on as kt } from "@wippy-fe/proxy";
import { i as Qe, f as qt, t as at, a as xe, b as ut, d as gl, m as Ut, e as K, M as Ae, g as Nt, h as Ft, j as nt, k as hl, l as yl, o as kl, p as $l, q as xl, r as At, u as wl, v as Vl, w as Sl, x as Cl, y as $t, z as El, A as et, B as ql, C as Be, D as Ul, E as Mt, s as ce, n as xt, F as Nl, G as Fl, c as he } from "./index-c2UiBMav.js";
import { Icon as L } from "@iconify/vue";
/*! SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 */
var Al = cl.extend({
  name: "focustrap-directive"
}), Ml = ml.extend({
  style: Al
});
function Oe(e) {
  "@babel/helpers - typeof";
  return Oe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(s) {
    return typeof s;
  } : function(s) {
    return s && typeof Symbol == "function" && s.constructor === Symbol && s !== Symbol.prototype ? "symbol" : typeof s;
  }, Oe(e);
}
function wt(e, s) {
  var l = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var d = Object.getOwnPropertySymbols(e);
    s && (d = d.filter(function(u) {
      return Object.getOwnPropertyDescriptor(e, u).enumerable;
    })), l.push.apply(l, d);
  }
  return l;
}
function Vt(e) {
  for (var s = 1; s < arguments.length; s++) {
    var l = arguments[s] != null ? arguments[s] : {};
    s % 2 ? wt(Object(l), !0).forEach(function(d) {
      Rl(e, d, l[d]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(l)) : wt(Object(l)).forEach(function(d) {
      Object.defineProperty(e, d, Object.getOwnPropertyDescriptor(l, d));
    });
  }
  return e;
}
function Rl(e, s, l) {
  return (s = Ll(s)) in e ? Object.defineProperty(e, s, { value: l, enumerable: !0, configurable: !0, writable: !0 }) : e[s] = l, e;
}
function Ll(e) {
  var s = Bl(e, "string");
  return Oe(s) == "symbol" ? s : s + "";
}
function Bl(e, s) {
  if (Oe(e) != "object" || !e) return e;
  var l = e[Symbol.toPrimitive];
  if (l !== void 0) {
    var d = l.call(e, s);
    if (Oe(d) != "object") return d;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (s === "string" ? String : Number)(e);
}
var Ol = Ml.extend("focustrap", {
  mounted: function(s, l) {
    var d = l.value || {}, u = d.disabled;
    u || (this.createHiddenFocusableElements(s, l), this.bind(s, l), this.autoElementFocus(s, l)), s.setAttribute("data-pd-focustrap", !0), this.$el = s;
  },
  updated: function(s, l) {
    var d = l.value || {}, u = d.disabled;
    u && this.unbind(s);
  },
  unmounted: function(s) {
    this.unbind(s);
  },
  methods: {
    getComputedSelector: function(s) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(s ?? "");
    },
    bind: function(s, l) {
      var d = this, u = l.value || {}, p = u.onFocusIn, g = u.onFocusOut;
      s.$_pfocustrap_mutationobserver = new MutationObserver(function(c) {
        c.forEach(function(y) {
          if (y.type === "childList" && !s.contains(document.activeElement)) {
            var E = function($) {
              var v = yt($) ? yt($, d.getComputedSelector(s.$_pfocustrap_focusableselector)) ? $ : Fe(s, d.getComputedSelector(s.$_pfocustrap_focusableselector)) : Fe($);
              return bl(v) ? v : $.nextSibling && E($.nextSibling);
            };
            Ie(E(y.nextSibling));
          }
        });
      }), s.$_pfocustrap_mutationobserver.disconnect(), s.$_pfocustrap_mutationobserver.observe(s, {
        childList: !0
      }), s.$_pfocustrap_focusinlistener = function(c) {
        return p && p(c);
      }, s.$_pfocustrap_focusoutlistener = function(c) {
        return g && g(c);
      }, s.addEventListener("focusin", s.$_pfocustrap_focusinlistener), s.addEventListener("focusout", s.$_pfocustrap_focusoutlistener);
    },
    unbind: function(s) {
      s.$_pfocustrap_mutationobserver && s.$_pfocustrap_mutationobserver.disconnect(), s.$_pfocustrap_focusinlistener && s.removeEventListener("focusin", s.$_pfocustrap_focusinlistener) && (s.$_pfocustrap_focusinlistener = null), s.$_pfocustrap_focusoutlistener && s.removeEventListener("focusout", s.$_pfocustrap_focusoutlistener) && (s.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(s) {
      this.autoElementFocus(this.$el, {
        value: Vt(Vt({}, s), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(s, l) {
      var d = l.value || {}, u = d.autoFocusSelector, p = u === void 0 ? "" : u, g = d.firstFocusableSelector, c = g === void 0 ? "" : g, y = d.autoFocus, E = y === void 0 ? !1 : y, N = Fe(s, "[autofocus]".concat(this.getComputedSelector(p)));
      E && !N && (N = Fe(s, this.getComputedSelector(c))), Ie(N);
    },
    onFirstHiddenElementFocus: function(s) {
      var l, d = s.currentTarget, u = s.relatedTarget, p = u === d.$_pfocustrap_lasthiddenfocusableelement || !((l = this.$el) !== null && l !== void 0 && l.contains(u)) ? Fe(d.parentElement, this.getComputedSelector(d.$_pfocustrap_focusableselector)) : d.$_pfocustrap_lasthiddenfocusableelement;
      Ie(p);
    },
    onLastHiddenElementFocus: function(s) {
      var l, d = s.currentTarget, u = s.relatedTarget, p = u === d.$_pfocustrap_firsthiddenfocusableelement || !((l = this.$el) !== null && l !== void 0 && l.contains(u)) ? vl(d.parentElement, this.getComputedSelector(d.$_pfocustrap_focusableselector)) : d.$_pfocustrap_firsthiddenfocusableelement;
      Ie(p);
    },
    createHiddenFocusableElements: function(s, l) {
      var d = this, u = l.value || {}, p = u.tabIndex, g = p === void 0 ? 0 : p, c = u.firstFocusableSelector, y = c === void 0 ? "" : c, E = u.lastFocusableSelector, N = E === void 0 ? "" : E, $ = function(i) {
        return pl("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: g,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: i?.bind(d)
        });
      }, v = $(this.onFirstHiddenElementFocus), C = $(this.onLastHiddenElementFocus);
      v.$_pfocustrap_lasthiddenfocusableelement = C, v.$_pfocustrap_focusableselector = y, v.setAttribute("data-pc-section", "firstfocusableelement"), C.$_pfocustrap_firsthiddenfocusableelement = v, C.$_pfocustrap_focusableselector = N, C.setAttribute("data-pc-section", "lastfocusableelement"), s.prepend(v), s.append(C);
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
    const s = Re(e, "modelValue");
    return (l, d) => (a(), n("button", {
      type: "button",
      role: "switch",
      class: "switch",
      "aria-checked": s.value,
      "aria-label": e.label,
      disabled: e.disabled,
      onClick: d[0] || (d[0] = pe((u) => s.value = !s.value, ["stop"]))
    }, [...d[1] || (d[1] = [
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
    const l = e, d = s, u = q(() => Qe(l.config, l.stage)), p = q(() => l.config.stages[l.stage].model), g = q({ get: () => u.value, set: (v) => {
      l.config.stages[l.stage].enabled = v;
    } }), c = q(() => {
      const v = l.config, C = v.stages;
      switch (l.stage) {
        case "map":
          return v.fields.filter((o) => o.search_within === "sections").map((o) => ({ text: o.name || "New field", tone: "primary" }));
        case "prefetch":
          return [...C.prefetch.queries.map((o) => ({ text: o.name || "Untitled query", tone: "" })), ...v.fields.filter((o) => o.search_hints.trim()).map((o) => ({ text: o.name, tone: "hint" }))];
        case "scout":
          return C.scout.mode === "agent" ? C.scout.tools.map((o) => ({ text: at(o).toLowerCase(), tone: "" })) : [];
        case "deep":
          return v.fields.filter((o) => o.strategy === "deep").map((o) => ({ text: o.name || "New field", tone: "primary" }));
        case "extract":
          return qt(v).map((o) => ({ text: `${o.name} · ${o.fields.length}`, tone: "" }));
        default:
          return [];
      }
    }), y = q(() => c.value.slice(0, 3)), E = q(() => c.value.slice(3)), N = q(() => E.value.map((v) => v.text).join(", ")), $ = (v) => [`${(v.duration_ms / 1e3).toFixed(1)}s`, `${(v.input_tokens + v.output_tokens).toLocaleString()} tokens`, v.queries?.length ? `${v.queries.length} queries` : "", v.message ?? ""].filter(Boolean).join(" · ");
    return (v, C) => (a(), n("div", {
      class: J(["node kx-focus-halo", { active: e.active, off: !u.value, fixed: e.stage === "extract" }]),
      role: "button",
      tabindex: "0",
      "aria-label": b(xe)[e.stage],
      onClick: C[1] || (C[1] = (o) => d("select")),
      onKeydown: [
        C[2] || (C[2] = qe((o) => d("select"), ["enter"])),
        C[3] || (C[3] = qe(pe((o) => d("select"), ["prevent"]), ["space"]))
      ]
    }, [
      t("span", jl, [
        f(b(L), {
          icon: b(ut)[e.stage]
        }, null, 8, ["icon"])
      ]),
      t("span", Dl, [
        t("span", Il, r(b(xe)[e.stage]), 1),
        t("span", zl, r(u.value ? b(gl)(e.stage, e.config) : "Off"), 1),
        u.value && c.value.length ? (a(), n("span", Wl, [
          (a(!0), n(A, null, W(y.value, (o) => (a(), n("span", {
            key: o.text,
            class: J(["chip", { primary: o.tone === "primary", "muted-chip": o.tone === "hint" }])
          }, r(o.text), 3))), 128)),
          E.value.length ? (a(), n("span", {
            key: 0,
            class: "chip chip-overflow",
            "aria-label": `${E.value.length} more: ${N.value}`,
            title: N.value
          }, "+" + r(E.value.length) + " more", 9, Hl)) : h("", !0)
        ])) : h("", !0),
        e.trace ? (a(), n("span", Gl, [
          f(b(L), {
            icon: e.trace.status === "failed" ? "tabler:alert-circle" : "tabler:circle-check"
          }, null, 8, ["icon"]),
          U(r($(e.trace)), 1)
        ])) : h("", !0)
      ]),
      t("span", Kl, [
        u.value && p.value ? (a(), n("span", Ql, r(b(Ut)(p.value)), 1)) : h("", !0),
        e.stage !== "extract" && !e.readonly ? (a(), Y(_, {
          key: 1,
          modelValue: g.value,
          "onUpdate:modelValue": C[0] || (C[0] = (o) => g.value = o),
          label: `Enable ${b(xe)[e.stage]}`
        }, null, 8, ["modelValue", "label"])) : h("", !0)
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
    const s = e, l = Re(e, "modelValue"), d = R([]);
    function u(p, g) {
      const c = s.options.length - 1, y = { ArrowRight: g + 1, ArrowDown: g + 1, ArrowLeft: g - 1, ArrowUp: g - 1, Home: 0, End: c }[p.key];
      if (y === void 0) return;
      p.preventDefault();
      const E = (y + s.options.length) % s.options.length;
      l.value = s.options[E].value, d.value[E]?.focus();
    }
    return (p, g) => (a(), n("div", {
      class: "segmented",
      role: "radiogroup",
      "aria-labelledby": e.labelledBy
    }, [
      (a(!0), n(A, null, W(e.options, (c, y) => (a(), n("button", {
        key: c.value,
        ref_for: !0,
        ref_key: "buttons",
        ref: d,
        type: "button",
        class: "kx-btn kx-btn-ghost kx-focus-halo",
        role: "radio",
        "aria-label": e.name ? `${e.name}: ${c.label}` : void 0,
        "aria-checked": l.value === c.value,
        tabindex: l.value === c.value ? 0 : -1,
        disabled: e.disabled,
        onClick: (E) => l.value = c.value,
        onKeydown: (E) => u(E, y)
      }, [
        c.icon ? (a(), Y(b(L), {
          key: 0,
          icon: c.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : h("", !0),
        t("span", null, r(c.label), 1)
      ], 40, Yl))), 128))
    ], 8, Jl));
  }
}), de = (e, s) => `${e}:${s.join("/")}`, Rt = [
  { value: "text", label: "Text", icon: "tabler:typography" },
  { value: "number", label: "Number", icon: "tabler:123" },
  { value: "boolean", label: "Yes / no", icon: "tabler:toggle-right" },
  { value: "date", label: "Date", icon: "tabler:calendar" },
  { value: "enum", label: "One of a set", icon: "tabler:list-details" },
  { value: "list", label: "List", icon: "tabler:brackets" },
  { value: "object", label: "Object", icon: "tabler:braces" }
], Xl = (e) => Rt.find((s) => s.value === e).icon;
function Je(e) {
  const s = [];
  function l(d, u, p, g) {
    s.push({ field: u, trail: p, shape: d, path: g, depth: p.length + 1, key: de(u, p) }), d.properties?.forEach((c, y) => l(c, u, [...p, y], `${g}.${c.name || "New property"}`)), d.item && l(d.item, u, [...p, "item"], `${g}[]`);
  }
  return e.forEach((d, u) => l(d, u, [], K(d) || "New field")), s;
}
function st(e) {
  return 1 + Math.max(0, ...(e.properties ?? []).map(st), e.item ? st(e.item) : 0);
}
function Zl(e, s) {
  return Je(e).filter((l) => l.shape.type === "object" && ((l.shape.properties?.length ?? 0) < 100 || l.field === s.field && de(l.field, l.trail) === de(s.field, s.trail.slice(0, -1))) && l.depth + st(s.shape) <= Ae && !(l.field === s.field && s.trail.every((d, u) => l.trail[u] === d)));
}
function _l(e, s, l) {
  const d = { ...Ft(), ...structuredClone(lt(s.shape)), name: s.shape.name };
  s.trail.length ? Je(e).find((g) => g.key === de(s.field, s.trail.slice(0, -1))).shape.properties.splice(s.trail.at(-1), 1) : e.splice(s.field, 1);
  let u;
  if (l) {
    const { name: p, type: g, description: c, enum_values: y, expected_format: E, required: N, properties: $, item: v, nullable: C, max_length: o } = d;
    u = { name: p, type: g, description: c, enum_values: y, expected_format: E, required: N, ...$ ? { properties: $ } : {}, ...v ? { item: v } : {}, ...C !== void 0 ? { nullable: C } : {}, ...o !== void 0 ? { max_length: o } : {} }, l.shape.properties.push(u), u = l.shape.properties.at(-1);
  } else {
    const { nullable: p, max_length: g, ...c } = d;
    u = { ...nt(), ...c, group: "" }, e.push(u), u = e.at(-1);
  }
  return Je(e).find((p) => p.shape === u);
}
function St(e, s = !1) {
  function l(u) {
    return u.type === "object" ? Object.fromEntries((u.properties ?? []).map((p) => [p.name || "unnamed", l(p)])) : u.type === "list" ? u.item ? [l(u.item)] : [] : s ? u.enum_values?.length ? u.enum_values[0] : { text: "Example value", number: 42, boolean: !0, date: "2026-01-15", enum: null }[u.type] : u.type === "enum" ? u.enum_values?.join(" | ") || "enum" : u.type;
  }
  const d = {};
  return e.forEach((u) => Nt(d, K(u) || "unnamed", l(u))), d;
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
    const l = e, d = s, u = q(() => l.shape), p = q(() => l.named ? l.depth === 1 ? "Field type" : "Property type" : "Item type"), g = q(() => Rt.filter((M) => l.depth < Ae || !["object", "list"].includes(M.value))), c = q({ get: () => l.shape.type, set: (M) => {
      l.shape.type = M, delete l.shape.properties, delete l.shape.item, l.shape.enum_values = [], ["text", "date", "enum"].includes(M) || delete u.value.max_length, M === "object" && (l.shape.properties = []), M === "list" && (l.shape.item = hl());
    } }), y = q(() => l.named && l.depth > 1), E = q({ get: () => u.value.nullable === !0, set: (M) => {
      M ? u.value.nullable = !0 : delete u.value.nullable;
    } }), N = q({ get: () => u.value.max_length ?? "", set: (M) => {
      M === "" ? delete u.value.max_length : u.value.max_length = Number(M);
    } }), $ = ke(), v = ke(), C = R(""), o = R("");
    fe(() => l.shape, () => {
      C.value = "", o.value = "";
    });
    const i = q(() => l.validationError || (l.named ? yl(u.value.name, l.siblingNames) : "") || kl(l.shape, l.depth));
    function I() {
      const M = C.value.trim(), F = l.shape.enum_values ?? [];
      if (!M || M.length > 200) {
        o.value = "Enter 1 to 200 characters.";
        return;
      }
      if (F.includes(M)) {
        o.value = "This value already exists.";
        return;
      }
      if (F.length >= 100) {
        o.value = "Use at most 100 allowed values.";
        return;
      }
      l.shape.enum_values = [...F, M], C.value = "", o.value = "";
    }
    return (M, F) => (a(), n("div", ea, [
      e.named ? (a(), n("label", ta, [
        F[10] || (F[10] = U("Name", -1)),
        H(t("input", {
          "onUpdate:modelValue": F[0] || (F[0] = (P) => u.value.name = P),
          "aria-label": e.depth === 1 ? "Field name" : "Property name",
          "aria-invalid": !!i.value,
          "aria-describedby": i.value ? b(v) : void 0,
          maxlength: "80",
          spellcheck: "false",
          class: "mono-input"
        }, null, 8, la), [
          [
            ee,
            u.value.name,
            void 0,
            { trim: !0 }
          ]
        ])
      ])) : h("", !0),
      t("div", aa, [
        t("span", { id: b($) }, r(e.named ? "Data type" : "Item type"), 9, na),
        f(ye, {
          modelValue: c.value,
          "onUpdate:modelValue": F[1] || (F[1] = (P) => c.value = P),
          class: "type-picker",
          options: g.value,
          "labelled-by": b($),
          name: p.value,
          disabled: e.readonly
        }, null, 8, ["modelValue", "options", "labelled-by", "name", "disabled"]),
        e.depth === b(Ae) ? (a(), n("small", sa, "Level four · choose a value type.")) : h("", !0)
      ]),
      i.value ? (a(), n("p", {
        key: 1,
        id: b(v),
        class: "field-error",
        role: "alert"
      }, r(i.value), 9, oa)) : h("", !0),
      b($l)(e.shape, e.named) ? (a(), n("div", ia, [
        t("span", null, r(e.shape.type === "enum" ? "Allowed values" : "Allowed items (optional)"), 1),
        t("div", ua, [
          (a(!0), n(A, null, W(e.shape.enum_values, (P, Q) => (a(), n("span", {
            key: P,
            class: "chip primary"
          }, [
            U(r(P), 1),
            e.readonly ? h("", !0) : (a(), n("button", {
              key: 0,
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Remove allowed value ${P}`,
              onClick: (z) => e.shape.enum_values.splice(Q, 1)
            }, [
              f(b(L), { icon: "tabler:x" })
            ], 8, da))
          ]))), 128))
        ]),
        e.readonly ? h("", !0) : (a(), n("div", ra, [
          H(t("input", {
            "onUpdate:modelValue": F[2] || (F[2] = (P) => C.value = P),
            "aria-label": "New allowed value",
            placeholder: "Add a value…",
            maxlength: "200",
            onKeydown: qe(pe(I, ["prevent"]), ["enter"])
          }, null, 40, ca), [
            [ee, C.value]
          ]),
          t("button", {
            type: "button",
            class: "kx-btn kx-btn-ghost kx-focus-halo",
            onClick: I
          }, "Add")
        ])),
        o.value ? (a(), n("p", va, r(o.value), 1)) : h("", !0)
      ])) : h("", !0),
      t("label", null, [
        F[11] || (F[11] = U("Description", -1)),
        H(t("textarea", {
          "onUpdate:modelValue": F[3] || (F[3] = (P) => e.shape.description = P),
          rows: "3",
          maxlength: "4000",
          placeholder: "What this value means in the document"
        }, null, 512), [
          [ee, e.shape.description]
        ])
      ]),
      ["boolean", "enum"].includes(e.shape.type) ? h("", !0) : (a(), n("label", ma, [
        F[12] || (F[12] = U("Expected format", -1)),
        H(t("input", {
          "onUpdate:modelValue": F[4] || (F[4] = (P) => e.shape.expected_format = P),
          maxlength: "400",
          placeholder: b(xl)(e.shape)
        }, null, 8, pa), [
          [ee, e.shape.expected_format]
        ])
      ])),
      e.named ? (a(), n("div", ba, [
        F[13] || (F[13] = t("span", null, "Required", -1)),
        f(_, {
          modelValue: u.value.required,
          "onUpdate:modelValue": F[5] || (F[5] = (P) => u.value.required = P),
          label: "Required",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ])) : h("", !0),
      y.value ? (a(), n(A, { key: 5 }, [
        t("div", fa, [
          F[14] || (F[14] = t("span", null, [
            U("May be absent"),
            t("small", null, "A missing member has no value.")
          ], -1)),
          f(_, {
            modelValue: E.value,
            "onUpdate:modelValue": F[6] || (F[6] = (P) => E.value = P),
            label: "May be absent",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        ["text", "date", "enum"].includes(e.shape.type) ? (a(), n("label", ga, [
          F[15] || (F[15] = U("Maximum characters", -1)),
          H(t("input", {
            "onUpdate:modelValue": F[7] || (F[7] = (P) => N.value = P),
            type: "number",
            min: "1",
            step: "1",
            "aria-label": "Maximum characters"
          }, null, 512), [
            [ee, N.value]
          ]),
          F[16] || (F[16] = t("small", null, "Optional. Longer values fail extraction.", -1))
        ])) : h("", !0)
      ], 64)) : h("", !0),
      e.shape.type === "object" ? (a(), n(A, { key: 6 }, [
        t("p", ha, r(e.shape.properties?.length ?? 0) + " properties · Select a property in the tree to edit it.", 1),
        !e.readonly && e.depth < b(Ae) ? (a(), n("button", {
          key: 0,
          type: "button",
          class: "kx-btn kx-btn-ghost kx-focus-halo",
          "aria-label": `Add property to ${e.label}`,
          disabled: (e.shape.properties?.length ?? 0) >= 100,
          onClick: F[8] || (F[8] = (P) => d("add"))
        }, [
          f(b(L), { icon: "tabler:plus" }),
          F[17] || (F[17] = U("Add property", -1))
        ], 8, ya)) : h("", !0)
      ], 64)) : h("", !0),
      e.shape.type === "list" && e.shape.item ? (a(), n("button", {
        key: 7,
        type: "button",
        class: "kx-btn kx-btn-ghost kx-focus-halo",
        onClick: F[9] || (F[9] = (P) => d("selectItem"))
      }, [
        f(b(L), { icon: "tabler:brackets" }),
        U("Edit item shape · " + r(e.shape.item.type), 1)
      ])) : h("", !0)
    ]));
  }
}), $a = ["disabled"], xa = { class: "grid" }, wa = { class: "context-stepper" }, Va = ["disabled"], Sa = ["disabled"], Ca = {
  key: 0,
  class: "field-note"
}, Ea = { class: "label-block" }, qa = {
  key: 1,
  class: "field-error"
}, Ua = { id: "docscout-groups" }, Na = ["value"], Fa = { class: "toggle-row" }, Aa = /* @__PURE__ */ G({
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
    const l = e, d = s, u = q(() => !l.depth || l.depth === 1), p = q(() => At(l.field, l.otherNames));
    return (g, c) => (a(), n("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      f(ka, {
        shape: e.shape ?? e.field,
        depth: e.depth ?? 1,
        label: e.shape?.name || e.field.name || "field",
        named: u.value || !!e.shape?.name || !!e.siblingNames,
        "sibling-names": e.siblingNames,
        "validation-error": u.value ? p.value : void 0,
        readonly: e.readonly,
        onAdd: c[0] || (c[0] = (y) => d("add")),
        onSelectItem: c[1] || (c[1] = (y) => d("selectItem"))
      }, null, 8, ["shape", "depth", "label", "named", "sibling-names", "validation-error", "readonly"]),
      u.value ? (a(), n(A, { key: 0 }, [
        c[25] || (c[25] = t("h4", null, "Finding it", -1)),
        t("label", null, [
          c[12] || (c[12] = U("Search hints", -1)),
          H(t("textarea", {
            "onUpdate:modelValue": c[2] || (c[2] = (y) => e.field.search_hints = y),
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
              "onUpdate:modelValue": c[3] || (c[3] = (y) => e.field.strategy = y)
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
                "onUpdate:modelValue": c[4] || (c[4] = (y) => e.field.chunks = y),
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
                onClick: c[5] || (c[5] = (y) => e.field.chunks--)
              }, "−", 8, Va),
              t("button", {
                type: "button",
                class: "kx-btn kx-btn-ghost kx-focus-halo",
                "aria-label": "Increase chunks to read",
                disabled: e.field.chunks >= 1e3 || e.readonly,
                onClick: c[6] || (c[6] = (y) => e.field.chunks++)
              }, "+", 8, Sa)
            ]),
            c[17] || (c[17] = t("small", null, "Per search hint", -1))
          ])
        ]),
        e.field.strategy === "deep" && !e.deepEnabled ? (a(), n("p", Ca, [
          f(b(L), { icon: "tabler:info-circle" }),
          c[18] || (c[18] = U("Deep analysis is off in the flow, so this field runs as standard.", -1))
        ])) : h("", !0),
        t("div", Ea, [
          c[19] || (c[19] = t("span", { id: "within-label" }, "Search within", -1)),
          f(ye, {
            modelValue: e.field.search_within,
            "onUpdate:modelValue": c[7] || (c[7] = (y) => e.field.search_within = y),
            "labelled-by": "within-label",
            options: [{ value: "document", label: "Whole document" }, { value: "sections", label: "Map's sections" }]
          }, null, 8, ["modelValue"]),
          t("small", null, r(e.field.search_within === "sections" ? "Map picks the sections that should hold this value; search and reading stay inside them." : "Search covers the whole document."), 1)
        ]),
        e.field.search_within === "sections" && !e.mapEnabled ? (a(), n("p", qa, [
          f(b(L), { icon: "tabler:alert-circle" }),
          c[20] || (c[20] = U("Turn on Map the document to read sections.", -1))
        ])) : h("", !0),
        t("label", null, [
          c[21] || (c[21] = U("Group", -1)),
          H(t("input", {
            "onUpdate:modelValue": c[8] || (c[8] = (y) => e.field.group = y),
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
            (a(!0), n(A, null, W(e.groups, (y) => (a(), n("option", {
              key: y,
              value: y
            }, null, 8, Na))), 128))
          ]),
          c[22] || (c[22] = t("small", null, "Use dotted snake_case names. Values nest under this path.", -1))
        ]),
        c[26] || (c[26] = t("h4", null, "Checking it", -1)),
        t("label", null, [
          c[23] || (c[23] = U("Validation hints", -1)),
          H(t("textarea", {
            "onUpdate:modelValue": c[9] || (c[9] = (y) => e.field.validation_hints = y),
            rows: "2",
            maxlength: "4000",
            placeholder: "Rules the value must satisfy"
          }, null, 512), [
            [ee, e.field.validation_hints]
          ])
        ]),
        t("div", Fa, [
          c[24] || (c[24] = t("span", null, [
            U("Evidence required"),
            t("small", null, "The value must cite a quote from the document.")
          ], -1)),
          f(_, {
            modelValue: e.field.evidence_required,
            "onUpdate:modelValue": c[10] || (c[10] = (y) => e.field.evidence_required = y),
            label: "Evidence required",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ])
      ], 64)) : h("", !0),
      !e.readonly && (u.value || e.siblingNames) ? (a(), n("button", {
        key: 1,
        type: "button",
        class: "kx-btn kx-btn-danger kx-focus-halo",
        onClick: c[11] || (c[11] = (y) => d("remove"))
      }, r(u.value ? "Remove field" : "Remove property"), 1)) : h("", !0)
    ], 8, $a));
  }
}), Ma = { class: "field-groups" }, Ra = {
  key: 0,
  class: "rows"
}, La = ["aria-label"], Ba = { class: "field-group-head" }, Oa = ["aria-label", "aria-expanded", "aria-controls", "onClick"], Pa = { class: "group-title" }, Ta = ["id"], ja = { class: "group-title" }, Me = /* @__PURE__ */ G({
  __name: "FieldGroups",
  props: {
    node: {}
  },
  setup(e) {
    const s = R(/* @__PURE__ */ new Set()), l = ke();
    function d(p) {
      s.value.has(p) ? s.value.delete(p) : s.value.add(p);
    }
    const u = (p) => p.indices.length + p.children.reduce((g, c) => g + u(c), 0);
    return (p, g) => {
      const c = it("FieldGroups", !0);
      return a(), n("div", Ma, [
        e.node.indices.length ? (a(), n("ul", Ra, [
          (a(!0), n(A, null, W(e.node.indices, (y) => (a(), n("li", { key: y }, [
            De(p.$slots, "default", { index: y })
          ]))), 128))
        ])) : h("", !0),
        (a(!0), n(A, null, W(e.node.children, (y, E) => (a(), n("section", {
          key: y.path,
          class: "field-group",
          "aria-label": `Group ${y.path}`
        }, [
          t("header", Ba, [
            t("button", {
              type: "button",
              class: "tree-toggle kx-iconbtn kx-focus-outline",
              "aria-label": `${s.value.has(y.path) ? "Expand" : "Collapse"} group ${y.path}`,
              "aria-expanded": !s.value.has(y.path),
              "aria-controls": `${b(l)}-${y.path}`,
              onClick: (N) => d(y.path)
            }, [
              f(b(L), {
                icon: s.value.has(y.path) ? "tabler:chevron-right" : "tabler:chevron-down"
              }, null, 8, ["icon"])
            ], 8, Oa),
            De(p.$slots, "header", {
              path: y.path,
              label: y.name,
              count: u(y),
              first: E === 0,
              last: E === e.node.children.length - 1
            }, () => [
              t("span", Pa, r(y.name), 1)
            ])
          ]),
          H(t("div", {
            id: `${b(l)}-${y.path}`,
            class: "group-content"
          }, [
            f(c, { node: y }, {
              default: be((N) => [
                De(p.$slots, "default", ht({ ref_for: !0 }, N))
              ]),
              header: be((N) => [
                De(p.$slots, "header", ht({ ref_for: !0 }, N), () => [
                  t("span", ja, r(N.label), 1)
                ])
              ]),
              _: 3
            }, 8, ["node"])
          ], 8, Ta), [
            [Ke, !s.value.has(y.path)]
          ])
        ], 8, La))), 128))
      ]);
    };
  }
}), Da = ["aria-label", "maxlength", "aria-invalid", "aria-describedby", "onKeydown"], Ia = ["aria-label", "title"], za = ["aria-label", "title"], Wa = ["id"], Lt = /* @__PURE__ */ G({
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
    const l = e, d = s, u = R(l.initialValue), p = R(""), g = R(), c = ke();
    Ue(() => {
      g.value.focus(), g.value.select();
    });
    function y() {
      const E = u.value.trim();
      if (!E || !wl.test(E)) {
        p.value = "Use a dotted path of snake_case group names.";
        return;
      }
      if (E.length > l.maxLength) {
        p.value = "The group and its nested paths must fit within 320 characters.";
        return;
      }
      d("save", E);
    }
    return (E, N) => (a(), n("form", {
      class: "group-path-editor",
      onSubmit: pe(y, ["prevent"])
    }, [
      H(t("input", {
        ref_key: "input",
        ref: g,
        "onUpdate:modelValue": N[0] || (N[0] = ($) => u.value = $),
        "aria-label": e.inputLabel,
        maxlength: e.maxLength,
        "aria-invalid": !!p.value,
        "aria-describedby": p.value ? b(c) : void 0,
        "aria-required": "true",
        autocomplete: "off",
        spellcheck: "false",
        placeholder: "parties.borrower",
        onKeydown: [
          qe(pe(y, ["prevent"]), ["enter"]),
          N[1] || (N[1] = qe(pe(($) => d("cancel"), ["stop", "prevent"]), ["esc"]))
        ]
      }, null, 40, Da), [
        [ee, u.value]
      ]),
      t("button", {
        type: "submit",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": e.saveLabel,
        title: e.saveLabel
      }, [
        f(b(L), { icon: "tabler:check" })
      ], 8, Ia),
      t("button", {
        type: "button",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": e.cancelLabel,
        title: e.cancelLabel,
        onClick: N[2] || (N[2] = ($) => d("cancel"))
      }, [
        f(b(L), { icon: "tabler:x" })
      ], 8, za),
      p.value ? (a(), n("p", {
        key: 0,
        id: b(c),
        class: "field-error",
        role: "alert"
      }, r(p.value), 9, Wa)) : h("", !0)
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
    const l = e, d = s, u = R(!1), p = R(!1), g = R(), c = R(), y = R(), E = ke(), N = q(() => [
      { label: "Move up", disabled: l.first, command: () => d("reorder", -1) },
      { label: "Move down", disabled: l.last, command: () => d("reorder", 1) },
      { separator: !0 },
      { label: "Delete group and its fields", command: () => d("remove") }
    ]);
    function $() {
      u.value = !0;
    }
    async function v() {
      u.value = !1, await Ee(), c.value.focus();
    }
    async function C(o) {
      const i = g.value.closest(".field-tree");
      u.value = !1, d("rename", o), await Ee(), i.querySelector(`[data-group-rename="${o}"]`).focus();
    }
    return (o, i) => (a(), n("div", {
      ref_key: "heading",
      ref: g,
      class: "group-heading"
    }, [
      u.value ? (a(), Y(Lt, {
        key: 0,
        "initial-value": e.path,
        "input-label": `Group path for ${e.path}`,
        "save-label": "Save group name",
        "cancel-label": "Cancel group rename",
        "max-length": e.maxLength,
        onSave: C,
        onCancel: v
      }, null, 8, ["initial-value", "input-label", "max-length"])) : (a(), n(A, { key: 1 }, [
        e.readonly ? (a(), n("span", {
          key: 0,
          class: "group-title",
          title: e.path
        }, r(e.name), 9, Ha)) : (a(), n("button", {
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
          t("span", null, r(e.name), 1),
          f(b(L), {
            icon: "tabler:pencil",
            "aria-hidden": "true"
          })
        ], 8, Ga)),
        t("span", {
          class: "count group-count",
          "aria-label": `${e.count} fields`
        }, r(e.count), 9, Ka),
        e.readonly ? h("", !0) : (a(), n("div", Qa, [
          t("button", {
            type: "button",
            class: "kx-iconbtn kx-focus-outline",
            "aria-label": `Add field to ${e.path}`,
            disabled: !e.canAdd,
            title: "Add field",
            onClick: i[0] || (i[0] = (I) => d("add"))
          }, [
            f(b(L), { icon: "tabler:plus" })
          ], 8, Ja),
          t("button", {
            type: "button",
            class: "kx-iconbtn kx-focus-outline",
            "aria-label": `Actions for group ${e.path}`,
            "aria-haspopup": "menu",
            "aria-expanded": p.value,
            "aria-controls": b(E),
            onClick: i[1] || (i[1] = (I) => y.value.toggle(I))
          }, [
            f(b(L), { icon: "tabler:dots" })
          ], 8, Ya),
          f(b(Et), {
            id: b(E),
            ref_key: "menu",
            ref: y,
            model: N.value,
            popup: "",
            "append-to": "self",
            onShow: i[2] || (i[2] = (I) => p.value = !0),
            onHide: i[3] || (i[3] = (I) => p.value = !1)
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
    const l = e, d = s, u = ke(), p = R(), g = R(!1), c = q(() => [
      { label: "Move up", disabled: l.first, command: () => d("reorder", l.field, l.trail, -1) },
      { label: "Move down", disabled: l.last, command: () => d("reorder", l.field, l.trail, 1) }
    ]), y = R(!0);
    fe(() => l.selected, (o) => {
      const i = de(l.field, l.trail);
      o !== i && o.startsWith(i + (l.trail.length ? "/" : "")) && (y.value = !0);
    });
    const E = q(() => l.trail.at(-1) !== "item"), N = q(() => E.value ? l.shape.name || "New field" : "Each item"), $ = q(() => l.trail.length ? void 0 : l.shape), v = q(() => l.shape.type === "object" || l.shape.type === "list");
    function C(o) {
      o.key === "ArrowRight" && v.value && (y.value = !0, o.preventDefault(), o.stopPropagation()), o.key === "ArrowLeft" && v.value && (y.value = !1, o.preventDefault(), o.stopPropagation());
    }
    return (o, i) => {
      const I = it("ShapeTree", !0);
      return a(), n("div", {
        class: "shape-tree-node",
        onKeydown: C
      }, [
        t("div", {
          class: J(["row-item", { active: e.selected === b(de)(e.field, e.trail) }])
        }, [
          v.value ? (a(), n("button", {
            key: 0,
            class: "tree-toggle kx-iconbtn kx-focus-outline",
            type: "button",
            "aria-label": `${y.value ? "Collapse" : "Expand"} ${e.path}`,
            "aria-expanded": y.value,
            onClick: i[0] || (i[0] = (M) => y.value = !y.value)
          }, [
            f(b(L), {
              icon: y.value ? "tabler:chevron-down" : "tabler:chevron-right"
            }, null, 8, ["icon"])
          ], 8, Za)) : (a(), n("span", _a)),
          t("button", {
            type: "button",
            class: "row-main kx-focus-halo",
            "aria-label": `Edit ${e.path}`,
            "aria-current": e.selected === b(de)(e.field, e.trail) ? "true" : void 0,
            onClick: i[1] || (i[1] = (M) => d("select", e.field, e.trail))
          }, [
            t("span", tn, [
              t("span", ln, [
                f(b(L), {
                  icon: b(Xl)(e.shape.type),
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                t("span", {
                  class: "row-label",
                  title: N.value
                }, r(N.value), 9, an),
                e.error ? (a(), Y(b(L), {
                  key: 0,
                  icon: "tabler:alert-circle",
                  class: "row-warn",
                  "aria-label": e.error,
                  title: e.error
                }, null, 8, ["aria-label", "title"])) : h("", !0)
              ])
            ]),
            t("span", nn, [
              t("span", sn, r(e.shape.type), 1),
              t("span", on, [
                E.value && e.shape.required ? (a(), n("span", un, [
                  f(b(L), {
                    icon: "tabler:asterisk",
                    "aria-hidden": "true"
                  })
                ])) : h("", !0),
                $.value?.strategy === "deep" ? (a(), n("span", dn, [
                  f(b(L), {
                    icon: "tabler:microscope",
                    "aria-hidden": "true"
                  })
                ])) : h("", !0),
                $.value?.search_within === "sections" ? (a(), n("span", rn, [
                  f(b(L), {
                    icon: "tabler:layout-list",
                    "aria-hidden": "true"
                  })
                ])) : h("", !0),
                $.value?.evidence_required ? (a(), n("span", cn, [
                  f(b(L), {
                    icon: "tabler:file-search",
                    "aria-hidden": "true"
                  })
                ])) : h("", !0)
              ])
            ])
          ], 8, en),
          !e.readonly && E.value ? (a(), n("span", vn, [
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Move ${e.path} up`,
              disabled: e.first,
              onClick: i[2] || (i[2] = (M) => d("reorder", e.field, e.trail, -1))
            }, [
              f(b(L), { icon: "tabler:chevron-up" })
            ], 8, mn),
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Move ${e.path} down`,
              disabled: e.last,
              onClick: i[3] || (i[3] = (M) => d("reorder", e.field, e.trail, 1))
            }, [
              f(b(L), { icon: "tabler:chevron-down" })
            ], 8, pn)
          ])) : h("", !0),
          !e.readonly && E.value ? (a(), n("div", {
            key: 3,
            class: "row-overflow",
            onKeydown: i[7] || (i[7] = pe(() => {
            }, ["stop"]))
          }, [
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Actions for ${e.path}`,
              "aria-haspopup": "menu",
              "aria-expanded": g.value,
              "aria-controls": b(u),
              onClick: i[4] || (i[4] = (M) => p.value.toggle(M))
            }, [
              f(b(L), { icon: "tabler:dots" })
            ], 8, bn),
            f(b(Et), {
              id: b(u),
              ref_key: "menu",
              ref: p,
              model: c.value,
              popup: "",
              "append-to": "self",
              onShow: i[5] || (i[5] = (M) => g.value = !0),
              onHide: i[6] || (i[6] = (M) => g.value = !1)
            }, null, 8, ["id", "model"])
          ], 32)) : h("", !0)
        ], 2),
        v.value && y.value ? (a(), n("ul", fn, [
          (a(!0), n(A, null, W(e.shape.properties, (M, F) => (a(), n("li", { key: F }, [
            f(I, {
              shape: M,
              field: e.field,
              trail: [...e.trail, F],
              path: `${e.path}.${M.name || "New property"}`,
              selected: e.selected,
              readonly: e.readonly,
              first: F === 0,
              last: F === e.shape.properties.length - 1,
              onSelect: i[8] || (i[8] = (P, Q) => d("select", P, Q)),
              onAdd: i[9] || (i[9] = (P, Q) => d("add", P, Q)),
              onReorder: i[10] || (i[10] = (P, Q, z) => d("reorder", P, Q, z))
            }, null, 8, ["shape", "field", "trail", "path", "selected", "readonly", "first", "last"])
          ]))), 128)),
          e.shape.item ? (a(), n("li", gn, [
            f(I, {
              shape: e.shape.item,
              field: e.field,
              trail: [...e.trail, "item"],
              path: `${e.path}[]`,
              selected: e.selected,
              readonly: e.readonly,
              onSelect: i[11] || (i[11] = (M, F) => d("select", M, F)),
              onAdd: i[12] || (i[12] = (M, F) => d("add", M, F)),
              onReorder: i[13] || (i[13] = (M, F, P) => d("reorder", M, F, P))
            }, null, 8, ["shape", "field", "trail", "path", "selected", "readonly"])
          ])) : h("", !0),
          !e.readonly && e.shape.type === "object" && e.trail.length + 1 < b(Ae) ? (a(), n("li", hn, [
            t("button", {
              type: "button",
              class: "kx-btn kx-btn-ghost kx-focus-halo sm",
              "aria-label": `Add property to ${e.path}`,
              disabled: (e.shape.properties?.length ?? 0) >= 100,
              onClick: i[14] || (i[14] = (M) => d("add", e.field, e.trail))
            }, [
              f(b(L), { icon: "tabler:plus" }),
              i[15] || (i[15] = U("Add property", -1))
            ], 8, yn)
          ])) : h("", !0)
        ])) : h("", !0)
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
    const l = s, d = R(!!customElements.get("wc-agent-picker")), u = R("");
    Ue(async () => {
      if (!d.value)
        try {
          await Ze("wc-agent-picker", { timeoutMs: 8e3 }), d.value = !0;
        } catch (g) {
          u.value = g instanceof Error ? g.message : String(g);
        }
    });
    function p(g) {
      if (g.composedPath()[0] !== g.currentTarget) return;
      const c = g.detail;
      l("select", c.agent_id);
    }
    return (g, c) => (a(), n("div", $n, [
      c[0] || (c[0] = t("span", null, "Scout agent", -1)),
      e.readonly ? (a(), n("p", xn, r(e.value || "Built-in scout"), 1)) : d.value ? (a(), n("wc-agent-picker", {
        key: 1,
        config: JSON.stringify({ agent_id: e.value || "" }),
        "aria-label": "Scout agent",
        placeholder: "Choose your agent…",
        onChange: p
      }, null, 40, wn)) : u.value ? (a(), n("p", Vn, "Could not load agent picker: " + r(u.value), 1)) : (a(), n("span", Sn, "Loading agents…")),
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
}, me = /* @__PURE__ */ G({
  __name: "ModelPicker",
  props: {
    value: {},
    capability: {},
    labelledBy: {}
  },
  emits: ["select"],
  setup(e, { emit: s }) {
    const l = s, d = R(!!customElements.get("wc-model-picker")), u = R("");
    Ue(async () => {
      if (!d.value)
        try {
          await Ze("wc-model-picker", { timeoutMs: 8e3 }), d.value = !0;
        } catch (g) {
          u.value = g instanceof Error ? g.message : String(g);
        }
    });
    function p(g) {
      const c = g.detail;
      typeof c == "string" && l("select", c);
    }
    return (g, c) => d.value ? (a(), n("wc-model-picker", {
      key: 0,
      value: e.value,
      capability: e.capability,
      "aria-labelledby": e.labelledBy,
      onSelect: p
    }, null, 40, En)) : u.value ? (a(), n("p", qn, "Could not load model picker: " + r(u.value), 1)) : (a(), n("span", Un, "Loading models…"));
  }
}), Nn = { class: "slider" }, Fn = { class: "slider-head" }, An = { class: "slider-value" }, Mn = ["aria-label", "aria-valuetext", "disabled"], Rn = {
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
    const s = e, l = Re(e, "modelValue"), d = q(() => s.percent ? `${Math.round(l.value * 100)}%` : `${l.value.toLocaleString()}${s.unit ? ` ${s.unit}` : ""}`), u = (c) => s.log ? Math.log(c / s.min) / Math.log(s.max / s.min) * Se : (c - s.min) / (s.max - s.min) * Se;
    function p(c) {
      const y = s.log ? s.min * Math.pow(s.max / s.min, c / Se) : s.min + (s.max - s.min) * c / Se, E = Math.round(y / s.step) * s.step;
      return Math.min(s.max, Math.max(s.min, Number(E.toFixed(4))));
    }
    const g = q({ get: () => Math.round(u(l.value)), set: (c) => {
      l.value = p(c);
    } });
    return (c, y) => (a(), n("div", Nn, [
      t("div", Fn, [
        t("span", null, r(e.label), 1),
        t("output", An, r(d.value), 1)
      ]),
      H(t("input", {
        "onUpdate:modelValue": y[0] || (y[0] = (E) => g.value = E),
        type: "range",
        min: "0",
        max: Se,
        step: "1",
        "aria-label": e.label,
        "aria-valuetext": d.value,
        disabled: e.disabled,
        style: Le({ "--fill": `${g.value / Se * 100}%` })
      }, null, 12, Mn), [
        [
          ee,
          g.value,
          void 0,
          { number: !0 }
        ]
      ]),
      e.hints ? (a(), n("div", Rn, [
        t("span", null, r(e.hints[0]), 1),
        t("span", null, r(e.hints[1]), 1)
      ])) : h("", !0),
      e.note ? (a(), n("small", Ln, r(e.note), 1)) : h("", !0)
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
    return (l, d) => (a(), n("figure", Bn, [
      t("div", On, [
        d[2] || (d[2] = t("span", { class: "fd-node solid" }, "Pass", -1)),
        (a(!0), n(A, null, W(Math.min(s.rounds, 8), (u) => (a(), n(A, { key: u }, [
          d[0] || (d[0] = t("span", { class: "fd-link" }, null, -1)),
          t("span", Pn, [
            t("span", null, "R" + r(u), 1),
            t("span", Tn, [
              (a(!0), n(A, null, W(Math.min(s.extra, 6), (p) => (a(), n("i", { key: p }))), 128))
            ])
          ])
        ], 64))), 128)),
        s.rounds > 8 ? (a(), n(A, { key: 0 }, [
          d[1] || (d[1] = t("span", { class: "fd-link" }, null, -1)),
          t("span", jn, "+" + r(s.rounds - 8), 1)
        ], 64)) : h("", !0),
        d[3] || (d[3] = t("span", { class: "fd-link" }, null, -1)),
        t("span", Dn, "≥ " + r(Math.round(s.confidence * 100)) + "%", 1)
      ]),
      t("figcaption", null, r(s.rounds ? `One pass, then up to ${s.rounds} rounds with up to ${s.extra} new queries each, stopping as soon as confidence reaches ${Math.round(s.confidence * 100)}%.` : "One pass only; no follow-up rounds."), 1)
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
    return (d, u) => (a(), n("figure", zn, [
      t("div", Wn, [
        t("span", Hn, [
          t("b", null, r(e.fields), 1),
          U(" field" + r(e.fields === 1 ? "" : "s"), 1),
          t("small", null, r(e.parallel) + " at a time", 1)
        ]),
        t("span", Gn, [
          t("b", null, r(e.queries), 1),
          u[0] || (u[0] = U(" queries", -1)),
          u[1] || (u[1] = t("small", null, "per field", -1))
        ]),
        t("span", Kn, [
          t("b", null, r(e.perQuery), 1),
          u[2] || (u[2] = U(" chunks", -1)),
          u[3] || (u[3] = t("small", null, "per query", -1))
        ]),
        t("span", Qn, [
          t("b", null, r(l.value), 1),
          u[4] || (u[4] = U(" chunks", -1)),
          t("small", null, r(e.queries * e.perQuery > e.cap ? `capped at ${e.cap}` : "read per field"), 1)
        ])
      ]),
      t("figcaption", null, "Each deep field gets its own queries; up to " + r(l.value) + " chunks are read for it before analysis.", 1)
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
}, Fs = /* @__PURE__ */ G({
  __name: "StepInspector",
  props: {
    stage: {},
    config: {},
    readonly: { type: Boolean }
  },
  setup(e) {
    const s = e, l = q(() => s.config.stages), d = (C) => El(s.stage, C), u = Vl(), p = q(() => s.config.fields.filter((C) => C.strategy === "deep").length), g = q(() => s.config.fields.filter((C) => C.search_within === "sections").map((C) => C.name || "New field")), c = q(() => qt(s.config)), y = q({ get: () => l.value.extract.reads ?? "text", set: (C) => {
      l.value.extract.reads = C, C === "pages" && l.value.extract.max_pages === void 0 && (l.value.extract.max_pages = 8);
    } }), E = q({ get: () => l.value.extract.max_pages ?? 8, set: (C) => {
      l.value.extract.max_pages = C;
    } });
    function N(C) {
      l.value.verify.check_support = C, C || (l.value.verify.check_completeness = !1);
    }
    function $(C) {
      C ? l.value.scout.agent_id = C : delete l.value.scout.agent_id;
    }
    function v(C, o) {
      const i = l.value.scout.tools.filter((I) => I !== C);
      l.value.scout.tools = o ? [...i, C] : i;
    }
    return (C, o) => (a(), n("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      t("p", Xn, r(b(Sl)[e.stage]), 1),
      e.stage === "map" ? (a(), n(A, { key: 0 }, [
        t("div", Zn, [
          o[35] || (o[35] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.map.enabled,
            "onUpdate:modelValue": o[0] || (o[0] = (i) => l.value.map.enabled = i),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", _n, [
          o[36] || (o[36] = t("span", { id: "outline-label" }, "Outline", -1)),
          f(ye, {
            modelValue: l.value.map.outline,
            "onUpdate:modelValue": o[1] || (o[1] = (i) => l.value.map.outline = i),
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
          f(_, {
            modelValue: l.value.map.section_summaries,
            "onUpdate:modelValue": o[2] || (o[2] = (i) => l.value.map.section_summaries = i),
            label: "Section summaries",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        o[40] || (o[40] = t("h4", null, "Models", -1)),
        t("div", ts, [
          o[39] || (o[39] = t("span", null, "Outliner", -1)),
          f(me, {
            value: l.value.map.model,
            capability: "generate",
            "labelled-by": "model-map",
            onSelect: o[3] || (o[3] = (i) => l.value.map.model = i)
          }, null, 8, ["value"])
        ]),
        o[41] || (o[41] = t("h4", null, "Fields that read sections", -1)),
        g.value.length ? (a(), n("p", ls, [
          (a(!0), n(A, null, W(g.value, (i) => (a(), n("span", {
            key: i,
            class: "chip primary"
          }, r(i), 1))), 128))
        ])) : (a(), n("p", as, 'None. Set "Search within" on a field to read only the sections Map picks for it.'))
      ], 64)) : h("", !0),
      e.stage === "prefetch" ? (a(), n(A, { key: 1 }, [
        t("div", ns, [
          o[42] || (o[42] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.prefetch.enabled,
            "onUpdate:modelValue": o[4] || (o[4] = (i) => l.value.prefetch.enabled = i),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        o[46] || (o[46] = t("h4", null, "Queries", -1)),
        (a(!0), n(A, null, W(l.value.prefetch.queries, (i, I) => (a(), n("div", {
          key: I,
          class: "query-row"
        }, [
          t("div", ss, [
            t("label", null, [
              o[43] || (o[43] = U("Name", -1)),
              H(t("input", {
                "onUpdate:modelValue": (M) => i.name = M,
                placeholder: "Parties"
              }, null, 8, os), [
                [ee, i.name]
              ])
            ]),
            t("label", null, [
              o[44] || (o[44] = U("Chunks", -1)),
              H(t("input", {
                "onUpdate:modelValue": (M) => i.chunks = M,
                type: "number",
                min: "1",
                max: "1000"
              }, null, 8, is), [
                [
                  ee,
                  i.chunks,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ]),
          t("label", null, [
            o[45] || (o[45] = U("Query", -1)),
            H(t("textarea", {
              "onUpdate:modelValue": (M) => i.query = M,
              rows: "2",
              placeholder: "Who signed the agreement and on whose behalf"
            }, null, 8, us), [
              [ee, i.query]
            ])
          ]),
          e.readonly ? h("", !0) : (a(), n("button", {
            key: 0,
            type: "button",
            class: "kx-btn kx-btn-ghost kx-focus-halo sm",
            onClick: (M) => l.value.prefetch.queries.splice(I, 1)
          }, "Remove query", 8, ds))
        ]))), 128)),
        l.value.prefetch.queries.length ? h("", !0) : (a(), n("p", rs, "No fixed queries. Field search hints still run.")),
        e.readonly ? h("", !0) : (a(), n("button", {
          key: 1,
          type: "button",
          class: "kx-btn kx-btn-ghost kx-focus-halo",
          onClick: o[5] || (o[5] = (i) => l.value.prefetch.queries.push(b(Cl)()))
        }, "Add query"))
      ], 64)) : h("", !0),
      e.stage === "scout" ? (a(), n(A, { key: 2 }, [
        t("div", cs, [
          o[47] || (o[47] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.scout.enabled,
            "onUpdate:modelValue": o[6] || (o[6] = (i) => l.value.scout.enabled = i),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", vs, [
          o[48] || (o[48] = t("span", { id: "mode-label" }, "Mode", -1)),
          f(ye, {
            modelValue: l.value.scout.mode,
            "onUpdate:modelValue": o[7] || (o[7] = (i) => l.value.scout.mode = i),
            "labelled-by": "mode-label",
            options: [{ value: "loop", label: "Structured loop" }, { value: "agent", label: "Agent" }]
          }, null, 8, ["modelValue"]),
          t("small", null, r(l.value.scout.mode === "loop" ? "Each round the model rates the evidence, drops noise and proposes queries; the engine runs them." : "The model reads the document itself with the tools below, following references until confident."), 1)
        ]),
        l.value.scout.mode === "agent" ? (a(), Y(Cn, {
          key: 0,
          value: l.value.scout.agent_id,
          readonly: e.readonly,
          onSelect: $
        }, null, 8, ["value", "readonly"])) : h("", !0),
        l.value.scout.mode === "loop" ? (a(), Y(In, {
          key: 1,
          rounds: l.value.scout.max_rounds,
          confidence: l.value.scout.target_confidence,
          extra: l.value.scout.max_extra_queries
        }, null, 8, ["rounds", "confidence", "extra"])) : h("", !0),
        o[53] || (o[53] = t("h4", null, "Models", -1)),
        t("div", ms, [
          o[49] || (o[49] = t("span", null, "Scout", -1)),
          f(me, {
            value: l.value.scout.model,
            capability: "generate",
            "labelled-by": "model-scout",
            onSelect: o[8] || (o[8] = (i) => l.value.scout.model = i)
          }, null, 8, ["value"])
        ]),
        o[54] || (o[54] = t("h4", null, "Loop", -1)),
        f(ae, {
          modelValue: l.value.scout.max_rounds,
          "onUpdate:modelValue": o[9] || (o[9] = (i) => l.value.scout.max_rounds = i),
          label: l.value.scout.mode === "agent" ? "Rounds" : "Follow-up rounds",
          min: d("max_rounds").min,
          max: d("max_rounds").max,
          hints: ["Single pass", "Thorough"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "label", "min", "max", "disabled"]),
        l.value.scout.mode === "loop" ? (a(), Y(ae, {
          key: 2,
          modelValue: l.value.scout.target_confidence,
          "onUpdate:modelValue": o[10] || (o[10] = (i) => l.value.scout.target_confidence = i),
          label: "Stop at confidence",
          min: d("target_confidence").min,
          max: d("target_confidence").max,
          step: 0.05,
          percent: "",
          hints: ["Stop early", "Keep looking"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])) : h("", !0),
        f(ae, {
          modelValue: l.value.scout.max_extra_queries,
          "onUpdate:modelValue": o[11] || (o[11] = (i) => l.value.scout.max_extra_queries = i),
          label: l.value.scout.mode === "agent" ? "Tool calls per round" : "New queries per round",
          min: d("max_extra_queries").min,
          max: d("max_extra_queries").max,
          disabled: e.readonly
        }, null, 8, ["modelValue", "label", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.scout.max_tokens,
          "onUpdate:modelValue": o[12] || (o[12] = (i) => l.value.scout.max_tokens = i),
          label: "Scout output limit",
          min: d("max_tokens").min,
          max: d("max_tokens").max,
          log: "",
          step: 64,
          unit: "tokens",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        l.value.scout.mode === "agent" ? (a(), n("p", ps, "Tool budget: " + r(l.value.scout.max_rounds * l.value.scout.max_extra_queries) + " calls.", 1)) : h("", !0),
        l.value.scout.mode === "loop" ? (a(), n("div", bs, [
          o[50] || (o[50] = t("span", null, [
            U("Drop noisy chunks"),
            t("small", null, "Chunks no field needs leave the evidence pool; chunks cited for a field always stay.")
          ], -1)),
          f(_, {
            modelValue: l.value.scout.drop_noise,
            "onUpdate:modelValue": o[13] || (o[13] = (i) => l.value.scout.drop_noise = i),
            label: "Drop noisy chunks",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ])) : h("", !0),
        t("div", fs, [
          o[51] || (o[51] = t("span", null, [
            U("Share scout notes with extraction"),
            t("small", null, "Extraction sees what the scout learned.")
          ], -1)),
          f(_, {
            modelValue: l.value.scout.share_notes,
            "onUpdate:modelValue": o[14] || (o[14] = (i) => l.value.scout.share_notes = i),
            label: "Share scout notes with extraction",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        l.value.scout.mode === "agent" ? (a(), n(A, { key: 5 }, [
          o[52] || (o[52] = t("h4", null, "Agent tools", -1)),
          (a(!0), n(A, null, W(b(u), (i) => (a(), n("div", {
            key: i,
            class: "toggle-row"
          }, [
            t("span", null, r(b(at)(i)), 1),
            f(_, {
              "model-value": l.value.scout.tools.includes(i),
              label: b(at)(i),
              disabled: e.readonly,
              "onUpdate:modelValue": (I) => v(i, I)
            }, null, 8, ["model-value", "label", "disabled", "onUpdate:modelValue"])
          ]))), 128))
        ], 64)) : h("", !0)
      ], 64)) : h("", !0),
      e.stage === "deep" ? (a(), n(A, { key: 3 }, [
        t("div", gs, [
          o[55] || (o[55] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.deep.enabled,
            "onUpdate:modelValue": o[15] || (o[15] = (i) => l.value.deep.enabled = i),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        f(Jn, {
          fields: p.value,
          parallel: l.value.deep.parallel_fields,
          queries: l.value.deep.max_queries,
          "per-query": l.value.deep.chunks_per_query,
          cap: l.value.deep.chunk_cap
        }, null, 8, ["fields", "parallel", "queries", "per-query", "cap"]),
        t("div", hs, [
          o[56] || (o[56] = t("span", { id: "read-label" }, "Reads", -1)),
          f(ye, {
            modelValue: l.value.deep.read,
            "onUpdate:modelValue": o[16] || (o[16] = (i) => l.value.deep.read = i),
            "labelled-by": "read-label",
            options: [{ value: "chunks", label: "Retrieved chunks" }, { value: "sections", label: "Whole sections" }]
          }, null, 8, ["modelValue"]),
          o[57] || (o[57] = t("small", null, "Whole sections suit clauses that span many passages; long sections fall back to chunks.", -1))
        ]),
        o[60] || (o[60] = t("h4", null, "Models", -1)),
        t("div", ys, [
          o[58] || (o[58] = t("span", null, "Analysis", -1)),
          f(me, {
            value: l.value.deep.model,
            capability: "generate",
            "labelled-by": "model-deep",
            onSelect: o[17] || (o[17] = (i) => l.value.deep.model = i)
          }, null, 8, ["value"])
        ]),
        t("div", ks, [
          o[59] || (o[59] = t("span", null, "Query writer", -1)),
          f(me, {
            value: l.value.deep.query_model,
            capability: "generate",
            "labelled-by": "model-deep-query",
            onSelect: o[18] || (o[18] = (i) => l.value.deep.query_model = i)
          }, null, 8, ["value"])
        ]),
        o[61] || (o[61] = t("h4", null, "Reach", -1)),
        f(ae, {
          modelValue: l.value.deep.parallel_fields,
          "onUpdate:modelValue": o[19] || (o[19] = (i) => l.value.deep.parallel_fields = i),
          label: "Fields at a time",
          min: d("parallel_fields").min,
          max: d("parallel_fields").max,
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.max_queries,
          "onUpdate:modelValue": o[20] || (o[20] = (i) => l.value.deep.max_queries = i),
          label: "Queries per field",
          min: d("max_queries").min,
          max: d("max_queries").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.chunks_per_query,
          "onUpdate:modelValue": o[21] || (o[21] = (i) => l.value.deep.chunks_per_query = i),
          label: "Chunks per query",
          min: d("chunks_per_query").min,
          max: d("chunks_per_query").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.chunk_cap,
          "onUpdate:modelValue": o[22] || (o[22] = (i) => l.value.deep.chunk_cap = i),
          label: "Chunk cap per field",
          min: d("chunk_cap").min,
          max: d("chunk_cap").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.min_similarity,
          "onUpdate:modelValue": o[23] || (o[23] = (i) => l.value.deep.min_similarity = i),
          label: "Minimum similarity",
          min: d("min_similarity").min,
          max: d("min_similarity").max,
          step: 0.05,
          percent: "",
          hints: ["Loose", "Strict"],
          note: "Chunks less similar than this are skipped.",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        o[62] || (o[62] = t("h4", null, "Temperature", -1)),
        f(ae, {
          modelValue: l.value.deep.query_temperature,
          "onUpdate:modelValue": o[24] || (o[24] = (i) => l.value.deep.query_temperature = i),
          label: "Query writing",
          min: d("query_temperature").min,
          max: d("query_temperature").max,
          step: 0.1,
          hints: ["Precise", "Varied"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.analysis_temperature,
          "onUpdate:modelValue": o[25] || (o[25] = (i) => l.value.deep.analysis_temperature = i),
          label: "Analysis",
          min: d("analysis_temperature").min,
          max: d("analysis_temperature").max,
          step: 0.1,
          hints: ["Precise", "Varied"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])
      ], 64)) : h("", !0),
      e.stage === "extract" ? (a(), n(A, { key: 4 }, [
        t("div", $s, [
          o[63] || (o[63] = t("span", { id: "extract-reads-label" }, "Read values from", -1)),
          f(ye, {
            modelValue: y.value,
            "onUpdate:modelValue": o[26] || (o[26] = (i) => y.value = i),
            "labelled-by": "extract-reads-label",
            name: "Read values from",
            options: [{ value: "text", label: "Text" }, { value: "pages", label: "Page images" }],
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        y.value === "pages" ? (a(), n(A, { key: 0 }, [
          o[64] || (o[64] = t("p", { class: "muted" }, "Extraction and visual support need models with vision. Text retrieval selects pages; section boundaries that share a page are unsupported.", -1)),
          f(ae, {
            modelValue: E.value,
            "onUpdate:modelValue": o[27] || (o[27] = (i) => E.value = i),
            label: "Page images per call",
            min: d("max_pages").min,
            max: d("max_pages").max,
            disabled: e.readonly,
            note: "The context budget can admit fewer pages."
          }, null, 8, ["modelValue", "min", "max", "disabled"])
        ], 64)) : h("", !0),
        o[66] || (o[66] = t("h4", null, "Models", -1)),
        t("div", xs, [
          o[65] || (o[65] = t("span", null, "Extraction", -1)),
          f(me, {
            value: l.value.extract.model,
            capability: "generate",
            "labelled-by": "model-extract",
            onSelect: o[28] || (o[28] = (i) => l.value.extract.model = i)
          }, null, 8, ["value"])
        ]),
        o[67] || (o[67] = t("h4", null, "Field groups", -1)),
        t("ul", ws, [
          (a(!0), n(A, null, W(c.value, (i) => (a(), n("li", {
            key: i.name
          }, [
            t("span", null, r(i.name), 1),
            t("span", Vs, r(i.fields.length) + " field" + r(i.fields.length === 1 ? "" : "s"), 1)
          ]))), 128))
        ]),
        c.value.length ? h("", !0) : (a(), n("p", Ss, "No fields yet.")),
        f(ae, {
          modelValue: l.value.extract.max_fields_per_call,
          "onUpdate:modelValue": o[29] || (o[29] = (i) => l.value.extract.max_fields_per_call = i),
          label: "Fields per call",
          min: d("max_fields_per_call").min,
          max: d("max_fields_per_call").max,
          disabled: e.readonly,
          note: `${b($t)(e.config)} extraction call${b($t)(e.config) === 1 ? "" : "s"} per document. Groups larger than this are split.`
        }, null, 8, ["modelValue", "min", "max", "disabled", "note"]),
        f(ae, {
          modelValue: l.value.extract.max_output_tokens,
          "onUpdate:modelValue": o[30] || (o[30] = (i) => l.value.extract.max_output_tokens = i),
          label: "Output limit",
          min: d("max_output_tokens").min,
          max: d("max_output_tokens").max,
          log: "",
          step: 64,
          unit: "tokens",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])
      ], 64)) : h("", !0),
      e.stage === "verify" ? (a(), n(A, { key: 5 }, [
        t("div", Cs, [
          o[68] || (o[68] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.verify.enabled,
            "onUpdate:modelValue": o[31] || (o[31] = (i) => l.value.verify.enabled = i),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", Es, [
          t("span", null, [
            o[69] || (o[69] = U("Quotes exist", -1)),
            t("small", null, r(y.value === "pages" ? "Text agreement is informational; visual support determines verification." : "Each quote is matched against the document text. No model call."), 1)
          ]),
          f(_, {
            modelValue: l.value.verify.check_quotes,
            "onUpdate:modelValue": o[32] || (o[32] = (i) => l.value.verify.check_quotes = i),
            label: "Quotes exist",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", qs, [
          t("span", null, [
            o[70] || (o[70] = U("Quotes support values", -1)),
            t("small", null, r(y.value === "pages" ? "A vision model checks the quote and value against physical page images." : "A model confirms each quote supports its value."), 1)
          ]),
          f(_, {
            "model-value": l.value.verify.check_support,
            "onUpdate:modelValue": N,
            label: "Quotes support values",
            disabled: e.readonly
          }, null, 8, ["model-value", "disabled"])
        ]),
        l.value.verify.check_support ? (a(), n(A, { key: 0 }, [
          t("div", Us, [
            o[71] || (o[71] = t("span", null, [
              U("Check completeness"),
              t("small", null, "Check the requested text and lists against additional source passages. Adds input tokens; completeness can remain unknown.")
            ], -1)),
            f(_, {
              "model-value": l.value.verify.check_completeness === !0,
              "onUpdate:modelValue": o[33] || (o[33] = (i) => l.value.verify.check_completeness = i),
              label: "Check completeness",
              disabled: e.readonly
            }, null, 8, ["model-value", "disabled"])
          ]),
          o[73] || (o[73] = t("h4", null, "Models", -1)),
          t("div", Ns, [
            o[72] || (o[72] = t("span", null, "Checker", -1)),
            f(me, {
              value: l.value.verify.model,
              capability: "generate",
              "labelled-by": "model-verify",
              onSelect: o[34] || (o[34] = (i) => l.value.verify.model = i)
            }, null, 8, ["value"])
          ])
        ], 64)) : h("", !0)
      ], 64)) : h("", !0)
    ], 8, Yn));
  }
}), As = {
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
    const s = e, l = q(() => Math.min(0.9, Math.max(0, s.overlap / s.size))), d = q(() => {
      const u = 100 / (3 - 2 * l.value);
      return [0, 1, 2].map((p) => ({ x: p * u * (1 - l.value), w: u }));
    });
    return (u, p) => (a(), n("figure", As, [
      (a(), n("svg", Ms, [
        (a(!0), n(A, null, W(d.value, (g, c) => (a(), n("rect", {
          key: c,
          x: g.x,
          y: c % 2 ? 14 : 4,
          width: g.w,
          height: "14",
          rx: "2",
          class: "chunk"
        }, null, 8, Rs))), 128)),
        (a(), n(A, null, W([1, 2], (g) => t("rect", {
          key: "o" + g,
          x: d.value[g].x,
          y: 4,
          width: d.value[g - 1].x + d.value[g - 1].w - d.value[g].x,
          height: "24",
          class: "shared"
        }, null, 8, Ls)), 64))
      ])),
      t("figcaption", null, r(e.size.toLocaleString()) + " tokens per chunk · " + r(e.overlap.toLocaleString()) + " shared with the next (" + r(Math.round(l.value * 100)) + "%)", 1)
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
    const s = e, l = q(() => s.config.retrieval), d = q({ get: () => s.config.retention ?? "", set: (N) => {
      N.trim() ? s.config.retention = N.trim() : delete s.config.retention;
    } }), u = [{ value: "keyword", label: "Keyword", note: "Exact words and numbers" }, { value: "semantic", label: "Semantic", note: "Meaning, even with other wording" }, { value: "hybrid", label: "Hybrid", note: "Both, merged by rank" }], p = [{ value: "none", label: "None", note: "Chunks are embedded as they are." }, { value: "headings", label: "Headings", note: 'Each chunk is embedded with its heading path, for example "Article 2 › Purchase price". No model call.' }, { value: "generated", label: "Generated", note: "A model writes one or two sentences placing each chunk in the document before it is embedded. One call per eight chunks, kept with the processed document." }], g = et("chunk_size"), c = et("overlap"), y = et("section_budget"), E = q(() => Math.min(c.max, l.value.chunk_size - 50));
    return (N, $) => (a(), n("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      t("p", Ps, "The upload's text is split into chunks and indexed once per document and settings; processed copies expire after " + r(e.retention) + ".", 1),
      t("label", null, [
        $[12] || ($[12] = U("Retention window", -1)),
        H(t("input", {
          "onUpdate:modelValue": $[0] || ($[0] = (v) => d.value = v),
          "aria-label": "Retention window",
          placeholder: "Global setting"
        }, null, 512), [
          [ee, d.value]
        ]),
        $[13] || ($[13] = t("small", null, "Duration for new processed documents and runs, for example 24h. Leave empty to use the global Docscout setting. Existing records keep their expiry.", -1))
      ]),
      $[22] || ($[22] = t("h4", null, "Chunks", -1)),
      f(Bs, {
        size: l.value.chunk_size,
        overlap: l.value.overlap
      }, null, 8, ["size", "overlap"]),
      f(ae, {
        modelValue: l.value.chunk_size,
        "onUpdate:modelValue": $[1] || ($[1] = (v) => l.value.chunk_size = v),
        label: "Chunk size",
        min: b(g).min,
        max: b(g).max,
        step: 50,
        log: "",
        unit: "tokens",
        hints: ["Precise", "More context"],
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      f(ae, {
        modelValue: l.value.overlap,
        "onUpdate:modelValue": $[2] || ($[2] = (v) => l.value.overlap = v),
        label: "Overlap",
        min: b(c).min,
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
        f(_, {
          modelValue: l.value.split_headings,
          "onUpdate:modelValue": $[3] || ($[3] = (v) => l.value.split_headings = v),
          label: "Split by headings",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      t("div", js, [
        $[15] || ($[15] = t("span", null, [
          U("Keep tables whole"),
          t("small", null, "Table rows stay together in one chunk up to the chunk size.")
        ], -1)),
        f(_, {
          modelValue: l.value.keep_tables,
          "onUpdate:modelValue": $[4] || ($[4] = (v) => l.value.keep_tables = v),
          label: "Keep tables whole",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      f(ae, {
        modelValue: l.value.section_budget,
        "onUpdate:modelValue": $[5] || ($[5] = (v) => l.value.section_budget = v),
        label: "Section budget",
        min: b(y).min,
        max: b(y).max,
        step: 100,
        log: "",
        unit: "tokens",
        note: "Sections longer than this are read as chunks instead.",
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      $[23] || ($[23] = t("h4", null, "Context", -1)),
      t("div", Ds, [
        $[16] || ($[16] = t("span", { id: "context-label" }, "Chunk context", -1)),
        f(ye, {
          modelValue: l.value.context,
          "onUpdate:modelValue": $[6] || ($[6] = (v) => l.value.context = v),
          "labelled-by": "context-label",
          options: p
        }, null, 8, ["modelValue"]),
        t("small", null, r(p.find((v) => v.value === l.value.context)?.note), 1)
      ]),
      l.value.context === "generated" ? (a(), n("div", Is, [
        $[17] || ($[17] = t("span", null, "Context writer", -1)),
        f(me, {
          value: l.value.context_model,
          capability: "generate",
          "labelled-by": "context-model",
          onSelect: $[7] || ($[7] = (v) => l.value.context_model = v)
        }, null, 8, ["value"])
      ])) : h("", !0),
      $[24] || ($[24] = t("h4", null, "Search", -1)),
      t("div", zs, [
        $[18] || ($[18] = t("span", { id: "mode-label" }, "Search mode", -1)),
        f(ye, {
          modelValue: l.value.search_mode,
          "onUpdate:modelValue": $[8] || ($[8] = (v) => l.value.search_mode = v),
          "labelled-by": "mode-label",
          options: u
        }, null, 8, ["modelValue"]),
        t("small", null, r(u.find((v) => v.value === l.value.search_mode)?.note), 1)
      ]),
      $[25] || ($[25] = t("h4", null, "Models", -1)),
      t("div", Ws, [
        $[19] || ($[19] = t("span", null, "Embedding", -1)),
        f(me, {
          value: l.value.embedding_model,
          capability: "embed",
          "labelled-by": "embedding-model",
          onSelect: $[9] || ($[9] = (v) => l.value.embedding_model = v)
        }, null, 8, ["value"])
      ]),
      t("div", Hs, [
        $[20] || ($[20] = t("span", null, [
          U("Highlighter"),
          t("small", null, "A small model marks what each field needs before extraction.")
        ], -1)),
        f(_, {
          modelValue: l.value.highlighter,
          "onUpdate:modelValue": $[10] || ($[10] = (v) => l.value.highlighter = v),
          label: "Highlighter",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      l.value.highlighter ? (a(), n("div", Gs, [
        $[21] || ($[21] = t("span", null, "Highlighter", -1)),
        f(me, {
          value: l.value.highlighter_model,
          capability: "generate",
          "labelled-by": "highlighter-model",
          onSelect: $[11] || ($[11] = (v) => l.value.highlighter_model = v)
        }, null, 8, ["value"])
      ])) : h("", !0)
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
}, xo = { class: "node-icon" }, wo = { class: "node-main" }, Vo = { class: "node-summary" }, So = { class: "node-side" }, Co = { class: "chip model" }, Eo = { class: "branches" }, qo = { class: "branch" }, Uo = { class: "branch" }, No = { class: "node-icon" }, Fo = { class: "node-main" }, Ao = { class: "node-summary" }, Mo = ["aria-labelledby", "role", "aria-modal"], Ro = ["aria-valuenow"], Lo = { class: "side-panel-head" }, Bo = { class: "side-panel-icon" }, Oo = ["id"], Po = ["aria-label", "title"], To = { class: "node-breadcrumb mono" }, jo = {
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
}, Ko = { class: "output-list" }, Qo = { class: "mono" }, Jo = { class: "chip" }, Yo = { class: "rail-label" }, tt = 400, ze = 320, Xo = /* @__PURE__ */ G({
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
    const s = e, l = Re(e, "title"), d = Re(e, "description"), u = R({ kind: "document" });
    function p(k, m) {
      try {
        const S = localStorage.getItem(`docscout.${k}`);
        return S === null ? m : S === "1";
      } catch {
        return m;
      }
    }
    function g(k, m) {
      try {
        localStorage.setItem(`docscout.${k}`, m ? "1" : "0");
      } catch {
      }
    }
    const c = R(p("panel", !0)), y = R(p("fields", !0)), E = R(p("flow", !0));
    function N() {
      try {
        const k = Number(localStorage.getItem("docscout.panelWidth"));
        return k >= ze ? k : tt;
      } catch {
        return tt;
      }
    }
    const $ = R(N()), v = () => {
      const k = j.value?.clientWidth;
      return k ? Math.max(ze, k - 420) : Number.POSITIVE_INFINITY;
    };
    function C(k, m = !0) {
      if ($.value = Math.round(Math.min(v(), Math.max(ze, k))), m)
        try {
          localStorage.setItem("docscout.panelWidth", String($.value));
        } catch {
        }
    }
    const o = R(!1);
    function i(k) {
      const m = k.currentTarget, S = k.clientX, X = $.value;
      m.setPointerCapture(k.pointerId), o.value = !0;
      const Z = (le) => C(X + (S - le.clientX), !1), ne = () => {
        o.value = !1, C($.value), m.removeEventListener("pointermove", Z), m.removeEventListener("pointerup", ne);
      };
      m.addEventListener("pointermove", Z), m.addEventListener("pointerup", ne);
    }
    function I(k) {
      k.key === "ArrowLeft" ? (C($.value + 24), k.preventDefault()) : k.key === "ArrowRight" && (C($.value - 24), k.preventDefault());
    }
    let M = null;
    const F = R(), P = ke();
    async function Q(k) {
      if (c.value = k, !B.value) {
        g("panel", k);
        return;
      }
      if (!k && M) {
        const m = M;
        M = null, await Ee(), m.focus();
      }
    }
    function z(k) {
      const m = k === "fields" ? y : E;
      m.value = !m.value, g(k, m.value);
    }
    const j = R(), B = R(!1);
    let re;
    Ue(() => {
      re = new ResizeObserver(([k]) => {
        const m = B.value;
        B.value = k.contentRect.width < 1e3, B.value && !m && (c.value = !1), !B.value && m && (c.value = p("panel", !0));
      }), j.value && re.observe(j.value);
    }), Ct(() => re?.disconnect());
    const ue = R();
    fe(u, async () => {
      await Ee(), ue.value && (ue.value.scrollTop = 0);
    });
    async function te(k) {
      B.value && !c.value && (M = j.value?.getRootNode()?.activeElement), u.value = k, c.value = !0, B.value && (await Ee(), F.value?.focus());
    }
    const se = (k) => JSON.stringify(k) === JSON.stringify(u.value), $e = q(() => u.value.kind === "field" ? s.config.fields[u.value.index] : void 0), D = q(() => Je(s.config.fields)), V = q(() => u.value.kind === "field" ? D.value.find((k) => k.key === de(u.value.index, u.value.trail ?? [])) : void 0), w = q(() => V.value?.key ?? ""), x = q(() => {
      const k = V.value;
      return !k || k.trail.at(-1) === "item" || !k.trail.length ? void 0 : D.value.find((S) => S.key === de(k.field, k.trail.slice(0, -1))).shape.properties.filter((S) => S !== k.shape).map((S) => S.name);
    }), O = R("");
    fe(w, () => {
      O.value = "";
    });
    const T = q(() => V.value ? Zl(s.config.fields, V.value) : []), ge = q(() => {
      const k = ql(s.config.fields.map(K));
      return k ? `Group path collides with field ${k}.` : "";
    }), Pe = q(() => ge.value ? null : St(s.config.fields)), Tt = q(() => ge.value ? null : St(s.config.fields, !0)), dt = q(() => {
      const k = u.value;
      return k.kind === "stage" ? xe[k.stage] : k.kind === "field" ? V.value?.trail.length ? V.value.path : $e.value?.name || "New field" : k.kind === "document" ? "Read document" : k.kind === "output" ? "Output" : "Details";
    }), jt = q(() => {
      const k = u.value;
      return k.kind === "stage" ? ut[k.stage] : k.kind === "field" ? "tabler:forms" : k.kind === "document" ? "tabler:file-text" : k.kind === "output" ? "tabler:braces" : "tabler:info-circle";
    }), Dt = q(() => s.config.fields.filter((k, m) => !(u.value.kind === "field" && u.value.index === m)).map(K)), It = q(() => s.config.stages.deep.enabled), zt = q(() => s.config.stages.map.enabled), Wt = q(() => Be(s.config.fields.map(K))), Te = R(!1), rt = R(), ct = ke();
    function Ht(k, m) {
      for (const S of s.config.fields) (S.group === k || S.group.startsWith(k + ".")) && (S.group = m + S.group.slice(k.length));
    }
    const Gt = (k) => 320 - Math.max(0, ...s.config.fields.filter((m) => m.group === k || m.group.startsWith(k + ".")).map((m) => m.group.length - k.length));
    function Kt() {
      y.value = !0, Te.value = !0;
    }
    async function vt() {
      Te.value = !1, await Ee(), rt.value.focus();
    }
    function Qt(k) {
      s.config.fields.push({ ...nt(), group: k }), vt();
    }
    const Jt = q(() => [...new Set(s.config.fields.map((k) => k.group.trim()).filter(Boolean))]), Yt = (k) => At(s.config.fields[k], s.config.fields.filter((m, S) => S !== k).map(K)), mt = ["map", "prefetch", "scout", "deep", "extract", "verify"], Xt = q(() => mt.filter((k) => Qe(s.config, k)).map((k) => xe[k]).join(" · ")), Zt = q(() => s.config.fields.map((k) => k.name || "New field").join(", ")), _t = q(() => mt.filter((k) => Qe(s.config, k)).length), we = (k) => s.result?.trace.find((m) => m.kind === k);
    function pt(k = "") {
      s.config.fields.push({ ...nt(), group: k }), y.value = !0, te({ kind: "field", index: s.config.fields.length - 1 });
    }
    function el(k) {
      s.config.fields.splice(k, 1), u.value = { kind: "document" };
    }
    function ve(k, m = []) {
      te({ kind: "field", index: k, ...m.length ? { trail: m } : {} });
    }
    function bt(k, m) {
      const S = D.value.find((X) => X.key === de(k, m));
      S.shape.properties.push(Ft()), ve(k, [...m, S.shape.properties.length - 1]);
    }
    function tl() {
      const k = V.value;
      if (!k.trail.length) {
        el(k.field);
        return;
      }
      const m = D.value.find((S) => S.key === de(k.field, k.trail.slice(0, -1)));
      m.shape.properties.splice(k.trail.at(-1), 1), ve(m.field, m.trail);
    }
    function ll(k, m, S) {
      if (m.length) {
        const Z = D.value.find((oe) => oe.key === de(k, m.slice(0, -1))).shape.properties, ne = m.at(-1), le = ne + S;
        if (le < 0 || le >= Z.length) return;
        [Z[ne], Z[le]] = [Z[le], Z[ne]], ve(k, [...m.slice(0, -1), le]);
      } else {
        const X = s.config.fields.map((le, oe) => le.group === s.config.fields[k].group ? oe : -1).filter((le) => le >= 0), Z = X[X.indexOf(k) + S];
        if (Z === void 0) return;
        const ne = s.config.fields;
        [ne[k], ne[Z]] = [ne[Z], ne[k]], ve(Z);
      }
    }
    function al() {
      const k = V.value, m = T.value.find((X) => X.key === O.value), S = _l(s.config.fields, k, m);
      ve(S.field, S.trail);
    }
    function nl(k) {
      const m = V.value?.shape;
      s.config.fields.splice(0, s.config.fields.length, ...s.config.fields.filter((X) => X.group !== k && !X.group.startsWith(k + ".")));
      const S = D.value.find((X) => X.shape === m);
      S ? ve(S.field, S.trail) : u.value = { kind: "document" };
    }
    function sl(k, m) {
      const S = k.split(".").slice(0, -1).join(".");
      let Z = Be(s.config.fields.map(K));
      for (const ie of S.split(".").filter(Boolean)) Z = Z.children.find((dl) => dl.name === ie);
      const ne = Z.children.findIndex((ie) => ie.path === k), le = Z.children[ne + m]?.path;
      if (!le) return;
      const oe = s.config.fields.filter((ie) => ie.group === k || ie.group.startsWith(k + ".")), je = s.config.fields.filter((ie) => ie.group === le || ie.group.startsWith(le + ".")), Ne = s.config.fields, il = Math.min(Ne.indexOf(oe[0]), Ne.indexOf(je[0])), gt = Ne.filter((ie) => !oe.includes(ie) && !je.includes(ie));
      gt.splice(il, 0, ...m > 0 ? [...je, ...oe] : [...oe, ...je]);
      const ul = V.value?.shape;
      Ne.splice(0, Ne.length, ...gt);
      const _e = D.value.find((ie) => ie.shape === ul);
      _e && ve(_e.field, _e.trail);
    }
    const ol = (k) => k.type === "list" ? `list of ${k.item?.type}` : k.type, ft = q({ get: () => s.config.tags.join(", "), set: (k) => {
      s.config.tags = [...new Set(k.split(",").map((m) => m.trim()).filter(Boolean))];
    } });
    return (k, m) => (a(), n("div", {
      ref_key: "root",
      ref: j,
      class: J(["builder", { narrow: B.value, "panel-open": c.value, resizing: o.value }])
    }, [
      t("div", {
        class: "canvas",
        inert: B.value && c.value
      }, [
        t("div", Js, [
          t("section", Ys, [
            t("header", Xs, [
              t("button", {
                type: "button",
                class: "collapse",
                "aria-expanded": y.value,
                "aria-controls": "fields-body",
                onClick: m[0] || (m[0] = (S) => z("fields"))
              }, [
                f(b(L), {
                  icon: y.value ? "tabler:chevron-down" : "tabler:chevron-right"
                }, null, 8, ["icon"]),
                m[23] || (m[23] = t("h2", { id: "fields-head" }, "Fields", -1)),
                t("span", _s, r(e.config.fields.length), 1)
              ], 8, Zs),
              !y.value && e.config.fields.length ? (a(), n("span", eo, r(Zt.value), 1)) : h("", !0),
              e.readonly ? h("", !0) : (a(), n("div", to, [
                t("button", {
                  ref_key: "addGroupButton",
                  ref: rt,
                  type: "button",
                  class: "kx-btn kx-btn-ghost kx-focus-halo sm",
                  "aria-label": "Add group",
                  "aria-expanded": Te.value,
                  "aria-controls": b(ct),
                  disabled: e.config.fields.length >= 100,
                  onClick: Kt
                }, [
                  f(b(L), { icon: "tabler:folder-plus" }),
                  m[24] || (m[24] = U("Add group", -1))
                ], 8, lo),
                t("button", {
                  type: "button",
                  class: "kx-btn kx-btn-ghost kx-focus-halo sm",
                  disabled: e.config.fields.length >= 100,
                  onClick: m[1] || (m[1] = (S) => pt())
                }, [
                  f(b(L), { icon: "tabler:plus" }),
                  m[25] || (m[25] = U("Add field", -1))
                ], 8, ao)
              ]))
            ]),
            H(t("div", no, [
              e.config.fields.length ? h("", !0) : (a(), n("p", so, "Add the values to pull from each document.")),
              t("div", oo, [
                Te.value && !e.readonly ? (a(), n("div", {
                  key: 0,
                  id: b(ct),
                  class: "group-create-row"
                }, [
                  t("span", uo, [
                    f(b(L), { icon: "tabler:folder-plus" })
                  ]),
                  f(Lt, {
                    "input-label": "New group path",
                    "save-label": "Create group",
                    "cancel-label": "Cancel group creation",
                    onSave: Qt,
                    onCancel: vt
                  })
                ], 8, io)) : h("", !0),
                f(Me, { node: Wt.value }, {
                  header: be(({ path: S, label: X, count: Z, first: ne, last: le }) => [
                    f(Xa, {
                      path: S,
                      name: X,
                      count: Z,
                      first: ne,
                      last: le,
                      "max-length": Gt(S),
                      "can-add": e.config.fields.length < 100,
                      readonly: e.readonly,
                      onRename: (oe) => Ht(S, oe),
                      onAdd: (oe) => pt(S),
                      onReorder: (oe) => sl(S, oe),
                      onRemove: (oe) => nl(S)
                    }, null, 8, ["path", "name", "count", "first", "last", "max-length", "can-add", "readonly", "onRename", "onAdd", "onReorder", "onRemove"])
                  ]),
                  default: be(({ index: S }) => [
                    f(kn, {
                      shape: e.config.fields[S],
                      field: S,
                      trail: [],
                      path: b(K)(e.config.fields[S]) || "New field",
                      selected: w.value,
                      readonly: e.readonly,
                      error: Yt(S),
                      first: !e.config.fields.slice(0, S).some((X) => X.group === e.config.fields[S].group),
                      last: !e.config.fields.slice(S + 1).some((X) => X.group === e.config.fields[S].group),
                      onSelect: ve,
                      onAdd: bt,
                      onReorder: ll
                    }, null, 8, ["shape", "field", "path", "selected", "readonly", "error", "first", "last"])
                  ]),
                  _: 1
                }, 8, ["node"])
              ]),
              t("details", ro, [
                t("summary", co, [
                  f(b(L), { icon: "tabler:braces" }),
                  m[26] || (m[26] = U("Output preview", -1))
                ]),
                ge.value ? (a(), n("p", vo, r(ge.value), 1)) : (a(), n("div", mo, [
                  t("div", null, [
                    m[27] || (m[27] = t("h3", null, "Output shape", -1)),
                    t("pre", po, r(JSON.stringify(Pe.value, null, 2)), 1)
                  ]),
                  t("div", null, [
                    m[28] || (m[28] = t("h3", null, "Example value", -1)),
                    t("pre", bo, r(JSON.stringify(Tt.value, null, 2)), 1)
                  ])
                ])),
                m[29] || (m[29] = t("small", null, "Example values illustrate the shape; extracted values come from your document.", -1))
              ])
            ], 512), [
              [Ke, y.value]
            ])
          ]),
          t("section", fo, [
            t("header", go, [
              t("button", {
                type: "button",
                class: "collapse",
                "aria-expanded": E.value,
                "aria-controls": "flow-body",
                onClick: m[2] || (m[2] = (S) => z("flow"))
              }, [
                f(b(L), {
                  icon: E.value ? "tabler:chevron-down" : "tabler:chevron-right"
                }, null, 8, ["icon"]),
                m[30] || (m[30] = t("h2", { id: "flow-head" }, "Flow", -1)),
                t("span", yo, r(_t.value) + " of 6", 1)
              ], 8, ho),
              E.value ? h("", !0) : (a(), n("span", ko, r(Xt.value), 1)),
              t("button", {
                type: "button",
                class: J(["kx-btn kx-btn-ghost kx-focus-halo sm push", { on: se({ kind: "details" }) }]),
                onClick: m[3] || (m[3] = (S) => te({ kind: "details" }))
              }, [
                f(b(L), { icon: "tabler:info-circle" }),
                m[31] || (m[31] = U("Details", -1))
              ], 2)
            ]),
            H(t("div", $o, [
              t("button", {
                type: "button",
                class: J(["node kx-focus-halo fixed", { active: se({ kind: "document" }) }]),
                onClick: m[4] || (m[4] = (S) => te({ kind: "document" }))
              }, [
                t("span", xo, [
                  f(b(L), { icon: "tabler:file-text" })
                ]),
                t("span", wo, [
                  m[32] || (m[32] = t("span", { class: "node-title" }, "Read document", -1)),
                  t("span", Vo, r(b(Ul)(e.config.retrieval)), 1)
                ]),
                t("span", So, [
                  t("span", Co, r(b(Ut)(e.config.retrieval.embedding_model)), 1)
                ])
              ], 2),
              m[37] || (m[37] = t("div", { class: "connector" }, null, -1)),
              f(Ve, {
                stage: "map",
                config: e.config,
                active: se({ kind: "stage", stage: "map" }),
                trace: we("map"),
                readonly: e.readonly,
                onSelect: m[5] || (m[5] = (S) => te({ kind: "stage", stage: "map" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              m[38] || (m[38] = t("div", {
                class: "fork",
                "aria-hidden": "true"
              }, [
                t("span")
              ], -1)),
              t("div", Eo, [
                t("div", qo, [
                  m[33] || (m[33] = t("span", { class: "branch-label" }, "Evidence", -1)),
                  f(Ve, {
                    stage: "prefetch",
                    config: e.config,
                    active: se({ kind: "stage", stage: "prefetch" }),
                    trace: we("prefetch"),
                    readonly: e.readonly,
                    onSelect: m[6] || (m[6] = (S) => te({ kind: "stage", stage: "prefetch" }))
                  }, null, 8, ["config", "active", "trace", "readonly"]),
                  m[34] || (m[34] = t("div", { class: "connector" }, null, -1)),
                  f(Ve, {
                    stage: "scout",
                    config: e.config,
                    active: se({ kind: "stage", stage: "scout" }),
                    trace: we("scout"),
                    readonly: e.readonly,
                    onSelect: m[7] || (m[7] = (S) => te({ kind: "stage", stage: "scout" }))
                  }, null, 8, ["config", "active", "trace", "readonly"])
                ]),
                t("div", Uo, [
                  m[35] || (m[35] = t("span", { class: "branch-label" }, "Deep fields", -1)),
                  f(Ve, {
                    stage: "deep",
                    config: e.config,
                    active: se({ kind: "stage", stage: "deep" }),
                    trace: we("deep"),
                    readonly: e.readonly,
                    onSelect: m[8] || (m[8] = (S) => te({ kind: "stage", stage: "deep" }))
                  }, null, 8, ["config", "active", "trace", "readonly"])
                ])
              ]),
              m[39] || (m[39] = t("div", {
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
                onSelect: m[9] || (m[9] = (S) => te({ kind: "stage", stage: "extract" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              m[40] || (m[40] = t("div", { class: "connector" }, null, -1)),
              f(Ve, {
                stage: "verify",
                config: e.config,
                active: se({ kind: "stage", stage: "verify" }),
                trace: we("verify"),
                readonly: e.readonly,
                onSelect: m[10] || (m[10] = (S) => te({ kind: "stage", stage: "verify" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              m[41] || (m[41] = t("div", { class: "connector" }, null, -1)),
              t("button", {
                type: "button",
                class: J(["node kx-focus-halo fixed", { active: se({ kind: "output" }) }]),
                onClick: m[11] || (m[11] = (S) => te({ kind: "output" }))
              }, [
                t("span", No, [
                  f(b(L), { icon: "tabler:braces" })
                ]),
                t("span", Fo, [
                  m[36] || (m[36] = t("span", { class: "node-title" }, "Output", -1)),
                  t("span", Ao, r(e.config.fields.length ? `${e.config.fields.length} values with evidence` : "No fields yet"), 1)
                ])
              ], 2)
            ], 512), [
              [Ke, E.value]
            ])
          ])
        ])
      ], 8, Qs),
      B.value && c.value ? (a(), n("div", {
        key: 0,
        class: "scrim",
        onClick: m[12] || (m[12] = (S) => Q(!1))
      })) : h("", !0),
      c.value ? H((a(), n("aside", {
        key: String(B.value),
        class: "side-panel",
        "aria-labelledby": b(P),
        role: B.value ? "dialog" : void 0,
        "aria-modal": B.value ? "true" : void 0,
        style: Le(B.value ? void 0 : { width: `${$.value}px` }),
        onKeydown: m[21] || (m[21] = qe((S) => B.value && Q(!1), ["esc"]))
      }, [
        B.value ? h("", !0) : (a(), n("div", {
          key: 0,
          class: J(["resizer kx-focus-outline", { active: o.value }]),
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": "Resize panel",
          tabindex: "0",
          "aria-valuenow": $.value,
          "aria-valuemin": ze,
          onPointerdown: pe(i, ["prevent"]),
          onKeydown: I,
          onDblclick: m[13] || (m[13] = (S) => C(tt))
        }, null, 42, Ro)),
        t("header", Lo, [
          t("span", Bo, [
            f(b(L), { icon: jt.value }, null, 8, ["icon"])
          ]),
          t("h2", { id: b(P) }, r(dt.value), 9, Oo),
          t("button", {
            ref_key: "closeButton",
            ref: F,
            type: "button",
            class: "kx-iconbtn kx-focus-outline push",
            "aria-label": B.value ? "Close panel" : "Collapse panel",
            title: B.value ? "Close panel" : "Collapse panel",
            onClick: m[14] || (m[14] = (S) => Q(!1))
          }, [
            f(b(L), {
              icon: B.value ? "tabler:x" : "tabler:layout-sidebar-right-collapse"
            }, null, 8, ["icon"])
          ], 8, Po)
        ]),
        t("div", {
          ref_key: "panelBody",
          ref: ue,
          class: "side-panel-body"
        }, [
          u.value.kind === "document" ? (a(), Y(Ks, {
            key: 0,
            config: e.config,
            retention: e.retention,
            readonly: e.readonly
          }, null, 8, ["config", "retention", "readonly"])) : u.value.kind === "stage" ? (a(), Y(Fs, {
            key: 1,
            stage: u.value.stage,
            config: e.config,
            readonly: e.readonly
          }, null, 8, ["stage", "config", "readonly"])) : u.value.kind === "field" && $e.value && V.value ? (a(), n(A, { key: 2 }, [
            t("p", To, r(V.value.path), 1),
            f(Aa, {
              field: $e.value,
              shape: V.value.shape,
              depth: V.value.depth,
              "sibling-names": x.value,
              "other-names": Dt.value,
              groups: Jt.value,
              "deep-enabled": It.value,
              "map-enabled": zt.value,
              readonly: e.readonly,
              onRemove: tl,
              onAdd: m[15] || (m[15] = (S) => bt(V.value.field, V.value.trail)),
              onSelectItem: m[16] || (m[16] = (S) => ve(V.value.field, [...V.value.trail, "item"]))
            }, null, 8, ["field", "shape", "depth", "sibling-names", "other-names", "groups", "deep-enabled", "map-enabled", "readonly"]),
            !e.readonly && V.value.trail.at(-1) !== "item" ? (a(), n("fieldset", jo, [
              t("label", null, [
                m[42] || (m[42] = U("Move to parent", -1)),
                H(t("select", {
                  "onUpdate:modelValue": m[17] || (m[17] = (S) => O.value = S),
                  "aria-label": "Move to parent"
                }, [
                  V.value.trail.length ? (a(), n("option", Do, "Top-level field")) : (a(), n("option", Io, "Choose an object…")),
                  (a(!0), n(A, null, W(T.value, (S) => (a(), n("option", {
                    key: S.key,
                    value: S.key
                  }, r(S.path), 9, zo))), 128))
                ], 512), [
                  [Ge, O.value]
                ])
              ]),
              t("button", {
                type: "button",
                class: "kx-btn kx-btn-ghost kx-focus-halo",
                "aria-label": "Move selected node",
                disabled: !O.value && !V.value.trail.length || !O.value && e.config.fields.length >= 100,
                onClick: al
              }, "Move", 8, Wo)
            ])) : h("", !0)
          ], 64)) : u.value.kind === "details" ? (a(), n("fieldset", {
            key: 3,
            class: "inspector-form",
            disabled: e.readonly
          }, [
            t("label", null, [
              m[43] || (m[43] = U("Name", -1)),
              H(t("input", {
                "onUpdate:modelValue": m[18] || (m[18] = (S) => l.value = S),
                "aria-label": "Extractor name"
              }, null, 512), [
                [ee, l.value]
              ])
            ]),
            t("label", null, [
              m[44] || (m[44] = U("Description", -1)),
              H(t("textarea", {
                "onUpdate:modelValue": m[19] || (m[19] = (S) => d.value = S),
                rows: "3",
                placeholder: "What this extractor reads"
              }, null, 512), [
                [ee, d.value]
              ])
            ]),
            t("label", null, [
              m[45] || (m[45] = U("Tags", -1)),
              H(t("input", {
                "onUpdate:modelValue": m[20] || (m[20] = (S) => ft.value = S),
                placeholder: "invoices, finance"
              }, null, 512), [
                [
                  ee,
                  ft.value,
                  void 0,
                  { lazy: !0 }
                ]
              ]),
              m[46] || (m[46] = t("small", null, "Comma separated", -1))
            ])
          ], 8, Ho)) : u.value.kind === "output" ? (a(), n("div", Go, [
            m[47] || (m[47] = t("p", { class: "muted" }, "The Test tab, agents, evaluations and Workflows all run this configuration. Each value comes with its confidence, verification and quotes with section and page; every run is recorded with its step trace.", -1)),
            t("ul", Ko, [
              (a(!0), n(A, null, W(e.config.fields, (S) => (a(), n("li", {
                key: b(K)(S)
              }, [
                t("span", Qo, r(b(K)(S) || "New field"), 1),
                t("span", Jo, r(ol(S)), 1)
              ]))), 128))
            ]),
            m[48] || (m[48] = t("p", { class: "muted" }, "Used by people in Test, by agents through the Docscout tools, by evals, and in Workflows as the Extract document fields block.", -1))
          ])) : h("", !0)
        ], 512)
      ], 44, Mo)), [
        [b(Ol), { disabled: !B.value }]
      ]) : B.value ? h("", !0) : (a(), n("button", {
        key: 2,
        type: "button",
        class: "rail",
        "aria-label": "Open panel",
        title: "Open panel",
        onClick: m[22] || (m[22] = (S) => Q(!0))
      }, [
        f(b(L), { icon: "tabler:layout-sidebar-right-expand" }),
        t("span", Yo, r(dt.value), 1)
      ]))
    ], 2));
  }
}), Zo = ["selected"], _o = {
  key: 1,
  role: "alert"
}, ei = {
  key: 2,
  class: "muted picker-pending picker-pending--list"
}, Bt = /* @__PURE__ */ G({
  __name: "UploadPicker",
  props: {
    value: {}
  },
  emits: ["select"],
  setup(e, { emit: s }) {
    const l = s, d = R(!1), u = R("");
    Ue(async () => {
      try {
        await Ze("wc-multiselect", { timeoutMs: 8e3 }), d.value = !0;
      } catch (g) {
        u.value = String(g);
      }
    });
    function p(g) {
      const c = g.detail;
      l("select", c.selected[0] || "", c.labels?.[0] || "");
    }
    return (g, c) => d.value ? (a(), n("wc-multiselect", {
      key: 0,
      source: "/api/v1/uploads/list",
      "response-key": "uploads",
      "id-key": "uuid",
      "label-key": "filename",
      multi: !1,
      selected: JSON.stringify(e.value ? [e.value] : []),
      placeholder: "Choose an upload",
      onChange: p
    }, null, 40, Zo)) : u.value ? (a(), n("p", _o, r(u.value), 1)) : (a(), n("span", ei, "Loading uploads…"));
  }
}), We = (e) => e.status === "completed" || e.status === "partial" || e.status === "failed", Ce = (e) => e.metrics.length ? e.metrics.reduce((s, l) => s + l.accuracy, 0) / e.metrics.length : 0, ot = (e) => `Visual · ${e.status}`, ti = ["data-error-kind", "data-error-code"], li = { key: 0 }, Ot = /* @__PURE__ */ G({
  __name: "FieldFailure",
  props: {
    error: {}
  },
  setup(e) {
    const s = e, l = q(() => {
      const u = s.error?.details;
      return u && typeof u == "object" && "code" in u && typeof u.code == "string" ? u.code : void 0;
    }), d = q(() => l.value === "context_budget_exceeded");
    return (u, p) => (a(), n("div", {
      class: "field-failure",
      "data-error-kind": e.error?.kind,
      "data-error-code": l.value,
      role: "note",
      "aria-label": "Field failure"
    }, [
      t("p", null, [
        t("strong", null, r(d.value ? "Context budget exceeded" : e.error?.kind), 1),
        U(" · " + r(e.error?.message), 1)
      ]),
      t("small", null, r(e.error?.retryable ? "Retryable" : "Not retryable"), 1),
      e.error?.details ? (a(), n("details", li, [
        p[0] || (p[0] = t("summary", { class: "kx-focus-outline" }, "Error details", -1)),
        t("pre", null, r(JSON.stringify(e.error.details, null, 2)), 1)
      ])) : h("", !0)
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
    const s = e, l = q(() => s.value !== null && typeof s.value == "object" && !Array.isArray(s.value) ? s.value : null), d = q(() => [.../* @__PURE__ */ new Set([...Object.keys(s.schema?.properties ?? {}), ...Object.keys(l.value ?? {})])]);
    function u(g) {
      if (!g) return !1;
      if (Array.isArray(g.type) && g.type.includes("null")) return !0;
      const c = Object.entries(g.properties ?? {});
      return c.length ? c.every(([y, E]) => !g.required?.includes(y) || u(E)) : !!g.items && u(g.items);
    }
    const p = q(() => u(s.schema) ? "Missing" : "—");
    return (g, c) => {
      const y = it("NestedValue", !0);
      return a(), n("div", ai, [
        Array.isArray(e.value) ? (a(), n("ol", ni, [
          (a(!0), n(A, null, W(e.value, (E, N) => (a(), n("li", { key: N }, [
            f(y, {
              value: E,
              schema: e.schema?.items
            }, null, 8, ["value", "schema"])
          ]))), 128)),
          e.value.length ? h("", !0) : (a(), n("li", si, "Empty list"))
        ])) : l.value ? (a(), n("dl", oi, [
          (a(!0), n(A, null, W(d.value, (E) => (a(), n(A, { key: E }, [
            t("dt", null, r(E), 1),
            t("dd", null, [
              f(y, {
                value: b(Mt)(l.value, E),
                schema: e.schema?.properties?.[E]
              }, null, 8, ["value", "schema"])
            ])
          ], 64))), 128))
        ])) : (a(), n("span", ii, r(e.value === null || e.value === void 0 ? p.value : String(e.value)), 1))
      ]);
    };
  }
}), ui = { class: "value-list" }, di = ["aria-expanded", "onClick"], ri = ["title"], ci = ["title"], vi = ["title"], mi = {
  key: 1,
  class: "value-checks"
}, pi = ["title"], bi = ["title"], fi = { class: "chip-text" }, gi = {
  key: 1,
  class: "chip warn",
  "aria-label": "Context"
}, hi = ["title"], yi = { class: "chip-text" }, ki = { class: "evidence" }, $i = {
  key: 0,
  class: "muted"
}, xi = {
  key: 1,
  class: "muted"
}, Pt = /* @__PURE__ */ G({
  __name: "ResultFields",
  props: {
    fields: {},
    pageRange: {}
  },
  setup(e) {
    const s = e, l = q(() => Be(s.fields.map((v) => v.path))), d = R(), u = (v) => `${Math.round(v * 100)}%`, p = (v) => v !== null && typeof v == "object", g = (v) => Array.isArray(v) ? `${v.length} items` : p(v) ? `${Object.keys(v).length} properties` : v == null ? "—" : String(v), c = (v) => v >= 0.9 ? "high" : v >= 0.7 ? "mid" : "low", y = (v) => v.codes?.includes("missing_in_sections") ? "Not in the selected sections" + (s.pageRange ? " of the searched pages" : "") : "Not in the document", E = (v) => {
      const C = v.error?.details;
      return !!C && typeof C == "object" && "code" in C && C.code === "context_budget_exceeded";
    }, N = (v) => v.complete === !0 ? "Complete" : v.complete === !1 ? "Incomplete" : "Completeness unknown", $ = (v) => v.failed ? E(v) ? "Context budget exceeded" : "Failed" : v.missing ? y(v) : g(v.value);
    return (v, C) => (a(), n("div", ui, [
      f(Me, { node: l.value }, {
        default: be(({ index: o }) => [
          (a(!0), n(A, null, W([e.fields[o]], (i) => (a(), n("div", {
            key: i.path,
            class: J(["value-row", { open: d.value === i.path }])
          }, [
            t("button", {
              type: "button",
              class: "value-main",
              "aria-expanded": d.value === i.path,
              onClick: (I) => d.value = d.value === i.path ? void 0 : i.path
            }, [
              t("span", {
                class: "value-name",
                title: i.path
              }, r(i.name), 9, ri),
              !i.failed && !i.missing ? (a(), n("span", {
                key: 0,
                class: J(["confidence", c(i.confidence)]),
                title: `Confidence ${u(i.confidence)}`
              }, r(u(i.confidence)), 11, ci)) : h("", !0),
              t("span", {
                class: J(["value-text", { missing: i.missing }]),
                title: $(i)
              }, r($(i)), 11, vi),
              i.failed ? h("", !0) : (a(), n("span", mi, [
                t("span", {
                  class: J(["chip", i.verified ? "primary" : "warn"]),
                  title: i.reason
                }, [
                  f(b(L), {
                    icon: i.verified ? "tabler:shield-check" : "tabler:shield-question"
                  }, null, 8, ["icon"]),
                  U(r(i.verified ? "Verified" : "Check"), 1)
                ], 10, pi),
                i.verification ? (a(), n("span", {
                  key: 0,
                  class: "chip",
                  "aria-label": "Verification method",
                  title: b(ot)(i.verification)
                }, [
                  t("span", fi, r(b(ot)(i.verification)), 1)
                ], 8, bi)) : h("", !0),
                i.codes?.includes("context_budget_partial") ? (a(), n("span", gi, "Partial context")) : h("", !0),
                i.missing ? h("", !0) : (a(), n("span", {
                  key: 2,
                  class: "chip",
                  "aria-label": "Completeness",
                  title: N(i)
                }, [
                  t("span", yi, r(N(i)), 1)
                ], 8, hi))
              ])),
              f(b(L), {
                icon: d.value === i.path ? "tabler:chevron-up" : "tabler:chevron-down",
                class: "value-caret"
              }, null, 8, ["icon"])
            ], 8, di),
            d.value === i.path && !i.failed && !i.missing && p(i.value) ? (a(), Y(He, {
              key: 0,
              class: "structured-value",
              value: i.value,
              schema: i.value_schema
            }, null, 8, ["value", "schema"])) : h("", !0),
            i.failed ? (a(), Y(Ot, {
              key: 1,
              error: i.error
            }, null, 8, ["error"])) : h("", !0),
            H(t("div", ki, [
              (a(!0), n(A, null, W(i.evidence, (I, M) => (a(), n("blockquote", {
                key: M,
                class: J({ unfound: I.found === !1 })
              }, [
                t("p", null, "“" + r(I.quote) + "”", 1),
                t("cite", null, [
                  U(r(I.section), 1),
                  I.page !== void 0 && I.page !== null ? (a(), n(A, { key: 0 }, [
                    U(" · Page " + r(I.page), 1)
                  ], 64)) : h("", !0),
                  I.found === !1 ? (a(), n(A, { key: 1 }, [
                    U(" · not found word for word in the document")
                  ], 64)) : h("", !0)
                ])
              ], 2))), 128)),
              i.evidence.length ? h("", !0) : (a(), n("p", $i, "No evidence.")),
              i.reason || !i.verified && !i.failed ? (a(), n("p", xi, r(i.reason || "No reason recorded"), 1)) : h("", !0)
            ], 512), [
              [Ke, d.value === i.path && !i.failed]
            ])
          ], 2))), 128))
        ]),
        _: 1
      }, 8, ["node"])
    ]));
  }
}), wi = { class: "test" }, Vi = { class: "run-bar" }, Si = { class: "run-input" }, Ci = { class: "muted run-note" }, Ei = {
  key: 0,
  class: "empty"
}, qi = {
  key: 1,
  class: "run-failed",
  role: "alert"
}, Ui = {
  key: 2,
  class: "eval-warning",
  role: "status"
}, Ni = {
  key: 3,
  class: "test-grid"
}, Fi = { class: "block" }, Ai = { class: "block-head" }, Mi = { class: "muted push" }, Ri = { class: "block" }, Li = { class: "timeline" }, Bi = { class: "tl-icon" }, Oi = { class: "tl-main" }, Pi = { class: "tl-head" }, Ti = { class: "muted push" }, ji = { class: "tl-bar" }, Di = { class: "muted" }, Ii = {
  key: 0,
  class: "tl-msg"
}, zi = {
  key: 1,
  class: "chips"
}, Wi = /* @__PURE__ */ G({
  __name: "TestPanel",
  props: {
    result: {},
    retention: {},
    running: { type: Boolean },
    canRun: { type: Boolean }
  },
  emits: ["run"],
  setup(e, { emit: s }) {
    const l = e, d = s, u = R(""), p = (N) => `${(N / 1e3).toFixed(1)}s`, g = q(() => Math.max(1, ...l.result?.trace.map((N) => N.duration_ms) ?? [1])), c = { read: { label: "Read document", icon: "tabler:file-text" }, highlight: { label: "Highlighter", icon: "tabler:highlight" } }, y = (N) => c[N]?.label ?? xe[N] ?? N, E = (N) => c[N]?.icon ?? ut[N] ?? "tabler:point";
    return (N, $) => (a(), n("div", wi, [
      t("section", Vi, [
        t("div", Si, [
          f(Bt, {
            value: u.value,
            onSelect: $[0] || ($[0] = (v) => u.value = v)
          }, null, 8, ["value"])
        ]),
        f(b(ce), {
          label: e.running ? "Extracting…" : "Run extraction",
          loading: e.running,
          disabled: !u.value || e.running || !e.canRun,
          onClick: $[1] || ($[1] = (v) => d("run", u.value))
        }, null, 8, ["label", "loading", "disabled"]),
        t("p", Ci, r(e.canRun ? "" : "Add fields in the Builder first. ") + "Processed documents and runs expire after " + r(e.retention) + ".", 1)
      ]),
      e.result ? h("", !0) : (a(), n("p", Ei, "No extraction results yet.")),
      e.result?.status === "failed" ? (a(), n("p", qi, [
        f(b(L), { icon: "tabler:alert-triangle" }),
        U("The run stopped: " + r(e.result.error), 1)
      ])) : h("", !0),
      e.result?.status === "partial" ? (a(), n("p", Ui, [
        f(b(L), { icon: "tabler:alert-triangle" }),
        $[2] || ($[2] = U("Partial result · Some fields failed. Successful values are available below.", -1))
      ])) : h("", !0),
      e.result ? (a(), n("div", Ni, [
        t("section", Fi, [
          t("header", Ai, [
            $[3] || ($[3] = t("h2", { class: "block-title" }, "Values", -1)),
            t("span", Mi, [
              U(r(e.result.tokens.toLocaleString()) + " tokens · " + r(p(e.result.duration_ms)), 1),
              e.result.page_range ? (a(), n(A, { key: 0 }, [
                U(" · Pages " + r(e.result.page_range.first) + "–" + r(e.result.page_range.last), 1)
              ], 64)) : e.result.pages ? (a(), n(A, { key: 1 }, [
                U(" · " + r(e.result.pages) + " pages", 1)
              ], 64)) : h("", !0)
            ])
          ]),
          f(Pt, {
            fields: e.result.fields,
            "page-range": e.result.page_range
          }, null, 8, ["fields", "page-range"])
        ]),
        t("section", Ri, [
          $[4] || ($[4] = t("header", { class: "block-head" }, [
            t("h2", { class: "block-title" }, "Steps")
          ], -1)),
          t("ol", Li, [
            (a(!0), n(A, null, W(e.result.trace, (v, C) => (a(), n("li", {
              key: C,
              class: J(v.status)
            }, [
              t("span", Bi, [
                f(b(L), {
                  icon: E(v.kind)
                }, null, 8, ["icon"])
              ]),
              t("div", Oi, [
                t("div", Pi, [
                  t("strong", null, r(y(v.kind)), 1),
                  t("span", Ti, r(p(v.duration_ms)), 1)
                ]),
                t("span", ji, [
                  t("span", {
                    style: Le({ width: `${Math.max(4, v.duration_ms / g.value * 100)}%` })
                  }, null, 4)
                ]),
                t("p", Di, [
                  U(r(v.scope), 1),
                  v.pages ? (a(), n(A, { key: 0 }, [
                    U(" · Pages " + r(v.pages.first) + "–" + r(v.pages.last), 1)
                  ], 64)) : h("", !0),
                  v.model ? (a(), n(A, { key: 1 }, [
                    U(" · " + r(v.model), 1)
                  ], 64)) : h("", !0),
                  U(" · " + r((v.input_tokens + v.output_tokens).toLocaleString()) + " tokens", 1)
                ]),
                v.message ? (a(), n("p", Ii, r(v.message), 1)) : h("", !0),
                v.queries?.length ? (a(), n("div", zi, [
                  (a(!0), n(A, null, W(v.queries, (o) => (a(), n("span", {
                    key: o,
                    class: "chip"
                  }, r(o), 1))), 128))
                ])) : h("", !0)
              ])
            ], 2))), 128))
          ])
        ])
      ])) : h("", !0)
    ]));
  }
});
function Ye(e, s = /* @__PURE__ */ new Date()) {
  const l = new Date(e);
  return l.toDateString() === s.toDateString() ? l.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" }) : l.getFullYear() === s.getFullYear() ? l.toLocaleString(void 0, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : l.toLocaleDateString(void 0, { year: "numeric", month: "short", day: "numeric" });
}
const Hi = { class: "evals" }, Gi = { class: "block eval-run" }, Ki = { class: "eval-run-main" }, Qi = { class: "block-title" }, Ji = {
  key: 0,
  class: "eval-note"
}, Yi = {
  key: 0,
  class: "eval-progress",
  role: "status"
}, Xi = { class: "bar" }, Zi = { class: "muted" }, _i = { class: "stat-row" }, eu = { class: "stat" }, tu = { class: "stat-label" }, lu = { class: "stat-value" }, au = { class: "stat" }, nu = { class: "stat-value" }, su = { class: "stat-delta flat" }, ou = { class: "stat" }, iu = { class: "stat-value" }, uu = {
  key: 0,
  class: "stat-delta flat"
}, du = { class: "stat" }, ru = { class: "stat-value" }, cu = {
  key: 0,
  class: "stat-delta flat"
}, vu = { class: "block" }, mu = { class: "block-head" }, pu = {
  key: 0,
  class: "compare-pick push"
}, bu = ["value"], fu = ["value"], gu = {
  key: 0,
  class: "block-empty"
}, hu = {
  key: 1,
  class: "table-scroll"
}, yu = { key: 0 }, ku = { key: 1 }, $u = { class: "mono" }, xu = { class: "acc strong" }, wu = { class: "bar" }, Vu = { class: "muted" }, Su = {
  key: 0,
  class: "muted"
}, Cu = { key: 1 }, Eu = {
  key: 1,
  class: "muted"
}, qu = {
  key: 1,
  class: "block"
}, Uu = { class: "table-scroll" }, Nu = { class: "metric-table result-matrix" }, Fu = ["aria-expanded", "onClick"], Au = {
  key: 0,
  class: "badge",
  "data-status": "partial"
}, Mu = ["colspan"], Ru = {
  key: 0,
  class: "cell-state"
}, Lu = ["data-error-kind", "title"], Bu = ["data-label"], Ou = ["title"], Pu = { class: "result-detail-title" }, Tu = ["data-error-kind", "title"], ju = ["title"], Du = { class: "cmp" }, Iu = ["title"], zu = { class: "cmp" }, Wu = ["title"], Hu = { class: "value-checks" }, Gu = {
  key: 1,
  class: "chip",
  "aria-label": "Verification method"
}, Ku = { class: "muted case-meta" }, Qu = { class: "block" }, Ju = { class: "block-head" }, Yu = { class: "count" }, Xu = ["title"], Zu = ["onUpdate:modelValue"], _u = ["onUpdate:modelValue"], ed = ["onUpdate:modelValue", "placeholder"], td = ["onUpdate:modelValue", "type"], ld = {
  key: 0,
  class: "error",
  role: "alert"
}, ad = { class: "row" }, nd = {
  key: 1,
  class: "block-empty"
}, sd = {
  key: 2,
  class: "block-empty"
}, od = {
  key: 3,
  class: "table-scroll"
}, id = { class: "metric-table case-table" }, ud = { class: "case-values" }, dd = ["title"], rd = ["title"], cd = { class: "num" }, vd = ["aria-label", "disabled", "onClick"], md = {
  key: 2,
  class: "block"
}, pd = { class: "block-head" }, bd = { class: "count" }, fd = { class: "eval-history" }, gd = ["aria-current", "onClick"], hd = ["data-status"], yd = { class: "muted" }, kd = { class: "push" }, $d = /* @__PURE__ */ G({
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
    const l = e, d = s, u = R(!1), p = R(""), g = R({}), c = R("");
    fe(() => l.addedCaseId, () => {
      u.value = !1, p.value = "", g.value = {};
    });
    function y(V, w) {
      return V.type === "number" ? Number(w) : V.type === "boolean" ? w === "true" : V.type === "list" || V.type === "object" ? JSON.parse(w) : w;
    }
    function E() {
      c.value = "";
      const V = {};
      try {
        for (const w of l.fields) {
          const x = String(g.value[K(w)] ?? "").trim();
          x && Nt(V, K(w), y(w, x));
        }
      } catch {
        c.value = 'Lists and objects need valid JSON, for example ["a","b"] or {"city":"Hamburg"}.';
        return;
      }
      d("add-case", { upload_id: p.value, expected: V });
    }
    const N = q(() => l.evaluations.find((V) => !We(V))), $ = q(() => l.evaluations.filter(We)), v = q(() => l.evaluation), C = q(() => ({ done: (v.value?.results ?? []).filter((w) => w.status !== "queued").length, total: v.value?.case_count ?? 0 })), o = R();
    fe(() => v.value?.id, () => {
      o.value = void 0;
    });
    const i = q(() => {
      if (!v.value) return;
      if (o.value) return $.value.find((w) => w.id === o.value);
      const V = $.value.findIndex((w) => w.id === v.value.id);
      return V >= 0 ? $.value[V + 1] : $.value[0];
    }), I = q(() => (v.value?.metrics ?? []).map((V) => ({ ...V, before: i.value?.metrics.find((w) => w.field === V.field) }))), M = q(() => (v.value?.fields ?? []).map(K)), F = q(() => Be(l.fields.map(K))), P = (V, w) => V.scores.find((x) => x.field === w), Q = R(), z = (V) => `${Math.round(V * 100)}%`, j = (V) => {
      const w = Math.round(V * 100);
      return `${w > 0 ? "+" : w < 0 ? "−" : "±"}${Math.abs(w)} pts`;
    }, B = (V) => Math.round(V * 100) > 0 ? "up" : Math.round(V * 100) < 0 ? "down" : "flat", re = (V) => V >= 6e4 ? `${Math.floor(V / 6e4)}m ${Math.round(V % 6e4 / 1e3)}s` : `${(V / 1e3).toFixed(1)}s`, ue = (V) => V == null || V === "" ? "—" : typeof V == "string" ? V : Array.isArray(V) && V.every((w) => typeof w != "object") ? V.join(", ") : JSON.stringify(V), te = (V) => V !== null && typeof V == "object" && !(Array.isArray(V) && V.every((w) => typeof w != "object")), se = (V) => V ? V.failed ? "fail" : V.score >= 0.999 ? "pass" : V.score > 0 ? "partial" : "fail" : "none", $e = (V) => (V.results ?? []).filter((w) => w.status === "completed").length, D = { queued: "Queued", running: "Running", completed: "Completed", partial: "Partial", failed: "Failed" };
    return (V, w) => (a(), n("div", Hi, [
      t("section", Gi, [
        t("div", Ki, [
          t("div", null, [
            t("h2", Qi, "Evaluate revision " + r(e.revision), 1),
            w[6] || (w[6] = t("p", { class: "muted" }, "Runs every case below with the saved configuration and scores each field against the expected value.", -1)),
            e.changed ? (a(), n("p", Ji, [
              f(b(L), { icon: "tabler:info-circle" }),
              w[5] || (w[5] = U("Unsaved changes are not evaluated. Save first to measure them.", -1))
            ])) : h("", !0)
          ]),
          f(b(ce), {
            label: N.value ? "Evaluating…" : "Run all cases",
            loading: e.starting || !!N.value,
            disabled: !e.cases.length || !e.fields.length || !!N.value || e.starting,
            onClick: w[0] || (w[0] = (x) => d("evaluate"))
          }, null, 8, ["label", "loading", "disabled"])
        ]),
        v.value && !b(We)(v.value) ? (a(), n("div", Yi, [
          t("span", Xi, [
            t("span", {
              style: Le({ width: z(C.value.total ? C.value.done / C.value.total : 0) })
            }, null, 4)
          ]),
          t("span", Zi, r(D[v.value.status]) + " · " + r(C.value.done) + " of " + r(C.value.total) + " cases", 1)
        ])) : h("", !0)
      ]),
      v.value && b(We)(v.value) ? (a(), n(A, { key: 0 }, [
        v.value.error ? (a(), n("p", {
          key: 0,
          class: J(v.value.status === "failed" ? "run-failed" : "eval-warning"),
          role: "alert"
        }, [
          f(b(L), { icon: "tabler:alert-triangle" }),
          U(r(v.value.error), 1)
        ], 2)) : h("", !0),
        t("div", _i, [
          t("div", eu, [
            t("span", tu, "Accuracy · revision " + r(v.value.config_revision), 1),
            t("span", lu, r(z(b(Ce)(v.value))), 1),
            i.value ? (a(), n("span", {
              key: 0,
              class: J(["stat-delta", B(b(Ce)(v.value) - b(Ce)(i.value))])
            }, r(j(b(Ce)(v.value) - b(Ce)(i.value))) + " vs revision " + r(i.value.config_revision), 3)) : h("", !0)
          ]),
          t("div", au, [
            w[7] || (w[7] = t("span", { class: "stat-label" }, "Cases", -1)),
            t("span", nu, [
              U(r($e(v.value)), 1),
              t("small", null, " / " + r(v.value.case_count), 1)
            ]),
            t("span", su, r((v.value.results ?? []).filter((x) => x.status === "partial").length) + " partial · " + r((v.value.results ?? []).filter((x) => x.status === "failed").length) + " failed", 1)
          ]),
          t("div", ou, [
            w[8] || (w[8] = t("span", { class: "stat-label" }, "Tokens", -1)),
            t("span", iu, r(v.value.tokens.toLocaleString()), 1),
            i.value ? (a(), n("span", uu, r(i.value.tokens.toLocaleString()) + " before", 1)) : h("", !0)
          ]),
          t("div", du, [
            w[9] || (w[9] = t("span", { class: "stat-label" }, "Model time", -1)),
            t("span", ru, r(re(v.value.duration_ms)), 1),
            i.value ? (a(), n("span", cu, r(re(i.value.duration_ms)) + " before", 1)) : h("", !0)
          ])
        ]),
        t("section", vu, [
          t("header", mu, [
            w[11] || (w[11] = t("h2", { class: "block-title" }, "Field accuracy", -1)),
            $.value.length > 1 ? (a(), n("label", pu, [
              w[10] || (w[10] = t("span", { class: "muted" }, "Compare with", -1)),
              t("select", {
                value: i.value?.id,
                "aria-label": "Baseline evaluation",
                onChange: w[1] || (w[1] = (x) => o.value = x.target.value)
              }, [
                (a(!0), n(A, null, W($.value.filter((x) => x.id !== v.value.id), (x) => (a(), n("option", {
                  key: x.id,
                  value: x.id
                }, "Revision " + r(x.config_revision) + " · " + r(b(Ye)(x.created_at)), 9, fu))), 128))
              ], 40, bu)
            ])) : h("", !0)
          ]),
          I.value.length ? (a(), n("div", hu, [
            t("table", {
              class: J(["metric-table accuracy-table", { comparing: !!i.value }])
            }, [
              t("thead", null, [
                t("tr", null, [
                  w[12] || (w[12] = t("th", null, "Field", -1)),
                  w[13] || (w[13] = t("th", null, "Accuracy", -1)),
                  w[14] || (w[14] = t("th", null, "Verified", -1)),
                  i.value ? (a(), n("th", yu, "Revision " + r(i.value.config_revision), 1)) : h("", !0),
                  i.value ? (a(), n("th", ku, "Change")) : h("", !0)
                ])
              ]),
              t("tbody", null, [
                (a(!0), n(A, null, W(I.value, (x) => (a(), n("tr", {
                  key: x.field
                }, [
                  t("td", $u, r(x.field), 1),
                  t("td", null, [
                    t("span", xu, [
                      t("span", wu, [
                        t("span", {
                          style: Le({ width: z(x.accuracy) })
                        }, null, 4)
                      ]),
                      U(r(z(x.accuracy)), 1)
                    ])
                  ]),
                  t("td", Vu, r(z(x.verified)), 1),
                  i.value ? (a(), n("td", Su, r(x.before ? z(x.before.accuracy) : "—"), 1)) : h("", !0),
                  i.value ? (a(), n("td", Cu, [
                    x.before ? (a(), n("span", {
                      key: 0,
                      class: J(["trend", B(x.accuracy - x.before.accuracy)])
                    }, [
                      f(b(L), {
                        icon: B(x.accuracy - x.before.accuracy) === "up" ? "tabler:trending-up" : B(x.accuracy - x.before.accuracy) === "down" ? "tabler:trending-down" : "tabler:minus"
                      }, null, 8, ["icon"]),
                      U(r(j(x.accuracy - x.before.accuracy)), 1)
                    ], 2)) : (a(), n("span", Eu, "New field"))
                  ])) : h("", !0)
                ]))), 128))
              ])
            ], 2)
          ])) : (a(), n("p", gu, "No case completed, so there is no accuracy to show."))
        ])
      ], 64)) : h("", !0),
      v.value?.results?.length ? (a(), n("section", qu, [
        w[19] || (w[19] = t("header", { class: "block-head" }, [
          t("h2", { class: "block-title" }, "Results by case"),
          t("span", { class: "muted push matrix-hint" }, "Select a case to compare values")
        ], -1)),
        t("div", Uu, [
          t("table", Nu, [
            t("thead", null, [
              t("tr", null, [
                w[15] || (w[15] = t("th", null, "Document", -1)),
                (a(!0), n(A, null, W(M.value, (x) => (a(), n("th", {
                  key: x,
                  class: "mono"
                }, r(x), 1))), 128))
              ])
            ]),
            t("tbody", null, [
              (a(!0), n(A, null, W(v.value.results, (x) => (a(), n("tr", {
                key: x.case_id,
                class: J(["result-row", { active: Q.value === x.case_id }])
              }, [
                t("td", null, [
                  t("button", {
                    type: "button",
                    class: "case-toggle",
                    "aria-expanded": Q.value === x.case_id,
                    onClick: (O) => Q.value = Q.value === x.case_id ? void 0 : x.case_id
                  }, [
                    f(b(L), {
                      icon: Q.value === x.case_id ? "tabler:chevron-down" : "tabler:chevron-right"
                    }, null, 8, ["icon"]),
                    U(r(x.upload_name), 1)
                  ], 8, Fu),
                  x.status === "partial" ? (a(), n("span", Au, "Partial")) : h("", !0)
                ]),
                x.status === "queued" || x.status === "failed" ? (a(), n("td", {
                  key: 0,
                  colspan: M.value.length,
                  class: "muted"
                }, [
                  x.status === "queued" ? (a(), n("span", Ru, [
                    f(b(L), {
                      icon: "tabler:loader-2",
                      class: "spin"
                    }),
                    w[16] || (w[16] = U("Waiting", -1))
                  ])) : (a(), n("span", {
                    key: 1,
                    class: "cell-state fail",
                    "data-error-kind": x.error?.kind,
                    title: x.error?.kind
                  }, [
                    f(b(L), { icon: "tabler:alert-triangle" }),
                    U(r(x.error?.message), 1)
                  ], 8, Lu))
                ], 8, Mu)) : (a(!0), n(A, { key: 1 }, W(M.value, (O) => (a(), n("td", {
                  key: O,
                  "data-label": O
                }, [
                  t("span", {
                    class: J(["cell", se(P(x, O))]),
                    title: ue(P(x, O)?.value)
                  }, r(P(x, O)?.failed ? "Failed" : P(x, O) ? z(P(x, O).score) : "—"), 11, Ou)
                ], 8, Bu))), 128))
              ], 2))), 128))
            ])
          ])
        ]),
        (a(!0), n(A, null, W(v.value.results.filter((x) => x.case_id === Q.value), (x) => (a(), n("div", {
          key: x.case_id,
          class: "result-detail"
        }, [
          t("h3", Pu, r(x.upload_name), 1),
          x.error ? (a(), n("p", {
            key: 0,
            class: "muted",
            "data-error-kind": x.error.kind,
            title: x.error.kind
          }, r(x.error.message), 9, Tu)) : h("", !0),
          f(Me, {
            node: b(Be)(x.scores.map((O) => O.field))
          }, {
            default: be(({ index: O }) => [
              (a(!0), n(A, null, W([x.scores[O]], (T) => (a(), n("dl", {
                key: T.field,
                class: "compare"
              }, [
                t("dt", {
                  title: T.field
                }, r(T.field.split(".").at(-1)), 9, ju),
                t("dd", null, [
                  t("div", Du, [
                    w[17] || (w[17] = t("span", { class: "cmp-label" }, "Expected", -1)),
                    te(T.expected) ? (a(), Y(He, {
                      key: 0,
                      value: T.expected
                    }, null, 8, ["value"])) : (a(), n("span", {
                      key: 1,
                      class: "cmp-text",
                      title: ue(T.expected)
                    }, r(ue(T.expected)), 9, Iu))
                  ]),
                  t("div", zu, [
                    w[18] || (w[18] = t("span", { class: "cmp-label" }, "Extracted", -1)),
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
                    }, r(ue(T.value)), 9, Wu))
                  ]),
                  t("span", Hu, [
                    t("span", {
                      class: J(["cell", se(T)])
                    }, r(T.failed ? "Failed" : z(T.score)), 3),
                    T.failed ? h("", !0) : (a(), n("span", {
                      key: 0,
                      class: J(["chip", T.verified ? "primary" : "warn"])
                    }, [
                      f(b(L), {
                        icon: T.verified ? "tabler:shield-check" : "tabler:shield-question"
                      }, null, 8, ["icon"]),
                      U(r(T.verified ? "Verified" : "Unverified"), 1)
                    ], 2)),
                    T.verification ? (a(), n("span", Gu, r(b(ot)(T.verification)), 1)) : h("", !0)
                  ])
                ])
              ]))), 128))
            ]),
            _: 2
          }, 1032, ["node"]),
          t("p", Ku, r(x.tokens.toLocaleString()) + " tokens · " + r(re(x.duration_ms)), 1)
        ]))), 128))
      ])) : h("", !0),
      t("section", Qu, [
        t("header", Ju, [
          w[20] || (w[20] = t("h2", { class: "block-title" }, "Cases", -1)),
          t("span", Yu, r(e.cases.length), 1),
          f(b(ce), {
            label: "Add case",
            size: "small",
            severity: "secondary",
            class: "push",
            disabled: !e.fields.length,
            onClick: w[2] || (w[2] = (x) => u.value = !u.value)
          }, null, 8, ["disabled"])
        ]),
        u.value ? (a(), n("form", {
          key: 0,
          class: "case-form",
          onSubmit: pe(E, ["prevent"])
        }, [
          t("label", null, [
            w[21] || (w[21] = U("Document", -1)),
            f(Bt, {
              value: p.value,
              onSelect: w[3] || (w[3] = (x) => {
                p.value = x;
              })
            }, null, 8, ["value"])
          ]),
          w[24] || (w[24] = t("p", { class: "muted" }, "Enter what the document states. Leave a field blank when the document does not state it; the case then expects Docscout to report it missing.", -1)),
          f(Me, { node: F.value }, {
            default: be(({ index: x }) => [
              (a(!0), n(A, null, W([e.fields[x]], (O) => (a(), n("label", {
                key: b(K)(O)
              }, [
                t("span", {
                  class: "mono",
                  title: b(K)(O)
                }, r(O.name), 9, Xu),
                O.type === "boolean" ? H((a(), n("select", {
                  key: 0,
                  "onUpdate:modelValue": (T) => g.value[b(K)(O)] = T
                }, [...w[22] || (w[22] = [
                  t("option", { value: "" }, "Not stated", -1),
                  t("option", { value: "true" }, "Yes", -1),
                  t("option", { value: "false" }, "No", -1)
                ])], 8, Zu)), [
                  [Ge, g.value[b(K)(O)]]
                ]) : O.type === "enum" ? H((a(), n("select", {
                  key: 1,
                  "onUpdate:modelValue": (T) => g.value[b(K)(O)] = T
                }, [
                  w[23] || (w[23] = t("option", { value: "" }, "Not stated", -1)),
                  (a(!0), n(A, null, W(O.enum_values, (T) => (a(), n("option", { key: T }, r(T), 1))), 128))
                ], 8, _u)), [
                  [Ge, g.value[b(K)(O)]]
                ]) : O.type === "object" || O.type === "list" ? H((a(), n("textarea", {
                  key: 2,
                  "onUpdate:modelValue": (T) => g.value[b(K)(O)] = T,
                  rows: "2",
                  placeholder: O.type === "list" ? '["first", "second"]' : '{"key": "value"}'
                }, null, 8, ed)), [
                  [ee, g.value[b(K)(O)]]
                ]) : H((a(), n("input", {
                  key: 3,
                  "onUpdate:modelValue": (T) => g.value[b(K)(O)] = T,
                  type: O.type === "number" ? "number" : O.type === "date" ? "date" : "text",
                  placeholder: "Not stated"
                }, null, 8, td)), [
                  [rl, g.value[b(K)(O)]]
                ])
              ]))), 128))
            ]),
            _: 1
          }, 8, ["node"]),
          c.value ? (a(), n("p", ld, r(c.value), 1)) : h("", !0),
          t("div", ad, [
            f(b(ce), {
              label: "Save case",
              size: "small",
              type: "submit",
              disabled: !p.value,
              loading: e.saving
            }, null, 8, ["disabled", "loading"]),
            f(b(ce), {
              label: "Cancel",
              size: "small",
              severity: "secondary",
              text: "",
              onClick: w[4] || (w[4] = (x) => u.value = !1)
            })
          ])
        ], 32)) : h("", !0),
        e.fields.length ? !e.cases.length && !u.value ? (a(), n("p", sd, "No cases yet. Add a document with the values you expect, then run all cases to measure this configuration.")) : e.cases.length ? (a(), n("div", od, [
          t("table", id, [
            w[25] || (w[25] = t("thead", null, [
              t("tr", null, [
                t("th", null, "Document"),
                t("th", null, "Expected values"),
                t("th")
              ])
            ], -1)),
            t("tbody", null, [
              (a(!0), n(A, null, W(e.cases, (x) => (a(), n("tr", {
                key: x.id
              }, [
                t("td", null, [
                  f(b(L), {
                    icon: "tabler:file-text",
                    class: "muted"
                  }),
                  U(" " + r(x.upload_name), 1)
                ]),
                t("td", null, [
                  t("div", ud, [
                    f(Me, { node: F.value }, {
                      default: be(({ index: O }) => [
                        (a(!0), n(A, null, W([b(Mt)(x.expected, b(K)(e.fields[O]))], (T) => (a(), n("div", {
                          key: O,
                          class: "case-value"
                        }, [
                          t("strong", {
                            title: b(K)(e.fields[O])
                          }, r(e.fields[O].name), 9, dd),
                          te(T) ? (a(), Y(He, {
                            key: 0,
                            value: T
                          }, null, 8, ["value"])) : (a(), n("span", {
                            key: 1,
                            class: J(["case-text", { muted: T === void 0 }]),
                            title: T === void 0 ? "Not stated" : ue(T)
                          }, r(T === void 0 ? "Not stated" : ue(T)), 11, rd))
                        ]))), 128))
                      ]),
                      _: 2
                    }, 1032, ["node"])
                  ])
                ]),
                t("td", cd, [
                  t("button", {
                    type: "button",
                    class: "kx-iconbtn kx-focus-outline",
                    "aria-label": `Remove case ${x.upload_name}`,
                    disabled: e.saving,
                    onClick: (O) => d("delete-case", x.id)
                  }, [
                    f(b(L), { icon: "tabler:trash" })
                  ], 8, vd)
                ])
              ]))), 128))
            ])
          ])
        ])) : h("", !0) : (a(), n("p", nd, "Add a field in the Builder, then add documents with the values you expect."))
      ]),
      e.evaluations.length ? (a(), n("section", md, [
        t("header", pd, [
          w[26] || (w[26] = t("h2", { class: "block-title" }, "History", -1)),
          t("span", bd, r(e.evaluations.length), 1)
        ]),
        t("ul", fd, [
          (a(!0), n(A, null, W(e.evaluations, (x) => (a(), n("li", {
            key: x.id
          }, [
            t("button", {
              type: "button",
              class: J({ active: v.value?.id === x.id }),
              "aria-current": v.value?.id === x.id,
              onClick: (O) => d("open", x.id)
            }, [
              t("span", {
                class: "badge",
                "data-status": x.status
              }, r(D[x.status]), 9, hd),
              t("span", null, "Revision " + r(x.config_revision), 1),
              t("span", yd, r(b(Ye)(x.created_at)), 1),
              t("strong", kd, r(x.status === "completed" || x.status === "partial" ? z(b(Ce)(x)) : "—"), 1)
            ], 10, gd)
          ]))), 128))
        ])
      ])) : h("", !0)
    ]));
  }
}), xd = { class: "section-head" }, wd = { class: "muted" }, Vd = {
  key: 0,
  class: "empty"
}, Sd = {
  key: 1,
  class: "table-scroll"
}, Cd = { class: "metric-table runs-table" }, Ed = ["aria-label", "aria-expanded", "onClick"], qd = { class: "caller" }, Ud = {
  key: 0,
  class: "muted"
}, Nd = ["data-status"], Fd = {
  class: "num",
  "data-label": "Time"
}, Ad = {
  class: "num",
  "data-label": "Tokens"
}, Md = {
  class: "muted",
  "data-label": "Expires"
}, Rd = {
  key: 0,
  class: "result-detail"
}, Ld = { colspan: "6" }, Bd = /* @__PURE__ */ G({
  __name: "RunsPanel",
  props: {
    runs: {},
    retention: {}
  },
  setup(e) {
    const s = R(), l = { ui: { label: "Test tab", icon: "tabler:player-play" }, agent: { label: "Agent", icon: "tabler:robot" }, eval: { label: "Evaluation", icon: "tabler:chart-bar" }, workflow: { label: "Workflow", icon: "tabler:route" } };
    return (d, u) => (a(), n(A, null, [
      t("div", xd, [
        u[0] || (u[0] = t("h2", null, "Recent runs", -1)),
        t("span", wd, "Runs expire after " + r(e.retention), 1)
      ]),
      e.runs.length ? (a(), n("div", Sd, [
        t("table", Cd, [
          u[1] || (u[1] = t("thead", null, [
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
            (a(!0), n(A, null, W(e.runs, (p) => (a(), n(A, {
              key: p.id
            }, [
              t("tr", null, [
                t("td", null, [
                  t("button", {
                    type: "button",
                    class: "case-toggle",
                    "aria-label": `Show values for run ${p.id}`,
                    "aria-expanded": s.value === p.id,
                    onClick: (g) => s.value = s.value === p.id ? void 0 : p.id
                  }, [
                    f(b(L), {
                      icon: s.value === p.id ? "tabler:chevron-down" : "tabler:chevron-right"
                    }, null, 8, ["icon"]),
                    U(r(b(Ye)(p.created_at)), 1)
                  ], 8, Ed)
                ]),
                t("td", null, [
                  t("span", qd, [
                    f(b(L), {
                      icon: l[p.caller].icon
                    }, null, 8, ["icon"]),
                    U(r(l[p.caller].label), 1)
                  ]),
                  p.result.page_range ? (a(), n("span", Ud, " · Pages " + r(p.result.page_range.first) + "–" + r(p.result.page_range.last), 1)) : h("", !0)
                ]),
                t("td", null, [
                  t("span", {
                    class: "badge",
                    "data-status": p.status
                  }, r(p.status === "completed" ? "Completed" : p.status === "partial" ? "Partial" : "Failed"), 9, Nd)
                ]),
                t("td", Fd, r((p.duration_ms / 1e3).toFixed(1)) + "s", 1),
                t("td", Ad, r(Number(p.tokens).toLocaleString()), 1),
                t("td", Md, r(b(Ye)(p.expires_at)), 1)
              ]),
              s.value === p.id ? (a(), n("tr", Rd, [
                t("td", Ld, [
                  f(Pt, {
                    fields: p.result.fields,
                    "page-range": p.result.page_range
                  }, null, 8, ["fields", "page-range"])
                ])
              ])) : h("", !0)
            ], 64))), 128))
          ])
        ])
      ])) : (a(), n("p", Vd, "No runs yet. Runs from the Test tab, agents, evaluations and Workflows appear here."))
    ], 64));
  }
}), Od = {
  key: 0,
  role: "alert",
  class: "error banner"
}, Pd = /* @__PURE__ */ G({
  __name: "SharePopup",
  props: {
    id: {},
    title: {}
  },
  emits: ["close"],
  setup(e, { emit: s }) {
    const l = e, d = s, u = R(), p = R("");
    return Ue(async () => {
      try {
        await Ze("kickside-share", { timeoutMs: 8e3 });
      } catch (y) {
        p.value = `Sharing is unavailable: ${y instanceof Error ? y.message : String(y)}`;
        return;
      }
      const g = document.createElement("kickside-share"), c = encodeURIComponent(l.id);
      g.setAttribute("config", JSON.stringify({ resource_id: l.id, title: l.title, access_url: `/api/v1/component-access/grants/${c}`, share_url: `/api/v1/component-access/share/${c}` })), g.style.display = "block", g.addEventListener("close", () => d("close")), u.value?.appendChild(g);
    }), (g, c) => (a(), n("div", {
      ref_key: "host",
      ref: u
    }, [
      p.value ? (a(), n("p", Od, r(p.value), 1)) : h("", !0)
    ], 512));
  }
}), Td = { class: "docscout" }, jd = { class: "toolbar" }, Dd = { class: "toolbar-lead" }, Id = { class: "crumb-row" }, zd = { class: "crumb" }, Wd = {
  class: "tabs",
  role: "tablist",
  "aria-label": "Docscout"
}, Hd = ["id", "aria-selected", "aria-controls", "onClick"], Gd = { class: "toolbar-side" }, Kd = { class: "stats" }, Qd = ["title"], Jd = {
  key: 2,
  class: "unsaved"
}, Yd = {
  key: 0,
  class: "banner row wrap",
  role: "status"
}, Xd = {
  key: 1,
  role: "alert",
  class: "error banner"
}, Zd = {
  key: 3,
  id: "panel-Builder",
  role: "tabpanel",
  "aria-labelledby": "tab-Builder",
  class: "builder-body"
}, _d = ["id", "aria-labelledby"], er = /* @__PURE__ */ G({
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
    const l = e, d = s, u = R(), p = R(!1), g = R("Builder"), c = R(xt()), y = R(""), E = R(""), N = q(() => l.snapshot.can_edit ? ["Builder", "Test", "Evals", "Runs"] : ["Test", "Runs"]);
    fe(g, () => {
      u.value && (u.value.scrollTop = 0);
    }, { flush: "post" });
    const $ = R(), v = R(), C = q(() => l.snapshot.can_edit && $.value !== l.snapshot.expected_revision), o = q(() => C.value && v.value !== l.snapshot.expected_revision);
    function i(z) {
      return y.value === z.title && E.value === (z.description ?? "") && Fl(c.value, z.config);
    }
    function I() {
      const z = l.snapshot;
      c.value = structuredClone(lt(z.config ?? xt())), y.value = z.title, E.value = z.description ?? "", $.value = z.expected_revision, v.value = void 0;
    }
    fe(() => l.snapshot, (z, j) => {
      N.value.includes(g.value) || (g.value = N.value[0]), !(j && z.id === j.id && z.can_edit && j.can_edit && !i(j) && !i(z)) && I();
    }, { immediate: !0 });
    const M = q(() => l.snapshot.can_edit && !i(l.snapshot)), F = q(() => Nl(c.value)), P = q(() => Object.keys(xe).filter((z) => Qe(c.value, z)).length);
    function Q() {
      d("save", { title: y.value, description: E.value, config: structuredClone(lt(c.value)), expected_revision: $.value });
    }
    return (z, j) => (a(), n("main", Td, [
      t("div", jd, [
        t("div", Dd, [
          t("span", Id, [
            e.back ? (a(), n("button", {
              key: 0,
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": "All extractors",
              title: "All extractors",
              onClick: j[0] || (j[0] = (B) => d("back"))
            }, [
              f(b(L), { icon: "tabler:arrow-left" })
            ])) : h("", !0),
            t("span", zd, r(e.snapshot.title), 1)
          ]),
          t("nav", Wd, [
            (a(!0), n(A, null, W(N.value, (B) => (a(), n("button", {
              id: `tab-${B}`,
              key: B,
              role: "tab",
              "aria-selected": g.value === B,
              "aria-controls": `panel-${B}`,
              onClick: (re) => g.value = B
            }, r(B), 9, Hd))), 128))
          ])
        ]),
        t("div", Gd, [
          e.snapshot.can_share ? (a(), Y(b(ce), {
            key: 0,
            severity: "secondary",
            outlined: "",
            size: "small",
            "aria-label": "Share",
            onClick: j[1] || (j[1] = (B) => p.value = !0)
          }, {
            default: be(() => [
              f(b(L), { icon: "tabler:share" }),
              j[11] || (j[11] = t("span", { class: "btn-label" }, "Share", -1))
            ]),
            _: 1
          })) : h("", !0),
          t("span", Kd, [
            U(r(e.snapshot.field_count) + " " + r(e.snapshot.field_count === 1 ? "field" : "fields"), 1),
            e.snapshot.can_edit ? (a(), n(A, { key: 0 }, [
              U(" · " + r(P.value) + " steps · revision " + r(e.snapshot.expected_revision), 1)
            ], 64)) : (a(), n(A, { key: 1 }, [
              U(" · Read access")
            ], 64))
          ]),
          e.snapshot.can_edit ? (a(), n(A, { key: 1 }, [
            C.value && !o.value ? (a(), Y(b(ce), {
              key: 0,
              label: "Reload saved",
              severity: "secondary",
              size: "small",
              onClick: I
            })) : h("", !0),
            F.value ? (a(), n("span", {
              key: 1,
              class: "invalid",
              role: "alert",
              title: F.value
            }, [
              f(b(L), { icon: "tabler:alert-circle" }),
              U(r(F.value), 1)
            ], 8, Qd)) : M.value ? (a(), n("span", Jd, "Unsaved")) : h("", !0),
            f(b(ce), {
              label: "Save",
              size: "small",
              loading: e.saving,
              disabled: !M.value || !!F.value || !y.value.trim(),
              onClick: Q
            }, null, 8, ["loading", "disabled"])
          ], 64)) : h("", !0)
        ])
      ]),
      o.value ? (a(), n("div", Yd, [
        t("span", null, "Saved configuration changed to revision " + r(e.snapshot.expected_revision) + ". Your edits are kept.", 1),
        f(b(ce), {
          label: "Reload saved",
          severity: "secondary",
          size: "small",
          onClick: I
        }),
        f(b(ce), {
          label: "Keep editing",
          severity: "secondary",
          text: "",
          size: "small",
          onClick: j[2] || (j[2] = (B) => v.value = e.snapshot.expected_revision)
        })
      ])) : h("", !0),
      e.error ? (a(), n("p", Xd, r(e.error), 1)) : h("", !0),
      p.value ? (a(), Y(Pd, {
        key: 2,
        id: e.snapshot.id,
        title: e.snapshot.title,
        onClose: j[3] || (j[3] = (B) => p.value = !1)
      }, null, 8, ["id", "title"])) : h("", !0),
      g.value === "Builder" && e.snapshot.can_edit ? (a(), n("div", Zd, [
        f(Xo, {
          title: y.value,
          "onUpdate:title": j[4] || (j[4] = (B) => y.value = B),
          description: E.value,
          "onUpdate:description": j[5] || (j[5] = (B) => E.value = B),
          config: c.value,
          retention: e.snapshot.retention,
          result: e.result
        }, null, 8, ["title", "description", "config", "retention", "result"])
      ])) : (a(), n("div", {
        key: 4,
        ref_key: "body",
        ref: u,
        class: "page-body"
      }, [
        t("div", {
          id: `panel-${g.value}`,
          role: "tabpanel",
          "aria-labelledby": `tab-${g.value}`,
          class: "panel"
        }, [
          g.value === "Test" ? (a(), Y(Wi, {
            key: 0,
            result: e.result,
            retention: e.snapshot.retention,
            running: e.running,
            "can-run": e.snapshot.field_count > 0,
            onRun: j[6] || (j[6] = (B) => d("run", B))
          }, null, 8, ["result", "retention", "running", "can-run"])) : h("", !0),
          g.value === "Evals" && e.snapshot.can_edit ? (a(), Y($d, {
            key: 1,
            cases: e.snapshot.cases,
            "added-case-id": e.addedCaseId,
            fields: e.snapshot.config.fields,
            evaluations: e.evaluations,
            evaluation: e.evaluation,
            revision: e.snapshot.expected_revision,
            changed: M.value,
            saving: e.saving,
            starting: e.starting,
            onAddCase: j[7] || (j[7] = (B) => d("add-case", B)),
            onDeleteCase: j[8] || (j[8] = (B) => d("delete-case", B)),
            onEvaluate: j[9] || (j[9] = (B) => d("evaluate")),
            onOpen: j[10] || (j[10] = (B) => d("open-evaluation", B))
          }, null, 8, ["cases", "added-case-id", "fields", "evaluations", "evaluation", "revision", "changed", "saving", "starting"])) : h("", !0),
          g.value === "Runs" ? (a(), Y(Bd, {
            key: 2,
            runs: e.snapshot.runs,
            retention: e.snapshot.retention
          }, null, 8, ["runs", "retention"])) : h("", !0)
        ], 8, _d)
      ], 512))
    ]));
  }
}), tr = {
  key: 1,
  class: "error pad-page",
  role: "alert"
}, lr = {
  key: 2,
  class: "empty pad-page",
  role: "status"
}, ur = /* @__PURE__ */ G({
  __name: "Extractor",
  props: {
    id: {},
    back: { type: Boolean }
  },
  emits: ["back"],
  setup(e, { emit: s }) {
    const l = e, d = s, u = R(), p = R(""), g = R(!1), c = R(!1), y = R(!1), E = R(), N = R(null), $ = R([]), v = R();
    let C = [], o = 0, i = 0, I = 0, M;
    const F = (D) => D instanceof Error ? D.message : String(D), P = (D) => D === o;
    async function Q(D, V) {
      const w = ++I;
      V && (M = V);
      const x = () => P(D) && w === I;
      try {
        const O = l.id, T = await he.evaluations(O);
        if (!x()) return;
        $.value = T;
        const ge = M ?? T[0]?.id;
        if (ge) {
          const Pe = await he.evaluation(O, ge);
          if (!x() || Pe.id !== (M ?? ge)) return;
          v.value = Pe;
        }
      } catch (O) {
        x() && (p.value = F(O));
      }
    }
    async function z(D) {
      const V = ++i, w = () => P(D) && V === i;
      if (!l.id) {
        p.value = "No extractor selected.";
        return;
      }
      try {
        const x = await he.get(l.id);
        if (!w()) return;
        u.value = x, p.value = "", x.can_edit && await Q(D);
      } catch (x) {
        w() && (p.value = F(x));
      }
    }
    fe(() => l.id, (D, V) => {
      o++, M = void 0, C.forEach((x) => x()), C = [], E.value = void 0, u.value = void 0, N.value = null, $.value = [], v.value = void 0, p.value = "";
      const w = o;
      l.id && (C = [kt(`component.${l.id}`, () => z(w)), kt(`docscout.runs.${l.id}`, () => z(w))]), V !== void 0 && z(w);
    }, { immediate: !0 }), fl(() => z(o)), Ct(() => {
      o++, C.forEach((D) => D());
    });
    async function j(D) {
      const V = o;
      g.value = !0, p.value = "";
      try {
        const w = await D();
        if (P(V))
          return await z(V), w;
      } catch (w) {
        P(V) && (p.value = F(w));
      } finally {
        g.value = !1;
      }
    }
    const B = (D) => j(() => he.update(l.id, D));
    async function re(D) {
      const V = o, w = await j(() => he.addCase(l.id, D));
      w && P(V) && (E.value = w.id);
    }
    const ue = (D) => j(() => he.deleteCase(l.id, D));
    async function te(D) {
      const V = o;
      c.value = !0, p.value = "";
      try {
        const w = await he.run(l.id, D);
        P(V) && (N.value = w, await z(V));
      } catch (w) {
        if (P(V)) {
          const x = w?.response?.data?.error;
          p.value = u.value?.config?.stages.extract.reads === "pages" && x ? x : F(w);
        }
      } finally {
        c.value = !1;
      }
    }
    async function se() {
      const D = o;
      y.value = !0, p.value = "";
      try {
        const { eval_id: V } = await he.evaluate(l.id);
        P(D) && await Q(D, V);
      } catch (V) {
        P(D) && (p.value = F(V));
      } finally {
        y.value = !1;
      }
    }
    function $e(D) {
      Q(o, D);
    }
    return (D, V) => u.value ? (a(), Y(er, {
      key: 0,
      snapshot: u.value,
      "added-case-id": E.value,
      saving: g.value,
      running: c.value,
      starting: y.value,
      result: N.value,
      evaluations: $.value,
      evaluation: v.value,
      error: p.value,
      back: e.back,
      onBack: V[0] || (V[0] = (w) => d("back")),
      onRun: te,
      onSave: B,
      onAddCase: re,
      onDeleteCase: ue,
      onEvaluate: se,
      onOpenEvaluation: $e
    }, null, 8, ["snapshot", "added-case-id", "saving", "running", "starting", "result", "evaluations", "evaluation", "error", "back"])) : p.value ? (a(), n("p", tr, r(p.value), 1)) : (a(), n("p", lr, "Loading Docscout…"));
  }
});
export {
  ur as _,
  Ye as w
};
