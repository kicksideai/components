import { u as Tn, a as ea, b as ta, P as na } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as Ne, openBlock as f, createElementBlock as q, createElementVNode as ee, normalizeClass as Ze, createVNode as H, unref as r, toDisplayString as ve, renderSlot as Dt, createTextVNode as lt, createCommentVNode as K, createBlock as X, createSlots as qn, withCtx as Re, shallowRef as se, ref as D, onScopeDispose as ut, shallowReactive as aa, watch as oe, inject as ia, provide as oa, resolveDynamicComponent as _n, Fragment as qe, renderList as De, computed as J, onErrorCaptured as sa, mergeProps as Pn, h as an, nextTick as Xe, useId as Zt, onMounted as ra, Teleport as Qt, normalizeStyle as gt, isMemoSame as la, withDirectives as vt, vShow as Tt, withModifiers as xt, defineAsyncComponent as ft, onDeactivated as ca, onActivated as ua, KeepAlive as Ut } from "vue";
import { api as Rn, on, loadByTagName as An } from "@wippy-fe/proxy";
import { Icon as Fe } from "@iconify/vue";
import Ee from "primevue/button";
import Ot from "primevue/select";
import dt from "primevue/skeleton";
import da from "primevue/menu";
import fa from "primevue/popover";
import va from "primevue/tab";
import ba from "primevue/tablist";
import ma from "primevue/tabs";
const pa = ["role"], ha = { class: "kx-empty-title" }, ga = {
  key: 0,
  class: "kx-empty-sub"
}, _t = /* @__PURE__ */ Ne({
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
    return (t, a) => (f(), q("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      ee("div", {
        class: Ze(["kx-empty-ico", e.tone])
      }, [
        H(r(Fe), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      ee("div", ha, ve(e.title), 1),
      e.hint || t.$slots.hint ? (f(), q("p", ga, [
        Dt(t.$slots, "hint", {}, () => [
          lt(ve(e.hint), 1)
        ])
      ])) : K("", !0),
      e.cta ? (f(), X(r(Ee), {
        key: 1,
        label: e.cta,
        onClick: a[0] || (a[0] = (n) => t.$emit("cta"))
      }, qn({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Re(({ class: n }) => [
            H(r(Fe), {
              icon: e.ctaIcon,
              class: Ze(n),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : K("", !0)
    ], 8, pa));
  }
}), yt = "/api/v1/work", ss = "kickside.work.kanban:pack", ya = "kickside.work.kanban:board_app";
class Ge extends Error {
  constructor(t, a) {
    super(a === 403 ? "You do not have access to do that." : a === 404 ? "That board or issue is no longer available." : a ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again."), this.status = a, this.name = "WorkError", this.code = t?.code ?? t?.details?.code ?? t?.kind, this.retryable = t?.retryable ?? t?.details?.retryable ?? (a === void 0 || a >= 500);
  }
  code;
  retryable;
}
function mt(e) {
  return e instanceof Ge && [401, 403, 404].includes(e.status ?? 0);
}
function rs(e, t, a, n) {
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
function wa(e) {
  async function t(n, o, i) {
    let c;
    try {
      c = await e(i === void 0 ? { method: n, url: o } : { method: n, url: o, data: i });
    } catch (v) {
      const b = v?.response;
      throw new Ge(b?.data, b?.status);
    }
    const u = c.data;
    if (u?.success !== !0 || u.data === void 0) throw new Ge(u, 200);
    return u.data;
  }
  function a(n, o, i = {}) {
    return t("post", `${yt}/boards/${encodeURIComponent(n)}/${o}`, i);
  }
  return {
    boards(n) {
      const o = `ui_app=${encodeURIComponent(ya)}&include_counts=false&limit=50`, i = n === void 0 ? "" : "&after=" + encodeURIComponent(n);
      return t("get", `${yt}/boards?${o}${i}`);
    },
    packs: () => t("get", `${yt}/packs`),
    createBoard: (n) => t("post", `${yt}/boards`, n),
    schema: (n) => a(n, "get_schema", { include_extensions: !0 }),
    boardRead: a,
    runView: (n, o) => t("post", `${yt}/views/${encodeURIComponent(n)}/run`, o)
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
function rt(e) {
  const t = e instanceof Ge ? e.code : void 0, a = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
  return {
    message: (a && Object.hasOwn(sn, a) ? sn[a] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: a
  };
}
function Pt() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
function bt(e) {
  if (Array.isArray(e)) return e;
  if (e === void 0 || Object.keys(e).length === 0) return [];
  throw new Error("Work returned an invalid collection.");
}
function ls(e, t, a) {
  const n = se([]), o = se(), i = se(), c = D(!1), u = D(!1), v = D(!1), b = Pt();
  let s = !1;
  function $() {
    b(), n.value = [], o.value = void 0, i.value = void 0, c.value = !1, u.value = !1, v.value = !1;
  }
  async function I(L = !1) {
    const G = L ? o.value : void 0;
    if (L && (v.value || G === void 0)) return;
    const R = b();
    s = L, v.value = !0, i.value = void 0;
    try {
      const A = await e(G);
      if (!R()) return;
      const S = new Map((L ? n.value : []).map((z) => [t(z), z]));
      for (const z of bt(A.rows)) S.set(t(z), z);
      n.value = Array.from(S.values()), o.value = A.after, u.value = A.incomplete === !0, c.value = !0;
    } catch (A) {
      if (!R()) return;
      mt(A) && (n.value = [], o.value = void 0, c.value = !1, u.value = !1, a?.(A)), i.value = A;
    } finally {
      R() && (v.value = !1);
    }
  }
  return ut($), { rows: n, after: o, error: i, pending: v, loaded: c, incomplete: u, reset: $, load: I, retry: () => I(s) };
}
const cs = 20, us = ["description", "acceptance_criteria"], Bn = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function ds(e) {
  return e.compiled;
}
function ka(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function fs(e, t) {
  const a = e.processes.find((o) => o.id === e.item_types.find((i) => i.id === t.type)?.process), n = (o) => a?.states.find((i) => i.id === o)?.name ?? o.replaceAll("_", " ");
  return typeof t.state == "string" ? n(t.state) : Object.values(t.state).map(n).join(", ");
}
function xa(e, t, a = []) {
  const n = new Map(e.fields.map((i) => [i.code, i])), o = /* @__PURE__ */ new Set([...a, ...Bn, ...t?.fields ?? []]);
  return Array.from(o).flatMap((i) => {
    const c = n.get(i);
    return c && t?.fields.includes(i) ? [c] : [];
  });
}
function vs(e, t) {
  const a = e.item_types.find((i) => i.id === t.type), o = e.processes.find((i) => i.id === a?.process)?.states.find((i) => i.id === t.state)?.require;
  return xa(e, a, o).filter((i) => Object.hasOwn(t.value_states, i.code));
}
function bs(e) {
  return Bn.includes(e.code);
}
function Ht(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function ms(e, t, a, n) {
  const o = t.access.write && bt(t.transitions).find((b) => b.id === a && b.region === n);
  if (!o) return;
  const i = e.item_types.find((b) => b.id === t.item.type), u = e.processes.find((b) => b.id === i?.process)?.states.find((b) => b.id === o.to), v = new Set([...bt(o.require), ...u?.require ?? []].filter((b) => !Ht(t.item.values[b])));
  return e.fields.filter((b) => v.has(b.code) && t.field_edit?.[b.code] !== "field_denied" && (t.field_edit?.[b.code] === "editable" || b.transition_only));
}
function Sa(e, t) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const a = e.when;
  if (a?.rel === "blocks" && a.dir === "inward" && a.where?.field === "category" && a.where.op === "nin" && a.where.value?.length === 2 && a.where.value.includes("completed") && a.where.value.includes("canceled")) {
    if (a.q === "some") return "Link an open blocker to use this transition.";
    if (a.q === "none") return "Resolve or remove open blockers before using this transition.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function ps(e, t) {
  if (!t.access.write) return [];
  const { type: a, state: n } = t.item, o = e.processes.find((s) => s.id === e.item_types.find(($) => $.id === a)?.process), i = bt(o?.transitions), c = bt(t.transitions).filter((s) => !i.some(($) => $.id === s.id && $.preparer)), u = c.map((s) => ({ edge: s }));
  if (!o) return u;
  const v = new Set(o.states.flatMap(({ run: s }) => [s?.on_pass, s?.on_fail, s?.on_cancel, s?.on_exhausted])), b = typeof n == "string" ? [[void 0, n]] : Object.entries(n);
  for (const [s, $] of b) {
    const I = o.states.find((L) => L.id === $)?.kind;
    for (const L of i)
      L.preparer || L.people === !1 || L.people !== !0 && (L.auto || v.has(L.id)) || !L.any && !bt(L.from).includes($) || c.some((R) => R.id === L.id && R.region === s) || u.push({ edge: { ...L, region: s }, reason: Sa(L, I) });
  }
  return u;
}
function hs(e, t, a) {
  const n = {}, o = [];
  for (const i of a) {
    const c = t[i];
    JSON.stringify(c) !== JSON.stringify(e[i]) && (Ht(c) ? n[i] = c : Ht(e[i]) && o.push(i));
  }
  return { ...Object.keys(n).length ? { values: n } : {}, ...o.length ? { clear: o } : {} };
}
function gs(e, t, a) {
  return a.filter((n) => !n.kind.startsWith("comment") && !(n.field && n.seq === t.created_seq)).map((n) => ({ entry: n, field: n.field ? e.fields.find((o) => o.code === n.field) : void 0 }));
}
class On extends Ge {
  constructor(t, a) {
    super({ code: t?.code ?? a, retryable: !1 }, 200), this.finding = t;
  }
}
function Ma(e) {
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
function ys(e, t) {
  const a = rt(e), n = a.code, o = e instanceof On && t?.fields.find((c) => c.code === e.finding?.field), i = n && Object.hasOwn(rn, n) ? rn[n] : a.message;
  return { code: n, message: o ? `${o.title}. ${i}` : i };
}
class ws {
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
function $a(e) {
  if (e && typeof e == "object" && "kind" in e && "id" in e) return e;
}
function ln(e) {
  const t = typeof e == "string" ? { kind: "user", id: e } : $a(e);
  if (t?.id && (t.kind === "user" || t.kind === "group")) return { type: t.kind, id: t.id };
}
function Ca(e) {
  const t = aa(/* @__PURE__ */ new Map()), a = (o) => o.type + ":" + o.id, n = /* @__PURE__ */ new Set();
  return oe(e, async (o) => {
    const i = /* @__PURE__ */ new Map();
    for (const u of o.flatMap((v) => Array.isArray(v) ? v : [v])) {
      const v = ln(u);
      v && !t.has(a(v)) && !n.has(a(v)) && i.set(a(v), v);
    }
    const c = Array.from(i.keys());
    for (const u of c) n.add(u);
    for (let u = 0; u < c.length; u += 50) {
      const v = c.slice(u, u + 50);
      try {
        const { data: b } = await Rn.post("/api/v1/principals/resolve", { refs: v.map((s) => i.get(s)) });
        if (!b?.success || !Array.isArray(b.principals)) continue;
        for (const s of b.principals)
          v.includes(a(s)) && s.label && s.label !== s.id && t.set(a(s), s.label);
      } catch {
      } finally {
        for (const b of v) n.delete(b);
      }
    }
  }, { immediate: !0 }), (o) => {
    const i = ln(o);
    return i ? t.get(a(i)) : void 0;
  };
}
const En = Symbol("kanban-markdown");
function Ia(e) {
  oa(En, e);
}
function ks() {
  const e = ia(En);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function Ta(e, t, a, n = !1, o, i) {
  return e.boardRead(t, "get", {
    item: { id: a },
    ...n ? { include: ["transitions"] } : {},
    ...o === void 0 ? {} : { min_seq: o },
    ...i ? { token: i } : {}
  });
}
async function xs(e, t, a) {
  return qa(await e.boardRead(t, "query", a));
}
function qa(e) {
  if (e.reindexing || e.incomplete) throw new Ge({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function Ss(e, t, a) {
  return e.boardRead(t, "apply", { ...a, mode: "atomic" }).then(Ma);
}
function Ln(e) {
  let t, a, n = !1, o = !1, i = !1, c = !1, u = -1 / 0, v;
  function b() {
    c || i || !o || v !== void 0 || (v = setTimeout(async () => {
      v = void 0, o = !1, i = !0, u = Date.now();
      const I = { minSeq: t, revalidate: n, ...a ? { token: a.value } : {} };
      a = void 0, n = !1;
      try {
        await e(I);
      } finally {
        i = !1, b();
      }
    }, a ? 0 : Math.max(0, 1e3 - (Date.now() - u))));
  }
  function s(I, L = !1, G) {
    I !== void 0 && (!Number.isSafeInteger(I) || I < 0) || !L && !G && I !== void 0 && t !== void 0 && I <= t || (G && (I ?? 0) >= (a?.seq ?? 0) && (a = { value: G, seq: I ?? 0 }, clearTimeout(v), v = void 0), n ||= L, I !== void 0 && (t = Math.max(t ?? 0, I)), o = !0, b());
  }
  function $() {
    c = !0, clearTimeout(v);
  }
  return { invalidate: s, stop: $ };
}
function wt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function _a(e, t) {
  return e;
}
function Pa(e, t, a) {
  if (t !== void 0 && !t) return null;
  const n = wt(e) ? e : {}, o = [
    n,
    wt(n.data) ? n.data : null,
    wt(n.payload) ? n.payload : null,
    wt(n.detail) ? n.detail : null
  ].filter(Boolean);
  for (const i of o) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const c = String(i.component_id || ""), u = String(n.topic || i.topic || "");
    if (t === void 0) {
      if (!c && (!u.startsWith("component.") || u === "component.")) continue;
    } else if (c && c !== t || !c && u !== `component.${t}`) continue;
    const v = c || t || u.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: v, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: v } : {
      event: "component.meta.changed",
      component_id: v,
      meta: _a(wt(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function Ra(e, t) {
  const a = Pa(e, t);
  return a && a.event !== "component.meta.changed" ? a : null;
}
function zn(e, t, a) {
  const n = () => t.invalidate(void 0, !0), o = on("component." + e, (c) => {
    Ra(c, e) ? a() : n();
  }), i = on("@reconnect", n);
  return () => {
    o(), i();
  };
}
const Aa = {
  key: 1,
  class: "kanban-plugin-state",
  role: "status"
}, Ba = {
  key: 2,
  class: "kanban-plugin-state",
  role: "status"
}, Oa = /* @__PURE__ */ Ne({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = D(), i = D(!1), c = D(!1);
    oe(() => a.placement.tag, async (b, s, $) => {
      let I = !0;
      if ($(() => {
        I = !1;
      }), o.value = void 0, c.value = !1, i.value = !!b, !!b)
        try {
          await An(b), I && (o.value = b);
        } catch {
          I && (c.value = !0);
        } finally {
          I && (i.value = !1);
        }
    }, { immediate: !0 });
    function u(b) {
      typeof b.detail?.itemId == "string" && b.detail.itemId && n("open", b.detail.itemId);
    }
    function v(b) {
      const s = b.detail?.seq;
      n("changed", typeof s == "number" && Number.isSafeInteger(s) && s >= 0 ? s : void 0);
    }
    return (b, s) => o.value && !c.value ? (f(), X(_n(o.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: u,
      onBoardChanged: v,
      onError: s[0] || (s[0] = ($) => c.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : i.value ? (f(), q("p", Aa, "Loading " + ve(e.placement.title) + "…", 1)) : (f(), q("p", Ba, ve(e.placement.title) + " is temporarily unavailable.", 1));
  }
}), Ea = ["data-variant"], La = { class: "kanban-visually-hidden" }, za = {
  key: 0,
  class: "kanban-skeleton-board",
  "aria-hidden": "true"
}, Fa = { class: "kanban-column-head" }, Va = { class: "kanban-skeleton-cards" }, ja = {
  key: 1,
  class: "kanban-skeleton-issue",
  "aria-hidden": "true"
}, Na = {
  key: 2,
  class: "kanban-skeleton-rows",
  "aria-hidden": "true"
}, Fn = /* @__PURE__ */ Ne({
  __name: "KanbanSkeleton",
  props: {
    variant: {},
    label: {},
    compact: { type: Boolean },
    rows: { default: 5 }
  },
  setup(e) {
    return (t, a) => (f(), q("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      ee("span", La, ve(e.label), 1),
      e.variant === "board" ? (f(), q("div", za, [
        (f(), q(qe, null, De(5, (n) => ee("div", {
          key: n,
          class: "kanban-skeleton-lane"
        }, [
          ee("div", Fa, [
            H(r(dt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          ee("div", Va, [
            (f(), q(qe, null, De(4, (o) => H(r(dt), {
              key: o,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (f(), q("div", ja, [
        H(r(dt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (f(), q(qe, null, De(6, (n) => H(r(dt), {
          key: n,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        H(r(dt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (f(), q("div", Na, [
        (f(!0), q(qe, null, De(e.rows, (n) => (f(), X(r(dt), {
          key: n,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, Ea));
  }
});
function zt(e) {
  return Array.isArray(e) ? e : [];
}
function Wa(e) {
  const a = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((n) => n && "field" in n && n.field === "type");
  if (a && "value" in a) {
    if (a.op === "in" && Array.isArray(a.value)) return new Set(a.value);
    if (a.op === "eq") return /* @__PURE__ */ new Set([a.value]);
  }
}
function cn(e, t) {
  const a = Wa(t), n = zt(e.compiled.item_types).filter((s) => a ? a.has(s.id) : !s.plugin), o = new Set(n.map((s) => s.process)), i = zt(e.compiled.processes), c = /* @__PURE__ */ new Set(), u = i.filter((s) => o.has(s.id)).flatMap((s) => s.states).filter((s) => !c.has(s.id) && !!c.add(s.id)), v = zt(e.compiled.fields), b = v.find((s) => s.code === "priority");
  return {
    itemTypes: n,
    statuses: u,
    fields: v,
    definitions: i,
    typeLabels: Object.fromEntries(n.map((s) => [s.id, s.title])),
    statusLabels: Object.fromEntries(u.map((s) => [s.id, s.name || s.id])),
    priorityLabels: Object.fromEntries((b?.options ?? []).map((s) => [s.id, s.label ?? s.id]))
  };
}
function Da(e) {
  return ["key", "number"].includes(e.index) && e.access?.read === void 0;
}
function Vn(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" || e?.category === "done" || e?.id === "done" ? "success" : e?.category === "started" ? "info" : "secondary";
}
function Kt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const { kind: t, id: a } = e;
  if ((t === "user" || t === "group") && typeof a == "string") return { kind: t, id: a };
}
const Ua = [{ field: "rank" }], St = 20, jn = 10, Nn = 25;
function en(...e) {
  const t = e.flatMap((a) => a ? "and" in a ? a.and : [a] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function un(e, t) {
  const { where: a, scopes: n, order: o } = e.view, i = en(a, ...t.map((u) => u.where)), c = [...n ?? [], ...t.flatMap((u) => u.scope ? [u.scope] : [])];
  return {
    ...i ? { where: i } : {},
    ...c.length ? { scopes: c } : {},
    order: o ?? Ua
  };
}
function dn(e, t, a, n) {
  return JSON.stringify([e, t, a.view_id, a.view, n]);
}
function fn(e, t, a, n = St) {
  return {
    ...e,
    where: en(e.where, { field: "state", op: "eq", value: t.state }, t.lane),
    after: t.after,
    min_seq: a,
    limit: n
  };
}
const Ha = /* @__PURE__ */ new Set(["kanban_list", "kanban_table"]), Wn = "view-";
function Rt(e) {
  const t = Wn + e.view_id;
  return /^[a-z][a-z0-9_-]*$/.test(t) ? t : void 0;
}
function Jt(e) {
  return e.startsWith(Wn);
}
function Gt(e, t) {
  const a = /* @__PURE__ */ new Map(), n = [];
  let o, i = !1, c;
  async function u() {
    const s = await e.boardRead(t, "list_views", { limit: 50, after: o });
    for (const $ of Array.isArray(s.views) ? s.views : []) {
      if (!("view" in $)) continue;
      const I = $.view?.type;
      (I === "kanban_board" || I === "kanban_backlog") && !a.has(I) && a.set(I, $), Ha.has(I) && !$.view.boards && Rt($) && n.push($);
    }
    o = s.after, i = !o;
  }
  async function v() {
    c ??= u().finally(() => {
      c = void 0;
    }), await c;
  }
  async function b(s) {
    for (; !a.has(s) && !i; ) await v();
    const $ = a.get(s);
    if ($) {
      if ($.view.boards || s === "kanban_board" && $.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return $;
    }
    throw new Error(s === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
  }
  return Object.assign(b, {
    async shared() {
      for (; !i; ) await v();
      return [...n];
    }
  });
}
function Dn(e) {
  return e === "board" ? "kanban_board" : "kanban_backlog";
}
function Ka(e, t, a) {
  if (!(t === "backlog" && a.view.group_by))
    return e.runView(a.view_id, { limit: t === "board" ? jn : Nn });
}
function It(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function Ja(e, t, a, n) {
  return e.boardRead(t, "get", { item: { id: a }, include: n });
}
function At(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const Ft = /* @__PURE__ */ new Map();
function Ga(e) {
  let t = Ft.get(e);
  return t || (t = An(e).catch((a) => {
    throw Ft.delete(e), a;
  }), Ft.set(e, t)), t;
}
const Bt = /* @__PURE__ */ Ne({
  __name: "ExtensionElement",
  props: {
    placement: {},
    input: {}
  },
  emits: ["filter"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = D(), i = D(!1), c = J(() => Object.fromEntries(Object.entries(a.input).map(([u, v]) => [
      "^" + u,
      v != null && typeof v == "object" ? JSON.stringify(v) : v
    ])));
    return oe(() => a.placement.tag, async (u, v, b) => {
      let s = !0;
      if (b(() => {
        s = !1;
      }), o.value = void 0, i.value = !1, !!u)
        try {
          await Ga(u), s && (o.value = u);
        } catch {
          s && (i.value = !0);
        }
    }, { immediate: !0 }), sa(() => (i.value = !0, !1)), (u, v) => o.value && !i.value ? (f(), X(_n(o.value), Pn({ key: 0 }, c.value, {
      onWorkFilter: v[0] || (v[0] = (b) => n("filter", b.detail))
    }), null, 16)) : K("", !0);
  }
}), Ya = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, Un = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, Xa = ["card_badge", "drawer_panel", "board_panel", "filter"], Za = ["read", "write", "delete", "admin"], Qa = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function it(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function et(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function ei(e) {
  return !it(e) || !et(e.id) || !Un.test(e.id) || !et(e.title) || !et(e.plugin) || !et(e.slot) || !Xa.includes(e.slot) || !et(e.access) || !Za.includes(e.access) || !Number.isSafeInteger(e.order) || !et(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!et(e.tag) || !Ya.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function tn(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const a = e.filter(ei).sort((i, c) => i.order - c.order || (i.id < c.id ? -1 : i.id === c.id ? 0 : 1)), n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  return a.filter((i) => {
    const c = i.slot === "board_panel" ? i.target : i.id, u = n.get(i.slot) ?? 0;
    return !t[i.access] || o.has(c) || u >= 16 ? !1 : (o.add(c), n.set(i.slot, u + 1), !0);
  });
}
function Hn(e, t) {
  const a = e.filter((n) => n.slot === "card_badge" && Kn(n, t));
  return { visible: a.slice(0, 2), overflow: a.slice(2) };
}
function Kn(e, t) {
  return e.target === "item" || e.target === "item:" + t;
}
function ti(e, t) {
  return {
    panels: e.filter((a) => a.slot === "drawer_panel" && Kn(a, t)),
    badges: Hn(e, t).overflow
  };
}
function Jn(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: At(e) };
}
function Mt(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((a) => Mt(a, t + 1)) : it(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([a, n]) => /^[a-zA-Z][\w]*$/.test(a) && Mt(n, t + 1));
}
function ni(e, t) {
  if (e.slot !== "filter" || !it(t)) return;
  const a = e.target.indexOf(":"), n = e.target.slice(0, a), o = e.target.slice(a + 1);
  if (n === "scope")
    return t.id !== o || !it(t.where) || !Mt(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(it) ? void 0 : { scope: { id: o, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !et(t.field) || !Un.test(t.field) || !et(t.op) || !Qa.has(t.op))) {
    if (n === "field" && t.field === o && Mt(t.value))
      return { where: { field: o, op: t.op, value: t.value } };
    if (n === "operand" && it(t.value) && Object.keys(t.value).length === 1) {
      const i = t.value.$operand;
      return !it(i) || i.id !== o || !Mt(i) ? void 0 : { where: { field: t.field, op: t.op, value: { $operand: i } } };
    }
  }
}
const Gn = {
  epic: "tabler:bolt",
  story: "tabler:bookmark",
  task: "tabler:square-check",
  bug: "tabler:bug",
  sub_task: "tabler:subtask"
}, Yt = {
  highest: "tabler:chevrons-up",
  high: "tabler:chevron-up",
  medium: "tabler:equal",
  normal: "tabler:equal",
  low: "tabler:chevron-down",
  lowest: "tabler:chevrons-down"
};
function ai(e) {
  return Gn[e] ?? "tabler:ticket";
}
const vn = ["blue", "violet", "amber", "success", "info"];
function bn(e) {
  let t = 0;
  for (const a of e) t = Math.imul(t, 31) + a.charCodeAt(0) | 0;
  return vn[Math.abs(t) % vn.length];
}
function ii(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const oi = [
  .../* @__PURE__ */ new Set([
    ...Object.values(Gn),
    ...Object.values(Yt),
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
const si = {
  key: 0,
  class: "kanban-person"
}, ri = ["title", "aria-label"], li = /* @__PURE__ */ Ne({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, a = J(() => t.name || "Assigned"), n = J(() => ii(t.name));
    return (o, i) => e.text ? (f(), q("span", si, [
      ee("span", {
        class: Ze(["kanban-assignee", "kanban-tone-" + r(bn)(e.id)]),
        "aria-hidden": "true"
      }, [
        n.value ? (f(), q(qe, { key: 0 }, [
          lt(ve(n.value), 1)
        ], 64)) : (f(), X(r(ct), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      ee("span", null, ve(a.value), 1)
    ])) : (f(), q("span", {
      key: 1,
      class: Ze(["kanban-assignee", "kanban-tone-" + r(bn)(e.id)]),
      title: a.value,
      role: "img",
      "aria-label": a.value
    }, [
      n.value ? (f(), q(qe, { key: 0 }, [
        lt(ve(n.value), 1)
      ], 64)) : (f(), X(r(ct), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, ri));
  }
}), ci = {
  key: 0,
  class: "kanban-priority-label"
}, ui = ["data-priority"], di = ["data-priority", "aria-label", "title"], fi = /* @__PURE__ */ Ne({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, a) => e.text ? (f(), q("span", ci, [
      ee("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        H(r(ct), {
          name: r(Yt)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, ui),
      lt(" " + ve(e.label ?? e.priority), 1)
    ])) : (f(), q("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      H(r(ct), {
        name: r(Yt)[e.priority] ?? "tabler:flag"
      }, null, 8, ["name"])
    ], 8, di));
  }
}), vi = ["data-type", "aria-label", "title"], bi = /* @__PURE__ */ Ne({
  __name: "IssueType",
  props: {
    type: {},
    label: {}
  },
  setup(e) {
    return (t, a) => (f(), q("span", {
      class: "kanban-card-type",
      role: "img",
      "data-type": e.type,
      "aria-label": e.label ?? e.type,
      title: e.label ?? e.type
    }, [
      H(r(ct), {
        name: r(ai)(e.type)
      }, null, 8, ["name"])
    ], 8, vi));
  }
}), mi = ["data-key", "data-card-id", "data-compact", "aria-busy"], pi = ["tabindex", "aria-label", "title"], hi = { dir: "auto" }, gi = { class: "kanban-card-meta" }, yi = ["title"], wi = {
  key: 1,
  class: "kanban-card-badges"
}, ki = ["title"], xi = ["title"], Si = { key: 0 }, Mi = ["title", "aria-label"], $i = ["tabindex", "aria-label", "aria-describedby", "disabled"], mn = /* @__PURE__ */ Ne({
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
    const a = e, n = t, o = J(() => At(a.item)), i = J(() => Hn(a.placements, a.item.type).visible), c = J(() => typeof a.item.values.priority == "string" ? a.item.values.priority : void 0), u = J(() => Kt(a.item.values.assignee)), v = J(() => {
      const b = a.item.values.labels;
      return Array.isArray(b) ? b.filter((s) => typeof s == "string") : [];
    });
    return (b, s) => (f(), q("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: s[6] || (s[6] = ($) => n("prefetch")),
      onPointerleave: s[7] || (s[7] = ($) => n("cancelPrefetch"))
    }, [
      ee("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + o.value,
        title: o.value,
        onFocus: s[0] || (s[0] = ($) => {
          n("focus"), n("prefetch");
        }),
        onBlur: s[1] || (s[1] = ($) => n("cancelPrefetch")),
        onClick: s[2] || (s[2] = ($) => n("open"))
      }, [
        ee("span", hi, ve(o.value), 1)
      ], 40, pi),
      ee("div", gi, [
        H(bi, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        ee("span", {
          class: "kanban-card-key",
          title: e.item.key
        }, ve(e.item.key), 9, yi),
        c.value ? (f(), X(fi, {
          key: 0,
          priority: c.value,
          label: e.context.priorityLabels[c.value]
        }, null, 8, ["priority", "label"])) : K("", !0),
        i.value.length || v.value.length || e.parent ? (f(), q("div", wi, [
          e.parent ? (f(), q("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(At)(e.parent)
          }, [
            ee("span", null, ve(e.parent.key), 1)
          ], 8, ki)) : v.value.length ? (f(), q("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + v.value.join(", ")
          }, [
            ee("span", null, ve(v.value[0]), 1),
            v.value.length > 1 ? (f(), q("b", Si, "+" + ve(v.value.length - 1), 1)) : K("", !0)
          ], 8, xi)) : K("", !0),
          (f(!0), q(qe, null, De(i.value, ($) => (f(), X(Bt, {
            key: $.id,
            placement: $,
            input: { item: r(Jn)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : K("", !0),
        typeof e.item.values.story_points == "number" ? (f(), q("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, ve(e.item.values.story_points), 9, Mi)) : K("", !0),
        u.value ? (f(), X(li, {
          key: 3,
          id: u.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : K("", !0)
      ]),
      e.writable ? (f(), q("button", {
        key: 0,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-card-menu",
        tabindex: e.tabIndex,
        "aria-label": "Move " + e.item.key,
        "aria-describedby": e.moveHelp,
        "aria-haspopup": "menu",
        disabled: e.pending,
        title: "Drag to move, or click for move options",
        onPointerdown: s[3] || (s[3] = ($) => n("pointer", $)),
        onKeydown: s[4] || (s[4] = ($) => n("pickup", $)),
        onClick: s[5] || (s[5] = ($) => n("menu", $))
      }, [
        H(r(ct), { name: "tabler:grip-vertical" })
      ], 40, $i)) : K("", !0)
    ], 40, mi));
  }
}), Xn = 8;
function Ci(e, t, a, n, o) {
  const i = Math.max(0, Math.floor(e / a) - 1), c = Math.min(n, i + Xn, Math.ceil((e + t) / a) + 1);
  return Array.from({ length: Math.max(0, c - i) }, (v, b) => b + i);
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
function qt(e, t) {
  return nn(t, (a) => t.tops[a] + t.heights[a] > e);
}
function Ii(e, t) {
  return nn(t, (a) => t.tops[a] + t.heights[a] / 2 > e);
}
function Ti(e, t, a) {
  const n = a.tops.length, o = Math.max(0, qt(e, a) - 1), i = Math.min(n, nn(a, (c) => a.tops[c] >= e + t) + 1);
  return Array.from({ length: Math.max(0, i - o) }, (c, u) => u + o);
}
function qi(e, t, a, n, o, i = "after") {
  if (e === o) return;
  const c = n.filter(($) => $ !== e), u = o === void 0 ? -1 : c.indexOf(o);
  if (o !== void 0 && u < 0) return;
  const v = u < 0 ? c.length : u + (i === "after" ? 1 : 0), b = c[v], s = c[v - 1];
  if (!(t === a && (n.indexOf(e) === v || !b && !s)))
    return { item: e, source: t, target: a, ...s ? { after: s } : {}, ...b ? { before: b } : {} };
}
const ot = (e, t, a) => Math.max(t, Math.min(a, e)), kt = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", Vt = (e) => ({ x: e.clientX, y: e.clientY });
function hn(e, t, a) {
  const n = Math.min(48, (a - t) / 3);
  return e < t + n ? -Math.round(18 * ot((t + n - e) / n, 0, 1)) : e > a - n ? Math.round(18 * ot((e - a + n) / n, 0, 1)) : 0;
}
function _i(e) {
  const t = se(), a = D(), n = se(), o = se(), i = D(!1), c = D(""), u = D(!1);
  let v, b = 0, s, $, I, L, G = !1;
  const R = (d) => e.columns().find((m) => m.id === d), A = (d) => e.columns().findIndex((m) => m.id === d), S = (d) => e.columnElement(A(d))?.querySelector(".kanban-column-body");
  function z(d) {
    I = d, a.value ? a.value.style.transform = kt(d) : o.value && (o.value = { ...o.value, transform: kt(d) });
  }
  function re(d) {
    I = { x: d.left, y: d.top }, o.value = { width: d.width + "px", height: d.height + "px", transform: kt(I) };
  }
  function ne(d) {
    const m = t.value;
    !m || m.target.column === d.column && m.target.row === d.row || (t.value = { ...m, target: d }, m.target.column !== d.column && e.hold([.../* @__PURE__ */ new Set([m.source.column, d.column])]), c.value = R(d.column)?.title + ", position " + (d.row + 1) + ".");
  }
  function le(d, m, M, B) {
    t.value = { item: d, source: m, target: m, keyboard: B }, n.value = d, re(M), e.hold([m.column]), c.value = "Picked up " + d.key + ". " + R(m.column)?.title + ", position " + (m.row + 1) + ".", B && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function ie(d, m, M) {
    if (d.button !== 0 || !d.isPrimary || v || t.value || u.value || !e.canMove(M.id)) return;
    const B = d.currentTarget.closest("[data-card-id]");
    if (!B) return;
    const j = Vt(d);
    v = {
      id: d.pointerId,
      source: m,
      item: M,
      rect: B.getBoundingClientRect(),
      start: j,
      point: j,
      overBoard: !0,
      rtl: getComputedStyle(B).direction === "rtl"
    };
  }
  function be(d) {
    const m = v;
    if (!(!m || d.pointerId !== m.id)) {
      if (m.point = Vt(d), !t.value) {
        if (Math.hypot(m.point.x - m.start.x, m.point.y - m.start.y) < 5) return;
        e.viewport.value?.setPointerCapture(m.id), le(m.item, m.source, m.rect, !1);
      }
      b || (b = requestAnimationFrame(fe));
    }
  }
  function We(d, m) {
    const M = e.viewport.value;
    if (!M) return;
    const { x: B, y: j } = d.point, N = M.getBoundingClientRect();
    if (d.overBoard = B >= N.left && B <= N.right && j >= N.top && j <= N.bottom, !d.overBoard) return;
    const Y = M.scrollLeft, ce = d.rtl ? N.right - B - Y : B - N.left + Y, we = ot(Math.floor(ce / e.columnStride()), 0, e.columns().length - 1), ke = e.columns()[we], ue = e.columnElement(we)?.querySelector(".kanban-column-body");
    if (!ke || !ue) return;
    const pe = ue.getBoundingClientRect(), he = ue.scrollTop, xe = j - pe.top - e.rowGap() + he, Ae = e.rows(ke.id), Ie = m.target.column === ke.id ? m.target.row : Ae.tops.length, x = Ii(xe, Ae);
    ne({ column: ke.id, row: x > Ie ? x - 1 : x });
    const w = hn(B, N.left, N.right), O = hn(j, pe.top, N.bottom), W = w ? M.scrollWidth - M.clientWidth : 0, Te = w ? ot(Y + w, d.rtl ? -W : 0, d.rtl ? 0 : W) : Y, Pe = O ? ot(he + O, 0, ue.scrollHeight - ue.clientHeight) : he;
    return { viewport: M, scroll: ue, oldX: Y, oldY: he, nextX: Te, nextY: Pe };
  }
  function fe() {
    b = 0;
    const d = v, m = t.value;
    if (!d || !m) return;
    const M = We(d, m);
    if (Le(d), !M) return;
    const { oldX: B, oldY: j, nextX: N, nextY: Y } = M;
    B !== N && (M.viewport.scrollLeft = N), j !== Y && (M.scroll.scrollTop = Y), (B !== N || j !== Y) && (b = requestAnimationFrame(fe));
  }
  function Le(d) {
    z({
      x: d.rect.left + d.point.x - d.start.x,
      y: d.rect.top + d.point.y - d.start.y
    });
  }
  function $e() {
    v && e.viewport.value?.hasPointerCapture(v.id) && e.viewport.value.releasePointerCapture(v.id), v = void 0, cancelAnimationFrame(b), b = 0;
  }
  function Me(d) {
    const m = v;
    if (!m || d.pointerId !== m.id) return;
    const M = t.value;
    M && d.type === "pointerup" && (m.point = Vt(d), We(m, M), Le(m)), $e(), M && (d.type === "pointerup" && m.overBoard ? Ue() : F());
  }
  function me(d) {
    const m = S(d.column);
    if (!m) return;
    const M = m.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!M) return;
    const B = e.rows(d.column), j = M.top + (B.tops[d.row] ?? B.size), N = m.getBoundingClientRect(), Y = e.viewport.value?.getBoundingClientRect();
    if (!(!Y || j + (B.heights[d.row] ?? 0) < N.top || j > N.bottom || M.right < Y.left || M.left > Y.right))
      return { x: M.left, y: j };
  }
  async function _e(d) {
    const m = a.value;
    if (!m || s?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const M = d ? { transform: kt(d) } : { opacity: 0 };
    $?.cancel(), $ = m.animate([{ transform: kt(I) }, M], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await $.finished.catch(() => {
    }), d && z(d), $?.cancel();
  }
  function ae(d, m, M) {
    const j = M.items.filter((N) => N.id !== d.item.id)[d.target.row];
    return qi(
      d.item.id,
      m.state,
      M.state,
      M.items.map((N) => N.id),
      j?.id,
      j ? "before" : "after"
    );
  }
  function Ce() {
    o.value = void 0, n.value = void 0, i.value = !1;
  }
  async function F(d = !0) {
    const m = t.value;
    if (!m || u.value) return;
    $e(), u.value = !0, t.value = void 0, e.hold([]), await Xe(), await _e(me(m.source)), Ce(), c.value = "Move cancelled.", u.value = !1;
    const M = R(m.source.column);
    d && m.keyboard && M && await e.focus(m.item.id, M.state);
  }
  function ye() {
    const d = t.value;
    if (!L || !d) return;
    const m = R(d.source.column), M = R(d.target.column);
    (!m || !M || (L.sequence === void 0 ? m !== L.source && M !== L.target : (m.asOf ?? -1) >= L.sequence && (M.asOf ?? -1) >= L.sequence)) && (t.value = void 0, L = void 0, u.value = !1);
  }
  oe(e.columns, ye);
  async function Ue() {
    const d = t.value;
    if (!d || u.value) return;
    const m = R(d.source.column), M = R(d.target.column), B = m && M && ae(d, m, M);
    if (!m || !M || !B || !e.canMove(d.item.id)) {
      await F();
      return;
    }
    u.value = !0;
    const j = me(d.target);
    t.value = { ...d, placed: !0 }, e.hold([]);
    const N = e.move(B);
    await Xe(), await _e(j), i.value = !0;
    const Y = await N;
    if (!G) {
      if (Y.status === "applied") {
        Ce(), c.value = "Moved " + d.item.key + " to " + M.title + ".", L = { sequence: Y.sequence, source: m, target: M }, ye(), d.keyboard && await e.focus(d.item.id, M.state);
        return;
      }
      i.value = !1, t.value = void 0, await Xe(), await _e(me(d.source)), Ce(), c.value = Y.status === "fields" ? "Complete the required fields to move " + d.item.key + "." : "Move refused. " + d.item.key + " returned to " + m.title + ".", u.value = !1, d.keyboard && Y.status !== "fields" && await e.focus(d.item.id, m.state);
    }
  }
  function Ke(d, m, M) {
    if (d.key !== " " || t.value || u.value || !e.canMove(M.id)) return;
    const B = d.currentTarget.closest("[data-card-id]");
    B && (d.preventDefault(), d.stopPropagation(), le(M, m, B.getBoundingClientRect(), !0));
  }
  async function y(d) {
    const m = t.value;
    if (!m?.keyboard || m.placed || u.value) return;
    const { key: M } = d;
    if (M === "Tab") {
      F(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(M)) return;
    if (d.preventDefault(), M === " " || M === "Enter") {
      await Ue();
      return;
    }
    const B = M === "ArrowLeft" || M === "ArrowRight", j = M === "ArrowLeft" || M === "ArrowUp" ? -1 : 1, N = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", Y = A(m.target.column), ce = e.columns()[ot(Y + (B ? j * (N ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!ce) return;
    const we = ot(m.target.row + (B ? 0 : j), 0, ce.items.length - +(ce.id === m.source.column));
    ne({ column: ce.id, row: we }), await e.reveal(ce.id, we);
    const ke = me({ column: ce.id, row: we });
    ke && t.value?.target.column === ce.id && t.value.target.row === we && z(ke);
  }
  function T(d) {
    d.key !== "Escape" || !t.value || u.value || (d.preventDefault(), d.stopPropagation(), F());
  }
  function V() {
    t.value && !u.value ? F(!1) : v && $e();
  }
  return oe([e.viewport, e.active], ([d, m], M, B) => {
    const j = d?.ownerDocument.defaultView;
    !m || !j || (s = j, j.addEventListener("pointermove", be, { passive: !0 }), j.addEventListener("pointerup", Me), j.addEventListener("pointercancel", Me), j.addEventListener("keydown", T, !0), j.addEventListener("blur", V), B(() => {
      j.removeEventListener("pointermove", be), j.removeEventListener("pointerup", Me), j.removeEventListener("pointercancel", Me), j.removeEventListener("keydown", T, !0), j.removeEventListener("blur", V), $e(), t.value && !u.value && F(!1);
    }));
  }, { flush: "post" }), ut(() => {
    G = !0, $e(), $?.cancel(), e.hold([]);
  }), { pick: t, moving: u, lift: a, liftItem: n, liftBox: o, landing: i, announcement: c, begin: ie, pickup: Ke, keyboard: y, finish: Ue, start: le, setTarget: ne };
}
const Pi = {
  key: 0,
  class: "kanban-window-tools"
}, Ri = {
  key: 1,
  class: "kanban-status-nav",
  "aria-label": "Jump to status"
}, Ai = ["data-moving", "data-compact"], Bi = { class: "kanban-column-head" }, Oi = ["data-status-tone"], Ei = ["title"], Li = ["aria-label"], zi = ["onScrollPassive"], Fi = ["onKeydown"], Vi = {
  key: 1,
  class: "kanban-drop-slot",
  "aria-hidden": "true"
}, ji = {
  key: 0,
  class: "kanban-column-footer"
}, Ni = {
  key: 0,
  role: "alert"
}, Wi = {
  key: 1,
  class: "kanban-column-empty"
}, Di = {
  key: 2,
  class: "kanban-column-empty"
}, Ui = ["id"], Hi = {
  class: "kanban-visually-hidden",
  role: "status"
}, gn = 2, Ki = 18, Ji = 44, Gi = 7, Yi = /* @__PURE__ */ Ne({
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
    const n = e, o = a, i = D(), c = D(), u = se([]), v = D(0), b = D(0), s = D(0), $ = D(), I = se(/* @__PURE__ */ new Map()), L = Zt(), G = D(0), R = D(0), A = J(() => v.value <= 520), S = D(0);
    oe(v, (l) => {
      (!n.frozen || !S.value) && (S.value = l);
    }, { immediate: !0 });
    const z = J(() => Math.max(
      (A.value ? 260 : 216) + G.value,
      (S.value + G.value) / Math.min(5, n.columns.length || 1)
    )), re = J(() => Math.max(v.value, z.value * n.columns.length - G.value)), ne = J(() => {
      const l = n.openIssueState;
      if (!l) return -1;
      const p = typeof l == "string" ? [l] : Object.values(l);
      return n.columns.findIndex((h) => p.includes(h.state));
    });
    oe([ne, v, z], ([l]) => {
      l >= 0 && v.value && nt(l);
    }, { flush: "post" });
    const le = _i({
      viewport: i,
      active: () => n.active,
      columns: () => n.columns,
      columnElement: je,
      columnStride: () => z.value,
      rowGap: () => R.value,
      rows: (l) => ae(n.columns.find((p) => p.id === l)).rows,
      canMove: x,
      hold: (l) => o("hold", l),
      move: (l) => n.move(l),
      reveal: Ye,
      focus: (l, p) => tt(l, p, !0)
    }), { pick: ie, moving: be, lift: We, liftItem: fe, liftBox: Le, landing: $e, announcement: Me } = le, me = se(/* @__PURE__ */ new Map());
    function _e(l) {
      const p = me.value.get(l.id);
      if (p) return p;
      const h = z.value - G.value - 4 * R.value - 26, _ = n.compact || At(l).length * Gi <= h ? 1 : 2;
      return Ji + _ * Ki;
    }
    function ae(l) {
      const p = pn(l.items.map(_e), R.value), h = ie.value, _ = h?.source.column === l.id, C = h?.target.column === l.id;
      let P = -1;
      if (h && (_ || C && h.placed)) {
        const g = h.source.row;
        P = l.items[g]?.id === h.item.id ? g : l.items.findIndex((k) => k.id === h.item.id);
      }
      if (!h || P < 0 && !C) return { base: p, rows: p, remove: P, insertion: -1 };
      const U = p.heights.filter((g, k) => k !== P), te = C ? Math.min(h.target.row, U.length) : -1;
      return te >= 0 && U.splice(te, 0, _e(h.item)), { base: p, rows: pn(U, R.value), remove: P, insertion: te };
    }
    const Ce = /* @__PURE__ */ new Map();
    let F;
    const ye = {
      mounted(l, { value: p }) {
        p && (Ce.set(l, p), F?.observe(l));
      },
      beforeUnmount(l) {
        Ce.delete(l), F?.unobserve(l);
      }
    };
    function Ue(l) {
      let p;
      for (const { target: h, borderBoxSize: _ } of l) {
        const C = Ce.get(h), P = _[0]?.blockSize;
        !C || !P || me.value.get(C) === P || (p ??= new Map(me.value), p.set(C, P));
      }
      p && Ke(() => {
        me.value = p;
      });
    }
    async function Ke(l) {
      const p = T.value.flatMap((C) => {
        const P = n.columns[C], U = pe.get(P.id) ?? I.value.get(P.id) ?? 0;
        if (!U) return [];
        const { base: te } = ae(P), g = qt(U, te);
        return g < te.tops.length ? [{ id: P.id, item: P.items[g].id, within: U - te.tops[g] }] : [];
      });
      l();
      const h = new Map(I.value);
      let _ = !1;
      for (const { id: C, item: P, within: U } of p) {
        const te = n.columns.find((E) => E.id === C), g = te?.items.findIndex((E) => E.id === P) ?? -1;
        if (!te || g < 0) continue;
        const k = ae(te).base.tops[g] + U;
        k !== (pe.get(C) ?? I.value.get(C)) && (pe.delete(C), h.set(C, k), _ = !0);
      }
      _ && await he(h);
    }
    const y = J((l) => {
      if (!v.value || !b.value) return [];
      const p = Ci(s.value, v.value, z.value, n.columns.length), h = ie.value ? [ie.value.source.column, ie.value.target.column].map((_) => n.columns.findIndex((C) => C.id === _)) : [];
      for (const _ of new Set(h))
        if (!(_ < 0 || p.includes(_))) {
          if (p.length === Xn) {
            const C = p.find((P) => P * z.value < s.value - z.value && !h.includes(P)) ?? [...p].reverse().find((P) => !h.includes(P));
            C !== void 0 && p.splice(p.indexOf(C), 1);
          }
          p.push(_);
        }
      return h.length && p.sort((_, C) => _ - C), l?.length === p.length && p.every((_, C) => _ === l[C]) ? l : p;
    }), T = se([]);
    let V = 0;
    function d() {
      V = 0;
      const l = y.value, p = T.value.filter((P) => l.includes(P)), h = l.filter((P) => !p.includes(P)), _ = (P) => P * z.value < s.value + v.value && (P + 1) * z.value > s.value, C = [...h.filter(_), ...h.filter((P) => !_(P))].slice(0, gn);
      T.value = [...p, ...C].sort((P, U) => P - U), h.length > C.length && (V = requestAnimationFrame(d));
    }
    oe(y, (l) => {
      cancelAnimationFrame(V), V = 0, l.filter((h) => !T.value.includes(h)).length <= gn || !T.value.length || ie.value ? T.value = l : d();
    }, { immediate: !0 });
    const m = J(() => s.value === 0 ? n.columns[0]?.id : s.value >= re.value - v.value - 1 ? n.columns.at(-1)?.id : n.columns[Math.round(s.value / z.value)]?.id), M = J(() => n.columns.map((l) => ({ id: l.id, title: l.title + " (" + l.count + ")" }))), B = J(() => new Map(n.columns.flatMap((l) => l.items.map((p) => [p.id, p]))));
    function j(l) {
      return l.parent ? B.value.get(l.parent) : void 0;
    }
    const N = J(() => Object.fromEntries(n.context.statuses.map((l) => [l.id, Vn(l)]))), Y = J(() => T.value.find((l) => n.columns[l].items.length > 0));
    let ce, we = 0, ke = 0, ue;
    const pe = /* @__PURE__ */ new Map();
    oe(() => T.value.map((l) => n.columns[l].id).join("\0"), () => {
      o("visible", T.value.map((l) => n.columns[l].id));
    }, { immediate: !0 }), oe(() => n.columns, async (l, p) => {
      const h = new Map(I.value);
      for (const _ of T.value) {
        const C = l[_], P = p.find((de) => de.id === C.id), U = je(_)?.querySelector(".kanban-column-body");
        if (!P || !U || P === C || !U.scrollTop || ie.value?.source.column === C.id || ie.value?.target.column === C.id) continue;
        const te = ae(P).base, g = qt(U.scrollTop, te), k = P.items[g], E = k ? C.items.findIndex((de) => de.id === k.id) : -1;
        if (E < 0) continue;
        const Z = U.scrollTop + ae(C).base.tops[E] - te.tops[g];
        Z !== U.scrollTop && h.set(C.id, Z);
      }
      [...h].every(([_, C]) => I.value.get(_) === C) || await he(h);
    }), oe([z, () => n.compact], () => Ke(() => {
      me.value = /* @__PURE__ */ new Map();
      for (const l of Ce.keys())
        F?.unobserve(l), F?.observe(l);
    })), ra(() => {
      const l = i.value;
      if (!l) return;
      const p = () => {
        const h = getComputedStyle(l);
        R.value = parseFloat(h.rowGap) || 0, G.value = parseFloat(h.columnGap) || 0, v.value = l.clientWidth, b.value = l.clientHeight;
      };
      p(), F = new ResizeObserver(Ue);
      for (const h of Ce.keys()) F.observe(h);
      ce = new ResizeObserver(([h]) => {
        !h || h.contentRect.width <= 0 || p();
      }), ce.observe(l);
    }), oe(() => n.active, (l) => {
      l || (cancelAnimationFrame(ke), ke = 0, pe.clear(), ue = void 0, we++, c.value?.hide());
    }), ut(() => {
      ce?.disconnect(), F?.disconnect(), cancelAnimationFrame(ke), cancelAnimationFrame(V), we++;
    });
    async function he(l) {
      I.value = l, await Xe();
      for (const p of T.value) {
        const h = je(p)?.querySelector(".kanban-column-body");
        h && (h.scrollTop = l.get(n.columns[p].id) ?? 0);
      }
    }
    const xe = J((l) => {
      const p = T.value.map(h);
      return l?.length === p.length && p.every((_, C) => _ === l[C]) ? l : p;
      function h(_) {
        const C = n.columns[_], P = ie.value, U = P?.source.column === C.id, te = P?.target.column === C.id, { base: g, rows: k, remove: E, insertion: Z } = ae(C), de = k.tops.length, ze = Ti(I.value.get(C.id) ?? 0, Math.max(0, b.value - 40), k), ge = U || te ? P : void 0, Et = P?.placed ? Number(te && E < 0) - Number(U && !te && E >= 0) : 0, ht = C.count + Et, Be = ze.map((He) => {
          const Ct = k.tops[He];
          if (He === Z) return { row: He, top: Ct, shift: 0, item: P?.placed ? P.item : void 0 };
          const at = He - +(Z >= 0 && He > Z), Lt = at + +(E >= 0 && at >= E);
          return { row: He, top: g.tops[Lt], shift: Ct - g.tops[Lt], item: C.items[Lt] };
        }), Oe = l?.find((He) => He.index === _);
        return Oe && Oe.size === k.size && Oe.preview === ge && Oe.rows.length === Be.length && Be.every((He, Ct) => {
          const at = Oe.rows[Ct];
          return at.row === He.row && at.item === He.item && at.top === He.top && at.shift === He.shift;
        }) ? Oe.column === C ? Oe : { ...Oe, column: C, count: ht } : { column: C, index: _, rows: Be, window: ze, size: k.size, slots: de, count: ht, target: te && !P?.placed, preview: ge };
      }
    });
    function Ae(l, p) {
      return $.value ? p.some(({ item: h }) => h?.id === $.value) ? $.value : "" : l === Y.value ? "first" : "";
    }
    function Ie(l, p, h) {
      return $.value === l.id || !$.value && p === Y.value && h === 0 ? 0 : -1;
    }
    function x(l) {
      return n.writable && !n.pendingIds.has(l);
    }
    function w() {
      return i.value && getComputedStyle(i.value).direction === "rtl";
    }
    function O(l, p) {
      pe.set(l, p.currentTarget.scrollTop), Te();
    }
    function W(l) {
      ue = Math.abs(l.currentTarget.scrollLeft), Te();
    }
    function Te() {
      ke || (ke = requestAnimationFrame(() => {
        if (ke = 0, ue !== void 0 && (s.value = ue, ue = void 0), pe.size) {
          I.value = new Map([...I.value, ...pe]);
          for (const [l, p] of pe) {
            const h = n.columns.find((_) => _.id === l);
            h && o("window", l, qt(p, ae(h).rows));
          }
          pe.clear();
        }
      }));
    }
    const Pe = {
      mounted(l, { value: p }) {
        const h = I.value.get(p);
        h && (l.scrollTop = h);
      }
    };
    async function Je(l) {
      const p = i.value;
      l < 0 || !p || (s.value = Math.min(l * z.value, p.scrollWidth - p.clientWidth), await Xe(), p.scrollLeft = w() ? -s.value : s.value);
    }
    function Ve(l) {
      return Je(n.columns.findIndex((p) => p.id === l));
    }
    function je(l) {
      return i.value?.querySelector('[data-column-index="' + l + '"]');
    }
    function nt(l) {
      const p = l * z.value, h = Math.abs(i.value?.scrollLeft ?? 0);
      if (p < h || p + z.value - G.value > h + v.value) return Je(l);
    }
    async function Ye(l, p) {
      const h = n.columns.findIndex((te) => te.id === l);
      await nt(h), await Xe();
      const _ = je(h)?.querySelector(".kanban-column-body");
      if (!_ || p < 0) return;
      const C = ae(n.columns[h]).rows, P = C.tops[p] ?? C.size, U = P + (C.heights[p] ?? 0) + 2 * R.value;
      P < _.scrollTop ? _.scrollTop = P : U > _.scrollTop + _.clientHeight && (_.scrollTop = U - _.clientHeight), I.value = new Map(I.value).set(l, _.scrollTop), await Xe();
    }
    async function tt(l, p, h = !1) {
      const _ = ie.value, C = _?.placed && _.item.id === l ? n.columns.find((k) => k.id === _.target.column) : n.columns.find((k) => k.items.some((E) => E.id === l)) ?? n.columns.find((k) => k.state === p);
      if (!C) {
        i.value?.focus();
        return;
      }
      const P = _?.placed && _.item.id === l ? _.target.row : C.items.findIndex((k) => k.id === l);
      await Ye(C.id, P);
      const U = je(n.columns.indexOf(C)), te = '[data-card-id="' + CSS.escape(l) + '"] ' + (h ? ".kanban-card-menu" : ".kanban-card-title"), g = U?.querySelector(te);
      if (!g) {
        U?.focus({ preventScroll: !0 });
        return;
      }
      $.value = l, g.focus({ preventScroll: !0 });
    }
    t({ restore: tt });
    function pt(l, p, h) {
      if (!(l.target instanceof HTMLElement) || !l.target.classList.contains("kanban-card-title")) return;
      let _ = p, C = h;
      if (l.key === "ArrowDown") C++;
      else if (l.key === "ArrowUp") C--;
      else if (l.key === "ArrowRight") _ += w() ? -1 : 1;
      else if (l.key === "ArrowLeft") _ += w() ? 1 : -1;
      else return;
      const P = n.columns[_], U = P?.items[Math.min(C, P.items.length - 1)];
      !P || !U || (l.preventDefault(), tt(U.id, P.state));
    }
    async function Qe(l, p, h, _, C) {
      if (ie.value || be.value || !x(h)) return;
      const P = n.columns.findIndex((de) => de.id === p), U = n.columns[P], te = n.columns.find((de) => de.id === _);
      if (!U || !te) return;
      const g = U.items.findIndex((de) => de.id === h), k = U.items[g], E = je(P)?.querySelector('[data-card-id="' + CSS.escape(h) + '"]');
      if (!E || !k) return;
      const Z = C ? Math.max(0, Math.min(g + C, U.items.length - 1)) : te.items.length;
      le.start(k, { column: U.id, row: g }, E.getBoundingClientRect(), l.detail === 0), le.setTarget({ column: te.id, row: Z }), await Ye(te.id, Z), await le.finish();
    }
    async function Se(l, p, h, _) {
      const C = ++we, P = p.items.length, U = [
        { label: "Move up", disabled: _ === 0, command: () => Qe(l, p.id, h.id, p.id, -1) },
        { label: "Move down", disabled: _ === P - 1, command: () => Qe(l, p.id, h.id, p.id, 1) }
      ];
      u.value = [...U, { label: "Checking eligible statuses…", disabled: !0 }], c.value?.toggle(l);
      try {
        const te = await n.destinations(h);
        if (C !== we) return;
        u.value = [...U, ...te.map((g) => ({
          label: n.context.statusLabels[g] ?? g,
          command: () => {
            const k = n.columns.find((E) => E.state === g);
            k && Qe(l, p.id, h.id, k.id);
          }
        }))];
      } catch (te) {
        C === we && (u.value = [...U, { label: rt(te).message, disabled: !0 }]);
      }
    }
    function Q(l) {
      const p = n.paging.get(l.id);
      return p === void 0 || p === !0 ? void 0 : rt(p).message;
    }
    return (l, p) => (f(), q(qe, null, [
      (f(), X(Qt, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && e.columns.length > 5 ? (f(), q("div", Pi, [
          H(r(Ot), {
            "model-value": m.value,
            options: M.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": Ve
          }, null, 8, ["model-value", "options"])
        ])) : e.active && A.value && e.columns.length > 1 ? (f(), q("nav", Ri, [
          (f(!0), q(qe, null, De(e.columns, (h) => (f(), X(r(Ee), {
            key: h.id,
            label: h.title,
            "aria-current": m.value === h.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: "secondary",
            onClick: (_) => Ve(h.id)
          }, null, 8, ["label", "aria-current", "onClick"]))), 128))
        ])) : K("", !0)
      ], 8, ["to", "disabled"])),
      ee("section", {
        ref_key: "viewport",
        ref: i,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(ie) || r(be) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: W,
        onKeydown: p[4] || (p[4] = //@ts-ignore
        (...h) => r(le).keyboard && r(le).keyboard(...h))
      }, [
        ee("div", {
          class: "kanban-board-track",
          style: gt({ width: re.value + "px" })
        }, [
          (f(!0), q(qe, null, De(xe.value, ({ column: h, index: _, rows: C, size: P, slots: U, count: te, target: g }, k, E, Z) => {
            const de = [
              h,
              _,
              C,
              P,
              U,
              te,
              g,
              z.value,
              e.unused,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              Ae(_, C),
              ...C.map(({ item: ge }) => ge && e.person(ge)),
              ...C.map(({ item: ge }) => ge && j(ge))
            ];
            if (Z && Z.el && Z.key === h.id && la(Z, de)) return Z;
            const ze = (f(), q("section", {
              key: h.id,
              class: "kanban-column kx-focus-outline",
              style: gt({ width: z.value - G.value + "px", insetInlineStart: _ * z.value + "px" }),
              "data-state": h.state,
              "data-column-index": _,
              "data-drop-target": g || void 0,
              "aria-label": h.title,
              tabindex: "-1"
            }, [
              ee("header", Bi, [
                ee("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": N.value[h.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Oi),
                ee("h2", {
                  title: h.title
                }, ve(h.title), 9, Ei),
                ee("span", {
                  class: "kanban-column-count",
                  "aria-label": te + " issues"
                }, ve(te), 9, Li)
              ]),
              vt((f(), q("div", {
                class: "kanban-column-body",
                onScrollPassive: (ge) => O(h.id, ge)
              }, [
                ee("div", {
                  class: "kanban-row-track",
                  style: gt({ height: P + "px" })
                }, [
                  (f(!0), q(qe, null, De(C, ({ row: ge, top: Et, shift: ht, item: Be }) => vt((f(), q("div", {
                    key: Be?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: gt({
                      insetBlockStart: Et + "px",
                      height: Be || !r(Le) ? void 0 : r(Le).height,
                      transform: ht ? "translateY(" + ht + "px)" : void 0
                    }),
                    onKeydown: (Oe) => Be && pt(Oe, _, ge)
                  }, [
                    Be ? (f(), X(mn, {
                      key: 0,
                      item: Be,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(Be.id),
                      person: e.person(Be),
                      parent: j(Be),
                      "move-help": r(L),
                      "tab-index": Ie(Be, _, ge),
                      onOpen: (Oe) => o("open", Be),
                      onFocus: (Oe) => $.value = Be.id,
                      onPrefetch: (Oe) => o("prefetch", Be.id),
                      onCancelPrefetch: p[0] || (p[0] = (Oe) => o("cancelPrefetch")),
                      onMenu: (Oe) => Se(Oe, h, Be, ge),
                      onPickup: (Oe) => r(le).pickup(Oe, { column: h.id, row: ge }, Be),
                      onPointer: (Oe) => r(le).begin(Oe, { column: h.id, row: ge }, Be)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (f(), q("div", Vi))
                  ], 44, Fi)), [
                    [ye, Be?.id]
                  ])), 128))
                ], 4),
                h.after ? (f(), q("div", ji, [
                  Q(h) ? (f(), q("p", Ni, ve(Q(h)), 1)) : K("", !0),
                  H(r(Ee), {
                    label: Q(h) ? "Retry" : "Load more issues",
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(h.id) === !0,
                    onClick: (ge) => o("more", h)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : e.unused && e.writable && !_ ? (f(), q("div", Wi, [
                  H(r(Ee), {
                    label: "Create the first issue",
                    text: "",
                    size: "small",
                    onClick: p[1] || (p[1] = (ge) => o("create"))
                  }, {
                    icon: Re(({ class: ge }) => [
                      H(r(Fe), {
                        icon: "tabler:plus",
                        class: Ze(ge),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  })
                ])) : U ? K("", !0) : (f(), q("p", Di, [
                  H(r(Fe), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  p[5] || (p[5] = lt(" No issues", -1))
                ]))
              ], 40, zi)), [
                [Pe, h.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return ze.memo = de, ze;
          }, p, 2), 128))
        ], 4)
      ], 40, Ai),
      r(Le) && r(fe) ? vt((f(), q("div", {
        key: 0,
        ref_key: "lift",
        ref: We,
        class: "kanban-drag-lift",
        style: gt(r(Le)),
        inert: "",
        "aria-hidden": "true"
      }, [
        H(mn, {
          item: r(fe),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(fe)),
          parent: j(r(fe)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [Tt, !r($e)]
      ]) : K("", !0),
      ee("span", {
        id: r(L),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, Ui),
      ee("span", Hi, ve(r(Me)), 1),
      H(r(da), {
        ref_key: "menu",
        ref: c,
        model: u.value,
        popup: ""
      }, null, 8, ["model"])
    ], 64));
  }
});
function yn(e, t, a = []) {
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
  const v = i?.find((s) => !s.region && s.to === t.target);
  if (!v) return;
  const b = [.../* @__PURE__ */ new Set([...v.require ?? [], ...a])].filter((s) => n.values[s] == null);
  if (!b.some((s) => c?.[s] !== "editable"))
    return {
      operations: [{ op: "transition", item: n.id, transition: v.id, expect_version: n.version }, ...u],
      required: b
    };
}
const Xi = { class: "kanban-filter-fields" }, Zi = ["for"], Qi = {
  key: 0,
  class: "kanban-filter-chips",
  role: "group",
  "aria-label": "Active filters"
}, eo = /* @__PURE__ */ Ne({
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
    const a = e, n = t, o = D(), i = D(), c = D(!1), u = Zt(), v = J(() => {
      const R = a.context.fields.filter(Da), A = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((S) => ({ id: S.id, label: S.title })) },
        { id: "state", title: "Status", options: a.context.statuses.map((S) => ({ id: S.id, label: S.name })) },
        ...R.filter((S) => S.code === "priority" && S.options?.length).map((S) => ({ id: S.code, title: S.title ?? S.code, options: S.options ?? [] }))
      ];
      for (const S of a.placements) {
        if (S.slot !== "filter" || S.tag || !S.target.startsWith("field:")) continue;
        const z = S.target.slice(6);
        if (A.some((ne) => ne.id === z)) continue;
        const re = a.context.fields.find((ne) => ne.code === z)?.options;
        re?.length && A.push({ id: z, title: S.title, options: re });
      }
      return A;
    }), b = J(() => a.placements.filter((R) => R.slot === "filter" && R.tag));
    function s(R, A) {
      const S = a.selection.filter((z) => z.id !== R);
      A && S.push(A), n("apply", S);
    }
    function $(R) {
      const A = a.selection.find((S) => S.id === R)?.selection.where;
      return A && "value" in A ? A.value : void 0;
    }
    function I(R, A) {
      const S = R.options.find((z) => z.id === A);
      s(R.id, S ? {
        id: R.id,
        label: R.title + ": " + (S.label ?? S.id),
        selection: { where: { field: R.id, op: "eq", value: S.id } }
      } : void 0);
    }
    function L(R, A) {
      if (A === null) return s(R.id);
      const S = ni(R, A);
      S && s(R.id, { id: R.id, label: R.title, selection: S });
    }
    function G() {
      c.value = !0, i.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (R, A) => (f(), q(qe, null, [
      (f(), X(Qt, {
        to: e.control,
        disabled: !e.control
      }, [
        ee("div", {
          ref_key: "anchor",
          ref: i,
          class: "kanban-filter-anchor"
        }, [
          H(r(Ee), {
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
            onClick: A[0] || (A[0] = xt((S) => o.value?.toggle(S), ["stop"]))
          }, {
            icon: Re(({ class: S }) => [
              H(r(Fe), {
                icon: "tabler:filter",
                class: Ze(S),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded"]),
          H(r(fa), {
            ref_key: "popover",
            ref: o,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": "Issue filters",
            onShow: G,
            onHide: A[1] || (A[1] = (S) => c.value = !1)
          }, {
            default: Re(() => [
              ee("div", Xi, [
                (f(!0), q(qe, null, De(v.value, (S) => (f(), q("div", {
                  key: S.id,
                  class: "kanban-filter-field"
                }, [
                  ee("label", {
                    for: r(u) + "-" + S.id
                  }, ve(S.title), 9, Zi),
                  H(r(Ot), {
                    "input-id": r(u) + "-" + S.id,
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
                    "onUpdate:modelValue": (z) => I(S, z)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (f(!0), q(qe, null, De(b.value, (S) => (f(), X(Bt, {
                  key: S.id,
                  placement: S,
                  input: { board: e.board, target: S.target, selection: e.selection.find((z) => z.id === S.id)?.selection },
                  onFilter: (z) => L(S, z)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 512)
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (f(), q("div", Qi, [
        (f(!0), q(qe, null, De(e.selection, (S) => (f(), X(r(Ee), {
          key: S.id,
          label: S.label,
          "icon-pos": "right",
          "aria-label": "Remove " + S.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (z) => s(S.id)
        }, {
          icon: Re(() => [
            H(r(Fe), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (f(), X(r(Ee), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: A[2] || (A[2] = (S) => n("apply", []))
        })) : K("", !0)
      ])) : K("", !0)
    ], 64));
  }
});
function wn(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function to(e, t, a) {
  const n = await e.boardRead(t, "apply", a), o = (n.outcomes ?? []).find((i) => i.status !== "applied" && i.status !== "unchanged");
  if (o) {
    const i = o.findings?.[0]?.code ?? o.error?.code ?? o.status, c = new Ge({ code: i, retryable: !1 }, o.status === "denied" ? 403 : 409), u = i === "version_mismatch" ? "This issue changed. Open it again to review the latest version before saving." : o.findings?.[0]?.message;
    throw u && (c.message = u), c;
  }
  if (!n.outcomes?.length) throw new Ge({ retryable: !0 });
  return n;
}
const Xt = 200, kn = Xt - St;
function no(e, t, a) {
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
function ao(e, t) {
  let a = e.items.length === t.items.length;
  const n = e.items.map((o, i) => {
    const c = t.items[i];
    return c?.id === o.id && c.version === o.version ? c : (a = !1, o);
  });
  return a ? t.items : n;
}
function io(e, t) {
  return t == null ? { field: e, op: "is_null", value: !0 } : { field: e, op: "eq", value: t };
}
function jt(e, t, a, n) {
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
function oo(e, t, a) {
  if (!a) return [{ id: "", columns: jt(e, t.groups ?? [], t.as_of) }];
  const n = /* @__PURE__ */ new Map();
  for (const i of t.groups ?? [])
    for (const c of i.groups ?? []) {
      const u = JSON.stringify(c.value ?? null), v = n.get(u) ?? { value: c.value, buckets: [] };
      v.buckets.push({ ...c, value: i.value, field: "state" }), n.set(u, v);
    }
  const o = e.fields.find((i) => i.code === a);
  return n.size ? Array.from(n, ([i, c]) => {
    const u = c.value, v = u == null ? "No " + (o?.title ?? a) : o?.options?.find((b) => b.id === u)?.label ?? String(u);
    return { id: i, title: v, columns: jt(e, c.buckets, t.as_of, io(a, u)) };
  }) : [{ id: "", columns: jt(e, [], t.as_of) }];
}
function so(e) {
  const t = /* @__PURE__ */ new Map(), a = se([]), n = se(), o = se([]), i = se(), c = se([void 0]), u = D(0), v = se(), b = D(!1), s = D(!1), $ = se(/* @__PURE__ */ new Map()), I = J(() => cn(e.schema(), n.value)), L = Pt(), G = se([]), R = se(/* @__PURE__ */ new Set());
  let A = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), z = 0, re = 0, ne = 0;
  const le = () => ({
    filters: a.value,
    saved: n.value,
    lanes: o.value,
    backlog: i.value,
    anchors: c.value,
    backlogIndex: u.value,
    visible: G.value,
    subgroupLimited: s.value,
    columnEdges: A,
    rowOffsets: S,
    sequence: re
  }), ie = /* @__PURE__ */ new Map();
  let be = e.firstView;
  function We(y, T = !1) {
    mt(y) && (ie.clear(), t.clear(), fe(), T || e.accessLost()), v.value = y;
  }
  function fe() {
    z++, L(), re = 0, n.value = void 0, G.value = [], R.value = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), o.value = [], i.value = void 0, c.value = [void 0], u.value = 0, v.value = void 0, s.value = !1, b.value = !1, $.value = /* @__PURE__ */ new Map();
  }
  const Le = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  oe([() => e.board().board_id, () => e.schema().generation, e.tab], ([y, T, V], [d, m, M]) => {
    y !== d && (ne = 0), y !== d || T !== m ? (ie.clear(), t.clear()) : ie.set(M, le()), a.value = [], fe();
    const B = ie.get(V);
    B && (a.value = B.filters, n.value = B.saved, o.value = B.lanes, i.value = B.backlog, c.value = B.anchors, u.value = B.backlogIndex, G.value = B.visible, s.value = B.subgroupLimited, A = B.columnEdges, S = B.rowOffsets, re = B.sequence);
  }, { flush: "sync" }), oe(() => e.board().access.read, (y) => {
    y || (ie.clear(), fe());
  }, { flush: "sync" }), ut(() => {
    z++, L();
  });
  function $e(y) {
    a.value = y, fe();
  }
  function Me(y) {
    return Math.max(re, ne, y ?? 0) || void 0;
  }
  const me = (y) => y === "backlog" || !!e.sharedView?.();
  function _e(y) {
    const T = e.tab();
    if (T !== "board" && !me(T) || b.value) return;
    const V = Math.max(ne, y ?? 0), d = T !== "board" ? !!i.value && i.value.as_of >= V : !!o.value.length && o.value.every((m) => m.columns.every((M) => !G.value.length || G.value.includes(M.id) ? (M.asOf ?? 0) >= V : !0));
    !v.value && d || ae({ minSeq: y, revalidate: !1 });
  }
  async function ae({ minSeq: y, revalidate: T, token: V } = { revalidate: !1 }, d) {
    ne = Math.max(ne, y ?? 0), T && (ie.clear(), t.clear());
    const m = e.tab();
    if (m !== "board" && !me(m)) return;
    const M = e.board();
    if (!M.access.read) {
      fe();
      return;
    }
    const B = Le(), j = L(), N = n.value, Y = a.value, ce = m === "board" || m === "backlog" ? void 0 : e.sharedView?.(), we = !T && be?.board === M.board_id && be.tab === m ? be : void 0;
    be = void 0, b.value = !0, v.value = void 0;
    try {
      const ke = e.readView?.() ?? Gt(e.work, M.board_id), ue = ce ?? (!T && t.get(B) || await (we?.view ?? ke(Dn(m === "board" ? "board" : "backlog"))));
      if (!j()) return;
      N && dn(M.board_id, e.schema().generation, N, Y) !== dn(M.board_id, e.schema().generation, ue, Y) && (o.value = [], i.value = void 0, c.value = [void 0], u.value = 0, A.clear(), S.clear()), t.set(B, ue);
      const pe = un(ue, Y), he = Me(y), xe = V ? { min_seq: he, token: V } : { min_seq: he }, Ae = we && !Y.length ? await we.page : void 0;
      if (!j()) return;
      const Ie = !V && Ae && Ae.as_of >= (he ?? 0) ? Ae : void 0;
      if (m !== "board") {
        const x = d ?? u.value, w = c.value[x], O = Nn, W = It(Ie ?? (Y.length || ue.view.group_by ? await e.work.boardRead(M.board_id, "query", { ...pe, limit: O, after: w, ...xe }) : await e.work.runView(ue.view_id, { limit: O, after: w, ...xe })));
        if (!j()) return;
        i.value = W, u.value = x, re = Math.max(re, W.as_of);
      } else {
        const x = o.value.flatMap((Se) => Se.columns), w = x.filter((Se) => G.value.includes(Se.id) && !R.value.has(Se.id)), O = ue.view.sub_group_by, W = !!x.length && !T && !O;
        if (W && !w.length) return;
        const Te = W ? en(pe.where, { field: "state", op: "in", value: w.map((Se) => Se.state) }) : pe.where, Pe = Math.min(Xt, Math.max(jn, ...w.map((Se) => Se.items.length))), Je = { ...pe, where: Te, group_by: "state", sub_group_by: O, limit: Pe, ...xe };
        let Ve = Ie ?? (W || Y.length ? await e.work.boardRead(M.board_id, "query", Je) : await e.work.runView(ue.view_id, { limit: Pe, ...xe }));
        if (!j()) return;
        const je = !!O && (Ve.group_limited === !0 || !!Ve.group_after);
        if (je && (Ve = await e.work.boardRead(M.board_id, "query", { ...Je, sub_group_by: void 0 }), !j()))
          return;
        It(Ve);
        const nt = oo(cn(e.schema(), ue), Ve, je ? void 0 : O), Ye = new Map(x.map((Se) => [Se.id, Se])), tt = new Set(w.map((Se) => Se.id)), pt = await Promise.all(nt.map(async (Se) => ({
          ...Se,
          columns: await Promise.all(Se.columns.map(async (Q) => {
            const l = Ye.get(Q.id);
            if (!l) return Q;
            if (R.value.has(Q.id) || W && !tt.has(Q.id)) return l;
            if (T || (Q.items = ao(Q, l)), l.items.length <= Xt || Q.count <= Q.items.length) return Q;
            const p = S.get(Q.id) ?? 0, h = tt.has(Q.id) && p >= kn ? no(A.get(Q.id), p, l.items.length) : void 0, _ = l.items.findIndex((E) => E.id === Q.items.at(-1)?.id) + 1, C = xn(Q.items, l.items.slice(_ || Q.items.length), Q.count);
            if (!h) return { ...Q, items: C, after: C.length < Q.count ? l.after : void 0 };
            const P = C.findIndex((E) => E.id === h.cursor.id) + 1 || h.row, U = Math.min(2 * St, l.items.length - h.row), te = It(await e.work.boardRead(
              M.board_id,
              "query",
              { ...fn(pe, { ...Q, after: h.cursor }, he, U), ...xe }
            )), g = xn([...C.slice(0, P), ...te.items ?? []], C.slice(P + U), Q.count), k = P + U >= C.length ? te.after : l.after;
            return { ...Q, items: g, after: g.length < Q.count ? k : void 0 };
          }))
        })));
        if (!j()) return;
        const Qe = new Map(o.value.flatMap((Se) => Se.columns.map((Q) => [Q.id, Q])));
        o.value = pt.map((Se) => ({
          ...Se,
          columns: Se.columns.map((Q) => {
            const l = Qe.get(Q.id), p = l !== Ye.get(Q.id) || $.value.get(Q.id) === !0;
            return l && (p || R.value.has(Q.id)) ? l : Q;
          })
        })), s.value = je, re = Math.max(re, Ve.as_of);
      }
      n.value = ue;
    } catch (ke) {
      j() && We(ke, T);
    } finally {
      j() && (b.value = !1);
    }
  }
  function Ce(y, T) {
    const V = new Map($.value);
    T === void 0 ? V.delete(y) : V.set(y, T), $.value = V;
  }
  async function F(y) {
    if ($.value.get(y.id) === !0 || !y.after || !n.value) return;
    const T = z, V = e.board().board_id, d = y.after, m = fn(un(n.value, a.value), y, Me());
    Ce(y.id, !0);
    try {
      const M = It(await e.work.boardRead(V, "query", m));
      if (T !== z) return;
      const B = new Set(y.items.map((N) => N.id)), j = (M.items ?? []).filter((N) => !B.has(N.id));
      j.length && o.value.some((N) => N.columns.includes(y)) && A.set(y.id, [...A.get(y.id) ?? [], { row: y.items.length, cursor: d }]), o.value = o.value.map((N) => ({
        ...N,
        columns: N.columns.map((Y) => Y === y ? {
          ...Y,
          after: M.after,
          items: [...Y.items, ...j]
        } : Y)
      })), re = Math.max(re, M.as_of), Ce(y.id);
    } catch (M) {
      if (T !== z) return;
      Ce(y.id, M), mt(M) && We(M);
    }
  }
  function ye(y, T) {
    const V = S.get(y) ?? 0;
    return S.set(y, T), T >= kn && Math.floor(T / St) !== Math.floor(V / St);
  }
  function Ue(y) {
    return y.length ? b.value ? !0 : o.value.some((T) => T.columns.some((V) => y.includes(V.id) && (V.asOf ?? 0) < ne)) : !1;
  }
  async function Ke(y) {
    const T = i.value;
    if (!(b.value || !T)) {
      if (y === 1) {
        if (!T.after) return;
        c.value = [...c.value.slice(0, u.value + 1), T.after];
      } else if (!u.value) return;
      await ae(void 0, u.value + y);
    }
  }
  return {
    context: I,
    saved: n,
    lanes: o,
    backlog: i,
    backlogIndex: u,
    error: v,
    fetching: b,
    paging: $,
    subgroupLimited: s,
    visible: G,
    held: R,
    select: $e,
    activate: _e,
    refresh: ae,
    more: F,
    pageBacklog: Ke,
    visibleRow: ye,
    visibleNeedsRefresh: Ue
  };
}
const ro = ["aria-label"], lo = {
  key: 0,
  class: "kanban-view-notice",
  role: "status"
}, co = {
  key: 4,
  class: "kanban-board-pane"
}, uo = /* @__PURE__ */ Ne({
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
    const n = ft(() => import("./BacklogEditor-BUGNX5om.js")), o = ft(() => import("./BacklogTable-OCyqlCQ6.js")), i = e, c = a, u = se([]), v = /* @__PURE__ */ new Map(), b = D(""), s = D(), $ = D(), I = D(), L = se(), G = se(/* @__PURE__ */ new Set()), R = se(), A = se(), S = se(), z = J(() => i.board.access.read && i.board.access.write), re = J(() => tn(i.schema.extensions, i.board.access)), ne = so({
      board: () => i.board,
      schema: () => i.schema,
      tab: () => i.route.tab,
      work: i.work,
      firstView: i.firstView,
      readView: () => i.readView,
      sharedView: () => i.sharedView,
      accessLost: () => {
        S.value = void 0, A.value = void 0, c("accessLost"), V(void 0, !0);
      }
    }), { context: le, lanes: ie, backlog: be, backlogIndex: We, error: fe, fetching: Le, paging: $e, subgroupLimited: Me } = ne, me = J(() => i.route.tab === "backlog" || !!i.sharedView), _e = J(() => i.sharedView?.view.columns ?? ne.saved.value?.view.columns), ae = J(() => ie.value.find((x) => x.id === b.value) ?? ie.value[0]), Ce = J((x) => {
      if (!i.board.access.read) return;
      const w = i.schema.generation;
      if (i.route.tab !== "board") return x?.generation === w ? x : void 0;
      if (ae.value) return { generation: w, lane: ae.value, context: le.value, paging: $e.value };
    }), F = J(() => ie.value.some((x) => x.columns.some((w) => w.count > 0))), ye = J((x) => {
      if (i.route.tab !== "board" || !ie.value.length || u.value.length) return x;
      const w = new Map(le.value.statuses.map((Pe) => [Pe.id, Vn(Pe)]));
      let O = 0, W = 0, Te = 0;
      for (const { columns: Pe } of ie.value)
        for (const { count: Je, state: Ve } of Pe) {
          const je = w.get(Ve);
          je !== "success" && (O += Je), je === "info" && (W += Je), je === "danger" && (Te += Je);
        }
      return `${O.toLocaleString()} open · ${W.toLocaleString()} in progress · ${Te.toLocaleString()} blocked`;
    }), Ue = J(() => {
      const x = new Set(le.value.fields.filter((w) => w.type === "principal").map((w) => w.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...me.value ? _e.value ?? [] : []])].filter((w) => x.has(w));
    }), Ke = i.usePrincipalNames?.(() => ((me.value ? be.value?.items : ae.value?.columns.filter((w) => ne.visible.value.includes(w.id)).flatMap((w) => w.items)) ?? []).flatMap((w) => Ue.value.map((O) => Kt(w.values[O]))));
    let y = !0;
    ut(() => {
      y = !1;
    });
    let T;
    function V(x, w = !1, O) {
      (i.invalidate ?? T?.invalidate)?.(x, w, O);
    }
    t({ refresh: ne.refresh, boardSummary: ye }), oe(() => i.board.board_id, (x, w, O) => {
      if (i.invalidate) return;
      const W = Ln(async (Pe) => {
        Pe.revalidate && await i.revalidate?.(), y && i.board.board_id === x && await ne.refresh(Pe);
      });
      T = W;
      const Te = zn(x, W, () => W.stop());
      W.invalidate(), O(() => {
        Te(), W.stop(), T === W && (T = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let d = !1;
    ca(() => {
      d = !0;
    }), ua(() => {
      d && (d = !1, V());
    });
    let m = !1;
    Tn(() => {
      m && !i.invalidate && V(void 0, !0), m = !0;
    }), oe([() => i.board.board_id, () => i.schema.generation], () => {
      v.clear(), u.value = [], b.value = "";
    }), oe(() => i.route.tab, (x) => {
      u.value = v.get(x) ?? [], S.value = void 0, R.value = void 0, A.value = void 0, ne.activate(i.sequence);
    }, { immediate: !0 }), oe(() => i.sharedView?.view_id, (x) => {
      x && ne.activate(i.sequence);
    }), oe(() => i.schema.generation, () => V()), oe(() => i.board.access.write, (x) => {
      x || (S.value = void 0, A.value = void 0);
    }), oe(re, (x) => {
      const w = new Set(x.map((W) => W.id)), O = u.value.filter((W) => !W.id.includes(":") || w.has(W.id));
      O.length !== u.value.length && M(O);
    });
    function M(x) {
      v.set(i.route.tab, x), u.value = x, ne.select(x.map((w) => w.selection)), ne.activate(i.sequence);
    }
    function B(x) {
      const w = typeof x.state == "string" ? x.state : void 0;
      L.value = { item: x.id, status: w }, c("openIssue", x, ce(x));
    }
    function j(x) {
      if (i.route.tab !== "board") return;
      const w = ne.visible.value;
      ne.visible.value = x, w.length && ne.visibleNeedsRefresh(x.filter((O) => !w.includes(O))) && V();
    }
    function N(x) {
      const w = ne.held.value;
      w.size === x.length && x.every((O) => w.has(O)) || (ne.held.value = new Set(x), w.size && !x.length && V());
    }
    function Y(x, w) {
      i.route.tab === "board" && ne.visibleRow(x, w) && V();
    }
    oe(() => i.route.issue, async (x, w) => {
      if (x || !w) return;
      const O = L.value ?? { item: w };
      await Xe(), i.route.tab === "board" && $.value?.restore(O.item, O.status), me.value && I.value?.restore(O.item);
    });
    function ce(x, w = "assignee") {
      return Ke?.(Kt(x.values[w]));
    }
    async function we(x) {
      const w = await Ja(i.work, i.board.board_id, x, ["transitions"]), O = le.value.itemTypes.find((Te) => Te.id === w.item.type)?.process, W = le.value.definitions.find((Te) => Te.id === O)?.transitions;
      return { ...w, transitions: w.transitions?.filter((Te) => !W?.some((Pe) => Pe.id === Te.id && Pe.preparer)) };
    }
    function ke(x, w) {
      const O = le.value.itemTypes.find((W) => W.id === x.type)?.process;
      return le.value.definitions.find((W) => W.id === O)?.states.find((W) => W.id === w)?.require;
    }
    async function ue(x) {
      if (!z.value) return [];
      const w = await we(x.id);
      return !w.access.write || w.item.state !== x.state ? [] : [...new Set((w.transitions ?? []).filter((O) => yn(
        w,
        { item: x.id, source: String(w.item.state), target: O.to },
        ke(x, O.to)
      )).map((O) => O.to))];
    }
    function pe(x, w) {
      const O = new Set(G.value);
      w ? O.add(x) : O.delete(x), G.value = O;
    }
    async function he(x) {
      if (!z.value || G.value.has(x.item) || A.value) return { status: "rejected" };
      const w = i.board.board_id;
      pe(x.item, !0), R.value = void 0;
      try {
        const O = await we(x.item);
        if (!y || i.board.board_id !== w || !z.value) return { status: "rejected" };
        const W = yn(O, x, ke(O.item, x.target));
        if (!W) throw new Error("Work does not currently allow this move. Check the issue’s status and required fields.");
        if (W.required.length)
          return L.value = { item: x.item, status: x.source }, c("moveForm", { detail: O, plan: W }), { status: "fields" };
        const Te = await xe(wn(W.operations));
        if (Te) return { status: "applied", sequence: Te.seq ?? Te.as_of };
      } catch (O) {
        i.board.board_id === w && (R.value = O);
      } finally {
        pe(x.item, !1);
      }
      return { status: "rejected" };
    }
    async function xe(x) {
      if (!z.value || A.value && A.value !== x) return;
      const w = x.ops[0].item, O = i.board.board_id;
      R.value = void 0, pe(w, !0);
      try {
        const W = await to(i.work, O, x);
        return !y || i.board.board_id !== O ? void 0 : (A.value = void 0, S.value = void 0, V(W.seq ?? W.as_of, !1, W.token), W);
      } catch (W) {
        if (!y || i.board.board_id !== O) return;
        W instanceof Ge && W.retryable ? (A.value = x, await ne.refresh()) : (A.value = void 0, mt(W) && V(void 0, !0)), R.value = W;
      } finally {
        pe(w, !1);
      }
    }
    function Ae(x) {
      !z.value || A.value || (R.value = void 0, S.value = x);
    }
    function Ie(x) {
      x.length && xe(wn(x));
    }
    return (x, w) => e.board.access.read ? vt((f(), q("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      vt(ee("div", {
        ref_key: "statusHost",
        ref: s,
        class: "kanban-status-host"
      }, null, 512), [
        [Tt, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || me.value ? (f(), X(eo, {
        key: 0,
        board: e.board.board_id,
        context: r(le),
        placements: re.value,
        selection: u.value,
        control: e.filterHost,
        onApply: M
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : K("", !0),
      r(fe) || R.value && !S.value ? (f(), q("div", {
        key: 1,
        class: Ze(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(fe) }]),
        role: "alert"
      }, [
        H(r(Fe), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        ee("span", null, ve(r(rt)(r(fe) || R.value).message), 1),
        r(fe) ? (f(), X(r(Ee), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: w[0] || (w[0] = (O) => V(void 0, !0))
        })) : K("", !0),
        A.value ? (f(), X(r(Ee), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: G.value.size > 0,
          onClick: w[1] || (w[1] = (O) => xe(A.value))
        }, null, 8, ["disabled"])) : K("", !0),
        !r(fe) && !A.value ? (f(), X(r(Ee), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: w[2] || (w[2] = (O) => R.value = void 0)
        }, {
          icon: Re(() => [
            H(r(Fe), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : K("", !0)
      ], 2)) : K("", !0),
      r(Le) && !ae.value && !r(be) ? (f(), X(Fn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading issues…",
        compact: e.compact
      }, null, 8, ["variant", "compact"])) : K("", !0),
      e.route.tab === "board" && ae.value ? (f(), q(qe, { key: 3 }, [
        r(Me) ? (f(), q("p", lo, "Work could not load the swimlanes. Showing status columns.")) : K("", !0),
        !F.value && u.value.length ? (f(), X(_t, {
          key: 1,
          icon: "tabler:filter-off",
          role: "status",
          title: "No issues match these filters.",
          cta: "Clear filters",
          onCta: w[3] || (w[3] = (O) => M([]))
        })) : K("", !0),
        r(ie).length > 1 ? (f(), X(Qt, {
          key: 2,
          to: s.value,
          disabled: !s.value
        }, [
          H(r(Ot), {
            "model-value": ae.value.id,
            options: r(ie),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": w[4] || (w[4] = (O) => b.value = O)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : K("", !0)
      ], 64)) : K("", !0),
      Ce.value ? vt((f(), q("div", co, [
        (f(), X(Yi, {
          ref_key: "boardViewport",
          ref: $,
          key: Ce.value.lane.id,
          active: e.route.tab === "board",
          columns: Ce.value.lane.columns,
          context: Ce.value.context,
          placements: re.value,
          writable: z.value,
          compact: e.compact,
          "pending-ids": G.value,
          paging: Ce.value.paging,
          destinations: ue,
          person: ce,
          move: he,
          "open-issue-state": e.openIssueState,
          "status-host": s.value,
          frozen: !!e.route.issue,
          unused: !F.value,
          onCreate: w[5] || (w[5] = (O) => c("createIssue")),
          onVisible: j,
          onHold: N,
          onWindow: Y,
          onOpen: B,
          onMore: r(ne).more,
          onPrefetch: w[6] || (w[6] = (O) => c("prefetchIssue", O)),
          onCancelPrefetch: w[7] || (w[7] = (O) => c("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "unused", "onMore"]))
      ], 512)), [
        [Tt, e.route.tab === "board" && (F.value || !u.value.length)]
      ]) : K("", !0),
      (f(), X(Ut, { max: 1 }, [
        me.value && r(be) ? (f(), X(r(o), {
          key: 0,
          ref_key: "backlogTable",
          ref: I,
          page: r(be),
          "page-index": r(We),
          label: e.sharedView?.title ?? "Backlog",
          columns: _e.value,
          context: r(le),
          writable: z.value,
          "can-edit": !!e.fieldControl,
          fetching: r(Le),
          person: ce,
          "pending-ids": G.value,
          onOpen: B,
          onPage: r(ne).pageBacklog,
          onEdit: Ae
        }, {
          empty: Re(() => [
            H(_t, {
              icon: "tabler:list-details",
              role: "status",
              title: u.value.length ? "No issues match these filters." : e.sharedView ? "No issues in this view." : "No issues in the backlog."
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : K("", !0)
      ], 1024)),
      S.value && z.value && e.fieldControl ? (f(), X(r(n), {
        key: S.value.id,
        board: e.board.board_id,
        work: e.work,
        item: S.value,
        fields: r(le).fields,
        "field-control": e.fieldControl,
        pending: G.value.has(S.value.id),
        locked: !!A.value,
        "mutation-error": R.value,
        onClose: w[8] || (w[8] = (O) => S.value = void 0),
        onApply: Ie,
        onRetry: w[9] || (w[9] = (O) => A.value && xe(A.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : K("", !0)
    ], 8, ro)), [
      [Tt, e.route.tab === "board" || me.value]
    ]) : K("", !0);
  }
}), fo = /* @__PURE__ */ Ne({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, a = J(() => t.item && ti(t.placements, t.item.type));
    return (n, o) => e.item && a.value ? (f(), q(qe, { key: 0 }, [
      (f(!0), q(qe, null, De(a.value.badges, (i) => (f(), X(Bt, {
        key: i.id,
        placement: i,
        input: { item: r(Jn)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (f(!0), q(qe, null, De(a.value.panels, (i) => (f(), X(Bt, {
        key: i.id,
        placement: i,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : K("", !0);
  }
}), Sn = "/work-kanban", vo = /* @__PURE__ */ new Set(["board", "issue"]), bo = /^[a-z][a-z0-9_-]*$/;
function Mn(e) {
  if (e)
    try {
      const t = decodeURIComponent(e);
      if (t !== "." && t !== ".." && !/[/\\\s?#]/u.test(t)) return t;
    } catch {
      return;
    }
}
function mo(e) {
  if (!e) return { tab: "board" };
  const [t, a, ...n] = e.split("/"), o = Mn(a);
  if (t !== "board" || !o) return;
  const i = n[0], c = i && !vo.has(i) && bo.test(i) ? i : "board", u = c === "board" ? n : n.slice(1);
  if (!u.length) return { board: o, tab: c };
  const v = Mn(u[1]);
  if (u.length === 2 && u[0] === "issue" && v) return { board: o, tab: c, issue: v };
}
function st({ board: e, tab: t, issue: a }) {
  if (!e) return "";
  const n = "board/" + encodeURIComponent(e), o = t === "board" ? n : n + "/" + t;
  return a ? o + "/issue/" + encodeURIComponent(a) : o;
}
function $n(e, t) {
  return st({ board: e, tab: "board", issue: t });
}
function Cn(e, t) {
  const a = mo(e);
  return a?.issue && a.tab === "board" && t && t.board === a.board ? { ...a, tab: t.tab } : a;
}
function In(e, t, a) {
  return { board: t, tab: a.includes(e.tab) ? e.tab : "board" };
}
function po(e) {
  const t = st({ board: e.board, tab: e.tab });
  return { path: t, back: { within: t } };
}
const ho = {
  class: "kanban-glyph-sprite",
  "aria-hidden": "true",
  focusable: "false"
}, go = ["id"], yo = /* @__PURE__ */ Ne({
  __name: "GlyphSprite",
  setup(e) {
    return (t, a) => (f(), q("svg", ho, [
      (f(!0), q(qe, null, De(r(oi), (n) => (f(), q("symbol", {
        id: r(Yn)(n),
        key: n,
        viewBox: "0 0 24 24"
      }, [
        H(r(Fe), {
          icon: n,
          width: "24",
          height: "24"
        }, null, 8, ["icon"])
      ], 8, go))), 128))
    ]));
  }
}), wo = {
  key: 0,
  class: "kx-system-tab-count"
}, ko = /* @__PURE__ */ Ne({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, a) => (f(), X(r(ma), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": a[0] || (a[0] = (n) => t.$emit("update:value", String(n)))
    }, {
      default: Re(() => [
        H(r(ba), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Re(() => [
            (f(!0), q(qe, null, De(e.items, (n) => (f(), X(r(va), Pn({
              key: n.value,
              value: n.value
            }, { ref_for: !0 }, n.controls ? { "aria-controls": n.controls } : {}), {
              default: Re(() => [
                lt(ve(n.label), 1),
                n.count !== void 0 ? (f(), q("b", wo, ve(n.count), 1)) : K("", !0)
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
}), xo = { class: "kanban-chrome" }, So = { class: "kx-head kanban-head" }, Mo = { class: "kx-head-icon" }, $o = { class: "kx-head-text" }, Co = { class: "kanban-board-picker-actions" }, Io = {
  key: 0,
  role: "alert"
}, To = ["title"], qo = { class: "kx-head-actions kanban-actions" }, _o = { class: "kanban-head-create" }, Po = /* @__PURE__ */ Ne({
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
    oe(() => a.refreshing, ($, I, L) => {
      if (i.value = !1, !$) return;
      const G = setTimeout(() => {
        i.value = !0;
      }, 200);
      L(() => clearTimeout(G));
    }, { immediate: !0 });
    const c = J(() => a.summary ?? "Track and plan issues."), u = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function v() {
      o.value?.hide(), n("create");
    }
    function b($) {
      o.value?.hide(), n("copy", $);
    }
    function s($) {
      a.tabs.some((I) => I.value === $) && n("tab", $);
    }
    return ($, I) => (f(), q("div", xo, [
      ee("header", So, [
        ee("div", Mo, [
          H(r(Fe), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        ee("div", $o, [
          I[6] || (I[6] = ee("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          H(r(Ot), {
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
            "onUpdate:modelValue": I[3] || (I[3] = (L) => typeof L == "string" && n("select", L))
          }, {
            dropdownicon: Re(() => [
              H(r(Fe), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Re(() => [
              ee("div", Co, [
                e.pageError ? (f(), q("small", Io, ve(e.pageError), 1)) : K("", !0),
                e.hasMore ? (f(), X(r(Ee), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: I[0] || (I[0] = xt((L) => n("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : K("", !0),
                H(r(Ee), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: xt(v, ["stop"])
                }, {
                  icon: Re(() => [
                    H(r(Fe), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (f(), X(r(Ee), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: I[1] || (I[1] = xt((L) => b("board"), ["stop"]))
                }, {
                  icon: Re(() => [
                    H(r(Fe), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : K("", !0),
                e.issueOpen ? (f(), X(r(Ee), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy issue link",
                  onClick: I[2] || (I[2] = xt((L) => b("issue"), ["stop"]))
                }, {
                  icon: Re(() => [
                    H(r(Fe), {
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
          ee("p", {
            class: "kx-head-sub",
            title: c.value
          }, ve(c.value), 9, To)
        ]),
        ee("div", qo, [
          e.active && e.tab === "board" ? (f(), X(r(Ee), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: I[4] || (I[4] = (L) => n("density"))
          }, {
            icon: Re(({ class: L }) => [
              H(r(Fe), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: Ze(L),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : K("", !0),
          Dt($.$slots, "filters"),
          e.active ? (f(), X(r(Ee), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: i.value,
            disabled: e.refreshing,
            onClick: I[5] || (I[5] = (L) => n("refresh"))
          }, {
            icon: Re(({ class: L }) => [
              H(r(Fe), {
                icon: "tabler:refresh",
                class: Ze(L),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : K("", !0),
          ee("div", _o, [
            Dt($.$slots, "create-issue")
          ])
        ])
      ]),
      e.active || e.refreshing ? (f(), X(ko, {
        key: 0,
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: a.tabs.map((L) => ({ ...L, controls: e.panel })),
        "onUpdate:value": s
      }, null, 8, ["value", "items"])) : K("", !0)
    ]));
  }
});
class Nt {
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
const Zn = ["board", "backlog"], Ro = /* @__PURE__ */ new Set([...Zn, "issue"]);
function $t(e) {
  return e.target.slice(6);
}
function Qn(e, t) {
  if (!t) return [];
  const a = new Set(e?.plugins?.filter((n) => n.active).map((n) => n.plugin));
  return tn(e?.extensions, t).filter((n) => n.slot === "board_panel" && a.has(n.plugin) && !Ro.has($t(n)) && !Jt($t(n)));
}
function Wt(e, t, a = []) {
  return [...Zn, ...a.map((n) => Rt(n)), ...Qn(e, t).map($t)];
}
const Ao = 3;
function Bo(e, t, a, n) {
  let o = new Nt(t.boards), i, c;
  const u = Pt(), v = se([]), b = se(), s = se(), $ = se(), I = se(), L = D(!1), G = se(), R = D(!1), A = D(!1), S = se(), z = D(!0), re = se([]), ne = D(!1), le = se(), ie = J(() => Wt(s.value, b.value?.access, re.value)), be = /* @__PURE__ */ new Map();
  function We() {
    const y = b.value?.board_id;
    if (!(!y || !s.value))
      for (be.delete(y), be.set(y, { board: b.value, schema: s.value, readView: $.value }); be.size > Ao; ) be.delete(be.keys().next().value);
  }
  function fe() {
    v.value = o.boards, z.value = o.hasMore;
  }
  function Le(y) {
    c !== y && (i?.(), c = y, i = y ? n(y, () => me(!0, y), () => $e(y)) : void 0);
  }
  function $e(y) {
    b.value?.board_id === y && (u(), be.delete(y), o.remove(y), fe(), Me(), L.value = !1, G.value = void 0, R.value = !0);
  }
  function Me() {
    b.value = void 0, s.value = void 0, $.value = void 0, I.value = void 0, Le();
  }
  async function me(y = !1, T) {
    const V = e.value, d = u();
    if (!V) {
      Me();
      return;
    }
    const m = T ?? V.board, M = m !== b.value?.board_id || !b.value, B = M && !y && m ? be.get(m) : void 0;
    M && (We(), Me()), B && (b.value = B.board, s.value = B.schema, $.value = B.readView, Le(B.board.board_id), V.board !== B.board.board_id && a({ path: st(In(V, B.board.board_id, Wt(B.schema, B.board.access))) })), R.value = !1, G.value = void 0, L.value = !0;
    const j = y ? new Nt(t.boards) : o;
    let N;
    const Y = V.tab === "board" ? "board" : V.tab === "backlog" ? "backlog" : void 0, ce = j.resolve(m);
    function we(he, xe) {
      if (!M || B || !Y) return;
      const Ae = xe(Dn(Y)), Ie = Ae.then((x) => {
        if (d() && e.value?.tab === Y) return Ka(t, Y, x);
      });
      return Ae.catch(() => {
      }), Ie.catch(() => {
      }), { board: he, tab: Y, view: Ae, page: Ie };
    }
    const ke = m ? t.schema(m) : void 0, ue = m && (M && !B || y) ? Gt(t, m) : void 0, pe = m && ue ? we(m, ue) : void 0;
    ke?.catch(() => {
    });
    try {
      if (N = await ce, !d()) return;
      if (o = j, fe(), !N) {
        m && be.delete(m), Me(), R.value = !!m;
        return;
      }
      if (N.status && N.status !== "ready") {
        Le(), b.value = N, s.value = void 0, $.value = void 0;
        return;
      }
      const he = ke ?? t.schema(N.board_id), xe = ue ?? (M && !B || y ? Gt(t, N.board_id) : $.value);
      I.value = pe ?? (xe && we(N.board_id, xe)), Le(N.board_id);
      const Ae = await he;
      if (!d()) return;
      if ($.value = xe, b.value = N, s.value = Ae, !B && (!V.board || T && V.board !== N.board_id)) {
        const Ie = In(V, N.board_id, Wt(Ae, N.access));
        a({ path: st(Ie) });
      }
    } catch (he) {
      if (!d()) return;
      mt(he) ? (m && be.delete(m), Me(), N && he instanceof Ge && he.status !== 401 ? o.remove(N.board_id) : o = new Nt(t.boards), fe(), R.value = !0) : G.value = he;
    } finally {
      d() && (L.value = !1);
    }
  }
  async function _e() {
    if (A.value) return;
    const y = o;
    A.value = !0, S.value = void 0;
    try {
      await y.loadMore(), o === y && fe();
    } catch (T) {
      o === y && (S.value = T);
    } finally {
      A.value = !1;
    }
  }
  const ae = Pt();
  oe($, async (y) => {
    const T = ae();
    if (re.value = [], ne.value = !1, le.value = void 0, !!y)
      try {
        const V = await y.shared();
        T() && (re.value = V);
      } catch (V) {
        T() && (le.value = V);
      } finally {
        T() && (ne.value = !0);
      }
  }), oe([() => e.value?.board, () => !!e.value], ([y, T]) => {
    (!T || !b.value || y !== b.value.board_id) && me();
  }, { immediate: !0 }), ut(() => {
    u(), i?.();
  });
  function Ce(y) {
    !b.value || !ie.value.includes(y) || a({ path: st({ board: b.value.board_id, tab: y }) });
  }
  function F(y, T = b.value?.board_id) {
    T && e.value && a({ path: $n(T, y) });
  }
  let ye;
  oe(e, (y, T) => {
    ye = T;
  }, { flush: "sync" });
  function Ue() {
    const y = e.value;
    if (!y?.issue) return;
    const T = po(y);
    a(ye && !ye.issue && st(ye) === T.path ? T : { path: T.path });
  }
  function Ke() {
    const y = b.value, T = e.value;
    if (!y || !T) return;
    const V = { ...T, board: y.board_id };
    return {
      board: `${Sn}/${st({ ...V, issue: void 0 })}`,
      issue: V.issue ? `${Sn}/${$n(y.board_id, V.issue)}` : void 0
    };
  }
  return {
    boards: v,
    board: b,
    schema: s,
    firstView: I,
    readView: $,
    sharedViews: re,
    sharedLoaded: ne,
    sharedError: le,
    allowedTabs: ie,
    loading: L,
    error: G,
    missing: R,
    paging: A,
    pagingError: S,
    hasMore: z,
    refresh: me,
    loadMore: _e,
    openTab: Ce,
    openIssue: F,
    closeIssue: Ue,
    links: Ke,
    select: (y) => y !== b.value?.board_id ? me(!1, y) : void 0,
    created: (y) => me(!0, y)
  };
}
const Oo = ["data-issue-full", "data-issue-open"], Eo = ["inert"], Lo = ["id", "aria-label"], zo = {
  key: 0,
  class: "kanban-copy-status",
  role: "status"
}, Fo = {
  key: 1,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, Vo = {
  key: 2,
  class: "kanban-notice",
  role: "status"
}, jo = {
  key: 4,
  class: "kanban-views"
}, No = {
  key: 5,
  class: "kanban-notice",
  role: "status"
}, Wo = {
  key: 0,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, Do = {
  key: 1,
  class: "kanban-notice",
  role: "status"
}, Uo = {
  key: 0,
  class: "kanban-visually-hidden",
  role: "status"
}, Ho = /* @__PURE__ */ Ne({
  __name: "KanbanPage",
  setup(e) {
    const t = ft(() => import("./CreateIssue-D7g6NZFA.js")), a = ft(() => import("./FieldControl-CEJFsZS4.js")), n = () => import("./IssueDrawer-CJPdCssQ.js"), o = ft(n), i = ft(() => import("./NewBoardDialog-oL5eGuc0.js")), c = ea(), u = Zt(), v = ta(), b = D(), s = J((g) => {
      const k = Cn(b.value ?? c.value.route, g);
      return k?.board === g?.board && k?.tab === g?.tab && k?.issue === g?.issue ? g : k;
    });
    oe(() => c.value.route, () => {
      b.value = void 0;
    }, { flush: "sync" });
    function $(g) {
      const k = Cn(g.path, s.value);
      k?.board && (k.board === s.value?.board || k.board === F.value?.board_id) && (b.value = g.path), v("navigate", g);
    }
    const I = wa((g) => Rn.request(g)), L = D(!1), G = D(!1), R = D(!1), A = D(), S = D(""), z = D(!1), re = D(!1), ne = D(), le = D(), ie = D(), be = D(), We = D(), fe = D(), Le = J(() => {
      const g = fe.value?.openedItem;
      return g?.id === s.value?.issue ? g?.state : void 0;
    }), $e = D(), Me = se(), me = J(() => Me.value?.item === s.value?.issue ? Me.value?.plan : void 0);
    let _e;
    const ae = Bo(s, I, $, (g, k, E) => {
      const Z = Ln(async (ze) => {
        if (ze.revalidate && (await k(), await Xe()), _e !== Z || !ce.value) return;
        const ge = Math.max(
          $e.value ?? 0,
          ze.minSeq ?? 0,
          ze.revalidate ? ye.value?.as_of ?? 0 : 0
        ) || void 0;
        ze.revalidate && $e.value === ge && fe.value?.refresh(ge), $e.value = ge, await We.value?.refresh({ ...ze, minSeq: ge });
      });
      _e = Z;
      const de = zn(g, Z, E);
      return () => {
        de(), Z.stop(), _e === Z && (_e = void 0, $e.value = void 0, Me.value = void 0);
      };
    }), { boards: Ce, board: F, schema: ye, firstView: Ue, readView: Ke, sharedViews: y, sharedLoaded: T, sharedError: V, allowedTabs: d, loading: m, error: M, missing: B, hasMore: j, paging: N, pagingError: Y } = ae, ce = J(() => !!s.value && F.value?.board_id === s.value.board && !!ye.value), we = J(() => y.value.find((g) => Rt(g) === s.value?.tab)), ke = J(() => s.value && !d.value.includes(s.value.tab) && !(Jt(s.value.tab) && !T.value) ? s.value.tab : void 0), ue = J(() => s.value?.tab === "board" || s.value?.tab === "backlog" || !!we.value), pe = D(), he = J(() => ce.value && (s.value?.issue || pe.value === F.value?.board_id) ? F.value?.board_id : void 0), xe = se(), Ae = J(() => xe.value?.board === s.value?.board && xe.value?.item.id === s.value?.issue ? xe.value : void 0);
    let Ie, x;
    function w() {
      clearTimeout(x), x = void 0;
    }
    function O(g) {
      if (w(), s.value?.issue) return;
      const k = F.value?.board_id;
      n().catch(() => {
      }), x = setTimeout(() => W(g, k), 80);
    }
    ut(w), oe(() => s.value?.tab, w);
    function W(g, k = F.value?.board_id, E) {
      if (!k || k !== F.value?.board_id) return;
      const Z = F.value.access.write;
      if (!E && Ie?.board === k && Ie.issue === g && Ie.writable === Z && Ie.sequence === $e.value) return;
      const de = Ta(I, k, g, Z, $e.value, E), ze = { board: k, issue: g, writable: Z, sequence: $e.value, result: de };
      Ie = ze, de.catch(() => {
        Ie === ze && (Ie = void 0);
      });
    }
    function Te(g, k, E, Z) {
      const de = Ie;
      if (de?.board === g && de.issue === k && de.writable === E && de.sequence === Z)
        return de.result;
    }
    function Pe(g, k) {
      w(), W(g, k), ae.openIssue(g, k);
    }
    function Je(g, k) {
      F.value && (xe.value = { board: F.value.board_id, item: g, assignee: k }), Pe(g.id);
    }
    oe([he, () => s.value?.issue], ([g, k]) => {
      g && k ? W(k, g) : (w(), xe.value = void 0);
    }, { flush: "sync" }), oe(() => F.value?.board_id, () => {
      Ie = void 0;
    }), oe(() => ce.value && F.value?.board_id, (g, k, E) => {
      if (!g) return;
      const Z = ie.value?.ownerDocument.defaultView;
      if (!Z?.requestIdleCallback) return;
      let de = 0, ze = !0;
      const ge = Z.requestAnimationFrame(() => {
        de = Z.requestIdleCallback(() => {
          n().then(() => {
            ze && (pe.value = g);
          }, () => {
          });
        }, { timeout: 600 });
      });
      E(() => {
        ze = !1, Z.cancelAnimationFrame(ge), Z.cancelIdleCallback(de);
      });
    });
    const Ve = /* @__PURE__ */ new Map();
    oe(() => F.value?.board_id, () => Ve.clear()), Ia({
      board: J(() => F.value?.board_id),
      schema: ye,
      resolve(g) {
        const k = F.value?.board_id;
        if (!k) return Promise.reject(new Error("No board is open."));
        let E = Ve.get(g);
        return E || (E = I.boardRead(k, "get", { item: { key: g } }).then((Z) => Z.item.id), E.catch(() => Ve.delete(g)), Ve.set(g, E)), E;
      }
    });
    const je = J(() => F.value ? tn(ye.value?.extensions, F.value.access) : []), nt = J(() => Qn(ye.value, F.value?.access)), Ye = J(() => nt.value.find((g) => $t(g) === s.value?.tab)), tt = { board: "Board", backlog: "Backlog" }, pt = J(() => d.value.map((g) => ({
      value: g,
      label: tt[g] ?? y.value.find((k) => Rt(k) === g)?.title ?? nt.value.find((k) => $t(k) === g)?.title ?? g
    })));
    oe(s, () => {
      re.value = !1, S.value = "";
    }), oe(() => s.value?.issue, (g) => {
      g !== Me.value?.item && (Me.value = void 0);
    });
    let Qe;
    oe(() => s.value?.issue, (g, k) => {
      if (g && !k) {
        const E = ie.value?.getRootNode();
        let Z = E instanceof ShadowRoot || E instanceof Document ? E.activeElement : void 0;
        if (Z && ie.value?.contains(Z)) {
          for (; Z.shadowRoot?.activeElement; ) Z = Z.shadowRoot.activeElement;
          Z instanceof HTMLElement && (Qe = Z);
        }
      } else if (!g) {
        const E = Qe;
        Qe = void 0, Xe(() => {
          E?.isConnected && E.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), oe(() => F.value?.board_id, () => {
      R.value = !1, A.value = void 0;
    });
    let Se = !1;
    Tn(() => {
      Se && (_e ? Q(void 0, !0) : ae.refresh(!0)), Se = !0;
    });
    function Q(g, k = !1, E) {
      _e?.invalidate(g, k, E);
    }
    function l() {
      _e ? Q(void 0, !0) : ae.refresh(!0);
    }
    function p(g) {
      mt(g) && Q(void 0, !0);
    }
    function h({ detail: g, plan: k }) {
      Me.value = { item: g.item.id, plan: k }, Je(g.item);
    }
    function _(g) {
      const { id: k, key: E, type: Z, state: de, version: ze } = g;
      return { id: k, key: E, type: Z, state: de, version: ze, values: { title: ka(g) } };
    }
    function C(g, k, E) {
      Q(k, !1, E), W(g, F.value?.board_id, E), Pe(g);
    }
    function P() {
      A.value = F.value?.board_id, R.value = !0;
    }
    function U() {
      G.value = !0, L.value = !0;
    }
    async function te(g) {
      const k = ae.links()?.[g];
      if (k)
        try {
          await navigator.clipboard.writeText(new URL(k, document.baseURI).href), S.value = g === "board" ? "Board link copied." : "Issue link copied.";
        } catch {
          S.value = "Could not copy the link.";
        }
    }
    return (g, k) => (f(), q("section", {
      ref_key: "surface",
      ref: ne,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": re.value,
      "data-issue-open": !!(fe.value && s.value?.issue)
    }, [
      H(Po, {
        boards: r(Ce),
        active: r(F),
        summary: We.value?.boardSummary,
        tab: s.value?.tab,
        tabs: pt.value,
        panel: r(u),
        "has-more": r(j),
        paging: r(N),
        "page-error": r(Y) ? r(rt)(r(Y)).message : void 0,
        "issue-open": !!s.value?.issue,
        compact: z.value,
        refreshing: r(m),
        onSelect: r(ae).select,
        onLoadMore: r(ae).loadMore,
        onCreate: U,
        onCopy: te,
        onTab: r(ae).openTab,
        onDensity: k[1] || (k[1] = (E) => z.value = !z.value),
        onRefresh: l
      }, qn({ _: 2 }, [
        ce.value && ue.value ? {
          name: "filters",
          fn: Re(() => [
            ee("div", {
              ref_key: "filterHost",
              ref: be,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "0"
        } : void 0,
        ce.value && r(F) && r(ye) && r(F).access.write ? {
          name: "create-issue",
          fn: Re(() => [
            H(r(Ee), {
              type: "button",
              label: "Create issue",
              onClick: P
            }, {
              icon: Re(({ class: E }) => [
                H(r(Fe), {
                  icon: "tabler:plus",
                  class: Ze(E),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }),
            A.value === r(F).board_id ? (f(), X(r(t), {
              visible: R.value,
              "onUpdate:visible": k[0] || (k[0] = (E) => R.value = E),
              key: r(F).board_id,
              board: r(F),
              schema: r(ye),
              work: r(I),
              onCreated: C,
              onDenied: p
            }, null, 8, ["visible", "board", "schema", "work"])) : K("", !0)
          ]),
          key: "1"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      ee("div", {
        ref_key: "body",
        ref: le,
        class: "kanban-body"
      }, [
        ee("div", {
          ref_key: "main",
          ref: ie,
          class: "kanban-main",
          inert: re.value || void 0
        }, [
          ee("div", {
            id: r(u),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": s.value?.tab ?? "Board"
          }, [
            S.value && !s.value?.issue ? (f(), q("div", zo, ve(S.value), 1)) : K("", !0),
            r(M) ? (f(), q("div", Fo, [
              H(r(Fe), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              ee("span", null, ve(r(rt)(r(M)).message), 1),
              H(r(Ee), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: k[2] || (k[2] = (E) => r(_e) ? l() : r(ae).refresh(!0))
              })
            ])) : K("", !0),
            s.value ? r(B) ? (f(), X(_t, {
              key: 3,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "This board is no longer available in Kanban.",
              hint: "It was deleted, or it is not shared with you. Choose another board above."
            })) : !ce.value && r(m) ? (f(), q("div", jo, [
              H(Fn, {
                variant: s.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: z.value
              }, null, 8, ["variant", "compact"])
            ])) : r(F) && !r(ye) && !r(M) ? (f(), q("div", No, [
              k[9] || (k[9] = lt(" Work has not finished setting up this board. ", -1)),
              H(r(Ee), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: k[3] || (k[3] = (E) => r(ae).refresh(!0))
              })
            ])) : !r(F) && !r(M) ? (f(), X(_t, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: U
            })) : ce.value && s.value && r(F) && r(ye) ? (f(), q(qe, { key: 7 }, [
              (f(), X(Ut, { max: 3 }, [
                (f(), X(r(uo), {
                  ref_key: "views",
                  ref: We,
                  key: r(F).board_id,
                  board: r(F),
                  schema: r(ye),
                  route: s.value,
                  work: r(I),
                  "first-view": r(Ue),
                  "read-view": r(Ke),
                  "shared-view": we.value,
                  sequence: $e.value,
                  "field-control": r(a),
                  "use-principal-names": r(Ca),
                  invalidate: Q,
                  compact: z.value,
                  "filter-host": be.value,
                  "open-issue-state": Le.value,
                  onOpenIssue: Je,
                  onMoveForm: h,
                  onCreateIssue: P,
                  onPrefetchIssue: O,
                  onCancelPrefetch: w
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              s.value && r(Jt)(s.value.tab) && r(V) ? (f(), q("div", Wo, [
                ee("span", null, ve(r(rt)(r(V)).message), 1),
                H(r(Ee), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: k[4] || (k[4] = (E) => r(ae).refresh(!0))
                })
              ])) : ke.value ? (f(), q("div", Do, " This view is not enabled for this board. ")) : (f(), X(Ut, {
                key: r(F).board_id,
                max: 2
              }, [
                Ye.value ? (f(), X(Oa, {
                  key: Ye.value.id,
                  placement: Ye.value,
                  board: r(F),
                  sequence: $e.value,
                  onOpen: Pe,
                  onChanged: Q
                }, null, 8, ["placement", "board", "sequence"])) : K("", !0)
              ], 1024))
            ], 64)) : K("", !0) : (f(), q("div", Vo, "This Kanban link is not valid."))
          ], 8, Lo)
        ], 8, Eo),
        s.value?.issue ? (f(), q("div", Uo, ve(S.value), 1)) : K("", !0),
        ce.value && s.value && r(F) && r(ye) ? (f(), q(qe, { key: 1 }, [
          he.value ? (f(), X(r(o), {
            ref_key: "drawer",
            ref: fe,
            key: he.value,
            board: r(F),
            schema: r(ye),
            work: r(I),
            surface: le.value,
            "initial-issue": Te,
            issue: s.value.issue,
            "summary-item": Ae.value?.item,
            "summary-assignee": Ae.value?.assignee,
            sequence: $e.value,
            "planned-move": me.value,
            "full-page": re.value,
            "copy-status": S.value,
            onClose: r(ae).closeIssue,
            onOpen: Pe,
            onChanged: Q,
            onDenied: p,
            onCopy: k[5] || (k[5] = (E) => te("issue")),
            onMoveFinished: k[6] || (k[6] = (E) => Me.value = void 0),
            onFullPage: k[7] || (k[7] = (E) => re.value = E)
          }, {
            extensions: Re(({ issue: E }) => [
              H(r(fo), {
                board: r(F).board_id,
                item: _(E),
                placements: je.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : K("", !0)
        ], 64)) : K("", !0)
      ], 512),
      H(yo),
      G.value ? (f(), X(r(i), {
        key: 0,
        visible: L.value,
        "onUpdate:visible": k[8] || (k[8] = (E) => L.value = E),
        work: r(I),
        onCreated: r(ae).created
      }, null, 8, ["visible", "work", "onCreated"])) : K("", !0)
    ], 8, Oo));
  }
}), Ko = { rootComponent: Ho, plugins: [na] }, Ms = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: Ko
}, Symbol.toStringTag, { value: "Module" }));
export {
  Fn as A,
  Vn as B,
  Ta as C,
  hs as D,
  ms as E,
  Pt as F,
  ks as G,
  ss as H,
  ya as I,
  rs as J,
  ws as K,
  rt as L,
  Ja as M,
  Ms as N,
  Ge as W,
  li as _,
  ys as a,
  Ss as b,
  ds as c,
  $a as d,
  fi as e,
  xa as f,
  Ca as g,
  gs as h,
  cs as i,
  ko as j,
  Sn as k,
  $n as l,
  mt as m,
  At as n,
  Kt as o,
  Ht as p,
  xs as q,
  us as r,
  fs as s,
  ka as t,
  ls as u,
  vs as v,
  bt as w,
  bs as x,
  ps as y,
  bi as z
};
