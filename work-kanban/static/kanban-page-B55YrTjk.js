import { u as An, a as la, b as ua, P as ca } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as Ne, openBlock as m, createElementBlock as _, createElementVNode as te, normalizeClass as Qe, createVNode as U, unref as r, toDisplayString as pe, renderSlot as Pt, createTextVNode as dt, createCommentVNode as K, createBlock as G, createSlots as Bn, withCtx as Pe, shallowRef as de, ref as N, onScopeDispose as ot, shallowReactive as da, watch as ne, inject as Ln, provide as En, resolveDynamicComponent as Fn, computed as D, Fragment as _e, renderList as Ke, onErrorCaptured as fa, mergeProps as zn, h as dn, nextTick as Ze, useId as jt, onMounted as va, Teleport as an, normalizeStyle as bt, isMemoSame as ma, withDirectives as gt, vShow as Ot, withModifiers as pt, defineAsyncComponent as ht, onDeactivated as ba, onActivated as pa, KeepAlive as Yt, withKeys as ha } from "vue";
import { api as Vn, on as fn, loadByTagName as jn } from "@wippy-fe/proxy";
import { Icon as je } from "@iconify/vue";
import ze from "primevue/button";
import Nt from "primevue/select";
import mt from "primevue/skeleton";
import ga from "primevue/menu";
import ya from "primevue/popover";
import wa from "primevue/tab";
import ka from "primevue/tablist";
import xa from "primevue/tabs";
import Sa from "primevue/inputtext";
const $a = ["role"], Ma = { class: "kx-empty-title" }, Ca = {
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
    return (t, n) => (m(), _("div", {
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
      te("div", Ma, pe(e.title), 1),
      e.hint || t.$slots.hint ? (m(), _("p", Ca, [
        Pt(t.$slots, "hint", {}, () => [
          dt(pe(e.hint), 1)
        ])
      ])) : K("", !0),
      e.cta ? (m(), G(r(ze), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, Bn({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Pe(({ class: a }) => [
            U(r(je), {
              icon: e.ctaIcon,
              class: Qe(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : K("", !0)
    ], 8, $a));
  }
}), xt = "/api/v1/work", Is = "kickside.work.kanban:pack", Ia = "kickside.work.kanban:board_app";
class Ye extends Error {
  constructor(t, n) {
    super(n === 403 ? "You do not have access to do that." : n === 404 ? "That is no longer available." : n ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again."), this.status = n, this.name = "WorkError", this.code = t?.code ?? t?.details?.code ?? t?.kind, this.retryable = t?.retryable ?? t?.details?.retryable ?? (n === void 0 || n >= 500);
  }
  code;
  retryable;
}
function ft(e) {
  return e instanceof Ye && [401, 403, 404].includes(e.status ?? 0);
}
function Ts(e, t, n, a) {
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
function Ta(e) {
  async function t(a, i, s) {
    let o;
    try {
      o = await e(s === void 0 ? { method: a, url: i } : { method: a, url: i, data: s });
    } catch (f) {
      const v = f?.response;
      throw new Ye(v?.data, v?.status);
    }
    const c = o.data;
    if (c?.success !== !0 || c.data === void 0) throw new Ye(c, 200);
    return c.data;
  }
  function n(a, i, s = {}) {
    return t("post", `${xt}/boards/${encodeURIComponent(a)}/${i}`, s);
  }
  return {
    boards(a) {
      const i = `ui_app=${encodeURIComponent(Ia)}&include_counts=false&limit=50`, s = a === void 0 ? "" : "&after=" + encodeURIComponent(a);
      return t("get", `${xt}/boards?${i}${s}`);
    },
    packs: () => t("get", `${xt}/packs`),
    createBoard: (a) => t("post", `${xt}/boards`, a),
    schema: (a) => n(a, "get_schema", { include_extensions: !0 }),
    boardRead: n,
    runView: (a, i) => t("post", `${xt}/views/${encodeURIComponent(a)}/run`, i)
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
  const t = e instanceof Ye ? e.code : void 0, n = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
  return {
    message: (n && Object.hasOwn(vn, n) ? vn[n] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: n
  };
}
function Tt() {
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
function _s(e, t, n) {
  const a = de([]), i = de(), s = de(), o = N(!1), c = N(!1), f = N(!1), v = Tt();
  let l = !1;
  function h() {
    v(), a.value = [], i.value = void 0, s.value = void 0, o.value = !1, c.value = !1, f.value = !1;
  }
  async function $(O = !1) {
    const W = O ? i.value : void 0;
    if (O && (f.value || W === void 0)) return;
    const H = v();
    l = O, f.value = !0, s.value = void 0;
    try {
      const A = await e(W);
      if (!H()) return;
      const R = new Map((O ? a.value : []).map((S) => [t(S), S]));
      for (const S of yt(A.rows)) R.set(t(S), S);
      a.value = Array.from(R.values()), i.value = A.after, c.value = A.incomplete === !0, o.value = !0;
    } catch (A) {
      if (!H()) return;
      ft(A) && (a.value = [], i.value = void 0, o.value = !1, c.value = !1, n?.(A)), s.value = A;
    } finally {
      H() && (f.value = !1);
    }
  }
  return ot(h), { rows: a, after: i, error: s, pending: f, loaded: o, incomplete: c, reset: h, load: $, retry: () => $(l) };
}
const qs = 20, Rs = ["description", "acceptance_criteria"], Nn = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function Ps(e) {
  return e.compiled;
}
function _a(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function Os(e, t) {
  const n = e.processes.find((i) => i.id === e.item_types.find((s) => s.id === t.type)?.process), a = (i) => n?.states.find((s) => s.id === i)?.name ?? i.replaceAll("_", " ");
  return typeof t.state == "string" ? a(t.state) : Object.values(t.state).map(a).join(", ");
}
function qa(e, t, n = []) {
  const a = new Map(e.fields.map((s) => [s.code, s])), i = /* @__PURE__ */ new Set([...n, ...Nn, ...t?.fields ?? []]);
  return Array.from(i).flatMap((s) => {
    const o = a.get(s);
    return o && t?.fields.includes(s) ? [o] : [];
  });
}
function As(e, t) {
  const n = e.item_types.find((s) => s.id === t.type), i = e.processes.find((s) => s.id === n?.process)?.states.find((s) => s.id === t.state)?.require;
  return qa(e, n, i).filter((s) => Object.hasOwn(t.value_states, s.code));
}
function Bs(e) {
  return Nn.includes(e.code);
}
function Xt(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function Ls(e, t, n, a) {
  const i = t.access.write && yt(t.transitions).find((v) => v.id === n && v.region === a);
  if (!i) return;
  const s = e.item_types.find((v) => v.id === t.item.type), c = e.processes.find((v) => v.id === s?.process)?.states.find((v) => v.id === i.to), f = new Set([...yt(i.require), ...c?.require ?? []].filter((v) => !Xt(t.item.values[v])));
  return e.fields.filter((v) => f.has(v.code) && t.field_edit?.[v.code] !== "field_denied" && (t.field_edit?.[v.code] === "editable" || v.transition_only));
}
function Ra(e, t, n = []) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const a = e.when;
  if (a?.rel === "blocks" && a.dir === "inward" && a.where?.field === "category" && a.where.op === "nin" && a.where.value?.length === 2 && a.where.value.includes("completed") && a.where.value.includes("canceled")) {
    if (a.q === "some") return "Nothing blocks this yet.";
    if (a.q === "none") return n.length ? "Still blocked by " + n.join(", ") + "." : "Resolve or remove what blocks this first.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function Es(e, t, n = []) {
  if (!t.access.write) return [];
  const { type: a, state: i } = t.item, s = e.processes.find((h) => h.id === e.item_types.find(($) => $.id === a)?.process), o = yt(s?.transitions), c = yt(t.transitions).filter((h) => !o.some(($) => $.id === h.id && $.preparer)), f = c.map((h) => ({ edge: h }));
  if (!s) return f;
  const v = new Set(s.states.flatMap(({ run: h }) => [h?.on_pass, h?.on_fail, h?.on_cancel, h?.on_exhausted])), l = typeof i == "string" ? [[void 0, i]] : Object.entries(i);
  for (const [h, $] of l) {
    const O = s.states.find((W) => W.id === $)?.kind;
    for (const W of o) {
      if (W.preparer || W.people === !1 || W.people !== !0 && (W.auto || v.has(W.id)) || !W.any && !yt(W.from).includes($) || c.some((R) => R.id === W.id && R.region === h)) continue;
      const A = O !== "gate" && O !== "parallel" && W.when?.rel === "blocks" && W.when.dir === "inward" && W.when.q === "some";
      f.push({ edge: { ...W, region: h }, reason: Ra(W, O, n), ...A ? { needsBlocker: A } : {} });
    }
  }
  return f;
}
function Fs(e, t, n) {
  const a = {}, i = [];
  for (const s of n) {
    const o = t[s];
    JSON.stringify(o) !== JSON.stringify(e[s]) && (Xt(o) ? a[s] = o : Xt(e[s]) && i.push(s));
  }
  return { ...Object.keys(a).length ? { values: a } : {}, ...i.length ? { clear: i } : {} };
}
function zs(e, t, n) {
  return n.filter((a) => !a.kind.startsWith("comment") && !(a.field && a.seq === t.created_seq)).map((a) => a.kind === "state" ? { entry: { ...a, before: mn(a.before), after: mn(a.after) }, field: Pa(e) } : { entry: a, field: a.field ? e.fields.find((i) => i.code === a.field) : void 0 });
}
function Pa(e) {
  return { code: "state", title: "Status", form: "enum", options: [...new Map(e.processes.flatMap((n) => n.states).map((n) => [n.id, n.name]))].map(([n, a]) => ({ id: n, label: a })) };
}
function mn(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? Object.values(e) : e;
}
class Wn extends Ye {
  constructor(t, n) {
    super({ code: t?.code ?? n, retryable: !1 }, 200), this.finding = t;
  }
}
function Oa(e) {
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
function Aa(e, t) {
  const n = it(e), a = n.code, i = e instanceof Wn && t?.fields.find((c) => c.code === e.finding?.field), s = a !== void 0 && Object.hasOwn(bn, a), o = s ? bn[a] : n.message;
  return { code: s ? void 0 : a, message: i ? `${i.title}. ${o}` : o };
}
const Vs = {
  overlayStyle: { width: "min(24rem, calc(100vw - 2rem))" }
}, js = { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" };
function Ns(e, t, n) {
  return e.pending.value ? t : e.error.value ? Aa(e.error.value).message : n;
}
class Ws {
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
      throw a instanceof Ye && a.retryable || (this.pending = void 0), a;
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
  const t = da(/* @__PURE__ */ new Map()), n = (i) => i.type + ":" + i.id, a = /* @__PURE__ */ new Set();
  return ne(e, async (i) => {
    const s = /* @__PURE__ */ new Map();
    for (const c of i.flatMap((f) => Array.isArray(f) ? f : [f])) {
      const f = pn(c);
      f && !t.has(n(f)) && !a.has(n(f)) && s.set(n(f), f);
    }
    const o = Array.from(s.keys());
    for (const c of o) a.add(c);
    for (let c = 0; c < o.length; c += 50) {
      const f = o.slice(c, c + 50);
      try {
        const { data: v } = await Vn.post("/api/v1/principals/resolve", { refs: f.map((l) => s.get(l)) });
        if (!v?.success || !Array.isArray(v.principals)) continue;
        for (const l of v.principals)
          f.includes(n(l)) && l.label && l.label !== l.id && t.set(n(l), l.label);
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
  En(Dn, e);
}
function Ds() {
  const e = Ln(Dn);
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
function Us(e, t, n) {
  return e.boardRead(t, "get", { item: { key: n } });
}
async function Ks(e, t, n) {
  return za(await e.boardRead(t, "query", n));
}
function za(e) {
  if (e.reindexing || e.incomplete) throw new Ye({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function Hs(e, t, n) {
  return e.boardRead(t, "apply", { ...n, mode: "atomic" }).then(Oa);
}
function Un(e) {
  let t, n, a = !1, i = !1, s = !1, o = !1, c = -1 / 0, f;
  function v() {
    o || s || !i || f !== void 0 || (f = setTimeout(async () => {
      f = void 0, i = !1, s = !0, c = Date.now();
      const $ = { minSeq: t, revalidate: a, ...n ? { token: n.value } : {} };
      n = void 0, a = !1;
      try {
        await e($);
      } finally {
        s = !1, v();
      }
    }, n ? 0 : Math.max(0, 1e3 - (Date.now() - c))));
  }
  function l($, O = !1, W) {
    $ !== void 0 && (!Number.isSafeInteger($) || $ < 0) || !O && !W && $ !== void 0 && t !== void 0 && $ <= t || (W && ($ ?? 0) >= (n?.seq ?? 0) && (n = { value: W, seq: $ ?? 0 }, clearTimeout(f), f = void 0), a ||= O, $ !== void 0 && (t = Math.max(t ?? 0, $)), i = !0, v());
  }
  function h() {
    o = !0, clearTimeout(f);
  }
  return { invalidate: l, stop: h };
}
function St(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Va(e, t) {
  return e;
}
function ja(e, t, n) {
  if (t !== void 0 && !t) return null;
  const a = St(e) ? e : {}, i = [
    a,
    St(a.data) ? a.data : null,
    St(a.payload) ? a.payload : null,
    St(a.detail) ? a.detail : null
  ].filter(Boolean);
  for (const s of i) {
    if (s.event !== "component.meta.changed" && s.event !== "component.deleting" && s.event !== "component.deleted") continue;
    const o = String(s.component_id || ""), c = String(a.topic || s.topic || "");
    if (t === void 0) {
      if (!o && (!c.startsWith("component.") || c === "component.")) continue;
    } else if (o && o !== t || !o && c !== `component.${t}`) continue;
    const f = o || t || c.slice(10);
    return s.event === "component.deleting" && typeof s.deletion_job_id == "string" && s.deletion_job_id ? { event: s.event, component_id: f, deletion_job_id: s.deletion_job_id } : s.event !== "component.meta.changed" ? { event: s.event, component_id: f } : {
      event: "component.meta.changed",
      component_id: f,
      meta: Va(St(s.meta) ? s.meta : {}),
      deleted: Array.isArray(s.deleted) ? s.deleted.map(String) : []
    };
  }
  return null;
}
function Na(e, t) {
  const n = ja(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function Kn(e, t, n) {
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
}, Ua = /* @__PURE__ */ Ne({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = N(), s = N(!1), o = N(!1);
    ne(() => n.placement.tag, async (v, l, h) => {
      let $ = !0;
      if (h(() => {
        $ = !1;
      }), i.value = void 0, o.value = !1, s.value = !!v, !!v)
        try {
          await jn(v), $ && (i.value = v);
        } catch {
          $ && (o.value = !0);
        } finally {
          $ && (s.value = !1);
        }
    }, { immediate: !0 });
    function c(v) {
      typeof v.detail?.itemId == "string" && v.detail.itemId && a("open", v.detail.itemId);
    }
    function f(v) {
      const l = v.detail?.seq;
      a("changed", typeof l == "number" && Number.isSafeInteger(l) && l >= 0 ? l : void 0);
    }
    return (v, l) => i.value && !o.value ? (m(), G(Fn(i.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: c,
      onBoardChanged: f,
      onError: l[0] || (l[0] = (h) => o.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : s.value ? (m(), _("p", Wa, "Loading " + pe(e.placement.title) + "…", 1)) : (m(), _("p", Da, pe(e.placement.title) + " is temporarily unavailable.", 1));
  }
});
function Ka(e) {
  return /[^aeiou]y$/i.test(e) ? e.slice(0, -1) + "ies" : e + (/(s|x|z|ch|sh)$/i.test(e) ? "es" : "s");
}
function Hn(e) {
  const t = /^.[A-Z]/.test(e) ? e : e[0].toLowerCase() + e.slice(1);
  return { one: t, many: Ka(t), One: e, a: (/^[aeiou]/i.test(t) ? "an " : "a ") + t };
}
const on = Hn("Issue");
function Ha(e) {
  const t = e.filter((n) => !n.plugin);
  return t.length === 1 && t[0].title ? Hn(t[0].title) : on;
}
const Jn = Symbol("kanban-noun");
function Ja(e) {
  En(Jn, D(() => e() ?? on));
}
function qt() {
  return Ln(Jn, () => D(() => on), !0);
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
}, Gn = /* @__PURE__ */ Ne({
  __name: "KanbanSkeleton",
  props: {
    variant: {},
    label: {},
    compact: { type: Boolean },
    rows: { default: 5 }
  },
  setup(e) {
    return (t, n) => (m(), _("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      te("span", Ya, pe(e.label), 1),
      e.variant === "board" ? (m(), _("div", Xa, [
        (m(), _(_e, null, Ke(5, (a) => te("div", {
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
            (m(), _(_e, null, Ke(4, (i) => U(r(mt), {
              key: i,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (m(), _("div", ei, [
        U(r(mt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (m(), _(_e, null, Ke(6, (a) => U(r(mt), {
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
      ])) : (m(), _("div", ti, [
        (m(!0), _(_e, null, Ke(e.rows, (a) => (m(), G(r(mt), {
          key: a,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, Ga));
  }
});
function Dt(e) {
  return Array.isArray(e) ? e : [];
}
function ni(e) {
  const n = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((a) => a && "field" in a && a.field === "type");
  if (n && "value" in n) {
    if (n.op === "in" && Array.isArray(n.value)) return new Set(n.value);
    if (n.op === "eq") return /* @__PURE__ */ new Set([n.value]);
  }
}
function Lt(e, t) {
  const n = ni(t), a = Dt(e.compiled.item_types).filter((l) => n ? n.has(l.id) : !l.plugin), i = new Set(a.map((l) => l.process)), s = Dt(e.compiled.processes), o = /* @__PURE__ */ new Set(), c = s.filter((l) => i.has(l.id)).flatMap((l) => l.states).filter((l) => !o.has(l.id) && !!o.add(l.id)), f = Dt(e.compiled.fields), v = f.find((l) => l.code === "priority");
  return {
    itemTypes: a,
    statuses: c,
    fields: f,
    definitions: s,
    typeLabels: Object.fromEntries(a.map((l) => [l.id, l.title])),
    statusLabels: Object.fromEntries(c.map((l) => [l.id, l.name || l.id])),
    priorityLabels: Object.fromEntries((v?.options ?? []).map((l) => [l.id, l.label ?? l.id]))
  };
}
function ai(e) {
  return ["key", "number"].includes(e.index) && e.access?.read === void 0;
}
function sn(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" || e?.category === "done" || e?.id === "done" ? "success" : e?.category === "started" ? "info" : "secondary";
}
function Js(e, t) {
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
const ii = [{ field: "rank" }], Ct = 20, Yn = 10, Xn = 25;
function rn(...e) {
  const t = e.flatMap((n) => n ? "and" in n ? n.and : [n] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function Qt(e, t) {
  const { where: n, scopes: a, order: i } = e.view, s = rn(n, ...t.map((c) => c.where)), o = [...a ?? [], ...t.flatMap((c) => c.scope ? [c.scope] : [])];
  return {
    ...s ? { where: s } : {},
    ...o.length ? { scopes: o } : {},
    order: i ?? ii
  };
}
function hn(e, t, n, a) {
  return JSON.stringify([e, t, n.view_id, n.view, a]);
}
function gn(e, t, n, a = Ct) {
  return {
    ...e,
    where: rn(e.where, { field: "state", op: "eq", value: t.state }, t.lane),
    after: t.after,
    min_seq: n,
    limit: a
  };
}
const oi = /* @__PURE__ */ new Set(["kanban_list", "kanban_table"]), Zn = "view-";
function Et(e) {
  const t = Zn + e.view_id;
  return /^[a-z][a-z0-9_-]*$/.test(t) ? t : void 0;
}
function en(e) {
  return e.startsWith(Zn);
}
function Ft(e, t) {
  const n = /* @__PURE__ */ new Map(), a = [];
  let i, s = !1, o;
  async function c() {
    const l = await e.boardRead(t, "list_views", { limit: 50, after: i });
    for (const h of Array.isArray(l.views) ? l.views : []) {
      if (!("view" in h)) continue;
      const $ = h.view?.type;
      ($ === "kanban_board" || $ === "kanban_backlog") && !n.has($) && n.set($, h), oi.has($) && !h.view.boards && Et(h) && a.push(h);
    }
    i = l.after, s = !i;
  }
  async function f() {
    o ??= c().finally(() => {
      o = void 0;
    }), await o;
  }
  async function v(l) {
    for (; !n.has(l) && !s; ) await f();
    const h = n.get(l);
    if (h) {
      if (h.view.boards || l === "kanban_board" && h.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return h;
    }
    throw new Error(l === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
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
    return e.runView(n.view_id, { limit: t === "board" ? Yn : Xn });
}
function Mt(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function ri(e, t, n, a) {
  return e.boardRead(t, "get", { item: { id: n }, include: a });
}
function zt(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const Ut = /* @__PURE__ */ new Map();
function li(e) {
  let t = Ut.get(e);
  return t || (t = jn(e).catch((n) => {
    throw Ut.delete(e), n;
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
    const n = e, a = t, i = N(), s = N(!1), o = D(() => Object.fromEntries(Object.entries(n.input).map(([c, f]) => [
      "^" + c,
      f != null && typeof f == "object" ? JSON.stringify(f) : f
    ])));
    return ne(() => n.placement.tag, async (c, f, v) => {
      let l = !0;
      if (v(() => {
        l = !1;
      }), i.value = void 0, s.value = !1, !!c)
        try {
          await li(c), l && (i.value = c);
        } catch {
          l && (s.value = !0);
        }
    }, { immediate: !0 }), fa(() => (s.value = !0, !1)), (c, f) => i.value && !s.value ? (m(), G(Fn(i.value), zn({ key: 0 }, o.value, {
      onWorkFilter: f[0] || (f[0] = (v) => a("filter", v.detail))
    }), null, 16)) : K("", !0);
  }
}), ui = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, Qn = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, ci = ["card_badge", "drawer_panel", "board_panel", "filter"], di = ["read", "write", "delete", "admin"], fi = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function lt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function at(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function vi(e) {
  return !lt(e) || !at(e.id) || !Qn.test(e.id) || !at(e.title) || !at(e.plugin) || !at(e.slot) || !ci.includes(e.slot) || !at(e.access) || !di.includes(e.access) || !Number.isSafeInteger(e.order) || !at(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!at(e.tag) || !ui.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function un(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const n = e.filter(vi).sort((s, o) => s.order - o.order || (s.id < o.id ? -1 : s.id === o.id ? 0 : 1)), a = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  return n.filter((s) => {
    const o = s.slot === "board_panel" ? s.target : s.id, c = a.get(s.slot) ?? 0;
    return !t[s.access] || i.has(o) || c >= 16 ? !1 : (i.add(o), a.set(s.slot, c + 1), !0);
  });
}
function ea(e, t) {
  const n = e.filter((a) => a.slot === "card_badge" && ta(a, t));
  return { visible: n.slice(0, 2), overflow: n.slice(2) };
}
function ta(e, t) {
  return e.target === "item" || e.target === "item:" + t;
}
function mi(e, t) {
  return {
    panels: e.filter((n) => n.slot === "drawer_panel" && ta(n, t)),
    badges: ea(e, t).overflow
  };
}
function na(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: zt(e) };
}
function It(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((n) => It(n, t + 1)) : lt(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([n, a]) => /^[a-zA-Z][\w]*$/.test(n) && It(a, t + 1));
}
function bi(e, t) {
  if (e.slot !== "filter" || !lt(t)) return;
  const n = e.target.indexOf(":"), a = e.target.slice(0, n), i = e.target.slice(n + 1);
  if (a === "scope")
    return t.id !== i || !lt(t.where) || !It(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(lt) ? void 0 : { scope: { id: i, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !at(t.field) || !Qn.test(t.field) || !at(t.op) || !fi.has(t.op))) {
    if (a === "field" && t.field === i && It(t.value))
      return { where: { field: i, op: t.op, value: t.value } };
    if (a === "operand" && lt(t.value) && Object.keys(t.value).length === 1) {
      const s = t.value.$operand;
      return !lt(s) || s.id !== i || !It(s) ? void 0 : { where: { field: t.field, op: t.op, value: { $operand: s } } };
    }
  }
}
const aa = {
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
  return aa[e] ?? "tabler:ticket";
}
const yn = ["blue", "violet", "amber", "success", "info"];
function wn(e) {
  let t = 0;
  for (const n of e) t = Math.imul(t, 31) + n.charCodeAt(0) | 0;
  return yn[Math.abs(t) % yn.length];
}
function hi(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const gi = [
  .../* @__PURE__ */ new Set([
    ...Object.values(aa),
    ...Object.values(tn),
    "tabler:ticket",
    "tabler:flag",
    "tabler:user",
    "tabler:grip-vertical"
  ])
];
function ia(e) {
  return "kanban-glyph-" + e.replace(/[^a-z0-9]+/gi, "-");
}
const vt = ({ name: e }) => dn(
  "svg",
  { class: "kanban-glyph", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
  [dn("use", { href: "#" + ia(e) })]
);
vt.props = ["name"];
const yi = {
  key: 0,
  class: "kanban-person"
}, wi = ["title", "aria-label"], ki = /* @__PURE__ */ Ne({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, n = D(() => t.name || "Assigned"), a = D(() => hi(t.name));
    return (i, s) => e.text ? (m(), _("span", yi, [
      te("span", {
        class: Qe(["kanban-assignee", "kanban-tone-" + r(wn)(e.id)]),
        "aria-hidden": "true"
      }, [
        a.value ? (m(), _(_e, { key: 0 }, [
          dt(pe(a.value), 1)
        ], 64)) : (m(), G(r(vt), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      te("span", null, pe(n.value), 1)
    ])) : (m(), _("span", {
      key: 1,
      class: Qe(["kanban-assignee", "kanban-tone-" + r(wn)(e.id)]),
      title: n.value,
      role: "img",
      "aria-label": n.value
    }, [
      a.value ? (m(), _(_e, { key: 0 }, [
        dt(pe(a.value), 1)
      ], 64)) : (m(), G(r(vt), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, wi));
  }
}), xi = {
  key: 0,
  class: "kanban-priority-label"
}, Si = ["data-priority"], $i = ["data-priority", "aria-label", "title"], Mi = /* @__PURE__ */ Ne({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, n) => e.text ? (m(), _("span", xi, [
      te("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        U(r(vt), {
          name: r(tn)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, Si),
      dt(" " + pe(e.label ?? e.priority), 1)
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
    ], 8, $i));
  }
}), Ci = ["data-type", "aria-label", "title"], Ii = /* @__PURE__ */ Ne({
  __name: "IssueType",
  props: {
    type: {},
    label: {}
  },
  setup(e) {
    return (t, n) => (m(), _("span", {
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
}), Ti = ["data-key", "data-card-id", "data-compact", "aria-busy"], _i = ["tabindex", "aria-label", "title"], qi = { dir: "auto" }, Ri = { class: "kanban-card-meta" }, Pi = ["title"], Oi = {
  key: 1,
  class: "kanban-card-badges"
}, Ai = ["title"], Bi = ["title"], Li = { key: 0 }, Ei = ["title", "aria-label"], Fi = ["tabindex", "aria-label", "aria-describedby", "disabled"], kn = /* @__PURE__ */ Ne({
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
    const n = e, a = t, i = D(() => zt(n.item)), s = D(() => ea(n.placements, n.item.type).visible), o = D(() => typeof n.item.values.priority == "string" ? n.item.values.priority : void 0), c = D(() => Zt(n.item.values.assignee)), f = D(() => {
      const v = n.item.values.labels;
      return Array.isArray(v) ? v.filter((l) => typeof l == "string") : [];
    });
    return (v, l) => (m(), _("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: l[6] || (l[6] = (h) => a("prefetch")),
      onPointerleave: l[7] || (l[7] = (h) => a("cancelPrefetch"))
    }, [
      te("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + i.value,
        title: i.value,
        onFocus: l[0] || (l[0] = (h) => {
          a("focus"), a("prefetch");
        }),
        onBlur: l[1] || (l[1] = (h) => a("cancelPrefetch")),
        onClick: l[2] || (l[2] = (h) => a("open"))
      }, [
        te("span", qi, pe(i.value), 1)
      ], 40, _i),
      te("div", Ri, [
        U(Ii, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        te("span", {
          class: "kanban-card-key",
          title: e.item.key
        }, pe(e.item.key), 9, Pi),
        o.value ? (m(), G(Mi, {
          key: 0,
          priority: o.value,
          label: e.context.priorityLabels[o.value]
        }, null, 8, ["priority", "label"])) : K("", !0),
        s.value.length || f.value.length || e.parent ? (m(), _("div", Oi, [
          e.parent ? (m(), _("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(zt)(e.parent)
          }, [
            te("span", null, pe(e.parent.key), 1)
          ], 8, Ai)) : f.value.length ? (m(), _("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + f.value.join(", ")
          }, [
            te("span", null, pe(f.value[0]), 1),
            f.value.length > 1 ? (m(), _("b", Li, "+" + pe(f.value.length - 1), 1)) : K("", !0)
          ], 8, Bi)) : K("", !0),
          (m(!0), _(_e, null, Ke(s.value, (h) => (m(), G(Vt, {
            key: h.id,
            placement: h,
            input: { item: r(na)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : K("", !0),
        typeof e.item.values.story_points == "number" ? (m(), _("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, pe(e.item.values.story_points), 9, Ei)) : K("", !0),
        c.value ? (m(), G(ki, {
          key: 3,
          id: c.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : K("", !0)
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
        onPointerdown: l[3] || (l[3] = (h) => a("pointer", h)),
        onKeydown: l[4] || (l[4] = (h) => a("pickup", h)),
        onClick: l[5] || (l[5] = (h) => a("menu", h))
      }, [
        U(r(vt), { name: "tabler:grip-vertical" })
      ], 40, Fi)) : K("", !0)
    ], 40, Ti));
  }
}), oa = 8;
function zi(e, t, n, a, i) {
  const s = a + n, o = (e + n) / (t || 1);
  if (t <= 5 && o >= s) return o;
  const c = Math.max(1, Math.min(5, t, Math.floor((e + n - i) / s)));
  return Math.max(s, (e + n - i) / c);
}
function Vi(e, t, n, a, i) {
  const s = Math.max(0, Math.floor(e / n) - 1), o = Math.min(a, s + oa, Math.ceil((e + t) / n) + 1);
  return Array.from({ length: Math.max(0, o - s) }, (f, v) => v + s);
}
function xn(e, t) {
  let n = 0;
  return { tops: e.map((i) => {
    const s = n;
    return n += i + t, s;
  }), heights: e, size: n };
}
function cn(e, t) {
  let n = 0, a = e.tops.length;
  for (; n < a; ) {
    const i = n + a >> 1;
    t(i) ? a = i : n = i + 1;
  }
  return n;
}
function At(e, t) {
  return cn(t, (n) => t.tops[n] + t.heights[n] > e);
}
function ji(e, t) {
  return cn(t, (n) => t.tops[n] + t.heights[n] / 2 > e);
}
function Ni(e, t, n) {
  const a = n.tops.length, i = Math.max(0, At(e, n) - 1), s = Math.min(a, cn(n, (o) => n.tops[o] >= e + t) + 1);
  return Array.from({ length: Math.max(0, s - i) }, (o, c) => c + i);
}
function Wi(e, t, n, a, i, s = "after") {
  if (e === i) return;
  const o = a.filter((h) => h !== e), c = i === void 0 ? -1 : o.indexOf(i);
  if (i !== void 0 && c < 0) return;
  const f = c < 0 ? o.length : c + (s === "after" ? 1 : 0), v = o[f], l = o[f - 1];
  if (!(t === n && (a.indexOf(e) === f || !v && !l)))
    return { item: e, source: t, target: n, ...l ? { after: l } : {}, ...v ? { before: v } : {} };
}
const ut = (e, t, n) => Math.max(t, Math.min(n, e)), $t = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", Kt = (e) => ({ x: e.clientX, y: e.clientY });
function Sn(e, t, n) {
  const a = Math.min(48, (n - t) / 3);
  return e < t + a ? -Math.round(18 * ut((t + a - e) / a, 0, 1)) : e > n - a ? Math.round(18 * ut((e - n + a) / a, 0, 1)) : 0;
}
function Di(e) {
  const t = de(), n = N(), a = de(), i = de(), s = N(!1), o = N(""), c = N(!1);
  let f, v = 0, l, h, $, O, W = !1;
  const H = (u) => e.columns().find((b) => b.id === u), A = (u) => e.columns().findIndex((b) => b.id === u), R = (u) => e.columnElement(A(u))?.querySelector(".kanban-column-body");
  function S(u) {
    for (const { id: b, items: C } of e.columns()) {
      const B = C.findIndex((V) => V.id === u);
      if (B >= 0) return { column: b, row: B };
    }
  }
  function L(u) {
    $ = u, n.value ? n.value.style.transform = $t(u) : i.value && (i.value = { ...i.value, transform: $t(u) });
  }
  function Ce(u) {
    $ = { x: u.left, y: u.top }, i.value = { width: u.width + "px", height: u.height + "px", transform: $t($) };
  }
  function re(u) {
    const b = t.value;
    !b || b.target.column === u.column && b.target.row === u.row || (t.value = { ...b, target: u }, b.target.column !== u.column && e.hold([.../* @__PURE__ */ new Set([b.source.column, u.column])]), o.value = H(u.column)?.title + ", position " + (u.row + 1) + ".");
  }
  function le(u, b, C, B) {
    t.value = { item: u, source: b, target: b, keyboard: B }, a.value = u, Ce(C), e.hold([b.column]), o.value = "Picked up " + u.key + ". " + H(b.column)?.title + ", position " + (b.row + 1) + ".", B && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function ae(u, b) {
    if (u.button !== 0 || !u.isPrimary || f || t.value && !c.value || !e.canMove(b.id)) return;
    const C = u.currentTarget.closest("[data-card-id]");
    if (!C) return;
    const B = Kt(u);
    f = {
      id: u.pointerId,
      item: b,
      rect: C.getBoundingClientRect(),
      start: B,
      point: B,
      overBoard: !0,
      rtl: getComputedStyle(C).direction === "rtl"
    };
  }
  function Be(u) {
    const b = f;
    !b || u.pointerId !== b.id || (b.point = Kt(u), qe(b));
  }
  function qe(u) {
    if (!c.value) {
      if (!t.value) {
        if (Math.hypot(u.point.x - u.start.x, u.point.y - u.start.y) < 5) return;
        const b = S(u.item.id);
        if (!b) return;
        e.viewport.value?.setPointerCapture(u.id), le(u.item, b, u.rect, !1);
      }
      v || (v = requestAnimationFrame(Se));
    }
  }
  ne(c, (u) => {
    !u && f && qe(f);
  });
  function Re(u, b) {
    const C = e.viewport.value;
    if (!C) return;
    const { x: B, y: V } = u.point, Z = C.getBoundingClientRect();
    if (u.overBoard = B >= Z.left && B <= Z.right && V >= Z.top && V <= Z.bottom, !u.overBoard) return;
    const se = C.scrollLeft, we = u.rtl ? Z.right - B - se : B - Z.left + se, ve = ut(Math.floor(we / e.columnStride()), 0, e.columns().length - 1), xe = e.columns()[ve], ie = e.columnElement(ve)?.querySelector(".kanban-column-body");
    if (!xe || !ie) return;
    const $e = ie.getBoundingClientRect(), Me = ie.scrollTop, Te = V - $e.top - e.rowGap() + Me, Ve = e.rows(xe.id), k = b.target.column === xe.id ? b.target.row : Ve.tops.length, x = ji(Te, Ve);
    re({ column: xe.id, row: x > k ? x - 1 : x });
    const q = Sn(B, Z.left, Z.right), Y = Sn(V, $e.top, Z.bottom), ge = q ? C.scrollWidth - C.clientWidth : 0, Ue = q ? ut(se + q, u.rtl ? -ge : 0, u.rtl ? 0 : ge) : se, De = Y ? ut(Me + Y, 0, ie.scrollHeight - ie.clientHeight) : Me;
    return { viewport: C, scroll: ie, oldX: se, oldY: Me, nextX: Ue, nextY: De };
  }
  function Se() {
    v = 0;
    const u = f, b = t.value;
    if (!u || !b) return;
    const C = Re(u, b);
    if (Ie(u), !C) return;
    const { oldX: B, oldY: V, nextX: Z, nextY: se } = C;
    B !== Z && (C.viewport.scrollLeft = Z), V !== se && (C.scroll.scrollTop = se), (B !== Z || V !== se) && (v = requestAnimationFrame(Se));
  }
  function Ie(u) {
    L({
      x: u.rect.left + u.point.x - u.start.x,
      y: u.rect.top + u.point.y - u.start.y
    });
  }
  function Le() {
    f && e.viewport.value?.hasPointerCapture(f.id) && e.viewport.value.releasePointerCapture(f.id), f = void 0, cancelAnimationFrame(v), v = 0;
  }
  function be(u) {
    const b = f;
    if (!b || u.pointerId !== b.id) return;
    const C = c.value ? void 0 : t.value;
    C && u.type === "pointerup" && (b.point = Kt(u), Re(b, C), Ie(b)), Le(), C && (u.type === "pointerup" && b.overBoard ? w() : We());
  }
  function he(u) {
    const b = R(u.column);
    if (!b) return;
    const C = b.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!C) return;
    const B = e.rows(u.column), V = C.top + (B.tops[u.row] ?? B.size), Z = b.getBoundingClientRect(), se = e.viewport.value?.getBoundingClientRect();
    if (!(!se || V + (B.heights[u.row] ?? 0) < Z.top || V > Z.bottom || C.right < se.left || C.left > se.right))
      return { x: C.left, y: V };
  }
  async function ye(u) {
    const b = n.value;
    if (!b || l?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const C = u ? { transform: $t(u) } : { opacity: 0 };
    h?.cancel(), h = b.animate([{ transform: $t($) }, C], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await h.finished.catch(() => {
    }), u && L(u), h?.cancel();
  }
  function j(u, b, C) {
    const V = C.items.filter((Z) => Z.id !== u.item.id)[u.target.row];
    return Wi(
      u.item.id,
      b.state,
      C.state,
      C.items.map((Z) => Z.id),
      V?.id,
      V ? "before" : "after"
    );
  }
  function oe() {
    i.value = void 0, a.value = void 0, s.value = !1;
  }
  async function We(u = !0) {
    const b = t.value;
    if (!b || c.value) return;
    Le(), c.value = !0, t.value = void 0, e.hold([]), await Ze(), await ye(he(b.source)), oe(), o.value = "Move canceled.", c.value = !1;
    const C = H(b.source.column);
    u && b.keyboard && C && await e.focus(b.item.id, C.state);
  }
  function Je() {
    const u = t.value;
    if (!O || !u) return;
    const b = H(u.source.column), C = H(u.target.column);
    (!b || !C || (O.sequence === void 0 ? b !== O.source && C !== O.target : (b.asOf ?? -1) >= O.sequence && (C.asOf ?? -1) >= O.sequence)) && (t.value = void 0, O = void 0, c.value = !1);
  }
  ne(e.columns, Je);
  async function w() {
    const u = t.value;
    if (!u || c.value) return;
    const b = H(u.source.column), C = H(u.target.column), B = b && C && j(u, b, C);
    if (!b || !C || !B || !e.canMove(u.item.id)) {
      await We();
      return;
    }
    c.value = !0;
    const V = he(u.target);
    t.value = { ...u, placed: !0 }, e.hold([]);
    const Z = e.move(B);
    await Ze(), await ye(V), s.value = !0;
    const se = await Z;
    if (!W) {
      if (se.status === "applied") {
        oe(), o.value = "Moved " + u.item.key + " to " + C.title + ".", O = { sequence: se.sequence, source: b, target: C }, Je(), u.keyboard && await e.focus(u.item.id, C.state);
        return;
      }
      s.value = !1, t.value = void 0, await Ze(), await ye(he(u.source)), oe(), o.value = se.status === "fields" ? "Complete the required fields to move " + u.item.key + "." : "Move refused. " + u.item.key + " returned to " + b.title + ".", c.value = !1, u.keyboard && se.status !== "fields" && await e.focus(u.item.id, b.state);
    }
  }
  function E(u, b, C) {
    if (u.key !== " " || t.value || c.value || !e.canMove(C.id)) return;
    const B = u.currentTarget.closest("[data-card-id]");
    B && (u.preventDefault(), u.stopPropagation(), le(C, b, B.getBoundingClientRect(), !0));
  }
  async function F(u) {
    const b = t.value;
    if (!b?.keyboard || b.placed || c.value) return;
    const { key: C } = u;
    if (C === "Tab") {
      We(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(C)) return;
    if (u.preventDefault(), C === " " || C === "Enter") {
      await w();
      return;
    }
    const B = C === "ArrowLeft" || C === "ArrowRight", V = C === "ArrowLeft" || C === "ArrowUp" ? -1 : 1, Z = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", se = A(b.target.column), we = e.columns()[ut(se + (B ? V * (Z ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!we) return;
    const ve = ut(b.target.row + (B ? 0 : V), 0, we.items.length - +(we.id === b.source.column));
    re({ column: we.id, row: ve }), await e.reveal(we.id, ve);
    const xe = he({ column: we.id, row: ve });
    xe && t.value?.target.column === we.id && t.value.target.row === ve && L(xe);
  }
  function ue(u) {
    u.key !== "Escape" || !t.value || c.value || (u.preventDefault(), u.stopPropagation(), We());
  }
  function Q() {
    t.value && !c.value ? We(!1) : f && Le();
  }
  return ne([e.viewport, e.active], ([u, b], C, B) => {
    const V = u?.ownerDocument.defaultView;
    !b || !V || (l = V, V.addEventListener("pointermove", Be, { passive: !0 }), V.addEventListener("pointerup", be), V.addEventListener("pointercancel", be), V.addEventListener("keydown", ue, !0), V.addEventListener("blur", Q), B(() => {
      V.removeEventListener("pointermove", Be), V.removeEventListener("pointerup", be), V.removeEventListener("pointercancel", be), V.removeEventListener("keydown", ue, !0), V.removeEventListener("blur", Q), Le(), t.value && !c.value && We(!1);
    }));
  }, { flush: "post" }), ot(() => {
    W = !0, Le(), h?.cancel(), e.hold([]);
  }), { pick: t, moving: c, lift: n, liftItem: a, liftBox: i, landing: s, announcement: o, begin: ae, pickup: E, keyboard: F, finish: w, start: le, setTarget: re };
}
const Ui = {
  key: 0,
  class: "kanban-window-tools"
}, Ki = {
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
}, $n = 2, ro = 18, lo = 44, uo = 7, co = /* @__PURE__ */ Ne({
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
    const a = qt(), i = e, s = n, o = N(), c = N(), f = de([]), v = N(0), l = N(0), h = N(0), $ = N(), O = de(/* @__PURE__ */ new Map()), W = jt(), H = N(0), A = N(0), R = D(() => v.value <= 520), S = N(0);
    ne(v, (d) => {
      (!i.frozen || !S.value) && (S.value = d);
    }, { immediate: !0 });
    const L = D(() => R.value ? Math.max(260 + H.value, (S.value + H.value) / Math.min(5, i.columns.length || 1)) : zi(S.value, i.columns.length, H.value, 216, 40)), Ce = D(() => Math.max(v.value, L.value * i.columns.length - H.value)), re = D(() => {
      const d = i.openIssueState;
      if (!d) return -1;
      const p = typeof d == "string" ? [d] : Object.values(d);
      return i.columns.findIndex((g) => p.includes(g.state));
    });
    ne([re, v, L], ([d]) => {
      d >= 0 && v.value && st(d);
    }, { flush: "post" });
    const le = Di({
      viewport: o,
      active: () => i.active,
      columns: () => i.columns,
      columnElement: Ge,
      columnStride: () => L.value,
      rowGap: () => A.value,
      rows: (d) => ye(i.columns.find((p) => p.id === d)).rows,
      canMove: k,
      hold: (d) => s("hold", d),
      move: (d) => i.move(d),
      reveal: tt,
      focus: (d, p) => nt(d, p, !0)
    }), { pick: ae, moving: Be, lift: qe, liftItem: Re, liftBox: Se, landing: Ie, announcement: Le } = le, be = de(/* @__PURE__ */ new Map());
    function he(d) {
      const p = be.value.get(d.id);
      if (p) return p;
      const g = L.value - H.value - 4 * A.value - 26, T = i.compact || zt(d).length * uo <= g ? 1 : 2;
      return lo + T * ro;
    }
    function ye(d) {
      const p = xn(d.items.map(he), A.value), g = ae.value, T = g?.source.column === d.id, I = g?.target.column === d.id;
      let P = -1;
      if (g && (T || I && g.placed)) {
        const fe = g.source.row;
        P = d.items[fe]?.id === g.item.id ? fe : d.items.findIndex((y) => y.id === g.item.id);
      }
      if (!g || P < 0 && !I) return { base: p, rows: p, remove: P, insertion: -1 };
      const J = p.heights.filter((fe, y) => y !== P), ee = I ? Math.min(g.target.row, J.length) : -1;
      return ee >= 0 && J.splice(ee, 0, he(g.item)), { base: p, rows: xn(J, A.value), remove: P, insertion: ee };
    }
    const j = /* @__PURE__ */ new Map();
    let oe;
    const We = {
      mounted(d, { value: p }) {
        p && (j.set(d, p), oe?.observe(d));
      },
      beforeUnmount(d) {
        j.delete(d), oe?.unobserve(d);
      }
    };
    function Je(d) {
      let p;
      for (const { target: g, borderBoxSize: T } of d) {
        const I = j.get(g), P = T[0]?.blockSize;
        !I || !P || be.value.get(I) === P || (p ??= new Map(be.value), p.set(I, P));
      }
      p && w(() => {
        be.value = p;
      });
    }
    async function w(d) {
      const p = F.value.flatMap((I) => {
        const P = i.columns[I], J = ie.get(P.id) ?? O.value.get(P.id) ?? 0;
        if (!J) return [];
        const { base: ee } = ye(P), fe = At(J, ee);
        return fe < ee.tops.length ? [{ id: P.id, item: P.items[fe].id, within: J - ee.tops[fe] }] : [];
      });
      d();
      const g = new Map(O.value);
      let T = !1;
      for (const { id: I, item: P, within: J } of p) {
        const ee = i.columns.find((M) => M.id === I), fe = ee?.items.findIndex((M) => M.id === P) ?? -1;
        if (!ee || fe < 0) continue;
        const y = ye(ee).base.tops[fe] + J;
        y !== (ie.get(I) ?? O.value.get(I)) && (ie.delete(I), g.set(I, y), T = !0);
      }
      T && await $e(g);
    }
    const E = D((d) => {
      if (!v.value || !l.value) return [];
      const p = Vi(h.value, v.value, L.value, i.columns.length), g = ae.value ? [ae.value.source.column, ae.value.target.column].map((T) => i.columns.findIndex((I) => I.id === T)) : [];
      for (const T of new Set(g))
        if (!(T < 0 || p.includes(T))) {
          if (p.length === oa) {
            const I = p.find((P) => P * L.value < h.value - L.value && !g.includes(P)) ?? [...p].reverse().find((P) => !g.includes(P));
            I !== void 0 && p.splice(p.indexOf(I), 1);
          }
          p.push(T);
        }
      return g.length && p.sort((T, I) => T - I), d?.length === p.length && p.every((T, I) => T === d[I]) ? d : p;
    }), F = de([]);
    let ue = 0;
    function Q() {
      ue = 0;
      const d = E.value, p = F.value.filter((P) => d.includes(P)), g = d.filter((P) => !p.includes(P)), T = (P) => P * L.value < h.value + v.value && (P + 1) * L.value > h.value, I = [...g.filter(T), ...g.filter((P) => !T(P))].slice(0, $n);
      F.value = [...p, ...I].sort((P, J) => P - J), g.length > I.length && (ue = requestAnimationFrame(Q));
    }
    ne(E, (d) => {
      cancelAnimationFrame(ue), ue = 0, d.filter((g) => !F.value.includes(g)).length <= $n || !F.value.length || ae.value ? F.value = d : Q();
    }, { immediate: !0 });
    const u = D(() => h.value === 0 ? i.columns[0]?.id : h.value >= Ce.value - v.value - 1 ? i.columns.at(-1)?.id : i.columns[Math.round(h.value / L.value)]?.id), b = D(() => i.columns.map((d) => ({ id: d.id, title: d.title + " (" + d.count + ")" }))), C = D(() => new Map(i.columns.flatMap((d) => d.items.map((p) => [p.id, p]))));
    function B(d) {
      return d.parent ? C.value.get(d.parent) : void 0;
    }
    const V = D(() => Object.fromEntries(i.context.statuses.map((d) => [d.id, sn(d)]))), Z = D(() => F.value.find((d) => i.columns[d].items.length > 0));
    let se, we = 0, ve = 0, xe;
    const ie = /* @__PURE__ */ new Map();
    ne(() => F.value.map((d) => i.columns[d].id).join("\0"), () => {
      s("visible", F.value.map((d) => i.columns[d].id));
    }, { immediate: !0 }), ne(() => i.columns, async (d, p) => {
      const g = new Map(O.value);
      for (const T of F.value) {
        const I = d[T], P = p.find((X) => X.id === I.id), J = Ge(T)?.querySelector(".kanban-column-body");
        if (!P || !J || P === I || !J.scrollTop || ae.value?.source.column === I.id || ae.value?.target.column === I.id) continue;
        const ee = ye(P).base, fe = At(J.scrollTop, ee), y = P.items[fe], M = y ? I.items.findIndex((X) => X.id === y.id) : -1;
        if (M < 0) continue;
        const z = J.scrollTop + ye(I).base.tops[M] - ee.tops[fe];
        z !== J.scrollTop && g.set(I.id, z);
      }
      [...g].every(([T, I]) => O.value.get(T) === I) || await $e(g);
    }), ne([L, () => i.compact], () => w(() => {
      be.value = /* @__PURE__ */ new Map();
      for (const d of j.keys())
        oe?.unobserve(d), oe?.observe(d);
    })), va(() => {
      const d = o.value;
      if (!d) return;
      const p = () => {
        const g = getComputedStyle(d);
        A.value = parseFloat(g.rowGap) || 0, H.value = parseFloat(g.columnGap) || 0, v.value = d.clientWidth, l.value = d.clientHeight;
      };
      p(), oe = new ResizeObserver(Je);
      for (const g of j.keys()) oe.observe(g);
      se = new ResizeObserver(([g]) => {
        !g || g.contentRect.width <= 0 || p();
      }), se.observe(d);
    }), ne(() => i.active, (d) => {
      d || (cancelAnimationFrame(ve), ve = 0, ie.clear(), xe = void 0, we++, c.value?.hide());
    }), ot(() => {
      se?.disconnect(), oe?.disconnect(), cancelAnimationFrame(ve), cancelAnimationFrame(ue), we++;
    });
    async function $e(d) {
      O.value = d, await Ze();
      for (const p of F.value) {
        const g = Ge(p)?.querySelector(".kanban-column-body");
        g && (g.scrollTop = d.get(i.columns[p].id) ?? 0);
      }
    }
    const Me = D((d) => {
      const p = F.value.map(g);
      return d?.length === p.length && p.every((T, I) => T === d[I]) ? d : p;
      function g(T) {
        const I = i.columns[T], P = ae.value, J = P?.source.column === I.id, ee = P?.target.column === I.id, { base: fe, rows: y, remove: M, insertion: z } = ye(I), X = y.tops.length, Ae = Ni(O.value.get(I.id) ?? 0, Math.max(0, l.value - 40), y), me = J || ee ? P : void 0, Xe = P?.placed ? Number(ee && M < 0) - Number(J && !ee && M >= 0) : 0, kt = I.count + Xe, Ee = Ae.map((He) => {
          const Rt = y.tops[He];
          if (He === z) return { row: He, top: Rt, shift: 0, item: P?.placed ? P.item : void 0 };
          const rt = He - +(z >= 0 && He > z), Wt = rt + +(M >= 0 && rt >= M);
          return { row: He, top: fe.tops[Wt], shift: Rt - fe.tops[Wt], item: I.items[Wt] };
        }), Fe = d?.find((He) => He.index === T);
        return Fe && Fe.size === y.size && Fe.preview === me && Fe.rows.length === Ee.length && Ee.every((He, Rt) => {
          const rt = Fe.rows[Rt];
          return rt.row === He.row && rt.item === He.item && rt.top === He.top && rt.shift === He.shift;
        }) ? Fe.column === I ? Fe : { ...Fe, column: I, count: kt } : { column: I, index: T, rows: Ee, window: Ae, size: y.size, slots: X, count: kt, target: ee && !P?.placed, preview: me };
      }
    });
    function Te(d, p) {
      return $.value ? p.some(({ item: g }) => g?.id === $.value) ? $.value : "" : d === Z.value ? "first" : "";
    }
    function Ve(d, p, g) {
      return $.value === d.id || !$.value && p === Z.value && g === 0 ? 0 : -1;
    }
    function k(d) {
      return i.writable && !i.pendingIds.has(d);
    }
    function x() {
      return o.value && getComputedStyle(o.value).direction === "rtl";
    }
    function q(d, p) {
      ie.set(d, p.currentTarget.scrollTop), ge();
    }
    function Y(d) {
      xe = Math.abs(d.currentTarget.scrollLeft), ge();
    }
    function ge() {
      ve || (ve = requestAnimationFrame(() => {
        if (ve = 0, xe !== void 0 && (h.value = xe, xe = void 0), ie.size) {
          O.value = new Map([...O.value, ...ie]);
          for (const [d, p] of ie) {
            const g = i.columns.find((T) => T.id === d);
            g && s("window", d, At(p, ye(g).rows));
          }
          ie.clear();
        }
      }));
    }
    const Ue = {
      mounted(d, { value: p }) {
        const g = O.value.get(p);
        g && (d.scrollTop = g);
      }
    };
    async function De(d) {
      const p = o.value;
      d < 0 || !p || (h.value = Math.min(d * L.value, p.scrollWidth - p.clientWidth), await Ze(), p.scrollLeft = x() ? -h.value : h.value);
    }
    function et(d) {
      return De(i.columns.findIndex((p) => p.id === d));
    }
    function Ge(d) {
      return o.value?.querySelector('[data-column-index="' + d + '"]');
    }
    function st(d) {
      const p = d * L.value, g = Math.abs(o.value?.scrollLeft ?? 0);
      if (p < g || p + L.value - H.value > g + v.value) return De(d);
    }
    async function tt(d, p) {
      const g = i.columns.findIndex((ee) => ee.id === d);
      await st(g), await Ze();
      const T = Ge(g)?.querySelector(".kanban-column-body");
      if (!T || p < 0) return;
      const I = ye(i.columns[g]).rows, P = I.tops[p] ?? I.size, J = P + (I.heights[p] ?? 0) + 2 * A.value;
      P < T.scrollTop ? T.scrollTop = P : J > T.scrollTop + T.clientHeight && (T.scrollTop = J - T.clientHeight), O.value = new Map(O.value).set(d, T.scrollTop), await Ze();
    }
    async function nt(d, p, g = !1) {
      const T = ae.value, I = T?.placed && T.item.id === d ? i.columns.find((y) => y.id === T.target.column) : i.columns.find((y) => y.items.some((M) => M.id === d)) ?? i.columns.find((y) => y.state === p);
      if (!I) {
        o.value?.focus();
        return;
      }
      const P = T?.placed && T.item.id === d ? T.target.row : I.items.findIndex((y) => y.id === d);
      await tt(I.id, P);
      const J = Ge(i.columns.indexOf(I)), ee = '[data-card-id="' + CSS.escape(d) + '"] ' + (g ? ".kanban-card-menu" : ".kanban-card-title"), fe = J?.querySelector(ee);
      if (!fe) {
        J?.focus({ preventScroll: !0 });
        return;
      }
      $.value = d, fe.focus({ preventScroll: !0 });
    }
    t({ restore: nt });
    function wt(d, p, g) {
      if (!(d.target instanceof HTMLElement) || !d.target.classList.contains("kanban-card-title")) return;
      let T = p, I = g;
      if (d.key === "ArrowDown") I++;
      else if (d.key === "ArrowUp") I--;
      else if (d.key === "ArrowRight") T += x() ? -1 : 1;
      else if (d.key === "ArrowLeft") T += x() ? 1 : -1;
      else return;
      const P = i.columns[T], J = P?.items[Math.min(I, P.items.length - 1)];
      !P || !J || (d.preventDefault(), nt(J.id, P.state));
    }
    async function ke(d, p, g, T, I) {
      if (ae.value || Be.value || !k(g)) return;
      const P = i.columns.findIndex((X) => X.id === p), J = i.columns[P], ee = i.columns.find((X) => X.id === T);
      if (!J || !ee) return;
      const fe = J.items.findIndex((X) => X.id === g), y = J.items[fe], M = Ge(P)?.querySelector('[data-card-id="' + CSS.escape(g) + '"]');
      if (!M || !y) return;
      const z = I ? Math.max(0, Math.min(fe + I, J.items.length - 1)) : ee.items.length;
      le.start(y, { column: J.id, row: fe }, M.getBoundingClientRect(), d.detail === 0), le.setTarget({ column: ee.id, row: z }), await tt(ee.id, z), await le.finish();
    }
    async function ce(d, p, g, T) {
      const I = ++we, P = p.items.length, J = [
        { label: "Move up", disabled: T === 0, command: () => ke(d, p.id, g.id, p.id, -1) },
        { label: "Move down", disabled: T === P - 1, command: () => ke(d, p.id, g.id, p.id, 1) }
      ];
      f.value = [...J, { label: "Checking eligible statuses…", disabled: !0 }], c.value?.toggle(d);
      try {
        const ee = await i.destinations(g);
        if (I !== we) return;
        f.value = [...J, ...ee.map((fe) => ({
          label: i.context.statusLabels[fe] ?? fe,
          command: () => {
            const y = i.columns.find((M) => M.state === fe);
            y && ke(d, p.id, g.id, y.id);
          }
        }))];
      } catch (ee) {
        I === we && (f.value = [...J, { label: it(ee).message, disabled: !0 }]);
      }
    }
    function Oe(d) {
      const p = i.paging.get(d.id);
      return p === void 0 || p === !0 ? void 0 : it(p).message;
    }
    return (d, p) => (m(), _(_e, null, [
      (m(), G(an, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && R.value && e.columns.length > 5 ? (m(), _("div", Ui, [
          U(r(Nt), {
            "model-value": u.value,
            options: b.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": et
          }, null, 8, ["model-value", "options"])
        ])) : e.active && R.value && e.columns.length > 1 ? (m(), _("nav", Ki, [
          (m(!0), _(_e, null, Ke(e.columns, (g) => (m(), G(r(ze), {
            key: g.id,
            label: g.title,
            "aria-current": u.value === g.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: u.value === g.id ? void 0 : "secondary",
            onClick: (T) => et(g.id)
          }, null, 8, ["label", "aria-current", "severity", "onClick"]))), 128))
        ])) : K("", !0)
      ], 8, ["to", "disabled"])),
      te("section", {
        ref_key: "viewport",
        ref: o,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(ae) || r(Be) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: Y,
        onKeydown: p[4] || (p[4] = //@ts-ignore
        (...g) => r(le).keyboard && r(le).keyboard(...g))
      }, [
        te("div", {
          class: "kanban-board-track",
          style: bt({ width: Ce.value + "px" })
        }, [
          (m(!0), _(_e, null, Ke(Me.value, ({ column: g, index: T, rows: I, size: P, slots: J, count: ee, target: fe }, y, M, z) => {
            const X = [
              g,
              T,
              I,
              P,
              J,
              ee,
              fe,
              L.value,
              e.unused,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              Te(T, I),
              ...I.map(({ item: me }) => me && e.person(me)),
              ...I.map(({ item: me }) => me && B(me))
            ];
            if (z && z.el && z.key === g.id && ma(z, X)) return z;
            const Ae = (m(), _("section", {
              key: g.id,
              class: "kanban-column kx-focus-outline",
              style: bt({ width: L.value - H.value + "px", insetInlineStart: T * L.value + "px" }),
              "data-state": g.state,
              "data-column-index": T,
              "data-drop-target": fe || void 0,
              "aria-label": g.title,
              tabindex: "-1"
            }, [
              te("header", Ji, [
                te("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": V.value[g.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Gi),
                te("h2", {
                  title: g.title
                }, pe(g.title), 9, Yi),
                te("span", {
                  class: "kanban-column-count",
                  "aria-label": ee + " " + r(a).many
                }, pe(ee), 9, Xi)
              ]),
              gt((m(), _("div", {
                class: "kanban-column-body",
                onScrollPassive: (me) => q(g.id, me)
              }, [
                te("div", {
                  class: "kanban-row-track",
                  style: bt({ height: P + "px" })
                }, [
                  (m(!0), _(_e, null, Ke(I, ({ row: me, top: Xe, shift: kt, item: Ee }) => gt((m(), _("div", {
                    key: Ee?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: bt({
                      insetBlockStart: Xe + "px",
                      height: Ee || !r(Se) ? void 0 : r(Se).height,
                      transform: kt ? "translateY(" + kt + "px)" : void 0
                    }),
                    onKeydown: (Fe) => Ee && wt(Fe, T, me)
                  }, [
                    Ee ? (m(), G(kn, {
                      key: 0,
                      item: Ee,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(Ee.id),
                      person: e.person(Ee),
                      parent: B(Ee),
                      "move-help": r(W),
                      "tab-index": Ve(Ee, T, me),
                      onOpen: (Fe) => s("open", Ee),
                      onFocus: (Fe) => $.value = Ee.id,
                      onPrefetch: (Fe) => s("prefetch", Ee.id),
                      onCancelPrefetch: p[0] || (p[0] = (Fe) => s("cancelPrefetch")),
                      onMenu: (Fe) => ce(Fe, g, Ee, me),
                      onPickup: (Fe) => r(le).pickup(Fe, { column: g.id, row: me }, Ee),
                      onPointer: (Fe) => r(le).begin(Fe, Ee)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (m(), _("div", eo))
                  ], 44, Qi)), [
                    [We, Ee?.id]
                  ])), 128))
                ], 4),
                g.after ? (m(), _("div", to, [
                  Oe(g) ? (m(), _("p", no, pe(Oe(g)), 1)) : K("", !0),
                  U(r(ze), {
                    label: Oe(g) ? "Retry" : "Load more " + r(a).many,
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(g.id) === !0,
                    onClick: (me) => s("more", g)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : e.unused && e.writable && !T ? (m(), _("div", ao, [
                  U(r(ze), {
                    label: "Create the first " + r(a).one,
                    text: "",
                    size: "small",
                    onClick: p[1] || (p[1] = (me) => s("create"))
                  }, {
                    icon: Pe(({ class: me }) => [
                      U(r(je), {
                        icon: "tabler:plus",
                        class: Qe(me),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ])) : J ? K("", !0) : (m(), _("p", io, [
                  U(r(je), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  dt(" No " + pe(r(a).many), 1)
                ]))
              ], 40, Zi)), [
                [Ue, g.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return Ae.memo = X, Ae;
          }, p, 2), 128))
        ], 4)
      ], 40, Hi),
      r(Se) && r(Re) ? gt((m(), _("div", {
        key: 0,
        ref_key: "lift",
        ref: qe,
        class: "kanban-drag-lift",
        style: bt(r(Se)),
        inert: "",
        "aria-hidden": "true"
      }, [
        U(kn, {
          item: r(Re),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(Re)),
          parent: B(r(Re)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [Ot, !r(Ie)]
      ]) : K("", !0),
      te("span", {
        id: r(W),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, oo),
      te("span", so, pe(r(Le)), 1),
      U(r(ga), {
        ref_key: "menu",
        ref: c,
        model: f.value,
        popup: ""
      }, null, 8, ["model"])
    ], 64));
  }
});
function Mn(e, t, n = []) {
  const { item: a, access: i, transitions: s, field_edit: o } = e;
  if (!i.write || a.id !== t.item || a.state !== t.source) return;
  const c = t.before || t.after ? [{
    op: "rank",
    item: a.id,
    ...t.before ? { before: t.before } : {},
    ...t.after ? { after: t.after } : {}
  }] : [];
  if (t.source === t.target)
    return c.length ? (c[0].expect_version = a.version, { operations: c, required: [] }) : void 0;
  const f = s?.find((l) => !l.region && l.to === t.target);
  if (!f) return;
  const v = [.../* @__PURE__ */ new Set([...f.require ?? [], ...n])].filter((l) => a.values[l] == null);
  if (!v.some((l) => o?.[l] !== "editable"))
    return {
      operations: [{ op: "transition", item: a.id, transition: f.id, expect_version: a.version }, ...c],
      required: v
    };
}
function fo(e, t) {
  const n = new Map(t.map((o) => [o.id, sn(o)]));
  let a = 0, i = 0, s = 0;
  for (const { count: o, state: c } of e) {
    const f = n.get(c);
    f !== "success" && (a += o), f === "info" && (i += o), f === "danger" && (s += o);
  }
  return `${a.toLocaleString()} open · ${i.toLocaleString()} in progress · ${s.toLocaleString()} blocked`;
}
function vo(e) {
  const t = de(), n = Tt();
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
  }, { immediate: !0 }), ot(() => n()), D(() => t.value && fo(t.value, e.statuses()));
}
const mo = { class: "kanban-filter-fields" }, bo = ["for"], po = {
  key: 0,
  class: "kanban-filter-chips",
  role: "group",
  "aria-label": "Active filters"
}, ho = /* @__PURE__ */ Ne({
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
    const n = qt(), a = e, i = t, s = N(), o = N(), c = N(!1), f = jt(), v = D(() => {
      const A = a.context.fields.filter(ai), R = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((S) => ({ id: S.id, label: S.title })) },
        { id: "state", title: "Status", options: a.context.statuses.map((S) => ({ id: S.id, label: S.name })) },
        ...A.filter((S) => S.code === "priority" && S.options?.length).map((S) => ({ id: S.code, title: S.title ?? S.code, options: S.options ?? [] }))
      ];
      for (const S of a.placements) {
        if (S.slot !== "filter" || S.tag || !S.target.startsWith("field:")) continue;
        const L = S.target.slice(6);
        if (R.some((re) => re.id === L)) continue;
        const Ce = a.context.fields.find((re) => re.code === L)?.options;
        Ce?.length && R.push({ id: L, title: S.title, options: Ce });
      }
      return R;
    }), l = D(() => a.placements.filter((A) => A.slot === "filter" && A.tag));
    function h(A, R) {
      const S = a.selection.filter((L) => L.id !== A);
      R && S.push(R), i("apply", S);
    }
    function $(A) {
      const R = a.selection.find((S) => S.id === A)?.selection.where;
      return R && "value" in R ? R.value : void 0;
    }
    function O(A, R) {
      const S = A.options.find((L) => L.id === R);
      h(A.id, S ? {
        id: A.id,
        label: A.title + ": " + (S.label ?? S.id),
        selection: { where: { field: A.id, op: "eq", value: S.id } }
      } : void 0);
    }
    function W(A, R) {
      if (R === null) return h(A.id);
      const S = bi(A, R);
      S && h(A.id, { id: A.id, label: A.title, selection: S });
    }
    function H() {
      c.value = !0, o.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (A, R) => (m(), _(_e, null, [
      (m(), G(an, {
        to: e.control,
        disabled: !e.control
      }, [
        te("div", {
          ref_key: "anchor",
          ref: o,
          class: "kanban-filter-anchor"
        }, [
          U(r(ze), {
            class: "kanban-filter-trigger",
            label: "Filter",
            badge: e.selection.length ? String(e.selection.length) : void 0,
            "aria-label": "Filter" + (e.selection.length ? ", " + e.selection.length + " active" : ""),
            "aria-haspopup": "dialog",
            "aria-expanded": c.value,
            title: "Filter " + r(n).many,
            type: "button",
            severity: "secondary",
            outlined: "",
            onClick: R[0] || (R[0] = pt((S) => s.value?.toggle(S), ["stop"]))
          }, {
            icon: Pe(({ class: S }) => [
              U(r(je), {
                icon: "tabler:filter",
                class: Qe(S),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded", "title"]),
          U(r(ya), {
            ref_key: "popover",
            ref: s,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": r(n).One + " filters",
            onShow: H,
            onHide: R[1] || (R[1] = (S) => c.value = !1)
          }, {
            default: Pe(() => [
              te("div", mo, [
                (m(!0), _(_e, null, Ke(v.value, (S) => (m(), _("div", {
                  key: S.id,
                  class: "kanban-filter-field"
                }, [
                  te("label", {
                    for: r(f) + "-" + S.id
                  }, pe(S.title), 9, bo),
                  U(r(Nt), {
                    "input-id": r(f) + "-" + S.id,
                    "model-value": $(S.id),
                    options: S.options,
                    "option-label": "label",
                    "option-value": "id",
                    "aria-label": S.title,
                    placeholder: "Any",
                    size: "small",
                    fluid: "",
                    "show-clear": "",
                    "append-to": "self",
                    "onUpdate:modelValue": (L) => O(S, L)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (m(!0), _(_e, null, Ke(l.value, (S) => (m(), G(Vt, {
                  key: S.id,
                  placement: S,
                  input: { board: e.board, target: S.target, selection: e.selection.find((L) => L.id === S.id)?.selection },
                  onFilter: (L) => W(S, L)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 8, ["aria-label"])
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (m(), _("div", po, [
        (m(!0), _(_e, null, Ke(e.selection, (S) => (m(), G(r(ze), {
          key: S.id,
          label: S.label,
          "icon-pos": "right",
          "aria-label": "Remove " + S.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (L) => h(S.id)
        }, {
          icon: Pe(() => [
            U(r(je), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (m(), G(r(ze), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: R[2] || (R[2] = (S) => i("apply", []))
        })) : K("", !0)
      ])) : K("", !0)
    ], 64));
  }
});
function Cn(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function go(e, t, n) {
  const a = await e.boardRead(t, "apply", n), i = (a.outcomes ?? []).find((s) => s.status !== "applied" && s.status !== "unchanged");
  if (i) {
    const s = i.findings?.[0]?.code ?? i.error?.code ?? i.status, o = new Ye({ code: s, retryable: !1 }, i.status === "denied" ? 403 : 409), c = s === "version_mismatch" ? "This changed. Open it again to review the latest version before saving." : i.findings?.[0]?.message;
    throw c && (o.message = c), o;
  }
  if (!a.outcomes?.length) throw new Ye({ retryable: !0 });
  return a;
}
const nn = 200, In = nn - Ct;
function yo(e, t, n) {
  if (e)
    for (let a = e.length - 1; a >= 0; a--) {
      const i = e[a];
      if (i.row <= t && i.row < n) return i;
    }
}
function Tn(e, t, n) {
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
  return [.../* @__PURE__ */ new Set([...e.statuses.map((o) => o.id), ...i.keys()])].map((o) => {
    const c = i.get(o);
    return {
      id: a ? JSON.stringify([a, o]) : o,
      state: o,
      title: e.statusLabels[o] ?? o,
      count: c?.count ?? 0,
      items: c?.items ?? [],
      after: c?.after,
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
      const c = JSON.stringify(o.value ?? null), f = a.get(c) ?? { value: o.value, buckets: [] };
      f.buckets.push({ ...o, value: s.value, field: "state" }), a.set(c, f);
    }
  const i = e.fields.find((s) => s.code === n);
  return a.size ? Array.from(a, ([s, o]) => {
    const c = o.value, f = c == null ? "No " + (i?.title ?? n) : i?.options?.find((v) => v.id === c)?.label ?? String(c);
    return { id: s, title: f, columns: Ht(e, o.buckets, t.as_of, ko(n, c)) };
  }) : [{ id: "", columns: Ht(e, [], t.as_of) }];
}
function So(e) {
  const t = /* @__PURE__ */ new Map(), n = de([]), a = de(), i = de([]), s = de(), o = de([void 0]), c = N(0), f = de(), v = N(!1), l = N(!1), h = de(/* @__PURE__ */ new Map()), $ = D(() => Lt(e.schema(), a.value)), O = Tt(), W = de([]), H = de(/* @__PURE__ */ new Set());
  let A = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map(), S = 0, L = 0, Ce = 0;
  const re = () => ({
    filters: n.value,
    saved: a.value,
    lanes: i.value,
    backlog: s.value,
    anchors: o.value,
    backlogIndex: c.value,
    visible: W.value,
    subgroupLimited: l.value,
    columnEdges: A,
    rowOffsets: R,
    sequence: L
  }), le = /* @__PURE__ */ new Map();
  let ae = e.firstView;
  function Be(w, E = !1) {
    ft(w) && (le.clear(), t.clear(), qe(), E || e.accessLost()), f.value = w;
  }
  function qe() {
    S++, O(), L = 0, a.value = void 0, W.value = [], H.value = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map(), i.value = [], s.value = void 0, o.value = [void 0], c.value = 0, f.value = void 0, l.value = !1, v.value = !1, h.value = /* @__PURE__ */ new Map();
  }
  const Re = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  ne([() => e.board().board_id, () => e.schema().generation, e.tab], ([w, E, F], [ue, Q, u]) => {
    w !== ue && (Ce = 0), w !== ue || E !== Q ? (le.clear(), t.clear()) : le.set(u, re()), n.value = [], qe();
    const b = le.get(F);
    b && (n.value = b.filters, a.value = b.saved, i.value = b.lanes, s.value = b.backlog, o.value = b.anchors, c.value = b.backlogIndex, W.value = b.visible, l.value = b.subgroupLimited, A = b.columnEdges, R = b.rowOffsets, L = b.sequence);
  }, { flush: "sync" }), ne(() => e.board().access.read, (w) => {
    w || (le.clear(), qe());
  }, { flush: "sync" }), ot(() => {
    S++, O();
  });
  function Se(w) {
    n.value = w, qe();
  }
  function Ie(w) {
    return Math.max(L, Ce, w ?? 0) || void 0;
  }
  const Le = (w) => w === "backlog" || !!e.sharedView?.();
  function be(w) {
    const E = e.tab();
    if (E !== "board" && !Le(E) || v.value) return;
    const F = Math.max(Ce, w ?? 0), ue = E !== "board" ? !!s.value && s.value.as_of >= F : !!i.value.length && i.value.every((Q) => Q.columns.every((u) => !W.value.length || W.value.includes(u.id) ? (u.asOf ?? 0) >= F : !0));
    !f.value && ue || he({ minSeq: w, revalidate: !1 });
  }
  async function he({ minSeq: w, revalidate: E, token: F } = { revalidate: !1 }, ue) {
    Ce = Math.max(Ce, w ?? 0), E && (le.clear(), t.clear());
    const Q = e.tab();
    if (Q !== "board" && !Le(Q)) return;
    const u = e.board();
    if (!u.access.read) {
      qe();
      return;
    }
    const b = Re(), C = O(), B = a.value, V = n.value, Z = Q === "board" || Q === "backlog" ? void 0 : e.sharedView?.(), se = !E && ae?.board === u.board_id && ae.tab === Q ? ae : void 0;
    ae = void 0, v.value = !0, f.value = void 0;
    try {
      const we = e.readView?.() ?? Ft(e.work, u.board_id), ve = Z ?? (!E && t.get(b) || await (se?.view ?? we(ln(Q === "board" ? "board" : "backlog"))));
      if (!C()) return;
      B && hn(u.board_id, e.schema().generation, B, V) !== hn(u.board_id, e.schema().generation, ve, V) && (i.value = [], s.value = void 0, o.value = [void 0], c.value = 0, A.clear(), R.clear()), t.set(b, ve);
      const xe = Qt(ve, V), ie = Ie(w), $e = F ? { min_seq: ie, token: F } : { min_seq: ie }, Me = se && !V.length ? await se.page : void 0;
      if (!C()) return;
      const Te = !F && Me && Me.as_of >= (ie ?? 0) ? Me : void 0;
      if (Q !== "board") {
        const Ve = ue ?? c.value, k = o.value[Ve], x = Xn, q = Mt(Te ?? (V.length || ve.view.group_by ? await e.work.boardRead(u.board_id, "query", { ...xe, limit: x, after: k, ...$e }) : await e.work.runView(ve.view_id, { limit: x, after: k, ...$e })));
        if (!C()) return;
        s.value = q, c.value = Ve, L = Math.max(L, q.as_of);
      } else {
        const Ve = i.value.flatMap((ke) => ke.columns), k = Ve.filter((ke) => W.value.includes(ke.id) && !H.value.has(ke.id)), x = ve.view.sub_group_by, q = !!Ve.length && !E && !x;
        if (q && !k.length) return;
        const Y = q ? rn(xe.where, { field: "state", op: "in", value: k.map((ke) => ke.state) }) : xe.where, ge = Math.min(nn, Math.max(Yn, ...k.map((ke) => ke.items.length))), Ue = { ...xe, where: Y, group_by: "state", sub_group_by: x, limit: ge, ...$e };
        let De = Te ?? (q || V.length ? await e.work.boardRead(u.board_id, "query", Ue) : await e.work.runView(ve.view_id, { limit: ge, ...$e }));
        if (!C()) return;
        const et = !!x && (De.group_limited === !0 || !!De.group_after);
        if (et && (De = await e.work.boardRead(u.board_id, "query", { ...Ue, sub_group_by: void 0 }), !C()))
          return;
        Mt(De);
        const Ge = xo(Lt(e.schema(), ve), De, et ? void 0 : x), st = new Map(Ve.map((ke) => [ke.id, ke])), tt = new Set(k.map((ke) => ke.id)), nt = await Promise.all(Ge.map(async (ke) => ({
          ...ke,
          columns: await Promise.all(ke.columns.map(async (ce) => {
            const Oe = st.get(ce.id);
            if (!Oe) return ce;
            if (H.value.has(ce.id) || q && !tt.has(ce.id)) return Oe;
            if (E || (ce.items = wo(ce, Oe)), Oe.items.length <= nn || ce.count <= ce.items.length) return ce;
            const d = R.get(ce.id) ?? 0, p = tt.has(ce.id) && d >= In ? yo(A.get(ce.id), d, Oe.items.length) : void 0, g = Oe.items.findIndex((y) => y.id === ce.items.at(-1)?.id) + 1, T = Tn(ce.items, Oe.items.slice(g || ce.items.length), ce.count);
            if (!p) return { ...ce, items: T, after: T.length < ce.count ? Oe.after : void 0 };
            const I = T.findIndex((y) => y.id === p.cursor.id) + 1 || p.row, P = Math.min(2 * Ct, Oe.items.length - p.row), J = Mt(await e.work.boardRead(
              u.board_id,
              "query",
              { ...gn(xe, { ...ce, after: p.cursor }, ie, P), ...$e }
            )), ee = Tn([...T.slice(0, I), ...J.items ?? []], T.slice(I + P), ce.count), fe = I + P >= T.length ? J.after : Oe.after;
            return { ...ce, items: ee, after: ee.length < ce.count ? fe : void 0 };
          }))
        })));
        if (!C()) return;
        const wt = new Map(i.value.flatMap((ke) => ke.columns.map((ce) => [ce.id, ce])));
        i.value = nt.map((ke) => ({
          ...ke,
          columns: ke.columns.map((ce) => {
            const Oe = wt.get(ce.id), d = Oe !== st.get(ce.id) || h.value.get(ce.id) === !0;
            return Oe && (d || H.value.has(ce.id)) ? Oe : ce;
          })
        })), l.value = et, L = Math.max(L, De.as_of);
      }
      a.value = ve;
    } catch (we) {
      C() && Be(we, E);
    } finally {
      C() && (v.value = !1);
    }
  }
  function ye(w, E) {
    const F = new Map(h.value);
    E === void 0 ? F.delete(w) : F.set(w, E), h.value = F;
  }
  async function j(w) {
    if (h.value.get(w.id) === !0 || !w.after || !a.value) return;
    const E = S, F = e.board().board_id, ue = w.after, Q = gn(Qt(a.value, n.value), w, Ie());
    ye(w.id, !0);
    try {
      const u = Mt(await e.work.boardRead(F, "query", Q));
      if (E !== S) return;
      const b = new Set(w.items.map((B) => B.id)), C = (u.items ?? []).filter((B) => !b.has(B.id));
      C.length && i.value.some((B) => B.columns.includes(w)) && A.set(w.id, [...A.get(w.id) ?? [], { row: w.items.length, cursor: ue }]), i.value = i.value.map((B) => ({
        ...B,
        columns: B.columns.map((V) => V === w ? {
          ...V,
          after: u.after,
          items: [...V.items, ...C]
        } : V)
      })), L = Math.max(L, u.as_of), ye(w.id);
    } catch (u) {
      if (E !== S) return;
      ye(w.id, u), ft(u) && Be(u);
    }
  }
  function oe(w, E) {
    const F = R.get(w) ?? 0;
    return R.set(w, E), E >= In && Math.floor(E / Ct) !== Math.floor(F / Ct);
  }
  function We(w) {
    return w.length ? v.value ? !0 : i.value.some((E) => E.columns.some((F) => w.includes(F.id) && (F.asOf ?? 0) < Ce)) : !1;
  }
  async function Je(w) {
    const E = s.value;
    if (!(v.value || !E)) {
      if (w === 1) {
        if (!E.after) return;
        o.value = [...o.value.slice(0, c.value + 1), E.after];
      } else if (!c.value) return;
      await he(void 0, c.value + w);
    }
  }
  return {
    context: $,
    saved: a,
    lanes: i,
    backlog: s,
    backlogIndex: c,
    error: f,
    fetching: v,
    paging: h,
    subgroupLimited: l,
    visible: W,
    held: H,
    select: Se,
    activate: be,
    refresh: he,
    more: j,
    pageBacklog: Je,
    visibleRow: oe,
    visibleNeedsRefresh: We
  };
}
const $o = ["aria-label"], Mo = {
  key: 0,
  class: "kanban-view-notice",
  role: "status"
}, Co = {
  key: 4,
  class: "kanban-board-pane"
}, Io = /* @__PURE__ */ Ne({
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
    const a = qt(), i = ht(() => import("./BacklogEditor-Dd3NTsFK.js")), s = ht(() => import("./BacklogTable-DfkNbWVQ.js")), o = e, c = n, f = de([]), v = /* @__PURE__ */ new Map(), l = N(""), h = N(), $ = N(), O = N(), W = de(), H = de(/* @__PURE__ */ new Set()), A = de(), R = de(), S = de(), L = D(() => o.board.access.read && o.board.access.write), Ce = D(() => un(o.schema.extensions, o.board.access)), re = So({
      board: () => o.board,
      schema: () => o.schema,
      tab: () => o.route.tab,
      work: o.work,
      firstView: o.firstView,
      readView: () => o.readView,
      sharedView: () => o.sharedView,
      accessLost: () => {
        S.value = void 0, R.value = void 0, c("accessLost"), ue(void 0, !0);
      }
    }), { context: le, lanes: ae, backlog: Be, backlogIndex: qe, error: Re, fetching: Se, paging: Ie, subgroupLimited: Le } = re, be = D(() => o.route.tab === "backlog" || !!o.sharedView), he = D(() => o.sharedView?.view.columns ?? re.saved.value?.view.columns), ye = D(() => ae.value.find((k) => k.id === l.value) ?? ae.value[0]), j = D((k) => {
      if (!o.board.access.read) return;
      const x = o.schema.generation;
      if (o.route.tab !== "board") return k?.generation === x ? k : void 0;
      if (ye.value) return { generation: x, lane: ye.value, context: le.value, paging: Ie.value };
    }), oe = D(() => ae.value.some((k) => k.columns.some((x) => x.count > 0))), We = vo({
      board: () => o.board.board_id,
      statuses: () => Lt(o.schema).statuses,
      counted: () => o.route.tab === "board" && ae.value.length && !f.value.length ? ae.value.flatMap((k) => k.columns.map(({ state: x, count: q }) => ({ state: x, count: q }))) : void 0,
      seen: () => be.value ? Be.value?.as_of : void 0,
      read: async (k) => {
        const x = o.readView ?? Ft(o.work, o.board.board_id), q = Qt(await x(ln("board")), []);
        return (Mt(await o.work.boardRead(o.board.board_id, "query", { ...q, group_by: "state", limit: 1, min_seq: k })).groups ?? []).map((ge) => ({ state: String(ge.value), count: ge.count }));
      }
    }), Je = D(() => {
      const k = new Set(le.value.fields.filter((x) => x.type === "principal").map((x) => x.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...be.value ? he.value ?? [] : []])].filter((x) => k.has(x));
    }), w = o.usePrincipalNames?.(() => ((be.value ? Be.value?.items : ye.value?.columns.filter((x) => re.visible.value.includes(x.id)).flatMap((x) => x.items)) ?? []).flatMap((x) => Je.value.map((q) => Zt(x.values[q]))));
    let E = !0;
    ot(() => {
      E = !1;
    });
    let F;
    function ue(k, x = !1, q) {
      (o.invalidate ?? F?.invalidate)?.(k, x, q);
    }
    t({ refresh: re.refresh, boardSummary: We }), ne(() => o.board.board_id, (k, x, q) => {
      if (o.invalidate) return;
      const Y = Un(async (Ue) => {
        Ue.revalidate && await o.revalidate?.(), E && o.board.board_id === k && await re.refresh(Ue);
      });
      F = Y;
      const ge = Kn(k, Y, () => Y.stop());
      Y.invalidate(), q(() => {
        ge(), Y.stop(), F === Y && (F = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let Q = !1;
    ba(() => {
      Q = !0;
    }), pa(() => {
      Q && (Q = !1, ue());
    });
    let u = !1;
    An(() => {
      u && !o.invalidate && ue(void 0, !0), u = !0;
    }), ne([() => o.board.board_id, () => o.schema.generation], () => {
      v.clear(), f.value = [], l.value = "";
    }), ne(() => o.route.tab, (k) => {
      f.value = v.get(k) ?? [], S.value = void 0, A.value = void 0, R.value = void 0, re.activate(o.sequence);
    }, { immediate: !0 }), ne(() => o.sharedView?.view_id, (k) => {
      k && re.activate(o.sequence);
    }), ne(() => o.schema.generation, () => ue()), ne(() => o.board.access.write, (k) => {
      k || (S.value = void 0, R.value = void 0);
    }), ne(Ce, (k) => {
      const x = new Set(k.map((Y) => Y.id)), q = f.value.filter((Y) => !Y.id.includes(":") || x.has(Y.id));
      q.length !== f.value.length && b(q);
    });
    function b(k) {
      v.set(o.route.tab, k), f.value = k, re.select(k.map((x) => x.selection)), re.activate(o.sequence);
    }
    function C(k) {
      const x = typeof k.state == "string" ? k.state : void 0;
      W.value = { item: k.id, status: x }, c("openIssue", k, se(k));
    }
    function B(k) {
      if (o.route.tab !== "board") return;
      const x = re.visible.value;
      re.visible.value = k, x.length && re.visibleNeedsRefresh(k.filter((q) => !x.includes(q))) && ue();
    }
    function V(k) {
      const x = re.held.value;
      x.size === k.length && k.every((q) => x.has(q)) || (re.held.value = new Set(k), x.size && !k.length && ue());
    }
    function Z(k, x) {
      o.route.tab === "board" && re.visibleRow(k, x) && ue();
    }
    ne(() => o.route.issue, async (k, x) => {
      if (k || !x) return;
      const q = W.value ?? { item: x };
      await Ze(), o.route.tab === "board" && $.value?.restore(q.item, q.status), be.value && O.value?.restore(q.item);
    });
    function se(k, x = "assignee") {
      return w?.(Zt(k.values[x]));
    }
    async function we(k) {
      const x = await ri(o.work, o.board.board_id, k, ["transitions"]), q = le.value.itemTypes.find((ge) => ge.id === x.item.type)?.process, Y = le.value.definitions.find((ge) => ge.id === q)?.transitions;
      return { ...x, transitions: x.transitions?.filter((ge) => !Y?.some((Ue) => Ue.id === ge.id && Ue.preparer)) };
    }
    function ve(k, x) {
      const q = le.value.itemTypes.find((Y) => Y.id === k.type)?.process;
      return le.value.definitions.find((Y) => Y.id === q)?.states.find((Y) => Y.id === x)?.require;
    }
    async function xe(k) {
      if (!L.value) return [];
      const x = await we(k.id);
      return !x.access.write || x.item.state !== k.state ? [] : [...new Set((x.transitions ?? []).filter((q) => Mn(
        x,
        { item: k.id, source: String(x.item.state), target: q.to },
        ve(k, q.to)
      )).map((q) => q.to))];
    }
    function ie(k, x) {
      const q = new Set(H.value);
      x ? q.add(k) : q.delete(k), H.value = q;
    }
    async function $e(k) {
      if (!L.value || H.value.has(k.item) || R.value) return { status: "rejected" };
      const x = o.board.board_id;
      ie(k.item, !0), A.value = void 0;
      try {
        const q = await we(k.item);
        if (!E || o.board.board_id !== x || !L.value) return { status: "rejected" };
        const Y = Mn(q, k, ve(q.item, k.target));
        if (!Y) throw new Error("Work does not currently allow this move. Check its status and required fields.");
        if (Y.required.length)
          return W.value = { item: k.item, status: k.source }, c("moveForm", { detail: q, plan: Y }), { status: "fields" };
        const ge = await Me(Cn(Y.operations));
        if (ge) return { status: "applied", sequence: ge.seq ?? ge.as_of };
      } catch (q) {
        o.board.board_id === x && (A.value = q);
      } finally {
        ie(k.item, !1);
      }
      return { status: "rejected" };
    }
    async function Me(k) {
      if (!L.value || R.value && R.value !== k) return;
      const x = k.ops[0].item, q = o.board.board_id;
      A.value = void 0, ie(x, !0);
      try {
        const Y = await go(o.work, q, k);
        return !E || o.board.board_id !== q ? void 0 : (R.value = void 0, S.value = void 0, ue(Y.seq ?? Y.as_of, !1, Y.token), Y);
      } catch (Y) {
        if (!E || o.board.board_id !== q) return;
        Y instanceof Ye && Y.retryable ? (R.value = k, await re.refresh()) : (R.value = void 0, ft(Y) && ue(void 0, !0)), A.value = Y;
      } finally {
        ie(x, !1);
      }
    }
    function Te(k) {
      !L.value || R.value || (A.value = void 0, S.value = k);
    }
    function Ve(k) {
      k.length && Me(Cn(k));
    }
    return (k, x) => e.board.access.read ? gt((m(), _("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      gt(te("div", {
        ref_key: "statusHost",
        ref: h,
        class: "kanban-status-host"
      }, null, 512), [
        [Ot, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || be.value ? (m(), G(ho, {
        key: 0,
        board: e.board.board_id,
        context: r(le),
        placements: Ce.value,
        selection: f.value,
        control: e.filterHost,
        onApply: b
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : K("", !0),
      r(Re) || A.value && !S.value ? (m(), _("div", {
        key: 1,
        class: Qe(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(Re) }]),
        role: "alert"
      }, [
        U(r(je), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        te("span", null, pe(r(it)(r(Re) || A.value).message), 1),
        r(Re) ? (m(), G(r(ze), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: x[0] || (x[0] = (q) => ue(void 0, !0))
        })) : K("", !0),
        R.value ? (m(), G(r(ze), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: H.value.size > 0,
          onClick: x[1] || (x[1] = (q) => Me(R.value))
        }, null, 8, ["disabled"])) : K("", !0),
        !r(Re) && !R.value ? (m(), G(r(ze), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: x[2] || (x[2] = (q) => A.value = void 0)
        }, {
          icon: Pe(() => [
            U(r(je), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : K("", !0)
      ], 2)) : K("", !0),
      r(Se) && !ye.value && !r(Be) ? (m(), G(Gn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading " + r(a).many + "…",
        compact: e.compact
      }, null, 8, ["variant", "label", "compact"])) : K("", !0),
      e.route.tab === "board" && ye.value ? (m(), _(_e, { key: 3 }, [
        r(Le) ? (m(), _("p", Mo, "Work could not load the swimlanes. Showing status columns.")) : K("", !0),
        !oe.value && f.value.length ? (m(), G(Bt, {
          key: 1,
          icon: "tabler:filter-off",
          role: "status",
          title: "No " + r(a).many + " match these filters.",
          cta: "Clear filters",
          onCta: x[3] || (x[3] = (q) => b([]))
        }, null, 8, ["title"])) : K("", !0),
        r(ae).length > 1 ? (m(), G(an, {
          key: 2,
          to: h.value,
          disabled: !h.value
        }, [
          U(r(Nt), {
            "model-value": ye.value.id,
            options: r(ae),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": x[4] || (x[4] = (q) => l.value = q)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : K("", !0)
      ], 64)) : K("", !0),
      j.value ? gt((m(), _("div", Co, [
        (m(), G(co, {
          ref_key: "boardViewport",
          ref: $,
          key: j.value.lane.id,
          active: e.route.tab === "board",
          columns: j.value.lane.columns,
          context: j.value.context,
          placements: Ce.value,
          writable: L.value,
          compact: e.compact,
          "pending-ids": H.value,
          paging: j.value.paging,
          destinations: xe,
          person: se,
          move: $e,
          "open-issue-state": e.openIssueState,
          "status-host": h.value,
          frozen: !!e.route.issue,
          unused: !oe.value,
          onCreate: x[5] || (x[5] = (q) => c("createIssue")),
          onVisible: B,
          onHold: V,
          onWindow: Z,
          onOpen: C,
          onMore: r(re).more,
          onPrefetch: x[6] || (x[6] = (q) => c("prefetchIssue", q)),
          onCancelPrefetch: x[7] || (x[7] = (q) => c("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "unused", "onMore"]))
      ], 512)), [
        [Ot, e.route.tab === "board" && (oe.value || !f.value.length)]
      ]) : K("", !0),
      (m(), G(Yt, { max: 1 }, [
        be.value && r(Be) ? (m(), G(r(s), {
          key: 0,
          ref_key: "backlogTable",
          ref: O,
          page: r(Be),
          "page-index": r(qe),
          label: e.sharedView?.title ?? "Backlog",
          columns: he.value,
          context: r(le),
          writable: L.value,
          "can-edit": !!e.fieldControl,
          fetching: r(Se),
          person: se,
          "pending-ids": H.value,
          onOpen: C,
          onPage: r(re).pageBacklog,
          onEdit: Te
        }, {
          empty: Pe(() => [
            U(Bt, {
              icon: "tabler:list-details",
              role: "status",
              title: "No " + r(a).many + (f.value.length ? " match these filters." : e.sharedView ? " in this view." : " in the backlog.")
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : K("", !0)
      ], 1024)),
      S.value && L.value && e.fieldControl ? (m(), G(r(i), {
        key: S.value.id,
        board: e.board.board_id,
        work: e.work,
        item: S.value,
        fields: r(le).fields,
        "field-control": e.fieldControl,
        pending: H.value.has(S.value.id),
        locked: !!R.value,
        "mutation-error": A.value,
        onClose: x[8] || (x[8] = (q) => S.value = void 0),
        onApply: Ve,
        onRetry: x[9] || (x[9] = (q) => R.value && Me(R.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : K("", !0)
    ], 8, $o)), [
      [Ot, e.route.tab === "board" || be.value]
    ]) : K("", !0);
  }
}), To = /* @__PURE__ */ Ne({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, n = D(() => t.item && mi(t.placements, t.item.type));
    return (a, i) => e.item && n.value ? (m(), _(_e, { key: 0 }, [
      (m(!0), _(_e, null, Ke(n.value.badges, (s) => (m(), G(Vt, {
        key: s.id,
        placement: s,
        input: { item: r(na)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (m(!0), _(_e, null, Ke(n.value.panels, (s) => (m(), G(Vt, {
        key: s.id,
        placement: s,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : K("", !0);
  }
}), _n = "/work-kanban", _o = /* @__PURE__ */ new Set(["board", "issue"]), qo = /^[a-z][a-z0-9_-]*$/;
function qn(e) {
  if (e)
    try {
      const t = decodeURIComponent(e);
      if (t !== "." && t !== ".." && !/[/\\\s?#]/u.test(t)) return t;
    } catch {
      return;
    }
}
function Ro(e) {
  if (!e) return { tab: "board" };
  const [t, n, ...a] = e.split("/"), i = qn(n);
  if (t !== "board" || !i) return;
  const s = a[0], o = s && !_o.has(s) && qo.test(s) ? s : "board", c = o === "board" ? a : a.slice(1);
  if (!c.length) return { board: i, tab: o };
  const f = qn(c[1]);
  if (c.length === 2 && c[0] === "issue" && f) return { board: i, tab: o, issue: f };
}
function ct({ board: e, tab: t, issue: n }) {
  if (!e) return "";
  const a = "board/" + encodeURIComponent(e), i = t === "board" ? a : a + "/" + t;
  return n ? i + "/issue/" + encodeURIComponent(n) : i;
}
function Rn(e, t) {
  return ct({ board: e, tab: "board", issue: t });
}
function Pn(e, t) {
  const n = Ro(e);
  return n?.issue && n.tab === "board" && t && t.board === n.board ? { ...n, tab: t.tab } : n;
}
function On(e, t, n) {
  return { board: t, tab: n.includes(e.tab) ? e.tab : "board" };
}
function Po(e) {
  const t = ct({ board: e.board, tab: e.tab });
  return { path: t, back: { within: t } };
}
const Oo = {
  class: "kanban-glyph-sprite",
  "aria-hidden": "true",
  focusable: "false"
}, Ao = ["id"], Bo = /* @__PURE__ */ Ne({
  __name: "GlyphSprite",
  setup(e) {
    return (t, n) => (m(), _("svg", Oo, [
      (m(!0), _(_e, null, Ke(r(gi), (a) => (m(), _("symbol", {
        id: r(ia)(a),
        key: a,
        viewBox: "0 0 24 24"
      }, [
        U(r(je), {
          icon: a,
          width: "24",
          height: "24"
        }, null, 8, ["icon"])
      ], 8, Ao))), 128))
    ]));
  }
}), Lo = {
  key: 0,
  class: "kx-system-tab-count"
}, Eo = /* @__PURE__ */ Ne({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (m(), G(r(xa), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: Pe(() => [
        U(r(ka), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Pe(() => [
            (m(!0), _(_e, null, Ke(e.items, (a) => (m(), G(r(wa), zn({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: Pe(() => [
                dt(pe(a.label), 1),
                a.count !== void 0 ? (m(), _("b", Lo, pe(a.count), 1)) : K("", !0)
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
}), Fo = { class: "kanban-chrome" }, zo = { class: "kx-head kanban-head" }, Vo = { class: "kx-head-icon" }, jo = { class: "kx-head-text" }, No = { class: "kanban-board-picker-actions" }, Wo = {
  key: 0,
  role: "alert"
}, Do = ["title"], Uo = { class: "kx-head-actions kanban-actions" }, Ko = { class: "kanban-head-create" }, Ho = /* @__PURE__ */ Ne({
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
    const n = qt(), a = e, i = t, s = N(), o = N(!1);
    ne(() => a.refreshing, (h, $, O) => {
      if (o.value = !1, !h) return;
      const W = setTimeout(() => {
        o.value = !0;
      }, 200);
      O(() => clearTimeout(W));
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
    function v(h) {
      s.value?.hide(), i("copy", h);
    }
    function l(h) {
      a.tabs.some(($) => $.value === h) && i("tab", h);
    }
    return (h, $) => (m(), _("div", Fo, [
      te("header", zo, [
        te("div", Vo, [
          U(r(je), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        te("div", jo, [
          $[6] || ($[6] = te("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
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
            "onUpdate:modelValue": $[3] || ($[3] = (O) => typeof O == "string" && i("select", O))
          }, {
            dropdownicon: Pe(() => [
              U(r(je), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Pe(() => [
              te("div", No, [
                e.pageError ? (m(), _("small", Wo, pe(e.pageError), 1)) : K("", !0),
                e.hasMore ? (m(), G(r(ze), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: $[0] || ($[0] = pt((O) => i("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : K("", !0),
                U(r(ze), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: pt(f, ["stop"])
                }, {
                  icon: Pe(() => [
                    U(r(je), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (m(), G(r(ze), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: $[1] || ($[1] = pt((O) => v("board"), ["stop"]))
                }, {
                  icon: Pe(() => [
                    U(r(je), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : K("", !0),
                e.issueOpen ? (m(), G(r(ze), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy " + r(n).one + " link",
                  onClick: $[2] || ($[2] = pt((O) => v("issue"), ["stop"]))
                }, {
                  icon: Pe(() => [
                    U(r(je), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["label"])) : K("", !0)
              ])
            ]),
            _: 1
          }, 8, ["model-value", "options", "title"]),
          e.summary ? (m(), _("p", {
            key: 0,
            class: "kx-head-sub",
            title: e.summary
          }, pe(e.summary), 9, Do)) : K("", !0)
        ]),
        te("div", Uo, [
          e.active && e.tab === "board" ? (m(), G(r(ze), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: $[4] || ($[4] = (O) => i("density"))
          }, {
            icon: Pe(({ class: O }) => [
              U(r(je), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: Qe(O),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : K("", !0),
          Pt(h.$slots, "open-key"),
          Pt(h.$slots, "filters"),
          e.active ? (m(), G(r(ze), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: o.value,
            disabled: e.refreshing,
            onClick: $[5] || ($[5] = (O) => i("refresh"))
          }, {
            icon: Pe(({ class: O }) => [
              U(r(je), {
                icon: "tabler:refresh",
                class: Qe(O),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : K("", !0),
          te("div", Ko, [
            Pt(h.$slots, "create-issue")
          ])
        ])
      ]),
      e.active || e.refreshing ? (m(), G(Eo, {
        key: 0,
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: a.tabs.map((O) => ({ ...O, controls: e.panel })),
        "onUpdate:value": l
      }, null, 8, ["value", "items"])) : K("", !0)
    ]));
  }
});
function Jo(e, t) {
  const n = e.trim().toUpperCase();
  return /^\d+$/.test(n) ? t && t + "-" + n : /^[A-Z][A-Z0-9]*-\d+$/.test(n) ? n : void 0;
}
const Go = ["aria-label"], Yo = ["id"], Xo = /* @__PURE__ */ Ne({
  __name: "OpenByKey",
  props: {
    prefix: {},
    resolve: { type: Function }
  },
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = qt(), a = e, i = t, s = jt(), o = N(""), c = N(""), f = N(!1), v = D(() => (a.prefix ?? "ABC") + "-12");
    ne(o, () => {
      c.value = "";
    });
    async function l() {
      if (f.value || !o.value.trim()) return;
      const h = Jo(o.value, a.prefix);
      if (!h) {
        c.value = "Type a key such as " + v.value + ".";
        return;
      }
      f.value = !0;
      try {
        i("open", await a.resolve(h)), o.value = "";
      } catch ($) {
        c.value = ft($) ? "There is no " + h + " on this board." : it($).message;
      } finally {
        f.value = !1;
      }
    }
    return (h, $) => (m(), _("form", {
      class: "kanban-open-key",
      role: "search",
      style: bt({ "--kanban-key-length": v.value.length }),
      "aria-label": "Open " + r(n).a + " by its key",
      onSubmit: pt(l, ["prevent"])
    }, [
      U(r(je), {
        icon: "tabler:hash",
        "aria-hidden": "true"
      }),
      U(r(Sa), {
        modelValue: o.value,
        "onUpdate:modelValue": $[0] || ($[0] = (O) => o.value = O),
        placeholder: v.value,
        "aria-label": r(n).One + " key",
        title: "Open " + r(n).a + " by its key",
        autocomplete: "off",
        spellcheck: "false",
        invalid: !!c.value,
        readonly: f.value,
        "aria-describedby": c.value ? r(s) : void 0,
        onKeydown: $[1] || ($[1] = ha((O) => o.value = "", ["esc"]))
      }, null, 8, ["modelValue", "placeholder", "aria-label", "title", "invalid", "readonly", "aria-describedby"]),
      c.value ? (m(), _("small", {
        key: 0,
        id: r(s),
        role: "alert"
      }, pe(c.value), 9, Yo)) : K("", !0)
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
const sa = ["board", "backlog"], Zo = /* @__PURE__ */ new Set([...sa, "issue"]);
function _t(e) {
  return e.target.slice(6);
}
function ra(e, t) {
  if (!t) return [];
  const n = new Set(e?.plugins?.filter((a) => a.active).map((a) => a.plugin));
  return un(e?.extensions, t).filter((a) => a.slot === "board_panel" && n.has(a.plugin) && !Zo.has(_t(a)) && !en(_t(a)));
}
function Gt(e, t, n = []) {
  return [...sa, ...n.map((a) => Et(a)), ...ra(e, t).map(_t)];
}
const Qo = 3;
function es(e, t, n, a) {
  let i = new Jt(t.boards), s, o;
  const c = Tt(), f = de([]), v = de(), l = de(), h = de(), $ = de(), O = N(!1), W = de(), H = N(!1), A = N(!1), R = de(), S = N(!0), L = de([]), Ce = N(!1), re = de(), le = D(() => Gt(l.value, v.value?.access, L.value)), ae = /* @__PURE__ */ new Map();
  function Be() {
    const w = v.value?.board_id;
    if (!(!w || !l.value))
      for (ae.delete(w), ae.set(w, { board: v.value, schema: l.value, readView: h.value }); ae.size > Qo; ) ae.delete(ae.keys().next().value);
  }
  function qe() {
    f.value = i.boards, S.value = i.hasMore;
  }
  function Re(w) {
    o !== w && (s?.(), o = w, s = w ? a(w, () => Le(!0, w), () => Se(w)) : void 0);
  }
  function Se(w) {
    v.value?.board_id === w && (c(), ae.delete(w), i.remove(w), qe(), Ie(), O.value = !1, W.value = void 0, H.value = !0);
  }
  function Ie() {
    v.value = void 0, l.value = void 0, h.value = void 0, $.value = void 0, Re();
  }
  async function Le(w = !1, E) {
    const F = e.value, ue = c();
    if (!F) {
      Ie();
      return;
    }
    const Q = E ?? F.board, u = Q !== v.value?.board_id || !v.value, b = u && !w && Q ? ae.get(Q) : void 0;
    u && (Be(), Ie()), b && (v.value = b.board, l.value = b.schema, h.value = b.readView, Re(b.board.board_id), F.board !== b.board.board_id && n({ path: ct(On(F, b.board.board_id, Gt(b.schema, b.board.access))) })), H.value = !1, W.value = void 0, O.value = !0;
    const C = w ? new Jt(t.boards) : i;
    let B;
    const V = F.tab === "board" ? "board" : F.tab === "backlog" ? "backlog" : void 0, Z = C.resolve(Q);
    function se(ie, $e) {
      if (!u || b || !V) return;
      const Me = $e(ln(V)), Te = Me.then((Ve) => {
        if (ue() && e.value?.tab === V) return si(t, V, Ve);
      });
      return Me.catch(() => {
      }), Te.catch(() => {
      }), { board: ie, tab: V, view: Me, page: Te };
    }
    const we = Q ? t.schema(Q) : void 0, ve = Q && (u && !b || w) ? Ft(t, Q) : void 0, xe = Q && ve ? se(Q, ve) : void 0;
    we?.catch(() => {
    });
    try {
      if (B = await Z, !ue()) return;
      if (i = C, qe(), !B) {
        Q && ae.delete(Q), Ie(), H.value = !!Q;
        return;
      }
      if (B.status && B.status !== "ready") {
        Re(), v.value = B, l.value = void 0, h.value = void 0;
        return;
      }
      const ie = we ?? t.schema(B.board_id), $e = ve ?? (u && !b || w ? Ft(t, B.board_id) : h.value);
      $.value = xe ?? ($e && se(B.board_id, $e)), Re(B.board_id);
      const Me = await ie;
      if (!ue()) return;
      if (h.value = $e, v.value = B, l.value = Me, !b && (!F.board || E && F.board !== B.board_id)) {
        const Te = On(F, B.board_id, Gt(Me, B.access));
        n({ path: ct(Te) });
      }
    } catch (ie) {
      if (!ue()) return;
      ft(ie) ? (Q && ae.delete(Q), Ie(), B && ie instanceof Ye && ie.status !== 401 ? i.remove(B.board_id) : i = new Jt(t.boards), qe(), H.value = !0) : W.value = ie;
    } finally {
      ue() && (O.value = !1);
    }
  }
  async function be() {
    if (A.value) return;
    const w = i;
    A.value = !0, R.value = void 0;
    try {
      await w.loadMore(), i === w && qe();
    } catch (E) {
      i === w && (R.value = E);
    } finally {
      A.value = !1;
    }
  }
  const he = Tt();
  ne(h, async (w) => {
    const E = he();
    if (L.value = [], Ce.value = !1, re.value = void 0, !!w)
      try {
        const F = await w.shared();
        E() && (L.value = F);
      } catch (F) {
        E() && (re.value = F);
      } finally {
        E() && (Ce.value = !0);
      }
  }), ne([() => e.value?.board, () => !!e.value], ([w, E]) => {
    (!E || !v.value || w !== v.value.board_id) && Le();
  }, { immediate: !0 }), ot(() => {
    c(), s?.();
  });
  function ye(w) {
    !v.value || !le.value.includes(w) || n({ path: ct({ board: v.value.board_id, tab: w }) });
  }
  function j(w, E = v.value?.board_id) {
    E && e.value && n({ path: Rn(E, w) });
  }
  let oe;
  ne(e, (w, E) => {
    oe = E;
  }, { flush: "sync" });
  function We() {
    const w = e.value;
    if (!w?.issue) return;
    const E = Po(w);
    n(oe && !oe.issue && ct(oe) === E.path ? E : { path: E.path });
  }
  function Je() {
    const w = v.value, E = e.value;
    if (!w || !E) return;
    const F = { ...E, board: w.board_id };
    return {
      board: `${_n}/${ct({ ...F, issue: void 0 })}`,
      issue: F.issue ? `${_n}/${Rn(w.board_id, F.issue)}` : void 0
    };
  }
  return {
    boards: f,
    board: v,
    schema: l,
    firstView: $,
    readView: h,
    sharedViews: L,
    sharedLoaded: Ce,
    sharedError: re,
    allowedTabs: le,
    loading: O,
    error: W,
    missing: H,
    paging: A,
    pagingError: R,
    hasMore: S,
    refresh: Le,
    loadMore: be,
    openTab: ye,
    openIssue: j,
    closeIssue: We,
    links: Je,
    select: (w) => w !== v.value?.board_id ? Le(!1, w) : void 0,
    created: (w) => Le(!0, w)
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
}, us = {
  key: 0,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, cs = {
  key: 1,
  class: "kanban-notice",
  role: "status"
}, ds = {
  key: 0,
  class: "kanban-visually-hidden",
  role: "status"
}, fs = /* @__PURE__ */ Ne({
  __name: "KanbanPage",
  setup(e) {
    const t = ht(() => import("./CreateIssue-DgxR4C9M.js")), n = ht(() => import("./FieldControl-AyalOmDG.js")), a = () => import("./IssueDrawer-CxmrBfht.js"), i = ht(a), s = ht(() => import("./NewBoardDialog-B7CtP_-E.js")), o = la(), c = jt(), f = ua(), v = N(), l = D((y) => {
      const M = Pn(v.value ?? o.value.route, y);
      return M?.board === y?.board && M?.tab === y?.tab && M?.issue === y?.issue ? y : M;
    });
    ne(() => o.value.route, () => {
      v.value = void 0;
    }, { flush: "sync" });
    function h(y) {
      const M = Pn(y.path, l.value);
      M?.board && (M.board === l.value?.board || M.board === j.value?.board_id) && (v.value = y.path), f("navigate", y);
    }
    const $ = Ta((y) => Vn.request(y)), O = N(!1), W = N(!1), H = N(!1), A = N(), R = N(""), S = N(!1), L = N(!1), Ce = N(), re = N(), le = N(), ae = N(), Be = N(), qe = N(), Re = D(() => {
      const y = qe.value?.openedItem;
      return y?.id === l.value?.issue ? y?.state : void 0;
    }), Se = N(), Ie = de(), Le = D(() => Ie.value?.item === l.value?.issue ? Ie.value?.plan : void 0);
    let be;
    const he = es(l, $, h, (y, M, z) => {
      const X = Un(async (me) => {
        if (me.revalidate && (await M(), await Ze()), be !== X || !Z.value) return;
        const Xe = Math.max(
          Se.value ?? 0,
          me.minSeq ?? 0,
          me.revalidate ? oe.value?.as_of ?? 0 : 0
        ) || void 0;
        me.revalidate && Se.value === Xe && qe.value?.refresh(Xe), Se.value = Xe, await Be.value?.refresh({ ...me, minSeq: Xe });
      });
      be = X;
      const Ae = Kn(y, X, z);
      return () => {
        Ae(), X.stop(), be === X && (be = void 0, Se.value = void 0, Ie.value = void 0);
      };
    }), { boards: ye, board: j, schema: oe, firstView: We, readView: Je, sharedViews: w, sharedLoaded: E, sharedError: F, allowedTabs: ue, loading: Q, error: u, missing: b, hasMore: C, paging: B, pagingError: V } = he, Z = D(() => !!l.value && j.value?.board_id === l.value.board && !!oe.value), se = D(() => w.value.find((y) => Et(y) === l.value?.tab)), we = D(() => l.value && !ue.value.includes(l.value.tab) && !(en(l.value.tab) && !E.value) ? l.value.tab : void 0), ve = D(() => l.value?.tab === "board" || l.value?.tab === "backlog" || !!se.value), xe = N(), ie = D(() => Z.value && (l.value?.issue || xe.value === j.value?.board_id) ? j.value?.board_id : void 0), $e = de(), Me = D(() => $e.value?.board === l.value?.board && $e.value?.item.id === l.value?.issue ? $e.value : void 0);
    let Te, Ve;
    function k() {
      clearTimeout(Ve), Ve = void 0;
    }
    function x(y) {
      if (k(), l.value?.issue) return;
      const M = j.value?.board_id;
      a().catch(() => {
      }), Ve = setTimeout(() => q(y, M), 80);
    }
    ot(k), ne(() => l.value?.tab, k);
    function q(y, M = j.value?.board_id, z) {
      if (!M || M !== j.value?.board_id) return;
      const X = j.value.access.write;
      if (!z && Te?.board === M && Te.issue === y && Te.writable === X && Te.sequence === Se.value) return;
      const Ae = Fa($, M, y, X, Se.value, z), me = { board: M, issue: y, writable: X, sequence: Se.value, result: Ae };
      Te = me, Ae.catch(() => {
        Te === me && (Te = void 0);
      });
    }
    function Y(y, M, z, X) {
      const Ae = Te;
      if (Ae?.board === y && Ae.issue === M && Ae.writable === z && Ae.sequence === X)
        return Ae.result;
    }
    function ge(y, M) {
      k(), q(y, M), he.openIssue(y, M);
    }
    function Ue(y, M) {
      j.value && ($e.value = { board: j.value.board_id, item: y, assignee: M }), ge(y.id);
    }
    ne([ie, () => l.value?.issue], ([y, M]) => {
      y && M ? q(M, y) : (k(), $e.value = void 0);
    }, { flush: "sync" }), ne(() => j.value?.board_id, () => {
      Te = void 0;
    }), ne(() => Z.value && j.value?.board_id, (y, M, z) => {
      if (!y) return;
      const X = le.value?.ownerDocument.defaultView;
      if (!X?.requestIdleCallback) return;
      let Ae = 0, me = !0;
      const Xe = X.requestAnimationFrame(() => {
        Ae = X.requestIdleCallback(() => {
          a().then(() => {
            me && (xe.value = y);
          }, () => {
          });
        }, { timeout: 600 });
      });
      z(() => {
        me = !1, X.cancelAnimationFrame(Xe), X.cancelIdleCallback(Ae);
      });
    });
    const De = /* @__PURE__ */ new Map();
    ne(() => j.value?.board_id, () => De.clear());
    function et(y) {
      const M = j.value?.board_id;
      if (!M) return Promise.reject(new Error("No board is open."));
      let z = De.get(y);
      return z || (z = $.boardRead(M, "get", { item: { key: y } }).then((X) => X.item.id), z.catch(() => De.delete(y)), De.set(y, z)), z;
    }
    const Ge = D(() => Ha(oe.value ? Lt(oe.value).itemTypes : []));
    Ja(() => Ge.value), Ea({ board: D(() => j.value?.board_id), schema: oe, resolve: et });
    const st = D(() => j.value ? un(oe.value?.extensions, j.value.access) : []), tt = D(() => ra(oe.value, j.value?.access)), nt = D(() => tt.value.find((y) => _t(y) === l.value?.tab)), wt = { board: "Board", backlog: "Backlog" }, ke = D(() => ue.value.map((y) => ({
      value: y,
      label: wt[y] ?? w.value.find((M) => Et(M) === y)?.title ?? tt.value.find((M) => _t(M) === y)?.title ?? y
    })));
    ne(l, () => {
      L.value = !1, R.value = "";
    }), ne(() => l.value?.issue, (y) => {
      y !== Ie.value?.item && (Ie.value = void 0);
    });
    let ce;
    ne(() => l.value?.issue, (y, M) => {
      if (y && !M) {
        const z = le.value?.getRootNode();
        let X = z instanceof ShadowRoot || z instanceof Document ? z.activeElement : void 0;
        if (X && le.value?.contains(X)) {
          for (; X.shadowRoot?.activeElement; ) X = X.shadowRoot.activeElement;
          X instanceof HTMLElement && (ce = X);
        }
      } else if (!y) {
        const z = ce;
        ce = void 0, Ze(() => {
          z?.isConnected && z.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), ne(() => j.value?.board_id, () => {
      H.value = !1, A.value = void 0;
    });
    let Oe = !1;
    An(() => {
      Oe && (be ? d(void 0, !0) : he.refresh(!0)), Oe = !0;
    });
    function d(y, M = !1, z) {
      be?.invalidate(y, M, z);
    }
    function p() {
      be ? d(void 0, !0) : he.refresh(!0);
    }
    function g(y) {
      ft(y) && d(void 0, !0);
    }
    function T({ detail: y, plan: M }) {
      Ie.value = { item: y.item.id, plan: M }, Ue(y.item);
    }
    function I(y) {
      const { id: M, key: z, type: X, state: Ae, version: me } = y;
      return { id: M, key: z, type: X, state: Ae, version: me, values: { title: _a(y) } };
    }
    function P(y, M, z) {
      d(M, !1, z), q(y, j.value?.board_id, z), ge(y);
    }
    function J() {
      A.value = j.value?.board_id, H.value = !0;
    }
    function ee() {
      W.value = !0, O.value = !0;
    }
    async function fe(y) {
      const M = he.links()?.[y];
      if (M)
        try {
          await navigator.clipboard.writeText(new URL(M, document.baseURI).href), R.value = y === "board" ? "Board link copied." : Ge.value.One + " link copied.";
        } catch {
          R.value = "Could not copy the link.";
        }
    }
    return (y, M) => (m(), _("section", {
      ref_key: "surface",
      ref: Ce,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": L.value,
      "data-issue-open": !!(qe.value && l.value?.issue)
    }, [
      U(Ho, {
        boards: r(ye),
        active: r(j),
        summary: Be.value?.boardSummary,
        tab: l.value?.tab,
        tabs: ke.value,
        panel: r(c),
        "has-more": r(C),
        paging: r(B),
        "page-error": r(V) ? r(it)(r(V)).message : void 0,
        "issue-open": !!l.value?.issue,
        compact: S.value,
        refreshing: r(Q),
        onSelect: r(he).select,
        onLoadMore: r(he).loadMore,
        onCreate: ee,
        onCopy: fe,
        onTab: r(he).openTab,
        onDensity: M[1] || (M[1] = (z) => S.value = !S.value),
        onRefresh: p
      }, Bn({ _: 2 }, [
        Z.value && r(j) ? {
          name: "open-key",
          fn: Pe(() => [
            (m(), G(Xo, {
              key: r(j).board_id,
              prefix: r(oe)?.key_prefix ?? r(j).key_prefix,
              resolve: et,
              onOpen: ge
            }, null, 8, ["prefix"]))
          ]),
          key: "0"
        } : void 0,
        Z.value && ve.value ? {
          name: "filters",
          fn: Pe(() => [
            te("div", {
              ref_key: "filterHost",
              ref: ae,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "1"
        } : void 0,
        Z.value && r(j) && r(oe) && r(j).access.write ? {
          name: "create-issue",
          fn: Pe(() => [
            U(r(ze), {
              type: "button",
              label: "Create " + Ge.value.one,
              onClick: J
            }, {
              icon: Pe(({ class: z }) => [
                U(r(je), {
                  icon: "tabler:plus",
                  class: Qe(z),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }, 8, ["label"]),
            A.value === r(j).board_id ? (m(), G(r(t), {
              visible: H.value,
              "onUpdate:visible": M[0] || (M[0] = (z) => H.value = z),
              key: r(j).board_id,
              board: r(j),
              schema: r(oe),
              work: r($),
              onCreated: P,
              onDenied: g
            }, null, 8, ["visible", "board", "schema", "work"])) : K("", !0)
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
          inert: L.value || void 0
        }, [
          te("div", {
            id: r(c),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": l.value?.tab ?? "Board"
          }, [
            R.value && !l.value?.issue ? (m(), _("div", is, pe(R.value), 1)) : K("", !0),
            r(u) ? (m(), _("div", os, [
              U(r(je), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              te("span", null, pe(r(it)(r(u)).message), 1),
              U(r(ze), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: M[2] || (M[2] = (z) => r(be) ? p() : r(he).refresh(!0))
              })
            ])) : K("", !0),
            l.value ? r(b) ? (m(), G(Bt, {
              key: 3,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "This board is no longer available in Kanban.",
              hint: "It was deleted, or it is not shared with you. Choose another board above."
            })) : !Z.value && r(Q) ? (m(), _("div", rs, [
              U(Gn, {
                variant: l.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: S.value
              }, null, 8, ["variant", "compact"])
            ])) : r(j) && !r(oe) && !r(u) ? (m(), _("div", ls, [
              M[9] || (M[9] = dt(" Work has not finished setting up this board. ", -1)),
              U(r(ze), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: M[3] || (M[3] = (z) => r(he).refresh(!0))
              })
            ])) : !r(j) && !r(u) ? (m(), G(Bt, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: ee
            })) : Z.value && l.value && r(j) && r(oe) ? (m(), _(_e, { key: 7 }, [
              (m(), G(Yt, { max: 3 }, [
                (m(), G(r(Io), {
                  ref_key: "views",
                  ref: Be,
                  key: r(j).board_id,
                  board: r(j),
                  schema: r(oe),
                  route: l.value,
                  work: r($),
                  "first-view": r(We),
                  "read-view": r(Je),
                  "shared-view": se.value,
                  sequence: Se.value,
                  "field-control": r(n),
                  "use-principal-names": r(La),
                  invalidate: d,
                  compact: S.value,
                  "filter-host": ae.value,
                  "open-issue-state": Re.value,
                  onOpenIssue: Ue,
                  onMoveForm: T,
                  onCreateIssue: J,
                  onPrefetchIssue: x,
                  onCancelPrefetch: k
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              l.value && r(en)(l.value.tab) && r(F) ? (m(), _("div", us, [
                te("span", null, pe(r(it)(r(F)).message), 1),
                U(r(ze), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: M[4] || (M[4] = (z) => r(he).refresh(!0))
                })
              ])) : we.value ? (m(), _("div", cs, " This view is not enabled for this board. ")) : (m(), G(Yt, {
                key: r(j).board_id,
                max: 2
              }, [
                nt.value ? (m(), G(Ua, {
                  key: nt.value.id,
                  placement: nt.value,
                  board: r(j),
                  sequence: Se.value,
                  onOpen: ge,
                  onChanged: d
                }, null, 8, ["placement", "board", "sequence"])) : K("", !0)
              ], 1024))
            ], 64)) : K("", !0) : (m(), _("div", ss, "This Kanban link is not valid."))
          ], 8, as)
        ], 8, ns),
        l.value?.issue ? (m(), _("div", ds, pe(R.value), 1)) : K("", !0),
        Z.value && l.value && r(j) && r(oe) ? (m(), _(_e, { key: 1 }, [
          ie.value ? (m(), G(r(i), {
            ref_key: "drawer",
            ref: qe,
            key: ie.value,
            board: r(j),
            schema: r(oe),
            work: r($),
            surface: re.value,
            "initial-issue": Y,
            issue: l.value.issue,
            "summary-item": Me.value?.item,
            "summary-assignee": Me.value?.assignee,
            sequence: Se.value,
            "planned-move": Le.value,
            "full-page": L.value,
            "copy-status": R.value,
            onClose: r(he).closeIssue,
            onOpen: ge,
            onChanged: d,
            onDenied: g,
            onCopy: M[5] || (M[5] = (z) => fe("issue")),
            onMoveFinished: M[6] || (M[6] = (z) => Ie.value = void 0),
            onFullPage: M[7] || (M[7] = (z) => L.value = z)
          }, {
            extensions: Pe(({ issue: z }) => [
              U(r(To), {
                board: r(j).board_id,
                item: I(z),
                placements: st.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : K("", !0)
        ], 64)) : K("", !0)
      ], 512),
      U(Bo),
      W.value ? (m(), G(r(s), {
        key: 0,
        visible: O.value,
        "onUpdate:visible": M[8] || (M[8] = (z) => O.value = z),
        work: r($),
        onCreated: r(he).created
      }, null, 8, ["visible", "work", "onCreated"])) : K("", !0)
    ], 8, ts));
  }
}), vs = { rootComponent: fs, plugins: [ca] }, Gs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: vs
}, Symbol.toStringTag, { value: "Module" }));
export {
  Zt as A,
  As as B,
  Bs as C,
  Es as D,
  Ii as E,
  Gn as F,
  sn as G,
  Fa as H,
  Fs as I,
  Ls as J,
  Ws as K,
  Tt as L,
  Ds as M,
  Is as N,
  Ia as O,
  Ts as P,
  it as Q,
  ri as R,
  Js as S,
  Gs as T,
  Ye as W,
  ki as _,
  _s as a,
  Aa as b,
  Ps as c,
  Vs as d,
  Ns as e,
  qa as f,
  js as g,
  Hs as h,
  qs as i,
  Ba as j,
  Mi as k,
  Us as l,
  La as m,
  zs as n,
  Eo as o,
  Xt as p,
  Ks as q,
  Rs as r,
  _n as s,
  _a as t,
  qt as u,
  Rn as v,
  yt as w,
  Os as x,
  ft as y,
  zt as z
};
