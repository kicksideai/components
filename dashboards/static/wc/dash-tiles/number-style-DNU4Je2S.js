import { n as C, f as w, t as b, a as p } from "./format-CmfKx6IO.js";
const D = 2, T = 1, L = 20, y = 3, _ = 1e4, x = 1e5, P = 999500;
function M(n) {
  const { format: t, currency: r, decimals: i } = n;
  return {
    format: t === "compact" || t === "percent" ? t : "number",
    currency: typeof r == "string" && /^[A-Z]{3}$/.test(r) ? r : null,
    decimals: typeof i == "number" && Number.isInteger(i) && i >= 0 && i <= 6 ? i : null
  };
}
function f(n) {
  return typeof n == "number" && Number.isFinite(n) ? C(n) : String(n).replace(/^\+/, "");
}
function g(n, t) {
  return n.reduce((r, i) => Math.max(r, t(i) || 0), 0);
}
function h(n, t) {
  if (t.decimals !== null)
    return t.decimals;
  const r = g(n, p);
  if (t.format === "percent")
    return n.every((m) => Number.isInteger(Math.round(Number(m) * 1e8) / 1e6)) ? 0 : T;
  const i = g(n, (o) => Math.abs(Number(o))), c = i > 0 && i < 0.1 ? Math.min(L, Math.ceil(-Math.log10(i)) + 1) : D;
  return t.currency !== null ? r === 0 ? 0 : Math.max(D, Math.min(r, c)) : Math.min(r, c);
}
function N(n, t, r) {
  return new Intl.NumberFormat(r, t).format(n);
}
function S(n, t, r) {
  if (t.currency === null || t.format === "percent")
    return w(n, r);
  const i = Math.min(20, p(n));
  return N(n, { style: "currency", currency: t.currency, minimumFractionDigits: i, maximumFractionDigits: i }, r);
}
const u = (n) => Math.abs(Number(n));
function F(n, t, r, i) {
  const c = i === void 0 ? { maximumSignificantDigits: 3, ...r ? { minimumSignificantDigits: 3 } : {} } : { maximumFractionDigits: i }, o = new Intl.NumberFormat(t, { notation: "compact", ...c }).formatToParts(n), m = (e) => o.find((a) => a.type === e)?.value ?? "";
  return { letter: m("compact"), digits: m("fraction").length };
}
function I(n, t, r) {
  if (t.format !== "compact" || u(n) < 1e3)
    return { short: !1, digits: h([n], t) };
  const i = u(n) >= _;
  return { short: i, digits: t.decimals ?? (i ? F(n, r, !1).digits : 0) };
}
function z(n, t) {
  const r = g(n, u);
  if (t.format !== "compact" || r < x) {
    const i = t.format === "compact" && r >= 1e3 ? t.decimals ?? 0 : h(n, t);
    return () => ({ short: !1, digits: i });
  }
  return (i) => ({ short: u(i) >= 1e3, digits: t.decimals ?? (u(i) >= P ? 1 : 0) });
}
const U = 100;
function q(n, t, r, i) {
  const c = I(n, r, i), o = (a) => [{ ...c, digits: a }, { short: c.short && u(t) >= 1e3, digits: a }];
  if (r.decimals !== null)
    return o(r.decimals);
  if (r.format === "percent")
    return o(h([n, t], r));
  if (!c.short) {
    if (Math.min(u(n), u(t)) < U)
      return o(h([n, t], r));
    const a = o(c.digits);
    return n !== t && b(n, c.digits) === b(t, c.digits) ? o(h([n, t], r)) : a;
  }
  if (u(t) < 1e3)
    return [c, I(t, r, i)];
  const m = F(n, i, !0), e = F(t, i, !1, m.digits);
  return m.letter === e.letter ? o(Math.max(c.digits, e.digits)) : [c, { short: !0, digits: F(t, i, !1).digits }];
}
function A(n, t, { short: r, digits: i }, c) {
  const o = { minimumFractionDigits: i, maximumFractionDigits: i }, m = t.currency === null ? {} : { style: "currency", currency: t.currency };
  if (t.format === "percent")
    return N(n, { style: "percent", ...o }, c);
  if (r) {
    const e = u(n), a = t.decimals === null && e >= P && e < 1e6 ? `${n.startsWith("-") ? "-" : ""}1000000` : n;
    return N(a, { ...m, notation: "compact", ...o }, c);
  }
  return t.currency === null ? w(b(n, i), c) : N(n, { ...m, ...o }, c);
}
function O(n, t, r, i) {
  if (!/^-?\d+(?:\.\d+)?$/.test(n))
    return { text: w(n, i) };
  const c = Number(n), { digits: o } = r, m = t.format === "percent" ? o + 2 : o;
  if ((o > 0 || t.decimals === null) && c !== 0 && Number(b(n, m)) === 0) {
    const d = 10 ** -m, l = A(b(C(c > 0 ? d : -d), m), t, r, i);
    return { text: `${c > 0 ? "<" : ">"}${l}`, exact: S(n, t, i) };
  }
  const e = A(n, t, r, i);
  return t.format !== "percent" && !r.short && p(n) <= o ? { text: e } : { text: e, exact: S(n, t, i) };
}
function B(n, t) {
  return h(n.filter((r) => r !== null).map(f), M(t));
}
function G(n, t) {
  const r = M(t), i = r.currency === null ? {} : { style: "currency", currency: r.currency }, c = r.format === "percent" ? 2 : 0, o = n.reduce((s, $) => Math.min(s, Math.abs(Number($)) || 1 / 0), 1 / 0), m = (s) => o * 10 ** (s + c) >= 0.5 ? s : Math.min(L, Math.ceil(-Math.log10(o)) + 1 - c, p(C(o)) - c), e = (s) => ({ minimumFractionDigits: r.decimals ?? 0, maximumFractionDigits: m(r.decimals ?? s) });
  if (r.format === "percent")
    return { style: "percent", ...e(T) };
  const a = g(n, (s) => Math.abs(Number(s)));
  if (r.format === "compact" && a >= _)
    return { ...i, notation: "compact", ...e(D) };
  const d = B(n, t), l = g(n, (s) => s === null ? 0 : p(f(s)));
  return r.currency !== null || r.decimals !== null || l > d || l > y ? { ...i, ...e(d) } : null;
}
function Z(n, t) {
  const r = G(n, t), i = g(n, (o) => Math.abs(Number(o))) * (r?.style === "percent" ? 100 : 1);
  if (!r || i === 0)
    return r;
  const c = r.notation === "compact" ? D : Math.min(L, Math.ceil(1 - Math.log10(i)));
  return { ...r, maximumFractionDigits: Math.max(r.maximumFractionDigits ?? 0, c) };
}
function E(n, t = {}, r) {
  const i = M(t), c = f(n);
  return O(c, i, I(c, i, r), r);
}
function j(n, t, r = {}, i) {
  if (t === null)
    return { current: E(n, r, i), previous: null };
  const c = M(r), [o, m] = [f(n), f(t)], e = q(o, m, c, i);
  return { current: O(o, c, e[0], i), previous: O(m, c, e[1], i) };
}
function R(n, t = {}, r) {
  const i = M(t), c = z(n.map(f), i);
  return (o) => O(f(o), i, c(f(o)), r);
}
function k(n, t = {}, r) {
  const i = R(n, t, r);
  return (c) => M(t).format === "compact" && u(f(c)) >= 1e3 ? i(c) : E(c, t, r);
}
function H(n, t = {}, r) {
  return n.map(R(n, t, r));
}
export {
  G as a,
  j as b,
  Z as c,
  H as d,
  k as n,
  M as r,
  E as s
};
