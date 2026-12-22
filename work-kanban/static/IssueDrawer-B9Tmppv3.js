import { defineComponent as Ce, ref as E, computed as z, openBlock as l, createElementBlock as s, Fragment as j, renderList as ee, createBlock as M, unref as e, withCtx as Z, createElementVNode as $, toDisplayString as g, createCommentVNode as b, watch as be, nextTick as Re, withKeys as Be, createVNode as x, isRef as rt, createTextVNode as ne, useId as Je, onMounted as Zt, withModifiers as Le, mergeProps as Ne, createSlots as Yt, normalizeStyle as wt, shallowRef as ce, normalizeClass as ut, shallowReactive as Qt, onScopeDispose as _t, normalizeProps as ea, guardReactiveProps as ta, renderSlot as aa } from "vue";
import { j as He, _ as $t, k as la, r as ia, a as xe, b as oe, i as Te, w as xt, q as Ge, u as Xe, t as se, e as na, d as sa, g as oa, l as ra, m as Ct, n as ua, o as da, s as Ve, v as Fe, x as $e, c as ca, y as ge, z as va, A as dt, B as ma, C as fa, D as ba, E as ya, F as ct, G as vt, H as mt, I as ka, K as pa, J as ha, p as ga, h as wa, L as ft } from "./kanban-page-DhPyvcyp.js";
import { Icon as _ } from "@iconify/vue";
import { api as $a, host as xa } from "@wippy-fe/proxy";
import { _ as Ca } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import P from "primevue/button";
import Sa from "primevue/popover";
import { d as Ra, _ as za } from "./date-CsTbeVRO.js";
import { _ as St, a as Rt, e as Ke, r as ze, b as bt } from "./FieldControl.vue_vue_type_script_setup_true_lang-BcOkyL0I.js";
import zt from "primevue/tag";
import yt from "primevue/select";
const Pa = {
  key: 0,
  class: "issue-field-values"
}, La = { dir: "auto" }, Aa = {
  key: 3,
  class: "issue-field-value",
  dir: "auto"
}, Pe = /* @__PURE__ */ Ce({
  __name: "FieldDisplay",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    name: { type: Function },
    marks: { type: Boolean }
  },
  setup(t) {
    const v = t, u = E(!1), r = z(() => Array.isArray(v.value) ? v.value.slice(0, u.value ? void 0 : 4) : []), i = z(() => v.marks && !Array.isArray(v.value) ? He(v.value) : void 0), p = z(() => Array.isArray(v.value) ? v.value.length - 4 : 0);
    function m(w) {
      if (w == null || w === "") return "—";
      const C = He(w);
      if (C) return v.name?.(C) ?? (C.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof w == "object") return "Referenced item";
      if (typeof w == "boolean") return w ? "Yes" : "No";
      const y = v.field?.options?.find((k) => k.id === w);
      return y ? y.label ?? y.id : v.field?.form === "time" && typeof w == "string" ? Ra(w) : String(w);
    }
    return (w, C) => Array.isArray(t.value) && t.value.length ? (l(), s("span", Pa, [
      (l(!0), s(j, null, ee(r.value, (y, k) => (l(), M(e(zt), {
        key: k,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: Z(() => [
          $("span", La, g(m(y)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      p.value > 0 ? (l(), M(e(P), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: u.value ? "Show fewer" : "Show " + p.value + " more",
        "aria-label": (u.value ? "Show fewer " : "Show " + p.value + " more ") + (t.field?.title ?? "values"),
        "aria-expanded": u.value,
        onClick: C[0] || (C[0] = (y) => u.value = !u.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : b("", !0)
    ])) : i.value ? (l(), M($t, {
      key: 1,
      id: i.value.id,
      name: m(i.value),
      text: ""
    }, null, 8, ["id", "name"])) : t.marks && t.field?.code === "priority" && typeof t.value == "string" && t.value ? (l(), M(la, {
      key: 2,
      priority: t.value,
      label: m(t.value),
      text: ""
    }, null, 8, ["priority", "label"])) : (l(), s("span", Aa, g(m(Array.isArray(t.value) ? void 0 : t.value)), 1));
  }
}), Oa = {
  key: 0,
  class: "kanban-issue-form-actions"
}, Ia = {
  key: 1,
  class: "kanban-rich-field"
}, Ma = ["aria-disabled"], qa = {
  key: 2,
  class: "kanban-rich-empty"
}, Da = ["aria-label", "title", "aria-disabled"], Ea = {
  key: 2,
  class: "kanban-issue-title"
}, Na = {
  class: "kx-title",
  dir: "auto"
}, Ka = ["aria-label", "title", "aria-disabled"], Ba = { key: 3 }, Ta = ["aria-label", "aria-disabled"], Va = {
  key: 2,
  class: "kanban-inline-static"
}, De = /* @__PURE__ */ Ce({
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
    const u = t, r = v, i = E(), p = E(), m = E(), w = z(() => Array.isArray(u.value) && u.value.length > 4), C = z(() => ia.includes(u.field.code)), y = z(() => typeof u.value == "string" ? u.value : "");
    let k = !1;
    be(() => u.editing, async (I) => {
      await Re(), I ? m.value?.focus() : k && p.value?.focus({ preventScroll: !0 }), k = !1;
    });
    function D(I) {
      I.relatedTarget instanceof Node && i.value?.contains(I.relatedTarget) || Re(() => {
        u.editing && r("commit");
      });
    }
    function O(I) {
      u.saving || (I.preventDefault(), I.stopPropagation(), k = !0, r("cancel"));
    }
    function G(I) {
      u.saving || I.shiftKey || I.isComposing || !(I.target instanceof Element) || I.target.closest("button, wc-principal-picker") || C.value && !I.metaKey && !I.ctrlKey || (I.target instanceof HTMLTextAreaElement && I.preventDefault(), Re(() => {
        i.value?.querySelector('[aria-expanded="true"]') || F();
      }));
    }
    function F() {
      u.editing && (k = !0, r("commit"));
    }
    return (I, h) => t.editing ? (l(), s("div", {
      key: 0,
      ref_key: "editor",
      ref: i,
      class: "kanban-inline-editor",
      onFocusout: D,
      onKeydownCapture: Be(O, ["esc"]),
      onKeydown: Be(G, ["enter"])
    }, [
      x(St, {
        ref_key: "control",
        ref: m,
        field: t.field,
        "model-value": t.value,
        board: t.board,
        work: t.work,
        inline: "",
        disabled: t.saving,
        "onUpdate:modelValue": h[0] || (h[0] = (S) => r("input", S)),
        onChosen: h[1] || (h[1] = (S) => Re(F))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      C.value ? (l(), s("div", Oa, [
        x(e(P), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: t.saving,
          onClick: h[2] || (h[2] = (S) => {
            rt(k) ? k.value = !0 : k = !0, r("cancel");
          })
        }, null, 8, ["disabled"]),
        x(e(P), {
          type: "button",
          label: "Save",
          size: "small",
          loading: t.saving,
          onClick: h[3] || (h[3] = (S) => {
            rt(k) ? k.value = !0 : k = !0, r("commit");
          })
        }, null, 8, ["loading"])
      ])) : b("", !0)
    ], 544)) : C.value && t.heading === void 0 ? (l(), s("div", Ia, [
      y.value ? (l(), M(Rt, {
        key: 0,
        source: y.value,
        collapsible: t.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : t.editable ? (l(), s("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": t.saving || void 0,
        onClick: h[4] || (h[4] = (S) => !t.saving && r("edit"))
      }, "Add " + g(t.field.title.toLowerCase()) + "…", 9, Ma)) : (l(), s("p", qa, "No " + g(t.field.title.toLowerCase()) + ".", 1)),
      t.editable && y.value ? (l(), s("button", {
        key: 3,
        ref_key: "trigger",
        ref: p,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: h[5] || (h[5] = (S) => !t.saving && r("edit"))
      }, [
        x(e(_), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Da)) : b("", !0)
    ])) : t.heading !== void 0 ? (l(), s("div", Ea, [
      $("h2", Na, g(t.heading), 1),
      t.editable ? (l(), s("button", {
        key: 0,
        ref_key: "trigger",
        ref: p,
        type: "button",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: h[6] || (h[6] = (S) => !t.saving && r("edit"))
      }, [
        x(e(_), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Ka)) : b("", !0)
    ])) : (l(), s("div", Ba, [
      t.editable && w.value ? (l(), M(Pe, {
        key: 0,
        field: t.field,
        value: t.value,
        name: t.name
      }, null, 8, ["field", "value", "name"])) : b("", !0),
      t.editable ? (l(), s("button", {
        key: 1,
        ref_key: "trigger",
        ref: p,
        type: "button",
        class: "kanban-inline-value kx-focus-outline",
        "aria-label": "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: h[7] || (h[7] = (S) => !t.saving && r("edit"))
      }, [
        w.value ? (l(), M(e(_), {
          key: 0,
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })) : (l(), M(Pe, {
          key: 1,
          field: t.field,
          value: t.value,
          name: t.name,
          marks: ""
        }, null, 8, ["field", "value", "name"]))
      ], 8, Ta)) : (l(), s("span", Va, [
        x(Pe, {
          field: t.field,
          value: t.value,
          name: t.name,
          marks: ""
        }, null, 8, ["field", "value", "name"])
      ]))
    ]));
  }
});
let Ee;
async function Fa() {
  const { data: t } = await $a.get("/api/v1/user/me");
  return t.user?.id;
}
function Pt() {
  const t = Ee ?? Fa();
  return Ee = t, t.catch(() => {
    Ee === t && (Ee = void 0);
  }), t;
}
const Ua = {
  passed: { label: "Passed", severity: "success" },
  failed: { label: "Failed", severity: "danger" },
  canceled: { label: "Canceled", severity: "secondary" }
};
function kt(t) {
  return t.outcome === "canceled" && t.outputs?.reason === "declined" ? { label: "Declined", severity: "warn" } : t.outcome ? Ua[t.outcome] ?? { label: t.outcome.replace(/_/g, " "), severity: "secondary" } : t.retry_at ? { label: "Retry scheduled", severity: "warn" } : { label: "Running", severity: "info" };
}
function pt(t, v, u = []) {
  const r = u.find((i) => i.visit === t.visit);
  return r && v.every((i) => i.visit !== t.visit || i.attempt <= t.attempt) ? r : void 0;
}
function ja(t) {
  if (typeof t == "string")
    try {
      const v = new URL(t);
      return v.protocol === "https:" || v.protocol === "http:" ? v.href : void 0;
    } catch {
      return;
    }
}
function Wa(t, v) {
  const u = v.find((i) => i.code === t)?.title;
  if (u) return u;
  const r = t.replace(/[_-]+/g, " ").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : t;
}
function ht(t, v = []) {
  return Object.entries(t.outputs ?? {}).map(([u, r]) => ({
    key: Wa(u, v),
    text: typeof r == "string" ? r : JSON.stringify(r),
    href: ja(r)
  }));
}
function Ha(t, v) {
  const u = t.item_types.find((r) => r.id === v)?.process;
  return t.processes.some((r) => r.id === u && r.states.some((i) => i.kind === "automated"));
}
const Ja = { class: "issue-runs" }, Ga = {
  key: 0,
  role: "status",
  class: "kanban-issue-pending"
}, Xa = {
  key: 1,
  role: "alert"
}, Za = {
  key: 2,
  class: "kanban-rich-empty"
}, Ya = {
  key: 3,
  class: "issue-stream-list issue-run-list"
}, Qa = { class: "issue-run-head" }, _a = ["title"], el = ["datetime", "title"], tl = {
  key: 0,
  class: "issue-run-stopped"
}, al = {
  key: 1,
  class: "issue-run-outputs"
}, ll = ["title"], il = ["href"], nl = /* @__PURE__ */ Ce({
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
    const u = t, r = v, i = E(Date.now()), p = xe(async (w) => {
      const C = await u.work.boardRead(
        u.board,
        "list_stage_runs",
        { item: { id: u.item.id }, limit: Te, after: w }
      );
      return { rows: xt(C.stage_runs), after: C.after };
    }, (w) => w.visit + ":" + w.attempt, (w) => r("denied", w)), m = z(() => new Map(u.schema.processes.flatMap((w) => w.states.map((C) => [C.id, C.name]))));
    return be([() => u.item.id, () => u.sequence], ([w], [C]) => {
      i.value = Date.now(), w !== C && p.reset(), p.load();
    }, { immediate: !0 }), (w, C) => (l(), s("div", Ja, [
      e(p).pending.value && !e(p).loaded.value ? (l(), s("p", Ga, "Loading runs…")) : b("", !0),
      e(p).error.value ? (l(), s("div", Xa, [
        ne(g(e(oe)(e(p).error.value).message) + " ", 1),
        x(e(P), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: C[0] || (C[0] = (y) => e(p).retry())
        })
      ])) : e(p).loaded.value && !e(p).rows.value.length ? (l(), s("p", Za, "No runs yet.")) : b("", !0),
      e(p).rows.value.length ? (l(), s("ol", Ya, [
        (l(!0), s(j, null, ee(e(p).rows.value, (y) => (l(), s("li", {
          key: y.visit + ":" + y.attempt,
          class: "issue-run"
        }, [
          $("div", Qa, [
            $("span", {
              class: "issue-run-title",
              title: (m.value.get(y.state) ?? y.state) + ", attempt " + y.attempt
            }, g(m.value.get(y.state) ?? y.state) + " · Attempt " + g(y.attempt), 9, _a),
            x(e(zt), {
              value: e(kt)(y).label,
              severity: e(kt)(y).severity
            }, null, 8, ["value", "severity"]),
            $("time", {
              datetime: y.finished_at ?? y.started_at,
              title: e(Ke)(y.finished_at ?? y.started_at)
            }, g(e(ze)(y.finished_at ?? y.started_at, i.value)), 9, el)
          ]),
          e(pt)(y, e(p).rows.value, t.item.stopped) ? (l(), s("p", tl, g(e(pt)(y, e(p).rows.value, t.item.stopped)?.message), 1)) : b("", !0),
          e(ht)(y, t.schema.fields).length ? (l(), s("dl", al, [
            (l(!0), s(j, null, ee(e(ht)(y, t.schema.fields), (k) => (l(), s(j, {
              key: k.key
            }, [
              $("dt", null, g(k.key), 1),
              $("dd", {
                title: k.text
              }, [
                k.href ? (l(), s("a", {
                  key: 0,
                  href: k.href,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, g(k.text), 9, il)) : (l(), s(j, { key: 1 }, [
                  ne(g(k.text), 1)
                ], 64))
              ], 8, ll)
            ], 64))), 128))
          ])) : b("", !0)
        ]))), 128))
      ])) : b("", !0),
      e(p).after.value ? (l(), M(e(P), {
        key: 4,
        text: "",
        label: "Load more runs",
        size: "small",
        loading: e(p).pending.value,
        onClick: C[1] || (C[1] = (y) => e(p).load(!0))
      }, null, 8, ["loading"])) : b("", !0)
    ]));
  }
});
function sl(t, v, u, r) {
  return r.map((i) => {
    const p = "item" in i.source && i.source.board === v && i.source.item === u, m = t.relation_types.find((C) => C.id === i.type), w = p ? i.target : i.source;
    return {
      type: i.type,
      outward: p,
      label: (p ? m?.outward : m?.inward) ?? i.type,
      ..."item" in w ? { item: w.item, board: w.board } : {}
    };
  });
}
async function ol(t, v, u) {
  const r = [...new Set(u.filter((m) => m.item && m.board === v).map((m) => m.item))];
  if (!r.length) return u;
  const i = await Ge(t, v, { where: { field: "id", op: "in", value: r }, limit: r.length }), p = new Map(i.rows.map((m) => [m.id, m]));
  return u.map((m) => m.item && m.board === v ? { ...m, peer: p.get(m.item) } : m);
}
function rl(t, v) {
  const u = t.processes.find((i) => i.id === t.item_types.find((p) => p.id === v.type)?.process);
  return (typeof v.state == "string" ? [v.state] : Object.values(v.state)).some((i) => !["completed", "canceled"].includes(u?.states.find((p) => p.id === i)?.category ?? ""));
}
function ul(t, v) {
  return v.filter((u) => u.type === "blocks" && !u.outward && u.peer && rl(t, u.peer));
}
function dl(t) {
  return t.relation_types.flatMap(({ id: v, outward: u, inward: r, symmetric: i }) => [
    ...i ? [] : [{ id: v + ":inward", type: v, outward: !1, label: r }],
    { id: v + ":outward", type: v, outward: !0, label: u }
  ]);
}
function cl(t, v, u) {
  const [r, i] = v.outward ? [t, u] : [u, t];
  return { op: "link", item: r, type: v.type, target: { item: i } };
}
function gt(t, v, u) {
  if (u.item) {
    if (u.outward) return { op: "unlink", item: v, type: u.type, target: { item: u.item, board: u.board } };
    if (u.board === t) return { op: "unlink", item: u.item, type: u.type, target: { item: v } };
  }
}
const vl = ["aria-label"], ml = ["title"], fl = { class: "issue-link-actions" }, bl = /* @__PURE__ */ Ce({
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
    const u = Xe(), r = t, i = v, p = Je(), m = z(() => dl(r.schema)), w = E(r.relation ?? m.value[0]?.id), C = z(() => m.value.find((S) => S.id === w.value)), y = E(), k = xe((S) => Ge(r.work, r.board, {
      order: [{ field: "rank", dir: "asc" }],
      limit: Te,
      after: S
    }), (S) => S.id), D = E(), O = z(() => {
      const S = new Set(r.linked.filter((R) => R.type === C.value?.type && R.outward === C.value.outward).map((R) => R.item));
      return (D.value && !k.rows.value.some((R) => R.id === D.value.id) ? [D.value, ...k.rows.value] : k.rows.value).filter((R) => R.id !== r.item && !S.has(R.id)).map((R) => ({ id: R.id, label: R.key + " " + se(R) }));
    }), G = z(() => k.pending.value || !!k.error.value), F = z(() => na(k, "Loading " + u.value.many + "…", "No other " + u.value.many));
    be(O, (S) => {
      y.value && !S.some((q) => q.id === y.value) && (y.value = void 0);
    }), Zt(() => {
      k.load();
    });
    async function I(S) {
      const q = S.trim().toUpperCase();
      !/^[A-Z][A-Z0-9]*-\d+$/.test(q) || k.rows.value.some((R) => R.key === q) || (D.value = await ra(r.work, r.board, q).then((R) => R.item, () => {
      }));
    }
    function h() {
      C.value && y.value && !r.locked && i("link", cl(r.item, C.value, y.value));
    }
    return (S, q) => (l(), s("form", {
      class: "issue-link-form",
      "aria-label": "Link " + e(u).a,
      onSubmit: Le(h, ["prevent"])
    }, [
      x(e(yt), {
        modelValue: w.value,
        "onUpdate:modelValue": q[0] || (q[0] = (R) => w.value = R),
        "input-id": e(p) + "-relation",
        "aria-label": "Relationship",
        options: m.value,
        "option-label": "label",
        "option-value": "id",
        size: "small",
        disabled: t.locked,
        class: "issue-field-select"
      }, null, 8, ["modelValue", "input-id", "options", "disabled"]),
      x(e(yt), Ne({
        modelValue: y.value,
        "onUpdate:modelValue": q[2] || (q[2] = (R) => y.value = R),
        "input-id": e(p) + "-issue",
        "aria-label": e(u).One,
        options: O.value,
        "option-label": "label",
        "option-value": "id",
        filter: ""
      }, e(sa), {
        size: "small",
        placeholder: "Choose " + e(u).a,
        "filter-placeholder": "Title or key",
        disabled: t.locked,
        class: "issue-field-select",
        "empty-message": F.value,
        "empty-filter-message": G.value ? F.value : "No match. Type a full key to find any other.",
        onFilter: q[3] || (q[3] = (R) => I(R.value))
      }), Yt({
        option: Z(({ option: R }) => [
          $("span", {
            style: wt(e(oa)),
            title: R.label
          }, g(R.label), 13, ml)
        ]),
        _: 2
      }, [
        e(k).after.value || e(k).error.value ? {
          name: "footer",
          fn: Z(() => [
            x(e(P), {
              type: "button",
              size: "small",
              text: "",
              loading: e(k).pending.value,
              label: e(k).error.value ? e(k).rows.value.length ? e(oe)(e(k).error.value).message + " Retry" : "Retry" : "Load more " + e(u).many,
              onClick: q[1] || (q[1] = Le((R) => e(k).error.value ? e(k).retry() : e(k).load(!0), ["stop"]))
            }, null, 8, ["loading", "label"])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["modelValue", "input-id", "aria-label", "options", "placeholder", "disabled", "empty-message", "empty-filter-message"]),
      $("div", fl, [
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
          disabled: t.locked || !y.value || !C.value
        }, null, 8, ["disabled"])
      ])
    ], 40, vl));
  }
}), yl = ["aria-label"], kl = ["id"], pl = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, hl = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, gl = {
  key: 2,
  role: "alert"
}, wl = {
  key: 3,
  role: "alert"
}, $l = {
  key: 4,
  class: "kanban-rich-empty"
}, xl = {
  key: 5,
  class: "issue-timeline"
}, Cl = { class: "issue-comment-card" }, Sl = { class: "issue-comment-head" }, Rl = ["datetime", "title"], zl = ["title"], Pl = {
  key: 1,
  class: "issue-comment-actions"
}, Ll = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, Al = { class: "issue-event-text" }, Ol = ["datetime", "title"], Il = ["id"], Ml = {
  key: 0,
  role: "status"
}, ql = {
  key: 1,
  role: "alert"
}, Dl = { key: 2 }, El = {
  key: 3,
  class: "issue-stream-list"
}, Nl = ["href", "onClick"], Kl = { class: "issue-section-head" }, Bl = {
  key: 6,
  role: "status"
}, Tl = {
  key: 7,
  role: "alert"
}, Vl = { key: 8 }, Fl = {
  key: 9,
  class: "issue-stream-list"
}, Ul = { class: "issue-link-relation" }, jl = ["href", "title", "aria-label", "onClick"], Wl = {
  key: 1,
  class: "issue-link-hidden"
}, Hl = { key: 2 }, Jl = ["id"], Gl = /* @__PURE__ */ Ce({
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
    const r = Xe(), i = t, p = u, m = Je(), w = z(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...Ha(i.schema, i.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), C = E("activity"), y = E(), k = E(""), D = ce([]), O = E("all"), G = E(), F = E(), I = E(""), h = ce([]), S = E(Date.now());
    Pt().then((f) => {
      G.value = f;
    }, () => {
    });
    const q = () => ({ item: { id: i.item.id }, limit: Te }), R = (f) => p("denied", f), N = xe(async (f) => {
      const c = await i.work.boardRead(i.board, "list_comments", { ...q(), after: f });
      return { rows: c.comments, after: c.after };
    }, (f) => f.id, R), T = xe(async (f) => {
      const c = await i.work.boardRead(i.board, "list_history", { ...q(), before: f });
      return { rows: c.entries, after: c.next };
    }, (f) => f.seq + ":" + f.n, R), W = xe((f) => Ge(i.work, i.board, {
      where: { field: "parent", op: "eq", value: i.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Te,
      after: f
    }), (f) => f.id, R), te = Ct(() => [
      ...N.rows.value.map((f) => f.author),
      ...T.rows.value.map((f) => f.actor)
    ]), J = z(() => i.links), V = z(() => J.value.rows.value);
    function H(f) {
      ae("relationships"), y.value = f ?? "";
    }
    v({ openLinkForm: H });
    function L(f) {
      const c = gt(i.board, i.item.id, f);
      c && i.submit([c]);
    }
    function ae(f, c = !1) {
      C.value = f;
      const n = (K) => {
        (c || !K.loaded.value && !K.pending.value) && K.load();
      };
      f === "activity" && (n(N), n(T)), f === "relationships" && n(W);
    }
    be(() => i.item.id, () => {
      for (const f of [N, T, W]) f.reset();
      y.value = void 0, k.value = "", D.value = [], F.value = void 0, ae("activity");
    }, { immediate: !0 }), be(() => i.sequence, () => {
      S.value = Date.now(), ae(C.value, !0);
    });
    async function Ae() {
      const f = k.value.trim();
      if (i.locked || !i.writable || !f) return;
      const c = f.includes("@") ? D.value : [];
      await i.submit([{ op: "comment", item: i.item.id, body: f, ...c.length ? { mentions: c } : {} }], () => {
        k.value = "", D.value = [], N.load();
      });
    }
    const re = z(() => {
      const f = [];
      if (O.value !== "history")
        for (const c of N.rows.value) f.push({ kind: "comment", at: c.created_at, key: "c" + c.id, comment: c });
      if (O.value !== "comments")
        for (const c of ua(i.schema, i.item, T.rows.value))
          f.push({ kind: "history", at: c.entry.at, key: "h" + c.entry.seq + ":" + c.entry.n, ...c });
      return f.sort((c, n) => c.at.localeCompare(n.at));
    });
    function ue(f) {
      F.value = f.id, I.value = f.body, h.value = f.mentions ?? [];
    }
    async function Se(f) {
      const c = I.value.trim();
      i.locked || !c || await i.submit([{ op: "comment", item: i.item.id, comment: f.id, body: c, mentions: h.value }], () => {
        F.value = void 0, N.load();
      });
    }
    const ve = E();
    async function Oe(f) {
      i.locked || await i.submit([{ op: "comment", item: i.item.id, comment: f.id, delete: !0 }], () => {
        ve.value = void 0, N.load();
      });
    }
    function me(f, c, n = i.board) {
      f.ctrlKey || f.metaKey || f.shiftKey || f.altKey || (f.preventDefault(), i.locked || p("open", c, n));
    }
    function ye({ entry: f, field: c }) {
      return f.kind === "state" ? "Changed status" : f.field ? "Changed " + (c?.title ?? f.field) : f.kind === "approval.recorded" ? "Recorded an approval" : f.kind === "created" ? "Created the " + r.value.one : f.kind.replace(/[._]/g, " ");
    }
    return (f, c) => (l(), s("section", {
      class: "issue-streams",
      "aria-label": e(r).One + " activity"
    }, [
      x(da, {
        value: C.value,
        label: e(r).One + " sections",
        items: w.value.map((n) => ({ ...n, controls: e(m) + "-" + n.value })),
        "onUpdate:value": ae
      }, null, 8, ["value", "label", "items"]),
      C.value === "activity" ? (l(), s("div", {
        key: 0,
        id: e(m) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        $("div", pl, [
          (l(), s(j, null, ee(["all", "comments", "history"], (n) => x(e(P), {
            key: n,
            type: "button",
            text: O.value !== n,
            size: "small",
            severity: "secondary",
            label: n === "all" ? "All" : n === "comments" ? "Comments" : "History",
            "aria-pressed": O.value === n,
            onClick: (K) => O.value = n
          }, null, 8, ["text", "label", "aria-pressed", "onClick"])), 64))
        ]),
        O.value !== "comments" && e(T).after.value ? (l(), M(e(P), {
          key: 0,
          text: "",
          size: "small",
          label: "Show earlier activity",
          loading: e(T).pending.value,
          onClick: c[0] || (c[0] = (n) => e(T).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        e(N).pending.value && !e(N).loaded.value || e(T).pending.value && !e(T).loaded.value ? (l(), s("p", hl, "Loading activity…")) : b("", !0),
        e(N).error.value ? (l(), s("div", gl, [
          ne(g(e(oe)(e(N).error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: c[1] || (c[1] = (n) => e(N).retry())
          })
        ])) : b("", !0),
        e(T).error.value ? (l(), s("div", wl, [
          ne(g(e(oe)(e(T).error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: c[2] || (c[2] = (n) => e(T).retry())
          })
        ])) : e(N).loaded.value && e(T).loaded.value && !re.value.length ? (l(), s("p", $l, g(O.value === "history" ? "No history yet." : "No comments yet."), 1)) : b("", !0),
        re.value.length ? (l(), s("ol", xl, [
          (l(!0), s(j, null, ee(re.value, (n) => (l(), s("li", {
            key: n.key,
            class: ut(n.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            n.kind === "comment" ? (l(), s(j, { key: 0 }, [
              x($t, {
                id: n.comment.author,
                name: e(te)(n.comment.author)
              }, null, 8, ["id", "name"]),
              $("div", Cl, [
                $("div", Sl, [
                  $("strong", null, g(e(te)(n.comment.author) ?? "Person unavailable"), 1),
                  $("time", {
                    datetime: n.comment.created_at,
                    title: e(Ke)(n.comment.created_at)
                  }, g(e(ze)(n.comment.created_at, S.value)), 9, Rl),
                  n.comment.edited_at ? (l(), s("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(Ke)(n.comment.edited_at)
                  }, "edited", 8, zl)) : b("", !0),
                  t.writable && G.value === n.comment.author && F.value !== n.comment.id ? (l(), s("span", Pl, [
                    x(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Edit",
                      "aria-label": "Edit comment from " + e(ze)(n.comment.created_at, S.value),
                      disabled: t.locked,
                      onClick: (K) => ue(n.comment)
                    }, null, 8, ["aria-label", "disabled", "onClick"]),
                    x(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Delete",
                      "aria-label": "Delete comment from " + e(ze)(n.comment.created_at, S.value),
                      disabled: t.locked,
                      onClick: (K) => ve.value = n.comment.id
                    }, null, 8, ["aria-label", "disabled", "onClick"])
                  ])) : b("", !0)
                ]),
                ve.value === n.comment.id ? (l(), s("div", Ll, [
                  c[19] || (c[19] = $("span", null, "Delete this comment?", -1)),
                  x(e(P), {
                    type: "button",
                    size: "small",
                    severity: "danger",
                    label: "Delete comment",
                    disabled: t.locked,
                    onClick: (K) => Oe(n.comment)
                  }, null, 8, ["disabled", "onClick"]),
                  x(e(P), {
                    type: "button",
                    size: "small",
                    text: "",
                    severity: "secondary",
                    label: "Keep",
                    onClick: c[3] || (c[3] = (K) => ve.value = void 0)
                  })
                ])) : b("", !0),
                F.value === n.comment.id ? (l(), M(bt, {
                  key: 1,
                  modelValue: I.value,
                  "onUpdate:modelValue": c[5] || (c[5] = (K) => I.value = K),
                  mentions: h.value,
                  "onUpdate:mentions": c[6] || (c[6] = (K) => h.value = K),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: t.locked,
                  onSubmit: (K) => Se(n.comment),
                  onCancel: c[7] || (c[7] = (K) => F.value = void 0)
                }, {
                  actions: Z(() => [
                    x(e(P), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: c[4] || (c[4] = (K) => F.value = void 0)
                    }),
                    x(e(P), {
                      type: "button",
                      size: "small",
                      label: "Save",
                      disabled: t.locked || !I.value.trim(),
                      onClick: (K) => Se(n.comment)
                    }, null, 8, ["disabled", "onClick"])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (l(), M(Rt, {
                  key: 2,
                  source: n.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (l(), s(j, { key: 1 }, [
              c[21] || (c[21] = $("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              $("span", Al, [
                $("strong", null, g(e(te)(n.entry.actor) ?? "Person unavailable"), 1),
                ne(" " + g(ye(n).charAt(0).toLowerCase() + ye(n).slice(1)) + " ", 1),
                n.entry.kind !== "created" && (n.entry.before != null || n.entry.after != null) ? (l(), s(j, { key: 0 }, [
                  x(Pe, {
                    field: n.field,
                    value: n.entry.before,
                    name: e(te)
                  }, null, 8, ["field", "value", "name"]),
                  c[20] || (c[20] = $("span", { "aria-label": "changed to" }, "→", -1)),
                  x(Pe, {
                    field: n.field,
                    value: n.entry.after,
                    name: e(te)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : b("", !0),
                $("time", {
                  datetime: n.entry.at,
                  title: e(Ke)(n.entry.at)
                }, g(e(ze)(n.entry.at, S.value)), 9, Ol)
              ])
            ], 64))
          ], 2))), 128))
        ])) : b("", !0),
        O.value !== "history" && e(N).after.value ? (l(), M(e(P), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(N).pending.value,
          onClick: c[8] || (c[8] = (n) => e(N).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        t.writable && O.value !== "history" ? (l(), s("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Le(Ae, ["prevent"])
        }, [
          x(bt, {
            modelValue: k.value,
            "onUpdate:modelValue": c[9] || (c[9] = (n) => k.value = n),
            mentions: D.value,
            "onUpdate:mentions": c[10] || (c[10] = (n) => D.value = n),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: t.locked,
            onSubmit: Ae,
            onCancel: c[11] || (c[11] = (n) => k.value = "")
          }, {
            actions: Z(() => [
              x(e(P), {
                type: "submit",
                label: "Comment",
                "aria-label": "Post comment",
                size: "small",
                disabled: t.locked || !k.value.trim()
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["modelValue", "mentions", "disabled"])
        ], 32)) : b("", !0)
      ], 8, kl)) : C.value === "relationships" ? (l(), s("div", {
        key: 1,
        id: e(m) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        $("h3", null, "Child " + g(e(r).many), 1),
        e(W).pending.value && !e(W).loaded.value ? (l(), s("p", Ml, "Loading child " + g(e(r).many) + "…", 1)) : b("", !0),
        e(W).error.value ? (l(), s("div", ql, [
          ne(g(e(oe)(e(W).error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry child " + e(r).many,
            onClick: c[12] || (c[12] = (n) => e(W).retry())
          }, null, 8, ["label"])
        ])) : e(W).loaded.value && !e(W).rows.value.length ? (l(), s("p", Dl, "No child " + g(e(r).many) + ".", 1)) : b("", !0),
        e(W).rows.value.length ? (l(), s("ul", El, [
          (l(!0), s(j, null, ee(e(W).rows.value, (n) => (l(), s("li", {
            key: n.id
          }, [
            $("a", {
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(t.board, n.id),
              onClick: (K) => me(K, n.id)
            }, g(n.key) + " · " + g(e(se)(n)), 9, Nl),
            $("small", null, g(e($e)(t.schema, n)), 1)
          ]))), 128))
        ])) : b("", !0),
        e(W).after.value ? (l(), M(e(P), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(W).pending.value,
          onClick: c[13] || (c[13] = (n) => e(W).load(!0))
        }, null, 8, ["loading"])) : b("", !0),
        $("div", Kl, [
          $("h3", null, "Linked " + g(e(r).many), 1),
          t.writable && t.schema.relation_types.length && y.value === void 0 ? (l(), M(e(P), {
            key: 0,
            type: "button",
            label: "Link " + e(r).a,
            text: "",
            size: "small",
            disabled: t.locked,
            onClick: c[14] || (c[14] = (n) => y.value = "")
          }, {
            icon: Z(({ class: n }) => [
              x(e(_), {
                icon: "tabler:plus",
                class: ut(n),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label", "disabled"])) : b("", !0)
        ]),
        t.writable && y.value !== void 0 ? (l(), M(bl, {
          key: y.value,
          work: t.work,
          board: t.board,
          schema: t.schema,
          item: t.item.id,
          linked: V.value,
          locked: t.locked,
          relation: y.value || void 0,
          onCancel: c[15] || (c[15] = (n) => y.value = void 0),
          onLink: c[16] || (c[16] = (n) => t.submit([n], () => {
            y.value = void 0;
          }))
        }, null, 8, ["work", "board", "schema", "item", "linked", "locked", "relation"])) : b("", !0),
        J.value.pending.value && !J.value.loaded.value ? (l(), s("p", Bl, "Loading links…")) : b("", !0),
        J.value.error.value ? (l(), s("div", Tl, [
          ne(g(e(oe)(J.value.error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: c[17] || (c[17] = (n) => J.value.retry())
          })
        ])) : J.value.loaded.value && !V.value.length && y.value === void 0 ? (l(), s("p", Vl, "No linked " + g(e(r).many) + ".", 1)) : b("", !0),
        V.value.length ? (l(), s("ul", Fl, [
          (l(!0), s(j, null, ee(V.value, (n, K) => (l(), s("li", {
            key: n.type + n.outward + (n.item ?? K),
            class: "issue-link-row"
          }, [
            $("span", Ul, g(n.label), 1),
            n.item && n.board ? (l(), s("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(n.board, n.item),
              title: n.peer ? e(se)(n.peer) : void 0,
              "aria-label": n.peer ? void 0 : n.label + ", open linked " + e(r).one + " " + (K + 1),
              onClick: (ke) => me(ke, n.item, n.board)
            }, g(n.peer ? n.peer.key + " · " + e(se)(n.peer) : "Open " + e(r).one), 9, jl)) : (l(), s("span", Wl, g(e(r).One) + " you cannot see", 1)),
            n.peer ? (l(), s("small", Hl, g(e($e)(t.schema, n.peer)), 1)) : b("", !0),
            t.writable && e(gt)(t.board, t.item.id, n) ? (l(), M(e(P), {
              key: 3,
              type: "button",
              text: "",
              size: "small",
              severity: "secondary",
              class: "issue-unlink",
              "aria-label": "Remove link: " + n.label + " " + (n.peer?.key ?? e(r).one),
              title: "Remove link",
              disabled: t.locked,
              onClick: (ke) => L(n)
            }, {
              icon: Z(() => [
                x(e(_), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "disabled", "onClick"])) : b("", !0)
          ]))), 128))
        ])) : b("", !0),
        J.value.after.value ? (l(), M(e(P), {
          key: 10,
          text: "",
          label: "Load more links",
          size: "small",
          loading: J.value.pending.value,
          onClick: c[18] || (c[18] = (n) => J.value.load(!0))
        }, null, 8, ["loading"])) : b("", !0)
      ], 8, Il)) : C.value === "runs" ? (l(), s("div", {
        key: 2,
        id: e(m) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        x(nl, {
          work: t.work,
          board: t.board,
          item: t.item,
          schema: t.schema,
          sequence: t.sequence,
          onDenied: R
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, Jl)) : b("", !0)
    ], 8, yl));
  }
});
async function Xl(t, v, u, r) {
  const { total: i } = await t.boardRead(v, "count", { where: { field: "parent", op: "eq", value: u.id } }), p = i ? ` and its ${i === 1 ? "child " + r.one : i + " child " + r.many}` : "";
  return `${u.key} “${se(u)}” goes to the trash with its comments and history${p}. An administrator or an agent can restore it until the board empties its trash.`;
}
const we = 320, We = 760, Zl = 320;
function Yl(t) {
  const v = E(480), u = E(We), r = z(() => Math.max(we, Math.min(u.value, v.value)));
  let i, p = !1, m = !1, w;
  function C() {
    if (i)
      try {
        localStorage.setItem(i, String(v.value));
      } catch {
      }
  }
  async function y() {
    try {
      const h = await Pt();
      if (!h) return;
      if (i = "work-kanban.issue-panel-width." + h, m) C();
      else {
        const S = Number(localStorage.getItem(i));
        Number.isFinite(S) && S >= we && S <= We && (v.value = S);
      }
    } catch {
    }
  }
  be(t, (h, S, q) => {
    if (!h) return;
    const R = (T) => {
      u.value = Math.max(we, Math.min(We, T - Zl));
    }, N = new ResizeObserver(([T]) => R(T.contentRect.width));
    N.observe(h), q(() => N.disconnect()), p || (p = !0, y());
  }, { immediate: !0, flush: "post" });
  function k(h) {
    v.value = Math.max(we, Math.min(u.value, Math.round(h))), m = !0;
  }
  function D() {
    const h = t();
    return h && getComputedStyle(h).direction === "rtl" ? -1 : 1;
  }
  function O(h) {
    if (h.button !== 0 || !h.isPrimary) return;
    const S = h.currentTarget;
    S.focus({ preventScroll: !0 }), S.setPointerCapture(h.pointerId), w = { id: h.pointerId, x: h.clientX, width: r.value, direction: D() }, h.preventDefault();
  }
  function G(h) {
    w?.id === h.pointerId && k(w.width + (w.x - h.clientX) * w.direction);
  }
  function F(h) {
    w?.id === h.pointerId && (w = void 0, m && C());
  }
  function I(h) {
    const S = (h.shiftKey ? 64 : 16) * D(), q = {
      ArrowLeft: r.value + S,
      ArrowRight: r.value - S,
      Home: we,
      End: u.value
    };
    Object.hasOwn(q, h.key) && (h.preventDefault(), k(q[h.key]), C());
  }
  return { width: r, minimum: we, available: u, start: O, move: G, stop: F, key: I };
}
const Ql = ["data-full-page", "role", "aria-labelledby"], _l = ["aria-label", "aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], ei = ["id", "data-scrolled"], ti = { class: "kx-drawer-h kanban-issue-header" }, ai = ["id"], li = ["title"], ii = { class: "kanban-issue-header-actions" }, ni = { class: "kx-drawer-b kanban-issue-body" }, si = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, oi = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, ri = ["href", "aria-disabled"], ui = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, di = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, ci = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, vi = { key: 0 }, mi = { class: "kx-notice-text" }, fi = {
  key: 4,
  class: "kanban-issue-blockers",
  role: "group",
  "aria-label": "Blocked by"
}, bi = ["href", "title", "onClick"], yi = { class: "kanban-issue-fields" }, ki = {
  key: 0,
  class: "kanban-status-anchor"
}, pi = ["data-status-tone"], hi = { class: "kanban-status-options" }, gi = ["id"], wi = {
  key: 2,
  class: "kanban-issue-approval"
}, $i = { key: 0 }, xi = { class: "kx-head-sub" }, Ci = { class: "kanban-issue-form-actions" }, Si = { class: "kanban-issue-fields" }, Ri = { class: "kx-head-sub" }, zi = {
  key: 8,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, Pi = { class: "kx-head-sub" }, Ti = /* @__PURE__ */ Ce({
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
    const r = Xe(), i = t, p = u, m = ce(), w = ce(), C = E(!1), y = ce(), k = ce(), D = ce(), O = Yl(() => i.surface), G = E(), F = E(!1), I = E(), h = E(!1);
    function S(a) {
      h.value = a.currentTarget.scrollTop > 0;
    }
    const q = Je(), R = ft(), N = ft(), T = Qt(/* @__PURE__ */ new Map()), W = z(() => i.issue ? T.get(i.issue) : void 0), te = z(() => W.value?.saving ?? !1), J = z(() => W.value?.command.uncertain ?? !1), V = z(() => te.value || J.value), H = z(() => ca(i.schema)), L = z(() => {
      const a = i.summaryItem;
      if (m.value?.item.id === i.issue) return m.value?.item;
      if (!a || a.id !== i.issue || ge(k.value)) return;
      const { id: d, key: o, type: A, state: Y, version: U, parent: Q } = a, B = { title: va(a) };
      Object.hasOwn(a.values, "assignee") && (B.assignee = dt(a.values.assignee));
      const ie = Object.fromEntries(Object.keys(B).map((he) => [he, "visible"]));
      return { id: d, key: o, type: A, state: Y, version: U, parent: Q, values: B, value_states: ie };
    }), ae = z(() => H.value.item_types.find((a) => a.id === L.value?.type)), Ae = z(() => H.value.processes.find((a) => a.id === ae.value?.process)), re = z(() => Ae.value?.states.find((a) => a.id === L.value?.state)), ue = z(() => L.value ? ma(H.value, L.value) : []), Se = z(() => ue.value.filter((a) => m.value?.field_edit?.[a.code] === "editable")), ve = z(() => ue.value.filter((a) => fa(a) || re.value?.require?.includes(a.code))), Oe = z(() => ue.value.filter((a) => !ve.value.includes(a))), me = xe(async (a) => {
      const d = i.issue;
      if (!d) return { rows: [] };
      const o = i.board.board_id, A = await i.work.boardRead(o, "list_links", { item: { id: d }, limit: 50, after: a });
      return { rows: await ol(i.work, o, sl(H.value, o, d, A.links)), after: A.after };
    }, (a) => JSON.stringify([a.type, a.outward, a.board, a.item])), ye = z(() => ul(H.value, me.rows.value)), f = E();
    function c() {
      G.value?.hide(), f.value?.openLinkForm("blocks:inward");
    }
    const n = z(() => m.value ? ba(H.value, m.value, ye.value.map((a) => a.peer.key)) : []), K = z(() => ue.value.find((a) => a.code === "title") ?? ue.value.find((a) => a.code === "name")), ke = z(() => ue.value.find((a) => a.code === "description")), Lt = z(() => ve.value.filter((a) => !["title", "name", "description"].includes(a.code))), le = ce(), de = z(() => i.board.access.write && m.value?.access.write === !0), At = z(() => i.summaryAssignee && dt(i.summaryItem?.values.assignee));
    function Ze(a) {
      const d = At.value, o = He(a);
      if (d && o?.id === d.id && o.kind === d.kind) return i.summaryAssignee;
    }
    const Ot = Ct(() => [
      ...ue.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => L.value?.values[a.code]),
      ...L.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Ze(a))), It = (a) => Ze(a) ?? Ot(a), X = E(), Mt = z(() => H.value.fields.filter((a) => X.value?.fields.includes(a.code))), qt = z(() => i.plannedMove?.operations.find((a) => a.op === "transition"));
    function Ye() {
      m.value = void 0, w.value = void 0, X.value = void 0, le.value = void 0;
    }
    function Qe(a) {
      ge(a) && (R(), N(), Ye(), C.value = !1, k.value = a, p("denied", a));
    }
    async function _e(a) {
      const d = N();
      if (y.value = void 0, w.value = void 0, !!a)
        try {
          const o = await mt(i.work, i.board.board_id, a);
          d() && (w.value = o.item);
        } catch (o) {
          d() && !ge(o) && (y.value = o);
        }
    }
    let Ue = Promise.resolve();
    function pe(a, d = !1, o) {
      return Ue = Et(a, d, o);
    }
    async function Dt(a, d) {
      pe(a, !1, d);
      let o;
      do
        await (o = Ue);
      while (o !== Ue);
    }
    async function Et(a, d = !1, o) {
      const A = i.issue;
      if (!A) return;
      const Y = R();
      C.value = !0, k.value = void 0;
      try {
        const U = i.board.board_id, Q = i.board.access.write, ie = await ((d ? i.initialIssue?.(U, A, Q, a) : void 0) ?? mt(i.work, U, A, Q, a, o));
        if (!Y()) return;
        m.value = ie, me.load(), !ie.access.write && !J.value && (X.value = void 0, le.value = void 0), (a === void 0 || w.value?.id !== ie.item.parent) && _e(ie.item.parent);
        const he = qt.value;
        if (he && he.item === A && !X.value) {
          const ot = xt(ie.transitions).find((qe) => qe.id === he.transition && qe.region === he.region);
          ot ? st(ot, i.plannedMove?.operations.map((qe) => ({ ...qe }))) : D.value = new Error("It cannot move to that status. Review the workflow and try again.");
        }
      } catch (U) {
        Y() && (k.value = U, Qe(U));
      } finally {
        Y() && (C.value = !1);
      }
    }
    v({
      openedItem: z(() => m.value?.item),
      refresh: (a) => {
        if (i.issue && !ge(k.value)) return pe(a);
      }
    });
    function Nt(a) {
      R(), N(), G.value?.hide(), Ye(), me.reset(), C.value = !1, y.value = void 0, k.value = void 0, D.value = W.value?.problem, a && (pe(i.sequence, !0), Re(() => {
        I.value?.focus({ preventScroll: !0 });
        const d = I.value?.parentElement;
        d && (d.scrollTop = 0);
      }));
    }
    be(
      [() => i.issue, () => i.sequence, () => i.board.access.write, () => i.plannedMove],
      ([a, d, o, A], [Y, U, Q, B]) => {
        a !== Y ? Nt(a) : a && (d !== U || o !== Q || A && A !== B) && pe(d);
      },
      { immediate: !0 }
    ), _t(() => {
      R(), N();
    });
    function et(a, d) {
      V.value || p("open", a, d);
    }
    function tt(a, d) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), d && et(d));
    }
    function Kt(a) {
      tt(a, w.value?.id);
    }
    function at() {
      V.value || p("close");
    }
    function Bt() {
      I.value?.focus({ preventScroll: !0 }), pe();
    }
    async function Tt() {
      const a = L.value;
      if (!a || V.value) return;
      D.value = void 0;
      let d;
      try {
        d = await Xl(i.work, i.board.board_id, a, r.value);
      } catch (A) {
        i.issue === a.id && (D.value = A);
        return;
      }
      await xa.confirm({
        header: "Delete " + r.value.one,
        message: d,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await fe([{ op: "delete", item: a.id }], () => p("close"));
    }
    let lt = !1;
    function Vt() {
      lt = F.value;
    }
    function Ft(a) {
      a.defaultPrevented || V.value || (lt ? G.value?.hide() : X.value ? je() : at());
    }
    function Ut(a) {
      !L.value || !it(a) || V.value || X.value || le.value || (le.value = { field: a.code, item: L.value, value: L.value.values[a.code] }, D.value = void 0);
    }
    function it(a) {
      return de.value && Se.value.includes(a);
    }
    function Ie(a) {
      const d = le.value, o = d?.field === a.code;
      return {
        field: a,
        value: o ? d.value : L.value?.values[a.code],
        editable: it(a),
        editing: o,
        saving: V.value || !!X.value,
        board: i.board.board_id,
        work: i.work,
        name: It,
        onEdit: () => Ut(a),
        onInput: jt,
        onCommit: Wt,
        onCancel: Me
      };
    }
    function jt(a) {
      le.value && (le.value = { ...le.value, value: a });
    }
    function Me() {
      le.value = void 0, D.value = void 0;
    }
    async function Wt() {
      const a = le.value;
      if (!a || V.value) return;
      if (!Se.value.some((o) => o.code === a.field)) return Me();
      const d = ka(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!d.values && !d.clear) return Me();
      await fe([{ op: "set", item: a.item.id, expect_version: a.item.version, ...d }], Me);
    }
    function je() {
      X.value = void 0, D.value = void 0, i.plannedMove && p("moveFinished");
    }
    function nt(a) {
      return [q, "transition", a.id, a.region].filter(Boolean).join("-");
    }
    function Ht(a) {
      G.value?.hide(), st(a);
    }
    function Jt() {
      G.value?.hide(), L.value && fe([{ op: "approve", item: L.value.id, visit: L.value.visit, decision: "approve" }]);
    }
    async function fe(a, d, o = !1) {
      if (!de.value || te.value || !L.value || J.value && !o) return !1;
      const A = L.value.id, Y = i.board.board_id, U = W.value ?? {
        command: new pa((B) => wa(i.work, Y, B)),
        saving: !1,
        success: d,
        removes: a.some((B) => B.op === "delete")
      };
      T.set(A, { ...U, saving: !0 }), D.value = void 0;
      let Q;
      try {
        const B = await U.command.submit({ ops: a }), ie = B.seq ?? B.as_of;
        return i.issue === A && (U.success?.(), U.removes || await Dt(ie, B.token)), p("changed", ie, !1, B.token), !0;
      } catch (B) {
        return Q = B, i.issue === A && (D.value = B, ge(B) && (m.value && (m.value = { ...m.value, access: { ...m.value.access, write: !1 }, field_edit: void 0 }), await pe())), ge(B) && p("denied", B), !1;
      } finally {
        U.command.uncertain ? T.set(A, { ...U, saving: !1, problem: Q }) : T.delete(A);
      }
    }
    async function Gt() {
      J.value && await fe([], void 0, !0);
    }
    function st(a, d) {
      if (!m.value || !de.value || V.value) return;
      const o = ha(H.value, m.value, a.id, a.region);
      if (!o) return;
      const A = m.value.item, [Y, ...U] = d ?? [{ op: "transition", item: A.id, transition: a.id, region: a.region }], Q = [{ ...Y, expect_version: A.version }, ...U];
      !o.length && !d ? fe(Q) : X.value = { fields: o.map((B) => B.code), values: {}, operations: Q };
    }
    function Xt() {
      const a = X.value;
      if (!a || !de.value || V.value || a.fields.some((A) => !ga(a.values[A]))) return;
      const [d, ...o] = a.operations;
      fe([{ ...d, values: a.values }, ...o], je);
    }
    return (a, d) => t.issue ? (l(), s("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": t.fullPage || void 0,
      style: wt({ "--kanban-issue-width": e(O).width.value + "px" }),
      role: t.fullPage ? "region" : "dialog",
      "aria-labelledby": e(q) + "-identity",
      onKeydownCapture: Be(Vt, ["esc"]),
      onKeydown: Be(Ft, ["esc"])
    }, [
      t.fullPage ? b("", !0) : (l(), s("div", {
        key: 0,
        class: "kanban-issue-resizer",
        role: "separator",
        tabindex: "0",
        "aria-label": e(r).One + " panel width",
        "aria-orientation": "vertical",
        "aria-controls": e(q) + "-panel",
        "aria-valuemin": e(O).minimum,
        "aria-valuemax": e(O).available.value,
        "aria-valuenow": e(O).width.value,
        onPointerdown: d[0] || (d[0] = //@ts-ignore
        (...o) => e(O).start && e(O).start(...o)),
        onPointermove: d[1] || (d[1] = //@ts-ignore
        (...o) => e(O).move && e(O).move(...o)),
        onPointerup: d[2] || (d[2] = //@ts-ignore
        (...o) => e(O).stop && e(O).stop(...o)),
        onPointercancel: d[3] || (d[3] = //@ts-ignore
        (...o) => e(O).stop && e(O).stop(...o)),
        onLostpointercapture: d[4] || (d[4] = //@ts-ignore
        (...o) => e(O).stop && e(O).stop(...o)),
        onKeydown: d[5] || (d[5] = //@ts-ignore
        (...o) => e(O).key && e(O).key(...o))
      }, null, 40, _l)),
      $("div", {
        id: e(q) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": h.value || void 0,
        onScrollPassive: S
      }, [
        $("header", ti, [
          L.value ? (l(), M(ya, {
            key: 0,
            type: L.value.type,
            label: ae.value?.title
          }, null, 8, ["type", "label"])) : b("", !0),
          $("div", {
            id: e(q) + "-identity",
            ref_key: "header",
            ref: I,
            class: "kx-drawer-title kanban-issue-identity",
            tabindex: "-1"
          }, [
            $("span", null, g(L.value?.key ?? e(r).One + " details"), 1)
          ], 8, ai),
          ae.value ? (l(), s("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: ae.value.title
          }, g(ae.value.title), 9, li)) : b("", !0),
          $("div", ii, [
            L.value ? (l(), M(e(P), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": t.fullPage ? "Open side panel" : "Open full page",
              title: t.fullPage ? "Open side panel" : "Open full page",
              disabled: V.value,
              onClick: d[6] || (d[6] = (o) => p("fullPage", !t.fullPage))
            }, {
              icon: Z(() => [
                x(e(_), {
                  icon: t.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : b("", !0),
            L.value ? (l(), M(e(P), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: t.copyStatus || "Copy link",
              onClick: d[7] || (d[7] = (o) => p("copy"))
            }, {
              icon: Z(() => [
                x(e(_), {
                  icon: t.copyStatus?.endsWith(" link copied.") ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : b("", !0),
            m.value?.access.delete ? (l(), M(e(P), {
              key: 2,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Delete " + e(r).one,
              title: "Delete " + e(r).one,
              disabled: V.value,
              onClick: Tt
            }, {
              icon: Z(() => [
                x(e(_), {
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
              "aria-label": "Close " + e(r).one + " details",
              title: "Close " + e(r).one + " details",
              disabled: V.value,
              onClick: at
            }, {
              icon: Z(() => [
                x(e(_), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])
          ])
        ]),
        $("div", ni, [
          k.value ? (l(), s("div", si, [
            ne(g(e(oe)(k.value, H.value).message) + " ", 1),
            x(e(P), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry",
              onClick: Bt
            })
          ])) : b("", !0),
          C.value && !L.value ? (l(), M(ct, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : b("", !0),
          L.value ? (l(), s(j, { key: 2 }, [
            L.value.parent ? (l(), s("nav", oi, [
              x(e(_), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              w.value ? (l(), s("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Ve) + "/" + e(Fe)(t.board.board_id, w.value.id),
                "aria-disabled": V.value || void 0,
                onClick: Kt
              }, g(w.value.key) + " · " + g(e(se)(w.value)), 9, ri)) : y.value ? (l(), s(j, { key: 1 }, [
                d[12] || (d[12] = $("span", null, "The parent could not be loaded.", -1)),
                x(e(P), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: d[8] || (d[8] = (o) => _e(L.value.parent))
                })
              ], 64)) : (l(), s("span", ui, "Loading parent issue…"))
            ])) : b("", !0),
            K.value ? (l(), M(De, Ne({ key: 1 }, Ie(K.value), {
              heading: e(se)(L.value)
            }), null, 16, ["heading"])) : (l(), s("h2", di, g(e(se)(L.value)), 1)),
            D.value ? (l(), s("div", ci, [
              ne(g(e(oe)(D.value, H.value).message) + " ", 1),
              e(oe)(D.value, H.value).code ? (l(), s("small", vi, g(e(oe)(D.value, H.value).code), 1)) : b("", !0),
              J.value ? (l(), M(e(P), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: te.value,
                onClick: Gt
              }, null, 8, ["loading"])) : b("", !0)
            ])) : b("", !0),
            (l(!0), s(j, null, ee(L.value.stopped, (o) => (l(), s("div", {
              key: o.visit,
              class: "kx-notice warn kanban-issue-stopped",
              role: "status"
            }, [
              x(e(_), {
                icon: "tabler:player-pause",
                "aria-hidden": "true"
              }),
              $("span", mi, g(o.message), 1)
            ]))), 128)),
            ye.value.length ? (l(), s("div", fi, [
              x(e(_), {
                icon: "tabler:ban",
                "aria-hidden": "true"
              }),
              d[13] || (d[13] = $("span", null, "Blocked by", -1)),
              $("ul", null, [
                (l(!0), s(j, null, ee(ye.value, (o) => (l(), s("li", {
                  key: o.item
                }, [
                  $("a", {
                    class: "kanban-issue-link",
                    href: e(Ve) + "/" + e(Fe)(o.board, o.item),
                    title: e(se)(o.peer),
                    onClick: (A) => tt(A, o.item)
                  }, g(o.peer.key) + " · " + g(e(se)(o.peer)), 9, bi),
                  $("small", null, g(e($e)(H.value, o.peer)), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            $("dl", yi, [
              $("div", null, [
                d[14] || (d[14] = $("dt", { class: "kx-head-sub" }, "Status", -1)),
                $("dd", null, [
                  de.value && (n.value.length || L.value.gate?.can_approve) ? (l(), s("div", ki, [
                    x(e(P), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e($e)(H.value, L.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": F.value,
                      disabled: V.value || !!X.value,
                      onClick: d[9] || (d[9] = Le((o) => G.value?.toggle(o), ["stop"]))
                    }, {
                      default: Z(() => [
                        $("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(vt)(re.value),
                          "aria-hidden": "true"
                        }, null, 8, pi),
                        $("span", null, g(e($e)(H.value, L.value)), 1),
                        x(e(_), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    x(e(Sa), {
                      ref_key: "statusPopover",
                      ref: G,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: d[10] || (d[10] = (o) => F.value = !0),
                      onHide: d[11] || (d[11] = (o) => F.value = !1)
                    }, {
                      default: Z(() => [
                        $("ul", hi, [
                          (l(!0), s(j, null, ee(n.value, ({ edge: o, reason: A, needsBlocker: Y }, U) => (l(), s("li", {
                            key: o.id + ":" + (o.region ?? "")
                          }, [
                            x(e(P), {
                              type: "button",
                              text: "",
                              severity: "secondary",
                              size: "small",
                              label: o.name,
                              autofocus: U === 0,
                              "aria-disabled": A ? !0 : void 0,
                              "aria-describedby": A ? nt(o) : void 0,
                              onClick: (Q) => !A && Ht(o)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            A ? (l(), s("small", {
                              key: 0,
                              id: nt(o)
                            }, g(A), 9, gi)) : b("", !0),
                            Y ? (l(), M(e(P), {
                              key: 1,
                              type: "button",
                              text: "",
                              size: "small",
                              label: "Link what blocks it",
                              onClick: c
                            })) : b("", !0)
                          ]))), 128))
                        ]),
                        L.value.gate?.can_approve ? (l(), M(e(P), {
                          key: 0,
                          type: "button",
                          text: "",
                          severity: "secondary",
                          size: "small",
                          label: "Approve",
                          onClick: Jt
                        })) : b("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (l(), M(za, {
                    key: 1,
                    label: e($e)(H.value, L.value),
                    tone: e(vt)(re.value)
                  }, null, 8, ["label", "tone"])),
                  L.value.gate ? (l(), s("small", wi, [
                    ne(g(L.value.gate.approvals.filter((o) => o.decision === "approve").length) + " approvals", 1),
                    re.value?.release_when?.approvals ? (l(), s("span", $i, " of " + g(re.value.release_when.approvals.min) + " required", 1)) : b("", !0)
                  ])) : b("", !0)
                ])
              ]),
              (l(!0), s(j, null, ee(Lt.value, (o) => (l(), s("div", {
                key: o.code
              }, [
                $("dt", xi, g(o.title), 1),
                $("dd", null, [
                  x(De, Ne({ ref_for: !0 }, Ie(o)), null, 16)
                ])
              ]))), 128))
            ]),
            C.value && !m.value ? (l(), M(ct, {
              key: 5,
              variant: "issue",
              label: "Loading " + e(r).one + " details…"
            }, null, 8, ["label"])) : b("", !0),
            X.value ? (l(), s("form", {
              key: 6,
              class: "kanban-issue-edit",
              onSubmit: Le(Xt, ["prevent"])
            }, [
              d[15] || (d[15] = $("h3", null, "Confirm status change", -1)),
              (l(!0), s(j, null, ee(Mt.value, (o) => (l(), M(St, {
                key: o.code,
                modelValue: X.value.values[o.code],
                "onUpdate:modelValue": (A) => X.value.values[o.code] = A,
                field: o,
                work: t.work,
                board: t.board.board_id,
                required: "",
                disabled: V.value || !de.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              $("div", Ci, [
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
                  loading: te.value,
                  disabled: !de.value || J.value
                }, null, 8, ["loading", "disabled"])
              ])
            ], 32)) : b("", !0),
            Oe.value.length ? (l(), M(Ca, {
              key: 7,
              label: "More fields"
            }, {
              default: Z(() => [
                $("dl", Si, [
                  (l(!0), s(j, null, ee(Oe.value, (o) => (l(), s("div", {
                    key: o.code
                  }, [
                    $("dt", Ri, g(o.title), 1),
                    $("dd", null, [
                      x(De, Ne({ ref_for: !0 }, Ie(o)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : b("", !0),
            ke.value ? (l(), s("section", zi, [
              $("h3", Pi, g(ke.value.title), 1),
              x(De, ea(ta(Ie(ke.value))), null, 16)
            ])) : b("", !0),
            m.value ? (l(), M(Gl, {
              key: 9,
              ref_key: "streams",
              ref: f,
              links: e(me),
              item: m.value.item,
              schema: H.value,
              board: t.board.board_id,
              work: t.work,
              writable: de.value,
              locked: V.value || !!X.value,
              sequence: t.sequence,
              submit: fe,
              onOpen: et,
              onDenied: Qe
            }, null, 8, ["links", "item", "schema", "board", "work", "writable", "locked", "sequence"])) : b("", !0),
            m.value ? aa(a.$slots, "extensions", {
              issue: m.value.item
            }, void 0, void 0, 10) : b("", !0)
          ], 64)) : b("", !0)
        ])
      ], 40, ei)
    ], 44, Ql)) : b("", !0);
  }
});
export {
  Ti as default
};
