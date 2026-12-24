function m(n, t) {
  if (typeof n != "object" || n === null || Array.isArray(n))
    return { text: null, missing: !1, error: { code: "format_mismatch", message: "The data is not a record." } };
  const e = n[t];
  return e == null ? { text: null, missing: !0, error: null } : typeof e != "string" ? { text: null, missing: !1, error: { code: "format_mismatch", message: `The record has no text in the field "${t}".`, field: t } } : { text: e, missing: !1, error: null };
}
const c = 220, o = /^ {0,3}(?:#{1,6}(?:\s|$)|[-*+](?:\s|$)|\d{1,9}[.)](?:\s|$)|>|```|~~~|\||(?:[-*_][ \t]*){3,}$|=+[ \t]*$|-+[ \t]*$|<[a-z/!?])/i, u = /^\s*\|?\s*:?-+:?\s*(?:\|\s*:?-+:?\s*)+\|?\s*$/;
function d(n) {
  const t = n.replace(/^(?:[ \t]*\r?\n)+/, "").trimEnd();
  return t === "" || [...t].length > c || /\n[ \t]*\r?\n/.test(t) || /^(?: {4}|\t)/.test(t) ? !1 : t.split(/\r?\n/).every((e) => !o.test(e) && !u.test(e));
}
const l = 300;
function a(n) {
  const t = n.replace(/[*_`~]/g, "");
  let e = t.length;
  for (; e > 0 && /[\s:.–—-]/u.test(t.charAt(e - 1)); )
    e--;
  return t.slice(0, e).replace(/\s+/g, " ").trim().toLowerCase();
}
function f(n) {
  let t = 0;
  for (; ; ) {
    let r = t;
    for (; r < n.length && (n.charAt(r) === " " || n.charAt(r) === "	"); )
      r++;
    if (n.charAt(r) === "\r" && r++, n.charAt(r) !== `
`)
      break;
    t = r + 1;
  }
  const e = [];
  for (let r = 0; r < 2; r++) {
    if (t >= n.length) {
      e.push("");
      continue;
    }
    const s = n.indexOf(`
`, t), i = s < 0 ? n.length : s;
    e.push(n.slice(t, Math.min(i, t + l + 1)).replace(/\r$/, "")), t = i + 1;
  }
  return [e[0] ?? "", e[1] ?? ""];
}
function h(n) {
  let t = 0;
  for (; t < 3 && n.charAt(t) === " "; )
    t++;
  let e = 0;
  for (; n.charAt(t + e) === "#"; )
    e++;
  const r = n.charAt(t + e);
  if (e < 1 || e > 6 || r !== " " && r !== "	")
    return null;
  let s = n.slice(t + e + 1).trim(), i = s.length;
  for (; i > 0 && s.charAt(i - 1) === "#"; )
    i--;
  return i < s.length && (i === 0 || s.charAt(i - 1) === " " || s.charAt(i - 1) === "	") && (s = s.slice(0, i).trim()), s;
}
function g(n) {
  const [t, e] = f(n);
  if (t.length > l)
    return null;
  const r = h(t);
  return r !== null ? r : t.trim() !== "" && /^ {0,3}(?:=+|-+)[ \t]*$/.test(e) ? t.trim() : null;
}
function A(n, t) {
  if (t.trim() === "" || t.length > l)
    return !1;
  const e = g(n);
  if (e === null)
    return !1;
  const r = a(e);
  return r !== "" && r === a(t);
}
export {
  A as a,
  d as i,
  m as r
};
