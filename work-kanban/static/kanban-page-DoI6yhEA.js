import { u as Pn, a as ra, b as la, P as ua } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as Ne, openBlock as m, createElementBlock as _, createElementVNode as te, normalizeClass as Qe, createVNode as U, unref as r, toDisplayString as ve, renderSlot as Pt, createTextVNode as dt, createCommentVNode as H, createBlock as Y, createSlots as An, withCtx as Re, shallowRef as le, ref as W, onScopeDispose as ot, shallowReactive as ca, watch as ae, inject as On, provide as Bn, resolveDynamicComponent as En, computed as K, Fragment as Te, renderList as We, onErrorCaptured as da, mergeProps as Ln, h as cn, nextTick as Ze, useId as jt, onMounted as fa, Teleport as an, normalizeStyle as kt, isMemoSame as va, withDirectives as ht, vShow as At, withModifiers as bt, defineAsyncComponent as pt, onDeactivated as ma, onActivated as ba, KeepAlive as Yt, withKeys as pa } from "vue";
import { api as zn, on as dn, loadByTagName as Fn } from "@wippy-fe/proxy";
import { Icon as je } from "@iconify/vue";
import Fe from "primevue/button";
import Nt from "primevue/select";
import mt from "primevue/skeleton";
import ha from "primevue/menu";
import ga from "primevue/popover";
import ya from "primevue/tab";
import wa from "primevue/tablist";
import ka from "primevue/tabs";
import xa from "primevue/inputtext";
const Sa = ["role"], $a = { class: "kx-empty-title" }, Ma = {
  key: 0,
  class: "kx-empty-sub"
}, Bt = /* @__PURE__ */ Ne({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, a) => (m(), _("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      te("div", {
        class: Qe(["kx-empty-ico", e.tone])
      }, [
        U(r(je), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      te("div", $a, ve(e.title), 1),
      e.hint || t.$slots.hint ? (m(), _("p", Ma, [
        Pt(t.$slots, "hint", {}, () => [
          dt(ve(e.hint), 1)
        ])
      ])) : H("", !0),
      e.cta ? (m(), Y(r(Fe), {
        key: 1,
        label: e.cta,
        onClick: a[0] || (a[0] = (n) => t.$emit("cta"))
      }, An({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Re(({ class: n }) => [
            U(r(je), {
              icon: e.ctaIcon,
              class: Qe(n),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : H("", !0)
    ], 8, Sa));
  }
}), xt = "/api/v1/work", $s = "kickside.work.kanban:pack", Ca = "kickside.work.kanban:board_app";
class Ye extends Error {
  constructor(t, a) {
    super(a === 403 ? "You do not have access to do that." : a === 404 ? "That is no longer available." : a ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again."), this.status = a, this.name = "WorkError", this.code = t?.code ?? t?.details?.code ?? t?.kind, this.retryable = t?.retryable ?? t?.details?.retryable ?? (a === void 0 || a >= 500);
  }
  code;
  retryable;
}
function ft(e) {
  return e instanceof Ye && [401, 403, 404].includes(e.status ?? 0);
}
function Ms(e, t, a, n) {
  const i = t.trim();
  return {
    title: e.trim(),
    pack: a.id,
    version: a.version,
    starter: !1,
    idempotency_key: n,
    ...i ? { declaration: { key_prefix: i } } : {}
  };
}
function Ia(e) {
  async function t(n, i, s) {
    let o;
    try {
      o = await e(s === void 0 ? { method: n, url: i } : { method: n, url: i, data: s });
    } catch (f) {
      const v = f?.response;
      throw new Ye(v?.data, v?.status);
    }
    const c = o.data;
    if (c?.success !== !0 || c.data === void 0) throw new Ye(c, 200);
    return c.data;
  }
  function a(n, i, s = {}) {
    return t("post", `${xt}/boards/${encodeURIComponent(n)}/${i}`, s);
  }
  return {
    boards(n) {
      const i = `ui_app=${encodeURIComponent(Ca)}&include_counts=false&limit=50`, s = n === void 0 ? "" : "&after=" + encodeURIComponent(n);
      return t("get", `${xt}/boards?${i}${s}`);
    },
    packs: () => t("get", `${xt}/packs`),
    createBoard: (n) => t("post", `${xt}/boards`, n),
    schema: (n) => a(n, "get_schema", { include_extensions: !0 }),
    boardRead: a,
    runView: (n, i) => t("post", `${xt}/views/${encodeURIComponent(n)}/run`, i)
  };
}
const fn = {
  board_creation_denied: "Creating a board requires Work administration.",
  key_prefix_taken: "That key prefix is in use. Choose another prefix.",
  gate_release_required: "This stays in review until the required approvals and conditions are met.",
  conflict: "This changed while you were working. Review the latest version and try again.",
  version_conflict: "This changed while you were working. Review the latest version and try again.",
  when_failed: "The conditions for that move are not met.",
  permission_denied: "You do not have permission to make this change.",
  not_found: "That work item is no longer available.",
  read_deadline: "This board took too long to answer. Try again, or narrow the filter.",
  plugin_projection_gap: "Work is updating this view. Try refreshing in a moment."
};
function it(e) {
  const t = e instanceof Ye ? e.code : void 0, a = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
  return {
    message: (a && Object.hasOwn(fn, a) ? fn[a] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: a
  };
}
function Tt() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
function gt(e) {
  if (Array.isArray(e)) return e;
  if (e === void 0 || Object.keys(e).length === 0) return [];
  throw new Error("Work returned an invalid collection.");
}
function Cs(e, t, a) {
  const n = le([]), i = le(), s = le(), o = W(!1), c = W(!1), f = W(!1), v = Tt();
  let l = !1;
  function p() {
    v(), n.value = [], i.value = void 0, s.value = void 0, o.value = !1, c.value = !1, f.value = !1;
  }
  async function C(B = !1) {
    const D = B ? i.value : void 0;
    if (B && (f.value || D === void 0)) return;
    const J = v();
    l = B, f.value = !0, s.value = void 0;
    try {
      const O = await e(D);
      if (!J()) return;
      const R = new Map((B ? n.value : []).map((S) => [t(S), S]));
      for (const S of gt(O.rows)) R.set(t(S), S);
      n.value = Array.from(R.values()), i.value = O.after, c.value = O.incomplete === !0, o.value = !0;
    } catch (O) {
      if (!J()) return;
      ft(O) && (n.value = [], i.value = void 0, o.value = !1, c.value = !1, a?.(O)), s.value = O;
    } finally {
      J() && (f.value = !1);
    }
  }
  return ot(p), { rows: n, after: i, error: s, pending: f, loaded: o, incomplete: c, reset: p, load: C, retry: () => C(l) };
}
const Is = 20, Ts = ["description", "acceptance_criteria"], Vn = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function _s(e) {
  return e.compiled;
}
function Ta(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function qs(e, t) {
  const a = e.processes.find((i) => i.id === e.item_types.find((s) => s.id === t.type)?.process), n = (i) => a?.states.find((s) => s.id === i)?.name ?? i.replaceAll("_", " ");
  return typeof t.state == "string" ? n(t.state) : Object.values(t.state).map(n).join(", ");
}
function _a(e, t, a = []) {
  const n = new Map(e.fields.map((s) => [s.code, s])), i = /* @__PURE__ */ new Set([...a, ...Vn, ...t?.fields ?? []]);
  return Array.from(i).flatMap((s) => {
    const o = n.get(s);
    return o && t?.fields.includes(s) ? [o] : [];
  });
}
function Rs(e, t) {
  const a = e.item_types.find((s) => s.id === t.type), i = e.processes.find((s) => s.id === a?.process)?.states.find((s) => s.id === t.state)?.require;
  return _a(e, a, i).filter((s) => Object.hasOwn(t.value_states, s.code));
}
function Ps(e) {
  return Vn.includes(e.code);
}
function Xt(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function As(e, t, a, n) {
  const i = t.access.write && gt(t.transitions).find((v) => v.id === a && v.region === n);
  if (!i) return;
  const s = e.item_types.find((v) => v.id === t.item.type), c = e.processes.find((v) => v.id === s?.process)?.states.find((v) => v.id === i.to), f = new Set([...gt(i.require), ...c?.require ?? []].filter((v) => !Xt(t.item.values[v])));
  return e.fields.filter((v) => f.has(v.code) && t.field_edit?.[v.code] !== "field_denied" && (t.field_edit?.[v.code] === "editable" || v.transition_only));
}
function qa(e, t, a = []) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const n = e.when;
  if (n?.rel === "blocks" && n.dir === "inward" && n.where?.field === "category" && n.where.op === "nin" && n.where.value?.length === 2 && n.where.value.includes("completed") && n.where.value.includes("canceled")) {
    if (n.q === "some") return "Nothing blocks this yet.";
    if (n.q === "none") return a.length ? "Still blocked by " + a.join(", ") + "." : "Resolve or remove what blocks this first.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function Os(e, t, a = []) {
  if (!t.access.write) return [];
  const { type: n, state: i } = t.item, s = e.processes.find((p) => p.id === e.item_types.find((C) => C.id === n)?.process), o = gt(s?.transitions), c = gt(t.transitions).filter((p) => !o.some((C) => C.id === p.id && C.preparer)), f = c.map((p) => ({ edge: p }));
  if (!s) return f;
  const v = new Set(s.states.flatMap(({ run: p }) => [p?.on_pass, p?.on_fail, p?.on_cancel, p?.on_exhausted])), l = typeof i == "string" ? [[void 0, i]] : Object.entries(i);
  for (const [p, C] of l) {
    const B = s.states.find((D) => D.id === C)?.kind;
    for (const D of o) {
      if (D.preparer || D.people === !1 || D.people !== !0 && (D.auto || v.has(D.id)) || !D.any && !gt(D.from).includes(C) || c.some((R) => R.id === D.id && R.region === p)) continue;
      const O = B !== "gate" && B !== "parallel" && D.when?.rel === "blocks" && D.when.dir === "inward" && D.when.q === "some";
      f.push({ edge: { ...D, region: p }, reason: qa(D, B, a), ...O ? { needsBlocker: O } : {} });
    }
  }
  return f;
}
function Bs(e, t, a) {
  const n = {}, i = [];
  for (const s of a) {
    const o = t[s];
    JSON.stringify(o) !== JSON.stringify(e[s]) && (Xt(o) ? n[s] = o : Xt(e[s]) && i.push(s));
  }
  return { ...Object.keys(n).length ? { values: n } : {}, ...i.length ? { clear: i } : {} };
}
function Es(e, t, a) {
  return a.filter((n) => !n.kind.startsWith("comment") && !(n.field && n.seq === t.created_seq)).map((n) => ({ entry: n, field: n.field ? e.fields.find((i) => i.code === n.field) : void 0 }));
}
class jn extends Ye {
  constructor(t, a) {
    super({ code: t?.code ?? a, retryable: !1 }, 200), this.finding = t;
  }
}
function Ra(e) {
  const t = e.outcomes.find((a) => a.rolled_back || !["applied", "unchanged"].includes(a.status));
  if (t || !e.applied && !e.outcomes.length) {
    const a = e.outcomes.find((n) => n.findings?.length && !n.rolled_back) ?? t;
    throw new jn(a?.findings?.[0], a?.status);
  }
  return e;
}
const vn = {
  required_field: "Fill in the required field to continue.",
  field_required: "Fill in the required field to continue.",
  when_failed: "The conditions for that move are not met.",
  gate_release_required: "Finish the required review before moving this issue.",
  wip_limit: "The destination is at capacity. Move something out before trying again.",
  wip_limit_exceeded: "The destination is at capacity. Move something out before trying again.",
  item_not_found: "This is no longer available.",
  parent_required: "Select a parent to continue.",
  parent_type: "Select a parent of an eligible type.",
  parent_trashed: "Select a parent that is still on the board.",
  version_mismatch: "This changed while you were editing. Review the current version before saving again."
};
function Ls(e, t) {
  const a = it(e), n = a.code, i = e instanceof jn && t?.fields.find((o) => o.code === e.finding?.field), s = n && Object.hasOwn(vn, n) ? vn[n] : a.message;
  return { code: n, message: i ? `${i.title}. ${s}` : s };
}
class zs {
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
      throw n instanceof Ye && n.retryable || (this.pending = void 0), n;
    }
  }
}
function Pa(e) {
  if (e && typeof e == "object" && "kind" in e && "id" in e) return e;
}
function mn(e) {
  const t = typeof e == "string" ? { kind: "user", id: e } : Pa(e);
  if (t?.id && (t.kind === "user" || t.kind === "group")) return { type: t.kind, id: t.id };
}
function Aa(e) {
  const t = ca(/* @__PURE__ */ new Map()), a = (i) => i.type + ":" + i.id, n = /* @__PURE__ */ new Set();
  return ae(e, async (i) => {
    const s = /* @__PURE__ */ new Map();
    for (const c of i.flatMap((f) => Array.isArray(f) ? f : [f])) {
      const f = mn(c);
      f && !t.has(a(f)) && !n.has(a(f)) && s.set(a(f), f);
    }
    const o = Array.from(s.keys());
    for (const c of o) n.add(c);
    for (let c = 0; c < o.length; c += 50) {
      const f = o.slice(c, c + 50);
      try {
        const { data: v } = await zn.post("/api/v1/principals/resolve", { refs: f.map((l) => s.get(l)) });
        if (!v?.success || !Array.isArray(v.principals)) continue;
        for (const l of v.principals)
          f.includes(a(l)) && l.label && l.label !== l.id && t.set(a(l), l.label);
      } catch {
      } finally {
        for (const v of f) n.delete(v);
      }
    }
  }, { immediate: !0 }), (i) => {
    const s = mn(i);
    return s ? t.get(a(s)) : void 0;
  };
}
const Nn = Symbol("kanban-markdown");
function Oa(e) {
  Bn(Nn, e);
}
function Fs() {
  const e = On(Nn);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function Ba(e, t, a, n = !1, i, s) {
  return e.boardRead(t, "get", {
    item: { id: a },
    ...n ? { include: ["transitions"] } : {},
    ...i === void 0 ? {} : { min_seq: i },
    ...s ? { token: s } : {}
  });
}
function Vs(e, t, a) {
  return e.boardRead(t, "get", { item: { key: a } });
}
async function js(e, t, a) {
  return Ea(await e.boardRead(t, "query", a));
}
function Ea(e) {
  if (e.reindexing || e.incomplete) throw new Ye({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function Ns(e, t, a) {
  return e.boardRead(t, "apply", { ...a, mode: "atomic" }).then(Ra);
}
function Wn(e) {
  let t, a, n = !1, i = !1, s = !1, o = !1, c = -1 / 0, f;
  function v() {
    o || s || !i || f !== void 0 || (f = setTimeout(async () => {
      f = void 0, i = !1, s = !0, c = Date.now();
      const C = { minSeq: t, revalidate: n, ...a ? { token: a.value } : {} };
      a = void 0, n = !1;
      try {
        await e(C);
      } finally {
        s = !1, v();
      }
    }, a ? 0 : Math.max(0, 1e3 - (Date.now() - c))));
  }
  function l(C, B = !1, D) {
    C !== void 0 && (!Number.isSafeInteger(C) || C < 0) || !B && !D && C !== void 0 && t !== void 0 && C <= t || (D && (C ?? 0) >= (a?.seq ?? 0) && (a = { value: D, seq: C ?? 0 }, clearTimeout(f), f = void 0), n ||= B, C !== void 0 && (t = Math.max(t ?? 0, C)), i = !0, v());
  }
  function p() {
    o = !0, clearTimeout(f);
  }
  return { invalidate: l, stop: p };
}
function St(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function La(e, t) {
  return e;
}
function za(e, t, a) {
  if (t !== void 0 && !t) return null;
  const n = St(e) ? e : {}, i = [
    n,
    St(n.data) ? n.data : null,
    St(n.payload) ? n.payload : null,
    St(n.detail) ? n.detail : null
  ].filter(Boolean);
  for (const s of i) {
    if (s.event !== "component.meta.changed" && s.event !== "component.deleting" && s.event !== "component.deleted") continue;
    const o = String(s.component_id || ""), c = String(n.topic || s.topic || "");
    if (t === void 0) {
      if (!o && (!c.startsWith("component.") || c === "component.")) continue;
    } else if (o && o !== t || !o && c !== `component.${t}`) continue;
    const f = o || t || c.slice(10);
    return s.event === "component.deleting" && typeof s.deletion_job_id == "string" && s.deletion_job_id ? { event: s.event, component_id: f, deletion_job_id: s.deletion_job_id } : s.event !== "component.meta.changed" ? { event: s.event, component_id: f } : {
      event: "component.meta.changed",
      component_id: f,
      meta: La(St(s.meta) ? s.meta : {}),
      deleted: Array.isArray(s.deleted) ? s.deleted.map(String) : []
    };
  }
  return null;
}
function Fa(e, t) {
  const a = za(e, t);
  return a && a.event !== "component.meta.changed" ? a : null;
}
function Dn(e, t, a) {
  const n = () => t.invalidate(void 0, !0), i = dn("component." + e, (o) => {
    Fa(o, e) ? a() : n();
  }), s = dn("@reconnect", n);
  return () => {
    i(), s();
  };
}
const Va = {
  key: 1,
  class: "kanban-plugin-state",
  role: "status"
}, ja = {
  key: 2,
  class: "kanban-plugin-state",
  role: "status"
}, Na = /* @__PURE__ */ Ne({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const a = e, n = t, i = W(), s = W(!1), o = W(!1);
    ae(() => a.placement.tag, async (v, l, p) => {
      let C = !0;
      if (p(() => {
        C = !1;
      }), i.value = void 0, o.value = !1, s.value = !!v, !!v)
        try {
          await Fn(v), C && (i.value = v);
        } catch {
          C && (o.value = !0);
        } finally {
          C && (s.value = !1);
        }
    }, { immediate: !0 });
    function c(v) {
      typeof v.detail?.itemId == "string" && v.detail.itemId && n("open", v.detail.itemId);
    }
    function f(v) {
      const l = v.detail?.seq;
      n("changed", typeof l == "number" && Number.isSafeInteger(l) && l >= 0 ? l : void 0);
    }
    return (v, l) => i.value && !o.value ? (m(), Y(En(i.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: c,
      onBoardChanged: f,
      onError: l[0] || (l[0] = (p) => o.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : s.value ? (m(), _("p", Va, "Loading " + ve(e.placement.title) + "…", 1)) : (m(), _("p", ja, ve(e.placement.title) + " is temporarily unavailable.", 1));
  }
});
function Wa(e) {
  return /[^aeiou]y$/i.test(e) ? e.slice(0, -1) + "ies" : e + (/(s|x|z|ch|sh)$/i.test(e) ? "es" : "s");
}
function Un(e) {
  const t = /^.[A-Z]/.test(e) ? e : e[0].toLowerCase() + e.slice(1);
  return { one: t, many: Wa(t), One: e, a: (/^[aeiou]/i.test(t) ? "an " : "a ") + t };
}
const on = Un("Issue");
function Da(e) {
  const t = e.filter((a) => !a.plugin);
  return t.length === 1 && t[0].title ? Un(t[0].title) : on;
}
const Kn = Symbol("kanban-noun");
function Ua(e) {
  Bn(Kn, K(() => e() ?? on));
}
function qt() {
  return On(Kn, () => K(() => on), !0);
}
const Ka = ["data-variant"], Ha = { class: "kanban-visually-hidden" }, Ja = {
  key: 0,
  class: "kanban-skeleton-board",
  "aria-hidden": "true"
}, Ga = { class: "kanban-column-head" }, Ya = { class: "kanban-skeleton-cards" }, Xa = {
  key: 1,
  class: "kanban-skeleton-issue",
  "aria-hidden": "true"
}, Za = {
  key: 2,
  class: "kanban-skeleton-rows",
  "aria-hidden": "true"
}, Hn = /* @__PURE__ */ Ne({
  __name: "KanbanSkeleton",
  props: {
    variant: {},
    label: {},
    compact: { type: Boolean },
    rows: { default: 5 }
  },
  setup(e) {
    return (t, a) => (m(), _("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      te("span", Ha, ve(e.label), 1),
      e.variant === "board" ? (m(), _("div", Ja, [
        (m(), _(Te, null, We(5, (n) => te("div", {
          key: n,
          class: "kanban-skeleton-lane"
        }, [
          te("div", Ga, [
            U(r(mt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          te("div", Ya, [
            (m(), _(Te, null, We(4, (i) => U(r(mt), {
              key: i,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (m(), _("div", Xa, [
        U(r(mt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (m(), _(Te, null, We(6, (n) => U(r(mt), {
          key: n,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        U(r(mt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (m(), _("div", Za, [
        (m(!0), _(Te, null, We(e.rows, (n) => (m(), Y(r(mt), {
          key: n,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, Ka));
  }
});
function Dt(e) {
  return Array.isArray(e) ? e : [];
}
function Qa(e) {
  const a = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((n) => n && "field" in n && n.field === "type");
  if (a && "value" in a) {
    if (a.op === "in" && Array.isArray(a.value)) return new Set(a.value);
    if (a.op === "eq") return /* @__PURE__ */ new Set([a.value]);
  }
}
function Et(e, t) {
  const a = Qa(t), n = Dt(e.compiled.item_types).filter((l) => a ? a.has(l.id) : !l.plugin), i = new Set(n.map((l) => l.process)), s = Dt(e.compiled.processes), o = /* @__PURE__ */ new Set(), c = s.filter((l) => i.has(l.id)).flatMap((l) => l.states).filter((l) => !o.has(l.id) && !!o.add(l.id)), f = Dt(e.compiled.fields), v = f.find((l) => l.code === "priority");
  return {
    itemTypes: n,
    statuses: c,
    fields: f,
    definitions: s,
    typeLabels: Object.fromEntries(n.map((l) => [l.id, l.title])),
    statusLabels: Object.fromEntries(c.map((l) => [l.id, l.name || l.id])),
    priorityLabels: Object.fromEntries((v?.options ?? []).map((l) => [l.id, l.label ?? l.id]))
  };
}
function ei(e) {
  return ["key", "number"].includes(e.index) && e.access?.read === void 0;
}
function Jn(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" || e?.category === "done" || e?.id === "done" ? "success" : e?.category === "started" ? "info" : "secondary";
}
function Zt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const { kind: t, id: a } = e;
  if ((t === "user" || t === "group") && typeof a == "string") return { kind: t, id: a };
}
const ti = [{ field: "rank" }], Ct = 20, Gn = 10, Yn = 25;
function sn(...e) {
  const t = e.flatMap((a) => a ? "and" in a ? a.and : [a] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function Qt(e, t) {
  const { where: a, scopes: n, order: i } = e.view, s = sn(a, ...t.map((c) => c.where)), o = [...n ?? [], ...t.flatMap((c) => c.scope ? [c.scope] : [])];
  return {
    ...s ? { where: s } : {},
    ...o.length ? { scopes: o } : {},
    order: i ?? ti
  };
}
function bn(e, t, a, n) {
  return JSON.stringify([e, t, a.view_id, a.view, n]);
}
function pn(e, t, a, n = Ct) {
  return {
    ...e,
    where: sn(e.where, { field: "state", op: "eq", value: t.state }, t.lane),
    after: t.after,
    min_seq: a,
    limit: n
  };
}
const ni = /* @__PURE__ */ new Set(["kanban_list", "kanban_table"]), Xn = "view-";
function Lt(e) {
  const t = Xn + e.view_id;
  return /^[a-z][a-z0-9_-]*$/.test(t) ? t : void 0;
}
function en(e) {
  return e.startsWith(Xn);
}
function zt(e, t) {
  const a = /* @__PURE__ */ new Map(), n = [];
  let i, s = !1, o;
  async function c() {
    const l = await e.boardRead(t, "list_views", { limit: 50, after: i });
    for (const p of Array.isArray(l.views) ? l.views : []) {
      if (!("view" in p)) continue;
      const C = p.view?.type;
      (C === "kanban_board" || C === "kanban_backlog") && !a.has(C) && a.set(C, p), ni.has(C) && !p.view.boards && Lt(p) && n.push(p);
    }
    i = l.after, s = !i;
  }
  async function f() {
    o ??= c().finally(() => {
      o = void 0;
    }), await o;
  }
  async function v(l) {
    for (; !a.has(l) && !s; ) await f();
    const p = a.get(l);
    if (p) {
      if (p.view.boards || l === "kanban_board" && p.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return p;
    }
    throw new Error(l === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
  }
  return Object.assign(v, {
    async shared() {
      for (; !s; ) await f();
      return [...n];
    }
  });
}
function rn(e) {
  return e === "board" ? "kanban_board" : "kanban_backlog";
}
function ai(e, t, a) {
  if (!(t === "backlog" && a.view.group_by))
    return e.runView(a.view_id, { limit: t === "board" ? Gn : Yn });
}
function Mt(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function ii(e, t, a, n) {
  return e.boardRead(t, "get", { item: { id: a }, include: n });
}
function Ft(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const Ut = /* @__PURE__ */ new Map();
function oi(e) {
  let t = Ut.get(e);
  return t || (t = Fn(e).catch((a) => {
    throw Ut.delete(e), a;
  }), Ut.set(e, t)), t;
}
const Vt = /* @__PURE__ */ Ne({
  __name: "ExtensionElement",
  props: {
    placement: {},
    input: {}
  },
  emits: ["filter"],
  setup(e, { emit: t }) {
    const a = e, n = t, i = W(), s = W(!1), o = K(() => Object.fromEntries(Object.entries(a.input).map(([c, f]) => [
      "^" + c,
      f != null && typeof f == "object" ? JSON.stringify(f) : f
    ])));
    return ae(() => a.placement.tag, async (c, f, v) => {
      let l = !0;
      if (v(() => {
        l = !1;
      }), i.value = void 0, s.value = !1, !!c)
        try {
          await oi(c), l && (i.value = c);
        } catch {
          l && (s.value = !0);
        }
    }, { immediate: !0 }), da(() => (s.value = !0, !1)), (c, f) => i.value && !s.value ? (m(), Y(En(i.value), Ln({ key: 0 }, o.value, {
      onWorkFilter: f[0] || (f[0] = (v) => n("filter", v.detail))
    }), null, 16)) : H("", !0);
  }
}), si = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, Zn = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, ri = ["card_badge", "drawer_panel", "board_panel", "filter"], li = ["read", "write", "delete", "admin"], ui = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function lt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function at(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function ci(e) {
  return !lt(e) || !at(e.id) || !Zn.test(e.id) || !at(e.title) || !at(e.plugin) || !at(e.slot) || !ri.includes(e.slot) || !at(e.access) || !li.includes(e.access) || !Number.isSafeInteger(e.order) || !at(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!at(e.tag) || !si.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function ln(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const a = e.filter(ci).sort((s, o) => s.order - o.order || (s.id < o.id ? -1 : s.id === o.id ? 0 : 1)), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  return a.filter((s) => {
    const o = s.slot === "board_panel" ? s.target : s.id, c = n.get(s.slot) ?? 0;
    return !t[s.access] || i.has(o) || c >= 16 ? !1 : (i.add(o), n.set(s.slot, c + 1), !0);
  });
}
function Qn(e, t) {
  const a = e.filter((n) => n.slot === "card_badge" && ea(n, t));
  return { visible: a.slice(0, 2), overflow: a.slice(2) };
}
function ea(e, t) {
  return e.target === "item" || e.target === "item:" + t;
}
function di(e, t) {
  return {
    panels: e.filter((a) => a.slot === "drawer_panel" && ea(a, t)),
    badges: Qn(e, t).overflow
  };
}
function ta(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: Ft(e) };
}
function It(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((a) => It(a, t + 1)) : lt(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([a, n]) => /^[a-zA-Z][\w]*$/.test(a) && It(n, t + 1));
}
function fi(e, t) {
  if (e.slot !== "filter" || !lt(t)) return;
  const a = e.target.indexOf(":"), n = e.target.slice(0, a), i = e.target.slice(a + 1);
  if (n === "scope")
    return t.id !== i || !lt(t.where) || !It(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(lt) ? void 0 : { scope: { id: i, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !at(t.field) || !Zn.test(t.field) || !at(t.op) || !ui.has(t.op))) {
    if (n === "field" && t.field === i && It(t.value))
      return { where: { field: i, op: t.op, value: t.value } };
    if (n === "operand" && lt(t.value) && Object.keys(t.value).length === 1) {
      const s = t.value.$operand;
      return !lt(s) || s.id !== i || !It(s) ? void 0 : { where: { field: t.field, op: t.op, value: { $operand: s } } };
    }
  }
}
const na = {
  epic: "tabler:bolt",
  story: "tabler:bookmark",
  task: "tabler:square-check",
  bug: "tabler:bug",
  sub_task: "tabler:subtask"
}, tn = {
  highest: "tabler:chevrons-up",
  high: "tabler:chevron-up",
  medium: "tabler:equal",
  normal: "tabler:equal",
  low: "tabler:chevron-down",
  lowest: "tabler:chevrons-down"
};
function vi(e) {
  return na[e] ?? "tabler:ticket";
}
const hn = ["blue", "violet", "amber", "success", "info"];
function gn(e) {
  let t = 0;
  for (const a of e) t = Math.imul(t, 31) + a.charCodeAt(0) | 0;
  return hn[Math.abs(t) % hn.length];
}
function mi(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const bi = [
  .../* @__PURE__ */ new Set([
    ...Object.values(na),
    ...Object.values(tn),
    "tabler:ticket",
    "tabler:flag",
    "tabler:user",
    "tabler:grip-vertical"
  ])
];
function aa(e) {
  return "kanban-glyph-" + e.replace(/[^a-z0-9]+/gi, "-");
}
const vt = ({ name: e }) => cn(
  "svg",
  { class: "kanban-glyph", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
  [cn("use", { href: "#" + aa(e) })]
);
vt.props = ["name"];
const pi = {
  key: 0,
  class: "kanban-person"
}, hi = ["title", "aria-label"], gi = /* @__PURE__ */ Ne({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, a = K(() => t.name || "Assigned"), n = K(() => mi(t.name));
    return (i, s) => e.text ? (m(), _("span", pi, [
      te("span", {
        class: Qe(["kanban-assignee", "kanban-tone-" + r(gn)(e.id)]),
        "aria-hidden": "true"
      }, [
        n.value ? (m(), _(Te, { key: 0 }, [
          dt(ve(n.value), 1)
        ], 64)) : (m(), Y(r(vt), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      te("span", null, ve(a.value), 1)
    ])) : (m(), _("span", {
      key: 1,
      class: Qe(["kanban-assignee", "kanban-tone-" + r(gn)(e.id)]),
      title: a.value,
      role: "img",
      "aria-label": a.value
    }, [
      n.value ? (m(), _(Te, { key: 0 }, [
        dt(ve(n.value), 1)
      ], 64)) : (m(), Y(r(vt), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, hi));
  }
}), yi = {
  key: 0,
  class: "kanban-priority-label"
}, wi = ["data-priority"], ki = ["data-priority", "aria-label", "title"], xi = /* @__PURE__ */ Ne({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, a) => e.text ? (m(), _("span", yi, [
      te("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        U(r(vt), {
          name: r(tn)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, wi),
      dt(" " + ve(e.label ?? e.priority), 1)
    ])) : (m(), _("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      U(r(vt), {
        name: r(tn)[e.priority] ?? "tabler:flag"
      }, null, 8, ["name"])
    ], 8, ki));
  }
}), Si = ["data-type", "aria-label", "title"], $i = /* @__PURE__ */ Ne({
  __name: "IssueType",
  props: {
    type: {},
    label: {}
  },
  setup(e) {
    return (t, a) => (m(), _("span", {
      class: "kanban-card-type",
      role: "img",
      "data-type": e.type,
      "aria-label": e.label ?? e.type,
      title: e.label ?? e.type
    }, [
      U(r(vt), {
        name: r(vi)(e.type)
      }, null, 8, ["name"])
    ], 8, Si));
  }
}), Mi = ["data-key", "data-card-id", "data-compact", "aria-busy"], Ci = ["tabindex", "aria-label", "title"], Ii = { dir: "auto" }, Ti = { class: "kanban-card-meta" }, _i = ["title"], qi = {
  key: 1,
  class: "kanban-card-badges"
}, Ri = ["title"], Pi = ["title"], Ai = { key: 0 }, Oi = ["title", "aria-label"], Bi = ["tabindex", "aria-label", "aria-describedby", "disabled"], yn = /* @__PURE__ */ Ne({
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
    const a = e, n = t, i = K(() => Ft(a.item)), s = K(() => Qn(a.placements, a.item.type).visible), o = K(() => typeof a.item.values.priority == "string" ? a.item.values.priority : void 0), c = K(() => Zt(a.item.values.assignee)), f = K(() => {
      const v = a.item.values.labels;
      return Array.isArray(v) ? v.filter((l) => typeof l == "string") : [];
    });
    return (v, l) => (m(), _("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: l[6] || (l[6] = (p) => n("prefetch")),
      onPointerleave: l[7] || (l[7] = (p) => n("cancelPrefetch"))
    }, [
      te("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + i.value,
        title: i.value,
        onFocus: l[0] || (l[0] = (p) => {
          n("focus"), n("prefetch");
        }),
        onBlur: l[1] || (l[1] = (p) => n("cancelPrefetch")),
        onClick: l[2] || (l[2] = (p) => n("open"))
      }, [
        te("span", Ii, ve(i.value), 1)
      ], 40, Ci),
      te("div", Ti, [
        U($i, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        te("span", {
          class: "kanban-card-key",
          title: e.item.key
        }, ve(e.item.key), 9, _i),
        o.value ? (m(), Y(xi, {
          key: 0,
          priority: o.value,
          label: e.context.priorityLabels[o.value]
        }, null, 8, ["priority", "label"])) : H("", !0),
        s.value.length || f.value.length || e.parent ? (m(), _("div", qi, [
          e.parent ? (m(), _("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(Ft)(e.parent)
          }, [
            te("span", null, ve(e.parent.key), 1)
          ], 8, Ri)) : f.value.length ? (m(), _("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + f.value.join(", ")
          }, [
            te("span", null, ve(f.value[0]), 1),
            f.value.length > 1 ? (m(), _("b", Ai, "+" + ve(f.value.length - 1), 1)) : H("", !0)
          ], 8, Pi)) : H("", !0),
          (m(!0), _(Te, null, We(s.value, (p) => (m(), Y(Vt, {
            key: p.id,
            placement: p,
            input: { item: r(ta)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : H("", !0),
        typeof e.item.values.story_points == "number" ? (m(), _("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, ve(e.item.values.story_points), 9, Oi)) : H("", !0),
        c.value ? (m(), Y(gi, {
          key: 3,
          id: c.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : H("", !0)
      ]),
      e.writable ? (m(), _("button", {
        key: 0,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-card-menu",
        tabindex: e.tabIndex,
        "aria-label": "Move " + e.item.key,
        "aria-describedby": e.moveHelp,
        "aria-haspopup": "menu",
        disabled: e.pending,
        title: "Drag to move, or click for move options",
        onPointerdown: l[3] || (l[3] = (p) => n("pointer", p)),
        onKeydown: l[4] || (l[4] = (p) => n("pickup", p)),
        onClick: l[5] || (l[5] = (p) => n("menu", p))
      }, [
        U(r(vt), { name: "tabler:grip-vertical" })
      ], 40, Bi)) : H("", !0)
    ], 40, Mi));
  }
}), ia = 8;
function Ei(e, t, a, n, i) {
  const s = n + a, o = (e + a) / (t || 1);
  if (t <= 5 && o >= s) return o;
  const c = Math.max(1, Math.min(5, t, Math.floor((e + a - i) / s)));
  return Math.max(s, (e + a - i) / c);
}
function Li(e, t, a, n, i) {
  const s = Math.max(0, Math.floor(e / a) - 1), o = Math.min(n, s + ia, Math.ceil((e + t) / a) + 1);
  return Array.from({ length: Math.max(0, o - s) }, (f, v) => v + s);
}
function wn(e, t) {
  let a = 0;
  return { tops: e.map((i) => {
    const s = a;
    return a += i + t, s;
  }), heights: e, size: a };
}
function un(e, t) {
  let a = 0, n = e.tops.length;
  for (; a < n; ) {
    const i = a + n >> 1;
    t(i) ? n = i : a = i + 1;
  }
  return a;
}
function Ot(e, t) {
  return un(t, (a) => t.tops[a] + t.heights[a] > e);
}
function zi(e, t) {
  return un(t, (a) => t.tops[a] + t.heights[a] / 2 > e);
}
function Fi(e, t, a) {
  const n = a.tops.length, i = Math.max(0, Ot(e, a) - 1), s = Math.min(n, un(a, (o) => a.tops[o] >= e + t) + 1);
  return Array.from({ length: Math.max(0, s - i) }, (o, c) => c + i);
}
function Vi(e, t, a, n, i, s = "after") {
  if (e === i) return;
  const o = n.filter((p) => p !== e), c = i === void 0 ? -1 : o.indexOf(i);
  if (i !== void 0 && c < 0) return;
  const f = c < 0 ? o.length : c + (s === "after" ? 1 : 0), v = o[f], l = o[f - 1];
  if (!(t === a && (n.indexOf(e) === f || !v && !l)))
    return { item: e, source: t, target: a, ...l ? { after: l } : {}, ...v ? { before: v } : {} };
}
const ut = (e, t, a) => Math.max(t, Math.min(a, e)), $t = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", Kt = (e) => ({ x: e.clientX, y: e.clientY });
function kn(e, t, a) {
  const n = Math.min(48, (a - t) / 3);
  return e < t + n ? -Math.round(18 * ut((t + n - e) / n, 0, 1)) : e > a - n ? Math.round(18 * ut((e - a + n) / n, 0, 1)) : 0;
}
function ji(e) {
  const t = le(), a = W(), n = le(), i = le(), s = W(!1), o = W(""), c = W(!1);
  let f, v = 0, l, p, C, B, D = !1;
  const J = (d) => e.columns().find((b) => b.id === d), O = (d) => e.columns().findIndex((b) => b.id === d), R = (d) => e.columnElement(O(d))?.querySelector(".kanban-column-body");
  function S(d) {
    C = d, a.value ? a.value.style.transform = $t(d) : i.value && (i.value = { ...i.value, transform: $t(d) });
  }
  function L(d) {
    C = { x: d.left, y: d.top }, i.value = { width: d.width + "px", height: d.height + "px", transform: $t(C) };
  }
  function ke(d) {
    const b = t.value;
    !b || b.target.column === d.column && b.target.row === d.row || (t.value = { ...b, target: d }, b.target.column !== d.column && e.hold([.../* @__PURE__ */ new Set([b.source.column, d.column])]), o.value = J(d.column)?.title + ", position " + (d.row + 1) + ".");
  }
  function ie(d, b, $, P) {
    t.value = { item: d, source: b, target: b, keyboard: P }, n.value = d, L($), e.hold([b.column]), o.value = "Picked up " + d.key + ". " + J(b.column)?.title + ", position " + (b.row + 1) + ".", P && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function ue(d, b, $) {
    if (d.button !== 0 || !d.isPrimary || f || t.value || c.value || !e.canMove($.id)) return;
    const P = d.currentTarget.closest("[data-card-id]");
    if (!P) return;
    const N = Kt(d);
    f = {
      id: d.pointerId,
      source: b,
      item: $,
      rect: P.getBoundingClientRect(),
      start: N,
      point: N,
      overBoard: !0,
      rtl: getComputedStyle(P).direction === "rtl"
    };
  }
  function ne(d) {
    const b = f;
    if (!(!b || d.pointerId !== b.id)) {
      if (b.point = Kt(d), !t.value) {
        if (Math.hypot(b.point.x - b.start.x, b.point.y - b.start.y) < 5) return;
        e.viewport.value?.setPointerCapture(b.id), ie(b.item, b.source, b.rect, !1);
      }
      v || (v = requestAnimationFrame(_e));
    }
  }
  function Be(d, b) {
    const $ = e.viewport.value;
    if (!$) return;
    const { x: P, y: N } = d.point, V = $.getBoundingClientRect();
    if (d.overBoard = P >= V.left && P <= V.right && N >= V.top && N <= V.bottom, !d.overBoard) return;
    const X = $.scrollLeft, pe = d.rtl ? V.right - P - X : P - V.left + X, Se = ut(Math.floor(pe / e.columnStride()), 0, e.columns().length - 1), $e = e.columns()[Se], fe = e.columnElement(Se)?.querySelector(".kanban-column-body");
    if (!$e || !fe) return;
    const Pe = fe.getBoundingClientRect(), se = fe.scrollTop, Me = N - Pe.top - e.rowGap() + se, Ce = e.rows($e.id), Ie = b.target.column === $e.id ? b.target.row : Ce.tops.length, Ee = zi(Me, Ce);
    ke({ column: $e.id, row: Ee > Ie ? Ee - 1 : Ee });
    const w = kn(P, V.left, V.right), x = kn(N, Pe.top, V.bottom), q = w ? $.scrollWidth - $.clientWidth : 0, Z = w ? ut(X + w, d.rtl ? -q : 0, d.rtl ? 0 : q) : X, he = x ? ut(se + x, 0, fe.scrollHeight - fe.clientHeight) : se;
    return { viewport: $, scroll: fe, oldX: X, oldY: se, nextX: Z, nextY: he };
  }
  function _e() {
    v = 0;
    const d = f, b = t.value;
    if (!d || !b) return;
    const $ = Be(d, b);
    if (qe(d), !$) return;
    const { oldX: P, oldY: N, nextX: V, nextY: X } = $;
    P !== V && ($.viewport.scrollLeft = V), N !== X && ($.scroll.scrollTop = X), (P !== V || N !== X) && (v = requestAnimationFrame(_e));
  }
  function qe(d) {
    S({
      x: d.rect.left + d.point.x - d.start.x,
      y: d.rect.top + d.point.y - d.start.y
    });
  }
  function be() {
    f && e.viewport.value?.hasPointerCapture(f.id) && e.viewport.value.releasePointerCapture(f.id), f = void 0, cancelAnimationFrame(v), v = 0;
  }
  function xe(d) {
    const b = f;
    if (!b || d.pointerId !== b.id) return;
    const $ = t.value;
    $ && d.type === "pointerup" && (b.point = Kt(d), Be(b, $), qe(b)), be(), $ && (d.type === "pointerup" && b.overBoard ? Ue() : z());
  }
  function Ve(d) {
    const b = R(d.column);
    if (!b) return;
    const $ = b.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!$) return;
    const P = e.rows(d.column), N = $.top + (P.tops[d.row] ?? P.size), V = b.getBoundingClientRect(), X = e.viewport.value?.getBoundingClientRect();
    if (!(!X || N + (P.heights[d.row] ?? 0) < V.top || N > V.bottom || $.right < X.left || $.left > X.right))
      return { x: $.left, y: N };
  }
  async function me(d) {
    const b = a.value;
    if (!b || l?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const $ = d ? { transform: $t(d) } : { opacity: 0 };
    p?.cancel(), p = b.animate([{ transform: $t(C) }, $], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await p.finished.catch(() => {
    }), d && S(d), p?.cancel();
  }
  function ge(d, b, $) {
    const N = $.items.filter((V) => V.id !== d.item.id)[d.target.row];
    return Vi(
      d.item.id,
      b.state,
      $.state,
      $.items.map((V) => V.id),
      N?.id,
      N ? "before" : "after"
    );
  }
  function ye() {
    i.value = void 0, n.value = void 0, s.value = !1;
  }
  async function z(d = !0) {
    const b = t.value;
    if (!b || c.value) return;
    be(), c.value = !0, t.value = void 0, e.hold([]), await Ze(), await me(Ve(b.source)), ye(), o.value = "Move cancelled.", c.value = !1;
    const $ = J(b.source.column);
    d && b.keyboard && $ && await e.focus(b.item.id, $.state);
  }
  function oe() {
    const d = t.value;
    if (!B || !d) return;
    const b = J(d.source.column), $ = J(d.target.column);
    (!b || !$ || (B.sequence === void 0 ? b !== B.source && $ !== B.target : (b.asOf ?? -1) >= B.sequence && ($.asOf ?? -1) >= B.sequence)) && (t.value = void 0, B = void 0, c.value = !1);
  }
  ae(e.columns, oe);
  async function Ue() {
    const d = t.value;
    if (!d || c.value) return;
    const b = J(d.source.column), $ = J(d.target.column), P = b && $ && ge(d, b, $);
    if (!b || !$ || !P || !e.canMove(d.item.id)) {
      await z();
      return;
    }
    c.value = !0;
    const N = Ve(d.target);
    t.value = { ...d, placed: !0 }, e.hold([]);
    const V = e.move(P);
    await Ze(), await me(N), s.value = !0;
    const X = await V;
    if (!D) {
      if (X.status === "applied") {
        ye(), o.value = "Moved " + d.item.key + " to " + $.title + ".", B = { sequence: X.sequence, source: b, target: $ }, oe(), d.keyboard && await e.focus(d.item.id, $.state);
        return;
      }
      s.value = !1, t.value = void 0, await Ze(), await me(Ve(d.source)), ye(), o.value = X.status === "fields" ? "Complete the required fields to move " + d.item.key + "." : "Move refused. " + d.item.key + " returned to " + b.title + ".", c.value = !1, d.keyboard && X.status !== "fields" && await e.focus(d.item.id, b.state);
    }
  }
  function Ge(d, b, $) {
    if (d.key !== " " || t.value || c.value || !e.canMove($.id)) return;
    const P = d.currentTarget.closest("[data-card-id]");
    P && (d.preventDefault(), d.stopPropagation(), ie($, b, P.getBoundingClientRect(), !0));
  }
  async function k(d) {
    const b = t.value;
    if (!b?.keyboard || b.placed || c.value) return;
    const { key: $ } = d;
    if ($ === "Tab") {
      z(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes($)) return;
    if (d.preventDefault(), $ === " " || $ === "Enter") {
      await Ue();
      return;
    }
    const P = $ === "ArrowLeft" || $ === "ArrowRight", N = $ === "ArrowLeft" || $ === "ArrowUp" ? -1 : 1, V = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", X = O(b.target.column), pe = e.columns()[ut(X + (P ? N * (V ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!pe) return;
    const Se = ut(b.target.row + (P ? 0 : N), 0, pe.items.length - +(pe.id === b.source.column));
    ke({ column: pe.id, row: Se }), await e.reveal(pe.id, Se);
    const $e = Ve({ column: pe.id, row: Se });
    $e && t.value?.target.column === pe.id && t.value.target.row === Se && S($e);
  }
  function E(d) {
    d.key !== "Escape" || !t.value || c.value || (d.preventDefault(), d.stopPropagation(), z());
  }
  function F() {
    t.value && !c.value ? z(!1) : f && be();
  }
  return ae([e.viewport, e.active], ([d, b], $, P) => {
    const N = d?.ownerDocument.defaultView;
    !b || !N || (l = N, N.addEventListener("pointermove", ne, { passive: !0 }), N.addEventListener("pointerup", xe), N.addEventListener("pointercancel", xe), N.addEventListener("keydown", E, !0), N.addEventListener("blur", F), P(() => {
      N.removeEventListener("pointermove", ne), N.removeEventListener("pointerup", xe), N.removeEventListener("pointercancel", xe), N.removeEventListener("keydown", E, !0), N.removeEventListener("blur", F), be(), t.value && !c.value && z(!1);
    }));
  }, { flush: "post" }), ot(() => {
    D = !0, be(), p?.cancel(), e.hold([]);
  }), { pick: t, moving: c, lift: a, liftItem: n, liftBox: i, landing: s, announcement: o, begin: ue, pickup: Ge, keyboard: k, finish: Ue, start: ie, setTarget: ke };
}
const Ni = {
  key: 0,
  class: "kanban-window-tools"
}, Wi = {
  key: 1,
  class: "kanban-status-nav",
  "aria-label": "Jump to status"
}, Di = ["data-moving", "data-compact"], Ui = { class: "kanban-column-head" }, Ki = ["data-status-tone"], Hi = ["title"], Ji = ["aria-label"], Gi = ["onScrollPassive"], Yi = ["onKeydown"], Xi = {
  key: 1,
  class: "kanban-drop-slot",
  "aria-hidden": "true"
}, Zi = {
  key: 0,
  class: "kanban-column-footer"
}, Qi = {
  key: 0,
  role: "alert"
}, eo = {
  key: 1,
  class: "kanban-column-empty"
}, to = {
  key: 2,
  class: "kanban-column-empty"
}, no = ["id"], ao = {
  class: "kanban-visually-hidden",
  role: "status"
}, xn = 2, io = 18, oo = 44, so = 7, ro = /* @__PURE__ */ Ne({
  __name: "BoardViewport",
  props: {
    columns: {},
    context: {},
    placements: {},
    writable: { type: Boolean },
    active: { type: Boolean },
    compact: { type: Boolean },
    frozen: { type: Boolean },
    unused: { type: Boolean },
    openIssueState: {},
    statusHost: {},
    move: { type: Function },
    pendingIds: {},
    paging: {},
    person: { type: Function },
    destinations: { type: Function }
  },
  emits: ["open", "more", "prefetch", "cancelPrefetch", "create", "visible", "hold", "window"],
  setup(e, { expose: t, emit: a }) {
    const n = qt(), i = e, s = a, o = W(), c = W(), f = le([]), v = W(0), l = W(0), p = W(0), C = W(), B = le(/* @__PURE__ */ new Map()), D = jt(), J = W(0), O = W(0), R = K(() => v.value <= 520), S = W(0);
    ae(v, (u) => {
      (!i.frozen || !S.value) && (S.value = u);
    }, { immediate: !0 });
    const L = K(() => R.value ? Math.max(260 + J.value, (S.value + J.value) / Math.min(5, i.columns.length || 1)) : Ei(S.value, i.columns.length, J.value, 216, 40)), ke = K(() => Math.max(v.value, L.value * i.columns.length - J.value)), ie = K(() => {
      const u = i.openIssueState;
      if (!u) return -1;
      const h = typeof u == "string" ? [u] : Object.values(u);
      return i.columns.findIndex((g) => h.includes(g.state));
    });
    ae([ie, v, L], ([u]) => {
      u >= 0 && v.value && st(u);
    }, { flush: "post" });
    const ue = ji({
      viewport: o,
      active: () => i.active,
      columns: () => i.columns,
      columnElement: Je,
      columnStride: () => L.value,
      rowGap: () => O.value,
      rows: (u) => ye(i.columns.find((h) => h.id === u)).rows,
      canMove: w,
      hold: (u) => s("hold", u),
      move: (u) => i.move(u),
      reveal: tt,
      focus: (u, h) => nt(u, h, !0)
    }), { pick: ne, moving: Be, lift: _e, liftItem: qe, liftBox: be, landing: xe, announcement: Ve } = ue, me = le(/* @__PURE__ */ new Map());
    function ge(u) {
      const h = me.value.get(u.id);
      if (h) return h;
      const g = L.value - J.value - 4 * O.value - 26, T = i.compact || Ft(u).length * so <= g ? 1 : 2;
      return oo + T * io;
    }
    function ye(u) {
      const h = wn(u.items.map(ge), O.value), g = ne.value, T = g?.source.column === u.id, I = g?.target.column === u.id;
      let A = -1;
      if (g && (T || I && g.placed)) {
        const ce = g.source.row;
        A = u.items[ce]?.id === g.item.id ? ce : u.items.findIndex((y) => y.id === g.item.id);
      }
      if (!g || A < 0 && !I) return { base: h, rows: h, remove: A, insertion: -1 };
      const G = h.heights.filter((ce, y) => y !== A), ee = I ? Math.min(g.target.row, G.length) : -1;
      return ee >= 0 && G.splice(ee, 0, ge(g.item)), { base: h, rows: wn(G, O.value), remove: A, insertion: ee };
    }
    const z = /* @__PURE__ */ new Map();
    let oe;
    const Ue = {
      mounted(u, { value: h }) {
        h && (z.set(u, h), oe?.observe(u));
      },
      beforeUnmount(u) {
        z.delete(u), oe?.unobserve(u);
      }
    };
    function Ge(u) {
      let h;
      for (const { target: g, borderBoxSize: T } of u) {
        const I = z.get(g), A = T[0]?.blockSize;
        !I || !A || me.value.get(I) === A || (h ??= new Map(me.value), h.set(I, A));
      }
      h && k(() => {
        me.value = h;
      });
    }
    async function k(u) {
      const h = F.value.flatMap((I) => {
        const A = i.columns[I], G = se.get(A.id) ?? B.value.get(A.id) ?? 0;
        if (!G) return [];
        const { base: ee } = ye(A), ce = Ot(G, ee);
        return ce < ee.tops.length ? [{ id: A.id, item: A.items[ce].id, within: G - ee.tops[ce] }] : [];
      });
      u();
      const g = new Map(B.value);
      let T = !1;
      for (const { id: I, item: A, within: G } of h) {
        const ee = i.columns.find((M) => M.id === I), ce = ee?.items.findIndex((M) => M.id === A) ?? -1;
        if (!ee || ce < 0) continue;
        const y = ye(ee).base.tops[ce] + G;
        y !== (se.get(I) ?? B.value.get(I)) && (se.delete(I), g.set(I, y), T = !0);
      }
      T && await Me(g);
    }
    const E = K((u) => {
      if (!v.value || !l.value) return [];
      const h = Li(p.value, v.value, L.value, i.columns.length), g = ne.value ? [ne.value.source.column, ne.value.target.column].map((T) => i.columns.findIndex((I) => I.id === T)) : [];
      for (const T of new Set(g))
        if (!(T < 0 || h.includes(T))) {
          if (h.length === ia) {
            const I = h.find((A) => A * L.value < p.value - L.value && !g.includes(A)) ?? [...h].reverse().find((A) => !g.includes(A));
            I !== void 0 && h.splice(h.indexOf(I), 1);
          }
          h.push(T);
        }
      return g.length && h.sort((T, I) => T - I), u?.length === h.length && h.every((T, I) => T === u[I]) ? u : h;
    }), F = le([]);
    let d = 0;
    function b() {
      d = 0;
      const u = E.value, h = F.value.filter((A) => u.includes(A)), g = u.filter((A) => !h.includes(A)), T = (A) => A * L.value < p.value + v.value && (A + 1) * L.value > p.value, I = [...g.filter(T), ...g.filter((A) => !T(A))].slice(0, xn);
      F.value = [...h, ...I].sort((A, G) => A - G), g.length > I.length && (d = requestAnimationFrame(b));
    }
    ae(E, (u) => {
      cancelAnimationFrame(d), d = 0, u.filter((g) => !F.value.includes(g)).length <= xn || !F.value.length || ne.value ? F.value = u : b();
    }, { immediate: !0 });
    const $ = K(() => p.value === 0 ? i.columns[0]?.id : p.value >= ke.value - v.value - 1 ? i.columns.at(-1)?.id : i.columns[Math.round(p.value / L.value)]?.id), P = K(() => i.columns.map((u) => ({ id: u.id, title: u.title + " (" + u.count + ")" }))), N = K(() => new Map(i.columns.flatMap((u) => u.items.map((h) => [h.id, h]))));
    function V(u) {
      return u.parent ? N.value.get(u.parent) : void 0;
    }
    const X = K(() => Object.fromEntries(i.context.statuses.map((u) => [u.id, Jn(u)]))), pe = K(() => F.value.find((u) => i.columns[u].items.length > 0));
    let Se, $e = 0, fe = 0, Pe;
    const se = /* @__PURE__ */ new Map();
    ae(() => F.value.map((u) => i.columns[u].id).join("\0"), () => {
      s("visible", F.value.map((u) => i.columns[u].id));
    }, { immediate: !0 }), ae(() => i.columns, async (u, h) => {
      const g = new Map(B.value);
      for (const T of F.value) {
        const I = u[T], A = h.find((Q) => Q.id === I.id), G = Je(T)?.querySelector(".kanban-column-body");
        if (!A || !G || A === I || !G.scrollTop || ne.value?.source.column === I.id || ne.value?.target.column === I.id) continue;
        const ee = ye(A).base, ce = Ot(G.scrollTop, ee), y = A.items[ce], M = y ? I.items.findIndex((Q) => Q.id === y.id) : -1;
        if (M < 0) continue;
        const j = G.scrollTop + ye(I).base.tops[M] - ee.tops[ce];
        j !== G.scrollTop && g.set(I.id, j);
      }
      [...g].every(([T, I]) => B.value.get(T) === I) || await Me(g);
    }), ae([L, () => i.compact], () => k(() => {
      me.value = /* @__PURE__ */ new Map();
      for (const u of z.keys())
        oe?.unobserve(u), oe?.observe(u);
    })), fa(() => {
      const u = o.value;
      if (!u) return;
      const h = () => {
        const g = getComputedStyle(u);
        O.value = parseFloat(g.rowGap) || 0, J.value = parseFloat(g.columnGap) || 0, v.value = u.clientWidth, l.value = u.clientHeight;
      };
      h(), oe = new ResizeObserver(Ge);
      for (const g of z.keys()) oe.observe(g);
      Se = new ResizeObserver(([g]) => {
        !g || g.contentRect.width <= 0 || h();
      }), Se.observe(u);
    }), ae(() => i.active, (u) => {
      u || (cancelAnimationFrame(fe), fe = 0, se.clear(), Pe = void 0, $e++, c.value?.hide());
    }), ot(() => {
      Se?.disconnect(), oe?.disconnect(), cancelAnimationFrame(fe), cancelAnimationFrame(d), $e++;
    });
    async function Me(u) {
      B.value = u, await Ze();
      for (const h of F.value) {
        const g = Je(h)?.querySelector(".kanban-column-body");
        g && (g.scrollTop = u.get(i.columns[h].id) ?? 0);
      }
    }
    const Ce = K((u) => {
      const h = F.value.map(g);
      return u?.length === h.length && h.every((T, I) => T === u[I]) ? u : h;
      function g(T) {
        const I = i.columns[T], A = ne.value, G = A?.source.column === I.id, ee = A?.target.column === I.id, { base: ce, rows: y, remove: M, insertion: j } = ye(I), Q = y.tops.length, Oe = Fi(B.value.get(I.id) ?? 0, Math.max(0, l.value - 40), y), de = G || ee ? A : void 0, Xe = A?.placed ? Number(ee && M < 0) - Number(G && !ee && M >= 0) : 0, wt = I.count + Xe, Le = Oe.map((He) => {
          const Rt = y.tops[He];
          if (He === j) return { row: He, top: Rt, shift: 0, item: A?.placed ? A.item : void 0 };
          const rt = He - +(j >= 0 && He > j), Wt = rt + +(M >= 0 && rt >= M);
          return { row: He, top: ce.tops[Wt], shift: Rt - ce.tops[Wt], item: I.items[Wt] };
        }), ze = u?.find((He) => He.index === T);
        return ze && ze.size === y.size && ze.preview === de && ze.rows.length === Le.length && Le.every((He, Rt) => {
          const rt = ze.rows[Rt];
          return rt.row === He.row && rt.item === He.item && rt.top === He.top && rt.shift === He.shift;
        }) ? ze.column === I ? ze : { ...ze, column: I, count: wt } : { column: I, index: T, rows: Le, window: Oe, size: y.size, slots: Q, count: wt, target: ee && !A?.placed, preview: de };
      }
    });
    function Ie(u, h) {
      return C.value ? h.some(({ item: g }) => g?.id === C.value) ? C.value : "" : u === pe.value ? "first" : "";
    }
    function Ee(u, h, g) {
      return C.value === u.id || !C.value && h === pe.value && g === 0 ? 0 : -1;
    }
    function w(u) {
      return i.writable && !i.pendingIds.has(u);
    }
    function x() {
      return o.value && getComputedStyle(o.value).direction === "rtl";
    }
    function q(u, h) {
      se.set(u, h.currentTarget.scrollTop), he();
    }
    function Z(u) {
      Pe = Math.abs(u.currentTarget.scrollLeft), he();
    }
    function he() {
      fe || (fe = requestAnimationFrame(() => {
        if (fe = 0, Pe !== void 0 && (p.value = Pe, Pe = void 0), se.size) {
          B.value = new Map([...B.value, ...se]);
          for (const [u, h] of se) {
            const g = i.columns.find((T) => T.id === u);
            g && s("window", u, Ot(h, ye(g).rows));
          }
          se.clear();
        }
      }));
    }
    const Ke = {
      mounted(u, { value: h }) {
        const g = B.value.get(h);
        g && (u.scrollTop = g);
      }
    };
    async function De(u) {
      const h = o.value;
      u < 0 || !h || (p.value = Math.min(u * L.value, h.scrollWidth - h.clientWidth), await Ze(), h.scrollLeft = x() ? -p.value : p.value);
    }
    function et(u) {
      return De(i.columns.findIndex((h) => h.id === u));
    }
    function Je(u) {
      return o.value?.querySelector('[data-column-index="' + u + '"]');
    }
    function st(u) {
      const h = u * L.value, g = Math.abs(o.value?.scrollLeft ?? 0);
      if (h < g || h + L.value - J.value > g + v.value) return De(u);
    }
    async function tt(u, h) {
      const g = i.columns.findIndex((ee) => ee.id === u);
      await st(g), await Ze();
      const T = Je(g)?.querySelector(".kanban-column-body");
      if (!T || h < 0) return;
      const I = ye(i.columns[g]).rows, A = I.tops[h] ?? I.size, G = A + (I.heights[h] ?? 0) + 2 * O.value;
      A < T.scrollTop ? T.scrollTop = A : G > T.scrollTop + T.clientHeight && (T.scrollTop = G - T.clientHeight), B.value = new Map(B.value).set(u, T.scrollTop), await Ze();
    }
    async function nt(u, h, g = !1) {
      const T = ne.value, I = T?.placed && T.item.id === u ? i.columns.find((y) => y.id === T.target.column) : i.columns.find((y) => y.items.some((M) => M.id === u)) ?? i.columns.find((y) => y.state === h);
      if (!I) {
        o.value?.focus();
        return;
      }
      const A = T?.placed && T.item.id === u ? T.target.row : I.items.findIndex((y) => y.id === u);
      await tt(I.id, A);
      const G = Je(i.columns.indexOf(I)), ee = '[data-card-id="' + CSS.escape(u) + '"] ' + (g ? ".kanban-card-menu" : ".kanban-card-title"), ce = G?.querySelector(ee);
      if (!ce) {
        G?.focus({ preventScroll: !0 });
        return;
      }
      C.value = u, ce.focus({ preventScroll: !0 });
    }
    t({ restore: nt });
    function yt(u, h, g) {
      if (!(u.target instanceof HTMLElement) || !u.target.classList.contains("kanban-card-title")) return;
      let T = h, I = g;
      if (u.key === "ArrowDown") I++;
      else if (u.key === "ArrowUp") I--;
      else if (u.key === "ArrowRight") T += x() ? -1 : 1;
      else if (u.key === "ArrowLeft") T += x() ? 1 : -1;
      else return;
      const A = i.columns[T], G = A?.items[Math.min(I, A.items.length - 1)];
      !A || !G || (u.preventDefault(), nt(G.id, A.state));
    }
    async function we(u, h, g, T, I) {
      if (ne.value || Be.value || !w(g)) return;
      const A = i.columns.findIndex((Q) => Q.id === h), G = i.columns[A], ee = i.columns.find((Q) => Q.id === T);
      if (!G || !ee) return;
      const ce = G.items.findIndex((Q) => Q.id === g), y = G.items[ce], M = Je(A)?.querySelector('[data-card-id="' + CSS.escape(g) + '"]');
      if (!M || !y) return;
      const j = I ? Math.max(0, Math.min(ce + I, G.items.length - 1)) : ee.items.length;
      ue.start(y, { column: G.id, row: ce }, M.getBoundingClientRect(), u.detail === 0), ue.setTarget({ column: ee.id, row: j }), await tt(ee.id, j), await ue.finish();
    }
    async function re(u, h, g, T) {
      const I = ++$e, A = h.items.length, G = [
        { label: "Move up", disabled: T === 0, command: () => we(u, h.id, g.id, h.id, -1) },
        { label: "Move down", disabled: T === A - 1, command: () => we(u, h.id, g.id, h.id, 1) }
      ];
      f.value = [...G, { label: "Checking eligible statuses…", disabled: !0 }], c.value?.toggle(u);
      try {
        const ee = await i.destinations(g);
        if (I !== $e) return;
        f.value = [...G, ...ee.map((ce) => ({
          label: i.context.statusLabels[ce] ?? ce,
          command: () => {
            const y = i.columns.find((M) => M.state === ce);
            y && we(u, h.id, g.id, y.id);
          }
        }))];
      } catch (ee) {
        I === $e && (f.value = [...G, { label: it(ee).message, disabled: !0 }]);
      }
    }
    function Ae(u) {
      const h = i.paging.get(u.id);
      return h === void 0 || h === !0 ? void 0 : it(h).message;
    }
    return (u, h) => (m(), _(Te, null, [
      (m(), Y(an, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && R.value && e.columns.length > 5 ? (m(), _("div", Ni, [
          U(r(Nt), {
            "model-value": $.value,
            options: P.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": et
          }, null, 8, ["model-value", "options"])
        ])) : e.active && R.value && e.columns.length > 1 ? (m(), _("nav", Wi, [
          (m(!0), _(Te, null, We(e.columns, (g) => (m(), Y(r(Fe), {
            key: g.id,
            label: g.title,
            "aria-current": $.value === g.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: "secondary",
            onClick: (T) => et(g.id)
          }, null, 8, ["label", "aria-current", "onClick"]))), 128))
        ])) : H("", !0)
      ], 8, ["to", "disabled"])),
      te("section", {
        ref_key: "viewport",
        ref: o,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(ne) || r(Be) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: Z,
        onKeydown: h[4] || (h[4] = //@ts-ignore
        (...g) => r(ue).keyboard && r(ue).keyboard(...g))
      }, [
        te("div", {
          class: "kanban-board-track",
          style: kt({ width: ke.value + "px" })
        }, [
          (m(!0), _(Te, null, We(Ce.value, ({ column: g, index: T, rows: I, size: A, slots: G, count: ee, target: ce }, y, M, j) => {
            const Q = [
              g,
              T,
              I,
              A,
              G,
              ee,
              ce,
              L.value,
              e.unused,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              Ie(T, I),
              ...I.map(({ item: de }) => de && e.person(de)),
              ...I.map(({ item: de }) => de && V(de))
            ];
            if (j && j.el && j.key === g.id && va(j, Q)) return j;
            const Oe = (m(), _("section", {
              key: g.id,
              class: "kanban-column kx-focus-outline",
              style: kt({ width: L.value - J.value + "px", insetInlineStart: T * L.value + "px" }),
              "data-state": g.state,
              "data-column-index": T,
              "data-drop-target": ce || void 0,
              "aria-label": g.title,
              tabindex: "-1"
            }, [
              te("header", Ui, [
                te("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": X.value[g.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Ki),
                te("h2", {
                  title: g.title
                }, ve(g.title), 9, Hi),
                te("span", {
                  class: "kanban-column-count",
                  "aria-label": ee + " " + r(n).many
                }, ve(ee), 9, Ji)
              ]),
              ht((m(), _("div", {
                class: "kanban-column-body",
                onScrollPassive: (de) => q(g.id, de)
              }, [
                te("div", {
                  class: "kanban-row-track",
                  style: kt({ height: A + "px" })
                }, [
                  (m(!0), _(Te, null, We(I, ({ row: de, top: Xe, shift: wt, item: Le }) => ht((m(), _("div", {
                    key: Le?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: kt({
                      insetBlockStart: Xe + "px",
                      height: Le || !r(be) ? void 0 : r(be).height,
                      transform: wt ? "translateY(" + wt + "px)" : void 0
                    }),
                    onKeydown: (ze) => Le && yt(ze, T, de)
                  }, [
                    Le ? (m(), Y(yn, {
                      key: 0,
                      item: Le,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(Le.id),
                      person: e.person(Le),
                      parent: V(Le),
                      "move-help": r(D),
                      "tab-index": Ee(Le, T, de),
                      onOpen: (ze) => s("open", Le),
                      onFocus: (ze) => C.value = Le.id,
                      onPrefetch: (ze) => s("prefetch", Le.id),
                      onCancelPrefetch: h[0] || (h[0] = (ze) => s("cancelPrefetch")),
                      onMenu: (ze) => re(ze, g, Le, de),
                      onPickup: (ze) => r(ue).pickup(ze, { column: g.id, row: de }, Le),
                      onPointer: (ze) => r(ue).begin(ze, { column: g.id, row: de }, Le)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (m(), _("div", Xi))
                  ], 44, Yi)), [
                    [Ue, Le?.id]
                  ])), 128))
                ], 4),
                g.after ? (m(), _("div", Zi, [
                  Ae(g) ? (m(), _("p", Qi, ve(Ae(g)), 1)) : H("", !0),
                  U(r(Fe), {
                    label: Ae(g) ? "Retry" : "Load more " + r(n).many,
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(g.id) === !0,
                    onClick: (de) => s("more", g)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : e.unused && e.writable && !T ? (m(), _("div", eo, [
                  U(r(Fe), {
                    label: "Create the first " + r(n).one,
                    text: "",
                    size: "small",
                    onClick: h[1] || (h[1] = (de) => s("create"))
                  }, {
                    icon: Re(({ class: de }) => [
                      U(r(je), {
                        icon: "tabler:plus",
                        class: Qe(de),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ])) : G ? H("", !0) : (m(), _("p", to, [
                  U(r(je), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  dt(" No " + ve(r(n).many), 1)
                ]))
              ], 40, Gi)), [
                [Ke, g.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return Oe.memo = Q, Oe;
          }, h, 2), 128))
        ], 4)
      ], 40, Di),
      r(be) && r(qe) ? ht((m(), _("div", {
        key: 0,
        ref_key: "lift",
        ref: _e,
        class: "kanban-drag-lift",
        style: kt(r(be)),
        inert: "",
        "aria-hidden": "true"
      }, [
        U(yn, {
          item: r(qe),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(qe)),
          parent: V(r(qe)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [At, !r(xe)]
      ]) : H("", !0),
      te("span", {
        id: r(D),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, no),
      te("span", ao, ve(r(Ve)), 1),
      U(r(ha), {
        ref_key: "menu",
        ref: c,
        model: f.value,
        popup: ""
      }, null, 8, ["model"])
    ], 64));
  }
});
function Sn(e, t, a = []) {
  const { item: n, access: i, transitions: s, field_edit: o } = e;
  if (!i.write || n.id !== t.item || n.state !== t.source) return;
  const c = t.before || t.after ? [{
    op: "rank",
    item: n.id,
    ...t.before ? { before: t.before } : {},
    ...t.after ? { after: t.after } : {}
  }] : [];
  if (t.source === t.target)
    return c.length ? (c[0].expect_version = n.version, { operations: c, required: [] }) : void 0;
  const f = s?.find((l) => !l.region && l.to === t.target);
  if (!f) return;
  const v = [.../* @__PURE__ */ new Set([...f.require ?? [], ...a])].filter((l) => n.values[l] == null);
  if (!v.some((l) => o?.[l] !== "editable"))
    return {
      operations: [{ op: "transition", item: n.id, transition: f.id, expect_version: n.version }, ...c],
      required: v
    };
}
function lo(e, t) {
  const a = new Map(t.map((o) => [o.id, Jn(o)]));
  let n = 0, i = 0, s = 0;
  for (const { count: o, state: c } of e) {
    const f = a.get(c);
    f !== "success" && (n += o), f === "info" && (i += o), f === "danger" && (s += o);
  }
  return `${n.toLocaleString()} open · ${i.toLocaleString()} in progress · ${s.toLocaleString()} blocked`;
}
function uo(e) {
  const t = le(), a = Tt();
  return ae(e.board, () => {
    a(), t.value = void 0;
  }, { flush: "sync" }), ae(e.counted, (n) => {
    n && (a(), t.value = n);
  }, { immediate: !0 }), ae(e.seen, async (n) => {
    if (n === void 0) return;
    const i = a();
    try {
      const s = await e.read(n);
      i() && (t.value = s);
    } catch {
      i() && (t.value = void 0);
    }
  }, { immediate: !0 }), ot(() => a()), K(() => t.value && lo(t.value, e.statuses()));
}
const co = { class: "kanban-filter-fields" }, fo = ["for"], vo = {
  key: 0,
  class: "kanban-filter-chips",
  role: "group",
  "aria-label": "Active filters"
}, mo = /* @__PURE__ */ Ne({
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
    const a = qt(), n = e, i = t, s = W(), o = W(), c = W(!1), f = jt(), v = K(() => {
      const O = n.context.fields.filter(ei), R = [
        { id: "type", title: "Type", options: n.context.itemTypes.map((S) => ({ id: S.id, label: S.title })) },
        { id: "state", title: "Status", options: n.context.statuses.map((S) => ({ id: S.id, label: S.name })) },
        ...O.filter((S) => S.code === "priority" && S.options?.length).map((S) => ({ id: S.code, title: S.title ?? S.code, options: S.options ?? [] }))
      ];
      for (const S of n.placements) {
        if (S.slot !== "filter" || S.tag || !S.target.startsWith("field:")) continue;
        const L = S.target.slice(6);
        if (R.some((ie) => ie.id === L)) continue;
        const ke = n.context.fields.find((ie) => ie.code === L)?.options;
        ke?.length && R.push({ id: L, title: S.title, options: ke });
      }
      return R;
    }), l = K(() => n.placements.filter((O) => O.slot === "filter" && O.tag));
    function p(O, R) {
      const S = n.selection.filter((L) => L.id !== O);
      R && S.push(R), i("apply", S);
    }
    function C(O) {
      const R = n.selection.find((S) => S.id === O)?.selection.where;
      return R && "value" in R ? R.value : void 0;
    }
    function B(O, R) {
      const S = O.options.find((L) => L.id === R);
      p(O.id, S ? {
        id: O.id,
        label: O.title + ": " + (S.label ?? S.id),
        selection: { where: { field: O.id, op: "eq", value: S.id } }
      } : void 0);
    }
    function D(O, R) {
      if (R === null) return p(O.id);
      const S = fi(O, R);
      S && p(O.id, { id: O.id, label: O.title, selection: S });
    }
    function J() {
      c.value = !0, o.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (O, R) => (m(), _(Te, null, [
      (m(), Y(an, {
        to: e.control,
        disabled: !e.control
      }, [
        te("div", {
          ref_key: "anchor",
          ref: o,
          class: "kanban-filter-anchor"
        }, [
          U(r(Fe), {
            class: "kanban-filter-trigger",
            label: "Filter",
            badge: e.selection.length ? String(e.selection.length) : void 0,
            "aria-label": "Filter" + (e.selection.length ? ", " + e.selection.length + " active" : ""),
            "aria-haspopup": "dialog",
            "aria-expanded": c.value,
            title: "Filter " + r(a).many,
            type: "button",
            severity: "secondary",
            outlined: "",
            onClick: R[0] || (R[0] = bt((S) => s.value?.toggle(S), ["stop"]))
          }, {
            icon: Re(({ class: S }) => [
              U(r(je), {
                icon: "tabler:filter",
                class: Qe(S),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded", "title"]),
          U(r(ga), {
            ref_key: "popover",
            ref: s,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": r(a).One + " filters",
            onShow: J,
            onHide: R[1] || (R[1] = (S) => c.value = !1)
          }, {
            default: Re(() => [
              te("div", co, [
                (m(!0), _(Te, null, We(v.value, (S) => (m(), _("div", {
                  key: S.id,
                  class: "kanban-filter-field"
                }, [
                  te("label", {
                    for: r(f) + "-" + S.id
                  }, ve(S.title), 9, fo),
                  U(r(Nt), {
                    "input-id": r(f) + "-" + S.id,
                    "model-value": C(S.id),
                    options: S.options,
                    "option-label": "label",
                    "option-value": "id",
                    "aria-label": S.title,
                    placeholder: "Any",
                    size: "small",
                    fluid: "",
                    "show-clear": "",
                    "append-to": "self",
                    "onUpdate:modelValue": (L) => B(S, L)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (m(!0), _(Te, null, We(l.value, (S) => (m(), Y(Vt, {
                  key: S.id,
                  placement: S,
                  input: { board: e.board, target: S.target, selection: e.selection.find((L) => L.id === S.id)?.selection },
                  onFilter: (L) => D(S, L)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 8, ["aria-label"])
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (m(), _("div", vo, [
        (m(!0), _(Te, null, We(e.selection, (S) => (m(), Y(r(Fe), {
          key: S.id,
          label: S.label,
          "icon-pos": "right",
          "aria-label": "Remove " + S.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (L) => p(S.id)
        }, {
          icon: Re(() => [
            U(r(je), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (m(), Y(r(Fe), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: R[2] || (R[2] = (S) => i("apply", []))
        })) : H("", !0)
      ])) : H("", !0)
    ], 64));
  }
});
function $n(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function bo(e, t, a) {
  const n = await e.boardRead(t, "apply", a), i = (n.outcomes ?? []).find((s) => s.status !== "applied" && s.status !== "unchanged");
  if (i) {
    const s = i.findings?.[0]?.code ?? i.error?.code ?? i.status, o = new Ye({ code: s, retryable: !1 }, i.status === "denied" ? 403 : 409), c = s === "version_mismatch" ? "This changed. Open it again to review the latest version before saving." : i.findings?.[0]?.message;
    throw c && (o.message = c), o;
  }
  if (!n.outcomes?.length) throw new Ye({ retryable: !0 });
  return n;
}
const nn = 200, Mn = nn - Ct;
function po(e, t, a) {
  if (e)
    for (let n = e.length - 1; n >= 0; n--) {
      const i = e[n];
      if (i.row <= t && i.row < a) return i;
    }
}
function Cn(e, t, a) {
  const n = /* @__PURE__ */ new Set();
  return [...e, ...t].filter((i) => !n.has(i.id) && !!n.add(i.id)).slice(0, a);
}
function ho(e, t) {
  let a = e.items.length === t.items.length;
  const n = e.items.map((i, s) => {
    const o = t.items[s];
    return o?.id === i.id && o.version === i.version ? o : (a = !1, i);
  });
  return a ? t.items : n;
}
function go(e, t) {
  return t == null ? { field: e, op: "is_null", value: !0 } : { field: e, op: "eq", value: t };
}
function Ht(e, t, a, n) {
  const i = new Map(t.filter((o) => typeof o.value == "string").map((o) => [o.value, o]));
  return [.../* @__PURE__ */ new Set([...e.statuses.map((o) => o.id), ...i.keys()])].map((o) => {
    const c = i.get(o);
    return {
      id: n ? JSON.stringify([n, o]) : o,
      state: o,
      title: e.statusLabels[o] ?? o,
      count: c?.count ?? 0,
      items: c?.items ?? [],
      after: c?.after,
      lane: n,
      asOf: a
    };
  });
}
function yo(e, t, a) {
  if (!a) return [{ id: "", columns: Ht(e, t.groups ?? [], t.as_of) }];
  const n = /* @__PURE__ */ new Map();
  for (const s of t.groups ?? [])
    for (const o of s.groups ?? []) {
      const c = JSON.stringify(o.value ?? null), f = n.get(c) ?? { value: o.value, buckets: [] };
      f.buckets.push({ ...o, value: s.value, field: "state" }), n.set(c, f);
    }
  const i = e.fields.find((s) => s.code === a);
  return n.size ? Array.from(n, ([s, o]) => {
    const c = o.value, f = c == null ? "No " + (i?.title ?? a) : i?.options?.find((v) => v.id === c)?.label ?? String(c);
    return { id: s, title: f, columns: Ht(e, o.buckets, t.as_of, go(a, c)) };
  }) : [{ id: "", columns: Ht(e, [], t.as_of) }];
}
function wo(e) {
  const t = /* @__PURE__ */ new Map(), a = le([]), n = le(), i = le([]), s = le(), o = le([void 0]), c = W(0), f = le(), v = W(!1), l = W(!1), p = le(/* @__PURE__ */ new Map()), C = K(() => Et(e.schema(), n.value)), B = Tt(), D = le([]), J = le(/* @__PURE__ */ new Set());
  let O = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map(), S = 0, L = 0, ke = 0;
  const ie = () => ({
    filters: a.value,
    saved: n.value,
    lanes: i.value,
    backlog: s.value,
    anchors: o.value,
    backlogIndex: c.value,
    visible: D.value,
    subgroupLimited: l.value,
    columnEdges: O,
    rowOffsets: R,
    sequence: L
  }), ue = /* @__PURE__ */ new Map();
  let ne = e.firstView;
  function Be(k, E = !1) {
    ft(k) && (ue.clear(), t.clear(), _e(), E || e.accessLost()), f.value = k;
  }
  function _e() {
    S++, B(), L = 0, n.value = void 0, D.value = [], J.value = /* @__PURE__ */ new Set(), O = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map(), i.value = [], s.value = void 0, o.value = [void 0], c.value = 0, f.value = void 0, l.value = !1, v.value = !1, p.value = /* @__PURE__ */ new Map();
  }
  const qe = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  ae([() => e.board().board_id, () => e.schema().generation, e.tab], ([k, E, F], [d, b, $]) => {
    k !== d && (ke = 0), k !== d || E !== b ? (ue.clear(), t.clear()) : ue.set($, ie()), a.value = [], _e();
    const P = ue.get(F);
    P && (a.value = P.filters, n.value = P.saved, i.value = P.lanes, s.value = P.backlog, o.value = P.anchors, c.value = P.backlogIndex, D.value = P.visible, l.value = P.subgroupLimited, O = P.columnEdges, R = P.rowOffsets, L = P.sequence);
  }, { flush: "sync" }), ae(() => e.board().access.read, (k) => {
    k || (ue.clear(), _e());
  }, { flush: "sync" }), ot(() => {
    S++, B();
  });
  function be(k) {
    a.value = k, _e();
  }
  function xe(k) {
    return Math.max(L, ke, k ?? 0) || void 0;
  }
  const Ve = (k) => k === "backlog" || !!e.sharedView?.();
  function me(k) {
    const E = e.tab();
    if (E !== "board" && !Ve(E) || v.value) return;
    const F = Math.max(ke, k ?? 0), d = E !== "board" ? !!s.value && s.value.as_of >= F : !!i.value.length && i.value.every((b) => b.columns.every(($) => !D.value.length || D.value.includes($.id) ? ($.asOf ?? 0) >= F : !0));
    !f.value && d || ge({ minSeq: k, revalidate: !1 });
  }
  async function ge({ minSeq: k, revalidate: E, token: F } = { revalidate: !1 }, d) {
    ke = Math.max(ke, k ?? 0), E && (ue.clear(), t.clear());
    const b = e.tab();
    if (b !== "board" && !Ve(b)) return;
    const $ = e.board();
    if (!$.access.read) {
      _e();
      return;
    }
    const P = qe(), N = B(), V = n.value, X = a.value, pe = b === "board" || b === "backlog" ? void 0 : e.sharedView?.(), Se = !E && ne?.board === $.board_id && ne.tab === b ? ne : void 0;
    ne = void 0, v.value = !0, f.value = void 0;
    try {
      const $e = e.readView?.() ?? zt(e.work, $.board_id), fe = pe ?? (!E && t.get(P) || await (Se?.view ?? $e(rn(b === "board" ? "board" : "backlog"))));
      if (!N()) return;
      V && bn($.board_id, e.schema().generation, V, X) !== bn($.board_id, e.schema().generation, fe, X) && (i.value = [], s.value = void 0, o.value = [void 0], c.value = 0, O.clear(), R.clear()), t.set(P, fe);
      const Pe = Qt(fe, X), se = xe(k), Me = F ? { min_seq: se, token: F } : { min_seq: se }, Ce = Se && !X.length ? await Se.page : void 0;
      if (!N()) return;
      const Ie = !F && Ce && Ce.as_of >= (se ?? 0) ? Ce : void 0;
      if (b !== "board") {
        const Ee = d ?? c.value, w = o.value[Ee], x = Yn, q = Mt(Ie ?? (X.length || fe.view.group_by ? await e.work.boardRead($.board_id, "query", { ...Pe, limit: x, after: w, ...Me }) : await e.work.runView(fe.view_id, { limit: x, after: w, ...Me })));
        if (!N()) return;
        s.value = q, c.value = Ee, L = Math.max(L, q.as_of);
      } else {
        const Ee = i.value.flatMap((we) => we.columns), w = Ee.filter((we) => D.value.includes(we.id) && !J.value.has(we.id)), x = fe.view.sub_group_by, q = !!Ee.length && !E && !x;
        if (q && !w.length) return;
        const Z = q ? sn(Pe.where, { field: "state", op: "in", value: w.map((we) => we.state) }) : Pe.where, he = Math.min(nn, Math.max(Gn, ...w.map((we) => we.items.length))), Ke = { ...Pe, where: Z, group_by: "state", sub_group_by: x, limit: he, ...Me };
        let De = Ie ?? (q || X.length ? await e.work.boardRead($.board_id, "query", Ke) : await e.work.runView(fe.view_id, { limit: he, ...Me }));
        if (!N()) return;
        const et = !!x && (De.group_limited === !0 || !!De.group_after);
        if (et && (De = await e.work.boardRead($.board_id, "query", { ...Ke, sub_group_by: void 0 }), !N()))
          return;
        Mt(De);
        const Je = yo(Et(e.schema(), fe), De, et ? void 0 : x), st = new Map(Ee.map((we) => [we.id, we])), tt = new Set(w.map((we) => we.id)), nt = await Promise.all(Je.map(async (we) => ({
          ...we,
          columns: await Promise.all(we.columns.map(async (re) => {
            const Ae = st.get(re.id);
            if (!Ae) return re;
            if (J.value.has(re.id) || q && !tt.has(re.id)) return Ae;
            if (E || (re.items = ho(re, Ae)), Ae.items.length <= nn || re.count <= re.items.length) return re;
            const u = R.get(re.id) ?? 0, h = tt.has(re.id) && u >= Mn ? po(O.get(re.id), u, Ae.items.length) : void 0, g = Ae.items.findIndex((y) => y.id === re.items.at(-1)?.id) + 1, T = Cn(re.items, Ae.items.slice(g || re.items.length), re.count);
            if (!h) return { ...re, items: T, after: T.length < re.count ? Ae.after : void 0 };
            const I = T.findIndex((y) => y.id === h.cursor.id) + 1 || h.row, A = Math.min(2 * Ct, Ae.items.length - h.row), G = Mt(await e.work.boardRead(
              $.board_id,
              "query",
              { ...pn(Pe, { ...re, after: h.cursor }, se, A), ...Me }
            )), ee = Cn([...T.slice(0, I), ...G.items ?? []], T.slice(I + A), re.count), ce = I + A >= T.length ? G.after : Ae.after;
            return { ...re, items: ee, after: ee.length < re.count ? ce : void 0 };
          }))
        })));
        if (!N()) return;
        const yt = new Map(i.value.flatMap((we) => we.columns.map((re) => [re.id, re])));
        i.value = nt.map((we) => ({
          ...we,
          columns: we.columns.map((re) => {
            const Ae = yt.get(re.id), u = Ae !== st.get(re.id) || p.value.get(re.id) === !0;
            return Ae && (u || J.value.has(re.id)) ? Ae : re;
          })
        })), l.value = et, L = Math.max(L, De.as_of);
      }
      n.value = fe;
    } catch ($e) {
      N() && Be($e, E);
    } finally {
      N() && (v.value = !1);
    }
  }
  function ye(k, E) {
    const F = new Map(p.value);
    E === void 0 ? F.delete(k) : F.set(k, E), p.value = F;
  }
  async function z(k) {
    if (p.value.get(k.id) === !0 || !k.after || !n.value) return;
    const E = S, F = e.board().board_id, d = k.after, b = pn(Qt(n.value, a.value), k, xe());
    ye(k.id, !0);
    try {
      const $ = Mt(await e.work.boardRead(F, "query", b));
      if (E !== S) return;
      const P = new Set(k.items.map((V) => V.id)), N = ($.items ?? []).filter((V) => !P.has(V.id));
      N.length && i.value.some((V) => V.columns.includes(k)) && O.set(k.id, [...O.get(k.id) ?? [], { row: k.items.length, cursor: d }]), i.value = i.value.map((V) => ({
        ...V,
        columns: V.columns.map((X) => X === k ? {
          ...X,
          after: $.after,
          items: [...X.items, ...N]
        } : X)
      })), L = Math.max(L, $.as_of), ye(k.id);
    } catch ($) {
      if (E !== S) return;
      ye(k.id, $), ft($) && Be($);
    }
  }
  function oe(k, E) {
    const F = R.get(k) ?? 0;
    return R.set(k, E), E >= Mn && Math.floor(E / Ct) !== Math.floor(F / Ct);
  }
  function Ue(k) {
    return k.length ? v.value ? !0 : i.value.some((E) => E.columns.some((F) => k.includes(F.id) && (F.asOf ?? 0) < ke)) : !1;
  }
  async function Ge(k) {
    const E = s.value;
    if (!(v.value || !E)) {
      if (k === 1) {
        if (!E.after) return;
        o.value = [...o.value.slice(0, c.value + 1), E.after];
      } else if (!c.value) return;
      await ge(void 0, c.value + k);
    }
  }
  return {
    context: C,
    saved: n,
    lanes: i,
    backlog: s,
    backlogIndex: c,
    error: f,
    fetching: v,
    paging: p,
    subgroupLimited: l,
    visible: D,
    held: J,
    select: be,
    activate: me,
    refresh: ge,
    more: z,
    pageBacklog: Ge,
    visibleRow: oe,
    visibleNeedsRefresh: Ue
  };
}
const ko = ["aria-label"], xo = {
  key: 0,
  class: "kanban-view-notice",
  role: "status"
}, So = {
  key: 4,
  class: "kanban-board-pane"
}, $o = /* @__PURE__ */ Ne({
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
    readView: { type: [Function, Object] },
    sharedView: {},
    sequence: {},
    fieldControl: {},
    usePrincipalNames: { type: Function }
  },
  emits: ["openIssue", "prefetchIssue", "cancelPrefetch", "moveForm", "accessLost", "createIssue"],
  setup(e, { expose: t, emit: a }) {
    const n = qt(), i = pt(() => import("./BacklogEditor-w7OTIJ4I.js")), s = pt(() => import("./BacklogTable-CbKIIQum.js")), o = e, c = a, f = le([]), v = /* @__PURE__ */ new Map(), l = W(""), p = W(), C = W(), B = W(), D = le(), J = le(/* @__PURE__ */ new Set()), O = le(), R = le(), S = le(), L = K(() => o.board.access.read && o.board.access.write), ke = K(() => ln(o.schema.extensions, o.board.access)), ie = wo({
      board: () => o.board,
      schema: () => o.schema,
      tab: () => o.route.tab,
      work: o.work,
      firstView: o.firstView,
      readView: () => o.readView,
      sharedView: () => o.sharedView,
      accessLost: () => {
        S.value = void 0, R.value = void 0, c("accessLost"), d(void 0, !0);
      }
    }), { context: ue, lanes: ne, backlog: Be, backlogIndex: _e, error: qe, fetching: be, paging: xe, subgroupLimited: Ve } = ie, me = K(() => o.route.tab === "backlog" || !!o.sharedView), ge = K(() => o.sharedView?.view.columns ?? ie.saved.value?.view.columns), ye = K(() => ne.value.find((w) => w.id === l.value) ?? ne.value[0]), z = K((w) => {
      if (!o.board.access.read) return;
      const x = o.schema.generation;
      if (o.route.tab !== "board") return w?.generation === x ? w : void 0;
      if (ye.value) return { generation: x, lane: ye.value, context: ue.value, paging: xe.value };
    }), oe = K(() => ne.value.some((w) => w.columns.some((x) => x.count > 0))), Ue = uo({
      board: () => o.board.board_id,
      statuses: () => Et(o.schema).statuses,
      counted: () => o.route.tab === "board" && ne.value.length && !f.value.length ? ne.value.flatMap((w) => w.columns.map(({ state: x, count: q }) => ({ state: x, count: q }))) : void 0,
      seen: () => me.value ? Be.value?.as_of : void 0,
      read: async (w) => {
        const x = o.readView ?? zt(o.work, o.board.board_id), q = Qt(await x(rn("board")), []);
        return (Mt(await o.work.boardRead(o.board.board_id, "query", { ...q, group_by: "state", limit: 1, min_seq: w })).groups ?? []).map((he) => ({ state: String(he.value), count: he.count }));
      }
    }), Ge = K(() => {
      const w = new Set(ue.value.fields.filter((x) => x.type === "principal").map((x) => x.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...me.value ? ge.value ?? [] : []])].filter((x) => w.has(x));
    }), k = o.usePrincipalNames?.(() => ((me.value ? Be.value?.items : ye.value?.columns.filter((x) => ie.visible.value.includes(x.id)).flatMap((x) => x.items)) ?? []).flatMap((x) => Ge.value.map((q) => Zt(x.values[q]))));
    let E = !0;
    ot(() => {
      E = !1;
    });
    let F;
    function d(w, x = !1, q) {
      (o.invalidate ?? F?.invalidate)?.(w, x, q);
    }
    t({ refresh: ie.refresh, boardSummary: Ue }), ae(() => o.board.board_id, (w, x, q) => {
      if (o.invalidate) return;
      const Z = Wn(async (Ke) => {
        Ke.revalidate && await o.revalidate?.(), E && o.board.board_id === w && await ie.refresh(Ke);
      });
      F = Z;
      const he = Dn(w, Z, () => Z.stop());
      Z.invalidate(), q(() => {
        he(), Z.stop(), F === Z && (F = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let b = !1;
    ma(() => {
      b = !0;
    }), ba(() => {
      b && (b = !1, d());
    });
    let $ = !1;
    Pn(() => {
      $ && !o.invalidate && d(void 0, !0), $ = !0;
    }), ae([() => o.board.board_id, () => o.schema.generation], () => {
      v.clear(), f.value = [], l.value = "";
    }), ae(() => o.route.tab, (w) => {
      f.value = v.get(w) ?? [], S.value = void 0, O.value = void 0, R.value = void 0, ie.activate(o.sequence);
    }, { immediate: !0 }), ae(() => o.sharedView?.view_id, (w) => {
      w && ie.activate(o.sequence);
    }), ae(() => o.schema.generation, () => d()), ae(() => o.board.access.write, (w) => {
      w || (S.value = void 0, R.value = void 0);
    }), ae(ke, (w) => {
      const x = new Set(w.map((Z) => Z.id)), q = f.value.filter((Z) => !Z.id.includes(":") || x.has(Z.id));
      q.length !== f.value.length && P(q);
    });
    function P(w) {
      v.set(o.route.tab, w), f.value = w, ie.select(w.map((x) => x.selection)), ie.activate(o.sequence);
    }
    function N(w) {
      const x = typeof w.state == "string" ? w.state : void 0;
      D.value = { item: w.id, status: x }, c("openIssue", w, Se(w));
    }
    function V(w) {
      if (o.route.tab !== "board") return;
      const x = ie.visible.value;
      ie.visible.value = w, x.length && ie.visibleNeedsRefresh(w.filter((q) => !x.includes(q))) && d();
    }
    function X(w) {
      const x = ie.held.value;
      x.size === w.length && w.every((q) => x.has(q)) || (ie.held.value = new Set(w), x.size && !w.length && d());
    }
    function pe(w, x) {
      o.route.tab === "board" && ie.visibleRow(w, x) && d();
    }
    ae(() => o.route.issue, async (w, x) => {
      if (w || !x) return;
      const q = D.value ?? { item: x };
      await Ze(), o.route.tab === "board" && C.value?.restore(q.item, q.status), me.value && B.value?.restore(q.item);
    });
    function Se(w, x = "assignee") {
      return k?.(Zt(w.values[x]));
    }
    async function $e(w) {
      const x = await ii(o.work, o.board.board_id, w, ["transitions"]), q = ue.value.itemTypes.find((he) => he.id === x.item.type)?.process, Z = ue.value.definitions.find((he) => he.id === q)?.transitions;
      return { ...x, transitions: x.transitions?.filter((he) => !Z?.some((Ke) => Ke.id === he.id && Ke.preparer)) };
    }
    function fe(w, x) {
      const q = ue.value.itemTypes.find((Z) => Z.id === w.type)?.process;
      return ue.value.definitions.find((Z) => Z.id === q)?.states.find((Z) => Z.id === x)?.require;
    }
    async function Pe(w) {
      if (!L.value) return [];
      const x = await $e(w.id);
      return !x.access.write || x.item.state !== w.state ? [] : [...new Set((x.transitions ?? []).filter((q) => Sn(
        x,
        { item: w.id, source: String(x.item.state), target: q.to },
        fe(w, q.to)
      )).map((q) => q.to))];
    }
    function se(w, x) {
      const q = new Set(J.value);
      x ? q.add(w) : q.delete(w), J.value = q;
    }
    async function Me(w) {
      if (!L.value || J.value.has(w.item) || R.value) return { status: "rejected" };
      const x = o.board.board_id;
      se(w.item, !0), O.value = void 0;
      try {
        const q = await $e(w.item);
        if (!E || o.board.board_id !== x || !L.value) return { status: "rejected" };
        const Z = Sn(q, w, fe(q.item, w.target));
        if (!Z) throw new Error("Work does not currently allow this move. Check its status and required fields.");
        if (Z.required.length)
          return D.value = { item: w.item, status: w.source }, c("moveForm", { detail: q, plan: Z }), { status: "fields" };
        const he = await Ce($n(Z.operations));
        if (he) return { status: "applied", sequence: he.seq ?? he.as_of };
      } catch (q) {
        o.board.board_id === x && (O.value = q);
      } finally {
        se(w.item, !1);
      }
      return { status: "rejected" };
    }
    async function Ce(w) {
      if (!L.value || R.value && R.value !== w) return;
      const x = w.ops[0].item, q = o.board.board_id;
      O.value = void 0, se(x, !0);
      try {
        const Z = await bo(o.work, q, w);
        return !E || o.board.board_id !== q ? void 0 : (R.value = void 0, S.value = void 0, d(Z.seq ?? Z.as_of, !1, Z.token), Z);
      } catch (Z) {
        if (!E || o.board.board_id !== q) return;
        Z instanceof Ye && Z.retryable ? (R.value = w, await ie.refresh()) : (R.value = void 0, ft(Z) && d(void 0, !0)), O.value = Z;
      } finally {
        se(x, !1);
      }
    }
    function Ie(w) {
      !L.value || R.value || (O.value = void 0, S.value = w);
    }
    function Ee(w) {
      w.length && Ce($n(w));
    }
    return (w, x) => e.board.access.read ? ht((m(), _("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      ht(te("div", {
        ref_key: "statusHost",
        ref: p,
        class: "kanban-status-host"
      }, null, 512), [
        [At, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || me.value ? (m(), Y(mo, {
        key: 0,
        board: e.board.board_id,
        context: r(ue),
        placements: ke.value,
        selection: f.value,
        control: e.filterHost,
        onApply: P
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : H("", !0),
      r(qe) || O.value && !S.value ? (m(), _("div", {
        key: 1,
        class: Qe(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(qe) }]),
        role: "alert"
      }, [
        U(r(je), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        te("span", null, ve(r(it)(r(qe) || O.value).message), 1),
        r(qe) ? (m(), Y(r(Fe), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: x[0] || (x[0] = (q) => d(void 0, !0))
        })) : H("", !0),
        R.value ? (m(), Y(r(Fe), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: J.value.size > 0,
          onClick: x[1] || (x[1] = (q) => Ce(R.value))
        }, null, 8, ["disabled"])) : H("", !0),
        !r(qe) && !R.value ? (m(), Y(r(Fe), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: x[2] || (x[2] = (q) => O.value = void 0)
        }, {
          icon: Re(() => [
            U(r(je), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : H("", !0)
      ], 2)) : H("", !0),
      r(be) && !ye.value && !r(Be) ? (m(), Y(Hn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading " + r(n).many + "…",
        compact: e.compact
      }, null, 8, ["variant", "label", "compact"])) : H("", !0),
      e.route.tab === "board" && ye.value ? (m(), _(Te, { key: 3 }, [
        r(Ve) ? (m(), _("p", xo, "Work could not load the swimlanes. Showing status columns.")) : H("", !0),
        !oe.value && f.value.length ? (m(), Y(Bt, {
          key: 1,
          icon: "tabler:filter-off",
          role: "status",
          title: "No " + r(n).many + " match these filters.",
          cta: "Clear filters",
          onCta: x[3] || (x[3] = (q) => P([]))
        }, null, 8, ["title"])) : H("", !0),
        r(ne).length > 1 ? (m(), Y(an, {
          key: 2,
          to: p.value,
          disabled: !p.value
        }, [
          U(r(Nt), {
            "model-value": ye.value.id,
            options: r(ne),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": x[4] || (x[4] = (q) => l.value = q)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : H("", !0)
      ], 64)) : H("", !0),
      z.value ? ht((m(), _("div", So, [
        (m(), Y(ro, {
          ref_key: "boardViewport",
          ref: C,
          key: z.value.lane.id,
          active: e.route.tab === "board",
          columns: z.value.lane.columns,
          context: z.value.context,
          placements: ke.value,
          writable: L.value,
          compact: e.compact,
          "pending-ids": J.value,
          paging: z.value.paging,
          destinations: Pe,
          person: Se,
          move: Me,
          "open-issue-state": e.openIssueState,
          "status-host": p.value,
          frozen: !!e.route.issue,
          unused: !oe.value,
          onCreate: x[5] || (x[5] = (q) => c("createIssue")),
          onVisible: V,
          onHold: X,
          onWindow: pe,
          onOpen: N,
          onMore: r(ie).more,
          onPrefetch: x[6] || (x[6] = (q) => c("prefetchIssue", q)),
          onCancelPrefetch: x[7] || (x[7] = (q) => c("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "unused", "onMore"]))
      ], 512)), [
        [At, e.route.tab === "board" && (oe.value || !f.value.length)]
      ]) : H("", !0),
      (m(), Y(Yt, { max: 1 }, [
        me.value && r(Be) ? (m(), Y(r(s), {
          key: 0,
          ref_key: "backlogTable",
          ref: B,
          page: r(Be),
          "page-index": r(_e),
          label: e.sharedView?.title ?? "Backlog",
          columns: ge.value,
          context: r(ue),
          writable: L.value,
          "can-edit": !!e.fieldControl,
          fetching: r(be),
          person: Se,
          "pending-ids": J.value,
          onOpen: N,
          onPage: r(ie).pageBacklog,
          onEdit: Ie
        }, {
          empty: Re(() => [
            U(Bt, {
              icon: "tabler:list-details",
              role: "status",
              title: "No " + r(n).many + (f.value.length ? " match these filters." : e.sharedView ? " in this view." : " in the backlog.")
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : H("", !0)
      ], 1024)),
      S.value && L.value && e.fieldControl ? (m(), Y(r(i), {
        key: S.value.id,
        board: e.board.board_id,
        work: e.work,
        item: S.value,
        fields: r(ue).fields,
        "field-control": e.fieldControl,
        pending: J.value.has(S.value.id),
        locked: !!R.value,
        "mutation-error": O.value,
        onClose: x[8] || (x[8] = (q) => S.value = void 0),
        onApply: Ee,
        onRetry: x[9] || (x[9] = (q) => R.value && Ce(R.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : H("", !0)
    ], 8, ko)), [
      [At, e.route.tab === "board" || me.value]
    ]) : H("", !0);
  }
}), Mo = /* @__PURE__ */ Ne({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, a = K(() => t.item && di(t.placements, t.item.type));
    return (n, i) => e.item && a.value ? (m(), _(Te, { key: 0 }, [
      (m(!0), _(Te, null, We(a.value.badges, (s) => (m(), Y(Vt, {
        key: s.id,
        placement: s,
        input: { item: r(ta)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (m(!0), _(Te, null, We(a.value.panels, (s) => (m(), Y(Vt, {
        key: s.id,
        placement: s,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : H("", !0);
  }
}), In = "/work-kanban", Co = /* @__PURE__ */ new Set(["board", "issue"]), Io = /^[a-z][a-z0-9_-]*$/;
function Tn(e) {
  if (e)
    try {
      const t = decodeURIComponent(e);
      if (t !== "." && t !== ".." && !/[/\\\s?#]/u.test(t)) return t;
    } catch {
      return;
    }
}
function To(e) {
  if (!e) return { tab: "board" };
  const [t, a, ...n] = e.split("/"), i = Tn(a);
  if (t !== "board" || !i) return;
  const s = n[0], o = s && !Co.has(s) && Io.test(s) ? s : "board", c = o === "board" ? n : n.slice(1);
  if (!c.length) return { board: i, tab: o };
  const f = Tn(c[1]);
  if (c.length === 2 && c[0] === "issue" && f) return { board: i, tab: o, issue: f };
}
function ct({ board: e, tab: t, issue: a }) {
  if (!e) return "";
  const n = "board/" + encodeURIComponent(e), i = t === "board" ? n : n + "/" + t;
  return a ? i + "/issue/" + encodeURIComponent(a) : i;
}
function _n(e, t) {
  return ct({ board: e, tab: "board", issue: t });
}
function qn(e, t) {
  const a = To(e);
  return a?.issue && a.tab === "board" && t && t.board === a.board ? { ...a, tab: t.tab } : a;
}
function Rn(e, t, a) {
  return { board: t, tab: a.includes(e.tab) ? e.tab : "board" };
}
function _o(e) {
  const t = ct({ board: e.board, tab: e.tab });
  return { path: t, back: { within: t } };
}
const qo = {
  class: "kanban-glyph-sprite",
  "aria-hidden": "true",
  focusable: "false"
}, Ro = ["id"], Po = /* @__PURE__ */ Ne({
  __name: "GlyphSprite",
  setup(e) {
    return (t, a) => (m(), _("svg", qo, [
      (m(!0), _(Te, null, We(r(bi), (n) => (m(), _("symbol", {
        id: r(aa)(n),
        key: n,
        viewBox: "0 0 24 24"
      }, [
        U(r(je), {
          icon: n,
          width: "24",
          height: "24"
        }, null, 8, ["icon"])
      ], 8, Ro))), 128))
    ]));
  }
}), Ao = {
  key: 0,
  class: "kx-system-tab-count"
}, Oo = /* @__PURE__ */ Ne({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, a) => (m(), Y(r(ka), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": a[0] || (a[0] = (n) => t.$emit("update:value", String(n)))
    }, {
      default: Re(() => [
        U(r(wa), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Re(() => [
            (m(!0), _(Te, null, We(e.items, (n) => (m(), Y(r(ya), Ln({
              key: n.value,
              value: n.value
            }, { ref_for: !0 }, n.controls ? { "aria-controls": n.controls } : {}), {
              default: Re(() => [
                dt(ve(n.label), 1),
                n.count !== void 0 ? (m(), _("b", Ao, ve(n.count), 1)) : H("", !0)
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
}), Bo = { class: "kanban-chrome" }, Eo = { class: "kx-head kanban-head" }, Lo = { class: "kx-head-icon" }, zo = { class: "kx-head-text" }, Fo = { class: "kanban-board-picker-actions" }, Vo = {
  key: 0,
  role: "alert"
}, jo = ["title"], No = { class: "kx-head-actions kanban-actions" }, Wo = { class: "kanban-head-create" }, Do = /* @__PURE__ */ Ne({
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
    const a = qt(), n = e, i = t, s = W(), o = W(!1);
    ae(() => n.refreshing, (p, C, B) => {
      if (o.value = !1, !p) return;
      const D = setTimeout(() => {
        o.value = !0;
      }, 200);
      B(() => clearTimeout(D));
    }, { immediate: !0 });
    const c = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function f() {
      s.value?.hide(), i("create");
    }
    function v(p) {
      s.value?.hide(), i("copy", p);
    }
    function l(p) {
      n.tabs.some((C) => C.value === p) && i("tab", p);
    }
    return (p, C) => (m(), _("div", Bo, [
      te("header", Eo, [
        te("div", Lo, [
          U(r(je), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        te("div", zo, [
          C[6] || (C[6] = te("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          U(r(Nt), {
            ref_key: "picker",
            ref: s,
            "append-to": "self",
            class: "kanban-board-picker",
            filter: "",
            pt: c,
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
            "onUpdate:modelValue": C[3] || (C[3] = (B) => typeof B == "string" && i("select", B))
          }, {
            dropdownicon: Re(() => [
              U(r(je), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Re(() => [
              te("div", Fo, [
                e.pageError ? (m(), _("small", Vo, ve(e.pageError), 1)) : H("", !0),
                e.hasMore ? (m(), Y(r(Fe), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: C[0] || (C[0] = bt((B) => i("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : H("", !0),
                U(r(Fe), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: bt(f, ["stop"])
                }, {
                  icon: Re(() => [
                    U(r(je), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (m(), Y(r(Fe), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: C[1] || (C[1] = bt((B) => v("board"), ["stop"]))
                }, {
                  icon: Re(() => [
                    U(r(je), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : H("", !0),
                e.issueOpen ? (m(), Y(r(Fe), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy " + r(a).one + " link",
                  onClick: C[2] || (C[2] = bt((B) => v("issue"), ["stop"]))
                }, {
                  icon: Re(() => [
                    U(r(je), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["label"])) : H("", !0)
              ])
            ]),
            _: 1
          }, 8, ["model-value", "options", "title"]),
          e.summary ? (m(), _("p", {
            key: 0,
            class: "kx-head-sub",
            title: e.summary
          }, ve(e.summary), 9, jo)) : H("", !0)
        ]),
        te("div", No, [
          e.active && e.tab === "board" ? (m(), Y(r(Fe), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: C[4] || (C[4] = (B) => i("density"))
          }, {
            icon: Re(({ class: B }) => [
              U(r(je), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: Qe(B),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : H("", !0),
          Pt(p.$slots, "open-key"),
          Pt(p.$slots, "filters"),
          e.active ? (m(), Y(r(Fe), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: o.value,
            disabled: e.refreshing,
            onClick: C[5] || (C[5] = (B) => i("refresh"))
          }, {
            icon: Re(({ class: B }) => [
              U(r(je), {
                icon: "tabler:refresh",
                class: Qe(B),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : H("", !0),
          te("div", Wo, [
            Pt(p.$slots, "create-issue")
          ])
        ])
      ]),
      e.active || e.refreshing ? (m(), Y(Oo, {
        key: 0,
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: n.tabs.map((B) => ({ ...B, controls: e.panel })),
        "onUpdate:value": l
      }, null, 8, ["value", "items"])) : H("", !0)
    ]));
  }
});
function Uo(e, t) {
  const a = e.trim().toUpperCase();
  return /^\d+$/.test(a) ? t && t + "-" + a : /^[A-Z][A-Z0-9]*-\d+$/.test(a) ? a : void 0;
}
const Ko = ["aria-label"], Ho = ["id"], Jo = /* @__PURE__ */ Ne({
  __name: "OpenByKey",
  props: {
    prefix: {},
    resolve: { type: Function }
  },
  emits: ["open"],
  setup(e, { emit: t }) {
    const a = qt(), n = e, i = t, s = jt(), o = W(""), c = W(""), f = W(!1);
    ae(o, () => {
      c.value = "";
    });
    async function v() {
      if (f.value || !o.value.trim()) return;
      const l = Uo(o.value, n.prefix);
      if (!l) {
        c.value = "Type a key such as " + (n.prefix ?? "ABC") + "-12.";
        return;
      }
      f.value = !0;
      try {
        i("open", await n.resolve(l)), o.value = "";
      } catch (p) {
        c.value = ft(p) ? "There is no " + l + " on this board." : it(p).message;
      } finally {
        f.value = !1;
      }
    }
    return (l, p) => (m(), _("form", {
      class: "kanban-open-key",
      role: "search",
      "aria-label": "Open " + r(a).a + " by its key",
      onSubmit: bt(v, ["prevent"])
    }, [
      U(r(je), {
        icon: "tabler:hash",
        "aria-hidden": "true"
      }),
      U(r(xa), {
        modelValue: o.value,
        "onUpdate:modelValue": p[0] || (p[0] = (C) => o.value = C),
        placeholder: (e.prefix ?? "ABC") + "-12",
        "aria-label": r(a).One + " key",
        title: "Open " + r(a).a + " by its key",
        autocomplete: "off",
        spellcheck: "false",
        invalid: !!c.value,
        readonly: f.value,
        "aria-describedby": c.value ? r(s) : void 0,
        onKeydown: p[1] || (p[1] = pa((C) => o.value = "", ["esc"]))
      }, null, 8, ["modelValue", "placeholder", "aria-label", "title", "invalid", "readonly", "aria-describedby"]),
      c.value ? (m(), _("small", {
        key: 0,
        id: r(s),
        role: "alert"
      }, ve(c.value), 9, Ho)) : H("", !0)
    ], 40, Ko));
  }
});
class Jt {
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
const oa = ["board", "backlog"], Go = /* @__PURE__ */ new Set([...oa, "issue"]);
function _t(e) {
  return e.target.slice(6);
}
function sa(e, t) {
  if (!t) return [];
  const a = new Set(e?.plugins?.filter((n) => n.active).map((n) => n.plugin));
  return ln(e?.extensions, t).filter((n) => n.slot === "board_panel" && a.has(n.plugin) && !Go.has(_t(n)) && !en(_t(n)));
}
function Gt(e, t, a = []) {
  return [...oa, ...a.map((n) => Lt(n)), ...sa(e, t).map(_t)];
}
const Yo = 3;
function Xo(e, t, a, n) {
  let i = new Jt(t.boards), s, o;
  const c = Tt(), f = le([]), v = le(), l = le(), p = le(), C = le(), B = W(!1), D = le(), J = W(!1), O = W(!1), R = le(), S = W(!0), L = le([]), ke = W(!1), ie = le(), ue = K(() => Gt(l.value, v.value?.access, L.value)), ne = /* @__PURE__ */ new Map();
  function Be() {
    const k = v.value?.board_id;
    if (!(!k || !l.value))
      for (ne.delete(k), ne.set(k, { board: v.value, schema: l.value, readView: p.value }); ne.size > Yo; ) ne.delete(ne.keys().next().value);
  }
  function _e() {
    f.value = i.boards, S.value = i.hasMore;
  }
  function qe(k) {
    o !== k && (s?.(), o = k, s = k ? n(k, () => Ve(!0, k), () => be(k)) : void 0);
  }
  function be(k) {
    v.value?.board_id === k && (c(), ne.delete(k), i.remove(k), _e(), xe(), B.value = !1, D.value = void 0, J.value = !0);
  }
  function xe() {
    v.value = void 0, l.value = void 0, p.value = void 0, C.value = void 0, qe();
  }
  async function Ve(k = !1, E) {
    const F = e.value, d = c();
    if (!F) {
      xe();
      return;
    }
    const b = E ?? F.board, $ = b !== v.value?.board_id || !v.value, P = $ && !k && b ? ne.get(b) : void 0;
    $ && (Be(), xe()), P && (v.value = P.board, l.value = P.schema, p.value = P.readView, qe(P.board.board_id), F.board !== P.board.board_id && a({ path: ct(Rn(F, P.board.board_id, Gt(P.schema, P.board.access))) })), J.value = !1, D.value = void 0, B.value = !0;
    const N = k ? new Jt(t.boards) : i;
    let V;
    const X = F.tab === "board" ? "board" : F.tab === "backlog" ? "backlog" : void 0, pe = N.resolve(b);
    function Se(se, Me) {
      if (!$ || P || !X) return;
      const Ce = Me(rn(X)), Ie = Ce.then((Ee) => {
        if (d() && e.value?.tab === X) return ai(t, X, Ee);
      });
      return Ce.catch(() => {
      }), Ie.catch(() => {
      }), { board: se, tab: X, view: Ce, page: Ie };
    }
    const $e = b ? t.schema(b) : void 0, fe = b && ($ && !P || k) ? zt(t, b) : void 0, Pe = b && fe ? Se(b, fe) : void 0;
    $e?.catch(() => {
    });
    try {
      if (V = await pe, !d()) return;
      if (i = N, _e(), !V) {
        b && ne.delete(b), xe(), J.value = !!b;
        return;
      }
      if (V.status && V.status !== "ready") {
        qe(), v.value = V, l.value = void 0, p.value = void 0;
        return;
      }
      const se = $e ?? t.schema(V.board_id), Me = fe ?? ($ && !P || k ? zt(t, V.board_id) : p.value);
      C.value = Pe ?? (Me && Se(V.board_id, Me)), qe(V.board_id);
      const Ce = await se;
      if (!d()) return;
      if (p.value = Me, v.value = V, l.value = Ce, !P && (!F.board || E && F.board !== V.board_id)) {
        const Ie = Rn(F, V.board_id, Gt(Ce, V.access));
        a({ path: ct(Ie) });
      }
    } catch (se) {
      if (!d()) return;
      ft(se) ? (b && ne.delete(b), xe(), V && se instanceof Ye && se.status !== 401 ? i.remove(V.board_id) : i = new Jt(t.boards), _e(), J.value = !0) : D.value = se;
    } finally {
      d() && (B.value = !1);
    }
  }
  async function me() {
    if (O.value) return;
    const k = i;
    O.value = !0, R.value = void 0;
    try {
      await k.loadMore(), i === k && _e();
    } catch (E) {
      i === k && (R.value = E);
    } finally {
      O.value = !1;
    }
  }
  const ge = Tt();
  ae(p, async (k) => {
    const E = ge();
    if (L.value = [], ke.value = !1, ie.value = void 0, !!k)
      try {
        const F = await k.shared();
        E() && (L.value = F);
      } catch (F) {
        E() && (ie.value = F);
      } finally {
        E() && (ke.value = !0);
      }
  }), ae([() => e.value?.board, () => !!e.value], ([k, E]) => {
    (!E || !v.value || k !== v.value.board_id) && Ve();
  }, { immediate: !0 }), ot(() => {
    c(), s?.();
  });
  function ye(k) {
    !v.value || !ue.value.includes(k) || a({ path: ct({ board: v.value.board_id, tab: k }) });
  }
  function z(k, E = v.value?.board_id) {
    E && e.value && a({ path: _n(E, k) });
  }
  let oe;
  ae(e, (k, E) => {
    oe = E;
  }, { flush: "sync" });
  function Ue() {
    const k = e.value;
    if (!k?.issue) return;
    const E = _o(k);
    a(oe && !oe.issue && ct(oe) === E.path ? E : { path: E.path });
  }
  function Ge() {
    const k = v.value, E = e.value;
    if (!k || !E) return;
    const F = { ...E, board: k.board_id };
    return {
      board: `${In}/${ct({ ...F, issue: void 0 })}`,
      issue: F.issue ? `${In}/${_n(k.board_id, F.issue)}` : void 0
    };
  }
  return {
    boards: f,
    board: v,
    schema: l,
    firstView: C,
    readView: p,
    sharedViews: L,
    sharedLoaded: ke,
    sharedError: ie,
    allowedTabs: ue,
    loading: B,
    error: D,
    missing: J,
    paging: O,
    pagingError: R,
    hasMore: S,
    refresh: Ve,
    loadMore: me,
    openTab: ye,
    openIssue: z,
    closeIssue: Ue,
    links: Ge,
    select: (k) => k !== v.value?.board_id ? Ve(!1, k) : void 0,
    created: (k) => Ve(!0, k)
  };
}
const Zo = ["data-issue-full", "data-issue-open"], Qo = ["inert"], es = ["id", "aria-label"], ts = {
  key: 0,
  class: "kanban-copy-status",
  role: "status"
}, ns = {
  key: 1,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, as = {
  key: 2,
  class: "kanban-notice",
  role: "status"
}, is = {
  key: 4,
  class: "kanban-views"
}, os = {
  key: 5,
  class: "kanban-notice",
  role: "status"
}, ss = {
  key: 0,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, rs = {
  key: 1,
  class: "kanban-notice",
  role: "status"
}, ls = {
  key: 0,
  class: "kanban-visually-hidden",
  role: "status"
}, us = /* @__PURE__ */ Ne({
  __name: "KanbanPage",
  setup(e) {
    const t = pt(() => import("./CreateIssue-Dcza3yIm.js")), a = pt(() => import("./FieldControl-DusAEhAl.js")), n = () => import("./IssueDrawer-DUJ06XlP.js"), i = pt(n), s = pt(() => import("./NewBoardDialog-DAc5-q97.js")), o = ra(), c = jt(), f = la(), v = W(), l = K((y) => {
      const M = qn(v.value ?? o.value.route, y);
      return M?.board === y?.board && M?.tab === y?.tab && M?.issue === y?.issue ? y : M;
    });
    ae(() => o.value.route, () => {
      v.value = void 0;
    }, { flush: "sync" });
    function p(y) {
      const M = qn(y.path, l.value);
      M?.board && (M.board === l.value?.board || M.board === z.value?.board_id) && (v.value = y.path), f("navigate", y);
    }
    const C = Ia((y) => zn.request(y)), B = W(!1), D = W(!1), J = W(!1), O = W(), R = W(""), S = W(!1), L = W(!1), ke = W(), ie = W(), ue = W(), ne = W(), Be = W(), _e = W(), qe = K(() => {
      const y = _e.value?.openedItem;
      return y?.id === l.value?.issue ? y?.state : void 0;
    }), be = W(), xe = le(), Ve = K(() => xe.value?.item === l.value?.issue ? xe.value?.plan : void 0);
    let me;
    const ge = Xo(l, C, p, (y, M, j) => {
      const Q = Wn(async (de) => {
        if (de.revalidate && (await M(), await Ze()), me !== Q || !pe.value) return;
        const Xe = Math.max(
          be.value ?? 0,
          de.minSeq ?? 0,
          de.revalidate ? oe.value?.as_of ?? 0 : 0
        ) || void 0;
        de.revalidate && be.value === Xe && _e.value?.refresh(Xe), be.value = Xe, await Be.value?.refresh({ ...de, minSeq: Xe });
      });
      me = Q;
      const Oe = Dn(y, Q, j);
      return () => {
        Oe(), Q.stop(), me === Q && (me = void 0, be.value = void 0, xe.value = void 0);
      };
    }), { boards: ye, board: z, schema: oe, firstView: Ue, readView: Ge, sharedViews: k, sharedLoaded: E, sharedError: F, allowedTabs: d, loading: b, error: $, missing: P, hasMore: N, paging: V, pagingError: X } = ge, pe = K(() => !!l.value && z.value?.board_id === l.value.board && !!oe.value), Se = K(() => k.value.find((y) => Lt(y) === l.value?.tab)), $e = K(() => l.value && !d.value.includes(l.value.tab) && !(en(l.value.tab) && !E.value) ? l.value.tab : void 0), fe = K(() => l.value?.tab === "board" || l.value?.tab === "backlog" || !!Se.value), Pe = W(), se = K(() => pe.value && (l.value?.issue || Pe.value === z.value?.board_id) ? z.value?.board_id : void 0), Me = le(), Ce = K(() => Me.value?.board === l.value?.board && Me.value?.item.id === l.value?.issue ? Me.value : void 0);
    let Ie, Ee;
    function w() {
      clearTimeout(Ee), Ee = void 0;
    }
    function x(y) {
      if (w(), l.value?.issue) return;
      const M = z.value?.board_id;
      n().catch(() => {
      }), Ee = setTimeout(() => q(y, M), 80);
    }
    ot(w), ae(() => l.value?.tab, w);
    function q(y, M = z.value?.board_id, j) {
      if (!M || M !== z.value?.board_id) return;
      const Q = z.value.access.write;
      if (!j && Ie?.board === M && Ie.issue === y && Ie.writable === Q && Ie.sequence === be.value) return;
      const Oe = Ba(C, M, y, Q, be.value, j), de = { board: M, issue: y, writable: Q, sequence: be.value, result: Oe };
      Ie = de, Oe.catch(() => {
        Ie === de && (Ie = void 0);
      });
    }
    function Z(y, M, j, Q) {
      const Oe = Ie;
      if (Oe?.board === y && Oe.issue === M && Oe.writable === j && Oe.sequence === Q)
        return Oe.result;
    }
    function he(y, M) {
      w(), q(y, M), ge.openIssue(y, M);
    }
    function Ke(y, M) {
      z.value && (Me.value = { board: z.value.board_id, item: y, assignee: M }), he(y.id);
    }
    ae([se, () => l.value?.issue], ([y, M]) => {
      y && M ? q(M, y) : (w(), Me.value = void 0);
    }, { flush: "sync" }), ae(() => z.value?.board_id, () => {
      Ie = void 0;
    }), ae(() => pe.value && z.value?.board_id, (y, M, j) => {
      if (!y) return;
      const Q = ue.value?.ownerDocument.defaultView;
      if (!Q?.requestIdleCallback) return;
      let Oe = 0, de = !0;
      const Xe = Q.requestAnimationFrame(() => {
        Oe = Q.requestIdleCallback(() => {
          n().then(() => {
            de && (Pe.value = y);
          }, () => {
          });
        }, { timeout: 600 });
      });
      j(() => {
        de = !1, Q.cancelAnimationFrame(Xe), Q.cancelIdleCallback(Oe);
      });
    });
    const De = /* @__PURE__ */ new Map();
    ae(() => z.value?.board_id, () => De.clear());
    function et(y) {
      const M = z.value?.board_id;
      if (!M) return Promise.reject(new Error("No board is open."));
      let j = De.get(y);
      return j || (j = C.boardRead(M, "get", { item: { key: y } }).then((Q) => Q.item.id), j.catch(() => De.delete(y)), De.set(y, j)), j;
    }
    const Je = K(() => Da(oe.value ? Et(oe.value).itemTypes : []));
    Ua(() => Je.value), Oa({ board: K(() => z.value?.board_id), schema: oe, resolve: et });
    const st = K(() => z.value ? ln(oe.value?.extensions, z.value.access) : []), tt = K(() => sa(oe.value, z.value?.access)), nt = K(() => tt.value.find((y) => _t(y) === l.value?.tab)), yt = { board: "Board", backlog: "Backlog" }, we = K(() => d.value.map((y) => ({
      value: y,
      label: yt[y] ?? k.value.find((M) => Lt(M) === y)?.title ?? tt.value.find((M) => _t(M) === y)?.title ?? y
    })));
    ae(l, () => {
      L.value = !1, R.value = "";
    }), ae(() => l.value?.issue, (y) => {
      y !== xe.value?.item && (xe.value = void 0);
    });
    let re;
    ae(() => l.value?.issue, (y, M) => {
      if (y && !M) {
        const j = ue.value?.getRootNode();
        let Q = j instanceof ShadowRoot || j instanceof Document ? j.activeElement : void 0;
        if (Q && ue.value?.contains(Q)) {
          for (; Q.shadowRoot?.activeElement; ) Q = Q.shadowRoot.activeElement;
          Q instanceof HTMLElement && (re = Q);
        }
      } else if (!y) {
        const j = re;
        re = void 0, Ze(() => {
          j?.isConnected && j.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), ae(() => z.value?.board_id, () => {
      J.value = !1, O.value = void 0;
    });
    let Ae = !1;
    Pn(() => {
      Ae && (me ? u(void 0, !0) : ge.refresh(!0)), Ae = !0;
    });
    function u(y, M = !1, j) {
      me?.invalidate(y, M, j);
    }
    function h() {
      me ? u(void 0, !0) : ge.refresh(!0);
    }
    function g(y) {
      ft(y) && u(void 0, !0);
    }
    function T({ detail: y, plan: M }) {
      xe.value = { item: y.item.id, plan: M }, Ke(y.item);
    }
    function I(y) {
      const { id: M, key: j, type: Q, state: Oe, version: de } = y;
      return { id: M, key: j, type: Q, state: Oe, version: de, values: { title: Ta(y) } };
    }
    function A(y, M, j) {
      u(M, !1, j), q(y, z.value?.board_id, j), he(y);
    }
    function G() {
      O.value = z.value?.board_id, J.value = !0;
    }
    function ee() {
      D.value = !0, B.value = !0;
    }
    async function ce(y) {
      const M = ge.links()?.[y];
      if (M)
        try {
          await navigator.clipboard.writeText(new URL(M, document.baseURI).href), R.value = y === "board" ? "Board link copied." : Je.value.One + " link copied.";
        } catch {
          R.value = "Could not copy the link.";
        }
    }
    return (y, M) => (m(), _("section", {
      ref_key: "surface",
      ref: ke,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": L.value,
      "data-issue-open": !!(_e.value && l.value?.issue)
    }, [
      U(Do, {
        boards: r(ye),
        active: r(z),
        summary: Be.value?.boardSummary,
        tab: l.value?.tab,
        tabs: we.value,
        panel: r(c),
        "has-more": r(N),
        paging: r(V),
        "page-error": r(X) ? r(it)(r(X)).message : void 0,
        "issue-open": !!l.value?.issue,
        compact: S.value,
        refreshing: r(b),
        onSelect: r(ge).select,
        onLoadMore: r(ge).loadMore,
        onCreate: ee,
        onCopy: ce,
        onTab: r(ge).openTab,
        onDensity: M[1] || (M[1] = (j) => S.value = !S.value),
        onRefresh: h
      }, An({ _: 2 }, [
        pe.value && r(z) ? {
          name: "open-key",
          fn: Re(() => [
            (m(), Y(Jo, {
              key: r(z).board_id,
              prefix: r(oe)?.key_prefix ?? r(z).key_prefix,
              resolve: et,
              onOpen: he
            }, null, 8, ["prefix"]))
          ]),
          key: "0"
        } : void 0,
        pe.value && fe.value ? {
          name: "filters",
          fn: Re(() => [
            te("div", {
              ref_key: "filterHost",
              ref: ne,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "1"
        } : void 0,
        pe.value && r(z) && r(oe) && r(z).access.write ? {
          name: "create-issue",
          fn: Re(() => [
            U(r(Fe), {
              type: "button",
              label: "Create " + Je.value.one,
              onClick: G
            }, {
              icon: Re(({ class: j }) => [
                U(r(je), {
                  icon: "tabler:plus",
                  class: Qe(j),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }, 8, ["label"]),
            O.value === r(z).board_id ? (m(), Y(r(t), {
              visible: J.value,
              "onUpdate:visible": M[0] || (M[0] = (j) => J.value = j),
              key: r(z).board_id,
              board: r(z),
              schema: r(oe),
              work: r(C),
              onCreated: A,
              onDenied: g
            }, null, 8, ["visible", "board", "schema", "work"])) : H("", !0)
          ]),
          key: "2"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      te("div", {
        ref_key: "body",
        ref: ie,
        class: "kanban-body"
      }, [
        te("div", {
          ref_key: "main",
          ref: ue,
          class: "kanban-main",
          inert: L.value || void 0
        }, [
          te("div", {
            id: r(c),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": l.value?.tab ?? "Board"
          }, [
            R.value && !l.value?.issue ? (m(), _("div", ts, ve(R.value), 1)) : H("", !0),
            r($) ? (m(), _("div", ns, [
              U(r(je), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              te("span", null, ve(r(it)(r($)).message), 1),
              U(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: M[2] || (M[2] = (j) => r(me) ? h() : r(ge).refresh(!0))
              })
            ])) : H("", !0),
            l.value ? r(P) ? (m(), Y(Bt, {
              key: 3,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "This board is no longer available in Kanban.",
              hint: "It was deleted, or it is not shared with you. Choose another board above."
            })) : !pe.value && r(b) ? (m(), _("div", is, [
              U(Hn, {
                variant: l.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: S.value
              }, null, 8, ["variant", "compact"])
            ])) : r(z) && !r(oe) && !r($) ? (m(), _("div", os, [
              M[9] || (M[9] = dt(" Work has not finished setting up this board. ", -1)),
              U(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: M[3] || (M[3] = (j) => r(ge).refresh(!0))
              })
            ])) : !r(z) && !r($) ? (m(), Y(Bt, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: ee
            })) : pe.value && l.value && r(z) && r(oe) ? (m(), _(Te, { key: 7 }, [
              (m(), Y(Yt, { max: 3 }, [
                (m(), Y(r($o), {
                  ref_key: "views",
                  ref: Be,
                  key: r(z).board_id,
                  board: r(z),
                  schema: r(oe),
                  route: l.value,
                  work: r(C),
                  "first-view": r(Ue),
                  "read-view": r(Ge),
                  "shared-view": Se.value,
                  sequence: be.value,
                  "field-control": r(a),
                  "use-principal-names": r(Aa),
                  invalidate: u,
                  compact: S.value,
                  "filter-host": ne.value,
                  "open-issue-state": qe.value,
                  onOpenIssue: Ke,
                  onMoveForm: T,
                  onCreateIssue: G,
                  onPrefetchIssue: x,
                  onCancelPrefetch: w
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              l.value && r(en)(l.value.tab) && r(F) ? (m(), _("div", ss, [
                te("span", null, ve(r(it)(r(F)).message), 1),
                U(r(Fe), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: M[4] || (M[4] = (j) => r(ge).refresh(!0))
                })
              ])) : $e.value ? (m(), _("div", rs, " This view is not enabled for this board. ")) : (m(), Y(Yt, {
                key: r(z).board_id,
                max: 2
              }, [
                nt.value ? (m(), Y(Na, {
                  key: nt.value.id,
                  placement: nt.value,
                  board: r(z),
                  sequence: be.value,
                  onOpen: he,
                  onChanged: u
                }, null, 8, ["placement", "board", "sequence"])) : H("", !0)
              ], 1024))
            ], 64)) : H("", !0) : (m(), _("div", as, "This Kanban link is not valid."))
          ], 8, es)
        ], 8, Qo),
        l.value?.issue ? (m(), _("div", ls, ve(R.value), 1)) : H("", !0),
        pe.value && l.value && r(z) && r(oe) ? (m(), _(Te, { key: 1 }, [
          se.value ? (m(), Y(r(i), {
            ref_key: "drawer",
            ref: _e,
            key: se.value,
            board: r(z),
            schema: r(oe),
            work: r(C),
            surface: ie.value,
            "initial-issue": Z,
            issue: l.value.issue,
            "summary-item": Ce.value?.item,
            "summary-assignee": Ce.value?.assignee,
            sequence: be.value,
            "planned-move": Ve.value,
            "full-page": L.value,
            "copy-status": R.value,
            onClose: r(ge).closeIssue,
            onOpen: he,
            onChanged: u,
            onDenied: g,
            onCopy: M[5] || (M[5] = (j) => ce("issue")),
            onMoveFinished: M[6] || (M[6] = (j) => xe.value = void 0),
            onFullPage: M[7] || (M[7] = (j) => L.value = j)
          }, {
            extensions: Re(({ issue: j }) => [
              U(r(Mo), {
                board: r(z).board_id,
                item: I(j),
                placements: st.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : H("", !0)
        ], 64)) : H("", !0)
      ], 512),
      U(Po),
      D.value ? (m(), Y(r(s), {
        key: 0,
        visible: B.value,
        "onUpdate:visible": M[8] || (M[8] = (j) => B.value = j),
        work: r(C),
        onCreated: r(ge).created
      }, null, 8, ["visible", "work", "onCreated"])) : H("", !0)
    ], 8, Zo));
  }
}), cs = { rootComponent: us, plugins: [ua] }, Ws = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: cs
}, Symbol.toStringTag, { value: "Module" }));
export {
  Os as A,
  $i as B,
  Hn as C,
  Jn as D,
  Ba as E,
  Bs as F,
  As as G,
  Tt as H,
  Fs as I,
  $s as J,
  zs as K,
  Ca as L,
  Ms as M,
  it as N,
  ii as O,
  Ws as P,
  Ye as W,
  gi as _,
  Cs as a,
  Ls as b,
  _s as c,
  Ns as d,
  Pa as e,
  _a as f,
  xi as g,
  Vs as h,
  Is as i,
  Aa as j,
  Es as k,
  Oo as l,
  In as m,
  _n as n,
  ft as o,
  Xt as p,
  js as q,
  Ts as r,
  qs as s,
  Ta as t,
  qt as u,
  Ft as v,
  gt as w,
  Zt as x,
  Rs as y,
  Ps as z
};
