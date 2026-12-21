import { u as Bn, a as ca, b as da, P as fa } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as Ke, openBlock as m, createElementBlock as _, createElementVNode as Q, normalizeClass as tt, createVNode as D, unref as r, toDisplayString as pe, renderSlot as Bt, createTextVNode as vt, createCommentVNode as K, createBlock as G, createSlots as Ln, withCtx as Ae, shallowRef as ie, ref as j, onScopeDispose as st, shallowReactive as va, watch as te, inject as En, provide as Fn, resolveDynamicComponent as zn, computed as W, Fragment as Re, renderList as He, onErrorCaptured as ma, mergeProps as Vn, h as dn, nextTick as et, useId as Wt, onMounted as ba, Teleport as an, normalizeStyle as gt, isMemoSame as pa, withDirectives as kt, vShow as Lt, withModifiers as yt, defineAsyncComponent as wt, onDeactivated as ha, onActivated as ga, KeepAlive as Yt, withKeys as ya } from "vue";
import { api as jn, on as fn, loadByTagName as Nn, host as wa } from "@wippy-fe/proxy";
import { Icon as We } from "@iconify/vue";
import Fe from "primevue/button";
import Dt from "primevue/select";
import ht from "primevue/skeleton";
import ka from "primevue/menu";
import xa from "primevue/popover";
import Sa from "primevue/tab";
import $a from "primevue/tablist";
import Ma from "primevue/tabs";
import Ca from "primevue/inputtext";
const Ia = ["role"], Ta = { class: "kx-empty-title" }, _a = {
  key: 0,
  class: "kx-empty-sub"
}, It = /* @__PURE__ */ Ke({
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
      Q("div", {
        class: tt(["kx-empty-ico", e.tone])
      }, [
        D(r(We), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      Q("div", Ta, pe(e.title), 1),
      e.hint || t.$slots.hint ? (m(), _("p", _a, [
        Bt(t.$slots, "hint", {}, () => [
          vt(pe(e.hint), 1)
        ])
      ])) : K("", !0),
      e.cta ? (m(), G(r(Fe), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, Ln({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Ae(({ class: a }) => [
            D(r(We), {
              icon: e.ctaIcon,
              class: tt(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : K("", !0)
    ], 8, Ia));
  }
}), St = "/api/v1/work", qs = "kickside.work.kanban:pack", qa = "kickside.work.kanban:board_app";
class Ze extends Error {
  constructor(t, n) {
    super(n === 403 ? "You do not have access to do that." : n === 404 ? "That is no longer available." : n ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again."), this.status = n, this.name = "WorkError", this.code = t?.code ?? t?.details?.code ?? t?.kind, this.retryable = t?.retryable ?? t?.details?.retryable ?? (n === void 0 || n >= 500);
  }
  code;
  retryable;
}
function mt(e) {
  return e instanceof Ze && [401, 403, 404].includes(e.status ?? 0);
}
function Rs(e, t, n, a) {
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
function Ra(e) {
  async function t(a, i, s) {
    let o;
    try {
      o = await e(s === void 0 ? { method: a, url: i } : { method: a, url: i, data: s });
    } catch (f) {
      const v = f?.response;
      throw new Ze(v?.data, v?.status);
    }
    const u = o.data;
    if (u?.success !== !0 || u.data === void 0) throw new Ze(u, 200);
    return u.data;
  }
  function n(a, i, s = {}) {
    return t("post", `${St}/boards/${encodeURIComponent(a)}/${i}`, s);
  }
  return {
    // The boards Kanban opens, or with everyApp all boards the person can read.
    boards(a, i) {
      const s = `${i ? "" : `ui_app=${encodeURIComponent(qa)}&`}include_counts=false&limit=50`, o = a === void 0 ? "" : "&after=" + encodeURIComponent(a);
      return t("get", `${St}/boards?${s}${o}`);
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
function ot(e) {
  const t = e instanceof Ze ? e.code : void 0, n = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
  return {
    message: (n && Object.hasOwn(vn, n) ? vn[n] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: n
  };
}
function qt() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
function xt(e) {
  if (Array.isArray(e)) return e;
  if (e === void 0 || Object.keys(e).length === 0) return [];
  throw new Error("Work returned an invalid collection.");
}
function Ps(e, t, n) {
  const a = ie([]), i = ie(), s = ie(), o = j(!1), u = j(!1), f = j(!1), v = qt();
  let c = !1;
  function g() {
    v(), a.value = [], i.value = void 0, s.value = void 0, o.value = !1, u.value = !1, f.value = !1;
  }
  async function S(O = !1) {
    const N = O ? i.value : void 0;
    if (O && (f.value || N === void 0)) return;
    const X = v();
    c = O, f.value = !0, s.value = void 0;
    try {
      const R = await e(N);
      if (!X()) return;
      const A = new Map((O ? a.value : []).map((k) => [t(k), k]));
      for (const k of xt(R.rows)) A.set(t(k), k);
      a.value = Array.from(A.values()), i.value = R.after, u.value = R.incomplete === !0, o.value = !0;
    } catch (R) {
      if (!X()) return;
      mt(R) && (a.value = [], i.value = void 0, o.value = !1, u.value = !1, n?.(R)), s.value = R;
    } finally {
      X() && (f.value = !1);
    }
  }
  return st(g), { rows: a, after: i, error: s, pending: f, loaded: o, incomplete: u, reset: g, load: S, retry: () => S(c) };
}
const Os = 20, As = ["description", "acceptance_criteria"], Wn = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function Bs(e) {
  return e.compiled;
}
function Pa(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function Ls(e, t) {
  const n = e.processes.find((i) => i.id === e.item_types.find((s) => s.id === t.type)?.process), a = (i) => n?.states.find((s) => s.id === i)?.name ?? i.replaceAll("_", " ");
  return typeof t.state == "string" ? a(t.state) : Object.values(t.state).map(a).join(", ");
}
function Oa(e, t, n = []) {
  const a = new Map(e.fields.map((s) => [s.code, s])), i = /* @__PURE__ */ new Set([...n, ...Wn, ...t?.fields ?? []]);
  return Array.from(i).flatMap((s) => {
    const o = a.get(s);
    return o && t?.fields.includes(s) ? [o] : [];
  });
}
function Es(e, t) {
  const n = e.item_types.find((s) => s.id === t.type), i = e.processes.find((s) => s.id === n?.process)?.states.find((s) => s.id === t.state)?.require;
  return Oa(e, n, i).filter((s) => Object.hasOwn(t.value_states, s.code));
}
function Fs(e) {
  return Wn.includes(e.code);
}
function Xt(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function zs(e, t, n, a) {
  const i = t.access.write && xt(t.transitions).find((v) => v.id === n && v.region === a);
  if (!i) return;
  const s = e.item_types.find((v) => v.id === t.item.type), u = e.processes.find((v) => v.id === s?.process)?.states.find((v) => v.id === i.to), f = new Set([...xt(i.require), ...u?.require ?? []].filter((v) => !Xt(t.item.values[v])));
  return e.fields.filter((v) => f.has(v.code) && t.field_edit?.[v.code] !== "field_denied" && (t.field_edit?.[v.code] === "editable" || v.transition_only));
}
function Aa(e, t, n = []) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const a = e.when;
  if (a?.rel === "blocks" && a.dir === "inward" && a.where?.field === "category" && a.where.op === "nin" && a.where.value?.length === 2 && a.where.value.includes("completed") && a.where.value.includes("canceled")) {
    if (a.q === "some") return "Nothing blocks this yet.";
    if (a.q === "none") return n.length ? "Still blocked by " + n.join(", ") + "." : "Resolve or remove what blocks this first.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function Vs(e, t, n = []) {
  if (!t.access.write) return [];
  const { type: a, state: i } = t.item, s = e.processes.find((g) => g.id === e.item_types.find((S) => S.id === a)?.process), o = xt(s?.transitions), u = xt(t.transitions).filter((g) => !o.some((S) => S.id === g.id && S.preparer)), f = u.map((g) => ({ edge: g }));
  if (!s) return f;
  const v = new Set(s.states.flatMap(({ run: g }) => [g?.on_pass, g?.on_fail, g?.on_cancel, g?.on_exhausted])), c = typeof i == "string" ? [[void 0, i]] : Object.entries(i);
  for (const [g, S] of c) {
    const O = s.states.find((N) => N.id === S)?.kind;
    for (const N of o) {
      if (N.preparer || N.people === !1 || N.people !== !0 && (N.auto || v.has(N.id)) || !N.any && !xt(N.from).includes(S) || u.some((A) => A.id === N.id && A.region === g)) continue;
      const R = O !== "gate" && O !== "parallel" && N.when?.rel === "blocks" && N.when.dir === "inward" && N.when.q === "some";
      f.push({ edge: { ...N, region: g }, reason: Aa(N, O, n), ...R ? { needsBlocker: R } : {} });
    }
  }
  return f;
}
function js(e, t, n) {
  const a = {}, i = [];
  for (const s of n) {
    const o = t[s];
    JSON.stringify(o) !== JSON.stringify(e[s]) && (Xt(o) ? a[s] = o : Xt(e[s]) && i.push(s));
  }
  return { ...Object.keys(a).length ? { values: a } : {}, ...i.length ? { clear: i } : {} };
}
function Ns(e, t, n) {
  return n.filter((a) => !a.kind.startsWith("comment") && !(a.field && a.seq === t.created_seq)).map((a) => a.kind === "state" ? { entry: { ...a, before: mn(a.before), after: mn(a.after) }, field: Ba(e) } : { entry: a, field: a.field ? e.fields.find((i) => i.code === a.field) : void 0 });
}
function Ba(e) {
  return { code: "state", title: "Status", form: "enum", options: [...new Map(e.processes.flatMap((n) => n.states).map((n) => [n.id, n.name]))].map(([n, a]) => ({ id: n, label: a })) };
}
function mn(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? Object.values(e) : e;
}
class Dn extends Ze {
  constructor(t, n) {
    super({ code: t?.code ?? n, retryable: !1 }, 200), this.finding = t;
  }
}
function La(e) {
  const t = e.outcomes.find((n) => n.rolled_back || !["applied", "unchanged"].includes(n.status));
  if (t || !e.applied && !e.outcomes.length) {
    const n = e.outcomes.find((a) => a.findings?.length && !a.rolled_back) ?? t;
    throw new Dn(n?.findings?.[0], n?.status);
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
function Ea(e, t) {
  const n = ot(e), a = n.code, i = e instanceof Dn && t?.fields.find((u) => u.code === e.finding?.field), s = a !== void 0 && Object.hasOwn(bn, a), o = s ? bn[a] : n.message;
  return { code: s ? void 0 : a, message: i ? `${i.title}. ${o}` : o };
}
const Ws = {
  overlayStyle: { width: "min(24rem, calc(100vw - 2rem))" }
}, Ds = { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" };
function Us(e, t, n) {
  return e.pending.value ? t : e.error.value ? Ea(e.error.value).message : n;
}
class Ks {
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
      throw a instanceof Ze && a.retryable || (this.pending = void 0), a;
    }
  }
}
function Fa(e) {
  if (e && typeof e == "object" && "kind" in e && "id" in e) return e;
}
function pn(e) {
  const t = typeof e == "string" ? { kind: "user", id: e } : Fa(e);
  if (t?.id && (t.kind === "user" || t.kind === "group")) return { type: t.kind, id: t.id };
}
function za(e) {
  const t = va(/* @__PURE__ */ new Map()), n = (i) => i.type + ":" + i.id, a = /* @__PURE__ */ new Set();
  return te(e, async (i) => {
    const s = /* @__PURE__ */ new Map();
    for (const u of i.flatMap((f) => Array.isArray(f) ? f : [f])) {
      const f = pn(u);
      f && !t.has(n(f)) && !a.has(n(f)) && s.set(n(f), f);
    }
    const o = Array.from(s.keys());
    for (const u of o) a.add(u);
    for (let u = 0; u < o.length; u += 50) {
      const f = o.slice(u, u + 50);
      try {
        const { data: v } = await jn.post("/api/v1/principals/resolve", { refs: f.map((c) => s.get(c)) });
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
const Un = Symbol("kanban-markdown");
function Va(e) {
  Fn(Un, e);
}
function Hs() {
  const e = En(Un);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function ja(e, t, n, a = !1, i, s) {
  return e.boardRead(t, "get", {
    item: { id: n },
    ...a ? { include: ["transitions"] } : {},
    ...i === void 0 ? {} : { min_seq: i },
    ...s ? { token: s } : {}
  });
}
function Js(e, t, n) {
  return e.boardRead(t, "get", { item: { key: n } });
}
async function Gs(e, t, n) {
  return Na(await e.boardRead(t, "query", n));
}
function Na(e) {
  if (e.reindexing || e.incomplete) throw new Ze({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function Ys(e, t, n) {
  return e.boardRead(t, "apply", { ...n, mode: "atomic" }).then(La);
}
function Kn(e) {
  let t, n, a = !1, i = !1, s = !1, o = !1, u = -1 / 0, f;
  function v() {
    o || s || !i || f !== void 0 || (f = setTimeout(async () => {
      f = void 0, i = !1, s = !0, u = Date.now();
      const S = { minSeq: t, revalidate: a, ...n ? { token: n.value } : {} };
      n = void 0, a = !1;
      try {
        await e(S);
      } finally {
        s = !1, v();
      }
    }, n ? 0 : Math.max(0, 1e3 - (Date.now() - u))));
  }
  function c(S, O = !1, N) {
    S !== void 0 && (!Number.isSafeInteger(S) || S < 0) || !O && !N && S !== void 0 && t !== void 0 && S <= t || (N && (S ?? 0) >= (n?.seq ?? 0) && (n = { value: N, seq: S ?? 0 }, clearTimeout(f), f = void 0), a ||= O, S !== void 0 && (t = Math.max(t ?? 0, S)), i = !0, v());
  }
  function g() {
    o = !0, clearTimeout(f);
  }
  return { invalidate: c, stop: g };
}
function $t(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Wa(e, t) {
  return e;
}
function Da(e, t, n) {
  if (t !== void 0 && !t) return null;
  const a = $t(e) ? e : {}, i = [
    a,
    $t(a.data) ? a.data : null,
    $t(a.payload) ? a.payload : null,
    $t(a.detail) ? a.detail : null
  ].filter(Boolean);
  for (const s of i) {
    if (s.event !== "component.meta.changed" && s.event !== "component.deleting" && s.event !== "component.deleted") continue;
    const o = String(s.component_id || ""), u = String(a.topic || s.topic || "");
    if (t === void 0) {
      if (!o && (!u.startsWith("component.") || u === "component.")) continue;
    } else if (o && o !== t || !o && u !== `component.${t}`) continue;
    const f = o || t || u.slice(10);
    return s.event === "component.deleting" && typeof s.deletion_job_id == "string" && s.deletion_job_id ? { event: s.event, component_id: f, deletion_job_id: s.deletion_job_id } : s.event !== "component.meta.changed" ? { event: s.event, component_id: f } : {
      event: "component.meta.changed",
      component_id: f,
      meta: Wa($t(s.meta) ? s.meta : {}),
      deleted: Array.isArray(s.deleted) ? s.deleted.map(String) : []
    };
  }
  return null;
}
function Ua(e, t) {
  const n = Da(e, t);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function Hn(e, t, n) {
  const a = () => t.invalidate(void 0, !0), i = fn("component." + e, (o) => {
    Ua(o, e) ? n() : a();
  }), s = fn("@reconnect", a);
  return () => {
    i(), s();
  };
}
const Ka = {
  key: 1,
  class: "kanban-plugin-state",
  role: "status"
}, Ha = {
  key: 2,
  class: "kanban-plugin-state",
  role: "status"
}, Ja = /* @__PURE__ */ Ke({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = j(), s = j(!1), o = j(!1);
    te(() => n.placement.tag, async (v, c, g) => {
      let S = !0;
      if (g(() => {
        S = !1;
      }), i.value = void 0, o.value = !1, s.value = !!v, !!v)
        try {
          await Nn(v), S && (i.value = v);
        } catch {
          S && (o.value = !0);
        } finally {
          S && (s.value = !1);
        }
    }, { immediate: !0 });
    function u(v) {
      typeof v.detail?.itemId == "string" && v.detail.itemId && a("open", v.detail.itemId);
    }
    function f(v) {
      const c = v.detail?.seq;
      a("changed", typeof c == "number" && Number.isSafeInteger(c) && c >= 0 ? c : void 0);
    }
    return (v, c) => i.value && !o.value ? (m(), G(zn(i.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: u,
      onBoardChanged: f,
      onError: c[0] || (c[0] = (g) => o.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : s.value ? (m(), _("p", Ka, "Loading " + pe(e.placement.title) + "…", 1)) : (m(), _("p", Ha, pe(e.placement.title) + " is temporarily unavailable.", 1));
  }
});
function Ga(e) {
  return /[^aeiou]y$/i.test(e) ? e.slice(0, -1) + "ies" : e + (/(s|x|z|ch|sh)$/i.test(e) ? "es" : "s");
}
function Jn(e) {
  const t = /^.[A-Z]/.test(e) ? e : e[0].toLowerCase() + e.slice(1);
  return { one: t, many: Ga(t), One: e, a: (/^[aeiou]/i.test(t) ? "an " : "a ") + t };
}
const on = Jn("Issue");
function Ya(e) {
  const t = e.filter((n) => !n.plugin);
  return t.length === 1 && t[0].title ? Jn(t[0].title) : on;
}
const Gn = Symbol("kanban-noun");
function Xa(e) {
  Fn(Gn, W(() => e() ?? on));
}
function Pt() {
  return En(Gn, () => W(() => on), !0);
}
const Za = ["data-variant"], Qa = { class: "kanban-visually-hidden" }, ei = {
  key: 0,
  class: "kanban-skeleton-board",
  "aria-hidden": "true"
}, ti = { class: "kanban-column-head" }, ni = { class: "kanban-skeleton-cards" }, ai = {
  key: 1,
  class: "kanban-skeleton-issue",
  "aria-hidden": "true"
}, ii = {
  key: 2,
  class: "kanban-skeleton-rows",
  "aria-hidden": "true"
}, Yn = /* @__PURE__ */ Ke({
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
      Q("span", Qa, pe(e.label), 1),
      e.variant === "board" ? (m(), _("div", ei, [
        (m(), _(Re, null, He(5, (a) => Q("div", {
          key: a,
          class: "kanban-skeleton-lane"
        }, [
          Q("div", ti, [
            D(r(ht), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          Q("div", ni, [
            (m(), _(Re, null, He(4, (i) => D(r(ht), {
              key: i,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (m(), _("div", ai, [
        D(r(ht), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (m(), _(Re, null, He(6, (a) => D(r(ht), {
          key: a,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        D(r(ht), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (m(), _("div", ii, [
        (m(!0), _(Re, null, He(e.rows, (a) => (m(), G(r(ht), {
          key: a,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, Za));
  }
});
function ft(e) {
  return Array.isArray(e) ? e : [];
}
function oi(e) {
  const n = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((a) => a && "field" in a && a.field === "type");
  if (n && "value" in n) {
    if (n.op === "in" && Array.isArray(n.value)) return new Set(n.value);
    if (n.op === "eq") return /* @__PURE__ */ new Set([n.value]);
  }
}
function Ft(e, t) {
  const n = oi(t), a = ft(e.compiled.item_types).filter((c) => n ? n.has(c.id) : !c.plugin), i = new Set(a.map((c) => c.process)), s = ft(e.compiled.processes), o = /* @__PURE__ */ new Set(), u = s.filter((c) => i.has(c.id)).flatMap((c) => c.states).filter((c) => !o.has(c.id) && !!o.add(c.id)), f = ft(e.compiled.fields), v = f.find((c) => c.code === "priority");
  return {
    itemTypes: a,
    statuses: u,
    fields: f,
    definitions: s,
    typeLabels: Object.fromEntries(a.map((c) => [c.id, c.title])),
    statusLabels: Object.fromEntries(u.map((c) => [c.id, c.name || c.id])),
    priorityLabels: Object.fromEntries((v?.options ?? []).map((c) => [c.id, c.label ?? c.id]))
  };
}
function hn(e, t) {
  const n = new Set(t);
  for (const a of n) for (const i of ft(e.transitions)) !i.any && ft(i.from).includes(a) && n.add(i.to);
  return n;
}
function Xn(e) {
  const t = new Set(e.itemTypes.map((i) => i.process)), n = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  for (const i of e.definitions.filter((s) => t.has(s.id))) {
    const s = hn(i, i.states.flatMap((u) => ft(u.regions).map((f) => f.initial))), o = hn(i, [i.initial, ...ft(i.transitions).filter((u) => u.any).map((u) => u.to)]);
    for (const { id: u } of i.states) (s.has(u) && !o.has(u) ? a : n).add(u);
  }
  return e.statuses.map((i) => i.id).filter((i) => n.has(i) || !a.has(i));
}
function si(e) {
  return ["key", "number"].includes(e.index) && e.access?.read === void 0;
}
function sn(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" || e?.category === "done" || e?.id === "done" ? "success" : e?.category === "started" ? "info" : "secondary";
}
function Xs(e, t) {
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
const ri = [{ field: "rank" }], Tt = 20, Zn = 10, Qn = 25;
function rn(...e) {
  const t = e.flatMap((n) => n ? "and" in n ? n.and : [n] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function Qt(e, t) {
  const { where: n, scopes: a, order: i } = e.view, s = rn(n, ...t.map((u) => u.where)), o = [...a ?? [], ...t.flatMap((u) => u.scope ? [u.scope] : [])];
  return {
    ...s ? { where: s } : {},
    ...o.length ? { scopes: o } : {},
    order: i ?? ri
  };
}
function gn(e, t, n, a) {
  return JSON.stringify([e, t, n.view_id, n.view, a]);
}
function yn(e, t, n, a = Tt) {
  return {
    ...e,
    where: rn(e.where, { field: "state", op: "eq", value: t.state }, t.lane),
    after: t.after,
    min_seq: n,
    limit: a
  };
}
const li = /* @__PURE__ */ new Set(["kanban_list", "kanban_table"]), ea = "view-";
function zt(e) {
  const t = ea + e.view_id;
  return /^[a-z][a-z0-9_-]*$/.test(t) ? t : void 0;
}
function en(e) {
  return e.startsWith(ea);
}
function Vt(e, t) {
  const n = /* @__PURE__ */ new Map(), a = [];
  let i, s = !1, o;
  async function u() {
    const c = await e.boardRead(t, "list_views", { limit: 50, after: i });
    for (const g of Array.isArray(c.views) ? c.views : []) {
      if (!("view" in g)) continue;
      const S = g.view?.type;
      (S === "kanban_board" || S === "kanban_backlog") && !n.has(S) && n.set(S, g), li.has(S) && !g.view.boards && zt(g) && a.push(g);
    }
    i = c.after, s = !i;
  }
  async function f() {
    o ??= u().finally(() => {
      o = void 0;
    }), await o;
  }
  async function v(c) {
    for (; !n.has(c) && !s; ) await f();
    const g = n.get(c);
    if (g) {
      if (g.view.boards || c === "kanban_board" && g.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return g;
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
function ui(e, t, n) {
  if (!(t === "backlog" && n.view.group_by))
    return e.runView(n.view_id, { limit: t === "board" ? Zn : Qn });
}
function Ct(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function ci(e, t, n, a) {
  return e.boardRead(t, "get", { item: { id: n }, include: a });
}
function jt(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const Kt = /* @__PURE__ */ new Map();
function di(e) {
  let t = Kt.get(e);
  return t || (t = Nn(e).catch((n) => {
    throw Kt.delete(e), n;
  }), Kt.set(e, t)), t;
}
const Nt = /* @__PURE__ */ Ke({
  __name: "ExtensionElement",
  props: {
    placement: {},
    input: {}
  },
  emits: ["filter"],
  setup(e, { emit: t }) {
    const n = e, a = t, i = j(), s = j(!1), o = W(() => Object.fromEntries(Object.entries(n.input).map(([u, f]) => [
      "^" + u,
      f != null && typeof f == "object" ? JSON.stringify(f) : f
    ])));
    return te(() => n.placement.tag, async (u, f, v) => {
      let c = !0;
      if (v(() => {
        c = !1;
      }), i.value = void 0, s.value = !1, !!u)
        try {
          await di(u), c && (i.value = u);
        } catch {
          c && (s.value = !0);
        }
    }, { immediate: !0 }), ma(() => (s.value = !0, !1)), (u, f) => i.value && !s.value ? (m(), G(zn(i.value), Vn({ key: 0 }, o.value, {
      onWorkFilter: f[0] || (f[0] = (v) => a("filter", v.detail))
    }), null, 16)) : K("", !0);
  }
}), fi = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, ta = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, vi = ["card_badge", "drawer_panel", "board_panel", "filter"], mi = ["read", "write", "delete", "admin"], bi = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function ut(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function at(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function pi(e) {
  return !ut(e) || !at(e.id) || !ta.test(e.id) || !at(e.title) || !at(e.plugin) || !at(e.slot) || !vi.includes(e.slot) || !at(e.access) || !mi.includes(e.access) || !Number.isSafeInteger(e.order) || !at(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!at(e.tag) || !fi.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function un(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const n = e.filter(pi).sort((s, o) => s.order - o.order || (s.id < o.id ? -1 : s.id === o.id ? 0 : 1)), a = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  return n.filter((s) => {
    const o = s.slot === "board_panel" ? s.target : s.id, u = a.get(s.slot) ?? 0;
    return !t[s.access] || i.has(o) || u >= 16 ? !1 : (i.add(o), a.set(s.slot, u + 1), !0);
  });
}
function na(e, t) {
  const n = e.filter((a) => a.slot === "card_badge" && aa(a, t));
  return { visible: n.slice(0, 2), overflow: n.slice(2) };
}
function aa(e, t) {
  return e.target === "item" || e.target === "item:" + t;
}
function hi(e, t) {
  return {
    panels: e.filter((n) => n.slot === "drawer_panel" && aa(n, t)),
    badges: na(e, t).overflow
  };
}
function ia(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: jt(e) };
}
function _t(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((n) => _t(n, t + 1)) : ut(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([n, a]) => /^[a-zA-Z][\w]*$/.test(n) && _t(a, t + 1));
}
function gi(e, t) {
  if (e.slot !== "filter" || !ut(t)) return;
  const n = e.target.indexOf(":"), a = e.target.slice(0, n), i = e.target.slice(n + 1);
  if (a === "scope")
    return t.id !== i || !ut(t.where) || !_t(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(ut) ? void 0 : { scope: { id: i, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !at(t.field) || !ta.test(t.field) || !at(t.op) || !bi.has(t.op))) {
    if (a === "field" && t.field === i && _t(t.value))
      return { where: { field: i, op: t.op, value: t.value } };
    if (a === "operand" && ut(t.value) && Object.keys(t.value).length === 1) {
      const s = t.value.$operand;
      return !ut(s) || s.id !== i || !_t(s) ? void 0 : { where: { field: t.field, op: t.op, value: { $operand: s } } };
    }
  }
}
const oa = {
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
function yi(e) {
  return oa[e] ?? "tabler:ticket";
}
const wn = ["blue", "violet", "amber", "success", "info"];
function kn(e) {
  let t = 0;
  for (const n of e) t = Math.imul(t, 31) + n.charCodeAt(0) | 0;
  return wn[Math.abs(t) % wn.length];
}
function wi(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const ki = [
  .../* @__PURE__ */ new Set([
    ...Object.values(oa),
    ...Object.values(tn),
    "tabler:ticket",
    "tabler:flag",
    "tabler:user",
    "tabler:grip-vertical"
  ])
];
function sa(e) {
  return "kanban-glyph-" + e.replace(/[^a-z0-9]+/gi, "-");
}
const bt = ({ name: e }) => dn(
  "svg",
  { class: "kanban-glyph", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
  [dn("use", { href: "#" + sa(e) })]
);
bt.props = ["name"];
const xi = {
  key: 0,
  class: "kanban-person"
}, Si = ["title", "aria-label"], $i = /* @__PURE__ */ Ke({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, n = W(() => t.name || "Assigned"), a = W(() => wi(t.name));
    return (i, s) => e.text ? (m(), _("span", xi, [
      Q("span", {
        class: tt(["kanban-assignee", "kanban-tone-" + r(kn)(e.id)]),
        "aria-hidden": "true"
      }, [
        a.value ? (m(), _(Re, { key: 0 }, [
          vt(pe(a.value), 1)
        ], 64)) : (m(), G(r(bt), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      Q("span", null, pe(n.value), 1)
    ])) : (m(), _("span", {
      key: 1,
      class: tt(["kanban-assignee", "kanban-tone-" + r(kn)(e.id)]),
      title: n.value,
      role: "img",
      "aria-label": n.value
    }, [
      a.value ? (m(), _(Re, { key: 0 }, [
        vt(pe(a.value), 1)
      ], 64)) : (m(), G(r(bt), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, Si));
  }
}), Mi = {
  key: 0,
  class: "kanban-priority-label"
}, Ci = ["data-priority"], Ii = ["data-priority", "aria-label", "title"], Ti = /* @__PURE__ */ Ke({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, n) => e.text ? (m(), _("span", Mi, [
      Q("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        D(r(bt), {
          name: r(tn)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, Ci),
      vt(" " + pe(e.label ?? e.priority), 1)
    ])) : (m(), _("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      D(r(bt), {
        name: r(tn)[e.priority] ?? "tabler:flag"
      }, null, 8, ["name"])
    ], 8, Ii));
  }
}), _i = ["data-type", "aria-label", "title"], qi = /* @__PURE__ */ Ke({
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
      D(r(bt), {
        name: r(yi)(e.type)
      }, null, 8, ["name"])
    ], 8, _i));
  }
}), Ri = ["data-key", "data-card-id", "data-compact", "aria-busy"], Pi = ["tabindex", "aria-label", "title"], Oi = { dir: "auto" }, Ai = { class: "kanban-card-meta" }, Bi = ["title"], Li = {
  key: 1,
  class: "kanban-card-badges"
}, Ei = ["title"], Fi = ["title"], zi = { key: 0 }, Vi = ["title", "aria-label"], ji = ["tabindex", "aria-label", "aria-describedby", "disabled"], xn = /* @__PURE__ */ Ke({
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
    const n = e, a = t, i = W(() => jt(n.item)), s = W(() => na(n.placements, n.item.type).visible), o = W(() => typeof n.item.values.priority == "string" ? n.item.values.priority : void 0), u = W(() => Zt(n.item.values.assignee)), f = W(() => {
      const v = n.item.values.labels;
      return Array.isArray(v) ? v.filter((c) => typeof c == "string") : [];
    });
    return (v, c) => (m(), _("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: c[6] || (c[6] = (g) => a("prefetch")),
      onPointerleave: c[7] || (c[7] = (g) => a("cancelPrefetch"))
    }, [
      Q("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + i.value,
        title: i.value,
        onFocus: c[0] || (c[0] = (g) => {
          a("focus"), a("prefetch");
        }),
        onBlur: c[1] || (c[1] = (g) => a("cancelPrefetch")),
        onClick: c[2] || (c[2] = (g) => a("open"))
      }, [
        Q("span", Oi, pe(i.value), 1)
      ], 40, Pi),
      Q("div", Ai, [
        D(qi, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        Q("span", {
          class: "kanban-card-key",
          title: e.item.key
        }, pe(e.item.key), 9, Bi),
        o.value ? (m(), G(Ti, {
          key: 0,
          priority: o.value,
          label: e.context.priorityLabels[o.value]
        }, null, 8, ["priority", "label"])) : K("", !0),
        s.value.length || f.value.length || e.parent ? (m(), _("div", Li, [
          e.parent ? (m(), _("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(jt)(e.parent)
          }, [
            Q("span", null, pe(e.parent.key), 1)
          ], 8, Ei)) : f.value.length ? (m(), _("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + f.value.join(", ")
          }, [
            Q("span", null, pe(f.value[0]), 1),
            f.value.length > 1 ? (m(), _("b", zi, "+" + pe(f.value.length - 1), 1)) : K("", !0)
          ], 8, Fi)) : K("", !0),
          (m(!0), _(Re, null, He(s.value, (g) => (m(), G(Nt, {
            key: g.id,
            placement: g,
            input: { item: r(ia)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : K("", !0),
        typeof e.item.values.story_points == "number" ? (m(), _("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, pe(e.item.values.story_points), 9, Vi)) : K("", !0),
        u.value ? (m(), G($i, {
          key: 3,
          id: u.value.id,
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
        onPointerdown: c[3] || (c[3] = (g) => a("pointer", g)),
        onKeydown: c[4] || (c[4] = (g) => a("pickup", g)),
        onClick: c[5] || (c[5] = (g) => a("menu", g))
      }, [
        D(r(bt), { name: "tabler:grip-vertical" })
      ], 40, ji)) : K("", !0)
    ], 40, Ri));
  }
}), ra = 8;
function Ni(e, t, n, a, i) {
  const s = a + n, o = (e + n) / (t || 1);
  if (t <= 5 && o >= s) return o;
  const u = Math.max(1, Math.min(5, t, Math.floor((e + n - i) / s)));
  return Math.max(s, (e + n - i) / u);
}
function Wi(e, t, n, a, i) {
  const s = Math.max(0, Math.floor(e / n) - 1), o = Math.min(a, s + ra, Math.ceil((e + t) / n) + 1);
  return Array.from({ length: Math.max(0, o - s) }, (f, v) => v + s);
}
function Sn(e, t) {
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
function Et(e, t) {
  return cn(t, (n) => t.tops[n] + t.heights[n] > e);
}
function Di(e, t) {
  return cn(t, (n) => t.tops[n] + t.heights[n] / 2 > e);
}
function Ui(e, t, n) {
  const a = n.tops.length, i = Math.max(0, Et(e, n) - 1), s = Math.min(a, cn(n, (o) => n.tops[o] >= e + t) + 1);
  return Array.from({ length: Math.max(0, s - i) }, (o, u) => u + i);
}
function Ki(e, t, n, a, i, s = "after") {
  if (e === i) return;
  const o = a.filter((g) => g !== e), u = i === void 0 ? -1 : o.indexOf(i);
  if (i !== void 0 && u < 0) return;
  const f = u < 0 ? o.length : u + (s === "after" ? 1 : 0), v = o[f], c = o[f - 1];
  if (!(t === n && (a.indexOf(e) === f || !v && !c)))
    return { item: e, source: t, target: n, ...c ? { after: c } : {}, ...v ? { before: v } : {} };
}
const ct = (e, t, n) => Math.max(t, Math.min(n, e)), Mt = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", Ht = (e) => ({ x: e.clientX, y: e.clientY });
function $n(e, t, n) {
  const a = Math.min(48, (n - t) / 3);
  return e < t + a ? -Math.round(18 * ct((t + a - e) / a, 0, 1)) : e > n - a ? Math.round(18 * ct((e - n + a) / a, 0, 1)) : 0;
}
function Hi(e) {
  const t = ie(), n = j(), a = ie(), i = ie(), s = j(!1), o = j(""), u = j(!1);
  let f, v = 0, c, g, S, O, N = !1;
  const X = (l) => e.columns().find((p) => p.id === l), R = (l) => e.columns().findIndex((p) => p.id === l), A = (l) => e.columnElement(R(l))?.querySelector(".kanban-column-body");
  function k(l) {
    for (const { id: p, items: x } of e.columns()) {
      const z = x.findIndex((B) => B.id === l);
      if (z >= 0) return { column: p, row: z };
    }
  }
  function L(l) {
    S = l, n.value ? n.value.style.transform = Mt(l) : i.value && (i.value = { ...i.value, transform: Mt(l) });
  }
  function ge(l) {
    S = { x: l.left, y: l.top }, i.value = { width: l.width + "px", height: l.height + "px", transform: Mt(S) };
  }
  function re(l) {
    const p = t.value;
    !p || p.target.column === l.column && p.target.row === l.row || (t.value = { ...p, target: l }, p.target.column !== l.column && e.hold([.../* @__PURE__ */ new Set([p.source.column, l.column])]), o.value = X(l.column)?.title + ", position " + (l.row + 1) + ".");
  }
  function le(l, p, x, z) {
    t.value = { item: l, source: p, target: p, keyboard: z }, a.value = l, ge(x), e.hold([p.column]), o.value = "Picked up " + l.key + ". " + X(p.column)?.title + ", position " + (p.row + 1) + ".", z && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function fe(l, p) {
    if (l.button !== 0 || !l.isPrimary || f || t.value && !u.value || !e.canMove(p.id)) return;
    const x = l.currentTarget.closest("[data-card-id]");
    if (!x) return;
    const z = Ht(l);
    f = {
      id: l.pointerId,
      item: p,
      rect: x.getBoundingClientRect(),
      start: z,
      point: z,
      overBoard: !0,
      rtl: getComputedStyle(x).direction === "rtl"
    };
  }
  function xe(l) {
    const p = f;
    !p || l.pointerId !== p.id || (p.point = Ht(l), De(p));
  }
  function De(l) {
    if (!u.value) {
      if (!t.value) {
        if (Math.hypot(l.point.x - l.start.x, l.point.y - l.start.y) < 5) return;
        const p = k(l.item.id);
        if (!p) return;
        e.viewport.value?.setPointerCapture(l.id), le(l.item, p, l.rect, !1);
      }
      v || (v = requestAnimationFrame(ze));
    }
  }
  te(u, (l) => {
    !l && f && De(f);
  });
  function Ce(l, p) {
    const x = e.viewport.value;
    if (!x) return;
    const { x: z, y: B } = l.point, ae = x.getBoundingClientRect();
    if (l.overBoard = z >= ae.left && z <= ae.right && B >= ae.top && B <= ae.bottom, !l.overBoard) return;
    const oe = x.scrollLeft, ue = l.rtl ? ae.right - z - oe : z - ae.left + oe, be = ct(Math.floor(ue / e.columnStride()), 0, e.columns().length - 1), Se = e.columns()[be], he = e.columnElement(be)?.querySelector(".kanban-column-body");
    if (!Se || !he) return;
    const Te = he.getBoundingClientRect(), _e = he.scrollTop, Be = B - Te.top - e.rowGap() + _e, qe = e.rows(Se.id), y = p.target.column === Se.id ? p.target.row : qe.tops.length, w = Di(Be, qe);
    re({ column: Se.id, row: w > y ? w - 1 : w });
    const q = $n(z, ae.left, ae.right), Z = $n(B, Te.top, ae.bottom), ke = q ? x.scrollWidth - x.clientWidth : 0, Je = q ? ct(oe + q, l.rtl ? -ke : 0, l.rtl ? 0 : ke) : oe, Ue = Z ? ct(_e + Z, 0, he.scrollHeight - he.clientHeight) : _e;
    return { viewport: x, scroll: he, oldX: oe, oldY: _e, nextX: Je, nextY: Ue };
  }
  function ze() {
    v = 0;
    const l = f, p = t.value;
    if (!l || !p) return;
    const x = Ce(l, p);
    if (Pe(l), !x) return;
    const { oldX: z, oldY: B, nextX: ae, nextY: oe } = x;
    z !== ae && (x.viewport.scrollLeft = ae), B !== oe && (x.scroll.scrollTop = oe), (z !== ae || B !== oe) && (v = requestAnimationFrame(ze));
  }
  function Pe(l) {
    L({
      x: l.rect.left + l.point.x - l.start.x,
      y: l.rect.top + l.point.y - l.start.y
    });
  }
  function Me() {
    f && e.viewport.value?.hasPointerCapture(f.id) && e.viewport.value.releasePointerCapture(f.id), f = void 0, cancelAnimationFrame(v), v = 0;
  }
  function we(l) {
    const p = f;
    if (!p || l.pointerId !== p.id) return;
    const x = u.value ? void 0 : t.value;
    x && l.type === "pointerup" && (p.point = Ht(l), Ce(p, x), Pe(p)), Me(), x && (l.type === "pointerup" && p.overBoard ? V() : ve());
  }
  function Ie(l) {
    const p = A(l.column);
    if (!p) return;
    const x = p.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!x) return;
    const z = e.rows(l.column), B = x.top + (z.tops[l.row] ?? z.size), ae = p.getBoundingClientRect(), oe = e.viewport.value?.getBoundingClientRect();
    if (!(!oe || B + (z.heights[l.row] ?? 0) < ae.top || B > ae.bottom || x.right < oe.left || x.left > oe.right))
      return { x: x.left, y: B };
  }
  async function ne(l) {
    const p = n.value;
    if (!p || c?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = l ? { transform: Mt(l) } : { opacity: 0 };
    g?.cancel(), g = p.animate([{ transform: Mt(S) }, x], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await g.finished.catch(() => {
    }), l && L(l), g?.cancel();
  }
  function Ve(l, p, x) {
    const B = x.items.filter((ae) => ae.id !== l.item.id)[l.target.row];
    return Ki(
      l.item.id,
      p.state,
      x.state,
      x.items.map((ae) => ae.id),
      B?.id,
      B ? "before" : "after"
    );
  }
  function F() {
    i.value = void 0, a.value = void 0, s.value = !1;
  }
  async function ve(l = !0) {
    const p = t.value;
    if (!p || u.value) return;
    Me(), u.value = !0, t.value = void 0, e.hold([]), await et(), await ne(Ie(p.source)), F(), o.value = "Move canceled.", u.value = !1;
    const x = X(p.source.column);
    l && p.keyboard && x && await e.focus(p.item.id, x.state);
  }
  function Xe() {
    const l = t.value;
    if (!O || !l) return;
    const p = X(l.source.column), x = X(l.target.column);
    (!p || !x || (O.sequence === void 0 ? p !== O.source && x !== O.target : (p.asOf ?? -1) >= O.sequence && (x.asOf ?? -1) >= O.sequence)) && (t.value = void 0, O = void 0, u.value = !1);
  }
  te(e.columns, Xe);
  async function V() {
    const l = t.value;
    if (!l || u.value) return;
    const p = X(l.source.column), x = X(l.target.column), z = p && x && Ve(l, p, x);
    if (!p || !x || !z || !e.canMove(l.item.id)) {
      await ve();
      return;
    }
    u.value = !0;
    const B = Ie(l.target);
    t.value = { ...l, placed: !0 }, e.hold([]);
    const ae = e.move(z);
    await et(), await ne(B), s.value = !0;
    const oe = await ae;
    if (!N) {
      if (oe.status === "applied") {
        F(), o.value = "Moved " + l.item.key + " to " + x.title + ".", O = { sequence: oe.sequence, source: p, target: x }, Xe(), l.keyboard && await e.focus(l.item.id, x.state);
        return;
      }
      s.value = !1, t.value = void 0, await et(), await ne(Ie(l.source)), F(), o.value = oe.status === "fields" ? "Complete the required fields to move " + l.item.key + "." : "Move refused. " + l.item.key + " returned to " + p.title + ".", u.value = !1, l.keyboard && oe.status !== "fields" && await e.focus(l.item.id, p.state);
    }
  }
  function $(l, p, x) {
    if (l.key !== " " || t.value || u.value || !e.canMove(x.id)) return;
    const z = l.currentTarget.closest("[data-card-id]");
    z && (l.preventDefault(), l.stopPropagation(), le(x, p, z.getBoundingClientRect(), !0));
  }
  async function E(l) {
    const p = t.value;
    if (!p?.keyboard || p.placed || u.value) return;
    const { key: x } = l;
    if (x === "Tab") {
      ve(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(x)) return;
    if (l.preventDefault(), x === " " || x === "Enter") {
      await V();
      return;
    }
    const z = x === "ArrowLeft" || x === "ArrowRight", B = x === "ArrowLeft" || x === "ArrowUp" ? -1 : 1, ae = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", oe = R(p.target.column), ue = e.columns()[ct(oe + (z ? B * (ae ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!ue) return;
    const be = ct(p.target.row + (z ? 0 : B), 0, ue.items.length - +(ue.id === p.source.column));
    re({ column: ue.id, row: be }), await e.reveal(ue.id, be);
    const Se = Ie({ column: ue.id, row: be });
    Se && t.value?.target.column === ue.id && t.value.target.row === be && L(Se);
  }
  function H(l) {
    l.key !== "Escape" || !t.value || u.value || (l.preventDefault(), l.stopPropagation(), ve());
  }
  function me() {
    t.value && !u.value ? ve(!1) : f && Me();
  }
  return te([e.viewport, e.active], ([l, p], x, z) => {
    const B = l?.ownerDocument.defaultView;
    !p || !B || (c = B, B.addEventListener("pointermove", xe, { passive: !0 }), B.addEventListener("pointerup", we), B.addEventListener("pointercancel", we), B.addEventListener("keydown", H, !0), B.addEventListener("blur", me), z(() => {
      B.removeEventListener("pointermove", xe), B.removeEventListener("pointerup", we), B.removeEventListener("pointercancel", we), B.removeEventListener("keydown", H, !0), B.removeEventListener("blur", me), Me(), t.value && !u.value && ve(!1);
    }));
  }, { flush: "post" }), st(() => {
    N = !0, Me(), g?.cancel(), e.hold([]);
  }), { pick: t, moving: u, lift: n, liftItem: a, liftBox: i, landing: s, announcement: o, begin: fe, pickup: $, keyboard: E, finish: V, start: le, setTarget: re };
}
const Ji = {
  key: 0,
  class: "kanban-window-tools"
}, Gi = {
  key: 1,
  class: "kanban-status-nav",
  "aria-label": "Jump to status"
}, Yi = ["data-moving", "data-compact"], Xi = { class: "kanban-column-head" }, Zi = ["data-status-tone"], Qi = ["title"], eo = ["aria-label"], to = ["onScrollPassive"], no = ["onKeydown"], ao = {
  key: 1,
  class: "kanban-drop-slot",
  "aria-hidden": "true"
}, io = {
  key: 0,
  class: "kanban-column-footer"
}, oo = {
  key: 0,
  role: "alert"
}, so = {
  key: 1,
  class: "kanban-column-empty"
}, ro = {
  key: 2,
  class: "kanban-column-empty"
}, lo = ["id"], uo = {
  class: "kanban-visually-hidden",
  role: "status"
}, Mn = 2, co = 18, fo = 44, vo = 7, mo = /* @__PURE__ */ Ke({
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
    const a = Pt(), i = e, s = n, o = j(), u = j(), f = ie([]), v = j(0), c = j(0), g = j(0), S = j(), O = ie(/* @__PURE__ */ new Map()), N = Wt(), X = j(0), R = j(0), A = W(() => v.value <= 520), k = j(0);
    te(v, (d) => {
      (!i.frozen || !k.value) && (k.value = d);
    }, { immediate: !0 });
    const L = W(() => A.value ? Math.max(260 + X.value, (k.value + X.value) / Math.min(5, i.columns.length || 1)) : Ni(k.value, i.columns.length, X.value, 216, 40)), ge = W(() => Math.max(v.value, L.value * i.columns.length - X.value)), re = W(() => {
      const d = i.openIssueState;
      if (!d) return -1;
      const h = typeof d == "string" ? [d] : Object.values(d);
      return i.columns.findIndex((b) => h.includes(b.state));
    });
    te([re, v, L], ([d]) => {
      d >= 0 && v.value && it(d);
    }, { flush: "post" });
    const le = Hi({
      viewport: o,
      active: () => i.active,
      columns: () => i.columns,
      columnElement: Ge,
      columnStride: () => L.value,
      rowGap: () => R.value,
      rows: (d) => ne(i.columns.find((h) => h.id === d)).rows,
      canMove: y,
      hold: (d) => s("hold", d),
      move: (d) => i.move(d),
      reveal: Qe,
      focus: (d, h) => rt(d, h, !0)
    }), { pick: fe, moving: xe, lift: De, liftItem: Ce, liftBox: ze, landing: Pe, announcement: Me } = le, we = ie(/* @__PURE__ */ new Map());
    function Ie(d) {
      const h = we.value.get(d.id);
      if (h) return h;
      const b = L.value - X.value - 4 * R.value - 26, T = i.compact || jt(d).length * vo <= b ? 1 : 2;
      return fo + T * co;
    }
    function ne(d) {
      const h = Sn(d.items.map(Ie), R.value), b = fe.value, T = b?.source.column === d.id, I = b?.target.column === d.id;
      let P = -1;
      if (b && (T || I && b.placed)) {
        const de = b.source.row;
        P = d.items[de]?.id === b.item.id ? de : d.items.findIndex((se) => se.id === b.item.id);
      }
      if (!b || P < 0 && !I) return { base: h, rows: h, remove: P, insertion: -1 };
      const Y = h.heights.filter((de, se) => se !== P), ee = I ? Math.min(b.target.row, Y.length) : -1;
      return ee >= 0 && Y.splice(ee, 0, Ie(b.item)), { base: h, rows: Sn(Y, R.value), remove: P, insertion: ee };
    }
    const Ve = /* @__PURE__ */ new Map();
    let F;
    const ve = {
      mounted(d, { value: h }) {
        h && (Ve.set(d, h), F?.observe(d));
      },
      beforeUnmount(d) {
        Ve.delete(d), F?.unobserve(d);
      }
    };
    function Xe(d) {
      let h;
      for (const { target: b, borderBoxSize: T } of d) {
        const I = Ve.get(b), P = T[0]?.blockSize;
        !I || !P || we.value.get(I) === P || (h ??= new Map(we.value), h.set(I, P));
      }
      h && V(() => {
        we.value = h;
      });
    }
    async function V(d) {
      const h = E.value.flatMap((I) => {
        const P = i.columns[I], Y = he.get(P.id) ?? O.value.get(P.id) ?? 0;
        if (!Y) return [];
        const { base: ee } = ne(P), de = Et(Y, ee);
        return de < ee.tops.length ? [{ id: P.id, item: P.items[de].id, within: Y - ee.tops[de] }] : [];
      });
      d();
      const b = new Map(O.value);
      let T = !1;
      for (const { id: I, item: P, within: Y } of h) {
        const ee = i.columns.find((Oe) => Oe.id === I), de = ee?.items.findIndex((Oe) => Oe.id === P) ?? -1;
        if (!ee || de < 0) continue;
        const se = ne(ee).base.tops[de] + Y;
        se !== (he.get(I) ?? O.value.get(I)) && (he.delete(I), b.set(I, se), T = !0);
      }
      T && await Te(b);
    }
    const $ = W((d) => {
      if (!v.value || !c.value) return [];
      const h = Wi(g.value, v.value, L.value, i.columns.length), b = fe.value ? [fe.value.source.column, fe.value.target.column].map((T) => i.columns.findIndex((I) => I.id === T)) : [];
      for (const T of new Set(b))
        if (!(T < 0 || h.includes(T))) {
          if (h.length === ra) {
            const I = h.find((P) => P * L.value < g.value - L.value && !b.includes(P)) ?? [...h].reverse().find((P) => !b.includes(P));
            I !== void 0 && h.splice(h.indexOf(I), 1);
          }
          h.push(T);
        }
      return b.length && h.sort((T, I) => T - I), d?.length === h.length && h.every((T, I) => T === d[I]) ? d : h;
    }), E = ie([]);
    let H = 0;
    function me() {
      H = 0;
      const d = $.value, h = E.value.filter((P) => d.includes(P)), b = d.filter((P) => !h.includes(P)), T = (P) => P * L.value < g.value + v.value && (P + 1) * L.value > g.value, I = [...b.filter(T), ...b.filter((P) => !T(P))].slice(0, Mn);
      E.value = [...h, ...I].sort((P, Y) => P - Y), b.length > I.length && (H = requestAnimationFrame(me));
    }
    te($, (d) => {
      cancelAnimationFrame(H), H = 0, d.filter((b) => !E.value.includes(b)).length <= Mn || !E.value.length || fe.value ? E.value = d : me();
    }, { immediate: !0 });
    const l = W(() => g.value === 0 ? i.columns[0]?.id : g.value >= ge.value - v.value - 1 ? i.columns.at(-1)?.id : i.columns[Math.round(g.value / L.value)]?.id), p = W(() => i.columns.map((d) => ({ id: d.id, title: d.title + " (" + d.count + ")" }))), x = W(() => new Map(i.columns.flatMap((d) => d.items.map((h) => [h.id, h]))));
    function z(d) {
      return d.parent ? x.value.get(d.parent) : void 0;
    }
    const B = W(() => Object.fromEntries(i.context.statuses.map((d) => [d.id, sn(d)]))), ae = W(() => E.value.find((d) => i.columns[d].items.length > 0));
    let oe, ue = 0, be = 0, Se;
    const he = /* @__PURE__ */ new Map();
    te(() => E.value.map((d) => i.columns[d].id).join("\0"), () => {
      s("visible", E.value.map((d) => i.columns[d].id));
    }, { immediate: !0 }), te(() => i.columns, async (d, h) => {
      const b = new Map(O.value);
      for (const T of E.value) {
        const I = d[T], P = h.find((C) => C.id === I.id), Y = Ge(T)?.querySelector(".kanban-column-body");
        if (!P || !Y || P === I || !Y.scrollTop || fe.value?.source.column === I.id || fe.value?.target.column === I.id) continue;
        const ee = ne(P).base, de = Et(Y.scrollTop, ee), se = P.items[de], Oe = se ? I.items.findIndex((C) => C.id === se.id) : -1;
        if (Oe < 0) continue;
        const M = Y.scrollTop + ne(I).base.tops[Oe] - ee.tops[de];
        M !== Y.scrollTop && b.set(I.id, M);
      }
      [...b].every(([T, I]) => O.value.get(T) === I) || await Te(b);
    }), te([L, () => i.compact], () => V(() => {
      we.value = /* @__PURE__ */ new Map();
      for (const d of Ve.keys())
        F?.unobserve(d), F?.observe(d);
    })), ba(() => {
      const d = o.value;
      if (!d) return;
      const h = () => {
        const b = getComputedStyle(d);
        R.value = parseFloat(b.rowGap) || 0, X.value = parseFloat(b.columnGap) || 0, v.value = d.clientWidth, c.value = d.clientHeight;
      };
      h(), F = new ResizeObserver(Xe);
      for (const b of Ve.keys()) F.observe(b);
      oe = new ResizeObserver(([b]) => {
        !b || b.contentRect.width <= 0 || h();
      }), oe.observe(d);
    }), te(() => i.active, (d) => {
      d || (cancelAnimationFrame(be), be = 0, he.clear(), Se = void 0, ue++, u.value?.hide());
    }), st(() => {
      oe?.disconnect(), F?.disconnect(), cancelAnimationFrame(be), cancelAnimationFrame(H), ue++;
    });
    async function Te(d) {
      O.value = d, await et();
      for (const h of E.value) {
        const b = Ge(h)?.querySelector(".kanban-column-body");
        b && (b.scrollTop = d.get(i.columns[h].id) ?? 0);
      }
    }
    const _e = W((d) => {
      const h = E.value.map(b);
      return d?.length === h.length && h.every((T, I) => T === d[I]) ? d : h;
      function b(T) {
        const I = i.columns[T], P = fe.value, Y = P?.source.column === I.id, ee = P?.target.column === I.id, { base: de, rows: se, remove: Oe, insertion: M } = ne(I), C = se.tops.length, U = Ui(O.value.get(I.id) ?? 0, Math.max(0, c.value - 40), se), J = Y || ee ? P : void 0, je = P?.placed ? Number(ee && Oe < 0) - Number(Y && !ee && Oe >= 0) : 0, Ne = I.count + je, $e = U.map((Ye) => {
          const Ot = se.tops[Ye];
          if (Ye === M) return { row: Ye, top: Ot, shift: 0, item: P?.placed ? P.item : void 0 };
          const lt = Ye - +(M >= 0 && Ye > M), Ut = lt + +(Oe >= 0 && lt >= Oe);
          return { row: Ye, top: de.tops[Ut], shift: Ot - de.tops[Ut], item: I.items[Ut] };
        }), Ee = d?.find((Ye) => Ye.index === T);
        return Ee && Ee.size === se.size && Ee.preview === J && Ee.rows.length === $e.length && $e.every((Ye, Ot) => {
          const lt = Ee.rows[Ot];
          return lt.row === Ye.row && lt.item === Ye.item && lt.top === Ye.top && lt.shift === Ye.shift;
        }) ? Ee.column === I ? Ee : { ...Ee, column: I, count: Ne } : { column: I, index: T, rows: $e, window: U, size: se.size, slots: C, count: Ne, target: ee && !P?.placed, preview: J };
      }
    });
    function Be(d, h) {
      return S.value ? h.some(({ item: b }) => b?.id === S.value) ? S.value : "" : d === ae.value ? "first" : "";
    }
    function qe(d, h, b) {
      return S.value === d.id || !S.value && h === ae.value && b === 0 ? 0 : -1;
    }
    function y(d) {
      return i.writable && !i.pendingIds.has(d);
    }
    function w() {
      return o.value && getComputedStyle(o.value).direction === "rtl";
    }
    function q(d, h) {
      he.set(d, h.currentTarget.scrollTop), ke();
    }
    function Z(d) {
      Se = Math.abs(d.currentTarget.scrollLeft), ke();
    }
    function ke() {
      be || (be = requestAnimationFrame(() => {
        if (be = 0, Se !== void 0 && (g.value = Se, Se = void 0), he.size) {
          O.value = new Map([...O.value, ...he]);
          for (const [d, h] of he) {
            const b = i.columns.find((T) => T.id === d);
            b && s("window", d, Et(h, ne(b).rows));
          }
          he.clear();
        }
      }));
    }
    const Je = {
      mounted(d, { value: h }) {
        const b = O.value.get(h);
        b && (d.scrollTop = b);
      }
    };
    async function Ue(d) {
      const h = o.value;
      d < 0 || !h || (g.value = Math.min(d * L.value, h.scrollWidth - h.clientWidth), await et(), h.scrollLeft = w() ? -g.value : g.value);
    }
    function nt(d) {
      return Ue(i.columns.findIndex((h) => h.id === d));
    }
    function Ge(d) {
      return o.value?.querySelector('[data-column-index="' + d + '"]');
    }
    function it(d) {
      const h = d * L.value, b = Math.abs(o.value?.scrollLeft ?? 0);
      if (h < b || h + L.value - X.value > b + v.value) return Ue(d);
    }
    async function Qe(d, h) {
      const b = i.columns.findIndex((ee) => ee.id === d);
      await it(b), await et();
      const T = Ge(b)?.querySelector(".kanban-column-body");
      if (!T || h < 0) return;
      const I = ne(i.columns[b]).rows, P = I.tops[h] ?? I.size, Y = P + (I.heights[h] ?? 0) + 2 * R.value;
      P < T.scrollTop ? T.scrollTop = P : Y > T.scrollTop + T.clientHeight && (T.scrollTop = Y - T.clientHeight), O.value = new Map(O.value).set(d, T.scrollTop), await et();
    }
    async function rt(d, h, b = !1) {
      const T = fe.value, I = T?.placed && T.item.id === d ? i.columns.find((se) => se.id === T.target.column) : i.columns.find((se) => se.items.some((Oe) => Oe.id === d)) ?? i.columns.find((se) => se.state === h);
      if (!I) {
        o.value?.focus();
        return;
      }
      const P = T?.placed && T.item.id === d ? T.target.row : I.items.findIndex((se) => se.id === d);
      await Qe(I.id, P);
      const Y = Ge(i.columns.indexOf(I)), ee = '[data-card-id="' + CSS.escape(d) + '"] ' + (b ? ".kanban-card-menu" : ".kanban-card-title"), de = Y?.querySelector(ee);
      if (!de) {
        Y?.focus({ preventScroll: !0 });
        return;
      }
      S.value = d, de.focus({ preventScroll: !0 });
    }
    t({ restore: rt });
    function pt(d, h, b) {
      if (!(d.target instanceof HTMLElement) || !d.target.classList.contains("kanban-card-title")) return;
      let T = h, I = b;
      if (d.key === "ArrowDown") I++;
      else if (d.key === "ArrowUp") I--;
      else if (d.key === "ArrowRight") T += w() ? -1 : 1;
      else if (d.key === "ArrowLeft") T += w() ? 1 : -1;
      else return;
      const P = i.columns[T], Y = P?.items[Math.min(I, P.items.length - 1)];
      !P || !Y || (d.preventDefault(), rt(Y.id, P.state));
    }
    async function ye(d, h, b, T, I) {
      if (fe.value || xe.value || !y(b)) return;
      const P = i.columns.findIndex((C) => C.id === h), Y = i.columns[P], ee = i.columns.find((C) => C.id === T);
      if (!Y || !ee) return;
      const de = Y.items.findIndex((C) => C.id === b), se = Y.items[de], Oe = Ge(P)?.querySelector('[data-card-id="' + CSS.escape(b) + '"]');
      if (!Oe || !se) return;
      const M = I ? Math.max(0, Math.min(de + I, Y.items.length - 1)) : ee.items.length;
      le.start(se, { column: Y.id, row: de }, Oe.getBoundingClientRect(), d.detail === 0), le.setTarget({ column: ee.id, row: M }), await Qe(ee.id, M), await le.finish();
    }
    async function ce(d, h, b, T) {
      const I = ++ue, P = h.items.length, Y = [
        { label: "Move up", disabled: T === 0, command: () => ye(d, h.id, b.id, h.id, -1) },
        { label: "Move down", disabled: T === P - 1, command: () => ye(d, h.id, b.id, h.id, 1) }
      ];
      f.value = [...Y, { label: "Checking eligible statuses…", disabled: !0 }], u.value?.toggle(d);
      try {
        const ee = await i.destinations(b);
        if (I !== ue) return;
        f.value = [...Y, ...ee.map((de) => ({
          label: i.context.statusLabels[de] ?? de,
          command: () => {
            const se = i.columns.find((Oe) => Oe.state === de);
            se && ye(d, h.id, b.id, se.id);
          }
        }))];
      } catch (ee) {
        I === ue && (f.value = [...Y, { label: ot(ee).message, disabled: !0 }]);
      }
    }
    function Le(d) {
      const h = i.paging.get(d.id);
      return h === void 0 || h === !0 ? void 0 : ot(h).message;
    }
    return (d, h) => (m(), _(Re, null, [
      (m(), G(an, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && A.value && e.columns.length > 5 ? (m(), _("div", Ji, [
          D(r(Dt), {
            "model-value": l.value,
            options: p.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": nt
          }, null, 8, ["model-value", "options"])
        ])) : e.active && A.value && e.columns.length > 1 ? (m(), _("nav", Gi, [
          (m(!0), _(Re, null, He(e.columns, (b) => (m(), G(r(Fe), {
            key: b.id,
            label: b.title,
            "aria-current": l.value === b.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: l.value === b.id ? void 0 : "secondary",
            onClick: (T) => nt(b.id)
          }, null, 8, ["label", "aria-current", "severity", "onClick"]))), 128))
        ])) : K("", !0)
      ], 8, ["to", "disabled"])),
      Q("section", {
        ref_key: "viewport",
        ref: o,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(fe) || r(xe) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: Z,
        onKeydown: h[4] || (h[4] = //@ts-ignore
        (...b) => r(le).keyboard && r(le).keyboard(...b))
      }, [
        Q("div", {
          class: "kanban-board-track",
          style: gt({ width: ge.value + "px" })
        }, [
          (m(!0), _(Re, null, He(_e.value, ({ column: b, index: T, rows: I, size: P, slots: Y, count: ee, target: de }, se, Oe, M) => {
            const C = [
              b,
              T,
              I,
              P,
              Y,
              ee,
              de,
              L.value,
              e.unused,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              Be(T, I),
              ...I.map(({ item: J }) => J && e.person(J)),
              ...I.map(({ item: J }) => J && z(J))
            ];
            if (M && M.el && M.key === b.id && pa(M, C)) return M;
            const U = (m(), _("section", {
              key: b.id,
              class: "kanban-column kx-focus-outline",
              style: gt({ width: L.value - X.value + "px", insetInlineStart: T * L.value + "px" }),
              "data-state": b.state,
              "data-column-index": T,
              "data-drop-target": de || void 0,
              "aria-label": b.title,
              tabindex: "-1"
            }, [
              Q("header", Xi, [
                Q("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": B.value[b.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Zi),
                Q("h2", {
                  title: b.title
                }, pe(b.title), 9, Qi),
                Q("span", {
                  class: "kanban-column-count",
                  "aria-label": ee + " " + r(a).many
                }, pe(ee), 9, eo)
              ]),
              kt((m(), _("div", {
                class: "kanban-column-body",
                onScrollPassive: (J) => q(b.id, J)
              }, [
                Q("div", {
                  class: "kanban-row-track",
                  style: gt({ height: P + "px" })
                }, [
                  (m(!0), _(Re, null, He(I, ({ row: J, top: je, shift: Ne, item: $e }) => kt((m(), _("div", {
                    key: $e?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: gt({
                      insetBlockStart: je + "px",
                      height: $e || !r(ze) ? void 0 : r(ze).height,
                      transform: Ne ? "translateY(" + Ne + "px)" : void 0
                    }),
                    onKeydown: (Ee) => $e && pt(Ee, T, J)
                  }, [
                    $e ? (m(), G(xn, {
                      key: 0,
                      item: $e,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has($e.id),
                      person: e.person($e),
                      parent: z($e),
                      "move-help": r(N),
                      "tab-index": qe($e, T, J),
                      onOpen: (Ee) => s("open", $e),
                      onFocus: (Ee) => S.value = $e.id,
                      onPrefetch: (Ee) => s("prefetch", $e.id),
                      onCancelPrefetch: h[0] || (h[0] = (Ee) => s("cancelPrefetch")),
                      onMenu: (Ee) => ce(Ee, b, $e, J),
                      onPickup: (Ee) => r(le).pickup(Ee, { column: b.id, row: J }, $e),
                      onPointer: (Ee) => r(le).begin(Ee, $e)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (m(), _("div", ao))
                  ], 44, no)), [
                    [ve, $e?.id]
                  ])), 128))
                ], 4),
                b.after ? (m(), _("div", io, [
                  Le(b) ? (m(), _("p", oo, pe(Le(b)), 1)) : K("", !0),
                  D(r(Fe), {
                    label: Le(b) ? "Retry" : "Load more " + r(a).many,
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(b.id) === !0,
                    onClick: (J) => s("more", b)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : e.unused && e.writable && !T ? (m(), _("div", so, [
                  D(r(Fe), {
                    label: "Create the first " + r(a).one,
                    text: "",
                    size: "small",
                    onClick: h[1] || (h[1] = (J) => s("create"))
                  }, {
                    icon: Ae(({ class: J }) => [
                      D(r(We), {
                        icon: "tabler:plus",
                        class: tt(J),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ])) : Y ? K("", !0) : (m(), _("p", ro, [
                  D(r(We), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  vt(" No " + pe(r(a).many), 1)
                ]))
              ], 40, to)), [
                [Je, b.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return U.memo = C, U;
          }, h, 2), 128))
        ], 4)
      ], 40, Yi),
      r(ze) && r(Ce) ? kt((m(), _("div", {
        key: 0,
        ref_key: "lift",
        ref: De,
        class: "kanban-drag-lift",
        style: gt(r(ze)),
        inert: "",
        "aria-hidden": "true"
      }, [
        D(xn, {
          item: r(Ce),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(Ce)),
          parent: z(r(Ce)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [Lt, !r(Pe)]
      ]) : K("", !0),
      Q("span", {
        id: r(N),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, lo),
      Q("span", uo, pe(r(Me)), 1),
      D(r(ka), {
        ref_key: "menu",
        ref: u,
        model: f.value,
        popup: ""
      }, null, 8, ["model"])
    ], 64));
  }
});
function Cn(e, t, n = []) {
  const { item: a, access: i, transitions: s, field_edit: o } = e;
  if (!i.write || a.id !== t.item || a.state !== t.source) return;
  const u = t.before || t.after ? [{
    op: "rank",
    item: a.id,
    ...t.before ? { before: t.before } : {},
    ...t.after ? { after: t.after } : {}
  }] : [];
  if (t.source === t.target)
    return u.length ? (u[0].expect_version = a.version, { operations: u, required: [] }) : void 0;
  const f = s?.find((c) => !c.region && c.to === t.target);
  if (!f) return;
  const v = [.../* @__PURE__ */ new Set([...f.require ?? [], ...n])].filter((c) => a.values[c] == null);
  if (!v.some((c) => o?.[c] !== "editable"))
    return {
      operations: [{ op: "transition", item: a.id, transition: f.id, expect_version: a.version }, ...u],
      required: v
    };
}
function bo(e, t) {
  const n = new Map(t.map((o) => [o.id, sn(o)]));
  let a = 0, i = 0, s = 0;
  for (const { count: o, state: u } of e) {
    const f = n.get(u);
    f !== "success" && (a += o), f === "info" && (i += o), f === "danger" && (s += o);
  }
  return `${a.toLocaleString()} open · ${i.toLocaleString()} in progress · ${s.toLocaleString()} blocked`;
}
function po(e) {
  const t = ie(), n = qt();
  return te(e.board, () => {
    n(), t.value = void 0;
  }, { flush: "sync" }), te(e.counted, (a) => {
    a && (n(), t.value = a);
  }, { immediate: !0 }), te(e.seen, async (a) => {
    if (a === void 0) return;
    const i = n();
    try {
      const s = await e.read(a);
      i() && (t.value = s);
    } catch {
      i() && (t.value = void 0);
    }
  }, { immediate: !0 }), st(() => n()), W(() => t.value && bo(t.value, e.statuses()));
}
const ho = { class: "kanban-filter-fields" }, go = ["for"], yo = {
  key: 0,
  class: "kanban-filter-chips",
  role: "group",
  "aria-label": "Active filters"
}, wo = /* @__PURE__ */ Ke({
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
    const n = Pt(), a = e, i = t, s = j(), o = j(), u = j(!1), f = Wt(), v = W(() => {
      const R = a.context.fields.filter(si), A = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((k) => ({ id: k.id, label: k.title })) },
        { id: "state", title: "Status", options: Xn(a.context).map((k) => ({ id: k, label: a.context.statusLabels[k] })) },
        ...R.filter((k) => k.code === "priority" && k.options?.length).map((k) => ({ id: k.code, title: k.title ?? k.code, options: k.options ?? [] }))
      ];
      for (const k of a.placements) {
        if (k.slot !== "filter" || k.tag || !k.target.startsWith("field:")) continue;
        const L = k.target.slice(6);
        if (A.some((re) => re.id === L)) continue;
        const ge = a.context.fields.find((re) => re.code === L)?.options;
        ge?.length && A.push({ id: L, title: k.title, options: ge });
      }
      return A;
    }), c = W(() => a.placements.filter((R) => R.slot === "filter" && R.tag));
    function g(R, A) {
      const k = a.selection.filter((L) => L.id !== R);
      A && k.push(A), i("apply", k);
    }
    function S(R) {
      const A = a.selection.find((k) => k.id === R)?.selection.where;
      return A && "value" in A ? A.value : void 0;
    }
    function O(R, A) {
      const k = R.options.find((L) => L.id === A);
      g(R.id, k ? {
        id: R.id,
        label: R.title + ": " + (k.label ?? k.id),
        selection: { where: { field: R.id, op: "eq", value: k.id } }
      } : void 0);
    }
    function N(R, A) {
      if (A === null) return g(R.id);
      const k = gi(R, A);
      k && g(R.id, { id: R.id, label: R.title, selection: k });
    }
    function X() {
      u.value = !0, o.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (R, A) => (m(), _(Re, null, [
      (m(), G(an, {
        to: e.control,
        disabled: !e.control
      }, [
        Q("div", {
          ref_key: "anchor",
          ref: o,
          class: "kanban-filter-anchor"
        }, [
          D(r(Fe), {
            class: "kanban-filter-trigger",
            label: "Filter",
            badge: e.selection.length ? String(e.selection.length) : void 0,
            "aria-label": "Filter" + (e.selection.length ? ", " + e.selection.length + " active" : ""),
            "aria-haspopup": "dialog",
            "aria-expanded": u.value,
            title: "Filter " + r(n).many,
            type: "button",
            severity: "secondary",
            outlined: "",
            onClick: A[0] || (A[0] = yt((k) => s.value?.toggle(k), ["stop"]))
          }, {
            icon: Ae(({ class: k }) => [
              D(r(We), {
                icon: "tabler:filter",
                class: tt(k),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded", "title"]),
          D(r(xa), {
            ref_key: "popover",
            ref: s,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": r(n).One + " filters",
            onShow: X,
            onHide: A[1] || (A[1] = (k) => u.value = !1)
          }, {
            default: Ae(() => [
              Q("div", ho, [
                (m(!0), _(Re, null, He(v.value, (k) => (m(), _("div", {
                  key: k.id,
                  class: "kanban-filter-field"
                }, [
                  Q("label", {
                    for: r(f) + "-" + k.id
                  }, pe(k.title), 9, go),
                  D(r(Dt), {
                    "input-id": r(f) + "-" + k.id,
                    "model-value": S(k.id),
                    options: k.options,
                    "option-label": "label",
                    "option-value": "id",
                    "aria-label": k.title,
                    placeholder: "Any",
                    size: "small",
                    fluid: "",
                    "show-clear": "",
                    "append-to": "self",
                    "onUpdate:modelValue": (L) => O(k, L)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (m(!0), _(Re, null, He(c.value, (k) => (m(), G(Nt, {
                  key: k.id,
                  placement: k,
                  input: { board: e.board, target: k.target, selection: e.selection.find((L) => L.id === k.id)?.selection },
                  onFilter: (L) => N(k, L)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 8, ["aria-label"])
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (m(), _("div", yo, [
        (m(!0), _(Re, null, He(e.selection, (k) => (m(), G(r(Fe), {
          key: k.id,
          label: k.label,
          "icon-pos": "right",
          "aria-label": "Remove " + k.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (L) => g(k.id)
        }, {
          icon: Ae(() => [
            D(r(We), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (m(), G(r(Fe), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: A[2] || (A[2] = (k) => i("apply", []))
        })) : K("", !0)
      ])) : K("", !0)
    ], 64));
  }
});
function In(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function ko(e, t, n) {
  const a = await e.boardRead(t, "apply", n), i = (a.outcomes ?? []).find((s) => s.status !== "applied" && s.status !== "unchanged");
  if (i) {
    const s = i.findings?.[0]?.code ?? i.error?.code ?? i.status, o = new Ze({ code: s, retryable: !1 }, i.status === "denied" ? 403 : 409), u = s === "version_mismatch" ? "This changed. Open it again to review the latest version before saving." : i.findings?.[0]?.message;
    throw u && (o.message = u), o;
  }
  if (!a.outcomes?.length) throw new Ze({ retryable: !0 });
  return a;
}
const nn = 200, Tn = nn - Tt;
function xo(e, t, n) {
  if (e)
    for (let a = e.length - 1; a >= 0; a--) {
      const i = e[a];
      if (i.row <= t && i.row < n) return i;
    }
}
function _n(e, t, n) {
  const a = /* @__PURE__ */ new Set();
  return [...e, ...t].filter((i) => !a.has(i.id) && !!a.add(i.id)).slice(0, n);
}
function So(e, t) {
  let n = e.items.length === t.items.length;
  const a = e.items.map((i, s) => {
    const o = t.items[s];
    return o?.id === i.id && o.version === i.version ? o : (n = !1, i);
  });
  return n ? t.items : a;
}
function $o(e, t) {
  return t == null ? { field: e, op: "is_null", value: !0 } : { field: e, op: "eq", value: t };
}
function Jt(e, t, n, a) {
  const i = new Map(t.filter((o) => typeof o.value == "string").map((o) => [o.value, o]));
  return [.../* @__PURE__ */ new Set([...Xn(e), ...i.keys()])].map((o) => {
    const u = i.get(o);
    return {
      id: a ? JSON.stringify([a, o]) : o,
      state: o,
      title: e.statusLabels[o] ?? o,
      count: u?.count ?? 0,
      items: u?.items ?? [],
      after: u?.after,
      lane: a,
      asOf: n
    };
  });
}
function Mo(e, t, n) {
  if (!n) return [{ id: "", columns: Jt(e, t.groups ?? [], t.as_of) }];
  const a = /* @__PURE__ */ new Map();
  for (const s of t.groups ?? [])
    for (const o of s.groups ?? []) {
      const u = JSON.stringify(o.value ?? null), f = a.get(u) ?? { value: o.value, buckets: [] };
      f.buckets.push({ ...o, value: s.value, field: "state" }), a.set(u, f);
    }
  const i = e.fields.find((s) => s.code === n);
  return a.size ? Array.from(a, ([s, o]) => {
    const u = o.value, f = u == null ? "No " + (i?.title ?? n) : i?.options?.find((v) => v.id === u)?.label ?? String(u);
    return { id: s, title: f, columns: Jt(e, o.buckets, t.as_of, $o(n, u)) };
  }) : [{ id: "", columns: Jt(e, [], t.as_of) }];
}
function Co(e) {
  const t = /* @__PURE__ */ new Map(), n = ie([]), a = ie(), i = ie([]), s = ie(), o = ie([void 0]), u = j(0), f = ie(), v = j(!1), c = j(!1), g = ie(/* @__PURE__ */ new Map()), S = W(() => Ft(e.schema(), a.value)), O = qt(), N = ie([]), X = ie(/* @__PURE__ */ new Set());
  let R = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), k = 0, L = 0, ge = 0;
  const re = () => ({
    filters: n.value,
    saved: a.value,
    lanes: i.value,
    backlog: s.value,
    anchors: o.value,
    backlogIndex: u.value,
    visible: N.value,
    subgroupLimited: c.value,
    columnEdges: R,
    rowOffsets: A,
    sequence: L
  }), le = /* @__PURE__ */ new Map();
  let fe = e.firstView;
  function xe(V, $ = !1) {
    mt(V) && (le.clear(), t.clear(), De(), $ || e.accessLost()), f.value = V;
  }
  function De() {
    k++, O(), L = 0, a.value = void 0, N.value = [], X.value = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), i.value = [], s.value = void 0, o.value = [void 0], u.value = 0, f.value = void 0, c.value = !1, v.value = !1, g.value = /* @__PURE__ */ new Map();
  }
  const Ce = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  te([() => e.board().board_id, () => e.schema().generation, e.tab], ([V, $, E], [H, me, l]) => {
    V !== H && (ge = 0), V !== H || $ !== me ? (le.clear(), t.clear()) : le.set(l, re()), n.value = [], De();
    const p = le.get(E);
    p && (n.value = p.filters, a.value = p.saved, i.value = p.lanes, s.value = p.backlog, o.value = p.anchors, u.value = p.backlogIndex, N.value = p.visible, c.value = p.subgroupLimited, R = p.columnEdges, A = p.rowOffsets, L = p.sequence);
  }, { flush: "sync" }), te(() => e.board().access.read, (V) => {
    V || (le.clear(), De());
  }, { flush: "sync" }), st(() => {
    k++, O();
  });
  function ze(V) {
    n.value = V, De();
  }
  function Pe(V) {
    return Math.max(L, ge, V ?? 0) || void 0;
  }
  const Me = (V) => V === "backlog" || !!e.sharedView?.();
  function we(V) {
    const $ = e.tab();
    if ($ !== "board" && !Me($) || v.value) return;
    const E = Math.max(ge, V ?? 0), H = $ !== "board" ? !!s.value && s.value.as_of >= E : !!i.value.length && i.value.every((me) => me.columns.every((l) => !N.value.length || N.value.includes(l.id) ? (l.asOf ?? 0) >= E : !0));
    !f.value && H || Ie({ minSeq: V, revalidate: !1 });
  }
  async function Ie({ minSeq: V, revalidate: $, token: E } = { revalidate: !1 }, H) {
    ge = Math.max(ge, V ?? 0), $ && (le.clear(), t.clear());
    const me = e.tab();
    if (me !== "board" && !Me(me)) return;
    const l = e.board();
    if (!l.access.read) {
      De();
      return;
    }
    const p = Ce(), x = O(), z = a.value, B = n.value, ae = me === "board" || me === "backlog" ? void 0 : e.sharedView?.(), oe = !$ && fe?.board === l.board_id && fe.tab === me ? fe : void 0;
    fe = void 0, v.value = !0, f.value = void 0;
    try {
      const ue = e.readView?.() ?? Vt(e.work, l.board_id), be = ae ?? (!$ && t.get(p) || await (oe?.view ?? ue(ln(me === "board" ? "board" : "backlog"))));
      if (!x()) return;
      z && gn(l.board_id, e.schema().generation, z, B) !== gn(l.board_id, e.schema().generation, be, B) && (i.value = [], s.value = void 0, o.value = [void 0], u.value = 0, R.clear(), A.clear()), t.set(p, be);
      const Se = Qt(be, B), he = Pe(V), Te = E ? { min_seq: he, token: E } : { min_seq: he }, _e = oe && !B.length ? await oe.page : void 0;
      if (!x()) return;
      const Be = !E && _e && _e.as_of >= (he ?? 0) ? _e : void 0;
      if (me !== "board") {
        const qe = H ?? u.value, y = o.value[qe], w = Qn, q = Ct(Be ?? (B.length || be.view.group_by ? await e.work.boardRead(l.board_id, "query", { ...Se, limit: w, after: y, ...Te }) : await e.work.runView(be.view_id, { limit: w, after: y, ...Te })));
        if (!x()) return;
        s.value = q, u.value = qe, L = Math.max(L, q.as_of);
      } else {
        const qe = i.value.flatMap((ye) => ye.columns), y = qe.filter((ye) => N.value.includes(ye.id) && !X.value.has(ye.id)), w = be.view.sub_group_by, q = !!qe.length && !$ && !w;
        if (q && !y.length) return;
        const Z = q ? rn(Se.where, { field: "state", op: "in", value: y.map((ye) => ye.state) }) : Se.where, ke = Math.min(nn, Math.max(Zn, ...y.map((ye) => ye.items.length))), Je = { ...Se, where: Z, group_by: "state", sub_group_by: w, limit: ke, ...Te };
        let Ue = Be ?? (q || B.length ? await e.work.boardRead(l.board_id, "query", Je) : await e.work.runView(be.view_id, { limit: ke, ...Te }));
        if (!x()) return;
        const nt = !!w && (Ue.group_limited === !0 || !!Ue.group_after);
        if (nt && (Ue = await e.work.boardRead(l.board_id, "query", { ...Je, sub_group_by: void 0 }), !x()))
          return;
        Ct(Ue);
        const Ge = Mo(Ft(e.schema(), be), Ue, nt ? void 0 : w), it = new Map(qe.map((ye) => [ye.id, ye])), Qe = new Set(y.map((ye) => ye.id)), rt = await Promise.all(Ge.map(async (ye) => ({
          ...ye,
          columns: await Promise.all(ye.columns.map(async (ce) => {
            const Le = it.get(ce.id);
            if (!Le) return ce;
            if (X.value.has(ce.id) || q && !Qe.has(ce.id)) return Le;
            if ($ || (ce.items = So(ce, Le)), Le.items.length <= nn || ce.count <= ce.items.length) return ce;
            const d = A.get(ce.id) ?? 0, h = Qe.has(ce.id) && d >= Tn ? xo(R.get(ce.id), d, Le.items.length) : void 0, b = Le.items.findIndex((se) => se.id === ce.items.at(-1)?.id) + 1, T = _n(ce.items, Le.items.slice(b || ce.items.length), ce.count);
            if (!h) return { ...ce, items: T, after: T.length < ce.count ? Le.after : void 0 };
            const I = T.findIndex((se) => se.id === h.cursor.id) + 1 || h.row, P = Math.min(2 * Tt, Le.items.length - h.row), Y = Ct(await e.work.boardRead(
              l.board_id,
              "query",
              { ...yn(Se, { ...ce, after: h.cursor }, he, P), ...Te }
            )), ee = _n([...T.slice(0, I), ...Y.items ?? []], T.slice(I + P), ce.count), de = I + P >= T.length ? Y.after : Le.after;
            return { ...ce, items: ee, after: ee.length < ce.count ? de : void 0 };
          }))
        })));
        if (!x()) return;
        const pt = new Map(i.value.flatMap((ye) => ye.columns.map((ce) => [ce.id, ce])));
        i.value = rt.map((ye) => ({
          ...ye,
          columns: ye.columns.map((ce) => {
            const Le = pt.get(ce.id), d = Le !== it.get(ce.id) || g.value.get(ce.id) === !0;
            return Le && (d || X.value.has(ce.id)) ? Le : ce;
          })
        })), c.value = nt, L = Math.max(L, Ue.as_of);
      }
      a.value = be;
    } catch (ue) {
      x() && xe(ue, $);
    } finally {
      x() && (v.value = !1);
    }
  }
  function ne(V, $) {
    const E = new Map(g.value);
    $ === void 0 ? E.delete(V) : E.set(V, $), g.value = E;
  }
  async function Ve(V) {
    if (g.value.get(V.id) === !0 || !V.after || !a.value) return;
    const $ = k, E = e.board().board_id, H = V.after, me = yn(Qt(a.value, n.value), V, Pe());
    ne(V.id, !0);
    try {
      const l = Ct(await e.work.boardRead(E, "query", me));
      if ($ !== k) return;
      const p = new Set(V.items.map((z) => z.id)), x = (l.items ?? []).filter((z) => !p.has(z.id));
      x.length && i.value.some((z) => z.columns.includes(V)) && R.set(V.id, [...R.get(V.id) ?? [], { row: V.items.length, cursor: H }]), i.value = i.value.map((z) => ({
        ...z,
        columns: z.columns.map((B) => B === V ? {
          ...B,
          after: l.after,
          items: [...B.items, ...x]
        } : B)
      })), L = Math.max(L, l.as_of), ne(V.id);
    } catch (l) {
      if ($ !== k) return;
      ne(V.id, l), mt(l) && xe(l);
    }
  }
  function F(V, $) {
    const E = A.get(V) ?? 0;
    return A.set(V, $), $ >= Tn && Math.floor($ / Tt) !== Math.floor(E / Tt);
  }
  function ve(V) {
    return V.length ? v.value ? !0 : i.value.some(($) => $.columns.some((E) => V.includes(E.id) && (E.asOf ?? 0) < ge)) : !1;
  }
  async function Xe(V) {
    const $ = s.value;
    if (!(v.value || !$)) {
      if (V === 1) {
        if (!$.after) return;
        o.value = [...o.value.slice(0, u.value + 1), $.after];
      } else if (!u.value) return;
      await Ie(void 0, u.value + V);
    }
  }
  return {
    context: S,
    saved: a,
    lanes: i,
    backlog: s,
    backlogIndex: u,
    error: f,
    fetching: v,
    paging: g,
    subgroupLimited: c,
    visible: N,
    held: X,
    select: ze,
    activate: we,
    refresh: Ie,
    more: Ve,
    pageBacklog: Xe,
    visibleRow: F,
    visibleNeedsRefresh: ve
  };
}
const Io = ["aria-label"], To = {
  key: 0,
  class: "kanban-view-notice",
  role: "status"
}, _o = {
  key: 4,
  class: "kanban-board-pane"
}, qo = /* @__PURE__ */ Ke({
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
    const a = Pt(), i = wt(() => import("./BacklogEditor-B422ox-r.js")), s = wt(() => import("./BacklogTable-CHchXZO6.js")), o = e, u = n, f = ie([]), v = /* @__PURE__ */ new Map(), c = j(""), g = j(), S = j(), O = j(), N = ie(), X = ie(/* @__PURE__ */ new Set()), R = ie(), A = ie(), k = ie(), L = W(() => o.board.access.read && o.board.access.write), ge = W(() => un(o.schema.extensions, o.board.access)), re = Co({
      board: () => o.board,
      schema: () => o.schema,
      tab: () => o.route.tab,
      work: o.work,
      firstView: o.firstView,
      readView: () => o.readView,
      sharedView: () => o.sharedView,
      accessLost: () => {
        k.value = void 0, A.value = void 0, u("accessLost"), H(void 0, !0);
      }
    }), { context: le, lanes: fe, backlog: xe, backlogIndex: De, error: Ce, fetching: ze, paging: Pe, subgroupLimited: Me } = re, we = W(() => o.route.tab === "backlog" || !!o.sharedView), Ie = W(() => o.sharedView?.view.columns ?? re.saved.value?.view.columns), ne = W(() => fe.value.find((y) => y.id === c.value) ?? fe.value[0]), Ve = W((y) => {
      if (!o.board.access.read) return;
      const w = o.schema.generation;
      if (o.route.tab !== "board") return y?.generation === w ? y : void 0;
      if (ne.value) return { generation: w, lane: ne.value, context: le.value, paging: Pe.value };
    }), F = W(() => fe.value.some((y) => y.columns.some((w) => w.count > 0))), ve = po({
      board: () => o.board.board_id,
      statuses: () => Ft(o.schema).statuses,
      counted: () => o.route.tab === "board" && fe.value.length && !f.value.length ? fe.value.flatMap((y) => y.columns.map(({ state: w, count: q }) => ({ state: w, count: q }))) : void 0,
      seen: () => we.value ? xe.value?.as_of : void 0,
      read: async (y) => {
        const w = o.readView ?? Vt(o.work, o.board.board_id), q = Qt(await w(ln("board")), []);
        return (Ct(await o.work.boardRead(o.board.board_id, "query", { ...q, group_by: "state", limit: 1, min_seq: y })).groups ?? []).map((ke) => ({ state: String(ke.value), count: ke.count }));
      }
    }), Xe = W(() => {
      const y = new Set(le.value.fields.filter((w) => w.type === "principal").map((w) => w.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...we.value ? Ie.value ?? [] : []])].filter((w) => y.has(w));
    }), V = o.usePrincipalNames?.(() => ((we.value ? xe.value?.items : ne.value?.columns.filter((w) => re.visible.value.includes(w.id)).flatMap((w) => w.items)) ?? []).flatMap((w) => Xe.value.map((q) => Zt(w.values[q]))));
    let $ = !0;
    st(() => {
      $ = !1;
    });
    let E;
    function H(y, w = !1, q) {
      (o.invalidate ?? E?.invalidate)?.(y, w, q);
    }
    t({ refresh: re.refresh, boardSummary: ve }), te(() => o.board.board_id, (y, w, q) => {
      if (o.invalidate) return;
      const Z = Kn(async (Je) => {
        Je.revalidate && await o.revalidate?.(), $ && o.board.board_id === y && await re.refresh(Je);
      });
      E = Z;
      const ke = Hn(y, Z, () => Z.stop());
      Z.invalidate(), q(() => {
        ke(), Z.stop(), E === Z && (E = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let me = !1;
    ha(() => {
      me = !0;
    }), ga(() => {
      me && (me = !1, H());
    });
    let l = !1;
    Bn(() => {
      l && !o.invalidate && H(void 0, !0), l = !0;
    }), te([() => o.board.board_id, () => o.schema.generation], () => {
      v.clear(), f.value = [], c.value = "";
    }), te(() => o.route.tab, (y) => {
      f.value = v.get(y) ?? [], k.value = void 0, R.value = void 0, A.value = void 0, re.activate(o.sequence);
    }, { immediate: !0 }), te(() => o.sharedView?.view_id, (y) => {
      y && re.activate(o.sequence);
    }), te(() => o.schema.generation, () => H()), te(() => o.board.access.write, (y) => {
      y || (k.value = void 0, A.value = void 0);
    }), te(ge, (y) => {
      const w = new Set(y.map((Z) => Z.id)), q = f.value.filter((Z) => !Z.id.includes(":") || w.has(Z.id));
      q.length !== f.value.length && p(q);
    });
    function p(y) {
      v.set(o.route.tab, y), f.value = y, re.select(y.map((w) => w.selection)), re.activate(o.sequence);
    }
    function x(y) {
      const w = typeof y.state == "string" ? y.state : void 0;
      N.value = { item: y.id, status: w }, u("openIssue", y, oe(y));
    }
    function z(y) {
      if (o.route.tab !== "board") return;
      const w = re.visible.value;
      re.visible.value = y, w.length && re.visibleNeedsRefresh(y.filter((q) => !w.includes(q))) && H();
    }
    function B(y) {
      const w = re.held.value;
      w.size === y.length && y.every((q) => w.has(q)) || (re.held.value = new Set(y), w.size && !y.length && H());
    }
    function ae(y, w) {
      o.route.tab === "board" && re.visibleRow(y, w) && H();
    }
    te(() => o.route.issue, async (y, w) => {
      if (y || !w) return;
      const q = N.value ?? { item: w };
      await et(), o.route.tab === "board" && S.value?.restore(q.item, q.status), we.value && O.value?.restore(q.item);
    });
    function oe(y, w = "assignee") {
      return V?.(Zt(y.values[w]));
    }
    async function ue(y) {
      const w = await ci(o.work, o.board.board_id, y, ["transitions"]), q = le.value.itemTypes.find((ke) => ke.id === w.item.type)?.process, Z = le.value.definitions.find((ke) => ke.id === q)?.transitions;
      return { ...w, transitions: w.transitions?.filter((ke) => !Z?.some((Je) => Je.id === ke.id && Je.preparer)) };
    }
    function be(y, w) {
      const q = le.value.itemTypes.find((Z) => Z.id === y.type)?.process;
      return le.value.definitions.find((Z) => Z.id === q)?.states.find((Z) => Z.id === w)?.require;
    }
    async function Se(y) {
      if (!L.value) return [];
      const w = await ue(y.id);
      return !w.access.write || w.item.state !== y.state ? [] : [...new Set((w.transitions ?? []).filter((q) => Cn(
        w,
        { item: y.id, source: String(w.item.state), target: q.to },
        be(y, q.to)
      )).map((q) => q.to))];
    }
    function he(y, w) {
      const q = new Set(X.value);
      w ? q.add(y) : q.delete(y), X.value = q;
    }
    async function Te(y) {
      if (!L.value || X.value.has(y.item) || A.value) return { status: "rejected" };
      const w = o.board.board_id;
      he(y.item, !0), R.value = void 0;
      try {
        const q = await ue(y.item);
        if (!$ || o.board.board_id !== w || !L.value) return { status: "rejected" };
        const Z = Cn(q, y, be(q.item, y.target));
        if (!Z) throw new Error("Work does not currently allow this move. Check its status and required fields.");
        if (Z.required.length)
          return N.value = { item: y.item, status: y.source }, u("moveForm", { detail: q, plan: Z }), { status: "fields" };
        const ke = await _e(In(Z.operations));
        if (ke) return { status: "applied", sequence: ke.seq ?? ke.as_of };
      } catch (q) {
        o.board.board_id === w && (R.value = q);
      } finally {
        he(y.item, !1);
      }
      return { status: "rejected" };
    }
    async function _e(y) {
      if (!L.value || A.value && A.value !== y) return;
      const w = y.ops[0].item, q = o.board.board_id;
      R.value = void 0, he(w, !0);
      try {
        const Z = await ko(o.work, q, y);
        return !$ || o.board.board_id !== q ? void 0 : (A.value = void 0, k.value = void 0, H(Z.seq ?? Z.as_of, !1, Z.token), Z);
      } catch (Z) {
        if (!$ || o.board.board_id !== q) return;
        Z instanceof Ze && Z.retryable ? (A.value = y, await re.refresh()) : (A.value = void 0, mt(Z) && H(void 0, !0)), R.value = Z;
      } finally {
        he(w, !1);
      }
    }
    function Be(y) {
      !L.value || A.value || (R.value = void 0, k.value = y);
    }
    function qe(y) {
      y.length && _e(In(y));
    }
    return (y, w) => e.board.access.read ? kt((m(), _("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      kt(Q("div", {
        ref_key: "statusHost",
        ref: g,
        class: "kanban-status-host"
      }, null, 512), [
        [Lt, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || we.value ? (m(), G(wo, {
        key: 0,
        board: e.board.board_id,
        context: r(le),
        placements: ge.value,
        selection: f.value,
        control: e.filterHost,
        onApply: p
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : K("", !0),
      r(Ce) || R.value && !k.value ? (m(), _("div", {
        key: 1,
        class: tt(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(Ce) }]),
        role: "alert"
      }, [
        D(r(We), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        Q("span", null, pe(r(ot)(r(Ce) || R.value).message), 1),
        r(Ce) ? (m(), G(r(Fe), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: w[0] || (w[0] = (q) => H(void 0, !0))
        })) : K("", !0),
        A.value ? (m(), G(r(Fe), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: X.value.size > 0,
          onClick: w[1] || (w[1] = (q) => _e(A.value))
        }, null, 8, ["disabled"])) : K("", !0),
        !r(Ce) && !A.value ? (m(), G(r(Fe), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: w[2] || (w[2] = (q) => R.value = void 0)
        }, {
          icon: Ae(() => [
            D(r(We), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : K("", !0)
      ], 2)) : K("", !0),
      r(ze) && !ne.value && !r(xe) ? (m(), G(Yn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading " + r(a).many + "…",
        compact: e.compact
      }, null, 8, ["variant", "label", "compact"])) : K("", !0),
      e.route.tab === "board" && ne.value ? (m(), _(Re, { key: 3 }, [
        r(Me) ? (m(), _("p", To, "Work could not load the swimlanes. Showing status columns.")) : K("", !0),
        !F.value && f.value.length ? (m(), G(It, {
          key: 1,
          icon: "tabler:filter-off",
          role: "status",
          title: "No " + r(a).many + " match these filters.",
          cta: "Clear filters",
          onCta: w[3] || (w[3] = (q) => p([]))
        }, null, 8, ["title"])) : K("", !0),
        r(fe).length > 1 ? (m(), G(an, {
          key: 2,
          to: g.value,
          disabled: !g.value
        }, [
          D(r(Dt), {
            "model-value": ne.value.id,
            options: r(fe),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": w[4] || (w[4] = (q) => c.value = q)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : K("", !0)
      ], 64)) : K("", !0),
      Ve.value ? kt((m(), _("div", _o, [
        (m(), G(mo, {
          ref_key: "boardViewport",
          ref: S,
          key: Ve.value.lane.id,
          active: e.route.tab === "board",
          columns: Ve.value.lane.columns,
          context: Ve.value.context,
          placements: ge.value,
          writable: L.value,
          compact: e.compact,
          "pending-ids": X.value,
          paging: Ve.value.paging,
          destinations: Se,
          person: oe,
          move: Te,
          "open-issue-state": e.openIssueState,
          "status-host": g.value,
          frozen: !!e.route.issue,
          unused: !F.value,
          onCreate: w[5] || (w[5] = (q) => u("createIssue")),
          onVisible: z,
          onHold: B,
          onWindow: ae,
          onOpen: x,
          onMore: r(re).more,
          onPrefetch: w[6] || (w[6] = (q) => u("prefetchIssue", q)),
          onCancelPrefetch: w[7] || (w[7] = (q) => u("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "unused", "onMore"]))
      ], 512)), [
        [Lt, e.route.tab === "board" && (F.value || !f.value.length)]
      ]) : K("", !0),
      (m(), G(Yt, { max: 1 }, [
        we.value && r(xe) ? (m(), G(r(s), {
          key: 0,
          ref_key: "backlogTable",
          ref: O,
          page: r(xe),
          "page-index": r(De),
          label: e.sharedView?.title ?? "Backlog",
          columns: Ie.value,
          context: r(le),
          writable: L.value,
          "can-edit": !!e.fieldControl,
          fetching: r(ze),
          person: oe,
          "pending-ids": X.value,
          onOpen: x,
          onPage: r(re).pageBacklog,
          onEdit: Be
        }, {
          empty: Ae(() => [
            D(It, {
              icon: "tabler:list-details",
              role: "status",
              title: "No " + r(a).many + (f.value.length ? " match these filters." : e.sharedView ? " in this view." : " in the backlog.")
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : K("", !0)
      ], 1024)),
      k.value && L.value && e.fieldControl ? (m(), G(r(i), {
        key: k.value.id,
        board: e.board.board_id,
        work: e.work,
        item: k.value,
        fields: r(le).fields,
        "field-control": e.fieldControl,
        pending: X.value.has(k.value.id),
        locked: !!A.value,
        "mutation-error": R.value,
        onClose: w[8] || (w[8] = (q) => k.value = void 0),
        onApply: qe,
        onRetry: w[9] || (w[9] = (q) => A.value && _e(A.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : K("", !0)
    ], 8, Io)), [
      [Lt, e.route.tab === "board" || we.value]
    ]) : K("", !0);
  }
}), Ro = /* @__PURE__ */ Ke({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, n = W(() => t.item && hi(t.placements, t.item.type));
    return (a, i) => e.item && n.value ? (m(), _(Re, { key: 0 }, [
      (m(!0), _(Re, null, He(n.value.badges, (s) => (m(), G(Nt, {
        key: s.id,
        placement: s,
        input: { item: r(ia)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (m(!0), _(Re, null, He(n.value.panels, (s) => (m(), G(Nt, {
        key: s.id,
        placement: s,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : K("", !0);
  }
}), qn = "/work-kanban", Po = /* @__PURE__ */ new Set(["board", "issue"]), Oo = /^[a-z][a-z0-9_-]*$/;
function Rn(e) {
  if (e)
    try {
      const t = decodeURIComponent(e);
      if (t !== "." && t !== ".." && !/[/\\\s?#]/u.test(t)) return t;
    } catch {
      return;
    }
}
function Ao(e) {
  if (!e) return { tab: "board" };
  const [t, n, ...a] = e.split("/"), i = Rn(n);
  if (t !== "board" || !i) return;
  const s = a[0], o = s && !Po.has(s) && Oo.test(s) ? s : "board", u = o === "board" ? a : a.slice(1);
  if (!u.length) return { board: i, tab: o };
  const f = Rn(u[1]);
  if (u.length === 2 && u[0] === "issue" && f) return { board: i, tab: o, issue: f };
}
function dt({ board: e, tab: t, issue: n }) {
  if (!e) return "";
  const a = "board/" + encodeURIComponent(e), i = t === "board" ? a : a + "/" + t;
  return n ? i + "/issue/" + encodeURIComponent(n) : i;
}
function Pn(e, t) {
  return dt({ board: e, tab: "board", issue: t });
}
function On(e, t) {
  const n = Ao(e);
  return n?.issue && n.tab === "board" && t && t.board === n.board ? { ...n, tab: t.tab } : n;
}
function An(e, t, n) {
  return { board: t, tab: n.includes(e.tab) ? e.tab : "board" };
}
function Bo(e) {
  const t = dt({ board: e.board, tab: e.tab });
  return { path: t, back: { within: t } };
}
const Lo = {
  class: "kanban-glyph-sprite",
  "aria-hidden": "true",
  focusable: "false"
}, Eo = ["id"], Fo = /* @__PURE__ */ Ke({
  __name: "GlyphSprite",
  setup(e) {
    return (t, n) => (m(), _("svg", Lo, [
      (m(!0), _(Re, null, He(r(ki), (a) => (m(), _("symbol", {
        id: r(sa)(a),
        key: a,
        viewBox: "0 0 24 24"
      }, [
        D(r(We), {
          icon: a,
          width: "24",
          height: "24"
        }, null, 8, ["icon"])
      ], 8, Eo))), 128))
    ]));
  }
}), zo = {
  key: 0,
  class: "kx-system-tab-count"
}, Vo = /* @__PURE__ */ Ke({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (m(), G(r(Ma), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: Ae(() => [
        D(r($a), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Ae(() => [
            (m(!0), _(Re, null, He(e.items, (a) => (m(), G(r(Sa), Vn({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: Ae(() => [
                vt(pe(a.label), 1),
                a.count !== void 0 ? (m(), _("b", zo, pe(a.count), 1)) : K("", !0)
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
}), jo = { class: "kanban-chrome" }, No = { class: "kx-head kanban-head" }, Wo = { class: "kx-head-icon" }, Do = { class: "kx-head-text" }, Uo = { class: "kanban-board-picker-actions" }, Ko = {
  key: 0,
  role: "alert"
}, Ho = ["title"], Jo = { class: "kx-head-actions kanban-actions" }, Go = { class: "kanban-head-create" }, Yo = /* @__PURE__ */ Ke({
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
    const n = Pt(), a = e, i = t, s = j(), o = j(!1);
    te(() => a.refreshing, (g, S, O) => {
      if (o.value = !1, !g) return;
      const N = setTimeout(() => {
        o.value = !0;
      }, 200);
      O(() => clearTimeout(N));
    }, { immediate: !0 });
    const u = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function f() {
      s.value?.hide(), i("create");
    }
    function v(g) {
      s.value?.hide(), i("copy", g);
    }
    function c(g) {
      a.tabs.some((S) => S.value === g) && i("tab", g);
    }
    return (g, S) => (m(), _("div", jo, [
      Q("header", No, [
        Q("div", Wo, [
          D(r(We), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        Q("div", Do, [
          S[6] || (S[6] = Q("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          D(r(Dt), {
            ref_key: "picker",
            ref: s,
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
            "onUpdate:modelValue": S[3] || (S[3] = (O) => typeof O == "string" && i("select", O))
          }, {
            dropdownicon: Ae(() => [
              D(r(We), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Ae(() => [
              Q("div", Uo, [
                e.pageError ? (m(), _("small", Ko, pe(e.pageError), 1)) : K("", !0),
                e.hasMore ? (m(), G(r(Fe), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: S[0] || (S[0] = yt((O) => i("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : K("", !0),
                D(r(Fe), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: yt(f, ["stop"])
                }, {
                  icon: Ae(() => [
                    D(r(We), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (m(), G(r(Fe), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: S[1] || (S[1] = yt((O) => v("board"), ["stop"]))
                }, {
                  icon: Ae(() => [
                    D(r(We), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : K("", !0),
                e.issueOpen ? (m(), G(r(Fe), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy " + r(n).one + " link",
                  onClick: S[2] || (S[2] = yt((O) => v("issue"), ["stop"]))
                }, {
                  icon: Ae(() => [
                    D(r(We), {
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
          }, pe(e.summary), 9, Ho)) : K("", !0)
        ]),
        Q("div", Jo, [
          e.active && e.tab === "board" ? (m(), G(r(Fe), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: S[4] || (S[4] = (O) => i("density"))
          }, {
            icon: Ae(({ class: O }) => [
              D(r(We), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: tt(O),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : K("", !0),
          Bt(g.$slots, "open-key"),
          Bt(g.$slots, "filters"),
          e.active ? (m(), G(r(Fe), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: o.value,
            disabled: e.refreshing,
            onClick: S[5] || (S[5] = (O) => i("refresh"))
          }, {
            icon: Ae(({ class: O }) => [
              D(r(We), {
                icon: "tabler:refresh",
                class: tt(O),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : K("", !0),
          Q("div", Go, [
            Bt(g.$slots, "create-issue")
          ])
        ])
      ]),
      e.active || e.refreshing ? (m(), G(Vo, {
        key: 0,
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: a.tabs.map((O) => ({ ...O, controls: e.panel })),
        "onUpdate:value": c
      }, null, 8, ["value", "items"])) : K("", !0)
    ]));
  }
});
function Xo(e, t) {
  const n = e.trim().toUpperCase();
  return /^\d+$/.test(n) ? t && t + "-" + n : /^[A-Z][A-Z0-9]*-\d+$/.test(n) ? n : void 0;
}
const Zo = ["aria-label"], Qo = ["id"], es = /* @__PURE__ */ Ke({
  __name: "OpenByKey",
  props: {
    prefix: {},
    resolve: { type: Function }
  },
  emits: ["open"],
  setup(e, { emit: t }) {
    const n = Pt(), a = e, i = t, s = Wt(), o = j(""), u = j(""), f = j(!1), v = W(() => (a.prefix ?? "ABC") + "-12");
    te(o, () => {
      u.value = "";
    });
    async function c() {
      if (f.value || !o.value.trim()) return;
      const g = Xo(o.value, a.prefix);
      if (!g) {
        u.value = "Type a key such as " + v.value + ".";
        return;
      }
      f.value = !0;
      try {
        i("open", await a.resolve(g)), o.value = "";
      } catch (S) {
        u.value = mt(S) ? "There is no " + g + " on this board." : ot(S).message;
      } finally {
        f.value = !1;
      }
    }
    return (g, S) => (m(), _("form", {
      class: "kanban-open-key",
      role: "search",
      style: gt({ "--kanban-key-length": v.value.length }),
      "aria-label": "Open " + r(n).a + " by its key",
      onSubmit: yt(c, ["prevent"])
    }, [
      D(r(We), {
        icon: "tabler:hash",
        "aria-hidden": "true"
      }),
      D(r(Ca), {
        modelValue: o.value,
        "onUpdate:modelValue": S[0] || (S[0] = (O) => o.value = O),
        placeholder: v.value,
        "aria-label": r(n).One + " key",
        title: "Open " + r(n).a + " by its key",
        autocomplete: "off",
        spellcheck: "false",
        invalid: !!u.value,
        readonly: f.value,
        "aria-describedby": u.value ? r(s) : void 0,
        onKeydown: S[1] || (S[1] = ya((O) => o.value = "", ["esc"]))
      }, null, 8, ["modelValue", "placeholder", "aria-label", "title", "invalid", "readonly", "aria-describedby"]),
      u.value ? (m(), _("small", {
        key: 0,
        id: r(s),
        role: "alert"
      }, pe(u.value), 9, Qo)) : K("", !0)
    ], 44, Zo));
  }
});
class At {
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
const la = ["board", "backlog"], ts = /* @__PURE__ */ new Set([...la, "issue"]);
function Rt(e) {
  return e.target.slice(6);
}
function ua(e, t) {
  if (!t) return [];
  const n = new Set(e?.plugins?.filter((a) => a.active).map((a) => a.plugin));
  return un(e?.extensions, t).filter((a) => a.slot === "board_panel" && n.has(a.plugin) && !ts.has(Rt(a)) && !en(Rt(a)));
}
function Gt(e, t, n = []) {
  return [...la, ...n.map((a) => zt(a)), ...ua(e, t).map(Rt)];
}
const ns = 3;
function as(e, t, n, a) {
  let i = new At(t.boards), s, o;
  const u = qt(), f = ie([]), v = ie(), c = ie(), g = ie(), S = ie(), O = j(!1), N = ie(), X = j(!1), R = ie(), A = j(!1), k = ie(), L = j(!0), ge = ie([]), re = j(!1), le = ie(), fe = W(() => Gt(c.value, v.value?.access, ge.value)), xe = /* @__PURE__ */ new Map();
  function De() {
    const $ = v.value?.board_id;
    if (!(!$ || !c.value))
      for (xe.delete($), xe.set($, { board: v.value, schema: c.value, readView: g.value }); xe.size > ns; ) xe.delete(xe.keys().next().value);
  }
  function Ce() {
    f.value = i.boards, L.value = i.hasMore;
  }
  function ze($) {
    o !== $ && (s?.(), o = $, s = $ ? a($, () => we(!0, $), () => Pe($)) : void 0);
  }
  function Pe($) {
    v.value?.board_id === $ && (u(), xe.delete($), i.remove($), Ce(), Me(), O.value = !1, N.value = void 0, R.value = void 0, X.value = !0);
  }
  function Me() {
    v.value = void 0, c.value = void 0, g.value = void 0, S.value = void 0, ze();
  }
  async function we($ = !1, E) {
    const H = e.value, me = u();
    if (!H) {
      Me();
      return;
    }
    const l = E ?? H.board, p = l !== v.value?.board_id || !v.value, x = p && !$ && l ? xe.get(l) : void 0;
    p && (De(), Me()), x && (v.value = x.board, c.value = x.schema, g.value = x.readView, ze(x.board.board_id), H.board !== x.board.board_id && n({ path: dt(An(H, x.board.board_id, Gt(x.schema, x.board.access))) })), X.value = !1, R.value = void 0, N.value = void 0, O.value = !0;
    const z = $ ? new At(t.boards) : i;
    let B;
    const ae = H.tab === "board" ? "board" : H.tab === "backlog" ? "backlog" : void 0, oe = z.resolve(l);
    function ue(Te, _e) {
      if (!p || x || !ae) return;
      const Be = _e(ln(ae)), qe = Be.then((y) => {
        if (me() && e.value?.tab === ae) return ui(t, ae, y);
      });
      return Be.catch(() => {
      }), qe.catch(() => {
      }), { board: Te, tab: ae, view: Be, page: qe };
    }
    const be = l ? t.schema(l) : void 0, Se = l && (p && !x || $) ? Vt(t, l) : void 0, he = l && Se ? ue(l, Se) : void 0;
    be?.catch(() => {
    });
    try {
      if (B = await oe, !me()) return;
      if (i = z, Ce(), !B) {
        l && xe.delete(l), Me();
        const qe = l ? await new At((y) => t.boards(y, !0)).resolve(l) : void 0;
        if (!me()) return;
        R.value = qe?.ui_app ? void 0 : qe, X.value = !!l;
        return;
      }
      if (B.status && B.status !== "ready") {
        ze(), v.value = B, c.value = void 0, g.value = void 0;
        return;
      }
      const Te = be ?? t.schema(B.board_id), _e = Se ?? (p && !x || $ ? Vt(t, B.board_id) : g.value);
      S.value = he ?? (_e && ue(B.board_id, _e)), ze(B.board_id);
      const Be = await Te;
      if (!me()) return;
      if (g.value = _e, v.value = B, c.value = Be, !x && (!H.board || E && H.board !== B.board_id)) {
        const qe = An(H, B.board_id, Gt(Be, B.access));
        n({ path: dt(qe) });
      }
    } catch (Te) {
      if (!me()) return;
      mt(Te) ? (l && xe.delete(l), Me(), B && Te instanceof Ze && Te.status !== 401 ? i.remove(B.board_id) : i = new At(t.boards), Ce(), X.value = !0) : N.value = Te;
    } finally {
      me() && (O.value = !1);
    }
  }
  async function Ie() {
    if (A.value) return;
    const $ = i;
    A.value = !0, k.value = void 0;
    try {
      await $.loadMore(), i === $ && Ce();
    } catch (E) {
      i === $ && (k.value = E);
    } finally {
      A.value = !1;
    }
  }
  const ne = qt();
  te(g, async ($) => {
    const E = ne();
    if (ge.value = [], re.value = !1, le.value = void 0, !!$)
      try {
        const H = await $.shared();
        E() && (ge.value = H);
      } catch (H) {
        E() && (le.value = H);
      } finally {
        E() && (re.value = !0);
      }
  }), te([() => e.value?.board, () => !!e.value], ([$, E]) => {
    (!E || !v.value || $ !== v.value.board_id) && we();
  }, { immediate: !0 }), st(() => {
    u(), s?.();
  });
  function Ve($) {
    !v.value || !fe.value.includes($) || n({ path: dt({ board: v.value.board_id, tab: $ }) });
  }
  function F($, E = v.value?.board_id) {
    E && e.value && n({ path: Pn(E, $) });
  }
  let ve;
  te(e, ($, E) => {
    ve = E;
  }, { flush: "sync" });
  function Xe() {
    const $ = e.value;
    if (!$?.issue) return;
    const E = Bo($);
    n(ve && !ve.issue && dt(ve) === E.path ? E : { path: E.path });
  }
  function V() {
    const $ = v.value, E = e.value;
    if (!$ || !E) return;
    const H = { ...E, board: $.board_id };
    return {
      board: `${qn}/${dt({ ...H, issue: void 0 })}`,
      issue: H.issue ? `${qn}/${Pn($.board_id, H.issue)}` : void 0
    };
  }
  return {
    boards: f,
    board: v,
    schema: c,
    firstView: S,
    readView: g,
    sharedViews: ge,
    sharedLoaded: re,
    sharedError: le,
    allowedTabs: fe,
    loading: O,
    error: N,
    missing: X,
    appless: R,
    paging: A,
    pagingError: k,
    hasMore: L,
    refresh: we,
    loadMore: Ie,
    openTab: Ve,
    openIssue: F,
    closeIssue: Xe,
    links: V,
    select: ($) => $ !== v.value?.board_id ? we(!1, $) : void 0,
    created: ($) => we(!0, $)
  };
}
const is = ["data-issue-full", "data-issue-open"], os = ["inert"], ss = ["id", "aria-label"], rs = {
  key: 0,
  class: "kanban-copy-status",
  role: "status"
}, ls = {
  key: 1,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, us = {
  key: 2,
  class: "kanban-notice",
  role: "status"
}, cs = {
  key: 5,
  class: "kanban-views"
}, ds = {
  key: 6,
  class: "kanban-notice",
  role: "status"
}, fs = {
  key: 0,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, vs = {
  key: 1,
  class: "kanban-notice",
  role: "status"
}, ms = {
  key: 0,
  class: "kanban-visually-hidden",
  role: "status"
}, bs = /* @__PURE__ */ Ke({
  __name: "KanbanPage",
  setup(e) {
    const t = wt(() => import("./CreateIssue-CjLxvUpd.js")), n = wt(() => import("./FieldControl-B6MUTmS1.js")), a = () => import("./IssueDrawer-CVn3E0N4.js"), i = wt(a), s = wt(() => import("./NewBoardDialog-D8aNApvX.js")), o = ca(), u = Wt(), f = da(), v = j(), c = W((M) => {
      const C = On(v.value ?? o.value.route, M);
      return C?.board === M?.board && C?.tab === M?.tab && C?.issue === M?.issue ? M : C;
    });
    te(() => o.value.route, () => {
      v.value = void 0;
    }, { flush: "sync" });
    function g(M) {
      const C = On(M.path, c.value);
      C?.board && (C.board === c.value?.board || C.board === F.value?.board_id) && (v.value = M.path), f("navigate", M);
    }
    const S = Ra((M) => jn.request(M));
    function O() {
      z.value && wa.navigate("/system/work/" + encodeURIComponent(z.value.board_id));
    }
    const N = j(!1), X = j(!1), R = j(!1), A = j(), k = j(""), L = j(!1), ge = j(!1), re = j(), le = j(), fe = j(), xe = j(), De = j(), Ce = j(), ze = W(() => {
      const M = Ce.value?.openedItem;
      return M?.id === c.value?.issue ? M?.state : void 0;
    }), Pe = j(), Me = ie(), we = W(() => Me.value?.item === c.value?.issue ? Me.value?.plan : void 0);
    let Ie;
    const ne = as(c, S, g, (M, C, U) => {
      const J = Kn(async (Ne) => {
        if (Ne.revalidate && (await C(), await et()), Ie !== J || !ue.value) return;
        const $e = Math.max(
          Pe.value ?? 0,
          Ne.minSeq ?? 0,
          Ne.revalidate ? ve.value?.as_of ?? 0 : 0
        ) || void 0;
        Ne.revalidate && Pe.value === $e && Ce.value?.refresh($e), Pe.value = $e, await De.value?.refresh({ ...Ne, minSeq: $e });
      });
      Ie = J;
      const je = Hn(M, J, U);
      return () => {
        je(), J.stop(), Ie === J && (Ie = void 0, Pe.value = void 0, Me.value = void 0);
      };
    }), { boards: Ve, board: F, schema: ve, firstView: Xe, readView: V, sharedViews: $, sharedLoaded: E, sharedError: H, allowedTabs: me, loading: l, error: p, missing: x, appless: z, hasMore: B, paging: ae, pagingError: oe } = ne, ue = W(() => !!c.value && F.value?.board_id === c.value.board && !!ve.value), be = W(() => $.value.find((M) => zt(M) === c.value?.tab)), Se = W(() => c.value && !me.value.includes(c.value.tab) && !(en(c.value.tab) && !E.value) ? c.value.tab : void 0), he = W(() => c.value?.tab === "board" || c.value?.tab === "backlog" || !!be.value), Te = j(), _e = W(() => ue.value && (c.value?.issue || Te.value === F.value?.board_id) ? F.value?.board_id : void 0), Be = ie(), qe = W(() => Be.value?.board === c.value?.board && Be.value?.item.id === c.value?.issue ? Be.value : void 0);
    let y, w;
    function q() {
      clearTimeout(w), w = void 0;
    }
    function Z(M) {
      if (q(), c.value?.issue) return;
      const C = F.value?.board_id;
      a().catch(() => {
      }), w = setTimeout(() => ke(M, C), 80);
    }
    st(q), te(() => c.value?.tab, q);
    function ke(M, C = F.value?.board_id, U) {
      if (!C || C !== F.value?.board_id) return;
      const J = F.value.access.write;
      if (!U && y?.board === C && y.issue === M && y.writable === J && y.sequence === Pe.value) return;
      const je = ja(S, C, M, J, Pe.value, U), Ne = { board: C, issue: M, writable: J, sequence: Pe.value, result: je };
      y = Ne, je.catch(() => {
        y === Ne && (y = void 0);
      });
    }
    function Je(M, C, U, J) {
      const je = y;
      if (je?.board === M && je.issue === C && je.writable === U && je.sequence === J)
        return je.result;
    }
    function Ue(M, C) {
      q(), ke(M, C), ne.openIssue(M, C);
    }
    function nt(M, C) {
      F.value && (Be.value = { board: F.value.board_id, item: M, assignee: C }), Ue(M.id);
    }
    te([_e, () => c.value?.issue], ([M, C]) => {
      M && C ? ke(C, M) : (q(), Be.value = void 0);
    }, { flush: "sync" }), te(() => F.value?.board_id, () => {
      y = void 0;
    }), te(() => ue.value && F.value?.board_id, (M, C, U) => {
      if (!M) return;
      const J = fe.value?.ownerDocument.defaultView;
      if (!J?.requestIdleCallback) return;
      let je = 0, Ne = !0;
      const $e = J.requestAnimationFrame(() => {
        je = J.requestIdleCallback(() => {
          a().then(() => {
            Ne && (Te.value = M);
          }, () => {
          });
        }, { timeout: 600 });
      });
      U(() => {
        Ne = !1, J.cancelAnimationFrame($e), J.cancelIdleCallback(je);
      });
    });
    const Ge = /* @__PURE__ */ new Map();
    te(() => F.value?.board_id, () => Ge.clear());
    function it(M) {
      const C = F.value?.board_id;
      if (!C) return Promise.reject(new Error("No board is open."));
      let U = Ge.get(M);
      return U || (U = S.boardRead(C, "get", { item: { key: M } }).then((J) => J.item.id), U.catch(() => Ge.delete(M)), Ge.set(M, U)), U;
    }
    const Qe = W(() => Ya(ve.value ? Ft(ve.value).itemTypes : []));
    Xa(() => Qe.value), Va({ board: W(() => F.value?.board_id), schema: ve, resolve: it });
    const rt = W(() => F.value ? un(ve.value?.extensions, F.value.access) : []), pt = W(() => ua(ve.value, F.value?.access)), ye = W(() => pt.value.find((M) => Rt(M) === c.value?.tab)), ce = { board: "Board", backlog: "Backlog" }, Le = W(() => me.value.map((M) => ({
      value: M,
      label: ce[M] ?? $.value.find((C) => zt(C) === M)?.title ?? pt.value.find((C) => Rt(C) === M)?.title ?? M
    })));
    te(c, () => {
      ge.value = !1, k.value = "";
    }), te(() => c.value?.issue, (M) => {
      M !== Me.value?.item && (Me.value = void 0);
    });
    let d;
    te(() => c.value?.issue, (M, C) => {
      if (M && !C) {
        const U = fe.value?.getRootNode();
        let J = U instanceof ShadowRoot || U instanceof Document ? U.activeElement : void 0;
        if (J && fe.value?.contains(J)) {
          for (; J.shadowRoot?.activeElement; ) J = J.shadowRoot.activeElement;
          J instanceof HTMLElement && (d = J);
        }
      } else if (!M) {
        const U = d;
        d = void 0, et(() => {
          U?.isConnected && U.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), te(() => F.value?.board_id, () => {
      R.value = !1, A.value = void 0;
    });
    let h = !1;
    Bn(() => {
      h && (Ie ? b(void 0, !0) : ne.refresh(!0)), h = !0;
    });
    function b(M, C = !1, U) {
      Ie?.invalidate(M, C, U);
    }
    function T() {
      Ie ? b(void 0, !0) : ne.refresh(!0);
    }
    function I(M) {
      mt(M) && b(void 0, !0);
    }
    function P({ detail: M, plan: C }) {
      Me.value = { item: M.item.id, plan: C }, nt(M.item);
    }
    function Y(M) {
      const { id: C, key: U, type: J, state: je, version: Ne } = M;
      return { id: C, key: U, type: J, state: je, version: Ne, values: { title: Pa(M) } };
    }
    function ee(M, C, U) {
      b(C, !1, U), ke(M, F.value?.board_id, U), Ue(M);
    }
    function de() {
      A.value = F.value?.board_id, R.value = !0;
    }
    function se() {
      X.value = !0, N.value = !0;
    }
    async function Oe(M) {
      const C = ne.links()?.[M];
      if (C)
        try {
          await navigator.clipboard.writeText(new URL(C, document.baseURI).href), k.value = M === "board" ? "Board link copied." : Qe.value.One + " link copied.";
        } catch {
          k.value = "Could not copy the link.";
        }
    }
    return (M, C) => (m(), _("section", {
      ref_key: "surface",
      ref: re,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": ge.value,
      "data-issue-open": !!(Ce.value && c.value?.issue)
    }, [
      D(Yo, {
        boards: r(Ve),
        active: r(F),
        summary: De.value?.boardSummary,
        tab: c.value?.tab,
        tabs: Le.value,
        panel: r(u),
        "has-more": r(B),
        paging: r(ae),
        "page-error": r(oe) ? r(ot)(r(oe)).message : void 0,
        "issue-open": !!c.value?.issue,
        compact: L.value,
        refreshing: r(l),
        onSelect: r(ne).select,
        onLoadMore: r(ne).loadMore,
        onCreate: se,
        onCopy: Oe,
        onTab: r(ne).openTab,
        onDensity: C[1] || (C[1] = (U) => L.value = !L.value),
        onRefresh: T
      }, Ln({ _: 2 }, [
        ue.value && r(F) ? {
          name: "open-key",
          fn: Ae(() => [
            (m(), G(es, {
              key: r(F).board_id,
              prefix: r(ve)?.key_prefix ?? r(F).key_prefix,
              resolve: it,
              onOpen: Ue
            }, null, 8, ["prefix"]))
          ]),
          key: "0"
        } : void 0,
        ue.value && he.value ? {
          name: "filters",
          fn: Ae(() => [
            Q("div", {
              ref_key: "filterHost",
              ref: xe,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "1"
        } : void 0,
        ue.value && r(F) && r(ve) && r(F).access.write ? {
          name: "create-issue",
          fn: Ae(() => [
            D(r(Fe), {
              type: "button",
              label: "Create " + Qe.value.one,
              onClick: de
            }, {
              icon: Ae(({ class: U }) => [
                D(r(We), {
                  icon: "tabler:plus",
                  class: tt(U),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }, 8, ["label"]),
            A.value === r(F).board_id ? (m(), G(r(t), {
              visible: R.value,
              "onUpdate:visible": C[0] || (C[0] = (U) => R.value = U),
              key: r(F).board_id,
              board: r(F),
              schema: r(ve),
              work: r(S),
              onCreated: ee,
              onDenied: I
            }, null, 8, ["visible", "board", "schema", "work"])) : K("", !0)
          ]),
          key: "2"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      Q("div", {
        ref_key: "body",
        ref: le,
        class: "kanban-body"
      }, [
        Q("div", {
          ref_key: "main",
          ref: fe,
          class: "kanban-main",
          inert: ge.value || void 0
        }, [
          Q("div", {
            id: r(u),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": c.value?.tab ?? "Board"
          }, [
            k.value && !c.value?.issue ? (m(), _("div", rs, pe(k.value), 1)) : K("", !0),
            r(p) ? (m(), _("div", ls, [
              D(r(We), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              Q("span", null, pe(r(ot)(r(p)).message), 1),
              D(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: C[2] || (C[2] = (U) => r(Ie) ? T() : r(ne).refresh(!0))
              })
            ])) : K("", !0),
            c.value ? r(z) ? (m(), G(It, {
              key: 3,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "This board has no app yet.",
              hint: "Choose one in Work administration.",
              cta: r(z).access.admin ? "Open Work administration" : void 0,
              "cta-icon": "tabler:adjustments",
              onCta: O
            }, null, 8, ["cta"])) : r(x) ? (m(), G(It, {
              key: 4,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "This board is no longer available in Kanban.",
              hint: "It was deleted, or it is not shared with you. Choose another board above."
            })) : !ue.value && r(l) ? (m(), _("div", cs, [
              D(Yn, {
                variant: c.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: L.value
              }, null, 8, ["variant", "compact"])
            ])) : r(F) && !r(ve) && !r(p) ? (m(), _("div", ds, [
              C[9] || (C[9] = vt(" Work has not finished setting up this board. ", -1)),
              D(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: C[3] || (C[3] = (U) => r(ne).refresh(!0))
              })
            ])) : !r(F) && !r(p) ? (m(), G(It, {
              key: 7,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: se
            })) : ue.value && c.value && r(F) && r(ve) ? (m(), _(Re, { key: 8 }, [
              (m(), G(Yt, { max: 3 }, [
                (m(), G(r(qo), {
                  ref_key: "views",
                  ref: De,
                  key: r(F).board_id,
                  board: r(F),
                  schema: r(ve),
                  route: c.value,
                  work: r(S),
                  "first-view": r(Xe),
                  "read-view": r(V),
                  "shared-view": be.value,
                  sequence: Pe.value,
                  "field-control": r(n),
                  "use-principal-names": r(za),
                  invalidate: b,
                  compact: L.value,
                  "filter-host": xe.value,
                  "open-issue-state": ze.value,
                  onOpenIssue: nt,
                  onMoveForm: P,
                  onCreateIssue: de,
                  onPrefetchIssue: Z,
                  onCancelPrefetch: q
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              c.value && r(en)(c.value.tab) && r(H) ? (m(), _("div", fs, [
                Q("span", null, pe(r(ot)(r(H)).message), 1),
                D(r(Fe), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: C[4] || (C[4] = (U) => r(ne).refresh(!0))
                })
              ])) : Se.value ? (m(), _("div", vs, " This view is not enabled for this board. ")) : (m(), G(Yt, {
                key: r(F).board_id,
                max: 2
              }, [
                ye.value ? (m(), G(Ja, {
                  key: ye.value.id,
                  placement: ye.value,
                  board: r(F),
                  sequence: Pe.value,
                  onOpen: Ue,
                  onChanged: b
                }, null, 8, ["placement", "board", "sequence"])) : K("", !0)
              ], 1024))
            ], 64)) : K("", !0) : (m(), _("div", us, "This Kanban link is not valid."))
          ], 8, ss)
        ], 8, os),
        c.value?.issue ? (m(), _("div", ms, pe(k.value), 1)) : K("", !0),
        ue.value && c.value && r(F) && r(ve) ? (m(), _(Re, { key: 1 }, [
          _e.value ? (m(), G(r(i), {
            ref_key: "drawer",
            ref: Ce,
            key: _e.value,
            board: r(F),
            schema: r(ve),
            work: r(S),
            surface: le.value,
            "initial-issue": Je,
            issue: c.value.issue,
            "summary-item": qe.value?.item,
            "summary-assignee": qe.value?.assignee,
            sequence: Pe.value,
            "planned-move": we.value,
            "full-page": ge.value,
            "copy-status": k.value,
            onClose: r(ne).closeIssue,
            onOpen: Ue,
            onChanged: b,
            onDenied: I,
            onCopy: C[5] || (C[5] = (U) => Oe("issue")),
            onMoveFinished: C[6] || (C[6] = (U) => Me.value = void 0),
            onFullPage: C[7] || (C[7] = (U) => ge.value = U)
          }, {
            extensions: Ae(({ issue: U }) => [
              D(r(Ro), {
                board: r(F).board_id,
                item: Y(U),
                placements: rt.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : K("", !0)
        ], 64)) : K("", !0)
      ], 512),
      D(Fo),
      X.value ? (m(), G(r(s), {
        key: 0,
        visible: N.value,
        "onUpdate:visible": C[8] || (C[8] = (U) => N.value = U),
        work: r(S),
        onCreated: r(ne).created
      }, null, 8, ["visible", "work", "onCreated"])) : K("", !0)
    ], 8, is));
  }
}), ps = { rootComponent: bs, plugins: [fa] }, Zs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: ps
}, Symbol.toStringTag, { value: "Module" }));
export {
  Zt as A,
  Es as B,
  Fs as C,
  Vs as D,
  qi as E,
  Yn as F,
  sn as G,
  ja as H,
  js as I,
  zs as J,
  Ks as K,
  qt as L,
  Hs as M,
  qs as N,
  qa as O,
  Rs as P,
  ot as Q,
  ci as R,
  Xs as S,
  Zs as T,
  Ze as W,
  $i as _,
  Ps as a,
  Ea as b,
  Bs as c,
  Ws as d,
  Us as e,
  Oa as f,
  Ds as g,
  Ys as h,
  Os as i,
  Fa as j,
  Ti as k,
  Js as l,
  za as m,
  Ns as n,
  Vo as o,
  Xt as p,
  Gs as q,
  As as r,
  qn as s,
  Pa as t,
  Pt as u,
  Pn as v,
  xt as w,
  Ls as x,
  mt as y,
  jt as z
};
