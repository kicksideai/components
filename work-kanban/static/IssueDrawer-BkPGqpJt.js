import { defineComponent as Ce, ref as M, computed as P, openBlock as l, createElementBlock as s, Fragment as j, renderList as _, createBlock as I, unref as e, withCtx as Y, createElementVNode as x, toDisplayString as $, createCommentVNode as y, watch as be, nextTick as ze, withKeys as Ke, createVNode as C, isRef as ot, createTextVNode as ne, useId as He, onMounted as Wt, withModifiers as Ae, createSlots as Ht, shallowRef as ce, normalizeClass as rt, shallowReactive as Gt, onScopeDispose as Jt, normalizeStyle as Xt, mergeProps as Ue, normalizeProps as Zt, guardReactiveProps as Yt, renderSlot as Qt } from "vue";
import { e as We, _ as ht, g as _t, r as ea, a as xe, b as oe, i as Be, w as gt, q as Ge, u as Je, t as se, h as ta, j as wt, k as aa, l as la, m as Ve, n as Fe, s as $e, c as ia, o as ge, v as na, x as ut, y as sa, z as oa, A as ra, B as ua, C as dt, D as ct, E as vt, F as da, K as ca, G as va, p as ma, d as fa, H as mt } from "./kanban-page-B081xNnL.js";
import { Icon as Q } from "@iconify/vue";
import { api as ba, host as ya } from "@wippy-fe/proxy";
import { _ as ka } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import R from "primevue/button";
import pa from "primevue/popover";
import { d as ha, _ as ga } from "./date-CsTbeVRO.js";
import { _ as $t, a as xt, e as Ne, r as Re, b as ft } from "./FieldControl.vue_vue_type_script_setup_true_lang-B0tUK8oj.js";
import Ct from "primevue/tag";
import bt from "primevue/select";
const wa = {
  key: 0,
  class: "issue-field-values"
}, $a = { dir: "auto" }, xa = {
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
    const b = t, u = M(!1), o = P(() => Array.isArray(b.value) ? b.value.slice(0, u.value ? void 0 : 4) : []), i = P(() => b.marks && !Array.isArray(b.value) ? We(b.value) : void 0), h = P(() => Array.isArray(b.value) ? b.value.length - 4 : 0);
    function m(g) {
      if (g == null || g === "") return "—";
      const S = We(g);
      if (S) return b.name?.(S) ?? (S.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof g == "object") return "Referenced item";
      if (typeof g == "boolean") return g ? "Yes" : "No";
      const k = b.field?.options?.find((p) => p.id === g);
      return k ? k.label ?? k.id : b.field?.form === "time" && typeof g == "string" ? ha(g) : String(g);
    }
    return (g, S) => Array.isArray(t.value) && t.value.length ? (l(), s("span", wa, [
      (l(!0), s(j, null, _(o.value, (k, p) => (l(), I(e(Ct), {
        key: p,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: Y(() => [
          x("span", $a, $(m(k)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      h.value > 0 ? (l(), I(e(R), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: u.value ? "Show fewer" : "Show " + h.value + " more",
        "aria-label": (u.value ? "Show fewer " : "Show " + h.value + " more ") + (t.field?.title ?? "values"),
        "aria-expanded": u.value,
        onClick: S[0] || (S[0] = (k) => u.value = !u.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : y("", !0)
    ])) : i.value ? (l(), I(ht, {
      key: 1,
      id: i.value.id,
      name: m(i.value),
      text: ""
    }, null, 8, ["id", "name"])) : t.marks && t.field?.code === "priority" && typeof t.value == "string" && t.value ? (l(), I(_t, {
      key: 2,
      priority: t.value,
      label: m(t.value),
      text: ""
    }, null, 8, ["priority", "label"])) : (l(), s("span", xa, $(m(Array.isArray(t.value) ? void 0 : t.value)), 1));
  }
}), Ca = {
  key: 0,
  class: "kanban-issue-form-actions"
}, Sa = {
  key: 1,
  class: "kanban-rich-field"
}, za = ["aria-disabled"], Ra = {
  key: 2,
  class: "kanban-rich-empty"
}, Pa = ["aria-label", "title", "aria-disabled"], Aa = {
  key: 2,
  class: "kanban-issue-title"
}, La = {
  class: "kx-title",
  dir: "auto"
}, Oa = ["aria-label", "title", "aria-disabled"], Ia = { key: 3 }, qa = ["aria-label", "aria-disabled"], Ma = {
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
  setup(t, { emit: b }) {
    const u = t, o = b, i = M(), h = M(), m = M(), g = P(() => Array.isArray(u.value) && u.value.length > 4), S = P(() => ea.includes(u.field.code)), k = P(() => typeof u.value == "string" ? u.value : "");
    let p = !1;
    be(() => u.editing, async (z) => {
      await ze(), z ? m.value?.focus() : p && h.value?.focus({ preventScroll: !0 }), p = !1;
    });
    function q(z) {
      z.relatedTarget instanceof Node && i.value?.contains(z.relatedTarget) || ze(() => {
        u.editing && o("commit");
      });
    }
    function O(z) {
      u.saving || (z.preventDefault(), z.stopPropagation(), p = !0, o("cancel"));
    }
    function H(z) {
      u.saving || z.shiftKey || z.isComposing || !(z.target instanceof Element) || z.target.closest("button, wc-principal-picker") || S.value && !z.metaKey && !z.ctrlKey || (z.target instanceof HTMLTextAreaElement && z.preventDefault(), ze(() => {
        i.value?.querySelector('[aria-expanded="true"]') || F();
      }));
    }
    function F() {
      u.editing && (p = !0, o("commit"));
    }
    return (z, v) => t.editing ? (l(), s("div", {
      key: 0,
      ref_key: "editor",
      ref: i,
      class: "kanban-inline-editor",
      onFocusout: q,
      onKeydownCapture: Ke(O, ["esc"]),
      onKeydown: Ke(H, ["enter"])
    }, [
      C($t, {
        ref_key: "control",
        ref: m,
        field: t.field,
        "model-value": t.value,
        board: t.board,
        work: t.work,
        inline: "",
        disabled: t.saving,
        "onUpdate:modelValue": v[0] || (v[0] = (w) => o("input", w)),
        onChosen: v[1] || (v[1] = (w) => ze(F))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      S.value ? (l(), s("div", Ca, [
        C(e(R), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: t.saving,
          onClick: v[2] || (v[2] = (w) => {
            ot(p) ? p.value = !0 : p = !0, o("cancel");
          })
        }, null, 8, ["disabled"]),
        C(e(R), {
          type: "button",
          label: "Save",
          size: "small",
          loading: t.saving,
          onClick: v[3] || (v[3] = (w) => {
            ot(p) ? p.value = !0 : p = !0, o("commit");
          })
        }, null, 8, ["loading"])
      ])) : y("", !0)
    ], 544)) : S.value && t.heading === void 0 ? (l(), s("div", Sa, [
      k.value ? (l(), I(xt, {
        key: 0,
        source: k.value,
        collapsible: t.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : t.editable ? (l(), s("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": t.saving || void 0,
        onClick: v[4] || (v[4] = (w) => !t.saving && o("edit"))
      }, "Add " + $(t.field.title.toLowerCase()) + "…", 9, za)) : (l(), s("p", Ra, "No " + $(t.field.title.toLowerCase()) + ".", 1)),
      t.editable && k.value ? (l(), s("button", {
        key: 3,
        ref_key: "trigger",
        ref: h,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: v[5] || (v[5] = (w) => !t.saving && o("edit"))
      }, [
        C(e(Q), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Pa)) : y("", !0)
    ])) : t.heading !== void 0 ? (l(), s("div", Aa, [
      x("h2", La, $(t.heading), 1),
      t.editable ? (l(), s("button", {
        key: 0,
        ref_key: "trigger",
        ref: h,
        type: "button",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: v[6] || (v[6] = (w) => !t.saving && o("edit"))
      }, [
        C(e(Q), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Oa)) : y("", !0)
    ])) : (l(), s("div", Ia, [
      t.editable && g.value ? (l(), I(Pe, {
        key: 0,
        field: t.field,
        value: t.value,
        name: t.name
      }, null, 8, ["field", "value", "name"])) : y("", !0),
      t.editable ? (l(), s("button", {
        key: 1,
        ref_key: "trigger",
        ref: h,
        type: "button",
        class: "kanban-inline-value kx-focus-outline",
        "aria-label": "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: v[7] || (v[7] = (w) => !t.saving && o("edit"))
      }, [
        g.value ? (l(), I(e(Q), {
          key: 0,
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })) : (l(), I(Pe, {
          key: 1,
          field: t.field,
          value: t.value,
          name: t.name,
          marks: ""
        }, null, 8, ["field", "value", "name"]))
      ], 8, qa)) : (l(), s("span", Ma, [
        C(Pe, {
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
async function Da() {
  const { data: t } = await ba.get("/api/v1/user/me");
  return t.user?.id;
}
function St() {
  const t = Ee ?? Da();
  return Ee = t, t.catch(() => {
    Ee === t && (Ee = void 0);
  }), t;
}
const Ea = {
  passed: { label: "Passed", severity: "success" },
  failed: { label: "Failed", severity: "danger" },
  canceled: { label: "Canceled", severity: "secondary" }
};
function yt(t) {
  return t.outcome ? Ea[t.outcome] ?? { label: t.outcome.replace(/_/g, " "), severity: "secondary" } : t.retry_at ? { label: "Retry scheduled", severity: "warn" } : { label: "Running", severity: "info" };
}
function Na(t) {
  if (typeof t == "string")
    try {
      const b = new URL(t);
      return b.protocol === "https:" || b.protocol === "http:" ? b.href : void 0;
    } catch {
      return;
    }
}
function Ka(t, b) {
  const u = b.find((i) => i.code === t)?.title;
  if (u) return u;
  const o = t.replace(/[_-]+/g, " ").trim();
  return o ? o[0].toUpperCase() + o.slice(1) : t;
}
function kt(t, b = []) {
  return Object.entries(t.outputs ?? {}).map(([u, o]) => ({
    key: Ka(u, b),
    text: typeof o == "string" ? o : JSON.stringify(o),
    href: Na(o)
  }));
}
function Ba(t, b) {
  const u = t.item_types.find((o) => o.id === b)?.process;
  return t.processes.some((o) => o.id === u && o.states.some((i) => i.kind === "automated"));
}
const Va = { class: "issue-runs" }, Fa = {
  key: 0,
  role: "status",
  class: "kanban-issue-pending"
}, Ta = {
  key: 1,
  role: "alert"
}, Ua = {
  key: 2,
  class: "kanban-rich-empty"
}, ja = {
  key: 3,
  class: "issue-stream-list issue-run-list"
}, Wa = { class: "issue-run-head" }, Ha = ["title"], Ga = ["datetime", "title"], Ja = {
  key: 0,
  class: "issue-run-outputs"
}, Xa = ["title"], Za = ["href"], Ya = /* @__PURE__ */ Ce({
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
    const u = t, o = b, i = M(Date.now()), h = xe(async (g) => {
      const S = await u.work.boardRead(
        u.board,
        "list_stage_runs",
        { item: { id: u.item.id }, limit: Be, after: g }
      );
      return { rows: gt(S.stage_runs), after: S.after };
    }, (g) => g.visit + ":" + g.attempt, (g) => o("denied", g)), m = P(() => new Map(u.schema.processes.flatMap((g) => g.states.map((S) => [S.id, S.name]))));
    return be([() => u.item.id, () => u.sequence], ([g], [S]) => {
      i.value = Date.now(), g !== S && h.reset(), h.load();
    }, { immediate: !0 }), (g, S) => (l(), s("div", Va, [
      e(h).pending.value && !e(h).loaded.value ? (l(), s("p", Fa, "Loading runs…")) : y("", !0),
      e(h).error.value ? (l(), s("div", Ta, [
        ne($(e(oe)(e(h).error.value).message) + " ", 1),
        C(e(R), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: S[0] || (S[0] = (k) => e(h).retry())
        })
      ])) : e(h).loaded.value && !e(h).rows.value.length ? (l(), s("p", Ua, "No runs yet.")) : y("", !0),
      e(h).rows.value.length ? (l(), s("ol", ja, [
        (l(!0), s(j, null, _(e(h).rows.value, (k) => (l(), s("li", {
          key: k.visit + ":" + k.attempt,
          class: "issue-run"
        }, [
          x("div", Wa, [
            x("span", {
              class: "issue-run-title",
              title: (m.value.get(k.state) ?? k.state) + ", attempt " + k.attempt
            }, $(m.value.get(k.state) ?? k.state) + " · Attempt " + $(k.attempt), 9, Ha),
            C(e(Ct), {
              value: e(yt)(k).label,
              severity: e(yt)(k).severity
            }, null, 8, ["value", "severity"]),
            x("time", {
              datetime: k.finished_at ?? k.started_at,
              title: e(Ne)(k.finished_at ?? k.started_at)
            }, $(e(Re)(k.finished_at ?? k.started_at, i.value)), 9, Ga)
          ]),
          e(kt)(k, t.schema.fields).length ? (l(), s("dl", Ja, [
            (l(!0), s(j, null, _(e(kt)(k, t.schema.fields), (p) => (l(), s(j, {
              key: p.key
            }, [
              x("dt", null, $(p.key), 1),
              x("dd", {
                title: p.text
              }, [
                p.href ? (l(), s("a", {
                  key: 0,
                  href: p.href,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, $(p.text), 9, Za)) : (l(), s(j, { key: 1 }, [
                  ne($(p.text), 1)
                ], 64))
              ], 8, Xa)
            ], 64))), 128))
          ])) : y("", !0)
        ]))), 128))
      ])) : y("", !0),
      e(h).after.value ? (l(), I(e(R), {
        key: 4,
        text: "",
        label: "Load more runs",
        size: "small",
        loading: e(h).pending.value,
        onClick: S[1] || (S[1] = (k) => e(h).load(!0))
      }, null, 8, ["loading"])) : y("", !0)
    ]));
  }
});
function Qa(t, b, u, o) {
  return o.map((i) => {
    const h = "item" in i.source && i.source.board === b && i.source.item === u, m = t.relation_types.find((S) => S.id === i.type), g = h ? i.target : i.source;
    return {
      type: i.type,
      outward: h,
      label: (h ? m?.outward : m?.inward) ?? i.type,
      ..."item" in g ? { item: g.item, board: g.board } : {}
    };
  });
}
async function _a(t, b, u) {
  const o = [...new Set(u.filter((m) => m.item && m.board === b).map((m) => m.item))];
  if (!o.length) return u;
  const i = await Ge(t, b, { where: { field: "id", op: "in", value: o }, limit: o.length }), h = new Map(i.rows.map((m) => [m.id, m]));
  return u.map((m) => m.item && m.board === b ? { ...m, peer: h.get(m.item) } : m);
}
function el(t, b) {
  const u = t.processes.find((i) => i.id === t.item_types.find((h) => h.id === b.type)?.process);
  return (typeof b.state == "string" ? [b.state] : Object.values(b.state)).some((i) => !["completed", "canceled"].includes(u?.states.find((h) => h.id === i)?.category ?? ""));
}
function tl(t, b) {
  return b.filter((u) => u.type === "blocks" && !u.outward && u.peer && el(t, u.peer));
}
function al(t) {
  return t.relation_types.flatMap(({ id: b, outward: u, inward: o, symmetric: i }) => [
    ...i ? [] : [{ id: b + ":inward", type: b, outward: !1, label: o }],
    { id: b + ":outward", type: b, outward: !0, label: u }
  ]);
}
function ll(t, b, u) {
  const [o, i] = b.outward ? [t, u] : [u, t];
  return { op: "link", item: o, type: b.type, target: { item: i } };
}
function pt(t, b, u) {
  if (u.item) {
    if (u.outward) return { op: "unlink", item: b, type: u.type, target: { item: u.item, board: u.board } };
    if (u.board === t) return { op: "unlink", item: u.item, type: u.type, target: { item: b } };
  }
}
const il = ["aria-label"], nl = { class: "issue-link-actions" }, sl = /* @__PURE__ */ Ce({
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
    const u = Je(), o = t, i = b, h = He(), m = P(() => al(o.schema)), g = M(o.relation ?? m.value[0]?.id), S = P(() => m.value.find((z) => z.id === g.value)), k = M(), p = xe((z) => Ge(o.work, o.board, {
      order: [{ field: "rank", dir: "asc" }],
      limit: Be,
      after: z
    }), (z) => z.id), q = M(), O = P(() => {
      const z = new Set(o.linked.filter((w) => w.type === S.value?.type && w.outward === S.value.outward).map((w) => w.item));
      return (q.value && !p.rows.value.some((w) => w.id === q.value.id) ? [q.value, ...p.rows.value] : p.rows.value).filter((w) => w.id !== o.item && !z.has(w.id)).map((w) => ({ id: w.id, label: w.key + " " + se(w) }));
    });
    be(O, (z) => {
      k.value && !z.some((v) => v.id === k.value) && (k.value = void 0);
    }), Wt(() => {
      p.load();
    });
    async function H(z) {
      const v = z.trim().toUpperCase();
      !/^[A-Z][A-Z0-9]*-\d+$/.test(v) || p.rows.value.some((w) => w.key === v) || (q.value = await ta(o.work, o.board, v).then((w) => w.item, () => {
      }));
    }
    function F() {
      S.value && k.value && !o.locked && i("link", ll(o.item, S.value, k.value));
    }
    return (z, v) => (l(), s("form", {
      class: "issue-link-form",
      "aria-label": "Link " + e(u).a,
      onSubmit: Ae(F, ["prevent"])
    }, [
      C(e(bt), {
        modelValue: g.value,
        "onUpdate:modelValue": v[0] || (v[0] = (w) => g.value = w),
        "input-id": e(h) + "-relation",
        "aria-label": "Relationship",
        options: m.value,
        "option-label": "label",
        "option-value": "id",
        size: "small",
        disabled: t.locked,
        class: "issue-field-select"
      }, null, 8, ["modelValue", "input-id", "options", "disabled"]),
      C(e(bt), {
        modelValue: k.value,
        "onUpdate:modelValue": v[2] || (v[2] = (w) => k.value = w),
        "input-id": e(h) + "-issue",
        "aria-label": e(u).One,
        options: O.value,
        "option-label": "label",
        "option-value": "id",
        filter: "",
        size: "small",
        placeholder: "Choose " + e(u).a,
        "filter-placeholder": "Title or key",
        loading: e(p).pending.value,
        disabled: t.locked,
        class: "issue-field-select",
        "empty-message": "No other " + e(u).many,
        "empty-filter-message": "No match. Type a full key to find any other.",
        onFilter: v[3] || (v[3] = (w) => H(w.value))
      }, Ht({ _: 2 }, [
        e(p).after.value || e(p).error.value ? {
          name: "footer",
          fn: Y(() => [
            C(e(R), {
              type: "button",
              size: "small",
              text: "",
              loading: e(p).pending.value,
              label: e(p).error.value ? e(oe)(e(p).error.value).message + " Retry" : "Load more " + e(u).many,
              onClick: v[1] || (v[1] = Ae((w) => e(p).error.value ? e(p).retry() : e(p).load(!0), ["stop"]))
            }, null, 8, ["loading", "label"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["modelValue", "input-id", "aria-label", "options", "placeholder", "loading", "disabled", "empty-message"]),
      x("div", nl, [
        C(e(R), {
          type: "button",
          label: "Cancel",
          size: "small",
          text: "",
          severity: "secondary",
          disabled: t.locked,
          onClick: v[4] || (v[4] = (w) => i("cancel"))
        }, null, 8, ["disabled"]),
        C(e(R), {
          type: "submit",
          label: "Link",
          size: "small",
          disabled: t.locked || !k.value || !S.value
        }, null, 8, ["disabled"])
      ])
    ], 40, il));
  }
}), ol = ["aria-label"], rl = ["id"], ul = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, dl = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, cl = {
  key: 2,
  role: "alert"
}, vl = {
  key: 3,
  role: "alert"
}, ml = {
  key: 4,
  class: "kanban-rich-empty"
}, fl = {
  key: 5,
  class: "issue-timeline"
}, bl = { class: "issue-comment-card" }, yl = { class: "issue-comment-head" }, kl = ["datetime", "title"], pl = ["title"], hl = {
  key: 1,
  class: "issue-comment-actions"
}, gl = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, wl = { class: "issue-event-text" }, $l = ["datetime", "title"], xl = ["id"], Cl = {
  key: 0,
  role: "status"
}, Sl = {
  key: 1,
  role: "alert"
}, zl = { key: 2 }, Rl = {
  key: 3,
  class: "issue-stream-list"
}, Pl = ["href", "onClick"], Al = { class: "issue-section-head" }, Ll = {
  key: 6,
  role: "status"
}, Ol = {
  key: 7,
  role: "alert"
}, Il = { key: 8 }, ql = {
  key: 9,
  class: "issue-stream-list"
}, Ml = { class: "issue-link-relation" }, Dl = ["href", "title", "aria-label", "onClick"], El = {
  key: 1,
  class: "issue-link-hidden"
}, Nl = { key: 2 }, Kl = ["id"], Bl = /* @__PURE__ */ Ce({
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
    const o = Je(), i = t, h = u, m = He(), g = P(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...Ba(i.schema, i.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), S = M("activity"), k = M(), p = M(""), q = ce([]), O = M("all"), H = M(), F = M(), z = M(""), v = ce([]), w = M(Date.now());
    St().then((f) => {
      H.value = f;
    }, () => {
    });
    const J = () => ({ item: { id: i.item.id }, limit: Be }), ee = (f) => h("denied", f), D = xe(async (f) => {
      const d = await i.work.boardRead(i.board, "list_comments", { ...J(), after: f });
      return { rows: d.comments, after: d.after };
    }, (f) => f.id, ee), K = xe(async (f) => {
      const d = await i.work.boardRead(i.board, "list_history", { ...J(), before: f });
      return { rows: d.entries, after: d.next };
    }, (f) => f.seq + ":" + f.n, ee), T = xe((f) => Ge(i.work, i.board, {
      where: { field: "parent", op: "eq", value: i.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Be,
      after: f
    }), (f) => f.id, ee), te = wt(() => [
      ...D.rows.value.map((f) => f.author),
      ...K.rows.value.map((f) => f.actor)
    ]), W = P(() => i.links), B = P(() => W.value.rows.value);
    function U(f) {
      ae("relationships"), k.value = f ?? "";
    }
    b({ openLinkForm: U });
    function A(f) {
      const d = pt(i.board, i.item.id, f);
      d && i.submit([d]);
    }
    function ae(f, d = !1) {
      S.value = f;
      const n = (E) => {
        (d || !E.loaded.value && !E.pending.value) && E.load();
      };
      f === "activity" && (n(D), n(K)), f === "relationships" && n(T);
    }
    be(() => i.item.id, () => {
      for (const f of [D, K, T]) f.reset();
      k.value = void 0, p.value = "", q.value = [], F.value = void 0, ae("activity");
    }, { immediate: !0 }), be(() => i.sequence, () => {
      w.value = Date.now(), ae(S.value, !0);
    });
    async function Le() {
      const f = p.value.trim();
      if (i.locked || !i.writable || !f) return;
      const d = f.includes("@") ? q.value : [];
      await i.submit([{ op: "comment", item: i.item.id, body: f, ...d.length ? { mentions: d } : {} }], () => {
        p.value = "", q.value = [], D.load();
      });
    }
    const re = P(() => {
      const f = [];
      if (O.value !== "history")
        for (const d of D.rows.value) f.push({ kind: "comment", at: d.created_at, key: "c" + d.id, comment: d });
      if (O.value !== "comments")
        for (const d of aa(i.schema, i.item, K.rows.value))
          f.push({ kind: "history", at: d.entry.at, key: "h" + d.entry.seq + ":" + d.entry.n, ...d });
      return f.sort((d, n) => d.at.localeCompare(n.at));
    });
    function ue(f) {
      F.value = f.id, z.value = f.body, v.value = f.mentions ?? [];
    }
    async function Se(f) {
      const d = z.value.trim();
      i.locked || !d || await i.submit([{ op: "comment", item: i.item.id, comment: f.id, body: d, mentions: v.value }], () => {
        F.value = void 0, D.load();
      });
    }
    const ve = M();
    async function Oe(f) {
      i.locked || await i.submit([{ op: "comment", item: i.item.id, comment: f.id, delete: !0 }], () => {
        ve.value = void 0, D.load();
      });
    }
    function me(f, d, n = i.board) {
      f.ctrlKey || f.metaKey || f.shiftKey || f.altKey || (f.preventDefault(), i.locked || h("open", d, n));
    }
    function ye({ entry: f, field: d }) {
      return f.kind === "state" ? "Changed status" : f.field ? "Changed " + (d?.title ?? f.field) : f.kind === "approval.recorded" ? "Recorded an approval" : f.kind === "created" ? "Created the " + o.value.one : f.kind.replace(/[._]/g, " ");
    }
    return (f, d) => (l(), s("section", {
      class: "issue-streams",
      "aria-label": e(o).One + " activity"
    }, [
      C(la, {
        value: S.value,
        label: e(o).One + " sections",
        items: g.value.map((n) => ({ ...n, controls: e(m) + "-" + n.value })),
        "onUpdate:value": ae
      }, null, 8, ["value", "label", "items"]),
      S.value === "activity" ? (l(), s("div", {
        key: 0,
        id: e(m) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        x("div", ul, [
          (l(), s(j, null, _(["all", "comments", "history"], (n) => C(e(R), {
            key: n,
            type: "button",
            text: O.value !== n,
            size: "small",
            severity: "secondary",
            label: n === "all" ? "All" : n === "comments" ? "Comments" : "History",
            "aria-pressed": O.value === n,
            onClick: (E) => O.value = n
          }, null, 8, ["text", "label", "aria-pressed", "onClick"])), 64))
        ]),
        O.value !== "comments" && e(K).after.value ? (l(), I(e(R), {
          key: 0,
          text: "",
          size: "small",
          label: "Show earlier activity",
          loading: e(K).pending.value,
          onClick: d[0] || (d[0] = (n) => e(K).load(!0))
        }, null, 8, ["loading"])) : y("", !0),
        e(D).pending.value && !e(D).loaded.value || e(K).pending.value && !e(K).loaded.value ? (l(), s("p", dl, "Loading activity…")) : y("", !0),
        e(D).error.value ? (l(), s("div", cl, [
          ne($(e(oe)(e(D).error.value).message) + " ", 1),
          C(e(R), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: d[1] || (d[1] = (n) => e(D).retry())
          })
        ])) : y("", !0),
        e(K).error.value ? (l(), s("div", vl, [
          ne($(e(oe)(e(K).error.value).message) + " ", 1),
          C(e(R), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: d[2] || (d[2] = (n) => e(K).retry())
          })
        ])) : e(D).loaded.value && e(K).loaded.value && !re.value.length ? (l(), s("p", ml, $(O.value === "history" ? "No history yet." : "No comments yet."), 1)) : y("", !0),
        re.value.length ? (l(), s("ol", fl, [
          (l(!0), s(j, null, _(re.value, (n) => (l(), s("li", {
            key: n.key,
            class: rt(n.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            n.kind === "comment" ? (l(), s(j, { key: 0 }, [
              C(ht, {
                id: n.comment.author,
                name: e(te)(n.comment.author)
              }, null, 8, ["id", "name"]),
              x("div", bl, [
                x("div", yl, [
                  x("strong", null, $(e(te)(n.comment.author) ?? "Person unavailable"), 1),
                  x("time", {
                    datetime: n.comment.created_at,
                    title: e(Ne)(n.comment.created_at)
                  }, $(e(Re)(n.comment.created_at, w.value)), 9, kl),
                  n.comment.edited_at ? (l(), s("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(Ne)(n.comment.edited_at)
                  }, "edited", 8, pl)) : y("", !0),
                  t.writable && H.value === n.comment.author && F.value !== n.comment.id ? (l(), s("span", hl, [
                    C(e(R), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Edit",
                      "aria-label": "Edit comment from " + e(Re)(n.comment.created_at, w.value),
                      disabled: t.locked,
                      onClick: (E) => ue(n.comment)
                    }, null, 8, ["aria-label", "disabled", "onClick"]),
                    C(e(R), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Delete",
                      "aria-label": "Delete comment from " + e(Re)(n.comment.created_at, w.value),
                      disabled: t.locked,
                      onClick: (E) => ve.value = n.comment.id
                    }, null, 8, ["aria-label", "disabled", "onClick"])
                  ])) : y("", !0)
                ]),
                ve.value === n.comment.id ? (l(), s("div", gl, [
                  d[19] || (d[19] = x("span", null, "Delete this comment?", -1)),
                  C(e(R), {
                    type: "button",
                    size: "small",
                    severity: "danger",
                    label: "Delete comment",
                    disabled: t.locked,
                    onClick: (E) => Oe(n.comment)
                  }, null, 8, ["disabled", "onClick"]),
                  C(e(R), {
                    type: "button",
                    size: "small",
                    text: "",
                    severity: "secondary",
                    label: "Keep",
                    onClick: d[3] || (d[3] = (E) => ve.value = void 0)
                  })
                ])) : y("", !0),
                F.value === n.comment.id ? (l(), I(ft, {
                  key: 1,
                  modelValue: z.value,
                  "onUpdate:modelValue": d[5] || (d[5] = (E) => z.value = E),
                  mentions: v.value,
                  "onUpdate:mentions": d[6] || (d[6] = (E) => v.value = E),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: t.locked,
                  onSubmit: (E) => Se(n.comment),
                  onCancel: d[7] || (d[7] = (E) => F.value = void 0)
                }, {
                  actions: Y(() => [
                    C(e(R), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: d[4] || (d[4] = (E) => F.value = void 0)
                    }),
                    C(e(R), {
                      type: "button",
                      size: "small",
                      label: "Save",
                      disabled: t.locked || !z.value.trim(),
                      onClick: (E) => Se(n.comment)
                    }, null, 8, ["disabled", "onClick"])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (l(), I(xt, {
                  key: 2,
                  source: n.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (l(), s(j, { key: 1 }, [
              d[21] || (d[21] = x("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              x("span", wl, [
                x("strong", null, $(e(te)(n.entry.actor) ?? "Person unavailable"), 1),
                ne(" " + $(ye(n).charAt(0).toLowerCase() + ye(n).slice(1)) + " ", 1),
                n.entry.kind !== "created" && (n.entry.before != null || n.entry.after != null) ? (l(), s(j, { key: 0 }, [
                  C(Pe, {
                    field: n.field,
                    value: n.entry.before,
                    name: e(te)
                  }, null, 8, ["field", "value", "name"]),
                  d[20] || (d[20] = x("span", { "aria-label": "changed to" }, "→", -1)),
                  C(Pe, {
                    field: n.field,
                    value: n.entry.after,
                    name: e(te)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : y("", !0),
                x("time", {
                  datetime: n.entry.at,
                  title: e(Ne)(n.entry.at)
                }, $(e(Re)(n.entry.at, w.value)), 9, $l)
              ])
            ], 64))
          ], 2))), 128))
        ])) : y("", !0),
        O.value !== "history" && e(D).after.value ? (l(), I(e(R), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(D).pending.value,
          onClick: d[8] || (d[8] = (n) => e(D).load(!0))
        }, null, 8, ["loading"])) : y("", !0),
        t.writable && O.value !== "history" ? (l(), s("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Ae(Le, ["prevent"])
        }, [
          C(ft, {
            modelValue: p.value,
            "onUpdate:modelValue": d[9] || (d[9] = (n) => p.value = n),
            mentions: q.value,
            "onUpdate:mentions": d[10] || (d[10] = (n) => q.value = n),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: t.locked,
            onSubmit: Le,
            onCancel: d[11] || (d[11] = (n) => p.value = "")
          }, {
            actions: Y(() => [
              C(e(R), {
                type: "submit",
                label: "Comment",
                "aria-label": "Post comment",
                size: "small",
                disabled: t.locked || !p.value.trim()
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["modelValue", "mentions", "disabled"])
        ], 32)) : y("", !0)
      ], 8, rl)) : S.value === "relationships" ? (l(), s("div", {
        key: 1,
        id: e(m) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        x("h3", null, "Child " + $(e(o).many), 1),
        e(T).pending.value && !e(T).loaded.value ? (l(), s("p", Cl, "Loading child " + $(e(o).many) + "…", 1)) : y("", !0),
        e(T).error.value ? (l(), s("div", Sl, [
          ne($(e(oe)(e(T).error.value).message) + " ", 1),
          C(e(R), {
            text: "",
            size: "small",
            label: "Retry child " + e(o).many,
            onClick: d[12] || (d[12] = (n) => e(T).retry())
          }, null, 8, ["label"])
        ])) : e(T).loaded.value && !e(T).rows.value.length ? (l(), s("p", zl, "No child " + $(e(o).many) + ".", 1)) : y("", !0),
        e(T).rows.value.length ? (l(), s("ul", Rl, [
          (l(!0), s(j, null, _(e(T).rows.value, (n) => (l(), s("li", {
            key: n.id
          }, [
            x("a", {
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(t.board, n.id),
              onClick: (E) => me(E, n.id)
            }, $(n.key) + " · " + $(e(se)(n)), 9, Pl),
            x("small", null, $(e($e)(t.schema, n)), 1)
          ]))), 128))
        ])) : y("", !0),
        e(T).after.value ? (l(), I(e(R), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(T).pending.value,
          onClick: d[13] || (d[13] = (n) => e(T).load(!0))
        }, null, 8, ["loading"])) : y("", !0),
        x("div", Al, [
          x("h3", null, "Linked " + $(e(o).many), 1),
          t.writable && t.schema.relation_types.length && k.value === void 0 ? (l(), I(e(R), {
            key: 0,
            type: "button",
            label: "Link " + e(o).a,
            text: "",
            size: "small",
            disabled: t.locked,
            onClick: d[14] || (d[14] = (n) => k.value = "")
          }, {
            icon: Y(({ class: n }) => [
              C(e(Q), {
                icon: "tabler:plus",
                class: rt(n),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label", "disabled"])) : y("", !0)
        ]),
        t.writable && k.value !== void 0 ? (l(), I(sl, {
          key: k.value,
          work: t.work,
          board: t.board,
          schema: t.schema,
          item: t.item.id,
          linked: B.value,
          locked: t.locked,
          relation: k.value || void 0,
          onCancel: d[15] || (d[15] = (n) => k.value = void 0),
          onLink: d[16] || (d[16] = (n) => t.submit([n], () => {
            k.value = void 0;
          }))
        }, null, 8, ["work", "board", "schema", "item", "linked", "locked", "relation"])) : y("", !0),
        W.value.pending.value && !W.value.loaded.value ? (l(), s("p", Ll, "Loading links…")) : y("", !0),
        W.value.error.value ? (l(), s("div", Ol, [
          ne($(e(oe)(W.value.error.value).message) + " ", 1),
          C(e(R), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: d[17] || (d[17] = (n) => W.value.retry())
          })
        ])) : W.value.loaded.value && !B.value.length && k.value === void 0 ? (l(), s("p", Il, "No linked " + $(e(o).many) + ".", 1)) : y("", !0),
        B.value.length ? (l(), s("ul", ql, [
          (l(!0), s(j, null, _(B.value, (n, E) => (l(), s("li", {
            key: n.type + n.outward + (n.item ?? E),
            class: "issue-link-row"
          }, [
            x("span", Ml, $(n.label), 1),
            n.item && n.board ? (l(), s("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(n.board, n.item),
              title: n.peer ? e(se)(n.peer) : void 0,
              "aria-label": n.peer ? void 0 : n.label + ", open linked " + e(o).one + " " + (E + 1),
              onClick: (ke) => me(ke, n.item, n.board)
            }, $(n.peer ? n.peer.key + " · " + e(se)(n.peer) : "Open " + e(o).one), 9, Dl)) : (l(), s("span", El, $(e(o).One) + " you cannot see", 1)),
            n.peer ? (l(), s("small", Nl, $(e($e)(t.schema, n.peer)), 1)) : y("", !0),
            t.writable && e(pt)(t.board, t.item.id, n) ? (l(), I(e(R), {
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
              icon: Y(() => [
                C(e(Q), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "disabled", "onClick"])) : y("", !0)
          ]))), 128))
        ])) : y("", !0),
        W.value.after.value ? (l(), I(e(R), {
          key: 10,
          text: "",
          label: "Load more links",
          size: "small",
          loading: W.value.pending.value,
          onClick: d[18] || (d[18] = (n) => W.value.load(!0))
        }, null, 8, ["loading"])) : y("", !0)
      ], 8, xl)) : S.value === "runs" ? (l(), s("div", {
        key: 2,
        id: e(m) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        C(Ya, {
          work: t.work,
          board: t.board,
          item: t.item,
          schema: t.schema,
          sequence: t.sequence,
          onDenied: ee
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, Kl)) : y("", !0)
    ], 8, ol));
  }
});
async function Vl(t, b, u, o) {
  const { total: i } = await t.boardRead(b, "count", { where: { field: "parent", op: "eq", value: u.id } }), h = i ? ` and its ${i === 1 ? "child " + o.one : i + " child " + o.many}` : "";
  return `${u.key} “${se(u)}” goes to the trash with its comments and history${h}. An administrator or an agent can restore it until the board empties its trash.`;
}
const we = 320, je = 760, Fl = 320;
function Tl(t) {
  const b = M(480), u = M(je), o = P(() => Math.max(we, Math.min(u.value, b.value)));
  let i, h = !1, m = !1, g;
  function S() {
    if (i)
      try {
        localStorage.setItem(i, String(b.value));
      } catch {
      }
  }
  async function k() {
    try {
      const v = await St();
      if (!v) return;
      if (i = "work-kanban.issue-panel-width." + v, m) S();
      else {
        const w = Number(localStorage.getItem(i));
        Number.isFinite(w) && w >= we && w <= je && (b.value = w);
      }
    } catch {
    }
  }
  be(t, (v, w, J) => {
    if (!v) return;
    const ee = (K) => {
      u.value = Math.max(we, Math.min(je, K - Fl));
    }, D = new ResizeObserver(([K]) => ee(K.contentRect.width));
    D.observe(v), J(() => D.disconnect()), h || (h = !0, k());
  }, { immediate: !0, flush: "post" });
  function p(v) {
    b.value = Math.max(we, Math.min(u.value, Math.round(v))), m = !0;
  }
  function q() {
    const v = t();
    return v && getComputedStyle(v).direction === "rtl" ? -1 : 1;
  }
  function O(v) {
    if (v.button !== 0 || !v.isPrimary) return;
    const w = v.currentTarget;
    w.focus({ preventScroll: !0 }), w.setPointerCapture(v.pointerId), g = { id: v.pointerId, x: v.clientX, width: o.value, direction: q() }, v.preventDefault();
  }
  function H(v) {
    g?.id === v.pointerId && p(g.width + (g.x - v.clientX) * g.direction);
  }
  function F(v) {
    g?.id === v.pointerId && (g = void 0, m && S());
  }
  function z(v) {
    const w = (v.shiftKey ? 64 : 16) * q(), J = {
      ArrowLeft: o.value + w,
      ArrowRight: o.value - w,
      Home: we,
      End: u.value
    };
    Object.hasOwn(J, v.key) && (v.preventDefault(), p(J[v.key]), S());
  }
  return { width: o, minimum: we, available: u, start: O, move: H, stop: F, key: z };
}
const Ul = ["data-full-page", "role", "aria-labelledby"], jl = ["aria-label", "aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], Wl = ["id", "data-scrolled"], Hl = { class: "kx-drawer-h kanban-issue-header" }, Gl = ["id"], Jl = ["title"], Xl = { class: "kanban-issue-header-actions" }, Zl = { class: "kx-drawer-b kanban-issue-body" }, Yl = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, Ql = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, _l = ["href", "aria-disabled"], ei = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, ti = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, ai = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, li = { key: 0 }, ii = {
  key: 4,
  class: "kanban-issue-blockers",
  role: "group",
  "aria-label": "Blocked by"
}, ni = ["href", "title", "onClick"], si = { class: "kanban-issue-fields" }, oi = {
  key: 0,
  class: "kanban-status-anchor"
}, ri = ["data-status-tone"], ui = { class: "kanban-status-options" }, di = ["id"], ci = {
  key: 2,
  class: "kanban-issue-approval"
}, vi = { key: 0 }, mi = { class: "kx-head-sub" }, fi = { class: "kanban-issue-form-actions" }, bi = { class: "kanban-issue-fields" }, yi = { class: "kx-head-sub" }, ki = {
  key: 8,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, pi = { class: "kx-head-sub" }, Li = /* @__PURE__ */ Ce({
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
    const o = Je(), i = t, h = u, m = ce(), g = ce(), S = M(!1), k = ce(), p = ce(), q = ce(), O = Tl(() => i.surface), H = M(), F = M(!1), z = M(), v = M(!1);
    function w(a) {
      v.value = a.currentTarget.scrollTop > 0;
    }
    const J = He(), ee = mt(), D = mt(), K = Gt(/* @__PURE__ */ new Map()), T = P(() => i.issue ? K.get(i.issue) : void 0), te = P(() => T.value?.saving ?? !1), W = P(() => T.value?.command.uncertain ?? !1), B = P(() => te.value || W.value), U = P(() => ia(i.schema)), A = P(() => {
      const a = i.summaryItem;
      if (m.value?.item.id === i.issue) return m.value?.item;
      if (!a || a.id !== i.issue || ge(p.value)) return;
      const { id: c, key: r, type: L, state: X, version: V, parent: Z } = a, N = { title: na(a) };
      Object.hasOwn(a.values, "assignee") && (N.assignee = ut(a.values.assignee));
      const ie = Object.fromEntries(Object.keys(N).map((he) => [he, "visible"]));
      return { id: c, key: r, type: L, state: X, version: V, parent: Z, values: N, value_states: ie };
    }), ae = P(() => U.value.item_types.find((a) => a.id === A.value?.type)), Le = P(() => U.value.processes.find((a) => a.id === ae.value?.process)), re = P(() => Le.value?.states.find((a) => a.id === A.value?.state)), ue = P(() => A.value ? sa(U.value, A.value) : []), Se = P(() => ue.value.filter((a) => m.value?.field_edit?.[a.code] === "editable")), ve = P(() => ue.value.filter((a) => oa(a) || re.value?.require?.includes(a.code))), Oe = P(() => ue.value.filter((a) => !ve.value.includes(a))), me = xe(async (a) => {
      const c = i.issue;
      if (!c) return { rows: [] };
      const r = i.board.board_id, L = await i.work.boardRead(r, "list_links", { item: { id: c }, limit: 50, after: a });
      return { rows: await _a(i.work, r, Qa(U.value, r, c, L.links)), after: L.after };
    }, (a) => JSON.stringify([a.type, a.outward, a.board, a.item])), ye = P(() => tl(U.value, me.rows.value)), f = M();
    function d() {
      H.value?.hide(), f.value?.openLinkForm("blocks:inward");
    }
    const n = P(() => m.value ? ra(U.value, m.value, ye.value.map((a) => a.peer.key)) : []), E = P(() => ue.value.find((a) => a.code === "title") ?? ue.value.find((a) => a.code === "name")), ke = P(() => ue.value.find((a) => a.code === "description")), zt = P(() => ve.value.filter((a) => !["title", "name", "description"].includes(a.code))), le = ce(), de = P(() => i.board.access.write && m.value?.access.write === !0), Rt = P(() => i.summaryAssignee && ut(i.summaryItem?.values.assignee));
    function Xe(a) {
      const c = Rt.value, r = We(a);
      if (c && r?.id === c.id && r.kind === c.kind) return i.summaryAssignee;
    }
    const Pt = wt(() => [
      ...ue.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => A.value?.values[a.code]),
      ...A.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Xe(a))), At = (a) => Xe(a) ?? Pt(a), G = M(), Lt = P(() => U.value.fields.filter((a) => G.value?.fields.includes(a.code))), Ot = P(() => i.plannedMove?.operations.find((a) => a.op === "transition"));
    function Ze() {
      m.value = void 0, g.value = void 0, G.value = void 0, le.value = void 0;
    }
    function Ye(a) {
      ge(a) && (ee(), D(), Ze(), S.value = !1, p.value = a, h("denied", a));
    }
    async function Qe(a) {
      const c = D();
      if (k.value = void 0, g.value = void 0, !!a)
        try {
          const r = await vt(i.work, i.board.board_id, a);
          c() && (g.value = r.item);
        } catch (r) {
          c() && !ge(r) && (k.value = r);
        }
    }
    async function pe(a, c = !1, r) {
      const L = i.issue;
      if (!L) return;
      const X = ee();
      S.value = !0, p.value = void 0;
      try {
        const V = i.board.board_id, Z = i.board.access.write, ie = await ((c ? i.initialIssue?.(V, L, Z, a) : void 0) ?? vt(i.work, V, L, Z, a, r));
        if (!X()) return;
        m.value = ie, me.load(), !ie.access.write && !W.value && (G.value = void 0, le.value = void 0), (a === void 0 || g.value?.id !== ie.item.parent) && Qe(ie.item.parent);
        const he = Ot.value;
        if (he && he.item === L && !G.value) {
          const st = gt(ie.transitions).find((Me) => Me.id === he.transition && Me.region === he.region);
          st ? nt(st, i.plannedMove?.operations.map((Me) => ({ ...Me }))) : q.value = new Error("It cannot move to that status. Review the workflow and try again.");
        }
      } catch (V) {
        X() && (p.value = V, Ye(V));
      } finally {
        X() && (S.value = !1);
      }
    }
    b({
      openedItem: P(() => m.value?.item),
      refresh: (a) => {
        if (i.issue && !ge(p.value)) return pe(a);
      }
    });
    function It(a) {
      ee(), D(), H.value?.hide(), Ze(), me.reset(), S.value = !1, k.value = void 0, p.value = void 0, q.value = T.value?.problem, a && (pe(i.sequence, !0), ze(() => {
        z.value?.focus({ preventScroll: !0 });
        const c = z.value?.parentElement;
        c && (c.scrollTop = 0);
      }));
    }
    be(
      [() => i.issue, () => i.sequence, () => i.board.access.write, () => i.plannedMove],
      ([a, c, r, L], [X, V, Z, N]) => {
        a !== X ? It(a) : a && (c !== V || r !== Z || L && L !== N) && pe(c);
      },
      { immediate: !0 }
    ), Jt(() => {
      ee(), D();
    });
    function _e(a, c) {
      B.value || h("open", a, c);
    }
    function et(a, c) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), c && _e(c));
    }
    function qt(a) {
      et(a, g.value?.id);
    }
    function tt() {
      B.value || h("close");
    }
    function Mt() {
      z.value?.focus({ preventScroll: !0 }), pe();
    }
    async function Dt() {
      const a = A.value;
      if (!a || B.value) return;
      q.value = void 0;
      let c;
      try {
        c = await Vl(i.work, i.board.board_id, a, o.value);
      } catch (L) {
        i.issue === a.id && (q.value = L);
        return;
      }
      await ya.confirm({
        header: "Delete " + o.value.one,
        message: c,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await fe([{ op: "delete", item: a.id }], () => h("close"));
    }
    let at = !1;
    function Et() {
      at = F.value;
    }
    function Nt(a) {
      a.defaultPrevented || B.value || (at ? H.value?.hide() : G.value ? Te() : tt());
    }
    function Kt(a) {
      !A.value || !lt(a) || B.value || G.value || le.value || (le.value = { field: a.code, item: A.value, value: A.value.values[a.code] }, q.value = void 0);
    }
    function lt(a) {
      return de.value && Se.value.includes(a);
    }
    function Ie(a) {
      const c = le.value, r = c?.field === a.code;
      return {
        field: a,
        value: r ? c.value : A.value?.values[a.code],
        editable: lt(a),
        editing: r,
        saving: B.value || !!G.value,
        board: i.board.board_id,
        work: i.work,
        name: At,
        onEdit: () => Kt(a),
        onInput: Bt,
        onCommit: Vt,
        onCancel: qe
      };
    }
    function Bt(a) {
      le.value && (le.value = { ...le.value, value: a });
    }
    function qe() {
      le.value = void 0, q.value = void 0;
    }
    async function Vt() {
      const a = le.value;
      if (!a || B.value) return;
      if (!Se.value.some((r) => r.code === a.field)) return qe();
      const c = da(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!c.values && !c.clear) return qe();
      await fe([{ op: "set", item: a.item.id, expect_version: a.item.version, ...c }], qe);
    }
    function Te() {
      G.value = void 0, q.value = void 0, i.plannedMove && h("moveFinished");
    }
    function it(a) {
      return [J, "transition", a.id, a.region].filter(Boolean).join("-");
    }
    function Ft(a) {
      H.value?.hide(), nt(a);
    }
    function Tt() {
      H.value?.hide(), A.value && fe([{ op: "approve", item: A.value.id, visit: A.value.visit, decision: "approve" }]);
    }
    async function fe(a, c, r = !1) {
      if (!de.value || te.value || !A.value || W.value && !r) return !1;
      const L = A.value.id, X = i.board.board_id, V = T.value ?? {
        command: new ca((N) => fa(i.work, X, N)),
        saving: !1,
        success: c,
        removes: a.some((N) => N.op === "delete")
      };
      K.set(L, { ...V, saving: !0 }), q.value = void 0;
      let Z;
      try {
        const N = await V.command.submit({ ops: a }), ie = N.seq ?? N.as_of;
        return i.issue === L && (V.success?.(), V.removes || await pe(ie, !1, N.token)), h("changed", ie, !1, N.token), !0;
      } catch (N) {
        return Z = N, i.issue === L && (q.value = N, ge(N) && (m.value && (m.value = { ...m.value, access: { ...m.value.access, write: !1 }, field_edit: void 0 }), await pe())), ge(N) && h("denied", N), !1;
      } finally {
        V.command.uncertain ? K.set(L, { ...V, saving: !1, problem: Z }) : K.delete(L);
      }
    }
    async function Ut() {
      W.value && await fe([], void 0, !0);
    }
    function nt(a, c) {
      if (!m.value || !de.value || B.value) return;
      const r = va(U.value, m.value, a.id, a.region);
      if (!r) return;
      const L = m.value.item, [X, ...V] = c ?? [{ op: "transition", item: L.id, transition: a.id, region: a.region }], Z = [{ ...X, expect_version: L.version }, ...V];
      !r.length && !c ? fe(Z) : G.value = { fields: r.map((N) => N.code), values: {}, operations: Z };
    }
    function jt() {
      const a = G.value;
      if (!a || !de.value || B.value || a.fields.some((L) => !ma(a.values[L]))) return;
      const [c, ...r] = a.operations;
      fe([{ ...c, values: a.values }, ...r], Te);
    }
    return (a, c) => t.issue ? (l(), s("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": t.fullPage || void 0,
      style: Xt({ "--kanban-issue-width": e(O).width.value + "px" }),
      role: t.fullPage ? "region" : "dialog",
      "aria-labelledby": e(J) + "-identity",
      onKeydownCapture: Ke(Et, ["esc"]),
      onKeydown: Ke(Nt, ["esc"])
    }, [
      t.fullPage ? y("", !0) : (l(), s("div", {
        key: 0,
        class: "kanban-issue-resizer",
        role: "separator",
        tabindex: "0",
        "aria-label": e(o).One + " panel width",
        "aria-orientation": "vertical",
        "aria-controls": e(J) + "-panel",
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
      }, null, 40, jl)),
      x("div", {
        id: e(J) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": v.value || void 0,
        onScrollPassive: w
      }, [
        x("header", Hl, [
          A.value ? (l(), I(ua, {
            key: 0,
            type: A.value.type,
            label: ae.value?.title
          }, null, 8, ["type", "label"])) : y("", !0),
          x("div", {
            id: e(J) + "-identity",
            ref_key: "header",
            ref: z,
            class: "kx-drawer-title kanban-issue-identity",
            tabindex: "-1"
          }, [
            x("span", null, $(A.value?.key ?? e(o).One + " details"), 1)
          ], 8, Gl),
          ae.value ? (l(), s("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: ae.value.title
          }, $(ae.value.title), 9, Jl)) : y("", !0),
          x("div", Xl, [
            A.value ? (l(), I(e(R), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": t.fullPage ? "Open side panel" : "Open full page",
              title: t.fullPage ? "Open side panel" : "Open full page",
              disabled: B.value,
              onClick: c[6] || (c[6] = (r) => h("fullPage", !t.fullPage))
            }, {
              icon: Y(() => [
                C(e(Q), {
                  icon: t.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : y("", !0),
            A.value ? (l(), I(e(R), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: t.copyStatus || "Copy link",
              onClick: c[7] || (c[7] = (r) => h("copy"))
            }, {
              icon: Y(() => [
                C(e(Q), {
                  icon: t.copyStatus?.endsWith(" link copied.") ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : y("", !0),
            m.value?.access.delete ? (l(), I(e(R), {
              key: 2,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Delete " + e(o).one,
              title: "Delete " + e(o).one,
              disabled: B.value,
              onClick: Dt
            }, {
              icon: Y(() => [
                C(e(Q), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : y("", !0),
            C(e(R), {
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Close " + e(o).one + " details",
              title: "Close " + e(o).one + " details",
              disabled: B.value,
              onClick: tt
            }, {
              icon: Y(() => [
                C(e(Q), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])
          ])
        ]),
        x("div", Zl, [
          p.value ? (l(), s("div", Yl, [
            ne($(e(oe)(p.value, U.value).message) + " ", 1),
            C(e(R), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry",
              onClick: Mt
            })
          ])) : y("", !0),
          S.value && !A.value ? (l(), I(dt, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : y("", !0),
          A.value ? (l(), s(j, { key: 2 }, [
            A.value.parent ? (l(), s("nav", Ql, [
              C(e(Q), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              g.value ? (l(), s("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Ve) + "/" + e(Fe)(t.board.board_id, g.value.id),
                "aria-disabled": B.value || void 0,
                onClick: qt
              }, $(g.value.key) + " · " + $(e(se)(g.value)), 9, _l)) : k.value ? (l(), s(j, { key: 1 }, [
                c[12] || (c[12] = x("span", null, "The parent could not be loaded.", -1)),
                C(e(R), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: c[8] || (c[8] = (r) => Qe(A.value.parent))
                })
              ], 64)) : (l(), s("span", ei, "Loading parent issue…"))
            ])) : y("", !0),
            E.value ? (l(), I(De, Ue({ key: 1 }, Ie(E.value), {
              heading: e(se)(A.value)
            }), null, 16, ["heading"])) : (l(), s("h2", ti, $(e(se)(A.value)), 1)),
            q.value ? (l(), s("div", ai, [
              ne($(e(oe)(q.value, U.value).message) + " ", 1),
              e(oe)(q.value, U.value).code ? (l(), s("small", li, $(e(oe)(q.value, U.value).code), 1)) : y("", !0),
              W.value ? (l(), I(e(R), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: te.value,
                onClick: Ut
              }, null, 8, ["loading"])) : y("", !0)
            ])) : y("", !0),
            ye.value.length ? (l(), s("div", ii, [
              C(e(Q), {
                icon: "tabler:ban",
                "aria-hidden": "true"
              }),
              c[13] || (c[13] = x("span", null, "Blocked by", -1)),
              x("ul", null, [
                (l(!0), s(j, null, _(ye.value, (r) => (l(), s("li", {
                  key: r.item
                }, [
                  x("a", {
                    class: "kanban-issue-link",
                    href: e(Ve) + "/" + e(Fe)(r.board, r.item),
                    title: e(se)(r.peer),
                    onClick: (L) => et(L, r.item)
                  }, $(r.peer.key) + " · " + $(e(se)(r.peer)), 9, ni),
                  x("small", null, $(e($e)(U.value, r.peer)), 1)
                ]))), 128))
              ])
            ])) : y("", !0),
            x("dl", si, [
              x("div", null, [
                c[14] || (c[14] = x("dt", { class: "kx-head-sub" }, "Status", -1)),
                x("dd", null, [
                  de.value && (n.value.length || A.value.gate?.can_approve) ? (l(), s("div", oi, [
                    C(e(R), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e($e)(U.value, A.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": F.value,
                      disabled: B.value || !!G.value,
                      onClick: c[9] || (c[9] = Ae((r) => H.value?.toggle(r), ["stop"]))
                    }, {
                      default: Y(() => [
                        x("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(ct)(re.value),
                          "aria-hidden": "true"
                        }, null, 8, ri),
                        x("span", null, $(e($e)(U.value, A.value)), 1),
                        C(e(Q), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    C(e(pa), {
                      ref_key: "statusPopover",
                      ref: H,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: c[10] || (c[10] = (r) => F.value = !0),
                      onHide: c[11] || (c[11] = (r) => F.value = !1)
                    }, {
                      default: Y(() => [
                        x("ul", ui, [
                          (l(!0), s(j, null, _(n.value, ({ edge: r, reason: L, needsBlocker: X }, V) => (l(), s("li", {
                            key: r.id + ":" + (r.region ?? "")
                          }, [
                            C(e(R), {
                              type: "button",
                              text: "",
                              severity: "secondary",
                              size: "small",
                              label: r.name,
                              autofocus: V === 0,
                              "aria-disabled": L ? !0 : void 0,
                              "aria-describedby": L ? it(r) : void 0,
                              onClick: (Z) => !L && Ft(r)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            L ? (l(), s("small", {
                              key: 0,
                              id: it(r)
                            }, $(L), 9, di)) : y("", !0),
                            X ? (l(), I(e(R), {
                              key: 1,
                              type: "button",
                              text: "",
                              size: "small",
                              label: "Link what blocks it",
                              onClick: d
                            })) : y("", !0)
                          ]))), 128))
                        ]),
                        A.value.gate?.can_approve ? (l(), I(e(R), {
                          key: 0,
                          type: "button",
                          text: "",
                          severity: "secondary",
                          size: "small",
                          label: "Approve",
                          onClick: Tt
                        })) : y("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (l(), I(ga, {
                    key: 1,
                    label: e($e)(U.value, A.value),
                    tone: e(ct)(re.value)
                  }, null, 8, ["label", "tone"])),
                  A.value.gate ? (l(), s("small", ci, [
                    ne($(A.value.gate.approvals.filter((r) => r.decision === "approve").length) + " approvals", 1),
                    re.value?.release_when?.approvals ? (l(), s("span", vi, " of " + $(re.value.release_when.approvals.min) + " required", 1)) : y("", !0)
                  ])) : y("", !0)
                ])
              ]),
              (l(!0), s(j, null, _(zt.value, (r) => (l(), s("div", {
                key: r.code
              }, [
                x("dt", mi, $(r.title), 1),
                x("dd", null, [
                  C(De, Ue({ ref_for: !0 }, Ie(r)), null, 16)
                ])
              ]))), 128))
            ]),
            S.value && !m.value ? (l(), I(dt, {
              key: 5,
              variant: "issue",
              label: "Loading " + e(o).one + " details…"
            }, null, 8, ["label"])) : y("", !0),
            G.value ? (l(), s("form", {
              key: 6,
              class: "kanban-issue-edit",
              onSubmit: Ae(jt, ["prevent"])
            }, [
              c[15] || (c[15] = x("h3", null, "Confirm status change", -1)),
              (l(!0), s(j, null, _(Lt.value, (r) => (l(), I($t, {
                key: r.code,
                modelValue: G.value.values[r.code],
                "onUpdate:modelValue": (L) => G.value.values[r.code] = L,
                field: r,
                work: t.work,
                board: t.board.board_id,
                required: "",
                disabled: B.value || !de.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              x("div", fi, [
                C(e(R), {
                  type: "button",
                  label: "Cancel",
                  severity: "secondary",
                  text: "",
                  size: "small",
                  disabled: B.value,
                  onClick: Te
                }, null, 8, ["disabled"]),
                C(e(R), {
                  type: "submit",
                  label: "Confirm move",
                  size: "small",
                  loading: te.value,
                  disabled: !de.value || W.value
                }, null, 8, ["loading", "disabled"])
              ])
            ], 32)) : y("", !0),
            Oe.value.length ? (l(), I(ka, {
              key: 7,
              label: "More fields"
            }, {
              default: Y(() => [
                x("dl", bi, [
                  (l(!0), s(j, null, _(Oe.value, (r) => (l(), s("div", {
                    key: r.code
                  }, [
                    x("dt", yi, $(r.title), 1),
                    x("dd", null, [
                      C(De, Ue({ ref_for: !0 }, Ie(r)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : y("", !0),
            ke.value ? (l(), s("section", ki, [
              x("h3", pi, $(ke.value.title), 1),
              C(De, Zt(Yt(Ie(ke.value))), null, 16)
            ])) : y("", !0),
            m.value ? (l(), I(Bl, {
              key: 9,
              ref_key: "streams",
              ref: f,
              links: e(me),
              item: m.value.item,
              schema: U.value,
              board: t.board.board_id,
              work: t.work,
              writable: de.value,
              locked: B.value || !!G.value,
              sequence: t.sequence,
              submit: fe,
              onOpen: _e,
              onDenied: Ye
            }, null, 8, ["links", "item", "schema", "board", "work", "writable", "locked", "sequence"])) : y("", !0),
            m.value ? Qt(a.$slots, "extensions", {
              issue: m.value.item
            }, void 0, void 0, 10) : y("", !0)
          ], 64)) : y("", !0)
        ])
      ], 40, Wl)
    ], 44, Ul)) : y("", !0);
  }
});
export {
  Li as default
};
