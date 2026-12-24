const d = "No value", h = "Not set";
function N(n) {
  return n ? "Yes" : "No";
}
const $ = 15;
function g(n) {
  const t = String(Number.isInteger(n) ? n : Number(n.toPrecision($))), e = /^(-?)(\d+)(?:\.(\d+))?e([+-]\d+)$/.exec(t);
  if (!e)
    return t;
  const [, c, s, i = "", a] = e, r = s + i, o = Number(a) + s.length;
  return o <= 0 ? `${c}0.${"0".repeat(-o)}${r}` : o >= r.length ? `${c}${r}${"0".repeat(o - r.length)}` : `${c}${r.slice(0, o)}.${r.slice(o)}`;
}
const u = /^(-?)(\d+)(?:\.(\d+))?$/;
function b(n) {
  return u.exec(n)?.[3]?.length ?? 0;
}
function p(n, t) {
  const e = u.exec(n);
  if (!e)
    return n;
  const [, c, s, i = ""] = e;
  if (i.length <= t)
    return t === 0 ? n : `${c}${s}.${i.padEnd(t, "0")}`;
  const a = BigInt(s + i.slice(0, t)) + (i.charAt(t) >= "5" ? 1n : 0n), r = a.toString().padStart(t + 1, "0"), o = t === 0 ? r : `${r.slice(0, -t)}.${r.slice(-t)}`;
  return a === 0n ? o : `${c}${o}`;
}
function l(n) {
  const t = new Intl.NumberFormat(n, { minimumFractionDigits: 1 }).formatToParts(-1.5);
  return {
    decimal: t.find((e) => e.type === "decimal")?.value ?? ".",
    minus: t.find((e) => e.type === "minusSign")?.value ?? "-"
  };
}
function I(n, t) {
  const e = typeof n == "number" ? Number.isFinite(n) ? g(n) : String(n) : n, c = u.exec(e);
  if (!c)
    return e;
  const [, s, i, a] = c;
  try {
    const { decimal: r, minus: o } = l(t), f = new Intl.NumberFormat(t).format(BigInt(i)), m = a === void 0 ? f : `${f}${r}${a}`;
    return s === "-" ? `${o}${m}` : m;
  } catch {
    return e;
  }
}
function y() {
  return typeof navigator < "u" && navigator.language ? navigator.language : void 0;
}
export {
  d as M,
  h as N,
  b as a,
  y as b,
  I as f,
  g as n,
  p as t,
  N as y
};
