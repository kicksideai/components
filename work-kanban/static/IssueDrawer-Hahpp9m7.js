import { defineComponent as xe, ref as q, computed as P, openBlock as l, createElementBlock as s, Fragment as j, renderList as Q, createBlock as I, unref as e, withCtx as X, createElementVNode as C, toDisplayString as $, createCommentVNode as k, useId as Te, watch as be, nextTick as ze, withKeys as Ke, createVNode as x, isRef as rt, resolveDynamicComponent as Wt, normalizeClass as He, createTextVNode as ne, onMounted as Ht, withModifiers as Le, createSlots as Gt, shallowRef as ce, shallowReactive as Jt, onScopeDispose as Xt, normalizeStyle as Zt, mergeProps as je, normalizeProps as Yt, guardReactiveProps as Qt, renderSlot as _t } from "vue";
import { e as Ge, _ as ht, g as ea, r as ta, a as Ce, b as oe, i as Be, w as gt, q as Je, u as Xe, t as se, h as aa, j as wt, k as la, l as ia, m as Ve, n as Fe, s as $e, c as na, o as ge, v as sa, x as ut, y as oa, z as ra, A as ua, B as da, C as dt, D as ct, E as vt, F as ca, K as va, G as ma, p as fa, d as ba, H as mt } from "./kanban-page-D3nKA_aq.js";
import { Icon as ee } from "@iconify/vue";
import { api as ya, host as ka } from "@wippy-fe/proxy";
import { _ as pa } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import z from "primevue/button";
import ha from "primevue/popover";
import { _ as ga } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
import { _ as $t, a as Ct, e as Ee, r as Re, b as ft } from "./FieldControl.vue_vue_type_script_setup_true_lang-DYbM9VYc.js";
import xt from "primevue/tag";
import bt from "primevue/select";
const wa = {
  key: 0,
  class: "issue-field-values"
}, $a = { dir: "auto" }, Ca = {
  key: 3,
  class: "issue-field-value",
  dir: "auto"
}, Pe = /* @__PURE__ */ xe({
  __name: "FieldDisplay",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    name: { type: Function },
    marks: { type: Boolean }
  },
  setup(t) {
    const b = t, u = q(!1), o = P(() => Array.isArray(b.value) ? b.value.slice(0, u.value ? void 0 : 4) : []), i = P(() => b.marks && !Array.isArray(b.value) ? Ge(b.value) : void 0), g = P(() => Array.isArray(b.value) ? b.value.length - 4 : 0);
    function m(h) {
      if (h == null || h === "") return "—";
      const S = Ge(h);
      if (S) return b.name?.(S) ?? (S.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof h == "object") return "Referenced item";
      if (typeof h == "boolean") return h ? "Yes" : "No";
      const p = b.field?.options?.find((w) => w.id === h);
      if (p) return p.label ?? p.id;
      if (b.field?.form === "time" && typeof h == "string") {
        const w = new Date(/^\d{4}-\d{2}-\d{2}$/.test(h) ? h + "T00:00:00" : h);
        if (!Number.isNaN(w.valueOf())) return w.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
      }
      return String(h);
    }
    return (h, S) => Array.isArray(t.value) && t.value.length ? (l(), s("span", wa, [
      (l(!0), s(j, null, Q(o.value, (p, w) => (l(), I(e(xt), {
        key: w,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: X(() => [
          C("span", $a, $(m(p)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      g.value > 0 ? (l(), I(e(z), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: u.value ? "Show fewer" : "Show " + g.value + " more",
        "aria-label": (u.value ? "Show fewer " : "Show " + g.value + " more ") + (t.field?.title ?? "values"),
        "aria-expanded": u.value,
        onClick: S[0] || (S[0] = (p) => u.value = !u.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : k("", !0)
    ])) : i.value ? (l(), I(ht, {
      key: 1,
      id: i.value.id,
      name: m(i.value),
      text: ""
    }, null, 8, ["id", "name"])) : t.marks && t.field?.code === "priority" && typeof t.value == "string" && t.value ? (l(), I(ea, {
      key: 2,
      priority: t.value,
      label: m(t.value),
      text: ""
    }, null, 8, ["priority", "label"])) : (l(), s("span", Ca, $(m(Array.isArray(t.value) ? void 0 : t.value)), 1));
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
}, Me = /* @__PURE__ */ xe({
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
  setup(t, { emit: b }) {
    const u = t, o = b, i = q(), g = q(), m = q(), h = Te(), S = P(() => Array.isArray(u.value) && u.value.length > 4), p = P(() => ta.includes(u.field.code)), w = P(() => typeof u.value == "string" ? u.value : "");
    let R = !1;
    be(() => u.editing, async (v) => {
      await ze(), v ? m.value?.focus() : R && g.value?.focus({ preventScroll: !0 }), R = !1;
    });
    function O(v) {
      v.relatedTarget instanceof Node && i.value?.contains(v.relatedTarget) || ze(() => {
        u.editing && o("commit");
      });
    }
    function G(v) {
      u.saving || (v.preventDefault(), v.stopPropagation(), R = !0, o("cancel"));
    }
    function W(v) {
      u.saving || v.shiftKey || v.isComposing || !(v.target instanceof Element) || v.target.closest("button, wc-principal-picker") || p.value && !v.metaKey && !v.ctrlKey || (v.target instanceof HTMLTextAreaElement && v.preventDefault(), ze(() => {
        i.value?.querySelector('[aria-expanded="true"]') || D();
      }));
    }
    function D() {
      u.editing && (R = !0, o("commit"));
    }
    return (v, y) => t.editing ? (l(), s("div", {
      key: 0,
      ref_key: "editor",
      ref: i,
      class: "kanban-inline-editor",
      onFocusout: O,
      onKeydownCapture: Ke(G, ["esc"]),
      onKeydown: Ke(W, ["enter"])
    }, [
      x($t, {
        ref_key: "control",
        ref: m,
        field: t.field,
        "model-value": t.value,
        board: t.board,
        work: t.work,
        inline: "",
        disabled: t.saving,
        "onUpdate:modelValue": y[0] || (y[0] = (V) => o("input", V)),
        onChosen: y[1] || (y[1] = (V) => ze(D))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      p.value ? (l(), s("div", xa, [
        x(e(z), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: t.saving,
          onClick: y[2] || (y[2] = (V) => {
            rt(R) ? R.value = !0 : R = !0, o("cancel");
          })
        }, null, 8, ["disabled"]),
        x(e(z), {
          type: "button",
          label: "Save",
          size: "small",
          loading: t.saving,
          onClick: y[3] || (y[3] = (V) => {
            rt(R) ? R.value = !0 : R = !0, o("commit");
          })
        }, null, 8, ["loading"])
      ])) : k("", !0)
    ], 544)) : p.value && t.heading === void 0 ? (l(), s("div", Sa, [
      w.value ? (l(), I(Ct, {
        key: 0,
        source: w.value,
        collapsible: t.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : t.editable ? (l(), s("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": t.saving || void 0,
        onClick: y[4] || (y[4] = (V) => !t.saving && o("edit"))
      }, "Add " + $(t.field.title.toLowerCase()) + "…", 9, za)) : (l(), s("p", Ra, "No " + $(t.field.title.toLowerCase()) + ".", 1)),
      t.editable && w.value ? (l(), s("button", {
        key: 3,
        ref_key: "trigger",
        ref: g,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: y[5] || (y[5] = (V) => !t.saving && o("edit"))
      }, [
        x(e(ee), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Pa)) : k("", !0)
    ])) : (l(), I(Wt(t.heading !== void 0 ? "h2" : "div"), {
      key: 2,
      class: He({ "kanban-issue-title kx-title": t.heading !== void 0 }),
      "aria-labelledby": t.heading !== void 0 ? e(h) : void 0
    }, {
      default: X(() => [
        t.editable && S.value ? (l(), I(Pe, {
          key: 0,
          field: t.field,
          value: t.value,
          name: t.name
        }, null, 8, ["field", "value", "name"])) : k("", !0),
        t.editable ? (l(), s("button", {
          key: 1,
          ref_key: "trigger",
          ref: g,
          type: "button",
          class: "kanban-inline-value kx-focus-outline",
          "aria-label": "Edit " + t.field.title,
          "aria-disabled": t.saving || void 0,
          onClick: y[6] || (y[6] = (V) => !t.saving && o("edit"))
        }, [
          t.heading !== void 0 ? (l(), s("span", {
            key: 0,
            id: e(h),
            dir: "auto"
          }, $(t.heading), 9, Aa)) : S.value ? (l(), I(e(ee), {
            key: 1,
            icon: "tabler:pencil",
            "aria-hidden": "true"
          })) : (l(), I(Pe, {
            key: 2,
            field: t.field,
            value: t.value,
            name: t.name,
            marks: ""
          }, null, 8, ["field", "value", "name"]))
        ], 8, La)) : t.heading !== void 0 ? (l(), s("span", {
          key: 2,
          id: e(h),
          dir: "auto"
        }, $(t.heading), 9, Oa)) : (l(), s("span", Ia, [
          x(Pe, {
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
let Ne;
async function Da() {
  const { data: t } = await ya.get("/api/v1/user/me");
  return t.user?.id;
}
function St() {
  const t = Ne ?? Da();
  return Ne = t, t.catch(() => {
    Ne === t && (Ne = void 0);
  }), t;
}
const qa = {
  passed: { label: "Passed", severity: "success" },
  failed: { label: "Failed", severity: "danger" },
  canceled: { label: "Canceled", severity: "secondary" }
};
function yt(t) {
  return t.outcome ? qa[t.outcome] ?? { label: t.outcome.replace(/_/g, " "), severity: "secondary" } : t.retry_at ? { label: "Retry scheduled", severity: "warn" } : { label: "Running", severity: "info" };
}
function Ma(t) {
  if (typeof t == "string")
    try {
      const b = new URL(t);
      return b.protocol === "https:" || b.protocol === "http:" ? b.href : void 0;
    } catch {
      return;
    }
}
function Na(t, b) {
  const u = b.find((i) => i.code === t)?.title;
  if (u) return u;
  const o = t.replace(/[_-]+/g, " ").trim();
  return o ? o[0].toUpperCase() + o.slice(1) : t;
}
function kt(t, b = []) {
  return Object.entries(t.outputs ?? {}).map(([u, o]) => ({
    key: Na(u, b),
    text: typeof o == "string" ? o : JSON.stringify(o),
    href: Ma(o)
  }));
}
function Ea(t, b) {
  const u = t.item_types.find((o) => o.id === b)?.process;
  return t.processes.some((o) => o.id === u && o.states.some((i) => i.kind === "automated"));
}
const Ka = { class: "issue-runs" }, Ba = {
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
  setup(t, { emit: b }) {
    const u = t, o = b, i = q(Date.now()), g = Ce(async (h) => {
      const S = await u.work.boardRead(
        u.board,
        "list_stage_runs",
        { item: { id: u.item.id }, limit: Be, after: h }
      );
      return { rows: gt(S.stage_runs), after: S.after };
    }, (h) => h.visit + ":" + h.attempt, (h) => o("denied", h)), m = P(() => new Map(u.schema.processes.flatMap((h) => h.states.map((S) => [S.id, S.name]))));
    return be([() => u.item.id, () => u.sequence], ([h], [S]) => {
      i.value = Date.now(), h !== S && g.reset(), g.load();
    }, { immediate: !0 }), (h, S) => (l(), s("div", Ka, [
      e(g).pending.value && !e(g).loaded.value ? (l(), s("p", Ba, "Loading runs…")) : k("", !0),
      e(g).error.value ? (l(), s("div", Va, [
        ne($(e(oe)(e(g).error.value).message) + " ", 1),
        x(e(z), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: S[0] || (S[0] = (p) => e(g).retry())
        })
      ])) : e(g).loaded.value && !e(g).rows.value.length ? (l(), s("p", Fa, "No runs yet.")) : k("", !0),
      e(g).rows.value.length ? (l(), s("ol", Ta, [
        (l(!0), s(j, null, Q(e(g).rows.value, (p) => (l(), s("li", {
          key: p.visit + ":" + p.attempt,
          class: "issue-run"
        }, [
          C("div", Ua, [
            C("span", {
              class: "issue-run-title",
              title: (m.value.get(p.state) ?? p.state) + ", attempt " + p.attempt
            }, $(m.value.get(p.state) ?? p.state) + " · Attempt " + $(p.attempt), 9, ja),
            x(e(xt), {
              value: e(yt)(p).label,
              severity: e(yt)(p).severity
            }, null, 8, ["value", "severity"]),
            C("time", {
              datetime: p.finished_at ?? p.started_at,
              title: e(Ee)(p.finished_at ?? p.started_at)
            }, $(e(Re)(p.finished_at ?? p.started_at, i.value)), 9, Wa)
          ]),
          e(kt)(p, t.schema.fields).length ? (l(), s("dl", Ha, [
            (l(!0), s(j, null, Q(e(kt)(p, t.schema.fields), (w) => (l(), s(j, {
              key: w.key
            }, [
              C("dt", null, $(w.key), 1),
              C("dd", {
                title: w.text
              }, [
                w.href ? (l(), s("a", {
                  key: 0,
                  href: w.href,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, $(w.text), 9, Ja)) : (l(), s(j, { key: 1 }, [
                  ne($(w.text), 1)
                ], 64))
              ], 8, Ga)
            ], 64))), 128))
          ])) : k("", !0)
        ]))), 128))
      ])) : k("", !0),
      e(g).after.value ? (l(), I(e(z), {
        key: 4,
        text: "",
        label: "Load more runs",
        size: "small",
        loading: e(g).pending.value,
        onClick: S[1] || (S[1] = (p) => e(g).load(!0))
      }, null, 8, ["loading"])) : k("", !0)
    ]));
  }
});
function Za(t, b, u, o) {
  return o.map((i) => {
    const g = "item" in i.source && i.source.board === b && i.source.item === u, m = t.relation_types.find((S) => S.id === i.type), h = g ? i.target : i.source;
    return {
      type: i.type,
      outward: g,
      label: (g ? m?.outward : m?.inward) ?? i.type,
      ..."item" in h ? { item: h.item, board: h.board } : {}
    };
  });
}
async function Ya(t, b, u) {
  const o = [...new Set(u.filter((m) => m.item && m.board === b).map((m) => m.item))];
  if (!o.length) return u;
  const i = await Je(t, b, { where: { field: "id", op: "in", value: o }, limit: o.length }), g = new Map(i.rows.map((m) => [m.id, m]));
  return u.map((m) => m.item && m.board === b ? { ...m, peer: g.get(m.item) } : m);
}
function Qa(t, b) {
  const u = t.processes.find((i) => i.id === t.item_types.find((g) => g.id === b.type)?.process);
  return (typeof b.state == "string" ? [b.state] : Object.values(b.state)).some((i) => !["completed", "canceled"].includes(u?.states.find((g) => g.id === i)?.category ?? ""));
}
function _a(t, b) {
  return b.filter((u) => u.type === "blocks" && !u.outward && u.peer && Qa(t, u.peer));
}
function el(t) {
  return t.relation_types.flatMap(({ id: b, outward: u, inward: o, symmetric: i }) => [
    ...i ? [] : [{ id: b + ":inward", type: b, outward: !1, label: o }],
    { id: b + ":outward", type: b, outward: !0, label: u }
  ]);
}
function tl(t, b, u) {
  const [o, i] = b.outward ? [t, u] : [u, t];
  return { op: "link", item: o, type: b.type, target: { item: i } };
}
function pt(t, b, u) {
  if (u.item) {
    if (u.outward) return { op: "unlink", item: b, type: u.type, target: { item: u.item, board: u.board } };
    if (u.board === t) return { op: "unlink", item: u.item, type: u.type, target: { item: b } };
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
  setup(t, { emit: b }) {
    const u = Xe(), o = t, i = b, g = Te(), m = P(() => el(o.schema)), h = q(o.relation ?? m.value[0]?.id), S = P(() => m.value.find((D) => D.id === h.value)), p = q(), w = Ce((D) => Je(o.work, o.board, {
      order: [{ field: "rank", dir: "asc" }],
      limit: Be,
      after: D
    }), (D) => D.id), R = q(), O = P(() => {
      const D = new Set(o.linked.filter((y) => y.type === S.value?.type && y.outward === S.value.outward).map((y) => y.item));
      return (R.value && !w.rows.value.some((y) => y.id === R.value.id) ? [R.value, ...w.rows.value] : w.rows.value).filter((y) => y.id !== o.item && !D.has(y.id)).map((y) => ({ id: y.id, label: y.key + " " + se(y) }));
    });
    be(O, (D) => {
      p.value && !D.some((v) => v.id === p.value) && (p.value = void 0);
    }), Ht(() => {
      w.load();
    });
    async function G(D) {
      const v = D.trim().toUpperCase();
      !/^[A-Z][A-Z0-9]*-\d+$/.test(v) || w.rows.value.some((y) => y.key === v) || (R.value = await aa(o.work, o.board, v).then((y) => y.item, () => {
      }));
    }
    function W() {
      S.value && p.value && !o.locked && i("link", tl(o.item, S.value, p.value));
    }
    return (D, v) => (l(), s("form", {
      class: "issue-link-form",
      "aria-label": "Link " + e(u).a,
      onSubmit: Le(W, ["prevent"])
    }, [
      x(e(bt), {
        modelValue: h.value,
        "onUpdate:modelValue": v[0] || (v[0] = (y) => h.value = y),
        "input-id": e(g) + "-relation",
        "aria-label": "Relationship",
        options: m.value,
        "option-label": "label",
        "option-value": "id",
        size: "small",
        disabled: t.locked,
        class: "issue-field-select"
      }, null, 8, ["modelValue", "input-id", "options", "disabled"]),
      x(e(bt), {
        modelValue: p.value,
        "onUpdate:modelValue": v[2] || (v[2] = (y) => p.value = y),
        "input-id": e(g) + "-issue",
        "aria-label": e(u).One,
        options: O.value,
        "option-label": "label",
        "option-value": "id",
        filter: "",
        size: "small",
        placeholder: "Choose " + e(u).a,
        "filter-placeholder": "Title or key",
        loading: e(w).pending.value,
        disabled: t.locked,
        class: "issue-field-select",
        "empty-message": "No other " + e(u).many,
        "empty-filter-message": "No match. Type a full key to find any other.",
        onFilter: v[3] || (v[3] = (y) => G(y.value))
      }, Gt({ _: 2 }, [
        e(w).after.value || e(w).error.value ? {
          name: "footer",
          fn: X(() => [
            x(e(z), {
              type: "button",
              size: "small",
              text: "",
              loading: e(w).pending.value,
              label: e(w).error.value ? e(oe)(e(w).error.value).message + " Retry" : "Load more " + e(u).many,
              onClick: v[1] || (v[1] = Le((y) => e(w).error.value ? e(w).retry() : e(w).load(!0), ["stop"]))
            }, null, 8, ["loading", "label"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["modelValue", "input-id", "aria-label", "options", "placeholder", "loading", "disabled", "empty-message"]),
      C("div", ll, [
        x(e(z), {
          type: "button",
          label: "Cancel",
          size: "small",
          text: "",
          severity: "secondary",
          disabled: t.locked,
          onClick: v[4] || (v[4] = (y) => i("cancel"))
        }, null, 8, ["disabled"]),
        x(e(z), {
          type: "submit",
          label: "Link",
          size: "small",
          disabled: t.locked || !p.value || !S.value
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
}, ml = { class: "issue-comment-card" }, fl = { class: "issue-comment-head" }, bl = ["datetime", "title"], yl = ["title"], kl = {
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
  setup(t, { expose: b, emit: u }) {
    const o = Xe(), i = t, g = u, m = Te(), h = P(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...Ea(i.schema, i.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), S = q("activity"), p = q(), w = q(""), R = ce([]), O = q("all"), G = q(), W = q(), D = q(""), v = ce([]), y = q(Date.now());
    St().then((f) => {
      G.value = f;
    }, () => {
    });
    const V = () => ({ item: { id: i.item.id }, limit: Be }), _ = (f) => g("denied", f), M = Ce(async (f) => {
      const d = await i.work.boardRead(i.board, "list_comments", { ...V(), after: f });
      return { rows: d.comments, after: d.after };
    }, (f) => f.id, _), K = Ce(async (f) => {
      const d = await i.work.boardRead(i.board, "list_history", { ...V(), before: f });
      return { rows: d.entries, after: d.next };
    }, (f) => f.seq + ":" + f.n, _), T = Ce((f) => Je(i.work, i.board, {
      where: { field: "parent", op: "eq", value: i.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Be,
      after: f
    }), (f) => f.id, _), te = wt(() => [
      ...M.rows.value.map((f) => f.author),
      ...K.rows.value.map((f) => f.actor)
    ]), H = P(() => i.links), B = P(() => H.value.rows.value);
    function U(f) {
      ae("relationships"), p.value = f ?? "";
    }
    b({ openLinkForm: U });
    function L(f) {
      const d = pt(i.board, i.item.id, f);
      d && i.submit([d]);
    }
    function ae(f, d = !1) {
      S.value = f;
      const n = (N) => {
        (d || !N.loaded.value && !N.pending.value) && N.load();
      };
      f === "activity" && (n(M), n(K)), f === "relationships" && n(T);
    }
    be(() => i.item.id, () => {
      for (const f of [M, K, T]) f.reset();
      p.value = void 0, w.value = "", R.value = [], W.value = void 0, ae("activity");
    }, { immediate: !0 }), be(() => i.sequence, () => {
      y.value = Date.now(), ae(S.value, !0);
    });
    async function Ae() {
      const f = w.value.trim();
      if (i.locked || !i.writable || !f) return;
      const d = f.includes("@") ? R.value : [];
      await i.submit([{ op: "comment", item: i.item.id, body: f, ...d.length ? { mentions: d } : {} }], () => {
        w.value = "", R.value = [], M.load();
      });
    }
    const re = P(() => {
      const f = [];
      if (O.value !== "history")
        for (const d of M.rows.value) f.push({ kind: "comment", at: d.created_at, key: "c" + d.id, comment: d });
      if (O.value !== "comments")
        for (const d of la(i.schema, i.item, K.rows.value))
          f.push({ kind: "history", at: d.entry.at, key: "h" + d.entry.seq + ":" + d.entry.n, ...d });
      return f.sort((d, n) => d.at.localeCompare(n.at));
    });
    function ue(f) {
      W.value = f.id, D.value = f.body, v.value = f.mentions ?? [];
    }
    async function Se(f) {
      const d = D.value.trim();
      i.locked || !d || await i.submit([{ op: "comment", item: i.item.id, comment: f.id, body: d, mentions: v.value }], () => {
        W.value = void 0, M.load();
      });
    }
    const ve = q();
    async function Oe(f) {
      i.locked || await i.submit([{ op: "comment", item: i.item.id, comment: f.id, delete: !0 }], () => {
        ve.value = void 0, M.load();
      });
    }
    function me(f, d, n = i.board) {
      f.ctrlKey || f.metaKey || f.shiftKey || f.altKey || (f.preventDefault(), i.locked || g("open", d, n));
    }
    function ye({ entry: f, field: d }) {
      return f.kind === "state" ? "Changed status" : f.field ? "Changed " + (d?.title ?? f.field) : f.kind === "approval.recorded" ? "Recorded an approval" : f.kind === "created" ? "Created the " + o.value.one : f.kind.replace(/[._]/g, " ");
    }
    return (f, d) => (l(), s("section", {
      class: "issue-streams",
      "aria-label": e(o).One + " activity"
    }, [
      x(ia, {
        value: S.value,
        label: e(o).One + " sections",
        items: h.value.map((n) => ({ ...n, controls: e(m) + "-" + n.value })),
        "onUpdate:value": ae
      }, null, 8, ["value", "label", "items"]),
      S.value === "activity" ? (l(), s("div", {
        key: 0,
        id: e(m) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        C("div", ol, [
          (l(), s(j, null, Q(["all", "comments", "history"], (n) => x(e(z), {
            key: n,
            type: "button",
            text: O.value !== n,
            size: "small",
            severity: "secondary",
            label: n === "all" ? "All" : n === "comments" ? "Comments" : "History",
            "aria-pressed": O.value === n,
            onClick: (N) => O.value = n
          }, null, 8, ["text", "label", "aria-pressed", "onClick"])), 64))
        ]),
        O.value !== "comments" && e(K).after.value ? (l(), I(e(z), {
          key: 0,
          text: "",
          size: "small",
          label: "Show earlier activity",
          loading: e(K).pending.value,
          onClick: d[0] || (d[0] = (n) => e(K).load(!0))
        }, null, 8, ["loading"])) : k("", !0),
        e(M).pending.value && !e(M).loaded.value || e(K).pending.value && !e(K).loaded.value ? (l(), s("p", rl, "Loading activity…")) : k("", !0),
        e(M).error.value ? (l(), s("div", ul, [
          ne($(e(oe)(e(M).error.value).message) + " ", 1),
          x(e(z), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: d[1] || (d[1] = (n) => e(M).retry())
          })
        ])) : k("", !0),
        e(K).error.value ? (l(), s("div", dl, [
          ne($(e(oe)(e(K).error.value).message) + " ", 1),
          x(e(z), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: d[2] || (d[2] = (n) => e(K).retry())
          })
        ])) : e(M).loaded.value && e(K).loaded.value && !re.value.length ? (l(), s("p", cl, $(O.value === "history" ? "No history yet." : "No comments yet."), 1)) : k("", !0),
        re.value.length ? (l(), s("ol", vl, [
          (l(!0), s(j, null, Q(re.value, (n) => (l(), s("li", {
            key: n.key,
            class: He(n.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            n.kind === "comment" ? (l(), s(j, { key: 0 }, [
              x(ht, {
                id: n.comment.author,
                name: e(te)(n.comment.author)
              }, null, 8, ["id", "name"]),
              C("div", ml, [
                C("div", fl, [
                  C("strong", null, $(e(te)(n.comment.author) ?? "Person unavailable"), 1),
                  C("time", {
                    datetime: n.comment.created_at,
                    title: e(Ee)(n.comment.created_at)
                  }, $(e(Re)(n.comment.created_at, y.value)), 9, bl),
                  n.comment.edited_at ? (l(), s("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(Ee)(n.comment.edited_at)
                  }, "edited", 8, yl)) : k("", !0),
                  t.writable && G.value === n.comment.author && W.value !== n.comment.id ? (l(), s("span", kl, [
                    x(e(z), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Edit",
                      "aria-label": "Edit comment from " + e(Re)(n.comment.created_at, y.value),
                      disabled: t.locked,
                      onClick: (N) => ue(n.comment)
                    }, null, 8, ["aria-label", "disabled", "onClick"]),
                    x(e(z), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Delete",
                      "aria-label": "Delete comment from " + e(Re)(n.comment.created_at, y.value),
                      disabled: t.locked,
                      onClick: (N) => ve.value = n.comment.id
                    }, null, 8, ["aria-label", "disabled", "onClick"])
                  ])) : k("", !0)
                ]),
                ve.value === n.comment.id ? (l(), s("div", pl, [
                  d[19] || (d[19] = C("span", null, "Delete this comment?", -1)),
                  x(e(z), {
                    type: "button",
                    size: "small",
                    severity: "danger",
                    label: "Delete comment",
                    disabled: t.locked,
                    onClick: (N) => Oe(n.comment)
                  }, null, 8, ["disabled", "onClick"]),
                  x(e(z), {
                    type: "button",
                    size: "small",
                    text: "",
                    severity: "secondary",
                    label: "Keep",
                    onClick: d[3] || (d[3] = (N) => ve.value = void 0)
                  })
                ])) : k("", !0),
                W.value === n.comment.id ? (l(), I(ft, {
                  key: 1,
                  modelValue: D.value,
                  "onUpdate:modelValue": d[5] || (d[5] = (N) => D.value = N),
                  mentions: v.value,
                  "onUpdate:mentions": d[6] || (d[6] = (N) => v.value = N),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: t.locked,
                  onSubmit: (N) => Se(n.comment),
                  onCancel: d[7] || (d[7] = (N) => W.value = void 0)
                }, {
                  actions: X(() => [
                    x(e(z), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: d[4] || (d[4] = (N) => W.value = void 0)
                    }),
                    x(e(z), {
                      type: "button",
                      size: "small",
                      label: "Save",
                      disabled: t.locked || !D.value.trim(),
                      onClick: (N) => Se(n.comment)
                    }, null, 8, ["disabled", "onClick"])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (l(), I(Ct, {
                  key: 2,
                  source: n.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (l(), s(j, { key: 1 }, [
              d[21] || (d[21] = C("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              C("span", hl, [
                C("strong", null, $(e(te)(n.entry.actor) ?? "Person unavailable"), 1),
                ne(" " + $(ye(n).charAt(0).toLowerCase() + ye(n).slice(1)) + " ", 1),
                n.entry.kind !== "created" && (n.entry.before != null || n.entry.after != null) ? (l(), s(j, { key: 0 }, [
                  x(Pe, {
                    field: n.field,
                    value: n.entry.before,
                    name: e(te)
                  }, null, 8, ["field", "value", "name"]),
                  d[20] || (d[20] = C("span", { "aria-label": "changed to" }, "→", -1)),
                  x(Pe, {
                    field: n.field,
                    value: n.entry.after,
                    name: e(te)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : k("", !0),
                C("time", {
                  datetime: n.entry.at,
                  title: e(Ee)(n.entry.at)
                }, $(e(Re)(n.entry.at, y.value)), 9, gl)
              ])
            ], 64))
          ], 2))), 128))
        ])) : k("", !0),
        O.value !== "history" && e(M).after.value ? (l(), I(e(z), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(M).pending.value,
          onClick: d[8] || (d[8] = (n) => e(M).load(!0))
        }, null, 8, ["loading"])) : k("", !0),
        t.writable && O.value !== "history" ? (l(), s("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Le(Ae, ["prevent"])
        }, [
          x(ft, {
            modelValue: w.value,
            "onUpdate:modelValue": d[9] || (d[9] = (n) => w.value = n),
            mentions: R.value,
            "onUpdate:mentions": d[10] || (d[10] = (n) => R.value = n),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: t.locked,
            onSubmit: Ae,
            onCancel: d[11] || (d[11] = (n) => w.value = "")
          }, {
            actions: X(() => [
              x(e(z), {
                type: "submit",
                label: "Comment",
                "aria-label": "Post comment",
                size: "small",
                disabled: t.locked || !w.value.trim()
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["modelValue", "mentions", "disabled"])
        ], 32)) : k("", !0)
      ], 8, sl)) : S.value === "relationships" ? (l(), s("div", {
        key: 1,
        id: e(m) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        C("h3", null, "Child " + $(e(o).many), 1),
        e(T).pending.value && !e(T).loaded.value ? (l(), s("p", $l, "Loading child " + $(e(o).many) + "…", 1)) : k("", !0),
        e(T).error.value ? (l(), s("div", Cl, [
          ne($(e(oe)(e(T).error.value).message) + " ", 1),
          x(e(z), {
            text: "",
            size: "small",
            label: "Retry child " + e(o).many,
            onClick: d[12] || (d[12] = (n) => e(T).retry())
          }, null, 8, ["label"])
        ])) : e(T).loaded.value && !e(T).rows.value.length ? (l(), s("p", xl, "No child " + $(e(o).many) + ".", 1)) : k("", !0),
        e(T).rows.value.length ? (l(), s("ul", Sl, [
          (l(!0), s(j, null, Q(e(T).rows.value, (n) => (l(), s("li", {
            key: n.id
          }, [
            C("a", {
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(t.board, n.id),
              onClick: (N) => me(N, n.id)
            }, $(n.key) + " · " + $(e(se)(n)), 9, zl),
            C("small", null, $(e($e)(t.schema, n)), 1)
          ]))), 128))
        ])) : k("", !0),
        e(T).after.value ? (l(), I(e(z), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(T).pending.value,
          onClick: d[13] || (d[13] = (n) => e(T).load(!0))
        }, null, 8, ["loading"])) : k("", !0),
        C("div", Rl, [
          C("h3", null, "Linked " + $(e(o).many), 1),
          t.writable && t.schema.relation_types.length && p.value === void 0 ? (l(), I(e(z), {
            key: 0,
            type: "button",
            label: "Link " + e(o).a,
            text: "",
            size: "small",
            disabled: t.locked,
            onClick: d[14] || (d[14] = (n) => p.value = "")
          }, {
            icon: X(({ class: n }) => [
              x(e(ee), {
                icon: "tabler:plus",
                class: He(n),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label", "disabled"])) : k("", !0)
        ]),
        t.writable && p.value !== void 0 ? (l(), I(il, {
          key: p.value,
          work: t.work,
          board: t.board,
          schema: t.schema,
          item: t.item.id,
          linked: B.value,
          locked: t.locked,
          relation: p.value || void 0,
          onCancel: d[15] || (d[15] = (n) => p.value = void 0),
          onLink: d[16] || (d[16] = (n) => t.submit([n], () => {
            p.value = void 0;
          }))
        }, null, 8, ["work", "board", "schema", "item", "linked", "locked", "relation"])) : k("", !0),
        H.value.pending.value && !H.value.loaded.value ? (l(), s("p", Pl, "Loading links…")) : k("", !0),
        H.value.error.value ? (l(), s("div", Ll, [
          ne($(e(oe)(H.value.error.value).message) + " ", 1),
          x(e(z), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: d[17] || (d[17] = (n) => H.value.retry())
          })
        ])) : H.value.loaded.value && !B.value.length && p.value === void 0 ? (l(), s("p", Al, "No linked " + $(e(o).many) + ".", 1)) : k("", !0),
        B.value.length ? (l(), s("ul", Ol, [
          (l(!0), s(j, null, Q(B.value, (n, N) => (l(), s("li", {
            key: n.type + n.outward + (n.item ?? N),
            class: "issue-link-row"
          }, [
            C("span", Il, $(n.label), 1),
            n.item && n.board ? (l(), s("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(n.board, n.item),
              title: n.peer ? e(se)(n.peer) : void 0,
              "aria-label": n.peer ? void 0 : n.label + ", open linked " + e(o).one + " " + (N + 1),
              onClick: (ke) => me(ke, n.item, n.board)
            }, $(n.peer ? n.peer.key + " · " + e(se)(n.peer) : "Open " + e(o).one), 9, Dl)) : (l(), s("span", ql, $(e(o).One) + " you cannot see", 1)),
            n.peer ? (l(), s("small", Ml, $(e($e)(t.schema, n.peer)), 1)) : k("", !0),
            t.writable && e(pt)(t.board, t.item.id, n) ? (l(), I(e(z), {
              key: 3,
              type: "button",
              text: "",
              size: "small",
              severity: "secondary",
              class: "issue-unlink",
              "aria-label": "Remove link: " + n.label + " " + (n.peer?.key ?? e(o).one),
              title: "Remove link",
              disabled: t.locked,
              onClick: (ke) => L(n)
            }, {
              icon: X(() => [
                x(e(ee), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "disabled", "onClick"])) : k("", !0)
          ]))), 128))
        ])) : k("", !0),
        H.value.after.value ? (l(), I(e(z), {
          key: 10,
          text: "",
          label: "Load more links",
          size: "small",
          loading: H.value.pending.value,
          onClick: d[18] || (d[18] = (n) => H.value.load(!0))
        }, null, 8, ["loading"])) : k("", !0)
      ], 8, wl)) : S.value === "runs" ? (l(), s("div", {
        key: 2,
        id: e(m) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        x(Xa, {
          work: t.work,
          board: t.board,
          item: t.item,
          schema: t.schema,
          sequence: t.sequence,
          onDenied: _
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, Nl)) : k("", !0)
    ], 8, nl));
  }
});
async function Kl(t, b, u, o) {
  const { total: i } = await t.boardRead(b, "count", { where: { field: "parent", op: "eq", value: u.id } }), g = i ? ` and its ${i === 1 ? "child " + o.one : i + " child " + o.many}` : "";
  return `${u.key} “${se(u)}” goes to the trash with its comments and history${g}. An administrator or an agent can restore it until the board empties its trash.`;
}
const we = 320, We = 760, Bl = 320;
function Vl(t) {
  const b = q(480), u = q(We), o = P(() => Math.max(we, Math.min(u.value, b.value)));
  let i, g = !1, m = !1, h;
  function S() {
    if (i)
      try {
        localStorage.setItem(i, String(b.value));
      } catch {
      }
  }
  async function p() {
    try {
      const v = await St();
      if (!v) return;
      if (i = "work-kanban.issue-panel-width." + v, m) S();
      else {
        const y = Number(localStorage.getItem(i));
        Number.isFinite(y) && y >= we && y <= We && (b.value = y);
      }
    } catch {
    }
  }
  be(t, (v, y, V) => {
    if (!v) return;
    const _ = (K) => {
      u.value = Math.max(we, Math.min(We, K - Bl));
    }, M = new ResizeObserver(([K]) => _(K.contentRect.width));
    M.observe(v), V(() => M.disconnect()), g || (g = !0, p());
  }, { immediate: !0, flush: "post" });
  function w(v) {
    b.value = Math.max(we, Math.min(u.value, Math.round(v))), m = !0;
  }
  function R() {
    const v = t();
    return v && getComputedStyle(v).direction === "rtl" ? -1 : 1;
  }
  function O(v) {
    if (v.button !== 0 || !v.isPrimary) return;
    const y = v.currentTarget;
    y.focus({ preventScroll: !0 }), y.setPointerCapture(v.pointerId), h = { id: v.pointerId, x: v.clientX, width: o.value, direction: R() }, v.preventDefault();
  }
  function G(v) {
    h?.id === v.pointerId && w(h.width + (h.x - v.clientX) * h.direction);
  }
  function W(v) {
    h?.id === v.pointerId && (h = void 0, m && S());
  }
  function D(v) {
    const y = (v.shiftKey ? 64 : 16) * R(), V = {
      ArrowLeft: o.value + y,
      ArrowRight: o.value - y,
      Home: we,
      End: u.value
    };
    Object.hasOwn(V, v.key) && (v.preventDefault(), w(V[v.key]), S());
  }
  return { width: o, minimum: we, available: u, start: O, move: G, stop: W, key: D };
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
}, di = { key: 0 }, ci = { class: "kx-head-sub" }, vi = { class: "kanban-issue-form-actions" }, mi = { class: "kanban-issue-fields" }, fi = { class: "kx-head-sub" }, bi = {
  key: 8,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, yi = { class: "kx-head-sub" }, Pi = /* @__PURE__ */ xe({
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
  setup(t, { expose: b, emit: u }) {
    const o = Xe(), i = t, g = u, m = ce(), h = ce(), S = q(!1), p = ce(), w = ce(), R = ce(), O = Vl(() => i.surface), G = q(), W = q(!1), D = q(), v = q(!1);
    function y(a) {
      v.value = a.currentTarget.scrollTop > 0;
    }
    const V = Te(), _ = mt(), M = mt(), K = Jt(/* @__PURE__ */ new Map()), T = P(() => i.issue ? K.get(i.issue) : void 0), te = P(() => T.value?.saving ?? !1), H = P(() => T.value?.command.uncertain ?? !1), B = P(() => te.value || H.value), U = P(() => na(i.schema)), L = P(() => {
      const a = i.summaryItem;
      if (m.value?.item.id === i.issue) return m.value?.item;
      if (!a || a.id !== i.issue || ge(w.value)) return;
      const { id: c, key: r, type: A, state: Z, version: F, parent: Y } = a, E = { title: sa(a) };
      Object.hasOwn(a.values, "assignee") && (E.assignee = ut(a.values.assignee));
      const ie = Object.fromEntries(Object.keys(E).map((he) => [he, "visible"]));
      return { id: c, key: r, type: A, state: Z, version: F, parent: Y, values: E, value_states: ie };
    }), ae = P(() => U.value.item_types.find((a) => a.id === L.value?.type)), Ae = P(() => U.value.processes.find((a) => a.id === ae.value?.process)), re = P(() => Ae.value?.states.find((a) => a.id === L.value?.state)), ue = P(() => L.value ? oa(U.value, L.value) : []), Se = P(() => ue.value.filter((a) => m.value?.field_edit?.[a.code] === "editable")), ve = P(() => ue.value.filter((a) => ra(a) || re.value?.require?.includes(a.code))), Oe = P(() => ue.value.filter((a) => !ve.value.includes(a))), me = Ce(async (a) => {
      const c = i.issue;
      if (!c) return { rows: [] };
      const r = i.board.board_id, A = await i.work.boardRead(r, "list_links", { item: { id: c }, limit: 50, after: a });
      return { rows: await Ya(i.work, r, Za(U.value, r, c, A.links)), after: A.after };
    }, (a) => JSON.stringify([a.type, a.outward, a.board, a.item])), ye = P(() => _a(U.value, me.rows.value)), f = q();
    function d() {
      G.value?.hide(), f.value?.openLinkForm("blocks:inward");
    }
    const n = P(() => m.value ? ua(U.value, m.value, ye.value.map((a) => a.peer.key)) : []), N = P(() => ue.value.find((a) => a.code === "title") ?? ue.value.find((a) => a.code === "name")), ke = P(() => ue.value.find((a) => a.code === "description")), zt = P(() => ve.value.filter((a) => !["title", "name", "description"].includes(a.code))), le = ce(), de = P(() => i.board.access.write && m.value?.access.write === !0), Rt = P(() => i.summaryAssignee && ut(i.summaryItem?.values.assignee));
    function Ze(a) {
      const c = Rt.value, r = Ge(a);
      if (c && r?.id === c.id && r.kind === c.kind) return i.summaryAssignee;
    }
    const Pt = wt(() => [
      ...ue.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => L.value?.values[a.code]),
      ...L.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Ze(a))), Lt = (a) => Ze(a) ?? Pt(a), J = q(), At = P(() => U.value.fields.filter((a) => J.value?.fields.includes(a.code))), Ot = P(() => i.plannedMove?.operations.find((a) => a.op === "transition"));
    function Ye() {
      m.value = void 0, h.value = void 0, J.value = void 0, le.value = void 0;
    }
    function Qe(a) {
      ge(a) && (_(), M(), Ye(), S.value = !1, w.value = a, g("denied", a));
    }
    async function _e(a) {
      const c = M();
      if (p.value = void 0, h.value = void 0, !!a)
        try {
          const r = await vt(i.work, i.board.board_id, a);
          c() && (h.value = r.item);
        } catch (r) {
          c() && !ge(r) && (p.value = r);
        }
    }
    async function pe(a, c = !1, r) {
      const A = i.issue;
      if (!A) return;
      const Z = _();
      S.value = !0, w.value = void 0;
      try {
        const F = i.board.board_id, Y = i.board.access.write, ie = await ((c ? i.initialIssue?.(F, A, Y, a) : void 0) ?? vt(i.work, F, A, Y, a, r));
        if (!Z()) return;
        m.value = ie, me.load(), !ie.access.write && !H.value && (J.value = void 0, le.value = void 0), (a === void 0 || h.value?.id !== ie.item.parent) && _e(ie.item.parent);
        const he = Ot.value;
        if (he && he.item === A && !J.value) {
          const ot = gt(ie.transitions).find((qe) => qe.id === he.transition && qe.region === he.region);
          ot ? st(ot, i.plannedMove?.operations.map((qe) => ({ ...qe }))) : R.value = new Error("It cannot move to that status. Review the workflow and try again.");
        }
      } catch (F) {
        Z() && (w.value = F, Qe(F));
      } finally {
        Z() && (S.value = !1);
      }
    }
    b({
      openedItem: P(() => m.value?.item),
      refresh: (a) => {
        if (i.issue && !ge(w.value)) return pe(a);
      }
    });
    function It(a) {
      _(), M(), G.value?.hide(), Ye(), me.reset(), S.value = !1, p.value = void 0, w.value = void 0, R.value = T.value?.problem, a && (pe(i.sequence, !0), ze(() => {
        D.value?.focus({ preventScroll: !0 });
        const c = D.value?.parentElement;
        c && (c.scrollTop = 0);
      }));
    }
    be(
      [() => i.issue, () => i.sequence, () => i.board.access.write, () => i.plannedMove],
      ([a, c, r, A], [Z, F, Y, E]) => {
        a !== Z ? It(a) : a && (c !== F || r !== Y || A && A !== E) && pe(c);
      },
      { immediate: !0 }
    ), Xt(() => {
      _(), M();
    });
    function et(a, c) {
      B.value || g("open", a, c);
    }
    function tt(a, c) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), c && et(c));
    }
    function Dt(a) {
      tt(a, h.value?.id);
    }
    function at() {
      B.value || g("close");
    }
    function qt() {
      D.value?.focus({ preventScroll: !0 }), pe();
    }
    async function Mt() {
      const a = L.value;
      if (!a || B.value) return;
      R.value = void 0;
      let c;
      try {
        c = await Kl(i.work, i.board.board_id, a, o.value);
      } catch (A) {
        i.issue === a.id && (R.value = A);
        return;
      }
      await ka.confirm({
        header: "Delete " + o.value.one,
        message: c,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await fe([{ op: "delete", item: a.id }], () => g("close"));
    }
    let lt = !1;
    function Nt() {
      lt = W.value;
    }
    function Et(a) {
      a.defaultPrevented || B.value || (lt ? G.value?.hide() : J.value ? Ue() : at());
    }
    function Kt(a) {
      !L.value || !it(a) || B.value || J.value || le.value || (le.value = { field: a.code, item: L.value, value: L.value.values[a.code] }, R.value = void 0);
    }
    function it(a) {
      return de.value && Se.value.includes(a);
    }
    function Ie(a) {
      const c = le.value, r = c?.field === a.code;
      return {
        field: a,
        value: r ? c.value : L.value?.values[a.code],
        editable: it(a),
        editing: r,
        saving: B.value || !!J.value,
        board: i.board.board_id,
        work: i.work,
        name: Lt,
        onEdit: () => Kt(a),
        onInput: Bt,
        onCommit: Vt,
        onCancel: De
      };
    }
    function Bt(a) {
      le.value && (le.value = { ...le.value, value: a });
    }
    function De() {
      le.value = void 0, R.value = void 0;
    }
    async function Vt() {
      const a = le.value;
      if (!a || B.value) return;
      if (!Se.value.some((r) => r.code === a.field)) return De();
      const c = ca(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!c.values && !c.clear) return De();
      await fe([{ op: "set", item: a.item.id, expect_version: a.item.version, ...c }], De);
    }
    function Ue() {
      J.value = void 0, R.value = void 0, i.plannedMove && g("moveFinished");
    }
    function nt(a) {
      return [V, "transition", a.id, a.region].filter(Boolean).join("-");
    }
    function Ft(a) {
      G.value?.hide(), st(a);
    }
    function Tt() {
      G.value?.hide(), L.value && fe([{ op: "approve", item: L.value.id, visit: L.value.visit, decision: "approve" }]);
    }
    async function fe(a, c, r = !1) {
      if (!de.value || te.value || !L.value || H.value && !r) return !1;
      const A = L.value.id, Z = i.board.board_id, F = T.value ?? {
        command: new va((E) => ba(i.work, Z, E)),
        saving: !1,
        success: c,
        removes: a.some((E) => E.op === "delete")
      };
      K.set(A, { ...F, saving: !0 }), R.value = void 0;
      let Y;
      try {
        const E = await F.command.submit({ ops: a }), ie = E.seq ?? E.as_of;
        return i.issue === A && (F.success?.(), F.removes || await pe(ie, !1, E.token)), g("changed", ie, !1, E.token), !0;
      } catch (E) {
        return Y = E, i.issue === A && (R.value = E, ge(E) && (m.value && (m.value = { ...m.value, access: { ...m.value.access, write: !1 }, field_edit: void 0 }), await pe())), ge(E) && g("denied", E), !1;
      } finally {
        F.command.uncertain ? K.set(A, { ...F, saving: !1, problem: Y }) : K.delete(A);
      }
    }
    async function Ut() {
      H.value && await fe([], void 0, !0);
    }
    function st(a, c) {
      if (!m.value || !de.value || B.value) return;
      const r = ma(U.value, m.value, a.id, a.region);
      if (!r) return;
      const A = m.value.item, [Z, ...F] = c ?? [{ op: "transition", item: A.id, transition: a.id, region: a.region }], Y = [{ ...Z, expect_version: A.version }, ...F];
      !r.length && !c ? fe(Y) : J.value = { fields: r.map((E) => E.code), values: {}, operations: Y };
    }
    function jt() {
      const a = J.value;
      if (!a || !de.value || B.value || a.fields.some((A) => !fa(a.values[A]))) return;
      const [c, ...r] = a.operations;
      fe([{ ...c, values: a.values }, ...r], Ue);
    }
    return (a, c) => t.issue ? (l(), s("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": t.fullPage || void 0,
      style: Zt({ "--kanban-issue-width": e(O).width.value + "px" }),
      role: t.fullPage ? "region" : "dialog",
      "aria-labelledby": e(V) + "-identity",
      onKeydownCapture: Ke(Nt, ["esc"]),
      onKeydown: Ke(Et, ["esc"])
    }, [
      t.fullPage ? k("", !0) : (l(), s("div", {
        key: 0,
        class: "kanban-issue-resizer",
        role: "separator",
        tabindex: "0",
        "aria-label": e(o).One + " panel width",
        "aria-orientation": "vertical",
        "aria-controls": e(V) + "-panel",
        "aria-valuemin": e(O).minimum,
        "aria-valuemax": e(O).available.value,
        "aria-valuenow": e(O).width.value,
        onPointerdown: c[0] || (c[0] = //@ts-ignore
        (...r) => e(O).start && e(O).start(...r)),
        onPointermove: c[1] || (c[1] = //@ts-ignore
        (...r) => e(O).move && e(O).move(...r)),
        onPointerup: c[2] || (c[2] = //@ts-ignore
        (...r) => e(O).stop && e(O).stop(...r)),
        onPointercancel: c[3] || (c[3] = //@ts-ignore
        (...r) => e(O).stop && e(O).stop(...r)),
        onLostpointercapture: c[4] || (c[4] = //@ts-ignore
        (...r) => e(O).stop && e(O).stop(...r)),
        onKeydown: c[5] || (c[5] = //@ts-ignore
        (...r) => e(O).key && e(O).key(...r))
      }, null, 40, Tl)),
      C("div", {
        id: e(V) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": v.value || void 0,
        onScrollPassive: y
      }, [
        C("header", jl, [
          L.value ? (l(), I(da, {
            key: 0,
            type: L.value.type,
            label: ae.value?.title
          }, null, 8, ["type", "label"])) : k("", !0),
          C("div", {
            id: e(V) + "-identity",
            ref_key: "header",
            ref: D,
            class: "kx-drawer-title kanban-issue-identity",
            tabindex: "-1"
          }, [
            C("span", null, $(L.value?.key ?? e(o).One + " details"), 1)
          ], 8, Wl),
          ae.value ? (l(), s("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: ae.value.title
          }, $(ae.value.title), 9, Hl)) : k("", !0),
          C("div", Gl, [
            L.value ? (l(), I(e(z), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": t.fullPage ? "Open side panel" : "Open full page",
              title: t.fullPage ? "Open side panel" : "Open full page",
              disabled: B.value,
              onClick: c[6] || (c[6] = (r) => g("fullPage", !t.fullPage))
            }, {
              icon: X(() => [
                x(e(ee), {
                  icon: t.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : k("", !0),
            L.value ? (l(), I(e(z), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: t.copyStatus || "Copy link",
              onClick: c[7] || (c[7] = (r) => g("copy"))
            }, {
              icon: X(() => [
                x(e(ee), {
                  icon: t.copyStatus?.endsWith(" link copied.") ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : k("", !0),
            m.value?.access.delete ? (l(), I(e(z), {
              key: 2,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Delete " + e(o).one,
              title: "Delete " + e(o).one,
              disabled: B.value,
              onClick: Mt
            }, {
              icon: X(() => [
                x(e(ee), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : k("", !0),
            x(e(z), {
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Close " + e(o).one + " details",
              title: "Close " + e(o).one + " details",
              disabled: B.value,
              onClick: at
            }, {
              icon: X(() => [
                x(e(ee), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])
          ])
        ]),
        C("div", Jl, [
          w.value ? (l(), s("div", Xl, [
            ne($(e(oe)(w.value, U.value).message) + " ", 1),
            x(e(z), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry",
              onClick: qt
            })
          ])) : k("", !0),
          S.value && !L.value ? (l(), I(dt, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : k("", !0),
          L.value ? (l(), s(j, { key: 2 }, [
            L.value.parent ? (l(), s("nav", Zl, [
              x(e(ee), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              h.value ? (l(), s("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Ve) + "/" + e(Fe)(t.board.board_id, h.value.id),
                "aria-disabled": B.value || void 0,
                onClick: Dt
              }, $(h.value.key) + " · " + $(e(se)(h.value)), 9, Yl)) : p.value ? (l(), s(j, { key: 1 }, [
                c[12] || (c[12] = C("span", null, "The parent could not be loaded.", -1)),
                x(e(z), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: c[8] || (c[8] = (r) => _e(L.value.parent))
                })
              ], 64)) : (l(), s("span", Ql, "Loading parent issue…"))
            ])) : k("", !0),
            N.value ? (l(), I(Me, je({ key: 1 }, Ie(N.value), {
              heading: e(se)(L.value)
            }), null, 16, ["heading"])) : (l(), s("h2", _l, $(e(se)(L.value)), 1)),
            R.value ? (l(), s("div", ei, [
              ne($(e(oe)(R.value, U.value).message) + " ", 1),
              e(oe)(R.value, U.value).code ? (l(), s("small", ti, $(e(oe)(R.value, U.value).code), 1)) : k("", !0),
              H.value ? (l(), I(e(z), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: te.value,
                onClick: Ut
              }, null, 8, ["loading"])) : k("", !0)
            ])) : k("", !0),
            ye.value.length ? (l(), s("div", ai, [
              x(e(ee), {
                icon: "tabler:ban",
                "aria-hidden": "true"
              }),
              c[13] || (c[13] = C("span", null, "Blocked by", -1)),
              C("ul", null, [
                (l(!0), s(j, null, Q(ye.value, (r) => (l(), s("li", {
                  key: r.item
                }, [
                  C("a", {
                    class: "kanban-issue-link",
                    href: e(Ve) + "/" + e(Fe)(r.board, r.item),
                    title: e(se)(r.peer),
                    onClick: (A) => tt(A, r.item)
                  }, $(r.peer.key) + " · " + $(e(se)(r.peer)), 9, li),
                  C("small", null, $(e($e)(U.value, r.peer)), 1)
                ]))), 128))
              ])
            ])) : k("", !0),
            C("dl", ii, [
              C("div", null, [
                c[14] || (c[14] = C("dt", { class: "kx-head-sub" }, "Status", -1)),
                C("dd", null, [
                  de.value && (n.value.length || L.value.gate?.can_approve) ? (l(), s("div", ni, [
                    x(e(z), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e($e)(U.value, L.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": W.value,
                      disabled: B.value || !!J.value,
                      onClick: c[9] || (c[9] = Le((r) => G.value?.toggle(r), ["stop"]))
                    }, {
                      default: X(() => [
                        C("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(ct)(re.value),
                          "aria-hidden": "true"
                        }, null, 8, si),
                        C("span", null, $(e($e)(U.value, L.value)), 1),
                        x(e(ee), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    x(e(ha), {
                      ref_key: "statusPopover",
                      ref: G,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: c[10] || (c[10] = (r) => W.value = !0),
                      onHide: c[11] || (c[11] = (r) => W.value = !1)
                    }, {
                      default: X(() => [
                        C("ul", oi, [
                          (l(!0), s(j, null, Q(n.value, ({ edge: r, reason: A, needsBlocker: Z }, F) => (l(), s("li", {
                            key: r.id + ":" + (r.region ?? "")
                          }, [
                            x(e(z), {
                              type: "button",
                              text: "",
                              severity: "secondary",
                              size: "small",
                              label: r.name,
                              autofocus: F === 0,
                              "aria-disabled": A ? !0 : void 0,
                              "aria-describedby": A ? nt(r) : void 0,
                              onClick: (Y) => !A && Ft(r)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            A ? (l(), s("small", {
                              key: 0,
                              id: nt(r)
                            }, $(A), 9, ri)) : k("", !0),
                            Z ? (l(), I(e(z), {
                              key: 1,
                              type: "button",
                              text: "",
                              size: "small",
                              label: "Link what blocks it",
                              onClick: d
                            })) : k("", !0)
                          ]))), 128))
                        ]),
                        L.value.gate?.can_approve ? (l(), I(e(z), {
                          key: 0,
                          type: "button",
                          text: "",
                          severity: "secondary",
                          size: "small",
                          label: "Approve",
                          onClick: Tt
                        })) : k("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (l(), I(ga, {
                    key: 1,
                    label: e($e)(U.value, L.value),
                    tone: e(ct)(re.value)
                  }, null, 8, ["label", "tone"])),
                  L.value.gate ? (l(), s("small", ui, [
                    ne($(L.value.gate.approvals.filter((r) => r.decision === "approve").length) + " approvals", 1),
                    re.value?.release_when?.approvals ? (l(), s("span", di, " of " + $(re.value.release_when.approvals.min) + " required", 1)) : k("", !0)
                  ])) : k("", !0)
                ])
              ]),
              (l(!0), s(j, null, Q(zt.value, (r) => (l(), s("div", {
                key: r.code
              }, [
                C("dt", ci, $(r.title), 1),
                C("dd", null, [
                  x(Me, je({ ref_for: !0 }, Ie(r)), null, 16)
                ])
              ]))), 128))
            ]),
            S.value && !m.value ? (l(), I(dt, {
              key: 5,
              variant: "issue",
              label: "Loading " + e(o).one + " details…"
            }, null, 8, ["label"])) : k("", !0),
            J.value ? (l(), s("form", {
              key: 6,
              class: "kanban-issue-edit",
              onSubmit: Le(jt, ["prevent"])
            }, [
              c[15] || (c[15] = C("h3", null, "Confirm status change", -1)),
              (l(!0), s(j, null, Q(At.value, (r) => (l(), I($t, {
                key: r.code,
                modelValue: J.value.values[r.code],
                "onUpdate:modelValue": (A) => J.value.values[r.code] = A,
                field: r,
                work: t.work,
                board: t.board.board_id,
                required: "",
                disabled: B.value || !de.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              C("div", vi, [
                x(e(z), {
                  type: "button",
                  label: "Cancel",
                  severity: "secondary",
                  text: "",
                  size: "small",
                  disabled: B.value,
                  onClick: Ue
                }, null, 8, ["disabled"]),
                x(e(z), {
                  type: "submit",
                  label: "Confirm move",
                  size: "small",
                  loading: te.value,
                  disabled: !de.value || H.value
                }, null, 8, ["loading", "disabled"])
              ])
            ], 32)) : k("", !0),
            Oe.value.length ? (l(), I(pa, {
              key: 7,
              label: "More fields"
            }, {
              default: X(() => [
                C("dl", mi, [
                  (l(!0), s(j, null, Q(Oe.value, (r) => (l(), s("div", {
                    key: r.code
                  }, [
                    C("dt", fi, $(r.title), 1),
                    C("dd", null, [
                      x(Me, je({ ref_for: !0 }, Ie(r)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : k("", !0),
            ke.value ? (l(), s("section", bi, [
              C("h3", yi, $(ke.value.title), 1),
              x(Me, Yt(Qt(Ie(ke.value))), null, 16)
            ])) : k("", !0),
            m.value ? (l(), I(El, {
              key: 9,
              ref_key: "streams",
              ref: f,
              links: e(me),
              item: m.value.item,
              schema: U.value,
              board: t.board.board_id,
              work: t.work,
              writable: de.value,
              locked: B.value || !!J.value,
              sequence: t.sequence,
              submit: fe,
              onOpen: et,
              onDenied: Qe
            }, null, 8, ["links", "item", "schema", "board", "work", "writable", "locked", "sequence"])) : k("", !0),
            m.value ? _t(a.$slots, "extensions", {
              issue: m.value.item
            }, void 0, void 0, 10) : k("", !0)
          ], 64)) : k("", !0)
        ])
      ], 40, Ul)
    ], 44, Fl)) : k("", !0);
  }
});
export {
  Pi as default
};
