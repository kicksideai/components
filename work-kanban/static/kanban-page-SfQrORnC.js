import { u as Tn, a as ea, b as ta, P as na } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as je, openBlock as v, createElementBlock as T, createElementVNode as ee, normalizeClass as Qe, createVNode as U, unref as r, toDisplayString as ve, renderSlot as qt, createTextVNode as lt, createCommentVNode as K, createBlock as G, createSlots as qn, withCtx as _e, shallowRef as re, ref as W, onScopeDispose as dt, shallowReactive as aa, watch as ie, inject as ia, provide as oa, resolveDynamicComponent as Rn, Fragment as Re, renderList as De, computed as J, onErrorCaptured as sa, mergeProps as Pn, h as an, nextTick as Ze, useId as Lt, onMounted as ra, Teleport as Qt, normalizeStyle as wt, isMemoSame as la, withDirectives as pt, vShow as Rt, withModifiers as mt, defineAsyncComponent as bt, onDeactivated as ua, onActivated as ca, KeepAlive as Kt, withKeys as da } from "vue";
import { api as _n, on, loadByTagName as An } from "@wippy-fe/proxy";
import { Icon as ze } from "@iconify/vue";
import Le from "primevue/button";
import Ft from "primevue/select";
import vt from "primevue/skeleton";
import fa from "primevue/menu";
import va from "primevue/popover";
import ma from "primevue/tab";
import ba from "primevue/tablist";
import pa from "primevue/tabs";
import ha from "primevue/inputtext";
const ga = ["role"], ya = { class: "kx-empty-title" }, wa = {
  key: 0,
  class: "kx-empty-sub"
}, _t = /* @__PURE__ */ je({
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
    return (t, a) => (v(), T("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      ee("div", {
        class: Qe(["kx-empty-ico", e.tone])
      }, [
        U(r(ze), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      ee("div", ya, ve(e.title), 1),
      e.hint || t.$slots.hint ? (v(), T("p", wa, [
        qt(t.$slots, "hint", {}, () => [
          lt(ve(e.hint), 1)
        ])
      ])) : K("", !0),
      e.cta ? (v(), G(r(Le), {
        key: 1,
        label: e.cta,
        onClick: a[0] || (a[0] = (n) => t.$emit("cta"))
      }, qn({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: _e(({ class: n }) => [
            U(r(ze), {
              icon: e.ctaIcon,
              class: Qe(n),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : K("", !0)
    ], 8, ga));
  }
}), kt = "/api/v1/work", fs = "kickside.work.kanban:pack", ka = "kickside.work.kanban:board_app";
class Ge extends Error {
  constructor(t, a) {
    super(a === 403 ? "You do not have access to do that." : a === 404 ? "That board or issue is no longer available." : a ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again."), this.status = a, this.name = "WorkError", this.code = t?.code ?? t?.details?.code ?? t?.kind, this.retryable = t?.retryable ?? t?.details?.retryable ?? (a === void 0 || a >= 500);
  }
  code;
  retryable;
}
function ut(e) {
  return e instanceof Ge && [401, 403, 404].includes(e.status ?? 0);
}
function vs(e, t, a, n) {
  const o = t.trim();
  return {
    title: e.trim(),
    pack: a.id,
    version: a.version,
    starter: !1,
    idempotency_key: n,
    ...o ? { declaration: { key_prefix: o } } : {}
  };
}
function xa(e) {
  async function t(n, o, i) {
    let u;
    try {
      u = await e(i === void 0 ? { method: n, url: o } : { method: n, url: o, data: i });
    } catch (f) {
      const m = f?.response;
      throw new Ge(m?.data, m?.status);
    }
    const c = u.data;
    if (c?.success !== !0 || c.data === void 0) throw new Ge(c, 200);
    return c.data;
  }
  function a(n, o, i = {}) {
    return t("post", `${kt}/boards/${encodeURIComponent(n)}/${o}`, i);
  }
  return {
    boards(n) {
      const o = `ui_app=${encodeURIComponent(ka)}&include_counts=false&limit=50`, i = n === void 0 ? "" : "&after=" + encodeURIComponent(n);
      return t("get", `${kt}/boards?${o}${i}`);
    },
    packs: () => t("get", `${kt}/packs`),
    createBoard: (n) => t("post", `${kt}/boards`, n),
    schema: (n) => a(n, "get_schema", { include_extensions: !0 }),
    boardRead: a,
    runView: (n, o) => t("post", `${kt}/views/${encodeURIComponent(n)}/run`, o)
  };
}
const sn = {
  board_creation_denied: "Creating a board requires Work administration.",
  key_prefix_taken: "That key prefix is in use. Choose another prefix.",
  gate_release_required: "This issue stays in review until the required approvals and conditions are met.",
  conflict: "This issue changed while you were working. Review the latest version and try again.",
  version_conflict: "This issue changed while you were working. Review the latest version and try again.",
  when_failed: "This issue does not meet the conditions for that move.",
  permission_denied: "You do not have permission to make this change.",
  not_found: "That work item is no longer available.",
  read_deadline: "This board took too long to answer. Try again, or narrow the filter.",
  plugin_projection_gap: "Work is updating this view. Try refreshing in a moment."
};
function nt(e) {
  const t = e instanceof Ge ? e.code : void 0, a = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
  return {
    message: (a && Object.hasOwn(sn, a) ? sn[a] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: a
  };
}
function At() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
function ht(e) {
  if (Array.isArray(e)) return e;
  if (e === void 0 || Object.keys(e).length === 0) return [];
  throw new Error("Work returned an invalid collection.");
}
function ms(e, t, a) {
  const n = re([]), o = re(), i = re(), u = W(!1), c = W(!1), f = W(!1), m = At();
  let s = !1;
  function g() {
    m(), n.value = [], o.value = void 0, i.value = void 0, u.value = !1, c.value = !1, f.value = !1;
  }
  async function C(X = !1) {
    const V = X ? o.value : void 0;
    if (X && (f.value || V === void 0)) return;
    const B = m();
    s = X, f.value = !0, i.value = void 0;
    try {
      const R = await e(V);
      if (!B()) return;
      const x = new Map((X ? n.value : []).map((E) => [t(E), E]));
      for (const E of ht(R.rows)) x.set(t(E), E);
      n.value = Array.from(x.values()), o.value = R.after, c.value = R.incomplete === !0, u.value = !0;
    } catch (R) {
      if (!B()) return;
      ut(R) && (n.value = [], o.value = void 0, u.value = !1, c.value = !1, a?.(R)), i.value = R;
    } finally {
      B() && (f.value = !1);
    }
  }
  return dt(g), { rows: n, after: o, error: i, pending: f, loaded: u, incomplete: c, reset: g, load: C, retry: () => C(s) };
}
const bs = 20, ps = ["description", "acceptance_criteria"], Bn = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function hs(e) {
  return e.compiled;
}
function Sa(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function gs(e, t) {
  const a = e.processes.find((o) => o.id === e.item_types.find((i) => i.id === t.type)?.process), n = (o) => a?.states.find((i) => i.id === o)?.name ?? o.replaceAll("_", " ");
  return typeof t.state == "string" ? n(t.state) : Object.values(t.state).map(n).join(", ");
}
function $a(e, t, a = []) {
  const n = new Map(e.fields.map((i) => [i.code, i])), o = /* @__PURE__ */ new Set([...a, ...Bn, ...t?.fields ?? []]);
  return Array.from(o).flatMap((i) => {
    const u = n.get(i);
    return u && t?.fields.includes(i) ? [u] : [];
  });
}
function ys(e, t) {
  const a = e.item_types.find((i) => i.id === t.type), o = e.processes.find((i) => i.id === a?.process)?.states.find((i) => i.id === t.state)?.require;
  return $a(e, a, o).filter((i) => Object.hasOwn(t.value_states, i.code));
}
function ws(e) {
  return Bn.includes(e.code);
}
function Ht(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function ks(e, t, a, n) {
  const o = t.access.write && ht(t.transitions).find((m) => m.id === a && m.region === n);
  if (!o) return;
  const i = e.item_types.find((m) => m.id === t.item.type), c = e.processes.find((m) => m.id === i?.process)?.states.find((m) => m.id === o.to), f = new Set([...ht(o.require), ...c?.require ?? []].filter((m) => !Ht(t.item.values[m])));
  return e.fields.filter((m) => f.has(m.code) && t.field_edit?.[m.code] !== "field_denied" && (t.field_edit?.[m.code] === "editable" || m.transition_only));
}
function Ma(e, t, a = []) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const n = e.when;
  if (n?.rel === "blocks" && n.dir === "inward" && n.where?.field === "category" && n.where.op === "nin" && n.where.value?.length === 2 && n.where.value.includes("completed") && n.where.value.includes("canceled")) {
    if (n.q === "some") return "Nothing blocks this issue yet.";
    if (n.q === "none") return a.length ? "Still blocked by " + a.join(", ") + "." : "Resolve or remove what blocks this issue first.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function xs(e, t, a = []) {
  if (!t.access.write) return [];
  const { type: n, state: o } = t.item, i = e.processes.find((g) => g.id === e.item_types.find((C) => C.id === n)?.process), u = ht(i?.transitions), c = ht(t.transitions).filter((g) => !u.some((C) => C.id === g.id && C.preparer)), f = c.map((g) => ({ edge: g }));
  if (!i) return f;
  const m = new Set(i.states.flatMap(({ run: g }) => [g?.on_pass, g?.on_fail, g?.on_cancel, g?.on_exhausted])), s = typeof o == "string" ? [[void 0, o]] : Object.entries(o);
  for (const [g, C] of s) {
    const X = i.states.find((V) => V.id === C)?.kind;
    for (const V of u) {
      if (V.preparer || V.people === !1 || V.people !== !0 && (V.auto || m.has(V.id)) || !V.any && !ht(V.from).includes(C) || c.some((x) => x.id === V.id && x.region === g)) continue;
      const R = X !== "gate" && X !== "parallel" && V.when?.rel === "blocks" && V.when.dir === "inward" && V.when.q === "some";
      f.push({ edge: { ...V, region: g }, reason: Ma(V, X, a), ...R ? { needsBlocker: R } : {} });
    }
  }
  return f;
}
function Ss(e, t, a) {
  const n = {}, o = [];
  for (const i of a) {
    const u = t[i];
    JSON.stringify(u) !== JSON.stringify(e[i]) && (Ht(u) ? n[i] = u : Ht(e[i]) && o.push(i));
  }
  return { ...Object.keys(n).length ? { values: n } : {}, ...o.length ? { clear: o } : {} };
}
function $s(e, t, a) {
  return a.filter((n) => !n.kind.startsWith("comment") && !(n.field && n.seq === t.created_seq)).map((n) => ({ entry: n, field: n.field ? e.fields.find((o) => o.code === n.field) : void 0 }));
}
class On extends Ge {
  constructor(t, a) {
    super({ code: t?.code ?? a, retryable: !1 }, 200), this.finding = t;
  }
}
function Ca(e) {
  const t = e.outcomes.find((a) => a.rolled_back || !["applied", "unchanged"].includes(a.status));
  if (t || !e.applied && !e.outcomes.length) {
    const a = e.outcomes.find((n) => n.findings?.length && !n.rolled_back) ?? t;
    throw new On(a?.findings?.[0], a?.status);
  }
  return e;
}
const rn = {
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
function Ms(e, t) {
  const a = nt(e), n = a.code, o = e instanceof On && t?.fields.find((u) => u.code === e.finding?.field), i = n && Object.hasOwn(rn, n) ? rn[n] : a.message;
  return { code: n, message: o ? `${o.title}. ${i}` : i };
}
class Cs {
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
      throw n instanceof Ge && n.retryable || (this.pending = void 0), n;
    }
  }
}
function Ia(e) {
  if (e && typeof e == "object" && "kind" in e && "id" in e) return e;
}
function ln(e) {
  const t = typeof e == "string" ? { kind: "user", id: e } : Ia(e);
  if (t?.id && (t.kind === "user" || t.kind === "group")) return { type: t.kind, id: t.id };
}
function Ta(e) {
  const t = aa(/* @__PURE__ */ new Map()), a = (o) => o.type + ":" + o.id, n = /* @__PURE__ */ new Set();
  return ie(e, async (o) => {
    const i = /* @__PURE__ */ new Map();
    for (const c of o.flatMap((f) => Array.isArray(f) ? f : [f])) {
      const f = ln(c);
      f && !t.has(a(f)) && !n.has(a(f)) && i.set(a(f), f);
    }
    const u = Array.from(i.keys());
    for (const c of u) n.add(c);
    for (let c = 0; c < u.length; c += 50) {
      const f = u.slice(c, c + 50);
      try {
        const { data: m } = await _n.post("/api/v1/principals/resolve", { refs: f.map((s) => i.get(s)) });
        if (!m?.success || !Array.isArray(m.principals)) continue;
        for (const s of m.principals)
          f.includes(a(s)) && s.label && s.label !== s.id && t.set(a(s), s.label);
      } catch {
      } finally {
        for (const m of f) n.delete(m);
      }
    }
  }, { immediate: !0 }), (o) => {
    const i = ln(o);
    return i ? t.get(a(i)) : void 0;
  };
}
const En = Symbol("kanban-markdown");
function qa(e) {
  oa(En, e);
}
function Is() {
  const e = ia(En);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function Ra(e, t, a, n = !1, o, i) {
  return e.boardRead(t, "get", {
    item: { id: a },
    ...n ? { include: ["transitions"] } : {},
    ...o === void 0 ? {} : { min_seq: o },
    ...i ? { token: i } : {}
  });
}
function Ts(e, t, a) {
  return e.boardRead(t, "get", { item: { key: a } });
}
async function qs(e, t, a) {
  return Pa(await e.boardRead(t, "query", a));
}
function Pa(e) {
  if (e.reindexing || e.incomplete) throw new Ge({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function Rs(e, t, a) {
  return e.boardRead(t, "apply", { ...a, mode: "atomic" }).then(Ca);
}
function Ln(e) {
  let t, a, n = !1, o = !1, i = !1, u = !1, c = -1 / 0, f;
  function m() {
    u || i || !o || f !== void 0 || (f = setTimeout(async () => {
      f = void 0, o = !1, i = !0, c = Date.now();
      const C = { minSeq: t, revalidate: n, ...a ? { token: a.value } : {} };
      a = void 0, n = !1;
      try {
        await e(C);
      } finally {
        i = !1, m();
      }
    }, a ? 0 : Math.max(0, 1e3 - (Date.now() - c))));
  }
  function s(C, X = !1, V) {
    C !== void 0 && (!Number.isSafeInteger(C) || C < 0) || !X && !V && C !== void 0 && t !== void 0 && C <= t || (V && (C ?? 0) >= (a?.seq ?? 0) && (a = { value: V, seq: C ?? 0 }, clearTimeout(f), f = void 0), n ||= X, C !== void 0 && (t = Math.max(t ?? 0, C)), o = !0, m());
  }
  function g() {
    u = !0, clearTimeout(f);
  }
  return { invalidate: s, stop: g };
}
function xt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function _a(e, t) {
  return e;
}
function Aa(e, t, a) {
  if (t !== void 0 && !t) return null;
  const n = xt(e) ? e : {}, o = [
    n,
    xt(n.data) ? n.data : null,
    xt(n.payload) ? n.payload : null,
    xt(n.detail) ? n.detail : null
  ].filter(Boolean);
  for (const i of o) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const u = String(i.component_id || ""), c = String(n.topic || i.topic || "");
    if (t === void 0) {
      if (!u && (!c.startsWith("component.") || c === "component.")) continue;
    } else if (u && u !== t || !u && c !== `component.${t}`) continue;
    const f = u || t || c.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: f, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: f } : {
      event: "component.meta.changed",
      component_id: f,
      meta: _a(xt(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function Ba(e, t) {
  const a = Aa(e, t);
  return a && a.event !== "component.meta.changed" ? a : null;
}
function Fn(e, t, a) {
  const n = () => t.invalidate(void 0, !0), o = on("component." + e, (u) => {
    Ba(u, e) ? a() : n();
  }), i = on("@reconnect", n);
  return () => {
    o(), i();
  };
}
const Oa = {
  key: 1,
  class: "kanban-plugin-state",
  role: "status"
}, Ea = {
  key: 2,
  class: "kanban-plugin-state",
  role: "status"
}, La = /* @__PURE__ */ je({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = W(), i = W(!1), u = W(!1);
    ie(() => a.placement.tag, async (m, s, g) => {
      let C = !0;
      if (g(() => {
        C = !1;
      }), o.value = void 0, u.value = !1, i.value = !!m, !!m)
        try {
          await An(m), C && (o.value = m);
        } catch {
          C && (u.value = !0);
        } finally {
          C && (i.value = !1);
        }
    }, { immediate: !0 });
    function c(m) {
      typeof m.detail?.itemId == "string" && m.detail.itemId && n("open", m.detail.itemId);
    }
    function f(m) {
      const s = m.detail?.seq;
      n("changed", typeof s == "number" && Number.isSafeInteger(s) && s >= 0 ? s : void 0);
    }
    return (m, s) => o.value && !u.value ? (v(), G(Rn(o.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: c,
      onBoardChanged: f,
      onError: s[0] || (s[0] = (g) => u.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : i.value ? (v(), T("p", Oa, "Loading " + ve(e.placement.title) + "…", 1)) : (v(), T("p", Ea, ve(e.placement.title) + " is temporarily unavailable.", 1));
  }
}), Fa = ["data-variant"], za = { class: "kanban-visually-hidden" }, Va = {
  key: 0,
  class: "kanban-skeleton-board",
  "aria-hidden": "true"
}, ja = { class: "kanban-column-head" }, Na = { class: "kanban-skeleton-cards" }, Wa = {
  key: 1,
  class: "kanban-skeleton-issue",
  "aria-hidden": "true"
}, Da = {
  key: 2,
  class: "kanban-skeleton-rows",
  "aria-hidden": "true"
}, zn = /* @__PURE__ */ je({
  __name: "KanbanSkeleton",
  props: {
    variant: {},
    label: {},
    compact: { type: Boolean },
    rows: { default: 5 }
  },
  setup(e) {
    return (t, a) => (v(), T("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      ee("span", za, ve(e.label), 1),
      e.variant === "board" ? (v(), T("div", Va, [
        (v(), T(Re, null, De(5, (n) => ee("div", {
          key: n,
          class: "kanban-skeleton-lane"
        }, [
          ee("div", ja, [
            U(r(vt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          ee("div", Na, [
            (v(), T(Re, null, De(4, (o) => U(r(vt), {
              key: o,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (v(), T("div", Wa, [
        U(r(vt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (v(), T(Re, null, De(6, (n) => U(r(vt), {
          key: n,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        U(r(vt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (v(), T("div", Da, [
        (v(!0), T(Re, null, De(e.rows, (n) => (v(), G(r(vt), {
          key: n,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, Fa));
  }
});
function Vt(e) {
  return Array.isArray(e) ? e : [];
}
function Ua(e) {
  const a = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((n) => n && "field" in n && n.field === "type");
  if (a && "value" in a) {
    if (a.op === "in" && Array.isArray(a.value)) return new Set(a.value);
    if (a.op === "eq") return /* @__PURE__ */ new Set([a.value]);
  }
}
function un(e, t) {
  const a = Ua(t), n = Vt(e.compiled.item_types).filter((s) => a ? a.has(s.id) : !s.plugin), o = new Set(n.map((s) => s.process)), i = Vt(e.compiled.processes), u = /* @__PURE__ */ new Set(), c = i.filter((s) => o.has(s.id)).flatMap((s) => s.states).filter((s) => !u.has(s.id) && !!u.add(s.id)), f = Vt(e.compiled.fields), m = f.find((s) => s.code === "priority");
  return {
    itemTypes: n,
    statuses: c,
    fields: f,
    definitions: i,
    typeLabels: Object.fromEntries(n.map((s) => [s.id, s.title])),
    statusLabels: Object.fromEntries(c.map((s) => [s.id, s.name || s.id])),
    priorityLabels: Object.fromEntries((m?.options ?? []).map((s) => [s.id, s.label ?? s.id]))
  };
}
function Ka(e) {
  return ["key", "number"].includes(e.index) && e.access?.read === void 0;
}
function Vn(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" || e?.category === "done" || e?.id === "done" ? "success" : e?.category === "started" ? "info" : "secondary";
}
function Jt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const { kind: t, id: a } = e;
  if ((t === "user" || t === "group") && typeof a == "string") return { kind: t, id: a };
}
const Ha = [{ field: "rank" }], $t = 20, jn = 10, Nn = 25;
function en(...e) {
  const t = e.flatMap((a) => a ? "and" in a ? a.and : [a] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function cn(e, t) {
  const { where: a, scopes: n, order: o } = e.view, i = en(a, ...t.map((c) => c.where)), u = [...n ?? [], ...t.flatMap((c) => c.scope ? [c.scope] : [])];
  return {
    ...i ? { where: i } : {},
    ...u.length ? { scopes: u } : {},
    order: o ?? Ha
  };
}
function dn(e, t, a, n) {
  return JSON.stringify([e, t, a.view_id, a.view, n]);
}
function fn(e, t, a, n = $t) {
  return {
    ...e,
    where: en(e.where, { field: "state", op: "eq", value: t.state }, t.lane),
    after: t.after,
    min_seq: a,
    limit: n
  };
}
const Ja = /* @__PURE__ */ new Set(["kanban_list", "kanban_table"]), Wn = "view-";
function Bt(e) {
  const t = Wn + e.view_id;
  return /^[a-z][a-z0-9_-]*$/.test(t) ? t : void 0;
}
function Gt(e) {
  return e.startsWith(Wn);
}
function Yt(e, t) {
  const a = /* @__PURE__ */ new Map(), n = [];
  let o, i = !1, u;
  async function c() {
    const s = await e.boardRead(t, "list_views", { limit: 50, after: o });
    for (const g of Array.isArray(s.views) ? s.views : []) {
      if (!("view" in g)) continue;
      const C = g.view?.type;
      (C === "kanban_board" || C === "kanban_backlog") && !a.has(C) && a.set(C, g), Ja.has(C) && !g.view.boards && Bt(g) && n.push(g);
    }
    o = s.after, i = !o;
  }
  async function f() {
    u ??= c().finally(() => {
      u = void 0;
    }), await u;
  }
  async function m(s) {
    for (; !a.has(s) && !i; ) await f();
    const g = a.get(s);
    if (g) {
      if (g.view.boards || s === "kanban_board" && g.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return g;
    }
    throw new Error(s === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
  }
  return Object.assign(m, {
    async shared() {
      for (; !i; ) await f();
      return [...n];
    }
  });
}
function Dn(e) {
  return e === "board" ? "kanban_board" : "kanban_backlog";
}
function Ga(e, t, a) {
  if (!(t === "backlog" && a.view.group_by))
    return e.runView(a.view_id, { limit: t === "board" ? jn : Nn });
}
function Tt(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function Ya(e, t, a, n) {
  return e.boardRead(t, "get", { item: { id: a }, include: n });
}
function Ot(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const jt = /* @__PURE__ */ new Map();
function Xa(e) {
  let t = jt.get(e);
  return t || (t = An(e).catch((a) => {
    throw jt.delete(e), a;
  }), jt.set(e, t)), t;
}
const Et = /* @__PURE__ */ je({
  __name: "ExtensionElement",
  props: {
    placement: {},
    input: {}
  },
  emits: ["filter"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = W(), i = W(!1), u = J(() => Object.fromEntries(Object.entries(a.input).map(([c, f]) => [
      "^" + c,
      f != null && typeof f == "object" ? JSON.stringify(f) : f
    ])));
    return ie(() => a.placement.tag, async (c, f, m) => {
      let s = !0;
      if (m(() => {
        s = !1;
      }), o.value = void 0, i.value = !1, !!c)
        try {
          await Xa(c), s && (o.value = c);
        } catch {
          s && (i.value = !0);
        }
    }, { immediate: !0 }), sa(() => (i.value = !0, !1)), (c, f) => o.value && !i.value ? (v(), G(Rn(o.value), Pn({ key: 0 }, u.value, {
      onWorkFilter: f[0] || (f[0] = (m) => n("filter", m.detail))
    }), null, 16)) : K("", !0);
  }
}), Za = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, Un = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, Qa = ["card_badge", "drawer_panel", "board_panel", "filter"], ei = ["read", "write", "delete", "admin"], ti = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function ot(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function tt(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function ni(e) {
  return !ot(e) || !tt(e.id) || !Un.test(e.id) || !tt(e.title) || !tt(e.plugin) || !tt(e.slot) || !Qa.includes(e.slot) || !tt(e.access) || !ei.includes(e.access) || !Number.isSafeInteger(e.order) || !tt(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!tt(e.tag) || !Za.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function tn(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const a = e.filter(ni).sort((i, u) => i.order - u.order || (i.id < u.id ? -1 : i.id === u.id ? 0 : 1)), n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  return a.filter((i) => {
    const u = i.slot === "board_panel" ? i.target : i.id, c = n.get(i.slot) ?? 0;
    return !t[i.access] || o.has(u) || c >= 16 ? !1 : (o.add(u), n.set(i.slot, c + 1), !0);
  });
}
function Kn(e, t) {
  const a = e.filter((n) => n.slot === "card_badge" && Hn(n, t));
  return { visible: a.slice(0, 2), overflow: a.slice(2) };
}
function Hn(e, t) {
  return e.target === "item" || e.target === "item:" + t;
}
function ai(e, t) {
  return {
    panels: e.filter((a) => a.slot === "drawer_panel" && Hn(a, t)),
    badges: Kn(e, t).overflow
  };
}
function Jn(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: Ot(e) };
}
function Mt(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((a) => Mt(a, t + 1)) : ot(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([a, n]) => /^[a-zA-Z][\w]*$/.test(a) && Mt(n, t + 1));
}
function ii(e, t) {
  if (e.slot !== "filter" || !ot(t)) return;
  const a = e.target.indexOf(":"), n = e.target.slice(0, a), o = e.target.slice(a + 1);
  if (n === "scope")
    return t.id !== o || !ot(t.where) || !Mt(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(ot) ? void 0 : { scope: { id: o, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !tt(t.field) || !Un.test(t.field) || !tt(t.op) || !ti.has(t.op))) {
    if (n === "field" && t.field === o && Mt(t.value))
      return { where: { field: o, op: t.op, value: t.value } };
    if (n === "operand" && ot(t.value) && Object.keys(t.value).length === 1) {
      const i = t.value.$operand;
      return !ot(i) || i.id !== o || !Mt(i) ? void 0 : { where: { field: t.field, op: t.op, value: { $operand: i } } };
    }
  }
}
const Gn = {
  epic: "tabler:bolt",
  story: "tabler:bookmark",
  task: "tabler:square-check",
  bug: "tabler:bug",
  sub_task: "tabler:subtask"
}, Xt = {
  highest: "tabler:chevrons-up",
  high: "tabler:chevron-up",
  medium: "tabler:equal",
  normal: "tabler:equal",
  low: "tabler:chevron-down",
  lowest: "tabler:chevrons-down"
};
function oi(e) {
  return Gn[e] ?? "tabler:ticket";
}
const vn = ["blue", "violet", "amber", "success", "info"];
function mn(e) {
  let t = 0;
  for (const a of e) t = Math.imul(t, 31) + a.charCodeAt(0) | 0;
  return vn[Math.abs(t) % vn.length];
}
function si(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const ri = [
  .../* @__PURE__ */ new Set([
    ...Object.values(Gn),
    ...Object.values(Xt),
    "tabler:ticket",
    "tabler:flag",
    "tabler:user",
    "tabler:grip-vertical"
  ])
];
function Yn(e) {
  return "kanban-glyph-" + e.replace(/[^a-z0-9]+/gi, "-");
}
const ct = ({ name: e }) => an(
  "svg",
  { class: "kanban-glyph", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
  [an("use", { href: "#" + Yn(e) })]
);
ct.props = ["name"];
const li = {
  key: 0,
  class: "kanban-person"
}, ui = ["title", "aria-label"], ci = /* @__PURE__ */ je({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, a = J(() => t.name || "Assigned"), n = J(() => si(t.name));
    return (o, i) => e.text ? (v(), T("span", li, [
      ee("span", {
        class: Qe(["kanban-assignee", "kanban-tone-" + r(mn)(e.id)]),
        "aria-hidden": "true"
      }, [
        n.value ? (v(), T(Re, { key: 0 }, [
          lt(ve(n.value), 1)
        ], 64)) : (v(), G(r(ct), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      ee("span", null, ve(a.value), 1)
    ])) : (v(), T("span", {
      key: 1,
      class: Qe(["kanban-assignee", "kanban-tone-" + r(mn)(e.id)]),
      title: a.value,
      role: "img",
      "aria-label": a.value
    }, [
      n.value ? (v(), T(Re, { key: 0 }, [
        lt(ve(n.value), 1)
      ], 64)) : (v(), G(r(ct), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, ui));
  }
}), di = {
  key: 0,
  class: "kanban-priority-label"
}, fi = ["data-priority"], vi = ["data-priority", "aria-label", "title"], mi = /* @__PURE__ */ je({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, a) => e.text ? (v(), T("span", di, [
      ee("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        U(r(ct), {
          name: r(Xt)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, fi),
      lt(" " + ve(e.label ?? e.priority), 1)
    ])) : (v(), T("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      U(r(ct), {
        name: r(Xt)[e.priority] ?? "tabler:flag"
      }, null, 8, ["name"])
    ], 8, vi));
  }
}), bi = ["data-type", "aria-label", "title"], pi = /* @__PURE__ */ je({
  __name: "IssueType",
  props: {
    type: {},
    label: {}
  },
  setup(e) {
    return (t, a) => (v(), T("span", {
      class: "kanban-card-type",
      role: "img",
      "data-type": e.type,
      "aria-label": e.label ?? e.type,
      title: e.label ?? e.type
    }, [
      U(r(ct), {
        name: r(oi)(e.type)
      }, null, 8, ["name"])
    ], 8, bi));
  }
}), hi = ["data-key", "data-card-id", "data-compact", "aria-busy"], gi = ["tabindex", "aria-label", "title"], yi = { dir: "auto" }, wi = { class: "kanban-card-meta" }, ki = ["title"], xi = {
  key: 1,
  class: "kanban-card-badges"
}, Si = ["title"], $i = ["title"], Mi = { key: 0 }, Ci = ["title", "aria-label"], Ii = ["tabindex", "aria-label", "aria-describedby", "disabled"], bn = /* @__PURE__ */ je({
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
    const a = e, n = t, o = J(() => Ot(a.item)), i = J(() => Kn(a.placements, a.item.type).visible), u = J(() => typeof a.item.values.priority == "string" ? a.item.values.priority : void 0), c = J(() => Jt(a.item.values.assignee)), f = J(() => {
      const m = a.item.values.labels;
      return Array.isArray(m) ? m.filter((s) => typeof s == "string") : [];
    });
    return (m, s) => (v(), T("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: s[6] || (s[6] = (g) => n("prefetch")),
      onPointerleave: s[7] || (s[7] = (g) => n("cancelPrefetch"))
    }, [
      ee("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + o.value,
        title: o.value,
        onFocus: s[0] || (s[0] = (g) => {
          n("focus"), n("prefetch");
        }),
        onBlur: s[1] || (s[1] = (g) => n("cancelPrefetch")),
        onClick: s[2] || (s[2] = (g) => n("open"))
      }, [
        ee("span", yi, ve(o.value), 1)
      ], 40, gi),
      ee("div", wi, [
        U(pi, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        ee("span", {
          class: "kanban-card-key",
          title: e.item.key
        }, ve(e.item.key), 9, ki),
        u.value ? (v(), G(mi, {
          key: 0,
          priority: u.value,
          label: e.context.priorityLabels[u.value]
        }, null, 8, ["priority", "label"])) : K("", !0),
        i.value.length || f.value.length || e.parent ? (v(), T("div", xi, [
          e.parent ? (v(), T("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(Ot)(e.parent)
          }, [
            ee("span", null, ve(e.parent.key), 1)
          ], 8, Si)) : f.value.length ? (v(), T("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + f.value.join(", ")
          }, [
            ee("span", null, ve(f.value[0]), 1),
            f.value.length > 1 ? (v(), T("b", Mi, "+" + ve(f.value.length - 1), 1)) : K("", !0)
          ], 8, $i)) : K("", !0),
          (v(!0), T(Re, null, De(i.value, (g) => (v(), G(Et, {
            key: g.id,
            placement: g,
            input: { item: r(Jn)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : K("", !0),
        typeof e.item.values.story_points == "number" ? (v(), T("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, ve(e.item.values.story_points), 9, Ci)) : K("", !0),
        c.value ? (v(), G(ci, {
          key: 3,
          id: c.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : K("", !0)
      ]),
      e.writable ? (v(), T("button", {
        key: 0,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-card-menu",
        tabindex: e.tabIndex,
        "aria-label": "Move " + e.item.key,
        "aria-describedby": e.moveHelp,
        "aria-haspopup": "menu",
        disabled: e.pending,
        title: "Drag to move, or click for move options",
        onPointerdown: s[3] || (s[3] = (g) => n("pointer", g)),
        onKeydown: s[4] || (s[4] = (g) => n("pickup", g)),
        onClick: s[5] || (s[5] = (g) => n("menu", g))
      }, [
        U(r(ct), { name: "tabler:grip-vertical" })
      ], 40, Ii)) : K("", !0)
    ], 40, hi));
  }
}), Xn = 8;
function Ti(e, t, a, n, o) {
  const i = Math.max(0, Math.floor(e / a) - 1), u = Math.min(n, i + Xn, Math.ceil((e + t) / a) + 1);
  return Array.from({ length: Math.max(0, u - i) }, (f, m) => m + i);
}
function pn(e, t) {
  let a = 0;
  return { tops: e.map((o) => {
    const i = a;
    return a += o + t, i;
  }), heights: e, size: a };
}
function nn(e, t) {
  let a = 0, n = e.tops.length;
  for (; a < n; ) {
    const o = a + n >> 1;
    t(o) ? n = o : a = o + 1;
  }
  return a;
}
function Pt(e, t) {
  return nn(t, (a) => t.tops[a] + t.heights[a] > e);
}
function qi(e, t) {
  return nn(t, (a) => t.tops[a] + t.heights[a] / 2 > e);
}
function Ri(e, t, a) {
  const n = a.tops.length, o = Math.max(0, Pt(e, a) - 1), i = Math.min(n, nn(a, (u) => a.tops[u] >= e + t) + 1);
  return Array.from({ length: Math.max(0, i - o) }, (u, c) => c + o);
}
function Pi(e, t, a, n, o, i = "after") {
  if (e === o) return;
  const u = n.filter((g) => g !== e), c = o === void 0 ? -1 : u.indexOf(o);
  if (o !== void 0 && c < 0) return;
  const f = c < 0 ? u.length : c + (i === "after" ? 1 : 0), m = u[f], s = u[f - 1];
  if (!(t === a && (n.indexOf(e) === f || !m && !s)))
    return { item: e, source: t, target: a, ...s ? { after: s } : {}, ...m ? { before: m } : {} };
}
const st = (e, t, a) => Math.max(t, Math.min(a, e)), St = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", Nt = (e) => ({ x: e.clientX, y: e.clientY });
function hn(e, t, a) {
  const n = Math.min(48, (a - t) / 3);
  return e < t + n ? -Math.round(18 * st((t + n - e) / n, 0, 1)) : e > a - n ? Math.round(18 * st((e - a + n) / n, 0, 1)) : 0;
}
function _i(e) {
  const t = re(), a = W(), n = re(), o = re(), i = W(!1), u = W(""), c = W(!1);
  let f, m = 0, s, g, C, X, V = !1;
  const B = (d) => e.columns().find((b) => b.id === d), R = (d) => e.columns().findIndex((b) => b.id === d), x = (d) => e.columnElement(R(d))?.querySelector(".kanban-column-body");
  function E(d) {
    C = d, a.value ? a.value.style.transform = St(d) : o.value && (o.value = { ...o.value, transform: St(d) });
  }
  function ue(d) {
    C = { x: d.left, y: d.top }, o.value = { width: d.width + "px", height: d.height + "px", transform: St(C) };
  }
  function te(d) {
    const b = t.value;
    !b || b.target.column === d.column && b.target.row === d.row || (t.value = { ...b, target: d }, b.target.column !== d.column && e.hold([.../* @__PURE__ */ new Set([b.source.column, d.column])]), u.value = B(d.column)?.title + ", position " + (d.row + 1) + ".");
  }
  function ce(d, b, $, A) {
    t.value = { item: d, source: b, target: b, keyboard: A }, n.value = d, ue($), e.hold([b.column]), u.value = "Picked up " + d.key + ". " + B(b.column)?.title + ", position " + (b.row + 1) + ".", A && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function oe(d, b, $) {
    if (d.button !== 0 || !d.isPrimary || f || t.value || c.value || !e.canMove($.id)) return;
    const A = d.currentTarget.closest("[data-card-id]");
    if (!A) return;
    const j = Nt(d);
    f = {
      id: d.pointerId,
      source: b,
      item: $,
      rect: A.getBoundingClientRect(),
      start: j,
      point: j,
      overBoard: !0,
      rtl: getComputedStyle(A).direction === "rtl"
    };
  }
  function be(d) {
    const b = f;
    if (!(!b || d.pointerId !== b.id)) {
      if (b.point = Nt(d), !t.value) {
        if (Math.hypot(b.point.x - b.start.x, b.point.y - b.start.y) < 5) return;
        e.viewport.value?.setPointerCapture(b.id), ce(b.item, b.source, b.rect, !1);
      }
      m || (m = requestAnimationFrame(me));
    }
  }
  function We(d, b) {
    const $ = e.viewport.value;
    if (!$) return;
    const { x: A, y: j } = d.point, N = $.getBoundingClientRect();
    if (d.overBoard = A >= N.left && A <= N.right && j >= N.top && j <= N.bottom, !d.overBoard) return;
    const Y = $.scrollLeft, de = d.rtl ? N.right - A - Y : A - N.left + Y, ke = st(Math.floor(de / e.columnStride()), 0, e.columns().length - 1), xe = e.columns()[ke], fe = e.columnElement(ke)?.querySelector(".kanban-column-body");
    if (!xe || !fe) return;
    const he = fe.getBoundingClientRect(), ye = fe.scrollTop, Se = j - he.top - e.rowGap() + ye, Be = e.rows(xe.id), Ie = b.target.column === xe.id ? b.target.row : Be.tops.length, S = qi(Se, Be);
    te({ column: xe.id, row: S > Ie ? S - 1 : S });
    const k = hn(A, N.left, N.right), O = hn(j, he.top, N.bottom), D = k ? $.scrollWidth - $.clientWidth : 0, Te = k ? st(Y + k, d.rtl ? -D : 0, d.rtl ? 0 : D) : Y, qe = O ? st(ye + O, 0, fe.scrollHeight - fe.clientHeight) : ye;
    return { viewport: $, scroll: fe, oldX: Y, oldY: ye, nextX: Te, nextY: qe };
  }
  function me() {
    m = 0;
    const d = f, b = t.value;
    if (!d || !b) return;
    const $ = We(d, b);
    if (Fe(d), !$) return;
    const { oldX: A, oldY: j, nextX: N, nextY: Y } = $;
    A !== N && ($.viewport.scrollLeft = N), j !== Y && ($.scroll.scrollTop = Y), (A !== N || j !== Y) && (m = requestAnimationFrame(me));
  }
  function Fe(d) {
    E({
      x: d.rect.left + d.point.x - d.start.x,
      y: d.rect.top + d.point.y - d.start.y
    });
  }
  function Me() {
    f && e.viewport.value?.hasPointerCapture(f.id) && e.viewport.value.releasePointerCapture(f.id), f = void 0, cancelAnimationFrame(m), m = 0;
  }
  function $e(d) {
    const b = f;
    if (!b || d.pointerId !== b.id) return;
    const $ = t.value;
    $ && d.type === "pointerup" && (b.point = Nt(d), We(b, $), Fe(b)), Me(), $ && (d.type === "pointerup" && b.overBoard ? Ue() : L());
  }
  function pe(d) {
    const b = x(d.column);
    if (!b) return;
    const $ = b.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!$) return;
    const A = e.rows(d.column), j = $.top + (A.tops[d.row] ?? A.size), N = b.getBoundingClientRect(), Y = e.viewport.value?.getBoundingClientRect();
    if (!(!Y || j + (A.heights[d.row] ?? 0) < N.top || j > N.bottom || $.right < Y.left || $.left > Y.right))
      return { x: $.left, y: j };
  }
  async function Pe(d) {
    const b = a.value;
    if (!b || s?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const $ = d ? { transform: St(d) } : { opacity: 0 };
    g?.cancel(), g = b.animate([{ transform: St(C) }, $], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await g.finished.catch(() => {
    }), d && E(d), g?.cancel();
  }
  function ae(d, b, $) {
    const j = $.items.filter((N) => N.id !== d.item.id)[d.target.row];
    return Pi(
      d.item.id,
      b.state,
      $.state,
      $.items.map((N) => N.id),
      j?.id,
      j ? "before" : "after"
    );
  }
  function Ce() {
    o.value = void 0, n.value = void 0, i.value = !1;
  }
  async function L(d = !0) {
    const b = t.value;
    if (!b || c.value) return;
    Me(), c.value = !0, t.value = void 0, e.hold([]), await Ze(), await Pe(pe(b.source)), Ce(), u.value = "Move cancelled.", c.value = !1;
    const $ = B(b.source.column);
    d && b.keyboard && $ && await e.focus(b.item.id, $.state);
  }
  function ge() {
    const d = t.value;
    if (!X || !d) return;
    const b = B(d.source.column), $ = B(d.target.column);
    (!b || !$ || (X.sequence === void 0 ? b !== X.source && $ !== X.target : (b.asOf ?? -1) >= X.sequence && ($.asOf ?? -1) >= X.sequence)) && (t.value = void 0, X = void 0, c.value = !1);
  }
  ie(e.columns, ge);
  async function Ue() {
    const d = t.value;
    if (!d || c.value) return;
    const b = B(d.source.column), $ = B(d.target.column), A = b && $ && ae(d, b, $);
    if (!b || !$ || !A || !e.canMove(d.item.id)) {
      await L();
      return;
    }
    c.value = !0;
    const j = pe(d.target);
    t.value = { ...d, placed: !0 }, e.hold([]);
    const N = e.move(A);
    await Ze(), await Pe(j), i.value = !0;
    const Y = await N;
    if (!V) {
      if (Y.status === "applied") {
        Ce(), u.value = "Moved " + d.item.key + " to " + $.title + ".", X = { sequence: Y.sequence, source: b, target: $ }, ge(), d.keyboard && await e.focus(d.item.id, $.state);
        return;
      }
      i.value = !1, t.value = void 0, await Ze(), await Pe(pe(d.source)), Ce(), u.value = Y.status === "fields" ? "Complete the required fields to move " + d.item.key + "." : "Move refused. " + d.item.key + " returned to " + b.title + ".", c.value = !1, d.keyboard && Y.status !== "fields" && await e.focus(d.item.id, b.state);
    }
  }
  function He(d, b, $) {
    if (d.key !== " " || t.value || c.value || !e.canMove($.id)) return;
    const A = d.currentTarget.closest("[data-card-id]");
    A && (d.preventDefault(), d.stopPropagation(), ce($, b, A.getBoundingClientRect(), !0));
  }
  async function y(d) {
    const b = t.value;
    if (!b?.keyboard || b.placed || c.value) return;
    const { key: $ } = d;
    if ($ === "Tab") {
      L(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes($)) return;
    if (d.preventDefault(), $ === " " || $ === "Enter") {
      await Ue();
      return;
    }
    const A = $ === "ArrowLeft" || $ === "ArrowRight", j = $ === "ArrowLeft" || $ === "ArrowUp" ? -1 : 1, N = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", Y = R(b.target.column), de = e.columns()[st(Y + (A ? j * (N ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!de) return;
    const ke = st(b.target.row + (A ? 0 : j), 0, de.items.length - +(de.id === b.source.column));
    te({ column: de.id, row: ke }), await e.reveal(de.id, ke);
    const xe = pe({ column: de.id, row: ke });
    xe && t.value?.target.column === de.id && t.value.target.row === ke && E(xe);
  }
  function q(d) {
    d.key !== "Escape" || !t.value || c.value || (d.preventDefault(), d.stopPropagation(), L());
  }
  function F() {
    t.value && !c.value ? L(!1) : f && Me();
  }
  return ie([e.viewport, e.active], ([d, b], $, A) => {
    const j = d?.ownerDocument.defaultView;
    !b || !j || (s = j, j.addEventListener("pointermove", be, { passive: !0 }), j.addEventListener("pointerup", $e), j.addEventListener("pointercancel", $e), j.addEventListener("keydown", q, !0), j.addEventListener("blur", F), A(() => {
      j.removeEventListener("pointermove", be), j.removeEventListener("pointerup", $e), j.removeEventListener("pointercancel", $e), j.removeEventListener("keydown", q, !0), j.removeEventListener("blur", F), Me(), t.value && !c.value && L(!1);
    }));
  }, { flush: "post" }), dt(() => {
    V = !0, Me(), g?.cancel(), e.hold([]);
  }), { pick: t, moving: c, lift: a, liftItem: n, liftBox: o, landing: i, announcement: u, begin: oe, pickup: He, keyboard: y, finish: Ue, start: ce, setTarget: te };
}
const Ai = {
  key: 0,
  class: "kanban-window-tools"
}, Bi = {
  key: 1,
  class: "kanban-status-nav",
  "aria-label": "Jump to status"
}, Oi = ["data-moving", "data-compact"], Ei = { class: "kanban-column-head" }, Li = ["data-status-tone"], Fi = ["title"], zi = ["aria-label"], Vi = ["onScrollPassive"], ji = ["onKeydown"], Ni = {
  key: 1,
  class: "kanban-drop-slot",
  "aria-hidden": "true"
}, Wi = {
  key: 0,
  class: "kanban-column-footer"
}, Di = {
  key: 0,
  role: "alert"
}, Ui = {
  key: 1,
  class: "kanban-column-empty"
}, Ki = {
  key: 2,
  class: "kanban-column-empty"
}, Hi = ["id"], Ji = {
  class: "kanban-visually-hidden",
  role: "status"
}, gn = 2, Gi = 18, Yi = 44, Xi = 7, Zi = /* @__PURE__ */ je({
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
    const n = e, o = a, i = W(), u = W(), c = re([]), f = W(0), m = W(0), s = W(0), g = W(), C = re(/* @__PURE__ */ new Map()), X = Lt(), V = W(0), B = W(0), R = J(() => f.value <= 520), x = W(0);
    ie(f, (l) => {
      (!n.frozen || !x.value) && (x.value = l);
    }, { immediate: !0 });
    const E = J(() => Math.max(
      (R.value ? 260 : 216) + V.value,
      (x.value + V.value) / Math.min(5, n.columns.length || 1)
    )), ue = J(() => Math.max(f.value, E.value * n.columns.length - V.value)), te = J(() => {
      const l = n.openIssueState;
      if (!l) return -1;
      const p = typeof l == "string" ? [l] : Object.values(l);
      return n.columns.findIndex((h) => p.includes(h.state));
    });
    ie([te, f, E], ([l]) => {
      l >= 0 && f.value && ft(l);
    }, { flush: "post" });
    const ce = _i({
      viewport: i,
      active: () => n.active,
      columns: () => n.columns,
      columnElement: Ve,
      columnStride: () => E.value,
      rowGap: () => B.value,
      rows: (l) => ae(n.columns.find((p) => p.id === l)).rows,
      canMove: S,
      hold: (l) => o("hold", l),
      move: (l) => n.move(l),
      reveal: et,
      focus: (l, p) => Ye(l, p, !0)
    }), { pick: oe, moving: be, lift: We, liftItem: me, liftBox: Fe, landing: Me, announcement: $e } = ce, pe = re(/* @__PURE__ */ new Map());
    function Pe(l) {
      const p = pe.value.get(l.id);
      if (p) return p;
      const h = E.value - V.value - 4 * B.value - 26, P = n.compact || Ot(l).length * Xi <= h ? 1 : 2;
      return Yi + P * Gi;
    }
    function ae(l) {
      const p = pn(l.items.map(Pe), B.value), h = oe.value, P = h?.source.column === l.id, I = h?.target.column === l.id;
      let _ = -1;
      if (h && (P || I && h.placed)) {
        const se = h.source.row;
        _ = l.items[se]?.id === h.item.id ? se : l.items.findIndex((w) => w.id === h.item.id);
      }
      if (!h || _ < 0 && !I) return { base: p, rows: p, remove: _, insertion: -1 };
      const H = p.heights.filter((se, w) => w !== _), Q = I ? Math.min(h.target.row, H.length) : -1;
      return Q >= 0 && H.splice(Q, 0, Pe(h.item)), { base: p, rows: pn(H, B.value), remove: _, insertion: Q };
    }
    const Ce = /* @__PURE__ */ new Map();
    let L;
    const ge = {
      mounted(l, { value: p }) {
        p && (Ce.set(l, p), L?.observe(l));
      },
      beforeUnmount(l) {
        Ce.delete(l), L?.unobserve(l);
      }
    };
    function Ue(l) {
      let p;
      for (const { target: h, borderBoxSize: P } of l) {
        const I = Ce.get(h), _ = P[0]?.blockSize;
        !I || !_ || pe.value.get(I) === _ || (p ??= new Map(pe.value), p.set(I, _));
      }
      p && He(() => {
        pe.value = p;
      });
    }
    async function He(l) {
      const p = q.value.flatMap((I) => {
        const _ = n.columns[I], H = he.get(_.id) ?? C.value.get(_.id) ?? 0;
        if (!H) return [];
        const { base: Q } = ae(_), se = Pt(H, Q);
        return se < Q.tops.length ? [{ id: _.id, item: _.items[se].id, within: H - Q.tops[se] }] : [];
      });
      l();
      const h = new Map(C.value);
      let P = !1;
      for (const { id: I, item: _, within: H } of p) {
        const Q = n.columns.find((M) => M.id === I), se = Q?.items.findIndex((M) => M.id === _) ?? -1;
        if (!Q || se < 0) continue;
        const w = ae(Q).base.tops[se] + H;
        w !== (he.get(I) ?? C.value.get(I)) && (he.delete(I), h.set(I, w), P = !0);
      }
      P && await ye(h);
    }
    const y = J((l) => {
      if (!f.value || !m.value) return [];
      const p = Ti(s.value, f.value, E.value, n.columns.length), h = oe.value ? [oe.value.source.column, oe.value.target.column].map((P) => n.columns.findIndex((I) => I.id === P)) : [];
      for (const P of new Set(h))
        if (!(P < 0 || p.includes(P))) {
          if (p.length === Xn) {
            const I = p.find((_) => _ * E.value < s.value - E.value && !h.includes(_)) ?? [...p].reverse().find((_) => !h.includes(_));
            I !== void 0 && p.splice(p.indexOf(I), 1);
          }
          p.push(P);
        }
      return h.length && p.sort((P, I) => P - I), l?.length === p.length && p.every((P, I) => P === l[I]) ? l : p;
    }), q = re([]);
    let F = 0;
    function d() {
      F = 0;
      const l = y.value, p = q.value.filter((_) => l.includes(_)), h = l.filter((_) => !p.includes(_)), P = (_) => _ * E.value < s.value + f.value && (_ + 1) * E.value > s.value, I = [...h.filter(P), ...h.filter((_) => !P(_))].slice(0, gn);
      q.value = [...p, ...I].sort((_, H) => _ - H), h.length > I.length && (F = requestAnimationFrame(d));
    }
    ie(y, (l) => {
      cancelAnimationFrame(F), F = 0, l.filter((h) => !q.value.includes(h)).length <= gn || !q.value.length || oe.value ? q.value = l : d();
    }, { immediate: !0 });
    const b = J(() => s.value === 0 ? n.columns[0]?.id : s.value >= ue.value - f.value - 1 ? n.columns.at(-1)?.id : n.columns[Math.round(s.value / E.value)]?.id), $ = J(() => n.columns.map((l) => ({ id: l.id, title: l.title + " (" + l.count + ")" }))), A = J(() => new Map(n.columns.flatMap((l) => l.items.map((p) => [p.id, p]))));
    function j(l) {
      return l.parent ? A.value.get(l.parent) : void 0;
    }
    const N = J(() => Object.fromEntries(n.context.statuses.map((l) => [l.id, Vn(l)]))), Y = J(() => q.value.find((l) => n.columns[l].items.length > 0));
    let de, ke = 0, xe = 0, fe;
    const he = /* @__PURE__ */ new Map();
    ie(() => q.value.map((l) => n.columns[l].id).join("\0"), () => {
      o("visible", q.value.map((l) => n.columns[l].id));
    }, { immediate: !0 }), ie(() => n.columns, async (l, p) => {
      const h = new Map(C.value);
      for (const P of q.value) {
        const I = l[P], _ = p.find((Z) => Z.id === I.id), H = Ve(P)?.querySelector(".kanban-column-body");
        if (!_ || !H || _ === I || !H.scrollTop || oe.value?.source.column === I.id || oe.value?.target.column === I.id) continue;
        const Q = ae(_).base, se = Pt(H.scrollTop, Q), w = _.items[se], M = w ? I.items.findIndex((Z) => Z.id === w.id) : -1;
        if (M < 0) continue;
        const z = H.scrollTop + ae(I).base.tops[M] - Q.tops[se];
        z !== H.scrollTop && h.set(I.id, z);
      }
      [...h].every(([P, I]) => C.value.get(P) === I) || await ye(h);
    }), ie([E, () => n.compact], () => He(() => {
      pe.value = /* @__PURE__ */ new Map();
      for (const l of Ce.keys())
        L?.unobserve(l), L?.observe(l);
    })), ra(() => {
      const l = i.value;
      if (!l) return;
      const p = () => {
        const h = getComputedStyle(l);
        B.value = parseFloat(h.rowGap) || 0, V.value = parseFloat(h.columnGap) || 0, f.value = l.clientWidth, m.value = l.clientHeight;
      };
      p(), L = new ResizeObserver(Ue);
      for (const h of Ce.keys()) L.observe(h);
      de = new ResizeObserver(([h]) => {
        !h || h.contentRect.width <= 0 || p();
      }), de.observe(l);
    }), ie(() => n.active, (l) => {
      l || (cancelAnimationFrame(xe), xe = 0, he.clear(), fe = void 0, ke++, u.value?.hide());
    }), dt(() => {
      de?.disconnect(), L?.disconnect(), cancelAnimationFrame(xe), cancelAnimationFrame(F), ke++;
    });
    async function ye(l) {
      C.value = l, await Ze();
      for (const p of q.value) {
        const h = Ve(p)?.querySelector(".kanban-column-body");
        h && (h.scrollTop = l.get(n.columns[p].id) ?? 0);
      }
    }
    const Se = J((l) => {
      const p = q.value.map(h);
      return l?.length === p.length && p.every((P, I) => P === l[I]) ? l : p;
      function h(P) {
        const I = n.columns[P], _ = oe.value, H = _?.source.column === I.id, Q = _?.target.column === I.id, { base: se, rows: w, remove: M, insertion: z } = ae(I), Z = w.tops.length, Ae = Ri(C.value.get(I.id) ?? 0, Math.max(0, m.value - 40), w), le = H || Q ? _ : void 0, Xe = _?.placed ? Number(Q && M < 0) - Number(H && !Q && M >= 0) : 0, yt = I.count + Xe, Oe = Ae.map((Ke) => {
          const It = w.tops[Ke];
          if (Ke === z) return { row: Ke, top: It, shift: 0, item: _?.placed ? _.item : void 0 };
          const it = Ke - +(z >= 0 && Ke > z), zt = it + +(M >= 0 && it >= M);
          return { row: Ke, top: se.tops[zt], shift: It - se.tops[zt], item: I.items[zt] };
        }), Ee = l?.find((Ke) => Ke.index === P);
        return Ee && Ee.size === w.size && Ee.preview === le && Ee.rows.length === Oe.length && Oe.every((Ke, It) => {
          const it = Ee.rows[It];
          return it.row === Ke.row && it.item === Ke.item && it.top === Ke.top && it.shift === Ke.shift;
        }) ? Ee.column === I ? Ee : { ...Ee, column: I, count: yt } : { column: I, index: P, rows: Oe, window: Ae, size: w.size, slots: Z, count: yt, target: Q && !_?.placed, preview: le };
      }
    });
    function Be(l, p) {
      return g.value ? p.some(({ item: h }) => h?.id === g.value) ? g.value : "" : l === Y.value ? "first" : "";
    }
    function Ie(l, p, h) {
      return g.value === l.id || !g.value && p === Y.value && h === 0 ? 0 : -1;
    }
    function S(l) {
      return n.writable && !n.pendingIds.has(l);
    }
    function k() {
      return i.value && getComputedStyle(i.value).direction === "rtl";
    }
    function O(l, p) {
      he.set(l, p.currentTarget.scrollTop), Te();
    }
    function D(l) {
      fe = Math.abs(l.currentTarget.scrollLeft), Te();
    }
    function Te() {
      xe || (xe = requestAnimationFrame(() => {
        if (xe = 0, fe !== void 0 && (s.value = fe, fe = void 0), he.size) {
          C.value = new Map([...C.value, ...he]);
          for (const [l, p] of he) {
            const h = n.columns.find((P) => P.id === l);
            h && o("window", l, Pt(p, ae(h).rows));
          }
          he.clear();
        }
      }));
    }
    const qe = {
      mounted(l, { value: p }) {
        const h = C.value.get(p);
        h && (l.scrollTop = h);
      }
    };
    async function Je(l) {
      const p = i.value;
      l < 0 || !p || (s.value = Math.min(l * E.value, p.scrollWidth - p.clientWidth), await Ze(), p.scrollLeft = k() ? -s.value : s.value);
    }
    function Ne(l) {
      return Je(n.columns.findIndex((p) => p.id === l));
    }
    function Ve(l) {
      return i.value?.querySelector('[data-column-index="' + l + '"]');
    }
    function ft(l) {
      const p = l * E.value, h = Math.abs(i.value?.scrollLeft ?? 0);
      if (p < h || p + E.value - V.value > h + f.value) return Je(l);
    }
    async function et(l, p) {
      const h = n.columns.findIndex((Q) => Q.id === l);
      await ft(h), await Ze();
      const P = Ve(h)?.querySelector(".kanban-column-body");
      if (!P || p < 0) return;
      const I = ae(n.columns[h]).rows, _ = I.tops[p] ?? I.size, H = _ + (I.heights[p] ?? 0) + 2 * B.value;
      _ < P.scrollTop ? P.scrollTop = _ : H > P.scrollTop + P.clientHeight && (P.scrollTop = H - P.clientHeight), C.value = new Map(C.value).set(l, P.scrollTop), await Ze();
    }
    async function Ye(l, p, h = !1) {
      const P = oe.value, I = P?.placed && P.item.id === l ? n.columns.find((w) => w.id === P.target.column) : n.columns.find((w) => w.items.some((M) => M.id === l)) ?? n.columns.find((w) => w.state === p);
      if (!I) {
        i.value?.focus();
        return;
      }
      const _ = P?.placed && P.item.id === l ? P.target.row : I.items.findIndex((w) => w.id === l);
      await et(I.id, _);
      const H = Ve(n.columns.indexOf(I)), Q = '[data-card-id="' + CSS.escape(l) + '"] ' + (h ? ".kanban-card-menu" : ".kanban-card-title"), se = H?.querySelector(Q);
      if (!se) {
        H?.focus({ preventScroll: !0 });
        return;
      }
      g.value = l, se.focus({ preventScroll: !0 });
    }
    t({ restore: Ye });
    function gt(l, p, h) {
      if (!(l.target instanceof HTMLElement) || !l.target.classList.contains("kanban-card-title")) return;
      let P = p, I = h;
      if (l.key === "ArrowDown") I++;
      else if (l.key === "ArrowUp") I--;
      else if (l.key === "ArrowRight") P += k() ? -1 : 1;
      else if (l.key === "ArrowLeft") P += k() ? 1 : -1;
      else return;
      const _ = n.columns[P], H = _?.items[Math.min(I, _.items.length - 1)];
      !_ || !H || (l.preventDefault(), Ye(H.id, _.state));
    }
    async function at(l, p, h, P, I) {
      if (oe.value || be.value || !S(h)) return;
      const _ = n.columns.findIndex((Z) => Z.id === p), H = n.columns[_], Q = n.columns.find((Z) => Z.id === P);
      if (!H || !Q) return;
      const se = H.items.findIndex((Z) => Z.id === h), w = H.items[se], M = Ve(_)?.querySelector('[data-card-id="' + CSS.escape(h) + '"]');
      if (!M || !w) return;
      const z = I ? Math.max(0, Math.min(se + I, H.items.length - 1)) : Q.items.length;
      ce.start(w, { column: H.id, row: se }, M.getBoundingClientRect(), l.detail === 0), ce.setTarget({ column: Q.id, row: z }), await et(Q.id, z), await ce.finish();
    }
    async function we(l, p, h, P) {
      const I = ++ke, _ = p.items.length, H = [
        { label: "Move up", disabled: P === 0, command: () => at(l, p.id, h.id, p.id, -1) },
        { label: "Move down", disabled: P === _ - 1, command: () => at(l, p.id, h.id, p.id, 1) }
      ];
      c.value = [...H, { label: "Checking eligible statuses…", disabled: !0 }], u.value?.toggle(l);
      try {
        const Q = await n.destinations(h);
        if (I !== ke) return;
        c.value = [...H, ...Q.map((se) => ({
          label: n.context.statusLabels[se] ?? se,
          command: () => {
            const w = n.columns.find((M) => M.state === se);
            w && at(l, p.id, h.id, w.id);
          }
        }))];
      } catch (Q) {
        I === ke && (c.value = [...H, { label: nt(Q).message, disabled: !0 }]);
      }
    }
    function ne(l) {
      const p = n.paging.get(l.id);
      return p === void 0 || p === !0 ? void 0 : nt(p).message;
    }
    return (l, p) => (v(), T(Re, null, [
      (v(), G(Qt, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && e.columns.length > 5 ? (v(), T("div", Ai, [
          U(r(Ft), {
            "model-value": b.value,
            options: $.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": Ne
          }, null, 8, ["model-value", "options"])
        ])) : e.active && R.value && e.columns.length > 1 ? (v(), T("nav", Bi, [
          (v(!0), T(Re, null, De(e.columns, (h) => (v(), G(r(Le), {
            key: h.id,
            label: h.title,
            "aria-current": b.value === h.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: "secondary",
            onClick: (P) => Ne(h.id)
          }, null, 8, ["label", "aria-current", "onClick"]))), 128))
        ])) : K("", !0)
      ], 8, ["to", "disabled"])),
      ee("section", {
        ref_key: "viewport",
        ref: i,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(oe) || r(be) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: D,
        onKeydown: p[4] || (p[4] = //@ts-ignore
        (...h) => r(ce).keyboard && r(ce).keyboard(...h))
      }, [
        ee("div", {
          class: "kanban-board-track",
          style: wt({ width: ue.value + "px" })
        }, [
          (v(!0), T(Re, null, De(Se.value, ({ column: h, index: P, rows: I, size: _, slots: H, count: Q, target: se }, w, M, z) => {
            const Z = [
              h,
              P,
              I,
              _,
              H,
              Q,
              se,
              E.value,
              e.unused,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              Be(P, I),
              ...I.map(({ item: le }) => le && e.person(le)),
              ...I.map(({ item: le }) => le && j(le))
            ];
            if (z && z.el && z.key === h.id && la(z, Z)) return z;
            const Ae = (v(), T("section", {
              key: h.id,
              class: "kanban-column kx-focus-outline",
              style: wt({ width: E.value - V.value + "px", insetInlineStart: P * E.value + "px" }),
              "data-state": h.state,
              "data-column-index": P,
              "data-drop-target": se || void 0,
              "aria-label": h.title,
              tabindex: "-1"
            }, [
              ee("header", Ei, [
                ee("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": N.value[h.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Li),
                ee("h2", {
                  title: h.title
                }, ve(h.title), 9, Fi),
                ee("span", {
                  class: "kanban-column-count",
                  "aria-label": Q + " issues"
                }, ve(Q), 9, zi)
              ]),
              pt((v(), T("div", {
                class: "kanban-column-body",
                onScrollPassive: (le) => O(h.id, le)
              }, [
                ee("div", {
                  class: "kanban-row-track",
                  style: wt({ height: _ + "px" })
                }, [
                  (v(!0), T(Re, null, De(I, ({ row: le, top: Xe, shift: yt, item: Oe }) => pt((v(), T("div", {
                    key: Oe?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: wt({
                      insetBlockStart: Xe + "px",
                      height: Oe || !r(Fe) ? void 0 : r(Fe).height,
                      transform: yt ? "translateY(" + yt + "px)" : void 0
                    }),
                    onKeydown: (Ee) => Oe && gt(Ee, P, le)
                  }, [
                    Oe ? (v(), G(bn, {
                      key: 0,
                      item: Oe,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(Oe.id),
                      person: e.person(Oe),
                      parent: j(Oe),
                      "move-help": r(X),
                      "tab-index": Ie(Oe, P, le),
                      onOpen: (Ee) => o("open", Oe),
                      onFocus: (Ee) => g.value = Oe.id,
                      onPrefetch: (Ee) => o("prefetch", Oe.id),
                      onCancelPrefetch: p[0] || (p[0] = (Ee) => o("cancelPrefetch")),
                      onMenu: (Ee) => we(Ee, h, Oe, le),
                      onPickup: (Ee) => r(ce).pickup(Ee, { column: h.id, row: le }, Oe),
                      onPointer: (Ee) => r(ce).begin(Ee, { column: h.id, row: le }, Oe)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (v(), T("div", Ni))
                  ], 44, ji)), [
                    [ge, Oe?.id]
                  ])), 128))
                ], 4),
                h.after ? (v(), T("div", Wi, [
                  ne(h) ? (v(), T("p", Di, ve(ne(h)), 1)) : K("", !0),
                  U(r(Le), {
                    label: ne(h) ? "Retry" : "Load more issues",
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(h.id) === !0,
                    onClick: (le) => o("more", h)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : e.unused && e.writable && !P ? (v(), T("div", Ui, [
                  U(r(Le), {
                    label: "Create the first issue",
                    text: "",
                    size: "small",
                    onClick: p[1] || (p[1] = (le) => o("create"))
                  }, {
                    icon: _e(({ class: le }) => [
                      U(r(ze), {
                        icon: "tabler:plus",
                        class: Qe(le),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  })
                ])) : H ? K("", !0) : (v(), T("p", Ki, [
                  U(r(ze), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  p[5] || (p[5] = lt(" No issues", -1))
                ]))
              ], 40, Vi)), [
                [qe, h.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return Ae.memo = Z, Ae;
          }, p, 2), 128))
        ], 4)
      ], 40, Oi),
      r(Fe) && r(me) ? pt((v(), T("div", {
        key: 0,
        ref_key: "lift",
        ref: We,
        class: "kanban-drag-lift",
        style: wt(r(Fe)),
        inert: "",
        "aria-hidden": "true"
      }, [
        U(bn, {
          item: r(me),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(me)),
          parent: j(r(me)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [Rt, !r(Me)]
      ]) : K("", !0),
      ee("span", {
        id: r(X),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, Hi),
      ee("span", Ji, ve(r($e)), 1),
      U(r(fa), {
        ref_key: "menu",
        ref: u,
        model: c.value,
        popup: ""
      }, null, 8, ["model"])
    ], 64));
  }
});
function yn(e, t, a = []) {
  const { item: n, access: o, transitions: i, field_edit: u } = e;
  if (!o.write || n.id !== t.item || n.state !== t.source) return;
  const c = t.before || t.after ? [{
    op: "rank",
    item: n.id,
    ...t.before ? { before: t.before } : {},
    ...t.after ? { after: t.after } : {}
  }] : [];
  if (t.source === t.target)
    return c.length ? (c[0].expect_version = n.version, { operations: c, required: [] }) : void 0;
  const f = i?.find((s) => !s.region && s.to === t.target);
  if (!f) return;
  const m = [.../* @__PURE__ */ new Set([...f.require ?? [], ...a])].filter((s) => n.values[s] == null);
  if (!m.some((s) => u?.[s] !== "editable"))
    return {
      operations: [{ op: "transition", item: n.id, transition: f.id, expect_version: n.version }, ...c],
      required: m
    };
}
const Qi = { class: "kanban-filter-fields" }, eo = ["for"], to = {
  key: 0,
  class: "kanban-filter-chips",
  role: "group",
  "aria-label": "Active filters"
}, no = /* @__PURE__ */ je({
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
    const a = e, n = t, o = W(), i = W(), u = W(!1), c = Lt(), f = J(() => {
      const B = a.context.fields.filter(Ka), R = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((x) => ({ id: x.id, label: x.title })) },
        { id: "state", title: "Status", options: a.context.statuses.map((x) => ({ id: x.id, label: x.name })) },
        ...B.filter((x) => x.code === "priority" && x.options?.length).map((x) => ({ id: x.code, title: x.title ?? x.code, options: x.options ?? [] }))
      ];
      for (const x of a.placements) {
        if (x.slot !== "filter" || x.tag || !x.target.startsWith("field:")) continue;
        const E = x.target.slice(6);
        if (R.some((te) => te.id === E)) continue;
        const ue = a.context.fields.find((te) => te.code === E)?.options;
        ue?.length && R.push({ id: E, title: x.title, options: ue });
      }
      return R;
    }), m = J(() => a.placements.filter((B) => B.slot === "filter" && B.tag));
    function s(B, R) {
      const x = a.selection.filter((E) => E.id !== B);
      R && x.push(R), n("apply", x);
    }
    function g(B) {
      const R = a.selection.find((x) => x.id === B)?.selection.where;
      return R && "value" in R ? R.value : void 0;
    }
    function C(B, R) {
      const x = B.options.find((E) => E.id === R);
      s(B.id, x ? {
        id: B.id,
        label: B.title + ": " + (x.label ?? x.id),
        selection: { where: { field: B.id, op: "eq", value: x.id } }
      } : void 0);
    }
    function X(B, R) {
      if (R === null) return s(B.id);
      const x = ii(B, R);
      x && s(B.id, { id: B.id, label: B.title, selection: x });
    }
    function V() {
      u.value = !0, i.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (B, R) => (v(), T(Re, null, [
      (v(), G(Qt, {
        to: e.control,
        disabled: !e.control
      }, [
        ee("div", {
          ref_key: "anchor",
          ref: i,
          class: "kanban-filter-anchor"
        }, [
          U(r(Le), {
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
            onClick: R[0] || (R[0] = mt((x) => o.value?.toggle(x), ["stop"]))
          }, {
            icon: _e(({ class: x }) => [
              U(r(ze), {
                icon: "tabler:filter",
                class: Qe(x),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded"]),
          U(r(va), {
            ref_key: "popover",
            ref: o,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": "Issue filters",
            onShow: V,
            onHide: R[1] || (R[1] = (x) => u.value = !1)
          }, {
            default: _e(() => [
              ee("div", Qi, [
                (v(!0), T(Re, null, De(f.value, (x) => (v(), T("div", {
                  key: x.id,
                  class: "kanban-filter-field"
                }, [
                  ee("label", {
                    for: r(c) + "-" + x.id
                  }, ve(x.title), 9, eo),
                  U(r(Ft), {
                    "input-id": r(c) + "-" + x.id,
                    "model-value": g(x.id),
                    options: x.options,
                    "option-label": "label",
                    "option-value": "id",
                    "aria-label": x.title,
                    placeholder: "Any",
                    size: "small",
                    fluid: "",
                    "show-clear": "",
                    "append-to": "self",
                    "onUpdate:modelValue": (E) => C(x, E)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (v(!0), T(Re, null, De(m.value, (x) => (v(), G(Et, {
                  key: x.id,
                  placement: x,
                  input: { board: e.board, target: x.target, selection: e.selection.find((E) => E.id === x.id)?.selection },
                  onFilter: (E) => X(x, E)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 512)
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (v(), T("div", to, [
        (v(!0), T(Re, null, De(e.selection, (x) => (v(), G(r(Le), {
          key: x.id,
          label: x.label,
          "icon-pos": "right",
          "aria-label": "Remove " + x.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (E) => s(x.id)
        }, {
          icon: _e(() => [
            U(r(ze), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (v(), G(r(Le), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: R[2] || (R[2] = (x) => n("apply", []))
        })) : K("", !0)
      ])) : K("", !0)
    ], 64));
  }
});
function wn(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function ao(e, t, a) {
  const n = await e.boardRead(t, "apply", a), o = (n.outcomes ?? []).find((i) => i.status !== "applied" && i.status !== "unchanged");
  if (o) {
    const i = o.findings?.[0]?.code ?? o.error?.code ?? o.status, u = new Ge({ code: i, retryable: !1 }, o.status === "denied" ? 403 : 409), c = i === "version_mismatch" ? "This issue changed. Open it again to review the latest version before saving." : o.findings?.[0]?.message;
    throw c && (u.message = c), u;
  }
  if (!n.outcomes?.length) throw new Ge({ retryable: !0 });
  return n;
}
const Zt = 200, kn = Zt - $t;
function io(e, t, a) {
  if (e)
    for (let n = e.length - 1; n >= 0; n--) {
      const o = e[n];
      if (o.row <= t && o.row < a) return o;
    }
}
function xn(e, t, a) {
  const n = /* @__PURE__ */ new Set();
  return [...e, ...t].filter((o) => !n.has(o.id) && !!n.add(o.id)).slice(0, a);
}
function oo(e, t) {
  let a = e.items.length === t.items.length;
  const n = e.items.map((o, i) => {
    const u = t.items[i];
    return u?.id === o.id && u.version === o.version ? u : (a = !1, o);
  });
  return a ? t.items : n;
}
function so(e, t) {
  return t == null ? { field: e, op: "is_null", value: !0 } : { field: e, op: "eq", value: t };
}
function Wt(e, t, a, n) {
  const o = new Map(t.filter((u) => typeof u.value == "string").map((u) => [u.value, u]));
  return [.../* @__PURE__ */ new Set([...e.statuses.map((u) => u.id), ...o.keys()])].map((u) => {
    const c = o.get(u);
    return {
      id: n ? JSON.stringify([n, u]) : u,
      state: u,
      title: e.statusLabels[u] ?? u,
      count: c?.count ?? 0,
      items: c?.items ?? [],
      after: c?.after,
      lane: n,
      asOf: a
    };
  });
}
function ro(e, t, a) {
  if (!a) return [{ id: "", columns: Wt(e, t.groups ?? [], t.as_of) }];
  const n = /* @__PURE__ */ new Map();
  for (const i of t.groups ?? [])
    for (const u of i.groups ?? []) {
      const c = JSON.stringify(u.value ?? null), f = n.get(c) ?? { value: u.value, buckets: [] };
      f.buckets.push({ ...u, value: i.value, field: "state" }), n.set(c, f);
    }
  const o = e.fields.find((i) => i.code === a);
  return n.size ? Array.from(n, ([i, u]) => {
    const c = u.value, f = c == null ? "No " + (o?.title ?? a) : o?.options?.find((m) => m.id === c)?.label ?? String(c);
    return { id: i, title: f, columns: Wt(e, u.buckets, t.as_of, so(a, c)) };
  }) : [{ id: "", columns: Wt(e, [], t.as_of) }];
}
function lo(e) {
  const t = /* @__PURE__ */ new Map(), a = re([]), n = re(), o = re([]), i = re(), u = re([void 0]), c = W(0), f = re(), m = W(!1), s = W(!1), g = re(/* @__PURE__ */ new Map()), C = J(() => un(e.schema(), n.value)), X = At(), V = re([]), B = re(/* @__PURE__ */ new Set());
  let R = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), E = 0, ue = 0, te = 0;
  const ce = () => ({
    filters: a.value,
    saved: n.value,
    lanes: o.value,
    backlog: i.value,
    anchors: u.value,
    backlogIndex: c.value,
    visible: V.value,
    subgroupLimited: s.value,
    columnEdges: R,
    rowOffsets: x,
    sequence: ue
  }), oe = /* @__PURE__ */ new Map();
  let be = e.firstView;
  function We(y, q = !1) {
    ut(y) && (oe.clear(), t.clear(), me(), q || e.accessLost()), f.value = y;
  }
  function me() {
    E++, X(), ue = 0, n.value = void 0, V.value = [], B.value = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Map(), x = /* @__PURE__ */ new Map(), o.value = [], i.value = void 0, u.value = [void 0], c.value = 0, f.value = void 0, s.value = !1, m.value = !1, g.value = /* @__PURE__ */ new Map();
  }
  const Fe = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  ie([() => e.board().board_id, () => e.schema().generation, e.tab], ([y, q, F], [d, b, $]) => {
    y !== d && (te = 0), y !== d || q !== b ? (oe.clear(), t.clear()) : oe.set($, ce()), a.value = [], me();
    const A = oe.get(F);
    A && (a.value = A.filters, n.value = A.saved, o.value = A.lanes, i.value = A.backlog, u.value = A.anchors, c.value = A.backlogIndex, V.value = A.visible, s.value = A.subgroupLimited, R = A.columnEdges, x = A.rowOffsets, ue = A.sequence);
  }, { flush: "sync" }), ie(() => e.board().access.read, (y) => {
    y || (oe.clear(), me());
  }, { flush: "sync" }), dt(() => {
    E++, X();
  });
  function Me(y) {
    a.value = y, me();
  }
  function $e(y) {
    return Math.max(ue, te, y ?? 0) || void 0;
  }
  const pe = (y) => y === "backlog" || !!e.sharedView?.();
  function Pe(y) {
    const q = e.tab();
    if (q !== "board" && !pe(q) || m.value) return;
    const F = Math.max(te, y ?? 0), d = q !== "board" ? !!i.value && i.value.as_of >= F : !!o.value.length && o.value.every((b) => b.columns.every(($) => !V.value.length || V.value.includes($.id) ? ($.asOf ?? 0) >= F : !0));
    !f.value && d || ae({ minSeq: y, revalidate: !1 });
  }
  async function ae({ minSeq: y, revalidate: q, token: F } = { revalidate: !1 }, d) {
    te = Math.max(te, y ?? 0), q && (oe.clear(), t.clear());
    const b = e.tab();
    if (b !== "board" && !pe(b)) return;
    const $ = e.board();
    if (!$.access.read) {
      me();
      return;
    }
    const A = Fe(), j = X(), N = n.value, Y = a.value, de = b === "board" || b === "backlog" ? void 0 : e.sharedView?.(), ke = !q && be?.board === $.board_id && be.tab === b ? be : void 0;
    be = void 0, m.value = !0, f.value = void 0;
    try {
      const xe = e.readView?.() ?? Yt(e.work, $.board_id), fe = de ?? (!q && t.get(A) || await (ke?.view ?? xe(Dn(b === "board" ? "board" : "backlog"))));
      if (!j()) return;
      N && dn($.board_id, e.schema().generation, N, Y) !== dn($.board_id, e.schema().generation, fe, Y) && (o.value = [], i.value = void 0, u.value = [void 0], c.value = 0, R.clear(), x.clear()), t.set(A, fe);
      const he = cn(fe, Y), ye = $e(y), Se = F ? { min_seq: ye, token: F } : { min_seq: ye }, Be = ke && !Y.length ? await ke.page : void 0;
      if (!j()) return;
      const Ie = !F && Be && Be.as_of >= (ye ?? 0) ? Be : void 0;
      if (b !== "board") {
        const S = d ?? c.value, k = u.value[S], O = Nn, D = Tt(Ie ?? (Y.length || fe.view.group_by ? await e.work.boardRead($.board_id, "query", { ...he, limit: O, after: k, ...Se }) : await e.work.runView(fe.view_id, { limit: O, after: k, ...Se })));
        if (!j()) return;
        i.value = D, c.value = S, ue = Math.max(ue, D.as_of);
      } else {
        const S = o.value.flatMap((we) => we.columns), k = S.filter((we) => V.value.includes(we.id) && !B.value.has(we.id)), O = fe.view.sub_group_by, D = !!S.length && !q && !O;
        if (D && !k.length) return;
        const Te = D ? en(he.where, { field: "state", op: "in", value: k.map((we) => we.state) }) : he.where, qe = Math.min(Zt, Math.max(jn, ...k.map((we) => we.items.length))), Je = { ...he, where: Te, group_by: "state", sub_group_by: O, limit: qe, ...Se };
        let Ne = Ie ?? (D || Y.length ? await e.work.boardRead($.board_id, "query", Je) : await e.work.runView(fe.view_id, { limit: qe, ...Se }));
        if (!j()) return;
        const Ve = !!O && (Ne.group_limited === !0 || !!Ne.group_after);
        if (Ve && (Ne = await e.work.boardRead($.board_id, "query", { ...Je, sub_group_by: void 0 }), !j()))
          return;
        Tt(Ne);
        const ft = ro(un(e.schema(), fe), Ne, Ve ? void 0 : O), et = new Map(S.map((we) => [we.id, we])), Ye = new Set(k.map((we) => we.id)), gt = await Promise.all(ft.map(async (we) => ({
          ...we,
          columns: await Promise.all(we.columns.map(async (ne) => {
            const l = et.get(ne.id);
            if (!l) return ne;
            if (B.value.has(ne.id) || D && !Ye.has(ne.id)) return l;
            if (q || (ne.items = oo(ne, l)), l.items.length <= Zt || ne.count <= ne.items.length) return ne;
            const p = x.get(ne.id) ?? 0, h = Ye.has(ne.id) && p >= kn ? io(R.get(ne.id), p, l.items.length) : void 0, P = l.items.findIndex((M) => M.id === ne.items.at(-1)?.id) + 1, I = xn(ne.items, l.items.slice(P || ne.items.length), ne.count);
            if (!h) return { ...ne, items: I, after: I.length < ne.count ? l.after : void 0 };
            const _ = I.findIndex((M) => M.id === h.cursor.id) + 1 || h.row, H = Math.min(2 * $t, l.items.length - h.row), Q = Tt(await e.work.boardRead(
              $.board_id,
              "query",
              { ...fn(he, { ...ne, after: h.cursor }, ye, H), ...Se }
            )), se = xn([...I.slice(0, _), ...Q.items ?? []], I.slice(_ + H), ne.count), w = _ + H >= I.length ? Q.after : l.after;
            return { ...ne, items: se, after: se.length < ne.count ? w : void 0 };
          }))
        })));
        if (!j()) return;
        const at = new Map(o.value.flatMap((we) => we.columns.map((ne) => [ne.id, ne])));
        o.value = gt.map((we) => ({
          ...we,
          columns: we.columns.map((ne) => {
            const l = at.get(ne.id), p = l !== et.get(ne.id) || g.value.get(ne.id) === !0;
            return l && (p || B.value.has(ne.id)) ? l : ne;
          })
        })), s.value = Ve, ue = Math.max(ue, Ne.as_of);
      }
      n.value = fe;
    } catch (xe) {
      j() && We(xe, q);
    } finally {
      j() && (m.value = !1);
    }
  }
  function Ce(y, q) {
    const F = new Map(g.value);
    q === void 0 ? F.delete(y) : F.set(y, q), g.value = F;
  }
  async function L(y) {
    if (g.value.get(y.id) === !0 || !y.after || !n.value) return;
    const q = E, F = e.board().board_id, d = y.after, b = fn(cn(n.value, a.value), y, $e());
    Ce(y.id, !0);
    try {
      const $ = Tt(await e.work.boardRead(F, "query", b));
      if (q !== E) return;
      const A = new Set(y.items.map((N) => N.id)), j = ($.items ?? []).filter((N) => !A.has(N.id));
      j.length && o.value.some((N) => N.columns.includes(y)) && R.set(y.id, [...R.get(y.id) ?? [], { row: y.items.length, cursor: d }]), o.value = o.value.map((N) => ({
        ...N,
        columns: N.columns.map((Y) => Y === y ? {
          ...Y,
          after: $.after,
          items: [...Y.items, ...j]
        } : Y)
      })), ue = Math.max(ue, $.as_of), Ce(y.id);
    } catch ($) {
      if (q !== E) return;
      Ce(y.id, $), ut($) && We($);
    }
  }
  function ge(y, q) {
    const F = x.get(y) ?? 0;
    return x.set(y, q), q >= kn && Math.floor(q / $t) !== Math.floor(F / $t);
  }
  function Ue(y) {
    return y.length ? m.value ? !0 : o.value.some((q) => q.columns.some((F) => y.includes(F.id) && (F.asOf ?? 0) < te)) : !1;
  }
  async function He(y) {
    const q = i.value;
    if (!(m.value || !q)) {
      if (y === 1) {
        if (!q.after) return;
        u.value = [...u.value.slice(0, c.value + 1), q.after];
      } else if (!c.value) return;
      await ae(void 0, c.value + y);
    }
  }
  return {
    context: C,
    saved: n,
    lanes: o,
    backlog: i,
    backlogIndex: c,
    error: f,
    fetching: m,
    paging: g,
    subgroupLimited: s,
    visible: V,
    held: B,
    select: Me,
    activate: Pe,
    refresh: ae,
    more: L,
    pageBacklog: He,
    visibleRow: ge,
    visibleNeedsRefresh: Ue
  };
}
const uo = ["aria-label"], co = {
  key: 0,
  class: "kanban-view-notice",
  role: "status"
}, fo = {
  key: 4,
  class: "kanban-board-pane"
}, vo = /* @__PURE__ */ je({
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
    const n = bt(() => import("./BacklogEditor-GbreCAD9.js")), o = bt(() => import("./BacklogTable-skOe5Mdu.js")), i = e, u = a, c = re([]), f = /* @__PURE__ */ new Map(), m = W(""), s = W(), g = W(), C = W(), X = re(), V = re(/* @__PURE__ */ new Set()), B = re(), R = re(), x = re(), E = J(() => i.board.access.read && i.board.access.write), ue = J(() => tn(i.schema.extensions, i.board.access)), te = lo({
      board: () => i.board,
      schema: () => i.schema,
      tab: () => i.route.tab,
      work: i.work,
      firstView: i.firstView,
      readView: () => i.readView,
      sharedView: () => i.sharedView,
      accessLost: () => {
        x.value = void 0, R.value = void 0, u("accessLost"), F(void 0, !0);
      }
    }), { context: ce, lanes: oe, backlog: be, backlogIndex: We, error: me, fetching: Fe, paging: Me, subgroupLimited: $e } = te, pe = J(() => i.route.tab === "backlog" || !!i.sharedView), Pe = J(() => i.sharedView?.view.columns ?? te.saved.value?.view.columns), ae = J(() => oe.value.find((S) => S.id === m.value) ?? oe.value[0]), Ce = J((S) => {
      if (!i.board.access.read) return;
      const k = i.schema.generation;
      if (i.route.tab !== "board") return S?.generation === k ? S : void 0;
      if (ae.value) return { generation: k, lane: ae.value, context: ce.value, paging: Me.value };
    }), L = J(() => oe.value.some((S) => S.columns.some((k) => k.count > 0))), ge = J((S) => {
      if (i.route.tab !== "board" || !oe.value.length || c.value.length) return S;
      const k = new Map(ce.value.statuses.map((qe) => [qe.id, Vn(qe)]));
      let O = 0, D = 0, Te = 0;
      for (const { columns: qe } of oe.value)
        for (const { count: Je, state: Ne } of qe) {
          const Ve = k.get(Ne);
          Ve !== "success" && (O += Je), Ve === "info" && (D += Je), Ve === "danger" && (Te += Je);
        }
      return `${O.toLocaleString()} open · ${D.toLocaleString()} in progress · ${Te.toLocaleString()} blocked`;
    }), Ue = J(() => {
      const S = new Set(ce.value.fields.filter((k) => k.type === "principal").map((k) => k.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...pe.value ? Pe.value ?? [] : []])].filter((k) => S.has(k));
    }), He = i.usePrincipalNames?.(() => ((pe.value ? be.value?.items : ae.value?.columns.filter((k) => te.visible.value.includes(k.id)).flatMap((k) => k.items)) ?? []).flatMap((k) => Ue.value.map((O) => Jt(k.values[O]))));
    let y = !0;
    dt(() => {
      y = !1;
    });
    let q;
    function F(S, k = !1, O) {
      (i.invalidate ?? q?.invalidate)?.(S, k, O);
    }
    t({ refresh: te.refresh, boardSummary: ge }), ie(() => i.board.board_id, (S, k, O) => {
      if (i.invalidate) return;
      const D = Ln(async (qe) => {
        qe.revalidate && await i.revalidate?.(), y && i.board.board_id === S && await te.refresh(qe);
      });
      q = D;
      const Te = Fn(S, D, () => D.stop());
      D.invalidate(), O(() => {
        Te(), D.stop(), q === D && (q = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let d = !1;
    ua(() => {
      d = !0;
    }), ca(() => {
      d && (d = !1, F());
    });
    let b = !1;
    Tn(() => {
      b && !i.invalidate && F(void 0, !0), b = !0;
    }), ie([() => i.board.board_id, () => i.schema.generation], () => {
      f.clear(), c.value = [], m.value = "";
    }), ie(() => i.route.tab, (S) => {
      c.value = f.get(S) ?? [], x.value = void 0, B.value = void 0, R.value = void 0, te.activate(i.sequence);
    }, { immediate: !0 }), ie(() => i.sharedView?.view_id, (S) => {
      S && te.activate(i.sequence);
    }), ie(() => i.schema.generation, () => F()), ie(() => i.board.access.write, (S) => {
      S || (x.value = void 0, R.value = void 0);
    }), ie(ue, (S) => {
      const k = new Set(S.map((D) => D.id)), O = c.value.filter((D) => !D.id.includes(":") || k.has(D.id));
      O.length !== c.value.length && $(O);
    });
    function $(S) {
      f.set(i.route.tab, S), c.value = S, te.select(S.map((k) => k.selection)), te.activate(i.sequence);
    }
    function A(S) {
      const k = typeof S.state == "string" ? S.state : void 0;
      X.value = { item: S.id, status: k }, u("openIssue", S, de(S));
    }
    function j(S) {
      if (i.route.tab !== "board") return;
      const k = te.visible.value;
      te.visible.value = S, k.length && te.visibleNeedsRefresh(S.filter((O) => !k.includes(O))) && F();
    }
    function N(S) {
      const k = te.held.value;
      k.size === S.length && S.every((O) => k.has(O)) || (te.held.value = new Set(S), k.size && !S.length && F());
    }
    function Y(S, k) {
      i.route.tab === "board" && te.visibleRow(S, k) && F();
    }
    ie(() => i.route.issue, async (S, k) => {
      if (S || !k) return;
      const O = X.value ?? { item: k };
      await Ze(), i.route.tab === "board" && g.value?.restore(O.item, O.status), pe.value && C.value?.restore(O.item);
    });
    function de(S, k = "assignee") {
      return He?.(Jt(S.values[k]));
    }
    async function ke(S) {
      const k = await Ya(i.work, i.board.board_id, S, ["transitions"]), O = ce.value.itemTypes.find((Te) => Te.id === k.item.type)?.process, D = ce.value.definitions.find((Te) => Te.id === O)?.transitions;
      return { ...k, transitions: k.transitions?.filter((Te) => !D?.some((qe) => qe.id === Te.id && qe.preparer)) };
    }
    function xe(S, k) {
      const O = ce.value.itemTypes.find((D) => D.id === S.type)?.process;
      return ce.value.definitions.find((D) => D.id === O)?.states.find((D) => D.id === k)?.require;
    }
    async function fe(S) {
      if (!E.value) return [];
      const k = await ke(S.id);
      return !k.access.write || k.item.state !== S.state ? [] : [...new Set((k.transitions ?? []).filter((O) => yn(
        k,
        { item: S.id, source: String(k.item.state), target: O.to },
        xe(S, O.to)
      )).map((O) => O.to))];
    }
    function he(S, k) {
      const O = new Set(V.value);
      k ? O.add(S) : O.delete(S), V.value = O;
    }
    async function ye(S) {
      if (!E.value || V.value.has(S.item) || R.value) return { status: "rejected" };
      const k = i.board.board_id;
      he(S.item, !0), B.value = void 0;
      try {
        const O = await ke(S.item);
        if (!y || i.board.board_id !== k || !E.value) return { status: "rejected" };
        const D = yn(O, S, xe(O.item, S.target));
        if (!D) throw new Error("Work does not currently allow this move. Check the issue’s status and required fields.");
        if (D.required.length)
          return X.value = { item: S.item, status: S.source }, u("moveForm", { detail: O, plan: D }), { status: "fields" };
        const Te = await Se(wn(D.operations));
        if (Te) return { status: "applied", sequence: Te.seq ?? Te.as_of };
      } catch (O) {
        i.board.board_id === k && (B.value = O);
      } finally {
        he(S.item, !1);
      }
      return { status: "rejected" };
    }
    async function Se(S) {
      if (!E.value || R.value && R.value !== S) return;
      const k = S.ops[0].item, O = i.board.board_id;
      B.value = void 0, he(k, !0);
      try {
        const D = await ao(i.work, O, S);
        return !y || i.board.board_id !== O ? void 0 : (R.value = void 0, x.value = void 0, F(D.seq ?? D.as_of, !1, D.token), D);
      } catch (D) {
        if (!y || i.board.board_id !== O) return;
        D instanceof Ge && D.retryable ? (R.value = S, await te.refresh()) : (R.value = void 0, ut(D) && F(void 0, !0)), B.value = D;
      } finally {
        he(k, !1);
      }
    }
    function Be(S) {
      !E.value || R.value || (B.value = void 0, x.value = S);
    }
    function Ie(S) {
      S.length && Se(wn(S));
    }
    return (S, k) => e.board.access.read ? pt((v(), T("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      pt(ee("div", {
        ref_key: "statusHost",
        ref: s,
        class: "kanban-status-host"
      }, null, 512), [
        [Rt, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || pe.value ? (v(), G(no, {
        key: 0,
        board: e.board.board_id,
        context: r(ce),
        placements: ue.value,
        selection: c.value,
        control: e.filterHost,
        onApply: $
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : K("", !0),
      r(me) || B.value && !x.value ? (v(), T("div", {
        key: 1,
        class: Qe(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(me) }]),
        role: "alert"
      }, [
        U(r(ze), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        ee("span", null, ve(r(nt)(r(me) || B.value).message), 1),
        r(me) ? (v(), G(r(Le), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: k[0] || (k[0] = (O) => F(void 0, !0))
        })) : K("", !0),
        R.value ? (v(), G(r(Le), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: V.value.size > 0,
          onClick: k[1] || (k[1] = (O) => Se(R.value))
        }, null, 8, ["disabled"])) : K("", !0),
        !r(me) && !R.value ? (v(), G(r(Le), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: k[2] || (k[2] = (O) => B.value = void 0)
        }, {
          icon: _e(() => [
            U(r(ze), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : K("", !0)
      ], 2)) : K("", !0),
      r(Fe) && !ae.value && !r(be) ? (v(), G(zn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading issues…",
        compact: e.compact
      }, null, 8, ["variant", "compact"])) : K("", !0),
      e.route.tab === "board" && ae.value ? (v(), T(Re, { key: 3 }, [
        r($e) ? (v(), T("p", co, "Work could not load the swimlanes. Showing status columns.")) : K("", !0),
        !L.value && c.value.length ? (v(), G(_t, {
          key: 1,
          icon: "tabler:filter-off",
          role: "status",
          title: "No issues match these filters.",
          cta: "Clear filters",
          onCta: k[3] || (k[3] = (O) => $([]))
        })) : K("", !0),
        r(oe).length > 1 ? (v(), G(Qt, {
          key: 2,
          to: s.value,
          disabled: !s.value
        }, [
          U(r(Ft), {
            "model-value": ae.value.id,
            options: r(oe),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": k[4] || (k[4] = (O) => m.value = O)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : K("", !0)
      ], 64)) : K("", !0),
      Ce.value ? pt((v(), T("div", fo, [
        (v(), G(Zi, {
          ref_key: "boardViewport",
          ref: g,
          key: Ce.value.lane.id,
          active: e.route.tab === "board",
          columns: Ce.value.lane.columns,
          context: Ce.value.context,
          placements: ue.value,
          writable: E.value,
          compact: e.compact,
          "pending-ids": V.value,
          paging: Ce.value.paging,
          destinations: fe,
          person: de,
          move: ye,
          "open-issue-state": e.openIssueState,
          "status-host": s.value,
          frozen: !!e.route.issue,
          unused: !L.value,
          onCreate: k[5] || (k[5] = (O) => u("createIssue")),
          onVisible: j,
          onHold: N,
          onWindow: Y,
          onOpen: A,
          onMore: r(te).more,
          onPrefetch: k[6] || (k[6] = (O) => u("prefetchIssue", O)),
          onCancelPrefetch: k[7] || (k[7] = (O) => u("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "unused", "onMore"]))
      ], 512)), [
        [Rt, e.route.tab === "board" && (L.value || !c.value.length)]
      ]) : K("", !0),
      (v(), G(Kt, { max: 1 }, [
        pe.value && r(be) ? (v(), G(r(o), {
          key: 0,
          ref_key: "backlogTable",
          ref: C,
          page: r(be),
          "page-index": r(We),
          label: e.sharedView?.title ?? "Backlog",
          columns: Pe.value,
          context: r(ce),
          writable: E.value,
          "can-edit": !!e.fieldControl,
          fetching: r(Fe),
          person: de,
          "pending-ids": V.value,
          onOpen: A,
          onPage: r(te).pageBacklog,
          onEdit: Be
        }, {
          empty: _e(() => [
            U(_t, {
              icon: "tabler:list-details",
              role: "status",
              title: c.value.length ? "No issues match these filters." : e.sharedView ? "No issues in this view." : "No issues in the backlog."
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : K("", !0)
      ], 1024)),
      x.value && E.value && e.fieldControl ? (v(), G(r(n), {
        key: x.value.id,
        board: e.board.board_id,
        work: e.work,
        item: x.value,
        fields: r(ce).fields,
        "field-control": e.fieldControl,
        pending: V.value.has(x.value.id),
        locked: !!R.value,
        "mutation-error": B.value,
        onClose: k[8] || (k[8] = (O) => x.value = void 0),
        onApply: Ie,
        onRetry: k[9] || (k[9] = (O) => R.value && Se(R.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : K("", !0)
    ], 8, uo)), [
      [Rt, e.route.tab === "board" || pe.value]
    ]) : K("", !0);
  }
}), mo = /* @__PURE__ */ je({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, a = J(() => t.item && ai(t.placements, t.item.type));
    return (n, o) => e.item && a.value ? (v(), T(Re, { key: 0 }, [
      (v(!0), T(Re, null, De(a.value.badges, (i) => (v(), G(Et, {
        key: i.id,
        placement: i,
        input: { item: r(Jn)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (v(!0), T(Re, null, De(a.value.panels, (i) => (v(), G(Et, {
        key: i.id,
        placement: i,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : K("", !0);
  }
}), Sn = "/work-kanban", bo = /* @__PURE__ */ new Set(["board", "issue"]), po = /^[a-z][a-z0-9_-]*$/;
function $n(e) {
  if (e)
    try {
      const t = decodeURIComponent(e);
      if (t !== "." && t !== ".." && !/[/\\\s?#]/u.test(t)) return t;
    } catch {
      return;
    }
}
function ho(e) {
  if (!e) return { tab: "board" };
  const [t, a, ...n] = e.split("/"), o = $n(a);
  if (t !== "board" || !o) return;
  const i = n[0], u = i && !bo.has(i) && po.test(i) ? i : "board", c = u === "board" ? n : n.slice(1);
  if (!c.length) return { board: o, tab: u };
  const f = $n(c[1]);
  if (c.length === 2 && c[0] === "issue" && f) return { board: o, tab: u, issue: f };
}
function rt({ board: e, tab: t, issue: a }) {
  if (!e) return "";
  const n = "board/" + encodeURIComponent(e), o = t === "board" ? n : n + "/" + t;
  return a ? o + "/issue/" + encodeURIComponent(a) : o;
}
function Mn(e, t) {
  return rt({ board: e, tab: "board", issue: t });
}
function Cn(e, t) {
  const a = ho(e);
  return a?.issue && a.tab === "board" && t && t.board === a.board ? { ...a, tab: t.tab } : a;
}
function In(e, t, a) {
  return { board: t, tab: a.includes(e.tab) ? e.tab : "board" };
}
function go(e) {
  const t = rt({ board: e.board, tab: e.tab });
  return { path: t, back: { within: t } };
}
const yo = {
  class: "kanban-glyph-sprite",
  "aria-hidden": "true",
  focusable: "false"
}, wo = ["id"], ko = /* @__PURE__ */ je({
  __name: "GlyphSprite",
  setup(e) {
    return (t, a) => (v(), T("svg", yo, [
      (v(!0), T(Re, null, De(r(ri), (n) => (v(), T("symbol", {
        id: r(Yn)(n),
        key: n,
        viewBox: "0 0 24 24"
      }, [
        U(r(ze), {
          icon: n,
          width: "24",
          height: "24"
        }, null, 8, ["icon"])
      ], 8, wo))), 128))
    ]));
  }
}), xo = {
  key: 0,
  class: "kx-system-tab-count"
}, So = /* @__PURE__ */ je({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, a) => (v(), G(r(pa), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": a[0] || (a[0] = (n) => t.$emit("update:value", String(n)))
    }, {
      default: _e(() => [
        U(r(ba), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: _e(() => [
            (v(!0), T(Re, null, De(e.items, (n) => (v(), G(r(ma), Pn({
              key: n.value,
              value: n.value
            }, { ref_for: !0 }, n.controls ? { "aria-controls": n.controls } : {}), {
              default: _e(() => [
                lt(ve(n.label), 1),
                n.count !== void 0 ? (v(), T("b", xo, ve(n.count), 1)) : K("", !0)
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
}), $o = { class: "kanban-chrome" }, Mo = { class: "kx-head kanban-head" }, Co = { class: "kx-head-icon" }, Io = { class: "kx-head-text" }, To = { class: "kanban-board-picker-actions" }, qo = {
  key: 0,
  role: "alert"
}, Ro = ["title"], Po = { class: "kx-head-actions kanban-actions" }, _o = { class: "kanban-head-create" }, Ao = /* @__PURE__ */ je({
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
    const a = e, n = t, o = W(), i = W(!1);
    ie(() => a.refreshing, (s, g, C) => {
      if (i.value = !1, !s) return;
      const X = setTimeout(() => {
        i.value = !0;
      }, 200);
      C(() => clearTimeout(X));
    }, { immediate: !0 });
    const u = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function c() {
      o.value?.hide(), n("create");
    }
    function f(s) {
      o.value?.hide(), n("copy", s);
    }
    function m(s) {
      a.tabs.some((g) => g.value === s) && n("tab", s);
    }
    return (s, g) => (v(), T("div", $o, [
      ee("header", Mo, [
        ee("div", Co, [
          U(r(ze), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        ee("div", Io, [
          g[6] || (g[6] = ee("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          U(r(Ft), {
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
            "onUpdate:modelValue": g[3] || (g[3] = (C) => typeof C == "string" && n("select", C))
          }, {
            dropdownicon: _e(() => [
              U(r(ze), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: _e(() => [
              ee("div", To, [
                e.pageError ? (v(), T("small", qo, ve(e.pageError), 1)) : K("", !0),
                e.hasMore ? (v(), G(r(Le), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: g[0] || (g[0] = mt((C) => n("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : K("", !0),
                U(r(Le), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: mt(c, ["stop"])
                }, {
                  icon: _e(() => [
                    U(r(ze), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (v(), G(r(Le), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: g[1] || (g[1] = mt((C) => f("board"), ["stop"]))
                }, {
                  icon: _e(() => [
                    U(r(ze), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : K("", !0),
                e.issueOpen ? (v(), G(r(Le), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy issue link",
                  onClick: g[2] || (g[2] = mt((C) => f("issue"), ["stop"]))
                }, {
                  icon: _e(() => [
                    U(r(ze), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : K("", !0)
              ])
            ]),
            _: 1
          }, 8, ["model-value", "options", "title"]),
          e.summary ? (v(), T("p", {
            key: 0,
            class: "kx-head-sub",
            title: e.summary
          }, ve(e.summary), 9, Ro)) : K("", !0)
        ]),
        ee("div", Po, [
          e.active && e.tab === "board" ? (v(), G(r(Le), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: g[4] || (g[4] = (C) => n("density"))
          }, {
            icon: _e(({ class: C }) => [
              U(r(ze), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: Qe(C),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : K("", !0),
          qt(s.$slots, "open-key"),
          qt(s.$slots, "filters"),
          e.active ? (v(), G(r(Le), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: i.value,
            disabled: e.refreshing,
            onClick: g[5] || (g[5] = (C) => n("refresh"))
          }, {
            icon: _e(({ class: C }) => [
              U(r(ze), {
                icon: "tabler:refresh",
                class: Qe(C),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : K("", !0),
          ee("div", _o, [
            qt(s.$slots, "create-issue")
          ])
        ])
      ]),
      e.active || e.refreshing ? (v(), G(So, {
        key: 0,
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: a.tabs.map((C) => ({ ...C, controls: e.panel })),
        "onUpdate:value": m
      }, null, 8, ["value", "items"])) : K("", !0)
    ]));
  }
});
function Bo(e, t) {
  const a = e.trim().toUpperCase();
  return /^\d+$/.test(a) ? t && t + "-" + a : /^[A-Z][A-Z0-9]*-\d+$/.test(a) ? a : void 0;
}
const Oo = ["id"], Eo = /* @__PURE__ */ je({
  __name: "OpenByKey",
  props: {
    prefix: {},
    resolve: { type: Function }
  },
  emits: ["open"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = Lt(), i = W(""), u = W(""), c = W(!1);
    ie(i, () => {
      u.value = "";
    });
    async function f() {
      if (c.value || !i.value.trim()) return;
      const m = Bo(i.value, a.prefix);
      if (!m) {
        u.value = "Type a key such as " + (a.prefix ?? "ABC") + "-12.";
        return;
      }
      c.value = !0;
      try {
        n("open", await a.resolve(m)), i.value = "";
      } catch (s) {
        u.value = ut(s) ? "There is no " + m + " on this board." : nt(s).message;
      } finally {
        c.value = !1;
      }
    }
    return (m, s) => (v(), T("form", {
      class: "kanban-open-key",
      role: "search",
      "aria-label": "Open an issue by its key",
      onSubmit: mt(f, ["prevent"])
    }, [
      U(r(ze), {
        icon: "tabler:hash",
        "aria-hidden": "true"
      }),
      U(r(ha), {
        modelValue: i.value,
        "onUpdate:modelValue": s[0] || (s[0] = (g) => i.value = g),
        placeholder: (e.prefix ?? "ABC") + "-12",
        "aria-label": "Issue key",
        title: "Open an issue by its key",
        autocomplete: "off",
        spellcheck: "false",
        invalid: !!u.value,
        readonly: c.value,
        "aria-describedby": u.value ? r(o) : void 0,
        onKeydown: s[1] || (s[1] = da((g) => i.value = "", ["esc"]))
      }, null, 8, ["modelValue", "placeholder", "invalid", "readonly", "aria-describedby"]),
      u.value ? (v(), T("small", {
        key: 0,
        id: r(o),
        role: "alert"
      }, ve(u.value), 9, Oo)) : K("", !0)
    ], 32));
  }
});
class Dt {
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
const Zn = ["board", "backlog"], Lo = /* @__PURE__ */ new Set([...Zn, "issue"]);
function Ct(e) {
  return e.target.slice(6);
}
function Qn(e, t) {
  if (!t) return [];
  const a = new Set(e?.plugins?.filter((n) => n.active).map((n) => n.plugin));
  return tn(e?.extensions, t).filter((n) => n.slot === "board_panel" && a.has(n.plugin) && !Lo.has(Ct(n)) && !Gt(Ct(n)));
}
function Ut(e, t, a = []) {
  return [...Zn, ...a.map((n) => Bt(n)), ...Qn(e, t).map(Ct)];
}
const Fo = 3;
function zo(e, t, a, n) {
  let o = new Dt(t.boards), i, u;
  const c = At(), f = re([]), m = re(), s = re(), g = re(), C = re(), X = W(!1), V = re(), B = W(!1), R = W(!1), x = re(), E = W(!0), ue = re([]), te = W(!1), ce = re(), oe = J(() => Ut(s.value, m.value?.access, ue.value)), be = /* @__PURE__ */ new Map();
  function We() {
    const y = m.value?.board_id;
    if (!(!y || !s.value))
      for (be.delete(y), be.set(y, { board: m.value, schema: s.value, readView: g.value }); be.size > Fo; ) be.delete(be.keys().next().value);
  }
  function me() {
    f.value = o.boards, E.value = o.hasMore;
  }
  function Fe(y) {
    u !== y && (i?.(), u = y, i = y ? n(y, () => pe(!0, y), () => Me(y)) : void 0);
  }
  function Me(y) {
    m.value?.board_id === y && (c(), be.delete(y), o.remove(y), me(), $e(), X.value = !1, V.value = void 0, B.value = !0);
  }
  function $e() {
    m.value = void 0, s.value = void 0, g.value = void 0, C.value = void 0, Fe();
  }
  async function pe(y = !1, q) {
    const F = e.value, d = c();
    if (!F) {
      $e();
      return;
    }
    const b = q ?? F.board, $ = b !== m.value?.board_id || !m.value, A = $ && !y && b ? be.get(b) : void 0;
    $ && (We(), $e()), A && (m.value = A.board, s.value = A.schema, g.value = A.readView, Fe(A.board.board_id), F.board !== A.board.board_id && a({ path: rt(In(F, A.board.board_id, Ut(A.schema, A.board.access))) })), B.value = !1, V.value = void 0, X.value = !0;
    const j = y ? new Dt(t.boards) : o;
    let N;
    const Y = F.tab === "board" ? "board" : F.tab === "backlog" ? "backlog" : void 0, de = j.resolve(b);
    function ke(ye, Se) {
      if (!$ || A || !Y) return;
      const Be = Se(Dn(Y)), Ie = Be.then((S) => {
        if (d() && e.value?.tab === Y) return Ga(t, Y, S);
      });
      return Be.catch(() => {
      }), Ie.catch(() => {
      }), { board: ye, tab: Y, view: Be, page: Ie };
    }
    const xe = b ? t.schema(b) : void 0, fe = b && ($ && !A || y) ? Yt(t, b) : void 0, he = b && fe ? ke(b, fe) : void 0;
    xe?.catch(() => {
    });
    try {
      if (N = await de, !d()) return;
      if (o = j, me(), !N) {
        b && be.delete(b), $e(), B.value = !!b;
        return;
      }
      if (N.status && N.status !== "ready") {
        Fe(), m.value = N, s.value = void 0, g.value = void 0;
        return;
      }
      const ye = xe ?? t.schema(N.board_id), Se = fe ?? ($ && !A || y ? Yt(t, N.board_id) : g.value);
      C.value = he ?? (Se && ke(N.board_id, Se)), Fe(N.board_id);
      const Be = await ye;
      if (!d()) return;
      if (g.value = Se, m.value = N, s.value = Be, !A && (!F.board || q && F.board !== N.board_id)) {
        const Ie = In(F, N.board_id, Ut(Be, N.access));
        a({ path: rt(Ie) });
      }
    } catch (ye) {
      if (!d()) return;
      ut(ye) ? (b && be.delete(b), $e(), N && ye instanceof Ge && ye.status !== 401 ? o.remove(N.board_id) : o = new Dt(t.boards), me(), B.value = !0) : V.value = ye;
    } finally {
      d() && (X.value = !1);
    }
  }
  async function Pe() {
    if (R.value) return;
    const y = o;
    R.value = !0, x.value = void 0;
    try {
      await y.loadMore(), o === y && me();
    } catch (q) {
      o === y && (x.value = q);
    } finally {
      R.value = !1;
    }
  }
  const ae = At();
  ie(g, async (y) => {
    const q = ae();
    if (ue.value = [], te.value = !1, ce.value = void 0, !!y)
      try {
        const F = await y.shared();
        q() && (ue.value = F);
      } catch (F) {
        q() && (ce.value = F);
      } finally {
        q() && (te.value = !0);
      }
  }), ie([() => e.value?.board, () => !!e.value], ([y, q]) => {
    (!q || !m.value || y !== m.value.board_id) && pe();
  }, { immediate: !0 }), dt(() => {
    c(), i?.();
  });
  function Ce(y) {
    !m.value || !oe.value.includes(y) || a({ path: rt({ board: m.value.board_id, tab: y }) });
  }
  function L(y, q = m.value?.board_id) {
    q && e.value && a({ path: Mn(q, y) });
  }
  let ge;
  ie(e, (y, q) => {
    ge = q;
  }, { flush: "sync" });
  function Ue() {
    const y = e.value;
    if (!y?.issue) return;
    const q = go(y);
    a(ge && !ge.issue && rt(ge) === q.path ? q : { path: q.path });
  }
  function He() {
    const y = m.value, q = e.value;
    if (!y || !q) return;
    const F = { ...q, board: y.board_id };
    return {
      board: `${Sn}/${rt({ ...F, issue: void 0 })}`,
      issue: F.issue ? `${Sn}/${Mn(y.board_id, F.issue)}` : void 0
    };
  }
  return {
    boards: f,
    board: m,
    schema: s,
    firstView: C,
    readView: g,
    sharedViews: ue,
    sharedLoaded: te,
    sharedError: ce,
    allowedTabs: oe,
    loading: X,
    error: V,
    missing: B,
    paging: R,
    pagingError: x,
    hasMore: E,
    refresh: pe,
    loadMore: Pe,
    openTab: Ce,
    openIssue: L,
    closeIssue: Ue,
    links: He,
    select: (y) => y !== m.value?.board_id ? pe(!1, y) : void 0,
    created: (y) => pe(!0, y)
  };
}
const Vo = ["data-issue-full", "data-issue-open"], jo = ["inert"], No = ["id", "aria-label"], Wo = {
  key: 0,
  class: "kanban-copy-status",
  role: "status"
}, Do = {
  key: 1,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, Uo = {
  key: 2,
  class: "kanban-notice",
  role: "status"
}, Ko = {
  key: 4,
  class: "kanban-views"
}, Ho = {
  key: 5,
  class: "kanban-notice",
  role: "status"
}, Jo = {
  key: 0,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, Go = {
  key: 1,
  class: "kanban-notice",
  role: "status"
}, Yo = {
  key: 0,
  class: "kanban-visually-hidden",
  role: "status"
}, Xo = /* @__PURE__ */ je({
  __name: "KanbanPage",
  setup(e) {
    const t = bt(() => import("./CreateIssue-DIB3riJd.js")), a = bt(() => import("./FieldControl-4mvnrAG7.js")), n = () => import("./IssueDrawer-2HaqVcm0.js"), o = bt(n), i = bt(() => import("./NewBoardDialog-C7hqW6wJ.js")), u = ea(), c = Lt(), f = ta(), m = W(), s = J((w) => {
      const M = Cn(m.value ?? u.value.route, w);
      return M?.board === w?.board && M?.tab === w?.tab && M?.issue === w?.issue ? w : M;
    });
    ie(() => u.value.route, () => {
      m.value = void 0;
    }, { flush: "sync" });
    function g(w) {
      const M = Cn(w.path, s.value);
      M?.board && (M.board === s.value?.board || M.board === L.value?.board_id) && (m.value = w.path), f("navigate", w);
    }
    const C = xa((w) => _n.request(w)), X = W(!1), V = W(!1), B = W(!1), R = W(), x = W(""), E = W(!1), ue = W(!1), te = W(), ce = W(), oe = W(), be = W(), We = W(), me = W(), Fe = J(() => {
      const w = me.value?.openedItem;
      return w?.id === s.value?.issue ? w?.state : void 0;
    }), Me = W(), $e = re(), pe = J(() => $e.value?.item === s.value?.issue ? $e.value?.plan : void 0);
    let Pe;
    const ae = zo(s, C, g, (w, M, z) => {
      const Z = Ln(async (le) => {
        if (le.revalidate && (await M(), await Ze()), Pe !== Z || !de.value) return;
        const Xe = Math.max(
          Me.value ?? 0,
          le.minSeq ?? 0,
          le.revalidate ? ge.value?.as_of ?? 0 : 0
        ) || void 0;
        le.revalidate && Me.value === Xe && me.value?.refresh(Xe), Me.value = Xe, await We.value?.refresh({ ...le, minSeq: Xe });
      });
      Pe = Z;
      const Ae = Fn(w, Z, z);
      return () => {
        Ae(), Z.stop(), Pe === Z && (Pe = void 0, Me.value = void 0, $e.value = void 0);
      };
    }), { boards: Ce, board: L, schema: ge, firstView: Ue, readView: He, sharedViews: y, sharedLoaded: q, sharedError: F, allowedTabs: d, loading: b, error: $, missing: A, hasMore: j, paging: N, pagingError: Y } = ae, de = J(() => !!s.value && L.value?.board_id === s.value.board && !!ge.value), ke = J(() => y.value.find((w) => Bt(w) === s.value?.tab)), xe = J(() => s.value && !d.value.includes(s.value.tab) && !(Gt(s.value.tab) && !q.value) ? s.value.tab : void 0), fe = J(() => s.value?.tab === "board" || s.value?.tab === "backlog" || !!ke.value), he = W(), ye = J(() => de.value && (s.value?.issue || he.value === L.value?.board_id) ? L.value?.board_id : void 0), Se = re(), Be = J(() => Se.value?.board === s.value?.board && Se.value?.item.id === s.value?.issue ? Se.value : void 0);
    let Ie, S;
    function k() {
      clearTimeout(S), S = void 0;
    }
    function O(w) {
      if (k(), s.value?.issue) return;
      const M = L.value?.board_id;
      n().catch(() => {
      }), S = setTimeout(() => D(w, M), 80);
    }
    dt(k), ie(() => s.value?.tab, k);
    function D(w, M = L.value?.board_id, z) {
      if (!M || M !== L.value?.board_id) return;
      const Z = L.value.access.write;
      if (!z && Ie?.board === M && Ie.issue === w && Ie.writable === Z && Ie.sequence === Me.value) return;
      const Ae = Ra(C, M, w, Z, Me.value, z), le = { board: M, issue: w, writable: Z, sequence: Me.value, result: Ae };
      Ie = le, Ae.catch(() => {
        Ie === le && (Ie = void 0);
      });
    }
    function Te(w, M, z, Z) {
      const Ae = Ie;
      if (Ae?.board === w && Ae.issue === M && Ae.writable === z && Ae.sequence === Z)
        return Ae.result;
    }
    function qe(w, M) {
      k(), D(w, M), ae.openIssue(w, M);
    }
    function Je(w, M) {
      L.value && (Se.value = { board: L.value.board_id, item: w, assignee: M }), qe(w.id);
    }
    ie([ye, () => s.value?.issue], ([w, M]) => {
      w && M ? D(M, w) : (k(), Se.value = void 0);
    }, { flush: "sync" }), ie(() => L.value?.board_id, () => {
      Ie = void 0;
    }), ie(() => de.value && L.value?.board_id, (w, M, z) => {
      if (!w) return;
      const Z = oe.value?.ownerDocument.defaultView;
      if (!Z?.requestIdleCallback) return;
      let Ae = 0, le = !0;
      const Xe = Z.requestAnimationFrame(() => {
        Ae = Z.requestIdleCallback(() => {
          n().then(() => {
            le && (he.value = w);
          }, () => {
          });
        }, { timeout: 600 });
      });
      z(() => {
        le = !1, Z.cancelAnimationFrame(Xe), Z.cancelIdleCallback(Ae);
      });
    });
    const Ne = /* @__PURE__ */ new Map();
    ie(() => L.value?.board_id, () => Ne.clear());
    function Ve(w) {
      const M = L.value?.board_id;
      if (!M) return Promise.reject(new Error("No board is open."));
      let z = Ne.get(w);
      return z || (z = C.boardRead(M, "get", { item: { key: w } }).then((Z) => Z.item.id), z.catch(() => Ne.delete(w)), Ne.set(w, z)), z;
    }
    qa({ board: J(() => L.value?.board_id), schema: ge, resolve: Ve });
    const ft = J(() => L.value ? tn(ge.value?.extensions, L.value.access) : []), et = J(() => Qn(ge.value, L.value?.access)), Ye = J(() => et.value.find((w) => Ct(w) === s.value?.tab)), gt = { board: "Board", backlog: "Backlog" }, at = J(() => d.value.map((w) => ({
      value: w,
      label: gt[w] ?? y.value.find((M) => Bt(M) === w)?.title ?? et.value.find((M) => Ct(M) === w)?.title ?? w
    })));
    ie(s, () => {
      ue.value = !1, x.value = "";
    }), ie(() => s.value?.issue, (w) => {
      w !== $e.value?.item && ($e.value = void 0);
    });
    let we;
    ie(() => s.value?.issue, (w, M) => {
      if (w && !M) {
        const z = oe.value?.getRootNode();
        let Z = z instanceof ShadowRoot || z instanceof Document ? z.activeElement : void 0;
        if (Z && oe.value?.contains(Z)) {
          for (; Z.shadowRoot?.activeElement; ) Z = Z.shadowRoot.activeElement;
          Z instanceof HTMLElement && (we = Z);
        }
      } else if (!w) {
        const z = we;
        we = void 0, Ze(() => {
          z?.isConnected && z.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), ie(() => L.value?.board_id, () => {
      B.value = !1, R.value = void 0;
    });
    let ne = !1;
    Tn(() => {
      ne && (Pe ? l(void 0, !0) : ae.refresh(!0)), ne = !0;
    });
    function l(w, M = !1, z) {
      Pe?.invalidate(w, M, z);
    }
    function p() {
      Pe ? l(void 0, !0) : ae.refresh(!0);
    }
    function h(w) {
      ut(w) && l(void 0, !0);
    }
    function P({ detail: w, plan: M }) {
      $e.value = { item: w.item.id, plan: M }, Je(w.item);
    }
    function I(w) {
      const { id: M, key: z, type: Z, state: Ae, version: le } = w;
      return { id: M, key: z, type: Z, state: Ae, version: le, values: { title: Sa(w) } };
    }
    function _(w, M, z) {
      l(M, !1, z), D(w, L.value?.board_id, z), qe(w);
    }
    function H() {
      R.value = L.value?.board_id, B.value = !0;
    }
    function Q() {
      V.value = !0, X.value = !0;
    }
    async function se(w) {
      const M = ae.links()?.[w];
      if (M)
        try {
          await navigator.clipboard.writeText(new URL(M, document.baseURI).href), x.value = w === "board" ? "Board link copied." : "Issue link copied.";
        } catch {
          x.value = "Could not copy the link.";
        }
    }
    return (w, M) => (v(), T("section", {
      ref_key: "surface",
      ref: te,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": ue.value,
      "data-issue-open": !!(me.value && s.value?.issue)
    }, [
      U(Ao, {
        boards: r(Ce),
        active: r(L),
        summary: We.value?.boardSummary,
        tab: s.value?.tab,
        tabs: at.value,
        panel: r(c),
        "has-more": r(j),
        paging: r(N),
        "page-error": r(Y) ? r(nt)(r(Y)).message : void 0,
        "issue-open": !!s.value?.issue,
        compact: E.value,
        refreshing: r(b),
        onSelect: r(ae).select,
        onLoadMore: r(ae).loadMore,
        onCreate: Q,
        onCopy: se,
        onTab: r(ae).openTab,
        onDensity: M[1] || (M[1] = (z) => E.value = !E.value),
        onRefresh: p
      }, qn({ _: 2 }, [
        de.value && r(L) ? {
          name: "open-key",
          fn: _e(() => [
            (v(), G(Eo, {
              key: r(L).board_id,
              prefix: r(ge)?.key_prefix ?? r(L).key_prefix,
              resolve: Ve,
              onOpen: qe
            }, null, 8, ["prefix"]))
          ]),
          key: "0"
        } : void 0,
        de.value && fe.value ? {
          name: "filters",
          fn: _e(() => [
            ee("div", {
              ref_key: "filterHost",
              ref: be,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "1"
        } : void 0,
        de.value && r(L) && r(ge) && r(L).access.write ? {
          name: "create-issue",
          fn: _e(() => [
            U(r(Le), {
              type: "button",
              label: "Create issue",
              onClick: H
            }, {
              icon: _e(({ class: z }) => [
                U(r(ze), {
                  icon: "tabler:plus",
                  class: Qe(z),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }),
            R.value === r(L).board_id ? (v(), G(r(t), {
              visible: B.value,
              "onUpdate:visible": M[0] || (M[0] = (z) => B.value = z),
              key: r(L).board_id,
              board: r(L),
              schema: r(ge),
              work: r(C),
              onCreated: _,
              onDenied: h
            }, null, 8, ["visible", "board", "schema", "work"])) : K("", !0)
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
          ref: oe,
          class: "kanban-main",
          inert: ue.value || void 0
        }, [
          ee("div", {
            id: r(c),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": s.value?.tab ?? "Board"
          }, [
            x.value && !s.value?.issue ? (v(), T("div", Wo, ve(x.value), 1)) : K("", !0),
            r($) ? (v(), T("div", Do, [
              U(r(ze), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              ee("span", null, ve(r(nt)(r($)).message), 1),
              U(r(Le), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: M[2] || (M[2] = (z) => r(Pe) ? p() : r(ae).refresh(!0))
              })
            ])) : K("", !0),
            s.value ? r(A) ? (v(), G(_t, {
              key: 3,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "This board is no longer available in Kanban.",
              hint: "It was deleted, or it is not shared with you. Choose another board above."
            })) : !de.value && r(b) ? (v(), T("div", Ko, [
              U(zn, {
                variant: s.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: E.value
              }, null, 8, ["variant", "compact"])
            ])) : r(L) && !r(ge) && !r($) ? (v(), T("div", Ho, [
              M[9] || (M[9] = lt(" Work has not finished setting up this board. ", -1)),
              U(r(Le), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: M[3] || (M[3] = (z) => r(ae).refresh(!0))
              })
            ])) : !r(L) && !r($) ? (v(), G(_t, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: Q
            })) : de.value && s.value && r(L) && r(ge) ? (v(), T(Re, { key: 7 }, [
              (v(), G(Kt, { max: 3 }, [
                (v(), G(r(vo), {
                  ref_key: "views",
                  ref: We,
                  key: r(L).board_id,
                  board: r(L),
                  schema: r(ge),
                  route: s.value,
                  work: r(C),
                  "first-view": r(Ue),
                  "read-view": r(He),
                  "shared-view": ke.value,
                  sequence: Me.value,
                  "field-control": r(a),
                  "use-principal-names": r(Ta),
                  invalidate: l,
                  compact: E.value,
                  "filter-host": be.value,
                  "open-issue-state": Fe.value,
                  onOpenIssue: Je,
                  onMoveForm: P,
                  onCreateIssue: H,
                  onPrefetchIssue: O,
                  onCancelPrefetch: k
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              s.value && r(Gt)(s.value.tab) && r(F) ? (v(), T("div", Jo, [
                ee("span", null, ve(r(nt)(r(F)).message), 1),
                U(r(Le), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: M[4] || (M[4] = (z) => r(ae).refresh(!0))
                })
              ])) : xe.value ? (v(), T("div", Go, " This view is not enabled for this board. ")) : (v(), G(Kt, {
                key: r(L).board_id,
                max: 2
              }, [
                Ye.value ? (v(), G(La, {
                  key: Ye.value.id,
                  placement: Ye.value,
                  board: r(L),
                  sequence: Me.value,
                  onOpen: qe,
                  onChanged: l
                }, null, 8, ["placement", "board", "sequence"])) : K("", !0)
              ], 1024))
            ], 64)) : K("", !0) : (v(), T("div", Uo, "This Kanban link is not valid."))
          ], 8, No)
        ], 8, jo),
        s.value?.issue ? (v(), T("div", Yo, ve(x.value), 1)) : K("", !0),
        de.value && s.value && r(L) && r(ge) ? (v(), T(Re, { key: 1 }, [
          ye.value ? (v(), G(r(o), {
            ref_key: "drawer",
            ref: me,
            key: ye.value,
            board: r(L),
            schema: r(ge),
            work: r(C),
            surface: ce.value,
            "initial-issue": Te,
            issue: s.value.issue,
            "summary-item": Be.value?.item,
            "summary-assignee": Be.value?.assignee,
            sequence: Me.value,
            "planned-move": pe.value,
            "full-page": ue.value,
            "copy-status": x.value,
            onClose: r(ae).closeIssue,
            onOpen: qe,
            onChanged: l,
            onDenied: h,
            onCopy: M[5] || (M[5] = (z) => se("issue")),
            onMoveFinished: M[6] || (M[6] = (z) => $e.value = void 0),
            onFullPage: M[7] || (M[7] = (z) => ue.value = z)
          }, {
            extensions: _e(({ issue: z }) => [
              U(r(mo), {
                board: r(L).board_id,
                item: I(z),
                placements: ft.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : K("", !0)
        ], 64)) : K("", !0)
      ], 512),
      U(ko),
      V.value ? (v(), G(r(i), {
        key: 0,
        visible: X.value,
        "onUpdate:visible": M[8] || (M[8] = (z) => X.value = z),
        work: r(C),
        onCreated: r(ae).created
      }, null, 8, ["visible", "work", "onCreated"])) : K("", !0)
    ], 8, Vo));
  }
}), Zo = { rootComponent: Xo, plugins: [na] }, Ps = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: Zo
}, Symbol.toStringTag, { value: "Module" }));
export {
  pi as A,
  zn as B,
  Vn as C,
  Ra as D,
  Ss as E,
  ks as F,
  At as G,
  Is as H,
  fs as I,
  ka as J,
  Cs as K,
  vs as L,
  nt as M,
  Ya as N,
  Ps as O,
  Ge as W,
  ci as _,
  Ms as a,
  Rs as b,
  hs as c,
  Ia as d,
  mi as e,
  $a as f,
  Ts as g,
  Ta as h,
  bs as i,
  $s as j,
  So as k,
  Sn as l,
  Mn as m,
  ut as n,
  Ot as o,
  Ht as p,
  qs as q,
  ps as r,
  gs as s,
  Sa as t,
  ms as u,
  Jt as v,
  ht as w,
  ys as x,
  ws as y,
  xs as z
};
