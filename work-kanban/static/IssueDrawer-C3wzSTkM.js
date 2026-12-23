import { defineComponent as ye, ref as E, computed as z, openBlock as l, createElementBlock as o, Fragment as j, renderList as _, createBlock as O, unref as e, withCtx as G, createElementVNode as $, toDisplayString as h, createCommentVNode as b, watch as be, nextTick as Re, withKeys as Ke, createVNode as x, isRef as rt, mergeProps as Pe, createTextVNode as te, useId as Je, onMounted as Xt, withModifiers as Ae, createSlots as Zt, normalizeStyle as gt, shallowRef as ce, normalizeClass as ut, shallowReactive as Yt, onScopeDispose as Qt, normalizeProps as _t, guardReactiveProps as ea, renderSlot as ta } from "vue";
import { j as He, _ as wt, k as aa, r as la, a as Ce, b as oe, i as Be, w as $t, q as Ge, u as Xe, t as se, e as ia, d as na, g as sa, l as oa, m as xt, n as ra, o as Ve, s as Fe, v as xe, c as ua, x as we, y as da, z as dt, A as ca, B as va, C as ma, D as fa, E as ct, F as vt, G as mt, H as ba, K as ya, I as ka, p as pa, h as ha, J as ft } from "./kanban-page-ClUtwprY.js";
import { Icon as ee } from "@iconify/vue";
import { api as ga, host as wa } from "@wippy-fe/proxy";
import { _ as $a } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import P from "primevue/button";
import xa from "primevue/popover";
import { d as Ca, _ as Sa } from "./date-CsTbeVRO.js";
import { _ as Ct, a as St, e as Ne, r as ze, b as bt } from "./FieldControl.vue_vue_type_script_setup_true_lang-D4AIgVx1.js";
import Rt from "primevue/tag";
import Ra from "primevue/tab";
import za from "primevue/tablist";
import Pa from "primevue/tabs";
import yt from "primevue/select";
const La = {
  key: 0,
  class: "issue-field-values"
}, Aa = { dir: "auto" }, Oa = {
  key: 3,
  class: "issue-field-value",
  dir: "auto"
}, Le = /* @__PURE__ */ ye({
  __name: "FieldDisplay",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    name: { type: Function },
    marks: { type: Boolean }
  },
  setup(t) {
    const v = t, u = E(!1), s = z(() => Array.isArray(v.value) ? v.value.slice(0, u.value ? void 0 : 4) : []), i = z(() => v.marks && !Array.isArray(v.value) ? He(v.value) : void 0), g = z(() => Array.isArray(v.value) ? v.value.length - 4 : 0);
    function m(w) {
      if (w == null || w === "") return "—";
      const C = He(w);
      if (C) return v.name?.(C) ?? (C.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof w == "object") return "Referenced item";
      if (typeof w == "boolean") return w ? "Yes" : "No";
      const k = v.field?.options?.find((y) => y.id === w);
      return k ? k.label ?? k.id : v.field?.form === "time" && typeof w == "string" ? Ca(w) : String(w);
    }
    return (w, C) => Array.isArray(t.value) && t.value.length ? (l(), o("span", La, [
      (l(!0), o(j, null, _(s.value, (k, y) => (l(), O(e(Rt), {
        key: y,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: G(() => [
          $("span", Aa, h(m(k)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      g.value > 0 ? (l(), O(e(P), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: u.value ? "Show fewer" : "Show " + g.value + " more",
        "aria-label": (u.value ? "Show fewer " : "Show " + g.value + " more ") + (t.field?.title ?? "values"),
        "aria-expanded": u.value,
        onClick: C[0] || (C[0] = (k) => u.value = !u.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : b("", !0)
    ])) : i.value ? (l(), O(wt, {
      key: 1,
      id: i.value.id,
      name: m(i.value),
      text: ""
    }, null, 8, ["id", "name"])) : t.marks && t.field?.code === "priority" && typeof t.value == "string" && t.value ? (l(), O(aa, {
      key: 2,
      priority: t.value,
      label: m(t.value),
      text: ""
    }, null, 8, ["priority", "label"])) : (l(), o("span", Oa, h(m(Array.isArray(t.value) ? void 0 : t.value)), 1));
  }
}), Ia = {
  key: 0,
  class: "kanban-issue-form-actions"
}, Ma = {
  key: 1,
  class: "kanban-rich-field"
}, qa = ["aria-disabled"], Da = {
  key: 2,
  class: "kanban-rich-empty"
}, Ea = ["aria-label", "title", "aria-disabled"], Ta = {
  key: 2,
  class: "kanban-issue-title"
}, Na = {
  class: "kx-title",
  dir: "auto"
}, Ka = ["aria-label", "title", "aria-disabled"], Ba = { key: 3 }, Va = ["aria-label", "aria-disabled"], Fa = {
  key: 2,
  class: "kanban-inline-static"
}, Ee = /* @__PURE__ */ ye({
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
  setup(t, { emit: v }) {
    const u = t, s = v, i = E(), g = E(), m = E(), w = z(() => Array.isArray(u.value) && u.value.length > 4), C = z(() => la.includes(u.field.code)), k = z(() => typeof u.value == "string" ? u.value : "");
    let y = !1;
    be(() => u.editing, async (M) => {
      await Re(), M ? m.value?.focus() : y && g.value?.focus({ preventScroll: !0 }), y = !1;
    });
    function D(M) {
      M.relatedTarget instanceof Node && i.value?.contains(M.relatedTarget) || Re(() => {
        u.editing && s("commit");
      });
    }
    function I(M) {
      u.saving || (M.preventDefault(), M.stopPropagation(), y = !0, s("cancel"));
    }
    function X(M) {
      u.saving || M.shiftKey || M.isComposing || !(M.target instanceof Element) || M.target.closest("button, wc-principal-picker") || C.value && !M.metaKey && !M.ctrlKey || (M.target instanceof HTMLTextAreaElement && M.preventDefault(), Re(() => {
        i.value?.querySelector('[aria-expanded="true"]') || F();
      }));
    }
    function F() {
      u.editing && (y = !0, s("commit"));
    }
    return (M, p) => t.editing ? (l(), o("div", {
      key: 0,
      ref_key: "editor",
      ref: i,
      class: "kanban-inline-editor",
      onFocusout: D,
      onKeydownCapture: Ke(I, ["esc"]),
      onKeydown: Ke(X, ["enter"])
    }, [
      x(Ct, {
        ref_key: "control",
        ref: m,
        field: t.field,
        "model-value": t.value,
        board: t.board,
        work: t.work,
        inline: "",
        disabled: t.saving,
        "onUpdate:modelValue": p[0] || (p[0] = (S) => s("input", S)),
        onChosen: p[1] || (p[1] = (S) => Re(F))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      C.value ? (l(), o("div", Ia, [
        x(e(P), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: t.saving,
          onClick: p[2] || (p[2] = (S) => {
            rt(y) ? y.value = !0 : y = !0, s("cancel");
          })
        }, null, 8, ["disabled"]),
        x(e(P), {
          type: "button",
          label: "Save",
          size: "small",
          loading: t.saving,
          onClick: p[3] || (p[3] = (S) => {
            rt(y) ? y.value = !0 : y = !0, s("commit");
          })
        }, null, 8, ["loading"])
      ])) : b("", !0)
    ], 544)) : C.value && t.heading === void 0 ? (l(), o("div", Ma, [
      k.value ? (l(), O(St, {
        key: 0,
        source: k.value,
        collapsible: t.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : t.editable ? (l(), o("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": t.saving || void 0,
        onClick: p[4] || (p[4] = (S) => !t.saving && s("edit"))
      }, "Add " + h(t.field.title.toLowerCase()) + "…", 9, qa)) : (l(), o("p", Da, "No " + h(t.field.title.toLowerCase()) + ".", 1)),
      t.editable && k.value ? (l(), o("button", {
        key: 3,
        ref_key: "trigger",
        ref: g,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: p[5] || (p[5] = (S) => !t.saving && s("edit"))
      }, [
        x(e(ee), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Ea)) : b("", !0)
    ])) : t.heading !== void 0 ? (l(), o("div", Ta, [
      $("h2", Na, h(t.heading), 1),
      t.editable ? (l(), o("button", {
        key: 0,
        ref_key: "trigger",
        ref: g,
        type: "button",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: p[6] || (p[6] = (S) => !t.saving && s("edit"))
      }, [
        x(e(ee), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Ka)) : b("", !0)
    ])) : (l(), o("div", Ba, [
      t.editable && w.value ? (l(), O(Le, {
        key: 0,
        field: t.field,
        value: t.value,
        name: t.name
      }, null, 8, ["field", "value", "name"])) : b("", !0),
      t.editable ? (l(), o("button", {
        key: 1,
        ref_key: "trigger",
        ref: g,
        type: "button",
        class: "kanban-inline-value kx-focus-outline",
        "aria-label": "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: p[7] || (p[7] = (S) => !t.saving && s("edit"))
      }, [
        w.value ? (l(), O(e(ee), {
          key: 0,
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })) : (l(), O(Le, {
          key: 1,
          field: t.field,
          value: t.value,
          name: t.name,
          marks: ""
        }, null, 8, ["field", "value", "name"]))
      ], 8, Va)) : (l(), o("span", Fa, [
        x(Le, {
          field: t.field,
          value: t.value,
          name: t.name,
          marks: ""
        }, null, 8, ["field", "value", "name"])
      ]))
    ]));
  }
}), Ua = {
  key: 0,
  class: "kx-system-tab-count"
}, ja = /* @__PURE__ */ ye({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(t) {
    return (v, u) => (l(), O(e(Pa), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: t.value,
      "onUpdate:value": u[0] || (u[0] = (s) => v.$emit("update:value", String(s)))
    }, {
      default: G(() => [
        x(e(za), {
          pt: { tabList: { "aria-label": t.label } }
        }, {
          default: G(() => [
            (l(!0), o(j, null, _(t.items, (s) => (l(), O(e(Ra), Pe({
              key: s.value,
              value: s.value
            }, { ref_for: !0 }, s.controls ? { "aria-controls": s.controls } : {}), {
              default: G(() => [
                te(h(s.label), 1),
                s.count !== void 0 ? (l(), o("b", Ua, h(s.count), 1)) : b("", !0)
              ]),
              _: 2
            }, 1040, ["value"]))), 128))
          ]),
          _: 1
        }, 8, ["pt"])
      ]),
      _: 1
    }, 8, ["value"]));
  }
});
let Te;
async function Wa() {
  const { data: t } = await ga.get("/api/v1/user/me");
  return t.user?.id;
}
function zt() {
  const t = Te ?? Wa();
  return Te = t, t.catch(() => {
    Te === t && (Te = void 0);
  }), t;
}
const Ha = {
  passed: { label: "Passed", severity: "success" },
  failed: { label: "Failed", severity: "danger" },
  canceled: { label: "Canceled", severity: "secondary" }
};
function kt(t) {
  return t.outcome ? Ha[t.outcome] ?? { label: t.outcome.replace(/_/g, " "), severity: "secondary" } : t.retry_at ? { label: "Retry scheduled", severity: "warn" } : { label: "Running", severity: "info" };
}
function Ja(t) {
  if (typeof t == "string")
    try {
      const v = new URL(t);
      return v.protocol === "https:" || v.protocol === "http:" ? v.href : void 0;
    } catch {
      return;
    }
}
function Ga(t, v) {
  const u = v.find((i) => i.code === t)?.title;
  if (u) return u;
  const s = t.replace(/[_-]+/g, " ").trim();
  return s ? s[0].toUpperCase() + s.slice(1) : t;
}
function pt(t, v = []) {
  return Object.entries(t.outputs ?? {}).map(([u, s]) => ({
    key: Ga(u, v),
    text: typeof s == "string" ? s : JSON.stringify(s),
    href: Ja(s)
  }));
}
function Xa(t, v) {
  const u = t.item_types.find((s) => s.id === v)?.process;
  return t.processes.some((s) => s.id === u && s.states.some((i) => i.kind === "automated"));
}
const Za = { class: "issue-runs" }, Ya = {
  key: 0,
  role: "status",
  class: "kanban-issue-pending"
}, Qa = {
  key: 1,
  role: "alert"
}, _a = {
  key: 2,
  class: "kanban-rich-empty"
}, el = {
  key: 3,
  class: "issue-stream-list issue-run-list"
}, tl = { class: "issue-run-head" }, al = ["title"], ll = ["datetime", "title"], il = {
  key: 0,
  class: "issue-run-outputs"
}, nl = ["title"], sl = ["href"], ol = /* @__PURE__ */ ye({
  __name: "IssueRuns",
  props: {
    work: {},
    board: {},
    item: {},
    schema: {},
    sequence: {}
  },
  emits: ["denied"],
  setup(t, { emit: v }) {
    const u = t, s = v, i = E(Date.now()), g = Ce(async (w) => {
      const C = await u.work.boardRead(
        u.board,
        "list_stage_runs",
        { item: { id: u.item.id }, limit: Be, after: w }
      );
      return { rows: $t(C.stage_runs), after: C.after };
    }, (w) => w.visit + ":" + w.attempt, (w) => s("denied", w)), m = z(() => new Map(u.schema.processes.flatMap((w) => w.states.map((C) => [C.id, C.name]))));
    return be([() => u.item.id, () => u.sequence], ([w], [C]) => {
      i.value = Date.now(), w !== C && g.reset(), g.load();
    }, { immediate: !0 }), (w, C) => (l(), o("div", Za, [
      e(g).pending.value && !e(g).loaded.value ? (l(), o("p", Ya, "Loading runs…")) : b("", !0),
      e(g).error.value ? (l(), o("div", Qa, [
        te(h(e(oe)(e(g).error.value).message) + " ", 1),
        x(e(P), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: C[0] || (C[0] = (k) => e(g).retry())
        })
      ])) : e(g).loaded.value && !e(g).rows.value.length ? (l(), o("p", _a, "No runs yet.")) : b("", !0),
      e(g).rows.value.length ? (l(), o("ol", el, [
        (l(!0), o(j, null, _(e(g).rows.value, (k) => (l(), o("li", {
          key: k.visit + ":" + k.attempt,
          class: "issue-run"
        }, [
          $("div", tl, [
            $("span", {
              class: "issue-run-title",
              title: (m.value.get(k.state) ?? k.state) + ", attempt " + k.attempt
            }, h(m.value.get(k.state) ?? k.state) + " · Attempt " + h(k.attempt), 9, al),
            x(e(Rt), {
              value: e(kt)(k).label,
              severity: e(kt)(k).severity
            }, null, 8, ["value", "severity"]),
            $("time", {
              datetime: k.finished_at ?? k.started_at,
              title: e(Ne)(k.finished_at ?? k.started_at)
            }, h(e(ze)(k.finished_at ?? k.started_at, i.value)), 9, ll)
          ]),
          e(pt)(k, t.schema.fields).length ? (l(), o("dl", il, [
            (l(!0), o(j, null, _(e(pt)(k, t.schema.fields), (y) => (l(), o(j, {
              key: y.key
            }, [
              $("dt", null, h(y.key), 1),
              $("dd", {
                title: y.text
              }, [
                y.href ? (l(), o("a", {
                  key: 0,
                  href: y.href,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, h(y.text), 9, sl)) : (l(), o(j, { key: 1 }, [
                  te(h(y.text), 1)
                ], 64))
              ], 8, nl)
            ], 64))), 128))
          ])) : b("", !0)
        ]))), 128))
      ])) : b("", !0),
      e(g).after.value ? (l(), O(e(P), {
        key: 4,
        text: "",
        label: "Load more runs",
        size: "small",
        loading: e(g).pending.value,
        onClick: C[1] || (C[1] = (k) => e(g).load(!0))
      }, null, 8, ["loading"])) : b("", !0)
    ]));
  }
});
function rl(t, v, u, s) {
  return s.map((i) => {
    const g = "item" in i.source && i.source.board === v && i.source.item === u, m = t.relation_types.find((C) => C.id === i.type), w = g ? i.target : i.source;
    return {
      type: i.type,
      outward: g,
      label: (g ? m?.outward : m?.inward) ?? i.type,
      ..."item" in w ? { item: w.item, board: w.board } : {}
    };
  });
}
async function ul(t, v, u) {
  const s = [...new Set(u.filter((m) => m.item && m.board === v).map((m) => m.item))];
  if (!s.length) return u;
  const i = await Ge(t, v, { where: { field: "id", op: "in", value: s }, limit: s.length }), g = new Map(i.rows.map((m) => [m.id, m]));
  return u.map((m) => m.item && m.board === v ? { ...m, peer: g.get(m.item) } : m);
}
function dl(t, v) {
  const u = t.processes.find((i) => i.id === t.item_types.find((g) => g.id === v.type)?.process);
  return (typeof v.state == "string" ? [v.state] : Object.values(v.state)).some((i) => !["completed", "canceled"].includes(u?.states.find((g) => g.id === i)?.category ?? ""));
}
function cl(t, v) {
  return v.filter((u) => u.type === "blocks" && !u.outward && u.peer && dl(t, u.peer));
}
function vl(t) {
  return t.relation_types.flatMap(({ id: v, outward: u, inward: s, symmetric: i }) => [
    ...i ? [] : [{ id: v + ":inward", type: v, outward: !1, label: s }],
    { id: v + ":outward", type: v, outward: !0, label: u }
  ]);
}
function ml(t, v, u) {
  const [s, i] = v.outward ? [t, u] : [u, t];
  return { op: "link", item: s, type: v.type, target: { item: i } };
}
function ht(t, v, u) {
  if (u.item) {
    if (u.outward) return { op: "unlink", item: v, type: u.type, target: { item: u.item, board: u.board } };
    if (u.board === t) return { op: "unlink", item: u.item, type: u.type, target: { item: v } };
  }
}
const fl = ["aria-label"], bl = ["title"], yl = { class: "issue-link-actions" }, kl = /* @__PURE__ */ ye({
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
  setup(t, { emit: v }) {
    const u = Xe(), s = t, i = v, g = Je(), m = z(() => vl(s.schema)), w = E(s.relation ?? m.value[0]?.id), C = z(() => m.value.find((S) => S.id === w.value)), k = E(), y = Ce((S) => Ge(s.work, s.board, {
      order: [{ field: "rank", dir: "asc" }],
      limit: Be,
      after: S
    }), (S) => S.id), D = E(), I = z(() => {
      const S = new Set(s.linked.filter((R) => R.type === C.value?.type && R.outward === C.value.outward).map((R) => R.item));
      return (D.value && !y.rows.value.some((R) => R.id === D.value.id) ? [D.value, ...y.rows.value] : y.rows.value).filter((R) => R.id !== s.item && !S.has(R.id)).map((R) => ({ id: R.id, label: R.key + " " + se(R) }));
    }), X = z(() => y.pending.value || !!y.error.value), F = z(() => ia(y, "Loading " + u.value.many + "…", "No other " + u.value.many));
    be(I, (S) => {
      k.value && !S.some((q) => q.id === k.value) && (k.value = void 0);
    }), Xt(() => {
      y.load();
    });
    async function M(S) {
      const q = S.trim().toUpperCase();
      !/^[A-Z][A-Z0-9]*-\d+$/.test(q) || y.rows.value.some((R) => R.key === q) || (D.value = await oa(s.work, s.board, q).then((R) => R.item, () => {
      }));
    }
    function p() {
      C.value && k.value && !s.locked && i("link", ml(s.item, C.value, k.value));
    }
    return (S, q) => (l(), o("form", {
      class: "issue-link-form",
      "aria-label": "Link " + e(u).a,
      onSubmit: Ae(p, ["prevent"])
    }, [
      x(e(yt), {
        modelValue: w.value,
        "onUpdate:modelValue": q[0] || (q[0] = (R) => w.value = R),
        "input-id": e(g) + "-relation",
        "aria-label": "Relationship",
        options: m.value,
        "option-label": "label",
        "option-value": "id",
        size: "small",
        disabled: t.locked,
        class: "issue-field-select"
      }, null, 8, ["modelValue", "input-id", "options", "disabled"]),
      x(e(yt), Pe({
        modelValue: k.value,
        "onUpdate:modelValue": q[2] || (q[2] = (R) => k.value = R),
        "input-id": e(g) + "-issue",
        "aria-label": e(u).One,
        options: I.value,
        "option-label": "label",
        "option-value": "id",
        filter: ""
      }, e(na), {
        size: "small",
        placeholder: "Choose " + e(u).a,
        "filter-placeholder": "Title or key",
        disabled: t.locked,
        class: "issue-field-select",
        "empty-message": F.value,
        "empty-filter-message": X.value ? F.value : "No match. Type a full key to find any other.",
        onFilter: q[3] || (q[3] = (R) => M(R.value))
      }), Zt({
        option: G(({ option: R }) => [
          $("span", {
            style: gt(e(sa)),
            title: R.label
          }, h(R.label), 13, bl)
        ]),
        _: 2
      }, [
        e(y).after.value || e(y).error.value ? {
          name: "footer",
          fn: G(() => [
            x(e(P), {
              type: "button",
              size: "small",
              text: "",
              loading: e(y).pending.value,
              label: e(y).error.value ? e(y).rows.value.length ? e(oe)(e(y).error.value).message + " Retry" : "Retry" : "Load more " + e(u).many,
              onClick: q[1] || (q[1] = Ae((R) => e(y).error.value ? e(y).retry() : e(y).load(!0), ["stop"]))
            }, null, 8, ["loading", "label"])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["modelValue", "input-id", "aria-label", "options", "placeholder", "disabled", "empty-message", "empty-filter-message"]),
      $("div", yl, [
        x(e(P), {
          type: "button",
          label: "Cancel",
          size: "small",
          text: "",
          severity: "secondary",
          disabled: t.locked,
          onClick: q[4] || (q[4] = (R) => i("cancel"))
        }, null, 8, ["disabled"]),
        x(e(P), {
          type: "submit",
          label: "Link",
          size: "small",
          disabled: t.locked || !k.value || !C.value
        }, null, 8, ["disabled"])
      ])
    ], 40, fl));
  }
}), pl = ["aria-label"], hl = ["id"], gl = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, wl = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, $l = {
  key: 2,
  role: "alert"
}, xl = {
  key: 3,
  role: "alert"
}, Cl = {
  key: 4,
  class: "kanban-rich-empty"
}, Sl = {
  key: 5,
  class: "issue-timeline"
}, Rl = { class: "issue-comment-card" }, zl = { class: "issue-comment-head" }, Pl = ["datetime", "title"], Ll = ["title"], Al = {
  key: 1,
  class: "issue-comment-actions"
}, Ol = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, Il = { class: "issue-event-text" }, Ml = ["datetime", "title"], ql = ["id"], Dl = {
  key: 0,
  role: "status"
}, El = {
  key: 1,
  role: "alert"
}, Tl = { key: 2 }, Nl = {
  key: 3,
  class: "issue-stream-list"
}, Kl = ["href", "onClick"], Bl = { class: "issue-section-head" }, Vl = {
  key: 6,
  role: "status"
}, Fl = {
  key: 7,
  role: "alert"
}, Ul = { key: 8 }, jl = {
  key: 9,
  class: "issue-stream-list"
}, Wl = { class: "issue-link-relation" }, Hl = ["href", "title", "aria-label", "onClick"], Jl = {
  key: 1,
  class: "issue-link-hidden"
}, Gl = { key: 2 }, Xl = ["id"], Zl = /* @__PURE__ */ ye({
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
  setup(t, { expose: v, emit: u }) {
    const s = Xe(), i = t, g = u, m = Je(), w = z(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...Xa(i.schema, i.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), C = E("activity"), k = E(), y = E(""), D = ce([]), I = E("all"), X = E(), F = E(), M = E(""), p = ce([]), S = E(Date.now());
    zt().then((f) => {
      X.value = f;
    }, () => {
    });
    const q = () => ({ item: { id: i.item.id }, limit: Be }), R = (f) => g("denied", f), T = Ce(async (f) => {
      const c = await i.work.boardRead(i.board, "list_comments", { ...q(), after: f });
      return { rows: c.comments, after: c.after };
    }, (f) => f.id, R), B = Ce(async (f) => {
      const c = await i.work.boardRead(i.board, "list_history", { ...q(), before: f });
      return { rows: c.entries, after: c.next };
    }, (f) => f.seq + ":" + f.n, R), W = Ce((f) => Ge(i.work, i.board, {
      where: { field: "parent", op: "eq", value: i.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Be,
      after: f
    }), (f) => f.id, R), ae = xt(() => [
      ...T.rows.value.map((f) => f.author),
      ...B.rows.value.map((f) => f.actor)
    ]), J = z(() => i.links), V = z(() => J.value.rows.value);
    function H(f) {
      le("relationships"), k.value = f ?? "";
    }
    v({ openLinkForm: H });
    function L(f) {
      const c = ht(i.board, i.item.id, f);
      c && i.submit([c]);
    }
    function le(f, c = !1) {
      C.value = f;
      const n = (N) => {
        (c || !N.loaded.value && !N.pending.value) && N.load();
      };
      f === "activity" && (n(T), n(B)), f === "relationships" && n(W);
    }
    be(() => i.item.id, () => {
      for (const f of [T, B, W]) f.reset();
      k.value = void 0, y.value = "", D.value = [], F.value = void 0, le("activity");
    }, { immediate: !0 }), be(() => i.sequence, () => {
      S.value = Date.now(), le(C.value, !0);
    });
    async function Oe() {
      const f = y.value.trim();
      if (i.locked || !i.writable || !f) return;
      const c = f.includes("@") ? D.value : [];
      await i.submit([{ op: "comment", item: i.item.id, body: f, ...c.length ? { mentions: c } : {} }], () => {
        y.value = "", D.value = [], T.load();
      });
    }
    const re = z(() => {
      const f = [];
      if (I.value !== "history")
        for (const c of T.rows.value) f.push({ kind: "comment", at: c.created_at, key: "c" + c.id, comment: c });
      if (I.value !== "comments")
        for (const c of ra(i.schema, i.item, B.rows.value))
          f.push({ kind: "history", at: c.entry.at, key: "h" + c.entry.seq + ":" + c.entry.n, ...c });
      return f.sort((c, n) => c.at.localeCompare(n.at));
    });
    function ue(f) {
      F.value = f.id, M.value = f.body, p.value = f.mentions ?? [];
    }
    async function Se(f) {
      const c = M.value.trim();
      i.locked || !c || await i.submit([{ op: "comment", item: i.item.id, comment: f.id, body: c, mentions: p.value }], () => {
        F.value = void 0, T.load();
      });
    }
    const ve = E();
    async function Ie(f) {
      i.locked || await i.submit([{ op: "comment", item: i.item.id, comment: f.id, delete: !0 }], () => {
        ve.value = void 0, T.load();
      });
    }
    function me(f, c, n = i.board) {
      f.ctrlKey || f.metaKey || f.shiftKey || f.altKey || (f.preventDefault(), i.locked || g("open", c, n));
    }
    function ke({ entry: f, field: c }) {
      return f.kind === "state" ? "Changed status" : f.field ? "Changed " + (c?.title ?? f.field) : f.kind === "approval.recorded" ? "Recorded an approval" : f.kind === "created" ? "Created the " + s.value.one : f.kind.replace(/[._]/g, " ");
    }
    return (f, c) => (l(), o("section", {
      class: "issue-streams",
      "aria-label": e(s).One + " activity"
    }, [
      x(ja, {
        value: C.value,
        label: e(s).One + " sections",
        items: w.value.map((n) => ({ ...n, controls: e(m) + "-" + n.value })),
        "onUpdate:value": le
      }, null, 8, ["value", "label", "items"]),
      C.value === "activity" ? (l(), o("div", {
        key: 0,
        id: e(m) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        $("div", gl, [
          (l(), o(j, null, _(["all", "comments", "history"], (n) => x(e(P), {
            key: n,
            type: "button",
            text: I.value !== n,
            size: "small",
            severity: "secondary",
            label: n === "all" ? "All" : n === "comments" ? "Comments" : "History",
            "aria-pressed": I.value === n,
            onClick: (N) => I.value = n
          }, null, 8, ["text", "label", "aria-pressed", "onClick"])), 64))
        ]),
        I.value !== "comments" && e(B).after.value ? (l(), O(e(P), {
          key: 0,
          text: "",
          size: "small",
          label: "Show earlier activity",
          loading: e(B).pending.value,
          onClick: c[0] || (c[0] = (n) => e(B).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        e(T).pending.value && !e(T).loaded.value || e(B).pending.value && !e(B).loaded.value ? (l(), o("p", wl, "Loading activity…")) : b("", !0),
        e(T).error.value ? (l(), o("div", $l, [
          te(h(e(oe)(e(T).error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: c[1] || (c[1] = (n) => e(T).retry())
          })
        ])) : b("", !0),
        e(B).error.value ? (l(), o("div", xl, [
          te(h(e(oe)(e(B).error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: c[2] || (c[2] = (n) => e(B).retry())
          })
        ])) : e(T).loaded.value && e(B).loaded.value && !re.value.length ? (l(), o("p", Cl, h(I.value === "history" ? "No history yet." : "No comments yet."), 1)) : b("", !0),
        re.value.length ? (l(), o("ol", Sl, [
          (l(!0), o(j, null, _(re.value, (n) => (l(), o("li", {
            key: n.key,
            class: ut(n.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            n.kind === "comment" ? (l(), o(j, { key: 0 }, [
              x(wt, {
                id: n.comment.author,
                name: e(ae)(n.comment.author)
              }, null, 8, ["id", "name"]),
              $("div", Rl, [
                $("div", zl, [
                  $("strong", null, h(e(ae)(n.comment.author) ?? "Person unavailable"), 1),
                  $("time", {
                    datetime: n.comment.created_at,
                    title: e(Ne)(n.comment.created_at)
                  }, h(e(ze)(n.comment.created_at, S.value)), 9, Pl),
                  n.comment.edited_at ? (l(), o("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(Ne)(n.comment.edited_at)
                  }, "edited", 8, Ll)) : b("", !0),
                  t.writable && X.value === n.comment.author && F.value !== n.comment.id ? (l(), o("span", Al, [
                    x(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Edit",
                      "aria-label": "Edit comment from " + e(ze)(n.comment.created_at, S.value),
                      disabled: t.locked,
                      onClick: (N) => ue(n.comment)
                    }, null, 8, ["aria-label", "disabled", "onClick"]),
                    x(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Delete",
                      "aria-label": "Delete comment from " + e(ze)(n.comment.created_at, S.value),
                      disabled: t.locked,
                      onClick: (N) => ve.value = n.comment.id
                    }, null, 8, ["aria-label", "disabled", "onClick"])
                  ])) : b("", !0)
                ]),
                ve.value === n.comment.id ? (l(), o("div", Ol, [
                  c[19] || (c[19] = $("span", null, "Delete this comment?", -1)),
                  x(e(P), {
                    type: "button",
                    size: "small",
                    severity: "danger",
                    label: "Delete comment",
                    disabled: t.locked,
                    onClick: (N) => Ie(n.comment)
                  }, null, 8, ["disabled", "onClick"]),
                  x(e(P), {
                    type: "button",
                    size: "small",
                    text: "",
                    severity: "secondary",
                    label: "Keep",
                    onClick: c[3] || (c[3] = (N) => ve.value = void 0)
                  })
                ])) : b("", !0),
                F.value === n.comment.id ? (l(), O(bt, {
                  key: 1,
                  modelValue: M.value,
                  "onUpdate:modelValue": c[5] || (c[5] = (N) => M.value = N),
                  mentions: p.value,
                  "onUpdate:mentions": c[6] || (c[6] = (N) => p.value = N),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: t.locked,
                  onSubmit: (N) => Se(n.comment),
                  onCancel: c[7] || (c[7] = (N) => F.value = void 0)
                }, {
                  actions: G(() => [
                    x(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: c[4] || (c[4] = (N) => F.value = void 0)
                    }),
                    x(e(P), {
                      type: "button",
                      size: "small",
                      label: "Save",
                      disabled: t.locked || !M.value.trim(),
                      onClick: (N) => Se(n.comment)
                    }, null, 8, ["disabled", "onClick"])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (l(), O(St, {
                  key: 2,
                  source: n.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (l(), o(j, { key: 1 }, [
              c[21] || (c[21] = $("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              $("span", Il, [
                $("strong", null, h(e(ae)(n.entry.actor) ?? "Person unavailable"), 1),
                te(" " + h(ke(n).charAt(0).toLowerCase() + ke(n).slice(1)) + " ", 1),
                n.entry.kind !== "created" && (n.entry.before != null || n.entry.after != null) ? (l(), o(j, { key: 0 }, [
                  x(Le, {
                    field: n.field,
                    value: n.entry.before,
                    name: e(ae)
                  }, null, 8, ["field", "value", "name"]),
                  c[20] || (c[20] = $("span", { "aria-label": "changed to" }, "→", -1)),
                  x(Le, {
                    field: n.field,
                    value: n.entry.after,
                    name: e(ae)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : b("", !0),
                $("time", {
                  datetime: n.entry.at,
                  title: e(Ne)(n.entry.at)
                }, h(e(ze)(n.entry.at, S.value)), 9, Ml)
              ])
            ], 64))
          ], 2))), 128))
        ])) : b("", !0),
        I.value !== "history" && e(T).after.value ? (l(), O(e(P), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(T).pending.value,
          onClick: c[8] || (c[8] = (n) => e(T).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        t.writable && I.value !== "history" ? (l(), o("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Ae(Oe, ["prevent"])
        }, [
          x(bt, {
            modelValue: y.value,
            "onUpdate:modelValue": c[9] || (c[9] = (n) => y.value = n),
            mentions: D.value,
            "onUpdate:mentions": c[10] || (c[10] = (n) => D.value = n),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: t.locked,
            onSubmit: Oe,
            onCancel: c[11] || (c[11] = (n) => y.value = "")
          }, {
            actions: G(() => [
              x(e(P), {
                type: "submit",
                label: "Comment",
                "aria-label": "Post comment",
                size: "small",
                disabled: t.locked || !y.value.trim()
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["modelValue", "mentions", "disabled"])
        ], 32)) : b("", !0)
      ], 8, hl)) : C.value === "relationships" ? (l(), o("div", {
        key: 1,
        id: e(m) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        $("h3", null, "Child " + h(e(s).many), 1),
        e(W).pending.value && !e(W).loaded.value ? (l(), o("p", Dl, "Loading child " + h(e(s).many) + "…", 1)) : b("", !0),
        e(W).error.value ? (l(), o("div", El, [
          te(h(e(oe)(e(W).error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry child " + e(s).many,
            onClick: c[12] || (c[12] = (n) => e(W).retry())
          }, null, 8, ["label"])
        ])) : e(W).loaded.value && !e(W).rows.value.length ? (l(), o("p", Tl, "No child " + h(e(s).many) + ".", 1)) : b("", !0),
        e(W).rows.value.length ? (l(), o("ul", Nl, [
          (l(!0), o(j, null, _(e(W).rows.value, (n) => (l(), o("li", {
            key: n.id
          }, [
            $("a", {
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(t.board, n.id),
              onClick: (N) => me(N, n.id)
            }, h(n.key) + " · " + h(e(se)(n)), 9, Kl),
            $("small", null, h(e(xe)(t.schema, n)), 1)
          ]))), 128))
        ])) : b("", !0),
        e(W).after.value ? (l(), O(e(P), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(W).pending.value,
          onClick: c[13] || (c[13] = (n) => e(W).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        $("div", Bl, [
          $("h3", null, "Linked " + h(e(s).many), 1),
          t.writable && t.schema.relation_types.length && k.value === void 0 ? (l(), O(e(P), {
            key: 0,
            type: "button",
            label: "Link " + e(s).a,
            text: "",
            size: "small",
            disabled: t.locked,
            onClick: c[14] || (c[14] = (n) => k.value = "")
          }, {
            icon: G(({ class: n }) => [
              x(e(ee), {
                icon: "tabler:plus",
                class: ut(n),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label", "disabled"])) : b("", !0)
        ]),
        t.writable && k.value !== void 0 ? (l(), O(kl, {
          key: k.value,
          work: t.work,
          board: t.board,
          schema: t.schema,
          item: t.item.id,
          linked: V.value,
          locked: t.locked,
          relation: k.value || void 0,
          onCancel: c[15] || (c[15] = (n) => k.value = void 0),
          onLink: c[16] || (c[16] = (n) => t.submit([n], () => {
            k.value = void 0;
          }))
        }, null, 8, ["work", "board", "schema", "item", "linked", "locked", "relation"])) : b("", !0),
        J.value.pending.value && !J.value.loaded.value ? (l(), o("p", Vl, "Loading links…")) : b("", !0),
        J.value.error.value ? (l(), o("div", Fl, [
          te(h(e(oe)(J.value.error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: c[17] || (c[17] = (n) => J.value.retry())
          })
        ])) : J.value.loaded.value && !V.value.length && k.value === void 0 ? (l(), o("p", Ul, "No linked " + h(e(s).many) + ".", 1)) : b("", !0),
        V.value.length ? (l(), o("ul", jl, [
          (l(!0), o(j, null, _(V.value, (n, N) => (l(), o("li", {
            key: n.type + n.outward + (n.item ?? N),
            class: "issue-link-row"
          }, [
            $("span", Wl, h(n.label), 1),
            n.item && n.board ? (l(), o("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(n.board, n.item),
              title: n.peer ? e(se)(n.peer) : void 0,
              "aria-label": n.peer ? void 0 : n.label + ", open linked " + e(s).one + " " + (N + 1),
              onClick: (pe) => me(pe, n.item, n.board)
            }, h(n.peer ? n.peer.key + " · " + e(se)(n.peer) : "Open " + e(s).one), 9, Hl)) : (l(), o("span", Jl, h(e(s).One) + " you cannot see", 1)),
            n.peer ? (l(), o("small", Gl, h(e(xe)(t.schema, n.peer)), 1)) : b("", !0),
            t.writable && e(ht)(t.board, t.item.id, n) ? (l(), O(e(P), {
              key: 3,
              type: "button",
              text: "",
              size: "small",
              severity: "secondary",
              class: "issue-unlink",
              "aria-label": "Remove link: " + n.label + " " + (n.peer?.key ?? e(s).one),
              title: "Remove link",
              disabled: t.locked,
              onClick: (pe) => L(n)
            }, {
              icon: G(() => [
                x(e(ee), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "disabled", "onClick"])) : b("", !0)
          ]))), 128))
        ])) : b("", !0),
        J.value.after.value ? (l(), O(e(P), {
          key: 10,
          text: "",
          label: "Load more links",
          size: "small",
          loading: J.value.pending.value,
          onClick: c[18] || (c[18] = (n) => J.value.load(!0))
        }, null, 8, ["loading"])) : b("", !0)
      ], 8, ql)) : C.value === "runs" ? (l(), o("div", {
        key: 2,
        id: e(m) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        x(ol, {
          work: t.work,
          board: t.board,
          item: t.item,
          schema: t.schema,
          sequence: t.sequence,
          onDenied: R
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, Xl)) : b("", !0)
    ], 8, pl));
  }
});
async function Yl(t, v, u, s) {
  const { total: i } = await t.boardRead(v, "count", { where: { field: "parent", op: "eq", value: u.id } }), g = i ? ` and its ${i === 1 ? "child " + s.one : i + " child " + s.many}` : "";
  return `${u.key} “${se(u)}” goes to the trash with its comments and history${g}. An administrator or an agent can restore it until the board empties its trash.`;
}
const $e = 320, We = 760, Ql = 320;
function _l(t) {
  const v = E(480), u = E(We), s = z(() => Math.max($e, Math.min(u.value, v.value)));
  let i, g = !1, m = !1, w;
  function C() {
    if (i)
      try {
        localStorage.setItem(i, String(v.value));
      } catch {
      }
  }
  async function k() {
    try {
      const p = await zt();
      if (!p) return;
      if (i = "work-kanban.issue-panel-width." + p, m) C();
      else {
        const S = Number(localStorage.getItem(i));
        Number.isFinite(S) && S >= $e && S <= We && (v.value = S);
      }
    } catch {
    }
  }
  be(t, (p, S, q) => {
    if (!p) return;
    const R = (B) => {
      u.value = Math.max($e, Math.min(We, B - Ql));
    }, T = new ResizeObserver(([B]) => R(B.contentRect.width));
    T.observe(p), q(() => T.disconnect()), g || (g = !0, k());
  }, { immediate: !0, flush: "post" });
  function y(p) {
    v.value = Math.max($e, Math.min(u.value, Math.round(p))), m = !0;
  }
  function D() {
    const p = t();
    return p && getComputedStyle(p).direction === "rtl" ? -1 : 1;
  }
  function I(p) {
    if (p.button !== 0 || !p.isPrimary) return;
    const S = p.currentTarget;
    S.focus({ preventScroll: !0 }), S.setPointerCapture(p.pointerId), w = { id: p.pointerId, x: p.clientX, width: s.value, direction: D() }, p.preventDefault();
  }
  function X(p) {
    w?.id === p.pointerId && y(w.width + (w.x - p.clientX) * w.direction);
  }
  function F(p) {
    w?.id === p.pointerId && (w = void 0, m && C());
  }
  function M(p) {
    const S = (p.shiftKey ? 64 : 16) * D(), q = {
      ArrowLeft: s.value + S,
      ArrowRight: s.value - S,
      Home: $e,
      End: u.value
    };
    Object.hasOwn(q, p.key) && (p.preventDefault(), y(q[p.key]), C());
  }
  return { width: s, minimum: $e, available: u, start: I, move: X, stop: F, key: M };
}
const ei = ["data-full-page", "role", "aria-labelledby"], ti = ["aria-label", "aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], ai = ["id", "data-scrolled"], li = { class: "kx-drawer-h kanban-issue-header" }, ii = ["id"], ni = ["title"], si = { class: "kanban-issue-header-actions" }, oi = { class: "kx-drawer-b kanban-issue-body" }, ri = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, ui = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, di = ["href", "aria-disabled"], ci = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, vi = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, mi = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, fi = { key: 0 }, bi = {
  key: 4,
  class: "kanban-issue-blockers",
  role: "group",
  "aria-label": "Blocked by"
}, yi = ["href", "title", "onClick"], ki = { class: "kanban-issue-fields" }, pi = {
  key: 0,
  class: "kanban-status-anchor"
}, hi = ["data-status-tone"], gi = { class: "kanban-status-options" }, wi = ["id"], $i = {
  key: 2,
  class: "kanban-issue-approval"
}, xi = { key: 0 }, Ci = { class: "kx-head-sub" }, Si = { class: "kanban-issue-form-actions" }, Ri = { class: "kanban-issue-fields" }, zi = { class: "kx-head-sub" }, Pi = {
  key: 8,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, Li = { class: "kx-head-sub" }, ji = /* @__PURE__ */ ye({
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
  setup(t, { expose: v, emit: u }) {
    const s = Xe(), i = t, g = u, m = ce(), w = ce(), C = E(!1), k = ce(), y = ce(), D = ce(), I = _l(() => i.surface), X = E(), F = E(!1), M = E(), p = E(!1);
    function S(a) {
      p.value = a.currentTarget.scrollTop > 0;
    }
    const q = Je(), R = ft(), T = ft(), B = Yt(/* @__PURE__ */ new Map()), W = z(() => i.issue ? B.get(i.issue) : void 0), ae = z(() => W.value?.saving ?? !1), J = z(() => W.value?.command.uncertain ?? !1), V = z(() => ae.value || J.value), H = z(() => ua(i.schema)), L = z(() => {
      const a = i.summaryItem;
      if (m.value?.item.id === i.issue) return m.value?.item;
      if (!a || a.id !== i.issue || we(y.value)) return;
      const { id: d, key: r, type: A, state: Y, version: U, parent: Q } = a, K = { title: da(a) };
      Object.hasOwn(a.values, "assignee") && (K.assignee = dt(a.values.assignee));
      const ne = Object.fromEntries(Object.keys(K).map((ge) => [ge, "visible"]));
      return { id: d, key: r, type: A, state: Y, version: U, parent: Q, values: K, value_states: ne };
    }), le = z(() => H.value.item_types.find((a) => a.id === L.value?.type)), Oe = z(() => H.value.processes.find((a) => a.id === le.value?.process)), re = z(() => Oe.value?.states.find((a) => a.id === L.value?.state)), ue = z(() => L.value ? ca(H.value, L.value) : []), Se = z(() => ue.value.filter((a) => m.value?.field_edit?.[a.code] === "editable")), ve = z(() => ue.value.filter((a) => va(a) || re.value?.require?.includes(a.code))), Ie = z(() => ue.value.filter((a) => !ve.value.includes(a))), me = Ce(async (a) => {
      const d = i.issue;
      if (!d) return { rows: [] };
      const r = i.board.board_id, A = await i.work.boardRead(r, "list_links", { item: { id: d }, limit: 50, after: a });
      return { rows: await ul(i.work, r, rl(H.value, r, d, A.links)), after: A.after };
    }, (a) => JSON.stringify([a.type, a.outward, a.board, a.item])), ke = z(() => cl(H.value, me.rows.value)), f = E();
    function c() {
      X.value?.hide(), f.value?.openLinkForm("blocks:inward");
    }
    const n = z(() => m.value ? ma(H.value, m.value, ke.value.map((a) => a.peer.key)) : []), N = z(() => ue.value.find((a) => a.code === "title") ?? ue.value.find((a) => a.code === "name")), pe = z(() => ue.value.find((a) => a.code === "description")), Pt = z(() => ve.value.filter((a) => !["title", "name", "description"].includes(a.code))), ie = ce(), de = z(() => i.board.access.write && m.value?.access.write === !0), Lt = z(() => i.summaryAssignee && dt(i.summaryItem?.values.assignee));
    function Ze(a) {
      const d = Lt.value, r = He(a);
      if (d && r?.id === d.id && r.kind === d.kind) return i.summaryAssignee;
    }
    const At = xt(() => [
      ...ue.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => L.value?.values[a.code]),
      ...L.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Ze(a))), Ot = (a) => Ze(a) ?? At(a), Z = E(), It = z(() => H.value.fields.filter((a) => Z.value?.fields.includes(a.code))), Mt = z(() => i.plannedMove?.operations.find((a) => a.op === "transition"));
    function Ye() {
      m.value = void 0, w.value = void 0, Z.value = void 0, ie.value = void 0;
    }
    function Qe(a) {
      we(a) && (R(), T(), Ye(), C.value = !1, y.value = a, g("denied", a));
    }
    async function _e(a) {
      const d = T();
      if (k.value = void 0, w.value = void 0, !!a)
        try {
          const r = await mt(i.work, i.board.board_id, a);
          d() && (w.value = r.item);
        } catch (r) {
          d() && !we(r) && (k.value = r);
        }
    }
    let Ue = Promise.resolve();
    function he(a, d = !1, r) {
      return Ue = Dt(a, d, r);
    }
    async function qt(a, d) {
      he(a, !1, d);
      let r;
      do
        await (r = Ue);
      while (r !== Ue);
    }
    async function Dt(a, d = !1, r) {
      const A = i.issue;
      if (!A) return;
      const Y = R();
      C.value = !0, y.value = void 0;
      try {
        const U = i.board.board_id, Q = i.board.access.write, ne = await ((d ? i.initialIssue?.(U, A, Q, a) : void 0) ?? mt(i.work, U, A, Q, a, r));
        if (!Y()) return;
        m.value = ne, me.load(), !ne.access.write && !J.value && (Z.value = void 0, ie.value = void 0), (a === void 0 || w.value?.id !== ne.item.parent) && _e(ne.item.parent);
        const ge = Mt.value;
        if (ge && ge.item === A && !Z.value) {
          const ot = $t(ne.transitions).find((De) => De.id === ge.transition && De.region === ge.region);
          ot ? st(ot, i.plannedMove?.operations.map((De) => ({ ...De }))) : D.value = new Error("It cannot move to that status. Review the workflow and try again.");
        }
      } catch (U) {
        Y() && (y.value = U, Qe(U));
      } finally {
        Y() && (C.value = !1);
      }
    }
    v({
      openedItem: z(() => m.value?.item),
      refresh: (a) => {
        if (i.issue && !we(y.value)) return he(a);
      }
    });
    function Et(a) {
      R(), T(), X.value?.hide(), Ye(), me.reset(), C.value = !1, k.value = void 0, y.value = void 0, D.value = W.value?.problem, a && (he(i.sequence, !0), Re(() => {
        M.value?.focus({ preventScroll: !0 });
        const d = M.value?.parentElement;
        d && (d.scrollTop = 0);
      }));
    }
    be(
      [() => i.issue, () => i.sequence, () => i.board.access.write, () => i.plannedMove],
      ([a, d, r, A], [Y, U, Q, K]) => {
        a !== Y ? Et(a) : a && (d !== U || r !== Q || A && A !== K) && he(d);
      },
      { immediate: !0 }
    ), Qt(() => {
      R(), T();
    });
    function et(a, d) {
      V.value || g("open", a, d);
    }
    function tt(a, d) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), d && et(d));
    }
    function Tt(a) {
      tt(a, w.value?.id);
    }
    function at() {
      V.value || g("close");
    }
    function Nt() {
      M.value?.focus({ preventScroll: !0 }), he();
    }
    async function Kt() {
      const a = L.value;
      if (!a || V.value) return;
      D.value = void 0;
      let d;
      try {
        d = await Yl(i.work, i.board.board_id, a, s.value);
      } catch (A) {
        i.issue === a.id && (D.value = A);
        return;
      }
      await wa.confirm({
        header: "Delete " + s.value.one,
        message: d,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await fe([{ op: "delete", item: a.id }], () => g("close"));
    }
    let lt = !1;
    function Bt() {
      lt = F.value;
    }
    function Vt(a) {
      a.defaultPrevented || V.value || (lt ? X.value?.hide() : Z.value ? je() : at());
    }
    function Ft(a) {
      !L.value || !it(a) || V.value || Z.value || ie.value || (ie.value = { field: a.code, item: L.value, value: L.value.values[a.code] }, D.value = void 0);
    }
    function it(a) {
      return de.value && Se.value.includes(a);
    }
    function Me(a) {
      const d = ie.value, r = d?.field === a.code;
      return {
        field: a,
        value: r ? d.value : L.value?.values[a.code],
        editable: it(a),
        editing: r,
        saving: V.value || !!Z.value,
        board: i.board.board_id,
        work: i.work,
        name: Ot,
        onEdit: () => Ft(a),
        onInput: Ut,
        onCommit: jt,
        onCancel: qe
      };
    }
    function Ut(a) {
      ie.value && (ie.value = { ...ie.value, value: a });
    }
    function qe() {
      ie.value = void 0, D.value = void 0;
    }
    async function jt() {
      const a = ie.value;
      if (!a || V.value) return;
      if (!Se.value.some((r) => r.code === a.field)) return qe();
      const d = ba(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!d.values && !d.clear) return qe();
      await fe([{ op: "set", item: a.item.id, expect_version: a.item.version, ...d }], qe);
    }
    function je() {
      Z.value = void 0, D.value = void 0, i.plannedMove && g("moveFinished");
    }
    function nt(a) {
      return [q, "transition", a.id, a.region].filter(Boolean).join("-");
    }
    function Wt(a) {
      X.value?.hide(), st(a);
    }
    function Ht() {
      X.value?.hide(), L.value && fe([{ op: "approve", item: L.value.id, visit: L.value.visit, decision: "approve" }]);
    }
    async function fe(a, d, r = !1) {
      if (!de.value || ae.value || !L.value || J.value && !r) return !1;
      const A = L.value.id, Y = i.board.board_id, U = W.value ?? {
        command: new ya((K) => ha(i.work, Y, K)),
        saving: !1,
        success: d,
        removes: a.some((K) => K.op === "delete")
      };
      B.set(A, { ...U, saving: !0 }), D.value = void 0;
      let Q;
      try {
        const K = await U.command.submit({ ops: a }), ne = K.seq ?? K.as_of;
        return i.issue === A && (U.success?.(), U.removes || await qt(ne, K.token)), g("changed", ne, !1, K.token), !0;
      } catch (K) {
        return Q = K, i.issue === A && (D.value = K, we(K) && (m.value && (m.value = { ...m.value, access: { ...m.value.access, write: !1 }, field_edit: void 0 }), await he())), we(K) && g("denied", K), !1;
      } finally {
        U.command.uncertain ? B.set(A, { ...U, saving: !1, problem: Q }) : B.delete(A);
      }
    }
    async function Jt() {
      J.value && await fe([], void 0, !0);
    }
    function st(a, d) {
      if (!m.value || !de.value || V.value) return;
      const r = ka(H.value, m.value, a.id, a.region);
      if (!r) return;
      const A = m.value.item, [Y, ...U] = d ?? [{ op: "transition", item: A.id, transition: a.id, region: a.region }], Q = [{ ...Y, expect_version: A.version }, ...U];
      !r.length && !d ? fe(Q) : Z.value = { fields: r.map((K) => K.code), values: {}, operations: Q };
    }
    function Gt() {
      const a = Z.value;
      if (!a || !de.value || V.value || a.fields.some((A) => !pa(a.values[A]))) return;
      const [d, ...r] = a.operations;
      fe([{ ...d, values: a.values }, ...r], je);
    }
    return (a, d) => t.issue ? (l(), o("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": t.fullPage || void 0,
      style: gt({ "--kanban-issue-width": e(I).width.value + "px" }),
      role: t.fullPage ? "region" : "dialog",
      "aria-labelledby": e(q) + "-identity",
      onKeydownCapture: Ke(Bt, ["esc"]),
      onKeydown: Ke(Vt, ["esc"])
    }, [
      t.fullPage ? b("", !0) : (l(), o("div", {
        key: 0,
        class: "kanban-issue-resizer",
        role: "separator",
        tabindex: "0",
        "aria-label": e(s).One + " panel width",
        "aria-orientation": "vertical",
        "aria-controls": e(q) + "-panel",
        "aria-valuemin": e(I).minimum,
        "aria-valuemax": e(I).available.value,
        "aria-valuenow": e(I).width.value,
        onPointerdown: d[0] || (d[0] = //@ts-ignore
        (...r) => e(I).start && e(I).start(...r)),
        onPointermove: d[1] || (d[1] = //@ts-ignore
        (...r) => e(I).move && e(I).move(...r)),
        onPointerup: d[2] || (d[2] = //@ts-ignore
        (...r) => e(I).stop && e(I).stop(...r)),
        onPointercancel: d[3] || (d[3] = //@ts-ignore
        (...r) => e(I).stop && e(I).stop(...r)),
        onLostpointercapture: d[4] || (d[4] = //@ts-ignore
        (...r) => e(I).stop && e(I).stop(...r)),
        onKeydown: d[5] || (d[5] = //@ts-ignore
        (...r) => e(I).key && e(I).key(...r))
      }, null, 40, ti)),
      $("div", {
        id: e(q) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": p.value || void 0,
        onScrollPassive: S
      }, [
        $("header", li, [
          L.value ? (l(), O(fa, {
            key: 0,
            type: L.value.type,
            label: le.value?.title
          }, null, 8, ["type", "label"])) : b("", !0),
          $("div", {
            id: e(q) + "-identity",
            ref_key: "header",
            ref: M,
            class: "kx-drawer-title kanban-issue-identity",
            tabindex: "-1"
          }, [
            $("span", null, h(L.value?.key ?? e(s).One + " details"), 1)
          ], 8, ii),
          le.value ? (l(), o("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: le.value.title
          }, h(le.value.title), 9, ni)) : b("", !0),
          $("div", si, [
            L.value ? (l(), O(e(P), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": t.fullPage ? "Open side panel" : "Open full page",
              title: t.fullPage ? "Open side panel" : "Open full page",
              disabled: V.value,
              onClick: d[6] || (d[6] = (r) => g("fullPage", !t.fullPage))
            }, {
              icon: G(() => [
                x(e(ee), {
                  icon: t.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : b("", !0),
            L.value ? (l(), O(e(P), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: t.copyStatus || "Copy link",
              onClick: d[7] || (d[7] = (r) => g("copy"))
            }, {
              icon: G(() => [
                x(e(ee), {
                  icon: t.copyStatus?.endsWith(" link copied.") ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : b("", !0),
            m.value?.access.delete ? (l(), O(e(P), {
              key: 2,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Delete " + e(s).one,
              title: "Delete " + e(s).one,
              disabled: V.value,
              onClick: Kt
            }, {
              icon: G(() => [
                x(e(ee), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : b("", !0),
            x(e(P), {
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Close " + e(s).one + " details",
              title: "Close " + e(s).one + " details",
              disabled: V.value,
              onClick: at
            }, {
              icon: G(() => [
                x(e(ee), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])
          ])
        ]),
        $("div", oi, [
          y.value ? (l(), o("div", ri, [
            te(h(e(oe)(y.value, H.value).message) + " ", 1),
            x(e(P), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry",
              onClick: Nt
            })
          ])) : b("", !0),
          C.value && !L.value ? (l(), O(ct, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : b("", !0),
          L.value ? (l(), o(j, { key: 2 }, [
            L.value.parent ? (l(), o("nav", ui, [
              x(e(ee), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              w.value ? (l(), o("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Ve) + "/" + e(Fe)(t.board.board_id, w.value.id),
                "aria-disabled": V.value || void 0,
                onClick: Tt
              }, h(w.value.key) + " · " + h(e(se)(w.value)), 9, di)) : k.value ? (l(), o(j, { key: 1 }, [
                d[12] || (d[12] = $("span", null, "The parent could not be loaded.", -1)),
                x(e(P), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: d[8] || (d[8] = (r) => _e(L.value.parent))
                })
              ], 64)) : (l(), o("span", ci, "Loading parent issue…"))
            ])) : b("", !0),
            N.value ? (l(), O(Ee, Pe({ key: 1 }, Me(N.value), {
              heading: e(se)(L.value)
            }), null, 16, ["heading"])) : (l(), o("h2", vi, h(e(se)(L.value)), 1)),
            D.value ? (l(), o("div", mi, [
              te(h(e(oe)(D.value, H.value).message) + " ", 1),
              e(oe)(D.value, H.value).code ? (l(), o("small", fi, h(e(oe)(D.value, H.value).code), 1)) : b("", !0),
              J.value ? (l(), O(e(P), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: ae.value,
                onClick: Jt
              }, null, 8, ["loading"])) : b("", !0)
            ])) : b("", !0),
            ke.value.length ? (l(), o("div", bi, [
              x(e(ee), {
                icon: "tabler:ban",
                "aria-hidden": "true"
              }),
              d[13] || (d[13] = $("span", null, "Blocked by", -1)),
              $("ul", null, [
                (l(!0), o(j, null, _(ke.value, (r) => (l(), o("li", {
                  key: r.item
                }, [
                  $("a", {
                    class: "kanban-issue-link",
                    href: e(Ve) + "/" + e(Fe)(r.board, r.item),
                    title: e(se)(r.peer),
                    onClick: (A) => tt(A, r.item)
                  }, h(r.peer.key) + " · " + h(e(se)(r.peer)), 9, yi),
                  $("small", null, h(e(xe)(H.value, r.peer)), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            $("dl", ki, [
              $("div", null, [
                d[14] || (d[14] = $("dt", { class: "kx-head-sub" }, "Status", -1)),
                $("dd", null, [
                  de.value && (n.value.length || L.value.gate?.can_approve) ? (l(), o("div", pi, [
                    x(e(P), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e(xe)(H.value, L.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": F.value,
                      disabled: V.value || !!Z.value,
                      onClick: d[9] || (d[9] = Ae((r) => X.value?.toggle(r), ["stop"]))
                    }, {
                      default: G(() => [
                        $("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(vt)(re.value),
                          "aria-hidden": "true"
                        }, null, 8, hi),
                        $("span", null, h(e(xe)(H.value, L.value)), 1),
                        x(e(ee), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    x(e(xa), {
                      ref_key: "statusPopover",
                      ref: X,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: d[10] || (d[10] = (r) => F.value = !0),
                      onHide: d[11] || (d[11] = (r) => F.value = !1)
                    }, {
                      default: G(() => [
                        $("ul", gi, [
                          (l(!0), o(j, null, _(n.value, ({ edge: r, reason: A, needsBlocker: Y }, U) => (l(), o("li", {
                            key: r.id + ":" + (r.region ?? "")
                          }, [
                            x(e(P), {
                              type: "button",
                              text: "",
                              severity: "secondary",
                              size: "small",
                              label: r.name,
                              autofocus: U === 0,
                              "aria-disabled": A ? !0 : void 0,
                              "aria-describedby": A ? nt(r) : void 0,
                              onClick: (Q) => !A && Wt(r)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            A ? (l(), o("small", {
                              key: 0,
                              id: nt(r)
                            }, h(A), 9, wi)) : b("", !0),
                            Y ? (l(), O(e(P), {
                              key: 1,
                              type: "button",
                              text: "",
                              size: "small",
                              label: "Link what blocks it",
                              onClick: c
                            })) : b("", !0)
                          ]))), 128))
                        ]),
                        L.value.gate?.can_approve ? (l(), O(e(P), {
                          key: 0,
                          type: "button",
                          text: "",
                          severity: "secondary",
                          size: "small",
                          label: "Approve",
                          onClick: Ht
                        })) : b("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (l(), O(Sa, {
                    key: 1,
                    label: e(xe)(H.value, L.value),
                    tone: e(vt)(re.value)
                  }, null, 8, ["label", "tone"])),
                  L.value.gate ? (l(), o("small", $i, [
                    te(h(L.value.gate.approvals.filter((r) => r.decision === "approve").length) + " approvals", 1),
                    re.value?.release_when?.approvals ? (l(), o("span", xi, " of " + h(re.value.release_when.approvals.min) + " required", 1)) : b("", !0)
                  ])) : b("", !0)
                ])
              ]),
              (l(!0), o(j, null, _(Pt.value, (r) => (l(), o("div", {
                key: r.code
              }, [
                $("dt", Ci, h(r.title), 1),
                $("dd", null, [
                  x(Ee, Pe({ ref_for: !0 }, Me(r)), null, 16)
                ])
              ]))), 128))
            ]),
            C.value && !m.value ? (l(), O(ct, {
              key: 5,
              variant: "issue",
              label: "Loading " + e(s).one + " details…"
            }, null, 8, ["label"])) : b("", !0),
            Z.value ? (l(), o("form", {
              key: 6,
              class: "kanban-issue-edit",
              onSubmit: Ae(Gt, ["prevent"])
            }, [
              d[15] || (d[15] = $("h3", null, "Confirm status change", -1)),
              (l(!0), o(j, null, _(It.value, (r) => (l(), O(Ct, {
                key: r.code,
                modelValue: Z.value.values[r.code],
                "onUpdate:modelValue": (A) => Z.value.values[r.code] = A,
                field: r,
                work: t.work,
                board: t.board.board_id,
                required: "",
                disabled: V.value || !de.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              $("div", Si, [
                x(e(P), {
                  type: "button",
                  label: "Cancel",
                  severity: "secondary",
                  text: "",
                  size: "small",
                  disabled: V.value,
                  onClick: je
                }, null, 8, ["disabled"]),
                x(e(P), {
                  type: "submit",
                  label: "Confirm move",
                  size: "small",
                  loading: ae.value,
                  disabled: !de.value || J.value
                }, null, 8, ["loading", "disabled"])
              ])
            ], 32)) : b("", !0),
            Ie.value.length ? (l(), O($a, {
              key: 7,
              label: "More fields"
            }, {
              default: G(() => [
                $("dl", Ri, [
                  (l(!0), o(j, null, _(Ie.value, (r) => (l(), o("div", {
                    key: r.code
                  }, [
                    $("dt", zi, h(r.title), 1),
                    $("dd", null, [
                      x(Ee, Pe({ ref_for: !0 }, Me(r)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : b("", !0),
            pe.value ? (l(), o("section", Pi, [
              $("h3", Li, h(pe.value.title), 1),
              x(Ee, _t(ea(Me(pe.value))), null, 16)
            ])) : b("", !0),
            m.value ? (l(), O(Zl, {
              key: 9,
              ref_key: "streams",
              ref: f,
              links: e(me),
              item: m.value.item,
              schema: H.value,
              board: t.board.board_id,
              work: t.work,
              writable: de.value,
              locked: V.value || !!Z.value,
              sequence: t.sequence,
              submit: fe,
              onOpen: et,
              onDenied: Qe
            }, null, 8, ["links", "item", "schema", "board", "work", "writable", "locked", "sequence"])) : b("", !0),
            m.value ? ta(a.$slots, "extensions", {
              issue: m.value.item
            }, void 0, void 0, 10) : b("", !0)
          ], 64)) : b("", !0)
        ])
      ], 40, ai)
    ], 44, ei)) : b("", !0);
  }
});
export {
  ji as default
};
