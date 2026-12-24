import { i as y, m as w } from "./frame-Bx8LibqI.js";
import { y as b } from "./format-CmfKx6IO.js";
import { b as g, r as f } from "./kpi-C69Iw8Iw.js";
import { s as N } from "./table-CPWMdtNv.js";
import { defineComponent as O, computed as v, openBlock as m, createElementBlock as h, normalizeClass as x, createElementVNode as d, toDisplayString as i, createCommentVNode as T } from "vue";
const k = 20, E = 6, S = ["format", "currency", "decimals", "unit", "prefix", "previous"];
function p(e, o) {
  const t = typeof e == "object" && e !== null && Object.prototype.hasOwnProperty.call(e, o.field) ? e[o.field] : null;
  if (o.format === "status") {
    const { text: n, tone: r } = N(t, o.tones ?? {});
    return r && n.trim() !== "" ? { text: n, tone: r } : null;
  }
  return typeof t == "boolean" ? { text: b(t) } : typeof t == "string" && t.trim() !== "" && !/^-?\d+(\.\d+)?$/.test(t) && !S.some((n) => o[n] !== void 0) ? { text: t } : null;
}
function R(e, o) {
  const t = e?.[o.field];
  return o.format !== "status" && typeof t == "string" && (p(e, o)?.text.trim().length ?? 0) > k;
}
function V(e, o) {
  return e.includes(!0) && e.length <= (typeof o == "number" ? o : E) ? e.map((t) => t ? "minmax(14rem, 1fr)" : "fit-content(12rem)").join(" ") : void 0;
}
function W(e, o, t) {
  const a = ({ format: r, currency: l, decimals: u, unit: c, prefix: s }) => JSON.stringify([r, l, u, c, s]), n = (r, l = r.field) => r.format === "status" || p(e, r) ? null : f(e, l).value;
  return o.map((r) => {
    const l = o.filter((s) => a(s) === a(r)).map((s) => n(s)).filter((s) => s !== null), u = n(r), c = r.previous === void 0 ? null : n(r, r.previous);
    return { value: u, before: c, shown: g(l, r, t)(u, c) };
  });
}
function z(e, o) {
  return typeof e != "object" || e === null || Array.isArray(e) || y(e) ? w("The data is not a record.") : o.flatMap((t) => [
    p(e, t) || t.format === "status" && Object.prototype.hasOwnProperty.call(e, t.field) ? null : f(e, t.field).error,
    t.previous === void 0 ? null : f(e, t.previous).error
  ]).find(Boolean) ?? null;
}
const _ = ["title"], j = { "aria-hidden": "true" }, B = {
  key: 0,
  class: "dash-sr-only"
}, C = ["aria-hidden"], I = { class: "dash-sr-only" }, F = /* @__PURE__ */ O({
  __name: "delta-chip",
  props: {
    delta: {},
    previous: {}
  },
  setup(e) {
    const o = e, t = v(() => ({ up: "↑", down: "↓", flat: "→" })[o.delta.direction]), a = v(() => o.delta.words ?? { up: "Increase", down: "Decrease", flat: "No change" }[o.delta.direction]);
    return (n, r) => (m(), h("span", {
      class: x(["dash-kpi__delta", `dash-kpi__delta--${e.delta.tone}`]),
      part: "delta",
      title: e.previous ? `Previous: ${e.previous}` : void 0
    }, [
      d("span", j, i(t.value), 1),
      e.delta.words ? T("", !0) : (m(), h("span", B, i(e.delta.sign), 1)),
      d("span", {
        "data-amount": "",
        "aria-hidden": e.delta.words ? "true" : void 0
      }, i(e.delta.amount), 9, C),
      d("span", I, i(a.value) + i(e.previous ? `, previous ${e.previous}` : ""), 1)
    ], 10, _));
  }
});
export {
  F as _,
  R as i,
  V as n,
  p as r,
  W as s,
  z as v
};
