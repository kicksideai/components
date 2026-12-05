import { defineComponent as Re, ref as O, computed as P, openBlock as t, createElementBlock as o, Fragment as H, renderList as te, createBlock as A, unref as e, withCtx as ee, createElementVNode as b, toDisplayString as g, createCommentVNode as v, useId as Oe, watch as ge, nextTick as ze, createVNode as k, isRef as Je, resolveDynamicComponent as Sa, normalizeClass as ia, shallowRef as se, createTextVNode as ae, withModifiers as Me, shallowReactive as za, onScopeDispose as Ia, withKeys as Aa, normalizeStyle as Ra, mergeProps as qe, normalizeProps as Ea, guardReactiveProps as qa, renderSlot as Da } from "vue";
import { Icon as re } from "@iconify/vue";
import { _ as La } from "./Disclosure.vue_vue_type_script_setup_true_lang-Dfsat_if.js";
import { d as la, r as Ma, u as $e, e as na, _ as Na, a as oe, g as Ka, k as Ne, h as Ke, t as Ie, s as Ae, i as Ye, q as Oa, c as Ta, j as fe, l as Ba, m as Qe, v as Fa, n as Va, o as Ua, w as ja, x as Ze, y as _e, z as ea, A as Wa, B as Ha, K as Xa, C as Ga, p as Ja, b as Ya, D as aa } from "./kanban-page-CWbAVII2.js";
import S from "primevue/button";
import Qa from "primevue/popover";
import { _ as Za } from "./IssueStatus.vue_vue_type_script_setup_true_lang-DZZTxN0f.js";
import { _ as sa, a as oa, e as De, r as Ce, b as ta } from "./FieldControl.vue_vue_type_script_setup_true_lang-BuQuho-S.js";
import _a from "primevue/tag";
import { api as et } from "@wippy-fe/proxy";
const at = {
  key: 0,
  class: "issue-field-values"
}, tt = { dir: "auto" }, it = {
  key: 1,
  class: "issue-field-value",
  dir: "auto"
}, pe = /* @__PURE__ */ Re({
  __name: "FieldDisplay",
  props: {
    field: {},
    value: { type: [String, Number, Boolean, Object, Array, null] },
    name: { type: Function }
  },
  setup(i) {
    const T = i, d = O(!1), c = P(() => Array.isArray(T.value) ? T.value.slice(0, d.value ? void 0 : 4) : []), R = P(() => Array.isArray(T.value) ? T.value.length - 4 : 0);
    function w(y) {
      if (y == null || y === "") return "—";
      const x = la(y);
      if (x) return T.name?.(x) ?? (x.kind === "group" ? "Group unavailable" : "Person unavailable");
      if (typeof y == "object") return "Referenced item";
      if (typeof y == "boolean") return y ? "Yes" : "No";
      const E = T.field?.options?.find((C) => C.id === y);
      if (E) return E.label ?? E.id;
      if (T.field?.form === "time" && typeof y == "string") {
        const C = new Date(/^\d{4}-\d{2}-\d{2}$/.test(y) ? y + "T00:00:00" : y);
        if (!Number.isNaN(C.valueOf())) return C.toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric" });
      }
      return String(y);
    }
    return (y, x) => Array.isArray(i.value) && i.value.length ? (t(), o("span", at, [
      (t(!0), o(H, null, te(c.value, (E, C) => (t(), A(e(_a), {
        key: C,
        class: "kx-tag-sm",
        severity: "secondary"
      }, {
        default: ee(() => [
          b("span", tt, g(w(E)), 1)
        ]),
        _: 2
      }, 1024))), 128)),
      R.value > 0 ? (t(), A(e(S), {
        key: 0,
        type: "button",
        text: "",
        size: "small",
        label: d.value ? "Show fewer" : "Show " + R.value + " more",
        "aria-label": (d.value ? "Show fewer " : "Show " + R.value + " more ") + (i.field?.title ?? "values"),
        "aria-expanded": d.value,
        onClick: x[0] || (x[0] = (E) => d.value = !d.value)
      }, null, 8, ["label", "aria-label", "aria-expanded"])) : v("", !0)
    ])) : (t(), o("span", it, g(w(Array.isArray(i.value) ? void 0 : i.value)), 1));
  }
}), lt = {
  key: 0,
  class: "kanban-issue-form-actions"
}, nt = {
  key: 1,
  class: "kanban-rich-field"
}, st = ["aria-disabled"], ot = {
  key: 2,
  class: "kanban-rich-empty"
}, ut = ["aria-label", "title", "aria-disabled"], rt = ["aria-label", "aria-disabled"], dt = ["id"], ct = ["id"], Pe = /* @__PURE__ */ Re({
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
    const d = i, c = T, R = O(), w = O(), y = O(), x = Oe(), E = P(() => Array.isArray(d.value) && d.value.length > 4), C = P(() => Ma.includes(d.field.code)), D = P(() => typeof d.value == "string" ? d.value : "");
    let f = !1;
    ge(() => d.editing, async ($) => {
      await ze(), $ ? y.value?.focus() : f && w.value?.focus({ preventScroll: !0 }), f = !1;
    });
    function U($) {
      $.relatedTarget instanceof Node && R.value?.contains($.relatedTarget) || ze(() => {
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
          !d.editing || R.value?.querySelector('[aria-expanded="true"]') || (f = !0, c("commit"));
        }));
      }
    }
    return ($, L) => i.editing ? (t(), o("div", {
      key: 0,
      ref_key: "editor",
      ref: R,
      class: "kanban-inline-editor",
      onFocusout: U,
      onKeydownCapture: X
    }, [
      k(sa, {
        ref_key: "control",
        ref: y,
        field: i.field,
        "model-value": i.value,
        board: i.board,
        work: i.work,
        inline: "",
        disabled: i.saving,
        "onUpdate:modelValue": L[0] || (L[0] = (m) => c("input", m))
      }, null, 8, ["field", "model-value", "board", "work", "disabled"]),
      C.value ? (t(), o("div", lt, [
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
    ], 544)) : C.value && i.heading === void 0 ? (t(), o("div", nt, [
      D.value ? (t(), A(oa, {
        key: 0,
        source: D.value,
        collapsible: i.field.code === "description"
      }, null, 8, ["source", "collapsible"])) : i.editable ? (t(), o("button", {
        key: 1,
        type: "button",
        class: "kanban-rich-empty kx-focus-outline",
        "aria-disabled": i.saving || void 0,
        onClick: L[3] || (L[3] = (m) => !i.saving && c("edit"))
      }, "Add " + g(i.field.title.toLowerCase()) + "…", 9, st)) : (t(), o("p", ot, "No " + g(i.field.title.toLowerCase()) + ".", 1)),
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
      ], 8, ut)) : v("", !0)
    ])) : (t(), A(Sa(i.heading !== void 0 ? "h2" : "div"), {
      key: 2,
      class: ia({ "kanban-issue-title kx-title": i.heading !== void 0 }),
      "aria-labelledby": i.heading !== void 0 ? e(x) : void 0
    }, {
      default: ee(() => [
        i.editable && E.value ? (t(), A(pe, {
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
          }, g(i.heading), 9, dt)) : E.value ? (t(), A(e(re), {
            key: 1,
            icon: "tabler:pencil",
            "aria-hidden": "true"
          })) : (t(), A(pe, {
            key: 2,
            field: i.field,
            value: i.value,
            name: i.name
          }, null, 8, ["field", "value", "name"]))
        ], 8, rt)) : i.heading !== void 0 ? (t(), o("span", {
          key: 2,
          id: e(x),
          dir: "auto"
        }, g(i.heading), 9, ct)) : (t(), A(pe, {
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
async function vt() {
  const { data: i } = await et.get("/api/v1/user/me");
  return i.user?.id;
}
function ua() {
  const i = Se ?? vt();
  return Se = i, i.catch(() => {
    Se === i && (Se = void 0);
  }), i;
}
const mt = {
  class: "issue-streams",
  "aria-label": "Issue activity"
}, ft = ["id"], bt = {
  class: "issue-activity-filter",
  role: "group",
  "aria-label": "Show activity"
}, yt = {
  key: 1,
  role: "status",
  class: "kanban-issue-pending"
}, kt = {
  key: 2,
  role: "alert"
}, pt = {
  key: 3,
  role: "alert"
}, gt = {
  key: 4,
  class: "kanban-rich-empty"
}, ht = {
  key: 5,
  class: "issue-timeline"
}, wt = { class: "issue-comment-card" }, xt = { class: "issue-comment-head" }, $t = ["datetime", "title"], Ct = ["title"], Pt = {
  key: 1,
  class: "issue-comment-actions"
}, St = {
  key: 0,
  class: "kx-notice issue-comment-confirm",
  role: "alert"
}, zt = { class: "issue-event-text" }, It = ["datetime", "title"], At = ["id"], Rt = {
  key: 0,
  role: "status"
}, Et = {
  key: 1,
  role: "alert"
}, qt = { key: 2 }, Dt = {
  key: 3,
  class: "issue-stream-list"
}, Lt = ["href", "onClick"], Mt = {
  key: 5,
  role: "status"
}, Nt = {
  key: 6,
  role: "alert"
}, Kt = { key: 7 }, Ot = {
  key: 8,
  class: "issue-stream-list"
}, Tt = ["href", "aria-label", "onClick"], Bt = { key: 1 }, Ft = /* @__PURE__ */ Re({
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
    const d = i, c = T, R = Oe(), w = [{ value: "activity", label: "Activity" }, { value: "relationships", label: "Relationships" }], y = O("activity"), x = O(""), E = se([]), C = O("all"), D = O(), f = O(), U = O(""), X = se([]), $ = O(Date.now());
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
    }, (s) => s.seq + ":" + s.n, m), M = $e((s) => Oa(d.work, d.board, {
      where: { field: "parent", op: "eq", value: d.item.id },
      order: [{ field: "rank", dir: "asc" }],
      limit: Ye,
      after: s
    }), (s) => s.id, m), K = $e(async (s) => {
      const n = await d.work.boardRead(d.board, "list_links", { ...L(), after: s });
      return { rows: n.links, after: n.after };
    }, (s) => JSON.stringify([s.type, s.source, s.target]), m), W = na(() => [
      ...h.rows.value.map((s) => s.author),
      ...q.rows.value.map((s) => s.actor)
    ]), ie = P(() => K.rows.value.map((s) => {
      const n = "item" in s.source && s.source.board === d.board && s.source.item === d.item.id, l = d.schema.relation_types.find((I) => I.id === s.type);
      return { label: (n ? l?.outward : l?.inward) ?? s.type, peer: n ? s.target : s.source };
    }));
    function Y(s, n = !1) {
      y.value = s;
      const l = (I) => {
        (n || !I.loaded.value && !I.pending.value) && I.load();
      };
      s === "activity" && (l(h), l(q)), s === "relationships" && (l(M), l(K));
    }
    ge(() => d.item.id, () => {
      for (const s of [h, q, M, K]) s.reset();
      x.value = "", E.value = [], f.value = void 0, Y("activity");
    }, { immediate: !0 }), ge(() => d.sequence, () => {
      $.value = Date.now(), Y(y.value, !0);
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
        for (const n of q.rows.value)
          n.kind.startsWith("comment") || s.push({ kind: "history", at: n.at, key: "h" + n.seq + ":" + n.n, entry: n });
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
    function ye(s) {
      return s.kind === "state" ? "Changed status" : s.field ? "Changed " + (d.schema.fields.find((n) => n.code === s.field)?.title ?? s.field) : s.kind === "approval.recorded" ? "Recorded an approval" : s.kind === "created" ? "Created the issue" : s.kind.replace(/[._]/g, " ");
    }
    return (s, n) => (t(), o("section", mt, [
      k(Na, {
        value: y.value,
        label: "Issue sections",
        items: w.map((l) => ({ ...l, controls: e(R) + "-" + l.value })),
        "onUpdate:value": Y
      }, null, 8, ["value", "items"]),
      y.value === "activity" ? (t(), o("div", {
        key: 0,
        id: e(R) + "-activity",
        role: "tabpanel",
        "aria-label": "Activity",
        class: "issue-activity"
      }, [
        b("div", bt, [
          (t(), o(H, null, te(["all", "comments", "history"], (l) => k(e(S), {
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
        C.value !== "comments" && e(q).after.value ? (t(), A(e(S), {
          key: 0,
          text: "",
          size: "small",
          label: "Show earlier activity",
          loading: e(q).pending.value,
          onClick: n[0] || (n[0] = (l) => e(q).load(!0))
        }, null, 8, ["loading"])) : v("", !0),
        e(h).pending.value && !e(h).loaded.value || e(q).pending.value && !e(q).loaded.value ? (t(), o("p", yt, "Loading activity…")) : v("", !0),
        e(h).error.value ? (t(), o("div", kt, [
          ae(g(e(oe)(e(h).error.value).message) + " ", 1),
          k(e(S), {
            text: "",
            size: "small",
            label: "Retry comments",
            onClick: n[1] || (n[1] = (l) => e(h).retry())
          })
        ])) : v("", !0),
        e(q).error.value ? (t(), o("div", pt, [
          ae(g(e(oe)(e(q).error.value).message) + " ", 1),
          k(e(S), {
            text: "",
            size: "small",
            label: "Retry history",
            onClick: n[2] || (n[2] = (l) => e(q).retry())
          })
        ])) : e(h).loaded.value && e(q).loaded.value && !F.value.length ? (t(), o("p", gt, g(C.value === "history" ? "No history yet." : "No comments yet."), 1)) : v("", !0),
        F.value.length ? (t(), o("ol", ht, [
          (t(!0), o(H, null, te(F.value, (l) => (t(), o("li", {
            key: l.key,
            class: ia(l.kind === "comment" ? "issue-comment-entry" : "issue-event-entry")
          }, [
            l.kind === "comment" ? (t(), o(H, { key: 0 }, [
              k(Ka, {
                id: l.comment.author,
                name: e(W)(l.comment.author)
              }, null, 8, ["id", "name"]),
              b("div", wt, [
                b("div", xt, [
                  b("strong", null, g(e(W)(l.comment.author) ?? "Person unavailable"), 1),
                  b("time", {
                    datetime: l.comment.created_at,
                    title: e(De)(l.comment.created_at)
                  }, g(e(Ce)(l.comment.created_at, $.value)), 9, $t),
                  l.comment.edited_at ? (t(), o("span", {
                    key: 0,
                    class: "issue-comment-edited",
                    title: "Edited " + e(De)(l.comment.edited_at)
                  }, "edited", 8, Ct)) : v("", !0),
                  i.writable && D.value === l.comment.author && f.value !== l.comment.id ? (t(), o("span", Pt, [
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
                de.value === l.comment.id ? (t(), o("div", St, [
                  n[16] || (n[16] = b("span", null, "Delete this comment?", -1)),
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
                f.value === l.comment.id ? (t(), A(ta, {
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
                }, 1032, ["modelValue", "mentions", "disabled", "onSubmit"])) : (t(), A(oa, {
                  key: 2,
                  source: l.comment.body
                }, null, 8, ["source"]))
              ])
            ], 64)) : (t(), o(H, { key: 1 }, [
              n[18] || (n[18] = b("span", {
                class: "issue-event-dot",
                "aria-hidden": "true"
              }, null, -1)),
              b("span", zt, [
                b("strong", null, g(e(W)(l.entry.actor) ?? "Person unavailable"), 1),
                ae(" " + g(ye(l.entry).charAt(0).toLowerCase() + ye(l.entry).slice(1)) + " ", 1),
                l.entry.kind !== "created" && (l.entry.before != null || l.entry.after != null) ? (t(), o(H, { key: 0 }, [
                  k(pe, {
                    value: l.entry.before,
                    name: e(W)
                  }, null, 8, ["value", "name"]),
                  n[17] || (n[17] = b("span", { "aria-label": "changed to" }, "→", -1)),
                  k(pe, {
                    value: l.entry.after,
                    name: e(W)
                  }, null, 8, ["value", "name"])
                ], 64)) : v("", !0),
                b("time", {
                  datetime: l.entry.at,
                  title: e(De)(l.entry.at)
                }, g(e(Ce)(l.entry.at, $.value)), 9, It)
              ])
            ], 64))
          ], 2))), 128))
        ])) : v("", !0),
        C.value !== "history" && e(h).after.value ? (t(), A(e(S), {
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
      ], 8, ft)) : y.value === "relationships" ? (t(), o("div", {
        key: 1,
        id: e(R) + "-relationships",
        role: "tabpanel",
        "aria-label": "Relationships"
      }, [
        n[19] || (n[19] = b("h3", null, "Child issues", -1)),
        e(M).pending.value && !e(M).loaded.value ? (t(), o("p", Rt, "Loading child issues…")) : v("", !0),
        e(M).error.value ? (t(), o("div", Et, [
          ae(g(e(oe)(e(M).error.value).message) + " ", 1),
          k(e(S), {
            text: "",
            size: "small",
            label: "Retry child issues",
            onClick: n[12] || (n[12] = (l) => e(M).retry())
          })
        ])) : e(M).loaded.value && !e(M).rows.value.length ? (t(), o("p", qt, "No child issues.")) : v("", !0),
        e(M).rows.value.length ? (t(), o("ul", Dt, [
          (t(!0), o(H, null, te(e(M).rows.value, (l) => (t(), o("li", {
            key: l.id
          }, [
            b("a", {
              class: "kanban-issue-link",
              href: e(Ne) + "/" + e(Ke)(i.board, l.id),
              onClick: (I) => Q(I, l.id)
            }, g(l.key) + " · " + g(e(Ie)(l)), 9, Lt),
            b("small", null, g(e(Ae)(i.schema, l)), 1)
          ]))), 128))
        ])) : v("", !0),
        e(M).after.value ? (t(), A(e(S), {
          key: 4,
          text: "",
          label: "Load more children",
          size: "small",
          loading: e(M).pending.value,
          onClick: n[13] || (n[13] = (l) => e(M).load(!0))
        }, null, 8, ["loading"])) : v("", !0),
        n[20] || (n[20] = b("h3", null, "Linked issues", -1)),
        e(K).pending.value && !e(K).loaded.value ? (t(), o("p", Mt, "Loading links…")) : v("", !0),
        e(K).error.value ? (t(), o("div", Nt, [
          ae(g(e(oe)(e(K).error.value).message) + " ", 1),
          k(e(S), {
            text: "",
            size: "small",
            label: "Retry links",
            onClick: n[14] || (n[14] = (l) => e(K).retry())
          })
        ])) : e(K).loaded.value && !ie.value.length ? (t(), o("p", Kt, "No linked issues.")) : v("", !0),
        ie.value.length ? (t(), o("ul", Ot, [
          (t(!0), o(H, null, te(ie.value, (l, I) => (t(), o("li", { key: I }, [
            ae(g(l.label) + " ", 1),
            "item" in l.peer ? (t(), o("a", {
              key: 0,
              class: "kanban-issue-link",
              href: e(Ne) + "/" + e(Ke)(l.peer.board, l.peer.item),
              "aria-label": l.label + ", open linked issue " + (I + 1),
              onClick: (ke) => Q(ke, l.peer.item, l.peer.board)
            }, "Open issue", 8, Tt)) : (t(), o("span", Bt, "Unavailable issue"))
          ]))), 128))
        ])) : v("", !0),
        e(K).after.value ? (t(), A(e(S), {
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
}), be = 320, Le = 760, Vt = 320;
function Ut(i) {
  const T = O(480), d = O(Le), c = P(() => Math.max(be, Math.min(d.value, T.value)));
  let R, w = !1, y = !1, x;
  function E() {
    if (R)
      try {
        localStorage.setItem(R, String(T.value));
      } catch {
      }
  }
  async function C() {
    try {
      const m = await ua();
      if (!m) return;
      if (R = "work-kanban.issue-panel-width." + m, y) E();
      else {
        const h = Number(localStorage.getItem(R));
        Number.isFinite(h) && h >= be && h <= Le && (T.value = h);
      }
    } catch {
    }
  }
  ge(i, (m, h, q) => {
    if (!m) return;
    const M = (W) => {
      d.value = Math.max(be, Math.min(Le, W - Vt));
    }, K = new ResizeObserver(([W]) => M(W.contentRect.width));
    K.observe(m), q(() => K.disconnect()), w || (w = !0, C());
  }, { immediate: !0, flush: "post" });
  function D(m) {
    T.value = Math.max(be, Math.min(d.value, Math.round(m))), y = !0;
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
    x?.id === m.pointerId && (x = void 0, y && E());
  }
  function L(m) {
    const h = (m.shiftKey ? 64 : 16) * f(), q = {
      ArrowLeft: c.value + h,
      ArrowRight: c.value - h,
      Home: be,
      End: d.value
    };
    Object.hasOwn(q, m.key) && (m.preventDefault(), D(q[m.key]), E());
  }
  return { width: c, minimum: be, available: d, start: U, move: X, stop: $, key: L };
}
const jt = ["data-full-page", "role", "aria-labelledby"], Wt = ["aria-controls", "aria-valuemin", "aria-valuemax", "aria-valuenow"], Ht = ["id", "data-scrolled"], Xt = { class: "kx-drawer-h kanban-issue-header" }, Gt = ["id"], Jt = ["title"], Yt = { class: "kanban-issue-header-actions" }, Qt = { class: "kx-drawer-b kanban-issue-body" }, Zt = {
  key: 0,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, _t = {
  key: 0,
  class: "kanban-issue-breadcrumb",
  "aria-label": "Parent issue"
}, ei = ["href", "aria-disabled"], ai = {
  key: 2,
  class: "kanban-issue-pending",
  role: "status"
}, ti = {
  key: 2,
  class: "kanban-issue-title kx-title",
  dir: "auto"
}, ii = {
  key: 3,
  class: "kx-notice error kanban-issue-problem",
  role: "alert"
}, li = { key: 0 }, ni = { class: "kanban-issue-fields" }, si = {
  key: 0,
  class: "kanban-status-anchor"
}, oi = ["data-status-tone"], ui = { class: "kanban-status-options" }, ri = ["id"], di = {
  key: 2,
  class: "kanban-issue-approval"
}, ci = { key: 0 }, vi = { class: "kx-head-sub" }, mi = { class: "kanban-issue-form-actions" }, fi = { class: "kanban-issue-fields" }, bi = { class: "kx-head-sub" }, yi = {
  key: 7,
  class: "kanban-issue-description",
  "aria-label": "Description"
}, ki = { class: "kx-head-sub" }, Ii = /* @__PURE__ */ Re({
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
    const c = i, R = d, w = se(), y = se(), x = O(!1), E = se(), C = se(), D = se(), f = Ut(() => c.surface), U = O(), X = O(!1), $ = O(), L = O(!1);
    function m(a) {
      L.value = a.currentTarget.scrollTop > 0;
    }
    const h = Oe(), q = aa(), M = aa(), K = za(/* @__PURE__ */ new Map()), W = P(() => c.issue ? K.get(c.issue) : void 0), ie = P(() => W.value?.saving ?? !1), Y = P(() => W.value?.command.uncertain ?? !1), B = P(() => ie.value || Y.value), F = P(() => Ta(c.schema)), p = P(() => {
      const a = c.summaryItem;
      if (w.value?.item.id === c.issue) return w.value?.item;
      if (!a || a.id !== c.issue || fe(C.value)) return;
      const { id: r, key: u, type: z, state: G, version: V, parent: J } = a, N = { title: Ba(a) };
      Object.hasOwn(a.values, "assignee") && (N.assignee = Qe(a.values.assignee));
      const _ = Object.fromEntries(Object.keys(N).map((me) => [me, "visible"]));
      return { id: r, key: u, type: z, state: G, version: V, parent: J, values: N, value_states: _ };
    }), le = P(() => F.value.item_types.find((a) => a.id === p.value?.type)), de = P(() => F.value.processes.find((a) => a.id === le.value?.process)), ue = P(() => de.value?.states.find((a) => a.id === p.value?.state)), Q = P(() => p.value ? Fa(F.value, p.value) : []), ye = P(() => Q.value.filter((a) => w.value?.field_edit?.[a.code] === "editable")), s = P(() => Q.value.filter((a) => Va(a) || ue.value?.require?.includes(a.code))), n = P(() => Q.value.filter((a) => !s.value.includes(a))), l = P(() => w.value ? Ua(F.value, w.value) : []), I = P(() => Q.value.find((a) => a.code === "title") ?? Q.value.find((a) => a.code === "name")), ke = P(() => Q.value.find((a) => a.code === "description")), ra = P(() => s.value.filter((a) => !["title", "name", "description"].includes(a.code))), Z = se(), ne = P(() => c.board.access.write && w.value?.access.write === !0), da = P(() => c.summaryAssignee && Qe(c.summaryItem?.values.assignee));
    function Te(a) {
      const r = da.value, u = la(a);
      if (r && u?.id === r.id && u.kind === r.kind) return c.summaryAssignee;
    }
    const ca = na(() => [
      ...Q.value.filter((a) => a.type === "principal" || a.form === "principal").map((a) => p.value?.values[a.code]),
      ...p.value?.gate?.approvals.map((a) => a.principal) ?? []
    ].filter((a) => !Te(a))), va = (a) => Te(a) ?? ca(a), j = O(), ma = P(() => F.value.fields.filter((a) => j.value?.fields.includes(a.code))), fa = P(() => c.plannedMove?.operations.find((a) => a.op === "transition"));
    function Be() {
      w.value = void 0, y.value = void 0, j.value = void 0, Z.value = void 0;
    }
    function Fe(a) {
      fe(a) && (q(), M(), Be(), x.value = !1, C.value = a, R("denied", a));
    }
    async function Ve(a) {
      const r = M();
      if (E.value = void 0, y.value = void 0, !!a)
        try {
          const u = await ea(c.work, c.board.board_id, a);
          r() && (y.value = u.item);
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
        w.value = _, !_.access.write && !Y.value && (j.value = void 0, Z.value = void 0), (a === void 0 || y.value?.id !== _.item.parent) && Ve(_.item.parent);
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
    function ba(a) {
      q(), M(), U.value?.hide(), Be(), x.value = !1, E.value = void 0, C.value = void 0, D.value = W.value?.problem, a && (ce(c.sequence, !0), ze(() => {
        $.value?.focus({ preventScroll: !0 });
        const r = $.value?.parentElement;
        r && (r.scrollTop = 0);
      }));
    }
    ge(
      [() => c.issue, () => c.sequence, () => c.board.access.write, () => c.plannedMove],
      ([a, r, u, z], [G, V, J, N]) => {
        a !== G ? ba(a) : a && (r !== V || u !== J || z && z !== N) && ce(r);
      },
      { immediate: !0 }
    ), Ia(() => {
      q(), M();
    });
    function Ue(a, r) {
      B.value || R("open", a, r);
    }
    function ya(a) {
      a.ctrlKey || a.metaKey || a.shiftKey || a.altKey || (a.preventDefault(), y.value && Ue(y.value.id));
    }
    function je() {
      B.value || R("close");
    }
    function ka() {
      $.value?.focus({ preventScroll: !0 }), ce();
    }
    function pa(a) {
      a.defaultPrevented || B.value || (X.value ? U.value?.hide() : j.value ? Ee() : je());
    }
    function ga(a) {
      !p.value || !We(a) || B.value || j.value || Z.value || (Z.value = { field: a.code, item: p.value, value: p.value.values[a.code] }, D.value = void 0);
    }
    function We(a) {
      return ne.value && ye.value.includes(a);
    }
    function he(a) {
      const r = Z.value, u = r?.field === a.code;
      return {
        field: a,
        value: u ? r.value : p.value?.values[a.code],
        editable: We(a),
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
      if (!ye.value.some((u) => u.code === a.field)) return we();
      const r = Ha(a.item.values, { [a.field]: a.value }, [a.field]);
      if (!r.values && !r.clear) return we();
      await ve([{ op: "set", item: a.item.id, expect_version: a.item.version, ...r }], we);
    }
    function Ee() {
      j.value = void 0, D.value = void 0, c.plannedMove && R("moveFinished");
    }
    function He(a) {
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
      const z = p.value.id, G = c.board.board_id, V = W.value ?? {
        command: new Xa((N) => Ya(c.work, G, N)),
        saving: !1,
        success: r
      };
      K.set(z, { ...V, saving: !0 }), D.value = void 0;
      let J;
      try {
        const N = await V.command.submit({ ops: a }), _ = N.seq ?? N.as_of;
        return c.issue === z && (V.success?.(), await ce(_, !1, N.token)), R("changed", _, !1, N.token), !0;
      } catch (N) {
        return J = N, c.issue === z && (D.value = N, fe(N) && (w.value && (w.value = { ...w.value, access: { ...w.value.access, write: !1 }, field_edit: void 0 }), await ce())), fe(N) && R("denied", N), !1;
      } finally {
        V.command.uncertain ? K.set(z, { ...V, saving: !1, problem: J }) : K.delete(z);
      }
    }
    async function Ca() {
      Y.value && await ve([], void 0, !0);
    }
    function Xe(a, r) {
      if (!w.value || !ne.value || B.value) return;
      const u = Ga(F.value, w.value, a.id, a.region);
      if (!u) return;
      const z = w.value.item, [G, ...V] = r ?? [{ op: "transition", item: z.id, transition: a.id, region: a.region }], J = [{ ...G, expect_version: z.version }, ...V];
      !u.length && !r ? ve(J) : j.value = { fields: u.map((N) => N.code), values: {}, operations: J };
    }
    function Pa() {
      const a = j.value;
      if (!a || !ne.value || B.value || a.fields.some((z) => !Ja(a.values[z]))) return;
      const [r, ...u] = a.operations;
      ve([{ ...r, values: a.values }, ...u], Ee);
    }
    return (a, r) => i.issue ? (t(), o("aside", {
      key: 0,
      class: "kx-drawer kanban-issue-drawer",
      "data-full-page": i.fullPage || void 0,
      style: Ra({ "--kanban-issue-width": e(f).width.value + "px" }),
      role: i.fullPage ? "region" : "dialog",
      "aria-labelledby": e(h) + "-identity",
      onKeydown: Aa(pa, ["esc"])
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
      b("div", {
        id: e(h) + "-panel",
        class: "kanban-issue-scroll",
        "data-scrolled": L.value || void 0,
        onScrollPassive: m
      }, [
        b("header", Xt, [
          p.value ? (t(), A(ja, {
            key: 0,
            type: p.value.type,
            label: le.value?.title
          }, null, 8, ["type", "label"])) : v("", !0),
          b("div", {
            id: e(h) + "-identity",
            ref_key: "header",
            ref: $,
            class: "kx-drawer-title kx-focus-outline kanban-issue-identity",
            tabindex: "-1"
          }, [
            b("span", null, g(p.value?.key ?? "Issue details"), 1)
          ], 8, Gt),
          le.value ? (t(), o("span", {
            key: 1,
            class: "kanban-issue-kind kx-head-sub",
            title: le.value.title
          }, g(le.value.title), 9, Jt)) : v("", !0),
          b("div", Yt, [
            p.value ? (t(), A(e(S), {
              key: 0,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": i.fullPage ? "Open side panel" : "Open full page",
              title: i.fullPage ? "Open side panel" : "Open full page",
              disabled: B.value,
              onClick: r[6] || (r[6] = (u) => R("fullPage", !i.fullPage))
            }, {
              icon: ee(() => [
                k(e(re), {
                  icon: i.fullPage ? "tabler:layout-sidebar-right" : "tabler:maximize",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : v("", !0),
            p.value ? (t(), A(e(S), {
              key: 1,
              type: "button",
              severity: "secondary",
              text: "",
              class: "kanban-icon-action",
              "aria-label": "Copy link",
              title: i.copyStatus || "Copy link",
              onClick: r[7] || (r[7] = (u) => R("copy"))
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
        b("div", Qt, [
          C.value ? (t(), o("div", Zt, [
            ae(g(e(oe)(C.value, F.value).message) + " ", 1),
            k(e(S), {
              type: "button",
              text: "",
              size: "small",
              label: "Retry issue",
              onClick: ka
            })
          ])) : v("", !0),
          x.value && !p.value ? (t(), A(Ze, {
            key: 1,
            variant: "issue",
            label: "Loading issue…"
          })) : v("", !0),
          p.value ? (t(), o(H, { key: 2 }, [
            p.value.parent ? (t(), o("nav", _t, [
              k(e(re), {
                icon: "tabler:hierarchy-2",
                "aria-hidden": "true"
              }),
              y.value ? (t(), o("a", {
                key: 0,
                class: "kanban-issue-link",
                href: e(Ne) + "/" + e(Ke)(i.board.board_id, y.value.id),
                "aria-disabled": B.value || void 0,
                onClick: ya
              }, g(y.value.key) + " · " + g(e(Ie)(y.value)), 9, ei)) : E.value ? (t(), o(H, { key: 1 }, [
                r[12] || (r[12] = b("span", null, "Parent issue could not be loaded.", -1)),
                k(e(S), {
                  type: "button",
                  text: "",
                  size: "small",
                  label: "Retry parent",
                  onClick: r[8] || (r[8] = (u) => Ve(p.value.parent))
                })
              ], 64)) : (t(), o("span", ai, "Loading parent issue…"))
            ])) : v("", !0),
            I.value ? (t(), A(Pe, qe({ key: 1 }, he(I.value), {
              heading: e(Ie)(p.value)
            }), null, 16, ["heading"])) : (t(), o("h2", ti, g(e(Ie)(p.value)), 1)),
            D.value ? (t(), o("div", ii, [
              ae(g(e(oe)(D.value, F.value).message) + " ", 1),
              e(oe)(D.value, F.value).code ? (t(), o("small", li, g(e(oe)(D.value, F.value).code), 1)) : v("", !0),
              Y.value ? (t(), A(e(S), {
                key: 1,
                type: "button",
                text: "",
                size: "small",
                label: "Retry change",
                loading: ie.value,
                onClick: Ca
              }, null, 8, ["loading"])) : v("", !0)
            ])) : v("", !0),
            b("dl", ni, [
              b("div", null, [
                r[13] || (r[13] = b("dt", { class: "kx-head-sub" }, "Status", -1)),
                b("dd", null, [
                  ne.value && (l.value.length || p.value.gate?.can_approve) ? (t(), o("div", si, [
                    k(e(S), {
                      type: "button",
                      size: "small",
                      severity: "secondary",
                      class: "kanban-status-trigger",
                      "aria-label": "Status: " + e(Ae)(F.value, p.value),
                      "aria-haspopup": "dialog",
                      "aria-expanded": X.value,
                      disabled: B.value || !!j.value,
                      onClick: r[9] || (r[9] = Me((u) => U.value?.toggle(u), ["stop"]))
                    }, {
                      default: ee(() => [
                        b("span", {
                          class: "kanban-column-signal",
                          "data-status-tone": e(_e)(ue.value),
                          "aria-hidden": "true"
                        }, null, 8, oi),
                        b("span", null, g(e(Ae)(F.value, p.value)), 1),
                        k(e(re), {
                          icon: "tabler:chevron-down",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "aria-expanded", "disabled"]),
                    k(e(Qa), {
                      ref_key: "statusPopover",
                      ref: U,
                      "append-to": "self",
                      "aria-label": "Change status",
                      pt: { root: { class: "kanban-status-popover" } },
                      onShow: r[10] || (r[10] = (u) => X.value = !0),
                      onHide: r[11] || (r[11] = (u) => X.value = !1)
                    }, {
                      default: ee(() => [
                        b("ul", ui, [
                          (t(!0), o(H, null, te(l.value, ({ edge: u, reason: z }, G) => (t(), o("li", {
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
                              "aria-describedby": z ? He(u) : void 0,
                              onClick: (V) => !z && xa(u)
                            }, null, 8, ["label", "autofocus", "aria-disabled", "aria-describedby", "onClick"]),
                            z ? (t(), o("small", {
                              key: 0,
                              id: He(u)
                            }, g(z), 9, ri)) : v("", !0)
                          ]))), 128))
                        ]),
                        p.value.gate?.can_approve ? (t(), A(e(S), {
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
                  ])) : (t(), A(Za, {
                    key: 1,
                    label: e(Ae)(F.value, p.value),
                    tone: e(_e)(ue.value)
                  }, null, 8, ["label", "tone"])),
                  p.value.gate ? (t(), o("small", di, [
                    ae(g(p.value.gate.approvals.filter((u) => u.decision === "approve").length) + " approvals", 1),
                    ue.value?.release_when?.approvals ? (t(), o("span", ci, " of " + g(ue.value.release_when.approvals.min) + " required", 1)) : v("", !0)
                  ])) : v("", !0)
                ])
              ]),
              (t(!0), o(H, null, te(ra.value, (u) => (t(), o("div", {
                key: u.code
              }, [
                b("dt", vi, g(u.title), 1),
                b("dd", null, [
                  k(Pe, qe({ ref_for: !0 }, he(u)), null, 16)
                ])
              ]))), 128))
            ]),
            x.value && !w.value ? (t(), A(Ze, {
              key: 4,
              variant: "issue",
              label: "Loading issue details…"
            })) : v("", !0),
            j.value ? (t(), o("form", {
              key: 5,
              class: "kanban-issue-edit",
              onSubmit: Me(Pa, ["prevent"])
            }, [
              r[14] || (r[14] = b("h3", null, "Confirm status change", -1)),
              (t(!0), o(H, null, te(ma.value, (u) => (t(), A(sa, {
                key: u.code,
                modelValue: j.value.values[u.code],
                "onUpdate:modelValue": (z) => j.value.values[u.code] = z,
                field: u,
                work: i.work,
                board: i.board.board_id,
                required: "",
                disabled: B.value || !ne.value
              }, null, 8, ["modelValue", "onUpdate:modelValue", "field", "work", "board", "disabled"]))), 128)),
              b("div", mi, [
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
            n.value.length ? (t(), A(La, {
              key: 6,
              label: "More fields"
            }, {
              default: ee(() => [
                b("dl", fi, [
                  (t(!0), o(H, null, te(n.value, (u) => (t(), o("div", {
                    key: u.code
                  }, [
                    b("dt", bi, g(u.title), 1),
                    b("dd", null, [
                      k(Pe, qe({ ref_for: !0 }, he(u)), null, 16)
                    ])
                  ]))), 128))
                ])
              ]),
              _: 1
            })) : v("", !0),
            ke.value ? (t(), o("section", yi, [
              b("h3", ki, g(ke.value.title), 1),
              k(Pe, Ea(qa(he(ke.value))), null, 16)
            ])) : v("", !0),
            w.value ? (t(), A(Ft, {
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
      ], 40, Ht)
    ], 44, jt)) : v("", !0);
  }
});
export {
  Ii as default
};
//# sourceMappingURL=IssueDrawer-D3fSrQMs.js.map
