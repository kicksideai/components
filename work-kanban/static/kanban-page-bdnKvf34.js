import { u as Tn, a as ea, b as ta, P as na } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as Ne, openBlock as m, createElementBlock as _, createElementVNode as te, normalizeClass as et, createVNode as K, unref as r, toDisplayString as ve, renderSlot as Wt, createTextVNode as lt, createCommentVNode as J, createBlock as Z, createSlots as _n, withCtx as Be, shallowRef as se, ref as D, onScopeDispose as ut, shallowReactive as aa, watch as oe, inject as ia, provide as oa, resolveDynamicComponent as qn, Fragment as _e, renderList as De, computed as H, onErrorCaptured as sa, mergeProps as Pn, h as an, nextTick as Xe, useId as Zt, onMounted as ra, Teleport as Qt, normalizeStyle as gt, isMemoSame as la, withDirectives as vt, vShow as Tt, withModifiers as xt, defineAsyncComponent as ft, onDeactivated as ca, onActivated as ua, KeepAlive as Dt } from "vue";
import { api as Rn, on, loadByTagName as An } from "@wippy-fe/proxy";
import { Icon as ze } from "@iconify/vue";
import Fe from "primevue/button";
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
}, Ut = /* @__PURE__ */ Ne({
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
        class: et(["kx-empty-ico", e.tone])
      }, [
        K(r(ze), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      te("div", ha, ve(e.title), 1),
      e.hint || t.$slots.hint ? (m(), _("p", ga, [
        Wt(t.$slots, "hint", {}, () => [
          lt(ve(e.hint), 1)
        ])
      ])) : J("", !0),
      e.cta ? (m(), Z(r(Fe), {
        key: 1,
        label: e.cta,
        onClick: a[0] || (a[0] = (n) => t.$emit("cta"))
      }, _n({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Be(({ class: n }) => [
            K(r(ze), {
              icon: e.ctaIcon,
              class: et(n),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : J("", !0)
    ], 8, pa));
  }
}), yt = "/api/v1/work", ya = "kickside.work.kanban:pack", wa = "kickside.work.kanban:board_app";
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
function ss(e, t, a, n) {
  const o = t.trim();
  return {
    title: e.trim(),
    pack: ya,
    version: a,
    starter: !1,
    idempotency_key: n,
    ...o ? { declaration: { key_prefix: o } } : {}
  };
}
function ka(e) {
  async function t(n, o, i) {
    let c;
    try {
      c = await e(i === void 0 ? { method: n, url: o } : { method: n, url: o, data: i });
    } catch (f) {
      const v = f?.response;
      throw new Ge(v?.data, v?.status);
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
      const o = `ui_app=${encodeURIComponent(wa)}&include_counts=false&limit=50`, i = n === void 0 ? "" : "&after=" + encodeURIComponent(n);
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
  plugin_projection_gap: "Work is updating this view. Try refreshing in a moment."
};
function rt(e) {
  const t = e instanceof Ge ? e.code : void 0, a = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
  return {
    message: (a && Object.hasOwn(sn, a) ? sn[a] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: a
  };
}
function qt() {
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
function rs(e, t, a) {
  const n = se([]), o = se(), i = se(), c = D(!1), u = D(!1), f = D(!1), v = qt();
  let s = !1;
  function $() {
    v(), n.value = [], o.value = void 0, i.value = void 0, c.value = !1, u.value = !1, f.value = !1;
  }
  async function I(E = !1) {
    const G = E ? o.value : void 0;
    if (E && (f.value || G === void 0)) return;
    const q = v();
    s = E, f.value = !0, i.value = void 0;
    try {
      const A = await e(G);
      if (!q()) return;
      const S = new Map((E ? n.value : []).map((F) => [t(F), F]));
      for (const F of bt(A.rows)) S.set(t(F), F);
      n.value = Array.from(S.values()), o.value = A.after, u.value = A.incomplete === !0, c.value = !0;
    } catch (A) {
      if (!q()) return;
      mt(A) && (n.value = [], o.value = void 0, c.value = !1, u.value = !1, a?.(A)), i.value = A;
    } finally {
      q() && (f.value = !1);
    }
  }
  return ut($), { rows: n, after: o, error: i, pending: f, loaded: c, incomplete: u, reset: $, load: I, retry: () => I(s) };
}
const ls = 20, cs = ["description", "acceptance_criteria"], On = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function us(e) {
  return e.compiled;
}
function xa(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function ds(e, t) {
  const a = e.processes.find((o) => o.id === e.item_types.find((i) => i.id === t.type)?.process), n = (o) => a?.states.find((i) => i.id === o)?.name ?? o.replaceAll("_", " ");
  return typeof t.state == "string" ? n(t.state) : Object.values(t.state).map(n).join(", ");
}
function Sa(e, t, a = []) {
  const n = new Map(e.fields.map((i) => [i.code, i])), o = /* @__PURE__ */ new Set([...a, ...On, ...t?.fields ?? []]);
  return Array.from(o).flatMap((i) => {
    const c = n.get(i);
    return c && t?.fields.includes(i) ? [c] : [];
  });
}
function fs(e, t) {
  const a = e.item_types.find((i) => i.id === t.type), o = e.processes.find((i) => i.id === a?.process)?.states.find((i) => i.id === t.state)?.require;
  return Sa(e, a, o).filter((i) => Object.hasOwn(t.value_states, i.code));
}
function vs(e) {
  return On.includes(e.code);
}
function Ht(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function bs(e, t, a, n) {
  const o = t.access.write && bt(t.transitions).find((v) => v.id === a && v.region === n);
  if (!o) return;
  const i = e.item_types.find((v) => v.id === t.item.type), u = e.processes.find((v) => v.id === i?.process)?.states.find((v) => v.id === o.to), f = new Set([...bt(o.require), ...u?.require ?? []].filter((v) => !Ht(t.item.values[v])));
  return e.fields.filter((v) => f.has(v.code) && t.field_edit?.[v.code] !== "field_denied" && (t.field_edit?.[v.code] === "editable" || v.transition_only));
}
function Ma(e, t) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const a = e.when;
  if (a?.rel === "blocks" && a.dir === "inward" && a.where?.field === "category" && a.where.op === "nin" && a.where.value?.length === 2 && a.where.value.includes("completed") && a.where.value.includes("canceled")) {
    if (a.q === "some") return "Link an open blocker to use this transition.";
    if (a.q === "none") return "Resolve or remove open blockers before using this transition.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function ms(e, t) {
  if (!t.access.write) return [];
  const { type: a, state: n } = t.item, o = e.processes.find((s) => s.id === e.item_types.find(($) => $.id === a)?.process), i = bt(o?.transitions), c = bt(t.transitions).filter((s) => !i.some(($) => $.id === s.id && $.preparer)), u = c.map((s) => ({ edge: s }));
  if (!o) return u;
  const f = new Set(o.states.flatMap(({ run: s }) => [s?.on_pass, s?.on_fail, s?.on_cancel, s?.on_exhausted])), v = typeof n == "string" ? [[void 0, n]] : Object.entries(n);
  for (const [s, $] of v) {
    const I = o.states.find((E) => E.id === $)?.kind;
    for (const E of i)
      E.preparer || E.people === !1 || E.people !== !0 && (E.auto || f.has(E.id)) || !E.any && !bt(E.from).includes($) || c.some((q) => q.id === E.id && q.region === s) || u.push({ edge: { ...E, region: s }, reason: Ma(E, I) });
  }
  return u;
}
function ps(e, t, a) {
  const n = {}, o = [];
  for (const i of a) {
    const c = t[i];
    JSON.stringify(c) !== JSON.stringify(e[i]) && (Ht(c) ? n[i] = c : Ht(e[i]) && o.push(i));
  }
  return { ...Object.keys(n).length ? { values: n } : {}, ...o.length ? { clear: o } : {} };
}
function hs(e, t, a) {
  return a.filter((n) => !n.kind.startsWith("comment") && !(n.field && n.seq === t.created_seq)).map((n) => ({ entry: n, field: n.field ? e.fields.find((o) => o.code === n.field) : void 0 }));
}
class Bn extends Ge {
  constructor(t, a) {
    super({ code: t?.code ?? a, retryable: !1 }, 200), this.finding = t;
  }
}
function $a(e) {
  const t = e.outcomes.find((a) => a.rolled_back || !["applied", "unchanged"].includes(a.status));
  if (t || !e.applied && !e.outcomes.length) {
    const a = e.outcomes.find((n) => n.findings?.length && !n.rolled_back) ?? t;
    throw new Bn(a?.findings?.[0], a?.status);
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
function gs(e, t) {
  const a = rt(e), n = a.code, o = e instanceof Bn && t?.fields.find((c) => c.code === e.finding?.field), i = n && Object.hasOwn(rn, n) ? rn[n] : a.message;
  return { code: n, message: o ? `${o.title}. ${i}` : i };
}
class ys {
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
function Ca(e) {
  if (e && typeof e == "object" && "kind" in e && "id" in e) return e;
}
function ln(e) {
  const t = typeof e == "string" ? { kind: "user", id: e } : Ca(e);
  if (t?.id && (t.kind === "user" || t.kind === "group")) return { type: t.kind, id: t.id };
}
function Ia(e) {
  const t = aa(/* @__PURE__ */ new Map()), a = (o) => o.type + ":" + o.id, n = /* @__PURE__ */ new Set();
  return oe(e, async (o) => {
    const i = /* @__PURE__ */ new Map();
    for (const u of o.flatMap((f) => Array.isArray(f) ? f : [f])) {
      const f = ln(u);
      f && !t.has(a(f)) && !n.has(a(f)) && i.set(a(f), f);
    }
    const c = Array.from(i.keys());
    for (const u of c) n.add(u);
    for (let u = 0; u < c.length; u += 50) {
      const f = c.slice(u, u + 50);
      try {
        const { data: v } = await Rn.post("/api/v1/principals/resolve", { refs: f.map((s) => i.get(s)) });
        if (!v?.success || !Array.isArray(v.principals)) continue;
        for (const s of v.principals)
          f.includes(a(s)) && s.label && s.label !== s.id && t.set(a(s), s.label);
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
function Ta(e) {
  oa(En, e);
}
function ws() {
  const e = ia(En);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function _a(e, t, a, n = !1, o, i) {
  return e.boardRead(t, "get", {
    item: { id: a },
    ...n ? { include: ["transitions"] } : {},
    ...o === void 0 ? {} : { min_seq: o },
    ...i ? { token: i } : {}
  });
}
async function ks(e, t, a) {
  return qa(await e.boardRead(t, "query", a));
}
function qa(e) {
  if (e.reindexing || e.incomplete) throw new Ge({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function xs(e, t, a) {
  return e.boardRead(t, "apply", { ...a, mode: "atomic" }).then($a);
}
function Ln(e) {
  let t, a, n = !1, o = !1, i = !1, c = !1, u = -1 / 0, f;
  function v() {
    c || i || !o || f !== void 0 || (f = setTimeout(async () => {
      f = void 0, o = !1, i = !0, u = Date.now();
      const I = { minSeq: t, revalidate: n, ...a ? { token: a.value } : {} };
      a = void 0, n = !1;
      try {
        await e(I);
      } finally {
        i = !1, v();
      }
    }, a ? 0 : Math.max(0, 1e3 - (Date.now() - u))));
  }
  function s(I, E = !1, G) {
    I !== void 0 && (!Number.isSafeInteger(I) || I < 0) || !E && !G && I !== void 0 && t !== void 0 && I <= t || (G && (I ?? 0) >= (a?.seq ?? 0) && (a = { value: G, seq: I ?? 0 }, clearTimeout(f), f = void 0), n ||= E, I !== void 0 && (t = Math.max(t ?? 0, I)), o = !0, v());
  }
  function $() {
    c = !0, clearTimeout(f);
  }
  return { invalidate: s, stop: $ };
}
function wt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Pa(e, t) {
  return e;
}
function Ra(e, t, a) {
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
    const f = c || t || u.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: f, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: f } : {
      event: "component.meta.changed",
      component_id: f,
      meta: Pa(wt(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function Aa(e, t) {
  const a = Ra(e, t);
  return a && a.event !== "component.meta.changed" ? a : null;
}
function Fn(e, t, a) {
  const n = () => t.invalidate(void 0, !0), o = on("component." + e, (c) => {
    Aa(c, e) ? a() : n();
  }), i = on("@reconnect", n);
  return () => {
    o(), i();
  };
}
const Oa = {
  key: 1,
  class: "kanban-plugin-state",
  role: "status"
}, Ba = {
  key: 2,
  class: "kanban-plugin-state",
  role: "status"
}, Ea = /* @__PURE__ */ Ne({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = D(), i = D(!1), c = D(!1);
    oe(() => a.placement.tag, async (v, s, $) => {
      let I = !0;
      if ($(() => {
        I = !1;
      }), o.value = void 0, c.value = !1, i.value = !!v, !!v)
        try {
          await An(v), I && (o.value = v);
        } catch {
          I && (c.value = !0);
        } finally {
          I && (i.value = !1);
        }
    }, { immediate: !0 });
    function u(v) {
      typeof v.detail?.itemId == "string" && v.detail.itemId && n("open", v.detail.itemId);
    }
    function f(v) {
      const s = v.detail?.seq;
      n("changed", typeof s == "number" && Number.isSafeInteger(s) && s >= 0 ? s : void 0);
    }
    return (v, s) => o.value && !c.value ? (m(), Z(qn(o.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: u,
      onBoardChanged: f,
      onError: s[0] || (s[0] = ($) => c.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : i.value ? (m(), _("p", Oa, "Loading " + ve(e.placement.title) + "…", 1)) : (m(), _("p", Ba, ve(e.placement.title) + " is temporarily unavailable.", 1));
  }
}), La = ["data-variant"], Fa = { class: "kanban-visually-hidden" }, za = {
  key: 0,
  class: "kanban-skeleton-board",
  "aria-hidden": "true"
}, Va = { class: "kanban-column-head" }, ja = { class: "kanban-skeleton-cards" }, Na = {
  key: 1,
  class: "kanban-skeleton-issue",
  "aria-hidden": "true"
}, Wa = {
  key: 2,
  class: "kanban-skeleton-rows",
  "aria-hidden": "true"
}, zn = /* @__PURE__ */ Ne({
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
      te("span", Fa, ve(e.label), 1),
      e.variant === "board" ? (m(), _("div", za, [
        (m(), _(_e, null, De(5, (n) => te("div", {
          key: n,
          class: "kanban-skeleton-lane"
        }, [
          te("div", Va, [
            K(r(dt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          te("div", ja, [
            (m(), _(_e, null, De(4, (o) => K(r(dt), {
              key: o,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (m(), _("div", Na, [
        K(r(dt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (m(), _(_e, null, De(6, (n) => K(r(dt), {
          key: n,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        K(r(dt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (m(), _("div", Wa, [
        (m(!0), _(_e, null, De(e.rows, (n) => (m(), Z(r(dt), {
          key: n,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, La));
  }
});
function Lt(e) {
  return Array.isArray(e) ? e : [];
}
function Da(e) {
  const a = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((n) => n && "field" in n && n.field === "type");
  if (a && "value" in a) {
    if (a.op === "in" && Array.isArray(a.value)) return new Set(a.value);
    if (a.op === "eq") return /* @__PURE__ */ new Set([a.value]);
  }
}
function cn(e, t) {
  const a = Da(t), n = Lt(e.compiled.item_types).filter((s) => a ? a.has(s.id) : !s.plugin), o = new Set(n.map((s) => s.process)), i = Lt(e.compiled.processes), c = /* @__PURE__ */ new Set(), u = i.filter((s) => o.has(s.id)).flatMap((s) => s.states).filter((s) => !c.has(s.id) && !!c.add(s.id)), f = Lt(e.compiled.fields), v = f.find((s) => s.code === "priority");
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
function Ua(e) {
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
const Ha = [{ field: "rank" }], St = 20, jn = 10, Nn = 25;
function en(...e) {
  const t = e.flatMap((a) => a ? "and" in a ? a.and : [a] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function un(e, t) {
  const { where: a, scopes: n, order: o } = e.view, i = en(a, ...t.map((u) => u.where)), c = [...n ?? [], ...t.flatMap((u) => u.scope ? [u.scope] : [])];
  return {
    ...i ? { where: i } : {},
    ...c.length ? { scopes: c } : {},
    order: o ?? Ha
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
const Ka = /* @__PURE__ */ new Set(["kanban_list", "kanban_table"]), Wn = "view-";
function Pt(e) {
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
      (I === "kanban_board" || I === "kanban_backlog") && !a.has(I) && a.set(I, $), Ka.has(I) && !$.view.boards && Pt($) && n.push($);
    }
    o = s.after, i = !o;
  }
  async function f() {
    c ??= u().finally(() => {
      c = void 0;
    }), await c;
  }
  async function v(s) {
    for (; !a.has(s) && !i; ) await f();
    const $ = a.get(s);
    if ($) {
      if ($.view.boards || s === "kanban_board" && $.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return $;
    }
    throw new Error(s === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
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
function Ja(e, t, a) {
  if (!(t === "backlog" && a.view.group_by))
    return e.runView(a.view_id, { limit: t === "board" ? jn : Nn });
}
function It(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function Ga(e, t, a, n) {
  return e.boardRead(t, "get", { item: { id: a }, include: n });
}
function Rt(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const Ft = /* @__PURE__ */ new Map();
function Ya(e) {
  let t = Ft.get(e);
  return t || (t = An(e).catch((a) => {
    throw Ft.delete(e), a;
  }), Ft.set(e, t)), t;
}
const At = /* @__PURE__ */ Ne({
  __name: "ExtensionElement",
  props: {
    placement: {},
    input: {}
  },
  emits: ["filter"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = D(), i = D(!1), c = H(() => Object.fromEntries(Object.entries(a.input).map(([u, f]) => [
      "^" + u,
      f != null && typeof f == "object" ? JSON.stringify(f) : f
    ])));
    return oe(() => a.placement.tag, async (u, f, v) => {
      let s = !0;
      if (v(() => {
        s = !1;
      }), o.value = void 0, i.value = !1, !!u)
        try {
          await Ya(u), s && (o.value = u);
        } catch {
          s && (i.value = !0);
        }
    }, { immediate: !0 }), sa(() => (i.value = !0, !1)), (u, f) => o.value && !i.value ? (m(), Z(qn(o.value), Pn({ key: 0 }, c.value, {
      onWorkFilter: f[0] || (f[0] = (v) => n("filter", v.detail))
    }), null, 16)) : J("", !0);
  }
}), Xa = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, Un = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, Za = ["card_badge", "drawer_panel", "board_panel", "filter"], Qa = ["read", "write", "delete", "admin"], ei = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function it(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Qe(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function ti(e) {
  return !it(e) || !Qe(e.id) || !Un.test(e.id) || !Qe(e.title) || !Qe(e.plugin) || !Qe(e.slot) || !Za.includes(e.slot) || !Qe(e.access) || !Qa.includes(e.access) || !Number.isSafeInteger(e.order) || !Qe(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!Qe(e.tag) || !Xa.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function tn(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const a = e.filter(ti).sort((i, c) => i.order - c.order || (i.id < c.id ? -1 : i.id === c.id ? 0 : 1)), n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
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
function ni(e, t) {
  return {
    panels: e.filter((a) => a.slot === "drawer_panel" && Kn(a, t)),
    badges: Hn(e, t).overflow
  };
}
function Jn(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: Rt(e) };
}
function Mt(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((a) => Mt(a, t + 1)) : it(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([a, n]) => /^[a-zA-Z][\w]*$/.test(a) && Mt(n, t + 1));
}
function ai(e, t) {
  if (e.slot !== "filter" || !it(t)) return;
  const a = e.target.indexOf(":"), n = e.target.slice(0, a), o = e.target.slice(a + 1);
  if (n === "scope")
    return t.id !== o || !it(t.where) || !Mt(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(it) ? void 0 : { scope: { id: o, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !Qe(t.field) || !Un.test(t.field) || !Qe(t.op) || !ei.has(t.op))) {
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
  low: "tabler:chevron-down",
  lowest: "tabler:chevrons-down"
};
function ii(e) {
  return Gn[e] ?? "tabler:point";
}
const vn = ["blue", "violet", "amber", "success", "info"];
function bn(e) {
  let t = 0;
  for (const a of e) t = Math.imul(t, 31) + a.charCodeAt(0) | 0;
  return vn[Math.abs(t) % vn.length];
}
function oi(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const si = [
  .../* @__PURE__ */ new Set([
    ...Object.values(Gn),
    ...Object.values(Yt),
    "tabler:point",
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
const ri = {
  key: 0,
  class: "kanban-person"
}, li = ["title", "aria-label"], ci = /* @__PURE__ */ Ne({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, a = H(() => t.name || "Assigned"), n = H(() => oi(t.name));
    return (o, i) => e.text ? (m(), _("span", ri, [
      te("span", {
        class: et(["kanban-assignee", "kanban-tone-" + r(bn)(e.id)]),
        "aria-hidden": "true"
      }, [
        n.value ? (m(), _(_e, { key: 0 }, [
          lt(ve(n.value), 1)
        ], 64)) : (m(), Z(r(ct), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      te("span", null, ve(a.value), 1)
    ])) : (m(), _("span", {
      key: 1,
      class: et(["kanban-assignee", "kanban-tone-" + r(bn)(e.id)]),
      title: a.value,
      role: "img",
      "aria-label": a.value
    }, [
      n.value ? (m(), _(_e, { key: 0 }, [
        lt(ve(n.value), 1)
      ], 64)) : (m(), Z(r(ct), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, li));
  }
}), ui = {
  key: 0,
  class: "kanban-priority-label"
}, di = ["data-priority"], fi = ["data-priority", "aria-label", "title"], vi = /* @__PURE__ */ Ne({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, a) => e.text ? (m(), _("span", ui, [
      te("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        K(r(ct), {
          name: r(Yt)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, di),
      lt(" " + ve(e.label ?? e.priority), 1)
    ])) : (m(), _("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      K(r(ct), {
        name: r(Yt)[e.priority] ?? "tabler:flag"
      }, null, 8, ["name"])
    ], 8, fi));
  }
}), bi = ["data-type", "aria-label", "title"], mi = /* @__PURE__ */ Ne({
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
      K(r(ct), {
        name: r(ii)(e.type)
      }, null, 8, ["name"])
    ], 8, bi));
  }
}), pi = ["data-key", "data-card-id", "data-compact", "aria-busy"], hi = ["tabindex", "aria-label", "title"], gi = { dir: "auto" }, yi = { class: "kanban-card-meta" }, wi = ["title"], ki = {
  key: 1,
  class: "kanban-card-badges"
}, xi = ["title"], Si = ["title"], Mi = { key: 0 }, $i = ["title", "aria-label"], Ci = ["tabindex", "aria-label", "aria-describedby", "disabled"], mn = /* @__PURE__ */ Ne({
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
    const a = e, n = t, o = H(() => Rt(a.item)), i = H(() => Hn(a.placements, a.item.type).visible), c = H(() => typeof a.item.values.priority == "string" ? a.item.values.priority : void 0), u = H(() => Kt(a.item.values.assignee)), f = H(() => {
      const v = a.item.values.labels;
      return Array.isArray(v) ? v.filter((s) => typeof s == "string") : [];
    });
    return (v, s) => (m(), _("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: s[6] || (s[6] = ($) => n("prefetch")),
      onPointerleave: s[7] || (s[7] = ($) => n("cancelPrefetch"))
    }, [
      te("button", {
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
        te("span", gi, ve(o.value), 1)
      ], 40, hi),
      te("div", yi, [
        K(mi, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        te("span", {
          class: "kanban-card-key",
          title: e.item.key
        }, ve(e.item.key), 9, wi),
        c.value ? (m(), Z(vi, {
          key: 0,
          priority: c.value,
          label: e.context.priorityLabels[c.value]
        }, null, 8, ["priority", "label"])) : J("", !0),
        i.value.length || f.value.length || e.parent ? (m(), _("div", ki, [
          e.parent ? (m(), _("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(Rt)(e.parent)
          }, [
            te("span", null, ve(e.parent.key), 1)
          ], 8, xi)) : f.value.length ? (m(), _("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + f.value.join(", ")
          }, [
            te("span", null, ve(f.value[0]), 1),
            f.value.length > 1 ? (m(), _("b", Mi, "+" + ve(f.value.length - 1), 1)) : J("", !0)
          ], 8, Si)) : J("", !0),
          (m(!0), _(_e, null, De(i.value, ($) => (m(), Z(At, {
            key: $.id,
            placement: $,
            input: { item: r(Jn)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : J("", !0),
        typeof e.item.values.story_points == "number" ? (m(), _("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, ve(e.item.values.story_points), 9, $i)) : J("", !0),
        u.value ? (m(), Z(ci, {
          key: 3,
          id: u.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : J("", !0)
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
        onPointerdown: s[3] || (s[3] = ($) => n("pointer", $)),
        onKeydown: s[4] || (s[4] = ($) => n("pickup", $)),
        onClick: s[5] || (s[5] = ($) => n("menu", $))
      }, [
        K(r(ct), { name: "tabler:grip-vertical" })
      ], 40, Ci)) : J("", !0)
    ], 40, pi));
  }
}), Xn = 8;
function Ii(e, t, a, n, o) {
  const i = Math.max(0, Math.floor(e / a) - 1), c = Math.min(n, i + Xn, Math.ceil((e + t) / a) + 1);
  return Array.from({ length: Math.max(0, c - i) }, (f, v) => v + i);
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
function _t(e, t) {
  return nn(t, (a) => t.tops[a] + t.heights[a] > e);
}
function Ti(e, t) {
  return nn(t, (a) => t.tops[a] + t.heights[a] / 2 > e);
}
function _i(e, t, a) {
  const n = a.tops.length, o = Math.max(0, _t(e, a) - 1), i = Math.min(n, nn(a, (c) => a.tops[c] >= e + t) + 1);
  return Array.from({ length: Math.max(0, i - o) }, (c, u) => u + o);
}
function qi(e, t, a, n, o, i = "after") {
  if (e === o) return;
  const c = n.filter(($) => $ !== e), u = o === void 0 ? -1 : c.indexOf(o);
  if (o !== void 0 && u < 0) return;
  const f = u < 0 ? c.length : u + (i === "after" ? 1 : 0), v = c[f], s = c[f - 1];
  if (!(t === a && (n.indexOf(e) === f || !v && !s)))
    return { item: e, source: t, target: a, ...s ? { after: s } : {}, ...v ? { before: v } : {} };
}
const ot = (e, t, a) => Math.max(t, Math.min(a, e)), kt = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", zt = (e) => ({ x: e.clientX, y: e.clientY });
function hn(e, t, a) {
  const n = Math.min(48, (a - t) / 3);
  return e < t + n ? -Math.round(18 * ot((t + n - e) / n, 0, 1)) : e > a - n ? Math.round(18 * ot((e - a + n) / n, 0, 1)) : 0;
}
function Pi(e) {
  const t = se(), a = D(), n = se(), o = se(), i = D(!1), c = D(""), u = D(!1);
  let f, v = 0, s, $, I, E, G = !1;
  const q = (d) => e.columns().find((b) => b.id === d), A = (d) => e.columns().findIndex((b) => b.id === d), S = (d) => e.columnElement(A(d))?.querySelector(".kanban-column-body");
  function F(d) {
    I = d, a.value ? a.value.style.transform = kt(d) : o.value && (o.value = { ...o.value, transform: kt(d) });
  }
  function re(d) {
    I = { x: d.left, y: d.top }, o.value = { width: d.width + "px", height: d.height + "px", transform: kt(I) };
  }
  function ne(d) {
    const b = t.value;
    !b || b.target.column === d.column && b.target.row === d.row || (t.value = { ...b, target: d }, b.target.column !== d.column && e.hold([.../* @__PURE__ */ new Set([b.source.column, d.column])]), c.value = q(d.column)?.title + ", position " + (d.row + 1) + ".");
  }
  function le(d, b, M, O) {
    t.value = { item: d, source: b, target: b, keyboard: O }, n.value = d, re(M), e.hold([b.column]), c.value = "Picked up " + d.key + ". " + q(b.column)?.title + ", position " + (b.row + 1) + ".", O && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function ie(d, b, M) {
    if (d.button !== 0 || !d.isPrimary || f || t.value || u.value || !e.canMove(M.id)) return;
    const O = d.currentTarget.closest("[data-card-id]");
    if (!O) return;
    const j = zt(d);
    f = {
      id: d.pointerId,
      source: b,
      item: M,
      rect: O.getBoundingClientRect(),
      start: j,
      point: j,
      overBoard: !0,
      rtl: getComputedStyle(O).direction === "rtl"
    };
  }
  function be(d) {
    const b = f;
    if (!(!b || d.pointerId !== b.id)) {
      if (b.point = zt(d), !t.value) {
        if (Math.hypot(b.point.x - b.start.x, b.point.y - b.start.y) < 5) return;
        e.viewport.value?.setPointerCapture(b.id), le(b.item, b.source, b.rect, !1);
      }
      v || (v = requestAnimationFrame(fe));
    }
  }
  function We(d, b) {
    const M = e.viewport.value;
    if (!M) return;
    const { x: O, y: j } = d.point, N = M.getBoundingClientRect();
    if (d.overBoard = O >= N.left && O <= N.right && j >= N.top && j <= N.bottom, !d.overBoard) return;
    const Y = M.scrollLeft, ce = d.rtl ? N.right - O - Y : O - N.left + Y, ye = ot(Math.floor(ce / e.columnStride()), 0, e.columns().length - 1), we = e.columns()[ye], ue = e.columnElement(ye)?.querySelector(".kanban-column-body");
    if (!we || !ue) return;
    const pe = ue.getBoundingClientRect(), he = ue.scrollTop, ke = j - pe.top - e.rowGap() + he, Re = e.rows(we.id), Ie = b.target.column === we.id ? b.target.row : Re.tops.length, x = Ti(ke, Re);
    ne({ column: we.id, row: x > Ie ? x - 1 : x });
    const k = hn(O, N.left, N.right), L = hn(j, pe.top, N.bottom), W = k ? M.scrollWidth - M.clientWidth : 0, Te = k ? ot(Y + k, d.rtl ? -W : 0, d.rtl ? 0 : W) : Y, Pe = L ? ot(he + L, 0, ue.scrollHeight - ue.clientHeight) : he;
    return { viewport: M, scroll: ue, oldX: Y, oldY: he, nextX: Te, nextY: Pe };
  }
  function fe() {
    v = 0;
    const d = f, b = t.value;
    if (!d || !b) return;
    const M = We(d, b);
    if (Ee(d), !M) return;
    const { oldX: O, oldY: j, nextX: N, nextY: Y } = M;
    O !== N && (M.viewport.scrollLeft = N), j !== Y && (M.scroll.scrollTop = Y), (O !== N || j !== Y) && (v = requestAnimationFrame(fe));
  }
  function Ee(d) {
    F({
      x: d.rect.left + d.point.x - d.start.x,
      y: d.rect.top + d.point.y - d.start.y
    });
  }
  function Me() {
    f && e.viewport.value?.hasPointerCapture(f.id) && e.viewport.value.releasePointerCapture(f.id), f = void 0, cancelAnimationFrame(v), v = 0;
  }
  function Se(d) {
    const b = f;
    if (!b || d.pointerId !== b.id) return;
    const M = t.value;
    M && d.type === "pointerup" && (b.point = zt(d), We(b, M), Ee(b)), Me(), M && (d.type === "pointerup" && b.overBoard ? Ue() : V());
  }
  function me(d) {
    const b = S(d.column);
    if (!b) return;
    const M = b.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!M) return;
    const O = e.rows(d.column), j = M.top + (O.tops[d.row] ?? O.size), N = b.getBoundingClientRect(), Y = e.viewport.value?.getBoundingClientRect();
    if (!(!Y || j + (O.heights[d.row] ?? 0) < N.top || j > N.bottom || M.right < Y.left || M.left > Y.right))
      return { x: M.left, y: j };
  }
  async function qe(d) {
    const b = a.value;
    if (!b || s?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const M = d ? { transform: kt(d) } : { opacity: 0 };
    $?.cancel(), $ = b.animate([{ transform: kt(I) }, M], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await $.finished.catch(() => {
    }), d && F(d), $?.cancel();
  }
  function ae(d, b, M) {
    const j = M.items.filter((N) => N.id !== d.item.id)[d.target.row];
    return qi(
      d.item.id,
      b.state,
      M.state,
      M.items.map((N) => N.id),
      j?.id,
      j ? "before" : "after"
    );
  }
  function Ce() {
    o.value = void 0, n.value = void 0, i.value = !1;
  }
  async function V(d = !0) {
    const b = t.value;
    if (!b || u.value) return;
    Me(), u.value = !0, t.value = void 0, e.hold([]), await Xe(), await qe(me(b.source)), Ce(), c.value = "Move cancelled.", u.value = !1;
    const M = q(b.source.column);
    d && b.keyboard && M && await e.focus(b.item.id, M.state);
  }
  function ge() {
    const d = t.value;
    if (!E || !d) return;
    const b = q(d.source.column), M = q(d.target.column);
    (!b || !M || (E.sequence === void 0 ? b !== E.source && M !== E.target : (b.asOf ?? -1) >= E.sequence && (M.asOf ?? -1) >= E.sequence)) && (t.value = void 0, E = void 0, u.value = !1);
  }
  oe(e.columns, ge);
  async function Ue() {
    const d = t.value;
    if (!d || u.value) return;
    const b = q(d.source.column), M = q(d.target.column), O = b && M && ae(d, b, M);
    if (!b || !M || !O || !e.canMove(d.item.id)) {
      await V();
      return;
    }
    u.value = !0;
    const j = me(d.target);
    t.value = { ...d, placed: !0 }, e.hold([]);
    const N = e.move(O);
    await Xe(), await qe(j), i.value = !0;
    const Y = await N;
    if (!G) {
      if (Y.status === "applied") {
        Ce(), c.value = "Moved " + d.item.key + " to " + M.title + ".", E = { sequence: Y.sequence, source: b, target: M }, ge(), d.keyboard && await e.focus(d.item.id, M.state);
        return;
      }
      i.value = !1, t.value = void 0, await Xe(), await qe(me(d.source)), Ce(), c.value = Y.status === "fields" ? "Complete the required fields to move " + d.item.key + "." : "Move refused. " + d.item.key + " returned to " + b.title + ".", u.value = !1, d.keyboard && Y.status !== "fields" && await e.focus(d.item.id, b.state);
    }
  }
  function Ke(d, b, M) {
    if (d.key !== " " || t.value || u.value || !e.canMove(M.id)) return;
    const O = d.currentTarget.closest("[data-card-id]");
    O && (d.preventDefault(), d.stopPropagation(), le(M, b, O.getBoundingClientRect(), !0));
  }
  async function y(d) {
    const b = t.value;
    if (!b?.keyboard || b.placed || u.value) return;
    const { key: M } = d;
    if (M === "Tab") {
      V(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(M)) return;
    if (d.preventDefault(), M === " " || M === "Enter") {
      await Ue();
      return;
    }
    const O = M === "ArrowLeft" || M === "ArrowRight", j = M === "ArrowLeft" || M === "ArrowUp" ? -1 : 1, N = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", Y = A(b.target.column), ce = e.columns()[ot(Y + (O ? j * (N ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!ce) return;
    const ye = ot(b.target.row + (O ? 0 : j), 0, ce.items.length - +(ce.id === b.source.column));
    ne({ column: ce.id, row: ye }), await e.reveal(ce.id, ye);
    const we = me({ column: ce.id, row: ye });
    we && t.value?.target.column === ce.id && t.value.target.row === ye && F(we);
  }
  function T(d) {
    d.key !== "Escape" || !t.value || u.value || (d.preventDefault(), d.stopPropagation(), V());
  }
  function z() {
    t.value && !u.value ? V(!1) : f && Me();
  }
  return oe([e.viewport, e.active], ([d, b], M, O) => {
    const j = d?.ownerDocument.defaultView;
    !b || !j || (s = j, j.addEventListener("pointermove", be, { passive: !0 }), j.addEventListener("pointerup", Se), j.addEventListener("pointercancel", Se), j.addEventListener("keydown", T, !0), j.addEventListener("blur", z), O(() => {
      j.removeEventListener("pointermove", be), j.removeEventListener("pointerup", Se), j.removeEventListener("pointercancel", Se), j.removeEventListener("keydown", T, !0), j.removeEventListener("blur", z), Me(), t.value && !u.value && V(!1);
    }));
  }, { flush: "post" }), ut(() => {
    G = !0, Me(), $?.cancel(), e.hold([]);
  }), { pick: t, moving: u, lift: a, liftItem: n, liftBox: o, landing: i, announcement: c, begin: ie, pickup: Ke, keyboard: y, finish: Ue, start: le, setTarget: ne };
}
const Ri = {
  key: 0,
  class: "kanban-window-tools"
}, Ai = {
  key: 1,
  class: "kanban-status-nav",
  "aria-label": "Jump to status"
}, Oi = ["data-moving", "data-compact"], Bi = { class: "kanban-column-head" }, Ei = ["data-status-tone"], Li = ["title"], Fi = ["aria-label"], zi = ["onScrollPassive"], Vi = ["onKeydown"], ji = {
  key: 1,
  class: "kanban-drop-slot",
  "aria-hidden": "true"
}, Ni = {
  key: 0,
  class: "kanban-column-footer"
}, Wi = {
  key: 0,
  role: "alert"
}, Di = {
  key: 1,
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
    const n = e, o = a, i = D(), c = D(), u = se([]), f = D(0), v = D(0), s = D(0), $ = D(), I = se(/* @__PURE__ */ new Map()), E = Zt(), G = D(0), q = D(0), A = H(() => f.value <= 520), S = D(0);
    oe(f, (l) => {
      (!n.frozen || !S.value) && (S.value = l);
    }, { immediate: !0 });
    const F = H(() => Math.max(
      (A.value ? 260 : 216) + G.value,
      (S.value + G.value) / Math.min(5, n.columns.length || 1)
    )), re = H(() => Math.max(f.value, F.value * n.columns.length - G.value)), ne = H(() => {
      const l = n.openIssueState;
      if (!l) return -1;
      const h = typeof l == "string" ? [l] : Object.values(l);
      return n.columns.findIndex((p) => h.includes(p.state));
    });
    oe([ne, f, F], ([l]) => {
      l >= 0 && f.value && nt(l);
    }, { flush: "post" });
    const le = Pi({
      viewport: i,
      active: () => n.active,
      columns: () => n.columns,
      columnElement: je,
      columnStride: () => F.value,
      rowGap: () => q.value,
      rows: (l) => ae(n.columns.find((h) => h.id === l)).rows,
      canMove: x,
      hold: (l) => o("hold", l),
      move: (l) => n.move(l),
      reveal: Ye,
      focus: (l, h) => tt(l, h, !0)
    }), { pick: ie, moving: be, lift: We, liftItem: fe, liftBox: Ee, landing: Me, announcement: Se } = le, me = se(/* @__PURE__ */ new Map());
    function qe(l) {
      const h = me.value.get(l.id);
      if (h) return h;
      const p = F.value - G.value - 4 * q.value - 26, P = n.compact || Rt(l).length * Gi <= p ? 1 : 2;
      return Ji + P * Ki;
    }
    function ae(l) {
      const h = pn(l.items.map(qe), q.value), p = ie.value, P = p?.source.column === l.id, C = p?.target.column === l.id;
      let R = -1;
      if (p && (P || C && p.placed)) {
        const g = p.source.row;
        R = l.items[g]?.id === p.item.id ? g : l.items.findIndex((w) => w.id === p.item.id);
      }
      if (!p || R < 0 && !C) return { base: h, rows: h, remove: R, insertion: -1 };
      const U = h.heights.filter((g, w) => w !== R), ee = C ? Math.min(p.target.row, U.length) : -1;
      return ee >= 0 && U.splice(ee, 0, qe(p.item)), { base: h, rows: pn(U, q.value), remove: R, insertion: ee };
    }
    const Ce = /* @__PURE__ */ new Map();
    let V;
    const ge = {
      mounted(l, { value: h }) {
        h && (Ce.set(l, h), V?.observe(l));
      },
      beforeUnmount(l) {
        Ce.delete(l), V?.unobserve(l);
      }
    };
    function Ue(l) {
      let h;
      for (const { target: p, borderBoxSize: P } of l) {
        const C = Ce.get(p), R = P[0]?.blockSize;
        !C || !R || me.value.get(C) === R || (h ??= new Map(me.value), h.set(C, R));
      }
      h && Ke(() => {
        me.value = h;
      });
    }
    async function Ke(l) {
      const h = T.value.flatMap((C) => {
        const R = n.columns[C], U = pe.get(R.id) ?? I.value.get(R.id) ?? 0;
        if (!U) return [];
        const { base: ee } = ae(R), g = _t(U, ee);
        return g < ee.tops.length ? [{ id: R.id, item: R.items[g].id, within: U - ee.tops[g] }] : [];
      });
      l();
      const p = new Map(I.value);
      let P = !1;
      for (const { id: C, item: R, within: U } of h) {
        const ee = n.columns.find((B) => B.id === C), g = ee?.items.findIndex((B) => B.id === R) ?? -1;
        if (!ee || g < 0) continue;
        const w = ae(ee).base.tops[g] + U;
        w !== (pe.get(C) ?? I.value.get(C)) && (pe.delete(C), p.set(C, w), P = !0);
      }
      P && await he(p);
    }
    const y = H((l) => {
      if (!f.value || !v.value) return [];
      const h = Ii(s.value, f.value, F.value, n.columns.length), p = ie.value ? [ie.value.source.column, ie.value.target.column].map((P) => n.columns.findIndex((C) => C.id === P)) : [];
      for (const P of new Set(p))
        if (!(P < 0 || h.includes(P))) {
          if (h.length === Xn) {
            const C = h.find((R) => R * F.value < s.value - F.value && !p.includes(R)) ?? [...h].reverse().find((R) => !p.includes(R));
            C !== void 0 && h.splice(h.indexOf(C), 1);
          }
          h.push(P);
        }
      return p.length && h.sort((P, C) => P - C), l?.length === h.length && h.every((P, C) => P === l[C]) ? l : h;
    }), T = se([]);
    let z = 0;
    function d() {
      z = 0;
      const l = y.value, h = T.value.filter((R) => l.includes(R)), p = l.filter((R) => !h.includes(R)), P = (R) => R * F.value < s.value + f.value && (R + 1) * F.value > s.value, C = [...p.filter(P), ...p.filter((R) => !P(R))].slice(0, gn);
      T.value = [...h, ...C].sort((R, U) => R - U), p.length > C.length && (z = requestAnimationFrame(d));
    }
    oe(y, (l) => {
      cancelAnimationFrame(z), z = 0, l.filter((p) => !T.value.includes(p)).length <= gn || !T.value.length || ie.value ? T.value = l : d();
    }, { immediate: !0 });
    const b = H(() => s.value === 0 ? n.columns[0]?.id : s.value >= re.value - f.value - 1 ? n.columns.at(-1)?.id : n.columns[Math.round(s.value / F.value)]?.id), M = H(() => n.columns.map((l) => ({ id: l.id, title: l.title + " (" + l.count + ")" }))), O = H(() => new Map(n.columns.flatMap((l) => l.items.map((h) => [h.id, h]))));
    function j(l) {
      return l.parent ? O.value.get(l.parent) : void 0;
    }
    const N = H(() => Object.fromEntries(n.context.statuses.map((l) => [l.id, Vn(l)]))), Y = H(() => T.value.find((l) => n.columns[l].items.length > 0));
    let ce, ye = 0, we = 0, ue;
    const pe = /* @__PURE__ */ new Map();
    oe(() => T.value.map((l) => n.columns[l].id).join("\0"), () => {
      o("visible", T.value.map((l) => n.columns[l].id));
    }, { immediate: !0 }), oe(() => n.columns, async (l, h) => {
      const p = new Map(I.value);
      for (const P of T.value) {
        const C = l[P], R = h.find((de) => de.id === C.id), U = je(P)?.querySelector(".kanban-column-body");
        if (!R || !U || R === C || !U.scrollTop || ie.value?.source.column === C.id || ie.value?.target.column === C.id) continue;
        const ee = ae(R).base, g = _t(U.scrollTop, ee), w = R.items[g], B = w ? C.items.findIndex((de) => de.id === w.id) : -1;
        if (B < 0) continue;
        const X = U.scrollTop + ae(C).base.tops[B] - ee.tops[g];
        X !== U.scrollTop && p.set(C.id, X);
      }
      [...p].every(([P, C]) => I.value.get(P) === C) || await he(p);
    }), oe([F, () => n.compact], () => Ke(() => {
      me.value = /* @__PURE__ */ new Map();
      for (const l of Ce.keys())
        V?.unobserve(l), V?.observe(l);
    })), ra(() => {
      const l = i.value;
      if (!l) return;
      const h = () => {
        const p = getComputedStyle(l);
        q.value = parseFloat(p.rowGap) || 0, G.value = parseFloat(p.columnGap) || 0, f.value = l.clientWidth, v.value = l.clientHeight;
      };
      h(), V = new ResizeObserver(Ue);
      for (const p of Ce.keys()) V.observe(p);
      ce = new ResizeObserver(([p]) => {
        !p || p.contentRect.width <= 0 || h();
      }), ce.observe(l);
    }), oe(() => n.active, (l) => {
      l || (cancelAnimationFrame(we), we = 0, pe.clear(), ue = void 0, ye++, c.value?.hide());
    }), ut(() => {
      ce?.disconnect(), V?.disconnect(), cancelAnimationFrame(we), cancelAnimationFrame(z), ye++;
    });
    async function he(l) {
      I.value = l, await Xe();
      for (const h of T.value) {
        const p = je(h)?.querySelector(".kanban-column-body");
        p && (p.scrollTop = l.get(n.columns[h].id) ?? 0);
      }
    }
    const ke = H((l) => {
      const h = T.value.map(p);
      return l?.length === h.length && h.every((P, C) => P === l[C]) ? l : h;
      function p(P) {
        const C = n.columns[P], R = ie.value, U = R?.source.column === C.id, ee = R?.target.column === C.id, { base: g, rows: w, remove: B, insertion: X } = ae(C), de = w.tops.length, Le = _i(I.value.get(C.id) ?? 0, Math.max(0, v.value - 40), w), $e = U || ee ? R : void 0, Bt = R?.placed ? Number(ee && B < 0) - Number(U && !ee && B >= 0) : 0, ht = C.count + Bt, Ae = Le.map((He) => {
          const Ct = w.tops[He];
          if (He === X) return { row: He, top: Ct, shift: 0, item: R?.placed ? R.item : void 0 };
          const at = He - +(X >= 0 && He > X), Et = at + +(B >= 0 && at >= B);
          return { row: He, top: g.tops[Et], shift: Ct - g.tops[Et], item: C.items[Et] };
        }), Oe = l?.find((He) => He.index === P);
        return Oe && Oe.size === w.size && Oe.preview === $e && Oe.rows.length === Ae.length && Ae.every((He, Ct) => {
          const at = Oe.rows[Ct];
          return at.row === He.row && at.item === He.item && at.top === He.top && at.shift === He.shift;
        }) ? Oe.column === C ? Oe : { ...Oe, column: C, count: ht } : { column: C, index: P, rows: Ae, window: Le, size: w.size, slots: de, count: ht, target: ee && !R?.placed, preview: $e };
      }
    });
    function Re(l, h) {
      return $.value ? h.some(({ item: p }) => p?.id === $.value) ? $.value : "" : l === Y.value ? "first" : "";
    }
    function Ie(l, h, p) {
      return $.value === l.id || !$.value && h === Y.value && p === 0 ? 0 : -1;
    }
    function x(l) {
      return n.writable && !n.pendingIds.has(l);
    }
    function k() {
      return i.value && getComputedStyle(i.value).direction === "rtl";
    }
    function L(l, h) {
      pe.set(l, h.currentTarget.scrollTop), Te();
    }
    function W(l) {
      ue = Math.abs(l.currentTarget.scrollLeft), Te();
    }
    function Te() {
      we || (we = requestAnimationFrame(() => {
        if (we = 0, ue !== void 0 && (s.value = ue, ue = void 0), pe.size) {
          I.value = new Map([...I.value, ...pe]);
          for (const [l, h] of pe) {
            const p = n.columns.find((P) => P.id === l);
            p && o("window", l, _t(h, ae(p).rows));
          }
          pe.clear();
        }
      }));
    }
    const Pe = {
      mounted(l, { value: h }) {
        const p = I.value.get(h);
        p && (l.scrollTop = p);
      }
    };
    async function Je(l) {
      const h = i.value;
      l < 0 || !h || (s.value = Math.min(l * F.value, h.scrollWidth - h.clientWidth), await Xe(), h.scrollLeft = k() ? -s.value : s.value);
    }
    function Ve(l) {
      return Je(n.columns.findIndex((h) => h.id === l));
    }
    function je(l) {
      return i.value?.querySelector('[data-column-index="' + l + '"]');
    }
    function nt(l) {
      const h = l * F.value, p = Math.abs(i.value?.scrollLeft ?? 0);
      if (h < p || h + F.value - G.value > p + f.value) return Je(l);
    }
    async function Ye(l, h) {
      const p = n.columns.findIndex((ee) => ee.id === l);
      await nt(p), await Xe();
      const P = je(p)?.querySelector(".kanban-column-body");
      if (!P || h < 0) return;
      const C = ae(n.columns[p]).rows, R = C.tops[h] ?? C.size, U = R + (C.heights[h] ?? 0) + 2 * q.value;
      R < P.scrollTop ? P.scrollTop = R : U > P.scrollTop + P.clientHeight && (P.scrollTop = U - P.clientHeight), I.value = new Map(I.value).set(l, P.scrollTop), await Xe();
    }
    async function tt(l, h, p = !1) {
      const P = ie.value, C = P?.placed && P.item.id === l ? n.columns.find((w) => w.id === P.target.column) : n.columns.find((w) => w.items.some((B) => B.id === l)) ?? n.columns.find((w) => w.state === h);
      if (!C) {
        i.value?.focus();
        return;
      }
      const R = P?.placed && P.item.id === l ? P.target.row : C.items.findIndex((w) => w.id === l);
      await Ye(C.id, R);
      const U = je(n.columns.indexOf(C)), ee = '[data-card-id="' + CSS.escape(l) + '"] ' + (p ? ".kanban-card-menu" : ".kanban-card-title"), g = U?.querySelector(ee);
      if (!g) {
        U?.focus({ preventScroll: !0 });
        return;
      }
      $.value = l, g.focus({ preventScroll: !0 });
    }
    t({ restore: tt });
    function pt(l, h, p) {
      if (!(l.target instanceof HTMLElement) || !l.target.classList.contains("kanban-card-title")) return;
      let P = h, C = p;
      if (l.key === "ArrowDown") C++;
      else if (l.key === "ArrowUp") C--;
      else if (l.key === "ArrowRight") P += k() ? -1 : 1;
      else if (l.key === "ArrowLeft") P += k() ? 1 : -1;
      else return;
      const R = n.columns[P], U = R?.items[Math.min(C, R.items.length - 1)];
      !R || !U || (l.preventDefault(), tt(U.id, R.state));
    }
    async function Ze(l, h, p, P, C) {
      if (ie.value || be.value || !x(p)) return;
      const R = n.columns.findIndex((de) => de.id === h), U = n.columns[R], ee = n.columns.find((de) => de.id === P);
      if (!U || !ee) return;
      const g = U.items.findIndex((de) => de.id === p), w = U.items[g], B = je(R)?.querySelector('[data-card-id="' + CSS.escape(p) + '"]');
      if (!B || !w) return;
      const X = C ? Math.max(0, Math.min(g + C, U.items.length - 1)) : ee.items.length;
      le.start(w, { column: U.id, row: g }, B.getBoundingClientRect(), l.detail === 0), le.setTarget({ column: ee.id, row: X }), await Ye(ee.id, X), await le.finish();
    }
    async function xe(l, h, p, P) {
      const C = ++ye, R = h.items.length, U = [
        { label: "Move up", disabled: P === 0, command: () => Ze(l, h.id, p.id, h.id, -1) },
        { label: "Move down", disabled: P === R - 1, command: () => Ze(l, h.id, p.id, h.id, 1) }
      ];
      u.value = [...U, { label: "Checking eligible statuses…", disabled: !0 }], c.value?.toggle(l);
      try {
        const ee = await n.destinations(p);
        if (C !== ye) return;
        u.value = [...U, ...ee.map((g) => ({
          label: n.context.statusLabels[g] ?? g,
          command: () => {
            const w = n.columns.find((B) => B.state === g);
            w && Ze(l, h.id, p.id, w.id);
          }
        }))];
      } catch (ee) {
        C === ye && (u.value = [...U, { label: rt(ee).message, disabled: !0 }]);
      }
    }
    function Q(l) {
      const h = n.paging.get(l.id);
      return h === void 0 || h === !0 ? void 0 : rt(h).message;
    }
    return (l, h) => (m(), _(_e, null, [
      (m(), Z(Qt, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && e.columns.length > 5 ? (m(), _("div", Ri, [
          K(r(Ot), {
            "model-value": b.value,
            options: M.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": Ve
          }, null, 8, ["model-value", "options"])
        ])) : e.active && A.value && e.columns.length > 1 ? (m(), _("nav", Ai, [
          (m(!0), _(_e, null, De(e.columns, (p) => (m(), Z(r(Fe), {
            key: p.id,
            label: p.title,
            "aria-current": b.value === p.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: "secondary",
            onClick: (P) => Ve(p.id)
          }, null, 8, ["label", "aria-current", "onClick"]))), 128))
        ])) : J("", !0)
      ], 8, ["to", "disabled"])),
      te("section", {
        ref_key: "viewport",
        ref: i,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(ie) || r(be) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: W,
        onKeydown: h[3] || (h[3] = //@ts-ignore
        (...p) => r(le).keyboard && r(le).keyboard(...p))
      }, [
        te("div", {
          class: "kanban-board-track",
          style: gt({ width: re.value + "px" })
        }, [
          (m(!0), _(_e, null, De(ke.value, ({ column: p, index: P, rows: C, size: R, slots: U, count: ee, target: g }, w, B, X) => {
            const de = [
              p,
              P,
              C,
              R,
              U,
              ee,
              g,
              F.value,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              Re(P, C),
              ...C.map(({ item: $e }) => $e && e.person($e)),
              ...C.map(({ item: $e }) => $e && j($e))
            ];
            if (X && X.el && X.key === p.id && la(X, de)) return X;
            const Le = (m(), _("section", {
              key: p.id,
              class: "kanban-column kx-focus-outline",
              style: gt({ width: F.value - G.value + "px", insetInlineStart: P * F.value + "px" }),
              "data-state": p.state,
              "data-column-index": P,
              "data-drop-target": g || void 0,
              "aria-label": p.title,
              tabindex: "-1"
            }, [
              te("header", Bi, [
                te("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": N.value[p.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Ei),
                te("h2", {
                  title: p.title
                }, ve(p.title), 9, Li),
                te("span", {
                  class: "kanban-column-count",
                  "aria-label": ee + " issues"
                }, ve(ee), 9, Fi)
              ]),
              vt((m(), _("div", {
                class: "kanban-column-body",
                onScrollPassive: ($e) => L(p.id, $e)
              }, [
                te("div", {
                  class: "kanban-row-track",
                  style: gt({ height: R + "px" })
                }, [
                  (m(!0), _(_e, null, De(C, ({ row: $e, top: Bt, shift: ht, item: Ae }) => vt((m(), _("div", {
                    key: Ae?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: gt({
                      insetBlockStart: Bt + "px",
                      height: Ae || !r(Ee) ? void 0 : r(Ee).height,
                      transform: ht ? "translateY(" + ht + "px)" : void 0
                    }),
                    onKeydown: (Oe) => Ae && pt(Oe, P, $e)
                  }, [
                    Ae ? (m(), Z(mn, {
                      key: 0,
                      item: Ae,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(Ae.id),
                      person: e.person(Ae),
                      parent: j(Ae),
                      "move-help": r(E),
                      "tab-index": Ie(Ae, P, $e),
                      onOpen: (Oe) => o("open", Ae),
                      onFocus: (Oe) => $.value = Ae.id,
                      onPrefetch: (Oe) => o("prefetch", Ae.id),
                      onCancelPrefetch: h[0] || (h[0] = (Oe) => o("cancelPrefetch")),
                      onMenu: (Oe) => xe(Oe, p, Ae, $e),
                      onPickup: (Oe) => r(le).pickup(Oe, { column: p.id, row: $e }, Ae),
                      onPointer: (Oe) => r(le).begin(Oe, { column: p.id, row: $e }, Ae)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (m(), _("div", ji))
                  ], 44, Vi)), [
                    [ge, Ae?.id]
                  ])), 128))
                ], 4),
                p.after ? (m(), _("div", Ni, [
                  Q(p) ? (m(), _("p", Wi, ve(Q(p)), 1)) : J("", !0),
                  K(r(Fe), {
                    label: Q(p) ? "Retry" : "Load more issues",
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(p.id) === !0,
                    onClick: ($e) => o("more", p)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : U ? J("", !0) : (m(), _("p", Di, [
                  K(r(ze), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  h[4] || (h[4] = lt(" No issues", -1))
                ]))
              ], 40, zi)), [
                [Pe, p.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return Le.memo = de, Le;
          }, h, 1), 128))
        ], 4)
      ], 40, Oi),
      r(Ee) && r(fe) ? vt((m(), _("div", {
        key: 0,
        ref_key: "lift",
        ref: We,
        class: "kanban-drag-lift",
        style: gt(r(Ee)),
        inert: "",
        "aria-hidden": "true"
      }, [
        K(mn, {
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
        [Tt, !r(Me)]
      ]) : J("", !0),
      te("span", {
        id: r(E),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, Ui),
      te("span", Hi, ve(r(Se)), 1),
      K(r(da), {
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
  const f = i?.find((s) => !s.region && s.to === t.target);
  if (!f) return;
  const v = [.../* @__PURE__ */ new Set([...f.require ?? [], ...a])].filter((s) => n.values[s] == null);
  if (!v.some((s) => c?.[s] !== "editable"))
    return {
      operations: [{ op: "transition", item: n.id, transition: f.id, expect_version: n.version }, ...u],
      required: v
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
    const a = e, n = t, o = D(), i = D(), c = D(!1), u = Zt(), f = H(() => {
      const q = a.context.fields.filter(Ua), A = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((S) => ({ id: S.id, label: S.title })) },
        { id: "state", title: "Status", options: a.context.statuses.map((S) => ({ id: S.id, label: S.name })) },
        ...q.filter((S) => S.code === "priority" && S.options?.length).map((S) => ({ id: S.code, title: S.title ?? S.code, options: S.options ?? [] }))
      ];
      for (const S of a.placements) {
        if (S.slot !== "filter" || S.tag || !S.target.startsWith("field:")) continue;
        const F = S.target.slice(6);
        if (A.some((ne) => ne.id === F)) continue;
        const re = a.context.fields.find((ne) => ne.code === F)?.options;
        re?.length && A.push({ id: F, title: S.title, options: re });
      }
      return A;
    }), v = H(() => a.placements.filter((q) => q.slot === "filter" && q.tag));
    function s(q, A) {
      const S = a.selection.filter((F) => F.id !== q);
      A && S.push(A), n("apply", S);
    }
    function $(q) {
      const A = a.selection.find((S) => S.id === q)?.selection.where;
      return A && "value" in A ? A.value : void 0;
    }
    function I(q, A) {
      const S = q.options.find((F) => F.id === A);
      s(q.id, S ? {
        id: q.id,
        label: q.title + ": " + (S.label ?? S.id),
        selection: { where: { field: q.id, op: "eq", value: S.id } }
      } : void 0);
    }
    function E(q, A) {
      if (A === null) return s(q.id);
      const S = ai(q, A);
      S && s(q.id, { id: q.id, label: q.title, selection: S });
    }
    function G() {
      c.value = !0, i.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (q, A) => (m(), _(_e, null, [
      (m(), Z(Qt, {
        to: e.control,
        disabled: !e.control
      }, [
        te("div", {
          ref_key: "anchor",
          ref: i,
          class: "kanban-filter-anchor"
        }, [
          K(r(Fe), {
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
            icon: Be(({ class: S }) => [
              K(r(ze), {
                icon: "tabler:filter",
                class: et(S),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded"]),
          K(r(fa), {
            ref_key: "popover",
            ref: o,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": "Issue filters",
            onShow: G,
            onHide: A[1] || (A[1] = (S) => c.value = !1)
          }, {
            default: Be(() => [
              te("div", Xi, [
                (m(!0), _(_e, null, De(f.value, (S) => (m(), _("div", {
                  key: S.id,
                  class: "kanban-filter-field"
                }, [
                  te("label", {
                    for: r(u) + "-" + S.id
                  }, ve(S.title), 9, Zi),
                  K(r(Ot), {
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
                    "onUpdate:modelValue": (F) => I(S, F)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (m(!0), _(_e, null, De(v.value, (S) => (m(), Z(At, {
                  key: S.id,
                  placement: S,
                  input: { board: e.board, target: S.target, selection: e.selection.find((F) => F.id === S.id)?.selection },
                  onFilter: (F) => E(S, F)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 512)
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (m(), _("div", Qi, [
        (m(!0), _(_e, null, De(e.selection, (S) => (m(), Z(r(Fe), {
          key: S.id,
          label: S.label,
          "icon-pos": "right",
          "aria-label": "Remove " + S.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (F) => s(S.id)
        }, {
          icon: Be(() => [
            K(r(ze), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (m(), Z(r(Fe), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: A[2] || (A[2] = (S) => n("apply", []))
        })) : J("", !0)
      ])) : J("", !0)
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
function Vt(e, t, a, n) {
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
  if (!a) return [{ id: "", columns: Vt(e, t.groups ?? [], t.as_of) }];
  const n = /* @__PURE__ */ new Map();
  for (const i of t.groups ?? [])
    for (const c of i.groups ?? []) {
      const u = JSON.stringify(c.value ?? null), f = n.get(u) ?? { value: c.value, buckets: [] };
      f.buckets.push({ ...c, value: i.value, field: "state" }), n.set(u, f);
    }
  const o = e.fields.find((i) => i.code === a);
  return n.size ? Array.from(n, ([i, c]) => {
    const u = c.value, f = u == null ? "No " + (o?.title ?? a) : o?.options?.find((v) => v.id === u)?.label ?? String(u);
    return { id: i, title: f, columns: Vt(e, c.buckets, t.as_of, io(a, u)) };
  }) : [{ id: "", columns: Vt(e, [], t.as_of) }];
}
function so(e) {
  const t = /* @__PURE__ */ new Map(), a = se([]), n = se(), o = se([]), i = se(), c = se([void 0]), u = D(0), f = se(), v = D(!1), s = D(!1), $ = se(/* @__PURE__ */ new Map()), I = H(() => cn(e.schema(), n.value)), E = qt(), G = se([]), q = se(/* @__PURE__ */ new Set());
  let A = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), F = 0, re = 0, ne = 0;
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
    mt(y) && (ie.clear(), t.clear(), fe(), T || e.accessLost()), f.value = y;
  }
  function fe() {
    F++, E(), re = 0, n.value = void 0, G.value = [], q.value = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), o.value = [], i.value = void 0, c.value = [void 0], u.value = 0, f.value = void 0, s.value = !1, v.value = !1, $.value = /* @__PURE__ */ new Map();
  }
  const Ee = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  oe([() => e.board().board_id, () => e.schema().generation, e.tab], ([y, T, z], [d, b, M]) => {
    y !== d && (ne = 0), y !== d || T !== b ? (ie.clear(), t.clear()) : ie.set(M, le()), a.value = [], fe();
    const O = ie.get(z);
    O && (a.value = O.filters, n.value = O.saved, o.value = O.lanes, i.value = O.backlog, c.value = O.anchors, u.value = O.backlogIndex, G.value = O.visible, s.value = O.subgroupLimited, A = O.columnEdges, S = O.rowOffsets, re = O.sequence);
  }, { flush: "sync" }), oe(() => e.board().access.read, (y) => {
    y || (ie.clear(), fe());
  }, { flush: "sync" }), ut(() => {
    F++, E();
  });
  function Me(y) {
    a.value = y, fe();
  }
  function Se(y) {
    return Math.max(re, ne, y ?? 0) || void 0;
  }
  const me = (y) => y === "backlog" || !!e.sharedView?.();
  function qe(y) {
    const T = e.tab();
    if (T !== "board" && !me(T) || v.value) return;
    const z = Math.max(ne, y ?? 0), d = T !== "board" ? !!i.value && i.value.as_of >= z : !!o.value.length && o.value.every((b) => b.columns.every((M) => !G.value.length || G.value.includes(M.id) ? (M.asOf ?? 0) >= z : !0));
    !f.value && d || ae({ minSeq: y, revalidate: !1 });
  }
  async function ae({ minSeq: y, revalidate: T, token: z } = { revalidate: !1 }, d) {
    ne = Math.max(ne, y ?? 0), T && (ie.clear(), t.clear());
    const b = e.tab();
    if (b !== "board" && !me(b)) return;
    const M = e.board();
    if (!M.access.read) {
      fe();
      return;
    }
    const O = Ee(), j = E(), N = n.value, Y = a.value, ce = b === "board" || b === "backlog" ? void 0 : e.sharedView?.(), ye = !T && be?.board === M.board_id && be.tab === b ? be : void 0;
    be = void 0, v.value = !0, f.value = void 0;
    try {
      const we = e.readView?.() ?? Gt(e.work, M.board_id), ue = ce ?? (!T && t.get(O) || await (ye?.view ?? we(Dn(b === "board" ? "board" : "backlog"))));
      if (!j()) return;
      N && dn(M.board_id, e.schema().generation, N, Y) !== dn(M.board_id, e.schema().generation, ue, Y) && (o.value = [], i.value = void 0, c.value = [void 0], u.value = 0, A.clear(), S.clear()), t.set(O, ue);
      const pe = un(ue, Y), he = Se(y), ke = z ? { min_seq: he, token: z } : { min_seq: he }, Re = ye && !Y.length ? await ye.page : void 0;
      if (!j()) return;
      const Ie = !z && Re && Re.as_of >= (he ?? 0) ? Re : void 0;
      if (b !== "board") {
        const x = d ?? u.value, k = c.value[x], L = Nn, W = It(Ie ?? (Y.length || ue.view.group_by ? await e.work.boardRead(M.board_id, "query", { ...pe, limit: L, after: k, ...ke }) : await e.work.runView(ue.view_id, { limit: L, after: k, ...ke })));
        if (!j()) return;
        i.value = W, u.value = x, re = Math.max(re, W.as_of);
      } else {
        const x = o.value.flatMap((xe) => xe.columns), k = x.filter((xe) => G.value.includes(xe.id) && !q.value.has(xe.id)), L = ue.view.sub_group_by, W = !!x.length && !T && !L;
        if (W && !k.length) return;
        const Te = W ? en(pe.where, { field: "state", op: "in", value: k.map((xe) => xe.state) }) : pe.where, Pe = Math.min(Xt, Math.max(jn, ...k.map((xe) => xe.items.length))), Je = { ...pe, where: Te, group_by: "state", sub_group_by: L, limit: Pe, ...ke };
        let Ve = Ie ?? (W || Y.length ? await e.work.boardRead(M.board_id, "query", Je) : await e.work.runView(ue.view_id, { limit: Pe, ...ke }));
        if (!j()) return;
        const je = !!L && (Ve.group_limited === !0 || !!Ve.group_after);
        if (je && (Ve = await e.work.boardRead(M.board_id, "query", { ...Je, sub_group_by: void 0 }), !j()))
          return;
        It(Ve);
        const nt = oo(cn(e.schema(), ue), Ve, je ? void 0 : L), Ye = new Map(x.map((xe) => [xe.id, xe])), tt = new Set(k.map((xe) => xe.id)), pt = await Promise.all(nt.map(async (xe) => ({
          ...xe,
          columns: await Promise.all(xe.columns.map(async (Q) => {
            const l = Ye.get(Q.id);
            if (!l) return Q;
            if (q.value.has(Q.id) || W && !tt.has(Q.id)) return l;
            if (T || (Q.items = ao(Q, l)), l.items.length <= Xt || Q.count <= Q.items.length) return Q;
            const h = S.get(Q.id) ?? 0, p = tt.has(Q.id) && h >= kn ? no(A.get(Q.id), h, l.items.length) : void 0, P = l.items.findIndex((B) => B.id === Q.items.at(-1)?.id) + 1, C = xn(Q.items, l.items.slice(P || Q.items.length), Q.count);
            if (!p) return { ...Q, items: C, after: C.length < Q.count ? l.after : void 0 };
            const R = C.findIndex((B) => B.id === p.cursor.id) + 1 || p.row, U = Math.min(2 * St, l.items.length - p.row), ee = It(await e.work.boardRead(
              M.board_id,
              "query",
              { ...fn(pe, { ...Q, after: p.cursor }, he, U), ...ke }
            )), g = xn([...C.slice(0, R), ...ee.items ?? []], C.slice(R + U), Q.count), w = R + U >= C.length ? ee.after : l.after;
            return { ...Q, items: g, after: g.length < Q.count ? w : void 0 };
          }))
        })));
        if (!j()) return;
        const Ze = new Map(o.value.flatMap((xe) => xe.columns.map((Q) => [Q.id, Q])));
        o.value = pt.map((xe) => ({
          ...xe,
          columns: xe.columns.map((Q) => {
            const l = Ze.get(Q.id), h = l !== Ye.get(Q.id) || $.value.get(Q.id) === !0;
            return l && (h || q.value.has(Q.id)) ? l : Q;
          })
        })), s.value = je, re = Math.max(re, Ve.as_of);
      }
      n.value = ue;
    } catch (we) {
      j() && We(we, T);
    } finally {
      j() && (v.value = !1);
    }
  }
  function Ce(y, T) {
    const z = new Map($.value);
    T === void 0 ? z.delete(y) : z.set(y, T), $.value = z;
  }
  async function V(y) {
    if ($.value.get(y.id) === !0 || !y.after || !n.value) return;
    const T = F, z = e.board().board_id, d = y.after, b = fn(un(n.value, a.value), y, Se());
    Ce(y.id, !0);
    try {
      const M = It(await e.work.boardRead(z, "query", b));
      if (T !== F) return;
      const O = new Set(y.items.map((N) => N.id)), j = (M.items ?? []).filter((N) => !O.has(N.id));
      j.length && o.value.some((N) => N.columns.includes(y)) && A.set(y.id, [...A.get(y.id) ?? [], { row: y.items.length, cursor: d }]), o.value = o.value.map((N) => ({
        ...N,
        columns: N.columns.map((Y) => Y === y ? {
          ...Y,
          after: M.after,
          items: [...Y.items, ...j]
        } : Y)
      })), re = Math.max(re, M.as_of), Ce(y.id);
    } catch (M) {
      if (T !== F) return;
      Ce(y.id, M), mt(M) && We(M);
    }
  }
  function ge(y, T) {
    const z = S.get(y) ?? 0;
    return S.set(y, T), T >= kn && Math.floor(T / St) !== Math.floor(z / St);
  }
  function Ue(y) {
    return y.length ? v.value ? !0 : o.value.some((T) => T.columns.some((z) => y.includes(z.id) && (z.asOf ?? 0) < ne)) : !1;
  }
  async function Ke(y) {
    const T = i.value;
    if (!(v.value || !T)) {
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
    error: f,
    fetching: v,
    paging: $,
    subgroupLimited: s,
    visible: G,
    held: q,
    select: Me,
    activate: qe,
    refresh: ae,
    more: V,
    pageBacklog: Ke,
    visibleRow: ge,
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
  emits: ["openIssue", "prefetchIssue", "cancelPrefetch", "moveForm", "accessLost"],
  setup(e, { expose: t, emit: a }) {
    const n = ft(() => import("./BacklogEditor-Df3aMdr3.js")), o = ft(() => import("./BacklogTable-Cw5j1uYC.js")), i = e, c = a, u = se([]), f = /* @__PURE__ */ new Map(), v = D(""), s = D(), $ = D(), I = D(), E = se(), G = se(/* @__PURE__ */ new Set()), q = se(), A = se(), S = se(), F = H(() => i.board.access.read && i.board.access.write), re = H(() => tn(i.schema.extensions, i.board.access)), ne = so({
      board: () => i.board,
      schema: () => i.schema,
      tab: () => i.route.tab,
      work: i.work,
      firstView: i.firstView,
      readView: () => i.readView,
      sharedView: () => i.sharedView,
      accessLost: () => {
        S.value = void 0, A.value = void 0, c("accessLost"), z(void 0, !0);
      }
    }), { context: le, lanes: ie, backlog: be, backlogIndex: We, error: fe, fetching: Ee, paging: Me, subgroupLimited: Se } = ne, me = H(() => i.route.tab === "backlog" || !!i.sharedView), qe = H(() => i.sharedView?.view.columns ?? ne.saved.value?.view.columns), ae = H(() => ie.value.find((x) => x.id === v.value) ?? ie.value[0]), Ce = H((x) => {
      if (!i.board.access.read) return;
      const k = i.schema.generation;
      if (i.route.tab !== "board") return x?.generation === k ? x : void 0;
      if (ae.value) return { generation: k, lane: ae.value, context: le.value, paging: Me.value };
    }), V = H(() => ie.value.some((x) => x.columns.some((k) => k.count > 0))), ge = H((x) => {
      if (i.route.tab !== "board" || !ie.value.length || u.value.length) return x;
      const k = new Map(le.value.statuses.map((Pe) => [Pe.id, Vn(Pe)]));
      let L = 0, W = 0, Te = 0;
      for (const { columns: Pe } of ie.value)
        for (const { count: Je, state: Ve } of Pe) {
          const je = k.get(Ve);
          je !== "success" && (L += Je), je === "info" && (W += Je), je === "danger" && (Te += Je);
        }
      return `${L.toLocaleString()} open · ${W.toLocaleString()} in progress · ${Te.toLocaleString()} blocked`;
    }), Ue = H(() => {
      const x = new Set(le.value.fields.filter((k) => k.type === "principal").map((k) => k.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...me.value ? qe.value ?? [] : []])].filter((k) => x.has(k));
    }), Ke = i.usePrincipalNames?.(() => ((me.value ? be.value?.items : ae.value?.columns.filter((k) => ne.visible.value.includes(k.id)).flatMap((k) => k.items)) ?? []).flatMap((k) => Ue.value.map((L) => Kt(k.values[L]))));
    let y = !0;
    ut(() => {
      y = !1;
    });
    let T;
    function z(x, k = !1, L) {
      (i.invalidate ?? T?.invalidate)?.(x, k, L);
    }
    t({ refresh: ne.refresh, boardSummary: ge }), oe(() => i.board.board_id, (x, k, L) => {
      if (i.invalidate) return;
      const W = Ln(async (Pe) => {
        Pe.revalidate && await i.revalidate?.(), y && i.board.board_id === x && await ne.refresh(Pe);
      });
      T = W;
      const Te = Fn(x, W, () => W.stop());
      W.invalidate(), L(() => {
        Te(), W.stop(), T === W && (T = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let d = !1;
    ca(() => {
      d = !0;
    }), ua(() => {
      d && (d = !1, z());
    });
    let b = !1;
    Tn(() => {
      b && !i.invalidate && z(void 0, !0), b = !0;
    }), oe([() => i.board.board_id, () => i.schema.generation], () => {
      f.clear(), u.value = [], v.value = "";
    }), oe(() => i.route.tab, (x) => {
      u.value = f.get(x) ?? [], S.value = void 0, q.value = void 0, A.value = void 0, ne.activate(i.sequence);
    }, { immediate: !0 }), oe(() => i.sharedView?.view_id, (x) => {
      x && ne.activate(i.sequence);
    }), oe(() => i.schema.generation, () => z()), oe(() => i.board.access.write, (x) => {
      x || (S.value = void 0, A.value = void 0);
    }), oe(re, (x) => {
      const k = new Set(x.map((W) => W.id)), L = u.value.filter((W) => !W.id.includes(":") || k.has(W.id));
      L.length !== u.value.length && M(L);
    });
    function M(x) {
      f.set(i.route.tab, x), u.value = x, ne.select(x.map((k) => k.selection)), ne.activate(i.sequence);
    }
    function O(x) {
      const k = typeof x.state == "string" ? x.state : void 0;
      E.value = { item: x.id, status: k }, c("openIssue", x, ce(x));
    }
    function j(x) {
      if (i.route.tab !== "board") return;
      const k = ne.visible.value;
      ne.visible.value = x, k.length && ne.visibleNeedsRefresh(x.filter((L) => !k.includes(L))) && z();
    }
    function N(x) {
      const k = ne.held.value;
      k.size === x.length && x.every((L) => k.has(L)) || (ne.held.value = new Set(x), k.size && !x.length && z());
    }
    function Y(x, k) {
      i.route.tab === "board" && ne.visibleRow(x, k) && z();
    }
    oe(() => i.route.issue, async (x, k) => {
      if (x || !k) return;
      const L = E.value ?? { item: k };
      await Xe(), i.route.tab === "board" && $.value?.restore(L.item, L.status), me.value && I.value?.restore(L.item);
    });
    function ce(x, k = "assignee") {
      return Ke?.(Kt(x.values[k]));
    }
    async function ye(x) {
      const k = await Ga(i.work, i.board.board_id, x, ["transitions"]), L = le.value.itemTypes.find((Te) => Te.id === k.item.type)?.process, W = le.value.definitions.find((Te) => Te.id === L)?.transitions;
      return { ...k, transitions: k.transitions?.filter((Te) => !W?.some((Pe) => Pe.id === Te.id && Pe.preparer)) };
    }
    function we(x, k) {
      const L = le.value.itemTypes.find((W) => W.id === x.type)?.process;
      return le.value.definitions.find((W) => W.id === L)?.states.find((W) => W.id === k)?.require;
    }
    async function ue(x) {
      if (!F.value) return [];
      const k = await ye(x.id);
      return !k.access.write || k.item.state !== x.state ? [] : [...new Set((k.transitions ?? []).filter((L) => yn(
        k,
        { item: x.id, source: String(k.item.state), target: L.to },
        we(x, L.to)
      )).map((L) => L.to))];
    }
    function pe(x, k) {
      const L = new Set(G.value);
      k ? L.add(x) : L.delete(x), G.value = L;
    }
    async function he(x) {
      if (!F.value || G.value.has(x.item) || A.value) return { status: "rejected" };
      const k = i.board.board_id;
      pe(x.item, !0), q.value = void 0;
      try {
        const L = await ye(x.item);
        if (!y || i.board.board_id !== k || !F.value) return { status: "rejected" };
        const W = yn(L, x, we(L.item, x.target));
        if (!W) throw new Error("Work does not currently allow this move. Check the issue’s status and required fields.");
        if (W.required.length)
          return E.value = { item: x.item, status: x.source }, c("moveForm", { detail: L, plan: W }), { status: "fields" };
        const Te = await ke(wn(W.operations));
        if (Te) return { status: "applied", sequence: Te.seq ?? Te.as_of };
      } catch (L) {
        i.board.board_id === k && (q.value = L);
      } finally {
        pe(x.item, !1);
      }
      return { status: "rejected" };
    }
    async function ke(x) {
      if (!F.value || A.value && A.value !== x) return;
      const k = x.ops[0].item, L = i.board.board_id;
      q.value = void 0, pe(k, !0);
      try {
        const W = await to(i.work, L, x);
        return !y || i.board.board_id !== L ? void 0 : (A.value = void 0, S.value = void 0, z(W.seq ?? W.as_of, !1, W.token), W);
      } catch (W) {
        if (!y || i.board.board_id !== L) return;
        W instanceof Ge && W.retryable ? (A.value = x, await ne.refresh()) : (A.value = void 0, mt(W) && z(void 0, !0)), q.value = W;
      } finally {
        pe(k, !1);
      }
    }
    function Re(x) {
      !F.value || A.value || (q.value = void 0, S.value = x);
    }
    function Ie(x) {
      x.length && ke(wn(x));
    }
    return (x, k) => e.board.access.read ? vt((m(), _("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      vt(te("div", {
        ref_key: "statusHost",
        ref: s,
        class: "kanban-status-host"
      }, null, 512), [
        [Tt, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || me.value ? (m(), Z(eo, {
        key: 0,
        board: e.board.board_id,
        context: r(le),
        placements: re.value,
        selection: u.value,
        control: e.filterHost,
        onApply: M
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : J("", !0),
      r(fe) || q.value && !S.value ? (m(), _("div", {
        key: 1,
        class: et(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(fe) }]),
        role: "alert"
      }, [
        K(r(ze), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        te("span", null, ve(r(rt)(r(fe) || q.value).message), 1),
        r(fe) ? (m(), Z(r(Fe), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: k[0] || (k[0] = (L) => z(void 0, !0))
        })) : J("", !0),
        A.value ? (m(), Z(r(Fe), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: G.value.size > 0,
          onClick: k[1] || (k[1] = (L) => ke(A.value))
        }, null, 8, ["disabled"])) : J("", !0),
        !r(fe) && !A.value ? (m(), Z(r(Fe), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: k[2] || (k[2] = (L) => q.value = void 0)
        }, {
          icon: Be(() => [
            K(r(ze), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : J("", !0)
      ], 2)) : J("", !0),
      r(Ee) && !ae.value && !r(be) ? (m(), Z(zn, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading issues…",
        compact: e.compact
      }, null, 8, ["variant", "compact"])) : J("", !0),
      e.route.tab === "board" && ae.value ? (m(), _(_e, { key: 3 }, [
        r(Se) ? (m(), _("p", lo, "Work could not load the swimlanes. Showing status columns.")) : J("", !0),
        V.value ? J("", !0) : (m(), Z(Ut, {
          key: 1,
          icon: "tabler:layout-kanban",
          role: "status",
          title: u.value.length ? "No issues match these filters." : "No issues on this board."
        }, null, 8, ["title"])),
        r(ie).length > 1 ? (m(), Z(Qt, {
          key: 2,
          to: s.value,
          disabled: !s.value
        }, [
          K(r(Ot), {
            "model-value": ae.value.id,
            options: r(ie),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": k[3] || (k[3] = (L) => v.value = L)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : J("", !0)
      ], 64)) : J("", !0),
      Ce.value ? vt((m(), _("div", co, [
        (m(), Z(Yi, {
          ref_key: "boardViewport",
          ref: $,
          key: Ce.value.lane.id,
          active: e.route.tab === "board",
          columns: Ce.value.lane.columns,
          context: Ce.value.context,
          placements: re.value,
          writable: F.value,
          compact: e.compact,
          "pending-ids": G.value,
          paging: Ce.value.paging,
          destinations: ue,
          person: ce,
          move: he,
          "open-issue-state": e.openIssueState,
          "status-host": s.value,
          frozen: !!e.route.issue,
          onVisible: j,
          onHold: N,
          onWindow: Y,
          onOpen: O,
          onMore: r(ne).more,
          onPrefetch: k[4] || (k[4] = (L) => c("prefetchIssue", L)),
          onCancelPrefetch: k[5] || (k[5] = (L) => c("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "onMore"]))
      ], 512)), [
        [Tt, e.route.tab === "board"]
      ]) : J("", !0),
      (m(), Z(Dt, { max: 1 }, [
        me.value && r(be) ? (m(), Z(r(o), {
          key: 0,
          ref_key: "backlogTable",
          ref: I,
          page: r(be),
          "page-index": r(We),
          label: e.sharedView?.title ?? "Backlog",
          columns: qe.value,
          context: r(le),
          writable: F.value,
          "can-edit": !!e.fieldControl,
          fetching: r(Ee),
          person: ce,
          "pending-ids": G.value,
          onOpen: O,
          onPage: r(ne).pageBacklog,
          onEdit: Re
        }, {
          empty: Be(() => [
            K(Ut, {
              icon: "tabler:list-details",
              role: "status",
              title: u.value.length ? "No issues match these filters." : e.sharedView ? "No issues in this view." : "No issues in the backlog."
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : J("", !0)
      ], 1024)),
      S.value && F.value && e.fieldControl ? (m(), Z(r(n), {
        key: S.value.id,
        board: e.board.board_id,
        work: e.work,
        item: S.value,
        fields: r(le).fields,
        "field-control": e.fieldControl,
        pending: G.value.has(S.value.id),
        locked: !!A.value,
        "mutation-error": q.value,
        onClose: k[6] || (k[6] = (L) => S.value = void 0),
        onApply: Ie,
        onRetry: k[7] || (k[7] = (L) => A.value && ke(A.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : J("", !0)
    ], 8, ro)), [
      [Tt, e.route.tab === "board" || me.value]
    ]) : J("", !0);
  }
}), fo = /* @__PURE__ */ Ne({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, a = H(() => t.item && ni(t.placements, t.item.type));
    return (n, o) => e.item && a.value ? (m(), _(_e, { key: 0 }, [
      (m(!0), _(_e, null, De(a.value.badges, (i) => (m(), Z(At, {
        key: i.id,
        placement: i,
        input: { item: r(Jn)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (m(!0), _(_e, null, De(a.value.panels, (i) => (m(), Z(At, {
        key: i.id,
        placement: i,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : J("", !0);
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
  const f = Mn(u[1]);
  if (u.length === 2 && u[0] === "issue" && f) return { board: o, tab: c, issue: f };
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
    return (t, a) => (m(), _("svg", ho, [
      (m(!0), _(_e, null, De(r(si), (n) => (m(), _("symbol", {
        id: r(Yn)(n),
        key: n,
        viewBox: "0 0 24 24"
      }, [
        K(r(ze), {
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
    return (t, a) => (m(), Z(r(ma), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": a[0] || (a[0] = (n) => t.$emit("update:value", String(n)))
    }, {
      default: Be(() => [
        K(r(ba), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Be(() => [
            (m(!0), _(_e, null, De(e.items, (n) => (m(), Z(r(va), Pn({
              key: n.value,
              value: n.value
            }, { ref_for: !0 }, n.controls ? { "aria-controls": n.controls } : {}), {
              default: Be(() => [
                lt(ve(n.label), 1),
                n.count !== void 0 ? (m(), _("b", wo, ve(n.count), 1)) : J("", !0)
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
}, To = ["title"], _o = { class: "kx-head-actions kanban-actions" }, qo = /* @__PURE__ */ Ne({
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
    oe(() => a.refreshing, ($, I, E) => {
      if (i.value = !1, !$) return;
      const G = setTimeout(() => {
        i.value = !0;
      }, 200);
      E(() => clearTimeout(G));
    }, { immediate: !0 });
    const c = H(() => a.summary ?? "Track and plan issues."), u = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function f() {
      o.value?.hide(), n("create");
    }
    function v($) {
      o.value?.hide(), n("copy", $);
    }
    function s($) {
      a.tabs.some((I) => I.value === $) && n("tab", $);
    }
    return ($, I) => (m(), _("div", xo, [
      te("header", So, [
        te("div", Mo, [
          K(r(ze), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        te("div", $o, [
          I[6] || (I[6] = te("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          K(r(Ot), {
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
            "onUpdate:modelValue": I[3] || (I[3] = (E) => typeof E == "string" && n("select", E))
          }, {
            dropdownicon: Be(() => [
              K(r(ze), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Be(() => [
              te("div", Co, [
                e.pageError ? (m(), _("small", Io, ve(e.pageError), 1)) : J("", !0),
                e.hasMore ? (m(), Z(r(Fe), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: I[0] || (I[0] = xt((E) => n("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : J("", !0),
                K(r(Fe), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: xt(f, ["stop"])
                }, {
                  icon: Be(() => [
                    K(r(ze), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (m(), Z(r(Fe), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: I[1] || (I[1] = xt((E) => v("board"), ["stop"]))
                }, {
                  icon: Be(() => [
                    K(r(ze), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : J("", !0),
                e.issueOpen ? (m(), Z(r(Fe), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy issue link",
                  onClick: I[2] || (I[2] = xt((E) => v("issue"), ["stop"]))
                }, {
                  icon: Be(() => [
                    K(r(ze), {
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
          te("p", {
            class: "kx-head-sub",
            title: c.value
          }, ve(c.value), 9, To)
        ]),
        te("div", _o, [
          e.active && e.tab === "board" ? (m(), Z(r(Fe), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: I[4] || (I[4] = (E) => n("density"))
          }, {
            icon: Be(({ class: E }) => [
              K(r(ze), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: et(E),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : J("", !0),
          Wt($.$slots, "filters"),
          e.active ? (m(), Z(r(Fe), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: i.value,
            disabled: e.refreshing,
            onClick: I[5] || (I[5] = (E) => n("refresh"))
          }, {
            icon: Be(({ class: E }) => [
              K(r(ze), {
                icon: "tabler:refresh",
                class: et(E),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : J("", !0),
          Wt($.$slots, "create-issue")
        ])
      ]),
      K(ko, {
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: a.tabs.map((E) => ({ ...E, controls: e.panel })),
        "onUpdate:value": s
      }, null, 8, ["value", "items"])
    ]));
  }
});
class jt {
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
const Zn = ["board", "backlog"], Po = /* @__PURE__ */ new Set([...Zn, "issue"]);
function $t(e) {
  return e.target.slice(6);
}
function Qn(e, t) {
  if (!t) return [];
  const a = new Set(e?.plugins?.filter((n) => n.active).map((n) => n.plugin));
  return tn(e?.extensions, t).filter((n) => n.slot === "board_panel" && a.has(n.plugin) && !Po.has($t(n)) && !Jt($t(n)));
}
function Nt(e, t, a = []) {
  return [...Zn, ...a.map((n) => Pt(n)), ...Qn(e, t).map($t)];
}
const Ro = 3;
function Ao(e, t, a, n) {
  let o = new jt(t.boards), i, c;
  const u = qt(), f = se([]), v = se(), s = se(), $ = se(), I = se(), E = D(!1), G = se(), q = D(!1), A = D(!1), S = se(), F = D(!0), re = se([]), ne = D(!1), le = se(), ie = H(() => Nt(s.value, v.value?.access, re.value)), be = /* @__PURE__ */ new Map();
  function We() {
    const y = v.value?.board_id;
    if (!(!y || !s.value))
      for (be.delete(y), be.set(y, { board: v.value, schema: s.value, readView: $.value }); be.size > Ro; ) be.delete(be.keys().next().value);
  }
  function fe() {
    f.value = o.boards, F.value = o.hasMore;
  }
  function Ee(y) {
    c !== y && (i?.(), c = y, i = y ? n(y, () => me(!0, y), () => Me(y)) : void 0);
  }
  function Me(y) {
    v.value?.board_id === y && (u(), be.delete(y), o.remove(y), fe(), Se(), E.value = !1, G.value = void 0, q.value = !0);
  }
  function Se() {
    v.value = void 0, s.value = void 0, $.value = void 0, I.value = void 0, Ee();
  }
  async function me(y = !1, T) {
    const z = e.value, d = u();
    if (!z) {
      Se();
      return;
    }
    const b = T ?? z.board, M = b !== v.value?.board_id || !v.value, O = M && !y && b ? be.get(b) : void 0;
    M && (We(), Se()), O && (v.value = O.board, s.value = O.schema, $.value = O.readView, Ee(O.board.board_id), z.board !== O.board.board_id && a({ path: st(In(z, O.board.board_id, Nt(O.schema, O.board.access))) })), q.value = !1, G.value = void 0, E.value = !0;
    const j = y ? new jt(t.boards) : o;
    let N;
    const Y = z.tab === "board" ? "board" : z.tab === "backlog" ? "backlog" : void 0, ce = j.resolve(b);
    function ye(he, ke) {
      if (!M || O || !Y) return;
      const Re = ke(Dn(Y)), Ie = Re.then((x) => {
        if (d() && e.value?.tab === Y) return Ja(t, Y, x);
      });
      return Re.catch(() => {
      }), Ie.catch(() => {
      }), { board: he, tab: Y, view: Re, page: Ie };
    }
    const we = b ? t.schema(b) : void 0, ue = b && (M && !O || y) ? Gt(t, b) : void 0, pe = b && ue ? ye(b, ue) : void 0;
    we?.catch(() => {
    });
    try {
      if (N = await ce, !d()) return;
      if (o = j, fe(), !N) {
        b && be.delete(b), Se(), q.value = !!b;
        return;
      }
      if (N.status && N.status !== "ready") {
        Ee(), v.value = N, s.value = void 0, $.value = void 0;
        return;
      }
      const he = we ?? t.schema(N.board_id), ke = ue ?? (M && !O || y ? Gt(t, N.board_id) : $.value);
      I.value = pe ?? (ke && ye(N.board_id, ke)), Ee(N.board_id);
      const Re = await he;
      if (!d()) return;
      if ($.value = ke, v.value = N, s.value = Re, !O && (!z.board || T && z.board !== N.board_id)) {
        const Ie = In(z, N.board_id, Nt(Re, N.access));
        a({ path: st(Ie) });
      }
    } catch (he) {
      if (!d()) return;
      mt(he) ? (b && be.delete(b), Se(), N && he instanceof Ge && he.status !== 401 ? o.remove(N.board_id) : o = new jt(t.boards), fe(), q.value = !0) : G.value = he;
    } finally {
      d() && (E.value = !1);
    }
  }
  async function qe() {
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
  const ae = qt();
  oe($, async (y) => {
    const T = ae();
    if (re.value = [], ne.value = !1, le.value = void 0, !!y)
      try {
        const z = await y.shared();
        T() && (re.value = z);
      } catch (z) {
        T() && (le.value = z);
      } finally {
        T() && (ne.value = !0);
      }
  }), oe([() => e.value?.board, () => !!e.value], ([y, T]) => {
    (!T || !v.value || y !== v.value.board_id) && me();
  }, { immediate: !0 }), ut(() => {
    u(), i?.();
  });
  function Ce(y) {
    !v.value || !ie.value.includes(y) || a({ path: st({ board: v.value.board_id, tab: y }) });
  }
  function V(y, T = v.value?.board_id) {
    T && e.value && a({ path: $n(T, y) });
  }
  let ge;
  oe(e, (y, T) => {
    ge = T;
  }, { flush: "sync" });
  function Ue() {
    const y = e.value;
    if (!y?.issue) return;
    const T = po(y);
    a(ge && !ge.issue && st(ge) === T.path ? T : { path: T.path });
  }
  function Ke() {
    const y = v.value, T = e.value;
    if (!y || !T) return;
    const z = { ...T, board: y.board_id };
    return {
      board: `${Sn}/${st({ ...z, issue: void 0 })}`,
      issue: z.issue ? `${Sn}/${$n(y.board_id, z.issue)}` : void 0
    };
  }
  return {
    boards: f,
    board: v,
    schema: s,
    firstView: I,
    readView: $,
    sharedViews: re,
    sharedLoaded: ne,
    sharedError: le,
    allowedTabs: ie,
    loading: E,
    error: G,
    missing: q,
    paging: A,
    pagingError: S,
    hasMore: F,
    refresh: me,
    loadMore: qe,
    openTab: Ce,
    openIssue: V,
    closeIssue: Ue,
    links: Ke,
    select: (y) => y !== v.value?.board_id ? me(!1, y) : void 0,
    created: (y) => me(!0, y)
  };
}
const Oo = ["data-issue-full", "data-issue-open"], Bo = ["inert"], Eo = ["id", "aria-label"], Lo = {
  key: 0,
  class: "kanban-copy-status",
  role: "status"
}, Fo = {
  key: 1,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, zo = {
  key: 2,
  class: "kanban-notice",
  role: "status"
}, Vo = {
  key: 3,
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
    const t = ft(() => import("./CreateIssue-XMVk9kcH.js")), a = ft(() => import("./FieldControl-DZ094oo2.js")), n = () => import("./IssueDrawer-fmi7eDro.js"), o = ft(n), i = ft(() => import("./NewBoardDialog-DBcghDX6.js")), c = ea(), u = Zt(), f = ta(), v = D(), s = H((g) => {
      const w = Cn(v.value ?? c.value.route, g);
      return w?.board === g?.board && w?.tab === g?.tab && w?.issue === g?.issue ? g : w;
    });
    oe(() => c.value.route, () => {
      v.value = void 0;
    }, { flush: "sync" });
    function $(g) {
      const w = Cn(g.path, s.value);
      w?.board && (w.board === s.value?.board || w.board === V.value?.board_id) && (v.value = g.path), f("navigate", g);
    }
    const I = ka((g) => Rn.request(g)), E = D(!1), G = D(!1), q = D(!1), A = D(), S = D(""), F = D(!1), re = D(!1), ne = D(), le = D(), ie = D(), be = D(), We = D(), fe = D(), Ee = H(() => {
      const g = fe.value?.openedItem;
      return g?.id === s.value?.issue ? g?.state : void 0;
    }), Me = D(), Se = se(), me = H(() => Se.value?.item === s.value?.issue ? Se.value?.plan : void 0);
    let qe;
    const ae = Ao(s, I, $, (g, w, B) => {
      const X = Ln(async (Le) => {
        if (Le.revalidate && (await w(), await Xe()), qe !== X || !ce.value) return;
        const $e = Math.max(
          Me.value ?? 0,
          Le.minSeq ?? 0,
          Le.revalidate ? ge.value?.as_of ?? 0 : 0
        ) || void 0;
        Le.revalidate && Me.value === $e && fe.value?.refresh($e), Me.value = $e, await We.value?.refresh({ ...Le, minSeq: $e });
      });
      qe = X;
      const de = Fn(g, X, B);
      return () => {
        de(), X.stop(), qe === X && (qe = void 0, Me.value = void 0, Se.value = void 0);
      };
    }), { boards: Ce, board: V, schema: ge, firstView: Ue, readView: Ke, sharedViews: y, sharedLoaded: T, sharedError: z, allowedTabs: d, loading: b, error: M, missing: O, hasMore: j, paging: N, pagingError: Y } = ae, ce = H(() => !!s.value && V.value?.board_id === s.value.board && !!ge.value), ye = H(() => y.value.find((g) => Pt(g) === s.value?.tab)), we = H(() => s.value && !d.value.includes(s.value.tab) && !(Jt(s.value.tab) && !T.value) ? s.value.tab : void 0), ue = H(() => s.value?.tab === "board" || s.value?.tab === "backlog" || !!ye.value), pe = D(), he = H(() => ce.value && (s.value?.issue || pe.value === V.value?.board_id) ? V.value?.board_id : void 0), ke = se(), Re = H(() => ke.value?.board === s.value?.board && ke.value?.item.id === s.value?.issue ? ke.value : void 0);
    let Ie, x;
    function k() {
      clearTimeout(x), x = void 0;
    }
    function L(g) {
      if (k(), s.value?.issue) return;
      const w = V.value?.board_id;
      n().catch(() => {
      }), x = setTimeout(() => W(g, w), 80);
    }
    ut(k), oe(() => s.value?.tab, k);
    function W(g, w = V.value?.board_id, B) {
      if (!w || w !== V.value?.board_id) return;
      const X = V.value.access.write;
      if (!B && Ie?.board === w && Ie.issue === g && Ie.writable === X && Ie.sequence === Me.value) return;
      const de = _a(I, w, g, X, Me.value, B), Le = { board: w, issue: g, writable: X, sequence: Me.value, result: de };
      Ie = Le, de.catch(() => {
        Ie === Le && (Ie = void 0);
      });
    }
    function Te(g, w, B, X) {
      const de = Ie;
      if (de?.board === g && de.issue === w && de.writable === B && de.sequence === X)
        return de.result;
    }
    function Pe(g, w) {
      k(), W(g, w), ae.openIssue(g, w);
    }
    function Je(g, w) {
      V.value && (ke.value = { board: V.value.board_id, item: g, assignee: w }), Pe(g.id);
    }
    oe([he, () => s.value?.issue], ([g, w]) => {
      g && w ? W(w, g) : (k(), ke.value = void 0);
    }, { flush: "sync" }), oe(() => V.value?.board_id, () => {
      Ie = void 0;
    }), oe(() => ce.value && V.value?.board_id, (g, w, B) => {
      if (!g) return;
      const X = ie.value?.ownerDocument.defaultView;
      if (!X?.requestIdleCallback) return;
      let de = 0, Le = !0;
      const $e = X.requestAnimationFrame(() => {
        de = X.requestIdleCallback(() => {
          n().then(() => {
            Le && (pe.value = g);
          }, () => {
          });
        }, { timeout: 600 });
      });
      B(() => {
        Le = !1, X.cancelAnimationFrame($e), X.cancelIdleCallback(de);
      });
    });
    const Ve = /* @__PURE__ */ new Map();
    oe(() => V.value?.board_id, () => Ve.clear()), Ta({
      board: H(() => V.value?.board_id),
      schema: ge,
      resolve(g) {
        const w = V.value?.board_id;
        if (!w) return Promise.reject(new Error("No board is open."));
        let B = Ve.get(g);
        return B || (B = I.boardRead(w, "get", { item: { key: g } }).then((X) => X.item.id), B.catch(() => Ve.delete(g)), Ve.set(g, B)), B;
      }
    });
    const je = H(() => V.value ? tn(ge.value?.extensions, V.value.access) : []), nt = H(() => Qn(ge.value, V.value?.access)), Ye = H(() => nt.value.find((g) => $t(g) === s.value?.tab)), tt = { board: "Board", backlog: "Backlog" }, pt = H(() => d.value.map((g) => ({
      value: g,
      label: tt[g] ?? y.value.find((w) => Pt(w) === g)?.title ?? nt.value.find((w) => $t(w) === g)?.title ?? g
    })));
    oe(s, () => {
      re.value = !1, S.value = "";
    }), oe(() => s.value?.issue, (g) => {
      g !== Se.value?.item && (Se.value = void 0);
    });
    let Ze;
    oe(() => s.value?.issue, (g, w) => {
      if (g && !w) {
        const B = ie.value?.getRootNode();
        let X = B instanceof ShadowRoot || B instanceof Document ? B.activeElement : void 0;
        if (X && ie.value?.contains(X)) {
          for (; X.shadowRoot?.activeElement; ) X = X.shadowRoot.activeElement;
          X instanceof HTMLElement && (Ze = X);
        }
      } else if (!g) {
        const B = Ze;
        Ze = void 0, Xe(() => {
          B?.isConnected && B.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), oe(() => V.value?.board_id, () => {
      q.value = !1, A.value = void 0;
    });
    let xe = !1;
    Tn(() => {
      xe && (qe ? Q(void 0, !0) : ae.refresh(!0)), xe = !0;
    });
    function Q(g, w = !1, B) {
      qe?.invalidate(g, w, B);
    }
    function l() {
      qe ? Q(void 0, !0) : ae.refresh(!0);
    }
    function h(g) {
      mt(g) && Q(void 0, !0);
    }
    function p({ detail: g, plan: w }) {
      Se.value = { item: g.item.id, plan: w }, Je(g.item);
    }
    function P(g) {
      const { id: w, key: B, type: X, state: de, version: Le } = g;
      return { id: w, key: B, type: X, state: de, version: Le, values: { title: xa(g) } };
    }
    function C(g, w, B) {
      Q(w, !1, B), W(g, V.value?.board_id, B), Pe(g);
    }
    function R() {
      A.value = V.value?.board_id, q.value = !0;
    }
    function U() {
      G.value = !0, E.value = !0;
    }
    async function ee(g) {
      const w = ae.links()?.[g];
      if (w)
        try {
          await navigator.clipboard.writeText(new URL(w, document.baseURI).href), S.value = g === "board" ? "Board link copied." : "Issue link copied.";
        } catch {
          S.value = "Could not copy the link.";
        }
    }
    return (g, w) => (m(), _("section", {
      ref_key: "surface",
      ref: ne,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": re.value,
      "data-issue-open": !!(fe.value && s.value?.issue)
    }, [
      K(qo, {
        boards: r(Ce),
        active: r(V),
        summary: We.value?.boardSummary,
        tab: s.value?.tab,
        tabs: pt.value,
        panel: r(u),
        "has-more": r(j),
        paging: r(N),
        "page-error": r(Y) ? r(rt)(r(Y)).message : void 0,
        "issue-open": !!s.value?.issue,
        compact: F.value,
        refreshing: r(b),
        onSelect: r(ae).select,
        onLoadMore: r(ae).loadMore,
        onCreate: U,
        onCopy: ee,
        onTab: r(ae).openTab,
        onDensity: w[1] || (w[1] = (B) => F.value = !F.value),
        onRefresh: l
      }, _n({ _: 2 }, [
        ce.value && ue.value ? {
          name: "filters",
          fn: Be(() => [
            te("div", {
              ref_key: "filterHost",
              ref: be,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "0"
        } : void 0,
        ce.value && r(V) && r(ge) && r(V).access.write ? {
          name: "create-issue",
          fn: Be(() => [
            K(r(Fe), {
              type: "button",
              label: "Create issue",
              onClick: R
            }, {
              icon: Be(({ class: B }) => [
                K(r(ze), {
                  icon: "tabler:plus",
                  class: et(B),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }),
            A.value === r(V).board_id ? (m(), Z(r(t), {
              visible: q.value,
              "onUpdate:visible": w[0] || (w[0] = (B) => q.value = B),
              key: r(V).board_id,
              board: r(V),
              schema: r(ge),
              work: r(I),
              onCreated: C,
              onDenied: h
            }, null, 8, ["visible", "board", "schema", "work"])) : J("", !0)
          ]),
          key: "1"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      te("div", {
        ref_key: "body",
        ref: le,
        class: "kanban-body"
      }, [
        te("div", {
          ref_key: "main",
          ref: ie,
          class: "kanban-main",
          inert: re.value || void 0
        }, [
          te("div", {
            id: r(u),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": s.value?.tab ?? "Board"
          }, [
            S.value && !s.value?.issue ? (m(), _("div", Lo, ve(S.value), 1)) : J("", !0),
            r(M) ? (m(), _("div", Fo, [
              K(r(ze), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              te("span", null, ve(r(rt)(r(M)).message), 1),
              K(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: w[2] || (w[2] = (B) => r(qe) ? l() : r(ae).refresh(!0))
              })
            ])) : J("", !0),
            s.value ? r(O) ? (m(), _("div", Vo, "This board is no longer available in Kanban.")) : !ce.value && r(b) ? (m(), _("div", jo, [
              K(zn, {
                variant: s.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: F.value
              }, null, 8, ["variant", "compact"])
            ])) : r(V) && !r(ge) && !r(M) ? (m(), _("div", No, [
              w[9] || (w[9] = lt(" Work has not finished setting up this board. ", -1)),
              K(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: w[3] || (w[3] = (B) => r(ae).refresh(!0))
              })
            ])) : !r(V) && !r(M) ? (m(), Z(Ut, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: U
            })) : ce.value && s.value && r(V) && r(ge) ? (m(), _(_e, { key: 7 }, [
              (m(), Z(Dt, { max: 3 }, [
                (m(), Z(r(uo), {
                  ref_key: "views",
                  ref: We,
                  key: r(V).board_id,
                  board: r(V),
                  schema: r(ge),
                  route: s.value,
                  work: r(I),
                  "first-view": r(Ue),
                  "read-view": r(Ke),
                  "shared-view": ye.value,
                  sequence: Me.value,
                  "field-control": r(a),
                  "use-principal-names": r(Ia),
                  invalidate: Q,
                  compact: F.value,
                  "filter-host": be.value,
                  "open-issue-state": Ee.value,
                  onOpenIssue: Je,
                  onMoveForm: p,
                  onPrefetchIssue: L,
                  onCancelPrefetch: k
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              s.value && r(Jt)(s.value.tab) && r(z) ? (m(), _("div", Wo, [
                te("span", null, ve(r(rt)(r(z)).message), 1),
                K(r(Fe), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: w[4] || (w[4] = (B) => r(ae).refresh(!0))
                })
              ])) : we.value ? (m(), _("div", Do, " This view is not enabled for this board. ")) : (m(), Z(Dt, {
                key: r(V).board_id,
                max: 2
              }, [
                Ye.value ? (m(), Z(Ea, {
                  key: Ye.value.id,
                  placement: Ye.value,
                  board: r(V),
                  sequence: Me.value,
                  onOpen: Pe,
                  onChanged: Q
                }, null, 8, ["placement", "board", "sequence"])) : J("", !0)
              ], 1024))
            ], 64)) : J("", !0) : (m(), _("div", zo, "This Kanban link is not valid."))
          ], 8, Eo)
        ], 8, Bo),
        s.value?.issue ? (m(), _("div", Uo, ve(S.value), 1)) : J("", !0),
        ce.value && s.value && r(V) && r(ge) ? (m(), _(_e, { key: 1 }, [
          he.value ? (m(), Z(r(o), {
            ref_key: "drawer",
            ref: fe,
            key: he.value,
            board: r(V),
            schema: r(ge),
            work: r(I),
            surface: le.value,
            "initial-issue": Te,
            issue: s.value.issue,
            "summary-item": Re.value?.item,
            "summary-assignee": Re.value?.assignee,
            sequence: Me.value,
            "planned-move": me.value,
            "full-page": re.value,
            "copy-status": S.value,
            onClose: r(ae).closeIssue,
            onOpen: Pe,
            onChanged: Q,
            onDenied: h,
            onCopy: w[5] || (w[5] = (B) => ee("issue")),
            onMoveFinished: w[6] || (w[6] = (B) => Se.value = void 0),
            onFullPage: w[7] || (w[7] = (B) => re.value = B)
          }, {
            extensions: Be(({ issue: B }) => [
              K(r(fo), {
                board: r(V).board_id,
                item: P(B),
                placements: je.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : J("", !0)
        ], 64)) : J("", !0)
      ], 512),
      K(yo),
      G.value ? (m(), Z(r(i), {
        key: 0,
        visible: E.value,
        "onUpdate:visible": w[8] || (w[8] = (B) => E.value = B),
        work: r(I),
        onCreated: r(ae).created
      }, null, 8, ["visible", "work", "onCreated"])) : J("", !0)
    ], 8, Oo));
  }
}), Ko = { rootComponent: Ho, plugins: [na] }, Ss = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: Ko
}, Symbol.toStringTag, { value: "Module" }));
export {
  Vn as A,
  _a as B,
  ps as C,
  bs as D,
  qt as E,
  ws as F,
  ya as G,
  ss as H,
  rt as I,
  Ga as J,
  ys as K,
  vi as L,
  Ss as M,
  Ge as W,
  ko as _,
  gs as a,
  xs as b,
  us as c,
  Ca as d,
  Ia as e,
  Sa as f,
  ci as g,
  hs as h,
  ls as i,
  $n as j,
  Sn as k,
  mt as l,
  Rt as m,
  Kt as n,
  vs as o,
  Ht as p,
  ks as q,
  cs as r,
  ds as s,
  xa as t,
  rs as u,
  fs as v,
  bt as w,
  ms as x,
  mi as y,
  zn as z
};
