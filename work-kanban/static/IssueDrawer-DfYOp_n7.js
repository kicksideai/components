import { defineComponent as Ce, ref as E, computed as z, openBlock as l, createElementBlock as s, Fragment as H, renderList as ee, createBlock as M, unref as e, withCtx as Z, createElementVNode as $, toDisplayString as w, createCommentVNode as y, watch as be, nextTick as Re, withKeys as Be, createVNode as x, isRef as rt, createTextVNode as ne, useId as Je, onMounted as Xt, withModifiers as Le, mergeProps as Ne, createSlots as Zt, normalizeStyle as gt, shallowRef as ce, normalizeClass as ut, shallowReactive as Yt, onScopeDispose as Qt, normalizeProps as _t, guardReactiveProps as ea, renderSlot as ta } from "vue";
import { j as He, _ as wt, k as aa, r as la, a as xe, b as oe, i as Te, w as $t, q as Ge, u as Xe, t as se, e as ia, d as na, g as sa, l as oa, m as xt, n as ra, o as ua, s as Ve, v as Fe, x as $e, c as da, y as ge, z as ca, A as dt, B as va, C as ma, D as fa, E as ba, F as ct, G as vt, H as mt, I as ya, K as ka, J as pa, p as ha, h as ga, L as ft } from "./kanban-page-CVi5nPZe.js";
import { Icon as _ } from "@iconify/vue";
import { api as wa, host as $a } from "@wippy-fe/proxy";
import { _ as xa } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import P from "primevue/button";
import Ca from "primevue/popover";
import { d as Sa, _ as Ra } from "./date-CsTbeVRO.js";
import { _ as Ct, a as St, e as Ke, r as ze, b as bt } from "./FieldControl.vue_vue_type_script_setup_true_lang-BMwSQJc7.js";
import Rt from "primevue/tag";
import yt from "primevue/select";
const za = {
  key: 0,
  class: "issue-field-values"
}, Pa = { dir: "auto" }, La = {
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
    const f = t, u = E(!1), r = z(() => Array.isArray(f.value) ? f.value.slice(0, u.value ? void 0 : 4) : []), i = z(() => f.marks && !Array.isArray(f.value) ? He(f.value) : void 0), h = z(() => Array.isArray(f.value) ? f.value.length - 4 : 0);
    function v(g) {
      if (g == null || g === "") return "—";
      const C = He(g);
      if (C) return f.name?.(C) ?? (C.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof g == "object") return "Referenced item";
      if (typeof g == "boolean") return g ? "Yes" : "No";
      const k = f.field?.options?.find((b) => b.id === g);
      return k ? k.label ?? k.id : f.field?.form === "time" && typeof g == "string" ? Sa(g) : String(g);
    }
    return (g, C) => Array.isArray(t.value) && t.value.length ? (l(), s("span", za, [
      (l(!0), s(H, null, ee(r.value, (k, b) => (l(), M(e(Rt), {
        key: b,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: Z(() => [
          $("span", Pa, w(v(k)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      h.value > 0 ? (l(), M(e(P), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: u.value ? "Show fewer" : "Show " + h.value + " more",
        "aria-label": (u.value ? "Show fewer " : "Show " + h.value + " more ") + (t.field?.title ?? "values"),
        "aria-expanded": u.value,
        onClick: C[0] || (C[0] = (k) => u.value = !u.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : y("", !0)
    ])) : i.value ? (l(), M(wt, {
      key: 1,
      id: i.value.id,
      name: v(i.value),
      text: ""
    }, null, 8, ["id", "name"])) : t.marks && t.field?.code === "priority" && typeof t.value == "string" && t.value ? (l(), M(aa, {
      key: 2,
      priority: t.value,
      label: v(t.value),
      text: ""
    }, null, 8, ["priority", "label"])) : (l(), s("span", La, w(v(Array.isArray(t.value) ? void 0 : t.value)), 1));
  }
}), Aa = {
  key: 0,
  class: "kanban-issue-form-actions"
}, Oa = {
  key: 1,
  class: "kanban-rich-field"
}, Ia = ["aria-disabled"], Ma = {
  key: 2,
  class: "kanban-rich-empty"
}, qa = ["aria-label", "title", "aria-disabled"], Da = {
  key: 2,
  class: "kanban-issue-title"
}, Ea = {
  class: "kx-title",
  dir: "auto"
}, Na = ["aria-label", "title", "aria-disabled"], Ka = { key: 3 }, Ba = ["aria-label", "aria-disabled"], Ta = {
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
  setup(t, { emit: f }) {
    const u = t, r = f, i = E(), h = E(), v = E(), g = z(() => Array.isArray(u.value) && u.value.length > 4), C = z(() => la.includes(u.field.code)), k = z(() => typeof u.value == "string" ? u.value : "");
    let b = !1;
    be(() => u.editing, async (I) => {
      await Re(), I ? v.value?.focus() : b && h.value?.focus({ preventScroll: !0 }), b = !1;
    });
    function D(I) {
      I.relatedTarget instanceof Node && i.value?.contains(I.relatedTarget) || Re(() => {
        u.editing && r("commit");
      });
    }
    function O(I) {
      u.saving || (I.preventDefault(), I.stopPropagation(), b = !0, r("cancel"));
    }
    function G(I) {
      u.saving || I.shiftKey || I.isComposing || !(I.target instanceof Element) || I.target.closest("button, wc-principal-picker") || C.value && !I.metaKey && !I.ctrlKey || (I.target instanceof HTMLTextAreaElement && I.preventDefault(), Re(() => {
        i.value?.querySelector('[aria-expanded="true"]') || F();
      }));
    }
    function F() {
      u.editing && (b = !0, r("commit"));
    }
    return (I, p) => t.editing ? (l(), s("div", {
      key: 0,
      ref_key: "editor",
      ref: i,
      class: "kanban-inline-editor",
      onFocusout: D,
      onKeydownCapture: Be(O, ["esc"]),
      onKeydown: Be(G, ["enter"])
    }, [
      x(Ct, {
        ref_key: "control",
        ref: v,
        field: t.field,
        "model-value": t.value,
        board: t.board,
        work: t.work,
        inline: "",
        disabled: t.saving,
        "onUpdate:modelValue": p[0] || (p[0] = (S) => r("input", S)),
        onChosen: p[1] || (p[1] = (S) => Re(F))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      C.value ? (l(), s("div", Aa, [
        x(e(P), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: t.saving,
          onClick: p[2] || (p[2] = (S) => {
            rt(b) ? b.value = !0 : b = !0, r("cancel");
          })
        }, null, 8, ["disabled"]),
        x(e(P), {
          type: "button",
          label: "Save",
          size: "small",
          loading: t.saving,
          onClick: p[3] || (p[3] = (S) => {
            rt(b) ? b.value = !0 : b = !0, r("commit");
          })
        }, null, 8, ["loading"])
      ])) : y("", !0)
    ], 544)) : C.value && t.heading === void 0 ? (l(), s("div", Oa, [
      k.value ? (l(), M(St, {
        key: 0,
        source: k.value,
        collapsible: t.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : t.editable ? (l(), s("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": t.saving || void 0,
        onClick: p[4] || (p[4] = (S) => !t.saving && r("edit"))
      }, "Add " + w(t.field.title.toLowerCase()) + "…", 9, Ia)) : (l(), s("p", Ma, "No " + w(t.field.title.toLowerCase()) + ".", 1)),
      t.editable && k.value ? (l(), s("button", {
        key: 3,
        ref_key: "trigger",
        ref: h,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: p[5] || (p[5] = (S) => !t.saving && r("edit"))
      }, [
        x(e(_), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, qa)) : y("", !0)
    ])) : t.heading !== void 0 ? (l(), s("div", Da, [
      $("h2", Ea, w(t.heading), 1),
      t.editable ? (l(), s("button", {
        key: 0,
        ref_key: "trigger",
        ref: h,
        type: "button",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: p[6] || (p[6] = (S) => !t.saving && r("edit"))
      }, [
        x(e(_), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Na)) : y("", !0)
    ])) : (l(), s("div", Ka, [
      t.editable && g.value ? (l(), M(Pe, {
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
        onClick: p[7] || (p[7] = (S) => !t.saving && r("edit"))
      }, [
        g.value ? (l(), M(e(_), {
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
      ], 8, Ba)) : (l(), s("span", Ta, [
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
async function Va() {
  const { data: t } = await wa.get("/api/v1/user/me");
  return t.user?.id;
}
function zt() {
  const t = Ee ?? Va();
  return Ee = t, t.catch(() => {
    Ee === t && (Ee = void 0);
  }), t;
}
const Fa = {
  passed: { label: "Passed", severity: "success" },
  failed: { label: "Failed", severity: "danger" },
  canceled: { label: "Canceled", severity: "secondary" }
};
function kt(t) {
  return t.outcome ? Fa[t.outcome] ?? { label: t.outcome.replace(/_/g, " "), severity: "secondary" } : t.retry_at ? { label: "Retry scheduled", severity: "warn" } : { label: "Running", severity: "info" };
}
function Ua(t) {
  if (typeof t == "string")
    try {
      const f = new URL(t);
      return f.protocol === "https:" || f.protocol === "http:" ? f.href : void 0;
    } catch {
      return;
    }
}
function ja(t, f) {
  const u = f.find((i) => i.code === t)?.title;
  if (u) return u;
  const r = t.replace(/[_-]+/g, " ").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : t;
}
function pt(t, f = []) {
  return Object.entries(t.outputs ?? {}).map(([u, r]) => ({
    key: ja(u, f),
    text: typeof r == "string" ? r : JSON.stringify(r),
    href: Ua(r)
  }));
}
function Wa(t, f) {
  const u = t.item_types.find((r) => r.id === f)?.process;
  return t.processes.some((r) => r.id === u && r.states.some((i) => i.kind === "automated"));
}
const Ha = { class: "issue-runs" }, Ja = {
  key: 0,
  role: "status",
  class: "kanban-issue-pending"
}, Ga = {
  key: 1,
  role: "alert"
}, Xa = {
  key: 2,
  class: "kanban-rich-empty"
}, Za = {
  key: 3,
  class: "issue-stream-list issue-run-list"
}, Ya = { class: "issue-run-head" }, Qa = ["title"], _a = ["datetime", "title"], el = {
  key: 0,
  class: "issue-run-outputs"
}, tl = ["title"], al = ["href"], ll = /* @__PURE__ */ Ce({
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
    const u = t, r = f, i = E(Date.now()), h = xe(async (g) => {
      const C = await u.work.boardRead(
        u.board,
        "list_stage_runs",
        { item: { id: u.item.id }, limit: Te, after: g }
      );
      return { rows: $t(C.stage_runs), after: C.after };
    }, (g) => g.visit + ":" + g.attempt, (g) => r("denied", g)), v = z(() => new Map(u.schema.processes.flatMap((g) => g.states.map((C) => [C.id, C.name]))));
    return be([() => u.item.id, () => u.sequence], ([g], [C]) => {
      i.value = Date.now(), g !== C && h.reset(), h.load();
    }, { immediate: !0 }), (g, C) => (l(), s("div", Ha, [
      e(h).pending.value && !e(h).loaded.value ? (l(), s("p", Ja, "Loading runs…")) : y("", !0),
      e(h).error.value ? (l(), s("div", Ga, [
        ne(w(e(oe)(e(h).error.value).message) + " ", 1),
        x(e(P), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: C[0] || (C[0] = (k) => e(h).retry())
        })
      ])) : e(h).loaded.value && !e(h).rows.value.length ? (l(), s("p", Xa, "No runs yet.")) : y("", !0),
      e(h).rows.value.length ? (l(), s("ol", Za, [
        (l(!0), s(H, null, ee(e(h).rows.value, (k) => (l(), s("li", {
          key: k.visit + ":" + k.attempt,
          class: "issue-run"
        }, [
          $("div", Ya, [
            $("span", {
              class: "issue-run-title",
              title: (v.value.get(k.state) ?? k.state) + ", attempt " + k.attempt
            }, w(v.value.get(k.state) ?? k.state) + " · Attempt " + w(k.attempt), 9, Qa),
            x(e(Rt), {
              value: e(kt)(k).label,
              severity: e(kt)(k).severity
            }, null, 8, ["value", "severity"]),
            $("time", {
              datetime: k.finished_at ?? k.started_at,
              title: e(Ke)(k.finished_at ?? k.started_at)
            }, w(e(ze)(k.finished_at ?? k.started_at, i.value)), 9, _a)
          ]),
          e(pt)(k, t.schema.fields).length ? (l(), s("dl", el, [
            (l(!0), s(H, null, ee(e(pt)(k, t.schema.fields), (b) => (l(), s(H, {
              key: b.key
            }, [
              $("dt", null, w(b.key), 1),
              $("dd", {
                title: b.text
              }, [
                b.href ? (l(), s("a", {
                  key: 0,
                  href: b.href,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, w(b.text), 9, al)) : (l(), s(H, { key: 1 }, [
                  ne(w(b.text), 1)
                ], 64))
              ], 8, tl)
            ], 64))), 128))
          ])) : y("", !0)
        ]))), 128))
      ])) : y("", !0),
      e(h).after.value ? (l(), M(e(P), {
        key: 4,
        text: "",
        label: "Load more runs",
        size: "small",
        loading: e(h).pending.value,
        onClick: C[1] || (C[1] = (k) => e(h).load(!0))
      }, null, 8, ["loading"])) : y("", !0)
    ]));
  }
});
function il(t, f, u, r) {
  return r.map((i) => {
    const h = "item" in i.source && i.source.board === f && i.source.item === u, v = t.relation_types.find((C) => C.id === i.type), g = h ? i.target : i.source;
    return {
      type: i.type,
      outward: h,
      label: (h ? v?.outward : v?.inward) ?? i.type,
      ..."item" in g ? { item: g.item, board: g.board } : {}
    };
  });
}
async function nl(t, f, u) {
  const r = [...new Set(u.filter((v) => v.item && v.board === f).map((v) => v.item))];
  if (!r.length) return u;
  const i = await Ge(t, f, { where: { field: "id", op: "in", value: r }, limit: r.length }), h = new Map(i.rows.map((v) => [v.id, v]));
  return u.map((v) => v.item && v.board === f ? { ...v, peer: h.get(v.item) } : v);
}
function sl(t, f) {
  const u = t.processes.find((i) => i.id === t.item_types.find((h) => h.id === f.type)?.process);
  return (typeof f.state == "string" ? [f.state] : Object.values(f.state)).some((i) => !["completed", "canceled"].includes(u?.states.find((h) => h.id === i)?.category ?? ""));
}
function ol(t, f) {
  return f.filter((u) => u.type === "blocks" && !u.outward && u.peer && sl(t, u.peer));
}
function rl(t) {
  return t.relation_types.flatMap(({ id: f, outward: u, inward: r, symmetric: i }) => [
    ...i ? [] : [{ id: f + ":inward", type: f, outward: !1, label: r }],
    { id: f + ":outward", type: f, outward: !0, label: u }
  ]);
}
function ul(t, f, u) {
  const [r, i] = f.outward ? [t, u] : [u, t];
  return { op: "link", item: r, type: f.type, target: { item: i } };
}
function ht(t, f, u) {
  if (u.item) {
    if (u.outward) return { op: "unlink", item: f, type: u.type, target: { item: u.item, board: u.board } };
    if (u.board === t) return { op: "unlink", item: u.item, type: u.type, target: { item: f } };
  }
}
const dl = ["aria-label"], cl = ["title"], vl = { class: "issue-link-actions" }, ml = /* @__PURE__ */ Ce({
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
    const u = Xe(), r = t, i = f, h = Je(), v = z(() => rl(r.schema)), g = E(r.relation ?? v.value[0]?.id), C = z(() => v.value.find((S) => S.id === g.value)), k = E(), b = xe((S) => Ge(r.work, r.board, {
      order: [{ field: "rank", dir: "asc" }],
      limit: Te,
      after: S
    }), (S) => S.id), D = E(), O = z(() => {
      const S = new Set(r.linked.filter((R) => R.type === C.value?.type && R.outward === C.value.outward).map((R) => R.item));
      return (D.value && !b.rows.value.some((R) => R.id === D.value.id) ? [D.value, ...b.rows.value] : b.rows.value).filter((R) => R.id !== r.item && !S.has(R.id)).map((R) => ({ id: R.id, label: R.key + " " + se(R) }));
    }), G = z(() => b.pending.value || !!b.error.value), F = z(() => ia(b, "Loading " + u.value.many + "…", "No other " + u.value.many));
    be(O, (S) => {
      k.value && !S.some((q) => q.id === k.value) && (k.value = void 0);
    }), Xt(() => {
      b.load();
    });
    async function I(S) {
      const q = S.trim().toUpperCase();
      !/^[A-Z][A-Z0-9]*-\d+$/.test(q) || b.rows.value.some((R) => R.key === q) || (D.value = await oa(r.work, r.board, q).then((R) => R.item, () => {
      }));
    }
    function p() {
      C.value && k.value && !r.locked && i("link", ul(r.item, C.value, k.value));
    }
    return (S, q) => (l(), s("form", {
      class: "issue-link-form",
      "aria-label": "Link " + e(u).a,
      onSubmit: Le(p, ["prevent"])
    }, [
      x(e(yt), {
        modelValue: g.value,
        "onUpdate:modelValue": q[0] || (q[0] = (R) => g.value = R),
        "input-id": e(h) + "-relation",
        "aria-label": "Relationship",
        options: v.value,
        "option-label": "label",
        "option-value": "id",
        size: "small",
        disabled: t.locked,
        class: "issue-field-select"
      }, null, 8, ["modelValue", "input-id", "options", "disabled"]),
      x(e(yt), Ne({
        modelValue: k.value,
        "onUpdate:modelValue": q[2] || (q[2] = (R) => k.value = R),
        "input-id": e(h) + "-issue",
        "aria-label": e(u).One,
        options: O.value,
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
        "empty-filter-message": G.value ? F.value : "No match. Type a full key to find any other.",
        onFilter: q[3] || (q[3] = (R) => I(R.value))
      }), Zt({
        option: Z(({ option: R }) => [
          $("span", {
            style: gt(e(sa)),
            title: R.label
          }, w(R.label), 13, cl)
        ]),
        _: 2
      }, [
        e(b).after.value || e(b).error.value ? {
          name: "footer",
          fn: Z(() => [
            x(e(P), {
              type: "button",
              size: "small",
              text: "",
              loading: e(b).pending.value,
              label: e(b).error.value ? e(b).rows.value.length ? e(oe)(e(b).error.value).message + " Retry" : "Retry" : "Load more " + e(u).many,
              onClick: q[1] || (q[1] = Le((R) => e(b).error.value ? e(b).retry() : e(b).load(!0), ["stop"]))
            }, null, 8, ["loading", "label"])
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["modelValue", "input-id", "aria-label", "options", "placeholder", "disabled", "empty-message", "empty-filter-message"]),
      $("div", vl, [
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
    ], 40, dl));
  }
}), fl = ["aria-label"], bl = ["id"], yl = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, kl = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, pl = {
  key: 2,
  role: "alert"
}, hl = {
  key: 3,
  role: "alert"
}, gl = {
  key: 4,
  class: "kanban-rich-empty"
}, wl = {
  key: 5,
  class: "issue-timeline"
}, $l = { class: "issue-comment-card" }, xl = { class: "issue-comment-head" }, Cl = ["datetime", "title"], Sl = ["title"], Rl = {
  key: 1,
  class: "issue-comment-actions"
}, zl = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, Pl = { class: "issue-event-text" }, Ll = ["datetime", "title"], Al = ["id"], Ol = {
  key: 0,
  role: "status"
}, Il = {
  key: 1,
  role: "alert"
}, Ml = { key: 2 }, ql = {
  key: 3,
  class: "issue-stream-list"
}, Dl = ["href", "onClick"], El = { class: "issue-section-head" }, Nl = {
  key: 6,
  role: "status"
}, Kl = {
  key: 7,
  role: "alert"
}, Bl = { key: 8 }, Tl = {
  key: 9,
  class: "issue-stream-list"
}, Vl = { class: "issue-link-relation" }, Fl = ["href", "title", "aria-label", "onClick"], Ul = {
  key: 1,
  class: "issue-link-hidden"
}, jl = { key: 2 }, Wl = ["id"], Hl = /* @__PURE__ */ Ce({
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
  setup(t, { expose: f, emit: u }) {
    const r = Xe(), i = t, h = u, v = Je(), g = z(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...Wa(i.schema, i.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), C = E("activity"), k = E(), b = E(""), D = ce([]), O = E("all"), G = E(), F = E(), I = E(""), p = ce([]), S = E(Date.now());
    zt().then((m) => {
      G.value = m;
    }, () => {
    });
    const q = () => ({ item: { id: i.item.id }, limit: Te }), R = (m) => h("denied", m), N = xe(async (m) => {
      const c = await i.work.boardRead(i.board, "list_comments", { ...q(), after: m });
      return { rows: c.comments, after: c.after };
    }, (m) => m.id, R), T = xe(async (m) => {
      const c = await i.work.boardRead(i.board, "list_history", { ...q(), before: m });
      return { rows: c.entries, after: c.next };
    }, (m) => m.seq + ":" + m.n, R), j = xe((m) => Ge(i.work, i.board, {
      where: { field: "parent", op: "eq", value: i.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Te,
      after: m
    }), (m) => m.id, R), te = xt(() => [
      ...N.rows.value.map((m) => m.author),
      ...T.rows.value.map((m) => m.actor)
    ]), J = z(() => i.links), V = z(() => J.value.rows.value);
    function W(m) {
      ae("relationships"), k.value = m ?? "";
    }
    f({ openLinkForm: W });
    function L(m) {
      const c = ht(i.board, i.item.id, m);
      c && i.submit([c]);
    }
    function ae(m, c = !1) {
      C.value = m;
      const n = (K) => {
        (c || !K.loaded.value && !K.pending.value) && K.load();
      };
      m === "activity" && (n(N), n(T)), m === "relationships" && n(j);
    }
    be(() => i.item.id, () => {
      for (const m of [N, T, j]) m.reset();
      k.value = void 0, b.value = "", D.value = [], F.value = void 0, ae("activity");
    }, { immediate: !0 }), be(() => i.sequence, () => {
      S.value = Date.now(), ae(C.value, !0);
    });
    async function Ae() {
      const m = b.value.trim();
      if (i.locked || !i.writable || !m) return;
      const c = m.includes("@") ? D.value : [];
      await i.submit([{ op: "comment", item: i.item.id, body: m, ...c.length ? { mentions: c } : {} }], () => {
        b.value = "", D.value = [], N.load();
      });
    }
    const re = z(() => {
      const m = [];
      if (O.value !== "history")
        for (const c of N.rows.value) m.push({ kind: "comment", at: c.created_at, key: "c" + c.id, comment: c });
      if (O.value !== "comments")
        for (const c of ra(i.schema, i.item, T.rows.value))
          m.push({ kind: "history", at: c.entry.at, key: "h" + c.entry.seq + ":" + c.entry.n, ...c });
      return m.sort((c, n) => c.at.localeCompare(n.at));
    });
    function ue(m) {
      F.value = m.id, I.value = m.body, p.value = m.mentions ?? [];
    }
    async function Se(m) {
      const c = I.value.trim();
      i.locked || !c || await i.submit([{ op: "comment", item: i.item.id, comment: m.id, body: c, mentions: p.value }], () => {
        F.value = void 0, N.load();
      });
    }
    const ve = E();
    async function Oe(m) {
      i.locked || await i.submit([{ op: "comment", item: i.item.id, comment: m.id, delete: !0 }], () => {
        ve.value = void 0, N.load();
      });
    }
    function me(m, c, n = i.board) {
      m.ctrlKey || m.metaKey || m.shiftKey || m.altKey || (m.preventDefault(), i.locked || h("open", c, n));
    }
    function ye({ entry: m, field: c }) {
      return m.kind === "state" ? "Changed status" : m.field ? "Changed " + (c?.title ?? m.field) : m.kind === "approval.recorded" ? "Recorded an approval" : m.kind === "created" ? "Created the " + r.value.one : m.kind.replace(/[._]/g, " ");
    }
    return (m, c) => (l(), s("section", {
      class: "issue-streams",
      "aria-label": e(r).One + " activity"
    }, [
      x(ua, {
        value: C.value,
        label: e(r).One + " sections",
        items: g.value.map((n) => ({ ...n, controls: e(v) + "-" + n.value })),
        "onUpdate:value": ae
      }, null, 8, ["value", "label", "items"]),
      C.value === "activity" ? (l(), s("div", {
        key: 0,
        id: e(v) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        $("div", yl, [
          (l(), s(H, null, ee(["all", "comments", "history"], (n) => x(e(P), {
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
        }, null, 8, ["loading"])) : y("", !0),
        e(N).pending.value && !e(N).loaded.value || e(T).pending.value && !e(T).loaded.value ? (l(), s("p", kl, "Loading activity…")) : y("", !0),
        e(N).error.value ? (l(), s("div", pl, [
          ne(w(e(oe)(e(N).error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: c[1] || (c[1] = (n) => e(N).retry())
          })
        ])) : y("", !0),
        e(T).error.value ? (l(), s("div", hl, [
          ne(w(e(oe)(e(T).error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: c[2] || (c[2] = (n) => e(T).retry())
          })
        ])) : e(N).loaded.value && e(T).loaded.value && !re.value.length ? (l(), s("p", gl, w(O.value === "history" ? "No history yet." : "No comments yet."), 1)) : y("", !0),
        re.value.length ? (l(), s("ol", wl, [
          (l(!0), s(H, null, ee(re.value, (n) => (l(), s("li", {
            key: n.key,
            class: ut(n.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            n.kind === "comment" ? (l(), s(H, { key: 0 }, [
              x(wt, {
                id: n.comment.author,
                name: e(te)(n.comment.author)
              }, null, 8, ["id", "name"]),
              $("div", $l, [
                $("div", xl, [
                  $("strong", null, w(e(te)(n.comment.author) ?? "Person unavailable"), 1),
                  $("time", {
                    datetime: n.comment.created_at,
                    title: e(Ke)(n.comment.created_at)
                  }, w(e(ze)(n.comment.created_at, S.value)), 9, Cl),
                  n.comment.edited_at ? (l(), s("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(Ke)(n.comment.edited_at)
                  }, "edited", 8, Sl)) : y("", !0),
                  t.writable && G.value === n.comment.author && F.value !== n.comment.id ? (l(), s("span", Rl, [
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
                  ])) : y("", !0)
                ]),
                ve.value === n.comment.id ? (l(), s("div", zl, [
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
                ])) : y("", !0),
                F.value === n.comment.id ? (l(), M(bt, {
                  key: 1,
                  modelValue: I.value,
                  "onUpdate:modelValue": c[5] || (c[5] = (K) => I.value = K),
                  mentions: p.value,
                  "onUpdate:mentions": c[6] || (c[6] = (K) => p.value = K),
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
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (l(), M(St, {
                  key: 2,
                  source: n.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (l(), s(H, { key: 1 }, [
              c[21] || (c[21] = $("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              $("span", Pl, [
                $("strong", null, w(e(te)(n.entry.actor) ?? "Person unavailable"), 1),
                ne(" " + w(ye(n).charAt(0).toLowerCase() + ye(n).slice(1)) + " ", 1),
                n.entry.kind !== "created" && (n.entry.before != null || n.entry.after != null) ? (l(), s(H, { key: 0 }, [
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
                ], 64)) : y("", !0),
                $("time", {
                  datetime: n.entry.at,
                  title: e(Ke)(n.entry.at)
                }, w(e(ze)(n.entry.at, S.value)), 9, Ll)
              ])
            ], 64))
          ], 2))), 128))
        ])) : y("", !0),
        O.value !== "history" && e(N).after.value ? (l(), M(e(P), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(N).pending.value,
          onClick: c[8] || (c[8] = (n) => e(N).load(!0))
        }, null, 8, ["loading"])) : y("", !0),
        t.writable && O.value !== "history" ? (l(), s("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Le(Ae, ["prevent"])
        }, [
          x(bt, {
            modelValue: b.value,
            "onUpdate:modelValue": c[9] || (c[9] = (n) => b.value = n),
            mentions: D.value,
            "onUpdate:mentions": c[10] || (c[10] = (n) => D.value = n),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: t.locked,
            onSubmit: Ae,
            onCancel: c[11] || (c[11] = (n) => b.value = "")
          }, {
            actions: Z(() => [
              x(e(P), {
                type: "submit",
                label: "Comment",
                "aria-label": "Post comment",
                size: "small",
                disabled: t.locked || !b.value.trim()
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["modelValue", "mentions", "disabled"])
        ], 32)) : y("", !0)
      ], 8, bl)) : C.value === "relationships" ? (l(), s("div", {
        key: 1,
        id: e(v) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        $("h3", null, "Child " + w(e(r).many), 1),
        e(j).pending.value && !e(j).loaded.value ? (l(), s("p", Ol, "Loading child " + w(e(r).many) + "…", 1)) : y("", !0),
        e(j).error.value ? (l(), s("div", Il, [
          ne(w(e(oe)(e(j).error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry child " + e(r).many,
            onClick: c[12] || (c[12] = (n) => e(j).retry())
          }, null, 8, ["label"])
        ])) : e(j).loaded.value && !e(j).rows.value.length ? (l(), s("p", Ml, "No child " + w(e(r).many) + ".", 1)) : y("", !0),
        e(j).rows.value.length ? (l(), s("ul", ql, [
          (l(!0), s(H, null, ee(e(j).rows.value, (n) => (l(), s("li", {
            key: n.id
          }, [
            $("a", {
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(t.board, n.id),
              onClick: (K) => me(K, n.id)
            }, w(n.key) + " · " + w(e(se)(n)), 9, Dl),
            $("small", null, w(e($e)(t.schema, n)), 1)
          ]))), 128))
        ])) : y("", !0),
        e(j).after.value ? (l(), M(e(P), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(j).pending.value,
          onClick: c[13] || (c[13] = (n) => e(j).load(!0))
        }, null, 8, ["loading"])) : y("", !0),
        $("div", El, [
          $("h3", null, "Linked " + w(e(r).many), 1),
          t.writable && t.schema.relation_types.length && k.value === void 0 ? (l(), M(e(P), {
            key: 0,
            type: "button",
            label: "Link " + e(r).a,
            text: "",
            size: "small",
            disabled: t.locked,
            onClick: c[14] || (c[14] = (n) => k.value = "")
          }, {
            icon: Z(({ class: n }) => [
              x(e(_), {
                icon: "tabler:plus",
                class: ut(n),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label", "disabled"])) : y("", !0)
        ]),
        t.writable && k.value !== void 0 ? (l(), M(ml, {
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
        }, null, 8, ["work", "board", "schema", "item", "linked", "locked", "relation"])) : y("", !0),
        J.value.pending.value && !J.value.loaded.value ? (l(), s("p", Nl, "Loading links…")) : y("", !0),
        J.value.error.value ? (l(), s("div", Kl, [
          ne(w(e(oe)(J.value.error.value).message) + " ", 1),
          x(e(P), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: c[17] || (c[17] = (n) => J.value.retry())
          })
        ])) : J.value.loaded.value && !V.value.length && k.value === void 0 ? (l(), s("p", Bl, "No linked " + w(e(r).many) + ".", 1)) : y("", !0),
        V.value.length ? (l(), s("ul", Tl, [
          (l(!0), s(H, null, ee(V.value, (n, K) => (l(), s("li", {
            key: n.type + n.outward + (n.item ?? K),
            class: "issue-link-row"
          }, [
            $("span", Vl, w(n.label), 1),
            n.item && n.board ? (l(), s("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(n.board, n.item),
              title: n.peer ? e(se)(n.peer) : void 0,
              "aria-label": n.peer ? void 0 : n.label + ", open linked " + e(r).one + " " + (K + 1),
              onClick: (ke) => me(ke, n.item, n.board)
            }, w(n.peer ? n.peer.key + " · " + e(se)(n.peer) : "Open " + e(r).one), 9, Fl)) : (l(), s("span", Ul, w(e(r).One) + " you cannot see", 1)),
            n.peer ? (l(), s("small", jl, w(e($e)(t.schema, n.peer)), 1)) : y("", !0),
            t.writable && e(ht)(t.board, t.item.id, n) ? (l(), M(e(P), {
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
            }, 8, ["aria-label", "disabled", "onClick"])) : y("", !0)
          ]))), 128))
        ])) : y("", !0),
        J.value.after.value ? (l(), M(e(P), {
          key: 10,
          text: "",
          label: "Load more links",
          size: "small",
          loading: J.value.pending.value,
          onClick: c[18] || (c[18] = (n) => J.value.load(!0))
        }, null, 8, ["loading"])) : y("", !0)
      ], 8, Al)) : C.value === "runs" ? (l(), s("div", {
        key: 2,
        id: e(v) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        x(ll, {
          work: t.work,
          board: t.board,
          item: t.item,
          schema: t.schema,
          sequence: t.sequence,
          onDenied: R
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, Wl)) : y("", !0)
    ], 8, fl));
  }
});
async function Jl(t, f, u, r) {
  const { total: i } = await t.boardRead(f, "count", { where: { field: "parent", op: "eq", value: u.id } }), h = i ? ` and its ${i === 1 ? "child " + r.one : i + " child " + r.many}` : "";
  return `${u.key} “${se(u)}” goes to the trash with its comments and history${h}. An administrator or an agent can restore it until the board empties its trash.`;
}
const we = 320, We = 760, Gl = 320;
function Xl(t) {
  const f = E(480), u = E(We), r = z(() => Math.max(we, Math.min(u.value, f.value)));
  let i, h = !1, v = !1, g;
  function C() {
    if (i)
      try {
        localStorage.setItem(i, String(f.value));
      } catch {
      }
  }
  async function k() {
    try {
      const p = await zt();
      if (!p) return;
      if (i = "work-kanban.issue-panel-width." + p, v) C();
      else {
        const S = Number(localStorage.getItem(i));
        Number.isFinite(S) && S >= we && S <= We && (f.value = S);
      }
    } catch {
    }
  }
  be(t, (p, S, q) => {
    if (!p) return;
    const R = (T) => {
      u.value = Math.max(we, Math.min(We, T - Gl));
    }, N = new ResizeObserver(([T]) => R(T.contentRect.width));
    N.observe(p), q(() => N.disconnect()), h || (h = !0, k());
  }, { immediate: !0, flush: "post" });
  function b(p) {
    f.value = Math.max(we, Math.min(u.value, Math.round(p))), v = !0;
  }
  function D() {
    const p = t();
    return p && getComputedStyle(p).direction === "rtl" ? -1 : 1;
  }
  function O(p) {
    if (p.button !== 0 || !p.isPrimary) return;
    const S = p.currentTarget;
    S.focus({ preventScroll: !0 }), S.setPointerCapture(p.pointerId), g = { id: p.pointerId, x: p.clientX, width: r.value, direction: D() }, p.preventDefault();
  }
  function G(p) {
    g?.id === p.pointerId && b(g.width + (g.x - p.clientX) * g.direction);
  }
  function F(p) {
    g?.id === p.pointerId && (g = void 0, v && C());
  }
  function I(p) {
    const S = (p.shiftKey ? 64 : 16) * D(), q = {
      ArrowLeft: r.value + S,
      ArrowRight: r.value - S,
      Home: we,
      End: u.value
    };
    Object.hasOwn(q, p.key) && (p.preventDefault(), b(q[p.key]), C());
  }
  return { width: r, minimum: we, available: u, start: O, move: G, stop: F, key: I };
}
const Zl = ["data-full-page", "role", "aria-labelledby"], Yl = ["aria-label", "aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], Ql = ["id", "data-scrolled"], _l = { class: "kx-drawer-h kanban-issue-header" }, ei = ["id"], ti = ["title"], ai = { class: "kanban-issue-header-actions" }, li = { class: "kx-drawer-b kanban-issue-body" }, ii = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, ni = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, si = ["href", "aria-disabled"], oi = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, ri = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, ui = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, di = { key: 0 }, ci = {
  key: 4,
  class: "kanban-issue-blockers",
  role: "group",
  "aria-label": "Blocked by"
}, vi = ["href", "title", "onClick"], mi = { class: "kanban-issue-fields" }, fi = {
  key: 0,
  class: "kanban-status-anchor"
}, bi = ["data-status-tone"], yi = { class: "kanban-status-options" }, ki = ["id"], pi = {
  key: 2,
  class: "kanban-issue-approval"
}, hi = { key: 0 }, gi = { class: "kx-head-sub" }, wi = { class: "kanban-issue-form-actions" }, $i = { class: "kanban-issue-fields" }, xi = { class: "kx-head-sub" }, Ci = {
  key: 8,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, Si = { class: "kx-head-sub" }, Ni = /* @__PURE__ */ Ce({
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
  setup(t, { expose: f, emit: u }) {
    const r = Xe(), i = t, h = u, v = ce(), g = ce(), C = E(!1), k = ce(), b = ce(), D = ce(), O = Xl(() => i.surface), G = E(), F = E(!1), I = E(), p = E(!1);
    function S(a) {
      p.value = a.currentTarget.scrollTop > 0;
    }
    const q = Je(), R = ft(), N = ft(), T = Yt(/* @__PURE__ */ new Map()), j = z(() => i.issue ? T.get(i.issue) : void 0), te = z(() => j.value?.saving ?? !1), J = z(() => j.value?.command.uncertain ?? !1), V = z(() => te.value || J.value), W = z(() => da(i.schema)), L = z(() => {
      const a = i.summaryItem;
      if (v.value?.item.id === i.issue) return v.value?.item;
      if (!a || a.id !== i.issue || ge(b.value)) return;
      const { id: d, key: o, type: A, state: Y, version: U, parent: Q } = a, B = { title: ca(a) };
      Object.hasOwn(a.values, "assignee") && (B.assignee = dt(a.values.assignee));
      const ie = Object.fromEntries(Object.keys(B).map((he) => [he, "visible"]));
      return { id: d, key: o, type: A, state: Y, version: U, parent: Q, values: B, value_states: ie };
    }), ae = z(() => W.value.item_types.find((a) => a.id === L.value?.type)), Ae = z(() => W.value.processes.find((a) => a.id === ae.value?.process)), re = z(() => Ae.value?.states.find((a) => a.id === L.value?.state)), ue = z(() => L.value ? va(W.value, L.value) : []), Se = z(() => ue.value.filter((a) => v.value?.field_edit?.[a.code] === "editable")), ve = z(() => ue.value.filter((a) => ma(a) || re.value?.require?.includes(a.code))), Oe = z(() => ue.value.filter((a) => !ve.value.includes(a))), me = xe(async (a) => {
      const d = i.issue;
      if (!d) return { rows: [] };
      const o = i.board.board_id, A = await i.work.boardRead(o, "list_links", { item: { id: d }, limit: 50, after: a });
      return { rows: await nl(i.work, o, il(W.value, o, d, A.links)), after: A.after };
    }, (a) => JSON.stringify([a.type, a.outward, a.board, a.item])), ye = z(() => ol(W.value, me.rows.value)), m = E();
    function c() {
      G.value?.hide(), m.value?.openLinkForm("blocks:inward");
    }
    const n = z(() => v.value ? fa(W.value, v.value, ye.value.map((a) => a.peer.key)) : []), K = z(() => ue.value.find((a) => a.code === "title") ?? ue.value.find((a) => a.code === "name")), ke = z(() => ue.value.find((a) => a.code === "description")), Pt = z(() => ve.value.filter((a) => !["title", "name", "description"].includes(a.code))), le = ce(), de = z(() => i.board.access.write && v.value?.access.write === !0), Lt = z(() => i.summaryAssignee && dt(i.summaryItem?.values.assignee));
    function Ze(a) {
      const d = Lt.value, o = He(a);
      if (d && o?.id === d.id && o.kind === d.kind) return i.summaryAssignee;
    }
    const At = xt(() => [
      ...ue.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => L.value?.values[a.code]),
      ...L.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Ze(a))), Ot = (a) => Ze(a) ?? At(a), X = E(), It = z(() => W.value.fields.filter((a) => X.value?.fields.includes(a.code))), Mt = z(() => i.plannedMove?.operations.find((a) => a.op === "transition"));
    function Ye() {
      v.value = void 0, g.value = void 0, X.value = void 0, le.value = void 0;
    }
    function Qe(a) {
      ge(a) && (R(), N(), Ye(), C.value = !1, b.value = a, h("denied", a));
    }
    async function _e(a) {
      const d = N();
      if (k.value = void 0, g.value = void 0, !!a)
        try {
          const o = await mt(i.work, i.board.board_id, a);
          d() && (g.value = o.item);
        } catch (o) {
          d() && !ge(o) && (k.value = o);
        }
    }
    let Ue = Promise.resolve();
    function pe(a, d = !1, o) {
      return Ue = Dt(a, d, o);
    }
    async function qt(a, d) {
      pe(a, !1, d);
      let o;
      do
        await (o = Ue);
      while (o !== Ue);
    }
    async function Dt(a, d = !1, o) {
      const A = i.issue;
      if (!A) return;
      const Y = R();
      C.value = !0, b.value = void 0;
      try {
        const U = i.board.board_id, Q = i.board.access.write, ie = await ((d ? i.initialIssue?.(U, A, Q, a) : void 0) ?? mt(i.work, U, A, Q, a, o));
        if (!Y()) return;
        v.value = ie, me.load(), !ie.access.write && !J.value && (X.value = void 0, le.value = void 0), (a === void 0 || g.value?.id !== ie.item.parent) && _e(ie.item.parent);
        const he = Mt.value;
        if (he && he.item === A && !X.value) {
          const ot = $t(ie.transitions).find((qe) => qe.id === he.transition && qe.region === he.region);
          ot ? st(ot, i.plannedMove?.operations.map((qe) => ({ ...qe }))) : D.value = new Error("It cannot move to that status. Review the workflow and try again.");
        }
      } catch (U) {
        Y() && (b.value = U, Qe(U));
      } finally {
        Y() && (C.value = !1);
      }
    }
    f({
      openedItem: z(() => v.value?.item),
      refresh: (a) => {
        if (i.issue && !ge(b.value)) return pe(a);
      }
    });
    function Et(a) {
      R(), N(), G.value?.hide(), Ye(), me.reset(), C.value = !1, k.value = void 0, b.value = void 0, D.value = j.value?.problem, a && (pe(i.sequence, !0), Re(() => {
        I.value?.focus({ preventScroll: !0 });
        const d = I.value?.parentElement;
        d && (d.scrollTop = 0);
      }));
    }
    be(
      [() => i.issue, () => i.sequence, () => i.board.access.write, () => i.plannedMove],
      ([a, d, o, A], [Y, U, Q, B]) => {
        a !== Y ? Et(a) : a && (d !== U || o !== Q || A && A !== B) && pe(d);
      },
      { immediate: !0 }
    ), Qt(() => {
      R(), N();
    });
    function et(a, d) {
      V.value || h("open", a, d);
    }
    function tt(a, d) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), d && et(d));
    }
    function Nt(a) {
      tt(a, g.value?.id);
    }
    function at() {
      V.value || h("close");
    }
    function Kt() {
      I.value?.focus({ preventScroll: !0 }), pe();
    }
    async function Bt() {
      const a = L.value;
      if (!a || V.value) return;
      D.value = void 0;
      let d;
      try {
        d = await Jl(i.work, i.board.board_id, a, r.value);
      } catch (A) {
        i.issue === a.id && (D.value = A);
        return;
      }
      await $a.confirm({
        header: "Delete " + r.value.one,
        message: d,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await fe([{ op: "delete", item: a.id }], () => h("close"));
    }
    let lt = !1;
    function Tt() {
      lt = F.value;
    }
    function Vt(a) {
      a.defaultPrevented || V.value || (lt ? G.value?.hide() : X.value ? je() : at());
    }
    function Ft(a) {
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
        name: Ot,
        onEdit: () => Ft(a),
        onInput: Ut,
        onCommit: jt,
        onCancel: Me
      };
    }
    function Ut(a) {
      le.value && (le.value = { ...le.value, value: a });
    }
    function Me() {
      le.value = void 0, D.value = void 0;
    }
    async function jt() {
      const a = le.value;
      if (!a || V.value) return;
      if (!Se.value.some((o) => o.code === a.field)) return Me();
      const d = ya(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!d.values && !d.clear) return Me();
      await fe([{ op: "set", item: a.item.id, expect_version: a.item.version, ...d }], Me);
    }
    function je() {
      X.value = void 0, D.value = void 0, i.plannedMove && h("moveFinished");
    }
    function nt(a) {
      return [q, "transition", a.id, a.region].filter(Boolean).join("-");
    }
    function Wt(a) {
      G.value?.hide(), st(a);
    }
    function Ht() {
      G.value?.hide(), L.value && fe([{ op: "approve", item: L.value.id, visit: L.value.visit, decision: "approve" }]);
    }
    async function fe(a, d, o = !1) {
      if (!de.value || te.value || !L.value || J.value && !o) return !1;
      const A = L.value.id, Y = i.board.board_id, U = j.value ?? {
        command: new ka((B) => ga(i.work, Y, B)),
        saving: !1,
        success: d,
        removes: a.some((B) => B.op === "delete")
      };
      T.set(A, { ...U, saving: !0 }), D.value = void 0;
      let Q;
      try {
        const B = await U.command.submit({ ops: a }), ie = B.seq ?? B.as_of;
        return i.issue === A && (U.success?.(), U.removes || await qt(ie, B.token)), h("changed", ie, !1, B.token), !0;
      } catch (B) {
        return Q = B, i.issue === A && (D.value = B, ge(B) && (v.value && (v.value = { ...v.value, access: { ...v.value.access, write: !1 }, field_edit: void 0 }), await pe())), ge(B) && h("denied", B), !1;
      } finally {
        U.command.uncertain ? T.set(A, { ...U, saving: !1, problem: Q }) : T.delete(A);
      }
    }
    async function Jt() {
      J.value && await fe([], void 0, !0);
    }
    function st(a, d) {
      if (!v.value || !de.value || V.value) return;
      const o = pa(W.value, v.value, a.id, a.region);
      if (!o) return;
      const A = v.value.item, [Y, ...U] = d ?? [{ op: "transition", item: A.id, transition: a.id, region: a.region }], Q = [{ ...Y, expect_version: A.version }, ...U];
      !o.length && !d ? fe(Q) : X.value = { fields: o.map((B) => B.code), values: {}, operations: Q };
    }
    function Gt() {
      const a = X.value;
      if (!a || !de.value || V.value || a.fields.some((A) => !ha(a.values[A]))) return;
      const [d, ...o] = a.operations;
      fe([{ ...d, values: a.values }, ...o], je);
    }
    return (a, d) => t.issue ? (l(), s("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": t.fullPage || void 0,
      style: gt({ "--kanban-issue-width": e(O).width.value + "px" }),
      role: t.fullPage ? "region" : "dialog",
      "aria-labelledby": e(q) + "-identity",
      onKeydownCapture: Be(Tt, ["esc"]),
      onKeydown: Be(Vt, ["esc"])
    }, [
      t.fullPage ? y("", !0) : (l(), s("div", {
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
      }, null, 40, Yl)),
      $("div", {
        id: e(q) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": p.value || void 0,
        onScrollPassive: S
      }, [
        $("header", _l, [
          L.value ? (l(), M(ba, {
            key: 0,
            type: L.value.type,
            label: ae.value?.title
          }, null, 8, ["type", "label"])) : y("", !0),
          $("div", {
            id: e(q) + "-identity",
            ref_key: "header",
            ref: I,
            class: "kx-drawer-title kanban-issue-identity",
            tabindex: "-1"
          }, [
            $("span", null, w(L.value?.key ?? e(r).One + " details"), 1)
          ], 8, ei),
          ae.value ? (l(), s("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: ae.value.title
          }, w(ae.value.title), 9, ti)) : y("", !0),
          $("div", ai, [
            L.value ? (l(), M(e(P), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": t.fullPage ? "Open side panel" : "Open full page",
              title: t.fullPage ? "Open side panel" : "Open full page",
              disabled: V.value,
              onClick: d[6] || (d[6] = (o) => h("fullPage", !t.fullPage))
            }, {
              icon: Z(() => [
                x(e(_), {
                  icon: t.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : y("", !0),
            L.value ? (l(), M(e(P), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: t.copyStatus || "Copy link",
              onClick: d[7] || (d[7] = (o) => h("copy"))
            }, {
              icon: Z(() => [
                x(e(_), {
                  icon: t.copyStatus?.endsWith(" link copied.") ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : y("", !0),
            v.value?.access.delete ? (l(), M(e(P), {
              key: 2,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Delete " + e(r).one,
              title: "Delete " + e(r).one,
              disabled: V.value,
              onClick: Bt
            }, {
              icon: Z(() => [
                x(e(_), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : y("", !0),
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
        $("div", li, [
          b.value ? (l(), s("div", ii, [
            ne(w(e(oe)(b.value, W.value).message) + " ", 1),
            x(e(P), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry",
              onClick: Kt
            })
          ])) : y("", !0),
          C.value && !L.value ? (l(), M(ct, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : y("", !0),
          L.value ? (l(), s(H, { key: 2 }, [
            L.value.parent ? (l(), s("nav", ni, [
              x(e(_), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              g.value ? (l(), s("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Ve) + "/" + e(Fe)(t.board.board_id, g.value.id),
                "aria-disabled": V.value || void 0,
                onClick: Nt
              }, w(g.value.key) + " · " + w(e(se)(g.value)), 9, si)) : k.value ? (l(), s(H, { key: 1 }, [
                d[12] || (d[12] = $("span", null, "The parent could not be loaded.", -1)),
                x(e(P), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: d[8] || (d[8] = (o) => _e(L.value.parent))
                })
              ], 64)) : (l(), s("span", oi, "Loading parent issue…"))
            ])) : y("", !0),
            K.value ? (l(), M(De, Ne({ key: 1 }, Ie(K.value), {
              heading: e(se)(L.value)
            }), null, 16, ["heading"])) : (l(), s("h2", ri, w(e(se)(L.value)), 1)),
            D.value ? (l(), s("div", ui, [
              ne(w(e(oe)(D.value, W.value).message) + " ", 1),
              e(oe)(D.value, W.value).code ? (l(), s("small", di, w(e(oe)(D.value, W.value).code), 1)) : y("", !0),
              J.value ? (l(), M(e(P), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: te.value,
                onClick: Jt
              }, null, 8, ["loading"])) : y("", !0)
            ])) : y("", !0),
            ye.value.length ? (l(), s("div", ci, [
              x(e(_), {
                icon: "tabler:ban",
                "aria-hidden": "true"
              }),
              d[13] || (d[13] = $("span", null, "Blocked by", -1)),
              $("ul", null, [
                (l(!0), s(H, null, ee(ye.value, (o) => (l(), s("li", {
                  key: o.item
                }, [
                  $("a", {
                    class: "kanban-issue-link",
                    href: e(Ve) + "/" + e(Fe)(o.board, o.item),
                    title: e(se)(o.peer),
                    onClick: (A) => tt(A, o.item)
                  }, w(o.peer.key) + " · " + w(e(se)(o.peer)), 9, vi),
                  $("small", null, w(e($e)(W.value, o.peer)), 1)
                ]))), 128))
              ])
            ])) : y("", !0),
            $("dl", mi, [
              $("div", null, [
                d[14] || (d[14] = $("dt", { class: "kx-head-sub" }, "Status", -1)),
                $("dd", null, [
                  de.value && (n.value.length || L.value.gate?.can_approve) ? (l(), s("div", fi, [
                    x(e(P), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e($e)(W.value, L.value),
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
                        }, null, 8, bi),
                        $("span", null, w(e($e)(W.value, L.value)), 1),
                        x(e(_), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    x(e(Ca), {
                      ref_key: "statusPopover",
                      ref: G,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: d[10] || (d[10] = (o) => F.value = !0),
                      onHide: d[11] || (d[11] = (o) => F.value = !1)
                    }, {
                      default: Z(() => [
                        $("ul", yi, [
                          (l(!0), s(H, null, ee(n.value, ({ edge: o, reason: A, needsBlocker: Y }, U) => (l(), s("li", {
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
                              onClick: (Q) => !A && Wt(o)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            A ? (l(), s("small", {
                              key: 0,
                              id: nt(o)
                            }, w(A), 9, ki)) : y("", !0),
                            Y ? (l(), M(e(P), {
                              key: 1,
                              type: "button",
                              text: "",
                              size: "small",
                              label: "Link what blocks it",
                              onClick: c
                            })) : y("", !0)
                          ]))), 128))
                        ]),
                        L.value.gate?.can_approve ? (l(), M(e(P), {
                          key: 0,
                          type: "button",
                          text: "",
                          severity: "secondary",
                          size: "small",
                          label: "Approve",
                          onClick: Ht
                        })) : y("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (l(), M(Ra, {
                    key: 1,
                    label: e($e)(W.value, L.value),
                    tone: e(vt)(re.value)
                  }, null, 8, ["label", "tone"])),
                  L.value.gate ? (l(), s("small", pi, [
                    ne(w(L.value.gate.approvals.filter((o) => o.decision === "approve").length) + " approvals", 1),
                    re.value?.release_when?.approvals ? (l(), s("span", hi, " of " + w(re.value.release_when.approvals.min) + " required", 1)) : y("", !0)
                  ])) : y("", !0)
                ])
              ]),
              (l(!0), s(H, null, ee(Pt.value, (o) => (l(), s("div", {
                key: o.code
              }, [
                $("dt", gi, w(o.title), 1),
                $("dd", null, [
                  x(De, Ne({ ref_for: !0 }, Ie(o)), null, 16)
                ])
              ]))), 128))
            ]),
            C.value && !v.value ? (l(), M(ct, {
              key: 5,
              variant: "issue",
              label: "Loading " + e(r).one + " details…"
            }, null, 8, ["label"])) : y("", !0),
            X.value ? (l(), s("form", {
              key: 6,
              class: "kanban-issue-edit",
              onSubmit: Le(Gt, ["prevent"])
            }, [
              d[15] || (d[15] = $("h3", null, "Confirm status change", -1)),
              (l(!0), s(H, null, ee(It.value, (o) => (l(), M(Ct, {
                key: o.code,
                modelValue: X.value.values[o.code],
                "onUpdate:modelValue": (A) => X.value.values[o.code] = A,
                field: o,
                work: t.work,
                board: t.board.board_id,
                required: "",
                disabled: V.value || !de.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              $("div", wi, [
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
            ], 32)) : y("", !0),
            Oe.value.length ? (l(), M(xa, {
              key: 7,
              label: "More fields"
            }, {
              default: Z(() => [
                $("dl", $i, [
                  (l(!0), s(H, null, ee(Oe.value, (o) => (l(), s("div", {
                    key: o.code
                  }, [
                    $("dt", xi, w(o.title), 1),
                    $("dd", null, [
                      x(De, Ne({ ref_for: !0 }, Ie(o)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : y("", !0),
            ke.value ? (l(), s("section", Ci, [
              $("h3", Si, w(ke.value.title), 1),
              x(De, _t(ea(Ie(ke.value))), null, 16)
            ])) : y("", !0),
            v.value ? (l(), M(Hl, {
              key: 9,
              ref_key: "streams",
              ref: m,
              links: e(me),
              item: v.value.item,
              schema: W.value,
              board: t.board.board_id,
              work: t.work,
              writable: de.value,
              locked: V.value || !!X.value,
              sequence: t.sequence,
              submit: fe,
              onOpen: et,
              onDenied: Qe
            }, null, 8, ["links", "item", "schema", "board", "work", "writable", "locked", "sequence"])) : y("", !0),
            v.value ? ta(a.$slots, "extensions", {
              issue: v.value.item
            }, void 0, void 0, 10) : y("", !0)
          ], 64)) : y("", !0)
        ])
      ], 40, Ql)
    ], 44, Zl)) : y("", !0);
  }
});
export {
  Ni as default
};
