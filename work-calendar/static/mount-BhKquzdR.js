import { u as et, a as tt, b as nt, P as at } from "./wc-runtime-BGqR6wyP.js";
import { defineComponent as V, openBlock as h, createElementBlock as g, createElementVNode as b, normalizeClass as he, createVNode as k, unref as c, toDisplayString as $, renderSlot as Re, createTextVNode as Q, createCommentVNode as C, createBlock as R, createSlots as ot, withCtx as M, computed as _, Fragment as T, renderList as N, withModifiers as it, normalizeStyle as ce, shallowRef as q, ref as S, onScopeDispose as ae, triggerRef as De, useTemplateRef as _e, watch as j, nextTick as st } from "vue";
import { Icon as P } from "@iconify/vue";
import E from "primevue/button";
import Ae from "primevue/skeleton";
import { api as rt } from "@wippy-fe/proxy";
import lt from "primevue/datepicker";
import dt from "primevue/popover";
const ut = ["role"], ct = { class: "kx-empty-title" }, vt = {
  key: 0,
  class: "kx-empty-sub"
}, Se = /* @__PURE__ */ V({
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
    return (t, n) => (h(), g("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      b("div", {
        class: he(["kx-empty-ico", e.tone])
      }, [
        k(c(P), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      b("div", ct, $(e.title), 1),
      e.hint || t.$slots.hint ? (h(), g("p", vt, [
        Re(t.$slots, "hint", {}, () => [
          Q($(e.hint), 1)
        ])
      ])) : C("", !0),
      e.cta ? (h(), R(c(E), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (i) => t.$emit("cta"))
      }, ot({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: M(({ class: i }) => [
            k(c(P), {
              icon: e.ctaIcon,
              class: he(i),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : C("", !0)
    ], 8, ut));
  }
});
function Pe() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
const Be = 864e5, F = (e) => Date.parse(e + "T00:00:00Z"), Ne = (e) => new Date(e).toISOString().slice(0, 10);
function z(e, t) {
  return Ne(F(e) + t * Be);
}
function ft(e, t) {
  return Math.round((F(t) - F(e)) / Be);
}
function Te(e = /* @__PURE__ */ new Date()) {
  const t = (n) => String(n).padStart(2, "0");
  return `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())}`;
}
function U(e) {
  return e.slice(0, 7);
}
function pe(e, t) {
  const n = new Date(F(e + "-01"));
  return n.setUTCMonth(n.getUTCMonth() + t), Ne(n.valueOf()).slice(0, 7);
}
function mt(e) {
  const t = e + "-01", n = z(t, -((new Date(F(t)).getUTCDay() + 6) % 7)), i = pe(e, 1) + "-01", d = [];
  for (let f = n; f < i; f = z(f, 7))
    d.push(Array.from({ length: 7 }, (p, o) => z(f, o)));
  return d;
}
function L(e, t) {
  return new Date(F(e)).toLocaleDateString(void 0, { ...t, timeZone: "UTC" });
}
function ge(e) {
  return typeof e == "string" && /^\d{4}-\d{2}-\d{2}/.test(e) ? e.slice(0, 10) : void 0;
}
function Ie(e, t) {
  return ge(e) ? t + e.slice(10) : t;
}
class I extends Error {
  constructor(t, n, i) {
    super(t.message ?? t.error ?? `${n} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = i;
  }
}
function ee(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function ze(e, t, n) {
  return new I({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: ee(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, n);
}
function ht(e, t) {
  if (e instanceof I) return e;
  if (ee(e) && ee(e.response) && ee(e.response.data)) {
    const { data: n, status: i } = e.response;
    return ze(n, t, typeof i == "number" ? i : void 0);
  }
  return e instanceof Error ? e : new I({ kind: "UNAVAILABLE" }, t);
}
async function pt(e, t) {
  let n;
  try {
    n = (await e()).data;
  } catch (i) {
    throw ht(i, t);
  }
  if (n?.success === !0 && n.data !== void 0) return n.data;
  throw n?.success === !1 ? ze(n, t) : new I({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
function oe(e, t, n, i) {
  return pt(() => rt.post(`/api/v1/work/boards/${encodeURIComponent(e)}/${t}`, n), i);
}
function gt(e) {
  return oe(e, "get_schema", {}, "Board schema");
}
async function yt(e, t) {
  const n = await oe(e, "query", t, "Calendar");
  if (n.reindexing || n.incomplete)
    throw new I({ details: { code: "work_read_incomplete" }, retryable: !0 }, "Calendar", 503);
  return { rows: n.items ?? [], after: n.after };
}
async function wt(e, t) {
  return (await oe(e, "count", { where: t }, "Item count")).total;
}
async function bt(e, t, n) {
  const i = await oe(e, "apply", {
    key: crypto.randomUUID(),
    mode: "atomic",
    ops: [{ op: "set", item: t, values: n }]
  }, "Date"), d = i.outcomes.find((f) => f.rolled_back || !["applied", "unchanged"].includes(f.status));
  if (d) throw new I({ details: { code: d.findings?.[0]?.code ?? d.status } }, "Date", 409);
  return i.seq ?? i.as_of;
}
const kt = "kickside.work.calendar:plugin";
function $t(e) {
  const n = (Array.isArray(e.plugins) ? e.plugins : []).find((a) => a.plugin === kt)?.config ?? {}, i = (a) => e.compiled.fields.find((s) => s.code === a && s.form === "time" && !["set", "list"].includes(s.cardinality ?? "")), d = (a) => a?.index !== void 0 && a.index !== "none", f = i(n.due_field ?? "due_date"), p = i(n.start_field), o = [f, p].find((a) => a && !d(a));
  return f && !o ? { dates: { due: f, start: p } } : { unindexed: o };
}
function Ct(e, t, n) {
  return e.processes.find((d) => d.id === e.item_types.find((f) => f.id === t.type)?.process)?.states.find((d) => d.id === n);
}
function xt(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" ? "success" : e?.kind === "gate" || e?.id === "review" ? "warn" : e?.category === "started" ? "info" : void 0;
}
function Dt(e, t, n) {
  const i = typeof n.state == "string" ? [n.state] : Object.values(n.state), d = i.map((a) => Ct(e, n, a)), f = ge(n.values[t.due.code]), p = t.start && ge(n.values[t.start.code]), o = n.values.title ?? n.values.name;
  return {
    id: n.id,
    item: n,
    due: f,
    // An item that starts after it is due stands on its due date.
    start: p && f && p < f ? p : f,
    title: typeof o == "string" && o ? o : n.key,
    status: d.map((a, s) => a?.name ?? i[s].replaceAll("_", " ")).join(", "),
    tone: xt(d[0]),
    done: d.every((a) => a?.category === "completed" || a?.category === "canceled")
  };
}
const Ue = { field: "category", op: "nin", value: ["completed", "canceled"] };
function _t(e, t, n) {
  const i = (d) => ({ field: d.code, op: "lt", value: n });
  return { and: [
    { field: e.due.code, op: "gte", value: t },
    e.start ? { or: [i(e.due), i(e.start)] } : i(e.due)
  ] };
}
function At(e, t) {
  return { and: [{ field: e.due.code, op: "lt", value: t }, Ue] };
}
function Oe(e, t) {
  const n = e.item_types.filter((i) => i.fields?.includes(t.due.code)).map((i) => i.id);
  return { and: [{ field: t.due.code, op: "is_null", value: !0 }, { field: "type", op: "in", value: n }, Ue] };
}
function St(e, t, n) {
  const i = t[0], d = t[6], f = Array.from({ length: n }, () => /* @__PURE__ */ new Set()), p = [], o = /* @__PURE__ */ new Map(), a = e.filter((s) => s.due && s.start <= d && s.due >= i).sort((s, l) => ve(s.start, l.start) || ve(l.due, s.due) || ve(s.id, l.id));
  for (const s of a) {
    const l = t.filter((w) => w >= s.start && w <= s.due), m = f.findIndex((w) => !l.some((v) => w.has(v)));
    if (m < 0) {
      for (const w of l) o.set(w, (o.get(w) ?? 0) + 1);
      continue;
    }
    for (const w of l) f[m].add(w);
    p.push({ entry: s, row: m, column: t.indexOf(l[0]) + 1, span: l.length, continues: s.start < i, extends: s.due > d });
  }
  return { bars: p, more: o };
}
function ve(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function Tt(e, t) {
  return e.filter((n) => n.due && n.start <= t && n.due >= t);
}
function qe(e) {
  return e instanceof I && [401, 403, 404].includes(e.status ?? 0);
}
const Ee = {
  work_read_incomplete: "Work is updating this board. Try again in a moment.",
  permission_denied: "You do not have permission to make this change.",
  field_denied: "You cannot change this date.",
  field_read_only: "You cannot change this date.",
  item_not_found: "This is no longer on the board."
};
function te(e) {
  const t = e instanceof I ? e.details?.code : void 0;
  if (typeof t == "string" && Object.hasOwn(Ee, t)) return Ee[t];
  const n = e instanceof I ? e.status : void 0;
  return n === 403 ? "You do not have access to do that." : n === 404 ? "That board or item is no longer available." : e instanceof I ? "Work could not complete the request. Try again." : "Could not reach Work. Check your connection and try again.";
}
const It = { class: "kx-notice-text" }, Ot = /* @__PURE__ */ V({
  __name: "KxNotice",
  props: {
    severity: { default: "info" }
  },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const n = e, i = t, d = _(() => n.severity === "danger" ? "error" : n.severity), f = _(
      () => n.severity === "danger" ? "tabler:alert-triangle" : n.severity === "success" ? "tabler:circle-check" : "tabler:info-circle"
    );
    return (p, o) => (h(), g("div", {
      class: he(["kx-notice", d.value]),
      role: "status"
    }, [
      k(c(P), {
        icon: f.value,
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      b("span", It, [
        Re(p.$slots, "default")
      ]),
      b("button", {
        type: "button",
        class: "kx-iconbtn sm",
        "aria-label": "Dismiss",
        onClick: o[0] || (o[0] = (a) => i("dismiss"))
      }, [
        k(c(P), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])
    ], 2));
  }
}), Et = { class: "calendar-list" }, Lt = ["data-done"], Mt = ["title", "onClick", "onPointerdown"], Rt = ["data-tone"], Pt = { class: "calendar-title" }, ne = /* @__PURE__ */ V({
  __name: "ItemList",
  props: {
    entries: {},
    writable: { type: Boolean },
    note: { type: Function }
  },
  emits: ["open", "date", "grab"],
  setup(e) {
    return (t, n) => (h(), g("ul", Et, [
      (h(!0), g(T, null, N(e.entries, (i) => (h(), g("li", {
        key: i.id,
        class: "calendar-row",
        "data-done": i.done || void 0
      }, [
        b("button", {
          type: "button",
          class: "calendar-open",
          title: i.title,
          onClick: (d) => t.$emit("open", i),
          onPointerdown: (d) => e.writable && t.$emit("grab", d, i)
        }, [
          b("i", {
            class: "calendar-dot",
            "data-tone": i.tone,
            "aria-hidden": "true"
          }, null, 8, Rt),
          b("span", Pt, $(i.title), 1),
          b("small", null, $(e.note?.(i) ?? i.status), 1)
        ], 40, Mt),
        e.writable ? (h(), R(c(E), {
          key: 0,
          type: "button",
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": (i.due ? "Change the due date of " : "Set a due date for ") + i.title,
          onClick: it((d) => t.$emit("date", d, i), ["stop"])
        }, {
          icon: M(() => [
            k(c(P), {
              icon: "tabler:calendar-plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label", "onClick"])) : C("", !0)
      ], 8, Lt))), 128))
    ]));
  }
}), Bt = { class: "calendar-agenda" }, Nt = ["data-today"], zt = {
  key: 1,
  class: "calendar-hint"
}, Ut = /* @__PURE__ */ V({
  __name: "AgendaList",
  props: {
    weeks: {},
    month: {},
    today: {},
    entries: {},
    overdue: {},
    writable: { type: Boolean }
  },
  emits: ["open", "date"],
  setup(e) {
    const t = e, n = _(() => {
      const o = U(t.today) === t.month ? t.today : t.month + "-01";
      return t.weeks.flat().filter((a) => a >= o && U(a) === t.month).flatMap((a) => {
        const s = t.entries.filter((l) => l.due >= a && (l.start < o ? o : l.start) === a);
        return s.length ? [{ day: a, entries: s }] : [];
      });
    }), i = (o) => L(o, { day: "numeric", month: "short" }), d = (o) => "due " + i(o.due), f = (o) => o.due > o.start ? "until " + i(o.due) : o.status, p = (o) => (o === t.today ? "Today, " : "") + L(o, { ...o === t.today ? {} : { weekday: "long" }, day: "numeric", month: "long" });
    return (o, a) => (h(), g("div", Bt, [
      e.overdue.length ? (h(), g(T, { key: 0 }, [
        a[4] || (a[4] = b("h3", { "data-late": "" }, "Overdue", -1)),
        k(ne, {
          entries: e.overdue,
          writable: e.writable,
          note: d,
          onOpen: a[0] || (a[0] = (s) => o.$emit("open", s)),
          onDate: a[1] || (a[1] = (s, l) => o.$emit("date", s, l))
        }, null, 8, ["entries", "writable"])
      ], 64)) : C("", !0),
      (h(!0), g(T, null, N(n.value, ({ day: s, entries: l }) => (h(), g(T, { key: s }, [
        b("h3", {
          "data-today": s === e.today || void 0
        }, $(p(s)), 9, Nt),
        k(ne, {
          entries: l,
          writable: e.writable,
          note: f,
          onOpen: a[2] || (a[2] = (m) => o.$emit("open", m)),
          onDate: a[3] || (a[3] = (m, w) => o.$emit("date", m, w))
        }, null, 8, ["entries", "writable"])
      ], 64))), 128)),
      !e.overdue.length && !n.value.length ? (h(), g("p", zt, "Nothing is due.")) : C("", !0)
    ]));
  }
}), qt = { class: "calendar-grid" }, Vt = {
  class: "calendar-week",
  "aria-hidden": "true"
}, Wt = ["aria-label"], Yt = ["data-day", "data-out", "data-today", "data-target"], Gt = ["datetime", "aria-current"], jt = ["data-item", "data-done", "data-continues", "data-extends", "data-dragged", "data-writable", "title", "aria-label", "aria-keyshortcuts", "onClick", "onPointerdown", "onKeydown"], Ft = ["data-tone"], Kt = { class: "calendar-title" }, Xt = ["aria-label", "onClick"], Le = 3, Zt = /* @__PURE__ */ V({
  __name: "MonthGrid",
  props: {
    weeks: {},
    month: {},
    today: {},
    entries: {},
    writable: { type: Boolean },
    target: {},
    dragged: {},
    open: {}
  },
  emits: ["open", "day", "grab", "shift"],
  setup(e, { emit: t }) {
    const n = e, i = t, d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }, f = _(() => n.weeks.map((a) => ({ week: a, ...St(n.entries, a, Le) })));
    function p(a, s) {
      const l = d[a.key];
      !n.writable || !a.shiftKey || !l || (a.preventDefault(), i("shift", s, l));
    }
    function o(a) {
      const s = (m) => L(m, { day: "numeric", month: "long" }), l = a.start === a.due ? s(a.due) : `${s(a.start)} to ${s(a.due)}`;
      return `${a.title}, ${a.status}, ${l}`;
    }
    return (a, s) => (h(), g("div", qt, [
      b("div", Vt, [
        (h(!0), g(T, null, N(e.weeks[0], (l) => (h(), g("span", {
          key: l,
          class: "calendar-weekday"
        }, $(c(L)(l, { weekday: "short" })), 1))), 128))
      ]),
      (h(!0), g(T, null, N(f.value, ({ week: l, bars: m, more: w }) => (h(), g("div", {
        key: l[0],
        class: "calendar-week",
        role: "group",
        "aria-label": "Week of " + c(L)(l[0], { day: "numeric", month: "long" })
      }, [
        (h(!0), g(T, null, N(l, (v, y) => (h(), g("div", {
          key: v,
          class: "calendar-day",
          "data-day": v,
          style: ce({ gridColumn: y + 1 }),
          "data-out": c(U)(v) !== e.month || void 0,
          "data-today": v === e.today || void 0,
          "data-target": v === e.target || v === e.open || void 0
        }, [
          b("time", {
            datetime: v,
            "aria-current": v === e.today ? "date" : void 0
          }, $(Number(v.slice(8))), 9, Gt)
        ], 12, Yt))), 128)),
        (h(!0), g(T, null, N(m, (v) => (h(), g("button", {
          key: v.entry.id,
          type: "button",
          class: "calendar-item",
          "data-item": v.entry.id,
          "data-done": v.entry.done || void 0,
          "data-continues": v.continues || void 0,
          "data-extends": v.extends || void 0,
          "data-dragged": v.entry.id === e.dragged || void 0,
          "data-writable": e.writable || void 0,
          style: ce({ gridColumn: v.column + " / span " + v.span, gridRow: v.row + 2 }),
          title: v.entry.title,
          "aria-label": o(v.entry),
          "aria-keyshortcuts": e.writable ? "Shift+ArrowLeft Shift+ArrowRight Shift+ArrowUp Shift+ArrowDown" : void 0,
          onClick: (y) => a.$emit("open", v.entry),
          onPointerdown: (y) => e.writable && a.$emit("grab", y, v.entry),
          onKeydown: (y) => p(y, v.entry)
        }, [
          b("i", {
            class: "calendar-dot",
            "data-tone": v.entry.tone,
            "aria-hidden": "true"
          }, null, 8, Ft),
          b("span", Kt, $(v.entry.title), 1)
        ], 44, jt))), 128)),
        (h(!0), g(T, null, N(w, ([v, y]) => (h(), g("button", {
          key: v,
          type: "button",
          class: "calendar-more",
          style: ce({ gridColumn: l.indexOf(v) + 1, gridRow: Le + 2 }),
          "aria-label": `${y} more on ${c(L)(v, { day: "numeric", month: "long" })}`,
          onClick: (O) => a.$emit("day", v)
        }, $(y) + " more", 13, Xt))), 128))
      ], 8, Wt))), 128))
    ]));
  }
}), Ht = 5;
function Jt(e, t) {
  const n = q(), i = S();
  let d = !1, f;
  function p(s) {
    return e.value?.getRootNode()?.elementsFromPoint(s.clientX, s.clientY).map((m) => m.dataset?.day).find(Boolean);
  }
  function o(s, l) {
    if (s.button !== 0 || s.pointerType === "touch") return;
    f?.(), d = !1;
    const m = p(s), { clientX: w, clientY: v } = s, y = new AbortController(), O = (A) => {
      !n.value && Math.hypot(A.clientX - w, A.clientY - v) < Ht || (n.value = l, i.value = p(A));
    }, D = (A) => {
      const B = A && n.value ? p(A) : void 0;
      d = n.value !== void 0, f?.(), B && B !== m && t(l, B, m);
    };
    f = () => {
      y.abort(), n.value = i.value = f = void 0;
    };
    const { signal: W } = y;
    window.addEventListener("pointermove", O, { signal: W }), window.addEventListener("pointerup", D, { signal: W }), window.addEventListener("pointercancel", () => D(), { signal: W }), window.addEventListener("keydown", (A) => {
      A.key === "Escape" && D();
    }, { signal: W });
  }
  function a() {
    const s = !d;
    return d = !1, s;
  }
  return ae(() => f?.()), { dragged: n, target: i, begin: o, clicked: a };
}
const Qt = 200;
function fe(e) {
  const t = q([]), n = S(!1), i = S(!1), d = S(!1), f = q(), p = Pe(), o = _(() => t.value.map((l) => Dt(e.schema(), e.dates(), l)));
  async function a(l) {
    const m = p(), w = e.where();
    n.value = !0, f.value = void 0;
    try {
      const v = /* @__PURE__ */ new Map();
      let y;
      do {
        const O = await yt(e.board(), {
          where: w,
          order: [{ field: e.dates().due.code }],
          limit: Math.min(Qt, e.limit - v.size),
          ...l === void 0 ? {} : { min_seq: l },
          ...y === void 0 ? {} : { after: y }
        });
        if (!m()) return !1;
        for (const D of O.rows) v.set(D.id, D);
        y = O.rows.length ? O.after : void 0;
      } while (y !== void 0 && v.size < e.limit);
      return t.value = [...v.values()], d.value = y !== void 0, i.value = !0, !0;
    } catch (v) {
      return m() && (f.value = v, e.failed(v)), !1;
    } finally {
      m() && (n.value = !1);
    }
  }
  function s() {
    p(), t.value = [], n.value = i.value = d.value = !1, f.value = void 0;
  }
  return ae(p), { entries: o, pending: n, loaded: i, cut: d, error: f, load: a, clear: s };
}
function en(e) {
  const t = q(/* @__PURE__ */ new Map());
  let n = !1;
  function i(o) {
    const a = t.value.get(o.id);
    return a ? { ...o, start: a.start ?? a.due, due: a.due } : o;
  }
  function d(o, a, s = 0) {
    const l = t.value.get(o.id);
    clearTimeout(l?.timer);
    const m = { ...a, entry: o, writing: l?.writing ?? !1 };
    t.value.set(o.id, m), De(t), m.writing || (m.timer = setTimeout(() => void p(m), s));
  }
  function f(o) {
    t.value.get(o.entry.id) === o && (t.value.delete(o.entry.id), De(t));
  }
  async function p(o) {
    const { due: a, start: s } = e.dates(), { values: l } = o.entry.item, m = { [a.code]: Ie(l[a.code], o.due) };
    s && l[s.code] != null && o.start && (m[s.code] = Ie(l[s.code], o.start)), o.writing = !0;
    let w;
    try {
      w = await bt(e.board(), o.entry.id, m);
    } catch (y) {
      n || e.refused(o.entry, y);
    }
    if (o.writing = !1, n) return;
    const v = t.value.get(o.entry.id);
    if (v && v !== o) return void p(v);
    await e.written(w), f(o);
  }
  return ae(() => {
    n = !0;
    for (const o of t.value.values())
      o.timer === void 0 || o.writing || (clearTimeout(o.timer), p(o));
  }), { place: i, move: d, moved: () => [...t.value.values()].map((o) => o.entry), moving: (o) => t.value.has(o) };
}
const tn = ["data-dragging"], nn = { class: "calendar-bar" }, an = { "aria-live": "polite" }, on = {
  key: 0,
  class: "calendar-count"
}, sn = {
  key: 0,
  class: "calendar-notices"
}, rn = {
  key: 1,
  class: "kx-notice error",
  role: "alert"
}, ln = {
  key: 2,
  class: "kx-notice",
  role: "status"
}, dn = ["data-side", "aria-busy"], un = ["aria-label"], cn = {
  key: 0,
  class: "calendar-hint"
}, vn = {
  key: 1,
  class: "calendar-hint"
}, fn = {
  key: 2,
  class: "calendar-hint"
}, mn = {
  class: "calendar-hidden",
  role: "status"
}, Me = 1e3, me = 100, hn = /* @__PURE__ */ V({
  __name: "CalendarPanel",
  props: {
    board: {},
    schema: {},
    dates: {},
    writable: { type: Boolean },
    sequence: {}
  },
  emits: ["open", "changed", "denied"],
  setup(e, { emit: t }) {
    const n = e, i = t, d = _e("root"), f = _e("popover"), p = S(Te()), o = S(U(p.value)), a = S(), s = S(""), l = S(""), m = q(), w = S(), v = window.matchMedia("(max-width: 640px)"), y = S(v.matches), O = new AbortController();
    v.addEventListener("change", (r) => {
      y.value = r.matches;
    }, { signal: O.signal }), ae(() => O.abort());
    const D = _(() => mt(o.value)), W = _(() => L(o.value + "-01", { month: "long", year: "numeric" })), A = (r) => {
      qe(r) && i("denied", r);
    }, B = { board: () => n.board, schema: () => n.schema, dates: () => n.dates, failed: A }, X = fe({ ...B, limit: Me, where: () => _t(n.dates, D.value[0][0], z(D.value.at(-1)[6], 1)) }), Z = fe({ ...B, limit: me, where: () => At(n.dates, p.value) }), K = fe({ ...B, limit: me, where: () => Oe(n.schema, n.dates) }), ie = _(() => y.value && o.value === U(p.value)), Y = en({
      board: () => n.board,
      dates: () => n.dates,
      written: async (r) => {
        i("changed", r), await G(r);
      },
      refused: (r, u) => {
        s.value = `“${r.title}” keeps its date. ${te(u)}`;
      }
    }), { entries: Ve, pending: We, loaded: Ye, cut: ye, error: se } = X, { entries: Ge, cut: je } = K, re = _(() => {
      const r = new Map(Y.moved().map((u) => [u.id, u]));
      for (const u of Ve.value) r.set(u.id, u);
      return [...r.values()].map(Y.place);
    }), Fe = _(() => ie.value ? Z.entries.value.filter((r) => !Y.moving(r.id)) : []), le = _(() => Ge.value.filter((r) => !Y.moving(r.id))), Ke = _(() => a.value && a.value !== "none" ? Tt(re.value, a.value) : []);
    let H = -1;
    async function G(r = n.sequence) {
      p.value = Te(), r !== void 0 && (H = Math.max(H, r));
      const u = [X.load(r)];
      ie.value && u.push(Z.load(r)), a.value === "none" && u.push(K.load(r)), await Promise.all([...u, Xe()]);
    }
    async function Xe() {
      const r = n.board;
      try {
        const u = await wt(r, Oe(n.schema, n.dates));
        r === n.board && (w.value = u);
      } catch (u) {
        w.value = void 0, A(u);
      }
    }
    j(o, () => {
      a.value !== "none" && (a.value = void 0), X.load(n.sequence);
    }), j(() => n.board, () => {
      X.clear(), Z.clear(), K.clear(), H = -1, a.value = void 0, G();
    }), j(() => [n.schema, n.dates], () => void G()), j(ie, (r) => {
      r && Z.load(n.sequence);
    }), j(() => n.sequence, (r) => {
      r !== void 0 && r > H && G(r);
    }), G();
    const { dragged: we, target: Ze, begin: de, clicked: He } = Jt(d, (r, u, x) => {
      r.due ? be(r, ft(x ?? r.due, u)) : ke(r, u);
    });
    function be(r, u, x = 0) {
      const xe = z(r.due, u);
      Y.move(r, { start: z(r.start, u), due: xe }, x), $e(r, xe);
    }
    function ke(r, u) {
      Y.move(r, { start: r.due && r.start < r.due && r.start <= u ? r.start : void 0, due: u }), $e(r, u);
    }
    function $e(r, u) {
      s.value = "", l.value = `${r.title}, now due ${L(u, { day: "numeric", month: "long" })}`;
    }
    async function Je(r, u) {
      be(r, u, 400);
      const x = z(r.due, u);
      (x < D.value[0][0] || x > D.value.at(-1)[6]) && (o.value = U(x)), await st(), d.value?.querySelector(`[data-item="${CSS.escape(r.id)}"]`)?.focus();
    }
    function J(r) {
      He() && i("open", r.id);
    }
    function Ce(r) {
      a.value = a.value === r ? void 0 : r, a.value === "none" && K.load(n.sequence);
    }
    function ue(r, u) {
      m.value = u, f.value?.toggle(r);
    }
    function Qe(r) {
      f.value?.hide(), m.value && typeof r == "string" && r !== m.value.due && ke(m.value, r);
    }
    return (r, u) => (h(), g("section", {
      ref_key: "root",
      ref: d,
      class: "calendar",
      "aria-label": "Calendar",
      "data-dragging": c(we) ? !0 : void 0
    }, [
      b("header", nn, [
        k(c(E), {
          type: "button",
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Previous month",
          onClick: u[0] || (u[0] = (x) => o.value = c(pe)(o.value, -1))
        }, {
          icon: M(() => [
            k(c(P), {
              icon: "tabler:chevron-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        k(c(E), {
          type: "button",
          text: "",
          rounded: "",
          size: "small",
          severity: "secondary",
          "aria-label": "Next month",
          onClick: u[1] || (u[1] = (x) => o.value = c(pe)(o.value, 1))
        }, {
          icon: M(() => [
            k(c(P), {
              icon: "tabler:chevron-right",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        k(c(E), {
          type: "button",
          text: "",
          size: "small",
          severity: "secondary",
          label: "Today",
          onClick: u[2] || (u[2] = (x) => o.value = c(U)(p.value))
        }),
        b("h2", an, $(W.value), 1),
        k(c(E), {
          type: "button",
          text: a.value !== "none",
          size: "small",
          severity: "secondary",
          "aria-pressed": a.value === "none",
          onClick: u[3] || (u[3] = (x) => Ce("none"))
        }, {
          default: M(() => [
            u[7] || (u[7] = Q("No date", -1)),
            w.value !== void 0 ? (h(), g("span", on, $(w.value), 1)) : C("", !0)
          ]),
          _: 1
        }, 8, ["text", "aria-pressed"])
      ]),
      s.value || c(se) || c(ye) ? (h(), g("div", sn, [
        s.value ? (h(), R(Ot, {
          key: 0,
          severity: "danger",
          onDismiss: u[4] || (u[4] = (x) => s.value = "")
        }, {
          default: M(() => [
            Q($(s.value), 1)
          ]),
          _: 1
        })) : C("", !0),
        c(se) ? (h(), g("div", rn, [
          b("span", null, $(c(te)(c(se))), 1),
          k(c(E), {
            type: "button",
            label: "Retry",
            size: "small",
            text: "",
            onClick: u[5] || (u[5] = (x) => G())
          })
        ])) : C("", !0),
        c(ye) ? (h(), g("p", ln, "This month has more items than the calendar can show. It shows the first " + $(Me.toLocaleString()) + ".", 1)) : C("", !0)
      ])) : C("", !0),
      b("div", {
        class: "calendar-body",
        "data-side": a.value && !y.value || void 0,
        "aria-busy": c(We)
      }, [
        y.value ? !a.value && c(Ye) ? (h(), R(Ut, {
          key: 1,
          weeks: D.value,
          month: o.value,
          today: p.value,
          entries: re.value,
          overdue: Fe.value,
          writable: e.writable,
          onOpen: J,
          onDate: ue
        }, null, 8, ["weeks", "month", "today", "entries", "overdue", "writable"])) : C("", !0) : (h(), R(Zt, {
          key: 0,
          weeks: D.value,
          month: o.value,
          today: p.value,
          entries: re.value,
          writable: e.writable,
          target: c(Ze),
          dragged: c(we)?.id,
          open: a.value,
          onOpen: J,
          onDay: Ce,
          onGrab: c(de),
          onShift: Je
        }, null, 8, ["weeks", "month", "today", "entries", "writable", "target", "dragged", "open", "onGrab"])),
        a.value ? (h(), g("aside", {
          key: 2,
          class: "calendar-side",
          "aria-label": a.value === "none" ? "Items without a date" : "Items of the day"
        }, [
          a.value === "none" ? (h(), g(T, { key: 0 }, [
            u[8] || (u[8] = b("h3", null, "No date", -1)),
            e.writable && le.value.length ? (h(), g("p", cn, $(y.value ? "Choose a due date for an item." : "Drag an item to its due date."), 1)) : C("", !0),
            !le.value.length && c(K).loaded.value ? (h(), g("p", vn, "Every open item has a date.")) : C("", !0),
            k(ne, {
              entries: le.value,
              writable: e.writable,
              onOpen: J,
              onDate: ue,
              onGrab: c(de)
            }, null, 8, ["entries", "writable", "onGrab"]),
            c(je) ? (h(), g("p", fn, "These are the first " + $(me) + ".")) : C("", !0)
          ], 64)) : (h(), g(T, { key: 1 }, [
            b("h3", null, [
              Q($(c(L)(a.value, { weekday: "long", day: "numeric", month: "long" })) + " ", 1),
              k(c(E), {
                type: "button",
                text: "",
                rounded: "",
                size: "small",
                severity: "secondary",
                "aria-label": "Close the day",
                onClick: u[6] || (u[6] = (x) => a.value = void 0)
              }, {
                icon: M(() => [
                  k(c(P), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              })
            ]),
            k(ne, {
              entries: Ke.value,
              writable: e.writable,
              onOpen: J,
              onDate: ue,
              onGrab: c(de)
            }, null, 8, ["entries", "writable", "onGrab"])
          ], 64))
        ], 8, un)) : C("", !0)
      ], 8, dn),
      b("p", mn, $(l.value), 1),
      k(c(dt), {
        ref_key: "popover",
        ref: f,
        "append-to": "self",
        "aria-label": "Due date"
      }, {
        default: M(() => [
          k(c(lt), {
            "model-value": m.value?.due ? /* @__PURE__ */ new Date(m.value.due + "T00:00:00") : null,
            inline: "",
            "date-format": "yy-mm-dd",
            "update-model-type": "string",
            "onUpdate:modelValue": Qe
          }, null, 8, ["model-value"])
        ]),
        _: 1
      }, 512)
    ], 8, tn));
  }
}), pn = {
  key: 0,
  class: "calendar-state"
}, gn = {
  class: "kx-notice error",
  role: "alert"
}, yn = {
  key: 1,
  class: "calendar-state",
  role: "status"
}, wn = {
  key: 2,
  class: "calendar-state"
}, bn = /* @__PURE__ */ V({
  __name: "CalendarRoot",
  setup(e) {
    const t = et(), n = tt(), i = q(), d = q(), f = Pe(), p = _(() => i.value && $t(i.value));
    async function o() {
      const s = t.value.boardId, l = f();
      if (d.value = void 0, !s) {
        i.value = void 0;
        return;
      }
      try {
        const m = await gt(s);
        l() && (i.value = m);
      } catch (m) {
        if (!l()) return;
        d.value = m, a(m);
      }
    }
    function a(s) {
      qe(s) && n("error", { message: te(s) });
    }
    return nt(o), j(() => t.value.boardId, (s, l) => {
      s !== l && (i.value = void 0, o());
    }), (s, l) => d.value ? (h(), g("div", pn, [
      b("div", gn, [
        b("span", null, $(c(te)(d.value)), 1),
        k(c(E), {
          type: "button",
          label: "Retry",
          size: "small",
          text: "",
          onClick: o
        })
      ])
    ])) : i.value ? p.value?.dates ? (h(), R(hn, {
      key: 3,
      board: c(t).boardId,
      schema: i.value.compiled,
      dates: p.value.dates,
      writable: c(t).canWrite === !0,
      sequence: c(t).sequence,
      onOpen: l[0] || (l[0] = (m) => c(n)("issue-open", { itemId: m })),
      onChanged: l[1] || (l[1] = (m) => c(n)("board-changed", m === void 0 ? {} : { seq: m })),
      onDenied: a
    }, null, 8, ["board", "schema", "dates", "writable", "sequence"])) : (h(), g("div", wn, [
      p.value?.unindexed ? (h(), R(Se, {
        key: 0,
        icon: "tabler:calendar-off",
        title: `“${p.value.unindexed.title ?? p.value.unindexed.code}” cannot be searched yet`,
        hint: "A board administrator can turn on searching for this field in the board's settings, or update the board's pack."
      }, null, 8, ["title"])) : (h(), R(Se, {
        key: 1,
        icon: "tabler:calendar-off",
        title: "This board has no due date",
        hint: "A board administrator chooses the date field in the settings of the Calendar plugin."
      }))
    ])) : (h(), g("div", yn, [
      l[2] || (l[2] = b("span", { class: "calendar-hidden" }, "Loading calendar…", -1)),
      k(c(Ae), {
        animation: "none",
        height: "28px",
        "aria-hidden": "true"
      }),
      k(c(Ae), {
        animation: "none",
        height: "320px",
        "aria-hidden": "true"
      })
    ]));
  }
}), kn = {
  install(e) {
    e.config.globalProperties.$primevue.config.locale.firstDayOfWeek = 1;
  }
}, In = { rootComponent: bn, plugins: [at, kn] };
export {
  In as config
};
