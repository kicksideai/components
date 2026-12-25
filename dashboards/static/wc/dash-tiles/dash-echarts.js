import { u as Ae, T as Ne, W as Pe, s as Le, c as Me } from "./styles-BnjNhIOc.js";
import { P as Ve } from "./primevue-plugin-DFE0p_oY.js";
import { defineComponent as Be, computed as u, ref as q, onMounted as de, watch as R, onBeforeUnmount as $e, openBlock as v, createBlock as X, unref as x, withCtx as ce, createElementVNode as o, normalizeClass as Q, createElementBlock as h, Fragment as P, renderList as Y, normalizeStyle as L, toDisplayString as m, createVNode as De, createCommentVNode as f } from "vue";
import { a as W, f as Fe, n as K, o as qe, h as Re, q as We, D as Ke, s as Ue, g as je } from "./open-period-DrEjmQxN.js";
import { loadByTagName as ze, define as Ie } from "@wippy-fe/proxy";
import { u as Je, D as M, t as He, v as Ge, w as Xe, C as Qe, j as Ye, x as he, y as Ze, z as ea, p as aa, m as Z, A as ta, B as la, e as sa, E as na, V as ua, F as oa, f as ra, G as pe, d as ia, H as va, s as me, I as da, J as ca, K as ha, _ as pa, n as ma, q as ga, L as fa, M as ba } from "./bar-values-BEGheFG0.js";
import { c as _a } from "./frame-Bx8LibqI.js";
import { b as ee } from "./format-CmfKx6IO.js";
import { r as ge } from "./text-Zknyo-Py.js";
import "@iconify/vue";
const ya = ["data-time-chart", "aria-label", "tabindex"], xa = ["data-tone"], wa = {
  class: "dash-chart__title",
  part: "title"
}, Ca = ["^options", "^palette", "label"], ka = {
  key: 2,
  class: "dash-ring__centre",
  "aria-hidden": "true"
}, Ea = {
  class: "dash-ring__percentage",
  part: "ring-value"
}, Ta = {
  key: 0,
  class: "dash-ring__caption",
  part: "ring-caption"
}, Oa = {
  key: 0,
  class: "dash-chart__context",
  part: "context",
  "data-chart-context": ""
}, Sa = {
  key: 1,
  class: "dash-chart__legend",
  part: "legend",
  "aria-label": "Chart legend"
}, Aa = {
  key: 0,
  class: "dash-chart__open"
}, Na = { part: "open-period" }, Pa = {
  key: 2,
  class: "dash-sr-only"
}, La = ["title"], Ma = { class: "dash-sr-only" }, Va = { scope: "col" }, Ba = { scope: "col" }, $a = /* @__PURE__ */ Be({
  __name: "dash-echarts",
  setup(fe) {
    const l = Ae({ main: ba, context: (e) => ge(e, "text").error }, ["context"]), U = u(() => {
      const e = l.data("context");
      return e === null ? null : ge(e, "text").text;
    }), j = q(null), r = Je(j, M), be = u(() => r.value ? {
      "--p-text-color": r.value.text,
      "--p-text-muted-color": r.value.muted,
      "--p-content-border-color": r.value.grid,
      "--p-content-background": r.value.surface
    } : void 0), C = /* @__PURE__ */ new Set(), _e = je(), S = /* @__PURE__ */ new Set(), w = q("loading");
    async function ae() {
      w.value = "loading";
      try {
        await ze("wippy-echarts"), w.value = "registered";
      } catch {
        w.value = "failed";
      }
    }
    de(ae), R(() => l.config.value.requestId, (e) => {
      e && w.value === "failed" && ae();
    }), R([w, () => l.inputs.value.main?.status], ([e, a]) => {
      e !== "render-error" && l.setLocal(e !== "ready" && e !== "failed" && (!a || ["loading", "computing", "ready"].includes(a)) ? { status: "loading" } : e === "failed" ? { status: "error", error: { code: "plotter_unavailable", message: "The host could not load wippy-echarts." } } : null);
    }, { immediate: !0 });
    const n = u(() => He(l.options.value).kind), d = u(() => {
      const e = l.data("main");
      return e === null || n.value !== "ring" ? null : Ge(e, l.fields.value, l.options.value).data;
    }), t = u(() => {
      const e = l.data("main");
      return e === null || n.value === "ring" ? null : Xe(e, W(l.fields.value), l.options.value).data;
    }), k = u(() => {
      const e = l.options.value.label, a = W(l.fields.value);
      return typeof e == "string" && e !== "" ? e : n.value === "ring" ? "Value of total" : `${a.y.join(", ")} by ${a.x}`;
    }), A = (e) => typeof l.options.value[e] == "string" ? l.options.value[e] : "", V = u(() => {
      const e = A("value_label"), a = l.options.value.tones ? d.value?.category : void 0;
      return a && a !== e ? e ? `${e} (${a})` : a : e;
    }), ye = u(() => d.value ? `${[d.value.valueText, V.value].filter(Boolean).join(" ")} / ${[d.value.totalText, A("total_label")].filter(Boolean).join(" ")}` : "");
    R(() => l.options.value.compare, () => S.clear(), { flush: "sync" });
    const z = u(() => _e(t.value && Qe.has(n.value) ? t.value.chart.datasets : [], l.options.value.compare)), b = u(() => t.value && n.value !== "doughnut" ? Fe(t.value.chart, l.options.value, z.value, { grain: l.options.value.grain, locale: ee() }) : null), B = u(() => {
      const e = t.value?.chart.datasets ?? [], a = (i) => e.find((c) => c.key === i)?.label ?? "", s = new Map([...z.value].map(([i, c]) => [a(i), a(c)]));
      return s.forEach((i, c) => S.add(c)), s;
    }), te = q(0), $ = Ye(() => j.value, () => {
      te.value++;
    }), I = (e) => (te.value, $.slot(e)), J = /* @__PURE__ */ new Set(), le = u(() => {
      if (t.value && g.value && B.value) {
        for (const e of n.value === "doughnut" ? [] : t.value.chart.datasets)
          e.category !== void 0 && e.label === e.category && !S.has(e.label) && J.add(e.label);
        for (const e of n.value === "doughnut" ? t.value.chart.labels : [])
          J.add(e);
      }
      return [...J];
    }), se = u(() => {
      if (!g.value || !B.value)
        return /* @__PURE__ */ new Map();
      const e = [...C].filter((a) => !S.has(a));
      return new Map(e.map((a, s) => [a, I(a) ?? s]));
    }), g = u(() => d.value ? he(Ze(d.value, V.value || k.value, K(l.options.value.tones, d.value.category ?? (V.value || k.value), r.value)), r.value) : t.value ? he(ea(t.value, n.value, C, l.options.value), r.value) : null);
    R(le, (e) => $.names(e), { flush: "sync", immediate: !0 }), de(() => $.names(le.value)), $e(() => $.leave());
    const ne = u(() => !t.value || !g.value || !g.value.legend?.show ? [] : (n.value === "doughnut" ? t.value.chart.labels : [...C]).flatMap((a, s) => n.value !== "doughnut" && !t.value?.chart.datasets.some((i) => i.label === a) ? [] : [{ name: a, color: E.value[s % E.value.length], dashed: n.value !== "bar" && H.value.has(a) }])), _ = q({ width: 0, height: 0 }), y = u(() => t.value && !t.value.timeAxis && n.value !== "doughnut" ? aa(t.value.chart.labels, { ..._.value, bars: n.value === "bar" || n.value === "stacked_bar", measure: Z(r.value?.fontFamily) }) : null), ue = u(() => {
      const e = g.value?.grid, a = ta({ ...Ce.value, ...U.value && e ? { grid: { ...e, bottom: 18 } } : {} }, y.value);
      if (!t.value)
        return a;
      const s = Z(r.value?.fontFamily), i = la(a, t.value, n.value, l.options.value, { locale: ee(), measure: s }), c = n.value === "bar" && y.value?.mode === "bars" ? sa(t.value.chart, z.value, l.options.value, b.value) : null, O = { quiet: r.value?.muted ?? "", bad: r.value?.badText || r.value?.muted || "", surface: r.value?.surface ?? "" };
      if (c || n.value !== "bar" || t.value.timeAxis || _.value.width <= 0)
        return na(i, t.value.chart, c, _.value, O, s);
      const N = y.value?.mode === "bars", D = i.grid, F = { width: Math.max(_.value.width, y.value?.minWidth ?? 0), height: _.value.height, lying: N, left: N ? (y.value?.labelWidth ?? 0) + 14 : Math.max(ua, (Number(D?.left) || 0) + (Number(D?.right) || 0)), measure: s, locale: ee() };
      return oa(i, t.value.chart, ra(t.value.chart, l.options.value, F), F, O);
    }), oe = u(() => t.value !== null && _.value.width > 0 && pe(t.value, n.value, b.value)), { label: xe, inLegend: re } = ia(() => {
      if (!t.value || !oe.value)
        return null;
      const e = t.value.chart.labels.length, a = y.value?.minWidth ?? (t.value.timeAxis || e > 30 ? qe(e, _.value.width) : 0);
      return va(ue.value, t.value, n.value, b.value, { width: Math.max(_.value.width, a), height: _.value.height }, r.value?.muted ?? "", Z(r.value?.fontFamily));
    }, () => oe.value ? JSON.stringify([t.value?.chart.datasets.map(({ data: e }) => e), _.value.width]) : null), T = u(() => {
      if (!b.value || t.value && pe(t.value, n.value, b.value) && !re.value)
        return null;
      const [e, ...a] = [...b.value.keys], s = t.value?.chart.datasets.find(({ key: c }) => c === e)?.label ?? "", i = re.value || n.value === "bar" || n.value === "stacked_bar";
      return { text: b.value.text, marked: i, color: a.length ? void 0 : E.value[[...C].indexOf(s) % E.value.length] };
    }), ie = u(() => g.value ? JSON.stringify({
      ...xe.value ?? ue.value,
      legend: { ...g.value.legend, show: !1 }
    }) : ""), we = u(() => {
      if (!g.value || !t.value || !["bar", "stacked_bar"].includes(n.value) || !Re(t.value.chart))
        return g.value ?? {};
      const e = me(l.data("main"), W(l.fields.value).x, l.options.value.tones);
      return da(g.value, t.value.chart.labels, (a) => K(e, a, r.value));
    }), H = u(() => {
      const e = r.value?.palette ?? M, a = (s) => t.value?.chart.datasets.some(({ label: i, category: c }) => i === s && c !== void 0 && K(l.options.value.tones, c, r.value));
      return new Map(g.value ? [...B.value].filter(([s]) => !a(s)).map(([s, i]) => [s, We(e[(se.value.get(i) ?? 0) % e.length] ?? "", r.value?.surface ?? "")]) : []);
    }), Ce = u(() => {
      const e = ca(we.value, H.value), a = (s) => E.value[[...C].indexOf(s) % E.value.length];
      return t.value ? ha(e, t.value, n.value, b.value, a, r.value?.surface ?? "") : e;
    }), ke = u(() => n.value === "doughnut" && l.options.value.tones ? me(l.data("main"), W(l.fields.value).x, l.options.value.tones) : l.options.value.tones), E = u(() => {
      if (!g.value)
        return r.value?.palette ?? M;
      const e = r.value?.palette ?? M, a = new Map(t.value?.chart.datasets.map((p) => [p.label, p.category])), s = n.value === "doughnut", i = s ? t.value?.chart.labels ?? [] : [], c = s ? i : [...C].map((p) => a.get(p)), O = s ? [] : [...C], N = !l.options.value.tones && B.value.size === 0 && S.size === 0, D = (s ? i : O).some((p) => I(p) !== void 0);
      if (N && !D || c.length === 0)
        return e;
      const F = (p) => s ? I(i[p] ?? "") ?? p : se.value.get(O[p] ?? "") ?? p, G = c.map((p, ve) => (p === void 0 ? void 0 : K(ke.value, p, r.value)) ?? H.value.get(O[ve] ?? "")?.[n.value === "bar" ? "fill" : "line"] ?? e[F(ve) % e.length]);
      return N ? [...G, ...e.slice(G.length)] : G;
    }), Ee = u(() => JSON.stringify(E.value));
    function Te(e) {
      if (t.value) {
        const a = fa(t.value, e.detail, n.value, C, b.value);
        a && l.emitTileEvent("select", a);
      }
    }
    function Oe(e) {
      w.value = "render-error", l.fail({ code: "chart_error", message: e.detail.message });
    }
    function Se() {
      l.clearFail(), w.value = "ready";
    }
    return (e, a) => (v(), X(x(Ne), null, {
      default: ce(() => [
        o("figure", {
          ref_key: "root",
          ref: j,
          class: Q(["dash-chart", { "dash-chart--round": n.value === "doughnut" || n.value === "ring" }]),
          "data-time-chart": t.value?.timeAxis && n.value !== "doughnut" ? "true" : "false",
          role: "group",
          "aria-label": k.value,
          tabindex: x(l).selectEnabled.value ? -1 : void 0
        }, [
          a[3] || (a[3] = o("span", {
            class: "dash-probe dash-probe--text",
            "aria-hidden": "true"
          }, null, -1)),
          a[4] || (a[4] = o("span", {
            class: "dash-probe dash-probe--muted",
            "aria-hidden": "true"
          }, null, -1)),
          a[5] || (a[5] = o("span", {
            class: "dash-probe dash-probe--grid",
            "aria-hidden": "true"
          }, null, -1)),
          a[6] || (a[6] = o("span", {
            class: "dash-probe dash-probe--surface",
            "aria-hidden": "true"
          }, null, -1)),
          a[7] || (a[7] = o("span", {
            class: "dash-probe dash-probe--status dash-table__status",
            "data-tone": "bad",
            "aria-hidden": "true"
          }, null, -1)),
          (v(!0), h(P, null, Y(x(Ke), (s) => (v(), h("span", {
            key: s,
            class: "dash-probe dash-probe--tone",
            "data-tone": s,
            "aria-hidden": "true"
          }, null, 8, xa))), 128)),
          (v(!0), h(P, null, Y(x(M), (s, i) => (v(), h("span", {
            key: i,
            class: "dash-probe",
            style: L({ color: s }),
            "aria-hidden": "true"
          }, [
            o("span", {
              class: Q(["dash-probe", `dash-probe--series-${i + 1}`]),
              style: L({ color: x(Ue)(i, s) })
            }, null, 6)
          ], 4))), 128)),
          t.value !== null || d.value !== null ? (v(), h(P, { key: 0 }, [
            o("figcaption", wa, m(k.value), 1),
            De(pa, {
              minimum: y.value?.minWidth,
              "minimum-height": y.value?.minHeight,
              "wanted-height": y.value?.wanted,
              "dense-labels": t.value && n.value !== "doughnut" && !y.value && (t.value.timeAxis || t.value.chart.labels.length > 30) ? t.value.chart.labels.length : void 0,
              "plot-class": d.value || n.value === "doughnut" ? "dash-chart__plot--ring" : void 0,
              onMeasure: a[0] || (a[0] = (s) => _.value = s)
            }, {
              default: ce(() => [
                w.value !== "loading" && w.value !== "failed" && ie.value !== "" ? (v(), h("wippy-echarts", {
                  key: 0,
                  class: "dash-chart__canvas",
                  "^options": ie.value,
                  "^palette": Ee.value,
                  label: k.value,
                  style: L(be.value),
                  onChartClick: Te,
                  onChartError: Oe,
                  onChartRendered: Se
                }, null, 44, Ca)) : f("", !0),
                t.value && n.value === "doughnut" ? (v(), X(ma, {
                  key: 1,
                  chart: t.value.chart,
                  options: x(l).options.value
                }, null, 8, ["chart", "options"])) : f("", !0),
                d.value ? (v(), h("div", ka, [
                  o("strong", Ea, m(d.value.percentage), 1),
                  A("caption") ? (v(), h("span", Ta, m(A("caption")), 1)) : f("", !0)
                ])) : f("", !0)
              ]),
              _: 1
            }, 8, ["minimum", "minimum-height", "wanted-height", "dense-labels", "plot-class"]),
            U.value ? (v(), h("p", Oa, m(U.value), 1)) : f("", !0),
            ne.value.length || T.value ? (v(), h("ul", Sa, [
              (v(!0), h(P, null, Y(ne.value, (s) => (v(), h("li", {
                key: s.name
              }, [
                o("span", {
                  class: Q(["dash-chart__swatch", { "dash-chart__swatch--dashed": s.dashed }]),
                  part: "swatch",
                  style: L({ "--dash-legend-color": s.color }),
                  "aria-hidden": "true"
                }, null, 6),
                o("span", null, m(s.name), 1)
              ]))), 128)),
              T.value ? (v(), h("li", Aa, [
                T.value.marked ? (v(), h("span", {
                  key: 0,
                  class: "dash-chart__swatch dash-chart__swatch--open",
                  part: "swatch",
                  style: L({ "--dash-legend-color": T.value.color }),
                  "aria-hidden": "true"
                }, null, 4)) : f("", !0),
                o("span", Na, m(T.value.text), 1)
              ])) : f("", !0)
            ])) : f("", !0),
            b.value && !T.value ? (v(), h("p", Pa, m(b.value.text), 1)) : f("", !0),
            d.value ? (v(), h(P, { key: 3 }, [
              o("p", {
                class: "dash-ring__denominator",
                part: "denominator",
                title: `${d.value.valueExact} / ${d.value.totalExact}`
              }, m(ye.value), 9, La),
              o("div", Ma, [
                o("table", null, [
                  o("caption", null, m(k.value), 1),
                  o("thead", null, [
                    o("tr", null, [
                      o("th", Va, m(V.value || "Value"), 1),
                      o("th", Ba, m(A("total_label") || "Total"), 1),
                      a[2] || (a[2] = o("th", { scope: "col" }, " Percentage ", -1))
                    ])
                  ]),
                  o("tbody", null, [
                    o("tr", null, [
                      o("td", null, m(d.value.valueExact), 1),
                      o("td", null, m(d.value.totalExact), 1),
                      o("td", null, m(d.value.percentage), 1)
                    ])
                  ])
                ])
              ])
            ], 64)) : f("", !0),
            t.value ? (v(), X(ga, {
              key: 4,
              chart: t.value.chart,
              label: k.value,
              "x-label": x(_a)(x(l).fieldName("x")),
              "select-fields": x(l).selectFields.value,
              onSelect: a[1] || (a[1] = (s) => x(l).emitTileEvent("select", s))
            }, null, 8, ["chart", "label", "x-label", "select-fields"])) : f("", !0)
          ], 64)) : f("", !0)
        ], 10, ya)
      ]),
      _: 1
    }));
  }
});
class Da extends Pe {
  static get wippyConfig() {
    return {
      propsSchema: Me,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl", "iframeCssUrl"],
      inlineCss: Le
    };
  }
  static get vueConfig() {
    return { rootComponent: $a, plugins: [Ve] };
  }
}
Ie(import.meta.url, Da);
