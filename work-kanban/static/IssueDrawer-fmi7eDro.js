import { defineComponent as $e, ref as N, computed as P, openBlock as i, createElementBlock as n, Fragment as V, renderList as Y, createBlock as D, unref as e, withCtx as ae, createElementVNode as k, toDisplayString as p, createCommentVNode as v, useId as Ke, watch as be, nextTick as ze, createVNode as h, isRef as Ge, resolveDynamicComponent as At, normalizeClass as nt, createTextVNode as G, shallowRef as oe, withModifiers as Le, shallowReactive as _t, onScopeDispose as qt, withKeys as Dt, normalizeStyle as Et, mergeProps as De, normalizeProps as Lt, guardReactiveProps as Mt, renderSlot as Ot } from "vue";
import { Icon as ue } from "@iconify/vue";
import { _ as Nt } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import { d as st, r as Kt, u as ge, a as ie, i as Me, w as ot, e as rt, h as Tt, _ as Ft, g as Bt, k as Oe, j as Ne, t as Ie, s as Ae, q as Vt, c as Ut, l as fe, m as jt, n as Ye, v as Ht, o as Wt, x as Jt, y as Xt, z as Qe, A as Ze, B as et, C as Gt, K as Yt, D as Qt, p as Zt, b as ea, E as tt } from "./kanban-page-bdnKvf34.js";
import S from "primevue/button";
import ta from "primevue/popover";
import { _ as aa } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
import { _ as ut, a as dt, e as _e, r as he, b as at } from "./FieldControl.vue_vue_type_script_setup_true_lang-guVNMtxg.js";
import ct from "primevue/tag";
import { api as ia } from "@wippy-fe/proxy";
const la = {
  key: 0,
  class: "issue-field-values"
}, na = { dir: "auto" }, sa = {
  key: 1,
  class: "issue-field-value",
  dir: "auto"
}, we = /* @__PURE__ */ $e({
  __name: "FieldDisplay",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    name: { type: Function }
  },
  setup(a) {
    const A = a, r = N(!1), c = P(() => Array.isArray(A.value) ? A.value.slice(0, r.value ? void 0 : 4) : []), R = P(() => Array.isArray(A.value) ? A.value.length - 4 : 0);
    function f(g) {
      if (g == null || g === "") return "—";
      const y = st(g);
      if (y) return A.name?.(y) ?? (y.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof g == "object") return "Referenced item";
      if (typeof g == "boolean") return g ? "Yes" : "No";
      const $ = A.field?.options?.find((m) => m.id === g);
      if ($) return $.label ?? $.id;
      if (A.field?.form === "time" && typeof g == "string") {
        const m = new Date(/^\d{4}-\d{2}-\d{2}$/.test(g) ? g + "T00:00:00" : g);
        if (!Number.isNaN(m.valueOf())) return m.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
      }
      return String(g);
    }
    return (g, y) => Array.isArray(a.value) && a.value.length ? (i(), n("span", la, [
      (i(!0), n(V, null, Y(c.value, ($, m) => (i(), D(e(ct), {
        key: m,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: ae(() => [
          k("span", na, p(f($)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      R.value > 0 ? (i(), D(e(S), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: r.value ? "Show fewer" : "Show " + R.value + " more",
        "aria-label": (r.value ? "Show fewer " : "Show " + R.value + " more ") + (a.field?.title ?? "values"),
        "aria-expanded": r.value,
        onClick: y[0] || (y[0] = ($) => r.value = !r.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : v("", !0)
    ])) : (i(), n("span", sa, p(f(Array.isArray(a.value) ? void 0 : a.value)), 1));
  }
}), oa = {
  key: 0,
  class: "kanban-issue-form-actions"
}, ra = {
  key: 1,
  class: "kanban-rich-field"
}, ua = ["aria-disabled"], da = {
  key: 2,
  class: "kanban-rich-empty"
}, ca = ["aria-label", "title", "aria-disabled"], va = ["aria-label", "aria-disabled"], ma = ["id"], fa = ["id"], ya = {
  key: 3,
  class: "kanban-inline-static"
}, Se = /* @__PURE__ */ $e({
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
  setup(a, { emit: A }) {
    const r = a, c = A, R = N(), f = N(), g = N(), y = Ke(), $ = P(() => Array.isArray(r.value) && r.value.length > 4), m = P(() => Kt.includes(r.field.code)), I = P(() => typeof r.value == "string" ? r.value : "");
    let w = !1;
    be(() => r.editing, async (z) => {
      await ze(), z ? g.value?.focus() : w && f.value?.focus({ preventScroll: !0 }), w = !1;
    });
    function U(z) {
      z.relatedTarget instanceof Node && R.value?.contains(z.relatedTarget) || ze(() => {
        r.editing && c("commit");
      });
    }
    function W(z) {
      if (!r.saving) {
        if (z.key === "Escape") {
          z.preventDefault(), z.stopPropagation(), w = !0, c("cancel");
          return;
        }
        z.key !== "Enter" || z.shiftKey || z.isComposing || !(z.target instanceof Element) || z.target.closest("button, wc-principal-picker") || m.value && !z.metaKey && !z.ctrlKey || (z.target instanceof HTMLTextAreaElement && z.preventDefault(), ze(() => {
          !r.editing || R.value?.querySelector('[aria-expanded="true"]') || (w = !0, c("commit"));
        }));
      }
    }
    return (z, L) => a.editing ? (i(), n("div", {
      key: 0,
      ref_key: "editor",
      ref: R,
      class: "kanban-inline-editor",
      onFocusout: U,
      onKeydownCapture: W
    }, [
      h(ut, {
        ref_key: "control",
        ref: g,
        field: a.field,
        "model-value": a.value,
        board: a.board,
        work: a.work,
        inline: "",
        disabled: a.saving,
        "onUpdate:modelValue": L[0] || (L[0] = (b) => c("input", b))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      m.value ? (i(), n("div", oa, [
        h(e(S), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: a.saving,
          onClick: L[1] || (L[1] = (b) => {
            Ge(w) ? w.value = !0 : w = !0, c("cancel");
          })
        }, null, 8, ["disabled"]),
        h(e(S), {
          type: "button",
          label: "Save",
          size: "small",
          loading: a.saving,
          onClick: L[2] || (L[2] = (b) => {
            Ge(w) ? w.value = !0 : w = !0, c("commit");
          })
        }, null, 8, ["loading"])
      ])) : v("", !0)
    ], 544)) : m.value && a.heading === void 0 ? (i(), n("div", ra, [
      I.value ? (i(), D(dt, {
        key: 0,
        source: I.value,
        collapsible: a.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : a.editable ? (i(), n("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": a.saving || void 0,
        onClick: L[3] || (L[3] = (b) => !a.saving && c("edit"))
      }, "Add " + p(a.field.title.toLowerCase()) + "…", 9, ua)) : (i(), n("p", da, "No " + p(a.field.title.toLowerCase()) + ".", 1)),
      a.editable && I.value ? (i(), n("button", {
        key: 3,
        ref_key: "trigger",
        ref: f,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + a.field.title,
        title: "Edit " + a.field.title,
        "aria-disabled": a.saving || void 0,
        onClick: L[4] || (L[4] = (b) => !a.saving && c("edit"))
      }, [
        h(e(ue), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, ca)) : v("", !0)
    ])) : (i(), D(At(a.heading !== void 0 ? "h2" : "div"), {
      key: 2,
      class: nt({ "kanban-issue-title kx-title": a.heading !== void 0 }),
      "aria-labelledby": a.heading !== void 0 ? e(y) : void 0
    }, {
      default: ae(() => [
        a.editable && $.value ? (i(), D(we, {
          key: 0,
          field: a.field,
          value: a.value,
          name: a.name
        }, null, 8, ["field", "value", "name"])) : v("", !0),
        a.editable ? (i(), n("button", {
          key: 1,
          ref_key: "trigger",
          ref: f,
          type: "button",
          class: "kanban-inline-value kx-focus-outline",
          "aria-label": "Edit " + a.field.title,
          "aria-disabled": a.saving || void 0,
          onClick: L[5] || (L[5] = (b) => !a.saving && c("edit"))
        }, [
          a.heading !== void 0 ? (i(), n("span", {
            key: 0,
            id: e(y),
            dir: "auto"
          }, p(a.heading), 9, ma)) : $.value ? (i(), D(e(ue), {
            key: 1,
            icon: "tabler:pencil",
            "aria-hidden": "true"
          })) : (i(), D(we, {
            key: 2,
            field: a.field,
            value: a.value,
            name: a.name
          }, null, 8, ["field", "value", "name"]))
        ], 8, va)) : a.heading !== void 0 ? (i(), n("span", {
          key: 2,
          id: e(y),
          dir: "auto"
        }, p(a.heading), 9, fa)) : (i(), n("span", ya, [
          h(we, {
            field: a.field,
            value: a.value,
            name: a.name
          }, null, 8, ["field", "value", "name"])
        ]))
      ]),
      _: 1
    }, 8, ["class", "aria-labelledby"]));
  }
});
let Re;
async function ba() {
  const { data: a } = await ia.get("/api/v1/user/me");
  return a.user?.id;
}
function vt() {
  const a = Re ?? ba();
  return Re = a, a.catch(() => {
    Re === a && (Re = void 0);
  }), a;
}
const ka = {
  passed: { label: "Passed", severity: "success" },
  failed: { label: "Failed", severity: "danger" },
  canceled: { label: "Canceled", severity: "secondary" }
};
function it(a) {
  return a.outcome ? ka[a.outcome] ?? { label: a.outcome.replace(/_/g, " "), severity: "secondary" } : a.retry_at ? { label: "Retry scheduled", severity: "warn" } : { label: "Running", severity: "info" };
}
function pa(a) {
  if (typeof a == "string")
    try {
      const A = new URL(a);
      return A.protocol === "https:" || A.protocol === "http:" ? A.href : void 0;
    } catch {
      return;
    }
}
function lt(a) {
  return Object.entries(a.outputs ?? {}).map(([A, r]) => ({
    key: A,
    text: typeof r == "string" ? r : JSON.stringify(r),
    href: pa(r)
  }));
}
function ga(a, A) {
  const r = a.item_types.find((c) => c.id === A)?.process;
  return a.processes.some((c) => c.id === r && c.states.some((R) => R.kind === "automated"));
}
const ha = { class: "issue-runs" }, wa = {
  key: 0,
  role: "status",
  class: "kanban-issue-pending"
}, $a = {
  key: 1,
  role: "alert"
}, xa = {
  key: 2,
  class: "kanban-rich-empty"
}, Ca = {
  key: 3,
  class: "issue-stream-list issue-run-list"
}, Pa = { class: "issue-run-head" }, Sa = ["title"], Ra = ["datetime", "title"], za = {
  key: 0,
  class: "issue-run-outputs"
}, Ia = ["title"], Aa = ["href"], _a = /* @__PURE__ */ $e({
  __name: "IssueRuns",
  props: {
    work: {},
    board: {},
    item: {},
    schema: {},
    sequence: {}
  },
  emits: ["denied"],
  setup(a, { emit: A }) {
    const r = a, c = A, R = N(Date.now()), f = ge(async (y) => {
      const $ = await r.work.boardRead(
        r.board,
        "list_stage_runs",
        { item: { id: r.item.id }, limit: Me, after: y }
      );
      return { rows: ot($.stage_runs), after: $.after };
    }, (y) => y.visit + ":" + y.attempt, (y) => c("denied", y)), g = P(() => new Map(r.schema.processes.flatMap((y) => y.states.map(($) => [$.id, $.name]))));
    return be([() => r.item.id, () => r.sequence], ([y], [$]) => {
      R.value = Date.now(), y !== $ && f.reset(), f.load();
    }, { immediate: !0 }), (y, $) => (i(), n("div", ha, [
      e(f).pending.value && !e(f).loaded.value ? (i(), n("p", wa, "Loading runs…")) : v("", !0),
      e(f).error.value ? (i(), n("div", $a, [
        G(p(e(ie)(e(f).error.value).message) + " ", 1),
        h(e(S), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: $[0] || ($[0] = (m) => e(f).retry())
        })
      ])) : e(f).loaded.value && !e(f).rows.value.length ? (i(), n("p", xa, "No runs yet.")) : v("", !0),
      e(f).rows.value.length ? (i(), n("ol", Ca, [
        (i(!0), n(V, null, Y(e(f).rows.value, (m) => (i(), n("li", {
          key: m.visit + ":" + m.attempt,
          class: "issue-run"
        }, [
          k("div", Pa, [
            k("span", {
              class: "issue-run-title",
              title: (g.value.get(m.state) ?? m.state) + ", attempt " + m.attempt
            }, p(g.value.get(m.state) ?? m.state) + " · Attempt " + p(m.attempt), 9, Sa),
            h(e(ct), {
              value: e(it)(m).label,
              severity: e(it)(m).severity
            }, null, 8, ["value", "severity"]),
            k("time", {
              datetime: m.finished_at ?? m.started_at,
              title: e(_e)(m.finished_at ?? m.started_at)
            }, p(e(he)(m.finished_at ?? m.started_at, R.value)), 9, Ra)
          ]),
          e(lt)(m).length ? (i(), n("dl", za, [
            (i(!0), n(V, null, Y(e(lt)(m), (I) => (i(), n(V, {
              key: I.key
            }, [
              k("dt", null, p(I.key), 1),
              k("dd", {
                title: I.text
              }, [
                I.href ? (i(), n("a", {
                  key: 0,
                  href: I.href,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, p(I.text), 9, Aa)) : (i(), n(V, { key: 1 }, [
                  G(p(I.text), 1)
                ], 64))
              ], 8, Ia)
            ], 64))), 128))
          ])) : v("", !0)
        ]))), 128))
      ])) : v("", !0),
      e(f).after.value ? (i(), D(e(S), {
        key: 4,
        text: "",
        label: "Load more runs",
        size: "small",
        loading: e(f).pending.value,
        onClick: $[1] || ($[1] = (m) => e(f).load(!0))
      }, null, 8, ["loading"])) : v("", !0)
    ]));
  }
}), qa = {
  class: "issue-streams",
  "aria-label": "Issue activity"
}, Da = ["id"], Ea = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, La = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, Ma = {
  key: 2,
  role: "alert"
}, Oa = {
  key: 3,
  role: "alert"
}, Na = {
  key: 4,
  class: "kanban-rich-empty"
}, Ka = {
  key: 5,
  class: "issue-timeline"
}, Ta = { class: "issue-comment-card" }, Fa = { class: "issue-comment-head" }, Ba = ["datetime", "title"], Va = ["title"], Ua = {
  key: 1,
  class: "issue-comment-actions"
}, ja = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, Ha = { class: "issue-event-text" }, Wa = ["datetime", "title"], Ja = ["id"], Xa = {
  key: 0,
  role: "status"
}, Ga = {
  key: 1,
  role: "alert"
}, Ya = { key: 2 }, Qa = {
  key: 3,
  class: "issue-stream-list"
}, Za = ["href", "onClick"], ei = {
  key: 5,
  role: "status"
}, ti = {
  key: 6,
  role: "alert"
}, ai = { key: 7 }, ii = {
  key: 8,
  class: "issue-stream-list"
}, li = ["href", "aria-label", "onClick"], ni = { key: 1 }, si = ["id"], oi = /* @__PURE__ */ $e({
  __name: "IssueStreams",
  props: {
    work: {},
    board: {},
    item: {},
    schema: {},
    writable: { type: Boolean },
    locked: { type: Boolean },
    sequence: {},
    submit: { type: Function }
  },
  emits: ["open", "denied"],
  setup(a, { emit: A }) {
    const r = a, c = A, R = Ke(), f = P(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...ga(r.schema, r.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), g = N("activity"), y = N(""), $ = oe([]), m = N("all"), I = N(), w = N(), U = N(""), W = oe([]), z = N(Date.now());
    vt().then((o) => {
      I.value = o;
    }, () => {
    });
    const L = () => ({ item: { id: r.item.id }, limit: Me }), b = (o) => c("denied", o), C = ge(async (o) => {
      const s = await r.work.boardRead(r.board, "list_comments", { ...L(), after: o });
      return { rows: s.comments, after: s.after };
    }, (o) => o.id, b), E = ge(async (o) => {
      const s = await r.work.boardRead(r.board, "list_history", { ...L(), before: o });
      return { rows: s.entries, after: s.next };
    }, (o) => o.seq + ":" + o.n, b), M = ge((o) => Vt(r.work, r.board, {
      where: { field: "parent", op: "eq", value: r.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Me,
      after: o
    }), (o) => o.id, b), K = ge(async (o) => {
      const s = await r.work.boardRead(r.board, "list_links", { ...L(), after: o });
      return { rows: s.links, after: s.after };
    }, (o) => JSON.stringify([o.type, o.source, o.target]), b), H = rt(() => [
      ...C.rows.value.map((o) => o.author),
      ...E.rows.value.map((o) => o.actor)
    ]), le = P(() => K.rows.value.map((o) => {
      const s = "item" in o.source && o.source.board === r.board && o.source.item === r.item.id, l = r.schema.relation_types.find((q) => q.id === o.type);
      return { label: (s ? l?.outward : l?.inward) ?? o.type, peer: s ? o.target : o.source };
    }));
    function Q(o, s = !1) {
      g.value = o;
      const l = (q) => {
        (s || !q.loaded.value && !q.pending.value) && q.load();
      };
      o === "activity" && (l(C), l(E)), o === "relationships" && (l(M), l(K));
    }
    be(() => r.item.id, () => {
      for (const o of [C, E, M, K]) o.reset();
      y.value = "", $.value = [], w.value = void 0, Q("activity");
    }, { immediate: !0 }), be(() => r.sequence, () => {
      z.value = Date.now(), Q(g.value, !0);
    });
    async function T() {
      const o = y.value.trim();
      if (r.locked || !r.writable || !o) return;
      const s = o.includes("@") ? $.value : [];
      await r.submit([{ op: "comment", item: r.item.id, body: o, ...s.length ? { mentions: s } : {} }], () => {
        y.value = "", $.value = [], C.load();
      });
    }
    const F = P(() => {
      const o = [];
      if (m.value !== "history")
        for (const s of C.rows.value) o.push({ kind: "comment", at: s.created_at, key: "c" + s.id, comment: s });
      if (m.value !== "comments")
        for (const s of Tt(r.schema, r.item, E.rows.value))
          o.push({ kind: "history", at: s.entry.at, key: "h" + s.entry.seq + ":" + s.entry.n, ...s });
      return o.sort((s, l) => s.at.localeCompare(l.at));
    });
    function x(o) {
      w.value = o.id, U.value = o.body, W.value = o.mentions ?? [];
    }
    async function ne(o) {
      const s = U.value.trim();
      r.locked || !s || await r.submit([{ op: "comment", item: r.item.id, comment: o.id, body: s, mentions: W.value }], () => {
        w.value = void 0, C.load();
      });
    }
    const de = N();
    async function re(o) {
      r.locked || await r.submit([{ op: "comment", item: r.item.id, comment: o.id, delete: !0 }], () => {
        de.value = void 0, C.load();
      });
    }
    function Z(o, s, l = r.board) {
      o.ctrlKey || o.metaKey || o.shiftKey || o.altKey || (o.preventDefault(), r.locked || c("open", s, l));
    }
    function ke({ entry: o, field: s }) {
      return o.kind === "state" ? "Changed status" : o.field ? "Changed " + (s?.title ?? o.field) : o.kind === "approval.recorded" ? "Recorded an approval" : o.kind === "created" ? "Created the issue" : o.kind.replace(/[._]/g, " ");
    }
    return (o, s) => (i(), n("section", qa, [
      h(Ft, {
        value: g.value,
        label: "Issue sections",
        items: f.value.map((l) => ({ ...l, controls: e(R) + "-" + l.value })),
        "onUpdate:value": Q
      }, null, 8, ["value", "items"]),
      g.value === "activity" ? (i(), n("div", {
        key: 0,
        id: e(R) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        k("div", Ea, [
          (i(), n(V, null, Y(["all", "comments", "history"], (l) => h(e(S), {
            key: l,
            type: "button",
            text: "",
            size: "small",
            severity: "secondary",
            label: l === "all" ? "All" : l === "comments" ? "Comments" : "History",
            "aria-pressed": m.value === l,
            onClick: (q) => m.value = l
          }, null, 8, ["label", "aria-pressed", "onClick"])), 64))
        ]),
        m.value !== "comments" && e(E).after.value ? (i(), D(e(S), {
          key: 0,
          text: "",
          size: "small",
          label: "Show earlier activity",
          loading: e(E).pending.value,
          onClick: s[0] || (s[0] = (l) => e(E).load(!0))
        }, null, 8, ["loading"])) : v("", !0),
        e(C).pending.value && !e(C).loaded.value || e(E).pending.value && !e(E).loaded.value ? (i(), n("p", La, "Loading activity…")) : v("", !0),
        e(C).error.value ? (i(), n("div", Ma, [
          G(p(e(ie)(e(C).error.value).message) + " ", 1),
          h(e(S), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: s[1] || (s[1] = (l) => e(C).retry())
          })
        ])) : v("", !0),
        e(E).error.value ? (i(), n("div", Oa, [
          G(p(e(ie)(e(E).error.value).message) + " ", 1),
          h(e(S), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: s[2] || (s[2] = (l) => e(E).retry())
          })
        ])) : e(C).loaded.value && e(E).loaded.value && !F.value.length ? (i(), n("p", Na, p(m.value === "history" ? "No history yet." : "No comments yet."), 1)) : v("", !0),
        F.value.length ? (i(), n("ol", Ka, [
          (i(!0), n(V, null, Y(F.value, (l) => (i(), n("li", {
            key: l.key,
            class: nt(l.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            l.kind === "comment" ? (i(), n(V, { key: 0 }, [
              h(Bt, {
                id: l.comment.author,
                name: e(H)(l.comment.author)
              }, null, 8, ["id", "name"]),
              k("div", Ta, [
                k("div", Fa, [
                  k("strong", null, p(e(H)(l.comment.author) ?? "Person unavailable"), 1),
                  k("time", {
                    datetime: l.comment.created_at,
                    title: e(_e)(l.comment.created_at)
                  }, p(e(he)(l.comment.created_at, z.value)), 9, Ba),
                  l.comment.edited_at ? (i(), n("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(_e)(l.comment.edited_at)
                  }, "edited", 8, Va)) : v("", !0),
                  a.writable && I.value === l.comment.author && w.value !== l.comment.id ? (i(), n("span", Ua, [
                    h(e(S), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Edit",
                      "aria-label": "Edit comment from " + e(he)(l.comment.created_at, z.value),
                      disabled: a.locked,
                      onClick: (q) => x(l.comment)
                    }, null, 8, ["aria-label", "disabled", "onClick"]),
                    h(e(S), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Delete",
                      "aria-label": "Delete comment from " + e(he)(l.comment.created_at, z.value),
                      disabled: a.locked,
                      onClick: (q) => de.value = l.comment.id
                    }, null, 8, ["aria-label", "disabled", "onClick"])
                  ])) : v("", !0)
                ]),
                de.value === l.comment.id ? (i(), n("div", ja, [
                  s[16] || (s[16] = k("span", null, "Delete this comment?", -1)),
                  h(e(S), {
                    type: "button",
                    size: "small",
                    severity: "danger",
                    label: "Delete comment",
                    disabled: a.locked,
                    onClick: (q) => re(l.comment)
                  }, null, 8, ["disabled", "onClick"]),
                  h(e(S), {
                    type: "button",
                    size: "small",
                    text: "",
                    severity: "secondary",
                    label: "Keep",
                    onClick: s[3] || (s[3] = (q) => de.value = void 0)
                  })
                ])) : v("", !0),
                w.value === l.comment.id ? (i(), D(at, {
                  key: 1,
                  modelValue: U.value,
                  "onUpdate:modelValue": s[5] || (s[5] = (q) => U.value = q),
                  mentions: W.value,
                  "onUpdate:mentions": s[6] || (s[6] = (q) => W.value = q),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: a.locked,
                  onSubmit: (q) => ne(l.comment),
                  onCancel: s[7] || (s[7] = (q) => w.value = void 0)
                }, {
                  actions: ae(() => [
                    h(e(S), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: s[4] || (s[4] = (q) => w.value = void 0)
                    }),
                    h(e(S), {
                      type: "button",
                      size: "small",
                      label: "Save",
                      disabled: a.locked || !U.value.trim(),
                      onClick: (q) => ne(l.comment)
                    }, null, 8, ["disabled", "onClick"])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (i(), D(dt, {
                  key: 2,
                  source: l.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (i(), n(V, { key: 1 }, [
              s[18] || (s[18] = k("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              k("span", Ha, [
                k("strong", null, p(e(H)(l.entry.actor) ?? "Person unavailable"), 1),
                G(" " + p(ke(l).charAt(0).toLowerCase() + ke(l).slice(1)) + " ", 1),
                l.entry.kind !== "created" && (l.entry.before != null || l.entry.after != null) ? (i(), n(V, { key: 0 }, [
                  h(we, {
                    field: l.field,
                    value: l.entry.before,
                    name: e(H)
                  }, null, 8, ["field", "value", "name"]),
                  s[17] || (s[17] = k("span", { "aria-label": "changed to" }, "→", -1)),
                  h(we, {
                    field: l.field,
                    value: l.entry.after,
                    name: e(H)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : v("", !0),
                k("time", {
                  datetime: l.entry.at,
                  title: e(_e)(l.entry.at)
                }, p(e(he)(l.entry.at, z.value)), 9, Wa)
              ])
            ], 64))
          ], 2))), 128))
        ])) : v("", !0),
        m.value !== "history" && e(C).after.value ? (i(), D(e(S), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(C).pending.value,
          onClick: s[8] || (s[8] = (l) => e(C).load(!0))
        }, null, 8, ["loading"])) : v("", !0),
        a.writable && m.value !== "history" ? (i(), n("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Le(T, ["prevent"])
        }, [
          h(at, {
            modelValue: y.value,
            "onUpdate:modelValue": s[9] || (s[9] = (l) => y.value = l),
            mentions: $.value,
            "onUpdate:mentions": s[10] || (s[10] = (l) => $.value = l),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: a.locked,
            onSubmit: T,
            onCancel: s[11] || (s[11] = (l) => y.value = "")
          }, {
            actions: ae(() => [
              h(e(S), {
                type: "submit",
                label: "Comment",
                "aria-label": "Post comment",
                size: "small",
                disabled: a.locked || !y.value.trim()
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["modelValue", "mentions", "disabled"])
        ], 32)) : v("", !0)
      ], 8, Da)) : g.value === "relationships" ? (i(), n("div", {
        key: 1,
        id: e(R) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        s[19] || (s[19] = k("h3", null, "Child issues", -1)),
        e(M).pending.value && !e(M).loaded.value ? (i(), n("p", Xa, "Loading child issues…")) : v("", !0),
        e(M).error.value ? (i(), n("div", Ga, [
          G(p(e(ie)(e(M).error.value).message) + " ", 1),
          h(e(S), {
            text: "",
            size: "small",
            label: "Retry child issues",
            onClick: s[12] || (s[12] = (l) => e(M).retry())
          })
        ])) : e(M).loaded.value && !e(M).rows.value.length ? (i(), n("p", Ya, "No child issues.")) : v("", !0),
        e(M).rows.value.length ? (i(), n("ul", Qa, [
          (i(!0), n(V, null, Y(e(M).rows.value, (l) => (i(), n("li", {
            key: l.id
          }, [
            k("a", {
              class: "kanban-issue-link",
              href: e(Oe) + "/" + e(Ne)(a.board, l.id),
              onClick: (q) => Z(q, l.id)
            }, p(l.key) + " · " + p(e(Ie)(l)), 9, Za),
            k("small", null, p(e(Ae)(a.schema, l)), 1)
          ]))), 128))
        ])) : v("", !0),
        e(M).after.value ? (i(), D(e(S), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(M).pending.value,
          onClick: s[13] || (s[13] = (l) => e(M).load(!0))
        }, null, 8, ["loading"])) : v("", !0),
        s[20] || (s[20] = k("h3", null, "Linked issues", -1)),
        e(K).pending.value && !e(K).loaded.value ? (i(), n("p", ei, "Loading links…")) : v("", !0),
        e(K).error.value ? (i(), n("div", ti, [
          G(p(e(ie)(e(K).error.value).message) + " ", 1),
          h(e(S), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: s[14] || (s[14] = (l) => e(K).retry())
          })
        ])) : e(K).loaded.value && !le.value.length ? (i(), n("p", ai, "No linked issues.")) : v("", !0),
        le.value.length ? (i(), n("ul", ii, [
          (i(!0), n(V, null, Y(le.value, (l, q) => (i(), n("li", { key: q }, [
            G(p(l.label) + " ", 1),
            "item" in l.peer ? (i(), n("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Oe) + "/" + e(Ne)(l.peer.board, l.peer.item),
              "aria-label": l.label + ", open linked issue " + (q + 1),
              onClick: (pe) => Z(pe, l.peer.item, l.peer.board)
            }, "Open issue", 8, li)) : (i(), n("span", ni, "Unavailable issue"))
          ]))), 128))
        ])) : v("", !0),
        e(K).after.value ? (i(), D(e(S), {
          key: 9,
          text: "",
          label: "Load more links",
          size: "small",
          loading: e(K).pending.value,
          onClick: s[15] || (s[15] = (l) => e(K).load(!0))
        }, null, 8, ["loading"])) : v("", !0)
      ], 8, Ja)) : g.value === "runs" ? (i(), n("div", {
        key: 2,
        id: e(R) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        h(_a, {
          work: a.work,
          board: a.board,
          item: a.item,
          schema: a.schema,
          sequence: a.sequence,
          onDenied: b
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, si)) : v("", !0)
    ]));
  }
}), ye = 320, Ee = 760, ri = 320;
function ui(a) {
  const A = N(480), r = N(Ee), c = P(() => Math.max(ye, Math.min(r.value, A.value)));
  let R, f = !1, g = !1, y;
  function $() {
    if (R)
      try {
        localStorage.setItem(R, String(A.value));
      } catch {
      }
  }
  async function m() {
    try {
      const b = await vt();
      if (!b) return;
      if (R = "work-kanban.issue-panel-width." + b, g) $();
      else {
        const C = Number(localStorage.getItem(R));
        Number.isFinite(C) && C >= ye && C <= Ee && (A.value = C);
      }
    } catch {
    }
  }
  be(a, (b, C, E) => {
    if (!b) return;
    const M = (H) => {
      r.value = Math.max(ye, Math.min(Ee, H - ri));
    }, K = new ResizeObserver(([H]) => M(H.contentRect.width));
    K.observe(b), E(() => K.disconnect()), f || (f = !0, m());
  }, { immediate: !0, flush: "post" });
  function I(b) {
    A.value = Math.max(ye, Math.min(r.value, Math.round(b))), g = !0;
  }
  function w() {
    const b = a();
    return b && getComputedStyle(b).direction === "rtl" ? -1 : 1;
  }
  function U(b) {
    if (b.button !== 0 || !b.isPrimary) return;
    const C = b.currentTarget;
    C.focus({ preventScroll: !0 }), C.setPointerCapture(b.pointerId), y = { id: b.pointerId, x: b.clientX, width: c.value, direction: w() }, b.preventDefault();
  }
  function W(b) {
    y?.id === b.pointerId && I(y.width + (y.x - b.clientX) * y.direction);
  }
  function z(b) {
    y?.id === b.pointerId && (y = void 0, g && $());
  }
  function L(b) {
    const C = (b.shiftKey ? 64 : 16) * w(), E = {
      ArrowLeft: c.value + C,
      ArrowRight: c.value - C,
      Home: ye,
      End: r.value
    };
    Object.hasOwn(E, b.key) && (b.preventDefault(), I(E[b.key]), $());
  }
  return { width: c, minimum: ye, available: r, start: U, move: W, stop: z, key: L };
}
const di = ["data-full-page", "role", "aria-labelledby"], ci = ["aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], vi = ["id", "data-scrolled"], mi = { class: "kx-drawer-h kanban-issue-header" }, fi = ["id"], yi = ["title"], bi = { class: "kanban-issue-header-actions" }, ki = { class: "kx-drawer-b kanban-issue-body" }, pi = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, gi = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, hi = ["href", "aria-disabled"], wi = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, $i = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, xi = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, Ci = { key: 0 }, Pi = { class: "kanban-issue-fields" }, Si = {
  key: 0,
  class: "kanban-status-anchor"
}, Ri = ["data-status-tone"], zi = { class: "kanban-status-options" }, Ii = ["id"], Ai = {
  key: 2,
  class: "kanban-issue-approval"
}, _i = { key: 0 }, qi = { class: "kx-head-sub" }, Di = { class: "kanban-issue-form-actions" }, Ei = { class: "kanban-issue-fields" }, Li = { class: "kx-head-sub" }, Mi = {
  key: 7,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, Oi = { class: "kx-head-sub" }, Ji = /* @__PURE__ */ $e({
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
  setup(a, { expose: A, emit: r }) {
    const c = a, R = r, f = oe(), g = oe(), y = N(!1), $ = oe(), m = oe(), I = oe(), w = ui(() => c.surface), U = N(), W = N(!1), z = N(), L = N(!1);
    function b(t) {
      L.value = t.currentTarget.scrollTop > 0;
    }
    const C = Ke(), E = tt(), M = tt(), K = _t(/* @__PURE__ */ new Map()), H = P(() => c.issue ? K.get(c.issue) : void 0), le = P(() => H.value?.saving ?? !1), Q = P(() => H.value?.command.uncertain ?? !1), T = P(() => le.value || Q.value), F = P(() => Ut(c.schema)), x = P(() => {
      const t = c.summaryItem;
      if (f.value?.item.id === c.issue) return f.value?.item;
      if (!t || t.id !== c.issue || fe(m.value)) return;
      const { id: d, key: u, type: _, state: J, version: B, parent: X } = t, O = { title: jt(t) };
      Object.hasOwn(t.values, "assignee") && (O.assignee = Ye(t.values.assignee));
      const te = Object.fromEntries(Object.keys(O).map((me) => [me, "visible"]));
      return { id: d, key: u, type: _, state: J, version: B, parent: X, values: O, value_states: te };
    }), ne = P(() => F.value.item_types.find((t) => t.id === x.value?.type)), de = P(() => F.value.processes.find((t) => t.id === ne.value?.process)), re = P(() => de.value?.states.find((t) => t.id === x.value?.state)), Z = P(() => x.value ? Ht(F.value, x.value) : []), ke = P(() => Z.value.filter((t) => f.value?.field_edit?.[t.code] === "editable")), o = P(() => Z.value.filter((t) => Wt(t) || re.value?.require?.includes(t.code))), s = P(() => Z.value.filter((t) => !o.value.includes(t))), l = P(() => f.value ? Jt(F.value, f.value) : []), q = P(() => Z.value.find((t) => t.code === "title") ?? Z.value.find((t) => t.code === "name")), pe = P(() => Z.value.find((t) => t.code === "description")), mt = P(() => o.value.filter((t) => !["title", "name", "description"].includes(t.code))), ee = oe(), se = P(() => c.board.access.write && f.value?.access.write === !0), ft = P(() => c.summaryAssignee && Ye(c.summaryItem?.values.assignee));
    function Te(t) {
      const d = ft.value, u = st(t);
      if (d && u?.id === d.id && u.kind === d.kind) return c.summaryAssignee;
    }
    const yt = rt(() => [
      ...Z.value.filter((t) => t.type === "principal" || t.form === "principal").map((t) => x.value?.values[t.code]),
      ...x.value?.gate?.approvals.map((t) => t.principal) ?? []
    ].filter((t) => !Te(t))), bt = (t) => Te(t) ?? yt(t), j = N(), kt = P(() => F.value.fields.filter((t) => j.value?.fields.includes(t.code))), pt = P(() => c.plannedMove?.operations.find((t) => t.op === "transition"));
    function Fe() {
      f.value = void 0, g.value = void 0, j.value = void 0, ee.value = void 0;
    }
    function Be(t) {
      fe(t) && (E(), M(), Fe(), y.value = !1, m.value = t, R("denied", t));
    }
    async function Ve(t) {
      const d = M();
      if ($.value = void 0, g.value = void 0, !!t)
        try {
          const u = await et(c.work, c.board.board_id, t);
          d() && (g.value = u.item);
        } catch (u) {
          d() && !fe(u) && ($.value = u);
        }
    }
    async function ce(t, d = !1, u) {
      const _ = c.issue;
      if (!_) return;
      const J = E();
      y.value = !0, m.value = void 0;
      try {
        const B = c.board.board_id, X = c.board.access.write, te = await ((d ? c.initialIssue?.(B, _, X, t) : void 0) ?? et(c.work, B, _, X, t, u));
        if (!J()) return;
        f.value = te, !te.access.write && !Q.value && (j.value = void 0, ee.value = void 0), (t === void 0 || g.value?.id !== te.item.parent) && Ve(te.item.parent);
        const me = pt.value;
        if (me && me.item === _ && !j.value) {
          const Xe = ot(te.transitions).find((Pe) => Pe.id === me.transition && Pe.region === me.region);
          Xe ? Je(Xe, c.plannedMove?.operations.map((Pe) => ({ ...Pe }))) : I.value = new Error("This issue cannot move to that status. Review its workflow and try again.");
        }
      } catch (B) {
        J() && (m.value = B, Be(B));
      } finally {
        J() && (y.value = !1);
      }
    }
    A({
      openedItem: P(() => f.value?.item),
      refresh: (t) => {
        if (c.issue && !fe(m.value)) return ce(t);
      }
    });
    function gt(t) {
      E(), M(), U.value?.hide(), Fe(), y.value = !1, $.value = void 0, m.value = void 0, I.value = H.value?.problem, t && (ce(c.sequence, !0), ze(() => {
        z.value?.focus({ preventScroll: !0 });
        const d = z.value?.parentElement;
        d && (d.scrollTop = 0);
      }));
    }
    be(
      [() => c.issue, () => c.sequence, () => c.board.access.write, () => c.plannedMove],
      ([t, d, u, _], [J, B, X, O]) => {
        t !== J ? gt(t) : t && (d !== B || u !== X || _ && _ !== O) && ce(d);
      },
      { immediate: !0 }
    ), qt(() => {
      E(), M();
    });
    function Ue(t, d) {
      T.value || R("open", t, d);
    }
    function ht(t) {
      t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || (t.preventDefault(), g.value && Ue(g.value.id));
    }
    function je() {
      T.value || R("close");
    }
    function wt() {
      z.value?.focus({ preventScroll: !0 }), ce();
    }
    function $t(t) {
      t.defaultPrevented || T.value || (W.value ? U.value?.hide() : j.value ? qe() : je());
    }
    function xt(t) {
      !x.value || !He(t) || T.value || j.value || ee.value || (ee.value = { field: t.code, item: x.value, value: x.value.values[t.code] }, I.value = void 0);
    }
    function He(t) {
      return se.value && ke.value.includes(t);
    }
    function xe(t) {
      const d = ee.value, u = d?.field === t.code;
      return {
        field: t,
        value: u ? d.value : x.value?.values[t.code],
        editable: He(t),
        editing: u,
        saving: T.value || !!j.value,
        board: c.board.board_id,
        work: c.work,
        name: bt,
        onEdit: () => xt(t),
        onInput: Ct,
        onCommit: Pt,
        onCancel: Ce
      };
    }
    function Ct(t) {
      ee.value && (ee.value = { ...ee.value, value: t });
    }
    function Ce() {
      ee.value = void 0, I.value = void 0;
    }
    async function Pt() {
      const t = ee.value;
      if (!t || T.value) return;
      if (!ke.value.some((u) => u.code === t.field)) return Ce();
      const d = Gt(t.item.values, { [t.field]: t.value }, [t.field]);
      if (!d.values && !d.clear) return Ce();
      await ve([{ op: "set", item: t.item.id, expect_version: t.item.version, ...d }], Ce);
    }
    function qe() {
      j.value = void 0, I.value = void 0, c.plannedMove && R("moveFinished");
    }
    function We(t) {
      return [C, "transition", t.id, t.region].filter(Boolean).join("-");
    }
    function St(t) {
      U.value?.hide(), Je(t);
    }
    function Rt() {
      U.value?.hide(), x.value && ve([{ op: "approve", item: x.value.id, visit: x.value.visit, decision: "approve" }]);
    }
    async function ve(t, d, u = !1) {
      if (!se.value || le.value || !x.value || Q.value && !u) return !1;
      const _ = x.value.id, J = c.board.board_id, B = H.value ?? {
        command: new Yt((O) => ea(c.work, J, O)),
        saving: !1,
        success: d
      };
      K.set(_, { ...B, saving: !0 }), I.value = void 0;
      let X;
      try {
        const O = await B.command.submit({ ops: t }), te = O.seq ?? O.as_of;
        return c.issue === _ && (B.success?.(), await ce(te, !1, O.token)), R("changed", te, !1, O.token), !0;
      } catch (O) {
        return X = O, c.issue === _ && (I.value = O, fe(O) && (f.value && (f.value = { ...f.value, access: { ...f.value.access, write: !1 }, field_edit: void 0 }), await ce())), fe(O) && R("denied", O), !1;
      } finally {
        B.command.uncertain ? K.set(_, { ...B, saving: !1, problem: X }) : K.delete(_);
      }
    }
    async function zt() {
      Q.value && await ve([], void 0, !0);
    }
    function Je(t, d) {
      if (!f.value || !se.value || T.value) return;
      const u = Qt(F.value, f.value, t.id, t.region);
      if (!u) return;
      const _ = f.value.item, [J, ...B] = d ?? [{ op: "transition", item: _.id, transition: t.id, region: t.region }], X = [{ ...J, expect_version: _.version }, ...B];
      !u.length && !d ? ve(X) : j.value = { fields: u.map((O) => O.code), values: {}, operations: X };
    }
    function It() {
      const t = j.value;
      if (!t || !se.value || T.value || t.fields.some((_) => !Zt(t.values[_]))) return;
      const [d, ...u] = t.operations;
      ve([{ ...d, values: t.values }, ...u], qe);
    }
    return (t, d) => a.issue ? (i(), n("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": a.fullPage || void 0,
      style: Et({ "--kanban-issue-width": e(w).width.value + "px" }),
      role: a.fullPage ? "region" : "dialog",
      "aria-labelledby": e(C) + "-identity",
      onKeydown: Dt($t, ["esc"])
    }, [
      a.fullPage ? v("", !0) : (i(), n("div", {
        key: 0,
        class: "kanban-issue-resizer",
        role: "separator",
        tabindex: "0",
        "aria-label": "Issue panel width",
        "aria-orientation": "vertical",
        "aria-controls": e(C) + "-panel",
        "aria-valuemin": e(w).minimum,
        "aria-valuemax": e(w).available.value,
        "aria-valuenow": e(w).width.value,
        onPointerdown: d[0] || (d[0] = //@ts-ignore
        (...u) => e(w).start && e(w).start(...u)),
        onPointermove: d[1] || (d[1] = //@ts-ignore
        (...u) => e(w).move && e(w).move(...u)),
        onPointerup: d[2] || (d[2] = //@ts-ignore
        (...u) => e(w).stop && e(w).stop(...u)),
        onPointercancel: d[3] || (d[3] = //@ts-ignore
        (...u) => e(w).stop && e(w).stop(...u)),
        onLostpointercapture: d[4] || (d[4] = //@ts-ignore
        (...u) => e(w).stop && e(w).stop(...u)),
        onKeydown: d[5] || (d[5] = //@ts-ignore
        (...u) => e(w).key && e(w).key(...u))
      }, null, 40, ci)),
      k("div", {
        id: e(C) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": L.value || void 0,
        onScrollPassive: b
      }, [
        k("header", mi, [
          x.value ? (i(), D(Xt, {
            key: 0,
            type: x.value.type,
            label: ne.value?.title
          }, null, 8, ["type", "label"])) : v("", !0),
          k("div", {
            id: e(C) + "-identity",
            ref_key: "header",
            ref: z,
            class: "kx-drawer-title kx-focus-outline kanban-issue-identity",
            tabindex: "-1"
          }, [
            k("span", null, p(x.value?.key ?? "Issue details"), 1)
          ], 8, fi),
          ne.value ? (i(), n("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: ne.value.title
          }, p(ne.value.title), 9, yi)) : v("", !0),
          k("div", bi, [
            x.value ? (i(), D(e(S), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": a.fullPage ? "Open side panel" : "Open full page",
              title: a.fullPage ? "Open side panel" : "Open full page",
              disabled: T.value,
              onClick: d[6] || (d[6] = (u) => R("fullPage", !a.fullPage))
            }, {
              icon: ae(() => [
                h(e(ue), {
                  icon: a.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : v("", !0),
            x.value ? (i(), D(e(S), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: a.copyStatus || "Copy link",
              onClick: d[7] || (d[7] = (u) => R("copy"))
            }, {
              icon: ae(() => [
                h(e(ue), {
                  icon: a.copyStatus === "Issue link copied." ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : v("", !0),
            h(e(S), {
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Close issue details",
              title: "Close issue details",
              disabled: T.value,
              onClick: je
            }, {
              icon: ae(() => [
                h(e(ue), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        k("div", ki, [
          m.value ? (i(), n("div", pi, [
            G(p(e(ie)(m.value, F.value).message) + " ", 1),
            h(e(S), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry issue",
              onClick: wt
            })
          ])) : v("", !0),
          y.value && !x.value ? (i(), D(Qe, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : v("", !0),
          x.value ? (i(), n(V, { key: 2 }, [
            x.value.parent ? (i(), n("nav", gi, [
              h(e(ue), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              g.value ? (i(), n("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Oe) + "/" + e(Ne)(a.board.board_id, g.value.id),
                "aria-disabled": T.value || void 0,
                onClick: ht
              }, p(g.value.key) + " · " + p(e(Ie)(g.value)), 9, hi)) : $.value ? (i(), n(V, { key: 1 }, [
                d[12] || (d[12] = k("span", null, "Parent issue could not be loaded.", -1)),
                h(e(S), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: d[8] || (d[8] = (u) => Ve(x.value.parent))
                })
              ], 64)) : (i(), n("span", wi, "Loading parent issue…"))
            ])) : v("", !0),
            q.value ? (i(), D(Se, De({ key: 1 }, xe(q.value), {
              heading: e(Ie)(x.value)
            }), null, 16, ["heading"])) : (i(), n("h2", $i, p(e(Ie)(x.value)), 1)),
            I.value ? (i(), n("div", xi, [
              G(p(e(ie)(I.value, F.value).message) + " ", 1),
              e(ie)(I.value, F.value).code ? (i(), n("small", Ci, p(e(ie)(I.value, F.value).code), 1)) : v("", !0),
              Q.value ? (i(), D(e(S), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: le.value,
                onClick: zt
              }, null, 8, ["loading"])) : v("", !0)
            ])) : v("", !0),
            k("dl", Pi, [
              k("div", null, [
                d[13] || (d[13] = k("dt", { class: "kx-head-sub" }, "Status", -1)),
                k("dd", null, [
                  se.value && (l.value.length || x.value.gate?.can_approve) ? (i(), n("div", Si, [
                    h(e(S), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e(Ae)(F.value, x.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": W.value,
                      disabled: T.value || !!j.value,
                      onClick: d[9] || (d[9] = Le((u) => U.value?.toggle(u), ["stop"]))
                    }, {
                      default: ae(() => [
                        k("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(Ze)(re.value),
                          "aria-hidden": "true"
                        }, null, 8, Ri),
                        k("span", null, p(e(Ae)(F.value, x.value)), 1),
                        h(e(ue), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    h(e(ta), {
                      ref_key: "statusPopover",
                      ref: U,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: d[10] || (d[10] = (u) => W.value = !0),
                      onHide: d[11] || (d[11] = (u) => W.value = !1)
                    }, {
                      default: ae(() => [
                        k("ul", zi, [
                          (i(!0), n(V, null, Y(l.value, ({ edge: u, reason: _ }, J) => (i(), n("li", {
                            key: u.id + ":" + (u.region ?? "")
                          }, [
                            h(e(S), {
                              type: "button",
                              text: "",
                              severity: "secondary",
                              size: "small",
                              label: u.name,
                              autofocus: J === 0,
                              "aria-disabled": _ ? !0 : void 0,
                              "aria-describedby": _ ? We(u) : void 0,
                              onClick: (B) => !_ && St(u)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            _ ? (i(), n("small", {
                              key: 0,
                              id: We(u)
                            }, p(_), 9, Ii)) : v("", !0)
                          ]))), 128))
                        ]),
                        x.value.gate?.can_approve ? (i(), D(e(S), {
                          key: 0,
                          type: "button",
                          text: "",
                          severity: "secondary",
                          size: "small",
                          label: "Approve",
                          onClick: Rt
                        })) : v("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (i(), D(aa, {
                    key: 1,
                    label: e(Ae)(F.value, x.value),
                    tone: e(Ze)(re.value)
                  }, null, 8, ["label", "tone"])),
                  x.value.gate ? (i(), n("small", Ai, [
                    G(p(x.value.gate.approvals.filter((u) => u.decision === "approve").length) + " approvals", 1),
                    re.value?.release_when?.approvals ? (i(), n("span", _i, " of " + p(re.value.release_when.approvals.min) + " required", 1)) : v("", !0)
                  ])) : v("", !0)
                ])
              ]),
              (i(!0), n(V, null, Y(mt.value, (u) => (i(), n("div", {
                key: u.code
              }, [
                k("dt", qi, p(u.title), 1),
                k("dd", null, [
                  h(Se, De({ ref_for: !0 }, xe(u)), null, 16)
                ])
              ]))), 128))
            ]),
            y.value && !f.value ? (i(), D(Qe, {
              key: 4,
              variant: "issue",
              label: "Loading issue details…"
            })) : v("", !0),
            j.value ? (i(), n("form", {
              key: 5,
              class: "kanban-issue-edit",
              onSubmit: Le(It, ["prevent"])
            }, [
              d[14] || (d[14] = k("h3", null, "Confirm status change", -1)),
              (i(!0), n(V, null, Y(kt.value, (u) => (i(), D(ut, {
                key: u.code,
                modelValue: j.value.values[u.code],
                "onUpdate:modelValue": (_) => j.value.values[u.code] = _,
                field: u,
                work: a.work,
                board: a.board.board_id,
                required: "",
                disabled: T.value || !se.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              k("div", Di, [
                h(e(S), {
                  type: "button",
                  label: "Cancel",
                  severity: "secondary",
                  text: "",
                  size: "small",
                  disabled: T.value,
                  onClick: qe
                }, null, 8, ["disabled"]),
                h(e(S), {
                  type: "submit",
                  label: "Confirm move",
                  size: "small",
                  loading: le.value,
                  disabled: !se.value || Q.value
                }, null, 8, ["loading", "disabled"])
              ])
            ], 32)) : v("", !0),
            s.value.length ? (i(), D(Nt, {
              key: 6,
              label: "More fields"
            }, {
              default: ae(() => [
                k("dl", Ei, [
                  (i(!0), n(V, null, Y(s.value, (u) => (i(), n("div", {
                    key: u.code
                  }, [
                    k("dt", Li, p(u.title), 1),
                    k("dd", null, [
                      h(Se, De({ ref_for: !0 }, xe(u)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : v("", !0),
            pe.value ? (i(), n("section", Mi, [
              k("h3", Oi, p(pe.value.title), 1),
              h(Se, Lt(Mt(xe(pe.value))), null, 16)
            ])) : v("", !0),
            f.value ? (i(), D(oi, {
              key: 8,
              item: f.value.item,
              schema: F.value,
              board: a.board.board_id,
              work: a.work,
              writable: se.value,
              locked: T.value || !!j.value,
              sequence: a.sequence,
              submit: ve,
              onOpen: Ue,
              onDenied: Be
            }, null, 8, ["item", "schema", "board", "work", "writable", "locked", "sequence"])) : v("", !0),
            f.value ? Ot(t.$slots, "extensions", {
              issue: f.value.item
            }, void 0, void 0, 9) : v("", !0)
          ], 64)) : v("", !0)
        ])
      ], 40, vi)
    ], 44, di)) : v("", !0);
  }
});
export {
  Ji as default
};
