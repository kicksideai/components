import { r as A, n as D, e as I, g as U, f as Z, m as z, c as B } from "./frame-Bx8LibqI.js";
import { y as j, f as H } from "./format-CmfKx6IO.js";
import { d as Y } from "./number-style-DNU4Je2S.js";
const $ = 480, k = 128, q = ["good", "warning", "bad", "neutral", "info"];
function T(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t) ? t : {};
}
function v(t, o) {
  const n = M(t, !1, void 0);
  if (n.isNull)
    return n;
  const s = o[n.text] ?? o[String(t)];
  return { ...n, tone: q.find((r) => r === s) ?? "neutral" };
}
function F(t) {
  return t === "number" || t === "decimal";
}
function G(t) {
  return t !== void 0 && (t.role === void 0 ? !F(t.type) : t.role === "dimension");
}
function M(t, o, n) {
  if (t == null)
    return { text: "", numeric: o, isNull: !0 };
  if (o) {
    const s = I(t);
    if (s !== null)
      return { text: H(typeof t == "string" ? t : s, n), numeric: !0, isNull: !1 };
  }
  return { text: typeof t == "boolean" ? j(t) : String(t), numeric: o, isNull: !1 };
}
function J(t, o) {
  if (typeof t != "string")
    return null;
  const n = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})(?::(\d{2})(?:\.\d+)?)?$/.exec(t), s = n ? `${n[1]}T${n[2]}:${n[3] ?? "00"}Z` : t, r = /^(\d{4}-\d{2}-\d{2})(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/.exec(s);
  if (!r || o && s === r[1])
    return null;
  const e = new Date(r[1]);
  if (!Number.isFinite(e.getTime()) || e.toISOString().slice(0, 10) !== r[1])
    return null;
  const a = o ? new Date(s) : e;
  return Number.isFinite(a.getTime()) ? a : null;
}
function L(t, o) {
  const n = o.length === 0 ? t.fields.map((r) => r.name) : o, s = [];
  for (const r of n) {
    const e = Z(t, r), a = t.fields[e];
    if (!a)
      return { picked: [], error: z(`The frame has no field "${r}".`, r) };
    s.push({ index: e, column: { name: r, label: B(r), numeric: F(a.type), ...a.type === "boolean" ? { fixed: !0 } : {} } });
  }
  return { picked: s, error: null };
}
const S = (t) => t.reduce((o, n) => Math.max(o, n.length), 0);
function V({ columns: t, rows: o }, n) {
  const s = t[n];
  if (s.numeric || s.status || s.fixed) {
    const { length: e } = s.label;
    return { heading: e <= 10 ? 0 : Math.max(10, Math.ceil(e / 2) + 2) };
  }
  const r = o.map((e) => e[n].text);
  return { least: Math.max(Math.min(16, S(r.flatMap((e) => e.split(/\s+/)))), Math.min(14, S(r))) };
}
function X(t, o, n, s) {
  if (!Array.isArray(n) || s <= 0 || s >= $)
    return null;
  const { frame: r } = A(t);
  if (!r)
    return null;
  const { picked: e } = L(r, D(o)), a = [...new Set(n)].filter((p) => e.some((b) => b.column.name === p));
  return a.length === 0 || a.length >= e.length || e.length * k <= s ? null : { names: a, hidden: e.length - a.length };
}
function tt(t, o, n, s, r = 1 / 0) {
  const { frame: e, error: a } = A(t);
  if (!e)
    return { table: null, error: a };
  const { picked: p, error: b } = L(e, D(o));
  if (b)
    return { table: null, error: b };
  const C = T(s), E = p.map(({ index: u, column: m }) => {
    const y = T(C[m.name]), f = e.fields[u].type, l = y.format ?? (f === "time" ? "datetime" : f);
    if (l !== "date" && l !== "datetime")
      return null;
    m.fixed = !0;
    const c = l === "datetime", g = Math.max(k, r / p.length) - (r < 240 ? 16 : 24), d = c ? 152 : 80;
    if (y.style !== "compact" && !(r < $ && g < d))
      return null;
    const i = e.rows.map((x) => J(x[u], c)), h = new Set(i.flatMap((x) => x ? [x.getUTCFullYear()] : [])).size > 1, N = new Intl.DateTimeFormat(n, { ...h ? { year: "numeric" } : {}, month: "short", day: "numeric", timeZone: "UTC" });
    return { datetime: c, values: i, format: N };
  }), O = p.map(({ index: u, column: m }, y) => {
    const f = T(C[m.name]);
    if (f.format === "status") {
      m.status = !0, m.numeric = !1;
      const c = T(f.tones);
      return (g) => v(g[u], c);
    }
    const l = E[y];
    if (l)
      return m.numeric = !1, (c, g) => {
        const d = M(c[u], !1, n), i = l.values[g];
        if (!i)
          return d;
        const h = l.datetime ? ` ${i.toISOString().slice(11, 16)}` : "";
        return { ...d, compactDate: l.format.format(i) + h };
      };
    if (m.numeric) {
      const c = e.rows.map((i) => I(i[u]) === null ? null : i[u]), g = Y(c.filter((i) => i !== null), f, n), d = /* @__PURE__ */ new Map();
      return c.forEach((i, h) => {
        i !== null && d.set(h, g[d.size]);
      }), (i, h) => {
        const N = d.get(h);
        return N ? { ...N, numeric: !0, isNull: !1 } : M(i[u], !0, n);
      };
    }
    return (c) => M(c[u], !1, n);
  }), W = p.map((u) => u.column), w = p[0], _ = w && G(e.fields[w.index]) ? U(w.column.name) : "", R = e.rows.map((u, m) => O.map((y, f) => {
    const l = y(u, m);
    return l.isNull || l.text === "" ? { text: f === 0 ? _ : "", numeric: l.numeric, isNull: !0 } : l;
  }));
  return { table: { columns: W, rows: R }, error: null };
}
export {
  $ as T,
  tt as b,
  V as c,
  X as n,
  v as s
};
