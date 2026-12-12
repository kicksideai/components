import { defineComponent as Ae, ref as O, computed as P, openBlock as t, createElementBlock as o, Fragment as W, renderList as te, createBlock as R, unref as e, withCtx as ee, createElementVNode as y, toDisplayString as g, createCommentVNode as v, useId as Oe, watch as ge, nextTick as ze, createVNode as k, isRef as Je, resolveDynamicComponent as Sa, normalizeClass as ia, shallowRef as se, createTextVNode as ae, withModifiers as Me, shallowReactive as za, onScopeDispose as Ia, withKeys as Ra, normalizeStyle as Aa, mergeProps as qe, normalizeProps as Ea, guardReactiveProps as qa, renderSlot as Da } from "vue";
import { Icon as re } from "@iconify/vue";
import { _ as La } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dr2H22gw.js";
import { d as la, r as Ma, u as $e, e as na, h as Na, _ as Ka, a as oe, g as Oa, k as Ne, j as Ke, t as Ie, s as Re, i as Ye, q as Ta, c as Ba, l as fe, m as Fa, n as Qe, v as Va, o as Ua, w as ja, x as Ha, y as Ze, z as _e, A as ea, B as Wa, C as Xa, K as Ga, D as Ja, p as Ya, b as Qa, E as aa } from "./kanban-page-NfXRBNtj.js";
import S from "primevue/button";
import Za from "primevue/popover";
import { _ as _a } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DGHjBxZ-.js";
import { _ as sa, a as oa, e as De, r as Ce, b as ta } from "./FieldControl.vue_vue_type_script_setup_true_lang-1PTz6eBp.js";
import et from "primevue/tag";
import { api as at } from "@wippy-fe/proxy";
const tt = {
  key: 0,
  class: "issue-field-values"
}, it = { dir: "auto" }, lt = {
  key: 1,
  class: "issue-field-value",
  dir: "auto"
}, pe = /* @__PURE__ */ Ae({
  __name: "FieldDisplay",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    name: { type: Function }
  },
  setup(i) {
    const T = i, d = O(!1), c = P(() => Array.isArray(T.value) ? T.value.slice(0, d.value ? void 0 : 4) : []), A = P(() => Array.isArray(T.value) ? T.value.length - 4 : 0);
    function w(b) {
      if (b == null || b === "") return "—";
      const x = la(b);
      if (x) return T.name?.(x) ?? (x.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof b == "object") return "Referenced item";
      if (typeof b == "boolean") return b ? "Yes" : "No";
      const E = T.field?.options?.find((C) => C.id === b);
      if (E) return E.label ?? E.id;
      if (T.field?.form === "time" && typeof b == "string") {
        const C = new Date(/^\d{4}-\d{2}-\d{2}$/.test(b) ? b + "T00:00:00" : b);
        if (!Number.isNaN(C.valueOf())) return C.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
      }
      return String(b);
    }
    return (b, x) => Array.isArray(i.value) && i.value.length ? (t(), o("span", tt, [
      (t(!0), o(W, null, te(c.value, (E, C) => (t(), R(e(et), {
        key: C,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: ee(() => [
          y("span", it, g(w(E)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      A.value > 0 ? (t(), R(e(S), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: d.value ? "Show fewer" : "Show " + A.value + " more",
        "aria-label": (d.value ? "Show fewer " : "Show " + A.value + " more ") + (i.field?.title ?? "values"),
        "aria-expanded": d.value,
        onClick: x[0] || (x[0] = (E) => d.value = !d.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : v("", !0)
    ])) : (t(), o("span", lt, g(w(Array.isArray(i.value) ? void 0 : i.value)), 1));
  }
}), nt = {
  key: 0,
  class: "kanban-issue-form-actions"
}, st = {
  key: 1,
  class: "kanban-rich-field"
}, ot = ["aria-disabled"], ut = {
  key: 2,
  class: "kanban-rich-empty"
}, rt = ["aria-label", "title", "aria-disabled"], dt = ["aria-label", "aria-disabled"], ct = ["id"], vt = ["id"], Pe = /* @__PURE__ */ Ae({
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
  setup(i, { emit: T }) {
    const d = i, c = T, A = O(), w = O(), b = O(), x = Oe(), E = P(() => Array.isArray(d.value) && d.value.length > 4), C = P(() => Ma.includes(d.field.code)), D = P(() => typeof d.value == "string" ? d.value : "");
    let f = !1;
    ge(() => d.editing, async ($) => {
      await ze(), $ ? b.value?.focus() : f && w.value?.focus({ preventScroll: !0 }), f = !1;
    });
    function U($) {
      $.relatedTarget instanceof Node && A.value?.contains($.relatedTarget) || ze(() => {
        d.editing && c("commit");
      });
    }
    function X($) {
      if (!d.saving) {
        if ($.key === "Escape") {
          $.preventDefault(), $.stopPropagation(), f = !0, c("cancel");
          return;
        }
        $.key !== "Enter" || $.shiftKey || $.isComposing || !($.target instanceof Element) || $.target.closest("button, wc-principal-picker") || C.value && !$.metaKey && !$.ctrlKey || ($.target instanceof HTMLTextAreaElement && $.preventDefault(), ze(() => {
          !d.editing || A.value?.querySelector('[aria-expanded="true"]') || (f = !0, c("commit"));
        }));
      }
    }
    return ($, L) => i.editing ? (t(), o("div", {
      key: 0,
      ref_key: "editor",
      ref: A,
      class: "kanban-inline-editor",
      onFocusout: U,
      onKeydownCapture: X
    }, [
      k(sa, {
        ref_key: "control",
        ref: b,
        field: i.field,
        "model-value": i.value,
        board: i.board,
        work: i.work,
        inline: "",
        disabled: i.saving,
        "onUpdate:modelValue": L[0] || (L[0] = (m) => c("input", m))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      C.value ? (t(), o("div", nt, [
        k(e(S), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: i.saving,
          onClick: L[1] || (L[1] = (m) => {
            Je(f) ? f.value = !0 : f = !0, c("cancel");
          })
        }, null, 8, ["disabled"]),
        k(e(S), {
          type: "button",
          label: "Save",
          size: "small",
          loading: i.saving,
          onClick: L[2] || (L[2] = (m) => {
            Je(f) ? f.value = !0 : f = !0, c("commit");
          })
        }, null, 8, ["loading"])
      ])) : v("", !0)
    ], 544)) : C.value && i.heading === void 0 ? (t(), o("div", st, [
      D.value ? (t(), R(oa, {
        key: 0,
        source: D.value,
        collapsible: i.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : i.editable ? (t(), o("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": i.saving || void 0,
        onClick: L[3] || (L[3] = (m) => !i.saving && c("edit"))
      }, "Add " + g(i.field.title.toLowerCase()) + "…", 9, ot)) : (t(), o("p", ut, "No " + g(i.field.title.toLowerCase()) + ".", 1)),
      i.editable && D.value ? (t(), o("button", {
        key: 3,
        ref_key: "trigger",
        ref: w,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-rich-edit",
        "aria-label": "Edit " + i.field.title,
        title: "Edit " + i.field.title,
        "aria-disabled": i.saving || void 0,
        onClick: L[4] || (L[4] = (m) => !i.saving && c("edit"))
      }, [
        k(e(re), {
          icon: "tabler:pencil",
          "aria-hidden": "true"
        })
      ], 8, rt)) : v("", !0)
    ])) : (t(), R(Sa(i.heading !== void 0 ? "h2" : "div"), {
      key: 2,
      class: ia({ "kanban-issue-title kx-title": i.heading !== void 0 }),
      "aria-labelledby": i.heading !== void 0 ? e(x) : void 0
    }, {
      default: ee(() => [
        i.editable && E.value ? (t(), R(pe, {
          key: 0,
          field: i.field,
          value: i.value,
          name: i.name
        }, null, 8, ["field", "value", "name"])) : v("", !0),
        i.editable ? (t(), o("button", {
          key: 1,
          ref_key: "trigger",
          ref: w,
          type: "button",
          class: "kanban-inline-value kx-focus-outline",
          "aria-label": "Edit " + i.field.title,
          "aria-disabled": i.saving || void 0,
          onClick: L[5] || (L[5] = (m) => !i.saving && c("edit"))
        }, [
          i.heading !== void 0 ? (t(), o("span", {
            key: 0,
            id: e(x),
            dir: "auto"
          }, g(i.heading), 9, ct)) : E.value ? (t(), R(e(re), {
            key: 1,
            icon: "tabler:pencil",
            "aria-hidden": "true"
          })) : (t(), R(pe, {
            key: 2,
            field: i.field,
            value: i.value,
            name: i.name
          }, null, 8, ["field", "value", "name"]))
        ], 8, dt)) : i.heading !== void 0 ? (t(), o("span", {
          key: 2,
          id: e(x),
          dir: "auto"
        }, g(i.heading), 9, vt)) : (t(), R(pe, {
          key: 3,
          field: i.field,
          value: i.value,
          name: i.name
        }, null, 8, ["field", "value", "name"]))
      ]),
      _: 1
    }, 8, ["class", "aria-labelledby"]));
  }
});
let Se;
async function mt() {
  const { data: i } = await at.get("/api/v1/user/me");
  return i.user?.id;
}
function ua() {
  const i = Se ?? mt();
  return Se = i, i.catch(() => {
    Se === i && (Se = void 0);
  }), i;
}
const ft = {
  class: "issue-streams",
  "aria-label": "Issue activity"
}, yt = ["id"], bt = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, kt = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, pt = {
  key: 2,
  role: "alert"
}, gt = {
  key: 3,
  role: "alert"
}, ht = {
  key: 4,
  class: "kanban-rich-empty"
}, wt = {
  key: 5,
  class: "issue-timeline"
}, xt = { class: "issue-comment-card" }, $t = { class: "issue-comment-head" }, Ct = ["datetime", "title"], Pt = ["title"], St = {
  key: 1,
  class: "issue-comment-actions"
}, zt = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, It = { class: "issue-event-text" }, Rt = ["datetime", "title"], At = ["id"], Et = {
  key: 0,
  role: "status"
}, qt = {
  key: 1,
  role: "alert"
}, Dt = { key: 2 }, Lt = {
  key: 3,
  class: "issue-stream-list"
}, Mt = ["href", "onClick"], Nt = {
  key: 5,
  role: "status"
}, Kt = {
  key: 6,
  role: "alert"
}, Ot = { key: 7 }, Tt = {
  key: 8,
  class: "issue-stream-list"
}, Bt = ["href", "aria-label", "onClick"], Ft = { key: 1 }, Vt = /* @__PURE__ */ Ae({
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
  setup(i, { emit: T }) {
    const d = i, c = T, A = Oe(), w = [{ value: "activity", label: "Activity" }, { value: "relationships", label: "Relationships" }], b = O("activity"), x = O(""), E = se([]), C = O("all"), D = O(), f = O(), U = O(""), X = se([]), $ = O(Date.now());
    ua().then((s) => {
      D.value = s;
    }, () => {
    });
    const L = () => ({ item: { id: d.item.id }, limit: Ye }), m = (s) => c("denied", s), h = $e(async (s) => {
      const n = await d.work.boardRead(d.board, "list_comments", { ...L(), after: s });
      return { rows: n.comments, after: n.after };
    }, (s) => s.id, m), q = $e(async (s) => {
      const n = await d.work.boardRead(d.board, "list_history", { ...L(), before: s });
      return { rows: n.entries, after: n.next };
    }, (s) => s.seq + ":" + s.n, m), M = $e((s) => Ta(d.work, d.board, {
      where: { field: "parent", op: "eq", value: d.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Ye,
      after: s
    }), (s) => s.id, m), K = $e(async (s) => {
      const n = await d.work.boardRead(d.board, "list_links", { ...L(), after: s });
      return { rows: n.links, after: n.after };
    }, (s) => JSON.stringify([s.type, s.source, s.target]), m), H = na(() => [
      ...h.rows.value.map((s) => s.author),
      ...q.rows.value.map((s) => s.actor)
    ]), ie = P(() => K.rows.value.map((s) => {
      const n = "item" in s.source && s.source.board === d.board && s.source.item === d.item.id, l = d.schema.relation_types.find((I) => I.id === s.type);
      return { label: (n ? l?.outward : l?.inward) ?? s.type, peer: n ? s.target : s.source };
    }));
    function Y(s, n = !1) {
      b.value = s;
      const l = (I) => {
        (n || !I.loaded.value && !I.pending.value) && I.load();
      };
      s === "activity" && (l(h), l(q)), s === "relationships" && (l(M), l(K));
    }
    ge(() => d.item.id, () => {
      for (const s of [h, q, M, K]) s.reset();
      x.value = "", E.value = [], f.value = void 0, Y("activity");
    }, { immediate: !0 }), ge(() => d.sequence, () => {
      $.value = Date.now(), Y(b.value, !0);
    });
    async function B() {
      const s = x.value.trim();
      if (d.locked || !d.writable || !s) return;
      const n = s.includes("@") ? E.value : [];
      await d.submit([{ op: "comment", item: d.item.id, body: s, ...n.length ? { mentions: n } : {} }], () => {
        x.value = "", E.value = [], h.load();
      });
    }
    const F = P(() => {
      const s = [];
      if (C.value !== "history")
        for (const n of h.rows.value) s.push({ kind: "comment", at: n.created_at, key: "c" + n.id, comment: n });
      if (C.value !== "comments")
        for (const n of Na(d.schema, d.item, q.rows.value))
          s.push({ kind: "history", at: n.entry.at, key: "h" + n.entry.seq + ":" + n.entry.n, ...n });
      return s.sort((n, l) => n.at.localeCompare(l.at));
    });
    function p(s) {
      f.value = s.id, U.value = s.body, X.value = s.mentions ?? [];
    }
    async function le(s) {
      const n = U.value.trim();
      d.locked || !n || await d.submit([{ op: "comment", item: d.item.id, comment: s.id, body: n, mentions: X.value }], () => {
        f.value = void 0, h.load();
      });
    }
    const de = O();
    async function ue(s) {
      d.locked || await d.submit([{ op: "comment", item: d.item.id, comment: s.id, delete: !0 }], () => {
        de.value = void 0, h.load();
      });
    }
    function Q(s, n, l = d.board) {
      s.ctrlKey || s.metaKey || s.shiftKey || s.altKey || (s.preventDefault(), d.locked || c("open", n, l));
    }
    function be({ entry: s, field: n }) {
      return s.kind === "state" ? "Changed status" : s.field ? "Changed " + (n?.title ?? s.field) : s.kind === "approval.recorded" ? "Recorded an approval" : s.kind === "created" ? "Created the issue" : s.kind.replace(/[._]/g, " ");
    }
    return (s, n) => (t(), o("section", ft, [
      k(Ka, {
        value: b.value,
        label: "Issue sections",
        items: w.map((l) => ({ ...l, controls: e(A) + "-" + l.value })),
        "onUpdate:value": Y
      }, null, 8, ["value", "items"]),
      b.value === "activity" ? (t(), o("div", {
        key: 0,
        id: e(A) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        y("div", bt, [
          (t(), o(W, null, te(["all", "comments", "history"], (l) => k(e(S), {
            key: l,
            type: "button",
            text: "",
            size: "small",
            severity: "secondary",
            label: l === "all" ? "All" : l === "comments" ? "Comments" : "History",
            "aria-pressed": C.value === l,
            onClick: (I) => C.value = l
          }, null, 8, ["label", "aria-pressed", "onClick"])), 64))
        ]),
        C.value !== "comments" && e(q).after.value ? (t(), R(e(S), {
          key: 0,
          text: "",
          size: "small",
          label: "Show earlier activity",
          loading: e(q).pending.value,
          onClick: n[0] || (n[0] = (l) => e(q).load(!0))
        }, null, 8, ["loading"])) : v("", !0),
        e(h).pending.value && !e(h).loaded.value || e(q).pending.value && !e(q).loaded.value ? (t(), o("p", kt, "Loading activity…")) : v("", !0),
        e(h).error.value ? (t(), o("div", pt, [
          ae(g(e(oe)(e(h).error.value).message) + " ", 1),
          k(e(S), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: n[1] || (n[1] = (l) => e(h).retry())
          })
        ])) : v("", !0),
        e(q).error.value ? (t(), o("div", gt, [
          ae(g(e(oe)(e(q).error.value).message) + " ", 1),
          k(e(S), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: n[2] || (n[2] = (l) => e(q).retry())
          })
        ])) : e(h).loaded.value && e(q).loaded.value && !F.value.length ? (t(), o("p", ht, g(C.value === "history" ? "No history yet." : "No comments yet."), 1)) : v("", !0),
        F.value.length ? (t(), o("ol", wt, [
          (t(!0), o(W, null, te(F.value, (l) => (t(), o("li", {
            key: l.key,
            class: ia(l.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            l.kind === "comment" ? (t(), o(W, { key: 0 }, [
              k(Oa, {
                id: l.comment.author,
                name: e(H)(l.comment.author)
              }, null, 8, ["id", "name"]),
              y("div", xt, [
                y("div", $t, [
                  y("strong", null, g(e(H)(l.comment.author) ?? "Person unavailable"), 1),
                  y("time", {
                    datetime: l.comment.created_at,
                    title: e(De)(l.comment.created_at)
                  }, g(e(Ce)(l.comment.created_at, $.value)), 9, Ct),
                  l.comment.edited_at ? (t(), o("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(De)(l.comment.edited_at)
                  }, "edited", 8, Pt)) : v("", !0),
                  i.writable && D.value === l.comment.author && f.value !== l.comment.id ? (t(), o("span", St, [
                    k(e(S), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Edit",
                      "aria-label": "Edit comment from " + e(Ce)(l.comment.created_at, $.value),
                      disabled: i.locked,
                      onClick: (I) => p(l.comment)
                    }, null, 8, ["aria-label", "disabled", "onClick"]),
                    k(e(S), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Delete",
                      "aria-label": "Delete comment from " + e(Ce)(l.comment.created_at, $.value),
                      disabled: i.locked,
                      onClick: (I) => de.value = l.comment.id
                    }, null, 8, ["aria-label", "disabled", "onClick"])
                  ])) : v("", !0)
                ]),
                de.value === l.comment.id ? (t(), o("div", zt, [
                  n[16] || (n[16] = y("span", null, "Delete this comment?", -1)),
                  k(e(S), {
                    type: "button",
                    size: "small",
                    severity: "danger",
                    label: "Delete comment",
                    disabled: i.locked,
                    onClick: (I) => ue(l.comment)
                  }, null, 8, ["disabled", "onClick"]),
                  k(e(S), {
                    type: "button",
                    size: "small",
                    text: "",
                    severity: "secondary",
                    label: "Keep",
                    onClick: n[3] || (n[3] = (I) => de.value = void 0)
                  })
                ])) : v("", !0),
                f.value === l.comment.id ? (t(), R(ta, {
                  key: 1,
                  modelValue: U.value,
                  "onUpdate:modelValue": n[5] || (n[5] = (I) => U.value = I),
                  mentions: X.value,
                  "onUpdate:mentions": n[6] || (n[6] = (I) => X.value = I),
                  label: "Edit comment",
                  "submit-label": "Save",
                  autofocus: "",
                  disabled: i.locked,
                  onSubmit: (I) => le(l.comment),
                  onCancel: n[7] || (n[7] = (I) => f.value = void 0)
                }, {
                  actions: ee(() => [
                    k(e(S), {
                      type: "button",
                      text: "",
                      size: "small",
                      severity: "secondary",
                      label: "Cancel",
                      onClick: n[4] || (n[4] = (I) => f.value = void 0)
                    }),
                    k(e(S), {
                      type: "button",
                      size: "small",
                      label: "Save",
                      disabled: i.locked || !U.value.trim(),
                      onClick: (I) => le(l.comment)
                    }, null, 8, ["disabled", "onClick"])
                  ]),
                  _: 2
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (t(), R(oa, {
                  key: 2,
                  source: l.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (t(), o(W, { key: 1 }, [
              n[18] || (n[18] = y("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              y("span", It, [
                y("strong", null, g(e(H)(l.entry.actor) ?? "Person unavailable"), 1),
                ae(" " + g(be(l).charAt(0).toLowerCase() + be(l).slice(1)) + " ", 1),
                l.entry.kind !== "created" && (l.entry.before != null || l.entry.after != null) ? (t(), o(W, { key: 0 }, [
                  k(pe, {
                    field: l.field,
                    value: l.entry.before,
                    name: e(H)
                  }, null, 8, ["field", "value", "name"]),
                  n[17] || (n[17] = y("span", { "aria-label": "changed to" }, "→", -1)),
                  k(pe, {
                    field: l.field,
                    value: l.entry.after,
                    name: e(H)
                  }, null, 8, ["field", "value", "name"])
                ], 64)) : v("", !0),
                y("time", {
                  datetime: l.entry.at,
                  title: e(De)(l.entry.at)
                }, g(e(Ce)(l.entry.at, $.value)), 9, Rt)
              ])
            ], 64))
          ], 2))), 128))
        ])) : v("", !0),
        C.value !== "history" && e(h).after.value ? (t(), R(e(S), {
          key: 6,
          text: "",
          label: "Load more comments",
          size: "small",
          loading: e(h).pending.value,
          onClick: n[8] || (n[8] = (l) => e(h).load(!0))
        }, null, 8, ["loading"])) : v("", !0),
        i.writable && C.value !== "history" ? (t(), o("form", {
          key: 7,
          class: "issue-comment",
          onSubmit: Me(B, ["prevent"])
        }, [
          k(ta, {
            modelValue: x.value,
            "onUpdate:modelValue": n[9] || (n[9] = (l) => x.value = l),
            mentions: E.value,
            "onUpdate:mentions": n[10] || (n[10] = (l) => E.value = l),
            label: "Add a comment",
            placeholder: "Add a comment…",
            "submit-label": "Comment",
            compact: "",
            disabled: i.locked,
            onSubmit: B,
            onCancel: n[11] || (n[11] = (l) => x.value = "")
          }, {
            actions: ee(() => [
              k(e(S), {
                type: "submit",
                label: "Comment",
                "aria-label": "Post comment",
                size: "small",
                disabled: i.locked || !x.value.trim()
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["modelValue", "mentions", "disabled"])
        ], 32)) : v("", !0)
      ], 8, yt)) : b.value === "relationships" ? (t(), o("div", {
        key: 1,
        id: e(A) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        n[19] || (n[19] = y("h3", null, "Child issues", -1)),
        e(M).pending.value && !e(M).loaded.value ? (t(), o("p", Et, "Loading child issues…")) : v("", !0),
        e(M).error.value ? (t(), o("div", qt, [
          ae(g(e(oe)(e(M).error.value).message) + " ", 1),
          k(e(S), {
            text: "",
            size: "small",
            label: "Retry child issues",
            onClick: n[12] || (n[12] = (l) => e(M).retry())
          })
        ])) : e(M).loaded.value && !e(M).rows.value.length ? (t(), o("p", Dt, "No child issues.")) : v("", !0),
        e(M).rows.value.length ? (t(), o("ul", Lt, [
          (t(!0), o(W, null, te(e(M).rows.value, (l) => (t(), o("li", {
            key: l.id
          }, [
            y("a", {
              class: "kanban-issue-link",
              href: e(Ne) + "/" + e(Ke)(i.board, l.id),
              onClick: (I) => Q(I, l.id)
            }, g(l.key) + " · " + g(e(Ie)(l)), 9, Mt),
            y("small", null, g(e(Re)(i.schema, l)), 1)
          ]))), 128))
        ])) : v("", !0),
        e(M).after.value ? (t(), R(e(S), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(M).pending.value,
          onClick: n[13] || (n[13] = (l) => e(M).load(!0))
        }, null, 8, ["loading"])) : v("", !0),
        n[20] || (n[20] = y("h3", null, "Linked issues", -1)),
        e(K).pending.value && !e(K).loaded.value ? (t(), o("p", Nt, "Loading links…")) : v("", !0),
        e(K).error.value ? (t(), o("div", Kt, [
          ae(g(e(oe)(e(K).error.value).message) + " ", 1),
          k(e(S), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: n[14] || (n[14] = (l) => e(K).retry())
          })
        ])) : e(K).loaded.value && !ie.value.length ? (t(), o("p", Ot, "No linked issues.")) : v("", !0),
        ie.value.length ? (t(), o("ul", Tt, [
          (t(!0), o(W, null, te(ie.value, (l, I) => (t(), o("li", { key: I }, [
            ae(g(l.label) + " ", 1),
            "item" in l.peer ? (t(), o("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Ne) + "/" + e(Ke)(l.peer.board, l.peer.item),
              "aria-label": l.label + ", open linked issue " + (I + 1),
              onClick: (ke) => Q(ke, l.peer.item, l.peer.board)
            }, "Open issue", 8, Bt)) : (t(), o("span", Ft, "Unavailable issue"))
          ]))), 128))
        ])) : v("", !0),
        e(K).after.value ? (t(), R(e(S), {
          key: 9,
          text: "",
          label: "Load more links",
          size: "small",
          loading: e(K).pending.value,
          onClick: n[15] || (n[15] = (l) => e(K).load(!0))
        }, null, 8, ["loading"])) : v("", !0)
      ], 8, At)) : v("", !0)
    ]));
  }
}), ye = 320, Le = 760, Ut = 320;
function jt(i) {
  const T = O(480), d = O(Le), c = P(() => Math.max(ye, Math.min(d.value, T.value)));
  let A, w = !1, b = !1, x;
  function E() {
    if (A)
      try {
        localStorage.setItem(A, String(T.value));
      } catch {
      }
  }
  async function C() {
    try {
      const m = await ua();
      if (!m) return;
      if (A = "work-kanban.issue-panel-width." + m, b) E();
      else {
        const h = Number(localStorage.getItem(A));
        Number.isFinite(h) && h >= ye && h <= Le && (T.value = h);
      }
    } catch {
    }
  }
  ge(i, (m, h, q) => {
    if (!m) return;
    const M = (H) => {
      d.value = Math.max(ye, Math.min(Le, H - Ut));
    }, K = new ResizeObserver(([H]) => M(H.contentRect.width));
    K.observe(m), q(() => K.disconnect()), w || (w = !0, C());
  }, { immediate: !0, flush: "post" });
  function D(m) {
    T.value = Math.max(ye, Math.min(d.value, Math.round(m))), b = !0;
  }
  function f() {
    const m = i();
    return m && getComputedStyle(m).direction === "rtl" ? -1 : 1;
  }
  function U(m) {
    if (m.button !== 0 || !m.isPrimary) return;
    const h = m.currentTarget;
    h.focus({ preventScroll: !0 }), h.setPointerCapture(m.pointerId), x = { id: m.pointerId, x: m.clientX, width: c.value, direction: f() }, m.preventDefault();
  }
  function X(m) {
    x?.id === m.pointerId && D(x.width + (x.x - m.clientX) * x.direction);
  }
  function $(m) {
    x?.id === m.pointerId && (x = void 0, b && E());
  }
  function L(m) {
    const h = (m.shiftKey ? 64 : 16) * f(), q = {
      ArrowLeft: c.value + h,
      ArrowRight: c.value - h,
      Home: ye,
      End: d.value
    };
    Object.hasOwn(q, m.key) && (m.preventDefault(), D(q[m.key]), E());
  }
  return { width: c, minimum: ye, available: d, start: U, move: X, stop: $, key: L };
}
const Ht = ["data-full-page", "role", "aria-labelledby"], Wt = ["aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], Xt = ["id", "data-scrolled"], Gt = { class: "kx-drawer-h kanban-issue-header" }, Jt = ["id"], Yt = ["title"], Qt = { class: "kanban-issue-header-actions" }, Zt = { class: "kx-drawer-b kanban-issue-body" }, _t = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, ei = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, ai = ["href", "aria-disabled"], ti = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, ii = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, li = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, ni = { key: 0 }, si = { class: "kanban-issue-fields" }, oi = {
  key: 0,
  class: "kanban-status-anchor"
}, ui = ["data-status-tone"], ri = { class: "kanban-status-options" }, di = ["id"], ci = {
  key: 2,
  class: "kanban-issue-approval"
}, vi = { key: 0 }, mi = { class: "kx-head-sub" }, fi = { class: "kanban-issue-form-actions" }, yi = { class: "kanban-issue-fields" }, bi = { class: "kx-head-sub" }, ki = {
  key: 7,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, pi = { class: "kx-head-sub" }, Ri = /* @__PURE__ */ Ae({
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
  setup(i, { expose: T, emit: d }) {
    const c = i, A = d, w = se(), b = se(), x = O(!1), E = se(), C = se(), D = se(), f = jt(() => c.surface), U = O(), X = O(!1), $ = O(), L = O(!1);
    function m(a) {
      L.value = a.currentTarget.scrollTop > 0;
    }
    const h = Oe(), q = aa(), M = aa(), K = za(/* @__PURE__ */ new Map()), H = P(() => c.issue ? K.get(c.issue) : void 0), ie = P(() => H.value?.saving ?? !1), Y = P(() => H.value?.command.uncertain ?? !1), B = P(() => ie.value || Y.value), F = P(() => Ba(c.schema)), p = P(() => {
      const a = c.summaryItem;
      if (w.value?.item.id === c.issue) return w.value?.item;
      if (!a || a.id !== c.issue || fe(C.value)) return;
      const { id: r, key: u, type: z, state: G, version: V, parent: J } = a, N = { title: Fa(a) };
      Object.hasOwn(a.values, "assignee") && (N.assignee = Qe(a.values.assignee));
      const _ = Object.fromEntries(Object.keys(N).map((me) => [me, "visible"]));
      return { id: r, key: u, type: z, state: G, version: V, parent: J, values: N, value_states: _ };
    }), le = P(() => F.value.item_types.find((a) => a.id === p.value?.type)), de = P(() => F.value.processes.find((a) => a.id === le.value?.process)), ue = P(() => de.value?.states.find((a) => a.id === p.value?.state)), Q = P(() => p.value ? Va(F.value, p.value) : []), be = P(() => Q.value.filter((a) => w.value?.field_edit?.[a.code] === "editable")), s = P(() => Q.value.filter((a) => Ua(a) || ue.value?.require?.includes(a.code))), n = P(() => Q.value.filter((a) => !s.value.includes(a))), l = P(() => w.value ? ja(F.value, w.value) : []), I = P(() => Q.value.find((a) => a.code === "title") ?? Q.value.find((a) => a.code === "name")), ke = P(() => Q.value.find((a) => a.code === "description")), ra = P(() => s.value.filter((a) => !["title", "name", "description"].includes(a.code))), Z = se(), ne = P(() => c.board.access.write && w.value?.access.write === !0), da = P(() => c.summaryAssignee && Qe(c.summaryItem?.values.assignee));
    function Te(a) {
      const r = da.value, u = la(a);
      if (r && u?.id === r.id && u.kind === r.kind) return c.summaryAssignee;
    }
    const ca = na(() => [
      ...Q.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => p.value?.values[a.code]),
      ...p.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Te(a))), va = (a) => Te(a) ?? ca(a), j = O(), ma = P(() => F.value.fields.filter((a) => j.value?.fields.includes(a.code))), fa = P(() => c.plannedMove?.operations.find((a) => a.op === "transition"));
    function Be() {
      w.value = void 0, b.value = void 0, j.value = void 0, Z.value = void 0;
    }
    function Fe(a) {
      fe(a) && (q(), M(), Be(), x.value = !1, C.value = a, A("denied", a));
    }
    async function Ve(a) {
      const r = M();
      if (E.value = void 0, b.value = void 0, !!a)
        try {
          const u = await ea(c.work, c.board.board_id, a);
          r() && (b.value = u.item);
        } catch (u) {
          r() && !fe(u) && (E.value = u);
        }
    }
    async function ce(a, r = !1, u) {
      const z = c.issue;
      if (!z) return;
      const G = q();
      x.value = !0, C.value = void 0;
      try {
        const V = c.board.board_id, J = c.board.access.write, _ = await ((r ? c.initialIssue?.(V, z, J, a) : void 0) ?? ea(c.work, V, z, J, a, u));
        if (!G()) return;
        w.value = _, !_.access.write && !Y.value && (j.value = void 0, Z.value = void 0), (a === void 0 || b.value?.id !== _.item.parent) && Ve(_.item.parent);
        const me = fa.value;
        if (me && me.item === z && !j.value) {
          const Ge = Wa(_.transitions).find((xe) => xe.id === me.transition && xe.region === me.region);
          Ge ? Xe(Ge, c.plannedMove?.operations.map((xe) => ({ ...xe }))) : D.value = new Error("This issue cannot move to that status. Review its workflow and try again.");
        }
      } catch (V) {
        G() && (C.value = V, Fe(V));
      } finally {
        G() && (x.value = !1);
      }
    }
    T({
      openedItem: P(() => w.value?.item),
      refresh: (a) => {
        if (c.issue && !fe(C.value)) return ce(a);
      }
    });
    function ya(a) {
      q(), M(), U.value?.hide(), Be(), x.value = !1, E.value = void 0, C.value = void 0, D.value = H.value?.problem, a && (ce(c.sequence, !0), ze(() => {
        $.value?.focus({ preventScroll: !0 });
        const r = $.value?.parentElement;
        r && (r.scrollTop = 0);
      }));
    }
    ge(
      [() => c.issue, () => c.sequence, () => c.board.access.write, () => c.plannedMove],
      ([a, r, u, z], [G, V, J, N]) => {
        a !== G ? ya(a) : a && (r !== V || u !== J || z && z !== N) && ce(r);
      },
      { immediate: !0 }
    ), Ia(() => {
      q(), M();
    });
    function Ue(a, r) {
      B.value || A("open", a, r);
    }
    function ba(a) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), b.value && Ue(b.value.id));
    }
    function je() {
      B.value || A("close");
    }
    function ka() {
      $.value?.focus({ preventScroll: !0 }), ce();
    }
    function pa(a) {
      a.defaultPrevented || B.value || (X.value ? U.value?.hide() : j.value ? Ee() : je());
    }
    function ga(a) {
      !p.value || !He(a) || B.value || j.value || Z.value || (Z.value = { field: a.code, item: p.value, value: p.value.values[a.code] }, D.value = void 0);
    }
    function He(a) {
      return ne.value && be.value.includes(a);
    }
    function he(a) {
      const r = Z.value, u = r?.field === a.code;
      return {
        field: a,
        value: u ? r.value : p.value?.values[a.code],
        editable: He(a),
        editing: u,
        saving: B.value || !!j.value,
        board: c.board.board_id,
        work: c.work,
        name: va,
        onEdit: () => ga(a),
        onInput: ha,
        onCommit: wa,
        onCancel: we
      };
    }
    function ha(a) {
      Z.value && (Z.value = { ...Z.value, value: a });
    }
    function we() {
      Z.value = void 0, D.value = void 0;
    }
    async function wa() {
      const a = Z.value;
      if (!a || B.value) return;
      if (!be.value.some((u) => u.code === a.field)) return we();
      const r = Xa(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!r.values && !r.clear) return we();
      await ve([{ op: "set", item: a.item.id, expect_version: a.item.version, ...r }], we);
    }
    function Ee() {
      j.value = void 0, D.value = void 0, c.plannedMove && A("moveFinished");
    }
    function We(a) {
      return [h, "transition", a.id, a.region].filter(Boolean).join("-");
    }
    function xa(a) {
      U.value?.hide(), Xe(a);
    }
    function $a() {
      U.value?.hide(), p.value && ve([{ op: "approve", item: p.value.id, visit: p.value.visit, decision: "approve" }]);
    }
    async function ve(a, r, u = !1) {
      if (!ne.value || ie.value || !p.value || Y.value && !u) return !1;
      const z = p.value.id, G = c.board.board_id, V = H.value ?? {
        command: new Ga((N) => Qa(c.work, G, N)),
        saving: !1,
        success: r
      };
      K.set(z, { ...V, saving: !0 }), D.value = void 0;
      let J;
      try {
        const N = await V.command.submit({ ops: a }), _ = N.seq ?? N.as_of;
        return c.issue === z && (V.success?.(), await ce(_, !1, N.token)), A("changed", _, !1, N.token), !0;
      } catch (N) {
        return J = N, c.issue === z && (D.value = N, fe(N) && (w.value && (w.value = { ...w.value, access: { ...w.value.access, write: !1 }, field_edit: void 0 }), await ce())), fe(N) && A("denied", N), !1;
      } finally {
        V.command.uncertain ? K.set(z, { ...V, saving: !1, problem: J }) : K.delete(z);
      }
    }
    async function Ca() {
      Y.value && await ve([], void 0, !0);
    }
    function Xe(a, r) {
      if (!w.value || !ne.value || B.value) return;
      const u = Ja(F.value, w.value, a.id, a.region);
      if (!u) return;
      const z = w.value.item, [G, ...V] = r ?? [{ op: "transition", item: z.id, transition: a.id, region: a.region }], J = [{ ...G, expect_version: z.version }, ...V];
      !u.length && !r ? ve(J) : j.value = { fields: u.map((N) => N.code), values: {}, operations: J };
    }
    function Pa() {
      const a = j.value;
      if (!a || !ne.value || B.value || a.fields.some((z) => !Ya(a.values[z]))) return;
      const [r, ...u] = a.operations;
      ve([{ ...r, values: a.values }, ...u], Ee);
    }
    return (a, r) => i.issue ? (t(), o("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": i.fullPage || void 0,
      style: Aa({ "--kanban-issue-width": e(f).width.value + "px" }),
      role: i.fullPage ? "region" : "dialog",
      "aria-labelledby": e(h) + "-identity",
      onKeydown: Ra(pa, ["esc"])
    }, [
      i.fullPage ? v("", !0) : (t(), o("div", {
        key: 0,
        class: "kanban-issue-resizer",
        role: "separator",
        tabindex: "0",
        "aria-label": "Issue panel width",
        "aria-orientation": "vertical",
        "aria-controls": e(h) + "-panel",
        "aria-valuemin": e(f).minimum,
        "aria-valuemax": e(f).available.value,
        "aria-valuenow": e(f).width.value,
        onPointerdown: r[0] || (r[0] = //@ts-ignore
        (...u) => e(f).start && e(f).start(...u)),
        onPointermove: r[1] || (r[1] = //@ts-ignore
        (...u) => e(f).move && e(f).move(...u)),
        onPointerup: r[2] || (r[2] = //@ts-ignore
        (...u) => e(f).stop && e(f).stop(...u)),
        onPointercancel: r[3] || (r[3] = //@ts-ignore
        (...u) => e(f).stop && e(f).stop(...u)),
        onLostpointercapture: r[4] || (r[4] = //@ts-ignore
        (...u) => e(f).stop && e(f).stop(...u)),
        onKeydown: r[5] || (r[5] = //@ts-ignore
        (...u) => e(f).key && e(f).key(...u))
      }, null, 40, Wt)),
      y("div", {
        id: e(h) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": L.value || void 0,
        onScrollPassive: m
      }, [
        y("header", Gt, [
          p.value ? (t(), R(Ha, {
            key: 0,
            type: p.value.type,
            label: le.value?.title
          }, null, 8, ["type", "label"])) : v("", !0),
          y("div", {
            id: e(h) + "-identity",
            ref_key: "header",
            ref: $,
            class: "kx-drawer-title kx-focus-outline kanban-issue-identity",
            tabindex: "-1"
          }, [
            y("span", null, g(p.value?.key ?? "Issue details"), 1)
          ], 8, Jt),
          le.value ? (t(), o("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: le.value.title
          }, g(le.value.title), 9, Yt)) : v("", !0),
          y("div", Qt, [
            p.value ? (t(), R(e(S), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": i.fullPage ? "Open side panel" : "Open full page",
              title: i.fullPage ? "Open side panel" : "Open full page",
              disabled: B.value,
              onClick: r[6] || (r[6] = (u) => A("fullPage", !i.fullPage))
            }, {
              icon: ee(() => [
                k(e(re), {
                  icon: i.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : v("", !0),
            p.value ? (t(), R(e(S), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: i.copyStatus || "Copy link",
              onClick: r[7] || (r[7] = (u) => A("copy"))
            }, {
              icon: ee(() => [
                k(e(re), {
                  icon: i.copyStatus === "Issue link copied." ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["title"])) : v("", !0),
            k(e(S), {
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Close issue details",
              title: "Close issue details",
              disabled: B.value,
              onClick: je
            }, {
              icon: ee(() => [
                k(e(re), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ]),
        y("div", Zt, [
          C.value ? (t(), o("div", _t, [
            ae(g(e(oe)(C.value, F.value).message) + " ", 1),
            k(e(S), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry issue",
              onClick: ka
            })
          ])) : v("", !0),
          x.value && !p.value ? (t(), R(Ze, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : v("", !0),
          p.value ? (t(), o(W, { key: 2 }, [
            p.value.parent ? (t(), o("nav", ei, [
              k(e(re), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              b.value ? (t(), o("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Ne) + "/" + e(Ke)(i.board.board_id, b.value.id),
                "aria-disabled": B.value || void 0,
                onClick: ba
              }, g(b.value.key) + " · " + g(e(Ie)(b.value)), 9, ai)) : E.value ? (t(), o(W, { key: 1 }, [
                r[12] || (r[12] = y("span", null, "Parent issue could not be loaded.", -1)),
                k(e(S), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: r[8] || (r[8] = (u) => Ve(p.value.parent))
                })
              ], 64)) : (t(), o("span", ti, "Loading parent issue…"))
            ])) : v("", !0),
            I.value ? (t(), R(Pe, qe({ key: 1 }, he(I.value), {
              heading: e(Ie)(p.value)
            }), null, 16, ["heading"])) : (t(), o("h2", ii, g(e(Ie)(p.value)), 1)),
            D.value ? (t(), o("div", li, [
              ae(g(e(oe)(D.value, F.value).message) + " ", 1),
              e(oe)(D.value, F.value).code ? (t(), o("small", ni, g(e(oe)(D.value, F.value).code), 1)) : v("", !0),
              Y.value ? (t(), R(e(S), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: ie.value,
                onClick: Ca
              }, null, 8, ["loading"])) : v("", !0)
            ])) : v("", !0),
            y("dl", si, [
              y("div", null, [
                r[13] || (r[13] = y("dt", { class: "kx-head-sub" }, "Status", -1)),
                y("dd", null, [
                  ne.value && (l.value.length || p.value.gate?.can_approve) ? (t(), o("div", oi, [
                    k(e(S), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e(Re)(F.value, p.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": X.value,
                      disabled: B.value || !!j.value,
                      onClick: r[9] || (r[9] = Me((u) => U.value?.toggle(u), ["stop"]))
                    }, {
                      default: ee(() => [
                        y("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(_e)(ue.value),
                          "aria-hidden": "true"
                        }, null, 8, ui),
                        y("span", null, g(e(Re)(F.value, p.value)), 1),
                        k(e(re), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    k(e(Za), {
                      ref_key: "statusPopover",
                      ref: U,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: r[10] || (r[10] = (u) => X.value = !0),
                      onHide: r[11] || (r[11] = (u) => X.value = !1)
                    }, {
                      default: ee(() => [
                        y("ul", ri, [
                          (t(!0), o(W, null, te(l.value, ({ edge: u, reason: z }, G) => (t(), o("li", {
                            key: u.id + ":" + (u.region ?? "")
                          }, [
                            k(e(S), {
                              type: "button",
                              text: "",
                              severity: "secondary",
                              size: "small",
                              label: u.name,
                              autofocus: G === 0,
                              "aria-disabled": z ? !0 : void 0,
                              "aria-describedby": z ? We(u) : void 0,
                              onClick: (V) => !z && xa(u)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            z ? (t(), o("small", {
                              key: 0,
                              id: We(u)
                            }, g(z), 9, di)) : v("", !0)
                          ]))), 128))
                        ]),
                        p.value.gate?.can_approve ? (t(), R(e(S), {
                          key: 0,
                          type: "button",
                          text: "",
                          severity: "secondary",
                          size: "small",
                          label: "Approve",
                          onClick: $a
                        })) : v("", !0)
                      ]),
                      _: 1
                    }, 512)
                  ])) : (t(), R(_a, {
                    key: 1,
                    label: e(Re)(F.value, p.value),
                    tone: e(_e)(ue.value)
                  }, null, 8, ["label", "tone"])),
                  p.value.gate ? (t(), o("small", ci, [
                    ae(g(p.value.gate.approvals.filter((u) => u.decision === "approve").length) + " approvals", 1),
                    ue.value?.release_when?.approvals ? (t(), o("span", vi, " of " + g(ue.value.release_when.approvals.min) + " required", 1)) : v("", !0)
                  ])) : v("", !0)
                ])
              ]),
              (t(!0), o(W, null, te(ra.value, (u) => (t(), o("div", {
                key: u.code
              }, [
                y("dt", mi, g(u.title), 1),
                y("dd", null, [
                  k(Pe, qe({ ref_for: !0 }, he(u)), null, 16)
                ])
              ]))), 128))
            ]),
            x.value && !w.value ? (t(), R(Ze, {
              key: 4,
              variant: "issue",
              label: "Loading issue details…"
            })) : v("", !0),
            j.value ? (t(), o("form", {
              key: 5,
              class: "kanban-issue-edit",
              onSubmit: Me(Pa, ["prevent"])
            }, [
              r[14] || (r[14] = y("h3", null, "Confirm status change", -1)),
              (t(!0), o(W, null, te(ma.value, (u) => (t(), R(sa, {
                key: u.code,
                modelValue: j.value.values[u.code],
                "onUpdate:modelValue": (z) => j.value.values[u.code] = z,
                field: u,
                work: i.work,
                board: i.board.board_id,
                required: "",
                disabled: B.value || !ne.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              y("div", fi, [
                k(e(S), {
                  type: "button",
                  label: "Cancel",
                  severity: "secondary",
                  text: "",
                  size: "small",
                  disabled: B.value,
                  onClick: Ee
                }, null, 8, ["disabled"]),
                k(e(S), {
                  type: "submit",
                  label: "Confirm move",
                  size: "small",
                  loading: ie.value,
                  disabled: !ne.value || Y.value
                }, null, 8, ["loading", "disabled"])
              ])
            ], 32)) : v("", !0),
            n.value.length ? (t(), R(La, {
              key: 6,
              label: "More fields"
            }, {
              default: ee(() => [
                y("dl", yi, [
                  (t(!0), o(W, null, te(n.value, (u) => (t(), o("div", {
                    key: u.code
                  }, [
                    y("dt", bi, g(u.title), 1),
                    y("dd", null, [
                      k(Pe, qe({ ref_for: !0 }, he(u)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : v("", !0),
            ke.value ? (t(), o("section", ki, [
              y("h3", pi, g(ke.value.title), 1),
              k(Pe, Ea(qa(he(ke.value))), null, 16)
            ])) : v("", !0),
            w.value ? (t(), R(Vt, {
              key: 8,
              item: w.value.item,
              schema: F.value,
              board: i.board.board_id,
              work: i.work,
              writable: ne.value,
              locked: B.value || !!j.value,
              sequence: i.sequence,
              submit: ve,
              onOpen: Ue,
              onDenied: Fe
            }, null, 8, ["item", "schema", "board", "work", "writable", "locked", "sequence"])) : v("", !0),
            w.value ? Da(a.$slots, "extensions", {
              issue: w.value.item
            }, void 0, void 0, 9) : v("", !0)
          ], 64)) : v("", !0)
        ])
      ], 40, Xt)
    ], 44, Ht)) : v("", !0);
  }
});
export {
  Ri as default
};
