import { u as Tn, a as ea, b as ta, P as na } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as je, openBlock as b, createElementBlock as _, createElementVNode as Q, normalizeClass as Qe, createVNode as K, unref as s, toDisplayString as ve, renderSlot as _t, createTextVNode as lt, createCommentVNode as J, createBlock as Y, createSlots as _n, withCtx as Pe, shallowRef as re, ref as D, onScopeDispose as dt, shallowReactive as aa, watch as ie, inject as ia, provide as oa, resolveDynamicComponent as qn, Fragment as qe, renderList as De, computed as G, onErrorCaptured as sa, mergeProps as Rn, h as an, nextTick as Ze, useId as Lt, onMounted as ra, Teleport as Qt, normalizeStyle as wt, isMemoSame as la, withDirectives as pt, vShow as qt, withModifiers as bt, defineAsyncComponent as mt, onDeactivated as ua, onActivated as ca, KeepAlive as Kt, withKeys as da } from "vue";
import { api as Pn, on, loadByTagName as An } from "@wippy-fe/proxy";
import { Icon as ze } from "@iconify/vue";
import Le from "primevue/button";
import Ft from "primevue/select";
import vt from "primevue/skeleton";
import fa from "primevue/menu";
import va from "primevue/popover";
import ba from "primevue/tab";
import ma from "primevue/tablist";
import pa from "primevue/tabs";
import ha from "primevue/inputtext";
const ga = ["role"], ya = { class: "kx-empty-title" }, wa = {
  key: 0,
  class: "kx-empty-sub"
}, Pt = /* @__PURE__ */ je({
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
    return (t, a) => (b(), _("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      Q("div", {
        class: Qe(["kx-empty-ico", e.tone])
      }, [
        K(s(ze), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      Q("div", ya, ve(e.title), 1),
      e.hint || t.$slots.hint ? (b(), _("p", wa, [
        _t(t.$slots, "hint", {}, () => [
          lt(ve(e.hint), 1)
        ])
      ])) : J("", !0),
      e.cta ? (b(), Y(s(Le), {
        key: 1,
        label: e.cta,
        onClick: a[0] || (a[0] = (n) => t.$emit("cta"))
      }, _n({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Pe(({ class: n }) => [
            K(s(ze), {
              icon: e.ctaIcon,
              class: Qe(n),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : J("", !0)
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
      const v = f?.response;
      throw new Ge(v?.data, v?.status);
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
function bs(e, t, a) {
  const n = re([]), o = re(), i = re(), u = D(!1), c = D(!1), f = D(!1), v = At();
  let r = !1;
  function x() {
    v(), n.value = [], o.value = void 0, i.value = void 0, u.value = !1, c.value = !1, f.value = !1;
  }
  async function C(j = !1) {
    const F = j ? o.value : void 0;
    if (j && (f.value || F === void 0)) return;
    const B = v();
    r = j, f.value = !0, i.value = void 0;
    try {
      const q = await e(F);
      if (!B()) return;
      const k = new Map((j ? n.value : []).map((E) => [t(E), E]));
      for (const E of ht(q.rows)) k.set(t(E), E);
      n.value = Array.from(k.values()), o.value = q.after, c.value = q.incomplete === !0, u.value = !0;
    } catch (q) {
      if (!B()) return;
      ut(q) && (n.value = [], o.value = void 0, u.value = !1, c.value = !1, a?.(q)), i.value = q;
    } finally {
      B() && (f.value = !1);
    }
  }
  return dt(x), { rows: n, after: o, error: i, pending: f, loaded: u, incomplete: c, reset: x, load: C, retry: () => C(r) };
}
const ms = 20, ps = ["description", "acceptance_criteria"], Bn = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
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
  const o = t.access.write && ht(t.transitions).find((v) => v.id === a && v.region === n);
  if (!o) return;
  const i = e.item_types.find((v) => v.id === t.item.type), c = e.processes.find((v) => v.id === i?.process)?.states.find((v) => v.id === o.to), f = new Set([...ht(o.require), ...c?.require ?? []].filter((v) => !Ht(t.item.values[v])));
  return e.fields.filter((v) => f.has(v.code) && t.field_edit?.[v.code] !== "field_denied" && (t.field_edit?.[v.code] === "editable" || v.transition_only));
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
  const { type: n, state: o } = t.item, i = e.processes.find((x) => x.id === e.item_types.find((C) => C.id === n)?.process), u = ht(i?.transitions), c = ht(t.transitions).filter((x) => !u.some((C) => C.id === x.id && C.preparer)), f = c.map((x) => ({ edge: x }));
  if (!i) return f;
  const v = new Set(i.states.flatMap(({ run: x }) => [x?.on_pass, x?.on_fail, x?.on_cancel, x?.on_exhausted])), r = typeof o == "string" ? [[void 0, o]] : Object.entries(o);
  for (const [x, C] of r) {
    const j = i.states.find((F) => F.id === C)?.kind;
    for (const F of u) {
      if (F.preparer || F.people === !1 || F.people !== !0 && (F.auto || v.has(F.id)) || !F.any && !ht(F.from).includes(C) || c.some((k) => k.id === F.id && k.region === x)) continue;
      const q = j !== "gate" && j !== "parallel" && F.when?.rel === "blocks" && F.when.dir === "inward" && F.when.q === "some";
      f.push({ edge: { ...F, region: x }, reason: Ma(F, j, a), ...q ? { needsBlocker: q } : {} });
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
        const { data: v } = await Pn.post("/api/v1/principals/resolve", { refs: f.map((r) => i.get(r)) });
        if (!v?.success || !Array.isArray(v.principals)) continue;
        for (const r of v.principals)
          f.includes(a(r)) && r.label && r.label !== r.id && t.set(a(r), r.label);
      } catch {
      } finally {
        for (const v of f) n.delete(v);
      }
    }
  }, { immediate: !0 }), (o) => {
    const i = ln(o);
    return i ? t.get(a(i)) : void 0;
  };
}
const En = Symbol("kanban-markdown");
function _a(e) {
  oa(En, e);
}
function Is() {
  const e = ia(En);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function qa(e, t, a, n = !1, o, i) {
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
async function _s(e, t, a) {
  return Ra(await e.boardRead(t, "query", a));
}
function Ra(e) {
  if (e.reindexing || e.incomplete) throw new Ge({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function qs(e, t, a) {
  return e.boardRead(t, "apply", { ...a, mode: "atomic" }).then(Ca);
}
function Ln(e) {
  let t, a, n = !1, o = !1, i = !1, u = !1, c = -1 / 0, f;
  function v() {
    u || i || !o || f !== void 0 || (f = setTimeout(async () => {
      f = void 0, o = !1, i = !0, c = Date.now();
      const C = { minSeq: t, revalidate: n, ...a ? { token: a.value } : {} };
      a = void 0, n = !1;
      try {
        await e(C);
      } finally {
        i = !1, v();
      }
    }, a ? 0 : Math.max(0, 1e3 - (Date.now() - c))));
  }
  function r(C, j = !1, F) {
    C !== void 0 && (!Number.isSafeInteger(C) || C < 0) || !j && !F && C !== void 0 && t !== void 0 && C <= t || (F && (C ?? 0) >= (a?.seq ?? 0) && (a = { value: F, seq: C ?? 0 }, clearTimeout(f), f = void 0), n ||= j, C !== void 0 && (t = Math.max(t ?? 0, C)), o = !0, v());
  }
  function x() {
    u = !0, clearTimeout(f);
  }
  return { invalidate: r, stop: x };
}
function xt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Pa(e, t) {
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
      meta: Pa(xt(i.meta) ? i.meta : {}),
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
    const a = e, n = t, o = D(), i = D(!1), u = D(!1);
    ie(() => a.placement.tag, async (v, r, x) => {
      let C = !0;
      if (x(() => {
        C = !1;
      }), o.value = void 0, u.value = !1, i.value = !!v, !!v)
        try {
          await An(v), C && (o.value = v);
        } catch {
          C && (u.value = !0);
        } finally {
          C && (i.value = !1);
        }
    }, { immediate: !0 });
    function c(v) {
      typeof v.detail?.itemId == "string" && v.detail.itemId && n("open", v.detail.itemId);
    }
    function f(v) {
      const r = v.detail?.seq;
      n("changed", typeof r == "number" && Number.isSafeInteger(r) && r >= 0 ? r : void 0);
    }
    return (v, r) => o.value && !u.value ? (b(), Y(qn(o.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: c,
      onBoardChanged: f,
      onError: r[0] || (r[0] = (x) => u.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : i.value ? (b(), _("p", Oa, "Loading " + ve(e.placement.title) + "…", 1)) : (b(), _("p", Ea, ve(e.placement.title) + " is temporarily unavailable.", 1));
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
    return (t, a) => (b(), _("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      Q("span", za, ve(e.label), 1),
      e.variant === "board" ? (b(), _("div", Va, [
        (b(), _(qe, null, De(5, (n) => Q("div", {
          key: n,
          class: "kanban-skeleton-lane"
        }, [
          Q("div", ja, [
            K(s(vt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          Q("div", Na, [
            (b(), _(qe, null, De(4, (o) => K(s(vt), {
              key: o,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (b(), _("div", Wa, [
        K(s(vt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (b(), _(qe, null, De(6, (n) => K(s(vt), {
          key: n,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        K(s(vt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (b(), _("div", Da, [
        (b(!0), _(qe, null, De(e.rows, (n) => (b(), Y(s(vt), {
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
  const a = Ua(t), n = Vt(e.compiled.item_types).filter((r) => a ? a.has(r.id) : !r.plugin), o = new Set(n.map((r) => r.process)), i = Vt(e.compiled.processes), u = /* @__PURE__ */ new Set(), c = i.filter((r) => o.has(r.id)).flatMap((r) => r.states).filter((r) => !u.has(r.id) && !!u.add(r.id)), f = Vt(e.compiled.fields), v = f.find((r) => r.code === "priority");
  return {
    itemTypes: n,
    statuses: c,
    fields: f,
    definitions: i,
    typeLabels: Object.fromEntries(n.map((r) => [r.id, r.title])),
    statusLabels: Object.fromEntries(c.map((r) => [r.id, r.name || r.id])),
    priorityLabels: Object.fromEntries((v?.options ?? []).map((r) => [r.id, r.label ?? r.id]))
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
    const r = await e.boardRead(t, "list_views", { limit: 50, after: o });
    for (const x of Array.isArray(r.views) ? r.views : []) {
      if (!("view" in x)) continue;
      const C = x.view?.type;
      (C === "kanban_board" || C === "kanban_backlog") && !a.has(C) && a.set(C, x), Ja.has(C) && !x.view.boards && Bt(x) && n.push(x);
    }
    o = r.after, i = !o;
  }
  async function f() {
    u ??= c().finally(() => {
      u = void 0;
    }), await u;
  }
  async function v(r) {
    for (; !a.has(r) && !i; ) await f();
    const x = a.get(r);
    if (x) {
      if (x.view.boards || r === "kanban_board" && x.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return x;
    }
    throw new Error(r === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
  }
  return Object.assign(v, {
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
    const a = e, n = t, o = D(), i = D(!1), u = G(() => Object.fromEntries(Object.entries(a.input).map(([c, f]) => [
      "^" + c,
      f != null && typeof f == "object" ? JSON.stringify(f) : f
    ])));
    return ie(() => a.placement.tag, async (c, f, v) => {
      let r = !0;
      if (v(() => {
        r = !1;
      }), o.value = void 0, i.value = !1, !!c)
        try {
          await Xa(c), r && (o.value = c);
        } catch {
          r && (i.value = !0);
        }
    }, { immediate: !0 }), sa(() => (i.value = !0, !1)), (c, f) => o.value && !i.value ? (b(), Y(qn(o.value), Rn({ key: 0 }, u.value, {
      onWorkFilter: f[0] || (f[0] = (v) => n("filter", v.detail))
    }), null, 16)) : J("", !0);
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
function bn(e) {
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
    const t = e, a = G(() => t.name || "Assigned"), n = G(() => si(t.name));
    return (o, i) => e.text ? (b(), _("span", li, [
      Q("span", {
        class: Qe(["kanban-assignee", "kanban-tone-" + s(bn)(e.id)]),
        "aria-hidden": "true"
      }, [
        n.value ? (b(), _(qe, { key: 0 }, [
          lt(ve(n.value), 1)
        ], 64)) : (b(), Y(s(ct), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      Q("span", null, ve(a.value), 1)
    ])) : (b(), _("span", {
      key: 1,
      class: Qe(["kanban-assignee", "kanban-tone-" + s(bn)(e.id)]),
      title: a.value,
      role: "img",
      "aria-label": a.value
    }, [
      n.value ? (b(), _(qe, { key: 0 }, [
        lt(ve(n.value), 1)
      ], 64)) : (b(), Y(s(ct), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, ui));
  }
}), di = {
  key: 0,
  class: "kanban-priority-label"
}, fi = ["data-priority"], vi = ["data-priority", "aria-label", "title"], bi = /* @__PURE__ */ je({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, a) => e.text ? (b(), _("span", di, [
      Q("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        K(s(ct), {
          name: s(Xt)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, fi),
      lt(" " + ve(e.label ?? e.priority), 1)
    ])) : (b(), _("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      K(s(ct), {
        name: s(Xt)[e.priority] ?? "tabler:flag"
      }, null, 8, ["name"])
    ], 8, vi));
  }
}), mi = ["data-type", "aria-label", "title"], pi = /* @__PURE__ */ je({
  __name: "IssueType",
  props: {
    type: {},
    label: {}
  },
  setup(e) {
    return (t, a) => (b(), _("span", {
      class: "kanban-card-type",
      role: "img",
      "data-type": e.type,
      "aria-label": e.label ?? e.type,
      title: e.label ?? e.type
    }, [
      K(s(ct), {
        name: s(oi)(e.type)
      }, null, 8, ["name"])
    ], 8, mi));
  }
}), hi = ["data-key", "data-card-id", "data-compact", "aria-busy"], gi = ["tabindex", "aria-label", "title"], yi = { dir: "auto" }, wi = { class: "kanban-card-meta" }, ki = ["title"], xi = {
  key: 1,
  class: "kanban-card-badges"
}, Si = ["title"], $i = ["title"], Mi = { key: 0 }, Ci = ["title", "aria-label"], Ii = ["tabindex", "aria-label", "aria-describedby", "disabled"], mn = /* @__PURE__ */ je({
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
    const a = e, n = t, o = G(() => Ot(a.item)), i = G(() => Kn(a.placements, a.item.type).visible), u = G(() => typeof a.item.values.priority == "string" ? a.item.values.priority : void 0), c = G(() => Jt(a.item.values.assignee)), f = G(() => {
      const v = a.item.values.labels;
      return Array.isArray(v) ? v.filter((r) => typeof r == "string") : [];
    });
    return (v, r) => (b(), _("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: r[6] || (r[6] = (x) => n("prefetch")),
      onPointerleave: r[7] || (r[7] = (x) => n("cancelPrefetch"))
    }, [
      Q("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + o.value,
        title: o.value,
        onFocus: r[0] || (r[0] = (x) => {
          n("focus"), n("prefetch");
        }),
        onBlur: r[1] || (r[1] = (x) => n("cancelPrefetch")),
        onClick: r[2] || (r[2] = (x) => n("open"))
      }, [
        Q("span", yi, ve(o.value), 1)
      ], 40, gi),
      Q("div", wi, [
        K(pi, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        Q("span", {
          class: "kanban-card-key",
          title: e.item.key
        }, ve(e.item.key), 9, ki),
        u.value ? (b(), Y(bi, {
          key: 0,
          priority: u.value,
          label: e.context.priorityLabels[u.value]
        }, null, 8, ["priority", "label"])) : J("", !0),
        i.value.length || f.value.length || e.parent ? (b(), _("div", xi, [
          e.parent ? (b(), _("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + s(Ot)(e.parent)
          }, [
            Q("span", null, ve(e.parent.key), 1)
          ], 8, Si)) : f.value.length ? (b(), _("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + f.value.join(", ")
          }, [
            Q("span", null, ve(f.value[0]), 1),
            f.value.length > 1 ? (b(), _("b", Mi, "+" + ve(f.value.length - 1), 1)) : J("", !0)
          ], 8, $i)) : J("", !0),
          (b(!0), _(qe, null, De(i.value, (x) => (b(), Y(Et, {
            key: x.id,
            placement: x,
            input: { item: s(Jn)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : J("", !0),
        typeof e.item.values.story_points == "number" ? (b(), _("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, ve(e.item.values.story_points), 9, Ci)) : J("", !0),
        c.value ? (b(), Y(ci, {
          key: 3,
          id: c.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : J("", !0)
      ]),
      e.writable ? (b(), _("button", {
        key: 0,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-card-menu",
        tabindex: e.tabIndex,
        "aria-label": "Move " + e.item.key,
        "aria-describedby": e.moveHelp,
        "aria-haspopup": "menu",
        disabled: e.pending,
        title: "Drag to move, or click for move options",
        onPointerdown: r[3] || (r[3] = (x) => n("pointer", x)),
        onKeydown: r[4] || (r[4] = (x) => n("pickup", x)),
        onClick: r[5] || (r[5] = (x) => n("menu", x))
      }, [
        K(s(ct), { name: "tabler:grip-vertical" })
      ], 40, Ii)) : J("", !0)
    ], 40, hi));
  }
}), Xn = 8;
function Ti(e, t, a, n, o) {
  const i = Math.max(0, Math.floor(e / a) - 1), u = Math.min(n, i + Xn, Math.ceil((e + t) / a) + 1);
  return Array.from({ length: Math.max(0, u - i) }, (f, v) => v + i);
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
function Rt(e, t) {
  return nn(t, (a) => t.tops[a] + t.heights[a] > e);
}
function _i(e, t) {
  return nn(t, (a) => t.tops[a] + t.heights[a] / 2 > e);
}
function qi(e, t, a) {
  const n = a.tops.length, o = Math.max(0, Rt(e, a) - 1), i = Math.min(n, nn(a, (u) => a.tops[u] >= e + t) + 1);
  return Array.from({ length: Math.max(0, i - o) }, (u, c) => c + o);
}
function Ri(e, t, a, n, o, i = "after") {
  if (e === o) return;
  const u = n.filter((x) => x !== e), c = o === void 0 ? -1 : u.indexOf(o);
  if (o !== void 0 && c < 0) return;
  const f = c < 0 ? u.length : c + (i === "after" ? 1 : 0), v = u[f], r = u[f - 1];
  if (!(t === a && (n.indexOf(e) === f || !v && !r)))
    return { item: e, source: t, target: a, ...r ? { after: r } : {}, ...v ? { before: v } : {} };
}
const st = (e, t, a) => Math.max(t, Math.min(a, e)), St = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", Nt = (e) => ({ x: e.clientX, y: e.clientY });
function hn(e, t, a) {
  const n = Math.min(48, (a - t) / 3);
  return e < t + n ? -Math.round(18 * st((t + n - e) / n, 0, 1)) : e > a - n ? Math.round(18 * st((e - a + n) / n, 0, 1)) : 0;
}
function Pi(e) {
  const t = re(), a = D(), n = re(), o = re(), i = D(!1), u = D(""), c = D(!1);
  let f, v = 0, r, x, C, j, F = !1;
  const B = (d) => e.columns().find((m) => m.id === d), q = (d) => e.columns().findIndex((m) => m.id === d), k = (d) => e.columnElement(q(d))?.querySelector(".kanban-column-body");
  function E(d) {
    C = d, a.value ? a.value.style.transform = St(d) : o.value && (o.value = { ...o.value, transform: St(d) });
  }
  function ue(d) {
    C = { x: d.left, y: d.top }, o.value = { width: d.width + "px", height: d.height + "px", transform: St(C) };
  }
  function te(d) {
    const m = t.value;
    !m || m.target.column === d.column && m.target.row === d.row || (t.value = { ...m, target: d }, m.target.column !== d.column && e.hold([.../* @__PURE__ */ new Set([m.source.column, d.column])]), u.value = B(d.column)?.title + ", position " + (d.row + 1) + ".");
  }
  function ce(d, m, $, A) {
    t.value = { item: d, source: m, target: m, keyboard: A }, n.value = d, ue($), e.hold([m.column]), u.value = "Picked up " + d.key + ". " + B(m.column)?.title + ", position " + (m.row + 1) + ".", A && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function oe(d, m, $) {
    if (d.button !== 0 || !d.isPrimary || f || t.value || c.value || !e.canMove($.id)) return;
    const A = d.currentTarget.closest("[data-card-id]");
    if (!A) return;
    const N = Nt(d);
    f = {
      id: d.pointerId,
      source: m,
      item: $,
      rect: A.getBoundingClientRect(),
      start: N,
      point: N,
      overBoard: !0,
      rtl: getComputedStyle(A).direction === "rtl"
    };
  }
  function me(d) {
    const m = f;
    if (!(!m || d.pointerId !== m.id)) {
      if (m.point = Nt(d), !t.value) {
        if (Math.hypot(m.point.x - m.start.x, m.point.y - m.start.y) < 5) return;
        e.viewport.value?.setPointerCapture(m.id), ce(m.item, m.source, m.rect, !1);
      }
      v || (v = requestAnimationFrame(be));
    }
  }
  function We(d, m) {
    const $ = e.viewport.value;
    if (!$) return;
    const { x: A, y: N } = d.point, W = $.getBoundingClientRect();
    if (d.overBoard = A >= W.left && A <= W.right && N >= W.top && N <= W.bottom, !d.overBoard) return;
    const X = $.scrollLeft, de = d.rtl ? W.right - A - X : A - W.left + X, ke = st(Math.floor(de / e.columnStride()), 0, e.columns().length - 1), xe = e.columns()[ke], fe = e.columnElement(ke)?.querySelector(".kanban-column-body");
    if (!xe || !fe) return;
    const he = fe.getBoundingClientRect(), ye = fe.scrollTop, Se = N - he.top - e.rowGap() + ye, Be = e.rows(xe.id), Ie = m.target.column === xe.id ? m.target.row : Be.tops.length, S = _i(Se, Be);
    te({ column: xe.id, row: S > Ie ? S - 1 : S });
    const w = hn(A, W.left, W.right), O = hn(N, he.top, W.bottom), U = w ? $.scrollWidth - $.clientWidth : 0, Te = w ? st(X + w, d.rtl ? -U : 0, d.rtl ? 0 : U) : X, _e = O ? st(ye + O, 0, fe.scrollHeight - fe.clientHeight) : ye;
    return { viewport: $, scroll: fe, oldX: X, oldY: ye, nextX: Te, nextY: _e };
  }
  function be() {
    v = 0;
    const d = f, m = t.value;
    if (!d || !m) return;
    const $ = We(d, m);
    if (Fe(d), !$) return;
    const { oldX: A, oldY: N, nextX: W, nextY: X } = $;
    A !== W && ($.viewport.scrollLeft = W), N !== X && ($.scroll.scrollTop = X), (A !== W || N !== X) && (v = requestAnimationFrame(be));
  }
  function Fe(d) {
    E({
      x: d.rect.left + d.point.x - d.start.x,
      y: d.rect.top + d.point.y - d.start.y
    });
  }
  function Me() {
    f && e.viewport.value?.hasPointerCapture(f.id) && e.viewport.value.releasePointerCapture(f.id), f = void 0, cancelAnimationFrame(v), v = 0;
  }
  function $e(d) {
    const m = f;
    if (!m || d.pointerId !== m.id) return;
    const $ = t.value;
    $ && d.type === "pointerup" && (m.point = Nt(d), We(m, $), Fe(m)), Me(), $ && (d.type === "pointerup" && m.overBoard ? Ue() : L());
  }
  function pe(d) {
    const m = k(d.column);
    if (!m) return;
    const $ = m.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!$) return;
    const A = e.rows(d.column), N = $.top + (A.tops[d.row] ?? A.size), W = m.getBoundingClientRect(), X = e.viewport.value?.getBoundingClientRect();
    if (!(!X || N + (A.heights[d.row] ?? 0) < W.top || N > W.bottom || $.right < X.left || $.left > X.right))
      return { x: $.left, y: N };
  }
  async function Re(d) {
    const m = a.value;
    if (!m || r?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const $ = d ? { transform: St(d) } : { opacity: 0 };
    x?.cancel(), x = m.animate([{ transform: St(C) }, $], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await x.finished.catch(() => {
    }), d && E(d), x?.cancel();
  }
  function ae(d, m, $) {
    const N = $.items.filter((W) => W.id !== d.item.id)[d.target.row];
    return Ri(
      d.item.id,
      m.state,
      $.state,
      $.items.map((W) => W.id),
      N?.id,
      N ? "before" : "after"
    );
  }
  function Ce() {
    o.value = void 0, n.value = void 0, i.value = !1;
  }
  async function L(d = !0) {
    const m = t.value;
    if (!m || c.value) return;
    Me(), c.value = !0, t.value = void 0, e.hold([]), await Ze(), await Re(pe(m.source)), Ce(), u.value = "Move cancelled.", c.value = !1;
    const $ = B(m.source.column);
    d && m.keyboard && $ && await e.focus(m.item.id, $.state);
  }
  function ge() {
    const d = t.value;
    if (!j || !d) return;
    const m = B(d.source.column), $ = B(d.target.column);
    (!m || !$ || (j.sequence === void 0 ? m !== j.source && $ !== j.target : (m.asOf ?? -1) >= j.sequence && ($.asOf ?? -1) >= j.sequence)) && (t.value = void 0, j = void 0, c.value = !1);
  }
  ie(e.columns, ge);
  async function Ue() {
    const d = t.value;
    if (!d || c.value) return;
    const m = B(d.source.column), $ = B(d.target.column), A = m && $ && ae(d, m, $);
    if (!m || !$ || !A || !e.canMove(d.item.id)) {
      await L();
      return;
    }
    c.value = !0;
    const N = pe(d.target);
    t.value = { ...d, placed: !0 }, e.hold([]);
    const W = e.move(A);
    await Ze(), await Re(N), i.value = !0;
    const X = await W;
    if (!F) {
      if (X.status === "applied") {
        Ce(), u.value = "Moved " + d.item.key + " to " + $.title + ".", j = { sequence: X.sequence, source: m, target: $ }, ge(), d.keyboard && await e.focus(d.item.id, $.state);
        return;
      }
      i.value = !1, t.value = void 0, await Ze(), await Re(pe(d.source)), Ce(), u.value = X.status === "fields" ? "Complete the required fields to move " + d.item.key + "." : "Move refused. " + d.item.key + " returned to " + m.title + ".", c.value = !1, d.keyboard && X.status !== "fields" && await e.focus(d.item.id, m.state);
    }
  }
  function He(d, m, $) {
    if (d.key !== " " || t.value || c.value || !e.canMove($.id)) return;
    const A = d.currentTarget.closest("[data-card-id]");
    A && (d.preventDefault(), d.stopPropagation(), ce($, m, A.getBoundingClientRect(), !0));
  }
  async function g(d) {
    const m = t.value;
    if (!m?.keyboard || m.placed || c.value) return;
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
    const A = $ === "ArrowLeft" || $ === "ArrowRight", N = $ === "ArrowLeft" || $ === "ArrowUp" ? -1 : 1, W = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", X = q(m.target.column), de = e.columns()[st(X + (A ? N * (W ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!de) return;
    const ke = st(m.target.row + (A ? 0 : N), 0, de.items.length - +(de.id === m.source.column));
    te({ column: de.id, row: ke }), await e.reveal(de.id, ke);
    const xe = pe({ column: de.id, row: ke });
    xe && t.value?.target.column === de.id && t.value.target.row === ke && E(xe);
  }
  function T(d) {
    d.key !== "Escape" || !t.value || c.value || (d.preventDefault(), d.stopPropagation(), L());
  }
  function z() {
    t.value && !c.value ? L(!1) : f && Me();
  }
  return ie([e.viewport, e.active], ([d, m], $, A) => {
    const N = d?.ownerDocument.defaultView;
    !m || !N || (r = N, N.addEventListener("pointermove", me, { passive: !0 }), N.addEventListener("pointerup", $e), N.addEventListener("pointercancel", $e), N.addEventListener("keydown", T, !0), N.addEventListener("blur", z), A(() => {
      N.removeEventListener("pointermove", me), N.removeEventListener("pointerup", $e), N.removeEventListener("pointercancel", $e), N.removeEventListener("keydown", T, !0), N.removeEventListener("blur", z), Me(), t.value && !c.value && L(!1);
    }));
  }, { flush: "post" }), dt(() => {
    F = !0, Me(), x?.cancel(), e.hold([]);
  }), { pick: t, moving: c, lift: a, liftItem: n, liftBox: o, landing: i, announcement: u, begin: oe, pickup: He, keyboard: g, finish: Ue, start: ce, setTarget: te };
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
    const n = e, o = a, i = D(), u = D(), c = re([]), f = D(0), v = D(0), r = D(0), x = D(), C = re(/* @__PURE__ */ new Map()), j = Lt(), F = D(0), B = D(0), q = G(() => f.value <= 520), k = D(0);
    ie(f, (l) => {
      (!n.frozen || !k.value) && (k.value = l);
    }, { immediate: !0 });
    const E = G(() => Math.max(
      (q.value ? 260 : 216) + F.value,
      (k.value + F.value) / Math.min(5, n.columns.length || 1)
    )), ue = G(() => Math.max(f.value, E.value * n.columns.length - F.value)), te = G(() => {
      const l = n.openIssueState;
      if (!l) return -1;
      const p = typeof l == "string" ? [l] : Object.values(l);
      return n.columns.findIndex((h) => p.includes(h.state));
    });
    ie([te, f, E], ([l]) => {
      l >= 0 && f.value && ft(l);
    }, { flush: "post" });
    const ce = Pi({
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
    }), { pick: oe, moving: me, lift: We, liftItem: be, liftBox: Fe, landing: Me, announcement: $e } = ce, pe = re(/* @__PURE__ */ new Map());
    function Re(l) {
      const p = pe.value.get(l.id);
      if (p) return p;
      const h = E.value - F.value - 4 * B.value - 26, R = n.compact || Ot(l).length * Xi <= h ? 1 : 2;
      return Yi + R * Gi;
    }
    function ae(l) {
      const p = pn(l.items.map(Re), B.value), h = oe.value, R = h?.source.column === l.id, I = h?.target.column === l.id;
      let P = -1;
      if (h && (R || I && h.placed)) {
        const se = h.source.row;
        P = l.items[se]?.id === h.item.id ? se : l.items.findIndex((y) => y.id === h.item.id);
      }
      if (!h || P < 0 && !I) return { base: p, rows: p, remove: P, insertion: -1 };
      const H = p.heights.filter((se, y) => y !== P), ee = I ? Math.min(h.target.row, H.length) : -1;
      return ee >= 0 && H.splice(ee, 0, Re(h.item)), { base: p, rows: pn(H, B.value), remove: P, insertion: ee };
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
      for (const { target: h, borderBoxSize: R } of l) {
        const I = Ce.get(h), P = R[0]?.blockSize;
        !I || !P || pe.value.get(I) === P || (p ??= new Map(pe.value), p.set(I, P));
      }
      p && He(() => {
        pe.value = p;
      });
    }
    async function He(l) {
      const p = T.value.flatMap((I) => {
        const P = n.columns[I], H = he.get(P.id) ?? C.value.get(P.id) ?? 0;
        if (!H) return [];
        const { base: ee } = ae(P), se = Rt(H, ee);
        return se < ee.tops.length ? [{ id: P.id, item: P.items[se].id, within: H - ee.tops[se] }] : [];
      });
      l();
      const h = new Map(C.value);
      let R = !1;
      for (const { id: I, item: P, within: H } of p) {
        const ee = n.columns.find((M) => M.id === I), se = ee?.items.findIndex((M) => M.id === P) ?? -1;
        if (!ee || se < 0) continue;
        const y = ae(ee).base.tops[se] + H;
        y !== (he.get(I) ?? C.value.get(I)) && (he.delete(I), h.set(I, y), R = !0);
      }
      R && await ye(h);
    }
    const g = G((l) => {
      if (!f.value || !v.value) return [];
      const p = Ti(r.value, f.value, E.value, n.columns.length), h = oe.value ? [oe.value.source.column, oe.value.target.column].map((R) => n.columns.findIndex((I) => I.id === R)) : [];
      for (const R of new Set(h))
        if (!(R < 0 || p.includes(R))) {
          if (p.length === Xn) {
            const I = p.find((P) => P * E.value < r.value - E.value && !h.includes(P)) ?? [...p].reverse().find((P) => !h.includes(P));
            I !== void 0 && p.splice(p.indexOf(I), 1);
          }
          p.push(R);
        }
      return h.length && p.sort((R, I) => R - I), l?.length === p.length && p.every((R, I) => R === l[I]) ? l : p;
    }), T = re([]);
    let z = 0;
    function d() {
      z = 0;
      const l = g.value, p = T.value.filter((P) => l.includes(P)), h = l.filter((P) => !p.includes(P)), R = (P) => P * E.value < r.value + f.value && (P + 1) * E.value > r.value, I = [...h.filter(R), ...h.filter((P) => !R(P))].slice(0, gn);
      T.value = [...p, ...I].sort((P, H) => P - H), h.length > I.length && (z = requestAnimationFrame(d));
    }
    ie(g, (l) => {
      cancelAnimationFrame(z), z = 0, l.filter((h) => !T.value.includes(h)).length <= gn || !T.value.length || oe.value ? T.value = l : d();
    }, { immediate: !0 });
    const m = G(() => r.value === 0 ? n.columns[0]?.id : r.value >= ue.value - f.value - 1 ? n.columns.at(-1)?.id : n.columns[Math.round(r.value / E.value)]?.id), $ = G(() => n.columns.map((l) => ({ id: l.id, title: l.title + " (" + l.count + ")" }))), A = G(() => new Map(n.columns.flatMap((l) => l.items.map((p) => [p.id, p]))));
    function N(l) {
      return l.parent ? A.value.get(l.parent) : void 0;
    }
    const W = G(() => Object.fromEntries(n.context.statuses.map((l) => [l.id, Vn(l)]))), X = G(() => T.value.find((l) => n.columns[l].items.length > 0));
    let de, ke = 0, xe = 0, fe;
    const he = /* @__PURE__ */ new Map();
    ie(() => T.value.map((l) => n.columns[l].id).join("\0"), () => {
      o("visible", T.value.map((l) => n.columns[l].id));
    }, { immediate: !0 }), ie(() => n.columns, async (l, p) => {
      const h = new Map(C.value);
      for (const R of T.value) {
        const I = l[R], P = p.find((Z) => Z.id === I.id), H = Ve(R)?.querySelector(".kanban-column-body");
        if (!P || !H || P === I || !H.scrollTop || oe.value?.source.column === I.id || oe.value?.target.column === I.id) continue;
        const ee = ae(P).base, se = Rt(H.scrollTop, ee), y = P.items[se], M = y ? I.items.findIndex((Z) => Z.id === y.id) : -1;
        if (M < 0) continue;
        const V = H.scrollTop + ae(I).base.tops[M] - ee.tops[se];
        V !== H.scrollTop && h.set(I.id, V);
      }
      [...h].every(([R, I]) => C.value.get(R) === I) || await ye(h);
    }), ie([E, () => n.compact], () => He(() => {
      pe.value = /* @__PURE__ */ new Map();
      for (const l of Ce.keys())
        L?.unobserve(l), L?.observe(l);
    })), ra(() => {
      const l = i.value;
      if (!l) return;
      const p = () => {
        const h = getComputedStyle(l);
        B.value = parseFloat(h.rowGap) || 0, F.value = parseFloat(h.columnGap) || 0, f.value = l.clientWidth, v.value = l.clientHeight;
      };
      p(), L = new ResizeObserver(Ue);
      for (const h of Ce.keys()) L.observe(h);
      de = new ResizeObserver(([h]) => {
        !h || h.contentRect.width <= 0 || p();
      }), de.observe(l);
    }), ie(() => n.active, (l) => {
      l || (cancelAnimationFrame(xe), xe = 0, he.clear(), fe = void 0, ke++, u.value?.hide());
    }), dt(() => {
      de?.disconnect(), L?.disconnect(), cancelAnimationFrame(xe), cancelAnimationFrame(z), ke++;
    });
    async function ye(l) {
      C.value = l, await Ze();
      for (const p of T.value) {
        const h = Ve(p)?.querySelector(".kanban-column-body");
        h && (h.scrollTop = l.get(n.columns[p].id) ?? 0);
      }
    }
    const Se = G((l) => {
      const p = T.value.map(h);
      return l?.length === p.length && p.every((R, I) => R === l[I]) ? l : p;
      function h(R) {
        const I = n.columns[R], P = oe.value, H = P?.source.column === I.id, ee = P?.target.column === I.id, { base: se, rows: y, remove: M, insertion: V } = ae(I), Z = y.tops.length, Ae = qi(C.value.get(I.id) ?? 0, Math.max(0, v.value - 40), y), le = H || ee ? P : void 0, Xe = P?.placed ? Number(ee && M < 0) - Number(H && !ee && M >= 0) : 0, yt = I.count + Xe, Oe = Ae.map((Ke) => {
          const It = y.tops[Ke];
          if (Ke === V) return { row: Ke, top: It, shift: 0, item: P?.placed ? P.item : void 0 };
          const it = Ke - +(V >= 0 && Ke > V), zt = it + +(M >= 0 && it >= M);
          return { row: Ke, top: se.tops[zt], shift: It - se.tops[zt], item: I.items[zt] };
        }), Ee = l?.find((Ke) => Ke.index === R);
        return Ee && Ee.size === y.size && Ee.preview === le && Ee.rows.length === Oe.length && Oe.every((Ke, It) => {
          const it = Ee.rows[It];
          return it.row === Ke.row && it.item === Ke.item && it.top === Ke.top && it.shift === Ke.shift;
        }) ? Ee.column === I ? Ee : { ...Ee, column: I, count: yt } : { column: I, index: R, rows: Oe, window: Ae, size: y.size, slots: Z, count: yt, target: ee && !P?.placed, preview: le };
      }
    });
    function Be(l, p) {
      return x.value ? p.some(({ item: h }) => h?.id === x.value) ? x.value : "" : l === X.value ? "first" : "";
    }
    function Ie(l, p, h) {
      return x.value === l.id || !x.value && p === X.value && h === 0 ? 0 : -1;
    }
    function S(l) {
      return n.writable && !n.pendingIds.has(l);
    }
    function w() {
      return i.value && getComputedStyle(i.value).direction === "rtl";
    }
    function O(l, p) {
      he.set(l, p.currentTarget.scrollTop), Te();
    }
    function U(l) {
      fe = Math.abs(l.currentTarget.scrollLeft), Te();
    }
    function Te() {
      xe || (xe = requestAnimationFrame(() => {
        if (xe = 0, fe !== void 0 && (r.value = fe, fe = void 0), he.size) {
          C.value = new Map([...C.value, ...he]);
          for (const [l, p] of he) {
            const h = n.columns.find((R) => R.id === l);
            h && o("window", l, Rt(p, ae(h).rows));
          }
          he.clear();
        }
      }));
    }
    const _e = {
      mounted(l, { value: p }) {
        const h = C.value.get(p);
        h && (l.scrollTop = h);
      }
    };
    async function Je(l) {
      const p = i.value;
      l < 0 || !p || (r.value = Math.min(l * E.value, p.scrollWidth - p.clientWidth), await Ze(), p.scrollLeft = w() ? -r.value : r.value);
    }
    function Ne(l) {
      return Je(n.columns.findIndex((p) => p.id === l));
    }
    function Ve(l) {
      return i.value?.querySelector('[data-column-index="' + l + '"]');
    }
    function ft(l) {
      const p = l * E.value, h = Math.abs(i.value?.scrollLeft ?? 0);
      if (p < h || p + E.value - F.value > h + f.value) return Je(l);
    }
    async function et(l, p) {
      const h = n.columns.findIndex((ee) => ee.id === l);
      await ft(h), await Ze();
      const R = Ve(h)?.querySelector(".kanban-column-body");
      if (!R || p < 0) return;
      const I = ae(n.columns[h]).rows, P = I.tops[p] ?? I.size, H = P + (I.heights[p] ?? 0) + 2 * B.value;
      P < R.scrollTop ? R.scrollTop = P : H > R.scrollTop + R.clientHeight && (R.scrollTop = H - R.clientHeight), C.value = new Map(C.value).set(l, R.scrollTop), await Ze();
    }
    async function Ye(l, p, h = !1) {
      const R = oe.value, I = R?.placed && R.item.id === l ? n.columns.find((y) => y.id === R.target.column) : n.columns.find((y) => y.items.some((M) => M.id === l)) ?? n.columns.find((y) => y.state === p);
      if (!I) {
        i.value?.focus();
        return;
      }
      const P = R?.placed && R.item.id === l ? R.target.row : I.items.findIndex((y) => y.id === l);
      await et(I.id, P);
      const H = Ve(n.columns.indexOf(I)), ee = '[data-card-id="' + CSS.escape(l) + '"] ' + (h ? ".kanban-card-menu" : ".kanban-card-title"), se = H?.querySelector(ee);
      if (!se) {
        H?.focus({ preventScroll: !0 });
        return;
      }
      x.value = l, se.focus({ preventScroll: !0 });
    }
    t({ restore: Ye });
    function gt(l, p, h) {
      if (!(l.target instanceof HTMLElement) || !l.target.classList.contains("kanban-card-title")) return;
      let R = p, I = h;
      if (l.key === "ArrowDown") I++;
      else if (l.key === "ArrowUp") I--;
      else if (l.key === "ArrowRight") R += w() ? -1 : 1;
      else if (l.key === "ArrowLeft") R += w() ? 1 : -1;
      else return;
      const P = n.columns[R], H = P?.items[Math.min(I, P.items.length - 1)];
      !P || !H || (l.preventDefault(), Ye(H.id, P.state));
    }
    async function at(l, p, h, R, I) {
      if (oe.value || me.value || !S(h)) return;
      const P = n.columns.findIndex((Z) => Z.id === p), H = n.columns[P], ee = n.columns.find((Z) => Z.id === R);
      if (!H || !ee) return;
      const se = H.items.findIndex((Z) => Z.id === h), y = H.items[se], M = Ve(P)?.querySelector('[data-card-id="' + CSS.escape(h) + '"]');
      if (!M || !y) return;
      const V = I ? Math.max(0, Math.min(se + I, H.items.length - 1)) : ee.items.length;
      ce.start(y, { column: H.id, row: se }, M.getBoundingClientRect(), l.detail === 0), ce.setTarget({ column: ee.id, row: V }), await et(ee.id, V), await ce.finish();
    }
    async function we(l, p, h, R) {
      const I = ++ke, P = p.items.length, H = [
        { label: "Move up", disabled: R === 0, command: () => at(l, p.id, h.id, p.id, -1) },
        { label: "Move down", disabled: R === P - 1, command: () => at(l, p.id, h.id, p.id, 1) }
      ];
      c.value = [...H, { label: "Checking eligible statuses…", disabled: !0 }], u.value?.toggle(l);
      try {
        const ee = await n.destinations(h);
        if (I !== ke) return;
        c.value = [...H, ...ee.map((se) => ({
          label: n.context.statusLabels[se] ?? se,
          command: () => {
            const y = n.columns.find((M) => M.state === se);
            y && at(l, p.id, h.id, y.id);
          }
        }))];
      } catch (ee) {
        I === ke && (c.value = [...H, { label: nt(ee).message, disabled: !0 }]);
      }
    }
    function ne(l) {
      const p = n.paging.get(l.id);
      return p === void 0 || p === !0 ? void 0 : nt(p).message;
    }
    return (l, p) => (b(), _(qe, null, [
      (b(), Y(Qt, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && e.columns.length > 5 ? (b(), _("div", Ai, [
          K(s(Ft), {
            "model-value": m.value,
            options: $.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": Ne
          }, null, 8, ["model-value", "options"])
        ])) : e.active && q.value && e.columns.length > 1 ? (b(), _("nav", Bi, [
          (b(!0), _(qe, null, De(e.columns, (h) => (b(), Y(s(Le), {
            key: h.id,
            label: h.title,
            "aria-current": m.value === h.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: "secondary",
            onClick: (R) => Ne(h.id)
          }, null, 8, ["label", "aria-current", "onClick"]))), 128))
        ])) : J("", !0)
      ], 8, ["to", "disabled"])),
      Q("section", {
        ref_key: "viewport",
        ref: i,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!s(oe) || s(me) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: U,
        onKeydown: p[4] || (p[4] = //@ts-ignore
        (...h) => s(ce).keyboard && s(ce).keyboard(...h))
      }, [
        Q("div", {
          class: "kanban-board-track",
          style: wt({ width: ue.value + "px" })
        }, [
          (b(!0), _(qe, null, De(Se.value, ({ column: h, index: R, rows: I, size: P, slots: H, count: ee, target: se }, y, M, V) => {
            const Z = [
              h,
              R,
              I,
              P,
              H,
              ee,
              se,
              E.value,
              e.unused,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              Be(R, I),
              ...I.map(({ item: le }) => le && e.person(le)),
              ...I.map(({ item: le }) => le && N(le))
            ];
            if (V && V.el && V.key === h.id && la(V, Z)) return V;
            const Ae = (b(), _("section", {
              key: h.id,
              class: "kanban-column kx-focus-outline",
              style: wt({ width: E.value - F.value + "px", insetInlineStart: R * E.value + "px" }),
              "data-state": h.state,
              "data-column-index": R,
              "data-drop-target": se || void 0,
              "aria-label": h.title,
              tabindex: "-1"
            }, [
              Q("header", Ei, [
                Q("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": W.value[h.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Li),
                Q("h2", {
                  title: h.title
                }, ve(h.title), 9, Fi),
                Q("span", {
                  class: "kanban-column-count",
                  "aria-label": ee + " issues"
                }, ve(ee), 9, zi)
              ]),
              pt((b(), _("div", {
                class: "kanban-column-body",
                onScrollPassive: (le) => O(h.id, le)
              }, [
                Q("div", {
                  class: "kanban-row-track",
                  style: wt({ height: P + "px" })
                }, [
                  (b(!0), _(qe, null, De(I, ({ row: le, top: Xe, shift: yt, item: Oe }) => pt((b(), _("div", {
                    key: Oe?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: wt({
                      insetBlockStart: Xe + "px",
                      height: Oe || !s(Fe) ? void 0 : s(Fe).height,
                      transform: yt ? "translateY(" + yt + "px)" : void 0
                    }),
                    onKeydown: (Ee) => Oe && gt(Ee, R, le)
                  }, [
                    Oe ? (b(), Y(mn, {
                      key: 0,
                      item: Oe,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(Oe.id),
                      person: e.person(Oe),
                      parent: N(Oe),
                      "move-help": s(j),
                      "tab-index": Ie(Oe, R, le),
                      onOpen: (Ee) => o("open", Oe),
                      onFocus: (Ee) => x.value = Oe.id,
                      onPrefetch: (Ee) => o("prefetch", Oe.id),
                      onCancelPrefetch: p[0] || (p[0] = (Ee) => o("cancelPrefetch")),
                      onMenu: (Ee) => we(Ee, h, Oe, le),
                      onPickup: (Ee) => s(ce).pickup(Ee, { column: h.id, row: le }, Oe),
                      onPointer: (Ee) => s(ce).begin(Ee, { column: h.id, row: le }, Oe)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (b(), _("div", Ni))
                  ], 44, ji)), [
                    [ge, Oe?.id]
                  ])), 128))
                ], 4),
                h.after ? (b(), _("div", Wi, [
                  ne(h) ? (b(), _("p", Di, ve(ne(h)), 1)) : J("", !0),
                  K(s(Le), {
                    label: ne(h) ? "Retry" : "Load more issues",
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(h.id) === !0,
                    onClick: (le) => o("more", h)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : e.unused && e.writable && !R ? (b(), _("div", Ui, [
                  K(s(Le), {
                    label: "Create the first issue",
                    text: "",
                    size: "small",
                    onClick: p[1] || (p[1] = (le) => o("create"))
                  }, {
                    icon: Pe(({ class: le }) => [
                      K(s(ze), {
                        icon: "tabler:plus",
                        class: Qe(le),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  })
                ])) : H ? J("", !0) : (b(), _("p", Ki, [
                  K(s(ze), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  p[5] || (p[5] = lt(" No issues", -1))
                ]))
              ], 40, Vi)), [
                [_e, h.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return Ae.memo = Z, Ae;
          }, p, 2), 128))
        ], 4)
      ], 40, Oi),
      s(Fe) && s(be) ? pt((b(), _("div", {
        key: 0,
        ref_key: "lift",
        ref: We,
        class: "kanban-drag-lift",
        style: wt(s(Fe)),
        inert: "",
        "aria-hidden": "true"
      }, [
        K(mn, {
          item: s(be),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(s(be)),
          parent: N(s(be)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [qt, !s(Me)]
      ]) : J("", !0),
      Q("span", {
        id: s(j),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, Hi),
      Q("span", Ji, ve(s($e)), 1),
      K(s(fa), {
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
  const f = i?.find((r) => !r.region && r.to === t.target);
  if (!f) return;
  const v = [.../* @__PURE__ */ new Set([...f.require ?? [], ...a])].filter((r) => n.values[r] == null);
  if (!v.some((r) => u?.[r] !== "editable"))
    return {
      operations: [{ op: "transition", item: n.id, transition: f.id, expect_version: n.version }, ...c],
      required: v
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
    const a = e, n = t, o = D(), i = D(), u = D(!1), c = Lt(), f = G(() => {
      const B = a.context.fields.filter(Ka), q = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((k) => ({ id: k.id, label: k.title })) },
        { id: "state", title: "Status", options: a.context.statuses.map((k) => ({ id: k.id, label: k.name })) },
        ...B.filter((k) => k.code === "priority" && k.options?.length).map((k) => ({ id: k.code, title: k.title ?? k.code, options: k.options ?? [] }))
      ];
      for (const k of a.placements) {
        if (k.slot !== "filter" || k.tag || !k.target.startsWith("field:")) continue;
        const E = k.target.slice(6);
        if (q.some((te) => te.id === E)) continue;
        const ue = a.context.fields.find((te) => te.code === E)?.options;
        ue?.length && q.push({ id: E, title: k.title, options: ue });
      }
      return q;
    }), v = G(() => a.placements.filter((B) => B.slot === "filter" && B.tag));
    function r(B, q) {
      const k = a.selection.filter((E) => E.id !== B);
      q && k.push(q), n("apply", k);
    }
    function x(B) {
      const q = a.selection.find((k) => k.id === B)?.selection.where;
      return q && "value" in q ? q.value : void 0;
    }
    function C(B, q) {
      const k = B.options.find((E) => E.id === q);
      r(B.id, k ? {
        id: B.id,
        label: B.title + ": " + (k.label ?? k.id),
        selection: { where: { field: B.id, op: "eq", value: k.id } }
      } : void 0);
    }
    function j(B, q) {
      if (q === null) return r(B.id);
      const k = ii(B, q);
      k && r(B.id, { id: B.id, label: B.title, selection: k });
    }
    function F() {
      u.value = !0, i.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (B, q) => (b(), _(qe, null, [
      (b(), Y(Qt, {
        to: e.control,
        disabled: !e.control
      }, [
        Q("div", {
          ref_key: "anchor",
          ref: i,
          class: "kanban-filter-anchor"
        }, [
          K(s(Le), {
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
            onClick: q[0] || (q[0] = bt((k) => o.value?.toggle(k), ["stop"]))
          }, {
            icon: Pe(({ class: k }) => [
              K(s(ze), {
                icon: "tabler:filter",
                class: Qe(k),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded"]),
          K(s(va), {
            ref_key: "popover",
            ref: o,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": "Issue filters",
            onShow: F,
            onHide: q[1] || (q[1] = (k) => u.value = !1)
          }, {
            default: Pe(() => [
              Q("div", Qi, [
                (b(!0), _(qe, null, De(f.value, (k) => (b(), _("div", {
                  key: k.id,
                  class: "kanban-filter-field"
                }, [
                  Q("label", {
                    for: s(c) + "-" + k.id
                  }, ve(k.title), 9, eo),
                  K(s(Ft), {
                    "input-id": s(c) + "-" + k.id,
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
                    "onUpdate:modelValue": (E) => C(k, E)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (b(!0), _(qe, null, De(v.value, (k) => (b(), Y(Et, {
                  key: k.id,
                  placement: k,
                  input: { board: e.board, target: k.target, selection: e.selection.find((E) => E.id === k.id)?.selection },
                  onFilter: (E) => j(k, E)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 512)
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (b(), _("div", to, [
        (b(!0), _(qe, null, De(e.selection, (k) => (b(), Y(s(Le), {
          key: k.id,
          label: k.label,
          "icon-pos": "right",
          "aria-label": "Remove " + k.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (E) => r(k.id)
        }, {
          icon: Pe(() => [
            K(s(ze), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (b(), Y(s(Le), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: q[2] || (q[2] = (k) => n("apply", []))
        })) : J("", !0)
      ])) : J("", !0)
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
    const c = u.value, f = c == null ? "No " + (o?.title ?? a) : o?.options?.find((v) => v.id === c)?.label ?? String(c);
    return { id: i, title: f, columns: Wt(e, u.buckets, t.as_of, so(a, c)) };
  }) : [{ id: "", columns: Wt(e, [], t.as_of) }];
}
function lo(e) {
  const t = /* @__PURE__ */ new Map(), a = re([]), n = re(), o = re([]), i = re(), u = re([void 0]), c = D(0), f = re(), v = D(!1), r = D(!1), x = re(/* @__PURE__ */ new Map()), C = G(() => un(e.schema(), n.value)), j = At(), F = re([]), B = re(/* @__PURE__ */ new Set());
  let q = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), E = 0, ue = 0, te = 0;
  const ce = () => ({
    filters: a.value,
    saved: n.value,
    lanes: o.value,
    backlog: i.value,
    anchors: u.value,
    backlogIndex: c.value,
    visible: F.value,
    subgroupLimited: r.value,
    columnEdges: q,
    rowOffsets: k,
    sequence: ue
  }), oe = /* @__PURE__ */ new Map();
  let me = e.firstView;
  function We(g, T = !1) {
    ut(g) && (oe.clear(), t.clear(), be(), T || e.accessLost()), f.value = g;
  }
  function be() {
    E++, j(), ue = 0, n.value = void 0, F.value = [], B.value = /* @__PURE__ */ new Set(), q = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), o.value = [], i.value = void 0, u.value = [void 0], c.value = 0, f.value = void 0, r.value = !1, v.value = !1, x.value = /* @__PURE__ */ new Map();
  }
  const Fe = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  ie([() => e.board().board_id, () => e.schema().generation, e.tab], ([g, T, z], [d, m, $]) => {
    g !== d && (te = 0), g !== d || T !== m ? (oe.clear(), t.clear()) : oe.set($, ce()), a.value = [], be();
    const A = oe.get(z);
    A && (a.value = A.filters, n.value = A.saved, o.value = A.lanes, i.value = A.backlog, u.value = A.anchors, c.value = A.backlogIndex, F.value = A.visible, r.value = A.subgroupLimited, q = A.columnEdges, k = A.rowOffsets, ue = A.sequence);
  }, { flush: "sync" }), ie(() => e.board().access.read, (g) => {
    g || (oe.clear(), be());
  }, { flush: "sync" }), dt(() => {
    E++, j();
  });
  function Me(g) {
    a.value = g, be();
  }
  function $e(g) {
    return Math.max(ue, te, g ?? 0) || void 0;
  }
  const pe = (g) => g === "backlog" || !!e.sharedView?.();
  function Re(g) {
    const T = e.tab();
    if (T !== "board" && !pe(T) || v.value) return;
    const z = Math.max(te, g ?? 0), d = T !== "board" ? !!i.value && i.value.as_of >= z : !!o.value.length && o.value.every((m) => m.columns.every(($) => !F.value.length || F.value.includes($.id) ? ($.asOf ?? 0) >= z : !0));
    !f.value && d || ae({ minSeq: g, revalidate: !1 });
  }
  async function ae({ minSeq: g, revalidate: T, token: z } = { revalidate: !1 }, d) {
    te = Math.max(te, g ?? 0), T && (oe.clear(), t.clear());
    const m = e.tab();
    if (m !== "board" && !pe(m)) return;
    const $ = e.board();
    if (!$.access.read) {
      be();
      return;
    }
    const A = Fe(), N = j(), W = n.value, X = a.value, de = m === "board" || m === "backlog" ? void 0 : e.sharedView?.(), ke = !T && me?.board === $.board_id && me.tab === m ? me : void 0;
    me = void 0, v.value = !0, f.value = void 0;
    try {
      const xe = e.readView?.() ?? Yt(e.work, $.board_id), fe = de ?? (!T && t.get(A) || await (ke?.view ?? xe(Dn(m === "board" ? "board" : "backlog"))));
      if (!N()) return;
      W && dn($.board_id, e.schema().generation, W, X) !== dn($.board_id, e.schema().generation, fe, X) && (o.value = [], i.value = void 0, u.value = [void 0], c.value = 0, q.clear(), k.clear()), t.set(A, fe);
      const he = cn(fe, X), ye = $e(g), Se = z ? { min_seq: ye, token: z } : { min_seq: ye }, Be = ke && !X.length ? await ke.page : void 0;
      if (!N()) return;
      const Ie = !z && Be && Be.as_of >= (ye ?? 0) ? Be : void 0;
      if (m !== "board") {
        const S = d ?? c.value, w = u.value[S], O = Nn, U = Tt(Ie ?? (X.length || fe.view.group_by ? await e.work.boardRead($.board_id, "query", { ...he, limit: O, after: w, ...Se }) : await e.work.runView(fe.view_id, { limit: O, after: w, ...Se })));
        if (!N()) return;
        i.value = U, c.value = S, ue = Math.max(ue, U.as_of);
      } else {
        const S = o.value.flatMap((we) => we.columns), w = S.filter((we) => F.value.includes(we.id) && !B.value.has(we.id)), O = fe.view.sub_group_by, U = !!S.length && !T && !O;
        if (U && !w.length) return;
        const Te = U ? en(he.where, { field: "state", op: "in", value: w.map((we) => we.state) }) : he.where, _e = Math.min(Zt, Math.max(jn, ...w.map((we) => we.items.length))), Je = { ...he, where: Te, group_by: "state", sub_group_by: O, limit: _e, ...Se };
        let Ne = Ie ?? (U || X.length ? await e.work.boardRead($.board_id, "query", Je) : await e.work.runView(fe.view_id, { limit: _e, ...Se }));
        if (!N()) return;
        const Ve = !!O && (Ne.group_limited === !0 || !!Ne.group_after);
        if (Ve && (Ne = await e.work.boardRead($.board_id, "query", { ...Je, sub_group_by: void 0 }), !N()))
          return;
        Tt(Ne);
        const ft = ro(un(e.schema(), fe), Ne, Ve ? void 0 : O), et = new Map(S.map((we) => [we.id, we])), Ye = new Set(w.map((we) => we.id)), gt = await Promise.all(ft.map(async (we) => ({
          ...we,
          columns: await Promise.all(we.columns.map(async (ne) => {
            const l = et.get(ne.id);
            if (!l) return ne;
            if (B.value.has(ne.id) || U && !Ye.has(ne.id)) return l;
            if (T || (ne.items = oo(ne, l)), l.items.length <= Zt || ne.count <= ne.items.length) return ne;
            const p = k.get(ne.id) ?? 0, h = Ye.has(ne.id) && p >= kn ? io(q.get(ne.id), p, l.items.length) : void 0, R = l.items.findIndex((M) => M.id === ne.items.at(-1)?.id) + 1, I = xn(ne.items, l.items.slice(R || ne.items.length), ne.count);
            if (!h) return { ...ne, items: I, after: I.length < ne.count ? l.after : void 0 };
            const P = I.findIndex((M) => M.id === h.cursor.id) + 1 || h.row, H = Math.min(2 * $t, l.items.length - h.row), ee = Tt(await e.work.boardRead(
              $.board_id,
              "query",
              { ...fn(he, { ...ne, after: h.cursor }, ye, H), ...Se }
            )), se = xn([...I.slice(0, P), ...ee.items ?? []], I.slice(P + H), ne.count), y = P + H >= I.length ? ee.after : l.after;
            return { ...ne, items: se, after: se.length < ne.count ? y : void 0 };
          }))
        })));
        if (!N()) return;
        const at = new Map(o.value.flatMap((we) => we.columns.map((ne) => [ne.id, ne])));
        o.value = gt.map((we) => ({
          ...we,
          columns: we.columns.map((ne) => {
            const l = at.get(ne.id), p = l !== et.get(ne.id) || x.value.get(ne.id) === !0;
            return l && (p || B.value.has(ne.id)) ? l : ne;
          })
        })), r.value = Ve, ue = Math.max(ue, Ne.as_of);
      }
      n.value = fe;
    } catch (xe) {
      N() && We(xe, T);
    } finally {
      N() && (v.value = !1);
    }
  }
  function Ce(g, T) {
    const z = new Map(x.value);
    T === void 0 ? z.delete(g) : z.set(g, T), x.value = z;
  }
  async function L(g) {
    if (x.value.get(g.id) === !0 || !g.after || !n.value) return;
    const T = E, z = e.board().board_id, d = g.after, m = fn(cn(n.value, a.value), g, $e());
    Ce(g.id, !0);
    try {
      const $ = Tt(await e.work.boardRead(z, "query", m));
      if (T !== E) return;
      const A = new Set(g.items.map((W) => W.id)), N = ($.items ?? []).filter((W) => !A.has(W.id));
      N.length && o.value.some((W) => W.columns.includes(g)) && q.set(g.id, [...q.get(g.id) ?? [], { row: g.items.length, cursor: d }]), o.value = o.value.map((W) => ({
        ...W,
        columns: W.columns.map((X) => X === g ? {
          ...X,
          after: $.after,
          items: [...X.items, ...N]
        } : X)
      })), ue = Math.max(ue, $.as_of), Ce(g.id);
    } catch ($) {
      if (T !== E) return;
      Ce(g.id, $), ut($) && We($);
    }
  }
  function ge(g, T) {
    const z = k.get(g) ?? 0;
    return k.set(g, T), T >= kn && Math.floor(T / $t) !== Math.floor(z / $t);
  }
  function Ue(g) {
    return g.length ? v.value ? !0 : o.value.some((T) => T.columns.some((z) => g.includes(z.id) && (z.asOf ?? 0) < te)) : !1;
  }
  async function He(g) {
    const T = i.value;
    if (!(v.value || !T)) {
      if (g === 1) {
        if (!T.after) return;
        u.value = [...u.value.slice(0, c.value + 1), T.after];
      } else if (!c.value) return;
      await ae(void 0, c.value + g);
    }
  }
  return {
    context: C,
    saved: n,
    lanes: o,
    backlog: i,
    backlogIndex: c,
    error: f,
    fetching: v,
    paging: x,
    subgroupLimited: r,
    visible: F,
    held: B,
    select: Me,
    activate: Re,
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
    const n = mt(() => import("./BacklogEditor-ByQdQ-as.js")), o = mt(() => import("./BacklogTable-bOtXv0S6.js")), i = e, u = a, c = re([]), f = /* @__PURE__ */ new Map(), v = D(""), r = D(), x = D(), C = D(), j = re(), F = re(/* @__PURE__ */ new Set()), B = re(), q = re(), k = re(), E = G(() => i.board.access.read && i.board.access.write), ue = G(() => tn(i.schema.extensions, i.board.access)), te = lo({
      board: () => i.board,
      schema: () => i.schema,
      tab: () => i.route.tab,
      work: i.work,
      firstView: i.firstView,
      readView: () => i.readView,
      sharedView: () => i.sharedView,
      accessLost: () => {
        k.value = void 0, q.value = void 0, u("accessLost"), z(void 0, !0);
      }
    }), { context: ce, lanes: oe, backlog: me, backlogIndex: We, error: be, fetching: Fe, paging: Me, subgroupLimited: $e } = te, pe = G(() => i.route.tab === "backlog" || !!i.sharedView), Re = G(() => i.sharedView?.view.columns ?? te.saved.value?.view.columns), ae = G(() => oe.value.find((S) => S.id === v.value) ?? oe.value[0]), Ce = G((S) => {
      if (!i.board.access.read) return;
      const w = i.schema.generation;
      if (i.route.tab !== "board") return S?.generation === w ? S : void 0;
      if (ae.value) return { generation: w, lane: ae.value, context: ce.value, paging: Me.value };
    }), L = G(() => oe.value.some((S) => S.columns.some((w) => w.count > 0))), ge = G((S) => {
      if (i.route.tab !== "board" || !oe.value.length || c.value.length) return S;
      const w = new Map(ce.value.statuses.map((_e) => [_e.id, Vn(_e)]));
      let O = 0, U = 0, Te = 0;
      for (const { columns: _e } of oe.value)
        for (const { count: Je, state: Ne } of _e) {
          const Ve = w.get(Ne);
          Ve !== "success" && (O += Je), Ve === "info" && (U += Je), Ve === "danger" && (Te += Je);
        }
      return `${O.toLocaleString()} open · ${U.toLocaleString()} in progress · ${Te.toLocaleString()} blocked`;
    }), Ue = G(() => {
      const S = new Set(ce.value.fields.filter((w) => w.type === "principal").map((w) => w.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...pe.value ? Re.value ?? [] : []])].filter((w) => S.has(w));
    }), He = i.usePrincipalNames?.(() => ((pe.value ? me.value?.items : ae.value?.columns.filter((w) => te.visible.value.includes(w.id)).flatMap((w) => w.items)) ?? []).flatMap((w) => Ue.value.map((O) => Jt(w.values[O]))));
    let g = !0;
    dt(() => {
      g = !1;
    });
    let T;
    function z(S, w = !1, O) {
      (i.invalidate ?? T?.invalidate)?.(S, w, O);
    }
    t({ refresh: te.refresh, boardSummary: ge }), ie(() => i.board.board_id, (S, w, O) => {
      if (i.invalidate) return;
      const U = Ln(async (_e) => {
        _e.revalidate && await i.revalidate?.(), g && i.board.board_id === S && await te.refresh(_e);
      });
      T = U;
      const Te = Fn(S, U, () => U.stop());
      U.invalidate(), O(() => {
        Te(), U.stop(), T === U && (T = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let d = !1;
    ua(() => {
      d = !0;
    }), ca(() => {
      d && (d = !1, z());
    });
    let m = !1;
    Tn(() => {
      m && !i.invalidate && z(void 0, !0), m = !0;
    }), ie([() => i.board.board_id, () => i.schema.generation], () => {
      f.clear(), c.value = [], v.value = "";
    }), ie(() => i.route.tab, (S) => {
      c.value = f.get(S) ?? [], k.value = void 0, B.value = void 0, q.value = void 0, te.activate(i.sequence);
    }, { immediate: !0 }), ie(() => i.sharedView?.view_id, (S) => {
      S && te.activate(i.sequence);
    }), ie(() => i.schema.generation, () => z()), ie(() => i.board.access.write, (S) => {
      S || (k.value = void 0, q.value = void 0);
    }), ie(ue, (S) => {
      const w = new Set(S.map((U) => U.id)), O = c.value.filter((U) => !U.id.includes(":") || w.has(U.id));
      O.length !== c.value.length && $(O);
    });
    function $(S) {
      f.set(i.route.tab, S), c.value = S, te.select(S.map((w) => w.selection)), te.activate(i.sequence);
    }
    function A(S) {
      const w = typeof S.state == "string" ? S.state : void 0;
      j.value = { item: S.id, status: w }, u("openIssue", S, de(S));
    }
    function N(S) {
      if (i.route.tab !== "board") return;
      const w = te.visible.value;
      te.visible.value = S, w.length && te.visibleNeedsRefresh(S.filter((O) => !w.includes(O))) && z();
    }
    function W(S) {
      const w = te.held.value;
      w.size === S.length && S.every((O) => w.has(O)) || (te.held.value = new Set(S), w.size && !S.length && z());
    }
    function X(S, w) {
      i.route.tab === "board" && te.visibleRow(S, w) && z();
    }
    ie(() => i.route.issue, async (S, w) => {
      if (S || !w) return;
      const O = j.value ?? { item: w };
      await Ze(), i.route.tab === "board" && x.value?.restore(O.item, O.status), pe.value && C.value?.restore(O.item);
    });
    function de(S, w = "assignee") {
      return He?.(Jt(S.values[w]));
    }
    async function ke(S) {
      const w = await Ya(i.work, i.board.board_id, S, ["transitions"]), O = ce.value.itemTypes.find((Te) => Te.id === w.item.type)?.process, U = ce.value.definitions.find((Te) => Te.id === O)?.transitions;
      return { ...w, transitions: w.transitions?.filter((Te) => !U?.some((_e) => _e.id === Te.id && _e.preparer)) };
    }
    function xe(S, w) {
      const O = ce.value.itemTypes.find((U) => U.id === S.type)?.process;
      return ce.value.definitions.find((U) => U.id === O)?.states.find((U) => U.id === w)?.require;
    }
    async function fe(S) {
      if (!E.value) return [];
      const w = await ke(S.id);
      return !w.access.write || w.item.state !== S.state ? [] : [...new Set((w.transitions ?? []).filter((O) => yn(
        w,
        { item: S.id, source: String(w.item.state), target: O.to },
        xe(S, O.to)
      )).map((O) => O.to))];
    }
    function he(S, w) {
      const O = new Set(F.value);
      w ? O.add(S) : O.delete(S), F.value = O;
    }
    async function ye(S) {
      if (!E.value || F.value.has(S.item) || q.value) return { status: "rejected" };
      const w = i.board.board_id;
      he(S.item, !0), B.value = void 0;
      try {
        const O = await ke(S.item);
        if (!g || i.board.board_id !== w || !E.value) return { status: "rejected" };
        const U = yn(O, S, xe(O.item, S.target));
        if (!U) throw new Error("Work does not currently allow this move. Check the issue’s status and required fields.");
        if (U.required.length)
          return j.value = { item: S.item, status: S.source }, u("moveForm", { detail: O, plan: U }), { status: "fields" };
        const Te = await Se(wn(U.operations));
        if (Te) return { status: "applied", sequence: Te.seq ?? Te.as_of };
      } catch (O) {
        i.board.board_id === w && (B.value = O);
      } finally {
        he(S.item, !1);
      }
      return { status: "rejected" };
    }
    async function Se(S) {
      if (!E.value || q.value && q.value !== S) return;
      const w = S.ops[0].item, O = i.board.board_id;
      B.value = void 0, he(w, !0);
      try {
        const U = await ao(i.work, O, S);
        return !g || i.board.board_id !== O ? void 0 : (q.value = void 0, k.value = void 0, z(U.seq ?? U.as_of, !1, U.token), U);
      } catch (U) {
        if (!g || i.board.board_id !== O) return;
        U instanceof Ge && U.retryable ? (q.value = S, await te.refresh()) : (q.value = void 0, ut(U) && z(void 0, !0)), B.value = U;
      } finally {
        he(w, !1);
      }
    }
    function Be(S) {
      !E.value || q.value || (B.value = void 0, k.value = S);
    }
    function Ie(S) {
      S.length && Se(wn(S));
    }
    return (S, w) => e.board.access.read ? pt((b(), _("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      pt(Q("div", {
        ref_key: "statusHost",
        ref: r,
        class: "kanban-status-host"
      }, null, 512), [
        [qt, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || pe.value ? (b(), Y(no, {
        key: 0,
        board: e.board.board_id,
        context: s(ce),
        placements: ue.value,
        selection: c.value,
        control: e.filterHost,
        onApply: $
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : J("", !0),
      s(be) || B.value && !k.value ? (b(), _("div", {
        key: 1,
        class: Qe(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !s(be) }]),
        role: "alert"
      }, [
        K(s(ze), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        Q("span", null, ve(s(nt)(s(be) || B.value).message), 1),
        s(be) ? (b(), Y(s(Le), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: w[0] || (w[0] = (O) => z(void 0, !0))
        })) : J("", !0),
        q.value ? (b(), Y(s(Le), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: F.value.size > 0,
          onClick: w[1] || (w[1] = (O) => Se(q.value))
        }, null, 8, ["disabled"])) : J("", !0),
        !s(be) && !q.value ? (b(), Y(s(Le), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: w[2] || (w[2] = (O) => B.value = void 0)
        }, {
          icon: Pe(() => [
            K(s(ze), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : J("", !0)
      ], 2)) : J("", !0),
      s(Fe) && !ae.value && !s(me) ? (b(), Y(zn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading issues…",
        compact: e.compact
      }, null, 8, ["variant", "compact"])) : J("", !0),
      e.route.tab === "board" && ae.value ? (b(), _(qe, { key: 3 }, [
        s($e) ? (b(), _("p", co, "Work could not load the swimlanes. Showing status columns.")) : J("", !0),
        !L.value && c.value.length ? (b(), Y(Pt, {
          key: 1,
          icon: "tabler:filter-off",
          role: "status",
          title: "No issues match these filters.",
          cta: "Clear filters",
          onCta: w[3] || (w[3] = (O) => $([]))
        })) : J("", !0),
        s(oe).length > 1 ? (b(), Y(Qt, {
          key: 2,
          to: r.value,
          disabled: !r.value
        }, [
          K(s(Ft), {
            "model-value": ae.value.id,
            options: s(oe),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": w[4] || (w[4] = (O) => v.value = O)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : J("", !0)
      ], 64)) : J("", !0),
      Ce.value ? pt((b(), _("div", fo, [
        (b(), Y(Zi, {
          ref_key: "boardViewport",
          ref: x,
          key: Ce.value.lane.id,
          active: e.route.tab === "board",
          columns: Ce.value.lane.columns,
          context: Ce.value.context,
          placements: ue.value,
          writable: E.value,
          compact: e.compact,
          "pending-ids": F.value,
          paging: Ce.value.paging,
          destinations: fe,
          person: de,
          move: ye,
          "open-issue-state": e.openIssueState,
          "status-host": r.value,
          frozen: !!e.route.issue,
          unused: !L.value,
          onCreate: w[5] || (w[5] = (O) => u("createIssue")),
          onVisible: N,
          onHold: W,
          onWindow: X,
          onOpen: A,
          onMore: s(te).more,
          onPrefetch: w[6] || (w[6] = (O) => u("prefetchIssue", O)),
          onCancelPrefetch: w[7] || (w[7] = (O) => u("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "unused", "onMore"]))
      ], 512)), [
        [qt, e.route.tab === "board" && (L.value || !c.value.length)]
      ]) : J("", !0),
      (b(), Y(Kt, { max: 1 }, [
        pe.value && s(me) ? (b(), Y(s(o), {
          key: 0,
          ref_key: "backlogTable",
          ref: C,
          page: s(me),
          "page-index": s(We),
          label: e.sharedView?.title ?? "Backlog",
          columns: Re.value,
          context: s(ce),
          writable: E.value,
          "can-edit": !!e.fieldControl,
          fetching: s(Fe),
          person: de,
          "pending-ids": F.value,
          onOpen: A,
          onPage: s(te).pageBacklog,
          onEdit: Be
        }, {
          empty: Pe(() => [
            K(Pt, {
              icon: "tabler:list-details",
              role: "status",
              title: c.value.length ? "No issues match these filters." : e.sharedView ? "No issues in this view." : "No issues in the backlog."
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : J("", !0)
      ], 1024)),
      k.value && E.value && e.fieldControl ? (b(), Y(s(n), {
        key: k.value.id,
        board: e.board.board_id,
        work: e.work,
        item: k.value,
        fields: s(ce).fields,
        "field-control": e.fieldControl,
        pending: F.value.has(k.value.id),
        locked: !!q.value,
        "mutation-error": B.value,
        onClose: w[8] || (w[8] = (O) => k.value = void 0),
        onApply: Ie,
        onRetry: w[9] || (w[9] = (O) => q.value && Se(q.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : J("", !0)
    ], 8, uo)), [
      [qt, e.route.tab === "board" || pe.value]
    ]) : J("", !0);
  }
}), bo = /* @__PURE__ */ je({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, a = G(() => t.item && ai(t.placements, t.item.type));
    return (n, o) => e.item && a.value ? (b(), _(qe, { key: 0 }, [
      (b(!0), _(qe, null, De(a.value.badges, (i) => (b(), Y(Et, {
        key: i.id,
        placement: i,
        input: { item: s(Jn)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (b(!0), _(qe, null, De(a.value.panels, (i) => (b(), Y(Et, {
        key: i.id,
        placement: i,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : J("", !0);
  }
}), Sn = "/work-kanban", mo = /* @__PURE__ */ new Set(["board", "issue"]), po = /^[a-z][a-z0-9_-]*$/;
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
  const i = n[0], u = i && !mo.has(i) && po.test(i) ? i : "board", c = u === "board" ? n : n.slice(1);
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
    return (t, a) => (b(), _("svg", yo, [
      (b(!0), _(qe, null, De(s(ri), (n) => (b(), _("symbol", {
        id: s(Yn)(n),
        key: n,
        viewBox: "0 0 24 24"
      }, [
        K(s(ze), {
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
    return (t, a) => (b(), Y(s(pa), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": a[0] || (a[0] = (n) => t.$emit("update:value", String(n)))
    }, {
      default: Pe(() => [
        K(s(ma), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Pe(() => [
            (b(!0), _(qe, null, De(e.items, (n) => (b(), Y(s(ba), Rn({
              key: n.value,
              value: n.value
            }, { ref_for: !0 }, n.controls ? { "aria-controls": n.controls } : {}), {
              default: Pe(() => [
                lt(ve(n.label), 1),
                n.count !== void 0 ? (b(), _("b", xo, ve(n.count), 1)) : J("", !0)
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
}), $o = { class: "kanban-chrome" }, Mo = { class: "kx-head kanban-head" }, Co = { class: "kx-head-icon" }, Io = { class: "kx-head-text" }, To = { class: "kanban-board-picker-actions" }, _o = {
  key: 0,
  role: "alert"
}, qo = ["title"], Ro = { class: "kx-head-actions kanban-actions" }, Po = { class: "kanban-head-create" }, Ao = /* @__PURE__ */ je({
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
    const a = e, n = t, o = D(), i = D(!1);
    ie(() => a.refreshing, (x, C, j) => {
      if (i.value = !1, !x) return;
      const F = setTimeout(() => {
        i.value = !0;
      }, 200);
      j(() => clearTimeout(F));
    }, { immediate: !0 });
    const u = G(() => a.summary ?? "Track and plan issues."), c = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function f() {
      o.value?.hide(), n("create");
    }
    function v(x) {
      o.value?.hide(), n("copy", x);
    }
    function r(x) {
      a.tabs.some((C) => C.value === x) && n("tab", x);
    }
    return (x, C) => (b(), _("div", $o, [
      Q("header", Mo, [
        Q("div", Co, [
          K(s(ze), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        Q("div", Io, [
          C[6] || (C[6] = Q("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          K(s(Ft), {
            ref_key: "picker",
            ref: o,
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
            "onUpdate:modelValue": C[3] || (C[3] = (j) => typeof j == "string" && n("select", j))
          }, {
            dropdownicon: Pe(() => [
              K(s(ze), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Pe(() => [
              Q("div", To, [
                e.pageError ? (b(), _("small", _o, ve(e.pageError), 1)) : J("", !0),
                e.hasMore ? (b(), Y(s(Le), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: C[0] || (C[0] = bt((j) => n("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : J("", !0),
                K(s(Le), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: bt(f, ["stop"])
                }, {
                  icon: Pe(() => [
                    K(s(ze), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (b(), Y(s(Le), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: C[1] || (C[1] = bt((j) => v("board"), ["stop"]))
                }, {
                  icon: Pe(() => [
                    K(s(ze), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : J("", !0),
                e.issueOpen ? (b(), Y(s(Le), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy issue link",
                  onClick: C[2] || (C[2] = bt((j) => v("issue"), ["stop"]))
                }, {
                  icon: Pe(() => [
                    K(s(ze), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : J("", !0)
              ])
            ]),
            _: 1
          }, 8, ["model-value", "options", "title"]),
          Q("p", {
            class: "kx-head-sub",
            title: u.value
          }, ve(u.value), 9, qo)
        ]),
        Q("div", Ro, [
          e.active && e.tab === "board" ? (b(), Y(s(Le), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: C[4] || (C[4] = (j) => n("density"))
          }, {
            icon: Pe(({ class: j }) => [
              K(s(ze), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: Qe(j),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : J("", !0),
          _t(x.$slots, "open-key"),
          _t(x.$slots, "filters"),
          e.active ? (b(), Y(s(Le), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: i.value,
            disabled: e.refreshing,
            onClick: C[5] || (C[5] = (j) => n("refresh"))
          }, {
            icon: Pe(({ class: j }) => [
              K(s(ze), {
                icon: "tabler:refresh",
                class: Qe(j),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : J("", !0),
          Q("div", Po, [
            _t(x.$slots, "create-issue")
          ])
        ])
      ]),
      e.active || e.refreshing ? (b(), Y(So, {
        key: 0,
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: a.tabs.map((j) => ({ ...j, controls: e.panel })),
        "onUpdate:value": r
      }, null, 8, ["value", "items"])) : J("", !0)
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
    const a = e, n = t, o = Lt(), i = D(""), u = D(""), c = D(!1);
    ie(i, () => {
      u.value = "";
    });
    async function f() {
      if (c.value || !i.value.trim()) return;
      const v = Bo(i.value, a.prefix);
      if (!v) {
        u.value = "Type a key such as " + (a.prefix ?? "ABC") + "-12.";
        return;
      }
      c.value = !0;
      try {
        n("open", await a.resolve(v)), i.value = "";
      } catch (r) {
        u.value = ut(r) ? "There is no " + v + " on this board." : nt(r).message;
      } finally {
        c.value = !1;
      }
    }
    return (v, r) => (b(), _("form", {
      class: "kanban-open-key",
      role: "search",
      "aria-label": "Open an issue by its key",
      onSubmit: bt(f, ["prevent"])
    }, [
      K(s(ze), {
        icon: "tabler:hash",
        "aria-hidden": "true"
      }),
      K(s(ha), {
        modelValue: i.value,
        "onUpdate:modelValue": r[0] || (r[0] = (x) => i.value = x),
        placeholder: (e.prefix ?? "ABC") + "-12",
        "aria-label": "Issue key",
        title: "Open an issue by its key",
        autocomplete: "off",
        spellcheck: "false",
        invalid: !!u.value,
        readonly: c.value,
        "aria-describedby": u.value ? s(o) : void 0,
        onKeydown: r[1] || (r[1] = da((x) => i.value = "", ["esc"]))
      }, null, 8, ["modelValue", "placeholder", "invalid", "readonly", "aria-describedby"]),
      u.value ? (b(), _("small", {
        key: 0,
        id: s(o),
        role: "alert"
      }, ve(u.value), 9, Oo)) : J("", !0)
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
  const c = At(), f = re([]), v = re(), r = re(), x = re(), C = re(), j = D(!1), F = re(), B = D(!1), q = D(!1), k = re(), E = D(!0), ue = re([]), te = D(!1), ce = re(), oe = G(() => Ut(r.value, v.value?.access, ue.value)), me = /* @__PURE__ */ new Map();
  function We() {
    const g = v.value?.board_id;
    if (!(!g || !r.value))
      for (me.delete(g), me.set(g, { board: v.value, schema: r.value, readView: x.value }); me.size > Fo; ) me.delete(me.keys().next().value);
  }
  function be() {
    f.value = o.boards, E.value = o.hasMore;
  }
  function Fe(g) {
    u !== g && (i?.(), u = g, i = g ? n(g, () => pe(!0, g), () => Me(g)) : void 0);
  }
  function Me(g) {
    v.value?.board_id === g && (c(), me.delete(g), o.remove(g), be(), $e(), j.value = !1, F.value = void 0, B.value = !0);
  }
  function $e() {
    v.value = void 0, r.value = void 0, x.value = void 0, C.value = void 0, Fe();
  }
  async function pe(g = !1, T) {
    const z = e.value, d = c();
    if (!z) {
      $e();
      return;
    }
    const m = T ?? z.board, $ = m !== v.value?.board_id || !v.value, A = $ && !g && m ? me.get(m) : void 0;
    $ && (We(), $e()), A && (v.value = A.board, r.value = A.schema, x.value = A.readView, Fe(A.board.board_id), z.board !== A.board.board_id && a({ path: rt(In(z, A.board.board_id, Ut(A.schema, A.board.access))) })), B.value = !1, F.value = void 0, j.value = !0;
    const N = g ? new Dt(t.boards) : o;
    let W;
    const X = z.tab === "board" ? "board" : z.tab === "backlog" ? "backlog" : void 0, de = N.resolve(m);
    function ke(ye, Se) {
      if (!$ || A || !X) return;
      const Be = Se(Dn(X)), Ie = Be.then((S) => {
        if (d() && e.value?.tab === X) return Ga(t, X, S);
      });
      return Be.catch(() => {
      }), Ie.catch(() => {
      }), { board: ye, tab: X, view: Be, page: Ie };
    }
    const xe = m ? t.schema(m) : void 0, fe = m && ($ && !A || g) ? Yt(t, m) : void 0, he = m && fe ? ke(m, fe) : void 0;
    xe?.catch(() => {
    });
    try {
      if (W = await de, !d()) return;
      if (o = N, be(), !W) {
        m && me.delete(m), $e(), B.value = !!m;
        return;
      }
      if (W.status && W.status !== "ready") {
        Fe(), v.value = W, r.value = void 0, x.value = void 0;
        return;
      }
      const ye = xe ?? t.schema(W.board_id), Se = fe ?? ($ && !A || g ? Yt(t, W.board_id) : x.value);
      C.value = he ?? (Se && ke(W.board_id, Se)), Fe(W.board_id);
      const Be = await ye;
      if (!d()) return;
      if (x.value = Se, v.value = W, r.value = Be, !A && (!z.board || T && z.board !== W.board_id)) {
        const Ie = In(z, W.board_id, Ut(Be, W.access));
        a({ path: rt(Ie) });
      }
    } catch (ye) {
      if (!d()) return;
      ut(ye) ? (m && me.delete(m), $e(), W && ye instanceof Ge && ye.status !== 401 ? o.remove(W.board_id) : o = new Dt(t.boards), be(), B.value = !0) : F.value = ye;
    } finally {
      d() && (j.value = !1);
    }
  }
  async function Re() {
    if (q.value) return;
    const g = o;
    q.value = !0, k.value = void 0;
    try {
      await g.loadMore(), o === g && be();
    } catch (T) {
      o === g && (k.value = T);
    } finally {
      q.value = !1;
    }
  }
  const ae = At();
  ie(x, async (g) => {
    const T = ae();
    if (ue.value = [], te.value = !1, ce.value = void 0, !!g)
      try {
        const z = await g.shared();
        T() && (ue.value = z);
      } catch (z) {
        T() && (ce.value = z);
      } finally {
        T() && (te.value = !0);
      }
  }), ie([() => e.value?.board, () => !!e.value], ([g, T]) => {
    (!T || !v.value || g !== v.value.board_id) && pe();
  }, { immediate: !0 }), dt(() => {
    c(), i?.();
  });
  function Ce(g) {
    !v.value || !oe.value.includes(g) || a({ path: rt({ board: v.value.board_id, tab: g }) });
  }
  function L(g, T = v.value?.board_id) {
    T && e.value && a({ path: Mn(T, g) });
  }
  let ge;
  ie(e, (g, T) => {
    ge = T;
  }, { flush: "sync" });
  function Ue() {
    const g = e.value;
    if (!g?.issue) return;
    const T = go(g);
    a(ge && !ge.issue && rt(ge) === T.path ? T : { path: T.path });
  }
  function He() {
    const g = v.value, T = e.value;
    if (!g || !T) return;
    const z = { ...T, board: g.board_id };
    return {
      board: `${Sn}/${rt({ ...z, issue: void 0 })}`,
      issue: z.issue ? `${Sn}/${Mn(g.board_id, z.issue)}` : void 0
    };
  }
  return {
    boards: f,
    board: v,
    schema: r,
    firstView: C,
    readView: x,
    sharedViews: ue,
    sharedLoaded: te,
    sharedError: ce,
    allowedTabs: oe,
    loading: j,
    error: F,
    missing: B,
    paging: q,
    pagingError: k,
    hasMore: E,
    refresh: pe,
    loadMore: Re,
    openTab: Ce,
    openIssue: L,
    closeIssue: Ue,
    links: He,
    select: (g) => g !== v.value?.board_id ? pe(!1, g) : void 0,
    created: (g) => pe(!0, g)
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
    const t = mt(() => import("./CreateIssue-CAcqfpqw.js")), a = mt(() => import("./FieldControl-hQ4-9F5P.js")), n = () => import("./IssueDrawer-CMgpgalZ.js"), o = mt(n), i = mt(() => import("./NewBoardDialog-D_HtF7LD.js")), u = ea(), c = Lt(), f = ta(), v = D(), r = G((y) => {
      const M = Cn(v.value ?? u.value.route, y);
      return M?.board === y?.board && M?.tab === y?.tab && M?.issue === y?.issue ? y : M;
    });
    ie(() => u.value.route, () => {
      v.value = void 0;
    }, { flush: "sync" });
    function x(y) {
      const M = Cn(y.path, r.value);
      M?.board && (M.board === r.value?.board || M.board === L.value?.board_id) && (v.value = y.path), f("navigate", y);
    }
    const C = xa((y) => Pn.request(y)), j = D(!1), F = D(!1), B = D(!1), q = D(), k = D(""), E = D(!1), ue = D(!1), te = D(), ce = D(), oe = D(), me = D(), We = D(), be = D(), Fe = G(() => {
      const y = be.value?.openedItem;
      return y?.id === r.value?.issue ? y?.state : void 0;
    }), Me = D(), $e = re(), pe = G(() => $e.value?.item === r.value?.issue ? $e.value?.plan : void 0);
    let Re;
    const ae = zo(r, C, x, (y, M, V) => {
      const Z = Ln(async (le) => {
        if (le.revalidate && (await M(), await Ze()), Re !== Z || !de.value) return;
        const Xe = Math.max(
          Me.value ?? 0,
          le.minSeq ?? 0,
          le.revalidate ? ge.value?.as_of ?? 0 : 0
        ) || void 0;
        le.revalidate && Me.value === Xe && be.value?.refresh(Xe), Me.value = Xe, await We.value?.refresh({ ...le, minSeq: Xe });
      });
      Re = Z;
      const Ae = Fn(y, Z, V);
      return () => {
        Ae(), Z.stop(), Re === Z && (Re = void 0, Me.value = void 0, $e.value = void 0);
      };
    }), { boards: Ce, board: L, schema: ge, firstView: Ue, readView: He, sharedViews: g, sharedLoaded: T, sharedError: z, allowedTabs: d, loading: m, error: $, missing: A, hasMore: N, paging: W, pagingError: X } = ae, de = G(() => !!r.value && L.value?.board_id === r.value.board && !!ge.value), ke = G(() => g.value.find((y) => Bt(y) === r.value?.tab)), xe = G(() => r.value && !d.value.includes(r.value.tab) && !(Gt(r.value.tab) && !T.value) ? r.value.tab : void 0), fe = G(() => r.value?.tab === "board" || r.value?.tab === "backlog" || !!ke.value), he = D(), ye = G(() => de.value && (r.value?.issue || he.value === L.value?.board_id) ? L.value?.board_id : void 0), Se = re(), Be = G(() => Se.value?.board === r.value?.board && Se.value?.item.id === r.value?.issue ? Se.value : void 0);
    let Ie, S;
    function w() {
      clearTimeout(S), S = void 0;
    }
    function O(y) {
      if (w(), r.value?.issue) return;
      const M = L.value?.board_id;
      n().catch(() => {
      }), S = setTimeout(() => U(y, M), 80);
    }
    dt(w), ie(() => r.value?.tab, w);
    function U(y, M = L.value?.board_id, V) {
      if (!M || M !== L.value?.board_id) return;
      const Z = L.value.access.write;
      if (!V && Ie?.board === M && Ie.issue === y && Ie.writable === Z && Ie.sequence === Me.value) return;
      const Ae = qa(C, M, y, Z, Me.value, V), le = { board: M, issue: y, writable: Z, sequence: Me.value, result: Ae };
      Ie = le, Ae.catch(() => {
        Ie === le && (Ie = void 0);
      });
    }
    function Te(y, M, V, Z) {
      const Ae = Ie;
      if (Ae?.board === y && Ae.issue === M && Ae.writable === V && Ae.sequence === Z)
        return Ae.result;
    }
    function _e(y, M) {
      w(), U(y, M), ae.openIssue(y, M);
    }
    function Je(y, M) {
      L.value && (Se.value = { board: L.value.board_id, item: y, assignee: M }), _e(y.id);
    }
    ie([ye, () => r.value?.issue], ([y, M]) => {
      y && M ? U(M, y) : (w(), Se.value = void 0);
    }, { flush: "sync" }), ie(() => L.value?.board_id, () => {
      Ie = void 0;
    }), ie(() => de.value && L.value?.board_id, (y, M, V) => {
      if (!y) return;
      const Z = oe.value?.ownerDocument.defaultView;
      if (!Z?.requestIdleCallback) return;
      let Ae = 0, le = !0;
      const Xe = Z.requestAnimationFrame(() => {
        Ae = Z.requestIdleCallback(() => {
          n().then(() => {
            le && (he.value = y);
          }, () => {
          });
        }, { timeout: 600 });
      });
      V(() => {
        le = !1, Z.cancelAnimationFrame(Xe), Z.cancelIdleCallback(Ae);
      });
    });
    const Ne = /* @__PURE__ */ new Map();
    ie(() => L.value?.board_id, () => Ne.clear());
    function Ve(y) {
      const M = L.value?.board_id;
      if (!M) return Promise.reject(new Error("No board is open."));
      let V = Ne.get(y);
      return V || (V = C.boardRead(M, "get", { item: { key: y } }).then((Z) => Z.item.id), V.catch(() => Ne.delete(y)), Ne.set(y, V)), V;
    }
    _a({ board: G(() => L.value?.board_id), schema: ge, resolve: Ve });
    const ft = G(() => L.value ? tn(ge.value?.extensions, L.value.access) : []), et = G(() => Qn(ge.value, L.value?.access)), Ye = G(() => et.value.find((y) => Ct(y) === r.value?.tab)), gt = { board: "Board", backlog: "Backlog" }, at = G(() => d.value.map((y) => ({
      value: y,
      label: gt[y] ?? g.value.find((M) => Bt(M) === y)?.title ?? et.value.find((M) => Ct(M) === y)?.title ?? y
    })));
    ie(r, () => {
      ue.value = !1, k.value = "";
    }), ie(() => r.value?.issue, (y) => {
      y !== $e.value?.item && ($e.value = void 0);
    });
    let we;
    ie(() => r.value?.issue, (y, M) => {
      if (y && !M) {
        const V = oe.value?.getRootNode();
        let Z = V instanceof ShadowRoot || V instanceof Document ? V.activeElement : void 0;
        if (Z && oe.value?.contains(Z)) {
          for (; Z.shadowRoot?.activeElement; ) Z = Z.shadowRoot.activeElement;
          Z instanceof HTMLElement && (we = Z);
        }
      } else if (!y) {
        const V = we;
        we = void 0, Ze(() => {
          V?.isConnected && V.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), ie(() => L.value?.board_id, () => {
      B.value = !1, q.value = void 0;
    });
    let ne = !1;
    Tn(() => {
      ne && (Re ? l(void 0, !0) : ae.refresh(!0)), ne = !0;
    });
    function l(y, M = !1, V) {
      Re?.invalidate(y, M, V);
    }
    function p() {
      Re ? l(void 0, !0) : ae.refresh(!0);
    }
    function h(y) {
      ut(y) && l(void 0, !0);
    }
    function R({ detail: y, plan: M }) {
      $e.value = { item: y.item.id, plan: M }, Je(y.item);
    }
    function I(y) {
      const { id: M, key: V, type: Z, state: Ae, version: le } = y;
      return { id: M, key: V, type: Z, state: Ae, version: le, values: { title: Sa(y) } };
    }
    function P(y, M, V) {
      l(M, !1, V), U(y, L.value?.board_id, V), _e(y);
    }
    function H() {
      q.value = L.value?.board_id, B.value = !0;
    }
    function ee() {
      F.value = !0, j.value = !0;
    }
    async function se(y) {
      const M = ae.links()?.[y];
      if (M)
        try {
          await navigator.clipboard.writeText(new URL(M, document.baseURI).href), k.value = y === "board" ? "Board link copied." : "Issue link copied.";
        } catch {
          k.value = "Could not copy the link.";
        }
    }
    return (y, M) => (b(), _("section", {
      ref_key: "surface",
      ref: te,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": ue.value,
      "data-issue-open": !!(be.value && r.value?.issue)
    }, [
      K(Ao, {
        boards: s(Ce),
        active: s(L),
        summary: We.value?.boardSummary,
        tab: r.value?.tab,
        tabs: at.value,
        panel: s(c),
        "has-more": s(N),
        paging: s(W),
        "page-error": s(X) ? s(nt)(s(X)).message : void 0,
        "issue-open": !!r.value?.issue,
        compact: E.value,
        refreshing: s(m),
        onSelect: s(ae).select,
        onLoadMore: s(ae).loadMore,
        onCreate: ee,
        onCopy: se,
        onTab: s(ae).openTab,
        onDensity: M[1] || (M[1] = (V) => E.value = !E.value),
        onRefresh: p
      }, _n({ _: 2 }, [
        de.value && s(L) ? {
          name: "open-key",
          fn: Pe(() => [
            (b(), Y(Eo, {
              key: s(L).board_id,
              prefix: s(ge)?.key_prefix ?? s(L).key_prefix,
              resolve: Ve,
              onOpen: _e
            }, null, 8, ["prefix"]))
          ]),
          key: "0"
        } : void 0,
        de.value && fe.value ? {
          name: "filters",
          fn: Pe(() => [
            Q("div", {
              ref_key: "filterHost",
              ref: me,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "1"
        } : void 0,
        de.value && s(L) && s(ge) && s(L).access.write ? {
          name: "create-issue",
          fn: Pe(() => [
            K(s(Le), {
              type: "button",
              label: "Create issue",
              onClick: H
            }, {
              icon: Pe(({ class: V }) => [
                K(s(ze), {
                  icon: "tabler:plus",
                  class: Qe(V),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }),
            q.value === s(L).board_id ? (b(), Y(s(t), {
              visible: B.value,
              "onUpdate:visible": M[0] || (M[0] = (V) => B.value = V),
              key: s(L).board_id,
              board: s(L),
              schema: s(ge),
              work: s(C),
              onCreated: P,
              onDenied: h
            }, null, 8, ["visible", "board", "schema", "work"])) : J("", !0)
          ]),
          key: "2"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      Q("div", {
        ref_key: "body",
        ref: ce,
        class: "kanban-body"
      }, [
        Q("div", {
          ref_key: "main",
          ref: oe,
          class: "kanban-main",
          inert: ue.value || void 0
        }, [
          Q("div", {
            id: s(c),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": r.value?.tab ?? "Board"
          }, [
            k.value && !r.value?.issue ? (b(), _("div", Wo, ve(k.value), 1)) : J("", !0),
            s($) ? (b(), _("div", Do, [
              K(s(ze), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              Q("span", null, ve(s(nt)(s($)).message), 1),
              K(s(Le), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: M[2] || (M[2] = (V) => s(Re) ? p() : s(ae).refresh(!0))
              })
            ])) : J("", !0),
            r.value ? s(A) ? (b(), Y(Pt, {
              key: 3,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "This board is no longer available in Kanban.",
              hint: "It was deleted, or it is not shared with you. Choose another board above."
            })) : !de.value && s(m) ? (b(), _("div", Ko, [
              K(zn, {
                variant: r.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: E.value
              }, null, 8, ["variant", "compact"])
            ])) : s(L) && !s(ge) && !s($) ? (b(), _("div", Ho, [
              M[9] || (M[9] = lt(" Work has not finished setting up this board. ", -1)),
              K(s(Le), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: M[3] || (M[3] = (V) => s(ae).refresh(!0))
              })
            ])) : !s(L) && !s($) ? (b(), Y(Pt, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: ee
            })) : de.value && r.value && s(L) && s(ge) ? (b(), _(qe, { key: 7 }, [
              (b(), Y(Kt, { max: 3 }, [
                (b(), Y(s(vo), {
                  ref_key: "views",
                  ref: We,
                  key: s(L).board_id,
                  board: s(L),
                  schema: s(ge),
                  route: r.value,
                  work: s(C),
                  "first-view": s(Ue),
                  "read-view": s(He),
                  "shared-view": ke.value,
                  sequence: Me.value,
                  "field-control": s(a),
                  "use-principal-names": s(Ta),
                  invalidate: l,
                  compact: E.value,
                  "filter-host": me.value,
                  "open-issue-state": Fe.value,
                  onOpenIssue: Je,
                  onMoveForm: R,
                  onCreateIssue: H,
                  onPrefetchIssue: O,
                  onCancelPrefetch: w
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              r.value && s(Gt)(r.value.tab) && s(z) ? (b(), _("div", Jo, [
                Q("span", null, ve(s(nt)(s(z)).message), 1),
                K(s(Le), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: M[4] || (M[4] = (V) => s(ae).refresh(!0))
                })
              ])) : xe.value ? (b(), _("div", Go, " This view is not enabled for this board. ")) : (b(), Y(Kt, {
                key: s(L).board_id,
                max: 2
              }, [
                Ye.value ? (b(), Y(La, {
                  key: Ye.value.id,
                  placement: Ye.value,
                  board: s(L),
                  sequence: Me.value,
                  onOpen: _e,
                  onChanged: l
                }, null, 8, ["placement", "board", "sequence"])) : J("", !0)
              ], 1024))
            ], 64)) : J("", !0) : (b(), _("div", Uo, "This Kanban link is not valid."))
          ], 8, No)
        ], 8, jo),
        r.value?.issue ? (b(), _("div", Yo, ve(k.value), 1)) : J("", !0),
        de.value && r.value && s(L) && s(ge) ? (b(), _(qe, { key: 1 }, [
          ye.value ? (b(), Y(s(o), {
            ref_key: "drawer",
            ref: be,
            key: ye.value,
            board: s(L),
            schema: s(ge),
            work: s(C),
            surface: ce.value,
            "initial-issue": Te,
            issue: r.value.issue,
            "summary-item": Be.value?.item,
            "summary-assignee": Be.value?.assignee,
            sequence: Me.value,
            "planned-move": pe.value,
            "full-page": ue.value,
            "copy-status": k.value,
            onClose: s(ae).closeIssue,
            onOpen: _e,
            onChanged: l,
            onDenied: h,
            onCopy: M[5] || (M[5] = (V) => se("issue")),
            onMoveFinished: M[6] || (M[6] = (V) => $e.value = void 0),
            onFullPage: M[7] || (M[7] = (V) => ue.value = V)
          }, {
            extensions: Pe(({ issue: V }) => [
              K(s(bo), {
                board: s(L).board_id,
                item: I(V),
                placements: ft.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : J("", !0)
        ], 64)) : J("", !0)
      ], 512),
      K(ko),
      F.value ? (b(), Y(s(i), {
        key: 0,
        visible: j.value,
        "onUpdate:visible": M[8] || (M[8] = (V) => j.value = V),
        work: s(C),
        onCreated: s(ae).created
      }, null, 8, ["visible", "work", "onCreated"])) : J("", !0)
    ], 8, Vo));
  }
}), Zo = { rootComponent: Xo, plugins: [na] }, Rs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: Zo
}, Symbol.toStringTag, { value: "Module" }));
export {
  pi as A,
  zn as B,
  Vn as C,
  qa as D,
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
  Rs as O,
  Ge as W,
  ci as _,
  Ms as a,
  qs as b,
  hs as c,
  Ia as d,
  bi as e,
  $a as f,
  Ts as g,
  Ta as h,
  ms as i,
  $s as j,
  So as k,
  Sn as l,
  Mn as m,
  ut as n,
  Ot as o,
  Ht as p,
  _s as q,
  ps as r,
  gs as s,
  Sa as t,
  bs as u,
  Jt as v,
  ht as w,
  ys as x,
  ws as y,
  xs as z
};
