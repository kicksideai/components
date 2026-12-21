import { defineComponent as xe, ref as O, computed as I, openBlock as i, createElementBlock as s, Fragment as U, renderList as Q, createBlock as D, unref as e, withCtx as X, createElementVNode as g, toDisplayString as x, createCommentVNode as b, useId as Ve, watch as fe, nextTick as Me, createVNode as w, isRef as nt, resolveDynamicComponent as Ut, normalizeClass as je, createTextVNode as ne, onMounted as jt, withModifiers as Re, createSlots as Wt, shallowRef as de, shallowReactive as Ht, onScopeDispose as Gt, withKeys as st, normalizeStyle as Jt, mergeProps as Te, normalizeProps as Xt, guardReactiveProps as Zt, renderSlot as Yt } from "vue";
import { Icon as _ } from "@iconify/vue";
import { api as Qt, host as _t } from "@wippy-fe/proxy";
import { _ as ea } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import { d as We, _ as kt, e as ta, r as aa, u as $e, a as se, i as Ne, w as pt, q as He, t as le, g as ia, h as ht, j as la, k as na, l as Be, m as Ke, s as we, c as sa, n as he, o as oa, v as ot, x as ua, y as ra, z as da, A as ca, B as ut, C as rt, D as dt, E as va, K as ma, F as fa, p as ya, b as ba, G as ct } from "./kanban-page-Ct-oIJmx.js";
import P from "primevue/button";
import ka from "primevue/popover";
import { _ as pa } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
import { _ as gt, a as wt, e as Ee, r as Se, b as vt } from "./FieldControl.vue_vue_type_script_setup_true_lang-CUY4RK_m.js";
import $t from "primevue/tag";
import mt from "primevue/select";
const ha = {
  key: 0,
  class: "issue-field-values"
}, ga = { dir: "auto" }, wa = {
  key: 3,
  class: "issue-field-value",
  dir: "auto"
}, ze = /* @__PURE__ */ xe({
  __name: "FieldDisplay",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    name: { type: Function },
    marks: { type: Boolean }
  },
  setup(t) {
    const k = t, r = O(!1), l = I(() => Array.isArray(k.value) ? k.value.slice(0, r.value ? void 0 : 4) : []), h = I(() => k.marks && !Array.isArray(k.value) ? We(k.value) : void 0), v = I(() => Array.isArray(k.value) ? k.value.length - 4 : 0);
    function $(y) {
      if (y == null || y === "") return "—";
      const p = We(y);
      if (p) return k.name?.(p) ?? (p.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof y == "object") return "Referenced item";
      if (typeof y == "boolean") return y ? "Yes" : "No";
      const m = k.field?.options?.find((C) => C.id === y);
      if (m) return m.label ?? m.id;
      if (k.field?.form === "time" && typeof y == "string") {
        const C = new Date(/^\d{4}-\d{2}-\d{2}$/.test(y) ? y + "T00:00:00" : y);
        if (!Number.isNaN(C.valueOf())) return C.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
      }
      return String(y);
    }
    return (y, p) => Array.isArray(t.value) && t.value.length ? (i(), s("span", ha, [
      (i(!0), s(U, null, Q(l.value, (m, C) => (i(), D(e($t), {
        key: C,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: X(() => [
          g("span", ga, x($(m)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      v.value > 0 ? (i(), D(e(P), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: r.value ? "Show fewer" : "Show " + v.value + " more",
        "aria-label": (r.value ? "Show fewer " : "Show " + v.value + " more ") + (t.field?.title ?? "values"),
        "aria-expanded": r.value,
        onClick: p[0] || (p[0] = (m) => r.value = !r.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : b("", !0)
    ])) : h.value ? (i(), D(kt, {
      key: 1,
      id: h.value.id,
      name: $(h.value),
      text: ""
    }, null, 8, ["id", "name"])) : t.marks && t.field?.code === "priority" && typeof t.value == "string" && t.value ? (i(), D(ta, {
      key: 2,
      priority: t.value,
      label: $(t.value),
      text: ""
    }, null, 8, ["priority", "label"])) : (i(), s("span", wa, x($(Array.isArray(t.value) ? void 0 : t.value)), 1));
  }
}), $a = {
  key: 0,
  class: "kanban-issue-form-actions"
}, xa = {
  key: 1,
  class: "kanban-rich-field"
}, Ca = ["aria-disabled"], Sa = {
  key: 2,
  class: "kanban-rich-empty"
}, za = ["aria-label", "title", "aria-disabled"], Ra = ["aria-label", "aria-disabled"], Pa = ["id"], Ia = ["id"], Aa = {
  key: 3,
  class: "kanban-inline-static"
}, Oe = /* @__PURE__ */ xe({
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
  setup(t, { emit: k }) {
    const r = t, l = k, h = O(), v = O(), $ = O(), y = Ve(), p = I(() => Array.isArray(r.value) && r.value.length > 4), m = I(() => aa.includes(r.field.code)), C = I(() => typeof r.value == "string" ? r.value : "");
    let z = !1;
    fe(() => r.editing, async (S) => {
      await Me(), S ? $.value?.focus() : z && v.value?.focus({ preventScroll: !0 }), z = !1;
    });
    function H(S) {
      S.relatedTarget instanceof Node && h.value?.contains(S.relatedTarget) || Me(() => {
        r.editing && l("commit");
      });
    }
    function j(S) {
      if (!r.saving) {
        if (S.key === "Escape") {
          S.preventDefault(), S.stopPropagation(), z = !0, l("cancel");
          return;
        }
        S.key !== "Enter" || S.shiftKey || S.isComposing || !(S.target instanceof Element) || S.target.closest("button, wc-principal-picker") || m.value && !S.metaKey && !S.ctrlKey || (S.target instanceof HTMLTextAreaElement && S.preventDefault(), Me(() => {
          !r.editing || h.value?.querySelector('[aria-expanded="true"]') || (z = !0, l("commit"));
        }));
      }
    }
    return (S, R) => t.editing ? (i(), s("div", {
      key: 0,
      ref_key: "editor",
      ref: h,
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
      ])) : b("", !0)
    ], 544)) : m.value && t.heading === void 0 ? (i(), s("div", xa, [
      C.value ? (i(), D(wt, {
        key: 0,
        source: C.value,
        collapsible: t.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : t.editable ? (i(), s("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": t.saving || void 0,
        onClick: R[3] || (R[3] = (c) => !t.saving && l("edit"))
      }, "Add " + x(t.field.title.toLowerCase()) + "…", 9, Ca)) : (i(), s("p", Sa, "No " + x(t.field.title.toLowerCase()) + ".", 1)),
      t.editable && C.value ? (i(), s("button", {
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
      ], 8, za)) : b("", !0)
    ])) : (i(), D(Ut(t.heading !== void 0 ? "h2" : "div"), {
      key: 2,
      class: je({ "kanban-issue-title kx-title": t.heading !== void 0 }),
      "aria-labelledby": t.heading !== void 0 ? e(y) : void 0
    }, {
      default: X(() => [
        t.editable && p.value ? (i(), D(ze, {
          key: 0,
          field: t.field,
          value: t.value,
          name: t.name
        }, null, 8, ["field", "value", "name"])) : b("", !0),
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
            id: e(y),
            dir: "auto"
          }, x(t.heading), 9, Pa)) : p.value ? (i(), D(e(_), {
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
          id: e(y),
          dir: "auto"
        }, x(t.heading), 9, Ia)) : (i(), s("span", Aa, [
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
function xt() {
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
      const k = new URL(t);
      return k.protocol === "https:" || k.protocol === "http:" ? k.href : void 0;
    } catch {
      return;
    }
}
function yt(t) {
  return Object.entries(t.outputs ?? {}).map(([k, r]) => ({
    key: k,
    text: typeof r == "string" ? r : JSON.stringify(r),
    href: Oa(r)
  }));
}
function qa(t, k) {
  const r = t.item_types.find((l) => l.id === k)?.process;
  return t.processes.some((l) => l.id === r && l.states.some((h) => h.kind === "automated"));
}
const Ma = { class: "issue-runs" }, Ea = {
  key: 0,
  role: "status",
  class: "kanban-issue-pending"
}, Na = {
  key: 1,
  role: "alert"
}, Ba = {
  key: 2,
  class: "kanban-rich-empty"
}, Ka = {
  key: 3,
  class: "issue-stream-list issue-run-list"
}, Va = { class: "issue-run-head" }, Fa = ["title"], Ta = ["datetime", "title"], Ua = {
  key: 0,
  class: "issue-run-outputs"
}, ja = ["title"], Wa = ["href"], Ha = /* @__PURE__ */ xe({
  __name: "IssueRuns",
  props: {
    work: {},
    board: {},
    item: {},
    schema: {},
    sequence: {}
  },
  emits: ["denied"],
  setup(t, { emit: k }) {
    const r = t, l = k, h = O(Date.now()), v = $e(async (y) => {
      const p = await r.work.boardRead(
        r.board,
        "list_stage_runs",
        { item: { id: r.item.id }, limit: Ne, after: y }
      );
      return { rows: pt(p.stage_runs), after: p.after };
    }, (y) => y.visit + ":" + y.attempt, (y) => l("denied", y)), $ = I(() => new Map(r.schema.processes.flatMap((y) => y.states.map((p) => [p.id, p.name]))));
    return fe([() => r.item.id, () => r.sequence], ([y], [p]) => {
      h.value = Date.now(), y !== p && v.reset(), v.load();
    }, { immediate: !0 }), (y, p) => (i(), s("div", Ma, [
      e(v).pending.value && !e(v).loaded.value ? (i(), s("p", Ea, "Loading runs…")) : b("", !0),
      e(v).error.value ? (i(), s("div", Na, [
        ne(x(e(se)(e(v).error.value).message) + " ", 1),
        w(e(P), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: p[0] || (p[0] = (m) => e(v).retry())
        })
      ])) : e(v).loaded.value && !e(v).rows.value.length ? (i(), s("p", Ba, "No runs yet.")) : b("", !0),
      e(v).rows.value.length ? (i(), s("ol", Ka, [
        (i(!0), s(U, null, Q(e(v).rows.value, (m) => (i(), s("li", {
          key: m.visit + ":" + m.attempt,
          class: "issue-run"
        }, [
          g("div", Va, [
            g("span", {
              class: "issue-run-title",
              title: ($.value.get(m.state) ?? m.state) + ", attempt " + m.attempt
            }, x($.value.get(m.state) ?? m.state) + " · Attempt " + x(m.attempt), 9, Fa),
            w(e($t), {
              value: e(ft)(m).label,
              severity: e(ft)(m).severity
            }, null, 8, ["value", "severity"]),
            g("time", {
              datetime: m.finished_at ?? m.started_at,
              title: e(Ee)(m.finished_at ?? m.started_at)
            }, x(e(Se)(m.finished_at ?? m.started_at, h.value)), 9, Ta)
          ]),
          e(yt)(m).length ? (i(), s("dl", Ua, [
            (i(!0), s(U, null, Q(e(yt)(m), (C) => (i(), s(U, {
              key: C.key
            }, [
              g("dt", null, x(C.key), 1),
              g("dd", {
                title: C.text
              }, [
                C.href ? (i(), s("a", {
                  key: 0,
                  href: C.href,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, x(C.text), 9, Wa)) : (i(), s(U, { key: 1 }, [
                  ne(x(C.text), 1)
                ], 64))
              ], 8, ja)
            ], 64))), 128))
          ])) : b("", !0)
        ]))), 128))
      ])) : b("", !0),
      e(v).after.value ? (i(), D(e(P), {
        key: 4,
        text: "",
        label: "Load more runs",
        size: "small",
        loading: e(v).pending.value,
        onClick: p[1] || (p[1] = (m) => e(v).load(!0))
      }, null, 8, ["loading"])) : b("", !0)
    ]));
  }
});
function Ga(t, k, r, l) {
  return l.map((h) => {
    const v = "item" in h.source && h.source.board === k && h.source.item === r, $ = t.relation_types.find((p) => p.id === h.type), y = v ? h.target : h.source;
    return {
      type: h.type,
      outward: v,
      label: (v ? $?.outward : $?.inward) ?? h.type,
      ..."item" in y ? { item: y.item, board: y.board } : {}
    };
  });
}
async function Ja(t, k, r) {
  const l = [...new Set(r.filter(($) => $.item && $.board === k).map(($) => $.item))];
  if (!l.length) return r;
  const h = await He(t, k, { where: { field: "id", op: "in", value: l }, limit: l.length }), v = new Map(h.rows.map(($) => [$.id, $]));
  return r.map(($) => $.item && $.board === k ? { ...$, peer: v.get($.item) } : $);
}
function Xa(t, k) {
  const r = t.processes.find((h) => h.id === t.item_types.find((v) => v.id === k.type)?.process);
  return (typeof k.state == "string" ? [k.state] : Object.values(k.state)).some((h) => !["completed", "canceled"].includes(r?.states.find((v) => v.id === h)?.category ?? ""));
}
function Za(t, k) {
  return k.filter((r) => r.type === "blocks" && !r.outward && r.peer && Xa(t, r.peer));
}
function Ya(t) {
  return t.relation_types.flatMap(({ id: k, outward: r, inward: l, symmetric: h }) => [
    ...h ? [] : [{ id: k + ":inward", type: k, outward: !1, label: l }],
    { id: k + ":outward", type: k, outward: !0, label: r }
  ]);
}
function Qa(t, k, r) {
  const [l, h] = k.outward ? [t, r] : [r, t];
  return { op: "link", item: l, type: k.type, target: { item: h } };
}
function bt(t, k, r) {
  if (r.item) {
    if (r.outward) return { op: "unlink", item: k, type: r.type, target: { item: r.item, board: r.board } };
    if (r.board === t) return { op: "unlink", item: r.item, type: r.type, target: { item: k } };
  }
}
const _a = { class: "issue-link-actions" }, ei = /* @__PURE__ */ xe({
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
  setup(t, { emit: k }) {
    const r = t, l = k, h = Ve(), v = I(() => Ya(r.schema)), $ = O(r.relation ?? v.value[0]?.id), y = I(() => v.value.find((S) => S.id === $.value)), p = O(), m = $e((S) => He(r.work, r.board, {
      order: [{ field: "rank", dir: "asc" }],
      limit: Ne,
      after: S
    }), (S) => S.id), C = O(), z = I(() => {
      const S = new Set(r.linked.filter((c) => c.type === y.value?.type && c.outward === y.value.outward).map((c) => c.item));
      return (C.value && !m.rows.value.some((c) => c.id === C.value.id) ? [C.value, ...m.rows.value] : m.rows.value).filter((c) => c.id !== r.item && !S.has(c.id)).map((c) => ({ id: c.id, label: c.key + " " + le(c) }));
    });
    fe(z, (S) => {
      p.value && !S.some((R) => R.id === p.value) && (p.value = void 0);
    }), jt(() => {
      m.load();
    });
    async function H(S) {
      const R = S.trim().toUpperCase();
      !/^[A-Z][A-Z0-9]*-\d+$/.test(R) || m.rows.value.some((c) => c.key === R) || (C.value = await ia(r.work, r.board, R).then((c) => c.item, () => {
      }));
    }
    function j() {
      y.value && p.value && !r.locked && l("link", Qa(r.item, y.value, p.value));
    }
    return (S, R) => (i(), s("form", {
      class: "issue-link-form",
      "aria-label": "Link an issue",
      onSubmit: Re(j, ["prevent"])
    }, [
      w(e(mt), {
        modelValue: $.value,
        "onUpdate:modelValue": R[0] || (R[0] = (c) => $.value = c),
        "input-id": e(h) + "-relation",
        "aria-label": "Relationship",
        options: v.value,
        "option-label": "label",
        "option-value": "id",
        size: "small",
        disabled: t.locked,
        class: "issue-field-select"
      }, null, 8, ["modelValue", "input-id", "options", "disabled"]),
      w(e(mt), {
        modelValue: p.value,
        "onUpdate:modelValue": R[2] || (R[2] = (c) => p.value = c),
        "input-id": e(h) + "-issue",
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
      g("div", _a, [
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
          disabled: t.locked || !p.value || !y.value
        }, null, 8, ["disabled"])
      ])
    ], 32));
  }
}), ti = {
  class: "issue-streams",
  "aria-label": "Issue activity"
}, ai = ["id"], ii = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, li = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, ni = {
  key: 2,
  role: "alert"
}, si = {
  key: 3,
  role: "alert"
}, oi = {
  key: 4,
  class: "kanban-rich-empty"
}, ui = {
  key: 5,
  class: "issue-timeline"
}, ri = { class: "issue-comment-card" }, di = { class: "issue-comment-head" }, ci = ["datetime", "title"], vi = ["title"], mi = {
  key: 1,
  class: "issue-comment-actions"
}, fi = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, yi = { class: "issue-event-text" }, bi = ["datetime", "title"], ki = ["id"], pi = {
  key: 0,
  role: "status"
}, hi = {
  key: 1,
  role: "alert"
}, gi = { key: 2 }, wi = {
  key: 3,
  class: "issue-stream-list"
}, $i = ["href", "onClick"], xi = { class: "issue-section-head" }, Ci = {
  key: 6,
  role: "status"
}, Si = {
  key: 7,
  role: "alert"
}, zi = { key: 8 }, Ri = {
  key: 9,
  class: "issue-stream-list"
}, Pi = { class: "issue-link-relation" }, Ii = ["href", "title", "aria-label", "onClick"], Ai = {
  key: 1,
  class: "issue-link-hidden"
}, Li = { key: 2 }, Di = ["id"], Oi = /* @__PURE__ */ xe({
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
  setup(t, { expose: k, emit: r }) {
    const l = t, h = r, v = Ve(), $ = I(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...qa(l.schema, l.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), y = O("activity"), p = O(), m = O(""), C = de([]), z = O("all"), H = O(), j = O(), S = O(""), R = de([]), c = O(Date.now());
    xt().then((f) => {
      H.value = f;
    }, () => {
    });
    const V = () => ({ item: { id: l.item.id }, limit: Ne }), J = (f) => h("denied", f), M = $e(async (f) => {
      const o = await l.work.boardRead(l.board, "list_comments", { ...V(), after: f });
      return { rows: o.comments, after: o.after };
    }, (f) => f.id, J), K = $e(async (f) => {
      const o = await l.work.boardRead(l.board, "list_history", { ...V(), before: f });
      return { rows: o.entries, after: o.next };
    }, (f) => f.seq + ":" + f.n, J), E = $e((f) => He(l.work, l.board, {
      where: { field: "parent", op: "eq", value: l.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Ne,
      after: f
    }), (f) => f.id, J), ee = ht(() => [
      ...M.rows.value.map((f) => f.author),
      ...K.rows.value.map((f) => f.actor)
    ]), W = I(() => l.links), B = I(() => W.value.rows.value);
    function T(f) {
      te("relationships"), p.value = f ?? "";
    }
    k({ openLinkForm: T });
    function A(f) {
      const o = bt(l.board, l.item.id, f);
      o && l.submit([o]);
    }
    function te(f, o = !1) {
      y.value = f;
      const n = (q) => {
        (o || !q.loaded.value && !q.pending.value) && q.load();
      };
      f === "activity" && (n(M), n(K)), f === "relationships" && n(E);
    }
    fe(() => l.item.id, () => {
      for (const f of [M, K, E]) f.reset();
      p.value = void 0, m.value = "", C.value = [], j.value = void 0, te("activity");
    }, { immediate: !0 }), fe(() => l.sequence, () => {
      c.value = Date.now(), te(y.value, !0);
    });
    async function Pe() {
      const f = m.value.trim();
      if (l.locked || !l.writable || !f) return;
      const o = f.includes("@") ? C.value : [];
      await l.submit([{ op: "comment", item: l.item.id, body: f, ...o.length ? { mentions: o } : {} }], () => {
        m.value = "", C.value = [], M.load();
      });
    }
    const oe = I(() => {
      const f = [];
      if (z.value !== "history")
        for (const o of M.rows.value) f.push({ kind: "comment", at: o.created_at, key: "c" + o.id, comment: o });
      if (z.value !== "comments")
        for (const o of la(l.schema, l.item, K.rows.value))
          f.push({ kind: "history", at: o.entry.at, key: "h" + o.entry.seq + ":" + o.entry.n, ...o });
      return f.sort((o, n) => o.at.localeCompare(n.at));
    });
    function ue(f) {
      j.value = f.id, S.value = f.body, R.value = f.mentions ?? [];
    }
    async function Ce(f) {
      const o = S.value.trim();
      l.locked || !o || await l.submit([{ op: "comment", item: l.item.id, comment: f.id, body: o, mentions: R.value }], () => {
        j.value = void 0, M.load();
      });
    }
    const ce = O();
    async function Ie(f) {
      l.locked || await l.submit([{ op: "comment", item: l.item.id, comment: f.id, delete: !0 }], () => {
        ce.value = void 0, M.load();
      });
    }
    function ve(f, o, n = l.board) {
      f.ctrlKey || f.metaKey || f.shiftKey || f.altKey || (f.preventDefault(), l.locked || h("open", o, n));
    }
    function ye({ entry: f, field: o }) {
      return f.kind === "state" ? "Changed status" : f.field ? "Changed " + (o?.title ?? f.field) : f.kind === "approval.recorded" ? "Recorded an approval" : f.kind === "created" ? "Created the issue" : f.kind.replace(/[._]/g, " ");
    }
    return (f, o) => (i(), s("section", ti, [
      w(na, {
        value: y.value,
        label: "Issue sections",
        items: $.value.map((n) => ({ ...n, controls: e(v) + "-" + n.value })),
        "onUpdate:value": te
      }, null, 8, ["value", "items"]),
      y.value === "activity" ? (i(), s("div", {
        key: 0,
        id: e(v) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        g("div", ii, [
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
          onClick: o[0] || (o[0] = (n) => e(K).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        e(M).pending.value && !e(M).loaded.value || e(K).pending.value && !e(K).loaded.value ? (i(), s("p", li, "Loading activity…")) : b("", !0),
        e(M).error.value ? (i(), s("div", ni, [
          ne(x(e(se)(e(M).error.value).message) + " ", 1),
          w(e(P), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: o[1] || (o[1] = (n) => e(M).retry())
          })
        ])) : b("", !0),
        e(K).error.value ? (i(), s("div", si, [
          ne(x(e(se)(e(K).error.value).message) + " ", 1),
          w(e(P), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: o[2] || (o[2] = (n) => e(K).retry())
          })
        ])) : e(M).loaded.value && e(K).loaded.value && !oe.value.length ? (i(), s("p", oi, x(z.value === "history" ? "No history yet." : "No comments yet."), 1)) : b("", !0),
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
              g("div", ri, [
                g("div", di, [
                  g("strong", null, x(e(ee)(n.comment.author) ?? "Person unavailable"), 1),
                  g("time", {
                    datetime: n.comment.created_at,
                    title: e(Ee)(n.comment.created_at)
                  }, x(e(Se)(n.comment.created_at, c.value)), 9, ci),
                  n.comment.edited_at ? (i(), s("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(Ee)(n.comment.edited_at)
                  }, "edited", 8, vi)) : b("", !0),
                  t.writable && H.value === n.comment.author && j.value !== n.comment.id ? (i(), s("span", mi, [
                    w(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Edit",
                      "aria-label": "Edit comment from " + e(Se)(n.comment.created_at, c.value),
                      disabled: t.locked,
                      onClick: (q) => ue(n.comment)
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
                  ])) : b("", !0)
                ]),
                ce.value === n.comment.id ? (i(), s("div", fi, [
                  o[19] || (o[19] = g("span", null, "Delete this comment?", -1)),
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
                    onClick: o[3] || (o[3] = (q) => ce.value = void 0)
                  })
                ])) : b("", !0),
                j.value === n.comment.id ? (i(), D(vt, {
                  key: 1,
                  modelValue: S.value,
                  "onUpdate:modelValue": o[5] || (o[5] = (q) => S.value = q),
                  mentions: R.value,
                  "onUpdate:mentions": o[6] || (o[6] = (q) => R.value = q),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: t.locked,
                  onSubmit: (q) => Ce(n.comment),
                  onCancel: o[7] || (o[7] = (q) => j.value = void 0)
                }, {
                  actions: X(() => [
                    w(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: o[4] || (o[4] = (q) => j.value = void 0)
                    }),
                    w(e(P), {
                      type: "button",
                      size: "small",
                      label: "Save",
                      disabled: t.locked || !S.value.trim(),
                      onClick: (q) => Ce(n.comment)
                    }, null, 8, ["disabled", "onClick"])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (i(), D(wt, {
                  key: 2,
                  source: n.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (i(), s(U, { key: 1 }, [
              o[21] || (o[21] = g("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              g("span", yi, [
                g("strong", null, x(e(ee)(n.entry.actor) ?? "Person unavailable"), 1),
                ne(" " + x(ye(n).charAt(0).toLowerCase() + ye(n).slice(1)) + " ", 1),
                n.entry.kind !== "created" && (n.entry.before != null || n.entry.after != null) ? (i(), s(U, { key: 0 }, [
                  w(ze, {
                    field: n.field,
                    value: n.entry.before,
                    name: e(ee)
                  }, null, 8, ["field", "value", "name"]),
                  o[20] || (o[20] = g("span", { "aria-label": "changed to" }, "→", -1)),
                  w(ze, {
                    field: n.field,
                    value: n.entry.after,
                    name: e(ee)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : b("", !0),
                g("time", {
                  datetime: n.entry.at,
                  title: e(Ee)(n.entry.at)
                }, x(e(Se)(n.entry.at, c.value)), 9, bi)
              ])
            ], 64))
          ], 2))), 128))
        ])) : b("", !0),
        z.value !== "history" && e(M).after.value ? (i(), D(e(P), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(M).pending.value,
          onClick: o[8] || (o[8] = (n) => e(M).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        t.writable && z.value !== "history" ? (i(), s("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Re(Pe, ["prevent"])
        }, [
          w(vt, {
            modelValue: m.value,
            "onUpdate:modelValue": o[9] || (o[9] = (n) => m.value = n),
            mentions: C.value,
            "onUpdate:mentions": o[10] || (o[10] = (n) => C.value = n),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: t.locked,
            onSubmit: Pe,
            onCancel: o[11] || (o[11] = (n) => m.value = "")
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
        ], 32)) : b("", !0)
      ], 8, ai)) : y.value === "relationships" ? (i(), s("div", {
        key: 1,
        id: e(v) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        o[23] || (o[23] = g("h3", null, "Child issues", -1)),
        e(E).pending.value && !e(E).loaded.value ? (i(), s("p", pi, "Loading child issues…")) : b("", !0),
        e(E).error.value ? (i(), s("div", hi, [
          ne(x(e(se)(e(E).error.value).message) + " ", 1),
          w(e(P), {
            text: "",
            size: "small",
            label: "Retry child issues",
            onClick: o[12] || (o[12] = (n) => e(E).retry())
          })
        ])) : e(E).loaded.value && !e(E).rows.value.length ? (i(), s("p", gi, "No child issues.")) : b("", !0),
        e(E).rows.value.length ? (i(), s("ul", wi, [
          (i(!0), s(U, null, Q(e(E).rows.value, (n) => (i(), s("li", {
            key: n.id
          }, [
            g("a", {
              class: "kanban-issue-link",
              href: e(Be) + "/" + e(Ke)(t.board, n.id),
              onClick: (q) => ve(q, n.id)
            }, x(n.key) + " · " + x(e(le)(n)), 9, $i),
            g("small", null, x(e(we)(t.schema, n)), 1)
          ]))), 128))
        ])) : b("", !0),
        e(E).after.value ? (i(), D(e(P), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(E).pending.value,
          onClick: o[13] || (o[13] = (n) => e(E).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        g("div", xi, [
          o[22] || (o[22] = g("h3", null, "Linked issues", -1)),
          t.writable && t.schema.relation_types.length && p.value === void 0 ? (i(), D(e(P), {
            key: 0,
            type: "button",
            label: "Link an issue",
            text: "",
            size: "small",
            disabled: t.locked,
            onClick: o[14] || (o[14] = (n) => p.value = "")
          }, {
            icon: X(({ class: n }) => [
              w(e(_), {
                icon: "tabler:plus",
                class: je(n),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"])) : b("", !0)
        ]),
        t.writable && p.value !== void 0 ? (i(), D(ei, {
          key: p.value,
          work: t.work,
          board: t.board,
          schema: t.schema,
          item: t.item.id,
          linked: B.value,
          locked: t.locked,
          relation: p.value || void 0,
          onCancel: o[15] || (o[15] = (n) => p.value = void 0),
          onLink: o[16] || (o[16] = (n) => t.submit([n], () => {
            p.value = void 0;
          }))
        }, null, 8, ["work", "board", "schema", "item", "linked", "locked", "relation"])) : b("", !0),
        W.value.pending.value && !W.value.loaded.value ? (i(), s("p", Ci, "Loading links…")) : b("", !0),
        W.value.error.value ? (i(), s("div", Si, [
          ne(x(e(se)(W.value.error.value).message) + " ", 1),
          w(e(P), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: o[17] || (o[17] = (n) => W.value.retry())
          })
        ])) : W.value.loaded.value && !B.value.length && p.value === void 0 ? (i(), s("p", zi, "No linked issues.")) : b("", !0),
        B.value.length ? (i(), s("ul", Ri, [
          (i(!0), s(U, null, Q(B.value, (n, q) => (i(), s("li", {
            key: n.type + n.outward + (n.item ?? q),
            class: "issue-link-row"
          }, [
            g("span", Pi, x(n.label), 1),
            n.item && n.board ? (i(), s("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Be) + "/" + e(Ke)(n.board, n.item),
              title: n.peer ? e(le)(n.peer) : void 0,
              "aria-label": n.peer ? void 0 : n.label + ", open linked issue " + (q + 1),
              onClick: (be) => ve(be, n.item, n.board)
            }, x(n.peer ? n.peer.key + " · " + e(le)(n.peer) : "Open issue"), 9, Ii)) : (i(), s("span", Ai, "An issue you cannot see")),
            n.peer ? (i(), s("small", Li, x(e(we)(t.schema, n.peer)), 1)) : b("", !0),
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
            }, 8, ["aria-label", "disabled", "onClick"])) : b("", !0)
          ]))), 128))
        ])) : b("", !0),
        W.value.after.value ? (i(), D(e(P), {
          key: 10,
          text: "",
          label: "Load more links",
          size: "small",
          loading: W.value.pending.value,
          onClick: o[18] || (o[18] = (n) => W.value.load(!0))
        }, null, 8, ["loading"])) : b("", !0)
      ], 8, ki)) : y.value === "runs" ? (i(), s("div", {
        key: 2,
        id: e(v) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        w(Ha, {
          work: t.work,
          board: t.board,
          item: t.item,
          schema: t.schema,
          sequence: t.sequence,
          onDenied: J
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, Di)) : b("", !0)
    ]));
  }
}), ge = 320, Ue = 760, qi = 320;
function Mi(t) {
  const k = O(480), r = O(Ue), l = I(() => Math.max(ge, Math.min(r.value, k.value)));
  let h, v = !1, $ = !1, y;
  function p() {
    if (h)
      try {
        localStorage.setItem(h, String(k.value));
      } catch {
      }
  }
  async function m() {
    try {
      const c = await xt();
      if (!c) return;
      if (h = "work-kanban.issue-panel-width." + c, $) p();
      else {
        const V = Number(localStorage.getItem(h));
        Number.isFinite(V) && V >= ge && V <= Ue && (k.value = V);
      }
    } catch {
    }
  }
  fe(t, (c, V, J) => {
    if (!c) return;
    const M = (E) => {
      r.value = Math.max(ge, Math.min(Ue, E - qi));
    }, K = new ResizeObserver(([E]) => M(E.contentRect.width));
    K.observe(c), J(() => K.disconnect()), v || (v = !0, m());
  }, { immediate: !0, flush: "post" });
  function C(c) {
    k.value = Math.max(ge, Math.min(r.value, Math.round(c))), $ = !0;
  }
  function z() {
    const c = t();
    return c && getComputedStyle(c).direction === "rtl" ? -1 : 1;
  }
  function H(c) {
    if (c.button !== 0 || !c.isPrimary) return;
    const V = c.currentTarget;
    V.focus({ preventScroll: !0 }), V.setPointerCapture(c.pointerId), y = { id: c.pointerId, x: c.clientX, width: l.value, direction: z() }, c.preventDefault();
  }
  function j(c) {
    y?.id === c.pointerId && C(y.width + (y.x - c.clientX) * y.direction);
  }
  function S(c) {
    y?.id === c.pointerId && (y = void 0, $ && p());
  }
  function R(c) {
    const V = (c.shiftKey ? 64 : 16) * z(), J = {
      ArrowLeft: l.value + V,
      ArrowRight: l.value - V,
      Home: ge,
      End: r.value
    };
    Object.hasOwn(J, c.key) && (c.preventDefault(), C(J[c.key]), p());
  }
  return { width: l, minimum: ge, available: r, start: H, move: j, stop: S, key: R };
}
const Ei = ["data-full-page", "role", "aria-labelledby"], Ni = ["aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], Bi = ["id", "data-scrolled"], Ki = { class: "kx-drawer-h kanban-issue-header" }, Vi = ["id"], Fi = ["title"], Ti = { class: "kanban-issue-header-actions" }, Ui = { class: "kx-drawer-b kanban-issue-body" }, ji = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, Wi = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, Hi = ["href", "aria-disabled"], Gi = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, Ji = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, Xi = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, Zi = { key: 0 }, Yi = {
  key: 4,
  class: "kanban-issue-blockers",
  role: "group",
  "aria-label": "Blocked by"
}, Qi = ["href", "title", "onClick"], _i = { class: "kanban-issue-fields" }, el = {
  key: 0,
  class: "kanban-status-anchor"
}, tl = ["data-status-tone"], al = { class: "kanban-status-options" }, il = ["id"], ll = {
  key: 2,
  class: "kanban-issue-approval"
}, nl = { key: 0 }, sl = { class: "kx-head-sub" }, ol = { class: "kanban-issue-form-actions" }, ul = { class: "kanban-issue-fields" }, rl = { class: "kx-head-sub" }, dl = {
  key: 8,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, cl = { class: "kx-head-sub" }, xl = /* @__PURE__ */ xe({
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
  setup(t, { expose: k, emit: r }) {
    const l = t, h = r, v = de(), $ = de(), y = O(!1), p = de(), m = de(), C = de(), z = Mi(() => l.surface), H = O(), j = O(!1), S = O(), R = O(!1);
    function c(a) {
      R.value = a.currentTarget.scrollTop > 0;
    }
    const V = Ve(), J = ct(), M = ct(), K = Ht(/* @__PURE__ */ new Map()), E = I(() => l.issue ? K.get(l.issue) : void 0), ee = I(() => E.value?.saving ?? !1), W = I(() => E.value?.command.uncertain ?? !1), B = I(() => ee.value || W.value), T = I(() => sa(l.schema)), A = I(() => {
      const a = l.summaryItem;
      if (v.value?.item.id === l.issue) return v.value?.item;
      if (!a || a.id !== l.issue || he(m.value)) return;
      const { id: d, key: u, type: L, state: Z, version: F, parent: Y } = a, N = { title: oa(a) };
      Object.hasOwn(a.values, "assignee") && (N.assignee = ot(a.values.assignee));
      const ie = Object.fromEntries(Object.keys(N).map((pe) => [pe, "visible"]));
      return { id: d, key: u, type: L, state: Z, version: F, parent: Y, values: N, value_states: ie };
    }), te = I(() => T.value.item_types.find((a) => a.id === A.value?.type)), Pe = I(() => T.value.processes.find((a) => a.id === te.value?.process)), oe = I(() => Pe.value?.states.find((a) => a.id === A.value?.state)), ue = I(() => A.value ? ua(T.value, A.value) : []), Ce = I(() => ue.value.filter((a) => v.value?.field_edit?.[a.code] === "editable")), ce = I(() => ue.value.filter((a) => ra(a) || oe.value?.require?.includes(a.code))), Ie = I(() => ue.value.filter((a) => !ce.value.includes(a))), ve = $e(async (a) => {
      const d = l.issue;
      if (!d) return { rows: [] };
      const u = l.board.board_id, L = await l.work.boardRead(u, "list_links", { item: { id: d }, limit: 50, after: a });
      return { rows: await Ja(l.work, u, Ga(T.value, u, d, L.links)), after: L.after };
    }, (a) => JSON.stringify([a.type, a.outward, a.board, a.item])), ye = I(() => Za(T.value, ve.rows.value)), f = O();
    function o() {
      H.value?.hide(), f.value?.openLinkForm("blocks:inward");
    }
    const n = I(() => v.value ? da(T.value, v.value, ye.value.map((a) => a.peer.key)) : []), q = I(() => ue.value.find((a) => a.code === "title") ?? ue.value.find((a) => a.code === "name")), be = I(() => ue.value.find((a) => a.code === "description")), Ct = I(() => ce.value.filter((a) => !["title", "name", "description"].includes(a.code))), ae = de(), re = I(() => l.board.access.write && v.value?.access.write === !0), St = I(() => l.summaryAssignee && ot(l.summaryItem?.values.assignee));
    function Ge(a) {
      const d = St.value, u = We(a);
      if (d && u?.id === d.id && u.kind === d.kind) return l.summaryAssignee;
    }
    const zt = ht(() => [
      ...ue.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => A.value?.values[a.code]),
      ...A.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Ge(a))), Rt = (a) => Ge(a) ?? zt(a), G = O(), Pt = I(() => T.value.fields.filter((a) => G.value?.fields.includes(a.code))), It = I(() => l.plannedMove?.operations.find((a) => a.op === "transition"));
    function Je() {
      v.value = void 0, $.value = void 0, G.value = void 0, ae.value = void 0;
    }
    function Xe(a) {
      he(a) && (J(), M(), Je(), y.value = !1, m.value = a, h("denied", a));
    }
    async function Ze(a) {
      const d = M();
      if (p.value = void 0, $.value = void 0, !!a)
        try {
          const u = await dt(l.work, l.board.board_id, a);
          d() && ($.value = u.item);
        } catch (u) {
          d() && !he(u) && (p.value = u);
        }
    }
    async function ke(a, d = !1, u) {
      const L = l.issue;
      if (!L) return;
      const Z = J();
      y.value = !0, m.value = void 0;
      try {
        const F = l.board.board_id, Y = l.board.access.write, ie = await ((d ? l.initialIssue?.(F, L, Y, a) : void 0) ?? dt(l.work, F, L, Y, a, u));
        if (!Z()) return;
        v.value = ie, ve.load(), !ie.access.write && !W.value && (G.value = void 0, ae.value = void 0), (a === void 0 || $.value?.id !== ie.item.parent) && Ze(ie.item.parent);
        const pe = It.value;
        if (pe && pe.item === L && !G.value) {
          const lt = pt(ie.transitions).find((De) => De.id === pe.transition && De.region === pe.region);
          lt ? it(lt, l.plannedMove?.operations.map((De) => ({ ...De }))) : C.value = new Error("This issue cannot move to that status. Review its workflow and try again.");
        }
      } catch (F) {
        Z() && (m.value = F, Xe(F));
      } finally {
        Z() && (y.value = !1);
      }
    }
    k({
      openedItem: I(() => v.value?.item),
      refresh: (a) => {
        if (l.issue && !he(m.value)) return ke(a);
      }
    });
    function At(a) {
      J(), M(), H.value?.hide(), Je(), ve.reset(), y.value = !1, p.value = void 0, m.value = void 0, C.value = E.value?.problem, a && (ke(l.sequence, !0), Me(() => {
        S.value?.focus({ preventScroll: !0 });
        const d = S.value?.parentElement;
        d && (d.scrollTop = 0);
      }));
    }
    fe(
      [() => l.issue, () => l.sequence, () => l.board.access.write, () => l.plannedMove],
      ([a, d, u, L], [Z, F, Y, N]) => {
        a !== Z ? At(a) : a && (d !== F || u !== Y || L && L !== N) && ke(d);
      },
      { immediate: !0 }
    ), Gt(() => {
      J(), M();
    });
    function Ye(a, d) {
      B.value || h("open", a, d);
    }
    function Qe(a, d) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), d && Ye(d));
    }
    function Lt(a) {
      Qe(a, $.value?.id);
    }
    function _e() {
      B.value || h("close");
    }
    function Dt() {
      S.value?.focus({ preventScroll: !0 }), ke();
    }
    async function Ot() {
      const a = A.value;
      if (!a || B.value) return;
      const d = await l.work.boardRead(l.board.board_id, "count", { where: { field: "parent", op: "eq", value: a.id } }).then((L) => L.total, () => 0);
      await _t.confirm({
        header: "Delete issue",
        message: `${a.key} “${le(a)}” goes to the trash with its comments and history${d ? ` and its ${d === 1 ? "child issue" : d + " child issues"}` : ""}. An administrator or an agent can restore it until the board empties its trash.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await me([{ op: "delete", item: a.id }], () => h("close"));
    }
    let et = !1;
    function qt() {
      et = j.value;
    }
    function Mt(a) {
      a.defaultPrevented || B.value || (et ? H.value?.hide() : G.value ? Fe() : _e());
    }
    function Et(a) {
      !A.value || !tt(a) || B.value || G.value || ae.value || (ae.value = { field: a.code, item: A.value, value: A.value.values[a.code] }, C.value = void 0);
    }
    function tt(a) {
      return re.value && Ce.value.includes(a);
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
        onEdit: () => Et(a),
        onInput: Nt,
        onCommit: Bt,
        onCancel: Le
      };
    }
    function Nt(a) {
      ae.value && (ae.value = { ...ae.value, value: a });
    }
    function Le() {
      ae.value = void 0, C.value = void 0;
    }
    async function Bt() {
      const a = ae.value;
      if (!a || B.value) return;
      if (!Ce.value.some((u) => u.code === a.field)) return Le();
      const d = va(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!d.values && !d.clear) return Le();
      await me([{ op: "set", item: a.item.id, expect_version: a.item.version, ...d }], Le);
    }
    function Fe() {
      G.value = void 0, C.value = void 0, l.plannedMove && h("moveFinished");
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
      if (!re.value || ee.value || !A.value || W.value && !u) return !1;
      const L = A.value.id, Z = l.board.board_id, F = E.value ?? {
        command: new ma((N) => ba(l.work, Z, N)),
        saving: !1,
        success: d,
        removes: a.some((N) => N.op === "delete")
      };
      K.set(L, { ...F, saving: !0 }), C.value = void 0;
      let Y;
      try {
        const N = await F.command.submit({ ops: a }), ie = N.seq ?? N.as_of;
        return l.issue === L && (F.success?.(), F.removes || await ke(ie, !1, N.token)), h("changed", ie, !1, N.token), !0;
      } catch (N) {
        return Y = N, l.issue === L && (C.value = N, he(N) && (v.value && (v.value = { ...v.value, access: { ...v.value.access, write: !1 }, field_edit: void 0 }), await ke())), he(N) && h("denied", N), !1;
      } finally {
        F.command.uncertain ? K.set(L, { ...F, saving: !1, problem: Y }) : K.delete(L);
      }
    }
    async function Ft() {
      W.value && await me([], void 0, !0);
    }
    function it(a, d) {
      if (!v.value || !re.value || B.value) return;
      const u = fa(T.value, v.value, a.id, a.region);
      if (!u) return;
      const L = v.value.item, [Z, ...F] = d ?? [{ op: "transition", item: L.id, transition: a.id, region: a.region }], Y = [{ ...Z, expect_version: L.version }, ...F];
      !u.length && !d ? me(Y) : G.value = { fields: u.map((N) => N.code), values: {}, operations: Y };
    }
    function Tt() {
      const a = G.value;
      if (!a || !re.value || B.value || a.fields.some((L) => !ya(a.values[L]))) return;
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
      t.fullPage ? b("", !0) : (i(), s("div", {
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
      }, null, 40, Ni)),
      g("div", {
        id: e(V) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": R.value || void 0,
        onScrollPassive: c
      }, [
        g("header", Ki, [
          A.value ? (i(), D(ca, {
            key: 0,
            type: A.value.type,
            label: te.value?.title
          }, null, 8, ["type", "label"])) : b("", !0),
          g("div", {
            id: e(V) + "-identity",
            ref_key: "header",
            ref: S,
            class: "kx-drawer-title kx-focus-outline kanban-issue-identity",
            tabindex: "-1"
          }, [
            g("span", null, x(A.value?.key ?? "Issue details"), 1)
          ], 8, Vi),
          te.value ? (i(), s("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: te.value.title
          }, x(te.value.title), 9, Fi)) : b("", !0),
          g("div", Ti, [
            A.value ? (i(), D(e(P), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": t.fullPage ? "Open side panel" : "Open full page",
              title: t.fullPage ? "Open side panel" : "Open full page",
              disabled: B.value,
              onClick: d[6] || (d[6] = (u) => h("fullPage", !t.fullPage))
            }, {
              icon: X(() => [
                w(e(_), {
                  icon: t.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : b("", !0),
            A.value ? (i(), D(e(P), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: t.copyStatus || "Copy link",
              onClick: d[7] || (d[7] = (u) => h("copy"))
            }, {
              icon: X(() => [
                w(e(_), {
                  icon: t.copyStatus === "Issue link copied." ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : b("", !0),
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
            }, 8, ["disabled"])) : b("", !0),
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
        g("div", Ui, [
          m.value ? (i(), s("div", ji, [
            ne(x(e(se)(m.value, T.value).message) + " ", 1),
            w(e(P), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry issue",
              onClick: Dt
            })
          ])) : b("", !0),
          y.value && !A.value ? (i(), D(ut, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : b("", !0),
          A.value ? (i(), s(U, { key: 2 }, [
            A.value.parent ? (i(), s("nav", Wi, [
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
              }, x($.value.key) + " · " + x(e(le)($.value)), 9, Hi)) : p.value ? (i(), s(U, { key: 1 }, [
                d[12] || (d[12] = g("span", null, "Parent issue could not be loaded.", -1)),
                w(e(P), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: d[8] || (d[8] = (u) => Ze(A.value.parent))
                })
              ], 64)) : (i(), s("span", Gi, "Loading parent issue…"))
            ])) : b("", !0),
            q.value ? (i(), D(Oe, Te({ key: 1 }, Ae(q.value), {
              heading: e(le)(A.value)
            }), null, 16, ["heading"])) : (i(), s("h2", Ji, x(e(le)(A.value)), 1)),
            C.value ? (i(), s("div", Xi, [
              ne(x(e(se)(C.value, T.value).message) + " ", 1),
              e(se)(C.value, T.value).code ? (i(), s("small", Zi, x(e(se)(C.value, T.value).code), 1)) : b("", !0),
              W.value ? (i(), D(e(P), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: ee.value,
                onClick: Ft
              }, null, 8, ["loading"])) : b("", !0)
            ])) : b("", !0),
            ye.value.length ? (i(), s("div", Yi, [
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
                    title: e(le)(u.peer),
                    onClick: (L) => Qe(L, u.item)
                  }, x(u.peer.key) + " · " + x(e(le)(u.peer)), 9, Qi),
                  g("small", null, x(e(we)(T.value, u.peer)), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            g("dl", _i, [
              g("div", null, [
                d[14] || (d[14] = g("dt", { class: "kx-head-sub" }, "Status", -1)),
                g("dd", null, [
                  re.value && (n.value.length || A.value.gate?.can_approve) ? (i(), s("div", el, [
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
                          "data-status-tone": e(rt)(oe.value),
                          "aria-hidden": "true"
                        }, null, 8, tl),
                        g("span", null, x(e(we)(T.value, A.value)), 1),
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
                        g("ul", al, [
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
                            }, x(L), 9, il)) : b("", !0),
                            Z ? (i(), D(e(P), {
                              key: 1,
                              type: "button",
                              text: "",
                              size: "small",
                              label: "Link what blocks it",
                              onClick: o
                            })) : b("", !0)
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
                        })) : b("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (i(), D(pa, {
                    key: 1,
                    label: e(we)(T.value, A.value),
                    tone: e(rt)(oe.value)
                  }, null, 8, ["label", "tone"])),
                  A.value.gate ? (i(), s("small", ll, [
                    ne(x(A.value.gate.approvals.filter((u) => u.decision === "approve").length) + " approvals", 1),
                    oe.value?.release_when?.approvals ? (i(), s("span", nl, " of " + x(oe.value.release_when.approvals.min) + " required", 1)) : b("", !0)
                  ])) : b("", !0)
                ])
              ]),
              (i(!0), s(U, null, Q(Ct.value, (u) => (i(), s("div", {
                key: u.code
              }, [
                g("dt", sl, x(u.title), 1),
                g("dd", null, [
                  w(Oe, Te({ ref_for: !0 }, Ae(u)), null, 16)
                ])
              ]))), 128))
            ]),
            y.value && !v.value ? (i(), D(ut, {
              key: 5,
              variant: "issue",
              label: "Loading issue details…"
            })) : b("", !0),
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
                disabled: B.value || !re.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              g("div", ol, [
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
                  disabled: !re.value || W.value
                }, null, 8, ["loading", "disabled"])
              ])
            ], 32)) : b("", !0),
            Ie.value.length ? (i(), D(ea, {
              key: 7,
              label: "More fields"
            }, {
              default: X(() => [
                g("dl", ul, [
                  (i(!0), s(U, null, Q(Ie.value, (u) => (i(), s("div", {
                    key: u.code
                  }, [
                    g("dt", rl, x(u.title), 1),
                    g("dd", null, [
                      w(Oe, Te({ ref_for: !0 }, Ae(u)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : b("", !0),
            be.value ? (i(), s("section", dl, [
              g("h3", cl, x(be.value.title), 1),
              w(Oe, Xt(Zt(Ae(be.value))), null, 16)
            ])) : b("", !0),
            v.value ? (i(), D(Oi, {
              key: 9,
              ref_key: "streams",
              ref: f,
              links: e(ve),
              item: v.value.item,
              schema: T.value,
              board: t.board.board_id,
              work: t.work,
              writable: re.value,
              locked: B.value || !!G.value,
              sequence: t.sequence,
              submit: me,
              onOpen: Ye,
              onDenied: Xe
            }, null, 8, ["links", "item", "schema", "board", "work", "writable", "locked", "sequence"])) : b("", !0),
            v.value ? Yt(a.$slots, "extensions", {
              issue: v.value.item
            }, void 0, void 0, 10) : b("", !0)
          ], 64)) : b("", !0)
        ])
      ], 40, Bi)
    ], 44, Ei)) : b("", !0);
  }
});
export {
  xl as default
};
