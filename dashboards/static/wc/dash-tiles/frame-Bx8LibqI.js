import { N as u } from "./format-CmfKx6IO.js";
function o(r, n) {
  return n === void 0 ? { code: "format_mismatch", message: r } : { code: "format_mismatch", message: r, field: n };
}
function d(r) {
  if (typeof r != "object" || r === null || Array.isArray(r))
    return !1;
  const n = r;
  return n.schema === "kickside.dashboard_frame" || Array.isArray(n.fields) && Array.isArray(n.rows);
}
function y(r) {
  if (typeof r != "object" || r === null || Array.isArray(r))
    return { frame: null, error: o("The data is not a frame.") };
  const n = r;
  if (!Array.isArray(n.fields) || !Array.isArray(n.rows))
    return { frame: null, error: o("The data is not a frame.") };
  const t = [];
  for (const e of n.fields) {
    if (typeof e != "object" || e === null || typeof e.name != "string")
      return { frame: null, error: o("The frame has a field without a name.") };
    const i = e;
    t.push({
      name: i.name,
      type: typeof i.type == "string" ? i.type : "string",
      ...typeof i.role == "string" ? { role: i.role } : {},
      ...typeof i.additive == "boolean" ? { additive: i.additive } : {}
    });
  }
  const s = [];
  for (const e of n.rows) {
    if (!Array.isArray(e))
      return { frame: null, error: o("The frame has a row that is not a list.") };
    s.push(e);
  }
  return { frame: { fields: t, rows: s }, error: null };
}
function p(r) {
  const n = r.replace(/_+/g, " ").trim();
  return n === "" ? r : n.charAt(0).toUpperCase() + n.slice(1);
}
function h(r, n) {
  return r.fields.findIndex((t) => t.name === n);
}
function f(r) {
  return typeof r == "number" ? Number.isFinite(r) ? r : null : typeof r == "string" && /^[+-]?\d+(\.\d+)?$/.test(r) ? r : null;
}
function A(r) {
  const n = f(r);
  if (n === null)
    return null;
  const t = Number(n);
  return Number.isFinite(t) ? t : null;
}
function m(r) {
  return r == null ? null : typeof r == "string" ? r : String(r);
}
function c(r = "") {
  const n = r.replace(/_+/g, " ").trim();
  return n.length < 2 ? u : `No ${/^\p{Lu}\p{Ll}/u.test(n) ? n.charAt(0).toLowerCase() + n.slice(1) : n}`;
}
function b(r, n) {
  const t = r.map(m), s = c(n), e = t.includes("") ? t.includes(null) ? `${s} (blank)` : s : void 0, i = [...t.includes(null) ? [s] : [], ...e === void 0 ? [] : [e]];
  return { names: t.map((a) => a === "" && e !== void 0 ? e : a ?? s), ...e === void 0 ? {} : { blank: e }, ...i.length ? { unnamed: i } : {} };
}
function g(r) {
  return typeof r == "string" ? r === "" ? [] : [r] : Array.isArray(r) ? r.filter((n) => typeof n == "string" && n !== "") : [];
}
export {
  f as a,
  m as b,
  p as c,
  b as d,
  A as e,
  h as f,
  c as g,
  d as i,
  o as m,
  g as n,
  y as r
};
