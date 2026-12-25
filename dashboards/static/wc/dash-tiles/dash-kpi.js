import { u as ie, T as re, m as K, W as oe, s as ue, t as de } from "./styles-BnjNhIOc.js";
import { defineComponent as pe, computed as _, ref as R, openBlock as o, createBlock as B, unref as z, withCtx as ce, createElementBlock as d, normalizeStyle as E, normalizeClass as L, toDisplayString as x, createCommentVNode as y, createElementVNode as k, Fragment as N, createTextVNode as W, renderList as U } from "vue";
import { B as te, C as he, z as ve, F as _e, J as me, K as fe, y as ke, s as xe, e as ge } from "./open-period-DrEjmQxN.js";
import { b as w } from "./format-CmfKx6IO.js";
import { f as be, r as D, k as V, s as ye, l as $e, a as H } from "./kpi-C69Iw8Iw.js";
import { b as Te } from "./number-style-DNU4Je2S.js";
import { r as Ce, n as G, f as F, m as P, e as Z, a as we, b as ze, c as Se } from "./frame-Bx8LibqI.js";
import { s as Ee, _ as J } from "./delta-chip.vue_vue_type_script_setup_true_lang-CjfSirxv.js";
import "@iconify/vue";
import { define as Le } from "@wippy-fe/proxy";
const Y = ["number", "decimal"], Ne = 864e5;
function Q(i, s) {
  const { frame: a, error: l } = Ce(i);
  if (!a)
    return { points: null, error: l };
  const [t] = G(s.trend_x), [p] = G(s.trend_y);
  for (const e of [t, p])
    if (e !== void 0 && F(a, e) < 0)
      return { points: null, error: P(`The frame has no field "${e}".`, e) };
  const u = p === void 0 ? a.fields.findIndex((e) => e.name !== t && Y.includes(e.type)) : F(a, p), m = a.fields.map((e, c) => c).filter((e) => e !== u), f = t === void 0 ? m.find((e) => !Y.includes(a.fields[e]?.type ?? "")) ?? m[0] : F(a, t);
  if (u < 0 || f === void 0)
    return { points: null, error: P("The trend needs a time or a name, and one number.") };
  if (a.rows.find((e) => e[u] !== null && e[u] !== void 0 && Z(e[u]) === null))
    return { points: null, error: P(`The field "${a.fields[u]?.name}" is not a number.`, a.fields[u]?.name) };
  const g = a.rows.map((e) => ({ name: ze(e[f]) ?? "", value: Z(e[u]), exact: we(e[u]) }));
  return te(g.map((e) => e.name)) !== null && g.sort((e, c) => e.name < c.name ? -1 : e.name > c.name ? 1 : 0), { points: g, measure: a.fields[u]?.name, error: null };
}
function Me(i, s) {
  const a = _e(me(i.map((l) => l.name)), s);
  return a.length < 2 ? a : [a[0] ?? "", a[a.length - 1] ?? ""];
}
function Ae(i) {
  const s = te(i);
  if (s === "month")
    return "months";
  if (s !== "day")
    return "points";
  const a = new Set(i.slice(1).map((l, t) => (Date.parse(l) - Date.parse(i[t] ?? "")) / Ne));
  return a.size !== 1 ? "points" : a.has(1) ? "days" : a.has(7) ? "weeks" : "points";
}
function Be(i, s, a) {
  const l = i.filter((p) => p.exact !== null), t = (p) => be(p?.exact ?? null, s, a);
  return `Trend of ${i.length} ${Ae(i.map((p) => p.name))}, from ${t(l[0])} to ${t(l[l.length - 1])}`;
}
const De = 8, X = 80;
function Fe(i, s = !1) {
  const a = i.flatMap(({ value: e }) => e === null ? [] : [e]);
  if (a.length < 2)
    return null;
  const l = he(a), t = ve(a), p = (e) => Math.round(e * 100) / 100, u = [[]];
  i.forEach(({ value: e }, c) => {
    e === null ? u.push([]) : u[u.length - 1]?.push({ x: p(c / (i.length - 1) * 100), y: t === l ? 50 : p(X - (e - l) / (t - l) * (X - De)) });
  });
  const m = u.filter((e) => e.length > 0).pop(), f = s ? m?.pop() : m?.[m.length - 1], $ = u.filter((e) => e.length > 0), g = (e) => `M${e.map(({ x: c, y: S }) => `${c},${S}`).join("L")}${e.length === 1 ? "h0" : ""}`;
  return f === void 0 ? null : {
    line: $.map(g).join(""),
    area: $.filter((e) => e.length > 1).map((e) => `${g(e)}L${e[e.length - 1]?.x},100L${e[0]?.x},100Z`).join(""),
    last: f
  };
}
const q = 12, Pe = 110, ee = { hero: 132, other: 80 }, ae = { least: 20, most: 28 }, qe = (i) => [...i].reduce((s, a) => s + (/[\s.,:%]/.test(a) ? 0.3 : 0.62), 0);
function Ie(i) {
  return Array.from({ length: i - 1 }, (s, a) => i - a).filter((s) => i % s === 0 || i % s === s - 1 && s > 2);
}
function Oe(i, s) {
  const a = i.length > 2 ? s ? 24 : 18 : s ? 30 : 18, l = Math.max(1, ...i.map(qe)), t = Math.ceil(l * a), p = Math.max(1, i.length), u = `clamp(${ae.least}px, calc((100cqi - ${(p - 1) * q}px) / ${(p * l).toFixed(2)}), ${ae.most}px)`, m = Ie(i.length).map((e) => {
    const c = Math.max(t, e > 2 ? Pe : s ? ee.hero : ee.other);
    return { from: e * c + (e - 1) * q, share: `calc((100cqi - ${(e - 1) * q}px) / ${e} - 0.1px)` };
  }), f = (e, c) => `min(${c}, max(0px, (${e}px - 100cqi) * 999))`, $ = m.map(({ share: e }, c) => c === 0 ? e : f(m[c - 1]?.from ?? 0, e)), g = m[m.length - 1];
  return g ? { track: `max(${[...$, f(g.from, "100cqi")].join(", ")})`, basis: `min(100%, max(0px, (100cqi - ${g.from - 0.5}px) * 999))`, size: u } : { track: "100cqi", basis: "0px", size: u };
}
const je = ["part"], Ke = {
  key: 1,
  class: "dash-kpi__label",
  part: "label"
}, Re = ["title", "data-missing"], We = {
  key: 0,
  class: "dash-kpi__sign"
}, Ue = {
  key: 1,
  class: "dash-kpi__affix"
}, Ve = {
  key: 2,
  class: "dash-kpi__affix"
}, He = {
  key: 2,
  class: "dash-kpi__comparison"
}, Ge = {
  key: 1,
  class: "dash-kpi__baseline",
  part: "baseline"
}, Ze = {
  class: "dash-kpi__baseline",
  part: "baseline"
}, Je = ["title"], Ye = ["data-claim"], Qe = {
  key: 4,
  class: "dash-kpi__side"
}, Xe = {
  key: 0,
  class: "dash-kpi__course"
}, ea = {
  class: "dash-kpi__trend-label",
  part: "trend-label"
}, aa = ["aria-label"], ta = {
  viewBox: "0 0 100 100",
  preserveAspectRatio: "none",
  "aria-hidden": "true",
  focusable: "false"
}, sa = ["d"], na = ["d"], la = {
  class: "dash-kpi__trend-range",
  part: "trend-range"
}, ia = ["part"], ra = {
  key: 1,
  class: "dash-kpi__course",
  "aria-hidden": "true"
}, oa = { class: "dash-kpi__trend-label" }, ua = ["title"], da = {
  key: 0,
  class: "dash-kpi__change"
}, pa = {
  key: 1,
  part: "delta"
}, ca = /* @__PURE__ */ pe({
  __name: "dash-kpi",
  setup(i) {
    const s = ie({
      main: (n, v) => {
        const r = [K(v.fields, "value")];
        "previous" in v.fields && r.push(K(v.fields, "previous"));
        for (const h of v.options.details ?? [])
          r.push(h.field, ...h.previous === void 0 ? [] : [h.previous]);
        return r.map((h) => D(n, h).error).find(Boolean) ?? null;
      },
      trend: (n, v) => Q(n, v.fields).error
    }, ["trend"]), a = _(() => {
      const n = s.data("main");
      return n === null ? null : D(n, s.fieldName("value"));
    }), l = _(() => s.options.value), t = (n) => typeof l.value[n] == "string" ? l.value[n] : "", p = _(() => "previous" in s.fields.value ? s.fieldName("previous") : null), u = _(() => {
      const n = s.data("main");
      return n === null || p.value === null ? null : D(n, p.value).value;
    }), m = _(() => V(a.value?.value ?? null, u.value, l.value.good_direction ?? "up", l.value)), f = _(() => a.value === null || a.value.value === null ? null : Te(a.value.value, u.value, l.value, w()).current), $ = _(() => l.value.signed === !0 && a.value !== null && a.value.value !== null && !String(a.value.value).startsWith("-") && /[1-9]/.test(String(a.value.value)) ? "+" : ""), g = _(() => ({ ...l.value, prefix: t("prefix"), unit: t("unit"), signed: !1 })), e = _(() => ye(a.value?.value ?? null, u.value, g.value, w())), c = _(() => e.value.previous), S = _(() => $e(l.value.claim, m.value, e.value.current.text, c.value.text)), I = _(() => S.value || t("caption")), C = _(() => {
      const n = l.value.details ?? [], v = Ee(s.data("main"), n, w());
      return n.flatMap((r, h) => {
        const T = v[h];
        return T ? [{ label: r.label, ...T.shown, compared: r.previous !== void 0, delta: V(T.value, T.before, r.good_direction ?? "up", r) }] : [];
      });
    }), se = _(() => {
      const { track: n, basis: v, size: r } = Oe(C.value.map((h) => h.current.text), t("size") === "hero");
      return { "--dash-kpi-detail-track": n, "--dash-kpi-detail-basis": v, "--dash-kpi-detail-size": r };
    }), b = _(() => {
      const { points: n, measure: v = "" } = Q(s.data("trend"), s.fields.value), r = n && l.value.open_period !== !1 ? fe(n.map((le) => le.name), { locale: w() }) : null, h = r !== null && r.index === (n?.length ?? 0) - 1 && n?.[r.index]?.value !== null, T = n && Fe(n, h), j = n ? Me(n, w()) : [];
      return n && T ? { ...T, ends: h, label: t("trend_label") || Se(v), range: h ? [...j.slice(0, -1), r.text] : j, text: [Be(n, g.value, w()), ...h ? [r.text] : []].join(", ") } : null;
    }), M = _(() => {
      const n = s.inputs.value.trend;
      return n !== void 0 && s.data("trend") === null && ["loading", "computing"].includes(n.status);
    }), O = R(null), A = R(0);
    ke(O, () => [f.value?.text, $.value, t("prefix"), t("unit"), t("size"), l.value.hero_size], (n) => {
      A.value = n.offsetHeight;
    });
    const ne = _(() => ({
      "--dash-kpi-titles": String(["eyebrow", "label"].filter(t).length),
      ...typeof l.value.hero_size == "number" ? { "--dash-kpi-hero-size": `${l.value.hero_size}px` } : {},
      ...A.value > 0 ? { "--dash-kpi-number": `${A.value}px` } : {}
    }));
    return (n, v) => (o(), B(z(re), null, {
      default: ce(() => [
        a.value !== null ? (o(), d("div", {
          key: 0,
          class: L(["dash-kpi", [`dash-kpi--${t("size") || "default"}`, { "dash-kpi--zones": C.value.length || b.value || M.value }]]),
          style: E(ne.value)
        }, [
          t("eyebrow") ? (o(), d("p", {
            key: 0,
            class: "dash-kpi__label dash-kpi__eyebrow",
            part: t("label") ? "eyebrow" : "label"
          }, x(t("eyebrow")), 9, je)) : y("", !0),
          t("label") ? (o(), d("p", Ke, x(t("label")), 1)) : y("", !0),
          k("p", {
            ref_key: "number",
            ref: O,
            class: L(["dash-kpi__value", {
              "dash-kpi__value--none": f.value === null,
              "dash-kpi__value--affixed": f.value !== null && (t("prefix") || t("unit"))
            }]),
            part: "value",
            title: f.value?.exact,
            "data-missing": f.value === null ? "" : void 0
          }, [
            f.value !== null ? (o(), d(N, { key: 0 }, [
              $.value ? (o(), d("span", We, x($.value), 1)) : y("", !0),
              t("prefix") ? (o(), d("span", Ue, x(z(H)(t("prefix"), "prefix")), 1)) : y("", !0),
              k("span", null, x(f.value.text), 1),
              t("unit") ? (o(), d("span", Ve, x(z(H)(t("unit"), "unit")), 1)) : y("", !0)
            ], 64)) : (o(), d(N, { key: 1 }, [
              W(" No value ")
            ], 64))
          ], 10, Re),
          p.value !== null ? (o(), d("div", He, [
            m.value ? (o(), B(J, {
              key: 0,
              delta: m.value
            }, null, 8, ["delta"])) : (o(), d("span", Ge, "Change unavailable")),
            k("p", Ze, [
              W(x(t("baseline_label") || "Previous") + ": ", 1),
              k("span", {
                title: c.value.exact
              }, x(c.value.text), 9, Je)
            ])
          ])) : y("", !0),
          I.value ? (o(), d("p", {
            key: 3,
            class: "dash-kpi__caption",
            part: "caption",
            "data-claim": S.value ? m.value?.direction : void 0
          }, x(I.value), 9, Ye)) : y("", !0),
          C.value.length || b.value || M.value ? (o(), d("div", Qe, [
            b.value ? (o(), d("div", Xe, [
              k("p", ea, x(b.value.label), 1),
              k("div", {
                class: "dash-kpi__trend",
                part: "trend",
                role: "img",
                "aria-label": b.value.text,
                style: E({ color: z(xe)(0, z(ge)[0]) })
              }, [
                (o(), d("svg", ta, [
                  k("path", {
                    class: "dash-kpi__trend-area",
                    d: b.value.area
                  }, null, 8, sa),
                  k("path", {
                    class: "dash-kpi__trend-line",
                    d: b.value.line
                  }, null, 8, na)
                ])),
                k("span", {
                  class: L(["dash-kpi__trend-point", { "dash-kpi__trend-point--open": b.value.ends }]),
                  style: E({ insetInlineStart: `${b.value.last.x}%`, insetBlockStart: `${b.value.last.y}%` })
                }, null, 6)
              ], 12, aa),
              k("p", la, [
                (o(!0), d(N, null, U(b.value.range, (r, h) => (o(), d("span", {
                  key: h,
                  part: b.value.ends && h === b.value.range.length - 1 ? "open-period" : void 0
                }, x(r), 9, ia))), 128))
              ])
            ])) : M.value ? (o(), d("div", ra, [
              k("p", oa, x(t("trend_label") || " "), 1),
              v[0] || (v[0] = k("div", { class: "dash-kpi__trend" }, null, -1)),
              v[1] || (v[1] = k("p", { class: "dash-kpi__trend-range" }, "   ", -1))
            ])) : y("", !0),
            C.value.length ? (o(), d("dl", {
              key: 2,
              class: L(["dash-kpi__details", { "dash-kpi__details--many": C.value.length > 2 }]),
              part: "details",
              style: E(se.value)
            }, [
              (o(!0), d(N, null, U(C.value, (r, h) => (o(), d("div", { key: h }, [
                k("dt", null, x(r.label), 1),
                k("dd", {
                  title: r.current.exact
                }, x(r.current.text), 9, ua),
                r.compared ? (o(), d("dd", da, [
                  r.delta ? (o(), B(J, {
                    key: 0,
                    delta: r.delta,
                    previous: r.previous.text
                  }, null, 8, ["delta", "previous"])) : (o(), d("span", pa, "Change unavailable"))
                ])) : y("", !0)
              ]))), 128))
            ], 6)) : y("", !0)
          ])) : y("", !0)
        ], 6)) : y("", !0)
      ]),
      _: 1
    }));
  }
});
class ha extends oe {
  static get wippyConfig() {
    return {
      propsSchema: de,
      hostCssKeys: ["themeConfigUrl", "iframeCssUrl"],
      inlineCss: ue
    };
  }
  static get vueConfig() {
    return {
      rootComponent: ca
    };
  }
}
Le(import.meta.url, ha);
