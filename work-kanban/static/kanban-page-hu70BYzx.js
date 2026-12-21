import { u as Bn, a as ca, b as da, P as fa } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as Ke, openBlock as b, createElementBlock as T, createElementVNode as ee, normalizeClass as nt, createVNode as K, unref as r, toDisplayString as pe, renderSlot as Bt, createTextVNode as vt, createCommentVNode as H, createBlock as G, createSlots as Ln, withCtx as Ae, shallowRef as se, ref as V, onScopeDispose as rt, shallowReactive as va, watch as ne, inject as En, provide as Fn, resolveDynamicComponent as zn, computed as U, Fragment as qe, renderList as Je, onErrorCaptured as ma, mergeProps as Vn, h as dn, nextTick as tt, useId as Wt, onMounted as ba, Teleport as an, normalizeStyle as ht, isMemoSame as pa, withDirectives as wt, vShow as Lt, withModifiers as yt, defineAsyncComponent as gt, onDeactivated as ha, onActivated as ya, KeepAlive as Yt, withKeys as ga } from "vue";
import { api as jn, on as fn, loadByTagName as Nn, host as wa } from "@wippy-fe/proxy";
import { Icon as je } from "@iconify/vue";
import Fe from "primevue/button";
import Dt from "primevue/select";
import pt from "primevue/skeleton";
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
    return (t, n) => (b(), T("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      ee("div", {
        class: nt(["kx-empty-ico", e.tone])
      }, [
        K(r(je), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      ee("div", Ta, pe(e.title), 1),
      e.hint || t.$slots.hint ? (b(), T("p", _a, [
        Bt(t.$slots, "hint", {}, () => [
          vt(pe(e.hint), 1)
        ])
      ])) : H("", !0),
      e.cta ? (b(), G(r(Fe), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, Ln({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Ae(({ class: a }) => [
            K(r(je), {
              icon: e.ctaIcon,
              class: nt(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : H("", !0)
    ], 8, Ia));
  }
}), St = "/api/v1/work", qs = "kickside.work.kanban:pack", qa = "kickside.work.kanban:board_app";
class Xe extends Error {
  constructor(t, n) {
    super(n === 403 ? "You do not have access to do that." : n === 404 ? "That is no longer available." : n ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again."), this.status = n, this.name = "WorkError", this.code = t?.code ?? t?.details?.code ?? t?.kind, this.retryable = t?.retryable ?? t?.details?.retryable ?? (n === void 0 || n >= 500);
  }
  code;
  retryable;
}
function mt(e) {
  return e instanceof Xe && [401, 403, 404].includes(e.status ?? 0);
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
  async function t(i, s, o) {
    let l;
    try {
      l = await e(o === void 0 ? { method: i, url: s } : { method: i, url: s, data: o });
    } catch (v) {
      const u = v?.response;
      throw new Xe(u?.data, u?.status);
    }
    const f = l.data;
    if (f?.success !== !0 || f.data === void 0) throw new Xe(f, 200);
    return f.data;
  }
  async function n() {
    const i = "/api/v1/settings/tabs";
    let s;
    try {
      s = await e({ method: "get", url: i });
    } catch (l) {
      const f = l?.response;
      throw new Xe(f?.data, f?.status);
    }
    const o = s.data;
    if (o?.success !== !0 || !o.tabs) throw new Xe(o, 200);
    return o.tabs;
  }
  function a(i, s, o = {}) {
    return t("post", `${St}/boards/${encodeURIComponent(i)}/${s}`, o);
  }
  return {
    // The boards Kanban opens, or with everyApp all boards the person can read.
    boards(i, s) {
      const o = `${s ? "" : `ui_app=${encodeURIComponent(qa)}&`}include_counts=false&limit=50`, l = i === void 0 ? "" : "&after=" + encodeURIComponent(i);
      return t("get", `${St}/boards?${o}${l}`);
    },
    systemTabs: n,
    packs: () => t("get", `${St}/packs`),
    createBoard: (i) => t("post", `${St}/boards`, i),
    schema: (i) => a(i, "get_schema", { include_extensions: !0 }),
    boardRead: a,
    runView: (i, s) => t("post", `${St}/views/${encodeURIComponent(i)}/run`, s)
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
function st(e) {
  const t = e instanceof Xe ? e.code : void 0, n = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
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
function kt(e) {
  if (Array.isArray(e)) return e;
  if (e === void 0 || Object.keys(e).length === 0) return [];
  throw new Error("Work returned an invalid collection.");
}
function Ps(e, t, n) {
  const a = se([]), i = se(), s = se(), o = V(!1), l = V(!1), f = V(!1), v = qt();
  let u = !1;
  function y() {
    v(), a.value = [], i.value = void 0, s.value = void 0, o.value = !1, l.value = !1, f.value = !1;
  }
  async function x(A = !1) {
    const D = A ? i.value : void 0;
    if (A && (f.value || D === void 0)) return;
    const X = v();
    u = A, f.value = !0, s.value = void 0;
    try {
      const P = await e(D);
      if (!X()) return;
      const B = new Map((A ? a.value : []).map((k) => [t(k), k]));
      for (const k of kt(P.rows)) B.set(t(k), k);
      a.value = Array.from(B.values()), i.value = P.after, l.value = P.incomplete === !0, o.value = !0;
    } catch (P) {
      if (!X()) return;
      mt(P) && (a.value = [], i.value = void 0, o.value = !1, l.value = !1, n?.(P)), s.value = P;
    } finally {
      X() && (f.value = !1);
    }
  }
  return rt(y), { rows: a, after: i, error: s, pending: f, loaded: o, incomplete: l, reset: y, load: x, retry: () => x(u) };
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
  const i = t.access.write && kt(t.transitions).find((v) => v.id === n && v.region === a);
  if (!i) return;
  const s = e.item_types.find((v) => v.id === t.item.type), l = e.processes.find((v) => v.id === s?.process)?.states.find((v) => v.id === i.to), f = new Set([...kt(i.require), ...l?.require ?? []].filter((v) => !Xt(t.item.values[v])));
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
  const { type: a, state: i } = t.item, s = e.processes.find((y) => y.id === e.item_types.find((x) => x.id === a)?.process), o = kt(s?.transitions), l = kt(t.transitions).filter((y) => !o.some((x) => x.id === y.id && x.preparer)), f = l.map((y) => ({ edge: y }));
  if (!s) return f;
  const v = new Set(s.states.flatMap(({ run: y }) => [y?.on_pass, y?.on_fail, y?.on_cancel, y?.on_exhausted])), u = typeof i == "string" ? [[void 0, i]] : Object.entries(i);
  for (const [y, x] of u) {
    const A = s.states.find((D) => D.id === x)?.kind;
    for (const D of o) {
      if (D.preparer || D.people === !1 || D.people !== !0 && (D.auto || v.has(D.id)) || !D.any && !kt(D.from).includes(x) || l.some((B) => B.id === D.id && B.region === y)) continue;
      const P = A !== "gate" && A !== "parallel" && D.when?.rel === "blocks" && D.when.dir === "inward" && D.when.q === "some";
      f.push({ edge: { ...D, region: y }, reason: Aa(D, A, n), ...P ? { needsBlocker: P } : {} });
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
class Dn extends Xe {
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
  const n = st(e), a = n.code, i = e instanceof Dn && t?.fields.find((l) => l.code === e.finding?.field), s = a !== void 0 && Object.hasOwn(bn, a), o = s ? bn[a] : n.message;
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
      throw a instanceof Xe && a.retryable || (this.pending = void 0), a;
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
        const { data: v } = await jn.post("/api/v1/principals/resolve", { refs: f.map((u) => s.get(u)) });
        if (!v?.success || !Array.isArray(v.principals)) continue;
        for (const u of v.principals)
          f.includes(n(u)) && u.label && u.label !== u.id && t.set(n(u), u.label);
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
  if (e.reindexing || e.incomplete) throw new Xe({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function Ys(e, t, n) {
  return e.boardRead(t, "apply", { ...n, mode: "atomic" }).then(La);
}
function Kn(e) {
  let t, n, a = !1, i = !1, s = !1, o = !1, l = -1 / 0, f;
  function v() {
    o || s || !i || f !== void 0 || (f = setTimeout(async () => {
      f = void 0, i = !1, s = !0, l = Date.now();
      const x = { minSeq: t, revalidate: a, ...n ? { token: n.value } : {} };
      n = void 0, a = !1;
      try {
        await e(x);
      } finally {
        s = !1, v();
      }
    }, n ? 0 : Math.max(0, 1e3 - (Date.now() - l))));
  }
  function u(x, A = !1, D) {
    x !== void 0 && (!Number.isSafeInteger(x) || x < 0) || !A && !D && x !== void 0 && t !== void 0 && x <= t || (D && (x ?? 0) >= (n?.seq ?? 0) && (n = { value: D, seq: x ?? 0 }, clearTimeout(f), f = void 0), a ||= A, x !== void 0 && (t = Math.max(t ?? 0, x)), i = !0, v());
  }
  function y() {
    o = !0, clearTimeout(f);
  }
  return { invalidate: u, stop: y };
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
    const o = String(s.component_id || ""), l = String(a.topic || s.topic || "");
    if (t === void 0) {
      if (!o && (!l.startsWith("component.") || l === "component.")) continue;
    } else if (o && o !== t || !o && l !== `component.${t}`) continue;
    const f = o || t || l.slice(10);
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
    const n = e, a = t, i = V(), s = V(!1), o = V(!1);
    ne(() => n.placement.tag, async (v, u, y) => {
      let x = !0;
      if (y(() => {
        x = !1;
      }), i.value = void 0, o.value = !1, s.value = !!v, !!v)
        try {
          await Nn(v), x && (i.value = v);
        } catch {
          x && (o.value = !0);
        } finally {
          x && (s.value = !1);
        }
    }, { immediate: !0 });
    function l(v) {
      typeof v.detail?.itemId == "string" && v.detail.itemId && a("open", v.detail.itemId);
    }
    function f(v) {
      const u = v.detail?.seq;
      a("changed", typeof u == "number" && Number.isSafeInteger(u) && u >= 0 ? u : void 0);
    }
    return (v, u) => i.value && !o.value ? (b(), G(zn(i.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: l,
      onBoardChanged: f,
      onError: u[0] || (u[0] = (y) => o.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : s.value ? (b(), T("p", Ka, "Loading " + pe(e.placement.title) + "…", 1)) : (b(), T("p", Ha, pe(e.placement.title) + " is temporarily unavailable.", 1));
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
  Fn(Gn, U(() => e() ?? on));
}
function Pt() {
  return En(Gn, () => U(() => on), !0);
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
    return (t, n) => (b(), T("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      ee("span", Qa, pe(e.label), 1),
      e.variant === "board" ? (b(), T("div", ei, [
        (b(), T(qe, null, Je(5, (a) => ee("div", {
          key: a,
          class: "kanban-skeleton-lane"
        }, [
          ee("div", ti, [
            K(r(pt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          ee("div", ni, [
            (b(), T(qe, null, Je(4, (i) => K(r(pt), {
              key: i,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (b(), T("div", ai, [
        K(r(pt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (b(), T(qe, null, Je(6, (a) => K(r(pt), {
          key: a,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        K(r(pt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (b(), T("div", ii, [
        (b(!0), T(qe, null, Je(e.rows, (a) => (b(), G(r(pt), {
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
  const n = oi(t), a = ft(e.compiled.item_types).filter((u) => n ? n.has(u.id) : !u.plugin), i = new Set(a.map((u) => u.process)), s = ft(e.compiled.processes), o = /* @__PURE__ */ new Set(), l = s.filter((u) => i.has(u.id)).flatMap((u) => u.states).filter((u) => !o.has(u.id) && !!o.add(u.id)), f = ft(e.compiled.fields), v = f.find((u) => u.code === "priority");
  return {
    itemTypes: a,
    statuses: l,
    fields: f,
    definitions: s,
    typeLabels: Object.fromEntries(a.map((u) => [u.id, u.title])),
    statusLabels: Object.fromEntries(l.map((u) => [u.id, u.name || u.id])),
    priorityLabels: Object.fromEntries((v?.options ?? []).map((u) => [u.id, u.label ?? u.id]))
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
    const s = hn(i, i.states.flatMap((l) => ft(l.regions).map((f) => f.initial))), o = hn(i, [i.initial, ...ft(i.transitions).filter((l) => l.any).map((l) => l.to)]);
    for (const { id: l } of i.states) (s.has(l) && !o.has(l) ? a : n).add(l);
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
  const { where: n, scopes: a, order: i } = e.view, s = rn(n, ...t.map((l) => l.where)), o = [...a ?? [], ...t.flatMap((l) => l.scope ? [l.scope] : [])];
  return {
    ...s ? { where: s } : {},
    ...o.length ? { scopes: o } : {},
    order: i ?? ri
  };
}
function yn(e, t, n, a) {
  return JSON.stringify([e, t, n.view_id, n.view, a]);
}
function gn(e, t, n, a = Tt) {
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
  async function l() {
    const u = await e.boardRead(t, "list_views", { limit: 50, after: i });
    for (const y of Array.isArray(u.views) ? u.views : []) {
      if (!("view" in y)) continue;
      const x = y.view?.type;
      (x === "kanban_board" || x === "kanban_backlog") && !n.has(x) && n.set(x, y), li.has(x) && !y.view.boards && zt(y) && a.push(y);
    }
    i = u.after, s = !i;
  }
  async function f() {
    o ??= l().finally(() => {
      o = void 0;
    }), await o;
  }
  async function v(u) {
    for (; !n.has(u) && !s; ) await f();
    const y = n.get(u);
    if (y) {
      if (y.view.boards || u === "kanban_board" && y.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return y;
    }
    throw new Error(u === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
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
    const n = e, a = t, i = V(), s = V(!1), o = U(() => Object.fromEntries(Object.entries(n.input).map(([l, f]) => [
      "^" + l,
      f != null && typeof f == "object" ? JSON.stringify(f) : f
    ])));
    return ne(() => n.placement.tag, async (l, f, v) => {
      let u = !0;
      if (v(() => {
        u = !1;
      }), i.value = void 0, s.value = !1, !!l)
        try {
          await di(l), u && (i.value = l);
        } catch {
          u && (s.value = !0);
        }
    }, { immediate: !0 }), ma(() => (s.value = !0, !1)), (l, f) => i.value && !s.value ? (b(), G(zn(i.value), Vn({ key: 0 }, o.value, {
      onWorkFilter: f[0] || (f[0] = (v) => a("filter", v.detail))
    }), null, 16)) : H("", !0);
  }
}), fi = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, ta = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, vi = ["card_badge", "drawer_panel", "board_panel", "filter"], mi = ["read", "write", "delete", "admin"], bi = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function ut(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function ot(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function pi(e) {
  return !ut(e) || !ot(e.id) || !ta.test(e.id) || !ot(e.title) || !ot(e.plugin) || !ot(e.slot) || !vi.includes(e.slot) || !ot(e.access) || !mi.includes(e.access) || !Number.isSafeInteger(e.order) || !ot(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!ot(e.tag) || !fi.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function un(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const n = e.filter(pi).sort((s, o) => s.order - o.order || (s.id < o.id ? -1 : s.id === o.id ? 0 : 1)), a = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
  return n.filter((s) => {
    const o = s.slot === "board_panel" ? s.target : s.id, l = a.get(s.slot) ?? 0;
    return !t[s.access] || i.has(o) || l >= 16 ? !1 : (i.add(o), a.set(s.slot, l + 1), !0);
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
function yi(e, t) {
  if (e.slot !== "filter" || !ut(t)) return;
  const n = e.target.indexOf(":"), a = e.target.slice(0, n), i = e.target.slice(n + 1);
  if (a === "scope")
    return t.id !== i || !ut(t.where) || !_t(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(ut) ? void 0 : { scope: { id: i, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !ot(t.field) || !ta.test(t.field) || !ot(t.op) || !bi.has(t.op))) {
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
function gi(e) {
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
    const t = e, n = U(() => t.name || "Assigned"), a = U(() => wi(t.name));
    return (i, s) => e.text ? (b(), T("span", xi, [
      ee("span", {
        class: nt(["kanban-assignee", "kanban-tone-" + r(kn)(e.id)]),
        "aria-hidden": "true"
      }, [
        a.value ? (b(), T(qe, { key: 0 }, [
          vt(pe(a.value), 1)
        ], 64)) : (b(), G(r(bt), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      ee("span", null, pe(n.value), 1)
    ])) : (b(), T("span", {
      key: 1,
      class: nt(["kanban-assignee", "kanban-tone-" + r(kn)(e.id)]),
      title: n.value,
      role: "img",
      "aria-label": n.value
    }, [
      a.value ? (b(), T(qe, { key: 0 }, [
        vt(pe(a.value), 1)
      ], 64)) : (b(), G(r(bt), {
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
    return (t, n) => e.text ? (b(), T("span", Mi, [
      ee("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        K(r(bt), {
          name: r(tn)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, Ci),
      vt(" " + pe(e.label ?? e.priority), 1)
    ])) : (b(), T("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      K(r(bt), {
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
    return (t, n) => (b(), T("span", {
      class: "kanban-card-type",
      role: "img",
      "data-type": e.type,
      "aria-label": e.label ?? e.type,
      title: e.label ?? e.type
    }, [
      K(r(bt), {
        name: r(gi)(e.type)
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
    const n = e, a = t, i = U(() => jt(n.item)), s = U(() => na(n.placements, n.item.type).visible), o = U(() => typeof n.item.values.priority == "string" ? n.item.values.priority : void 0), l = U(() => Zt(n.item.values.assignee)), f = U(() => {
      const v = n.item.values.labels;
      return Array.isArray(v) ? v.filter((u) => typeof u == "string") : [];
    });
    return (v, u) => (b(), T("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: u[6] || (u[6] = (y) => a("prefetch")),
      onPointerleave: u[7] || (u[7] = (y) => a("cancelPrefetch"))
    }, [
      ee("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + i.value,
        title: i.value,
        onFocus: u[0] || (u[0] = (y) => {
          a("focus"), a("prefetch");
        }),
        onBlur: u[1] || (u[1] = (y) => a("cancelPrefetch")),
        onClick: u[2] || (u[2] = (y) => a("open"))
      }, [
        ee("span", Oi, pe(i.value), 1)
      ], 40, Pi),
      ee("div", Ai, [
        K(qi, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        ee("span", {
          class: "kanban-card-key",
          title: e.item.key
        }, pe(e.item.key), 9, Bi),
        o.value ? (b(), G(Ti, {
          key: 0,
          priority: o.value,
          label: e.context.priorityLabels[o.value]
        }, null, 8, ["priority", "label"])) : H("", !0),
        s.value.length || f.value.length || e.parent ? (b(), T("div", Li, [
          e.parent ? (b(), T("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(jt)(e.parent)
          }, [
            ee("span", null, pe(e.parent.key), 1)
          ], 8, Ei)) : f.value.length ? (b(), T("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + f.value.join(", ")
          }, [
            ee("span", null, pe(f.value[0]), 1),
            f.value.length > 1 ? (b(), T("b", zi, "+" + pe(f.value.length - 1), 1)) : H("", !0)
          ], 8, Fi)) : H("", !0),
          (b(!0), T(qe, null, Je(s.value, (y) => (b(), G(Nt, {
            key: y.id,
            placement: y,
            input: { item: r(ia)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : H("", !0),
        typeof e.item.values.story_points == "number" ? (b(), T("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, pe(e.item.values.story_points), 9, Vi)) : H("", !0),
        l.value ? (b(), G($i, {
          key: 3,
          id: l.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : H("", !0)
      ]),
      e.writable ? (b(), T("button", {
        key: 0,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-card-menu",
        tabindex: e.tabIndex,
        "aria-label": "Move " + e.item.key,
        "aria-describedby": e.moveHelp,
        "aria-haspopup": "menu",
        disabled: e.pending,
        title: "Drag to move, or click for move options",
        onPointerdown: u[3] || (u[3] = (y) => a("pointer", y)),
        onKeydown: u[4] || (u[4] = (y) => a("pickup", y)),
        onClick: u[5] || (u[5] = (y) => a("menu", y))
      }, [
        K(r(bt), { name: "tabler:grip-vertical" })
      ], 40, ji)) : H("", !0)
    ], 40, Ri));
  }
}), ra = 8;
function Ni(e, t, n, a, i) {
  const s = a + n, o = (e + n) / (t || 1);
  if (t <= 5 && o >= s) return o;
  const l = Math.max(1, Math.min(5, t, Math.floor((e + n - i) / s)));
  return Math.max(s, (e + n - i) / l);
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
  return Array.from({ length: Math.max(0, s - i) }, (o, l) => l + i);
}
function Ki(e, t, n, a, i, s = "after") {
  if (e === i) return;
  const o = a.filter((y) => y !== e), l = i === void 0 ? -1 : o.indexOf(i);
  if (i !== void 0 && l < 0) return;
  const f = l < 0 ? o.length : l + (s === "after" ? 1 : 0), v = o[f], u = o[f - 1];
  if (!(t === n && (a.indexOf(e) === f || !v && !u)))
    return { item: e, source: t, target: n, ...u ? { after: u } : {}, ...v ? { before: v } : {} };
}
const ct = (e, t, n) => Math.max(t, Math.min(n, e)), Mt = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", Ht = (e) => ({ x: e.clientX, y: e.clientY });
function $n(e, t, n) {
  const a = Math.min(48, (n - t) / 3);
  return e < t + a ? -Math.round(18 * ct((t + a - e) / a, 0, 1)) : e > n - a ? Math.round(18 * ct((e - n + a) / a, 0, 1)) : 0;
}
function Hi(e) {
  const t = se(), n = V(), a = se(), i = se(), s = V(!1), o = V(""), l = V(!1);
  let f, v = 0, u, y, x, A, D = !1;
  const X = (c) => e.columns().find((m) => m.id === c), P = (c) => e.columns().findIndex((m) => m.id === c), B = (c) => e.columnElement(P(c))?.querySelector(".kanban-column-body");
  function k(c) {
    for (const { id: m, items: M } of e.columns()) {
      const O = M.findIndex((j) => j.id === c);
      if (O >= 0) return { column: m, row: O };
    }
  }
  function L(c) {
    x = c, n.value ? n.value.style.transform = Mt(c) : i.value && (i.value = { ...i.value, transform: Mt(c) });
  }
  function ke(c) {
    x = { x: c.left, y: c.top }, i.value = { width: c.width + "px", height: c.height + "px", transform: Mt(x) };
  }
  function re(c) {
    const m = t.value;
    !m || m.target.column === c.column && m.target.row === c.row || (t.value = { ...m, target: c }, m.target.column !== c.column && e.hold([.../* @__PURE__ */ new Set([m.source.column, c.column])]), o.value = X(c.column)?.title + ", position " + (c.row + 1) + ".");
  }
  function ce(c, m, M, O) {
    t.value = { item: c, source: m, target: m, keyboard: O }, a.value = c, ke(M), e.hold([m.column]), o.value = "Picked up " + c.key + ". " + X(m.column)?.title + ", position " + (m.row + 1) + ".", O && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function de(c, m) {
    if (c.button !== 0 || !c.isPrimary || f || t.value && !l.value || !e.canMove(m.id)) return;
    const M = c.currentTarget.closest("[data-card-id]");
    if (!M) return;
    const O = Ht(c);
    f = {
      id: c.pointerId,
      item: m,
      rect: M.getBoundingClientRect(),
      start: O,
      point: O,
      overBoard: !0,
      rtl: getComputedStyle(M).direction === "rtl"
    };
  }
  function Le(c) {
    const m = f;
    !m || c.pointerId !== m.id || (m.point = Ht(c), Ce(m));
  }
  function Ce(c) {
    if (!l.value) {
      if (!t.value) {
        if (Math.hypot(c.point.x - c.start.x, c.point.y - c.start.y) < 5) return;
        const m = k(c.item.id);
        if (!m) return;
        e.viewport.value?.setPointerCapture(c.id), ce(c.item, m, c.rect, !1);
      }
      v || (v = requestAnimationFrame(ze));
    }
  }
  ne(l, (c) => {
    !c && f && Ce(f);
  });
  function Re(c, m) {
    const M = e.viewport.value;
    if (!M) return;
    const { x: O, y: j } = c.point, J = M.getBoundingClientRect();
    if (c.overBoard = O >= J.left && O <= J.right && j >= J.top && j <= J.bottom, !c.overBoard) return;
    const ae = M.scrollLeft, xe = c.rtl ? J.right - O - ae : O - J.left + ae, ie = ct(Math.floor(xe / e.columnStride()), 0, e.columns().length - 1), Se = e.columns()[ie], be = e.columnElement(ie)?.querySelector(".kanban-column-body");
    if (!Se || !be) return;
    const De = be.getBoundingClientRect(), $e = be.scrollTop, Ne = j - De.top - e.rowGap() + $e, Ie = e.rows(Se.id), w = m.target.column === Se.id ? m.target.row : Ie.tops.length, p = Di(Ne, Ie);
    re({ column: Se.id, row: p > w ? p - 1 : p });
    const q = $n(O, J.left, J.right), W = $n(j, De.top, J.bottom), _e = q ? M.scrollWidth - M.clientWidth : 0, Ue = q ? ct(ae + q, c.rtl ? -_e : 0, c.rtl ? 0 : _e) : ae, Ge = W ? ct($e + W, 0, be.scrollHeight - be.clientHeight) : $e;
    return { viewport: M, scroll: be, oldX: ae, oldY: $e, nextX: Ue, nextY: Ge };
  }
  function ze() {
    v = 0;
    const c = f, m = t.value;
    if (!c || !m) return;
    const M = Re(c, m);
    if (Te(c), !M) return;
    const { oldX: O, oldY: j, nextX: J, nextY: ae } = M;
    O !== J && (M.viewport.scrollLeft = J), j !== ae && (M.scroll.scrollTop = ae), (O !== J || j !== ae) && (v = requestAnimationFrame(ze));
  }
  function Te(c) {
    L({
      x: c.rect.left + c.point.x - c.start.x,
      y: c.rect.top + c.point.y - c.start.y
    });
  }
  function Pe() {
    f && e.viewport.value?.hasPointerCapture(f.id) && e.viewport.value.releasePointerCapture(f.id), f = void 0, cancelAnimationFrame(v), v = 0;
  }
  function ge(c) {
    const m = f;
    if (!m || c.pointerId !== m.id) return;
    const M = l.value ? void 0 : t.value;
    M && c.type === "pointerup" && (m.point = Ht(c), Re(m, M), Te(m)), Pe(), M && (c.type === "pointerup" && m.overBoard ? z() : he());
  }
  function ye(c) {
    const m = B(c.column);
    if (!m) return;
    const M = m.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!M) return;
    const O = e.rows(c.column), j = M.top + (O.tops[c.row] ?? O.size), J = m.getBoundingClientRect(), ae = e.viewport.value?.getBoundingClientRect();
    if (!(!ae || j + (O.heights[c.row] ?? 0) < J.top || j > J.bottom || M.right < ae.left || M.left > ae.right))
      return { x: M.left, y: j };
  }
  async function oe(c) {
    const m = n.value;
    if (!m || u?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const M = c ? { transform: Mt(c) } : { opacity: 0 };
    y?.cancel(), y = m.animate([{ transform: Mt(x) }, M], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await y.finished.catch(() => {
    }), c && L(c), y?.cancel();
  }
  function Ve(c, m, M) {
    const j = M.items.filter((J) => J.id !== c.item.id)[c.target.row];
    return Ki(
      c.item.id,
      m.state,
      M.state,
      M.items.map((J) => J.id),
      j?.id,
      j ? "before" : "after"
    );
  }
  function F() {
    i.value = void 0, a.value = void 0, s.value = !1;
  }
  async function he(c = !0) {
    const m = t.value;
    if (!m || l.value) return;
    Pe(), l.value = !0, t.value = void 0, e.hold([]), await tt(), await oe(ye(m.source)), F(), o.value = "Move canceled.", l.value = !1;
    const M = X(m.source.column);
    c && m.keyboard && M && await e.focus(m.item.id, M.state);
  }
  function He() {
    const c = t.value;
    if (!A || !c) return;
    const m = X(c.source.column), M = X(c.target.column);
    (!m || !M || (A.sequence === void 0 ? m !== A.source && M !== A.target : (m.asOf ?? -1) >= A.sequence && (M.asOf ?? -1) >= A.sequence)) && (t.value = void 0, A = void 0, l.value = !1);
  }
  ne(e.columns, He);
  async function z() {
    const c = t.value;
    if (!c || l.value) return;
    const m = X(c.source.column), M = X(c.target.column), O = m && M && Ve(c, m, M);
    if (!m || !M || !O || !e.canMove(c.item.id)) {
      await he();
      return;
    }
    l.value = !0;
    const j = ye(c.target);
    t.value = { ...c, placed: !0 }, e.hold([]);
    const J = e.move(O);
    await tt(), await oe(j), s.value = !0;
    const ae = await J;
    if (!D) {
      if (ae.status === "applied") {
        F(), o.value = "Moved " + c.item.key + " to " + M.title + ".", A = { sequence: ae.sequence, source: m, target: M }, He(), c.keyboard && await e.focus(c.item.id, M.state);
        return;
      }
      s.value = !1, t.value = void 0, await tt(), await oe(ye(c.source)), F(), o.value = ae.status === "fields" ? "Complete the required fields to move " + c.item.key + "." : "Move refused. " + c.item.key + " returned to " + m.title + ".", l.value = !1, c.keyboard && ae.status !== "fields" && await e.focus(c.item.id, m.state);
    }
  }
  function Z(c, m, M) {
    if (c.key !== " " || t.value || l.value || !e.canMove(M.id)) return;
    const O = c.currentTarget.closest("[data-card-id]");
    O && (c.preventDefault(), c.stopPropagation(), ce(M, m, O.getBoundingClientRect(), !0));
  }
  async function S(c) {
    const m = t.value;
    if (!m?.keyboard || m.placed || l.value) return;
    const { key: M } = c;
    if (M === "Tab") {
      he(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(M)) return;
    if (c.preventDefault(), M === " " || M === "Enter") {
      await z();
      return;
    }
    const O = M === "ArrowLeft" || M === "ArrowRight", j = M === "ArrowLeft" || M === "ArrowUp" ? -1 : 1, J = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", ae = P(m.target.column), xe = e.columns()[ct(ae + (O ? j * (J ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!xe) return;
    const ie = ct(m.target.row + (O ? 0 : j), 0, xe.items.length - +(xe.id === m.source.column));
    re({ column: xe.id, row: ie }), await e.reveal(xe.id, ie);
    const Se = ye({ column: xe.id, row: ie });
    Se && t.value?.target.column === xe.id && t.value.target.row === ie && L(Se);
  }
  function N(c) {
    c.key !== "Escape" || !t.value || l.value || (c.preventDefault(), c.stopPropagation(), he());
  }
  function Q() {
    t.value && !l.value ? he(!1) : f && Pe();
  }
  return ne([e.viewport, e.active], ([c, m], M, O) => {
    const j = c?.ownerDocument.defaultView;
    !m || !j || (u = j, j.addEventListener("pointermove", Le, { passive: !0 }), j.addEventListener("pointerup", ge), j.addEventListener("pointercancel", ge), j.addEventListener("keydown", N, !0), j.addEventListener("blur", Q), O(() => {
      j.removeEventListener("pointermove", Le), j.removeEventListener("pointerup", ge), j.removeEventListener("pointercancel", ge), j.removeEventListener("keydown", N, !0), j.removeEventListener("blur", Q), Pe(), t.value && !l.value && he(!1);
    }));
  }, { flush: "post" }), rt(() => {
    D = !0, Pe(), y?.cancel(), e.hold([]);
  }), { pick: t, moving: l, lift: n, liftItem: a, liftBox: i, landing: s, announcement: o, begin: de, pickup: Z, keyboard: S, finish: z, start: ce, setTarget: re };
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
    const a = Pt(), i = e, s = n, o = V(), l = V(), f = se([]), v = V(0), u = V(0), y = V(0), x = V(), A = se(/* @__PURE__ */ new Map()), D = Wt(), X = V(0), P = V(0), B = U(() => v.value <= 520), k = V(0);
    ne(v, (d) => {
      (!i.frozen || !k.value) && (k.value = d);
    }, { immediate: !0 });
    const L = U(() => B.value ? Math.max(260 + X.value, (k.value + X.value) / Math.min(5, i.columns.length || 1)) : Ni(k.value, i.columns.length, X.value, 216, 40)), ke = U(() => Math.max(v.value, L.value * i.columns.length - X.value)), re = U(() => {
      const d = i.openIssueState;
      if (!d) return -1;
      const h = typeof d == "string" ? [d] : Object.values(d);
      return i.columns.findIndex((g) => h.includes(g.state));
    });
    ne([re, v, L], ([d]) => {
      d >= 0 && v.value && et(d);
    }, { flush: "post" });
    const ce = Hi({
      viewport: o,
      active: () => i.active,
      columns: () => i.columns,
      columnElement: Qe,
      columnStride: () => L.value,
      rowGap: () => P.value,
      rows: (d) => oe(i.columns.find((h) => h.id === d)).rows,
      canMove: w,
      hold: (d) => s("hold", d),
      move: (d) => i.move(d),
      reveal: at,
      focus: (d, h) => it(d, h, !0)
    }), { pick: de, moving: Le, lift: Ce, liftItem: Re, liftBox: ze, landing: Te, announcement: Pe } = ce, ge = se(/* @__PURE__ */ new Map());
    function ye(d) {
      const h = ge.value.get(d.id);
      if (h) return h;
      const g = L.value - X.value - 4 * P.value - 26, C = i.compact || jt(d).length * vo <= g ? 1 : 2;
      return fo + C * co;
    }
    function oe(d) {
      const h = Sn(d.items.map(ye), P.value), g = de.value, C = g?.source.column === d.id, I = g?.target.column === d.id;
      let R = -1;
      if (g && (C || I && g.placed)) {
        const fe = g.source.row;
        R = d.items[fe]?.id === g.item.id ? fe : d.items.findIndex((ue) => ue.id === g.item.id);
      }
      if (!g || R < 0 && !I) return { base: h, rows: h, remove: R, insertion: -1 };
      const Y = h.heights.filter((fe, ue) => ue !== R), te = I ? Math.min(g.target.row, Y.length) : -1;
      return te >= 0 && Y.splice(te, 0, ye(g.item)), { base: h, rows: Sn(Y, P.value), remove: R, insertion: te };
    }
    const Ve = /* @__PURE__ */ new Map();
    let F;
    const he = {
      mounted(d, { value: h }) {
        h && (Ve.set(d, h), F?.observe(d));
      },
      beforeUnmount(d) {
        Ve.delete(d), F?.unobserve(d);
      }
    };
    function He(d) {
      let h;
      for (const { target: g, borderBoxSize: C } of d) {
        const I = Ve.get(g), R = C[0]?.blockSize;
        !I || !R || ge.value.get(I) === R || (h ??= new Map(ge.value), h.set(I, R));
      }
      h && z(() => {
        ge.value = h;
      });
    }
    async function z(d) {
      const h = S.value.flatMap((I) => {
        const R = i.columns[I], Y = be.get(R.id) ?? A.value.get(R.id) ?? 0;
        if (!Y) return [];
        const { base: te } = oe(R), fe = Et(Y, te);
        return fe < te.tops.length ? [{ id: R.id, item: R.items[fe].id, within: Y - te.tops[fe] }] : [];
      });
      d();
      const g = new Map(A.value);
      let C = !1;
      for (const { id: I, item: R, within: Y } of h) {
        const te = i.columns.find((Oe) => Oe.id === I), fe = te?.items.findIndex((Oe) => Oe.id === R) ?? -1;
        if (!te || fe < 0) continue;
        const ue = oe(te).base.tops[fe] + Y;
        ue !== (be.get(I) ?? A.value.get(I)) && (be.delete(I), g.set(I, ue), C = !0);
      }
      C && await De(g);
    }
    const Z = U((d) => {
      if (!v.value || !u.value) return [];
      const h = Wi(y.value, v.value, L.value, i.columns.length), g = de.value ? [de.value.source.column, de.value.target.column].map((C) => i.columns.findIndex((I) => I.id === C)) : [];
      for (const C of new Set(g))
        if (!(C < 0 || h.includes(C))) {
          if (h.length === ra) {
            const I = h.find((R) => R * L.value < y.value - L.value && !g.includes(R)) ?? [...h].reverse().find((R) => !g.includes(R));
            I !== void 0 && h.splice(h.indexOf(I), 1);
          }
          h.push(C);
        }
      return g.length && h.sort((C, I) => C - I), d?.length === h.length && h.every((C, I) => C === d[I]) ? d : h;
    }), S = se([]);
    let N = 0;
    function Q() {
      N = 0;
      const d = Z.value, h = S.value.filter((R) => d.includes(R)), g = d.filter((R) => !h.includes(R)), C = (R) => R * L.value < y.value + v.value && (R + 1) * L.value > y.value, I = [...g.filter(C), ...g.filter((R) => !C(R))].slice(0, Mn);
      S.value = [...h, ...I].sort((R, Y) => R - Y), g.length > I.length && (N = requestAnimationFrame(Q));
    }
    ne(Z, (d) => {
      cancelAnimationFrame(N), N = 0, d.filter((g) => !S.value.includes(g)).length <= Mn || !S.value.length || de.value ? S.value = d : Q();
    }, { immediate: !0 });
    const c = U(() => y.value === 0 ? i.columns[0]?.id : y.value >= ke.value - v.value - 1 ? i.columns.at(-1)?.id : i.columns[Math.round(y.value / L.value)]?.id), m = U(() => i.columns.map((d) => ({ id: d.id, title: d.title + " (" + d.count + ")" }))), M = U(() => new Map(i.columns.flatMap((d) => d.items.map((h) => [h.id, h]))));
    function O(d) {
      return d.parent ? M.value.get(d.parent) : void 0;
    }
    const j = U(() => Object.fromEntries(i.context.statuses.map((d) => [d.id, sn(d)]))), J = U(() => S.value.find((d) => i.columns[d].items.length > 0));
    let ae, xe = 0, ie = 0, Se;
    const be = /* @__PURE__ */ new Map();
    ne(() => S.value.map((d) => i.columns[d].id).join("\0"), () => {
      s("visible", S.value.map((d) => i.columns[d].id));
    }, { immediate: !0 }), ne(() => i.columns, async (d, h) => {
      const g = new Map(A.value);
      for (const C of S.value) {
        const I = d[C], R = h.find(($) => $.id === I.id), Y = Qe(C)?.querySelector(".kanban-column-body");
        if (!R || !Y || R === I || !Y.scrollTop || de.value?.source.column === I.id || de.value?.target.column === I.id) continue;
        const te = oe(R).base, fe = Et(Y.scrollTop, te), ue = R.items[fe], Oe = ue ? I.items.findIndex(($) => $.id === ue.id) : -1;
        if (Oe < 0) continue;
        const We = Y.scrollTop + oe(I).base.tops[Oe] - te.tops[fe];
        We !== Y.scrollTop && g.set(I.id, We);
      }
      [...g].every(([C, I]) => A.value.get(C) === I) || await De(g);
    }), ne([L, () => i.compact], () => z(() => {
      ge.value = /* @__PURE__ */ new Map();
      for (const d of Ve.keys())
        F?.unobserve(d), F?.observe(d);
    })), ba(() => {
      const d = o.value;
      if (!d) return;
      const h = () => {
        const g = getComputedStyle(d);
        P.value = parseFloat(g.rowGap) || 0, X.value = parseFloat(g.columnGap) || 0, v.value = d.clientWidth, u.value = d.clientHeight;
      };
      h(), F = new ResizeObserver(He);
      for (const g of Ve.keys()) F.observe(g);
      ae = new ResizeObserver(([g]) => {
        !g || g.contentRect.width <= 0 || h();
      }), ae.observe(d);
    }), ne(() => i.active, (d) => {
      d || (cancelAnimationFrame(ie), ie = 0, be.clear(), Se = void 0, xe++, l.value?.hide());
    }), rt(() => {
      ae?.disconnect(), F?.disconnect(), cancelAnimationFrame(ie), cancelAnimationFrame(N), xe++;
    });
    async function De(d) {
      A.value = d, await tt();
      for (const h of S.value) {
        const g = Qe(h)?.querySelector(".kanban-column-body");
        g && (g.scrollTop = d.get(i.columns[h].id) ?? 0);
      }
    }
    const $e = U((d) => {
      const h = S.value.map(g);
      return d?.length === h.length && h.every((C, I) => C === d[I]) ? d : h;
      function g(C) {
        const I = i.columns[C], R = de.value, Y = R?.source.column === I.id, te = R?.target.column === I.id, { base: fe, rows: ue, remove: Oe, insertion: We } = oe(I), $ = ue.tops.length, _ = Ui(A.value.get(I.id) ?? 0, Math.max(0, u.value - 40), ue), E = Y || te ? R : void 0, me = R?.placed ? Number(te && Oe < 0) - Number(Y && !te && Oe >= 0) : 0, Be = I.count + me, ve = _.map((Ye) => {
          const Ot = ue.tops[Ye];
          if (Ye === We) return { row: Ye, top: Ot, shift: 0, item: R?.placed ? R.item : void 0 };
          const lt = Ye - +(We >= 0 && Ye > We), Ut = lt + +(Oe >= 0 && lt >= Oe);
          return { row: Ye, top: fe.tops[Ut], shift: Ot - fe.tops[Ut], item: I.items[Ut] };
        }), Me = d?.find((Ye) => Ye.index === C);
        return Me && Me.size === ue.size && Me.preview === E && Me.rows.length === ve.length && ve.every((Ye, Ot) => {
          const lt = Me.rows[Ot];
          return lt.row === Ye.row && lt.item === Ye.item && lt.top === Ye.top && lt.shift === Ye.shift;
        }) ? Me.column === I ? Me : { ...Me, column: I, count: Be } : { column: I, index: C, rows: ve, window: _, size: ue.size, slots: $, count: Be, target: te && !R?.placed, preview: E };
      }
    });
    function Ne(d, h) {
      return x.value ? h.some(({ item: g }) => g?.id === x.value) ? x.value : "" : d === J.value ? "first" : "";
    }
    function Ie(d, h, g) {
      return x.value === d.id || !x.value && h === J.value && g === 0 ? 0 : -1;
    }
    function w(d) {
      return i.writable && !i.pendingIds.has(d);
    }
    function p() {
      return o.value && getComputedStyle(o.value).direction === "rtl";
    }
    function q(d, h) {
      be.set(d, h.currentTarget.scrollTop), _e();
    }
    function W(d) {
      Se = Math.abs(d.currentTarget.scrollLeft), _e();
    }
    function _e() {
      ie || (ie = requestAnimationFrame(() => {
        if (ie = 0, Se !== void 0 && (y.value = Se, Se = void 0), be.size) {
          A.value = new Map([...A.value, ...be]);
          for (const [d, h] of be) {
            const g = i.columns.find((C) => C.id === d);
            g && s("window", d, Et(h, oe(g).rows));
          }
          be.clear();
        }
      }));
    }
    const Ue = {
      mounted(d, { value: h }) {
        const g = A.value.get(h);
        g && (d.scrollTop = g);
      }
    };
    async function Ge(d) {
      const h = o.value;
      d < 0 || !h || (y.value = Math.min(d * L.value, h.scrollWidth - h.clientWidth), await tt(), h.scrollLeft = p() ? -y.value : y.value);
    }
    function Ze(d) {
      return Ge(i.columns.findIndex((h) => h.id === d));
    }
    function Qe(d) {
      return o.value?.querySelector('[data-column-index="' + d + '"]');
    }
    function et(d) {
      const h = d * L.value, g = Math.abs(o.value?.scrollLeft ?? 0);
      if (h < g || h + L.value - X.value > g + v.value) return Ge(d);
    }
    async function at(d, h) {
      const g = i.columns.findIndex((te) => te.id === d);
      await et(g), await tt();
      const C = Qe(g)?.querySelector(".kanban-column-body");
      if (!C || h < 0) return;
      const I = oe(i.columns[g]).rows, R = I.tops[h] ?? I.size, Y = R + (I.heights[h] ?? 0) + 2 * P.value;
      R < C.scrollTop ? C.scrollTop = R : Y > C.scrollTop + C.clientHeight && (C.scrollTop = Y - C.clientHeight), A.value = new Map(A.value).set(d, C.scrollTop), await tt();
    }
    async function it(d, h, g = !1) {
      const C = de.value, I = C?.placed && C.item.id === d ? i.columns.find((ue) => ue.id === C.target.column) : i.columns.find((ue) => ue.items.some((Oe) => Oe.id === d)) ?? i.columns.find((ue) => ue.state === h);
      if (!I) {
        o.value?.focus();
        return;
      }
      const R = C?.placed && C.item.id === d ? C.target.row : I.items.findIndex((ue) => ue.id === d);
      await at(I.id, R);
      const Y = Qe(i.columns.indexOf(I)), te = '[data-card-id="' + CSS.escape(d) + '"] ' + (g ? ".kanban-card-menu" : ".kanban-card-title"), fe = Y?.querySelector(te);
      if (!fe) {
        Y?.focus({ preventScroll: !0 });
        return;
      }
      x.value = d, fe.focus({ preventScroll: !0 });
    }
    t({ restore: it });
    function xt(d, h, g) {
      if (!(d.target instanceof HTMLElement) || !d.target.classList.contains("kanban-card-title")) return;
      let C = h, I = g;
      if (d.key === "ArrowDown") I++;
      else if (d.key === "ArrowUp") I--;
      else if (d.key === "ArrowRight") C += p() ? -1 : 1;
      else if (d.key === "ArrowLeft") C += p() ? 1 : -1;
      else return;
      const R = i.columns[C], Y = R?.items[Math.min(I, R.items.length - 1)];
      !R || !Y || (d.preventDefault(), it(Y.id, R.state));
    }
    async function we(d, h, g, C, I) {
      if (de.value || Le.value || !w(g)) return;
      const R = i.columns.findIndex(($) => $.id === h), Y = i.columns[R], te = i.columns.find(($) => $.id === C);
      if (!Y || !te) return;
      const fe = Y.items.findIndex(($) => $.id === g), ue = Y.items[fe], Oe = Qe(R)?.querySelector('[data-card-id="' + CSS.escape(g) + '"]');
      if (!Oe || !ue) return;
      const We = I ? Math.max(0, Math.min(fe + I, Y.items.length - 1)) : te.items.length;
      ce.start(ue, { column: Y.id, row: fe }, Oe.getBoundingClientRect(), d.detail === 0), ce.setTarget({ column: te.id, row: We }), await at(te.id, We), await ce.finish();
    }
    async function le(d, h, g, C) {
      const I = ++xe, R = h.items.length, Y = [
        { label: "Move up", disabled: C === 0, command: () => we(d, h.id, g.id, h.id, -1) },
        { label: "Move down", disabled: C === R - 1, command: () => we(d, h.id, g.id, h.id, 1) }
      ];
      f.value = [...Y, { label: "Checking eligible statuses…", disabled: !0 }], l.value?.toggle(d);
      try {
        const te = await i.destinations(g);
        if (I !== xe) return;
        f.value = [...Y, ...te.map((fe) => ({
          label: i.context.statusLabels[fe] ?? fe,
          command: () => {
            const ue = i.columns.find((Oe) => Oe.state === fe);
            ue && we(d, h.id, g.id, ue.id);
          }
        }))];
      } catch (te) {
        I === xe && (f.value = [...Y, { label: st(te).message, disabled: !0 }]);
      }
    }
    function Ee(d) {
      const h = i.paging.get(d.id);
      return h === void 0 || h === !0 ? void 0 : st(h).message;
    }
    return (d, h) => (b(), T(qe, null, [
      (b(), G(an, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && B.value && e.columns.length > 5 ? (b(), T("div", Ji, [
          K(r(Dt), {
            "model-value": c.value,
            options: m.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": Ze
          }, null, 8, ["model-value", "options"])
        ])) : e.active && B.value && e.columns.length > 1 ? (b(), T("nav", Gi, [
          (b(!0), T(qe, null, Je(e.columns, (g) => (b(), G(r(Fe), {
            key: g.id,
            label: g.title,
            "aria-current": c.value === g.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: c.value === g.id ? void 0 : "secondary",
            onClick: (C) => Ze(g.id)
          }, null, 8, ["label", "aria-current", "severity", "onClick"]))), 128))
        ])) : H("", !0)
      ], 8, ["to", "disabled"])),
      ee("section", {
        ref_key: "viewport",
        ref: o,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(de) || r(Le) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: W,
        onKeydown: h[4] || (h[4] = //@ts-ignore
        (...g) => r(ce).keyboard && r(ce).keyboard(...g))
      }, [
        ee("div", {
          class: "kanban-board-track",
          style: ht({ width: ke.value + "px" })
        }, [
          (b(!0), T(qe, null, Je($e.value, ({ column: g, index: C, rows: I, size: R, slots: Y, count: te, target: fe }, ue, Oe, We) => {
            const $ = [
              g,
              C,
              I,
              R,
              Y,
              te,
              fe,
              L.value,
              e.unused,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              Ne(C, I),
              ...I.map(({ item: E }) => E && e.person(E)),
              ...I.map(({ item: E }) => E && O(E))
            ];
            if (We && We.el && We.key === g.id && pa(We, $)) return We;
            const _ = (b(), T("section", {
              key: g.id,
              class: "kanban-column kx-focus-outline",
              style: ht({ width: L.value - X.value + "px", insetInlineStart: C * L.value + "px" }),
              "data-state": g.state,
              "data-column-index": C,
              "data-drop-target": fe || void 0,
              "aria-label": g.title,
              tabindex: "-1"
            }, [
              ee("header", Xi, [
                ee("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": j.value[g.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Zi),
                ee("h2", {
                  title: g.title
                }, pe(g.title), 9, Qi),
                ee("span", {
                  class: "kanban-column-count",
                  "aria-label": te + " " + r(a).many
                }, pe(te), 9, eo)
              ]),
              wt((b(), T("div", {
                class: "kanban-column-body",
                onScrollPassive: (E) => q(g.id, E)
              }, [
                ee("div", {
                  class: "kanban-row-track",
                  style: ht({ height: R + "px" })
                }, [
                  (b(!0), T(qe, null, Je(I, ({ row: E, top: me, shift: Be, item: ve }) => wt((b(), T("div", {
                    key: ve?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: ht({
                      insetBlockStart: me + "px",
                      height: ve || !r(ze) ? void 0 : r(ze).height,
                      transform: Be ? "translateY(" + Be + "px)" : void 0
                    }),
                    onKeydown: (Me) => ve && xt(Me, C, E)
                  }, [
                    ve ? (b(), G(xn, {
                      key: 0,
                      item: ve,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(ve.id),
                      person: e.person(ve),
                      parent: O(ve),
                      "move-help": r(D),
                      "tab-index": Ie(ve, C, E),
                      onOpen: (Me) => s("open", ve),
                      onFocus: (Me) => x.value = ve.id,
                      onPrefetch: (Me) => s("prefetch", ve.id),
                      onCancelPrefetch: h[0] || (h[0] = (Me) => s("cancelPrefetch")),
                      onMenu: (Me) => le(Me, g, ve, E),
                      onPickup: (Me) => r(ce).pickup(Me, { column: g.id, row: E }, ve),
                      onPointer: (Me) => r(ce).begin(Me, ve)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (b(), T("div", ao))
                  ], 44, no)), [
                    [he, ve?.id]
                  ])), 128))
                ], 4),
                g.after ? (b(), T("div", io, [
                  Ee(g) ? (b(), T("p", oo, pe(Ee(g)), 1)) : H("", !0),
                  K(r(Fe), {
                    label: Ee(g) ? "Retry" : "Load more " + r(a).many,
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(g.id) === !0,
                    onClick: (E) => s("more", g)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : e.unused && e.writable && !C ? (b(), T("div", so, [
                  K(r(Fe), {
                    label: "Create the first " + r(a).one,
                    text: "",
                    size: "small",
                    onClick: h[1] || (h[1] = (E) => s("create"))
                  }, {
                    icon: Ae(({ class: E }) => [
                      K(r(je), {
                        icon: "tabler:plus",
                        class: nt(E),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["label"])
                ])) : Y ? H("", !0) : (b(), T("p", ro, [
                  K(r(je), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  vt(" No " + pe(r(a).many), 1)
                ]))
              ], 40, to)), [
                [Ue, g.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return _.memo = $, _;
          }, h, 2), 128))
        ], 4)
      ], 40, Yi),
      r(ze) && r(Re) ? wt((b(), T("div", {
        key: 0,
        ref_key: "lift",
        ref: Ce,
        class: "kanban-drag-lift",
        style: ht(r(ze)),
        inert: "",
        "aria-hidden": "true"
      }, [
        K(xn, {
          item: r(Re),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(Re)),
          parent: O(r(Re)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [Lt, !r(Te)]
      ]) : H("", !0),
      ee("span", {
        id: r(D),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, lo),
      ee("span", uo, pe(r(Pe)), 1),
      K(r(ka), {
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
  const f = s?.find((u) => !u.region && u.to === t.target);
  if (!f) return;
  const v = [.../* @__PURE__ */ new Set([...f.require ?? [], ...n])].filter((u) => a.values[u] == null);
  if (!v.some((u) => o?.[u] !== "editable"))
    return {
      operations: [{ op: "transition", item: a.id, transition: f.id, expect_version: a.version }, ...l],
      required: v
    };
}
function bo(e, t) {
  const n = new Map(t.map((o) => [o.id, sn(o)]));
  let a = 0, i = 0, s = 0;
  for (const { count: o, state: l } of e) {
    const f = n.get(l);
    f !== "success" && (a += o), f === "info" && (i += o), f === "danger" && (s += o);
  }
  return `${a.toLocaleString()} open · ${i.toLocaleString()} in progress · ${s.toLocaleString()} blocked`;
}
function po(e) {
  const t = se(), n = qt();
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
  }, { immediate: !0 }), rt(() => n()), U(() => t.value && bo(t.value, e.statuses()));
}
const ho = { class: "kanban-filter-fields" }, yo = ["for"], go = {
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
    const n = Pt(), a = e, i = t, s = V(), o = V(), l = V(!1), f = Wt(), v = U(() => {
      const P = a.context.fields.filter(si), B = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((k) => ({ id: k.id, label: k.title })) },
        { id: "state", title: "Status", options: Xn(a.context).map((k) => ({ id: k, label: a.context.statusLabels[k] })) },
        ...P.filter((k) => k.code === "priority" && k.options?.length).map((k) => ({ id: k.code, title: k.title ?? k.code, options: k.options ?? [] }))
      ];
      for (const k of a.placements) {
        if (k.slot !== "filter" || k.tag || !k.target.startsWith("field:")) continue;
        const L = k.target.slice(6);
        if (B.some((re) => re.id === L)) continue;
        const ke = a.context.fields.find((re) => re.code === L)?.options;
        ke?.length && B.push({ id: L, title: k.title, options: ke });
      }
      return B;
    }), u = U(() => a.placements.filter((P) => P.slot === "filter" && P.tag));
    function y(P, B) {
      const k = a.selection.filter((L) => L.id !== P);
      B && k.push(B), i("apply", k);
    }
    function x(P) {
      const B = a.selection.find((k) => k.id === P)?.selection.where;
      return B && "value" in B ? B.value : void 0;
    }
    function A(P, B) {
      const k = P.options.find((L) => L.id === B);
      y(P.id, k ? {
        id: P.id,
        label: P.title + ": " + (k.label ?? k.id),
        selection: { where: { field: P.id, op: "eq", value: k.id } }
      } : void 0);
    }
    function D(P, B) {
      if (B === null) return y(P.id);
      const k = yi(P, B);
      k && y(P.id, { id: P.id, label: P.title, selection: k });
    }
    function X() {
      l.value = !0, o.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (P, B) => (b(), T(qe, null, [
      (b(), G(an, {
        to: e.control,
        disabled: !e.control
      }, [
        ee("div", {
          ref_key: "anchor",
          ref: o,
          class: "kanban-filter-anchor"
        }, [
          K(r(Fe), {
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
            onClick: B[0] || (B[0] = yt((k) => s.value?.toggle(k), ["stop"]))
          }, {
            icon: Ae(({ class: k }) => [
              K(r(je), {
                icon: "tabler:filter",
                class: nt(k),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded", "title"]),
          K(r(xa), {
            ref_key: "popover",
            ref: s,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": r(n).One + " filters",
            onShow: X,
            onHide: B[1] || (B[1] = (k) => l.value = !1)
          }, {
            default: Ae(() => [
              ee("div", ho, [
                (b(!0), T(qe, null, Je(v.value, (k) => (b(), T("div", {
                  key: k.id,
                  class: "kanban-filter-field"
                }, [
                  ee("label", {
                    for: r(f) + "-" + k.id
                  }, pe(k.title), 9, yo),
                  K(r(Dt), {
                    "input-id": r(f) + "-" + k.id,
                    "model-value": x(k.id),
                    options: k.options,
                    "option-label": "label",
                    "option-value": "id",
                    "aria-label": k.title,
                    placeholder: "Any",
                    size: "small",
                    fluid: "",
                    "show-clear": "",
                    "append-to": "self",
                    "onUpdate:modelValue": (L) => A(k, L)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (b(!0), T(qe, null, Je(u.value, (k) => (b(), G(Nt, {
                  key: k.id,
                  placement: k,
                  input: { board: e.board, target: k.target, selection: e.selection.find((L) => L.id === k.id)?.selection },
                  onFilter: (L) => D(k, L)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 8, ["aria-label"])
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (b(), T("div", go, [
        (b(!0), T(qe, null, Je(e.selection, (k) => (b(), G(r(Fe), {
          key: k.id,
          label: k.label,
          "icon-pos": "right",
          "aria-label": "Remove " + k.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (L) => y(k.id)
        }, {
          icon: Ae(() => [
            K(r(je), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (b(), G(r(Fe), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: B[2] || (B[2] = (k) => i("apply", []))
        })) : H("", !0)
      ])) : H("", !0)
    ], 64));
  }
});
function In(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function ko(e, t, n) {
  const a = await e.boardRead(t, "apply", n), i = (a.outcomes ?? []).find((s) => s.status !== "applied" && s.status !== "unchanged");
  if (i) {
    const s = i.findings?.[0]?.code ?? i.error?.code ?? i.status, o = new Xe({ code: s, retryable: !1 }, i.status === "denied" ? 403 : 409), l = s === "version_mismatch" ? "This changed. Open it again to review the latest version before saving." : i.findings?.[0]?.message;
    throw l && (o.message = l), o;
  }
  if (!a.outcomes?.length) throw new Xe({ retryable: !0 });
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
function Mo(e, t, n) {
  if (!n) return [{ id: "", columns: Jt(e, t.groups ?? [], t.as_of) }];
  const a = /* @__PURE__ */ new Map();
  for (const s of t.groups ?? [])
    for (const o of s.groups ?? []) {
      const l = JSON.stringify(o.value ?? null), f = a.get(l) ?? { value: o.value, buckets: [] };
      f.buckets.push({ ...o, value: s.value, field: "state" }), a.set(l, f);
    }
  const i = e.fields.find((s) => s.code === n);
  return a.size ? Array.from(a, ([s, o]) => {
    const l = o.value, f = l == null ? "No " + (i?.title ?? n) : i?.options?.find((v) => v.id === l)?.label ?? String(l);
    return { id: s, title: f, columns: Jt(e, o.buckets, t.as_of, $o(n, l)) };
  }) : [{ id: "", columns: Jt(e, [], t.as_of) }];
}
function Co(e) {
  const t = /* @__PURE__ */ new Map(), n = se([]), a = se(), i = se([]), s = se(), o = se([void 0]), l = V(0), f = se(), v = V(!1), u = V(!1), y = se(/* @__PURE__ */ new Map()), x = U(() => Ft(e.schema(), a.value)), A = qt(), D = se([]), X = se(/* @__PURE__ */ new Set());
  let P = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map(), k = 0, L = 0, ke = 0;
  const re = () => ({
    filters: n.value,
    saved: a.value,
    lanes: i.value,
    backlog: s.value,
    anchors: o.value,
    backlogIndex: l.value,
    visible: D.value,
    subgroupLimited: u.value,
    columnEdges: P,
    rowOffsets: B,
    sequence: L
  }), ce = /* @__PURE__ */ new Map();
  let de = e.firstView;
  function Le(z, Z = !1) {
    mt(z) && (ce.clear(), t.clear(), Ce(), Z || e.accessLost()), f.value = z;
  }
  function Ce() {
    k++, A(), L = 0, a.value = void 0, D.value = [], X.value = /* @__PURE__ */ new Set(), P = /* @__PURE__ */ new Map(), B = /* @__PURE__ */ new Map(), i.value = [], s.value = void 0, o.value = [void 0], l.value = 0, f.value = void 0, u.value = !1, v.value = !1, y.value = /* @__PURE__ */ new Map();
  }
  const Re = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  ne([() => e.board().board_id, () => e.schema().generation, e.tab], ([z, Z, S], [N, Q, c]) => {
    z !== N && (ke = 0), z !== N || Z !== Q ? (ce.clear(), t.clear()) : ce.set(c, re()), n.value = [], Ce();
    const m = ce.get(S);
    m && (n.value = m.filters, a.value = m.saved, i.value = m.lanes, s.value = m.backlog, o.value = m.anchors, l.value = m.backlogIndex, D.value = m.visible, u.value = m.subgroupLimited, P = m.columnEdges, B = m.rowOffsets, L = m.sequence);
  }, { flush: "sync" }), ne(() => e.board().access.read, (z) => {
    z || (ce.clear(), Ce());
  }, { flush: "sync" }), rt(() => {
    k++, A();
  });
  function ze(z) {
    n.value = z, Ce();
  }
  function Te(z) {
    return Math.max(L, ke, z ?? 0) || void 0;
  }
  const Pe = (z) => z === "backlog" || !!e.sharedView?.();
  function ge(z) {
    const Z = e.tab();
    if (Z !== "board" && !Pe(Z) || v.value) return;
    const S = Math.max(ke, z ?? 0), N = Z !== "board" ? !!s.value && s.value.as_of >= S : !!i.value.length && i.value.every((Q) => Q.columns.every((c) => !D.value.length || D.value.includes(c.id) ? (c.asOf ?? 0) >= S : !0));
    !f.value && N || ye({ minSeq: z, revalidate: !1 });
  }
  async function ye({ minSeq: z, revalidate: Z, token: S } = { revalidate: !1 }, N) {
    ke = Math.max(ke, z ?? 0), Z && (ce.clear(), t.clear());
    const Q = e.tab();
    if (Q !== "board" && !Pe(Q)) return;
    const c = e.board();
    if (!c.access.read) {
      Ce();
      return;
    }
    const m = Re(), M = A(), O = a.value, j = n.value, J = Q === "board" || Q === "backlog" ? void 0 : e.sharedView?.(), ae = !Z && de?.board === c.board_id && de.tab === Q ? de : void 0;
    de = void 0, v.value = !0, f.value = void 0;
    try {
      const xe = e.readView?.() ?? Vt(e.work, c.board_id), ie = J ?? (!Z && t.get(m) || await (ae?.view ?? xe(ln(Q === "board" ? "board" : "backlog"))));
      if (!M()) return;
      O && yn(c.board_id, e.schema().generation, O, j) !== yn(c.board_id, e.schema().generation, ie, j) && (i.value = [], s.value = void 0, o.value = [void 0], l.value = 0, P.clear(), B.clear()), t.set(m, ie);
      const Se = Qt(ie, j), be = Te(z), De = S ? { min_seq: be, token: S } : { min_seq: be }, $e = ae && !j.length ? await ae.page : void 0;
      if (!M()) return;
      const Ne = !S && $e && $e.as_of >= (be ?? 0) ? $e : void 0;
      if (Q !== "board") {
        const Ie = N ?? l.value, w = o.value[Ie], p = Qn, q = Ct(Ne ?? (j.length || ie.view.group_by ? await e.work.boardRead(c.board_id, "query", { ...Se, limit: p, after: w, ...De }) : await e.work.runView(ie.view_id, { limit: p, after: w, ...De })));
        if (!M()) return;
        s.value = q, l.value = Ie, L = Math.max(L, q.as_of);
      } else {
        const Ie = i.value.flatMap((we) => we.columns), w = Ie.filter((we) => D.value.includes(we.id) && !X.value.has(we.id)), p = ie.view.sub_group_by, q = !!Ie.length && !Z && !p;
        if (q && !w.length) return;
        const W = q ? rn(Se.where, { field: "state", op: "in", value: w.map((we) => we.state) }) : Se.where, _e = Math.min(nn, Math.max(Zn, ...w.map((we) => we.items.length))), Ue = { ...Se, where: W, group_by: "state", sub_group_by: p, limit: _e, ...De };
        let Ge = Ne ?? (q || j.length ? await e.work.boardRead(c.board_id, "query", Ue) : await e.work.runView(ie.view_id, { limit: _e, ...De }));
        if (!M()) return;
        const Ze = !!p && (Ge.group_limited === !0 || !!Ge.group_after);
        if (Ze && (Ge = await e.work.boardRead(c.board_id, "query", { ...Ue, sub_group_by: void 0 }), !M()))
          return;
        Ct(Ge);
        const Qe = Mo(Ft(e.schema(), ie), Ge, Ze ? void 0 : p), et = new Map(Ie.map((we) => [we.id, we])), at = new Set(w.map((we) => we.id)), it = await Promise.all(Qe.map(async (we) => ({
          ...we,
          columns: await Promise.all(we.columns.map(async (le) => {
            const Ee = et.get(le.id);
            if (!Ee) return le;
            if (X.value.has(le.id) || q && !at.has(le.id)) return Ee;
            if (Z || (le.items = So(le, Ee)), Ee.items.length <= nn || le.count <= le.items.length) return le;
            const d = B.get(le.id) ?? 0, h = at.has(le.id) && d >= Tn ? xo(P.get(le.id), d, Ee.items.length) : void 0, g = Ee.items.findIndex((ue) => ue.id === le.items.at(-1)?.id) + 1, C = _n(le.items, Ee.items.slice(g || le.items.length), le.count);
            if (!h) return { ...le, items: C, after: C.length < le.count ? Ee.after : void 0 };
            const I = C.findIndex((ue) => ue.id === h.cursor.id) + 1 || h.row, R = Math.min(2 * Tt, Ee.items.length - h.row), Y = Ct(await e.work.boardRead(
              c.board_id,
              "query",
              { ...gn(Se, { ...le, after: h.cursor }, be, R), ...De }
            )), te = _n([...C.slice(0, I), ...Y.items ?? []], C.slice(I + R), le.count), fe = I + R >= C.length ? Y.after : Ee.after;
            return { ...le, items: te, after: te.length < le.count ? fe : void 0 };
          }))
        })));
        if (!M()) return;
        const xt = new Map(i.value.flatMap((we) => we.columns.map((le) => [le.id, le])));
        i.value = it.map((we) => ({
          ...we,
          columns: we.columns.map((le) => {
            const Ee = xt.get(le.id), d = Ee !== et.get(le.id) || y.value.get(le.id) === !0;
            return Ee && (d || X.value.has(le.id)) ? Ee : le;
          })
        })), u.value = Ze, L = Math.max(L, Ge.as_of);
      }
      a.value = ie;
    } catch (xe) {
      M() && Le(xe, Z);
    } finally {
      M() && (v.value = !1);
    }
  }
  function oe(z, Z) {
    const S = new Map(y.value);
    Z === void 0 ? S.delete(z) : S.set(z, Z), y.value = S;
  }
  async function Ve(z) {
    if (y.value.get(z.id) === !0 || !z.after || !a.value) return;
    const Z = k, S = e.board().board_id, N = z.after, Q = gn(Qt(a.value, n.value), z, Te());
    oe(z.id, !0);
    try {
      const c = Ct(await e.work.boardRead(S, "query", Q));
      if (Z !== k) return;
      const m = new Set(z.items.map((O) => O.id)), M = (c.items ?? []).filter((O) => !m.has(O.id));
      M.length && i.value.some((O) => O.columns.includes(z)) && P.set(z.id, [...P.get(z.id) ?? [], { row: z.items.length, cursor: N }]), i.value = i.value.map((O) => ({
        ...O,
        columns: O.columns.map((j) => j === z ? {
          ...j,
          after: c.after,
          items: [...j.items, ...M]
        } : j)
      })), L = Math.max(L, c.as_of), oe(z.id);
    } catch (c) {
      if (Z !== k) return;
      oe(z.id, c), mt(c) && Le(c);
    }
  }
  function F(z, Z) {
    const S = B.get(z) ?? 0;
    return B.set(z, Z), Z >= Tn && Math.floor(Z / Tt) !== Math.floor(S / Tt);
  }
  function he(z) {
    return z.length ? v.value ? !0 : i.value.some((Z) => Z.columns.some((S) => z.includes(S.id) && (S.asOf ?? 0) < ke)) : !1;
  }
  async function He(z) {
    const Z = s.value;
    if (!(v.value || !Z)) {
      if (z === 1) {
        if (!Z.after) return;
        o.value = [...o.value.slice(0, l.value + 1), Z.after];
      } else if (!l.value) return;
      await ye(void 0, l.value + z);
    }
  }
  return {
    context: x,
    saved: a,
    lanes: i,
    backlog: s,
    backlogIndex: l,
    error: f,
    fetching: v,
    paging: y,
    subgroupLimited: u,
    visible: D,
    held: X,
    select: ze,
    activate: ge,
    refresh: ye,
    more: Ve,
    pageBacklog: He,
    visibleRow: F,
    visibleNeedsRefresh: he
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
    const a = Pt(), i = gt(() => import("./BacklogEditor-B20imgNf.js")), s = gt(() => import("./BacklogTable-LWVzR6Mb.js")), o = e, l = n, f = se([]), v = /* @__PURE__ */ new Map(), u = V(""), y = V(), x = V(), A = V(), D = se(), X = se(/* @__PURE__ */ new Set()), P = se(), B = se(), k = se(), L = U(() => o.board.access.read && o.board.access.write), ke = U(() => un(o.schema.extensions, o.board.access)), re = Co({
      board: () => o.board,
      schema: () => o.schema,
      tab: () => o.route.tab,
      work: o.work,
      firstView: o.firstView,
      readView: () => o.readView,
      sharedView: () => o.sharedView,
      accessLost: () => {
        k.value = void 0, B.value = void 0, l("accessLost"), N(void 0, !0);
      }
    }), { context: ce, lanes: de, backlog: Le, backlogIndex: Ce, error: Re, fetching: ze, paging: Te, subgroupLimited: Pe } = re, ge = U(() => o.route.tab === "backlog" || !!o.sharedView), ye = U(() => o.sharedView?.view.columns ?? re.saved.value?.view.columns), oe = U(() => de.value.find((w) => w.id === u.value) ?? de.value[0]), Ve = U((w) => {
      if (!o.board.access.read) return;
      const p = o.schema.generation;
      if (o.route.tab !== "board") return w?.generation === p ? w : void 0;
      if (oe.value) return { generation: p, lane: oe.value, context: ce.value, paging: Te.value };
    }), F = U(() => de.value.some((w) => w.columns.some((p) => p.count > 0))), he = po({
      board: () => o.board.board_id,
      statuses: () => Ft(o.schema).statuses,
      counted: () => o.route.tab === "board" && de.value.length && !f.value.length ? de.value.flatMap((w) => w.columns.map(({ state: p, count: q }) => ({ state: p, count: q }))) : void 0,
      seen: () => ge.value ? Le.value?.as_of : void 0,
      read: async (w) => {
        const p = o.readView ?? Vt(o.work, o.board.board_id), q = Qt(await p(ln("board")), []);
        return (Ct(await o.work.boardRead(o.board.board_id, "query", { ...q, group_by: "state", limit: 1, min_seq: w })).groups ?? []).map((_e) => ({ state: String(_e.value), count: _e.count }));
      }
    }), He = U(() => {
      const w = new Set(ce.value.fields.filter((p) => p.type === "principal").map((p) => p.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...ge.value ? ye.value ?? [] : []])].filter((p) => w.has(p));
    }), z = o.usePrincipalNames?.(() => ((ge.value ? Le.value?.items : oe.value?.columns.filter((p) => re.visible.value.includes(p.id)).flatMap((p) => p.items)) ?? []).flatMap((p) => He.value.map((q) => Zt(p.values[q]))));
    let Z = !0;
    rt(() => {
      Z = !1;
    });
    let S;
    function N(w, p = !1, q) {
      (o.invalidate ?? S?.invalidate)?.(w, p, q);
    }
    t({ refresh: re.refresh, boardSummary: he }), ne(() => o.board.board_id, (w, p, q) => {
      if (o.invalidate) return;
      const W = Kn(async (Ue) => {
        Ue.revalidate && await o.revalidate?.(), Z && o.board.board_id === w && await re.refresh(Ue);
      });
      S = W;
      const _e = Hn(w, W, () => W.stop());
      W.invalidate(), q(() => {
        _e(), W.stop(), S === W && (S = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let Q = !1;
    ha(() => {
      Q = !0;
    }), ya(() => {
      Q && (Q = !1, N());
    });
    let c = !1;
    Bn(() => {
      c && !o.invalidate && N(void 0, !0), c = !0;
    }), ne([() => o.board.board_id, () => o.schema.generation], () => {
      v.clear(), f.value = [], u.value = "";
    }), ne(() => o.route.tab, (w) => {
      f.value = v.get(w) ?? [], k.value = void 0, P.value = void 0, B.value = void 0, re.activate(o.sequence);
    }, { immediate: !0 }), ne(() => o.sharedView?.view_id, (w) => {
      w && re.activate(o.sequence);
    }), ne(() => o.schema.generation, () => N()), ne(() => o.board.access.write, (w) => {
      w || (k.value = void 0, B.value = void 0);
    }), ne(ke, (w) => {
      const p = new Set(w.map((W) => W.id)), q = f.value.filter((W) => !W.id.includes(":") || p.has(W.id));
      q.length !== f.value.length && m(q);
    });
    function m(w) {
      v.set(o.route.tab, w), f.value = w, re.select(w.map((p) => p.selection)), re.activate(o.sequence);
    }
    function M(w) {
      const p = typeof w.state == "string" ? w.state : void 0;
      D.value = { item: w.id, status: p }, l("openIssue", w, ae(w));
    }
    function O(w) {
      if (o.route.tab !== "board") return;
      const p = re.visible.value;
      re.visible.value = w, p.length && re.visibleNeedsRefresh(w.filter((q) => !p.includes(q))) && N();
    }
    function j(w) {
      const p = re.held.value;
      p.size === w.length && w.every((q) => p.has(q)) || (re.held.value = new Set(w), p.size && !w.length && N());
    }
    function J(w, p) {
      o.route.tab === "board" && re.visibleRow(w, p) && N();
    }
    ne(() => o.route.issue, async (w, p) => {
      if (w || !p) return;
      const q = D.value ?? { item: p };
      await tt(), o.route.tab === "board" && x.value?.restore(q.item, q.status), ge.value && A.value?.restore(q.item);
    });
    function ae(w, p = "assignee") {
      return z?.(Zt(w.values[p]));
    }
    async function xe(w) {
      const p = await ci(o.work, o.board.board_id, w, ["transitions"]), q = ce.value.itemTypes.find((_e) => _e.id === p.item.type)?.process, W = ce.value.definitions.find((_e) => _e.id === q)?.transitions;
      return { ...p, transitions: p.transitions?.filter((_e) => !W?.some((Ue) => Ue.id === _e.id && Ue.preparer)) };
    }
    function ie(w, p) {
      const q = ce.value.itemTypes.find((W) => W.id === w.type)?.process;
      return ce.value.definitions.find((W) => W.id === q)?.states.find((W) => W.id === p)?.require;
    }
    async function Se(w) {
      if (!L.value) return [];
      const p = await xe(w.id);
      return !p.access.write || p.item.state !== w.state ? [] : [...new Set((p.transitions ?? []).filter((q) => Cn(
        p,
        { item: w.id, source: String(p.item.state), target: q.to },
        ie(w, q.to)
      )).map((q) => q.to))];
    }
    function be(w, p) {
      const q = new Set(X.value);
      p ? q.add(w) : q.delete(w), X.value = q;
    }
    async function De(w) {
      if (!L.value || X.value.has(w.item) || B.value) return { status: "rejected" };
      const p = o.board.board_id;
      be(w.item, !0), P.value = void 0;
      try {
        const q = await xe(w.item);
        if (!Z || o.board.board_id !== p || !L.value) return { status: "rejected" };
        const W = Cn(q, w, ie(q.item, w.target));
        if (!W) throw new Error("Work does not currently allow this move. Check its status and required fields.");
        if (W.required.length)
          return D.value = { item: w.item, status: w.source }, l("moveForm", { detail: q, plan: W }), { status: "fields" };
        const _e = await $e(In(W.operations));
        if (_e) return { status: "applied", sequence: _e.seq ?? _e.as_of };
      } catch (q) {
        o.board.board_id === p && (P.value = q);
      } finally {
        be(w.item, !1);
      }
      return { status: "rejected" };
    }
    async function $e(w) {
      if (!L.value || B.value && B.value !== w) return;
      const p = w.ops[0].item, q = o.board.board_id;
      P.value = void 0, be(p, !0);
      try {
        const W = await ko(o.work, q, w);
        return !Z || o.board.board_id !== q ? void 0 : (B.value = void 0, k.value = void 0, N(W.seq ?? W.as_of, !1, W.token), W);
      } catch (W) {
        if (!Z || o.board.board_id !== q) return;
        W instanceof Xe && W.retryable ? (B.value = w, await re.refresh()) : (B.value = void 0, mt(W) && N(void 0, !0)), P.value = W;
      } finally {
        be(p, !1);
      }
    }
    function Ne(w) {
      !L.value || B.value || (P.value = void 0, k.value = w);
    }
    function Ie(w) {
      w.length && $e(In(w));
    }
    return (w, p) => e.board.access.read ? wt((b(), T("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      wt(ee("div", {
        ref_key: "statusHost",
        ref: y,
        class: "kanban-status-host"
      }, null, 512), [
        [Lt, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || ge.value ? (b(), G(wo, {
        key: 0,
        board: e.board.board_id,
        context: r(ce),
        placements: ke.value,
        selection: f.value,
        control: e.filterHost,
        onApply: m
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : H("", !0),
      r(Re) || P.value && !k.value ? (b(), T("div", {
        key: 1,
        class: nt(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(Re) }]),
        role: "alert"
      }, [
        K(r(je), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        ee("span", null, pe(r(st)(r(Re) || P.value).message), 1),
        r(Re) ? (b(), G(r(Fe), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: p[0] || (p[0] = (q) => N(void 0, !0))
        })) : H("", !0),
        B.value ? (b(), G(r(Fe), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: X.value.size > 0,
          onClick: p[1] || (p[1] = (q) => $e(B.value))
        }, null, 8, ["disabled"])) : H("", !0),
        !r(Re) && !B.value ? (b(), G(r(Fe), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: p[2] || (p[2] = (q) => P.value = void 0)
        }, {
          icon: Ae(() => [
            K(r(je), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : H("", !0)
      ], 2)) : H("", !0),
      r(ze) && !oe.value && !r(Le) ? (b(), G(Yn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading " + r(a).many + "…",
        compact: e.compact
      }, null, 8, ["variant", "label", "compact"])) : H("", !0),
      e.route.tab === "board" && oe.value ? (b(), T(qe, { key: 3 }, [
        r(Pe) ? (b(), T("p", To, "Work could not load the swimlanes. Showing status columns.")) : H("", !0),
        !F.value && f.value.length ? (b(), G(It, {
          key: 1,
          icon: "tabler:filter-off",
          role: "status",
          title: "No " + r(a).many + " match these filters.",
          cta: "Clear filters",
          onCta: p[3] || (p[3] = (q) => m([]))
        }, null, 8, ["title"])) : H("", !0),
        r(de).length > 1 ? (b(), G(an, {
          key: 2,
          to: y.value,
          disabled: !y.value
        }, [
          K(r(Dt), {
            "model-value": oe.value.id,
            options: r(de),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": p[4] || (p[4] = (q) => u.value = q)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : H("", !0)
      ], 64)) : H("", !0),
      Ve.value ? wt((b(), T("div", _o, [
        (b(), G(mo, {
          ref_key: "boardViewport",
          ref: x,
          key: Ve.value.lane.id,
          active: e.route.tab === "board",
          columns: Ve.value.lane.columns,
          context: Ve.value.context,
          placements: ke.value,
          writable: L.value,
          compact: e.compact,
          "pending-ids": X.value,
          paging: Ve.value.paging,
          destinations: Se,
          person: ae,
          move: De,
          "open-issue-state": e.openIssueState,
          "status-host": y.value,
          frozen: !!e.route.issue,
          unused: !F.value,
          onCreate: p[5] || (p[5] = (q) => l("createIssue")),
          onVisible: O,
          onHold: j,
          onWindow: J,
          onOpen: M,
          onMore: r(re).more,
          onPrefetch: p[6] || (p[6] = (q) => l("prefetchIssue", q)),
          onCancelPrefetch: p[7] || (p[7] = (q) => l("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "unused", "onMore"]))
      ], 512)), [
        [Lt, e.route.tab === "board" && (F.value || !f.value.length)]
      ]) : H("", !0),
      (b(), G(Yt, { max: 1 }, [
        ge.value && r(Le) ? (b(), G(r(s), {
          key: 0,
          ref_key: "backlogTable",
          ref: A,
          page: r(Le),
          "page-index": r(Ce),
          label: e.sharedView?.title ?? "Backlog",
          columns: ye.value,
          context: r(ce),
          writable: L.value,
          "can-edit": !!e.fieldControl,
          fetching: r(ze),
          person: ae,
          "pending-ids": X.value,
          onOpen: M,
          onPage: r(re).pageBacklog,
          onEdit: Ne
        }, {
          empty: Ae(() => [
            K(It, {
              icon: "tabler:list-details",
              role: "status",
              title: "No " + r(a).many + (f.value.length ? " match these filters." : e.sharedView ? " in this view." : " in the backlog.")
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : H("", !0)
      ], 1024)),
      k.value && L.value && e.fieldControl ? (b(), G(r(i), {
        key: k.value.id,
        board: e.board.board_id,
        work: e.work,
        item: k.value,
        fields: r(ce).fields,
        "field-control": e.fieldControl,
        pending: X.value.has(k.value.id),
        locked: !!B.value,
        "mutation-error": P.value,
        onClose: p[8] || (p[8] = (q) => k.value = void 0),
        onApply: Ie,
        onRetry: p[9] || (p[9] = (q) => B.value && $e(B.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : H("", !0)
    ], 8, Io)), [
      [Lt, e.route.tab === "board" || ge.value]
    ]) : H("", !0);
  }
}), Ro = /* @__PURE__ */ Ke({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, n = U(() => t.item && hi(t.placements, t.item.type));
    return (a, i) => e.item && n.value ? (b(), T(qe, { key: 0 }, [
      (b(!0), T(qe, null, Je(n.value.badges, (s) => (b(), G(Nt, {
        key: s.id,
        placement: s,
        input: { item: r(ia)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (b(!0), T(qe, null, Je(n.value.panels, (s) => (b(), G(Nt, {
        key: s.id,
        placement: s,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : H("", !0);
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
  const s = a[0], o = s && !Po.has(s) && Oo.test(s) ? s : "board", l = o === "board" ? a : a.slice(1);
  if (!l.length) return { board: i, tab: o };
  const f = Rn(l[1]);
  if (l.length === 2 && l[0] === "issue" && f) return { board: i, tab: o, issue: f };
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
    return (t, n) => (b(), T("svg", Lo, [
      (b(!0), T(qe, null, Je(r(ki), (a) => (b(), T("symbol", {
        id: r(sa)(a),
        key: a,
        viewBox: "0 0 24 24"
      }, [
        K(r(je), {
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
    return (t, n) => (b(), G(r(Ma), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: Ae(() => [
        K(r($a), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Ae(() => [
            (b(!0), T(qe, null, Je(e.items, (a) => (b(), G(r(Sa), Vn({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: Ae(() => [
                vt(pe(a.label), 1),
                a.count !== void 0 ? (b(), T("b", zo, pe(a.count), 1)) : H("", !0)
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
    const n = Pt(), a = e, i = t, s = V(), o = V(!1);
    ne(() => a.refreshing, (y, x, A) => {
      if (o.value = !1, !y) return;
      const D = setTimeout(() => {
        o.value = !0;
      }, 200);
      A(() => clearTimeout(D));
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
    function v(y) {
      s.value?.hide(), i("copy", y);
    }
    function u(y) {
      a.tabs.some((x) => x.value === y) && i("tab", y);
    }
    return (y, x) => (b(), T("div", jo, [
      ee("header", No, [
        ee("div", Wo, [
          K(r(je), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        ee("div", Do, [
          x[6] || (x[6] = ee("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          K(r(Dt), {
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
            "onUpdate:modelValue": x[3] || (x[3] = (A) => typeof A == "string" && i("select", A))
          }, {
            dropdownicon: Ae(() => [
              K(r(je), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Ae(() => [
              ee("div", Uo, [
                e.pageError ? (b(), T("small", Ko, pe(e.pageError), 1)) : H("", !0),
                e.hasMore ? (b(), G(r(Fe), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: x[0] || (x[0] = yt((A) => i("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : H("", !0),
                K(r(Fe), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: yt(f, ["stop"])
                }, {
                  icon: Ae(() => [
                    K(r(je), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (b(), G(r(Fe), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: x[1] || (x[1] = yt((A) => v("board"), ["stop"]))
                }, {
                  icon: Ae(() => [
                    K(r(je), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : H("", !0),
                e.issueOpen ? (b(), G(r(Fe), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy " + r(n).one + " link",
                  onClick: x[2] || (x[2] = yt((A) => v("issue"), ["stop"]))
                }, {
                  icon: Ae(() => [
                    K(r(je), {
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
          e.summary ? (b(), T("p", {
            key: 0,
            class: "kx-head-sub",
            title: e.summary
          }, pe(e.summary), 9, Ho)) : H("", !0)
        ]),
        ee("div", Jo, [
          e.active && e.tab === "board" ? (b(), G(r(Fe), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: x[4] || (x[4] = (A) => i("density"))
          }, {
            icon: Ae(({ class: A }) => [
              K(r(je), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: nt(A),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : H("", !0),
          Bt(y.$slots, "open-key"),
          Bt(y.$slots, "filters"),
          e.active ? (b(), G(r(Fe), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: o.value,
            disabled: e.refreshing,
            onClick: x[5] || (x[5] = (A) => i("refresh"))
          }, {
            icon: Ae(({ class: A }) => [
              K(r(je), {
                icon: "tabler:refresh",
                class: nt(A),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : H("", !0),
          ee("div", Go, [
            Bt(y.$slots, "create-issue")
          ])
        ])
      ]),
      e.active || e.refreshing ? (b(), G(Vo, {
        key: 0,
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: a.tabs.map((A) => ({ ...A, controls: e.panel })),
        "onUpdate:value": u
      }, null, 8, ["value", "items"])) : H("", !0)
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
    const n = Pt(), a = e, i = t, s = Wt(), o = V(""), l = V(""), f = V(!1), v = U(() => (a.prefix ?? "ABC") + "-12");
    ne(o, () => {
      l.value = "";
    });
    async function u() {
      if (f.value || !o.value.trim()) return;
      const y = Xo(o.value, a.prefix);
      if (!y) {
        l.value = "Type a key such as " + v.value + ".";
        return;
      }
      f.value = !0;
      try {
        i("open", await a.resolve(y)), o.value = "";
      } catch (x) {
        l.value = mt(x) ? "There is no " + y + " on this board." : st(x).message;
      } finally {
        f.value = !1;
      }
    }
    return (y, x) => (b(), T("form", {
      class: "kanban-open-key",
      role: "search",
      style: ht({ "--kanban-key-length": v.value.length }),
      "aria-label": "Open " + r(n).a + " by its key",
      onSubmit: yt(u, ["prevent"])
    }, [
      K(r(je), {
        icon: "tabler:hash",
        "aria-hidden": "true"
      }),
      K(r(Ca), {
        modelValue: o.value,
        "onUpdate:modelValue": x[0] || (x[0] = (A) => o.value = A),
        placeholder: v.value,
        "aria-label": r(n).One + " key",
        title: "Open " + r(n).a + " by its key",
        autocomplete: "off",
        spellcheck: "false",
        invalid: !!l.value,
        readonly: f.value,
        "aria-describedby": l.value ? r(s) : void 0,
        onKeydown: x[1] || (x[1] = ga((A) => o.value = "", ["esc"]))
      }, null, 8, ["modelValue", "placeholder", "aria-label", "title", "invalid", "readonly", "aria-describedby"]),
      l.value ? (b(), T("small", {
        key: 0,
        id: r(s),
        role: "alert"
      }, pe(l.value), 9, Qo)) : H("", !0)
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
  const l = qt(), f = se([]), v = se(), u = se(), y = se(), x = se(), A = V(!1), D = se(), X = V(!1), P = se(), B = V(!1), k = V(!1), L = se(), ke = V(!0), re = se([]), ce = V(!1), de = se(), Le = U(() => Gt(u.value, v.value?.access, re.value)), Ce = /* @__PURE__ */ new Map();
  function Re() {
    const S = v.value?.board_id;
    if (!(!S || !u.value))
      for (Ce.delete(S), Ce.set(S, { board: v.value, schema: u.value, readView: y.value }); Ce.size > ns; ) Ce.delete(Ce.keys().next().value);
  }
  function ze() {
    f.value = i.boards, ke.value = i.hasMore;
  }
  function Te(S) {
    o !== S && (s?.(), o = S, s = S ? a(S, () => ye(!0, S), () => Pe(S)) : void 0);
  }
  function Pe(S) {
    v.value?.board_id === S && (l(), Ce.delete(S), i.remove(S), ze(), ge(), A.value = !1, D.value = void 0, P.value = void 0, B.value = !1, X.value = !0);
  }
  function ge() {
    v.value = void 0, u.value = void 0, y.value = void 0, x.value = void 0, Te();
  }
  async function ye(S = !1, N) {
    const Q = e.value, c = l();
    if (!Q) {
      ge();
      return;
    }
    const m = N ?? Q.board, M = m !== v.value?.board_id || !v.value, O = M && !S && m ? Ce.get(m) : void 0;
    M && (Re(), ge()), O && (v.value = O.board, u.value = O.schema, y.value = O.readView, Te(O.board.board_id), Q.board !== O.board.board_id && n({ path: dt(An(Q, O.board.board_id, Gt(O.schema, O.board.access))) })), X.value = !1, P.value = void 0, B.value = !1, D.value = void 0, A.value = !0;
    const j = S ? new At(t.boards) : i;
    let J;
    const ae = Q.tab === "board" ? "board" : Q.tab === "backlog" ? "backlog" : void 0, xe = j.resolve(m);
    function ie($e, Ne) {
      if (!M || O || !ae) return;
      const Ie = Ne(ln(ae)), w = Ie.then((p) => {
        if (c() && e.value?.tab === ae) return ui(t, ae, p);
      });
      return Ie.catch(() => {
      }), w.catch(() => {
      }), { board: $e, tab: ae, view: Ie, page: w };
    }
    const Se = m ? t.schema(m) : void 0, be = m && (M && !O || S) ? Vt(t, m) : void 0, De = m && be ? ie(m, be) : void 0;
    Se?.catch(() => {
    });
    try {
      if (J = await xe, !c()) return;
      if (i = j, ze(), !J) {
        m && Ce.delete(m), ge();
        const w = m ? await new At((W) => t.boards(W, !0)).resolve(m) : void 0;
        if (!c()) return;
        const p = w?.ui_app ? void 0 : w, q = !!p?.access.admin && (await t.systemTabs()).some((W) => W.key === "work");
        if (!c()) return;
        P.value = p, B.value = q, X.value = !!m;
        return;
      }
      if (J.status && J.status !== "ready") {
        Te(), v.value = J, u.value = void 0, y.value = void 0;
        return;
      }
      const $e = Se ?? t.schema(J.board_id), Ne = be ?? (M && !O || S ? Vt(t, J.board_id) : y.value);
      x.value = De ?? (Ne && ie(J.board_id, Ne)), Te(J.board_id);
      const Ie = await $e;
      if (!c()) return;
      if (y.value = Ne, v.value = J, u.value = Ie, !O && (!Q.board || N && Q.board !== J.board_id)) {
        const w = An(Q, J.board_id, Gt(Ie, J.access));
        n({ path: dt(w) });
      }
    } catch ($e) {
      if (!c()) return;
      mt($e) ? (m && Ce.delete(m), ge(), J && $e instanceof Xe && $e.status !== 401 ? i.remove(J.board_id) : i = new At(t.boards), ze(), X.value = !0) : D.value = $e;
    } finally {
      c() && (A.value = !1);
    }
  }
  async function oe() {
    if (k.value) return;
    const S = i;
    k.value = !0, L.value = void 0;
    try {
      await S.loadMore(), i === S && ze();
    } catch (N) {
      i === S && (L.value = N);
    } finally {
      k.value = !1;
    }
  }
  const Ve = qt();
  ne(y, async (S) => {
    const N = Ve();
    if (re.value = [], ce.value = !1, de.value = void 0, !!S)
      try {
        const Q = await S.shared();
        N() && (re.value = Q);
      } catch (Q) {
        N() && (de.value = Q);
      } finally {
        N() && (ce.value = !0);
      }
  }), ne([() => e.value?.board, () => !!e.value], ([S, N]) => {
    (!N || !v.value || S !== v.value.board_id) && ye();
  }, { immediate: !0 }), rt(() => {
    l(), s?.();
  });
  function F(S) {
    !v.value || !Le.value.includes(S) || n({ path: dt({ board: v.value.board_id, tab: S }) });
  }
  function he(S, N = v.value?.board_id) {
    N && e.value && n({ path: Pn(N, S) });
  }
  let He;
  ne(e, (S, N) => {
    He = N;
  }, { flush: "sync" });
  function z() {
    const S = e.value;
    if (!S?.issue) return;
    const N = Bo(S);
    n(He && !He.issue && dt(He) === N.path ? N : { path: N.path });
  }
  function Z() {
    const S = v.value, N = e.value;
    if (!S || !N) return;
    const Q = { ...N, board: S.board_id };
    return {
      board: `${qn}/${dt({ ...Q, issue: void 0 })}`,
      issue: Q.issue ? `${qn}/${Pn(S.board_id, Q.issue)}` : void 0
    };
  }
  return {
    boards: f,
    board: v,
    schema: u,
    firstView: x,
    readView: y,
    sharedViews: re,
    sharedLoaded: ce,
    sharedError: de,
    allowedTabs: Le,
    loading: A,
    error: D,
    missing: X,
    appless: P,
    administration: B,
    paging: k,
    pagingError: L,
    hasMore: ke,
    refresh: ye,
    loadMore: oe,
    openTab: F,
    openIssue: he,
    closeIssue: z,
    links: Z,
    select: (S) => S !== v.value?.board_id ? ye(!1, S) : void 0,
    created: (S) => ye(!0, S)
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
    const t = gt(() => import("./CreateIssue-CbT28e-h.js")), n = gt(() => import("./FieldControl-JpShslUr.js")), a = () => import("./IssueDrawer-DZ4-o-pv.js"), i = gt(a), s = gt(() => import("./NewBoardDialog-BkGpKz0R.js")), o = ca(), l = Wt(), f = da(), v = V(), u = U(($) => {
      const _ = On(v.value ?? o.value.route, $);
      return _?.board === $?.board && _?.tab === $?.tab && _?.issue === $?.issue ? $ : _;
    });
    ne(() => o.value.route, () => {
      v.value = void 0;
    }, { flush: "sync" });
    function y($) {
      const _ = On($.path, u.value);
      _?.board && (_.board === u.value?.board || _.board === F.value?.board_id) && (v.value = $.path), f("navigate", $);
    }
    const x = Ra(($) => jn.request($));
    function A() {
      O.value && wa.navigate("/system/work/" + encodeURIComponent(O.value.board_id));
    }
    const D = V(!1), X = V(!1), P = V(!1), B = V(), k = V(""), L = V(!1), ke = V(!1), re = V(), ce = V(), de = V(), Le = V(), Ce = V(), Re = V(), ze = U(() => {
      const $ = Re.value?.openedItem;
      return $?.id === u.value?.issue ? $?.state : void 0;
    }), Te = V(), Pe = se(), ge = U(() => Pe.value?.item === u.value?.issue ? Pe.value?.plan : void 0);
    let ye;
    const oe = as(u, x, y, ($, _, E) => {
      const me = Kn(async (ve) => {
        if (ve.revalidate && (await _(), await tt()), ye !== me || !ie.value) return;
        const Me = Math.max(
          Te.value ?? 0,
          ve.minSeq ?? 0,
          ve.revalidate ? he.value?.as_of ?? 0 : 0
        ) || void 0;
        ve.revalidate && Te.value === Me && Re.value?.refresh(Me), Te.value = Me, await Ce.value?.refresh({ ...ve, minSeq: Me });
      });
      ye = me;
      const Be = Hn($, me, E);
      return () => {
        Be(), me.stop(), ye === me && (ye = void 0, Te.value = void 0, Pe.value = void 0);
      };
    }), { boards: Ve, board: F, schema: he, firstView: He, readView: z, sharedViews: Z, sharedLoaded: S, sharedError: N, allowedTabs: Q, loading: c, error: m, missing: M, appless: O, administration: j, hasMore: J, paging: ae, pagingError: xe } = oe, ie = U(() => !!u.value && F.value?.board_id === u.value.board && !!he.value), Se = U(() => Z.value.find(($) => zt($) === u.value?.tab)), be = U(() => u.value && !Q.value.includes(u.value.tab) && !(en(u.value.tab) && !S.value) ? u.value.tab : void 0), De = U(() => u.value?.tab === "board" || u.value?.tab === "backlog" || !!Se.value), $e = V(), Ne = U(() => ie.value && (u.value?.issue || $e.value === F.value?.board_id) ? F.value?.board_id : void 0), Ie = se(), w = U(() => Ie.value?.board === u.value?.board && Ie.value?.item.id === u.value?.issue ? Ie.value : void 0);
    let p, q;
    function W() {
      clearTimeout(q), q = void 0;
    }
    function _e($) {
      if (W(), u.value?.issue) return;
      const _ = F.value?.board_id;
      a().catch(() => {
      }), q = setTimeout(() => Ue($, _), 80);
    }
    rt(W), ne(() => u.value?.tab, W);
    function Ue($, _ = F.value?.board_id, E) {
      if (!_ || _ !== F.value?.board_id) return;
      const me = F.value.access.write;
      if (!E && p?.board === _ && p.issue === $ && p.writable === me && p.sequence === Te.value) return;
      const Be = ja(x, _, $, me, Te.value, E), ve = { board: _, issue: $, writable: me, sequence: Te.value, result: Be };
      p = ve, Be.catch(() => {
        p === ve && (p = void 0);
      });
    }
    function Ge($, _, E, me) {
      const Be = p;
      if (Be?.board === $ && Be.issue === _ && Be.writable === E && Be.sequence === me)
        return Be.result;
    }
    function Ze($, _) {
      W(), Ue($, _), oe.openIssue($, _);
    }
    function Qe($, _) {
      F.value && (Ie.value = { board: F.value.board_id, item: $, assignee: _ }), Ze($.id);
    }
    ne([Ne, () => u.value?.issue], ([$, _]) => {
      $ && _ ? Ue(_, $) : (W(), Ie.value = void 0);
    }, { flush: "sync" }), ne(() => F.value?.board_id, () => {
      p = void 0;
    }), ne(() => ie.value && F.value?.board_id, ($, _, E) => {
      if (!$) return;
      const me = de.value?.ownerDocument.defaultView;
      if (!me?.requestIdleCallback) return;
      let Be = 0, ve = !0;
      const Me = me.requestAnimationFrame(() => {
        Be = me.requestIdleCallback(() => {
          a().then(() => {
            ve && ($e.value = $);
          }, () => {
          });
        }, { timeout: 600 });
      });
      E(() => {
        ve = !1, me.cancelAnimationFrame(Me), me.cancelIdleCallback(Be);
      });
    });
    const et = /* @__PURE__ */ new Map();
    ne(() => F.value?.board_id, () => et.clear());
    function at($) {
      const _ = F.value?.board_id;
      if (!_) return Promise.reject(new Error("No board is open."));
      let E = et.get($);
      return E || (E = x.boardRead(_, "get", { item: { key: $ } }).then((me) => me.item.id), E.catch(() => et.delete($)), et.set($, E)), E;
    }
    const it = U(() => Ya(he.value ? Ft(he.value).itemTypes : []));
    Xa(() => it.value), Va({ board: U(() => F.value?.board_id), schema: he, resolve: at });
    const xt = U(() => F.value ? un(he.value?.extensions, F.value.access) : []), we = U(() => ua(he.value, F.value?.access)), le = U(() => we.value.find(($) => Rt($) === u.value?.tab)), Ee = { board: "Board", backlog: "Backlog" }, d = U(() => Q.value.map(($) => ({
      value: $,
      label: Ee[$] ?? Z.value.find((_) => zt(_) === $)?.title ?? we.value.find((_) => Rt(_) === $)?.title ?? $
    })));
    ne(u, () => {
      ke.value = !1, k.value = "";
    }), ne(() => u.value?.issue, ($) => {
      $ !== Pe.value?.item && (Pe.value = void 0);
    });
    let h;
    ne(() => u.value?.issue, ($, _) => {
      if ($ && !_) {
        const E = de.value?.getRootNode();
        let me = E instanceof ShadowRoot || E instanceof Document ? E.activeElement : void 0;
        if (me && de.value?.contains(me)) {
          for (; me.shadowRoot?.activeElement; ) me = me.shadowRoot.activeElement;
          me instanceof HTMLElement && (h = me);
        }
      } else if (!$) {
        const E = h;
        h = void 0, tt(() => {
          E?.isConnected && E.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), ne(() => F.value?.board_id, () => {
      P.value = !1, B.value = void 0;
    });
    let g = !1;
    Bn(() => {
      g && (ye ? C(void 0, !0) : oe.refresh(!0)), g = !0;
    });
    function C($, _ = !1, E) {
      ye?.invalidate($, _, E);
    }
    function I() {
      ye ? C(void 0, !0) : oe.refresh(!0);
    }
    function R($) {
      mt($) && C(void 0, !0);
    }
    function Y({ detail: $, plan: _ }) {
      Pe.value = { item: $.item.id, plan: _ }, Qe($.item);
    }
    function te($) {
      const { id: _, key: E, type: me, state: Be, version: ve } = $;
      return { id: _, key: E, type: me, state: Be, version: ve, values: { title: Pa($) } };
    }
    function fe($, _, E) {
      C(_, !1, E), Ue($, F.value?.board_id, E), Ze($);
    }
    function ue() {
      B.value = F.value?.board_id, P.value = !0;
    }
    function Oe() {
      X.value = !0, D.value = !0;
    }
    async function We($) {
      const _ = oe.links()?.[$];
      if (_)
        try {
          await navigator.clipboard.writeText(new URL(_, document.baseURI).href), k.value = $ === "board" ? "Board link copied." : it.value.One + " link copied.";
        } catch {
          k.value = "Could not copy the link.";
        }
    }
    return ($, _) => (b(), T("section", {
      ref_key: "surface",
      ref: re,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": ke.value,
      "data-issue-open": !!(Re.value && u.value?.issue)
    }, [
      K(Yo, {
        boards: r(Ve),
        active: r(F),
        summary: Ce.value?.boardSummary,
        tab: u.value?.tab,
        tabs: d.value,
        panel: r(l),
        "has-more": r(J),
        paging: r(ae),
        "page-error": r(xe) ? r(st)(r(xe)).message : void 0,
        "issue-open": !!u.value?.issue,
        compact: L.value,
        refreshing: r(c),
        onSelect: r(oe).select,
        onLoadMore: r(oe).loadMore,
        onCreate: Oe,
        onCopy: We,
        onTab: r(oe).openTab,
        onDensity: _[1] || (_[1] = (E) => L.value = !L.value),
        onRefresh: I
      }, Ln({ _: 2 }, [
        ie.value && r(F) ? {
          name: "open-key",
          fn: Ae(() => [
            (b(), G(es, {
              key: r(F).board_id,
              prefix: r(he)?.key_prefix ?? r(F).key_prefix,
              resolve: at,
              onOpen: Ze
            }, null, 8, ["prefix"]))
          ]),
          key: "0"
        } : void 0,
        ie.value && De.value ? {
          name: "filters",
          fn: Ae(() => [
            ee("div", {
              ref_key: "filterHost",
              ref: Le,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "1"
        } : void 0,
        ie.value && r(F) && r(he) && r(F).access.write ? {
          name: "create-issue",
          fn: Ae(() => [
            K(r(Fe), {
              type: "button",
              label: "Create " + it.value.one,
              onClick: ue
            }, {
              icon: Ae(({ class: E }) => [
                K(r(je), {
                  icon: "tabler:plus",
                  class: nt(E),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }, 8, ["label"]),
            B.value === r(F).board_id ? (b(), G(r(t), {
              visible: P.value,
              "onUpdate:visible": _[0] || (_[0] = (E) => P.value = E),
              key: r(F).board_id,
              board: r(F),
              schema: r(he),
              work: r(x),
              onCreated: fe,
              onDenied: R
            }, null, 8, ["visible", "board", "schema", "work"])) : H("", !0)
          ]),
          key: "2"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      ee("div", {
        ref_key: "body",
        ref: ce,
        class: "kanban-body"
      }, [
        ee("div", {
          ref_key: "main",
          ref: de,
          class: "kanban-main",
          inert: ke.value || void 0
        }, [
          ee("div", {
            id: r(l),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": u.value?.tab ?? "Board"
          }, [
            k.value && !u.value?.issue ? (b(), T("div", rs, pe(k.value), 1)) : H("", !0),
            r(m) ? (b(), T("div", ls, [
              K(r(je), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              ee("span", null, pe(r(st)(r(m)).message), 1),
              K(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: _[2] || (_[2] = (E) => r(ye) ? I() : r(oe).refresh(!0))
              })
            ])) : H("", !0),
            u.value ? r(O) ? (b(), G(It, {
              key: 3,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "This board has no app yet.",
              hint: r(j) ? "Choose one in Work administration." : "An administrator can choose one.",
              cta: r(j) ? "Open Work administration" : void 0,
              "cta-icon": "tabler:adjustments",
              onCta: A
            }, null, 8, ["hint", "cta"])) : r(M) ? (b(), G(It, {
              key: 4,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "This board is no longer available in Kanban.",
              hint: "It was deleted, or it is not shared with you. Choose another board above."
            })) : !ie.value && r(c) ? (b(), T("div", cs, [
              K(Yn, {
                variant: u.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: L.value
              }, null, 8, ["variant", "compact"])
            ])) : r(F) && !r(he) && !r(m) ? (b(), T("div", ds, [
              _[9] || (_[9] = vt(" Work has not finished setting up this board. ", -1)),
              K(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: _[3] || (_[3] = (E) => r(oe).refresh(!0))
              })
            ])) : !r(F) && !r(m) ? (b(), G(It, {
              key: 7,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: Oe
            })) : ie.value && u.value && r(F) && r(he) ? (b(), T(qe, { key: 8 }, [
              (b(), G(Yt, { max: 3 }, [
                (b(), G(r(qo), {
                  ref_key: "views",
                  ref: Ce,
                  key: r(F).board_id,
                  board: r(F),
                  schema: r(he),
                  route: u.value,
                  work: r(x),
                  "first-view": r(He),
                  "read-view": r(z),
                  "shared-view": Se.value,
                  sequence: Te.value,
                  "field-control": r(n),
                  "use-principal-names": r(za),
                  invalidate: C,
                  compact: L.value,
                  "filter-host": Le.value,
                  "open-issue-state": ze.value,
                  onOpenIssue: Qe,
                  onMoveForm: Y,
                  onCreateIssue: ue,
                  onPrefetchIssue: _e,
                  onCancelPrefetch: W
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              u.value && r(en)(u.value.tab) && r(N) ? (b(), T("div", fs, [
                ee("span", null, pe(r(st)(r(N)).message), 1),
                K(r(Fe), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: _[4] || (_[4] = (E) => r(oe).refresh(!0))
                })
              ])) : be.value ? (b(), T("div", vs, " This view is not enabled for this board. ")) : (b(), G(Yt, {
                key: r(F).board_id,
                max: 2
              }, [
                le.value ? (b(), G(Ja, {
                  key: le.value.id,
                  placement: le.value,
                  board: r(F),
                  sequence: Te.value,
                  onOpen: Ze,
                  onChanged: C
                }, null, 8, ["placement", "board", "sequence"])) : H("", !0)
              ], 1024))
            ], 64)) : H("", !0) : (b(), T("div", us, "This Kanban link is not valid."))
          ], 8, ss)
        ], 8, os),
        u.value?.issue ? (b(), T("div", ms, pe(k.value), 1)) : H("", !0),
        ie.value && u.value && r(F) && r(he) ? (b(), T(qe, { key: 1 }, [
          Ne.value ? (b(), G(r(i), {
            ref_key: "drawer",
            ref: Re,
            key: Ne.value,
            board: r(F),
            schema: r(he),
            work: r(x),
            surface: ce.value,
            "initial-issue": Ge,
            issue: u.value.issue,
            "summary-item": w.value?.item,
            "summary-assignee": w.value?.assignee,
            sequence: Te.value,
            "planned-move": ge.value,
            "full-page": ke.value,
            "copy-status": k.value,
            onClose: r(oe).closeIssue,
            onOpen: Ze,
            onChanged: C,
            onDenied: R,
            onCopy: _[5] || (_[5] = (E) => We("issue")),
            onMoveFinished: _[6] || (_[6] = (E) => Pe.value = void 0),
            onFullPage: _[7] || (_[7] = (E) => ke.value = E)
          }, {
            extensions: Ae(({ issue: E }) => [
              K(r(Ro), {
                board: r(F).board_id,
                item: te(E),
                placements: xt.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : H("", !0)
        ], 64)) : H("", !0)
      ], 512),
      K(Fo),
      X.value ? (b(), G(r(s), {
        key: 0,
        visible: D.value,
        "onUpdate:visible": _[8] || (_[8] = (E) => D.value = E),
        work: r(x),
        onCreated: r(oe).created
      }, null, 8, ["visible", "work", "onCreated"])) : H("", !0)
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
  st as Q,
  ci as R,
  Xs as S,
  Zs as T,
  Xe as W,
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
  kt as w,
  Ls as x,
  mt as y,
  jt as z
};
