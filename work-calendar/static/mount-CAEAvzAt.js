import { u as et, a as tt, b as nt, P as at } from "./wc-runtime-BGqR6wyP.js";
import { defineComponent as q, openBlock as h, createElementBlock as g, createElementVNode as y, normalizeClass as he, createVNode as k, unref as f, toDisplayString as $, renderSlot as Re, createTextVNode as J, createCommentVNode as C, createBlock as N, createSlots as ot, withCtx as Q, computed as _, Fragment as T, renderList as R, withModifiers as it, normalizeStyle as ce, shallowRef as U, ref as S, onScopeDispose as ae, triggerRef as De, useTemplateRef as _e, watch as Y, nextTick as st } from "vue";
import { Icon as L } from "@iconify/vue";
import F from "primevue/button";
import Ae from "primevue/skeleton";
import { api as rt } from "@wippy-fe/proxy";
import lt from "primevue/datepicker";
import dt from "primevue/popover";
const ut = ["role"], ct = { class: "kx-empty-title" }, ft = {
  key: 0,
  class: "kx-empty-sub"
}, Se = /* @__PURE__ */ q({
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
      y("div", {
        class: he(["kx-empty-ico", e.tone])
      }, [
        k(f(L), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      y("div", ct, $(e.title), 1),
      e.hint || t.$slots.hint ? (h(), g("p", ft, [
        Re(t.$slots, "hint", {}, () => [
          J($(e.hint), 1)
        ])
      ])) : C("", !0),
      e.cta ? (h(), N(f(F), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (i) => t.$emit("cta"))
      }, ot({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: Q(({ class: i }) => [
            k(f(L), {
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
const Be = 864e5, G = (e) => Date.parse(e + "T00:00:00Z"), Ne = (e) => new Date(e).toISOString().slice(0, 10);
function P(e, t) {
  return Ne(G(e) + t * Be);
}
function vt(e, t) {
  return Math.round((G(t) - G(e)) / Be);
}
function Te(e = /* @__PURE__ */ new Date()) {
  const t = (n) => String(n).padStart(2, "0");
  return `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())}`;
}
function B(e) {
  return e.slice(0, 7);
}
function pe(e, t) {
  const n = new Date(G(e + "-01"));
  return n.setUTCMonth(n.getUTCMonth() + t), Ne(n.valueOf()).slice(0, 7);
}
function mt(e) {
  const t = e + "-01", n = P(t, -((new Date(G(t)).getUTCDay() + 6) % 7)), i = pe(e, 1) + "-01", d = [];
  for (let v = n; v < i; v = P(v, 7))
    d.push(Array.from({ length: 7 }, (p, o) => P(v, o)));
  return d;
}
function E(e, t) {
  return new Date(G(e)).toLocaleDateString(void 0, { ...t, timeZone: "UTC" });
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
function Ue(e, t, n) {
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
    return Ue(n, t, typeof i == "number" ? i : void 0);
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
  throw n?.success === !1 ? Ue(n, t) : new I({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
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
  }, "Date"), d = i.outcomes.find((v) => v.rolled_back || !["applied", "unchanged"].includes(v.status));
  if (d) throw new I({ details: { code: d.findings?.[0]?.code ?? d.status } }, "Date", 409);
  return i.seq ?? i.as_of;
}
const kt = "kickside.work.calendar:plugin";
function $t(e) {
  const n = (Array.isArray(e.plugins) ? e.plugins : []).find((a) => a.plugin === kt)?.config ?? {}, i = (a) => e.compiled.fields.find((s) => s.code === a && s.form === "time" && !["set", "list"].includes(s.cardinality ?? "")), d = (a) => a?.index !== void 0 && a.index !== "none", v = i(n.due_field ?? "due_date"), p = i(n.start_field), o = [v, p].find((a) => a && !d(a));
  return v && !o ? { dates: { due: v, start: p } } : { unindexed: o };
}
function Ct(e, t, n) {
  return e.processes.find((d) => d.id === e.item_types.find((v) => v.id === t.type)?.process)?.states.find((d) => d.id === n);
}
function xt(e) {
  return e?.id === "blocked" ? "danger" : e?.category === "completed" ? "success" : e?.kind === "gate" || e?.id === "review" ? "warn" : e?.category === "started" ? "info" : void 0;
}
function Dt(e, t, n) {
  const i = typeof n.state == "string" ? [n.state] : Object.values(n.state), d = i.map((a) => Ct(e, n, a)), v = ge(n.values[t.due.code]), p = t.start && ge(n.values[t.start.code]), o = n.values.title ?? n.values.name;
  return {
    id: n.id,
    item: n,
    due: v,
    // An item that starts after it is due stands on its due date.
    start: p && v && p < v ? p : v,
    title: typeof o == "string" && o ? o : n.key,
    status: d.map((a, s) => a?.name ?? i[s].replaceAll("_", " ")).join(", "),
    tone: xt(d[0]),
    done: d.every((a) => a?.category === "completed" || a?.category === "canceled")
  };
}
const qe = { field: "category", op: "nin", value: ["completed", "canceled"] };
function _t(e, t, n) {
  const i = (d) => ({ field: d.code, op: "lt", value: n });
  return { and: [
    { field: e.due.code, op: "gte", value: t },
    e.start ? { or: [i(e.due), i(e.start)] } : i(e.due)
  ] };
}
function At(e, t) {
  return { and: [{ field: e.due.code, op: "lt", value: t }, qe] };
}
function Oe(e, t) {
  const n = e.item_types.filter((i) => i.fields?.includes(t.due.code)).map((i) => i.id);
  return { and: [{ field: t.due.code, op: "is_null", value: !0 }, { field: "type", op: "in", value: n }, qe] };
}
function St(e, t, n) {
  const i = t[0], d = t[6], v = Array.from({ length: n }, () => /* @__PURE__ */ new Set()), p = [], o = /* @__PURE__ */ new Map(), a = e.filter((s) => s.due && s.start <= d && s.due >= i).sort((s, l) => fe(s.start, l.start) || fe(l.due, s.due) || fe(s.id, l.id));
  for (const s of a) {
    const l = t.filter((b) => b >= s.start && b <= s.due), m = v.findIndex((b) => !l.some((c) => b.has(c)));
    if (m < 0) {
      for (const b of l) o.set(b, (o.get(b) ?? 0) + 1);
      continue;
    }
    for (const b of l) v[m].add(b);
    p.push({ entry: s, row: m, column: t.indexOf(l[0]) + 1, span: l.length, continues: s.start < i, extends: s.due > d });
  }
  return { bars: p, more: o };
}
function fe(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function Tt(e, t) {
  return e.filter((n) => n.due && n.start <= t && n.due >= t);
}
function ze(e) {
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
const It = { class: "kx-notice-text" }, Ot = /* @__PURE__ */ q({
  __name: "KxNotice",
  props: {
    severity: { default: "info" }
  },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const n = e, i = t, d = _(() => n.severity === "danger" ? "error" : n.severity), v = _(
      () => n.severity === "danger" ? "tabler:alert-triangle" : n.severity === "success" ? "tabler:circle-check" : "tabler:info-circle"
    );
    return (p, o) => (h(), g("div", {
      class: he(["kx-notice", d.value]),
      role: "status"
    }, [
      k(f(L), {
        icon: v.value,
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      y("span", It, [
        Re(p.$slots, "default")
      ]),
      y("button", {
        type: "button",
        class: "kx-iconbtn sm",
        "aria-label": "Dismiss",
        onClick: o[0] || (o[0] = (a) => i("dismiss"))
      }, [
        k(f(L), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])
    ], 2));
  }
}), Et = { class: "calendar-list" }, Lt = ["data-done"], Mt = ["title", "onClick", "onPointerdown"], Rt = ["data-tone"], Pt = { class: "calendar-title" }, Bt = ["aria-label", "onClick"], ne = /* @__PURE__ */ q({
  __name: "ItemList",
  props: {
    entries: {},
    writable: { type: Boolean },
    note: { type: Function }
  },
  emits: ["open", "date", "grab"],
  setup(e) {
    return (t, n) => (h(), g("ul", Et, [
      (h(!0), g(T, null, R(e.entries, (i) => (h(), g("li", {
        key: i.id,
        class: "calendar-row",
        "data-done": i.done || void 0
      }, [
        y("button", {
          type: "button",
          class: "calendar-open",
          title: i.title,
          onClick: (d) => t.$emit("open", i),
          onPointerdown: (d) => e.writable && t.$emit("grab", d, i)
        }, [
          y("i", {
            class: "calendar-dot",
            "data-tone": i.tone,
            "aria-hidden": "true"
          }, null, 8, Rt),
          y("span", Pt, $(i.title), 1),
          y("small", null, $(e.note?.(i) ?? i.status), 1)
        ], 40, Mt),
        e.writable ? (h(), g("button", {
          key: 0,
          type: "button",
          class: "kx-iconbtn lg",
          "aria-label": (i.due ? "Change the due date of " : "Set a due date for ") + i.title,
          onClick: it((d) => t.$emit("date", d, i), ["stop"])
        }, [
          k(f(L), {
            icon: "tabler:calendar-plus",
            "aria-hidden": "true"
          })
        ], 8, Bt)) : C("", !0)
      ], 8, Lt))), 128))
    ]));
  }
}), Nt = { class: "calendar-agenda" }, Ut = ["data-today"], qt = {
  key: 1,
  class: "calendar-hint"
}, zt = /* @__PURE__ */ q({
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
      const o = B(t.today) === t.month ? t.today : t.month + "-01";
      return t.weeks.flat().filter((a) => a >= o && B(a) === t.month).flatMap((a) => {
        const s = t.entries.filter((l) => l.due >= a && (l.start < o ? o : l.start) === a);
        return s.length ? [{ day: a, entries: s }] : [];
      });
    }), i = (o) => E(o, { day: "numeric", month: "short" }), d = (o) => "due " + i(o.due), v = (o) => o.due > o.start ? "until " + i(o.due) : o.status, p = (o) => (o === t.today ? "Today, " : "") + E(o, { ...o === t.today ? {} : { weekday: "long" }, day: "numeric", month: "long" });
    return (o, a) => (h(), g("div", Nt, [
      e.overdue.length ? (h(), g(T, { key: 0 }, [
        a[4] || (a[4] = y("h3", { "data-late": "" }, "Overdue", -1)),
        k(ne, {
          entries: e.overdue,
          writable: e.writable,
          note: d,
          onOpen: a[0] || (a[0] = (s) => o.$emit("open", s)),
          onDate: a[1] || (a[1] = (s, l) => o.$emit("date", s, l))
        }, null, 8, ["entries", "writable"])
      ], 64)) : C("", !0),
      (h(!0), g(T, null, R(n.value, ({ day: s, entries: l }) => (h(), g(T, { key: s }, [
        y("h3", {
          "data-today": s === e.today || void 0
        }, $(p(s)), 9, Ut),
        k(ne, {
          entries: l,
          writable: e.writable,
          note: v,
          onOpen: a[2] || (a[2] = (m) => o.$emit("open", m)),
          onDate: a[3] || (a[3] = (m, b) => o.$emit("date", m, b))
        }, null, 8, ["entries", "writable"])
      ], 64))), 128)),
      !e.overdue.length && !n.value.length ? (h(), g("p", qt, "Nothing is due.")) : C("", !0)
    ]));
  }
}), Vt = { class: "calendar-grid" }, Wt = {
  class: "calendar-week",
  "aria-hidden": "true"
}, Yt = ["aria-label"], Gt = ["data-day", "data-out", "data-today", "data-target"], jt = ["datetime", "aria-current"], Ft = ["data-item", "data-done", "data-continues", "data-extends", "data-dragged", "data-writable", "title", "aria-label", "aria-keyshortcuts", "onClick", "onPointerdown", "onKeydown"], Kt = ["data-tone"], Xt = { class: "calendar-title" }, Zt = ["aria-label", "onClick"], Le = 3, Ht = /* @__PURE__ */ q({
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
    const n = e, i = t, d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }, v = _(() => n.weeks.map((a) => ({ week: a, ...St(n.entries, a, Le) })));
    function p(a, s) {
      const l = d[a.key];
      !n.writable || !a.shiftKey || !l || (a.preventDefault(), i("shift", s, l));
    }
    function o(a) {
      const s = (m) => E(m, { day: "numeric", month: "long" }), l = a.start === a.due ? s(a.due) : `${s(a.start)} to ${s(a.due)}`;
      return `${a.title}, ${a.status}, ${l}`;
    }
    return (a, s) => (h(), g("div", Vt, [
      y("div", Wt, [
        (h(!0), g(T, null, R(e.weeks[0], (l) => (h(), g("span", {
          key: l,
          class: "calendar-weekday"
        }, $(f(E)(l, { weekday: "short" })), 1))), 128))
      ]),
      (h(!0), g(T, null, R(v.value, ({ week: l, bars: m, more: b }) => (h(), g("div", {
        key: l[0],
        class: "calendar-week",
        role: "group",
        "aria-label": "Week of " + f(E)(l[0], { day: "numeric", month: "long" })
      }, [
        (h(!0), g(T, null, R(l, (c, w) => (h(), g("div", {
          key: c,
          class: "calendar-day",
          "data-day": c,
          style: ce({ gridColumn: w + 1 }),
          "data-out": f(B)(c) !== e.month || void 0,
          "data-today": c === e.today || void 0,
          "data-target": c === e.target || c === e.open || void 0
        }, [
          y("time", {
            datetime: c,
            "aria-current": c === e.today ? "date" : void 0
          }, $(Number(c.slice(8))), 9, jt)
        ], 12, Gt))), 128)),
        (h(!0), g(T, null, R(m, (c) => (h(), g("button", {
          key: c.entry.id,
          type: "button",
          class: "calendar-item",
          "data-item": c.entry.id,
          "data-done": c.entry.done || void 0,
          "data-continues": c.continues || void 0,
          "data-extends": c.extends || void 0,
          "data-dragged": c.entry.id === e.dragged || void 0,
          "data-writable": e.writable || void 0,
          style: ce({ gridColumn: c.column + " / span " + c.span, gridRow: c.row + 2 }),
          title: c.entry.title,
          "aria-label": o(c.entry),
          "aria-keyshortcuts": e.writable ? "Shift+ArrowLeft Shift+ArrowRight Shift+ArrowUp Shift+ArrowDown" : void 0,
          onClick: (w) => a.$emit("open", c.entry),
          onPointerdown: (w) => e.writable && a.$emit("grab", w, c.entry),
          onKeydown: (w) => p(w, c.entry)
        }, [
          y("i", {
            class: "calendar-dot",
            "data-tone": c.entry.tone,
            "aria-hidden": "true"
          }, null, 8, Kt),
          y("span", Xt, $(c.entry.title), 1)
        ], 44, Ft))), 128)),
        (h(!0), g(T, null, R(b, ([c, w]) => (h(), g("button", {
          key: c,
          type: "button",
          class: "calendar-more",
          style: ce({ gridColumn: l.indexOf(c) + 1, gridRow: Le + 2 }),
          "aria-label": `${w} more on ${f(E)(c, { day: "numeric", month: "long" })}`,
          onClick: (O) => a.$emit("day", c)
        }, $(w) + " more", 13, Zt))), 128))
      ], 8, Yt))), 128))
    ]));
  }
}), Jt = 5;
function Qt(e, t) {
  const n = U(), i = S();
  let d = !1, v;
  function p(s) {
    return e.value?.getRootNode()?.elementsFromPoint(s.clientX, s.clientY).map((m) => m.dataset?.day).find(Boolean);
  }
  function o(s, l) {
    if (s.button !== 0 || s.pointerType === "touch") return;
    v?.(), d = !1;
    const m = p(s), { clientX: b, clientY: c } = s, w = new AbortController(), O = (A) => {
      !n.value && Math.hypot(A.clientX - b, A.clientY - c) < Jt || (n.value = l, i.value = p(A));
    }, D = (A) => {
      const M = A && n.value ? p(A) : void 0;
      d = n.value !== void 0, v?.(), M && M !== m && t(l, M, m);
    };
    v = () => {
      w.abort(), n.value = i.value = v = void 0;
    };
    const { signal: z } = w;
    window.addEventListener("pointermove", O, { signal: z }), window.addEventListener("pointerup", D, { signal: z }), window.addEventListener("pointercancel", () => D(), { signal: z }), window.addEventListener("keydown", (A) => {
      A.key === "Escape" && D();
    }, { signal: z });
  }
  function a() {
    const s = !d;
    return d = !1, s;
  }
  return ae(() => v?.()), { dragged: n, target: i, begin: o, clicked: a };
}
const en = 200;
function ve(e) {
  const t = U([]), n = S(!1), i = S(!1), d = S(!1), v = U(), p = Pe(), o = _(() => t.value.map((l) => Dt(e.schema(), e.dates(), l)));
  async function a(l) {
    const m = p(), b = e.where();
    n.value = !0, v.value = void 0;
    try {
      const c = /* @__PURE__ */ new Map();
      let w;
      do {
        const O = await yt(e.board(), {
          where: b,
          order: [{ field: e.dates().due.code }],
          limit: Math.min(en, e.limit - c.size),
          ...l === void 0 ? {} : { min_seq: l },
          ...w === void 0 ? {} : { after: w }
        });
        if (!m()) return !1;
        for (const D of O.rows) c.set(D.id, D);
        w = O.rows.length ? O.after : void 0;
      } while (w !== void 0 && c.size < e.limit);
      return t.value = [...c.values()], d.value = w !== void 0, i.value = !0, !0;
    } catch (c) {
      return m() && (v.value = c, e.failed(c)), !1;
    } finally {
      m() && (n.value = !1);
    }
  }
  function s() {
    p(), t.value = [], n.value = i.value = d.value = !1, v.value = void 0;
  }
  return ae(p), { entries: o, pending: n, loaded: i, cut: d, error: v, load: a, clear: s };
}
function tn(e) {
  const t = U(/* @__PURE__ */ new Map());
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
  function v(o) {
    t.value.get(o.entry.id) === o && (t.value.delete(o.entry.id), De(t));
  }
  async function p(o) {
    const { due: a, start: s } = e.dates(), { values: l } = o.entry.item, m = { [a.code]: Ie(l[a.code], o.due) };
    s && l[s.code] != null && o.start && (m[s.code] = Ie(l[s.code], o.start)), o.writing = !0;
    let b;
    try {
      b = await bt(e.board(), o.entry.id, m);
    } catch (w) {
      n || e.refused(o.entry, w);
    }
    if (o.writing = !1, n) return;
    const c = t.value.get(o.entry.id);
    if (c && c !== o) return void p(c);
    await e.written(b), v(o);
  }
  return ae(() => {
    n = !0;
    for (const o of t.value.values())
      o.timer === void 0 || o.writing || (clearTimeout(o.timer), p(o));
  }), { place: i, move: d, moved: () => [...t.value.values()].map((o) => o.entry), moving: (o) => t.value.has(o) };
}
const nn = ["data-dragging"], an = { class: "calendar-bar" }, on = { "aria-live": "polite" }, sn = {
  key: 0,
  class: "calendar-count"
}, rn = {
  key: 0,
  class: "calendar-notices"
}, ln = {
  key: 1,
  class: "kx-notice error",
  role: "alert"
}, dn = {
  key: 2,
  class: "kx-notice",
  role: "status"
}, un = ["data-side", "aria-busy"], cn = ["aria-label"], fn = {
  key: 0,
  class: "calendar-hint"
}, vn = {
  key: 1,
  class: "calendar-hint"
}, mn = {
  key: 2,
  class: "calendar-hint"
}, hn = {
  class: "calendar-hidden",
  role: "status"
}, Me = 1e3, me = 100, pn = /* @__PURE__ */ q({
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
    const n = e, i = t, d = _e("root"), v = _e("popover"), p = S(Te()), o = S(B(p.value)), a = S(), s = S(""), l = S(""), m = U(), b = S(), c = window.matchMedia("(max-width: 640px)"), w = S(c.matches), O = new AbortController();
    c.addEventListener("change", (r) => {
      w.value = r.matches;
    }, { signal: O.signal }), ae(() => O.abort());
    const D = _(() => mt(o.value)), z = _(() => E(o.value + "-01", { month: "long", year: "numeric" })), A = (r) => {
      ze(r) && i("denied", r);
    }, M = { board: () => n.board, schema: () => n.schema, dates: () => n.dates, failed: A }, K = ve({ ...M, limit: Me, where: () => _t(n.dates, D.value[0][0], P(D.value.at(-1)[6], 1)) }), X = ve({ ...M, limit: me, where: () => At(n.dates, p.value) }), j = ve({ ...M, limit: me, where: () => Oe(n.schema, n.dates) }), ie = _(() => w.value && o.value === B(p.value)), V = tn({
      board: () => n.board,
      dates: () => n.dates,
      written: async (r) => {
        i("changed", r), await W(r);
      },
      refused: (r, u) => {
        s.value = `“${r.title}” keeps its date. ${te(u)}`;
      }
    }), { entries: Ve, pending: We, loaded: Ye, cut: ye, error: se } = K, { entries: Ge, cut: je } = j, re = _(() => {
      const r = new Map(V.moved().map((u) => [u.id, u]));
      for (const u of Ve.value) r.set(u.id, u);
      return [...r.values()].map(V.place);
    }), Fe = _(() => ie.value ? X.entries.value.filter((r) => !V.moving(r.id)) : []), le = _(() => Ge.value.filter((r) => !V.moving(r.id))), Ke = _(() => a.value && a.value !== "none" ? Tt(re.value, a.value) : []);
    let Z = -1;
    async function W(r = n.sequence) {
      p.value = Te(), r !== void 0 && (Z = Math.max(Z, r));
      const u = [K.load(r)];
      ie.value && u.push(X.load(r)), a.value === "none" && u.push(j.load(r)), await Promise.all([...u, Xe()]);
    }
    async function Xe() {
      const r = n.board;
      try {
        const u = await wt(r, Oe(n.schema, n.dates));
        r === n.board && (b.value = u);
      } catch (u) {
        b.value = void 0, A(u);
      }
    }
    Y(o, () => {
      a.value !== "none" && (a.value = void 0), K.load(n.sequence);
    }), Y(() => n.board, () => {
      K.clear(), X.clear(), j.clear(), Z = -1, a.value = void 0, W();
    }), Y(() => [n.schema, n.dates], () => void W()), Y(ie, (r) => {
      r && X.load(n.sequence);
    }), Y(() => n.sequence, (r) => {
      r !== void 0 && r > Z && W(r);
    }), W();
    const { dragged: we, target: Ze, begin: de, clicked: He } = Qt(d, (r, u, x) => {
      r.due ? be(r, vt(x ?? r.due, u)) : ke(r, u);
    });
    function be(r, u, x = 0) {
      const xe = P(r.due, u);
      V.move(r, { start: P(r.start, u), due: xe }, x), $e(r, xe);
    }
    function ke(r, u) {
      V.move(r, { start: r.due && r.start < r.due && r.start <= u ? r.start : void 0, due: u }), $e(r, u);
    }
    function $e(r, u) {
      s.value = "", l.value = `${r.title}, now due ${E(u, { day: "numeric", month: "long" })}`;
    }
    async function Je(r, u) {
      be(r, u, 400);
      const x = P(r.due, u);
      (x < D.value[0][0] || x > D.value.at(-1)[6]) && (o.value = B(x)), await st(), d.value?.querySelector(`[data-item="${CSS.escape(r.id)}"]`)?.focus();
    }
    function H(r) {
      He() && i("open", r.id);
    }
    function Ce(r) {
      a.value = a.value === r ? void 0 : r, a.value === "none" && j.load(n.sequence);
    }
    function ue(r, u) {
      m.value = u, v.value?.toggle(r);
    }
    function Qe(r) {
      v.value?.hide(), m.value && typeof r == "string" && r !== m.value.due && ke(m.value, r);
    }
    return (r, u) => (h(), g("section", {
      ref_key: "root",
      ref: d,
      class: "calendar",
      "aria-label": "Calendar",
      "data-dragging": f(we) ? !0 : void 0
    }, [
      y("header", an, [
        y("button", {
          type: "button",
          class: "kx-iconbtn lg",
          "aria-label": "Previous month",
          onClick: u[0] || (u[0] = (x) => o.value = f(pe)(o.value, -1))
        }, [
          k(f(L), {
            icon: "tabler:chevron-left",
            "aria-hidden": "true"
          })
        ]),
        y("button", {
          type: "button",
          class: "kx-iconbtn lg",
          "aria-label": "Next month",
          onClick: u[1] || (u[1] = (x) => o.value = f(pe)(o.value, 1))
        }, [
          k(f(L), {
            icon: "tabler:chevron-right",
            "aria-hidden": "true"
          })
        ]),
        k(f(F), {
          type: "button",
          text: "",
          size: "small",
          severity: "secondary",
          label: "Today",
          onClick: u[2] || (u[2] = (x) => o.value = f(B)(p.value))
        }),
        y("h2", on, $(z.value), 1),
        k(f(F), {
          type: "button",
          text: a.value !== "none",
          size: "small",
          severity: "secondary",
          "aria-pressed": a.value === "none",
          onClick: u[3] || (u[3] = (x) => Ce("none"))
        }, {
          default: Q(() => [
            u[7] || (u[7] = J("No date", -1)),
            b.value !== void 0 ? (h(), g("span", sn, $(b.value), 1)) : C("", !0)
          ]),
          _: 1
        }, 8, ["text", "aria-pressed"])
      ]),
      s.value || f(se) || f(ye) ? (h(), g("div", rn, [
        s.value ? (h(), N(Ot, {
          key: 0,
          severity: "danger",
          onDismiss: u[4] || (u[4] = (x) => s.value = "")
        }, {
          default: Q(() => [
            J($(s.value), 1)
          ]),
          _: 1
        })) : C("", !0),
        f(se) ? (h(), g("div", ln, [
          y("span", null, $(f(te)(f(se))), 1),
          k(f(F), {
            type: "button",
            label: "Retry",
            size: "small",
            text: "",
            onClick: u[5] || (u[5] = (x) => W())
          })
        ])) : C("", !0),
        f(ye) ? (h(), g("p", dn, "This month has more items than the calendar can show. It shows the first " + $(Me.toLocaleString()) + ".", 1)) : C("", !0)
      ])) : C("", !0),
      y("div", {
        class: "calendar-body",
        "data-side": a.value && !w.value || void 0,
        "aria-busy": f(We)
      }, [
        w.value ? !a.value && f(Ye) ? (h(), N(zt, {
          key: 1,
          weeks: D.value,
          month: o.value,
          today: p.value,
          entries: re.value,
          overdue: Fe.value,
          writable: e.writable,
          onOpen: H,
          onDate: ue
        }, null, 8, ["weeks", "month", "today", "entries", "overdue", "writable"])) : C("", !0) : (h(), N(Ht, {
          key: 0,
          weeks: D.value,
          month: o.value,
          today: p.value,
          entries: re.value,
          writable: e.writable,
          target: f(Ze),
          dragged: f(we)?.id,
          open: a.value,
          onOpen: H,
          onDay: Ce,
          onGrab: f(de),
          onShift: Je
        }, null, 8, ["weeks", "month", "today", "entries", "writable", "target", "dragged", "open", "onGrab"])),
        a.value ? (h(), g("aside", {
          key: 2,
          class: "calendar-side",
          "aria-label": a.value === "none" ? "Items without a date" : "Items of the day"
        }, [
          a.value === "none" ? (h(), g(T, { key: 0 }, [
            u[8] || (u[8] = y("h3", null, "No date", -1)),
            e.writable && le.value.length ? (h(), g("p", fn, $(w.value ? "Choose a due date for an item." : "Drag an item to its due date."), 1)) : C("", !0),
            !le.value.length && f(j).loaded.value ? (h(), g("p", vn, "Every open item has a date.")) : C("", !0),
            k(ne, {
              entries: le.value,
              writable: e.writable,
              onOpen: H,
              onDate: ue,
              onGrab: f(de)
            }, null, 8, ["entries", "writable", "onGrab"]),
            f(je) ? (h(), g("p", mn, "These are the first " + $(me) + ".")) : C("", !0)
          ], 64)) : (h(), g(T, { key: 1 }, [
            y("h3", null, [
              J($(f(E)(a.value, { weekday: "long", day: "numeric", month: "long" })) + " ", 1),
              y("button", {
                type: "button",
                class: "kx-iconbtn lg",
                "aria-label": "Close the day",
                onClick: u[6] || (u[6] = (x) => a.value = void 0)
              }, [
                k(f(L), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ])
            ]),
            k(ne, {
              entries: Ke.value,
              writable: e.writable,
              onOpen: H,
              onDate: ue,
              onGrab: f(de)
            }, null, 8, ["entries", "writable", "onGrab"])
          ], 64))
        ], 8, cn)) : C("", !0)
      ], 8, un),
      y("p", hn, $(l.value), 1),
      k(f(dt), {
        ref_key: "popover",
        ref: v,
        "append-to": "self",
        "aria-label": "Due date"
      }, {
        default: Q(() => [
          k(f(lt), {
            "model-value": m.value?.due ? /* @__PURE__ */ new Date(m.value.due + "T00:00:00") : null,
            inline: "",
            "date-format": "yy-mm-dd",
            "update-model-type": "string",
            "onUpdate:modelValue": Qe
          }, null, 8, ["model-value"])
        ]),
        _: 1
      }, 512)
    ], 8, nn));
  }
}), gn = {
  key: 0,
  class: "calendar-state"
}, yn = {
  class: "kx-notice error",
  role: "alert"
}, wn = {
  key: 1,
  class: "calendar-state",
  role: "status"
}, bn = {
  key: 2,
  class: "calendar-state"
}, kn = /* @__PURE__ */ q({
  __name: "CalendarRoot",
  setup(e) {
    const t = et(), n = tt(), i = U(), d = U(), v = Pe(), p = _(() => i.value && $t(i.value));
    async function o() {
      const s = t.value.boardId, l = v();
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
      ze(s) && n("error", { message: te(s) });
    }
    return nt(o), Y(() => t.value.boardId, (s, l) => {
      s !== l && (i.value = void 0, o());
    }), (s, l) => d.value ? (h(), g("div", gn, [
      y("div", yn, [
        y("span", null, $(f(te)(d.value)), 1),
        k(f(F), {
          type: "button",
          label: "Retry",
          size: "small",
          text: "",
          onClick: o
        })
      ])
    ])) : i.value ? p.value?.dates ? (h(), N(pn, {
      key: 3,
      board: f(t).boardId,
      schema: i.value.compiled,
      dates: p.value.dates,
      writable: f(t).canWrite === !0,
      sequence: f(t).sequence,
      onOpen: l[0] || (l[0] = (m) => f(n)("issue-open", { itemId: m })),
      onChanged: l[1] || (l[1] = (m) => f(n)("board-changed", m === void 0 ? {} : { seq: m })),
      onDenied: a
    }, null, 8, ["board", "schema", "dates", "writable", "sequence"])) : (h(), g("div", bn, [
      p.value?.unindexed ? (h(), N(Se, {
        key: 0,
        icon: "tabler:calendar-off",
        title: `“${p.value.unindexed.title ?? p.value.unindexed.code}” cannot be searched yet`,
        hint: "A board administrator can turn on searching for this field in the board's settings, or update the board's pack."
      }, null, 8, ["title"])) : (h(), N(Se, {
        key: 1,
        icon: "tabler:calendar-off",
        title: "This board has no due date",
        hint: "A board administrator chooses the date field in the settings of the Calendar plugin."
      }))
    ])) : (h(), g("div", wn, [
      l[2] || (l[2] = y("span", { class: "calendar-hidden" }, "Loading calendar…", -1)),
      k(f(Ae), {
        animation: "none",
        height: "28px",
        "aria-hidden": "true"
      }),
      k(f(Ae), {
        animation: "none",
        height: "320px",
        "aria-hidden": "true"
      })
    ]));
  }
}), $n = {
  install(e) {
    e.config.globalProperties.$primevue.config.locale.firstDayOfWeek = 1;
  }
}, On = { rootComponent: kn, plugins: [at, $n] };
export {
  On as config
};
