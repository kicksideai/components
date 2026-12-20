import { u as ba, a as ja, b as Wa, P as Da } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as je, openBlock as f, createElementBlock as q, createElementVNode as te, createVNode as K, unref as r, toDisplayString as fe, renderSlot as Pt, createTextVNode as it, createCommentVNode as J, createBlock as Z, createSlots as ma, withCtx as Oe, normalizeClass as et, shallowRef as re, ref as j, onScopeDispose as st, shallowReactive as Ua, watch as oe, inject as Ha, provide as Ka, resolveDynamicComponent as pa, Fragment as _e, renderList as Ue, computed as H, onErrorCaptured as Ja, mergeProps as ha, h as Ut, nextTick as Xe, useId as Nt, onMounted as Ga, Teleport as jt, normalizeStyle as dt, isMemoSame as Ya, withDirectives as mt, vShow as wt, withModifiers as bt, defineAsyncComponent as lt, onDeactivated as Xa, onActivated as Za, KeepAlive as Rt } from "vue";
import { api as ga, on as Ht, loadByTagName as ya } from "@wippy-fe/proxy";
import { Icon as ze } from "@iconify/vue";
import Fe from "primevue/button";
import Mt from "primevue/select";
import rt from "primevue/skeleton";
import Qa from "primevue/menu";
import en from "primevue/popover";
import tn from "primevue/tab";
import an from "primevue/tablist";
import nn from "primevue/tabs";
const on = { class: "kx-empty" }, sn = { class: "kx-empty-ico" }, rn = { class: "kx-empty-title" }, ln = {
  key: 0,
  class: "kx-empty-sub"
}, At = /* @__PURE__ */ je({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, n) => (f(), q("div", on, [
      te("div", sn, [
        K(r(ze), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      te("div", rn, fe(e.title), 1),
      e.hint || t.$slots.hint ? (f(), q("p", ln, [
        Pt(t.$slots, "hint", {}, () => [
          it(fe(e.hint), 1)
        ])
      ])) : J("", !0),
      e.cta ? (f(), Z(r(Fe), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, ma({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Oe(({ class: a }) => [
            K(r(ze), {
              icon: e.ctaIcon,
              class: et(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : J("", !0)
    ]));
  }
}), ft = "/api/v1/work", un = "kickside.work.kanban:pack", cn = "kickside.work.kanban:board_app";
class Ye extends Error {
  constructor(t, n) {
    super(n === 403 ? "You do not have access to do that." : n === 404 ? "That board or issue is no longer available." : n ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again."), this.status = n, this.name = "WorkError", this.code = t?.code ?? t?.details?.code ?? t?.kind, this.retryable = t?.retryable ?? t?.details?.retryable ?? (n === void 0 || n >= 500);
  }
  code;
  retryable;
}
function ct(e) {
  return e instanceof Ye && [401, 403, 404].includes(e.status ?? 0);
}
function Do(e, t, n, a) {
  const o = t.trim();
  return {
    title: e.trim(),
    pack: un,
    version: n,
    starter: !1,
    idempotency_key: a,
    ...o ? { declaration: { key_prefix: o } } : {}
  };
}
function dn(e) {
  async function t(a, o, i) {
    let u;
    try {
      u = await e(i === void 0 ? { method: a, url: o } : { method: a, url: o, data: i });
    } catch (b) {
      const v = b?.response;
      throw new Ye(v?.data, v?.status);
    }
    const c = u.data;
    if (c?.success !== !0 || c.data === void 0) throw new Ye(c, 200);
    return c.data;
  }
  function n(a, o, i = {}) {
    return t("post", `${ft}/boards/${encodeURIComponent(a)}/${o}`, i);
  }
  return {
    boards(a) {
      const o = `ui_app=${encodeURIComponent(cn)}&include_counts=false&limit=50`, i = a === void 0 ? "" : "&after=" + encodeURIComponent(a);
      return t("get", `${ft}/boards?${o}${i}`);
    },
    packs: () => t("get", `${ft}/packs`),
    createBoard: (a) => t("post", `${ft}/boards`, a),
    schema: (a) => n(a, "get_schema", { include_extensions: !0 }),
    boardRead: n,
    runView: (a, o) => t("post", `${ft}/views/${encodeURIComponent(a)}/run`, o)
  };
}
const Kt = {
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
function nt(e) {
  const t = e instanceof Ye ? e.code : void 0, n = t && /^[a-zA-Z0-9_]+$/.test(t) ? t : void 0;
  return {
    message: (n && Object.hasOwn(Kt, n) ? Kt[n] : void 0) || e instanceof Error && e.message || "Could not complete this action. Try again.",
    code: n
  };
}
function kt() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
function ut(e) {
  if (Array.isArray(e)) return e;
  if (e === void 0 || Object.keys(e).length === 0) return [];
  throw new Error("Work returned an invalid collection.");
}
function Uo(e, t, n) {
  const a = re([]), o = re(), i = re(), u = j(!1), c = j(!1), b = j(!1), v = kt();
  let s = !1;
  function S() {
    v(), a.value = [], o.value = void 0, i.value = void 0, u.value = !1, c.value = !1, b.value = !1;
  }
  async function T(B = !1) {
    const X = B ? o.value : void 0;
    if (B && (b.value || X === void 0)) return;
    const R = v();
    s = B, b.value = !0, i.value = void 0;
    try {
      const I = await e(X);
      if (!R()) return;
      const g = new Map((B ? a.value : []).map((W) => [t(W), W]));
      for (const W of ut(I.rows)) g.set(t(W), W);
      a.value = Array.from(g.values()), o.value = I.after, c.value = I.incomplete === !0, u.value = !0;
    } catch (I) {
      if (!R()) return;
      ct(I) && (a.value = [], o.value = void 0, u.value = !1, c.value = !1, n?.(I)), i.value = I;
    } finally {
      R() && (b.value = !1);
    }
  }
  return st(S), { rows: a, after: o, error: i, pending: b, loaded: u, incomplete: c, reset: S, load: T, retry: () => T(s) };
}
const Ho = 20, Ko = ["description", "acceptance_criteria"], wa = ["title", "name", "description", "assignee", "priority", "story_points", "due_date"];
function Jo(e) {
  return e.compiled;
}
function fn(e) {
  const t = e.values.title ?? e.values.name;
  return typeof t == "string" && t ? t : e.key;
}
function Go(e, t) {
  const n = e.processes.find((o) => o.id === e.item_types.find((i) => i.id === t.type)?.process), a = (o) => n?.states.find((i) => i.id === o)?.name ?? o.replaceAll("_", " ");
  return typeof t.state == "string" ? a(t.state) : Object.values(t.state).map(a).join(", ");
}
function vn(e, t, n = []) {
  const a = new Map(e.fields.map((i) => [i.code, i])), o = /* @__PURE__ */ new Set([...n, ...wa, ...t?.fields ?? []]);
  return Array.from(o).flatMap((i) => {
    const u = a.get(i);
    return u && t?.fields.includes(i) ? [u] : [];
  });
}
function Yo(e, t) {
  const n = e.item_types.find((i) => i.id === t.type), o = e.processes.find((i) => i.id === n?.process)?.states.find((i) => i.id === t.state)?.require;
  return vn(e, n, o).filter((i) => Object.hasOwn(t.value_states, i.code));
}
function Xo(e) {
  return wa.includes(e.code);
}
function Bt(e) {
  return e != null && e !== "" && (!Array.isArray(e) || e.length > 0);
}
function Zo(e, t, n, a) {
  const o = t.access.write && ut(t.transitions).find((v) => v.id === n && v.region === a);
  if (!o) return;
  const i = e.item_types.find((v) => v.id === t.item.type), c = e.processes.find((v) => v.id === i?.process)?.states.find((v) => v.id === o.to), b = new Set([...ut(o.require), ...c?.require ?? []].filter((v) => !Bt(t.item.values[v])));
  return e.fields.filter((v) => b.has(v.code) && t.field_edit?.[v.code] !== "field_denied" && (t.field_edit?.[v.code] === "editable" || v.transition_only));
}
function bn(e, t) {
  if (t === "gate" && e.id !== "reject") return "Finish the required review before moving this issue.";
  if (t === "parallel") return "Complete the required workflow branches before moving this issue.";
  const n = e.when;
  if (n?.rel === "blocks" && n.dir === "inward" && n.where?.field === "category" && n.where.op === "nin" && n.where.value?.length === 2 && n.where.value.includes("completed") && n.where.value.includes("canceled")) {
    if (n.q === "some") return "Link an open blocker to use this transition.";
    if (n.q === "none") return "Resolve or remove open blockers before using this transition.";
  }
  return "The current workflow rules or destination capacity block this transition.";
}
function Qo(e, t) {
  if (!t.access.write) return [];
  const { type: n, state: a } = t.item, o = e.processes.find((s) => s.id === e.item_types.find((S) => S.id === n)?.process), i = ut(o?.transitions), u = ut(t.transitions).filter((s) => !i.some((S) => S.id === s.id && S.preparer)), c = u.map((s) => ({ edge: s }));
  if (!o) return c;
  const b = new Set(o.states.flatMap(({ run: s }) => [s?.on_pass, s?.on_fail, s?.on_cancel, s?.on_exhausted])), v = typeof a == "string" ? [[void 0, a]] : Object.entries(a);
  for (const [s, S] of v) {
    const T = o.states.find((B) => B.id === S)?.kind;
    for (const B of i)
      B.preparer || B.people === !1 || B.people !== !0 && (B.auto || b.has(B.id)) || !B.any && !ut(B.from).includes(S) || u.some((R) => R.id === B.id && R.region === s) || c.push({ edge: { ...B, region: s }, reason: bn(B, T) });
  }
  return c;
}
function es(e, t, n) {
  const a = {}, o = [];
  for (const i of n) {
    const u = t[i];
    JSON.stringify(u) !== JSON.stringify(e[i]) && (Bt(u) ? a[i] = u : Bt(e[i]) && o.push(i));
  }
  return { ...Object.keys(a).length ? { values: a } : {}, ...o.length ? { clear: o } : {} };
}
function ts(e, t, n) {
  return n.filter((a) => !a.kind.startsWith("comment") && !(a.field && a.seq === t.created_seq)).map((a) => ({ entry: a, field: a.field ? e.fields.find((o) => o.code === a.field) : void 0 }));
}
class ka extends Ye {
  constructor(t, n) {
    super({ code: t?.code ?? n, retryable: !1 }, 200), this.finding = t;
  }
}
function mn(e) {
  const t = e.outcomes.find((n) => n.rolled_back || !["applied", "unchanged"].includes(n.status));
  if (t || !e.applied && !e.outcomes.length) {
    const n = e.outcomes.find((a) => a.findings?.length && !a.rolled_back) ?? t;
    throw new ka(n?.findings?.[0], n?.status);
  }
  return e;
}
const Jt = {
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
function as(e, t) {
  const n = nt(e), a = n.code, o = e instanceof ka && t?.fields.find((u) => u.code === e.finding?.field), i = a && Object.hasOwn(Jt, a) ? Jt[a] : n.message;
  return { code: a, message: o ? `${o.title}. ${i}` : i };
}
class ns {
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
function pn(e) {
  if (e && typeof e == "object" && "kind" in e && "id" in e) return e;
}
function Gt(e) {
  const t = typeof e == "string" ? { kind: "user", id: e } : pn(e);
  if (t?.id && (t.kind === "user" || t.kind === "group")) return { type: t.kind, id: t.id };
}
function hn(e) {
  const t = Ua(/* @__PURE__ */ new Map()), n = (o) => o.type + ":" + o.id, a = /* @__PURE__ */ new Set();
  return oe(e, async (o) => {
    const i = /* @__PURE__ */ new Map();
    for (const c of o.flatMap((b) => Array.isArray(b) ? b : [b])) {
      const b = Gt(c);
      b && !t.has(n(b)) && !a.has(n(b)) && i.set(n(b), b);
    }
    const u = Array.from(i.keys());
    for (const c of u) a.add(c);
    for (let c = 0; c < u.length; c += 50) {
      const b = u.slice(c, c + 50);
      try {
        const { data: v } = await ga.post("/api/v1/principals/resolve", { refs: b.map((s) => i.get(s)) });
        if (!v?.success || !Array.isArray(v.principals)) continue;
        for (const s of v.principals)
          b.includes(n(s)) && s.label && s.label !== s.id && t.set(n(s), s.label);
      } catch {
      } finally {
        for (const v of b) a.delete(v);
      }
    }
  }, { immediate: !0 }), (o) => {
    const i = Gt(o);
    return i ? t.get(n(i)) : void 0;
  };
}
const xa = Symbol("kanban-markdown");
function gn(e) {
  Ka(xa, e);
}
function is() {
  const e = Ha(xa);
  if (!e) throw new Error("Markdown content renders inside the Kanban page.");
  return e;
}
function yn(e, t, n, a = !1, o, i) {
  return e.boardRead(t, "get", {
    item: { id: n },
    ...a ? { include: ["transitions"] } : {},
    ...o === void 0 ? {} : { min_seq: o },
    ...i ? { token: i } : {}
  });
}
async function os(e, t, n) {
  return wn(await e.boardRead(t, "query", n));
}
function wn(e) {
  if (e.reindexing || e.incomplete) throw new Ye({ code: "work_read_incomplete" }, 503);
  return { rows: e.items, after: e.after, incomplete: e.incomplete };
}
function ss(e, t, n) {
  return e.boardRead(t, "apply", { ...n, mode: "atomic" }).then(mn);
}
function Sa(e) {
  let t, n, a = !1, o = !1, i = !1, u = !1, c = -1 / 0, b;
  function v() {
    u || i || !o || b !== void 0 || (b = setTimeout(async () => {
      b = void 0, o = !1, i = !0, c = Date.now();
      const T = { minSeq: t, revalidate: a, ...n ? { token: n.value } : {} };
      n = void 0, a = !1;
      try {
        await e(T);
      } finally {
        i = !1, v();
      }
    }, Math.max(0, 1e3 - (Date.now() - c))));
  }
  function s(T, B = !1, X) {
    T !== void 0 && (!Number.isSafeInteger(T) || T < 0) || !B && !X && T !== void 0 && t !== void 0 && T <= t || (X && (T ?? 0) >= (n?.seq ?? 0) && (n = { value: X, seq: T ?? 0 }), a ||= B, T !== void 0 && (t = Math.max(t ?? 0, T)), o = !0, v());
  }
  function S() {
    u = !0, clearTimeout(b);
  }
  return { invalidate: s, stop: S };
}
function Ma(e, t) {
  const n = () => t.invalidate(void 0, !0), a = Ht("component." + e, n), o = Ht("@reconnect", n);
  return () => {
    a(), o();
  };
}
const kn = {
  key: 1,
  class: "kanban-plugin-state",
  role: "status"
}, xn = {
  key: 2,
  class: "kanban-plugin-state",
  role: "status"
}, Sn = /* @__PURE__ */ je({
  __name: "BoardPanel",
  props: {
    placement: {},
    board: {},
    sequence: {}
  },
  emits: ["open", "changed"],
  setup(e, { emit: t }) {
    const n = e, a = t, o = j(), i = j(!1), u = j(!1);
    oe(() => n.placement.tag, async (v, s, S) => {
      let T = !0;
      if (S(() => {
        T = !1;
      }), o.value = void 0, u.value = !1, i.value = !!v, !!v)
        try {
          await ya(v), T && (o.value = v);
        } catch {
          T && (u.value = !0);
        } finally {
          T && (i.value = !1);
        }
    }, { immediate: !0 });
    function c(v) {
      typeof v.detail?.itemId == "string" && v.detail.itemId && a("open", v.detail.itemId);
    }
    function b(v) {
      const s = v.detail?.seq;
      a("changed", typeof s == "number" && Number.isSafeInteger(s) && s >= 0 ? s : void 0);
    }
    return (v, s) => o.value && !u.value ? (f(), Z(pa(o.value), {
      key: 0,
      class: "kanban-board-panel",
      "^board-id": e.board.board_id,
      "^can-write": String(e.board.access.write),
      "^sequence": e.sequence,
      onIssueOpen: c,
      onBoardChanged: b,
      onError: s[0] || (s[0] = (S) => u.value = !0)
    }, null, 40, ["^board-id", "^can-write", "^sequence"])) : i.value ? (f(), q("p", kn, "Loading " + fe(e.placement.title) + "…", 1)) : (f(), q("p", xn, fe(e.placement.title) + " is temporarily unavailable.", 1));
  }
}), Mn = ["data-variant"], $n = { class: "kanban-visually-hidden" }, Cn = {
  key: 0,
  class: "kanban-skeleton-board",
  "aria-hidden": "true"
}, In = { class: "kanban-column-head" }, Tn = { class: "kanban-skeleton-cards" }, _n = {
  key: 1,
  class: "kanban-skeleton-issue",
  "aria-hidden": "true"
}, qn = {
  key: 2,
  class: "kanban-skeleton-rows",
  "aria-hidden": "true"
}, $a = /* @__PURE__ */ je({
  __name: "KanbanSkeleton",
  props: {
    variant: {},
    label: {},
    compact: { type: Boolean },
    rows: { default: 5 }
  },
  setup(e) {
    return (t, n) => (f(), q("div", {
      class: "kanban-skeleton",
      "data-variant": e.variant,
      role: "status"
    }, [
      te("span", $n, fe(e.label), 1),
      e.variant === "board" ? (f(), q("div", Cn, [
        (f(), q(_e, null, Ue(5, (a) => te("div", {
          key: a,
          class: "kanban-skeleton-lane"
        }, [
          te("div", In, [
            K(r(rt), {
              animation: "none",
              width: "34%",
              height: "12px"
            })
          ]),
          te("div", Tn, [
            (f(), q(_e, null, Ue(4, (o) => K(r(rt), {
              key: o,
              class: "kanban-skeleton-card",
              animation: "none",
              height: e.compact ? "60px" : "80px"
            }, null, 8, ["height"])), 64))
          ])
        ])), 64))
      ])) : e.variant === "issue" ? (f(), q("div", _n, [
        K(r(rt), {
          animation: "none",
          width: "88%",
          height: "48px"
        }),
        (f(), q(_e, null, Ue(6, (a) => K(r(rt), {
          key: a,
          animation: "none",
          width: "65%",
          height: "28px"
        })), 64)),
        K(r(rt), {
          animation: "none",
          width: "100%",
          height: "58px"
        })
      ])) : (f(), q("div", qn, [
        (f(!0), q(_e, null, Ue(e.rows, (a) => (f(), Z(r(rt), {
          key: a,
          animation: "none",
          height: "28px"
        }))), 128))
      ]))
    ], 8, Mn));
  }
});
function $t(e) {
  return Array.isArray(e) ? e : [];
}
function Pn(e) {
  const n = (e?.view.where && "and" in e.view.where ? e.view.where.and : [e?.view.where]).find((a) => a && "field" in a && a.field === "type");
  if (n && "value" in n) {
    if (n.op === "in" && Array.isArray(n.value)) return new Set(n.value);
    if (n.op === "eq") return /* @__PURE__ */ new Set([n.value]);
  }
}
function Yt(e, t) {
  const n = Pn(t), a = $t(e.compiled.item_types).filter((s) => n ? n.has(s.id) : !s.plugin), o = new Set(a.map((s) => s.process)), i = $t(e.compiled.processes), u = /* @__PURE__ */ new Set(), c = i.filter((s) => o.has(s.id)).flatMap((s) => s.states).filter((s) => !u.has(s.id) && !!u.add(s.id)), b = $t(e.compiled.fields), v = b.find((s) => s.code === "priority");
  return {
    itemTypes: a,
    statuses: c,
    fields: b,
    definitions: i,
    typeLabels: Object.fromEntries(a.map((s) => [s.id, s.title])),
    statusLabels: Object.fromEntries(c.map((s) => [s.id, s.name || s.id])),
    priorityLabels: Object.fromEntries((v?.options ?? []).map((s) => [s.id, s.label ?? s.id]))
  };
}
function Rn(e) {
  return ["key", "number"].includes(e.index) && e.access?.read === void 0;
}
function Ca(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" || e?.category === "done" || e?.id === "done" ? "success" : e?.category === "started" ? "info" : "secondary";
}
function Ot(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return;
  const { kind: t, id: n } = e;
  if ((t === "user" || t === "group") && typeof n == "string") return { kind: t, id: n };
}
const Ct = /* @__PURE__ */ new Map();
function An(e) {
  let t = Ct.get(e);
  return t || (t = ya(e).catch((n) => {
    throw Ct.delete(e), n;
  }), Ct.set(e, t)), t;
}
const xt = /* @__PURE__ */ je({
  __name: "ExtensionElement",
  props: {
    placement: {},
    input: {}
  },
  emits: ["filter"],
  setup(e, { emit: t }) {
    const n = e, a = t, o = j(), i = j(!1), u = H(() => Object.fromEntries(Object.entries(n.input).map(([c, b]) => [
      "^" + c,
      b != null && typeof b == "object" ? JSON.stringify(b) : b
    ])));
    return oe(() => n.placement.tag, async (c, b, v) => {
      let s = !0;
      if (v(() => {
        s = !1;
      }), o.value = void 0, i.value = !1, !!c)
        try {
          await An(c), s && (o.value = c);
        } catch {
          s && (i.value = !0);
        }
    }, { immediate: !0 }), Ja(() => (i.value = !0, !1)), (c, b) => o.value && !i.value ? (f(), Z(pa(o.value), ha({ key: 0 }, u.value, {
      onWorkFilter: b[0] || (b[0] = (v) => a("filter", v.detail))
    }), null, 16)) : J("", !0);
  }
}), Bn = [{ field: "rank" }], pt = 20, Ia = 10, Ta = 25;
function Wt(...e) {
  const t = e.flatMap((n) => n ? "and" in n ? n.and : [n] : []);
  return t.length > 1 ? { and: t } : t[0];
}
function Xt(e, t) {
  const { where: n, scopes: a, order: o } = e.view, i = Wt(n, ...t.map((c) => c.where)), u = [...a ?? [], ...t.flatMap((c) => c.scope ? [c.scope] : [])];
  return {
    ...i ? { where: i } : {},
    ...u.length ? { scopes: u } : {},
    order: o ?? Bn
  };
}
function Zt(e, t, n, a) {
  return JSON.stringify([e, t, n.view_id, n.view, a]);
}
function Qt(e, t, n, a = pt) {
  return {
    ...e,
    where: Wt(e.where, { field: "state", op: "eq", value: t.state }, t.lane),
    after: t.after,
    min_seq: n,
    limit: a
  };
}
const On = /* @__PURE__ */ new Set(["kanban_list", "kanban_table"]), _a = "view-";
function St(e) {
  const t = _a + e.view_id;
  return /^[a-z][a-z0-9_-]*$/.test(t) ? t : void 0;
}
function Lt(e) {
  return e.startsWith(_a);
}
function Et(e, t) {
  const n = /* @__PURE__ */ new Map(), a = [];
  let o, i = !1, u;
  async function c() {
    const s = await e.boardRead(t, "list_views", { limit: 50, after: o });
    for (const S of Array.isArray(s.views) ? s.views : []) {
      if (!("view" in S)) continue;
      const T = S.view?.type;
      (T === "kanban_board" || T === "kanban_backlog") && !n.has(T) && n.set(T, S), On.has(T) && !S.view.boards && St(S) && a.push(S);
    }
    o = s.after, i = !o;
  }
  async function b() {
    u ??= c().finally(() => {
      u = void 0;
    }), await u;
  }
  async function v(s) {
    for (; !n.has(s) && !i; ) await b();
    const S = n.get(s);
    if (S) {
      if (S.view.boards || s === "kanban_board" && S.view.group_by !== "state")
        throw new Error("This saved view no longer selects a single Kanban board.");
      return S;
    }
    throw new Error(s === "kanban_board" ? "This board needs a shared Board view." : "This board needs a shared Backlog view.");
  }
  return Object.assign(v, {
    async shared() {
      for (; !i; ) await b();
      return [...a];
    }
  });
}
function qa(e) {
  return e === "board" ? "kanban_board" : "kanban_backlog";
}
function Ln(e, t, n) {
  if (!(t === "backlog" && n.view.group_by))
    return e.runView(n.view_id, { limit: t === "board" ? Ia : Ta });
}
function yt(e) {
  if (e.reindexing) throw new Error("Work is indexing this view. Try again shortly.");
  if (e.incomplete || e.group_limited) throw new Error("Work could only read part of this view. Try narrowing the filters.");
  return e;
}
function En(e, t, n, a) {
  return e.boardRead(t, "get", { item: { id: n }, include: a });
}
function Ft(e) {
  return typeof e.values.title == "string" ? e.values.title : e.key;
}
const Fn = /^[a-z][a-z0-9._]*-[a-z0-9._-]*$/, Pa = /^[a-zA-Z0-9_.-]+(?::[a-zA-Z0-9_.-]+)*$/, Vn = ["card_badge", "drawer_panel", "board_panel", "filter"], zn = ["read", "write", "delete", "admin"], Nn = /* @__PURE__ */ new Set(["eq", "neq", "in", "nin", "lt", "lte", "gt", "gte", "has", "is_null", "starts_with", "contains"]);
function tt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ze(e) {
  return typeof e == "string" && e.length <= 255 && !!e.trim() && !e.includes("\0");
}
function jn(e) {
  return !tt(e) || !Ze(e.id) || !Pa.test(e.id) || !Ze(e.title) || !Ze(e.plugin) || !Ze(e.slot) || !Vn.includes(e.slot) || !Ze(e.access) || !zn.includes(e.access) || !Number.isSafeInteger(e.order) || !Ze(e.target) || (e.slot !== "filter" || e.tag !== void 0) && (!Ze(e.tag) || !Fn.test(e.tag)) ? !1 : e.slot === "filter" ? /^(field|scope|operand):[\w.:-]+$/.test(e.target) : e.slot === "board_panel" ? /^board:[a-z][a-z0-9_-]*$/.test(e.target) : /^item(?::[\w.-]+)?$/.test(e.target);
}
function Dt(e, t) {
  if (!t.read || !Array.isArray(e)) return [];
  const n = e.filter(jn).sort((i, u) => i.order - u.order || (i.id < u.id ? -1 : i.id === u.id ? 0 : 1)), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  return n.filter((i) => {
    const u = i.slot === "board_panel" ? i.target : i.id, c = a.get(i.slot) ?? 0;
    return !t[i.access] || o.has(u) || c >= 16 ? !1 : (o.add(u), a.set(i.slot, c + 1), !0);
  });
}
function Ra(e, t) {
  const n = e.filter((a) => a.slot === "card_badge" && Aa(a, t));
  return { visible: n.slice(0, 2), overflow: n.slice(2) };
}
function Aa(e, t) {
  return e.target === "item" || e.target === "item:" + t;
}
function Wn(e, t) {
  return {
    panels: e.filter((n) => n.slot === "drawer_panel" && Aa(n, t)),
    badges: Ra(e, t).overflow
  };
}
function Ba(e) {
  return { id: e.id, key: e.key, type: e.type, state: e.state, title: Ft(e) };
}
function ht(e, t = 0) {
  return e === null || typeof e == "boolean" || typeof e == "string" ? !0 : typeof e == "number" ? Number.isFinite(e) : t >= 3 ? !1 : Array.isArray(e) ? e.length <= 100 && e.every((n) => ht(n, t + 1)) : tt(e) && Object.entries(e).length <= 16 && Object.entries(e).every(([n, a]) => /^[a-zA-Z][\w]*$/.test(n) && ht(a, t + 1));
}
function Dn(e, t) {
  if (e.slot !== "filter" || !tt(t)) return;
  const n = e.target.indexOf(":"), a = e.target.slice(0, n), o = e.target.slice(n + 1);
  if (a === "scope")
    return t.id !== o || !tt(t.where) || !ht(t.where) || Object.keys(t).length !== 2 || !Object.values(t.where).every(tt) ? void 0 : { scope: { id: o, where: t.where } };
  if (!(Object.keys(t).length !== 3 || !Ze(t.field) || !Pa.test(t.field) || !Ze(t.op) || !Nn.has(t.op))) {
    if (a === "field" && t.field === o && ht(t.value))
      return { where: { field: o, op: t.op, value: t.value } };
    if (a === "operand" && tt(t.value) && Object.keys(t.value).length === 1) {
      const i = t.value.$operand;
      return !tt(i) || i.id !== o || !ht(i) ? void 0 : { where: { field: t.field, op: t.op, value: { $operand: i } } };
    }
  }
}
const Oa = {
  epic: "tabler:bolt",
  story: "tabler:bookmark",
  task: "tabler:square-check",
  bug: "tabler:bug",
  sub_task: "tabler:subtask"
}, Vt = {
  highest: "tabler:chevrons-up",
  high: "tabler:chevron-up",
  medium: "tabler:equal",
  low: "tabler:chevron-down",
  lowest: "tabler:chevrons-down"
};
function Un(e) {
  return Oa[e] ?? "tabler:point";
}
const ea = ["blue", "violet", "amber", "success", "info"];
function ta(e) {
  let t = 0;
  for (const n of e) t = Math.imul(t, 31) + n.charCodeAt(0) | 0;
  return ea[Math.abs(t) % ea.length];
}
function Hn(e) {
  return e?.trim().split(/\s+/).slice(0, 2).map((t) => Array.from(t)[0]).join("").toUpperCase();
}
const Kn = [
  .../* @__PURE__ */ new Set([
    ...Object.values(Oa),
    ...Object.values(Vt),
    "tabler:point",
    "tabler:flag",
    "tabler:user",
    "tabler:grip-vertical"
  ])
];
function La(e) {
  return "kanban-glyph-" + e.replace(/[^a-z0-9]+/gi, "-");
}
const ot = ({ name: e }) => Ut(
  "svg",
  { class: "kanban-glyph", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" },
  [Ut("use", { href: "#" + La(e) })]
);
ot.props = ["name"];
const Jn = {
  key: 0,
  class: "kanban-person"
}, Gn = ["title", "aria-label"], Yn = /* @__PURE__ */ je({
  __name: "IssueAssignee",
  props: {
    id: {},
    name: {},
    text: { type: Boolean }
  },
  setup(e) {
    const t = e, n = H(() => t.name || "Assigned"), a = H(() => Hn(t.name));
    return (o, i) => e.text ? (f(), q("span", Jn, [
      te("span", {
        class: et(["kanban-assignee", "kanban-tone-" + r(ta)(e.id)]),
        "aria-hidden": "true"
      }, [
        a.value ? (f(), q(_e, { key: 0 }, [
          it(fe(a.value), 1)
        ], 64)) : (f(), Z(r(ot), {
          key: 1,
          name: "tabler:user"
        }))
      ], 2),
      te("span", null, fe(n.value), 1)
    ])) : (f(), q("span", {
      key: 1,
      class: et(["kanban-assignee", "kanban-tone-" + r(ta)(e.id)]),
      title: n.value,
      role: "img",
      "aria-label": n.value
    }, [
      a.value ? (f(), q(_e, { key: 0 }, [
        it(fe(a.value), 1)
      ], 64)) : (f(), Z(r(ot), {
        key: 1,
        name: "tabler:user"
      }))
    ], 10, Gn));
  }
}), Xn = {
  key: 0,
  class: "kanban-priority-label"
}, Zn = ["data-priority"], Qn = ["data-priority", "aria-label", "title"], ei = /* @__PURE__ */ je({
  __name: "IssuePriority",
  props: {
    priority: {},
    label: {},
    text: { type: Boolean }
  },
  setup(e) {
    return (t, n) => e.text ? (f(), q("span", Xn, [
      te("span", {
        class: "kanban-card-priority",
        "data-priority": e.priority,
        "aria-hidden": "true"
      }, [
        K(r(ot), {
          name: r(Vt)[e.priority] ?? "tabler:flag"
        }, null, 8, ["name"])
      ], 8, Zn),
      it(" " + fe(e.label ?? e.priority), 1)
    ])) : (f(), q("span", {
      key: 1,
      class: "kanban-card-priority",
      role: "img",
      "data-priority": e.priority,
      "aria-label": "Priority: " + (e.label ?? e.priority),
      title: "Priority: " + (e.label ?? e.priority)
    }, [
      K(r(ot), {
        name: r(Vt)[e.priority] ?? "tabler:flag"
      }, null, 8, ["name"])
    ], 8, Qn));
  }
}), ti = ["data-type", "aria-label", "title"], ai = /* @__PURE__ */ je({
  __name: "IssueType",
  props: {
    type: {},
    label: {}
  },
  setup(e) {
    return (t, n) => (f(), q("span", {
      class: "kanban-card-type",
      role: "img",
      "data-type": e.type,
      "aria-label": e.label ?? e.type,
      title: e.label ?? e.type
    }, [
      K(r(ot), {
        name: r(Un)(e.type)
      }, null, 8, ["name"])
    ], 8, ti));
  }
}), ni = ["data-key", "data-card-id", "data-compact", "aria-busy"], ii = ["tabindex", "aria-label", "title"], oi = { dir: "auto" }, si = { class: "kanban-card-meta" }, ri = { class: "kanban-card-key" }, li = {
  key: 1,
  class: "kanban-card-badges"
}, ui = ["title"], ci = ["title"], di = { key: 0 }, fi = ["title", "aria-label"], vi = ["tabindex", "aria-label", "aria-describedby", "disabled"], aa = /* @__PURE__ */ je({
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
    const n = e, a = t, o = H(() => Ft(n.item)), i = H(() => Ra(n.placements, n.item.type).visible), u = H(() => typeof n.item.values.priority == "string" ? n.item.values.priority : void 0), c = H(() => Ot(n.item.values.assignee)), b = H(() => {
      const v = n.item.values.labels;
      return Array.isArray(v) ? v.filter((s) => typeof s == "string") : [];
    });
    return (v, s) => (f(), q("article", {
      class: "kanban-card kx-card",
      "data-key": e.item.key,
      "data-card-id": e.item.id,
      "data-compact": e.compact || void 0,
      "aria-busy": e.pending || void 0,
      onPointerenter: s[6] || (s[6] = (S) => a("prefetch")),
      onPointerleave: s[7] || (s[7] = (S) => a("cancelPrefetch"))
    }, [
      te("button", {
        type: "button",
        class: "kanban-card-title kx-focus-outline",
        tabindex: e.tabIndex,
        "aria-label": e.item.key + " " + o.value,
        title: o.value,
        onFocus: s[0] || (s[0] = (S) => {
          a("focus"), a("prefetch");
        }),
        onBlur: s[1] || (s[1] = (S) => a("cancelPrefetch")),
        onClick: s[2] || (s[2] = (S) => a("open"))
      }, [
        te("span", oi, fe(o.value), 1)
      ], 40, ii),
      te("div", si, [
        K(ai, {
          type: e.item.type,
          label: e.context.typeLabels[e.item.type]
        }, null, 8, ["type", "label"]),
        te("span", ri, fe(e.item.key), 1),
        u.value ? (f(), Z(ei, {
          key: 0,
          priority: u.value,
          label: e.context.priorityLabels[u.value]
        }, null, 8, ["priority", "label"])) : J("", !0),
        i.value.length || b.value.length || e.parent ? (f(), q("div", li, [
          e.parent ? (f(), q("span", {
            key: 0,
            class: "kanban-card-chip kx-tag-sm kx-tone-violet",
            "data-parent": "",
            title: "Parent: " + e.parent.key + " " + r(Ft)(e.parent)
          }, [
            te("span", null, fe(e.parent.key), 1)
          ], 8, ui)) : b.value.length ? (f(), q("span", {
            key: 1,
            class: "kanban-card-chip kx-tag-sm kx-tone-neutral",
            title: "Labels: " + b.value.join(", ")
          }, [
            te("span", null, fe(b.value[0]), 1),
            b.value.length > 1 ? (f(), q("b", di, "+" + fe(b.value.length - 1), 1)) : J("", !0)
          ], 8, ci)) : J("", !0),
          (f(!0), q(_e, null, Ue(i.value, (S) => (f(), Z(xt, {
            key: S.id,
            placement: S,
            input: { item: r(Ba)(e.item) }
          }, null, 8, ["placement", "input"]))), 128))
        ])) : J("", !0),
        typeof e.item.values.story_points == "number" ? (f(), q("span", {
          key: 2,
          class: "kanban-points",
          title: e.item.values.story_points + " story points",
          "aria-label": e.item.values.story_points + " story points"
        }, fe(e.item.values.story_points), 9, fi)) : J("", !0),
        c.value ? (f(), Z(Yn, {
          key: 3,
          id: c.value.id,
          name: e.person
        }, null, 8, ["id", "name"])) : J("", !0)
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
        onPointerdown: s[3] || (s[3] = (S) => a("pointer", S)),
        onKeydown: s[4] || (s[4] = (S) => a("pickup", S)),
        onClick: s[5] || (s[5] = (S) => a("menu", S))
      }, [
        K(r(ot), { name: "tabler:grip-vertical" })
      ], 40, vi)) : J("", !0)
    ], 40, ni));
  }
}), Ea = 8, bi = 18;
function Fa(e, t, n, a, o, i) {
  const u = Math.max(0, Math.floor(e / n) - 1), c = Math.min(a, u + o, Math.ceil((e + t) / n) + 1);
  return Array.from({ length: Math.max(0, c - u) }, (v, s) => s + u);
}
function mi(e, t, n, a, o) {
  return Fa(e, t, n, a, Ea);
}
function pi(e, t, n, a, o) {
  return Fa(e, t, n, a, bi);
}
function hi(e, t, n, a, o, i = "after") {
  if (e === o) return;
  const u = a.filter((S) => S !== e), c = o === void 0 ? -1 : u.indexOf(o);
  if (o !== void 0 && c < 0) return;
  const b = c < 0 ? u.length : c + (i === "after" ? 1 : 0), v = u[b], s = u[b - 1];
  if (!(t === n && (a.indexOf(e) === b || !v && !s)))
    return { item: e, source: t, target: n, ...s ? { after: s } : {}, ...v ? { before: v } : {} };
}
const Qe = (e, t, n) => Math.max(t, Math.min(n, e)), vt = ({ x: e, y: t }) => "translate3d(" + e + "px," + t + "px,0)", It = (e) => ({ x: e.clientX, y: e.clientY });
function na(e, t, n) {
  const a = Math.min(48, (n - t) / 3);
  return e < t + a ? -Math.round(18 * Qe((t + a - e) / a, 0, 1)) : e > n - a ? Math.round(18 * Qe((e - n + a) / a, 0, 1)) : 0;
}
function gi(e) {
  const t = re(), n = j(), a = re(), o = re(), i = j(!1), u = j(""), c = j(!1);
  let b, v = 0, s, S, T, B, X = !1;
  const R = (l) => e.columns().find((m) => m.id === l), I = (l) => e.columns().findIndex((m) => m.id === l), g = (l) => e.columnElement(I(l))?.querySelector(".kanban-column-body");
  function W(l) {
    T = l, n.value ? n.value.style.transform = vt(l) : o.value && (o.value = { ...o.value, transform: vt(l) });
  }
  function G(l) {
    T = { x: l.left, y: l.top }, o.value = { width: l.width + "px", height: l.height + "px", transform: vt(T) };
  }
  function ee(l) {
    const m = t.value;
    !m || m.target.column === l.column && m.target.row === l.row || (t.value = { ...m, target: l }, m.target.column !== l.column && e.hold([.../* @__PURE__ */ new Set([m.source.column, l.column])]), u.value = R(l.column)?.title + ", position " + (l.row + 1) + ".");
  }
  function ye(l, m, p, L) {
    t.value = { item: l, source: m, target: m, keyboard: L }, a.value = l, G(p), e.hold([m.column]), u.value = "Picked up " + l.key + ". " + R(m.column)?.title + ", position " + (m.row + 1) + ".", L && e.viewport.value?.focus({ preventScroll: !0 });
  }
  function le(l, m, p) {
    if (l.button !== 0 || !l.isPrimary || b || t.value || c.value || !e.canMove(p.id)) return;
    const L = l.currentTarget.closest("[data-card-id]");
    if (!L) return;
    const _ = It(l);
    b = {
      id: l.pointerId,
      source: m,
      item: p,
      rect: L.getBoundingClientRect(),
      start: _,
      point: _,
      overBoard: !0,
      rtl: getComputedStyle(L).direction === "rtl"
    };
  }
  function se(l) {
    const m = b;
    if (!(!m || l.pointerId !== m.id)) {
      if (m.point = It(l), !t.value) {
        if (Math.hypot(m.point.x - m.start.x, m.point.y - m.start.y) < 5) return;
        e.viewport.value?.setPointerCapture(m.id), ye(m.item, m.source, m.rect, !1);
      }
      v || (v = requestAnimationFrame(we));
    }
  }
  function Ne(l, m) {
    const p = e.viewport.value;
    if (!p) return;
    const { x: L, y: _ } = l.point, U = p.getBoundingClientRect();
    if (l.overBoard = L >= U.left && L <= U.right && _ >= U.top && _ <= U.bottom, !l.overBoard) return;
    const ne = p.scrollLeft, de = l.rtl ? U.right - L - ne : L - U.left + ne, Pe = Qe(Math.floor(de / e.columnStride()), 0, e.columns().length - 1), Se = e.columns()[Pe], pe = e.columnElement(Pe)?.querySelector(".kanban-column-body");
    if (!Se || !pe) return;
    const me = pe.getBoundingClientRect(), Te = pe.scrollTop, ue = e.rowStride(), Ve = Se.items.length - +(Se.id === m.source.column);
    let Me = _ - me.top - e.rowGap() + Te;
    const y = m.target.column === Se.id ? m.target.row : void 0;
    y !== void 0 && Me >= y * ue && (Me = Math.max(y * ue, Me - ue)), ee({ column: Se.id, row: Qe(Math.floor(Me / ue + 0.5), 0, Ve) });
    const h = na(L, U.left, U.right), A = na(_, me.top, U.bottom), V = h ? p.scrollWidth - p.clientWidth : 0, $e = h ? Qe(ne + h, l.rtl ? -V : 0, l.rtl ? 0 : V) : ne, Re = A ? Qe(Te + A, 0, pe.scrollHeight - pe.clientHeight) : Te;
    return { viewport: p, scroll: pe, oldX: ne, oldY: Te, nextX: $e, nextY: Re };
  }
  function we() {
    v = 0;
    const l = b, m = t.value;
    if (!l || !m) return;
    const p = Ne(l, m);
    if (Le(l), !p) return;
    const { oldX: L, oldY: _, nextX: U, nextY: ne } = p;
    L !== U && (p.viewport.scrollLeft = U), _ !== ne && (p.scroll.scrollTop = ne), (L !== U || _ !== ne) && (v = requestAnimationFrame(we));
  }
  function Le(l) {
    W({
      x: l.rect.left + l.point.x - l.start.x,
      y: l.rect.top + l.point.y - l.start.y
    });
  }
  function ve() {
    b && e.viewport.value?.hasPointerCapture(b.id) && e.viewport.value.releasePointerCapture(b.id), b = void 0, cancelAnimationFrame(v), v = 0;
  }
  function ke(l) {
    const m = b;
    if (!m || l.pointerId !== m.id) return;
    const p = t.value;
    p && l.type === "pointerup" && (m.point = It(l), Ne(m, p), Le(m)), ve(), p && (l.type === "pointerup" && m.overBoard ? He() : z());
  }
  function Be(l) {
    const m = g(l.column);
    if (!m) return;
    const p = m.querySelector(".kanban-row-track")?.getBoundingClientRect();
    if (!p) return;
    const L = p.top + l.row * e.rowStride(), _ = m.getBoundingClientRect(), U = e.viewport.value?.getBoundingClientRect();
    if (!(!U || L + e.rowStride() < _.top || L > _.bottom || p.right < U.left || p.left > U.right))
      return { x: p.left, y: L };
  }
  async function qe(l) {
    const m = n.value;
    if (!m || s?.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const p = l ? { transform: vt(l) } : { opacity: 0 };
    S?.cancel(), S = m.animate([{ transform: vt(T) }, p], {
      duration: 150,
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "forwards"
    }), await S.finished.catch(() => {
    }), l && W(l), S?.cancel();
  }
  function ae(l, m, p) {
    const _ = p.items.filter((U) => U.id !== l.item.id)[l.target.row];
    return hi(
      l.item.id,
      m.state,
      p.state,
      p.items.map((U) => U.id),
      _?.id,
      _ ? "before" : "after"
    );
  }
  function Ie() {
    o.value = void 0, a.value = void 0, i.value = !1;
  }
  async function z(l = !0) {
    const m = t.value;
    if (!m || c.value) return;
    ve(), c.value = !0, t.value = void 0, e.hold([]), await Xe(), await qe(Be(m.source)), Ie(), u.value = "Move cancelled.", c.value = !1;
    const p = R(m.source.column);
    l && m.keyboard && p && await e.focus(m.item.id, p.state);
  }
  function xe() {
    const l = t.value;
    if (!B || !l) return;
    const m = R(l.source.column), p = R(l.target.column);
    (!m || !p || (B.sequence === void 0 ? m !== B.source && p !== B.target : (m.asOf ?? -1) >= B.sequence && (p.asOf ?? -1) >= B.sequence)) && (t.value = void 0, B = void 0, c.value = !1);
  }
  oe(e.columns, xe);
  async function He() {
    const l = t.value;
    if (!l || c.value) return;
    const m = R(l.source.column), p = R(l.target.column), L = m && p && ae(l, m, p);
    if (!m || !p || !L || !e.canMove(l.item.id)) {
      await z();
      return;
    }
    c.value = !0;
    const _ = Be(l.target);
    t.value = { ...l, placed: !0 }, e.hold([]);
    const U = e.move(L);
    await Xe(), await qe(_), i.value = !0;
    const ne = await U;
    if (!X) {
      if (ne.status === "applied") {
        Ie(), u.value = "Moved " + l.item.key + " to " + p.title + ".", B = { sequence: ne.sequence, source: m, target: p }, xe(), l.keyboard && await e.focus(l.item.id, p.state);
        return;
      }
      i.value = !1, t.value = void 0, await Xe(), await qe(Be(l.source)), Ie(), u.value = ne.status === "fields" ? "Complete the required fields to move " + l.item.key + "." : "Move refused. " + l.item.key + " returned to " + m.title + ".", c.value = !1, l.keyboard && ne.status !== "fields" && await e.focus(l.item.id, m.state);
    }
  }
  function D(l, m, p) {
    if (l.key !== " " || t.value || c.value || !e.canMove(p.id)) return;
    const L = l.currentTarget.closest("[data-card-id]");
    L && (l.preventDefault(), l.stopPropagation(), ye(p, m, L.getBoundingClientRect(), !0));
  }
  async function $(l) {
    const m = t.value;
    if (!m?.keyboard || m.placed || c.value) return;
    const { key: p } = l;
    if (p === "Tab") {
      z(!1);
      return;
    }
    if (![" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(p)) return;
    if (l.preventDefault(), p === " " || p === "Enter") {
      await He();
      return;
    }
    const L = p === "ArrowLeft" || p === "ArrowRight", _ = p === "ArrowLeft" || p === "ArrowUp" ? -1 : 1, U = e.viewport.value && getComputedStyle(e.viewport.value).direction === "rtl", ne = I(m.target.column), de = e.columns()[Qe(ne + (L ? _ * (U ? -1 : 1) : 0), 0, e.columns().length - 1)];
    if (!de) return;
    const Pe = Qe(m.target.row + (L ? 0 : _), 0, de.items.length - +(de.id === m.source.column));
    ee({ column: de.id, row: Pe }), await e.reveal(de.id, Pe);
    const Se = Be({ column: de.id, row: Pe });
    Se && t.value?.target.column === de.id && t.value.target.row === Pe && W(Se);
  }
  function E(l) {
    l.key !== "Escape" || !t.value || c.value || (l.preventDefault(), l.stopPropagation(), z());
  }
  function Y() {
    t.value && !c.value ? z(!1) : b && ve();
  }
  return oe([e.viewport, e.active], ([l, m], p, L) => {
    const _ = l?.ownerDocument.defaultView;
    !m || !_ || (s = _, _.addEventListener("pointermove", se, { passive: !0 }), _.addEventListener("pointerup", ke), _.addEventListener("pointercancel", ke), _.addEventListener("keydown", E, !0), _.addEventListener("blur", Y), L(() => {
      _.removeEventListener("pointermove", se), _.removeEventListener("pointerup", ke), _.removeEventListener("pointercancel", ke), _.removeEventListener("keydown", E, !0), _.removeEventListener("blur", Y), ve(), t.value && !c.value && z(!1);
    }));
  }, { flush: "post" }), st(() => {
    X = !0, ve(), S?.cancel(), e.hold([]);
  }), { pick: t, moving: c, lift: n, liftItem: a, liftBox: o, landing: i, announcement: u, begin: le, pickup: D, keyboard: $, finish: He, start: ye, setTarget: ee };
}
const yi = {
  key: 0,
  class: "kanban-window-tools"
}, wi = {
  key: 1,
  class: "kanban-status-nav",
  "aria-label": "Jump to status"
}, ki = ["data-moving", "data-compact"], xi = { class: "kanban-column-head" }, Si = ["data-status-tone"], Mi = ["title"], $i = ["aria-label"], Ci = ["onScrollPassive"], Ii = ["onKeydown"], Ti = {
  key: 1,
  class: "kanban-drop-slot",
  "aria-hidden": "true"
}, _i = {
  key: 0,
  class: "kanban-column-footer"
}, qi = {
  key: 0,
  role: "alert"
}, Pi = {
  key: 1,
  class: "kanban-column-empty"
}, Ri = ["id"], Ai = {
  class: "kanban-visually-hidden",
  role: "status"
}, ia = 2, Bi = /* @__PURE__ */ je({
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
  setup(e, { expose: t, emit: n }) {
    const a = e, o = n, i = j(), u = j(), c = re([]), b = j(0), v = j(0), s = j(0), S = j(), T = re(/* @__PURE__ */ new Map()), B = Nt(), X = j(0), R = j(0), I = H(() => (a.compact ? 60 : 80) + R.value), g = H(() => b.value <= 520), W = j(0);
    oe(b, (d) => {
      (!a.frozen || !W.value) && (W.value = d);
    }, { immediate: !0 });
    const G = H(() => Math.max(
      (g.value ? 260 : 216) + X.value,
      (W.value + X.value) / Math.min(5, a.columns.length || 1)
    )), ee = H(() => Math.max(b.value, G.value * a.columns.length - X.value)), ye = H(() => {
      const d = a.openIssueState;
      if (!d) return -1;
      const x = typeof d == "string" ? [d] : Object.values(d);
      return a.columns.findIndex((M) => x.includes(M.state));
    });
    oe([ye, b, G], ([d]) => {
      d >= 0 && b.value && A(d);
    }, { flush: "post" });
    const le = gi({
      viewport: i,
      active: () => a.active,
      columns: () => a.columns,
      columnElement: h,
      columnStride: () => G.value,
      rowStride: () => I.value,
      rowGap: () => R.value,
      canMove: Se,
      hold: (d) => o("hold", d),
      move: (d) => a.move(d),
      reveal: V,
      focus: (d, x) => $e(d, x, !0)
    }), { pick: se, moving: Ne, lift: we, liftItem: Le, liftBox: ve, landing: ke, announcement: Be } = le, qe = H((d) => {
      if (!b.value || !v.value) return [];
      const x = mi(s.value, b.value, G.value, a.columns.length), M = se.value ? [se.value.source.column, se.value.target.column].map((F) => a.columns.findIndex((O) => O.id === F)) : [];
      for (const F of new Set(M))
        if (!(F < 0 || x.includes(F))) {
          if (x.length === Ea) {
            const O = x.find((C) => C * G.value < s.value - G.value && !M.includes(C)) ?? [...x].reverse().find((C) => !M.includes(C));
            O !== void 0 && x.splice(x.indexOf(O), 1);
          }
          x.push(F);
        }
      return M.length && x.sort((F, O) => F - O), d?.length === x.length && x.every((F, O) => F === d[O]) ? d : x;
    }), ae = re([]);
    let Ie = 0;
    function z() {
      Ie = 0;
      const d = qe.value, x = ae.value.filter((C) => d.includes(C)), M = d.filter((C) => !x.includes(C)), F = (C) => C * G.value < s.value + b.value && (C + 1) * G.value > s.value, O = [...M.filter(F), ...M.filter((C) => !F(C))].slice(0, ia);
      ae.value = [...x, ...O].sort((C, P) => C - P), M.length > O.length && (Ie = requestAnimationFrame(z));
    }
    oe(qe, (d) => {
      cancelAnimationFrame(Ie), Ie = 0, d.filter((M) => !ae.value.includes(M)).length <= ia || !ae.value.length || se.value ? ae.value = d : z();
    }, { immediate: !0 });
    const xe = H(() => s.value === 0 ? a.columns[0]?.id : s.value >= ee.value - b.value - 1 ? a.columns.at(-1)?.id : a.columns[Math.round(s.value / G.value)]?.id), He = H(() => a.columns.map((d) => ({ id: d.id, title: d.title + " (" + d.count + ")" }))), D = H(() => new Map(a.columns.flatMap((d) => d.items.map((x) => [x.id, x]))));
    function $(d) {
      return d.parent ? D.value.get(d.parent) : void 0;
    }
    const E = H(() => Object.fromEntries(a.context.statuses.map((d) => [d.id, Ca(d)]))), Y = H(() => ae.value.find((d) => a.columns[d].items.length > 0));
    let l, m = 0, p = 0, L;
    const _ = /* @__PURE__ */ new Map();
    oe(() => ae.value.map((d) => a.columns[d].id).join("\0"), () => {
      o("visible", ae.value.map((d) => a.columns[d].id));
    }, { immediate: !0 }), oe(() => a.columns, async (d, x) => {
      const M = new Map(T.value), F = I.value;
      for (const O of ae.value) {
        const C = d[O], P = x.find((Ae) => Ae.id === C.id), Q = h(O)?.querySelector(".kanban-column-body");
        if (!P || !Q || P === C || !Q.scrollTop || se.value?.source.column === C.id || se.value?.target.column === C.id) continue;
        const ce = Math.floor(Q.scrollTop / F), be = P.items[ce], he = be && C.items.findIndex((Ae) => Ae.id === be.id);
        he !== void 0 && he >= 0 && ce !== he && M.set(C.id, Q.scrollTop + (he - ce) * F);
      }
      [...M].every(([O, C]) => T.value.get(O) === C) || await U(M);
    }), oe(I, (d, x) => {
      const M = new Map([...T.value, ..._]);
      _.clear();
      for (const [F, O] of M) M.set(F, O * d / x);
      U(M);
    }), Ga(() => {
      const d = i.value;
      if (!d) return;
      const x = () => {
        const M = getComputedStyle(d);
        R.value = parseFloat(M.rowGap) || 0, X.value = parseFloat(M.columnGap) || 0, b.value = d.clientWidth, v.value = d.clientHeight;
      };
      x(), l = new ResizeObserver(([M]) => {
        !M || M.contentRect.width <= 0 || x();
      }), l.observe(d);
    }), oe(() => a.active, (d) => {
      d || (cancelAnimationFrame(p), p = 0, _.clear(), L = void 0, m++, u.value?.hide());
    }), st(() => {
      l?.disconnect(), cancelAnimationFrame(p), cancelAnimationFrame(Ie), m++;
    });
    async function U(d) {
      T.value = d, await Xe();
      for (const x of ae.value) {
        const M = h(x)?.querySelector(".kanban-column-body");
        M && (M.scrollTop = d.get(a.columns[x].id) ?? 0);
      }
    }
    const ne = H((d) => {
      const x = ae.value.map(M);
      return d?.length === x.length && x.every((F, O) => F === d[O]) ? d : x;
      function M(F) {
        const O = a.columns[F], C = se.value, P = C?.source.column === O.id, Q = C?.target.column === O.id;
        let ce = -1;
        if (C && (P || Q && C.placed)) {
          const ie = C.source.row;
          ce = O.items[ie]?.id === C.item.id ? ie : O.items.findIndex((Ce) => Ce.id === C.item.id);
        }
        const be = O.items.length - +(ce >= 0), he = C && Q ? Math.min(C.target.row, be) : -1, Ae = be + +(he >= 0), Ee = pi(T.value.get(O.id) ?? 0, Math.max(0, v.value - 40), I.value, Ae), ge = P || Q ? C : void 0, Ge = C?.placed ? Number(Q && ce < 0) - Number(P && !Q && ce >= 0) : 0, w = O.count + Ge, k = d?.find((ie) => ie.index === F);
        if (k?.column.items === O.items && k.preview === ge && Ee.length === k.window.length && Ee[0] === k.window[0] && k.slots === Ae)
          return k.column === O ? k : { ...k, column: O, count: w };
        const N = Ee.map((ie) => {
          if (ie === he) return { row: ie, base: ie, item: C?.placed ? C.item : void 0 };
          const Ce = ie - +(he >= 0 && ie > he), De = Ce + +(ce >= 0 && Ce >= ce);
          return { row: ie, base: De, item: O.items[De] };
        });
        return { column: O, index: F, rows: N, window: Ee, slots: Ae, count: w, target: Q && !C?.placed, preview: ge };
      }
    });
    function de(d, x) {
      return S.value ? x.some(({ item: M }) => M?.id === S.value) ? S.value : "" : d === Y.value ? "first" : "";
    }
    function Pe(d, x, M) {
      return S.value === d.id || !S.value && x === Y.value && M === 0 ? 0 : -1;
    }
    function Se(d) {
      return a.writable && !a.pendingIds.has(d);
    }
    function pe() {
      return i.value && getComputedStyle(i.value).direction === "rtl";
    }
    function me(d, x) {
      _.set(d, x.currentTarget.scrollTop), ue();
    }
    function Te(d) {
      L = Math.abs(d.currentTarget.scrollLeft), ue();
    }
    function ue() {
      p || (p = requestAnimationFrame(() => {
        if (p = 0, L !== void 0 && (s.value = L, L = void 0), _.size) {
          T.value = new Map([...T.value, ..._]);
          for (const [d, x] of _) o("window", d, Math.floor(x / I.value));
          _.clear();
        }
      }));
    }
    const Ve = {
      mounted(d, { value: x }) {
        const M = T.value.get(x);
        M && (d.scrollTop = M);
      }
    };
    async function Me(d) {
      const x = i.value;
      d < 0 || !x || (s.value = Math.min(d * G.value, x.scrollWidth - x.clientWidth), await Xe(), x.scrollLeft = pe() ? -s.value : s.value);
    }
    function y(d) {
      return Me(a.columns.findIndex((x) => x.id === d));
    }
    function h(d) {
      return i.value?.querySelector('[data-column-index="' + d + '"]');
    }
    function A(d) {
      const x = d * G.value, M = Math.abs(i.value?.scrollLeft ?? 0);
      if (x < M || x + G.value - X.value > M + b.value) return Me(d);
    }
    async function V(d, x) {
      const M = a.columns.findIndex((C) => C.id === d);
      await A(M), await Xe();
      const F = h(M)?.querySelector(".kanban-column-body");
      if (!F || x < 0) return;
      const O = x * I.value;
      O < F.scrollTop ? F.scrollTop = O : O + I.value > F.scrollTop + F.clientHeight && (F.scrollTop = O + I.value - F.clientHeight), T.value = new Map(T.value).set(d, F.scrollTop), await Xe();
    }
    async function $e(d, x, M = !1) {
      const F = se.value, O = F?.placed && F.item.id === d ? a.columns.find((be) => be.id === F.target.column) : a.columns.find((be) => be.items.some((he) => he.id === d)) ?? a.columns.find((be) => be.state === x);
      if (!O) {
        i.value?.focus();
        return;
      }
      const C = F?.placed && F.item.id === d ? F.target.row : O.items.findIndex((be) => be.id === d);
      await V(O.id, C);
      const P = h(a.columns.indexOf(O)), Q = '[data-card-id="' + CSS.escape(d) + '"] ' + (M ? ".kanban-card-menu" : ".kanban-card-title"), ce = P?.querySelector(Q);
      if (!ce) {
        P?.focus({ preventScroll: !0 });
        return;
      }
      S.value = d, ce.focus({ preventScroll: !0 });
    }
    t({ restore: $e });
    function Re(d, x, M) {
      if (!(d.target instanceof HTMLElement) || !d.target.classList.contains("kanban-card-title")) return;
      let F = x, O = M;
      if (d.key === "ArrowDown") O++;
      else if (d.key === "ArrowUp") O--;
      else if (d.key === "ArrowRight") F += pe() ? -1 : 1;
      else if (d.key === "ArrowLeft") F += pe() ? 1 : -1;
      else return;
      const C = a.columns[F], P = C?.items[Math.min(O, C.items.length - 1)];
      !C || !P || (d.preventDefault(), $e(P.id, C.state));
    }
    async function Ke(d, x, M, F, O) {
      if (se.value || Ne.value || !Se(M)) return;
      const C = a.columns.findIndex((Ee) => Ee.id === x), P = a.columns[C], Q = a.columns.find((Ee) => Ee.id === F);
      if (!P || !Q) return;
      const ce = P.items.findIndex((Ee) => Ee.id === M), be = P.items[ce], he = h(C)?.querySelector('[data-card-id="' + CSS.escape(M) + '"]');
      if (!he || !be) return;
      const Ae = O ? Math.max(0, Math.min(ce + O, P.items.length - 1)) : Q.items.length;
      le.start(be, { column: P.id, row: ce }, he.getBoundingClientRect(), d.detail === 0), le.setTarget({ column: Q.id, row: Ae }), await V(Q.id, Ae), await le.finish();
    }
    async function We(d, x, M, F) {
      const O = ++m, C = x.items.length, P = [
        { label: "Move up", disabled: F === 0, command: () => Ke(d, x.id, M.id, x.id, -1) },
        { label: "Move down", disabled: F === C - 1, command: () => Ke(d, x.id, M.id, x.id, 1) }
      ];
      c.value = [...P, { label: "Checking eligible statuses…", disabled: !0 }], u.value?.toggle(d);
      try {
        const Q = await a.destinations(M);
        if (O !== m) return;
        c.value = [...P, ...Q.map((ce) => ({
          label: a.context.statusLabels[ce] ?? ce,
          command: () => {
            const be = a.columns.find((he) => he.state === ce);
            be && Ke(d, x.id, M.id, be.id);
          }
        }))];
      } catch (Q) {
        O === m && (c.value = [...P, { label: nt(Q).message, disabled: !0 }]);
      }
    }
    function Je(d) {
      const x = a.paging.get(d.id);
      return x === void 0 || x === !0 ? void 0 : nt(x).message;
    }
    return (d, x) => (f(), q(_e, null, [
      (f(), Z(jt, {
        to: e.statusHost,
        disabled: !e.statusHost,
        defer: !0
      }, [
        e.active && e.columns.length > 5 ? (f(), q("div", yi, [
          K(r(Mt), {
            "model-value": xe.value,
            options: He.value,
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Jump to status",
            size: "small",
            "onUpdate:modelValue": y
          }, null, 8, ["model-value", "options"])
        ])) : e.active && g.value && e.columns.length > 1 ? (f(), q("nav", wi, [
          (f(!0), q(_e, null, Ue(e.columns, (M) => (f(), Z(r(Fe), {
            key: M.id,
            label: M.title,
            "aria-current": xe.value === M.id ? "true" : void 0,
            size: "small",
            outlined: "",
            severity: "secondary",
            onClick: (F) => y(M.id)
          }, null, 8, ["label", "aria-current", "onClick"]))), 128))
        ])) : J("", !0)
      ], 8, ["to", "disabled"])),
      te("section", {
        ref_key: "viewport",
        ref: i,
        class: "kanban-board-viewport kx-focus-outline",
        "data-moving": !!r(se) || r(Ne) || void 0,
        "data-compact": e.compact || void 0,
        "aria-label": "Workflow board",
        tabindex: "0",
        onScrollPassive: Te,
        onKeydown: x[3] || (x[3] = //@ts-ignore
        (...M) => r(le).keyboard && r(le).keyboard(...M))
      }, [
        te("div", {
          class: "kanban-board-track",
          style: dt({ width: ee.value + "px" })
        }, [
          (f(!0), q(_e, null, Ue(ne.value, ({ column: M, index: F, rows: O, slots: C, count: P, target: Q }, ce, be, he) => {
            const Ae = [
              M,
              F,
              O,
              C,
              P,
              Q,
              G.value,
              I.value,
              e.context,
              e.placements,
              e.compact,
              e.writable,
              e.pendingIds,
              e.paging,
              de(F, O),
              ...O.map(({ item: ge }) => ge && e.person(ge)),
              ...O.map(({ item: ge }) => ge && $(ge))
            ];
            if (he && he.el && he.key === M.id && Ya(he, Ae)) return he;
            const Ee = (f(), q("section", {
              key: M.id,
              class: "kanban-column kx-focus-outline",
              style: dt({ width: G.value - X.value + "px", insetInlineStart: F * G.value + "px" }),
              "data-state": M.state,
              "data-column-index": F,
              "data-drop-target": Q || void 0,
              "aria-label": M.title,
              tabindex: "-1"
            }, [
              te("header", xi, [
                te("span", {
                  class: "kanban-column-signal",
                  "data-status-tone": E.value[M.state] ?? "secondary",
                  "aria-hidden": "true"
                }, null, 8, Si),
                te("h2", {
                  title: M.title
                }, fe(M.title), 9, Mi),
                te("span", {
                  class: "kanban-column-count",
                  "aria-label": P + " issues"
                }, fe(P), 9, $i)
              ]),
              mt((f(), q("div", {
                class: "kanban-column-body",
                onScrollPassive: (ge) => me(M.id, ge)
              }, [
                te("div", {
                  class: "kanban-row-track",
                  style: dt({ height: C * I.value + "px" })
                }, [
                  (f(!0), q(_e, null, Ue(O, ({ row: ge, base: Ge, item: w }) => (f(), q("div", {
                    key: w?.id ?? "drop-slot",
                    class: "kanban-row",
                    style: dt({
                      insetBlockStart: Ge * I.value + "px",
                      height: I.value - R.value + "px",
                      transform: ge === Ge ? void 0 : "translateY(" + (ge - Ge) * I.value + "px)"
                    }),
                    onKeydown: (k) => w && Re(k, F, ge)
                  }, [
                    w ? (f(), Z(aa, {
                      key: 0,
                      item: w,
                      context: e.context,
                      placements: e.placements,
                      compact: e.compact,
                      writable: e.writable,
                      pending: e.pendingIds.has(w.id),
                      person: e.person(w),
                      parent: $(w),
                      "move-help": r(B),
                      "tab-index": Pe(w, F, ge),
                      onOpen: (k) => o("open", w),
                      onFocus: (k) => S.value = w.id,
                      onPrefetch: (k) => o("prefetch", w.id),
                      onCancelPrefetch: x[0] || (x[0] = (k) => o("cancelPrefetch")),
                      onMenu: (k) => We(k, M, w, ge),
                      onPickup: (k) => r(le).pickup(k, { column: M.id, row: ge }, w),
                      onPointer: (k) => r(le).begin(k, { column: M.id, row: ge }, w)
                    }, null, 8, ["item", "context", "placements", "compact", "writable", "pending", "person", "parent", "move-help", "tab-index", "onOpen", "onFocus", "onPrefetch", "onMenu", "onPickup", "onPointer"])) : (f(), q("div", Ti))
                  ], 44, Ii))), 128))
                ], 4),
                M.after ? (f(), q("div", _i, [
                  Je(M) ? (f(), q("p", qi, fe(Je(M)), 1)) : J("", !0),
                  K(r(Fe), {
                    label: Je(M) ? "Retry" : "Load more issues",
                    text: "",
                    size: "small",
                    severity: "secondary",
                    loading: e.paging.get(M.id) === !0,
                    onClick: (ge) => o("more", M)
                  }, null, 8, ["label", "loading", "onClick"])
                ])) : C ? J("", !0) : (f(), q("p", Pi, [
                  K(r(ze), {
                    icon: "tabler:inbox",
                    "aria-hidden": "true"
                  }),
                  x[4] || (x[4] = it(" No issues", -1))
                ]))
              ], 40, Ci)), [
                [Ve, M.id]
              ])
            ], 12, ["data-state", "data-column-index", "data-drop-target", "aria-label"]));
            return Ee.memo = Ae, Ee;
          }, x, 1), 128))
        ], 4)
      ], 40, ki),
      r(ve) && r(Le) ? mt((f(), q("div", {
        key: 0,
        ref_key: "lift",
        ref: we,
        class: "kanban-drag-lift",
        style: dt(r(ve)),
        inert: "",
        "aria-hidden": "true"
      }, [
        K(aa, {
          item: r(Le),
          context: e.context,
          placements: [],
          compact: e.compact,
          writable: e.writable,
          pending: !1,
          person: e.person(r(Le)),
          parent: $(r(Le)),
          "tab-index": -1
        }, null, 8, ["item", "context", "compact", "writable", "person", "parent"])
      ], 4)), [
        [wt, !r(ke)]
      ]) : J("", !0),
      te("span", {
        id: r(B),
        class: "kanban-visually-hidden"
      }, "Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.", 8, Ri),
      te("span", Ai, fe(r(Be)), 1),
      K(r(Qa), {
        ref_key: "menu",
        ref: u,
        model: c.value,
        popup: ""
      }, null, 8, ["model"])
    ], 64));
  }
});
function oa(e, t, n = []) {
  const { item: a, access: o, transitions: i, field_edit: u } = e;
  if (!o.write || a.id !== t.item || a.state !== t.source) return;
  const c = t.before || t.after ? [{
    op: "rank",
    item: a.id,
    ...t.before ? { before: t.before } : {},
    ...t.after ? { after: t.after } : {}
  }] : [];
  if (t.source === t.target)
    return c.length ? (c[0].expect_version = a.version, { operations: c, required: [] }) : void 0;
  const b = i?.find((s) => !s.region && s.to === t.target);
  if (!b) return;
  const v = [.../* @__PURE__ */ new Set([...b.require ?? [], ...n])].filter((s) => a.values[s] == null);
  if (!v.some((s) => u?.[s] !== "editable"))
    return {
      operations: [{ op: "transition", item: a.id, transition: b.id, expect_version: a.version }, ...c],
      required: v
    };
}
const Oi = { class: "kanban-filter-fields" }, Li = ["for"], Ei = {
  key: 0,
  class: "kanban-filter-chips",
  role: "group",
  "aria-label": "Active filters"
}, Fi = /* @__PURE__ */ je({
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
    const n = e, a = t, o = j(), i = j(), u = j(!1), c = Nt(), b = H(() => {
      const R = n.context.fields.filter(Rn), I = [
        { id: "type", title: "Type", options: n.context.itemTypes.map((g) => ({ id: g.id, label: g.title })) },
        { id: "state", title: "Status", options: n.context.statuses.map((g) => ({ id: g.id, label: g.name })) },
        ...R.filter((g) => g.code === "priority" && g.options?.length).map((g) => ({ id: g.code, title: g.title ?? g.code, options: g.options ?? [] }))
      ];
      for (const g of n.placements) {
        if (g.slot !== "filter" || g.tag || !g.target.startsWith("field:")) continue;
        const W = g.target.slice(6);
        if (I.some((ee) => ee.id === W)) continue;
        const G = n.context.fields.find((ee) => ee.code === W)?.options;
        G?.length && I.push({ id: W, title: g.title, options: G });
      }
      return I;
    }), v = H(() => n.placements.filter((R) => R.slot === "filter" && R.tag));
    function s(R, I) {
      const g = n.selection.filter((W) => W.id !== R);
      I && g.push(I), a("apply", g);
    }
    function S(R) {
      const I = n.selection.find((g) => g.id === R)?.selection.where;
      return I && "value" in I ? I.value : void 0;
    }
    function T(R, I) {
      const g = R.options.find((W) => W.id === I);
      s(R.id, g ? {
        id: R.id,
        label: R.title + ": " + (g.label ?? g.id),
        selection: { where: { field: R.id, op: "eq", value: g.id } }
      } : void 0);
    }
    function B(R, I) {
      if (I === null) return s(R.id);
      const g = Dn(R, I);
      g && s(R.id, { id: R.id, label: R.title, selection: g });
    }
    function X() {
      u.value = !0, i.value?.querySelector('[role="combobox"]')?.focus({ preventScroll: !0 });
    }
    return (R, I) => (f(), q(_e, null, [
      (f(), Z(jt, {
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
            "aria-expanded": u.value,
            title: "Filter issues",
            type: "button",
            severity: "secondary",
            outlined: "",
            onClick: I[0] || (I[0] = bt((g) => o.value?.toggle(g), ["stop"]))
          }, {
            icon: Oe(({ class: g }) => [
              K(r(ze), {
                icon: "tabler:filter",
                class: et(g),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["badge", "aria-label", "aria-expanded"]),
          K(r(en), {
            ref_key: "popover",
            ref: o,
            "append-to": "self",
            pt: { root: { class: "kanban-filter-popover" } },
            "aria-label": "Issue filters",
            onShow: X,
            onHide: I[1] || (I[1] = (g) => u.value = !1)
          }, {
            default: Oe(() => [
              te("div", Oi, [
                (f(!0), q(_e, null, Ue(b.value, (g) => (f(), q("div", {
                  key: g.id,
                  class: "kanban-filter-field"
                }, [
                  te("label", {
                    for: r(c) + "-" + g.id
                  }, fe(g.title), 9, Li),
                  K(r(Mt), {
                    "input-id": r(c) + "-" + g.id,
                    "model-value": S(g.id),
                    options: g.options,
                    "option-label": "label",
                    "option-value": "id",
                    "aria-label": g.title,
                    placeholder: "Any",
                    size: "small",
                    fluid: "",
                    "show-clear": "",
                    "append-to": "self",
                    "onUpdate:modelValue": (W) => T(g, W)
                  }, null, 8, ["input-id", "model-value", "options", "aria-label", "onUpdate:modelValue"])
                ]))), 128)),
                (f(!0), q(_e, null, Ue(v.value, (g) => (f(), Z(xt, {
                  key: g.id,
                  placement: g,
                  input: { board: e.board, target: g.target, selection: e.selection.find((W) => W.id === g.id)?.selection },
                  onFilter: (W) => B(g, W)
                }, null, 8, ["placement", "input", "onFilter"]))), 128))
              ])
            ]),
            _: 1
          }, 512)
        ], 512)
      ], 8, ["to", "disabled"])),
      e.selection.length ? (f(), q("div", Ei, [
        (f(!0), q(_e, null, Ue(e.selection, (g) => (f(), Z(r(Fe), {
          key: g.id,
          label: g.label,
          "icon-pos": "right",
          "aria-label": "Remove " + g.label,
          size: "small",
          severity: "secondary",
          outlined: "",
          rounded: "",
          onClick: (W) => s(g.id)
        }, {
          icon: Oe(() => [
            K(r(ze), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label", "aria-label", "onClick"]))), 128)),
        e.selection.length ? (f(), Z(r(Fe), {
          key: 0,
          label: "Clear filters",
          size: "small",
          text: "",
          severity: "secondary",
          onClick: I[2] || (I[2] = (g) => a("apply", []))
        })) : J("", !0)
      ])) : J("", !0)
    ], 64));
  }
});
function sa(e) {
  return { key: crypto.randomUUID(), mode: "atomic", ops: e };
}
async function Vi(e, t, n) {
  const a = await e.boardRead(t, "apply", n), o = (a.outcomes ?? []).find((i) => i.status !== "applied" && i.status !== "unchanged");
  if (o) {
    const i = o.findings?.[0]?.code ?? o.error?.code ?? o.status, u = new Ye({ code: i, retryable: !1 }, o.status === "denied" ? 403 : 409), c = i === "version_mismatch" ? "This issue changed. Open it again to review the latest version before saving." : o.findings?.[0]?.message;
    throw c && (u.message = c), u;
  }
  if (!a.outcomes?.length) throw new Ye({ retryable: !0 });
  return a;
}
const zt = 200, ra = zt - pt;
function zi(e, t, n) {
  if (e)
    for (let a = e.length - 1; a >= 0; a--) {
      const o = e[a];
      if (o.row <= t && o.row < n) return o;
    }
}
function la(e, t, n) {
  const a = /* @__PURE__ */ new Set();
  return [...e, ...t].filter((o) => !a.has(o.id) && !!a.add(o.id)).slice(0, n);
}
function Ni(e, t) {
  let n = e.items.length === t.items.length;
  const a = e.items.map((o, i) => {
    const u = t.items[i];
    return u?.id === o.id && u.version === o.version ? u : (n = !1, o);
  });
  return n ? t.items : a;
}
function ji(e, t) {
  return t == null ? { field: e, op: "is_null", value: !0 } : { field: e, op: "eq", value: t };
}
function Tt(e, t, n, a) {
  const o = new Map(t.filter((u) => typeof u.value == "string").map((u) => [u.value, u]));
  return [.../* @__PURE__ */ new Set([...e.statuses.map((u) => u.id), ...o.keys()])].map((u) => {
    const c = o.get(u);
    return {
      id: a ? JSON.stringify([a, u]) : u,
      state: u,
      title: e.statusLabels[u] ?? u,
      count: c?.count ?? 0,
      items: c?.items ?? [],
      after: c?.after,
      lane: a,
      asOf: n
    };
  });
}
function Wi(e, t, n) {
  if (!n) return [{ id: "", columns: Tt(e, t.groups ?? [], t.as_of) }];
  const a = /* @__PURE__ */ new Map();
  for (const i of t.groups ?? [])
    for (const u of i.groups ?? []) {
      const c = JSON.stringify(u.value ?? null), b = a.get(c) ?? { value: u.value, buckets: [] };
      b.buckets.push({ ...u, value: i.value, field: "state" }), a.set(c, b);
    }
  const o = e.fields.find((i) => i.code === n);
  return a.size ? Array.from(a, ([i, u]) => {
    const c = u.value, b = c == null ? "No " + (o?.title ?? n) : o?.options?.find((v) => v.id === c)?.label ?? String(c);
    return { id: i, title: b, columns: Tt(e, u.buckets, t.as_of, ji(n, c)) };
  }) : [{ id: "", columns: Tt(e, [], t.as_of) }];
}
function Di(e) {
  const t = /* @__PURE__ */ new Map(), n = re([]), a = re(), o = re([]), i = re(), u = re([void 0]), c = j(0), b = re(), v = j(!1), s = j(!1), S = re(/* @__PURE__ */ new Map()), T = H(() => Yt(e.schema(), a.value)), B = kt(), X = re([]), R = re(/* @__PURE__ */ new Set());
  let I = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), W = 0, G = 0, ee = 0;
  const ye = () => ({
    filters: n.value,
    saved: a.value,
    lanes: o.value,
    backlog: i.value,
    anchors: u.value,
    backlogIndex: c.value,
    visible: X.value,
    subgroupLimited: s.value,
    columnEdges: I,
    rowOffsets: g,
    sequence: G
  }), le = /* @__PURE__ */ new Map();
  let se = e.firstView;
  function Ne($, E = !1) {
    ct($) && (le.clear(), t.clear(), we(), E || e.accessLost()), b.value = $;
  }
  function we() {
    W++, B(), G = 0, a.value = void 0, X.value = [], R.value = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), o.value = [], i.value = void 0, u.value = [void 0], c.value = 0, b.value = void 0, s.value = !1, v.value = !1, S.value = /* @__PURE__ */ new Map();
  }
  const Le = () => JSON.stringify([e.board().board_id, e.schema().generation, e.tab()]);
  oe([() => e.board().board_id, () => e.schema().generation, e.tab], ([$, E, Y], [l, m, p]) => {
    $ !== l && (ee = 0), $ !== l || E !== m ? (le.clear(), t.clear()) : le.set(p, ye()), n.value = [], we();
    const L = le.get(Y);
    L && (n.value = L.filters, a.value = L.saved, o.value = L.lanes, i.value = L.backlog, u.value = L.anchors, c.value = L.backlogIndex, X.value = L.visible, s.value = L.subgroupLimited, I = L.columnEdges, g = L.rowOffsets, G = L.sequence);
  }, { flush: "sync" }), oe(() => e.board().access.read, ($) => {
    $ || (le.clear(), we());
  }, { flush: "sync" }), st(() => {
    W++, B();
  });
  function ve($) {
    n.value = $, we();
  }
  function ke($) {
    return Math.max(G, ee, $ ?? 0) || void 0;
  }
  const Be = ($) => $ === "backlog" || !!e.sharedView?.();
  function qe($) {
    const E = e.tab();
    if (E !== "board" && !Be(E) || v.value) return;
    const Y = Math.max(ee, $ ?? 0), l = E !== "board" ? !!i.value && i.value.as_of >= Y : !!o.value.length && o.value.every((m) => m.columns.every((p) => !X.value.length || X.value.includes(p.id) ? (p.asOf ?? 0) >= Y : !0));
    !b.value && l || ae({ minSeq: $, revalidate: !1 });
  }
  async function ae({ minSeq: $, revalidate: E, token: Y } = { revalidate: !1 }, l) {
    ee = Math.max(ee, $ ?? 0), E && (le.clear(), t.clear());
    const m = e.tab();
    if (m !== "board" && !Be(m)) return;
    const p = e.board();
    if (!p.access.read) {
      we();
      return;
    }
    const L = Le(), _ = B(), U = a.value, ne = n.value, de = m === "board" || m === "backlog" ? void 0 : e.sharedView?.(), Pe = !E && se?.board === p.board_id && se.tab === m ? se : void 0;
    se = void 0, v.value = !0, b.value = void 0;
    try {
      const Se = e.readView?.() ?? Et(e.work, p.board_id), pe = de ?? (!E && t.get(L) || await (Pe?.view ?? Se(qa(m === "board" ? "board" : "backlog"))));
      if (!_()) return;
      U && Zt(p.board_id, e.schema().generation, U, ne) !== Zt(p.board_id, e.schema().generation, pe, ne) && (o.value = [], i.value = void 0, u.value = [void 0], c.value = 0, I.clear(), g.clear()), t.set(L, pe);
      const me = Xt(pe, ne), Te = ke($), ue = Y ? { min_seq: Te, token: Y } : { min_seq: Te }, Ve = Pe && !ne.length ? await Pe.page : void 0;
      if (!_()) return;
      const Me = !Y && Ve && Ve.as_of >= (Te ?? 0) ? Ve : void 0;
      if (m !== "board") {
        const y = l ?? c.value, h = u.value[y], A = Ta, V = yt(Me ?? (ne.length || pe.view.group_by ? await e.work.boardRead(p.board_id, "query", { ...me, limit: A, after: h, ...ue }) : await e.work.runView(pe.view_id, { limit: A, after: h, ...ue })));
        if (!_()) return;
        i.value = V, c.value = y, G = Math.max(G, V.as_of);
      } else {
        const y = o.value.flatMap((C) => C.columns), h = y.filter((C) => X.value.includes(C.id) && !R.value.has(C.id)), A = pe.view.sub_group_by, V = !!y.length && !E && !A;
        if (V && !h.length) return;
        const $e = V ? Wt(me.where, { field: "state", op: "in", value: h.map((C) => C.state) }) : me.where, Re = Math.min(zt, Math.max(Ia, ...h.map((C) => C.items.length))), Ke = { ...me, where: $e, group_by: "state", sub_group_by: A, limit: Re, ...ue };
        let We = Me ?? (V || ne.length ? await e.work.boardRead(p.board_id, "query", Ke) : await e.work.runView(pe.view_id, { limit: Re, ...ue }));
        if (!_()) return;
        const Je = !!A && (We.group_limited === !0 || !!We.group_after);
        if (Je && (We = await e.work.boardRead(p.board_id, "query", { ...Ke, sub_group_by: void 0 }), !_()))
          return;
        yt(We);
        const d = Wi(Yt(e.schema(), pe), We, Je ? void 0 : A), x = new Map(y.map((C) => [C.id, C])), M = new Set(h.map((C) => C.id)), F = await Promise.all(d.map(async (C) => ({
          ...C,
          columns: await Promise.all(C.columns.map(async (P) => {
            const Q = x.get(P.id);
            if (!Q) return P;
            if (R.value.has(P.id) || V && !M.has(P.id)) return Q;
            if (E || (P.items = Ni(P, Q)), Q.items.length <= zt || P.count <= P.items.length) return P;
            const ce = g.get(P.id) ?? 0, be = M.has(P.id) && ce >= ra ? zi(I.get(P.id), ce, Q.items.length) : void 0, he = Q.items.findIndex((N) => N.id === P.items.at(-1)?.id) + 1, Ae = la(P.items, Q.items.slice(he || P.items.length), P.count);
            if (!be) return { ...P, items: Ae, after: Ae.length < P.count ? Q.after : void 0 };
            const Ee = Ae.findIndex((N) => N.id === be.cursor.id) + 1 || be.row, ge = Math.min(2 * pt, Q.items.length - be.row), Ge = yt(await e.work.boardRead(
              p.board_id,
              "query",
              { ...Qt(me, { ...P, after: be.cursor }, Te, ge), ...ue }
            )), w = la([...Ae.slice(0, Ee), ...Ge.items ?? []], Ae.slice(Ee + ge), P.count), k = Ee + ge >= Ae.length ? Ge.after : Q.after;
            return { ...P, items: w, after: w.length < P.count ? k : void 0 };
          }))
        })));
        if (!_()) return;
        const O = new Map(o.value.flatMap((C) => C.columns.map((P) => [P.id, P])));
        o.value = F.map((C) => ({
          ...C,
          columns: C.columns.map((P) => {
            const Q = O.get(P.id), ce = Q !== x.get(P.id) || S.value.get(P.id) === !0;
            return Q && (ce || R.value.has(P.id)) ? Q : P;
          })
        })), s.value = Je, G = Math.max(G, We.as_of);
      }
      a.value = pe;
    } catch (Se) {
      _() && Ne(Se, E);
    } finally {
      _() && (v.value = !1);
    }
  }
  function Ie($, E) {
    const Y = new Map(S.value);
    E === void 0 ? Y.delete($) : Y.set($, E), S.value = Y;
  }
  async function z($) {
    if (S.value.get($.id) === !0 || !$.after || !a.value) return;
    const E = W, Y = e.board().board_id, l = $.after, m = Qt(Xt(a.value, n.value), $, ke());
    Ie($.id, !0);
    try {
      const p = yt(await e.work.boardRead(Y, "query", m));
      if (E !== W) return;
      const L = new Set($.items.map((U) => U.id)), _ = (p.items ?? []).filter((U) => !L.has(U.id));
      _.length && o.value.some((U) => U.columns.includes($)) && I.set($.id, [...I.get($.id) ?? [], { row: $.items.length, cursor: l }]), o.value = o.value.map((U) => ({
        ...U,
        columns: U.columns.map((ne) => ne === $ ? {
          ...ne,
          after: p.after,
          items: [...ne.items, ..._]
        } : ne)
      })), G = Math.max(G, p.as_of), Ie($.id);
    } catch (p) {
      if (E !== W) return;
      Ie($.id, p), ct(p) && Ne(p);
    }
  }
  function xe($, E) {
    const Y = g.get($) ?? 0;
    return g.set($, E), E >= ra && Math.floor(E / pt) !== Math.floor(Y / pt);
  }
  function He($) {
    return $.length ? v.value ? !0 : o.value.some((E) => E.columns.some((Y) => $.includes(Y.id) && (Y.asOf ?? 0) < ee)) : !1;
  }
  async function D($) {
    const E = i.value;
    if (!(v.value || !E)) {
      if ($ === 1) {
        if (!E.after) return;
        u.value = [...u.value.slice(0, c.value + 1), E.after];
      } else if (!c.value) return;
      await ae(void 0, c.value + $);
    }
  }
  return {
    context: T,
    saved: a,
    lanes: o,
    backlog: i,
    backlogIndex: c,
    error: b,
    fetching: v,
    paging: S,
    subgroupLimited: s,
    visible: X,
    held: R,
    select: ve,
    activate: qe,
    refresh: ae,
    more: z,
    pageBacklog: D,
    visibleRow: xe,
    visibleNeedsRefresh: He
  };
}
const Ui = ["aria-label"], Hi = {
  key: 0,
  class: "kanban-view-notice",
  role: "status"
}, Ki = {
  key: 4,
  class: "kanban-board-pane"
}, Ji = /* @__PURE__ */ je({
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
  setup(e, { expose: t, emit: n }) {
    const a = lt(() => import("./BacklogEditor-n51gzVvS.js")), o = lt(() => import("./BacklogTable-D1HCw1OD.js")), i = e, u = n, c = re([]), b = /* @__PURE__ */ new Map(), v = j(""), s = j(), S = j(), T = j(), B = re(), X = re(/* @__PURE__ */ new Set()), R = re(), I = re(), g = re(), W = H(() => i.board.access.read && i.board.access.write), G = H(() => Dt(i.schema.extensions, i.board.access)), ee = Di({
      board: () => i.board,
      schema: () => i.schema,
      tab: () => i.route.tab,
      work: i.work,
      firstView: i.firstView,
      readView: () => i.readView,
      sharedView: () => i.sharedView,
      accessLost: () => {
        g.value = void 0, I.value = void 0, u("accessLost"), Y(void 0, !0);
      }
    }), { context: ye, lanes: le, backlog: se, backlogIndex: Ne, error: we, fetching: Le, paging: ve, subgroupLimited: ke } = ee, Be = H(() => i.route.tab === "backlog" || !!i.sharedView), qe = H(() => i.sharedView?.view.columns ?? ee.saved.value?.view.columns), ae = H(() => le.value.find((y) => y.id === v.value) ?? le.value[0]), Ie = H((y) => {
      if (!i.board.access.read) return;
      const h = i.schema.generation;
      if (i.route.tab !== "board") return y?.generation === h ? y : void 0;
      if (ae.value) return { generation: h, lane: ae.value, context: ye.value, paging: ve.value };
    }), z = H(() => le.value.some((y) => y.columns.some((h) => h.count > 0))), xe = H((y) => {
      if (i.route.tab !== "board" || !le.value.length || c.value.length) return y;
      const h = new Map(ye.value.statuses.map((Re) => [Re.id, Ca(Re)]));
      let A = 0, V = 0, $e = 0;
      for (const { columns: Re } of le.value)
        for (const { count: Ke, state: We } of Re) {
          const Je = h.get(We);
          Je !== "success" && (A += Ke), Je === "info" && (V += Ke), Je === "danger" && ($e += Ke);
        }
      return `${A.toLocaleString()} open · ${V.toLocaleString()} in progress · ${$e.toLocaleString()} blocked`;
    }), He = H(() => {
      const y = new Set(ye.value.fields.filter((h) => h.type === "principal").map((h) => h.code));
      return [.../* @__PURE__ */ new Set(["assignee", ...Be.value ? qe.value ?? [] : []])].filter((h) => y.has(h));
    }), D = i.usePrincipalNames?.(() => ((Be.value ? se.value?.items : ae.value?.columns.filter((h) => ee.visible.value.includes(h.id)).flatMap((h) => h.items)) ?? []).flatMap((h) => He.value.map((A) => Ot(h.values[A]))));
    let $ = !0;
    st(() => {
      $ = !1;
    });
    let E;
    function Y(y, h = !1, A) {
      (i.invalidate ?? E?.invalidate)?.(y, h, A);
    }
    t({ refresh: ee.refresh, boardSummary: xe }), oe(() => i.board.board_id, (y, h, A) => {
      if (i.invalidate) return;
      const V = Sa(async (Re) => {
        Re.revalidate && await i.revalidate?.(), $ && i.board.board_id === y && await ee.refresh(Re);
      });
      E = V;
      const $e = Ma(y, V);
      V.invalidate(), A(() => {
        $e(), V.stop(), E === V && (E = void 0);
      });
    }, { immediate: !0, flush: "sync" });
    let l = !1;
    Xa(() => {
      l = !0;
    }), Za(() => {
      l && (l = !1, Y());
    });
    let m = !1;
    ba(() => {
      m && !i.invalidate && Y(void 0, !0), m = !0;
    }), oe([() => i.board.board_id, () => i.schema.generation], () => {
      b.clear(), c.value = [], v.value = "";
    }), oe(() => i.route.tab, (y) => {
      c.value = b.get(y) ?? [], g.value = void 0, R.value = void 0, I.value = void 0, ee.activate(i.sequence);
    }, { immediate: !0 }), oe(() => i.sharedView?.view_id, (y) => {
      y && ee.activate(i.sequence);
    }), oe(() => i.schema.generation, () => Y()), oe(() => i.board.access.write, (y) => {
      y || (g.value = void 0, I.value = void 0);
    }), oe(G, (y) => {
      const h = new Set(y.map((V) => V.id)), A = c.value.filter((V) => !V.id.includes(":") || h.has(V.id));
      A.length !== c.value.length && p(A);
    });
    function p(y) {
      b.set(i.route.tab, y), c.value = y, ee.select(y.map((h) => h.selection)), ee.activate(i.sequence);
    }
    function L(y) {
      const h = typeof y.state == "string" ? y.state : void 0;
      B.value = { item: y.id, status: h }, u("openIssue", y, de(y));
    }
    function _(y) {
      if (i.route.tab !== "board") return;
      const h = ee.visible.value;
      ee.visible.value = y, h.length && ee.visibleNeedsRefresh(y.filter((A) => !h.includes(A))) && Y();
    }
    function U(y) {
      const h = ee.held.value;
      h.size === y.length && y.every((A) => h.has(A)) || (ee.held.value = new Set(y), h.size && !y.length && Y());
    }
    function ne(y, h) {
      i.route.tab === "board" && ee.visibleRow(y, h) && Y();
    }
    oe(() => i.route.issue, async (y, h) => {
      if (y || !h) return;
      const A = B.value ?? { item: h };
      await Xe(), i.route.tab === "board" && S.value?.restore(A.item, A.status), Be.value && T.value?.restore(A.item);
    });
    function de(y, h = "assignee") {
      return D?.(Ot(y.values[h]));
    }
    async function Pe(y) {
      const h = await En(i.work, i.board.board_id, y, ["transitions"]), A = ye.value.itemTypes.find(($e) => $e.id === h.item.type)?.process, V = ye.value.definitions.find(($e) => $e.id === A)?.transitions;
      return { ...h, transitions: h.transitions?.filter(($e) => !V?.some((Re) => Re.id === $e.id && Re.preparer)) };
    }
    function Se(y, h) {
      const A = ye.value.itemTypes.find((V) => V.id === y.type)?.process;
      return ye.value.definitions.find((V) => V.id === A)?.states.find((V) => V.id === h)?.require;
    }
    async function pe(y) {
      if (!W.value) return [];
      const h = await Pe(y.id);
      return !h.access.write || h.item.state !== y.state ? [] : [...new Set((h.transitions ?? []).filter((A) => oa(
        h,
        { item: y.id, source: String(h.item.state), target: A.to },
        Se(y, A.to)
      )).map((A) => A.to))];
    }
    function me(y, h) {
      const A = new Set(X.value);
      h ? A.add(y) : A.delete(y), X.value = A;
    }
    async function Te(y) {
      if (!W.value || X.value.has(y.item) || I.value) return { status: "rejected" };
      const h = i.board.board_id;
      me(y.item, !0), R.value = void 0;
      try {
        const A = await Pe(y.item);
        if (!$ || i.board.board_id !== h || !W.value) return { status: "rejected" };
        const V = oa(A, y, Se(A.item, y.target));
        if (!V) throw new Error("Work does not currently allow this move. Check the issue’s status and required fields.");
        if (V.required.length)
          return B.value = { item: y.item, status: y.source }, u("moveForm", { detail: A, plan: V }), { status: "fields" };
        const $e = await ue(sa(V.operations));
        if ($e) return { status: "applied", sequence: $e.seq ?? $e.as_of };
      } catch (A) {
        i.board.board_id === h && (R.value = A);
      } finally {
        me(y.item, !1);
      }
      return { status: "rejected" };
    }
    async function ue(y) {
      if (!W.value || I.value && I.value !== y) return;
      const h = y.ops[0].item, A = i.board.board_id;
      R.value = void 0, me(h, !0);
      try {
        const V = await Vi(i.work, A, y);
        return !$ || i.board.board_id !== A ? void 0 : (I.value = void 0, g.value = void 0, Y(V.seq ?? V.as_of, !1, V.token), V);
      } catch (V) {
        if (!$ || i.board.board_id !== A) return;
        V instanceof Ye && V.retryable ? (I.value = y, await ee.refresh()) : (I.value = void 0, ct(V) && Y(void 0, !0)), R.value = V;
      } finally {
        me(h, !1);
      }
    }
    function Ve(y) {
      !W.value || I.value || (R.value = void 0, g.value = y);
    }
    function Me(y) {
      y.length && ue(sa(y));
    }
    return (y, h) => e.board.access.read ? mt((f(), q("section", {
      key: 0,
      class: "kanban-views",
      "aria-label": e.route.tab === "board" ? "Board" : e.sharedView ? e.sharedView.title : "Backlog view"
    }, [
      mt(te("div", {
        ref_key: "statusHost",
        ref: s,
        class: "kanban-status-host"
      }, null, 512), [
        [wt, e.route.tab === "board"]
      ]),
      e.route.tab === "board" || Be.value ? (f(), Z(Fi, {
        key: 0,
        board: e.board.board_id,
        context: r(ye),
        placements: G.value,
        selection: c.value,
        control: e.filterHost,
        onApply: p
      }, null, 8, ["board", "context", "placements", "selection", "control"])) : J("", !0),
      r(we) || R.value && !g.value ? (f(), q("div", {
        key: 1,
        class: et(["kx-notice error kanban-view-notice", { "kanban-move-notice": e.route.tab === "board" && !r(we) }]),
        role: "alert"
      }, [
        K(r(ze), {
          icon: "tabler:alert-circle",
          "aria-hidden": "true"
        }),
        te("span", null, fe(r(nt)(r(we) || R.value).message), 1),
        r(we) ? (f(), Z(r(Fe), {
          key: 0,
          label: "Retry",
          text: "",
          size: "small",
          onClick: h[0] || (h[0] = (A) => Y(void 0, !0))
        })) : J("", !0),
        I.value ? (f(), Z(r(Fe), {
          key: 1,
          label: "Retry write",
          text: "",
          size: "small",
          disabled: X.value.size > 0,
          onClick: h[1] || (h[1] = (A) => ue(I.value))
        }, null, 8, ["disabled"])) : J("", !0),
        !r(we) && !I.value ? (f(), Z(r(Fe), {
          key: 2,
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Dismiss move message",
          onClick: h[2] || (h[2] = (A) => R.value = void 0)
        }, {
          icon: Oe(() => [
            K(r(ze), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : J("", !0)
      ], 2)) : J("", !0),
      r(Le) && !ae.value && !r(se) ? (f(), Z($a, {
        key: 2,
        variant: e.route.tab === "board" ? "board" : "rows",
        label: "Loading issues…",
        compact: e.compact
      }, null, 8, ["variant", "compact"])) : J("", !0),
      e.route.tab === "board" && ae.value ? (f(), q(_e, { key: 3 }, [
        r(ke) ? (f(), q("p", Hi, "Work could not load the swimlanes. Showing status columns.")) : J("", !0),
        z.value ? J("", !0) : (f(), Z(At, {
          key: 1,
          icon: "tabler:layout-kanban",
          role: "status",
          title: c.value.length ? "No issues match these filters." : "No issues on this board."
        }, null, 8, ["title"])),
        r(le).length > 1 ? (f(), Z(jt, {
          key: 2,
          to: s.value,
          disabled: !s.value
        }, [
          K(r(Mt), {
            "model-value": ae.value.id,
            options: r(le),
            "option-value": "id",
            "option-label": "title",
            "aria-label": "Swimlane",
            size: "small",
            "onUpdate:modelValue": h[3] || (h[3] = (A) => v.value = A)
          }, null, 8, ["model-value", "options"])
        ], 8, ["to", "disabled"])) : J("", !0)
      ], 64)) : J("", !0),
      Ie.value ? mt((f(), q("div", Ki, [
        (f(), Z(Bi, {
          ref_key: "boardViewport",
          ref: S,
          key: Ie.value.lane.id,
          active: e.route.tab === "board",
          columns: Ie.value.lane.columns,
          context: Ie.value.context,
          placements: G.value,
          writable: W.value,
          compact: e.compact,
          "pending-ids": X.value,
          paging: Ie.value.paging,
          destinations: pe,
          person: de,
          move: Te,
          "open-issue-state": e.openIssueState,
          "status-host": s.value,
          frozen: !!e.route.issue,
          onVisible: _,
          onHold: U,
          onWindow: ne,
          onOpen: L,
          onMore: r(ee).more,
          onPrefetch: h[4] || (h[4] = (A) => u("prefetchIssue", A)),
          onCancelPrefetch: h[5] || (h[5] = (A) => u("cancelPrefetch"))
        }, null, 8, ["active", "columns", "context", "placements", "writable", "compact", "pending-ids", "paging", "open-issue-state", "status-host", "frozen", "onMore"]))
      ], 512)), [
        [wt, e.route.tab === "board"]
      ]) : J("", !0),
      (f(), Z(Rt, { max: 1 }, [
        Be.value && r(se) ? (f(), Z(r(o), {
          key: 0,
          ref_key: "backlogTable",
          ref: T,
          page: r(se),
          "page-index": r(Ne),
          label: e.sharedView?.title ?? "Backlog",
          columns: qe.value,
          context: r(ye),
          writable: W.value,
          "can-edit": !!e.fieldControl,
          fetching: r(Le),
          person: de,
          "pending-ids": X.value,
          onOpen: L,
          onPage: r(ee).pageBacklog,
          onEdit: Ve
        }, {
          empty: Oe(() => [
            K(At, {
              icon: "tabler:list-details",
              role: "status",
              title: c.value.length ? "No issues match these filters." : e.sharedView ? "No issues in this view." : "No issues in the backlog."
            }, null, 8, ["title"])
          ]),
          _: 1
        }, 8, ["page", "page-index", "label", "columns", "context", "writable", "can-edit", "fetching", "pending-ids", "onPage"])) : J("", !0)
      ], 1024)),
      g.value && W.value && e.fieldControl ? (f(), Z(r(a), {
        key: g.value.id,
        board: e.board.board_id,
        work: e.work,
        item: g.value,
        fields: r(ye).fields,
        "field-control": e.fieldControl,
        pending: X.value.has(g.value.id),
        locked: !!I.value,
        "mutation-error": R.value,
        onClose: h[6] || (h[6] = (A) => g.value = void 0),
        onApply: Me,
        onRetry: h[7] || (h[7] = (A) => I.value && ue(I.value))
      }, null, 8, ["board", "work", "item", "fields", "field-control", "pending", "locked", "mutation-error"])) : J("", !0)
    ], 8, Ui)), [
      [wt, e.route.tab === "board" || Be.value]
    ]) : J("", !0);
  }
}), Gi = /* @__PURE__ */ je({
  __name: "DrawerExtensions",
  props: {
    board: {},
    item: {},
    placements: {}
  },
  setup(e) {
    const t = e, n = H(() => t.item && Wn(t.placements, t.item.type));
    return (a, o) => e.item && n.value ? (f(), q(_e, { key: 0 }, [
      (f(!0), q(_e, null, Ue(n.value.badges, (i) => (f(), Z(xt, {
        key: i.id,
        placement: i,
        input: { item: r(Ba)(e.item) }
      }, null, 8, ["placement", "input"]))), 128)),
      (f(!0), q(_e, null, Ue(n.value.panels, (i) => (f(), Z(xt, {
        key: i.id,
        placement: i,
        input: { board: e.board, item: e.item.id }
      }, null, 8, ["placement", "input"]))), 128))
    ], 64)) : J("", !0);
  }
}), ua = "/work-kanban", Yi = /* @__PURE__ */ new Set(["board", "issue"]), Xi = /^[a-z][a-z0-9_-]*$/;
function ca(e) {
  if (e)
    try {
      const t = decodeURIComponent(e);
      if (t !== "." && t !== ".." && !/[/\\\s?#]/u.test(t)) return t;
    } catch {
      return;
    }
}
function Zi(e) {
  if (!e) return { tab: "board" };
  const [t, n, ...a] = e.split("/"), o = ca(n);
  if (t !== "board" || !o) return;
  const i = a[0], u = i && !Yi.has(i) && Xi.test(i) ? i : "board", c = u === "board" ? a : a.slice(1);
  if (!c.length) return { board: o, tab: u };
  const b = ca(c[1]);
  if (c.length === 2 && c[0] === "issue" && b) return { board: o, tab: u, issue: b };
}
function at({ board: e, tab: t, issue: n }) {
  if (!e) return "";
  const a = "board/" + encodeURIComponent(e), o = t === "board" ? a : a + "/" + t;
  return n ? o + "/issue/" + encodeURIComponent(n) : o;
}
function da(e, t) {
  return at({ board: e, tab: "board", issue: t });
}
function fa(e, t) {
  const n = Zi(e);
  return n?.issue && n.tab === "board" && t && t.board === n.board ? { ...n, tab: t.tab } : n;
}
function va(e, t, n) {
  return { board: t, tab: n.includes(e.tab) ? e.tab : "board" };
}
function Qi(e) {
  const t = at({ board: e.board, tab: e.tab });
  return { path: t, back: { within: t } };
}
const eo = {
  class: "kanban-glyph-sprite",
  "aria-hidden": "true",
  focusable: "false"
}, to = ["id"], ao = /* @__PURE__ */ je({
  __name: "GlyphSprite",
  setup(e) {
    return (t, n) => (f(), q("svg", eo, [
      (f(!0), q(_e, null, Ue(r(Kn), (a) => (f(), q("symbol", {
        id: r(La)(a),
        key: a,
        viewBox: "0 0 24 24"
      }, [
        K(r(ze), {
          icon: a,
          width: "24",
          height: "24"
        }, null, 8, ["icon"])
      ], 8, to))), 128))
    ]));
  }
}), no = {
  key: 0,
  class: "kx-system-tab-count"
}, io = /* @__PURE__ */ je({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (f(), Z(r(nn), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: Oe(() => [
        K(r(an), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Oe(() => [
            (f(!0), q(_e, null, Ue(e.items, (a) => (f(), Z(r(tn), ha({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: Oe(() => [
                it(fe(a.label), 1),
                a.count !== void 0 ? (f(), q("b", no, fe(a.count), 1)) : J("", !0)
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
}), oo = { class: "kanban-chrome" }, so = { class: "kx-head kanban-head" }, ro = { class: "kx-head-icon" }, lo = { class: "kx-head-text" }, uo = { class: "kanban-board-picker-actions" }, co = {
  key: 0,
  role: "alert"
}, fo = ["title"], vo = { class: "kx-head-actions kanban-actions" }, bo = /* @__PURE__ */ je({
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
    const n = e, a = t, o = j(), i = j(!1);
    oe(() => n.refreshing, (S, T, B) => {
      if (i.value = !1, !S) return;
      const X = setTimeout(() => {
        i.value = !0;
      }, 200);
      B(() => clearTimeout(X));
    }, { immediate: !0 });
    const u = H(() => n.summary ?? "Track and plan issues."), c = {
      label: { class: "kanban-picker-title" },
      pcFilter: { root: { "aria-label": "Search boards" } },
      overlay: { class: "kanban-picker-overlay" },
      listContainer: { class: "kanban-picker-list" }
    };
    function b() {
      o.value?.hide(), a("create");
    }
    function v(S) {
      o.value?.hide(), a("copy", S);
    }
    function s(S) {
      n.tabs.some((T) => T.value === S) && a("tab", S);
    }
    return (S, T) => (f(), q("div", oo, [
      te("header", so, [
        te("div", ro, [
          K(r(ze), {
            icon: "tabler:layout-kanban",
            "aria-hidden": "true"
          })
        ]),
        te("div", lo, [
          T[6] || (T[6] = te("h1", { class: "kanban-visually-hidden" }, "Kanban", -1)),
          K(r(Mt), {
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
            "onUpdate:modelValue": T[3] || (T[3] = (B) => typeof B == "string" && a("select", B))
          }, {
            dropdownicon: Oe(() => [
              K(r(ze), {
                icon: "tabler:selector",
                "aria-hidden": "true"
              })
            ]),
            footer: Oe(() => [
              te("div", uo, [
                e.pageError ? (f(), q("small", co, fe(e.pageError), 1)) : J("", !0),
                e.hasMore ? (f(), Z(r(Fe), {
                  key: 1,
                  type: "button",
                  size: "small",
                  text: "",
                  loading: e.paging,
                  label: e.pageError ? "Retry loading boards" : "Load more boards",
                  onClick: T[0] || (T[0] = bt((B) => a("loadMore"), ["stop"]))
                }, null, 8, ["loading", "label"])) : J("", !0),
                K(r(Fe), {
                  type: "button",
                  size: "small",
                  text: "",
                  label: "New board",
                  onClick: bt(b, ["stop"])
                }, {
                  icon: Oe(() => [
                    K(r(ze), {
                      icon: "tabler:plus",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                e.active ? (f(), Z(r(Fe), {
                  key: 2,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy board link",
                  onClick: T[1] || (T[1] = bt((B) => v("board"), ["stop"]))
                }, {
                  icon: Oe(() => [
                    K(r(ze), {
                      icon: "tabler:link",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : J("", !0),
                e.issueOpen ? (f(), Z(r(Fe), {
                  key: 3,
                  type: "button",
                  size: "small",
                  text: "",
                  severity: "secondary",
                  label: "Copy issue link",
                  onClick: T[2] || (T[2] = bt((B) => v("issue"), ["stop"]))
                }, {
                  icon: Oe(() => [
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
            title: u.value
          }, fe(u.value), 9, fo)
        ]),
        te("div", vo, [
          e.active && e.tab === "board" ? (f(), Z(r(Fe), {
            key: 0,
            class: "kanban-icon-action",
            type: "button",
            text: "",
            severity: "secondary",
            "aria-label": "Compact card density",
            "aria-pressed": e.compact,
            title: e.compact ? "Show standard cards" : "Show compact cards",
            onClick: T[4] || (T[4] = (B) => a("density"))
          }, {
            icon: Oe(({ class: B }) => [
              K(r(ze), {
                icon: e.compact ? "tabler:layout-list" : "tabler:layout-rows",
                class: et(B),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["aria-pressed", "title"])) : J("", !0),
          Pt(S.$slots, "filters"),
          e.active ? (f(), Z(r(Fe), {
            key: 1,
            type: "button",
            text: "",
            severity: "secondary",
            class: "kanban-icon-action",
            "aria-label": "Refresh issues",
            title: "Refresh issues",
            loading: i.value,
            disabled: e.refreshing,
            onClick: T[5] || (T[5] = (B) => a("refresh"))
          }, {
            icon: Oe(({ class: B }) => [
              K(r(ze), {
                icon: "tabler:refresh",
                class: et(B),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])) : J("", !0),
          Pt(S.$slots, "create-issue")
        ])
      ]),
      K(io, {
        class: "kanban-tabs",
        value: e.tab ?? "",
        label: "Work views",
        items: n.tabs.map((B) => ({ ...B, controls: e.panel })),
        "onUpdate:value": s
      }, null, 8, ["value", "items"])
    ]));
  }
});
class _t {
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
const Va = ["board", "backlog"], mo = /* @__PURE__ */ new Set([...Va, "issue"]);
function gt(e) {
  return e.target.slice(6);
}
function za(e, t) {
  if (!t) return [];
  const n = new Set(e?.plugins?.filter((a) => a.active).map((a) => a.plugin));
  return Dt(e?.extensions, t).filter((a) => a.slot === "board_panel" && n.has(a.plugin) && !mo.has(gt(a)) && !Lt(gt(a)));
}
function qt(e, t, n = []) {
  return [...Va, ...n.map((a) => St(a)), ...za(e, t).map(gt)];
}
const po = 3;
function ho(e, t, n, a) {
  let o = new _t(t.boards), i, u;
  const c = kt(), b = re([]), v = re(), s = re(), S = re(), T = re(), B = j(!1), X = re(), R = j(!1), I = j(!1), g = re(), W = j(!0), G = re([]), ee = j(!1), ye = re(), le = H(() => qt(s.value, v.value?.access, G.value)), se = /* @__PURE__ */ new Map();
  function Ne() {
    const D = v.value?.board_id;
    if (!(!D || !s.value))
      for (se.delete(D), se.set(D, { board: v.value, schema: s.value, readView: S.value }); se.size > po; ) se.delete(se.keys().next().value);
  }
  function we() {
    b.value = o.boards, W.value = o.hasMore;
  }
  function Le(D) {
    u !== D && (i?.(), u = D, i = D ? a(D, () => ke(!0, D)) : void 0);
  }
  function ve() {
    v.value = void 0, s.value = void 0, S.value = void 0, T.value = void 0, Le();
  }
  async function ke(D = !1, $) {
    const E = e.value, Y = c();
    if (!E) {
      ve();
      return;
    }
    const l = $ ?? E.board, m = l !== v.value?.board_id || !v.value, p = m && !D && l ? se.get(l) : void 0;
    m && (Ne(), ve()), p && (v.value = p.board, s.value = p.schema, S.value = p.readView, Le(p.board.board_id), E.board !== p.board.board_id && n({ path: at(va(E, p.board.board_id, qt(p.schema, p.board.access))) })), R.value = !1, X.value = void 0, B.value = !0;
    const L = D ? new _t(t.boards) : o;
    let _;
    const U = E.tab === "board" ? "board" : E.tab === "backlog" ? "backlog" : void 0, ne = L.resolve(l);
    function de(me, Te) {
      if (!m || p || !U) return;
      const ue = Te(qa(U)), Ve = ue.then((Me) => {
        if (Y() && e.value?.tab === U) return Ln(t, U, Me);
      });
      return ue.catch(() => {
      }), Ve.catch(() => {
      }), { board: me, tab: U, view: ue, page: Ve };
    }
    const Pe = l ? t.schema(l) : void 0, Se = l && (m && !p || D) ? Et(t, l) : void 0, pe = l && Se ? de(l, Se) : void 0;
    Pe?.catch(() => {
    });
    try {
      if (_ = await ne, !Y()) return;
      if (o = L, we(), !_) {
        l && se.delete(l), ve(), R.value = !!l;
        return;
      }
      if (_.status && _.status !== "ready") {
        Le(), v.value = _, s.value = void 0, S.value = void 0;
        return;
      }
      const me = Pe ?? t.schema(_.board_id), Te = Se ?? (m && !p || D ? Et(t, _.board_id) : S.value);
      T.value = pe ?? (Te && de(_.board_id, Te)), Le(_.board_id);
      const ue = await me;
      if (!Y()) return;
      if (S.value = Te, v.value = _, s.value = ue, !p && (!E.board || $ && E.board !== _.board_id)) {
        const Ve = va(E, _.board_id, qt(ue, _.access));
        n({ path: at(Ve) });
      }
    } catch (me) {
      if (!Y()) return;
      ct(me) ? (l && se.delete(l), ve(), _ && me instanceof Ye && me.status !== 401 ? o.remove(_.board_id) : o = new _t(t.boards), we(), R.value = !0) : X.value = me;
    } finally {
      Y() && (B.value = !1);
    }
  }
  async function Be() {
    if (I.value) return;
    const D = o;
    I.value = !0, g.value = void 0;
    try {
      await D.loadMore(), o === D && we();
    } catch ($) {
      o === D && (g.value = $);
    } finally {
      I.value = !1;
    }
  }
  const qe = kt();
  oe(S, async (D) => {
    const $ = qe();
    if (G.value = [], ee.value = !1, ye.value = void 0, !!D)
      try {
        const E = await D.shared();
        $() && (G.value = E);
      } catch (E) {
        $() && (ye.value = E);
      } finally {
        $() && (ee.value = !0);
      }
  }), oe([() => e.value?.board, () => !!e.value], ([D, $]) => {
    (!$ || !v.value || D !== v.value.board_id) && ke();
  }, { immediate: !0 }), st(() => {
    c(), i?.();
  });
  function ae(D) {
    !v.value || !le.value.includes(D) || n({ path: at({ board: v.value.board_id, tab: D }) });
  }
  function Ie(D, $ = v.value?.board_id) {
    $ && e.value && n({ path: da($, D) });
  }
  let z;
  oe(e, (D, $) => {
    z = $;
  }, { flush: "sync" });
  function xe() {
    const D = e.value;
    if (!D?.issue) return;
    const $ = Qi(D);
    n(z && !z.issue && at(z) === $.path ? $ : { path: $.path });
  }
  function He() {
    const D = v.value, $ = e.value;
    if (!D || !$) return;
    const E = { ...$, board: D.board_id };
    return {
      board: `${ua}/${at({ ...E, issue: void 0 })}`,
      issue: E.issue ? `${ua}/${da(D.board_id, E.issue)}` : void 0
    };
  }
  return {
    boards: b,
    board: v,
    schema: s,
    firstView: T,
    readView: S,
    sharedViews: G,
    sharedLoaded: ee,
    sharedError: ye,
    allowedTabs: le,
    loading: B,
    error: X,
    missing: R,
    paging: I,
    pagingError: g,
    hasMore: W,
    refresh: ke,
    loadMore: Be,
    openTab: ae,
    openIssue: Ie,
    closeIssue: xe,
    links: He,
    select: (D) => D !== v.value?.board_id ? ke(!1, D) : void 0,
    created: (D) => ke(!0, D)
  };
}
const go = ["data-issue-full", "data-issue-open"], yo = ["inert"], wo = ["id", "aria-label"], ko = {
  key: 0,
  class: "kanban-copy-status",
  role: "status"
}, xo = {
  key: 1,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, So = {
  key: 2,
  class: "kanban-notice",
  role: "status"
}, Mo = {
  key: 3,
  class: "kanban-notice",
  role: "status"
}, $o = {
  key: 4,
  class: "kanban-views"
}, Co = {
  key: 5,
  class: "kanban-notice",
  role: "status"
}, Io = {
  key: 0,
  class: "kanban-notice kx-notice error",
  role: "alert"
}, To = {
  key: 1,
  class: "kanban-notice",
  role: "status"
}, _o = {
  key: 0,
  class: "kanban-visually-hidden",
  role: "status"
}, qo = /* @__PURE__ */ je({
  __name: "KanbanPage",
  setup(e) {
    const t = lt(() => import("./CreateIssue-DCeOuYxg.js")), n = lt(() => import("./FieldControl-D3jKqK66.js")), a = () => import("./IssueDrawer-C02yZ1ly.js"), o = lt(a), i = lt(() => import("./NewBoardDialog-DNpEKI8o.js")), u = ja(), c = Nt(), b = Wa(), v = j(), s = H((w) => {
      const k = fa(v.value ?? u.value.route, w);
      return k?.board === w?.board && k?.tab === w?.tab && k?.issue === w?.issue ? w : k;
    });
    oe(() => u.value.route, () => {
      v.value = void 0;
    }, { flush: "sync" });
    function S(w) {
      const k = fa(w.path, s.value);
      k?.board && (k.board === s.value?.board || k.board === z.value?.board_id) && (v.value = w.path), b("navigate", w);
    }
    const T = dn((w) => ga.request(w)), B = j(!1), X = j(!1), R = j(!1), I = j(), g = j(""), W = j(!1), G = j(!1), ee = j(), ye = j(), le = j(), se = j(), Ne = j(), we = j(), Le = H(() => {
      const w = we.value?.openedItem;
      return w?.id === s.value?.issue ? w?.state : void 0;
    }), ve = j(), ke = re(), Be = H(() => ke.value?.item === s.value?.issue ? ke.value?.plan : void 0);
    let qe;
    const ae = ho(s, T, S, (w, k) => {
      const N = Sa(async (Ce) => {
        if (Ce.revalidate && (await k(), await Xe()), qe !== N || !de.value) return;
        const De = Math.max(
          ve.value ?? 0,
          Ce.minSeq ?? 0,
          Ce.revalidate ? xe.value?.as_of ?? 0 : 0
        ) || void 0;
        Ce.revalidate && ve.value === De && we.value?.refresh(De), ve.value = De, await Ne.value?.refresh({ ...Ce, minSeq: De });
      });
      qe = N;
      const ie = Ma(w, N);
      return () => {
        ie(), N.stop(), qe === N && (qe = void 0, ve.value = void 0, ke.value = void 0);
      };
    }), { boards: Ie, board: z, schema: xe, firstView: He, readView: D, sharedViews: $, sharedLoaded: E, sharedError: Y, allowedTabs: l, loading: m, error: p, missing: L, hasMore: _, paging: U, pagingError: ne } = ae, de = H(() => !!s.value && z.value?.board_id === s.value.board && !!xe.value), Pe = H(() => $.value.find((w) => St(w) === s.value?.tab)), Se = H(() => s.value && !l.value.includes(s.value.tab) && !(Lt(s.value.tab) && !E.value) ? s.value.tab : void 0), pe = H(() => s.value?.tab === "board" || s.value?.tab === "backlog" || !!Pe.value), me = j(), Te = H(() => de.value && (s.value?.issue || me.value === z.value?.board_id) ? z.value?.board_id : void 0), ue = re(), Ve = H(() => ue.value?.board === s.value?.board && ue.value?.item.id === s.value?.issue ? ue.value : void 0);
    let Me, y;
    function h() {
      clearTimeout(y), y = void 0;
    }
    function A(w) {
      if (h(), s.value?.issue) return;
      const k = z.value?.board_id;
      a().catch(() => {
      }), y = setTimeout(() => V(w, k), 80);
    }
    st(h), oe(() => s.value?.tab, h);
    function V(w, k = z.value?.board_id, N) {
      if (!k || k !== z.value?.board_id) return;
      const ie = z.value.access.write;
      if (!N && Me?.board === k && Me.issue === w && Me.writable === ie && Me.sequence === ve.value) return;
      const Ce = yn(T, k, w, ie, ve.value, N), De = { board: k, issue: w, writable: ie, sequence: ve.value, result: Ce };
      Me = De, Ce.catch(() => {
        Me === De && (Me = void 0);
      });
    }
    function $e(w, k, N, ie) {
      const Ce = Me;
      if (Ce?.board === w && Ce.issue === k && Ce.writable === N && Ce.sequence === ie)
        return Ce.result;
    }
    function Re(w, k) {
      h(), V(w, k), ae.openIssue(w, k);
    }
    function Ke(w, k) {
      z.value && (ue.value = { board: z.value.board_id, item: w, assignee: k }), Re(w.id);
    }
    oe([Te, () => s.value?.issue], ([w, k]) => {
      w && k ? V(k, w) : (h(), ue.value = void 0);
    }, { flush: "sync" }), oe(() => z.value?.board_id, () => {
      Me = void 0;
    }), oe(() => de.value && z.value?.board_id, (w, k, N) => {
      if (!w) return;
      const ie = le.value?.ownerDocument.defaultView;
      if (!ie?.requestIdleCallback) return;
      let Ce = 0, De = !0;
      const Na = ie.requestAnimationFrame(() => {
        Ce = ie.requestIdleCallback(() => {
          a().then(() => {
            De && (me.value = w);
          }, () => {
          });
        }, { timeout: 600 });
      });
      N(() => {
        De = !1, ie.cancelAnimationFrame(Na), ie.cancelIdleCallback(Ce);
      });
    });
    const We = /* @__PURE__ */ new Map();
    oe(() => z.value?.board_id, () => We.clear()), gn({
      board: H(() => z.value?.board_id),
      schema: xe,
      resolve(w) {
        const k = z.value?.board_id;
        if (!k) return Promise.reject(new Error("No board is open."));
        let N = We.get(w);
        return N || (N = T.boardRead(k, "get", { item: { key: w } }).then((ie) => ie.item.id), N.catch(() => We.delete(w)), We.set(w, N)), N;
      }
    });
    const Je = H(() => z.value ? Dt(xe.value?.extensions, z.value.access) : []), d = H(() => za(xe.value, z.value?.access)), x = H(() => d.value.find((w) => gt(w) === s.value?.tab)), M = { board: "Board", backlog: "Backlog" }, F = H(() => l.value.map((w) => ({
      value: w,
      label: M[w] ?? $.value.find((k) => St(k) === w)?.title ?? d.value.find((k) => gt(k) === w)?.title ?? w
    })));
    oe(s, () => {
      G.value = !1, g.value = "";
    }), oe(() => s.value?.issue, (w) => {
      w !== ke.value?.item && (ke.value = void 0);
    });
    let O;
    oe(() => s.value?.issue, (w, k) => {
      if (w && !k) {
        const N = le.value?.getRootNode();
        let ie = N instanceof ShadowRoot || N instanceof Document ? N.activeElement : void 0;
        if (ie && le.value?.contains(ie)) {
          for (; ie.shadowRoot?.activeElement; ) ie = ie.shadowRoot.activeElement;
          ie instanceof HTMLElement && (O = ie);
        }
      } else if (!w) {
        const N = O;
        O = void 0, Xe(() => {
          N?.isConnected && N.focus({ preventScroll: !0 });
        });
      }
    }, { flush: "sync" }), oe(() => z.value?.board_id, () => {
      R.value = !1, I.value = void 0;
    });
    let C = !1;
    ba(() => {
      C && (qe ? P(void 0, !0) : ae.refresh(!0)), C = !0;
    });
    function P(w, k = !1, N) {
      qe?.invalidate(w, k, N);
    }
    function Q() {
      qe ? P(void 0, !0) : ae.refresh(!0);
    }
    function ce(w) {
      ct(w) && P(void 0, !0);
    }
    function be({ detail: w, plan: k }) {
      ke.value = { item: w.item.id, plan: k }, Ke(w.item);
    }
    function he(w) {
      const { id: k, key: N, type: ie, state: Ce, version: De } = w;
      return { id: k, key: N, type: ie, state: Ce, version: De, values: { title: fn(w) } };
    }
    function Ae(w, k, N) {
      P(k, !1, N), V(w, z.value?.board_id, N), Re(w);
    }
    function Ee() {
      I.value = z.value?.board_id, R.value = !0;
    }
    function ge() {
      X.value = !0, B.value = !0;
    }
    async function Ge(w) {
      const k = ae.links()?.[w];
      if (k)
        try {
          await navigator.clipboard.writeText(new URL(k, document.baseURI).href), g.value = w === "board" ? "Board link copied." : "Issue link copied.";
        } catch {
          g.value = "Could not copy the link.";
        }
    }
    return (w, k) => (f(), q("section", {
      ref_key: "surface",
      ref: ee,
      class: "kanban-page",
      "aria-label": "Kanban",
      "data-issue-full": G.value,
      "data-issue-open": !!(we.value && s.value?.issue)
    }, [
      K(bo, {
        boards: r(Ie),
        active: r(z),
        summary: Ne.value?.boardSummary,
        tab: s.value?.tab,
        tabs: F.value,
        panel: r(c),
        "has-more": r(_),
        paging: r(U),
        "page-error": r(ne) ? r(nt)(r(ne)).message : void 0,
        "issue-open": !!s.value?.issue,
        compact: W.value,
        refreshing: r(m),
        onSelect: r(ae).select,
        onLoadMore: r(ae).loadMore,
        onCreate: ge,
        onCopy: Ge,
        onTab: r(ae).openTab,
        onDensity: k[1] || (k[1] = (N) => W.value = !W.value),
        onRefresh: Q
      }, ma({ _: 2 }, [
        de.value && pe.value ? {
          name: "filters",
          fn: Oe(() => [
            te("div", {
              ref_key: "filterHost",
              ref: se,
              class: "kanban-filter-host"
            }, null, 512)
          ]),
          key: "0"
        } : void 0,
        de.value && r(z) && r(xe) && r(z).access.write ? {
          name: "create-issue",
          fn: Oe(() => [
            K(r(Fe), {
              type: "button",
              label: "Create issue",
              onClick: Ee
            }, {
              icon: Oe(({ class: N }) => [
                K(r(ze), {
                  icon: "tabler:plus",
                  class: et(N),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }),
            I.value === r(z).board_id ? (f(), Z(r(t), {
              visible: R.value,
              "onUpdate:visible": k[0] || (k[0] = (N) => R.value = N),
              key: r(z).board_id,
              board: r(z),
              schema: r(xe),
              work: r(T),
              onCreated: Ae,
              onDenied: ce
            }, null, 8, ["visible", "board", "schema", "work"])) : J("", !0)
          ]),
          key: "1"
        } : void 0
      ]), 1032, ["boards", "active", "summary", "tab", "tabs", "panel", "has-more", "paging", "page-error", "issue-open", "compact", "refreshing", "onSelect", "onLoadMore", "onTab"]),
      te("div", {
        ref_key: "body",
        ref: ye,
        class: "kanban-body"
      }, [
        te("div", {
          ref_key: "main",
          ref: le,
          class: "kanban-main",
          inert: G.value || void 0
        }, [
          te("div", {
            id: r(c),
            class: "kanban-content",
            role: "tabpanel",
            "aria-label": s.value?.tab ?? "Board"
          }, [
            g.value && !s.value?.issue ? (f(), q("div", ko, fe(g.value), 1)) : J("", !0),
            r(p) ? (f(), q("div", xo, [
              K(r(ze), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              }),
              te("span", null, fe(r(nt)(r(p)).message), 1),
              K(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: k[2] || (k[2] = (N) => r(qe) ? Q() : r(ae).refresh(!0))
              })
            ])) : J("", !0),
            s.value ? r(L) ? (f(), q("div", Mo, "This board is no longer available in Kanban.")) : !de.value && r(m) ? (f(), q("div", $o, [
              K($a, {
                variant: s.value.tab === "board" ? "board" : "rows",
                label: "Loading boards…",
                compact: W.value
              }, null, 8, ["variant", "compact"])
            ])) : r(z) && !r(xe) && !r(p) ? (f(), q("div", Co, [
              k[9] || (k[9] = it(" Work has not finished setting up this board. ", -1)),
              K(r(Fe), {
                label: "Retry",
                text: "",
                size: "small",
                onClick: k[3] || (k[3] = (N) => r(ae).refresh(!0))
              })
            ])) : !r(z) && !r(p) ? (f(), Z(At, {
              key: 6,
              role: "status",
              icon: "tabler:layout-kanban",
              title: "No Kanban boards are available.",
              cta: "New board",
              "cta-icon": "tabler:plus",
              onCta: ge
            })) : de.value && s.value && r(z) && r(xe) ? (f(), q(_e, { key: 7 }, [
              (f(), Z(Rt, { max: 3 }, [
                (f(), Z(r(Ji), {
                  ref_key: "views",
                  ref: Ne,
                  key: r(z).board_id,
                  board: r(z),
                  schema: r(xe),
                  route: s.value,
                  work: r(T),
                  "first-view": r(He),
                  "read-view": r(D),
                  "shared-view": Pe.value,
                  sequence: ve.value,
                  "field-control": r(n),
                  "use-principal-names": r(hn),
                  invalidate: P,
                  compact: W.value,
                  "filter-host": se.value,
                  "open-issue-state": Le.value,
                  onOpenIssue: Ke,
                  onMoveForm: be,
                  onPrefetchIssue: A,
                  onCancelPrefetch: h
                }, null, 8, ["board", "schema", "route", "work", "first-view", "read-view", "shared-view", "sequence", "field-control", "use-principal-names", "compact", "filter-host", "open-issue-state"]))
              ], 1024)),
              s.value && r(Lt)(s.value.tab) && r(Y) ? (f(), q("div", Io, [
                te("span", null, fe(r(nt)(r(Y)).message), 1),
                K(r(Fe), {
                  label: "Retry",
                  text: "",
                  size: "small",
                  onClick: k[4] || (k[4] = (N) => r(ae).refresh(!0))
                })
              ])) : Se.value ? (f(), q("div", To, " This view is not enabled for this board. ")) : (f(), Z(Rt, {
                key: r(z).board_id,
                max: 2
              }, [
                x.value ? (f(), Z(Sn, {
                  key: x.value.id,
                  placement: x.value,
                  board: r(z),
                  sequence: ve.value,
                  onOpen: Re,
                  onChanged: P
                }, null, 8, ["placement", "board", "sequence"])) : J("", !0)
              ], 1024))
            ], 64)) : J("", !0) : (f(), q("div", So, "This Kanban link is not valid."))
          ], 8, wo)
        ], 8, yo),
        s.value?.issue ? (f(), q("div", _o, fe(g.value), 1)) : J("", !0),
        de.value && s.value && r(z) && r(xe) ? (f(), q(_e, { key: 1 }, [
          Te.value ? (f(), Z(r(o), {
            ref_key: "drawer",
            ref: we,
            key: Te.value,
            board: r(z),
            schema: r(xe),
            work: r(T),
            surface: ye.value,
            "initial-issue": $e,
            issue: s.value.issue,
            "summary-item": Ve.value?.item,
            "summary-assignee": Ve.value?.assignee,
            sequence: ve.value,
            "planned-move": Be.value,
            "full-page": G.value,
            "copy-status": g.value,
            onClose: r(ae).closeIssue,
            onOpen: Re,
            onChanged: P,
            onDenied: ce,
            onCopy: k[5] || (k[5] = (N) => Ge("issue")),
            onMoveFinished: k[6] || (k[6] = (N) => ke.value = void 0),
            onFullPage: k[7] || (k[7] = (N) => G.value = N)
          }, {
            extensions: Oe(({ issue: N }) => [
              K(r(Gi), {
                board: r(z).board_id,
                item: he(N),
                placements: Je.value
              }, null, 8, ["board", "item", "placements"])
            ]),
            _: 1
          }, 8, ["board", "schema", "work", "surface", "issue", "summary-item", "summary-assignee", "sequence", "planned-move", "full-page", "copy-status", "onClose"])) : J("", !0)
        ], 64)) : J("", !0)
      ], 512),
      K(ao),
      X.value ? (f(), Z(r(i), {
        key: 0,
        visible: B.value,
        "onUpdate:visible": k[8] || (k[8] = (N) => B.value = N),
        work: r(T),
        onCreated: r(ae).created
      }, null, 8, ["visible", "work", "onCreated"])) : J("", !0)
    ], 8, go));
  }
}), Po = { rootComponent: qo, plugins: [Da] }, rs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  config: Po
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ca as A,
  yn as B,
  es as C,
  Zo as D,
  kt as E,
  is as F,
  un as G,
  Do as H,
  nt as I,
  En as J,
  ns as K,
  ei as L,
  rs as M,
  Ye as W,
  io as _,
  as as a,
  ss as b,
  Jo as c,
  pn as d,
  hn as e,
  vn as f,
  Yn as g,
  ts as h,
  Ho as i,
  da as j,
  ua as k,
  ct as l,
  Ft as m,
  Ot as n,
  Xo as o,
  Bt as p,
  os as q,
  Ko as r,
  Go as s,
  fn as t,
  Uo as u,
  Yo as v,
  ut as w,
  Qo as x,
  ai as y,
  $a as z
};
