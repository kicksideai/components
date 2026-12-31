import { u as Le, a as Ye, P as ze } from "./wc-runtime-KZy793Ly.js";
import { defineComponent as F, computed as H, openBlock as i, createElementBlock as u, normalizeClass as z, createVNode as k, unref as v, createElementVNode as t, renderSlot as ae, Fragment as P, renderList as T, createBlock as O, createCommentVNode as $, createTextVNode as W, toDisplayString as w, withKeys as ge, withCtx as E, withDirectives as J, vModelSelect as je, ref as U, useModel as Te, watch as oe, vModelText as Y, isRef as Me, withModifiers as de, mergeModels as Ue, onMounted as _e, nextTick as Ge, onBeforeUnmount as Ce, vShow as Qe, shallowRef as Xe } from "vue";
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
    const l = e, s = n, r = H(() => l.severity === "danger" ? "error" : l.severity), o = H(
      () => l.severity === "danger" ? "tabler:alert-triangle" : l.severity === "success" ? "tabler:circle-check" : "tabler:info-circle"
    );
    return (d, f) => (i(), u("div", {
      class: z(["kx-notice", r.value]),
      role: "status"
    }, [
      k(v(q), {
        icon: o.value,
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      t("span", it, [
        ae(d.$slots, "default")
      ]),
      t("button", {
        type: "button",
        class: "kx-iconbtn sm",
        "aria-label": "Dismiss",
        onClick: f[0] || (f[0] = (p) => s("dismiss"))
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
    const l = e, s = n;
    function r(o, d) {
      const f = o.key === "ArrowRight" ? 1 : o.key === "ArrowLeft" ? -1 : 0;
      if (!f && o.key !== "Home" && o.key !== "End") return;
      o.preventDefault();
      const p = l.tabs.length, b = o.key === "Home" ? 0 : o.key === "End" ? p - 1 : (d + f + p) % p, x = l.tabs[b];
      s("select", x.id), o.currentTarget.parentElement?.children[b]?.focus();
    }
    return (o, d) => (i(), u("div", lt, [
      (i(!0), u(P, null, T(e.tabs, (f, p) => (i(), u("button", {
        key: f.id,
        type: "button",
        class: z(["kx-tab", { on: e.active === f.id }]),
        role: "tab",
        "aria-selected": e.active === f.id,
        tabindex: e.active === f.id ? 0 : -1,
        onClick: (b) => s("select", f.id),
        onKeydown: (b) => r(b, p)
      }, [
        f.icon ? (i(), O(v(q), {
          key: 0,
          icon: f.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
        W(" " + w(f.label) + " ", 1),
        f.count !== void 0 ? (i(), u("span", ot, w(f.count), 1)) : $("", !0)
      ], 42, st))), 128))
    ]));
  }
});
function me(e) {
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
  for (const [s, r] of Object.entries(e))
    l[s] = rt(n[s], r);
  return l;
}
function Fe(e, n, l) {
  if (n !== void 0 && !n) return null;
  const s = me(e) ? e : {}, r = [
    s,
    me(s.data) ? s.data : null,
    me(s.payload) ? s.payload : null,
    me(s.detail) ? s.detail : null
  ].filter(Boolean);
  for (const o of r) {
    if (o.event !== "component.meta.changed" && o.event !== "component.deleting" && o.event !== "component.deleted") continue;
    const d = String(o.component_id || ""), f = String(s.topic || o.topic || "");
    if (n === void 0) {
      if (!d && (!f.startsWith("component.") || f === "component.")) continue;
    } else if (d && d !== n || !d && f !== `component.${n}`) continue;
    const p = d || n || f.slice(10);
    return o.event === "component.deleting" && typeof o.deletion_job_id == "string" && o.deletion_job_id ? { event: o.event, component_id: p, deletion_job_id: o.deletion_job_id } : o.event !== "component.meta.changed" ? { event: o.event, component_id: p } : {
      event: "component.meta.changed",
      component_id: p,
      meta: ut(me(o.meta) ? o.meta : {}, l),
      deleted: Array.isArray(o.deleted) ? o.deleted.map(String) : []
    };
  }
  return null;
}
function Be(e, n, l) {
  const s = Fe(e, n, l);
  return s?.event === "component.meta.changed" ? s : null;
}
function dt(e, n) {
  const l = Fe(e, n);
  return l && l.event !== "component.meta.changed" ? l : null;
}
function ct(e, n, l) {
  if (!e) return null;
  const s = Pe(`component.${e}`, (r) => {
    const o = Be(r, e, l);
    o && n(o);
  });
  return typeof s == "function" ? s : null;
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
      ae(n.$slots, "default"),
      e.help ? (i(), u("small", pt, w(e.help), 1)) : $("", !0)
    ]));
  }
}), mt = ["aria-label"], ft = ["aria-checked", "tabindex", "onClick"], kt = {
  key: 1,
  class: "kx-seg-count"
}, Ie = /* @__PURE__ */ F({
  __name: "KxSegmented",
  props: {
    modelValue: {},
    label: {},
    options: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: n }) {
    const l = e, s = n;
    function r(o, d) {
      const f = l.options.findIndex((b) => b.value === l.modelValue), p = l.options[(f + o + l.options.length) % l.options.length];
      p && (d.preventDefault(), s("update:modelValue", p.value), Promise.resolve().then(() => d.currentTarget?.parentElement?.querySelector('[aria-checked="true"]')?.focus()));
    }
    return (o, d) => (i(), u("div", {
      class: "kx-seg",
      role: "radiogroup",
      "aria-label": e.label
    }, [
      (i(!0), u(P, null, T(e.options, (f) => (i(), u("button", {
        key: f.value,
        type: "button",
        role: "radio",
        class: z(["kx-seg-opt", { on: f.value === e.modelValue }]),
        "aria-checked": f.value === e.modelValue,
        tabindex: f.value === e.modelValue ? 0 : -1,
        onClick: (p) => s("update:modelValue", f.value),
        onKeydown: [
          d[0] || (d[0] = ge((p) => r(1, p), ["right"])),
          d[1] || (d[1] = ge((p) => r(1, p), ["down"])),
          d[2] || (d[2] = ge((p) => r(-1, p), ["left"])),
          d[3] || (d[3] = ge((p) => r(-1, p), ["up"]))
        ]
      }, [
        f.icon ? (i(), O(v(q), {
          key: 0,
          icon: f.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
        W(w(f.label), 1),
        f.count ? (i(), u("span", kt, w(f.count), 1)) : $("", !0)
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
    return (s, r) => (i(), u("label", {
      class: z(["kx-switch", { disabled: e.disabled }])
    }, [
      t("button", {
        type: "button",
        role: "switch",
        class: "kx-switch-track",
        "aria-checked": e.modelValue,
        "aria-label": e.label,
        disabled: e.disabled,
        onClick: r[0] || (r[0] = (o) => l("update:modelValue", !e.modelValue))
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
      const o = n.sources.find((d) => d.id === r.target.value);
      o ? n.subject.when = { field: o.id, equals: o.type === "toggle" ? !0 : o.options?.[0] ?? "" } : delete n.subject.when;
    }
    const s = () => n.sources.find((r) => r.id === n.subject.when?.field)?.options ?? [!0, !1];
    return (r, o) => e.subject.when || e.sources.length ? (i(), u(P, { key: 0 }, [
      k(B, { label: e.label }, {
        default: E(() => [
          t("select", {
            class: "kx-nativeselect",
            value: e.subject.when?.field ?? "",
            onChange: l
          }, [
            o[1] || (o[1] = t("option", { value: "" }, "Always", -1)),
            (i(!0), u(P, null, T(e.sources, (d) => (i(), u("option", {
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
        default: E(() => [
          J(t("select", {
            "onUpdate:modelValue": o[0] || (o[0] = (d) => e.subject.when.equals = d),
            class: "kx-nativeselect"
          }, [
            (i(!0), u(P, null, T(s(), (d) => (i(), u("option", {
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
    const l = e, s = l.response?.data?.error;
    if (typeof s == "string") return s;
    if (s && typeof s == "object" && typeof s.message == "string")
      return s.message;
    if (typeof l.message == "string" && l.message) return l.message;
  }
  return n;
}
const ke = {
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
}, _t = 2, Ct = 4, St = 8, Ke = { version: "integer", live_revision: "integer", response_count: "integer" };
async function X(e, n = {}) {
  return (await Ee.post("/api/v1/forms/admin", { ...n, action: e })).data;
}
const ye = (e) => JSON.parse(JSON.stringify(e)), We = (e) => new Date(e).toLocaleDateString(), Je = (e) => new Date(e).toLocaleString(), we = (e, n, l, s = "Cancel") => Ze.confirm({
  header: e,
  message: n,
  acceptLabel: l,
  rejectLabel: s,
  acceptProps: { severity: "danger" },
  rejectProps: { severity: "secondary", outlined: !0 }
});
function Se() {
  const e = U(!1), n = U("");
  async function l(s) {
    if (!e.value) {
      e.value = !0, n.value = "";
      try {
        await s();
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
  const n = { id: Ae(), label: ke[e][0], type: e };
  return e === "rating" && (n.options = ["1", "2", "3", "4", "5"]), ["choice", "lookup", "ranking", "multi"].includes(e) && (n.options = ["First option", "Second option"]), n;
}
function Vt(e) {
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
], Dt = { class: "builder" }, jt = { class: "outline" }, Ut = { class: "line spread" }, At = { class: "sections" }, Rt = ["onClick"], Pt = ["aria-expanded"], Et = ["onClick"], Nt = { class: "canvas" }, qt = { class: "line spread tools" }, Mt = { class: "line" }, Ot = ["disabled"], Lt = ["disabled"], Tt = { class: "mast" }, Ft = ["onClick"], Bt = { key: 0 }, It = { key: 1 }, Kt = ["onDragstart", "onDrop", "onClick"], Wt = {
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
    const l = n, s = Te(e, "modelValue"), r = U(0), o = U(-1), d = U("desktop"), f = U(!1), p = H(() => s.value.sections[r.value]), b = H(() => p.value.fields[o.value]);
    function x(y, a = -1) {
      r.value = y, o.value = a;
    }
    const S = U([]), g = U([]);
    let D = JSON.stringify(s.value);
    oe(
      () => JSON.stringify(s.value),
      (y) => {
        D !== y && (S.value = [...S.value.slice(-49), D], g.value = [], D = y, p.value || x(0));
      }
    );
    function L(y, a) {
      const c = y.pop();
      c && (a.push(D), D = c, x(0), s.value = JSON.parse(c));
    }
    const _ = (y) => (a) => y.includes(a.type), h = H(
      () => p.value.fields.slice(0, o.value).filter(_(["choice", "rating", "toggle", "lookup"]))
    ), m = H(
      () => s.value.layout === "steps" ? s.value.sections.slice(0, r.value).filter((y) => !y.repeated).flatMap((y) => y.fields.filter(_(["choice", "rating", "toggle"]))) : []
    ), I = H(() => s.value.sections.some((y) => y.when)), Z = (y) => s.value.sections.some((a) => a.when?.field === y || a.fields.some((c) => c.when?.field === y));
    function G(y, a = r.value) {
      f.value = !1;
      const c = s.value.sections[a].fields;
      c.push(Re(y)), x(a, c.length - 1);
    }
    function ne() {
      s.value.sections.push({ id: Ae(), title: "New section", fields: [Re("text")] }), x(s.value.sections.length - 1);
    }
    function ie(y, a, c) {
      const R = y.slice();
      return R.splice(c, 0, ...R.splice(a, 1)), R;
    }
    function ee(y, a) {
      if (y < 0 || !p.value.fields[a]) return;
      const c = ie(p.value.fields, y, a);
      if (c.some((R, N) => R.when && !c.slice(0, N).some((te) => te.id === R.when.field)))
        return l("refused", "Move the controlling question first.");
      p.value.fields = c, o.value = a;
    }
    function le(y) {
      if (!s.value.sections[y]) return;
      const a = ie(s.value.sections, r.value, y);
      if (a.some((c, R) => c.when && !a.slice(0, R).some((N) => N.fields.some((te) => te.id === c.when.field))))
        return l("refused", "Move the controlling section first.");
      s.value.sections = a, x(y);
    }
    let M = -1;
    function V(y, a) {
      y === r.value && ee(M, a), M = -1;
    }
    function C() {
      if (Z(b.value.id)) return l("refused", "Remove the rule that depends on this question first.");
      p.value.fields.splice(o.value, 1), o.value = -1;
    }
    function Q() {
      const y = s.value.sections.filter((a) => a !== p.value);
      if (y.some((a) => p.value.fields.some((c) => c.id === a.when?.field)))
        return l("refused", "Remove the step rule that depends on this section first.");
      s.value.sections = y, x(0);
    }
    function se() {
      const y = { ...ye(b.value), id: Ae(), label: b.value.label + " copy" };
      p.value.fields.splice(++o.value, 0, y);
    }
    function ce(y, a) {
      const c = a.target.valueAsNumber;
      Number.isNaN(c) ? delete y.max : y.max = Math.max(1, Math.trunc(c));
    }
    function ve(y, a) {
      const c = y.options ?? [], R = y.points;
      y.options = [
        ...new Set(
          a.target.value.split(`
`).map((N) => N.trim()).filter(Boolean)
        )
      ], R && (y.points = y.options.map((N) => R[c.indexOf(N)] ?? 0));
    }
    function be(y, a) {
      a ? y.points = y.options?.map((c, R) => R + 1) : delete y.points;
    }
    function Ve(y) {
      y.options = Array.from({ length: 11 }, (a, c) => String(c)), y.points = y.options.map(Number), y.wide = !0;
    }
    function j(y, a) {
      a.target.value ? y.control = "cards" : delete y.control;
    }
    function A(y, a) {
      a ? y.repeated = !0 : delete y.repeated;
    }
    function K() {
      const y = s.value.outcomes ??= [];
      y.push({ minimum: (y.at(-1)?.minimum ?? 0) + 1, message: "" });
    }
    function pe(y) {
      s.value.outcomes.splice(y, 1), s.value.outcomes.length || delete s.value.outcomes;
    }
    return (y, a) => (i(), u("div", Dt, [
      t("aside", jt, [
        t("div", Ut, [
          a[28] || (a[28] = t("h2", null, "Sections", -1)),
          t("button", {
            class: "kx-iconbtn",
            "aria-label": "Add section",
            title: "Add section",
            onClick: ne
          }, [
            k(v(q), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ])
        ]),
        t("div", At, [
          (i(!0), u(P, null, T(s.value.sections, (c, R) => (i(), u("button", {
            key: c.id,
            class: z({ chosen: r.value === R }),
            onClick: (N) => x(R)
          }, [
            t("span", null, w(R + 1) + ". " + w(c.title), 1),
            t("small", null, w(c.fields.length), 1)
          ], 10, Rt))), 128))
        ]),
        a[29] || (a[29] = t("h2", { class: "wide-only" }, "Insert a field", -1)),
        t("button", {
          class: "kx-btn kx-btn-ghost narrow-only",
          "aria-expanded": f.value,
          onClick: a[0] || (a[0] = (c) => f.value = !f.value)
        }, [
          k(v(q), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          W(w(f.value ? "Hide field types" : "Insert a field"), 1)
        ], 8, Pt),
        t("div", {
          class: z(["toolbox", { expanded: f.value }])
        }, [
          (i(!0), u(P, null, T(v(ke), (c, R) => (i(), u("button", {
            key: R,
            onClick: (N) => G(R)
          }, [
            k(v(q), {
              icon: c[1],
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            W(w(c[0]), 1)
          ], 8, Et))), 128))
        ], 2)
      ]),
      t("section", Nt, [
        t("div", qt, [
          t("div", Mt, [
            t("button", {
              class: "kx-iconbtn lg",
              disabled: !S.value.length,
              "aria-label": "Undo",
              title: "Undo",
              onClick: a[1] || (a[1] = (c) => L(S.value, g.value))
            }, [
              k(v(q), {
                icon: "tabler:arrow-back-up",
                "aria-hidden": "true"
              })
            ], 8, Ot),
            t("button", {
              class: "kx-iconbtn lg",
              disabled: !g.value.length,
              "aria-label": "Redo",
              title: "Redo",
              onClick: a[2] || (a[2] = (c) => L(g.value, S.value))
            }, [
              k(v(q), {
                icon: "tabler:arrow-forward-up",
                "aria-hidden": "true"
              })
            ], 8, Lt)
          ]),
          k(Ie, {
            modelValue: d.value,
            "onUpdate:modelValue": a[3] || (a[3] = (c) => d.value = c),
            label: "Canvas width",
            options: v(He)
          }, null, 8, ["modelValue", "options"])
        ]),
        t("div", {
          class: z(["sheet", { compact: d.value === "phone" }])
        }, [
          t("div", Tt, [
            J(t("input", {
              "onUpdate:modelValue": a[4] || (a[4] = (c) => s.value.title = c),
              "aria-label": "Form title",
              placeholder: "Form title"
            }, null, 512), [
              [Y, s.value.title]
            ]),
            J(t("textarea", {
              "onUpdate:modelValue": a[5] || (a[5] = (c) => s.value.description = c),
              "aria-label": "Description",
              rows: "2",
              placeholder: "Add a description…"
            }, null, 512), [
              [Y, s.value.description]
            ])
          ]),
          (i(!0), u(P, null, T(s.value.sections, (c, R) => (i(), u("article", {
            key: c.id,
            class: z({ current: r.value === R })
          }, [
            t("button", {
              class: "sectionTitle",
              onClick: (N) => x(R)
            }, [
              W(w(c.title || "Section"), 1),
              c.when ? (i(), u("small", Bt, "Conditional")) : $("", !0),
              c.repeated ? (i(), u("small", It, "Repeating")) : $("", !0)
            ], 8, Ft),
            t("div", {
              class: z(["cells", { grid: s.value.layout === "grid" }])
            }, [
              (i(!0), u(P, null, T(c.fields, (N, te) => (i(), u("button", {
                key: N.id,
                class: z(["cell", { full: N.wide || N.type === "textarea", picked: r.value === R && o.value === te }]),
                draggable: "true",
                onDragstart: (re) => (x(R, te), Me(M) ? M.value = te : M = te),
                onDragover: a[6] || (a[6] = de(() => {
                }, ["prevent"])),
                onDrop: de((re) => V(R, te), ["prevent"]),
                onDragend: a[7] || (a[7] = (re) => Me(M) ? M.value = -1 : M = -1),
                onClick: (re) => x(R, te)
              }, [
                t("strong", null, w(N.label || "Question") + w(N.required ? " *" : ""), 1),
                N.control ? (i(), u("span", Wt, [
                  (i(!0), u(P, null, T(N.options, (re) => (i(), u("span", { key: re }, w(re), 1))), 128))
                ])) : (i(), u("span", {
                  key: 1,
                  class: z(["mock", { tall: N.type === "textarea" }])
                }, [
                  k(v(q), {
                    icon: v(ke)[N.type][1],
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  W(w(v(ke)[N.type][0]), 1)
                ], 2)),
                N.help || N.when ? (i(), u("small", Jt, w([N.help, N.when && "Conditional"].filter(Boolean).join(" · ")), 1)) : $("", !0)
              ], 42, Kt))), 128))
            ], 2),
            t("button", {
              class: "kx-btn kx-btn-ghost sm add",
              onClick: (N) => G("text", R)
            }, [
              k(v(q), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              a[30] || (a[30] = W("Add question ", -1))
            ], 8, Ht)
          ], 2))), 128))
        ], 2)
      ]),
      t("aside", Yt, [
        b.value ? (i(), u(P, { key: 0 }, [
          t("div", zt, [
            t("h2", null, w(v(ke)[b.value.type][0]), 1),
            t("button", {
              class: "kx-iconbtn",
              "aria-label": "Done editing field",
              title: "Done",
              onClick: a[8] || (a[8] = (c) => o.value = -1)
            }, [
              k(v(q), {
                icon: "tabler:check",
                "aria-hidden": "true"
              })
            ])
          ]),
          k(B, { label: "Label" }, {
            default: E(() => [
              J(t("input", {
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
              J(t("textarea", {
                "onUpdate:modelValue": a[10] || (a[10] = (c) => b.value.help = c),
                class: "kx-textinput",
                rows: "2"
              }, null, 512), [
                [Y, b.value.help]
              ])
            ]),
            _: 1
          }),
          b.value.options ? (i(), O(B, {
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
          })) : $("", !0),
          b.value.type === "rating" ? (i(), u("button", {
            key: 1,
            class: "kx-btn kx-btn-ghost",
            onClick: a[12] || (a[12] = (c) => Ve(b.value))
          }, "Use 0–10 scale")) : $("", !0),
          b.value.type === "choice" ? (i(), O(B, {
            key: 2,
            label: "Display"
          }, {
            default: E(() => [
              t("select", {
                class: "kx-nativeselect",
                value: b.value.control ?? "",
                onChange: a[13] || (a[13] = (c) => j(b.value, c))
              }, [...a[31] || (a[31] = [
                t("option", { value: "" }, "Menu", -1),
                t("option", { value: "cards" }, "Choice cards", -1)
              ])], 40, Qt)
            ]),
            _: 1
          })) : $("", !0),
          ["choice", "rating"].includes(b.value.type) ? (i(), u(P, { key: 3 }, [
            k(ue, {
              "model-value": !!b.value.points,
              label: "Assign points",
              "onUpdate:modelValue": a[14] || (a[14] = (c) => be(b.value, c))
            }, null, 8, ["model-value"]),
            b.value.points ? (i(!0), u(P, { key: 0 }, T(b.value.options, (c, R) => (i(), O(B, {
              key: R,
              label: "Points for " + c
            }, {
              default: E(() => [
                J(t("input", {
                  "onUpdate:modelValue": (N) => b.value.points[R] = N,
                  class: "kx-textinput",
                  type: "number"
                }, null, 8, Xt), [
                  [
                    Y,
                    b.value.points[R],
                    void 0,
                    { number: !0 }
                  ]
                ])
              ]),
              _: 2
            }, 1032, ["label"]))), 128)) : $("", !0)
          ], 64)) : $("", !0),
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
            sources: h.value
          }, null, 8, ["subject", "sources"]),
          ["text", "textarea", "email"].includes(b.value.type) ? (i(), O(B, {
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
          })) : $("", !0),
          t("div", en, [
            t("button", {
              class: "kx-iconbtn lg",
              "aria-label": "Duplicate field",
              title: "Duplicate",
              onClick: se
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
              disabled: o.value === 0,
              onClick: a[18] || (a[18] = (c) => ee(o.value, o.value - 1))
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
              disabled: o.value === p.value.fields.length - 1,
              onClick: a[19] || (a[19] = (c) => ee(o.value, o.value + 1))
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
              a[32] || (a[32] = W("Remove ", -1))
            ], 8, ln)
          ])
        ], 64)) : (i(), u(P, { key: 1 }, [
          t("h2", null, "Section " + w(r.value + 1), 1),
          k(B, { label: "Title" }, {
            default: E(() => [
              J(t("input", {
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
            sources: m.value
          }, null, 8, ["subject", "sources"]),
          k(ue, {
            "model-value": !!p.value.repeated,
            label: "Allow repeated rows",
            disabled: p.value.fields.some((c) => s.value.sections.some((R) => R.when?.field === c.id)),
            "onUpdate:modelValue": a[21] || (a[21] = (c) => A(p.value, c))
          }, null, 8, ["model-value", "disabled"]),
          t("div", sn, [
            t("button", {
              class: "kx-iconbtn lg",
              "aria-label": "Move section up",
              title: "Move up",
              disabled: r.value === 0,
              onClick: a[22] || (a[22] = (c) => le(r.value - 1))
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
              disabled: r.value === s.value.sections.length - 1,
              onClick: a[23] || (a[23] = (c) => le(r.value + 1))
            }, [
              k(v(q), {
                icon: "tabler:chevron-down",
                "aria-hidden": "true"
              })
            ], 8, an),
            t("button", {
              class: "kx-btn kx-btn-quiet",
              disabled: s.value.sections.length === 1,
              onClick: Q
            }, [
              k(v(q), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              }),
              a[33] || (a[33] = W("Remove ", -1))
            ], 8, rn)
          ]),
          a[37] || (a[37] = t("h2", null, "Form", -1)),
          k(B, { label: "Layout" }, {
            default: E(() => [
              J(t("select", {
                "onUpdate:modelValue": a[24] || (a[24] = (c) => s.value.layout = c),
                class: "kx-nativeselect"
              }, [
                t("option", {
                  disabled: I.value,
                  value: "grid"
                }, "Two columns", 8, un),
                t("option", {
                  disabled: I.value,
                  value: "stack"
                }, "Stacked", 8, dn),
                a[34] || (a[34] = t("option", { value: "steps" }, "Guided steps", -1))
              ], 512), [
                [je, s.value.layout]
              ])
            ]),
            _: 1
          }),
          k(B, { label: "Public page theme" }, {
            default: E(() => [
              J(t("select", {
                "onUpdate:modelValue": a[25] || (a[25] = (c) => s.value.theme = c),
                class: "kx-nativeselect"
              }, [...a[35] || (a[35] = [
                t("option", { value: "forest" }, "Forest", -1),
                t("option", { value: "paper" }, "Parchment", -1),
                t("option", { value: "indigo" }, "Indigo", -1)
              ])], 512), [
                [je, s.value.theme]
              ])
            ]),
            _: 1
          }),
          k(B, { label: "Submit button" }, {
            default: E(() => [
              J(t("input", {
                "onUpdate:modelValue": a[26] || (a[26] = (c) => s.value.submit = c),
                class: "kx-textinput",
                placeholder: "Submit"
              }, null, 512), [
                [Y, s.value.submit]
              ])
            ]),
            _: 1
          }),
          k(B, { label: "Confirmation" }, {
            default: E(() => [
              J(t("textarea", {
                "onUpdate:modelValue": a[27] || (a[27] = (c) => s.value.thanks = c),
                class: "kx-textinput",
                rows: "2",
                placeholder: "Thank you…"
              }, null, 512), [
                [Y, s.value.thanks]
              ])
            ]),
            _: 1
          }),
          t("details", null, [
            t("summary", null, "Score endings (" + w(s.value.outcomes?.length ?? 0) + ")", 1),
            a[36] || (a[36] = t("small", null, "Assign points to choices or ratings. The highest score reached sets the confirmation.", -1)),
            (i(!0), u(P, null, T(s.value.outcomes, (c, R) => (i(), u("div", {
              key: R,
              class: "ending"
            }, [
              k(B, { label: "From score" }, {
                default: E(() => [
                  J(t("input", {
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
                  J(t("textarea", {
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
                onClick: (N) => pe(R)
              }, "Remove ending", 8, bn)
            ]))), 128)),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              onClick: K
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
    const l = e, s = n, r = U("desktop"), o = U();
    function d(p, b) {
      let x = 0;
      for (const g of p.sections)
        for (const D of b[g.id] ?? [])
          for (const L of g.fields) x += L.points?.[L.options?.indexOf(String(D.values[L.id])) ?? -1] ?? 0;
      const S = p.outcomes?.filter((g) => x >= g.minimum).at(-1);
      return { score: x, ending: S?.message, receipt: "preview" };
    }
    function f() {
      const p = ye(l.definition), b = document.createElement("kickside-form");
      b.toggleAttribute("branded", (p.audience ?? "internal") !== "internal"), o.value?.replaceChildren(b), b.mount(p, {
        send: async (x) => x.action === "submit" ? d(p, x.answers ?? {}) : { file: crypto.randomUUID() }
      });
    }
    return _e(async () => {
      try {
        await Ne("kickside-form", { timeoutMs: 8e3 }), f();
      } catch {
        s("failed", "The preview could not be loaded.");
      }
    }), (p, b) => (i(), u("section", mn, [
      t("div", fn, [
        b[1] || (b[1] = t("p", null, "Preview only. Nothing is submitted or uploaded.", -1)),
        k(Ie, {
          modelValue: r.value,
          "onUpdate:modelValue": b[0] || (b[0] = (x) => r.value = x),
          label: "Preview width",
          options: v(He)
        }, null, 8, ["modelValue", "options"]),
        t("button", {
          class: "kx-btn kx-btn-ghost",
          onClick: f
        }, "Reset")
      ]),
      t("div", {
        ref_key: "stage",
        ref: o,
        class: z({ compact: r.value === "phone" })
      }, null, 2)
    ]));
  }
}), yn = { class: "kx-panel" }, hn = { class: "kx-panel-head" }, gn = { class: "kx-panel-id" }, xn = ["title"], wn = ["title"], $n = {
  key: 0,
  class: "kx-panel-acts"
}, _n = { class: "kx-panel-body" }, he = /* @__PURE__ */ F({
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
          ae(n.$slots, "actions")
        ])) : $("", !0)
      ]),
      t("div", _n, [
        ae(n.$slots, "default")
      ])
    ]));
  }
}), Cn = { class: "copy" }, Sn = ["value"], xe = /* @__PURE__ */ F({
  __name: "CopyField",
  props: {
    label: {},
    value: {}
  },
  setup(e) {
    const n = e, l = U(!1);
    oe(
      () => n.value,
      () => l.value = !1
    );
    async function s() {
      await navigator.clipboard.writeText(n.value), l.value = !0;
    }
    return (r, o) => (i(), u("div", Cn, [
      k(B, { label: e.label }, {
        default: E(() => [
          t("input", {
            class: "kx-textinput",
            readonly: "",
            value: e.value,
            onFocus: o[0] || (o[0] = (d) => d.target.select())
          }, null, 40, Sn)
        ]),
        _: 1
      }, 8, ["label"]),
      t("button", {
        type: "button",
        class: "kx-btn kx-btn-ghost",
        onClick: s
      }, [
        k(v(q), {
          icon: l.value ? "tabler:check" : "tabler:copy",
          "aria-hidden": "true"
        }, null, 8, ["icon"]),
        W(w(l.value ? "Copied" : "Copy"), 1)
      ]),
      ae(r.$slots, "default")
    ]));
  }
}), Vn = { class: "line" }, Dn = ["disabled"], jn = ["disabled"], Un = {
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
    const n = e, l = U(), s = U(!1), r = U(!1), o = U(""), d = U(!1), { busy: f, error: p, run: b } = Se();
    let x;
    const S = () => b(async () => {
      try {
        await Ne("kickside-sync-create", { timeoutMs: 8e3 });
      } catch {
        throw Error("Install Data Sync to send responses on.");
      }
      s.value = !0, await Ge(), x = document.createElement("kickside-sync-create"), x.setAttribute(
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
        s.value = !1, o.value = "Connected. Manage it in Automations.";
      }), l.value?.replaceChildren(x);
    });
    let g = 0;
    const D = () => x?.setAttribute("submit-nonce", String(++g)), L = () => b(async () => {
      await Ee.post("/api/v1/inbox", {
        item_type: "form_request",
        title: n.title,
        metadata: { form_id: n.record.id, revision: n.record.live, request_id: crypto.randomUUID() }
      }), d.value = !0, o.value = "Request added to your Inbox.";
    });
    return (_, h) => (i(), O(he, { title: "After submission" }, {
      default: E(() => [
        h[1] || (h[1] = t("p", null, "Start a workflow for each new response, or send it to another destination.", -1)),
        s.value ? (i(), u(P, { key: 0 }, [
          t("div", {
            ref_key: "sync",
            ref: l,
            class: "sync"
          }, null, 512),
          t("div", Vn, [
            t("button", {
              class: "kx-btn kx-btn-primary",
              disabled: r.value,
              onClick: D
            }, "Create automation", 8, Dn),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              disabled: r.value,
              onClick: h[0] || (h[0] = (m) => s.value = !1)
            }, "Cancel", 8, jn)
          ])
        ], 64)) : (i(), u("div", Un, [
          t("button", {
            class: "kx-btn kx-btn-ghost",
            disabled: v(f),
            onClick: S
          }, "Connect responses", 8, An),
          e.record.audience !== "invite" ? (i(), u("button", {
            key: 0,
            class: "kx-btn kx-btn-ghost",
            disabled: v(f) || d.value,
            onClick: L
          }, " Add to my Inbox ", 8, Rn)) : $("", !0)
        ])),
        o.value ? (i(), u("p", Pn, w(o.value), 1)) : $("", !0),
        v(p) ? (i(), u("p", En, w(v(p)), 1)) : $("", !0)
      ]),
      _: 1
    }));
  }
}), qn = ["aria-label"], Mn = ["disabled"], On = ["disabled"], $e = /* @__PURE__ */ F({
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
        onClick: l[0] || (l[0] = (s) => n.$emit("change", e.page - 1))
      }, " Previous ", 8, Mn),
      t("small", null, "Page " + w(e.page + 1), 1),
      t("button", {
        class: "kx-btn kx-btn-ghost sm",
        disabled: e.busy || !e.more,
        onClick: l[1] || (l[1] = (s) => n.$emit("change", e.page + 1))
      }, " Next ", 8, On)
    ], 8, qn)) : $("", !0);
  }
}), Ln = { class: "settings" }, Tn = { key: 0 }, Fn = {
  role: "radiogroup",
  "aria-label": "Who can respond?"
}, Bn = ["aria-checked", "disabled", "onClick"], In = ["value"], Kn = { key: 2 }, Wn = ["disabled"], Jn = ["disabled"], Hn = { key: 0 }, Yn = { key: 1 }, zn = ["href"], Gn = { key: 0 }, Qn = ["disabled"], Xn = ["disabled", "onClick"], Zn = ["disabled", "onClick"], ei = /* @__PURE__ */ F({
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
    const l = e, s = n, r = Te(e, "modelValue"), o = [
      { key: "internal", label: "Workspace members", icon: "tabler:lock" },
      { key: "invite", label: "Invitation only", icon: "tabler:link" },
      { key: "open", label: "Anyone with the link", icon: "tabler:world" }
    ], d = H(() => r.value.audience ?? "internal"), f = H(() => l.origin !== "disabled"), p = H(() => l.origin + "/f/" + l.record?.id), b = H(
      () => `<script defer src="${l.origin}/assets/embed.js"><\/script>
<kickside-public-form form-id="${l.record?.id}"></kickside-public-form>`
    ), x = H(() => `<iframe src="${p.value}" title="Form" width="100%" height="720"></iframe>`), S = U("");
    oe(
      () => l.record?.live,
      () => S.value = ""
    );
    const g = () => s("page", { ...l.pages, invitations: 0 });
    async function D() {
      await l.run(async () => {
        S.value = "", S.value = (await X("invite", { id: l.record?.id })).url;
      }), S.value && g();
    }
    async function L(_) {
      let h = !1;
      await l.run(async () => {
        await X("revoke", { id: l.record?.id, invitation: _ }), h = !0, S.value.includes(_) && (S.value = "");
      }), h && s("page", l.pages);
    }
    return (_, h) => (i(), u("main", Ln, [
      k(he, { title: "Who can respond?" }, {
        default: E(() => [
          f.value ? $("", !0) : (i(), u("p", Tn, "Install and configure Forms Public to accept external responses.")),
          t("div", Fn, [
            (i(), u(P, null, T(o, (m) => t("button", {
              key: m.key,
              class: z(["access", { chosen: d.value === m.key }]),
              role: "radio",
              "aria-checked": d.value === m.key,
              disabled: m.key !== "internal" && !f.value,
              onClick: (I) => r.value.audience = m.key
            }, [
              k(v(q), {
                icon: m.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              t("span", null, w(m.label), 1),
              d.value === m.key ? (i(), O(v(q), {
                key: 0,
                icon: "tabler:check",
                "aria-hidden": "true"
              })) : $("", !0)
            ], 10, Bn)), 64))
          ]),
          d.value === "open" ? (i(), u(P, { key: 1 }, [
            k(B, { label: "Public page" }, {
              default: E(() => [
                t("select", {
                  class: "kx-nativeselect",
                  value: r.value.template ?? "shell",
                  onChange: h[0] || (h[0] = (m) => r.value.template = m.target.value)
                }, [...h[9] || (h[9] = [
                  t("option", { value: "shell" }, "Centered", -1),
                  t("option", { value: "split" }, "Split cover", -1)
                ])], 40, In)
              ]),
              _: 1
            }),
            k(B, { label: "Website that may embed this form" }, {
              default: E(() => [
                J(t("input", {
                  "onUpdate:modelValue": h[1] || (h[1] = (m) => r.value.frame = m),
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
              "onUpdate:modelValue": h[2] || (h[2] = (m) => r.value.resume = m)
            }, null, 8, ["model-value"]),
            k(ue, {
              "model-value": !!r.value.insights,
              label: "Count anonymous starts and step visits",
              "onUpdate:modelValue": h[3] || (h[3] = (m) => r.value.insights = m)
            }, null, 8, ["model-value"])
          ], 64)) : $("", !0),
          k(B, {
            label: "Placement",
            help: "Optional. Each response carries it, so one workflow can tell places apart."
          }, {
            default: E(() => [
              J(t("input", {
                "onUpdate:modelValue": h[4] || (h[4] = (m) => r.value.placement = m),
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
          e.record?.live ? (i(), u("p", Kn, "Publishing replaces the live revision.")) : $("", !0),
          t("button", {
            class: "kx-btn kx-btn-primary",
            disabled: e.busy,
            onClick: h[5] || (h[5] = (m) => _.$emit("publish"))
          }, "Publish revision", 8, Wn)
        ]),
        _: 1
      }),
      e.record?.live ? (i(), O(he, {
        key: 0,
        title: "Live · revision " + e.record.live
      }, {
        actions: E(() => [
          t("button", {
            class: "kx-btn kx-btn-ghost sm",
            disabled: e.busy || e.dirty,
            onClick: h[6] || (h[6] = (m) => _.$emit("withdraw"))
          }, " Withdraw publication ", 8, Jn)
        ]),
        default: E(() => [
          e.dirty || e.record.live !== e.record.version ? (i(), u("p", Hn, "Your draft differs from the published revision.")) : $("", !0),
          e.record.audience === "internal" ? (i(), u("p", Yn, "Workspace members answer this form from a request in their Inbox.")) : $("", !0),
          e.record.audience === "open" ? (i(), u(P, { key: 2 }, [
            k(xe, {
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
                  h[10] || (h[10] = W("Open ", -1))
                ], 8, zn)
              ]),
              _: 1
            }, 8, ["value"]),
            e.record.frame ? (i(), u("details", Gn, [
              h[11] || (h[11] = t("summary", null, "Embed on a website", -1)),
              k(xe, {
                label: "As a page element",
                value: b.value
              }, null, 8, ["value"]),
              k(xe, {
                label: "As a frame",
                value: x.value
              }, null, 8, ["value"])
            ])) : $("", !0)
          ], 64)) : $("", !0),
          e.record.audience === "invite" ? (i(), u(P, { key: 3 }, [
            h[12] || (h[12] = t("p", null, "Each invitation allows one response. It works until it is used or revoked, or until you withdraw the form.", -1)),
            t("button", {
              class: "kx-btn kx-btn-ghost",
              disabled: e.busy,
              onClick: D
            }, "Create invitation", 8, Qn),
            S.value ? (i(), O(xe, {
              key: 0,
              label: "Private link",
              value: S.value
            }, null, 8, ["value"])) : $("", !0)
          ], 64)) : $("", !0),
          (i(!0), u(P, null, T(e.record.invitations, (m) => (i(), u("div", {
            key: m.id,
            class: "line spread entry"
          }, [
            t("span", null, "Invitation from " + w(v(Je)(m.created * 1e3)), 1),
            t("button", {
              class: "kx-btn kx-btn-ghost sm",
              disabled: e.busy,
              onClick: (I) => L(m.id)
            }, "Revoke", 8, Xn)
          ]))), 128)),
          k($e, {
            label: "Invitations",
            page: e.pages.invitations,
            busy: e.busy,
            more: e.record.more,
            onChange: h[7] || (h[7] = (m) => _.$emit("page", { ...e.pages, invitations: m }))
          }, null, 8, ["page", "busy", "more"])
        ]),
        _: 1
      }, 8, ["title"])) : $("", !0),
      e.record?.live ? (i(), O(Nn, {
        key: e.record.id + e.record.live,
        record: e.record,
        title: r.value.title
      }, null, 8, ["record", "title"])) : $("", !0),
      e.record?.revisions.length ? (i(), O(he, {
        key: 2,
        title: "Version history"
      }, {
        default: E(() => [
          (i(!0), u(P, null, T(e.record.revisions, (m) => (i(), u("div", {
            key: m.revision,
            class: "line spread entry"
          }, [
            t("span", null, "Revision " + w(m.revision) + " · " + w(v(We)(m.created * 1e3)), 1),
            t("button", {
              class: "kx-btn kx-btn-ghost sm",
              disabled: e.busy,
              onClick: (I) => _.$emit("reuse", m.revision)
            }, "Use as draft", 8, Zn)
          ]))), 128)),
          k($e, {
            label: "Version history",
            page: e.pages.revisions,
            busy: e.busy,
            more: e.record.older,
            onChange: h[8] || (h[8] = (m) => _.$emit("page", { ...e.pages, revisions: m }))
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
    ], s = H(
      () => n.sections.map((r) => ({ id: r.id, title: r.title, count: n.counts["step." + r.id] ?? 0 })).filter((r) => r.count)
    );
    return (r, o) => e.counts.view ? (i(), O(he, {
      key: 0,
      title: "Public page · revision " + e.revision
    }, {
      default: E(() => [
        t("dl", ti, [
          (i(), u(P, null, T(l, ([d, f]) => t("div", { key: d }, [
            t("dt", null, w(f), 1),
            t("dd", null, w(e.counts[d] ?? 0), 1)
          ])), 64))
        ]),
        s.value.length ? (i(), u("details", ni, [
          o[0] || (o[0] = t("summary", null, "Step visits", -1)),
          (i(!0), u(P, null, T(s.value, (d) => (i(), u("label", {
            key: d.id
          }, [
            W(w(d.title) + " · " + w(d.count) + " ", 1),
            t("progress", {
              max: Math.max(e.counts.view, d.count),
              value: d.count
            }, null, 8, ii)
          ]))), 128))
        ])) : $("", !0),
        o[1] || (o[1] = t("small", null, "Views and first edits count once per page load. A branch can skip a step.", -1))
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
    received: {}
  },
  setup(e) {
    const n = e, l = U(), s = U(0), r = [0], { busy: o, error: d, run: f } = Se();
    async function p(_ = s.value) {
      if (!n.saved) return;
      const h = await X("responses", { id: n.id, after: r[_] });
      r[_ + 1] = h.responses.at(-1)?.seq ?? r[_], s.value = _, l.value = h;
    }
    const b = () => f(() => p());
    _e(b);
    let x = n.received;
    oe([() => n.received, o], ([_, h]) => {
      !h && !d.value && l.value && _ !== x && (x = _, b());
    });
    const S = (_) => l.value.sections[_.revision].filter((h) => _.answers[h.id]);
    function g(_, h) {
      return Array.isArray(h) ? h.join(", ") : typeof h == "boolean" ? h ? "Yes" : "No" : _.files.find((m) => m.id === h)?.label ?? h;
    }
    const D = (_) => f(async () => {
      const { data: h } = await Ee.get(`/api/v1/uploads/${_.id}/raw`, { responseType: "blob" }), m = document.createElement("a");
      m.href = URL.createObjectURL(h), m.download = _.label, m.click(), setTimeout(() => URL.revokeObjectURL(m.href), 1e4);
    });
    async function L(_) {
      await we(
        `Erase response #${_.seq}?`,
        "This permanently deletes the answers and attached files. Copies in workflows stay.",
        "Erase response"
      ) && await f(async () => {
        await X("erase", { id: n.id, receipt: _.id }), await p();
      });
    }
    return (_, h) => (i(), u("main", si, [
      t("div", oi, [
        t("h2", ai, "Responses · " + w(l.value?.count ?? 0), 1),
        t("button", {
          class: "kx-btn kx-btn-ghost",
          disabled: v(o),
          onClick: b
        }, "Refresh", 8, ri)
      ]),
      v(d) ? (i(), O(qe, {
        key: 0,
        severity: "danger",
        onDismiss: h[0] || (h[0] = (m) => d.value = "")
      }, {
        default: E(() => [
          W(w(v(d)), 1)
        ]),
        _: 1
      })) : $("", !0),
      l.value ? (i(), O(li, {
        key: 1,
        counts: l.value.counts,
        revision: l.value.live,
        sections: l.value.sections[l.value.live] ?? []
      }, null, 8, ["counts", "revision", "sections"])) : $("", !0),
      l.value?.responses.length ? $("", !0) : (i(), u("p", ui, w(v(o) ? "Loading responses…" : "Responses appear here after the first submission."), 1)),
      (i(!0), u(P, null, T(l.value?.responses, (m) => (i(), u("details", {
        key: m.id,
        class: "kx-panel response"
      }, [
        t("summary", null, [
          W(" #" + w(m.seq) + " · " + w(v(Je)(m.created)) + " · revision " + w(m.revision), 1),
          m.score != null ? (i(), u(P, { key: 0 }, [
            W(" · Score " + w(m.score), 1)
          ], 64)) : $("", !0)
        ]),
        (i(!0), u(P, null, T(S(m), (I) => (i(), u("section", {
          key: I.id
        }, [
          t("h3", null, w(I.title), 1),
          (i(!0), u(P, null, T(m.answers[I.id], (Z) => (i(), u("dl", {
            key: Z.id
          }, [
            (i(!0), u(P, null, T(I.fields.filter((G) => G.id in Z.values), (G) => (i(), u(P, {
              key: G.id
            }, [
              t("dt", null, w(G.label), 1),
              t("dd", null, w(g(m, Z.values[G.id])), 1)
            ], 64))), 128))
          ]))), 128))
        ]))), 128)),
        m.files.length ? (i(), u("p", di, "Attachments come from the respondent. Scan them before you open them.")) : $("", !0),
        t("div", ci, [
          (i(!0), u(P, null, T(m.files, (I) => (i(), u("button", {
            key: I.id,
            class: "kx-btn kx-btn-ghost file",
            disabled: v(o),
            onClick: (Z) => D(I)
          }, [
            k(v(q), {
              icon: "tabler:download",
              "aria-hidden": "true"
            }),
            t("span", null, w(I.label), 1)
          ], 8, vi))), 128)),
          e.editable ? (i(), u("button", {
            key: 0,
            class: "kx-btn kx-btn-quiet",
            disabled: v(o),
            onClick: (I) => L(m)
          }, "Erase response", 8, bi)) : $("", !0)
        ])
      ]))), 128)),
      k($e, {
        label: "Responses",
        page: s.value,
        busy: v(o),
        more: l.value?.more,
        onChange: h[1] || (h[1] = (m) => v(f)(() => p(m)))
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
    const l = e, s = n, r = l.opened.record?.id ?? crypto.randomUUID(), o = U(ye(l.opened.definition)), d = U(l.opened.record), f = U(JSON.stringify(o.value)), p = U(""), b = U({ version: d.value?.version ?? 0 }), { busy: x, error: S, run: g } = Se(), D = !d.value || (d.value.access & _t) !== 0, L = ["Design", "Preview", "Publish", "Responses"].filter((j) => D || j === "Preview" || j === "Responses").map((j) => ({ id: j, label: j })), _ = U(L[0].id), h = U(!1), m = H(() => h.value || f.value !== JSON.stringify(o.value));
    oe(m, (j) => s("dirty", j), { flush: "sync" }), oe(m, (j) => j && (p.value = ""));
    const I = H(() => {
      if (!d.value) return m.value ? "Not saved yet" : "New form";
      if (m.value) return "Unsaved changes";
      if (p.value) return p.value;
      const { live: j, version: A } = d.value;
      return j === A ? "Published" : j ? `Draft, revision ${j} is live` : "Draft";
    }), Z = H(() => !x.value && b.value.version > (d.value?.version ?? 0)), G = ct(
      r,
      ({ meta: j }) => b.value = { version: Number(j.version), responses: Number(j.response_count) },
      Ke
    ), ne = U({ revisions: 0, invitations: 0 }), ie = (j = ne.value) => X("get", { id: r, revisionsOffset: j.revisions * 50, invitesOffset: j.invitations * 50 });
    async function ee(j = ne.value) {
      const A = await ie(j);
      b.value.version = A.version, A.version === d.value?.version && (ne.value = j, d.value = A);
    }
    let le = !1;
    Le(async () => {
      le && d.value && await g(ee), le = !0;
    });
    async function M(j, A) {
      const K = ye(o.value), pe = d.value, { version: y } = await X(j, { id: r, version: pe?.version ?? 0, definition: K });
      f.value = JSON.stringify(K), d.value = {
        ...pe ?? { id: r, access: 15, audience: "internal", revisions: [], invitations: [] },
        definition: K,
        version: y,
        live: j === "publish" ? y : j === "withdraw" ? 0 : pe?.live ?? 0
      }, p.value = A(y), await ee({ revisions: 0, invitations: 0 });
    }
    const V = () => g(() => M("save", () => "Draft saved")), C = () => g(() => M("publish", (j) => "Published revision " + j)), Q = () => g(() => M("withdraw", () => "Publication withdrawn")), se = () => we("Discard unsaved changes?", "Your edits will be lost.", "Discard", "Keep editing");
    async function ce() {
      m.value && !await se() || (s("dirty", !1), s("close"));
    }
    const ve = () => g(async () => {
      if (m.value && !await se()) return;
      const j = await ie();
      d.value = j, o.value = ye(j.definition), f.value = JSON.stringify(o.value);
    }), be = (j) => g(async () => {
      if (m.value && !await we("Replace your draft?", `Revision ${j} replaces your unsaved edits.`, "Use revision", "Keep editing"))
        return;
      const { definition: A } = await X("resolve", {
        ref: { provider: "kickside.forms:database_provider", id: r, revision: String(j) }
      });
      o.value = A, _.value = "Design";
    });
    function Ve(j) {
      if (!(j.ctrlKey || j.metaKey) || j.key.toLowerCase() !== "s" || !D) return;
      j.preventDefault();
      const A = j.target;
      A.blur(), A.focus({ preventScroll: !0 }), (m.value || !d.value) && V();
    }
    return Ce(() => G?.()), (j, A) => (i(), u("div", {
      class: "workspace",
      "data-form-id": v(r),
      "aria-busy": v(x),
      onKeydown: Ve
    }, [
      t("header", fi, [
        t("button", {
          class: "kx-iconbtn lg",
          "aria-label": "Back to forms",
          disabled: v(x),
          onClick: ce
        }, [
          k(v(q), {
            icon: "tabler:arrow-left",
            "aria-hidden": "true"
          })
        ], 8, ki),
        t("div", yi, [
          t("h1", {
            title: o.value.title
          }, w(o.value.title || "Untitled form"), 9, hi),
          t("small", gi, w(I.value), 1)
        ]),
        v(D) ? (i(), u("button", {
          key: 0,
          class: "kx-btn kx-btn-ghost",
          "aria-keyshortcuts": "Control+S Meta+S",
          disabled: v(x) || !m.value && !!d.value,
          onClick: V
        }, " Save draft ", 8, xi)) : $("", !0)
      ]),
      t("nav", wi, [
        k(at, {
          tabs: v(L),
          active: _.value,
          onSelect: A[0] || (A[0] = (K) => _.value = K)
        }, null, 8, ["tabs", "active"])
      ]),
      v(S) ? (i(), O(qe, {
        key: 0,
        severity: "danger",
        onDismiss: A[1] || (A[1] = (K) => S.value = "")
      }, {
        default: E(() => [
          W(w(v(S)), 1)
        ]),
        _: 1
      })) : $("", !0),
      Z.value ? (i(), u("p", $i, [
        A[10] || (A[10] = t("span", { class: "kx-notice-text" }, "Another editor changed this form. Your draft is unchanged.", -1)),
        t("button", {
          class: "kx-btn kx-btn-ghost sm",
          onClick: ve
        }, "Reopen")
      ])) : $("", !0),
      v(D) ? J((i(), O(pn, {
        key: 2,
        modelValue: o.value,
        "onUpdate:modelValue": A[2] || (A[2] = (K) => o.value = K),
        onRefused: A[3] || (A[3] = (K) => S.value = K),
        onInput: A[4] || (A[4] = (K) => h.value = !0),
        onChange: A[5] || (A[5] = (K) => h.value = !1),
        onFocusout: A[6] || (A[6] = (K) => h.value = !1)
      }, null, 8, ["modelValue"])), [
        [Qe, _.value === "Design"]
      ]) : $("", !0),
      _.value === "Preview" ? (i(), O(kn, {
        key: 3,
        definition: o.value,
        onFailed: A[7] || (A[7] = (K) => S.value = K)
      }, null, 8, ["definition"])) : _.value === "Publish" ? (i(), O(ei, {
        key: 4,
        modelValue: o.value,
        "onUpdate:modelValue": A[8] || (A[8] = (K) => o.value = K),
        record: d.value,
        origin: e.origin,
        dirty: m.value,
        busy: v(x),
        pages: ne.value,
        run: v(g),
        onPublish: C,
        onWithdraw: Q,
        onReuse: be,
        onPage: A[9] || (A[9] = (K) => v(g)(() => ee(K)))
      }, null, 8, ["modelValue", "record", "origin", "dirty", "busy", "pages", "run"])) : _.value === "Responses" ? (i(), O(pi, {
        id: v(r),
        key: d.value?.live,
        saved: !!d.value,
        editable: v(D),
        received: b.value.responses
      }, null, 8, ["id", "saved", "editable", "received"])) : $("", !0)
    ], 40, mi));
  }
}), Ci = { key: 0 }, Si = /* @__PURE__ */ F({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const n = e, l = H(() => n.state.deletion_job === null || ["dead", "cancelled"].includes(n.state.deletion_job?.status || ""));
    return (s, r) => e.state.deleting_at ? (i(), u("span", {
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
          r[3] || (r[3] = W("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (i(), u("span", Ci, ": " + w(e.state.deletion_job.last_error), 1)) : $("", !0)
        ]),
        k(v(et), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: r[0] || (r[0] = de((o) => s.$emit("retry"), ["stop"]))
        })
      ], 64)) : (i(), u(P, { key: 1 }, [
        k(v(tt), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        r[4] || (r[4] = t("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : $("", !0);
  }
}), fe = "data-kx-cut-title";
function Vi(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function De(e, n) {
  const l = (n ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (l && Vi(e))
    e.hasAttribute(fe) || e.setAttribute(fe, e.getAttribute("title") ?? ""), e.setAttribute("title", l);
  else if (e.hasAttribute(fe)) {
    const s = e.getAttribute(fe) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(fe);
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
    return (n, l) => J((i(), O(v(nt), {
      severity: e.severity || void 0,
      class: "kx-pill kx-tag-sm kx-cut"
    }, {
      default: E(() => [
        e.dot ? (i(), u("span", ji)) : e.icon ? (i(), O(v(q), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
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
    return (s, r) => (i(), u("div", Ai, [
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
        onInput: r[0] || (r[0] = (o) => l("update:modelValue", o.target.value))
      }, null, 40, Ri),
      e.modelValue ? (i(), u("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: r[1] || (r[1] = (o) => l("update:modelValue", ""))
      }, [
        k(v(q), {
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
        ae(n.$slots, "actions")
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
function Li(e, n, l, s) {
  const r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map();
  function d(b, x) {
    const S = e.value.find((m) => n(m) === b), g = o.get(b), D = x?.job_id || g?.state.deletion_job_id || S?.deletion_job_id, L = g ? g.state.deletion_job_id : S?.deleting_at ? S.deletion_job_id : void 0;
    if ((g || S?.deleting_at) && D === L || D && g?.superseded.has(D)) return;
    const _ = {
      deleting_at: g?.state.deleting_at || S?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: D
    }, h = new Set(g?.superseded);
    for (const m of [g?.state.deletion_job_id, S?.deletion_job_id])
      m && m !== D && h.add(m);
    o.set(b, { state: _, superseded: h }), S && (Object.assign(S, _), S.deletion_job = void 0);
  }
  const f = oe(() => e.value, (b, x = []) => {
    const S = b.filter((g) => !r.has(n(g)));
    for (const g of x)
      r.has(n(g)) || S.some((D) => n(D) === n(g)) || g.deleting_at && s?.(n(g));
    if (S.length !== b.length) {
      e.value = S;
      return;
    }
    for (const g of b) {
      g.deleting_at && g.deletion_job === void 0 && !x.includes(g) && (g.deletion_job = null);
      const D = o.get(n(g));
      if (D) {
        const _ = g.deletion_job_id;
        g.deleting_at && _ && _ !== D.state.deletion_job_id && !D.superseded.has(_) && (D.state.deletion_job_id && D.superseded.add(D.state.deletion_job_id), D.state.deletion_job_id = _), _ !== D.state.deletion_job_id && (g.deletion_job = void 0), Object.assign(g, D.state);
      }
      const L = x.find((_) => n(_) === n(g));
      g.deletion_job === void 0 && L?.deletion_job_id === g.deletion_job_id && (g.deletion_job = L?.deletion_job);
    }
  }, { immediate: !0 }), p = Pe("@message", (b) => {
    const x = dt(b);
    if (!x) return;
    const S = e.value.find((g) => n(g) === x.component_id);
    x.event === "component.deleted" ? (S && !r.has(x.component_id) && s?.(x.component_id), r.add(x.component_id), o.delete(x.component_id), e.value = e.value.filter((g) => n(g) !== x.component_id)) : S && d(x.component_id, { job_id: x.deletion_job_id });
  });
  return Ce(() => {
    f(), typeof p == "function" && p();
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
    const l = e, s = n, r = U();
    return _e(async () => {
      try {
        await Ne("kickside-share", { timeoutMs: 8e3 });
      } catch {
        s("failed", "The sharing dialog could not be loaded.");
        return;
      }
      const o = document.createElement("kickside-share"), d = encodeURIComponent(l.id);
      o.setAttribute(
        "config",
        JSON.stringify({
          resource_id: l.id,
          access_url: "/api/v1/component-access/grants/" + d,
          share_url: "/api/v1/component-access/share/" + d,
          title: l.title
        })
      ), o.addEventListener("close", () => s("close")), r.value?.append(o);
    }), (o, d) => (i(), u("div", {
      ref_key: "mount",
      ref: r
    }, null, 512));
  }
}), Fi = ["aria-busy"], Bi = ["aria-expanded"], Ii = ["disabled"], Ki = ["disabled"], Wi = { class: "templates" }, Ji = ["disabled", "onClick"], Hi = { class: "line spread" }, Yi = { class: "rows" }, zi = ["disabled", "onClick"], Gi = { class: "facts" }, Qi = ["aria-label", "onClick"], Xi = ["aria-label", "disabled", "onClick"], Zi = { key: 0 }, el = 50, tl = /* @__PURE__ */ F({
  __name: "Library",
  emits: ["open", "origin"],
  setup(e, { emit: n }) {
    const l = n, s = [
      { name: "Blank form", key: "blank", icon: "tabler:file-plus" },
      { name: "Contact us", key: "contact", icon: "tabler:mail" },
      { name: "Property review", key: "review", icon: "tabler:building" },
      { name: "Feedback", key: "feedback", icon: "tabler:message" }
    ], r = { provider: "kickside.forms:registry_provider", id: "kickside.forms:contact", revision: "1" }, o = U([]), d = U(!1), f = U(""), p = U(0), b = U(!1), x = U(), S = U(!1), g = U({ ...r }), { busy: D, error: L, run: _ } = Se(), h = Oi();
    async function m(M = p.value) {
      const V = h(), C = await X("list", {
        offset: M * el,
        search: f.value
      });
      V() && (p.value = M, b.value = C.more, o.value = C.forms, d.value = !0, l("origin", C.origin));
    }
    const I = () => _(() => m());
    Le(I), oe(f, (M, V, C) => {
      const Q = window.setTimeout(() => void m(0).catch((se) => L.value = se.message), 250);
      C(() => window.clearTimeout(Q));
    });
    const { acceptDeletion: Z } = Li(o, (M) => M.id, void 0, I), G = Pe("@message", (M) => {
      const V = Be(M, void 0, Ke);
      if (!V) return;
      const C = o.value.find((be) => be.id === V.component_id);
      if (!C) return void ("live_revision" in V.meta && !p.value && !f.value && I());
      const { title: Q, version: se, live_revision: ce, response_count: ve } = V.meta;
      Object.assign(C, { title: Q, version: se, live: ce, responses: ve });
    });
    Ce(() => G());
    const ne = (M) => _(async () => {
      const V = await X("get", { id: M });
      l("open", { definition: V.definition, record: V });
    }), ie = (M) => _(async () => {
      const { definition: V } = await X("resolve", { ref: M });
      l("open", { definition: { ...V, audience: "internal" } });
    }), ee = (M) => M === "contact" ? ie(r) : l("open", { definition: Vt(M) });
    async function le(M) {
      await we("Delete form", `Delete “${M.title}” with all its responses and files? This can't be undone.`, "Delete") && await _(async () => Z(M.id, await X("delete", { id: M.id })));
    }
    return (M, V) => (i(), u("main", {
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
            "aria-expanded": S.value,
            onClick: V[0] || (V[0] = (C) => S.value = !S.value)
          }, [
            k(v(q), {
              icon: "tabler:stack-2",
              "aria-hidden": "true"
            }),
            V[11] || (V[11] = W("From provider ", -1))
          ], 8, Bi),
          t("button", {
            class: "kx-btn kx-btn-primary",
            disabled: v(D),
            onClick: V[1] || (V[1] = (C) => ee("blank"))
          }, [
            k(v(q), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            }),
            V[12] || (V[12] = W("New form ", -1))
          ], 8, Ii)
        ]),
        _: 1
      }),
      v(L) ? (i(), O(qe, {
        key: 0,
        severity: "danger",
        onDismiss: V[2] || (V[2] = (C) => L.value = "")
      }, {
        default: E(() => [
          W(w(v(L)), 1)
        ]),
        _: 1
      })) : $("", !0),
      S.value ? (i(), u("form", {
        key: 1,
        class: "import",
        onSubmit: V[6] || (V[6] = de((C) => ie(g.value), ["prevent"]))
      }, [
        k(B, { label: "Provider binding" }, {
          default: E(() => [
            J(t("input", {
              "onUpdate:modelValue": V[3] || (V[3] = (C) => g.value.provider = C),
              class: "kx-textinput",
              required: ""
            }, null, 512), [
              [
                Y,
                g.value.provider,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          _: 1
        }),
        k(B, { label: "Definition ID" }, {
          default: E(() => [
            J(t("input", {
              "onUpdate:modelValue": V[4] || (V[4] = (C) => g.value.id = C),
              class: "kx-textinput",
              required: ""
            }, null, 512), [
              [
                Y,
                g.value.id,
                void 0,
                { trim: !0 }
              ]
            ])
          ]),
          _: 1
        }),
        k(B, { label: "Revision" }, {
          default: E(() => [
            J(t("input", {
              "onUpdate:modelValue": V[5] || (V[5] = (C) => g.value.revision = C),
              class: "kx-textinput",
              required: ""
            }, null, 512), [
              [
                Y,
                g.value.revision,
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
        }, "Use definition", 8, Ki)
      ], 32)) : $("", !0),
      V[14] || (V[14] = t("h2", null, "Start with a template", -1)),
      t("div", Wi, [
        (i(), u(P, null, T(s, (C) => t("button", {
          key: C.key,
          class: "tile",
          disabled: v(D),
          onClick: (Q) => ee(C.key)
        }, [
          k(v(q), {
            icon: C.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          t("strong", null, w(C.name), 1)
        ], 8, Ji)), 64))
      ]),
      t("div", Hi, [
        V[13] || (V[13] = t("h2", null, "Your forms", -1)),
        k(Pi, {
          modelValue: f.value,
          "onUpdate:modelValue": V[7] || (V[7] = (C) => f.value = C),
          class: "kx-search-bar",
          placeholder: "Search forms"
        }, null, 8, ["modelValue"])
      ]),
      t("div", Yi, [
        (i(!0), u(P, null, T(o.value, (C) => (i(), u("div", {
          key: C.id,
          class: "row"
        }, [
          t("button", {
            class: "name",
            disabled: v(D) || !!C.deleting_at,
            onClick: (Q) => ne(C.id)
          }, [
            t("strong", null, w(C.title), 1),
            t("span", Gi, [
              k(Ui, {
                severity: C.live ? "success" : "secondary"
              }, {
                default: E(() => [
                  W(w(C.live ? "Live · v" + C.live : "Draft"), 1)
                ]),
                _: 2
              }, 1032, ["severity"]),
              t("span", null, w(C.responses) + " " + w(C.responses === 1 ? "response" : "responses"), 1),
              t("span", null, "Changed " + w(v(We)(C.changed)), 1)
            ])
          ], 8, zi),
          C.deleting_at ? (i(), O(Si, {
            key: 0,
            state: C,
            onRetry: (Q) => le(C)
          }, null, 8, ["state", "onRetry"])) : (i(), u(P, { key: 1 }, [
            C.access & v(St) ? (i(), u("button", {
              key: 0,
              class: "kx-iconbtn lg",
              title: "Share",
              "aria-label": "Share " + C.title,
              onClick: (Q) => x.value = C
            }, [
              k(v(q), {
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
              onClick: (Q) => le(C)
            }, [
              k(v(q), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              })
            ], 8, Xi)) : $("", !0)
          ], 64))
        ]))), 128)),
        o.value.length ? $("", !0) : (i(), u("p", Zi, w(d.value ? f.value ? "No matching forms." : "Forms you create or that are shared with you appear here." : "Loading forms…"), 1))
      ]),
      k($e, {
        label: "Forms",
        page: p.value,
        busy: v(D),
        more: b.value,
        onChange: V[8] || (V[8] = (C) => v(_)(() => m(C)))
      }, null, 8, ["page", "busy", "more"]),
      x.value ? (i(), O(Ti, {
        id: x.value.id,
        key: x.value.id,
        title: x.value.title,
        onClose: V[9] || (V[9] = (C) => x.value = void 0),
        onFailed: V[10] || (V[10] = (C) => {
          x.value = void 0, L.value = C;
        })
      }, null, 8, ["id", "title"])) : $("", !0)
    ], 8, Fi));
  }
}), nl = /* @__PURE__ */ F({
  __name: "App",
  setup(e) {
    const n = Xe(), l = U(""), s = U(!1), r = Ye();
    function o(f) {
      s.value = f, r("dirty-change", { dirty: f });
    }
    function d(f) {
      s.value && f.preventDefault();
    }
    return _e(() => window.addEventListener("beforeunload", d)), Ce(() => window.removeEventListener("beforeunload", d)), (f, p) => n.value ? (i(), O(_i, {
      key: 0,
      opened: n.value,
      origin: l.value,
      onDirty: o,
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
