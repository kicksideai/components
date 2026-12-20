import { defineComponent as G, useModel as Re, openBlock as a, createElementBlock as s, withModifiers as pe, createElementVNode as t, mergeModels as Xe, computed as q, withKeys as qe, unref as b, normalizeClass as J, createVNode as f, toDisplayString as r, Fragment as A, renderList as z, createCommentVNode as y, createTextVNode as U, createBlock as Y, ref as M, toRaw as lt, useId as ke, watch as fe, withDirectives as H, vModelText as ee, vModelSelect as Ge, resolveComponent as ot, renderSlot as De, withCtx as be, mergeProps as gt, vShow as Ke, onMounted as Ue, nextTick as Ee, normalizeStyle as Le, onBeforeUnmount as St, vModelDynamic as rl } from "vue";
import { B as cl, L as vl, d as Ie, v as Fe, e as ml, U as pl, I as ht, c as bl, g as Ct, b as fl } from "./wc-runtime-CBjtO5xN.js";
import { loadByTagName as Ze, on as yt } from "@wippy-fe/proxy";
import { i as Qe, f as Et, t as at, a as xe, b as it, d as gl, m as qt, e as K, M as Ae, g as Ut, h as Nt, j as nt, k as hl, l as yl, o as kl, p as $l, q as xl, r as Ft, u as wl, v as Vl, w as Sl, x as Cl, y as kt, z as El, A as et, B as ql, C as Be, D as Ul, E as At, s as ce, n as $t, F as Nl, G as Fl, c as he } from "./index-c2UiBMav.js";
import { Icon as L } from "@iconify/vue";
/*! SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 */
var Al = cl.extend({
  name: "focustrap-directive"
}), Ml = ml.extend({
  style: Al
});
function Oe(e) {
  "@babel/helpers - typeof";
  return Oe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(o) {
    return typeof o;
  } : function(o) {
    return o && typeof Symbol == "function" && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, Oe(e);
}
function xt(e, o) {
  var l = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    o && (u = u.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), l.push.apply(l, u);
  }
  return l;
}
function wt(e) {
  for (var o = 1; o < arguments.length; o++) {
    var l = arguments[o] != null ? arguments[o] : {};
    o % 2 ? xt(Object(l), !0).forEach(function(u) {
      Rl(e, u, l[u]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(l)) : xt(Object(l)).forEach(function(u) {
      Object.defineProperty(e, u, Object.getOwnPropertyDescriptor(l, u));
    });
  }
  return e;
}
function Rl(e, o, l) {
  return (o = Ll(o)) in e ? Object.defineProperty(e, o, { value: l, enumerable: !0, configurable: !0, writable: !0 }) : e[o] = l, e;
}
function Ll(e) {
  var o = Bl(e, "string");
  return Oe(o) == "symbol" ? o : o + "";
}
function Bl(e, o) {
  if (Oe(e) != "object" || !e) return e;
  var l = e[Symbol.toPrimitive];
  if (l !== void 0) {
    var u = l.call(e, o);
    if (Oe(u) != "object") return u;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (o === "string" ? String : Number)(e);
}
var Ol = Ml.extend("focustrap", {
  mounted: function(o, l) {
    var u = l.value || {}, i = u.disabled;
    i || (this.createHiddenFocusableElements(o, l), this.bind(o, l), this.autoElementFocus(o, l)), o.setAttribute("data-pd-focustrap", !0), this.$el = o;
  },
  updated: function(o, l) {
    var u = l.value || {}, i = u.disabled;
    i && this.unbind(o);
  },
  unmounted: function(o) {
    this.unbind(o);
  },
  methods: {
    getComputedSelector: function(o) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(o ?? "");
    },
    bind: function(o, l) {
      var u = this, i = l.value || {}, m = i.onFocusIn, h = i.onFocusOut;
      o.$_pfocustrap_mutationobserver = new MutationObserver(function(c) {
        c.forEach(function(k) {
          if (k.type === "childList" && !o.contains(document.activeElement)) {
            var C = function(p) {
              var g = ht(p) ? ht(p, u.getComputedSelector(o.$_pfocustrap_focusableselector)) ? p : Fe(o, u.getComputedSelector(o.$_pfocustrap_focusableselector)) : Fe(p);
              return bl(g) ? g : p.nextSibling && C(p.nextSibling);
            };
            Ie(C(k.nextSibling));
          }
        });
      }), o.$_pfocustrap_mutationobserver.disconnect(), o.$_pfocustrap_mutationobserver.observe(o, {
        childList: !0
      }), o.$_pfocustrap_focusinlistener = function(c) {
        return m && m(c);
      }, o.$_pfocustrap_focusoutlistener = function(c) {
        return h && h(c);
      }, o.addEventListener("focusin", o.$_pfocustrap_focusinlistener), o.addEventListener("focusout", o.$_pfocustrap_focusoutlistener);
    },
    unbind: function(o) {
      o.$_pfocustrap_mutationobserver && o.$_pfocustrap_mutationobserver.disconnect(), o.$_pfocustrap_focusinlistener && o.removeEventListener("focusin", o.$_pfocustrap_focusinlistener) && (o.$_pfocustrap_focusinlistener = null), o.$_pfocustrap_focusoutlistener && o.removeEventListener("focusout", o.$_pfocustrap_focusoutlistener) && (o.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(o) {
      this.autoElementFocus(this.$el, {
        value: wt(wt({}, o), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(o, l) {
      var u = l.value || {}, i = u.autoFocusSelector, m = i === void 0 ? "" : i, h = u.firstFocusableSelector, c = h === void 0 ? "" : h, k = u.autoFocus, C = k === void 0 ? !1 : k, N = Fe(o, "[autofocus]".concat(this.getComputedSelector(m)));
      C && !N && (N = Fe(o, this.getComputedSelector(c))), Ie(N);
    },
    onFirstHiddenElementFocus: function(o) {
      var l, u = o.currentTarget, i = o.relatedTarget, m = i === u.$_pfocustrap_lasthiddenfocusableelement || !((l = this.$el) !== null && l !== void 0 && l.contains(i)) ? Fe(u.parentElement, this.getComputedSelector(u.$_pfocustrap_focusableselector)) : u.$_pfocustrap_lasthiddenfocusableelement;
      Ie(m);
    },
    onLastHiddenElementFocus: function(o) {
      var l, u = o.currentTarget, i = o.relatedTarget, m = i === u.$_pfocustrap_firsthiddenfocusableelement || !((l = this.$el) !== null && l !== void 0 && l.contains(i)) ? vl(u.parentElement, this.getComputedSelector(u.$_pfocustrap_focusableselector)) : u.$_pfocustrap_firsthiddenfocusableelement;
      Ie(m);
    },
    createHiddenFocusableElements: function(o, l) {
      var u = this, i = l.value || {}, m = i.tabIndex, h = m === void 0 ? 0 : m, c = i.firstFocusableSelector, k = c === void 0 ? "" : c, C = i.lastFocusableSelector, N = C === void 0 ? "" : C, p = function(d) {
        return pl("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: h,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: d?.bind(u)
        });
      }, g = p(this.onFirstHiddenElementFocus), E = p(this.onLastHiddenElementFocus);
      g.$_pfocustrap_lasthiddenfocusableelement = E, g.$_pfocustrap_focusableselector = k, g.setAttribute("data-pc-section", "firstfocusableelement"), E.$_pfocustrap_firsthiddenfocusableelement = g, E.$_pfocustrap_focusableselector = N, E.setAttribute("data-pc-section", "lastfocusableelement"), o.prepend(g), o.append(E);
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
    const o = Re(e, "modelValue");
    return (l, u) => (a(), s("button", {
      type: "button",
      role: "switch",
      class: "switch",
      "aria-checked": o.value,
      "aria-label": e.label,
      disabled: e.disabled,
      onClick: u[0] || (u[0] = pe((i) => o.value = !o.value, ["stop"]))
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
  setup(e, { emit: o }) {
    const l = e, u = o, i = q(() => Qe(l.config, l.stage)), m = q(() => l.config.stages[l.stage].model), h = q({ get: () => i.value, set: (g) => {
      l.config.stages[l.stage].enabled = g;
    } }), c = q(() => {
      const g = l.config, E = g.stages;
      switch (l.stage) {
        case "map":
          return g.fields.filter((n) => n.search_within === "sections").map((n) => ({ text: n.name || "New field", tone: "primary" }));
        case "prefetch":
          return [...E.prefetch.queries.map((n) => ({ text: n.name || "Untitled query", tone: "" })), ...g.fields.filter((n) => n.search_hints.trim()).map((n) => ({ text: n.name, tone: "hint" }))];
        case "scout":
          return E.scout.mode === "agent" ? E.scout.tools.map((n) => ({ text: at(n).toLowerCase(), tone: "" })) : [];
        case "deep":
          return g.fields.filter((n) => n.strategy === "deep").map((n) => ({ text: n.name || "New field", tone: "primary" }));
        case "extract":
          return Et(g).map((n) => ({ text: `${n.name} · ${n.fields.length}`, tone: "" }));
        default:
          return [];
      }
    }), k = q(() => c.value.slice(0, 3)), C = q(() => c.value.slice(3)), N = q(() => C.value.map((g) => g.text).join(", ")), p = (g) => [`${(g.duration_ms / 1e3).toFixed(1)}s`, `${(g.input_tokens + g.output_tokens).toLocaleString()} tokens`, g.queries?.length ? `${g.queries.length} queries` : "", g.message ?? ""].filter(Boolean).join(" · ");
    return (g, E) => (a(), s("div", {
      class: J(["node kx-focus-halo", { active: e.active, off: !i.value, fixed: e.stage === "extract" }]),
      role: "button",
      tabindex: "0",
      "aria-label": b(xe)[e.stage],
      onClick: E[1] || (E[1] = (n) => u("select")),
      onKeydown: [
        E[2] || (E[2] = qe((n) => u("select"), ["enter"])),
        E[3] || (E[3] = qe(pe((n) => u("select"), ["prevent"]), ["space"]))
      ]
    }, [
      t("span", jl, [
        f(b(L), {
          icon: b(it)[e.stage]
        }, null, 8, ["icon"])
      ]),
      t("span", Dl, [
        t("span", Il, r(b(xe)[e.stage]), 1),
        t("span", zl, r(i.value ? b(gl)(e.stage, e.config) : "Off"), 1),
        i.value && c.value.length ? (a(), s("span", Wl, [
          (a(!0), s(A, null, z(k.value, (n) => (a(), s("span", {
            key: n.text,
            class: J(["chip", { primary: n.tone === "primary", "muted-chip": n.tone === "hint" }])
          }, r(n.text), 3))), 128)),
          C.value.length ? (a(), s("span", {
            key: 0,
            class: "chip chip-overflow",
            "aria-label": `${C.value.length} more: ${N.value}`,
            title: N.value
          }, "+" + r(C.value.length) + " more", 9, Hl)) : y("", !0)
        ])) : y("", !0),
        e.trace ? (a(), s("span", Gl, [
          f(b(L), {
            icon: e.trace.status === "failed" ? "tabler:alert-circle" : "tabler:circle-check"
          }, null, 8, ["icon"]),
          U(r(p(e.trace)), 1)
        ])) : y("", !0)
      ]),
      t("span", Kl, [
        i.value && m.value ? (a(), s("span", Ql, r(b(qt)(m.value)), 1)) : y("", !0),
        e.stage !== "extract" && !e.readonly ? (a(), Y(_, {
          key: 1,
          modelValue: h.value,
          "onUpdate:modelValue": E[0] || (E[0] = (n) => h.value = n),
          label: `Enable ${b(xe)[e.stage]}`
        }, null, 8, ["modelValue", "label"])) : y("", !0)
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
    const o = e, l = Re(e, "modelValue"), u = M([]);
    function i(m, h) {
      const c = o.options.length - 1, k = { ArrowRight: h + 1, ArrowDown: h + 1, ArrowLeft: h - 1, ArrowUp: h - 1, Home: 0, End: c }[m.key];
      if (k === void 0) return;
      m.preventDefault();
      const C = (k + o.options.length) % o.options.length;
      l.value = o.options[C].value, u.value[C]?.focus();
    }
    return (m, h) => (a(), s("div", {
      class: "segmented",
      role: "radiogroup",
      "aria-labelledby": e.labelledBy
    }, [
      (a(!0), s(A, null, z(e.options, (c, k) => (a(), s("button", {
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
        onClick: (C) => l.value = c.value,
        onKeydown: (C) => i(C, k)
      }, [
        c.icon ? (a(), Y(b(L), {
          key: 0,
          icon: c.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : y("", !0),
        t("span", null, r(c.label), 1)
      ], 40, Yl))), 128))
    ], 8, Jl));
  }
}), de = (e, o) => `${e}:${o.join("/")}`, Mt = [
  { value: "text", label: "Text", icon: "tabler:typography" },
  { value: "number", label: "Number", icon: "tabler:123" },
  { value: "boolean", label: "Yes / no", icon: "tabler:toggle-right" },
  { value: "date", label: "Date", icon: "tabler:calendar" },
  { value: "enum", label: "One of a set", icon: "tabler:list-details" },
  { value: "list", label: "List", icon: "tabler:brackets" },
  { value: "object", label: "Object", icon: "tabler:braces" }
], Xl = (e) => Mt.find((o) => o.value === e).icon;
function Je(e) {
  const o = [];
  function l(u, i, m, h) {
    o.push({ field: i, trail: m, shape: u, path: h, depth: m.length + 1, key: de(i, m) }), u.properties?.forEach((c, k) => l(c, i, [...m, k], `${h}.${c.name || "New property"}`)), u.item && l(u.item, i, [...m, "item"], `${h}[]`);
  }
  return e.forEach((u, i) => l(u, i, [], K(u) || "New field")), o;
}
function st(e) {
  return 1 + Math.max(0, ...(e.properties ?? []).map(st), e.item ? st(e.item) : 0);
}
function Zl(e, o) {
  return Je(e).filter((l) => l.shape.type === "object" && ((l.shape.properties?.length ?? 0) < 100 || l.field === o.field && de(l.field, l.trail) === de(o.field, o.trail.slice(0, -1))) && l.depth + st(o.shape) <= Ae && !(l.field === o.field && o.trail.every((u, i) => l.trail[i] === u)));
}
function _l(e, o, l) {
  const u = { ...Nt(), ...structuredClone(lt(o.shape)), name: o.shape.name };
  o.trail.length ? Je(e).find((h) => h.key === de(o.field, o.trail.slice(0, -1))).shape.properties.splice(o.trail.at(-1), 1) : e.splice(o.field, 1);
  let i;
  if (l) {
    const { name: m, type: h, description: c, enum_values: k, expected_format: C, required: N, properties: p, item: g, nullable: E, max_length: n } = u;
    i = { name: m, type: h, description: c, enum_values: k, expected_format: C, required: N, ...p ? { properties: p } : {}, ...g ? { item: g } : {}, ...E !== void 0 ? { nullable: E } : {}, ...n !== void 0 ? { max_length: n } : {} }, l.shape.properties.push(i), i = l.shape.properties.at(-1);
  } else {
    const { nullable: m, max_length: h, ...c } = u;
    i = { ...nt(), ...c, group: "" }, e.push(i), i = e.at(-1);
  }
  return Je(e).find((m) => m.shape === i);
}
function Vt(e, o = !1) {
  function l(i) {
    return i.type === "object" ? Object.fromEntries((i.properties ?? []).map((m) => [m.name || "unnamed", l(m)])) : i.type === "list" ? i.item ? [l(i.item)] : [] : o ? i.enum_values?.length ? i.enum_values[0] : { text: "Example value", number: 42, boolean: !0, date: "2026-01-15", enum: null }[i.type] : i.type === "enum" ? i.enum_values?.join(" | ") || "enum" : i.type;
  }
  const u = {};
  return e.forEach((i) => Ut(u, K(i) || "unnamed", l(i))), u;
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
  setup(e, { emit: o }) {
    const l = e, u = o, i = q(() => l.shape), m = q(() => l.named ? l.depth === 1 ? "Field type" : "Property type" : "Item type"), h = q(() => Mt.filter((R) => l.depth < Ae || !["object", "list"].includes(R.value))), c = q({ get: () => l.shape.type, set: (R) => {
      l.shape.type = R, delete l.shape.properties, delete l.shape.item, l.shape.enum_values = [], ["text", "date", "enum"].includes(R) || delete i.value.max_length, R === "object" && (l.shape.properties = []), R === "list" && (l.shape.item = hl());
    } }), k = q(() => l.named && l.depth > 1), C = q({ get: () => i.value.nullable === !0, set: (R) => {
      R ? i.value.nullable = !0 : delete i.value.nullable;
    } }), N = q({ get: () => i.value.max_length ?? "", set: (R) => {
      R === "" ? delete i.value.max_length : i.value.max_length = Number(R);
    } }), p = ke(), g = ke(), E = M(""), n = M("");
    fe(() => l.shape, () => {
      E.value = "", n.value = "";
    });
    const d = q(() => l.validationError || (l.named ? yl(i.value.name, l.siblingNames) : "") || kl(l.shape, l.depth));
    function W() {
      const R = E.value.trim(), F = l.shape.enum_values ?? [];
      if (!R || R.length > 200) {
        n.value = "Enter 1 to 200 characters.";
        return;
      }
      if (F.includes(R)) {
        n.value = "This value already exists.";
        return;
      }
      if (F.length >= 100) {
        n.value = "Use at most 100 allowed values.";
        return;
      }
      l.shape.enum_values = [...F, R], E.value = "", n.value = "";
    }
    return (R, F) => (a(), s("div", ea, [
      e.named ? (a(), s("label", ta, [
        F[10] || (F[10] = U("Name", -1)),
        H(t("input", {
          "onUpdate:modelValue": F[0] || (F[0] = (P) => i.value.name = P),
          "aria-label": e.depth === 1 ? "Field name" : "Property name",
          "aria-invalid": !!d.value,
          "aria-describedby": d.value ? b(g) : void 0,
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
      ])) : y("", !0),
      t("div", aa, [
        t("span", { id: b(p) }, r(e.named ? "Data type" : "Item type"), 9, na),
        f(ye, {
          modelValue: c.value,
          "onUpdate:modelValue": F[1] || (F[1] = (P) => c.value = P),
          class: "type-picker",
          options: h.value,
          "labelled-by": b(p),
          name: m.value,
          disabled: e.readonly
        }, null, 8, ["modelValue", "options", "labelled-by", "name", "disabled"]),
        e.depth === b(Ae) ? (a(), s("small", sa, "Level four · choose a value type.")) : y("", !0)
      ]),
      d.value ? (a(), s("p", {
        key: 1,
        id: b(g),
        class: "field-error",
        role: "alert"
      }, r(d.value), 9, oa)) : y("", !0),
      b($l)(e.shape, e.named) ? (a(), s("div", ia, [
        t("span", null, r(e.shape.type === "enum" ? "Allowed values" : "Allowed items (optional)"), 1),
        t("div", ua, [
          (a(!0), s(A, null, z(e.shape.enum_values, (P, Q) => (a(), s("span", {
            key: P,
            class: "chip primary"
          }, [
            U(r(P), 1),
            e.readonly ? y("", !0) : (a(), s("button", {
              key: 0,
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Remove allowed value ${P}`,
              onClick: (I) => e.shape.enum_values.splice(Q, 1)
            }, [
              f(b(L), { icon: "tabler:x" })
            ], 8, da))
          ]))), 128))
        ]),
        e.readonly ? y("", !0) : (a(), s("div", ra, [
          H(t("input", {
            "onUpdate:modelValue": F[2] || (F[2] = (P) => E.value = P),
            "aria-label": "New allowed value",
            placeholder: "Add a value…",
            maxlength: "200",
            onKeydown: qe(pe(W, ["prevent"]), ["enter"])
          }, null, 40, ca), [
            [ee, E.value]
          ]),
          t("button", {
            type: "button",
            class: "kx-btn kx-btn-ghost kx-focus-halo",
            onClick: W
          }, "Add")
        ])),
        n.value ? (a(), s("p", va, r(n.value), 1)) : y("", !0)
      ])) : y("", !0),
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
      ["boolean", "enum"].includes(e.shape.type) ? y("", !0) : (a(), s("label", ma, [
        F[12] || (F[12] = U("Expected format", -1)),
        H(t("input", {
          "onUpdate:modelValue": F[4] || (F[4] = (P) => e.shape.expected_format = P),
          maxlength: "400",
          placeholder: b(xl)(e.shape)
        }, null, 8, pa), [
          [ee, e.shape.expected_format]
        ])
      ])),
      e.named ? (a(), s("div", ba, [
        F[13] || (F[13] = t("span", null, "Required", -1)),
        f(_, {
          modelValue: i.value.required,
          "onUpdate:modelValue": F[5] || (F[5] = (P) => i.value.required = P),
          label: "Required",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ])) : y("", !0),
      k.value ? (a(), s(A, { key: 5 }, [
        t("div", fa, [
          F[14] || (F[14] = t("span", null, [
            U("May be absent"),
            t("small", null, "A missing member has no value.")
          ], -1)),
          f(_, {
            modelValue: C.value,
            "onUpdate:modelValue": F[6] || (F[6] = (P) => C.value = P),
            label: "May be absent",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        ["text", "date", "enum"].includes(e.shape.type) ? (a(), s("label", ga, [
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
        ])) : y("", !0)
      ], 64)) : y("", !0),
      e.shape.type === "object" ? (a(), s(A, { key: 6 }, [
        t("p", ha, r(e.shape.properties?.length ?? 0) + " properties · Select a property in the tree to edit it.", 1),
        !e.readonly && e.depth < b(Ae) ? (a(), s("button", {
          key: 0,
          type: "button",
          class: "kx-btn kx-btn-ghost kx-focus-halo",
          "aria-label": `Add property to ${e.label}`,
          disabled: (e.shape.properties?.length ?? 0) >= 100,
          onClick: F[8] || (F[8] = (P) => u("add"))
        }, [
          f(b(L), { icon: "tabler:plus" }),
          F[17] || (F[17] = U("Add property", -1))
        ], 8, ya)) : y("", !0)
      ], 64)) : y("", !0),
      e.shape.type === "list" && e.shape.item ? (a(), s("button", {
        key: 7,
        type: "button",
        class: "kx-btn kx-btn-ghost kx-focus-halo",
        onClick: F[9] || (F[9] = (P) => u("selectItem"))
      }, [
        f(b(L), { icon: "tabler:brackets" }),
        U("Edit item shape · " + r(e.shape.item.type), 1)
      ])) : y("", !0)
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
  setup(e, { emit: o }) {
    const l = e, u = o, i = q(() => !l.depth || l.depth === 1), m = q(() => Ft(l.field, l.otherNames));
    return (h, c) => (a(), s("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      f(ka, {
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
      i.value ? (a(), s(A, { key: 0 }, [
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
        e.field.strategy === "deep" && !e.deepEnabled ? (a(), s("p", Ca, [
          f(b(L), { icon: "tabler:info-circle" }),
          c[18] || (c[18] = U("Deep analysis is off in the flow, so this field runs as standard.", -1))
        ])) : y("", !0),
        t("div", Ea, [
          c[19] || (c[19] = t("span", { id: "within-label" }, "Search within", -1)),
          f(ye, {
            modelValue: e.field.search_within,
            "onUpdate:modelValue": c[7] || (c[7] = (k) => e.field.search_within = k),
            "labelled-by": "within-label",
            options: [{ value: "document", label: "Whole document" }, { value: "sections", label: "Map's sections" }]
          }, null, 8, ["modelValue"]),
          t("small", null, r(e.field.search_within === "sections" ? "Map picks the sections that should hold this value; search and reading stay inside them." : "Search covers the whole document."), 1)
        ]),
        e.field.search_within === "sections" && !e.mapEnabled ? (a(), s("p", qa, [
          f(b(L), { icon: "tabler:alert-circle" }),
          c[20] || (c[20] = U("Turn on Map the document to read sections.", -1))
        ])) : y("", !0),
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
            (a(!0), s(A, null, z(e.groups, (k) => (a(), s("option", {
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
        t("div", Fa, [
          c[24] || (c[24] = t("span", null, [
            U("Evidence required"),
            t("small", null, "The value must cite a quote from the document.")
          ], -1)),
          f(_, {
            modelValue: e.field.evidence_required,
            "onUpdate:modelValue": c[10] || (c[10] = (k) => e.field.evidence_required = k),
            label: "Evidence required",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ])
      ], 64)) : y("", !0),
      !e.readonly && (i.value || e.siblingNames) ? (a(), s("button", {
        key: 1,
        type: "button",
        class: "kx-btn kx-btn-danger kx-focus-halo",
        onClick: c[11] || (c[11] = (k) => u("remove"))
      }, r(i.value ? "Remove field" : "Remove property"), 1)) : y("", !0)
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
    const o = M(/* @__PURE__ */ new Set()), l = ke();
    function u(m) {
      o.value.has(m) ? o.value.delete(m) : o.value.add(m);
    }
    const i = (m) => m.indices.length + m.children.reduce((h, c) => h + i(c), 0);
    return (m, h) => {
      const c = ot("FieldGroups", !0);
      return a(), s("div", Ma, [
        e.node.indices.length ? (a(), s("ul", Ra, [
          (a(!0), s(A, null, z(e.node.indices, (k) => (a(), s("li", { key: k }, [
            De(m.$slots, "default", { index: k })
          ]))), 128))
        ])) : y("", !0),
        (a(!0), s(A, null, z(e.node.children, (k, C) => (a(), s("section", {
          key: k.path,
          class: "field-group",
          "aria-label": `Group ${k.path}`
        }, [
          t("header", Ba, [
            t("button", {
              type: "button",
              class: "tree-toggle kx-iconbtn kx-focus-outline",
              "aria-label": `${o.value.has(k.path) ? "Expand" : "Collapse"} group ${k.path}`,
              "aria-expanded": !o.value.has(k.path),
              "aria-controls": `${b(l)}-${k.path}`,
              onClick: (N) => u(k.path)
            }, [
              f(b(L), {
                icon: o.value.has(k.path) ? "tabler:chevron-right" : "tabler:chevron-down"
              }, null, 8, ["icon"])
            ], 8, Oa),
            De(m.$slots, "header", {
              path: k.path,
              label: k.name,
              count: i(k),
              first: C === 0,
              last: C === e.node.children.length - 1
            }, () => [
              t("span", Pa, r(k.name), 1)
            ])
          ]),
          H(t("div", {
            id: `${b(l)}-${k.path}`,
            class: "group-content"
          }, [
            f(c, { node: k }, {
              default: be((N) => [
                De(m.$slots, "default", gt({ ref_for: !0 }, N))
              ]),
              header: be((N) => [
                De(m.$slots, "header", gt({ ref_for: !0 }, N), () => [
                  t("span", ja, r(N.label), 1)
                ])
              ]),
              _: 3
            }, 8, ["node"])
          ], 8, Ta), [
            [Ke, !o.value.has(k.path)]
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
  setup(e, { emit: o }) {
    const l = e, u = o, i = M(l.initialValue), m = M(""), h = M(), c = ke();
    Ue(() => {
      h.value.focus(), h.value.select();
    });
    function k() {
      const C = i.value.trim();
      if (!C || !wl.test(C)) {
        m.value = "Use a dotted path of snake_case group names.";
        return;
      }
      if (C.length > l.maxLength) {
        m.value = "The group and its nested paths must fit within 320 characters.";
        return;
      }
      u("save", C);
    }
    return (C, N) => (a(), s("form", {
      class: "group-path-editor",
      onSubmit: pe(k, ["prevent"])
    }, [
      H(t("input", {
        ref_key: "input",
        ref: h,
        "onUpdate:modelValue": N[0] || (N[0] = (p) => i.value = p),
        "aria-label": e.inputLabel,
        maxlength: e.maxLength,
        "aria-invalid": !!m.value,
        "aria-describedby": m.value ? b(c) : void 0,
        "aria-required": "true",
        autocomplete: "off",
        spellcheck: "false",
        placeholder: "parties.borrower",
        onKeydown: [
          qe(pe(k, ["prevent"]), ["enter"]),
          N[1] || (N[1] = qe(pe((p) => u("cancel"), ["stop", "prevent"]), ["esc"]))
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
        f(b(L), { icon: "tabler:check" })
      ], 8, Ia),
      t("button", {
        type: "button",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": e.cancelLabel,
        title: e.cancelLabel,
        onClick: N[2] || (N[2] = (p) => u("cancel"))
      }, [
        f(b(L), { icon: "tabler:x" })
      ], 8, za),
      m.value ? (a(), s("p", {
        key: 0,
        id: b(c),
        class: "field-error",
        role: "alert"
      }, r(m.value), 9, Wa)) : y("", !0)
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
  setup(e, { emit: o }) {
    const l = e, u = o, i = M(!1), m = M(!1), h = M(), c = M(), k = M(), C = ke(), N = q(() => [
      { label: "Move up", disabled: l.first, command: () => u("reorder", -1) },
      { label: "Move down", disabled: l.last, command: () => u("reorder", 1) },
      { separator: !0 },
      { label: "Delete group and its fields", command: () => u("remove") }
    ]);
    function p() {
      i.value = !0;
    }
    async function g() {
      i.value = !1, await Ee(), c.value.focus();
    }
    async function E(n) {
      const d = h.value.closest(".field-tree");
      i.value = !1, u("rename", n), await Ee(), d.querySelector(`[data-group-rename="${n}"]`).focus();
    }
    return (n, d) => (a(), s("div", {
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
        onSave: E,
        onCancel: g
      }, null, 8, ["initial-value", "input-label", "max-length"])) : (a(), s(A, { key: 1 }, [
        e.readonly ? (a(), s("span", {
          key: 0,
          class: "group-title",
          title: e.path
        }, r(e.name), 9, Ha)) : (a(), s("button", {
          key: 1,
          ref_key: "renameButton",
          ref: c,
          type: "button",
          class: "group-title group-name-button kx-btn kx-btn-ghost kx-focus-halo",
          "aria-label": `Rename group ${e.path}`,
          "data-group-rename": e.path,
          title: e.path,
          onClick: p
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
        e.readonly ? y("", !0) : (a(), s("div", Qa, [
          t("button", {
            type: "button",
            class: "kx-iconbtn kx-focus-outline",
            "aria-label": `Add field to ${e.path}`,
            disabled: !e.canAdd,
            title: "Add field",
            onClick: d[0] || (d[0] = (W) => u("add"))
          }, [
            f(b(L), { icon: "tabler:plus" })
          ], 8, Ja),
          t("button", {
            type: "button",
            class: "kx-iconbtn kx-focus-outline",
            "aria-label": `Actions for group ${e.path}`,
            "aria-haspopup": "menu",
            "aria-expanded": m.value,
            "aria-controls": b(C),
            onClick: d[1] || (d[1] = (W) => k.value.toggle(W))
          }, [
            f(b(L), { icon: "tabler:dots" })
          ], 8, Ya),
          f(b(Ct), {
            id: b(C),
            ref_key: "menu",
            ref: k,
            model: N.value,
            popup: "",
            "append-to": "self",
            onShow: d[2] || (d[2] = (W) => m.value = !0),
            onHide: d[3] || (d[3] = (W) => m.value = !1)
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
  setup(e, { emit: o }) {
    const l = e, u = o, i = ke(), m = M(), h = M(!1), c = q(() => [
      { label: "Move up", disabled: l.first, command: () => u("reorder", l.field, l.trail, -1) },
      { label: "Move down", disabled: l.last, command: () => u("reorder", l.field, l.trail, 1) }
    ]), k = M(!0);
    fe(() => l.selected, (n) => {
      const d = de(l.field, l.trail);
      n !== d && n.startsWith(d + (l.trail.length ? "/" : "")) && (k.value = !0);
    });
    const C = q(() => l.trail.at(-1) !== "item"), N = q(() => C.value ? l.shape.name || "New field" : "Each item"), p = q(() => l.trail.length ? void 0 : l.shape), g = q(() => l.shape.type === "object" || l.shape.type === "list");
    function E(n) {
      n.key === "ArrowRight" && g.value && (k.value = !0, n.preventDefault(), n.stopPropagation()), n.key === "ArrowLeft" && g.value && (k.value = !1, n.preventDefault(), n.stopPropagation());
    }
    return (n, d) => {
      const W = ot("ShapeTree", !0);
      return a(), s("div", {
        class: "shape-tree-node",
        onKeydown: E
      }, [
        t("div", {
          class: J(["row-item", { active: e.selected === b(de)(e.field, e.trail) }])
        }, [
          g.value ? (a(), s("button", {
            key: 0,
            class: "tree-toggle kx-iconbtn kx-focus-outline",
            type: "button",
            "aria-label": `${k.value ? "Collapse" : "Expand"} ${e.path}`,
            "aria-expanded": k.value,
            onClick: d[0] || (d[0] = (R) => k.value = !k.value)
          }, [
            f(b(L), {
              icon: k.value ? "tabler:chevron-down" : "tabler:chevron-right"
            }, null, 8, ["icon"])
          ], 8, Za)) : (a(), s("span", _a)),
          t("button", {
            type: "button",
            class: "row-main kx-focus-halo",
            "aria-label": `Edit ${e.path}`,
            "aria-current": e.selected === b(de)(e.field, e.trail) ? "true" : void 0,
            onClick: d[1] || (d[1] = (R) => u("select", e.field, e.trail))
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
                }, null, 8, ["aria-label", "title"])) : y("", !0)
              ])
            ]),
            t("span", nn, [
              t("span", sn, r(e.shape.type), 1),
              t("span", on, [
                C.value && e.shape.required ? (a(), s("span", un, [
                  f(b(L), {
                    icon: "tabler:asterisk",
                    "aria-hidden": "true"
                  })
                ])) : y("", !0),
                p.value?.strategy === "deep" ? (a(), s("span", dn, [
                  f(b(L), {
                    icon: "tabler:microscope",
                    "aria-hidden": "true"
                  })
                ])) : y("", !0),
                p.value?.search_within === "sections" ? (a(), s("span", rn, [
                  f(b(L), {
                    icon: "tabler:layout-list",
                    "aria-hidden": "true"
                  })
                ])) : y("", !0),
                p.value?.evidence_required ? (a(), s("span", cn, [
                  f(b(L), {
                    icon: "tabler:file-search",
                    "aria-hidden": "true"
                  })
                ])) : y("", !0)
              ])
            ])
          ], 8, en),
          !e.readonly && C.value ? (a(), s("span", vn, [
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Move ${e.path} up`,
              disabled: e.first,
              onClick: d[2] || (d[2] = (R) => u("reorder", e.field, e.trail, -1))
            }, [
              f(b(L), { icon: "tabler:chevron-up" })
            ], 8, mn),
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Move ${e.path} down`,
              disabled: e.last,
              onClick: d[3] || (d[3] = (R) => u("reorder", e.field, e.trail, 1))
            }, [
              f(b(L), { icon: "tabler:chevron-down" })
            ], 8, pn)
          ])) : y("", !0),
          !e.readonly && C.value ? (a(), s("div", {
            key: 3,
            class: "row-overflow",
            onKeydown: d[7] || (d[7] = pe(() => {
            }, ["stop"]))
          }, [
            t("button", {
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": `Actions for ${e.path}`,
              "aria-haspopup": "menu",
              "aria-expanded": h.value,
              "aria-controls": b(i),
              onClick: d[4] || (d[4] = (R) => m.value.toggle(R))
            }, [
              f(b(L), { icon: "tabler:dots" })
            ], 8, bn),
            f(b(Ct), {
              id: b(i),
              ref_key: "menu",
              ref: m,
              model: c.value,
              popup: "",
              "append-to": "self",
              onShow: d[5] || (d[5] = (R) => h.value = !0),
              onHide: d[6] || (d[6] = (R) => h.value = !1)
            }, null, 8, ["id", "model"])
          ], 32)) : y("", !0)
        ], 2),
        g.value && k.value ? (a(), s("ul", fn, [
          (a(!0), s(A, null, z(e.shape.properties, (R, F) => (a(), s("li", { key: F }, [
            f(W, {
              shape: R,
              field: e.field,
              trail: [...e.trail, F],
              path: `${e.path}.${R.name || "New property"}`,
              selected: e.selected,
              readonly: e.readonly,
              first: F === 0,
              last: F === e.shape.properties.length - 1,
              onSelect: d[8] || (d[8] = (P, Q) => u("select", P, Q)),
              onAdd: d[9] || (d[9] = (P, Q) => u("add", P, Q)),
              onReorder: d[10] || (d[10] = (P, Q, I) => u("reorder", P, Q, I))
            }, null, 8, ["shape", "field", "trail", "path", "selected", "readonly", "first", "last"])
          ]))), 128)),
          e.shape.item ? (a(), s("li", gn, [
            f(W, {
              shape: e.shape.item,
              field: e.field,
              trail: [...e.trail, "item"],
              path: `${e.path}[]`,
              selected: e.selected,
              readonly: e.readonly,
              onSelect: d[11] || (d[11] = (R, F) => u("select", R, F)),
              onAdd: d[12] || (d[12] = (R, F) => u("add", R, F)),
              onReorder: d[13] || (d[13] = (R, F, P) => u("reorder", R, F, P))
            }, null, 8, ["shape", "field", "trail", "path", "selected", "readonly"])
          ])) : y("", !0),
          !e.readonly && e.shape.type === "object" && e.trail.length + 1 < b(Ae) ? (a(), s("li", hn, [
            t("button", {
              type: "button",
              class: "kx-btn kx-btn-ghost kx-focus-halo sm",
              "aria-label": `Add property to ${e.path}`,
              disabled: (e.shape.properties?.length ?? 0) >= 100,
              onClick: d[14] || (d[14] = (R) => u("add", e.field, e.trail))
            }, [
              f(b(L), { icon: "tabler:plus" }),
              d[15] || (d[15] = U("Add property", -1))
            ], 8, yn)
          ])) : y("", !0)
        ])) : y("", !0)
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
  setup(e, { emit: o }) {
    const l = o, u = M(!!customElements.get("wc-agent-picker")), i = M("");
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
    return (h, c) => (a(), s("div", $n, [
      c[0] || (c[0] = t("span", null, "Scout agent", -1)),
      e.readonly ? (a(), s("p", xn, r(e.value || "Built-in scout"), 1)) : u.value ? (a(), s("wc-agent-picker", {
        key: 1,
        config: JSON.stringify({ agent_id: e.value || "" }),
        "aria-label": "Scout agent",
        placeholder: "Choose your agent…",
        onChange: m
      }, null, 40, wn)) : i.value ? (a(), s("p", Vn, "Could not load agent picker: " + r(i.value), 1)) : (a(), s("span", Sn, "Loading agents…")),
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
  setup(e, { emit: o }) {
    const l = o, u = M(!!customElements.get("wc-model-picker")), i = M("");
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
    return (h, c) => u.value ? (a(), s("wc-model-picker", {
      key: 0,
      value: e.value,
      capability: e.capability,
      "aria-labelledby": e.labelledBy,
      onSelect: m
    }, null, 40, En)) : i.value ? (a(), s("p", qn, "Could not load model picker: " + r(i.value), 1)) : (a(), s("span", Un, "Loading models…"));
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
    const o = e, l = Re(e, "modelValue"), u = q(() => o.percent ? `${Math.round(l.value * 100)}%` : `${l.value.toLocaleString()}${o.unit ? ` ${o.unit}` : ""}`), i = (c) => o.log ? Math.log(c / o.min) / Math.log(o.max / o.min) * Se : (c - o.min) / (o.max - o.min) * Se;
    function m(c) {
      const k = o.log ? o.min * Math.pow(o.max / o.min, c / Se) : o.min + (o.max - o.min) * c / Se, C = Math.round(k / o.step) * o.step;
      return Math.min(o.max, Math.max(o.min, Number(C.toFixed(4))));
    }
    const h = q({ get: () => Math.round(i(l.value)), set: (c) => {
      l.value = m(c);
    } });
    return (c, k) => (a(), s("div", Nn, [
      t("div", Fn, [
        t("span", null, r(e.label), 1),
        t("output", An, r(u.value), 1)
      ]),
      H(t("input", {
        "onUpdate:modelValue": k[0] || (k[0] = (C) => h.value = C),
        type: "range",
        min: "0",
        max: Se,
        step: "1",
        "aria-label": e.label,
        "aria-valuetext": u.value,
        disabled: e.disabled,
        style: Le({ "--fill": `${h.value / Se * 100}%` })
      }, null, 12, Mn), [
        [
          ee,
          h.value,
          void 0,
          { number: !0 }
        ]
      ]),
      e.hints ? (a(), s("div", Rn, [
        t("span", null, r(e.hints[0]), 1),
        t("span", null, r(e.hints[1]), 1)
      ])) : y("", !0),
      e.note ? (a(), s("small", Ln, r(e.note), 1)) : y("", !0)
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
    const o = e;
    return (l, u) => (a(), s("figure", Bn, [
      t("div", On, [
        u[2] || (u[2] = t("span", { class: "fd-node solid" }, "Pass", -1)),
        (a(!0), s(A, null, z(Math.min(o.rounds, 8), (i) => (a(), s(A, { key: i }, [
          u[0] || (u[0] = t("span", { class: "fd-link" }, null, -1)),
          t("span", Pn, [
            t("span", null, "R" + r(i), 1),
            t("span", Tn, [
              (a(!0), s(A, null, z(Math.min(o.extra, 6), (m) => (a(), s("i", { key: m }))), 128))
            ])
          ])
        ], 64))), 128)),
        o.rounds > 8 ? (a(), s(A, { key: 0 }, [
          u[1] || (u[1] = t("span", { class: "fd-link" }, null, -1)),
          t("span", jn, "+" + r(o.rounds - 8), 1)
        ], 64)) : y("", !0),
        u[3] || (u[3] = t("span", { class: "fd-link" }, null, -1)),
        t("span", Dn, "≥ " + r(Math.round(o.confidence * 100)) + "%", 1)
      ]),
      t("figcaption", null, r(o.rounds ? `One pass, then up to ${o.rounds} rounds with up to ${o.extra} new queries each, stopping as soon as confidence reaches ${Math.round(o.confidence * 100)}%.` : "One pass only; no follow-up rounds."), 1)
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
    const o = e, l = q(() => Math.min(o.queries * o.perQuery, o.cap));
    return (u, i) => (a(), s("figure", zn, [
      t("div", Wn, [
        t("span", Hn, [
          t("b", null, r(e.fields), 1),
          U(" field" + r(e.fields === 1 ? "" : "s"), 1),
          t("small", null, r(e.parallel) + " at a time", 1)
        ]),
        t("span", Gn, [
          t("b", null, r(e.queries), 1),
          i[0] || (i[0] = U(" queries", -1)),
          i[1] || (i[1] = t("small", null, "per field", -1))
        ]),
        t("span", Kn, [
          t("b", null, r(e.perQuery), 1),
          i[2] || (i[2] = U(" chunks", -1)),
          i[3] || (i[3] = t("small", null, "per query", -1))
        ]),
        t("span", Qn, [
          t("b", null, r(l.value), 1),
          i[4] || (i[4] = U(" chunks", -1)),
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
    const o = e, l = q(() => o.config.stages), u = (E) => El(o.stage, E), i = Vl(), m = q(() => o.config.fields.filter((E) => E.strategy === "deep").length), h = q(() => o.config.fields.filter((E) => E.search_within === "sections").map((E) => E.name || "New field")), c = q(() => Et(o.config)), k = q({ get: () => l.value.extract.reads ?? "text", set: (E) => {
      l.value.extract.reads = E, E === "pages" && l.value.extract.max_pages === void 0 && (l.value.extract.max_pages = 8);
    } }), C = q({ get: () => l.value.extract.max_pages ?? 8, set: (E) => {
      l.value.extract.max_pages = E;
    } });
    function N(E) {
      l.value.verify.check_support = E, E || (l.value.verify.check_completeness = !1);
    }
    function p(E) {
      E ? l.value.scout.agent_id = E : delete l.value.scout.agent_id;
    }
    function g(E, n) {
      const d = l.value.scout.tools.filter((W) => W !== E);
      l.value.scout.tools = n ? [...d, E] : d;
    }
    return (E, n) => (a(), s("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      t("p", Xn, r(b(Sl)[e.stage]), 1),
      e.stage === "map" ? (a(), s(A, { key: 0 }, [
        t("div", Zn, [
          n[35] || (n[35] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.map.enabled,
            "onUpdate:modelValue": n[0] || (n[0] = (d) => l.value.map.enabled = d),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", _n, [
          n[36] || (n[36] = t("span", { id: "outline-label" }, "Outline", -1)),
          f(ye, {
            modelValue: l.value.map.outline,
            "onUpdate:modelValue": n[1] || (n[1] = (d) => l.value.map.outline = d),
            "labelled-by": "outline-label",
            options: [{ value: "find_or_build", label: "Use contents first" }, { value: "build", label: "Always build" }]
          }, null, 8, ["modelValue"]),
          n[37] || (n[37] = t("small", null, "The document's own headings are used when it has them; otherwise the model builds an outline.", -1))
        ]),
        t("div", es, [
          n[38] || (n[38] = t("span", null, [
            U("Section summaries"),
            t("small", null, "A short summary per section helps pick the right sections in long documents.")
          ], -1)),
          f(_, {
            modelValue: l.value.map.section_summaries,
            "onUpdate:modelValue": n[2] || (n[2] = (d) => l.value.map.section_summaries = d),
            label: "Section summaries",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        n[40] || (n[40] = t("h4", null, "Models", -1)),
        t("div", ts, [
          n[39] || (n[39] = t("span", null, "Outliner", -1)),
          f(me, {
            value: l.value.map.model,
            capability: "generate",
            "labelled-by": "model-map",
            onSelect: n[3] || (n[3] = (d) => l.value.map.model = d)
          }, null, 8, ["value"])
        ]),
        n[41] || (n[41] = t("h4", null, "Fields that read sections", -1)),
        h.value.length ? (a(), s("p", ls, [
          (a(!0), s(A, null, z(h.value, (d) => (a(), s("span", {
            key: d,
            class: "chip primary"
          }, r(d), 1))), 128))
        ])) : (a(), s("p", as, 'None. Set "Search within" on a field to read only the sections Map picks for it.'))
      ], 64)) : y("", !0),
      e.stage === "prefetch" ? (a(), s(A, { key: 1 }, [
        t("div", ns, [
          n[42] || (n[42] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.prefetch.enabled,
            "onUpdate:modelValue": n[4] || (n[4] = (d) => l.value.prefetch.enabled = d),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        n[46] || (n[46] = t("h4", null, "Queries", -1)),
        (a(!0), s(A, null, z(l.value.prefetch.queries, (d, W) => (a(), s("div", {
          key: W,
          class: "query-row"
        }, [
          t("div", ss, [
            t("label", null, [
              n[43] || (n[43] = U("Name", -1)),
              H(t("input", {
                "onUpdate:modelValue": (R) => d.name = R,
                placeholder: "Parties"
              }, null, 8, os), [
                [ee, d.name]
              ])
            ]),
            t("label", null, [
              n[44] || (n[44] = U("Chunks", -1)),
              H(t("input", {
                "onUpdate:modelValue": (R) => d.chunks = R,
                type: "number",
                min: "1",
                max: "1000"
              }, null, 8, is), [
                [
                  ee,
                  d.chunks,
                  void 0,
                  { number: !0 }
                ]
              ])
            ])
          ]),
          t("label", null, [
            n[45] || (n[45] = U("Query", -1)),
            H(t("textarea", {
              "onUpdate:modelValue": (R) => d.query = R,
              rows: "2",
              placeholder: "Who signed the agreement and on whose behalf"
            }, null, 8, us), [
              [ee, d.query]
            ])
          ]),
          e.readonly ? y("", !0) : (a(), s("button", {
            key: 0,
            type: "button",
            class: "kx-btn kx-btn-ghost kx-focus-halo sm",
            onClick: (R) => l.value.prefetch.queries.splice(W, 1)
          }, "Remove query", 8, ds))
        ]))), 128)),
        l.value.prefetch.queries.length ? y("", !0) : (a(), s("p", rs, "No fixed queries. Field search hints still run.")),
        e.readonly ? y("", !0) : (a(), s("button", {
          key: 1,
          type: "button",
          class: "kx-btn kx-btn-ghost kx-focus-halo",
          onClick: n[5] || (n[5] = (d) => l.value.prefetch.queries.push(b(Cl)()))
        }, "Add query"))
      ], 64)) : y("", !0),
      e.stage === "scout" ? (a(), s(A, { key: 2 }, [
        t("div", cs, [
          n[47] || (n[47] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.scout.enabled,
            "onUpdate:modelValue": n[6] || (n[6] = (d) => l.value.scout.enabled = d),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", vs, [
          n[48] || (n[48] = t("span", { id: "mode-label" }, "Mode", -1)),
          f(ye, {
            modelValue: l.value.scout.mode,
            "onUpdate:modelValue": n[7] || (n[7] = (d) => l.value.scout.mode = d),
            "labelled-by": "mode-label",
            options: [{ value: "loop", label: "Structured loop" }, { value: "agent", label: "Agent" }]
          }, null, 8, ["modelValue"]),
          t("small", null, r(l.value.scout.mode === "loop" ? "Each round the model rates the evidence, drops noise and proposes queries; the engine runs them." : "The model reads the document itself with the tools below, following references until confident."), 1)
        ]),
        l.value.scout.mode === "agent" ? (a(), Y(Cn, {
          key: 0,
          value: l.value.scout.agent_id,
          readonly: e.readonly,
          onSelect: p
        }, null, 8, ["value", "readonly"])) : y("", !0),
        l.value.scout.mode === "loop" ? (a(), Y(In, {
          key: 1,
          rounds: l.value.scout.max_rounds,
          confidence: l.value.scout.target_confidence,
          extra: l.value.scout.max_extra_queries
        }, null, 8, ["rounds", "confidence", "extra"])) : y("", !0),
        n[53] || (n[53] = t("h4", null, "Models", -1)),
        t("div", ms, [
          n[49] || (n[49] = t("span", null, "Scout", -1)),
          f(me, {
            value: l.value.scout.model,
            capability: "generate",
            "labelled-by": "model-scout",
            onSelect: n[8] || (n[8] = (d) => l.value.scout.model = d)
          }, null, 8, ["value"])
        ]),
        n[54] || (n[54] = t("h4", null, "Loop", -1)),
        f(ae, {
          modelValue: l.value.scout.max_rounds,
          "onUpdate:modelValue": n[9] || (n[9] = (d) => l.value.scout.max_rounds = d),
          label: l.value.scout.mode === "agent" ? "Rounds" : "Follow-up rounds",
          min: u("max_rounds").min,
          max: u("max_rounds").max,
          hints: ["Single pass", "Thorough"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "label", "min", "max", "disabled"]),
        l.value.scout.mode === "loop" ? (a(), Y(ae, {
          key: 2,
          modelValue: l.value.scout.target_confidence,
          "onUpdate:modelValue": n[10] || (n[10] = (d) => l.value.scout.target_confidence = d),
          label: "Stop at confidence",
          min: u("target_confidence").min,
          max: u("target_confidence").max,
          step: 0.05,
          percent: "",
          hints: ["Stop early", "Keep looking"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])) : y("", !0),
        f(ae, {
          modelValue: l.value.scout.max_extra_queries,
          "onUpdate:modelValue": n[11] || (n[11] = (d) => l.value.scout.max_extra_queries = d),
          label: l.value.scout.mode === "agent" ? "Tool calls per round" : "New queries per round",
          min: u("max_extra_queries").min,
          max: u("max_extra_queries").max,
          disabled: e.readonly
        }, null, 8, ["modelValue", "label", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.scout.max_tokens,
          "onUpdate:modelValue": n[12] || (n[12] = (d) => l.value.scout.max_tokens = d),
          label: "Scout output limit",
          min: u("max_tokens").min,
          max: u("max_tokens").max,
          log: "",
          step: 64,
          unit: "tokens",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        l.value.scout.mode === "agent" ? (a(), s("p", ps, "Tool budget: " + r(l.value.scout.max_rounds * l.value.scout.max_extra_queries) + " calls.", 1)) : y("", !0),
        l.value.scout.mode === "loop" ? (a(), s("div", bs, [
          n[50] || (n[50] = t("span", null, [
            U("Drop noisy chunks"),
            t("small", null, "Chunks no field needs leave the evidence pool; chunks cited for a field always stay.")
          ], -1)),
          f(_, {
            modelValue: l.value.scout.drop_noise,
            "onUpdate:modelValue": n[13] || (n[13] = (d) => l.value.scout.drop_noise = d),
            label: "Drop noisy chunks",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ])) : y("", !0),
        t("div", fs, [
          n[51] || (n[51] = t("span", null, [
            U("Share scout notes with extraction"),
            t("small", null, "Extraction sees what the scout learned.")
          ], -1)),
          f(_, {
            modelValue: l.value.scout.share_notes,
            "onUpdate:modelValue": n[14] || (n[14] = (d) => l.value.scout.share_notes = d),
            label: "Share scout notes with extraction",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        l.value.scout.mode === "agent" ? (a(), s(A, { key: 5 }, [
          n[52] || (n[52] = t("h4", null, "Agent tools", -1)),
          (a(!0), s(A, null, z(b(i), (d) => (a(), s("div", {
            key: d,
            class: "toggle-row"
          }, [
            t("span", null, r(b(at)(d)), 1),
            f(_, {
              "model-value": l.value.scout.tools.includes(d),
              label: b(at)(d),
              disabled: e.readonly,
              "onUpdate:modelValue": (W) => g(d, W)
            }, null, 8, ["model-value", "label", "disabled", "onUpdate:modelValue"])
          ]))), 128))
        ], 64)) : y("", !0)
      ], 64)) : y("", !0),
      e.stage === "deep" ? (a(), s(A, { key: 3 }, [
        t("div", gs, [
          n[55] || (n[55] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.deep.enabled,
            "onUpdate:modelValue": n[15] || (n[15] = (d) => l.value.deep.enabled = d),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        f(Jn, {
          fields: m.value,
          parallel: l.value.deep.parallel_fields,
          queries: l.value.deep.max_queries,
          "per-query": l.value.deep.chunks_per_query,
          cap: l.value.deep.chunk_cap
        }, null, 8, ["fields", "parallel", "queries", "per-query", "cap"]),
        t("div", hs, [
          n[56] || (n[56] = t("span", { id: "read-label" }, "Reads", -1)),
          f(ye, {
            modelValue: l.value.deep.read,
            "onUpdate:modelValue": n[16] || (n[16] = (d) => l.value.deep.read = d),
            "labelled-by": "read-label",
            options: [{ value: "chunks", label: "Retrieved chunks" }, { value: "sections", label: "Whole sections" }]
          }, null, 8, ["modelValue"]),
          n[57] || (n[57] = t("small", null, "Whole sections suit clauses that span many passages; long sections fall back to chunks.", -1))
        ]),
        n[60] || (n[60] = t("h4", null, "Models", -1)),
        t("div", ys, [
          n[58] || (n[58] = t("span", null, "Analysis", -1)),
          f(me, {
            value: l.value.deep.model,
            capability: "generate",
            "labelled-by": "model-deep",
            onSelect: n[17] || (n[17] = (d) => l.value.deep.model = d)
          }, null, 8, ["value"])
        ]),
        t("div", ks, [
          n[59] || (n[59] = t("span", null, "Query writer", -1)),
          f(me, {
            value: l.value.deep.query_model,
            capability: "generate",
            "labelled-by": "model-deep-query",
            onSelect: n[18] || (n[18] = (d) => l.value.deep.query_model = d)
          }, null, 8, ["value"])
        ]),
        n[61] || (n[61] = t("h4", null, "Reach", -1)),
        f(ae, {
          modelValue: l.value.deep.parallel_fields,
          "onUpdate:modelValue": n[19] || (n[19] = (d) => l.value.deep.parallel_fields = d),
          label: "Fields at a time",
          min: u("parallel_fields").min,
          max: u("parallel_fields").max,
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.max_queries,
          "onUpdate:modelValue": n[20] || (n[20] = (d) => l.value.deep.max_queries = d),
          label: "Queries per field",
          min: u("max_queries").min,
          max: u("max_queries").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.chunks_per_query,
          "onUpdate:modelValue": n[21] || (n[21] = (d) => l.value.deep.chunks_per_query = d),
          label: "Chunks per query",
          min: u("chunks_per_query").min,
          max: u("chunks_per_query").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.chunk_cap,
          "onUpdate:modelValue": n[22] || (n[22] = (d) => l.value.deep.chunk_cap = d),
          label: "Chunk cap per field",
          min: u("chunk_cap").min,
          max: u("chunk_cap").max,
          log: "",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.min_similarity,
          "onUpdate:modelValue": n[23] || (n[23] = (d) => l.value.deep.min_similarity = d),
          label: "Minimum similarity",
          min: u("min_similarity").min,
          max: u("min_similarity").max,
          step: 0.05,
          percent: "",
          hints: ["Loose", "Strict"],
          note: "Chunks less similar than this are skipped.",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        n[62] || (n[62] = t("h4", null, "Temperature", -1)),
        f(ae, {
          modelValue: l.value.deep.query_temperature,
          "onUpdate:modelValue": n[24] || (n[24] = (d) => l.value.deep.query_temperature = d),
          label: "Query writing",
          min: u("query_temperature").min,
          max: u("query_temperature").max,
          step: 0.1,
          hints: ["Precise", "Varied"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"]),
        f(ae, {
          modelValue: l.value.deep.analysis_temperature,
          "onUpdate:modelValue": n[25] || (n[25] = (d) => l.value.deep.analysis_temperature = d),
          label: "Analysis",
          min: u("analysis_temperature").min,
          max: u("analysis_temperature").max,
          step: 0.1,
          hints: ["Precise", "Varied"],
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])
      ], 64)) : y("", !0),
      e.stage === "extract" ? (a(), s(A, { key: 4 }, [
        t("div", $s, [
          n[63] || (n[63] = t("span", { id: "extract-reads-label" }, "Read values from", -1)),
          f(ye, {
            modelValue: k.value,
            "onUpdate:modelValue": n[26] || (n[26] = (d) => k.value = d),
            "labelled-by": "extract-reads-label",
            name: "Read values from",
            options: [{ value: "text", label: "Text" }, { value: "pages", label: "Page images" }],
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        k.value === "pages" ? (a(), s(A, { key: 0 }, [
          n[64] || (n[64] = t("p", { class: "muted" }, "Extraction and visual support need models with vision. Text retrieval selects pages; section boundaries that share a page are unsupported.", -1)),
          f(ae, {
            modelValue: C.value,
            "onUpdate:modelValue": n[27] || (n[27] = (d) => C.value = d),
            label: "Page images per call",
            min: u("max_pages").min,
            max: u("max_pages").max,
            disabled: e.readonly,
            note: "The context budget can admit fewer pages."
          }, null, 8, ["modelValue", "min", "max", "disabled"])
        ], 64)) : y("", !0),
        n[66] || (n[66] = t("h4", null, "Models", -1)),
        t("div", xs, [
          n[65] || (n[65] = t("span", null, "Extraction", -1)),
          f(me, {
            value: l.value.extract.model,
            capability: "generate",
            "labelled-by": "model-extract",
            onSelect: n[28] || (n[28] = (d) => l.value.extract.model = d)
          }, null, 8, ["value"])
        ]),
        n[67] || (n[67] = t("h4", null, "Field groups", -1)),
        t("ul", ws, [
          (a(!0), s(A, null, z(c.value, (d) => (a(), s("li", {
            key: d.name
          }, [
            t("span", null, r(d.name), 1),
            t("span", Vs, r(d.fields.length) + " field" + r(d.fields.length === 1 ? "" : "s"), 1)
          ]))), 128))
        ]),
        c.value.length ? y("", !0) : (a(), s("p", Ss, "No fields yet.")),
        f(ae, {
          modelValue: l.value.extract.max_fields_per_call,
          "onUpdate:modelValue": n[29] || (n[29] = (d) => l.value.extract.max_fields_per_call = d),
          label: "Fields per call",
          min: u("max_fields_per_call").min,
          max: u("max_fields_per_call").max,
          disabled: e.readonly,
          note: `${b(kt)(e.config)} extraction call${b(kt)(e.config) === 1 ? "" : "s"} per document. Groups larger than this are split.`
        }, null, 8, ["modelValue", "min", "max", "disabled", "note"]),
        f(ae, {
          modelValue: l.value.extract.max_output_tokens,
          "onUpdate:modelValue": n[30] || (n[30] = (d) => l.value.extract.max_output_tokens = d),
          label: "Output limit",
          min: u("max_output_tokens").min,
          max: u("max_output_tokens").max,
          log: "",
          step: 64,
          unit: "tokens",
          disabled: e.readonly
        }, null, 8, ["modelValue", "min", "max", "disabled"])
      ], 64)) : y("", !0),
      e.stage === "verify" ? (a(), s(A, { key: 5 }, [
        t("div", Cs, [
          n[68] || (n[68] = t("span", null, "Stage enabled", -1)),
          f(_, {
            modelValue: l.value.verify.enabled,
            "onUpdate:modelValue": n[31] || (n[31] = (d) => l.value.verify.enabled = d),
            label: "Enable step",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", Es, [
          t("span", null, [
            n[69] || (n[69] = U("Quotes exist", -1)),
            t("small", null, r(k.value === "pages" ? "Text agreement is informational; visual support determines verification." : "Each quote is matched against the document text. No model call."), 1)
          ]),
          f(_, {
            modelValue: l.value.verify.check_quotes,
            "onUpdate:modelValue": n[32] || (n[32] = (d) => l.value.verify.check_quotes = d),
            label: "Quotes exist",
            disabled: e.readonly
          }, null, 8, ["modelValue", "disabled"])
        ]),
        t("div", qs, [
          t("span", null, [
            n[70] || (n[70] = U("Quotes support values", -1)),
            t("small", null, r(k.value === "pages" ? "A vision model checks the quote and value against physical page images." : "A model confirms each quote supports its value."), 1)
          ]),
          f(_, {
            "model-value": l.value.verify.check_support,
            "onUpdate:modelValue": N,
            label: "Quotes support values",
            disabled: e.readonly
          }, null, 8, ["model-value", "disabled"])
        ]),
        l.value.verify.check_support ? (a(), s(A, { key: 0 }, [
          t("div", Us, [
            n[71] || (n[71] = t("span", null, [
              U("Check completeness"),
              t("small", null, "Check the requested text and lists against additional source passages. Adds input tokens; completeness can remain unknown.")
            ], -1)),
            f(_, {
              "model-value": l.value.verify.check_completeness === !0,
              "onUpdate:modelValue": n[33] || (n[33] = (d) => l.value.verify.check_completeness = d),
              label: "Check completeness",
              disabled: e.readonly
            }, null, 8, ["model-value", "disabled"])
          ]),
          n[73] || (n[73] = t("h4", null, "Models", -1)),
          t("div", Ns, [
            n[72] || (n[72] = t("span", null, "Checker", -1)),
            f(me, {
              value: l.value.verify.model,
              capability: "generate",
              "labelled-by": "model-verify",
              onSelect: n[34] || (n[34] = (d) => l.value.verify.model = d)
            }, null, 8, ["value"])
          ])
        ], 64)) : y("", !0)
      ], 64)) : y("", !0)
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
    const o = e, l = q(() => Math.min(0.9, Math.max(0, o.overlap / o.size))), u = q(() => {
      const i = 100 / (3 - 2 * l.value);
      return [0, 1, 2].map((m) => ({ x: m * i * (1 - l.value), w: i }));
    });
    return (i, m) => (a(), s("figure", As, [
      (a(), s("svg", Ms, [
        (a(!0), s(A, null, z(u.value, (h, c) => (a(), s("rect", {
          key: c,
          x: h.x,
          y: c % 2 ? 14 : 4,
          width: h.w,
          height: "14",
          rx: "2",
          class: "chunk"
        }, null, 8, Rs))), 128)),
        (a(), s(A, null, z([1, 2], (h) => t("rect", {
          key: "o" + h,
          x: u.value[h].x,
          y: 4,
          width: u.value[h - 1].x + u.value[h - 1].w - u.value[h].x,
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
    const o = e, l = q(() => o.config.retrieval), u = q({ get: () => o.config.retention ?? "", set: (N) => {
      N.trim() ? o.config.retention = N.trim() : delete o.config.retention;
    } }), i = [{ value: "keyword", label: "Keyword", note: "Exact words and numbers" }, { value: "semantic", label: "Semantic", note: "Meaning, even with other wording" }, { value: "hybrid", label: "Hybrid", note: "Both, merged by rank" }], m = [{ value: "none", label: "None", note: "Chunks are embedded as they are." }, { value: "headings", label: "Headings", note: 'Each chunk is embedded with its heading path, for example "Article 2 › Purchase price". No model call.' }, { value: "generated", label: "Generated", note: "A model writes one or two sentences placing each chunk in the document before it is embedded. One call per eight chunks, kept with the processed document." }], h = et("chunk_size"), c = et("overlap"), k = et("section_budget"), C = q(() => Math.min(c.max, l.value.chunk_size - 50));
    return (N, p) => (a(), s("fieldset", {
      class: "inspector-form",
      disabled: e.readonly
    }, [
      t("p", Ps, "The upload's text is split into chunks and indexed once per document and settings; processed copies expire after " + r(e.retention) + ".", 1),
      t("label", null, [
        p[12] || (p[12] = U("Retention window", -1)),
        H(t("input", {
          "onUpdate:modelValue": p[0] || (p[0] = (g) => u.value = g),
          "aria-label": "Retention window",
          placeholder: "Global setting"
        }, null, 512), [
          [ee, u.value]
        ]),
        p[13] || (p[13] = t("small", null, "Duration for new processed documents and runs, for example 24h. Leave empty to use the global Docscout setting. Existing records keep their expiry.", -1))
      ]),
      p[22] || (p[22] = t("h4", null, "Chunks", -1)),
      f(Bs, {
        size: l.value.chunk_size,
        overlap: l.value.overlap
      }, null, 8, ["size", "overlap"]),
      f(ae, {
        modelValue: l.value.chunk_size,
        "onUpdate:modelValue": p[1] || (p[1] = (g) => l.value.chunk_size = g),
        label: "Chunk size",
        min: b(h).min,
        max: b(h).max,
        step: 50,
        log: "",
        unit: "tokens",
        hints: ["Precise", "More context"],
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      f(ae, {
        modelValue: l.value.overlap,
        "onUpdate:modelValue": p[2] || (p[2] = (g) => l.value.overlap = g),
        label: "Overlap",
        min: b(c).min,
        max: C.value,
        step: 10,
        unit: "tokens",
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      t("div", Ts, [
        p[14] || (p[14] = t("span", null, [
          U("Split by headings"),
          t("small", null, "A chunk never crosses a heading.")
        ], -1)),
        f(_, {
          modelValue: l.value.split_headings,
          "onUpdate:modelValue": p[3] || (p[3] = (g) => l.value.split_headings = g),
          label: "Split by headings",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      t("div", js, [
        p[15] || (p[15] = t("span", null, [
          U("Keep tables whole"),
          t("small", null, "Table rows stay together in one chunk up to the chunk size.")
        ], -1)),
        f(_, {
          modelValue: l.value.keep_tables,
          "onUpdate:modelValue": p[4] || (p[4] = (g) => l.value.keep_tables = g),
          label: "Keep tables whole",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      f(ae, {
        modelValue: l.value.section_budget,
        "onUpdate:modelValue": p[5] || (p[5] = (g) => l.value.section_budget = g),
        label: "Section budget",
        min: b(k).min,
        max: b(k).max,
        step: 100,
        log: "",
        unit: "tokens",
        note: "Sections longer than this are read as chunks instead.",
        disabled: e.readonly
      }, null, 8, ["modelValue", "min", "max", "disabled"]),
      p[23] || (p[23] = t("h4", null, "Context", -1)),
      t("div", Ds, [
        p[16] || (p[16] = t("span", { id: "context-label" }, "Chunk context", -1)),
        f(ye, {
          modelValue: l.value.context,
          "onUpdate:modelValue": p[6] || (p[6] = (g) => l.value.context = g),
          "labelled-by": "context-label",
          options: m
        }, null, 8, ["modelValue"]),
        t("small", null, r(m.find((g) => g.value === l.value.context)?.note), 1)
      ]),
      l.value.context === "generated" ? (a(), s("div", Is, [
        p[17] || (p[17] = t("span", null, "Context writer", -1)),
        f(me, {
          value: l.value.context_model,
          capability: "generate",
          "labelled-by": "context-model",
          onSelect: p[7] || (p[7] = (g) => l.value.context_model = g)
        }, null, 8, ["value"])
      ])) : y("", !0),
      p[24] || (p[24] = t("h4", null, "Search", -1)),
      t("div", zs, [
        p[18] || (p[18] = t("span", { id: "mode-label" }, "Search mode", -1)),
        f(ye, {
          modelValue: l.value.search_mode,
          "onUpdate:modelValue": p[8] || (p[8] = (g) => l.value.search_mode = g),
          "labelled-by": "mode-label",
          options: i
        }, null, 8, ["modelValue"]),
        t("small", null, r(i.find((g) => g.value === l.value.search_mode)?.note), 1)
      ]),
      p[25] || (p[25] = t("h4", null, "Models", -1)),
      t("div", Ws, [
        p[19] || (p[19] = t("span", null, "Embedding", -1)),
        f(me, {
          value: l.value.embedding_model,
          capability: "embed",
          "labelled-by": "embedding-model",
          onSelect: p[9] || (p[9] = (g) => l.value.embedding_model = g)
        }, null, 8, ["value"])
      ]),
      t("div", Hs, [
        p[20] || (p[20] = t("span", null, [
          U("Highlighter"),
          t("small", null, "A small model marks what each field needs before extraction.")
        ], -1)),
        f(_, {
          modelValue: l.value.highlighter,
          "onUpdate:modelValue": p[10] || (p[10] = (g) => l.value.highlighter = g),
          label: "Highlighter",
          disabled: e.readonly
        }, null, 8, ["modelValue", "disabled"])
      ]),
      l.value.highlighter ? (a(), s("div", Gs, [
        p[21] || (p[21] = t("span", null, "Highlighter", -1)),
        f(me, {
          value: l.value.highlighter_model,
          capability: "generate",
          "labelled-by": "highlighter-model",
          onSelect: p[11] || (p[11] = (g) => l.value.highlighter_model = g)
        }, null, 8, ["value"])
      ])) : y("", !0)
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
    const o = e, l = Re(e, "title"), u = Re(e, "description"), i = M({ kind: "document" });
    function m($, v) {
      try {
        const S = localStorage.getItem(`docscout.${$}`);
        return S === null ? v : S === "1";
      } catch {
        return v;
      }
    }
    function h($, v) {
      try {
        localStorage.setItem(`docscout.${$}`, v ? "1" : "0");
      } catch {
      }
    }
    const c = M(m("panel", !0)), k = M(m("fields", !0)), C = M(m("flow", !0));
    function N() {
      try {
        const $ = Number(localStorage.getItem("docscout.panelWidth"));
        return $ >= ze ? $ : tt;
      } catch {
        return tt;
      }
    }
    const p = M(N()), g = () => {
      const $ = j.value?.clientWidth;
      return $ ? Math.max(ze, $ - 420) : Number.POSITIVE_INFINITY;
    };
    function E($, v = !0) {
      if (p.value = Math.round(Math.min(g(), Math.max(ze, $))), v)
        try {
          localStorage.setItem("docscout.panelWidth", String(p.value));
        } catch {
        }
    }
    const n = M(!1);
    function d($) {
      const v = $.currentTarget, S = $.clientX, X = p.value;
      v.setPointerCapture($.pointerId), n.value = !0;
      const Z = (le) => E(X + (S - le.clientX), !1), ne = () => {
        n.value = !1, E(p.value), v.removeEventListener("pointermove", Z), v.removeEventListener("pointerup", ne);
      };
      v.addEventListener("pointermove", Z), v.addEventListener("pointerup", ne);
    }
    function W($) {
      $.key === "ArrowLeft" ? (E(p.value + 24), $.preventDefault()) : $.key === "ArrowRight" && (E(p.value - 24), $.preventDefault());
    }
    let R = null;
    const F = M(), P = ke();
    async function Q($) {
      if (c.value = $, !B.value) {
        h("panel", $);
        return;
      }
      if (!$ && R) {
        const v = R;
        R = null, await Ee(), v.focus();
      }
    }
    function I($) {
      const v = $ === "fields" ? k : C;
      v.value = !v.value, h($, v.value);
    }
    const j = M(), B = M(!1);
    let re;
    Ue(() => {
      re = new ResizeObserver(([$]) => {
        const v = B.value;
        B.value = $.contentRect.width < 1e3, B.value && !v && (c.value = !1), !B.value && v && (c.value = m("panel", !0));
      }), j.value && re.observe(j.value);
    }), St(() => re?.disconnect());
    const ue = M();
    fe(i, async () => {
      await Ee(), ue.value && (ue.value.scrollTop = 0);
    });
    async function te($) {
      B.value && !c.value && (R = j.value?.getRootNode()?.activeElement), i.value = $, c.value = !0, B.value && (await Ee(), F.value?.focus());
    }
    const se = ($) => JSON.stringify($) === JSON.stringify(i.value), $e = q(() => i.value.kind === "field" ? o.config.fields[i.value.index] : void 0), D = q(() => Je(o.config.fields)), V = q(() => i.value.kind === "field" ? D.value.find(($) => $.key === de(i.value.index, i.value.trail ?? [])) : void 0), w = q(() => V.value?.key ?? ""), x = q(() => {
      const $ = V.value;
      return !$ || $.trail.at(-1) === "item" || !$.trail.length ? void 0 : D.value.find((S) => S.key === de($.field, $.trail.slice(0, -1))).shape.properties.filter((S) => S !== $.shape).map((S) => S.name);
    }), O = M("");
    fe(w, () => {
      O.value = "";
    });
    const T = q(() => V.value ? Zl(o.config.fields, V.value) : []), ge = q(() => {
      const $ = ql(o.config.fields.map(K));
      return $ ? `Group path collides with field ${$}.` : "";
    }), Pe = q(() => ge.value ? null : Vt(o.config.fields)), Tt = q(() => ge.value ? null : Vt(o.config.fields, !0)), ut = q(() => {
      const $ = i.value;
      return $.kind === "stage" ? xe[$.stage] : $.kind === "field" ? V.value?.trail.length ? V.value.path : $e.value?.name || "New field" : $.kind === "document" ? "Read document" : $.kind === "output" ? "Output" : "Details";
    }), jt = q(() => {
      const $ = i.value;
      return $.kind === "stage" ? it[$.stage] : $.kind === "field" ? "tabler:forms" : $.kind === "document" ? "tabler:file-text" : $.kind === "output" ? "tabler:braces" : "tabler:info-circle";
    }), Dt = q(() => o.config.fields.filter(($, v) => !(i.value.kind === "field" && i.value.index === v)).map(K)), It = q(() => o.config.stages.deep.enabled), zt = q(() => o.config.stages.map.enabled), Wt = q(() => Be(o.config.fields.map(K))), Te = M(!1), dt = M(), rt = ke();
    function Ht($, v) {
      for (const S of o.config.fields) (S.group === $ || S.group.startsWith($ + ".")) && (S.group = v + S.group.slice($.length));
    }
    const Gt = ($) => 320 - Math.max(0, ...o.config.fields.filter((v) => v.group === $ || v.group.startsWith($ + ".")).map((v) => v.group.length - $.length));
    function Kt() {
      k.value = !0, Te.value = !0;
    }
    async function ct() {
      Te.value = !1, await Ee(), dt.value.focus();
    }
    function Qt($) {
      o.config.fields.push({ ...nt(), group: $ }), ct();
    }
    const Jt = q(() => [...new Set(o.config.fields.map(($) => $.group.trim()).filter(Boolean))]), Yt = ($) => Ft(o.config.fields[$], o.config.fields.filter((v, S) => S !== $).map(K)), vt = ["map", "prefetch", "scout", "deep", "extract", "verify"], Xt = q(() => vt.filter(($) => Qe(o.config, $)).map(($) => xe[$]).join(" · ")), Zt = q(() => o.config.fields.map(($) => $.name || "New field").join(", ")), _t = q(() => vt.filter(($) => Qe(o.config, $)).length), we = ($) => o.result?.trace.find((v) => v.kind === $);
    function mt($ = "") {
      o.config.fields.push({ ...nt(), group: $ }), k.value = !0, te({ kind: "field", index: o.config.fields.length - 1 });
    }
    function el($) {
      o.config.fields.splice($, 1), i.value = { kind: "document" };
    }
    function ve($, v = []) {
      te({ kind: "field", index: $, ...v.length ? { trail: v } : {} });
    }
    function pt($, v) {
      const S = D.value.find((X) => X.key === de($, v));
      S.shape.properties.push(Nt()), ve($, [...v, S.shape.properties.length - 1]);
    }
    function tl() {
      const $ = V.value;
      if (!$.trail.length) {
        el($.field);
        return;
      }
      const v = D.value.find((S) => S.key === de($.field, $.trail.slice(0, -1)));
      v.shape.properties.splice($.trail.at(-1), 1), ve(v.field, v.trail);
    }
    function ll($, v, S) {
      if (v.length) {
        const Z = D.value.find((oe) => oe.key === de($, v.slice(0, -1))).shape.properties, ne = v.at(-1), le = ne + S;
        if (le < 0 || le >= Z.length) return;
        [Z[ne], Z[le]] = [Z[le], Z[ne]], ve($, [...v.slice(0, -1), le]);
      } else {
        const X = o.config.fields.map((le, oe) => le.group === o.config.fields[$].group ? oe : -1).filter((le) => le >= 0), Z = X[X.indexOf($) + S];
        if (Z === void 0) return;
        const ne = o.config.fields;
        [ne[$], ne[Z]] = [ne[Z], ne[$]], ve(Z);
      }
    }
    function al() {
      const $ = V.value, v = T.value.find((X) => X.key === O.value), S = _l(o.config.fields, $, v);
      ve(S.field, S.trail);
    }
    function nl($) {
      const v = V.value?.shape;
      o.config.fields.splice(0, o.config.fields.length, ...o.config.fields.filter((X) => X.group !== $ && !X.group.startsWith($ + ".")));
      const S = D.value.find((X) => X.shape === v);
      S ? ve(S.field, S.trail) : i.value = { kind: "document" };
    }
    function sl($, v) {
      const S = $.split(".").slice(0, -1).join(".");
      let Z = Be(o.config.fields.map(K));
      for (const ie of S.split(".").filter(Boolean)) Z = Z.children.find((dl) => dl.name === ie);
      const ne = Z.children.findIndex((ie) => ie.path === $), le = Z.children[ne + v]?.path;
      if (!le) return;
      const oe = o.config.fields.filter((ie) => ie.group === $ || ie.group.startsWith($ + ".")), je = o.config.fields.filter((ie) => ie.group === le || ie.group.startsWith(le + ".")), Ne = o.config.fields, il = Math.min(Ne.indexOf(oe[0]), Ne.indexOf(je[0])), ft = Ne.filter((ie) => !oe.includes(ie) && !je.includes(ie));
      ft.splice(il, 0, ...v > 0 ? [...je, ...oe] : [...oe, ...je]);
      const ul = V.value?.shape;
      Ne.splice(0, Ne.length, ...ft);
      const _e = D.value.find((ie) => ie.shape === ul);
      _e && ve(_e.field, _e.trail);
    }
    const ol = ($) => $.type === "list" ? `list of ${$.item?.type}` : $.type, bt = q({ get: () => o.config.tags.join(", "), set: ($) => {
      o.config.tags = [...new Set($.split(",").map((v) => v.trim()).filter(Boolean))];
    } });
    return ($, v) => (a(), s("div", {
      ref_key: "root",
      ref: j,
      class: J(["builder", { narrow: B.value, "panel-open": c.value, resizing: n.value }])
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
                "aria-expanded": k.value,
                "aria-controls": "fields-body",
                onClick: v[0] || (v[0] = (S) => I("fields"))
              }, [
                f(b(L), {
                  icon: k.value ? "tabler:chevron-down" : "tabler:chevron-right"
                }, null, 8, ["icon"]),
                v[23] || (v[23] = t("h2", { id: "fields-head" }, "Fields", -1)),
                t("span", _s, r(e.config.fields.length), 1)
              ], 8, Zs),
              !k.value && e.config.fields.length ? (a(), s("span", eo, r(Zt.value), 1)) : y("", !0),
              e.readonly ? y("", !0) : (a(), s("div", to, [
                t("button", {
                  ref_key: "addGroupButton",
                  ref: dt,
                  type: "button",
                  class: "kx-btn kx-btn-ghost kx-focus-halo sm",
                  "aria-label": "Add group",
                  "aria-expanded": Te.value,
                  "aria-controls": b(rt),
                  disabled: e.config.fields.length >= 100,
                  onClick: Kt
                }, [
                  f(b(L), { icon: "tabler:folder-plus" }),
                  v[24] || (v[24] = U("Add group", -1))
                ], 8, lo),
                t("button", {
                  type: "button",
                  class: "kx-btn kx-btn-ghost kx-focus-halo sm",
                  disabled: e.config.fields.length >= 100,
                  onClick: v[1] || (v[1] = (S) => mt())
                }, [
                  f(b(L), { icon: "tabler:plus" }),
                  v[25] || (v[25] = U("Add field", -1))
                ], 8, ao)
              ]))
            ]),
            H(t("div", no, [
              e.config.fields.length ? y("", !0) : (a(), s("p", so, "Add the values to pull from each document.")),
              t("div", oo, [
                Te.value && !e.readonly ? (a(), s("div", {
                  key: 0,
                  id: b(rt),
                  class: "group-create-row"
                }, [
                  t("span", uo, [
                    f(b(L), { icon: "tabler:folder-plus" })
                  ]),
                  f(Rt, {
                    "input-label": "New group path",
                    "save-label": "Create group",
                    "cancel-label": "Cancel group creation",
                    onSave: Qt,
                    onCancel: ct
                  })
                ], 8, io)) : y("", !0),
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
                      onAdd: (oe) => mt(S),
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
                      onAdd: pt,
                      onReorder: ll
                    }, null, 8, ["shape", "field", "path", "selected", "readonly", "error", "first", "last"])
                  ]),
                  _: 1
                }, 8, ["node"])
              ]),
              t("details", ro, [
                t("summary", co, [
                  f(b(L), { icon: "tabler:braces" }),
                  v[26] || (v[26] = U("Output preview", -1))
                ]),
                ge.value ? (a(), s("p", vo, r(ge.value), 1)) : (a(), s("div", mo, [
                  t("div", null, [
                    v[27] || (v[27] = t("h3", null, "Output shape", -1)),
                    t("pre", po, r(JSON.stringify(Pe.value, null, 2)), 1)
                  ]),
                  t("div", null, [
                    v[28] || (v[28] = t("h3", null, "Example value", -1)),
                    t("pre", bo, r(JSON.stringify(Tt.value, null, 2)), 1)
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
                "aria-expanded": C.value,
                "aria-controls": "flow-body",
                onClick: v[2] || (v[2] = (S) => I("flow"))
              }, [
                f(b(L), {
                  icon: C.value ? "tabler:chevron-down" : "tabler:chevron-right"
                }, null, 8, ["icon"]),
                v[30] || (v[30] = t("h2", { id: "flow-head" }, "Flow", -1)),
                t("span", yo, r(_t.value) + " of 6", 1)
              ], 8, ho),
              C.value ? y("", !0) : (a(), s("span", ko, r(Xt.value), 1)),
              t("button", {
                type: "button",
                class: J(["kx-btn kx-btn-ghost kx-focus-halo sm push", { on: se({ kind: "details" }) }]),
                onClick: v[3] || (v[3] = (S) => te({ kind: "details" }))
              }, [
                f(b(L), { icon: "tabler:info-circle" }),
                v[31] || (v[31] = U("Details", -1))
              ], 2)
            ]),
            H(t("div", $o, [
              t("button", {
                type: "button",
                class: J(["node kx-focus-halo fixed", { active: se({ kind: "document" }) }]),
                onClick: v[4] || (v[4] = (S) => te({ kind: "document" }))
              }, [
                t("span", xo, [
                  f(b(L), { icon: "tabler:file-text" })
                ]),
                t("span", wo, [
                  v[32] || (v[32] = t("span", { class: "node-title" }, "Read document", -1)),
                  t("span", Vo, r(b(Ul)(e.config.retrieval)), 1)
                ]),
                t("span", So, [
                  t("span", Co, r(b(qt)(e.config.retrieval.embedding_model)), 1)
                ])
              ], 2),
              v[37] || (v[37] = t("div", { class: "connector" }, null, -1)),
              f(Ve, {
                stage: "map",
                config: e.config,
                active: se({ kind: "stage", stage: "map" }),
                trace: we("map"),
                readonly: e.readonly,
                onSelect: v[5] || (v[5] = (S) => te({ kind: "stage", stage: "map" }))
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
                  f(Ve, {
                    stage: "prefetch",
                    config: e.config,
                    active: se({ kind: "stage", stage: "prefetch" }),
                    trace: we("prefetch"),
                    readonly: e.readonly,
                    onSelect: v[6] || (v[6] = (S) => te({ kind: "stage", stage: "prefetch" }))
                  }, null, 8, ["config", "active", "trace", "readonly"]),
                  v[34] || (v[34] = t("div", { class: "connector" }, null, -1)),
                  f(Ve, {
                    stage: "scout",
                    config: e.config,
                    active: se({ kind: "stage", stage: "scout" }),
                    trace: we("scout"),
                    readonly: e.readonly,
                    onSelect: v[7] || (v[7] = (S) => te({ kind: "stage", stage: "scout" }))
                  }, null, 8, ["config", "active", "trace", "readonly"])
                ]),
                t("div", Uo, [
                  v[35] || (v[35] = t("span", { class: "branch-label" }, "Deep fields", -1)),
                  f(Ve, {
                    stage: "deep",
                    config: e.config,
                    active: se({ kind: "stage", stage: "deep" }),
                    trace: we("deep"),
                    readonly: e.readonly,
                    onSelect: v[8] || (v[8] = (S) => te({ kind: "stage", stage: "deep" }))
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
                onSelect: v[9] || (v[9] = (S) => te({ kind: "stage", stage: "extract" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              v[40] || (v[40] = t("div", { class: "connector" }, null, -1)),
              f(Ve, {
                stage: "verify",
                config: e.config,
                active: se({ kind: "stage", stage: "verify" }),
                trace: we("verify"),
                readonly: e.readonly,
                onSelect: v[10] || (v[10] = (S) => te({ kind: "stage", stage: "verify" }))
              }, null, 8, ["config", "active", "trace", "readonly"]),
              v[41] || (v[41] = t("div", { class: "connector" }, null, -1)),
              t("button", {
                type: "button",
                class: J(["node kx-focus-halo fixed", { active: se({ kind: "output" }) }]),
                onClick: v[11] || (v[11] = (S) => te({ kind: "output" }))
              }, [
                t("span", No, [
                  f(b(L), { icon: "tabler:braces" })
                ]),
                t("span", Fo, [
                  v[36] || (v[36] = t("span", { class: "node-title" }, "Output", -1)),
                  t("span", Ao, r(e.config.fields.length ? `${e.config.fields.length} values with evidence` : "No fields yet"), 1)
                ])
              ], 2)
            ], 512), [
              [Ke, C.value]
            ])
          ])
        ])
      ], 8, Qs),
      B.value && c.value ? (a(), s("div", {
        key: 0,
        class: "scrim",
        onClick: v[12] || (v[12] = (S) => Q(!1))
      })) : y("", !0),
      c.value ? H((a(), s("aside", {
        key: String(B.value),
        class: "side-panel",
        "aria-labelledby": b(P),
        role: B.value ? "dialog" : void 0,
        "aria-modal": B.value ? "true" : void 0,
        style: Le(B.value ? void 0 : { width: `${p.value}px` }),
        onKeydown: v[21] || (v[21] = qe((S) => B.value && Q(!1), ["esc"]))
      }, [
        B.value ? y("", !0) : (a(), s("div", {
          key: 0,
          class: J(["resizer kx-focus-outline", { active: n.value }]),
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": "Resize panel",
          tabindex: "0",
          "aria-valuenow": p.value,
          "aria-valuemin": ze,
          onPointerdown: pe(d, ["prevent"]),
          onKeydown: W,
          onDblclick: v[13] || (v[13] = (S) => E(tt))
        }, null, 42, Ro)),
        t("header", Lo, [
          t("span", Bo, [
            f(b(L), { icon: jt.value }, null, 8, ["icon"])
          ]),
          t("h2", { id: b(P) }, r(ut.value), 9, Oo),
          t("button", {
            ref_key: "closeButton",
            ref: F,
            type: "button",
            class: "kx-iconbtn kx-focus-outline push",
            "aria-label": B.value ? "Close panel" : "Collapse panel",
            title: B.value ? "Close panel" : "Collapse panel",
            onClick: v[14] || (v[14] = (S) => Q(!1))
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
          i.value.kind === "document" ? (a(), Y(Ks, {
            key: 0,
            config: e.config,
            retention: e.retention,
            readonly: e.readonly
          }, null, 8, ["config", "retention", "readonly"])) : i.value.kind === "stage" ? (a(), Y(Fs, {
            key: 1,
            stage: i.value.stage,
            config: e.config,
            readonly: e.readonly
          }, null, 8, ["stage", "config", "readonly"])) : i.value.kind === "field" && $e.value && V.value ? (a(), s(A, { key: 2 }, [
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
              onAdd: v[15] || (v[15] = (S) => pt(V.value.field, V.value.trail)),
              onSelectItem: v[16] || (v[16] = (S) => ve(V.value.field, [...V.value.trail, "item"]))
            }, null, 8, ["field", "shape", "depth", "sibling-names", "other-names", "groups", "deep-enabled", "map-enabled", "readonly"]),
            !e.readonly && V.value.trail.at(-1) !== "item" ? (a(), s("fieldset", jo, [
              t("label", null, [
                v[42] || (v[42] = U("Move to parent", -1)),
                H(t("select", {
                  "onUpdate:modelValue": v[17] || (v[17] = (S) => O.value = S),
                  "aria-label": "Move to parent"
                }, [
                  V.value.trail.length ? (a(), s("option", Do, "Top-level field")) : (a(), s("option", Io, "Choose an object…")),
                  (a(!0), s(A, null, z(T.value, (S) => (a(), s("option", {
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
            ])) : y("", !0)
          ], 64)) : i.value.kind === "details" ? (a(), s("fieldset", {
            key: 3,
            class: "inspector-form",
            disabled: e.readonly
          }, [
            t("label", null, [
              v[43] || (v[43] = U("Name", -1)),
              H(t("input", {
                "onUpdate:modelValue": v[18] || (v[18] = (S) => l.value = S),
                "aria-label": "Extractor name"
              }, null, 512), [
                [ee, l.value]
              ])
            ]),
            t("label", null, [
              v[44] || (v[44] = U("Description", -1)),
              H(t("textarea", {
                "onUpdate:modelValue": v[19] || (v[19] = (S) => u.value = S),
                rows: "3",
                placeholder: "What this extractor reads"
              }, null, 512), [
                [ee, u.value]
              ])
            ]),
            t("label", null, [
              v[45] || (v[45] = U("Tags", -1)),
              H(t("input", {
                "onUpdate:modelValue": v[20] || (v[20] = (S) => bt.value = S),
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
          ], 8, Ho)) : i.value.kind === "output" ? (a(), s("div", Go, [
            v[47] || (v[47] = t("p", { class: "muted" }, "The Test tab, agents, evaluations and Workflows all run this configuration. Each value comes with its confidence, verification and quotes with section and page; every run is recorded with its step trace.", -1)),
            t("ul", Ko, [
              (a(!0), s(A, null, z(e.config.fields, (S) => (a(), s("li", {
                key: b(K)(S)
              }, [
                t("span", Qo, r(b(K)(S) || "New field"), 1),
                t("span", Jo, r(ol(S)), 1)
              ]))), 128))
            ]),
            v[48] || (v[48] = t("p", { class: "muted" }, "Used by people in Test, by agents through the Docscout tools, by evals, and in Workflows as the Extract document fields block.", -1))
          ])) : y("", !0)
        ], 512)
      ], 44, Mo)), [
        [b(Ol), { disabled: !B.value }]
      ]) : B.value ? y("", !0) : (a(), s("button", {
        key: 2,
        type: "button",
        class: "rail",
        "aria-label": "Open panel",
        title: "Open panel",
        onClick: v[22] || (v[22] = (S) => Q(!0))
      }, [
        f(b(L), { icon: "tabler:layout-sidebar-right-expand" }),
        t("span", Yo, r(ut.value), 1)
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
  setup(e, { emit: o }) {
    const l = o, u = M(!1), i = M("");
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
    return (h, c) => u.value ? (a(), s("wc-multiselect", {
      key: 0,
      source: "/api/v1/uploads/list",
      "response-key": "uploads",
      "id-key": "uuid",
      "label-key": "filename",
      multi: !1,
      selected: JSON.stringify(e.value ? [e.value] : []),
      placeholder: "Choose an upload",
      onChange: m
    }, null, 40, Zo)) : i.value ? (a(), s("p", _o, r(i.value), 1)) : (a(), s("span", ei, "Loading uploads…"));
  }
}), We = (e) => e.status === "completed" || e.status === "partial" || e.status === "failed", Ce = (e) => e.metrics.length ? e.metrics.reduce((o, l) => o + l.accuracy, 0) / e.metrics.length : 0, Bt = (e) => `Visual · ${e.status}`, ti = ["data-error-kind", "data-error-code"], li = { key: 0 }, Ot = /* @__PURE__ */ G({
  __name: "FieldFailure",
  props: {
    error: {}
  },
  setup(e) {
    const o = e, l = q(() => {
      const i = o.error?.details;
      return i && typeof i == "object" && "code" in i && typeof i.code == "string" ? i.code : void 0;
    }), u = q(() => l.value === "context_budget_exceeded");
    return (i, m) => (a(), s("div", {
      class: "field-failure",
      "data-error-kind": e.error?.kind,
      "data-error-code": l.value,
      role: "note",
      "aria-label": "Field failure"
    }, [
      t("p", null, [
        t("strong", null, r(u.value ? "Context budget exceeded" : e.error?.kind), 1),
        U(" · " + r(e.error?.message), 1)
      ]),
      t("small", null, r(e.error?.retryable ? "Retryable" : "Not retryable"), 1),
      e.error?.details ? (a(), s("details", li, [
        m[0] || (m[0] = t("summary", { class: "kx-focus-outline" }, "Error details", -1)),
        t("pre", null, r(JSON.stringify(e.error.details, null, 2)), 1)
      ])) : y("", !0)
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
    const o = e, l = q(() => o.value !== null && typeof o.value == "object" && !Array.isArray(o.value) ? o.value : null), u = q(() => [.../* @__PURE__ */ new Set([...Object.keys(o.schema?.properties ?? {}), ...Object.keys(l.value ?? {})])]);
    function i(h) {
      if (!h) return !1;
      if (Array.isArray(h.type) && h.type.includes("null")) return !0;
      const c = Object.entries(h.properties ?? {});
      return c.length ? c.every(([k, C]) => !h.required?.includes(k) || i(C)) : !!h.items && i(h.items);
    }
    const m = q(() => i(o.schema) ? "Missing" : "—");
    return (h, c) => {
      const k = ot("NestedValue", !0);
      return a(), s("div", ai, [
        Array.isArray(e.value) ? (a(), s("ol", ni, [
          (a(!0), s(A, null, z(e.value, (C, N) => (a(), s("li", { key: N }, [
            f(k, {
              value: C,
              schema: e.schema?.items
            }, null, 8, ["value", "schema"])
          ]))), 128)),
          e.value.length ? y("", !0) : (a(), s("li", si, "Empty list"))
        ])) : l.value ? (a(), s("dl", oi, [
          (a(!0), s(A, null, z(u.value, (C) => (a(), s(A, { key: C }, [
            t("dt", null, r(C), 1),
            t("dd", null, [
              f(k, {
                value: b(At)(l.value, C),
                schema: e.schema?.properties?.[C]
              }, null, 8, ["value", "schema"])
            ])
          ], 64))), 128))
        ])) : (a(), s("span", ii, r(e.value === null || e.value === void 0 ? m.value : String(e.value)), 1))
      ]);
    };
  }
}), ui = { class: "value-list" }, di = ["aria-expanded", "onClick"], ri = ["title"], ci = ["title"], vi = ["title"], mi = {
  key: 1,
  class: "value-checks"
}, pi = ["title"], bi = {
  key: 0,
  class: "chip",
  "aria-label": "Verification method"
}, fi = {
  key: 1,
  class: "chip warn",
  "aria-label": "Context"
}, gi = {
  key: 2,
  class: "chip",
  "aria-label": "Completeness"
}, hi = { class: "evidence" }, yi = {
  key: 0,
  class: "muted"
}, ki = {
  key: 1,
  class: "muted"
}, Pt = /* @__PURE__ */ G({
  __name: "ResultFields",
  props: {
    fields: {},
    pageRange: {}
  },
  setup(e) {
    const o = e, l = q(() => Be(o.fields.map((p) => p.path))), u = M(), i = (p) => `${Math.round(p * 100)}%`, m = (p) => p !== null && typeof p == "object", h = (p) => Array.isArray(p) ? `${p.length} items` : m(p) ? `${Object.keys(p).length} properties` : p == null ? "—" : String(p), c = (p) => p >= 0.9 ? "high" : p >= 0.7 ? "mid" : "low", k = (p) => p.codes?.includes("missing_in_sections") ? "Not in the selected sections" + (o.pageRange ? " of the searched pages" : "") : "Not in the document", C = (p) => {
      const g = p.error?.details;
      return !!g && typeof g == "object" && "code" in g && g.code === "context_budget_exceeded";
    }, N = (p) => p.failed ? C(p) ? "Context budget exceeded" : "Failed" : p.missing ? k(p) : h(p.value);
    return (p, g) => (a(), s("div", ui, [
      f(Me, { node: l.value }, {
        default: be(({ index: E }) => [
          (a(!0), s(A, null, z([e.fields[E]], (n) => (a(), s("div", {
            key: n.path,
            class: J(["value-row", { open: u.value === n.path }])
          }, [
            t("button", {
              type: "button",
              class: "value-main",
              "aria-expanded": u.value === n.path,
              onClick: (d) => u.value = u.value === n.path ? void 0 : n.path
            }, [
              t("span", {
                class: "value-name",
                title: n.path
              }, r(n.name), 9, ri),
              !n.failed && !n.missing ? (a(), s("span", {
                key: 0,
                class: J(["confidence", c(n.confidence)]),
                title: `Confidence ${i(n.confidence)}`
              }, r(i(n.confidence)), 11, ci)) : y("", !0),
              t("span", {
                class: J(["value-text", { missing: n.missing }]),
                title: N(n)
              }, r(N(n)), 11, vi),
              n.failed ? y("", !0) : (a(), s("span", mi, [
                t("span", {
                  class: J(["chip", n.verified ? "primary" : "warn"]),
                  title: n.reason
                }, [
                  f(b(L), {
                    icon: n.verified ? "tabler:shield-check" : "tabler:shield-question"
                  }, null, 8, ["icon"]),
                  U(r(n.verified ? "Verified" : "Check"), 1)
                ], 10, pi),
                n.verification ? (a(), s("span", bi, r(b(Bt)(n.verification)), 1)) : y("", !0),
                n.codes?.includes("context_budget_partial") ? (a(), s("span", fi, "Partial context")) : y("", !0),
                n.missing ? y("", !0) : (a(), s("span", gi, r(n.complete === !0 ? "Complete" : n.complete === !1 ? "Incomplete" : "Completeness unknown"), 1))
              ])),
              f(b(L), {
                icon: u.value === n.path ? "tabler:chevron-up" : "tabler:chevron-down",
                class: "value-caret"
              }, null, 8, ["icon"])
            ], 8, di),
            u.value === n.path && !n.failed && !n.missing && m(n.value) ? (a(), Y(He, {
              key: 0,
              class: "structured-value",
              value: n.value,
              schema: n.value_schema
            }, null, 8, ["value", "schema"])) : y("", !0),
            n.failed ? (a(), Y(Ot, {
              key: 1,
              error: n.error
            }, null, 8, ["error"])) : y("", !0),
            H(t("div", hi, [
              (a(!0), s(A, null, z(n.evidence, (d, W) => (a(), s("blockquote", {
                key: W,
                class: J({ unfound: d.found === !1 })
              }, [
                t("p", null, "“" + r(d.quote) + "”", 1),
                t("cite", null, [
                  U(r(d.section), 1),
                  d.page !== void 0 && d.page !== null ? (a(), s(A, { key: 0 }, [
                    U(" · Page " + r(d.page), 1)
                  ], 64)) : y("", !0),
                  d.found === !1 ? (a(), s(A, { key: 1 }, [
                    U(" · not found word for word in the document")
                  ], 64)) : y("", !0)
                ])
              ], 2))), 128)),
              n.evidence.length ? y("", !0) : (a(), s("p", yi, "No evidence.")),
              n.reason || !n.verified && !n.failed ? (a(), s("p", ki, r(n.reason || "No reason recorded"), 1)) : y("", !0)
            ], 512), [
              [Ke, u.value === n.path && !n.failed]
            ])
          ], 2))), 128))
        ]),
        _: 1
      }, 8, ["node"])
    ]));
  }
}), $i = { class: "test" }, xi = { class: "run-bar" }, wi = { class: "run-input" }, Vi = { class: "muted run-note" }, Si = {
  key: 0,
  class: "empty"
}, Ci = {
  key: 1,
  class: "run-failed",
  role: "alert"
}, Ei = {
  key: 2,
  class: "eval-warning",
  role: "status"
}, qi = {
  key: 3,
  class: "test-grid"
}, Ui = { class: "block" }, Ni = { class: "block-head" }, Fi = { class: "muted push" }, Ai = { class: "block" }, Mi = { class: "timeline" }, Ri = { class: "tl-icon" }, Li = { class: "tl-main" }, Bi = { class: "tl-head" }, Oi = { class: "muted push" }, Pi = { class: "tl-bar" }, Ti = { class: "muted" }, ji = {
  key: 0,
  class: "tl-msg"
}, Di = {
  key: 1,
  class: "chips"
}, Ii = /* @__PURE__ */ G({
  __name: "TestPanel",
  props: {
    result: {},
    retention: {},
    running: { type: Boolean },
    canRun: { type: Boolean }
  },
  emits: ["run"],
  setup(e, { emit: o }) {
    const l = e, u = o, i = M(""), m = (N) => `${(N / 1e3).toFixed(1)}s`, h = q(() => Math.max(1, ...l.result?.trace.map((N) => N.duration_ms) ?? [1])), c = { read: { label: "Read document", icon: "tabler:file-text" }, highlight: { label: "Highlighter", icon: "tabler:highlight" } }, k = (N) => c[N]?.label ?? xe[N] ?? N, C = (N) => c[N]?.icon ?? it[N] ?? "tabler:point";
    return (N, p) => (a(), s("div", $i, [
      t("section", xi, [
        t("div", wi, [
          f(Lt, {
            value: i.value,
            onSelect: p[0] || (p[0] = (g) => i.value = g)
          }, null, 8, ["value"])
        ]),
        f(b(ce), {
          label: e.running ? "Extracting…" : "Run extraction",
          loading: e.running,
          disabled: !i.value || e.running || !e.canRun,
          onClick: p[1] || (p[1] = (g) => u("run", i.value))
        }, null, 8, ["label", "loading", "disabled"]),
        t("p", Vi, r(e.canRun ? "" : "Add fields in the Builder first. ") + "Processed documents and runs expire after " + r(e.retention) + ".", 1)
      ]),
      e.result ? y("", !0) : (a(), s("p", Si, "No extraction results yet.")),
      e.result?.status === "failed" ? (a(), s("p", Ci, [
        f(b(L), { icon: "tabler:alert-triangle" }),
        U("The run stopped: " + r(e.result.error), 1)
      ])) : y("", !0),
      e.result?.status === "partial" ? (a(), s("p", Ei, [
        f(b(L), { icon: "tabler:alert-triangle" }),
        p[2] || (p[2] = U("Partial result · Some fields failed. Successful values are available below.", -1))
      ])) : y("", !0),
      e.result ? (a(), s("div", qi, [
        t("section", Ui, [
          t("header", Ni, [
            p[3] || (p[3] = t("h2", { class: "block-title" }, "Values", -1)),
            t("span", Fi, [
              U(r(e.result.tokens.toLocaleString()) + " tokens · " + r(m(e.result.duration_ms)), 1),
              e.result.page_range ? (a(), s(A, { key: 0 }, [
                U(" · Pages " + r(e.result.page_range.first) + "–" + r(e.result.page_range.last), 1)
              ], 64)) : e.result.pages ? (a(), s(A, { key: 1 }, [
                U(" · " + r(e.result.pages) + " pages", 1)
              ], 64)) : y("", !0)
            ])
          ]),
          f(Pt, {
            fields: e.result.fields,
            "page-range": e.result.page_range
          }, null, 8, ["fields", "page-range"])
        ]),
        t("section", Ai, [
          p[4] || (p[4] = t("header", { class: "block-head" }, [
            t("h2", { class: "block-title" }, "Steps")
          ], -1)),
          t("ol", Mi, [
            (a(!0), s(A, null, z(e.result.trace, (g, E) => (a(), s("li", {
              key: E,
              class: J(g.status)
            }, [
              t("span", Ri, [
                f(b(L), {
                  icon: C(g.kind)
                }, null, 8, ["icon"])
              ]),
              t("div", Li, [
                t("div", Bi, [
                  t("strong", null, r(k(g.kind)), 1),
                  t("span", Oi, r(m(g.duration_ms)), 1)
                ]),
                t("span", Pi, [
                  t("span", {
                    style: Le({ width: `${Math.max(4, g.duration_ms / h.value * 100)}%` })
                  }, null, 4)
                ]),
                t("p", Ti, [
                  U(r(g.scope), 1),
                  g.pages ? (a(), s(A, { key: 0 }, [
                    U(" · Pages " + r(g.pages.first) + "–" + r(g.pages.last), 1)
                  ], 64)) : y("", !0),
                  g.model ? (a(), s(A, { key: 1 }, [
                    U(" · " + r(g.model), 1)
                  ], 64)) : y("", !0),
                  U(" · " + r((g.input_tokens + g.output_tokens).toLocaleString()) + " tokens", 1)
                ]),
                g.message ? (a(), s("p", ji, r(g.message), 1)) : y("", !0),
                g.queries?.length ? (a(), s("div", Di, [
                  (a(!0), s(A, null, z(g.queries, (n) => (a(), s("span", {
                    key: n,
                    class: "chip"
                  }, r(n), 1))), 128))
                ])) : y("", !0)
              ])
            ], 2))), 128))
          ])
        ])
      ])) : y("", !0)
    ]));
  }
});
function Ye(e, o = /* @__PURE__ */ new Date()) {
  const l = new Date(e);
  return l.toDateString() === o.toDateString() ? l.toLocaleTimeString(void 0, { hour: "numeric", minute: "2-digit" }) : l.getFullYear() === o.getFullYear() ? l.toLocaleString(void 0, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : l.toLocaleDateString(void 0, { year: "numeric", month: "short", day: "numeric" });
}
const zi = { class: "evals" }, Wi = { class: "block eval-run" }, Hi = { class: "eval-run-main" }, Gi = { class: "block-title" }, Ki = {
  key: 0,
  class: "eval-note"
}, Qi = {
  key: 0,
  class: "eval-progress",
  role: "status"
}, Ji = { class: "bar" }, Yi = { class: "muted" }, Xi = { class: "stat-row" }, Zi = { class: "stat" }, _i = { class: "stat-label" }, eu = { class: "stat-value" }, tu = { class: "stat" }, lu = { class: "stat-value" }, au = { class: "stat-delta flat" }, nu = { class: "stat" }, su = { class: "stat-value" }, ou = {
  key: 0,
  class: "stat-delta flat"
}, iu = { class: "stat" }, uu = { class: "stat-value" }, du = {
  key: 0,
  class: "stat-delta flat"
}, ru = { class: "block" }, cu = { class: "block-head" }, vu = {
  key: 0,
  class: "compare-pick push"
}, mu = ["value"], pu = ["value"], bu = {
  key: 0,
  class: "block-empty"
}, fu = {
  key: 1,
  class: "table-scroll"
}, gu = { key: 0 }, hu = { key: 1 }, yu = { class: "mono" }, ku = { class: "acc strong" }, $u = { class: "bar" }, xu = { class: "muted" }, wu = {
  key: 0,
  class: "muted"
}, Vu = { key: 1 }, Su = {
  key: 1,
  class: "muted"
}, Cu = {
  key: 1,
  class: "block"
}, Eu = { class: "table-scroll" }, qu = { class: "metric-table result-matrix" }, Uu = ["aria-expanded", "onClick"], Nu = {
  key: 0,
  class: "badge",
  "data-status": "partial"
}, Fu = ["colspan"], Au = {
  key: 0,
  class: "cell-state"
}, Mu = ["data-error-kind", "title"], Ru = ["data-label"], Lu = ["title"], Bu = { class: "result-detail-title" }, Ou = ["data-error-kind", "title"], Pu = ["title"], Tu = { class: "cmp" }, ju = ["title"], Du = { class: "cmp" }, Iu = ["title"], zu = { class: "value-checks" }, Wu = {
  key: 1,
  class: "chip",
  "aria-label": "Verification method"
}, Hu = { class: "muted case-meta" }, Gu = { class: "block" }, Ku = { class: "block-head" }, Qu = { class: "count" }, Ju = ["title"], Yu = ["onUpdate:modelValue"], Xu = ["onUpdate:modelValue"], Zu = ["onUpdate:modelValue", "placeholder"], _u = ["onUpdate:modelValue", "type"], ed = {
  key: 0,
  class: "error",
  role: "alert"
}, td = { class: "row" }, ld = {
  key: 1,
  class: "block-empty"
}, ad = {
  key: 2,
  class: "block-empty"
}, nd = {
  key: 3,
  class: "table-scroll"
}, sd = { class: "metric-table case-table" }, od = { class: "case-values" }, id = ["title"], ud = ["title"], dd = { class: "num" }, rd = ["aria-label", "disabled", "onClick"], cd = {
  key: 2,
  class: "block"
}, vd = { class: "block-head" }, md = { class: "count" }, pd = { class: "eval-history" }, bd = ["aria-current", "onClick"], fd = ["data-status"], gd = { class: "muted" }, hd = { class: "push" }, yd = /* @__PURE__ */ G({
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
  setup(e, { emit: o }) {
    const l = e, u = o, i = M(!1), m = M(""), h = M({}), c = M("");
    fe(() => l.addedCaseId, () => {
      i.value = !1, m.value = "", h.value = {};
    });
    function k(V, w) {
      return V.type === "number" ? Number(w) : V.type === "boolean" ? w === "true" : V.type === "list" || V.type === "object" ? JSON.parse(w) : w;
    }
    function C() {
      c.value = "";
      const V = {};
      try {
        for (const w of l.fields) {
          const x = String(h.value[K(w)] ?? "").trim();
          x && Ut(V, K(w), k(w, x));
        }
      } catch {
        c.value = 'Lists and objects need valid JSON, for example ["a","b"] or {"city":"Hamburg"}.';
        return;
      }
      u("add-case", { upload_id: m.value, expected: V });
    }
    const N = q(() => l.evaluations.find((V) => !We(V))), p = q(() => l.evaluations.filter(We)), g = q(() => l.evaluation), E = q(() => ({ done: (g.value?.results ?? []).filter((w) => w.status !== "queued").length, total: g.value?.case_count ?? 0 })), n = M();
    fe(() => g.value?.id, () => {
      n.value = void 0;
    });
    const d = q(() => {
      if (!g.value) return;
      if (n.value) return p.value.find((w) => w.id === n.value);
      const V = p.value.findIndex((w) => w.id === g.value.id);
      return V >= 0 ? p.value[V + 1] : p.value[0];
    }), W = q(() => (g.value?.metrics ?? []).map((V) => ({ ...V, before: d.value?.metrics.find((w) => w.field === V.field) }))), R = q(() => (g.value?.fields ?? []).map(K)), F = q(() => Be(l.fields.map(K))), P = (V, w) => V.scores.find((x) => x.field === w), Q = M(), I = (V) => `${Math.round(V * 100)}%`, j = (V) => {
      const w = Math.round(V * 100);
      return `${w > 0 ? "+" : w < 0 ? "−" : "±"}${Math.abs(w)} pts`;
    }, B = (V) => Math.round(V * 100) > 0 ? "up" : Math.round(V * 100) < 0 ? "down" : "flat", re = (V) => V >= 6e4 ? `${Math.floor(V / 6e4)}m ${Math.round(V % 6e4 / 1e3)}s` : `${(V / 1e3).toFixed(1)}s`, ue = (V) => V == null || V === "" ? "—" : typeof V == "string" ? V : Array.isArray(V) && V.every((w) => typeof w != "object") ? V.join(", ") : JSON.stringify(V), te = (V) => V !== null && typeof V == "object" && !(Array.isArray(V) && V.every((w) => typeof w != "object")), se = (V) => V ? V.failed ? "fail" : V.score >= 0.999 ? "pass" : V.score > 0 ? "partial" : "fail" : "none", $e = (V) => (V.results ?? []).filter((w) => w.status === "completed").length, D = { queued: "Queued", running: "Running", completed: "Completed", partial: "Partial", failed: "Failed" };
    return (V, w) => (a(), s("div", zi, [
      t("section", Wi, [
        t("div", Hi, [
          t("div", null, [
            t("h2", Gi, "Evaluate revision " + r(e.revision), 1),
            w[6] || (w[6] = t("p", { class: "muted" }, "Runs every case below with the saved configuration and scores each field against the expected value.", -1)),
            e.changed ? (a(), s("p", Ki, [
              f(b(L), { icon: "tabler:info-circle" }),
              w[5] || (w[5] = U("Unsaved changes are not evaluated. Save first to measure them.", -1))
            ])) : y("", !0)
          ]),
          f(b(ce), {
            label: N.value ? "Evaluating…" : "Run all cases",
            loading: e.starting || !!N.value,
            disabled: !e.cases.length || !e.fields.length || !!N.value || e.starting,
            onClick: w[0] || (w[0] = (x) => u("evaluate"))
          }, null, 8, ["label", "loading", "disabled"])
        ]),
        g.value && !b(We)(g.value) ? (a(), s("div", Qi, [
          t("span", Ji, [
            t("span", {
              style: Le({ width: I(E.value.total ? E.value.done / E.value.total : 0) })
            }, null, 4)
          ]),
          t("span", Yi, r(D[g.value.status]) + " · " + r(E.value.done) + " of " + r(E.value.total) + " cases", 1)
        ])) : y("", !0)
      ]),
      g.value && b(We)(g.value) ? (a(), s(A, { key: 0 }, [
        g.value.error ? (a(), s("p", {
          key: 0,
          class: J(g.value.status === "failed" ? "run-failed" : "eval-warning"),
          role: "alert"
        }, [
          f(b(L), { icon: "tabler:alert-triangle" }),
          U(r(g.value.error), 1)
        ], 2)) : y("", !0),
        t("div", Xi, [
          t("div", Zi, [
            t("span", _i, "Accuracy · revision " + r(g.value.config_revision), 1),
            t("span", eu, r(I(b(Ce)(g.value))), 1),
            d.value ? (a(), s("span", {
              key: 0,
              class: J(["stat-delta", B(b(Ce)(g.value) - b(Ce)(d.value))])
            }, r(j(b(Ce)(g.value) - b(Ce)(d.value))) + " vs revision " + r(d.value.config_revision), 3)) : y("", !0)
          ]),
          t("div", tu, [
            w[7] || (w[7] = t("span", { class: "stat-label" }, "Cases", -1)),
            t("span", lu, [
              U(r($e(g.value)), 1),
              t("small", null, " / " + r(g.value.case_count), 1)
            ]),
            t("span", au, r((g.value.results ?? []).filter((x) => x.status === "partial").length) + " partial · " + r((g.value.results ?? []).filter((x) => x.status === "failed").length) + " failed", 1)
          ]),
          t("div", nu, [
            w[8] || (w[8] = t("span", { class: "stat-label" }, "Tokens", -1)),
            t("span", su, r(g.value.tokens.toLocaleString()), 1),
            d.value ? (a(), s("span", ou, r(d.value.tokens.toLocaleString()) + " before", 1)) : y("", !0)
          ]),
          t("div", iu, [
            w[9] || (w[9] = t("span", { class: "stat-label" }, "Model time", -1)),
            t("span", uu, r(re(g.value.duration_ms)), 1),
            d.value ? (a(), s("span", du, r(re(d.value.duration_ms)) + " before", 1)) : y("", !0)
          ])
        ]),
        t("section", ru, [
          t("header", cu, [
            w[11] || (w[11] = t("h2", { class: "block-title" }, "Field accuracy", -1)),
            p.value.length > 1 ? (a(), s("label", vu, [
              w[10] || (w[10] = t("span", { class: "muted" }, "Compare with", -1)),
              t("select", {
                value: d.value?.id,
                "aria-label": "Baseline evaluation",
                onChange: w[1] || (w[1] = (x) => n.value = x.target.value)
              }, [
                (a(!0), s(A, null, z(p.value.filter((x) => x.id !== g.value.id), (x) => (a(), s("option", {
                  key: x.id,
                  value: x.id
                }, "Revision " + r(x.config_revision) + " · " + r(b(Ye)(x.created_at)), 9, pu))), 128))
              ], 40, mu)
            ])) : y("", !0)
          ]),
          W.value.length ? (a(), s("div", fu, [
            t("table", {
              class: J(["metric-table accuracy-table", { comparing: !!d.value }])
            }, [
              t("thead", null, [
                t("tr", null, [
                  w[12] || (w[12] = t("th", null, "Field", -1)),
                  w[13] || (w[13] = t("th", null, "Accuracy", -1)),
                  w[14] || (w[14] = t("th", null, "Verified", -1)),
                  d.value ? (a(), s("th", gu, "Revision " + r(d.value.config_revision), 1)) : y("", !0),
                  d.value ? (a(), s("th", hu, "Change")) : y("", !0)
                ])
              ]),
              t("tbody", null, [
                (a(!0), s(A, null, z(W.value, (x) => (a(), s("tr", {
                  key: x.field
                }, [
                  t("td", yu, r(x.field), 1),
                  t("td", null, [
                    t("span", ku, [
                      t("span", $u, [
                        t("span", {
                          style: Le({ width: I(x.accuracy) })
                        }, null, 4)
                      ]),
                      U(r(I(x.accuracy)), 1)
                    ])
                  ]),
                  t("td", xu, r(I(x.verified)), 1),
                  d.value ? (a(), s("td", wu, r(x.before ? I(x.before.accuracy) : "—"), 1)) : y("", !0),
                  d.value ? (a(), s("td", Vu, [
                    x.before ? (a(), s("span", {
                      key: 0,
                      class: J(["trend", B(x.accuracy - x.before.accuracy)])
                    }, [
                      f(b(L), {
                        icon: B(x.accuracy - x.before.accuracy) === "up" ? "tabler:trending-up" : B(x.accuracy - x.before.accuracy) === "down" ? "tabler:trending-down" : "tabler:minus"
                      }, null, 8, ["icon"]),
                      U(r(j(x.accuracy - x.before.accuracy)), 1)
                    ], 2)) : (a(), s("span", Su, "New field"))
                  ])) : y("", !0)
                ]))), 128))
              ])
            ], 2)
          ])) : (a(), s("p", bu, "No case completed, so there is no accuracy to show."))
        ])
      ], 64)) : y("", !0),
      g.value?.results?.length ? (a(), s("section", Cu, [
        w[19] || (w[19] = t("header", { class: "block-head" }, [
          t("h2", { class: "block-title" }, "Results by case"),
          t("span", { class: "muted push matrix-hint" }, "Select a case to compare values")
        ], -1)),
        t("div", Eu, [
          t("table", qu, [
            t("thead", null, [
              t("tr", null, [
                w[15] || (w[15] = t("th", null, "Document", -1)),
                (a(!0), s(A, null, z(R.value, (x) => (a(), s("th", {
                  key: x,
                  class: "mono"
                }, r(x), 1))), 128))
              ])
            ]),
            t("tbody", null, [
              (a(!0), s(A, null, z(g.value.results, (x) => (a(), s("tr", {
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
                  ], 8, Uu),
                  x.status === "partial" ? (a(), s("span", Nu, "Partial")) : y("", !0)
                ]),
                x.status === "queued" || x.status === "failed" ? (a(), s("td", {
                  key: 0,
                  colspan: R.value.length,
                  class: "muted"
                }, [
                  x.status === "queued" ? (a(), s("span", Au, [
                    f(b(L), {
                      icon: "tabler:loader-2",
                      class: "spin"
                    }),
                    w[16] || (w[16] = U("Waiting", -1))
                  ])) : (a(), s("span", {
                    key: 1,
                    class: "cell-state fail",
                    "data-error-kind": x.error?.kind,
                    title: x.error?.kind
                  }, [
                    f(b(L), { icon: "tabler:alert-triangle" }),
                    U(r(x.error?.message), 1)
                  ], 8, Mu))
                ], 8, Fu)) : (a(!0), s(A, { key: 1 }, z(R.value, (O) => (a(), s("td", {
                  key: O,
                  "data-label": O
                }, [
                  t("span", {
                    class: J(["cell", se(P(x, O))]),
                    title: ue(P(x, O)?.value)
                  }, r(P(x, O)?.failed ? "Failed" : P(x, O) ? I(P(x, O).score) : "—"), 11, Lu)
                ], 8, Ru))), 128))
              ], 2))), 128))
            ])
          ])
        ]),
        (a(!0), s(A, null, z(g.value.results.filter((x) => x.case_id === Q.value), (x) => (a(), s("div", {
          key: x.case_id,
          class: "result-detail"
        }, [
          t("h3", Bu, r(x.upload_name), 1),
          x.error ? (a(), s("p", {
            key: 0,
            class: "muted",
            "data-error-kind": x.error.kind,
            title: x.error.kind
          }, r(x.error.message), 9, Ou)) : y("", !0),
          f(Me, {
            node: b(Be)(x.scores.map((O) => O.field))
          }, {
            default: be(({ index: O }) => [
              (a(!0), s(A, null, z([x.scores[O]], (T) => (a(), s("dl", {
                key: T.field,
                class: "compare"
              }, [
                t("dt", {
                  class: "mono",
                  title: T.field
                }, r(T.field.split(".").at(-1)), 9, Pu),
                t("dd", null, [
                  t("div", Tu, [
                    w[17] || (w[17] = t("span", { class: "cmp-label" }, "Expected", -1)),
                    te(T.expected) ? (a(), Y(He, {
                      key: 0,
                      value: T.expected
                    }, null, 8, ["value"])) : (a(), s("span", {
                      key: 1,
                      class: "cmp-text",
                      title: ue(T.expected)
                    }, r(ue(T.expected)), 9, ju))
                  ]),
                  t("div", Du, [
                    w[18] || (w[18] = t("span", { class: "cmp-label" }, "Extracted", -1)),
                    T.failed ? (a(), Y(Ot, {
                      key: 0,
                      error: T.error
                    }, null, 8, ["error"])) : te(T.value) ? (a(), Y(He, {
                      key: 1,
                      value: T.value
                    }, null, 8, ["value"])) : (a(), s("span", {
                      key: 2,
                      class: "cmp-text",
                      title: ue(T.value)
                    }, r(ue(T.value)), 9, Iu))
                  ]),
                  t("span", zu, [
                    t("span", {
                      class: J(["cell", se(T)])
                    }, r(T.failed ? "Failed" : I(T.score)), 3),
                    T.failed ? y("", !0) : (a(), s("span", {
                      key: 0,
                      class: J(["chip", T.verified ? "primary" : "warn"])
                    }, [
                      f(b(L), {
                        icon: T.verified ? "tabler:shield-check" : "tabler:shield-question"
                      }, null, 8, ["icon"]),
                      U(r(T.verified ? "Verified" : "Unverified"), 1)
                    ], 2)),
                    T.verification ? (a(), s("span", Wu, r(b(Bt)(T.verification)), 1)) : y("", !0)
                  ])
                ])
              ]))), 128))
            ]),
            _: 2
          }, 1032, ["node"]),
          t("p", Hu, r(x.tokens.toLocaleString()) + " tokens · " + r(re(x.duration_ms)), 1)
        ]))), 128))
      ])) : y("", !0),
      t("section", Gu, [
        t("header", Ku, [
          w[20] || (w[20] = t("h2", { class: "block-title" }, "Cases", -1)),
          t("span", Qu, r(e.cases.length), 1),
          f(b(ce), {
            label: "Add case",
            size: "small",
            severity: "secondary",
            class: "push",
            disabled: !e.fields.length,
            onClick: w[2] || (w[2] = (x) => i.value = !i.value)
          }, null, 8, ["disabled"])
        ]),
        i.value ? (a(), s("form", {
          key: 0,
          class: "case-form",
          onSubmit: pe(C, ["prevent"])
        }, [
          t("label", null, [
            w[21] || (w[21] = U("Document", -1)),
            f(Lt, {
              value: m.value,
              onSelect: w[3] || (w[3] = (x) => {
                m.value = x;
              })
            }, null, 8, ["value"])
          ]),
          w[24] || (w[24] = t("p", { class: "muted" }, "Enter what the document states. Leave a field blank when the document does not state it; the case then expects Docscout to report it missing.", -1)),
          f(Me, { node: F.value }, {
            default: be(({ index: x }) => [
              (a(!0), s(A, null, z([e.fields[x]], (O) => (a(), s("label", {
                key: b(K)(O)
              }, [
                t("span", {
                  class: "mono",
                  title: b(K)(O)
                }, r(O.name), 9, Ju),
                O.type === "boolean" ? H((a(), s("select", {
                  key: 0,
                  "onUpdate:modelValue": (T) => h.value[b(K)(O)] = T
                }, [...w[22] || (w[22] = [
                  t("option", { value: "" }, "Not stated", -1),
                  t("option", { value: "true" }, "Yes", -1),
                  t("option", { value: "false" }, "No", -1)
                ])], 8, Yu)), [
                  [Ge, h.value[b(K)(O)]]
                ]) : O.type === "enum" ? H((a(), s("select", {
                  key: 1,
                  "onUpdate:modelValue": (T) => h.value[b(K)(O)] = T
                }, [
                  w[23] || (w[23] = t("option", { value: "" }, "Not stated", -1)),
                  (a(!0), s(A, null, z(O.enum_values, (T) => (a(), s("option", { key: T }, r(T), 1))), 128))
                ], 8, Xu)), [
                  [Ge, h.value[b(K)(O)]]
                ]) : O.type === "object" || O.type === "list" ? H((a(), s("textarea", {
                  key: 2,
                  "onUpdate:modelValue": (T) => h.value[b(K)(O)] = T,
                  rows: "2",
                  placeholder: O.type === "list" ? '["first", "second"]' : '{"key": "value"}'
                }, null, 8, Zu)), [
                  [ee, h.value[b(K)(O)]]
                ]) : H((a(), s("input", {
                  key: 3,
                  "onUpdate:modelValue": (T) => h.value[b(K)(O)] = T,
                  type: O.type === "number" ? "number" : O.type === "date" ? "date" : "text",
                  placeholder: "Not stated"
                }, null, 8, _u)), [
                  [rl, h.value[b(K)(O)]]
                ])
              ]))), 128))
            ]),
            _: 1
          }, 8, ["node"]),
          c.value ? (a(), s("p", ed, r(c.value), 1)) : y("", !0),
          t("div", td, [
            f(b(ce), {
              label: "Save case",
              size: "small",
              type: "submit",
              disabled: !m.value,
              loading: e.saving
            }, null, 8, ["disabled", "loading"]),
            f(b(ce), {
              label: "Cancel",
              size: "small",
              severity: "secondary",
              text: "",
              onClick: w[4] || (w[4] = (x) => i.value = !1)
            })
          ])
        ], 32)) : y("", !0),
        e.fields.length ? !e.cases.length && !i.value ? (a(), s("p", ad, "No cases yet. Add a document with the values you expect, then run all cases to measure this configuration.")) : e.cases.length ? (a(), s("div", nd, [
          t("table", sd, [
            w[25] || (w[25] = t("thead", null, [
              t("tr", null, [
                t("th", null, "Document"),
                t("th", null, "Expected values"),
                t("th")
              ])
            ], -1)),
            t("tbody", null, [
              (a(!0), s(A, null, z(e.cases, (x) => (a(), s("tr", {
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
                  t("div", od, [
                    f(Me, { node: F.value }, {
                      default: be(({ index: O }) => [
                        (a(!0), s(A, null, z([b(At)(x.expected, b(K)(e.fields[O]))], (T) => (a(), s("div", {
                          key: O,
                          class: "case-value"
                        }, [
                          t("strong", {
                            title: b(K)(e.fields[O])
                          }, r(e.fields[O].name), 9, id),
                          te(T) ? (a(), Y(He, {
                            key: 0,
                            value: T
                          }, null, 8, ["value"])) : (a(), s("span", {
                            key: 1,
                            class: J(["case-text", { muted: T === void 0 }]),
                            title: T === void 0 ? "Not stated" : ue(T)
                          }, r(T === void 0 ? "Not stated" : ue(T)), 11, ud))
                        ]))), 128))
                      ]),
                      _: 2
                    }, 1032, ["node"])
                  ])
                ]),
                t("td", dd, [
                  t("button", {
                    type: "button",
                    class: "kx-iconbtn kx-focus-outline",
                    "aria-label": `Remove case ${x.upload_name}`,
                    disabled: e.saving,
                    onClick: (O) => u("delete-case", x.id)
                  }, [
                    f(b(L), { icon: "tabler:trash" })
                  ], 8, rd)
                ])
              ]))), 128))
            ])
          ])
        ])) : y("", !0) : (a(), s("p", ld, "Add a field in the Builder, then add documents with the values you expect."))
      ]),
      e.evaluations.length ? (a(), s("section", cd, [
        t("header", vd, [
          w[26] || (w[26] = t("h2", { class: "block-title" }, "History", -1)),
          t("span", md, r(e.evaluations.length), 1)
        ]),
        t("ul", pd, [
          (a(!0), s(A, null, z(e.evaluations, (x) => (a(), s("li", {
            key: x.id
          }, [
            t("button", {
              type: "button",
              class: J({ active: g.value?.id === x.id }),
              "aria-current": g.value?.id === x.id,
              onClick: (O) => u("open", x.id)
            }, [
              t("span", {
                class: "badge",
                "data-status": x.status
              }, r(D[x.status]), 9, fd),
              t("span", null, "Revision " + r(x.config_revision), 1),
              t("span", gd, r(b(Ye)(x.created_at)), 1),
              t("strong", hd, r(x.status === "completed" || x.status === "partial" ? I(b(Ce)(x)) : "—"), 1)
            ], 10, bd)
          ]))), 128))
        ])
      ])) : y("", !0)
    ]));
  }
}), kd = { class: "section-head" }, $d = { class: "muted" }, xd = {
  key: 0,
  class: "empty"
}, wd = {
  key: 1,
  class: "table-scroll"
}, Vd = { class: "metric-table runs-table" }, Sd = ["aria-label", "aria-expanded", "onClick"], Cd = { class: "caller" }, Ed = {
  key: 0,
  class: "muted"
}, qd = ["data-status"], Ud = {
  class: "num",
  "data-label": "Time"
}, Nd = {
  class: "num",
  "data-label": "Tokens"
}, Fd = {
  class: "muted",
  "data-label": "Expires"
}, Ad = {
  key: 0,
  class: "result-detail"
}, Md = { colspan: "6" }, Rd = /* @__PURE__ */ G({
  __name: "RunsPanel",
  props: {
    runs: {},
    retention: {}
  },
  setup(e) {
    const o = M(), l = { ui: { label: "Test tab", icon: "tabler:player-play" }, agent: { label: "Agent", icon: "tabler:robot" }, eval: { label: "Evaluation", icon: "tabler:chart-bar" }, workflow: { label: "Workflow", icon: "tabler:route" } };
    return (u, i) => (a(), s(A, null, [
      t("div", kd, [
        i[0] || (i[0] = t("h2", null, "Recent runs", -1)),
        t("span", $d, "Runs expire after " + r(e.retention), 1)
      ]),
      e.runs.length ? (a(), s("div", wd, [
        t("table", Vd, [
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
            (a(!0), s(A, null, z(e.runs, (m) => (a(), s(A, {
              key: m.id
            }, [
              t("tr", null, [
                t("td", null, [
                  t("button", {
                    type: "button",
                    class: "case-toggle",
                    "aria-label": `Show values for run ${m.id}`,
                    "aria-expanded": o.value === m.id,
                    onClick: (h) => o.value = o.value === m.id ? void 0 : m.id
                  }, [
                    f(b(L), {
                      icon: o.value === m.id ? "tabler:chevron-down" : "tabler:chevron-right"
                    }, null, 8, ["icon"]),
                    U(r(b(Ye)(m.created_at)), 1)
                  ], 8, Sd)
                ]),
                t("td", null, [
                  t("span", Cd, [
                    f(b(L), {
                      icon: l[m.caller].icon
                    }, null, 8, ["icon"]),
                    U(r(l[m.caller].label), 1)
                  ]),
                  m.result.page_range ? (a(), s("span", Ed, " · Pages " + r(m.result.page_range.first) + "–" + r(m.result.page_range.last), 1)) : y("", !0)
                ]),
                t("td", null, [
                  t("span", {
                    class: "badge",
                    "data-status": m.status
                  }, r(m.status === "completed" ? "Completed" : m.status === "partial" ? "Partial" : "Failed"), 9, qd)
                ]),
                t("td", Ud, r((m.duration_ms / 1e3).toFixed(1)) + "s", 1),
                t("td", Nd, r(Number(m.tokens).toLocaleString()), 1),
                t("td", Fd, r(b(Ye)(m.expires_at)), 1)
              ]),
              o.value === m.id ? (a(), s("tr", Ad, [
                t("td", Md, [
                  f(Pt, {
                    fields: m.result.fields,
                    "page-range": m.result.page_range
                  }, null, 8, ["fields", "page-range"])
                ])
              ])) : y("", !0)
            ], 64))), 128))
          ])
        ])
      ])) : (a(), s("p", xd, "No runs yet. Runs from the Test tab, agents, evaluations and Workflows appear here."))
    ], 64));
  }
}), Ld = {
  key: 0,
  role: "alert",
  class: "error banner"
}, Bd = /* @__PURE__ */ G({
  __name: "SharePopup",
  props: {
    id: {},
    title: {}
  },
  emits: ["close"],
  setup(e, { emit: o }) {
    const l = e, u = o, i = M(), m = M("");
    return Ue(async () => {
      try {
        await Ze("kickside-share", { timeoutMs: 8e3 });
      } catch (k) {
        m.value = `Sharing is unavailable: ${k instanceof Error ? k.message : String(k)}`;
        return;
      }
      const h = document.createElement("kickside-share"), c = encodeURIComponent(l.id);
      h.setAttribute("config", JSON.stringify({ resource_id: l.id, title: l.title, access_url: `/api/v1/component-access/grants/${c}`, share_url: `/api/v1/component-access/share/${c}` })), h.style.display = "block", h.addEventListener("close", () => u("close")), i.value?.appendChild(h);
    }), (h, c) => (a(), s("div", {
      ref_key: "host",
      ref: i
    }, [
      m.value ? (a(), s("p", Ld, r(m.value), 1)) : y("", !0)
    ], 512));
  }
}), Od = { class: "docscout" }, Pd = { class: "toolbar" }, Td = { class: "toolbar-lead" }, jd = { class: "crumb-row" }, Dd = { class: "crumb" }, Id = {
  class: "tabs",
  role: "tablist",
  "aria-label": "Docscout"
}, zd = ["id", "aria-selected", "aria-controls", "onClick"], Wd = { class: "toolbar-side" }, Hd = { class: "stats" }, Gd = ["title"], Kd = {
  key: 2,
  class: "unsaved"
}, Qd = {
  key: 0,
  class: "banner row wrap",
  role: "status"
}, Jd = {
  key: 1,
  role: "alert",
  class: "error banner"
}, Yd = {
  key: 3,
  id: "panel-Builder",
  role: "tabpanel",
  "aria-labelledby": "tab-Builder",
  class: "builder-body"
}, Xd = ["id", "aria-labelledby"], Zd = /* @__PURE__ */ G({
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
  setup(e, { emit: o }) {
    const l = e, u = o, i = M(), m = M(!1), h = M("Builder"), c = M($t()), k = M(""), C = M(""), N = q(() => l.snapshot.can_edit ? ["Builder", "Test", "Evals", "Runs"] : ["Test", "Runs"]);
    fe(h, () => {
      i.value && (i.value.scrollTop = 0);
    }, { flush: "post" });
    const p = M(), g = M(), E = q(() => l.snapshot.can_edit && p.value !== l.snapshot.expected_revision), n = q(() => E.value && g.value !== l.snapshot.expected_revision);
    function d(I) {
      return k.value === I.title && C.value === (I.description ?? "") && Fl(c.value, I.config);
    }
    function W() {
      const I = l.snapshot;
      c.value = structuredClone(lt(I.config ?? $t())), k.value = I.title, C.value = I.description ?? "", p.value = I.expected_revision, g.value = void 0;
    }
    fe(() => l.snapshot, (I, j) => {
      N.value.includes(h.value) || (h.value = N.value[0]), !(j && I.id === j.id && I.can_edit && j.can_edit && !d(j) && !d(I)) && W();
    }, { immediate: !0 });
    const R = q(() => l.snapshot.can_edit && !d(l.snapshot)), F = q(() => Nl(c.value)), P = q(() => Object.keys(xe).filter((I) => Qe(c.value, I)).length);
    function Q() {
      u("save", { title: k.value, description: C.value, config: structuredClone(lt(c.value)), expected_revision: p.value });
    }
    return (I, j) => (a(), s("main", Od, [
      t("div", Pd, [
        t("div", Td, [
          t("span", jd, [
            e.back ? (a(), s("button", {
              key: 0,
              type: "button",
              class: "kx-iconbtn kx-focus-outline",
              "aria-label": "All extractors",
              title: "All extractors",
              onClick: j[0] || (j[0] = (B) => u("back"))
            }, [
              f(b(L), { icon: "tabler:arrow-left" })
            ])) : y("", !0),
            t("span", Dd, r(e.snapshot.title), 1)
          ]),
          t("nav", Id, [
            (a(!0), s(A, null, z(N.value, (B) => (a(), s("button", {
              id: `tab-${B}`,
              key: B,
              role: "tab",
              "aria-selected": h.value === B,
              "aria-controls": `panel-${B}`,
              onClick: (re) => h.value = B
            }, r(B), 9, zd))), 128))
          ])
        ]),
        t("div", Wd, [
          e.snapshot.can_share ? (a(), Y(b(ce), {
            key: 0,
            severity: "secondary",
            outlined: "",
            size: "small",
            "aria-label": "Share",
            onClick: j[1] || (j[1] = (B) => m.value = !0)
          }, {
            default: be(() => [
              f(b(L), { icon: "tabler:share" }),
              j[11] || (j[11] = t("span", { class: "btn-label" }, "Share", -1))
            ]),
            _: 1
          })) : y("", !0),
          t("span", Hd, [
            U(r(e.snapshot.field_count) + " " + r(e.snapshot.field_count === 1 ? "field" : "fields"), 1),
            e.snapshot.can_edit ? (a(), s(A, { key: 0 }, [
              U(" · " + r(P.value) + " steps · revision " + r(e.snapshot.expected_revision), 1)
            ], 64)) : (a(), s(A, { key: 1 }, [
              U(" · Read access")
            ], 64))
          ]),
          e.snapshot.can_edit ? (a(), s(A, { key: 1 }, [
            E.value && !n.value ? (a(), Y(b(ce), {
              key: 0,
              label: "Reload saved",
              severity: "secondary",
              size: "small",
              onClick: W
            })) : y("", !0),
            F.value ? (a(), s("span", {
              key: 1,
              class: "invalid",
              role: "alert",
              title: F.value
            }, [
              f(b(L), { icon: "tabler:alert-circle" }),
              U(r(F.value), 1)
            ], 8, Gd)) : R.value ? (a(), s("span", Kd, "Unsaved")) : y("", !0),
            f(b(ce), {
              label: "Save",
              size: "small",
              loading: e.saving,
              disabled: !R.value || !!F.value || !k.value.trim(),
              onClick: Q
            }, null, 8, ["loading", "disabled"])
          ], 64)) : y("", !0)
        ])
      ]),
      n.value ? (a(), s("div", Qd, [
        t("span", null, "Saved configuration changed to revision " + r(e.snapshot.expected_revision) + ". Your edits are kept.", 1),
        f(b(ce), {
          label: "Reload saved",
          severity: "secondary",
          size: "small",
          onClick: W
        }),
        f(b(ce), {
          label: "Keep editing",
          severity: "secondary",
          text: "",
          size: "small",
          onClick: j[2] || (j[2] = (B) => g.value = e.snapshot.expected_revision)
        })
      ])) : y("", !0),
      e.error ? (a(), s("p", Jd, r(e.error), 1)) : y("", !0),
      m.value ? (a(), Y(Bd, {
        key: 2,
        id: e.snapshot.id,
        title: e.snapshot.title,
        onClose: j[3] || (j[3] = (B) => m.value = !1)
      }, null, 8, ["id", "title"])) : y("", !0),
      h.value === "Builder" && e.snapshot.can_edit ? (a(), s("div", Yd, [
        f(Xo, {
          title: k.value,
          "onUpdate:title": j[4] || (j[4] = (B) => k.value = B),
          description: C.value,
          "onUpdate:description": j[5] || (j[5] = (B) => C.value = B),
          config: c.value,
          retention: e.snapshot.retention,
          result: e.result
        }, null, 8, ["title", "description", "config", "retention", "result"])
      ])) : (a(), s("div", {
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
          h.value === "Test" ? (a(), Y(Ii, {
            key: 0,
            result: e.result,
            retention: e.snapshot.retention,
            running: e.running,
            "can-run": e.snapshot.field_count > 0,
            onRun: j[6] || (j[6] = (B) => u("run", B))
          }, null, 8, ["result", "retention", "running", "can-run"])) : y("", !0),
          h.value === "Evals" && e.snapshot.can_edit ? (a(), Y(yd, {
            key: 1,
            cases: e.snapshot.cases,
            "added-case-id": e.addedCaseId,
            fields: e.snapshot.config.fields,
            evaluations: e.evaluations,
            evaluation: e.evaluation,
            revision: e.snapshot.expected_revision,
            changed: R.value,
            saving: e.saving,
            starting: e.starting,
            onAddCase: j[7] || (j[7] = (B) => u("add-case", B)),
            onDeleteCase: j[8] || (j[8] = (B) => u("delete-case", B)),
            onEvaluate: j[9] || (j[9] = (B) => u("evaluate")),
            onOpen: j[10] || (j[10] = (B) => u("open-evaluation", B))
          }, null, 8, ["cases", "added-case-id", "fields", "evaluations", "evaluation", "revision", "changed", "saving", "starting"])) : y("", !0),
          h.value === "Runs" ? (a(), Y(Rd, {
            key: 2,
            runs: e.snapshot.runs,
            retention: e.snapshot.retention
          }, null, 8, ["runs", "retention"])) : y("", !0)
        ], 8, Xd)
      ], 512))
    ]));
  }
}), _d = {
  key: 1,
  class: "error pad-page",
  role: "alert"
}, er = {
  key: 2,
  class: "empty pad-page",
  role: "status"
}, or = /* @__PURE__ */ G({
  __name: "Extractor",
  props: {
    id: {},
    back: { type: Boolean }
  },
  emits: ["back"],
  setup(e, { emit: o }) {
    const l = e, u = o, i = M(), m = M(""), h = M(!1), c = M(!1), k = M(!1), C = M(), N = M(null), p = M([]), g = M();
    let E = [], n = 0, d = 0, W = 0, R;
    const F = (D) => D instanceof Error ? D.message : String(D), P = (D) => D === n;
    async function Q(D, V) {
      const w = ++W;
      V && (R = V);
      const x = () => P(D) && w === W;
      try {
        const O = l.id, T = await he.evaluations(O);
        if (!x()) return;
        p.value = T;
        const ge = R ?? T[0]?.id;
        if (ge) {
          const Pe = await he.evaluation(O, ge);
          if (!x() || Pe.id !== (R ?? ge)) return;
          g.value = Pe;
        }
      } catch (O) {
        x() && (m.value = F(O));
      }
    }
    async function I(D) {
      const V = ++d, w = () => P(D) && V === d;
      if (!l.id) {
        m.value = "No extractor selected.";
        return;
      }
      try {
        const x = await he.get(l.id);
        if (!w()) return;
        i.value = x, m.value = "", x.can_edit && await Q(D);
      } catch (x) {
        w() && (m.value = F(x));
      }
    }
    fe(() => l.id, (D, V) => {
      n++, R = void 0, E.forEach((x) => x()), E = [], C.value = void 0, i.value = void 0, N.value = null, p.value = [], g.value = void 0, m.value = "";
      const w = n;
      l.id && (E = [yt(`component.${l.id}`, () => I(w)), yt(`docscout.runs.${l.id}`, () => I(w))]), V !== void 0 && I(w);
    }, { immediate: !0 }), fl(() => I(n)), St(() => {
      n++, E.forEach((D) => D());
    });
    async function j(D) {
      const V = n;
      h.value = !0, m.value = "";
      try {
        const w = await D();
        if (P(V))
          return await I(V), w;
      } catch (w) {
        P(V) && (m.value = F(w));
      } finally {
        h.value = !1;
      }
    }
    const B = (D) => j(() => he.update(l.id, D));
    async function re(D) {
      const V = n, w = await j(() => he.addCase(l.id, D));
      w && P(V) && (C.value = w.id);
    }
    const ue = (D) => j(() => he.deleteCase(l.id, D));
    async function te(D) {
      const V = n;
      c.value = !0, m.value = "";
      try {
        const w = await he.run(l.id, D);
        P(V) && (N.value = w, await I(V));
      } catch (w) {
        if (P(V)) {
          const x = w?.response?.data?.error;
          m.value = i.value?.config?.stages.extract.reads === "pages" && x ? x : F(w);
        }
      } finally {
        c.value = !1;
      }
    }
    async function se() {
      const D = n;
      k.value = !0, m.value = "";
      try {
        const { eval_id: V } = await he.evaluate(l.id);
        P(D) && await Q(D, V);
      } catch (V) {
        P(D) && (m.value = F(V));
      } finally {
        k.value = !1;
      }
    }
    function $e(D) {
      Q(n, D);
    }
    return (D, V) => i.value ? (a(), Y(Zd, {
      key: 0,
      snapshot: i.value,
      "added-case-id": C.value,
      saving: h.value,
      running: c.value,
      starting: k.value,
      result: N.value,
      evaluations: p.value,
      evaluation: g.value,
      error: m.value,
      back: e.back,
      onBack: V[0] || (V[0] = (w) => u("back")),
      onRun: te,
      onSave: B,
      onAddCase: re,
      onDeleteCase: ue,
      onEvaluate: se,
      onOpenEvaluation: $e
    }, null, 8, ["snapshot", "added-case-id", "saving", "running", "starting", "result", "evaluations", "evaluation", "error", "back"])) : m.value ? (a(), s("p", _d, r(m.value), 1)) : (a(), s("p", er, "Loading Docscout…"));
  }
});
export {
  or as _,
  Ye as w
};
