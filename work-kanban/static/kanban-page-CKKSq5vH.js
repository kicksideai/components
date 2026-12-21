import { u as hn, a as Dn, b as Un, P as Hn } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as Ne, openBlock as v, createElementBlock as q, createElementVNode as ee, normalizeClass as Qe, createVNode as K, unref as r, toDisplayString as ce, renderSlot as At, createTextVNode as it, createCommentVNode as J, createBlock as X, createSlots as gn, withCtx as Be, shallowRef as se, ref as N, onScopeDispose as st, shallowReactive as Kn, watch as oe, inject as Jn, provide as Gn, resolveDynamicComponent as yn, Fragment as Ie, renderList as De, computed as H, onErrorCaptured as Yn, mergeProps as wn, h as Kt, nextTick as Xe, useId as Wt, onMounted as Xn, Teleport as Dt, normalizeStyle as ft, isMemoSame as Zn, withDirectives as ht, vShow as xt, withModifiers as pt, defineAsyncComponent as ut, onDeactivated as Qn, onActivated as ea, KeepAlive as Bt } from "vue";
import { api as kn, on as Jt, loadByTagName as xn } from "@wippy-fe/proxy";
import { Icon as Ve } from "@iconify/vue";
import Fe from "primevue/button";
import Ct from "primevue/select";
import lt from "primevue/skeleton";
import ta from "primevue/menu";
import na from "primevue/popover";
import aa from "primevue/tab";
import ia from "primevue/tablist";
import oa from "primevue/tabs";
const sa = ["role"], ra = { class: "kx-empty-title" }, la = {
  key: 0,
  class: "kx-empty-sub"
}, Ot = /* @__PURE__ */ Ne({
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
    return (t, a) => (v(), q("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      ee("div", {
        class: Qe(["kx-empty-ico", e.tone])
      }, [
        K(r(Ve), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      ee("div", ra, ce(e.title), 1),
      e.hint || t.$slots.hint ? (v(), q("p", la, [
        At(t.$slots, "hint", {}, () => [
          it(ce(e.hint), 1)
        ])
      ])) : J("", !0),
      e.cta ? (v(), X(r(Fe), {
        key: 1,
        label: e.cta,
        onClick: a[0] || (a[0] = (n) => t.$emit("cta"))
      }, gn({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Be(({ class: n }) => [
            K(r(Ve), {
              icon: e.ctaIcon,
              class: Qe(n),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : J("", !0)
    ], 8, sa));
  }
}), vt = "/api/v1/work", ua = "kickside.work.kanban:pack", ca = "kickside.work.kanban:board_app";
class Ye extends Error {
  constructor(t, a) {
    super(a === 403 ? "You do not have access to do that." : a === 404 ? "That board or issue is no longer available." : a ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again."), this.status = a, this.name = "WorkError", this.code = t?.code ?? t?.details?.code ?? t?.kind, this.retryable = t?.retryable ?? t?.details?.retryable ?? (a === void 0 || a >= 500);
  }
  code;
  retryable;
}
function dt(e) {
  return e instanceof Ye && [401, 403, 404].includes(e.status ?? 0);
}
function Ko(e, t, a, n) {
  const o = t.trim();
  return {
    title: e.trim(),
    pack: ua,
    version: a,
    starter: !1,
    idempotency_key: n,
    ...o ? { declaration: { key_prefix: o } } : {}
  };
}
function da(e) {
  async function t(n, o, i) {
    let l;
    try {
      l = await e(i === void 0 ? { method: n, url: o } : { method: n, url: o, data: i });
    } catch (b) {
      const m = b?.response;
      throw new Ye(m?.data, m?.status);
    }
    const u = l.data;
    if (u?.success !== !0 || u.data === void 0) throw new Ye(u, 200);
    return u.data;
  }
  function a(n, o, i = {}) {
    return t("post", `${vt}/boards/${encodeURIComponent(n)}/${o}`, i);
  }
  return {
    boards(n) {
      const o = `ui_app=${encodeURIComponent(ca)}&include_counts=false&limit=50`, i = n === void 0 ? "" : "&after=" + encodeURIComponent(n);
      return t("get", `${vt}/boards?${o}${i}`);
    },
    packs: () => t("get", `${vt}/packs`),
    createBoard: (n) => t("post", `${vt}/boards`, n),
    schema: (n) => a(n, "get_schema", { include_extensions: !0 }),
    boardRead: a,
    runView: (n, o) => t("post", `${vt}/views/${encodeURIComponent(n)}/run`, o)
  };
}
const Gt = {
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
function at(e) {
  const t = e instanceof Ye ? e.code : void 0, a = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
  return {
    message: (a && Object.hasOwn(Gt, a) ? Gt[a] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: a
  };
}
function St() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
function ct(e) {
  if (Array.isArray(e)) return e;
  if (e === void 0 || Object.keys(e).length === 0) return [];
  throw new Error("Work returned an invalid collection.");
}
function Jo(e, t, a) {
  const n = se([]), o = se(), i = se(), l = N(!1), u = N(!1), b = N(!1), m = St();
  let s = !1;
  function M() {
    m(), n.value = [], o.value = void 0, i.value = void 0, l.value = !1, u.value = !1, b.value = !1;
  }
  async function _(B = !1) {
    const Y = B ? o.value : void 0;
    if (B && (b.value || Y === void 0)) return;
    const P = m();
    s = B, b.value = !0, i.value = void 0;
    try {
      const I = await e(Y);
      if (!P()) return;
      const w = new Map((B ? n.value : []).map((D) => [t(D), D]));
      for (const D of ct(I.rows)) w.set(t(D), D);
      n.value = Array.from(w.values()), o.value = I.after, u.value = I.incomplete === !0, l.value = !0;
    } catch (I) {
      if (!P()) return;
      dt(I) && (n.value = [], o.value = void 0, l.value = !1, u.value = !1, a?.(I)), i.value = I;
    } finally {
      P() && (b.value = !1);
    }
  }
  return st(M), { rows: n, after: o, error: i, pending: b, loaded: l, incomplete: u, reset: M, load: _, retry: () => _(s) };
}
const Go = 20, Yo = ["description", "acceptance_criteria"], Sn = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function Xo(e) {
  return e.compiled;
}
function fa(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function Zo(e, t) {
  const a = e.processes.find((o) => o.id === e.item_types.find((i) => i.id === t.type)?.process), n = (o) => a?.states.find((i) => i.id === o)?.name ?? o.replaceAll("_", " ");
  return typeof t.state == "string" ? n(t.state) : Object.values(t.state).map(n).join(", ");
}
function va(e, t, a = []) {
  const n = new Map(e.fields.map((i) => [i.code, i])), o = /* @__PURE__ */ new Set([...a, ...Sn, ...t?.fields ?? []]);
  return Array.from(o).flatMap((i) => {
    const l = n.get(i);
    return l && t?.fields.includes(i) ? [l] : [];
  });
}
function Qo(e, t) {
  const a = e.item_types.find((i) => i.id === t.type), o = e.processes.find((i) => i.id === a?.process)?.states.find((i) => i.id === t.state)?.require;
  return va(e, a, o).filter((i) => Object.hasOwn(t.value_states, i.code));
}
function es(e) {
  return Sn.includes(e.code);
}
function Et(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function ts(e, t, a, n) {
  const o = t.access.write && ct(t.transitions).find((m) => m.id === a && m.region === n);
  if (!o) return;
  const i = e.item_types.find((m) => m.id === t.item.type), u = e.processes.find((m) => m.id === i?.process)?.states.find((m) => m.id === o.to), b = new Set([...ct(o.require), ...u?.require ?? []].filter((m) => !Et(t.item.values[m])));
  return e.fields.filter((m) => b.has(m.code) && t.field_edit?.[m.code] !== "field_denied" && (t.field_edit?.[m.code] === "editable" || m.transition_only));
}
function ba(e, t) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const a = e.when;
  if (a?.rel === "blocks" && a.dir === "inward" && a.where?.field === "category" && a.where.op === "nin" && a.where.value?.length === 2 && a.where.value.includes("completed") && a.where.value.includes("canceled")) {
    if (a.q === "some") return "Link an open blocker to use this transition.";
    if (a.q === "none") return "Resolve or remove open blockers before using this transition.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function ns(e, t) {
  if (!t.access.write) return [];
  const { type: a, state: n } = t.item, o = e.processes.find((s) => s.id === e.item_types.find((M) => M.id === a)?.process), i = ct(o?.transitions), l = ct(t.transitions).filter((s) => !i.some((M) => M.id === s.id && M.preparer)), u = l.map((s) => ({ edge: s }));
  if (!o) return u;
  const b = new Set(o.states.flatMap(({ run: s }) => [s?.on_pass, s?.on_fail, s?.on_cancel, s?.on_exhausted])), m = typeof n == "string" ? [[void 0, n]] : Object.entries(n);
  for (const [s, M] of m) {
    const _ = o.states.find((B) => B.id === M)?.kind;
    for (const B of i)
      B.preparer || B.people === !1 || B.people !== !0 && (B.auto || b.has(B.id)) || !B.any && !ct(B.from).includes(M) || l.some((P) => P.id === B.id && P.region === s) || u.push({ edge: { ...B, region: s }, reason: ba(B, _) });
  }
  return u;
}
function as(e, t, a) {
  const n = {}, o = [];
  for (const i of a) {
    const l = t[i];
    JSON.stringify(l) !== JSON.stringify(e[i]) && (Et(l) ? n[i] = l : Et(e[i]) && o.push(i));
  }
  return { ...Object.keys(n).length ? { values: n } : {}, ...o.length ? { clear: o } : {} };
}
function is(e, t, a) {
  return a.filter((n) => !n.kind.startsWith("comment") && !(n.field && n.seq === t.created_seq)).map((n) => ({ entry: n, field: n.field ? e.fields.find((o) => o.code === n.field) : void 0 }));
}
class Mn extends Ye {
  constructor(t, a) {
    super({ code: t?.code ?? a, retryable: !1 }, 200), this.finding = t;
  }
}
function ma(e) {
  const t = e.outcomes.find((a) => a.rolled_back || !["applied", "unchanged"].includes(a.status));
  if (t || !e.applied && !e.outcomes.length) {
    const a = e.outcomes.find((n) => n.findings?.length && !n.rolled_back) ?? t;
    throw new Mn(a?.findings?.[0], a?.status);
  }
  return e;
}
const Yt = {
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
function os(e, t) {
  const a = at(e), n = a.code, o = e instanceof Mn && t?.fields.find((l) => l.code === e.finding?.field), i = n && Object.hasOwn(Yt, n) ? Yt[n] : a.message;
  return { code: n, message: o ? `${o.title}. ${i}` : i };
}
class ss {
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
function pa(e) {
  if (e && typeof e == "object" && "kind" in e && "id" in e) return e;
}
function Xt(e) {
  const t = typeof e == "string" ? { kind: "user", id: e } : pa(e);
  if (t?.id && (t.kind === "user" || t.kind === "group")) return { type: t.kind, id: t.id };
}
function ha(e) {
  const t = Kn(/* @__PURE__ */ new Map()), a = (o) => o.type + ":" + o.id, n = /* @__PURE__ */ new Set();
  return oe(e, async (o) => {
    const i = /* @__PURE__ */ new Map();
    for (const u of o.flatMap((b) => Array.isArray(b) ? b : [b])) {
      const b = Xt(u);
      b && !t.has(a(b)) && !n.has(a(b)) && i.set(a(b), b);
    }
    const l = Array.from(i.keys());
    for (const u of l) n.add(u);
    for (let u = 0; u < l.length; u += 50) {
      const b = l.slice(u, u + 50);
      try {
        const { data: m } = await kn.post("/api/v1/principals/resolve", { refs: b.map((s) => i.get(s)) });
        if (!m?.success || !Array.isArray(m.principals)) continue;
        for (const s of m.principals)
          b.includes(a(s)) && s.label && s.label !== s.id && t.set(a(s), s.label);
      } catch {
      } finally {
        for (const m of b) n.delete(m);
      }
    }
  }, { immediate: !0 }), (o) => {
    const i = Xt(o);
    return i ? t.get(a(i)) : void 0;
  };
}
const $n = Symbol("kanban-markdown");
function ga(e) {
  Gn($n, e);
}
function rs() {
  const e = Jn($n);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function ya(e, t, a, n = !1, o, i) {
  return e.boardRead(t, "get", {
    item: { id: a },
    ...n ? { include: ["transitions"] } : {},
    ...o === void 0 ? {} : { min_seq: o },
    ...i ? { token: i } : {}
  });
}
async function ls(e, t, a) {
  return wa(await e.boardRead(t, "query", a));
}
function wa(e) {
  if (e.reindexing || e.incomplete) throw new Ye({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function us(e, t, a) {
  return e.boardRead(t, "apply", { ...a, mode: "atomic" }).then(ma);
}
function Cn(e) {
  let t, a, n = !1, o = !1, i = !1, l = !1, u = -1 / 0, b;
  function m() {
    l || i || !o || b !== void 0 || (b = setTimeout(async () => {
      b = void 0, o = !1, i = !0, u = Date.now();
      const _ = { minSeq: t, revalidate: n, ...a ? { token: a.value } : {} };
      a = void 0, n = !1;
      try {
        await e(_);
      } finally {
        i = !1, m();
      }
    }, Math.max(0, 1e3 - (Date.now() - u))));
  }
  function s(_, B = !1, Y) {
    _ !== void 0 && (!Number.isSafeInteger(_) || _ < 0) || !B && !Y && _ !== void 0 && t !== void 0 && _ <= t || (Y && (_ ?? 0) >= (a?.seq ?? 0) && (a = { value: Y, seq: _ ?? 0 }), n ||= B, _ !== void 0 && (t = Math.max(t ?? 0, _)), o = !0, m());
  }
  function M() {
    l = !0, clearTimeout(b);
  }
  return { invalidate: s, stop: M };
}
function bt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function ka(e, t) {
  return e;
}
function xa(e, t, a) {
  if (t !== void 0 && !t) return null;
  const n = bt(e) ? e : {}, o = [
    n,
    bt(n.data) ? n.data : null,
    bt(n.payload) ? n.payload : null,
    bt(n.detail) ? n.detail : null
  ].filter(Boolean);
  for (const i of o) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const l = String(i.component_id || ""), u = String(n.topic || i.topic || "");
    if (t === void 0) {
      if (!l && (!u.startsWith("component.") || u === "component.")) continue;
    } else if (l && l !== t || !l && u !== `component.${t}`) continue;
    const b = l || t || u.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: b, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: b } : {
      event: "component.meta.changed",
      component_id: b,
      meta: ka(bt(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function Sa(e, t) {
  const a = xa(e, t);
  return a && a.event !== "component.meta.changed" ? a : null;
}
function In(e, t, a) {
  const n = () => t.invalidate(void 0, !0), o = Jt("component." + e, (l) => {
    Sa(l, e) ? a() : n();
  }), i = Jt("@reconnect", n);
  return () => {
    o(), i();
  };
}
const Ma = {
  key: 1,
  class: "kanban-plugin-state",
  role: "status"
}, $a = {
  key: 2,
  class: "kanban-plugin-state",
  role: "status"
}, Ca = /* @__PURE__ */ Ne({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = N(), i = N(!1), l = N(!1);
    oe(() => a.placement.tag, async (m, s, M) => {
      let _ = !0;
      if (M(() => {
        _ = !1;
      }), o.value = void 0, l.value = !1, i.value = !!m, !!m)
        try {
          await xn(m), _ && (o.value = m);
        } catch {
          _ && (l.value = !0);
        } finally {
          _ && (i.value = !1);
        }
    }, { immediate: !0 });
    function u(m) {
      typeof m.detail?.itemId == "string" && m.detail.itemId && n("open", m.detail.itemId);
    }
    function b(m) {
      const s = m.detail?.seq;
      n("changed", typeof s == "number" && Number.isSafeInteger(s) && s >= 0 ? s : void 0);
    }
    return (m, s) => o.value && !l.value ? (v(), X(yn(o.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: u,
      onBoardChanged: b,
      onError: s[0] || (s[0] = (M) => l.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : i.value ? (v(), q("p", Ma, "Loading " + ce(e.placement.title) + "…", 1)) : (v(), q("p", $a, ce(e.placement.title) + " is temporarily unavailable.", 1));
  }
}), Ia = ["data-variant"], _a = { class: "kanban-visually-hidden" }, Ta = {
  key: 0,
  class: "kanban-skeleton-board",
  "aria-hidden": "true"
}, qa = { class: "kanban-column-head" }, Pa = { class: "kanban-skeleton-cards" }, Ra = {
  key: 1,
  class: "kanban-skeleton-issue",
  "aria-hidden": "true"
}, Aa = {
  key: 2,
  class: "kanban-skeleton-rows",
  "aria-hidden": "true"
}, _n = /* @__PURE__ */ Ne({
  __name: "KanbanSkeleton",
  props: {
    variant: {},
    label: {},
    compact: { type: Boolean },
    rows: { default: 5 }
  },
  setup(e) {
    return (t, a) => (v(), q("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      ee("span", _a, ce(e.label), 1),
      e.variant === "board" ? (v(), q("div", Ta, [
        (v(), q(Ie, null, De(5, (n) => ee("div", {
          key: n,
          class: "kanban-skeleton-lane"
        }, [
          ee("div", qa, [
            K(r(lt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          ee("div", Pa, [
            (v(), q(Ie, null, De(4, (o) => K(r(lt), {
              key: o,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (v(), q("div", Ra, [
        K(r(lt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (v(), q(Ie, null, De(6, (n) => K(r(lt), {
          key: n,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        K(r(lt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (v(), q("div", Aa, [
        (v(!0), q(Ie, null, De(e.rows, (n) => (v(), X(r(lt), {
          key: n,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, Ia));
  }
});
function It(e) {
  return Array.isArray(e) ? e : [];
}
function Ba(e) {
  const a = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((n) => n && "field" in n && n.field === "type");
  if (a && "value" in a) {
    if (a.op === "in" && Array.isArray(a.value)) return new Set(a.value);
    if (a.op === "eq") return /* @__PURE__ */ new Set([a.value]);
  }
}
function Zt(e, t) {
  const a = Ba(t), n = It(e.compiled.item_types).filter((s) => a ? a.has(s.id) : !s.plugin), o = new Set(n.map((s) => s.process)), i = It(e.compiled.processes), l = /* @__PURE__ */ new Set(), u = i.filter((s) => o.has(s.id)).flatMap((s) => s.states).filter((s) => !l.has(s.id) && !!l.add(s.id)), b = It(e.compiled.fields), m = b.find((s) => s.code === "priority");
  return {
    itemTypes: n,
    statuses: u,
    fields: b,
    definitions: i,
    typeLabels: Object.fromEntries(n.map((s) => [s.id, s.title])),
    statusLabels: Object.fromEntries(u.map((s) => [s.id, s.name || s.id])),
    priorityLabels: Object.fromEntries((m?.options ?? []).map((s) => [s.id, s.label ?? s.id]))
  };
}
function Oa(e) {
  return ["key", "number"].includes(e.index) && e.access?.read === void 0;
}
function Tn(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" || e?.category === "done" || e?.id === "done" ? "success" : e?.category === "started" ? "info" : "secondary";
}
function Lt(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const { kind: t, id: a } = e;
  if ((t === "user" || t === "group") && typeof a == "string") return { kind: t, id: a };
}
const _t = /* @__PURE__ */ new Map();
function Ea(e) {
  let t = _t.get(e);
  return t || (t = xn(e).catch((a) => {
    throw _t.delete(e), a;
  }), _t.set(e, t)), t;
}
const Mt = /* @__PURE__ */ Ne({
  __name: "ExtensionElement",
  props: {
    placement: {},
    input: {}
  },
  emits: ["filter"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = N(), i = N(!1), l = H(() => Object.fromEntries(Object.entries(a.input).map(([u, b]) => [
      "^" + u,
      b != null && typeof b == "object" ? JSON.stringify(b) : b
    ])));
    return oe(() => a.placement.tag, async (u, b, m) => {
      let s = !0;
      if (m(() => {
        s = !1;
      }), o.value = void 0, i.value = !1, !!u)
        try {
          await Ea(u), s && (o.value = u);
        } catch {
          s && (i.value = !0);
        }
    }, { immediate: !0 }), Yn(() => (i.value = !0, !1)), (u, b) => o.value && !i.value ? (v(), X(yn(o.value), wn({ key: 0 }, l.value, {
      onWorkFilter: b[0] || (b[0] = (m) => n("filter", m.detail))
    }), null, 16)) : J("", !0);
  }
}), La = [{ field: "rank" }], gt = 20, qn = 10, Pn = 25;
function Ut(...e) {
  const t = e.flatMap((a) => a ? "and" in a ? a.and : [a] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function Qt(e, t) {
  const { where: a, scopes: n, order: o } = e.view, i = Ut(a, ...t.map((u) => u.where)), l = [...n ?? [], ...t.flatMap((u) => u.scope ? [u.scope] : [])];
  return {
    ...i ? { where: i } : {},
    ...l.length ? { scopes: l } : {},
    order: o ?? La
  };
}
function en(e, t, a, n) {
  return JSON.stringify([e, t, a.view_id, a.view, n]);
}
function tn(e, t, a, n = gt) {
  return {
    ...e,
    where: Ut(e.where, { field: "state", op: "eq", value: t.state }, t.lane),
    after: t.after,
    min_seq: a,
    limit: n
  };
}
const Fa = /* @__PURE__ */ new Set(["kanban_list", "kanban_table"]), Rn = "view-";
function $t(e) {
  const t = Rn + e.view_id;
  return /^[a-z][a-z0-9_-]*$/.test(t) ? t : void 0;
}
function Ft(e) {
  return e.startsWith(Rn);
}
function Vt(e, t) {
  const a = /* @__PURE__ */ new Map(), n = [];
  let o, i = !1, l;
  async function u() {
    const s = await e.boardRead(t, "list_views", { limit: 50, after: o });
    for (const M of Array.isArray(s.views) ? s.views : []) {
      if (!("view" in M)) continue;
      const _ = M.view?.type;
      (_ === "kanban_board" || _ === "kanban_backlog") && !a.has(_) && a.set(_, M), Fa.has(_) && !M.view.boards && $t(M) && n.push(M);
    }
    o = s.after, i = !o;
  }
  async function b() {
    l ??= u().finally(() => {
      l = void 0;
    }), await l;
  }
  async function m(s) {
    for (; !a.has(s) && !i; ) await b();
    const M = a.get(s);
    if (M) {
      if (M.view.boards || s === "kanban_board" && M.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return M;
    }
    throw new Error(s === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
  }
  return Object.assign(m, {
    async shared() {
      for (; !i; ) await b();
      return [...n];
    }
  });
}
function An(e) {
  return e === "board" ? "kanban_board" : "kanban_backlog";
}
function Va(e, t, a) {
  if (!(t === "backlog" && a.view.group_by))
    return e.runView(a.view_id, { limit: t === "board" ? qn : Pn });
}
function kt(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function za(e, t, a, n) {
  return e.boardRead(t, "get", { item: { id: a }, include: n });
}
function zt(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const ja = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, Bn = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, Na = ["card_badge", "drawer_panel", "board_panel", "filter"], Wa = ["read", "write", "delete", "admin"], Da = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function tt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ze(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function Ua(e) {
  return !tt(e) || !Ze(e.id) || !Bn.test(e.id) || !Ze(e.title) || !Ze(e.plugin) || !Ze(e.slot) || !Na.includes(e.slot) || !Ze(e.access) || !Wa.includes(e.access) || !Number.isSafeInteger(e.order) || !Ze(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!Ze(e.tag) || !ja.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function Ht(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const a = e.filter(Ua).sort((i, l) => i.order - l.order || (i.id < l.id ? -1 : i.id === l.id ? 0 : 1)), n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  return a.filter((i) => {
    const l = i.slot === "board_panel" ? i.target : i.id, u = n.get(i.slot) ?? 0;
    return !t[i.access] || o.has(l) || u >= 16 ? !1 : (o.add(l), n.set(i.slot, u + 1), !0);
  });
}
function On(e, t) {
  const a = e.filter((n) => n.slot === "card_badge" && En(n, t));
  return { visible: a.slice(0, 2), overflow: a.slice(2) };
}
function En(e, t) {
  return e.target === "item" || e.target === "item:" + t;
}
function Ha(e, t) {
  return {
    panels: e.filter((a) => a.slot === "drawer_panel" && En(a, t)),
    badges: On(e, t).overflow
  };
}
function Ln(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: zt(e) };
}
function yt(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((a) => yt(a, t + 1)) : tt(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([a, n]) => /^[a-zA-Z][\w]*$/.test(a) && yt(n, t + 1));
}
function Ka(e, t) {
  if (e.slot !== "filter" || !tt(t)) return;
  const a = e.target.indexOf(":"), n = e.target.slice(0, a), o = e.target.slice(a + 1);
  if (n === "scope")
    return t.id !== o || !tt(t.where) || !yt(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(tt) ? void 0 : { scope: { id: o, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !Ze(t.field) || !Bn.test(t.field) || !Ze(t.op) || !Da.has(t.op))) {
    if (n === "field" && t.field === o && yt(t.value))
      return { where: { field: o, op: t.op, value: t.value } };
    if (n === "operand" && tt(t.value) && Object.keys(t.value).length === 1) {
      const i = t.value.$operand;
      return !tt(i) || i.id !== o || !yt(i) ? void 0 : { where: { field: t.field, op: t.op, value: { $operand: i } } };
    }
  }
}
const Fn = {
  epic: "tabler:bolt",
  story: "tabler:bookmark",
  task: "tabler:square-check",
  bug: "tabler:bug",
  sub_task: "tabler:subtask"
}, jt = {
  highest: "tabler:chevrons-up",
  high: "tabler:chevron-up",
  medium: "tabler:equal",
  low: "tabler:chevron-down",
  lowest: "tabler:chevrons-down"
};
function Ja(e) {
  return Fn[e] ?? "tabler:point";
}
const nn = ["blue", "violet", "amber", "success", "info"];
function an(e) {
  let t = 0;
  for (const a of e) t = Math.imul(t, 31) + a.charCodeAt(0) | 0;
  return nn[Math.abs(t) % nn.length];
}
function Ga(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const Ya = [
  .../* @__PURE__ */ new Set([
    ...Object.values(Fn),
    ...Object.values(jt),
    "tabler:point",
    "tabler:flag",
    "tabler:user",
    "tabler:grip-vertical"
  ])
];
function Vn(e) {
  return "kanban-glyph-" + e.replace(/[^a-z0-9]+/gi, "-");
}
const ot = ({ name: e }) => Kt(
  "svg",
  { class: "kanban-glyph", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
  [Kt("use", { href: "#" + Vn(e) })]
);
ot.props = ["name"];
const Xa = {
  key: 0,
  class: "kanban-person"
}, Za = ["title", "aria-label"], Qa = /* @__PURE__ */ Ne({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, a = H(() => t.name || "Assigned"), n = H(() => Ga(t.name));
    return (o, i) => e.text ? (v(), q("span", Xa, [
      ee("span", {
        class: Qe(["kanban-assignee", "kanban-tone-" + r(an)(e.id)]),
        "aria-hidden": "true"
      }, [
        n.value ? (v(), q(Ie, { key: 0 }, [
          it(ce(n.value), 1)
        ], 64)) : (v(), X(r(ot), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      ee("span", null, ce(a.value), 1)
    ])) : (v(), q("span", {
      key: 1,
      class: Qe(["kanban-assignee", "kanban-tone-" + r(an)(e.id)]),
      title: a.value,
      role: "img",
      "aria-label": a.value
    }, [
      n.value ? (v(), q(Ie, { key: 0 }, [
        it(ce(n.value), 1)
      ], 64)) : (v(), X(r(ot), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, Za));
  }
}), ei = {
  key: 0,
  class: "kanban-priority-label"
}, ti = ["data-priority"], ni = ["data-priority", "aria-label", "title"], ai = /* @__PURE__ */ Ne({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, a) => e.text ? (v(), q("span", ei, [
      ee("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        K(r(ot), {
          name: r(jt)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, ti),
      it(" " + ce(e.label ?? e.priority), 1)
    ])) : (v(), q("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      K(r(ot), {
        name: r(jt)[e.priority] ?? "tabler:flag"
      }, null, 8, ["name"])
    ], 8, ni));
  }
}), ii = ["data-type", "aria-label", "title"], oi = /* @__PURE__ */ Ne({
  __name: "IssueType",
  props: {
    type: {},
    label: {}
  },
  setup(e) {
    return (t, a) => (v(), q("span", {
      class: "kanban-card-type",
      role: "img",
      "data-type": e.type,
      "aria-label": e.label ?? e.type,
      title: e.label ?? e.type
    }, [
      K(r(ot), {
        name: r(Ja)(e.type)
      }, null, 8, ["name"])
    ], 8, ii));
  }
}), si = ["data-key", "data-card-id", "data-compact", "aria-busy"], ri = ["tabindex", "aria-label", "title"], li = { dir: "auto" }, ui = { class: "kanban-card-meta" }, ci = { class: "kanban-card-key" }, di = {
  key: 1,
  class: "kanban-card-badges"
}, fi = ["title"], vi = ["title"], bi = { key: 0 }, mi = ["title", "aria-label"], pi = ["tabindex", "aria-label", "aria-describedby", "disabled"], on = /* @__PURE__ */ Ne({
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
    const a = e, n = t, o = H(() => zt(a.item)), i = H(() => On(a.placements, a.item.type).visible), l = H(() => typeof a.item.values.priority == "string" ? a.item.values.priority : void 0), u = H(() => Lt(a.item.values.assignee)), b = H(() => {
      const m = a.item.values.labels;
      return Array.isArray(m) ? m.filter((s) => typeof s == "string") : [];
    });
    return (m, s) => (v(), q("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: s[6] || (s[6] = (M) => n("prefetch")),
      onPointerleave: s[7] || (s[7] = (M) => n("cancelPrefetch"))
    }, [
      ee("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + o.value,
        title: o.value,
        onFocus: s[0] || (s[0] = (M) => {
          n("focus"), n("prefetch");
        }),
        onBlur: s[1] || (s[1] = (M) => n("cancelPrefetch")),
        onClick: s[2] || (s[2] = (M) => n("open"))
      }, [
        ee("span", li, ce(o.value), 1)
      ], 40, ri),
      ee("div", ui, [
        K(oi, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        ee("span", ci, ce(e.item.key), 1),
        l.value ? (v(), X(ai, {
          key: 0,
          priority: l.value,
          label: e.context.priorityLabels[l.value]
        }, null, 8, ["priority", "label"])) : J("", !0),
        i.value.length || b.value.length || e.parent ? (v(), q("div", di, [
          e.parent ? (v(), q("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(zt)(e.parent)
          }, [
            ee("span", null, ce(e.parent.key), 1)
          ], 8, fi)) : b.value.length ? (v(), q("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + b.value.join(", ")
          }, [
            ee("span", null, ce(b.value[0]), 1),
            b.value.length > 1 ? (v(), q("b", bi, "+" + ce(b.value.length - 1), 1)) : J("", !0)
          ], 8, vi)) : J("", !0),
          (v(!0), q(Ie, null, De(i.value, (M) => (v(), X(Mt, {
            key: M.id,
            placement: M,
            input: { item: r(Ln)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : J("", !0),
        typeof e.item.values.story_points == "number" ? (v(), q("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, ce(e.item.values.story_points), 9, mi)) : J("", !0),
        u.value ? (v(), X(Qa, {
          key: 3,
          id: u.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : J("", !0)
      ]),
      e.writable ? (v(), q("button", {
        key: 0,
        type: "button",
        class: "kx-iconbtn kx-focus-outline kanban-card-menu",
        tabindex: e.tabIndex,
        "aria-label": "Move " + e.item.key,
        "aria-describedby": e.moveHelp,
        "aria-haspopup": "menu",
        disabled: e.pending,
        title: "Drag to move, or click for move options",
        onPointerdown: s[3] || (s[3] = (M) => n("pointer", M)),
        onKeydown: s[4] || (s[4] = (M) => n("pickup", M)),
        onClick: s[5] || (s[5] = (M) => n("menu", M))
      }, [
        K(r(ot), { name: "tabler:grip-vertical" })
      ], 40, pi)) : J("", !0)
    ], 40, si));
  }
}), zn = 8, hi = 18;
function jn(e, t, a, n, o, i) {
  const l = Math.max(0, Math.floor(e / a) - 1), u = Math.min(n, l + o, Math.ceil((e + t) / a) + 1);
  return Array.from({ length: Math.max(0, u - l) }, (m, s) => s + l);
}
function gi(e, t, a, n, o) {
  return jn(e, t, a, n, zn);
}
function yi(e, t, a, n, o) {
  return jn(e, t, a, n, hi);
}
function wi(e, t, a, n, o, i = "after") {
  if (e === o) return;
  const l = n.filter((M) => M !== e), u = o === void 0 ? -1 : l.indexOf(o);
  if (o !== void 0 && u < 0) return;
  const b = u < 0 ? l.length : u + (i === "after" ? 1 : 0), m = l[b], s = l[b - 1];
  if (!(t === a && (n.indexOf(e) === b || !m && !s)))
    return { item: e, source: t, target: a, ...s ? { after: s } : {}, ...m ? { before: m } : {} };
}
const et = (e, t, a) => Math.max(t, Math.min(a, e)), mt = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", Tt = (e) => ({ x: e.clientX, y: e.clientY });
function sn(e, t, a) {
  const n = Math.min(48, (a - t) / 3);
  return e < t + n ? -Math.round(18 * et((t + n - e) / n, 0, 1)) : e > a - n ? Math.round(18 * et((e - a + n) / n, 0, 1)) : 0;
}
function ki(e) {
  const t = se(), a = N(), n = se(), o = se(), i = N(!1), l = N(""), u = N(!1);
  let b, m = 0, s, M, _, B, Y = !1;
  const P = (c) => e.columns().find((d) => d.id === c), I = (c) => e.columns().findIndex((d) => d.id === c), w = (c) => e.columnElement(I(c))?.querySelector(".kanban-column-body");
  function D(c) {
    _ = c, a.value ? a.value.style.transform = mt(c) : o.value && (o.value = { ...o.value, transform: mt(c) });
  }
  function G(c) {
    _ = { x: c.left, y: c.top }, o.value = { width: c.width + "px", height: c.height + "px", transform: mt(_) };
  }
  function Q(c) {
    const d = t.value;
    !d || d.target.column === c.column && d.target.row === c.row || (t.value = { ...d, target: c }, d.target.column !== c.column && e.hold([.../* @__PURE__ */ new Set([d.source.column, c.column])]), l.value = P(c.column)?.title + ", position " + (c.row + 1) + ".");
  }
  function we(c, d, g, T) {
    t.value = { item: c, source: d, target: d, keyboard: T }, n.value = c, G(g), e.hold([d.column]), l.value = "Picked up " + c.key + ". " + P(d.column)?.title + ", position " + (d.row + 1) + ".", T && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function re(c, d, g) {
    if (c.button !== 0 || !c.isPrimary || b || t.value || u.value || !e.canMove(g.id)) return;
    const T = c.currentTarget.closest("[data-card-id]");
    if (!T) return;
    const L = Tt(c);
    b = {
      id: c.pointerId,
      source: d,
      item: g,
      rect: T.getBoundingClientRect(),
      start: L,
      point: L,
      overBoard: !0,
      rtl: getComputedStyle(T).direction === "rtl"
    };
  }
  function ie(c) {
    const d = b;
    if (!(!d || c.pointerId !== d.id)) {
      if (d.point = Tt(c), !t.value) {
        if (Math.hypot(d.point.x - d.start.x, d.point.y - d.start.y) < 5) return;
        e.viewport.value?.setPointerCapture(d.id), we(d.item, d.source, d.rect, !1);
      }
      m || (m = requestAnimationFrame(pe));
    }
  }
  function ze(c, d) {
    const g = e.viewport.value;
    if (!g) return;
    const { x: T, y: L } = c.point, F = g.getBoundingClientRect();
    if (c.overBoard = T >= F.left && T <= F.right && L >= F.top && L <= F.bottom, !c.overBoard) return;
    const te = g.scrollLeft, de = c.rtl ? F.right - T - te : T - F.left + te, Te = et(Math.floor(de / e.columnStride()), 0, e.columns().length - 1), Ce = e.columns()[Te], fe = e.columnElement(Te)?.querySelector(".kanban-column-body");
    if (!Ce || !fe) return;
    const Re = fe.getBoundingClientRect(), he = fe.scrollTop, le = e.rowStride(), Ee = Ce.items.length - +(Ce.id === d.source.column);
    let me = L - Re.top - e.rowGap() + he;
    const y = d.target.column === Ce.id ? d.target.row : void 0;
    y !== void 0 && me >= y * le && (me = Math.max(y * le, me - le)), Q({ column: Ce.id, row: et(Math.floor(me / le + 0.5), 0, Ee) });
    const h = sn(T, F.left, F.right), A = sn(L, Re.top, F.bottom), z = h ? g.scrollWidth - g.clientWidth : 0, Me = h ? et(te + h, c.rtl ? -z : 0, c.rtl ? 0 : z) : te, qe = A ? et(he + A, 0, fe.scrollHeight - fe.clientHeight) : he;
    return { viewport: g, scroll: fe, oldX: te, oldY: he, nextX: Me, nextY: qe };
  }
  function pe() {
    m = 0;
    const c = b, d = t.value;
    if (!c || !d) return;
    const g = ze(c, d);
    if (Oe(c), !g) return;
    const { oldX: T, oldY: L, nextX: F, nextY: te } = g;
    T !== F && (g.viewport.scrollLeft = F), L !== te && (g.scroll.scrollTop = te), (T !== F || L !== te) && (m = requestAnimationFrame(pe));
  }
  function Oe(c) {
    D({
      x: c.rect.left + c.point.x - c.start.x,
      y: c.rect.top + c.point.y - c.start.y
    });
  }
  function ke() {
    b && e.viewport.value?.hasPointerCapture(b.id) && e.viewport.value.releasePointerCapture(b.id), b = void 0, cancelAnimationFrame(m), m = 0;
  }
  function xe(c) {
    const d = b;
    if (!d || c.pointerId !== d.id) return;
    const g = t.value;
    g && c.type === "pointerup" && (d.point = Tt(c), ze(d, g), Oe(d)), ke(), g && (c.type === "pointerup" && d.overBoard ? Ue() : W());
  }
  function Se(c) {
    const d = w(c.column);
    if (!d) return;
    const g = d.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!g) return;
    const T = g.top + c.row * e.rowStride(), L = d.getBoundingClientRect(), F = e.viewport.value?.getBoundingClientRect();
    if (!(!F || T + e.rowStride() < L.top || T > L.bottom || g.right < F.left || g.left > F.right))
      return { x: g.left, y: T };
  }
  async function _e(c) {
    const d = a.value;
    if (!d || s?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const g = c ? { transform: mt(c) } : { opacity: 0 };
    M?.cancel(), M = d.animate([{ transform: mt(_) }, g], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await M.finished.catch(() => {
    }), c && D(c), M?.cancel();
  }
  function ae(c, d, g) {
    const L = g.items.filter((F) => F.id !== c.item.id)[c.target.row];
    return wi(
      c.item.id,
      d.state,
      g.state,
      g.items.map((F) => F.id),
      L?.id,
      L ? "before" : "after"
    );
  }
  function $e() {
    o.value = void 0, n.value = void 0, i.value = !1;
  }
  async function W(c = !0) {
    const d = t.value;
    if (!d || u.value) return;
    ke(), u.value = !0, t.value = void 0, e.hold([]), await Xe(), await _e(Se(d.source)), $e(), l.value = "Move cancelled.", u.value = !1;
    const g = P(d.source.column);
    c && d.keyboard && g && await e.focus(d.item.id, g.state);
  }
  function be() {
    const c = t.value;
    if (!B || !c) return;
    const d = P(c.source.column), g = P(c.target.column);
    (!d || !g || (B.sequence === void 0 ? d !== B.source && g !== B.target : (d.asOf ?? -1) >= B.sequence && (g.asOf ?? -1) >= B.sequence)) && (t.value = void 0, B = void 0, u.value = !1);
  }
  oe(e.columns, be);
  async function Ue() {
    const c = t.value;
    if (!c || u.value) return;
    const d = P(c.source.column), g = P(c.target.column), T = d && g && ae(c, d, g);
    if (!d || !g || !T || !e.canMove(c.item.id)) {
      await W();
      return;
    }
    u.value = !0;
    const L = Se(c.target);
    t.value = { ...c, placed: !0 }, e.hold([]);
    const F = e.move(T);
    await Xe(), await _e(L), i.value = !0;
    const te = await F;
    if (!Y) {
      if (te.status === "applied") {
        $e(), l.value = "Moved " + c.item.key + " to " + g.title + ".", B = { sequence: te.sequence, source: d, target: g }, be(), c.keyboard && await e.focus(c.item.id, g.state);
        return;
      }
      i.value = !1, t.value = void 0, await Xe(), await _e(Se(c.source)), $e(), l.value = te.status === "fields" ? "Complete the required fields to move " + c.item.key + "." : "Move refused. " + c.item.key + " returned to " + d.title + ".", u.value = !1, c.keyboard && te.status !== "fields" && await e.focus(c.item.id, d.state);
    }
  }
  function Je(c, d, g) {
    if (c.key !== " " || t.value || u.value || !e.canMove(g.id)) return;
    const T = c.currentTarget.closest("[data-card-id]");
    T && (c.preventDefault(), c.stopPropagation(), we(g, d, T.getBoundingClientRect(), !0));
  }
  async function p(c) {
    const d = t.value;
    if (!d?.keyboard || d.placed || u.value) return;
    const { key: g } = c;
    if (g === "Tab") {
      W(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(g)) return;
    if (c.preventDefault(), g === " " || g === "Enter") {
      await Ue();
      return;
    }
    const T = g === "ArrowLeft" || g === "ArrowRight", L = g === "ArrowLeft" || g === "ArrowUp" ? -1 : 1, F = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", te = I(d.target.column), de = e.columns()[et(te + (T ? L * (F ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!de) return;
    const Te = et(d.target.row + (T ? 0 : L), 0, de.items.length - +(de.id === d.source.column));
    Q({ column: de.id, row: Te }), await e.reveal(de.id, Te);
    const Ce = Se({ column: de.id, row: Te });
    Ce && t.value?.target.column === de.id && t.value.target.row === Te && D(Ce);
  }
  function O(c) {
    c.key !== "Escape" || !t.value || u.value || (c.preventDefault(), c.stopPropagation(), W());
  }
  function j() {
    t.value && !u.value ? W(!1) : b && ke();
  }
  return oe([e.viewport, e.active], ([c, d], g, T) => {
    const L = c?.ownerDocument.defaultView;
    !d || !L || (s = L, L.addEventListener("pointermove", ie, { passive: !0 }), L.addEventListener("pointerup", xe), L.addEventListener("pointercancel", xe), L.addEventListener("keydown", O, !0), L.addEventListener("blur", j), T(() => {
      L.removeEventListener("pointermove", ie), L.removeEventListener("pointerup", xe), L.removeEventListener("pointercancel", xe), L.removeEventListener("keydown", O, !0), L.removeEventListener("blur", j), ke(), t.value && !u.value && W(!1);
    }));
  }, { flush: "post" }), st(() => {
    Y = !0, ke(), M?.cancel(), e.hold([]);
  }), { pick: t, moving: u, lift: a, liftItem: n, liftBox: o, landing: i, announcement: l, begin: re, pickup: Je, keyboard: p, finish: Ue, start: we, setTarget: Q };
}
const xi = {
  key: 0,
  class: "kanban-window-tools"
}, Si = {
  key: 1,
  class: "kanban-status-nav",
  "aria-label": "Jump to status"
}, Mi = ["data-moving", "data-compact"], $i = { class: "kanban-column-head" }, Ci = ["data-status-tone"], Ii = ["title"], _i = ["aria-label"], Ti = ["onScrollPassive"], qi = ["onKeydown"], Pi = {
  key: 1,
  class: "kanban-drop-slot",
  "aria-hidden": "true"
}, Ri = {
  key: 0,
  class: "kanban-column-footer"
}, Ai = {
  key: 0,
  role: "alert"
}, Bi = {
  key: 1,
  class: "kanban-column-empty"
}, Oi = ["id"], Ei = {
  class: "kanban-visually-hidden",
  role: "status"
}, rn = 2, Li = /* @__PURE__ */ Ne({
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
    const n = e, o = a, i = N(), l = N(), u = se([]), b = N(0), m = N(0), s = N(0), M = N(), _ = se(/* @__PURE__ */ new Map()), B = Wt(), Y = N(0), P = N(0), I = H(() => (n.compact ? 60 : 80) + P.value), w = H(() => b.value <= 520), D = N(0);
    oe(b, (f) => {
      (!n.frozen || !D.value) && (D.value = f);
    }, { immediate: !0 });
    const G = H(() => Math.max(
      (w.value ? 260 : 216) + Y.value,
      (D.value + Y.value) / Math.min(5, n.columns.length || 1)
    )), Q = H(() => Math.max(b.value, G.value * n.columns.length - Y.value)), we = H(() => {
      const f = n.openIssueState;
      if (!f) return -1;
      const S = typeof f == "string" ? [f] : Object.values(f);
      return n.columns.findIndex(($) => S.includes($.state));
    });
    oe([we, b, G], ([f]) => {
      f >= 0 && b.value && A(f);
    }, { flush: "post" });
    const re = ki({
      viewport: i,
      active: () => n.active,
      columns: () => n.columns,
      columnElement: h,
      columnStride: () => G.value,
      rowStride: () => I.value,
      rowGap: () => P.value,
      canMove: Ce,
      hold: (f) => o("hold", f),
      move: (f) => n.move(f),
      reveal: z,
      focus: (f, S) => Me(f, S, !0)
    }), { pick: ie, moving: ze, lift: pe, liftItem: Oe, liftBox: ke, landing: xe, announcement: Se } = re, _e = H((f) => {
      if (!b.value || !m.value) return [];
      const S = gi(s.value, b.value, G.value, n.columns.length), $ = ie.value ? [ie.value.source.column, ie.value.target.column].map((V) => n.columns.findIndex((E) => E.id === V)) : [];
      for (const V of new Set($))
        if (!(V < 0 || S.includes(V))) {
          if (S.length === zn) {
            const E = S.find((C) => C * G.value < s.value - G.value && !$.includes(C)) ?? [...S].reverse().find((C) => !$.includes(C));
            E !== void 0 && S.splice(S.indexOf(E), 1);
          }
          S.push(V);
        }
      return $.length && S.sort((V, E) => V - E), f?.length === S.length && S.every((V, E) => V === f[E]) ? f : S;
    }), ae = se([]);
    let $e = 0;
    function W() {
      $e = 0;
      const f = _e.value, S = ae.value.filter((C) => f.includes(C)), $ = f.filter((C) => !S.includes(C)), V = (C) => C * G.value < s.value + b.value && (C + 1) * G.value > s.value, E = [...$.filter(V), ...$.filter((C) => !V(C))].slice(0, rn);
      ae.value = [...S, ...E].sort((C, R) => C - R), $.length > E.length && ($e = requestAnimationFrame(W));
    }
    oe(_e, (f) => {
      cancelAnimationFrame($e), $e = 0, f.filter(($) => !ae.value.includes($)).length <= rn || !ae.value.length || ie.value ? ae.value = f : W();
    }, { immediate: !0 });
    const be = H(() => s.value === 0 ? n.columns[0]?.id : s.value >= Q.value - b.value - 1 ? n.columns.at(-1)?.id : n.columns[Math.round(s.value / G.value)]?.id), Ue = H(() => n.columns.map((f) => ({ id: f.id, title: f.title + " (" + f.count + ")" }))), Je = H(() => new Map(n.columns.flatMap((f) => f.items.map((S) => [S.id, S]))));
    function p(f) {
      return f.parent ? Je.value.get(f.parent) : void 0;
    }
    const O = H(() => Object.fromEntries(n.context.statuses.map((f) => [f.id, Tn(f)]))), j = H(() => ae.value.find((f) => n.columns[f].items.length > 0));
    let c, d = 0, g = 0, T;
    const L = /* @__PURE__ */ new Map();
    oe(() => ae.value.map((f) => n.columns[f].id).join("\0"), () => {
      o("visible", ae.value.map((f) => n.columns[f].id));
    }, { immediate: !0 }), oe(() => n.columns, async (f, S) => {
      const $ = new Map(_.value), V = I.value;
      for (const E of ae.value) {
        const C = f[E], R = S.find((Pe) => Pe.id === C.id), Z = h(E)?.querySelector(".kanban-column-body");
        if (!R || !Z || R === C || !Z.scrollTop || ie.value?.source.column === C.id || ie.value?.target.column === C.id) continue;
        const ue = Math.floor(Z.scrollTop / V), ve = R.items[ue], ge = ve && C.items.findIndex((Pe) => Pe.id === ve.id);
        ge !== void 0 && ge >= 0 && ue !== ge && $.set(C.id, Z.scrollTop + (ge - ue) * V);
      }
      [...$].every(([E, C]) => _.value.get(E) === C) || await F($);
    }), oe(I, (f, S) => {
      const $ = new Map([..._.value, ...L]);
      L.clear();
      for (const [V, E] of $) $.set(V, E * f / S);
      F($);
    }), Xn(() => {
      const f = i.value;
      if (!f) return;
      const S = () => {
        const $ = getComputedStyle(f);
        P.value = parseFloat($.rowGap) || 0, Y.value = parseFloat($.columnGap) || 0, b.value = f.clientWidth, m.value = f.clientHeight;
      };
      S(), c = new ResizeObserver(([$]) => {
        !$ || $.contentRect.width <= 0 || S();
      }), c.observe(f);
    }), oe(() => n.active, (f) => {
      f || (cancelAnimationFrame(g), g = 0, L.clear(), T = void 0, d++, l.value?.hide());
    }), st(() => {
      c?.disconnect(), cancelAnimationFrame(g), cancelAnimationFrame($e), d++;
    });
    async function F(f) {
      _.value = f, await Xe();
      for (const S of ae.value) {
        const $ = h(S)?.querySelector(".kanban-column-body");
        $ && ($.scrollTop = f.get(n.columns[S].id) ?? 0);
      }
    }
    const te = H((f) => {
      const S = ae.value.map($);
      return f?.length === S.length && S.every((V, E) => V === f[E]) ? f : S;
      function $(V) {
        const E = n.columns[V], C = ie.value, R = C?.source.column === E.id, Z = C?.target.column === E.id;
        let ue = -1;
        if (C && (R || Z && C.placed)) {
          const ne = C.source.row;
          ue = E.items[ne]?.id === C.item.id ? ne : E.items.findIndex((Ae) => Ae.id === C.item.id);
        }
        const ve = E.items.length - +(ue >= 0), ge = C && Z ? Math.min(C.target.row, ve) : -1, Pe = ve + +(ge >= 0), Le = yi(_.value.get(E.id) ?? 0, Math.max(0, m.value - 40), I.value, Pe), ye = R || Z ? C : void 0, Ge = C?.placed ? Number(Z && ue < 0) - Number(R && !Z && ue >= 0) : 0, k = E.count + Ge, x = f?.find((ne) => ne.index === V);
        if (x?.column.items === E.items && x.preview === ye && Le.length === x.window.length && Le[0] === x.window[0] && x.slots === Pe)
          return x.column === E ? x : { ...x, column: E, count: k };
        const U = Le.map((ne) => {
          if (ne === ge) return { row: ne, base: ne, item: C?.placed ? C.item : void 0 };
          const Ae = ne - +(ge >= 0 && ne > ge), je = Ae + +(ue >= 0 && Ae >= ue);
          return { row: ne, base: je, item: E.items[je] };
        });
        return { column: E, index: V, rows: U, window: Le, slots: Pe, count: k, target: Z && !C?.placed, preview: ye };
      }
    });
    function de(f, S) {
      return M.value ? S.some(({ item: $ }) => $?.id === M.value) ? M.value : "" : f === j.value ? "first" : "";
    }
    function Te(f, S, $) {
      return M.value === f.id || !M.value && S === j.value && $ === 0 ? 0 : -1;
    }
    function Ce(f) {
      return n.writable && !n.pendingIds.has(f);
    }
    function fe() {
      return i.value && getComputedStyle(i.value).direction === "rtl";
    }
    function Re(f, S) {
      L.set(f, S.currentTarget.scrollTop), le();
    }
    function he(f) {
      T = Math.abs(f.currentTarget.scrollLeft), le();
    }
    function le() {
      g || (g = requestAnimationFrame(() => {
        if (g = 0, T !== void 0 && (s.value = T, T = void 0), L.size) {
          _.value = new Map([..._.value, ...L]);
          for (const [f, S] of L) o("window", f, Math.floor(S / I.value));
          L.clear();
        }
      }));
    }
    const Ee = {
      mounted(f, { value: S }) {
        const $ = _.value.get(S);
        $ && (f.scrollTop = $);
      }
    };
    async function me(f) {
      const S = i.value;
      f < 0 || !S || (s.value = Math.min(f * G.value, S.scrollWidth - S.clientWidth), await Xe(), S.scrollLeft = fe() ? -s.value : s.value);
    }
    function y(f) {
      return me(n.columns.findIndex((S) => S.id === f));
    }
    function h(f) {
      return i.value?.querySelector('[data-column-index="' + f + '"]');
    }
    function A(f) {
      const S = f * G.value, $ = Math.abs(i.value?.scrollLeft ?? 0);
      if (S < $ || S + G.value - Y.value > $ + b.value) return me(f);
    }
    async function z(f, S) {
      const $ = n.columns.findIndex((C) => C.id === f);
      await A($), await Xe();
      const V = h($)?.querySelector(".kanban-column-body");
      if (!V || S < 0) return;
      const E = S * I.value;
      E < V.scrollTop ? V.scrollTop = E : E + I.value > V.scrollTop + V.clientHeight && (V.scrollTop = E + I.value - V.clientHeight), _.value = new Map(_.value).set(f, V.scrollTop), await Xe();
    }
    async function Me(f, S, $ = !1) {
      const V = ie.value, E = V?.placed && V.item.id === f ? n.columns.find((ve) => ve.id === V.target.column) : n.columns.find((ve) => ve.items.some((ge) => ge.id === f)) ?? n.columns.find((ve) => ve.state === S);
      if (!E) {
        i.value?.focus();
        return;
      }
      const C = V?.placed && V.item.id === f ? V.target.row : E.items.findIndex((ve) => ve.id === f);
      await z(E.id, C);
      const R = h(n.columns.indexOf(E)), Z = '[data-card-id="' + CSS.escape(f) + '"] ' + ($ ? ".kanban-card-menu" : ".kanban-card-title"), ue = R?.querySelector(Z);
      if (!ue) {
        R?.focus({ preventScroll: !0 });
        return;
      }
      M.value = f, ue.focus({ preventScroll: !0 });
    }
    t({ restore: Me });
    function qe(f, S, $) {
      if (!(f.target instanceof HTMLElement) || !f.target.classList.contains("kanban-card-title")) return;
      let V = S, E = $;
      if (f.key === "ArrowDown") E++;
      else if (f.key === "ArrowUp") E--;
      else if (f.key === "ArrowRight") V += fe() ? -1 : 1;
      else if (f.key === "ArrowLeft") V += fe() ? 1 : -1;
      else return;
      const C = n.columns[V], R = C?.items[Math.min(E, C.items.length - 1)];
      !C || !R || (f.preventDefault(), Me(R.id, C.state));
    }
    async function He(f, S, $, V, E) {
      if (ie.value || ze.value || !Ce($)) return;
      const C = n.columns.findIndex((Le) => Le.id === S), R = n.columns[C], Z = n.columns.find((Le) => Le.id === V);
      if (!R || !Z) return;
      const ue = R.items.findIndex((Le) => Le.id === $), ve = R.items[ue], ge = h(C)?.querySelector('[data-card-id="' + CSS.escape($) + '"]');
      if (!ge || !ve) return;
      const Pe = E ? Math.max(0, Math.min(ue + E, R.items.length - 1)) : Z.items.length;
      re.start(ve, { column: R.id, row: ue }, ge.getBoundingClientRect(), f.detail === 0), re.setTarget({ column: Z.id, row: Pe }), await z(Z.id, Pe), await re.finish();
    }
    async function We(f, S, $, V) {
      const E = ++d, C = S.items.length, R = [
        { label: "Move up", disabled: V === 0, command: () => He(f, S.id, $.id, S.id, -1) },
        { label: "Move down", disabled: V === C - 1, command: () => He(f, S.id, $.id, S.id, 1) }
      ];
      u.value = [...R, { label: "Checking eligible statuses…", disabled: !0 }], l.value?.toggle(f);
      try {
        const Z = await n.destinations($);
        if (E !== d) return;
        u.value = [...R, ...Z.map((ue) => ({
          label: n.context.statusLabels[ue] ?? ue,
          command: () => {
            const ve = n.columns.find((ge) => ge.state === ue);
            ve && He(f, S.id, $.id, ve.id);
          }
        }))];
      } catch (Z) {
        E === d && (u.value = [...R, { label: at(Z).message, disabled: !0 }]);
      }
    }
    function Ke(f) {
      const S = n.paging.get(f.id);
      return S === void 0 || S === !0 ? void 0 : at(S).message;
    }
    return (f, S) => (v(), q(Ie, null, [
      (v(), X(Dt, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && e.columns.length > 5 ? (v(), q("div", xi, [
          K(r(Ct), {
            "model-value": be.value,
            options: Ue.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": y
          }, null, 8, ["model-value", "options"])
        ])) : e.active && w.value && e.columns.length > 1 ? (v(), q("nav", Si, [
          (v(!0), q(Ie, null, De(e.columns, ($) => (v(), X(r(Fe), {
            key: $.id,
            label: $.title,
            "aria-current": be.value === $.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: "secondary",
            onClick: (V) => y($.id)
          }, null, 8, ["label", "aria-current", "onClick"]))), 128))
        ])) : J("", !0)
      ], 8, ["to", "disabled"])),
      ee("section", {
        ref_key: "viewport",
        ref: i,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(ie) || r(ze) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: he,
        onKeydown: S[3] || (S[3] = //@ts-ignore
        (...$) => r(re).keyboard && r(re).keyboard(...$))
      }, [
        ee("div", {
          class: "kanban-board-track",
          style: ft({ width: Q.value + "px" })
        }, [
          (v(!0), q(Ie, null, De(te.value, ({ column: $, index: V, rows: E, slots: C, count: R, target: Z }, ue, ve, ge) => {
            const Pe = [
              $,
              V,
              E,
              C,
              R,
              Z,
              G.value,
              I.value,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              de(V, E),
              ...E.map(({ item: ye }) => ye && e.person(ye)),
              ...E.map(({ item: ye }) => ye && p(ye))
            ];
            if (ge && ge.el && ge.key === $.id && Zn(ge, Pe)) return ge;
            const Le = (v(), q("section", {
              key: $.id,
              class: "kanban-column kx-focus-outline",
              style: ft({ width: G.value - Y.value + "px", insetInlineStart: V * G.value + "px" }),
              "data-state": $.state,
              "data-column-index": V,
              "data-drop-target": Z || void 0,
              "aria-label": $.title,
              tabindex: "-1"
            }, [
              ee("header", $i, [
                ee("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": O.value[$.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Ci),
                ee("h2", {
                  title: $.title
                }, ce($.title), 9, Ii),
                ee("span", {
                  class: "kanban-column-count",
                  "aria-label": R + " issues"
                }, ce(R), 9, _i)
              ]),
              ht((v(), q("div", {
                class: "kanban-column-body",
                onScrollPassive: (ye) => Re($.id, ye)
              }, [
                ee("div", {
                  class: "kanban-row-track",
                  style: ft({ height: C * I.value + "px" })
                }, [
                  (v(!0), q(Ie, null, De(E, ({ row: ye, base: Ge, item: k }) => (v(), q("div", {
                    key: k?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: ft({
                      insetBlockStart: Ge * I.value + "px",
                      height: I.value - P.value + "px",
                      transform: ye === Ge ? void 0 : "translateY(" + (ye - Ge) * I.value + "px)"
                    }),
                    onKeydown: (x) => k && qe(x, V, ye)
                  }, [
                    k ? (v(), X(on, {
                      key: 0,
                      item: k,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(k.id),
                      person: e.person(k),
                      parent: p(k),
                      "move-help": r(B),
                      "tab-index": Te(k, V, ye),
                      onOpen: (x) => o("open", k),
                      onFocus: (x) => M.value = k.id,
                      onPrefetch: (x) => o("prefetch", k.id),
                      onCancelPrefetch: S[0] || (S[0] = (x) => o("cancelPrefetch")),
                      onMenu: (x) => We(x, $, k, ye),
                      onPickup: (x) => r(re).pickup(x, { column: $.id, row: ye }, k),
                      onPointer: (x) => r(re).begin(x, { column: $.id, row: ye }, k)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (v(), q("div", Pi))
                  ], 44, qi))), 128))
                ], 4),
                $.after ? (v(), q("div", Ri, [
                  Ke($) ? (v(), q("p", Ai, ce(Ke($)), 1)) : J("", !0),
                  K(r(Fe), {
                    label: Ke($) ? "Retry" : "Load more issues",
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get($.id) === !0,
                    onClick: (ye) => o("more", $)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : C ? J("", !0) : (v(), q("p", Bi, [
                  K(r(Ve), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  S[4] || (S[4] = it(" No issues", -1))
                ]))
              ], 40, Ti)), [
                [Ee, $.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return Le.memo = Pe, Le;
          }, S, 1), 128))
        ], 4)
      ], 40, Mi),
      r(ke) && r(Oe) ? ht((v(), q("div", {
        key: 0,
        ref_key: "lift",
        ref: pe,
        class: "kanban-drag-lift",
        style: ft(r(ke)),
        inert: "",
        "aria-hidden": "true"
      }, [
        K(on, {
          item: r(Oe),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(Oe)),
          parent: p(r(Oe)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [xt, !r(xe)]
      ]) : J("", !0),
      ee("span", {
        id: r(B),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, Oi),
      ee("span", Ei, ce(r(Se)), 1),
      K(r(ta), {
        ref_key: "menu",
        ref: l,
        model: u.value,
        popup: ""
      }, null, 8, ["model"])
    ], 64));
  }
});
function ln(e, t, a = []) {
  const { item: n, access: o, transitions: i, field_edit: l } = e;
  if (!o.write || n.id !== t.item || n.state !== t.source) return;
  const u = t.before || t.after ? [{
    op: "rank",
    item: n.id,
    ...t.before ? { before: t.before } : {},
    ...t.after ? { after: t.after } : {}
  }] : [];
  if (t.source === t.target)
    return u.length ? (u[0].expect_version = n.version, { operations: u, required: [] }) : void 0;
  const b = i?.find((s) => !s.region && s.to === t.target);
  if (!b) return;
  const m = [.../* @__PURE__ */ new Set([...b.require ?? [], ...a])].filter((s) => n.values[s] == null);
  if (!m.some((s) => l?.[s] !== "editable"))
    return {
      operations: [{ op: "transition", item: n.id, transition: b.id, expect_version: n.version }, ...u],
      required: m
    };
}
const Fi = { class: "kanban-filter-fields" }, Vi = ["for"], zi = {
  key: 0,
  class: "kanban-filter-chips",
  role: "group",
  "aria-label": "Active filters"
}, ji = /* @__PURE__ */ Ne({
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
    const a = e, n = t, o = N(), i = N(), l = N(!1), u = Wt(), b = H(() => {
      const P = a.context.fields.filter(Oa), I = [
        { id: "type", title: "Type", options: a.context.itemTypes.map((w) => ({ id: w.id, label: w.title })) },
        { id: "state", title: "Status", options: a.context.statuses.map((w) => ({ id: w.id, label: w.name })) },
        ...P.filter((w) => w.code === "priority" && w.options?.length).map((w) => ({ id: w.code, title: w.title ?? w.code, options: w.options ?? [] }))
      ];
      for (const w of a.placements) {
        if (w.slot !== "filter" || w.tag || !w.target.startsWith("field:")) continue;
        const D = w.target.slice(6);
        if (I.some((Q) => Q.id === D)) continue;
        const G = a.context.fields.find((Q) => Q.code === D)?.options;
        G?.length && I.push({ id: D, title: w.title, options: G });
      }
      return I;
    }), m = H(() => a.placements.filter((P) => P.slot === "filter" && P.tag));
    function s(P, I) {
      const w = a.selection.filter((D) => D.id !== P);
      I && w.push(I), n("apply", w);
    }
    function M(P) {
      const I = a.selection.find((w) => w.id === P)?.selection.where;
      return I && "value" in I ? I.value : void 0;
    }
    function _(P, I) {
      const w = P.options.find((D) => D.id === I);
      s(P.id, w ? {
        id: P.id,
        label: P.title + ": " + (w.label ?? w.id),
        selection: { where: { field: P.id, op: "eq", value: w.id } }
      } : void 0);
    }
    function B(P, I) {
      if (I === null) return s(P.id);
      const w = Ka(P, I);
      w && s(P.id, { id: P.id, label: P.title, selection: w });
    }
    function Y() {
      l.value = !0, i.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (P, I) => (v(), q(Ie, null, [
      (v(), X(Dt, {
        to: e.control,
        disabled: !e.control
      }, [
        ee("div", {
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
            "aria-expanded": l.value,
            title: "Filter issues",
            type: "button",
            severity: "secondary",
            outlined: "",
            onClick: I[0] || (I[0] = pt((w) => o.value?.toggle(w), ["stop"]))
          }, {
            icon: Be(({ class: w }) => [
              K(r(Ve), {
                icon: "tabler:filter",
                class: Qe(w),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded"]),
          K(r(na), {
            ref_key: "popover",
            ref: o,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": "Issue filters",
            onShow: Y,
            onHide: I[1] || (I[1] = (w) => l.value = !1)
          }, {
            default: Be(() => [
              ee("div", Fi, [
                (v(!0), q(Ie, null, De(b.value, (w) => (v(), q("div", {
                  key: w.id,
                  class: "kanban-filter-field"
                }, [
                  ee("label", {
                    for: r(u) + "-" + w.id
                  }, ce(w.title), 9, Vi),
                  K(r(Ct), {
                    "input-id": r(u) + "-" + w.id,
                    "model-value": M(w.id),
                    options: w.options,
                    "option-label": "label",
                    "option-value": "id",
                    "aria-label": w.title,
                    placeholder: "Any",
                    size: "small",
                    fluid: "",
                    "show-clear": "",
                    "append-to": "self",
                    "onUpdate:modelValue": (D) => _(w, D)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (v(!0), q(Ie, null, De(m.value, (w) => (v(), X(Mt, {
                  key: w.id,
                  placement: w,
                  input: { board: e.board, target: w.target, selection: e.selection.find((D) => D.id === w.id)?.selection },
                  onFilter: (D) => B(w, D)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 512)
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (v(), q("div", zi, [
        (v(!0), q(Ie, null, De(e.selection, (w) => (v(), X(r(Fe), {
          key: w.id,
          label: w.label,
          "icon-pos": "right",
          "aria-label": "Remove " + w.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (D) => s(w.id)
        }, {
          icon: Be(() => [
            K(r(Ve), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (v(), X(r(Fe), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: I[2] || (I[2] = (w) => n("apply", []))
        })) : J("", !0)
      ])) : J("", !0)
    ], 64));
  }
});
function un(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function Ni(e, t, a) {
  const n = await e.boardRead(t, "apply", a), o = (n.outcomes ?? []).find((i) => i.status !== "applied" && i.status !== "unchanged");
  if (o) {
    const i = o.findings?.[0]?.code ?? o.error?.code ?? o.status, l = new Ye({ code: i, retryable: !1 }, o.status === "denied" ? 403 : 409), u = i === "version_mismatch" ? "This issue changed. Open it again to review the latest version before saving." : o.findings?.[0]?.message;
    throw u && (l.message = u), l;
  }
  if (!n.outcomes?.length) throw new Ye({ retryable: !0 });
  return n;
}
const Nt = 200, cn = Nt - gt;
function Wi(e, t, a) {
  if (e)
    for (let n = e.length - 1; n >= 0; n--) {
      const o = e[n];
      if (o.row <= t && o.row < a) return o;
    }
}
function dn(e, t, a) {
  const n = /* @__PURE__ */ new Set();
  return [...e, ...t].filter((o) => !n.has(o.id) && !!n.add(o.id)).slice(0, a);
}
function Di(e, t) {
  let a = e.items.length === t.items.length;
  const n = e.items.map((o, i) => {
    const l = t.items[i];
    return l?.id === o.id && l.version === o.version ? l : (a = !1, o);
  });
  return a ? t.items : n;
}
function Ui(e, t) {
  return t == null ? { field: e, op: "is_null", value: !0 } : { field: e, op: "eq", value: t };
}
function qt(e, t, a, n) {
  const o = new Map(t.filter((l) => typeof l.value == "string").map((l) => [l.value, l]));
  return [.../* @__PURE__ */ new Set([...e.statuses.map((l) => l.id), ...o.keys()])].map((l) => {
    const u = o.get(l);
    return {
      id: n ? JSON.stringify([n, l]) : l,
      state: l,
      title: e.statusLabels[l] ?? l,
      count: u?.count ?? 0,
      items: u?.items ?? [],
      after: u?.after,
      lane: n,
      asOf: a
    };
  });
}
function Hi(e, t, a) {
  if (!a) return [{ id: "", columns: qt(e, t.groups ?? [], t.as_of) }];
  const n = /* @__PURE__ */ new Map();
  for (const i of t.groups ?? [])
    for (const l of i.groups ?? []) {
      const u = JSON.stringify(l.value ?? null), b = n.get(u) ?? { value: l.value, buckets: [] };
      b.buckets.push({ ...l, value: i.value, field: "state" }), n.set(u, b);
    }
  const o = e.fields.find((i) => i.code === a);
  return n.size ? Array.from(n, ([i, l]) => {
    const u = l.value, b = u == null ? "No " + (o?.title ?? a) : o?.options?.find((m) => m.id === u)?.label ?? String(u);
    return { id: i, title: b, columns: qt(e, l.buckets, t.as_of, Ui(a, u)) };
  }) : [{ id: "", columns: qt(e, [], t.as_of) }];
}
function Ki(e) {
  const t = /* @__PURE__ */ new Map(), a = se([]), n = se(), o = se([]), i = se(), l = se([void 0]), u = N(0), b = se(), m = N(!1), s = N(!1), M = se(/* @__PURE__ */ new Map()), _ = H(() => Zt(e.schema(), n.value)), B = St(), Y = se([]), P = se(/* @__PURE__ */ new Set());
  let I = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), D = 0, G = 0, Q = 0;
  const we = () => ({
    filters: a.value,
    saved: n.value,
    lanes: o.value,
    backlog: i.value,
    anchors: l.value,
    backlogIndex: u.value,
    visible: Y.value,
    subgroupLimited: s.value,
    columnEdges: I,
    rowOffsets: w,
    sequence: G
  }), re = /* @__PURE__ */ new Map();
  let ie = e.firstView;
  function ze(p, O = !1) {
    dt(p) && (re.clear(), t.clear(), pe(), O || e.accessLost()), b.value = p;
  }
  function pe() {
    D++, B(), G = 0, n.value = void 0, Y.value = [], P.value = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), o.value = [], i.value = void 0, l.value = [void 0], u.value = 0, b.value = void 0, s.value = !1, m.value = !1, M.value = /* @__PURE__ */ new Map();
  }
  const Oe = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  oe([() => e.board().board_id, () => e.schema().generation, e.tab], ([p, O, j], [c, d, g]) => {
    p !== c && (Q = 0), p !== c || O !== d ? (re.clear(), t.clear()) : re.set(g, we()), a.value = [], pe();
    const T = re.get(j);
    T && (a.value = T.filters, n.value = T.saved, o.value = T.lanes, i.value = T.backlog, l.value = T.anchors, u.value = T.backlogIndex, Y.value = T.visible, s.value = T.subgroupLimited, I = T.columnEdges, w = T.rowOffsets, G = T.sequence);
  }, { flush: "sync" }), oe(() => e.board().access.read, (p) => {
    p || (re.clear(), pe());
  }, { flush: "sync" }), st(() => {
    D++, B();
  });
  function ke(p) {
    a.value = p, pe();
  }
  function xe(p) {
    return Math.max(G, Q, p ?? 0) || void 0;
  }
  const Se = (p) => p === "backlog" || !!e.sharedView?.();
  function _e(p) {
    const O = e.tab();
    if (O !== "board" && !Se(O) || m.value) return;
    const j = Math.max(Q, p ?? 0), c = O !== "board" ? !!i.value && i.value.as_of >= j : !!o.value.length && o.value.every((d) => d.columns.every((g) => !Y.value.length || Y.value.includes(g.id) ? (g.asOf ?? 0) >= j : !0));
    !b.value && c || ae({ minSeq: p, revalidate: !1 });
  }
  async function ae({ minSeq: p, revalidate: O, token: j } = { revalidate: !1 }, c) {
    Q = Math.max(Q, p ?? 0), O && (re.clear(), t.clear());
    const d = e.tab();
    if (d !== "board" && !Se(d)) return;
    const g = e.board();
    if (!g.access.read) {
      pe();
      return;
    }
    const T = Oe(), L = B(), F = n.value, te = a.value, de = d === "board" || d === "backlog" ? void 0 : e.sharedView?.(), Te = !O && ie?.board === g.board_id && ie.tab === d ? ie : void 0;
    ie = void 0, m.value = !0, b.value = void 0;
    try {
      const Ce = e.readView?.() ?? Vt(e.work, g.board_id), fe = de ?? (!O && t.get(T) || await (Te?.view ?? Ce(An(d === "board" ? "board" : "backlog"))));
      if (!L()) return;
      F && en(g.board_id, e.schema().generation, F, te) !== en(g.board_id, e.schema().generation, fe, te) && (o.value = [], i.value = void 0, l.value = [void 0], u.value = 0, I.clear(), w.clear()), t.set(T, fe);
      const Re = Qt(fe, te), he = xe(p), le = j ? { min_seq: he, token: j } : { min_seq: he }, Ee = Te && !te.length ? await Te.page : void 0;
      if (!L()) return;
      const me = !j && Ee && Ee.as_of >= (he ?? 0) ? Ee : void 0;
      if (d !== "board") {
        const y = c ?? u.value, h = l.value[y], A = Pn, z = kt(me ?? (te.length || fe.view.group_by ? await e.work.boardRead(g.board_id, "query", { ...Re, limit: A, after: h, ...le }) : await e.work.runView(fe.view_id, { limit: A, after: h, ...le })));
        if (!L()) return;
        i.value = z, u.value = y, G = Math.max(G, z.as_of);
      } else {
        const y = o.value.flatMap((C) => C.columns), h = y.filter((C) => Y.value.includes(C.id) && !P.value.has(C.id)), A = fe.view.sub_group_by, z = !!y.length && !O && !A;
        if (z && !h.length) return;
        const Me = z ? Ut(Re.where, { field: "state", op: "in", value: h.map((C) => C.state) }) : Re.where, qe = Math.min(Nt, Math.max(qn, ...h.map((C) => C.items.length))), He = { ...Re, where: Me, group_by: "state", sub_group_by: A, limit: qe, ...le };
        let We = me ?? (z || te.length ? await e.work.boardRead(g.board_id, "query", He) : await e.work.runView(fe.view_id, { limit: qe, ...le }));
        if (!L()) return;
        const Ke = !!A && (We.group_limited === !0 || !!We.group_after);
        if (Ke && (We = await e.work.boardRead(g.board_id, "query", { ...He, sub_group_by: void 0 }), !L()))
          return;
        kt(We);
        const f = Hi(Zt(e.schema(), fe), We, Ke ? void 0 : A), S = new Map(y.map((C) => [C.id, C])), $ = new Set(h.map((C) => C.id)), V = await Promise.all(f.map(async (C) => ({
          ...C,
          columns: await Promise.all(C.columns.map(async (R) => {
            const Z = S.get(R.id);
            if (!Z) return R;
            if (P.value.has(R.id) || z && !$.has(R.id)) return Z;
            if (O || (R.items = Di(R, Z)), Z.items.length <= Nt || R.count <= R.items.length) return R;
            const ue = w.get(R.id) ?? 0, ve = $.has(R.id) && ue >= cn ? Wi(I.get(R.id), ue, Z.items.length) : void 0, ge = Z.items.findIndex((U) => U.id === R.items.at(-1)?.id) + 1, Pe = dn(R.items, Z.items.slice(ge || R.items.length), R.count);
            if (!ve) return { ...R, items: Pe, after: Pe.length < R.count ? Z.after : void 0 };
            const Le = Pe.findIndex((U) => U.id === ve.cursor.id) + 1 || ve.row, ye = Math.min(2 * gt, Z.items.length - ve.row), Ge = kt(await e.work.boardRead(
              g.board_id,
              "query",
              { ...tn(Re, { ...R, after: ve.cursor }, he, ye), ...le }
            )), k = dn([...Pe.slice(0, Le), ...Ge.items ?? []], Pe.slice(Le + ye), R.count), x = Le + ye >= Pe.length ? Ge.after : Z.after;
            return { ...R, items: k, after: k.length < R.count ? x : void 0 };
          }))
        })));
        if (!L()) return;
        const E = new Map(o.value.flatMap((C) => C.columns.map((R) => [R.id, R])));
        o.value = V.map((C) => ({
          ...C,
          columns: C.columns.map((R) => {
            const Z = E.get(R.id), ue = Z !== S.get(R.id) || M.value.get(R.id) === !0;
            return Z && (ue || P.value.has(R.id)) ? Z : R;
          })
        })), s.value = Ke, G = Math.max(G, We.as_of);
      }
      n.value = fe;
    } catch (Ce) {
      L() && ze(Ce, O);
    } finally {
      L() && (m.value = !1);
    }
  }
  function $e(p, O) {
    const j = new Map(M.value);
    O === void 0 ? j.delete(p) : j.set(p, O), M.value = j;
  }
  async function W(p) {
    if (M.value.get(p.id) === !0 || !p.after || !n.value) return;
    const O = D, j = e.board().board_id, c = p.after, d = tn(Qt(n.value, a.value), p, xe());
    $e(p.id, !0);
    try {
      const g = kt(await e.work.boardRead(j, "query", d));
      if (O !== D) return;
      const T = new Set(p.items.map((F) => F.id)), L = (g.items ?? []).filter((F) => !T.has(F.id));
      L.length && o.value.some((F) => F.columns.includes(p)) && I.set(p.id, [...I.get(p.id) ?? [], { row: p.items.length, cursor: c }]), o.value = o.value.map((F) => ({
        ...F,
        columns: F.columns.map((te) => te === p ? {
          ...te,
          after: g.after,
          items: [...te.items, ...L]
        } : te)
      })), G = Math.max(G, g.as_of), $e(p.id);
    } catch (g) {
      if (O !== D) return;
      $e(p.id, g), dt(g) && ze(g);
    }
  }
  function be(p, O) {
    const j = w.get(p) ?? 0;
    return w.set(p, O), O >= cn && Math.floor(O / gt) !== Math.floor(j / gt);
  }
  function Ue(p) {
    return p.length ? m.value ? !0 : o.value.some((O) => O.columns.some((j) => p.includes(j.id) && (j.asOf ?? 0) < Q)) : !1;
  }
  async function Je(p) {
    const O = i.value;
    if (!(m.value || !O)) {
      if (p === 1) {
        if (!O.after) return;
        l.value = [...l.value.slice(0, u.value + 1), O.after];
      } else if (!u.value) return;
      await ae(void 0, u.value + p);
    }
  }
  return {
    context: _,
    saved: n,
    lanes: o,
    backlog: i,
    backlogIndex: u,
    error: b,
    fetching: m,
    paging: M,
    subgroupLimited: s,
    visible: Y,
    held: P,
    select: ke,
    activate: _e,
    refresh: ae,
    more: W,
    pageBacklog: Je,
    visibleRow: be,
    visibleNeedsRefresh: Ue
  };
}
const Ji = ["aria-label"], Gi = {
  key: 0,
  class: "kanban-view-notice",
  role: "status"
}, Yi = {
  key: 4,
  class: "kanban-board-pane"
}, Xi = /* @__PURE__ */ Ne({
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
    const n = ut(() => import("./BacklogEditor-b8rFxNJI.js")), o = ut(() => import("./BacklogTable-Bxm5OCxT.js")), i = e, l = a, u = se([]), b = /* @__PURE__ */ new Map(), m = N(""), s = N(), M = N(), _ = N(), B = se(), Y = se(/* @__PURE__ */ new Set()), P = se(), I = se(), w = se(), D = H(() => i.board.access.read && i.board.access.write), G = H(() => Ht(i.schema.extensions, i.board.access)), Q = Ki({
      board: () => i.board,
      schema: () => i.schema,
      tab: () => i.route.tab,
      work: i.work,
      firstView: i.firstView,
      readView: () => i.readView,
      sharedView: () => i.sharedView,
      accessLost: () => {
        w.value = void 0, I.value = void 0, l("accessLost"), j(void 0, !0);
      }
    }), { context: we, lanes: re, backlog: ie, backlogIndex: ze, error: pe, fetching: Oe, paging: ke, subgroupLimited: xe } = Q, Se = H(() => i.route.tab === "backlog" || !!i.sharedView), _e = H(() => i.sharedView?.view.columns ?? Q.saved.value?.view.columns), ae = H(() => re.value.find((y) => y.id === m.value) ?? re.value[0]), $e = H((y) => {
      if (!i.board.access.read) return;
      const h = i.schema.generation;
      if (i.route.tab !== "board") return y?.generation === h ? y : void 0;
      if (ae.value) return { generation: h, lane: ae.value, context: we.value, paging: ke.value };
    }), W = H(() => re.value.some((y) => y.columns.some((h) => h.count > 0))), be = H((y) => {
      if (i.route.tab !== "board" || !re.value.length || u.value.length) return y;
      const h = new Map(we.value.statuses.map((qe) => [qe.id, Tn(qe)]));
      let A = 0, z = 0, Me = 0;
      for (const { columns: qe } of re.value)
        for (const { count: He, state: We } of qe) {
          const Ke = h.get(We);
          Ke !== "success" && (A += He), Ke === "info" && (z += He), Ke === "danger" && (Me += He);
        }
      return `${A.toLocaleString()} open · ${z.toLocaleString()} in progress · ${Me.toLocaleString()} blocked`;
    }), Ue = H(() => {
      const y = new Set(we.value.fields.filter((h) => h.type === "principal").map((h) => h.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...Se.value ? _e.value ?? [] : []])].filter((h) => y.has(h));
    }), Je = i.usePrincipalNames?.(() => ((Se.value ? ie.value?.items : ae.value?.columns.filter((h) => Q.visible.value.includes(h.id)).flatMap((h) => h.items)) ?? []).flatMap((h) => Ue.value.map((A) => Lt(h.values[A]))));
    let p = !0;
    st(() => {
      p = !1;
    });
    let O;
    function j(y, h = !1, A) {
      (i.invalidate ?? O?.invalidate)?.(y, h, A);
    }
    t({ refresh: Q.refresh, boardSummary: be }), oe(() => i.board.board_id, (y, h, A) => {
      if (i.invalidate) return;
      const z = Cn(async (qe) => {
        qe.revalidate && await i.revalidate?.(), p && i.board.board_id === y && await Q.refresh(qe);
      });
      O = z;
      const Me = In(y, z, () => z.stop());
      z.invalidate(), A(() => {
        Me(), z.stop(), O === z && (O = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let c = !1;
    Qn(() => {
      c = !0;
    }), ea(() => {
      c && (c = !1, j());
    });
    let d = !1;
    hn(() => {
      d && !i.invalidate && j(void 0, !0), d = !0;
    }), oe([() => i.board.board_id, () => i.schema.generation], () => {
      b.clear(), u.value = [], m.value = "";
    }), oe(() => i.route.tab, (y) => {
      u.value = b.get(y) ?? [], w.value = void 0, P.value = void 0, I.value = void 0, Q.activate(i.sequence);
    }, { immediate: !0 }), oe(() => i.sharedView?.view_id, (y) => {
      y && Q.activate(i.sequence);
    }), oe(() => i.schema.generation, () => j()), oe(() => i.board.access.write, (y) => {
      y || (w.value = void 0, I.value = void 0);
    }), oe(G, (y) => {
      const h = new Set(y.map((z) => z.id)), A = u.value.filter((z) => !z.id.includes(":") || h.has(z.id));
      A.length !== u.value.length && g(A);
    });
    function g(y) {
      b.set(i.route.tab, y), u.value = y, Q.select(y.map((h) => h.selection)), Q.activate(i.sequence);
    }
    function T(y) {
      const h = typeof y.state == "string" ? y.state : void 0;
      B.value = { item: y.id, status: h }, l("openIssue", y, de(y));
    }
    function L(y) {
      if (i.route.tab !== "board") return;
      const h = Q.visible.value;
      Q.visible.value = y, h.length && Q.visibleNeedsRefresh(y.filter((A) => !h.includes(A))) && j();
    }
    function F(y) {
      const h = Q.held.value;
      h.size === y.length && y.every((A) => h.has(A)) || (Q.held.value = new Set(y), h.size && !y.length && j());
    }
    function te(y, h) {
      i.route.tab === "board" && Q.visibleRow(y, h) && j();
    }
    oe(() => i.route.issue, async (y, h) => {
      if (y || !h) return;
      const A = B.value ?? { item: h };
      await Xe(), i.route.tab === "board" && M.value?.restore(A.item, A.status), Se.value && _.value?.restore(A.item);
    });
    function de(y, h = "assignee") {
      return Je?.(Lt(y.values[h]));
    }
    async function Te(y) {
      const h = await za(i.work, i.board.board_id, y, ["transitions"]), A = we.value.itemTypes.find((Me) => Me.id === h.item.type)?.process, z = we.value.definitions.find((Me) => Me.id === A)?.transitions;
      return { ...h, transitions: h.transitions?.filter((Me) => !z?.some((qe) => qe.id === Me.id && qe.preparer)) };
    }
    function Ce(y, h) {
      const A = we.value.itemTypes.find((z) => z.id === y.type)?.process;
      return we.value.definitions.find((z) => z.id === A)?.states.find((z) => z.id === h)?.require;
    }
    async function fe(y) {
      if (!D.value) return [];
      const h = await Te(y.id);
      return !h.access.write || h.item.state !== y.state ? [] : [...new Set((h.transitions ?? []).filter((A) => ln(
        h,
        { item: y.id, source: String(h.item.state), target: A.to },
        Ce(y, A.to)
      )).map((A) => A.to))];
    }
    function Re(y, h) {
      const A = new Set(Y.value);
      h ? A.add(y) : A.delete(y), Y.value = A;
    }
    async function he(y) {
      if (!D.value || Y.value.has(y.item) || I.value) return { status: "rejected" };
      const h = i.board.board_id;
      Re(y.item, !0), P.value = void 0;
      try {
        const A = await Te(y.item);
        if (!p || i.board.board_id !== h || !D.value) return { status: "rejected" };
        const z = ln(A, y, Ce(A.item, y.target));
        if (!z) throw new Error("Work does not currently allow this move. Check the issue’s status and required fields.");
        if (z.required.length)
          return B.value = { item: y.item, status: y.source }, l("moveForm", { detail: A, plan: z }), { status: "fields" };
        const Me = await le(un(z.operations));
        if (Me) return { status: "applied", sequence: Me.seq ?? Me.as_of };
      } catch (A) {
        i.board.board_id === h && (P.value = A);
      } finally {
        Re(y.item, !1);
      }
      return { status: "rejected" };
    }
    async function le(y) {
      if (!D.value || I.value && I.value !== y) return;
      const h = y.ops[0].item, A = i.board.board_id;
      P.value = void 0, Re(h, !0);
      try {
        const z = await Ni(i.work, A, y);
        return !p || i.board.board_id !== A ? void 0 : (I.value = void 0, w.value = void 0, j(z.seq ?? z.as_of, !1, z.token), z);
      } catch (z) {
        if (!p || i.board.board_id !== A) return;
        z instanceof Ye && z.retryable ? (I.value = y, await Q.refresh()) : (I.value = void 0, dt(z) && j(void 0, !0)), P.value = z;
      } finally {
        Re(h, !1);
      }
    }
    function Ee(y) {
      !D.value || I.value || (P.value = void 0, w.value = y);
    }
    function me(y) {
      y.length && le(un(y));
    }
    return (y, h) => e.board.access.read ? ht((v(), q("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      ht(ee("div", {
        ref_key: "statusHost",
        ref: s,
        class: "kanban-status-host"
      }, null, 512), [
        [xt, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || Se.value ? (v(), X(ji, {
        key: 0,
        board: e.board.board_id,
        context: r(we),
        placements: G.value,
        selection: u.value,
        control: e.filterHost,
        onApply: g
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : J("", !0),
      r(pe) || P.value && !w.value ? (v(), q("div", {
        key: 1,
        class: Qe(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(pe) }]),
        role: "alert"
      }, [
        K(r(Ve), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        ee("span", null, ce(r(at)(r(pe) || P.value).message), 1),
        r(pe) ? (v(), X(r(Fe), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: h[0] || (h[0] = (A) => j(void 0, !0))
        })) : J("", !0),
        I.value ? (v(), X(r(Fe), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: Y.value.size > 0,
          onClick: h[1] || (h[1] = (A) => le(I.value))
        }, null, 8, ["disabled"])) : J("", !0),
        !r(pe) && !I.value ? (v(), X(r(Fe), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: h[2] || (h[2] = (A) => P.value = void 0)
        }, {
          icon: Be(() => [
            K(r(Ve), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : J("", !0)
      ], 2)) : J("", !0),
      r(Oe) && !ae.value && !r(ie) ? (v(), X(_n, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading issues…",
        compact: e.compact
      }, null, 8, ["variant", "compact"])) : J("", !0),
      e.route.tab === "board" && ae.value ? (v(), q(Ie, { key: 3 }, [
        r(xe) ? (v(), q("p", Gi, "Work could not load the swimlanes. Showing status columns.")) : J("", !0),
        W.value ? J("", !0) : (v(), X(Ot, {
          key: 1,
          icon: "tabler:layout-kanban",
          role: "status",
          title: u.value.length ? "No issues match these filters." : "No issues on this board."
        }, null, 8, ["title"])),
        r(re).length > 1 ? (v(), X(Dt, {
          key: 2,
          to: s.value,
          disabled: !s.value
        }, [
          K(r(Ct), {
            "model-value": ae.value.id,
            options: r(re),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": h[3] || (h[3] = (A) => m.value = A)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : J("", !0)
      ], 64)) : J("", !0),
      $e.value ? ht((v(), q("div", Yi, [
        (v(), X(Li, {
          ref_key: "boardViewport",
          ref: M,
          key: $e.value.lane.id,
          active: e.route.tab === "board",
          columns: $e.value.lane.columns,
          context: $e.value.context,
          placements: G.value,
          writable: D.value,
          compact: e.compact,
          "pending-ids": Y.value,
          paging: $e.value.paging,
          destinations: fe,
          person: de,
          move: he,
          "open-issue-state": e.openIssueState,
          "status-host": s.value,
          frozen: !!e.route.issue,
          onVisible: L,
          onHold: F,
          onWindow: te,
          onOpen: T,
          onMore: r(Q).more,
          onPrefetch: h[4] || (h[4] = (A) => l("prefetchIssue", A)),
          onCancelPrefetch: h[5] || (h[5] = (A) => l("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "onMore"]))
      ], 512)), [
        [xt, e.route.tab === "board"]
      ]) : J("", !0),
      (v(), X(Bt, { max: 1 }, [
        Se.value && r(ie) ? (v(), X(r(o), {
          key: 0,
          ref_key: "backlogTable",
          ref: _,
          page: r(ie),
          "page-index": r(ze),
          label: e.sharedView?.title ?? "Backlog",
          columns: _e.value,
          context: r(we),
          writable: D.value,
          "can-edit": !!e.fieldControl,
          fetching: r(Oe),
          person: de,
          "pending-ids": Y.value,
          onOpen: T,
          onPage: r(Q).pageBacklog,
          onEdit: Ee
        }, {
          empty: Be(() => [
            K(Ot, {
              icon: "tabler:list-details",
              role: "status",
              title: u.value.length ? "No issues match these filters." : e.sharedView ? "No issues in this view." : "No issues in the backlog."
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : J("", !0)
      ], 1024)),
      w.value && D.value && e.fieldControl ? (v(), X(r(n), {
        key: w.value.id,
        board: e.board.board_id,
        work: e.work,
        item: w.value,
        fields: r(we).fields,
        "field-control": e.fieldControl,
        pending: Y.value.has(w.value.id),
        locked: !!I.value,
        "mutation-error": P.value,
        onClose: h[6] || (h[6] = (A) => w.value = void 0),
        onApply: me,
        onRetry: h[7] || (h[7] = (A) => I.value && le(I.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : J("", !0)
    ], 8, Ji)), [
      [xt, e.route.tab === "board" || Se.value]
    ]) : J("", !0);
  }
}), Zi = /* @__PURE__ */ Ne({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, a = H(() => t.item && Ha(t.placements, t.item.type));
    return (n, o) => e.item && a.value ? (v(), q(Ie, { key: 0 }, [
      (v(!0), q(Ie, null, De(a.value.badges, (i) => (v(), X(Mt, {
        key: i.id,
        placement: i,
        input: { item: r(Ln)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (v(!0), q(Ie, null, De(a.value.panels, (i) => (v(), X(Mt, {
        key: i.id,
        placement: i,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : J("", !0);
  }
}), fn = "/work-kanban", Qi = /* @__PURE__ */ new Set(["board", "issue"]), eo = /^[a-z][a-z0-9_-]*$/;
function vn(e) {
  if (e)
    try {
      const t = decodeURIComponent(e);
      if (t !== "." && t !== ".." && !/[/\\\s?#]/u.test(t)) return t;
    } catch {
      return;
    }
}
function to(e) {
  if (!e) return { tab: "board" };
  const [t, a, ...n] = e.split("/"), o = vn(a);
  if (t !== "board" || !o) return;
  const i = n[0], l = i && !Qi.has(i) && eo.test(i) ? i : "board", u = l === "board" ? n : n.slice(1);
  if (!u.length) return { board: o, tab: l };
  const b = vn(u[1]);
  if (u.length === 2 && u[0] === "issue" && b) return { board: o, tab: l, issue: b };
}
function nt({ board: e, tab: t, issue: a }) {
  if (!e) return "";
  const n = "board/" + encodeURIComponent(e), o = t === "board" ? n : n + "/" + t;
  return a ? o + "/issue/" + encodeURIComponent(a) : o;
}
function bn(e, t) {
  return nt({ board: e, tab: "board", issue: t });
}
function mn(e, t) {
  const a = to(e);
  return a?.issue && a.tab === "board" && t && t.board === a.board ? { ...a, tab: t.tab } : a;
}
function pn(e, t, a) {
  return { board: t, tab: a.includes(e.tab) ? e.tab : "board" };
}
function no(e) {
  const t = nt({ board: e.board, tab: e.tab });
  return { path: t, back: { within: t } };
}
const ao = {
  class: "kanban-glyph-sprite",
  "aria-hidden": "true",
  focusable: "false"
}, io = ["id"], oo = /* @__PURE__ */ Ne({
  __name: "GlyphSprite",
  setup(e) {
    return (t, a) => (v(), q("svg", ao, [
      (v(!0), q(Ie, null, De(r(Ya), (n) => (v(), q("symbol", {
        id: r(Vn)(n),
        key: n,
        viewBox: "0 0 24 24"
      }, [
        K(r(Ve), {
          icon: n,
          width: "24",
          height: "24"
        }, null, 8, ["icon"])
      ], 8, io))), 128))
    ]));
  }
}), so = {
  key: 0,
  class: "kx-system-tab-count"
}, ro = /* @__PURE__ */ Ne({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, a) => (v(), X(r(oa), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": a[0] || (a[0] = (n) => t.$emit("update:value", String(n)))
    }, {
      default: Be(() => [
        K(r(ia), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Be(() => [
            (v(!0), q(Ie, null, De(e.items, (n) => (v(), X(r(aa), wn({
              key: n.value,
              value: n.value
            }, { ref_for: !0 }, n.controls ? { "aria-controls": n.controls } : {}), {
              default: Be(() => [
                it(ce(n.label), 1),
                n.count !== void 0 ? (v(), q("b", so, ce(n.count), 1)) : J("", !0)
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
}), lo = { class: "kanban-chrome" }, uo = { class: "kx-head kanban-head" }, co = { class: "kx-head-icon" }, fo = { class: "kx-head-text" }, vo = { class: "kanban-board-picker-actions" }, bo = {
  key: 0,
  role: "alert"
}, mo = ["title"], po = { class: "kx-head-actions kanban-actions" }, ho = /* @__PURE__ */ Ne({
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
    oe(() => a.refreshing, (M, _, B) => {
      if (i.value = !1, !M) return;
      const Y = setTimeout(() => {
        i.value = !0;
      }, 200);
      B(() => clearTimeout(Y));
    }, { immediate: !0 });
    const l = H(() => a.summary ?? "Track and plan issues."), u = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function b() {
      o.value?.hide(), n("create");
    }
    function m(M) {
      o.value?.hide(), n("copy", M);
    }
    function s(M) {
      a.tabs.some((_) => _.value === M) && n("tab", M);
    }
    return (M, _) => (v(), q("div", lo, [
      ee("header", uo, [
        ee("div", co, [
          K(r(Ve), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        ee("div", fo, [
          _[6] || (_[6] = ee("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          K(r(Ct), {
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
            "onUpdate:modelValue": _[3] || (_[3] = (B) => typeof B == "string" && n("select", B))
          }, {
            dropdownicon: Be(() => [
              K(r(Ve), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Be(() => [
              ee("div", vo, [
                e.pageError ? (v(), q("small", bo, ce(e.pageError), 1)) : J("", !0),
                e.hasMore ? (v(), X(r(Fe), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: _[0] || (_[0] = pt((B) => n("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : J("", !0),
                K(r(Fe), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: pt(b, ["stop"])
                }, {
                  icon: Be(() => [
                    K(r(Ve), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (v(), X(r(Fe), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: _[1] || (_[1] = pt((B) => m("board"), ["stop"]))
                }, {
                  icon: Be(() => [
                    K(r(Ve), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : J("", !0),
                e.issueOpen ? (v(), X(r(Fe), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy issue link",
                  onClick: _[2] || (_[2] = pt((B) => m("issue"), ["stop"]))
                }, {
                  icon: Be(() => [
                    K(r(Ve), {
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
          ee("p", {
            class: "kx-head-sub",
            title: l.value
          }, ce(l.value), 9, mo)
        ]),
        ee("div", po, [
          e.active && e.tab === "board" ? (v(), X(r(Fe), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: _[4] || (_[4] = (B) => n("density"))
          }, {
            icon: Be(({ class: B }) => [
              K(r(Ve), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: Qe(B),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : J("", !0),
          At(M.$slots, "filters"),
          e.active ? (v(), X(r(Fe), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: i.value,
            disabled: e.refreshing,
            onClick: _[5] || (_[5] = (B) => n("refresh"))
          }, {
            icon: Be(({ class: B }) => [
              K(r(Ve), {
                icon: "tabler:refresh",
                class: Qe(B),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : J("", !0),
          At(M.$slots, "create-issue")
        ])
      ]),
      K(ro, {
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: a.tabs.map((B) => ({ ...B, controls: e.panel })),
        "onUpdate:value": s
      }, null, 8, ["value", "items"])
    ]));
  }
});
class Pt {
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
const Nn = ["board", "backlog"], go = /* @__PURE__ */ new Set([...Nn, "issue"]);
function wt(e) {
  return e.target.slice(6);
}
function Wn(e, t) {
  if (!t) return [];
  const a = new Set(e?.plugins?.filter((n) => n.active).map((n) => n.plugin));
  return Ht(e?.extensions, t).filter((n) => n.slot === "board_panel" && a.has(n.plugin) && !go.has(wt(n)) && !Ft(wt(n)));
}
function Rt(e, t, a = []) {
  return [...Nn, ...a.map((n) => $t(n)), ...Wn(e, t).map(wt)];
}
const yo = 3;
function wo(e, t, a, n) {
  let o = new Pt(t.boards), i, l;
  const u = St(), b = se([]), m = se(), s = se(), M = se(), _ = se(), B = N(!1), Y = se(), P = N(!1), I = N(!1), w = se(), D = N(!0), G = se([]), Q = N(!1), we = se(), re = H(() => Rt(s.value, m.value?.access, G.value)), ie = /* @__PURE__ */ new Map();
  function ze() {
    const p = m.value?.board_id;
    if (!(!p || !s.value))
      for (ie.delete(p), ie.set(p, { board: m.value, schema: s.value, readView: M.value }); ie.size > yo; ) ie.delete(ie.keys().next().value);
  }
  function pe() {
    b.value = o.boards, D.value = o.hasMore;
  }
  function Oe(p) {
    l !== p && (i?.(), l = p, i = p ? n(p, () => Se(!0, p), () => ke(p)) : void 0);
  }
  function ke(p) {
    m.value?.board_id === p && (u(), ie.delete(p), o.remove(p), pe(), xe(), B.value = !1, Y.value = void 0, P.value = !0);
  }
  function xe() {
    m.value = void 0, s.value = void 0, M.value = void 0, _.value = void 0, Oe();
  }
  async function Se(p = !1, O) {
    const j = e.value, c = u();
    if (!j) {
      xe();
      return;
    }
    const d = O ?? j.board, g = d !== m.value?.board_id || !m.value, T = g && !p && d ? ie.get(d) : void 0;
    g && (ze(), xe()), T && (m.value = T.board, s.value = T.schema, M.value = T.readView, Oe(T.board.board_id), j.board !== T.board.board_id && a({ path: nt(pn(j, T.board.board_id, Rt(T.schema, T.board.access))) })), P.value = !1, Y.value = void 0, B.value = !0;
    const L = p ? new Pt(t.boards) : o;
    let F;
    const te = j.tab === "board" ? "board" : j.tab === "backlog" ? "backlog" : void 0, de = L.resolve(d);
    function Te(he, le) {
      if (!g || T || !te) return;
      const Ee = le(An(te)), me = Ee.then((y) => {
        if (c() && e.value?.tab === te) return Va(t, te, y);
      });
      return Ee.catch(() => {
      }), me.catch(() => {
      }), { board: he, tab: te, view: Ee, page: me };
    }
    const Ce = d ? t.schema(d) : void 0, fe = d && (g && !T || p) ? Vt(t, d) : void 0, Re = d && fe ? Te(d, fe) : void 0;
    Ce?.catch(() => {
    });
    try {
      if (F = await de, !c()) return;
      if (o = L, pe(), !F) {
        d && ie.delete(d), xe(), P.value = !!d;
        return;
      }
      if (F.status && F.status !== "ready") {
        Oe(), m.value = F, s.value = void 0, M.value = void 0;
        return;
      }
      const he = Ce ?? t.schema(F.board_id), le = fe ?? (g && !T || p ? Vt(t, F.board_id) : M.value);
      _.value = Re ?? (le && Te(F.board_id, le)), Oe(F.board_id);
      const Ee = await he;
      if (!c()) return;
      if (M.value = le, m.value = F, s.value = Ee, !T && (!j.board || O && j.board !== F.board_id)) {
        const me = pn(j, F.board_id, Rt(Ee, F.access));
        a({ path: nt(me) });
      }
    } catch (he) {
      if (!c()) return;
      dt(he) ? (d && ie.delete(d), xe(), F && he instanceof Ye && he.status !== 401 ? o.remove(F.board_id) : o = new Pt(t.boards), pe(), P.value = !0) : Y.value = he;
    } finally {
      c() && (B.value = !1);
    }
  }
  async function _e() {
    if (I.value) return;
    const p = o;
    I.value = !0, w.value = void 0;
    try {
      await p.loadMore(), o === p && pe();
    } catch (O) {
      o === p && (w.value = O);
    } finally {
      I.value = !1;
    }
  }
  const ae = St();
  oe(M, async (p) => {
    const O = ae();
    if (G.value = [], Q.value = !1, we.value = void 0, !!p)
      try {
        const j = await p.shared();
        O() && (G.value = j);
      } catch (j) {
        O() && (we.value = j);
      } finally {
        O() && (Q.value = !0);
      }
  }), oe([() => e.value?.board, () => !!e.value], ([p, O]) => {
    (!O || !m.value || p !== m.value.board_id) && Se();
  }, { immediate: !0 }), st(() => {
    u(), i?.();
  });
  function $e(p) {
    !m.value || !re.value.includes(p) || a({ path: nt({ board: m.value.board_id, tab: p }) });
  }
  function W(p, O = m.value?.board_id) {
    O && e.value && a({ path: bn(O, p) });
  }
  let be;
  oe(e, (p, O) => {
    be = O;
  }, { flush: "sync" });
  function Ue() {
    const p = e.value;
    if (!p?.issue) return;
    const O = no(p);
    a(be && !be.issue && nt(be) === O.path ? O : { path: O.path });
  }
  function Je() {
    const p = m.value, O = e.value;
    if (!p || !O) return;
    const j = { ...O, board: p.board_id };
    return {
      board: `${fn}/${nt({ ...j, issue: void 0 })}`,
      issue: j.issue ? `${fn}/${bn(p.board_id, j.issue)}` : void 0
    };
  }
  return {
    boards: b,
    board: m,
    schema: s,
    firstView: _,
    readView: M,
    sharedViews: G,
    sharedLoaded: Q,
    sharedError: we,
    allowedTabs: re,
    loading: B,
    error: Y,
    missing: P,
    paging: I,
    pagingError: w,
    hasMore: D,
    refresh: Se,
    loadMore: _e,
    openTab: $e,
    openIssue: W,
    closeIssue: Ue,
    links: Je,
    select: (p) => p !== m.value?.board_id ? Se(!1, p) : void 0,
    created: (p) => Se(!0, p)
  };
}
const ko = ["data-issue-full", "data-issue-open"], xo = ["inert"], So = ["id", "aria-label"], Mo = {
  key: 0,
  class: "kanban-copy-status",
  role: "status"
}, $o = {
  key: 1,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, Co = {
  key: 2,
  class: "kanban-notice",
  role: "status"
}, Io = {
  key: 3,
  class: "kanban-notice",
  role: "status"
}, _o = {
  key: 4,
  class: "kanban-views"
}, To = {
  key: 5,
  class: "kanban-notice",
  role: "status"
}, qo = {
  key: 0,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, Po = {
  key: 1,
  class: "kanban-notice",
  role: "status"
}, Ro = {
  key: 0,
  class: "kanban-visually-hidden",
  role: "status"
}, Ao = /* @__PURE__ */ Ne({
  __name: "KanbanPage",
  setup(e) {
    const t = ut(() => import("./CreateIssue-DZLib07w.js")), a = ut(() => import("./FieldControl-rmH3fGJB.js")), n = () => import("./IssueDrawer-CGApppRG.js"), o = ut(n), i = ut(() => import("./NewBoardDialog-BSgm_GUO.js")), l = Dn(), u = Wt(), b = Un(), m = N(), s = H((k) => {
      const x = mn(m.value ?? l.value.route, k);
      return x?.board === k?.board && x?.tab === k?.tab && x?.issue === k?.issue ? k : x;
    });
    oe(() => l.value.route, () => {
      m.value = void 0;
    }, { flush: "sync" });
    function M(k) {
      const x = mn(k.path, s.value);
      x?.board && (x.board === s.value?.board || x.board === W.value?.board_id) && (m.value = k.path), b("navigate", k);
    }
    const _ = da((k) => kn.request(k)), B = N(!1), Y = N(!1), P = N(!1), I = N(), w = N(""), D = N(!1), G = N(!1), Q = N(), we = N(), re = N(), ie = N(), ze = N(), pe = N(), Oe = H(() => {
      const k = pe.value?.openedItem;
      return k?.id === s.value?.issue ? k?.state : void 0;
    }), ke = N(), xe = se(), Se = H(() => xe.value?.item === s.value?.issue ? xe.value?.plan : void 0);
    let _e;
    const ae = wo(s, _, M, (k, x, U) => {
      const ne = Cn(async (je) => {
        if (je.revalidate && (await x(), await Xe()), _e !== ne || !de.value) return;
        const rt = Math.max(
          ke.value ?? 0,
          je.minSeq ?? 0,
          je.revalidate ? be.value?.as_of ?? 0 : 0
        ) || void 0;
        je.revalidate && ke.value === rt && pe.value?.refresh(rt), ke.value = rt, await ze.value?.refresh({ ...je, minSeq: rt });
      });
      _e = ne;
      const Ae = In(k, ne, U);
      return () => {
        Ae(), ne.stop(), _e === ne && (_e = void 0, ke.value = void 0, xe.value = void 0);
      };
    }), { boards: $e, board: W, schema: be, firstView: Ue, readView: Je, sharedViews: p, sharedLoaded: O, sharedError: j, allowedTabs: c, loading: d, error: g, missing: T, hasMore: L, paging: F, pagingError: te } = ae, de = H(() => !!s.value && W.value?.board_id === s.value.board && !!be.value), Te = H(() => p.value.find((k) => $t(k) === s.value?.tab)), Ce = H(() => s.value && !c.value.includes(s.value.tab) && !(Ft(s.value.tab) && !O.value) ? s.value.tab : void 0), fe = H(() => s.value?.tab === "board" || s.value?.tab === "backlog" || !!Te.value), Re = N(), he = H(() => de.value && (s.value?.issue || Re.value === W.value?.board_id) ? W.value?.board_id : void 0), le = se(), Ee = H(() => le.value?.board === s.value?.board && le.value?.item.id === s.value?.issue ? le.value : void 0);
    let me, y;
    function h() {
      clearTimeout(y), y = void 0;
    }
    function A(k) {
      if (h(), s.value?.issue) return;
      const x = W.value?.board_id;
      n().catch(() => {
      }), y = setTimeout(() => z(k, x), 80);
    }
    st(h), oe(() => s.value?.tab, h);
    function z(k, x = W.value?.board_id, U) {
      if (!x || x !== W.value?.board_id) return;
      const ne = W.value.access.write;
      if (!U && me?.board === x && me.issue === k && me.writable === ne && me.sequence === ke.value) return;
      const Ae = ya(_, x, k, ne, ke.value, U), je = { board: x, issue: k, writable: ne, sequence: ke.value, result: Ae };
      me = je, Ae.catch(() => {
        me === je && (me = void 0);
      });
    }
    function Me(k, x, U, ne) {
      const Ae = me;
      if (Ae?.board === k && Ae.issue === x && Ae.writable === U && Ae.sequence === ne)
        return Ae.result;
    }
    function qe(k, x) {
      h(), z(k, x), ae.openIssue(k, x);
    }
    function He(k, x) {
      W.value && (le.value = { board: W.value.board_id, item: k, assignee: x }), qe(k.id);
    }
    oe([he, () => s.value?.issue], ([k, x]) => {
      k && x ? z(x, k) : (h(), le.value = void 0);
    }, { flush: "sync" }), oe(() => W.value?.board_id, () => {
      me = void 0;
    }), oe(() => de.value && W.value?.board_id, (k, x, U) => {
      if (!k) return;
      const ne = re.value?.ownerDocument.defaultView;
      if (!ne?.requestIdleCallback) return;
      let Ae = 0, je = !0;
      const rt = ne.requestAnimationFrame(() => {
        Ae = ne.requestIdleCallback(() => {
          n().then(() => {
            je && (Re.value = k);
          }, () => {
          });
        }, { timeout: 600 });
      });
      U(() => {
        je = !1, ne.cancelAnimationFrame(rt), ne.cancelIdleCallback(Ae);
      });
    });
    const We = /* @__PURE__ */ new Map();
    oe(() => W.value?.board_id, () => We.clear()), ga({
      board: H(() => W.value?.board_id),
      schema: be,
      resolve(k) {
        const x = W.value?.board_id;
        if (!x) return Promise.reject(new Error("No board is open."));
        let U = We.get(k);
        return U || (U = _.boardRead(x, "get", { item: { key: k } }).then((ne) => ne.item.id), U.catch(() => We.delete(k)), We.set(k, U)), U;
      }
    });
    const Ke = H(() => W.value ? Ht(be.value?.extensions, W.value.access) : []), f = H(() => Wn(be.value, W.value?.access)), S = H(() => f.value.find((k) => wt(k) === s.value?.tab)), $ = { board: "Board", backlog: "Backlog" }, V = H(() => c.value.map((k) => ({
      value: k,
      label: $[k] ?? p.value.find((x) => $t(x) === k)?.title ?? f.value.find((x) => wt(x) === k)?.title ?? k
    })));
    oe(s, () => {
      G.value = !1, w.value = "";
    }), oe(() => s.value?.issue, (k) => {
      k !== xe.value?.item && (xe.value = void 0);
    });
    let E;
    oe(() => s.value?.issue, (k, x) => {
      if (k && !x) {
        const U = re.value?.getRootNode();
        let ne = U instanceof ShadowRoot || U instanceof Document ? U.activeElement : void 0;
        if (ne && re.value?.contains(ne)) {
          for (; ne.shadowRoot?.activeElement; ) ne = ne.shadowRoot.activeElement;
          ne instanceof HTMLElement && (E = ne);
        }
      } else if (!k) {
        const U = E;
        E = void 0, Xe(() => {
          U?.isConnected && U.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), oe(() => W.value?.board_id, () => {
      P.value = !1, I.value = void 0;
    });
    let C = !1;
    hn(() => {
      C && (_e ? R(void 0, !0) : ae.refresh(!0)), C = !0;
    });
    function R(k, x = !1, U) {
      _e?.invalidate(k, x, U);
    }
    function Z() {
      _e ? R(void 0, !0) : ae.refresh(!0);
    }
    function ue(k) {
      dt(k) && R(void 0, !0);
    }
    function ve({ detail: k, plan: x }) {
      xe.value = { item: k.item.id, plan: x }, He(k.item);
    }
    function ge(k) {
      const { id: x, key: U, type: ne, state: Ae, version: je } = k;
      return { id: x, key: U, type: ne, state: Ae, version: je, values: { title: fa(k) } };
    }
    function Pe(k, x, U) {
      R(x, !1, U), z(k, W.value?.board_id, U), qe(k);
    }
    function Le() {
      I.value = W.value?.board_id, P.value = !0;
    }
    function ye() {
      Y.value = !0, B.value = !0;
    }
    async function Ge(k) {
      const x = ae.links()?.[k];
      if (x)
        try {
          await navigator.clipboard.writeText(new URL(x, document.baseURI).href), w.value = k === "board" ? "Board link copied." : "Issue link copied.";
        } catch {
          w.value = "Could not copy the link.";
        }
    }
    return (k, x) => (v(), q("section", {
      ref_key: "surface",
      ref: Q,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": G.value,
      "data-issue-open": !!(pe.value && s.value?.issue)
    }, [
      K(ho, {
        boards: r($e),
        active: r(W),
        summary: ze.value?.boardSummary,
        tab: s.value?.tab,
        tabs: V.value,
        panel: r(u),
        "has-more": r(L),
        paging: r(F),
        "page-error": r(te) ? r(at)(r(te)).message : void 0,
        "issue-open": !!s.value?.issue,
        compact: D.value,
        refreshing: r(d),
        onSelect: r(ae).select,
        onLoadMore: r(ae).loadMore,
        onCreate: ye,
        onCopy: Ge,
        onTab: r(ae).openTab,
        onDensity: x[1] || (x[1] = (U) => D.value = !D.value),
        onRefresh: Z
      }, gn({ _: 2 }, [
        de.value && fe.value ? {
          name: "filters",
          fn: Be(() => [
            ee("div", {
              ref_key: "filterHost",
              ref: ie,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "0"
        } : void 0,
        de.value && r(W) && r(be) && r(W).access.write ? {
          name: "create-issue",
          fn: Be(() => [
            K(r(Fe), {
              type: "button",
              label: "Create issue",
              onClick: Le
            }, {
              icon: Be(({ class: U }) => [
                K(r(Ve), {
                  icon: "tabler:plus",
                  class: Qe(U),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }),
            I.value === r(W).board_id ? (v(), X(r(t), {
              visible: P.value,
              "onUpdate:visible": x[0] || (x[0] = (U) => P.value = U),
              key: r(W).board_id,
              board: r(W),
              schema: r(be),
              work: r(_),
              onCreated: Pe,
              onDenied: ue
            }, null, 8, ["visible", "board", "schema", "work"])) : J("", !0)
          ]),
          key: "1"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      ee("div", {
        ref_key: "body",
        ref: we,
        class: "kanban-body"
      }, [
        ee("div", {
          ref_key: "main",
          ref: re,
          class: "kanban-main",
          inert: G.value || void 0
        }, [
          ee("div", {
            id: r(u),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": s.value?.tab ?? "Board"
          }, [
            w.value && !s.value?.issue ? (v(), q("div", Mo, ce(w.value), 1)) : J("", !0),
            r(g) ? (v(), q("div", $o, [
              K(r(Ve), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              ee("span", null, ce(r(at)(r(g)).message), 1),
              K(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: x[2] || (x[2] = (U) => r(_e) ? Z() : r(ae).refresh(!0))
              })
            ])) : J("", !0),
            s.value ? r(T) ? (v(), q("div", Io, "This board is no longer available in Kanban.")) : !de.value && r(d) ? (v(), q("div", _o, [
              K(_n, {
                variant: s.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: D.value
              }, null, 8, ["variant", "compact"])
            ])) : r(W) && !r(be) && !r(g) ? (v(), q("div", To, [
              x[9] || (x[9] = it(" Work has not finished setting up this board. ", -1)),
              K(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: x[3] || (x[3] = (U) => r(ae).refresh(!0))
              })
            ])) : !r(W) && !r(g) ? (v(), X(Ot, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: ye
            })) : de.value && s.value && r(W) && r(be) ? (v(), q(Ie, { key: 7 }, [
              (v(), X(Bt, { max: 3 }, [
                (v(), X(r(Xi), {
                  ref_key: "views",
                  ref: ze,
                  key: r(W).board_id,
                  board: r(W),
                  schema: r(be),
                  route: s.value,
                  work: r(_),
                  "first-view": r(Ue),
                  "read-view": r(Je),
                  "shared-view": Te.value,
                  sequence: ke.value,
                  "field-control": r(a),
                  "use-principal-names": r(ha),
                  invalidate: R,
                  compact: D.value,
                  "filter-host": ie.value,
                  "open-issue-state": Oe.value,
                  onOpenIssue: He,
                  onMoveForm: ve,
                  onPrefetchIssue: A,
                  onCancelPrefetch: h
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              s.value && r(Ft)(s.value.tab) && r(j) ? (v(), q("div", qo, [
                ee("span", null, ce(r(at)(r(j)).message), 1),
                K(r(Fe), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: x[4] || (x[4] = (U) => r(ae).refresh(!0))
                })
              ])) : Ce.value ? (v(), q("div", Po, " This view is not enabled for this board. ")) : (v(), X(Bt, {
                key: r(W).board_id,
                max: 2
              }, [
                S.value ? (v(), X(Ca, {
                  key: S.value.id,
                  placement: S.value,
                  board: r(W),
                  sequence: ke.value,
                  onOpen: qe,
                  onChanged: R
                }, null, 8, ["placement", "board", "sequence"])) : J("", !0)
              ], 1024))
            ], 64)) : J("", !0) : (v(), q("div", Co, "This Kanban link is not valid."))
          ], 8, So)
        ], 8, xo),
        s.value?.issue ? (v(), q("div", Ro, ce(w.value), 1)) : J("", !0),
        de.value && s.value && r(W) && r(be) ? (v(), q(Ie, { key: 1 }, [
          he.value ? (v(), X(r(o), {
            ref_key: "drawer",
            ref: pe,
            key: he.value,
            board: r(W),
            schema: r(be),
            work: r(_),
            surface: we.value,
            "initial-issue": Me,
            issue: s.value.issue,
            "summary-item": Ee.value?.item,
            "summary-assignee": Ee.value?.assignee,
            sequence: ke.value,
            "planned-move": Se.value,
            "full-page": G.value,
            "copy-status": w.value,
            onClose: r(ae).closeIssue,
            onOpen: qe,
            onChanged: R,
            onDenied: ue,
            onCopy: x[5] || (x[5] = (U) => Ge("issue")),
            onMoveFinished: x[6] || (x[6] = (U) => xe.value = void 0),
            onFullPage: x[7] || (x[7] = (U) => G.value = U)
          }, {
            extensions: Be(({ issue: U }) => [
              K(r(Zi), {
                board: r(W).board_id,
                item: ge(U),
                placements: Ke.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : J("", !0)
        ], 64)) : J("", !0)
      ], 512),
      K(oo),
      Y.value ? (v(), X(r(i), {
        key: 0,
        visible: B.value,
        "onUpdate:visible": x[8] || (x[8] = (U) => B.value = U),
        work: r(_),
        onCreated: r(ae).created
      }, null, 8, ["visible", "work", "onCreated"])) : J("", !0)
    ], 8, ko));
  }
}), Bo = { rootComponent: Ao, plugins: [Hn] }, cs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: Bo
}, Symbol.toStringTag, { value: "Module" }));
export {
  Tn as A,
  ya as B,
  as as C,
  ts as D,
  St as E,
  rs as F,
  ua as G,
  Ko as H,
  at as I,
  za as J,
  ss as K,
  ai as L,
  cs as M,
  Ye as W,
  ro as _,
  os as a,
  us as b,
  Xo as c,
  pa as d,
  ha as e,
  va as f,
  Qa as g,
  is as h,
  Go as i,
  bn as j,
  fn as k,
  dt as l,
  zt as m,
  Lt as n,
  es as o,
  Et as p,
  ls as q,
  Yo as r,
  Zo as s,
  fa as t,
  Jo as u,
  Qo as v,
  ct as w,
  ns as x,
  oi as y,
  _n as z
};
