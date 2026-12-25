import { u as fe, T as ye, W as _e, s as xe, c as Ce } from "./styles-BnjNhIOc.js";
import { P as we } from "./primevue-plugin-DFE0p_oY.js";
import { defineComponent as ke, ref as A, onMounted as Y, computed as u, watch as Se, onBeforeUnmount as Te, openBlock as r, createBlock as Z, unref as p, withCtx as ee, createElementVNode as c, normalizeClass as V, createElementBlock as v, Fragment as E, renderList as U, normalizeStyle as N, toDisplayString as f, createVNode as ae, createCommentVNode as g } from "vue";
import { r as Le, a as le, b as Ae, h as Ve, f as Ee, p as Ne, c as De, i as te, d as Me, D as Oe, e as Pe, s as Be, g as Fe, j as je, k as Re, l as $e, x as ze, m as Ue, v as We } from "./open-period-DrEjmQxN.js";
import { loadByTagName as Ke, define as Ie } from "@wippy-fe/proxy";
import { u as Je, o as qe, s as He, j as Ge, p as Xe, m as W, a as Qe, c as Ye, b as Ze, d as ea, e as aa, V as la, f as ta, g as sa, h as ua, i as na, k as oa, l as ra, _ as ia, n as va, q as da, r as ca } from "./bar-values-BEGheFG0.js";
import { b as C } from "./format-CmfKx6IO.js";
import { c as ha } from "./frame-Bx8LibqI.js";
import { n as pa } from "./number-style-DNU4Je2S.js";
import "@iconify/vue";
const ma = ["data-time-chart", "aria-label", "tabindex"], ba = ["data-tone"], ga = {
  class: "dash-chart__title",
  part: "title"
}, fa = ["^type", "^data", "^options"], ya = ["title"], _a = {
  key: 0,
  class: "dash-chart__open"
}, xa = { part: "open-period" }, Ca = {
  key: 1,
  class: "dash-sr-only"
}, wa = ["title"], ka = /* @__PURE__ */ ke({
  __name: "dash-chart",
  setup(se) {
    const s = fe({ main: We }), D = A(null), i = Je(D), ue = Fe(), M = A("loading");
    Y(async () => {
      try {
        await Ke("wippy-chartjs"), M.value = "ready";
      } catch {
        M.value = "failed";
      }
    });
    const n = u(() => Le(s.options.value).kind), _ = u(() => ["pie", "doughnut", "polarArea"].includes(n.value)), O = u(() => {
      const l = s.data("main"), e = le(s.fields.value);
      return l === null ? null : Ae(qe(l, e.x, s.options.value.order, _.value || n.value === "bar"), e, l);
    }), a = u(() => O.value?.chart ?? null), ne = u(() => a.value && Ve(a.value) && (n.value === "bar" || _.value && s.options.value.tones) ? He(s.data("main"), le(s.fields.value).x, s.options.value.tones) : s.options.value.tones), P = u(() => {
      const l = s.options.value.label;
      return typeof l == "string" && l !== "" ? l : "Chart";
    }), w = u(() => ue(a.value?.datasets ?? [], s.options.value.compare)), oe = Ue(), K = A(0), k = Ge(() => D.value, () => {
      K.value++;
    }), B = /* @__PURE__ */ new Set(), F = u(() => {
      const l = /* @__PURE__ */ new Map();
      for (const e of _.value ? a.value?.labels ?? [] : [])
        B.add(e), l.set(`slice:${e}`, e);
      for (const e of _.value ? [] : a.value?.datasets ?? [])
        e.category !== void 0 && e.label === e.category && !w.value.has(e.key) && (B.add(e.label), l.set(`dataset:${e.key}`, e.label));
      return { names: [...B], keys: l };
    });
    Se(() => F.value.names, (l) => k.names(l), { flush: "sync", immediate: !0 }), Y(() => k.names(F.value.names)), Te(() => k.leave());
    const re = (l) => {
      K.value;
      const e = F.value.keys.get(l);
      return (e === void 0 ? void 0 : k.slot(e)) ?? oe(l);
    }, h = u(() => a.value && (n.value === "bar" || n.value === "line") ? Ee(a.value, s.options.value, w.value, { locale: C() }) : null), b = u(() => a.value && i.value ? Ne(a.value, n.value, i.value, re, ne.value, w.value, h.value) : null), ie = u(() => b.value ? JSON.stringify(b.value) : ""), j = u(() => s.options.value.size === "values"), ve = u(() => typeof s.options.value.unit == "string" ? s.options.value.unit : ""), I = u(() => a.value ? De(a.value.datasets[0]?.exact ?? []) : null), de = u(() => pa((a.value?.datasets[0]?.exact ?? []).filter((l) => l !== null), s.options.value, C())), S = (l) => l === null ? { text: "No value" } : de.value(l), J = u(() => {
      if (!a.value || !b.value || !i.value)
        return [];
      if (_.value) {
        const l = b.value.datasets[0]?.backgroundColor, e = a.value.datasets[0]?.exact ?? [];
        return a.value.labels.map((t, o) => ({ name: t, color: l?.[o], value: e[o] ?? null, dashed: !1 }));
      }
      return a.value.datasets.length > 1 || te(n.value) ? a.value.datasets.map((l, e) => ({ name: l.label, color: String([b.value?.datasets[e]?.[n.value === "bar" ? "backgroundColor" : "borderColor"] ?? ""].flat()[0]), value: null, dashed: b.value?.datasets[e]?.borderDash !== void 0 })) : [];
    }), d = A({ width: 0, height: 0 }), m = u(() => a.value && !O.value?.timeAxis && ["bar", "line"].includes(n.value) ? Xe(a.value.labels, { ...d.value, bars: n.value === "bar", measure: W(i.value?.fontFamily) }) : null), R = u(() => m.value ? m.value.minWidth : ["bar", "line"].includes(n.value) && (a.value?.labels.length ?? 0) > 30 ? 500 : 0), $ = u(() => ({ values: a.value?.datasets.flatMap((l) => l.exact) ?? [], style: s.options.value })), y = u(() => {
      if (!a.value || !h.value || !i.value || n.value !== "line" || d.value.width === 0)
        return null;
      const l = a.value.datasets.map((z) => z.data), e = Qe(l, d.value.height), t = W(i.value.fontFamily), o = { width: Math.max(d.value.width, R.value), height: d.value.height };
      return e && { values: l, scale: e, measure: t, area: Ye(o, { plan: m.value, labels: b.value?.labels ?? [], texts: Ze(e, $.value.values, $.value.style, C()), measure: t }) };
    }), { label: ce, inLegend: he } = ea(() => {
      if (!a.value || !h.value || !y.value)
        return null;
      const { values: l, scale: e, area: t, measure: o } = y.value, { index: z, keys: be, text: ge } = h.value, X = a.value.labels.length;
      return ca(ge, {
        index: z,
        values: l,
        scale: e,
        area: t,
        open: a.value.datasets.flatMap(({ key: Q }, L) => be.has(Q) ? [L] : []),
        xs: a.value.labels.map((Q, L) => m.value ? (L + 0.5) / X : L / Math.max(1, X - 1))
      }, o);
    }, () => y.value && JSON.stringify([y.value.values, d.value.width])), x = u(() => {
      if (!h.value || !(n.value === "bar" || he.value))
        return null;
      const [l, ...e] = [...h.value.keys], t = b.value?.datasets[a.value?.datasets.findIndex(({ key: o }) => o === l) ?? -1]?.borderColor;
      return { text: h.value.text, color: e.length ? void 0 : Array.isArray(t) ? String(t[h.value.index]) : t };
    }), q = u(() => a.value && m.value?.mode === "bars" ? aa(a.value, w.value, s.options.value, h.value) : null), H = u(() => ({ quiet: i.value?.muted ?? "", bad: i.value?.badText || i.value?.muted || "", surface: i.value?.surface ?? "" })), T = u(() => {
      const l = m.value?.mode === "bars";
      return { width: Math.max(d.value.width, R.value), height: d.value.height, lying: l, left: l ? (m.value?.labelWidth ?? 0) + 14 : la, measure: W(i.value?.fontFamily), locale: C() };
    }), pe = u(() => a.value && n.value === "bar" && d.value.width > 0 ? ta(a.value, s.options.value, T.value) : null), G = u(() => {
      if (!a.value || !i.value)
        return "";
      const l = sa(Me(n.value, a.value.datasets.length, i.value, s.sizeClass.value, $.value), m.value), e = ua(l, ce.value, y.value?.scale ?? null, y.value?.area.width ?? 0, i.value.surface), t = q.value ? na(e, a.value, q.value, d.value.width, T.value.left, H.value, T.value.measure) : oa(e, a.value, pe.value, T.value, H.value), o = ra(t, a.value, s.options.value, d.value, C());
      return JSON.stringify({ ...o, plugins: { ...t.plugins, legend: { display: !1 } } });
    });
    function me(l) {
      const e = l.detail, t = a.value ? je(a.value, n.value, e.label) : e.label, o = a.value ? Re(a.value, t, e.datasetLabel, e.value) : e.value;
      s.emitTileEvent("select", { x: a.value ? ze(a.value, t) : t, series: a.value ? $e(a.value, e.datasetLabel) : e.datasetLabel, value: o });
    }
    return (l, e) => (r(), Z(p(ye), null, {
      default: ee(() => [
        c("figure", {
          ref_key: "root",
          ref: D,
          class: V(["dash-chart dash-chart--chartjs", { "dash-chart--round": n.value === "doughnut" }]),
          "data-time-chart": O.value?.timeAxis && !p(te)(n.value) ? "true" : "false",
          role: "group",
          "aria-label": P.value,
          tabindex: p(s).selectEnabled.value ? -1 : void 0
        }, [
          e[2] || (e[2] = c("span", { class: "dash-probe dash-probe--text" }, null, -1)),
          e[3] || (e[3] = c("span", { class: "dash-probe dash-probe--muted" }, null, -1)),
          e[4] || (e[4] = c("span", { class: "dash-probe dash-probe--grid" }, null, -1)),
          e[5] || (e[5] = c("span", { class: "dash-probe dash-probe--surface" }, null, -1)),
          e[6] || (e[6] = c("span", {
            class: "dash-probe dash-probe--status dash-table__status",
            "data-tone": "bad",
            "aria-hidden": "true"
          }, null, -1)),
          (r(!0), v(E, null, U(p(Oe), (t) => (r(), v("span", {
            key: t,
            class: "dash-probe dash-probe--tone",
            "data-tone": t,
            "aria-hidden": "true"
          }, null, 8, ba))), 128)),
          (r(!0), v(E, null, U(p(Pe), (t, o) => (r(), v("span", {
            key: o,
            class: "dash-probe",
            style: N({ color: t }),
            "aria-hidden": "true"
          }, [
            c("span", {
              class: V(["dash-probe", `dash-probe--series-${o + 1}`]),
              style: N({
                color: p(Be)(o, t),
                backgroundColor: "color-mix(in srgb, currentColor calc(clamp(0, var(--dash-chart-fill-opacity, 0.16), 1) * 100%), transparent)"
              })
            }, null, 6)
          ], 4))), 128)),
          a.value !== null ? (r(), v(E, { key: 0 }, [
            c("figcaption", ga, f(P.value), 1),
            ae(ia, {
              minimum: R.value,
              "minimum-height": m.value?.minHeight,
              "wanted-height": m.value?.wanted,
              "plot-class": n.value === "doughnut" ? "dash-chart__plot--ring" : void 0,
              onMeasure: e[0] || (e[0] = (t) => d.value = t)
            }, {
              default: ee(() => [
                M.value === "ready" && G.value !== "" ? (r(), v("wippy-chartjs", {
                  key: 0,
                  class: "dash-chart__canvas",
                  "^type": n.value,
                  "^data": ie.value,
                  "^options": G.value,
                  onChartClick: me
                }, null, 40, fa)) : g("", !0),
                n.value === "doughnut" ? (r(), Z(va, {
                  key: 1,
                  chart: a.value,
                  options: p(s).options.value
                }, null, 8, ["chart", "options"])) : g("", !0)
              ]),
              _: 1
            }, 8, ["minimum", "minimum-height", "wanted-height", "plot-class"]),
            J.value.length || x.value ? (r(), v("ul", {
              key: 0,
              class: V(["dash-chart__legend", { "dash-chart__legend--values": j.value }]),
              part: "legend",
              "aria-label": "Chart legend"
            }, [
              (r(!0), v(E, null, U(J.value, (t) => (r(), v("li", {
                key: t.name
              }, [
                c("span", {
                  class: V(["dash-chart__swatch", { "dash-chart__swatch--dashed": t.dashed }]),
                  part: "swatch",
                  style: N({ "--dash-legend-color": t.color }),
                  "aria-hidden": "true"
                }, null, 6),
                c("span", null, f(t.name), 1),
                j.value ? (r(), v("strong", {
                  key: 0,
                  title: S(t.value).exact
                }, f(S(t.value).text), 9, ya)) : g("", !0)
              ]))), 128)),
              x.value ? (r(), v("li", _a, [
                c("span", {
                  class: "dash-chart__swatch dash-chart__swatch--open",
                  part: "swatch",
                  style: N({ "--dash-legend-color": x.value.color }),
                  "aria-hidden": "true"
                }, null, 4),
                c("span", xa, f(x.value.text), 1)
              ])) : g("", !0)
            ], 2)) : g("", !0),
            h.value && !x.value ? (r(), v("p", Ca, f(h.value.text), 1)) : g("", !0),
            j.value && n.value !== "doughnut" ? (r(), v("p", {
              key: 2,
              class: "dash-chart__total",
              part: "total",
              title: S(I.value).exact
            }, " Total " + f(S(I.value).text) + f(ve.value), 9, wa)) : g("", !0),
            ae(da, {
              chart: a.value,
              label: P.value,
              "x-label": p(ha)(p(s).fieldName("x")),
              "select-fields": p(s).selectFields.value,
              onSelect: e[1] || (e[1] = (t) => p(s).emitTileEvent("select", t))
            }, null, 8, ["chart", "label", "x-label", "select-fields"])
          ], 64)) : g("", !0)
        ], 10, ma)
      ]),
      _: 1
    }));
  }
});
class Sa extends _e {
  static get wippyConfig() {
    return {
      propsSchema: Ce,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: xe
    };
  }
  static get vueConfig() {
    return {
      rootComponent: ka,
      plugins: [we]
    };
  }
}
Ie(import.meta.url, Sa);
