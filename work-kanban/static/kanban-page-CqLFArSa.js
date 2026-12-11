import { u as fn, a as zn, b as Nn, P as Vn } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as ze, openBlock as m, createElementBlock as P, createElementVNode as ee, createVNode as K, unref as r, toDisplayString as he, renderSlot as It, createTextVNode as Qe, createCommentVNode as H, createBlock as Q, createSlots as vn, withCtx as Pe, normalizeClass as Ye, shallowRef as de, ref as V, onScopeDispose as tt, shallowReactive as jn, watch as ue, inject as Wn, provide as Dn, resolveDynamicComponent as bn, Fragment as $e, renderList as Ve, computed as Z, onErrorCaptured as Un, mergeProps as mn, h as jt, nextTick as He, useId as Lt, onMounted as Hn, Teleport as Et, normalizeStyle as lt, isMemoSame as Kn, withDirectives as ft, vShow as ht, withModifiers as dt, defineAsyncComponent as at, onDeactivated as Jn, onActivated as Gn, KeepAlive as _t } from "vue";
import { api as pn, on as Wt, loadByTagName as hn } from "@wippy-fe/proxy";
import { Icon as Ee } from "@iconify/vue";
import Le from "primevue/button";
import kt from "primevue/select";
import nt from "primevue/skeleton";
import Yn from "primevue/menu";
import Xn from "primevue/popover";
import Zn from "primevue/tab";
import Qn from "primevue/tablist";
import ea from "primevue/tabs";
const ta = { class: "kx-empty" }, na = { class: "kx-empty-ico" }, aa = { class: "kx-empty-title" }, ia = {
  key: 0,
  class: "kx-empty-sub"
}, Tt = /* @__PURE__ */ ze({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, a) => (m(), P("div", ta, [
      ee("div", na, [
        K(r(Ee), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      ee("div", aa, he(e.title), 1),
      e.hint || t.$slots.hint ? (m(), P("p", ia, [
        It(t.$slots, "hint", {}, () => [
          Qe(he(e.hint), 1)
        ])
      ])) : H("", !0),
      e.cta ? (m(), Q(r(Le), {
        key: 1,
        label: e.cta,
        onClick: a[0] || (a[0] = (n) => t.$emit("cta"))
      }, vn({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Pe(({ class: n }) => [
            K(r(Ee), {
              icon: e.ctaIcon,
              class: Ye(n),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : H("", !0)
    ]));
  }
}), ut = "/api/v1/work", oa = "kickside.work.kanban:pack", sa = "kickside.work.kanban:board_app";
class De extends Error {
  constructor(t, a) {
    super(a === 403 ? "You do not have access to do that." : a === 404 ? "That board or issue is no longer available." : a ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again."), this.status = a, this.name = "WorkError", this.code = t?.code ?? t?.details?.code ?? t?.kind, this.retryable = t?.retryable ?? t?.details?.retryable ?? (a === void 0 || a >= 500);
  }
  code;
  retryable;
}
function ot(e) {
  return e instanceof De && [401, 403, 404].includes(e.status ?? 0);
}
function Fo(e, t, a, n) {
  const o = t.trim();
  return {
    title: e.trim(),
    pack: oa,
    version: a,
    starter: !1,
    idempotency_key: n,
    ...o ? { declaration: { key_prefix: o } } : {}
  };
}
function ra(e) {
  async function t(n, o, i) {
    let c;
    try {
      c = await e(i === void 0 ? { method: n, url: o } : { method: n, url: o, data: i });
    } catch (f) {
      const v = f?.response;
      throw new De(v?.data, v?.status);
    }
    const u = c.data;
    if (u?.success !== !0 || u.data === void 0) throw new De(u, 200);
    return u.data;
  }
  function a(n, o, i = {}) {
    return t("post", `${ut}/boards/${encodeURIComponent(n)}/${o}`, i);
  }
  return {
    boards(n) {
      const o = `ui_app=${encodeURIComponent(sa)}&include_counts=false&limit=50`, i = n === void 0 ? "" : "&after=" + encodeURIComponent(n);
      return t("get", `${ut}/boards?${o}${i}`);
    },
    packs: () => t("get", `${ut}/packs`),
    createBoard: (n) => t("post", `${ut}/boards`, n),
    schema: (n) => a(n, "get_schema", { include_extensions: !0 }),
    boardRead: a,
    runView: (n, o) => t("post", `${ut}/views/${encodeURIComponent(n)}/run`, o)
  };
}
const Dt = {
  board_creation_denied: "Creating a board requires Work administration.",
  key_prefix_taken: "That key prefix is in use. Choose another prefix.",
  gate_release_required: "This issue stays in review until the required approvals and conditions are met.",
  conflict: "This issue changed while you were working. Review the latest version and try again.",
  version_conflict: "This issue changed while you were working. Review the latest version and try again.",
  when_failed: "This issue does not meet the conditions for that move.",
  permission_denied: "You do not have permission to make this change.",
  not_found: "That work item is no longer available.",
  plugin_projection_gap: "Work is updating this view. Try refreshing in a moment."
};
function st(e) {
  const t = e instanceof De ? e.code : void 0, a = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
  return {
    message: (a && Object.hasOwn(Dt, a) ? Dt[a] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: a
  };
}
function Ft() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
function it(e) {
  if (Array.isArray(e)) return e;
  if (e === void 0 || Object.keys(e).length === 0) return [];
  throw new Error("Work returned an invalid collection.");
}
function zo(e, t, a) {
  const n = de([]), o = de(), i = de(), c = V(!1), u = V(!1), f = V(!1), v = Ft();
  let s = !1;
  function I() {
    v(), n.value = [], o.value = void 0, i.value = void 0, c.value = !1, u.value = !1, f.value = !1;
  }
  async function T(L = !1) {
    const G = L ? o.value : void 0;
    if (L && (f.value || G === void 0)) return;
    const B = v();
    s = L, f.value = !0, i.value = void 0;
    try {
      const $ = await e(G);
      if (!B()) return;
      const p = new Map((L ? n.value : []).map((j) => [t(j), j]));
      for (const j of it($.rows)) p.set(t(j), j);
      n.value = Array.from(p.values()), o.value = $.after, u.value = $.incomplete === !0, c.value = !0;
    } catch ($) {
      if (!B()) return;
      ot($) && (n.value = [], o.value = void 0, c.value = !1, u.value = !1, a?.($)), i.value = $;
    } finally {
      B() && (f.value = !1);
    }
  }
  return tt(I), { rows: n, after: o, error: i, pending: f, loaded: c, incomplete: u, reset: I, load: T, retry: () => T(s) };
}
const No = 20, Vo = ["description", "acceptance_criteria"], gn = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function jo(e) {
  return e.compiled;
}
function la(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function Wo(e, t) {
  const a = e.processes.find((o) => o.id === e.item_types.find((i) => i.id === t.type)?.process), n = (o) => a?.states.find((i) => i.id === o)?.name ?? o.replaceAll("_", " ");
  return typeof t.state == "string" ? n(t.state) : Object.values(t.state).map(n).join(", ");
}
function ua(e, t, a = []) {
  const n = new Map(e.fields.map((i) => [i.code, i])), o = /* @__PURE__ */ new Set([...a, ...gn, ...t?.fields ?? []]);
  return Array.from(o).flatMap((i) => {
    const c = n.get(i);
    return c && t?.fields.includes(i) ? [c] : [];
  });
}
function Do(e, t) {
  const a = e.item_types.find((i) => i.id === t.type), o = e.processes.find((i) => i.id === a?.process)?.states.find((i) => i.id === t.state)?.require;
  return ua(e, a, o).filter((i) => Object.hasOwn(t.value_states, i.code));
}
function Uo(e) {
  return gn.includes(e.code);
}
function qt(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function Ho(e, t, a, n) {
  const o = t.access.write && it(t.transitions).find((v) => v.id === a && v.region === n);
  if (!o) return;
  const i = e.item_types.find((v) => v.id === t.item.type), u = e.processes.find((v) => v.id === i?.process)?.states.find((v) => v.id === o.to), f = new Set([...it(o.require), ...u?.require ?? []].filter((v) => !qt(t.item.values[v])));
  return e.fields.filter((v) => f.has(v.code) && t.field_edit?.[v.code] !== "field_denied" && (t.field_edit?.[v.code] === "editable" || v.transition_only));
}
function ca(e, t) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const a = e.when;
  if (a?.rel === "blocks" && a.dir === "inward" && a.where?.field === "category" && a.where.op === "nin" && a.where.value?.length === 2 && a.where.value.includes("completed") && a.where.value.includes("canceled")) {
    if (a.q === "some") return "Link an open blocker to use this transition.";
    if (a.q === "none") return "Resolve or remove open blockers before using this transition.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function Ko(e, t) {
  if (!t.access.write) return [];
  const { type: a, state: n } = t.item, o = e.processes.find((s) => s.id === e.item_types.find((I) => I.id === a)?.process), i = it(o?.transitions), c = it(t.transitions).filter((s) => !i.some((I) => I.id === s.id && I.preparer)), u = c.map((s) => ({ edge: s }));
  if (!o) return u;
  const f = new Set(o.states.flatMap(({ run: s }) => [s?.on_pass, s?.on_fail, s?.on_cancel, s?.on_exhausted])), v = typeof n == "string" ? [[void 0, n]] : Object.entries(n);
  for (const [s, I] of v) {
    const T = o.states.find((L) => L.id === I)?.kind;
    for (const L of i)
      L.preparer || L.people === !1 || L.people !== !0 && (L.auto || f.has(L.id)) || !L.any && !it(L.from).includes(I) || c.some((B) => B.id === L.id && B.region === s) || u.push({ edge: { ...L, region: s }, reason: ca(L, T) });
  }
  return u;
}
function Jo(e, t, a) {
  const n = {}, o = [];
  for (const i of a) {
    const c = t[i];
    JSON.stringify(c) !== JSON.stringify(e[i]) && (qt(c) ? n[i] = c : qt(e[i]) && o.push(i));
  }
  return { ...Object.keys(n).length ? { values: n } : {}, ...o.length ? { clear: o } : {} };
}
function Go(e, t) {
  const a = new Set(t.filter((n) => n.kind === "created").map((n) => n.seq));
  return t.filter((n) => !n.kind.startsWith("comment") && !(n.field && a.has(n.seq))).map((n) => ({ entry: n, field: n.field ? e.fields.find((o) => o.code === n.field) : void 0 }));
}
class yn extends De {
  constructor(t, a) {
    super({ code: t?.code ?? a, retryable: !1 }, 200), this.finding = t;
  }
}
function da(e) {
  const t = e.outcomes.find((a) => a.rolled_back || !["applied", "unchanged"].includes(a.status));
  if (t || !e.applied && !e.outcomes.length) {
    const a = e.outcomes.find((n) => n.findings?.length && !n.rolled_back) ?? t;
    throw new yn(a?.findings?.[0], a?.status);
  }
  return e;
}
const Ut = {
  required_field: "Fill in the required field to continue.",
  field_required: "Fill in the required field to continue.",
  when_failed: "This issue does not meet the conditions for that move.",
  gate_release_required: "Finish the required review before moving this issue.",
  wip_limit: "The destination is at capacity. Move an issue out before trying again.",
  wip_limit_exceeded: "The destination is at capacity. Move an issue out before trying again.",
  item_not_found: "This issue is no longer available.",
  parent_required: "Select a parent issue to continue.",
  parent_type: "Select a parent of an eligible issue type.",
  parent_trashed: "Select a parent that is still on the board.",
  version_mismatch: "This issue changed while you were editing. Review the current issue before saving again."
};
function Yo(e, t) {
  const a = st(e), n = a.code, o = e instanceof yn && t?.fields.find((c) => c.code === e.finding?.field), i = n && Object.hasOwn(Ut, n) ? Ut[n] : a.message;
  return { code: n, message: o ? `${o.title}. ${i}` : i };
}
class Xo {
  constructor(t, a = () => crypto.randomUUID()) {
    this.send = t, this.key = a;
  }
  pending;
  get uncertain() {
    return this.pending !== void 0;
  }
  async submit(t) {
    const a = this.pending ?? Object.freeze({ ...JSON.parse(JSON.stringify(t)), key: this.key() });
    this.pending = a;
    try {
      const n = await this.send(a);
      return this.pending = void 0, n;
    } catch (n) {
      throw n instanceof De && n.retryable || (this.pending = void 0), n;
    }
  }
}
function fa(e) {
  if (e && typeof e == "object" && "kind" in e && "id" in e) return e;
}
function Ht(e) {
  const t = typeof e == "string" ? { kind: "user", id: e } : fa(e);
  if (t?.id && (t.kind === "user" || t.kind === "group")) return { type: t.kind, id: t.id };
}
function va(e) {
  const t = jn(/* @__PURE__ */ new Map()), a = (o) => o.type + ":" + o.id, n = /* @__PURE__ */ new Set();
  return ue(e, async (o) => {
    const i = /* @__PURE__ */ new Map();
    for (const u of o.flatMap((f) => Array.isArray(f) ? f : [f])) {
      const f = Ht(u);
      f && !t.has(a(f)) && !n.has(a(f)) && i.set(a(f), f);
    }
    const c = Array.from(i.keys());
    for (const u of c) n.add(u);
    for (let u = 0; u < c.length; u += 50) {
      const f = c.slice(u, u + 50);
      try {
        const { data: v } = await pn.post("/api/v1/principals/resolve", { refs: f.map((s) => i.get(s)) });
        if (!v?.success || !Array.isArray(v.principals)) continue;
        for (const s of v.principals)
          f.includes(a(s)) && s.label && s.label !== s.id && t.set(a(s), s.label);
      } catch {
      } finally {
        for (const v of f) n.delete(v);
      }
    }
  }, { immediate: !0 }), (o) => {
    const i = Ht(o);
    return i ? t.get(a(i)) : void 0;
  };
}
const kn = Symbol("kanban-markdown");
function ba(e) {
  Dn(kn, e);
}
function Zo() {
  const e = Wn(kn);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function ma(e, t, a, n = !1, o, i) {
  return e.boardRead(t, "get", {
    item: { id: a },
    ...n ? { include: ["transitions"] } : {},
    ...o === void 0 ? {} : { min_seq: o },
    ...i ? { token: i } : {}
  });
}
async function Qo(e, t, a) {
  return pa(await e.boardRead(t, "query", a));
}
function pa(e) {
  if (e.reindexing || e.incomplete) throw new De({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function es(e, t, a) {
  return e.boardRead(t, "apply", { ...a, mode: "atomic" }).then(da);
}
function wn(e) {
  let t, a, n = !1, o = !1, i = !1, c = !1, u = -1 / 0, f;
  function v() {
    c || i || !o || f !== void 0 || (f = setTimeout(async () => {
      f = void 0, o = !1, i = !0, u = Date.now();
      const T = { minSeq: t, revalidate: n, ...a ? { token: a.value } : {} };
      a = void 0, n = !1;
      try {
        await e(T);
      } finally {
        i = !1, v();
      }
    }, Math.max(0, 1e3 - (Date.now() - u))));
  }
  function s(T, L = !1, G) {
    T !== void 0 && (!Number.isSafeInteger(T) || T < 0) || !L && !G && T !== void 0 && t !== void 0 && T <= t || (G && (T ?? 0) >= (a?.seq ?? 0) && (a = { value: G, seq: T ?? 0 }), n ||= L, T !== void 0 && (t = Math.max(t ?? 0, T)), o = !0, v());
  }
  function I() {
    c = !0, clearTimeout(f);
  }
  return { invalidate: s, stop: I };
}
function xn(e, t) {
  const a = () => t.invalidate(void 0, !0), n = Wt("component." + e, a), o = Wt("@reconnect", a);
  return () => {
    n(), o();
  };
}
const ha = {
  key: 1,
  class: "kanban-plugin-state",
  role: "status"
}, ga = {
  key: 2,
  class: "kanban-plugin-state",
  role: "status"
}, ya = /* @__PURE__ */ ze({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = V(), i = V(!1), c = V(!1);
    ue(() => a.placement.tag, async (v, s, I) => {
      let T = !0;
      if (I(() => {
        T = !1;
      }), o.value = void 0, c.value = !1, i.value = !!v, !!v)
        try {
          await hn(v), T && (o.value = v);
        } catch {
          T && (c.value = !0);
        } finally {
          T && (i.value = !1);
        }
    }, { immediate: !0 });
    function u(v) {
      typeof v.detail?.itemId == "string" && v.detail.itemId && n("open", v.detail.itemId);
    }
    function f(v) {
      const s = v.detail?.seq;
      n("changed", typeof s == "number" && Number.isSafeInteger(s) && s >= 0 ? s : void 0);
    }
    return (v, s) => o.value && !c.value ? (m(), Q(bn(o.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: u,
      onBoardChanged: f,
      onError: s[0] || (s[0] = (I) => c.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : i.value ? (m(), P("p", ha, "Loading " + he(e.placement.title) + "…", 1)) : (m(), P("p", ga, he(e.placement.title) + " is temporarily unavailable.", 1));
  }
}), ka = ["data-variant"], wa = { class: "kanban-visually-hidden" }, xa = {
  key: 0,
  class: "kanban-skeleton-board",
  "aria-hidden": "true"
}, Sa = { class: "kanban-column-head" }, Ma = { class: "kanban-skeleton-cards" }, $a = {
  key: 1,
  class: "kanban-skeleton-issue",
  "aria-hidden": "true"
}, Ca = {
  key: 2,
  class: "kanban-skeleton-rows",
  "aria-hidden": "true"
}, Sn = /* @__PURE__ */ ze({
  __name: "KanbanSkeleton",
  props: {
    variant: {},
    label: {},
    compact: { type: Boolean },
    rows: { default: 5 }
  },
  setup(e) {
    return (t, a) => (m(), P("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      ee("span", wa, he(e.label), 1),
      e.variant === "board" ? (m(), P("div", xa, [
        (m(), P($e, null, Ve(5, (n) => ee("div", {
          key: n,
          class: "kanban-skeleton-lane"
        }, [
          ee("div", Sa, [
            K(r(nt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          ee("div", Ma, [
            (m(), P($e, null, Ve(4, (o) => K(r(nt), {
              key: o,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (m(), P("div", $a, [
        K(r(nt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (m(), P($e, null, Ve(6, (n) => K(r(nt), {
          key: n,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        K(r(nt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (m(), P("div", Ca, [
        (m(!0), P($e, null, Ve(e.rows, (n) => (m(), Q(r(nt), {
          key: n,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, ka));
  }
});
function wt(e) {
  return Array.isArray(e) ? e : [];
}
function Ia(e) {
  const a = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((n) => n && "field" in n && n.field === "type");
  if (a && "value" in a) {
    if (a.op === "in" && Array.isArray(a.value)) return new Set(a.value);
    if (a.op === "eq") return /* @__PURE__ */ new Set([a.value]);
  }
}
function Kt(e, t) {
  const a = Ia(t), n = wt(e.compiled.item_types).filter((s) => a ? a.has(s.id) : !s.plugin), o = new Set(n.map((s) => s.process)), i = wt(e.compiled.processes), c = /* @__PURE__ */ new Set(), u = i.filter((s) => o.has(s.id)).flatMap((s) => s.states).filter((s) => !c.has(s.id) && !!c.add(s.id)), f = wt(e.compiled.fields), v = f.find((s) => s.code === "priority");
  return {
    itemTypes: n,
    statuses: u,
    fields: f,
    definitions: i,
    typeLabels: Object.fromEntries(n.map((s) => [s.id, s.title])),
    statusLabels: Object.fromEntries(u.map((s) => [s.id, s.name || s.id])),
    priorityLabels: Object.fromEntries((v?.options ?? []).map((s) => [s.id, s.label ?? s.id]))
  };
}
function _a(e) {
  return ["key", "number"].includes(e.index) && e.access?.read === void 0;
}
function Mn(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" || e?.category === "done" || e?.id === "done" ? "success" : e?.category === "started" ? "info" : "secondary";
}
function Pt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const { kind: t, id: a } = e;
  if ((t === "user" || t === "group") && typeof a == "string") return { kind: t, id: a };
}
const xt = /* @__PURE__ */ new Map();
function Ta(e) {
  let t = xt.get(e);
  return t || (t = hn(e).catch((a) => {
    throw xt.delete(e), a;
  }), xt.set(e, t)), t;
}
const gt = /* @__PURE__ */ ze({
  __name: "ExtensionElement",
  props: {
    placement: {},
    input: {}
  },
  emits: ["filter"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = V(), i = V(!1), c = Z(() => Object.fromEntries(Object.entries(a.input).map(([u, f]) => [
      "^" + u,
      f != null && typeof f == "object" ? JSON.stringify(f) : f
    ])));
    return ue(() => a.placement.tag, async (u, f, v) => {
      let s = !0;
      if (v(() => {
        s = !1;
      }), o.value = void 0, i.value = !1, !!u)
        try {
          await Ta(u), s && (o.value = u);
        } catch {
          s && (i.value = !0);
        }
    }, { immediate: !0 }), Un(() => (i.value = !0, !1)), (u, f) => o.value && !i.value ? (m(), Q(bn(o.value), mn({ key: 0 }, c.value, {
      onWorkFilter: f[0] || (f[0] = (v) => n("filter", v.detail))
    }), null, 16)) : H("", !0);
  }
}), qa = [{ field: "rank" }], vt = 20, $n = 10, Cn = 25;
function zt(...e) {
  const t = e.flatMap((a) => a ? "and" in a ? a.and : [a] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function Jt(e, t) {
  const { where: a, scopes: n, order: o } = e.view, i = zt(a, ...t.map((u) => u.where)), c = [...n ?? [], ...t.flatMap((u) => u.scope ? [u.scope] : [])];
  return {
    ...i ? { where: i } : {},
    ...c.length ? { scopes: c } : {},
    order: o ?? qa
  };
}
function Gt(e, t, a, n) {
  return JSON.stringify([e, t, a.view_id, a.view, n]);
}
function Yt(e, t, a, n = vt) {
  return {
    ...e,
    where: zt(e.where, { field: "state", op: "eq", value: t.state }, t.lane),
    after: t.after,
    min_seq: a,
    limit: n
  };
}
function Rt(e, t) {
  const a = /* @__PURE__ */ new Map();
  let n, o = !1, i;
  async function c() {
    const u = await e.boardRead(t, "list_views", { limit: 50, after: n });
    for (const f of Array.isArray(u.views) ? u.views : []) {
      if (!("view" in f)) continue;
      const v = f.view?.type;
      (v === "kanban_board" || v === "kanban_backlog") && !a.has(v) && a.set(v, f);
    }
    n = u.after, o = !n;
  }
  return async (u) => {
    for (; !a.has(u) && !o; )
      i ??= c().finally(() => {
        i = void 0;
      }), await i;
    const f = a.get(u);
    if (f) {
      if (f.view.boards || u === "kanban_board" && f.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return f;
    }
    throw new Error(u === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
  };
}
function In(e) {
  return e === "board" ? "kanban_board" : "kanban_backlog";
}
function Pa(e, t, a) {
  if (!(t === "backlog" && a.view.group_by))
    return e.runView(a.view_id, { limit: t === "board" ? $n : Cn });
}
function pt(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function Ra(e, t, a, n) {
  return e.boardRead(t, "get", { item: { id: a }, include: n });
}
function At(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const Aa = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, _n = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, Ba = ["card_badge", "drawer_panel", "board_panel", "filter"], Oa = ["read", "write", "delete", "admin"], La = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function Xe(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Je(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function Ea(e) {
  return !Xe(e) || !Je(e.id) || !_n.test(e.id) || !Je(e.title) || !Je(e.plugin) || !Je(e.slot) || !Ba.includes(e.slot) || !Je(e.access) || !Oa.includes(e.access) || !Number.isSafeInteger(e.order) || !Je(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!Je(e.tag) || !Aa.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function Nt(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const a = e.filter(Ea).sort((i, c) => i.order - c.order || (i.id < c.id ? -1 : i.id === c.id ? 0 : 1)), n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  return a.filter((i) => {
    const c = i.slot === "board_panel" ? i.target : i.id, u = n.get(i.slot) ?? 0;
    return !t[i.access] || o.has(c) || u >= 16 ? !1 : (o.add(c), n.set(i.slot, u + 1), !0);
  });
}
function Tn(e, t) {
  const a = e.filter((n) => n.slot === "card_badge" && qn(n, t));
  return { visible: a.slice(0, 2), overflow: a.slice(2) };
}
function qn(e, t) {
  return e.target === "item" || e.target === "item:" + t;
}
function Fa(e, t) {
  return {
    panels: e.filter((a) => a.slot === "drawer_panel" && qn(a, t)),
    badges: Tn(e, t).overflow
  };
}
function Pn(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: At(e) };
}
function bt(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((a) => bt(a, t + 1)) : Xe(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([a, n]) => /^[a-zA-Z][\w]*$/.test(a) && bt(n, t + 1));
}
function za(e, t) {
  if (e.slot !== "filter" || !Xe(t)) return;
  const a = e.target.indexOf(":"), n = e.target.slice(0, a), o = e.target.slice(a + 1);
  if (n === "scope")
    return t.id !== o || !Xe(t.where) || !bt(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(Xe) ? void 0 : { scope: { id: o, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !Je(t.field) || !_n.test(t.field) || !Je(t.op) || !La.has(t.op))) {
    if (n === "field" && t.field === o && bt(t.value))
      return { where: { field: o, op: t.op, value: t.value } };
    if (n === "operand" && Xe(t.value) && Object.keys(t.value).length === 1) {
      const i = t.value.$operand;
      return !Xe(i) || i.id !== o || !bt(i) ? void 0 : { where: { field: t.field, op: t.op, value: { $operand: i } } };
    }
  }
}
const Rn = {
  epic: "tabler:bolt",
  story: "tabler:bookmark",
  task: "tabler:square-check",
  bug: "tabler:bug",
  sub_task: "tabler:subtask"
}, Bt = {
  highest: "tabler:chevrons-up",
  high: "tabler:chevron-up",
  medium: "tabler:equal",
  low: "tabler:chevron-down",
  lowest: "tabler:chevrons-down"
};
function Na(e) {
  return Rn[e] ?? "tabler:point";
}
const Xt = ["blue", "violet", "amber", "success", "info"];
function Zt(e) {
  let t = 0;
  for (const a of e) t = Math.imul(t, 31) + a.charCodeAt(0) | 0;
  return Xt[Math.abs(t) % Xt.length];
}
function Va(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const ja = [
  .../* @__PURE__ */ new Set([
    ...Object.values(Rn),
    ...Object.values(Bt),
    "tabler:point",
    "tabler:flag",
    "tabler:user",
    "tabler:grip-vertical"
  ])
];
function An(e) {
  return "kanban-glyph-" + e.replace(/[^a-z0-9]+/gi, "-");
}
const et = ({ name: e }) => jt(
  "svg",
  { class: "kanban-glyph", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
  [jt("use", { href: "#" + An(e) })]
);
et.props = ["name"];
const Wa = {
  key: 0,
  class: "kanban-person"
}, Da = ["title", "aria-label"], Ua = /* @__PURE__ */ ze({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, a = Z(() => t.name || "Assigned"), n = Z(() => Va(t.name));
    return (o, i) => e.text ? (m(), P("span", Wa, [
      ee("span", {
        class: Ye(["kanban-assignee", "kanban-tone-" + r(Zt)(e.id)]),
        "aria-hidden": "true"
      }, [
        n.value ? (m(), P($e, { key: 0 }, [
          Qe(he(n.value), 1)
        ], 64)) : (m(), Q(r(et), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      ee("span", null, he(a.value), 1)
    ])) : (m(), P("span", {
      key: 1,
      class: Ye(["kanban-assignee", "kanban-tone-" + r(Zt)(e.id)]),
      title: a.value,
      role: "img",
      "aria-label": a.value
    }, [
      n.value ? (m(), P($e, { key: 0 }, [
        Qe(he(n.value), 1)
      ], 64)) : (m(), Q(r(et), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, Da));
  }
}), Ha = {
  key: 0,
  class: "kanban-priority-label"
}, Ka = ["data-priority"], Ja = ["data-priority", "aria-label", "title"], Ga = /* @__PURE__ */ ze({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, a) => e.text ? (m(), P("span", Ha, [
      ee("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        K(r(et), {
          name: r(Bt)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, Ka),
      Qe(" " + he(e.label ?? e.priority), 1)
    ])) : (m(), P("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      K(r(et), {
        name: r(Bt)[e.priority] ?? "tabler:flag"
      }, null, 8, ["name"])
    ], 8, Ja));
  }
}), Ya = ["data-type", "aria-label", "title"], Xa = /* @__PURE__ */ ze({
  __name: "IssueType",
  props: {
    type: {},
    label: {}
  },
  setup(e) {
    return (t, a) => (m(), P("span", {
      class: "kanban-card-type",
      role: "img",
      "data-type": e.type,
      "aria-label": e.label ?? e.type,
      title: e.label ?? e.type
    }, [
      K(r(et), {
        name: r(Na)(e.type)
      }, null, 8, ["name"])
    ], 8, Ya));
  }
}), Za = ["data-key", "data-card-id", "data-compact", "aria-busy"], Qa = ["tabindex", "aria-label", "title"], ei = { dir: "auto" }, ti = { class: "kanban-card-meta" }, ni = { class: "kanban-card-key" }, ai = {
  key: 1,
  class: "kanban-card-badges"
}, ii = ["title"], oi = ["title"], si = { key: 0 }, ri = ["title", "aria-label"], li = ["tabindex", "aria-label", "aria-describedby", "disabled"], Qt = /* @__PURE__ */ ze({
  __name: "IssueCard",
  props: {
    item: {},
    context: {},
    placements: {},
    tabIndex: {},
    writable: { type: Boolean },
    pending: { type: Boolean },
    compact: { type: Boolean },
    person: {},
    parent: {},
    moveHelp: {}
  },
  emits: ["open", "menu", "focus", "prefetch", "cancelPrefetch", "pointer", "pickup"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = Z(() => At(a.item)), i = Z(() => Tn(a.placements, a.item.type).visible), c = Z(() => typeof a.item.values.priority == "string" ? a.item.values.priority : void 0), u = Z(() => Pt(a.item.values.assignee)), f = Z(() => {
      const v = a.item.values.labels;
      return Array.isArray(v) ? v.filter((s) => typeof s == "string") : [];
    });
    return (v, s) => (m(), P("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: s[6] || (s[6] = (I) => n("prefetch")),
      onPointerleave: s[7] || (s[7] = (I) => n("cancelPrefetch"))
    }, [
      ee("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + o.value,
        title: o.value,
        onFocus: s[0] || (s[0] = (I) => {
          n("focus"), n("prefetch");
        }),
        onBlur: s[1] || (s[1] = (I) => n("cancelPrefetch")),
        onClick: s[2] || (s[2] = (I) => n("open"))
      }, [
        ee("span", ei, he(o.value), 1)
      ], 40, Qa),
      ee("div", ti, [
        K(Xa, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        ee("span", ni, he(e.item.key), 1),
        c.value ? (m(), Q(Ga, {
          key: 0,
          priority: c.value,
          label: e.context.priorityLabels[c.value]
        }, null, 8, ["priority", "label"])) : H("", !0),
        i.value.length || f.value.length || e.parent ? (m(), P("div", ai, [
          e.parent ? (m(), P("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(At)(e.parent)
          }, [
            ee("span", null, he(e.parent.key), 1)
          ], 8, ii)) : f.value.length ? (m(), P("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + f.value.join(", ")
          }, [
            ee("span", null, he(f.value[0]), 1),
            f.value.length > 1 ? (m(), P("b", si, "+" + he(f.value.length - 1), 1)) : H("", !0)
          ], 8, oi)) : H("", !0),
          (m(!0), P($e, null, Ve(i.value, (I) => (m(), Q(gt, {
            key: I.id,
            placement: I,
            input: { item: r(Pn)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : H("", !0),
        typeof e.item.values.story_points == "number" ? (m(), P("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, he(e.item.values.story_points), 9, ri)) : H("", !0),
        u.value ? (m(), Q(Ua, {
          key: 3,
          id: u.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : H("", !0)
      ]),
      e.writable ? (m(), P("button", {
        key: 0,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-card-menu",
        tabindex: e.tabIndex,
        "aria-label": "Move " + e.item.key,
        "aria-describedby": e.moveHelp,
        "aria-haspopup": "menu",
        disabled: e.pending,
        title: "Drag to move, or click for move options",
        onPointerdown: s[3] || (s[3] = (I) => n("pointer", I)),
        onKeydown: s[4] || (s[4] = (I) => n("pickup", I)),
        onClick: s[5] || (s[5] = (I) => n("menu", I))
      }, [
        K(r(et), { name: "tabler:grip-vertical" })
      ], 40, li)) : H("", !0)
    ], 40, Za));
  }
}), Bn = 8, ui = 18;
function On(e, t, a, n, o, i) {
  const c = Math.max(0, Math.floor(e / a) - 1), u = Math.min(n, c + o, Math.ceil((e + t) / a) + 1);
  return Array.from({ length: Math.max(0, u - c) }, (v, s) => s + c);
}
function ci(e, t, a, n, o) {
  return On(e, t, a, n, Bn);
}
function di(e, t, a, n, o) {
  return On(e, t, a, n, ui);
}
function fi(e, t, a, n, o, i = "after") {
  if (e === o) return;
  const c = n.filter((I) => I !== e), u = o === void 0 ? -1 : c.indexOf(o);
  if (o !== void 0 && u < 0) return;
  const f = u < 0 ? c.length : u + (i === "after" ? 1 : 0), v = c[f], s = c[f - 1];
  if (!(t === a && (n.indexOf(e) === f || !v && !s)))
    return { item: e, source: t, target: a, ...s ? { after: s } : {}, ...v ? { before: v } : {} };
}
const Ge = (e, t, a) => Math.max(t, Math.min(a, e)), ct = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", St = (e) => ({ x: e.clientX, y: e.clientY });
function en(e, t, a) {
  const n = Math.min(48, (a - t) / 3);
  return e < t + n ? -Math.round(18 * Ge((t + n - e) / n, 0, 1)) : e > a - n ? Math.round(18 * Ge((e - a + n) / n, 0, 1)) : 0;
}
function vi(e) {
  const t = de(), a = V(), n = de(), o = de(), i = V(!1), c = V(""), u = V(!1);
  let f, v = 0, s, I, T, L, G = !1;
  const B = (l) => e.columns().find((b) => b.id === l), $ = (l) => e.columns().findIndex((b) => b.id === l), p = (l) => e.columnElement($(l))?.querySelector(".kanban-column-body");
  function j(l) {
    T = l, a.value ? a.value.style.transform = ct(l) : o.value && (o.value = { ...o.value, transform: ct(l) });
  }
  function Y(l) {
    T = { x: l.left, y: l.top }, o.value = { width: l.width + "px", height: l.height + "px", transform: ct(T) };
  }
  function J(l) {
    const b = t.value;
    !b || b.target.column === l.column && b.target.row === l.row || (t.value = { ...b, target: l }, b.target.column !== l.column && e.hold([.../* @__PURE__ */ new Set([b.source.column, l.column])]), c.value = B(l.column)?.title + ", position " + (l.row + 1) + ".");
  }
  function Ce(l, b, k, F) {
    t.value = { item: l, source: b, target: b, keyboard: F }, n.value = l, Y(k), e.hold([b.column]), c.value = "Picked up " + l.key + ". " + B(b.column)?.title + ", position " + (b.row + 1) + ".", F && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function se(l, b, k) {
    if (l.button !== 0 || !l.isPrimary || f || t.value || u.value || !e.canMove(k.id)) return;
    const F = l.currentTarget.closest("[data-card-id]");
    if (!F) return;
    const R = St(l);
    f = {
      id: l.pointerId,
      source: b,
      item: k,
      rect: F.getBoundingClientRect(),
      start: R,
      point: R,
      overBoard: !0,
      rtl: getComputedStyle(F).direction === "rtl"
    };
  }
  function fe(l) {
    const b = f;
    if (!(!b || l.pointerId !== b.id)) {
      if (b.point = St(l), !t.value) {
        if (Math.hypot(b.point.x - b.start.x, b.point.y - b.start.y) < 5) return;
        e.viewport.value?.setPointerCapture(b.id), Ce(b.item, b.source, b.rect, !1);
      }
      v || (v = requestAnimationFrame(ge));
    }
  }
  function Re(l, b) {
    const k = e.viewport.value;
    if (!k) return;
    const { x: F, y: R } = l.point, D = k.getBoundingClientRect();
    if (l.overBoard = F >= D.left && F <= D.right && R >= D.top && R <= D.bottom, !l.overBoard) return;
    const ve = k.scrollLeft, be = l.rtl ? D.right - F - ve : F - D.left + ve, ne = Ge(Math.floor(be / e.columnStride()), 0, e.columns().length - 1), pe = e.columns()[ne], oe = e.columnElement(ne)?.querySelector(".kanban-column-body");
    if (!pe || !oe) return;
    const Be = oe.getBoundingClientRect(), Ae = oe.scrollTop, w = e.rowStride(), S = pe.items.length - +(pe.id === b.source.column);
    let O = R - Be.top - e.rowGap() + Ae;
    const z = b.target.column === pe.id ? b.target.row : void 0;
    z !== void 0 && O >= z * w && (O = Math.max(z * w, O - w)), J({ column: pe.id, row: Ge(Math.floor(O / w + 0.5), 0, S) });
    const ae = en(F, D.left, D.right), Me = en(R, Be.top, D.bottom), Ne = ae ? k.scrollWidth - k.clientWidth : 0, je = ae ? Ge(ve + ae, l.rtl ? -Ne : 0, l.rtl ? 0 : Ne) : ve, Oe = Me ? Ge(Ae + Me, 0, oe.scrollHeight - oe.clientHeight) : Ae;
    return { viewport: k, scroll: oe, oldX: ve, oldY: Ae, nextX: je, nextY: Oe };
  }
  function ge() {
    v = 0;
    const l = f, b = t.value;
    if (!l || !b) return;
    const k = Re(l, b);
    if (Fe(l), !k) return;
    const { oldX: F, oldY: R, nextX: D, nextY: ve } = k;
    F !== D && (k.viewport.scrollLeft = D), R !== ve && (k.scroll.scrollTop = ve), (F !== D || R !== ve) && (v = requestAnimationFrame(ge));
  }
  function Fe(l) {
    j({
      x: l.rect.left + l.point.x - l.start.x,
      y: l.rect.top + l.point.y - l.start.y
    });
  }
  function xe() {
    f && e.viewport.value?.hasPointerCapture(f.id) && e.viewport.value.releasePointerCapture(f.id), f = void 0, cancelAnimationFrame(v), v = 0;
  }
  function Te(l) {
    const b = f;
    if (!b || l.pointerId !== b.id) return;
    const k = t.value;
    k && l.type === "pointerup" && (b.point = St(l), Re(b, k), Fe(b)), xe(), k && (l.type === "pointerup" && b.overBoard ? qe() : A());
  }
  function Ie(l) {
    const b = p(l.column);
    if (!b) return;
    const k = b.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!k) return;
    const F = k.top + l.row * e.rowStride(), R = b.getBoundingClientRect(), D = e.viewport.value?.getBoundingClientRect();
    if (!(!D || F + e.rowStride() < R.top || F > R.bottom || k.right < D.left || k.left > D.right))
      return { x: k.left, y: F };
  }
  async function ye(l) {
    const b = a.value;
    if (!b || s?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const k = l ? { transform: ct(l) } : { opacity: 0 };
    I?.cancel(), I = b.animate([{ transform: ct(T) }, k], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await I.finished.catch(() => {
    }), l && j(l), I?.cancel();
  }
  function re(l, b, k) {
    const R = k.items.filter((D) => D.id !== l.item.id)[l.target.row];
    return fi(
      l.item.id,
      b.state,
      k.state,
      k.items.map((D) => D.id),
      R?.id,
      R ? "before" : "after"
    );
  }
  function N() {
    o.value = void 0, n.value = void 0, i.value = !1;
  }
  async function A(l = !0) {
    const b = t.value;
    if (!b || u.value) return;
    xe(), u.value = !0, t.value = void 0, e.hold([]), await He(), await ye(Ie(b.source)), N(), c.value = "Move cancelled.", u.value = !1;
    const k = B(b.source.column);
    l && b.keyboard && k && await e.focus(b.item.id, k.state);
  }
  function te() {
    const l = t.value;
    if (!L || !l) return;
    const b = B(l.source.column), k = B(l.target.column);
    (!b || !k || (L.sequence === void 0 ? b !== L.source && k !== L.target : (b.asOf ?? -1) >= L.sequence && (k.asOf ?? -1) >= L.sequence)) && (t.value = void 0, L = void 0, u.value = !1);
  }
  ue(e.columns, te);
  async function qe() {
    const l = t.value;
    if (!l || u.value) return;
    const b = B(l.source.column), k = B(l.target.column), F = b && k && re(l, b, k);
    if (!b || !k || !F || !e.canMove(l.item.id)) {
      await A();
      return;
    }
    u.value = !0;
    const R = Ie(l.target);
    t.value = { ...l, placed: !0 }, e.hold([]);
    const D = e.move(F);
    await He(), await ye(R), i.value = !0;
    const ve = await D;
    if (!G) {
      if (ve.status === "applied") {
        N(), c.value = "Moved " + l.item.key + " to " + k.title + ".", L = { sequence: ve.sequence, source: b, target: k }, te(), l.keyboard && await e.focus(l.item.id, k.state);
        return;
      }
      i.value = !1, t.value = void 0, await He(), await ye(Ie(l.source)), N(), c.value = ve.status === "fields" ? "Complete the required fields to move " + l.item.key + "." : "Move refused. " + l.item.key + " returned to " + b.title + ".", u.value = !1, l.keyboard && ve.status !== "fields" && await e.focus(l.item.id, b.state);
    }
  }
  function _(l, b, k) {
    if (l.key !== " " || t.value || u.value || !e.canMove(k.id)) return;
    const F = l.currentTarget.closest("[data-card-id]");
    F && (l.preventDefault(), l.stopPropagation(), Ce(k, b, F.getBoundingClientRect(), !0));
  }
  async function W(l) {
    const b = t.value;
    if (!b?.keyboard || b.placed || u.value) return;
    const { key: k } = l;
    if (k === "Tab") {
      A(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(k)) return;
    if (l.preventDefault(), k === " " || k === "Enter") {
      await qe();
      return;
    }
    const F = k === "ArrowLeft" || k === "ArrowRight", R = k === "ArrowLeft" || k === "ArrowUp" ? -1 : 1, D = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", ve = $(b.target.column), be = e.columns()[Ge(ve + (F ? R * (D ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!be) return;
    const ne = Ge(b.target.row + (F ? 0 : R), 0, be.items.length - +(be.id === b.source.column));
    J({ column: be.id, row: ne }), await e.reveal(be.id, ne);
    const pe = Ie({ column: be.id, row: ne });
    pe && t.value?.target.column === be.id && t.value.target.row === ne && j(pe);
  }
  function X(l) {
    l.key !== "Escape" || !t.value || u.value || (l.preventDefault(), l.stopPropagation(), A());
  }
  function Se() {
    t.value && !u.value ? A(!1) : f && xe();
  }
  return ue([e.viewport, e.active], ([l, b], k, F) => {
    const R = l?.ownerDocument.defaultView;
    !b || !R || (s = R, R.addEventListener("pointermove", fe, { passive: !0 }), R.addEventListener("pointerup", Te), R.addEventListener("pointercancel", Te), R.addEventListener("keydown", X, !0), R.addEventListener("blur", Se), F(() => {
      R.removeEventListener("pointermove", fe), R.removeEventListener("pointerup", Te), R.removeEventListener("pointercancel", Te), R.removeEventListener("keydown", X, !0), R.removeEventListener("blur", Se), xe(), t.value && !u.value && A(!1);
    }));
  }, { flush: "post" }), tt(() => {
    G = !0, xe(), I?.cancel(), e.hold([]);
  }), { pick: t, moving: u, lift: a, liftItem: n, liftBox: o, landing: i, announcement: c, begin: se, pickup: _, keyboard: W, finish: qe, start: Ce, setTarget: J };
}
const bi = {
  key: 0,
  class: "kanban-window-tools"
}, mi = {
  key: 1,
  class: "kanban-status-nav",
  "aria-label": "Jump to status"
}, pi = ["data-moving", "data-compact"], hi = { class: "kanban-column-head" }, gi = ["data-status-tone"], yi = ["title"], ki = ["aria-label"], wi = ["onScrollPassive"], xi = ["onKeydown"], Si = {
  key: 1,
  class: "kanban-drop-slot",
  "aria-hidden": "true"
}, Mi = {
  key: 0,
  class: "kanban-column-footer"
}, $i = {
  key: 0,
  role: "alert"
}, Ci = {
  key: 1,
  class: "kanban-column-empty"
}, Ii = ["id"], _i = {
  class: "kanban-visually-hidden",
  role: "status"
}, tn = 2, Ti = /* @__PURE__ */ ze({
  __name: "BoardViewport",
  props: {
    columns: {},
    context: {},
    placements: {},
    writable: { type: Boolean },
    active: { type: Boolean },
    compact: { type: Boolean },
    frozen: { type: Boolean },
    openIssueState: {},
    statusHost: {},
    move: { type: Function },
    pendingIds: {},
    paging: {},
    person: { type: Function },
    destinations: { type: Function }
  },
  emits: ["open", "more", "prefetch", "cancelPrefetch", "visible", "hold", "window"],
  setup(e, { expose: t, emit: a }) {
    const n = e, o = a, i = V(), c = V(), u = de([]), f = V(0), v = V(0), s = V(0), I = V(), T = de(/* @__PURE__ */ new Map()), L = Lt(), G = V(0), B = V(0), $ = Z(() => (n.compact ? 60 : 80) + B.value), p = Z(() => f.value <= 520), j = V(0);
    ue(f, (d) => {
      (!n.frozen || !j.value) && (j.value = d);
    }, { immediate: !0 });
    const Y = Z(() => Math.max(
      (p.value ? 260 : 216) + G.value,
      (j.value + G.value) / Math.min(5, n.columns.length || 1)
    )), J = Z(() => Math.max(f.value, Y.value * n.columns.length - G.value)), Ce = Z(() => {
      const d = n.openIssueState;
      if (!d) return -1;
      const g = typeof d == "string" ? [d] : Object.values(d);
      return n.columns.findIndex((x) => g.includes(x.state));
    });
    ue([Ce, f, Y], ([d]) => {
      d >= 0 && f.value && Me(d);
    }, { flush: "post" });
    const se = vi({
      viewport: i,
      active: () => n.active,
      columns: () => n.columns,
      columnElement: ae,
      columnStride: () => Y.value,
      rowStride: () => $.value,
      rowGap: () => B.value,
      canMove: pe,
      hold: (d) => o("hold", d),
      move: (d) => n.move(d),
      reveal: Ne,
      focus: (d, g) => je(d, g, !0)
    }), { pick: fe, moving: Re, lift: ge, liftItem: Fe, liftBox: xe, landing: Te, announcement: Ie } = se, ye = Z((d) => {
      if (!f.value || !v.value) return [];
      const g = ci(s.value, f.value, Y.value, n.columns.length), x = fe.value ? [fe.value.source.column, fe.value.target.column].map((C) => n.columns.findIndex((y) => y.id === C)) : [];
      for (const C of new Set(x))
        if (!(C < 0 || g.includes(C))) {
          if (g.length === Bn) {
            const y = g.find((q) => q * Y.value < s.value - Y.value && !x.includes(q)) ?? [...g].reverse().find((q) => !x.includes(q));
            y !== void 0 && g.splice(g.indexOf(y), 1);
          }
          g.push(C);
        }
      return x.length && g.sort((C, y) => C - y), d?.length === g.length && g.every((C, y) => C === d[y]) ? d : g;
    }), re = de([]);
    let N = 0;
    function A() {
      N = 0;
      const d = ye.value, g = re.value.filter((q) => d.includes(q)), x = d.filter((q) => !g.includes(q)), C = (q) => q * Y.value < s.value + f.value && (q + 1) * Y.value > s.value, y = [...x.filter(C), ...x.filter((q) => !C(q))].slice(0, tn);
      re.value = [...g, ...y].sort((q, ie) => q - ie), x.length > y.length && (N = requestAnimationFrame(A));
    }
    ue(ye, (d) => {
      cancelAnimationFrame(N), N = 0, d.filter((x) => !re.value.includes(x)).length <= tn || !re.value.length || fe.value ? re.value = d : A();
    }, { immediate: !0 });
    const te = Z(() => s.value === 0 ? n.columns[0]?.id : s.value >= J.value - f.value - 1 ? n.columns.at(-1)?.id : n.columns[Math.round(s.value / Y.value)]?.id), qe = Z(() => n.columns.map((d) => ({ id: d.id, title: d.title + " (" + d.count + ")" }))), _ = Z(() => new Map(n.columns.flatMap((d) => d.items.map((g) => [g.id, g]))));
    function W(d) {
      return d.parent ? _.value.get(d.parent) : void 0;
    }
    const X = Z(() => Object.fromEntries(n.context.statuses.map((d) => [d.id, Mn(d)]))), Se = Z(() => re.value.find((d) => n.columns[d].items.length > 0));
    let l, b = 0, k = 0, F;
    const R = /* @__PURE__ */ new Map();
    ue(() => re.value.map((d) => n.columns[d].id).join("\0"), () => {
      o("visible", re.value.map((d) => n.columns[d].id));
    }, { immediate: !0 }), ue(() => n.columns, async (d, g) => {
      const x = new Map(T.value), C = $.value;
      for (const y of re.value) {
        const q = d[y], ie = g.find((M) => M.id === q.id), ce = ae(y)?.querySelector(".kanban-column-body");
        if (!ie || !ce || ie === q || !ce.scrollTop || fe.value?.source.column === q.id || fe.value?.target.column === q.id) continue;
        const ke = Math.floor(ce.scrollTop / C), me = ie.items[ke], h = me && q.items.findIndex((M) => M.id === me.id);
        h !== void 0 && h >= 0 && ke !== h && x.set(q.id, ce.scrollTop + (h - ke) * C);
      }
      [...x].every(([y, q]) => T.value.get(y) === q) || await D(x);
    }), ue($, (d, g) => {
      const x = new Map([...T.value, ...R]);
      R.clear();
      for (const [C, y] of x) x.set(C, y * d / g);
      D(x);
    }), Hn(() => {
      const d = i.value;
      if (!d) return;
      const g = () => {
        const x = getComputedStyle(d);
        B.value = parseFloat(x.rowGap) || 0, G.value = parseFloat(x.columnGap) || 0, f.value = d.clientWidth, v.value = d.clientHeight;
      };
      g(), l = new ResizeObserver(([x]) => {
        !x || x.contentRect.width <= 0 || g();
      }), l.observe(d);
    }), ue(() => n.active, (d) => {
      d || (cancelAnimationFrame(k), k = 0, R.clear(), F = void 0, b++, c.value?.hide());
    }), tt(() => {
      l?.disconnect(), cancelAnimationFrame(k), cancelAnimationFrame(N), b++;
    });
    async function D(d) {
      T.value = d, await He();
      for (const g of re.value) {
        const x = ae(g)?.querySelector(".kanban-column-body");
        x && (x.scrollTop = d.get(n.columns[g].id) ?? 0);
      }
    }
    const ve = Z((d) => {
      const g = re.value.map(x);
      return d?.length === g.length && g.every((C, y) => C === d[y]) ? d : g;
      function x(C) {
        const y = n.columns[C], q = fe.value, ie = q?.source.column === y.id, ce = q?.target.column === y.id;
        let ke = -1;
        if (q && (ie || ce && q.placed)) {
          const We = q.source.row;
          ke = y.items[We]?.id === q.item.id ? We : y.items.findIndex((mt) => mt.id === q.item.id);
        }
        const me = y.items.length - +(ke >= 0), h = q && ce ? Math.min(q.target.row, me) : -1, M = me + +(h >= 0), E = di(T.value.get(y.id) ?? 0, Math.max(0, v.value - 40), $.value, M), U = ie || ce ? q : void 0, we = q?.placed ? Number(ce && ke < 0) - Number(ie && !ce && ke >= 0) : 0, le = y.count + we, _e = d?.find((We) => We.index === C);
        if (_e?.column.items === y.items && _e.preview === U && E.length === _e.window.length && E[0] === _e.window[0] && _e.slots === M)
          return _e.column === y ? _e : { ..._e, column: y, count: le };
        const Fn = E.map((We) => {
          if (We === h) return { row: We, base: We, item: q?.placed ? q.item : void 0 };
          const mt = We - +(h >= 0 && We > h), Vt = mt + +(ke >= 0 && mt >= ke);
          return { row: We, base: Vt, item: y.items[Vt] };
        });
        return { column: y, index: C, rows: Fn, window: E, slots: M, count: le, target: ce && !q?.placed, preview: U };
      }
    });
    function be(d, g) {
      return I.value ? g.some(({ item: x }) => x?.id === I.value) ? I.value : "" : d === Se.value ? "first" : "";
    }
    function ne(d, g, x) {
      return I.value === d.id || !I.value && g === Se.value && x === 0 ? 0 : -1;
    }
    function pe(d) {
      return n.writable && !n.pendingIds.has(d);
    }
    function oe() {
      return i.value && getComputedStyle(i.value).direction === "rtl";
    }
    function Be(d, g) {
      R.set(d, g.currentTarget.scrollTop), w();
    }
    function Ae(d) {
      F = Math.abs(d.currentTarget.scrollLeft), w();
    }
    function w() {
      k || (k = requestAnimationFrame(() => {
        if (k = 0, F !== void 0 && (s.value = F, F = void 0), R.size) {
          T.value = new Map([...T.value, ...R]);
          for (const [d, g] of R) o("window", d, Math.floor(g / $.value));
          R.clear();
        }
      }));
    }
    const S = {
      mounted(d, { value: g }) {
        const x = T.value.get(g);
        x && (d.scrollTop = x);
      }
    };
    async function O(d) {
      const g = i.value;
      d < 0 || !g || (s.value = Math.min(d * Y.value, g.scrollWidth - g.clientWidth), await He(), g.scrollLeft = oe() ? -s.value : s.value);
    }
    function z(d) {
      return O(n.columns.findIndex((g) => g.id === d));
    }
    function ae(d) {
      return i.value?.querySelector('[data-column-index="' + d + '"]');
    }
    function Me(d) {
      const g = d * Y.value, x = Math.abs(i.value?.scrollLeft ?? 0);
      if (g < x || g + Y.value - G.value > x + f.value) return O(d);
    }
    async function Ne(d, g) {
      const x = n.columns.findIndex((q) => q.id === d);
      await Me(x), await He();
      const C = ae(x)?.querySelector(".kanban-column-body");
      if (!C || g < 0) return;
      const y = g * $.value;
      y < C.scrollTop ? C.scrollTop = y : y + $.value > C.scrollTop + C.clientHeight && (C.scrollTop = y + $.value - C.clientHeight), T.value = new Map(T.value).set(d, C.scrollTop), await He();
    }
    async function je(d, g, x = !1) {
      const C = fe.value, y = C?.placed && C.item.id === d ? n.columns.find((me) => me.id === C.target.column) : n.columns.find((me) => me.items.some((h) => h.id === d)) ?? n.columns.find((me) => me.state === g);
      if (!y) {
        i.value?.focus();
        return;
      }
      const q = C?.placed && C.item.id === d ? C.target.row : y.items.findIndex((me) => me.id === d);
      await Ne(y.id, q);
      const ie = ae(n.columns.indexOf(y)), ce = '[data-card-id="' + CSS.escape(d) + '"] ' + (x ? ".kanban-card-menu" : ".kanban-card-title"), ke = ie?.querySelector(ce);
      if (!ke) {
        ie?.focus({ preventScroll: !0 });
        return;
      }
      I.value = d, ke.focus({ preventScroll: !0 });
    }
    t({ restore: je });
    function Oe(d, g, x) {
      if (!(d.target instanceof HTMLElement) || !d.target.classList.contains("kanban-card-title")) return;
      let C = g, y = x;
      if (d.key === "ArrowDown") y++;
      else if (d.key === "ArrowUp") y--;
      else if (d.key === "ArrowRight") C += oe() ? -1 : 1;
      else if (d.key === "ArrowLeft") C += oe() ? 1 : -1;
      else return;
      const q = n.columns[C], ie = q?.items[Math.min(y, q.items.length - 1)];
      !q || !ie || (d.preventDefault(), je(ie.id, q.state));
    }
    async function Ke(d, g, x, C, y) {
      if (fe.value || Re.value || !pe(x)) return;
      const q = n.columns.findIndex((E) => E.id === g), ie = n.columns[q], ce = n.columns.find((E) => E.id === C);
      if (!ie || !ce) return;
      const ke = ie.items.findIndex((E) => E.id === x), me = ie.items[ke], h = ae(q)?.querySelector('[data-card-id="' + CSS.escape(x) + '"]');
      if (!h || !me) return;
      const M = y ? Math.max(0, Math.min(ke + y, ie.items.length - 1)) : ce.items.length;
      se.start(me, { column: ie.id, row: ke }, h.getBoundingClientRect(), d.detail === 0), se.setTarget({ column: ce.id, row: M }), await Ne(ce.id, M), await se.finish();
    }
    async function rt(d, g, x, C) {
      const y = ++b, q = g.items.length, ie = [
        { label: "Move up", disabled: C === 0, command: () => Ke(d, g.id, x.id, g.id, -1) },
        { label: "Move down", disabled: C === q - 1, command: () => Ke(d, g.id, x.id, g.id, 1) }
      ];
      u.value = [...ie, { label: "Checking eligible statuses…", disabled: !0 }], c.value?.toggle(d);
      try {
        const ce = await n.destinations(x);
        if (y !== b) return;
        u.value = [...ie, ...ce.map((ke) => ({
          label: n.context.statusLabels[ke] ?? ke,
          command: () => {
            const me = n.columns.find((h) => h.state === ke);
            me && Ke(d, g.id, x.id, me.id);
          }
        }))];
      } catch (ce) {
        y === b && (u.value = [...ie, { label: st(ce).message, disabled: !0 }]);
      }
    }
    function Ue(d) {
      const g = n.paging.get(d.id);
      return g === void 0 || g === !0 ? void 0 : st(g).message;
    }
    return (d, g) => (m(), P($e, null, [
      (m(), Q(Et, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && e.columns.length > 5 ? (m(), P("div", bi, [
          K(r(kt), {
            "model-value": te.value,
            options: qe.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": z
          }, null, 8, ["model-value", "options"])
        ])) : e.active && p.value && e.columns.length > 1 ? (m(), P("nav", mi, [
          (m(!0), P($e, null, Ve(e.columns, (x) => (m(), Q(r(Le), {
            key: x.id,
            label: x.title,
            "aria-current": te.value === x.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: "secondary",
            onClick: (C) => z(x.id)
          }, null, 8, ["label", "aria-current", "onClick"]))), 128))
        ])) : H("", !0)
      ], 8, ["to", "disabled"])),
      ee("section", {
        ref_key: "viewport",
        ref: i,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(fe) || r(Re) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: Ae,
        onKeydown: g[3] || (g[3] = //@ts-ignore
        (...x) => r(se).keyboard && r(se).keyboard(...x))
      }, [
        ee("div", {
          class: "kanban-board-track",
          style: lt({ width: J.value + "px" })
        }, [
          (m(!0), P($e, null, Ve(ve.value, ({ column: x, index: C, rows: y, slots: q, count: ie, target: ce }, ke, me, h) => {
            const M = [
              x,
              C,
              y,
              q,
              ie,
              ce,
              Y.value,
              $.value,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              be(C, y),
              ...y.map(({ item: U }) => U && e.person(U)),
              ...y.map(({ item: U }) => U && W(U))
            ];
            if (h && h.el && h.key === x.id && Kn(h, M)) return h;
            const E = (m(), P("section", {
              key: x.id,
              class: "kanban-column kx-focus-outline",
              style: lt({ width: Y.value - G.value + "px", insetInlineStart: C * Y.value + "px" }),
              "data-state": x.state,
              "data-column-index": C,
              "data-drop-target": ce || void 0,
              "aria-label": x.title,
              tabindex: "-1"
            }, [
              ee("header", hi, [
                ee("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": X.value[x.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, gi),
                ee("h2", {
                  title: x.title
                }, he(x.title), 9, yi),
                ee("span", {
                  class: "kanban-column-count",
                  "aria-label": ie + " issues"
                }, he(ie), 9, ki)
              ]),
              ft((m(), P("div", {
                class: "kanban-column-body",
                onScrollPassive: (U) => Be(x.id, U)
              }, [
                ee("div", {
                  class: "kanban-row-track",
                  style: lt({ height: q * $.value + "px" })
                }, [
                  (m(!0), P($e, null, Ve(y, ({ row: U, base: we, item: le }) => (m(), P("div", {
                    key: le?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: lt({
                      insetBlockStart: we * $.value + "px",
                      height: $.value - B.value + "px",
                      transform: U === we ? void 0 : "translateY(" + (U - we) * $.value + "px)"
                    }),
                    onKeydown: (_e) => le && Oe(_e, C, U)
                  }, [
                    le ? (m(), Q(Qt, {
                      key: 0,
                      item: le,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(le.id),
                      person: e.person(le),
                      parent: W(le),
                      "move-help": r(L),
                      "tab-index": ne(le, C, U),
                      onOpen: (_e) => o("open", le),
                      onFocus: (_e) => I.value = le.id,
                      onPrefetch: (_e) => o("prefetch", le.id),
                      onCancelPrefetch: g[0] || (g[0] = (_e) => o("cancelPrefetch")),
                      onMenu: (_e) => rt(_e, x, le, U),
                      onPickup: (_e) => r(se).pickup(_e, { column: x.id, row: U }, le),
                      onPointer: (_e) => r(se).begin(_e, { column: x.id, row: U }, le)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (m(), P("div", Si))
                  ], 44, xi))), 128))
                ], 4),
                x.after ? (m(), P("div", Mi, [
                  Ue(x) ? (m(), P("p", $i, he(Ue(x)), 1)) : H("", !0),
                  K(r(Le), {
                    label: Ue(x) ? "Retry" : "Load more issues",
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(x.id) === !0,
                    onClick: (U) => o("more", x)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : q ? H("", !0) : (m(), P("p", Ci, [
                  K(r(Ee), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  g[4] || (g[4] = Qe(" No issues", -1))
                ]))
              ], 40, wi)), [
                [S, x.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return E.memo = M, E;
          }, g, 1), 128))
        ], 4)
      ], 40, pi),
      r(xe) && r(Fe) ? ft((m(), P("div", {
        key: 0,
        ref_key: "lift",
        ref: ge,
        class: "kanban-drag-lift",
        style: lt(r(xe)),
        inert: "",
        "aria-hidden": "true"
      }, [
        K(Qt, {
          item: r(Fe),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(Fe)),
          parent: W(r(Fe)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [ht, !r(Te)]
      ]) : H("", !0),
      ee("span", {
        id: r(L),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, Ii),
      ee("span", _i, he(r(Ie)), 1),
      K(r(Yn), {
        ref_key: "menu",
        ref: c,
        model: u.value,
        popup: ""
      }, null, 8, ["model"])
    ], 64));
  }
});
function nn(e, t, a = []) {
  const { item: n, access: o, transitions: i, field_edit: c } = e;
  if (!o.write || n.id !== t.item || n.state !== t.source) return;
  const u = t.before || t.after ? [{
    op: "rank",
    item: n.id,
    ...t.before ? { before: t.before } : {},
    ...t.after ? { after: t.after } : {}
  }] : [];
  if (t.source === t.target)
    return u.length ? (u[0].expect_version = n.version, { operations: u, required: [] }) : void 0;
  const f = i?.find((s) => !s.region && s.to === t.target);
  if (!f) return;
  const v = [.../* @__PURE__ */ new Set([...f.require ?? [], ...a])].filter((s) => n.values[s] == null);
  if (!v.some((s) => c?.[s] !== "editable"))
    return {
      operations: [{ op: "transition", item: n.id, transition: f.id, expect_version: n.version }, ...u],
      required: v
    };
}
const qi = { class: "kanban-filter-fields" }, Pi = ["for"], Ri = {
  key: 0,
  class: "kanban-filter-chips",
  role: "group",
  "aria-label": "Active filters"
}, Ai = /* @__PURE__ */ ze({
  __name: "FilterBar",
  props: {
    board: {},
    context: {},
    placements: {},
    selection: {},
    control: {}
  },
  emits: ["apply"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = V(), i = V(), c = V(!1), u = Lt(), f = Z(() => {
      const B = a.context.fields.filter(_a), $ = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((p) => ({ id: p.id, label: p.title })) },
        { id: "state", title: "Status", options: a.context.statuses.map((p) => ({ id: p.id, label: p.name })) },
        ...B.filter((p) => p.code === "priority" && p.options?.length).map((p) => ({ id: p.code, title: p.title ?? p.code, options: p.options ?? [] }))
      ];
      for (const p of a.placements) {
        if (p.slot !== "filter" || p.tag || !p.target.startsWith("field:")) continue;
        const j = p.target.slice(6);
        if ($.some((J) => J.id === j)) continue;
        const Y = a.context.fields.find((J) => J.code === j)?.options;
        Y?.length && $.push({ id: j, title: p.title, options: Y });
      }
      return $;
    }), v = Z(() => a.placements.filter((B) => B.slot === "filter" && B.tag));
    function s(B, $) {
      const p = a.selection.filter((j) => j.id !== B);
      $ && p.push($), n("apply", p);
    }
    function I(B) {
      const $ = a.selection.find((p) => p.id === B)?.selection.where;
      return $ && "value" in $ ? $.value : void 0;
    }
    function T(B, $) {
      const p = B.options.find((j) => j.id === $);
      s(B.id, p ? {
        id: B.id,
        label: B.title + ": " + (p.label ?? p.id),
        selection: { where: { field: B.id, op: "eq", value: p.id } }
      } : void 0);
    }
    function L(B, $) {
      if ($ === null) return s(B.id);
      const p = za(B, $);
      p && s(B.id, { id: B.id, label: B.title, selection: p });
    }
    function G() {
      c.value = !0, i.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (B, $) => (m(), P($e, null, [
      (m(), Q(Et, {
        to: e.control,
        disabled: !e.control
      }, [
        ee("div", {
          ref_key: "anchor",
          ref: i,
          class: "kanban-filter-anchor"
        }, [
          K(r(Le), {
            class: "kanban-filter-trigger",
            label: "Filter",
            badge: e.selection.length ? String(e.selection.length) : void 0,
            "aria-label": "Filter" + (e.selection.length ? ", " + e.selection.length + " active" : ""),
            "aria-haspopup": "dialog",
            "aria-expanded": c.value,
            title: "Filter issues",
            type: "button",
            severity: "secondary",
            outlined: "",
            onClick: $[0] || ($[0] = dt((p) => o.value?.toggle(p), ["stop"]))
          }, {
            icon: Pe(({ class: p }) => [
              K(r(Ee), {
                icon: "tabler:filter",
                class: Ye(p),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded"]),
          K(r(Xn), {
            ref_key: "popover",
            ref: o,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": "Issue filters",
            onShow: G,
            onHide: $[1] || ($[1] = (p) => c.value = !1)
          }, {
            default: Pe(() => [
              ee("div", qi, [
                (m(!0), P($e, null, Ve(f.value, (p) => (m(), P("div", {
                  key: p.id,
                  class: "kanban-filter-field"
                }, [
                  ee("label", {
                    for: r(u) + "-" + p.id
                  }, he(p.title), 9, Pi),
                  K(r(kt), {
                    "input-id": r(u) + "-" + p.id,
                    "model-value": I(p.id),
                    options: p.options,
                    "option-label": "label",
                    "option-value": "id",
                    "aria-label": p.title,
                    placeholder: "Any",
                    size: "small",
                    fluid: "",
                    "show-clear": "",
                    "append-to": "self",
                    "onUpdate:modelValue": (j) => T(p, j)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (m(!0), P($e, null, Ve(v.value, (p) => (m(), Q(gt, {
                  key: p.id,
                  placement: p,
                  input: { board: e.board, target: p.target, selection: e.selection.find((j) => j.id === p.id)?.selection },
                  onFilter: (j) => L(p, j)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 512)
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (m(), P("div", Ri, [
        (m(!0), P($e, null, Ve(e.selection, (p) => (m(), Q(r(Le), {
          key: p.id,
          label: p.label,
          "icon-pos": "right",
          "aria-label": "Remove " + p.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (j) => s(p.id)
        }, {
          icon: Pe(() => [
            K(r(Ee), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (m(), Q(r(Le), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: $[2] || ($[2] = (p) => n("apply", []))
        })) : H("", !0)
      ])) : H("", !0)
    ], 64));
  }
});
function an(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function Bi(e, t, a) {
  const n = await e.boardRead(t, "apply", a), o = (n.outcomes ?? []).find((i) => i.status !== "applied" && i.status !== "unchanged");
  if (o) {
    const i = o.findings?.[0]?.code ?? o.error?.code ?? o.status, c = new De({ code: i, retryable: !1 }, o.status === "denied" ? 403 : 409), u = i === "version_mismatch" ? "This issue changed. Open it again to review the latest version before saving." : o.findings?.[0]?.message;
    throw u && (c.message = u), c;
  }
  if (!n.outcomes?.length) throw new De({ retryable: !0 });
  return n;
}
const Ot = 200, on = Ot - vt;
function Oi(e, t, a) {
  if (e)
    for (let n = e.length - 1; n >= 0; n--) {
      const o = e[n];
      if (o.row <= t && o.row < a) return o;
    }
}
function sn(e, t, a) {
  const n = /* @__PURE__ */ new Set();
  return [...e, ...t].filter((o) => !n.has(o.id) && !!n.add(o.id)).slice(0, a);
}
function Li(e, t) {
  let a = e.items.length === t.items.length;
  const n = e.items.map((o, i) => {
    const c = t.items[i];
    return c?.id === o.id && c.version === o.version ? c : (a = !1, o);
  });
  return a ? t.items : n;
}
function Ei(e, t) {
  return t == null ? { field: e, op: "is_null", value: !0 } : { field: e, op: "eq", value: t };
}
function Mt(e, t, a, n) {
  const o = new Map(t.filter((c) => typeof c.value == "string").map((c) => [c.value, c]));
  return [.../* @__PURE__ */ new Set([...e.statuses.map((c) => c.id), ...o.keys()])].map((c) => {
    const u = o.get(c);
    return {
      id: n ? JSON.stringify([n, c]) : c,
      state: c,
      title: e.statusLabels[c] ?? c,
      count: u?.count ?? 0,
      items: u?.items ?? [],
      after: u?.after,
      lane: n,
      asOf: a
    };
  });
}
function Fi(e, t, a) {
  if (!a) return [{ id: "", columns: Mt(e, t.groups ?? [], t.as_of) }];
  const n = /* @__PURE__ */ new Map();
  for (const i of t.groups ?? [])
    for (const c of i.groups ?? []) {
      const u = JSON.stringify(c.value ?? null), f = n.get(u) ?? { value: c.value, buckets: [] };
      f.buckets.push({ ...c, value: i.value, field: "state" }), n.set(u, f);
    }
  const o = e.fields.find((i) => i.code === a);
  return n.size ? Array.from(n, ([i, c]) => {
    const u = c.value, f = u == null ? "No " + (o?.title ?? a) : o?.options?.find((v) => v.id === u)?.label ?? String(u);
    return { id: i, title: f, columns: Mt(e, c.buckets, t.as_of, Ei(a, u)) };
  }) : [{ id: "", columns: Mt(e, [], t.as_of) }];
}
function zi(e) {
  const t = /* @__PURE__ */ new Map(), a = de([]), n = de(), o = de([]), i = de(), c = de([void 0]), u = V(0), f = de(), v = V(!1), s = V(!1), I = de(/* @__PURE__ */ new Map()), T = Z(() => Kt(e.schema(), n.value)), L = Ft(), G = de([]), B = de(/* @__PURE__ */ new Set());
  let $ = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), j = 0, Y = 0, J = 0;
  const Ce = () => ({
    filters: a.value,
    saved: n.value,
    lanes: o.value,
    backlog: i.value,
    anchors: c.value,
    backlogIndex: u.value,
    visible: G.value,
    subgroupLimited: s.value,
    columnEdges: $,
    rowOffsets: p,
    sequence: Y
  }), se = /* @__PURE__ */ new Map();
  let fe = e.firstView;
  function Re(_, W = !1) {
    ot(_) && (se.clear(), t.clear(), ge(), W || e.accessLost()), f.value = _;
  }
  function ge() {
    j++, L(), Y = 0, n.value = void 0, G.value = [], B.value = /* @__PURE__ */ new Set(), $ = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), o.value = [], i.value = void 0, c.value = [void 0], u.value = 0, f.value = void 0, s.value = !1, v.value = !1, I.value = /* @__PURE__ */ new Map();
  }
  const Fe = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  ue([() => e.board().board_id, () => e.schema().generation, e.tab], ([_, W, X], [Se, l, b]) => {
    _ !== Se && (J = 0), _ !== Se || W !== l ? (se.clear(), t.clear()) : se.set(b, Ce()), a.value = [], ge();
    const k = se.get(X);
    k && (a.value = k.filters, n.value = k.saved, o.value = k.lanes, i.value = k.backlog, c.value = k.anchors, u.value = k.backlogIndex, G.value = k.visible, s.value = k.subgroupLimited, $ = k.columnEdges, p = k.rowOffsets, Y = k.sequence);
  }, { flush: "sync" }), ue(() => e.board().access.read, (_) => {
    _ || (se.clear(), ge());
  }, { flush: "sync" }), tt(() => {
    j++, L();
  });
  function xe(_) {
    a.value = _, ge();
  }
  function Te(_) {
    return Math.max(Y, J, _ ?? 0) || void 0;
  }
  function Ie(_) {
    const W = e.tab();
    if (W !== "board" && W !== "backlog" || v.value) return;
    const X = Math.max(J, _ ?? 0), Se = W === "backlog" ? !!i.value && i.value.as_of >= X : !!o.value.length && o.value.every((l) => l.columns.every((b) => !G.value.length || G.value.includes(b.id) ? (b.asOf ?? 0) >= X : !0));
    !f.value && Se || ye({ minSeq: _, revalidate: !1 });
  }
  async function ye({ minSeq: _, revalidate: W, token: X } = { revalidate: !1 }, Se) {
    J = Math.max(J, _ ?? 0), W && (se.clear(), t.clear());
    const l = e.tab();
    if (l !== "board" && l !== "backlog") return;
    const b = e.board();
    if (!b.access.read) {
      ge();
      return;
    }
    const k = Fe(), F = L(), R = n.value, D = a.value, ve = !W && fe?.board === b.board_id && fe.tab === l ? fe : void 0;
    fe = void 0, v.value = !0, f.value = void 0;
    try {
      const be = e.readView?.() ?? Rt(e.work, b.board_id), ne = !W && t.get(k) || await (ve?.view ?? be(In(l)));
      if (!F()) return;
      R && Gt(b.board_id, e.schema().generation, R, D) !== Gt(b.board_id, e.schema().generation, ne, D) && (o.value = [], i.value = void 0, c.value = [void 0], u.value = 0, $.clear(), p.clear()), t.set(k, ne);
      const pe = Jt(ne, D), oe = Te(_), Be = X ? { min_seq: oe, token: X } : { min_seq: oe }, Ae = ve && !D.length ? await ve.page : void 0;
      if (!F()) return;
      const w = !X && Ae && Ae.as_of >= (oe ?? 0) ? Ae : void 0;
      if (l === "backlog") {
        const S = Se ?? u.value, O = c.value[S], z = Cn, ae = pt(w ?? (D.length || ne.view.group_by ? await e.work.boardRead(b.board_id, "query", { ...pe, limit: z, after: O, ...Be }) : await e.work.runView(ne.view_id, { limit: z, after: O, ...Be })));
        if (!F()) return;
        i.value = ae, u.value = S, Y = Math.max(Y, ae.as_of);
      } else {
        const S = o.value.flatMap((C) => C.columns), O = S.filter((C) => G.value.includes(C.id) && !B.value.has(C.id)), z = ne.view.sub_group_by, ae = !!S.length && !W && !z;
        if (ae && !O.length) return;
        const Me = ae ? zt(pe.where, { field: "state", op: "in", value: O.map((C) => C.state) }) : pe.where, Ne = Math.min(Ot, Math.max($n, ...O.map((C) => C.items.length))), je = { ...pe, where: Me, group_by: "state", sub_group_by: z, limit: Ne, ...Be };
        let Oe = w ?? (ae || D.length ? await e.work.boardRead(b.board_id, "query", je) : await e.work.runView(ne.view_id, { limit: Ne, ...Be }));
        if (!F()) return;
        const Ke = !!z && (Oe.group_limited === !0 || !!Oe.group_after);
        if (Ke && (Oe = await e.work.boardRead(b.board_id, "query", { ...je, sub_group_by: void 0 }), !F()))
          return;
        pt(Oe);
        const rt = Fi(Kt(e.schema(), ne), Oe, Ke ? void 0 : z), Ue = new Map(S.map((C) => [C.id, C])), d = new Set(O.map((C) => C.id)), g = await Promise.all(rt.map(async (C) => ({
          ...C,
          columns: await Promise.all(C.columns.map(async (y) => {
            const q = Ue.get(y.id);
            if (!q) return y;
            if (B.value.has(y.id) || ae && !d.has(y.id)) return q;
            if (W || (y.items = Li(y, q)), q.items.length <= Ot || y.count <= y.items.length) return y;
            const ie = p.get(y.id) ?? 0, ce = d.has(y.id) && ie >= on ? Oi($.get(y.id), ie, q.items.length) : void 0, ke = q.items.findIndex((le) => le.id === y.items.at(-1)?.id) + 1, me = sn(y.items, q.items.slice(ke || y.items.length), y.count);
            if (!ce) return { ...y, items: me, after: me.length < y.count ? q.after : void 0 };
            const h = me.findIndex((le) => le.id === ce.cursor.id) + 1 || ce.row, M = Math.min(2 * vt, q.items.length - ce.row), E = pt(await e.work.boardRead(
              b.board_id,
              "query",
              { ...Yt(pe, { ...y, after: ce.cursor }, oe, M), ...Be }
            )), U = sn([...me.slice(0, h), ...E.items ?? []], me.slice(h + M), y.count), we = h + M >= me.length ? E.after : q.after;
            return { ...y, items: U, after: U.length < y.count ? we : void 0 };
          }))
        })));
        if (!F()) return;
        const x = new Map(o.value.flatMap((C) => C.columns.map((y) => [y.id, y])));
        o.value = g.map((C) => ({
          ...C,
          columns: C.columns.map((y) => {
            const q = x.get(y.id), ie = q !== Ue.get(y.id) || I.value.get(y.id) === !0;
            return q && (ie || B.value.has(y.id)) ? q : y;
          })
        })), s.value = Ke, Y = Math.max(Y, Oe.as_of);
      }
      n.value = ne;
    } catch (be) {
      F() && Re(be, W);
    } finally {
      F() && (v.value = !1);
    }
  }
  function re(_, W) {
    const X = new Map(I.value);
    W === void 0 ? X.delete(_) : X.set(_, W), I.value = X;
  }
  async function N(_) {
    if (I.value.get(_.id) === !0 || !_.after || !n.value) return;
    const W = j, X = e.board().board_id, Se = _.after, l = Yt(Jt(n.value, a.value), _, Te());
    re(_.id, !0);
    try {
      const b = pt(await e.work.boardRead(X, "query", l));
      if (W !== j) return;
      const k = new Set(_.items.map((R) => R.id)), F = (b.items ?? []).filter((R) => !k.has(R.id));
      F.length && o.value.some((R) => R.columns.includes(_)) && $.set(_.id, [...$.get(_.id) ?? [], { row: _.items.length, cursor: Se }]), o.value = o.value.map((R) => ({
        ...R,
        columns: R.columns.map((D) => D === _ ? {
          ...D,
          after: b.after,
          items: [...D.items, ...F]
        } : D)
      })), Y = Math.max(Y, b.as_of), re(_.id);
    } catch (b) {
      if (W !== j) return;
      re(_.id, b), ot(b) && Re(b);
    }
  }
  function A(_, W) {
    const X = p.get(_) ?? 0;
    return p.set(_, W), W >= on && Math.floor(W / vt) !== Math.floor(X / vt);
  }
  function te(_) {
    return _.length ? v.value ? !0 : o.value.some((W) => W.columns.some((X) => _.includes(X.id) && (X.asOf ?? 0) < J)) : !1;
  }
  async function qe(_) {
    const W = i.value;
    if (!(v.value || !W)) {
      if (_ === 1) {
        if (!W.after) return;
        c.value = [...c.value.slice(0, u.value + 1), W.after];
      } else if (!u.value) return;
      await ye(void 0, u.value + _);
    }
  }
  return {
    context: T,
    lanes: o,
    backlog: i,
    backlogIndex: u,
    error: f,
    fetching: v,
    paging: I,
    subgroupLimited: s,
    visible: G,
    held: B,
    select: xe,
    activate: Ie,
    refresh: ye,
    more: N,
    pageBacklog: qe,
    visibleRow: A,
    visibleNeedsRefresh: te
  };
}
const Ni = ["aria-label"], Vi = {
  key: 0,
  class: "kanban-view-notice",
  role: "status"
}, ji = {
  key: 4,
  class: "kanban-board-pane"
}, Wi = /* @__PURE__ */ ze({
  __name: "KanbanViews",
  props: {
    board: {},
    schema: {},
    route: {},
    work: {},
    compact: { type: Boolean },
    filterHost: {},
    openIssueState: {},
    revalidate: { type: Function },
    invalidate: {},
    firstView: {},
    readView: { type: Function },
    sequence: {},
    fieldControl: {},
    usePrincipalNames: { type: Function }
  },
  emits: ["openIssue", "prefetchIssue", "cancelPrefetch", "moveForm", "accessLost"],
  setup(e, { expose: t, emit: a }) {
    const n = at(() => import("./BacklogEditor-DTkeVRkS.js")), o = at(() => import("./BacklogTable-DHxcb97c.js")), i = e, c = a, u = de([]), f = /* @__PURE__ */ new Map(), v = V(""), s = V(), I = V(), T = V(), L = de(), G = de(/* @__PURE__ */ new Set()), B = de(), $ = de(), p = de(), j = Z(() => i.board.access.read && i.board.access.write), Y = Z(() => Nt(i.schema.extensions, i.board.access)), J = zi({
      board: () => i.board,
      schema: () => i.schema,
      tab: () => i.route.tab,
      work: i.work,
      firstView: i.firstView,
      readView: () => i.readView,
      accessLost: () => {
        p.value = void 0, $.value = void 0, c("accessLost"), _(void 0, !0);
      }
    }), { context: Ce, lanes: se, backlog: fe, backlogIndex: Re, error: ge, fetching: Fe, paging: xe, subgroupLimited: Te } = J, Ie = Z(() => se.value.find((w) => w.id === v.value) ?? se.value[0]), ye = Z((w) => {
      if (!i.board.access.read) return;
      const S = i.schema.generation;
      if (i.route.tab !== "board") return w?.generation === S ? w : void 0;
      if (Ie.value) return { generation: S, lane: Ie.value, context: Ce.value, paging: xe.value };
    }), re = Z(() => se.value.some((w) => w.columns.some((S) => S.count > 0))), N = Z((w) => {
      if (i.route.tab !== "board" || !se.value.length || u.value.length) return w;
      const S = new Map(Ce.value.statuses.map((Me) => [Me.id, Mn(Me)]));
      let O = 0, z = 0, ae = 0;
      for (const { columns: Me } of se.value)
        for (const { count: Ne, state: je } of Me) {
          const Oe = S.get(je);
          Oe !== "success" && (O += Ne), Oe === "info" && (z += Ne), Oe === "danger" && (ae += Ne);
        }
      return `${O.toLocaleString()} open · ${z.toLocaleString()} in progress · ${ae.toLocaleString()} blocked`;
    }), A = i.usePrincipalNames?.(() => ((i.route.tab === "backlog" ? fe.value?.items : Ie.value?.columns.filter((S) => J.visible.value.includes(S.id)).flatMap((S) => S.items)) ?? []).map((S) => Pt(S.values.assignee)));
    let te = !0;
    tt(() => {
      te = !1;
    });
    let qe;
    function _(w, S = !1, O) {
      (i.invalidate ?? qe?.invalidate)?.(w, S, O);
    }
    t({ refresh: J.refresh, boardSummary: N }), ue(() => i.board.board_id, (w, S, O) => {
      if (i.invalidate) return;
      const z = wn(async (Me) => {
        Me.revalidate && await i.revalidate?.(), te && i.board.board_id === w && await J.refresh(Me);
      });
      qe = z;
      const ae = xn(w, z);
      z.invalidate(), O(() => {
        ae(), z.stop(), qe === z && (qe = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let W = !1;
    Jn(() => {
      W = !0;
    }), Gn(() => {
      W && (W = !1, _());
    });
    let X = !1;
    fn(() => {
      X && !i.invalidate && _(void 0, !0), X = !0;
    }), ue([() => i.board.board_id, () => i.schema.generation], () => {
      f.clear(), u.value = [], v.value = "";
    }), ue(() => i.route.tab, (w) => {
      u.value = f.get(w) ?? [], p.value = void 0, B.value = void 0, $.value = void 0, J.activate(i.sequence);
    }, { immediate: !0 }), ue(() => i.schema.generation, () => _()), ue(() => i.board.access.write, (w) => {
      w || (p.value = void 0, $.value = void 0);
    }), ue(Y, (w) => {
      const S = new Set(w.map((z) => z.id)), O = u.value.filter((z) => !z.id.includes(":") || S.has(z.id));
      O.length !== u.value.length && Se(O);
    });
    function Se(w) {
      f.set(i.route.tab, w), u.value = w, J.select(w.map((S) => S.selection)), J.activate(i.sequence);
    }
    function l(w) {
      const S = typeof w.state == "string" ? w.state : void 0;
      L.value = { item: w.id, status: S }, c("openIssue", w, R(w));
    }
    function b(w) {
      if (i.route.tab !== "board") return;
      const S = J.visible.value;
      J.visible.value = w, S.length && J.visibleNeedsRefresh(w.filter((O) => !S.includes(O))) && _();
    }
    function k(w) {
      const S = J.held.value;
      S.size === w.length && w.every((O) => S.has(O)) || (J.held.value = new Set(w), S.size && !w.length && _());
    }
    function F(w, S) {
      i.route.tab === "board" && J.visibleRow(w, S) && _();
    }
    ue(() => i.route.issue, async (w, S) => {
      if (w || !S) return;
      const O = L.value ?? { item: S };
      await He(), i.route.tab === "board" && I.value?.restore(O.item, O.status), i.route.tab === "backlog" && T.value?.restore(O.item);
    });
    function R(w) {
      return A?.(Pt(w.values.assignee));
    }
    async function D(w) {
      const S = await Ra(i.work, i.board.board_id, w, ["transitions"]), O = Ce.value.itemTypes.find((ae) => ae.id === S.item.type)?.process, z = Ce.value.definitions.find((ae) => ae.id === O)?.transitions;
      return { ...S, transitions: S.transitions?.filter((ae) => !z?.some((Me) => Me.id === ae.id && Me.preparer)) };
    }
    function ve(w, S) {
      const O = Ce.value.itemTypes.find((z) => z.id === w.type)?.process;
      return Ce.value.definitions.find((z) => z.id === O)?.states.find((z) => z.id === S)?.require;
    }
    async function be(w) {
      if (!j.value) return [];
      const S = await D(w.id);
      return !S.access.write || S.item.state !== w.state ? [] : [...new Set((S.transitions ?? []).filter((O) => nn(
        S,
        { item: w.id, source: String(S.item.state), target: O.to },
        ve(w, O.to)
      )).map((O) => O.to))];
    }
    function ne(w, S) {
      const O = new Set(G.value);
      S ? O.add(w) : O.delete(w), G.value = O;
    }
    async function pe(w) {
      if (!j.value || G.value.has(w.item) || $.value) return { status: "rejected" };
      const S = i.board.board_id;
      ne(w.item, !0), B.value = void 0;
      try {
        const O = await D(w.item);
        if (!te || i.board.board_id !== S || !j.value) return { status: "rejected" };
        const z = nn(O, w, ve(O.item, w.target));
        if (!z) throw new Error("Work does not currently allow this move. Check the issue’s status and required fields.");
        if (z.required.length)
          return L.value = { item: w.item, status: w.source }, c("moveForm", { detail: O, plan: z }), { status: "fields" };
        const ae = await oe(an(z.operations));
        if (ae) return { status: "applied", sequence: ae.seq ?? ae.as_of };
      } catch (O) {
        i.board.board_id === S && (B.value = O);
      } finally {
        ne(w.item, !1);
      }
      return { status: "rejected" };
    }
    async function oe(w) {
      if (!j.value || $.value && $.value !== w) return;
      const S = w.ops[0].item, O = i.board.board_id;
      B.value = void 0, ne(S, !0);
      try {
        const z = await Bi(i.work, O, w);
        return !te || i.board.board_id !== O ? void 0 : ($.value = void 0, p.value = void 0, _(z.seq ?? z.as_of, !1, z.token), z);
      } catch (z) {
        if (!te || i.board.board_id !== O) return;
        z instanceof De && z.retryable ? ($.value = w, await J.refresh()) : ($.value = void 0, ot(z) && _(void 0, !0)), B.value = z;
      } finally {
        ne(S, !1);
      }
    }
    function Be(w) {
      !j.value || $.value || (B.value = void 0, p.value = w);
    }
    function Ae(w) {
      w.length && oe(an(w));
    }
    return (w, S) => e.board.access.read ? ft((m(), P("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : "Backlog view"
    }, [
      ft(ee("div", {
        ref_key: "statusHost",
        ref: s,
        class: "kanban-status-host"
      }, null, 512), [
        [ht, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || e.route.tab === "backlog" ? (m(), Q(Ai, {
        key: 0,
        board: e.board.board_id,
        context: r(Ce),
        placements: Y.value,
        selection: u.value,
        control: e.filterHost,
        onApply: Se
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : H("", !0),
      r(ge) || B.value && !p.value ? (m(), P("div", {
        key: 1,
        class: Ye(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(ge) }]),
        role: "alert"
      }, [
        K(r(Ee), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        ee("span", null, he(r(st)(r(ge) || B.value).message), 1),
        r(ge) ? (m(), Q(r(Le), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: S[0] || (S[0] = (O) => _(void 0, !0))
        })) : H("", !0),
        $.value ? (m(), Q(r(Le), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: G.value.size > 0,
          onClick: S[1] || (S[1] = (O) => oe($.value))
        }, null, 8, ["disabled"])) : H("", !0),
        !r(ge) && !$.value ? (m(), Q(r(Le), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: S[2] || (S[2] = (O) => B.value = void 0)
        }, {
          icon: Pe(() => [
            K(r(Ee), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : H("", !0)
      ], 2)) : H("", !0),
      r(Fe) && !Ie.value && !r(fe) ? (m(), Q(Sn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading issues…",
        compact: e.compact
      }, null, 8, ["variant", "compact"])) : H("", !0),
      e.route.tab === "board" && Ie.value ? (m(), P($e, { key: 3 }, [
        r(Te) ? (m(), P("p", Vi, "Work could not load the swimlanes. Showing status columns.")) : H("", !0),
        re.value ? H("", !0) : (m(), Q(Tt, {
          key: 1,
          icon: "tabler:layout-kanban",
          role: "status",
          title: u.value.length ? "No issues match these filters." : "No issues on this board."
        }, null, 8, ["title"])),
        r(se).length > 1 ? (m(), Q(Et, {
          key: 2,
          to: s.value,
          disabled: !s.value
        }, [
          K(r(kt), {
            "model-value": Ie.value.id,
            options: r(se),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": S[3] || (S[3] = (O) => v.value = O)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : H("", !0)
      ], 64)) : H("", !0),
      ye.value ? ft((m(), P("div", ji, [
        (m(), Q(Ti, {
          ref_key: "boardViewport",
          ref: I,
          key: ye.value.lane.id,
          active: e.route.tab === "board",
          columns: ye.value.lane.columns,
          context: ye.value.context,
          placements: Y.value,
          writable: j.value,
          compact: e.compact,
          "pending-ids": G.value,
          paging: ye.value.paging,
          destinations: be,
          person: R,
          move: pe,
          "open-issue-state": e.openIssueState,
          "status-host": s.value,
          frozen: !!e.route.issue,
          onVisible: b,
          onHold: k,
          onWindow: F,
          onOpen: l,
          onMore: r(J).more,
          onPrefetch: S[4] || (S[4] = (O) => c("prefetchIssue", O)),
          onCancelPrefetch: S[5] || (S[5] = (O) => c("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "onMore"]))
      ], 512)), [
        [ht, e.route.tab === "board"]
      ]) : H("", !0),
      (m(), Q(_t, { max: 1 }, [
        e.route.tab === "backlog" && r(fe) ? (m(), Q(r(o), {
          key: 0,
          ref_key: "backlogTable",
          ref: T,
          page: r(fe),
          "page-index": r(Re),
          context: r(Ce),
          writable: j.value,
          "can-edit": !!e.fieldControl,
          fetching: r(Fe),
          person: R,
          "pending-ids": G.value,
          onOpen: l,
          onPage: r(J).pageBacklog,
          onEdit: Be
        }, {
          empty: Pe(() => [
            K(Tt, {
              icon: "tabler:list-details",
              role: "status",
              title: u.value.length ? "No issues match these filters." : "No issues in the backlog."
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : H("", !0)
      ], 1024)),
      p.value && j.value && e.fieldControl ? (m(), Q(r(n), {
        key: p.value.id,
        board: e.board.board_id,
        work: e.work,
        item: p.value,
        fields: r(Ce).fields,
        "field-control": e.fieldControl,
        pending: G.value.has(p.value.id),
        locked: !!$.value,
        "mutation-error": B.value,
        onClose: S[6] || (S[6] = (O) => p.value = void 0),
        onApply: Ae,
        onRetry: S[7] || (S[7] = (O) => $.value && oe($.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : H("", !0)
    ], 8, Ni)), [
      [ht, e.route.tab === "board" || e.route.tab === "backlog"]
    ]) : H("", !0);
  }
}), Di = /* @__PURE__ */ ze({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, a = Z(() => t.item && Fa(t.placements, t.item.type));
    return (n, o) => e.item && a.value ? (m(), P($e, { key: 0 }, [
      (m(!0), P($e, null, Ve(a.value.badges, (i) => (m(), Q(gt, {
        key: i.id,
        placement: i,
        input: { item: r(Pn)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (m(!0), P($e, null, Ve(a.value.panels, (i) => (m(), Q(gt, {
        key: i.id,
        placement: i,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : H("", !0);
  }
}), rn = "/work-kanban", Ui = /* @__PURE__ */ new Set(["board", "issue"]), Hi = /^[a-z][a-z0-9_-]*$/;
function ln(e) {
  if (e)
    try {
      const t = decodeURIComponent(e);
      if (t !== "." && t !== ".." && !/[/\\\s?#]/u.test(t)) return t;
    } catch {
      return;
    }
}
function Ki(e) {
  if (!e) return { tab: "board" };
  const [t, a, ...n] = e.split("/"), o = ln(a);
  if (t !== "board" || !o) return;
  const i = n[0], c = i && !Ui.has(i) && Hi.test(i) ? i : "board", u = c === "board" ? n : n.slice(1);
  if (!u.length) return { board: o, tab: c };
  const f = ln(u[1]);
  if (u.length === 2 && u[0] === "issue" && f) return { board: o, tab: c, issue: f };
}
function Ze({ board: e, tab: t, issue: a }) {
  if (!e) return "";
  const n = "board/" + encodeURIComponent(e), o = t === "board" ? n : n + "/" + t;
  return a ? o + "/issue/" + encodeURIComponent(a) : o;
}
function un(e, t) {
  return Ze({ board: e, tab: "board", issue: t });
}
function cn(e, t) {
  const a = Ki(e);
  return a?.issue && a.tab === "board" && t && t.board === a.board ? { ...a, tab: t.tab } : a;
}
function dn(e, t, a) {
  return { board: t, tab: a.includes(e.tab) ? e.tab : "board" };
}
function Ji(e) {
  const t = Ze({ board: e.board, tab: e.tab });
  return { path: t, back: { within: t } };
}
const Gi = {
  class: "kanban-glyph-sprite",
  "aria-hidden": "true",
  focusable: "false"
}, Yi = ["id"], Xi = /* @__PURE__ */ ze({
  __name: "GlyphSprite",
  setup(e) {
    return (t, a) => (m(), P("svg", Gi, [
      (m(!0), P($e, null, Ve(r(ja), (n) => (m(), P("symbol", {
        id: r(An)(n),
        key: n,
        viewBox: "0 0 24 24"
      }, [
        K(r(Ee), {
          icon: n,
          width: "24",
          height: "24"
        }, null, 8, ["icon"])
      ], 8, Yi))), 128))
    ]));
  }
}), Zi = {
  key: 0,
  class: "kx-system-tab-count"
}, Qi = /* @__PURE__ */ ze({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, a) => (m(), Q(r(ea), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": a[0] || (a[0] = (n) => t.$emit("update:value", String(n)))
    }, {
      default: Pe(() => [
        K(r(Qn), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Pe(() => [
            (m(!0), P($e, null, Ve(e.items, (n) => (m(), Q(r(Zn), mn({
              key: n.value,
              value: n.value
            }, { ref_for: !0 }, n.controls ? { "aria-controls": n.controls } : {}), {
              default: Pe(() => [
                Qe(he(n.label), 1),
                n.count !== void 0 ? (m(), P("b", Zi, he(n.count), 1)) : H("", !0)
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
}), eo = { class: "kanban-chrome" }, to = { class: "kx-head kanban-head" }, no = { class: "kx-head-icon" }, ao = { class: "kx-head-text" }, io = { class: "kanban-board-picker-actions" }, oo = {
  key: 0,
  role: "alert"
}, so = ["title"], ro = { class: "kx-head-actions kanban-actions" }, lo = /* @__PURE__ */ ze({
  __name: "BoardShell",
  props: {
    boards: {},
    active: {},
    summary: {},
    tab: {},
    tabs: {},
    panel: {},
    hasMore: { type: Boolean },
    paging: { type: Boolean },
    pageError: {},
    issueOpen: { type: Boolean },
    compact: { type: Boolean },
    refreshing: { type: Boolean }
  },
  emits: ["select", "loadMore", "create", "copy", "tab", "density", "refresh"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = V(), i = V(!1);
    ue(() => a.refreshing, (I, T, L) => {
      if (i.value = !1, !I) return;
      const G = setTimeout(() => {
        i.value = !0;
      }, 200);
      L(() => clearTimeout(G));
    }, { immediate: !0 });
    const c = Z(() => a.summary ?? "Track and plan issues."), u = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function f() {
      o.value?.hide(), n("create");
    }
    function v(I) {
      o.value?.hide(), n("copy", I);
    }
    function s(I) {
      a.tabs.some((T) => T.value === I) && n("tab", I);
    }
    return (I, T) => (m(), P("div", eo, [
      ee("header", to, [
        ee("div", no, [
          K(r(Ee), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        ee("div", ao, [
          T[6] || (T[6] = ee("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          K(r(kt), {
            ref_key: "picker",
            ref: o,
            "append-to": "self",
            class: "kanban-board-picker",
            filter: "",
            pt: u,
            "filter-placeholder": "Search boards",
            "model-value": e.active?.board_id,
            options: e.boards,
            "option-label": "title",
            "option-value": "board_id",
            placeholder: "Select a board",
            "aria-label": "Board switcher",
            title: e.active?.title,
            "empty-message": "No boards",
            "empty-filter-message": "No matching boards on loaded pages",
            "onUpdate:modelValue": T[3] || (T[3] = (L) => typeof L == "string" && n("select", L))
          }, {
            dropdownicon: Pe(() => [
              K(r(Ee), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Pe(() => [
              ee("div", io, [
                e.pageError ? (m(), P("small", oo, he(e.pageError), 1)) : H("", !0),
                e.hasMore ? (m(), Q(r(Le), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: T[0] || (T[0] = dt((L) => n("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : H("", !0),
                K(r(Le), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: dt(f, ["stop"])
                }, {
                  icon: Pe(() => [
                    K(r(Ee), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (m(), Q(r(Le), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: T[1] || (T[1] = dt((L) => v("board"), ["stop"]))
                }, {
                  icon: Pe(() => [
                    K(r(Ee), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : H("", !0),
                e.issueOpen ? (m(), Q(r(Le), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy issue link",
                  onClick: T[2] || (T[2] = dt((L) => v("issue"), ["stop"]))
                }, {
                  icon: Pe(() => [
                    K(r(Ee), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : H("", !0)
              ])
            ]),
            _: 1
          }, 8, ["model-value", "options", "title"]),
          ee("p", {
            class: "kx-head-sub",
            title: c.value
          }, he(c.value), 9, so)
        ]),
        ee("div", ro, [
          e.active && e.tab === "board" ? (m(), Q(r(Le), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: T[4] || (T[4] = (L) => n("density"))
          }, {
            icon: Pe(({ class: L }) => [
              K(r(Ee), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: Ye(L),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : H("", !0),
          It(I.$slots, "filters"),
          e.active ? (m(), Q(r(Le), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: i.value,
            disabled: e.refreshing,
            onClick: T[5] || (T[5] = (L) => n("refresh"))
          }, {
            icon: Pe(({ class: L }) => [
              K(r(Ee), {
                icon: "tabler:refresh",
                class: Ye(L),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : H("", !0),
          It(I.$slots, "create-issue")
        ])
      ]),
      K(Qi, {
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: a.tabs.map((L) => ({ ...L, controls: e.panel })),
        "onUpdate:value": s
      }, null, 8, ["value", "items"])
    ]));
  }
});
class $t {
  constructor(t) {
    this.page = t;
  }
  rows = /* @__PURE__ */ new Map();
  cursors = /* @__PURE__ */ new Set();
  pending;
  next;
  started = !1;
  get boards() {
    return Array.from(this.rows.values());
  }
  get hasMore() {
    return !this.started || this.next !== void 0;
  }
  remove(t) {
    this.rows.delete(t);
  }
  loadMore() {
    return this.pending ? this.pending : this.hasMore ? (this.pending = this.page(this.next).then(({ boards: t, next: a }) => {
      if (a !== void 0 && this.cursors.has(a)) throw new Error("Work returned a repeated board page. Try again.");
      for (const n of t)
        n.access.read ? this.rows.set(n.board_id, n) : this.rows.delete(n.board_id);
      a !== void 0 && this.cursors.add(a), this.next = a, this.started = !0;
    }).finally(() => {
      this.pending = void 0;
    }), this.pending) : Promise.resolve();
  }
  async resolve(t) {
    if (this.started || await this.loadMore(), t === void 0) return this.boards[0];
    for (; !this.rows.has(t) && this.hasMore; ) await this.loadMore();
    return this.rows.get(t);
  }
}
const Ln = ["board", "backlog"], uo = /* @__PURE__ */ new Set([...Ln, "issue"]);
function yt(e) {
  return e.target.slice(6);
}
function En(e, t) {
  if (!t) return [];
  const a = new Set(e?.plugins?.filter((n) => n.active).map((n) => n.plugin));
  return Nt(e?.extensions, t).filter((n) => n.slot === "board_panel" && a.has(n.plugin) && !uo.has(yt(n)));
}
function Ct(e, t) {
  return [...Ln, ...En(e, t).map(yt)];
}
const co = 3;
function fo(e, t, a, n) {
  let o = new $t(t.boards), i, c;
  const u = Ft(), f = de([]), v = de(), s = de(), I = de(), T = de(), L = V(!1), G = de(), B = V(!1), $ = V(!1), p = de(), j = V(!0), Y = Z(() => Ct(s.value, v.value?.access)), J = /* @__PURE__ */ new Map();
  function Ce() {
    const N = v.value?.board_id;
    if (!(!N || !s.value))
      for (J.delete(N), J.set(N, { board: v.value, schema: s.value, readView: I.value }); J.size > co; ) J.delete(J.keys().next().value);
  }
  function se() {
    f.value = o.boards, j.value = o.hasMore;
  }
  function fe(N) {
    c !== N && (i?.(), c = N, i = N ? n(N, () => ge(!0, N)) : void 0);
  }
  function Re() {
    v.value = void 0, s.value = void 0, I.value = void 0, T.value = void 0, fe();
  }
  async function ge(N = !1, A) {
    const te = e.value, qe = u();
    if (!te) {
      Re();
      return;
    }
    const _ = A ?? te.board, W = _ !== v.value?.board_id || !v.value, X = W && !N && _ ? J.get(_) : void 0;
    W && (Ce(), Re()), X && (v.value = X.board, s.value = X.schema, I.value = X.readView, fe(X.board.board_id), te.board !== X.board.board_id && a({ path: Ze(dn(te, X.board.board_id, Ct(X.schema, X.board.access))) })), B.value = !1, G.value = void 0, L.value = !0;
    const Se = N ? new $t(t.boards) : o;
    let l;
    const b = te.tab === "board" ? "board" : te.tab === "backlog" ? "backlog" : void 0, k = Se.resolve(_);
    function F(be, ne) {
      if (!W || X || !b) return;
      const pe = ne(In(b)), oe = pe.then((Be) => {
        if (qe() && e.value?.tab === b) return Pa(t, b, Be);
      });
      return pe.catch(() => {
      }), oe.catch(() => {
      }), { board: be, tab: b, view: pe, page: oe };
    }
    const R = _ ? t.schema(_) : void 0, D = _ && (W && !X || N) ? Rt(t, _) : void 0, ve = _ && D ? F(_, D) : void 0;
    R?.catch(() => {
    });
    try {
      if (l = await k, !qe()) return;
      if (o = Se, se(), !l) {
        _ && J.delete(_), Re(), B.value = !!_;
        return;
      }
      if (l.status && l.status !== "ready") {
        fe(), v.value = l, s.value = void 0, I.value = void 0;
        return;
      }
      const be = R ?? t.schema(l.board_id), ne = D ?? (W && !X || N ? Rt(t, l.board_id) : I.value);
      T.value = ve ?? (ne && F(l.board_id, ne)), fe(l.board_id);
      const pe = await be;
      if (!qe()) return;
      if (I.value = ne, v.value = l, s.value = pe, !X && (!te.board || A && te.board !== l.board_id)) {
        const oe = dn(te, l.board_id, Ct(pe, l.access));
        a({ path: Ze(oe) });
      }
    } catch (be) {
      if (!qe()) return;
      ot(be) ? (_ && J.delete(_), Re(), l && be instanceof De && be.status !== 401 ? o.remove(l.board_id) : o = new $t(t.boards), se(), B.value = !0) : G.value = be;
    } finally {
      qe() && (L.value = !1);
    }
  }
  async function Fe() {
    if ($.value) return;
    const N = o;
    $.value = !0, p.value = void 0;
    try {
      await N.loadMore(), o === N && se();
    } catch (A) {
      o === N && (p.value = A);
    } finally {
      $.value = !1;
    }
  }
  ue([() => e.value?.board, () => !!e.value], ([N, A]) => {
    (!A || !v.value || N !== v.value.board_id) && ge();
  }, { immediate: !0 }), tt(() => {
    u(), i?.();
  });
  function xe(N) {
    !v.value || !Y.value.includes(N) || a({ path: Ze({ board: v.value.board_id, tab: N }) });
  }
  function Te(N, A = v.value?.board_id) {
    A && e.value && a({ path: un(A, N) });
  }
  let Ie;
  ue(e, (N, A) => {
    Ie = A;
  }, { flush: "sync" });
  function ye() {
    const N = e.value;
    if (!N?.issue) return;
    const A = Ji(N);
    a(Ie && !Ie.issue && Ze(Ie) === A.path ? A : { path: A.path });
  }
  function re() {
    const N = v.value, A = e.value;
    if (!N || !A) return;
    const te = { ...A, board: N.board_id };
    return {
      board: `${rn}/${Ze({ ...te, issue: void 0 })}`,
      issue: te.issue ? `${rn}/${un(N.board_id, te.issue)}` : void 0
    };
  }
  return {
    boards: f,
    board: v,
    schema: s,
    firstView: T,
    readView: I,
    allowedTabs: Y,
    loading: L,
    error: G,
    missing: B,
    paging: $,
    pagingError: p,
    hasMore: j,
    refresh: ge,
    loadMore: Fe,
    openTab: xe,
    openIssue: Te,
    closeIssue: ye,
    links: re,
    select: (N) => N !== v.value?.board_id ? ge(!1, N) : void 0,
    created: (N) => ge(!0, N)
  };
}
const vo = ["data-issue-full", "data-issue-open"], bo = ["inert"], mo = ["id", "aria-label"], po = {
  key: 0,
  class: "kanban-copy-status",
  role: "status"
}, ho = {
  key: 1,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, go = {
  key: 2,
  class: "kanban-notice",
  role: "status"
}, yo = {
  key: 3,
  class: "kanban-notice",
  role: "status"
}, ko = {
  key: 4,
  class: "kanban-views"
}, wo = {
  key: 5,
  class: "kanban-notice",
  role: "status"
}, xo = {
  key: 0,
  class: "kanban-notice",
  role: "status"
}, So = {
  key: 0,
  class: "kanban-visually-hidden",
  role: "status"
}, Mo = /* @__PURE__ */ ze({
  __name: "KanbanPage",
  setup(e) {
    const t = at(() => import("./CreateIssue-CUUub8hG.js")), a = at(() => import("./FieldControl-B663kbb5.js")), n = () => import("./IssueDrawer-CRu2U_aN.js"), o = at(n), i = at(() => import("./NewBoardDialog-BG5BXgHg.js")), c = zn(), u = Lt(), f = Nn(), v = V(), s = Z((h) => {
      const M = cn(v.value ?? c.value.route, h);
      return M?.board === h?.board && M?.tab === h?.tab && M?.issue === h?.issue ? h : M;
    });
    ue(() => c.value.route, () => {
      v.value = void 0;
    }, { flush: "sync" });
    function I(h) {
      const M = cn(h.path, s.value);
      M?.board && (M.board === s.value?.board || M.board === A.value?.board_id) && (v.value = h.path), f("navigate", h);
    }
    const T = ra((h) => pn.request(h)), L = V(!1), G = V(!1), B = V(!1), $ = V(), p = V(""), j = V(!1), Y = V(!1), J = V(), Ce = V(), se = V(), fe = V(), Re = V(), ge = V(), Fe = Z(() => {
      const h = ge.value?.openedItem;
      return h?.id === s.value?.issue ? h?.state : void 0;
    }), xe = V(), Te = de(), Ie = Z(() => Te.value?.item === s.value?.issue ? Te.value?.plan : void 0);
    let ye;
    const re = fo(s, T, I, (h, M) => {
      const E = wn(async (we) => {
        if (we.revalidate && (await M(), await He()), ye !== E || !R.value) return;
        const le = Math.max(
          xe.value ?? 0,
          we.minSeq ?? 0,
          we.revalidate ? te.value?.as_of ?? 0 : 0
        ) || void 0;
        we.revalidate && xe.value === le && ge.value?.refresh(le), xe.value = le, await Re.value?.refresh({ ...we, minSeq: le });
      });
      ye = E;
      const U = xn(h, E);
      return () => {
        U(), E.stop(), ye === E && (ye = void 0, xe.value = void 0, Te.value = void 0);
      };
    }), { boards: N, board: A, schema: te, firstView: qe, readView: _, allowedTabs: W, loading: X, error: Se, missing: l, hasMore: b, paging: k, pagingError: F } = re, R = Z(() => !!s.value && A.value?.board_id === s.value.board && !!te.value), D = Z(() => s.value && !W.value.includes(s.value.tab) ? s.value.tab : void 0), ve = V(), be = Z(() => R.value && (s.value?.issue || ve.value === A.value?.board_id) ? A.value?.board_id : void 0), ne = de(), pe = Z(() => ne.value?.board === s.value?.board && ne.value?.item.id === s.value?.issue ? ne.value : void 0);
    let oe, Be;
    function Ae() {
      clearTimeout(Be), Be = void 0;
    }
    function w(h) {
      if (Ae(), s.value?.issue) return;
      const M = A.value?.board_id;
      n().catch(() => {
      }), Be = setTimeout(() => S(h, M), 80);
    }
    tt(Ae), ue(() => s.value?.tab, Ae);
    function S(h, M = A.value?.board_id, E) {
      if (!M || M !== A.value?.board_id) return;
      const U = A.value.access.write;
      if (!E && oe?.board === M && oe.issue === h && oe.writable === U && oe.sequence === xe.value) return;
      const we = ma(T, M, h, U, xe.value, E), le = { board: M, issue: h, writable: U, sequence: xe.value, result: we };
      oe = le, we.catch(() => {
        oe === le && (oe = void 0);
      });
    }
    function O(h, M, E, U) {
      const we = oe;
      if (we?.board === h && we.issue === M && we.writable === E && we.sequence === U)
        return we.result;
    }
    function z(h, M) {
      Ae(), S(h, M), re.openIssue(h, M);
    }
    function ae(h, M) {
      A.value && (ne.value = { board: A.value.board_id, item: h, assignee: M }), z(h.id);
    }
    ue([be, () => s.value?.issue], ([h, M]) => {
      h && M ? S(M, h) : (Ae(), ne.value = void 0);
    }, { flush: "sync" }), ue(() => A.value?.board_id, () => {
      oe = void 0;
    }), ue(() => R.value && A.value?.board_id, (h, M, E) => {
      if (!h) return;
      const U = se.value?.ownerDocument.defaultView;
      if (!U?.requestIdleCallback) return;
      let we = 0, le = !0;
      const _e = U.requestAnimationFrame(() => {
        we = U.requestIdleCallback(() => {
          n().then(() => {
            le && (ve.value = h);
          }, () => {
          });
        }, { timeout: 600 });
      });
      E(() => {
        le = !1, U.cancelAnimationFrame(_e), U.cancelIdleCallback(we);
      });
    });
    const Me = /* @__PURE__ */ new Map();
    ue(() => A.value?.board_id, () => Me.clear()), ba({
      board: Z(() => A.value?.board_id),
      schema: te,
      resolve(h) {
        const M = A.value?.board_id;
        if (!M) return Promise.reject(new Error("No board is open."));
        let E = Me.get(h);
        return E || (E = T.boardRead(M, "get", { item: { key: h } }).then((U) => U.item.id), E.catch(() => Me.delete(h)), Me.set(h, E)), E;
      }
    });
    const Ne = Z(() => A.value ? Nt(te.value?.extensions, A.value.access) : []), je = Z(() => En(te.value, A.value?.access)), Oe = Z(() => je.value.find((h) => yt(h) === s.value?.tab)), Ke = { board: "Board", backlog: "Backlog" }, rt = Z(() => W.value.map((h) => ({
      value: h,
      label: Ke[h] ?? je.value.find((M) => yt(M) === h)?.title ?? h
    })));
    ue(s, () => {
      Y.value = !1, p.value = "";
    }), ue(() => s.value?.issue, (h) => {
      h !== Te.value?.item && (Te.value = void 0);
    });
    let Ue;
    ue(() => s.value?.issue, (h, M) => {
      if (h && !M) {
        const E = se.value?.getRootNode();
        let U = E instanceof ShadowRoot || E instanceof Document ? E.activeElement : void 0;
        if (U && se.value?.contains(U)) {
          for (; U.shadowRoot?.activeElement; ) U = U.shadowRoot.activeElement;
          U instanceof HTMLElement && (Ue = U);
        }
      } else if (!h) {
        const E = Ue;
        Ue = void 0, He(() => {
          E?.isConnected && E.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), ue(() => A.value?.board_id, () => {
      B.value = !1, $.value = void 0;
    });
    let d = !1;
    fn(() => {
      d && (ye ? g(void 0, !0) : re.refresh(!0)), d = !0;
    });
    function g(h, M = !1, E) {
      ye?.invalidate(h, M, E);
    }
    function x() {
      ye ? g(void 0, !0) : re.refresh(!0);
    }
    function C(h) {
      ot(h) && g(void 0, !0);
    }
    function y({ detail: h, plan: M }) {
      Te.value = { item: h.item.id, plan: M }, ae(h.item);
    }
    function q(h) {
      const { id: M, key: E, type: U, state: we, version: le } = h;
      return { id: M, key: E, type: U, state: we, version: le, values: { title: la(h) } };
    }
    function ie(h, M, E) {
      g(M, !1, E), S(h, A.value?.board_id, E), z(h);
    }
    function ce() {
      $.value = A.value?.board_id, B.value = !0;
    }
    function ke() {
      G.value = !0, L.value = !0;
    }
    async function me(h) {
      const M = re.links()?.[h];
      if (M)
        try {
          await navigator.clipboard.writeText(new URL(M, document.baseURI).href), p.value = h === "board" ? "Board link copied." : "Issue link copied.";
        } catch {
          p.value = "Could not copy the link.";
        }
    }
    return (h, M) => (m(), P("section", {
      ref_key: "surface",
      ref: J,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": Y.value,
      "data-issue-open": !!(ge.value && s.value?.issue)
    }, [
      K(lo, {
        boards: r(N),
        active: r(A),
        summary: Re.value?.boardSummary,
        tab: s.value?.tab,
        tabs: rt.value,
        panel: r(u),
        "has-more": r(b),
        paging: r(k),
        "page-error": r(F) ? r(st)(r(F)).message : void 0,
        "issue-open": !!s.value?.issue,
        compact: j.value,
        refreshing: r(X),
        onSelect: r(re).select,
        onLoadMore: r(re).loadMore,
        onCreate: ke,
        onCopy: me,
        onTab: r(re).openTab,
        onDensity: M[1] || (M[1] = (E) => j.value = !j.value),
        onRefresh: x
      }, vn({ _: 2 }, [
        R.value && (s.value?.tab === "board" || s.value?.tab === "backlog") ? {
          name: "filters",
          fn: Pe(() => [
            ee("div", {
              ref_key: "filterHost",
              ref: fe,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "0"
        } : void 0,
        R.value && r(A) && r(te) && r(A).access.write ? {
          name: "create-issue",
          fn: Pe(() => [
            K(r(Le), {
              type: "button",
              label: "Create issue",
              onClick: ce
            }, {
              icon: Pe(({ class: E }) => [
                K(r(Ee), {
                  icon: "tabler:plus",
                  class: Ye(E),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }),
            $.value === r(A).board_id ? (m(), Q(r(t), {
              visible: B.value,
              "onUpdate:visible": M[0] || (M[0] = (E) => B.value = E),
              key: r(A).board_id,
              board: r(A),
              schema: r(te),
              work: r(T),
              onCreated: ie,
              onDenied: C
            }, null, 8, ["visible", "board", "schema", "work"])) : H("", !0)
          ]),
          key: "1"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      ee("div", {
        ref_key: "body",
        ref: Ce,
        class: "kanban-body"
      }, [
        ee("div", {
          ref_key: "main",
          ref: se,
          class: "kanban-main",
          inert: Y.value || void 0
        }, [
          ee("div", {
            id: r(u),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": s.value?.tab ?? "Board"
          }, [
            p.value && !s.value?.issue ? (m(), P("div", po, he(p.value), 1)) : H("", !0),
            r(Se) ? (m(), P("div", ho, [
              K(r(Ee), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              ee("span", null, he(r(st)(r(Se)).message), 1),
              K(r(Le), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: M[2] || (M[2] = (E) => r(ye) ? x() : r(re).refresh(!0))
              })
            ])) : H("", !0),
            s.value ? r(l) ? (m(), P("div", yo, "This board is no longer available in Kanban.")) : !R.value && r(X) ? (m(), P("div", ko, [
              K(Sn, {
                variant: s.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: j.value
              }, null, 8, ["variant", "compact"])
            ])) : r(A) && !r(te) && !r(Se) ? (m(), P("div", wo, [
              M[8] || (M[8] = Qe(" Work has not finished setting up this board. ", -1)),
              K(r(Le), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: M[3] || (M[3] = (E) => r(re).refresh(!0))
              })
            ])) : !r(A) && !r(Se) ? (m(), Q(Tt, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: ke
            })) : R.value && s.value && r(A) && r(te) ? (m(), P($e, { key: 7 }, [
              (m(), Q(_t, { max: 3 }, [
                (m(), Q(r(Wi), {
                  ref_key: "views",
                  ref: Re,
                  key: r(A).board_id,
                  board: r(A),
                  schema: r(te),
                  route: s.value,
                  work: r(T),
                  "first-view": r(qe),
                  "read-view": r(_),
                  sequence: xe.value,
                  "field-control": r(a),
                  "use-principal-names": r(va),
                  invalidate: g,
                  compact: j.value,
                  "filter-host": fe.value,
                  "open-issue-state": Fe.value,
                  onOpenIssue: ae,
                  onMoveForm: y,
                  onPrefetchIssue: w,
                  onCancelPrefetch: Ae
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              D.value ? (m(), P("div", xo, " This view is not enabled for this board. ")) : (m(), Q(_t, {
                key: r(A).board_id,
                max: 2
              }, [
                Oe.value ? (m(), Q(ya, {
                  key: Oe.value.id,
                  placement: Oe.value,
                  board: r(A),
                  sequence: xe.value,
                  onOpen: z,
                  onChanged: g
                }, null, 8, ["placement", "board", "sequence"])) : H("", !0)
              ], 1024))
            ], 64)) : H("", !0) : (m(), P("div", go, "This Kanban link is not valid."))
          ], 8, mo)
        ], 8, bo),
        s.value?.issue ? (m(), P("div", So, he(p.value), 1)) : H("", !0),
        R.value && s.value && r(A) && r(te) ? (m(), P($e, { key: 1 }, [
          be.value ? (m(), Q(r(o), {
            ref_key: "drawer",
            ref: ge,
            key: be.value,
            board: r(A),
            schema: r(te),
            work: r(T),
            surface: Ce.value,
            "initial-issue": O,
            issue: s.value.issue,
            "summary-item": pe.value?.item,
            "summary-assignee": pe.value?.assignee,
            sequence: xe.value,
            "planned-move": Ie.value,
            "full-page": Y.value,
            "copy-status": p.value,
            onClose: r(re).closeIssue,
            onOpen: z,
            onChanged: g,
            onDenied: C,
            onCopy: M[4] || (M[4] = (E) => me("issue")),
            onMoveFinished: M[5] || (M[5] = (E) => Te.value = void 0),
            onFullPage: M[6] || (M[6] = (E) => Y.value = E)
          }, {
            extensions: Pe(({ issue: E }) => [
              K(r(Di), {
                board: r(A).board_id,
                item: q(E),
                placements: Ne.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : H("", !0)
        ], 64)) : H("", !0)
      ], 512),
      K(Xi),
      G.value ? (m(), Q(r(i), {
        key: 0,
        visible: L.value,
        "onUpdate:visible": M[7] || (M[7] = (E) => L.value = E),
        work: r(T),
        onCreated: r(re).created
      }, null, 8, ["visible", "work", "onCreated"])) : H("", !0)
    ], 8, vo));
  }
}), $o = { rootComponent: Mo, plugins: [Vn] }, ts = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: $o
}, Symbol.toStringTag, { value: "Module" }));
export {
  ma as A,
  it as B,
  Jo as C,
  Ho as D,
  Ft as E,
  Zo as F,
  oa as G,
  Fo as H,
  st as I,
  Ra as J,
  Xo as K,
  Ga as L,
  ts as M,
  De as W,
  Qi as _,
  Yo as a,
  es as b,
  jo as c,
  fa as d,
  va as e,
  ua as f,
  Ua as g,
  Go as h,
  No as i,
  un as j,
  rn as k,
  ot as l,
  At as m,
  Pt as n,
  Uo as o,
  qt as p,
  Qo as q,
  Vo as r,
  Wo as s,
  la as t,
  zo as u,
  Do as v,
  Ko as w,
  Xa as x,
  Sn as y,
  Mn as z
};
