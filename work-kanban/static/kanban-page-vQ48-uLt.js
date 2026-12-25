import { u as Bn, a as ca, b as ua, P as da } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as De, openBlock as m, createElementBlock as R, createElementVNode as te, normalizeClass as Ye, createVNode as U, unref as r, toDisplayString as he, renderSlot as At, createTextVNode as wt, createCommentVNode as H, createBlock as X, createSlots as Ln, withCtx as Ve, shallowRef as de, ref as W, onScopeDispose as ot, shallowReactive as fa, watch as ne, inject as En, provide as Fn, resolveDynamicComponent as zn, computed as K, Fragment as Re, renderList as Ue, onErrorCaptured as va, mergeProps as ma, h as dn, nextTick as Qe, useId as Nt, onMounted as ba, Teleport as an, normalizeStyle as bt, isMemoSame as pa, withDirectives as gt, vShow as Ot, withModifiers as pt, defineAsyncComponent as ht, onDeactivated as ha, onActivated as ga, KeepAlive as Yt, withKeys as ya } from "vue";
import { api as Vn, on as fn, loadByTagName as jn } from "@wippy-fe/proxy";
import { Icon as je } from "@iconify/vue";
import Fe from "primevue/button";
import Wt from "primevue/select";
import mt from "primevue/skeleton";
import wa from "primevue/menu";
import ka from "primevue/popover";
import xa from "primevue/inputtext";
const Sa = ["role"], Ma = { class: "kx-empty-title" }, $a = {
  key: 0,
  class: "kx-empty-sub"
}, Lt = /* @__PURE__ */ De({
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
    return (t, n) => (m(), R("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      te("div", {
        class: Ye(["kx-empty-ico", e.tone])
      }, [
        U(r(je), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      te("div", Ma, he(e.title), 1),
      e.hint || t.$slots.hint ? (m(), R("p", $a, [
        At(t.$slots, "hint", {}, () => [
          wt(he(e.hint), 1)
        ])
      ])) : H("", !0),
      e.cta ? (m(), X(r(Fe), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, Ln({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Ve(({ class: a }) => [
            U(r(je), {
              icon: e.ctaIcon,
              class: Ye(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : H("", !0)
    ], 8, Sa));
  }
}), St = "/api/v1/work", Ms = "kickside.work.kanban:pack", Ca = "kickside.work.kanban:board_app";
class Xe extends Error {
  constructor(t, n) {
    super(n === 403 ? "You do not have access to do that." : n === 404 ? "That is no longer available." : n ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again."), this.status = n, this.name = "WorkError", this.code = t?.code ?? t?.details?.code ?? t?.kind, this.retryable = t?.retryable ?? t?.details?.retryable ?? (n === void 0 || n >= 500);
  }
  code;
  retryable;
}
function ft(e) {
  return e instanceof Xe && [401, 403, 404].includes(e.status ?? 0);
}
function $s(e, t, n, a) {
  const i = t.trim();
  return {
    title: e.trim(),
    pack: n.id,
    version: n.version,
    starter: !1,
    idempotency_key: a,
    ...i ? { declaration: { key_prefix: i } } : {}
  };
}
function Ia(e) {
  async function t(a, i, s) {
    let o;
    try {
      o = await e(s === void 0 ? { method: a, url: i } : { method: a, url: i, data: s });
    } catch (f) {
      const v = f?.response;
      throw new Xe(v?.data, v?.status);
    }
    const l = o.data;
    if (l?.success !== !0 || l.data === void 0) throw new Xe(l, 200);
    return l.data;
  }
  function n(a, i, s = {}) {
    return t("post", `${St}/boards/${encodeURIComponent(a)}/${i}`, s);
  }
  return {
    boards(a) {
      const i = `ui_app=${encodeURIComponent(Ca)}&include_counts=false&limit=50`, s = a === void 0 ? "" : "&after=" + encodeURIComponent(a);
      return t("get", `${St}/boards?${i}${s}`);
    },
    packs: () => t("get", `${St}/packs`),
    createBoard: (a) => t("post", `${St}/boards`, a),
    schema: (a) => n(a, "get_schema", { include_extensions: !0 }),
    boardRead: n,
    runView: (a, i) => t("post", `${St}/views/${encodeURIComponent(a)}/run`, i)
  };
}
const vn = {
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
  const t = e instanceof Xe ? e.code : void 0, n = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
  return {
    message: (n && Object.hasOwn(vn, n) ? vn[n] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: n
  };
}
function Rt() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
function yt(e) {
  if (Array.isArray(e)) return e;
  if (e === void 0 || Object.keys(e).length === 0) return [];
  throw new Error("Work returned an invalid collection.");
}
function Cs(e, t, n) {
  const a = de([]), i = de(), s = de(), o = W(!1), l = W(!1), f = W(!1), v = Rt();
  let c = !1;
  function w() {
    v(), a.value = [], i.value = void 0, s.value = void 0, o.value = !1, l.value = !1, f.value = !1;
  }
  async function M(_ = !1) {
    const T = _ ? i.value : void 0;
    if (_ && (f.value || T === void 0)) return;
    const D = v();
    c = _, f.value = !0, s.value = void 0;
    try {
      const P = await e(T);
      if (!D()) return;
      const O = new Map((_ ? a.value : []).map((S) => [t(S), S]));
      for (const S of yt(P.rows)) O.set(t(S), S);
      a.value = Array.from(O.values()), i.value = P.after, l.value = P.incomplete === !0, o.value = !0;
    } catch (P) {
      if (!D()) return;
      ft(P) && (a.value = [], i.value = void 0, o.value = !1, l.value = !1, n?.(P)), s.value = P;
    } finally {
      D() && (f.value = !1);
    }
  }
  return ot(w), { rows: a, after: i, error: s, pending: f, loaded: o, incomplete: l, reset: w, load: M, retry: () => M(c) };
}
const Is = 20, Ts = ["description", "acceptance_criteria"], Nn = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function Rs(e) {
  return e.compiled;
}
function Ta(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function qs(e, t) {
  const n = e.processes.find((i) => i.id === e.item_types.find((s) => s.id === t.type)?.process), a = (i) => n?.states.find((s) => s.id === i)?.name ?? i.replaceAll("_", " ");
  return typeof t.state == "string" ? a(t.state) : Object.values(t.state).map(a).join(", ");
}
function Ra(e, t, n = []) {
  const a = new Map(e.fields.map((s) => [s.code, s])), i = /* @__PURE__ */ new Set([...n, ...Nn, ...t?.fields ?? []]);
  return Array.from(i).flatMap((s) => {
    const o = a.get(s);
    return o && t?.fields.includes(s) ? [o] : [];
  });
}
function _s(e, t) {
  const n = e.item_types.find((s) => s.id === t.type), i = e.processes.find((s) => s.id === n?.process)?.states.find((s) => s.id === t.state)?.require;
  return Ra(e, n, i).filter((s) => Object.hasOwn(t.value_states, s.code));
}
function Ps(e) {
  return Nn.includes(e.code);
}
function Xt(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function As(e, t, n, a) {
  const i = t.access.write && yt(t.transitions).find((v) => v.id === n && v.region === a);
  if (!i) return;
  const s = e.item_types.find((v) => v.id === t.item.type), l = e.processes.find((v) => v.id === s?.process)?.states.find((v) => v.id === i.to), f = new Set([...yt(i.require), ...l?.require ?? []].filter((v) => !Xt(t.item.values[v])));
  return e.fields.filter((v) => f.has(v.code) && t.field_edit?.[v.code] !== "field_denied" && (t.field_edit?.[v.code] === "editable" || v.transition_only));
}
function qa(e, t, n = []) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const a = e.when;
  if (a?.rel === "blocks" && a.dir === "inward" && a.where?.field === "category" && a.where.op === "nin" && a.where.value?.length === 2 && a.where.value.includes("completed") && a.where.value.includes("canceled")) {
    if (a.q === "some") return "Nothing blocks this yet.";
    if (a.q === "none") return n.length ? "Still blocked by " + n.join(", ") + "." : "Resolve or remove what blocks this first.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function Os(e, t, n = []) {
  if (!t.access.write) return [];
  const { type: a, state: i } = t.item, s = e.processes.find((w) => w.id === e.item_types.find((M) => M.id === a)?.process), o = yt(s?.transitions), l = yt(t.transitions).filter((w) => !o.some((M) => M.id === w.id && M.preparer)), f = l.map((w) => ({ edge: w }));
  if (!s) return f;
  const v = new Set(s.states.flatMap(({ run: w }) => [w?.on_pass, w?.on_fail, w?.on_cancel, w?.on_exhausted])), c = typeof i == "string" ? [[void 0, i]] : Object.entries(i);
  for (const [w, M] of c) {
    const _ = s.states.find((T) => T.id === M)?.kind;
    for (const T of o) {
      if (T.preparer || T.people === !1 || T.people !== !0 && (T.auto || v.has(T.id)) || !T.any && !yt(T.from).includes(M) || l.some((O) => O.id === T.id && O.region === w)) continue;
      const P = _ !== "gate" && _ !== "parallel" && T.when?.rel === "blocks" && T.when.dir === "inward" && T.when.q === "some";
      f.push({ edge: { ...T, region: w }, reason: qa(T, _, n), ...P ? { needsBlocker: P } : {} });
    }
  }
  return f;
}
function Bs(e, t, n) {
  const a = {}, i = [];
  for (const s of n) {
    const o = t[s];
    JSON.stringify(o) !== JSON.stringify(e[s]) && (Xt(o) ? a[s] = o : Xt(e[s]) && i.push(s));
  }
  return { ...Object.keys(a).length ? { values: a } : {}, ...i.length ? { clear: i } : {} };
}
function Ls(e, t, n) {
  return n.filter((a) => !a.kind.startsWith("comment") && !(a.field && a.seq === t.created_seq)).map((a) => {
    const i = _a(a);
    return i ? { entry: { ...a, before: void 0, after: void 0 }, label: i } : a.kind === "state" ? { entry: { ...a, before: mn(a.before), after: mn(a.after) }, field: Pa(e) } : { entry: a, field: a.field ? e.fields.find((s) => s.code === a.field) : void 0 };
  });
}
function _a({ kind: e, after: t }) {
  const n = t;
  switch (e) {
    case "stage.entered":
      return "Started the automated step" + ((n?.attempt ?? 1) > 1 ? ", attempt " + n?.attempt : "");
    case "stage.progressed":
      return "Reported progress on the automated step";
    case "stage.reported":
      return "Finished the automated step: " + n?.outcome;
    case "approval.recorded":
      return n?.decision === "reject" ? "Rejected" : "Approved";
    case "timer.fired":
      return "Reached a timer";
  }
}
function Pa(e) {
  return { code: "state", title: "Status", form: "enum", options: [...new Map(e.processes.flatMap((n) => n.states).map((n) => [n.id, n.name]))].map(([n, a]) => ({ id: n, label: a })) };
}
function mn(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? Object.values(e) : e;
}
class Wn extends Xe {
  constructor(t, n) {
    super({ code: t?.code ?? n, retryable: !1 }, 200), this.finding = t;
  }
}
function Aa(e) {
  const t = e.outcomes.find((n) => n.rolled_back || !["applied", "unchanged"].includes(n.status));
  if (t || !e.applied && !e.outcomes.length) {
    const n = e.outcomes.find((a) => a.findings?.length && !a.rolled_back) ?? t;
    throw new Wn(n?.findings?.[0], n?.status);
  }
  return e;
}
const bn = {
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
function Oa(e, t) {
  const n = it(e), a = n.code, i = e instanceof Wn && t?.fields.find((l) => l.code === e.finding?.field), s = a !== void 0 && Object.hasOwn(bn, a), o = s ? bn[a] : n.message;
  return { code: s ? void 0 : a, message: i ? `${i.title}. ${o}` : o };
}
const Es = {
  overlayStyle: { width: "min(24rem, calc(100vw - 2rem))" }
}, Fs = { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" };
function zs(e, t, n) {
  return e.pending.value ? t : e.error.value ? Oa(e.error.value).message : n;
}
class Vs {
  constructor(t, n = () => crypto.randomUUID()) {
    this.send = t, this.key = n;
  }
  pending;
  get uncertain() {
    return this.pending !== void 0;
  }
  async submit(t) {
    const n = this.pending ?? Object.freeze({ ...JSON.parse(JSON.stringify(t)), key: this.key() });
    this.pending = n;
    try {
      const a = await this.send(n);
      return this.pending = void 0, a;
    } catch (a) {
      throw a instanceof Xe && a.retryable || (this.pending = void 0), a;
    }
  }
}
function Ba(e) {
  if (e && typeof e == "object" && "kind" in e && "id" in e) return e;
}
function pn(e) {
  const t = typeof e == "string" ? { kind: "user", id: e } : Ba(e);
  if (t?.id && (t.kind === "user" || t.kind === "group")) return { type: t.kind, id: t.id };
}
function La(e) {
  const t = fa(/* @__PURE__ */ new Map()), n = (i) => i.type + ":" + i.id, a = /* @__PURE__ */ new Set();
  return ne(e, async (i) => {
    const s = /* @__PURE__ */ new Map();
    for (const l of i.flatMap((f) => Array.isArray(f) ? f : [f])) {
      const f = pn(l);
      f && !t.has(n(f)) && !a.has(n(f)) && s.set(n(f), f);
    }
    const o = Array.from(s.keys());
    for (const l of o) a.add(l);
    for (let l = 0; l < o.length; l += 50) {
      const f = o.slice(l, l + 50);
      try {
        const { data: v } = await Vn.post("/api/v1/principals/resolve", { refs: f.map((c) => s.get(c)) });
        if (!v?.success || !Array.isArray(v.principals)) continue;
        for (const c of v.principals)
          f.includes(n(c)) && c.label && c.label !== c.id && t.set(n(c), c.label);
      } catch {
      } finally {
        for (const v of f) a.delete(v);
      }
    }
  }, { immediate: !0 }), (i) => {
    const s = pn(i);
    return s ? t.get(n(s)) : void 0;
  };
}
const Dn = Symbol("kanban-markdown");
function Ea(e) {
  Fn(Dn, e);
}
function js() {
  const e = En(Dn);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function Fa(e, t, n, a = !1, i, s) {
  return e.boardRead(t, "get", {
    item: { id: n },
    ...a ? { include: ["transitions"] } : {},
    ...i === void 0 ? {} : { min_seq: i },
    ...s ? { token: s } : {}
  });
}
function Ns(e, t, n) {
  return e.boardRead(t, "get", { item: { key: n } });
}
async function Ws(e, t, n) {
  return za(await e.boardRead(t, "query", n));
}
function za(e) {
  if (e.reindexing || e.incomplete) throw new Xe({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function Ds(e, t, n) {
  return e.boardRead(t, "apply", { ...n, mode: "atomic" }).then(Aa);
}
function Kn(e) {
  let t, n, a = !1, i = !1, s = !1, o = !1, l = -1 / 0, f;
  function v() {
    o || s || !i || f !== void 0 || (f = setTimeout(async () => {
      f = void 0, i = !1, s = !0, l = Date.now();
      const M = { minSeq: t, revalidate: a, ...n ? { token: n.value } : {} };
      n = void 0, a = !1;
      try {
        await e(M);
      } finally {
        s = !1, v();
      }
    }, n ? 0 : Math.max(0, 1e3 - (Date.now() - l))));
  }
  function c(M, _ = !1, T) {
    M !== void 0 && (!Number.isSafeInteger(M) || M < 0) || !_ && !T && M !== void 0 && t !== void 0 && M <= t || (T && (M ?? 0) >= (n?.seq ?? 0) && (n = { value: T, seq: M ?? 0 }, clearTimeout(f), f = void 0), a ||= _, M !== void 0 && (t = Math.max(t ?? 0, M)), i = !0, v());
  }
  function w() {
    o = !0, clearTimeout(f);
  }
  return { invalidate: c, stop: w };
}
function Mt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Va(e, t) {
  return e;
}
function ja(e, t, n) {
  if (t !== void 0 && !t) return null;
  const a = Mt(e) ? e : {}, i = [
    a,
    Mt(a.data) ? a.data : null,
    Mt(a.payload) ? a.payload : null,
    Mt(a.detail) ? a.detail : null
  ].filter(Boolean);
  for (const s of i) {
    if (s.event !== "component.meta.changed" && s.event !== "component.deleting" && s.event !== "component.deleted") continue;
    const o = String(s.component_id || ""), l = String(a.topic || s.topic || "");
    if (t === void 0) {
      if (!o && (!l.startsWith("component.") || l === "component.")) continue;
    } else if (o && o !== t || !o && l !== `component.${t}`) continue;
    const f = o || t || l.slice(10);
    return s.event === "component.deleting" && typeof s.deletion_job_id == "string" && s.deletion_job_id ? { event: s.event, component_id: f, deletion_job_id: s.deletion_job_id } : s.event !== "component.meta.changed" ? { event: s.event, component_id: f } : {
      event: "component.meta.changed",
      component_id: f,
      meta: Va(Mt(s.meta) ? s.meta : {}),
      deleted: Array.isArray(s.deleted) ? s.deleted.map(String) : []
    };
  }
  return null;
}
function Na(e, t) {
  const n = ja(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function Un(e, t, n) {
  const a = () => t.invalidate(void 0, !0), i = fn("component." + e, (o) => {
    Na(o, e) ? n() : a();
  }), s = fn("@reconnect", a);
  return () => {
    i(), s();
  };
}
const Wa = {
  key: 1,
  class: "kanban-plugin-state",
  role: "status"
}, Da = {
  key: 2,
  class: "kanban-plugin-state",
  role: "status"
}, Ka = /* @__PURE__ */ De({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = W(), s = W(!1), o = W(!1);
    ne(() => n.placement.tag, async (v, c, w) => {
      let M = !0;
      if (w(() => {
        M = !1;
      }), i.value = void 0, o.value = !1, s.value = !!v, !!v)
        try {
          await jn(v), M && (i.value = v);
        } catch {
          M && (o.value = !0);
        } finally {
          M && (s.value = !1);
        }
    }, { immediate: !0 });
    function l(v) {
      typeof v.detail?.itemId == "string" && v.detail.itemId && a("open", v.detail.itemId);
    }
    function f(v) {
      const c = v.detail?.seq;
      a("changed", typeof c == "number" && Number.isSafeInteger(c) && c >= 0 ? c : void 0);
    }
    return (v, c) => i.value && !o.value ? (m(), X(zn(i.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: l,
      onBoardChanged: f,
      onError: c[0] || (c[0] = (w) => o.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : s.value ? (m(), R("p", Wa, "Loading " + he(e.placement.title) + "…", 1)) : (m(), R("p", Da, he(e.placement.title) + " is temporarily unavailable.", 1));
  }
});
function Ua(e) {
  return /[^aeiou]y$/i.test(e) ? e.slice(0, -1) + "ies" : e + (/(s|x|z|ch|sh)$/i.test(e) ? "es" : "s");
}
function Hn(e) {
  const t = /^.[A-Z]/.test(e) ? e : e[0].toLowerCase() + e.slice(1);
  return { one: t, many: Ua(t), One: e, a: (/^[aeiou]/i.test(t) ? "an " : "a ") + t };
}
const on = Hn("Issue");
function Ha(e) {
  const t = e.filter((n) => !n.plugin);
  return t.length === 1 && t[0].title ? Hn(t[0].title) : on;
}
const Jn = Symbol("kanban-noun");
function Ja(e) {
  Fn(Jn, K(() => e() ?? on));
}
function _t() {
  return En(Jn, () => K(() => on), !0);
}
const Ga = ["data-variant"], Ya = { class: "kanban-visually-hidden" }, Xa = {
  key: 0,
  class: "kanban-skeleton-board",
  "aria-hidden": "true"
}, Za = { class: "kanban-column-head" }, Qa = { class: "kanban-skeleton-cards" }, ei = {
  key: 1,
  class: "kanban-skeleton-issue",
  "aria-hidden": "true"
}, ti = {
  key: 2,
  class: "kanban-skeleton-rows",
  "aria-hidden": "true"
}, Gn = /* @__PURE__ */ De({
  __name: "KanbanSkeleton",
  props: {
    variant: {},
    label: {},
    compact: { type: Boolean },
    rows: { default: 5 }
  },
  setup(e) {
    return (t, n) => (m(), R("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      te("span", Ya, he(e.label), 1),
      e.variant === "board" ? (m(), R("div", Xa, [
        (m(), R(Re, null, Ue(5, (a) => te("div", {
          key: a,
          class: "kanban-skeleton-lane"
        }, [
          te("div", Za, [
            U(r(mt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          te("div", Qa, [
            (m(), R(Re, null, Ue(4, (i) => U(r(mt), {
              key: i,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (m(), R("div", ei, [
        U(r(mt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (m(), R(Re, null, Ue(6, (a) => U(r(mt), {
          key: a,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        U(r(mt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (m(), R("div", ti, [
        (m(!0), R(Re, null, Ue(e.rows, (a) => (m(), X(r(mt), {
          key: a,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, Ga));
  }
});
function dt(e) {
  return Array.isArray(e) ? e : [];
}
function ni(e) {
  const n = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((a) => a && "field" in a && a.field === "type");
  if (n && "value" in n) {
    if (n.op === "in" && Array.isArray(n.value)) return new Set(n.value);
    if (n.op === "eq") return /* @__PURE__ */ new Set([n.value]);
  }
}
function Et(e, t) {
  const n = ni(t), a = dt(e.compiled.item_types).filter((c) => n ? n.has(c.id) : !c.plugin), i = new Set(a.map((c) => c.process)), s = dt(e.compiled.processes), o = /* @__PURE__ */ new Set(), l = s.filter((c) => i.has(c.id)).flatMap((c) => c.states).filter((c) => !o.has(c.id) && !!o.add(c.id)), f = dt(e.compiled.fields), v = f.find((c) => c.code === "priority");
  return {
    itemTypes: a,
    statuses: l,
    fields: f,
    definitions: s,
    typeLabels: Object.fromEntries(a.map((c) => [c.id, c.title])),
    statusLabels: Object.fromEntries(l.map((c) => [c.id, c.name || c.id])),
    priorityLabels: Object.fromEntries((v?.options ?? []).map((c) => [c.id, c.label ?? c.id]))
  };
}
function hn(e, t) {
  const n = new Set(t);
  for (const a of n) for (const i of dt(e.transitions)) !i.any && dt(i.from).includes(a) && n.add(i.to);
  return n;
}
function Yn(e) {
  const t = new Set(e.itemTypes.map((i) => i.process)), n = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  for (const i of e.definitions.filter((s) => t.has(s.id))) {
    const s = hn(i, i.states.flatMap((l) => dt(l.regions).map((f) => f.initial))), o = hn(i, [i.initial, ...dt(i.transitions).filter((l) => l.any).map((l) => l.to)]);
    for (const { id: l } of i.states) (s.has(l) && !o.has(l) ? a : n).add(l);
  }
  return e.statuses.map((i) => i.id).filter((i) => n.has(i) || !a.has(i));
}
function ai(e) {
  return ["key", "number"].includes(e.index) && e.access?.read === void 0;
}
function sn(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" || e?.category === "done" || e?.id === "done" ? "success" : e?.category === "started" ? "info" : "secondary";
}
function Ks(e, t) {
  const n = typeof t == "string" ? [t] : Object.values(t);
  return {
    label: n.map((a) => e.statusLabels[a] ?? a).join(", "),
    tone: sn(e.statuses.find((a) => a.id === n[0]))
  };
}
function Zt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const { kind: t, id: n } = e;
  if ((t === "user" || t === "group") && typeof n == "string") return { kind: t, id: n };
}
const ii = [{ field: "rank" }], It = 20, Xn = 10, Zn = 25;
function rn(...e) {
  const t = e.flatMap((n) => n ? "and" in n ? n.and : [n] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function Qt(e, t) {
  const { where: n, scopes: a, order: i } = e.view, s = rn(n, ...t.map((l) => l.where)), o = [...a ?? [], ...t.flatMap((l) => l.scope ? [l.scope] : [])];
  return {
    ...s ? { where: s } : {},
    ...o.length ? { scopes: o } : {},
    order: i ?? ii
  };
}
function gn(e, t, n, a) {
  return JSON.stringify([e, t, n.view_id, n.view, a]);
}
function yn(e, t, n, a = It) {
  return {
    ...e,
    where: rn(e.where, { field: "state", op: "eq", value: t.state }, t.lane),
    after: t.after,
    min_seq: n,
    limit: a
  };
}
const oi = /* @__PURE__ */ new Set(["kanban_list", "kanban_table"]), Qn = "view-";
function Ft(e) {
  const t = Qn + e.view_id;
  return /^[a-z][a-z0-9_-]*$/.test(t) ? t : void 0;
}
function en(e) {
  return e.startsWith(Qn);
}
function zt(e, t) {
  const n = /* @__PURE__ */ new Map(), a = [];
  let i, s = !1, o;
  async function l() {
    const c = await e.boardRead(t, "list_views", { limit: 50, after: i });
    for (const w of Array.isArray(c.views) ? c.views : []) {
      if (!("view" in w)) continue;
      const M = w.view?.type;
      (M === "kanban_board" || M === "kanban_backlog") && !n.has(M) && n.set(M, w), oi.has(M) && !w.view.boards && Ft(w) && a.push(w);
    }
    i = c.after, s = !i;
  }
  async function f() {
    o ??= l().finally(() => {
      o = void 0;
    }), await o;
  }
  async function v(c) {
    for (; !n.has(c) && !s; ) await f();
    const w = n.get(c);
    if (w) {
      if (w.view.boards || c === "kanban_board" && w.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return w;
    }
    throw new Error(c === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
  }
  return Object.assign(v, {
    async shared() {
      for (; !s; ) await f();
      return [...a];
    }
  });
}
function ln(e) {
  return e === "board" ? "kanban_board" : "kanban_backlog";
}
function si(e, t, n) {
  if (!(t === "backlog" && n.view.group_by))
    return e.runView(n.view_id, { limit: t === "board" ? Xn : Zn });
}
function Ct(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function ri(e, t, n, a) {
  return e.boardRead(t, "get", { item: { id: n }, include: a });
}
function Vt(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const Kt = /* @__PURE__ */ new Map();
function li(e) {
  let t = Kt.get(e);
  return t || (t = jn(e).catch((n) => {
    throw Kt.delete(e), n;
  }), Kt.set(e, t)), t;
}
const jt = /* @__PURE__ */ De({
  __name: "ExtensionElement",
  props: {
    placement: {},
    input: {}
  },
  emits: ["filter"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = W(), s = W(!1), o = K(() => Object.fromEntries(Object.entries(n.input).map(([l, f]) => [
      "^" + l,
      f != null && typeof f == "object" ? JSON.stringify(f) : f
    ])));
    return ne(() => n.placement.tag, async (l, f, v) => {
      let c = !0;
      if (v(() => {
        c = !1;
      }), i.value = void 0, s.value = !1, !!l)
        try {
          await li(l), c && (i.value = l);
        } catch {
          c && (s.value = !0);
        }
    }, { immediate: !0 }), va(() => (s.value = !0, !1)), (l, f) => i.value && !s.value ? (m(), X(zn(i.value), ma({ key: 0 }, o.value, {
      onWorkFilter: f[0] || (f[0] = (v) => a("filter", v.detail))
    }), null, 16)) : H("", !0);
  }
}), ci = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, ea = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, ui = ["card_badge", "drawer_panel", "board_panel", "filter"], di = ["read", "write", "delete", "admin"], fi = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function lt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function at(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function vi(e) {
  return !lt(e) || !at(e.id) || !ea.test(e.id) || !at(e.title) || !at(e.plugin) || !at(e.slot) || !ui.includes(e.slot) || !at(e.access) || !di.includes(e.access) || !Number.isSafeInteger(e.order) || !at(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!at(e.tag) || !ci.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function cn(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const n = e.filter(vi).sort((s, o) => s.order - o.order || (s.id < o.id ? -1 : s.id === o.id ? 0 : 1)), a = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  return n.filter((s) => {
    const o = s.slot === "board_panel" ? s.target : s.id, l = a.get(s.slot) ?? 0;
    return !t[s.access] || i.has(o) || l >= 16 ? !1 : (i.add(o), a.set(s.slot, l + 1), !0);
  });
}
function ta(e, t) {
  const n = e.filter((a) => a.slot === "card_badge" && na(a, t));
  return { visible: n.slice(0, 2), overflow: n.slice(2) };
}
function na(e, t) {
  return e.target === "item" || e.target === "item:" + t;
}
function mi(e, t) {
  return {
    panels: e.filter((n) => n.slot === "drawer_panel" && na(n, t)),
    badges: ta(e, t).overflow
  };
}
function aa(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: Vt(e) };
}
function Tt(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((n) => Tt(n, t + 1)) : lt(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([n, a]) => /^[a-zA-Z][\w]*$/.test(n) && Tt(a, t + 1));
}
function bi(e, t) {
  if (e.slot !== "filter" || !lt(t)) return;
  const n = e.target.indexOf(":"), a = e.target.slice(0, n), i = e.target.slice(n + 1);
  if (a === "scope")
    return t.id !== i || !lt(t.where) || !Tt(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(lt) ? void 0 : { scope: { id: i, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !at(t.field) || !ea.test(t.field) || !at(t.op) || !fi.has(t.op))) {
    if (a === "field" && t.field === i && Tt(t.value))
      return { where: { field: i, op: t.op, value: t.value } };
    if (a === "operand" && lt(t.value) && Object.keys(t.value).length === 1) {
      const s = t.value.$operand;
      return !lt(s) || s.id !== i || !Tt(s) ? void 0 : { where: { field: t.field, op: t.op, value: { $operand: s } } };
    }
  }
}
const ia = {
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
function pi(e) {
  return ia[e] ?? "tabler:ticket";
}
const wn = ["blue", "violet", "amber", "success", "info"];
function kn(e) {
  let t = 0;
  for (const n of e) t = Math.imul(t, 31) + n.charCodeAt(0) | 0;
  return wn[Math.abs(t) % wn.length];
}
function hi(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const gi = [
  .../* @__PURE__ */ new Set([
    ...Object.values(ia),
    ...Object.values(tn),
    "tabler:ticket",
    "tabler:flag",
    "tabler:user",
    "tabler:grip-vertical"
  ])
];
function oa(e) {
  return "kanban-glyph-" + e.replace(/[^a-z0-9]+/gi, "-");
}
const vt = ({ name: e }) => dn(
  "svg",
  { class: "kanban-glyph", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
  [dn("use", { href: "#" + oa(e) })]
);
vt.props = ["name"];
const yi = {
  key: 0,
  class: "kanban-person"
}, wi = ["title", "aria-label"], ki = /* @__PURE__ */ De({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, n = K(() => t.name || "Assigned"), a = K(() => hi(t.name));
    return (i, s) => e.text ? (m(), R("span", yi, [
      te("span", {
        class: Ye(["kanban-assignee", "kanban-tone-" + r(kn)(e.id)]),
        "aria-hidden": "true"
      }, [
        a.value ? (m(), R(Re, { key: 0 }, [
          wt(he(a.value), 1)
        ], 64)) : (m(), X(r(vt), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      te("span", null, he(n.value), 1)
    ])) : (m(), R("span", {
      key: 1,
      class: Ye(["kanban-assignee", "kanban-tone-" + r(kn)(e.id)]),
      title: n.value,
      role: "img",
      "aria-label": n.value
    }, [
      a.value ? (m(), R(Re, { key: 0 }, [
        wt(he(a.value), 1)
      ], 64)) : (m(), X(r(vt), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, wi));
  }
}), xi = {
  key: 0,
  class: "kanban-priority-label"
}, Si = ["data-priority"], Mi = ["data-priority", "aria-label", "title"], $i = /* @__PURE__ */ De({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, n) => e.text ? (m(), R("span", xi, [
      te("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        U(r(vt), {
          name: r(tn)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, Si),
      wt(" " + he(e.label ?? e.priority), 1)
    ])) : (m(), R("span", {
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
    ], 8, Mi));
  }
}), Ci = ["data-type", "aria-label", "title"], Ii = /* @__PURE__ */ De({
  __name: "IssueType",
  props: {
    type: {},
    label: {}
  },
  setup(e) {
    return (t, n) => (m(), R("span", {
      class: "kanban-card-type",
      role: "img",
      "data-type": e.type,
      "aria-label": e.label ?? e.type,
      title: e.label ?? e.type
    }, [
      U(r(vt), {
        name: r(pi)(e.type)
      }, null, 8, ["name"])
    ], 8, Ci));
  }
}), Ti = ["data-key", "data-card-id", "data-compact", "aria-busy"], Ri = ["tabindex", "aria-label", "title"], qi = { dir: "auto" }, _i = { class: "kanban-card-meta" }, Pi = ["title"], Ai = {
  key: 1,
  class: "kanban-card-badges"
}, Oi = ["title"], Bi = ["title"], Li = { key: 0 }, Ei = ["title", "aria-label"], Fi = ["tabindex", "aria-label", "aria-describedby", "disabled"], xn = /* @__PURE__ */ De({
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
    const n = e, a = t, i = K(() => Vt(n.item)), s = K(() => ta(n.placements, n.item.type).visible), o = K(() => typeof n.item.values.priority == "string" ? n.item.values.priority : void 0), l = K(() => Zt(n.item.values.assignee)), f = K(() => {
      const v = n.item.values.labels;
      return Array.isArray(v) ? v.filter((c) => typeof c == "string") : [];
    });
    return (v, c) => (m(), R("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: c[6] || (c[6] = (w) => a("prefetch")),
      onPointerleave: c[7] || (c[7] = (w) => a("cancelPrefetch"))
    }, [
      te("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + i.value,
        title: i.value,
        onFocus: c[0] || (c[0] = (w) => {
          a("focus"), a("prefetch");
        }),
        onBlur: c[1] || (c[1] = (w) => a("cancelPrefetch")),
        onClick: c[2] || (c[2] = (w) => a("open"))
      }, [
        te("span", qi, he(i.value), 1)
      ], 40, Ri),
      te("div", _i, [
        U(Ii, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        te("span", {
          class: "kanban-card-key",
          title: e.item.key
        }, he(e.item.key), 9, Pi),
        o.value ? (m(), X($i, {
          key: 0,
          priority: o.value,
          label: e.context.priorityLabels[o.value]
        }, null, 8, ["priority", "label"])) : H("", !0),
        s.value.length || f.value.length || e.parent ? (m(), R("div", Ai, [
          e.parent ? (m(), R("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(Vt)(e.parent)
          }, [
            te("span", null, he(e.parent.key), 1)
          ], 8, Oi)) : f.value.length ? (m(), R("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + f.value.join(", ")
          }, [
            te("span", null, he(f.value[0]), 1),
            f.value.length > 1 ? (m(), R("b", Li, "+" + he(f.value.length - 1), 1)) : H("", !0)
          ], 8, Bi)) : H("", !0),
          (m(!0), R(Re, null, Ue(s.value, (w) => (m(), X(jt, {
            key: w.id,
            placement: w,
            input: { item: r(aa)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : H("", !0),
        typeof e.item.values.story_points == "number" ? (m(), R("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, he(e.item.values.story_points), 9, Ei)) : H("", !0),
        l.value ? (m(), X(ki, {
          key: 3,
          id: l.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : H("", !0)
      ]),
      e.writable ? (m(), R("button", {
        key: 0,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-card-menu",
        tabindex: e.tabIndex,
        "aria-label": "Move " + e.item.key,
        "aria-describedby": e.moveHelp,
        "aria-haspopup": "menu",
        disabled: e.pending,
        title: "Drag to move, or click for move options",
        onPointerdown: c[3] || (c[3] = (w) => a("pointer", w)),
        onKeydown: c[4] || (c[4] = (w) => a("pickup", w)),
        onClick: c[5] || (c[5] = (w) => a("menu", w))
      }, [
        U(r(vt), { name: "tabler:grip-vertical" })
      ], 40, Fi)) : H("", !0)
    ], 40, Ti));
  }
}), sa = 8;
function zi(e, t, n, a, i) {
  const s = a + n, o = (e + n) / (t || 1);
  if (t <= 5 && o >= s) return o;
  const l = Math.max(1, Math.min(5, t, Math.floor((e + n - i) / s)));
  return Math.max(s, (e + n - i) / l);
}
function Vi(e, t, n, a, i) {
  const s = Math.max(0, Math.floor(e / n) - 1), o = Math.min(a, s + sa, Math.ceil((e + t) / n) + 1);
  return Array.from({ length: Math.max(0, o - s) }, (f, v) => v + s);
}
function Sn(e, t) {
  let n = 0;
  return { tops: e.map((i) => {
    const s = n;
    return n += i + t, s;
  }), heights: e, size: n };
}
function un(e, t) {
  let n = 0, a = e.tops.length;
  for (; n < a; ) {
    const i = n + a >> 1;
    t(i) ? a = i : n = i + 1;
  }
  return n;
}
function Bt(e, t) {
  return un(t, (n) => t.tops[n] + t.heights[n] > e);
}
function ji(e, t) {
  return un(t, (n) => t.tops[n] + t.heights[n] / 2 > e);
}
function Ni(e, t, n) {
  const a = n.tops.length, i = Math.max(0, Bt(e, n) - 1), s = Math.min(a, un(n, (o) => n.tops[o] >= e + t) + 1);
  return Array.from({ length: Math.max(0, s - i) }, (o, l) => l + i);
}
function Wi(e, t, n, a, i, s = "after") {
  if (e === i) return;
  const o = a.filter((w) => w !== e), l = i === void 0 ? -1 : o.indexOf(i);
  if (i !== void 0 && l < 0) return;
  const f = l < 0 ? o.length : l + (s === "after" ? 1 : 0), v = o[f], c = o[f - 1];
  if (!(t === n && (a.indexOf(e) === f || !v && !c)))
    return { item: e, source: t, target: n, ...c ? { after: c } : {}, ...v ? { before: v } : {} };
}
const ct = (e, t, n) => Math.max(t, Math.min(n, e)), $t = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", Ut = (e) => ({ x: e.clientX, y: e.clientY });
function Mn(e, t, n) {
  const a = Math.min(48, (n - t) / 3);
  return e < t + a ? -Math.round(18 * ct((t + a - e) / a, 0, 1)) : e > n - a ? Math.round(18 * ct((e - n + a) / a, 0, 1)) : 0;
}
function Di(e) {
  const t = de(), n = W(), a = de(), i = de(), s = W(!1), o = W(""), l = W(!1);
  let f, v = 0, c, w, M, _, T = !1;
  const D = (u) => e.columns().find((b) => b.id === u), P = (u) => e.columns().findIndex((b) => b.id === u), O = (u) => e.columnElement(P(u))?.querySelector(".kanban-column-body");
  function S(u) {
    for (const { id: b, items: C } of e.columns()) {
      const L = C.findIndex((j) => j.id === u);
      if (L >= 0) return { column: b, row: L };
    }
  }
  function E(u) {
    M = u, n.value ? n.value.style.transform = $t(u) : i.value && (i.value = { ...i.value, transform: $t(u) });
  }
  function Ce(u) {
    M = { x: u.left, y: u.top }, i.value = { width: u.width + "px", height: u.height + "px", transform: $t(M) };
  }
  function re(u) {
    const b = t.value;
    !b || b.target.column === u.column && b.target.row === u.row || (t.value = { ...b, target: u }, b.target.column !== u.column && e.hold([.../* @__PURE__ */ new Set([b.source.column, u.column])]), o.value = D(u.column)?.title + ", position " + (u.row + 1) + ".");
  }
  function le(u, b, C, L) {
    t.value = { item: u, source: b, target: b, keyboard: L }, a.value = u, Ce(C), e.hold([b.column]), o.value = "Picked up " + u.key + ". " + D(b.column)?.title + ", position " + (b.row + 1) + ".", L && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function ae(u, b) {
    if (u.button !== 0 || !u.isPrimary || f || t.value && !l.value || !e.canMove(b.id)) return;
    const C = u.currentTarget.closest("[data-card-id]");
    if (!C) return;
    const L = Ut(u);
    f = {
      id: u.pointerId,
      item: b,
      rect: C.getBoundingClientRect(),
      start: L,
      point: L,
      overBoard: !0,
      rtl: getComputedStyle(C).direction === "rtl"
    };
  }
  function Oe(u) {
    const b = f;
    !b || u.pointerId !== b.id || (b.point = Ut(u), qe(b));
  }
  function qe(u) {
    if (!l.value) {
      if (!t.value) {
        if (Math.hypot(u.point.x - u.start.x, u.point.y - u.start.y) < 5) return;
        const b = S(u.item.id);
        if (!b) return;
        e.viewport.value?.setPointerCapture(u.id), le(u.item, b, u.rect, !1);
      }
      v || (v = requestAnimationFrame(Se));
    }
  }
  ne(l, (u) => {
    !u && f && qe(f);
  });
  function _e(u, b) {
    const C = e.viewport.value;
    if (!C) return;
    const { x: L, y: j } = u.point, Z = C.getBoundingClientRect();
    if (u.overBoard = L >= Z.left && L <= Z.right && j >= Z.top && j <= Z.bottom, !u.overBoard) return;
    const se = C.scrollLeft, we = u.rtl ? Z.right - L - se : L - Z.left + se, ve = ct(Math.floor(we / e.columnStride()), 0, e.columns().length - 1), xe = e.columns()[ve], ie = e.columnElement(ve)?.querySelector(".kanban-column-body");
    if (!xe || !ie) return;
    const Me = ie.getBoundingClientRect(), $e = ie.scrollTop, Te = j - Me.top - e.rowGap() + $e, ze = e.rows(xe.id), k = b.target.column === xe.id ? b.target.row : ze.tops.length, x = ji(Te, ze);
    re({ column: xe.id, row: x > k ? x - 1 : x });
    const A = Mn(L, Z.left, Z.right), G = Mn(j, Me.top, Z.bottom), ge = A ? C.scrollWidth - C.clientWidth : 0, Ke = A ? ct(se + A, u.rtl ? -ge : 0, u.rtl ? 0 : ge) : se, We = G ? ct($e + G, 0, ie.scrollHeight - ie.clientHeight) : $e;
    return { viewport: C, scroll: ie, oldX: se, oldY: $e, nextX: Ke, nextY: We };
  }
  function Se() {
    v = 0;
    const u = f, b = t.value;
    if (!u || !b) return;
    const C = _e(u, b);
    if (Ie(u), !C) return;
    const { oldX: L, oldY: j, nextX: Z, nextY: se } = C;
    L !== Z && (C.viewport.scrollLeft = Z), j !== se && (C.scroll.scrollTop = se), (L !== Z || j !== se) && (v = requestAnimationFrame(Se));
  }
  function Ie(u) {
    E({
      x: u.rect.left + u.point.x - u.start.x,
      y: u.rect.top + u.point.y - u.start.y
    });
  }
  function Be() {
    f && e.viewport.value?.hasPointerCapture(f.id) && e.viewport.value.releasePointerCapture(f.id), f = void 0, cancelAnimationFrame(v), v = 0;
  }
  function be(u) {
    const b = f;
    if (!b || u.pointerId !== b.id) return;
    const C = l.value ? void 0 : t.value;
    C && u.type === "pointerup" && (b.point = Ut(u), _e(b, C), Ie(b)), Be(), C && (u.type === "pointerup" && b.overBoard ? y() : Ne());
  }
  function pe(u) {
    const b = O(u.column);
    if (!b) return;
    const C = b.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!C) return;
    const L = e.rows(u.column), j = C.top + (L.tops[u.row] ?? L.size), Z = b.getBoundingClientRect(), se = e.viewport.value?.getBoundingClientRect();
    if (!(!se || j + (L.heights[u.row] ?? 0) < Z.top || j > Z.bottom || C.right < se.left || C.left > se.right))
      return { x: C.left, y: j };
  }
  async function ye(u) {
    const b = n.value;
    if (!b || c?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const C = u ? { transform: $t(u) } : { opacity: 0 };
    w?.cancel(), w = b.animate([{ transform: $t(M) }, C], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await w.finished.catch(() => {
    }), u && E(u), w?.cancel();
  }
  function N(u, b, C) {
    const j = C.items.filter((Z) => Z.id !== u.item.id)[u.target.row];
    return Wi(
      u.item.id,
      b.state,
      C.state,
      C.items.map((Z) => Z.id),
      j?.id,
      j ? "before" : "after"
    );
  }
  function oe() {
    i.value = void 0, a.value = void 0, s.value = !1;
  }
  async function Ne(u = !0) {
    const b = t.value;
    if (!b || l.value) return;
    Be(), l.value = !0, t.value = void 0, e.hold([]), await Qe(), await ye(pe(b.source)), oe(), o.value = "Move canceled.", l.value = !1;
    const C = D(b.source.column);
    u && b.keyboard && C && await e.focus(b.item.id, C.state);
  }
  function Je() {
    const u = t.value;
    if (!_ || !u) return;
    const b = D(u.source.column), C = D(u.target.column);
    (!b || !C || (_.sequence === void 0 ? b !== _.source && C !== _.target : (b.asOf ?? -1) >= _.sequence && (C.asOf ?? -1) >= _.sequence)) && (t.value = void 0, _ = void 0, l.value = !1);
  }
  ne(e.columns, Je);
  async function y() {
    const u = t.value;
    if (!u || l.value) return;
    const b = D(u.source.column), C = D(u.target.column), L = b && C && N(u, b, C);
    if (!b || !C || !L || !e.canMove(u.item.id)) {
      await Ne();
      return;
    }
    l.value = !0;
    const j = pe(u.target);
    t.value = { ...u, placed: !0 }, e.hold([]);
    const Z = e.move(L);
    await Qe(), await ye(j), s.value = !0;
    const se = await Z;
    if (!T) {
      if (se.status === "applied") {
        oe(), o.value = "Moved " + u.item.key + " to " + C.title + ".", _ = { sequence: se.sequence, source: b, target: C }, Je(), u.keyboard && await e.focus(u.item.id, C.state);
        return;
      }
      s.value = !1, t.value = void 0, await Qe(), await ye(pe(u.source)), oe(), o.value = se.status === "fields" ? "Complete the required fields to move " + u.item.key + "." : "Move refused. " + u.item.key + " returned to " + b.title + ".", l.value = !1, u.keyboard && se.status !== "fields" && await e.focus(u.item.id, b.state);
    }
  }
  function F(u, b, C) {
    if (u.key !== " " || t.value || l.value || !e.canMove(C.id)) return;
    const L = u.currentTarget.closest("[data-card-id]");
    L && (u.preventDefault(), u.stopPropagation(), le(C, b, L.getBoundingClientRect(), !0));
  }
  async function z(u) {
    const b = t.value;
    if (!b?.keyboard || b.placed || l.value) return;
    const { key: C } = u;
    if (C === "Tab") {
      Ne(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(C)) return;
    if (u.preventDefault(), C === " " || C === "Enter") {
      await y();
      return;
    }
    const L = C === "ArrowLeft" || C === "ArrowRight", j = C === "ArrowLeft" || C === "ArrowUp" ? -1 : 1, Z = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", se = P(b.target.column), we = e.columns()[ct(se + (L ? j * (Z ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!we) return;
    const ve = ct(b.target.row + (L ? 0 : j), 0, we.items.length - +(we.id === b.source.column));
    re({ column: we.id, row: ve }), await e.reveal(we.id, ve);
    const xe = pe({ column: we.id, row: ve });
    xe && t.value?.target.column === we.id && t.value.target.row === ve && E(xe);
  }
  function ce(u) {
    u.key !== "Escape" || !t.value || l.value || (u.preventDefault(), u.stopPropagation(), Ne());
  }
  function Q() {
    t.value && !l.value ? Ne(!1) : f && Be();
  }
  return ne([e.viewport, e.active], ([u, b], C, L) => {
    const j = u?.ownerDocument.defaultView;
    !b || !j || (c = j, j.addEventListener("pointermove", Oe, { passive: !0 }), j.addEventListener("pointerup", be), j.addEventListener("pointercancel", be), j.addEventListener("keydown", ce, !0), j.addEventListener("blur", Q), L(() => {
      j.removeEventListener("pointermove", Oe), j.removeEventListener("pointerup", be), j.removeEventListener("pointercancel", be), j.removeEventListener("keydown", ce, !0), j.removeEventListener("blur", Q), Be(), t.value && !l.value && Ne(!1);
    }));
  }, { flush: "post" }), ot(() => {
    T = !0, Be(), w?.cancel(), e.hold([]);
  }), { pick: t, moving: l, lift: n, liftItem: a, liftBox: i, landing: s, announcement: o, begin: ae, pickup: F, keyboard: z, finish: y, start: le, setTarget: re };
}
const Ki = {
  key: 0,
  class: "kanban-window-tools"
}, Ui = {
  key: 1,
  class: "kanban-status-nav",
  "aria-label": "Jump to status"
}, Hi = ["data-moving", "data-compact"], Ji = { class: "kanban-column-head" }, Gi = ["data-status-tone"], Yi = ["title"], Xi = ["aria-label"], Zi = ["onScrollPassive"], Qi = ["onKeydown"], eo = {
  key: 1,
  class: "kanban-drop-slot",
  "aria-hidden": "true"
}, to = {
  key: 0,
  class: "kanban-column-footer"
}, no = {
  key: 0,
  role: "alert"
}, ao = {
  key: 1,
  class: "kanban-column-empty"
}, io = {
  key: 2,
  class: "kanban-column-empty"
}, oo = ["id"], so = {
  class: "kanban-visually-hidden",
  role: "status"
}, $n = 2, ro = 18, lo = 44, co = 7, uo = /* @__PURE__ */ De({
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
  setup(e, { expose: t, emit: n }) {
    const a = _t(), i = e, s = n, o = W(), l = W(), f = de([]), v = W(0), c = W(0), w = W(0), M = W(), _ = de(/* @__PURE__ */ new Map()), T = Nt(), D = W(0), P = W(0), O = K(() => v.value <= 520), S = W(0);
    ne(v, (d) => {
      (!i.frozen || !S.value) && (S.value = d);
    }, { immediate: !0 });
    const E = K(() => O.value ? Math.max(260 + D.value, (S.value + D.value) / Math.min(5, i.columns.length || 1)) : zi(S.value, i.columns.length, D.value, 216, 40)), Ce = K(() => Math.max(v.value, E.value * i.columns.length - D.value)), re = K(() => {
      const d = i.openIssueState;
      if (!d) return -1;
      const p = typeof d == "string" ? [d] : Object.values(d);
      return i.columns.findIndex((h) => p.includes(h.state));
    });
    ne([re, v, E], ([d]) => {
      d >= 0 && v.value && st(d);
    }, { flush: "post" });
    const le = Di({
      viewport: o,
      active: () => i.active,
      columns: () => i.columns,
      columnElement: Ge,
      columnStride: () => E.value,
      rowGap: () => P.value,
      rows: (d) => ye(i.columns.find((p) => p.id === d)).rows,
      canMove: k,
      hold: (d) => s("hold", d),
      move: (d) => i.move(d),
      reveal: tt,
      focus: (d, p) => nt(d, p, !0)
    }), { pick: ae, moving: Oe, lift: qe, liftItem: _e, liftBox: Se, landing: Ie, announcement: Be } = le, be = de(/* @__PURE__ */ new Map());
    function pe(d) {
      const p = be.value.get(d.id);
      if (p) return p;
      const h = E.value - D.value - 4 * P.value - 26, q = i.compact || Vt(d).length * co <= h ? 1 : 2;
      return lo + q * ro;
    }
    function ye(d) {
      const p = Sn(d.items.map(pe), P.value), h = ae.value, q = h?.source.column === d.id, I = h?.target.column === d.id;
      let B = -1;
      if (h && (q || I && h.placed)) {
        const fe = h.source.row;
        B = d.items[fe]?.id === h.item.id ? fe : d.items.findIndex((g) => g.id === h.item.id);
      }
      if (!h || B < 0 && !I) return { base: p, rows: p, remove: B, insertion: -1 };
      const J = p.heights.filter((fe, g) => g !== B), ee = I ? Math.min(h.target.row, J.length) : -1;
      return ee >= 0 && J.splice(ee, 0, pe(h.item)), { base: p, rows: Sn(J, P.value), remove: B, insertion: ee };
    }
    const N = /* @__PURE__ */ new Map();
    let oe;
    const Ne = {
      mounted(d, { value: p }) {
        p && (N.set(d, p), oe?.observe(d));
      },
      beforeUnmount(d) {
        N.delete(d), oe?.unobserve(d);
      }
    };
    function Je(d) {
      let p;
      for (const { target: h, borderBoxSize: q } of d) {
        const I = N.get(h), B = q[0]?.blockSize;
        !I || !B || be.value.get(I) === B || (p ??= new Map(be.value), p.set(I, B));
      }
      p && y(() => {
        be.value = p;
      });
    }
    async function y(d) {
      const p = z.value.flatMap((I) => {
        const B = i.columns[I], J = ie.get(B.id) ?? _.value.get(B.id) ?? 0;
        if (!J) return [];
        const { base: ee } = ye(B), fe = Bt(J, ee);
        return fe < ee.tops.length ? [{ id: B.id, item: B.items[fe].id, within: J - ee.tops[fe] }] : [];
      });
      d();
      const h = new Map(_.value);
      let q = !1;
      for (const { id: I, item: B, within: J } of p) {
        const ee = i.columns.find(($) => $.id === I), fe = ee?.items.findIndex(($) => $.id === B) ?? -1;
        if (!ee || fe < 0) continue;
        const g = ye(ee).base.tops[fe] + J;
        g !== (ie.get(I) ?? _.value.get(I)) && (ie.delete(I), h.set(I, g), q = !0);
      }
      q && await Me(h);
    }
    const F = K((d) => {
      if (!v.value || !c.value) return [];
      const p = Vi(w.value, v.value, E.value, i.columns.length), h = ae.value ? [ae.value.source.column, ae.value.target.column].map((q) => i.columns.findIndex((I) => I.id === q)) : [];
      for (const q of new Set(h))
        if (!(q < 0 || p.includes(q))) {
          if (p.length === sa) {
            const I = p.find((B) => B * E.value < w.value - E.value && !h.includes(B)) ?? [...p].reverse().find((B) => !h.includes(B));
            I !== void 0 && p.splice(p.indexOf(I), 1);
          }
          p.push(q);
        }
      return h.length && p.sort((q, I) => q - I), d?.length === p.length && p.every((q, I) => q === d[I]) ? d : p;
    }), z = de([]);
    let ce = 0;
    function Q() {
      ce = 0;
      const d = F.value, p = z.value.filter((B) => d.includes(B)), h = d.filter((B) => !p.includes(B)), q = (B) => B * E.value < w.value + v.value && (B + 1) * E.value > w.value, I = [...h.filter(q), ...h.filter((B) => !q(B))].slice(0, $n);
      z.value = [...p, ...I].sort((B, J) => B - J), h.length > I.length && (ce = requestAnimationFrame(Q));
    }
    ne(F, (d) => {
      cancelAnimationFrame(ce), ce = 0, d.filter((h) => !z.value.includes(h)).length <= $n || !z.value.length || ae.value ? z.value = d : Q();
    }, { immediate: !0 });
    const u = K(() => w.value === 0 ? i.columns[0]?.id : w.value >= Ce.value - v.value - 1 ? i.columns.at(-1)?.id : i.columns[Math.round(w.value / E.value)]?.id), b = K(() => i.columns.map((d) => ({ id: d.id, title: d.title + " (" + d.count + ")" }))), C = K(() => new Map(i.columns.flatMap((d) => d.items.map((p) => [p.id, p]))));
    function L(d) {
      return d.parent ? C.value.get(d.parent) : void 0;
    }
    const j = K(() => Object.fromEntries(i.context.statuses.map((d) => [d.id, sn(d)]))), Z = K(() => z.value.find((d) => i.columns[d].items.length > 0));
    let se, we = 0, ve = 0, xe;
    const ie = /* @__PURE__ */ new Map();
    ne(() => z.value.map((d) => i.columns[d].id).join("\0"), () => {
      s("visible", z.value.map((d) => i.columns[d].id));
    }, { immediate: !0 }), ne(() => i.columns, async (d, p) => {
      const h = new Map(_.value);
      for (const q of z.value) {
        const I = d[q], B = p.find((Y) => Y.id === I.id), J = Ge(q)?.querySelector(".kanban-column-body");
        if (!B || !J || B === I || !J.scrollTop || ae.value?.source.column === I.id || ae.value?.target.column === I.id) continue;
        const ee = ye(B).base, fe = Bt(J.scrollTop, ee), g = B.items[fe], $ = g ? I.items.findIndex((Y) => Y.id === g.id) : -1;
        if ($ < 0) continue;
        const V = J.scrollTop + ye(I).base.tops[$] - ee.tops[fe];
        V !== J.scrollTop && h.set(I.id, V);
      }
      [...h].every(([q, I]) => _.value.get(q) === I) || await Me(h);
    }), ne([E, () => i.compact], () => y(() => {
      be.value = /* @__PURE__ */ new Map();
      for (const d of N.keys())
        oe?.unobserve(d), oe?.observe(d);
    })), ba(() => {
      const d = o.value;
      if (!d) return;
      const p = () => {
        const h = getComputedStyle(d);
        P.value = parseFloat(h.rowGap) || 0, D.value = parseFloat(h.columnGap) || 0, v.value = d.clientWidth, c.value = d.clientHeight;
      };
      p(), oe = new ResizeObserver(Je);
      for (const h of N.keys()) oe.observe(h);
      se = new ResizeObserver(([h]) => {
        !h || h.contentRect.width <= 0 || p();
      }), se.observe(d);
    }), ne(() => i.active, (d) => {
      d || (cancelAnimationFrame(ve), ve = 0, ie.clear(), xe = void 0, we++, l.value?.hide());
    }), ot(() => {
      se?.disconnect(), oe?.disconnect(), cancelAnimationFrame(ve), cancelAnimationFrame(ce), we++;
    });
    async function Me(d) {
      _.value = d, await Qe();
      for (const p of z.value) {
        const h = Ge(p)?.querySelector(".kanban-column-body");
        h && (h.scrollTop = d.get(i.columns[p].id) ?? 0);
      }
    }
    const $e = K((d) => {
      const p = z.value.map(h);
      return d?.length === p.length && p.every((q, I) => q === d[I]) ? d : p;
      function h(q) {
        const I = i.columns[q], B = ae.value, J = B?.source.column === I.id, ee = B?.target.column === I.id, { base: fe, rows: g, remove: $, insertion: V } = ye(I), Y = g.tops.length, Ae = Ni(_.value.get(I.id) ?? 0, Math.max(0, c.value - 40), g), me = J || ee ? B : void 0, Ze = B?.placed ? Number(ee && $ < 0) - Number(J && !ee && $ >= 0) : 0, xt = I.count + Ze, Le = Ae.map((He) => {
          const Pt = g.tops[He];
          if (He === V) return { row: He, top: Pt, shift: 0, item: B?.placed ? B.item : void 0 };
          const rt = He - +(V >= 0 && He > V), Dt = rt + +($ >= 0 && rt >= $);
          return { row: He, top: fe.tops[Dt], shift: Pt - fe.tops[Dt], item: I.items[Dt] };
        }), Ee = d?.find((He) => He.index === q);
        return Ee && Ee.size === g.size && Ee.preview === me && Ee.rows.length === Le.length && Le.every((He, Pt) => {
          const rt = Ee.rows[Pt];
          return rt.row === He.row && rt.item === He.item && rt.top === He.top && rt.shift === He.shift;
        }) ? Ee.column === I ? Ee : { ...Ee, column: I, count: xt } : { column: I, index: q, rows: Le, window: Ae, size: g.size, slots: Y, count: xt, target: ee && !B?.placed, preview: me };
      }
    });
    function Te(d, p) {
      return M.value ? p.some(({ item: h }) => h?.id === M.value) ? M.value : "" : d === Z.value ? "first" : "";
    }
    function ze(d, p, h) {
      return M.value === d.id || !M.value && p === Z.value && h === 0 ? 0 : -1;
    }
    function k(d) {
      return i.writable && !i.pendingIds.has(d);
    }
    function x() {
      return o.value && getComputedStyle(o.value).direction === "rtl";
    }
    function A(d, p) {
      ie.set(d, p.currentTarget.scrollTop), ge();
    }
    function G(d) {
      xe = Math.abs(d.currentTarget.scrollLeft), ge();
    }
    function ge() {
      ve || (ve = requestAnimationFrame(() => {
        if (ve = 0, xe !== void 0 && (w.value = xe, xe = void 0), ie.size) {
          _.value = new Map([..._.value, ...ie]);
          for (const [d, p] of ie) {
            const h = i.columns.find((q) => q.id === d);
            h && s("window", d, Bt(p, ye(h).rows));
          }
          ie.clear();
        }
      }));
    }
    const Ke = {
      mounted(d, { value: p }) {
        const h = _.value.get(p);
        h && (d.scrollTop = h);
      }
    };
    async function We(d) {
      const p = o.value;
      d < 0 || !p || (w.value = Math.min(d * E.value, p.scrollWidth - p.clientWidth), await Qe(), p.scrollLeft = x() ? -w.value : w.value);
    }
    function et(d) {
      return We(i.columns.findIndex((p) => p.id === d));
    }
    function Ge(d) {
      return o.value?.querySelector('[data-column-index="' + d + '"]');
    }
    function st(d) {
      const p = d * E.value, h = Math.abs(o.value?.scrollLeft ?? 0);
      if (p < h || p + E.value - D.value > h + v.value) return We(d);
    }
    async function tt(d, p) {
      const h = i.columns.findIndex((ee) => ee.id === d);
      await st(h), await Qe();
      const q = Ge(h)?.querySelector(".kanban-column-body");
      if (!q || p < 0) return;
      const I = ye(i.columns[h]).rows, B = I.tops[p] ?? I.size, J = B + (I.heights[p] ?? 0) + 2 * P.value;
      B < q.scrollTop ? q.scrollTop = B : J > q.scrollTop + q.clientHeight && (q.scrollTop = J - q.clientHeight), _.value = new Map(_.value).set(d, q.scrollTop), await Qe();
    }
    async function nt(d, p, h = !1) {
      const q = ae.value, I = q?.placed && q.item.id === d ? i.columns.find((g) => g.id === q.target.column) : i.columns.find((g) => g.items.some(($) => $.id === d)) ?? i.columns.find((g) => g.state === p);
      if (!I) {
        o.value?.focus();
        return;
      }
      const B = q?.placed && q.item.id === d ? q.target.row : I.items.findIndex((g) => g.id === d);
      await tt(I.id, B);
      const J = Ge(i.columns.indexOf(I)), ee = '[data-card-id="' + CSS.escape(d) + '"] ' + (h ? ".kanban-card-menu" : ".kanban-card-title"), fe = J?.querySelector(ee);
      if (!fe) {
        J?.focus({ preventScroll: !0 });
        return;
      }
      M.value = d, fe.focus({ preventScroll: !0 });
    }
    t({ restore: nt });
    function kt(d, p, h) {
      if (!(d.target instanceof HTMLElement) || !d.target.classList.contains("kanban-card-title")) return;
      let q = p, I = h;
      if (d.key === "ArrowDown") I++;
      else if (d.key === "ArrowUp") I--;
      else if (d.key === "ArrowRight") q += x() ? -1 : 1;
      else if (d.key === "ArrowLeft") q += x() ? 1 : -1;
      else return;
      const B = i.columns[q], J = B?.items[Math.min(I, B.items.length - 1)];
      !B || !J || (d.preventDefault(), nt(J.id, B.state));
    }
    async function ke(d, p, h, q, I) {
      if (ae.value || Oe.value || !k(h)) return;
      const B = i.columns.findIndex((Y) => Y.id === p), J = i.columns[B], ee = i.columns.find((Y) => Y.id === q);
      if (!J || !ee) return;
      const fe = J.items.findIndex((Y) => Y.id === h), g = J.items[fe], $ = Ge(B)?.querySelector('[data-card-id="' + CSS.escape(h) + '"]');
      if (!$ || !g) return;
      const V = I ? Math.max(0, Math.min(fe + I, J.items.length - 1)) : ee.items.length;
      le.start(g, { column: J.id, row: fe }, $.getBoundingClientRect(), d.detail === 0), le.setTarget({ column: ee.id, row: V }), await tt(ee.id, V), await le.finish();
    }
    async function ue(d, p, h, q) {
      const I = ++we, B = p.items.length, J = [
        { label: "Move up", disabled: q === 0, command: () => ke(d, p.id, h.id, p.id, -1) },
        { label: "Move down", disabled: q === B - 1, command: () => ke(d, p.id, h.id, p.id, 1) }
      ];
      f.value = [...J, { label: "Checking eligible statuses…", disabled: !0 }], l.value?.toggle(d);
      try {
        const ee = await i.destinations(h);
        if (I !== we) return;
        f.value = [...J, ...ee.map((fe) => ({
          label: i.context.statusLabels[fe] ?? fe,
          command: () => {
            const g = i.columns.find(($) => $.state === fe);
            g && ke(d, p.id, h.id, g.id);
          }
        }))];
      } catch (ee) {
        I === we && (f.value = [...J, { label: it(ee).message, disabled: !0 }]);
      }
    }
    function Pe(d) {
      const p = i.paging.get(d.id);
      return p === void 0 || p === !0 ? void 0 : it(p).message;
    }
    return (d, p) => (m(), R(Re, null, [
      (m(), X(an, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && O.value && e.columns.length > 5 ? (m(), R("div", Ki, [
          U(r(Wt), {
            "model-value": u.value,
            options: b.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": et
          }, null, 8, ["model-value", "options"])
        ])) : e.active && O.value && e.columns.length > 1 ? (m(), R("nav", Ui, [
          (m(!0), R(Re, null, Ue(e.columns, (h) => (m(), X(r(Fe), {
            key: h.id,
            label: h.title,
            "aria-current": u.value === h.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: u.value === h.id ? void 0 : "secondary",
            onClick: (q) => et(h.id)
          }, null, 8, ["label", "aria-current", "severity", "onClick"]))), 128))
        ])) : H("", !0)
      ], 8, ["to", "disabled"])),
      te("section", {
        ref_key: "viewport",
        ref: o,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(ae) || r(Oe) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: G,
        onKeydown: p[4] || (p[4] = //@ts-ignore
        (...h) => r(le).keyboard && r(le).keyboard(...h))
      }, [
        te("div", {
          class: "kanban-board-track",
          style: bt({ width: Ce.value + "px" })
        }, [
          (m(!0), R(Re, null, Ue($e.value, ({ column: h, index: q, rows: I, size: B, slots: J, count: ee, target: fe }, g, $, V) => {
            const Y = [
              h,
              q,
              I,
              B,
              J,
              ee,
              fe,
              E.value,
              e.unused,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              Te(q, I),
              ...I.map(({ item: me }) => me && e.person(me)),
              ...I.map(({ item: me }) => me && L(me))
            ];
            if (V && V.el && V.key === h.id && pa(V, Y)) return V;
            const Ae = (m(), R("section", {
              key: h.id,
              class: "kanban-column kx-focus-outline",
              style: bt({ width: E.value - D.value + "px", insetInlineStart: q * E.value + "px" }),
              "data-state": h.state,
              "data-column-index": q,
              "data-drop-target": fe || void 0,
              "aria-label": h.title,
              tabindex: "-1"
            }, [
              te("header", Ji, [
                te("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": j.value[h.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Gi),
                te("h2", {
                  title: h.title
                }, he(h.title), 9, Yi),
                te("span", {
                  class: "kanban-column-count",
                  "aria-label": ee + " " + r(a).many
                }, he(ee), 9, Xi)
              ]),
              gt((m(), R("div", {
                class: "kanban-column-body",
                onScrollPassive: (me) => A(h.id, me)
              }, [
                te("div", {
                  class: "kanban-row-track",
                  style: bt({ height: B + "px" })
                }, [
                  (m(!0), R(Re, null, Ue(I, ({ row: me, top: Ze, shift: xt, item: Le }) => gt((m(), R("div", {
                    key: Le?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: bt({
                      insetBlockStart: Ze + "px",
                      height: Le || !r(Se) ? void 0 : r(Se).height,
                      transform: xt ? "translateY(" + xt + "px)" : void 0
                    }),
                    onKeydown: (Ee) => Le && kt(Ee, q, me)
                  }, [
                    Le ? (m(), X(xn, {
                      key: 0,
                      item: Le,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(Le.id),
                      person: e.person(Le),
                      parent: L(Le),
                      "move-help": r(T),
                      "tab-index": ze(Le, q, me),
                      onOpen: (Ee) => s("open", Le),
                      onFocus: (Ee) => M.value = Le.id,
                      onPrefetch: (Ee) => s("prefetch", Le.id),
                      onCancelPrefetch: p[0] || (p[0] = (Ee) => s("cancelPrefetch")),
                      onMenu: (Ee) => ue(Ee, h, Le, me),
                      onPickup: (Ee) => r(le).pickup(Ee, { column: h.id, row: me }, Le),
                      onPointer: (Ee) => r(le).begin(Ee, Le)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (m(), R("div", eo))
                  ], 44, Qi)), [
                    [Ne, Le?.id]
                  ])), 128))
                ], 4),
                h.after ? (m(), R("div", to, [
                  Pe(h) ? (m(), R("p", no, he(Pe(h)), 1)) : H("", !0),
                  U(r(Fe), {
                    label: Pe(h) ? "Retry" : "Load more " + r(a).many,
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(h.id) === !0,
                    onClick: (me) => s("more", h)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : e.unused && e.writable && !q ? (m(), R("div", ao, [
                  U(r(Fe), {
                    label: "Create the first " + r(a).one,
                    text: "",
                    size: "small",
                    onClick: p[1] || (p[1] = (me) => s("create"))
                  }, {
                    icon: Ve(({ class: me }) => [
                      U(r(je), {
                        icon: "tabler:plus",
                        class: Ye(me),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ])) : J ? H("", !0) : (m(), R("p", io, [
                  U(r(je), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  wt(" No " + he(r(a).many), 1)
                ]))
              ], 40, Zi)), [
                [Ke, h.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return Ae.memo = Y, Ae;
          }, p, 2), 128))
        ], 4)
      ], 40, Hi),
      r(Se) && r(_e) ? gt((m(), R("div", {
        key: 0,
        ref_key: "lift",
        ref: qe,
        class: "kanban-drag-lift",
        style: bt(r(Se)),
        inert: "",
        "aria-hidden": "true"
      }, [
        U(xn, {
          item: r(_e),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(_e)),
          parent: L(r(_e)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [Ot, !r(Ie)]
      ]) : H("", !0),
      te("span", {
        id: r(T),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, oo),
      te("span", so, he(r(Be)), 1),
      U(r(wa), {
        ref_key: "menu",
        ref: l,
        model: f.value,
        popup: ""
      }, null, 8, ["model"])
    ], 64));
  }
});
function Cn(e, t, n = []) {
  const { item: a, access: i, transitions: s, field_edit: o } = e;
  if (!i.write || a.id !== t.item || a.state !== t.source) return;
  const l = t.before || t.after ? [{
    op: "rank",
    item: a.id,
    ...t.before ? { before: t.before } : {},
    ...t.after ? { after: t.after } : {}
  }] : [];
  if (t.source === t.target)
    return l.length ? (l[0].expect_version = a.version, { operations: l, required: [] }) : void 0;
  const f = s?.find((c) => !c.region && c.to === t.target);
  if (!f) return;
  const v = [.../* @__PURE__ */ new Set([...f.require ?? [], ...n])].filter((c) => a.values[c] == null);
  if (!v.some((c) => o?.[c] !== "editable"))
    return {
      operations: [{ op: "transition", item: a.id, transition: f.id, expect_version: a.version }, ...l],
      required: v
    };
}
function fo(e, t) {
  const n = new Map(t.map((o) => [o.id, sn(o)]));
  let a = 0, i = 0, s = 0;
  for (const { count: o, state: l } of e) {
    const f = n.get(l);
    f !== "success" && (a += o), f === "info" && (i += o), f === "danger" && (s += o);
  }
  return `${a.toLocaleString()} open · ${i.toLocaleString()} in progress · ${s.toLocaleString()} blocked`;
}
function vo(e) {
  const t = de(), n = Rt();
  return ne(e.board, () => {
    n(), t.value = void 0;
  }, { flush: "sync" }), ne(e.counted, (a) => {
    a && (n(), t.value = a);
  }, { immediate: !0 }), ne(e.seen, async (a) => {
    if (a === void 0) return;
    const i = n();
    try {
      const s = await e.read(a);
      i() && (t.value = s);
    } catch {
      i() && (t.value = void 0);
    }
  }, { immediate: !0 }), ot(() => n()), K(() => t.value && fo(t.value, e.statuses()));
}
const mo = { class: "kanban-filter-fields" }, bo = ["for"], po = {
  key: 0,
  class: "kanban-filter-chips",
  role: "group",
  "aria-label": "Active filters"
}, ho = /* @__PURE__ */ De({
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
    const n = _t(), a = e, i = t, s = W(), o = W(), l = W(!1), f = Nt(), v = K(() => {
      const P = a.context.fields.filter(ai), O = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((S) => ({ id: S.id, label: S.title })) },
        { id: "state", title: "Status", options: Yn(a.context).map((S) => ({ id: S, label: a.context.statusLabels[S] })) },
        ...P.filter((S) => S.code === "priority" && S.options?.length).map((S) => ({ id: S.code, title: S.title ?? S.code, options: S.options ?? [] }))
      ];
      for (const S of a.placements) {
        if (S.slot !== "filter" || S.tag || !S.target.startsWith("field:")) continue;
        const E = S.target.slice(6);
        if (O.some((re) => re.id === E)) continue;
        const Ce = a.context.fields.find((re) => re.code === E)?.options;
        Ce?.length && O.push({ id: E, title: S.title, options: Ce });
      }
      return O;
    }), c = K(() => a.placements.filter((P) => P.slot === "filter" && P.tag));
    function w(P, O) {
      const S = a.selection.filter((E) => E.id !== P);
      O && S.push(O), i("apply", S);
    }
    function M(P) {
      const O = a.selection.find((S) => S.id === P)?.selection.where;
      return O && "value" in O ? O.value : void 0;
    }
    function _(P, O) {
      const S = P.options.find((E) => E.id === O);
      w(P.id, S ? {
        id: P.id,
        label: P.title + ": " + (S.label ?? S.id),
        selection: { where: { field: P.id, op: "eq", value: S.id } }
      } : void 0);
    }
    function T(P, O) {
      if (O === null) return w(P.id);
      const S = bi(P, O);
      S && w(P.id, { id: P.id, label: P.title, selection: S });
    }
    function D() {
      l.value = !0, o.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (P, O) => (m(), R(Re, null, [
      (m(), X(an, {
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
            "aria-expanded": l.value,
            title: "Filter " + r(n).many,
            type: "button",
            severity: "secondary",
            outlined: "",
            onClick: O[0] || (O[0] = pt((S) => s.value?.toggle(S), ["stop"]))
          }, {
            icon: Ve(({ class: S }) => [
              U(r(je), {
                icon: "tabler:filter",
                class: Ye(S),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded", "title"]),
          U(r(ka), {
            ref_key: "popover",
            ref: s,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": r(n).One + " filters",
            onShow: D,
            onHide: O[1] || (O[1] = (S) => l.value = !1)
          }, {
            default: Ve(() => [
              te("div", mo, [
                (m(!0), R(Re, null, Ue(v.value, (S) => (m(), R("div", {
                  key: S.id,
                  class: "kanban-filter-field"
                }, [
                  te("label", {
                    for: r(f) + "-" + S.id
                  }, he(S.title), 9, bo),
                  U(r(Wt), {
                    "input-id": r(f) + "-" + S.id,
                    "model-value": M(S.id),
                    options: S.options,
                    "option-label": "label",
                    "option-value": "id",
                    "aria-label": S.title,
                    placeholder: "Any",
                    size: "small",
                    fluid: "",
                    "show-clear": "",
                    "append-to": "self",
                    "onUpdate:modelValue": (E) => _(S, E)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (m(!0), R(Re, null, Ue(c.value, (S) => (m(), X(jt, {
                  key: S.id,
                  placement: S,
                  input: { board: e.board, target: S.target, selection: e.selection.find((E) => E.id === S.id)?.selection },
                  onFilter: (E) => T(S, E)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 8, ["aria-label"])
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (m(), R("div", po, [
        (m(!0), R(Re, null, Ue(e.selection, (S) => (m(), X(r(Fe), {
          key: S.id,
          label: S.label,
          "icon-pos": "right",
          "aria-label": "Remove " + S.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (E) => w(S.id)
        }, {
          icon: Ve(() => [
            U(r(je), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (m(), X(r(Fe), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: O[2] || (O[2] = (S) => i("apply", []))
        })) : H("", !0)
      ])) : H("", !0)
    ], 64));
  }
});
function In(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function go(e, t, n) {
  const a = await e.boardRead(t, "apply", n), i = (a.outcomes ?? []).find((s) => s.status !== "applied" && s.status !== "unchanged");
  if (i) {
    const s = i.findings?.[0]?.code ?? i.error?.code ?? i.status, o = new Xe({ code: s, retryable: !1 }, i.status === "denied" ? 403 : 409), l = s === "version_mismatch" ? "This changed. Open it again to review the latest version before saving." : i.findings?.[0]?.message;
    throw l && (o.message = l), o;
  }
  if (!a.outcomes?.length) throw new Xe({ retryable: !0 });
  return a;
}
const nn = 200, Tn = nn - It;
function yo(e, t, n) {
  if (e)
    for (let a = e.length - 1; a >= 0; a--) {
      const i = e[a];
      if (i.row <= t && i.row < n) return i;
    }
}
function Rn(e, t, n) {
  const a = /* @__PURE__ */ new Set();
  return [...e, ...t].filter((i) => !a.has(i.id) && !!a.add(i.id)).slice(0, n);
}
function wo(e, t) {
  let n = e.items.length === t.items.length;
  const a = e.items.map((i, s) => {
    const o = t.items[s];
    return o?.id === i.id && o.version === i.version ? o : (n = !1, i);
  });
  return n ? t.items : a;
}
function ko(e, t) {
  return t == null ? { field: e, op: "is_null", value: !0 } : { field: e, op: "eq", value: t };
}
function Ht(e, t, n, a) {
  const i = new Map(t.filter((o) => typeof o.value == "string").map((o) => [o.value, o]));
  return [.../* @__PURE__ */ new Set([...Yn(e), ...i.keys()])].map((o) => {
    const l = i.get(o);
    return {
      id: a ? JSON.stringify([a, o]) : o,
      state: o,
      title: e.statusLabels[o] ?? o,
      count: l?.count ?? 0,
      items: l?.items ?? [],
      after: l?.after,
      lane: a,
      asOf: n
    };
  });
}
function xo(e, t, n) {
  if (!n) return [{ id: "", columns: Ht(e, t.groups ?? [], t.as_of) }];
  const a = /* @__PURE__ */ new Map();
  for (const s of t.groups ?? [])
    for (const o of s.groups ?? []) {
      const l = JSON.stringify(o.value ?? null), f = a.get(l) ?? { value: o.value, buckets: [] };
      f.buckets.push({ ...o, value: s.value, field: "state" }), a.set(l, f);
    }
  const i = e.fields.find((s) => s.code === n);
  return a.size ? Array.from(a, ([s, o]) => {
    const l = o.value, f = l == null ? "No " + (i?.title ?? n) : i?.options?.find((v) => v.id === l)?.label ?? String(l);
    return { id: s, title: f, columns: Ht(e, o.buckets, t.as_of, ko(n, l)) };
  }) : [{ id: "", columns: Ht(e, [], t.as_of) }];
}
function So(e) {
  const t = /* @__PURE__ */ new Map(), n = de([]), a = de(), i = de([]), s = de(), o = de([void 0]), l = W(0), f = de(), v = W(!1), c = W(!1), w = de(/* @__PURE__ */ new Map()), M = K(() => Et(e.schema(), a.value)), _ = Rt(), T = de([]), D = de(/* @__PURE__ */ new Set());
  let P = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), S = 0, E = 0, Ce = 0;
  const re = () => ({
    filters: n.value,
    saved: a.value,
    lanes: i.value,
    backlog: s.value,
    anchors: o.value,
    backlogIndex: l.value,
    visible: T.value,
    subgroupLimited: c.value,
    columnEdges: P,
    rowOffsets: O,
    sequence: E
  }), le = /* @__PURE__ */ new Map();
  let ae = e.firstView;
  function Oe(y, F = !1) {
    ft(y) && (le.clear(), t.clear(), qe(), F || e.accessLost()), f.value = y;
  }
  function qe() {
    S++, _(), E = 0, a.value = void 0, T.value = [], D.value = /* @__PURE__ */ new Set(), P = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map(), i.value = [], s.value = void 0, o.value = [void 0], l.value = 0, f.value = void 0, c.value = !1, v.value = !1, w.value = /* @__PURE__ */ new Map();
  }
  const _e = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  ne([() => e.board().board_id, () => e.schema().generation, e.tab], ([y, F, z], [ce, Q, u]) => {
    y !== ce && (Ce = 0), y !== ce || F !== Q ? (le.clear(), t.clear()) : le.set(u, re()), n.value = [], qe();
    const b = le.get(z);
    b && (n.value = b.filters, a.value = b.saved, i.value = b.lanes, s.value = b.backlog, o.value = b.anchors, l.value = b.backlogIndex, T.value = b.visible, c.value = b.subgroupLimited, P = b.columnEdges, O = b.rowOffsets, E = b.sequence);
  }, { flush: "sync" }), ne(() => e.board().access.read, (y) => {
    y || (le.clear(), qe());
  }, { flush: "sync" }), ot(() => {
    S++, _();
  });
  function Se(y) {
    n.value = y, qe();
  }
  function Ie(y) {
    return Math.max(E, Ce, y ?? 0) || void 0;
  }
  const Be = (y) => y === "backlog" || !!e.sharedView?.();
  function be(y) {
    const F = e.tab();
    if (F !== "board" && !Be(F) || v.value) return;
    const z = Math.max(Ce, y ?? 0), ce = F !== "board" ? !!s.value && s.value.as_of >= z : !!i.value.length && i.value.every((Q) => Q.columns.every((u) => !T.value.length || T.value.includes(u.id) ? (u.asOf ?? 0) >= z : !0));
    !f.value && ce || pe({ minSeq: y, revalidate: !1 });
  }
  async function pe({ minSeq: y, revalidate: F, token: z } = { revalidate: !1 }, ce) {
    Ce = Math.max(Ce, y ?? 0), F && (le.clear(), t.clear());
    const Q = e.tab();
    if (Q !== "board" && !Be(Q)) return;
    const u = e.board();
    if (!u.access.read) {
      qe();
      return;
    }
    const b = _e(), C = _(), L = a.value, j = n.value, Z = Q === "board" || Q === "backlog" ? void 0 : e.sharedView?.(), se = !F && ae?.board === u.board_id && ae.tab === Q ? ae : void 0;
    ae = void 0, v.value = !0, f.value = void 0;
    try {
      const we = e.readView?.() ?? zt(e.work, u.board_id), ve = Z ?? (!F && t.get(b) || await (se?.view ?? we(ln(Q === "board" ? "board" : "backlog"))));
      if (!C()) return;
      L && gn(u.board_id, e.schema().generation, L, j) !== gn(u.board_id, e.schema().generation, ve, j) && (i.value = [], s.value = void 0, o.value = [void 0], l.value = 0, P.clear(), O.clear()), t.set(b, ve);
      const xe = Qt(ve, j), ie = Ie(y), Me = z ? { min_seq: ie, token: z } : { min_seq: ie }, $e = se && !j.length ? await se.page : void 0;
      if (!C()) return;
      const Te = !z && $e && $e.as_of >= (ie ?? 0) ? $e : void 0;
      if (Q !== "board") {
        const ze = ce ?? l.value, k = o.value[ze], x = Zn, A = Ct(Te ?? (j.length || ve.view.group_by ? await e.work.boardRead(u.board_id, "query", { ...xe, limit: x, after: k, ...Me }) : await e.work.runView(ve.view_id, { limit: x, after: k, ...Me })));
        if (!C()) return;
        s.value = A, l.value = ze, E = Math.max(E, A.as_of);
      } else {
        const ze = i.value.flatMap((ke) => ke.columns), k = ze.filter((ke) => T.value.includes(ke.id) && !D.value.has(ke.id)), x = ve.view.sub_group_by, A = !!ze.length && !F && !x;
        if (A && !k.length) return;
        const G = A ? rn(xe.where, { field: "state", op: "in", value: k.map((ke) => ke.state) }) : xe.where, ge = Math.min(nn, Math.max(Xn, ...k.map((ke) => ke.items.length))), Ke = { ...xe, where: G, group_by: "state", sub_group_by: x, limit: ge, ...Me };
        let We = Te ?? (A || j.length ? await e.work.boardRead(u.board_id, "query", Ke) : await e.work.runView(ve.view_id, { limit: ge, ...Me }));
        if (!C()) return;
        const et = !!x && (We.group_limited === !0 || !!We.group_after);
        if (et && (We = await e.work.boardRead(u.board_id, "query", { ...Ke, sub_group_by: void 0 }), !C()))
          return;
        Ct(We);
        const Ge = xo(Et(e.schema(), ve), We, et ? void 0 : x), st = new Map(ze.map((ke) => [ke.id, ke])), tt = new Set(k.map((ke) => ke.id)), nt = await Promise.all(Ge.map(async (ke) => ({
          ...ke,
          columns: await Promise.all(ke.columns.map(async (ue) => {
            const Pe = st.get(ue.id);
            if (!Pe) return ue;
            if (D.value.has(ue.id) || A && !tt.has(ue.id)) return Pe;
            if (F || (ue.items = wo(ue, Pe)), Pe.items.length <= nn || ue.count <= ue.items.length) return ue;
            const d = O.get(ue.id) ?? 0, p = tt.has(ue.id) && d >= Tn ? yo(P.get(ue.id), d, Pe.items.length) : void 0, h = Pe.items.findIndex((g) => g.id === ue.items.at(-1)?.id) + 1, q = Rn(ue.items, Pe.items.slice(h || ue.items.length), ue.count);
            if (!p) return { ...ue, items: q, after: q.length < ue.count ? Pe.after : void 0 };
            const I = q.findIndex((g) => g.id === p.cursor.id) + 1 || p.row, B = Math.min(2 * It, Pe.items.length - p.row), J = Ct(await e.work.boardRead(
              u.board_id,
              "query",
              { ...yn(xe, { ...ue, after: p.cursor }, ie, B), ...Me }
            )), ee = Rn([...q.slice(0, I), ...J.items ?? []], q.slice(I + B), ue.count), fe = I + B >= q.length ? J.after : Pe.after;
            return { ...ue, items: ee, after: ee.length < ue.count ? fe : void 0 };
          }))
        })));
        if (!C()) return;
        const kt = new Map(i.value.flatMap((ke) => ke.columns.map((ue) => [ue.id, ue])));
        i.value = nt.map((ke) => ({
          ...ke,
          columns: ke.columns.map((ue) => {
            const Pe = kt.get(ue.id), d = Pe !== st.get(ue.id) || w.value.get(ue.id) === !0;
            return Pe && (d || D.value.has(ue.id)) ? Pe : ue;
          })
        })), c.value = et, E = Math.max(E, We.as_of);
      }
      a.value = ve;
    } catch (we) {
      C() && Oe(we, F);
    } finally {
      C() && (v.value = !1);
    }
  }
  function ye(y, F) {
    const z = new Map(w.value);
    F === void 0 ? z.delete(y) : z.set(y, F), w.value = z;
  }
  async function N(y) {
    if (w.value.get(y.id) === !0 || !y.after || !a.value) return;
    const F = S, z = e.board().board_id, ce = y.after, Q = yn(Qt(a.value, n.value), y, Ie());
    ye(y.id, !0);
    try {
      const u = Ct(await e.work.boardRead(z, "query", Q));
      if (F !== S) return;
      const b = new Set(y.items.map((L) => L.id)), C = (u.items ?? []).filter((L) => !b.has(L.id));
      C.length && i.value.some((L) => L.columns.includes(y)) && P.set(y.id, [...P.get(y.id) ?? [], { row: y.items.length, cursor: ce }]), i.value = i.value.map((L) => ({
        ...L,
        columns: L.columns.map((j) => j === y ? {
          ...j,
          after: u.after,
          items: [...j.items, ...C]
        } : j)
      })), E = Math.max(E, u.as_of), ye(y.id);
    } catch (u) {
      if (F !== S) return;
      ye(y.id, u), ft(u) && Oe(u);
    }
  }
  function oe(y, F) {
    const z = O.get(y) ?? 0;
    return O.set(y, F), F >= Tn && Math.floor(F / It) !== Math.floor(z / It);
  }
  function Ne(y) {
    return y.length ? v.value ? !0 : i.value.some((F) => F.columns.some((z) => y.includes(z.id) && (z.asOf ?? 0) < Ce)) : !1;
  }
  async function Je(y) {
    const F = s.value;
    if (!(v.value || !F)) {
      if (y === 1) {
        if (!F.after) return;
        o.value = [...o.value.slice(0, l.value + 1), F.after];
      } else if (!l.value) return;
      await pe(void 0, l.value + y);
    }
  }
  return {
    context: M,
    saved: a,
    lanes: i,
    backlog: s,
    backlogIndex: l,
    error: f,
    fetching: v,
    paging: w,
    subgroupLimited: c,
    visible: T,
    held: D,
    select: Se,
    activate: be,
    refresh: pe,
    more: N,
    pageBacklog: Je,
    visibleRow: oe,
    visibleNeedsRefresh: Ne
  };
}
const Mo = ["aria-label"], $o = {
  key: 0,
  class: "kanban-view-notice",
  role: "status"
}, Co = {
  key: 4,
  class: "kanban-board-pane"
}, Io = /* @__PURE__ */ De({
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
  setup(e, { expose: t, emit: n }) {
    const a = _t(), i = ht(() => import("./BacklogEditor-Dea4RQhF.js")), s = ht(() => import("./BacklogTable-CtnjM_px.js")), o = e, l = n, f = de([]), v = /* @__PURE__ */ new Map(), c = W(""), w = W(), M = W(), _ = W(), T = de(), D = de(/* @__PURE__ */ new Set()), P = de(), O = de(), S = de(), E = K(() => o.board.access.read && o.board.access.write), Ce = K(() => cn(o.schema.extensions, o.board.access)), re = So({
      board: () => o.board,
      schema: () => o.schema,
      tab: () => o.route.tab,
      work: o.work,
      firstView: o.firstView,
      readView: () => o.readView,
      sharedView: () => o.sharedView,
      accessLost: () => {
        S.value = void 0, O.value = void 0, l("accessLost"), ce(void 0, !0);
      }
    }), { context: le, lanes: ae, backlog: Oe, backlogIndex: qe, error: _e, fetching: Se, paging: Ie, subgroupLimited: Be } = re, be = K(() => o.route.tab === "backlog" || !!o.sharedView), pe = K(() => o.sharedView?.view.columns ?? re.saved.value?.view.columns), ye = K(() => ae.value.find((k) => k.id === c.value) ?? ae.value[0]), N = K((k) => {
      if (!o.board.access.read) return;
      const x = o.schema.generation;
      if (o.route.tab !== "board") return k?.generation === x ? k : void 0;
      if (ye.value) return { generation: x, lane: ye.value, context: le.value, paging: Ie.value };
    }), oe = K(() => ae.value.some((k) => k.columns.some((x) => x.count > 0))), Ne = vo({
      board: () => o.board.board_id,
      statuses: () => Et(o.schema).statuses,
      counted: () => o.route.tab === "board" && ae.value.length && !f.value.length ? ae.value.flatMap((k) => k.columns.map(({ state: x, count: A }) => ({ state: x, count: A }))) : void 0,
      seen: () => be.value ? Oe.value?.as_of : void 0,
      read: async (k) => {
        const x = o.readView ?? zt(o.work, o.board.board_id), A = Qt(await x(ln("board")), []);
        return (Ct(await o.work.boardRead(o.board.board_id, "query", { ...A, group_by: "state", limit: 1, min_seq: k })).groups ?? []).map((ge) => ({ state: String(ge.value), count: ge.count }));
      }
    }), Je = K(() => {
      const k = new Set(le.value.fields.filter((x) => x.type === "principal").map((x) => x.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...be.value ? pe.value ?? [] : []])].filter((x) => k.has(x));
    }), y = o.usePrincipalNames?.(() => ((be.value ? Oe.value?.items : ye.value?.columns.filter((x) => re.visible.value.includes(x.id)).flatMap((x) => x.items)) ?? []).flatMap((x) => Je.value.map((A) => Zt(x.values[A]))));
    let F = !0;
    ot(() => {
      F = !1;
    });
    let z;
    function ce(k, x = !1, A) {
      (o.invalidate ?? z?.invalidate)?.(k, x, A);
    }
    t({ refresh: re.refresh, boardSummary: Ne }), ne(() => o.board.board_id, (k, x, A) => {
      if (o.invalidate) return;
      const G = Kn(async (Ke) => {
        Ke.revalidate && await o.revalidate?.(), F && o.board.board_id === k && await re.refresh(Ke);
      });
      z = G;
      const ge = Un(k, G, () => G.stop());
      G.invalidate(), A(() => {
        ge(), G.stop(), z === G && (z = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let Q = !1;
    ha(() => {
      Q = !0;
    }), ga(() => {
      Q && (Q = !1, ce());
    });
    let u = !1;
    Bn(() => {
      u && !o.invalidate && ce(void 0, !0), u = !0;
    }), ne([() => o.board.board_id, () => o.schema.generation], () => {
      v.clear(), f.value = [], c.value = "";
    }), ne(() => o.route.tab, (k) => {
      f.value = v.get(k) ?? [], S.value = void 0, P.value = void 0, O.value = void 0, re.activate(o.sequence);
    }, { immediate: !0 }), ne(() => o.sharedView?.view_id, (k) => {
      k && re.activate(o.sequence);
    }), ne(() => o.schema.generation, () => ce()), ne(() => o.board.access.write, (k) => {
      k || (S.value = void 0, O.value = void 0);
    }), ne(Ce, (k) => {
      const x = new Set(k.map((G) => G.id)), A = f.value.filter((G) => !G.id.includes(":") || x.has(G.id));
      A.length !== f.value.length && b(A);
    });
    function b(k) {
      v.set(o.route.tab, k), f.value = k, re.select(k.map((x) => x.selection)), re.activate(o.sequence);
    }
    function C(k) {
      const x = typeof k.state == "string" ? k.state : void 0;
      T.value = { item: k.id, status: x }, l("openIssue", k, se(k));
    }
    function L(k) {
      if (o.route.tab !== "board") return;
      const x = re.visible.value;
      re.visible.value = k, x.length && re.visibleNeedsRefresh(k.filter((A) => !x.includes(A))) && ce();
    }
    function j(k) {
      const x = re.held.value;
      x.size === k.length && k.every((A) => x.has(A)) || (re.held.value = new Set(k), x.size && !k.length && ce());
    }
    function Z(k, x) {
      o.route.tab === "board" && re.visibleRow(k, x) && ce();
    }
    ne(() => o.route.issue, async (k, x) => {
      if (k || !x) return;
      const A = T.value ?? { item: x };
      await Qe(), o.route.tab === "board" && M.value?.restore(A.item, A.status), be.value && _.value?.restore(A.item);
    });
    function se(k, x = "assignee") {
      return y?.(Zt(k.values[x]));
    }
    async function we(k) {
      const x = await ri(o.work, o.board.board_id, k, ["transitions"]), A = le.value.itemTypes.find((ge) => ge.id === x.item.type)?.process, G = le.value.definitions.find((ge) => ge.id === A)?.transitions;
      return { ...x, transitions: x.transitions?.filter((ge) => !G?.some((Ke) => Ke.id === ge.id && Ke.preparer)) };
    }
    function ve(k, x) {
      const A = le.value.itemTypes.find((G) => G.id === k.type)?.process;
      return le.value.definitions.find((G) => G.id === A)?.states.find((G) => G.id === x)?.require;
    }
    async function xe(k) {
      if (!E.value) return [];
      const x = await we(k.id);
      return !x.access.write || x.item.state !== k.state ? [] : [...new Set((x.transitions ?? []).filter((A) => Cn(
        x,
        { item: k.id, source: String(x.item.state), target: A.to },
        ve(k, A.to)
      )).map((A) => A.to))];
    }
    function ie(k, x) {
      const A = new Set(D.value);
      x ? A.add(k) : A.delete(k), D.value = A;
    }
    async function Me(k) {
      if (!E.value || D.value.has(k.item) || O.value) return { status: "rejected" };
      const x = o.board.board_id;
      ie(k.item, !0), P.value = void 0;
      try {
        const A = await we(k.item);
        if (!F || o.board.board_id !== x || !E.value) return { status: "rejected" };
        const G = Cn(A, k, ve(A.item, k.target));
        if (!G) throw new Error("Work does not currently allow this move. Check its status and required fields.");
        if (G.required.length)
          return T.value = { item: k.item, status: k.source }, l("moveForm", { detail: A, plan: G }), { status: "fields" };
        const ge = await $e(In(G.operations));
        if (ge) return { status: "applied", sequence: ge.seq ?? ge.as_of };
      } catch (A) {
        o.board.board_id === x && (P.value = A);
      } finally {
        ie(k.item, !1);
      }
      return { status: "rejected" };
    }
    async function $e(k) {
      if (!E.value || O.value && O.value !== k) return;
      const x = k.ops[0].item, A = o.board.board_id;
      P.value = void 0, ie(x, !0);
      try {
        const G = await go(o.work, A, k);
        return !F || o.board.board_id !== A ? void 0 : (O.value = void 0, S.value = void 0, ce(G.seq ?? G.as_of, !1, G.token), G);
      } catch (G) {
        if (!F || o.board.board_id !== A) return;
        G instanceof Xe && G.retryable ? (O.value = k, await re.refresh()) : (O.value = void 0, ft(G) && ce(void 0, !0)), P.value = G;
      } finally {
        ie(x, !1);
      }
    }
    function Te(k) {
      !E.value || O.value || (P.value = void 0, S.value = k);
    }
    function ze(k) {
      k.length && $e(In(k));
    }
    return (k, x) => e.board.access.read ? gt((m(), R("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      gt(te("div", {
        ref_key: "statusHost",
        ref: w,
        class: "kanban-status-host"
      }, null, 512), [
        [Ot, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || be.value ? (m(), X(ho, {
        key: 0,
        board: e.board.board_id,
        context: r(le),
        placements: Ce.value,
        selection: f.value,
        control: e.filterHost,
        onApply: b
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : H("", !0),
      r(_e) || P.value && !S.value ? (m(), R("div", {
        key: 1,
        class: Ye(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(_e) }]),
        role: "alert"
      }, [
        U(r(je), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        te("span", null, he(r(it)(r(_e) || P.value).message), 1),
        r(_e) ? (m(), X(r(Fe), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: x[0] || (x[0] = (A) => ce(void 0, !0))
        })) : H("", !0),
        O.value ? (m(), X(r(Fe), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: D.value.size > 0,
          onClick: x[1] || (x[1] = (A) => $e(O.value))
        }, null, 8, ["disabled"])) : H("", !0),
        !r(_e) && !O.value ? (m(), X(r(Fe), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: x[2] || (x[2] = (A) => P.value = void 0)
        }, {
          icon: Ve(() => [
            U(r(je), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : H("", !0)
      ], 2)) : H("", !0),
      r(Se) && !ye.value && !r(Oe) ? (m(), X(Gn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading " + r(a).many + "…",
        compact: e.compact
      }, null, 8, ["variant", "label", "compact"])) : H("", !0),
      e.route.tab === "board" && ye.value ? (m(), R(Re, { key: 3 }, [
        r(Be) ? (m(), R("p", $o, "Work could not load the swimlanes. Showing status columns.")) : H("", !0),
        !oe.value && f.value.length ? (m(), X(Lt, {
          key: 1,
          icon: "tabler:filter-off",
          role: "status",
          title: "No " + r(a).many + " match these filters.",
          cta: "Clear filters",
          onCta: x[3] || (x[3] = (A) => b([]))
        }, null, 8, ["title"])) : H("", !0),
        r(ae).length > 1 ? (m(), X(an, {
          key: 2,
          to: w.value,
          disabled: !w.value
        }, [
          U(r(Wt), {
            "model-value": ye.value.id,
            options: r(ae),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": x[4] || (x[4] = (A) => c.value = A)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : H("", !0)
      ], 64)) : H("", !0),
      N.value ? gt((m(), R("div", Co, [
        (m(), X(uo, {
          ref_key: "boardViewport",
          ref: M,
          key: N.value.lane.id,
          active: e.route.tab === "board",
          columns: N.value.lane.columns,
          context: N.value.context,
          placements: Ce.value,
          writable: E.value,
          compact: e.compact,
          "pending-ids": D.value,
          paging: N.value.paging,
          destinations: xe,
          person: se,
          move: Me,
          "open-issue-state": e.openIssueState,
          "status-host": w.value,
          frozen: !!e.route.issue,
          unused: !oe.value,
          onCreate: x[5] || (x[5] = (A) => l("createIssue")),
          onVisible: L,
          onHold: j,
          onWindow: Z,
          onOpen: C,
          onMore: r(re).more,
          onPrefetch: x[6] || (x[6] = (A) => l("prefetchIssue", A)),
          onCancelPrefetch: x[7] || (x[7] = (A) => l("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "unused", "onMore"]))
      ], 512)), [
        [Ot, e.route.tab === "board" && (oe.value || !f.value.length)]
      ]) : H("", !0),
      (m(), X(Yt, { max: 1 }, [
        be.value && r(Oe) ? (m(), X(r(s), {
          key: 0,
          ref_key: "backlogTable",
          ref: _,
          page: r(Oe),
          "page-index": r(qe),
          label: e.sharedView?.title ?? "Backlog",
          columns: pe.value,
          context: r(le),
          writable: E.value,
          "can-edit": !!e.fieldControl,
          fetching: r(Se),
          person: se,
          "pending-ids": D.value,
          onOpen: C,
          onPage: r(re).pageBacklog,
          onEdit: Te
        }, {
          empty: Ve(() => [
            U(Lt, {
              icon: "tabler:list-details",
              role: "status",
              title: "No " + r(a).many + (f.value.length ? " match these filters." : e.sharedView ? " in this view." : " in the backlog.")
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : H("", !0)
      ], 1024)),
      S.value && E.value && e.fieldControl ? (m(), X(r(i), {
        key: S.value.id,
        board: e.board.board_id,
        work: e.work,
        item: S.value,
        fields: r(le).fields,
        "field-control": e.fieldControl,
        pending: D.value.has(S.value.id),
        locked: !!O.value,
        "mutation-error": P.value,
        onClose: x[8] || (x[8] = (A) => S.value = void 0),
        onApply: ze,
        onRetry: x[9] || (x[9] = (A) => O.value && $e(O.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : H("", !0)
    ], 8, Mo)), [
      [Ot, e.route.tab === "board" || be.value]
    ]) : H("", !0);
  }
}), To = /* @__PURE__ */ De({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, n = K(() => t.item && mi(t.placements, t.item.type));
    return (a, i) => e.item && n.value ? (m(), R(Re, { key: 0 }, [
      (m(!0), R(Re, null, Ue(n.value.badges, (s) => (m(), X(jt, {
        key: s.id,
        placement: s,
        input: { item: r(aa)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (m(!0), R(Re, null, Ue(n.value.panels, (s) => (m(), X(jt, {
        key: s.id,
        placement: s,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : H("", !0);
  }
}), qn = "/work-kanban", Ro = /* @__PURE__ */ new Set(["board", "issue"]), qo = /^[a-z][a-z0-9_-]*$/;
function _n(e) {
  if (e)
    try {
      const t = decodeURIComponent(e);
      if (t !== "." && t !== ".." && !/[/\\\s?#]/u.test(t)) return t;
    } catch {
      return;
    }
}
function _o(e) {
  if (!e) return { tab: "board" };
  const [t, n, ...a] = e.split("/"), i = _n(n);
  if (t !== "board" || !i) return;
  const s = a[0], o = s && !Ro.has(s) && qo.test(s) ? s : "board", l = o === "board" ? a : a.slice(1);
  if (!l.length) return { board: i, tab: o };
  const f = _n(l[1]);
  if (l.length === 2 && l[0] === "issue" && f) return { board: i, tab: o, issue: f };
}
function ut({ board: e, tab: t, issue: n }) {
  if (!e) return "";
  const a = "board/" + encodeURIComponent(e), i = t === "board" ? a : a + "/" + t;
  return n ? i + "/issue/" + encodeURIComponent(n) : i;
}
function Pn(e, t) {
  return ut({ board: e, tab: "board", issue: t });
}
function An(e, t) {
  const n = _o(e);
  return n?.issue && n.tab === "board" && t && t.board === n.board ? { ...n, tab: t.tab } : n;
}
function On(e, t, n) {
  return { board: t, tab: n.includes(e.tab) ? e.tab : "board" };
}
function Po(e) {
  const t = ut({ board: e.board, tab: e.tab });
  return { path: t, back: { within: t } };
}
const Ao = {
  class: "kanban-glyph-sprite",
  "aria-hidden": "true",
  focusable: "false"
}, Oo = ["id"], Bo = /* @__PURE__ */ De({
  __name: "GlyphSprite",
  setup(e) {
    return (t, n) => (m(), R("svg", Ao, [
      (m(!0), R(Re, null, Ue(r(gi), (a) => (m(), R("symbol", {
        id: r(oa)(a),
        key: a,
        viewBox: "0 0 24 24"
      }, [
        U(r(je), {
          icon: a,
          width: "24",
          height: "24"
        }, null, 8, ["icon"])
      ], 8, Oo))), 128))
    ]));
  }
}), Lo = { class: "kanban-chrome" }, Eo = { class: "kx-head kanban-head" }, Fo = { class: "kx-head-icon" }, zo = { class: "kx-head-text" }, Vo = { class: "kanban-board-picker-actions" }, jo = {
  key: 0,
  role: "alert"
}, No = ["title"], Wo = {
  key: 0,
  class: "kanban-tabs",
  role: "tablist",
  "aria-label": "Work views"
}, Do = ["aria-selected", "aria-controls", "tabindex", "onClick", "onKeydown"], Ko = { class: "kx-head-actions kanban-actions" }, Uo = { class: "kanban-head-create" }, Ho = /* @__PURE__ */ De({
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
    const n = _t(), a = e, i = t, s = W(), o = W(!1);
    ne(() => a.refreshing, (M, _, T) => {
      if (o.value = !1, !M) return;
      const D = setTimeout(() => {
        o.value = !0;
      }, 200);
      T(() => clearTimeout(D));
    }, { immediate: !0 });
    const l = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function f() {
      s.value?.hide(), i("create");
    }
    function v(M) {
      s.value?.hide(), i("copy", M);
    }
    function c(M) {
      a.tabs.some((_) => _.value === M) && i("tab", M);
    }
    function w(M, _) {
      if (!a.tabs.length) return;
      let T = -1;
      if (M.key === "ArrowRight" ? T = (_ + 1) % a.tabs.length : M.key === "ArrowLeft" ? T = (_ - 1 + a.tabs.length) % a.tabs.length : M.key === "Home" ? T = 0 : M.key === "End" && (T = a.tabs.length - 1), T < 0) return;
      M.preventDefault(), c(a.tabs[T].value), M.currentTarget?.parentElement?.querySelectorAll('[role="tab"]')?.[T]?.focus();
    }
    return (M, _) => (m(), R("div", Lo, [
      te("header", Eo, [
        te("div", Fo, [
          U(r(je), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        te("div", zo, [
          _[6] || (_[6] = te("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          U(r(Wt), {
            ref_key: "picker",
            ref: s,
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
            "onUpdate:modelValue": _[3] || (_[3] = (T) => typeof T == "string" && i("select", T))
          }, {
            dropdownicon: Ve(() => [
              U(r(je), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Ve(() => [
              te("div", Vo, [
                e.pageError ? (m(), R("small", jo, he(e.pageError), 1)) : H("", !0),
                e.hasMore ? (m(), X(r(Fe), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: _[0] || (_[0] = pt((T) => i("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : H("", !0),
                U(r(Fe), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: pt(f, ["stop"])
                }, {
                  icon: Ve(() => [
                    U(r(je), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (m(), X(r(Fe), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: _[1] || (_[1] = pt((T) => v("board"), ["stop"]))
                }, {
                  icon: Ve(() => [
                    U(r(je), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : H("", !0),
                e.issueOpen ? (m(), X(r(Fe), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy " + r(n).one + " link",
                  onClick: _[2] || (_[2] = pt((T) => v("issue"), ["stop"]))
                }, {
                  icon: Ve(() => [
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
          e.summary ? (m(), R("p", {
            key: 0,
            class: "kx-head-sub",
            title: e.summary
          }, he(e.summary), 9, No)) : H("", !0)
        ]),
        e.active || e.refreshing ? (m(), R("div", Wo, [
          (m(!0), R(Re, null, Ue(a.tabs, (T, D) => (m(), R("button", {
            key: T.value,
            type: "button",
            role: "tab",
            class: Ye(["kanban-tab", { active: e.tab === T.value }]),
            "aria-selected": e.tab === T.value,
            "aria-controls": e.panel,
            tabindex: e.tab === T.value ? 0 : -1,
            onClick: (P) => c(T.value),
            onKeydown: (P) => w(P, D)
          }, he(T.label), 43, Do))), 128))
        ])) : H("", !0),
        te("div", Ko, [
          e.active && e.tab === "board" ? (m(), X(r(Fe), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: _[4] || (_[4] = (T) => i("density"))
          }, {
            icon: Ve(({ class: T }) => [
              U(r(je), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: Ye(T),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : H("", !0),
          At(M.$slots, "open-key"),
          At(M.$slots, "filters"),
          e.active ? (m(), X(r(Fe), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: o.value,
            disabled: e.refreshing,
            onClick: _[5] || (_[5] = (T) => i("refresh"))
          }, {
            icon: Ve(({ class: T }) => [
              U(r(je), {
                icon: "tabler:refresh",
                class: Ye(T),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : H("", !0),
          te("div", Uo, [
            At(M.$slots, "create-issue")
          ])
        ])
      ])
    ]));
  }
});
function Jo(e, t) {
  const n = e.trim().toUpperCase();
  return /^\d+$/.test(n) ? t && t + "-" + n : /^[A-Z][A-Z0-9]*-\d+$/.test(n) ? n : void 0;
}
const Go = ["aria-label"], Yo = ["id"], Xo = /* @__PURE__ */ De({
  __name: "OpenByKey",
  props: {
    prefix: {},
    resolve: { type: Function }
  },
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = _t(), a = e, i = t, s = Nt(), o = W(""), l = W(""), f = W(!1), v = K(() => (a.prefix ?? "ABC") + "-12");
    ne(o, () => {
      l.value = "";
    });
    async function c() {
      if (f.value || !o.value.trim()) return;
      const w = Jo(o.value, a.prefix);
      if (!w) {
        l.value = "Type a key such as " + v.value + ".";
        return;
      }
      f.value = !0;
      try {
        i("open", await a.resolve(w)), o.value = "";
      } catch (M) {
        l.value = ft(M) ? "There is no " + w + " on this board." : it(M).message;
      } finally {
        f.value = !1;
      }
    }
    return (w, M) => (m(), R("form", {
      class: "kanban-open-key",
      role: "search",
      style: bt({ "--kanban-key-length": v.value.length }),
      "aria-label": "Open " + r(n).a + " by its key",
      onSubmit: pt(c, ["prevent"])
    }, [
      U(r(je), {
        icon: "tabler:hash",
        "aria-hidden": "true"
      }),
      U(r(xa), {
        modelValue: o.value,
        "onUpdate:modelValue": M[0] || (M[0] = (_) => o.value = _),
        placeholder: v.value,
        "aria-label": r(n).One + " key",
        title: "Open " + r(n).a + " by its key",
        autocomplete: "off",
        spellcheck: "false",
        invalid: !!l.value,
        readonly: f.value,
        "aria-describedby": l.value ? r(s) : void 0,
        onKeydown: M[1] || (M[1] = ya((_) => o.value = "", ["esc"]))
      }, null, 8, ["modelValue", "placeholder", "aria-label", "title", "invalid", "readonly", "aria-describedby"]),
      l.value ? (m(), R("small", {
        key: 0,
        id: r(s),
        role: "alert"
      }, he(l.value), 9, Yo)) : H("", !0)
    ], 44, Go));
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
    return this.pending ? this.pending : this.hasMore ? (this.pending = this.page(this.next).then(({ boards: t, next: n }) => {
      if (n !== void 0 && this.cursors.has(n)) throw new Error("Work returned a repeated board page. Try again.");
      for (const a of t)
        a.access.read ? this.rows.set(a.board_id, a) : this.rows.delete(a.board_id);
      n !== void 0 && this.cursors.add(n), this.next = n, this.started = !0;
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
const ra = ["board", "backlog"], Zo = /* @__PURE__ */ new Set([...ra, "issue"]);
function qt(e) {
  return e.target.slice(6);
}
function la(e, t) {
  if (!t) return [];
  const n = new Set(e?.plugins?.filter((a) => a.active).map((a) => a.plugin));
  return cn(e?.extensions, t).filter((a) => a.slot === "board_panel" && n.has(a.plugin) && !Zo.has(qt(a)) && !en(qt(a)));
}
function Gt(e, t, n = []) {
  return [...ra, ...n.map((a) => Ft(a)), ...la(e, t).map(qt)];
}
const Qo = 3;
function es(e, t, n, a) {
  let i = new Jt(t.boards), s, o;
  const l = Rt(), f = de([]), v = de(), c = de(), w = de(), M = de(), _ = W(!1), T = de(), D = W(!1), P = W(!1), O = de(), S = W(!0), E = de([]), Ce = W(!1), re = de(), le = K(() => Gt(c.value, v.value?.access, E.value)), ae = /* @__PURE__ */ new Map();
  function Oe() {
    const y = v.value?.board_id;
    if (!(!y || !c.value))
      for (ae.delete(y), ae.set(y, { board: v.value, schema: c.value, readView: w.value }); ae.size > Qo; ) ae.delete(ae.keys().next().value);
  }
  function qe() {
    f.value = i.boards, S.value = i.hasMore;
  }
  function _e(y) {
    o !== y && (s?.(), o = y, s = y ? a(y, () => Be(!0, y), () => Se(y)) : void 0);
  }
  function Se(y) {
    v.value?.board_id === y && (l(), ae.delete(y), i.remove(y), qe(), Ie(), _.value = !1, T.value = void 0, D.value = !0);
  }
  function Ie() {
    v.value = void 0, c.value = void 0, w.value = void 0, M.value = void 0, _e();
  }
  async function Be(y = !1, F) {
    const z = e.value, ce = l();
    if (!z) {
      Ie();
      return;
    }
    const Q = F ?? z.board, u = Q !== v.value?.board_id || !v.value, b = u && !y && Q ? ae.get(Q) : void 0;
    u && (Oe(), Ie()), b && (v.value = b.board, c.value = b.schema, w.value = b.readView, _e(b.board.board_id), z.board !== b.board.board_id && n({ path: ut(On(z, b.board.board_id, Gt(b.schema, b.board.access))) })), D.value = !1, T.value = void 0, _.value = !0;
    const C = y ? new Jt(t.boards) : i;
    let L;
    const j = z.tab === "board" ? "board" : z.tab === "backlog" ? "backlog" : void 0, Z = C.resolve(Q);
    function se(ie, Me) {
      if (!u || b || !j) return;
      const $e = Me(ln(j)), Te = $e.then((ze) => {
        if (ce() && e.value?.tab === j) return si(t, j, ze);
      });
      return $e.catch(() => {
      }), Te.catch(() => {
      }), { board: ie, tab: j, view: $e, page: Te };
    }
    const we = Q ? t.schema(Q) : void 0, ve = Q && (u && !b || y) ? zt(t, Q) : void 0, xe = Q && ve ? se(Q, ve) : void 0;
    we?.catch(() => {
    });
    try {
      if (L = await Z, !ce()) return;
      if (i = C, qe(), !L) {
        Q && ae.delete(Q), Ie(), D.value = !!Q;
        return;
      }
      if (L.status && L.status !== "ready") {
        _e(), v.value = L, c.value = void 0, w.value = void 0;
        return;
      }
      const ie = we ?? t.schema(L.board_id), Me = ve ?? (u && !b || y ? zt(t, L.board_id) : w.value);
      M.value = xe ?? (Me && se(L.board_id, Me)), _e(L.board_id);
      const $e = await ie;
      if (!ce()) return;
      if (w.value = Me, v.value = L, c.value = $e, !b && (!z.board || F && z.board !== L.board_id)) {
        const Te = On(z, L.board_id, Gt($e, L.access));
        n({ path: ut(Te) });
      }
    } catch (ie) {
      if (!ce()) return;
      ft(ie) ? (Q && ae.delete(Q), Ie(), L && ie instanceof Xe && ie.status !== 401 ? i.remove(L.board_id) : i = new Jt(t.boards), qe(), D.value = !0) : T.value = ie;
    } finally {
      ce() && (_.value = !1);
    }
  }
  async function be() {
    if (P.value) return;
    const y = i;
    P.value = !0, O.value = void 0;
    try {
      await y.loadMore(), i === y && qe();
    } catch (F) {
      i === y && (O.value = F);
    } finally {
      P.value = !1;
    }
  }
  const pe = Rt();
  ne(w, async (y) => {
    const F = pe();
    if (E.value = [], Ce.value = !1, re.value = void 0, !!y)
      try {
        const z = await y.shared();
        F() && (E.value = z);
      } catch (z) {
        F() && (re.value = z);
      } finally {
        F() && (Ce.value = !0);
      }
  }), ne([() => e.value?.board, () => !!e.value], ([y, F]) => {
    (!F || !v.value || y !== v.value.board_id) && Be();
  }, { immediate: !0 }), ot(() => {
    l(), s?.();
  });
  function ye(y) {
    !v.value || !le.value.includes(y) || n({ path: ut({ board: v.value.board_id, tab: y }) });
  }
  function N(y, F = v.value?.board_id) {
    F && e.value && n({ path: Pn(F, y) });
  }
  let oe;
  ne(e, (y, F) => {
    oe = F;
  }, { flush: "sync" });
  function Ne() {
    const y = e.value;
    if (!y?.issue) return;
    const F = Po(y);
    n(oe && !oe.issue && ut(oe) === F.path ? F : { path: F.path });
  }
  function Je() {
    const y = v.value, F = e.value;
    if (!y || !F) return;
    const z = { ...F, board: y.board_id };
    return {
      board: `${qn}/${ut({ ...z, issue: void 0 })}`,
      issue: z.issue ? `${qn}/${Pn(y.board_id, z.issue)}` : void 0
    };
  }
  return {
    boards: f,
    board: v,
    schema: c,
    firstView: M,
    readView: w,
    sharedViews: E,
    sharedLoaded: Ce,
    sharedError: re,
    allowedTabs: le,
    loading: _,
    error: T,
    missing: D,
    paging: P,
    pagingError: O,
    hasMore: S,
    refresh: Be,
    loadMore: be,
    openTab: ye,
    openIssue: N,
    closeIssue: Ne,
    links: Je,
    select: (y) => y !== v.value?.board_id ? Be(!1, y) : void 0,
    created: (y) => Be(!0, y)
  };
}
const ts = ["data-issue-full", "data-issue-open"], ns = ["inert"], as = ["id", "aria-label"], is = {
  key: 0,
  class: "kanban-copy-status",
  role: "status"
}, os = {
  key: 1,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, ss = {
  key: 2,
  class: "kanban-notice",
  role: "status"
}, rs = {
  key: 4,
  class: "kanban-views"
}, ls = {
  key: 5,
  class: "kanban-notice",
  role: "status"
}, cs = {
  key: 0,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, us = {
  key: 1,
  class: "kanban-notice",
  role: "status"
}, ds = {
  key: 0,
  class: "kanban-visually-hidden",
  role: "status"
}, fs = /* @__PURE__ */ De({
  __name: "KanbanPage",
  setup(e) {
    const t = ht(() => import("./CreateIssue-FyQ2jnzG.js")), n = ht(() => import("./FieldControl-BKDnuLrm.js")), a = () => import("./IssueDrawer-BY3F0Mga.js"), i = ht(a), s = ht(() => import("./NewBoardDialog-DUGhQ8SC.js")), o = ca(), l = Nt(), f = ua(), v = W(), c = K((g) => {
      const $ = An(v.value ?? o.value.route, g);
      return $?.board === g?.board && $?.tab === g?.tab && $?.issue === g?.issue ? g : $;
    });
    ne(() => o.value.route, () => {
      v.value = void 0;
    }, { flush: "sync" });
    function w(g) {
      const $ = An(g.path, c.value);
      $?.board && ($.board === c.value?.board || $.board === N.value?.board_id) && (v.value = g.path), f("navigate", g);
    }
    const M = Ia((g) => Vn.request(g)), _ = W(!1), T = W(!1), D = W(!1), P = W(), O = W(""), S = W(!1), E = W(!1), Ce = W(), re = W(), le = W(), ae = W(), Oe = W(), qe = W(), _e = K(() => {
      const g = qe.value?.openedItem;
      return g?.id === c.value?.issue ? g?.state : void 0;
    }), Se = W(), Ie = de(), Be = K(() => Ie.value?.item === c.value?.issue ? Ie.value?.plan : void 0);
    let be;
    const pe = es(c, M, w, (g, $, V) => {
      const Y = Kn(async (me) => {
        if (me.revalidate && (await $(), await Qe()), be !== Y || !Z.value) return;
        const Ze = Math.max(
          Se.value ?? 0,
          me.minSeq ?? 0,
          me.revalidate ? oe.value?.as_of ?? 0 : 0
        ) || void 0;
        me.revalidate && Se.value === Ze && qe.value?.refresh(Ze), Se.value = Ze, await Oe.value?.refresh({ ...me, minSeq: Ze });
      });
      be = Y;
      const Ae = Un(g, Y, V);
      return () => {
        Ae(), Y.stop(), be === Y && (be = void 0, Se.value = void 0, Ie.value = void 0);
      };
    }), { boards: ye, board: N, schema: oe, firstView: Ne, readView: Je, sharedViews: y, sharedLoaded: F, sharedError: z, allowedTabs: ce, loading: Q, error: u, missing: b, hasMore: C, paging: L, pagingError: j } = pe, Z = K(() => !!c.value && N.value?.board_id === c.value.board && !!oe.value), se = K(() => y.value.find((g) => Ft(g) === c.value?.tab)), we = K(() => c.value && !ce.value.includes(c.value.tab) && !(en(c.value.tab) && !F.value) ? c.value.tab : void 0), ve = K(() => c.value?.tab === "board" || c.value?.tab === "backlog" || !!se.value), xe = W(), ie = K(() => Z.value && (c.value?.issue || xe.value === N.value?.board_id) ? N.value?.board_id : void 0), Me = de(), $e = K(() => Me.value?.board === c.value?.board && Me.value?.item.id === c.value?.issue ? Me.value : void 0);
    let Te, ze;
    function k() {
      clearTimeout(ze), ze = void 0;
    }
    function x(g) {
      if (k(), c.value?.issue) return;
      const $ = N.value?.board_id;
      a().catch(() => {
      }), ze = setTimeout(() => A(g, $), 80);
    }
    ot(k), ne(() => c.value?.tab, k);
    function A(g, $ = N.value?.board_id, V) {
      if (!$ || $ !== N.value?.board_id) return;
      const Y = N.value.access.write;
      if (!V && Te?.board === $ && Te.issue === g && Te.writable === Y && Te.sequence === Se.value) return;
      const Ae = Fa(M, $, g, Y, Se.value, V), me = { board: $, issue: g, writable: Y, sequence: Se.value, result: Ae };
      Te = me, Ae.catch(() => {
        Te === me && (Te = void 0);
      });
    }
    function G(g, $, V, Y) {
      const Ae = Te;
      if (Ae?.board === g && Ae.issue === $ && Ae.writable === V && Ae.sequence === Y)
        return Ae.result;
    }
    function ge(g, $) {
      k(), A(g, $), pe.openIssue(g, $);
    }
    function Ke(g, $) {
      N.value && (Me.value = { board: N.value.board_id, item: g, assignee: $ }), ge(g.id);
    }
    ne([ie, () => c.value?.issue], ([g, $]) => {
      g && $ ? A($, g) : (k(), Me.value = void 0);
    }, { flush: "sync" }), ne(() => N.value?.board_id, () => {
      Te = void 0;
    }), ne(() => Z.value && N.value?.board_id, (g, $, V) => {
      if (!g) return;
      const Y = le.value?.ownerDocument.defaultView;
      if (!Y?.requestIdleCallback) return;
      let Ae = 0, me = !0;
      const Ze = Y.requestAnimationFrame(() => {
        Ae = Y.requestIdleCallback(() => {
          a().then(() => {
            me && (xe.value = g);
          }, () => {
          });
        }, { timeout: 600 });
      });
      V(() => {
        me = !1, Y.cancelAnimationFrame(Ze), Y.cancelIdleCallback(Ae);
      });
    });
    const We = /* @__PURE__ */ new Map();
    ne(() => N.value?.board_id, () => We.clear());
    function et(g) {
      const $ = N.value?.board_id;
      if (!$) return Promise.reject(new Error("No board is open."));
      let V = We.get(g);
      return V || (V = M.boardRead($, "get", { item: { key: g } }).then((Y) => Y.item.id), V.catch(() => We.delete(g)), We.set(g, V)), V;
    }
    const Ge = K(() => Ha(oe.value ? Et(oe.value).itemTypes : []));
    Ja(() => Ge.value), Ea({ board: K(() => N.value?.board_id), schema: oe, resolve: et });
    const st = K(() => N.value ? cn(oe.value?.extensions, N.value.access) : []), tt = K(() => la(oe.value, N.value?.access)), nt = K(() => tt.value.find((g) => qt(g) === c.value?.tab)), kt = { board: "Board", backlog: "Backlog" }, ke = K(() => ce.value.map((g) => ({
      value: g,
      label: kt[g] ?? y.value.find(($) => Ft($) === g)?.title ?? tt.value.find(($) => qt($) === g)?.title ?? g
    })));
    ne(c, () => {
      E.value = !1, O.value = "";
    }), ne(() => c.value?.issue, (g) => {
      g !== Ie.value?.item && (Ie.value = void 0);
    });
    let ue;
    ne(() => c.value?.issue, (g, $) => {
      if (g && !$) {
        const V = le.value?.getRootNode();
        let Y = V instanceof ShadowRoot || V instanceof Document ? V.activeElement : void 0;
        if (Y && le.value?.contains(Y)) {
          for (; Y.shadowRoot?.activeElement; ) Y = Y.shadowRoot.activeElement;
          Y instanceof HTMLElement && (ue = Y);
        }
      } else if (!g) {
        const V = ue;
        ue = void 0, Qe(() => {
          V?.isConnected && V.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), ne(() => N.value?.board_id, () => {
      D.value = !1, P.value = void 0;
    });
    let Pe = !1;
    Bn(() => {
      Pe && (be ? d(void 0, !0) : pe.refresh(!0)), Pe = !0;
    });
    function d(g, $ = !1, V) {
      be?.invalidate(g, $, V);
    }
    function p() {
      be ? d(void 0, !0) : pe.refresh(!0);
    }
    function h(g) {
      ft(g) && d(void 0, !0);
    }
    function q({ detail: g, plan: $ }) {
      Ie.value = { item: g.item.id, plan: $ }, Ke(g.item);
    }
    function I(g) {
      const { id: $, key: V, type: Y, state: Ae, version: me } = g;
      return { id: $, key: V, type: Y, state: Ae, version: me, values: { title: Ta(g) } };
    }
    function B(g, $, V) {
      d($, !1, V), A(g, N.value?.board_id, V), ge(g);
    }
    function J() {
      P.value = N.value?.board_id, D.value = !0;
    }
    function ee() {
      T.value = !0, _.value = !0;
    }
    async function fe(g) {
      const $ = pe.links()?.[g];
      if ($)
        try {
          await navigator.clipboard.writeText(new URL($, document.baseURI).href), O.value = g === "board" ? "Board link copied." : Ge.value.One + " link copied.";
        } catch {
          O.value = "Could not copy the link.";
        }
    }
    return (g, $) => (m(), R("section", {
      ref_key: "surface",
      ref: Ce,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": E.value,
      "data-issue-open": !!(qe.value && c.value?.issue)
    }, [
      U(Ho, {
        boards: r(ye),
        active: r(N),
        summary: Oe.value?.boardSummary,
        tab: c.value?.tab,
        tabs: ke.value,
        panel: r(l),
        "has-more": r(C),
        paging: r(L),
        "page-error": r(j) ? r(it)(r(j)).message : void 0,
        "issue-open": !!c.value?.issue,
        compact: S.value,
        refreshing: r(Q),
        onSelect: r(pe).select,
        onLoadMore: r(pe).loadMore,
        onCreate: ee,
        onCopy: fe,
        onTab: r(pe).openTab,
        onDensity: $[1] || ($[1] = (V) => S.value = !S.value),
        onRefresh: p
      }, Ln({ _: 2 }, [
        Z.value && r(N) ? {
          name: "open-key",
          fn: Ve(() => [
            (m(), X(Xo, {
              key: r(N).board_id,
              prefix: r(oe)?.key_prefix ?? r(N).key_prefix,
              resolve: et,
              onOpen: ge
            }, null, 8, ["prefix"]))
          ]),
          key: "0"
        } : void 0,
        Z.value && ve.value ? {
          name: "filters",
          fn: Ve(() => [
            te("div", {
              ref_key: "filterHost",
              ref: ae,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "1"
        } : void 0,
        Z.value && r(N) && r(oe) && r(N).access.write ? {
          name: "create-issue",
          fn: Ve(() => [
            U(r(Fe), {
              type: "button",
              label: "Create " + Ge.value.one,
              onClick: J
            }, {
              icon: Ve(({ class: V }) => [
                U(r(je), {
                  icon: "tabler:plus",
                  class: Ye(V),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }, 8, ["label"]),
            P.value === r(N).board_id ? (m(), X(r(t), {
              visible: D.value,
              "onUpdate:visible": $[0] || ($[0] = (V) => D.value = V),
              key: r(N).board_id,
              board: r(N),
              schema: r(oe),
              work: r(M),
              onCreated: B,
              onDenied: h
            }, null, 8, ["visible", "board", "schema", "work"])) : H("", !0)
          ]),
          key: "2"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      te("div", {
        ref_key: "body",
        ref: re,
        class: "kanban-body"
      }, [
        te("div", {
          ref_key: "main",
          ref: le,
          class: "kanban-main",
          inert: E.value || void 0
        }, [
          te("div", {
            id: r(l),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": c.value?.tab ?? "Board"
          }, [
            O.value && !c.value?.issue ? (m(), R("div", is, he(O.value), 1)) : H("", !0),
            r(u) ? (m(), R("div", os, [
              U(r(je), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              te("span", null, he(r(it)(r(u)).message), 1),
              U(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: $[2] || ($[2] = (V) => r(be) ? p() : r(pe).refresh(!0))
              })
            ])) : H("", !0),
            c.value ? r(b) ? (m(), X(Lt, {
              key: 3,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "This board is no longer available in Kanban.",
              hint: "It was deleted, or it is not shared with you. Choose another board above."
            })) : !Z.value && r(Q) ? (m(), R("div", rs, [
              U(Gn, {
                variant: c.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: S.value
              }, null, 8, ["variant", "compact"])
            ])) : r(N) && !r(oe) && !r(u) ? (m(), R("div", ls, [
              $[9] || ($[9] = wt(" Work has not finished setting up this board. ", -1)),
              U(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: $[3] || ($[3] = (V) => r(pe).refresh(!0))
              })
            ])) : !r(N) && !r(u) ? (m(), X(Lt, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: ee
            })) : Z.value && c.value && r(N) && r(oe) ? (m(), R(Re, { key: 7 }, [
              (m(), X(Yt, { max: 3 }, [
                (m(), X(r(Io), {
                  ref_key: "views",
                  ref: Oe,
                  key: r(N).board_id,
                  board: r(N),
                  schema: r(oe),
                  route: c.value,
                  work: r(M),
                  "first-view": r(Ne),
                  "read-view": r(Je),
                  "shared-view": se.value,
                  sequence: Se.value,
                  "field-control": r(n),
                  "use-principal-names": r(La),
                  invalidate: d,
                  compact: S.value,
                  "filter-host": ae.value,
                  "open-issue-state": _e.value,
                  onOpenIssue: Ke,
                  onMoveForm: q,
                  onCreateIssue: J,
                  onPrefetchIssue: x,
                  onCancelPrefetch: k
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              c.value && r(en)(c.value.tab) && r(z) ? (m(), R("div", cs, [
                te("span", null, he(r(it)(r(z)).message), 1),
                U(r(Fe), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: $[4] || ($[4] = (V) => r(pe).refresh(!0))
                })
              ])) : we.value ? (m(), R("div", us, " This view is not enabled for this board. ")) : (m(), X(Yt, {
                key: r(N).board_id,
                max: 2
              }, [
                nt.value ? (m(), X(Ka, {
                  key: nt.value.id,
                  placement: nt.value,
                  board: r(N),
                  sequence: Se.value,
                  onOpen: ge,
                  onChanged: d
                }, null, 8, ["placement", "board", "sequence"])) : H("", !0)
              ], 1024))
            ], 64)) : H("", !0) : (m(), R("div", ss, "This Kanban link is not valid."))
          ], 8, as)
        ], 8, ns),
        c.value?.issue ? (m(), R("div", ds, he(O.value), 1)) : H("", !0),
        Z.value && c.value && r(N) && r(oe) ? (m(), R(Re, { key: 1 }, [
          ie.value ? (m(), X(r(i), {
            ref_key: "drawer",
            ref: qe,
            key: ie.value,
            board: r(N),
            schema: r(oe),
            work: r(M),
            surface: re.value,
            "initial-issue": G,
            issue: c.value.issue,
            "summary-item": $e.value?.item,
            "summary-assignee": $e.value?.assignee,
            sequence: Se.value,
            "planned-move": Be.value,
            "full-page": E.value,
            "copy-status": O.value,
            onClose: r(pe).closeIssue,
            onOpen: ge,
            onChanged: d,
            onDenied: h,
            onCopy: $[5] || ($[5] = (V) => fe("issue")),
            onMoveFinished: $[6] || ($[6] = (V) => Ie.value = void 0),
            onFullPage: $[7] || ($[7] = (V) => E.value = V)
          }, {
            extensions: Ve(({ issue: V }) => [
              U(r(To), {
                board: r(N).board_id,
                item: I(V),
                placements: st.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : H("", !0)
        ], 64)) : H("", !0)
      ], 512),
      U(Bo),
      T.value ? (m(), X(r(s), {
        key: 0,
        visible: _.value,
        "onUpdate:visible": $[8] || ($[8] = (V) => _.value = V),
        work: r(M),
        onCreated: r(pe).created
      }, null, 8, ["visible", "work", "onCreated"])) : H("", !0)
    ], 8, ts));
  }
}), vs = { rootComponent: fs, plugins: [da] }, Us = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: vs
}, Symbol.toStringTag, { value: "Module" }));
export {
  _s as A,
  Ps as B,
  Os as C,
  Ii as D,
  Gn as E,
  sn as F,
  Fa as G,
  Bs as H,
  As as I,
  Rt as J,
  Vs as K,
  js as L,
  Ms as M,
  Ca as N,
  $s as O,
  it as P,
  ri as Q,
  Ks as R,
  Us as S,
  Xe as W,
  ki as _,
  Cs as a,
  Oa as b,
  Rs as c,
  Es as d,
  zs as e,
  Ra as f,
  Fs as g,
  Ds as h,
  Is as i,
  Ba as j,
  $i as k,
  Ns as l,
  La as m,
  Ls as n,
  qn as o,
  Xt as p,
  Ws as q,
  Ts as r,
  Pn as s,
  Ta as t,
  _t as u,
  qs as v,
  yt as w,
  ft as x,
  Vt as y,
  Zt as z
};
