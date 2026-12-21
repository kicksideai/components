import { defineComponent as xe, ref as M, computed as L, openBlock as l, createElementBlock as s, Fragment as j, renderList as Q, createBlock as D, unref as e, withCtx as J, createElementVNode as $, toDisplayString as w, createCommentVNode as b, useId as Fe, watch as ye, nextTick as Ne, createVNode as C, isRef as ot, resolveDynamicComponent as Wt, normalizeClass as We, createTextVNode as ne, onMounted as Ht, withModifiers as Pe, createSlots as Gt, shallowRef as ce, shallowReactive as Jt, onScopeDispose as Xt, withKeys as rt, normalizeStyle as Zt, mergeProps as Ue, normalizeProps as Yt, guardReactiveProps as Qt, renderSlot as _t } from "vue";
import { e as He, _ as ht, g as ea, r as ta, a as Ce, b as oe, i as Be, w as gt, q as Ge, u as Je, t as se, h as aa, j as wt, k as la, l as ia, m as Ke, n as Ve, s as $e, c as na, o as ge, v as sa, x as ut, y as oa, z as ra, A as ua, B as da, C as dt, D as ct, E as vt, F as ca, K as va, G as ma, p as fa, d as ya, H as mt } from "./kanban-page-DoI6yhEA.js";
import { Icon as ee } from "@iconify/vue";
import { api as ba, host as ka } from "@wippy-fe/proxy";
import { _ as pa } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import z from "primevue/button";
import ha from "primevue/popover";
import { _ as ga } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
import { _ as $t, a as Ct, e as Ee, r as ze, b as ft } from "./FieldControl.vue_vue_type_script_setup_true_lang-DH7FhRzf.js";
import xt from "primevue/tag";
import yt from "primevue/select";
const wa = {
  key: 0,
  class: "issue-field-values"
}, $a = { dir: "auto" }, Ca = {
  key: 3,
  class: "issue-field-value",
  dir: "auto"
}, Re = /* @__PURE__ */ xe({
  __name: "FieldDisplay",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    name: { type: Function },
    marks: { type: Boolean }
  },
  setup(t) {
    const f = t, d = M(!1), o = L(() => Array.isArray(f.value) ? f.value.slice(0, d.value ? void 0 : 4) : []), i = L(() => f.marks && !Array.isArray(f.value) ? He(f.value) : void 0), h = L(() => Array.isArray(f.value) ? f.value.length - 4 : 0);
    function v(p) {
      if (p == null || p === "") return "—";
      const x = He(p);
      if (x) return f.name?.(x) ?? (x.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof p == "object") return "Referenced item";
      if (typeof p == "boolean") return p ? "Yes" : "No";
      const k = f.field?.options?.find((g) => g.id === p);
      if (k) return k.label ?? k.id;
      if (f.field?.form === "time" && typeof p == "string") {
        const g = new Date(/^\d{4}-\d{2}-\d{2}$/.test(p) ? p + "T00:00:00" : p);
        if (!Number.isNaN(g.valueOf())) return g.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
      }
      return String(p);
    }
    return (p, x) => Array.isArray(t.value) && t.value.length ? (l(), s("span", wa, [
      (l(!0), s(j, null, Q(o.value, (k, g) => (l(), D(e(xt), {
        key: g,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: J(() => [
          $("span", $a, w(v(k)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      h.value > 0 ? (l(), D(e(z), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: d.value ? "Show fewer" : "Show " + h.value + " more",
        "aria-label": (d.value ? "Show fewer " : "Show " + h.value + " more ") + (t.field?.title ?? "values"),
        "aria-expanded": d.value,
        onClick: x[0] || (x[0] = (k) => d.value = !d.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : b("", !0)
    ])) : i.value ? (l(), D(ht, {
      key: 1,
      id: i.value.id,
      name: v(i.value),
      text: ""
    }, null, 8, ["id", "name"])) : t.marks && t.field?.code === "priority" && typeof t.value == "string" && t.value ? (l(), D(ea, {
      key: 2,
      priority: t.value,
      label: v(t.value),
      text: ""
    }, null, 8, ["priority", "label"])) : (l(), s("span", Ca, w(v(Array.isArray(t.value) ? void 0 : t.value)), 1));
  }
}), xa = {
  key: 0,
  class: "kanban-issue-form-actions"
}, Sa = {
  key: 1,
  class: "kanban-rich-field"
}, za = ["aria-disabled"], Ra = {
  key: 2,
  class: "kanban-rich-empty"
}, Pa = ["aria-label", "title", "aria-disabled"], La = ["aria-label", "aria-disabled"], Aa = ["id"], Oa = ["id"], Ia = {
  key: 3,
  class: "kanban-inline-static"
}, qe = /* @__PURE__ */ xe({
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
    const d = t, o = f, i = M(), h = M(), v = M(), p = Fe(), x = L(() => Array.isArray(d.value) && d.value.length > 4), k = L(() => ta.includes(d.field.code)), g = L(() => typeof d.value == "string" ? d.value : "");
    let R = !1;
    ye(() => d.editing, async (O) => {
      await Ne(), O ? v.value?.focus() : R && h.value?.focus({ preventScroll: !0 }), R = !1;
    });
    function q(O) {
      O.relatedTarget instanceof Node && i.value?.contains(O.relatedTarget) || Ne(() => {
        d.editing && o("commit");
      });
    }
    function H(O) {
      if (!d.saving) {
        if (O.key === "Escape") {
          O.preventDefault(), O.stopPropagation(), R = !0, o("cancel");
          return;
        }
        O.key !== "Enter" || O.shiftKey || O.isComposing || !(O.target instanceof Element) || O.target.closest("button, wc-principal-picker") || k.value && !O.metaKey && !O.ctrlKey || (O.target instanceof HTMLTextAreaElement && O.preventDefault(), Ne(() => {
          !d.editing || i.value?.querySelector('[aria-expanded="true"]') || (R = !0, o("commit"));
        }));
      }
    }
    return (O, P) => t.editing ? (l(), s("div", {
      key: 0,
      ref_key: "editor",
      ref: i,
      class: "kanban-inline-editor",
      onFocusout: q,
      onKeydownCapture: H
    }, [
      C($t, {
        ref_key: "control",
        ref: v,
        field: t.field,
        "model-value": t.value,
        board: t.board,
        work: t.work,
        inline: "",
        disabled: t.saving,
        "onUpdate:modelValue": P[0] || (P[0] = (y) => o("input", y))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      k.value ? (l(), s("div", xa, [
        C(e(z), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: t.saving,
          onClick: P[1] || (P[1] = (y) => {
            ot(R) ? R.value = !0 : R = !0, o("cancel");
          })
        }, null, 8, ["disabled"]),
        C(e(z), {
          type: "button",
          label: "Save",
          size: "small",
          loading: t.saving,
          onClick: P[2] || (P[2] = (y) => {
            ot(R) ? R.value = !0 : R = !0, o("commit");
          })
        }, null, 8, ["loading"])
      ])) : b("", !0)
    ], 544)) : k.value && t.heading === void 0 ? (l(), s("div", Sa, [
      g.value ? (l(), D(Ct, {
        key: 0,
        source: g.value,
        collapsible: t.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : t.editable ? (l(), s("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": t.saving || void 0,
        onClick: P[3] || (P[3] = (y) => !t.saving && o("edit"))
      }, "Add " + w(t.field.title.toLowerCase()) + "…", 9, za)) : (l(), s("p", Ra, "No " + w(t.field.title.toLowerCase()) + ".", 1)),
      t.editable && g.value ? (l(), s("button", {
        key: 3,
        ref_key: "trigger",
        ref: h,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: P[4] || (P[4] = (y) => !t.saving && o("edit"))
      }, [
        C(e(ee), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Pa)) : b("", !0)
    ])) : (l(), D(Wt(t.heading !== void 0 ? "h2" : "div"), {
      key: 2,
      class: We({ "kanban-issue-title kx-title": t.heading !== void 0 }),
      "aria-labelledby": t.heading !== void 0 ? e(p) : void 0
    }, {
      default: J(() => [
        t.editable && x.value ? (l(), D(Re, {
          key: 0,
          field: t.field,
          value: t.value,
          name: t.name
        }, null, 8, ["field", "value", "name"])) : b("", !0),
        t.editable ? (l(), s("button", {
          key: 1,
          ref_key: "trigger",
          ref: h,
          type: "button",
          class: "kanban-inline-value kx-focus-outline",
          "aria-label": "Edit " + t.field.title,
          "aria-disabled": t.saving || void 0,
          onClick: P[5] || (P[5] = (y) => !t.saving && o("edit"))
        }, [
          t.heading !== void 0 ? (l(), s("span", {
            key: 0,
            id: e(p),
            dir: "auto"
          }, w(t.heading), 9, Aa)) : x.value ? (l(), D(e(ee), {
            key: 1,
            icon: "tabler:pencil",
            "aria-hidden": "true"
          })) : (l(), D(Re, {
            key: 2,
            field: t.field,
            value: t.value,
            name: t.name,
            marks: ""
          }, null, 8, ["field", "value", "name"]))
        ], 8, La)) : t.heading !== void 0 ? (l(), s("span", {
          key: 2,
          id: e(p),
          dir: "auto"
        }, w(t.heading), 9, Oa)) : (l(), s("span", Ia, [
          C(Re, {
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
let Me;
async function Da() {
  const { data: t } = await ba.get("/api/v1/user/me");
  return t.user?.id;
}
function St() {
  const t = Me ?? Da();
  return Me = t, t.catch(() => {
    Me === t && (Me = void 0);
  }), t;
}
const qa = {
  passed: { label: "Passed", severity: "success" },
  failed: { label: "Failed", severity: "danger" },
  canceled: { label: "Canceled", severity: "secondary" }
};
function bt(t) {
  return t.outcome ? qa[t.outcome] ?? { label: t.outcome.replace(/_/g, " "), severity: "secondary" } : t.retry_at ? { label: "Retry scheduled", severity: "warn" } : { label: "Running", severity: "info" };
}
function Ma(t) {
  if (typeof t == "string")
    try {
      const f = new URL(t);
      return f.protocol === "https:" || f.protocol === "http:" ? f.href : void 0;
    } catch {
      return;
    }
}
function Na(t, f) {
  const d = f.find((i) => i.code === t)?.title;
  if (d) return d;
  const o = t.replace(/[_-]+/g, " ").trim();
  return o ? o[0].toUpperCase() + o.slice(1) : t;
}
function kt(t, f = []) {
  return Object.entries(t.outputs ?? {}).map(([d, o]) => ({
    key: Na(d, f),
    text: typeof o == "string" ? o : JSON.stringify(o),
    href: Ma(o)
  }));
}
function Ea(t, f) {
  const d = t.item_types.find((o) => o.id === f)?.process;
  return t.processes.some((o) => o.id === d && o.states.some((i) => i.kind === "automated"));
}
const Ba = { class: "issue-runs" }, Ka = {
  key: 0,
  role: "status",
  class: "kanban-issue-pending"
}, Va = {
  key: 1,
  role: "alert"
}, Fa = {
  key: 2,
  class: "kanban-rich-empty"
}, Ta = {
  key: 3,
  class: "issue-stream-list issue-run-list"
}, Ua = { class: "issue-run-head" }, ja = ["title"], Wa = ["datetime", "title"], Ha = {
  key: 0,
  class: "issue-run-outputs"
}, Ga = ["title"], Ja = ["href"], Xa = /* @__PURE__ */ xe({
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
    const d = t, o = f, i = M(Date.now()), h = Ce(async (p) => {
      const x = await d.work.boardRead(
        d.board,
        "list_stage_runs",
        { item: { id: d.item.id }, limit: Be, after: p }
      );
      return { rows: gt(x.stage_runs), after: x.after };
    }, (p) => p.visit + ":" + p.attempt, (p) => o("denied", p)), v = L(() => new Map(d.schema.processes.flatMap((p) => p.states.map((x) => [x.id, x.name]))));
    return ye([() => d.item.id, () => d.sequence], ([p], [x]) => {
      i.value = Date.now(), p !== x && h.reset(), h.load();
    }, { immediate: !0 }), (p, x) => (l(), s("div", Ba, [
      e(h).pending.value && !e(h).loaded.value ? (l(), s("p", Ka, "Loading runs…")) : b("", !0),
      e(h).error.value ? (l(), s("div", Va, [
        ne(w(e(oe)(e(h).error.value).message) + " ", 1),
        C(e(z), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: x[0] || (x[0] = (k) => e(h).retry())
        })
      ])) : e(h).loaded.value && !e(h).rows.value.length ? (l(), s("p", Fa, "No runs yet.")) : b("", !0),
      e(h).rows.value.length ? (l(), s("ol", Ta, [
        (l(!0), s(j, null, Q(e(h).rows.value, (k) => (l(), s("li", {
          key: k.visit + ":" + k.attempt,
          class: "issue-run"
        }, [
          $("div", Ua, [
            $("span", {
              class: "issue-run-title",
              title: (v.value.get(k.state) ?? k.state) + ", attempt " + k.attempt
            }, w(v.value.get(k.state) ?? k.state) + " · Attempt " + w(k.attempt), 9, ja),
            C(e(xt), {
              value: e(bt)(k).label,
              severity: e(bt)(k).severity
            }, null, 8, ["value", "severity"]),
            $("time", {
              datetime: k.finished_at ?? k.started_at,
              title: e(Ee)(k.finished_at ?? k.started_at)
            }, w(e(ze)(k.finished_at ?? k.started_at, i.value)), 9, Wa)
          ]),
          e(kt)(k, t.schema.fields).length ? (l(), s("dl", Ha, [
            (l(!0), s(j, null, Q(e(kt)(k, t.schema.fields), (g) => (l(), s(j, {
              key: g.key
            }, [
              $("dt", null, w(g.key), 1),
              $("dd", {
                title: g.text
              }, [
                g.href ? (l(), s("a", {
                  key: 0,
                  href: g.href,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, w(g.text), 9, Ja)) : (l(), s(j, { key: 1 }, [
                  ne(w(g.text), 1)
                ], 64))
              ], 8, Ga)
            ], 64))), 128))
          ])) : b("", !0)
        ]))), 128))
      ])) : b("", !0),
      e(h).after.value ? (l(), D(e(z), {
        key: 4,
        text: "",
        label: "Load more runs",
        size: "small",
        loading: e(h).pending.value,
        onClick: x[1] || (x[1] = (k) => e(h).load(!0))
      }, null, 8, ["loading"])) : b("", !0)
    ]));
  }
});
function Za(t, f, d, o) {
  return o.map((i) => {
    const h = "item" in i.source && i.source.board === f && i.source.item === d, v = t.relation_types.find((x) => x.id === i.type), p = h ? i.target : i.source;
    return {
      type: i.type,
      outward: h,
      label: (h ? v?.outward : v?.inward) ?? i.type,
      ..."item" in p ? { item: p.item, board: p.board } : {}
    };
  });
}
async function Ya(t, f, d) {
  const o = [...new Set(d.filter((v) => v.item && v.board === f).map((v) => v.item))];
  if (!o.length) return d;
  const i = await Ge(t, f, { where: { field: "id", op: "in", value: o }, limit: o.length }), h = new Map(i.rows.map((v) => [v.id, v]));
  return d.map((v) => v.item && v.board === f ? { ...v, peer: h.get(v.item) } : v);
}
function Qa(t, f) {
  const d = t.processes.find((i) => i.id === t.item_types.find((h) => h.id === f.type)?.process);
  return (typeof f.state == "string" ? [f.state] : Object.values(f.state)).some((i) => !["completed", "canceled"].includes(d?.states.find((h) => h.id === i)?.category ?? ""));
}
function _a(t, f) {
  return f.filter((d) => d.type === "blocks" && !d.outward && d.peer && Qa(t, d.peer));
}
function el(t) {
  return t.relation_types.flatMap(({ id: f, outward: d, inward: o, symmetric: i }) => [
    ...i ? [] : [{ id: f + ":inward", type: f, outward: !1, label: o }],
    { id: f + ":outward", type: f, outward: !0, label: d }
  ]);
}
function tl(t, f, d) {
  const [o, i] = f.outward ? [t, d] : [d, t];
  return { op: "link", item: o, type: f.type, target: { item: i } };
}
function pt(t, f, d) {
  if (d.item) {
    if (d.outward) return { op: "unlink", item: f, type: d.type, target: { item: d.item, board: d.board } };
    if (d.board === t) return { op: "unlink", item: d.item, type: d.type, target: { item: f } };
  }
}
const al = ["aria-label"], ll = { class: "issue-link-actions" }, il = /* @__PURE__ */ xe({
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
    const d = Je(), o = t, i = f, h = Fe(), v = L(() => el(o.schema)), p = M(o.relation ?? v.value[0]?.id), x = L(() => v.value.find((P) => P.id === p.value)), k = M(), g = Ce((P) => Ge(o.work, o.board, {
      order: [{ field: "rank", dir: "asc" }],
      limit: Be,
      after: P
    }), (P) => P.id), R = M(), q = L(() => {
      const P = new Set(o.linked.filter((S) => S.type === x.value?.type && S.outward === x.value.outward).map((S) => S.item));
      return (R.value && !g.rows.value.some((S) => S.id === R.value.id) ? [R.value, ...g.rows.value] : g.rows.value).filter((S) => S.id !== o.item && !P.has(S.id)).map((S) => ({ id: S.id, label: S.key + " " + se(S) }));
    });
    ye(q, (P) => {
      k.value && !P.some((y) => y.id === k.value) && (k.value = void 0);
    }), Ht(() => {
      g.load();
    });
    async function H(P) {
      const y = P.trim().toUpperCase();
      !/^[A-Z][A-Z0-9]*-\d+$/.test(y) || g.rows.value.some((S) => S.key === y) || (R.value = await aa(o.work, o.board, y).then((S) => S.item, () => {
      }));
    }
    function O() {
      x.value && k.value && !o.locked && i("link", tl(o.item, x.value, k.value));
    }
    return (P, y) => (l(), s("form", {
      class: "issue-link-form",
      "aria-label": "Link " + e(d).a,
      onSubmit: Pe(O, ["prevent"])
    }, [
      C(e(yt), {
        modelValue: p.value,
        "onUpdate:modelValue": y[0] || (y[0] = (S) => p.value = S),
        "input-id": e(h) + "-relation",
        "aria-label": "Relationship",
        options: v.value,
        "option-label": "label",
        "option-value": "id",
        size: "small",
        disabled: t.locked,
        class: "issue-field-select"
      }, null, 8, ["modelValue", "input-id", "options", "disabled"]),
      C(e(yt), {
        modelValue: k.value,
        "onUpdate:modelValue": y[2] || (y[2] = (S) => k.value = S),
        "input-id": e(h) + "-issue",
        "aria-label": e(d).One,
        options: q.value,
        "option-label": "label",
        "option-value": "id",
        filter: "",
        size: "small",
        placeholder: "Choose " + e(d).a,
        "filter-placeholder": "Title or key",
        loading: e(g).pending.value,
        disabled: t.locked,
        class: "issue-field-select",
        "empty-message": "No other " + e(d).many,
        "empty-filter-message": "No match. Type a full key to find any other.",
        onFilter: y[3] || (y[3] = (S) => H(S.value))
      }, Gt({ _: 2 }, [
        e(g).after.value || e(g).error.value ? {
          name: "footer",
          fn: J(() => [
            C(e(z), {
              type: "button",
              size: "small",
              text: "",
              loading: e(g).pending.value,
              label: e(g).error.value ? e(oe)(e(g).error.value).message + " Retry" : "Load more " + e(d).many,
              onClick: y[1] || (y[1] = Pe((S) => e(g).error.value ? e(g).retry() : e(g).load(!0), ["stop"]))
            }, null, 8, ["loading", "label"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["modelValue", "input-id", "aria-label", "options", "placeholder", "loading", "disabled", "empty-message"]),
      $("div", ll, [
        C(e(z), {
          type: "button",
          label: "Cancel",
          size: "small",
          text: "",
          severity: "secondary",
          disabled: t.locked,
          onClick: y[4] || (y[4] = (S) => i("cancel"))
        }, null, 8, ["disabled"]),
        C(e(z), {
          type: "submit",
          label: "Link",
          size: "small",
          disabled: t.locked || !k.value || !x.value
        }, null, 8, ["disabled"])
      ])
    ], 40, al));
  }
}), nl = ["aria-label"], sl = ["id"], ol = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, rl = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, ul = {
  key: 2,
  role: "alert"
}, dl = {
  key: 3,
  role: "alert"
}, cl = {
  key: 4,
  class: "kanban-rich-empty"
}, vl = {
  key: 5,
  class: "issue-timeline"
}, ml = { class: "issue-comment-card" }, fl = { class: "issue-comment-head" }, yl = ["datetime", "title"], bl = ["title"], kl = {
  key: 1,
  class: "issue-comment-actions"
}, pl = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, hl = { class: "issue-event-text" }, gl = ["datetime", "title"], wl = ["id"], $l = {
  key: 0,
  role: "status"
}, Cl = {
  key: 1,
  role: "alert"
}, xl = { key: 2 }, Sl = {
  key: 3,
  class: "issue-stream-list"
}, zl = ["href", "onClick"], Rl = { class: "issue-section-head" }, Pl = {
  key: 6,
  role: "status"
}, Ll = {
  key: 7,
  role: "alert"
}, Al = { key: 8 }, Ol = {
  key: 9,
  class: "issue-stream-list"
}, Il = { class: "issue-link-relation" }, Dl = ["href", "title", "aria-label", "onClick"], ql = {
  key: 1,
  class: "issue-link-hidden"
}, Ml = { key: 2 }, Nl = ["id"], El = /* @__PURE__ */ xe({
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
  setup(t, { expose: f, emit: d }) {
    const o = Je(), i = t, h = d, v = Fe(), p = L(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...Ea(i.schema, i.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), x = M("activity"), k = M(), g = M(""), R = ce([]), q = M("all"), H = M(), O = M(), P = M(""), y = ce([]), S = M(Date.now());
    St().then((m) => {
      H.value = m;
    }, () => {
    });
    const X = () => ({ item: { id: i.item.id }, limit: Be }), _ = (m) => h("denied", m), N = Ce(async (m) => {
      const u = await i.work.boardRead(i.board, "list_comments", { ...X(), after: m });
      return { rows: u.comments, after: u.after };
    }, (m) => m.id, _), K = Ce(async (m) => {
      const u = await i.work.boardRead(i.board, "list_history", { ...X(), before: m });
      return { rows: u.entries, after: u.next };
    }, (m) => m.seq + ":" + m.n, _), T = Ce((m) => Ge(i.work, i.board, {
      where: { field: "parent", op: "eq", value: i.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Be,
      after: m
    }), (m) => m.id, _), te = wt(() => [
      ...N.rows.value.map((m) => m.author),
      ...K.rows.value.map((m) => m.actor)
    ]), W = L(() => i.links), V = L(() => W.value.rows.value);
    function U(m) {
      ae("relationships"), k.value = m ?? "";
    }
    f({ openLinkForm: U });
    function A(m) {
      const u = pt(i.board, i.item.id, m);
      u && i.submit([u]);
    }
    function ae(m, u = !1) {
      x.value = m;
      const n = (E) => {
        (u || !E.loaded.value && !E.pending.value) && E.load();
      };
      m === "activity" && (n(N), n(K)), m === "relationships" && n(T);
    }
    ye(() => i.item.id, () => {
      for (const m of [N, K, T]) m.reset();
      k.value = void 0, g.value = "", R.value = [], O.value = void 0, ae("activity");
    }, { immediate: !0 }), ye(() => i.sequence, () => {
      S.value = Date.now(), ae(x.value, !0);
    });
    async function Le() {
      const m = g.value.trim();
      if (i.locked || !i.writable || !m) return;
      const u = m.includes("@") ? R.value : [];
      await i.submit([{ op: "comment", item: i.item.id, body: m, ...u.length ? { mentions: u } : {} }], () => {
        g.value = "", R.value = [], N.load();
      });
    }
    const re = L(() => {
      const m = [];
      if (q.value !== "history")
        for (const u of N.rows.value) m.push({ kind: "comment", at: u.created_at, key: "c" + u.id, comment: u });
      if (q.value !== "comments")
        for (const u of la(i.schema, i.item, K.rows.value))
          m.push({ kind: "history", at: u.entry.at, key: "h" + u.entry.seq + ":" + u.entry.n, ...u });
      return m.sort((u, n) => u.at.localeCompare(n.at));
    });
    function ue(m) {
      O.value = m.id, P.value = m.body, y.value = m.mentions ?? [];
    }
    async function Se(m) {
      const u = P.value.trim();
      i.locked || !u || await i.submit([{ op: "comment", item: i.item.id, comment: m.id, body: u, mentions: y.value }], () => {
        O.value = void 0, N.load();
      });
    }
    const ve = M();
    async function Ae(m) {
      i.locked || await i.submit([{ op: "comment", item: i.item.id, comment: m.id, delete: !0 }], () => {
        ve.value = void 0, N.load();
      });
    }
    function me(m, u, n = i.board) {
      m.ctrlKey || m.metaKey || m.shiftKey || m.altKey || (m.preventDefault(), i.locked || h("open", u, n));
    }
    function be({ entry: m, field: u }) {
      return m.kind === "state" ? "Changed status" : m.field ? "Changed " + (u?.title ?? m.field) : m.kind === "approval.recorded" ? "Recorded an approval" : m.kind === "created" ? "Created the " + o.value.one : m.kind.replace(/[._]/g, " ");
    }
    return (m, u) => (l(), s("section", {
      class: "issue-streams",
      "aria-label": e(o).One + " activity"
    }, [
      C(ia, {
        value: x.value,
        label: e(o).One + " sections",
        items: p.value.map((n) => ({ ...n, controls: e(v) + "-" + n.value })),
        "onUpdate:value": ae
      }, null, 8, ["value", "label", "items"]),
      x.value === "activity" ? (l(), s("div", {
        key: 0,
        id: e(v) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        $("div", ol, [
          (l(), s(j, null, Q(["all", "comments", "history"], (n) => C(e(z), {
            key: n,
            type: "button",
            text: "",
            size: "small",
            severity: "secondary",
            label: n === "all" ? "All" : n === "comments" ? "Comments" : "History",
            "aria-pressed": q.value === n,
            onClick: (E) => q.value = n
          }, null, 8, ["label", "aria-pressed", "onClick"])), 64))
        ]),
        q.value !== "comments" && e(K).after.value ? (l(), D(e(z), {
          key: 0,
          text: "",
          size: "small",
          label: "Show earlier activity",
          loading: e(K).pending.value,
          onClick: u[0] || (u[0] = (n) => e(K).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        e(N).pending.value && !e(N).loaded.value || e(K).pending.value && !e(K).loaded.value ? (l(), s("p", rl, "Loading activity…")) : b("", !0),
        e(N).error.value ? (l(), s("div", ul, [
          ne(w(e(oe)(e(N).error.value).message) + " ", 1),
          C(e(z), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: u[1] || (u[1] = (n) => e(N).retry())
          })
        ])) : b("", !0),
        e(K).error.value ? (l(), s("div", dl, [
          ne(w(e(oe)(e(K).error.value).message) + " ", 1),
          C(e(z), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: u[2] || (u[2] = (n) => e(K).retry())
          })
        ])) : e(N).loaded.value && e(K).loaded.value && !re.value.length ? (l(), s("p", cl, w(q.value === "history" ? "No history yet." : "No comments yet."), 1)) : b("", !0),
        re.value.length ? (l(), s("ol", vl, [
          (l(!0), s(j, null, Q(re.value, (n) => (l(), s("li", {
            key: n.key,
            class: We(n.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            n.kind === "comment" ? (l(), s(j, { key: 0 }, [
              C(ht, {
                id: n.comment.author,
                name: e(te)(n.comment.author)
              }, null, 8, ["id", "name"]),
              $("div", ml, [
                $("div", fl, [
                  $("strong", null, w(e(te)(n.comment.author) ?? "Person unavailable"), 1),
                  $("time", {
                    datetime: n.comment.created_at,
                    title: e(Ee)(n.comment.created_at)
                  }, w(e(ze)(n.comment.created_at, S.value)), 9, yl),
                  n.comment.edited_at ? (l(), s("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(Ee)(n.comment.edited_at)
                  }, "edited", 8, bl)) : b("", !0),
                  t.writable && H.value === n.comment.author && O.value !== n.comment.id ? (l(), s("span", kl, [
                    C(e(z), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Edit",
                      "aria-label": "Edit comment from " + e(ze)(n.comment.created_at, S.value),
                      disabled: t.locked,
                      onClick: (E) => ue(n.comment)
                    }, null, 8, ["aria-label", "disabled", "onClick"]),
                    C(e(z), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Delete",
                      "aria-label": "Delete comment from " + e(ze)(n.comment.created_at, S.value),
                      disabled: t.locked,
                      onClick: (E) => ve.value = n.comment.id
                    }, null, 8, ["aria-label", "disabled", "onClick"])
                  ])) : b("", !0)
                ]),
                ve.value === n.comment.id ? (l(), s("div", pl, [
                  u[19] || (u[19] = $("span", null, "Delete this comment?", -1)),
                  C(e(z), {
                    type: "button",
                    size: "small",
                    severity: "danger",
                    label: "Delete comment",
                    disabled: t.locked,
                    onClick: (E) => Ae(n.comment)
                  }, null, 8, ["disabled", "onClick"]),
                  C(e(z), {
                    type: "button",
                    size: "small",
                    text: "",
                    severity: "secondary",
                    label: "Keep",
                    onClick: u[3] || (u[3] = (E) => ve.value = void 0)
                  })
                ])) : b("", !0),
                O.value === n.comment.id ? (l(), D(ft, {
                  key: 1,
                  modelValue: P.value,
                  "onUpdate:modelValue": u[5] || (u[5] = (E) => P.value = E),
                  mentions: y.value,
                  "onUpdate:mentions": u[6] || (u[6] = (E) => y.value = E),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: t.locked,
                  onSubmit: (E) => Se(n.comment),
                  onCancel: u[7] || (u[7] = (E) => O.value = void 0)
                }, {
                  actions: J(() => [
                    C(e(z), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: u[4] || (u[4] = (E) => O.value = void 0)
                    }),
                    C(e(z), {
                      type: "button",
                      size: "small",
                      label: "Save",
                      disabled: t.locked || !P.value.trim(),
                      onClick: (E) => Se(n.comment)
                    }, null, 8, ["disabled", "onClick"])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (l(), D(Ct, {
                  key: 2,
                  source: n.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (l(), s(j, { key: 1 }, [
              u[21] || (u[21] = $("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              $("span", hl, [
                $("strong", null, w(e(te)(n.entry.actor) ?? "Person unavailable"), 1),
                ne(" " + w(be(n).charAt(0).toLowerCase() + be(n).slice(1)) + " ", 1),
                n.entry.kind !== "created" && (n.entry.before != null || n.entry.after != null) ? (l(), s(j, { key: 0 }, [
                  C(Re, {
                    field: n.field,
                    value: n.entry.before,
                    name: e(te)
                  }, null, 8, ["field", "value", "name"]),
                  u[20] || (u[20] = $("span", { "aria-label": "changed to" }, "→", -1)),
                  C(Re, {
                    field: n.field,
                    value: n.entry.after,
                    name: e(te)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : b("", !0),
                $("time", {
                  datetime: n.entry.at,
                  title: e(Ee)(n.entry.at)
                }, w(e(ze)(n.entry.at, S.value)), 9, gl)
              ])
            ], 64))
          ], 2))), 128))
        ])) : b("", !0),
        q.value !== "history" && e(N).after.value ? (l(), D(e(z), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(N).pending.value,
          onClick: u[8] || (u[8] = (n) => e(N).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        t.writable && q.value !== "history" ? (l(), s("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Pe(Le, ["prevent"])
        }, [
          C(ft, {
            modelValue: g.value,
            "onUpdate:modelValue": u[9] || (u[9] = (n) => g.value = n),
            mentions: R.value,
            "onUpdate:mentions": u[10] || (u[10] = (n) => R.value = n),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: t.locked,
            onSubmit: Le,
            onCancel: u[11] || (u[11] = (n) => g.value = "")
          }, {
            actions: J(() => [
              C(e(z), {
                type: "submit",
                label: "Comment",
                "aria-label": "Post comment",
                size: "small",
                disabled: t.locked || !g.value.trim()
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["modelValue", "mentions", "disabled"])
        ], 32)) : b("", !0)
      ], 8, sl)) : x.value === "relationships" ? (l(), s("div", {
        key: 1,
        id: e(v) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        $("h3", null, "Child " + w(e(o).many), 1),
        e(T).pending.value && !e(T).loaded.value ? (l(), s("p", $l, "Loading child " + w(e(o).many) + "…", 1)) : b("", !0),
        e(T).error.value ? (l(), s("div", Cl, [
          ne(w(e(oe)(e(T).error.value).message) + " ", 1),
          C(e(z), {
            text: "",
            size: "small",
            label: "Retry child " + e(o).many,
            onClick: u[12] || (u[12] = (n) => e(T).retry())
          }, null, 8, ["label"])
        ])) : e(T).loaded.value && !e(T).rows.value.length ? (l(), s("p", xl, "No child " + w(e(o).many) + ".", 1)) : b("", !0),
        e(T).rows.value.length ? (l(), s("ul", Sl, [
          (l(!0), s(j, null, Q(e(T).rows.value, (n) => (l(), s("li", {
            key: n.id
          }, [
            $("a", {
              class: "kanban-issue-link",
              href: e(Ke) + "/" + e(Ve)(t.board, n.id),
              onClick: (E) => me(E, n.id)
            }, w(n.key) + " · " + w(e(se)(n)), 9, zl),
            $("small", null, w(e($e)(t.schema, n)), 1)
          ]))), 128))
        ])) : b("", !0),
        e(T).after.value ? (l(), D(e(z), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(T).pending.value,
          onClick: u[13] || (u[13] = (n) => e(T).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        $("div", Rl, [
          $("h3", null, "Linked " + w(e(o).many), 1),
          t.writable && t.schema.relation_types.length && k.value === void 0 ? (l(), D(e(z), {
            key: 0,
            type: "button",
            label: "Link " + e(o).a,
            text: "",
            size: "small",
            disabled: t.locked,
            onClick: u[14] || (u[14] = (n) => k.value = "")
          }, {
            icon: J(({ class: n }) => [
              C(e(ee), {
                icon: "tabler:plus",
                class: We(n),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label", "disabled"])) : b("", !0)
        ]),
        t.writable && k.value !== void 0 ? (l(), D(il, {
          key: k.value,
          work: t.work,
          board: t.board,
          schema: t.schema,
          item: t.item.id,
          linked: V.value,
          locked: t.locked,
          relation: k.value || void 0,
          onCancel: u[15] || (u[15] = (n) => k.value = void 0),
          onLink: u[16] || (u[16] = (n) => t.submit([n], () => {
            k.value = void 0;
          }))
        }, null, 8, ["work", "board", "schema", "item", "linked", "locked", "relation"])) : b("", !0),
        W.value.pending.value && !W.value.loaded.value ? (l(), s("p", Pl, "Loading links…")) : b("", !0),
        W.value.error.value ? (l(), s("div", Ll, [
          ne(w(e(oe)(W.value.error.value).message) + " ", 1),
          C(e(z), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: u[17] || (u[17] = (n) => W.value.retry())
          })
        ])) : W.value.loaded.value && !V.value.length && k.value === void 0 ? (l(), s("p", Al, "No linked " + w(e(o).many) + ".", 1)) : b("", !0),
        V.value.length ? (l(), s("ul", Ol, [
          (l(!0), s(j, null, Q(V.value, (n, E) => (l(), s("li", {
            key: n.type + n.outward + (n.item ?? E),
            class: "issue-link-row"
          }, [
            $("span", Il, w(n.label), 1),
            n.item && n.board ? (l(), s("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Ke) + "/" + e(Ve)(n.board, n.item),
              title: n.peer ? e(se)(n.peer) : void 0,
              "aria-label": n.peer ? void 0 : n.label + ", open linked " + e(o).one + " " + (E + 1),
              onClick: (ke) => me(ke, n.item, n.board)
            }, w(n.peer ? n.peer.key + " · " + e(se)(n.peer) : "Open " + e(o).one), 9, Dl)) : (l(), s("span", ql, w(e(o).One) + " you cannot see", 1)),
            n.peer ? (l(), s("small", Ml, w(e($e)(t.schema, n.peer)), 1)) : b("", !0),
            t.writable && e(pt)(t.board, t.item.id, n) ? (l(), D(e(z), {
              key: 3,
              type: "button",
              text: "",
              size: "small",
              severity: "secondary",
              class: "issue-unlink",
              "aria-label": "Remove link: " + n.label + " " + (n.peer?.key ?? e(o).one),
              title: "Remove link",
              disabled: t.locked,
              onClick: (ke) => A(n)
            }, {
              icon: J(() => [
                C(e(ee), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "disabled", "onClick"])) : b("", !0)
          ]))), 128))
        ])) : b("", !0),
        W.value.after.value ? (l(), D(e(z), {
          key: 10,
          text: "",
          label: "Load more links",
          size: "small",
          loading: W.value.pending.value,
          onClick: u[18] || (u[18] = (n) => W.value.load(!0))
        }, null, 8, ["loading"])) : b("", !0)
      ], 8, wl)) : x.value === "runs" ? (l(), s("div", {
        key: 2,
        id: e(v) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        C(Xa, {
          work: t.work,
          board: t.board,
          item: t.item,
          schema: t.schema,
          sequence: t.sequence,
          onDenied: _
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, Nl)) : b("", !0)
    ], 8, nl));
  }
});
async function Bl(t, f, d, o) {
  const { total: i } = await t.boardRead(f, "count", { where: { field: "parent", op: "eq", value: d.id } }), h = i ? ` and its ${i === 1 ? "child " + o.one : i + " child " + o.many}` : "";
  return `${d.key} “${se(d)}” goes to the trash with its comments and history${h}. An administrator or an agent can restore it until the board empties its trash.`;
}
const we = 320, je = 760, Kl = 320;
function Vl(t) {
  const f = M(480), d = M(je), o = L(() => Math.max(we, Math.min(d.value, f.value)));
  let i, h = !1, v = !1, p;
  function x() {
    if (i)
      try {
        localStorage.setItem(i, String(f.value));
      } catch {
      }
  }
  async function k() {
    try {
      const y = await St();
      if (!y) return;
      if (i = "work-kanban.issue-panel-width." + y, v) x();
      else {
        const S = Number(localStorage.getItem(i));
        Number.isFinite(S) && S >= we && S <= je && (f.value = S);
      }
    } catch {
    }
  }
  ye(t, (y, S, X) => {
    if (!y) return;
    const _ = (K) => {
      d.value = Math.max(we, Math.min(je, K - Kl));
    }, N = new ResizeObserver(([K]) => _(K.contentRect.width));
    N.observe(y), X(() => N.disconnect()), h || (h = !0, k());
  }, { immediate: !0, flush: "post" });
  function g(y) {
    f.value = Math.max(we, Math.min(d.value, Math.round(y))), v = !0;
  }
  function R() {
    const y = t();
    return y && getComputedStyle(y).direction === "rtl" ? -1 : 1;
  }
  function q(y) {
    if (y.button !== 0 || !y.isPrimary) return;
    const S = y.currentTarget;
    S.focus({ preventScroll: !0 }), S.setPointerCapture(y.pointerId), p = { id: y.pointerId, x: y.clientX, width: o.value, direction: R() }, y.preventDefault();
  }
  function H(y) {
    p?.id === y.pointerId && g(p.width + (p.x - y.clientX) * p.direction);
  }
  function O(y) {
    p?.id === y.pointerId && (p = void 0, v && x());
  }
  function P(y) {
    const S = (y.shiftKey ? 64 : 16) * R(), X = {
      ArrowLeft: o.value + S,
      ArrowRight: o.value - S,
      Home: we,
      End: d.value
    };
    Object.hasOwn(X, y.key) && (y.preventDefault(), g(X[y.key]), x());
  }
  return { width: o, minimum: we, available: d, start: q, move: H, stop: O, key: P };
}
const Fl = ["data-full-page", "role", "aria-labelledby"], Tl = ["aria-label", "aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], Ul = ["id", "data-scrolled"], jl = { class: "kx-drawer-h kanban-issue-header" }, Wl = ["id"], Hl = ["title"], Gl = { class: "kanban-issue-header-actions" }, Jl = { class: "kx-drawer-b kanban-issue-body" }, Xl = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, Zl = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, Yl = ["href", "aria-disabled"], Ql = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, _l = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, ei = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, ti = { key: 0 }, ai = {
  key: 4,
  class: "kanban-issue-blockers",
  role: "group",
  "aria-label": "Blocked by"
}, li = ["href", "title", "onClick"], ii = { class: "kanban-issue-fields" }, ni = {
  key: 0,
  class: "kanban-status-anchor"
}, si = ["data-status-tone"], oi = { class: "kanban-status-options" }, ri = ["id"], ui = {
  key: 2,
  class: "kanban-issue-approval"
}, di = { key: 0 }, ci = { class: "kx-head-sub" }, vi = { class: "kanban-issue-form-actions" }, mi = { class: "kanban-issue-fields" }, fi = { class: "kx-head-sub" }, yi = {
  key: 8,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, bi = { class: "kx-head-sub" }, Pi = /* @__PURE__ */ xe({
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
  setup(t, { expose: f, emit: d }) {
    const o = Je(), i = t, h = d, v = ce(), p = ce(), x = M(!1), k = ce(), g = ce(), R = ce(), q = Vl(() => i.surface), H = M(), O = M(!1), P = M(), y = M(!1);
    function S(a) {
      y.value = a.currentTarget.scrollTop > 0;
    }
    const X = Fe(), _ = mt(), N = mt(), K = Jt(/* @__PURE__ */ new Map()), T = L(() => i.issue ? K.get(i.issue) : void 0), te = L(() => T.value?.saving ?? !1), W = L(() => T.value?.command.uncertain ?? !1), V = L(() => te.value || W.value), U = L(() => na(i.schema)), A = L(() => {
      const a = i.summaryItem;
      if (v.value?.item.id === i.issue) return v.value?.item;
      if (!a || a.id !== i.issue || ge(g.value)) return;
      const { id: c, key: r, type: I, state: Z, version: F, parent: Y } = a, B = { title: sa(a) };
      Object.hasOwn(a.values, "assignee") && (B.assignee = ut(a.values.assignee));
      const ie = Object.fromEntries(Object.keys(B).map((he) => [he, "visible"]));
      return { id: c, key: r, type: I, state: Z, version: F, parent: Y, values: B, value_states: ie };
    }), ae = L(() => U.value.item_types.find((a) => a.id === A.value?.type)), Le = L(() => U.value.processes.find((a) => a.id === ae.value?.process)), re = L(() => Le.value?.states.find((a) => a.id === A.value?.state)), ue = L(() => A.value ? oa(U.value, A.value) : []), Se = L(() => ue.value.filter((a) => v.value?.field_edit?.[a.code] === "editable")), ve = L(() => ue.value.filter((a) => ra(a) || re.value?.require?.includes(a.code))), Ae = L(() => ue.value.filter((a) => !ve.value.includes(a))), me = Ce(async (a) => {
      const c = i.issue;
      if (!c) return { rows: [] };
      const r = i.board.board_id, I = await i.work.boardRead(r, "list_links", { item: { id: c }, limit: 50, after: a });
      return { rows: await Ya(i.work, r, Za(U.value, r, c, I.links)), after: I.after };
    }, (a) => JSON.stringify([a.type, a.outward, a.board, a.item])), be = L(() => _a(U.value, me.rows.value)), m = M();
    function u() {
      H.value?.hide(), m.value?.openLinkForm("blocks:inward");
    }
    const n = L(() => v.value ? ua(U.value, v.value, be.value.map((a) => a.peer.key)) : []), E = L(() => ue.value.find((a) => a.code === "title") ?? ue.value.find((a) => a.code === "name")), ke = L(() => ue.value.find((a) => a.code === "description")), zt = L(() => ve.value.filter((a) => !["title", "name", "description"].includes(a.code))), le = ce(), de = L(() => i.board.access.write && v.value?.access.write === !0), Rt = L(() => i.summaryAssignee && ut(i.summaryItem?.values.assignee));
    function Xe(a) {
      const c = Rt.value, r = He(a);
      if (c && r?.id === c.id && r.kind === c.kind) return i.summaryAssignee;
    }
    const Pt = wt(() => [
      ...ue.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => A.value?.values[a.code]),
      ...A.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Xe(a))), Lt = (a) => Xe(a) ?? Pt(a), G = M(), At = L(() => U.value.fields.filter((a) => G.value?.fields.includes(a.code))), Ot = L(() => i.plannedMove?.operations.find((a) => a.op === "transition"));
    function Ze() {
      v.value = void 0, p.value = void 0, G.value = void 0, le.value = void 0;
    }
    function Ye(a) {
      ge(a) && (_(), N(), Ze(), x.value = !1, g.value = a, h("denied", a));
    }
    async function Qe(a) {
      const c = N();
      if (k.value = void 0, p.value = void 0, !!a)
        try {
          const r = await vt(i.work, i.board.board_id, a);
          c() && (p.value = r.item);
        } catch (r) {
          c() && !ge(r) && (k.value = r);
        }
    }
    async function pe(a, c = !1, r) {
      const I = i.issue;
      if (!I) return;
      const Z = _();
      x.value = !0, g.value = void 0;
      try {
        const F = i.board.board_id, Y = i.board.access.write, ie = await ((c ? i.initialIssue?.(F, I, Y, a) : void 0) ?? vt(i.work, F, I, Y, a, r));
        if (!Z()) return;
        v.value = ie, me.load(), !ie.access.write && !W.value && (G.value = void 0, le.value = void 0), (a === void 0 || p.value?.id !== ie.item.parent) && Qe(ie.item.parent);
        const he = Ot.value;
        if (he && he.item === I && !G.value) {
          const st = gt(ie.transitions).find((De) => De.id === he.transition && De.region === he.region);
          st ? nt(st, i.plannedMove?.operations.map((De) => ({ ...De }))) : R.value = new Error("It cannot move to that status. Review the workflow and try again.");
        }
      } catch (F) {
        Z() && (g.value = F, Ye(F));
      } finally {
        Z() && (x.value = !1);
      }
    }
    f({
      openedItem: L(() => v.value?.item),
      refresh: (a) => {
        if (i.issue && !ge(g.value)) return pe(a);
      }
    });
    function It(a) {
      _(), N(), H.value?.hide(), Ze(), me.reset(), x.value = !1, k.value = void 0, g.value = void 0, R.value = T.value?.problem, a && (pe(i.sequence, !0), Ne(() => {
        P.value?.focus({ preventScroll: !0 });
        const c = P.value?.parentElement;
        c && (c.scrollTop = 0);
      }));
    }
    ye(
      [() => i.issue, () => i.sequence, () => i.board.access.write, () => i.plannedMove],
      ([a, c, r, I], [Z, F, Y, B]) => {
        a !== Z ? It(a) : a && (c !== F || r !== Y || I && I !== B) && pe(c);
      },
      { immediate: !0 }
    ), Xt(() => {
      _(), N();
    });
    function _e(a, c) {
      V.value || h("open", a, c);
    }
    function et(a, c) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), c && _e(c));
    }
    function Dt(a) {
      et(a, p.value?.id);
    }
    function tt() {
      V.value || h("close");
    }
    function qt() {
      P.value?.focus({ preventScroll: !0 }), pe();
    }
    async function Mt() {
      const a = A.value;
      if (!a || V.value) return;
      R.value = void 0;
      let c;
      try {
        c = await Bl(i.work, i.board.board_id, a, o.value);
      } catch (I) {
        i.issue === a.id && (R.value = I);
        return;
      }
      await ka.confirm({
        header: "Delete " + o.value.one,
        message: c,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await fe([{ op: "delete", item: a.id }], () => h("close"));
    }
    let at = !1;
    function Nt() {
      at = O.value;
    }
    function Et(a) {
      a.defaultPrevented || V.value || (at ? H.value?.hide() : G.value ? Te() : tt());
    }
    function Bt(a) {
      !A.value || !lt(a) || V.value || G.value || le.value || (le.value = { field: a.code, item: A.value, value: A.value.values[a.code] }, R.value = void 0);
    }
    function lt(a) {
      return de.value && Se.value.includes(a);
    }
    function Oe(a) {
      const c = le.value, r = c?.field === a.code;
      return {
        field: a,
        value: r ? c.value : A.value?.values[a.code],
        editable: lt(a),
        editing: r,
        saving: V.value || !!G.value,
        board: i.board.board_id,
        work: i.work,
        name: Lt,
        onEdit: () => Bt(a),
        onInput: Kt,
        onCommit: Vt,
        onCancel: Ie
      };
    }
    function Kt(a) {
      le.value && (le.value = { ...le.value, value: a });
    }
    function Ie() {
      le.value = void 0, R.value = void 0;
    }
    async function Vt() {
      const a = le.value;
      if (!a || V.value) return;
      if (!Se.value.some((r) => r.code === a.field)) return Ie();
      const c = ca(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!c.values && !c.clear) return Ie();
      await fe([{ op: "set", item: a.item.id, expect_version: a.item.version, ...c }], Ie);
    }
    function Te() {
      G.value = void 0, R.value = void 0, i.plannedMove && h("moveFinished");
    }
    function it(a) {
      return [X, "transition", a.id, a.region].filter(Boolean).join("-");
    }
    function Ft(a) {
      H.value?.hide(), nt(a);
    }
    function Tt() {
      H.value?.hide(), A.value && fe([{ op: "approve", item: A.value.id, visit: A.value.visit, decision: "approve" }]);
    }
    async function fe(a, c, r = !1) {
      if (!de.value || te.value || !A.value || W.value && !r) return !1;
      const I = A.value.id, Z = i.board.board_id, F = T.value ?? {
        command: new va((B) => ya(i.work, Z, B)),
        saving: !1,
        success: c,
        removes: a.some((B) => B.op === "delete")
      };
      K.set(I, { ...F, saving: !0 }), R.value = void 0;
      let Y;
      try {
        const B = await F.command.submit({ ops: a }), ie = B.seq ?? B.as_of;
        return i.issue === I && (F.success?.(), F.removes || await pe(ie, !1, B.token)), h("changed", ie, !1, B.token), !0;
      } catch (B) {
        return Y = B, i.issue === I && (R.value = B, ge(B) && (v.value && (v.value = { ...v.value, access: { ...v.value.access, write: !1 }, field_edit: void 0 }), await pe())), ge(B) && h("denied", B), !1;
      } finally {
        F.command.uncertain ? K.set(I, { ...F, saving: !1, problem: Y }) : K.delete(I);
      }
    }
    async function Ut() {
      W.value && await fe([], void 0, !0);
    }
    function nt(a, c) {
      if (!v.value || !de.value || V.value) return;
      const r = ma(U.value, v.value, a.id, a.region);
      if (!r) return;
      const I = v.value.item, [Z, ...F] = c ?? [{ op: "transition", item: I.id, transition: a.id, region: a.region }], Y = [{ ...Z, expect_version: I.version }, ...F];
      !r.length && !c ? fe(Y) : G.value = { fields: r.map((B) => B.code), values: {}, operations: Y };
    }
    function jt() {
      const a = G.value;
      if (!a || !de.value || V.value || a.fields.some((I) => !fa(a.values[I]))) return;
      const [c, ...r] = a.operations;
      fe([{ ...c, values: a.values }, ...r], Te);
    }
    return (a, c) => t.issue ? (l(), s("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": t.fullPage || void 0,
      style: Zt({ "--kanban-issue-width": e(q).width.value + "px" }),
      role: t.fullPage ? "region" : "dialog",
      "aria-labelledby": e(X) + "-identity",
      onKeydownCapture: rt(Nt, ["esc"]),
      onKeydown: rt(Et, ["esc"])
    }, [
      t.fullPage ? b("", !0) : (l(), s("div", {
        key: 0,
        class: "kanban-issue-resizer",
        role: "separator",
        tabindex: "0",
        "aria-label": e(o).One + " panel width",
        "aria-orientation": "vertical",
        "aria-controls": e(X) + "-panel",
        "aria-valuemin": e(q).minimum,
        "aria-valuemax": e(q).available.value,
        "aria-valuenow": e(q).width.value,
        onPointerdown: c[0] || (c[0] = //@ts-ignore
        (...r) => e(q).start && e(q).start(...r)),
        onPointermove: c[1] || (c[1] = //@ts-ignore
        (...r) => e(q).move && e(q).move(...r)),
        onPointerup: c[2] || (c[2] = //@ts-ignore
        (...r) => e(q).stop && e(q).stop(...r)),
        onPointercancel: c[3] || (c[3] = //@ts-ignore
        (...r) => e(q).stop && e(q).stop(...r)),
        onLostpointercapture: c[4] || (c[4] = //@ts-ignore
        (...r) => e(q).stop && e(q).stop(...r)),
        onKeydown: c[5] || (c[5] = //@ts-ignore
        (...r) => e(q).key && e(q).key(...r))
      }, null, 40, Tl)),
      $("div", {
        id: e(X) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": y.value || void 0,
        onScrollPassive: S
      }, [
        $("header", jl, [
          A.value ? (l(), D(da, {
            key: 0,
            type: A.value.type,
            label: ae.value?.title
          }, null, 8, ["type", "label"])) : b("", !0),
          $("div", {
            id: e(X) + "-identity",
            ref_key: "header",
            ref: P,
            class: "kx-drawer-title kanban-issue-identity",
            tabindex: "-1"
          }, [
            $("span", null, w(A.value?.key ?? e(o).One + " details"), 1)
          ], 8, Wl),
          ae.value ? (l(), s("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: ae.value.title
          }, w(ae.value.title), 9, Hl)) : b("", !0),
          $("div", Gl, [
            A.value ? (l(), D(e(z), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": t.fullPage ? "Open side panel" : "Open full page",
              title: t.fullPage ? "Open side panel" : "Open full page",
              disabled: V.value,
              onClick: c[6] || (c[6] = (r) => h("fullPage", !t.fullPage))
            }, {
              icon: J(() => [
                C(e(ee), {
                  icon: t.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : b("", !0),
            A.value ? (l(), D(e(z), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: t.copyStatus || "Copy link",
              onClick: c[7] || (c[7] = (r) => h("copy"))
            }, {
              icon: J(() => [
                C(e(ee), {
                  icon: t.copyStatus?.endsWith(" link copied.") ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : b("", !0),
            v.value?.access.delete ? (l(), D(e(z), {
              key: 2,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Delete " + e(o).one,
              title: "Delete " + e(o).one,
              disabled: V.value,
              onClick: Mt
            }, {
              icon: J(() => [
                C(e(ee), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : b("", !0),
            C(e(z), {
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Close " + e(o).one + " details",
              title: "Close " + e(o).one + " details",
              disabled: V.value,
              onClick: tt
            }, {
              icon: J(() => [
                C(e(ee), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])
          ])
        ]),
        $("div", Jl, [
          g.value ? (l(), s("div", Xl, [
            ne(w(e(oe)(g.value, U.value).message) + " ", 1),
            C(e(z), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry",
              onClick: qt
            })
          ])) : b("", !0),
          x.value && !A.value ? (l(), D(dt, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : b("", !0),
          A.value ? (l(), s(j, { key: 2 }, [
            A.value.parent ? (l(), s("nav", Zl, [
              C(e(ee), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              p.value ? (l(), s("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Ke) + "/" + e(Ve)(t.board.board_id, p.value.id),
                "aria-disabled": V.value || void 0,
                onClick: Dt
              }, w(p.value.key) + " · " + w(e(se)(p.value)), 9, Yl)) : k.value ? (l(), s(j, { key: 1 }, [
                c[12] || (c[12] = $("span", null, "The parent could not be loaded.", -1)),
                C(e(z), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: c[8] || (c[8] = (r) => Qe(A.value.parent))
                })
              ], 64)) : (l(), s("span", Ql, "Loading parent issue…"))
            ])) : b("", !0),
            E.value ? (l(), D(qe, Ue({ key: 1 }, Oe(E.value), {
              heading: e(se)(A.value)
            }), null, 16, ["heading"])) : (l(), s("h2", _l, w(e(se)(A.value)), 1)),
            R.value ? (l(), s("div", ei, [
              ne(w(e(oe)(R.value, U.value).message) + " ", 1),
              e(oe)(R.value, U.value).code ? (l(), s("small", ti, w(e(oe)(R.value, U.value).code), 1)) : b("", !0),
              W.value ? (l(), D(e(z), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: te.value,
                onClick: Ut
              }, null, 8, ["loading"])) : b("", !0)
            ])) : b("", !0),
            be.value.length ? (l(), s("div", ai, [
              C(e(ee), {
                icon: "tabler:ban",
                "aria-hidden": "true"
              }),
              c[13] || (c[13] = $("span", null, "Blocked by", -1)),
              $("ul", null, [
                (l(!0), s(j, null, Q(be.value, (r) => (l(), s("li", {
                  key: r.item
                }, [
                  $("a", {
                    class: "kanban-issue-link",
                    href: e(Ke) + "/" + e(Ve)(r.board, r.item),
                    title: e(se)(r.peer),
                    onClick: (I) => et(I, r.item)
                  }, w(r.peer.key) + " · " + w(e(se)(r.peer)), 9, li),
                  $("small", null, w(e($e)(U.value, r.peer)), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            $("dl", ii, [
              $("div", null, [
                c[14] || (c[14] = $("dt", { class: "kx-head-sub" }, "Status", -1)),
                $("dd", null, [
                  de.value && (n.value.length || A.value.gate?.can_approve) ? (l(), s("div", ni, [
                    C(e(z), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e($e)(U.value, A.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": O.value,
                      disabled: V.value || !!G.value,
                      onClick: c[9] || (c[9] = Pe((r) => H.value?.toggle(r), ["stop"]))
                    }, {
                      default: J(() => [
                        $("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(ct)(re.value),
                          "aria-hidden": "true"
                        }, null, 8, si),
                        $("span", null, w(e($e)(U.value, A.value)), 1),
                        C(e(ee), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    C(e(ha), {
                      ref_key: "statusPopover",
                      ref: H,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: c[10] || (c[10] = (r) => O.value = !0),
                      onHide: c[11] || (c[11] = (r) => O.value = !1)
                    }, {
                      default: J(() => [
                        $("ul", oi, [
                          (l(!0), s(j, null, Q(n.value, ({ edge: r, reason: I, needsBlocker: Z }, F) => (l(), s("li", {
                            key: r.id + ":" + (r.region ?? "")
                          }, [
                            C(e(z), {
                              type: "button",
                              text: "",
                              severity: "secondary",
                              size: "small",
                              label: r.name,
                              autofocus: F === 0,
                              "aria-disabled": I ? !0 : void 0,
                              "aria-describedby": I ? it(r) : void 0,
                              onClick: (Y) => !I && Ft(r)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            I ? (l(), s("small", {
                              key: 0,
                              id: it(r)
                            }, w(I), 9, ri)) : b("", !0),
                            Z ? (l(), D(e(z), {
                              key: 1,
                              type: "button",
                              text: "",
                              size: "small",
                              label: "Link what blocks it",
                              onClick: u
                            })) : b("", !0)
                          ]))), 128))
                        ]),
                        A.value.gate?.can_approve ? (l(), D(e(z), {
                          key: 0,
                          type: "button",
                          text: "",
                          severity: "secondary",
                          size: "small",
                          label: "Approve",
                          onClick: Tt
                        })) : b("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (l(), D(ga, {
                    key: 1,
                    label: e($e)(U.value, A.value),
                    tone: e(ct)(re.value)
                  }, null, 8, ["label", "tone"])),
                  A.value.gate ? (l(), s("small", ui, [
                    ne(w(A.value.gate.approvals.filter((r) => r.decision === "approve").length) + " approvals", 1),
                    re.value?.release_when?.approvals ? (l(), s("span", di, " of " + w(re.value.release_when.approvals.min) + " required", 1)) : b("", !0)
                  ])) : b("", !0)
                ])
              ]),
              (l(!0), s(j, null, Q(zt.value, (r) => (l(), s("div", {
                key: r.code
              }, [
                $("dt", ci, w(r.title), 1),
                $("dd", null, [
                  C(qe, Ue({ ref_for: !0 }, Oe(r)), null, 16)
                ])
              ]))), 128))
            ]),
            x.value && !v.value ? (l(), D(dt, {
              key: 5,
              variant: "issue",
              label: "Loading " + e(o).one + " details…"
            }, null, 8, ["label"])) : b("", !0),
            G.value ? (l(), s("form", {
              key: 6,
              class: "kanban-issue-edit",
              onSubmit: Pe(jt, ["prevent"])
            }, [
              c[15] || (c[15] = $("h3", null, "Confirm status change", -1)),
              (l(!0), s(j, null, Q(At.value, (r) => (l(), D($t, {
                key: r.code,
                modelValue: G.value.values[r.code],
                "onUpdate:modelValue": (I) => G.value.values[r.code] = I,
                field: r,
                work: t.work,
                board: t.board.board_id,
                required: "",
                disabled: V.value || !de.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              $("div", vi, [
                C(e(z), {
                  type: "button",
                  label: "Cancel",
                  severity: "secondary",
                  text: "",
                  size: "small",
                  disabled: V.value,
                  onClick: Te
                }, null, 8, ["disabled"]),
                C(e(z), {
                  type: "submit",
                  label: "Confirm move",
                  size: "small",
                  loading: te.value,
                  disabled: !de.value || W.value
                }, null, 8, ["loading", "disabled"])
              ])
            ], 32)) : b("", !0),
            Ae.value.length ? (l(), D(pa, {
              key: 7,
              label: "More fields"
            }, {
              default: J(() => [
                $("dl", mi, [
                  (l(!0), s(j, null, Q(Ae.value, (r) => (l(), s("div", {
                    key: r.code
                  }, [
                    $("dt", fi, w(r.title), 1),
                    $("dd", null, [
                      C(qe, Ue({ ref_for: !0 }, Oe(r)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : b("", !0),
            ke.value ? (l(), s("section", yi, [
              $("h3", bi, w(ke.value.title), 1),
              C(qe, Yt(Qt(Oe(ke.value))), null, 16)
            ])) : b("", !0),
            v.value ? (l(), D(El, {
              key: 9,
              ref_key: "streams",
              ref: m,
              links: e(me),
              item: v.value.item,
              schema: U.value,
              board: t.board.board_id,
              work: t.work,
              writable: de.value,
              locked: V.value || !!G.value,
              sequence: t.sequence,
              submit: fe,
              onOpen: _e,
              onDenied: Ye
            }, null, 8, ["links", "item", "schema", "board", "work", "writable", "locked", "sequence"])) : b("", !0),
            v.value ? _t(a.$slots, "extensions", {
              issue: v.value.item
            }, void 0, void 0, 10) : b("", !0)
          ], 64)) : b("", !0)
        ])
      ], 40, Ul)
    ], 44, Fl)) : b("", !0);
  }
});
export {
  Pi as default
};
