import { i as I, m as x, r as R, f as T } from "./frame-Bx8LibqI.js";
import { n as j } from "./format-CmfKx6IO.js";
import { r as A, b as F, s as k, n as C } from "./number-style-DNU4Je2S.js";
function w(r, n) {
  return !(n === "prefix" ? /\p{L}$/u : /^\p{L}/u).test(r) || n === "unit" && r === "B" ? r : n === "prefix" ? `${r} ` : ` ${r}`;
}
function p(r, n = {}, t) {
  return r === null ? { text: "No value" } : l(r, n, k(r, n, t));
}
function l(r, n, t) {
  const u = !String(r).startsWith("-") && /[1-9]/.test(String(r)), e = (o) => `${n.signed && u ? "+" : ""}${w(n.prefix ?? "", "prefix")}${o}${w(n.unit ?? "", "unit")}`;
  return { text: e(t.text), ...t.exact === void 0 ? {} : { exact: e(t.exact) } };
}
function D(r, n, t = {}, u) {
  if (r === null || n === null)
    return { current: p(r, t, u), previous: p(n, t, u) };
  const e = F(r, n, t, u);
  return { current: l(r, t, e.current), previous: l(n, t, e.previous ?? e.current) };
}
function O(r, n = {}, t) {
  if (r.length < 2 || n.format !== "compact")
    return (o, i) => D(o, i, n, t);
  const u = C(r, n, t), e = (o) => o === null ? p(null) : l(o, n, u(o));
  return (o, i) => ({ current: e(o), previous: e(i) });
}
function P(r, n = {}, t) {
  return p(r, n, t).text;
}
function y(r, n, t) {
  const u = 10n ** BigInt(t), e = (r * u + n / 2n) / n;
  return t === 0 ? String(e) : `${e / u}.${String(e % u).padStart(t, "0")}`;
}
function z(r, n, t = "up", u = {}) {
  if (r === null || n === null)
    return null;
  const e = [r, n].map((c) => (typeof c == "number" ? j(c) : c).split(".")), o = Math.max(...e.map((c) => c[1]?.length ?? 0)), [i = 0n, s = 0n] = e.map(([c, B = ""]) => BigInt(c + B.padEnd(o, "0"))), d = u.format === "percent", f = d || typeof u.unit == "string" && u.unit.trim() === "%";
  if (s === 0n && !f)
    return null;
  const m = i - s, a = m > 0n ? "up" : m < 0n ? "down" : "flat", h = (m < 0n ? -m : m) * (f && !d ? 1n : 100n), $ = f ? 10n ** BigInt(o) : s < 0n ? -s : s, N = d ? Math.max(1, A(u).decimals ?? 1) : 1, b = y(h, $, N), g = Number(b) < 100 ? b : y(h, $, 0);
  return {
    direction: a,
    amount: f ? `${g} pts` : `${g}%`,
    sign: a === "up" ? "+" : a === "down" ? "−" : "",
    tone: a === "flat" ? "neutral" : a === t ? "good" : "bad",
    ...f ? { words: a === "flat" ? "no change" : `${a} ${g} percentage points` } : {}
  };
}
function E(r, n, t, u) {
  if (typeof r != "object" || r === null || n === null)
    return "";
  const e = r[n.direction];
  if (typeof e != "string")
    return "";
  const o = { delta: n.amount, value: t, previous: u };
  return e.replace(/\{(delta|value|previous)\}/g, (i, s) => o[s]);
}
function K(r, n) {
  if (typeof r == "object" && r !== null && !Array.isArray(r) && !I(r)) {
    const i = r;
    return Object.prototype.hasOwnProperty.call(i, n) ? S(i[n], n) : { value: null, error: x(`The record has no field "${n}".`, n) };
  }
  const { frame: t, error: u } = R(r);
  if (!t)
    return { value: null, error: u };
  const e = T(t, n);
  if (e < 0)
    return { value: null, error: x(`The frame has no field "${n}".`, n) };
  const o = t.rows[0];
  return o ? S(o[e], n) : { value: null, error: null };
}
function S(r, n) {
  return r == null ? { value: null, error: null } : typeof r == "number" && Number.isFinite(r) ? { value: r, error: null } : typeof r == "string" && /^-?\d+(\.\d+)?$/.test(r) ? { value: r, error: null } : { value: null, error: x(`The field "${n}" is not a number.`, n) };
}
export {
  w as a,
  O as b,
  P as f,
  z as k,
  E as l,
  K as r,
  D as s
};
