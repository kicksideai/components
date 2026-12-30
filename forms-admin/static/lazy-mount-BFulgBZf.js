import { u as Le, a as Ye, P as ze } from "./wc-runtime-KZy793Ly.js";
import { defineComponent as F, computed as J, openBlock as i, createElementBlock as u, normalizeClass as G, createVNode as k, unref as v, createElementVNode as t, renderSlot as ae, Fragment as P, renderList as T, createBlock as L, createCommentVNode as w, createTextVNode as K, toDisplayString as x, withKeys as xe, withCtx as E, withDirectives as I, vModelSelect as je, ref as R, useModel as Te, watch as se, vModelText as Y, isRef as Me, withModifiers as de, mergeModels as Ue, onMounted as Ce, nextTick as Ge, onBeforeUnmount as Ve, vShow as Qe, shallowRef as Xe } from "vue";
import { Icon as q } from "@iconify/vue";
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
    const l = e, o = n, r = J(() => l.severity === "danger" ? "error" : l.severity), s = J(
      () => l.severity === "danger" ? "tabler:alert-triangle" : l.severity === "success" ? "tabler:circle-check" : "tabler:info-circle"
    );
    return (d, m) => (i(), u("div", {
      class: G(["kx-notice", r.value]),
      role: "status"
    }, [
      k(v(q), {
        icon: s.value,
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      t("span", it, [
        ae(d.$slots, "default")
      ]),
      t("button", {
        type: "button",
        class: "kx-iconbtn sm",
        "aria-label": "Dismiss",
        onClick: m[0] || (m[0] = (p) => o("dismiss"))
      }, [
        k(v(q), {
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
      const p = l.tabs.length, b = s.key === "Home" ? 0 : s.key === "End" ? p - 1 : (d + m + p) % p, g = l.tabs[b];
      o("select", g.id), s.currentTarget.parentElement?.children[b]?.focus();
    }
    return (s, d) => (i(), u("div", lt, [
      (i(!0), u(P, null, T(e.tabs, (m, p) => (i(), u("button", {
        key: m.id,
        type: "button",
        class: G(["kx-tab", { on: e.active === m.id }]),
        role: "tab",
        "aria-selected": e.active === m.id,
        tabindex: e.active === m.id ? 0 : -1,
        onClick: (b) => o("select", m.id),
        onKeydown: (b) => r(b, p)
      }, [
        m.icon ? (i(), L(v(q), {
          key: 0,
          icon: m.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : w("", !0),
        K(" " + x(m.label) + " ", 1),
        m.count !== void 0 ? (i(), u("span", ot, x(m.count), 1)) : w("", !0)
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
      t("span", bt, x(e.label), 1),
      ae(n.$slots, "default"),
      e.help ? (i(), u("small", pt, x(e.help), 1)) : w("", !0)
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
      (i(!0), u(P, null, T(e.options, (m) => (i(), u("button", {
        key: m.value,
        type: "button",
        role: "radio",
        class: G(["kx-seg-opt", { on: m.value === e.modelValue }]),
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
        m.icon ? (i(), L(v(q), {
          key: 0,
          icon: m.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : w("", !0),
        K(x(m.label), 1),
        m.count ? (i(), u("span", kt, x(m.count), 1)) : w("", !0)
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
      class: G(["kx-switch", { disabled: e.disabled }])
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
      e.label ? (i(), u("span", ht, x(e.label), 1)) : w("", !0)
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
    return (r, s) => e.subject.when || e.sources.length ? (i(), u(P, { key: 0 }, [
      k(B, { label: e.label }, {
        default: E(() => [
          t("select", {
            class: "kx-nativeselect",
            value: e.subject.when?.field ?? "",
            onChange: l
          }, [
            s[1] || (s[1] = t("option", { value: "" }, "Always", -1)),
            (i(!0), u(P, null, T(e.sources, (d) => (i(), u("option", {
              key: d.id,
              value: d.id
            }, x(d.label), 9, xt))), 128))
          ], 40, gt)
        ]),
        _: 1
      }, 8, ["label"]),
      e.subject.when ? (i(), L(B, {
        key: 0,
        label: "Equals"
      }, {
        default: E(() => [
          I(t("select", {
            "onUpdate:modelValue": s[0] || (s[0] = (d) => e.subject.when.equals = d),
            class: "kx-nativeselect"
          }, [
            (i(!0), u(P, null, T(o(), (d) => (i(), u("option", {
              key: String(d),
              value: d
            }, x(d === !0 ? "Yes" : d === !1 ? "No" : d), 9, wt))), 128))
          ], 512), [
            [je, e.subject.when.equals]
          ])
        ]),
        _: 1
      })) : w("", !0)
    ], 64)) : w("", !0);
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
  const e = R(!1), n = R("");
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
    const l = n, o = Te(e, "modelValue"), r = R(0), s = R(-1), d = R("desktop"), m = R(!1), p = J(() => o.value.sections[r.value]), b = J(() => p.value.fields[s.value]);
    function g(h, a = -1) {
      r.value = h, s.value = a;
    }
    const V = R([]), y = R([]);
    let D = JSON.stringify(o.value);
    se(
      () => JSON.stringify(o.value),
      (h) => {
        D !== h && (V.value = [...V.value.slice(-49), D], y.value = [], D = h, p.value || g(0));
      },
      { flush: "sync" }
    );
    function U(h, a) {
      const c = h.pop();
      c && (a.push(D), D = c, g(0), o.value = JSON.parse(c));
    }
    const $ = (h) => (a) => h.includes(a.type), f = J(
      () => p.value.fields.slice(0, s.value).filter($(["choice", "rating", "toggle", "lookup"]))
    ), _ = J(
      () => o.value.layout === "steps" ? o.value.sections.slice(0, r.value).filter((h) => !h.repeated).flatMap((h) => h.fields.filter($(["choice", "rating", "toggle"]))) : []
    ), H = J(() => o.value.sections.some((h) => h.when)), le = (h) => o.value.sections.some((a) => a.when?.field === h || a.fields.some((c) => c.when?.field === h));
    function Q(h, a = r.value) {
      m.value = !1;
      const c = o.value.sections[a].fields;
      c.push(Re(h)), g(a, c.length - 1);
    }
    function Z() {
      o.value.sections.push({ id: Ae(), title: "New section", fields: [Re("text")] }), g(o.value.sections.length - 1);
    }
    function te(h, a, c) {
      const A = h.slice();
      return A.splice(c, 0, ...A.splice(a, 1)), A;
    }
    function ne(h, a) {
      if (h < 0 || !p.value.fields[a]) return;
      const c = te(p.value.fields, h, a);
      if (c.some((A, N) => A.when && !c.slice(0, N).some((ee) => ee.id === A.when.field)))
        return l("refused", "Move the controlling question first.");
      p.value.fields = c, s.value = a;
    }
    function ie(h) {
      if (!o.value.sections[h]) return;
      const a = te(o.value.sections, r.value, h);
      if (a.some((c, A) => c.when && !a.slice(0, A).some((N) => N.fields.some((ee) => ee.id === c.when.field))))
        return l("refused", "Move the controlling section first.");
      o.value.sections = a, g(h);
    }
    let M = -1;
    function S(h, a) {
      h === r.value && ne(M, a), M = -1;
    }
    function C() {
      if (le(b.value.id)) return l("refused", "Remove the rule that depends on this question first.");
      p.value.fields.splice(s.value, 1), s.value = -1;
    }
    function z() {
      const h = o.value.sections.filter((a) => a !== p.value);
      if (h.some((a) => p.value.fields.some((c) => c.id === a.when?.field)))
        return l("refused", "Remove the step rule that depends on this section first.");
      o.value.sections = h, g(0);
    }
    function oe() {
      const h = { ...he(b.value), id: Ae(), label: b.value.label + " copy" };
      p.value.fields.splice(++s.value, 0, h);
    }
    function ce(h, a) {
      const c = a.target.valueAsNumber;
      Number.isNaN(c) ? delete h.max : h.max = Math.max(1, Math.trunc(c));
    }
    function ve(h, a) {
      const c = h.options ?? [], A = h.points;
      h.options = [
        ...new Set(
          a.target.value.split(`
`).map((N) => N.trim()).filter(Boolean)
        )
      ], A && (h.points = h.options.map((N) => A[c.indexOf(N)] ?? 0));
    }
    function be(h, a) {
      a ? h.points = h.options?.map((c, A) => A + 1) : delete h.points;
    }
    function j(h) {
      h.options = Array.from({ length: 11 }, (a, c) => String(c)), h.points = h.options.map(Number), h.wide = !0;
    }
    function O(h, a) {
      a.target.value ? h.control = "cards" : delete h.control;
    }
    function W(h, a) {
      a ? h.repeated = !0 : delete h.repeated;
    }
    function pe() {
      const h = o.value.outcomes ??= [];
      h.push({ minimum: (h.at(-1)?.minimum ?? 0) + 1, message: "" });
    }
    function me(h) {
      o.value.outcomes.splice(h, 1), o.value.outcomes.length || delete o.value.outcomes;
    }
    return (h, a) => (i(), u("div", Dt, [
      t("aside", jt, [
        t("div", Ut, [
          a[28] || (a[28] = t("h2", null, "Sections", -1)),
          t("button", {
            class: "kx-iconbtn",
            "aria-label": "Add section",
            title: "Add section",
            onClick: Z
          }, [
            k(v(q), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ])
        ]),
        t("div", At, [
          (i(!0), u(P, null, T(o.value.sections, (c, A) => (i(), u("button", {
            key: c.id,
            class: G({ chosen: r.value === A }),
            onClick: (N) => g(A)
          }, [
            t("span", null, x(A + 1) + ". " + x(c.title), 1),
            t("small", null, x(c.fields.length), 1)
          ], 10, Rt))), 128))
        ]),
        a[29] || (a[29] = t("h2", { class: "wide-only" }, "Insert a field", -1)),
        t("button", {
          class: "kx-btn kx-btn-ghost narrow-only",
          "aria-expanded": m.value,
          onClick: a[0] || (a[0] = (c) => m.value = !m.value)
        }, [
          k(v(q), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          K(x(m.value ? "Hide field types" : "Insert a field"), 1)
        ], 8, Pt),
        t("div", {
          class: G(["toolbox", { expanded: m.value }])
        }, [
          (i(!0), u(P, null, T(v(ye), (c, A) => (i(), u("button", {
            key: A,
            onClick: (N) => Q(A)
          }, [
            k(v(q), {
              icon: c[1],
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            K(x(c[0]), 1)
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
              onClick: a[1] || (a[1] = (c) => U(V.value, y.value))
            }, [
              k(v(q), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ], 8, Ot),
            t("button", {
              class: "kx-iconbtn lg",
              disabled: !y.value.length,
              "aria-label": "Redo",
              title: "Redo",
              onClick: a[2] || (a[2] = (c) => U(y.value, V.value))
            }, [
              k(v(q), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ], 8, Lt)
          ]),
          k(Ke, {
            modelValue: d.value,
            "onUpdate:modelValue": a[3] || (a[3] = (c) => d.value = c),
            label: "Canvas width",
            options: v(He)
          }, null, 8, ["modelValue", "options"])
        ]),
        t("div", {
          class: G(["sheet", { compact: d.value === "phone" }])
        }, [
          t("div", Tt, [
            I(t("input", {
              "onUpdate:modelValue": a[4] || (a[4] = (c) => o.value.title = c),
              "aria-label": "Form title",
              placeholder: "Form title"
            }, null, 512), [
              [Y, o.value.title]
            ]),
            I(t("textarea", {
              "onUpdate:modelValue": a[5] || (a[5] = (c) => o.value.description = c),
              "aria-label": "Description",
              rows: "2",
              placeholder: "Add a description…"
            }, null, 512), [
              [Y, o.value.description]
            ])
          ]),
          (i(!0), u(P, null, T(o.value.sections, (c, A) => (i(), u("article", {
            key: c.id,
            class: G({ current: r.value === A })
          }, [
            t("button", {
              class: "sectionTitle",
              onClick: (N) => g(A)
            }, [
              K(x(c.title || "Section"), 1),
              c.when ? (i(), u("small", Bt, "Conditional")) : w("", !0),
              c.repeated ? (i(), u("small", Kt, "Repeating")) : w("", !0)
            ], 8, Ft),
            t("div", {
              class: G(["cells", { grid: o.value.layout === "grid" }])
            }, [
              (i(!0), u(P, null, T(c.fields, (N, ee) => (i(), u("button", {
                key: N.id,
                class: G(["cell", { full: N.wide || N.type === "textarea", picked: r.value === A && s.value === ee }]),
                draggable: "true",
                onDragstart: (re) => (g(A, ee), Me(M) ? M.value = ee : M = ee),
                onDragover: a[6] || (a[6] = de(() => {
                }, ["prevent"])),
                onDrop: de((re) => S(A, ee), ["prevent"]),
                onDragend: a[7] || (a[7] = (re) => Me(M) ? M.value = -1 : M = -1),
                onClick: (re) => g(A, ee)
              }, [
                t("strong", null, x(N.label || "Question") + x(N.required ? " *" : ""), 1),
                N.control ? (i(), u("span", Wt, [
                  (i(!0), u(P, null, T(N.options, (re) => (i(), u("span", { key: re }, x(re), 1))), 128))
                ])) : (i(), u("span", {
                  key: 1,
                  class: G(["mock", { tall: N.type === "textarea" }])
                }, [
                  k(v(q), {
                    icon: v(ye)[N.type][1],
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  K(x(v(ye)[N.type][0]), 1)
                ], 2)),
                N.help || N.when ? (i(), u("small", Jt, x([N.help, N.when && "Conditional"].filter(Boolean).join(" · ")), 1)) : w("", !0)
              ], 42, It))), 128))
            ], 2),
            t("button", {
              class: "kx-btn kx-btn-ghost sm add",
              onClick: (N) => Q("text", A)
            }, [
              k(v(q), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              a[30] || (a[30] = K("Add question ", -1))
            ], 8, Ht)
          ], 2))), 128))
        ], 2)
      ]),
      t("aside", Yt, [
        b.value ? (i(), u(P, { key: 0 }, [
          t("div", zt, [
            t("h2", null, x(v(ye)[b.value.type][0]), 1),
            t("button", {
              class: "kx-iconbtn",
              "aria-label": "Done editing field",
              title: "Done",
              onClick: a[8] || (a[8] = (c) => s.value = -1)
            }, [
              k(v(q), {
                icon: "tabler:check",
                "aria-hidden": "true"
              })
            ])
          ]),
          k(B, { label: "Label" }, {
            default: E(() => [
              I(t("input", {
                "onUpdate:modelValue": a[9] || (a[9] = (c) => b.value.label = c),
                class: "kx-textinput"
              }, null, 512), [
                [Y, b.value.label]
              ])
            ]),
            _: 1
          }),
          k(B, { label: "Help text" }, {
            default: E(() => [
              I(t("textarea", {
                "onUpdate:modelValue": a[10] || (a[10] = (c) => b.value.help = c),
                class: "kx-textinput",
                rows: "2"
              }, null, 512), [
                [Y, b.value.help]
              ])
            ]),
            _: 1
          }),
          b.value.options ? (i(), L(B, {
            key: 0,
            label: "Choices, one per line"
          }, {
            default: E(() => [
              t("textarea", {
                class: "kx-textinput",
                rows: "4",
                value: b.value.options.join(`
`),
                onChange: a[11] || (a[11] = (c) => ve(b.value, c))
              }, null, 40, Gt)
            ]),
            _: 1
          })) : w("", !0),
          b.value.type === "rating" ? (i(), u("button", {
            key: 1,
            class: "kx-btn kx-btn-ghost",
            onClick: a[12] || (a[12] = (c) => j(b.value))
          }, "Use 0–10 scale")) : w("", !0),
          b.value.type === "choice" ? (i(), L(B, {
            key: 2,
            label: "Display"
          }, {
            default: E(() => [
              t("select", {
                class: "kx-nativeselect",
                value: b.value.control ?? "",
                onChange: a[13] || (a[13] = (c) => O(b.value, c))
              }, [...a[31] || (a[31] = [
                t("option", { value: "" }, "Menu", -1),
                t("option", { value: "cards" }, "Choice cards", -1)
              ])], 40, Qt)
            ]),
            _: 1
          })) : w("", !0),
          ["choice", "rating"].includes(b.value.type) ? (i(), u(P, { key: 3 }, [
            k(ue, {
              "model-value": !!b.value.points,
              label: "Assign points",
              "onUpdate:modelValue": a[14] || (a[14] = (c) => be(b.value, c))
            }, null, 8, ["model-value"]),
            b.value.points ? (i(!0), u(P, { key: 0 }, T(b.value.options, (c, A) => (i(), L(B, {
              key: A,
              label: "Points for " + c
            }, {
              default: E(() => [
                I(t("input", {
                  "onUpdate:modelValue": (N) => b.value.points[A] = N,
                  class: "kx-textinput",
                  type: "number"
                }, null, 8, Xt), [
                  [
                    Y,
                    b.value.points[A],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              _: 2
            }, 1032, ["label"]))), 128)) : w("", !0)
          ], 64)) : w("", !0),
          k(ue, {
            "model-value": !!b.value.required,
            label: "Required",
            "onUpdate:modelValue": a[15] || (a[15] = (c) => b.value.required = c)
          }, null, 8, ["model-value"]),
          k(ue, {
            "model-value": !!b.value.wide,
            label: "Full width",
            "onUpdate:modelValue": a[16] || (a[16] = (c) => b.value.wide = c)
          }, null, 8, ["model-value"]),
          k(Oe, {
            label: "Show when",
            subject: b.value,
            sources: f.value
          }, null, 8, ["subject", "sources"]),
          ["text", "textarea", "email"].includes(b.value.type) ? (i(), L(B, {
            key: 4,
            label: "Maximum length",
            help: "Characters. Leave empty for any length."
          }, {
            default: E(() => [
              t("input", {
                class: "kx-textinput",
                type: "number",
                min: "1",
                value: b.value.max,
                onChange: a[17] || (a[17] = (c) => ce(b.value, c))
              }, null, 40, Zt)
            ]),
            _: 1
          })) : w("", !0),
          t("div", en, [
            t("button", {
              class: "kx-iconbtn lg",
              "aria-label": "Duplicate field",
              title: "Duplicate",
              onClick: oe
            }, [
              k(v(q), {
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
              k(v(q), {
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
              k(v(q), {
                icon: "tabler:chevron-down",
                "aria-hidden": "true"
              })
            ], 8, nn),
            t("button", {
              class: "kx-btn kx-btn-quiet",
              disabled: p.value.fields.length === 1,
              onClick: C
            }, [
              k(v(q), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              a[32] || (a[32] = K("Remove ", -1))
            ], 8, ln)
          ])
        ], 64)) : (i(), u(P, { key: 1 }, [
          t("h2", null, "Section " + x(r.value + 1), 1),
          k(B, { label: "Title" }, {
            default: E(() => [
              I(t("input", {
                "onUpdate:modelValue": a[20] || (a[20] = (c) => p.value.title = c),
                class: "kx-textinput"
              }, null, 512), [
                [Y, p.value.title]
              ])
            ]),
            _: 1
          }),
          k(Oe, {
            label: "Show step when",
            subject: p.value,
            sources: _.value
          }, null, 8, ["subject", "sources"]),
          k(ue, {
            "model-value": !!p.value.repeated,
            label: "Allow repeated rows",
            disabled: p.value.fields.some((c) => o.value.sections.some((A) => A.when?.field === c.id)),
            "onUpdate:modelValue": a[21] || (a[21] = (c) => W(p.value, c))
          }, null, 8, ["model-value", "disabled"]),
          t("div", sn, [
            t("button", {
              class: "kx-iconbtn lg",
              "aria-label": "Move section up",
              title: "Move up",
              disabled: r.value === 0,
              onClick: a[22] || (a[22] = (c) => ie(r.value - 1))
            }, [
              k(v(q), {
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
              k(v(q), {
                icon: "tabler:chevron-down",
                "aria-hidden": "true"
              })
            ], 8, an),
            t("button", {
              class: "kx-btn kx-btn-quiet",
              disabled: o.value.sections.length === 1,
              onClick: z
            }, [
              k(v(q), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              a[33] || (a[33] = K("Remove ", -1))
            ], 8, rn)
          ]),
          a[37] || (a[37] = t("h2", null, "Form", -1)),
          k(B, { label: "Layout" }, {
            default: E(() => [
              I(t("select", {
                "onUpdate:modelValue": a[24] || (a[24] = (c) => o.value.layout = c),
                class: "kx-nativeselect"
              }, [
                t("option", {
                  disabled: H.value,
                  value: "grid"
                }, "Two columns", 8, un),
                t("option", {
                  disabled: H.value,
                  value: "stack"
                }, "Stacked", 8, dn),
                a[34] || (a[34] = t("option", { value: "steps" }, "Guided steps", -1))
              ], 512), [
                [je, o.value.layout]
              ])
            ]),
            _: 1
          }),
          k(B, { label: "Public page theme" }, {
            default: E(() => [
              I(t("select", {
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
          k(B, { label: "Submit button" }, {
            default: E(() => [
              I(t("input", {
                "onUpdate:modelValue": a[26] || (a[26] = (c) => o.value.submit = c),
                class: "kx-textinput",
                placeholder: "Submit"
              }, null, 512), [
                [Y, o.value.submit]
              ])
            ]),
            _: 1
          }),
          k(B, { label: "Confirmation" }, {
            default: E(() => [
              I(t("textarea", {
                "onUpdate:modelValue": a[27] || (a[27] = (c) => o.value.thanks = c),
                class: "kx-textinput",
                rows: "2",
                placeholder: "Thank you…"
              }, null, 512), [
                [Y, o.value.thanks]
              ])
            ]),
            _: 1
          }),
          t("details", null, [
            t("summary", null, "Score endings (" + x(o.value.outcomes?.length ?? 0) + ")", 1),
            a[36] || (a[36] = t("small", null, "Assign points to choices or ratings. The highest score reached sets the confirmation.", -1)),
            (i(!0), u(P, null, T(o.value.outcomes, (c, A) => (i(), u("div", {
              key: A,
              class: "ending"
            }, [
              k(B, { label: "From score" }, {
                default: E(() => [
                  I(t("input", {
                    "onUpdate:modelValue": (N) => c.minimum = N,
                    class: "kx-textinput",
                    type: "number"
                  }, null, 8, cn), [
                    [
                      Y,
                      c.minimum,
                      void 0,
                      { number: !0 }
                    ]
                  ])
                ]),
                _: 2
              }, 1024),
              k(B, { label: "Confirmation" }, {
                default: E(() => [
                  I(t("textarea", {
                    "onUpdate:modelValue": (N) => c.message = N,
                    class: "kx-textinput",
                    rows: "2"
                  }, null, 8, vn), [
                    [Y, c.message]
                  ])
                ]),
                _: 2
              }, 1024),
              t("button", {
                class: "kx-btn kx-btn-quiet",
                onClick: (N) => me(A)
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
    const l = e, o = n, r = R("desktop"), s = R();
    function d(p, b) {
      let g = 0;
      for (const y of p.sections)
        for (const D of b[y.id] ?? [])
          for (const U of y.fields) g += U.points?.[U.options?.indexOf(String(D.values[U.id])) ?? -1] ?? 0;
      const V = p.outcomes?.filter((y) => g >= y.minimum).at(-1);
      return { score: g, ending: V?.message, receipt: "preview" };
    }
    function m() {
      const p = he(l.definition), b = document.createElement("kickside-form");
      b.toggleAttribute("branded", (p.audience ?? "internal") !== "internal"), s.value?.replaceChildren(b), b.mount(p, {
        send: async (g) => g.action === "submit" ? d(p, g.answers ?? {}) : { file: crypto.randomUUID() }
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
        k(Ke, {
          modelValue: r.value,
          "onUpdate:modelValue": b[0] || (b[0] = (g) => r.value = g),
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
        class: G({ compact: r.value === "phone" })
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
          }, x(e.title), 9, xn),
          e.hint ? (i(), u("p", {
            key: 0,
            class: "kx-panel-hint",
            title: e.hint
          }, x(e.hint), 9, wn)) : w("", !0)
        ]),
        n.$slots.actions ? (i(), u("div", $n, [
          ae(n.$slots, "actions")
        ])) : w("", !0)
      ]),
      t("div", _n, [
        ae(n.$slots, "default")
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
    const n = e, l = R(!1);
    se(
      () => n.value,
      () => l.value = !1
    );
    async function o() {
      await navigator.clipboard.writeText(n.value), l.value = !0;
    }
    return (r, s) => (i(), u("div", Cn, [
      k(B, { label: e.label }, {
        default: E(() => [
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
        k(v(q), {
          icon: l.value ? "tabler:check" : "tabler:copy",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        K(x(l.value ? "Copied" : "Copy"), 1)
      ]),
      ae(r.$slots, "default")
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
    const n = e, l = R(), o = R(!1), r = R(!1), s = R(""), d = R(!1), { busy: m, error: p, run: b } = Se();
    let g;
    const V = () => b(async () => {
      try {
        await Ne("kickside-sync-create", { timeoutMs: 8e3 });
      } catch {
        throw Error("Install Data Sync to send responses on.");
      }
      o.value = !0, await Ge(), g = document.createElement("kickside-sync-create"), g.setAttribute(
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
      ), g.addEventListener("submit-state", ($) => r.value = $.detail.saving), g.addEventListener("created", () => {
        o.value = !1, s.value = "Connected. Manage it in Automations.";
      }), l.value?.replaceChildren(g);
    });
    let y = 0;
    const D = () => g?.setAttribute("submit-nonce", String(++y)), U = () => b(async () => {
      await Ee.post("/api/v1/inbox", {
        item_type: "form_request",
        title: n.title,
        metadata: { form_id: n.record.id, revision: n.record.live, request_id: crypto.randomUUID() }
      }), d.value = !0, s.value = "Request added to your Inbox.";
    });
    return ($, f) => (i(), L(ge, { title: "After submission" }, {
      default: E(() => [
        f[1] || (f[1] = t("p", null, "Start a workflow for each new response, or send it to another destination.", -1)),
        o.value ? (i(), u(P, { key: 0 }, [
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
              onClick: f[0] || (f[0] = (_) => o.value = !1)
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
            onClick: U
          }, " Add to my Inbox ", 8, Rn)) : w("", !0)
        ])),
        s.value ? (i(), u("p", Pn, x(s.value), 1)) : w("", !0),
        v(p) ? (i(), u("p", En, x(v(p)), 1)) : w("", !0)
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
      t("small", null, "Page " + x(e.page + 1), 1),
      t("button", {
        class: "kx-btn kx-btn-ghost sm",
        disabled: e.busy || !e.more,
        onClick: l[1] || (l[1] = (o) => n.$emit("change", e.page + 1))
      }, " Next ", 8, On)
    ], 8, qn)) : w("", !0);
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
    ], d = J(() => r.value.audience ?? "internal"), m = J(() => l.origin !== "disabled"), p = J(() => l.origin + "/f/" + l.record?.id), b = J(
      () => `<script defer src="${l.origin}/assets/embed.js"><\/script>
<kickside-public-form form-id="${l.record?.id}"></kickside-public-form>`
    ), g = J(() => `<iframe src="${p.value}" title="Form" width="100%" height="720"></iframe>`), V = R("");
    se(
      () => l.record?.live,
      () => V.value = ""
    );
    const y = () => o("page", { ...l.pages, invitations: 0 });
    async function D() {
      await l.run(async () => {
        V.value = (await X("invite", { id: l.record?.id })).url;
      }), V.value && y();
    }
    async function U($) {
      await l.run(async () => {
        await X("revoke", { id: l.record?.id, invitation: $ }), V.value.includes($) && (V.value = "");
      }), o("page", l.pages);
    }
    return ($, f) => (i(), u("main", Ln, [
      k(ge, { title: "Who can respond?" }, {
        default: E(() => [
          m.value ? w("", !0) : (i(), u("p", Tn, "Install and configure Forms Public to accept external responses.")),
          t("div", Fn, [
            (i(), u(P, null, T(s, (_) => t("button", {
              key: _.key,
              class: G(["access", { chosen: d.value === _.key }]),
              role: "radio",
              "aria-checked": d.value === _.key,
              disabled: _.key !== "internal" && !m.value,
              onClick: (H) => r.value.audience = _.key
            }, [
              k(v(q), {
                icon: _.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              t("span", null, x(_.label), 1),
              d.value === _.key ? (i(), L(v(q), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })) : w("", !0)
            ], 10, Bn)), 64))
          ]),
          d.value === "open" ? (i(), u(P, { key: 1 }, [
            k(B, { label: "Public page" }, {
              default: E(() => [
                t("select", {
                  class: "kx-nativeselect",
                  value: r.value.template ?? "shell",
                  onChange: f[0] || (f[0] = (_) => r.value.template = _.target.value)
                }, [...f[9] || (f[9] = [
                  t("option", { value: "shell" }, "Centered", -1),
                  t("option", { value: "split" }, "Split cover", -1)
                ])], 40, Kn)
              ]),
              _: 1
            }),
            k(B, { label: "Website that may embed this form" }, {
              default: E(() => [
                I(t("input", {
                  "onUpdate:modelValue": f[1] || (f[1] = (_) => r.value.frame = _),
                  class: "kx-textinput",
                  placeholder: "https://pages.example.com"
                }, null, 512), [
                  [
                    Y,
                    r.value.frame,
                    void 0,
                    { trim: !0 }
                  ]
                ])
              ]),
              _: 1
            }),
            k(ue, {
              "model-value": !!r.value.resume,
              label: "Let people keep unfinished answers on their device",
              "onUpdate:modelValue": f[2] || (f[2] = (_) => r.value.resume = _)
            }, null, 8, ["model-value"]),
            k(ue, {
              "model-value": !!r.value.insights,
              label: "Count anonymous starts and step visits",
              "onUpdate:modelValue": f[3] || (f[3] = (_) => r.value.insights = _)
            }, null, 8, ["model-value"])
          ], 64)) : w("", !0),
          k(B, {
            label: "Placement",
            help: "Optional. Each response carries it, so one workflow can tell places apart."
          }, {
            default: E(() => [
              I(t("input", {
                "onUpdate:modelValue": f[4] || (f[4] = (_) => r.value.placement = _),
                class: "kx-textinput",
                placeholder: "contact-page"
              }, null, 512), [
                [
                  Y,
                  r.value.placement,
                  void 0,
                  { trim: !0 }
                ]
              ])
            ]),
            _: 1
          }),
          e.record?.live ? (i(), u("p", In, "Publishing replaces the live revision.")) : w("", !0),
          t("button", {
            class: "kx-btn kx-btn-primary",
            disabled: e.busy,
            onClick: f[5] || (f[5] = (_) => $.$emit("publish"))
          }, "Publish revision", 8, Wn)
        ]),
        _: 1
      }),
      e.record?.live ? (i(), L(ge, {
        key: 0,
        title: "Live · revision " + e.record.live
      }, {
        actions: E(() => [
          t("button", {
            class: "kx-btn kx-btn-ghost sm",
            disabled: e.busy || e.dirty,
            onClick: f[6] || (f[6] = (_) => $.$emit("withdraw"))
          }, " Withdraw publication ", 8, Jn)
        ]),
        default: E(() => [
          e.dirty || e.record.live !== e.record.version ? (i(), u("p", Hn, "Your draft differs from the published revision.")) : w("", !0),
          e.record.audience === "internal" ? (i(), u("p", Yn, "Workspace members answer this form from a request in their Inbox.")) : w("", !0),
          e.record.audience === "open" ? (i(), u(P, { key: 2 }, [
            k(we, {
              label: "Public link",
              value: p.value
            }, {
              default: E(() => [
                t("a", {
                  class: "kx-btn kx-btn-ghost",
                  href: p.value,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, [
                  k(v(q), {
                    icon: "tabler:external-link",
                    "aria-hidden": "true"
                  }),
                  f[10] || (f[10] = K("Open ", -1))
                ], 8, zn)
              ]),
              _: 1
            }, 8, ["value"]),
            r.value.frame ? (i(), u("details", Gn, [
              f[11] || (f[11] = t("summary", null, "Embed on a website", -1)),
              k(we, {
                label: "As a page element",
                value: b.value
              }, null, 8, ["value"]),
              k(we, {
                label: "As a frame",
                value: g.value
              }, null, 8, ["value"])
            ])) : w("", !0)
          ], 64)) : w("", !0),
          e.record.audience === "invite" ? (i(), u(P, { key: 3 }, [
            f[12] || (f[12] = t("p", null, "Each invitation allows one response. It works until it is used or revoked, or until you withdraw the form.", -1)),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              disabled: e.busy,
              onClick: D
            }, "Create invitation", 8, Qn),
            V.value ? (i(), L(we, {
              key: 0,
              label: "Private link",
              value: V.value
            }, null, 8, ["value"])) : w("", !0)
          ], 64)) : w("", !0),
          (i(!0), u(P, null, T(e.record.invitations, (_) => (i(), u("div", {
            key: _.id,
            class: "line spread entry"
          }, [
            t("span", null, "Invitation from " + x(v(Je)(_.created * 1e3)), 1),
            t("button", {
              class: "kx-btn kx-btn-ghost sm",
              disabled: e.busy,
              onClick: (H) => U(_.id)
            }, "Revoke", 8, Xn)
          ]))), 128)),
          k(_e, {
            label: "Invitations",
            page: e.pages.invitations,
            busy: e.busy,
            more: e.record.more,
            onChange: f[7] || (f[7] = (_) => $.$emit("page", { ...e.pages, invitations: _ }))
          }, null, 8, ["page", "busy", "more"])
        ]),
        _: 1
      }, 8, ["title"])) : w("", !0),
      e.record?.live ? (i(), L(Nn, {
        key: e.record.id + e.record.live,
        record: e.record,
        title: r.value.title
      }, null, 8, ["record", "title"])) : w("", !0),
      e.record?.revisions.length ? (i(), L(ge, {
        key: 2,
        title: "Version history"
      }, {
        default: E(() => [
          (i(!0), u(P, null, T(e.record.revisions, (_) => (i(), u("div", {
            key: _.revision,
            class: "line spread entry"
          }, [
            t("span", null, "Revision " + x(_.revision) + " · " + x(v(We)(_.created * 1e3)), 1),
            t("button", {
              class: "kx-btn kx-btn-ghost sm",
              disabled: e.busy,
              onClick: (H) => $.$emit("reuse", _.revision)
            }, "Use as draft", 8, Zn)
          ]))), 128)),
          k(_e, {
            label: "Version history",
            page: e.pages.revisions,
            busy: e.busy,
            more: e.record.older,
            onChange: f[8] || (f[8] = (_) => $.$emit("page", { ...e.pages, revisions: _ }))
          }, null, 8, ["page", "busy", "more"])
        ]),
        _: 1
      })) : w("", !0)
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
    ], o = J(
      () => n.sections.map((r) => ({ id: r.id, title: r.title, count: n.counts["step." + r.id] ?? 0 })).filter((r) => r.count)
    );
    return (r, s) => e.counts.view ? (i(), L(ge, {
      key: 0,
      title: "Public page · revision " + e.revision
    }, {
      default: E(() => [
        t("dl", ti, [
          (i(), u(P, null, T(l, ([d, m]) => t("div", { key: d }, [
            t("dt", null, x(m), 1),
            t("dd", null, x(e.counts[d] ?? 0), 1)
          ])), 64))
        ]),
        o.value.length ? (i(), u("details", ni, [
          s[0] || (s[0] = t("summary", null, "Step visits", -1)),
          (i(!0), u(P, null, T(o.value, (d) => (i(), u("label", {
            key: d.id
          }, [
            K(x(d.title) + " · " + x(d.count) + " ", 1),
            t("progress", {
              max: Math.max(e.counts.view, d.count),
              value: d.count
            }, null, 8, ii)
          ]))), 128))
        ])) : w("", !0),
        s[1] || (s[1] = t("small", null, "Views and first edits count once per page load. A branch can skip a step.", -1))
      ]),
      _: 1
    }, 8, ["title"])) : w("", !0);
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
    const n = e, l = R(), o = R(0), r = [0], { busy: s, error: d, run: m } = Se();
    async function p(U = o.value) {
      if (!n.saved) return;
      const $ = await X("responses", { id: n.id, after: r[U] });
      r[U + 1] = $.responses.at(-1)?.seq ?? r[U], o.value = U, l.value = $;
    }
    const b = () => m(() => p());
    Ce(b);
    let g = n.received;
    se([() => n.received, s], ([U, $]) => {
      !$ && !d.value && l.value && U !== g && (g = U, b());
    });
    function V(U, $) {
      return Array.isArray($) ? $.join(", ") : typeof $ == "boolean" ? $ ? "Yes" : "No" : U.files.find((f) => f.id === $)?.label ?? $;
    }
    const y = (U) => m(async () => {
      const { data: $ } = await Ee.get(`/api/v1/uploads/${U.id}/raw`, { responseType: "blob" }), f = document.createElement("a");
      f.href = URL.createObjectURL($), f.download = U.label, f.click(), setTimeout(() => URL.revokeObjectURL(f.href), 1e4);
    });
    async function D(U) {
      await $e(
        `Erase response #${U.seq}?`,
        "This permanently deletes the answers and attached files. Copies in workflows stay.",
        "Erase response"
      ) && await m(async () => {
        await X("erase", { id: n.id, receipt: U.id }), await p();
      });
    }
    return (U, $) => (i(), u("main", si, [
      t("div", oi, [
        t("h2", ai, "Responses · " + x(l.value?.count ?? 0), 1),
        t("button", {
          class: "kx-btn kx-btn-ghost",
          disabled: v(s),
          onClick: b
        }, "Refresh", 8, ri)
      ]),
      v(d) ? (i(), L(qe, {
        key: 0,
        severity: "danger",
        onDismiss: $[0] || ($[0] = (f) => d.value = "")
      }, {
        default: E(() => [
          K(x(v(d)), 1)
        ]),
        _: 1
      })) : w("", !0),
      l.value ? (i(), L(li, {
        key: 1,
        counts: l.value.counts,
        revision: l.value.live,
        sections: e.sections
      }, null, 8, ["counts", "revision", "sections"])) : w("", !0),
      l.value?.responses.length ? w("", !0) : (i(), u("p", ui, x(v(s) ? "Loading responses…" : "Responses appear here after the first submission."), 1)),
      (i(!0), u(P, null, T(l.value?.responses, (f) => (i(), u("details", {
        key: f.id,
        class: "kx-panel response"
      }, [
        t("summary", null, [
          K(" #" + x(f.seq) + " · " + x(v(Je)(f.created)) + " · revision " + x(f.revision), 1),
          f.score != null ? (i(), u(P, { key: 0 }, [
            K(" · Score " + x(f.score), 1)
          ], 64)) : w("", !0)
        ]),
        (i(!0), u(P, null, T(f.answers, (_, H) => (i(), u("section", { key: H }, [
          t("h3", null, x(l.value?.labels[f.revision]?.[H] ?? H), 1),
          (i(!0), u(P, null, T(_, (le) => (i(), u("dl", {
            key: le.id
          }, [
            (i(!0), u(P, null, T(le.values, (Q, Z) => (i(), u(P, { key: Z }, [
              t("dt", null, x(l.value?.labels[f.revision]?.[Z] ?? Z), 1),
              t("dd", null, x(V(f, Q)), 1)
            ], 64))), 128))
          ]))), 128))
        ]))), 128)),
        f.files.length ? (i(), u("p", di, "Attachments come from the respondent. Scan them before you open them.")) : w("", !0),
        t("div", ci, [
          (i(!0), u(P, null, T(f.files, (_) => (i(), u("button", {
            key: _.id,
            class: "kx-btn kx-btn-ghost file",
            disabled: v(s),
            onClick: (H) => y(_)
          }, [
            k(v(q), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            t("span", null, x(_.label), 1)
          ], 8, vi))), 128)),
          e.editable ? (i(), u("button", {
            key: 0,
            class: "kx-btn kx-btn-quiet",
            disabled: v(s),
            onClick: (_) => D(f)
          }, "Erase response", 8, bi)) : w("", !0)
        ])
      ]))), 128)),
      k(_e, {
        label: "Responses",
        page: o.value,
        busy: v(s),
        more: l.value?.more,
        onChange: $[1] || ($[1] = (f) => v(m)(() => p(f)))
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
    const l = e, o = n, r = l.opened.record?.id ?? crypto.randomUUID(), s = R(he(l.opened.definition)), d = R(l.opened.record), m = R(JSON.stringify(s.value)), p = R(""), b = R({ version: d.value?.version ?? 0, responses: 0 }), { busy: g, error: V, run: y } = Se(), D = !d.value || (d.value.access & _t) !== 0, U = ["Design", "Preview", "Publish", "Responses"].filter((j) => D || j === "Preview" || j === "Responses").map((j) => ({ id: j, label: j })), $ = R(U[0].id), f = J(() => m.value !== JSON.stringify(s.value));
    se(f, (j) => o("dirty", j), { flush: "sync" }), se(f, (j) => j && (p.value = ""));
    const _ = J(() => {
      if (!d.value) return f.value ? "Not saved yet" : "New form";
      if (f.value) return "Unsaved changes";
      if (p.value) return p.value;
      const { live: j, version: O } = d.value;
      return j === O ? "Published" : j ? `Draft, revision ${j} is live` : "Draft";
    }), H = J(() => !g.value && b.value.version > (d.value?.version ?? 0)), le = ct(
      r,
      ({ meta: j }) => b.value = { version: Number(j.version), responses: Number(j.response_count) },
      Ie
    ), Q = R({ revisions: 0, invitations: 0 }), Z = (j = Q.value) => X("get", { id: r, revisionsOffset: j.revisions * 50, invitesOffset: j.invitations * 50 });
    async function te(j = Q.value) {
      const O = await Z(j);
      b.value.version = O.version, O.version === d.value?.version && (Q.value = j, d.value = O);
    }
    let ne = !1;
    Le(async () => {
      ne && d.value && await y(te), ne = !0;
    });
    async function ie(j, O) {
      const W = he(s.value), pe = d.value, { version: me } = await X(j, { id: r, version: pe?.version ?? 0, definition: W });
      m.value = JSON.stringify(W), d.value = {
        ...pe ?? { id: r, access: 15, audience: "internal", revisions: [], invitations: [] },
        definition: W,
        version: me,
        live: j === "publish" ? me : j === "withdraw" ? 0 : pe?.live ?? 0
      }, p.value = O(me), await te({ revisions: 0, invitations: 0 });
    }
    const M = () => y(() => ie("save", () => "Draft saved")), S = () => y(() => ie("publish", (j) => "Published revision " + j)), C = () => y(() => ie("withdraw", () => "Publication withdrawn")), z = () => $e("Discard unsaved changes?", "Your edits will be lost.", "Discard", "Keep editing");
    async function oe() {
      f.value && !await z() || (o("dirty", !1), o("close"));
    }
    const ce = () => y(async () => {
      if (f.value && !await z()) return;
      const j = await Z();
      d.value = j, s.value = he(j.definition), m.value = JSON.stringify(s.value);
    }), ve = (j) => y(async () => {
      if (f.value && !await $e("Replace your draft?", `Revision ${j} replaces your unsaved edits.`, "Use revision", "Keep editing"))
        return;
      const { definition: O } = await X("resolve", {
        ref: { provider: "kickside.forms:database_provider", id: r, revision: String(j) }
      });
      s.value = O, $.value = "Design";
    });
    function be(j) {
      !(j.ctrlKey || j.metaKey) || j.key.toLowerCase() !== "s" || !D || (j.preventDefault(), (f.value || !d.value) && M());
    }
    return Ve(() => le?.()), (j, O) => (i(), u("div", {
      class: "workspace",
      "data-form-id": v(r),
      "aria-busy": v(g),
      onKeydown: be
    }, [
      t("header", fi, [
        t("button", {
          class: "kx-iconbtn lg",
          "aria-label": "Back to forms",
          disabled: v(g),
          onClick: oe
        }, [
          k(v(q), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ], 8, ki),
        t("div", yi, [
          t("h1", {
            title: s.value.title
          }, x(s.value.title || "Untitled form"), 9, hi),
          t("small", gi, x(_.value), 1)
        ]),
        v(D) ? (i(), u("button", {
          key: 0,
          class: "kx-btn kx-btn-ghost",
          "aria-keyshortcuts": "Control+S Meta+S",
          disabled: v(g) || !f.value && !!d.value,
          onClick: M
        }, " Save draft ", 8, xi)) : w("", !0)
      ]),
      t("nav", wi, [
        k(at, {
          tabs: v(U),
          active: $.value,
          onSelect: O[0] || (O[0] = (W) => $.value = W)
        }, null, 8, ["tabs", "active"])
      ]),
      v(V) ? (i(), L(qe, {
        key: 0,
        severity: "danger",
        onDismiss: O[1] || (O[1] = (W) => V.value = "")
      }, {
        default: E(() => [
          K(x(v(V)), 1)
        ]),
        _: 1
      })) : w("", !0),
      H.value ? (i(), u("p", $i, [
        O[7] || (O[7] = t("span", { class: "kx-notice-text" }, "Another editor changed this form. Your draft is unchanged.", -1)),
        t("button", {
          class: "kx-btn kx-btn-ghost sm",
          onClick: ce
        }, "Reopen")
      ])) : w("", !0),
      v(D) ? I((i(), L(pn, {
        key: 2,
        modelValue: s.value,
        "onUpdate:modelValue": O[2] || (O[2] = (W) => s.value = W),
        onRefused: O[3] || (O[3] = (W) => V.value = W)
      }, null, 8, ["modelValue"])), [
        [Qe, $.value === "Design"]
      ]) : w("", !0),
      $.value === "Preview" ? (i(), L(kn, {
        key: 3,
        definition: s.value,
        onFailed: O[4] || (O[4] = (W) => V.value = W)
      }, null, 8, ["definition"])) : $.value === "Publish" ? (i(), L(ei, {
        key: 4,
        modelValue: s.value,
        "onUpdate:modelValue": O[5] || (O[5] = (W) => s.value = W),
        record: d.value,
        origin: e.origin,
        dirty: f.value,
        busy: v(g),
        pages: Q.value,
        run: v(y),
        onPublish: S,
        onWithdraw: C,
        onReuse: ve,
        onPage: O[6] || (O[6] = (W) => v(y)(() => te(W)))
      }, null, 8, ["modelValue", "record", "origin", "dirty", "busy", "pages", "run"])) : $.value === "Responses" ? (i(), L(pi, {
        key: 5,
        id: v(r),
        saved: !!d.value,
        editable: v(D),
        sections: s.value.sections,
        received: b.value.responses
      }, null, 8, ["id", "saved", "editable", "sections", "received"])) : w("", !0)
    ], 40, mi));
  }
}), Ci = { key: 0 }, Vi = /* @__PURE__ */ F({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const n = e, l = J(() => n.state.deletion_job === null || ["dead", "cancelled"].includes(n.state.deletion_job?.status || ""));
    return (o, r) => e.state.deleting_at ? (i(), u("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: r[1] || (r[1] = de(() => {
      }, ["stop"])),
      onKeydown: r[2] || (r[2] = de(() => {
      }, ["stop"]))
    }, [
      l.value ? (i(), u(P, { key: 0 }, [
        t("span", null, [
          r[3] || (r[3] = K("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (i(), u("span", Ci, ": " + x(e.state.deletion_job.last_error), 1)) : w("", !0)
        ]),
        k(v(et), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: r[0] || (r[0] = de((s) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (i(), u(P, { key: 1 }, [
        k(v(tt), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        r[4] || (r[4] = t("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : w("", !0);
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
    return (n, l) => I((i(), L(v(nt), {
      severity: e.severity || void 0,
      class: "kx-pill kx-tag-sm kx-cut"
    }, {
      default: E(() => [
        e.dot ? (i(), u("span", ji)) : e.icon ? (i(), L(v(q), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : w("", !0),
        ae(n.$slots, "default")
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
      k(v(q), {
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
        k(v(q), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : w("", !0)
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
        t("h1", null, x(e.title), 1),
        t("p", null, x(e.description), 1)
      ]),
      n.$slots.actions ? (i(), u("div", qi, [
        ae(n.$slots, "actions")
      ])) : w("", !0)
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
  function d(b, g) {
    const V = e.value.find((_) => n(_) === b), y = s.get(b), D = g?.job_id || y?.state.deletion_job_id || V?.deletion_job_id, U = y ? y.state.deletion_job_id : V?.deleting_at ? V.deletion_job_id : void 0;
    if ((y || V?.deleting_at) && D === U || D && y?.superseded.has(D)) return;
    const $ = {
      deleting_at: y?.state.deleting_at || V?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: D
    }, f = new Set(y?.superseded);
    for (const _ of [y?.state.deletion_job_id, V?.deletion_job_id])
      _ && _ !== D && f.add(_);
    s.set(b, { state: $, superseded: f }), V && (Object.assign(V, $), V.deletion_job = void 0);
  }
  const m = se(() => e.value, (b, g = []) => {
    const V = b.filter((y) => !r.has(n(y)));
    for (const y of g)
      r.has(n(y)) || V.some((D) => n(D) === n(y)) || y.deleting_at && o?.(n(y));
    if (V.length !== b.length) {
      e.value = V;
      return;
    }
    for (const y of b) {
      y.deleting_at && y.deletion_job === void 0 && !g.includes(y) && (y.deletion_job = null);
      const D = s.get(n(y));
      if (D) {
        const $ = y.deletion_job_id;
        y.deleting_at && $ && $ !== D.state.deletion_job_id && !D.superseded.has($) && (D.state.deletion_job_id && D.superseded.add(D.state.deletion_job_id), D.state.deletion_job_id = $), $ !== D.state.deletion_job_id && (y.deletion_job = void 0), Object.assign(y, D.state);
      }
      const U = g.find(($) => n($) === n(y));
      y.deletion_job === void 0 && U?.deletion_job_id === y.deletion_job_id && (y.deletion_job = U?.deletion_job);
    }
  }, { immediate: !0 }), p = Pe("@message", (b) => {
    const g = dt(b);
    if (!g) return;
    const V = e.value.find((y) => n(y) === g.component_id);
    g.event === "component.deleted" ? (V && !r.has(g.component_id) && o?.(g.component_id), r.add(g.component_id), s.delete(g.component_id), e.value = e.value.filter((y) => n(y) !== g.component_id)) : V && d(g.component_id, { job_id: g.deletion_job_id });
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
    const l = e, o = n, r = R();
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
    ], r = { provider: "kickside.forms:registry_provider", id: "kickside.forms:contact", revision: "1" }, s = R([]), d = R(!1), m = R(""), p = R(0), b = R(!1), g = R(), V = R(!1), y = R({ ...r }), { busy: D, error: U, run: $ } = Se(), f = Oi();
    async function _(M = p.value) {
      const S = f(), C = await X("list", {
        offset: M * el,
        search: m.value
      });
      S() && (p.value = M, b.value = C.more, s.value = C.forms, d.value = !0, l("origin", C.origin));
    }
    const H = () => $(() => _());
    Le(H), se(m, (M, S, C) => {
      const z = window.setTimeout(() => void _(0).catch((oe) => U.value = oe.message), 250);
      C(() => window.clearTimeout(z));
    });
    const { acceptDeletion: le } = Li(s, (M) => M.id, void 0, H), Q = Pe("@message", (M) => {
      const S = Be(M, void 0, Ie);
      if (!S) return;
      const C = s.value.find((be) => be.id === S.component_id);
      if (!C) return void ("live_revision" in S.meta && !p.value && !m.value && H());
      const { title: z, version: oe, live_revision: ce, response_count: ve } = S.meta;
      Object.assign(C, { title: z, version: oe, live: ce, responses: ve });
    });
    Ve(() => Q());
    const Z = (M) => $(async () => {
      const S = await X("get", { id: M });
      l("open", { definition: S.definition, record: S });
    }), te = (M) => $(async () => {
      const { definition: S } = await X("resolve", { ref: M });
      l("open", { definition: { ...S, audience: "internal" } });
    }), ne = (M) => M === "contact" ? te(r) : l("open", { definition: St(M) });
    async function ie(M) {
      await $e("Delete form", `Delete “${M.title}” with all its responses and files? This can't be undone.`, "Delete") && await $(async () => le(M.id, await X("delete", { id: M.id })));
    }
    return (M, S) => (i(), u("main", {
      class: "workspace library",
      "aria-busy": v(D)
    }, [
      k(Mi, {
        title: "Forms",
        description: "Build a form, publish it and review the responses."
      }, {
        actions: E(() => [
          t("button", {
            class: "kx-btn kx-btn-ghost",
            "aria-expanded": V.value,
            onClick: S[0] || (S[0] = (C) => V.value = !V.value)
          }, [
            k(v(q), {
              icon: "tabler:stack-2",
              "aria-hidden": "true"
            }),
            S[11] || (S[11] = K("From provider ", -1))
          ], 8, Bi),
          t("button", {
            class: "kx-btn kx-btn-primary",
            disabled: v(D),
            onClick: S[1] || (S[1] = (C) => ne("blank"))
          }, [
            k(v(q), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            S[12] || (S[12] = K("New form ", -1))
          ], 8, Ki)
        ]),
        _: 1
      }),
      v(U) ? (i(), L(qe, {
        key: 0,
        severity: "danger",
        onDismiss: S[2] || (S[2] = (C) => U.value = "")
      }, {
        default: E(() => [
          K(x(v(U)), 1)
        ]),
        _: 1
      })) : w("", !0),
      V.value ? (i(), u("form", {
        key: 1,
        class: "import",
        onSubmit: S[6] || (S[6] = de((C) => te(y.value), ["prevent"]))
      }, [
        k(B, { label: "Provider binding" }, {
          default: E(() => [
            I(t("input", {
              "onUpdate:modelValue": S[3] || (S[3] = (C) => y.value.provider = C),
              class: "kx-textinput",
              required: ""
            }, null, 512), [
              [
                Y,
                y.value.provider,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          _: 1
        }),
        k(B, { label: "Definition ID" }, {
          default: E(() => [
            I(t("input", {
              "onUpdate:modelValue": S[4] || (S[4] = (C) => y.value.id = C),
              class: "kx-textinput",
              required: ""
            }, null, 512), [
              [
                Y,
                y.value.id,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          _: 1
        }),
        k(B, { label: "Revision" }, {
          default: E(() => [
            I(t("input", {
              "onUpdate:modelValue": S[5] || (S[5] = (C) => y.value.revision = C),
              class: "kx-textinput",
              required: ""
            }, null, 512), [
              [
                Y,
                y.value.revision,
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
      ], 32)) : w("", !0),
      S[14] || (S[14] = t("h2", null, "Start with a template", -1)),
      t("div", Wi, [
        (i(), u(P, null, T(o, (C) => t("button", {
          key: C.key,
          class: "tile",
          disabled: v(D),
          onClick: (z) => ne(C.key)
        }, [
          k(v(q), {
            icon: C.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          t("strong", null, x(C.name), 1)
        ], 8, Ji)), 64))
      ]),
      t("div", Hi, [
        S[13] || (S[13] = t("h2", null, "Your forms", -1)),
        k(Pi, {
          modelValue: m.value,
          "onUpdate:modelValue": S[7] || (S[7] = (C) => m.value = C),
          class: "kx-search-bar",
          placeholder: "Search forms"
        }, null, 8, ["modelValue"])
      ]),
      t("div", Yi, [
        (i(!0), u(P, null, T(s.value, (C) => (i(), u("div", {
          key: C.id,
          class: "row"
        }, [
          t("button", {
            class: "name",
            disabled: v(D) || !!C.deleting_at,
            onClick: (z) => Z(C.id)
          }, [
            t("strong", null, x(C.title), 1),
            t("span", Gi, [
              k(Ui, {
                severity: C.live ? "success" : "secondary"
              }, {
                default: E(() => [
                  K(x(C.live ? "Live · v" + C.live : "Draft"), 1)
                ]),
                _: 2
              }, 1032, ["severity"]),
              t("span", null, x(C.responses) + " " + x(C.responses === 1 ? "response" : "responses"), 1),
              t("span", null, "Changed " + x(v(We)(C.changed)), 1)
            ])
          ], 8, zi),
          C.deleting_at ? (i(), L(Vi, {
            key: 0,
            state: C,
            onRetry: (z) => ie(C)
          }, null, 8, ["state", "onRetry"])) : (i(), u(P, { key: 1 }, [
            C.access & v(Vt) ? (i(), u("button", {
              key: 0,
              class: "kx-iconbtn lg",
              title: "Share",
              "aria-label": "Share " + C.title,
              onClick: (z) => g.value = C
            }, [
              k(v(q), {
                icon: "tabler:share",
                "aria-hidden": "true"
              })
            ], 8, Qi)) : w("", !0),
            C.access & v(Ct) ? (i(), u("button", {
              key: 1,
              class: "kx-iconbtn lg danger",
              title: "Delete",
              "aria-label": "Delete " + C.title,
              disabled: v(D),
              onClick: (z) => ie(C)
            }, [
              k(v(q), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              })
            ], 8, Xi)) : w("", !0)
          ], 64))
        ]))), 128)),
        s.value.length ? w("", !0) : (i(), u("p", Zi, x(d.value ? m.value ? "No matching forms." : "Forms you create or that are shared with you appear here." : "Loading forms…"), 1))
      ]),
      k(_e, {
        label: "Forms",
        page: p.value,
        busy: v(D),
        more: b.value,
        onChange: S[8] || (S[8] = (C) => v($)(() => _(C)))
      }, null, 8, ["page", "busy", "more"]),
      g.value ? (i(), L(Ti, {
        id: g.value.id,
        key: g.value.id,
        title: g.value.title,
        onClose: S[9] || (S[9] = (C) => g.value = void 0),
        onFailed: S[10] || (S[10] = (C) => {
          g.value = void 0, U.value = C;
        })
      }, null, 8, ["id", "title"])) : w("", !0)
    ], 8, Fi));
  }
}), nl = /* @__PURE__ */ F({
  __name: "App",
  setup(e) {
    const n = Xe(), l = R(""), o = R(!1), r = Ye();
    function s(m) {
      o.value = m, r("dirty-change", { dirty: m });
    }
    function d(m) {
      o.value && m.preventDefault();
    }
    return Ce(() => window.addEventListener("beforeunload", d)), Ve(() => window.removeEventListener("beforeunload", d)), (m, p) => n.value ? (i(), L(_i, {
      key: 0,
      opened: n.value,
      origin: l.value,
      onDirty: s,
      onClose: p[0] || (p[0] = (b) => n.value = void 0)
    }, null, 8, ["opened", "origin"])) : (i(), L(tl, {
      key: 1,
      onOpen: p[1] || (p[1] = (b) => n.value = b),
      onOrigin: p[2] || (p[2] = (b) => l.value = b)
    }));
  }
}), dl = { rootComponent: nl, plugins: [ze] };
export {
  dl as mountConfig
};
