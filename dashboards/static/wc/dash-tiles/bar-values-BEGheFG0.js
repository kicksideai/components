import { ref as V, computed as D, watch as nt, shallowRef as at, onMounted as Ce, onBeforeUnmount as Ne, defineComponent as ue, openBlock as T, createElementBlock as $, withKeys as st, withModifiers as rt, createElementVNode as L, toDisplayString as O, Fragment as Z, renderList as ee, createBlock as te, unref as G, createCommentVNode as z, normalizeStyle as xe, normalizeClass as be, renderSlot as ot, createTextVNode as it } from "vue";
import { on as ge } from "@wippy-fe/proxy";
import { e as lt, D as ct, t as ut, u as mt, x as q, o as dt, w as ft, y as ht, z as F, A as xt, B as me, C as J, a as De, b as bt, E as gt, F as pt, G as ne, H as yt, I as pe } from "./open-period-DrEjmQxN.js";
import ae from "primevue/button";
import { M as wt, f as vt, b as P } from "./format-CmfKx6IO.js";
import { r as Y, a as $e, s as ye, n as St } from "./number-style-DNU4Je2S.js";
import { r as de, f as W, d as K, m as oe, a as ie, b as Mt, e as H } from "./frame-Bx8LibqI.js";
import { k as At } from "./kpi-C69Iw8Iw.js";
function Nn(e, t) {
  const n = V(null), a = D(e), s = D(t);
  nt([a, s], ([l, o]) => {
    l === null && o !== null && (n.value = o);
  }, { immediate: !0, flush: "sync" });
  const r = D(() => s.value !== null && n.value === s.value);
  return { inLegend: r, label: D(() => r.value ? null : a.value) };
}
function Dn(e, t = lt) {
  const n = at(null);
  let a = null, s = null, r = 0;
  const l = [];
  function o(u, c = "color") {
    const d = e.value?.querySelector(u);
    return d ? getComputedStyle(d)[c] : "";
  }
  function i() {
    r = 0;
    const u = {
      fontFamily: e.value ? getComputedStyle(e.value.getRootNode() instanceof ShadowRoot ? e.value.getRootNode().host : e.value).fontFamily : void 0,
      text: o(".dash-probe--text"),
      muted: o(".dash-probe--muted"),
      grid: o(".dash-probe--grid"),
      surface: o(".dash-probe--surface"),
      status: Object.fromEntries(ct.map((d) => [d, o(`.dash-probe--tone[data-tone="${d}"]`)])),
      badText: o(".dash-probe--status"),
      palette: t.map((d, f) => o(`.dash-probe--series-${f + 1}`)),
      fills: t.map((d, f) => o(`.dash-probe--series-${f + 1}`, "backgroundColor"))
    };
    if (!u.text || !u.muted || !u.grid)
      return;
    u.gridLine = ut(u.muted, u.surface, u.grid);
    const c = n.value;
    (!c || JSON.stringify(c) !== JSON.stringify(u)) && (n.value = u);
  }
  function m() {
    r === 0 && (r = requestAnimationFrame(i));
  }
  return Ce(() => {
    i(), l.push(ge("@theme", m), ge("@config", m)), s = window.matchMedia("(prefers-color-scheme: dark)"), s.addEventListener("change", m), a = new MutationObserver(m);
    const u = e.value?.getRootNode();
    if (u && a.observe(u, { attributes: !0, childList: !0, characterData: !0, subtree: !0 }), u instanceof ShadowRoot) {
      a.observe(u.host, { attributes: !0 });
      const c = u.host.getRootNode();
      c.addEventListener("dash-page-colors", m), l.push(() => c.removeEventListener("dash-page-colors", m));
    }
    a.observe(document.documentElement, { attributes: !0 });
  }), Ne(() => {
    l.forEach((u) => u()), a?.disconnect(), s?.removeEventListener("change", m), r !== 0 && cancelAnimationFrame(r);
  }), n;
}
const kt = 8, Fe = 2;
function _t(e, t = kt) {
  const n = e.map((l) => l.length < Fe ? [] : [...new Set(l)]), a = /* @__PURE__ */ new Map();
  n.forEach((l, o) => l.forEach((i) => a.set(i, [...a.get(i) ?? [], o])));
  const s = n.map(() => Array.from({ length: t }, () => 0)), r = /* @__PURE__ */ new Map();
  for (const [l, o] of a) {
    const i = (u) => Math.max(...o.map((c) => s[c]?.[u] ?? 0));
    let m = 0;
    for (let u = 1; u < t; u++)
      i(u) < i(m) && (m = u);
    r.set(l, m), o.forEach((u) => {
      const c = s[u];
      c[m] = (c[m] ?? 0) + 1;
    });
  }
  return n.map((l) => {
    const o = /* @__PURE__ */ new Map();
    for (const i of l)
      o.set(i, r.get(i));
    if (l.length <= t) {
      const i = /* @__PURE__ */ new Set(), m = new Set(o.values());
      for (const u of l) {
        let c = o.get(u);
        i.has(c) && (c = Array.from({ length: t }, (d, f) => f).find((d) => !m.has(d)), o.set(u, c), m.add(c)), i.add(c);
      }
    }
    return o;
  });
}
function we(e) {
  const t = [];
  let n = e;
  for (; n; ) {
    t.unshift(n);
    const a = n.getRootNode();
    n = "host" in a ? a.host : null;
  }
  return t;
}
function Et(e, t) {
  const n = we(e), a = we(t);
  for (let s = 0; s < Math.min(n.length, a.length); s++) {
    const r = n[s], l = a[s];
    if (r !== l)
      return r.compareDocumentPosition(l) & 4 ? -1 : 1;
  }
  return n.length - a.length;
}
const ve = Symbol.for("kickside.dashboards.name-colors");
function Lt() {
  const e = globalThis.document, t = e[ve] ?? { members: /* @__PURE__ */ new Set(), settling: !1 };
  return e[ve] = t, t;
}
const Tt = (e, t) => e.size === t.size && [...e].every(([n, a]) => t.get(n) === a), Ct = (e, t) => e.length === t.length && e.every((n, a) => n === t[a]), le = (e) => e.element()?.isConnected === !0;
function Se(e) {
  if (!e.settling) {
    e.settling = !0;
    try {
      for (let t = 0; t < 8; t++) {
        const n = [...e.members].filter((r) => r.names.length >= Fe && le(r));
        n.sort((r, l) => Et(r.element(), l.element()));
        const a = _t(n.map((r) => r.names)), s = [];
        for (const r of e.members) {
          const l = n.indexOf(r), o = l < 0 ? /* @__PURE__ */ new Map() : a[l];
          r.joined = le(r), Tt(r.slots, o) || (r.slots = o, s.push(r));
        }
        if (s.forEach((r) => r.notify()), s.length === 0)
          return;
      }
    } finally {
      e.settling = !1;
    }
  }
}
function $n(e, t) {
  const n = Lt(), a = { element: e, names: [], slots: /* @__PURE__ */ new Map(), joined: !1, notify: t };
  return n.members.add(a), {
    names(s) {
      Ct(a.names, s) && a.joined === le(a) || (a.names = [...s], Se(n));
    },
    slot: (s) => a.slots.get(s),
    leave() {
      n.members.delete(a), Se(n);
    }
  };
}
const Nt = ["onKeydown"], Dt = { class: "dash-chart-data__table" }, $t = { scope: "col" }, Ft = { scope: "row" }, Fn = /* @__PURE__ */ ue({
  __name: "chart-data-table",
  props: {
    chart: {},
    label: {},
    xLabel: {},
    selectFields: {}
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = D(() => mt(n.chart)), r = D(() => n.selectFields.length === 0 ? null : n.selectFields.every((c) => c === "series") ? "series" : n.selectFields.every((c) => c === "x") ? "x" : "cell"), l = D(() => n.chart.datasets.map((c) => {
      const d = c.exact.findIndex((x) => x !== null), f = n.chart.labels[d], h = c.exact[d];
      return f === void 0 || h === null || h === void 0 ? null : { x: q(n.chart, f), series: c.field ?? c.label, value: h };
    })), o = D(() => s.value.rows.map((c) => {
      const d = c.values.findIndex((x) => x !== null), f = n.chart.datasets[d], h = c.values[d];
      return !f || h === null || h === void 0 ? null : { x: q(n.chart, c.label), series: f.field ?? f.label, value: h };
    })), i = P(), m = (c) => c === null ? wt : vt(c, i);
    function u(c) {
      c.currentTarget.closest("figure")?.focus();
    }
    return (c, d) => (T(), $("div", {
      class: "dash-chart-data dash-sr-only",
      onKeydown: st(rt(u, ["stop", "prevent"]), ["esc"])
    }, [
      L("table", Dt, [
        L("caption", null, O(e.label), 1),
        L("thead", null, [
          L("tr", null, [
            L("th", $t, [
              L("span", null, O(e.xLabel), 1)
            ]),
            (T(!0), $(Z, null, ee(s.value.head, (f, h) => (T(), $("th", {
              key: h,
              scope: "col"
            }, [
              L("span", null, O(f), 1),
              r.value === "series" && l.value[h] ? (T(), te(G(ae), {
                key: 0,
                type: "button",
                class: "dash-chart-data__filter",
                size: "small",
                outlined: "",
                label: `Filter by ${f}`,
                onClick: (x) => a("select", l.value[h])
              }, null, 8, ["label", "onClick"])) : z("", !0)
            ]))), 128))
          ])
        ]),
        L("tbody", null, [
          (T(!0), $(Z, null, ee(s.value.rows, (f, h) => (T(), $("tr", { key: h }, [
            L("th", Ft, [
              L("span", null, O(f.label), 1),
              r.value === "x" && o.value[h] ? (T(), te(G(ae), {
                key: 0,
                type: "button",
                class: "dash-chart-data__filter",
                size: "small",
                outlined: "",
                label: `Filter by ${f.label}`,
                onClick: (x) => a("select", o.value[h])
              }, null, 8, ["label", "onClick"])) : z("", !0)
            ]),
            (T(!0), $(Z, null, ee(f.values, (x, g) => (T(), $("td", { key: g }, [
              L("span", null, O(m(x)), 1),
              r.value === "cell" && x !== null ? (T(), te(G(ae), {
                key: 0,
                type: "button",
                class: "dash-chart-data__filter",
                size: "small",
                outlined: "",
                label: `Filter by ${f.label}${e.chart.datasets.length > 1 ? `, ${e.chart.datasets[g].label}` : ""}`,
                onClick: (w) => a("select", { x: G(q)(e.chart, f.label), series: e.chart.datasets[g].field ?? e.chart.datasets[g].label, value: x })
              }, null, 8, ["label", "onClick"])) : z("", !0)
            ]))), 128))
          ]))), 128))
        ])
      ])
    ], 40, Nt));
  }
}), Rt = ["data-plot-wanted"], It = ["tabindex", "role", "aria-label"], Ot = {
  key: 0,
  class: "dash-chart__scroll-cue"
}, Rn = /* @__PURE__ */ ue({
  __name: "chart-viewport",
  props: {
    minimum: {},
    minimumHeight: {},
    wantedHeight: {},
    denseLabels: {},
    plotClass: {}
  },
  emits: ["measure"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = V(null), r = V(1 / 0), l = D(() => n.denseLabels === void 0 ? n.minimum ?? 0 : dt(n.denseLabels, r.value)), o = D(() => l.value > r.value);
    let i;
    return Ce(() => {
      !s.value || typeof ResizeObserver > "u" || (i = new ResizeObserver(([m]) => {
        m && (r.value = m.contentRect.width, a("measure", { width: m.contentRect.width, height: m.contentRect.height ?? 0 }));
      }), i.observe(s.value));
    }), Ne(() => i?.disconnect()), (m, u) => (T(), $("div", {
      class: "dash-chart__viewport-group",
      "data-plot-wanted": e.wantedHeight,
      style: xe(e.minimumHeight ? { "--dash-plot-minimum": `${e.minimumHeight}px` } : void 0)
    }, [
      L("div", {
        ref_key: "viewport",
        ref: s,
        class: be(["dash-chart__viewport", { "dash-chart__viewport--scrolls": o.value }]),
        tabindex: o.value ? 0 : void 0,
        role: o.value ? "region" : void 0,
        "aria-label": o.value ? "Scrollable chart" : void 0
      }, [
        L("div", {
          class: be(["dash-chart__plot", e.plotClass]),
          part: "plot",
          style: xe({ minWidth: `${l.value}px` })
        }, [
          ot(m.$slots, "default")
        ], 6)
      ], 10, It),
      o.value ? (T(), $("p", Ot, " Scroll horizontally to see the full chart ")) : z("", !0)
    ], 12, Rt));
  }
}), Wt = ["title"], Pt = { class: "dash-ring__caption" }, In = /* @__PURE__ */ ue({
  __name: "ring-total",
  props: {
    chart: {},
    options: {}
  },
  setup(e) {
    const t = e, n = D(() => ft(t.chart, t.options)), a = V(null);
    return ht(a, () => n.value?.text), (s, r) => n.value ? (T(), $("p", {
      key: 0,
      class: "dash-ring__centre dash-ring__total",
      part: "total",
      title: n.value.exact
    }, [
      L("strong", {
        ref_key: "value",
        ref: a,
        class: "dash-ring__percentage"
      }, O(n.value.text), 513),
      r[0] || (r[0] = it(O(" "), -1)),
      L("span", Pt, O(n.value.caption), 1)
    ], 8, Wt)) : z("", !0);
  }
}), se = 68, zt = 44, Me = 96, I = 15, N = 8, Ht = 3, Bt = 22, jt = 40, Gt = 20, Re = 45;
function Ut(e) {
  if (e.length === 0 || me(e) !== null)
    return !1;
  if (e.length < 2 || !e.every((a) => /^-?\d+(?:\.\d+)?$/.test(a)))
    return !0;
  const t = e.map(Number), n = t[1] - t[0];
  return n <= 0 || t.some((a, s) => s > 0 && Math.abs(a - t[s - 1] - n) > 1e-9);
}
function qt(e, t, n, a) {
  const s = [];
  for (const r of e.split(/\s+/)) {
    const l = s[s.length - 1];
    if (a(r) > t)
      return null;
    l !== void 0 && a(`${l} ${r}`) <= t ? s[s.length - 1] = `${l} ${r}` : s.push(r);
  }
  return s.length <= n ? s : null;
}
function Ae(e, t, n) {
  if (n(e) <= t)
    return e;
  const a = Array.from(e);
  for (; a.length > 1 && n(`${a.join("").trimEnd()}…`) > t; )
    a.pop();
  return `${a.join("").trimEnd()}…`;
}
function On(e, t) {
  const n = [...new Set(e)];
  if (!Ut(n))
    return null;
  const { measure: a } = t, s = n.length, r = n.map((g) => [g]);
  if (!Number.isFinite(t.width) || t.width <= 0)
    return { mode: "flat", lines: r, labelWidth: 1 / 0, extent: I + N, minWidth: 0, minHeight: 0 };
  const l = F(n.map(a)), o = (t.width - se) / s - N;
  if (l <= o)
    return { mode: "flat", lines: r, labelWidth: o, extent: I + N, minWidth: 0, minHeight: 0 };
  const i = n.map((g) => qt(g, o, Ht, a));
  if (i.every((g) => g !== null)) {
    const g = F(i.map((w) => w.length));
    return { mode: "wrap", lines: i, labelWidth: o, extent: g * I + N, minWidth: 0, minHeight: Me + g * I + N };
  }
  const m = s * Bt + zt, u = t.bars && s <= jt ? { wanted: m } : {};
  if (t.bars && t.height + 0.5 >= m) {
    const g = Math.ceil(Math.min(l, t.width * 0.4));
    return { mode: "bars", lines: n.map((w) => [Ae(w, g, a)]), labelWidth: g, extent: g + N, minWidth: 0, minHeight: m, ...u };
  }
  if (xt(n, P())) {
    const g = Math.max(1, o + N), w = Math.min(s, Math.ceil((l + N) / g));
    return { mode: "skip", every: w, lines: n.map((p, b) => [b % w === 0 ? p : ""]), labelWidth: w * g - N, extent: I + N, minWidth: 0, minHeight: 0, ...u };
  }
  const c = s * Gt + se, d = Math.SQRT1_2, f = Math.min(Math.max(t.height * 0.35, 60), 56 + (Math.max(t.width, c) - se) / s / 2), h = Math.ceil(Math.min(l, f / d - I)), x = Math.ceil((h + I) * d) + N;
  return {
    mode: "turn",
    labelWidth: h,
    extent: x,
    minHeight: Me + x,
    minWidth: c > t.width ? c : 0,
    lines: n.map((g) => [Ae(g, h, a)]),
    low: t.height - x < 150,
    ...u
  };
}
let re;
function Wn(e) {
  re === void 0 && (re = typeof document > "u" ? null : document.createElement("canvas").getContext?.("2d") ?? null);
  const t = re;
  return (n) => t?.measureText ? (t.font = `12px ${e || "sans-serif"}`, t.measureText(n).width) : Array.from(n).length * 7;
}
function Pn(e, t) {
  const n = e.scales;
  if (!t || !n)
    return e;
  const a = t.mode === "bars", s = t.mode === "turn" ? Re : 0, r = {
    ...n.x,
    type: "category",
    axis: a ? "y" : "x",
    position: a ? "left" : "bottom",
    offset: !0,
    labels: t.lines.map((o) => o.length === 1 ? o[0] : o),
    ticks: { ...n.x.ticks, autoSkip: !1, minRotation: s, maxRotation: s }
  }, l = { type: "category", display: !1, offset: !0 };
  return a ? { ...e, indexAxis: "y", scales: { y: l, x: { ...n.y, ticks: { ...n.y.ticks, maxRotation: 0 } }, names: r } } : { ...e, scales: { x: l, y: n.y, names: r } };
}
function zn(e, t) {
  const n = e.xAxis, a = e.yAxis, s = e.grid;
  if (!t || !n || !a || !s)
    return e;
  const r = Number.isFinite(t.labelWidth) ? { width: Math.floor(t.labelWidth) + (t.mode === "wrap" ? 0 : 4), overflow: t.mode === "wrap" ? "break" : "truncate", ellipsis: "…", lineHeight: I } : {}, { showMinLabel: l, showMaxLabel: o, ...i } = n.axisLabel ?? {}, m = {
    ...n,
    boundaryGap: !0,
    axisLabel: { ...i, ...r, interval: (t.every ?? 1) - 1, hideOverlap: !1, rotate: t.mode === "turn" ? Re : 0 }
  };
  if (t.mode !== "bars")
    return { ...e, xAxis: m, yAxis: t.low ? { ...a, splitNumber: 2 } : a, grid: { ...s, bottom: Math.max(s.bottom ?? 0, t.extent + (t.mode === "flat" || t.mode === "skip" ? 0 : 4)) } };
  const { width: u, overflow: c, ...d } = a.axisLabel ?? {};
  return {
    ...e,
    yAxis: { ...m, inverse: !0 },
    xAxis: { ...a, axisLabel: { ...d, hideOverlap: !0 } },
    grid: { ...s, left: t.extent + 8, right: 24, top: 8, bottom: 28 },
    series: e.series.map((f) => ({
      ...f,
      ...f.encode ? { encode: { ...f.encode, x: f.encode.y, y: f.encode.x } } : {},
      ...f.itemStyle ? { itemStyle: { ...f.itemStyle, borderRadius: [0, 4, 4, 0] } } : {},
      ...f.markLine ? { markLine: { ...f.markLine, data: f.markLine.data.map(({ xAxis: h, ...x }) => ({ ...x, yAxis: h })) } } : {}
    }))
  };
}
const Kt = 8, Vt = [1, 2, 2.5, 5, 10], Ie = 20;
function Oe({ min: e, max: t, step: n }) {
  return Array.from({ length: Math.round((t - e) / n) + 1 }, (a, s) => Number(((Math.round(e / n) + s) * n).toPrecision(12)));
}
function We(e, t, n) {
  const [a, s] = [e.maximumFractionDigits, Ie].map((r) => new Intl.NumberFormat(n, { ...e, minimumFractionDigits: 0, maximumFractionDigits: r }));
  return t.every((r) => a.format(r) === s.format(r));
}
function Pe(e, t, n, a) {
  const s = Y(n), { minimumFractionDigits: r, maximumFractionDigits: l, ...o } = $e(t, n) ?? {}, i = Oe(e);
  let m = 0;
  for (; m < Ie && !We({ ...o, maximumFractionDigits: m }, i, a); )
    m++;
  const u = s.decimals === null && m > 0 && o.style === "currency" && o.notation !== "compact", c = Math.max(m, s.decimals ?? 0, u ? 2 : 0), d = new Intl.NumberFormat(a, { ...o, minimumFractionDigits: u ? c : s.decimals ?? 0, maximumFractionDigits: c });
  return i.map((f) => d.format(f));
}
const Xt = {
  compact: { notation: "compact", maximumFractionDigits: 1 },
  percent: { style: "percent", maximumFractionDigits: 1 }
};
function ze(e, t = P()) {
  const n = Xt[e.axisLabel?.formatter?.$format ?? ""];
  return (a) => !n || We(n, Oe(a), t);
}
function He(e, t, n, a = () => !0) {
  const s = Math.min(0, e), r = Math.max(0, t), l = (r - s) / n;
  if (!Number.isFinite(l) || l <= 0)
    return null;
  const o = 10 ** Math.floor(Math.log10(l)), i = [1, 10, 100].flatMap((m) => Vt.map((u) => u * m * o)).filter((m) => m >= l * (1 - 1e-9)).map((m) => ({ min: Math.floor(s / m + 1e-9) * m || 0, max: Math.ceil(r / m - 1e-9) * m || 0, step: m }));
  return i.find(a) ?? i[0] ?? null;
}
function Jt(e, t) {
  let n = 0, a = 0;
  const s = t === "stacked_bar" || t === "stacked_area";
  for (const r of e.chart.labels.keys()) {
    const l = e.chart.datasets.map((i) => i.data[r] ?? 0), o = (i) => l.filter((m) => m * i > 0).reduce((m, u) => m + u, 0);
    n = Math.min(n, s ? o(-1) : J(l)), a = Math.max(a, s ? o(1) : F(l));
  }
  return [n, a];
}
const ke = 0.5;
function Hn(e, t, n, a, s) {
  const r = Y(a), l = ["xAxis", "yAxis"].find((v) => e[v]?.type === "value"), o = l && e[l], [i, m] = Jt(t, n), u = r.format === "percent", c = u ? m - i < ke / 100 : r.currency !== null || a.format === "number" || m - i < ke, d = o && c ? He(i, m, o.splitNumber ?? 4) : null;
  if (!l || !o || !d)
    return e;
  const f = Pe(d, t.chart.datasets.flatMap((v) => v.exact), { ...a, format: u || a.format === "number" ? a.format : "compact" }, s.locale), { formatter: h, width: x, overflow: g, ...w } = o.axisLabel ?? {}, p = l === "yAxis", b = e.grid;
  return {
    ...e,
    [l]: [
      { ...o, min: d.min, max: d.max, interval: d.step, axisLabel: { ...w, show: !1 } },
      {
        type: "category",
        position: p ? "left" : "bottom",
        boundaryGap: !1,
        silent: !0,
        data: f,
        axisPointer: { show: !1 },
        axisLine: { show: !1 },
        axisTick: { show: !1 },
        splitLine: { show: !1 },
        axisLabel: { ...w, hideOverlap: !0 }
      }
    ],
    ...p ? { grid: { ...b, left: Math.max(b?.left ?? 0, Math.ceil(F(f.map(s.measure))) + Kt + 4) } } : {}
  };
}
function fe(e, t, n = !1, a) {
  const s = e.flat().filter((r) => r !== null);
  return He(J(s, 0), F(s, 0), n ? Math.max(2, Math.min(8, Math.floor(t / 70))) : Math.max(2, Math.min(10, Math.ceil(t / 40))), a);
}
function Bn(e, t, n, a, s) {
  const r = Y(n), l = e.scales, o = e.indexAxis === "y" ? "x" : "y", i = l?.[o], m = i?.min !== void 0 && i.max !== void 0 && typeof i.ticks?.stepSize == "number" ? { min: i.min, max: i.max, step: i.ticks.stepSize } : null;
  if (!l || !i || !(m || i.ticks?.format || r.currency !== null && r.format !== "percent"))
    return e;
  const u = o === "x", c = u ? a.width : a.height, d = m ?? fe(t.datasets.map(({ data: w }) => w), Number.isFinite(c) && c > 0 ? c : 200, u);
  if (!d)
    return e;
  const f = Pe(d, t.datasets.flatMap((w) => w.exact), n, s), { format: h, stepSize: x, ...g } = i.ticks ?? {};
  return {
    ...e,
    scales: {
      ...l,
      [o]: { ...i, min: d.min, max: d.max, ticks: { ...i.ticks, display: !1, stepSize: d.step } },
      values: {
        type: "category",
        axis: o,
        position: u ? "bottom" : "left",
        offset: !1,
        labels: u ? f : f.reverse(),
        grid: { display: !1, drawTicks: !1 },
        border: { display: !1 },
        ticks: { ...g, autoSkip: !0, maxRotation: 0 }
      }
    }
  };
}
const U = 9, ce = 5, Yt = 3, Qt = 26;
function Zt({ left: e, middle: t }, { width: n, height: a }, s) {
  const [r, l] = [e - ce, e + n + ce];
  let o = 1 / 0;
  return s.forEach((i, m) => {
    if (!i)
      return;
    const u = s[m + 1] ?? i, [c, d] = i.x <= u.x ? [i, u] : [u, i];
    if (d.x < r || c.x > l)
      return;
    const f = (w) => d.x === c.x ? c.y : c.y + (d.y - c.y) * (Math.min(d.x, Math.max(c.x, w)) - c.x) / (d.x - c.x), h = d.x === c.x ? [c.y, d.y] : [f(r), f(l)], [x, g] = [Math.min(...h), Math.max(...h)];
    o = Math.min(o, Math.max(0, x - (t + a / 2), t - a / 2 - g));
  }), o;
}
function en(e, t, n) {
  return Zt(e, t, n) < ce;
}
function tn(e, t, n, a) {
  const s = t.height / 2, r = Math.max(0, Math.min(e.x - t.width / 2, n.width - t.width)), l = [{ left: r, middle: e.y - s - U + 1 }, { left: e.x - U - t.width, middle: e.y }, { left: e.x + U, middle: e.y }];
  for (let o = s + U - 1; o <= Qt; o += Yt)
    l.push({ left: r, middle: e.y - o }, { left: r, middle: e.y + o });
  return l.find((o) => o.left >= 0 && o.left + t.width <= n.width && o.middle - s >= 0 && o.middle + s <= n.height && !a.some((i) => en(o, t, i))) ?? null;
}
const nn = 14;
function an(e, { index: t, open: n, xs: a, values: s, scale: r, area: l, marks: o = [] }, i) {
  if (!(l.width > 0 && l.height > 0 && Number.isFinite(l.width)))
    return null;
  const m = (h) => (a[h] ?? 0) * l.width, u = (h) => (r.max - h) / (r.max - r.min) * l.height, c = n.flatMap((h) => {
    const x = s[h]?.[t];
    return typeof x == "number" ? [{ dataset: h, value: x, point: { x: m(t), y: u(x) } }] : [];
  }).sort((h, x) => h.point.y - x.point.y), d = s.map((h, x) => h.map((g, w) => g === null || w === t && n.includes(x) ? null : { x: m(w), y: u(g) })), f = Math.ceil(i(e)) + 2;
  for (const { dataset: h, value: x, point: g } of c) {
    const w = c.filter((b) => b.dataset !== h).map((b) => [{ x: b.point.x, y: b.point.y - 4 }, { x: b.point.x, y: b.point.y + 4 }]), p = tn(g, { width: f, height: nn }, l, [...d, ...w, ...o.map((b) => [{ x: b * l.width, y: 0 }, { x: b * l.width, y: l.height }])]);
    if (p)
      return { text: e, dataset: h, value: x, width: f, place: p, point: g };
  }
  return null;
}
function jn(e, { plan: t, labels: n, texts: a, measure: s }) {
  const r = F(a.map(s)) + 6, l = F(t?.lines.map(({ length: m }) => m) ?? [], 1), o = t?.mode === "turn" ? t.extent : l * 14.4 + 14, i = t ? 0 : s(n[n.length - 1] ?? "") / 2;
  return { width: e.width - r - i, height: e.height - 8 - o };
}
const _e = 200;
function Gn(e, t, n, a, s = "transparent") {
  const r = e.scales;
  if (!r?.y || !t || !n)
    return e;
  const { font: l, color: o } = r.x?.ticks ?? r.names?.ticks, { place: i, point: m, text: u } = t, c = i.left + t.width / 2 > a / 2, d = Math.round((c ? i.left + t.width : i.left) / a * _e);
  return {
    ...e,
    scales: {
      ...r,
      y: { ...r.y, min: n.min, max: n.max, ticks: { ...r.y.ticks, stepSize: n.step } },
      open: {
        type: "category",
        axis: "x",
        position: { y: t.value },
        offset: !1,
        labels: Array.from({ length: _e + 1 }, (f, h) => h === d ? u : ""),
        grid: { display: !1, drawTicks: !1 },
        border: { display: !1 },
        // The text is 12 px with a line height of 1.2, and Chart.js starts it below the axis.
        ticks: { font: l, color: o, autoSkip: !1, minRotation: 0, maxRotation: 0, align: c ? "end" : "start", padding: Math.round((i.middle - m.y - 7.2) * 10) / 10, showLabelBackdrop: !0, backdropColor: s, backdropPadding: 0 }
      }
    }
  };
}
const Be = /* @__PURE__ */ new Map([["urgent", 0], ["critical", 0], ["high", 1], ["medium", 2], ["normal", 2], ["low", 3]]), Ee = Be.size;
function he(e, t) {
  const { frame: n } = de(e), a = n ? W(n, t) : -1;
  if (!n || a < 0)
    return null;
  const s = n.rows.map((r) => r[a]);
  return { frame: n, names: K(s, t).names, empty: s.map((r) => r == null || r === "") };
}
function je({ names: e, empty: t }) {
  const n = e.map((a, s) => t[s] ? Ee : Be.get(a.trim().toLowerCase()) ?? -1);
  return n.includes(-1) || n.every((a) => a === Ee) ? null : n;
}
function Ge(e, t, n) {
  const a = t.rows.map((s, r) => r).sort((s, r) => (n[s] ?? 0) - (n[r] ?? 0));
  return { ...e, rows: a.map((s) => t.rows[s]) };
}
function sn(e, t) {
  const n = he(e, t), a = n && je(n);
  return a ? Ge(e, n.frame, a) : e;
}
function rn(e, t, n, a) {
  const s = Array.isArray(n) ? n.map(String) : [];
  if (s.length === 0)
    return a ? sn(e, t) : e;
  const r = he(e, t);
  return r ? Ge(e, r.frame, r.names.map((l) => s.includes(l) ? s.indexOf(l) : s.length)) : e;
}
const on = ["bad", "warning", "routine", "neutral"];
function Un(e, t, n) {
  const a = n && typeof n == "object" ? n : {}, s = he(e, t), r = s && je(s);
  if (!r)
    return a;
  const l = Object.fromEntries(s.names.map((o, i) => [o, on[r[i] ?? 0] ?? "neutral"]));
  return { ...l, ...Object.fromEntries(Object.entries(a).map(([o, i]) => [o, i === "info" && l[o] === "routine" ? "routine" : i])) };
}
const Ue = 48, Le = "time:{MMM} {yyyy}", ln = 52, cn = ["line", "area", "bar", "stacked_bar", "doughnut", "stacked_area", "ring"], qn = ["#2563EB", "#0D9488", "#7C3AED", "#DB2777", "#0891B2", "#65A30D", "#9333EA", "#D55E00"];
function qe(e) {
  const t = e.kind;
  return t == null || t === "" ? { kind: "bar", error: null } : typeof t == "string" && cn.includes(t) ? { kind: t, error: null } : { kind: "bar", error: { code: "invalid_options", field: "kind", message: `The chart kind "${String(t)}" is not supported.` } };
}
const un = /* @__PURE__ */ new Set(["bar", "stacked_bar", "doughnut"]);
function mn(e, t, n = {}) {
  const a = rn(e, t.x, n.order, un.has(qe(n).kind));
  if (n.missing !== void 0 && !["gap", "zero", "observed"].includes(String(n.missing)))
    return { data: null, error: { code: "invalid_options", field: "missing", message: "Use gap, zero or observed for missing cells." } };
  if (n.grain !== void 0 && !["day", "week", "month"].includes(String(n.grain)))
    return { data: null, error: { code: "invalid_options", field: "grain", message: "Use day, week or month for the sampling grain." } };
  const s = ["doughnut", "ring"].includes(String(n.kind)) ? "gap" : n.missing === "zero" ? "zero" : n.missing === "observed" ? "observed" : "gap", r = n.grain === "week" || n.grain === "month" ? n.grain : "day", l = bt(a, t, e);
  if (!l.chart)
    return { data: null, error: l.error };
  const { frame: o } = de(a);
  if (!o)
    return { data: null, error: l.error };
  const i = W(o, t.x), m = o.fields[i]?.type, u = m === "date" ? "date" : m === "time" || m === "datetime" ? "datetime" : null, c = u !== null;
  if (c && o.rows.some((p) => p[i] === null || p[i] === void 0 || p[i] === ""))
    return { data: null, error: oe("A time axis requires a date or time coordinate in every row.", t.x) };
  let d = l.chart, f, h, x, g;
  if (t.series === null) {
    f = o.fields.map((y) => y.name), x = i, g = t.y.map((y) => W(o, y));
    const p = gt(t.y), { names: b, blank: v, unnamed: S } = K(o.rows.map((y) => y[i]), t.x);
    d = {
      labels: b,
      ...v === void 0 ? {} : { blank: v },
      ...S ? { unnamed: S } : {},
      datasets: t.y.map((y, M) => {
        const _ = o.rows.map((C) => H(C[g[M] ?? 0]));
        return {
          key: JSON.stringify([null, y]),
          label: p[M] ?? y,
          ...p[M] === y ? {} : { field: y },
          ...o.fields[g[M] ?? 0]?.additive === !1 ? { additive: !1 } : {},
          data: _,
          exact: o.rows.map((C) => ie(C[g[M] ?? 0]))
        };
      })
    }, h = o.rows.map((y, M) => y.map((_, C) => C === i ? b[M] : g.includes(C) ? H(_) : _));
  } else {
    if (s === "zero") {
      const b = /* @__PURE__ */ new Map(), v = W(o, t.series), S = K(o.rows.map((y) => y[i]), t.x).names;
      K(o.rows.map((y) => y[v]), t.series).names.forEach((y, M) => {
        const _ = b.get(y) ?? /* @__PURE__ */ new Set();
        _.add(S[M] ?? ""), b.set(y, _);
      }), d.datasets.forEach((y) => {
        d.labels.forEach((M, _) => {
          b.get(y.category ?? "")?.has(M) || (y.data[_] = 0, y.exact[_] = 0);
        });
      });
    }
    const p = /* @__PURE__ */ new Set([t.x]);
    f = [t.x, ...d.datasets.map((b, v) => {
      let S = b.label;
      for (; p.has(S); )
        S = `${S}_${v}`;
      return p.add(S), S;
    })], x = 0, g = d.datasets.map((b, v) => v + 1), h = d.labels.map((b, v) => [b, ...d.datasets.map((S) => S.data[v] ?? null)]);
  }
  const w = { chart: d, dataset: { dimensions: f, source: h, sourceHeader: !1 }, xDimension: x, yDimensions: g, timeAxis: c, timeFormat: u, missing: s, grain: r };
  if (s === "zero") {
    const p = Ke(w, !0);
    w.dataset.source = p.map((b) => b.row), w.chart = {
      ...d.blank === void 0 ? {} : { blank: d.blank },
      ...d.unnamed ? { unnamed: d.unnamed } : {},
      labels: p.map(({ row: b }) => String(b[x])),
      datasets: d.datasets.map((b, v) => ({
        key: b.key,
        ...b.category === void 0 ? {} : { category: b.category },
        ...b.field === void 0 ? {} : { field: b.field },
        label: b.label,
        data: p.map(({ row: S }) => H(S[g[v] ?? 1])),
        exact: p.map(({ index: S }) => S < 0 ? 0 : b.exact[S] ?? null)
      }))
    };
  }
  if (u === null && me(w.chart.labels) === "clock") {
    const p = pt(w.chart.labels, P());
    w.dataset.source = w.dataset.source.map((b, v) => b.map((S, y) => y === x ? p[v] : S));
  }
  return { data: w, error: null };
}
function B(e, t) {
  return ["line", "area", "stacked_area"].includes(t) ? Ke(e, !1) : e.dataset.source.map((n, a) => ({ row: n, index: a }));
}
function Ke(e, t) {
  const n = e.dataset.source.map((m, u) => ({ row: m, index: u }));
  if (e.missing === "observed" || e.timeFormat !== "date" || !n.length)
    return n;
  const a = (m) => Date.parse(String(m[e.xDimension]));
  if (n.some(({ row: m }) => !Number.isFinite(a(m))))
    return n;
  const s = [...n].sort((m, u) => a(m.row) - a(u.row)), r = (m, u) => {
    if (e.grain !== "month")
      return m + u * (e.grain === "week" ? 7 : 1) * 864e5;
    const c = new Date(m), d = c.getUTCDate();
    c.setUTCDate(1), c.setUTCMonth(c.getUTCMonth() + u);
    const f = new Date(c);
    return f.setUTCMonth(f.getUTCMonth() + 1), f.setUTCDate(0), c.setUTCDate(Math.min(d, f.getUTCDate())), c.getTime();
  }, l = s.map((m, u) => {
    const c = s[u - 1], d = [];
    if (c) {
      const f = a(c.row);
      for (let h = 1; d.length <= 1e3; h++) {
        const x = r(f, h), g = a(m.row);
        if (e.grain === "month" ? new Date(x).toISOString().slice(0, 7) >= new Date(g).toISOString().slice(0, 7) : x >= g)
          break;
        d.push(x);
      }
    }
    return d;
  }), o = l.reduce((m, u) => m + u.length, 0) <= 1e3;
  if (t && !o)
    return n;
  const i = [];
  for (const [m, u] of s.entries()) {
    for (const c of (o ? l[m] : l[m]?.slice(0, 1)) ?? []) {
      const d = e.dataset.dimensions.map(() => null);
      if (t)
        for (const f of e.yDimensions)
          d[f] = 0;
      d[e.xDimension] = new Date(c).toISOString().slice(0, 10), i.push({ row: d, index: -1 });
    }
    i.push(u);
  }
  return i;
}
function Ve(e) {
  return e.timeFormat === "date" ? e.grain === "month" || pe(e.chart.labels) : e.timeFormat === null && pe(e.chart.labels);
}
function dn(e) {
  if (!e.timeAxis || !e.chart.labels.length)
    return null;
  let t = 1 / 0, n = -1 / 0;
  for (const o of e.chart.labels) {
    const i = new Date(e.timeFormat === "date" ? `${o}T00:00:00` : o).getTime();
    if (!Number.isFinite(i))
      return null;
    t = Math.min(t, i), n = Math.max(n, i);
  }
  const a = new Intl.DateTimeFormat(P(), { year: "numeric", month: "short", ...Ve(e) ? {} : { day: "numeric" } }), s = e.grain === "week" ? "Week of " : "", r = `${s}${a.format(t)}`, l = `${s}${a.format(n)}`;
  return r === l ? r : `${r} – ${l}`;
}
function Kn(e, t) {
  if (!t)
    return e;
  const n = { text: t.text, muted: t.muted, border: t.grid, surface: t.surface }, a = (o) => {
    if (Array.isArray(o))
      return o.map(a);
    if (o && typeof o == "object") {
      const i = o;
      return typeof i.$themeColor == "string" && i.$themeColor in n ? n[i.$themeColor] : Object.fromEntries(Object.entries(i).map(([m, u]) => [m, a(u)]));
    }
    return o;
  }, s = a(e), r = t.fontFamily ? { fontFamily: t.fontFamily } : {}, l = {
    axisLabel: { color: t.muted, ...r },
    nameTextStyle: { color: t.muted, ...r },
    axisLine: { lineStyle: { color: t.grid } },
    axisTick: { lineStyle: { color: t.grid } },
    splitLine: { lineStyle: { color: t.gridLine ?? t.grid } }
  };
  for (const o of ["xAxis", "yAxis"]) {
    if (!s[o])
      continue;
    const i = s[o];
    s[o] = {
      ...i,
      ...Object.fromEntries(Object.entries(l).map(([m, u]) => [m, {
        ...i[m],
        ...u
      }]))
    };
  }
  return {
    ...s,
    textStyle: { color: t.text, ...r },
    title: { ...s.title, textStyle: { color: t.text, ...r }, subtextStyle: { fontSize: 12, color: t.muted, ...r } },
    legend: { ...s.legend, textStyle: { color: t.text, ...r }, inactiveColor: t.muted },
    tooltip: { ...s.tooltip, backgroundColor: t.surface, borderColor: t.grid, textStyle: { color: t.text, ...r } }
  };
}
function Vn(e, t, n = /* @__PURE__ */ new Set(), a = {}) {
  const s = t === "doughnut", r = t === "line" || t === "area" || t === "stacked_area", l = new Map(e.chart.datasets.map((y, M) => [y.label, { dataset: y, i: M }]));
  for (const y of l.keys())
    n.add(y);
  const o = [...n], i = e.timeFormat === "date" && e.grain === "week", m = !s && Ve(e), u = Y(a), c = u.format === "percent" ? "percent" : a.format === "number" ? "number" : "compact", d = $e(e.chart.datasets.flatMap((y) => y.exact), { decimals: a.decimals })?.maximumFractionDigits, f = u.format === "percent" ? "percent" : d === void 0 ? "number" : `number:${d}`, h = e.timeFormat === null ? me(e.chart.labels) : null, x = m ? { formatter: { $format: Le } } : h === "day" ? { formatter: { $format: "date" } } : e.timeFormat ? { formatter: { $format: i ? "time:Week of {MMM} {d}, {yyyy}" : e.timeFormat } } : null, g = m ? Le : i ? `time:Week of
{MMM} {d}` : e.timeFormat === "date" || h === "day" ? "time:{MMM} {d}" : `time:{MMM} {d}
{HH}:{mm}`, w = B(e, t), p = dn(e), b = h === "clock", v = (y) => b ? e.dataset.source[e.chart.labels.indexOf(String(y))]?.[e.xDimension] ?? y : y, S = o.map((y, M) => {
    const _ = l.get(y);
    if (!_)
      return { name: y, type: s ? "pie" : r ? "line" : "bar", data: [] };
    const { dataset: C, i: A } = _, k = e.yDimensions[A] ?? 1, R = { name: C.label, datasetIndex: 0 }, j = C.data.filter((E) => E !== null).length < 60, Q = (E) => typeof w[E]?.row[k] == "number", et = (E) => Q(E) && !Q(E - 1) && !Q(E + 1);
    if (s) {
      const E = 50 / o.length;
      return {
        ...R,
        type: "pie",
        // One ring is slim, with room for the total in its middle. Several rings share the plot.
        ...o.length === 1 ? { radius: ["66%", "92%"], center: ["50%", "50%"] } : { radius: [`${25 + M * E}%`, `${25 + (M + 1) * E - 2}%`], center: ["50%", "45%"] },
        itemStyle: { borderColor: { $themeColor: "surface" }, borderWidth: 2 },
        encode: { itemName: e.xDimension, value: k, tooltip: [k] },
        // Each measure is a ring; the element supplies the slice palette.
        colorBy: "data",
        label: { show: !1 },
        labelLine: { show: !1 },
        emphasis: { focus: "self" }
      };
    }
    return {
      ...R,
      type: r ? "line" : "bar",
      ...A === 0 && Array.isArray(a.annotations) && a.annotations.length ? {
        markLine: {
          silent: !0,
          symbol: ["none", "none"],
          lineStyle: { type: "dashed", width: 1, color: { $themeColor: "muted" } },
          label: { show: !0, position: "insideEndTop", formatter: "{b}", color: { $themeColor: "text" } },
          data: a.annotations.map((E) => ({ xAxis: v(E.x), name: E.label }))
        }
      } : {},
      encode: { x: e.xDimension, y: k, itemName: e.xDimension, tooltip: [k] },
      ...r ? {} : { itemStyle: { borderRadius: [4, 4, 0, 0] } },
      ...r ? {
        connectNulls: !1,
        showSymbol: !0,
        showAllSymbol: !0,
        symbol: "circle",
        symbolSize: 6,
        // JSON cannot carry a size callback. Dense series use per-reading sizes for isolated points.
        ...j ? {} : { data: w.map(({ row: E }, tt) => ({ value: E, symbolSize: et(tt) ? 6 : 0 })) },
        lineStyle: { width: 2, ...(t === "line" || t === "area") && a.glow === !0 ? { shadowBlur: 12, shadowColor: { $seriesColor: { alpha: 0.6 } } } : {} },
        emphasis: { focus: "series", scale: !0 },
        ...t === "area" ? { areaStyle: e.chart.datasets.length === 1 && a.glow === !0 ? { color: { $seriesGradient: { from: 0.35, to: 0 } } } : { opacity: 0.28 } } : {},
        ...t === "stacked_area" ? { smooth: !0, smoothMonotone: "x", stack: "total", areaStyle: { opacity: 0.35 } } : {}
      } : {
        emphasis: { focus: "series" },
        ...e.timeAxis ? { barMinWidth: 4, barMaxWidth: 28 } : { barMaxWidth: Ue },
        ...t === "stacked_bar" ? { stack: "total" } : {}
      }
    };
  });
  return {
    animation: !1,
    dataset: { ...e.dataset, source: w.map((y) => y.row) },
    legend: {
      show: s || t === "stacked_bar" || t === "stacked_area" || o.length > 1,
      bottom: 0,
      type: "plain",
      icon: "circle",
      ...s ? {} : { data: o, selected: Object.fromEntries(o.map((y) => [y, l.has(y)])) }
    },
    ...p ? { title: { subtext: p, left: 0, top: 0, padding: 0, subtextStyle: { fontSize: 12 } } } : {},
    tooltip: {
      trigger: s ? "item" : "axis",
      valueFormatter: { $format: f },
      ...!s && x ? { axisPointer: { label: x } } : {}
    },
    ...s ? {} : {
      // The date range stands above the plot. The legend is outside, so only the labels stand below it.
      grid: { left: 56, right: 12, top: p ? 36 : 12, bottom: b || x && g.includes(`
`) ? 44 : 28, containLabel: !1 },
      xAxis: {
        type: e.timeAxis && !i ? "time" : "category",
        ...e.timeAxis && !i ? { splitNumber: 5, ...e.timeFormat === "date" ? { minInterval: m ? 28 * 864e5 : 864e5 } : {} } : {},
        boundaryGap: e.timeAxis ? [0, 0] : !r,
        splitLine: { show: !1 },
        axisLabel: {
          rotate: 0,
          hideOverlap: !0,
          showMinLabel: !0,
          showMaxLabel: !0,
          ...x ? { formatter: { $format: g } } : {},
          ...b ? { width: ln, overflow: "break" } : {}
        },
        ...x ? { axisPointer: { label: x } } : {}
      },
      yAxis: { type: "value", axisLabel: { width: 44, overflow: "truncate", formatter: { $format: c } }, splitLine: { show: !0 }, axisLine: { show: !1 }, axisTick: { show: !1 } }
    },
    series: S
  };
}
const Xn = /* @__PURE__ */ new Set(["bar", "line", "area"]);
function Jn(e, t) {
  return t.size === 0 ? e : { ...e, series: e.series.map((n) => {
    const a = t.get(String(n.name));
    if (n.type === "line") {
      const s = { ...n.lineStyle, width: a ? ne.earlier : ne.present, ...a ? { type: ne.dash } : {} };
      return { ...n, lineStyle: s, ...a ? { z: 1, symbolSize: 4, ...n.areaStyle ? { areaStyle: { opacity: 0 } } : {} } : {} };
    }
    return a?.outline ? { ...n, itemStyle: { ...n.itemStyle, borderColor: a.outline, borderWidth: 1 } } : n;
  }) };
}
function Yn(e, t, n) {
  const a = t.map(n), s = e.dataset?.source ?? [];
  return a.some((r) => r !== void 0) ? { ...e, series: e.series.map((r) => r.type !== "bar" ? r : { ...r, data: s.map((l, o) => ({ value: l, ...a[o] === void 0 ? {} : { itemStyle: { color: a[o] } } })) }) } : e;
}
const fn = (e, t) => t !== void 0 && e >= t.size;
function Xe(e, t, n) {
  if (!n || !(t === "line" || t === "area"))
    return !1;
  const a = B(e, t);
  return a.length - 1 === a.findIndex(({ index: s }) => s === n.index) || e.chart.datasets.some(({ key: s, data: r }) => !n.keys.has(s) && r.length - 1 > n.index && r[r.length - 1] !== null);
}
function Qn(e, t, n, a, s, r) {
  const l = B(t, n), o = l.findIndex(({ index: c }) => c === a?.index), i = n === "line" || n === "area";
  if (!a || o < 0 || !(i ? Xe(t, n, a) : n === "bar" || n === "stacked_bar"))
    return e;
  const m = [], u = e.series.map((c) => {
    const d = t.chart.datasets.findIndex((p) => p.label === c.name), f = s(String(c.name));
    if (!a.keys.has(t.chart.datasets[d]?.key ?? "") || f === void 0)
      return c;
    const h = Array.isArray(c.data) ? c.data : l.map(({ row: p }) => ({ value: p }));
    if (!i)
      return { ...c, data: h.map((p, b) => b === o ? { ...p, itemStyle: { color: yt(f, r), borderColor: f, borderWidth: 1.5 } } : p) };
    const { areaStyle: x, markLine: g, ...w } = c;
    return m.push({ ...w, data: [l[o]?.row], symbolSize: 8, z: 6, itemStyle: { color: r, borderColor: f, borderWidth: 2 } }), { ...c, data: h.slice(0, o) };
  });
  return { ...e, series: [...u, ...m] };
}
function Zn(e, t, n, a, s, r, l) {
  const o = e.grid;
  if (!a || !o || !Xe(t, n, a))
    return null;
  const i = B(t, n), m = t.chart.datasets.map((A, k) => i.map(({ row: R }) => {
    const j = R[t.yDimensions[k] ?? 1];
    return typeof j == "number" ? j : null;
  })), u = { width: s.width - o.left - o.right, height: s.height - o.top - o.bottom }, [c, ...d] = [e.yAxis].flat(), f = c ? c.min === void 0 || c.max === void 0 ? fe(m, u.height, !1, ze(c)) : { min: c.min, max: c.max, step: c.interval } : null;
  if (!c || !f)
    return null;
  const h = e.xAxis, x = i.map(({ row: A }) => Date.parse(String(A[t.xDimension]))), [g, w] = [J(x), F(x)], p = i.map((A, k) => h.type === "time" ? ((x[k] ?? g) - g) / (w - g || 1) : h.boundaryGap ? (k + 0.5) / i.length : k / Math.max(1, i.length - 1)), b = e.series.flatMap(({ markLine: A }) => (A?.data ?? []).map((k) => p[i.findIndex(({ row: R }) => R[t.xDimension] === k.xAxis)] ?? -1)), v = an(a.text, {
    index: i.findIndex(({ index: A }) => A === a.index),
    xs: p,
    values: m,
    scale: f,
    area: u,
    marks: b,
    open: t.chart.datasets.flatMap(({ key: A }, k) => a.keys.has(A) ? [k] : [])
  }, l), S = e.series, y = S.map((A) => A.name).lastIndexOf(t.chart.datasets[v?.dataset ?? -1]?.label);
  if (!v || y < 0)
    return null;
  const { place: M, point: _, width: C } = v;
  return {
    ...e,
    yAxis: d.length ? e.yAxis : { ...c, min: f.min, max: f.max, interval: f.step },
    series: S.map((A, k) => k !== y ? A : {
      ...A,
      label: {
        show: !0,
        formatter: v.text,
        position: "inside",
        align: "center",
        verticalAlign: "middle",
        color: r,
        fontSize: 12,
        fontWeight: "normal",
        offset: [M.left + C / 2 - _.x, M.middle - _.y].map((R) => Math.round(R * 10) / 10)
      }
    })
  };
}
function ea(e, t, n = "bar", a, s = null) {
  const r = fn(t.datasetIndex, a), l = r && s ? s.index : B(e, n)[t.dataIndex]?.index ?? t.dataIndex;
  if (l === -1)
    return null;
  const o = r ? t.datasetLabel : a ? [...a][t.datasetIndex] : void 0, i = a ? e.chart.datasets.find((u) => u.label === o) : e.chart.datasets[t.datasetIndex], m = e.chart.labels[l];
  return {
    x: q(e.chart, m ?? t.label),
    series: i?.field ?? i?.label ?? t.datasetLabel,
    value: i ? i.exact[l] : t.value
  };
}
function ta(e, t) {
  const n = qe(t.options);
  if (n.error)
    return n.error;
  const a = t.options.annotations;
  if (a !== void 0 && (!Array.isArray(a) || a.length > 32 || a.some((r) => !r || typeof r != "object" || !["string", "number"].includes(typeof r.x) || (typeof r.x == "number" ? !Number.isFinite(r.x) : !r.x.trim()) || typeof r.label != "string" || !r.label.trim() || r.label.length > 80) || a.length > 0 && ["ring", "doughnut"].includes(n.kind)))
    return { code: "invalid_options", field: "annotations", message: "Use up to 32 Cartesian annotations with x and a label of 1 to 80 characters." };
  const s = n.kind === "ring" ? hn(e, t.fields) : mn(e, De(t.fields), t.options);
  return !s.error && Array.isArray(a) && s.data && "timeAxis" in s.data && s.data.timeAxis && a.some((r) => !Number.isFinite(typeof r.x == "number" ? r.x : Date.parse(r.x))) ? { code: "invalid_options", field: "annotations", message: "Time annotations require a valid date, timestamp or millisecond coordinate." } : s.error;
}
function hn(e, t, n = {}) {
  const a = de(e);
  if (!a.frame)
    return { data: null, error: a.error };
  const { frame: s } = a, r = ["value", "total"].map((b) => {
    const v = t[b], S = Array.isArray(v) && v.length === 1 ? v[0] : v;
    return typeof S == "string" ? S : b;
  }), l = r.map((b) => W(s, b));
  for (const [b, v] of l.entries())
    if (v < 0 || !["number", "decimal"].includes(s.fields[v]?.type ?? ""))
      return { data: null, error: oe("A ring requires numeric value and total fields.", r[b]) };
  const o = s.rows[0] ?? [], i = ie(o[l[0] ?? -1]), m = ie(o[l[1] ?? -1]), u = H(i), c = H(m);
  if (s.rows.length !== 1 || i === null || m === null || u === null || c === null || c <= 0 || u < 0 || u > c)
    return { data: null, error: oe("A ring requires one row with total > 0 and value between 0 and total.") };
  const d = P(), f = ye(i, n, d), h = ye(m, n, d), x = new Intl.NumberFormat(d, { style: "percent", maximumFractionDigits: 0 }), g = Math.round(u / c * 100), w = De(t).x, p = t.x === void 0 ? null : Mt(o[W(s, w)]);
  return { data: {
    ...p !== null ? { category: p } : {},
    value: u,
    total: c,
    valueText: f.text,
    totalText: h.text,
    valueExact: f.exact ?? f.text,
    totalExact: h.exact ?? h.text,
    // Rounding must not claim a full or empty ring that the track contradicts.
    percentage: g === 100 && u < c ? `>${x.format(0.99)}` : g === 0 && u > 0 ? `<${x.format(0.01)}` : x.format(u / c)
  }, error: null };
}
function na(e, t, n) {
  return {
    animation: !1,
    legend: { show: !1 },
    tooltip: { trigger: "item", valueFormatter: { $format: "number" } },
    series: [{
      type: "pie",
      radius: ["72%", "90%"],
      center: ["50%", "50%"],
      colorBy: "series",
      label: { show: !1 },
      labelLine: { show: !1 },
      data: [
        { name: t, value: e.value, itemStyle: { color: n ?? { $seriesColor: {} } } },
        {
          value: e.total - e.value,
          silent: !0,
          tooltip: { show: !1 },
          emphasis: { disabled: !0 },
          itemStyle: { color: { $themeColor: "border" } }
        }
      ]
    }]
  };
}
const xn = 12, Je = 6, bn = 4;
function gn(e, t, n = "up", a = {}) {
  if (e === null)
    return null;
  if (t === null || Number(t) === 0)
    return Number(e) === 0 ? null : { text: "new", bad: !1 };
  const s = At(e, t, n, a);
  return s ? { text: `${{ up: "↑", down: "↓", flat: "→" }[s.direction]} ${s.amount}`, bad: s.tone === "bad" } : null;
}
function aa(e, t, n, a) {
  const s = e.datasets.find(({ key: l }) => t.has(l)), r = e.datasets.find(({ key: l }) => l === t.get(s?.key ?? ""));
  return n.show_change === !1 || e.datasets.length !== 2 || !s || !r || e.labels.length > xn && n.show_change !== !0 ? null : e.labels.map((l, o) => {
    const i = o === a?.index || e.unnamed?.includes(l) ? null : gn(r.exact[o] ?? null, s.exact[o] ?? null, n.good_direction ?? "up", n);
    return i && { ...i, value: Math.max(0, r.data[o] ?? 0, s.data[o] ?? 0) };
  });
}
function Ye(e, t, n) {
  const a = e.datasets.map(({ data: s }) => s);
  return fe(a, t, !0, n) ?? (a.flat().includes(0) ? { min: 0, max: 1, step: 1 } : null);
}
function Qe(e, t, n, a) {
  const s = (l) => (l - t.min) / (t.max - t.min), r = J(e.map((l) => l ? (n - Je - a(l.text) - bn) / Math.max(0.01, s(l.value)) : n), n);
  return { share: s, right: Math.max(0, Math.ceil(n - r)) };
}
const Te = 200;
function pn(e, t, n, a, s, r, l) {
  const o = e.scales, i = a > s && Number.isFinite(a) ? Ye(t, a - s) : null;
  if (!n || !o?.x || !i)
    return e;
  const { share: m, right: u } = Qe(n, i, a - s, l), c = o.x.ticks, d = n.flatMap((f, h) => f ? [[`change${h}`, {
    type: "category",
    axis: "x",
    position: { y: h },
    offset: !1,
    // Two hard spaces keep the text away from its bar. Chart.js has no such setting for one label.
    labels: Array.from({ length: Te + 1 }, (x, g) => g === Math.round(m(f.value) * Te) ? `  ${f.text}` : ""),
    grid: { display: !1, drawTicks: !1 },
    border: { display: !1 },
    ticks: { font: c.font, color: f.bad ? r.bad : r.quiet, autoSkip: !1, minRotation: 0, maxRotation: 0, align: "start", padding: -7.2, showLabelBackdrop: !0, backdropColor: r.surface, backdropPadding: 0 }
  }]] : []);
  return {
    ...e,
    layout: { padding: { right: u } },
    scales: { ...o, x: { ...o.x, min: i.min, max: i.max, ticks: { ...c, stepSize: i.step } }, ...Object.fromEntries(d) }
  };
}
function yn(e, t, n, { width: a, height: s }, r, l) {
  const o = e.grid, [i, ...m] = [e.xAxis].flat();
  if (!n || !o || !i || !(a > o.left) || !Number.isFinite(a))
    return e;
  const u = i.min === void 0 || i.max === void 0 ? Ye(t, a - o.left, ze(i)) : { min: i.min, max: i.max };
  if (!u)
    return e;
  const { right: c } = Qe(n, u, a - o.left, l), d = t.datasets.length < 2 ? 0 : Math.round(Math.min(Ue, (s - o.top - o.bottom) / t.labels.length * 0.4) / 2), f = e.dataset?.source ?? [];
  return {
    ...e,
    grid: { ...o, right: Math.max(o.right, c) },
    xAxis: m.length ? e.xAxis : { ...i, min: u.min, max: u.max, interval: u.step },
    series: e.series.map((h) => {
      const x = t.datasets.findIndex(({ label: p }) => p === h.name), g = Array.isArray(h.data) ? h.data : f.map((p) => ({ value: p })), w = (p) => t.datasets.every(({ data: b }, v) => v === x || (t.datasets[x]?.data[p] ?? -1 / 0) > (b[p] ?? -1 / 0) || v > x && t.datasets[x]?.data[p] === b[p]);
      return x < 0 ? h : {
        ...h,
        data: g.map((p, b) => {
          const v = n[b];
          return v && w(b) ? { ...p, label: { show: !0, formatter: v.text, position: "right", distance: Je, offset: [0, x === 0 ? d : -d], backgroundColor: r.surface, color: v.bad ? r.bad : r.quiet, fontSize: 12, fontWeight: "normal" } } : p;
        })
      };
    })
  };
}
const wn = 12, X = 4, Ze = 14.4, vn = 24, Sn = 0.4;
function sa(e, t, { width: n, left: a, lying: s, measure: r, locale: l }) {
  const [o, ...i] = e.datasets;
  if (t.show_values === !1 || !o || i.length > 0 || e.labels.length > wn && t.show_values !== !0)
    return null;
  const m = St(o.exact.filter((f) => f !== null), t, l), u = o.exact.map((f, h) => f === null ? null : { text: m(f).text, bad: !1, value: Math.max(0, o.data[h] ?? 0) }), c = F(u.map((f) => f ? r(f.text) : 0), 0), d = n - (s ? a : Math.max(a, c + vn));
  return d > 0 && Number.isFinite(d) && c <= (s ? d * Sn : d / e.labels.length - X) ? u : null;
}
function ra(e, t, n, a, s) {
  const r = e.scales;
  if (!n || !r)
    return e;
  if (a.lying)
    return pn(e, t, n, a.width, a.left, s, a.measure);
  const l = n.flatMap((o, i) => o ? [[`value${i}`, {
    type: "category",
    axis: "x",
    position: { y: o.value },
    offset: !0,
    labels: t.labels.map((m, u) => u === i ? o.text : ""),
    grid: { display: !1, drawTicks: !1 },
    border: { display: !1 },
    ticks: { font: (r.x ?? r.names)?.ticks?.font, color: s.quiet, autoSkip: !1, minRotation: 0, maxRotation: 0, align: "center", padding: -18.4, showLabelBackdrop: !0, backdropColor: s.surface, backdropPadding: 0 }
  }]] : []);
  return { ...e, layout: { padding: { top: Math.ceil(Ze + X) } }, scales: { ...r, ...Object.fromEntries(l) } };
}
function oa(e, t, n, a, s) {
  if (!n)
    return e;
  if (a.lying)
    return yn(e, t, n, a, s, a.measure);
  const r = e.grid, l = e.dataset?.source ?? [], o = t.datasets[0]?.label;
  return {
    ...e,
    grid: { ...r, top: Math.max(r?.top ?? 0, Math.ceil(Ze + X) + 2) },
    series: e.series.map((i) => {
      const m = Array.isArray(i.data) ? i.data : l.map((u) => ({ value: u }));
      return i.name !== o ? i : {
        ...i,
        data: m.map((u, c) => n[c] ? { ...u, label: { show: !0, formatter: n[c].text, position: "top", distance: X, backgroundColor: s.surface, color: s.quiet, fontSize: 12, fontWeight: "normal" } } : u)
      };
    })
  };
}
export {
  zn as A,
  Hn as B,
  Xn as C,
  qn as D,
  yn as E,
  oa as F,
  Xe as G,
  Zn as H,
  Yn as I,
  Jn as J,
  Qn as K,
  ea as L,
  ta as M,
  se as V,
  Rn as _,
  fe as a,
  Pe as b,
  jn as c,
  Nn as d,
  aa as e,
  sa as f,
  Pn as g,
  Gn as h,
  pn as i,
  $n as j,
  ra as k,
  Bn as l,
  Wn as m,
  In as n,
  rn as o,
  On as p,
  Fn as q,
  an as r,
  Un as s,
  qe as t,
  Dn as u,
  hn as v,
  mn as w,
  Kn as x,
  na as y,
  Vn as z
};
