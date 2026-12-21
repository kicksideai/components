import { defineComponent as Ce, ref as O, computed as I, openBlock as i, createElementBlock as s, Fragment as U, renderList as Q, createBlock as D, unref as e, withCtx as X, createElementVNode as g, toDisplayString as C, createCommentVNode as k, useId as Ve, watch as fe, nextTick as Me, createVNode as w, isRef as nt, resolveDynamicComponent as Ut, normalizeClass as je, createTextVNode as le, onMounted as jt, withModifiers as Re, createSlots as Wt, shallowRef as de, shallowReactive as Ht, onScopeDispose as Gt, withKeys as st, normalizeStyle as Jt, mergeProps as Te, normalizeProps as Xt, guardReactiveProps as Zt, renderSlot as Yt } from "vue";
import { Icon as _ } from "@iconify/vue";
import { api as Qt, host as _t } from "@wippy-fe/proxy";
import { _ as ea } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import { d as We, _ as kt, e as ta, r as aa, u as $e, a as se, i as Ee, w as pt, q as He, t as ne, g as ia, h as ht, j as la, k as na, l as Be, m as Ke, s as we, c as sa, n as he, o as oa, v as ot, x as ra, y as ua, z as da, A as ca, B as rt, C as ut, D as dt, E as va, K as ma, F as fa, p as ya, b as ba, G as ct } from "./kanban-page-SfQrORnC.js";
import P from "primevue/button";
import ka from "primevue/popover";
import { _ as pa } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
import { _ as gt, a as wt, e as Ne, r as Se, b as vt } from "./FieldControl.vue_vue_type_script_setup_true_lang-DmuAU190.js";
import $t from "primevue/tag";
import mt from "primevue/select";
const ha = {
  key: 0,
  class: "issue-field-values"
}, ga = { dir: "auto" }, wa = {
  key: 3,
  class: "issue-field-value",
  dir: "auto"
}, ze = /* @__PURE__ */ Ce({
  __name: "FieldDisplay",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    name: { type: Function },
    marks: { type: Boolean }
  },
  setup(t) {
    const f = t, o = O(!1), l = I(() => Array.isArray(f.value) ? f.value.slice(0, o.value ? void 0 : 4) : []), p = I(() => f.marks && !Array.isArray(f.value) ? We(f.value) : void 0), v = I(() => Array.isArray(f.value) ? f.value.length - 4 : 0);
    function $(b) {
      if (b == null || b === "") return "—";
      const h = We(b);
      if (h) return f.name?.(h) ?? (h.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof b == "object") return "Referenced item";
      if (typeof b == "boolean") return b ? "Yes" : "No";
      const m = f.field?.options?.find((x) => x.id === b);
      if (m) return m.label ?? m.id;
      if (f.field?.form === "time" && typeof b == "string") {
        const x = new Date(/^\d{4}-\d{2}-\d{2}$/.test(b) ? b + "T00:00:00" : b);
        if (!Number.isNaN(x.valueOf())) return x.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
      }
      return String(b);
    }
    return (b, h) => Array.isArray(t.value) && t.value.length ? (i(), s("span", ha, [
      (i(!0), s(U, null, Q(l.value, (m, x) => (i(), D(e($t), {
        key: x,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: X(() => [
          g("span", ga, C($(m)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      v.value > 0 ? (i(), D(e(P), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: o.value ? "Show fewer" : "Show " + v.value + " more",
        "aria-label": (o.value ? "Show fewer " : "Show " + v.value + " more ") + (t.field?.title ?? "values"),
        "aria-expanded": o.value,
        onClick: h[0] || (h[0] = (m) => o.value = !o.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : k("", !0)
    ])) : p.value ? (i(), D(kt, {
      key: 1,
      id: p.value.id,
      name: $(p.value),
      text: ""
    }, null, 8, ["id", "name"])) : t.marks && t.field?.code === "priority" && typeof t.value == "string" && t.value ? (i(), D(ta, {
      key: 2,
      priority: t.value,
      label: $(t.value),
      text: ""
    }, null, 8, ["priority", "label"])) : (i(), s("span", wa, C($(Array.isArray(t.value) ? void 0 : t.value)), 1));
  }
}), $a = {
  key: 0,
  class: "kanban-issue-form-actions"
}, Ca = {
  key: 1,
  class: "kanban-rich-field"
}, xa = ["aria-disabled"], Sa = {
  key: 2,
  class: "kanban-rich-empty"
}, za = ["aria-label", "title", "aria-disabled"], Ra = ["aria-label", "aria-disabled"], Pa = ["id"], Ia = ["id"], Aa = {
  key: 3,
  class: "kanban-inline-static"
}, Oe = /* @__PURE__ */ Ce({
  __name: "IssueField",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    editable: { type: Boolean },
    editing: { type: Boolean },
    saving: { type: Boolean },
    heading: {},
    board: {},
    work: {},
    name: { type: Function }
  },
  emits: ["edit", "commit", "cancel", "input"],
  setup(t, { emit: f }) {
    const o = t, l = f, p = O(), v = O(), $ = O(), b = Ve(), h = I(() => Array.isArray(o.value) && o.value.length > 4), m = I(() => aa.includes(o.field.code)), x = I(() => typeof o.value == "string" ? o.value : "");
    let z = !1;
    fe(() => o.editing, async (S) => {
      await Me(), S ? $.value?.focus() : z && v.value?.focus({ preventScroll: !0 }), z = !1;
    });
    function H(S) {
      S.relatedTarget instanceof Node && p.value?.contains(S.relatedTarget) || Me(() => {
        o.editing && l("commit");
      });
    }
    function j(S) {
      if (!o.saving) {
        if (S.key === "Escape") {
          S.preventDefault(), S.stopPropagation(), z = !0, l("cancel");
          return;
        }
        S.key !== "Enter" || S.shiftKey || S.isComposing || !(S.target instanceof Element) || S.target.closest("button, wc-principal-picker") || m.value && !S.metaKey && !S.ctrlKey || (S.target instanceof HTMLTextAreaElement && S.preventDefault(), Me(() => {
          !o.editing || p.value?.querySelector('[aria-expanded="true"]') || (z = !0, l("commit"));
        }));
      }
    }
    return (S, R) => t.editing ? (i(), s("div", {
      key: 0,
      ref_key: "editor",
      ref: p,
      class: "kanban-inline-editor",
      onFocusout: H,
      onKeydownCapture: j
    }, [
      w(gt, {
        ref_key: "control",
        ref: $,
        field: t.field,
        "model-value": t.value,
        board: t.board,
        work: t.work,
        inline: "",
        disabled: t.saving,
        "onUpdate:modelValue": R[0] || (R[0] = (c) => l("input", c))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      m.value ? (i(), s("div", $a, [
        w(e(P), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: t.saving,
          onClick: R[1] || (R[1] = (c) => {
            nt(z) ? z.value = !0 : z = !0, l("cancel");
          })
        }, null, 8, ["disabled"]),
        w(e(P), {
          type: "button",
          label: "Save",
          size: "small",
          loading: t.saving,
          onClick: R[2] || (R[2] = (c) => {
            nt(z) ? z.value = !0 : z = !0, l("commit");
          })
        }, null, 8, ["loading"])
      ])) : k("", !0)
    ], 544)) : m.value && t.heading === void 0 ? (i(), s("div", Ca, [
      x.value ? (i(), D(wt, {
        key: 0,
        source: x.value,
        collapsible: t.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : t.editable ? (i(), s("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": t.saving || void 0,
        onClick: R[3] || (R[3] = (c) => !t.saving && l("edit"))
      }, "Add " + C(t.field.title.toLowerCase()) + "…", 9, xa)) : (i(), s("p", Sa, "No " + C(t.field.title.toLowerCase()) + ".", 1)),
      t.editable && x.value ? (i(), s("button", {
        key: 3,
        ref_key: "trigger",
        ref: v,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: R[4] || (R[4] = (c) => !t.saving && l("edit"))
      }, [
        w(e(_), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, za)) : k("", !0)
    ])) : (i(), D(Ut(t.heading !== void 0 ? "h2" : "div"), {
      key: 2,
      class: je({ "kanban-issue-title kx-title": t.heading !== void 0 }),
      "aria-labelledby": t.heading !== void 0 ? e(b) : void 0
    }, {
      default: X(() => [
        t.editable && h.value ? (i(), D(ze, {
          key: 0,
          field: t.field,
          value: t.value,
          name: t.name
        }, null, 8, ["field", "value", "name"])) : k("", !0),
        t.editable ? (i(), s("button", {
          key: 1,
          ref_key: "trigger",
          ref: v,
          type: "button",
          class: "kanban-inline-value kx-focus-outline",
          "aria-label": "Edit " + t.field.title,
          "aria-disabled": t.saving || void 0,
          onClick: R[5] || (R[5] = (c) => !t.saving && l("edit"))
        }, [
          t.heading !== void 0 ? (i(), s("span", {
            key: 0,
            id: e(b),
            dir: "auto"
          }, C(t.heading), 9, Pa)) : h.value ? (i(), D(e(_), {
            key: 1,
            icon: "tabler:pencil",
            "aria-hidden": "true"
          })) : (i(), D(ze, {
            key: 2,
            field: t.field,
            value: t.value,
            name: t.name,
            marks: ""
          }, null, 8, ["field", "value", "name"]))
        ], 8, Ra)) : t.heading !== void 0 ? (i(), s("span", {
          key: 2,
          id: e(b),
          dir: "auto"
        }, C(t.heading), 9, Ia)) : (i(), s("span", Aa, [
          w(ze, {
            field: t.field,
            value: t.value,
            name: t.name,
            marks: ""
          }, null, 8, ["field", "value", "name"])
        ]))
      ]),
      _: 1
    }, 8, ["class", "aria-labelledby"]));
  }
});
let qe;
async function La() {
  const { data: t } = await Qt.get("/api/v1/user/me");
  return t.user?.id;
}
function Ct() {
  const t = qe ?? La();
  return qe = t, t.catch(() => {
    qe === t && (qe = void 0);
  }), t;
}
const Da = {
  passed: { label: "Passed", severity: "success" },
  failed: { label: "Failed", severity: "danger" },
  canceled: { label: "Canceled", severity: "secondary" }
};
function ft(t) {
  return t.outcome ? Da[t.outcome] ?? { label: t.outcome.replace(/_/g, " "), severity: "secondary" } : t.retry_at ? { label: "Retry scheduled", severity: "warn" } : { label: "Running", severity: "info" };
}
function Oa(t) {
  if (typeof t == "string")
    try {
      const f = new URL(t);
      return f.protocol === "https:" || f.protocol === "http:" ? f.href : void 0;
    } catch {
      return;
    }
}
function qa(t) {
  const f = t.replace(/[_-]+/g, " ").trim();
  return f ? f[0].toUpperCase() + f.slice(1) : t;
}
function yt(t) {
  return Object.entries(t.outputs ?? {}).map(([f, o]) => ({
    key: qa(f),
    text: typeof o == "string" ? o : JSON.stringify(o),
    href: Oa(o)
  }));
}
function Ma(t, f) {
  const o = t.item_types.find((l) => l.id === f)?.process;
  return t.processes.some((l) => l.id === o && l.states.some((p) => p.kind === "automated"));
}
const Na = { class: "issue-runs" }, Ea = {
  key: 0,
  role: "status",
  class: "kanban-issue-pending"
}, Ba = {
  key: 1,
  role: "alert"
}, Ka = {
  key: 2,
  class: "kanban-rich-empty"
}, Va = {
  key: 3,
  class: "issue-stream-list issue-run-list"
}, Fa = { class: "issue-run-head" }, Ta = ["title"], Ua = ["datetime", "title"], ja = {
  key: 0,
  class: "issue-run-outputs"
}, Wa = ["title"], Ha = ["href"], Ga = /* @__PURE__ */ Ce({
  __name: "IssueRuns",
  props: {
    work: {},
    board: {},
    item: {},
    schema: {},
    sequence: {}
  },
  emits: ["denied"],
  setup(t, { emit: f }) {
    const o = t, l = f, p = O(Date.now()), v = $e(async (b) => {
      const h = await o.work.boardRead(
        o.board,
        "list_stage_runs",
        { item: { id: o.item.id }, limit: Ee, after: b }
      );
      return { rows: pt(h.stage_runs), after: h.after };
    }, (b) => b.visit + ":" + b.attempt, (b) => l("denied", b)), $ = I(() => new Map(o.schema.processes.flatMap((b) => b.states.map((h) => [h.id, h.name]))));
    return fe([() => o.item.id, () => o.sequence], ([b], [h]) => {
      p.value = Date.now(), b !== h && v.reset(), v.load();
    }, { immediate: !0 }), (b, h) => (i(), s("div", Na, [
      e(v).pending.value && !e(v).loaded.value ? (i(), s("p", Ea, "Loading runs…")) : k("", !0),
      e(v).error.value ? (i(), s("div", Ba, [
        le(C(e(se)(e(v).error.value).message) + " ", 1),
        w(e(P), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: h[0] || (h[0] = (m) => e(v).retry())
        })
      ])) : e(v).loaded.value && !e(v).rows.value.length ? (i(), s("p", Ka, "No runs yet.")) : k("", !0),
      e(v).rows.value.length ? (i(), s("ol", Va, [
        (i(!0), s(U, null, Q(e(v).rows.value, (m) => (i(), s("li", {
          key: m.visit + ":" + m.attempt,
          class: "issue-run"
        }, [
          g("div", Fa, [
            g("span", {
              class: "issue-run-title",
              title: ($.value.get(m.state) ?? m.state) + ", attempt " + m.attempt
            }, C($.value.get(m.state) ?? m.state) + " · Attempt " + C(m.attempt), 9, Ta),
            w(e($t), {
              value: e(ft)(m).label,
              severity: e(ft)(m).severity
            }, null, 8, ["value", "severity"]),
            g("time", {
              datetime: m.finished_at ?? m.started_at,
              title: e(Ne)(m.finished_at ?? m.started_at)
            }, C(e(Se)(m.finished_at ?? m.started_at, p.value)), 9, Ua)
          ]),
          e(yt)(m).length ? (i(), s("dl", ja, [
            (i(!0), s(U, null, Q(e(yt)(m), (x) => (i(), s(U, {
              key: x.key
            }, [
              g("dt", null, C(x.key), 1),
              g("dd", {
                title: x.text
              }, [
                x.href ? (i(), s("a", {
                  key: 0,
                  href: x.href,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, C(x.text), 9, Ha)) : (i(), s(U, { key: 1 }, [
                  le(C(x.text), 1)
                ], 64))
              ], 8, Wa)
            ], 64))), 128))
          ])) : k("", !0)
        ]))), 128))
      ])) : k("", !0),
      e(v).after.value ? (i(), D(e(P), {
        key: 4,
        text: "",
        label: "Load more runs",
        size: "small",
        loading: e(v).pending.value,
        onClick: h[1] || (h[1] = (m) => e(v).load(!0))
      }, null, 8, ["loading"])) : k("", !0)
    ]));
  }
});
function Ja(t, f, o, l) {
  return l.map((p) => {
    const v = "item" in p.source && p.source.board === f && p.source.item === o, $ = t.relation_types.find((h) => h.id === p.type), b = v ? p.target : p.source;
    return {
      type: p.type,
      outward: v,
      label: (v ? $?.outward : $?.inward) ?? p.type,
      ..."item" in b ? { item: b.item, board: b.board } : {}
    };
  });
}
async function Xa(t, f, o) {
  const l = [...new Set(o.filter(($) => $.item && $.board === f).map(($) => $.item))];
  if (!l.length) return o;
  const p = await He(t, f, { where: { field: "id", op: "in", value: l }, limit: l.length }), v = new Map(p.rows.map(($) => [$.id, $]));
  return o.map(($) => $.item && $.board === f ? { ...$, peer: v.get($.item) } : $);
}
function Za(t, f) {
  const o = t.processes.find((p) => p.id === t.item_types.find((v) => v.id === f.type)?.process);
  return (typeof f.state == "string" ? [f.state] : Object.values(f.state)).some((p) => !["completed", "canceled"].includes(o?.states.find((v) => v.id === p)?.category ?? ""));
}
function Ya(t, f) {
  return f.filter((o) => o.type === "blocks" && !o.outward && o.peer && Za(t, o.peer));
}
function Qa(t) {
  return t.relation_types.flatMap(({ id: f, outward: o, inward: l, symmetric: p }) => [
    ...p ? [] : [{ id: f + ":inward", type: f, outward: !1, label: l }],
    { id: f + ":outward", type: f, outward: !0, label: o }
  ]);
}
function _a(t, f, o) {
  const [l, p] = f.outward ? [t, o] : [o, t];
  return { op: "link", item: l, type: f.type, target: { item: p } };
}
function bt(t, f, o) {
  if (o.item) {
    if (o.outward) return { op: "unlink", item: f, type: o.type, target: { item: o.item, board: o.board } };
    if (o.board === t) return { op: "unlink", item: o.item, type: o.type, target: { item: f } };
  }
}
const ei = { class: "issue-link-actions" }, ti = /* @__PURE__ */ Ce({
  __name: "LinkIssue",
  props: {
    work: {},
    board: {},
    schema: {},
    item: {},
    linked: {},
    locked: { type: Boolean },
    relation: {}
  },
  emits: ["link", "cancel"],
  setup(t, { emit: f }) {
    const o = t, l = f, p = Ve(), v = I(() => Qa(o.schema)), $ = O(o.relation ?? v.value[0]?.id), b = I(() => v.value.find((S) => S.id === $.value)), h = O(), m = $e((S) => He(o.work, o.board, {
      order: [{ field: "rank", dir: "asc" }],
      limit: Ee,
      after: S
    }), (S) => S.id), x = O(), z = I(() => {
      const S = new Set(o.linked.filter((c) => c.type === b.value?.type && c.outward === b.value.outward).map((c) => c.item));
      return (x.value && !m.rows.value.some((c) => c.id === x.value.id) ? [x.value, ...m.rows.value] : m.rows.value).filter((c) => c.id !== o.item && !S.has(c.id)).map((c) => ({ id: c.id, label: c.key + " " + ne(c) }));
    });
    fe(z, (S) => {
      h.value && !S.some((R) => R.id === h.value) && (h.value = void 0);
    }), jt(() => {
      m.load();
    });
    async function H(S) {
      const R = S.trim().toUpperCase();
      !/^[A-Z][A-Z0-9]*-\d+$/.test(R) || m.rows.value.some((c) => c.key === R) || (x.value = await ia(o.work, o.board, R).then((c) => c.item, () => {
      }));
    }
    function j() {
      b.value && h.value && !o.locked && l("link", _a(o.item, b.value, h.value));
    }
    return (S, R) => (i(), s("form", {
      class: "issue-link-form",
      "aria-label": "Link an issue",
      onSubmit: Re(j, ["prevent"])
    }, [
      w(e(mt), {
        modelValue: $.value,
        "onUpdate:modelValue": R[0] || (R[0] = (c) => $.value = c),
        "input-id": e(p) + "-relation",
        "aria-label": "Relationship",
        options: v.value,
        "option-label": "label",
        "option-value": "id",
        size: "small",
        disabled: t.locked,
        class: "issue-field-select"
      }, null, 8, ["modelValue", "input-id", "options", "disabled"]),
      w(e(mt), {
        modelValue: h.value,
        "onUpdate:modelValue": R[2] || (R[2] = (c) => h.value = c),
        "input-id": e(p) + "-issue",
        "aria-label": "Issue",
        options: z.value,
        "option-label": "label",
        "option-value": "id",
        filter: "",
        size: "small",
        placeholder: "Choose an issue",
        "filter-placeholder": "Title or key",
        loading: e(m).pending.value,
        disabled: t.locked,
        class: "issue-field-select",
        "empty-message": "No other issues",
        "empty-filter-message": "No match. Type a full key to find any issue.",
        onFilter: R[3] || (R[3] = (c) => H(c.value))
      }, Wt({ _: 2 }, [
        e(m).after.value || e(m).error.value ? {
          name: "footer",
          fn: X(() => [
            w(e(P), {
              type: "button",
              size: "small",
              text: "",
              loading: e(m).pending.value,
              label: e(m).error.value ? e(se)(e(m).error.value).message + " Retry" : "Load more issues",
              onClick: R[1] || (R[1] = Re((c) => e(m).error.value ? e(m).retry() : e(m).load(!0), ["stop"]))
            }, null, 8, ["loading", "label"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["modelValue", "input-id", "options", "loading", "disabled"]),
      g("div", ei, [
        w(e(P), {
          type: "button",
          label: "Cancel",
          size: "small",
          text: "",
          severity: "secondary",
          disabled: t.locked,
          onClick: R[4] || (R[4] = (c) => l("cancel"))
        }, null, 8, ["disabled"]),
        w(e(P), {
          type: "submit",
          label: "Link",
          size: "small",
          disabled: t.locked || !h.value || !b.value
        }, null, 8, ["disabled"])
      ])
    ], 32));
  }
}), ai = {
  class: "issue-streams",
  "aria-label": "Issue activity"
}, ii = ["id"], li = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, ni = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, si = {
  key: 2,
  role: "alert"
}, oi = {
  key: 3,
  role: "alert"
}, ri = {
  key: 4,
  class: "kanban-rich-empty"
}, ui = {
  key: 5,
  class: "issue-timeline"
}, di = { class: "issue-comment-card" }, ci = { class: "issue-comment-head" }, vi = ["datetime", "title"], mi = ["title"], fi = {
  key: 1,
  class: "issue-comment-actions"
}, yi = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, bi = { class: "issue-event-text" }, ki = ["datetime", "title"], pi = ["id"], hi = {
  key: 0,
  role: "status"
}, gi = {
  key: 1,
  role: "alert"
}, wi = { key: 2 }, $i = {
  key: 3,
  class: "issue-stream-list"
}, Ci = ["href", "onClick"], xi = { class: "issue-section-head" }, Si = {
  key: 6,
  role: "status"
}, zi = {
  key: 7,
  role: "alert"
}, Ri = { key: 8 }, Pi = {
  key: 9,
  class: "issue-stream-list"
}, Ii = { class: "issue-link-relation" }, Ai = ["href", "title", "aria-label", "onClick"], Li = {
  key: 1,
  class: "issue-link-hidden"
}, Di = { key: 2 }, Oi = ["id"], qi = /* @__PURE__ */ Ce({
  __name: "IssueStreams",
  props: {
    work: {},
    board: {},
    item: {},
    schema: {},
    writable: { type: Boolean },
    locked: { type: Boolean },
    sequence: {},
    submit: { type: Function },
    links: {}
  },
  emits: ["open", "denied"],
  setup(t, { expose: f, emit: o }) {
    const l = t, p = o, v = Ve(), $ = I(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...Ma(l.schema, l.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), b = O("activity"), h = O(), m = O(""), x = de([]), z = O("all"), H = O(), j = O(), S = O(""), R = de([]), c = O(Date.now());
    Ct().then((y) => {
      H.value = y;
    }, () => {
    });
    const V = () => ({ item: { id: l.item.id }, limit: Ee }), J = (y) => p("denied", y), M = $e(async (y) => {
      const r = await l.work.boardRead(l.board, "list_comments", { ...V(), after: y });
      return { rows: r.comments, after: r.after };
    }, (y) => y.id, J), K = $e(async (y) => {
      const r = await l.work.boardRead(l.board, "list_history", { ...V(), before: y });
      return { rows: r.entries, after: r.next };
    }, (y) => y.seq + ":" + y.n, J), N = $e((y) => He(l.work, l.board, {
      where: { field: "parent", op: "eq", value: l.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Ee,
      after: y
    }), (y) => y.id, J), ee = ht(() => [
      ...M.rows.value.map((y) => y.author),
      ...K.rows.value.map((y) => y.actor)
    ]), W = I(() => l.links), B = I(() => W.value.rows.value);
    function T(y) {
      te("relationships"), h.value = y ?? "";
    }
    f({ openLinkForm: T });
    function A(y) {
      const r = bt(l.board, l.item.id, y);
      r && l.submit([r]);
    }
    function te(y, r = !1) {
      b.value = y;
      const n = (q) => {
        (r || !q.loaded.value && !q.pending.value) && q.load();
      };
      y === "activity" && (n(M), n(K)), y === "relationships" && n(N);
    }
    fe(() => l.item.id, () => {
      for (const y of [M, K, N]) y.reset();
      h.value = void 0, m.value = "", x.value = [], j.value = void 0, te("activity");
    }, { immediate: !0 }), fe(() => l.sequence, () => {
      c.value = Date.now(), te(b.value, !0);
    });
    async function Pe() {
      const y = m.value.trim();
      if (l.locked || !l.writable || !y) return;
      const r = y.includes("@") ? x.value : [];
      await l.submit([{ op: "comment", item: l.item.id, body: y, ...r.length ? { mentions: r } : {} }], () => {
        m.value = "", x.value = [], M.load();
      });
    }
    const oe = I(() => {
      const y = [];
      if (z.value !== "history")
        for (const r of M.rows.value) y.push({ kind: "comment", at: r.created_at, key: "c" + r.id, comment: r });
      if (z.value !== "comments")
        for (const r of la(l.schema, l.item, K.rows.value))
          y.push({ kind: "history", at: r.entry.at, key: "h" + r.entry.seq + ":" + r.entry.n, ...r });
      return y.sort((r, n) => r.at.localeCompare(n.at));
    });
    function re(y) {
      j.value = y.id, S.value = y.body, R.value = y.mentions ?? [];
    }
    async function xe(y) {
      const r = S.value.trim();
      l.locked || !r || await l.submit([{ op: "comment", item: l.item.id, comment: y.id, body: r, mentions: R.value }], () => {
        j.value = void 0, M.load();
      });
    }
    const ce = O();
    async function Ie(y) {
      l.locked || await l.submit([{ op: "comment", item: l.item.id, comment: y.id, delete: !0 }], () => {
        ce.value = void 0, M.load();
      });
    }
    function ve(y, r, n = l.board) {
      y.ctrlKey || y.metaKey || y.shiftKey || y.altKey || (y.preventDefault(), l.locked || p("open", r, n));
    }
    function ye({ entry: y, field: r }) {
      return y.kind === "state" ? "Changed status" : y.field ? "Changed " + (r?.title ?? y.field) : y.kind === "approval.recorded" ? "Recorded an approval" : y.kind === "created" ? "Created the issue" : y.kind.replace(/[._]/g, " ");
    }
    return (y, r) => (i(), s("section", ai, [
      w(na, {
        value: b.value,
        label: "Issue sections",
        items: $.value.map((n) => ({ ...n, controls: e(v) + "-" + n.value })),
        "onUpdate:value": te
      }, null, 8, ["value", "items"]),
      b.value === "activity" ? (i(), s("div", {
        key: 0,
        id: e(v) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        g("div", li, [
          (i(), s(U, null, Q(["all", "comments", "history"], (n) => w(e(P), {
            key: n,
            type: "button",
            text: "",
            size: "small",
            severity: "secondary",
            label: n === "all" ? "All" : n === "comments" ? "Comments" : "History",
            "aria-pressed": z.value === n,
            onClick: (q) => z.value = n
          }, null, 8, ["label", "aria-pressed", "onClick"])), 64))
        ]),
        z.value !== "comments" && e(K).after.value ? (i(), D(e(P), {
          key: 0,
          text: "",
          size: "small",
          label: "Show earlier activity",
          loading: e(K).pending.value,
          onClick: r[0] || (r[0] = (n) => e(K).load(!0))
        }, null, 8, ["loading"])) : k("", !0),
        e(M).pending.value && !e(M).loaded.value || e(K).pending.value && !e(K).loaded.value ? (i(), s("p", ni, "Loading activity…")) : k("", !0),
        e(M).error.value ? (i(), s("div", si, [
          le(C(e(se)(e(M).error.value).message) + " ", 1),
          w(e(P), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: r[1] || (r[1] = (n) => e(M).retry())
          })
        ])) : k("", !0),
        e(K).error.value ? (i(), s("div", oi, [
          le(C(e(se)(e(K).error.value).message) + " ", 1),
          w(e(P), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: r[2] || (r[2] = (n) => e(K).retry())
          })
        ])) : e(M).loaded.value && e(K).loaded.value && !oe.value.length ? (i(), s("p", ri, C(z.value === "history" ? "No history yet." : "No comments yet."), 1)) : k("", !0),
        oe.value.length ? (i(), s("ol", ui, [
          (i(!0), s(U, null, Q(oe.value, (n) => (i(), s("li", {
            key: n.key,
            class: je(n.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            n.kind === "comment" ? (i(), s(U, { key: 0 }, [
              w(kt, {
                id: n.comment.author,
                name: e(ee)(n.comment.author)
              }, null, 8, ["id", "name"]),
              g("div", di, [
                g("div", ci, [
                  g("strong", null, C(e(ee)(n.comment.author) ?? "Person unavailable"), 1),
                  g("time", {
                    datetime: n.comment.created_at,
                    title: e(Ne)(n.comment.created_at)
                  }, C(e(Se)(n.comment.created_at, c.value)), 9, vi),
                  n.comment.edited_at ? (i(), s("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(Ne)(n.comment.edited_at)
                  }, "edited", 8, mi)) : k("", !0),
                  t.writable && H.value === n.comment.author && j.value !== n.comment.id ? (i(), s("span", fi, [
                    w(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Edit",
                      "aria-label": "Edit comment from " + e(Se)(n.comment.created_at, c.value),
                      disabled: t.locked,
                      onClick: (q) => re(n.comment)
                    }, null, 8, ["aria-label", "disabled", "onClick"]),
                    w(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Delete",
                      "aria-label": "Delete comment from " + e(Se)(n.comment.created_at, c.value),
                      disabled: t.locked,
                      onClick: (q) => ce.value = n.comment.id
                    }, null, 8, ["aria-label", "disabled", "onClick"])
                  ])) : k("", !0)
                ]),
                ce.value === n.comment.id ? (i(), s("div", yi, [
                  r[19] || (r[19] = g("span", null, "Delete this comment?", -1)),
                  w(e(P), {
                    type: "button",
                    size: "small",
                    severity: "danger",
                    label: "Delete comment",
                    disabled: t.locked,
                    onClick: (q) => Ie(n.comment)
                  }, null, 8, ["disabled", "onClick"]),
                  w(e(P), {
                    type: "button",
                    size: "small",
                    text: "",
                    severity: "secondary",
                    label: "Keep",
                    onClick: r[3] || (r[3] = (q) => ce.value = void 0)
                  })
                ])) : k("", !0),
                j.value === n.comment.id ? (i(), D(vt, {
                  key: 1,
                  modelValue: S.value,
                  "onUpdate:modelValue": r[5] || (r[5] = (q) => S.value = q),
                  mentions: R.value,
                  "onUpdate:mentions": r[6] || (r[6] = (q) => R.value = q),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: t.locked,
                  onSubmit: (q) => xe(n.comment),
                  onCancel: r[7] || (r[7] = (q) => j.value = void 0)
                }, {
                  actions: X(() => [
                    w(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: r[4] || (r[4] = (q) => j.value = void 0)
                    }),
                    w(e(P), {
                      type: "button",
                      size: "small",
                      label: "Save",
                      disabled: t.locked || !S.value.trim(),
                      onClick: (q) => xe(n.comment)
                    }, null, 8, ["disabled", "onClick"])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (i(), D(wt, {
                  key: 2,
                  source: n.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (i(), s(U, { key: 1 }, [
              r[21] || (r[21] = g("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              g("span", bi, [
                g("strong", null, C(e(ee)(n.entry.actor) ?? "Person unavailable"), 1),
                le(" " + C(ye(n).charAt(0).toLowerCase() + ye(n).slice(1)) + " ", 1),
                n.entry.kind !== "created" && (n.entry.before != null || n.entry.after != null) ? (i(), s(U, { key: 0 }, [
                  w(ze, {
                    field: n.field,
                    value: n.entry.before,
                    name: e(ee)
                  }, null, 8, ["field", "value", "name"]),
                  r[20] || (r[20] = g("span", { "aria-label": "changed to" }, "→", -1)),
                  w(ze, {
                    field: n.field,
                    value: n.entry.after,
                    name: e(ee)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : k("", !0),
                g("time", {
                  datetime: n.entry.at,
                  title: e(Ne)(n.entry.at)
                }, C(e(Se)(n.entry.at, c.value)), 9, ki)
              ])
            ], 64))
          ], 2))), 128))
        ])) : k("", !0),
        z.value !== "history" && e(M).after.value ? (i(), D(e(P), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(M).pending.value,
          onClick: r[8] || (r[8] = (n) => e(M).load(!0))
        }, null, 8, ["loading"])) : k("", !0),
        t.writable && z.value !== "history" ? (i(), s("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Re(Pe, ["prevent"])
        }, [
          w(vt, {
            modelValue: m.value,
            "onUpdate:modelValue": r[9] || (r[9] = (n) => m.value = n),
            mentions: x.value,
            "onUpdate:mentions": r[10] || (r[10] = (n) => x.value = n),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: t.locked,
            onSubmit: Pe,
            onCancel: r[11] || (r[11] = (n) => m.value = "")
          }, {
            actions: X(() => [
              w(e(P), {
                type: "submit",
                label: "Comment",
                "aria-label": "Post comment",
                size: "small",
                disabled: t.locked || !m.value.trim()
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["modelValue", "mentions", "disabled"])
        ], 32)) : k("", !0)
      ], 8, ii)) : b.value === "relationships" ? (i(), s("div", {
        key: 1,
        id: e(v) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        r[23] || (r[23] = g("h3", null, "Child issues", -1)),
        e(N).pending.value && !e(N).loaded.value ? (i(), s("p", hi, "Loading child issues…")) : k("", !0),
        e(N).error.value ? (i(), s("div", gi, [
          le(C(e(se)(e(N).error.value).message) + " ", 1),
          w(e(P), {
            text: "",
            size: "small",
            label: "Retry child issues",
            onClick: r[12] || (r[12] = (n) => e(N).retry())
          })
        ])) : e(N).loaded.value && !e(N).rows.value.length ? (i(), s("p", wi, "No child issues.")) : k("", !0),
        e(N).rows.value.length ? (i(), s("ul", $i, [
          (i(!0), s(U, null, Q(e(N).rows.value, (n) => (i(), s("li", {
            key: n.id
          }, [
            g("a", {
              class: "kanban-issue-link",
              href: e(Be) + "/" + e(Ke)(t.board, n.id),
              onClick: (q) => ve(q, n.id)
            }, C(n.key) + " · " + C(e(ne)(n)), 9, Ci),
            g("small", null, C(e(we)(t.schema, n)), 1)
          ]))), 128))
        ])) : k("", !0),
        e(N).after.value ? (i(), D(e(P), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(N).pending.value,
          onClick: r[13] || (r[13] = (n) => e(N).load(!0))
        }, null, 8, ["loading"])) : k("", !0),
        g("div", xi, [
          r[22] || (r[22] = g("h3", null, "Linked issues", -1)),
          t.writable && t.schema.relation_types.length && h.value === void 0 ? (i(), D(e(P), {
            key: 0,
            type: "button",
            label: "Link an issue",
            text: "",
            size: "small",
            disabled: t.locked,
            onClick: r[14] || (r[14] = (n) => h.value = "")
          }, {
            icon: X(({ class: n }) => [
              w(e(_), {
                icon: "tabler:plus",
                class: je(n),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"])) : k("", !0)
        ]),
        t.writable && h.value !== void 0 ? (i(), D(ti, {
          key: h.value,
          work: t.work,
          board: t.board,
          schema: t.schema,
          item: t.item.id,
          linked: B.value,
          locked: t.locked,
          relation: h.value || void 0,
          onCancel: r[15] || (r[15] = (n) => h.value = void 0),
          onLink: r[16] || (r[16] = (n) => t.submit([n], () => {
            h.value = void 0;
          }))
        }, null, 8, ["work", "board", "schema", "item", "linked", "locked", "relation"])) : k("", !0),
        W.value.pending.value && !W.value.loaded.value ? (i(), s("p", Si, "Loading links…")) : k("", !0),
        W.value.error.value ? (i(), s("div", zi, [
          le(C(e(se)(W.value.error.value).message) + " ", 1),
          w(e(P), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: r[17] || (r[17] = (n) => W.value.retry())
          })
        ])) : W.value.loaded.value && !B.value.length && h.value === void 0 ? (i(), s("p", Ri, "No linked issues.")) : k("", !0),
        B.value.length ? (i(), s("ul", Pi, [
          (i(!0), s(U, null, Q(B.value, (n, q) => (i(), s("li", {
            key: n.type + n.outward + (n.item ?? q),
            class: "issue-link-row"
          }, [
            g("span", Ii, C(n.label), 1),
            n.item && n.board ? (i(), s("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Be) + "/" + e(Ke)(n.board, n.item),
              title: n.peer ? e(ne)(n.peer) : void 0,
              "aria-label": n.peer ? void 0 : n.label + ", open linked issue " + (q + 1),
              onClick: (be) => ve(be, n.item, n.board)
            }, C(n.peer ? n.peer.key + " · " + e(ne)(n.peer) : "Open issue"), 9, Ai)) : (i(), s("span", Li, "An issue you cannot see")),
            n.peer ? (i(), s("small", Di, C(e(we)(t.schema, n.peer)), 1)) : k("", !0),
            t.writable && e(bt)(t.board, t.item.id, n) ? (i(), D(e(P), {
              key: 3,
              type: "button",
              text: "",
              size: "small",
              severity: "secondary",
              class: "issue-unlink",
              "aria-label": "Remove link: " + n.label + " " + (n.peer?.key ?? "issue"),
              title: "Remove link",
              disabled: t.locked,
              onClick: (be) => A(n)
            }, {
              icon: X(() => [
                w(e(_), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "disabled", "onClick"])) : k("", !0)
          ]))), 128))
        ])) : k("", !0),
        W.value.after.value ? (i(), D(e(P), {
          key: 10,
          text: "",
          label: "Load more links",
          size: "small",
          loading: W.value.pending.value,
          onClick: r[18] || (r[18] = (n) => W.value.load(!0))
        }, null, 8, ["loading"])) : k("", !0)
      ], 8, pi)) : b.value === "runs" ? (i(), s("div", {
        key: 2,
        id: e(v) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        w(Ga, {
          work: t.work,
          board: t.board,
          item: t.item,
          schema: t.schema,
          sequence: t.sequence,
          onDenied: J
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, Oi)) : k("", !0)
    ]));
  }
});
async function Mi(t, f, o) {
  const { total: l } = await t.boardRead(f, "count", { where: { field: "parent", op: "eq", value: o.id } }), p = l ? ` and its ${l === 1 ? "child issue" : l + " child issues"}` : "";
  return `${o.key} “${ne(o)}” goes to the trash with its comments and history${p}. An administrator or an agent can restore it until the board empties its trash.`;
}
const ge = 320, Ue = 760, Ni = 320;
function Ei(t) {
  const f = O(480), o = O(Ue), l = I(() => Math.max(ge, Math.min(o.value, f.value)));
  let p, v = !1, $ = !1, b;
  function h() {
    if (p)
      try {
        localStorage.setItem(p, String(f.value));
      } catch {
      }
  }
  async function m() {
    try {
      const c = await Ct();
      if (!c) return;
      if (p = "work-kanban.issue-panel-width." + c, $) h();
      else {
        const V = Number(localStorage.getItem(p));
        Number.isFinite(V) && V >= ge && V <= Ue && (f.value = V);
      }
    } catch {
    }
  }
  fe(t, (c, V, J) => {
    if (!c) return;
    const M = (N) => {
      o.value = Math.max(ge, Math.min(Ue, N - Ni));
    }, K = new ResizeObserver(([N]) => M(N.contentRect.width));
    K.observe(c), J(() => K.disconnect()), v || (v = !0, m());
  }, { immediate: !0, flush: "post" });
  function x(c) {
    f.value = Math.max(ge, Math.min(o.value, Math.round(c))), $ = !0;
  }
  function z() {
    const c = t();
    return c && getComputedStyle(c).direction === "rtl" ? -1 : 1;
  }
  function H(c) {
    if (c.button !== 0 || !c.isPrimary) return;
    const V = c.currentTarget;
    V.focus({ preventScroll: !0 }), V.setPointerCapture(c.pointerId), b = { id: c.pointerId, x: c.clientX, width: l.value, direction: z() }, c.preventDefault();
  }
  function j(c) {
    b?.id === c.pointerId && x(b.width + (b.x - c.clientX) * b.direction);
  }
  function S(c) {
    b?.id === c.pointerId && (b = void 0, $ && h());
  }
  function R(c) {
    const V = (c.shiftKey ? 64 : 16) * z(), J = {
      ArrowLeft: l.value + V,
      ArrowRight: l.value - V,
      Home: ge,
      End: o.value
    };
    Object.hasOwn(J, c.key) && (c.preventDefault(), x(J[c.key]), h());
  }
  return { width: l, minimum: ge, available: o, start: H, move: j, stop: S, key: R };
}
const Bi = ["data-full-page", "role", "aria-labelledby"], Ki = ["aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], Vi = ["id", "data-scrolled"], Fi = { class: "kx-drawer-h kanban-issue-header" }, Ti = ["id"], Ui = ["title"], ji = { class: "kanban-issue-header-actions" }, Wi = { class: "kx-drawer-b kanban-issue-body" }, Hi = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, Gi = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, Ji = ["href", "aria-disabled"], Xi = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, Zi = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, Yi = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, Qi = { key: 0 }, _i = {
  key: 4,
  class: "kanban-issue-blockers",
  role: "group",
  "aria-label": "Blocked by"
}, el = ["href", "title", "onClick"], tl = { class: "kanban-issue-fields" }, al = {
  key: 0,
  class: "kanban-status-anchor"
}, il = ["data-status-tone"], ll = { class: "kanban-status-options" }, nl = ["id"], sl = {
  key: 2,
  class: "kanban-issue-approval"
}, ol = { key: 0 }, rl = { class: "kx-head-sub" }, ul = { class: "kanban-issue-form-actions" }, dl = { class: "kanban-issue-fields" }, cl = { class: "kx-head-sub" }, vl = {
  key: 8,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, ml = { class: "kx-head-sub" }, Sl = /* @__PURE__ */ Ce({
  __name: "IssueDrawer",
  props: {
    board: {},
    schema: {},
    work: {},
    issue: {},
    sequence: {},
    plannedMove: {},
    fullPage: { type: Boolean },
    copyStatus: {},
    surface: {},
    summaryItem: {},
    summaryAssignee: {},
    initialIssue: { type: Function }
  },
  emits: ["close", "open", "copy", "changed", "denied", "moveFinished", "fullPage"],
  setup(t, { expose: f, emit: o }) {
    const l = t, p = o, v = de(), $ = de(), b = O(!1), h = de(), m = de(), x = de(), z = Ei(() => l.surface), H = O(), j = O(!1), S = O(), R = O(!1);
    function c(a) {
      R.value = a.currentTarget.scrollTop > 0;
    }
    const V = Ve(), J = ct(), M = ct(), K = Ht(/* @__PURE__ */ new Map()), N = I(() => l.issue ? K.get(l.issue) : void 0), ee = I(() => N.value?.saving ?? !1), W = I(() => N.value?.command.uncertain ?? !1), B = I(() => ee.value || W.value), T = I(() => sa(l.schema)), A = I(() => {
      const a = l.summaryItem;
      if (v.value?.item.id === l.issue) return v.value?.item;
      if (!a || a.id !== l.issue || he(m.value)) return;
      const { id: d, key: u, type: L, state: Z, version: F, parent: Y } = a, E = { title: oa(a) };
      Object.hasOwn(a.values, "assignee") && (E.assignee = ot(a.values.assignee));
      const ie = Object.fromEntries(Object.keys(E).map((pe) => [pe, "visible"]));
      return { id: d, key: u, type: L, state: Z, version: F, parent: Y, values: E, value_states: ie };
    }), te = I(() => T.value.item_types.find((a) => a.id === A.value?.type)), Pe = I(() => T.value.processes.find((a) => a.id === te.value?.process)), oe = I(() => Pe.value?.states.find((a) => a.id === A.value?.state)), re = I(() => A.value ? ra(T.value, A.value) : []), xe = I(() => re.value.filter((a) => v.value?.field_edit?.[a.code] === "editable")), ce = I(() => re.value.filter((a) => ua(a) || oe.value?.require?.includes(a.code))), Ie = I(() => re.value.filter((a) => !ce.value.includes(a))), ve = $e(async (a) => {
      const d = l.issue;
      if (!d) return { rows: [] };
      const u = l.board.board_id, L = await l.work.boardRead(u, "list_links", { item: { id: d }, limit: 50, after: a });
      return { rows: await Xa(l.work, u, Ja(T.value, u, d, L.links)), after: L.after };
    }, (a) => JSON.stringify([a.type, a.outward, a.board, a.item])), ye = I(() => Ya(T.value, ve.rows.value)), y = O();
    function r() {
      H.value?.hide(), y.value?.openLinkForm("blocks:inward");
    }
    const n = I(() => v.value ? da(T.value, v.value, ye.value.map((a) => a.peer.key)) : []), q = I(() => re.value.find((a) => a.code === "title") ?? re.value.find((a) => a.code === "name")), be = I(() => re.value.find((a) => a.code === "description")), xt = I(() => ce.value.filter((a) => !["title", "name", "description"].includes(a.code))), ae = de(), ue = I(() => l.board.access.write && v.value?.access.write === !0), St = I(() => l.summaryAssignee && ot(l.summaryItem?.values.assignee));
    function Ge(a) {
      const d = St.value, u = We(a);
      if (d && u?.id === d.id && u.kind === d.kind) return l.summaryAssignee;
    }
    const zt = ht(() => [
      ...re.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => A.value?.values[a.code]),
      ...A.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Ge(a))), Rt = (a) => Ge(a) ?? zt(a), G = O(), Pt = I(() => T.value.fields.filter((a) => G.value?.fields.includes(a.code))), It = I(() => l.plannedMove?.operations.find((a) => a.op === "transition"));
    function Je() {
      v.value = void 0, $.value = void 0, G.value = void 0, ae.value = void 0;
    }
    function Xe(a) {
      he(a) && (J(), M(), Je(), b.value = !1, m.value = a, p("denied", a));
    }
    async function Ze(a) {
      const d = M();
      if (h.value = void 0, $.value = void 0, !!a)
        try {
          const u = await dt(l.work, l.board.board_id, a);
          d() && ($.value = u.item);
        } catch (u) {
          d() && !he(u) && (h.value = u);
        }
    }
    async function ke(a, d = !1, u) {
      const L = l.issue;
      if (!L) return;
      const Z = J();
      b.value = !0, m.value = void 0;
      try {
        const F = l.board.board_id, Y = l.board.access.write, ie = await ((d ? l.initialIssue?.(F, L, Y, a) : void 0) ?? dt(l.work, F, L, Y, a, u));
        if (!Z()) return;
        v.value = ie, ve.load(), !ie.access.write && !W.value && (G.value = void 0, ae.value = void 0), (a === void 0 || $.value?.id !== ie.item.parent) && Ze(ie.item.parent);
        const pe = It.value;
        if (pe && pe.item === L && !G.value) {
          const lt = pt(ie.transitions).find((De) => De.id === pe.transition && De.region === pe.region);
          lt ? it(lt, l.plannedMove?.operations.map((De) => ({ ...De }))) : x.value = new Error("This issue cannot move to that status. Review its workflow and try again.");
        }
      } catch (F) {
        Z() && (m.value = F, Xe(F));
      } finally {
        Z() && (b.value = !1);
      }
    }
    f({
      openedItem: I(() => v.value?.item),
      refresh: (a) => {
        if (l.issue && !he(m.value)) return ke(a);
      }
    });
    function At(a) {
      J(), M(), H.value?.hide(), Je(), ve.reset(), b.value = !1, h.value = void 0, m.value = void 0, x.value = N.value?.problem, a && (ke(l.sequence, !0), Me(() => {
        S.value?.focus({ preventScroll: !0 });
        const d = S.value?.parentElement;
        d && (d.scrollTop = 0);
      }));
    }
    fe(
      [() => l.issue, () => l.sequence, () => l.board.access.write, () => l.plannedMove],
      ([a, d, u, L], [Z, F, Y, E]) => {
        a !== Z ? At(a) : a && (d !== F || u !== Y || L && L !== E) && ke(d);
      },
      { immediate: !0 }
    ), Gt(() => {
      J(), M();
    });
    function Ye(a, d) {
      B.value || p("open", a, d);
    }
    function Qe(a, d) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), d && Ye(d));
    }
    function Lt(a) {
      Qe(a, $.value?.id);
    }
    function _e() {
      B.value || p("close");
    }
    function Dt() {
      S.value?.focus({ preventScroll: !0 }), ke();
    }
    async function Ot() {
      const a = A.value;
      if (!a || B.value) return;
      x.value = void 0;
      let d;
      try {
        d = await Mi(l.work, l.board.board_id, a);
      } catch (L) {
        l.issue === a.id && (x.value = L);
        return;
      }
      await _t.confirm({
        header: "Delete issue",
        message: d,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await me([{ op: "delete", item: a.id }], () => p("close"));
    }
    let et = !1;
    function qt() {
      et = j.value;
    }
    function Mt(a) {
      a.defaultPrevented || B.value || (et ? H.value?.hide() : G.value ? Fe() : _e());
    }
    function Nt(a) {
      !A.value || !tt(a) || B.value || G.value || ae.value || (ae.value = { field: a.code, item: A.value, value: A.value.values[a.code] }, x.value = void 0);
    }
    function tt(a) {
      return ue.value && xe.value.includes(a);
    }
    function Ae(a) {
      const d = ae.value, u = d?.field === a.code;
      return {
        field: a,
        value: u ? d.value : A.value?.values[a.code],
        editable: tt(a),
        editing: u,
        saving: B.value || !!G.value,
        board: l.board.board_id,
        work: l.work,
        name: Rt,
        onEdit: () => Nt(a),
        onInput: Et,
        onCommit: Bt,
        onCancel: Le
      };
    }
    function Et(a) {
      ae.value && (ae.value = { ...ae.value, value: a });
    }
    function Le() {
      ae.value = void 0, x.value = void 0;
    }
    async function Bt() {
      const a = ae.value;
      if (!a || B.value) return;
      if (!xe.value.some((u) => u.code === a.field)) return Le();
      const d = va(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!d.values && !d.clear) return Le();
      await me([{ op: "set", item: a.item.id, expect_version: a.item.version, ...d }], Le);
    }
    function Fe() {
      G.value = void 0, x.value = void 0, l.plannedMove && p("moveFinished");
    }
    function at(a) {
      return [V, "transition", a.id, a.region].filter(Boolean).join("-");
    }
    function Kt(a) {
      H.value?.hide(), it(a);
    }
    function Vt() {
      H.value?.hide(), A.value && me([{ op: "approve", item: A.value.id, visit: A.value.visit, decision: "approve" }]);
    }
    async function me(a, d, u = !1) {
      if (!ue.value || ee.value || !A.value || W.value && !u) return !1;
      const L = A.value.id, Z = l.board.board_id, F = N.value ?? {
        command: new ma((E) => ba(l.work, Z, E)),
        saving: !1,
        success: d,
        removes: a.some((E) => E.op === "delete")
      };
      K.set(L, { ...F, saving: !0 }), x.value = void 0;
      let Y;
      try {
        const E = await F.command.submit({ ops: a }), ie = E.seq ?? E.as_of;
        return l.issue === L && (F.success?.(), F.removes || await ke(ie, !1, E.token)), p("changed", ie, !1, E.token), !0;
      } catch (E) {
        return Y = E, l.issue === L && (x.value = E, he(E) && (v.value && (v.value = { ...v.value, access: { ...v.value.access, write: !1 }, field_edit: void 0 }), await ke())), he(E) && p("denied", E), !1;
      } finally {
        F.command.uncertain ? K.set(L, { ...F, saving: !1, problem: Y }) : K.delete(L);
      }
    }
    async function Ft() {
      W.value && await me([], void 0, !0);
    }
    function it(a, d) {
      if (!v.value || !ue.value || B.value) return;
      const u = fa(T.value, v.value, a.id, a.region);
      if (!u) return;
      const L = v.value.item, [Z, ...F] = d ?? [{ op: "transition", item: L.id, transition: a.id, region: a.region }], Y = [{ ...Z, expect_version: L.version }, ...F];
      !u.length && !d ? me(Y) : G.value = { fields: u.map((E) => E.code), values: {}, operations: Y };
    }
    function Tt() {
      const a = G.value;
      if (!a || !ue.value || B.value || a.fields.some((L) => !ya(a.values[L]))) return;
      const [d, ...u] = a.operations;
      me([{ ...d, values: a.values }, ...u], Fe);
    }
    return (a, d) => t.issue ? (i(), s("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": t.fullPage || void 0,
      style: Jt({ "--kanban-issue-width": e(z).width.value + "px" }),
      role: t.fullPage ? "region" : "dialog",
      "aria-labelledby": e(V) + "-identity",
      onKeydownCapture: st(qt, ["esc"]),
      onKeydown: st(Mt, ["esc"])
    }, [
      t.fullPage ? k("", !0) : (i(), s("div", {
        key: 0,
        class: "kanban-issue-resizer",
        role: "separator",
        tabindex: "0",
        "aria-label": "Issue panel width",
        "aria-orientation": "vertical",
        "aria-controls": e(V) + "-panel",
        "aria-valuemin": e(z).minimum,
        "aria-valuemax": e(z).available.value,
        "aria-valuenow": e(z).width.value,
        onPointerdown: d[0] || (d[0] = //@ts-ignore
        (...u) => e(z).start && e(z).start(...u)),
        onPointermove: d[1] || (d[1] = //@ts-ignore
        (...u) => e(z).move && e(z).move(...u)),
        onPointerup: d[2] || (d[2] = //@ts-ignore
        (...u) => e(z).stop && e(z).stop(...u)),
        onPointercancel: d[3] || (d[3] = //@ts-ignore
        (...u) => e(z).stop && e(z).stop(...u)),
        onLostpointercapture: d[4] || (d[4] = //@ts-ignore
        (...u) => e(z).stop && e(z).stop(...u)),
        onKeydown: d[5] || (d[5] = //@ts-ignore
        (...u) => e(z).key && e(z).key(...u))
      }, null, 40, Ki)),
      g("div", {
        id: e(V) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": R.value || void 0,
        onScrollPassive: c
      }, [
        g("header", Fi, [
          A.value ? (i(), D(ca, {
            key: 0,
            type: A.value.type,
            label: te.value?.title
          }, null, 8, ["type", "label"])) : k("", !0),
          g("div", {
            id: e(V) + "-identity",
            ref_key: "header",
            ref: S,
            class: "kx-drawer-title kanban-issue-identity",
            tabindex: "-1"
          }, [
            g("span", null, C(A.value?.key ?? "Issue details"), 1)
          ], 8, Ti),
          te.value ? (i(), s("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: te.value.title
          }, C(te.value.title), 9, Ui)) : k("", !0),
          g("div", ji, [
            A.value ? (i(), D(e(P), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": t.fullPage ? "Open side panel" : "Open full page",
              title: t.fullPage ? "Open side panel" : "Open full page",
              disabled: B.value,
              onClick: d[6] || (d[6] = (u) => p("fullPage", !t.fullPage))
            }, {
              icon: X(() => [
                w(e(_), {
                  icon: t.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : k("", !0),
            A.value ? (i(), D(e(P), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: t.copyStatus || "Copy link",
              onClick: d[7] || (d[7] = (u) => p("copy"))
            }, {
              icon: X(() => [
                w(e(_), {
                  icon: t.copyStatus === "Issue link copied." ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : k("", !0),
            v.value?.access.delete ? (i(), D(e(P), {
              key: 2,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Delete issue",
              title: "Delete issue",
              disabled: B.value,
              onClick: Ot
            }, {
              icon: X(() => [
                w(e(_), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])) : k("", !0),
            w(e(P), {
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Close issue details",
              title: "Close issue details",
              disabled: B.value,
              onClick: _e
            }, {
              icon: X(() => [
                w(e(_), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        g("div", Wi, [
          m.value ? (i(), s("div", Hi, [
            le(C(e(se)(m.value, T.value).message) + " ", 1),
            w(e(P), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry issue",
              onClick: Dt
            })
          ])) : k("", !0),
          b.value && !A.value ? (i(), D(rt, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : k("", !0),
          A.value ? (i(), s(U, { key: 2 }, [
            A.value.parent ? (i(), s("nav", Gi, [
              w(e(_), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              $.value ? (i(), s("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Be) + "/" + e(Ke)(t.board.board_id, $.value.id),
                "aria-disabled": B.value || void 0,
                onClick: Lt
              }, C($.value.key) + " · " + C(e(ne)($.value)), 9, Ji)) : h.value ? (i(), s(U, { key: 1 }, [
                d[12] || (d[12] = g("span", null, "Parent issue could not be loaded.", -1)),
                w(e(P), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: d[8] || (d[8] = (u) => Ze(A.value.parent))
                })
              ], 64)) : (i(), s("span", Xi, "Loading parent issue…"))
            ])) : k("", !0),
            q.value ? (i(), D(Oe, Te({ key: 1 }, Ae(q.value), {
              heading: e(ne)(A.value)
            }), null, 16, ["heading"])) : (i(), s("h2", Zi, C(e(ne)(A.value)), 1)),
            x.value ? (i(), s("div", Yi, [
              le(C(e(se)(x.value, T.value).message) + " ", 1),
              e(se)(x.value, T.value).code ? (i(), s("small", Qi, C(e(se)(x.value, T.value).code), 1)) : k("", !0),
              W.value ? (i(), D(e(P), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: ee.value,
                onClick: Ft
              }, null, 8, ["loading"])) : k("", !0)
            ])) : k("", !0),
            ye.value.length ? (i(), s("div", _i, [
              w(e(_), {
                icon: "tabler:ban",
                "aria-hidden": "true"
              }),
              d[13] || (d[13] = g("span", null, "Blocked by", -1)),
              g("ul", null, [
                (i(!0), s(U, null, Q(ye.value, (u) => (i(), s("li", {
                  key: u.item
                }, [
                  g("a", {
                    class: "kanban-issue-link",
                    href: e(Be) + "/" + e(Ke)(u.board, u.item),
                    title: e(ne)(u.peer),
                    onClick: (L) => Qe(L, u.item)
                  }, C(u.peer.key) + " · " + C(e(ne)(u.peer)), 9, el),
                  g("small", null, C(e(we)(T.value, u.peer)), 1)
                ]))), 128))
              ])
            ])) : k("", !0),
            g("dl", tl, [
              g("div", null, [
                d[14] || (d[14] = g("dt", { class: "kx-head-sub" }, "Status", -1)),
                g("dd", null, [
                  ue.value && (n.value.length || A.value.gate?.can_approve) ? (i(), s("div", al, [
                    w(e(P), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e(we)(T.value, A.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": j.value,
                      disabled: B.value || !!G.value,
                      onClick: d[9] || (d[9] = Re((u) => H.value?.toggle(u), ["stop"]))
                    }, {
                      default: X(() => [
                        g("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(ut)(oe.value),
                          "aria-hidden": "true"
                        }, null, 8, il),
                        g("span", null, C(e(we)(T.value, A.value)), 1),
                        w(e(_), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    w(e(ka), {
                      ref_key: "statusPopover",
                      ref: H,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: d[10] || (d[10] = (u) => j.value = !0),
                      onHide: d[11] || (d[11] = (u) => j.value = !1)
                    }, {
                      default: X(() => [
                        g("ul", ll, [
                          (i(!0), s(U, null, Q(n.value, ({ edge: u, reason: L, needsBlocker: Z }, F) => (i(), s("li", {
                            key: u.id + ":" + (u.region ?? "")
                          }, [
                            w(e(P), {
                              type: "button",
                              text: "",
                              severity: "secondary",
                              size: "small",
                              label: u.name,
                              autofocus: F === 0,
                              "aria-disabled": L ? !0 : void 0,
                              "aria-describedby": L ? at(u) : void 0,
                              onClick: (Y) => !L && Kt(u)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            L ? (i(), s("small", {
                              key: 0,
                              id: at(u)
                            }, C(L), 9, nl)) : k("", !0),
                            Z ? (i(), D(e(P), {
                              key: 1,
                              type: "button",
                              text: "",
                              size: "small",
                              label: "Link what blocks it",
                              onClick: r
                            })) : k("", !0)
                          ]))), 128))
                        ]),
                        A.value.gate?.can_approve ? (i(), D(e(P), {
                          key: 0,
                          type: "button",
                          text: "",
                          severity: "secondary",
                          size: "small",
                          label: "Approve",
                          onClick: Vt
                        })) : k("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (i(), D(pa, {
                    key: 1,
                    label: e(we)(T.value, A.value),
                    tone: e(ut)(oe.value)
                  }, null, 8, ["label", "tone"])),
                  A.value.gate ? (i(), s("small", sl, [
                    le(C(A.value.gate.approvals.filter((u) => u.decision === "approve").length) + " approvals", 1),
                    oe.value?.release_when?.approvals ? (i(), s("span", ol, " of " + C(oe.value.release_when.approvals.min) + " required", 1)) : k("", !0)
                  ])) : k("", !0)
                ])
              ]),
              (i(!0), s(U, null, Q(xt.value, (u) => (i(), s("div", {
                key: u.code
              }, [
                g("dt", rl, C(u.title), 1),
                g("dd", null, [
                  w(Oe, Te({ ref_for: !0 }, Ae(u)), null, 16)
                ])
              ]))), 128))
            ]),
            b.value && !v.value ? (i(), D(rt, {
              key: 5,
              variant: "issue",
              label: "Loading issue details…"
            })) : k("", !0),
            G.value ? (i(), s("form", {
              key: 6,
              class: "kanban-issue-edit",
              onSubmit: Re(Tt, ["prevent"])
            }, [
              d[15] || (d[15] = g("h3", null, "Confirm status change", -1)),
              (i(!0), s(U, null, Q(Pt.value, (u) => (i(), D(gt, {
                key: u.code,
                modelValue: G.value.values[u.code],
                "onUpdate:modelValue": (L) => G.value.values[u.code] = L,
                field: u,
                work: t.work,
                board: t.board.board_id,
                required: "",
                disabled: B.value || !ue.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              g("div", ul, [
                w(e(P), {
                  type: "button",
                  label: "Cancel",
                  severity: "secondary",
                  text: "",
                  size: "small",
                  disabled: B.value,
                  onClick: Fe
                }, null, 8, ["disabled"]),
                w(e(P), {
                  type: "submit",
                  label: "Confirm move",
                  size: "small",
                  loading: ee.value,
                  disabled: !ue.value || W.value
                }, null, 8, ["loading", "disabled"])
              ])
            ], 32)) : k("", !0),
            Ie.value.length ? (i(), D(ea, {
              key: 7,
              label: "More fields"
            }, {
              default: X(() => [
                g("dl", dl, [
                  (i(!0), s(U, null, Q(Ie.value, (u) => (i(), s("div", {
                    key: u.code
                  }, [
                    g("dt", cl, C(u.title), 1),
                    g("dd", null, [
                      w(Oe, Te({ ref_for: !0 }, Ae(u)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : k("", !0),
            be.value ? (i(), s("section", vl, [
              g("h3", ml, C(be.value.title), 1),
              w(Oe, Xt(Zt(Ae(be.value))), null, 16)
            ])) : k("", !0),
            v.value ? (i(), D(qi, {
              key: 9,
              ref_key: "streams",
              ref: y,
              links: e(ve),
              item: v.value.item,
              schema: T.value,
              board: t.board.board_id,
              work: t.work,
              writable: ue.value,
              locked: B.value || !!G.value,
              sequence: t.sequence,
              submit: me,
              onOpen: Ye,
              onDenied: Xe
            }, null, 8, ["links", "item", "schema", "board", "work", "writable", "locked", "sequence"])) : k("", !0),
            v.value ? Yt(a.$slots, "extensions", {
              issue: v.value.item
            }, void 0, void 0, 10) : k("", !0)
          ], 64)) : k("", !0)
        ])
      ], 40, Vi)
    ], 44, Bi)) : k("", !0);
  }
});
export {
  Sl as default
};
