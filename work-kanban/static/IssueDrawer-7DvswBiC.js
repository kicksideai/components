import { defineComponent as $e, ref as K, computed as P, openBlock as i, createElementBlock as n, Fragment as V, renderList as Y, createBlock as D, unref as e, withCtx as ae, createElementVNode as k, toDisplayString as p, createCommentVNode as m, useId as _e, watch as be, nextTick as ze, createVNode as g, isRef as Ye, resolveDynamicComponent as qt, normalizeClass as st, createTextVNode as G, shallowRef as oe, withModifiers as Me, shallowReactive as Dt, onScopeDispose as Et, withKeys as Lt, normalizeStyle as Mt, mergeProps as Ee, normalizeProps as Ot, guardReactiveProps as Nt, renderSlot as Kt } from "vue";
import { Icon as ue } from "@iconify/vue";
import { _ as Tt } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import { d as Oe, _ as ot, e as _t, r as Ft, u as ge, a as ie, i as Ne, w as rt, g as ut, h as Bt, j as Vt, k as Ke, l as Te, t as Ie, s as Ae, q as Ut, c as jt, m as fe, n as Ht, o as Qe, v as Wt, x as Jt, y as Xt, z as Gt, A as Ze, B as et, C as tt, D as Yt, K as Qt, E as Zt, p as ea, b as ta, F as at } from "./kanban-page-DDyBtw_D.js";
import R from "primevue/button";
import aa from "primevue/popover";
import { _ as ia } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
import { _ as dt, a as ct, e as qe, r as he, b as it } from "./FieldControl.vue_vue_type_script_setup_true_lang-Cgb-UycV.js";
import vt from "primevue/tag";
import { api as la } from "@wippy-fe/proxy";
const na = {
  key: 0,
  class: "issue-field-values"
}, sa = { dir: "auto" }, oa = {
  key: 3,
  class: "issue-field-value",
  dir: "auto"
}, we = /* @__PURE__ */ $e({
  __name: "FieldDisplay",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    name: { type: Function },
    marks: { type: Boolean }
  },
  setup(a) {
    const z = a, r = K(!1), c = P(() => Array.isArray(z.value) ? z.value.slice(0, r.value ? void 0 : 4) : []), I = P(() => z.marks && !Array.isArray(z.value) ? Oe(z.value) : void 0), y = P(() => Array.isArray(z.value) ? z.value.length - 4 : 0);
    function S(v) {
      if (v == null || v === "") return "—";
      const w = Oe(v);
      if (w) return z.name?.(w) ?? (w.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof v == "object") return "Referenced item";
      if (typeof v == "boolean") return v ? "Yes" : "No";
      const f = z.field?.options?.find(($) => $.id === v);
      if (f) return f.label ?? f.id;
      if (z.field?.form === "time" && typeof v == "string") {
        const $ = new Date(/^\d{4}-\d{2}-\d{2}$/.test(v) ? v + "T00:00:00" : v);
        if (!Number.isNaN($.valueOf())) return $.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
      }
      return String(v);
    }
    return (v, w) => Array.isArray(a.value) && a.value.length ? (i(), n("span", na, [
      (i(!0), n(V, null, Y(c.value, (f, $) => (i(), D(e(vt), {
        key: $,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: ae(() => [
          k("span", sa, p(S(f)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      y.value > 0 ? (i(), D(e(R), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: r.value ? "Show fewer" : "Show " + y.value + " more",
        "aria-label": (r.value ? "Show fewer " : "Show " + y.value + " more ") + (a.field?.title ?? "values"),
        "aria-expanded": r.value,
        onClick: w[0] || (w[0] = (f) => r.value = !r.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : m("", !0)
    ])) : I.value ? (i(), D(ot, {
      key: 1,
      id: I.value.id,
      name: S(I.value),
      text: ""
    }, null, 8, ["id", "name"])) : a.marks && a.field?.code === "priority" && typeof a.value == "string" && a.value ? (i(), D(_t, {
      key: 2,
      priority: a.value,
      label: S(a.value),
      text: ""
    }, null, 8, ["priority", "label"])) : (i(), n("span", oa, p(S(Array.isArray(a.value) ? void 0 : a.value)), 1));
  }
}), ra = {
  key: 0,
  class: "kanban-issue-form-actions"
}, ua = {
  key: 1,
  class: "kanban-rich-field"
}, da = ["aria-disabled"], ca = {
  key: 2,
  class: "kanban-rich-empty"
}, va = ["aria-label", "title", "aria-disabled"], ma = ["aria-label", "aria-disabled"], fa = ["id"], ya = ["id"], ba = {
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
  setup(a, { emit: z }) {
    const r = a, c = z, I = K(), y = K(), S = K(), v = _e(), w = P(() => Array.isArray(r.value) && r.value.length > 4), f = P(() => Ft.includes(r.field.code)), $ = P(() => typeof r.value == "string" ? r.value : "");
    let h = !1;
    be(() => r.editing, async (A) => {
      await ze(), A ? S.value?.focus() : h && y.value?.focus({ preventScroll: !0 }), h = !1;
    });
    function U(A) {
      A.relatedTarget instanceof Node && I.value?.contains(A.relatedTarget) || ze(() => {
        r.editing && c("commit");
      });
    }
    function W(A) {
      if (!r.saving) {
        if (A.key === "Escape") {
          A.preventDefault(), A.stopPropagation(), h = !0, c("cancel");
          return;
        }
        A.key !== "Enter" || A.shiftKey || A.isComposing || !(A.target instanceof Element) || A.target.closest("button, wc-principal-picker") || f.value && !A.metaKey && !A.ctrlKey || (A.target instanceof HTMLTextAreaElement && A.preventDefault(), ze(() => {
          !r.editing || I.value?.querySelector('[aria-expanded="true"]') || (h = !0, c("commit"));
        }));
      }
    }
    return (A, M) => a.editing ? (i(), n("div", {
      key: 0,
      ref_key: "editor",
      ref: I,
      class: "kanban-inline-editor",
      onFocusout: U,
      onKeydownCapture: W
    }, [
      g(dt, {
        ref_key: "control",
        ref: S,
        field: a.field,
        "model-value": a.value,
        board: a.board,
        work: a.work,
        inline: "",
        disabled: a.saving,
        "onUpdate:modelValue": M[0] || (M[0] = (b) => c("input", b))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      f.value ? (i(), n("div", ra, [
        g(e(R), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: a.saving,
          onClick: M[1] || (M[1] = (b) => {
            Ye(h) ? h.value = !0 : h = !0, c("cancel");
          })
        }, null, 8, ["disabled"]),
        g(e(R), {
          type: "button",
          label: "Save",
          size: "small",
          loading: a.saving,
          onClick: M[2] || (M[2] = (b) => {
            Ye(h) ? h.value = !0 : h = !0, c("commit");
          })
        }, null, 8, ["loading"])
      ])) : m("", !0)
    ], 544)) : f.value && a.heading === void 0 ? (i(), n("div", ua, [
      $.value ? (i(), D(ct, {
        key: 0,
        source: $.value,
        collapsible: a.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : a.editable ? (i(), n("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": a.saving || void 0,
        onClick: M[3] || (M[3] = (b) => !a.saving && c("edit"))
      }, "Add " + p(a.field.title.toLowerCase()) + "…", 9, da)) : (i(), n("p", ca, "No " + p(a.field.title.toLowerCase()) + ".", 1)),
      a.editable && $.value ? (i(), n("button", {
        key: 3,
        ref_key: "trigger",
        ref: y,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + a.field.title,
        title: "Edit " + a.field.title,
        "aria-disabled": a.saving || void 0,
        onClick: M[4] || (M[4] = (b) => !a.saving && c("edit"))
      }, [
        g(e(ue), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, va)) : m("", !0)
    ])) : (i(), D(qt(a.heading !== void 0 ? "h2" : "div"), {
      key: 2,
      class: st({ "kanban-issue-title kx-title": a.heading !== void 0 }),
      "aria-labelledby": a.heading !== void 0 ? e(v) : void 0
    }, {
      default: ae(() => [
        a.editable && w.value ? (i(), D(we, {
          key: 0,
          field: a.field,
          value: a.value,
          name: a.name
        }, null, 8, ["field", "value", "name"])) : m("", !0),
        a.editable ? (i(), n("button", {
          key: 1,
          ref_key: "trigger",
          ref: y,
          type: "button",
          class: "kanban-inline-value kx-focus-outline",
          "aria-label": "Edit " + a.field.title,
          "aria-disabled": a.saving || void 0,
          onClick: M[5] || (M[5] = (b) => !a.saving && c("edit"))
        }, [
          a.heading !== void 0 ? (i(), n("span", {
            key: 0,
            id: e(v),
            dir: "auto"
          }, p(a.heading), 9, fa)) : w.value ? (i(), D(e(ue), {
            key: 1,
            icon: "tabler:pencil",
            "aria-hidden": "true"
          })) : (i(), D(we, {
            key: 2,
            field: a.field,
            value: a.value,
            name: a.name,
            marks: ""
          }, null, 8, ["field", "value", "name"]))
        ], 8, ma)) : a.heading !== void 0 ? (i(), n("span", {
          key: 2,
          id: e(v),
          dir: "auto"
        }, p(a.heading), 9, ya)) : (i(), n("span", ba, [
          g(we, {
            field: a.field,
            value: a.value,
            name: a.name,
            marks: ""
          }, null, 8, ["field", "value", "name"])
        ]))
      ]),
      _: 1
    }, 8, ["class", "aria-labelledby"]));
  }
});
let Re;
async function ka() {
  const { data: a } = await la.get("/api/v1/user/me");
  return a.user?.id;
}
function mt() {
  const a = Re ?? ka();
  return Re = a, a.catch(() => {
    Re === a && (Re = void 0);
  }), a;
}
const pa = {
  passed: { label: "Passed", severity: "success" },
  failed: { label: "Failed", severity: "danger" },
  canceled: { label: "Canceled", severity: "secondary" }
};
function lt(a) {
  return a.outcome ? pa[a.outcome] ?? { label: a.outcome.replace(/_/g, " "), severity: "secondary" } : a.retry_at ? { label: "Retry scheduled", severity: "warn" } : { label: "Running", severity: "info" };
}
function ga(a) {
  if (typeof a == "string")
    try {
      const z = new URL(a);
      return z.protocol === "https:" || z.protocol === "http:" ? z.href : void 0;
    } catch {
      return;
    }
}
function nt(a) {
  return Object.entries(a.outputs ?? {}).map(([z, r]) => ({
    key: z,
    text: typeof r == "string" ? r : JSON.stringify(r),
    href: ga(r)
  }));
}
function ha(a, z) {
  const r = a.item_types.find((c) => c.id === z)?.process;
  return a.processes.some((c) => c.id === r && c.states.some((I) => I.kind === "automated"));
}
const wa = { class: "issue-runs" }, $a = {
  key: 0,
  role: "status",
  class: "kanban-issue-pending"
}, xa = {
  key: 1,
  role: "alert"
}, Ca = {
  key: 2,
  class: "kanban-rich-empty"
}, Pa = {
  key: 3,
  class: "issue-stream-list issue-run-list"
}, Sa = { class: "issue-run-head" }, Ra = ["title"], za = ["datetime", "title"], Ia = {
  key: 0,
  class: "issue-run-outputs"
}, Aa = ["title"], qa = ["href"], Da = /* @__PURE__ */ $e({
  __name: "IssueRuns",
  props: {
    work: {},
    board: {},
    item: {},
    schema: {},
    sequence: {}
  },
  emits: ["denied"],
  setup(a, { emit: z }) {
    const r = a, c = z, I = K(Date.now()), y = ge(async (v) => {
      const w = await r.work.boardRead(
        r.board,
        "list_stage_runs",
        { item: { id: r.item.id }, limit: Ne, after: v }
      );
      return { rows: rt(w.stage_runs), after: w.after };
    }, (v) => v.visit + ":" + v.attempt, (v) => c("denied", v)), S = P(() => new Map(r.schema.processes.flatMap((v) => v.states.map((w) => [w.id, w.name]))));
    return be([() => r.item.id, () => r.sequence], ([v], [w]) => {
      I.value = Date.now(), v !== w && y.reset(), y.load();
    }, { immediate: !0 }), (v, w) => (i(), n("div", wa, [
      e(y).pending.value && !e(y).loaded.value ? (i(), n("p", $a, "Loading runs…")) : m("", !0),
      e(y).error.value ? (i(), n("div", xa, [
        G(p(e(ie)(e(y).error.value).message) + " ", 1),
        g(e(R), {
          text: "",
          size: "small",
          label: "Retry runs",
          onClick: w[0] || (w[0] = (f) => e(y).retry())
        })
      ])) : e(y).loaded.value && !e(y).rows.value.length ? (i(), n("p", Ca, "No runs yet.")) : m("", !0),
      e(y).rows.value.length ? (i(), n("ol", Pa, [
        (i(!0), n(V, null, Y(e(y).rows.value, (f) => (i(), n("li", {
          key: f.visit + ":" + f.attempt,
          class: "issue-run"
        }, [
          k("div", Sa, [
            k("span", {
              class: "issue-run-title",
              title: (S.value.get(f.state) ?? f.state) + ", attempt " + f.attempt
            }, p(S.value.get(f.state) ?? f.state) + " · Attempt " + p(f.attempt), 9, Ra),
            g(e(vt), {
              value: e(lt)(f).label,
              severity: e(lt)(f).severity
            }, null, 8, ["value", "severity"]),
            k("time", {
              datetime: f.finished_at ?? f.started_at,
              title: e(qe)(f.finished_at ?? f.started_at)
            }, p(e(he)(f.finished_at ?? f.started_at, I.value)), 9, za)
          ]),
          e(nt)(f).length ? (i(), n("dl", Ia, [
            (i(!0), n(V, null, Y(e(nt)(f), ($) => (i(), n(V, {
              key: $.key
            }, [
              k("dt", null, p($.key), 1),
              k("dd", {
                title: $.text
              }, [
                $.href ? (i(), n("a", {
                  key: 0,
                  href: $.href,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, p($.text), 9, qa)) : (i(), n(V, { key: 1 }, [
                  G(p($.text), 1)
                ], 64))
              ], 8, Aa)
            ], 64))), 128))
          ])) : m("", !0)
        ]))), 128))
      ])) : m("", !0),
      e(y).after.value ? (i(), D(e(R), {
        key: 4,
        text: "",
        label: "Load more runs",
        size: "small",
        loading: e(y).pending.value,
        onClick: w[1] || (w[1] = (f) => e(y).load(!0))
      }, null, 8, ["loading"])) : m("", !0)
    ]));
  }
}), Ea = {
  class: "issue-streams",
  "aria-label": "Issue activity"
}, La = ["id"], Ma = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, Oa = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, Na = {
  key: 2,
  role: "alert"
}, Ka = {
  key: 3,
  role: "alert"
}, Ta = {
  key: 4,
  class: "kanban-rich-empty"
}, _a = {
  key: 5,
  class: "issue-timeline"
}, Fa = { class: "issue-comment-card" }, Ba = { class: "issue-comment-head" }, Va = ["datetime", "title"], Ua = ["title"], ja = {
  key: 1,
  class: "issue-comment-actions"
}, Ha = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, Wa = { class: "issue-event-text" }, Ja = ["datetime", "title"], Xa = ["id"], Ga = {
  key: 0,
  role: "status"
}, Ya = {
  key: 1,
  role: "alert"
}, Qa = { key: 2 }, Za = {
  key: 3,
  class: "issue-stream-list"
}, ei = ["href", "onClick"], ti = {
  key: 5,
  role: "status"
}, ai = {
  key: 6,
  role: "alert"
}, ii = { key: 7 }, li = {
  key: 8,
  class: "issue-stream-list"
}, ni = ["href", "aria-label", "onClick"], si = { key: 1 }, oi = ["id"], ri = /* @__PURE__ */ $e({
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
  setup(a, { emit: z }) {
    const r = a, c = z, I = _e(), y = P(() => [
      { value: "activity", label: "Activity" },
      { value: "relationships", label: "Relationships" },
      ...ha(r.schema, r.item.type) ? [{ value: "runs", label: "Runs" }] : []
    ]), S = K("activity"), v = K(""), w = oe([]), f = K("all"), $ = K(), h = K(), U = K(""), W = oe([]), A = K(Date.now());
    mt().then((o) => {
      $.value = o;
    }, () => {
    });
    const M = () => ({ item: { id: r.item.id }, limit: Ne }), b = (o) => c("denied", o), C = ge(async (o) => {
      const s = await r.work.boardRead(r.board, "list_comments", { ...M(), after: o });
      return { rows: s.comments, after: s.after };
    }, (o) => o.id, b), L = ge(async (o) => {
      const s = await r.work.boardRead(r.board, "list_history", { ...M(), before: o });
      return { rows: s.entries, after: s.next };
    }, (o) => o.seq + ":" + o.n, b), O = ge((o) => Ut(r.work, r.board, {
      where: { field: "parent", op: "eq", value: r.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Ne,
      after: o
    }), (o) => o.id, b), T = ge(async (o) => {
      const s = await r.work.boardRead(r.board, "list_links", { ...M(), after: o });
      return { rows: s.links, after: s.after };
    }, (o) => JSON.stringify([o.type, o.source, o.target]), b), H = ut(() => [
      ...C.rows.value.map((o) => o.author),
      ...L.rows.value.map((o) => o.actor)
    ]), le = P(() => T.rows.value.map((o) => {
      const s = "item" in o.source && o.source.board === r.board && o.source.item === r.item.id, l = r.schema.relation_types.find((E) => E.id === o.type);
      return { label: (s ? l?.outward : l?.inward) ?? o.type, peer: s ? o.target : o.source };
    }));
    function Q(o, s = !1) {
      S.value = o;
      const l = (E) => {
        (s || !E.loaded.value && !E.pending.value) && E.load();
      };
      o === "activity" && (l(C), l(L)), o === "relationships" && (l(O), l(T));
    }
    be(() => r.item.id, () => {
      for (const o of [C, L, O, T]) o.reset();
      v.value = "", w.value = [], h.value = void 0, Q("activity");
    }, { immediate: !0 }), be(() => r.sequence, () => {
      A.value = Date.now(), Q(S.value, !0);
    });
    async function _() {
      const o = v.value.trim();
      if (r.locked || !r.writable || !o) return;
      const s = o.includes("@") ? w.value : [];
      await r.submit([{ op: "comment", item: r.item.id, body: o, ...s.length ? { mentions: s } : {} }], () => {
        v.value = "", w.value = [], C.load();
      });
    }
    const F = P(() => {
      const o = [];
      if (f.value !== "history")
        for (const s of C.rows.value) o.push({ kind: "comment", at: s.created_at, key: "c" + s.id, comment: s });
      if (f.value !== "comments")
        for (const s of Bt(r.schema, r.item, L.rows.value))
          o.push({ kind: "history", at: s.entry.at, key: "h" + s.entry.seq + ":" + s.entry.n, ...s });
      return o.sort((s, l) => s.at.localeCompare(l.at));
    });
    function x(o) {
      h.value = o.id, U.value = o.body, W.value = o.mentions ?? [];
    }
    async function ne(o) {
      const s = U.value.trim();
      r.locked || !s || await r.submit([{ op: "comment", item: r.item.id, comment: o.id, body: s, mentions: W.value }], () => {
        h.value = void 0, C.load();
      });
    }
    const de = K();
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
    return (o, s) => (i(), n("section", Ea, [
      g(Vt, {
        value: S.value,
        label: "Issue sections",
        items: y.value.map((l) => ({ ...l, controls: e(I) + "-" + l.value })),
        "onUpdate:value": Q
      }, null, 8, ["value", "items"]),
      S.value === "activity" ? (i(), n("div", {
        key: 0,
        id: e(I) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        k("div", Ma, [
          (i(), n(V, null, Y(["all", "comments", "history"], (l) => g(e(R), {
            key: l,
            type: "button",
            text: "",
            size: "small",
            severity: "secondary",
            label: l === "all" ? "All" : l === "comments" ? "Comments" : "History",
            "aria-pressed": f.value === l,
            onClick: (E) => f.value = l
          }, null, 8, ["label", "aria-pressed", "onClick"])), 64))
        ]),
        f.value !== "comments" && e(L).after.value ? (i(), D(e(R), {
          key: 0,
          text: "",
          size: "small",
          label: "Show earlier activity",
          loading: e(L).pending.value,
          onClick: s[0] || (s[0] = (l) => e(L).load(!0))
        }, null, 8, ["loading"])) : m("", !0),
        e(C).pending.value && !e(C).loaded.value || e(L).pending.value && !e(L).loaded.value ? (i(), n("p", Oa, "Loading activity…")) : m("", !0),
        e(C).error.value ? (i(), n("div", Na, [
          G(p(e(ie)(e(C).error.value).message) + " ", 1),
          g(e(R), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: s[1] || (s[1] = (l) => e(C).retry())
          })
        ])) : m("", !0),
        e(L).error.value ? (i(), n("div", Ka, [
          G(p(e(ie)(e(L).error.value).message) + " ", 1),
          g(e(R), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: s[2] || (s[2] = (l) => e(L).retry())
          })
        ])) : e(C).loaded.value && e(L).loaded.value && !F.value.length ? (i(), n("p", Ta, p(f.value === "history" ? "No history yet." : "No comments yet."), 1)) : m("", !0),
        F.value.length ? (i(), n("ol", _a, [
          (i(!0), n(V, null, Y(F.value, (l) => (i(), n("li", {
            key: l.key,
            class: st(l.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            l.kind === "comment" ? (i(), n(V, { key: 0 }, [
              g(ot, {
                id: l.comment.author,
                name: e(H)(l.comment.author)
              }, null, 8, ["id", "name"]),
              k("div", Fa, [
                k("div", Ba, [
                  k("strong", null, p(e(H)(l.comment.author) ?? "Person unavailable"), 1),
                  k("time", {
                    datetime: l.comment.created_at,
                    title: e(qe)(l.comment.created_at)
                  }, p(e(he)(l.comment.created_at, A.value)), 9, Va),
                  l.comment.edited_at ? (i(), n("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(qe)(l.comment.edited_at)
                  }, "edited", 8, Ua)) : m("", !0),
                  a.writable && $.value === l.comment.author && h.value !== l.comment.id ? (i(), n("span", ja, [
                    g(e(R), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Edit",
                      "aria-label": "Edit comment from " + e(he)(l.comment.created_at, A.value),
                      disabled: a.locked,
                      onClick: (E) => x(l.comment)
                    }, null, 8, ["aria-label", "disabled", "onClick"]),
                    g(e(R), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Delete",
                      "aria-label": "Delete comment from " + e(he)(l.comment.created_at, A.value),
                      disabled: a.locked,
                      onClick: (E) => de.value = l.comment.id
                    }, null, 8, ["aria-label", "disabled", "onClick"])
                  ])) : m("", !0)
                ]),
                de.value === l.comment.id ? (i(), n("div", Ha, [
                  s[16] || (s[16] = k("span", null, "Delete this comment?", -1)),
                  g(e(R), {
                    type: "button",
                    size: "small",
                    severity: "danger",
                    label: "Delete comment",
                    disabled: a.locked,
                    onClick: (E) => re(l.comment)
                  }, null, 8, ["disabled", "onClick"]),
                  g(e(R), {
                    type: "button",
                    size: "small",
                    text: "",
                    severity: "secondary",
                    label: "Keep",
                    onClick: s[3] || (s[3] = (E) => de.value = void 0)
                  })
                ])) : m("", !0),
                h.value === l.comment.id ? (i(), D(it, {
                  key: 1,
                  modelValue: U.value,
                  "onUpdate:modelValue": s[5] || (s[5] = (E) => U.value = E),
                  mentions: W.value,
                  "onUpdate:mentions": s[6] || (s[6] = (E) => W.value = E),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: a.locked,
                  onSubmit: (E) => ne(l.comment),
                  onCancel: s[7] || (s[7] = (E) => h.value = void 0)
                }, {
                  actions: ae(() => [
                    g(e(R), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: s[4] || (s[4] = (E) => h.value = void 0)
                    }),
                    g(e(R), {
                      type: "button",
                      size: "small",
                      label: "Save",
                      disabled: a.locked || !U.value.trim(),
                      onClick: (E) => ne(l.comment)
                    }, null, 8, ["disabled", "onClick"])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (i(), D(ct, {
                  key: 2,
                  source: l.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (i(), n(V, { key: 1 }, [
              s[18] || (s[18] = k("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              k("span", Wa, [
                k("strong", null, p(e(H)(l.entry.actor) ?? "Person unavailable"), 1),
                G(" " + p(ke(l).charAt(0).toLowerCase() + ke(l).slice(1)) + " ", 1),
                l.entry.kind !== "created" && (l.entry.before != null || l.entry.after != null) ? (i(), n(V, { key: 0 }, [
                  g(we, {
                    field: l.field,
                    value: l.entry.before,
                    name: e(H)
                  }, null, 8, ["field", "value", "name"]),
                  s[17] || (s[17] = k("span", { "aria-label": "changed to" }, "→", -1)),
                  g(we, {
                    field: l.field,
                    value: l.entry.after,
                    name: e(H)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : m("", !0),
                k("time", {
                  datetime: l.entry.at,
                  title: e(qe)(l.entry.at)
                }, p(e(he)(l.entry.at, A.value)), 9, Ja)
              ])
            ], 64))
          ], 2))), 128))
        ])) : m("", !0),
        f.value !== "history" && e(C).after.value ? (i(), D(e(R), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(C).pending.value,
          onClick: s[8] || (s[8] = (l) => e(C).load(!0))
        }, null, 8, ["loading"])) : m("", !0),
        a.writable && f.value !== "history" ? (i(), n("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Me(_, ["prevent"])
        }, [
          g(it, {
            modelValue: v.value,
            "onUpdate:modelValue": s[9] || (s[9] = (l) => v.value = l),
            mentions: w.value,
            "onUpdate:mentions": s[10] || (s[10] = (l) => w.value = l),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: a.locked,
            onSubmit: _,
            onCancel: s[11] || (s[11] = (l) => v.value = "")
          }, {
            actions: ae(() => [
              g(e(R), {
                type: "submit",
                label: "Comment",
                "aria-label": "Post comment",
                size: "small",
                disabled: a.locked || !v.value.trim()
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["modelValue", "mentions", "disabled"])
        ], 32)) : m("", !0)
      ], 8, La)) : S.value === "relationships" ? (i(), n("div", {
        key: 1,
        id: e(I) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        s[19] || (s[19] = k("h3", null, "Child issues", -1)),
        e(O).pending.value && !e(O).loaded.value ? (i(), n("p", Ga, "Loading child issues…")) : m("", !0),
        e(O).error.value ? (i(), n("div", Ya, [
          G(p(e(ie)(e(O).error.value).message) + " ", 1),
          g(e(R), {
            text: "",
            size: "small",
            label: "Retry child issues",
            onClick: s[12] || (s[12] = (l) => e(O).retry())
          })
        ])) : e(O).loaded.value && !e(O).rows.value.length ? (i(), n("p", Qa, "No child issues.")) : m("", !0),
        e(O).rows.value.length ? (i(), n("ul", Za, [
          (i(!0), n(V, null, Y(e(O).rows.value, (l) => (i(), n("li", {
            key: l.id
          }, [
            k("a", {
              class: "kanban-issue-link",
              href: e(Ke) + "/" + e(Te)(a.board, l.id),
              onClick: (E) => Z(E, l.id)
            }, p(l.key) + " · " + p(e(Ie)(l)), 9, ei),
            k("small", null, p(e(Ae)(a.schema, l)), 1)
          ]))), 128))
        ])) : m("", !0),
        e(O).after.value ? (i(), D(e(R), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(O).pending.value,
          onClick: s[13] || (s[13] = (l) => e(O).load(!0))
        }, null, 8, ["loading"])) : m("", !0),
        s[20] || (s[20] = k("h3", null, "Linked issues", -1)),
        e(T).pending.value && !e(T).loaded.value ? (i(), n("p", ti, "Loading links…")) : m("", !0),
        e(T).error.value ? (i(), n("div", ai, [
          G(p(e(ie)(e(T).error.value).message) + " ", 1),
          g(e(R), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: s[14] || (s[14] = (l) => e(T).retry())
          })
        ])) : e(T).loaded.value && !le.value.length ? (i(), n("p", ii, "No linked issues.")) : m("", !0),
        le.value.length ? (i(), n("ul", li, [
          (i(!0), n(V, null, Y(le.value, (l, E) => (i(), n("li", { key: E }, [
            G(p(l.label) + " ", 1),
            "item" in l.peer ? (i(), n("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Ke) + "/" + e(Te)(l.peer.board, l.peer.item),
              "aria-label": l.label + ", open linked issue " + (E + 1),
              onClick: (pe) => Z(pe, l.peer.item, l.peer.board)
            }, "Open issue", 8, ni)) : (i(), n("span", si, "Unavailable issue"))
          ]))), 128))
        ])) : m("", !0),
        e(T).after.value ? (i(), D(e(R), {
          key: 9,
          text: "",
          label: "Load more links",
          size: "small",
          loading: e(T).pending.value,
          onClick: s[15] || (s[15] = (l) => e(T).load(!0))
        }, null, 8, ["loading"])) : m("", !0)
      ], 8, Xa)) : S.value === "runs" ? (i(), n("div", {
        key: 2,
        id: e(I) + "-runs",
        role: "tabpanel",
        "aria-label": "Runs"
      }, [
        g(Da, {
          work: a.work,
          board: a.board,
          item: a.item,
          schema: a.schema,
          sequence: a.sequence,
          onDenied: b
        }, null, 8, ["work", "board", "item", "schema", "sequence"])
      ], 8, oi)) : m("", !0)
    ]));
  }
}), ye = 320, Le = 760, ui = 320;
function di(a) {
  const z = K(480), r = K(Le), c = P(() => Math.max(ye, Math.min(r.value, z.value)));
  let I, y = !1, S = !1, v;
  function w() {
    if (I)
      try {
        localStorage.setItem(I, String(z.value));
      } catch {
      }
  }
  async function f() {
    try {
      const b = await mt();
      if (!b) return;
      if (I = "work-kanban.issue-panel-width." + b, S) w();
      else {
        const C = Number(localStorage.getItem(I));
        Number.isFinite(C) && C >= ye && C <= Le && (z.value = C);
      }
    } catch {
    }
  }
  be(a, (b, C, L) => {
    if (!b) return;
    const O = (H) => {
      r.value = Math.max(ye, Math.min(Le, H - ui));
    }, T = new ResizeObserver(([H]) => O(H.contentRect.width));
    T.observe(b), L(() => T.disconnect()), y || (y = !0, f());
  }, { immediate: !0, flush: "post" });
  function $(b) {
    z.value = Math.max(ye, Math.min(r.value, Math.round(b))), S = !0;
  }
  function h() {
    const b = a();
    return b && getComputedStyle(b).direction === "rtl" ? -1 : 1;
  }
  function U(b) {
    if (b.button !== 0 || !b.isPrimary) return;
    const C = b.currentTarget;
    C.focus({ preventScroll: !0 }), C.setPointerCapture(b.pointerId), v = { id: b.pointerId, x: b.clientX, width: c.value, direction: h() }, b.preventDefault();
  }
  function W(b) {
    v?.id === b.pointerId && $(v.width + (v.x - b.clientX) * v.direction);
  }
  function A(b) {
    v?.id === b.pointerId && (v = void 0, S && w());
  }
  function M(b) {
    const C = (b.shiftKey ? 64 : 16) * h(), L = {
      ArrowLeft: c.value + C,
      ArrowRight: c.value - C,
      Home: ye,
      End: r.value
    };
    Object.hasOwn(L, b.key) && (b.preventDefault(), $(L[b.key]), w());
  }
  return { width: c, minimum: ye, available: r, start: U, move: W, stop: A, key: M };
}
const ci = ["data-full-page", "role", "aria-labelledby"], vi = ["aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], mi = ["id", "data-scrolled"], fi = { class: "kx-drawer-h kanban-issue-header" }, yi = ["id"], bi = ["title"], ki = { class: "kanban-issue-header-actions" }, pi = { class: "kx-drawer-b kanban-issue-body" }, gi = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, hi = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, wi = ["href", "aria-disabled"], $i = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, xi = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, Ci = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, Pi = { key: 0 }, Si = { class: "kanban-issue-fields" }, Ri = {
  key: 0,
  class: "kanban-status-anchor"
}, zi = ["data-status-tone"], Ii = { class: "kanban-status-options" }, Ai = ["id"], qi = {
  key: 2,
  class: "kanban-issue-approval"
}, Di = { key: 0 }, Ei = { class: "kx-head-sub" }, Li = { class: "kanban-issue-form-actions" }, Mi = { class: "kanban-issue-fields" }, Oi = { class: "kx-head-sub" }, Ni = {
  key: 7,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, Ki = { class: "kx-head-sub" }, Xi = /* @__PURE__ */ $e({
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
  setup(a, { expose: z, emit: r }) {
    const c = a, I = r, y = oe(), S = oe(), v = K(!1), w = oe(), f = oe(), $ = oe(), h = di(() => c.surface), U = K(), W = K(!1), A = K(), M = K(!1);
    function b(t) {
      M.value = t.currentTarget.scrollTop > 0;
    }
    const C = _e(), L = at(), O = at(), T = Dt(/* @__PURE__ */ new Map()), H = P(() => c.issue ? T.get(c.issue) : void 0), le = P(() => H.value?.saving ?? !1), Q = P(() => H.value?.command.uncertain ?? !1), _ = P(() => le.value || Q.value), F = P(() => jt(c.schema)), x = P(() => {
      const t = c.summaryItem;
      if (y.value?.item.id === c.issue) return y.value?.item;
      if (!t || t.id !== c.issue || fe(f.value)) return;
      const { id: d, key: u, type: q, state: J, version: B, parent: X } = t, N = { title: Ht(t) };
      Object.hasOwn(t.values, "assignee") && (N.assignee = Qe(t.values.assignee));
      const te = Object.fromEntries(Object.keys(N).map((me) => [me, "visible"]));
      return { id: d, key: u, type: q, state: J, version: B, parent: X, values: N, value_states: te };
    }), ne = P(() => F.value.item_types.find((t) => t.id === x.value?.type)), de = P(() => F.value.processes.find((t) => t.id === ne.value?.process)), re = P(() => de.value?.states.find((t) => t.id === x.value?.state)), Z = P(() => x.value ? Wt(F.value, x.value) : []), ke = P(() => Z.value.filter((t) => y.value?.field_edit?.[t.code] === "editable")), o = P(() => Z.value.filter((t) => Jt(t) || re.value?.require?.includes(t.code))), s = P(() => Z.value.filter((t) => !o.value.includes(t))), l = P(() => y.value ? Xt(F.value, y.value) : []), E = P(() => Z.value.find((t) => t.code === "title") ?? Z.value.find((t) => t.code === "name")), pe = P(() => Z.value.find((t) => t.code === "description")), ft = P(() => o.value.filter((t) => !["title", "name", "description"].includes(t.code))), ee = oe(), se = P(() => c.board.access.write && y.value?.access.write === !0), yt = P(() => c.summaryAssignee && Qe(c.summaryItem?.values.assignee));
    function Fe(t) {
      const d = yt.value, u = Oe(t);
      if (d && u?.id === d.id && u.kind === d.kind) return c.summaryAssignee;
    }
    const bt = ut(() => [
      ...Z.value.filter((t) => t.type === "principal" || t.form === "principal").map((t) => x.value?.values[t.code]),
      ...x.value?.gate?.approvals.map((t) => t.principal) ?? []
    ].filter((t) => !Fe(t))), kt = (t) => Fe(t) ?? bt(t), j = K(), pt = P(() => F.value.fields.filter((t) => j.value?.fields.includes(t.code))), gt = P(() => c.plannedMove?.operations.find((t) => t.op === "transition"));
    function Be() {
      y.value = void 0, S.value = void 0, j.value = void 0, ee.value = void 0;
    }
    function Ve(t) {
      fe(t) && (L(), O(), Be(), v.value = !1, f.value = t, I("denied", t));
    }
    async function Ue(t) {
      const d = O();
      if (w.value = void 0, S.value = void 0, !!t)
        try {
          const u = await tt(c.work, c.board.board_id, t);
          d() && (S.value = u.item);
        } catch (u) {
          d() && !fe(u) && (w.value = u);
        }
    }
    async function ce(t, d = !1, u) {
      const q = c.issue;
      if (!q) return;
      const J = L();
      v.value = !0, f.value = void 0;
      try {
        const B = c.board.board_id, X = c.board.access.write, te = await ((d ? c.initialIssue?.(B, q, X, t) : void 0) ?? tt(c.work, B, q, X, t, u));
        if (!J()) return;
        y.value = te, !te.access.write && !Q.value && (j.value = void 0, ee.value = void 0), (t === void 0 || S.value?.id !== te.item.parent) && Ue(te.item.parent);
        const me = gt.value;
        if (me && me.item === q && !j.value) {
          const Ge = rt(te.transitions).find((Pe) => Pe.id === me.transition && Pe.region === me.region);
          Ge ? Xe(Ge, c.plannedMove?.operations.map((Pe) => ({ ...Pe }))) : $.value = new Error("This issue cannot move to that status. Review its workflow and try again.");
        }
      } catch (B) {
        J() && (f.value = B, Ve(B));
      } finally {
        J() && (v.value = !1);
      }
    }
    z({
      openedItem: P(() => y.value?.item),
      refresh: (t) => {
        if (c.issue && !fe(f.value)) return ce(t);
      }
    });
    function ht(t) {
      L(), O(), U.value?.hide(), Be(), v.value = !1, w.value = void 0, f.value = void 0, $.value = H.value?.problem, t && (ce(c.sequence, !0), ze(() => {
        A.value?.focus({ preventScroll: !0 });
        const d = A.value?.parentElement;
        d && (d.scrollTop = 0);
      }));
    }
    be(
      [() => c.issue, () => c.sequence, () => c.board.access.write, () => c.plannedMove],
      ([t, d, u, q], [J, B, X, N]) => {
        t !== J ? ht(t) : t && (d !== B || u !== X || q && q !== N) && ce(d);
      },
      { immediate: !0 }
    ), Et(() => {
      L(), O();
    });
    function je(t, d) {
      _.value || I("open", t, d);
    }
    function wt(t) {
      t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || (t.preventDefault(), S.value && je(S.value.id));
    }
    function He() {
      _.value || I("close");
    }
    function $t() {
      A.value?.focus({ preventScroll: !0 }), ce();
    }
    function xt(t) {
      t.defaultPrevented || _.value || (W.value ? U.value?.hide() : j.value ? De() : He());
    }
    function Ct(t) {
      !x.value || !We(t) || _.value || j.value || ee.value || (ee.value = { field: t.code, item: x.value, value: x.value.values[t.code] }, $.value = void 0);
    }
    function We(t) {
      return se.value && ke.value.includes(t);
    }
    function xe(t) {
      const d = ee.value, u = d?.field === t.code;
      return {
        field: t,
        value: u ? d.value : x.value?.values[t.code],
        editable: We(t),
        editing: u,
        saving: _.value || !!j.value,
        board: c.board.board_id,
        work: c.work,
        name: kt,
        onEdit: () => Ct(t),
        onInput: Pt,
        onCommit: St,
        onCancel: Ce
      };
    }
    function Pt(t) {
      ee.value && (ee.value = { ...ee.value, value: t });
    }
    function Ce() {
      ee.value = void 0, $.value = void 0;
    }
    async function St() {
      const t = ee.value;
      if (!t || _.value) return;
      if (!ke.value.some((u) => u.code === t.field)) return Ce();
      const d = Yt(t.item.values, { [t.field]: t.value }, [t.field]);
      if (!d.values && !d.clear) return Ce();
      await ve([{ op: "set", item: t.item.id, expect_version: t.item.version, ...d }], Ce);
    }
    function De() {
      j.value = void 0, $.value = void 0, c.plannedMove && I("moveFinished");
    }
    function Je(t) {
      return [C, "transition", t.id, t.region].filter(Boolean).join("-");
    }
    function Rt(t) {
      U.value?.hide(), Xe(t);
    }
    function zt() {
      U.value?.hide(), x.value && ve([{ op: "approve", item: x.value.id, visit: x.value.visit, decision: "approve" }]);
    }
    async function ve(t, d, u = !1) {
      if (!se.value || le.value || !x.value || Q.value && !u) return !1;
      const q = x.value.id, J = c.board.board_id, B = H.value ?? {
        command: new Qt((N) => ta(c.work, J, N)),
        saving: !1,
        success: d
      };
      T.set(q, { ...B, saving: !0 }), $.value = void 0;
      let X;
      try {
        const N = await B.command.submit({ ops: t }), te = N.seq ?? N.as_of;
        return c.issue === q && (B.success?.(), await ce(te, !1, N.token)), I("changed", te, !1, N.token), !0;
      } catch (N) {
        return X = N, c.issue === q && ($.value = N, fe(N) && (y.value && (y.value = { ...y.value, access: { ...y.value.access, write: !1 }, field_edit: void 0 }), await ce())), fe(N) && I("denied", N), !1;
      } finally {
        B.command.uncertain ? T.set(q, { ...B, saving: !1, problem: X }) : T.delete(q);
      }
    }
    async function It() {
      Q.value && await ve([], void 0, !0);
    }
    function Xe(t, d) {
      if (!y.value || !se.value || _.value) return;
      const u = Zt(F.value, y.value, t.id, t.region);
      if (!u) return;
      const q = y.value.item, [J, ...B] = d ?? [{ op: "transition", item: q.id, transition: t.id, region: t.region }], X = [{ ...J, expect_version: q.version }, ...B];
      !u.length && !d ? ve(X) : j.value = { fields: u.map((N) => N.code), values: {}, operations: X };
    }
    function At() {
      const t = j.value;
      if (!t || !se.value || _.value || t.fields.some((q) => !ea(t.values[q]))) return;
      const [d, ...u] = t.operations;
      ve([{ ...d, values: t.values }, ...u], De);
    }
    return (t, d) => a.issue ? (i(), n("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": a.fullPage || void 0,
      style: Mt({ "--kanban-issue-width": e(h).width.value + "px" }),
      role: a.fullPage ? "region" : "dialog",
      "aria-labelledby": e(C) + "-identity",
      onKeydown: Lt(xt, ["esc"])
    }, [
      a.fullPage ? m("", !0) : (i(), n("div", {
        key: 0,
        class: "kanban-issue-resizer",
        role: "separator",
        tabindex: "0",
        "aria-label": "Issue panel width",
        "aria-orientation": "vertical",
        "aria-controls": e(C) + "-panel",
        "aria-valuemin": e(h).minimum,
        "aria-valuemax": e(h).available.value,
        "aria-valuenow": e(h).width.value,
        onPointerdown: d[0] || (d[0] = //@ts-ignore
        (...u) => e(h).start && e(h).start(...u)),
        onPointermove: d[1] || (d[1] = //@ts-ignore
        (...u) => e(h).move && e(h).move(...u)),
        onPointerup: d[2] || (d[2] = //@ts-ignore
        (...u) => e(h).stop && e(h).stop(...u)),
        onPointercancel: d[3] || (d[3] = //@ts-ignore
        (...u) => e(h).stop && e(h).stop(...u)),
        onLostpointercapture: d[4] || (d[4] = //@ts-ignore
        (...u) => e(h).stop && e(h).stop(...u)),
        onKeydown: d[5] || (d[5] = //@ts-ignore
        (...u) => e(h).key && e(h).key(...u))
      }, null, 40, vi)),
      k("div", {
        id: e(C) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": M.value || void 0,
        onScrollPassive: b
      }, [
        k("header", fi, [
          x.value ? (i(), D(Gt, {
            key: 0,
            type: x.value.type,
            label: ne.value?.title
          }, null, 8, ["type", "label"])) : m("", !0),
          k("div", {
            id: e(C) + "-identity",
            ref_key: "header",
            ref: A,
            class: "kx-drawer-title kx-focus-outline kanban-issue-identity",
            tabindex: "-1"
          }, [
            k("span", null, p(x.value?.key ?? "Issue details"), 1)
          ], 8, yi),
          ne.value ? (i(), n("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: ne.value.title
          }, p(ne.value.title), 9, bi)) : m("", !0),
          k("div", ki, [
            x.value ? (i(), D(e(R), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": a.fullPage ? "Open side panel" : "Open full page",
              title: a.fullPage ? "Open side panel" : "Open full page",
              disabled: _.value,
              onClick: d[6] || (d[6] = (u) => I("fullPage", !a.fullPage))
            }, {
              icon: ae(() => [
                g(e(ue), {
                  icon: a.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : m("", !0),
            x.value ? (i(), D(e(R), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: a.copyStatus || "Copy link",
              onClick: d[7] || (d[7] = (u) => I("copy"))
            }, {
              icon: ae(() => [
                g(e(ue), {
                  icon: a.copyStatus === "Issue link copied." ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : m("", !0),
            g(e(R), {
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Close issue details",
              title: "Close issue details",
              disabled: _.value,
              onClick: He
            }, {
              icon: ae(() => [
                g(e(ue), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        k("div", pi, [
          f.value ? (i(), n("div", gi, [
            G(p(e(ie)(f.value, F.value).message) + " ", 1),
            g(e(R), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry issue",
              onClick: $t
            })
          ])) : m("", !0),
          v.value && !x.value ? (i(), D(Ze, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : m("", !0),
          x.value ? (i(), n(V, { key: 2 }, [
            x.value.parent ? (i(), n("nav", hi, [
              g(e(ue), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              S.value ? (i(), n("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Ke) + "/" + e(Te)(a.board.board_id, S.value.id),
                "aria-disabled": _.value || void 0,
                onClick: wt
              }, p(S.value.key) + " · " + p(e(Ie)(S.value)), 9, wi)) : w.value ? (i(), n(V, { key: 1 }, [
                d[12] || (d[12] = k("span", null, "Parent issue could not be loaded.", -1)),
                g(e(R), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: d[8] || (d[8] = (u) => Ue(x.value.parent))
                })
              ], 64)) : (i(), n("span", $i, "Loading parent issue…"))
            ])) : m("", !0),
            E.value ? (i(), D(Se, Ee({ key: 1 }, xe(E.value), {
              heading: e(Ie)(x.value)
            }), null, 16, ["heading"])) : (i(), n("h2", xi, p(e(Ie)(x.value)), 1)),
            $.value ? (i(), n("div", Ci, [
              G(p(e(ie)($.value, F.value).message) + " ", 1),
              e(ie)($.value, F.value).code ? (i(), n("small", Pi, p(e(ie)($.value, F.value).code), 1)) : m("", !0),
              Q.value ? (i(), D(e(R), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: le.value,
                onClick: It
              }, null, 8, ["loading"])) : m("", !0)
            ])) : m("", !0),
            k("dl", Si, [
              k("div", null, [
                d[13] || (d[13] = k("dt", { class: "kx-head-sub" }, "Status", -1)),
                k("dd", null, [
                  se.value && (l.value.length || x.value.gate?.can_approve) ? (i(), n("div", Ri, [
                    g(e(R), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e(Ae)(F.value, x.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": W.value,
                      disabled: _.value || !!j.value,
                      onClick: d[9] || (d[9] = Me((u) => U.value?.toggle(u), ["stop"]))
                    }, {
                      default: ae(() => [
                        k("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(et)(re.value),
                          "aria-hidden": "true"
                        }, null, 8, zi),
                        k("span", null, p(e(Ae)(F.value, x.value)), 1),
                        g(e(ue), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    g(e(aa), {
                      ref_key: "statusPopover",
                      ref: U,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: d[10] || (d[10] = (u) => W.value = !0),
                      onHide: d[11] || (d[11] = (u) => W.value = !1)
                    }, {
                      default: ae(() => [
                        k("ul", Ii, [
                          (i(!0), n(V, null, Y(l.value, ({ edge: u, reason: q }, J) => (i(), n("li", {
                            key: u.id + ":" + (u.region ?? "")
                          }, [
                            g(e(R), {
                              type: "button",
                              text: "",
                              severity: "secondary",
                              size: "small",
                              label: u.name,
                              autofocus: J === 0,
                              "aria-disabled": q ? !0 : void 0,
                              "aria-describedby": q ? Je(u) : void 0,
                              onClick: (B) => !q && Rt(u)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            q ? (i(), n("small", {
                              key: 0,
                              id: Je(u)
                            }, p(q), 9, Ai)) : m("", !0)
                          ]))), 128))
                        ]),
                        x.value.gate?.can_approve ? (i(), D(e(R), {
                          key: 0,
                          type: "button",
                          text: "",
                          severity: "secondary",
                          size: "small",
                          label: "Approve",
                          onClick: zt
                        })) : m("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (i(), D(ia, {
                    key: 1,
                    label: e(Ae)(F.value, x.value),
                    tone: e(et)(re.value)
                  }, null, 8, ["label", "tone"])),
                  x.value.gate ? (i(), n("small", qi, [
                    G(p(x.value.gate.approvals.filter((u) => u.decision === "approve").length) + " approvals", 1),
                    re.value?.release_when?.approvals ? (i(), n("span", Di, " of " + p(re.value.release_when.approvals.min) + " required", 1)) : m("", !0)
                  ])) : m("", !0)
                ])
              ]),
              (i(!0), n(V, null, Y(ft.value, (u) => (i(), n("div", {
                key: u.code
              }, [
                k("dt", Ei, p(u.title), 1),
                k("dd", null, [
                  g(Se, Ee({ ref_for: !0 }, xe(u)), null, 16)
                ])
              ]))), 128))
            ]),
            v.value && !y.value ? (i(), D(Ze, {
              key: 4,
              variant: "issue",
              label: "Loading issue details…"
            })) : m("", !0),
            j.value ? (i(), n("form", {
              key: 5,
              class: "kanban-issue-edit",
              onSubmit: Me(At, ["prevent"])
            }, [
              d[14] || (d[14] = k("h3", null, "Confirm status change", -1)),
              (i(!0), n(V, null, Y(pt.value, (u) => (i(), D(dt, {
                key: u.code,
                modelValue: j.value.values[u.code],
                "onUpdate:modelValue": (q) => j.value.values[u.code] = q,
                field: u,
                work: a.work,
                board: a.board.board_id,
                required: "",
                disabled: _.value || !se.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              k("div", Li, [
                g(e(R), {
                  type: "button",
                  label: "Cancel",
                  severity: "secondary",
                  text: "",
                  size: "small",
                  disabled: _.value,
                  onClick: De
                }, null, 8, ["disabled"]),
                g(e(R), {
                  type: "submit",
                  label: "Confirm move",
                  size: "small",
                  loading: le.value,
                  disabled: !se.value || Q.value
                }, null, 8, ["loading", "disabled"])
              ])
            ], 32)) : m("", !0),
            s.value.length ? (i(), D(Tt, {
              key: 6,
              label: "More fields"
            }, {
              default: ae(() => [
                k("dl", Mi, [
                  (i(!0), n(V, null, Y(s.value, (u) => (i(), n("div", {
                    key: u.code
                  }, [
                    k("dt", Oi, p(u.title), 1),
                    k("dd", null, [
                      g(Se, Ee({ ref_for: !0 }, xe(u)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : m("", !0),
            pe.value ? (i(), n("section", Ni, [
              k("h3", Ki, p(pe.value.title), 1),
              g(Se, Ot(Nt(xe(pe.value))), null, 16)
            ])) : m("", !0),
            y.value ? (i(), D(ri, {
              key: 8,
              item: y.value.item,
              schema: F.value,
              board: a.board.board_id,
              work: a.work,
              writable: se.value,
              locked: _.value || !!j.value,
              sequence: a.sequence,
              submit: ve,
              onOpen: je,
              onDenied: Ve
            }, null, 8, ["item", "schema", "board", "work", "writable", "locked", "sequence"])) : m("", !0),
            y.value ? Kt(t.$slots, "extensions", {
              issue: y.value.item
            }, void 0, void 0, 9) : m("", !0)
          ], 64)) : m("", !0)
        ])
      ], 40, mi)
    ], 44, ci)) : m("", !0);
  }
});
export {
  Xi as default
};
