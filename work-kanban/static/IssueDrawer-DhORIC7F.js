import { defineComponent as Ce, ref as M, computed as P, openBlock as l, createElementBlock as s, Fragment as j, renderList as _, createBlock as I, unref as e, withCtx as Y, createElementVNode as x, toDisplayString as $, createCommentVNode as y, watch as be, nextTick as ze, withKeys as Ke, createVNode as C, isRef as rt, createTextVNode as ne, useId as Ge, onMounted as Jt, withModifiers as Ae, createSlots as Xt, shallowRef as ce, normalizeClass as ut, shallowReactive as Zt, onScopeDispose as Yt, normalizeStyle as Qt, mergeProps as je, normalizeProps as _t, guardReactiveProps as ea, renderSlot as ta } from "vue";
import { e as He, _ as gt, g as aa, r as la, a as xe, b as oe, i as Be, w as wt, q as Je, u as Xe, t as se, h as ia, j as $t, k as na, l as sa, m as Ve, n as Fe, s as $e, c as oa, o as ge, v as ra, x as dt, y as ua, z as da, A as ca, B as va, C as ct, D as vt, E as mt, F as ma, K as fa, G as ba, p as ya, d as ka, H as ft } from "./kanban-page-CeK3z3OE.js";
import { Icon as Q } from "@iconify/vue";
import { api as pa, host as ha } from "@wippy-fe/proxy";
import { _ as ga } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import R from "primevue/button";
import wa from "primevue/popover";
import { d as $a, _ as xa } from "./date-CsTbeVRO.js";
import { _ as xt, a as Ct, e as Ne, r as Re, b as bt } from "./FieldControl.vue_vue_type_script_setup_true_lang-DBgdD_FT.js";
import St from "primevue/tag";
import yt from "primevue/select";
const Ca = {
  key: 0,
  class: "issue-field-values"
}, Sa = { dir: "auto" }, za = {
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
    const b = t, d = M(!1), r = P(() => Array.isArray(b.value) ? b.value.slice(0, d.value ? void 0 : 4) : []), i = P(() => b.marks && !Array.isArray(b.value) ? He(b.value) : void 0), h = P(() => Array.isArray(b.value) ? b.value.length - 4 : 0);
    function m(g) {
      if (g == null || g === "") return "—";
      const S = He(g);
      if (S) return b.name?.(S) ?? (S.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof g == "object") return "Referenced item";
      if (typeof g == "boolean") return g ? "Yes" : "No";
      const k = b.field?.options?.find((p) => p.id === g);
      return k ? k.label ?? k.id : b.field?.form === "time" && typeof g == "string" ? $a(g) : String(g);
    }
    return (g, S) => Array.isArray(t.value) && t.value.length ? (l(), s("span", Ca, [
      (l(!0), s(j, null, _(r.value, (k, p) => (l(), I(e(St), {
        key: p,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: Y(() => [
          x("span", Sa, $(m(k)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      h.value > 0 ? (l(), I(e(R), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: d.value ? "Show fewer" : "Show " + h.value + " more",
        "aria-label": (d.value ? "Show fewer " : "Show " + h.value + " more ") + (t.field?.title ?? "values"),
        "aria-expanded": d.value,
        onClick: S[0] || (S[0] = (k) => d.value = !d.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : y("", !0)
    ])) : i.value ? (l(), I(gt, {
      key: 1,
      id: i.value.id,
      name: m(i.value),
      text: ""
    }, null, 8, ["id", "name"])) : t.marks && t.field?.code === "priority" && typeof t.value == "string" && t.value ? (l(), I(aa, {
      key: 2,
      priority: t.value,
      label: m(t.value),
      text: ""
    }, null, 8, ["priority", "label"])) : (l(), s("span", za, $(m(Array.isArray(t.value) ? void 0 : t.value)), 1));
  }
}), Ra = {
  key: 0,
  class: "kanban-issue-form-actions"
}, Pa = {
  key: 1,
  class: "kanban-rich-field"
}, Aa = ["aria-disabled"], La = {
  key: 2,
  class: "kanban-rich-empty"
}, Oa = ["aria-label", "title", "aria-disabled"], Ia = {
  key: 2,
  class: "kanban-issue-title"
}, qa = {
  class: "kx-title",
  dir: "auto"
}, Ma = ["aria-label", "title", "aria-disabled"], Da = { key: 3 }, Ea = ["aria-label", "aria-disabled"], Na = {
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
    const d = t, r = b, i = M(), h = M(), m = M(), g = P(() => Array.isArray(d.value) && d.value.length > 4), S = P(() => la.includes(d.field.code)), k = P(() => typeof d.value == "string" ? d.value : "");
    let p = !1;
    be(() => d.editing, async (z) => {
      await ze(), z ? m.value?.focus() : p && h.value?.focus({ preventScroll: !0 }), p = !1;
    });
    function q(z) {
      z.relatedTarget instanceof Node && i.value?.contains(z.relatedTarget) || ze(() => {
        d.editing && r("commit");
      });
    }
    function O(z) {
      d.saving || (z.preventDefault(), z.stopPropagation(), p = !0, r("cancel"));
    }
    function H(z) {
      d.saving || z.shiftKey || z.isComposing || !(z.target instanceof Element) || z.target.closest("button, wc-principal-picker") || S.value && !z.metaKey && !z.ctrlKey || (z.target instanceof HTMLTextAreaElement && z.preventDefault(), ze(() => {
        i.value?.querySelector('[aria-expanded="true"]') || F();
      }));
    }
    function F() {
      d.editing && (p = !0, r("commit"));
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
      C(xt, {
        ref_key: "control",
        ref: m,
        field: t.field,
        "model-value": t.value,
        board: t.board,
        work: t.work,
        inline: "",
        disabled: t.saving,
        "onUpdate:modelValue": v[0] || (v[0] = (w) => r("input", w)),
        onChosen: v[1] || (v[1] = (w) => ze(F))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      S.value ? (l(), s("div", Ra, [
        C(e(R), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: t.saving,
          onClick: v[2] || (v[2] = (w) => {
            rt(p) ? p.value = !0 : p = !0, r("cancel");
          })
        }, null, 8, ["disabled"]),
        C(e(R), {
          type: "button",
          label: "Save",
          size: "small",
          loading: t.saving,
          onClick: v[3] || (v[3] = (w) => {
            rt(p) ? p.value = !0 : p = !0, r("commit");
          })
        }, null, 8, ["loading"])
      ])) : y("", !0)
    ], 544)) : S.value && t.heading === void 0 ? (l(), s("div", Pa, [
      k.value ? (l(), I(Ct, {
        key: 0,
        source: k.value,
        collapsible: t.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : t.editable ? (l(), s("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": t.saving || void 0,
        onClick: v[4] || (v[4] = (w) => !t.saving && r("edit"))
      }, "Add " + $(t.field.title.toLowerCase()) + "…", 9, Aa)) : (l(), s("p", La, "No " + $(t.field.title.toLowerCase()) + ".", 1)),
      t.editable && k.value ? (l(), s("button", {
        key: 3,
        ref_key: "trigger",
        ref: h,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: v[5] || (v[5] = (w) => !t.saving && r("edit"))
      }, [
        C(e(Q), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Oa)) : y("", !0)
    ])) : t.heading !== void 0 ? (l(), s("div", Ia, [
      x("h2", qa, $(t.heading), 1),
      t.editable ? (l(), s("button", {
        key: 0,
        ref_key: "trigger",
        ref: h,
        type: "button",
        class: "kx-iconbtn kx-focus-outline",
        "aria-label": "Edit " + t.field.title,
        title: "Edit " + t.field.title,
        "aria-disabled": t.saving || void 0,
        onClick: v[6] || (v[6] = (w) => !t.saving && r("edit"))
      }, [
        C(e(Q), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, Ma)) : y("", !0)
    ])) : (l(), s("div", Da, [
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
        onClick: v[7] || (v[7] = (w) => !t.saving && r("edit"))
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
      ], 8, Ea)) : (l(), s("span", Na, [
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
async function Ka() {
  const { data: t } = await pa.get("/api/v1/user/me");
  return t.user?.id;
}
function zt() {
  const t = Ee ?? Ka();
  return Ee = t, t.catch(() => {
    Ee === t && (Ee = void 0);
  }), t;
}
const Ba = {
  passed: { label: "Passed", severity: "success" },
  failed: { label: "Failed", severity: "danger" },
  canceled: { label: "Canceled", severity: "secondary" }
};
function kt(t) {
  return t.outcome ? Ba[t.outcome] ?? { label: t.outcome.replace(/_/g, " "), severity: "secondary" } : t.retry_at ? { label: "Retry scheduled", severity: "warn" } : { label: "Running", severity: "info" };
}
function Va(t) {
  if (typeof t == "string")
    try {
      const b = new URL(t);
      return b.protocol === "https:" || b.protocol === "http:" ? b.href : void 0;
    } catch {
      return;
    }
}
function Fa(t, b) {
  const d = b.find((i) => i.code === t)?.title;
  if (d) return d;
  const r = t.replace(/[_-]+/g, " ").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : t;
}
function pt(t, b = []) {
  return Object.entries(t.outputs ?? {}).map(([d, r]) => ({
    key: Fa(d, b),
    text: typeof r == "string" ? r : JSON.stringify(r),
    href: Va(r)
  }));
}
function Ta(t, b) {
  const d = t.item_types.find((r) => r.id === b)?.process;
  return t.processes.some((r) => r.id === d && r.states.some((i) => i.kind === "automated"));
}
const Ua = { class: "issue-runs" }, ja = {
  key: 0,
  role: "status",
  class: "kanban-issue-pending"
}, Wa = {
  key: 1,
  role: "alert"
}, Ha = {
  key: 2,
  class: "kanban-rich-empty"
}, Ga = {
  key: 3,
  class: "issue-stream-list issue-run-list"
}, Ja = { class: "issue-run-head" }, Xa = ["title"], Za = ["datetime", "title"], Ya = {
  key: 0,
  class: "issue-run-outputs"
}, Qa = ["title"], _a = ["href"], el = /* @__PURE__ */ Ce({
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
    const d = t, r = b, i = M(Date.now()), h = xe(async (g) => {
      const S = await d.work.boardRead(
        d.board,
        "list_stage_runs",
        { item: { id: d.item.id }, limit: Be, after: g }
      );
      return { rows: wt(S.stage_runs), after: S.after };
    }, (g) => g.visit + ":" + g.attempt, (g) => r("denied", g)), m = P(() => new Map(d.schema.processes.flatMap((g) => g.states.map((S) => [S.id, S.name]))));
    return be([() => d.item.id, () => d.sequence], ([g], [S]) => {
      i.value = Date.now(), g !== S && h.reset(), h.load();
    }, { immediate: !0 }), (g, S) => (l(), s("div", Ua, [
      e(h).pending.value && !e(h).loaded.value ? (l(), s("p", ja, "Loading runs…")) : y("", !0),
      e(h).error.value ? (l(), s("div", Wa, [
        ne($(e(oe)(e(h).error.value).message) + " ", 1),
        C(e(R), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: S[0] || (S[0] = (k) => e(h).retry())
        })
      ])) : e(h).loaded.value && !e(h).rows.value.length ? (l(), s("p", Ha, "No runs yet.")) : y("", !0),
      e(h).rows.value.length ? (l(), s("ol", Ga, [
        (l(!0), s(j, null, _(e(h).rows.value, (k) => (l(), s("li", {
          key: k.visit + ":" + k.attempt,
          class: "issue-run"
        }, [
          x("div", Ja, [
            x("span", {
              class: "issue-run-title",
              title: (m.value.get(k.state) ?? k.state) + ", attempt " + k.attempt
            }, $(m.value.get(k.state) ?? k.state) + " · Attempt " + $(k.attempt), 9, Xa),
            C(e(St), {
              value: e(kt)(k).label,
              severity: e(kt)(k).severity
            }, null, 8, ["value", "severity"]),
            x("time", {
              datetime: k.finished_at ?? k.started_at,
              title: e(Ne)(k.finished_at ?? k.started_at)
            }, $(e(Re)(k.finished_at ?? k.started_at, i.value)), 9, Za)
          ]),
          e(pt)(k, t.schema.fields).length ? (l(), s("dl", Ya, [
            (l(!0), s(j, null, _(e(pt)(k, t.schema.fields), (p) => (l(), s(j, {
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
                }, $(p.text), 9, _a)) : (l(), s(j, { key: 1 }, [
                  ne($(p.text), 1)
                ], 64))
              ], 8, Qa)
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
function tl(t, b, d, r) {
  return r.map((i) => {
    const h = "item" in i.source && i.source.board === b && i.source.item === d, m = t.relation_types.find((S) => S.id === i.type), g = h ? i.target : i.source;
    return {
      type: i.type,
      outward: h,
      label: (h ? m?.outward : m?.inward) ?? i.type,
      ..."item" in g ? { item: g.item, board: g.board } : {}
    };
  });
}
async function al(t, b, d) {
  const r = [...new Set(d.filter((m) => m.item && m.board === b).map((m) => m.item))];
  if (!r.length) return d;
  const i = await Je(t, b, { where: { field: "id", op: "in", value: r }, limit: r.length }), h = new Map(i.rows.map((m) => [m.id, m]));
  return d.map((m) => m.item && m.board === b ? { ...m, peer: h.get(m.item) } : m);
}
function ll(t, b) {
  const d = t.processes.find((i) => i.id === t.item_types.find((h) => h.id === b.type)?.process);
  return (typeof b.state == "string" ? [b.state] : Object.values(b.state)).some((i) => !["completed", "canceled"].includes(d?.states.find((h) => h.id === i)?.category ?? ""));
}
function il(t, b) {
  return b.filter((d) => d.type === "blocks" && !d.outward && d.peer && ll(t, d.peer));
}
function nl(t) {
  return t.relation_types.flatMap(({ id: b, outward: d, inward: r, symmetric: i }) => [
    ...i ? [] : [{ id: b + ":inward", type: b, outward: !1, label: r }],
    { id: b + ":outward", type: b, outward: !0, label: d }
  ]);
}
function sl(t, b, d) {
  const [r, i] = b.outward ? [t, d] : [d, t];
  return { op: "link", item: r, type: b.type, target: { item: i } };
}
function ht(t, b, d) {
  if (d.item) {
    if (d.outward) return { op: "unlink", item: b, type: d.type, target: { item: d.item, board: d.board } };
    if (d.board === t) return { op: "unlink", item: d.item, type: d.type, target: { item: b } };
  }
}
const ol = ["aria-label"], rl = { class: "issue-link-actions" }, ul = /* @__PURE__ */ Ce({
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
    const d = Xe(), r = t, i = b, h = Ge(), m = P(() => nl(r.schema)), g = M(r.relation ?? m.value[0]?.id), S = P(() => m.value.find((z) => z.id === g.value)), k = M(), p = xe((z) => Je(r.work, r.board, {
      order: [{ field: "rank", dir: "asc" }],
      limit: Be,
      after: z
    }), (z) => z.id), q = M(), O = P(() => {
      const z = new Set(r.linked.filter((w) => w.type === S.value?.type && w.outward === S.value.outward).map((w) => w.item));
      return (q.value && !p.rows.value.some((w) => w.id === q.value.id) ? [q.value, ...p.rows.value] : p.rows.value).filter((w) => w.id !== r.item && !z.has(w.id)).map((w) => ({ id: w.id, label: w.key + " " + se(w) }));
    });
    be(O, (z) => {
      k.value && !z.some((v) => v.id === k.value) && (k.value = void 0);
    }), Jt(() => {
      p.load();
    });
    async function H(z) {
      const v = z.trim().toUpperCase();
      !/^[A-Z][A-Z0-9]*-\d+$/.test(v) || p.rows.value.some((w) => w.key === v) || (q.value = await ia(r.work, r.board, v).then((w) => w.item, () => {
      }));
    }
    function F() {
      S.value && k.value && !r.locked && i("link", sl(r.item, S.value, k.value));
    }
    return (z, v) => (l(), s("form", {
      class: "issue-link-form",
      "aria-label": "Link " + e(d).a,
      onSubmit: Ae(F, ["prevent"])
    }, [
      C(e(yt), {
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
      C(e(yt), {
        modelValue: k.value,
        "onUpdate:modelValue": v[2] || (v[2] = (w) => k.value = w),
        "input-id": e(h) + "-issue",
        "aria-label": e(d).One,
        options: O.value,
        "option-label": "label",
        "option-value": "id",
        filter: "",
        size: "small",
        placeholder: "Choose " + e(d).a,
        "filter-placeholder": "Title or key",
        loading: e(p).pending.value,
        disabled: t.locked,
        class: "issue-field-select",
        "empty-message": "No other " + e(d).many,
        "empty-filter-message": "No match. Type a full key to find any other.",
        onFilter: v[3] || (v[3] = (w) => H(w.value))
      }, Xt({ _: 2 }, [
        e(p).after.value || e(p).error.value ? {
          name: "footer",
          fn: Y(() => [
            C(e(R), {
              type: "button",
              size: "small",
              text: "",
              loading: e(p).pending.value,
              label: e(p).error.value ? e(oe)(e(p).error.value).message + " Retry" : "Load more " + e(d).many,
              onClick: v[1] || (v[1] = Ae((w) => e(p).error.value ? e(p).retry() : e(p).load(!0), ["stop"]))
            }, null, 8, ["loading", "label"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["modelValue", "input-id", "aria-label", "options", "placeholder", "loading", "disabled", "empty-message"]),
      x("div", rl, [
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
    ], 40, ol));
  }
}), dl = ["aria-label"], cl = ["id"], vl = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, ml = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, fl = {
  key: 2,
  role: "alert"
}, bl = {
  key: 3,
  role: "alert"
}, yl = {
  key: 4,
  class: "kanban-rich-empty"
}, kl = {
  key: 5,
  class: "issue-timeline"
}, pl = { class: "issue-comment-card" }, hl = { class: "issue-comment-head" }, gl = ["datetime", "title"], wl = ["title"], $l = {
  key: 1,
  class: "issue-comment-actions"
}, xl = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, Cl = { class: "issue-event-text" }, Sl = ["datetime", "title"], zl = ["id"], Rl = {
  key: 0,
  role: "status"
}, Pl = {
  key: 1,
  role: "alert"
}, Al = { key: 2 }, Ll = {
  key: 3,
  class: "issue-stream-list"
}, Ol = ["href", "onClick"], Il = { class: "issue-section-head" }, ql = {
  key: 6,
  role: "status"
}, Ml = {
  key: 7,
  role: "alert"
}, Dl = { key: 8 }, El = {
  key: 9,
  class: "issue-stream-list"
}, Nl = { class: "issue-link-relation" }, Kl = ["href", "title", "aria-label", "onClick"], Bl = {
  key: 1,
  class: "issue-link-hidden"
}, Vl = { key: 2 }, Fl = ["id"], Tl = /* @__PURE__ */ Ce({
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
  setup(t, { expose: b, emit: d }) {
    const r = Xe(), i = t, h = d, m = Ge(), g = P(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...Ta(i.schema, i.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), S = M("activity"), k = M(), p = M(""), q = ce([]), O = M("all"), H = M(), F = M(), z = M(""), v = ce([]), w = M(Date.now());
    zt().then((f) => {
      H.value = f;
    }, () => {
    });
    const J = () => ({ item: { id: i.item.id }, limit: Be }), ee = (f) => h("denied", f), D = xe(async (f) => {
      const c = await i.work.boardRead(i.board, "list_comments", { ...J(), after: f });
      return { rows: c.comments, after: c.after };
    }, (f) => f.id, ee), K = xe(async (f) => {
      const c = await i.work.boardRead(i.board, "list_history", { ...J(), before: f });
      return { rows: c.entries, after: c.next };
    }, (f) => f.seq + ":" + f.n, ee), T = xe((f) => Je(i.work, i.board, {
      where: { field: "parent", op: "eq", value: i.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Be,
      after: f
    }), (f) => f.id, ee), te = $t(() => [
      ...D.rows.value.map((f) => f.author),
      ...K.rows.value.map((f) => f.actor)
    ]), W = P(() => i.links), B = P(() => W.value.rows.value);
    function U(f) {
      ae("relationships"), k.value = f ?? "";
    }
    b({ openLinkForm: U });
    function A(f) {
      const c = ht(i.board, i.item.id, f);
      c && i.submit([c]);
    }
    function ae(f, c = !1) {
      S.value = f;
      const n = (E) => {
        (c || !E.loaded.value && !E.pending.value) && E.load();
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
      const c = f.includes("@") ? q.value : [];
      await i.submit([{ op: "comment", item: i.item.id, body: f, ...c.length ? { mentions: c } : {} }], () => {
        p.value = "", q.value = [], D.load();
      });
    }
    const re = P(() => {
      const f = [];
      if (O.value !== "history")
        for (const c of D.rows.value) f.push({ kind: "comment", at: c.created_at, key: "c" + c.id, comment: c });
      if (O.value !== "comments")
        for (const c of na(i.schema, i.item, K.rows.value))
          f.push({ kind: "history", at: c.entry.at, key: "h" + c.entry.seq + ":" + c.entry.n, ...c });
      return f.sort((c, n) => c.at.localeCompare(n.at));
    });
    function ue(f) {
      F.value = f.id, z.value = f.body, v.value = f.mentions ?? [];
    }
    async function Se(f) {
      const c = z.value.trim();
      i.locked || !c || await i.submit([{ op: "comment", item: i.item.id, comment: f.id, body: c, mentions: v.value }], () => {
        F.value = void 0, D.load();
      });
    }
    const ve = M();
    async function Oe(f) {
      i.locked || await i.submit([{ op: "comment", item: i.item.id, comment: f.id, delete: !0 }], () => {
        ve.value = void 0, D.load();
      });
    }
    function me(f, c, n = i.board) {
      f.ctrlKey || f.metaKey || f.shiftKey || f.altKey || (f.preventDefault(), i.locked || h("open", c, n));
    }
    function ye({ entry: f, field: c }) {
      return f.kind === "state" ? "Changed status" : f.field ? "Changed " + (c?.title ?? f.field) : f.kind === "approval.recorded" ? "Recorded an approval" : f.kind === "created" ? "Created the " + r.value.one : f.kind.replace(/[._]/g, " ");
    }
    return (f, c) => (l(), s("section", {
      class: "issue-streams",
      "aria-label": e(r).One + " activity"
    }, [
      C(sa, {
        value: S.value,
        label: e(r).One + " sections",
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
        x("div", vl, [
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
          onClick: c[0] || (c[0] = (n) => e(K).load(!0))
        }, null, 8, ["loading"])) : y("", !0),
        e(D).pending.value && !e(D).loaded.value || e(K).pending.value && !e(K).loaded.value ? (l(), s("p", ml, "Loading activity…")) : y("", !0),
        e(D).error.value ? (l(), s("div", fl, [
          ne($(e(oe)(e(D).error.value).message) + " ", 1),
          C(e(R), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: c[1] || (c[1] = (n) => e(D).retry())
          })
        ])) : y("", !0),
        e(K).error.value ? (l(), s("div", bl, [
          ne($(e(oe)(e(K).error.value).message) + " ", 1),
          C(e(R), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: c[2] || (c[2] = (n) => e(K).retry())
          })
        ])) : e(D).loaded.value && e(K).loaded.value && !re.value.length ? (l(), s("p", yl, $(O.value === "history" ? "No history yet." : "No comments yet."), 1)) : y("", !0),
        re.value.length ? (l(), s("ol", kl, [
          (l(!0), s(j, null, _(re.value, (n) => (l(), s("li", {
            key: n.key,
            class: ut(n.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            n.kind === "comment" ? (l(), s(j, { key: 0 }, [
              C(gt, {
                id: n.comment.author,
                name: e(te)(n.comment.author)
              }, null, 8, ["id", "name"]),
              x("div", pl, [
                x("div", hl, [
                  x("strong", null, $(e(te)(n.comment.author) ?? "Person unavailable"), 1),
                  x("time", {
                    datetime: n.comment.created_at,
                    title: e(Ne)(n.comment.created_at)
                  }, $(e(Re)(n.comment.created_at, w.value)), 9, gl),
                  n.comment.edited_at ? (l(), s("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(Ne)(n.comment.edited_at)
                  }, "edited", 8, wl)) : y("", !0),
                  t.writable && H.value === n.comment.author && F.value !== n.comment.id ? (l(), s("span", $l, [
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
                ve.value === n.comment.id ? (l(), s("div", xl, [
                  c[19] || (c[19] = x("span", null, "Delete this comment?", -1)),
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
                    onClick: c[3] || (c[3] = (E) => ve.value = void 0)
                  })
                ])) : y("", !0),
                F.value === n.comment.id ? (l(), I(bt, {
                  key: 1,
                  modelValue: z.value,
                  "onUpdate:modelValue": c[5] || (c[5] = (E) => z.value = E),
                  mentions: v.value,
                  "onUpdate:mentions": c[6] || (c[6] = (E) => v.value = E),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: t.locked,
                  onSubmit: (E) => Se(n.comment),
                  onCancel: c[7] || (c[7] = (E) => F.value = void 0)
                }, {
                  actions: Y(() => [
                    C(e(R), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: c[4] || (c[4] = (E) => F.value = void 0)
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
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (l(), I(Ct, {
                  key: 2,
                  source: n.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (l(), s(j, { key: 1 }, [
              c[21] || (c[21] = x("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              x("span", Cl, [
                x("strong", null, $(e(te)(n.entry.actor) ?? "Person unavailable"), 1),
                ne(" " + $(ye(n).charAt(0).toLowerCase() + ye(n).slice(1)) + " ", 1),
                n.entry.kind !== "created" && (n.entry.before != null || n.entry.after != null) ? (l(), s(j, { key: 0 }, [
                  C(Pe, {
                    field: n.field,
                    value: n.entry.before,
                    name: e(te)
                  }, null, 8, ["field", "value", "name"]),
                  c[20] || (c[20] = x("span", { "aria-label": "changed to" }, "→", -1)),
                  C(Pe, {
                    field: n.field,
                    value: n.entry.after,
                    name: e(te)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : y("", !0),
                x("time", {
                  datetime: n.entry.at,
                  title: e(Ne)(n.entry.at)
                }, $(e(Re)(n.entry.at, w.value)), 9, Sl)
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
          onClick: c[8] || (c[8] = (n) => e(D).load(!0))
        }, null, 8, ["loading"])) : y("", !0),
        t.writable && O.value !== "history" ? (l(), s("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Ae(Le, ["prevent"])
        }, [
          C(bt, {
            modelValue: p.value,
            "onUpdate:modelValue": c[9] || (c[9] = (n) => p.value = n),
            mentions: q.value,
            "onUpdate:mentions": c[10] || (c[10] = (n) => q.value = n),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: t.locked,
            onSubmit: Le,
            onCancel: c[11] || (c[11] = (n) => p.value = "")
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
      ], 8, cl)) : S.value === "relationships" ? (l(), s("div", {
        key: 1,
        id: e(m) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        x("h3", null, "Child " + $(e(r).many), 1),
        e(T).pending.value && !e(T).loaded.value ? (l(), s("p", Rl, "Loading child " + $(e(r).many) + "…", 1)) : y("", !0),
        e(T).error.value ? (l(), s("div", Pl, [
          ne($(e(oe)(e(T).error.value).message) + " ", 1),
          C(e(R), {
            text: "",
            size: "small",
            label: "Retry child " + e(r).many,
            onClick: c[12] || (c[12] = (n) => e(T).retry())
          }, null, 8, ["label"])
        ])) : e(T).loaded.value && !e(T).rows.value.length ? (l(), s("p", Al, "No child " + $(e(r).many) + ".", 1)) : y("", !0),
        e(T).rows.value.length ? (l(), s("ul", Ll, [
          (l(!0), s(j, null, _(e(T).rows.value, (n) => (l(), s("li", {
            key: n.id
          }, [
            x("a", {
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(t.board, n.id),
              onClick: (E) => me(E, n.id)
            }, $(n.key) + " · " + $(e(se)(n)), 9, Ol),
            x("small", null, $(e($e)(t.schema, n)), 1)
          ]))), 128))
        ])) : y("", !0),
        e(T).after.value ? (l(), I(e(R), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(T).pending.value,
          onClick: c[13] || (c[13] = (n) => e(T).load(!0))
        }, null, 8, ["loading"])) : y("", !0),
        x("div", Il, [
          x("h3", null, "Linked " + $(e(r).many), 1),
          t.writable && t.schema.relation_types.length && k.value === void 0 ? (l(), I(e(R), {
            key: 0,
            type: "button",
            label: "Link " + e(r).a,
            text: "",
            size: "small",
            disabled: t.locked,
            onClick: c[14] || (c[14] = (n) => k.value = "")
          }, {
            icon: Y(({ class: n }) => [
              C(e(Q), {
                icon: "tabler:plus",
                class: ut(n),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label", "disabled"])) : y("", !0)
        ]),
        t.writable && k.value !== void 0 ? (l(), I(ul, {
          key: k.value,
          work: t.work,
          board: t.board,
          schema: t.schema,
          item: t.item.id,
          linked: B.value,
          locked: t.locked,
          relation: k.value || void 0,
          onCancel: c[15] || (c[15] = (n) => k.value = void 0),
          onLink: c[16] || (c[16] = (n) => t.submit([n], () => {
            k.value = void 0;
          }))
        }, null, 8, ["work", "board", "schema", "item", "linked", "locked", "relation"])) : y("", !0),
        W.value.pending.value && !W.value.loaded.value ? (l(), s("p", ql, "Loading links…")) : y("", !0),
        W.value.error.value ? (l(), s("div", Ml, [
          ne($(e(oe)(W.value.error.value).message) + " ", 1),
          C(e(R), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: c[17] || (c[17] = (n) => W.value.retry())
          })
        ])) : W.value.loaded.value && !B.value.length && k.value === void 0 ? (l(), s("p", Dl, "No linked " + $(e(r).many) + ".", 1)) : y("", !0),
        B.value.length ? (l(), s("ul", El, [
          (l(!0), s(j, null, _(B.value, (n, E) => (l(), s("li", {
            key: n.type + n.outward + (n.item ?? E),
            class: "issue-link-row"
          }, [
            x("span", Nl, $(n.label), 1),
            n.item && n.board ? (l(), s("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Ve) + "/" + e(Fe)(n.board, n.item),
              title: n.peer ? e(se)(n.peer) : void 0,
              "aria-label": n.peer ? void 0 : n.label + ", open linked " + e(r).one + " " + (E + 1),
              onClick: (ke) => me(ke, n.item, n.board)
            }, $(n.peer ? n.peer.key + " · " + e(se)(n.peer) : "Open " + e(r).one), 9, Kl)) : (l(), s("span", Bl, $(e(r).One) + " you cannot see", 1)),
            n.peer ? (l(), s("small", Vl, $(e($e)(t.schema, n.peer)), 1)) : y("", !0),
            t.writable && e(ht)(t.board, t.item.id, n) ? (l(), I(e(R), {
              key: 3,
              type: "button",
              text: "",
              size: "small",
              severity: "secondary",
              class: "issue-unlink",
              "aria-label": "Remove link: " + n.label + " " + (n.peer?.key ?? e(r).one),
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
          onClick: c[18] || (c[18] = (n) => W.value.load(!0))
        }, null, 8, ["loading"])) : y("", !0)
      ], 8, zl)) : S.value === "runs" ? (l(), s("div", {
        key: 2,
        id: e(m) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        C(el, {
          work: t.work,
          board: t.board,
          item: t.item,
          schema: t.schema,
          sequence: t.sequence,
          onDenied: ee
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, Fl)) : y("", !0)
    ], 8, dl));
  }
});
async function Ul(t, b, d, r) {
  const { total: i } = await t.boardRead(b, "count", { where: { field: "parent", op: "eq", value: d.id } }), h = i ? ` and its ${i === 1 ? "child " + r.one : i + " child " + r.many}` : "";
  return `${d.key} “${se(d)}” goes to the trash with its comments and history${h}. An administrator or an agent can restore it until the board empties its trash.`;
}
const we = 320, We = 760, jl = 320;
function Wl(t) {
  const b = M(480), d = M(We), r = P(() => Math.max(we, Math.min(d.value, b.value)));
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
      const v = await zt();
      if (!v) return;
      if (i = "work-kanban.issue-panel-width." + v, m) S();
      else {
        const w = Number(localStorage.getItem(i));
        Number.isFinite(w) && w >= we && w <= We && (b.value = w);
      }
    } catch {
    }
  }
  be(t, (v, w, J) => {
    if (!v) return;
    const ee = (K) => {
      d.value = Math.max(we, Math.min(We, K - jl));
    }, D = new ResizeObserver(([K]) => ee(K.contentRect.width));
    D.observe(v), J(() => D.disconnect()), h || (h = !0, k());
  }, { immediate: !0, flush: "post" });
  function p(v) {
    b.value = Math.max(we, Math.min(d.value, Math.round(v))), m = !0;
  }
  function q() {
    const v = t();
    return v && getComputedStyle(v).direction === "rtl" ? -1 : 1;
  }
  function O(v) {
    if (v.button !== 0 || !v.isPrimary) return;
    const w = v.currentTarget;
    w.focus({ preventScroll: !0 }), w.setPointerCapture(v.pointerId), g = { id: v.pointerId, x: v.clientX, width: r.value, direction: q() }, v.preventDefault();
  }
  function H(v) {
    g?.id === v.pointerId && p(g.width + (g.x - v.clientX) * g.direction);
  }
  function F(v) {
    g?.id === v.pointerId && (g = void 0, m && S());
  }
  function z(v) {
    const w = (v.shiftKey ? 64 : 16) * q(), J = {
      ArrowLeft: r.value + w,
      ArrowRight: r.value - w,
      Home: we,
      End: d.value
    };
    Object.hasOwn(J, v.key) && (v.preventDefault(), p(J[v.key]), S());
  }
  return { width: r, minimum: we, available: d, start: O, move: H, stop: F, key: z };
}
const Hl = ["data-full-page", "role", "aria-labelledby"], Gl = ["aria-label", "aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], Jl = ["id", "data-scrolled"], Xl = { class: "kx-drawer-h kanban-issue-header" }, Zl = ["id"], Yl = ["title"], Ql = { class: "kanban-issue-header-actions" }, _l = { class: "kx-drawer-b kanban-issue-body" }, ei = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, ti = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, ai = ["href", "aria-disabled"], li = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, ii = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, ni = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, si = { key: 0 }, oi = {
  key: 4,
  class: "kanban-issue-blockers",
  role: "group",
  "aria-label": "Blocked by"
}, ri = ["href", "title", "onClick"], ui = { class: "kanban-issue-fields" }, di = {
  key: 0,
  class: "kanban-status-anchor"
}, ci = ["data-status-tone"], vi = { class: "kanban-status-options" }, mi = ["id"], fi = {
  key: 2,
  class: "kanban-issue-approval"
}, bi = { key: 0 }, yi = { class: "kx-head-sub" }, ki = { class: "kanban-issue-form-actions" }, pi = { class: "kanban-issue-fields" }, hi = { class: "kx-head-sub" }, gi = {
  key: 8,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, wi = { class: "kx-head-sub" }, qi = /* @__PURE__ */ Ce({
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
  setup(t, { expose: b, emit: d }) {
    const r = Xe(), i = t, h = d, m = ce(), g = ce(), S = M(!1), k = ce(), p = ce(), q = ce(), O = Wl(() => i.surface), H = M(), F = M(!1), z = M(), v = M(!1);
    function w(a) {
      v.value = a.currentTarget.scrollTop > 0;
    }
    const J = Ge(), ee = ft(), D = ft(), K = Zt(/* @__PURE__ */ new Map()), T = P(() => i.issue ? K.get(i.issue) : void 0), te = P(() => T.value?.saving ?? !1), W = P(() => T.value?.command.uncertain ?? !1), B = P(() => te.value || W.value), U = P(() => oa(i.schema)), A = P(() => {
      const a = i.summaryItem;
      if (m.value?.item.id === i.issue) return m.value?.item;
      if (!a || a.id !== i.issue || ge(p.value)) return;
      const { id: u, key: o, type: L, state: X, version: V, parent: Z } = a, N = { title: ra(a) };
      Object.hasOwn(a.values, "assignee") && (N.assignee = dt(a.values.assignee));
      const ie = Object.fromEntries(Object.keys(N).map((he) => [he, "visible"]));
      return { id: u, key: o, type: L, state: X, version: V, parent: Z, values: N, value_states: ie };
    }), ae = P(() => U.value.item_types.find((a) => a.id === A.value?.type)), Le = P(() => U.value.processes.find((a) => a.id === ae.value?.process)), re = P(() => Le.value?.states.find((a) => a.id === A.value?.state)), ue = P(() => A.value ? ua(U.value, A.value) : []), Se = P(() => ue.value.filter((a) => m.value?.field_edit?.[a.code] === "editable")), ve = P(() => ue.value.filter((a) => da(a) || re.value?.require?.includes(a.code))), Oe = P(() => ue.value.filter((a) => !ve.value.includes(a))), me = xe(async (a) => {
      const u = i.issue;
      if (!u) return { rows: [] };
      const o = i.board.board_id, L = await i.work.boardRead(o, "list_links", { item: { id: u }, limit: 50, after: a });
      return { rows: await al(i.work, o, tl(U.value, o, u, L.links)), after: L.after };
    }, (a) => JSON.stringify([a.type, a.outward, a.board, a.item])), ye = P(() => il(U.value, me.rows.value)), f = M();
    function c() {
      H.value?.hide(), f.value?.openLinkForm("blocks:inward");
    }
    const n = P(() => m.value ? ca(U.value, m.value, ye.value.map((a) => a.peer.key)) : []), E = P(() => ue.value.find((a) => a.code === "title") ?? ue.value.find((a) => a.code === "name")), ke = P(() => ue.value.find((a) => a.code === "description")), Rt = P(() => ve.value.filter((a) => !["title", "name", "description"].includes(a.code))), le = ce(), de = P(() => i.board.access.write && m.value?.access.write === !0), Pt = P(() => i.summaryAssignee && dt(i.summaryItem?.values.assignee));
    function Ze(a) {
      const u = Pt.value, o = He(a);
      if (u && o?.id === u.id && o.kind === u.kind) return i.summaryAssignee;
    }
    const At = $t(() => [
      ...ue.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => A.value?.values[a.code]),
      ...A.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Ze(a))), Lt = (a) => Ze(a) ?? At(a), G = M(), Ot = P(() => U.value.fields.filter((a) => G.value?.fields.includes(a.code))), It = P(() => i.plannedMove?.operations.find((a) => a.op === "transition"));
    function Ye() {
      m.value = void 0, g.value = void 0, G.value = void 0, le.value = void 0;
    }
    function Qe(a) {
      ge(a) && (ee(), D(), Ye(), S.value = !1, p.value = a, h("denied", a));
    }
    async function _e(a) {
      const u = D();
      if (k.value = void 0, g.value = void 0, !!a)
        try {
          const o = await mt(i.work, i.board.board_id, a);
          u() && (g.value = o.item);
        } catch (o) {
          u() && !ge(o) && (k.value = o);
        }
    }
    let Te = Promise.resolve();
    function pe(a, u = !1, o) {
      return Te = Mt(a, u, o);
    }
    async function qt(a, u) {
      pe(a, !1, u);
      let o;
      do
        await (o = Te);
      while (o !== Te);
    }
    async function Mt(a, u = !1, o) {
      const L = i.issue;
      if (!L) return;
      const X = ee();
      S.value = !0, p.value = void 0;
      try {
        const V = i.board.board_id, Z = i.board.access.write, ie = await ((u ? i.initialIssue?.(V, L, Z, a) : void 0) ?? mt(i.work, V, L, Z, a, o));
        if (!X()) return;
        m.value = ie, me.load(), !ie.access.write && !W.value && (G.value = void 0, le.value = void 0), (a === void 0 || g.value?.id !== ie.item.parent) && _e(ie.item.parent);
        const he = It.value;
        if (he && he.item === L && !G.value) {
          const ot = wt(ie.transitions).find((Me) => Me.id === he.transition && Me.region === he.region);
          ot ? st(ot, i.plannedMove?.operations.map((Me) => ({ ...Me }))) : q.value = new Error("It cannot move to that status. Review the workflow and try again.");
        }
      } catch (V) {
        X() && (p.value = V, Qe(V));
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
    function Dt(a) {
      ee(), D(), H.value?.hide(), Ye(), me.reset(), S.value = !1, k.value = void 0, p.value = void 0, q.value = T.value?.problem, a && (pe(i.sequence, !0), ze(() => {
        z.value?.focus({ preventScroll: !0 });
        const u = z.value?.parentElement;
        u && (u.scrollTop = 0);
      }));
    }
    be(
      [() => i.issue, () => i.sequence, () => i.board.access.write, () => i.plannedMove],
      ([a, u, o, L], [X, V, Z, N]) => {
        a !== X ? Dt(a) : a && (u !== V || o !== Z || L && L !== N) && pe(u);
      },
      { immediate: !0 }
    ), Yt(() => {
      ee(), D();
    });
    function et(a, u) {
      B.value || h("open", a, u);
    }
    function tt(a, u) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), u && et(u));
    }
    function Et(a) {
      tt(a, g.value?.id);
    }
    function at() {
      B.value || h("close");
    }
    function Nt() {
      z.value?.focus({ preventScroll: !0 }), pe();
    }
    async function Kt() {
      const a = A.value;
      if (!a || B.value) return;
      q.value = void 0;
      let u;
      try {
        u = await Ul(i.work, i.board.board_id, a, r.value);
      } catch (L) {
        i.issue === a.id && (q.value = L);
        return;
      }
      await ha.confirm({
        header: "Delete " + r.value.one,
        message: u,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await fe([{ op: "delete", item: a.id }], () => h("close"));
    }
    let lt = !1;
    function Bt() {
      lt = F.value;
    }
    function Vt(a) {
      a.defaultPrevented || B.value || (lt ? H.value?.hide() : G.value ? Ue() : at());
    }
    function Ft(a) {
      !A.value || !it(a) || B.value || G.value || le.value || (le.value = { field: a.code, item: A.value, value: A.value.values[a.code] }, q.value = void 0);
    }
    function it(a) {
      return de.value && Se.value.includes(a);
    }
    function Ie(a) {
      const u = le.value, o = u?.field === a.code;
      return {
        field: a,
        value: o ? u.value : A.value?.values[a.code],
        editable: it(a),
        editing: o,
        saving: B.value || !!G.value,
        board: i.board.board_id,
        work: i.work,
        name: Lt,
        onEdit: () => Ft(a),
        onInput: Tt,
        onCommit: Ut,
        onCancel: qe
      };
    }
    function Tt(a) {
      le.value && (le.value = { ...le.value, value: a });
    }
    function qe() {
      le.value = void 0, q.value = void 0;
    }
    async function Ut() {
      const a = le.value;
      if (!a || B.value) return;
      if (!Se.value.some((o) => o.code === a.field)) return qe();
      const u = ma(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!u.values && !u.clear) return qe();
      await fe([{ op: "set", item: a.item.id, expect_version: a.item.version, ...u }], qe);
    }
    function Ue() {
      G.value = void 0, q.value = void 0, i.plannedMove && h("moveFinished");
    }
    function nt(a) {
      return [J, "transition", a.id, a.region].filter(Boolean).join("-");
    }
    function jt(a) {
      H.value?.hide(), st(a);
    }
    function Wt() {
      H.value?.hide(), A.value && fe([{ op: "approve", item: A.value.id, visit: A.value.visit, decision: "approve" }]);
    }
    async function fe(a, u, o = !1) {
      if (!de.value || te.value || !A.value || W.value && !o) return !1;
      const L = A.value.id, X = i.board.board_id, V = T.value ?? {
        command: new fa((N) => ka(i.work, X, N)),
        saving: !1,
        success: u,
        removes: a.some((N) => N.op === "delete")
      };
      K.set(L, { ...V, saving: !0 }), q.value = void 0;
      let Z;
      try {
        const N = await V.command.submit({ ops: a }), ie = N.seq ?? N.as_of;
        return i.issue === L && (V.success?.(), V.removes || await qt(ie, N.token)), h("changed", ie, !1, N.token), !0;
      } catch (N) {
        return Z = N, i.issue === L && (q.value = N, ge(N) && (m.value && (m.value = { ...m.value, access: { ...m.value.access, write: !1 }, field_edit: void 0 }), await pe())), ge(N) && h("denied", N), !1;
      } finally {
        V.command.uncertain ? K.set(L, { ...V, saving: !1, problem: Z }) : K.delete(L);
      }
    }
    async function Ht() {
      W.value && await fe([], void 0, !0);
    }
    function st(a, u) {
      if (!m.value || !de.value || B.value) return;
      const o = ba(U.value, m.value, a.id, a.region);
      if (!o) return;
      const L = m.value.item, [X, ...V] = u ?? [{ op: "transition", item: L.id, transition: a.id, region: a.region }], Z = [{ ...X, expect_version: L.version }, ...V];
      !o.length && !u ? fe(Z) : G.value = { fields: o.map((N) => N.code), values: {}, operations: Z };
    }
    function Gt() {
      const a = G.value;
      if (!a || !de.value || B.value || a.fields.some((L) => !ya(a.values[L]))) return;
      const [u, ...o] = a.operations;
      fe([{ ...u, values: a.values }, ...o], Ue);
    }
    return (a, u) => t.issue ? (l(), s("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": t.fullPage || void 0,
      style: Qt({ "--kanban-issue-width": e(O).width.value + "px" }),
      role: t.fullPage ? "region" : "dialog",
      "aria-labelledby": e(J) + "-identity",
      onKeydownCapture: Ke(Bt, ["esc"]),
      onKeydown: Ke(Vt, ["esc"])
    }, [
      t.fullPage ? y("", !0) : (l(), s("div", {
        key: 0,
        class: "kanban-issue-resizer",
        role: "separator",
        tabindex: "0",
        "aria-label": e(r).One + " panel width",
        "aria-orientation": "vertical",
        "aria-controls": e(J) + "-panel",
        "aria-valuemin": e(O).minimum,
        "aria-valuemax": e(O).available.value,
        "aria-valuenow": e(O).width.value,
        onPointerdown: u[0] || (u[0] = //@ts-ignore
        (...o) => e(O).start && e(O).start(...o)),
        onPointermove: u[1] || (u[1] = //@ts-ignore
        (...o) => e(O).move && e(O).move(...o)),
        onPointerup: u[2] || (u[2] = //@ts-ignore
        (...o) => e(O).stop && e(O).stop(...o)),
        onPointercancel: u[3] || (u[3] = //@ts-ignore
        (...o) => e(O).stop && e(O).stop(...o)),
        onLostpointercapture: u[4] || (u[4] = //@ts-ignore
        (...o) => e(O).stop && e(O).stop(...o)),
        onKeydown: u[5] || (u[5] = //@ts-ignore
        (...o) => e(O).key && e(O).key(...o))
      }, null, 40, Gl)),
      x("div", {
        id: e(J) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": v.value || void 0,
        onScrollPassive: w
      }, [
        x("header", Xl, [
          A.value ? (l(), I(va, {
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
            x("span", null, $(A.value?.key ?? e(r).One + " details"), 1)
          ], 8, Zl),
          ae.value ? (l(), s("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: ae.value.title
          }, $(ae.value.title), 9, Yl)) : y("", !0),
          x("div", Ql, [
            A.value ? (l(), I(e(R), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": t.fullPage ? "Open side panel" : "Open full page",
              title: t.fullPage ? "Open side panel" : "Open full page",
              disabled: B.value,
              onClick: u[6] || (u[6] = (o) => h("fullPage", !t.fullPage))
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
              onClick: u[7] || (u[7] = (o) => h("copy"))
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
              "aria-label": "Delete " + e(r).one,
              title: "Delete " + e(r).one,
              disabled: B.value,
              onClick: Kt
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
              "aria-label": "Close " + e(r).one + " details",
              title: "Close " + e(r).one + " details",
              disabled: B.value,
              onClick: at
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
        x("div", _l, [
          p.value ? (l(), s("div", ei, [
            ne($(e(oe)(p.value, U.value).message) + " ", 1),
            C(e(R), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry",
              onClick: Nt
            })
          ])) : y("", !0),
          S.value && !A.value ? (l(), I(ct, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : y("", !0),
          A.value ? (l(), s(j, { key: 2 }, [
            A.value.parent ? (l(), s("nav", ti, [
              C(e(Q), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              g.value ? (l(), s("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Ve) + "/" + e(Fe)(t.board.board_id, g.value.id),
                "aria-disabled": B.value || void 0,
                onClick: Et
              }, $(g.value.key) + " · " + $(e(se)(g.value)), 9, ai)) : k.value ? (l(), s(j, { key: 1 }, [
                u[12] || (u[12] = x("span", null, "The parent could not be loaded.", -1)),
                C(e(R), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: u[8] || (u[8] = (o) => _e(A.value.parent))
                })
              ], 64)) : (l(), s("span", li, "Loading parent issue…"))
            ])) : y("", !0),
            E.value ? (l(), I(De, je({ key: 1 }, Ie(E.value), {
              heading: e(se)(A.value)
            }), null, 16, ["heading"])) : (l(), s("h2", ii, $(e(se)(A.value)), 1)),
            q.value ? (l(), s("div", ni, [
              ne($(e(oe)(q.value, U.value).message) + " ", 1),
              e(oe)(q.value, U.value).code ? (l(), s("small", si, $(e(oe)(q.value, U.value).code), 1)) : y("", !0),
              W.value ? (l(), I(e(R), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: te.value,
                onClick: Ht
              }, null, 8, ["loading"])) : y("", !0)
            ])) : y("", !0),
            ye.value.length ? (l(), s("div", oi, [
              C(e(Q), {
                icon: "tabler:ban",
                "aria-hidden": "true"
              }),
              u[13] || (u[13] = x("span", null, "Blocked by", -1)),
              x("ul", null, [
                (l(!0), s(j, null, _(ye.value, (o) => (l(), s("li", {
                  key: o.item
                }, [
                  x("a", {
                    class: "kanban-issue-link",
                    href: e(Ve) + "/" + e(Fe)(o.board, o.item),
                    title: e(se)(o.peer),
                    onClick: (L) => tt(L, o.item)
                  }, $(o.peer.key) + " · " + $(e(se)(o.peer)), 9, ri),
                  x("small", null, $(e($e)(U.value, o.peer)), 1)
                ]))), 128))
              ])
            ])) : y("", !0),
            x("dl", ui, [
              x("div", null, [
                u[14] || (u[14] = x("dt", { class: "kx-head-sub" }, "Status", -1)),
                x("dd", null, [
                  de.value && (n.value.length || A.value.gate?.can_approve) ? (l(), s("div", di, [
                    C(e(R), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e($e)(U.value, A.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": F.value,
                      disabled: B.value || !!G.value,
                      onClick: u[9] || (u[9] = Ae((o) => H.value?.toggle(o), ["stop"]))
                    }, {
                      default: Y(() => [
                        x("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(vt)(re.value),
                          "aria-hidden": "true"
                        }, null, 8, ci),
                        x("span", null, $(e($e)(U.value, A.value)), 1),
                        C(e(Q), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    C(e(wa), {
                      ref_key: "statusPopover",
                      ref: H,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: u[10] || (u[10] = (o) => F.value = !0),
                      onHide: u[11] || (u[11] = (o) => F.value = !1)
                    }, {
                      default: Y(() => [
                        x("ul", vi, [
                          (l(!0), s(j, null, _(n.value, ({ edge: o, reason: L, needsBlocker: X }, V) => (l(), s("li", {
                            key: o.id + ":" + (o.region ?? "")
                          }, [
                            C(e(R), {
                              type: "button",
                              text: "",
                              severity: "secondary",
                              size: "small",
                              label: o.name,
                              autofocus: V === 0,
                              "aria-disabled": L ? !0 : void 0,
                              "aria-describedby": L ? nt(o) : void 0,
                              onClick: (Z) => !L && jt(o)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            L ? (l(), s("small", {
                              key: 0,
                              id: nt(o)
                            }, $(L), 9, mi)) : y("", !0),
                            X ? (l(), I(e(R), {
                              key: 1,
                              type: "button",
                              text: "",
                              size: "small",
                              label: "Link what blocks it",
                              onClick: c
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
                          onClick: Wt
                        })) : y("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (l(), I(xa, {
                    key: 1,
                    label: e($e)(U.value, A.value),
                    tone: e(vt)(re.value)
                  }, null, 8, ["label", "tone"])),
                  A.value.gate ? (l(), s("small", fi, [
                    ne($(A.value.gate.approvals.filter((o) => o.decision === "approve").length) + " approvals", 1),
                    re.value?.release_when?.approvals ? (l(), s("span", bi, " of " + $(re.value.release_when.approvals.min) + " required", 1)) : y("", !0)
                  ])) : y("", !0)
                ])
              ]),
              (l(!0), s(j, null, _(Rt.value, (o) => (l(), s("div", {
                key: o.code
              }, [
                x("dt", yi, $(o.title), 1),
                x("dd", null, [
                  C(De, je({ ref_for: !0 }, Ie(o)), null, 16)
                ])
              ]))), 128))
            ]),
            S.value && !m.value ? (l(), I(ct, {
              key: 5,
              variant: "issue",
              label: "Loading " + e(r).one + " details…"
            }, null, 8, ["label"])) : y("", !0),
            G.value ? (l(), s("form", {
              key: 6,
              class: "kanban-issue-edit",
              onSubmit: Ae(Gt, ["prevent"])
            }, [
              u[15] || (u[15] = x("h3", null, "Confirm status change", -1)),
              (l(!0), s(j, null, _(Ot.value, (o) => (l(), I(xt, {
                key: o.code,
                modelValue: G.value.values[o.code],
                "onUpdate:modelValue": (L) => G.value.values[o.code] = L,
                field: o,
                work: t.work,
                board: t.board.board_id,
                required: "",
                disabled: B.value || !de.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              x("div", ki, [
                C(e(R), {
                  type: "button",
                  label: "Cancel",
                  severity: "secondary",
                  text: "",
                  size: "small",
                  disabled: B.value,
                  onClick: Ue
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
            Oe.value.length ? (l(), I(ga, {
              key: 7,
              label: "More fields"
            }, {
              default: Y(() => [
                x("dl", pi, [
                  (l(!0), s(j, null, _(Oe.value, (o) => (l(), s("div", {
                    key: o.code
                  }, [
                    x("dt", hi, $(o.title), 1),
                    x("dd", null, [
                      C(De, je({ ref_for: !0 }, Ie(o)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : y("", !0),
            ke.value ? (l(), s("section", gi, [
              x("h3", wi, $(ke.value.title), 1),
              C(De, _t(ea(Ie(ke.value))), null, 16)
            ])) : y("", !0),
            m.value ? (l(), I(Tl, {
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
              onOpen: et,
              onDenied: Qe
            }, null, 8, ["links", "item", "schema", "board", "work", "writable", "locked", "sequence"])) : y("", !0),
            m.value ? ta(a.$slots, "extensions", {
              issue: m.value.item
            }, void 0, void 0, 10) : y("", !0)
          ], 64)) : y("", !0)
        ])
      ], 40, Jl)
    ], 44, Hl)) : y("", !0);
  }
});
export {
  qi as default
};
