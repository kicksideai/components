import { u as Le, a as Ye, P as ze } from "./wc-runtime-KZy793Ly.js";
import { defineComponent as F, computed as H, openBlock as i, createElementBlock as u, normalizeClass as Q, createVNode as y, unref as v, createElementVNode as t, renderSlot as oe, Fragment as R, renderList as T, createBlock as O, createCommentVNode as $, createTextVNode as I, toDisplayString as w, withKeys as xe, withCtx as P, withDirectives as W, vModelSelect as je, ref as A, useModel as Te, watch as le, vModelText as z, isRef as Me, withModifiers as de, mergeModels as Ue, onMounted as Ce, nextTick as Ge, onBeforeUnmount as Ve, vShow as Qe, shallowRef as Xe } from "vue";
import { Icon as N } from "@iconify/vue";
import { on as Pe, api as Ee, host as Ze, loadByTagName as Ne } from "@wippy-fe/proxy";
import et from "primevue/button";
import tt from "primevue/progressspinner";
import nt from "primevue/tag";
const it = { class: "kx-notice-text" }, qe = /* @__PURE__ */ F({
  __name: "KxNotice",
  props: {
    severity: { default: "info" }
  },
  emits: ["dismiss"],
  setup(e, { emit: n }) {
    const l = e, o = n, r = H(() => l.severity === "danger" ? "error" : l.severity), s = H(
      () => l.severity === "danger" ? "tabler:alert-triangle" : l.severity === "success" ? "tabler:circle-check" : "tabler:info-circle"
    );
    return (d, m) => (i(), u("div", {
      class: Q(["kx-notice", r.value]),
      role: "status"
    }, [
      y(v(N), {
        icon: s.value,
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      t("span", it, [
        oe(d.$slots, "default")
      ]),
      t("button", {
        type: "button",
        class: "kx-iconbtn sm",
        "aria-label": "Dismiss",
        onClick: m[0] || (m[0] = (p) => o("dismiss"))
      }, [
        y(v(N), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])
    ], 2));
  }
}), lt = {
  class: "kx-tabs",
  role: "tablist"
}, st = ["aria-selected", "tabindex", "onClick", "onKeydown"], ot = {
  key: 1,
  class: "kx-count"
}, at = /* @__PURE__ */ F({
  __name: "KxTabs",
  props: {
    tabs: {},
    active: {}
  },
  emits: ["select"],
  setup(e, { emit: n }) {
    const l = e, o = n;
    function r(s, d) {
      const m = s.key === "ArrowRight" ? 1 : s.key === "ArrowLeft" ? -1 : 0;
      if (!m && s.key !== "Home" && s.key !== "End") return;
      s.preventDefault();
      const p = l.tabs.length, b = s.key === "Home" ? 0 : s.key === "End" ? p - 1 : (d + m + p) % p, x = l.tabs[b];
      o("select", x.id), s.currentTarget.parentElement?.children[b]?.focus();
    }
    return (s, d) => (i(), u("div", lt, [
      (i(!0), u(R, null, T(e.tabs, (m, p) => (i(), u("button", {
        key: m.id,
        type: "button",
        class: Q(["kx-tab", { on: e.active === m.id }]),
        role: "tab",
        "aria-selected": e.active === m.id,
        tabindex: e.active === m.id ? 0 : -1,
        onClick: (b) => o("select", m.id),
        onKeydown: (b) => r(b, p)
      }, [
        m.icon ? (i(), O(v(N), {
          key: 0,
          icon: m.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
        I(" " + w(m.label) + " ", 1),
        m.count !== void 0 ? (i(), u("span", ot, w(m.count), 1)) : $("", !0)
      ], 42, st))), 128))
    ]));
  }
});
function fe(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function rt(e, n) {
  if (n == null) return n;
  switch (e) {
    case "boolean":
    case "checkbox":
      return typeof n == "boolean" ? n : n === "true" ? !0 : n === "false" ? !1 : n;
    case "number":
    case "integer": {
      if (typeof n == "number") return n;
      if (typeof n == "string" && n.trim() !== "") {
        const l = Number(n);
        if (!Number.isNaN(l)) return l;
      }
      return n;
    }
    case "object":
    case "array":
      if (typeof n == "string")
        try {
          const l = JSON.parse(n);
          if (l && typeof l == "object") return l;
        } catch {
        }
      return n;
    default:
      return n;
  }
}
function ut(e, n) {
  if (!n) return e;
  const l = {};
  for (const [o, r] of Object.entries(e))
    l[o] = rt(n[o], r);
  return l;
}
function Fe(e, n, l) {
  if (n !== void 0 && !n) return null;
  const o = fe(e) ? e : {}, r = [
    o,
    fe(o.data) ? o.data : null,
    fe(o.payload) ? o.payload : null,
    fe(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const s of r) {
    if (s.event !== "component.meta.changed" && s.event !== "component.deleting" && s.event !== "component.deleted") continue;
    const d = String(s.component_id || ""), m = String(o.topic || s.topic || "");
    if (n === void 0) {
      if (!d && (!m.startsWith("component.") || m === "component.")) continue;
    } else if (d && d !== n || !d && m !== `component.${n}`) continue;
    const p = d || n || m.slice(10);
    return s.event === "component.deleting" && typeof s.deletion_job_id == "string" && s.deletion_job_id ? { event: s.event, component_id: p, deletion_job_id: s.deletion_job_id } : s.event !== "component.meta.changed" ? { event: s.event, component_id: p } : {
      event: "component.meta.changed",
      component_id: p,
      meta: ut(fe(s.meta) ? s.meta : {}, l),
      deleted: Array.isArray(s.deleted) ? s.deleted.map(String) : []
    };
  }
  return null;
}
function Be(e, n, l) {
  const o = Fe(e, n, l);
  return o?.event === "component.meta.changed" ? o : null;
}
function dt(e, n) {
  const l = Fe(e, n);
  return l && l.event !== "component.meta.changed" ? l : null;
}
function ct(e, n, l) {
  if (!e) return null;
  const o = Pe(`component.${e}`, (r) => {
    const s = Be(r, e, l);
    s && n(s);
  });
  return typeof o == "function" ? o : null;
}
const vt = { class: "kx-formfield" }, bt = { class: "kx-formfield-label" }, pt = {
  key: 0,
  class: "kx-formfield-help"
}, B = /* @__PURE__ */ F({
  __name: "KxFormField",
  props: {
    label: {},
    help: {}
  },
  setup(e) {
    return (n, l) => (i(), u("label", vt, [
      t("span", bt, w(e.label), 1),
      oe(n.$slots, "default"),
      e.help ? (i(), u("small", pt, w(e.help), 1)) : $("", !0)
    ]));
  }
}), mt = ["aria-label"], ft = ["aria-checked", "tabindex", "onClick"], kt = {
  key: 1,
  class: "kx-seg-count"
}, Ke = /* @__PURE__ */ F({
  __name: "KxSegmented",
  props: {
    modelValue: {},
    label: {},
    options: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: n }) {
    const l = e, o = n;
    function r(s, d) {
      const m = l.options.findIndex((b) => b.value === l.modelValue), p = l.options[(m + s + l.options.length) % l.options.length];
      p && (d.preventDefault(), o("update:modelValue", p.value), Promise.resolve().then(() => d.currentTarget?.parentElement?.querySelector('[aria-checked="true"]')?.focus()));
    }
    return (s, d) => (i(), u("div", {
      class: "kx-seg",
      role: "radiogroup",
      "aria-label": e.label
    }, [
      (i(!0), u(R, null, T(e.options, (m) => (i(), u("button", {
        key: m.value,
        type: "button",
        role: "radio",
        class: Q(["kx-seg-opt", { on: m.value === e.modelValue }]),
        "aria-checked": m.value === e.modelValue,
        tabindex: m.value === e.modelValue ? 0 : -1,
        onClick: (p) => o("update:modelValue", m.value),
        onKeydown: [
          d[0] || (d[0] = xe((p) => r(1, p), ["right"])),
          d[1] || (d[1] = xe((p) => r(1, p), ["down"])),
          d[2] || (d[2] = xe((p) => r(-1, p), ["left"])),
          d[3] || (d[3] = xe((p) => r(-1, p), ["up"]))
        ]
      }, [
        m.icon ? (i(), O(v(N), {
          key: 0,
          icon: m.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
        I(w(m.label), 1),
        m.count ? (i(), u("span", kt, w(m.count), 1)) : $("", !0)
      ], 42, ft))), 128))
    ], 8, mt));
  }
}), yt = ["aria-checked", "aria-label", "disabled"], ht = {
  key: 0,
  class: "kx-switch-label"
}, ue = /* @__PURE__ */ F({
  __name: "KxToggle",
  props: {
    modelValue: { type: Boolean },
    label: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: n }) {
    const l = n;
    return (o, r) => (i(), u("label", {
      class: Q(["kx-switch", { disabled: e.disabled }])
    }, [
      t("button", {
        type: "button",
        role: "switch",
        class: "kx-switch-track",
        "aria-checked": e.modelValue,
        "aria-label": e.label,
        disabled: e.disabled,
        onClick: r[0] || (r[0] = (s) => l("update:modelValue", !e.modelValue))
      }, [...r[1] || (r[1] = [
        t("span", { class: "kx-switch-thumb" }, null, -1)
      ])], 8, yt),
      e.label ? (i(), u("span", ht, w(e.label), 1)) : $("", !0)
    ], 2));
  }
}), gt = ["value"], xt = ["value"], wt = ["value"], Oe = /* @__PURE__ */ F({
  __name: "Logic",
  props: {
    label: {},
    subject: {},
    sources: {}
  },
  setup(e) {
    const n = e;
    function l(r) {
      const s = n.sources.find((d) => d.id === r.target.value);
      s ? n.subject.when = { field: s.id, equals: s.type === "toggle" ? !0 : s.options?.[0] ?? "" } : delete n.subject.when;
    }
    const o = () => n.sources.find((r) => r.id === n.subject.when?.field)?.options ?? [!0, !1];
    return (r, s) => e.subject.when || e.sources.length ? (i(), u(R, { key: 0 }, [
      y(B, { label: e.label }, {
        default: P(() => [
          t("select", {
            class: "kx-nativeselect",
            value: e.subject.when?.field ?? "",
            onChange: l
          }, [
            s[1] || (s[1] = t("option", { value: "" }, "Always", -1)),
            (i(!0), u(R, null, T(e.sources, (d) => (i(), u("option", {
              key: d.id,
              value: d.id
            }, w(d.label), 9, xt))), 128))
          ], 40, gt)
        ]),
        _: 1
      }, 8, ["label"]),
      e.subject.when ? (i(), O(B, {
        key: 0,
        label: "Equals"
      }, {
        default: P(() => [
          W(t("select", {
            "onUpdate:modelValue": s[0] || (s[0] = (d) => e.subject.when.equals = d),
            class: "kx-nativeselect"
          }, [
            (i(!0), u(R, null, T(o(), (d) => (i(), u("option", {
              key: String(d),
              value: d
            }, w(d === !0 ? "Yes" : d === !1 ? "No" : d), 9, wt))), 128))
          ], 512), [
            [je, e.subject.when.equals]
          ])
        ]),
        _: 1
      })) : $("", !0)
    ], 64)) : $("", !0);
  }
});
function $t(e, n) {
  if (e && typeof e == "object") {
    const l = e, o = l.response?.data?.error;
    if (typeof o == "string") return o;
    if (o && typeof o == "object" && typeof o.message == "string")
      return o.message;
    if (typeof l.message == "string" && l.message) return l.message;
  }
  return n;
}
const ye = {
  text: ["Short text", "tabler:letter-t"],
  email: ["Email", "tabler:at"],
  textarea: ["Long text", "tabler:align-left"],
  date: ["Date", "tabler:calendar"],
  decimal: ["Decimal", "tabler:decimal"],
  toggle: ["Yes or no", "tabler:toggle-left"],
  choice: ["Choice", "tabler:circle-dot"],
  multi: ["Multiple answers", "tabler:list-check"],
  rating: ["Rating", "tabler:star"],
  ranking: ["Ranking", "tabler:list-numbers"],
  lookup: ["Lookup", "tabler:search"],
  file: ["Attachment", "tabler:paperclip"]
}, _t = 2, Ct = 4, Vt = 8, Ie = { version: "integer", live_revision: "integer", response_count: "integer" };
async function X(e, n = {}) {
  return (await Ee.post("/api/v1/forms/admin", { ...n, action: e })).data;
}
const he = (e) => JSON.parse(JSON.stringify(e)), We = (e) => new Date(e).toLocaleDateString(), Je = (e) => new Date(e).toLocaleString(), $e = (e, n, l, o = "Cancel") => Ze.confirm({
  header: e,
  message: n,
  acceptLabel: l,
  rejectLabel: o,
  acceptProps: { severity: "danger" },
  rejectProps: { severity: "secondary", outlined: !0 }
});
function Se() {
  const e = A(!1), n = A("");
  async function l(o) {
    if (!e.value) {
      e.value = !0, n.value = "";
      try {
        await o();
      } catch (r) {
        n.value = $t(r, "Forms cannot be reached.");
      } finally {
        e.value = !1;
      }
    }
  }
  return { busy: e, error: n, run: l };
}
const Ae = () => "f" + crypto.randomUUID().slice(0, 8);
function Re(e) {
  const n = { id: Ae(), label: ye[e][0], type: e };
  return e === "rating" && (n.options = ["1", "2", "3", "4", "5"]), ["choice", "lookup", "ranking", "multi"].includes(e) && (n.options = ["First option", "Second option"]), n;
}
function St(e) {
  const n = {
    title: "Untitled form",
    description: "",
    layout: "grid",
    theme: "forest",
    audience: "internal",
    sections: [
      {
        id: "contact",
        title: "Contact details",
        fields: [
          { id: "name", label: "Full name", type: "text", required: !0 },
          { id: "email", label: "Email address", type: "email", required: !0 }
        ]
      }
    ]
  };
  return e === "review" ? (n.title = "Property review", n.description = "Tell us about your property so we can prepare your review.", n.sections.push({
    id: "property",
    title: "Property details",
    repeated: !0,
    fields: [
      { id: "parcel", label: "Parcel number", type: "text", required: !0 },
      { id: "amount", label: "Assessed value", type: "decimal" },
      {
        id: "use",
        label: "Property use",
        type: "choice",
        required: !0,
        wide: !0,
        control: "cards",
        options: ["Residential", "Commercial"]
      },
      {
        id: "company",
        label: "Company name",
        type: "text",
        required: !0,
        when: { field: "use", equals: "Commercial" }
      }
    ]
  })) : e === "feedback" ? (n.title = "Share feedback", n.theme = "indigo", n.sections = [
    {
      id: "experience",
      title: "Your experience",
      fields: [
        {
          id: "rating",
          label: "How did we do?",
          type: "choice",
          control: "cards",
          options: ["Great", "Okay", "Needs work"],
          wide: !0,
          required: !0
        },
        { id: "notes", label: "What could we improve?", type: "textarea" }
      ]
    }
  ]) : e === "blank" && (n.sections = [{ id: "details", title: "Details", fields: [Re("text")] }]), n;
}
const He = [
  { value: "desktop", label: "Desktop", icon: "tabler:device-desktop" },
  { value: "phone", label: "Phone", icon: "tabler:device-mobile" }
], Dt = { class: "builder" }, jt = { class: "outline" }, Ut = { class: "line spread" }, At = { class: "sections" }, Rt = ["onClick"], Pt = ["aria-expanded"], Et = ["onClick"], Nt = { class: "canvas" }, qt = { class: "line spread tools" }, Mt = { class: "line" }, Ot = ["disabled"], Lt = ["disabled"], Tt = { class: "mast" }, Ft = ["onClick"], Bt = { key: 0 }, Kt = { key: 1 }, It = ["onDragstart", "onDrop", "onClick"], Wt = {
  key: 0,
  class: "cards"
}, Jt = { key: 2 }, Ht = ["onClick"], Yt = { class: "inspector" }, zt = { class: "line spread" }, Gt = ["value"], Qt = ["value"], Xt = ["onUpdate:modelValue"], Zt = ["value"], en = { class: "line" }, tn = ["disabled"], nn = ["disabled"], ln = ["disabled"], sn = { class: "line" }, on = ["disabled"], an = ["disabled"], rn = ["disabled"], un = ["disabled"], dn = ["disabled"], cn = ["onUpdate:modelValue"], vn = ["onUpdate:modelValue"], bn = ["onClick"], pn = /* @__PURE__ */ F({
  __name: "Design",
  props: {
    modelValue: { required: !0 },
    modelModifiers: {}
  },
  emits: /* @__PURE__ */ Ue(["refused"], ["update:modelValue"]),
  setup(e, { emit: n }) {
    const l = n, o = Te(e, "modelValue"), r = A(0), s = A(-1), d = A("desktop"), m = A(!1), p = H(() => o.value.sections[r.value]), b = H(() => p.value.fields[s.value]);
    function x(g, a = -1) {
      r.value = g, s.value = a;
    }
    const V = A([]), h = A([]);
    let D = JSON.stringify(o.value);
    le(
      () => JSON.stringify(o.value),
      (g) => {
        D !== g && (V.value = [...V.value.slice(-49), D], h.value = [], D = g, p.value || x(0));
      },
      { flush: "sync" }
    );
    function L(g, a) {
      const c = g.pop();
      c && (a.push(D), D = c, x(0), o.value = JSON.parse(c));
    }
    const _ = (g) => (a) => g.includes(a.type), k = H(
      () => p.value.fields.slice(0, s.value).filter(_(["choice", "rating", "toggle", "lookup"]))
    ), f = H(
      () => o.value.layout === "steps" ? o.value.sections.slice(0, r.value).filter((g) => !g.repeated).flatMap((g) => g.fields.filter(_(["choice", "rating", "toggle"]))) : []
    ), K = H(() => o.value.sections.some((g) => g.when)), Z = (g) => o.value.sections.some((a) => a.when?.field === g || a.fields.some((c) => c.when?.field === g));
    function Y(g, a = r.value) {
      m.value = !1;
      const c = o.value.sections[a].fields;
      c.push(Re(g)), x(a, c.length - 1);
    }
    function ae() {
      o.value.sections.push({ id: Ae(), title: "New section", fields: [Re("text")] }), x(o.value.sections.length - 1);
    }
    function te(g, a, c) {
      const U = g.slice();
      return U.splice(c, 0, ...U.splice(a, 1)), U;
    }
    function ne(g, a) {
      if (g < 0 || !p.value.fields[a]) return;
      const c = te(p.value.fields, g, a);
      if (c.some((U, E) => U.when && !c.slice(0, E).some((ee) => ee.id === U.when.field)))
        return l("refused", "Move the controlling question first.");
      p.value.fields = c, s.value = a;
    }
    function ie(g) {
      if (!o.value.sections[g]) return;
      const a = te(o.value.sections, r.value, g);
      if (a.some((c, U) => c.when && !a.slice(0, U).some((E) => E.fields.some((ee) => ee.id === c.when.field))))
        return l("refused", "Move the controlling section first.");
      o.value.sections = a, x(g);
    }
    let q = -1;
    function S(g, a) {
      g === r.value && ne(q, a), q = -1;
    }
    function C() {
      if (Z(b.value.id)) return l("refused", "Remove the rule that depends on this question first.");
      p.value.fields.splice(s.value, 1), s.value = -1;
    }
    function G() {
      const g = o.value.sections.filter((a) => a !== p.value);
      if (g.some((a) => p.value.fields.some((c) => c.id === a.when?.field)))
        return l("refused", "Remove the step rule that depends on this section first.");
      o.value.sections = g, x(0);
    }
    function se() {
      const g = { ...he(b.value), id: Ae(), label: b.value.label + " copy" };
      p.value.fields.splice(++s.value, 0, g);
    }
    function ce(g, a) {
      const c = a.target.valueAsNumber;
      Number.isNaN(c) ? delete g.max : g.max = Math.max(1, Math.trunc(c));
    }
    function ve(g, a) {
      const c = g.options ?? [], U = g.points;
      g.options = [
        ...new Set(
          a.target.value.split(`
`).map((E) => E.trim()).filter(Boolean)
        )
      ], U && (g.points = g.options.map((E) => U[c.indexOf(E)] ?? 0));
    }
    function be(g, a) {
      a ? g.points = g.options?.map((c, U) => U + 1) : delete g.points;
    }
    function j(g) {
      g.options = Array.from({ length: 11 }, (a, c) => String(c)), g.points = g.options.map(Number), g.wide = !0;
    }
    function M(g, a) {
      a.target.value ? g.control = "cards" : delete g.control;
    }
    function J(g, a) {
      a ? g.repeated = !0 : delete g.repeated;
    }
    function pe() {
      const g = o.value.outcomes ??= [];
      g.push({ minimum: (g.at(-1)?.minimum ?? 0) + 1, message: "" });
    }
    function me(g) {
      o.value.outcomes.splice(g, 1), o.value.outcomes.length || delete o.value.outcomes;
    }
    return (g, a) => (i(), u("div", Dt, [
      t("aside", jt, [
        t("div", Ut, [
          a[28] || (a[28] = t("h2", null, "Sections", -1)),
          t("button", {
            class: "kx-iconbtn",
            "aria-label": "Add section",
            title: "Add section",
            onClick: ae
          }, [
            y(v(N), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ])
        ]),
        t("div", At, [
          (i(!0), u(R, null, T(o.value.sections, (c, U) => (i(), u("button", {
            key: c.id,
            class: Q({ chosen: r.value === U }),
            onClick: (E) => x(U)
          }, [
            t("span", null, w(U + 1) + ". " + w(c.title), 1),
            t("small", null, w(c.fields.length), 1)
          ], 10, Rt))), 128))
        ]),
        a[29] || (a[29] = t("h2", { class: "wide-only" }, "Insert a field", -1)),
        t("button", {
          class: "kx-btn kx-btn-ghost narrow-only",
          "aria-expanded": m.value,
          onClick: a[0] || (a[0] = (c) => m.value = !m.value)
        }, [
          y(v(N), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          I(w(m.value ? "Hide field types" : "Insert a field"), 1)
        ], 8, Pt),
        t("div", {
          class: Q(["toolbox", { expanded: m.value }])
        }, [
          (i(!0), u(R, null, T(v(ye), (c, U) => (i(), u("button", {
            key: U,
            onClick: (E) => Y(U)
          }, [
            y(v(N), {
              icon: c[1],
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            I(w(c[0]), 1)
          ], 8, Et))), 128))
        ], 2)
      ]),
      t("section", Nt, [
        t("div", qt, [
          t("div", Mt, [
            t("button", {
              class: "kx-iconbtn lg",
              disabled: !V.value.length,
              "aria-label": "Undo",
              title: "Undo",
              onClick: a[1] || (a[1] = (c) => L(V.value, h.value))
            }, [
              y(v(N), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ], 8, Ot),
            t("button", {
              class: "kx-iconbtn lg",
              disabled: !h.value.length,
              "aria-label": "Redo",
              title: "Redo",
              onClick: a[2] || (a[2] = (c) => L(h.value, V.value))
            }, [
              y(v(N), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ], 8, Lt)
          ]),
          y(Ke, {
            modelValue: d.value,
            "onUpdate:modelValue": a[3] || (a[3] = (c) => d.value = c),
            label: "Canvas width",
            options: v(He)
          }, null, 8, ["modelValue", "options"])
        ]),
        t("div", {
          class: Q(["sheet", { compact: d.value === "phone" }])
        }, [
          t("div", Tt, [
            W(t("input", {
              "onUpdate:modelValue": a[4] || (a[4] = (c) => o.value.title = c),
              "aria-label": "Form title",
              placeholder: "Form title"
            }, null, 512), [
              [z, o.value.title]
            ]),
            W(t("textarea", {
              "onUpdate:modelValue": a[5] || (a[5] = (c) => o.value.description = c),
              "aria-label": "Description",
              rows: "2",
              placeholder: "Add a description…"
            }, null, 512), [
              [z, o.value.description]
            ])
          ]),
          (i(!0), u(R, null, T(o.value.sections, (c, U) => (i(), u("article", {
            key: c.id,
            class: Q({ current: r.value === U })
          }, [
            t("button", {
              class: "sectionTitle",
              onClick: (E) => x(U)
            }, [
              I(w(c.title || "Section"), 1),
              c.when ? (i(), u("small", Bt, "Conditional")) : $("", !0),
              c.repeated ? (i(), u("small", Kt, "Repeating")) : $("", !0)
            ], 8, Ft),
            t("div", {
              class: Q(["cells", { grid: o.value.layout === "grid" }])
            }, [
              (i(!0), u(R, null, T(c.fields, (E, ee) => (i(), u("button", {
                key: E.id,
                class: Q(["cell", { full: E.wide || E.type === "textarea", picked: r.value === U && s.value === ee }]),
                draggable: "true",
                onDragstart: (re) => (x(U, ee), Me(q) ? q.value = ee : q = ee),
                onDragover: a[6] || (a[6] = de(() => {
                }, ["prevent"])),
                onDrop: de((re) => S(U, ee), ["prevent"]),
                onDragend: a[7] || (a[7] = (re) => Me(q) ? q.value = -1 : q = -1),
                onClick: (re) => x(U, ee)
              }, [
                t("strong", null, w(E.label || "Question") + w(E.required ? " *" : ""), 1),
                E.control ? (i(), u("span", Wt, [
                  (i(!0), u(R, null, T(E.options, (re) => (i(), u("span", { key: re }, w(re), 1))), 128))
                ])) : (i(), u("span", {
                  key: 1,
                  class: Q(["mock", { tall: E.type === "textarea" }])
                }, [
                  y(v(N), {
                    icon: v(ye)[E.type][1],
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  I(w(v(ye)[E.type][0]), 1)
                ], 2)),
                E.help || E.when ? (i(), u("small", Jt, w([E.help, E.when && "Conditional"].filter(Boolean).join(" · ")), 1)) : $("", !0)
              ], 42, It))), 128))
            ], 2),
            t("button", {
              class: "kx-btn kx-btn-ghost sm add",
              onClick: (E) => Y("text", U)
            }, [
              y(v(N), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              a[30] || (a[30] = I("Add question ", -1))
            ], 8, Ht)
          ], 2))), 128))
        ], 2)
      ]),
      t("aside", Yt, [
        b.value ? (i(), u(R, { key: 0 }, [
          t("div", zt, [
            t("h2", null, w(v(ye)[b.value.type][0]), 1),
            t("button", {
              class: "kx-iconbtn",
              "aria-label": "Done editing field",
              title: "Done",
              onClick: a[8] || (a[8] = (c) => s.value = -1)
            }, [
              y(v(N), {
                icon: "tabler:check",
                "aria-hidden": "true"
              })
            ])
          ]),
          y(B, { label: "Label" }, {
            default: P(() => [
              W(t("input", {
                "onUpdate:modelValue": a[9] || (a[9] = (c) => b.value.label = c),
                class: "kx-textinput"
              }, null, 512), [
                [z, b.value.label]
              ])
            ]),
            _: 1
          }),
          y(B, { label: "Help text" }, {
            default: P(() => [
              W(t("textarea", {
                "onUpdate:modelValue": a[10] || (a[10] = (c) => b.value.help = c),
                class: "kx-textinput",
                rows: "2"
              }, null, 512), [
                [z, b.value.help]
              ])
            ]),
            _: 1
          }),
          b.value.options ? (i(), O(B, {
            key: 0,
            label: "Choices, one per line"
          }, {
            default: P(() => [
              t("textarea", {
                class: "kx-textinput",
                rows: "4",
                value: b.value.options.join(`
`),
                onChange: a[11] || (a[11] = (c) => ve(b.value, c))
              }, null, 40, Gt)
            ]),
            _: 1
          })) : $("", !0),
          b.value.type === "rating" ? (i(), u("button", {
            key: 1,
            class: "kx-btn kx-btn-ghost",
            onClick: a[12] || (a[12] = (c) => j(b.value))
          }, "Use 0–10 scale")) : $("", !0),
          b.value.type === "choice" ? (i(), O(B, {
            key: 2,
            label: "Display"
          }, {
            default: P(() => [
              t("select", {
                class: "kx-nativeselect",
                value: b.value.control ?? "",
                onChange: a[13] || (a[13] = (c) => M(b.value, c))
              }, [...a[31] || (a[31] = [
                t("option", { value: "" }, "Menu", -1),
                t("option", { value: "cards" }, "Choice cards", -1)
              ])], 40, Qt)
            ]),
            _: 1
          })) : $("", !0),
          ["choice", "rating"].includes(b.value.type) ? (i(), u(R, { key: 3 }, [
            y(ue, {
              "model-value": !!b.value.points,
              label: "Assign points",
              "onUpdate:modelValue": a[14] || (a[14] = (c) => be(b.value, c))
            }, null, 8, ["model-value"]),
            b.value.points ? (i(!0), u(R, { key: 0 }, T(b.value.options, (c, U) => (i(), O(B, {
              key: U,
              label: "Points for " + c
            }, {
              default: P(() => [
                W(t("input", {
                  "onUpdate:modelValue": (E) => b.value.points[U] = E,
                  class: "kx-textinput",
                  type: "number"
                }, null, 8, Xt), [
                  [
                    z,
                    b.value.points[U],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              _: 2
            }, 1032, ["label"]))), 128)) : $("", !0)
          ], 64)) : $("", !0),
          y(ue, {
            "model-value": !!b.value.required,
            label: "Required",
            "onUpdate:modelValue": a[15] || (a[15] = (c) => b.value.required = c)
          }, null, 8, ["model-value"]),
          y(ue, {
            "model-value": !!b.value.wide,
            label: "Full width",
            "onUpdate:modelValue": a[16] || (a[16] = (c) => b.value.wide = c)
          }, null, 8, ["model-value"]),
          y(Oe, {
            label: "Show when",
            subject: b.value,
            sources: k.value
          }, null, 8, ["subject", "sources"]),
          ["text", "textarea", "email"].includes(b.value.type) ? (i(), O(B, {
            key: 4,
            label: "Maximum length",
            help: "Characters. Leave empty for any length."
          }, {
            default: P(() => [
              t("input", {
                class: "kx-textinput",
                type: "number",
                min: "1",
                value: b.value.max,
                onChange: a[17] || (a[17] = (c) => ce(b.value, c))
              }, null, 40, Zt)
            ]),
            _: 1
          })) : $("", !0),
          t("div", en, [
            t("button", {
              class: "kx-iconbtn lg",
              "aria-label": "Duplicate field",
              title: "Duplicate",
              onClick: se
            }, [
              y(v(N), {
                icon: "tabler:copy",
                "aria-hidden": "true"
              })
            ]),
            t("button", {
              class: "kx-iconbtn lg",
              "aria-label": "Move field up",
              title: "Move up",
              disabled: s.value === 0,
              onClick: a[18] || (a[18] = (c) => ne(s.value, s.value - 1))
            }, [
              y(v(N), {
                icon: "tabler:chevron-up",
                "aria-hidden": "true"
              })
            ], 8, tn),
            t("button", {
              class: "kx-iconbtn lg",
              "aria-label": "Move field down",
              title: "Move down",
              disabled: s.value === p.value.fields.length - 1,
              onClick: a[19] || (a[19] = (c) => ne(s.value, s.value + 1))
            }, [
              y(v(N), {
                icon: "tabler:chevron-down",
                "aria-hidden": "true"
              })
            ], 8, nn),
            t("button", {
              class: "kx-btn kx-btn-quiet",
              disabled: p.value.fields.length === 1,
              onClick: C
            }, [
              y(v(N), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              a[32] || (a[32] = I("Remove ", -1))
            ], 8, ln)
          ])
        ], 64)) : (i(), u(R, { key: 1 }, [
          t("h2", null, "Section " + w(r.value + 1), 1),
          y(B, { label: "Title" }, {
            default: P(() => [
              W(t("input", {
                "onUpdate:modelValue": a[20] || (a[20] = (c) => p.value.title = c),
                class: "kx-textinput"
              }, null, 512), [
                [z, p.value.title]
              ])
            ]),
            _: 1
          }),
          y(Oe, {
            label: "Show step when",
            subject: p.value,
            sources: f.value
          }, null, 8, ["subject", "sources"]),
          y(ue, {
            "model-value": !!p.value.repeated,
            label: "Allow repeated rows",
            disabled: p.value.fields.some((c) => o.value.sections.some((U) => U.when?.field === c.id)),
            "onUpdate:modelValue": a[21] || (a[21] = (c) => J(p.value, c))
          }, null, 8, ["model-value", "disabled"]),
          t("div", sn, [
            t("button", {
              class: "kx-iconbtn lg",
              "aria-label": "Move section up",
              title: "Move up",
              disabled: r.value === 0,
              onClick: a[22] || (a[22] = (c) => ie(r.value - 1))
            }, [
              y(v(N), {
                icon: "tabler:chevron-up",
                "aria-hidden": "true"
              })
            ], 8, on),
            t("button", {
              class: "kx-iconbtn lg",
              "aria-label": "Move section down",
              title: "Move down",
              disabled: r.value === o.value.sections.length - 1,
              onClick: a[23] || (a[23] = (c) => ie(r.value + 1))
            }, [
              y(v(N), {
                icon: "tabler:chevron-down",
                "aria-hidden": "true"
              })
            ], 8, an),
            t("button", {
              class: "kx-btn kx-btn-quiet",
              disabled: o.value.sections.length === 1,
              onClick: G
            }, [
              y(v(N), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              a[33] || (a[33] = I("Remove ", -1))
            ], 8, rn)
          ]),
          a[37] || (a[37] = t("h2", null, "Form", -1)),
          y(B, { label: "Layout" }, {
            default: P(() => [
              W(t("select", {
                "onUpdate:modelValue": a[24] || (a[24] = (c) => o.value.layout = c),
                class: "kx-nativeselect"
              }, [
                t("option", {
                  disabled: K.value,
                  value: "grid"
                }, "Two columns", 8, un),
                t("option", {
                  disabled: K.value,
                  value: "stack"
                }, "Stacked", 8, dn),
                a[34] || (a[34] = t("option", { value: "steps" }, "Guided steps", -1))
              ], 512), [
                [je, o.value.layout]
              ])
            ]),
            _: 1
          }),
          y(B, { label: "Public page theme" }, {
            default: P(() => [
              W(t("select", {
                "onUpdate:modelValue": a[25] || (a[25] = (c) => o.value.theme = c),
                class: "kx-nativeselect"
              }, [...a[35] || (a[35] = [
                t("option", { value: "forest" }, "Forest", -1),
                t("option", { value: "paper" }, "Parchment", -1),
                t("option", { value: "indigo" }, "Indigo", -1)
              ])], 512), [
                [je, o.value.theme]
              ])
            ]),
            _: 1
          }),
          y(B, { label: "Submit button" }, {
            default: P(() => [
              W(t("input", {
                "onUpdate:modelValue": a[26] || (a[26] = (c) => o.value.submit = c),
                class: "kx-textinput",
                placeholder: "Submit"
              }, null, 512), [
                [z, o.value.submit]
              ])
            ]),
            _: 1
          }),
          y(B, { label: "Confirmation" }, {
            default: P(() => [
              W(t("textarea", {
                "onUpdate:modelValue": a[27] || (a[27] = (c) => o.value.thanks = c),
                class: "kx-textinput",
                rows: "2",
                placeholder: "Thank you…"
              }, null, 512), [
                [z, o.value.thanks]
              ])
            ]),
            _: 1
          }),
          t("details", null, [
            t("summary", null, "Score endings (" + w(o.value.outcomes?.length ?? 0) + ")", 1),
            a[36] || (a[36] = t("small", null, "Assign points to choices or ratings. The highest score reached sets the confirmation.", -1)),
            (i(!0), u(R, null, T(o.value.outcomes, (c, U) => (i(), u("div", {
              key: U,
              class: "ending"
            }, [
              y(B, { label: "From score" }, {
                default: P(() => [
                  W(t("input", {
                    "onUpdate:modelValue": (E) => c.minimum = E,
                    class: "kx-textinput",
                    type: "number"
                  }, null, 8, cn), [
                    [
                      z,
                      c.minimum,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                _: 2
              }, 1024),
              y(B, { label: "Confirmation" }, {
                default: P(() => [
                  W(t("textarea", {
                    "onUpdate:modelValue": (E) => c.message = E,
                    class: "kx-textinput",
                    rows: "2"
                  }, null, 8, vn), [
                    [z, c.message]
                  ])
                ]),
                _: 2
              }, 1024),
              t("button", {
                class: "kx-btn kx-btn-quiet",
                onClick: (E) => me(U)
              }, "Remove ending", 8, bn)
            ]))), 128)),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: pe
            }, "Add ending")
          ])
        ], 64))
      ])
    ]));
  }
}), mn = { class: "canvas preview" }, fn = { class: "line spread" }, kn = /* @__PURE__ */ F({
  __name: "Preview",
  props: {
    definition: {}
  },
  emits: ["failed"],
  setup(e, { emit: n }) {
    const l = e, o = n, r = A("desktop"), s = A();
    function d(p, b) {
      let x = 0;
      for (const h of p.sections)
        for (const D of b[h.id] ?? [])
          for (const L of h.fields) x += L.points?.[L.options?.indexOf(String(D.values[L.id])) ?? -1] ?? 0;
      const V = p.outcomes?.filter((h) => x >= h.minimum).at(-1);
      return { score: x, ending: V?.message, receipt: "preview" };
    }
    function m() {
      const p = he(l.definition), b = document.createElement("kickside-form");
      b.toggleAttribute("branded", (p.audience ?? "internal") !== "internal"), s.value?.replaceChildren(b), b.mount(p, {
        send: async (x) => x.action === "submit" ? d(p, x.answers ?? {}) : { file: crypto.randomUUID() }
      });
    }
    return Ce(async () => {
      try {
        await Ne("kickside-form", { timeoutMs: 8e3 }), m();
      } catch {
        o("failed", "The preview could not be loaded.");
      }
    }), (p, b) => (i(), u("section", mn, [
      t("div", fn, [
        b[1] || (b[1] = t("p", null, "Preview only. Nothing is submitted or uploaded.", -1)),
        y(Ke, {
          modelValue: r.value,
          "onUpdate:modelValue": b[0] || (b[0] = (x) => r.value = x),
          label: "Preview width",
          options: v(He)
        }, null, 8, ["modelValue", "options"]),
        t("button", {
          class: "kx-btn kx-btn-ghost",
          onClick: m
        }, "Reset")
      ]),
      t("div", {
        ref_key: "stage",
        ref: s,
        class: Q({ compact: r.value === "phone" })
      }, null, 2)
    ]));
  }
}), yn = { class: "kx-panel" }, hn = { class: "kx-panel-head" }, gn = { class: "kx-panel-id" }, xn = ["title"], wn = ["title"], $n = {
  key: 0,
  class: "kx-panel-acts"
}, _n = { class: "kx-panel-body" }, ge = /* @__PURE__ */ F({
  __name: "KxPanel",
  props: {
    title: {},
    hint: {}
  },
  setup(e) {
    return (n, l) => (i(), u("section", yn, [
      t("header", hn, [
        t("div", gn, [
          t("h2", {
            class: "kx-panel-title",
            title: e.title
          }, w(e.title), 9, xn),
          e.hint ? (i(), u("p", {
            key: 0,
            class: "kx-panel-hint",
            title: e.hint
          }, w(e.hint), 9, wn)) : $("", !0)
        ]),
        n.$slots.actions ? (i(), u("div", $n, [
          oe(n.$slots, "actions")
        ])) : $("", !0)
      ]),
      t("div", _n, [
        oe(n.$slots, "default")
      ])
    ]));
  }
}), Cn = { class: "copy" }, Vn = ["value"], we = /* @__PURE__ */ F({
  __name: "CopyField",
  props: {
    label: {},
    value: {}
  },
  setup(e) {
    const n = e, l = A(!1);
    le(
      () => n.value,
      () => l.value = !1
    );
    async function o() {
      await navigator.clipboard.writeText(n.value), l.value = !0;
    }
    return (r, s) => (i(), u("div", Cn, [
      y(B, { label: e.label }, {
        default: P(() => [
          t("input", {
            class: "kx-textinput",
            readonly: "",
            value: e.value,
            onFocus: s[0] || (s[0] = (d) => d.target.select())
          }, null, 40, Vn)
        ]),
        _: 1
      }, 8, ["label"]),
      t("button", {
        type: "button",
        class: "kx-btn kx-btn-ghost",
        onClick: o
      }, [
        y(v(N), {
          icon: l.value ? "tabler:check" : "tabler:copy",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        I(w(l.value ? "Copied" : "Copy"), 1)
      ]),
      oe(r.$slots, "default")
    ]));
  }
}), Sn = { class: "line" }, Dn = ["disabled"], jn = ["disabled"], Un = {
  key: 1,
  class: "line"
}, An = ["disabled"], Rn = ["disabled"], Pn = {
  key: 2,
  role: "status"
}, En = {
  key: 3,
  class: "kx-notice error",
  role: "alert"
}, Nn = /* @__PURE__ */ F({
  __name: "Delivery",
  props: {
    record: {},
    title: {}
  },
  setup(e) {
    const n = e, l = A(), o = A(!1), r = A(!1), s = A(""), d = A(!1), { busy: m, error: p, run: b } = Se();
    let x;
    const V = () => b(async () => {
      try {
        await Ne("kickside-sync-create", { timeoutMs: 8e3 });
      } catch {
        throw Error("Install Data Sync to send responses on.");
      }
      o.value = !0, await Ge(), x = document.createElement("kickside-sync-create"), x.setAttribute(
        "input",
        JSON.stringify({
          title: n.title,
          trigger: {
            v: 2,
            source: "kickside.forms:submissions",
            config: { form_id: n.record.id },
            schedule: { type: "ticker", expression: "1m" },
            backfill: "none"
          }
        })
      ), x.addEventListener("submit-state", (_) => r.value = _.detail.saving), x.addEventListener("created", () => {
        o.value = !1, s.value = "Connected. Manage it in Automations.";
      }), l.value?.replaceChildren(x);
    });
    let h = 0;
    const D = () => x?.setAttribute("submit-nonce", String(++h)), L = () => b(async () => {
      await Ee.post("/api/v1/inbox", {
        item_type: "form_request",
        title: n.title,
        metadata: { form_id: n.record.id, revision: n.record.live, request_id: crypto.randomUUID() }
      }), d.value = !0, s.value = "Request added to your Inbox.";
    });
    return (_, k) => (i(), O(ge, { title: "After submission" }, {
      default: P(() => [
        k[1] || (k[1] = t("p", null, "Start a workflow for each new response, or send it to another destination.", -1)),
        o.value ? (i(), u(R, { key: 0 }, [
          t("div", {
            ref_key: "sync",
            ref: l,
            class: "sync"
          }, null, 512),
          t("div", Sn, [
            t("button", {
              class: "kx-btn kx-btn-primary",
              disabled: r.value,
              onClick: D
            }, "Create automation", 8, Dn),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              disabled: r.value,
              onClick: k[0] || (k[0] = (f) => o.value = !1)
            }, "Cancel", 8, jn)
          ])
        ], 64)) : (i(), u("div", Un, [
          t("button", {
            class: "kx-btn kx-btn-ghost",
            disabled: v(m),
            onClick: V
          }, "Connect responses", 8, An),
          e.record.audience !== "invite" ? (i(), u("button", {
            key: 0,
            class: "kx-btn kx-btn-ghost",
            disabled: v(m) || d.value,
            onClick: L
          }, " Add to my Inbox ", 8, Rn)) : $("", !0)
        ])),
        s.value ? (i(), u("p", Pn, w(s.value), 1)) : $("", !0),
        v(p) ? (i(), u("p", En, w(v(p)), 1)) : $("", !0)
      ]),
      _: 1
    }));
  }
}), qn = ["aria-label"], Mn = ["disabled"], On = ["disabled"], _e = /* @__PURE__ */ F({
  __name: "Pager",
  props: {
    page: {},
    more: { type: Boolean },
    busy: { type: Boolean },
    label: {}
  },
  emits: ["change"],
  setup(e) {
    return (n, l) => e.page || e.more ? (i(), u("nav", {
      key: 0,
      "aria-label": e.label,
      class: "line pager"
    }, [
      t("button", {
        class: "kx-btn kx-btn-ghost sm",
        disabled: e.busy || !e.page,
        onClick: l[0] || (l[0] = (o) => n.$emit("change", e.page - 1))
      }, " Previous ", 8, Mn),
      t("small", null, "Page " + w(e.page + 1), 1),
      t("button", {
        class: "kx-btn kx-btn-ghost sm",
        disabled: e.busy || !e.more,
        onClick: l[1] || (l[1] = (o) => n.$emit("change", e.page + 1))
      }, " Next ", 8, On)
    ], 8, qn)) : $("", !0);
  }
}), Ln = { class: "settings" }, Tn = { key: 0 }, Fn = {
  role: "radiogroup",
  "aria-label": "Who can respond?"
}, Bn = ["aria-checked", "disabled", "onClick"], Kn = ["value"], In = { key: 2 }, Wn = ["disabled"], Jn = ["disabled"], Hn = { key: 0 }, Yn = { key: 1 }, zn = ["href"], Gn = { key: 0 }, Qn = ["disabled"], Xn = ["disabled", "onClick"], Zn = ["disabled", "onClick"], ei = /* @__PURE__ */ F({
  __name: "Publish",
  props: /* @__PURE__ */ Ue({
    record: {},
    origin: {},
    dirty: { type: Boolean },
    busy: { type: Boolean },
    pages: {},
    run: { type: Function }
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Ue(["publish", "withdraw", "reuse", "page"], ["update:modelValue"]),
  setup(e, { emit: n }) {
    const l = e, o = n, r = Te(e, "modelValue"), s = [
      { key: "internal", label: "Workspace members", icon: "tabler:lock" },
      { key: "invite", label: "Invitation only", icon: "tabler:link" },
      { key: "open", label: "Anyone with the link", icon: "tabler:world" }
    ], d = H(() => r.value.audience ?? "internal"), m = H(() => l.origin !== "disabled"), p = H(() => l.origin + "/f/" + l.record?.id), b = H(
      () => `<script defer src="${l.origin}/assets/embed.js"><\/script>
<kickside-public-form form-id="${l.record?.id}"></kickside-public-form>`
    ), x = H(() => `<iframe src="${p.value}" title="Form" width="100%" height="720"></iframe>`), V = A("");
    le(
      () => l.record?.live,
      () => V.value = ""
    );
    const h = () => o("page", { ...l.pages, invitations: 0 });
    async function D() {
      await l.run(async () => {
        V.value = (await X("invite", { id: l.record?.id })).url;
      }), V.value && h();
    }
    async function L(_) {
      await l.run(async () => {
        await X("revoke", { id: l.record?.id, invitation: _ }), V.value.includes(_) && (V.value = "");
      }), o("page", l.pages);
    }
    return (_, k) => (i(), u("main", Ln, [
      y(ge, { title: "Who can respond?" }, {
        default: P(() => [
          m.value ? $("", !0) : (i(), u("p", Tn, "Install and configure Forms Public to accept external responses.")),
          t("div", Fn, [
            (i(), u(R, null, T(s, (f) => t("button", {
              key: f.key,
              class: Q(["access", { chosen: d.value === f.key }]),
              role: "radio",
              "aria-checked": d.value === f.key,
              disabled: f.key !== "internal" && !m.value,
              onClick: (K) => r.value.audience = f.key
            }, [
              y(v(N), {
                icon: f.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              t("span", null, w(f.label), 1),
              d.value === f.key ? (i(), O(v(N), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })) : $("", !0)
            ], 10, Bn)), 64))
          ]),
          d.value === "open" ? (i(), u(R, { key: 1 }, [
            y(B, { label: "Public page" }, {
              default: P(() => [
                t("select", {
                  class: "kx-nativeselect",
                  value: r.value.template ?? "shell",
                  onChange: k[0] || (k[0] = (f) => r.value.template = f.target.value)
                }, [...k[9] || (k[9] = [
                  t("option", { value: "shell" }, "Centered", -1),
                  t("option", { value: "split" }, "Split cover", -1)
                ])], 40, Kn)
              ]),
              _: 1
            }),
            y(B, { label: "Website that may embed this form" }, {
              default: P(() => [
                W(t("input", {
                  "onUpdate:modelValue": k[1] || (k[1] = (f) => r.value.frame = f),
                  class: "kx-textinput",
                  placeholder: "https://pages.example.com"
                }, null, 512), [
                  [
                    z,
                    r.value.frame,
                    void 0,
                    { trim: !0 }
                  ]
                ])
              ]),
              _: 1
            }),
            y(ue, {
              "model-value": !!r.value.resume,
              label: "Let people keep unfinished answers on their device",
              "onUpdate:modelValue": k[2] || (k[2] = (f) => r.value.resume = f)
            }, null, 8, ["model-value"]),
            y(ue, {
              "model-value": !!r.value.insights,
              label: "Count anonymous starts and step visits",
              "onUpdate:modelValue": k[3] || (k[3] = (f) => r.value.insights = f)
            }, null, 8, ["model-value"])
          ], 64)) : $("", !0),
          y(B, {
            label: "Placement",
            help: "Optional. Each response carries it, so one workflow can tell places apart."
          }, {
            default: P(() => [
              W(t("input", {
                "onUpdate:modelValue": k[4] || (k[4] = (f) => r.value.placement = f),
                class: "kx-textinput",
                placeholder: "contact-page"
              }, null, 512), [
                [
                  z,
                  r.value.placement,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            _: 1
          }),
          e.record?.live ? (i(), u("p", In, "Publishing replaces the live revision.")) : $("", !0),
          t("button", {
            class: "kx-btn kx-btn-primary",
            disabled: e.busy,
            onClick: k[5] || (k[5] = (f) => _.$emit("publish"))
          }, "Publish revision", 8, Wn)
        ]),
        _: 1
      }),
      e.record?.live ? (i(), O(ge, {
        key: 0,
        title: "Live · revision " + e.record.live
      }, {
        actions: P(() => [
          t("button", {
            class: "kx-btn kx-btn-ghost sm",
            disabled: e.busy || e.dirty,
            onClick: k[6] || (k[6] = (f) => _.$emit("withdraw"))
          }, " Withdraw publication ", 8, Jn)
        ]),
        default: P(() => [
          e.dirty || e.record.live !== e.record.version ? (i(), u("p", Hn, "Your draft differs from the published revision.")) : $("", !0),
          e.record.audience === "internal" ? (i(), u("p", Yn, "Workspace members answer this form from a request in their Inbox.")) : $("", !0),
          e.record.audience === "open" ? (i(), u(R, { key: 2 }, [
            y(we, {
              label: "Public link",
              value: p.value
            }, {
              default: P(() => [
                t("a", {
                  class: "kx-btn kx-btn-ghost",
                  href: p.value,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, [
                  y(v(N), {
                    icon: "tabler:external-link",
                    "aria-hidden": "true"
                  }),
                  k[10] || (k[10] = I("Open ", -1))
                ], 8, zn)
              ]),
              _: 1
            }, 8, ["value"]),
            r.value.frame ? (i(), u("details", Gn, [
              k[11] || (k[11] = t("summary", null, "Embed on a website", -1)),
              y(we, {
                label: "As a page element",
                value: b.value
              }, null, 8, ["value"]),
              y(we, {
                label: "As a frame",
                value: x.value
              }, null, 8, ["value"])
            ])) : $("", !0)
          ], 64)) : $("", !0),
          e.record.audience === "invite" ? (i(), u(R, { key: 3 }, [
            k[12] || (k[12] = t("p", null, "Each invitation allows one response. It works until it is used or revoked, or until you withdraw the form.", -1)),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              disabled: e.busy,
              onClick: D
            }, "Create invitation", 8, Qn),
            V.value ? (i(), O(we, {
              key: 0,
              label: "Private link",
              value: V.value
            }, null, 8, ["value"])) : $("", !0)
          ], 64)) : $("", !0),
          (i(!0), u(R, null, T(e.record.invitations, (f) => (i(), u("div", {
            key: f.id,
            class: "line spread entry"
          }, [
            t("span", null, "Invitation from " + w(v(Je)(f.created * 1e3)), 1),
            t("button", {
              class: "kx-btn kx-btn-ghost sm",
              disabled: e.busy,
              onClick: (K) => L(f.id)
            }, "Revoke", 8, Xn)
          ]))), 128)),
          y(_e, {
            label: "Invitations",
            page: e.pages.invitations,
            busy: e.busy,
            more: e.record.more,
            onChange: k[7] || (k[7] = (f) => _.$emit("page", { ...e.pages, invitations: f }))
          }, null, 8, ["page", "busy", "more"])
        ]),
        _: 1
      }, 8, ["title"])) : $("", !0),
      e.record?.live ? (i(), O(Nn, {
        key: e.record.id + e.record.live,
        record: e.record,
        title: r.value.title
      }, null, 8, ["record", "title"])) : $("", !0),
      e.record?.revisions.length ? (i(), O(ge, {
        key: 2,
        title: "Version history"
      }, {
        default: P(() => [
          (i(!0), u(R, null, T(e.record.revisions, (f) => (i(), u("div", {
            key: f.revision,
            class: "line spread entry"
          }, [
            t("span", null, "Revision " + w(f.revision) + " · " + w(v(We)(f.created * 1e3)), 1),
            t("button", {
              class: "kx-btn kx-btn-ghost sm",
              disabled: e.busy,
              onClick: (K) => _.$emit("reuse", f.revision)
            }, "Use as draft", 8, Zn)
          ]))), 128)),
          y(_e, {
            label: "Version history",
            page: e.pages.revisions,
            busy: e.busy,
            more: e.record.older,
            onChange: k[8] || (k[8] = (f) => _.$emit("page", { ...e.pages, revisions: f }))
          }, null, 8, ["page", "busy", "more"])
        ]),
        _: 1
      })) : $("", !0)
    ]));
  }
}), ti = { class: "metrics" }, ni = { key: 0 }, ii = ["max", "value"], li = /* @__PURE__ */ F({
  __name: "Insights",
  props: {
    counts: {},
    revision: {},
    sections: {}
  },
  setup(e) {
    const n = e, l = [
      ["view", "Views"],
      ["start", "Starts"],
      ["completed", "Submitted"]
    ], o = H(
      () => n.sections.map((r) => ({ id: r.id, title: r.title, count: n.counts["step." + r.id] ?? 0 })).filter((r) => r.count)
    );
    return (r, s) => e.counts.view ? (i(), O(ge, {
      key: 0,
      title: "Public page · revision " + e.revision
    }, {
      default: P(() => [
        t("dl", ti, [
          (i(), u(R, null, T(l, ([d, m]) => t("div", { key: d }, [
            t("dt", null, w(m), 1),
            t("dd", null, w(e.counts[d] ?? 0), 1)
          ])), 64))
        ]),
        o.value.length ? (i(), u("details", ni, [
          s[0] || (s[0] = t("summary", null, "Step visits", -1)),
          (i(!0), u(R, null, T(o.value, (d) => (i(), u("label", {
            key: d.id
          }, [
            I(w(d.title) + " · " + w(d.count) + " ", 1),
            t("progress", {
              max: Math.max(e.counts.view, d.count),
              value: d.count
            }, null, 8, ii)
          ]))), 128))
        ])) : $("", !0),
        s[1] || (s[1] = t("small", null, "Views and first edits count once per page load. A branch can skip a step.", -1))
      ]),
      _: 1
    }, 8, ["title"])) : $("", !0);
  }
}), si = { class: "settings" }, oi = { class: "line spread" }, ai = { "aria-live": "polite" }, ri = ["disabled"], ui = { key: 2 }, di = { key: 0 }, ci = { class: "line" }, vi = ["disabled", "onClick"], bi = ["disabled", "onClick"], pi = /* @__PURE__ */ F({
  __name: "Responses",
  props: {
    id: {},
    saved: { type: Boolean },
    editable: { type: Boolean },
    sections: {},
    received: {}
  },
  setup(e) {
    const n = e, l = A(), o = A(0), r = [0], { busy: s, error: d, run: m } = Se();
    async function p(_ = o.value) {
      if (!n.saved) return;
      const k = await X("responses", { id: n.id, after: r[_] });
      r[_ + 1] = k.responses.at(-1)?.seq ?? r[_], o.value = _, l.value = k;
    }
    const b = () => m(() => p());
    Ce(b);
    let x = n.received;
    le([() => n.received, s], ([_, k]) => {
      !k && !d.value && l.value && _ !== x && (x = _, b());
    });
    const V = (_) => l.value.sections[_.revision].filter((k) => _.answers[k.id]);
    function h(_, k) {
      return Array.isArray(k) ? k.join(", ") : typeof k == "boolean" ? k ? "Yes" : "No" : _.files.find((f) => f.id === k)?.label ?? k;
    }
    const D = (_) => m(async () => {
      const { data: k } = await Ee.get(`/api/v1/uploads/${_.id}/raw`, { responseType: "blob" }), f = document.createElement("a");
      f.href = URL.createObjectURL(k), f.download = _.label, f.click(), setTimeout(() => URL.revokeObjectURL(f.href), 1e4);
    });
    async function L(_) {
      await $e(
        `Erase response #${_.seq}?`,
        "This permanently deletes the answers and attached files. Copies in workflows stay.",
        "Erase response"
      ) && await m(async () => {
        await X("erase", { id: n.id, receipt: _.id }), await p();
      });
    }
    return (_, k) => (i(), u("main", si, [
      t("div", oi, [
        t("h2", ai, "Responses · " + w(l.value?.count ?? 0), 1),
        t("button", {
          class: "kx-btn kx-btn-ghost",
          disabled: v(s),
          onClick: b
        }, "Refresh", 8, ri)
      ]),
      v(d) ? (i(), O(qe, {
        key: 0,
        severity: "danger",
        onDismiss: k[0] || (k[0] = (f) => d.value = "")
      }, {
        default: P(() => [
          I(w(v(d)), 1)
        ]),
        _: 1
      })) : $("", !0),
      l.value ? (i(), O(li, {
        key: 1,
        counts: l.value.counts,
        revision: l.value.live,
        sections: e.sections
      }, null, 8, ["counts", "revision", "sections"])) : $("", !0),
      l.value?.responses.length ? $("", !0) : (i(), u("p", ui, w(v(s) ? "Loading responses…" : "Responses appear here after the first submission."), 1)),
      (i(!0), u(R, null, T(l.value?.responses, (f) => (i(), u("details", {
        key: f.id,
        class: "kx-panel response"
      }, [
        t("summary", null, [
          I(" #" + w(f.seq) + " · " + w(v(Je)(f.created)) + " · revision " + w(f.revision), 1),
          f.score != null ? (i(), u(R, { key: 0 }, [
            I(" · Score " + w(f.score), 1)
          ], 64)) : $("", !0)
        ]),
        (i(!0), u(R, null, T(V(f), (K) => (i(), u("section", {
          key: K.id
        }, [
          t("h3", null, w(K.title), 1),
          (i(!0), u(R, null, T(f.answers[K.id], (Z) => (i(), u("dl", {
            key: Z.id
          }, [
            (i(!0), u(R, null, T(K.fields.filter((Y) => Y.id in Z.values), (Y) => (i(), u(R, {
              key: Y.id
            }, [
              t("dt", null, w(Y.label), 1),
              t("dd", null, w(h(f, Z.values[Y.id])), 1)
            ], 64))), 128))
          ]))), 128))
        ]))), 128)),
        f.files.length ? (i(), u("p", di, "Attachments come from the respondent. Scan them before you open them.")) : $("", !0),
        t("div", ci, [
          (i(!0), u(R, null, T(f.files, (K) => (i(), u("button", {
            key: K.id,
            class: "kx-btn kx-btn-ghost file",
            disabled: v(s),
            onClick: (Z) => D(K)
          }, [
            y(v(N), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            t("span", null, w(K.label), 1)
          ], 8, vi))), 128)),
          e.editable ? (i(), u("button", {
            key: 0,
            class: "kx-btn kx-btn-quiet",
            disabled: v(s),
            onClick: (K) => L(f)
          }, "Erase response", 8, bi)) : $("", !0)
        ])
      ]))), 128)),
      y(_e, {
        label: "Responses",
        page: o.value,
        busy: v(s),
        more: l.value?.more,
        onChange: k[1] || (k[1] = (f) => v(m)(() => p(f)))
      }, null, 8, ["page", "busy", "more"])
    ]));
  }
}), mi = ["data-form-id", "aria-busy"], fi = { class: "top" }, ki = ["disabled"], yi = { class: "who" }, hi = ["title"], gi = { role: "status" }, xi = ["disabled"], wi = { class: "tabs" }, $i = {
  key: 1,
  class: "kx-notice info",
  role: "status"
}, _i = /* @__PURE__ */ F({
  __name: "Editor",
  props: {
    opened: {},
    origin: {}
  },
  emits: ["close", "dirty"],
  setup(e, { emit: n }) {
    const l = e, o = n, r = l.opened.record?.id ?? crypto.randomUUID(), s = A(he(l.opened.definition)), d = A(l.opened.record), m = A(JSON.stringify(s.value)), p = A(""), b = A({ version: d.value?.version ?? 0, responses: 0 }), { busy: x, error: V, run: h } = Se(), D = !d.value || (d.value.access & _t) !== 0, L = ["Design", "Preview", "Publish", "Responses"].filter((j) => D || j === "Preview" || j === "Responses").map((j) => ({ id: j, label: j })), _ = A(L[0].id), k = H(() => m.value !== JSON.stringify(s.value));
    le(k, (j) => o("dirty", j), { flush: "sync" }), le(k, (j) => j && (p.value = ""));
    const f = H(() => {
      if (!d.value) return k.value ? "Not saved yet" : "New form";
      if (k.value) return "Unsaved changes";
      if (p.value) return p.value;
      const { live: j, version: M } = d.value;
      return j === M ? "Published" : j ? `Draft, revision ${j} is live` : "Draft";
    }), K = H(() => !x.value && b.value.version > (d.value?.version ?? 0)), Z = ct(
      r,
      ({ meta: j }) => b.value = { version: Number(j.version), responses: Number(j.response_count) },
      Ie
    ), Y = A({ revisions: 0, invitations: 0 }), ae = (j = Y.value) => X("get", { id: r, revisionsOffset: j.revisions * 50, invitesOffset: j.invitations * 50 });
    async function te(j = Y.value) {
      const M = await ae(j);
      b.value.version = M.version, M.version === d.value?.version && (Y.value = j, d.value = M);
    }
    let ne = !1;
    Le(async () => {
      ne && d.value && await h(te), ne = !0;
    });
    async function ie(j, M) {
      const J = he(s.value), pe = d.value, { version: me } = await X(j, { id: r, version: pe?.version ?? 0, definition: J });
      m.value = JSON.stringify(J), d.value = {
        ...pe ?? { id: r, access: 15, audience: "internal", revisions: [], invitations: [] },
        definition: J,
        version: me,
        live: j === "publish" ? me : j === "withdraw" ? 0 : pe?.live ?? 0
      }, p.value = M(me), await te({ revisions: 0, invitations: 0 });
    }
    const q = () => h(() => ie("save", () => "Draft saved")), S = () => h(() => ie("publish", (j) => "Published revision " + j)), C = () => h(() => ie("withdraw", () => "Publication withdrawn")), G = () => $e("Discard unsaved changes?", "Your edits will be lost.", "Discard", "Keep editing");
    async function se() {
      k.value && !await G() || (o("dirty", !1), o("close"));
    }
    const ce = () => h(async () => {
      if (k.value && !await G()) return;
      const j = await ae();
      d.value = j, s.value = he(j.definition), m.value = JSON.stringify(s.value);
    }), ve = (j) => h(async () => {
      if (k.value && !await $e("Replace your draft?", `Revision ${j} replaces your unsaved edits.`, "Use revision", "Keep editing"))
        return;
      const { definition: M } = await X("resolve", {
        ref: { provider: "kickside.forms:database_provider", id: r, revision: String(j) }
      });
      s.value = M, _.value = "Design";
    });
    function be(j) {
      !(j.ctrlKey || j.metaKey) || j.key.toLowerCase() !== "s" || !D || (j.preventDefault(), (k.value || !d.value) && q());
    }
    return Ve(() => Z?.()), (j, M) => (i(), u("div", {
      class: "workspace",
      "data-form-id": v(r),
      "aria-busy": v(x),
      onKeydown: be
    }, [
      t("header", fi, [
        t("button", {
          class: "kx-iconbtn lg",
          "aria-label": "Back to forms",
          disabled: v(x),
          onClick: se
        }, [
          y(v(N), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ], 8, ki),
        t("div", yi, [
          t("h1", {
            title: s.value.title
          }, w(s.value.title || "Untitled form"), 9, hi),
          t("small", gi, w(f.value), 1)
        ]),
        v(D) ? (i(), u("button", {
          key: 0,
          class: "kx-btn kx-btn-ghost",
          "aria-keyshortcuts": "Control+S Meta+S",
          disabled: v(x) || !k.value && !!d.value,
          onClick: q
        }, " Save draft ", 8, xi)) : $("", !0)
      ]),
      t("nav", wi, [
        y(at, {
          tabs: v(L),
          active: _.value,
          onSelect: M[0] || (M[0] = (J) => _.value = J)
        }, null, 8, ["tabs", "active"])
      ]),
      v(V) ? (i(), O(qe, {
        key: 0,
        severity: "danger",
        onDismiss: M[1] || (M[1] = (J) => V.value = "")
      }, {
        default: P(() => [
          I(w(v(V)), 1)
        ]),
        _: 1
      })) : $("", !0),
      K.value ? (i(), u("p", $i, [
        M[7] || (M[7] = t("span", { class: "kx-notice-text" }, "Another editor changed this form. Your draft is unchanged.", -1)),
        t("button", {
          class: "kx-btn kx-btn-ghost sm",
          onClick: ce
        }, "Reopen")
      ])) : $("", !0),
      v(D) ? W((i(), O(pn, {
        key: 2,
        modelValue: s.value,
        "onUpdate:modelValue": M[2] || (M[2] = (J) => s.value = J),
        onRefused: M[3] || (M[3] = (J) => V.value = J)
      }, null, 8, ["modelValue"])), [
        [Qe, _.value === "Design"]
      ]) : $("", !0),
      _.value === "Preview" ? (i(), O(kn, {
        key: 3,
        definition: s.value,
        onFailed: M[4] || (M[4] = (J) => V.value = J)
      }, null, 8, ["definition"])) : _.value === "Publish" ? (i(), O(ei, {
        key: 4,
        modelValue: s.value,
        "onUpdate:modelValue": M[5] || (M[5] = (J) => s.value = J),
        record: d.value,
        origin: e.origin,
        dirty: k.value,
        busy: v(x),
        pages: Y.value,
        run: v(h),
        onPublish: S,
        onWithdraw: C,
        onReuse: ve,
        onPage: M[6] || (M[6] = (J) => v(h)(() => te(J)))
      }, null, 8, ["modelValue", "record", "origin", "dirty", "busy", "pages", "run"])) : _.value === "Responses" ? (i(), O(pi, {
        key: 5,
        id: v(r),
        saved: !!d.value,
        editable: v(D),
        sections: s.value.sections,
        received: b.value.responses
      }, null, 8, ["id", "saved", "editable", "sections", "received"])) : $("", !0)
    ], 40, mi));
  }
}), Ci = { key: 0 }, Vi = /* @__PURE__ */ F({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const n = e, l = H(() => n.state.deletion_job === null || ["dead", "cancelled"].includes(n.state.deletion_job?.status || ""));
    return (o, r) => e.state.deleting_at ? (i(), u("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: r[1] || (r[1] = de(() => {
      }, ["stop"])),
      onKeydown: r[2] || (r[2] = de(() => {
      }, ["stop"]))
    }, [
      l.value ? (i(), u(R, { key: 0 }, [
        t("span", null, [
          r[3] || (r[3] = I("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (i(), u("span", Ci, ": " + w(e.state.deletion_job.last_error), 1)) : $("", !0)
        ]),
        y(v(et), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: r[0] || (r[0] = de((s) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (i(), u(R, { key: 1 }, [
        y(v(tt), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        r[4] || (r[4] = t("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : $("", !0);
  }
}), ke = "data-kx-cut-title";
function Si(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function De(e, n) {
  const l = (n ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (l && Si(e))
    e.hasAttribute(ke) || e.setAttribute(ke, e.getAttribute("title") ?? ""), e.setAttribute("title", l);
  else if (e.hasAttribute(ke)) {
    const o = e.getAttribute(ke) ?? "";
    o ? e.setAttribute("title", o) : e.removeAttribute("title"), e.removeAttribute(ke);
  }
}
const Di = {
  mounted(e, n) {
    const l = { observer: null, text: n.value };
    e.__kxCut = l, typeof ResizeObserver < "u" && (l.observer = new ResizeObserver(() => De(e, l.text)), l.observer.observe(e)), De(e, l.text);
  },
  updated(e, n) {
    const l = e.__kxCut;
    l && (l.text = n.value), De(e, n.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, ji = {
  key: 0,
  class: "kx-pill-dot",
  "aria-hidden": "true"
}, Ui = /* @__PURE__ */ F({
  __name: "KxPill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(e) {
    return (n, l) => W((i(), O(v(nt), {
      severity: e.severity || void 0,
      class: "kx-pill kx-tag-sm kx-cut"
    }, {
      default: P(() => [
        e.dot ? (i(), u("span", ji)) : e.icon ? (i(), O(v(N), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
        oe(n.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"])), [
      [v(Di)]
    ]);
  }
}), Ai = { class: "kx-search" }, Ri = ["aria-label", "value", "placeholder"], Pi = /* @__PURE__ */ F({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: n }) {
    const l = n;
    return (o, r) => (i(), u("div", Ai, [
      y(v(N), {
        icon: "tabler:search",
        class: "kx-search-ico",
        "aria-hidden": "true"
      }),
      t("input", {
        class: "kx-search-input",
        type: "search",
        "aria-label": e.placeholder || "Search",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: r[0] || (r[0] = (s) => l("update:modelValue", s.target.value))
      }, null, 40, Ri),
      e.modelValue ? (i(), u("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: r[1] || (r[1] = (s) => l("update:modelValue", ""))
      }, [
        y(v(N), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : $("", !0)
    ]));
  }
}), Ei = { class: "system-section-head" }, Ni = { class: "system-section-head-text" }, qi = {
  key: 0,
  class: "kx-head-actions"
}, Mi = /* @__PURE__ */ F({
  __name: "SettingsSectionHead",
  props: {
    title: {},
    description: {}
  },
  setup(e) {
    return (n, l) => (i(), u("header", Ei, [
      t("div", Ni, [
        t("h1", null, w(e.title), 1),
        t("p", null, w(e.description), 1)
      ]),
      n.$slots.actions ? (i(), u("div", qi, [
        oe(n.$slots, "actions")
      ])) : $("", !0)
    ]));
  }
});
function Oi() {
  let e = 0;
  return () => {
    const n = ++e;
    return () => n === e;
  };
}
function Li(e, n, l, o) {
  const r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  function d(b, x) {
    const V = e.value.find((f) => n(f) === b), h = s.get(b), D = x?.job_id || h?.state.deletion_job_id || V?.deletion_job_id, L = h ? h.state.deletion_job_id : V?.deleting_at ? V.deletion_job_id : void 0;
    if ((h || V?.deleting_at) && D === L || D && h?.superseded.has(D)) return;
    const _ = {
      deleting_at: h?.state.deleting_at || V?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: D
    }, k = new Set(h?.superseded);
    for (const f of [h?.state.deletion_job_id, V?.deletion_job_id])
      f && f !== D && k.add(f);
    s.set(b, { state: _, superseded: k }), V && (Object.assign(V, _), V.deletion_job = void 0);
  }
  const m = le(() => e.value, (b, x = []) => {
    const V = b.filter((h) => !r.has(n(h)));
    for (const h of x)
      r.has(n(h)) || V.some((D) => n(D) === n(h)) || h.deleting_at && o?.(n(h));
    if (V.length !== b.length) {
      e.value = V;
      return;
    }
    for (const h of b) {
      h.deleting_at && h.deletion_job === void 0 && !x.includes(h) && (h.deletion_job = null);
      const D = s.get(n(h));
      if (D) {
        const _ = h.deletion_job_id;
        h.deleting_at && _ && _ !== D.state.deletion_job_id && !D.superseded.has(_) && (D.state.deletion_job_id && D.superseded.add(D.state.deletion_job_id), D.state.deletion_job_id = _), _ !== D.state.deletion_job_id && (h.deletion_job = void 0), Object.assign(h, D.state);
      }
      const L = x.find((_) => n(_) === n(h));
      h.deletion_job === void 0 && L?.deletion_job_id === h.deletion_job_id && (h.deletion_job = L?.deletion_job);
    }
  }, { immediate: !0 }), p = Pe("@message", (b) => {
    const x = dt(b);
    if (!x) return;
    const V = e.value.find((h) => n(h) === x.component_id);
    x.event === "component.deleted" ? (V && !r.has(x.component_id) && o?.(x.component_id), r.add(x.component_id), s.delete(x.component_id), e.value = e.value.filter((h) => n(h) !== x.component_id)) : V && d(x.component_id, { job_id: x.deletion_job_id });
  });
  return Ve(() => {
    m(), typeof p == "function" && p();
  }), { acceptDeletion: d };
}
const Ti = /* @__PURE__ */ F({
  __name: "Share",
  props: {
    id: {},
    title: {}
  },
  emits: ["close", "failed"],
  setup(e, { emit: n }) {
    const l = e, o = n, r = A();
    return Ce(async () => {
      try {
        await Ne("kickside-share", { timeoutMs: 8e3 });
      } catch {
        o("failed", "The sharing dialog could not be loaded.");
        return;
      }
      const s = document.createElement("kickside-share"), d = encodeURIComponent(l.id);
      s.setAttribute(
        "config",
        JSON.stringify({
          resource_id: l.id,
          access_url: "/api/v1/component-access/grants/" + d,
          share_url: "/api/v1/component-access/share/" + d,
          title: l.title
        })
      ), s.addEventListener("close", () => o("close")), r.value?.append(s);
    }), (s, d) => (i(), u("div", {
      ref_key: "mount",
      ref: r
    }, null, 512));
  }
}), Fi = ["aria-busy"], Bi = ["aria-expanded"], Ki = ["disabled"], Ii = ["disabled"], Wi = { class: "templates" }, Ji = ["disabled", "onClick"], Hi = { class: "line spread" }, Yi = { class: "rows" }, zi = ["disabled", "onClick"], Gi = { class: "facts" }, Qi = ["aria-label", "onClick"], Xi = ["aria-label", "disabled", "onClick"], Zi = { key: 0 }, el = 50, tl = /* @__PURE__ */ F({
  __name: "Library",
  emits: ["open", "origin"],
  setup(e, { emit: n }) {
    const l = n, o = [
      { name: "Blank form", key: "blank", icon: "tabler:file-plus" },
      { name: "Contact us", key: "contact", icon: "tabler:mail" },
      { name: "Property review", key: "review", icon: "tabler:building" },
      { name: "Feedback", key: "feedback", icon: "tabler:message" }
    ], r = { provider: "kickside.forms:registry_provider", id: "kickside.forms:contact", revision: "1" }, s = A([]), d = A(!1), m = A(""), p = A(0), b = A(!1), x = A(), V = A(!1), h = A({ ...r }), { busy: D, error: L, run: _ } = Se(), k = Oi();
    async function f(q = p.value) {
      const S = k(), C = await X("list", {
        offset: q * el,
        search: m.value
      });
      S() && (p.value = q, b.value = C.more, s.value = C.forms, d.value = !0, l("origin", C.origin));
    }
    const K = () => _(() => f());
    Le(K), le(m, (q, S, C) => {
      const G = window.setTimeout(() => void f(0).catch((se) => L.value = se.message), 250);
      C(() => window.clearTimeout(G));
    });
    const { acceptDeletion: Z } = Li(s, (q) => q.id, void 0, K), Y = Pe("@message", (q) => {
      const S = Be(q, void 0, Ie);
      if (!S) return;
      const C = s.value.find((be) => be.id === S.component_id);
      if (!C) return void ("live_revision" in S.meta && !p.value && !m.value && K());
      const { title: G, version: se, live_revision: ce, response_count: ve } = S.meta;
      Object.assign(C, { title: G, version: se, live: ce, responses: ve });
    });
    Ve(() => Y());
    const ae = (q) => _(async () => {
      const S = await X("get", { id: q });
      l("open", { definition: S.definition, record: S });
    }), te = (q) => _(async () => {
      const { definition: S } = await X("resolve", { ref: q });
      l("open", { definition: { ...S, audience: "internal" } });
    }), ne = (q) => q === "contact" ? te(r) : l("open", { definition: St(q) });
    async function ie(q) {
      await $e("Delete form", `Delete “${q.title}” with all its responses and files? This can't be undone.`, "Delete") && await _(async () => Z(q.id, await X("delete", { id: q.id })));
    }
    return (q, S) => (i(), u("main", {
      class: "workspace library",
      "aria-busy": v(D)
    }, [
      y(Mi, {
        title: "Forms",
        description: "Build a form, publish it and review the responses."
      }, {
        actions: P(() => [
          t("button", {
            class: "kx-btn kx-btn-ghost",
            "aria-expanded": V.value,
            onClick: S[0] || (S[0] = (C) => V.value = !V.value)
          }, [
            y(v(N), {
              icon: "tabler:stack-2",
              "aria-hidden": "true"
            }),
            S[11] || (S[11] = I("From provider ", -1))
          ], 8, Bi),
          t("button", {
            class: "kx-btn kx-btn-primary",
            disabled: v(D),
            onClick: S[1] || (S[1] = (C) => ne("blank"))
          }, [
            y(v(N), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            S[12] || (S[12] = I("New form ", -1))
          ], 8, Ki)
        ]),
        _: 1
      }),
      v(L) ? (i(), O(qe, {
        key: 0,
        severity: "danger",
        onDismiss: S[2] || (S[2] = (C) => L.value = "")
      }, {
        default: P(() => [
          I(w(v(L)), 1)
        ]),
        _: 1
      })) : $("", !0),
      V.value ? (i(), u("form", {
        key: 1,
        class: "import",
        onSubmit: S[6] || (S[6] = de((C) => te(h.value), ["prevent"]))
      }, [
        y(B, { label: "Provider binding" }, {
          default: P(() => [
            W(t("input", {
              "onUpdate:modelValue": S[3] || (S[3] = (C) => h.value.provider = C),
              class: "kx-textinput",
              required: ""
            }, null, 512), [
              [
                z,
                h.value.provider,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          _: 1
        }),
        y(B, { label: "Definition ID" }, {
          default: P(() => [
            W(t("input", {
              "onUpdate:modelValue": S[4] || (S[4] = (C) => h.value.id = C),
              class: "kx-textinput",
              required: ""
            }, null, 512), [
              [
                z,
                h.value.id,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          _: 1
        }),
        y(B, { label: "Revision" }, {
          default: P(() => [
            W(t("input", {
              "onUpdate:modelValue": S[5] || (S[5] = (C) => h.value.revision = C),
              class: "kx-textinput",
              required: ""
            }, null, 512), [
              [
                z,
                h.value.revision,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          _: 1
        }),
        t("button", {
          class: "kx-btn kx-btn-primary",
          disabled: v(D)
        }, "Use definition", 8, Ii)
      ], 32)) : $("", !0),
      S[14] || (S[14] = t("h2", null, "Start with a template", -1)),
      t("div", Wi, [
        (i(), u(R, null, T(o, (C) => t("button", {
          key: C.key,
          class: "tile",
          disabled: v(D),
          onClick: (G) => ne(C.key)
        }, [
          y(v(N), {
            icon: C.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          t("strong", null, w(C.name), 1)
        ], 8, Ji)), 64))
      ]),
      t("div", Hi, [
        S[13] || (S[13] = t("h2", null, "Your forms", -1)),
        y(Pi, {
          modelValue: m.value,
          "onUpdate:modelValue": S[7] || (S[7] = (C) => m.value = C),
          class: "kx-search-bar",
          placeholder: "Search forms"
        }, null, 8, ["modelValue"])
      ]),
      t("div", Yi, [
        (i(!0), u(R, null, T(s.value, (C) => (i(), u("div", {
          key: C.id,
          class: "row"
        }, [
          t("button", {
            class: "name",
            disabled: v(D) || !!C.deleting_at,
            onClick: (G) => ae(C.id)
          }, [
            t("strong", null, w(C.title), 1),
            t("span", Gi, [
              y(Ui, {
                severity: C.live ? "success" : "secondary"
              }, {
                default: P(() => [
                  I(w(C.live ? "Live · v" + C.live : "Draft"), 1)
                ]),
                _: 2
              }, 1032, ["severity"]),
              t("span", null, w(C.responses) + " " + w(C.responses === 1 ? "response" : "responses"), 1),
              t("span", null, "Changed " + w(v(We)(C.changed)), 1)
            ])
          ], 8, zi),
          C.deleting_at ? (i(), O(Vi, {
            key: 0,
            state: C,
            onRetry: (G) => ie(C)
          }, null, 8, ["state", "onRetry"])) : (i(), u(R, { key: 1 }, [
            C.access & v(Vt) ? (i(), u("button", {
              key: 0,
              class: "kx-iconbtn lg",
              title: "Share",
              "aria-label": "Share " + C.title,
              onClick: (G) => x.value = C
            }, [
              y(v(N), {
                icon: "tabler:share",
                "aria-hidden": "true"
              })
            ], 8, Qi)) : $("", !0),
            C.access & v(Ct) ? (i(), u("button", {
              key: 1,
              class: "kx-iconbtn lg danger",
              title: "Delete",
              "aria-label": "Delete " + C.title,
              disabled: v(D),
              onClick: (G) => ie(C)
            }, [
              y(v(N), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              })
            ], 8, Xi)) : $("", !0)
          ], 64))
        ]))), 128)),
        s.value.length ? $("", !0) : (i(), u("p", Zi, w(d.value ? m.value ? "No matching forms." : "Forms you create or that are shared with you appear here." : "Loading forms…"), 1))
      ]),
      y(_e, {
        label: "Forms",
        page: p.value,
        busy: v(D),
        more: b.value,
        onChange: S[8] || (S[8] = (C) => v(_)(() => f(C)))
      }, null, 8, ["page", "busy", "more"]),
      x.value ? (i(), O(Ti, {
        id: x.value.id,
        key: x.value.id,
        title: x.value.title,
        onClose: S[9] || (S[9] = (C) => x.value = void 0),
        onFailed: S[10] || (S[10] = (C) => {
          x.value = void 0, L.value = C;
        })
      }, null, 8, ["id", "title"])) : $("", !0)
    ], 8, Fi));
  }
}), nl = /* @__PURE__ */ F({
  __name: "App",
  setup(e) {
    const n = Xe(), l = A(""), o = A(!1), r = Ye();
    function s(m) {
      o.value = m, r("dirty-change", { dirty: m });
    }
    function d(m) {
      o.value && m.preventDefault();
    }
    return Ce(() => window.addEventListener("beforeunload", d)), Ve(() => window.removeEventListener("beforeunload", d)), (m, p) => n.value ? (i(), O(_i, {
      key: 0,
      opened: n.value,
      origin: l.value,
      onDirty: s,
      onClose: p[0] || (p[0] = (b) => n.value = void 0)
    }, null, 8, ["opened", "origin"])) : (i(), O(tl, {
      key: 1,
      onOpen: p[1] || (p[1] = (b) => n.value = b),
      onOrigin: p[2] || (p[2] = (b) => l.value = b)
    }));
  }
}), dl = { rootComponent: nl, plugins: [ze] };
export {
  dl as mountConfig
};
