import { u as vn, a as jn, b as Nn, P as Vn } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as ze, openBlock as b, createElementBlock as P, createElementVNode as Q, createVNode as H, unref as r, toDisplayString as ge, renderSlot as _t, createTextVNode as Qe, createCommentVNode as U, createBlock as Z, createSlots as mn, withCtx as Re, normalizeClass as Ye, shallowRef as ce, ref as N, onScopeDispose as tt, shallowReactive as Wn, watch as le, inject as Dn, provide as Un, resolveDynamicComponent as bn, Fragment as _e, renderList as Ne, computed as X, onErrorCaptured as Hn, mergeProps as pn, h as Wt, nextTick as He, useId as Lt, onMounted as Kn, Teleport as Ft, normalizeStyle as lt, isMemoSame as Jn, withDirectives as vt, vShow as gt, withModifiers as ft, defineAsyncComponent as at, onDeactivated as Gn, onActivated as Yn, KeepAlive as Tt } from "vue";
import { api as hn, on as Dt, loadByTagName as gn } from "@wippy-fe/proxy";
import { Icon as Le } from "@iconify/vue";
import Oe from "primevue/button";
import wt from "primevue/select";
import nt from "primevue/skeleton";
import Xn from "primevue/menu";
import Zn from "primevue/popover";
import Qn from "primevue/tab";
import ea from "primevue/tablist";
import ta from "primevue/tabs";
const na = { class: "kx-empty" }, aa = { class: "kx-empty-ico" }, ia = { class: "kx-empty-title" }, oa = {
  key: 0,
  class: "kx-empty-sub"
}, qt = /* @__PURE__ */ ze({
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
    return (t, a) => (b(), P("div", na, [
      Q("div", aa, [
        H(r(Le), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      Q("div", ia, ge(e.title), 1),
      e.hint || t.$slots.hint ? (b(), P("p", oa, [
        _t(t.$slots, "hint", {}, () => [
          Qe(ge(e.hint), 1)
        ])
      ])) : U("", !0),
      e.cta ? (b(), Z(r(Oe), {
        key: 1,
        label: e.cta,
        onClick: a[0] || (a[0] = (n) => t.$emit("cta"))
      }, mn({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Re(({ class: n }) => [
            H(r(Le), {
              icon: e.ctaIcon,
              class: Ye(n),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : U("", !0)
    ]));
  }
}), ut = "/api/v1/work", sa = "kickside.work.kanban:pack", ra = "kickside.work.kanban:board_app";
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
function Vo(e, t, a, n) {
  const o = t.trim();
  return {
    title: e.trim(),
    pack: sa,
    version: a,
    starter: !1,
    idempotency_key: n,
    ...o ? { declaration: { key_prefix: o } } : {}
  };
}
function la(e) {
  async function t(n, o, i) {
    let u;
    try {
      u = await e(i === void 0 ? { method: n, url: o } : { method: n, url: o, data: i });
    } catch (f) {
      const m = f?.response;
      throw new De(m?.data, m?.status);
    }
    const l = u.data;
    if (l?.success !== !0 || l.data === void 0) throw new De(l, 200);
    return l.data;
  }
  function a(n, o, i = {}) {
    return t("post", `${ut}/boards/${encodeURIComponent(n)}/${o}`, i);
  }
  return {
    boards(n) {
      const o = `ui_app=${encodeURIComponent(ra)}&include_counts=false&limit=50`, i = n === void 0 ? "" : "&after=" + encodeURIComponent(n);
      return t("get", `${ut}/boards?${o}${i}`);
    },
    packs: () => t("get", `${ut}/packs`),
    createBoard: (n) => t("post", `${ut}/boards`, n),
    schema: (n) => a(n, "get_schema", { include_extensions: !0 }),
    boardRead: a,
    runView: (n, o) => t("post", `${ut}/views/${encodeURIComponent(n)}/run`, o)
  };
}
const Ut = {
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
    message: (a && Object.hasOwn(Ut, a) ? Ut[a] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: a
  };
}
function zt() {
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
function Wo(e, t, a) {
  const n = ce([]), o = ce(), i = ce(), u = N(!1), l = N(!1), f = N(!1), m = zt();
  let s = !1;
  function _() {
    m(), n.value = [], o.value = void 0, i.value = void 0, u.value = !1, l.value = !1, f.value = !1;
  }
  async function T(O = !1) {
    const J = O ? o.value : void 0;
    if (O && (f.value || J === void 0)) return;
    const A = m();
    s = O, f.value = !0, i.value = void 0;
    try {
      const C = await e(J);
      if (!A()) return;
      const p = new Map((O ? n.value : []).map((V) => [t(V), V]));
      for (const V of it(C.rows)) p.set(t(V), V);
      n.value = Array.from(p.values()), o.value = C.after, l.value = C.incomplete === !0, u.value = !0;
    } catch (C) {
      if (!A()) return;
      ot(C) && (n.value = [], o.value = void 0, u.value = !1, l.value = !1, a?.(C)), i.value = C;
    } finally {
      A() && (f.value = !1);
    }
  }
  return tt(_), { rows: n, after: o, error: i, pending: f, loaded: u, incomplete: l, reset: _, load: T, retry: () => T(s) };
}
const Do = 20, Uo = ["description", "acceptance_criteria"], yn = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function Ho(e) {
  return e.compiled;
}
function ua(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function Ko(e, t) {
  const a = e.processes.find((o) => o.id === e.item_types.find((i) => i.id === t.type)?.process), n = (o) => a?.states.find((i) => i.id === o)?.name ?? o.replaceAll("_", " ");
  return typeof t.state == "string" ? n(t.state) : Object.values(t.state).map(n).join(", ");
}
function ca(e, t, a = []) {
  const n = new Map(e.fields.map((i) => [i.code, i])), o = /* @__PURE__ */ new Set([...a, ...yn, ...t?.fields ?? []]);
  return Array.from(o).flatMap((i) => {
    const u = n.get(i);
    return u && t?.fields.includes(i) ? [u] : [];
  });
}
function Jo(e, t) {
  const a = e.item_types.find((i) => i.id === t.type), o = e.processes.find((i) => i.id === a?.process)?.states.find((i) => i.id === t.state)?.require;
  return ca(e, a, o).filter((i) => Object.hasOwn(t.value_states, i.code));
}
function Go(e) {
  return yn.includes(e.code);
}
function Pt(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function Yo(e, t, a, n) {
  const o = t.access.write && it(t.transitions).find((m) => m.id === a && m.region === n);
  if (!o) return;
  const i = e.item_types.find((m) => m.id === t.item.type), l = e.processes.find((m) => m.id === i?.process)?.states.find((m) => m.id === o.to), f = new Set([...it(o.require), ...l?.require ?? []].filter((m) => !Pt(t.item.values[m])));
  return e.fields.filter((m) => f.has(m.code) && t.field_edit?.[m.code] !== "field_denied" && (t.field_edit?.[m.code] === "editable" || m.transition_only));
}
function da(e, t) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const a = e.when;
  if (a?.rel === "blocks" && a.dir === "inward" && a.where?.field === "category" && a.where.op === "nin" && a.where.value?.length === 2 && a.where.value.includes("completed") && a.where.value.includes("canceled")) {
    if (a.q === "some") return "Link an open blocker to use this transition.";
    if (a.q === "none") return "Resolve or remove open blockers before using this transition.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function Xo(e, t) {
  if (!t.access.write) return [];
  const { type: a, state: n } = t.item, o = e.processes.find((s) => s.id === e.item_types.find((_) => _.id === a)?.process), i = it(o?.transitions), u = it(t.transitions).filter((s) => !i.some((_) => _.id === s.id && _.preparer)), l = u.map((s) => ({ edge: s }));
  if (!o) return l;
  const f = new Set(o.states.flatMap(({ run: s }) => [s?.on_pass, s?.on_fail, s?.on_cancel, s?.on_exhausted])), m = typeof n == "string" ? [[void 0, n]] : Object.entries(n);
  for (const [s, _] of m) {
    const T = o.states.find((O) => O.id === _)?.kind;
    for (const O of i)
      O.preparer || O.people === !1 || O.people !== !0 && (O.auto || f.has(O.id)) || !O.any && !it(O.from).includes(_) || u.some((A) => A.id === O.id && A.region === s) || l.push({ edge: { ...O, region: s }, reason: da(O, T) });
  }
  return l;
}
function Zo(e, t, a) {
  const n = {}, o = [];
  for (const i of a) {
    const u = t[i];
    JSON.stringify(u) !== JSON.stringify(e[i]) && (Pt(u) ? n[i] = u : Pt(e[i]) && o.push(i));
  }
  return { ...Object.keys(n).length ? { values: n } : {}, ...o.length ? { clear: o } : {} };
}
function Qo(e, t, a) {
  return a.filter((n) => !n.kind.startsWith("comment") && !(n.field && n.seq === t.created_seq)).map((n) => ({ entry: n, field: n.field ? e.fields.find((o) => o.code === n.field) : void 0 }));
}
class kn extends De {
  constructor(t, a) {
    super({ code: t?.code ?? a, retryable: !1 }, 200), this.finding = t;
  }
}
function fa(e) {
  const t = e.outcomes.find((a) => a.rolled_back || !["applied", "unchanged"].includes(a.status));
  if (t || !e.applied && !e.outcomes.length) {
    const a = e.outcomes.find((n) => n.findings?.length && !n.rolled_back) ?? t;
    throw new kn(a?.findings?.[0], a?.status);
  }
  return e;
}
const Ht = {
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
function es(e, t) {
  const a = st(e), n = a.code, o = e instanceof kn && t?.fields.find((u) => u.code === e.finding?.field), i = n && Object.hasOwn(Ht, n) ? Ht[n] : a.message;
  return { code: n, message: o ? `${o.title}. ${i}` : i };
}
class ts {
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
function va(e) {
  if (e && typeof e == "object" && "kind" in e && "id" in e) return e;
}
function Kt(e) {
  const t = typeof e == "string" ? { kind: "user", id: e } : va(e);
  if (t?.id && (t.kind === "user" || t.kind === "group")) return { type: t.kind, id: t.id };
}
function ma(e) {
  const t = Wn(/* @__PURE__ */ new Map()), a = (o) => o.type + ":" + o.id, n = /* @__PURE__ */ new Set();
  return le(e, async (o) => {
    const i = /* @__PURE__ */ new Map();
    for (const l of o.flatMap((f) => Array.isArray(f) ? f : [f])) {
      const f = Kt(l);
      f && !t.has(a(f)) && !n.has(a(f)) && i.set(a(f), f);
    }
    const u = Array.from(i.keys());
    for (const l of u) n.add(l);
    for (let l = 0; l < u.length; l += 50) {
      const f = u.slice(l, l + 50);
      try {
        const { data: m } = await hn.post("/api/v1/principals/resolve", { refs: f.map((s) => i.get(s)) });
        if (!m?.success || !Array.isArray(m.principals)) continue;
        for (const s of m.principals)
          f.includes(a(s)) && s.label && s.label !== s.id && t.set(a(s), s.label);
      } catch {
      } finally {
        for (const m of f) n.delete(m);
      }
    }
  }, { immediate: !0 }), (o) => {
    const i = Kt(o);
    return i ? t.get(a(i)) : void 0;
  };
}
const wn = Symbol("kanban-markdown");
function ba(e) {
  Un(wn, e);
}
function ns() {
  const e = Dn(wn);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function pa(e, t, a, n = !1, o, i) {
  return e.boardRead(t, "get", {
    item: { id: a },
    ...n ? { include: ["transitions"] } : {},
    ...o === void 0 ? {} : { min_seq: o },
    ...i ? { token: i } : {}
  });
}
async function as(e, t, a) {
  return ha(await e.boardRead(t, "query", a));
}
function ha(e) {
  if (e.reindexing || e.incomplete) throw new De({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function is(e, t, a) {
  return e.boardRead(t, "apply", { ...a, mode: "atomic" }).then(fa);
}
function xn(e) {
  let t, a, n = !1, o = !1, i = !1, u = !1, l = -1 / 0, f;
  function m() {
    u || i || !o || f !== void 0 || (f = setTimeout(async () => {
      f = void 0, o = !1, i = !0, l = Date.now();
      const T = { minSeq: t, revalidate: n, ...a ? { token: a.value } : {} };
      a = void 0, n = !1;
      try {
        await e(T);
      } finally {
        i = !1, m();
      }
    }, Math.max(0, 1e3 - (Date.now() - l))));
  }
  function s(T, O = !1, J) {
    T !== void 0 && (!Number.isSafeInteger(T) || T < 0) || !O && !J && T !== void 0 && t !== void 0 && T <= t || (J && (T ?? 0) >= (a?.seq ?? 0) && (a = { value: J, seq: T ?? 0 }), n ||= O, T !== void 0 && (t = Math.max(t ?? 0, T)), o = !0, m());
  }
  function _() {
    u = !0, clearTimeout(f);
  }
  return { invalidate: s, stop: _ };
}
function ct(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function ga(e, t) {
  return e;
}
function ya(e, t, a) {
  if (t !== void 0 && !t) return null;
  const n = ct(e) ? e : {}, o = [
    n,
    ct(n.data) ? n.data : null,
    ct(n.payload) ? n.payload : null,
    ct(n.detail) ? n.detail : null
  ].filter(Boolean);
  for (const i of o) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const u = String(i.component_id || ""), l = String(n.topic || i.topic || "");
    if (t === void 0) {
      if (!u && (!l.startsWith("component.") || l === "component.")) continue;
    } else if (u && u !== t || !u && l !== `component.${t}`) continue;
    const f = u || t || l.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: f, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: f } : {
      event: "component.meta.changed",
      component_id: f,
      meta: ga(ct(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function ka(e, t) {
  const a = ya(e, t);
  return a && a.event !== "component.meta.changed" ? a : null;
}
function Sn(e, t, a) {
  const n = () => t.invalidate(void 0, !0), o = Dt("component." + e, (u) => {
    ka(u, e) ? a() : n();
  }), i = Dt("@reconnect", n);
  return () => {
    o(), i();
  };
}
const wa = {
  key: 1,
  class: "kanban-plugin-state",
  role: "status"
}, xa = {
  key: 2,
  class: "kanban-plugin-state",
  role: "status"
}, Sa = /* @__PURE__ */ ze({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = N(), i = N(!1), u = N(!1);
    le(() => a.placement.tag, async (m, s, _) => {
      let T = !0;
      if (_(() => {
        T = !1;
      }), o.value = void 0, u.value = !1, i.value = !!m, !!m)
        try {
          await gn(m), T && (o.value = m);
        } catch {
          T && (u.value = !0);
        } finally {
          T && (i.value = !1);
        }
    }, { immediate: !0 });
    function l(m) {
      typeof m.detail?.itemId == "string" && m.detail.itemId && n("open", m.detail.itemId);
    }
    function f(m) {
      const s = m.detail?.seq;
      n("changed", typeof s == "number" && Number.isSafeInteger(s) && s >= 0 ? s : void 0);
    }
    return (m, s) => o.value && !u.value ? (b(), Z(bn(o.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: l,
      onBoardChanged: f,
      onError: s[0] || (s[0] = (_) => u.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : i.value ? (b(), P("p", wa, "Loading " + ge(e.placement.title) + "…", 1)) : (b(), P("p", xa, ge(e.placement.title) + " is temporarily unavailable.", 1));
  }
}), Ma = ["data-variant"], $a = { class: "kanban-visually-hidden" }, Ca = {
  key: 0,
  class: "kanban-skeleton-board",
  "aria-hidden": "true"
}, Ia = { class: "kanban-column-head" }, _a = { class: "kanban-skeleton-cards" }, Ta = {
  key: 1,
  class: "kanban-skeleton-issue",
  "aria-hidden": "true"
}, qa = {
  key: 2,
  class: "kanban-skeleton-rows",
  "aria-hidden": "true"
}, Mn = /* @__PURE__ */ ze({
  __name: "KanbanSkeleton",
  props: {
    variant: {},
    label: {},
    compact: { type: Boolean },
    rows: { default: 5 }
  },
  setup(e) {
    return (t, a) => (b(), P("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      Q("span", $a, ge(e.label), 1),
      e.variant === "board" ? (b(), P("div", Ca, [
        (b(), P(_e, null, Ne(5, (n) => Q("div", {
          key: n,
          class: "kanban-skeleton-lane"
        }, [
          Q("div", Ia, [
            H(r(nt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          Q("div", _a, [
            (b(), P(_e, null, Ne(4, (o) => H(r(nt), {
              key: o,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (b(), P("div", Ta, [
        H(r(nt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (b(), P(_e, null, Ne(6, (n) => H(r(nt), {
          key: n,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        H(r(nt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (b(), P("div", qa, [
        (b(!0), P(_e, null, Ne(e.rows, (n) => (b(), Z(r(nt), {
          key: n,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, Ma));
  }
});
function xt(e) {
  return Array.isArray(e) ? e : [];
}
function Pa(e) {
  const a = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((n) => n && "field" in n && n.field === "type");
  if (a && "value" in a) {
    if (a.op === "in" && Array.isArray(a.value)) return new Set(a.value);
    if (a.op === "eq") return /* @__PURE__ */ new Set([a.value]);
  }
}
function Jt(e, t) {
  const a = Pa(t), n = xt(e.compiled.item_types).filter((s) => a ? a.has(s.id) : !s.plugin), o = new Set(n.map((s) => s.process)), i = xt(e.compiled.processes), u = /* @__PURE__ */ new Set(), l = i.filter((s) => o.has(s.id)).flatMap((s) => s.states).filter((s) => !u.has(s.id) && !!u.add(s.id)), f = xt(e.compiled.fields), m = f.find((s) => s.code === "priority");
  return {
    itemTypes: n,
    statuses: l,
    fields: f,
    definitions: i,
    typeLabels: Object.fromEntries(n.map((s) => [s.id, s.title])),
    statusLabels: Object.fromEntries(l.map((s) => [s.id, s.name || s.id])),
    priorityLabels: Object.fromEntries((m?.options ?? []).map((s) => [s.id, s.label ?? s.id]))
  };
}
function Ra(e) {
  return ["key", "number"].includes(e.index) && e.access?.read === void 0;
}
function $n(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" || e?.category === "done" || e?.id === "done" ? "success" : e?.category === "started" ? "info" : "secondary";
}
function Rt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const { kind: t, id: a } = e;
  if ((t === "user" || t === "group") && typeof a == "string") return { kind: t, id: a };
}
const St = /* @__PURE__ */ new Map();
function Aa(e) {
  let t = St.get(e);
  return t || (t = gn(e).catch((a) => {
    throw St.delete(e), a;
  }), St.set(e, t)), t;
}
const yt = /* @__PURE__ */ ze({
  __name: "ExtensionElement",
  props: {
    placement: {},
    input: {}
  },
  emits: ["filter"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = N(), i = N(!1), u = X(() => Object.fromEntries(Object.entries(a.input).map(([l, f]) => [
      "^" + l,
      f != null && typeof f == "object" ? JSON.stringify(f) : f
    ])));
    return le(() => a.placement.tag, async (l, f, m) => {
      let s = !0;
      if (m(() => {
        s = !1;
      }), o.value = void 0, i.value = !1, !!l)
        try {
          await Aa(l), s && (o.value = l);
        } catch {
          s && (i.value = !0);
        }
    }, { immediate: !0 }), Hn(() => (i.value = !0, !1)), (l, f) => o.value && !i.value ? (b(), Z(bn(o.value), pn({ key: 0 }, u.value, {
      onWorkFilter: f[0] || (f[0] = (m) => n("filter", m.detail))
    }), null, 16)) : U("", !0);
  }
}), Ba = [{ field: "rank" }], mt = 20, Cn = 10, In = 25;
function jt(...e) {
  const t = e.flatMap((a) => a ? "and" in a ? a.and : [a] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function Gt(e, t) {
  const { where: a, scopes: n, order: o } = e.view, i = jt(a, ...t.map((l) => l.where)), u = [...n ?? [], ...t.flatMap((l) => l.scope ? [l.scope] : [])];
  return {
    ...i ? { where: i } : {},
    ...u.length ? { scopes: u } : {},
    order: o ?? Ba
  };
}
function Yt(e, t, a, n) {
  return JSON.stringify([e, t, a.view_id, a.view, n]);
}
function Xt(e, t, a, n = mt) {
  return {
    ...e,
    where: jt(e.where, { field: "state", op: "eq", value: t.state }, t.lane),
    after: t.after,
    min_seq: a,
    limit: n
  };
}
function At(e, t) {
  const a = /* @__PURE__ */ new Map();
  let n, o = !1, i;
  async function u() {
    const l = await e.boardRead(t, "list_views", { limit: 50, after: n });
    for (const f of Array.isArray(l.views) ? l.views : []) {
      if (!("view" in f)) continue;
      const m = f.view?.type;
      (m === "kanban_board" || m === "kanban_backlog") && !a.has(m) && a.set(m, f);
    }
    n = l.after, o = !n;
  }
  return async (l) => {
    for (; !a.has(l) && !o; )
      i ??= u().finally(() => {
        i = void 0;
      }), await i;
    const f = a.get(l);
    if (f) {
      if (f.view.boards || l === "kanban_board" && f.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return f;
    }
    throw new Error(l === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
  };
}
function _n(e) {
  return e === "board" ? "kanban_board" : "kanban_backlog";
}
function Oa(e, t, a) {
  if (!(t === "backlog" && a.view.group_by))
    return e.runView(a.view_id, { limit: t === "board" ? Cn : In });
}
function ht(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function Ea(e, t, a, n) {
  return e.boardRead(t, "get", { item: { id: a }, include: n });
}
function Bt(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const La = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, Tn = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, Fa = ["card_badge", "drawer_panel", "board_panel", "filter"], za = ["read", "write", "delete", "admin"], ja = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function Xe(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Je(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function Na(e) {
  return !Xe(e) || !Je(e.id) || !Tn.test(e.id) || !Je(e.title) || !Je(e.plugin) || !Je(e.slot) || !Fa.includes(e.slot) || !Je(e.access) || !za.includes(e.access) || !Number.isSafeInteger(e.order) || !Je(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!Je(e.tag) || !La.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function Nt(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const a = e.filter(Na).sort((i, u) => i.order - u.order || (i.id < u.id ? -1 : i.id === u.id ? 0 : 1)), n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  return a.filter((i) => {
    const u = i.slot === "board_panel" ? i.target : i.id, l = n.get(i.slot) ?? 0;
    return !t[i.access] || o.has(u) || l >= 16 ? !1 : (o.add(u), n.set(i.slot, l + 1), !0);
  });
}
function qn(e, t) {
  const a = e.filter((n) => n.slot === "card_badge" && Pn(n, t));
  return { visible: a.slice(0, 2), overflow: a.slice(2) };
}
function Pn(e, t) {
  return e.target === "item" || e.target === "item:" + t;
}
function Va(e, t) {
  return {
    panels: e.filter((a) => a.slot === "drawer_panel" && Pn(a, t)),
    badges: qn(e, t).overflow
  };
}
function Rn(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: Bt(e) };
}
function bt(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((a) => bt(a, t + 1)) : Xe(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([a, n]) => /^[a-zA-Z][\w]*$/.test(a) && bt(n, t + 1));
}
function Wa(e, t) {
  if (e.slot !== "filter" || !Xe(t)) return;
  const a = e.target.indexOf(":"), n = e.target.slice(0, a), o = e.target.slice(a + 1);
  if (n === "scope")
    return t.id !== o || !Xe(t.where) || !bt(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(Xe) ? void 0 : { scope: { id: o, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !Je(t.field) || !Tn.test(t.field) || !Je(t.op) || !ja.has(t.op))) {
    if (n === "field" && t.field === o && bt(t.value))
      return { where: { field: o, op: t.op, value: t.value } };
    if (n === "operand" && Xe(t.value) && Object.keys(t.value).length === 1) {
      const i = t.value.$operand;
      return !Xe(i) || i.id !== o || !bt(i) ? void 0 : { where: { field: t.field, op: t.op, value: { $operand: i } } };
    }
  }
}
const An = {
  epic: "tabler:bolt",
  story: "tabler:bookmark",
  task: "tabler:square-check",
  bug: "tabler:bug",
  sub_task: "tabler:subtask"
}, Ot = {
  highest: "tabler:chevrons-up",
  high: "tabler:chevron-up",
  medium: "tabler:equal",
  low: "tabler:chevron-down",
  lowest: "tabler:chevrons-down"
};
function Da(e) {
  return An[e] ?? "tabler:point";
}
const Zt = ["blue", "violet", "amber", "success", "info"];
function Qt(e) {
  let t = 0;
  for (const a of e) t = Math.imul(t, 31) + a.charCodeAt(0) | 0;
  return Zt[Math.abs(t) % Zt.length];
}
function Ua(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const Ha = [
  .../* @__PURE__ */ new Set([
    ...Object.values(An),
    ...Object.values(Ot),
    "tabler:point",
    "tabler:flag",
    "tabler:user",
    "tabler:grip-vertical"
  ])
];
function Bn(e) {
  return "kanban-glyph-" + e.replace(/[^a-z0-9]+/gi, "-");
}
const et = ({ name: e }) => Wt(
  "svg",
  { class: "kanban-glyph", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
  [Wt("use", { href: "#" + Bn(e) })]
);
et.props = ["name"];
const Ka = {
  key: 0,
  class: "kanban-person"
}, Ja = ["title", "aria-label"], Ga = /* @__PURE__ */ ze({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, a = X(() => t.name || "Assigned"), n = X(() => Ua(t.name));
    return (o, i) => e.text ? (b(), P("span", Ka, [
      Q("span", {
        class: Ye(["kanban-assignee", "kanban-tone-" + r(Qt)(e.id)]),
        "aria-hidden": "true"
      }, [
        n.value ? (b(), P(_e, { key: 0 }, [
          Qe(ge(n.value), 1)
        ], 64)) : (b(), Z(r(et), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      Q("span", null, ge(a.value), 1)
    ])) : (b(), P("span", {
      key: 1,
      class: Ye(["kanban-assignee", "kanban-tone-" + r(Qt)(e.id)]),
      title: a.value,
      role: "img",
      "aria-label": a.value
    }, [
      n.value ? (b(), P(_e, { key: 0 }, [
        Qe(ge(n.value), 1)
      ], 64)) : (b(), Z(r(et), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, Ja));
  }
}), Ya = {
  key: 0,
  class: "kanban-priority-label"
}, Xa = ["data-priority"], Za = ["data-priority", "aria-label", "title"], Qa = /* @__PURE__ */ ze({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, a) => e.text ? (b(), P("span", Ya, [
      Q("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        H(r(et), {
          name: r(Ot)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, Xa),
      Qe(" " + ge(e.label ?? e.priority), 1)
    ])) : (b(), P("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      H(r(et), {
        name: r(Ot)[e.priority] ?? "tabler:flag"
      }, null, 8, ["name"])
    ], 8, Za));
  }
}), ei = ["data-type", "aria-label", "title"], ti = /* @__PURE__ */ ze({
  __name: "IssueType",
  props: {
    type: {},
    label: {}
  },
  setup(e) {
    return (t, a) => (b(), P("span", {
      class: "kanban-card-type",
      role: "img",
      "data-type": e.type,
      "aria-label": e.label ?? e.type,
      title: e.label ?? e.type
    }, [
      H(r(et), {
        name: r(Da)(e.type)
      }, null, 8, ["name"])
    ], 8, ei));
  }
}), ni = ["data-key", "data-card-id", "data-compact", "aria-busy"], ai = ["tabindex", "aria-label", "title"], ii = { dir: "auto" }, oi = { class: "kanban-card-meta" }, si = { class: "kanban-card-key" }, ri = {
  key: 1,
  class: "kanban-card-badges"
}, li = ["title"], ui = ["title"], ci = { key: 0 }, di = ["title", "aria-label"], fi = ["tabindex", "aria-label", "aria-describedby", "disabled"], en = /* @__PURE__ */ ze({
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
    const a = e, n = t, o = X(() => Bt(a.item)), i = X(() => qn(a.placements, a.item.type).visible), u = X(() => typeof a.item.values.priority == "string" ? a.item.values.priority : void 0), l = X(() => Rt(a.item.values.assignee)), f = X(() => {
      const m = a.item.values.labels;
      return Array.isArray(m) ? m.filter((s) => typeof s == "string") : [];
    });
    return (m, s) => (b(), P("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: s[6] || (s[6] = (_) => n("prefetch")),
      onPointerleave: s[7] || (s[7] = (_) => n("cancelPrefetch"))
    }, [
      Q("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + o.value,
        title: o.value,
        onFocus: s[0] || (s[0] = (_) => {
          n("focus"), n("prefetch");
        }),
        onBlur: s[1] || (s[1] = (_) => n("cancelPrefetch")),
        onClick: s[2] || (s[2] = (_) => n("open"))
      }, [
        Q("span", ii, ge(o.value), 1)
      ], 40, ai),
      Q("div", oi, [
        H(ti, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        Q("span", si, ge(e.item.key), 1),
        u.value ? (b(), Z(Qa, {
          key: 0,
          priority: u.value,
          label: e.context.priorityLabels[u.value]
        }, null, 8, ["priority", "label"])) : U("", !0),
        i.value.length || f.value.length || e.parent ? (b(), P("div", ri, [
          e.parent ? (b(), P("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(Bt)(e.parent)
          }, [
            Q("span", null, ge(e.parent.key), 1)
          ], 8, li)) : f.value.length ? (b(), P("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + f.value.join(", ")
          }, [
            Q("span", null, ge(f.value[0]), 1),
            f.value.length > 1 ? (b(), P("b", ci, "+" + ge(f.value.length - 1), 1)) : U("", !0)
          ], 8, ui)) : U("", !0),
          (b(!0), P(_e, null, Ne(i.value, (_) => (b(), Z(yt, {
            key: _.id,
            placement: _,
            input: { item: r(Rn)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : U("", !0),
        typeof e.item.values.story_points == "number" ? (b(), P("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, ge(e.item.values.story_points), 9, di)) : U("", !0),
        l.value ? (b(), Z(Ga, {
          key: 3,
          id: l.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : U("", !0)
      ]),
      e.writable ? (b(), P("button", {
        key: 0,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-card-menu",
        tabindex: e.tabIndex,
        "aria-label": "Move " + e.item.key,
        "aria-describedby": e.moveHelp,
        "aria-haspopup": "menu",
        disabled: e.pending,
        title: "Drag to move, or click for move options",
        onPointerdown: s[3] || (s[3] = (_) => n("pointer", _)),
        onKeydown: s[4] || (s[4] = (_) => n("pickup", _)),
        onClick: s[5] || (s[5] = (_) => n("menu", _))
      }, [
        H(r(et), { name: "tabler:grip-vertical" })
      ], 40, fi)) : U("", !0)
    ], 40, ni));
  }
}), On = 8, vi = 18;
function En(e, t, a, n, o, i) {
  const u = Math.max(0, Math.floor(e / a) - 1), l = Math.min(n, u + o, Math.ceil((e + t) / a) + 1);
  return Array.from({ length: Math.max(0, l - u) }, (m, s) => s + u);
}
function mi(e, t, a, n, o) {
  return En(e, t, a, n, On);
}
function bi(e, t, a, n, o) {
  return En(e, t, a, n, vi);
}
function pi(e, t, a, n, o, i = "after") {
  if (e === o) return;
  const u = n.filter((_) => _ !== e), l = o === void 0 ? -1 : u.indexOf(o);
  if (o !== void 0 && l < 0) return;
  const f = l < 0 ? u.length : l + (i === "after" ? 1 : 0), m = u[f], s = u[f - 1];
  if (!(t === a && (n.indexOf(e) === f || !m && !s)))
    return { item: e, source: t, target: a, ...s ? { after: s } : {}, ...m ? { before: m } : {} };
}
const Ge = (e, t, a) => Math.max(t, Math.min(a, e)), dt = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", Mt = (e) => ({ x: e.clientX, y: e.clientY });
function tn(e, t, a) {
  const n = Math.min(48, (a - t) / 3);
  return e < t + n ? -Math.round(18 * Ge((t + n - e) / n, 0, 1)) : e > a - n ? Math.round(18 * Ge((e - a + n) / n, 0, 1)) : 0;
}
function hi(e) {
  const t = ce(), a = N(), n = ce(), o = ce(), i = N(!1), u = N(""), l = N(!1);
  let f, m = 0, s, _, T, O, J = !1;
  const A = (c) => e.columns().find((d) => d.id === c), C = (c) => e.columns().findIndex((d) => d.id === c), p = (c) => e.columnElement(C(c))?.querySelector(".kanban-column-body");
  function V(c) {
    T = c, a.value ? a.value.style.transform = dt(c) : o.value && (o.value = { ...o.value, transform: dt(c) });
  }
  function Y(c) {
    T = { x: c.left, y: c.top }, o.value = { width: c.width + "px", height: c.height + "px", transform: dt(T) };
  }
  function K(c) {
    const d = t.value;
    !d || d.target.column === c.column && d.target.row === c.row || (t.value = { ...d, target: c }, d.target.column !== c.column && e.hold([.../* @__PURE__ */ new Set([d.source.column, c.column])]), u.value = A(c.column)?.title + ", position " + (c.row + 1) + ".");
  }
  function Te(c, d, y, j) {
    t.value = { item: c, source: d, target: d, keyboard: j }, n.value = c, Y(y), e.hold([d.column]), u.value = "Picked up " + c.key + ". " + A(d.column)?.title + ", position " + (d.row + 1) + ".", j && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function oe(c, d, y) {
    if (c.button !== 0 || !c.isPrimary || f || t.value || l.value || !e.canMove(y.id)) return;
    const j = c.currentTarget.closest("[data-card-id]");
    if (!j) return;
    const R = Mt(c);
    f = {
      id: c.pointerId,
      source: d,
      item: y,
      rect: j.getBoundingClientRect(),
      start: R,
      point: R,
      overBoard: !0,
      rtl: getComputedStyle(j).direction === "rtl"
    };
  }
  function fe(c) {
    const d = f;
    if (!(!d || c.pointerId !== d.id)) {
      if (d.point = Mt(c), !t.value) {
        if (Math.hypot(d.point.x - d.start.x, d.point.y - d.start.y) < 5) return;
        e.viewport.value?.setPointerCapture(d.id), Te(d.item, d.source, d.rect, !1);
      }
      m || (m = requestAnimationFrame(ye));
    }
  }
  function Fe(c, d) {
    const y = e.viewport.value;
    if (!y) return;
    const { x: j, y: R } = c.point, D = y.getBoundingClientRect();
    if (c.overBoard = j >= D.left && j <= D.right && R >= D.top && R <= D.bottom, !c.overBoard) return;
    const ve = y.scrollLeft, Se = c.rtl ? D.right - j - ve : j - D.left + ve, de = Ge(Math.floor(Se / e.columnStride()), 0, e.columns().length - 1), me = e.columns()[de], ne = e.columnElement(de)?.querySelector(".kanban-column-body");
    if (!me || !ne) return;
    const $e = ne.getBoundingClientRect(), Me = ne.scrollTop, x = e.rowStride(), M = me.items.length - +(me.id === d.source.column);
    let B = R - $e.top - e.rowGap() + Me;
    const z = d.target.column === me.id ? d.target.row : void 0;
    z !== void 0 && B >= z * x && (B = Math.max(z * x, B - x)), K({ column: me.id, row: Ge(Math.floor(B / x + 0.5), 0, M) });
    const ae = tn(j, D.left, D.right), Ce = tn(R, $e.top, D.bottom), je = ae ? y.scrollWidth - y.clientWidth : 0, Ve = ae ? Ge(ve + ae, c.rtl ? -je : 0, c.rtl ? 0 : je) : ve, Be = Ce ? Ge(Me + Ce, 0, ne.scrollHeight - ne.clientHeight) : Me;
    return { viewport: y, scroll: ne, oldX: ve, oldY: Me, nextX: Ve, nextY: Be };
  }
  function ye() {
    m = 0;
    const c = f, d = t.value;
    if (!c || !d) return;
    const y = Fe(c, d);
    if (Pe(c), !y) return;
    const { oldX: j, oldY: R, nextX: D, nextY: ve } = y;
    j !== D && (y.viewport.scrollLeft = D), R !== ve && (y.scroll.scrollTop = ve), (j !== D || R !== ve) && (m = requestAnimationFrame(ye));
  }
  function Pe(c) {
    V({
      x: c.rect.left + c.point.x - c.start.x,
      y: c.rect.top + c.point.y - c.start.y
    });
  }
  function xe() {
    f && e.viewport.value?.hasPointerCapture(f.id) && e.viewport.value.releasePointerCapture(f.id), f = void 0, cancelAnimationFrame(m), m = 0;
  }
  function qe(c) {
    const d = f;
    if (!d || c.pointerId !== d.id) return;
    const y = t.value;
    y && c.type === "pointerup" && (d.point = Mt(c), Fe(d, y), Pe(d)), xe(), y && (c.type === "pointerup" && d.overBoard ? he() : g());
  }
  function Ae(c) {
    const d = p(c.column);
    if (!d) return;
    const y = d.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!y) return;
    const j = y.top + c.row * e.rowStride(), R = d.getBoundingClientRect(), D = e.viewport.value?.getBoundingClientRect();
    if (!(!D || j + e.rowStride() < R.top || j > R.bottom || y.right < D.left || y.left > D.right))
      return { x: y.left, y: j };
  }
  async function be(c) {
    const d = a.value;
    if (!d || s?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const y = c ? { transform: dt(c) } : { opacity: 0 };
    _?.cancel(), _ = d.animate([{ transform: dt(T) }, y], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await _.finished.catch(() => {
    }), c && V(c), _?.cancel();
  }
  function re(c, d, y) {
    const R = y.items.filter((D) => D.id !== c.item.id)[c.target.row];
    return pi(
      c.item.id,
      d.state,
      y.state,
      y.items.map((D) => D.id),
      R?.id,
      R ? "before" : "after"
    );
  }
  function Ee() {
    o.value = void 0, n.value = void 0, i.value = !1;
  }
  async function g(c = !0) {
    const d = t.value;
    if (!d || l.value) return;
    xe(), l.value = !0, t.value = void 0, e.hold([]), await He(), await be(Ae(d.source)), Ee(), u.value = "Move cancelled.", l.value = !1;
    const y = A(d.source.column);
    c && d.keyboard && y && await e.focus(d.item.id, y.state);
  }
  function G() {
    const c = t.value;
    if (!O || !c) return;
    const d = A(c.source.column), y = A(c.target.column);
    (!d || !y || (O.sequence === void 0 ? d !== O.source && y !== O.target : (d.asOf ?? -1) >= O.sequence && (y.asOf ?? -1) >= O.sequence)) && (t.value = void 0, O = void 0, l.value = !1);
  }
  le(e.columns, G);
  async function he() {
    const c = t.value;
    if (!c || l.value) return;
    const d = A(c.source.column), y = A(c.target.column), j = d && y && re(c, d, y);
    if (!d || !y || !j || !e.canMove(c.item.id)) {
      await g();
      return;
    }
    l.value = !0;
    const R = Ae(c.target);
    t.value = { ...c, placed: !0 }, e.hold([]);
    const D = e.move(j);
    await He(), await be(R), i.value = !0;
    const ve = await D;
    if (!J) {
      if (ve.status === "applied") {
        Ee(), u.value = "Moved " + c.item.key + " to " + y.title + ".", O = { sequence: ve.sequence, source: d, target: y }, G(), c.keyboard && await e.focus(c.item.id, y.state);
        return;
      }
      i.value = !1, t.value = void 0, await He(), await be(Ae(c.source)), Ee(), u.value = ve.status === "fields" ? "Complete the required fields to move " + c.item.key + "." : "Move refused. " + c.item.key + " returned to " + d.title + ".", l.value = !1, c.keyboard && ve.status !== "fields" && await e.focus(c.item.id, d.state);
    }
  }
  function E(c, d, y) {
    if (c.key !== " " || t.value || l.value || !e.canMove(y.id)) return;
    const j = c.currentTarget.closest("[data-card-id]");
    j && (c.preventDefault(), c.stopPropagation(), Te(y, d, j.getBoundingClientRect(), !0));
  }
  async function F(c) {
    const d = t.value;
    if (!d?.keyboard || d.placed || l.value) return;
    const { key: y } = c;
    if (y === "Tab") {
      g(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(y)) return;
    if (c.preventDefault(), y === " " || y === "Enter") {
      await he();
      return;
    }
    const j = y === "ArrowLeft" || y === "ArrowRight", R = y === "ArrowLeft" || y === "ArrowUp" ? -1 : 1, D = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", ve = C(d.target.column), Se = e.columns()[Ge(ve + (j ? R * (D ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!Se) return;
    const de = Ge(d.target.row + (j ? 0 : R), 0, Se.items.length - +(Se.id === d.source.column));
    K({ column: Se.id, row: de }), await e.reveal(Se.id, de);
    const me = Ae({ column: Se.id, row: de });
    me && t.value?.target.column === Se.id && t.value.target.row === de && V(me);
  }
  function ee(c) {
    c.key !== "Escape" || !t.value || l.value || (c.preventDefault(), c.stopPropagation(), g());
  }
  function te() {
    t.value && !l.value ? g(!1) : f && xe();
  }
  return le([e.viewport, e.active], ([c, d], y, j) => {
    const R = c?.ownerDocument.defaultView;
    !d || !R || (s = R, R.addEventListener("pointermove", fe, { passive: !0 }), R.addEventListener("pointerup", qe), R.addEventListener("pointercancel", qe), R.addEventListener("keydown", ee, !0), R.addEventListener("blur", te), j(() => {
      R.removeEventListener("pointermove", fe), R.removeEventListener("pointerup", qe), R.removeEventListener("pointercancel", qe), R.removeEventListener("keydown", ee, !0), R.removeEventListener("blur", te), xe(), t.value && !l.value && g(!1);
    }));
  }, { flush: "post" }), tt(() => {
    J = !0, xe(), _?.cancel(), e.hold([]);
  }), { pick: t, moving: l, lift: a, liftItem: n, liftBox: o, landing: i, announcement: u, begin: oe, pickup: E, keyboard: F, finish: he, start: Te, setTarget: K };
}
const gi = {
  key: 0,
  class: "kanban-window-tools"
}, yi = {
  key: 1,
  class: "kanban-status-nav",
  "aria-label": "Jump to status"
}, ki = ["data-moving", "data-compact"], wi = { class: "kanban-column-head" }, xi = ["data-status-tone"], Si = ["title"], Mi = ["aria-label"], $i = ["onScrollPassive"], Ci = ["onKeydown"], Ii = {
  key: 1,
  class: "kanban-drop-slot",
  "aria-hidden": "true"
}, _i = {
  key: 0,
  class: "kanban-column-footer"
}, Ti = {
  key: 0,
  role: "alert"
}, qi = {
  key: 1,
  class: "kanban-column-empty"
}, Pi = ["id"], Ri = {
  class: "kanban-visually-hidden",
  role: "status"
}, nn = 2, Ai = /* @__PURE__ */ ze({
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
    const n = e, o = a, i = N(), u = N(), l = ce([]), f = N(0), m = N(0), s = N(0), _ = N(), T = ce(/* @__PURE__ */ new Map()), O = Lt(), J = N(0), A = N(0), C = X(() => (n.compact ? 60 : 80) + A.value), p = X(() => f.value <= 520), V = N(0);
    le(f, (v) => {
      (!n.frozen || !V.value) && (V.value = v);
    }, { immediate: !0 });
    const Y = X(() => Math.max(
      (p.value ? 260 : 216) + J.value,
      (V.value + J.value) / Math.min(5, n.columns.length || 1)
    )), K = X(() => Math.max(f.value, Y.value * n.columns.length - J.value)), Te = X(() => {
      const v = n.openIssueState;
      if (!v) return -1;
      const k = typeof v == "string" ? [v] : Object.values(v);
      return n.columns.findIndex((S) => k.includes(S.state));
    });
    le([Te, f, Y], ([v]) => {
      v >= 0 && f.value && Ce(v);
    }, { flush: "post" });
    const oe = hi({
      viewport: i,
      active: () => n.active,
      columns: () => n.columns,
      columnElement: ae,
      columnStride: () => Y.value,
      rowStride: () => C.value,
      rowGap: () => A.value,
      canMove: me,
      hold: (v) => o("hold", v),
      move: (v) => n.move(v),
      reveal: je,
      focus: (v, k) => Ve(v, k, !0)
    }), { pick: fe, moving: Fe, lift: ye, liftItem: Pe, liftBox: xe, landing: qe, announcement: Ae } = oe, be = X((v) => {
      if (!f.value || !m.value) return [];
      const k = mi(s.value, f.value, Y.value, n.columns.length), S = fe.value ? [fe.value.source.column, fe.value.target.column].map((I) => n.columns.findIndex((w) => w.id === I)) : [];
      for (const I of new Set(S))
        if (!(I < 0 || k.includes(I))) {
          if (k.length === On) {
            const w = k.find((q) => q * Y.value < s.value - Y.value && !S.includes(q)) ?? [...k].reverse().find((q) => !S.includes(q));
            w !== void 0 && k.splice(k.indexOf(w), 1);
          }
          k.push(I);
        }
      return S.length && k.sort((I, w) => I - w), v?.length === k.length && k.every((I, w) => I === v[w]) ? v : k;
    }), re = ce([]);
    let Ee = 0;
    function g() {
      Ee = 0;
      const v = be.value, k = re.value.filter((q) => v.includes(q)), S = v.filter((q) => !k.includes(q)), I = (q) => q * Y.value < s.value + f.value && (q + 1) * Y.value > s.value, w = [...S.filter(I), ...S.filter((q) => !I(q))].slice(0, nn);
      re.value = [...k, ...w].sort((q, ie) => q - ie), S.length > w.length && (Ee = requestAnimationFrame(g));
    }
    le(be, (v) => {
      cancelAnimationFrame(Ee), Ee = 0, v.filter((S) => !re.value.includes(S)).length <= nn || !re.value.length || fe.value ? re.value = v : g();
    }, { immediate: !0 });
    const G = X(() => s.value === 0 ? n.columns[0]?.id : s.value >= K.value - f.value - 1 ? n.columns.at(-1)?.id : n.columns[Math.round(s.value / Y.value)]?.id), he = X(() => n.columns.map((v) => ({ id: v.id, title: v.title + " (" + v.count + ")" }))), E = X(() => new Map(n.columns.flatMap((v) => v.items.map((k) => [k.id, k]))));
    function F(v) {
      return v.parent ? E.value.get(v.parent) : void 0;
    }
    const ee = X(() => Object.fromEntries(n.context.statuses.map((v) => [v.id, $n(v)]))), te = X(() => re.value.find((v) => n.columns[v].items.length > 0));
    let c, d = 0, y = 0, j;
    const R = /* @__PURE__ */ new Map();
    le(() => re.value.map((v) => n.columns[v].id).join("\0"), () => {
      o("visible", re.value.map((v) => n.columns[v].id));
    }, { immediate: !0 }), le(() => n.columns, async (v, k) => {
      const S = new Map(T.value), I = C.value;
      for (const w of re.value) {
        const q = v[w], ie = k.find(($) => $.id === q.id), ue = ae(w)?.querySelector(".kanban-column-body");
        if (!ie || !ue || ie === q || !ue.scrollTop || fe.value?.source.column === q.id || fe.value?.target.column === q.id) continue;
        const ke = Math.floor(ue.scrollTop / I), pe = ie.items[ke], h = pe && q.items.findIndex(($) => $.id === pe.id);
        h !== void 0 && h >= 0 && ke !== h && S.set(q.id, ue.scrollTop + (h - ke) * I);
      }
      [...S].every(([w, q]) => T.value.get(w) === q) || await D(S);
    }), le(C, (v, k) => {
      const S = new Map([...T.value, ...R]);
      R.clear();
      for (const [I, w] of S) S.set(I, w * v / k);
      D(S);
    }), Kn(() => {
      const v = i.value;
      if (!v) return;
      const k = () => {
        const S = getComputedStyle(v);
        A.value = parseFloat(S.rowGap) || 0, J.value = parseFloat(S.columnGap) || 0, f.value = v.clientWidth, m.value = v.clientHeight;
      };
      k(), c = new ResizeObserver(([S]) => {
        !S || S.contentRect.width <= 0 || k();
      }), c.observe(v);
    }), le(() => n.active, (v) => {
      v || (cancelAnimationFrame(y), y = 0, R.clear(), j = void 0, d++, u.value?.hide());
    }), tt(() => {
      c?.disconnect(), cancelAnimationFrame(y), cancelAnimationFrame(Ee), d++;
    });
    async function D(v) {
      T.value = v, await He();
      for (const k of re.value) {
        const S = ae(k)?.querySelector(".kanban-column-body");
        S && (S.scrollTop = v.get(n.columns[k].id) ?? 0);
      }
    }
    const ve = X((v) => {
      const k = re.value.map(S);
      return v?.length === k.length && k.every((I, w) => I === v[w]) ? v : k;
      function S(I) {
        const w = n.columns[I], q = fe.value, ie = q?.source.column === w.id, ue = q?.target.column === w.id;
        let ke = -1;
        if (q && (ie || ue && q.placed)) {
          const We = q.source.row;
          ke = w.items[We]?.id === q.item.id ? We : w.items.findIndex((pt) => pt.id === q.item.id);
        }
        const pe = w.items.length - +(ke >= 0), h = q && ue ? Math.min(q.target.row, pe) : -1, $ = pe + +(h >= 0), L = bi(T.value.get(w.id) ?? 0, Math.max(0, m.value - 40), C.value, $), W = ie || ue ? q : void 0, Ie = q?.placed ? Number(ue && ke < 0) - Number(ie && !ue && ke >= 0) : 0, se = w.count + Ie, we = v?.find((We) => We.index === I);
        if (we?.column.items === w.items && we.preview === W && L.length === we.window.length && L[0] === we.window[0] && we.slots === $)
          return we.column === w ? we : { ...we, column: w, count: se };
        const zn = L.map((We) => {
          if (We === h) return { row: We, base: We, item: q?.placed ? q.item : void 0 };
          const pt = We - +(h >= 0 && We > h), Vt = pt + +(ke >= 0 && pt >= ke);
          return { row: We, base: Vt, item: w.items[Vt] };
        });
        return { column: w, index: I, rows: zn, window: L, slots: $, count: se, target: ue && !q?.placed, preview: W };
      }
    });
    function Se(v, k) {
      return _.value ? k.some(({ item: S }) => S?.id === _.value) ? _.value : "" : v === te.value ? "first" : "";
    }
    function de(v, k, S) {
      return _.value === v.id || !_.value && k === te.value && S === 0 ? 0 : -1;
    }
    function me(v) {
      return n.writable && !n.pendingIds.has(v);
    }
    function ne() {
      return i.value && getComputedStyle(i.value).direction === "rtl";
    }
    function $e(v, k) {
      R.set(v, k.currentTarget.scrollTop), x();
    }
    function Me(v) {
      j = Math.abs(v.currentTarget.scrollLeft), x();
    }
    function x() {
      y || (y = requestAnimationFrame(() => {
        if (y = 0, j !== void 0 && (s.value = j, j = void 0), R.size) {
          T.value = new Map([...T.value, ...R]);
          for (const [v, k] of R) o("window", v, Math.floor(k / C.value));
          R.clear();
        }
      }));
    }
    const M = {
      mounted(v, { value: k }) {
        const S = T.value.get(k);
        S && (v.scrollTop = S);
      }
    };
    async function B(v) {
      const k = i.value;
      v < 0 || !k || (s.value = Math.min(v * Y.value, k.scrollWidth - k.clientWidth), await He(), k.scrollLeft = ne() ? -s.value : s.value);
    }
    function z(v) {
      return B(n.columns.findIndex((k) => k.id === v));
    }
    function ae(v) {
      return i.value?.querySelector('[data-column-index="' + v + '"]');
    }
    function Ce(v) {
      const k = v * Y.value, S = Math.abs(i.value?.scrollLeft ?? 0);
      if (k < S || k + Y.value - J.value > S + f.value) return B(v);
    }
    async function je(v, k) {
      const S = n.columns.findIndex((q) => q.id === v);
      await Ce(S), await He();
      const I = ae(S)?.querySelector(".kanban-column-body");
      if (!I || k < 0) return;
      const w = k * C.value;
      w < I.scrollTop ? I.scrollTop = w : w + C.value > I.scrollTop + I.clientHeight && (I.scrollTop = w + C.value - I.clientHeight), T.value = new Map(T.value).set(v, I.scrollTop), await He();
    }
    async function Ve(v, k, S = !1) {
      const I = fe.value, w = I?.placed && I.item.id === v ? n.columns.find((pe) => pe.id === I.target.column) : n.columns.find((pe) => pe.items.some((h) => h.id === v)) ?? n.columns.find((pe) => pe.state === k);
      if (!w) {
        i.value?.focus();
        return;
      }
      const q = I?.placed && I.item.id === v ? I.target.row : w.items.findIndex((pe) => pe.id === v);
      await je(w.id, q);
      const ie = ae(n.columns.indexOf(w)), ue = '[data-card-id="' + CSS.escape(v) + '"] ' + (S ? ".kanban-card-menu" : ".kanban-card-title"), ke = ie?.querySelector(ue);
      if (!ke) {
        ie?.focus({ preventScroll: !0 });
        return;
      }
      _.value = v, ke.focus({ preventScroll: !0 });
    }
    t({ restore: Ve });
    function Be(v, k, S) {
      if (!(v.target instanceof HTMLElement) || !v.target.classList.contains("kanban-card-title")) return;
      let I = k, w = S;
      if (v.key === "ArrowDown") w++;
      else if (v.key === "ArrowUp") w--;
      else if (v.key === "ArrowRight") I += ne() ? -1 : 1;
      else if (v.key === "ArrowLeft") I += ne() ? 1 : -1;
      else return;
      const q = n.columns[I], ie = q?.items[Math.min(w, q.items.length - 1)];
      !q || !ie || (v.preventDefault(), Ve(ie.id, q.state));
    }
    async function Ke(v, k, S, I, w) {
      if (fe.value || Fe.value || !me(S)) return;
      const q = n.columns.findIndex((L) => L.id === k), ie = n.columns[q], ue = n.columns.find((L) => L.id === I);
      if (!ie || !ue) return;
      const ke = ie.items.findIndex((L) => L.id === S), pe = ie.items[ke], h = ae(q)?.querySelector('[data-card-id="' + CSS.escape(S) + '"]');
      if (!h || !pe) return;
      const $ = w ? Math.max(0, Math.min(ke + w, ie.items.length - 1)) : ue.items.length;
      oe.start(pe, { column: ie.id, row: ke }, h.getBoundingClientRect(), v.detail === 0), oe.setTarget({ column: ue.id, row: $ }), await je(ue.id, $), await oe.finish();
    }
    async function rt(v, k, S, I) {
      const w = ++d, q = k.items.length, ie = [
        { label: "Move up", disabled: I === 0, command: () => Ke(v, k.id, S.id, k.id, -1) },
        { label: "Move down", disabled: I === q - 1, command: () => Ke(v, k.id, S.id, k.id, 1) }
      ];
      l.value = [...ie, { label: "Checking eligible statuses…", disabled: !0 }], u.value?.toggle(v);
      try {
        const ue = await n.destinations(S);
        if (w !== d) return;
        l.value = [...ie, ...ue.map((ke) => ({
          label: n.context.statusLabels[ke] ?? ke,
          command: () => {
            const pe = n.columns.find((h) => h.state === ke);
            pe && Ke(v, k.id, S.id, pe.id);
          }
        }))];
      } catch (ue) {
        w === d && (l.value = [...ie, { label: st(ue).message, disabled: !0 }]);
      }
    }
    function Ue(v) {
      const k = n.paging.get(v.id);
      return k === void 0 || k === !0 ? void 0 : st(k).message;
    }
    return (v, k) => (b(), P(_e, null, [
      (b(), Z(Ft, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && e.columns.length > 5 ? (b(), P("div", gi, [
          H(r(wt), {
            "model-value": G.value,
            options: he.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": z
          }, null, 8, ["model-value", "options"])
        ])) : e.active && p.value && e.columns.length > 1 ? (b(), P("nav", yi, [
          (b(!0), P(_e, null, Ne(e.columns, (S) => (b(), Z(r(Oe), {
            key: S.id,
            label: S.title,
            "aria-current": G.value === S.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: "secondary",
            onClick: (I) => z(S.id)
          }, null, 8, ["label", "aria-current", "onClick"]))), 128))
        ])) : U("", !0)
      ], 8, ["to", "disabled"])),
      Q("section", {
        ref_key: "viewport",
        ref: i,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(fe) || r(Fe) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: Me,
        onKeydown: k[3] || (k[3] = //@ts-ignore
        (...S) => r(oe).keyboard && r(oe).keyboard(...S))
      }, [
        Q("div", {
          class: "kanban-board-track",
          style: lt({ width: K.value + "px" })
        }, [
          (b(!0), P(_e, null, Ne(ve.value, ({ column: S, index: I, rows: w, slots: q, count: ie, target: ue }, ke, pe, h) => {
            const $ = [
              S,
              I,
              w,
              q,
              ie,
              ue,
              Y.value,
              C.value,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              Se(I, w),
              ...w.map(({ item: W }) => W && e.person(W)),
              ...w.map(({ item: W }) => W && F(W))
            ];
            if (h && h.el && h.key === S.id && Jn(h, $)) return h;
            const L = (b(), P("section", {
              key: S.id,
              class: "kanban-column kx-focus-outline",
              style: lt({ width: Y.value - J.value + "px", insetInlineStart: I * Y.value + "px" }),
              "data-state": S.state,
              "data-column-index": I,
              "data-drop-target": ue || void 0,
              "aria-label": S.title,
              tabindex: "-1"
            }, [
              Q("header", wi, [
                Q("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": ee.value[S.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, xi),
                Q("h2", {
                  title: S.title
                }, ge(S.title), 9, Si),
                Q("span", {
                  class: "kanban-column-count",
                  "aria-label": ie + " issues"
                }, ge(ie), 9, Mi)
              ]),
              vt((b(), P("div", {
                class: "kanban-column-body",
                onScrollPassive: (W) => $e(S.id, W)
              }, [
                Q("div", {
                  class: "kanban-row-track",
                  style: lt({ height: q * C.value + "px" })
                }, [
                  (b(!0), P(_e, null, Ne(w, ({ row: W, base: Ie, item: se }) => (b(), P("div", {
                    key: se?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: lt({
                      insetBlockStart: Ie * C.value + "px",
                      height: C.value - A.value + "px",
                      transform: W === Ie ? void 0 : "translateY(" + (W - Ie) * C.value + "px)"
                    }),
                    onKeydown: (we) => se && Be(we, I, W)
                  }, [
                    se ? (b(), Z(en, {
                      key: 0,
                      item: se,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(se.id),
                      person: e.person(se),
                      parent: F(se),
                      "move-help": r(O),
                      "tab-index": de(se, I, W),
                      onOpen: (we) => o("open", se),
                      onFocus: (we) => _.value = se.id,
                      onPrefetch: (we) => o("prefetch", se.id),
                      onCancelPrefetch: k[0] || (k[0] = (we) => o("cancelPrefetch")),
                      onMenu: (we) => rt(we, S, se, W),
                      onPickup: (we) => r(oe).pickup(we, { column: S.id, row: W }, se),
                      onPointer: (we) => r(oe).begin(we, { column: S.id, row: W }, se)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (b(), P("div", Ii))
                  ], 44, Ci))), 128))
                ], 4),
                S.after ? (b(), P("div", _i, [
                  Ue(S) ? (b(), P("p", Ti, ge(Ue(S)), 1)) : U("", !0),
                  H(r(Oe), {
                    label: Ue(S) ? "Retry" : "Load more issues",
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(S.id) === !0,
                    onClick: (W) => o("more", S)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : q ? U("", !0) : (b(), P("p", qi, [
                  H(r(Le), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  k[4] || (k[4] = Qe(" No issues", -1))
                ]))
              ], 40, $i)), [
                [M, S.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return L.memo = $, L;
          }, k, 1), 128))
        ], 4)
      ], 40, ki),
      r(xe) && r(Pe) ? vt((b(), P("div", {
        key: 0,
        ref_key: "lift",
        ref: ye,
        class: "kanban-drag-lift",
        style: lt(r(xe)),
        inert: "",
        "aria-hidden": "true"
      }, [
        H(en, {
          item: r(Pe),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(Pe)),
          parent: F(r(Pe)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [gt, !r(qe)]
      ]) : U("", !0),
      Q("span", {
        id: r(O),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, Pi),
      Q("span", Ri, ge(r(Ae)), 1),
      H(r(Xn), {
        ref_key: "menu",
        ref: u,
        model: l.value,
        popup: ""
      }, null, 8, ["model"])
    ], 64));
  }
});
function an(e, t, a = []) {
  const { item: n, access: o, transitions: i, field_edit: u } = e;
  if (!o.write || n.id !== t.item || n.state !== t.source) return;
  const l = t.before || t.after ? [{
    op: "rank",
    item: n.id,
    ...t.before ? { before: t.before } : {},
    ...t.after ? { after: t.after } : {}
  }] : [];
  if (t.source === t.target)
    return l.length ? (l[0].expect_version = n.version, { operations: l, required: [] }) : void 0;
  const f = i?.find((s) => !s.region && s.to === t.target);
  if (!f) return;
  const m = [.../* @__PURE__ */ new Set([...f.require ?? [], ...a])].filter((s) => n.values[s] == null);
  if (!m.some((s) => u?.[s] !== "editable"))
    return {
      operations: [{ op: "transition", item: n.id, transition: f.id, expect_version: n.version }, ...l],
      required: m
    };
}
const Bi = { class: "kanban-filter-fields" }, Oi = ["for"], Ei = {
  key: 0,
  class: "kanban-filter-chips",
  role: "group",
  "aria-label": "Active filters"
}, Li = /* @__PURE__ */ ze({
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
    const a = e, n = t, o = N(), i = N(), u = N(!1), l = Lt(), f = X(() => {
      const A = a.context.fields.filter(Ra), C = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((p) => ({ id: p.id, label: p.title })) },
        { id: "state", title: "Status", options: a.context.statuses.map((p) => ({ id: p.id, label: p.name })) },
        ...A.filter((p) => p.code === "priority" && p.options?.length).map((p) => ({ id: p.code, title: p.title ?? p.code, options: p.options ?? [] }))
      ];
      for (const p of a.placements) {
        if (p.slot !== "filter" || p.tag || !p.target.startsWith("field:")) continue;
        const V = p.target.slice(6);
        if (C.some((K) => K.id === V)) continue;
        const Y = a.context.fields.find((K) => K.code === V)?.options;
        Y?.length && C.push({ id: V, title: p.title, options: Y });
      }
      return C;
    }), m = X(() => a.placements.filter((A) => A.slot === "filter" && A.tag));
    function s(A, C) {
      const p = a.selection.filter((V) => V.id !== A);
      C && p.push(C), n("apply", p);
    }
    function _(A) {
      const C = a.selection.find((p) => p.id === A)?.selection.where;
      return C && "value" in C ? C.value : void 0;
    }
    function T(A, C) {
      const p = A.options.find((V) => V.id === C);
      s(A.id, p ? {
        id: A.id,
        label: A.title + ": " + (p.label ?? p.id),
        selection: { where: { field: A.id, op: "eq", value: p.id } }
      } : void 0);
    }
    function O(A, C) {
      if (C === null) return s(A.id);
      const p = Wa(A, C);
      p && s(A.id, { id: A.id, label: A.title, selection: p });
    }
    function J() {
      u.value = !0, i.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (A, C) => (b(), P(_e, null, [
      (b(), Z(Ft, {
        to: e.control,
        disabled: !e.control
      }, [
        Q("div", {
          ref_key: "anchor",
          ref: i,
          class: "kanban-filter-anchor"
        }, [
          H(r(Oe), {
            class: "kanban-filter-trigger",
            label: "Filter",
            badge: e.selection.length ? String(e.selection.length) : void 0,
            "aria-label": "Filter" + (e.selection.length ? ", " + e.selection.length + " active" : ""),
            "aria-haspopup": "dialog",
            "aria-expanded": u.value,
            title: "Filter issues",
            type: "button",
            severity: "secondary",
            outlined: "",
            onClick: C[0] || (C[0] = ft((p) => o.value?.toggle(p), ["stop"]))
          }, {
            icon: Re(({ class: p }) => [
              H(r(Le), {
                icon: "tabler:filter",
                class: Ye(p),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded"]),
          H(r(Zn), {
            ref_key: "popover",
            ref: o,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": "Issue filters",
            onShow: J,
            onHide: C[1] || (C[1] = (p) => u.value = !1)
          }, {
            default: Re(() => [
              Q("div", Bi, [
                (b(!0), P(_e, null, Ne(f.value, (p) => (b(), P("div", {
                  key: p.id,
                  class: "kanban-filter-field"
                }, [
                  Q("label", {
                    for: r(l) + "-" + p.id
                  }, ge(p.title), 9, Oi),
                  H(r(wt), {
                    "input-id": r(l) + "-" + p.id,
                    "model-value": _(p.id),
                    options: p.options,
                    "option-label": "label",
                    "option-value": "id",
                    "aria-label": p.title,
                    placeholder: "Any",
                    size: "small",
                    fluid: "",
                    "show-clear": "",
                    "append-to": "self",
                    "onUpdate:modelValue": (V) => T(p, V)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (b(!0), P(_e, null, Ne(m.value, (p) => (b(), Z(yt, {
                  key: p.id,
                  placement: p,
                  input: { board: e.board, target: p.target, selection: e.selection.find((V) => V.id === p.id)?.selection },
                  onFilter: (V) => O(p, V)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 512)
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (b(), P("div", Ei, [
        (b(!0), P(_e, null, Ne(e.selection, (p) => (b(), Z(r(Oe), {
          key: p.id,
          label: p.label,
          "icon-pos": "right",
          "aria-label": "Remove " + p.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (V) => s(p.id)
        }, {
          icon: Re(() => [
            H(r(Le), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (b(), Z(r(Oe), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: C[2] || (C[2] = (p) => n("apply", []))
        })) : U("", !0)
      ])) : U("", !0)
    ], 64));
  }
});
function on(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function Fi(e, t, a) {
  const n = await e.boardRead(t, "apply", a), o = (n.outcomes ?? []).find((i) => i.status !== "applied" && i.status !== "unchanged");
  if (o) {
    const i = o.findings?.[0]?.code ?? o.error?.code ?? o.status, u = new De({ code: i, retryable: !1 }, o.status === "denied" ? 403 : 409), l = i === "version_mismatch" ? "This issue changed. Open it again to review the latest version before saving." : o.findings?.[0]?.message;
    throw l && (u.message = l), u;
  }
  if (!n.outcomes?.length) throw new De({ retryable: !0 });
  return n;
}
const Et = 200, sn = Et - mt;
function zi(e, t, a) {
  if (e)
    for (let n = e.length - 1; n >= 0; n--) {
      const o = e[n];
      if (o.row <= t && o.row < a) return o;
    }
}
function rn(e, t, a) {
  const n = /* @__PURE__ */ new Set();
  return [...e, ...t].filter((o) => !n.has(o.id) && !!n.add(o.id)).slice(0, a);
}
function ji(e, t) {
  let a = e.items.length === t.items.length;
  const n = e.items.map((o, i) => {
    const u = t.items[i];
    return u?.id === o.id && u.version === o.version ? u : (a = !1, o);
  });
  return a ? t.items : n;
}
function Ni(e, t) {
  return t == null ? { field: e, op: "is_null", value: !0 } : { field: e, op: "eq", value: t };
}
function $t(e, t, a, n) {
  const o = new Map(t.filter((u) => typeof u.value == "string").map((u) => [u.value, u]));
  return [.../* @__PURE__ */ new Set([...e.statuses.map((u) => u.id), ...o.keys()])].map((u) => {
    const l = o.get(u);
    return {
      id: n ? JSON.stringify([n, u]) : u,
      state: u,
      title: e.statusLabels[u] ?? u,
      count: l?.count ?? 0,
      items: l?.items ?? [],
      after: l?.after,
      lane: n,
      asOf: a
    };
  });
}
function Vi(e, t, a) {
  if (!a) return [{ id: "", columns: $t(e, t.groups ?? [], t.as_of) }];
  const n = /* @__PURE__ */ new Map();
  for (const i of t.groups ?? [])
    for (const u of i.groups ?? []) {
      const l = JSON.stringify(u.value ?? null), f = n.get(l) ?? { value: u.value, buckets: [] };
      f.buckets.push({ ...u, value: i.value, field: "state" }), n.set(l, f);
    }
  const o = e.fields.find((i) => i.code === a);
  return n.size ? Array.from(n, ([i, u]) => {
    const l = u.value, f = l == null ? "No " + (o?.title ?? a) : o?.options?.find((m) => m.id === l)?.label ?? String(l);
    return { id: i, title: f, columns: $t(e, u.buckets, t.as_of, Ni(a, l)) };
  }) : [{ id: "", columns: $t(e, [], t.as_of) }];
}
function Wi(e) {
  const t = /* @__PURE__ */ new Map(), a = ce([]), n = ce(), o = ce([]), i = ce(), u = ce([void 0]), l = N(0), f = ce(), m = N(!1), s = N(!1), _ = ce(/* @__PURE__ */ new Map()), T = X(() => Jt(e.schema(), n.value)), O = zt(), J = ce([]), A = ce(/* @__PURE__ */ new Set());
  let C = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), V = 0, Y = 0, K = 0;
  const Te = () => ({
    filters: a.value,
    saved: n.value,
    lanes: o.value,
    backlog: i.value,
    anchors: u.value,
    backlogIndex: l.value,
    visible: J.value,
    subgroupLimited: s.value,
    columnEdges: C,
    rowOffsets: p,
    sequence: Y
  }), oe = /* @__PURE__ */ new Map();
  let fe = e.firstView;
  function Fe(E, F = !1) {
    ot(E) && (oe.clear(), t.clear(), ye(), F || e.accessLost()), f.value = E;
  }
  function ye() {
    V++, O(), Y = 0, n.value = void 0, J.value = [], A.value = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), o.value = [], i.value = void 0, u.value = [void 0], l.value = 0, f.value = void 0, s.value = !1, m.value = !1, _.value = /* @__PURE__ */ new Map();
  }
  const Pe = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  le([() => e.board().board_id, () => e.schema().generation, e.tab], ([E, F, ee], [te, c, d]) => {
    E !== te && (K = 0), E !== te || F !== c ? (oe.clear(), t.clear()) : oe.set(d, Te()), a.value = [], ye();
    const y = oe.get(ee);
    y && (a.value = y.filters, n.value = y.saved, o.value = y.lanes, i.value = y.backlog, u.value = y.anchors, l.value = y.backlogIndex, J.value = y.visible, s.value = y.subgroupLimited, C = y.columnEdges, p = y.rowOffsets, Y = y.sequence);
  }, { flush: "sync" }), le(() => e.board().access.read, (E) => {
    E || (oe.clear(), ye());
  }, { flush: "sync" }), tt(() => {
    V++, O();
  });
  function xe(E) {
    a.value = E, ye();
  }
  function qe(E) {
    return Math.max(Y, K, E ?? 0) || void 0;
  }
  function Ae(E) {
    const F = e.tab();
    if (F !== "board" && F !== "backlog" || m.value) return;
    const ee = Math.max(K, E ?? 0), te = F === "backlog" ? !!i.value && i.value.as_of >= ee : !!o.value.length && o.value.every((c) => c.columns.every((d) => !J.value.length || J.value.includes(d.id) ? (d.asOf ?? 0) >= ee : !0));
    !f.value && te || be({ minSeq: E, revalidate: !1 });
  }
  async function be({ minSeq: E, revalidate: F, token: ee } = { revalidate: !1 }, te) {
    K = Math.max(K, E ?? 0), F && (oe.clear(), t.clear());
    const c = e.tab();
    if (c !== "board" && c !== "backlog") return;
    const d = e.board();
    if (!d.access.read) {
      ye();
      return;
    }
    const y = Pe(), j = O(), R = n.value, D = a.value, ve = !F && fe?.board === d.board_id && fe.tab === c ? fe : void 0;
    fe = void 0, m.value = !0, f.value = void 0;
    try {
      const Se = e.readView?.() ?? At(e.work, d.board_id), de = !F && t.get(y) || await (ve?.view ?? Se(_n(c)));
      if (!j()) return;
      R && Yt(d.board_id, e.schema().generation, R, D) !== Yt(d.board_id, e.schema().generation, de, D) && (o.value = [], i.value = void 0, u.value = [void 0], l.value = 0, C.clear(), p.clear()), t.set(y, de);
      const me = Gt(de, D), ne = qe(E), $e = ee ? { min_seq: ne, token: ee } : { min_seq: ne }, Me = ve && !D.length ? await ve.page : void 0;
      if (!j()) return;
      const x = !ee && Me && Me.as_of >= (ne ?? 0) ? Me : void 0;
      if (c === "backlog") {
        const M = te ?? l.value, B = u.value[M], z = In, ae = ht(x ?? (D.length || de.view.group_by ? await e.work.boardRead(d.board_id, "query", { ...me, limit: z, after: B, ...$e }) : await e.work.runView(de.view_id, { limit: z, after: B, ...$e })));
        if (!j()) return;
        i.value = ae, l.value = M, Y = Math.max(Y, ae.as_of);
      } else {
        const M = o.value.flatMap((I) => I.columns), B = M.filter((I) => J.value.includes(I.id) && !A.value.has(I.id)), z = de.view.sub_group_by, ae = !!M.length && !F && !z;
        if (ae && !B.length) return;
        const Ce = ae ? jt(me.where, { field: "state", op: "in", value: B.map((I) => I.state) }) : me.where, je = Math.min(Et, Math.max(Cn, ...B.map((I) => I.items.length))), Ve = { ...me, where: Ce, group_by: "state", sub_group_by: z, limit: je, ...$e };
        let Be = x ?? (ae || D.length ? await e.work.boardRead(d.board_id, "query", Ve) : await e.work.runView(de.view_id, { limit: je, ...$e }));
        if (!j()) return;
        const Ke = !!z && (Be.group_limited === !0 || !!Be.group_after);
        if (Ke && (Be = await e.work.boardRead(d.board_id, "query", { ...Ve, sub_group_by: void 0 }), !j()))
          return;
        ht(Be);
        const rt = Vi(Jt(e.schema(), de), Be, Ke ? void 0 : z), Ue = new Map(M.map((I) => [I.id, I])), v = new Set(B.map((I) => I.id)), k = await Promise.all(rt.map(async (I) => ({
          ...I,
          columns: await Promise.all(I.columns.map(async (w) => {
            const q = Ue.get(w.id);
            if (!q) return w;
            if (A.value.has(w.id) || ae && !v.has(w.id)) return q;
            if (F || (w.items = ji(w, q)), q.items.length <= Et || w.count <= w.items.length) return w;
            const ie = p.get(w.id) ?? 0, ue = v.has(w.id) && ie >= sn ? zi(C.get(w.id), ie, q.items.length) : void 0, ke = q.items.findIndex((se) => se.id === w.items.at(-1)?.id) + 1, pe = rn(w.items, q.items.slice(ke || w.items.length), w.count);
            if (!ue) return { ...w, items: pe, after: pe.length < w.count ? q.after : void 0 };
            const h = pe.findIndex((se) => se.id === ue.cursor.id) + 1 || ue.row, $ = Math.min(2 * mt, q.items.length - ue.row), L = ht(await e.work.boardRead(
              d.board_id,
              "query",
              { ...Xt(me, { ...w, after: ue.cursor }, ne, $), ...$e }
            )), W = rn([...pe.slice(0, h), ...L.items ?? []], pe.slice(h + $), w.count), Ie = h + $ >= pe.length ? L.after : q.after;
            return { ...w, items: W, after: W.length < w.count ? Ie : void 0 };
          }))
        })));
        if (!j()) return;
        const S = new Map(o.value.flatMap((I) => I.columns.map((w) => [w.id, w])));
        o.value = k.map((I) => ({
          ...I,
          columns: I.columns.map((w) => {
            const q = S.get(w.id), ie = q !== Ue.get(w.id) || _.value.get(w.id) === !0;
            return q && (ie || A.value.has(w.id)) ? q : w;
          })
        })), s.value = Ke, Y = Math.max(Y, Be.as_of);
      }
      n.value = de;
    } catch (Se) {
      j() && Fe(Se, F);
    } finally {
      j() && (m.value = !1);
    }
  }
  function re(E, F) {
    const ee = new Map(_.value);
    F === void 0 ? ee.delete(E) : ee.set(E, F), _.value = ee;
  }
  async function Ee(E) {
    if (_.value.get(E.id) === !0 || !E.after || !n.value) return;
    const F = V, ee = e.board().board_id, te = E.after, c = Xt(Gt(n.value, a.value), E, qe());
    re(E.id, !0);
    try {
      const d = ht(await e.work.boardRead(ee, "query", c));
      if (F !== V) return;
      const y = new Set(E.items.map((R) => R.id)), j = (d.items ?? []).filter((R) => !y.has(R.id));
      j.length && o.value.some((R) => R.columns.includes(E)) && C.set(E.id, [...C.get(E.id) ?? [], { row: E.items.length, cursor: te }]), o.value = o.value.map((R) => ({
        ...R,
        columns: R.columns.map((D) => D === E ? {
          ...D,
          after: d.after,
          items: [...D.items, ...j]
        } : D)
      })), Y = Math.max(Y, d.as_of), re(E.id);
    } catch (d) {
      if (F !== V) return;
      re(E.id, d), ot(d) && Fe(d);
    }
  }
  function g(E, F) {
    const ee = p.get(E) ?? 0;
    return p.set(E, F), F >= sn && Math.floor(F / mt) !== Math.floor(ee / mt);
  }
  function G(E) {
    return E.length ? m.value ? !0 : o.value.some((F) => F.columns.some((ee) => E.includes(ee.id) && (ee.asOf ?? 0) < K)) : !1;
  }
  async function he(E) {
    const F = i.value;
    if (!(m.value || !F)) {
      if (E === 1) {
        if (!F.after) return;
        u.value = [...u.value.slice(0, l.value + 1), F.after];
      } else if (!l.value) return;
      await be(void 0, l.value + E);
    }
  }
  return {
    context: T,
    lanes: o,
    backlog: i,
    backlogIndex: l,
    error: f,
    fetching: m,
    paging: _,
    subgroupLimited: s,
    visible: J,
    held: A,
    select: xe,
    activate: Ae,
    refresh: be,
    more: Ee,
    pageBacklog: he,
    visibleRow: g,
    visibleNeedsRefresh: G
  };
}
const Di = ["aria-label"], Ui = {
  key: 0,
  class: "kanban-view-notice",
  role: "status"
}, Hi = {
  key: 4,
  class: "kanban-board-pane"
}, Ki = /* @__PURE__ */ ze({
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
    const n = at(() => import("./BacklogEditor-DwZul5BJ.js")), o = at(() => import("./BacklogTable-sr0OI3sB.js")), i = e, u = a, l = ce([]), f = /* @__PURE__ */ new Map(), m = N(""), s = N(), _ = N(), T = N(), O = ce(), J = ce(/* @__PURE__ */ new Set()), A = ce(), C = ce(), p = ce(), V = X(() => i.board.access.read && i.board.access.write), Y = X(() => Nt(i.schema.extensions, i.board.access)), K = Wi({
      board: () => i.board,
      schema: () => i.schema,
      tab: () => i.route.tab,
      work: i.work,
      firstView: i.firstView,
      readView: () => i.readView,
      accessLost: () => {
        p.value = void 0, C.value = void 0, u("accessLost"), E(void 0, !0);
      }
    }), { context: Te, lanes: oe, backlog: fe, backlogIndex: Fe, error: ye, fetching: Pe, paging: xe, subgroupLimited: qe } = K, Ae = X(() => oe.value.find((x) => x.id === m.value) ?? oe.value[0]), be = X((x) => {
      if (!i.board.access.read) return;
      const M = i.schema.generation;
      if (i.route.tab !== "board") return x?.generation === M ? x : void 0;
      if (Ae.value) return { generation: M, lane: Ae.value, context: Te.value, paging: xe.value };
    }), re = X(() => oe.value.some((x) => x.columns.some((M) => M.count > 0))), Ee = X((x) => {
      if (i.route.tab !== "board" || !oe.value.length || l.value.length) return x;
      const M = new Map(Te.value.statuses.map((Ce) => [Ce.id, $n(Ce)]));
      let B = 0, z = 0, ae = 0;
      for (const { columns: Ce } of oe.value)
        for (const { count: je, state: Ve } of Ce) {
          const Be = M.get(Ve);
          Be !== "success" && (B += je), Be === "info" && (z += je), Be === "danger" && (ae += je);
        }
      return `${B.toLocaleString()} open · ${z.toLocaleString()} in progress · ${ae.toLocaleString()} blocked`;
    }), g = i.usePrincipalNames?.(() => ((i.route.tab === "backlog" ? fe.value?.items : Ae.value?.columns.filter((M) => K.visible.value.includes(M.id)).flatMap((M) => M.items)) ?? []).map((M) => Rt(M.values.assignee)));
    let G = !0;
    tt(() => {
      G = !1;
    });
    let he;
    function E(x, M = !1, B) {
      (i.invalidate ?? he?.invalidate)?.(x, M, B);
    }
    t({ refresh: K.refresh, boardSummary: Ee }), le(() => i.board.board_id, (x, M, B) => {
      if (i.invalidate) return;
      const z = xn(async (Ce) => {
        Ce.revalidate && await i.revalidate?.(), G && i.board.board_id === x && await K.refresh(Ce);
      });
      he = z;
      const ae = Sn(x, z, () => z.stop());
      z.invalidate(), B(() => {
        ae(), z.stop(), he === z && (he = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let F = !1;
    Gn(() => {
      F = !0;
    }), Yn(() => {
      F && (F = !1, E());
    });
    let ee = !1;
    vn(() => {
      ee && !i.invalidate && E(void 0, !0), ee = !0;
    }), le([() => i.board.board_id, () => i.schema.generation], () => {
      f.clear(), l.value = [], m.value = "";
    }), le(() => i.route.tab, (x) => {
      l.value = f.get(x) ?? [], p.value = void 0, A.value = void 0, C.value = void 0, K.activate(i.sequence);
    }, { immediate: !0 }), le(() => i.schema.generation, () => E()), le(() => i.board.access.write, (x) => {
      x || (p.value = void 0, C.value = void 0);
    }), le(Y, (x) => {
      const M = new Set(x.map((z) => z.id)), B = l.value.filter((z) => !z.id.includes(":") || M.has(z.id));
      B.length !== l.value.length && te(B);
    });
    function te(x) {
      f.set(i.route.tab, x), l.value = x, K.select(x.map((M) => M.selection)), K.activate(i.sequence);
    }
    function c(x) {
      const M = typeof x.state == "string" ? x.state : void 0;
      O.value = { item: x.id, status: M }, u("openIssue", x, R(x));
    }
    function d(x) {
      if (i.route.tab !== "board") return;
      const M = K.visible.value;
      K.visible.value = x, M.length && K.visibleNeedsRefresh(x.filter((B) => !M.includes(B))) && E();
    }
    function y(x) {
      const M = K.held.value;
      M.size === x.length && x.every((B) => M.has(B)) || (K.held.value = new Set(x), M.size && !x.length && E());
    }
    function j(x, M) {
      i.route.tab === "board" && K.visibleRow(x, M) && E();
    }
    le(() => i.route.issue, async (x, M) => {
      if (x || !M) return;
      const B = O.value ?? { item: M };
      await He(), i.route.tab === "board" && _.value?.restore(B.item, B.status), i.route.tab === "backlog" && T.value?.restore(B.item);
    });
    function R(x) {
      return g?.(Rt(x.values.assignee));
    }
    async function D(x) {
      const M = await Ea(i.work, i.board.board_id, x, ["transitions"]), B = Te.value.itemTypes.find((ae) => ae.id === M.item.type)?.process, z = Te.value.definitions.find((ae) => ae.id === B)?.transitions;
      return { ...M, transitions: M.transitions?.filter((ae) => !z?.some((Ce) => Ce.id === ae.id && Ce.preparer)) };
    }
    function ve(x, M) {
      const B = Te.value.itemTypes.find((z) => z.id === x.type)?.process;
      return Te.value.definitions.find((z) => z.id === B)?.states.find((z) => z.id === M)?.require;
    }
    async function Se(x) {
      if (!V.value) return [];
      const M = await D(x.id);
      return !M.access.write || M.item.state !== x.state ? [] : [...new Set((M.transitions ?? []).filter((B) => an(
        M,
        { item: x.id, source: String(M.item.state), target: B.to },
        ve(x, B.to)
      )).map((B) => B.to))];
    }
    function de(x, M) {
      const B = new Set(J.value);
      M ? B.add(x) : B.delete(x), J.value = B;
    }
    async function me(x) {
      if (!V.value || J.value.has(x.item) || C.value) return { status: "rejected" };
      const M = i.board.board_id;
      de(x.item, !0), A.value = void 0;
      try {
        const B = await D(x.item);
        if (!G || i.board.board_id !== M || !V.value) return { status: "rejected" };
        const z = an(B, x, ve(B.item, x.target));
        if (!z) throw new Error("Work does not currently allow this move. Check the issue’s status and required fields.");
        if (z.required.length)
          return O.value = { item: x.item, status: x.source }, u("moveForm", { detail: B, plan: z }), { status: "fields" };
        const ae = await ne(on(z.operations));
        if (ae) return { status: "applied", sequence: ae.seq ?? ae.as_of };
      } catch (B) {
        i.board.board_id === M && (A.value = B);
      } finally {
        de(x.item, !1);
      }
      return { status: "rejected" };
    }
    async function ne(x) {
      if (!V.value || C.value && C.value !== x) return;
      const M = x.ops[0].item, B = i.board.board_id;
      A.value = void 0, de(M, !0);
      try {
        const z = await Fi(i.work, B, x);
        return !G || i.board.board_id !== B ? void 0 : (C.value = void 0, p.value = void 0, E(z.seq ?? z.as_of, !1, z.token), z);
      } catch (z) {
        if (!G || i.board.board_id !== B) return;
        z instanceof De && z.retryable ? (C.value = x, await K.refresh()) : (C.value = void 0, ot(z) && E(void 0, !0)), A.value = z;
      } finally {
        de(M, !1);
      }
    }
    function $e(x) {
      !V.value || C.value || (A.value = void 0, p.value = x);
    }
    function Me(x) {
      x.length && ne(on(x));
    }
    return (x, M) => e.board.access.read ? vt((b(), P("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : "Backlog view"
    }, [
      vt(Q("div", {
        ref_key: "statusHost",
        ref: s,
        class: "kanban-status-host"
      }, null, 512), [
        [gt, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || e.route.tab === "backlog" ? (b(), Z(Li, {
        key: 0,
        board: e.board.board_id,
        context: r(Te),
        placements: Y.value,
        selection: l.value,
        control: e.filterHost,
        onApply: te
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : U("", !0),
      r(ye) || A.value && !p.value ? (b(), P("div", {
        key: 1,
        class: Ye(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(ye) }]),
        role: "alert"
      }, [
        H(r(Le), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        Q("span", null, ge(r(st)(r(ye) || A.value).message), 1),
        r(ye) ? (b(), Z(r(Oe), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: M[0] || (M[0] = (B) => E(void 0, !0))
        })) : U("", !0),
        C.value ? (b(), Z(r(Oe), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: J.value.size > 0,
          onClick: M[1] || (M[1] = (B) => ne(C.value))
        }, null, 8, ["disabled"])) : U("", !0),
        !r(ye) && !C.value ? (b(), Z(r(Oe), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: M[2] || (M[2] = (B) => A.value = void 0)
        }, {
          icon: Re(() => [
            H(r(Le), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : U("", !0)
      ], 2)) : U("", !0),
      r(Pe) && !Ae.value && !r(fe) ? (b(), Z(Mn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading issues…",
        compact: e.compact
      }, null, 8, ["variant", "compact"])) : U("", !0),
      e.route.tab === "board" && Ae.value ? (b(), P(_e, { key: 3 }, [
        r(qe) ? (b(), P("p", Ui, "Work could not load the swimlanes. Showing status columns.")) : U("", !0),
        re.value ? U("", !0) : (b(), Z(qt, {
          key: 1,
          icon: "tabler:layout-kanban",
          role: "status",
          title: l.value.length ? "No issues match these filters." : "No issues on this board."
        }, null, 8, ["title"])),
        r(oe).length > 1 ? (b(), Z(Ft, {
          key: 2,
          to: s.value,
          disabled: !s.value
        }, [
          H(r(wt), {
            "model-value": Ae.value.id,
            options: r(oe),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": M[3] || (M[3] = (B) => m.value = B)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : U("", !0)
      ], 64)) : U("", !0),
      be.value ? vt((b(), P("div", Hi, [
        (b(), Z(Ai, {
          ref_key: "boardViewport",
          ref: _,
          key: be.value.lane.id,
          active: e.route.tab === "board",
          columns: be.value.lane.columns,
          context: be.value.context,
          placements: Y.value,
          writable: V.value,
          compact: e.compact,
          "pending-ids": J.value,
          paging: be.value.paging,
          destinations: Se,
          person: R,
          move: me,
          "open-issue-state": e.openIssueState,
          "status-host": s.value,
          frozen: !!e.route.issue,
          onVisible: d,
          onHold: y,
          onWindow: j,
          onOpen: c,
          onMore: r(K).more,
          onPrefetch: M[4] || (M[4] = (B) => u("prefetchIssue", B)),
          onCancelPrefetch: M[5] || (M[5] = (B) => u("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "onMore"]))
      ], 512)), [
        [gt, e.route.tab === "board"]
      ]) : U("", !0),
      (b(), Z(Tt, { max: 1 }, [
        e.route.tab === "backlog" && r(fe) ? (b(), Z(r(o), {
          key: 0,
          ref_key: "backlogTable",
          ref: T,
          page: r(fe),
          "page-index": r(Fe),
          context: r(Te),
          writable: V.value,
          "can-edit": !!e.fieldControl,
          fetching: r(Pe),
          person: R,
          "pending-ids": J.value,
          onOpen: c,
          onPage: r(K).pageBacklog,
          onEdit: $e
        }, {
          empty: Re(() => [
            H(qt, {
              icon: "tabler:list-details",
              role: "status",
              title: l.value.length ? "No issues match these filters." : "No issues in the backlog."
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : U("", !0)
      ], 1024)),
      p.value && V.value && e.fieldControl ? (b(), Z(r(n), {
        key: p.value.id,
        board: e.board.board_id,
        work: e.work,
        item: p.value,
        fields: r(Te).fields,
        "field-control": e.fieldControl,
        pending: J.value.has(p.value.id),
        locked: !!C.value,
        "mutation-error": A.value,
        onClose: M[6] || (M[6] = (B) => p.value = void 0),
        onApply: Me,
        onRetry: M[7] || (M[7] = (B) => C.value && ne(C.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : U("", !0)
    ], 8, Di)), [
      [gt, e.route.tab === "board" || e.route.tab === "backlog"]
    ]) : U("", !0);
  }
}), Ji = /* @__PURE__ */ ze({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, a = X(() => t.item && Va(t.placements, t.item.type));
    return (n, o) => e.item && a.value ? (b(), P(_e, { key: 0 }, [
      (b(!0), P(_e, null, Ne(a.value.badges, (i) => (b(), Z(yt, {
        key: i.id,
        placement: i,
        input: { item: r(Rn)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (b(!0), P(_e, null, Ne(a.value.panels, (i) => (b(), Z(yt, {
        key: i.id,
        placement: i,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : U("", !0);
  }
}), ln = "/work-kanban", Gi = /* @__PURE__ */ new Set(["board", "issue"]), Yi = /^[a-z][a-z0-9_-]*$/;
function un(e) {
  if (e)
    try {
      const t = decodeURIComponent(e);
      if (t !== "." && t !== ".." && !/[/\\\s?#]/u.test(t)) return t;
    } catch {
      return;
    }
}
function Xi(e) {
  if (!e) return { tab: "board" };
  const [t, a, ...n] = e.split("/"), o = un(a);
  if (t !== "board" || !o) return;
  const i = n[0], u = i && !Gi.has(i) && Yi.test(i) ? i : "board", l = u === "board" ? n : n.slice(1);
  if (!l.length) return { board: o, tab: u };
  const f = un(l[1]);
  if (l.length === 2 && l[0] === "issue" && f) return { board: o, tab: u, issue: f };
}
function Ze({ board: e, tab: t, issue: a }) {
  if (!e) return "";
  const n = "board/" + encodeURIComponent(e), o = t === "board" ? n : n + "/" + t;
  return a ? o + "/issue/" + encodeURIComponent(a) : o;
}
function cn(e, t) {
  return Ze({ board: e, tab: "board", issue: t });
}
function dn(e, t) {
  const a = Xi(e);
  return a?.issue && a.tab === "board" && t && t.board === a.board ? { ...a, tab: t.tab } : a;
}
function fn(e, t, a) {
  return { board: t, tab: a.includes(e.tab) ? e.tab : "board" };
}
function Zi(e) {
  const t = Ze({ board: e.board, tab: e.tab });
  return { path: t, back: { within: t } };
}
const Qi = {
  class: "kanban-glyph-sprite",
  "aria-hidden": "true",
  focusable: "false"
}, eo = ["id"], to = /* @__PURE__ */ ze({
  __name: "GlyphSprite",
  setup(e) {
    return (t, a) => (b(), P("svg", Qi, [
      (b(!0), P(_e, null, Ne(r(Ha), (n) => (b(), P("symbol", {
        id: r(Bn)(n),
        key: n,
        viewBox: "0 0 24 24"
      }, [
        H(r(Le), {
          icon: n,
          width: "24",
          height: "24"
        }, null, 8, ["icon"])
      ], 8, eo))), 128))
    ]));
  }
}), no = {
  key: 0,
  class: "kx-system-tab-count"
}, ao = /* @__PURE__ */ ze({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, a) => (b(), Z(r(ta), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": a[0] || (a[0] = (n) => t.$emit("update:value", String(n)))
    }, {
      default: Re(() => [
        H(r(ea), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Re(() => [
            (b(!0), P(_e, null, Ne(e.items, (n) => (b(), Z(r(Qn), pn({
              key: n.value,
              value: n.value
            }, { ref_for: !0 }, n.controls ? { "aria-controls": n.controls } : {}), {
              default: Re(() => [
                Qe(ge(n.label), 1),
                n.count !== void 0 ? (b(), P("b", no, ge(n.count), 1)) : U("", !0)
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
}), io = { class: "kanban-chrome" }, oo = { class: "kx-head kanban-head" }, so = { class: "kx-head-icon" }, ro = { class: "kx-head-text" }, lo = { class: "kanban-board-picker-actions" }, uo = {
  key: 0,
  role: "alert"
}, co = ["title"], fo = { class: "kx-head-actions kanban-actions" }, vo = /* @__PURE__ */ ze({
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
    const a = e, n = t, o = N(), i = N(!1);
    le(() => a.refreshing, (_, T, O) => {
      if (i.value = !1, !_) return;
      const J = setTimeout(() => {
        i.value = !0;
      }, 200);
      O(() => clearTimeout(J));
    }, { immediate: !0 });
    const u = X(() => a.summary ?? "Track and plan issues."), l = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function f() {
      o.value?.hide(), n("create");
    }
    function m(_) {
      o.value?.hide(), n("copy", _);
    }
    function s(_) {
      a.tabs.some((T) => T.value === _) && n("tab", _);
    }
    return (_, T) => (b(), P("div", io, [
      Q("header", oo, [
        Q("div", so, [
          H(r(Le), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        Q("div", ro, [
          T[6] || (T[6] = Q("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          H(r(wt), {
            ref_key: "picker",
            ref: o,
            "append-to": "self",
            class: "kanban-board-picker",
            filter: "",
            pt: l,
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
            "onUpdate:modelValue": T[3] || (T[3] = (O) => typeof O == "string" && n("select", O))
          }, {
            dropdownicon: Re(() => [
              H(r(Le), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Re(() => [
              Q("div", lo, [
                e.pageError ? (b(), P("small", uo, ge(e.pageError), 1)) : U("", !0),
                e.hasMore ? (b(), Z(r(Oe), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: T[0] || (T[0] = ft((O) => n("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : U("", !0),
                H(r(Oe), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: ft(f, ["stop"])
                }, {
                  icon: Re(() => [
                    H(r(Le), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (b(), Z(r(Oe), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: T[1] || (T[1] = ft((O) => m("board"), ["stop"]))
                }, {
                  icon: Re(() => [
                    H(r(Le), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : U("", !0),
                e.issueOpen ? (b(), Z(r(Oe), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy issue link",
                  onClick: T[2] || (T[2] = ft((O) => m("issue"), ["stop"]))
                }, {
                  icon: Re(() => [
                    H(r(Le), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : U("", !0)
              ])
            ]),
            _: 1
          }, 8, ["model-value", "options", "title"]),
          Q("p", {
            class: "kx-head-sub",
            title: u.value
          }, ge(u.value), 9, co)
        ]),
        Q("div", fo, [
          e.active && e.tab === "board" ? (b(), Z(r(Oe), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: T[4] || (T[4] = (O) => n("density"))
          }, {
            icon: Re(({ class: O }) => [
              H(r(Le), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: Ye(O),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : U("", !0),
          _t(_.$slots, "filters"),
          e.active ? (b(), Z(r(Oe), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: i.value,
            disabled: e.refreshing,
            onClick: T[5] || (T[5] = (O) => n("refresh"))
          }, {
            icon: Re(({ class: O }) => [
              H(r(Le), {
                icon: "tabler:refresh",
                class: Ye(O),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : U("", !0),
          _t(_.$slots, "create-issue")
        ])
      ]),
      H(ao, {
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: a.tabs.map((O) => ({ ...O, controls: e.panel })),
        "onUpdate:value": s
      }, null, 8, ["value", "items"])
    ]));
  }
});
class Ct {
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
  has(t) {
    return this.rows.has(t);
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
const Ln = ["board", "backlog"], mo = /* @__PURE__ */ new Set([...Ln, "issue"]);
function kt(e) {
  return e.target.slice(6);
}
function Fn(e, t) {
  if (!t) return [];
  const a = new Set(e?.plugins?.filter((n) => n.active).map((n) => n.plugin));
  return Nt(e?.extensions, t).filter((n) => n.slot === "board_panel" && a.has(n.plugin) && !mo.has(kt(n)));
}
function It(e, t) {
  return [...Ln, ...Fn(e, t).map(kt)];
}
const bo = 3;
function po(e, t, a, n) {
  let o = new Ct(t.boards), i, u;
  const l = zt(), f = ce([]), m = ce(), s = ce(), _ = ce(), T = ce(), O = N(!1), J = ce(), A = N(!1), C = N(!1), p = ce(), V = N(!0), Y = X(() => It(s.value, m.value?.access)), K = /* @__PURE__ */ new Map();
  function Te() {
    const g = m.value?.board_id;
    if (!(!g || !s.value))
      for (K.delete(g), K.set(g, { board: m.value, schema: s.value, readView: _.value }); K.size > bo; ) K.delete(K.keys().next().value);
  }
  function oe() {
    f.value = o.boards, V.value = o.hasMore;
  }
  function fe(g) {
    u !== g && (i?.(), u = g, i = g ? n(g, () => Pe(!0, g), () => Fe(g)) : void 0);
  }
  function Fe(g) {
    m.value?.board_id === g && (l(), K.delete(g), o.remove(g), oe(), ye(), O.value = !1, J.value = void 0, A.value = !0);
  }
  function ye() {
    m.value = void 0, s.value = void 0, _.value = void 0, T.value = void 0, fe();
  }
  async function Pe(g = !1, G) {
    const he = e.value, E = l();
    if (!he) {
      ye();
      return;
    }
    const F = G ?? he.board, ee = F !== m.value?.board_id || !m.value, te = ee && !g && F ? K.get(F) : void 0;
    ee && (Te(), ye()), te && (m.value = te.board, s.value = te.schema, _.value = te.readView, fe(te.board.board_id), he.board !== te.board.board_id && a({ path: Ze(fn(he, te.board.board_id, It(te.schema, te.board.access))) })), A.value = !1, J.value = void 0, O.value = !0;
    const c = g ? new Ct(t.boards) : o;
    let d;
    const y = he.tab === "board" ? "board" : he.tab === "backlog" ? "backlog" : void 0, j = c.resolve(F);
    function R(me, ne) {
      if (!ee || te || !y) return;
      const $e = ne(_n(y)), Me = $e.then((x) => {
        if (E() && e.value?.tab === y) return Oa(t, y, x);
      });
      return $e.catch(() => {
      }), Me.catch(() => {
      }), { board: me, tab: y, view: $e, page: Me };
    }
    const D = F !== void 0 && c.has(F), ve = D ? t.schema(F) : void 0, Se = D && ee && !te ? At(t, F) : void 0, de = F && Se ? R(F, Se) : void 0;
    ve?.catch(() => {
    });
    try {
      if (d = await j, !E()) return;
      if (o = c, oe(), !d) {
        F && K.delete(F), ye(), A.value = !!F;
        return;
      }
      if (d.status && d.status !== "ready") {
        fe(), m.value = d, s.value = void 0, _.value = void 0;
        return;
      }
      const me = ve ?? t.schema(d.board_id), ne = Se ?? (ee && !te || g ? At(t, d.board_id) : _.value);
      T.value = de ?? (ne && R(d.board_id, ne)), fe(d.board_id);
      const $e = await me;
      if (!E()) return;
      if (_.value = ne, m.value = d, s.value = $e, !te && (!he.board || G && he.board !== d.board_id)) {
        const Me = fn(he, d.board_id, It($e, d.access));
        a({ path: Ze(Me) });
      }
    } catch (me) {
      if (!E()) return;
      ot(me) ? (F && K.delete(F), ye(), d && me instanceof De && me.status !== 401 ? o.remove(d.board_id) : o = new Ct(t.boards), oe(), A.value = !0) : J.value = me;
    } finally {
      E() && (O.value = !1);
    }
  }
  async function xe() {
    if (C.value) return;
    const g = o;
    C.value = !0, p.value = void 0;
    try {
      await g.loadMore(), o === g && oe();
    } catch (G) {
      o === g && (p.value = G);
    } finally {
      C.value = !1;
    }
  }
  le([() => e.value?.board, () => !!e.value], ([g, G]) => {
    (!G || !m.value || g !== m.value.board_id) && Pe();
  }, { immediate: !0 }), tt(() => {
    l(), i?.();
  });
  function qe(g) {
    !m.value || !Y.value.includes(g) || a({ path: Ze({ board: m.value.board_id, tab: g }) });
  }
  function Ae(g, G = m.value?.board_id) {
    G && e.value && a({ path: cn(G, g) });
  }
  let be;
  le(e, (g, G) => {
    be = G;
  }, { flush: "sync" });
  function re() {
    const g = e.value;
    if (!g?.issue) return;
    const G = Zi(g);
    a(be && !be.issue && Ze(be) === G.path ? G : { path: G.path });
  }
  function Ee() {
    const g = m.value, G = e.value;
    if (!g || !G) return;
    const he = { ...G, board: g.board_id };
    return {
      board: `${ln}/${Ze({ ...he, issue: void 0 })}`,
      issue: he.issue ? `${ln}/${cn(g.board_id, he.issue)}` : void 0
    };
  }
  return {
    boards: f,
    board: m,
    schema: s,
    firstView: T,
    readView: _,
    allowedTabs: Y,
    loading: O,
    error: J,
    missing: A,
    paging: C,
    pagingError: p,
    hasMore: V,
    refresh: Pe,
    loadMore: xe,
    openTab: qe,
    openIssue: Ae,
    closeIssue: re,
    links: Ee,
    select: (g) => g !== m.value?.board_id ? Pe(!1, g) : void 0,
    created: (g) => Pe(!0, g)
  };
}
const ho = ["data-issue-full", "data-issue-open"], go = ["inert"], yo = ["id", "aria-label"], ko = {
  key: 0,
  class: "kanban-copy-status",
  role: "status"
}, wo = {
  key: 1,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, xo = {
  key: 2,
  class: "kanban-notice",
  role: "status"
}, So = {
  key: 3,
  class: "kanban-notice",
  role: "status"
}, Mo = {
  key: 4,
  class: "kanban-views"
}, $o = {
  key: 5,
  class: "kanban-notice",
  role: "status"
}, Co = {
  key: 0,
  class: "kanban-notice",
  role: "status"
}, Io = {
  key: 0,
  class: "kanban-visually-hidden",
  role: "status"
}, _o = /* @__PURE__ */ ze({
  __name: "KanbanPage",
  setup(e) {
    const t = at(() => import("./CreateIssue-JD2An8Df.js")), a = at(() => import("./FieldControl-CWhR-N4N.js")), n = () => import("./IssueDrawer-BKiPa7DU.js"), o = at(n), i = at(() => import("./NewBoardDialog-DtxDmfmF.js")), u = jn(), l = Lt(), f = Nn(), m = N(), s = X((h) => {
      const $ = dn(m.value ?? u.value.route, h);
      return $?.board === h?.board && $?.tab === h?.tab && $?.issue === h?.issue ? h : $;
    });
    le(() => u.value.route, () => {
      m.value = void 0;
    }, { flush: "sync" });
    function _(h) {
      const $ = dn(h.path, s.value);
      $?.board && ($.board === s.value?.board || $.board === g.value?.board_id) && (m.value = h.path), f("navigate", h);
    }
    const T = la((h) => hn.request(h)), O = N(!1), J = N(!1), A = N(!1), C = N(), p = N(""), V = N(!1), Y = N(!1), K = N(), Te = N(), oe = N(), fe = N(), Fe = N(), ye = N(), Pe = X(() => {
      const h = ye.value?.openedItem;
      return h?.id === s.value?.issue ? h?.state : void 0;
    }), xe = N(), qe = ce(), Ae = X(() => qe.value?.item === s.value?.issue ? qe.value?.plan : void 0);
    let be;
    const re = po(s, T, _, (h, $, L) => {
      const W = xn(async (se) => {
        if (se.revalidate && (await $(), await He()), be !== W || !R.value) return;
        const we = Math.max(
          xe.value ?? 0,
          se.minSeq ?? 0,
          se.revalidate ? G.value?.as_of ?? 0 : 0
        ) || void 0;
        se.revalidate && xe.value === we && ye.value?.refresh(we), xe.value = we, await Fe.value?.refresh({ ...se, minSeq: we });
      });
      be = W;
      const Ie = Sn(h, W, L);
      return () => {
        Ie(), W.stop(), be === W && (be = void 0, xe.value = void 0, qe.value = void 0);
      };
    }), { boards: Ee, board: g, schema: G, firstView: he, readView: E, allowedTabs: F, loading: ee, error: te, missing: c, hasMore: d, paging: y, pagingError: j } = re, R = X(() => !!s.value && g.value?.board_id === s.value.board && !!G.value), D = X(() => s.value && !F.value.includes(s.value.tab) ? s.value.tab : void 0), ve = N(), Se = X(() => R.value && (s.value?.issue || ve.value === g.value?.board_id) ? g.value?.board_id : void 0), de = ce(), me = X(() => de.value?.board === s.value?.board && de.value?.item.id === s.value?.issue ? de.value : void 0);
    let ne, $e;
    function Me() {
      clearTimeout($e), $e = void 0;
    }
    function x(h) {
      if (Me(), s.value?.issue) return;
      const $ = g.value?.board_id;
      n().catch(() => {
      }), $e = setTimeout(() => M(h, $), 80);
    }
    tt(Me), le(() => s.value?.tab, Me);
    function M(h, $ = g.value?.board_id, L) {
      if (!$ || $ !== g.value?.board_id) return;
      const W = g.value.access.write;
      if (!L && ne?.board === $ && ne.issue === h && ne.writable === W && ne.sequence === xe.value) return;
      const Ie = pa(T, $, h, W, xe.value, L), se = { board: $, issue: h, writable: W, sequence: xe.value, result: Ie };
      ne = se, Ie.catch(() => {
        ne === se && (ne = void 0);
      });
    }
    function B(h, $, L, W) {
      const Ie = ne;
      if (Ie?.board === h && Ie.issue === $ && Ie.writable === L && Ie.sequence === W)
        return Ie.result;
    }
    function z(h, $) {
      Me(), M(h, $), re.openIssue(h, $);
    }
    function ae(h, $) {
      g.value && (de.value = { board: g.value.board_id, item: h, assignee: $ }), z(h.id);
    }
    le([Se, () => s.value?.issue], ([h, $]) => {
      h && $ ? M($, h) : (Me(), de.value = void 0);
    }, { flush: "sync" }), le(() => g.value?.board_id, () => {
      ne = void 0;
    }), le(() => R.value && g.value?.board_id, (h, $, L) => {
      if (!h) return;
      const W = oe.value?.ownerDocument.defaultView;
      if (!W?.requestIdleCallback) return;
      let Ie = 0, se = !0;
      const we = W.requestAnimationFrame(() => {
        Ie = W.requestIdleCallback(() => {
          n().then(() => {
            se && (ve.value = h);
          }, () => {
          });
        }, { timeout: 600 });
      });
      L(() => {
        se = !1, W.cancelAnimationFrame(we), W.cancelIdleCallback(Ie);
      });
    });
    const Ce = /* @__PURE__ */ new Map();
    le(() => g.value?.board_id, () => Ce.clear()), ba({
      board: X(() => g.value?.board_id),
      schema: G,
      resolve(h) {
        const $ = g.value?.board_id;
        if (!$) return Promise.reject(new Error("No board is open."));
        let L = Ce.get(h);
        return L || (L = T.boardRead($, "get", { item: { key: h } }).then((W) => W.item.id), L.catch(() => Ce.delete(h)), Ce.set(h, L)), L;
      }
    });
    const je = X(() => g.value ? Nt(G.value?.extensions, g.value.access) : []), Ve = X(() => Fn(G.value, g.value?.access)), Be = X(() => Ve.value.find((h) => kt(h) === s.value?.tab)), Ke = { board: "Board", backlog: "Backlog" }, rt = X(() => F.value.map((h) => ({
      value: h,
      label: Ke[h] ?? Ve.value.find(($) => kt($) === h)?.title ?? h
    })));
    le(s, () => {
      Y.value = !1, p.value = "";
    }), le(() => s.value?.issue, (h) => {
      h !== qe.value?.item && (qe.value = void 0);
    });
    let Ue;
    le(() => s.value?.issue, (h, $) => {
      if (h && !$) {
        const L = oe.value?.getRootNode();
        let W = L instanceof ShadowRoot || L instanceof Document ? L.activeElement : void 0;
        if (W && oe.value?.contains(W)) {
          for (; W.shadowRoot?.activeElement; ) W = W.shadowRoot.activeElement;
          W instanceof HTMLElement && (Ue = W);
        }
      } else if (!h) {
        const L = Ue;
        Ue = void 0, He(() => {
          L?.isConnected && L.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), le(() => g.value?.board_id, () => {
      A.value = !1, C.value = void 0;
    });
    let v = !1;
    vn(() => {
      v && (be ? k(void 0, !0) : re.refresh(!0)), v = !0;
    });
    function k(h, $ = !1, L) {
      be?.invalidate(h, $, L);
    }
    function S() {
      be ? k(void 0, !0) : re.refresh(!0);
    }
    function I(h) {
      ot(h) && k(void 0, !0);
    }
    function w({ detail: h, plan: $ }) {
      qe.value = { item: h.item.id, plan: $ }, ae(h.item);
    }
    function q(h) {
      const { id: $, key: L, type: W, state: Ie, version: se } = h;
      return { id: $, key: L, type: W, state: Ie, version: se, values: { title: ua(h) } };
    }
    function ie(h, $, L) {
      k($, !1, L), M(h, g.value?.board_id, L), z(h);
    }
    function ue() {
      C.value = g.value?.board_id, A.value = !0;
    }
    function ke() {
      J.value = !0, O.value = !0;
    }
    async function pe(h) {
      const $ = re.links()?.[h];
      if ($)
        try {
          await navigator.clipboard.writeText(new URL($, document.baseURI).href), p.value = h === "board" ? "Board link copied." : "Issue link copied.";
        } catch {
          p.value = "Could not copy the link.";
        }
    }
    return (h, $) => (b(), P("section", {
      ref_key: "surface",
      ref: K,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": Y.value,
      "data-issue-open": !!(ye.value && s.value?.issue)
    }, [
      H(vo, {
        boards: r(Ee),
        active: r(g),
        summary: Fe.value?.boardSummary,
        tab: s.value?.tab,
        tabs: rt.value,
        panel: r(l),
        "has-more": r(d),
        paging: r(y),
        "page-error": r(j) ? r(st)(r(j)).message : void 0,
        "issue-open": !!s.value?.issue,
        compact: V.value,
        refreshing: r(ee),
        onSelect: r(re).select,
        onLoadMore: r(re).loadMore,
        onCreate: ke,
        onCopy: pe,
        onTab: r(re).openTab,
        onDensity: $[1] || ($[1] = (L) => V.value = !V.value),
        onRefresh: S
      }, mn({ _: 2 }, [
        R.value && (s.value?.tab === "board" || s.value?.tab === "backlog") ? {
          name: "filters",
          fn: Re(() => [
            Q("div", {
              ref_key: "filterHost",
              ref: fe,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "0"
        } : void 0,
        R.value && r(g) && r(G) && r(g).access.write ? {
          name: "create-issue",
          fn: Re(() => [
            H(r(Oe), {
              type: "button",
              label: "Create issue",
              onClick: ue
            }, {
              icon: Re(({ class: L }) => [
                H(r(Le), {
                  icon: "tabler:plus",
                  class: Ye(L),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }),
            C.value === r(g).board_id ? (b(), Z(r(t), {
              visible: A.value,
              "onUpdate:visible": $[0] || ($[0] = (L) => A.value = L),
              key: r(g).board_id,
              board: r(g),
              schema: r(G),
              work: r(T),
              onCreated: ie,
              onDenied: I
            }, null, 8, ["visible", "board", "schema", "work"])) : U("", !0)
          ]),
          key: "1"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      Q("div", {
        ref_key: "body",
        ref: Te,
        class: "kanban-body"
      }, [
        Q("div", {
          ref_key: "main",
          ref: oe,
          class: "kanban-main",
          inert: Y.value || void 0
        }, [
          Q("div", {
            id: r(l),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": s.value?.tab ?? "Board"
          }, [
            p.value && !s.value?.issue ? (b(), P("div", ko, ge(p.value), 1)) : U("", !0),
            r(te) ? (b(), P("div", wo, [
              H(r(Le), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              Q("span", null, ge(r(st)(r(te)).message), 1),
              H(r(Oe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: $[2] || ($[2] = (L) => r(be) ? S() : r(re).refresh(!0))
              })
            ])) : U("", !0),
            s.value ? r(c) ? (b(), P("div", So, "This board is no longer available in Kanban.")) : !R.value && r(ee) ? (b(), P("div", Mo, [
              H(Mn, {
                variant: s.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: V.value
              }, null, 8, ["variant", "compact"])
            ])) : r(g) && !r(G) && !r(te) ? (b(), P("div", $o, [
              $[8] || ($[8] = Qe(" Work has not finished setting up this board. ", -1)),
              H(r(Oe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: $[3] || ($[3] = (L) => r(re).refresh(!0))
              })
            ])) : !r(g) && !r(te) ? (b(), Z(qt, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: ke
            })) : R.value && s.value && r(g) && r(G) ? (b(), P(_e, { key: 7 }, [
              (b(), Z(Tt, { max: 3 }, [
                (b(), Z(r(Ki), {
                  ref_key: "views",
                  ref: Fe,
                  key: r(g).board_id,
                  board: r(g),
                  schema: r(G),
                  route: s.value,
                  work: r(T),
                  "first-view": r(he),
                  "read-view": r(E),
                  sequence: xe.value,
                  "field-control": r(a),
                  "use-principal-names": r(ma),
                  invalidate: k,
                  compact: V.value,
                  "filter-host": fe.value,
                  "open-issue-state": Pe.value,
                  onOpenIssue: ae,
                  onMoveForm: w,
                  onPrefetchIssue: x,
                  onCancelPrefetch: Me
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              D.value ? (b(), P("div", Co, " This view is not enabled for this board. ")) : (b(), Z(Tt, {
                key: r(g).board_id,
                max: 2
              }, [
                Be.value ? (b(), Z(Sa, {
                  key: Be.value.id,
                  placement: Be.value,
                  board: r(g),
                  sequence: xe.value,
                  onOpen: z,
                  onChanged: k
                }, null, 8, ["placement", "board", "sequence"])) : U("", !0)
              ], 1024))
            ], 64)) : U("", !0) : (b(), P("div", xo, "This Kanban link is not valid."))
          ], 8, yo)
        ], 8, go),
        s.value?.issue ? (b(), P("div", Io, ge(p.value), 1)) : U("", !0),
        R.value && s.value && r(g) && r(G) ? (b(), P(_e, { key: 1 }, [
          Se.value ? (b(), Z(r(o), {
            ref_key: "drawer",
            ref: ye,
            key: Se.value,
            board: r(g),
            schema: r(G),
            work: r(T),
            surface: Te.value,
            "initial-issue": B,
            issue: s.value.issue,
            "summary-item": me.value?.item,
            "summary-assignee": me.value?.assignee,
            sequence: xe.value,
            "planned-move": Ae.value,
            "full-page": Y.value,
            "copy-status": p.value,
            onClose: r(re).closeIssue,
            onOpen: z,
            onChanged: k,
            onDenied: I,
            onCopy: $[4] || ($[4] = (L) => pe("issue")),
            onMoveFinished: $[5] || ($[5] = (L) => qe.value = void 0),
            onFullPage: $[6] || ($[6] = (L) => Y.value = L)
          }, {
            extensions: Re(({ issue: L }) => [
              H(r(Ji), {
                board: r(g).board_id,
                item: q(L),
                placements: je.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : U("", !0)
        ], 64)) : U("", !0)
      ], 512),
      H(to),
      J.value ? (b(), Z(r(i), {
        key: 0,
        visible: O.value,
        "onUpdate:visible": $[7] || ($[7] = (L) => O.value = L),
        work: r(T),
        onCreated: r(re).created
      }, null, 8, ["visible", "work", "onCreated"])) : U("", !0)
    ], 8, ho));
  }
}), To = { rootComponent: _o, plugins: [Vn] }, os = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: To
}, Symbol.toStringTag, { value: "Module" }));
export {
  pa as A,
  it as B,
  Zo as C,
  Yo as D,
  zt as E,
  ns as F,
  sa as G,
  Vo as H,
  st as I,
  Ea as J,
  ts as K,
  Qa as L,
  os as M,
  De as W,
  ao as _,
  es as a,
  is as b,
  Ho as c,
  va as d,
  ma as e,
  ca as f,
  Ga as g,
  Qo as h,
  Do as i,
  cn as j,
  ln as k,
  ot as l,
  Bt as m,
  Rt as n,
  Go as o,
  Pt as p,
  as as q,
  Uo as r,
  Ko as s,
  ua as t,
  Wo as u,
  Jo as v,
  Xo as w,
  ti as x,
  Mn as y,
  $n as z
};
