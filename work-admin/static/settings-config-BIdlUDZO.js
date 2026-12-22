import { u as wi, a as $i, b as Vi, P as xi } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ge, useModel as ql, openBlock as i, createBlock as K, unref as s, withCtx as j, createVNode as k, createTextVNode as W, toDisplayString as E, renderSlot as Be, mergeModels as Wl, computed as F, ref as B, watch as ye, resolveDynamicComponent as Va, normalizeProps as Ci, guardReactiveProps as Si, createSlots as xa, createElementVNode as n, normalizeClass as dt, createElementBlock as f, Fragment as Y, renderList as se, createCommentVNode as A, inject as tl, useId as gt, useSlots as Eo, Transition as Gl, withDirectives as vt, vShow as Vt, onBeforeUnmount as wt, onMounted as Sa, onUnmounted as Kl, resolveComponent as Oo, withKeys as je, withModifiers as Pe, nextTick as mt, normalizeStyle as Ti, watchEffect as Ro, provide as Po, reactive as Ii } from "vue";
import Di from "primevue/accordion";
import Ui from "primevue/accordioncontent";
import Ai from "primevue/accordionheader";
import Ei from "primevue/accordionpanel";
import Oi from "primevue/listbox";
import { m as Ba, g as uo, s as ve, h as Ri, t as Ge, d as Pi, i as Xt, j as Oe, k as Ke, n as Gt, r as co, w as Et, f as rt, l as ia, o as nt, q as No, v as Mo, x as Nt, y as Fo, c as Hl, z as al, e as Ka, A as Ta, B as Ni, C as Ha, D as Dl, E as Mi, F as ta, G as Fi, H as Li, I as Bi, _ as Ul, J as vo, K as zi, L as ji, M as Lo, N as qi, O as Wi, u as Gi, a as Ki, p as Hi, P as aa, Q as Ji, R as fo, S as Yi, T as ml, U as Xi, V as Zi, W as mo, X as Qi, Y as _i } from "./usePackDiscovery-DnedO5nT.js";
import Z from "primevue/button";
import { Icon as ce } from "@iconify/vue";
import { api as Al, host as Bo, on as en } from "@wippy-fe/proxy";
import Rt from "primevue/checkbox";
import tn from "primevue/radiobutton";
import Xe from "primevue/tag";
import lt from "primevue/toggleswitch";
import sa from "primevue/textarea";
import Ie from "primevue/inputtext";
import fe from "primevue/select";
import xt from "primevue/inputnumber";
import { e as Pt, u as zo } from "./mount-BIPmh404.js";
import Jl from "primevue/selectbutton";
import jo from "primevue/message";
const pl = (e, a) => e.x > a.x && e.x < a.x + a.width && e.y > a.y && e.y < a.y + a.height;
function an(e, a, t) {
  return e.x === a.x ? e.x > t.x && e.x < t.x + t.width && Math.max(e.y, a.y) > t.y && Math.min(e.y, a.y) < t.y + t.height : e.y > t.y && e.y < t.y + t.height && Math.max(e.x, a.x) > t.x && Math.min(e.x, a.x) < t.x + t.width;
}
function jt(e, a, t) {
  const l = [.../* @__PURE__ */ new Set([e.x, a.x, ...t.flatMap((I) => [I.x, I.x + I.width])])].sort((I, x) => I - x), o = [.../* @__PURE__ */ new Set([e.y, a.y, ...t.flatMap((I) => [I.y, I.y + I.height])])].sort((I, x) => I - x);
  l.unshift(l[0] - 24), l.push(l.at(-1) + 24), o.unshift(o[0] - 24), o.push(o.at(-1) + 24);
  const r = l.length, c = o.indexOf(a.y) * r + l.indexOf(a.x), g = o.indexOf(e.y) * r + l.indexOf(e.x), b = (I) => ({ x: l[I % r], y: o[Math.floor(I / r)] }), v = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), d = [];
  function m(I) {
    d.push(I);
    let x = d.length - 1;
    for (; x; ) {
      const O = x - 1 >> 1;
      if (d[O].priority <= I.priority) break;
      d[x] = d[O], x = O;
    }
    d[x] = I;
  }
  function u() {
    const I = d[0], x = d.pop();
    if (d.length) {
      let O = 0;
      for (; O * 2 + 1 < d.length; ) {
        let R = O * 2 + 1;
        if (R + 1 < d.length && d[R + 1].priority < d[R].priority && R++, x.priority <= d[R].priority) break;
        d[O] = d[R], O = R;
      }
      d[O] = x;
    }
    return I;
  }
  const y = (I) => Math.abs(I.x - a.x) + Math.abs(I.y - a.y);
  for (const I of [0, 1]) {
    const x = g * 2 + I;
    v.set(x, 0), m({ key: x, cost: 0, priority: y(e) });
  }
  const p = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map();
  for (; d.length; ) {
    const I = u(), x = Math.floor(I.key / 2), O = I.key % 2;
    if (I.cost !== v.get(I.key)) continue;
    if (x === c) {
      const X = [];
      let oe = I.key;
      for (; oe !== void 0; )
        X.push(b(Math.floor(oe / 2))), oe = h.get(oe);
      return qo(X.reverse());
    }
    const R = b(x), q = x % r, ae = Math.floor(x / r);
    for (const [X, oe] of [[q > 0 ? x - 1 : -1, 0], [q + 1 < r ? x + 1 : -1, 0], [ae > 0 ? x - r : -1, 1], [ae + 1 < o.length ? x + r : -1, 1]]) {
      if (X < 0) continue;
      const re = b(X);
      if (p.has(X) || p.set(X, !t.some((M) => pl(re, M))), !p.get(X)) continue;
      const de = `${Math.min(x, X)}:${Math.max(x, X)}`;
      if (w.has(de) || w.set(de, !t.some((M) => an(R, re, M))), !w.get(de)) continue;
      const ue = I.cost + Math.abs(R.x - re.x) + Math.abs(R.y - re.y) + (O === oe ? 0 : 18), te = X * 2 + oe;
      ue >= (v.get(te) ?? 1 / 0) || (v.set(te, ue), h.set(te, I.key), m({ key: te, cost: ue, priority: ue + y(re) }));
    }
  }
  throw new Error("Process map has no collision-free route between its ports: " + JSON.stringify({ start: e, end: a, startInside: t.filter((I) => pl(e, I)), endInside: t.filter((I) => pl(a, I)) }));
}
function qo(e) {
  const a = [];
  for (const t of e) {
    const l = a.at(-1), o = a.at(-2);
    l && l.x === t.x && l.y === t.y || (o && l && (o.x === l.x && l.x === t.x || o.y === l.y && l.y === t.y) && a.pop(), a.push(t));
  }
  return a;
}
const ca = (e) => Array.from(e).reduce((a, t) => a + (/[^\x20-\x7e]/u.test(t) ? 16 : /[MW@%]/.test(t) ? 11 : /[ilI.,:;!| ']/.test(t) ? 4 : 7.5), 0);
function la(e, a = 28) {
  const t = [];
  let l = "";
  for (const o of e.split(/\s+/u))
    for (let r = 0; r < o.length; r += a) {
      const c = o.slice(r, r + a);
      l && l.length + c.length + 1 > a && (t.push(l), l = ""), l = l ? l + " " + c : c;
    }
  return [...t, l].filter(Boolean);
}
function Pa(e) {
  if (e = qo(e), !e.length) return "";
  let a = `M ${e[0].x} ${e[0].y}`;
  for (let l = 1; l < e.length - 1; l++) {
    const o = e[l - 1], r = e[l], c = e[l + 1], g = Math.hypot(r.x - o.x, r.y - o.y), b = Math.hypot(c.x - r.x, c.y - r.y), v = Math.min(8, g / 3, b / 3);
    v && (a += ` L ${r.x + (o.x - r.x) * v / g} ${r.y + (o.y - r.y) * v / g} Q ${r.x} ${r.y} ${r.x + (c.x - r.x) * v / b} ${r.y + (c.y - r.y) * v / b}`);
  }
  const t = e.at(-1);
  return a + ` L ${t.x} ${t.y}`;
}
function ln(e, a = {}, t = { width: 1400, height: 480 }) {
  const l = t.direction ?? (t.width < 750 || Ba(e).length > 8 ? "TB" : "LR"), o = t.direction === "LR" && Ba(e).length > 6, r = new uo.graphlib.Graph({ multigraph: !0 });
  r.setGraph({ rankdir: l, ranker: "network-simplex", acyclicer: "greedy", nodesep: 32, edgesep: 32, ranksep: 24, marginx: 32, marginy: 32 }), r.setDefaultEdgeLabel(() => ({}));
  const c = Ba(e), g = new Map(c.map((S, C) => [S.id, C])), b = e.states.map((S) => {
    const C = (e.transitions ?? []).filter((D) => D.from === "any" && D.to === S.id), T = la(ve(S), o ? 13 : 28), $ = la(Ri(S, e), o ? 13 : 28), P = C.flatMap((D) => la(Ge(D) + " works from any state")), N = a.policy?.wip?.[S.id]?.limit, U = N === void 0 ? 0 : ca(" · limit " + N), V = Math.max(o ? 122 : 168, ...T.map((D) => ca(D) + 58), ...$.map((D, J) => ca(D) + 32 + (J === $.length - 1 ? U : 0)), ...P.map((D) => ca(D) + 32)), G = Math.max(80, 42 + T.length * 18 + $.length * 16 + P.length * 18);
    return r.setNode(S.id, { width: V + (l === "LR" ? 36 : 0), height: G + (l === "TB" ? 36 : 0) }), { state: S, x: 0, y: 0, width: V, height: G, title: T, caption: $, badges: C, row: g.has(S.id) ? 0 : 1 };
  }), v = new Set(b.map((S) => S.state.id)), h = (e.transitions ?? []).flatMap((S) => S.from === "any" ? [] : S.from.filter((C) => v.has(C) && v.has(S.to)).map((C) => {
    const T = `${S.id}-${C}`, $ = la(Ge(S), o ? 12 : 28), P = Math.max(o ? 60 : 72, ...$.map((U) => ca(U) + 24)), N = Math.max(24, $.length * 16 + 10);
    return { transition: S, from: C, key: T, lines: $, width: P, height: N };
  })), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), u = new Set(h.filter((S) => S.from === S.transition.to || S.transition.to === e.initial || ["completed", "canceled"].includes(b.find((C) => C.state.id === S.from).state.category)).map((S) => S.key));
  function y(S) {
    if (!m.has(S)) {
      d.add(S);
      for (const C of h.filter((T) => T.from === S))
        u.has(C.key) || (d.has(C.transition.to) ? u.add(C.key) : y(C.transition.to));
      d.delete(S), m.add(S);
    }
  }
  y(e.initial);
  for (const S of b) y(S.state.id);
  for (const S of h) if (!u.has(S.key)) {
    const C = g.get(S.from), T = g.get(S.transition.to);
    r.setEdge(S.from, S.transition.to, { width: S.width, height: S.height, labelpos: "c", weight: C !== void 0 && T === C + 1 ? 100 : 1 }, S.key);
  }
  for (const S of e.transitions ?? []) if (S.from === "any" && v.has(e.initial) && v.has(S.to) && !g.has(S.to)) {
    const C = e.states.find((T) => T.id === S.to);
    r.setEdge(e.initial, S.to, { minlen: ["completed", "canceled"].includes(C.category) ? Math.max(1, c.length - 1) : 1 }, `any:${S.id}`);
  }
  const p = e.states.flatMap((S) => (S.regions ?? []).filter((C) => v.has(C.initial)).map((C, T) => {
    const $ = `lane:${S.id}:${T}`;
    return r.setEdge(S.id, C.initial, {}, $), { state: S, region: C, key: $ };
  }));
  if (!b.length) return { nodes: b, edges: [], parallels: [], main: c, direction: l, width: 320, height: 160 };
  uo.layout(r);
  for (const S of b) Object.assign(S, { x: r.node(S.state.id).x, y: r.node(S.state.id).y });
  const w = l === "TB", I = h.filter((S) => !u.has(S.key)).map((S) => r.edge({ v: S.from, w: S.transition.to, name: S.key })), x = [...b, ...I], O = Math.max(...x.map((S) => S.x + S.width / 2)), R = Math.max(...x.map((S) => S.y + S.height / 2)), q = (S) => b.find((C) => C.state.id === S), ae = h.filter((S) => u.has(S.key)).sort((S, C) => {
    const T = w ? "y" : "x";
    return Math.abs(q(S.from)[T] - q(S.transition.to)[T]) - Math.abs(q(C.from)[T] - q(C.transition.to)[T]);
  }), X = /* @__PURE__ */ new Map(), oe = Math.max(0, ...ae.map((S) => S.width));
  let re = R + 32;
  for (const [S, C] of ae.entries()) {
    const T = q(C.from), $ = q(C.transition.to), P = w ? O + 16 + oe + 28 + S * 18 : re + C.height / 2, N = w ? O + 16 + oe / 2 : (T.x + $.x) / 2;
    let U = w ? T.y + T.height / 2 + 18 : P;
    if (w) for (const V of [...X.values()].sort((G, D) => G.y - D.y))
      U + C.height / 2 + 10 > V.y - V.height / 2 - 10 && U - C.height / 2 - 10 < V.y + V.height / 2 + 10 && (U = V.y + V.height / 2 + 24 + C.height / 2);
    X.set(C.key, { x: N, y: U, corridor: P, height: C.height }), re = P + C.height / 2 + 24;
  }
  const de = h.map((S) => ({ ...S, ...X.get(S.key) ?? r.edge({ v: S.from, w: S.transition.to, name: S.key }) })), ue = (S, C) => ({ x: S.x - S.width / 2 - C, y: S.y - S.height / 2 - C, width: S.width + C * 2, height: S.height + C * 2 }), te = [...b.map((S) => ue(S, 12)), ...de.map((S) => ue(S, 10))], M = (S, C) => ({
    start: w ? { x: S.x, y: S.y + S.height / 2 } : { x: S.x + S.width / 2, y: S.y },
    end: w ? { x: C.x, y: C.y - C.height / 2 } : { x: C.x - C.width / 2, y: C.y }
  }), _ = (S, C) => w ? { x: S.x, y: S.y + C } : { x: S.x + C, y: S.y }, L = de.map((S) => {
    const C = b.find((Ve) => Ve.state.id === S.from), T = b.find((Ve) => Ve.state.id === S.transition.to), { start: $, end: P } = M(C, T), N = u.has(S.key), U = _($, 18), V = _(P, -18), G = (N || !w ? S.width : S.height) / 2 + 10, D = N ? { x: S.x + (w ? -G : G), y: S.y } : _(S, -G), J = N ? { x: S.x + (w ? G : -G), y: S.y } : _(S, G);
    let ne;
    if (N) {
      const { corridor: Ve } = X.get(S.key), He = w ? { x: Ve, y: S.y } : { x: U.x, y: Ve }, Ze = w ? { x: Ve, y: V.y } : { x: V.x, y: Ve };
      ne = w ? [
        [$, ...jt(U, D, te)],
        [J, He, Ze, ...jt(Ze, V, te), P]
      ] : [
        [$, ...jt(U, He, te), D],
        [J, ...jt(Ze, V, te), P]
      ];
    } else ne = [
      [$, ...jt(U, D, te)],
      [...jt(J, V, te), P]
    ];
    const ke = N ? "return" : g.get(S.transition.to) === (g.get(S.from) ?? -2) + 1 ? "main" : "forward";
    return { ...S, points: ne.flat(), segments: ne, path: ne.map(Pa).join(" "), type: ke, targetOffset: 0 };
  }), ee = p.map((S) => {
    const C = b.find((U) => U.state.id === S.state.id), T = b.find((U) => U.state.id === S.region.initial), { start: $, end: P } = M(C, T), N = [$, ...jt(_($, 18), _(P, -18), te), P];
    return { state: S.state, key: S.key, points: N, path: Pa(N) };
  }), he = [...b.flatMap((S) => [{ x: S.x - S.width / 2, y: S.y - S.height / 2 }, { x: S.x + S.width / 2, y: S.y + S.height / 2 }]), ...L.flatMap((S) => [...S.points, { x: S.x - S.width / 2, y: S.y - S.height / 2 }, { x: S.x + S.width / 2, y: S.y + S.height / 2 }]), ...ee.flatMap((S) => S.points)], xe = 32 - Math.min(...he.map((S) => S.x)), Ue = 32 - Math.min(...he.map((S) => S.y)), Ae = Math.max(...he.map((S) => S.x)) + xe + 32, Se = Math.max(...he.map((S) => S.y)) + Ue + 32, we = (S) => ({ x: S.x + xe, y: S.y + Ue });
  for (const S of b) Object.assign(S, we(S));
  for (const S of L)
    Object.assign(S, we(S)), S.segments = S.segments.map((C) => C.map(we)), S.points = S.segments.flat(), S.path = S.segments.map(Pa).join(" ");
  for (const S of ee)
    S.points = S.points.map(we), S.path = Pa(S.points);
  return { nodes: b, edges: L, parallels: ee, main: c, direction: l, width: Ae, height: Se };
}
const Me = /* @__PURE__ */ ge({
  __name: "Disclosure",
  props: /* @__PURE__ */ Wl({
    label: {}
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(e) {
    const a = ql(e, "open");
    return (t, l) => (i(), K(s(Di), {
      class: "kx-disclosure",
      value: a.value ? "content" : void 0,
      "onUpdate:value": l[0] || (l[0] = (o) => a.value = o === "content")
    }, {
      default: j(() => [
        k(s(Ei), {
          class: "kx-disclosure-panel",
          value: "content"
        }, {
          default: j(() => [
            k(s(Ai), { class: "kx-disclosure-toggle" }, {
              default: j(() => [
                W(E(e.label), 1)
              ]),
              _: 1
            }),
            k(s(Ui), { pt: {
              transition: { name: "kx-disclosure-motion" },
              contentWrapper: { class: "kx-disclosure-content" }
            } }, {
              default: j(() => [
                Be(t.$slots, "default")
              ]),
              _: 3
            })
          ]),
          _: 3
        })
      ]),
      _: 3
    }, 8, ["value"]));
  }
}), on = ["aria-label"], nn = {
  key: 0,
  class: "kx-settings-rail-group"
}, sn = ["aria-current", "onClick"], rn = { class: "kx-settings-rail-label" }, dn = /* @__PURE__ */ ge({
  __name: "SettingsRail",
  props: {
    label: {},
    title: {},
    count: {},
    value: {},
    groups: {},
    leadingItem: {}
  },
  emits: ["update:value"],
  setup(e) {
    const a = e, t = F(() => a.leadingItem ? [{ items: [a.leadingItem] }, ...a.groups] : a.groups), l = B(), o = F(() => t.value.some((c) => c.items.some((g) => g.value === a.value)));
    ye([l, o, () => a.value], () => {
      l.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { flush: "post" });
    function r(c) {
      const g = [...c.currentTarget.querySelectorAll(".kx-settings-rail-item")], b = g.indexOf(c.target);
      if (b < 0) return;
      let v;
      switch (c.key) {
        case "ArrowDown":
        case "ArrowRight":
          v = (b + 1) % g.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          v = (b + g.length - 1) % g.length;
          break;
        case "Home":
          v = 0;
          break;
        case "End":
          v = g.length - 1;
          break;
        default:
          return;
      }
      c.preventDefault(), g[v]?.focus();
    }
    return (c, g) => (i(), K(Va(e.title ? Pi : "div"), Ci(Si(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), xa({
      default: j(() => [
        n("nav", {
          ref_key: "rail",
          ref: l,
          class: dt(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: r
        }, [
          (i(!0), f(Y, null, se(t.value, (b, v) => (i(), f("div", {
            key: b.items[0]?.value ?? v,
            class: dt(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && v === 0 }])
          }, [
            b.heading ? (i(), f("div", nn, E(b.heading), 1)) : A("", !0),
            (i(!0), f(Y, null, se(b.items, (h) => (i(), f("button", {
              key: h.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": h.value === e.value ? "true" : void 0,
              onClick: (d) => c.$emit("update:value", h.value)
            }, [
              h.icon ? (i(), K(s(ce), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : A("", !0),
              n("span", rn, E(h.label), 1)
            ], 8, sn))), 128))
          ], 2))), 128))
        ], 42, on)
      ]),
      _: 2
    }, [
      e.title && c.$slots.actions ? {
        name: "actions",
        fn: j(() => [
          Be(c.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), Wo = Symbol("work-navigation");
function un() {
  return tl(Wo, () => {
  });
}
function cn(e) {
  if (e.name === "boards") return "";
  const a = encodeURIComponent(e.board);
  return e.name === "settings" ? `${a}/settings` : a;
}
const Zt = (e) => `/api/v1/work/boards/${encodeURIComponent(e)}`, po = (e) => ({
  declaration: e.declaration,
  expected_generation: e.expected_generation,
  plugin_configs: e.plugin_configs,
  ...Object.keys(e.resolutions).length ? { resolutions: e.resolutions } : {}
}), Jt = {
  packPlan: (e, a) => Xt(`${Zt(e)}/pack_plan`, a, "Pack plan"),
  packApply: (e, a, t) => Xt(`${Zt(e)}/pack_apply`, { ...a, key: t }, "Apply pack"),
  plan: (e, a) => Xt(`${Zt(e)}/plan_schema`, po(a), "Schema plan"),
  apply: (e, a, t) => Xt(`${Zt(e)}/apply_schema`, { ...po(a), key: t }, "Apply schema"),
  resume: (e) => Xt(`${Zt(e)}/resume_migration`, {}, "Resume migration"),
  configure: (e, a, t) => Xt(`${Zt(e)}/configure_plugin`, { plugin: a, ...t === void 0 ? {} : { config: t } }, "Configure plugin")
}, vn = {
  class: "work-settings-card work-stack",
  "aria-label": "Fields with saved values"
}, fn = ["disabled"], mn = { key: 0 }, pn = { class: "work-small" }, gn = ["aria-label"], hn = { class: "work-muted work-small" }, bn = { key: 0 }, yn = {
  key: 0,
  class: "work-row work-field-removal-confirm"
}, kn = {
  key: 1,
  class: "work-muted work-small",
  role: "status"
}, wn = /* @__PURE__ */ ge({
  __name: "FieldRemovals",
  props: {
    removals: {},
    original: {},
    draft: {},
    choices: {},
    disabled: { type: Boolean },
    dropConfirmed: { type: Boolean }
  },
  emits: ["choose", "update:dropConfirmed"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = gt(), r = [
      { value: "keep", label: "Keep the field" },
      { value: "archive", label: "Archive the values" },
      { value: "drop", label: "Delete the values" }
    ], c = F(() => t.removals.map((d) => {
      const m = t.original.fields?.find((w) => w.code === d.code) ?? t.draft.fields?.find((w) => w.code === d.code), u = d.item_type ? t.original.item_types?.find((w) => w.id === d.item_type) : void 0, y = d.item_type ? u?.title || Oe(d.item_type) : "", p = t.choices[d.path ?? ""] ?? "keep";
      return { change: d, path: d.path ?? "", field: m ? Ke(m) : Oe(d.code), typeTitle: y, choice: p };
    })), g = F(() => c.value.filter((d) => d.choice === "drop")), b = F(() => c.value.some((d) => d.choice === "keep")), v = (d) => d === void 0 ? "Items" : d === 1 ? "1 item" : d.toLocaleString() + " items";
    function h(d, m) {
      return d === "archive" ? m ? `${m} items stop showing the field. Saved values stay stored and return if the field is added back.` : "The field is removed. Saved values stay stored and return if the field is added back." : d === "drop" ? "Saved values are deleted. Audit history follows the board’s retention settings." : "Nothing changes for this field. To apply the rest of the draft, choose Archive or Delete.";
    }
    return (d, m) => (i(), f("section", vn, [
      m[4] || (m[4] = n("h3", { class: "work-row-title" }, "Fields with saved values", -1)),
      m[5] || (m[5] = n("p", { class: "work-muted work-small" }, "This draft removes fields that items still use. Choose what happens to their values.", -1)),
      (i(!0), f(Y, null, se(c.value, (u, y) => (i(), f("fieldset", {
        key: u.path,
        class: "work-field-removal work-stack work-tight",
        disabled: e.disabled
      }, [
        n("legend", null, [
          n("strong", null, E(u.field), 1),
          u.typeTitle ? (i(), f("span", mn, " · " + E(u.typeTitle), 1)) : A("", !0)
        ]),
        n("p", pn, E(v(u.change.count)) + " on this board " + E(u.change.count === 1 ? "holds a value" : "hold values") + " in this field" + E(u.typeTitle ? "; " + u.typeTitle + " items lose it." : "."), 1),
        n("div", {
          class: "work-row work-wrap",
          role: "radiogroup",
          "aria-label": "What happens to " + u.field + " values"
        }, [
          (i(), f(Y, null, se(r, (p) => n("label", {
            key: p.value,
            class: "work-row work-field-removal-choice"
          }, [
            k(s(tn), {
              "input-id": s(o) + "-" + y + "-" + p.value,
              name: s(o) + "-" + y,
              value: p.value,
              "model-value": u.choice,
              "onUpdate:modelValue": (w) => l("choose", u.path, w)
            }, null, 8, ["input-id", "name", "value", "model-value", "onUpdate:modelValue"]),
            n("span", null, E(p.label), 1)
          ])), 64))
        ], 8, gn),
        n("p", hn, E(h(u.choice, u.typeTitle)), 1),
        k(Me, {
          class: "work-small",
          label: "Technical details"
        }, {
          default: j(() => [
            n("p", null, [
              m[2] || (m[2] = W("Field ", -1)),
              n("code", null, E(u.change.code), 1),
              u.change.item_type ? (i(), f("span", bn, [
                m[1] || (m[1] = W(" · item type ", -1)),
                n("code", null, E(u.change.item_type), 1)
              ])) : A("", !0)
            ]),
            n("p", null, [
              m[3] || (m[3] = W("Resolution path ", -1)),
              n("code", null, E(u.path), 1)
            ])
          ]),
          _: 2
        }, 1024)
      ], 8, fn))), 128)),
      g.value.length ? (i(), f("label", yn, [
        k(s(Rt), {
          binary: "",
          "model-value": e.dropConfirmed,
          disabled: e.disabled,
          "onUpdate:modelValue": m[0] || (m[0] = (u) => l("update:dropConfirmed", u))
        }, null, 8, ["model-value", "disabled"]),
        n("span", null, "Delete the saved values in " + E(g.value.map((u) => u.field).join(", ")) + ". This cannot be undone.", 1)
      ])) : A("", !0),
      b.value ? (i(), f("p", kn, "Fields set to Keep block this draft. Discard the draft to keep everything as it is.")) : A("", !0)
    ]));
  }
}), Yl = /* @__PURE__ */ ge({
  __name: "ContentAction",
  props: {
    as: { default: "button" },
    disabled: { type: Boolean },
    role: { default: "button" }
  },
  emits: ["activate"],
  setup(e, { emit: a }) {
    const t = e, l = a;
    function o(c) {
      if (t.disabled || c.defaultPrevented) return;
      const g = c.target;
      if (g instanceof Element && g !== c.currentTarget) {
        const b = g.closest('[data-work-action], button, a, input, textarea, [role="combobox"], [role="checkbox"], [role="switch"], details');
        if (b && b !== c.currentTarget) return;
      }
      l("activate", c);
    }
    function r(c) {
      c.target !== c.currentTarget || !["Enter", " "].includes(c.key) || (c.preventDefault(), t.disabled || l("activate", c));
    }
    return (c, g) => (i(), K(Va(e.as), {
      "data-work-action": "",
      class: "work-content-action",
      type: e.as === "button" ? "button" : void 0,
      role: e.role,
      tabindex: e.disabled ? -1 : 0,
      disabled: e.as === "button" ? e.disabled : void 0,
      "aria-disabled": e.disabled || void 0,
      onClick: o,
      onKeydown: r
    }, {
      default: j(() => [
        Be(c.$slots, "default")
      ]),
      _: 3
    }, 40, ["type", "role", "tabindex", "disabled", "aria-disabled"]));
  }
}), ll = Symbol("section row"), $n = { class: "work-definition" }, Vn = {
  key: 0,
  class: "work-definition-handle"
}, xn = { class: "work-definition-lead" }, Cn = ["title"], Sn = {
  key: 0,
  class: "work-definition-description"
}, Tn = { class: "work-definition-details" }, In = { class: "work-definition-code" }, Dn = ["title"], Un = { class: "work-definition-kind" }, An = {
  key: 0,
  class: "work-definition-kind-label"
}, En = { class: "work-definition-kind-value" }, On = { class: "work-definition-flags" }, Rn = { class: "work-definition-usage" }, Pn = { class: "work-definition-actions" }, Nn = ["inert"], Ja = /* @__PURE__ */ ge({
  __name: "DefinitionRow",
  props: /* @__PURE__ */ Wl({
    title: {},
    code: {},
    kind: {},
    kindLabel: {},
    description: {},
    initialOpen: { type: Boolean },
    routeSection: {},
    routeId: {}
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(e) {
    const a = e, t = ql(e, "open");
    a.initialOpen && (t.value = !0);
    const l = Eo(), o = tl(ll, void 0);
    function r(g) {
      return !!a.routeSection && !!a.routeId && g === a.routeSection + "/" + a.routeId;
    }
    ye(() => o?.selected.value, (g, b) => {
      r(g) ? t.value = !0 : r(b) && (t.value = !1);
    }, { immediate: !0 });
    function c() {
      t.value = !t.value, a.routeSection && a.routeId && o?.choose(a.routeSection, a.routeId, t.value);
    }
    return (g, b) => (i(), f("article", $n, [
      n("header", {
        class: dt(["work-definition-head", { "work-definition-has-handle": s(l).handle }])
      }, [
        s(l).handle ? (i(), f("div", Vn, [
          Be(g.$slots, "handle")
        ])) : A("", !0),
        n("div", xn, [
          k(Yl, {
            class: "work-definition-toggle",
            "aria-expanded": t.value,
            onActivate: c
          }, {
            default: j(() => [
              k(s(ce), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              }),
              n("span", {
                class: "work-row-title",
                title: e.title
              }, E(e.title), 9, Cn)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          e.description ? (i(), f("p", Sn, E(e.description), 1)) : A("", !0)
        ]),
        n("div", Tn, [
          n("span", In, [
            e.code ? (i(), f("code", {
              key: 0,
              class: "work-mono",
              title: e.code
            }, E(e.code), 9, Dn)) : A("", !0)
          ]),
          n("span", Un, [
            e.kind ? (i(), K(s(Xe), {
              key: 0,
              severity: "secondary"
            }, {
              default: j(() => [
                e.kindLabel ? (i(), f("span", An, E(e.kindLabel) + ":", 1)) : A("", !0),
                n("span", En, E(e.kind), 1)
              ]),
              _: 1
            })) : A("", !0),
            Be(g.$slots, "status")
          ]),
          n("span", On, [
            Be(g.$slots, "flags")
          ]),
          n("div", Rn, [
            Be(g.$slots, "usage")
          ])
        ]),
        n("div", Pn, [
          Be(g.$slots, "actions")
        ])
      ], 2),
      k(Gl, {
        name: "work-panel",
        persisted: ""
      }, {
        default: j(() => [
          vt(n("div", {
            inert: !t.value,
            class: "work-definition-body work-stack"
          }, [
            Be(g.$slots, "default")
          ], 8, Nn), [
            [Vt, t.value]
          ])
        ]),
        _: 3
      })
    ]));
  }
}), Mn = { class: "work-definition-scroll" }, Fn = {
  key: 0,
  class: "work-definition-columns",
  "aria-hidden": "true"
}, Ln = { key: 0 }, Bn = { class: "work-definition-usage" }, Ya = /* @__PURE__ */ ge({
  __name: "DefinitionList",
  props: {
    count: {},
    columns: {}
  },
  setup(e) {
    return (a, t) => (i(), f("div", Mn, [
      n("div", {
        class: dt(["work-field-builder", "work-definitions-" + e.columns])
      }, [
        e.count > 3 && e.columns !== "plugins" ? (i(), f("div", Fn, [
          t[0] || (t[0] = n("span", null, null, -1)),
          t[1] || (t[1] = n("span", null, "Name", -1)),
          t[2] || (t[2] = n("span", { class: "work-definition-code" }, "Identifier", -1)),
          n("span", null, E(e.columns === "types" ? "Workflow" : "Kind"), 1),
          e.columns === "fields" ? (i(), f("span", Ln, "Details")) : A("", !0),
          n("span", Bn, E(e.columns === "fields" ? "Used by" : "Details"), 1),
          t[3] || (t[3] = n("span", null, null, -1))
        ])) : A("", !0),
        Be(a.$slots, "default")
      ], 2)
    ]));
  }
}), zn = { class: "work-stack work-tight" }, jn = {
  key: 0,
  class: "work-small work-muted"
}, qn = {
  key: 1,
  role: "alert",
  class: "work-error"
}, Wn = { class: "work-json-example" }, Mt = /* @__PURE__ */ ge({
  __name: "JsonInput",
  props: {
    label: {},
    modelValue: {},
    shape: {},
    hint: {},
    example: {},
    commit: { type: Function }
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(""), r = B("");
    ye(() => t.modelValue, (g) => {
      o.value = g === void 0 ? "" : JSON.stringify(g, null, 2), r.value = "", l("validity", !0);
    }, { immediate: !0 }), wt(() => l("validity", !0));
    function c(g) {
      o.value = g;
      try {
        const b = g.trim() ? JSON.parse(g) : void 0;
        if (b !== void 0 && t.shape === "object" && (!b || typeof b != "object" || Array.isArray(b))) throw new Error("Enter a JSON object.");
        if (b !== void 0 && t.shape === "array" && !Array.isArray(b)) throw new Error("Enter a JSON array.");
        if (t.commit) {
          const v = t.commit(b);
          if (v) throw new Error(v);
        } else l("update:modelValue", b);
        r.value = "", l("validity", !0);
      } catch (b) {
        r.value = b instanceof Error ? b.message : "Invalid JSON.", l("validity", !1);
      }
    }
    return (g, b) => (i(), K(Me, {
      class: "work-json-disclosure",
      label: `Edit as JSON · ${e.label}`
    }, {
      default: j(() => [
        n("label", zn, [
          n("span", null, E(e.label), 1),
          e.hint ? (i(), f("span", jn, E(e.hint), 1)) : A("", !0),
          k(s(sa), {
            class: "work-json-input",
            rows: "3",
            "aria-label": e.label,
            value: o.value,
            "aria-invalid": !!r.value,
            onInput: b[0] || (b[0] = (v) => c(v.target.value))
          }, null, 8, ["aria-label", "value", "aria-invalid"]),
          r.value ? (i(), f("span", qn, E(r.value), 1)) : A("", !0)
        ]),
        b[1] || (b[1] = n("p", { class: "work-small work-muted" }, "Example", -1)),
        n("pre", Wn, E(JSON.stringify(e.example ?? (e.shape === "array" ? [] : {}), null, 2)), 1)
      ]),
      _: 1
    }, 8, ["label"]));
  }
}), Gn = [
  { code: "key", form: "text", index: "key" },
  { code: "type", form: "text", index: "key" },
  { code: "state", form: "text", index: "key" },
  { code: "category", form: "text", index: "key" },
  { code: "rank", form: "text", index: "key" },
  { code: "parent", form: "text", index: "key" },
  { code: "created_at", form: "time", index: "key" },
  { code: "updated_at", form: "time", index: "key" }
];
function Kn(e) {
  const a = e.compiled.processes?.flatMap((t) => t.states.map((l) => ({ id: l.id, label: l.name }))) ?? [];
  return [...Gn.filter((t) => t.code !== "rank").map((t) => t.code === "state" ? { ...t, type: "option", options: a } : t.code === "category" ? { ...t, type: "option", options: ["triage", "backlog", "unstarted", "started", "completed", "canceled"].map((l) => ({ id: l })) } : t), ...(e.compiled.fields ?? []).filter((t) => t.index && t.index !== "none")];
}
function Hn(e) {
  if (e?.cardinality && e.cardinality !== "one") return ["has", "in", "nin", "is_null", ...e.type === "principal" ? ["member_of"] : []];
  const a = ["eq", "neq", "in", "nin", "is_null", ...e?.type === "principal" ? ["member_of"] : []];
  return e && (["int", "number", "dec", "time", "quantity"].includes(e.form ?? "") || e.index === "number") && a.push("lt", "lte", "gt", "gte", "between"), e?.form === "text" && e.type !== "option" && a.push("contains", "starts_with"), a;
}
const Jn = { class: "work-field-control" }, Yn = ["id"], Xn = {
  key: 1,
  class: "work-stack work-tight"
}, Zn = { class: "work-chips" }, Qn = {
  key: 5,
  class: "work-row"
}, _n = ["inert"], es = ["value"], ts = {
  key: 1,
  class: "work-muted"
}, as = ["inert"], ls = ["value"], os = {
  key: 1,
  class: "work-muted"
}, is = {
  key: 11,
  class: "work-stack work-tight"
}, ns = {
  class: "work-stack work-tight",
  "aria-label": "Matching items"
}, ss = { class: "work-mono" }, rs = {
  key: 15,
  class: "work-error work-small",
  role: "alert"
}, Go = /* @__PURE__ */ ge({
  __name: "FieldControl",
  props: {
    boardId: {},
    field: {},
    modelValue: {},
    disabled: { type: Boolean },
    inputId: {},
    editorTag: {},
    linkTag: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => t.inputId ?? `field-${t.field.code}`), r = F(() => !!t.field.cardinality && t.field.cardinality !== "one"), c = F(() => Array.isArray(t.modelValue) ? t.modelValue : []), g = F(() => t.modelValue == null ? "" : typeof t.modelValue == "object" ? Gt(t.modelValue) : String(t.modelValue)), b = F(() => {
      const S = t.modelValue;
      return S && typeof S == "object" && "ref" in S && Array.isArray(S.ref) ? String(S.ref[1] ?? "") : "";
    }), v = F(() => t.disabled || co(t.field)), h = B(!1), d = B(!1), m = B(!1), u = B(""), y = B(""), p = B([]), w = ia(), I = B([]);
    let x = 0, O;
    const R = /* @__PURE__ */ new Set();
    ye(c, (S) => {
      I.value = O ?? S.map((C, T) => I.value[T] ?? x++), O = void 0;
    }, { immediate: !0 });
    function q(S) {
      l("update:modelValue", S);
    }
    function ae(S, C) {
      const T = [...c.value];
      T[S] = C, q(T);
    }
    function X(S, C) {
      C ? R.delete(S) : R.add(S), l("validity", !R.size);
    }
    function oe(S) {
      R.delete(I.value[S]), l("validity", !R.size), O = I.value.filter((C, T) => T !== S), q(c.value.filter((C, T) => T !== S));
    }
    function re() {
      O = [...I.value, x++], q([...c.value, t.field.form === "bool" ? !1 : t.field.form === "record" ? {} : ""]);
    }
    function de(S) {
      const C = S.detail, T = C?.principal_id ?? C?.id;
      q(T ? { kind: C.type ?? "user", id: T } : void 0);
    }
    function ue(S) {
      const C = S.detail;
      q(C?.thread_id ? { ref: ["component", C.thread_id] } : void 0);
    }
    const te = B("");
    let M = "";
    ye(() => t.modelValue, (S) => {
      const C = JSON.stringify(S ?? {}, null, 2);
      C !== M && (M = C, te.value = C, u.value = "", l("validity", !0));
    }, { immediate: !0 });
    function _(S) {
      te.value = S;
      try {
        const C = JSON.parse(S);
        if (!C || typeof C != "object" || Array.isArray(C)) throw new Error("Enter a JSON object.");
        if (t.field.type === "rich_text" && !("type" in C && typeof C.type == "string")) throw new Error("The document needs a type.");
        M = JSON.stringify(C, null, 2), u.value = "", l("validity", !0), q(C);
      } catch (C) {
        u.value = C instanceof Error ? C.message : "Invalid JSON.", l("validity", !1);
      }
    }
    function L(S) {
      if (!S) {
        l("validity", !0), q(void 0);
        return;
      }
      const C = Number.isFinite(Number(S)) && (t.field.form !== "int" || Number.isSafeInteger(Number(S)));
      l("validity", C), C && q(t.field.form === "int" ? Number(S) : S);
    }
    const ee = F(() => t.field.config?.format === "date");
    function he(S) {
      q(S ? ee.value ? S : new Date(S).toISOString() : void 0);
    }
    const xe = F(() => {
      if (typeof t.modelValue != "string") return "";
      if (ee.value) return t.modelValue.slice(0, 10);
      const S = new Date(t.modelValue);
      return Number.isNaN(S.getTime()) ? "" : new Date(S.getTime() - S.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    });
    function Ue(S) {
      q(S.detail?.ref);
    }
    function Ae(S) {
      q(S.detail?.value);
    }
    let Se;
    ye(y, () => {
      const S = w();
      if (clearTimeout(Se), !y.value.trim()) {
        p.value = [];
        return;
      }
      Se = setTimeout(async () => {
        try {
          const C = y.value.trim(), T = /^[A-Z][A-Z0-9]{1,9}-[0-9]+$/.test(C) ? [(await Et.item(t.boardId, { key: C })).item] : (await Et.query(t.boardId, { where: { field: "title", op: "contains", value: C }, limit: 8 })).items;
          S() && (p.value = T, u.value = "");
        } catch (C) {
          S() && (u.value = rt(C, "Could not search items."));
        }
      }, 200);
    });
    function we(S) {
      q({ board: t.boardId, item: S.id }), y.value = "", p.value = [];
    }
    Sa(async () => {
      t.field.type === "principal" ? h.value = await Pt("wc-principal-picker") : t.field.config?.target === "component" && (h.value = await Pt("wc-component-picker"));
    });
    for (const [S, C] of [[() => t.editorTag, m], [() => t.linkTag, d]])
      ye(S, async (T, $, P) => {
        let N = !0;
        if (P(() => {
          N = !1;
        }), C.value = !1, T) {
          const U = await Pt(T);
          N && (C.value = U);
        }
      }, { immediate: !0 });
    return Kl(() => {
      clearTimeout(Se), w();
    }), (S, C) => {
      const T = Oo("FieldControl", !0);
      return i(), f("div", Jn, [
        s(co)(e.field) ? (i(), f("output", {
          key: 0,
          id: o.value,
          class: "work-read-value"
        }, E(s(Gt)(e.modelValue, e.field)), 9, Yn)) : r.value ? (i(), f("div", Xn, [
          n("div", Zn, [
            (i(!0), f(Y, null, se(c.value, ($, P) => (i(), K(s(Xe), {
              key: I.value[P],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: j(() => [
                W(E(s(Gt)($, e.field)) + " ", 1),
                k(s(Z), {
                  type: "button",
                  class: "work-icon-button",
                  disabled: v.value,
                  "aria-label": "Remove value " + (P + 1),
                  onClick: (N) => oe(P),
                  severity: "secondary",
                  text: "",
                  size: "small"
                }, {
                  default: j(() => [
                    k(s(ce), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled", "aria-label", "onClick"])
              ]),
              _: 2
            }, 1024))), 128))
          ]),
          (i(!0), f(Y, null, se(c.value, ($, P) => (i(), f("div", {
            key: I.value[P],
            class: "work-stack work-tight"
          }, [
            k(T, {
              "board-id": e.boardId,
              field: { ...e.field, cardinality: "one" },
              "model-value": $,
              "input-id": o.value + "-" + I.value[P],
              disabled: v.value,
              "editor-tag": e.editorTag,
              "link-tag": e.linkTag,
              "onUpdate:modelValue": (N) => ae(P, N),
              onValidity: (N) => X(I.value[P], N)
            }, null, 8, ["board-id", "field", "model-value", "input-id", "disabled", "editor-tag", "link-tag", "onUpdate:modelValue", "onValidity"])
          ]))), 128)),
          k(s(Z), {
            label: "Add value",
            severity: "secondary",
            size: "small",
            disabled: v.value,
            onClick: re,
            outlined: ""
          }, {
            icon: j(() => [
              k(s(ce), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag && m.value ? (i(), K(Va(e.editorTag), {
          key: 2,
          "board-id": e.boardId,
          value: JSON.stringify(e.modelValue ?? null),
          config: JSON.stringify(e.field.config ?? {}),
          readonly: v.value || void 0,
          onChange: Ae
        }, null, 40, ["board-id", "value", "config", "readonly"])) : e.linkTag && d.value ? (i(), K(Va(e.linkTag), {
          key: 3,
          "board-id": e.boardId,
          kind: e.field.config?.target ?? e.field.type,
          value: JSON.stringify(e.modelValue ?? null),
          readonly: v.value || void 0,
          onChange: Ue
        }, null, 40, ["board-id", "kind", "value", "readonly"])) : e.field.type === "option" ? (i(), K(s(fe), {
          key: 4,
          placeholder: "Not set",
          inputId: o.value,
          "model-value": e.modelValue ?? "",
          disabled: v.value,
          "onUpdate:modelValue": C[0] || (C[0] = ($) => q($ || void 0)),
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          optionDisabled: "disabled",
          options: [{ label: "Not set", value: "", disabled: !1 }, ...(e.field.options ?? []).map(($) => ({ label: $.label ?? $.id, value: $.id, disabled: !1 }))]
        }, null, 8, ["inputId", "model-value", "disabled", "options"])) : e.field.form === "bool" ? (i(), f("label", Qn, [
          k(s(Rt), {
            inputId: o.value,
            "model-value": e.modelValue === !0,
            disabled: v.value,
            "onUpdate:modelValue": C[1] || (C[1] = ($) => q($)),
            binary: ""
          }, null, 8, ["inputId", "model-value", "disabled"]),
          W(E(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : e.field.form === "int" ? (i(), K(s(xt), {
          key: 6,
          inputId: o.value,
          "model-value": g.value === "" ? null : Number(g.value),
          disabled: v.value,
          "onUpdate:modelValue": C[2] || (C[2] = ($) => L($ == null ? "" : String($))),
          useGrouping: !1
        }, null, 8, ["inputId", "model-value", "disabled"])) : e.field.form === "dec" ? (i(), K(s(Ie), {
          key: 7,
          id: o.value,
          inputmode: "decimal",
          "model-value": g.value,
          disabled: v.value,
          "onUpdate:modelValue": C[3] || (C[3] = ($) => L($ ?? ""))
        }, null, 8, ["id", "model-value", "disabled"])) : e.field.form === "time" ? (i(), K(s(Ie), {
          key: 8,
          id: o.value,
          type: ee.value ? "date" : "datetime-local",
          value: xe.value,
          disabled: v.value,
          onInput: C[4] || (C[4] = ($) => he($.target.value))
        }, null, 8, ["id", "type", "value", "disabled"])) : e.field.type === "principal" ? (i(), f("div", {
          key: 9,
          inert: v.value || void 0,
          class: "work-stack work-tight"
        }, [
          h.value ? (i(), f("wc-principal-picker", {
            key: 0,
            value: JSON.stringify(e.modelValue ?? {}),
            kinds: "user,group",
            onConfigChanged: de
          }, null, 40, es)) : (i(), f("span", ts, E(s(Gt)(e.modelValue, e.field)) + " · Person picker is unavailable.", 1))
        ], 8, _n)) : e.field.config?.target === "component" ? (i(), f("div", {
          key: 10,
          inert: v.value || void 0
        }, [
          h.value ? (i(), f("wc-component-picker", {
            key: 0,
            value: JSON.stringify({ thread_id: b.value }),
            onChange: ue
          }, null, 40, ls)) : (i(), f("span", os, "Component picker is unavailable."))
        ], 8, as)) : e.field.type === "item" ? (i(), f("div", is, [
          k(s(Xe), {
            class: "kx-tag-sm",
            severity: "secondary"
          }, {
            default: j(() => [
              W(E(s(Gt)(e.modelValue, e.field)), 1)
            ]),
            _: 1
          }),
          k(s(Ie), {
            id: o.value,
            modelValue: y.value,
            "onUpdate:modelValue": C[5] || (C[5] = ($) => y.value = $),
            disabled: v.value,
            placeholder: "Search a title or enter an item key",
            "aria-label": "Search items"
          }, null, 8, ["id", "modelValue", "disabled"]),
          n("div", ns, [
            (i(!0), f(Y, null, se(p.value, ($) => (i(), K(Yl, {
              key: $.id,
              class: "work-match-item",
              disabled: v.value,
              onActivate: (P) => we($)
            }, {
              default: j(() => [
                n("code", ss, E($.key), 1),
                n("span", null, E(s(Gt)($.values.title)), 1)
              ]),
              _: 2
            }, 1032, ["disabled", "onActivate"]))), 128))
          ]),
          e.modelValue ? (i(), K(s(Z), {
            key: 0,
            label: "Clear reference",
            severity: "secondary",
            size: "small",
            disabled: v.value,
            onClick: C[6] || (C[6] = ($) => q(void 0)),
            outlined: ""
          }, {
            icon: j(() => [
              k(s(ce), {
                icon: "tabler:list-check",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])) : A("", !0)
        ])) : e.field.form === "record" || e.field.type === "rich_text" || e.field.form === "quantity" || e.field.form === "ref" ? (i(), K(s(sa), {
          key: 12,
          id: o.value,
          "model-value": te.value,
          rows: "3",
          disabled: v.value,
          "aria-invalid": !!u.value,
          "onUpdate:modelValue": C[7] || (C[7] = ($) => _($ ?? ""))
        }, null, 8, ["id", "model-value", "disabled", "aria-invalid"])) : e.field.code === "description" ? (i(), K(s(sa), {
          key: 13,
          id: o.value,
          "model-value": g.value,
          rows: "4",
          disabled: v.value,
          "onUpdate:modelValue": C[8] || (C[8] = ($) => q($))
        }, null, 8, ["id", "model-value", "disabled"])) : (i(), K(s(Ie), {
          key: 14,
          id: o.value,
          "model-value": g.value,
          disabled: v.value,
          "onUpdate:modelValue": C[9] || (C[9] = ($) => q($))
        }, null, 8, ["id", "model-value", "disabled"])),
        u.value ? (i(), f("span", rs, E(u.value), 1)) : A("", !0)
      ]);
    };
  }
}), ds = { class: "work-stack work-tight work-operand-control" }, us = { class: "work-row work-small" }, cs = {
  key: 1,
  class: "work-muted work-small"
}, vs = {
  key: 2,
  class: "work-stack work-tight"
}, fs = { class: "work-small" }, ms = {
  key: 0,
  class: "work-error work-small",
  role: "alert"
}, va = /* @__PURE__ */ ge({
  __name: "OperandControl",
  props: {
    boardId: {},
    field: {},
    modelValue: {},
    multiple: { type: Boolean },
    label: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => "$actor" in nt(t.modelValue) ? "actor" : "$now" in nt(t.modelValue) ? "now" : "literal"), r = B(""), c = B("");
    ye(() => t.modelValue, (v) => {
      r.value = JSON.stringify(v ?? []), c.value = "";
    }, { immediate: !0 });
    function g(v) {
      l("update:modelValue", v === "actor" ? { $actor: "id" } : v === "now" ? { $now: "P0D" } : void 0), l("validity", !0);
    }
    function b(v) {
      r.value = v;
      try {
        const h = JSON.parse(v);
        if (!Array.isArray(h)) throw new Error("Enter a JSON list.");
        c.value = "", l("validity", !0), l("update:modelValue", h);
      } catch (h) {
        c.value = h instanceof Error ? h.message : "Invalid values.", l("validity", !1);
      }
    }
    return (v, h) => (i(), f("div", ds, [
      n("label", us, [
        W(E(e.label), 1),
        k(s(fe), {
          "aria-label": e.label + " operand",
          "model-value": o.value,
          disabled: e.disabled,
          "onUpdate:modelValue": h[0] || (h[0] = (d) => g(d)),
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          optionDisabled: "disabled",
          options: [{ label: "Value", value: "literal", disabled: !1 }, { label: "Current actor ($actor)", value: "actor", disabled: !1 }, { label: "Current time ($now)", value: "now", disabled: !1 }]
        }, null, 8, ["aria-label", "model-value", "disabled"])
      ]),
      o.value === "now" ? (i(), K(s(Ie), {
        key: 0,
        "aria-label": e.label + " time offset",
        value: s(nt)(e.modelValue).$now,
        disabled: e.disabled,
        placeholder: "-P7D",
        onInput: h[1] || (h[1] = (d) => l("update:modelValue", { $now: d.target.value }))
      }, null, 8, ["aria-label", "value", "disabled"])) : o.value === "actor" ? (i(), f("span", cs, "The signed-in actor’s id")) : e.multiple ? (i(), f("div", vs, [
        n("label", fs, [
          h[5] || (h[5] = W("Values as JSON (operands may appear in the list)", -1)),
          k(s(sa), {
            class: "work-mono",
            "aria-label": e.label + " values",
            value: r.value,
            disabled: e.disabled,
            rows: "2",
            onInput: h[2] || (h[2] = (d) => b(d.target.value))
          }, null, 8, ["aria-label", "value", "disabled"])
        ]),
        c.value ? (i(), f("p", ms, E(c.value), 1)) : A("", !0)
      ])) : (i(), K(Go, {
        key: 3,
        "board-id": e.boardId,
        field: { ...e.field, cardinality: "one" },
        "model-value": e.modelValue,
        disabled: e.disabled,
        "input-id": e.label.replace(/[^a-z0-9]/gi, "-"),
        "onUpdate:modelValue": h[3] || (h[3] = (d) => l("update:modelValue", d)),
        onValidity: h[4] || (h[4] = (d) => l("validity", d))
      }, null, 8, ["board-id", "field", "model-value", "disabled", "input-id"]))
    ]));
  }
}), ps = ["disabled"], gs = { class: "work-small work-mono" }, hs = { class: "work-row work-small" }, bs = { class: "work-row work-wrap" }, ys = { key: 3 }, ks = { class: "work-row work-wrap" }, ws = { class: "work-row" }, $s = { class: "work-row" }, Vs = { class: "work-row" }, xs = {
  key: 3,
  class: "work-row work-wrap"
}, Cs = { class: "work-row work-wrap" }, Ss = /* @__PURE__ */ ge({
  __name: "FilterNode",
  props: {
    boardId: {},
    schema: {},
    modelValue: {},
    path: {},
    depth: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => t.path ?? "where"), r = F(() => t.depth ?? 1), c = F(() => ["and", "or", "not", "history", "match", "rel", "children"].find((te) => te in t.modelValue) ?? "field"), g = F(() => Kn(t.schema)), b = F(() => g.value.find((te) => te.code === t.modelValue.field) ?? { code: "value", form: "text" }), v = F(() => nt(t.modelValue.history)), h = F(() => g.value.find((te) => te.code === v.value.field) ?? { code: "history", form: "text" }), d = F(() => Array.isArray(t.modelValue[c.value]) ? t.modelValue[c.value] : []), m = {
      eq: "Equals",
      neq: "Does not equal",
      in: "Is one of",
      nin: "Is none of",
      lt: "Less than",
      lte: "At most",
      gt: "Greater than",
      gte: "At least",
      between: "Between",
      has: "Includes",
      is_null: "Is empty",
      contains: "Contains",
      starts_with: "Starts with",
      member_of: "Is a member of"
    }, u = {
      field: "Field value",
      and: "All conditions",
      or: "Any condition",
      not: "Condition is false",
      history: "Value history",
      rel: "Linked items",
      children: "Child items",
      match: "Search text"
    }, y = () => ({ field: "category", op: "eq", value: "unstarted" }), p = B(/* @__PURE__ */ new Set());
    function w(te, M) {
      M ? p.value.delete(te) : p.value.add(te), l("validity", p.value.size === 0);
    }
    ye(c, () => {
      p.value.clear(), l("validity", !0);
    });
    function I(te) {
      const M = /* @__PURE__ */ new Set();
      for (const _ of p.value) {
        const L = Number(_);
        !Number.isNaN(L) && L !== te && M.add(String(L > te ? L - 1 : L));
      }
      p.value = M, l("validity", M.size === 0), O({ [c.value]: d.value.filter((_, L) => L !== te) });
    }
    function x(te) {
      l("update:modelValue", te);
    }
    function O(te) {
      x({ ...t.modelValue, ...te });
    }
    function R(te) {
      x(te === "field" ? y() : te === "and" || te === "or" ? { [te]: [y()] } : te === "not" ? { not: y() } : te === "history" ? { history: { field: "state", changed: !0 } } : te === "match" ? { match: "" } : te === "children" ? { children: !0, q: "some", where: y() } : { rel: t.schema.compiled.relation_types?.[0]?.id ?? "", dir: "outward", q: "some", where: y() });
    }
    function q(te, M) {
      O({ [c.value]: d.value.map((_, L) => L === te ? M : _) });
    }
    function ae(te, M) {
      const _ = { ...v.value };
      M === void 0 ? (delete _[te], w(te, !0)) : _[te] = M, O({ history: _ });
    }
    function X(te) {
      p.value.clear(), l("validity", !0);
      const M = { ...v.value };
      delete M.was, delete M.changed, delete M.from, delete M.to, M[te] = te === "changed" ? !0 : "", O({ history: M });
    }
    const oe = { code: "actor", form: "text" }, re = { code: "at", form: "time" }, de = F(() => Array.isArray(v.value.during) ? v.value.during : []);
    function ue(te, M) {
      const _ = [...de.value];
      _[te] = M, ae("during", _);
    }
    return (te, M) => {
      const _ = Oo("FilterNode", !0);
      return i(), f("fieldset", {
        class: "work-filter-node",
        disabled: e.disabled
      }, [
        n("legend", gs, E(o.value), 1),
        n("label", hs, [
          M[21] || (M[21] = W("Condition", -1)),
          k(s(fe), {
            "aria-label": o.value + " condition",
            "model-value": c.value,
            "onUpdate:modelValue": M[0] || (M[0] = (L) => R(L)),
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            optionDisabled: "disabled",
            options: Object.entries(u).map(([L, ee]) => ({ label: ee, value: L, disabled: r.value >= 6 && ["and", "or", "not", "rel", "children"].includes(L) }))
          }, null, 8, ["aria-label", "model-value", "options"])
        ]),
        c.value === "and" || c.value === "or" ? (i(), f(Y, { key: 0 }, [
          (i(!0), f(Y, null, se(d.value, (L, ee) => (i(), f("div", {
            key: ee,
            class: "work-stack work-tight"
          }, [
            k(_, {
              "board-id": e.boardId,
              schema: e.schema,
              "model-value": L,
              path: o.value + "." + c.value + "[" + ee + "]",
              depth: r.value + 1,
              "onUpdate:modelValue": (he) => q(ee, he),
              onValidity: (he) => w(String(ee), he)
            }, null, 8, ["board-id", "schema", "model-value", "path", "depth", "onUpdate:modelValue", "onValidity"]),
            k(s(Z), {
              label: "Remove condition",
              size: "small",
              severity: "secondary",
              onClick: (he) => I(ee),
              outlined: ""
            }, {
              icon: j(() => [
                k(s(ce), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["onClick"])
          ]))), 128)),
          k(s(Z), {
            label: "Add condition",
            size: "small",
            severity: "secondary",
            disabled: r.value >= 6,
            onClick: M[1] || (M[1] = (L) => O({ [c.value]: [...d.value, y()] })),
            outlined: ""
          }, {
            icon: j(() => [
              k(s(ce), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 64)) : c.value === "not" ? (i(), K(_, {
          key: 1,
          "board-id": e.boardId,
          schema: e.schema,
          "model-value": s(nt)(e.modelValue.not),
          path: o.value + ".not",
          depth: r.value + 1,
          "onUpdate:modelValue": M[2] || (M[2] = (L) => O({ not: L })),
          onValidity: M[3] || (M[3] = (L) => w("nested", L))
        }, null, 8, ["board-id", "schema", "model-value", "path", "depth"])) : c.value === "field" ? (i(), f(Y, { key: 2 }, [
          n("div", bs, [
            n("label", null, [
              M[22] || (M[22] = W("Field", -1)),
              k(s(fe), {
                "aria-label": o.value + " field",
                "model-value": e.modelValue.field,
                "onUpdate:modelValue": M[4] || (M[4] = (L) => O({ field: L, op: "eq", value: void 0 })),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                optionDisabled: "disabled",
                options: [...(g.value ?? []).map((L) => ({ label: s(Ke)(L), value: L.code, disabled: !1 }))]
              }, null, 8, ["aria-label", "model-value", "options"])
            ]),
            n("label", null, [
              M[23] || (M[23] = W("Comparison", -1)),
              k(s(fe), {
                "aria-label": o.value + " operator",
                "model-value": e.modelValue.op,
                "onUpdate:modelValue": M[5] || (M[5] = (L) => O({ op: L, value: L === "is_null" ? !0 : void 0 })),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: s(Hn)(b.value).map((L) => ({ value: L, label: m[L] }))
              }, null, 8, ["aria-label", "model-value", "options"])
            ])
          ]),
          k(va, {
            "board-id": e.boardId,
            field: e.modelValue.op === "is_null" ? { code: "null", form: "bool" } : b.value,
            "model-value": e.modelValue.value,
            multiple: ["in", "nin", "between"].includes(String(e.modelValue.op)),
            label: o.value + " value",
            "onUpdate:modelValue": M[6] || (M[6] = (L) => O({ value: L })),
            onValidity: M[7] || (M[7] = (L) => w("value", L))
          }, null, 8, ["board-id", "field", "model-value", "multiple", "label"])
        ], 64)) : c.value === "match" ? (i(), f("label", ys, [
          M[24] || (M[24] = W("Search", -1)),
          k(s(Ie), {
            "aria-label": o.value + " search",
            value: e.modelValue.match,
            onInput: M[8] || (M[8] = (L) => O({ match: L.target.value }))
          }, null, 8, ["aria-label", "value"])
        ])) : c.value === "history" ? (i(), f(Y, { key: 4 }, [
          n("div", ks, [
            n("label", null, [
              M[25] || (M[25] = W("Field", -1)),
              k(s(fe), {
                "aria-label": o.value + " history field",
                "model-value": v.value.field,
                "onUpdate:modelValue": M[9] || (M[9] = (L) => ae("field", L)),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                optionDisabled: "disabled",
                options: [...(g.value ?? []).map((L) => ({ label: s(Ke)(L), value: L.code, disabled: !1 }))]
              }, null, 8, ["aria-label", "model-value", "options"])
            ]),
            n("label", null, [
              M[26] || (M[26] = W("History", -1)),
              k(s(fe), {
                "aria-label": o.value + " history mode",
                "model-value": v.value.changed ? "changed" : "was",
                "onUpdate:modelValue": M[10] || (M[10] = (L) => X(L)),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                optionDisabled: "disabled",
                options: [{ label: "Changed", value: "changed", disabled: !1 }, { label: "Was", value: "was", disabled: !1 }]
              }, null, 8, ["aria-label", "model-value"])
            ])
          ]),
          v.value.changed ? (i(), f(Y, { key: 0 }, se(["from", "to"], (L) => n("div", { key: L }, [
            n("label", ws, [
              k(s(Rt), {
                "model-value": L in v.value,
                "aria-label": "Constrain " + L,
                "onUpdate:modelValue": (ee) => ae(L, ee ? "" : void 0),
                binary: ""
              }, null, 8, ["model-value", "aria-label", "onUpdate:modelValue"]),
              W(E(L), 1)
            ]),
            L in v.value ? (i(), K(va, {
              key: 0,
              "board-id": e.boardId,
              field: h.value,
              "model-value": v.value[L],
              label: o.value + " history " + L,
              "onUpdate:modelValue": (ee) => ae(L, ee),
              onValidity: (ee) => w(L, ee)
            }, null, 8, ["board-id", "field", "model-value", "label", "onUpdate:modelValue", "onValidity"])) : A("", !0)
          ])), 64)) : (i(), K(va, {
            key: 1,
            "board-id": e.boardId,
            field: h.value,
            "model-value": v.value.was,
            label: o.value + " history was",
            "onUpdate:modelValue": M[11] || (M[11] = (L) => ae("was", L)),
            onValidity: M[12] || (M[12] = (L) => w("was", L))
          }, null, 8, ["board-id", "field", "model-value", "label"])),
          n("label", $s, [
            k(s(Rt), {
              "model-value": "by" in v.value,
              "aria-label": "Constrain actor",
              "onUpdate:modelValue": M[13] || (M[13] = (L) => ae("by", L ? { $actor: "id" } : void 0)),
              binary: ""
            }, null, 8, ["model-value"]),
            M[27] || (M[27] = W("By actor", -1))
          ]),
          "by" in v.value ? (i(), K(va, {
            key: 2,
            "board-id": e.boardId,
            field: oe,
            "model-value": v.value.by,
            label: o.value + " history by",
            "onUpdate:modelValue": M[14] || (M[14] = (L) => ae("by", L))
          }, null, 8, ["board-id", "model-value", "label"])) : A("", !0),
          n("label", Vs, [
            k(s(Rt), {
              "model-value": "during" in v.value,
              "aria-label": "Constrain time window",
              "onUpdate:modelValue": M[15] || (M[15] = (L) => ae("during", L ? [{ $now: "-P30D" }, { $now: "P0D" }] : void 0)),
              binary: ""
            }, null, 8, ["model-value"]),
            M[28] || (M[28] = W("During", -1))
          ]),
          "during" in v.value ? (i(), f("div", xs, [
            (i(), f(Y, null, se(["start", "end"], (L, ee) => k(va, {
              key: L,
              "board-id": e.boardId,
              field: re,
              "model-value": de.value[ee],
              label: o.value + " during " + L,
              "onUpdate:modelValue": (he) => ue(ee, he)
            }, null, 8, ["board-id", "model-value", "label", "onUpdate:modelValue"])), 64))
          ])) : A("", !0)
        ], 64)) : (i(), f(Y, { key: 5 }, [
          n("div", Cs, [
            c.value === "rel" ? (i(), f(Y, { key: 0 }, [
              n("label", null, [
                M[29] || (M[29] = W("Relation", -1)),
                k(s(fe), {
                  "model-value": e.modelValue.rel,
                  "onUpdate:modelValue": M[16] || (M[16] = (L) => O({ rel: L })),
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  optionDisabled: "disabled",
                  options: [...(e.schema.compiled.relation_types ?? []).map((L) => ({ label: L.outward ?? L.id, value: L.id, disabled: !1 }))]
                }, null, 8, ["model-value", "options"])
              ]),
              n("label", null, [
                M[30] || (M[30] = W("Direction", -1)),
                k(s(fe), {
                  "model-value": e.modelValue.dir,
                  "onUpdate:modelValue": M[17] || (M[17] = (L) => O({ dir: L })),
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  optionDisabled: "disabled",
                  options: [{ label: "Outward", value: "outward", disabled: !1 }, { label: "Inward", value: "inward", disabled: !1 }]
                }, null, 8, ["model-value"])
              ])
            ], 64)) : A("", !0),
            n("label", null, [
              M[31] || (M[31] = W("Quantifier", -1)),
              k(s(fe), {
                "model-value": e.modelValue.q,
                "onUpdate:modelValue": M[18] || (M[18] = (L) => O({ q: L })),
                appendTo: "self",
                options: ["some", "every", "none"]
              }, null, 8, ["model-value"])
            ])
          ]),
          k(_, {
            "board-id": e.boardId,
            schema: e.schema,
            "model-value": s(nt)(e.modelValue.where),
            path: o.value + ".where",
            depth: r.value + 1,
            "onUpdate:modelValue": M[19] || (M[19] = (L) => O({ where: L })),
            onValidity: M[20] || (M[20] = (L) => w("nested", L))
          }, null, 8, ["board-id", "schema", "model-value", "path", "depth"])
        ], 64))
      ], 8, ps);
    };
  }
}), Ts = { class: "work-stack work-tight" }, Is = { class: "work-row work-small" }, Xl = /* @__PURE__ */ ge({
  __name: "ConditionEditor",
  props: {
    modelValue: {},
    draft: {},
    boardId: {},
    label: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => ({ declaration: t.draft, compiled: t.draft, generation: 0, as_of: 0, key_prefix: "" })), r = /* @__PURE__ */ new Set();
    function c(b, v) {
      v ? r.delete(b) : r.add(b), l("validity", !r.size);
    }
    function g(b) {
      l("update:modelValue", b ? { field: t.draft.fields?.[0]?.code ?? "state", op: "eq" } : void 0), b || (r.clear(), l("validity", !0));
    }
    return wt(() => l("validity", !0)), (b, v) => (i(), f("section", Ts, [
      n("label", Is, [
        k(s(lt), {
          "model-value": e.modelValue != null,
          "aria-label": e.label,
          "onUpdate:modelValue": g
        }, null, 8, ["model-value", "aria-label"]),
        W(E(e.label), 1)
      ]),
      e.modelValue != null ? (i(), K(Ss, {
        key: 0,
        schema: o.value,
        "board-id": e.boardId ?? "",
        "model-value": s(nt)(e.modelValue),
        path: e.label,
        "onUpdate:modelValue": v[0] || (v[0] = (h) => l("update:modelValue", h)),
        onValidity: v[1] || (v[1] = (h) => c("structured", h))
      }, null, 8, ["schema", "board-id", "model-value", "path"])) : A("", !0),
      e.modelValue != null ? (i(), K(Mt, {
        key: 1,
        label: e.label + " predicate",
        "model-value": e.modelValue,
        hint: "Use any predicate accepted by Work, including installed or deeply nested forms.",
        "onUpdate:modelValue": v[2] || (v[2] = (h) => l("update:modelValue", h)),
        onValidity: v[3] || (v[3] = (h) => c("raw", h))
      }, null, 8, ["label", "model-value"])) : A("", !0)
    ]));
  }
}), Ds = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Us = ["aria-label"], As = { class: "work-field-label" }, Es = {
  key: 0,
  class: "work-chips"
}, Os = ["kinds"], Rs = {
  key: 2,
  class: "work-muted work-small"
}, Zl = /* @__PURE__ */ ge({
  __name: "PrincipalsPicker",
  props: {
    modelValue: {},
    label: {},
    kinds: {},
    boardId: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(!1), r = B(0), c = F(() => t.modelValue ?? []), { principalLabel: g, rememberPrincipal: b, nameError: v } = No(() => t.boardId ?? "", () => c.value);
    Sa(async () => {
      o.value = await Pt("wc-principal-picker");
    });
    function h(d) {
      const m = d.detail, u = m?.principal_id ?? m?.id;
      if (!u) return;
      const y = { kind: m.type ?? "user", id: u };
      m.label && b(y, m.label), c.value.some((p) => p.id === u && p.kind === y.kind) || l("update:modelValue", [...c.value, y]), r.value++;
    }
    return (d, m) => (i(), f(Y, null, [
      s(v) ? (i(), f("p", Ds, E(s(v)), 1)) : A("", !0),
      n("section", {
        class: "work-stack work-tight work-principals-picker",
        "aria-label": e.label
      }, [
        n("h4", As, E(e.label), 1),
        c.value.length ? (i(), f("div", Es, [
          (i(!0), f(Y, null, se(c.value, (u, y) => (i(), K(s(Xe), {
            key: u.kind + u.id,
            severity: "secondary",
            class: "kx-tag-sm"
          }, {
            default: j(() => [
              W(E(s(g)(u)), 1),
              k(s(Z), {
                text: "",
                severity: "secondary",
                size: "small",
                "aria-label": "Remove " + s(g)(u),
                onClick: (p) => l("update:modelValue", c.value.filter((w, I) => I !== y))
              }, {
                default: j(() => [
                  k(s(ce), { icon: "tabler:x" })
                ]),
                _: 1
              }, 8, ["aria-label", "onClick"])
            ]),
            _: 2
          }, 1024))), 128))
        ])) : A("", !0),
        o.value ? (i(), f("wc-principal-picker", {
          key: r.value,
          kinds: e.kinds ?? "user,group",
          onConfigChanged: h
        }, null, 40, Os)) : (i(), f("p", Rs, "People and group picker is unavailable."))
      ], 8, Us)
    ], 64));
  }
}), Ps = { class: "work-stack work-tight" }, El = /* @__PURE__ */ ge({
  __name: "HoldersPicker",
  props: {
    modelValue: {},
    label: {},
    boardId: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => (t.modelValue ?? []).flatMap((c) => "user" in c ? [{ kind: "user", id: c.user }] : "group" in c ? [{ kind: "group", id: c.group }] : []));
    function r(c) {
      const g = [...(t.modelValue ?? []).filter((b) => "field" in b || "service" in b), ...c.map((b) => b.kind === "group" ? { group: b.id } : { user: b.id })];
      l("update:modelValue", g.length ? g : void 0);
    }
    return (c, g) => (i(), f("div", Ps, [
      k(Zl, {
        "board-id": e.boardId,
        label: e.label,
        "model-value": o.value,
        "onUpdate:modelValue": r
      }, null, 8, ["board-id", "label", "model-value"]),
      k(Mt, {
        label: e.label + " rules",
        "model-value": e.modelValue,
        shape: "array",
        example: [{ group: "selected-group" }],
        "onUpdate:modelValue": g[0] || (g[0] = (b) => l("update:modelValue", b)),
        onValidity: g[1] || (g[1] = (b) => l("validity", b))
      }, null, 8, ["label", "model-value"])
    ]));
  }
}), Ns = ["disabled"], Ms = { class: "work-chips" }, Fs = {
  key: 1,
  class: "work-muted work-small"
}, pt = /* @__PURE__ */ ge({
  __name: "ChipPicker",
  props: {
    label: {},
    options: {},
    modelValue: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(""), r = F(() => t.options.map((b) => typeof b == "string" ? { value: b } : b)), c = F(() => r.value.filter((b) => (b.label ?? Oe(b.value)).toLocaleLowerCase().includes(o.value.toLocaleLowerCase())));
    function g(b) {
      if (t.disabled) return;
      const v = t.modelValue ?? [];
      l("update:modelValue", v.includes(b) ? v.filter((h) => h !== b) : [...v, b]);
    }
    return (b, v) => (i(), f("fieldset", {
      class: "work-chip-picker",
      disabled: e.disabled
    }, [
      n("legend", null, E(e.label), 1),
      e.options.length > 10 ? (i(), K(s(Ie), {
        key: 0,
        modelValue: o.value,
        "onUpdate:modelValue": v[0] || (v[0] = (h) => o.value = h),
        type: "search",
        "aria-label": "Find " + e.label.toLowerCase(),
        placeholder: "Find a choice…"
      }, null, 8, ["modelValue", "aria-label"])) : A("", !0),
      n("div", Ms, [
        k(s(Jl), {
          "model-value": e.modelValue ?? [],
          options: c.value.map((h) => ({ value: h.value, label: h.label ?? s(Oe)(h.value) })),
          optionLabel: "label",
          optionValue: "value",
          multiple: "",
          disabled: e.disabled,
          "aria-label": e.label,
          "onUpdate:modelValue": v[1] || (v[1] = (h) => l("update:modelValue", h ?? []))
        }, null, 8, ["model-value", "options", "disabled", "aria-label"]),
        (i(!0), f(Y, null, se(e.modelValue?.filter((h) => !r.value.some((d) => d.value === h)) ?? [], (h) => (i(), K(s(Z), {
          severity: "secondary",
          text: "",
          size: "small",
          key: h,
          type: "button",
          class: "work-choice work-unavailable",
          "aria-label": "Remove unavailable " + h,
          onClick: (d) => g(h)
        }, {
          default: j(() => [
            W(E(s(Oe)(h)) + " · unavailable ×", 1)
          ]),
          _: 2
        }, 1032, ["aria-label", "onClick"]))), 128))
      ]),
      e.options.length ? A("", !0) : (i(), f("span", Fs, "No choices declared."))
    ], 8, Ns));
  }
}), Ls = ["onKeydown"], Bs = { class: "work-stack work-tight" }, zs = { class: "work-row work-wrap" }, js = ["id"], Ca = /* @__PURE__ */ ge({
  __name: "AddDefinitionRow",
  props: {
    action: {},
    label: {},
    maxlength: {},
    regular: { type: Boolean },
    openOnEntry: { type: Boolean },
    validate: { type: Function }
  },
  emits: ["open", "add", "cancel"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(), r = B(!1), c = B(""), g = gt(), b = F(() => c.value.trim()), v = F(() => b.value ? t.validate?.(b.value) : void 0);
    async function h() {
      l("open"), r.value = !0, await mt(), o.value?.querySelector("input")?.focus();
    }
    async function d() {
      c.value = "", r.value = !1, await mt(), o.value?.querySelector("button")?.focus();
    }
    function m() {
      !b.value || v.value || (l("add", b.value), d());
    }
    function u() {
      l("cancel"), d();
    }
    return ye(() => t.openOnEntry, (y, p) => {
      y ? h() : p && r.value && d();
    }, { immediate: !0 }), (y, p) => (i(), f("div", {
      ref_key: "row",
      ref: o,
      class: "work-add-definition"
    }, [
      r.value ? (i(), f("div", {
        key: 1,
        class: "work-add-editor",
        onKeydown: je(Pe(u, ["stop", "prevent"]), ["esc"])
      }, [
        n("label", Bs, [
          W(E(e.label) + " ", 1),
          k(s(Ie), {
            modelValue: c.value,
            "onUpdate:modelValue": p[0] || (p[0] = (w) => c.value = w),
            "aria-label": e.label,
            maxlength: e.maxlength,
            invalid: !!v.value,
            "aria-describedby": v.value ? s(g) : void 0,
            onKeydown: je(Pe(m, ["stop", "prevent"]), ["enter"])
          }, null, 8, ["modelValue", "aria-label", "maxlength", "invalid", "aria-describedby", "onKeydown"])
        ]),
        Be(y.$slots, "default"),
        n("div", zs, [
          k(s(Z), {
            type: "button",
            label: e.action,
            size: e.regular ? void 0 : "small",
            disabled: !b.value || !!v.value,
            onClick: m
          }, null, 8, ["label", "size", "disabled"]),
          k(s(Z), {
            type: "button",
            label: "Cancel",
            text: "",
            severity: "secondary",
            size: e.regular ? void 0 : "small",
            onClick: u
          }, null, 8, ["size"])
        ]),
        v.value ? (i(), f("p", {
          key: 0,
          id: s(g),
          class: "work-error work-small",
          role: "status"
        }, E(v.value), 9, js)) : A("", !0)
      ], 40, Ls)) : (i(), K(s(Z), {
        key: 0,
        type: "button",
        label: e.action,
        "aria-expanded": "false",
        severity: "secondary",
        outlined: "",
        size: e.regular ? void 0 : "small",
        onClick: h
      }, {
        icon: j(() => [
          k(s(ce), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["label", "size"]))
    ], 512));
  }
});
/**!
 * Sortable 1.15.7
 * @author	RubaXa   <trash@rubaxa.org>
 * @author	owenm    <owen23355@gmail.com>
 * @license MIT
 */
function qs(e, a, t) {
  return (a = Hs(a)) in e ? Object.defineProperty(e, a, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[a] = t, e;
}
function St() {
  return St = Object.assign ? Object.assign.bind() : function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var l in t) ({}).hasOwnProperty.call(t, l) && (e[l] = t[l]);
    }
    return e;
  }, St.apply(null, arguments);
}
function go(e, a) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(e);
    a && (l = l.filter(function(o) {
      return Object.getOwnPropertyDescriptor(e, o).enumerable;
    })), t.push.apply(t, l);
  }
  return t;
}
function kt(e) {
  for (var a = 1; a < arguments.length; a++) {
    var t = arguments[a] != null ? arguments[a] : {};
    a % 2 ? go(Object(t), !0).forEach(function(l) {
      qs(e, l, t[l]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : go(Object(t)).forEach(function(l) {
      Object.defineProperty(e, l, Object.getOwnPropertyDescriptor(t, l));
    });
  }
  return e;
}
function Ws(e, a) {
  if (e == null) return {};
  var t, l, o = Gs(e, a);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    for (l = 0; l < r.length; l++) t = r[l], a.indexOf(t) === -1 && {}.propertyIsEnumerable.call(e, t) && (o[t] = e[t]);
  }
  return o;
}
function Gs(e, a) {
  if (e == null) return {};
  var t = {};
  for (var l in e) if ({}.hasOwnProperty.call(e, l)) {
    if (a.indexOf(l) !== -1) continue;
    t[l] = e[l];
  }
  return t;
}
function Ks(e, a) {
  if (typeof e != "object" || !e) return e;
  var t = e[Symbol.toPrimitive];
  if (t !== void 0) {
    var l = t.call(e, a);
    if (typeof l != "object") return l;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
function Hs(e) {
  var a = Ks(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function Ol(e) {
  "@babel/helpers - typeof";
  return Ol = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(a) {
    return typeof a;
  } : function(a) {
    return a && typeof Symbol == "function" && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : typeof a;
  }, Ol(e);
}
var Js = "1.15.7";
function Ct(e) {
  if (typeof window < "u" && window.navigator)
    return !!/* @__PURE__ */ navigator.userAgent.match(e);
}
var Tt = Ct(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), Ia = Ct(/Edge/i), ho = Ct(/firefox/i), ba = Ct(/safari/i) && !Ct(/chrome/i) && !Ct(/android/i), Ql = Ct(/iP(ad|od|hone)/i), Ko = Ct(/chrome/i) && Ct(/android/i), Ho = {
  capture: !1,
  passive: !1
};
function De(e, a, t) {
  e.addEventListener(a, t, !Tt && Ho);
}
function Te(e, a, t) {
  e.removeEventListener(a, t, !Tt && Ho);
}
function Xa(e, a) {
  if (a) {
    if (a[0] === ">" && (a = a.substring(1)), e)
      try {
        if (e.matches)
          return e.matches(a);
        if (e.msMatchesSelector)
          return e.msMatchesSelector(a);
        if (e.webkitMatchesSelector)
          return e.webkitMatchesSelector(a);
      } catch {
        return !1;
      }
    return !1;
  }
}
function Jo(e) {
  return e.host && e !== document && e.host.nodeType && e.host !== e ? e.host : e.parentNode;
}
function ft(e, a, t, l) {
  if (e) {
    t = t || document;
    do {
      if (a != null && (a[0] === ">" ? e.parentNode === t && Xa(e, a) : Xa(e, a)) || l && e === t)
        return e;
      if (e === t) break;
    } while (e = Jo(e));
  }
  return null;
}
var bo = /\s+/g;
function ot(e, a, t) {
  if (e && a)
    if (e.classList)
      e.classList[t ? "add" : "remove"](a);
    else {
      var l = (" " + e.className + " ").replace(bo, " ").replace(" " + a + " ", " ");
      e.className = (l + (t ? " " + a : "")).replace(bo, " ");
    }
}
function me(e, a, t) {
  var l = e && e.style;
  if (l) {
    if (t === void 0)
      return document.defaultView && document.defaultView.getComputedStyle ? t = document.defaultView.getComputedStyle(e, "") : e.currentStyle && (t = e.currentStyle), a === void 0 ? t : t[a];
    !(a in l) && a.indexOf("webkit") === -1 && (a = "-webkit-" + a), l[a] = t + (typeof t == "string" ? "" : "px");
  }
}
function na(e, a) {
  var t = "";
  if (typeof e == "string")
    t = e;
  else
    do {
      var l = me(e, "transform");
      l && l !== "none" && (t = l + " " + t);
    } while (!a && (e = e.parentNode));
  var o = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
  return o && new o(t);
}
function Yo(e, a, t) {
  if (e) {
    var l = e.getElementsByTagName(a), o = 0, r = l.length;
    if (t)
      for (; o < r; o++)
        t(l[o], o);
    return l;
  }
  return [];
}
function yt() {
  var e = document.scrollingElement;
  return e || document.documentElement;
}
function qe(e, a, t, l, o) {
  if (!(!e.getBoundingClientRect && e !== window)) {
    var r, c, g, b, v, h, d;
    if (e !== window && e.parentNode && e !== yt() ? (r = e.getBoundingClientRect(), c = r.top, g = r.left, b = r.bottom, v = r.right, h = r.height, d = r.width) : (c = 0, g = 0, b = window.innerHeight, v = window.innerWidth, h = window.innerHeight, d = window.innerWidth), (a || t) && e !== window && (o = o || e.parentNode, !Tt))
      do
        if (o && o.getBoundingClientRect && (me(o, "transform") !== "none" || t && me(o, "position") !== "static")) {
          var m = o.getBoundingClientRect();
          c -= m.top + parseInt(me(o, "border-top-width")), g -= m.left + parseInt(me(o, "border-left-width")), b = c + r.height, v = g + r.width;
          break;
        }
      while (o = o.parentNode);
    if (l && e !== window) {
      var u = na(o || e), y = u && u.a, p = u && u.d;
      u && (c /= p, g /= y, d /= y, h /= p, b = c + h, v = g + d);
    }
    return {
      top: c,
      left: g,
      bottom: b,
      right: v,
      width: d,
      height: h
    };
  }
}
function yo(e, a, t) {
  for (var l = Ot(e, !0), o = qe(e)[a]; l; ) {
    var r = qe(l)[t], c = void 0;
    if (c = o >= r, !c) return l;
    if (l === yt()) break;
    l = Ot(l, !1);
  }
  return !1;
}
function ra(e, a, t, l) {
  for (var o = 0, r = 0, c = e.children; r < c.length; ) {
    if (c[r].style.display !== "none" && c[r] !== pe.ghost && (l || c[r] !== pe.dragged) && ft(c[r], t.draggable, e, !1)) {
      if (o === a)
        return c[r];
      o++;
    }
    r++;
  }
  return null;
}
function _l(e, a) {
  for (var t = e.lastElementChild; t && (t === pe.ghost || me(t, "display") === "none" || a && !Xa(t, a)); )
    t = t.previousElementSibling;
  return t || null;
}
function st(e, a) {
  var t = 0;
  if (!e || !e.parentNode)
    return -1;
  for (; e = e.previousElementSibling; )
    e.nodeName.toUpperCase() !== "TEMPLATE" && e !== pe.clone && (!a || Xa(e, a)) && t++;
  return t;
}
function ko(e) {
  var a = 0, t = 0, l = yt();
  if (e)
    do {
      var o = na(e), r = o.a, c = o.d;
      a += e.scrollLeft * r, t += e.scrollTop * c;
    } while (e !== l && (e = e.parentNode));
  return [a, t];
}
function Ys(e, a) {
  for (var t in e)
    if (e.hasOwnProperty(t)) {
      for (var l in a)
        if (a.hasOwnProperty(l) && a[l] === e[t][l]) return Number(t);
    }
  return -1;
}
function Ot(e, a) {
  if (!e || !e.getBoundingClientRect) return yt();
  var t = e, l = !1;
  do
    if (t.clientWidth < t.scrollWidth || t.clientHeight < t.scrollHeight) {
      var o = me(t);
      if (t.clientWidth < t.scrollWidth && (o.overflowX == "auto" || o.overflowX == "scroll") || t.clientHeight < t.scrollHeight && (o.overflowY == "auto" || o.overflowY == "scroll")) {
        if (!t.getBoundingClientRect || t === document.body) return yt();
        if (l || a) return t;
        l = !0;
      }
    }
  while (t = t.parentNode);
  return yt();
}
function Xs(e, a) {
  if (e && a)
    for (var t in a)
      a.hasOwnProperty(t) && (e[t] = a[t]);
  return e;
}
function gl(e, a) {
  return Math.round(e.top) === Math.round(a.top) && Math.round(e.left) === Math.round(a.left) && Math.round(e.height) === Math.round(a.height) && Math.round(e.width) === Math.round(a.width);
}
var ya;
function Xo(e, a) {
  return function() {
    if (!ya) {
      var t = arguments, l = this;
      t.length === 1 ? e.call(l, t[0]) : e.apply(l, t), ya = setTimeout(function() {
        ya = void 0;
      }, a);
    }
  };
}
function Zs() {
  clearTimeout(ya), ya = void 0;
}
function Zo(e, a, t) {
  e.scrollLeft += a, e.scrollTop += t;
}
function Qo(e) {
  var a = window.Polymer, t = window.jQuery || window.Zepto;
  return a && a.dom ? a.dom(e).cloneNode(!0) : t ? t(e).clone(!0)[0] : e.cloneNode(!0);
}
function _o(e, a, t) {
  var l = {};
  return Array.from(e.children).forEach(function(o) {
    var r, c, g, b;
    if (!(!ft(o, a.draggable, e, !1) || o.animated || o === t)) {
      var v = qe(o);
      l.left = Math.min((r = l.left) !== null && r !== void 0 ? r : 1 / 0, v.left), l.top = Math.min((c = l.top) !== null && c !== void 0 ? c : 1 / 0, v.top), l.right = Math.max((g = l.right) !== null && g !== void 0 ? g : -1 / 0, v.right), l.bottom = Math.max((b = l.bottom) !== null && b !== void 0 ? b : -1 / 0, v.bottom);
    }
  }), l.width = l.right - l.left, l.height = l.bottom - l.top, l.x = l.left, l.y = l.top, l;
}
var at = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
function Qs() {
  var e = [], a;
  return {
    captureAnimationState: function() {
      if (e = [], !!this.options.animation) {
        var l = [].slice.call(this.el.children);
        l.forEach(function(o) {
          if (!(me(o, "display") === "none" || o === pe.ghost)) {
            e.push({
              target: o,
              rect: qe(o)
            });
            var r = kt({}, e[e.length - 1].rect);
            if (o.thisAnimationDuration) {
              var c = na(o, !0);
              c && (r.top -= c.f, r.left -= c.e);
            }
            o.fromRect = r;
          }
        });
      }
    },
    addAnimationState: function(l) {
      e.push(l);
    },
    removeAnimationState: function(l) {
      e.splice(Ys(e, {
        target: l
      }), 1);
    },
    animateAll: function(l) {
      var o = this;
      if (!this.options.animation) {
        clearTimeout(a), typeof l == "function" && l();
        return;
      }
      var r = !1, c = 0;
      e.forEach(function(g) {
        var b = 0, v = g.target, h = v.fromRect, d = qe(v), m = v.prevFromRect, u = v.prevToRect, y = g.rect, p = na(v, !0);
        p && (d.top -= p.f, d.left -= p.e), v.toRect = d, v.thisAnimationDuration && gl(m, d) && !gl(h, d) && // Make sure animatingRect is on line between toRect & fromRect
        (y.top - d.top) / (y.left - d.left) === (h.top - d.top) / (h.left - d.left) && (b = er(y, m, u, o.options)), gl(d, h) || (v.prevFromRect = h, v.prevToRect = d, b || (b = o.options.animation), o.animate(v, y, d, b)), b && (r = !0, c = Math.max(c, b), clearTimeout(v.animationResetTimer), v.animationResetTimer = setTimeout(function() {
          v.animationTime = 0, v.prevFromRect = null, v.fromRect = null, v.prevToRect = null, v.thisAnimationDuration = null;
        }, b), v.thisAnimationDuration = b);
      }), clearTimeout(a), r ? a = setTimeout(function() {
        typeof l == "function" && l();
      }, c) : typeof l == "function" && l(), e = [];
    },
    animate: function(l, o, r, c) {
      if (c) {
        me(l, "transition", ""), me(l, "transform", "");
        var g = na(this.el), b = g && g.a, v = g && g.d, h = (o.left - r.left) / (b || 1), d = (o.top - r.top) / (v || 1);
        l.animatingX = !!h, l.animatingY = !!d, me(l, "transform", "translate3d(" + h + "px," + d + "px,0)"), this.forRepaintDummy = _s(l), me(l, "transition", "transform " + c + "ms" + (this.options.easing ? " " + this.options.easing : "")), me(l, "transform", "translate3d(0,0,0)"), typeof l.animated == "number" && clearTimeout(l.animated), l.animated = setTimeout(function() {
          me(l, "transition", ""), me(l, "transform", ""), l.animated = !1, l.animatingX = !1, l.animatingY = !1;
        }, c);
      }
    }
  };
}
function _s(e) {
  return e.offsetWidth;
}
function er(e, a, t, l) {
  return Math.sqrt(Math.pow(a.top - e.top, 2) + Math.pow(a.left - e.left, 2)) / Math.sqrt(Math.pow(a.top - t.top, 2) + Math.pow(a.left - t.left, 2)) * l.animation;
}
var Qt = [], hl = {
  initializeByDefault: !0
}, Da = {
  mount: function(a) {
    for (var t in hl)
      hl.hasOwnProperty(t) && !(t in a) && (a[t] = hl[t]);
    Qt.forEach(function(l) {
      if (l.pluginName === a.pluginName)
        throw "Sortable: Cannot mount plugin ".concat(a.pluginName, " more than once");
    }), Qt.push(a);
  },
  pluginEvent: function(a, t, l) {
    var o = this;
    this.eventCanceled = !1, l.cancel = function() {
      o.eventCanceled = !0;
    };
    var r = a + "Global";
    Qt.forEach(function(c) {
      t[c.pluginName] && (t[c.pluginName][r] && t[c.pluginName][r](kt({
        sortable: t
      }, l)), t.options[c.pluginName] && t[c.pluginName][a] && t[c.pluginName][a](kt({
        sortable: t
      }, l)));
    });
  },
  initializePlugins: function(a, t, l, o) {
    Qt.forEach(function(g) {
      var b = g.pluginName;
      if (!(!a.options[b] && !g.initializeByDefault)) {
        var v = new g(a, t, a.options);
        v.sortable = a, v.options = a.options, a[b] = v, St(l, v.defaults);
      }
    });
    for (var r in a.options)
      if (a.options.hasOwnProperty(r)) {
        var c = this.modifyOption(a, r, a.options[r]);
        typeof c < "u" && (a.options[r] = c);
      }
  },
  getEventProperties: function(a, t) {
    var l = {};
    return Qt.forEach(function(o) {
      typeof o.eventProperties == "function" && St(l, o.eventProperties.call(t[o.pluginName], a));
    }), l;
  },
  modifyOption: function(a, t, l) {
    var o;
    return Qt.forEach(function(r) {
      a[r.pluginName] && r.optionListeners && typeof r.optionListeners[t] == "function" && (o = r.optionListeners[t].call(a[r.pluginName], l));
    }), o;
  }
};
function tr(e) {
  var a = e.sortable, t = e.rootEl, l = e.name, o = e.targetEl, r = e.cloneEl, c = e.toEl, g = e.fromEl, b = e.oldIndex, v = e.newIndex, h = e.oldDraggableIndex, d = e.newDraggableIndex, m = e.originalEvent, u = e.putSortable, y = e.extraEventProperties;
  if (a = a || t && t[at], !!a) {
    var p, w = a.options, I = "on" + l.charAt(0).toUpperCase() + l.substr(1);
    window.CustomEvent && !Tt && !Ia ? p = new CustomEvent(l, {
      bubbles: !0,
      cancelable: !0
    }) : (p = document.createEvent("Event"), p.initEvent(l, !0, !0)), p.to = c || t, p.from = g || t, p.item = o || t, p.clone = r, p.oldIndex = b, p.newIndex = v, p.oldDraggableIndex = h, p.newDraggableIndex = d, p.originalEvent = m, p.pullMode = u ? u.lastPutMode : void 0;
    var x = kt(kt({}, y), Da.getEventProperties(l, a));
    for (var O in x)
      p[O] = x[O];
    t && t.dispatchEvent(p), w[I] && w[I].call(a, p);
  }
}
var ar = ["evt"], tt = function(a, t) {
  var l = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, o = l.evt, r = Ws(l, ar);
  Da.pluginEvent.bind(pe)(a, t, kt({
    dragEl: le,
    parentEl: Le,
    ghostEl: be,
    rootEl: Ne,
    nextEl: Kt,
    lastDownEl: za,
    cloneEl: Fe,
    cloneHidden: At,
    dragStarted: fa,
    putSortable: Ye,
    activeSortable: pe.active,
    originalEvent: o,
    oldIndex: oa,
    oldDraggableIndex: ka,
    newIndex: it,
    newDraggableIndex: Ut,
    hideGhostForTarget: li,
    unhideGhostForTarget: oi,
    cloneNowHidden: function() {
      At = !0;
    },
    cloneNowShown: function() {
      At = !1;
    },
    dispatchSortableEvent: function(g) {
      et({
        sortable: t,
        name: g,
        originalEvent: o
      });
    }
  }, r));
};
function et(e) {
  tr(kt({
    putSortable: Ye,
    cloneEl: Fe,
    targetEl: le,
    rootEl: Ne,
    oldIndex: oa,
    oldDraggableIndex: ka,
    newIndex: it,
    newDraggableIndex: Ut
  }, e));
}
var le, Le, be, Ne, Kt, za, Fe, At, oa, it, ka, Ut, Na, Ye, ea = !1, Za = !1, Qa = [], qt, ct, bl, yl, wo, $o, fa, _t, wa, $a = !1, Ma = !1, ja, _e, kl = [], Rl = !1, _a = [], ol = typeof document < "u", Fa = Ql, Vo = Ia || Tt ? "cssFloat" : "float", lr = ol && !Ko && !Ql && "draggable" in document.createElement("div"), ei = (function() {
  if (ol) {
    if (Tt)
      return !1;
    var e = document.createElement("x");
    return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
  }
})(), ti = function(a, t) {
  var l = me(a), o = parseInt(l.width) - parseInt(l.paddingLeft) - parseInt(l.paddingRight) - parseInt(l.borderLeftWidth) - parseInt(l.borderRightWidth), r = ra(a, 0, t), c = ra(a, 1, t), g = r && me(r), b = c && me(c), v = g && parseInt(g.marginLeft) + parseInt(g.marginRight) + qe(r).width, h = b && parseInt(b.marginLeft) + parseInt(b.marginRight) + qe(c).width;
  if (l.display === "flex")
    return l.flexDirection === "column" || l.flexDirection === "column-reverse" ? "vertical" : "horizontal";
  if (l.display === "grid")
    return l.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
  if (r && g.float && g.float !== "none") {
    var d = g.float === "left" ? "left" : "right";
    return c && (b.clear === "both" || b.clear === d) ? "vertical" : "horizontal";
  }
  return r && (g.display === "block" || g.display === "flex" || g.display === "table" || g.display === "grid" || v >= o && l[Vo] === "none" || c && l[Vo] === "none" && v + h > o) ? "vertical" : "horizontal";
}, or = function(a, t, l) {
  var o = l ? a.left : a.top, r = l ? a.right : a.bottom, c = l ? a.width : a.height, g = l ? t.left : t.top, b = l ? t.right : t.bottom, v = l ? t.width : t.height;
  return o === g || r === b || o + c / 2 === g + v / 2;
}, ir = function(a, t) {
  var l;
  return Qa.some(function(o) {
    var r = o[at].options.emptyInsertThreshold;
    if (!(!r || _l(o))) {
      var c = qe(o), g = a >= c.left - r && a <= c.right + r, b = t >= c.top - r && t <= c.bottom + r;
      if (g && b)
        return l = o;
    }
  }), l;
}, ai = function(a) {
  function t(r, c) {
    return function(g, b, v, h) {
      var d = g.options.group.name && b.options.group.name && g.options.group.name === b.options.group.name;
      if (r == null && (c || d))
        return !0;
      if (r == null || r === !1)
        return !1;
      if (c && r === "clone")
        return r;
      if (typeof r == "function")
        return t(r(g, b, v, h), c)(g, b, v, h);
      var m = (c ? g : b).options.group.name;
      return r === !0 || typeof r == "string" && r === m || r.join && r.indexOf(m) > -1;
    };
  }
  var l = {}, o = a.group;
  (!o || Ol(o) != "object") && (o = {
    name: o
  }), l.name = o.name, l.checkPull = t(o.pull, !0), l.checkPut = t(o.put), l.revertClone = o.revertClone, a.group = l;
}, li = function() {
  !ei && be && me(be, "display", "none");
}, oi = function() {
  !ei && be && me(be, "display", "");
};
ol && !Ko && document.addEventListener("click", function(e) {
  if (Za)
    return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), Za = !1, !1;
}, !0);
var Wt = function(a) {
  if (le) {
    a = a.touches ? a.touches[0] : a;
    var t = ir(a.clientX, a.clientY);
    if (t) {
      var l = {};
      for (var o in a)
        a.hasOwnProperty(o) && (l[o] = a[o]);
      l.target = l.rootEl = t, l.preventDefault = void 0, l.stopPropagation = void 0, t[at]._onDragOver(l);
    }
  }
}, nr = function(a) {
  le && le.parentNode[at]._isOutsideThisEl(a.target);
};
function pe(e, a) {
  if (!(e && e.nodeType && e.nodeType === 1))
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(e));
  this.el = e, this.options = a = St({}, a), e[at] = this;
  var t = {
    group: null,
    sort: !0,
    disabled: !1,
    store: null,
    handle: null,
    draggable: /^[uo]l$/i.test(e.nodeName) ? ">li" : ">*",
    swapThreshold: 1,
    // percentage; 0 <= x <= 1
    invertSwap: !1,
    // invert always
    invertedSwapThreshold: null,
    // will be set to same as swapThreshold if default
    removeCloneOnHide: !0,
    direction: function() {
      return ti(e, this.options);
    },
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    dragClass: "sortable-drag",
    ignore: "a, img",
    filter: null,
    preventOnFilter: !0,
    animation: 0,
    easing: null,
    setData: function(c, g) {
      c.setData("Text", g.textContent);
    },
    dropBubble: !1,
    dragoverBubble: !1,
    dataIdAttr: "data-id",
    delay: 0,
    delayOnTouchOnly: !1,
    touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
    forceFallback: !1,
    fallbackClass: "sortable-fallback",
    fallbackOnBody: !1,
    fallbackTolerance: 0,
    fallbackOffset: {
      x: 0,
      y: 0
    },
    // Disabled on Safari: #1571; Enabled on Safari IOS: #2244
    supportPointer: pe.supportPointer !== !1 && "PointerEvent" in window && (!ba || Ql),
    emptyInsertThreshold: 5
  };
  Da.initializePlugins(this, e, t);
  for (var l in t)
    !(l in a) && (a[l] = t[l]);
  ai(a);
  for (var o in this)
    o.charAt(0) === "_" && typeof this[o] == "function" && (this[o] = this[o].bind(this));
  this.nativeDraggable = a.forceFallback ? !1 : lr, this.nativeDraggable && (this.options.touchStartThreshold = 1), a.supportPointer ? De(e, "pointerdown", this._onTapStart) : (De(e, "mousedown", this._onTapStart), De(e, "touchstart", this._onTapStart)), this.nativeDraggable && (De(e, "dragover", this), De(e, "dragenter", this)), Qa.push(this.el), a.store && a.store.get && this.sort(a.store.get(this) || []), St(this, Qs());
}
pe.prototype = /** @lends Sortable.prototype */
{
  constructor: pe,
  _isOutsideThisEl: function(a) {
    !this.el.contains(a) && a !== this.el && (_t = null);
  },
  _getDirection: function(a, t) {
    return typeof this.options.direction == "function" ? this.options.direction.call(this, a, t, le) : this.options.direction;
  },
  _onTapStart: function(a) {
    if (a.cancelable) {
      var t = this, l = this.el, o = this.options, r = o.preventOnFilter, c = a.type, g = a.touches && a.touches[0] || a.pointerType && a.pointerType === "touch" && a, b = (g || a).target, v = a.target.shadowRoot && (a.path && a.path[0] || a.composedPath && a.composedPath()[0]) || b, h = o.filter;
      if (mr(l), !le && !(/mousedown|pointerdown/.test(c) && a.button !== 0 || o.disabled) && !v.isContentEditable && !(!this.nativeDraggable && ba && b && b.tagName.toUpperCase() === "SELECT") && (b = ft(b, o.draggable, l, !1), !(b && b.animated) && za !== b)) {
        if (oa = st(b), ka = st(b, o.draggable), typeof h == "function") {
          if (h.call(this, a, b, this)) {
            et({
              sortable: t,
              rootEl: v,
              name: "filter",
              targetEl: b,
              toEl: l,
              fromEl: l
            }), tt("filter", t, {
              evt: a
            }), r && a.preventDefault();
            return;
          }
        } else if (h && (h = h.split(",").some(function(d) {
          if (d = ft(v, d.trim(), l, !1), d)
            return et({
              sortable: t,
              rootEl: d,
              name: "filter",
              targetEl: b,
              fromEl: l,
              toEl: l
            }), tt("filter", t, {
              evt: a
            }), !0;
        }), h)) {
          r && a.preventDefault();
          return;
        }
        o.handle && !ft(v, o.handle, l, !1) || this._prepareDragStart(a, g, b);
      }
    }
  },
  _prepareDragStart: function(a, t, l) {
    var o = this, r = o.el, c = o.options, g = r.ownerDocument, b;
    if (l && !le && l.parentNode === r) {
      var v = qe(l);
      if (Ne = r, le = l, Le = le.parentNode, Kt = le.nextSibling, za = l, Na = c.group, pe.dragged = le, qt = {
        target: le,
        clientX: (t || a).clientX,
        clientY: (t || a).clientY
      }, wo = qt.clientX - v.left, $o = qt.clientY - v.top, this._lastX = (t || a).clientX, this._lastY = (t || a).clientY, le.style["will-change"] = "all", b = function() {
        if (tt("delayEnded", o, {
          evt: a
        }), pe.eventCanceled) {
          o._onDrop();
          return;
        }
        o._disableDelayedDragEvents(), !ho && o.nativeDraggable && (le.draggable = !0), o._triggerDragStart(a, t), et({
          sortable: o,
          name: "choose",
          originalEvent: a
        }), ot(le, c.chosenClass, !0);
      }, c.ignore.split(",").forEach(function(h) {
        Yo(le, h.trim(), wl);
      }), De(g, "dragover", Wt), De(g, "mousemove", Wt), De(g, "touchmove", Wt), c.supportPointer ? (De(g, "pointerup", o._onDrop), !this.nativeDraggable && De(g, "pointercancel", o._onDrop)) : (De(g, "mouseup", o._onDrop), De(g, "touchend", o._onDrop), De(g, "touchcancel", o._onDrop)), ho && this.nativeDraggable && (this.options.touchStartThreshold = 4, le.draggable = !0), tt("delayStart", this, {
        evt: a
      }), c.delay && (!c.delayOnTouchOnly || t) && (!this.nativeDraggable || !(Ia || Tt))) {
        if (pe.eventCanceled) {
          this._onDrop();
          return;
        }
        c.supportPointer ? (De(g, "pointerup", o._disableDelayedDrag), De(g, "pointercancel", o._disableDelayedDrag)) : (De(g, "mouseup", o._disableDelayedDrag), De(g, "touchend", o._disableDelayedDrag), De(g, "touchcancel", o._disableDelayedDrag)), De(g, "mousemove", o._delayedDragTouchMoveHandler), De(g, "touchmove", o._delayedDragTouchMoveHandler), c.supportPointer && De(g, "pointermove", o._delayedDragTouchMoveHandler), o._dragStartTimer = setTimeout(b, c.delay);
      } else
        b();
    }
  },
  _delayedDragTouchMoveHandler: function(a) {
    var t = a.touches ? a.touches[0] : a;
    Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
  },
  _disableDelayedDrag: function() {
    le && wl(le), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function() {
    var a = this.el.ownerDocument;
    Te(a, "mouseup", this._disableDelayedDrag), Te(a, "touchend", this._disableDelayedDrag), Te(a, "touchcancel", this._disableDelayedDrag), Te(a, "pointerup", this._disableDelayedDrag), Te(a, "pointercancel", this._disableDelayedDrag), Te(a, "mousemove", this._delayedDragTouchMoveHandler), Te(a, "touchmove", this._delayedDragTouchMoveHandler), Te(a, "pointermove", this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function(a, t) {
    t = t || a.pointerType == "touch" && a, !this.nativeDraggable || t ? this.options.supportPointer ? De(document, "pointermove", this._onTouchMove) : t ? De(document, "touchmove", this._onTouchMove) : De(document, "mousemove", this._onTouchMove) : (De(le, "dragend", this), De(Ne, "dragstart", this._onDragStart));
    try {
      document.selection ? qa(function() {
        document.selection.empty();
      }) : window.getSelection().removeAllRanges();
    } catch {
    }
  },
  _dragStarted: function(a, t) {
    if (ea = !1, Ne && le) {
      tt("dragStarted", this, {
        evt: t
      }), this.nativeDraggable && De(document, "dragover", nr);
      var l = this.options;
      !a && ot(le, l.dragClass, !1), ot(le, l.ghostClass, !0), pe.active = this, a && this._appendGhost(), et({
        sortable: this,
        name: "start",
        originalEvent: t
      });
    } else
      this._nulling();
  },
  _emulateDragOver: function() {
    if (ct) {
      this._lastX = ct.clientX, this._lastY = ct.clientY, li();
      for (var a = document.elementFromPoint(ct.clientX, ct.clientY), t = a; a && a.shadowRoot && (a = a.shadowRoot.elementFromPoint(ct.clientX, ct.clientY), a !== t); )
        t = a;
      if (le.parentNode[at]._isOutsideThisEl(a), t)
        do {
          if (t[at]) {
            var l = void 0;
            if (l = t[at]._onDragOver({
              clientX: ct.clientX,
              clientY: ct.clientY,
              target: a,
              rootEl: t
            }), l && !this.options.dragoverBubble)
              break;
          }
          a = t;
        } while (t = Jo(t));
      oi();
    }
  },
  _onTouchMove: function(a) {
    if (qt) {
      var t = this.options, l = t.fallbackTolerance, o = t.fallbackOffset, r = a.touches ? a.touches[0] : a, c = be && na(be, !0), g = be && c && c.a, b = be && c && c.d, v = Fa && _e && ko(_e), h = (r.clientX - qt.clientX + o.x) / (g || 1) + (v ? v[0] - kl[0] : 0) / (g || 1), d = (r.clientY - qt.clientY + o.y) / (b || 1) + (v ? v[1] - kl[1] : 0) / (b || 1);
      if (!pe.active && !ea) {
        if (l && Math.max(Math.abs(r.clientX - this._lastX), Math.abs(r.clientY - this._lastY)) < l)
          return;
        this._onDragStart(a, !0);
      }
      if (be) {
        c ? (c.e += h - (bl || 0), c.f += d - (yl || 0)) : c = {
          a: 1,
          b: 0,
          c: 0,
          d: 1,
          e: h,
          f: d
        };
        var m = "matrix(".concat(c.a, ",").concat(c.b, ",").concat(c.c, ",").concat(c.d, ",").concat(c.e, ",").concat(c.f, ")");
        me(be, "webkitTransform", m), me(be, "mozTransform", m), me(be, "msTransform", m), me(be, "transform", m), bl = h, yl = d, ct = r;
      }
      a.cancelable && a.preventDefault();
    }
  },
  _appendGhost: function() {
    if (!be) {
      var a = this.options.fallbackOnBody ? document.body : Ne, t = qe(le, !0, Fa, !0, a), l = this.options;
      if (Fa) {
        for (_e = a; me(_e, "position") === "static" && me(_e, "transform") === "none" && _e !== document; )
          _e = _e.parentNode;
        _e !== document.body && _e !== document.documentElement ? (_e === document && (_e = yt()), t.top += _e.scrollTop, t.left += _e.scrollLeft) : _e = yt(), kl = ko(_e);
      }
      be = le.cloneNode(!0), ot(be, l.ghostClass, !1), ot(be, l.fallbackClass, !0), ot(be, l.dragClass, !0), me(be, "transition", ""), me(be, "transform", ""), me(be, "box-sizing", "border-box"), me(be, "margin", 0), me(be, "top", t.top), me(be, "left", t.left), me(be, "width", t.width), me(be, "height", t.height), me(be, "opacity", "0.8"), me(be, "position", Fa ? "absolute" : "fixed"), me(be, "zIndex", "100000"), me(be, "pointerEvents", "none"), pe.ghost = be, a.appendChild(be), me(be, "transform-origin", wo / parseInt(be.style.width) * 100 + "% " + $o / parseInt(be.style.height) * 100 + "%");
    }
  },
  _onDragStart: function(a, t) {
    var l = this, o = a.dataTransfer, r = l.options;
    if (tt("dragStart", this, {
      evt: a
    }), pe.eventCanceled) {
      this._onDrop();
      return;
    }
    tt("setupClone", this), pe.eventCanceled || (Fe = Qo(le), Fe.removeAttribute("id"), Fe.draggable = !1, Fe.style["will-change"] = "", this._hideClone(), ot(Fe, this.options.chosenClass, !1), pe.clone = Fe), l.cloneId = qa(function() {
      tt("clone", l), !pe.eventCanceled && (l.options.removeCloneOnHide || Ne.insertBefore(Fe, le), l._hideClone(), et({
        sortable: l,
        name: "clone"
      }));
    }), !t && ot(le, r.dragClass, !0), t ? (Za = !0, l._loopId = setInterval(l._emulateDragOver, 50)) : (Te(document, "mouseup", l._onDrop), Te(document, "touchend", l._onDrop), Te(document, "touchcancel", l._onDrop), o && (o.effectAllowed = "move", r.setData && r.setData.call(l, o, le)), De(document, "drop", l), me(le, "transform", "translateZ(0)")), ea = !0, l._dragStartId = qa(l._dragStarted.bind(l, t, a)), De(document, "selectstart", l), fa = !0, window.getSelection().removeAllRanges(), ba && me(document.body, "user-select", "none");
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function(a) {
    var t = this.el, l = a.target, o, r, c, g = this.options, b = g.group, v = pe.active, h = Na === b, d = g.sort, m = Ye || v, u, y = this, p = !1;
    if (Rl) return;
    function w(xe, Ue) {
      tt(xe, y, kt({
        evt: a,
        isOwner: h,
        axis: u ? "vertical" : "horizontal",
        revert: c,
        dragRect: o,
        targetRect: r,
        canSort: d,
        fromSortable: m,
        target: l,
        completed: x,
        onMove: function(Se, we) {
          return La(Ne, t, le, o, Se, qe(Se), a, we);
        },
        changed: O
      }, Ue));
    }
    function I() {
      w("dragOverAnimationCapture"), y.captureAnimationState(), y !== m && m.captureAnimationState();
    }
    function x(xe) {
      return w("dragOverCompleted", {
        insertion: xe
      }), xe && (h ? v._hideClone() : v._showClone(y), y !== m && (ot(le, Ye ? Ye.options.ghostClass : v.options.ghostClass, !1), ot(le, g.ghostClass, !0)), Ye !== y && y !== pe.active ? Ye = y : y === pe.active && Ye && (Ye = null), m === y && (y._ignoreWhileAnimating = l), y.animateAll(function() {
        w("dragOverAnimationComplete"), y._ignoreWhileAnimating = null;
      }), y !== m && (m.animateAll(), m._ignoreWhileAnimating = null)), (l === le && !le.animated || l === t && !l.animated) && (_t = null), !g.dragoverBubble && !a.rootEl && l !== document && (le.parentNode[at]._isOutsideThisEl(a.target), !xe && Wt(a)), !g.dragoverBubble && a.stopPropagation && a.stopPropagation(), p = !0;
    }
    function O() {
      it = st(le), Ut = st(le, g.draggable), et({
        sortable: y,
        name: "change",
        toEl: t,
        newIndex: it,
        newDraggableIndex: Ut,
        originalEvent: a
      });
    }
    if (a.preventDefault !== void 0 && a.cancelable && a.preventDefault(), l = ft(l, g.draggable, t, !0), w("dragOver"), pe.eventCanceled) return p;
    if (le.contains(a.target) || l.animated && l.animatingX && l.animatingY || y._ignoreWhileAnimating === l)
      return x(!1);
    if (Za = !1, v && !g.disabled && (h ? d || (c = Le !== Ne) : Ye === this || (this.lastPutMode = Na.checkPull(this, v, le, a)) && b.checkPut(this, v, le, a))) {
      if (u = this._getDirection(a, l) === "vertical", o = qe(le), w("dragOverValid"), pe.eventCanceled) return p;
      if (c)
        return Le = Ne, I(), this._hideClone(), w("revert"), pe.eventCanceled || (Kt ? Ne.insertBefore(le, Kt) : Ne.appendChild(le)), x(!0);
      var R = _l(t, g.draggable);
      if (!R || ur(a, u, this) && !R.animated) {
        if (R === le)
          return x(!1);
        if (R && t === a.target && (l = R), l && (r = qe(l)), La(Ne, t, le, o, l, r, a, !!l) !== !1)
          return I(), R && R.nextSibling ? t.insertBefore(le, R.nextSibling) : t.appendChild(le), Le = t, O(), x(!0);
      } else if (R && dr(a, u, this)) {
        var q = ra(t, 0, g, !0);
        if (q === le)
          return x(!1);
        if (l = q, r = qe(l), La(Ne, t, le, o, l, r, a, !1) !== !1)
          return I(), t.insertBefore(le, q), Le = t, O(), x(!0);
      } else if (l.parentNode === t) {
        r = qe(l);
        var ae = 0, X, oe = le.parentNode !== t, re = !or(le.animated && le.toRect || o, l.animated && l.toRect || r, u), de = u ? "top" : "left", ue = yo(l, "top", "top") || yo(le, "top", "top"), te = ue ? ue.scrollTop : void 0;
        _t !== l && (X = r[de], $a = !1, Ma = !re && g.invertSwap || oe), ae = cr(a, l, r, u, re ? 1 : g.swapThreshold, g.invertedSwapThreshold == null ? g.swapThreshold : g.invertedSwapThreshold, Ma, _t === l);
        var M;
        if (ae !== 0) {
          var _ = st(le);
          do
            _ -= ae, M = Le.children[_];
          while (M && (me(M, "display") === "none" || M === be));
        }
        if (ae === 0 || M === l)
          return x(!1);
        _t = l, wa = ae;
        var L = l.nextElementSibling, ee = !1;
        ee = ae === 1;
        var he = La(Ne, t, le, o, l, r, a, ee);
        if (he !== !1)
          return (he === 1 || he === -1) && (ee = he === 1), Rl = !0, setTimeout(rr, 30), I(), ee && !L ? t.appendChild(le) : l.parentNode.insertBefore(le, ee ? L : l), ue && Zo(ue, 0, te - ue.scrollTop), Le = le.parentNode, X !== void 0 && !Ma && (ja = Math.abs(X - qe(l)[de])), O(), x(!0);
      }
      if (t.contains(le))
        return x(!1);
    }
    return !1;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function() {
    Te(document, "mousemove", this._onTouchMove), Te(document, "touchmove", this._onTouchMove), Te(document, "pointermove", this._onTouchMove), Te(document, "dragover", Wt), Te(document, "mousemove", Wt), Te(document, "touchmove", Wt);
  },
  _offUpEvents: function() {
    var a = this.el.ownerDocument;
    Te(a, "mouseup", this._onDrop), Te(a, "touchend", this._onDrop), Te(a, "pointerup", this._onDrop), Te(a, "pointercancel", this._onDrop), Te(a, "touchcancel", this._onDrop), Te(document, "selectstart", this);
  },
  _onDrop: function(a) {
    var t = this.el, l = this.options;
    if (it = st(le), Ut = st(le, l.draggable), tt("drop", this, {
      evt: a
    }), Le = le && le.parentNode, it = st(le), Ut = st(le, l.draggable), pe.eventCanceled) {
      this._nulling();
      return;
    }
    ea = !1, Ma = !1, $a = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), Pl(this.cloneId), Pl(this._dragStartId), this.nativeDraggable && (Te(document, "drop", this), Te(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), ba && me(document.body, "user-select", ""), me(le, "transform", ""), a && (fa && (a.cancelable && a.preventDefault(), !l.dropBubble && a.stopPropagation()), be && be.parentNode && be.parentNode.removeChild(be), (Ne === Le || Ye && Ye.lastPutMode !== "clone") && Fe && Fe.parentNode && Fe.parentNode.removeChild(Fe), le && (this.nativeDraggable && Te(le, "dragend", this), wl(le), le.style["will-change"] = "", fa && !ea && ot(le, Ye ? Ye.options.ghostClass : this.options.ghostClass, !1), ot(le, this.options.chosenClass, !1), et({
      sortable: this,
      name: "unchoose",
      toEl: Le,
      newIndex: null,
      newDraggableIndex: null,
      originalEvent: a
    }), Ne !== Le ? (it >= 0 && (et({
      rootEl: Le,
      name: "add",
      toEl: Le,
      fromEl: Ne,
      originalEvent: a
    }), et({
      sortable: this,
      name: "remove",
      toEl: Le,
      originalEvent: a
    }), et({
      rootEl: Le,
      name: "sort",
      toEl: Le,
      fromEl: Ne,
      originalEvent: a
    }), et({
      sortable: this,
      name: "sort",
      toEl: Le,
      originalEvent: a
    })), Ye && Ye.save()) : it !== oa && it >= 0 && (et({
      sortable: this,
      name: "update",
      toEl: Le,
      originalEvent: a
    }), et({
      sortable: this,
      name: "sort",
      toEl: Le,
      originalEvent: a
    })), pe.active && ((it == null || it === -1) && (it = oa, Ut = ka), et({
      sortable: this,
      name: "end",
      toEl: Le,
      originalEvent: a
    }), this.save()))), this._nulling();
  },
  _nulling: function() {
    tt("nulling", this), Ne = le = Le = be = Kt = Fe = za = At = qt = ct = fa = it = Ut = oa = ka = _t = wa = Ye = Na = pe.dragged = pe.ghost = pe.clone = pe.active = null;
    var a = this.el;
    _a.forEach(function(t) {
      a.contains(t) && (t.checked = !0);
    }), _a.length = bl = yl = 0;
  },
  handleEvent: function(a) {
    switch (a.type) {
      case "drop":
      case "dragend":
        this._onDrop(a);
        break;
      case "dragenter":
      case "dragover":
        le && (this._onDragOver(a), sr(a));
        break;
      case "selectstart":
        a.preventDefault();
        break;
    }
  },
  /**
   * Serializes the item into an array of string.
   * @returns {String[]}
   */
  toArray: function() {
    for (var a = [], t, l = this.el.children, o = 0, r = l.length, c = this.options; o < r; o++)
      t = l[o], ft(t, c.draggable, this.el, !1) && a.push(t.getAttribute(c.dataIdAttr) || fr(t));
    return a;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function(a, t) {
    var l = {}, o = this.el;
    this.toArray().forEach(function(r, c) {
      var g = o.children[c];
      ft(g, this.options.draggable, o, !1) && (l[r] = g);
    }, this), t && this.captureAnimationState(), a.forEach(function(r) {
      l[r] && (o.removeChild(l[r]), o.appendChild(l[r]));
    }), t && this.animateAll();
  },
  /**
   * Save the current sorting
   */
  save: function() {
    var a = this.options.store;
    a && a.set && a.set(this);
  },
  /**
   * For each element in the set, get the first element that matches the selector by testing the element itself and traversing up through its ancestors in the DOM tree.
   * @param   {HTMLElement}  el
   * @param   {String}       [selector]  default: `options.draggable`
   * @returns {HTMLElement|null}
   */
  closest: function(a, t) {
    return ft(a, t || this.options.draggable, this.el, !1);
  },
  /**
   * Set/get option
   * @param   {string} name
   * @param   {*}      [value]
   * @returns {*}
   */
  option: function(a, t) {
    var l = this.options;
    if (t === void 0)
      return l[a];
    var o = Da.modifyOption(this, a, t);
    typeof o < "u" ? l[a] = o : l[a] = t, a === "group" && ai(l);
  },
  /**
   * Destroy
   */
  destroy: function() {
    tt("destroy", this);
    var a = this.el;
    a[at] = null, Te(a, "mousedown", this._onTapStart), Te(a, "touchstart", this._onTapStart), Te(a, "pointerdown", this._onTapStart), this.nativeDraggable && (Te(a, "dragover", this), Te(a, "dragenter", this)), Array.prototype.forEach.call(a.querySelectorAll("[draggable]"), function(t) {
      t.removeAttribute("draggable");
    }), this._onDrop(), this._disableDelayedDragEvents(), Qa.splice(Qa.indexOf(this.el), 1), this.el = a = null;
  },
  _hideClone: function() {
    if (!At) {
      if (tt("hideClone", this), pe.eventCanceled) return;
      me(Fe, "display", "none"), this.options.removeCloneOnHide && Fe.parentNode && Fe.parentNode.removeChild(Fe), At = !0;
    }
  },
  _showClone: function(a) {
    if (a.lastPutMode !== "clone") {
      this._hideClone();
      return;
    }
    if (At) {
      if (tt("showClone", this), pe.eventCanceled) return;
      le.parentNode == Ne && !this.options.group.revertClone ? Ne.insertBefore(Fe, le) : Kt ? Ne.insertBefore(Fe, Kt) : Ne.appendChild(Fe), this.options.group.revertClone && this.animate(le, Fe), me(Fe, "display", ""), At = !1;
    }
  }
};
function sr(e) {
  e.dataTransfer && (e.dataTransfer.dropEffect = "move"), e.cancelable && e.preventDefault();
}
function La(e, a, t, l, o, r, c, g) {
  var b, v = e[at], h = v.options.onMove, d;
  return window.CustomEvent && !Tt && !Ia ? b = new CustomEvent("move", {
    bubbles: !0,
    cancelable: !0
  }) : (b = document.createEvent("Event"), b.initEvent("move", !0, !0)), b.to = a, b.from = e, b.dragged = t, b.draggedRect = l, b.related = o || a, b.relatedRect = r || qe(a), b.willInsertAfter = g, b.originalEvent = c, e.dispatchEvent(b), h && (d = h.call(v, b, c)), d;
}
function wl(e) {
  e.draggable = !1;
}
function rr() {
  Rl = !1;
}
function dr(e, a, t) {
  var l = qe(ra(t.el, 0, t.options, !0)), o = _o(t.el, t.options, be), r = 10;
  return a ? e.clientX < o.left - r || e.clientY < l.top && e.clientX < l.right : e.clientY < o.top - r || e.clientY < l.bottom && e.clientX < l.left;
}
function ur(e, a, t) {
  var l = qe(_l(t.el, t.options.draggable)), o = _o(t.el, t.options, be), r = 10;
  return a ? e.clientX > o.right + r || e.clientY > l.bottom && e.clientX > l.left : e.clientY > o.bottom + r || e.clientX > l.right && e.clientY > l.top;
}
function cr(e, a, t, l, o, r, c, g) {
  var b = l ? e.clientY : e.clientX, v = l ? t.height : t.width, h = l ? t.top : t.left, d = l ? t.bottom : t.right, m = !1;
  if (!c) {
    if (g && ja < v * o) {
      if (!$a && (wa === 1 ? b > h + v * r / 2 : b < d - v * r / 2) && ($a = !0), $a)
        m = !0;
      else if (wa === 1 ? b < h + ja : b > d - ja)
        return -wa;
    } else if (b > h + v * (1 - o) / 2 && b < d - v * (1 - o) / 2)
      return vr(a);
  }
  return m = m || c, m && (b < h + v * r / 2 || b > d - v * r / 2) ? b > h + v / 2 ? 1 : -1 : 0;
}
function vr(e) {
  return st(le) < st(e) ? 1 : -1;
}
function fr(e) {
  for (var a = e.tagName + e.className + e.src + e.href + e.textContent, t = a.length, l = 0; t--; )
    l += a.charCodeAt(t);
  return l.toString(36);
}
function mr(e) {
  _a.length = 0;
  for (var a = e.getElementsByTagName("input"), t = a.length; t--; ) {
    var l = a[t];
    l.checked && _a.push(l);
  }
}
function qa(e) {
  return setTimeout(e, 0);
}
function Pl(e) {
  return clearTimeout(e);
}
ol && De(document, "touchmove", function(e) {
  (pe.active || ea) && e.cancelable && e.preventDefault();
});
pe.utils = {
  on: De,
  off: Te,
  css: me,
  find: Yo,
  is: function(a, t) {
    return !!ft(a, t, a, !1);
  },
  extend: Xs,
  throttle: Xo,
  closest: ft,
  toggleClass: ot,
  clone: Qo,
  index: st,
  nextTick: qa,
  cancelNextTick: Pl,
  detectDirection: ti,
  getChild: ra,
  expando: at
};
pe.get = function(e) {
  return e[at];
};
pe.mount = function() {
  for (var e = arguments.length, a = new Array(e), t = 0; t < e; t++)
    a[t] = arguments[t];
  a[0].constructor === Array && (a = a[0]), a.forEach(function(l) {
    if (!l.prototype || !l.prototype.constructor)
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(l));
    l.utils && (pe.utils = kt(kt({}, pe.utils), l.utils)), Da.mount(l);
  });
};
pe.create = function(e, a) {
  return new pe(e, a);
};
pe.version = Js;
var ze = [], ma, Nl, Ml = !1, $l, Vl, el, pa;
function pr() {
  function e() {
    this.defaults = {
      scroll: !0,
      forceAutoScrollFallback: !1,
      scrollSensitivity: 30,
      scrollSpeed: 10,
      bubbleScroll: !0
    };
    for (var a in this)
      a.charAt(0) === "_" && typeof this[a] == "function" && (this[a] = this[a].bind(this));
  }
  return e.prototype = {
    dragStarted: function(t) {
      var l = t.originalEvent;
      this.sortable.nativeDraggable ? De(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? De(document, "pointermove", this._handleFallbackAutoScroll) : l.touches ? De(document, "touchmove", this._handleFallbackAutoScroll) : De(document, "mousemove", this._handleFallbackAutoScroll);
    },
    dragOverCompleted: function(t) {
      var l = t.originalEvent;
      !this.options.dragOverBubble && !l.rootEl && this._handleAutoScroll(l);
    },
    drop: function() {
      this.sortable.nativeDraggable ? Te(document, "dragover", this._handleAutoScroll) : (Te(document, "pointermove", this._handleFallbackAutoScroll), Te(document, "touchmove", this._handleFallbackAutoScroll), Te(document, "mousemove", this._handleFallbackAutoScroll)), xo(), Wa(), Zs();
    },
    nulling: function() {
      el = Nl = ma = Ml = pa = $l = Vl = null, ze.length = 0;
    },
    _handleFallbackAutoScroll: function(t) {
      this._handleAutoScroll(t, !0);
    },
    _handleAutoScroll: function(t, l) {
      var o = this, r = (t.touches ? t.touches[0] : t).clientX, c = (t.touches ? t.touches[0] : t).clientY, g = document.elementFromPoint(r, c);
      if (el = t, l || this.options.forceAutoScrollFallback || Ia || Tt || ba) {
        xl(t, this.options, g, l);
        var b = Ot(g, !0);
        Ml && (!pa || r !== $l || c !== Vl) && (pa && xo(), pa = setInterval(function() {
          var v = Ot(document.elementFromPoint(r, c), !0);
          v !== b && (b = v, Wa()), xl(t, o.options, v, l);
        }, 10), $l = r, Vl = c);
      } else {
        if (!this.options.bubbleScroll || Ot(g, !0) === yt()) {
          Wa();
          return;
        }
        xl(t, this.options, Ot(g, !1), !1);
      }
    }
  }, St(e, {
    pluginName: "scroll",
    initializeByDefault: !0
  });
}
function Wa() {
  ze.forEach(function(e) {
    clearInterval(e.pid);
  }), ze = [];
}
function xo() {
  clearInterval(pa);
}
var xl = Xo(function(e, a, t, l) {
  if (a.scroll) {
    var o = (e.touches ? e.touches[0] : e).clientX, r = (e.touches ? e.touches[0] : e).clientY, c = a.scrollSensitivity, g = a.scrollSpeed, b = yt(), v = !1, h;
    Nl !== t && (Nl = t, Wa(), ma = a.scroll, h = a.scrollFn, ma === !0 && (ma = Ot(t, !0)));
    var d = 0, m = ma;
    do {
      var u = m, y = qe(u), p = y.top, w = y.bottom, I = y.left, x = y.right, O = y.width, R = y.height, q = void 0, ae = void 0, X = u.scrollWidth, oe = u.scrollHeight, re = me(u), de = u.scrollLeft, ue = u.scrollTop;
      u === b ? (q = O < X && (re.overflowX === "auto" || re.overflowX === "scroll" || re.overflowX === "visible"), ae = R < oe && (re.overflowY === "auto" || re.overflowY === "scroll" || re.overflowY === "visible")) : (q = O < X && (re.overflowX === "auto" || re.overflowX === "scroll"), ae = R < oe && (re.overflowY === "auto" || re.overflowY === "scroll"));
      var te = q && (Math.abs(x - o) <= c && de + O < X) - (Math.abs(I - o) <= c && !!de), M = ae && (Math.abs(w - r) <= c && ue + R < oe) - (Math.abs(p - r) <= c && !!ue);
      if (!ze[d])
        for (var _ = 0; _ <= d; _++)
          ze[_] || (ze[_] = {});
      (ze[d].vx != te || ze[d].vy != M || ze[d].el !== u) && (ze[d].el = u, ze[d].vx = te, ze[d].vy = M, clearInterval(ze[d].pid), (te != 0 || M != 0) && (v = !0, ze[d].pid = setInterval(function() {
        l && this.layer === 0 && pe.active._onTouchMove(el);
        var L = ze[this.layer].vy ? ze[this.layer].vy * g : 0, ee = ze[this.layer].vx ? ze[this.layer].vx * g : 0;
        typeof h == "function" && h.call(pe.dragged.parentNode[at], ee, L, e, el, ze[this.layer].el) !== "continue" || Zo(ze[this.layer].el, ee, L);
      }.bind({
        layer: d
      }), 24))), d++;
    } while (a.bubbleScroll && m !== b && (m = Ot(m, !1)));
    Ml = v;
  }
}, 30), ii = function(a) {
  var t = a.originalEvent, l = a.putSortable, o = a.dragEl, r = a.activeSortable, c = a.dispatchSortableEvent, g = a.hideGhostForTarget, b = a.unhideGhostForTarget;
  if (t) {
    var v = l || r;
    g();
    var h = t.changedTouches && t.changedTouches.length ? t.changedTouches[0] : t, d = document.elementFromPoint(h.clientX, h.clientY);
    b(), v && !v.el.contains(d) && (c("spill"), this.onSpill({
      dragEl: o,
      putSortable: l
    }));
  }
};
function eo() {
}
eo.prototype = {
  startIndex: null,
  dragStart: function(a) {
    var t = a.oldDraggableIndex;
    this.startIndex = t;
  },
  onSpill: function(a) {
    var t = a.dragEl, l = a.putSortable;
    this.sortable.captureAnimationState(), l && l.captureAnimationState();
    var o = ra(this.sortable.el, this.startIndex, this.options);
    o ? this.sortable.el.insertBefore(t, o) : this.sortable.el.appendChild(t), this.sortable.animateAll(), l && l.animateAll();
  },
  drop: ii
};
St(eo, {
  pluginName: "revertOnSpill"
});
function to() {
}
to.prototype = {
  onSpill: function(a) {
    var t = a.dragEl, l = a.putSortable, o = l || this.sortable;
    o.captureAnimationState(), t.parentNode && t.parentNode.removeChild(t), o.animateAll();
  },
  drop: ii
};
St(to, {
  pluginName: "removeOnSpill"
});
pe.mount(new pr());
pe.mount(to, eo);
function gr(e, a) {
  const t = e.oldDraggableIndex ?? e.oldIndex;
  e.item.remove();
  const l = [...e.from.children].filter((o) => o.matches(a));
  e.from.insertBefore(e.item, l[t ?? l.length] ?? null);
}
function ni(e) {
  const a = /* @__PURE__ */ new Map();
  function t(l) {
    a.get(l)?.destroy(), a.delete(l);
  }
  return wt(() => {
    for (const l of a.keys()) t(l);
  }), {
    mounted(l) {
      const o = l.querySelector(".work-field-builder") ?? l;
      a.set(l, new pe(o, {
        draggable: ".work-reorder-entry",
        handle: ".work-reorder-handle",
        forceFallback: !0,
        fallbackOnBody: !1,
        ghostClass: "work-drag-ghost",
        onEnd(r) {
          const c = r.oldDraggableIndex, g = r.newDraggableIndex;
          gr(r, ".work-reorder-entry"), c !== void 0 && g !== void 0 && c !== g && e(c, g);
        }
      }));
    },
    unmounted: t
  };
}
const hr = { class: "work-stack work-tight work-option-builder" }, br = { class: "work-stack work-tight" }, yr = { class: "work-stack work-tight work-small" }, kr = { class: "work-stack work-tight work-small" }, wr = { class: "work-stack work-tight" }, $r = { class: "work-stack work-tight work-small" }, Vr = { class: "work-row" }, xr = { class: "work-stack work-tight work-small" }, Cr = { class: "work-row" }, Sr = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Tr = { class: "work-add-option" }, Ir = {
  key: 0,
  class: "work-muted work-small"
}, Dr = /* @__PURE__ */ ge({
  __name: "OptionsEditor",
  props: {
    field: {}
  },
  emits: ["validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = "options:" + gt(), r = F(() => t.field.options ?? []), c = F(() => r.value.every((d, m) => !!d.id && r.value.findIndex((u) => u.id === d.id) === m));
    ye(c, (d) => l("validity", d, o), { immediate: !0 }), wt(() => l("validity", !0, o));
    function g(d, m) {
      Fo(r.value, d, m - d), r.value.forEach((u, y) => u.order = y);
    }
    const b = ni(g), v = ["primary", "success", "info", "warn", "danger", "secondary"];
    function h() {
      let d = r.value.length + 1;
      for (; r.value.some((m) => m.id === `option_${d}`); ) d++;
      (t.field.options ??= []).push({ id: `option_${d}`, label: "New option", order: r.value.length });
    }
    return (d, m) => (i(), f("section", hr, [
      m[4] || (m[4] = n("header", { class: "work-row" }, [
        n("h4", null, "Options"),
        n("span", { class: "work-muted work-small" }, "Renaming a choice keeps it selected on existing items."),
        n("span", { class: "work-spacer" })
      ], -1)),
      vt((i(), f("div", br, [
        (i(!0), f(Y, null, se(r.value, (u, y) => (i(), f("div", {
          key: y,
          class: "work-option-row work-reorder-entry"
        }, [
          k(s(Z), {
            type: "button",
            class: "work-icon-button work-reorder-handle",
            "aria-label": "Drag option; arrow keys reorder",
            onKeydown: [
              je(Pe((p) => g(y, y - 1), ["prevent"]), ["up"]),
              je(Pe((p) => g(y, y + 1), ["prevent"]), ["down"])
            ],
            severity: "secondary",
            text: "",
            size: "small"
          }, {
            default: j(() => [
              k(s(ce), {
                icon: "tabler:grip-vertical",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["onKeydown"]),
          n("label", yr, [
            m[0] || (m[0] = W("Label", -1)),
            k(s(Ie), {
              modelValue: u.label,
              "onUpdate:modelValue": (p) => u.label = p,
              "aria-label": "Option label"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          k(Me, {
            class: "work-disclosure",
            label: "Advanced"
          }, {
            default: j(() => [
              n("label", kr, [
                m[1] || (m[1] = W("Integration identifier", -1)),
                k(s(Ie), {
                  modelValue: u.id,
                  "onUpdate:modelValue": (p) => u.id = p,
                  class: "work-option-code",
                  required: "",
                  "aria-label": "Option ID"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ])
            ]),
            _: 2
          }, 1024),
          n("div", wr, [
            n("label", $r, [
              m[2] || (m[2] = W("Color", -1)),
              n("span", Vr, [
                n("span", {
                  class: dt(["work-color-swatch", "work-swatch-" + (u.color || "secondary")]),
                  "aria-hidden": "true"
                }, null, 2),
                k(s(fe), {
                  modelValue: u.color,
                  "onUpdate:modelValue": (p) => u.color = p,
                  "aria-label": "Option color",
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  optionDisabled: "disabled",
                  options: [{ label: "Default", value: void 0, disabled: !1 }, ...(v ?? []).map((p) => ({ label: p, value: p, disabled: !1 }))]
                }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
              ])
            ]),
            n("label", xr, [
              m[3] || (m[3] = W("Category", -1)),
              k(s(fe), {
                "model-value": u.category,
                "aria-label": "Option category",
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                showClear: "",
                options: ["triage", "backlog", ...s(Mo)].map((p) => ({ label: s(Nt)(p), value: p })),
                "onUpdate:modelValue": (p) => u.category = p || void 0
              }, null, 8, ["model-value", "options", "onUpdate:modelValue"])
            ])
          ]),
          n("div", Cr, [
            k(s(Z), {
              "aria-label": "Option earlier",
              severity: "secondary",
              size: "small",
              disabled: y === 0,
              onClick: (p) => g(y, y - 1),
              text: ""
            }, {
              default: j(() => [
                k(s(ce), {
                  icon: "tabler:arrow-up",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled", "onClick"]),
            k(s(Z), {
              "aria-label": "Option later",
              severity: "secondary",
              size: "small",
              disabled: y === r.value.length - 1,
              onClick: (p) => g(y, y + 1),
              text: ""
            }, {
              default: j(() => [
                k(s(ce), {
                  icon: "tabler:arrow-down",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled", "onClick"]),
            k(s(Z), {
              label: "Remove",
              "aria-label": "Remove option",
              severity: "secondary",
              text: "",
              size: "small",
              onClick: (p) => r.value.splice(y, 1)
            }, {
              icon: j(() => [
                k(s(ce), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["onClick"])
          ])
        ]))), 128)),
        c.value ? A("", !0) : (i(), f("p", Sr, "Each choice needs a unique integration identifier.")),
        n("div", Tr, [
          k(s(Z), {
            label: "Add option",
            severity: "secondary",
            size: "small",
            onClick: h,
            outlined: ""
          }, {
            icon: j(() => [
              k(s(ce), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ])
      ])), [
        [s(b)]
      ]),
      r.value.length ? A("", !0) : (i(), f("p", Ir, "Add the choices people can select for this field."))
    ]));
  }
}), Ur = {
  class: "work-stack",
  "aria-label": "Fields editor"
}, Ar = { class: "work-form-actions work-wrap" }, Er = { class: "work-stack work-tight" }, Or = {
  key: 0,
  class: "work-settings-card work-muted"
}, Rr = ["aria-label", "onKeydown"], Pr = { class: "work-muted work-small" }, Nr = {
  key: 0,
  class: "work-error work-small",
  role: "alert"
}, Mr = { class: "work-settings-grid work-field-properties" }, Fr = { class: "work-stack work-tight" }, Lr = { class: "work-stack work-tight" }, Br = { class: "work-stack work-tight" }, zr = {
  key: 1,
  class: "work-stack work-tight"
}, jr = ["schema", "config", "onConfigChanged", "onValidityChanged", "onVnodeBeforeUnmount"], qr = {
  key: 1,
  role: "alert",
  class: "kx-err"
}, Wr = {
  key: 2,
  role: "status",
  class: "work-muted work-small"
}, Gr = {
  key: 4,
  class: "work-stack work-tight"
}, Kr = {
  key: 5,
  class: "work-stack work-tight"
}, Hr = { class: "work-stack work-tight" }, Jr = { class: "work-stack work-tight" }, Yr = { class: "work-stack work-tight" }, Xr = { class: "work-stack work-tight" }, Zr = { class: "work-stack" }, Qr = { class: "work-stack work-tight" }, _r = { class: "work-stack work-tight" }, ed = { class: "work-stack work-tight work-field-history" }, td = { class: "work-settings-list" }, ad = { class: "work-settings-row" }, ld = { class: "work-settings-row" }, od = { class: "work-stack" }, id = { class: "work-stack" }, nd = /* @__PURE__ */ ge({
  __name: "FieldsEditor",
  props: {
    draft: {},
    compiled: {},
    guardRemoval: { type: Function },
    issues: {},
    boardId: {},
    installedTypes: {},
    itemType: {},
    createForItemType: { type: Boolean }
  },
  emits: ["validity", "update:itemType", "created", "cancel-creation"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => t.draft.fields ?? []), r = B("text"), c = B([]), g = F(() => (t.draft.item_types ?? []).map((C) => ({ value: C.id, label: C.title || Oe(C.id) }))), b = F(() => t.draft.item_types?.find((C) => C.id === t.itemType)), v = F(() => (t.compiled?.fields ?? []).filter((C) => C.plugin)), h = F(() => new Set(v.value.map((C) => C.code))), d = F(() => o.value.map((C, T) => ({ field: C, index: T })).filter(({ field: C }) => !h.value.has(C.code) && (!b.value || b.value.fields.includes(C.code)))), m = F(() => {
      const C = t.compiled?.item_types?.find((T) => T.id === b.value?.id);
      return v.value.filter((T) => !C || C.fields.includes(T.code));
    }), u = B(""), y = B({}), p = ni((C, T) => {
      const $ = d.value[C]?.index, P = d.value[T]?.index;
      $ !== void 0 && P !== void 0 && xe($, P - $);
    });
    function w(C) {
      return (t.draft.item_types ?? []).filter((T) => T.fields.includes(C)).map((T) => T.title || Oe(T.id));
    }
    async function I(C) {
      if (!u.value) {
        u.value = C.code;
        try {
          const T = await t.guardRemoval?.("fields", C.code);
          y.value[C.code] = T ?? "", T || Ta(t.draft, "fields", C.code);
        } finally {
          u.value = "";
        }
      }
    }
    const x = Object.entries({ text: "Text", int: "Whole number", dec: "Decimal number", quantity: "Measurement", bool: "Yes or no", time: "Date or time", ref: "Reference", record: "Structured data", option: "Choice", principal: "Person or group", item: "Work item", rank: "Order", rich_text: "Formatted text", formula: "Formula", rollup: "Related item calculation", counter: "Counter" }).map(([C, T]) => ({ value: C, label: T })), O = [{ label: "None", value: "none" }, { label: "Exact matches", value: "key" }, { label: "Numeric ranges", value: "number" }], R = ["int", "dec", "quantity"], q = F(() => new Map(t.installedTypes?.filter((C) => !x.some((T) => T.value === C.id)).map((C) => [C.id, C]))), ae = F(() => [...x, ...Array.from(q.value.values(), (C) => ({ value: C.id, label: C.title }))]), X = {}, oe = zo("wc-schema-form");
    ye(() => o.value.some((C) => ue(C)), (C) => {
      C && oe.load();
    }, { immediate: !0 });
    function re(C) {
      return C.type && C.type !== "value" ? C.type : C.form ?? "text";
    }
    function de(C) {
      return C.type ? q.value.get(C.type) : void 0;
    }
    function ue(C) {
      const T = de(C)?.config_schema;
      return T && Hl(T).length ? T : void 0;
    }
    function te(C) {
      const T = de(C);
      return !!T?.config_schema || ["dec", "quantity", "ref", "time", "record"].includes(T?.form ?? C.form ?? "") || !!C.config;
    }
    function M(C) {
      const T = de(C), $ = T?.form ?? C.form ?? "text";
      return O.filter(({ value: P }) => P === "none" || (!T?.indexes || T.indexes.includes(P)) && $ !== "record" && (P !== "number" || R.includes($) || C.type === "option"));
    }
    function _(C) {
      C.index && !M(C).some((T) => T.value === C.index) && delete C.index;
    }
    function L(C, T) {
      const $ = q.value.get(T);
      if ($) {
        if ($.id === C.type) return;
        C.type = $.id, C.form = $.form, delete C.options, delete C.config, _(C);
        return;
      }
      de(C) && delete C.config;
      const P = { option: "text", principal: "ref", item: "ref", rank: "text", rich_text: "text", formula: "int", rollup: "int", counter: "int" };
      P[T] ? (C.type = T, C.form = P[T]) : (delete C.type, C.form = T), T !== "option" ? delete C.options : C.options ??= [], T === "rich_text" && (C.config = { format: "json" }), _(C);
    }
    function ee(C, T) {
      C.form = T, _(C);
    }
    function he(C, T) {
      const $ = { ...C.config };
      T ? $.item_type = T : delete $.item_type, C.config = Object.keys($).length ? $ : void 0;
    }
    function xe(C, T) {
      Fo(o.value, C, T);
      for (const $ of t.draft.item_types ?? []) {
        const P = new Set($.fields), N = o.value.filter((U) => !h.value.has(U.code) && P.has(U.code)).map((U) => U.code);
        $.fields = [...N, ...$.fields.filter((U) => !N.includes(U))];
      }
    }
    function Ue(C, T, $) {
      const P = o.value.find((U) => U.code === C.code), N = { ...P?.access, [T]: $ };
      !N.read && !N.write ? t.draft.fields = o.value.filter((U) => U.code !== C.code) : P ? P.access = N : (t.draft.fields ??= []).push({ id: C.id, code: C.code, access: N });
    }
    function Ae(C, T) {
      try {
        Ni(t.draft, C, T.value), delete y.value[C.code];
      } catch ($) {
        y.value[C.code] = $.message, T.value = C.code;
      }
    }
    function Se() {
      r.value = "text", c.value = b.value ? [b.value.id] : [];
    }
    function we(C) {
      const T = C.normalize("NFKD").replace(/\p{Mark}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""), $ = (/^[a-z]/.test(T) ? T : `field_${T || "new"}`).slice(0, 40);
      let P = $, N = 2;
      for (; h.value.has(P) || o.value.some((V) => V.code === P); ) {
        const V = "_" + N++;
        P = $.slice(0, 40 - V.length) + V;
      }
      const U = { code: P, title: C, form: "text", cardinality: "one" };
      L(U, r.value), (t.draft.fields ??= []).push(U);
      for (const V of t.draft.item_types ?? []) c.value.includes(V.id) && V.fields.push(P);
      b.value && !c.value.includes(b.value.id) && l("update:itemType", ""), S.value = P, l("created");
    }
    const S = B("");
    return (C, T) => (i(), f("section", Ur, [
      n("div", Ar, [
        k(s(fe), {
          "model-value": b.value?.id ?? "",
          "aria-label": "Filter fields by item type",
          placeholder: "All item types",
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          options: [{ value: "", label: "All item types" }, ...g.value],
          "onUpdate:modelValue": T[0] || (T[0] = ($) => l("update:itemType", $))
        }, null, 8, ["model-value", "options"]),
        k(Ca, {
          action: "Add field",
          label: "Field name",
          maxlength: 255,
          regular: "",
          "open-on-entry": e.createForItemType,
          onOpen: Se,
          onAdd: we,
          onCancel: T[3] || (T[3] = ($) => l("cancel-creation"))
        }, {
          default: j(() => [
            n("label", Er, [
              T[6] || (T[6] = W("Kind", -1)),
              k(s(fe), {
                modelValue: r.value,
                "onUpdate:modelValue": T[1] || (T[1] = ($) => r.value = $),
                "aria-label": "New field kind",
                appendTo: "self",
                options: ae.value,
                optionLabel: "label",
                optionValue: "value"
              }, null, 8, ["modelValue", "options"])
            ]),
            g.value.length ? (i(), K(pt, {
              key: 0,
              label: "Show on item types",
              options: g.value,
              modelValue: c.value,
              "onUpdate:modelValue": T[2] || (T[2] = ($) => c.value = $)
            }, null, 8, ["options", "modelValue"])) : A("", !0)
          ]),
          _: 1
        }, 8, ["open-on-entry"])
      ]),
      !d.value.length && !m.value.length ? (i(), f("p", Or, "No fields here yet. Add a field to capture information.")) : A("", !0),
      vt((i(), K(Ya, {
        columns: "fields",
        count: d.value.length
      }, {
        default: j(() => [
          (i(!0), f(Y, null, se(d.value, ({ field: $, index: P }) => (i(), K(Ja, {
            "route-section": "fields",
            "route-id": $.code,
            title: s(Ke)($),
            "initial-open": S.value === $.code,
            kind: de($)?.title || s(x).find((N) => N.value === re($))?.label || s(Oe)(re($)),
            key: $.id ?? P,
            class: "work-field-row work-reorder-entry work-stack"
          }, {
            handle: j(() => [
              n("button", {
                type: "button",
                class: "kx-iconbtn kx-focus-outline work-reorder-handle",
                "aria-label": "Drag " + s(Ke)($) + " or use the arrow keys to reorder",
                onKeydown: [
                  je(Pe((N) => xe(P, -1), ["prevent"]), ["up"]),
                  je(Pe((N) => xe(P, 1), ["prevent"]), ["down"])
                ]
              }, [
                k(s(ce), {
                  icon: "tabler:grip-vertical",
                  "aria-hidden": "true"
                })
              ], 40, Rr)
            ]),
            flags: j(() => [
              $.track ? (i(), K(s(Xe), {
                key: 0,
                class: "kx-tag-sm",
                severity: "secondary",
                value: "Tracked"
              })) : A("", !0),
              $.intervals ? (i(), K(s(Xe), {
                key: 1,
                class: "kx-tag-sm",
                severity: "secondary",
                value: "Intervals"
              })) : A("", !0)
            ]),
            usage: j(() => [
              n("span", Pr, E(w($.code).length ? w($.code).join(", ") : "Unused"), 1)
            ]),
            actions: j(() => [
              k(s(Z), {
                "aria-label": "Move " + s(Ke)($) + " earlier",
                severity: "secondary",
                disabled: P === 0,
                onClick: (N) => xe(P, -1),
                text: "",
                size: "small"
              }, {
                default: j(() => [
                  k(s(ce), {
                    icon: "tabler:arrow-up",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"]),
              k(s(Z), {
                "aria-label": "Move " + s(Ke)($) + " later",
                severity: "secondary",
                disabled: P === o.value.length - 1,
                onClick: (N) => xe(P, 1),
                text: "",
                size: "small"
              }, {
                default: j(() => [
                  k(s(ce), {
                    icon: "tabler:arrow-down",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"])
            ]),
            default: j(() => [
              y.value[$.code] ? (i(), f("p", Nr, E(y.value[$.code]), 1)) : A("", !0),
              (i(!0), f(Y, null, se(e.issues?.filter((N) => N.code === $.code) ?? [], (N) => (i(), f("p", {
                key: N.what,
                class: "work-error work-small",
                role: "alert"
              }, E(s(al)(N)), 1))), 128)),
              n("div", Mr, [
                n("label", Fr, [
                  T[7] || (T[7] = W("Title", -1)),
                  k(s(Ie), {
                    modelValue: $.title,
                    "onUpdate:modelValue": (N) => $.title = N,
                    "aria-label": "Field title",
                    maxlength: "255",
                    placeholder: s(Ke)($)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                n("label", Lr, [
                  T[8] || (T[8] = W("Kind", -1)),
                  k(s(fe), {
                    "aria-label": "Kind",
                    "model-value": re($),
                    "onUpdate:modelValue": (N) => L($, N),
                    appendTo: "self",
                    options: ae.value,
                    optionLabel: "label",
                    optionValue: "value"
                  }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
                ]),
                n("label", Br, [
                  T[9] || (T[9] = W("Values allowed", -1)),
                  k(s(fe), {
                    "aria-label": "Values allowed",
                    "model-value": $.cardinality ?? "one",
                    "onUpdate:modelValue": (N) => $.cardinality = N,
                    appendTo: "self",
                    options: [{ label: "One value", value: "one" }, { label: "Multiple unique values", value: "set" }, { label: "Ordered values", value: "list" }],
                    optionLabel: "label",
                    optionValue: "value"
                  }, null, 8, ["model-value", "onUpdate:modelValue"])
                ])
              ]),
              $.type === "item" ? (i(), f("label", zr, [
                T[10] || (T[10] = W("Which items can be referenced? ", -1)),
                k(s(fe), {
                  "model-value": $.config?.item_type ?? "",
                  "aria-label": "Reference target",
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  options: [{ value: "", label: "Any item type" }, ...g.value],
                  "onUpdate:modelValue": (N) => he($, N)
                }, null, 8, ["model-value", "options", "onUpdate:modelValue"]),
                T[11] || (T[11] = n("span", { class: "work-muted work-small" }, "A reference stores the selected item as a value. To show a named relationship on both items, use Links.", -1))
              ])) : A("", !0),
              ue($) ? (i(), f(Y, { key: 2 }, [
                s(oe).state.value === "ready" ? (i(), f("wc-schema-form", {
                  key: $.type,
                  class: "work-config-widget",
                  schema: JSON.stringify(ue($)),
                  config: JSON.stringify($.config ?? X),
                  onConfigChanged: (N) => $.config = s(Ka)(N),
                  onValidityChanged: (N) => l("validity", "config-" + P, s(Ka)(N).valid),
                  onVnodeBeforeUnmount: (N) => l("validity", "config-" + P, !0)
                }, null, 40, jr)) : s(oe).state.value === "failed" ? (i(), f("p", qr, [
                  T[12] || (T[12] = W("The configuration form is unavailable. ", -1)),
                  k(s(Z), {
                    label: "Reload configuration form",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: T[4] || (T[4] = (N) => s(oe).load())
                  })
                ])) : (i(), f("p", Wr, "The configuration form is loading."))
              ], 64)) : A("", !0),
              $.type === "option" ? (i(), K(Dr, {
                key: 3,
                field: $,
                onValidity: T[5] || (T[5] = (N, U) => l("validity", U, N))
              }, null, 8, ["field"])) : A("", !0),
              $.type === "formula" || $.type === "rollup" ? (i(), f("label", Gr, [
                T[13] || (T[13] = W("Result type", -1)),
                k(s(fe), {
                  "model-value": $.form,
                  "onUpdate:modelValue": (N) => ee($, N),
                  "aria-label": "Result type",
                  options: s(x).slice(0, 8),
                  optionLabel: "label",
                  optionValue: "value",
                  appendTo: "self"
                }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
              ])) : A("", !0),
              $.type === "formula" ? (i(), f("label", Kr, [
                T[14] || (T[14] = W("Expression", -1)),
                k(s(Ie), {
                  modelValue: $.expression,
                  "onUpdate:modelValue": (N) => $.expression = N,
                  "aria-label": "Expression"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ])) : A("", !0),
              $.type === "rollup" ? (i(), f(Y, { key: 6 }, [
                n("label", Hr, [
                  T[15] || (T[15] = W("Of", -1)),
                  k(s(Ie), {
                    modelValue: $.of,
                    "onUpdate:modelValue": (N) => $.of = N,
                    "aria-label": "Related items"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                n("label", Jr, [
                  T[16] || (T[16] = W("Function", -1)),
                  k(s(Ie), {
                    modelValue: $.fn,
                    "onUpdate:modelValue": (N) => $.fn = N,
                    "aria-label": "Calculation"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                n("label", Yr, [
                  T[17] || (T[17] = W("Field", -1)),
                  k(s(Ie), {
                    modelValue: $.field,
                    "onUpdate:modelValue": (N) => $.field = N,
                    "aria-label": "Calculated field"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                n("label", Xr, [
                  T[18] || (T[18] = W("Order by", -1)),
                  k(s(fe), {
                    "model-value": $.by,
                    "aria-label": "Rollup order",
                    options: ["rank", "time"],
                    showClear: "",
                    appendTo: "self",
                    "onUpdate:modelValue": (N) => $.by = N || void 0
                  }, null, 8, ["model-value", "onUpdate:modelValue"])
                ]),
                k(Xl, {
                  modelValue: $.where,
                  "onUpdate:modelValue": (N) => $.where = N,
                  draft: e.draft,
                  "board-id": e.boardId,
                  label: "Include related items when",
                  onValidity: (N) => l("validity", "rollup-" + P, N)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "draft", "board-id", "onValidity"])
              ], 64)) : A("", !0),
              k(Me, {
                class: "work-disclosure",
                label: "Advanced field settings"
              }, {
                default: j(() => [
                  n("div", Zr, [
                    n("label", Qr, [
                      T[19] || (T[19] = W("Field identifier for integrations", -1)),
                      k(s(Ie), {
                        value: $.code,
                        "aria-label": "Field code",
                        required: "",
                        pattern: "[a-z][a-z0-9_]*",
                        onInput: (N) => Ae($, N.target)
                      }, null, 8, ["value", "onInput"])
                    ]),
                    n("label", _r, [
                      T[20] || (T[20] = W("Allow filters to use", -1)),
                      k(s(fe), {
                        "aria-label": "Allow filters to use",
                        "model-value": $.index ?? "none",
                        "onUpdate:modelValue": (N) => $.index = N,
                        appendTo: "self",
                        options: M($),
                        optionLabel: "label",
                        optionValue: "value"
                      }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
                    ]),
                    n("section", ed, [
                      T[23] || (T[23] = n("h4", { class: "work-group-title" }, "History", -1)),
                      n("div", td, [
                        n("div", ad, [
                          T[21] || (T[21] = n("div", { class: "work-row-main" }, [
                            n("strong", null, "Track changes"),
                            n("p", { class: "work-muted work-small" }, "Record each value change in the item history.")
                          ], -1)),
                          k(s(lt), {
                            modelValue: $.track,
                            "onUpdate:modelValue": (N) => $.track = N,
                            "aria-label": "Track changes"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        n("div", ld, [
                          T[22] || (T[22] = n("div", { class: "work-row-main" }, [
                            n("strong", null, "Track intervals"),
                            n("p", { class: "work-muted work-small" }, "Measure how long each value stays in effect.")
                          ], -1)),
                          k(s(lt), {
                            modelValue: $.intervals,
                            "onUpdate:modelValue": (N) => $.intervals = N,
                            "aria-label": "Track intervals"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ])
                      ])
                    ]),
                    !ue($) && te($) ? (i(), K(Mt, {
                      key: 0,
                      label: "Field configuration",
                      "model-value": $.config,
                      shape: "object",
                      "onUpdate:modelValue": (N) => $.config = N,
                      onValidity: (N) => l("validity", "config-" + P, N)
                    }, null, 8, ["model-value", "onUpdate:modelValue", "onValidity"])) : A("", !0),
                    n("section", od, [
                      T[24] || (T[24] = n("h4", { class: "work-group-title" }, "Access", -1)),
                      (i(), f(Y, null, se(["read", "write"], (N) => k(El, {
                        "board-id": e.boardId,
                        key: N,
                        label: N === "read" ? "Who can read" : "Who can edit",
                        "model-value": $.access?.[N],
                        "onUpdate:modelValue": (U) => $.access = { ...$.access, [N]: U },
                        onValidity: (U) => l("validity", "access-" + P + N, U)
                      }, null, 8, ["board-id", "label", "model-value", "onUpdate:modelValue", "onValidity"])), 64))
                    ]),
                    k(s(Z), {
                      label: "Remove field",
                      severity: "danger",
                      text: "",
                      disabled: !!u.value,
                      onClick: (N) => I($)
                    }, null, 8, ["disabled", "onClick"])
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, 1032, ["route-id", "title", "initial-open", "kind"]))), 128))
        ]),
        _: 1
      }, 8, ["count"])), [
        [s(p)]
      ]),
      m.value.length ? (i(), K(Ya, {
        key: 1,
        columns: "fields",
        count: m.value.length
      }, {
        default: j(() => [
          (i(!0), f(Y, null, se(m.value, ($) => (i(), K(Ja, {
            key: $.code,
            "route-section": "fields",
            "route-id": $.code,
            title: s(Ke)($),
            kind: "Plugin field"
          }, {
            default: j(() => [
              n("section", id, [
                T[25] || (T[25] = n("h4", { class: "work-group-title" }, "Board access", -1)),
                (i(), f(Y, null, se(["read", "write"], (P) => k(El, {
                  key: P,
                  "board-id": e.boardId,
                  label: P === "read" ? "Who can read" : "Who can edit",
                  "model-value": o.value.find((N) => N.code === $.code)?.access?.[P],
                  "onUpdate:modelValue": (N) => Ue($, P, N),
                  onValidity: (N) => l("validity", "plugin-access-" + $.code + P, N)
                }, null, 8, ["board-id", "label", "model-value", "onUpdate:modelValue", "onValidity"])), 64))
              ])
            ]),
            _: 2
          }, 1032, ["route-id", "title"]))), 128))
        ]),
        _: 1
      }, 8, ["count"])) : A("", !0)
    ]));
  }
}), sd = {
  class: "work-stack",
  "aria-label": "Item types editor"
}, rd = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, dd = { class: "work-definition-meta" }, ud = { class: "work-settings-grid" }, cd = { class: "work-stack work-tight" }, vd = { class: "work-stack work-tight" }, fd = {
  key: 0,
  class: "work-stack work-tight"
}, md = { key: 1 }, pd = { class: "work-stack work-tight" }, gd = { class: "work-stack" }, hd = { class: "work-stack work-tight" }, bd = {
  key: 0,
  class: "work-row work-wrap"
}, yd = { class: "work-stack work-tight" }, kd = {
  key: 1,
  class: "work-stack work-tight work-small"
}, wd = {
  key: 0,
  class: "kx-empty"
}, $d = /* @__PURE__ */ ge({
  __name: "TypesEditor",
  props: {
    draft: {},
    guardRemoval: { type: Function },
    issues: {}
  },
  emits: ["create-field", "create-workflow"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => t.draft.item_types ?? []), r = B(""), c = B(""), g = B("");
    function b(w) {
      const I = w.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""), x = /^[a-z]/.test(I) ? I : "type_" + (I || "new");
      let O = x.slice(0, 40), R = 2;
      for (; o.value.some((q) => q.id === O); ) {
        const q = "_" + R++;
        O = x.slice(0, 40 - q.length) + q;
      }
      return O;
    }
    function v(w) {
      const I = b(w);
      (t.draft.item_types ??= []).push({ id: I, title: w, process: t.draft.processes?.[0]?.id ?? "", fields: [] }), r.value = I;
    }
    function h(w, I) {
      const x = w.id;
      w.id = I;
      for (const O of o.value) O.parent_types && (O.parent_types = O.parent_types.map((R) => R === x ? I : R));
    }
    function d(w, I) {
      w.fields = I, w.inherit && (w.inherit = w.inherit.filter((x) => I.includes(x)));
    }
    function m(w) {
      return (w.parent_types ?? []).filter((I) => typeof I == "string");
    }
    function u(w, I, x) {
      w.parent_types = x && I.length ? [...I, !1] : I;
    }
    function y(w) {
      return o.value.filter((I) => I.id !== w.id && I.parent_types?.includes(w.id)).map((I) => I.title || Oe(I.id));
    }
    async function p(w) {
      if (!g.value) {
        if (y(w).length) {
          c.value = `${w.title || Oe(w.id)} is a parent type for ${y(w).join(", ")}. Remove those parent selections first.`;
          return;
        }
        g.value = w.id, c.value = "";
        try {
          const I = await t.guardRemoval?.("item_types", w.id);
          I ? c.value = I : Ta(t.draft, "item_types", w.id);
        } finally {
          g.value = "";
        }
      }
    }
    return (w, I) => (i(), f("section", sd, [
      c.value ? (i(), f("p", rd, E(c.value), 1)) : A("", !0),
      k(Ya, {
        columns: "types",
        count: o.value.length
      }, {
        default: j(() => [
          (i(!0), f(Y, null, se(o.value, (x, O) => (i(), K(Ja, {
            "route-section": "items",
            "route-id": x.id,
            "initial-open": r.value === x.id,
            title: x.title || s(Oe)(x.id),
            "kind-label": "Workflow",
            kind: e.draft.processes?.find((R) => R.id === x.process)?.name || s(Oe)(x.process),
            key: O,
            class: "work-type-card"
          }, {
            usage: j(() => [
              n("span", dd, [
                k(s(Xe), {
                  class: "kx-tag-sm",
                  severity: "secondary"
                }, {
                  default: j(() => [
                    W(E(x.fields.length) + " " + E(x.fields.length === 1 ? "field" : "fields"), 1)
                  ]),
                  _: 2
                }, 1024),
                y(x).length ? (i(), K(s(Xe), {
                  key: 0,
                  class: "kx-tag-sm",
                  severity: "secondary"
                }, {
                  default: j(() => [
                    W("Parent of " + E(y(x).join(", ")), 1)
                  ]),
                  _: 2
                }, 1024)) : A("", !0)
              ])
            ]),
            default: j(() => [
              (i(!0), f(Y, null, se(e.issues?.filter((R) => R.code === "item_type " + x.id) ?? [], (R) => (i(), f("p", {
                key: R.what,
                class: "work-error work-small",
                role: "alert"
              }, E(s(al)(R)), 1))), 128)),
              n("div", ud, [
                n("label", cd, [
                  I[0] || (I[0] = W("Title", -1)),
                  k(s(Ie), {
                    modelValue: x.title,
                    "onUpdate:modelValue": (R) => x.title = R,
                    placeholder: s(Oe)(x.id)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                n("div", vd, [
                  e.draft.processes?.length ? (i(), f("label", fd, [
                    I[1] || (I[1] = W(" Workflow ", -1)),
                    k(s(fe), {
                      modelValue: x.process,
                      "onUpdate:modelValue": (R) => x.process = R,
                      "aria-label": "Workflow",
                      required: "",
                      appendTo: "self",
                      optionLabel: "label",
                      optionValue: "value",
                      options: e.draft.processes.map((R) => ({ label: R.name || s(Oe)(R.id), value: R.id }))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                  ])) : (i(), f("span", md, "Workflow")),
                  n("div", null, [
                    k(s(Z), {
                      label: "Create a workflow",
                      type: "button",
                      text: "",
                      size: "small",
                      onClick: (R) => l("create-workflow", x, R)
                    }, null, 8, ["onClick"])
                  ])
                ])
              ]),
              n("div", pd, [
                k(pt, {
                  label: "Fields",
                  options: (e.draft.fields ?? []).map((R) => ({ value: R.code, label: s(Ke)(R) })),
                  "model-value": x.fields,
                  "onUpdate:modelValue": (R) => d(x, R)
                }, null, 8, ["options", "model-value", "onUpdate:modelValue"]),
                n("div", null, [
                  k(s(Z), {
                    label: "Create a field",
                    type: "button",
                    text: "",
                    size: "small",
                    onClick: (R) => l("create-field", x, R)
                  }, null, 8, ["onClick"])
                ])
              ]),
              k(Me, {
                class: "work-disclosure",
                label: "Advanced item type settings"
              }, {
                default: j(() => [
                  n("div", gd, [
                    n("label", hd, [
                      I[2] || (I[2] = W("Identifier", -1)),
                      k(s(Ie), {
                        value: x.id,
                        onChange: (R) => h(x, R.target.value),
                        required: "",
                        pattern: "[a-z][a-z0-9_]*"
                      }, null, 8, ["value", "onChange"])
                    ]),
                    I[6] || (I[6] = W()),
                    k(pt, {
                      label: "Parent types",
                      options: o.value.map((R) => ({ value: R.id, label: R.title || s(Oe)(R.id) })),
                      "model-value": m(x),
                      "onUpdate:modelValue": (R) => u(x, R, !!x.parent_types?.includes(!1))
                    }, null, 8, ["options", "model-value", "onUpdate:modelValue"]),
                    m(x).length ? (i(), f("label", bd, [
                      k(s(lt), {
                        "model-value": !!x.parent_types?.includes(!1),
                        "aria-label": "Allow top-level items",
                        "onUpdate:modelValue": (R) => u(x, m(x), R)
                      }, null, 8, ["model-value", "onUpdate:modelValue"]),
                      I[3] || (I[3] = W("Allow top-level items", -1))
                    ])) : A("", !0),
                    n("div", yd, [
                      k(pt, {
                        label: "Inherit from parent",
                        options: x.fields.map((R) => ({ value: R, label: s(Ke)(e.draft.fields?.find((q) => q.code === R) ?? { code: R }) })),
                        modelValue: x.inherit,
                        "onUpdate:modelValue": (R) => x.inherit = R
                      }, null, 8, ["options", "modelValue", "onUpdate:modelValue"]),
                      I[4] || (I[4] = n("p", { class: "work-muted work-small" }, "These fields resolve from the parent when this item has no own value.", -1))
                    ]),
                    m(x).length ? (i(), f("label", kd, [
                      I[5] || (I[5] = W("When the parent moves", -1)),
                      k(s(fe), {
                        modelValue: x.move_children,
                        "onUpdate:modelValue": (R) => x.move_children = R,
                        "aria-label": "When the parent moves",
                        appendTo: "self",
                        optionLabel: "label",
                        optionValue: "value",
                        optionDisabled: "disabled",
                        options: [{ label: "Default", value: void 0, disabled: !1 }, { label: "Move children", value: "move", disabled: !1 }, { label: "Refuse while children exist", value: "refuse", disabled: !1 }]
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ])) : A("", !0),
                    k(s(Z), {
                      label: "Remove type",
                      severity: "danger",
                      text: "",
                      disabled: !!g.value,
                      onClick: (R) => p(x)
                    }, null, 8, ["disabled", "onClick"])
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, 1032, ["route-id", "initial-open", "title", "kind"]))), 128)),
          o.value.length ? A("", !0) : (i(), f("p", wd, "Add a type for the work people create, such as a delivery task or customer request.")),
          k(Ca, {
            action: "Add item type",
            label: "Item type name",
            onAdd: v
          })
        ]),
        _: 1
      }, 8, ["count"])
    ]));
  }
}), Vd = ".work-process-canvas>svg{height:480px;width:100%}.work-process-canvas:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset)}.work-state-card{fill:var(--p-content-background);stroke:var(--p-content-border-color);stroke-width:1.5}.work-graph-node.work-selected .work-state-card{stroke:var(--p-primary-color);stroke-width:2.5;fill:color-mix(in srgb,var(--p-primary-color) 6%,var(--p-content-background))}.work-graph-node:focus-visible .work-state-card{stroke:var(--p-focus-ring-color);stroke-width:var(--p-focus-ring-width)}.work-process-canvas .work-edge-label{font-size:12px;fill:var(--p-text-color)}.work-process-canvas .work-edge-label-bg{fill:var(--p-content-background);stroke:var(--p-content-border-color);stroke-width:1}.work-edge-line{stroke:var(--p-primary-color);stroke-width:1.5}.work-edge-return .work-edge-line{stroke:var(--p-text-muted-color);stroke-dasharray:5 4}.work-graph-arrow{fill:context-stroke}.work-lane-line{fill:none;stroke:var(--p-text-muted-color);stroke-width:1.5;stroke-dasharray:2 4}.work-node-connector{fill:var(--p-content-background);stroke:var(--p-primary-color);stroke-width:1.5}.work-node-connector:hover,.work-node-connector:focus-visible,.work-node-connector[aria-pressed=true]{fill:var(--p-primary-color)}.work-any-transition:focus-visible text,.work-any-transition[aria-pressed=true] text{fill:var(--p-primary-color);text-decoration:underline}.work-process-legend{position:static;flex-wrap:wrap;padding:10px 16px;border-top:1px solid var(--p-content-border-color);background:var(--p-content-background)}@media(max-width:700px){.work-process-canvas>svg{height:420px}}.work-process-more{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 16px;border-top:1px solid var(--p-content-border-color);background:var(--p-content-background);color:var(--p-text-muted-color);font-size:12px}.work-process-canvas .work-graph-edge.work-selected .work-edge-label-bg{fill:var(--p-primary-color);stroke:var(--p-primary-color)}.work-process-canvas .work-graph-edge.work-selected .work-edge-label{fill:var(--p-primary-contrast-color)}", Co = /* @__PURE__ */ new WeakSet();
function xd(e) {
  const a = e.getRootNode();
  if (a instanceof ShadowRoot && !Co.has(a)) {
    const t = e.ownerDocument.createElement("style");
    t.textContent = Vd, a.append(t), Co.add(a);
  }
}
const si = 0.8;
function Cd(e, a, t) {
  const l = Math.min(1, a.width / e.width, a.height / e.height);
  if (l >= si) return { zoom: l, pan: { x: (e.width - a.width / l) / 2, y: (e.height - a.height / l) / 2 } };
  const o = e.nodes.find((c) => c.state.id === t) ?? e.nodes[0], r = Math.min(1, a.width / ((o?.width ?? 190) + 64));
  return { zoom: r, pan: o ? { x: e.direction === "TB" ? o.x - a.width / r / 2 : o.x - o.width / 2 - 32, y: e.direction === "TB" ? o.y - o.height / 2 - 32 : o.y - a.height / r / 2 } : { x: 0, y: 0 } };
}
const Sd = ["onKeydown"], Td = {
  key: 0,
  class: "work-process-instruction",
  role: "status"
}, Id = ["viewBox"], Dd = ["id"], Ud = ["d", "marker-end"], Ad = ["aria-label", "aria-pressed", "aria-keyshortcuts", "onKeydown", "onFocus", "onClick"], Ed = ["d"], Od = ["d", "marker-end"], Rd = ["x", "y", "width", "height"], Pd = ["x", "y"], Nd = ["x", "dy"], Md = ["aria-label", "aria-pressed", "onClick", "onKeydown", "onFocus", "onPointerup"], Fd = ["x", "y", "width", "height"], Ld = ["cx", "cy"], Bd = ["x", "y"], zd = ["x", "dy"], jd = ["x", "y"], qd = ["x", "dy"], Wd = {
  key: 0,
  class: "work-limit-text"
}, Gd = ["aria-label", "aria-pressed", "aria-keyshortcuts", "onFocus", "onKeydown", "onClick"], Kd = ["x", "y"], Hd = ["x", "dy"], Jd = ["cx", "cy", "aria-label", "aria-pressed", "onFocus", "onPointerdown", "onClick", "onKeydown"], Yd = ["d"], Xd = {
  key: 1,
  class: "work-process-more",
  role: "status"
}, Zd = { class: "work-process-legend" }, Qd = /* @__PURE__ */ ge({
  __name: "ProcessGraph",
  props: {
    process: {},
    draft: {},
    selectedState: {},
    selectedTransition: {},
    fitOnOpen: { type: Boolean }
  },
  emits: ["state", "transition", "connect", "removeTransition", "clear"],
  setup(e, { expose: a, emit: t }) {
    const l = e, o = t, r = gt().replace(/:/g, "_"), c = B(""), g = B(), b = B();
    let v;
    const h = B(900), d = B(!1), m = F(() => h.value < 700 ? 420 : 480), u = F(() => ln(l.process, l.draft, {
      width: h.value,
      height: m.value,
      direction: l.fitOnOpen ? "TB" : void 0
    })), y = B(1), p = B({ x: 0, y: 0 }), w = B({ x: 0, y: 0 }), I = F(() => {
      const V = Math.min(1, h.value / u.value.width);
      return l.fitOnOpen ? Math.max(si, V) : V;
    }), x = F(() => ({
      width: h.value,
      height: d.value ? Math.max(m.value, Math.ceil(u.value.height * I.value)) : m.value
    })), O = F(() => u.value.nodes.filter((V) => V.x - V.width / 2 >= p.value.x && V.x + V.width / 2 <= p.value.x + x.value.width / y.value && V.y - V.height / 2 >= p.value.y && V.y + V.height / 2 <= p.value.y + x.value.height / y.value).length);
    function R() {
      d.value = !1;
      const V = Cd(u.value, x.value, l.process.initial);
      y.value = V.zoom, p.value = V.pan;
    }
    const q = F(() => `${p.value.x} ${p.value.y} ${x.value.width / y.value} ${x.value.height / y.value}`), ae = F(() => u.value.nodes.find((V) => V.state.id === c.value));
    function X() {
      d.value = !0, y.value = I.value;
      const V = x.value.width / y.value, G = u.value.nodes.find((D) => D.state.id === l.process.initial);
      p.value = {
        x: u.value.width > V && G ? G.x - V / 2 : (u.value.width - V) / 2,
        y: 0
      };
    }
    function oe(V) {
      l.fitOnOpen && (d.value = !1);
      const G = Math.max(0.02, Math.min(3, y.value * V)), D = 1 / y.value - 1 / G;
      p.value = { x: p.value.x + x.value.width * D / 2, y: p.value.y + x.value.height * D / 2 }, y.value = G;
    }
    function re(V) {
      const G = x.value.width / y.value, D = x.value.height / y.value;
      (V.x - V.width / 2 < p.value.x || V.x + V.width / 2 > p.value.x + G || V.y - V.height / 2 < p.value.y || V.y + V.height / 2 > p.value.y + D) && (p.value = { x: V.x - G / 2, y: V.y - D / 2 });
    }
    function de() {
      const V = u.value.nodes.find((G) => G.state === l.selectedState) ?? u.value.edges.find((G) => G.transition === l.selectedTransition);
      if (!V) {
        l.fitOnOpen && d.value && X();
        return;
      }
      re(V);
    }
    ye([u, () => l.selectedState, () => l.selectedTransition], de, { flush: "post" });
    function ue() {
      l.fitOnOpen ? X() : R();
    }
    ye(() => l.process.id, () => {
      Ue(), ue();
    }, { flush: "post" });
    function te(V) {
      if (V.target !== g.value) return;
      (V.key === "+" || V.key === "=") && (V.preventDefault(), oe(1.2)), V.key === "-" && (V.preventDefault(), oe(1 / 1.2)), V.key === "0" && (V.preventDefault(), X());
      const G = 60 / y.value;
      V.key.startsWith("Arrow") && (V.preventDefault(), p.value = { x: p.value.x + (V.key === "ArrowRight" ? G : V.key === "ArrowLeft" ? -G : 0), y: p.value.y + (V.key === "ArrowDown" ? G : V.key === "ArrowUp" ? -G : 0) });
    }
    function M(V, G) {
      const D = G.currentTarget;
      if (!c.value) o("state", V, D);
      else if (c.value !== V.id) {
        const J = c.value;
        c.value = "", o("connect", J, V.id, D);
      }
    }
    function _(V) {
      c.value = V.state.id, w.value = { x: u.value.direction === "TB" ? V.x : V.x + V.width / 2, y: u.value.direction === "TB" ? V.y + V.height / 2 : V.y };
    }
    function L(V, G) {
      if (V.pointerType === "touch" || V.button !== 0) return;
      v = V.pointerId, _(G);
      const D = V.currentTarget;
      D.hasPointerCapture?.(V.pointerId) && D.releasePointerCapture(V.pointerId);
    }
    function ee(V, G) {
      v === V.pointerId && (v = void 0, !(!c.value || c.value === G.id) && M(G, V));
    }
    function he(V, G) {
      if ((V.key === "Enter" || V.key === " ") && (V.preventDefault(), M(G, V)), ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(V.key)) {
        V.preventDefault();
        const D = Array.from(b.value?.querySelectorAll(".work-graph-node") ?? []), J = u.value.nodes.findIndex((ke) => ke.state === G), ne = ["ArrowRight", "ArrowDown"].includes(V.key) ? 1 : -1;
        D[(J + ne + D.length) % D.length]?.focus();
      }
    }
    function xe(V, G) {
      l.selectedTransition === G && o("removeTransition", V);
    }
    function Ue() {
      c.value = "", v = void 0, Se.clear(), we = 0;
    }
    function Ae() {
      Ue(), o("clear");
    }
    const Se = /* @__PURE__ */ new Map();
    let we = 0;
    function S(V) {
      if (!V.target.closest('[role="button"]') && (Se.set(V.pointerId, { x: V.clientX, y: V.clientY }), g.value?.setPointerCapture?.(V.pointerId), Se.size === 2)) {
        const [G, D] = [...Se.values()];
        we = Math.hypot(G.x - D.x, G.y - D.y);
      }
    }
    function C(V) {
      const G = b.value?.getBoundingClientRect();
      if (!G?.width) return;
      if (v === V.pointerId && c.value) {
        w.value = { x: p.value.x + (V.clientX - G.left) * x.value.width / y.value / G.width, y: p.value.y + (V.clientY - G.top) * x.value.height / y.value / G.height };
        return;
      }
      const D = Se.get(V.pointerId);
      if (D)
        if (Se.set(V.pointerId, { x: V.clientX, y: V.clientY }), Se.size === 2) {
          const [J, ne] = [...Se.values()], ke = Math.hypot(J.x - ne.x, J.y - ne.y);
          we && oe(ke / we), we = ke;
        } else p.value = { x: p.value.x - (V.clientX - D.x) * x.value.width / y.value / G.width, y: p.value.y - (V.clientY - D.y) * x.value.height / y.value / G.height };
    }
    function T(V) {
      v === V.pointerId && (c.value = "", v = void 0);
    }
    function $(V) {
      Se.delete(V.pointerId), we = 0, T(V);
    }
    function P(V) {
      V.ctrlKey && (V.preventDefault(), oe(Math.exp(-V.deltaY * 0.01)));
    }
    let N;
    Sa(() => {
      if (g.value && xd(g.value), typeof ResizeObserver < "u" && b.value) {
        let V = !0;
        N = new ResizeObserver(() => {
          const G = b.value?.getBoundingClientRect();
          if (!G?.width || !G.height) return;
          const D = x.value.width;
          h.value = G.width, (V || Math.abs(G.width - D) > 1) && (V ? ue() : d.value ? X() : R(), V = !1), de();
        }), N.observe(b.value);
      }
    }), wt(() => N?.disconnect()), a({ fit: X, focus: () => g.value?.focus(), zoomIn: () => oe(1.2), zoomOut: () => oe(1 / 1.2) });
    function U(V) {
      return V.category === "completed" ? "check" : V.category === "canceled" ? "x" : V.id === l.process.initial ? "arrow-bar-to-right" : { gate: "shield-check", automated: "bolt", parallel: "arrows-split" }[V.kind ?? ""] ?? "user";
    }
    return (V, G) => (i(), f("section", {
      ref_key: "canvas",
      ref: g,
      class: dt(["work-process-canvas", { "work-process-scrollable": e.fitOnOpen && d.value }]),
      "aria-label": "Process map",
      tabindex: "0",
      onKeydown: [
        te,
        je(Pe(Ae, ["stop"]), ["esc"])
      ],
      onPointerdown: S,
      onPointermove: C,
      onPointerup: $,
      onPointerleave: T,
      onPointercancel: Ue,
      onWheel: P
    }, [
      c.value ? (i(), f("p", Td, "Choose the next stop. Escape cancels.")) : A("", !0),
      (i(), f("svg", {
        ref_key: "svg",
        ref: b,
        style: Ti({ height: x.value.height + "px" }),
        viewBox: q.value,
        role: "group",
        "aria-label": "States and transitions"
      }, [
        n("defs", null, [
          n("marker", {
            id: s(r) + "-arrow",
            viewBox: "0 0 8 8",
            refX: "7",
            refY: "4",
            markerWidth: "6",
            markerHeight: "6",
            orient: "auto"
          }, [...G[1] || (G[1] = [
            n("path", {
              d: "M0 0 L8 4 L0 8 z",
              class: "work-graph-arrow"
            }, null, -1)
          ])], 8, Dd)
        ]),
        (i(!0), f(Y, null, se(u.value.parallels, (D) => (i(), f("path", {
          key: D.key,
          d: D.path,
          class: "work-lane-line",
          "marker-end": `url(#${s(r)}-arrow)`
        }, [
          n("title", null, "Parallel lane from " + E(s(ve)(D.state)), 1)
        ], 8, Ud))), 128)),
        (i(!0), f(Y, null, se(u.value.edges, (D) => (i(), f("g", {
          key: D.key,
          class: dt(["work-graph-edge", ["work-edge-" + D.type, { "work-selected": e.selectedTransition === D.transition }]]),
          role: "button",
          tabindex: "0",
          "aria-label": "Edit transition " + s(Ge)(D.transition),
          "aria-pressed": e.selectedTransition === D.transition,
          "aria-keyshortcuts": e.selectedTransition === D.transition ? "Delete Backspace" : void 0,
          onKeydown: [
            je((J) => xe(J, D.transition), ["delete"]),
            je((J) => xe(J, D.transition), ["backspace"]),
            je(Pe((J) => o("transition", D.transition, J.currentTarget), ["prevent"]), ["enter"]),
            je(Pe((J) => o("transition", D.transition, J.currentTarget), ["prevent"]), ["space"])
          ],
          onFocus: (J) => re(D),
          onClick: (J) => o("transition", D.transition, J.currentTarget)
        }, [
          n("path", {
            d: D.path,
            class: "work-edge-hit"
          }, null, 8, Ed),
          n("path", {
            d: D.path,
            class: "work-edge-line",
            "marker-end": `url(#${s(r)}-arrow)`
          }, null, 8, Od),
          n("rect", {
            x: D.x - D.width / 2,
            y: D.y - D.height / 2,
            width: D.width,
            height: D.height,
            rx: "6",
            class: "work-edge-label-bg"
          }, null, 8, Rd),
          n("text", {
            x: D.x,
            y: D.y - (D.lines.length - 1) * 8 + 4,
            class: "work-edge-label",
            "text-anchor": "middle"
          }, [
            (i(!0), f(Y, null, se(D.lines, (J, ne) => (i(), f("tspan", {
              key: ne,
              x: D.x,
              dy: ne ? 16 : 0
            }, E(J), 9, Nd))), 128))
          ], 8, Pd)
        ], 42, Ad))), 128)),
        (i(!0), f(Y, null, se(u.value.nodes, (D) => (i(), f("g", {
          key: D.state.id,
          class: dt(["work-graph-node", ["work-stop-" + D.state.category, { "work-selected": e.selectedState === D.state }]]),
          role: "button",
          tabindex: "0",
          "aria-label": "Edit state " + s(ve)(D.state),
          "aria-pressed": e.selectedState === D.state,
          onClick: (J) => M(D.state, J),
          onKeydown: (J) => he(J, D.state),
          onFocus: (J) => re(D),
          onPointerup: (J) => ee(J, D.state)
        }, [
          n("rect", {
            x: D.x - D.width / 2,
            y: D.y - D.height / 2,
            width: D.width,
            height: D.height,
            rx: "10",
            class: "work-state-card"
          }, null, 8, Fd),
          n("circle", {
            cx: D.x - D.width / 2 + 22,
            cy: D.y - D.height / 2 + 25,
            r: "10",
            class: "work-stop-ring"
          }, null, 8, Ld),
          k(s(ce), {
            icon: "tabler:" + U(D.state),
            x: D.x - D.width / 2 + 15,
            y: D.y - D.height / 2 + 18,
            width: "14",
            height: "14",
            class: "work-stop-icon",
            "aria-hidden": "true"
          }, null, 8, ["icon", "x", "y"]),
          n("text", {
            x: D.x - D.width / 2 + 42,
            y: D.y - D.height / 2 + 29,
            class: "work-node-name"
          }, [
            (i(!0), f(Y, null, se(D.title, (J, ne) => (i(), f("tspan", {
              key: ne,
              x: D.x - D.width / 2 + 42,
              dy: ne ? 18 : 0
            }, E(J), 9, zd))), 128))
          ], 8, Bd),
          n("text", {
            x: D.x - D.width / 2 + 16,
            y: D.y - D.height / 2 + 33 + D.title.length * 18,
            class: "work-node-meta"
          }, [
            (i(!0), f(Y, null, se(D.caption, (J, ne) => (i(), f("tspan", {
              key: ne,
              x: D.x - D.width / 2 + 16,
              dy: ne ? 16 : 0
            }, E(J), 9, qd))), 128)),
            e.draft.policy?.wip?.[D.state.id] ? (i(), f("tspan", Wd, " · limit " + E(e.draft.policy.wip[D.state.id].limit), 1)) : A("", !0)
          ], 8, jd),
          (i(!0), f(Y, null, se(D.badges, (J, ne) => (i(), f("g", {
            key: J.id,
            class: "work-any-transition",
            role: "button",
            tabindex: "0",
            "aria-label": "Edit transition " + s(Ge)(J),
            "aria-pressed": e.selectedTransition === J,
            "aria-keyshortcuts": e.selectedTransition === J ? "Delete Backspace" : void 0,
            onFocus: (ke) => re(D),
            onKeydown: [
              je((ke) => xe(ke, J), ["delete"]),
              je((ke) => xe(ke, J), ["backspace"]),
              je(Pe((ke) => o("transition", J, ke.currentTarget), ["stop", "prevent"]), ["enter"]),
              je(Pe((ke) => o("transition", J, ke.currentTarget), ["stop", "prevent"]), ["space"])
            ],
            onClick: Pe((ke) => o("transition", J, ke.currentTarget), ["stop"])
          }, [
            n("text", {
              x: D.x - D.width / 2 + 16,
              y: D.y - D.height / 2 + 33 + D.title.length * 18 + D.caption.length * 16 + D.badges.slice(0, ne).reduce((ke, Ve) => ke + s(la)(s(Ge)(Ve) + " works from any state").length * 18, 0),
              class: "work-node-meta"
            }, [
              (i(!0), f(Y, null, se(s(la)(s(Ge)(J) + " works from any state"), (ke, Ve) => (i(), f("tspan", {
                key: Ve,
                x: D.x - D.width / 2 + 16,
                dy: Ve ? 18 : 0
              }, E(ke), 9, Hd))), 128))
            ], 8, Kd)
          ], 40, Gd))), 128)),
          ["completed", "canceled"].includes(D.state.category) ? A("", !0) : (i(), f("circle", {
            key: 0,
            cx: u.value.direction === "TB" ? D.x : D.x + D.width / 2,
            cy: u.value.direction === "TB" ? D.y + D.height / 2 : D.y,
            r: "9",
            class: "work-node-connector",
            role: "button",
            tabindex: "0",
            "aria-label": "Connect from " + s(ve)(D.state),
            "aria-pressed": c.value === D.state.id,
            onFocus: (J) => re(D),
            onPointerdown: Pe((J) => L(J, D), ["stop"]),
            onClick: Pe((J) => _(D), ["stop"]),
            onKeydown: [
              je(Pe((J) => _(D), ["stop", "prevent"]), ["enter"]),
              je(Pe((J) => _(D), ["stop", "prevent"]), ["space"])
            ]
          }, null, 40, Jd))
        ], 42, Md))), 128)),
        ae.value ? (i(), f("path", {
          key: 0,
          d: `M ${u.value.direction === "TB" ? ae.value.x : ae.value.x + ae.value.width / 2} ${u.value.direction === "TB" ? ae.value.y + ae.value.height / 2 : ae.value.y} L ${w.value.x} ${w.value.y}`,
          class: "work-connect-ghost"
        }, null, 8, Yd)) : A("", !0)
      ], 12, Id)),
      O.value < e.process.states.length ? (i(), f("div", Xd, [
        n("span", null, E(O.value) + " of " + E(e.process.states.length) + " states in view · Pan to see more", 1),
        d.value ? A("", !0) : (i(), K(s(Z), {
          key: 0,
          label: "Fit map",
          size: "small",
          text: "",
          onClick: G[0] || (G[0] = (D) => X())
        }))
      ])) : A("", !0),
      n("div", Zd, [
        n("span", null, E(e.process.states.length) + " states · " + E(Math.round(y.value * 100)) + "%", 1),
        G[2] || (G[2] = n("span", null, [
          n("i"),
          W("Transition")
        ], -1)),
        G[3] || (G[3] = n("span", null, [
          n("i", { class: "work-return-key" }),
          W("Return / loop")
        ], -1)),
        G[4] || (G[4] = n("span", null, "Drag to pan · Ctrl + scroll to zoom · Fit to reset the view", -1))
      ])
    ], 42, Sd));
  }
}), Fl = new Intl.ListFormat("en", { type: "conjunction" }), _d = new Intl.ListFormat("en", { type: "disjunction" }), eu = {
  eq: "is",
  neq: "is different from",
  in: "is one of",
  nin: "is none of",
  lt: "is less than",
  lte: "is at most",
  gt: "is greater than",
  gte: "is at least",
  between: "is between",
  has: "includes",
  contains: "contains",
  starts_with: "starts with",
  member_of: "belongs to"
}, tu = { some: "At least one", every: "Every", none: "No" };
function Ll(e, a) {
  const t = a.fields?.find((l) => l.code === e);
  return t ? Ke(t) : Oe(e);
}
function Bl(e, a, t) {
  return Array.isArray(e) ? Fl.format(e.map((l) => Bl(l, a, t))) : a === "category" && typeof e == "string" ? Nt(e) : a === "state" && typeof e == "string" ? t.processes?.flatMap((l) => l.states).find((l) => l.id === e)?.name || Oe(e) : "$actor" in nt(e) ? "the person moving the item" : "$now" in nt(e) ? "the current time" : Gt(e, t.fields?.find((l) => l.code === a));
}
function au(e) {
  const a = nt(e.where);
  if (!(e.rel !== "blocks" || e.dir !== "inward" || a.field !== "category" || a.op !== "nin" || !Array.isArray(a.value) || a.value.length !== 2 || !a.value.includes("completed") || !a.value.includes("canceled"))) {
    if (e.q === "none") return "Requires all blockers to be resolved.";
    if (e.q === "some") return "Requires an open blocker.";
  }
}
function Ga(e, a) {
  const t = nt(e), l = (r) => r.map((c) => Ga(c, a)), o = a.relation_types?.find((r) => r.id === t.rel);
  if (Array.isArray(t.and) && t.and.length) return `(${Fl.format(l(t.and))})`;
  if (Array.isArray(t.or) && t.or.length) return `(${_d.format(l(t.or))})`;
  if (t.not) return `this condition is false (${Ga(t.not, a)})`;
  if (typeof t.match == "string" && t.match.trim()) return `the item matches “${t.match}”`;
  if (typeof t.rel == "string" || t.children) {
    const r = t.dir === "inward" && !o?.symmetric ? o?.inward : o?.outward, c = t.children ? "child item" : `item linked as “${r || Oe(String(t.rel))}”`;
    return `${tu[String(t.q)] ?? "At least one"} ${c} matches (${Ga(t.where, a)})`;
  }
  if (t.history) {
    const r = nt(t.history);
    if (typeof r.field != "string") return "a value history condition";
    const c = Ll(r.field, a), g = (v) => Bl(v, String(r.field), a), b = Array.isArray(r.during) ? ` during ${Fl.format(r.during.map((v) => String(v)))}` : "";
    if (r.changed === !0) {
      const v = r.from === void 0 ? "" : ` from ${g(r.from)}`, h = r.to === void 0 ? "" : ` to ${g(r.to)}`;
      return `${c} changed${v}${h}${b}`;
    }
    return r.was !== void 0 ? `${c} was ${g(r.was)}${b}` : `a change in the history of ${c}${b}`;
  }
  if (typeof t.field == "string") {
    const r = Ll(t.field, a);
    if (t.op === "is_null") return `${r} is ${t.value === !1 ? "filled" : "empty"}`;
    if (t.op === "is_state") {
      const g = { absent: "has never been filled", cleared: "was cleared", provided: "has a value" }[String(t.value)];
      if (g) return `${r} ${g}`;
    }
    const c = eu[String(t.op)];
    return c && t.value !== void 0 ? `${r} ${c} ${Bl(t.value, t.field, a)}` : `a condition on ${r}`;
  }
  return "a custom condition";
}
function lu(e, a, t, l = []) {
  const o = [], r = a.states.find((g) => g.id === e.to), c = [.../* @__PURE__ */ new Set([...e.require ?? [], ...r?.require ?? []])];
  c.length && o.push(`Required: ${c.map((g) => Ll(g, t)).join(", ")}`), e.when != null && o.push(au(nt(e.when)) ?? `Only when ${Ga(e.when, t)}`);
  for (const g of e.guards ?? []) {
    const b = l.find((v) => v.id === g);
    o.push(b ? `Requires the “${b.title}” check to pass` : "Requires an unavailable check to pass");
  }
  return o;
}
const ou = {
  key: 0,
  class: "work-stack work-tight work-muted work-small"
}, ri = /* @__PURE__ */ ge({
  __name: "TransitionRules",
  props: {
    transition: {},
    process: {},
    draft: {},
    guards: {}
  },
  setup(e) {
    const a = e, t = F(() => lu(a.transition, a.process, a.draft, a.guards));
    return (l, o) => t.value.length ? (i(), f("div", ou, [
      (i(!0), f(Y, null, se(t.value, (r, c) => (i(), f("p", { key: c }, E(r), 1))), 128))
    ])) : A("", !0);
  }
}), iu = {
  class: "work-process-list work-stack",
  "aria-label": "Process list"
}, nu = { class: "work-table-scroll" }, su = {
  class: "work-settings-table work-process-table",
  role: "table",
  "aria-label": "States"
}, ru = { role: "rowgroup" }, du = ["aria-selected"], uu = { role: "cell" }, cu = {
  key: 0,
  class: "work-muted work-small"
}, vu = { role: "cell" }, fu = { role: "cell" }, mu = {
  role: "cell",
  class: "work-process-list-actions"
}, pu = { class: "work-table-scroll" }, gu = {
  class: "work-settings-table work-process-table",
  role: "table",
  "aria-label": "Transitions"
}, hu = { role: "rowgroup" }, bu = ["aria-selected"], yu = { role: "cell" }, ku = { role: "cell" }, wu = { role: "cell" }, $u = {
  role: "cell",
  class: "work-process-list-actions"
}, Vu = /* @__PURE__ */ ge({
  __name: "ProcessList",
  props: {
    process: {},
    draft: {},
    guards: {},
    selectedState: {},
    selectedTransition: {},
    counts: {}
  },
  emits: ["state", "transition", "removeState", "removeTransition"],
  setup(e) {
    return (a, t) => (i(), f("section", iu, [
      t[6] || (t[6] = n("h3", null, "States", -1)),
      n("div", nu, [
        n("table", su, [
          t[2] || (t[2] = n("thead", { role: "rowgroup" }, [
            n("tr", { role: "row" }, [
              n("th", {
                role: "columnheader",
                scope: "col"
              }, "Name"),
              n("th", {
                role: "columnheader",
                scope: "col"
              }, "Phase"),
              n("th", {
                role: "columnheader",
                scope: "col"
              }, "Kind"),
              n("th", {
                role: "columnheader",
                scope: "col"
              }, "Actions")
            ])
          ], -1)),
          n("tbody", ru, [
            (i(!0), f(Y, null, se(e.process.states, (l) => (i(), f("tr", {
              key: l.id,
              "aria-selected": e.selectedState === l,
              role: "row"
            }, [
              n("td", uu, [
                k(s(Ie), {
                  modelValue: l.name,
                  "onUpdate:modelValue": (o) => l.name = o,
                  "aria-label": "Name of " + s(ve)(l)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label"]),
                e.counts ? (i(), f("p", cu, E(e.counts[l.id] ?? 0) + " here", 1)) : A("", !0)
              ]),
              n("td", vu, [
                t[0] || (t[0] = n("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "Phase", -1)),
                W(E(s(Nt)(l.category)), 1)
              ]),
              n("td", fu, [
                t[1] || (t[1] = n("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "Kind", -1)),
                k(s(Xe), { severity: "secondary" }, {
                  default: j(() => [
                    W(E(s(Ha)(l.kind)), 1)
                  ]),
                  _: 2
                }, 1024)
              ]),
              n("td", mu, [
                k(s(Z), {
                  size: "small",
                  text: "",
                  severity: "secondary",
                  "aria-label": "Edit state " + s(ve)(l),
                  onClick: (o) => a.$emit("state", l, o.currentTarget)
                }, {
                  default: j(() => [
                    k(s(ce), { icon: "tabler:pencil" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]),
                k(s(Z), {
                  size: "small",
                  text: "",
                  severity: "danger",
                  "aria-label": "Remove state " + s(ve)(l),
                  onClick: (o) => a.$emit("removeState", l)
                }, {
                  default: j(() => [
                    k(s(ce), { icon: "tabler:trash" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])
              ])
            ], 8, du))), 128))
          ])
        ])
      ]),
      t[7] || (t[7] = n("h3", null, "Transitions", -1)),
      n("div", pu, [
        n("table", gu, [
          t[5] || (t[5] = n("thead", { role: "rowgroup" }, [
            n("tr", { role: "row" }, [
              n("th", {
                role: "columnheader",
                scope: "col"
              }, "Name"),
              n("th", {
                role: "columnheader",
                scope: "col"
              }, "From"),
              n("th", {
                role: "columnheader",
                scope: "col"
              }, "To"),
              n("th", {
                role: "columnheader",
                scope: "col"
              }, "Actions")
            ])
          ], -1)),
          n("tbody", hu, [
            (i(!0), f(Y, null, se(e.process.transitions ?? [], (l) => (i(), f("tr", {
              key: l.id,
              "aria-selected": e.selectedTransition === l,
              role: "row"
            }, [
              n("td", yu, [
                k(s(Ie), {
                  modelValue: l.name,
                  "onUpdate:modelValue": (o) => l.name = o,
                  placeholder: s(Ge)(l),
                  "aria-label": "Name of " + s(Ge)(l)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder", "aria-label"]),
                k(ri, {
                  transition: l,
                  process: e.process,
                  draft: e.draft,
                  guards: e.guards
                }, null, 8, ["transition", "process", "draft", "guards"])
              ]),
              n("td", ku, [
                t[3] || (t[3] = n("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "From", -1)),
                W(" " + E(l.from === "any" ? "Any state" : l.from.map((o) => s(ve)(e.process.states.find((r) => r.id === o))).join(", ")), 1)
              ]),
              n("td", wu, [
                t[4] || (t[4] = n("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "To", -1)),
                W(E(s(ve)(e.process.states.find((o) => o.id === l.to))), 1)
              ]),
              n("td", $u, [
                k(s(Z), {
                  size: "small",
                  text: "",
                  severity: "secondary",
                  "aria-label": "Edit transition " + s(Ge)(l),
                  onClick: (o) => a.$emit("transition", l, o.currentTarget)
                }, {
                  default: j(() => [
                    k(s(ce), { icon: "tabler:pencil" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]),
                k(s(Z), {
                  size: "small",
                  text: "",
                  severity: "danger",
                  "aria-label": "Remove transition " + s(Ge)(l),
                  onClick: (o) => a.$emit("removeTransition", l)
                }, {
                  default: j(() => [
                    k(s(ce), { icon: "tabler:trash" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])
              ])
            ], 8, bu))), 128))
          ])
        ])
      ])
    ]));
  }
}), So = /* @__PURE__ */ ge({
  __name: "CapacityControl",
  props: {
    draft: {},
    state: {},
    label: {},
    hard: { type: Boolean }
  },
  setup(e) {
    const a = e, t = F(() => a.draft.policy?.wip?.[a.state]);
    function l(r) {
      if (r === null) {
        a.draft.policy?.wip && delete a.draft.policy.wip[a.state];
        return;
      }
      const c = a.draft.policy ??= {}, g = c.wip ??= {};
      g[a.state] = { ...g[a.state], limit: r };
    }
    function o(r) {
      t.value && (t.value.hard = r);
    }
    return (r, c) => e.hard ? (i(), K(s(lt), {
      key: 0,
      "aria-label": e.label,
      disabled: !t.value,
      "model-value": t.value?.hard ?? !1,
      "onUpdate:modelValue": o
    }, null, 8, ["aria-label", "disabled", "model-value"])) : (i(), K(s(xt), {
      key: 1,
      "aria-label": e.label,
      min: 0,
      "max-fraction-digits": 0,
      "model-value": t.value?.limit ?? null,
      placeholder: "No limit",
      "use-grouping": !1,
      "onUpdate:modelValue": l
    }, null, 8, ["aria-label", "model-value"]));
  }
});
async function Cl(e, a) {
  try {
    const { data: t } = await Al.get(e, a ? { params: a } : void 0);
    if (!t?.success) {
      const l = t?.message || (typeof t?.error == "string" ? t.error : t?.error?.message) || "Could not read published Flow.";
      throw new Dl({ message: l, details: t?.details }, "Published Flow");
    }
    return t;
  } catch (t) {
    throw Mi(t, "Published Flow");
  }
}
const To = (e) => `/api/v1/workflows/${encodeURIComponent(e)}/versions`, zl = {
  title: async (e) => (await Cl("/api/v1/workflows/published", { id: e })).item?.title,
  versions: async (e) => (await Cl(To(e))).versions ?? [],
  check: async (e) => {
    if ((await Cl(`${To(e.id)}/${e.version}`)).version?.version !== e.version) throw new Error("The published version is unavailable.");
  }
}, xu = {
  class: "work-stack work-tight",
  "aria-label": "Stage Flow"
}, Cu = {
  key: 0,
  class: "work-muted work-small"
}, Su = {
  key: 1,
  class: "kx-err work-alert-actions"
}, Tu = { role: "alert" }, Iu = ["schema", "config", "title"], Du = {
  key: 3,
  class: "kx-err",
  role: "alert"
}, Uu = {
  key: 4,
  class: "work-stack work-tight"
}, Au = ["value", "aria-busy", "disabled"], Eu = {
  value: "",
  disabled: ""
}, Ou = ["value"], Ru = {
  key: 5,
  class: "work-muted work-small",
  role: "status"
}, Pu = /* @__PURE__ */ ge({
  __name: "StageFlow",
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(!1), r = B(""), c = B([]), g = B(!1), b = B(""), v = B(!1), h = F(() => r.value || t.modelValue?.id), d = JSON.stringify({ properties: { flow_ref: { title: "Published Flow", picker: "wc-workflow-picker" } } }), m = F(() => JSON.stringify(t.modelValue ? { flow_ref: t.modelValue } : {}));
    let u = 0;
    async function y() {
      o.value = await Pt("wc-workflow-picker");
    }
    y();
    async function p() {
      const O = ++u, R = h.value, q = t.modelValue;
      if (g.value = !!R, b.value = "", c.value = [], !!R)
        try {
          const [ae] = await Promise.all([zl.versions(R), !v.value && q ? zl.check(q) : Promise.resolve()]);
          if (O !== u) return;
          if (c.value = ae.filter((X) => Number.isInteger(X.version) && X.version > 0), !v.value && q && !c.value.some((X) => X.version === q.version)) throw new Error("The published version is unavailable.");
        } catch (ae) {
          O === u && (b.value = rt(ae, "Could not read published Flow."));
        } finally {
          O === u && (g.value = !1);
        }
    }
    ye([h, () => t.modelValue?.version, v], p, { immediate: !0 }), ye(v, (O) => l("validity", !O), { immediate: !0 });
    function w(O) {
      const R = O.detail?.flow_ref;
      R?.kind !== "flow" || !R.id || (v.value = !0, r.value = R.id);
    }
    function I(O) {
      !h.value || !c.value.some((R) => R.version === O) || (l("update:modelValue", { kind: "flow", id: h.value, version: O }), v.value = !1, r.value = "");
    }
    function x() {
      l("update:modelValue", void 0), v.value = !1, r.value = "";
    }
    return wt(() => {
      u++, l("validity", !0);
    }), (O, R) => (i(), f("section", xu, [
      R[4] || (R[4] = n("h4", { class: "work-field-label" }, "What runs", -1)),
      e.modelValue ? A("", !0) : (i(), f("p", Cu, "No Flow bound. This stage keeps its existing external execution contract.")),
      b.value ? (i(), f("div", Su, [
        n("p", Tu, [
          W(E(v.value ? "Flow versions unavailable" : "Flow binding unavailable"), 1),
          !v.value && e.modelValue ? (i(), f(Y, { key: 0 }, [
            W(" (v" + E(e.modelValue.version) + ")", 1)
          ], 64)) : A("", !0),
          W(". " + E(b.value), 1)
        ]),
        k(s(Z), {
          label: "Reload Flow",
          severity: "secondary",
          text: "",
          onClick: p
        })
      ])) : A("", !0),
      o.value ? (i(), f("wc-workflow-picker", {
        key: 2,
        schema: s(d),
        config: m.value,
        title: e.modelValue?.id,
        onChange: w
      }, null, 40, Iu)) : (i(), f("p", Du, [
        R[2] || (R[2] = W("Published Flow picker unavailable.", -1)),
        k(s(Z), {
          label: "Reload Flow picker",
          text: "",
          severity: "secondary",
          onClick: y
        })
      ])),
      h.value ? (i(), f("label", Uu, [
        R[3] || (R[3] = W(" Published version ", -1)),
        n("select", {
          class: "p-inputtext work-flow-version",
          value: v.value ? "" : e.modelValue?.version,
          "aria-busy": g.value,
          disabled: g.value || !!b.value,
          onChange: R[0] || (R[0] = (q) => I(Number(q.target.value)))
        }, [
          n("option", Eu, E(g.value ? "Loading versions…" : "Choose a published version"), 1),
          (i(!0), f(Y, null, se(c.value, (q) => (i(), f("option", {
            key: q.version,
            value: q.version
          }, "v" + E(q.version), 9, Ou))), 128))
        ], 40, Au)
      ])) : A("", !0),
      v.value ? (i(), f("p", Ru, "Choose a published version to finish selecting the Flow.")) : A("", !0),
      e.modelValue || v.value ? (i(), K(s(Z), {
        key: 6,
        label: v.value ? "Cancel Flow selection" : "Remove Flow binding",
        "aria-label": v.value ? "Cancel Flow selection" : "Remove Flow binding",
        severity: "secondary",
        text: "",
        onClick: R[1] || (R[1] = (q) => v.value ? (v.value = !1, r.value = "") : x())
      }, null, 8, ["label", "aria-label"])) : A("", !0)
    ]));
  }
}), jl = { seconds: 1, minutes: 60, hours: 3600, days: 86400 };
function ga(e, a) {
  const t = /^P(\d+)W$/.exec(e), l = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+\.?\d*)S)?)?$/.exec(e);
  if (!t && (!l || e === "P" || e.endsWith("T"))) return;
  const o = t ? Number(t[1]) * 604800 : Number(l[1] ?? 0) * 86400 + Number(l[2] ?? 0) * 3600 + Number(l[3] ?? 0) * 60 + Number(l[4] ?? 0);
  if (!Number.isFinite(o) || o <= 0) return;
  const r = a ?? (o % 86400 === 0 ? "days" : o % 3600 === 0 ? "hours" : o < 60 ? "seconds" : "minutes");
  return { amount: o / jl[r], unit: r };
}
function Nu(e, a) {
  if (e == null) return;
  if (!Number.isFinite(e * jl[a]) || e <= 0) throw new Error("Enter a positive duration.");
  const t = (o) => o.toLocaleString("en-US", { useGrouping: !1, maximumSignificantDigits: 21 });
  if (!Number.isInteger(e)) return `PT${t(e * jl[a])}S`;
  const l = { seconds: "S", minutes: "M", hours: "H", days: "D" }[a];
  return (a === "days" ? "P" : "PT") + t(e) + l;
}
const Mu = { class: "work-stack work-tight" }, Fu = {
  key: 0,
  class: "work-error",
  role: "alert"
}, Ht = /* @__PURE__ */ ge({
  __name: "DurationControl",
  props: {
    modelValue: {},
    label: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = "duration:" + gt(), r = B(), c = B(""), g = F(() => t.modelValue ? ga(t.modelValue) : void 0), b = F(() => r.value ?? g.value?.unit ?? "days");
    ye(() => t.modelValue, (I) => {
      c.value = "", l("validity", !I || !!g.value, o);
    }, { immediate: !0 });
    const v = F(() => t.modelValue ? ga(t.modelValue, b.value)?.amount ?? null : null);
    function h(I) {
      try {
        const x = Nu(I, b.value);
        c.value = "", l("update:modelValue", x), l("validity", !0, o);
      } catch (x) {
        c.value = x.message, l("validity", !1, o);
      }
    }
    let d;
    function m(I) {
      I.target instanceof HTMLInputElement && (d = I.target.value);
    }
    function u(I) {
      if (d === void 0) return;
      const x = d;
      d = void 0, p(I, x);
    }
    function y(I) {
      d = void 0;
      const x = I.originalEvent?.target instanceof HTMLInputElement ? I.originalEvent.target.value : I.formattedValue;
      p(I.value, x);
    }
    function p(I, x) {
      if (x.trim() && (typeof I != "number" || !Number.isFinite(I))) {
        c.value = "Enter a positive duration.", l("validity", !1, o);
        return;
      }
      r.value = b.value, h(typeof I == "number" ? I : null);
    }
    function w(I) {
      const x = v.value;
      r.value = I, !(t.modelValue && !g.value) && h(x);
    }
    return wt(() => l("validity", !0, o)), (I, x) => (i(), f("label", Mu, [
      W(E(e.label), 1),
      n("span", {
        class: "work-duration-control",
        style: { "max-width": "360px" },
        onInputCapture: m
      }, [
        k(s(xt), {
          "model-value": v.value,
          "aria-label": e.label,
          min: 0,
          "aria-invalid": !!c.value || !!e.modelValue && !s(ga)(e.modelValue),
          disabled: e.disabled,
          useGrouping: !1,
          "max-fraction-digits": b.value === "seconds" ? 20 : 3,
          onInput: y,
          "onUpdate:modelValue": u
        }, null, 8, ["model-value", "aria-label", "aria-invalid", "disabled", "max-fraction-digits"]),
        k(s(fe), {
          "model-value": b.value,
          "aria-label": e.label + " unit",
          disabled: e.disabled,
          options: [{ label: "Seconds", value: "seconds" }, { label: "Minutes", value: "minutes" }, { label: "Hours", value: "hours" }, { label: "Days", value: "days" }],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": x[0] || (x[0] = (O) => w(O))
        }, null, 8, ["model-value", "aria-label", "disabled"])
      ], 32),
      c.value || e.modelValue && !s(ga)(e.modelValue) ? (i(), f("span", Fu, E(c.value || `Unsupported duration: ${e.modelValue}`), 1)) : A("", !0)
    ]));
  }
}), Lu = { class: "work-stack" }, Bu = { class: "work-settings-grid" }, zu = { class: "work-stack work-tight" }, ju = { class: "work-stack work-tight" }, qu = {
  key: 1,
  class: "work-stack work-tight"
}, Wu = { class: "work-stack work-tight" }, Gu = { class: "work-settings-grid" }, Ku = { class: "work-row" }, Hu = { class: "work-stack work-tight" }, Ju = {
  key: 0,
  class: "work-stack work-tight"
}, Yu = /* @__PURE__ */ ge({
  __name: "TimersEditor",
  props: {
    state: {},
    draft: {}
  },
  emits: ["validity"],
  setup(e, { emit: a }) {
    const t = e, l = a;
    function o() {
      return t.state.timers ?? [];
    }
    function r() {
      const v = t.state.timers ?? (t.state.timers = []);
      v.push({ id: ta("timer", v), after: "P1D", then: { emit: "reminder" } });
    }
    function c(v, h) {
      delete v.after, delete v.at_field, h === "after" ? v.after = "P1D" : v.at_field = "";
    }
    function g(v, h, d) {
      d ? v[h] = d : (delete v[h], delete v.table);
    }
    function b(v, h) {
      v.then = h === "emit" ? { emit: "" } : { transition: "" };
    }
    return (v, h) => (i(), f("section", Lu, [
      h[8] || (h[8] = n("h4", null, "Timers", -1)),
      (i(!0), f(Y, null, se(o(), (d, m) => (i(), f("article", {
        key: d.id,
        class: "work-settings-card work-stack"
      }, [
        n("div", Bu, [
          n("label", zu, [
            h[2] || (h[2] = W("Timer ID", -1)),
            k(s(Ie), {
              modelValue: d.id,
              "onUpdate:modelValue": (u) => d.id = u,
              required: "",
              pattern: "[a-z][a-z0-9_]*"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          n("label", ju, [
            h[3] || (h[3] = W("Deadline", -1)),
            k(s(fe), {
              "model-value": d.at_field !== void 0 ? "at_field" : "after",
              "onUpdate:modelValue": (u) => c(d, u),
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              optionDisabled: "disabled",
              options: [
                { label: "After duration", value: "after", disabled: !1 },
                { label: "At field", value: "at_field", disabled: !1 }
              ]
            }, null, 8, ["model-value", "onUpdate:modelValue"])
          ]),
          d.after !== void 0 ? (i(), K(Ht, {
            key: 0,
            modelValue: d.after,
            "onUpdate:modelValue": (u) => d.after = u,
            label: "After",
            onValidity: h[0] || (h[0] = (u, y) => l("validity", y, u))
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (i(), f("label", qu, [
            h[4] || (h[4] = W("At field", -1)),
            k(s(fe), {
              modelValue: d.at_field,
              "onUpdate:modelValue": (u) => d.at_field = u,
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              optionDisabled: "disabled",
              options: [
                ...(e.draft.fields?.filter((u) => u.form === "time") ?? []).map((u) => ({
                  label: u.code,
                  value: u.code,
                  disabled: !1
                }))
              ]
            }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
          ])),
          n("label", Wu, [
            h[5] || (h[5] = W("Duration by field", -1)),
            k(s(fe), {
              "model-value": d.by ?? "",
              "onUpdate:modelValue": (u) => g(d, "by", u),
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              optionDisabled: "disabled",
              options: [
                { label: "Fixed duration", value: "", disabled: !1 },
                ...(e.draft.fields ?? []).map((u) => ({
                  label: u.code,
                  value: u.code,
                  disabled: !1
                }))
              ]
            }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
          ])
        ]),
        d.by ? (i(), K(Mt, {
          key: 0,
          label: "Duration table",
          hint: "Map field values to ISO durations.",
          "model-value": d.table,
          shape: "object",
          "onUpdate:modelValue": (u) => d.table = u,
          onValidity: (u) => l("validity", "table-" + m, u)
        }, null, 8, ["model-value", "onUpdate:modelValue", "onValidity"])) : A("", !0),
        n("div", Gu, [
          k(Ht, {
            modelValue: d.repeat,
            "onUpdate:modelValue": (u) => d.repeat = u,
            label: "Repeat every",
            onValidity: h[1] || (h[1] = (u, y) => l("validity", y, u)),
            disabled: d.interrupting
          }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
          n("label", Ku, [
            k(s(Rt), {
              modelValue: d.interrupting,
              "onUpdate:modelValue": [(u) => d.interrupting = u, (u) => d.interrupting && delete d.repeat],
              binary: ""
            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
            h[6] || (h[6] = W("Interrupting", -1))
          ]),
          n("label", Hu, [
            h[7] || (h[7] = W("Then", -1)),
            k(s(fe), {
              "model-value": d.then?.transition !== void 0 ? "transition" : "emit",
              "onUpdate:modelValue": (u) => b(d, u),
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              optionDisabled: "disabled",
              options: [
                { label: "Emit event", value: "emit", disabled: !1 },
                { label: "Transition", value: "transition", disabled: !1 }
              ]
            }, null, 8, ["model-value", "onUpdate:modelValue"])
          ]),
          d.then ? (i(), f("label", Ju, [
            W(E(d.then.transition !== void 0 ? "Transition ID" : "Event name"), 1),
            d.then.transition !== void 0 ? (i(), K(s(Ie), {
              key: 0,
              modelValue: d.then.transition,
              "onUpdate:modelValue": (u) => d.then.transition = u
            }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (i(), K(s(Ie), {
              key: 1,
              modelValue: d.then.emit,
              "onUpdate:modelValue": (u) => d.then.emit = u
            }, null, 8, ["modelValue", "onUpdate:modelValue"]))
          ])) : A("", !0)
        ]),
        k(s(Z), {
          severity: "secondary",
          onClick: (u) => o().splice(m, 1),
          "aria-label": "Remove timer",
          text: "",
          size: "small"
        }, {
          default: j(() => [
            k(s(ce), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])
      ]))), 128)),
      k(s(Z), {
        label: "Add timer",
        severity: "secondary",
        onClick: r,
        outlined: ""
      }, {
        icon: j(() => [
          k(s(ce), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      })
    ]));
  }
}), Xu = ["aria-label"], Zu = { class: "work-stack work-tight" }, Qu = {
  key: 0,
  class: "work-stack work-tight"
}, _u = /* @__PURE__ */ ge({
  __name: "PrincipalSourceEditor",
  props: {
    modelValue: {},
    draft: {},
    boardId: {},
    label: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => Array.isArray(t.modelValue) ? "principals" : "field" in t.modelValue ? "field" : "group"), r = F(() => Array.isArray(t.modelValue) ? t.modelValue : "group" in t.modelValue && t.modelValue.group ? [{ kind: "group", id: t.modelValue.group }] : []);
    function c(b) {
      l("update:modelValue", b === "field" ? { field: "" } : b === "group" ? { group: "" } : []);
    }
    function g(b) {
      l("update:modelValue", o.value === "group" ? { group: b.at(-1)?.id ?? "" } : b);
    }
    return Ro(() => l("validity", Array.isArray(t.modelValue) ? t.modelValue.length > 0 : "field" in t.modelValue ? !!t.modelValue.field : !!t.modelValue.group)), wt(() => l("validity", !0)), (b, v) => (i(), f("section", {
      class: "work-stack work-tight",
      "aria-label": e.label
    }, [
      n("label", Zu, [
        W(E(e.label) + " source", 1),
        k(s(fe), {
          "model-value": o.value,
          "aria-label": e.label + " source",
          options: [{ label: "Group", value: "group" }, { label: "People and groups", value: "principals" }, { label: "Principal field", value: "field" }],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": c
        }, null, 8, ["model-value", "aria-label"])
      ]),
      "field" in e.modelValue ? (i(), f("label", Qu, [
        v[1] || (v[1] = W("Principal field", -1)),
        k(s(fe), {
          "model-value": e.modelValue.field,
          "aria-label": e.label + " field",
          options: e.draft.fields?.filter((h) => h.type === "principal").map((h) => ({ label: h.title || h.code, value: h.code })) ?? [],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": v[0] || (v[0] = (h) => l("update:modelValue", { field: h }))
        }, null, 8, ["model-value", "aria-label", "options"])
      ])) : (i(), K(Zl, {
        key: 1,
        "board-id": e.boardId,
        label: e.label,
        kinds: o.value === "group" ? "group" : "user,group,service",
        "model-value": r.value,
        "onUpdate:modelValue": g
      }, null, 8, ["board-id", "label", "kinds", "model-value"]))
    ], 8, Xu));
  }
}), ec = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, tc = {
  class: "work-stack work-tight",
  "aria-label": "Approval sources"
}, ac = { class: "work-stack work-tight" }, lc = {
  key: 0,
  class: "work-stack work-tight"
}, oc = ["kinds", "placeholder", "value"], ic = {
  key: 2,
  class: "work-muted work-small",
  role: "status"
}, nc = {
  key: 3,
  class: "work-chips"
}, sc = {
  key: 4,
  class: "work-error work-small",
  role: "alert"
}, rc = {
  key: 5,
  class: "work-muted work-small"
}, dc = { class: "work-row" }, uc = { class: "work-row work-small" }, cc = /* @__PURE__ */ ge({
  __name: "ApproversEditor",
  props: {
    approvals: {},
    boardId: {}
  },
  emits: ["validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, { principalLabel: o, rememberPrincipal: r, nameError: c } = No(() => t.boardId ?? "", () => {
      const p = t.approvals.from;
      return Array.isArray(p) ? Fi(p) : "group" in p && p.group ? [{ kind: "group", id: p.group }] : [];
    }), g = B(), b = F(() => Array.isArray(t.approvals.from) ? "principals" : "field" in t.approvals.from ? "field" : "group"), v = F(() => {
      const p = t.approvals.from;
      return "group" in p && p.group ? JSON.stringify({ type: "group", principal_id: p.group }) : "{}";
    }), h = [
      { label: "Group members", value: "group" },
      { label: "People and groups", value: "principals" },
      { label: "Principal field", value: "field" }
    ], d = F(() => Array.isArray(t.approvals.from) ? t.approvals.from.some((p) => p.kind === "group") || t.approvals.from.length >= t.approvals.min : "field" in t.approvals.from ? !!t.approvals.from.field : !!t.approvals.from.group);
    Ro(() => l("validity", Number.isSafeInteger(t.approvals.min) && t.approvals.min > 0 && d.value)), wt(() => l("validity", !0)), Sa(async () => {
      g.value = await Pt("wc-principal-picker");
    });
    function m(p) {
      t.approvals.from = p === "group" ? { group: "" } : p === "field" ? { field: "" } : [];
    }
    function u(p) {
      const w = p.detail, I = w?.principal_id ?? w?.id;
      if (b.value === "group") {
        t.approvals.from = { group: I ?? "" };
        return;
      }
      if (!I || !Array.isArray(t.approvals.from)) return;
      const x = { kind: w.type ?? w.kind ?? "user", id: I };
      w.label && r(x, w.label), t.approvals.from.some((O) => O.id === I && O.kind === x.kind) || t.approvals.from.push(x);
    }
    function y(p) {
      Array.isArray(t.approvals.from) && t.approvals.from.splice(p, 1);
    }
    return (p, w) => (i(), f(Y, null, [
      s(c) ? (i(), f("p", ec, E(s(c)), 1)) : A("", !0),
      n("section", tc, [
        n("label", ac, [
          w[4] || (w[4] = W("Approval source ", -1)),
          k(s(fe), {
            "model-value": b.value,
            "aria-label": "Approval source",
            "onUpdate:modelValue": w[0] || (w[0] = (I) => m(I)),
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            options: h
          }, null, 8, ["model-value"])
        ]),
        "field" in e.approvals.from ? (i(), f("label", lc, [
          w[5] || (w[5] = W("Principal field", -1)),
          k(s(Ie), {
            modelValue: e.approvals.from.field,
            "onUpdate:modelValue": w[1] || (w[1] = (I) => e.approvals.from.field = I),
            "aria-label": "Principal field"
          }, null, 8, ["modelValue"])
        ])) : g.value ? (i(), f("wc-principal-picker", {
          key: b.value,
          kinds: b.value === "group" ? "group" : "user,group",
          placeholder: b.value === "group" ? "Select a group…" : "Select a person or group…",
          value: v.value,
          onConfigChanged: u
        }, null, 40, oc)) : (i(), f("p", ic, E(g.value === !1 ? "The principal picker is unavailable." : "Loading approver picker…"), 1)),
        Array.isArray(e.approvals.from) ? (i(), f("div", nc, [
          (i(!0), f(Y, null, se(e.approvals.from, (I, x) => (i(), K(s(Xe), {
            key: I.kind + ":" + I.id,
            class: "kx-tag-sm",
            severity: "secondary"
          }, {
            default: j(() => [
              W(E(s(o)(I)), 1),
              k(s(Z), {
                "aria-label": "Remove approver " + (x + 1),
                text: "",
                severity: "secondary",
                size: "small",
                onClick: (O) => y(x)
              }, {
                default: j(() => [
                  k(s(ce), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "onClick"])
            ]),
            _: 2
          }, 1024))), 128))
        ])) : A("", !0),
        Array.isArray(e.approvals.from) && !d.value ? (i(), f("p", sc, "Select at least " + E(e.approvals.min) + " distinct principals, or lower the minimum.", 1)) : "group" in e.approvals.from && !e.approvals.from.group ? (i(), f("p", rc, "Choose the group that can approve this state.")) : A("", !0),
        n("label", dc, [
          w[6] || (w[6] = n("span", { class: "work-spacer" }, "Approvals needed", -1)),
          k(s(xt), {
            modelValue: e.approvals.min,
            "onUpdate:modelValue": w[2] || (w[2] = (I) => e.approvals.min = I),
            min: 1,
            required: "",
            useGrouping: !1
          }, null, 8, ["modelValue"])
        ]),
        n("label", uc, [
          w[7] || (w[7] = n("span", { class: "work-spacer" }, "The person who moves the item here cannot approve this visit", -1)),
          k(s(lt), {
            modelValue: e.approvals.prevent_self,
            "onUpdate:modelValue": w[3] || (w[3] = (I) => e.approvals.prevent_self = I),
            "aria-label": "The person who moves the item here cannot approve this visit"
          }, null, 8, ["modelValue"])
        ])
      ])
    ], 64));
  }
}), vc = {
  class: "work-state-settings work-stack",
  "aria-label": "State settings"
}, fc = { class: "work-process-kind" }, mc = { class: "work-stack" }, pc = { class: "work-row" }, gc = { class: "work-row" }, hc = { class: "work-row" }, bc = { class: "work-stack work-tight" }, yc = { class: "work-row" }, kc = { class: "work-stack work-tight" }, wc = { class: "work-row" }, $c = { class: "work-row" }, Vc = { class: "work-stack work-tight" }, xc = {
  key: 0,
  class: "work-route-gap",
  role: "note"
}, Cc = { class: "work-stack" }, Sc = { class: "work-row" }, Tc = { class: "work-row" }, Ic = { class: "work-stack work-tight" }, Dc = { class: "work-stack work-tight" }, Uc = {
  key: 0,
  class: "work-row"
}, Ac = { class: "work-stack" }, Ec = { class: "work-stack work-tight" }, Oc = { class: "work-row" }, Rc = /* @__PURE__ */ ge({
  __name: "StateSettings",
  props: {
    state: {},
    process: {},
    draft: {},
    boardId: {}
  },
  emits: ["validity", "kind"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => (t.process.transitions ?? []).filter((d) => d.from === "any" || d.from.includes(t.state.id))), r = [{ value: "human", icon: "user" }, { value: "gate", icon: "shield-check" }, { value: "automated", icon: "bolt" }, { value: "parallel", icon: "arrows-split" }];
    function c(d) {
      const m = t.state;
      m.kind = d, delete m.run, delete m.release_when, delete m.regions, delete m.join, delete m.due, (d === "automated" || d === "gate") && delete m.awaiting, d === "automated" && (m.run = { stage: m.id, retry: { max: 1, backoff: "PT1M" } }), d === "gate" && (m.release_when = { approvals: { min: 1, from: { group: "" }, prevent_self: !0 } }), d === "parallel" && (m.regions = [{ id: "region_1", initial: t.process.states.find((u) => u.id !== m.id)?.id ?? "" }], m.join = "all"), l("kind", d);
    }
    const g = [
      { key: "on_pass", label: "If it succeeds, go to" },
      { key: "on_cancel", label: "If declined or canceled, go to" },
      { key: "on_fail", label: "If it fails, go to" }
    ], b = F(() => o.value.map((d) => ({ label: Ge(d) + " → " + ve(t.process.states.find((m) => m.id === d.to)), value: d.id }))), v = F(() => g.map((d) => ({
      ...d,
      gap: Li(t.process, t.draft, t.state, o.value.find((m) => m.id === t.state.run?.[d.key]))
    })));
    function h(d, m) {
      t.state.run && (m ? t.state.run[d] = m : delete t.state.run[d]);
    }
    return (d, m) => (i(), f("section", vc, [
      m[56] || (m[56] = n("h4", { class: "work-process-group" }, "Who moves the item on", -1)),
      k(s(Jl), {
        class: "work-process-kinds",
        "model-value": e.state.kind ?? "human",
        options: r.map((u) => ({
          ...u,
          label: s(Ha)(u.value)
        })),
        optionLabel: "label",
        optionValue: "value",
        optionDisabled: "disabled",
        "allow-empty": !1,
        "aria-label": "Who moves the item on",
        "onUpdate:modelValue": c
      }, {
        option: j(({ option: u }) => [
          n("span", fc, [
            k(s(ce), {
              icon: "tabler:" + u.icon
            }, null, 8, ["icon"]),
            n("span", null, E(u.label), 1)
          ])
        ]),
        _: 1
      }, 8, ["model-value", "options"]),
      e.state.kind === "gate" && e.state.release_when ? (i(), f(Y, { key: 0 }, [
        m[35] || (m[35] = n("h4", { class: "work-process-group" }, "Approval", -1)),
        e.state.release_when.approvals ? (i(), K(cc, {
          key: 0,
          "board-id": e.boardId,
          approvals: e.state.release_when.approvals,
          onValidity: m[0] || (m[0] = (u) => l("validity", "approvers", u))
        }, null, 8, ["board-id", "approvals"])) : A("", !0),
        k(Me, {
          class: "work-process-options",
          label: "Release options"
        }, {
          default: j(() => [
            n("div", mc, [
              n("label", pc, [
                m[34] || (m[34] = n("span", { class: "work-spacer" }, "Require approvals", -1)),
                k(s(lt), {
                  "model-value": !!e.state.release_when.approvals,
                  "aria-label": "Require approvals",
                  "onUpdate:modelValue": m[1] || (m[1] = (u) => e.state.release_when.approvals = u ? { min: 1, from: { group: "" }, prevent_self: !0 } : void 0)
                }, null, 8, ["model-value"])
              ]),
              k(Ht, {
                modelValue: e.state.release_when.wait,
                "onUpdate:modelValue": m[2] || (m[2] = (u) => e.state.release_when.wait = u),
                label: "Wait before release",
                onValidity: m[3] || (m[3] = (u, y) => l("validity", y, u))
              }, null, 8, ["modelValue"]),
              k(Xl, {
                label: "Release when",
                draft: e.draft,
                "board-id": e.boardId,
                modelValue: e.state.release_when.when,
                "onUpdate:modelValue": m[4] || (m[4] = (u) => e.state.release_when.when = u),
                onValidity: m[5] || (m[5] = (u) => l("validity", "release", u))
              }, null, 8, ["draft", "board-id", "modelValue"])
            ])
          ]),
          _: 1
        })
      ], 64)) : A("", !0),
      m[57] || (m[57] = n("h4", { class: "work-process-group" }, "Limit", -1)),
      n("label", gc, [
        m[36] || (m[36] = n("span", { class: "work-spacer" }, "Items allowed here", -1)),
        k(So, {
          draft: e.draft,
          state: e.state.id,
          label: "Items allowed here"
        }, null, 8, ["draft", "state"])
      ]),
      n("label", hc, [
        m[37] || (m[37] = n("span", { class: "work-spacer" }, [
          W("Refuse moves over the limit"),
          n("small", { class: "work-muted work-block" }, "Off only warns")
        ], -1)),
        k(So, {
          draft: e.draft,
          state: e.state.id,
          label: "Refuse moves over the limit",
          hard: ""
        }, null, 8, ["draft", "state"])
      ]),
      m[58] || (m[58] = n("h4", { class: "work-process-group" }, "Required on entry", -1)),
      k(pt, {
        label: "Required fields",
        options: e.draft.fields?.map((u) => ({ value: u.code, label: u.title || u.code })) ?? [],
        modelValue: e.state.require,
        "onUpdate:modelValue": m[6] || (m[6] = (u) => e.state.require = u)
      }, null, 8, ["options", "modelValue"]),
      !e.state.kind || e.state.kind === "human" ? (i(), K(Ht, {
        key: 1,
        modelValue: e.state.due,
        "onUpdate:modelValue": m[7] || (m[7] = (u) => e.state.due = u),
        label: "Time allowed in this state",
        onValidity: m[8] || (m[8] = (u, y) => l("validity", y, u))
      }, null, 8, ["modelValue"])) : A("", !0),
      e.state.kind === "automated" && e.state.run ? (i(), f(Y, { key: 2 }, [
        m[45] || (m[45] = n("h4", { class: "work-process-group" }, "Automation", -1)),
        n("label", bc, [
          m[38] || (m[38] = W("Run label", -1)),
          k(s(Ie), {
            modelValue: e.state.run.stage,
            "onUpdate:modelValue": m[9] || (m[9] = (u) => e.state.run.stage = u),
            "aria-label": "Run label",
            required: ""
          }, null, 8, ["modelValue"])
        ]),
        k(Pu, {
          modelValue: e.state.run.flow_ref,
          "onUpdate:modelValue": m[10] || (m[10] = (u) => e.state.run.flow_ref = u),
          onValidity: m[11] || (m[11] = (u) => l("validity", "flow", u))
        }, null, 8, ["modelValue"]),
        k(Ht, {
          modelValue: e.state.run.timeout,
          "onUpdate:modelValue": m[12] || (m[12] = (u) => e.state.run.timeout = u),
          label: "Attempt timeout",
          onValidity: m[13] || (m[13] = (u, y) => l("validity", y, u))
        }, null, 8, ["modelValue"]),
        m[46] || (m[46] = n("small", { class: "work-muted" }, "Blank uses the board timeout, or one hour.", -1)),
        n("label", yc, [
          m[39] || (m[39] = n("span", { class: "work-spacer" }, "Maximum visits", -1)),
          k(s(xt), {
            "model-value": e.state.run.max_visits ?? null,
            "aria-label": "Maximum visits",
            min: 1,
            useGrouping: !1,
            placeholder: "Board default",
            "onUpdate:modelValue": m[14] || (m[14] = (u) => e.state.run.max_visits = u ?? void 0)
          }, null, 8, ["model-value"])
        ]),
        n("label", kc, [
          m[40] || (m[40] = W("When visits are exhausted", -1)),
          k(s(fe), {
            "model-value": e.state.run.on_exhausted,
            "aria-label": "When visits are exhausted",
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            showClear: "",
            options: (e.process.transitions ?? []).filter((u) => !u.auto).map((u) => ({ label: s(Ge)(u), value: u.id })),
            "onUpdate:modelValue": m[15] || (m[15] = (u) => e.state.run.on_exhausted = u || void 0)
          }, null, 8, ["model-value", "options"])
        ]),
        m[47] || (m[47] = n("small", { class: "work-muted" }, "Blank records a failed run and stops automation. A route must leave every incoming state or be global.", -1)),
        n("label", wc, [
          m[41] || (m[41] = n("span", { class: "work-spacer" }, "Retry if it fails", -1)),
          k(s(lt), {
            "model-value": !!e.state.run.retry,
            "aria-label": "Retry if it fails",
            "onUpdate:modelValue": m[16] || (m[16] = (u) => e.state.run.retry = u ? { max: 1, backoff: "PT1M" } : void 0)
          }, null, 8, ["model-value"])
        ]),
        e.state.run.retry ? (i(), f(Y, { key: 0 }, [
          n("label", $c, [
            m[42] || (m[42] = n("span", { class: "work-spacer" }, "Maximum attempts", -1)),
            k(s(xt), {
              modelValue: e.state.run.retry.max,
              "onUpdate:modelValue": m[17] || (m[17] = (u) => e.state.run.retry.max = u),
              min: 1,
              useGrouping: !1
            }, null, 8, ["modelValue"])
          ]),
          k(Ht, {
            modelValue: e.state.run.retry.backoff,
            "onUpdate:modelValue": m[18] || (m[18] = (u) => e.state.run.retry.backoff = u),
            label: "Wait between attempts",
            onValidity: m[19] || (m[19] = (u, y) => l("validity", y, u))
          }, null, 8, ["modelValue"])
        ], 64)) : A("", !0),
        (i(!0), f(Y, null, se(v.value, (u) => (i(), f("div", {
          key: u.key,
          class: "work-stack work-tight"
        }, [
          n("label", Vc, [
            W(E(u.label), 1),
            k(s(fe), {
              "model-value": e.state.run[u.key],
              "aria-label": u.label,
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              showClear: "",
              options: b.value,
              "onUpdate:modelValue": (y) => h(u.key, y)
            }, null, 8, ["model-value", "aria-label", "options", "onUpdate:modelValue"])
          ]),
          u.gap ? (i(), f("small", xc, E(u.gap), 1)) : A("", !0)
        ]))), 128)),
        k(Me, {
          class: "work-disclosure",
          label: "Board automation defaults"
        }, {
          default: j(() => [
            n("div", Cc, [
              m[44] || (m[44] = n("p", { class: "work-muted" }, "These values apply to automated states without their own limit.", -1)),
              k(Ht, {
                "model-value": e.draft.policy?.stage_timeout,
                label: "Default attempt timeout",
                "onUpdate:modelValue": m[20] || (m[20] = (u) => (e.draft.policy ??= {}).stage_timeout = u),
                onValidity: m[21] || (m[21] = (u, y) => l("validity", y, u))
              }, null, 8, ["model-value"]),
              n("label", Sc, [
                m[43] || (m[43] = n("span", { class: "work-spacer" }, "Default maximum visits", -1)),
                k(s(xt), {
                  "model-value": e.draft.policy?.stage_max_visits ?? null,
                  "aria-label": "Default maximum visits",
                  min: 1,
                  useGrouping: !1,
                  placeholder: "5",
                  "onUpdate:modelValue": m[22] || (m[22] = (u) => (e.draft.policy ??= {}).stage_max_visits = u ?? void 0)
                }, null, 8, ["model-value"])
              ])
            ])
          ]),
          _: 1
        })
      ], 64)) : A("", !0),
      e.state.kind === "parallel" && e.state.regions ? (i(), f(Y, { key: 3 }, [
        m[52] || (m[52] = n("h4", { class: "work-process-group" }, "Lanes", -1)),
        (i(!0), f(Y, null, se(e.state.regions, (u, y) => (i(), f("div", {
          key: y,
          class: "work-process-value work-stack work-tight"
        }, [
          n("div", Tc, [
            n("span", null, "Lane " + E(y + 1), 1),
            m[48] || (m[48] = n("span", { class: "work-spacer" }, null, -1)),
            k(s(Z), {
              severity: "danger",
              text: "",
              size: "small",
              "aria-label": "Remove lane",
              onClick: (p) => e.state.regions.splice(y, 1)
            }, {
              default: j(() => [
                k(s(ce), { icon: "tabler:trash" })
              ]),
              _: 1
            }, 8, ["onClick"])
          ]),
          n("label", Ic, [
            m[49] || (m[49] = W("Starts at", -1)),
            k(s(fe), {
              "aria-label": "Lane starts at",
              modelValue: u.initial,
              "onUpdate:modelValue": (p) => u.initial = p,
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              options: e.process.states.filter((p) => p.id !== e.state.id).map((p) => ({ label: s(ve)(p), value: p.id }))
            }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
          ])
        ]))), 128)),
        k(s(Z), {
          label: "Add lane",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: m[23] || (m[23] = (u) => e.state.regions.push({
            id: s(ta)("region", e.state.regions),
            initial: e.process.states.find((y) => y.id !== e.state.id)?.id ?? ""
          }))
        }, {
          icon: j(() => [
            k(s(ce), { icon: "tabler:plus" })
          ]),
          _: 1
        }),
        n("label", Dc, [
          m[50] || (m[50] = W("Finish rule", -1)),
          k(s(fe), {
            "model-value": typeof e.state.join == "number" ? "count" : e.state.join ?? "all",
            appendTo: "self",
            options: [
              { label: "All must pass", value: "all" },
              { label: "Any may pass", value: "any" },
              { label: "A number must pass", value: "count" }
            ],
            optionLabel: "label",
            optionValue: "value",
            "onUpdate:modelValue": m[24] || (m[24] = (u) => e.state.join = u === "count" ? 1 : u)
          }, null, 8, ["model-value"])
        ]),
        typeof e.state.join == "number" ? (i(), f("label", Uc, [
          m[51] || (m[51] = n("span", { class: "work-spacer" }, "Lanes needed", -1)),
          k(s(xt), {
            modelValue: e.state.join,
            "onUpdate:modelValue": m[25] || (m[25] = (u) => e.state.join = u),
            min: 1,
            max: e.state.regions.length,
            useGrouping: !1
          }, null, 8, ["modelValue", "max"])
        ])) : A("", !0)
      ], 64)) : A("", !0),
      k(Me, {
        class: "work-disclosure",
        label: "Advanced state settings"
      }, {
        default: j(() => [
          n("div", Ac, [
            m[55] || (m[55] = n("h4", { class: "work-process-group" }, "Assignment and conditions", -1)),
            n("label", Ec, [
              m[53] || (m[53] = W("Stage label", -1)),
              k(s(Ie), {
                "model-value": e.state.stage,
                "aria-label": "Stage label",
                "onUpdate:modelValue": m[26] || (m[26] = (u) => e.state.stage = u || void 0)
              }, null, 8, ["model-value"])
            ]),
            !e.state.kind || e.state.kind === "human" || e.state.kind === "parallel" ? (i(), f(Y, { key: 0 }, [
              n("label", Oc, [
                k(s(lt), {
                  "model-value": !!e.state.awaiting,
                  "aria-label": "Awaiting people",
                  "onUpdate:modelValue": m[27] || (m[27] = (u) => e.state.awaiting = u ? { group: "" } : void 0)
                }, null, 8, ["model-value"]),
                m[54] || (m[54] = W("Awaiting people", -1))
              ]),
              e.state.awaiting ? (i(), K(_u, {
                key: 0,
                modelValue: e.state.awaiting,
                "onUpdate:modelValue": m[28] || (m[28] = (u) => e.state.awaiting = u),
                draft: e.draft,
                "board-id": e.boardId,
                label: "Awaiting",
                onValidity: m[29] || (m[29] = (u) => l("validity", "awaiting", u))
              }, null, 8, ["modelValue", "draft", "board-id"])) : A("", !0)
            ], 64)) : A("", !0),
            k(Zl, {
              "board-id": e.boardId,
              modelValue: e.state.assign,
              "onUpdate:modelValue": m[30] || (m[30] = (u) => e.state.assign = u),
              label: "Assign to"
            }, null, 8, ["board-id", "modelValue"]),
            k(Mt, {
              label: "State checks",
              example: ["installed-check"],
              "model-value": e.state.invariants,
              shape: "array",
              "onUpdate:modelValue": m[31] || (m[31] = (u) => e.state.invariants = u),
              onValidity: m[32] || (m[32] = (u) => l("validity", "invariants", u))
            }, null, 8, ["model-value"]),
            k(Yu, {
              state: e.state,
              draft: e.draft,
              onValidity: m[33] || (m[33] = (u, y) => l("validity", "timer-" + u, y))
            }, null, 8, ["state", "draft"])
          ])
        ]),
        _: 1
      })
    ]));
  }
}), Pc = { class: "work-stack work-transition-settings" }, Nc = { class: "work-stack work-tight" }, Mc = { class: "work-row" }, Fc = { key: 0 }, Lc = { class: "work-stack" }, Bc = { class: "work-row" }, zc = { class: "work-row" }, jc = { class: "work-stack work-tight" }, qc = { class: "work-row" }, Wc = { class: "work-stack work-tight" }, Gc = { class: "work-stack work-tight" }, Kc = /* @__PURE__ */ ge({
  __name: "TransitionSettings",
  props: {
    transition: {},
    process: {},
    draft: {},
    boardId: {},
    guards: {}
  },
  emits: ["validity"],
  setup(e, { emit: a }) {
    const t = e, l = a;
    function o() {
      (t.transition.set ??= []).push({ field: t.draft.fields?.[0]?.code ?? "", value: "" });
    }
    function r(v, h) {
      const d = t.transition.set?.[v];
      !d || !t.transition.set || (t.transition.set[v] = { field: d.field, ...h === "clear" ? { clear: !0 } : h === "copy" ? { copy: "" } : { value: "" } });
    }
    function c(v) {
      return !v || typeof v != "object" || !("field" in v) || typeof v.field != "string" ? !1 : "clear" in v ? v.clear === !0 && !("copy" in v) && !("value" in v) : "copy" in v ? typeof v.copy == "string" && !("value" in v) : "value" in v;
    }
    function g(v) {
      if (v !== void 0 && (!Array.isArray(v) || !v.every(c)))
        return "Each effect needs a field and exactly one of value, clear (true), or copy (a source field).";
      t.transition.set = v;
    }
    function b(v) {
      if (v !== void 0 && (!Array.isArray(v) || !v.every((h) => typeof h == "string")))
        return "Enter guard IDs as strings.";
      t.transition.guards = v;
    }
    return (v, h) => (i(), f("div", Pc, [
      n("label", Nc, [
        h[13] || (h[13] = W("To state", -1)),
        k(s(fe), {
          modelValue: e.transition.to,
          "onUpdate:modelValue": h[0] || (h[0] = (d) => e.transition.to = d),
          "aria-label": "To state",
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          options: e.process.states.map((d) => ({ label: s(ve)(d), value: d.id }))
        }, null, 8, ["modelValue", "options"])
      ]),
      n("label", Mc, [
        h[14] || (h[14] = n("span", { class: "work-spacer" }, "Works from any state", -1)),
        k(s(lt), {
          "model-value": e.transition.from === "any",
          "aria-label": "Works from any state",
          "onUpdate:modelValue": h[1] || (h[1] = (d) => e.transition.from = d ? "any" : [])
        }, null, 8, ["model-value"])
      ]),
      e.transition.from !== "any" ? (i(), K(pt, {
        key: 0,
        label: "From states",
        options: e.process.states.map((d) => ({ value: d.id, label: s(ve)(d) })),
        modelValue: e.transition.from,
        "onUpdate:modelValue": h[2] || (h[2] = (d) => e.transition.from = d)
      }, null, 8, ["options", "modelValue"])) : A("", !0),
      h[22] || (h[22] = n("h4", { class: "work-process-group" }, "Must be filled", -1)),
      k(pt, {
        label: "Required fields",
        options: e.draft.fields?.map((d) => ({ value: d.code, label: d.title || d.code })) ?? [],
        modelValue: e.transition.require,
        "onUpdate:modelValue": h[3] || (h[3] = (d) => e.transition.require = d)
      }, null, 8, ["options", "modelValue"]),
      h[23] || (h[23] = n("h4", { class: "work-process-group" }, "Only when", -1)),
      k(Xl, {
        label: "Allow this transition when",
        draft: e.draft,
        "board-id": e.boardId,
        "model-value": e.transition.when,
        "onUpdate:modelValue": h[4] || (h[4] = (d) => e.transition.when = d),
        onValidity: h[5] || (h[5] = (d) => l("validity", "when", d))
      }, null, 8, ["draft", "board-id", "model-value"]),
      e.guards?.length || e.transition.guards?.length ? (i(), K(pt, {
        key: 1,
        label: "Installed checks",
        options: [...(e.guards ?? []).map((d) => ({ value: d.id, label: d.title })), ...(e.transition.guards ?? []).filter((d) => !e.guards?.some((m) => m.id === d)).map((d) => ({ value: d, label: e.guards ? "Unavailable check" : "Configured check" }))],
        modelValue: e.transition.guards,
        "onUpdate:modelValue": h[6] || (h[6] = (d) => e.transition.guards = d)
      }, null, 8, ["options", "modelValue"])) : A("", !0),
      (i(!0), f(Y, null, se(e.guards?.filter((d) => e.transition.guards?.includes(d.id)) ?? [], (d) => (i(), f("p", {
        key: d.id,
        class: "work-muted work-small"
      }, [
        W(E(d.description || d.title + " can stop this transition.") + " ", 1),
        d.reads?.length ? (i(), f("span", Fc, " Checks " + E(d.reads.map((m) => e.draft.fields?.find((u) => u.code === m)?.title || "a configured field").join(", ")) + ".", 1)) : A("", !0)
      ]))), 128)),
      k(Me, {
        class: "work-disclosure",
        label: "Advanced transition settings"
      }, {
        default: j(() => [
          n("div", Lc, [
            n("label", Bc, [
              h[15] || (h[15] = n("span", { class: "work-spacer" }, "Happens automatically", -1)),
              k(s(lt), {
                "model-value": e.transition.auto,
                "onUpdate:modelValue": h[7] || (h[7] = (d) => {
                  e.transition.auto = d, d || delete e.transition.default;
                }),
                "aria-label": "Automatic transition"
              }, null, 8, ["model-value"])
            ]),
            n("label", zc, [
              h[16] || (h[16] = n("span", { class: "work-spacer" }, "Default automatic transition", -1)),
              k(s(lt), {
                modelValue: e.transition.default,
                "onUpdate:modelValue": h[8] || (h[8] = (d) => e.transition.default = d),
                disabled: !e.transition.auto,
                "aria-label": "Default transition"
              }, null, 8, ["modelValue", "disabled"])
            ]),
            h[21] || (h[21] = n("h4", { class: "work-process-group" }, "Also sets", -1)),
            (i(!0), f(Y, null, se(e.transition.set ?? [], (d, m) => (i(), f("div", {
              key: m,
              class: "work-process-value work-stack work-tight"
            }, [
              n("label", jc, [
                h[17] || (h[17] = W("Field", -1)),
                k(s(fe), {
                  modelValue: d.field,
                  "onUpdate:modelValue": (u) => d.field = u,
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  options: e.draft.fields?.map((u) => ({ value: u.code, label: u.title || u.code })) ?? []
                }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
              ]),
              n("div", qc, [
                k(s(fe), {
                  "model-value": d.clear ? "clear" : d.copy !== void 0 ? "copy" : "value",
                  "aria-label": "Value action",
                  appendTo: "self",
                  options: [
                    { label: "Set value", value: "value" },
                    { label: "Clear value", value: "clear" },
                    { label: "Copy field", value: "copy" }
                  ],
                  optionLabel: "label",
                  optionValue: "value",
                  "onUpdate:modelValue": (u) => r(m, u)
                }, null, 8, ["model-value", "onUpdate:modelValue"]),
                k(s(Z), {
                  text: "",
                  severity: "danger",
                  "aria-label": "Remove value " + (m + 1),
                  onClick: (u) => e.transition.set?.splice(m, 1)
                }, {
                  default: j(() => [
                    k(s(ce), { icon: "tabler:trash" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])
              ]),
              d.copy !== void 0 ? (i(), K(s(fe), {
                key: 0,
                modelValue: d.copy,
                "onUpdate:modelValue": (u) => d.copy = u,
                "aria-label": "Copy from field",
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: e.draft.fields?.map((u) => ({ value: u.code, label: u.title || u.code })) ?? []
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])) : d.clear ? A("", !0) : (i(!0), f(Y, { key: 1 }, se(e.draft.fields?.filter((u) => u.code === d.field) ?? [], (u) => (i(), K(Go, {
                key: u.code,
                "board-id": e.boardId ?? "",
                field: u,
                modelValue: d.value,
                "onUpdate:modelValue": (y) => d.value = y,
                onValidity: (y) => l("validity", "effect-" + m, y)
              }, null, 8, ["board-id", "field", "modelValue", "onUpdate:modelValue", "onValidity"]))), 128))
            ]))), 128)),
            k(s(Z), {
              label: "Add value",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: o
            }, {
              icon: j(() => [
                k(s(ce), { icon: "tabler:plus" })
              ]),
              _: 1
            }),
            n("label", Wc, [
              h[18] || (h[18] = W("Offer to people", -1)),
              k(s(fe), {
                "model-value": e.transition.people,
                "aria-label": "Offer to people",
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: [{ label: "Work default", value: void 0 }, { label: "Offer explicitly", value: !0 }, { label: "Process engine only", value: !1 }],
                "onUpdate:modelValue": h[9] || (h[9] = (d) => e.transition.people = d)
              }, null, 8, ["model-value"]),
              h[19] || (h[19] = n("span", { class: "work-muted work-small" }, "Work default can hide a stage route from the list while still allowing it by name. Process engine only reserves the route for the engine and board administrators using force.", -1))
            ]),
            n("label", Gc, [
              h[20] || (h[20] = W("Evaluation order", -1)),
              k(s(xt), {
                "model-value": e.transition.order ?? null,
                "aria-label": "Transition order",
                min: 0,
                useGrouping: !1,
                "onUpdate:modelValue": h[10] || (h[10] = (d) => e.transition.order = d ?? void 0)
              }, null, 8, ["model-value"])
            ]),
            k(Mt, {
              label: "Set values",
              "model-value": e.transition.set,
              shape: "array",
              commit: g,
              onValidity: h[11] || (h[11] = (d) => l("validity", "set", d))
            }, null, 8, ["model-value"]),
            k(Mt, {
              label: "Guards",
              "model-value": e.transition.guards,
              shape: "array",
              commit: b,
              onValidity: h[12] || (h[12] = (d) => l("validity", "guards", d))
            }, null, 8, ["model-value"])
          ])
        ]),
        _: 1
      })
    ]));
  }
}), Hc = ["aria-label", "aria-keyshortcuts", "onKeydown"], Jc = { class: "work-row" }, Yc = {
  key: 0,
  class: "work-stack work-tight"
}, Xc = { class: "work-process-meaning" }, Zc = {
  key: 1,
  class: "work-muted"
}, Qc = { class: "work-stack work-tight" }, _c = { class: "work-next-transition work-stack work-tight" }, ev = { class: "work-row work-wrap" }, tv = { class: "work-process-inspector-foot" }, av = { class: "work-row work-transition-actions" }, lv = { class: "work-process-meaning" }, ov = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, iv = { class: "work-stack work-tight" }, nv = /* @__PURE__ */ ge({
  __name: "ProcessInspector",
  props: {
    process: {},
    draft: {},
    boardId: {},
    guards: {},
    error: {},
    selectedState: {},
    selectedTransition: {},
    insertedRoute: {},
    processCounts: {}
  },
  emits: ["close", "focus-editor", "validity", "kind", "connect", "remove-state", "remove-transition"],
  setup(e, { expose: a, emit: t }) {
    const l = e, o = t, r = B(), c = B(!1), g = B(!1), b = B("");
    let v;
    function h() {
      v = void 0, c.value = !1, g.value = !1, b.value = "";
    }
    async function d(w) {
      h(), v = w, await mt(), r.value && (r.value.scrollTop = 0, r.value.focus({ preventScroll: !0 }), (r.value.closest(".work-settings-shell")?.clientWidth ?? 1 / 0) <= 700 && r.value.scrollIntoView?.({ block: "nearest" }));
    }
    async function m() {
      const w = v;
      o("close"), await mt(), w?.isConnected ? w.focus() : o("focus-editor");
    }
    async function u() {
      c.value = !0, await mt(), r.value?.querySelector('[aria-label="State name"]')?.focus();
    }
    async function y(w) {
      b.value = "", g.value = w, await mt();
      const I = w ? '[role="combobox"]' : "button";
      r.value?.querySelector(".work-next-transition " + I)?.focus();
    }
    function p(w) {
      !l.selectedTransition || w.defaultPrevented || w.repeat || (w.preventDefault(), o("remove-transition", l.selectedTransition));
    }
    return a({ open: d, close: m, reset: h, editName: u, removeByShortcut: p }), (w, I) => (i(), K(Gl, { name: "work-panel" }, {
      default: j(() => [
        e.selectedState || e.selectedTransition ? (i(), f("aside", {
          key: 0,
          ref_key: "panel",
          ref: r,
          class: "work-process-sideform",
          tabindex: "-1",
          "aria-label": e.selectedState ? "State inspector" : "Transition inspector",
          "aria-keyshortcuts": e.selectedTransition ? "Delete Backspace" : void 0,
          onKeydown: [
            je(Pe(p, ["self"]), ["delete"]),
            je(Pe(p, ["self"]), ["backspace"])
          ]
        }, [
          (i(!0), f(Y, null, se(e.selectedState ? [e.selectedState] : [], (x) => (i(), f(Y, {
            key: x.id
          }, [
            n("header", Jc, [
              c.value ? (i(), K(s(Ie), {
                key: 1,
                modelValue: x.name,
                "onUpdate:modelValue": (O) => x.name = O,
                class: "work-process-name",
                "aria-label": "State name",
                onBlur: I[0] || (I[0] = (O) => c.value = !1)
              }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (i(), K(Yl, {
                key: 0,
                class: "work-process-state-title",
                "aria-label": "Rename state",
                onActivate: u
              }, {
                default: j(() => [
                  n("span", null, E(s(ve)(x)), 1)
                ]),
                _: 2
              }, 1024)),
              k(s(Z), {
                severity: "secondary",
                text: "",
                size: "small",
                "aria-label": "Close state editor",
                onClick: m
              }, {
                default: j(() => [
                  k(s(ce), { icon: "tabler:x" })
                ]),
                _: 1
              })
            ]),
            e.insertedRoute ? (i(), f("div", Yc, [
              I[4] || (I[4] = n("p", { class: "work-field-label" }, "New route", -1)),
              n("p", null, E(e.insertedRoute), 1)
            ])) : A("", !0),
            n("p", Xc, E(s(Bi)(x, e.draft)), 1),
            e.processCounts ? (i(), f("p", Zc, E(e.processCounts[x.id] ?? 0) + " " + E(e.processCounts[x.id] === 1 ? "item" : "items") + " currently here", 1)) : A("", !0),
            k(Rc, {
              state: x,
              process: e.process,
              draft: e.draft,
              "board-id": e.boardId,
              onKind: (O) => o("kind", x, O),
              onValidity: (O, R) => o("validity", O.includes("duration:") ? O : e.process.id + ":" + x.id + ":" + O, R)
            }, null, 8, ["state", "process", "draft", "board-id", "onKind", "onValidity"]),
            n("label", Qc, [
              I[5] || (I[5] = W("Phase", -1)),
              k(s(fe), {
                "aria-label": "Phase",
                modelValue: x.category,
                "onUpdate:modelValue": (O) => x.category = O,
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: ["triage", "backlog", ...s(Mo)].map((O) => ({ label: s(Nt)(O), value: O }))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
            ]),
            n("div", _c, [
              g.value ? (i(), f(Y, { key: 1 }, [
                k(s(fe), {
                  modelValue: b.value,
                  "onUpdate:modelValue": I[2] || (I[2] = (O) => b.value = O),
                  "aria-label": "Next state",
                  placeholder: "Choose the next state",
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  options: e.process.states.filter((O) => O !== x).map((O) => ({ label: s(ve)(O), value: O.id }))
                }, null, 8, ["modelValue", "options"]),
                n("div", ev, [
                  k(s(Z), {
                    label: "Add transition",
                    size: "small",
                    disabled: !b.value,
                    onClick: (O) => o("connect", x.id, b.value, s(v))
                  }, null, 8, ["disabled", "onClick"]),
                  k(s(Z), {
                    label: "Cancel",
                    severity: "secondary",
                    text: "",
                    size: "small",
                    onClick: I[3] || (I[3] = (O) => y(!1))
                  })
                ])
              ], 64)) : (i(), K(s(Z), {
                key: 0,
                label: "Add transition",
                severity: "secondary",
                outlined: "",
                size: "small",
                "aria-expanded": "false",
                disabled: e.process.states.length < 2,
                onClick: I[1] || (I[1] = (O) => y(!0))
              }, {
                icon: j(() => [
                  k(s(ce), {
                    icon: "tabler:plus",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled"]))
            ]),
            n("footer", tv, [
              k(s(Z), {
                label: "Remove state",
                severity: "danger",
                text: "",
                size: "small",
                onClick: (O) => o("remove-state", x)
              }, {
                icon: j(() => [
                  k(s(ce), { icon: "tabler:trash" })
                ]),
                _: 1
              }, 8, ["onClick"])
            ])
          ], 64))), 128)),
          (i(!0), f(Y, null, se(e.selectedTransition ? [e.selectedTransition] : [], (x) => (i(), f(Y, {
            key: x.id
          }, [
            n("header", av, [
              I[6] || (I[6] = n("h3", null, "Transition", -1)),
              k(s(Z), {
                type: "button",
                label: "Remove transition",
                severity: "danger",
                text: "",
                size: "small",
                onClick: (O) => o("remove-transition", x)
              }, {
                icon: j(() => [
                  k(s(ce), { icon: "tabler:trash" })
                ]),
                _: 1
              }, 8, ["onClick"]),
              k(s(Z), {
                severity: "secondary",
                text: "",
                size: "small",
                "aria-label": "Close transition editor",
                onClick: m
              }, {
                default: j(() => [
                  k(s(ce), { icon: "tabler:x" })
                ]),
                _: 1
              })
            ]),
            n("p", lv, E(x.from === "any" ? "Any state" : x.from.map((O) => s(ve)(e.process.states.find((R) => R.id === O))).join(", ")) + " → " + E(s(ve)(e.process.states.find((O) => O.id === x.to))), 1),
            k(ri, {
              transition: x,
              process: e.process,
              draft: e.draft,
              guards: e.guards
            }, null, 8, ["transition", "process", "draft", "guards"]),
            e.error ? (i(), f("p", ov, E(e.error), 1)) : A("", !0),
            n("label", iv, [
              I[7] || (I[7] = W("Name", -1)),
              k(s(Ie), {
                modelValue: x.name,
                "onUpdate:modelValue": (O) => x.name = O,
                placeholder: s(Ge)(x),
                "aria-label": "Transition name"
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            k(Kc, {
              transition: x,
              process: e.process,
              draft: e.draft,
              "board-id": e.boardId,
              guards: e.guards,
              onValidity: (O, R) => o("validity", e.process.id + ":transition-" + x.id + ":" + O, R)
            }, null, 8, ["transition", "process", "draft", "board-id", "guards", "onValidity"])
          ], 64))), 128))
        ], 40, Hc)) : A("", !0)
      ]),
      _: 1
    }));
  }
}), sv = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, rv = { key: 1 }, dv = { class: "work-muted" }, uv = {
  key: 2,
  class: "work-map-zoom",
  role: "group",
  "aria-label": "Map zoom"
}, cv = { class: "work-stack" }, vv = { class: "work-stack work-tight" }, fv = {
  key: 0,
  class: "work-muted"
}, mv = { class: "work-stack work-tight" }, pv = { class: "work-dialog-actions" }, gv = /* @__PURE__ */ ge({
  __name: "ProcessEditor",
  props: {
    draft: {},
    guardRemoval: { type: Function },
    issues: {},
    boardId: {},
    counts: {},
    countTypes: {},
    guards: {},
    createForItemType: { type: Boolean },
    creationOpener: {}
  },
  emits: ["validity", "created", "cancel-creation"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = tl(ll, void 0), r = F(() => t.draft.processes ?? []), c = B(!1), g = B(""), b = B(""), v = B(""), h = B("Map");
    ye(() => t.createForItemType, (T, $) => {
      !T && !$ || (g.value = "", c.value = !!T);
    }, { immediate: !0 });
    const d = B(), m = B(), u = B(), y = B(), p = B(), w = B(), I = /* @__PURE__ */ new WeakMap(), x = F(() => r.value.find((T) => T.id === b.value) ?? r.value[0]), O = F(() => {
      const T = d.value, $ = x.value, P = T && I.get(T);
      if (!T || !$ || !P) return;
      const { entry: N, continuation: U } = P;
      if (!$.transitions?.includes(N) || N.to !== T.id) return;
      const V = [
        N.from === "any" ? "Any state" : N.from.map((G) => ve($.states.find((D) => D.id === G))).join(", "),
        ve(T)
      ];
      return U && $.transitions.includes(U) && (U.from === "any" || U.from.includes(T.id)) && V.push(ve($.states.find((G) => G.id === U.to))), V.join(" → ");
    }), R = B(!1);
    function q(T) {
      R.value = !0, h.value = T;
    }
    function ae() {
      !R.value && y.value?.clientWidth && (h.value = y.value.clientWidth < 480 && (x.value?.states.length ?? 0) > 6 ? "List" : "Map");
    }
    let X;
    Sa(() => {
      ae(), y.value && typeof ResizeObserver < "u" && (X = new ResizeObserver(ae), X.observe(y.value));
    }), wt(() => X?.disconnect()), ye(x, () => {
      R.value = !1, ae();
    });
    function oe() {
      p.value?.reset(), d.value = void 0, m.value = void 0, v.value = "";
    }
    function re() {
      const T = o?.selected.value;
      T?.startsWith("workflow/") && o?.choose("workflow", T.slice(9), !1), oe();
    }
    function de() {
      h.value === "Map" ? u.value?.focus() : w.value?.focus();
    }
    function ue(T, $) {
      d.value = T, m.value = void 0, v.value = "", x.value && o?.choose("workflow", x.value.id + ".state." + T.id, !0), p.value?.open($);
    }
    function te(T, $) {
      m.value = T, d.value = void 0, v.value = "", x.value && o?.choose("workflow", x.value.id + ".transition." + T.id, !0), p.value?.open($);
    }
    ye([x, h], oe), ye([() => o?.selected.value, r], async ([T], $) => {
      if (!T?.startsWith("workflow/")) {
        $?.[0]?.startsWith("workflow/") && oe();
        return;
      }
      const [P, N, U] = T.slice(9).split("."), V = r.value.find((J) => J.id === P);
      if (!V || x.value !== V && (b.value = V.id, await mt(), o?.selected.value !== T))
        return;
      const G = N === "state" ? V.states.find((J) => J.id === U) : void 0, D = N === "transition" ? V.transitions?.find((J) => J.id === U) : void 0;
      G === d.value && D === m.value || (oe(), d.value = G, m.value = D);
    }, { immediate: !0, flush: "post" });
    const M = F(() => {
      if (!t.counts || !x.value) return;
      const T = t.countTypes?.filter(($) => $.process === x.value?.id) ?? [];
      return Object.fromEntries(x.value.states.map(($) => [
        $.id,
        T.reduce((P, N) => P + (t.counts?.[N.id]?.[$.id] ?? 0), 0)
      ]));
    }), _ = F(() => (t.guards ?? []).filter((T) => t.draft.plugins?.some(($) => $.use === T.plugin))), L = F(() => Object.keys(t.draft.policy?.wip ?? {}).filter((T) => !r.value.some(($) => $.states.some((P) => P.id === T))));
    function ee() {
      const T = g.value.trim();
      if (!T) return;
      const $ = T.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "process", P = (/^[a-z]/.test($) ? $ : "process_" + $).slice(0, 40), N = r.value.some((U) => U.id === P) ? ta(P, r.value) : P;
      (t.draft.processes ??= []).push({ id: N, name: T, initial: "todo", states: [{ id: "todo", name: "To do", category: "unstarted" }], transitions: [] }), b.value = N, g.value = "", c.value = !1, l("created", N);
    }
    function he() {
      c.value = !1, l("cancel-creation");
    }
    async function xe(T, $) {
      const P = { id: ta("state", T.states), name: "New state", category: "started" }, N = Ba(T), U = N.at(-1), V = d.value ?? (U?.category === "completed" ? N.at(-2) : U), G = V ? T.states.indexOf(V) : -1, D = V ? G + 1 : T.states.length, J = V && T.transitions?.filter((Ve) => Ve.from !== "any" && Ve.from.length === 1 && Ve.from[0] === V.id && !vo(T, Ve).length), ne = J?.find((Ve) => Ve.default) ?? J?.find((Ve) => T.states.findIndex((He) => He.id === Ve.to) > G);
      T.states.splice(D, 0, P);
      const ke = T.states[D];
      if (V && V.category !== "completed" && V.category !== "canceled") {
        const Ve = T.transitions ??= [], He = ne?.auto === !0 && ne.default === !0, Ze = {
          id: ta("transition", Ve),
          name: "Continue",
          from: [ne ? ke.id : V.id],
          to: ne?.to ?? ke.id,
          ...He ? { auto: !0, default: !0 } : {}
        };
        ne && (ne.to = ke.id), Ve.push(Ze);
        const It = Ve[Ve.length - 1];
        I.set(ke, { entry: ne ?? It, continuation: ne ? It : void 0, automatic: He });
      }
      ue(ke, $), await p.value?.editName();
    }
    function Ue(T, $) {
      const P = I.get(T), N = P?.continuation;
      !N || P.automatic || N.from === "any" || N.from.length !== 1 || N.from[0] !== T.id || ($ === "gate" ? (N.auto = !0, N.default = !0) : (delete N.auto, delete N.default));
    }
    function Ae(T, $, P) {
      const N = x.value;
      if (!N || !$ || T === $) return;
      const U = N.transitions ??= [], V = `to_${$}`;
      let G = V.slice(0, 40), D = 2;
      for (; U.some((ne) => ne.id === G); ) {
        const ne = `_${D++}`;
        G = V.slice(0, 40 - ne.length) + ne;
      }
      const J = { id: G, name: `To ${ve(N.states.find((ne) => ne.id === $)).toLowerCase()}`, from: [T], to: $ };
      U.push(J), te(J, P);
    }
    function Se(T, $) {
      const P = d.value ?? T.states.find((V) => V.id === T.initial) ?? T.states[0], N = T.states.find((V) => V.id !== P?.id);
      if (!P || !N) return;
      const U = { id: ta("transition", T.transitions ?? []), name: "To " + ve(N), from: [P.id], to: N.id };
      (T.transitions ??= []).push(U), te(U, $);
    }
    async function we(T) {
      const $ = x.value, P = $?.transitions?.indexOf(T) ?? -1;
      if (!$ || P < 0) return;
      const N = vo($, T);
      if (N.length) {
        v.value = `Used by ${N.join(", ")}. Update those references first.`;
        return;
      }
      $.transitions.splice(P, 1), oe(), await mt(), de();
    }
    function S(T, $) {
      const P = zi(T, $);
      if (P.length) {
        v.value = `${ve($)} is used by ${P.join(", ")}. Update these references first.`;
        return;
      }
      T.states.splice(T.states.indexOf($), 1), p.value?.close();
    }
    async function C(T) {
      const $ = t.draft.item_types?.filter((N) => N.process === T.id).map((N) => N.title || "Untitled item type") ?? [];
      if ($.length) {
        v.value = `Used by ${$.join(", ")}. Choose a different workflow for those item types first.`;
        return;
      }
      const P = await t.guardRemoval?.("processes", T.id);
      if (P) {
        v.value = P;
        return;
      }
      Ta(t.draft, "processes", T.id), b.value = "", oe();
    }
    return (T, $) => (i(), f("section", {
      ref_key: "editor",
      ref: y,
      class: "work-process-editor work-stack",
      "aria-label": "Workflow editor",
      onKeydown: $[17] || ($[17] = je((P) => (d.value || m.value) && p.value?.close(), ["esc"]))
    }, [
      v.value && !m.value ? (i(), f("p", sv, E(v.value), 1)) : A("", !0),
      (i(!0), f(Y, null, se(e.issues?.filter((P) => P.code === "process " + x.value?.id) ?? [], (P) => (i(), f("p", {
        key: P.what + P.detail,
        class: "work-error work-small",
        role: "alert"
      }, E(s(al)(P)) + " · " + E(P.what), 1))), 128)),
      x.value ? (i(), f("div", {
        key: 1,
        class: dt(["work-process-builder", { "work-process-inspecting": d.value || m.value }])
      }, [
        n("div", {
          ref_key: "tools",
          ref: w,
          class: "work-process-controls",
          role: "toolbar",
          "aria-label": "Workflow tools",
          tabindex: "-1"
        }, [
          r.value.length > 1 ? (i(), K(s(fe), {
            key: 0,
            "model-value": x.value.id,
            "aria-label": "Workflow",
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            options: r.value.map((P) => ({ label: P.name || "Untitled workflow", value: P.id })),
            "onUpdate:modelValue": $[0] || ($[0] = (P) => b.value = P)
          }, null, 8, ["model-value", "options"])) : (i(), f("strong", rv, E(x.value.name || "Untitled workflow"), 1)),
          k(s(Z), {
            label: "Add state",
            severity: "secondary",
            outlined: "",
            onClick: $[1] || ($[1] = (P) => xe(x.value, P.currentTarget))
          }, {
            icon: j(() => [
              k(s(ce), { icon: "tabler:plus" })
            ]),
            _: 1
          }),
          k(s(Z), {
            label: "Add transition",
            severity: "secondary",
            outlined: "",
            disabled: x.value.states.length < 2,
            onClick: $[2] || ($[2] = (P) => Se(x.value, P.currentTarget))
          }, null, 8, ["disabled"]),
          k(s(fe), {
            modelValue: x.value.initial,
            "onUpdate:modelValue": $[3] || ($[3] = (P) => x.value.initial = P),
            "aria-label": "Starts in " + s(ve)(x.value.states.find((P) => P.id === x.value.initial)),
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            options: x.value.states.map((P) => ({ label: s(ve)(P), value: P.id }))
          }, {
            value: j(() => [
              n("span", dv, "Starts in " + E(s(ve)(x.value.states.find((P) => P.id === x.value.initial))), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "aria-label", "options"]),
          $[18] || ($[18] = n("span", { class: "work-spacer" }, null, -1)),
          h.value === "Map" ? (i(), f("div", uv, [
            k(s(Z), {
              label: "Fit",
              title: "Fit the map to a readable width",
              text: "",
              severity: "secondary",
              size: "small",
              onClick: $[4] || ($[4] = (P) => u.value?.fit())
            }, {
              icon: j(() => [
                k(s(ce), { icon: "tabler:arrows-maximize" })
              ]),
              _: 1
            }),
            h.value === "Map" ? (i(), K(s(Z), {
              key: 0,
              "aria-label": "Zoom out",
              title: "Zoom out",
              text: "",
              severity: "secondary",
              size: "small",
              onClick: $[5] || ($[5] = (P) => u.value?.zoomOut())
            }, {
              default: j(() => [
                k(s(ce), { icon: "tabler:minus" })
              ]),
              _: 1
            })) : A("", !0),
            h.value === "Map" ? (i(), K(s(Z), {
              key: 1,
              "aria-label": "Zoom in",
              title: "Zoom in",
              text: "",
              severity: "secondary",
              size: "small",
              onClick: $[6] || ($[6] = (P) => u.value?.zoomIn())
            }, {
              default: j(() => [
                k(s(ce), { icon: "tabler:plus" })
              ]),
              _: 1
            })) : A("", !0)
          ])) : A("", !0),
          k(s(Jl), {
            "model-value": h.value,
            "onUpdate:modelValue": q,
            options: ["Map", "List"],
            "allow-empty": !1,
            "aria-label": "Workflow layout"
          }, null, 8, ["model-value"]),
          k(s(Z), {
            label: "New process",
            "aria-label": "New process",
            text: "",
            severity: "secondary",
            onClick: $[7] || ($[7] = (P) => c.value = !0)
          }, {
            icon: j(() => [
              k(s(ce), { icon: "tabler:plus" })
            ]),
            _: 1
          })
        ], 512),
        h.value === "Map" ? (i(), K(Qd, {
          key: 0,
          ref_key: "graph",
          ref: u,
          process: x.value,
          draft: e.draft,
          "fit-on-open": "",
          "selected-state": d.value,
          "selected-transition": m.value,
          onState: ue,
          onTransition: te,
          onRemoveTransition: $[8] || ($[8] = (P) => p.value?.removeByShortcut(P)),
          onConnect: Ae,
          onClear: $[9] || ($[9] = (P) => p.value?.close())
        }, null, 8, ["process", "draft", "selected-state", "selected-transition"])) : (i(), K(Vu, {
          key: 1,
          process: x.value,
          draft: e.draft,
          guards: _.value,
          "selected-state": d.value,
          "selected-transition": m.value,
          counts: M.value,
          onState: ue,
          onTransition: te,
          onRemoveState: $[10] || ($[10] = (P) => S(x.value, P)),
          onRemoveTransition: we
        }, null, 8, ["process", "draft", "guards", "selected-state", "selected-transition", "counts"])),
        k(nv, {
          ref_key: "inspector",
          ref: p,
          process: x.value,
          draft: e.draft,
          "board-id": e.boardId,
          guards: _.value,
          error: v.value,
          "selected-state": d.value,
          "selected-transition": m.value,
          "inserted-route": O.value,
          "process-counts": M.value,
          onClose: re,
          onFocusEditor: de,
          onKind: Ue,
          onConnect: Ae,
          onRemoveState: $[11] || ($[11] = (P) => S(x.value, P)),
          onRemoveTransition: we,
          onValidity: $[12] || ($[12] = (P, N) => l("validity", P, N))
        }, null, 8, ["process", "draft", "board-id", "guards", "error", "selected-state", "selected-transition", "inserted-route", "process-counts"])
      ], 2)) : (i(), K(s(Z), {
        key: 2,
        label: "New process",
        severity: "secondary",
        outlined: "",
        onClick: $[13] || ($[13] = (P) => c.value = !0)
      }, {
        icon: j(() => [
          k(s(ce), { icon: "tabler:plus" })
        ]),
        _: 1
      })),
      x.value ? (i(), K(Me, {
        key: 3,
        class: "work-disclosure",
        label: "Advanced workflow settings"
      }, {
        default: j(() => [
          n("div", cv, [
            k(Me, {
              class: "work-small",
              label: "Technical details"
            }, {
              default: j(() => [...$[19] || ($[19] = [
                n("p", null, [
                  W("Workflow definitions are "),
                  n("code", null, "processes"),
                  W(" in "),
                  n("code", null, "WorkGetSchema"),
                  W(" and "),
                  n("code", null, "WorkApplySchema"),
                  W(".")
                ], -1)
              ])]),
              _: 1
            }),
            n("label", vv, [
              $[20] || ($[20] = W("Workflow name", -1)),
              k(s(Ie), {
                modelValue: x.value.name,
                "onUpdate:modelValue": $[14] || ($[14] = (P) => x.value.name = P),
                "aria-label": "Workflow name"
              }, null, 8, ["modelValue"])
            ]),
            L.value.length ? (i(), f("p", fv, "Some item limits belong to removed states.")) : A("", !0),
            (i(!0), f(Y, null, se(L.value, (P, N) => (i(), K(s(Z), {
              key: P,
              label: "Clear limit for removed state " + (N + 1),
              severity: "secondary",
              text: "",
              onClick: (U) => delete e.draft.policy.wip[P]
            }, null, 8, ["label", "onClick"]))), 128)),
            k(s(Z), {
              label: "Remove workflow",
              severity: "danger",
              text: "",
              size: "small",
              onClick: $[15] || ($[15] = (P) => C(x.value))
            })
          ])
        ]),
        _: 1
      })) : A("", !0),
      k(Ul, {
        visible: c.value,
        "return-focus": e.creationOpener,
        label: "New process",
        onClose: he
      }, {
        default: j(() => [
          n("form", {
            class: "work-dialog-box",
            "aria-label": "New process",
            onSubmit: Pe(ee, ["stop", "prevent"])
          }, [
            $[22] || ($[22] = n("h2", null, "New process", -1)),
            n("label", mv, [
              $[21] || ($[21] = W("Name", -1)),
              k(s(Ie), {
                modelValue: g.value,
                "onUpdate:modelValue": $[16] || ($[16] = (P) => g.value = P),
                "aria-label": "New process name",
                autofocus: "",
                required: ""
              }, null, 8, ["modelValue"])
            ]),
            n("div", pv, [
              k(s(Z), {
                label: "Cancel",
                severity: "secondary",
                outlined: "",
                onClick: he
              }),
              k(s(Z), {
                label: "Create process",
                type: "submit",
                disabled: !g.value.trim()
              }, null, 8, ["disabled"])
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible", "return-focus"])
    ], 544));
  }
}), hv = {
  class: "work-settings-card work-stack",
  "aria-label": "Existing items"
}, bv = {
  key: 0,
  class: "work-stack work-tight"
}, yv = { class: "work-row" }, kv = /* @__PURE__ */ ge({
  __name: "ProcessMigration",
  props: {
    removed: {},
    renamed: {},
    disabled: { type: Boolean },
    confirmed: { type: Boolean }
  },
  emits: ["destination", "update:confirmed"],
  setup(e) {
    const a = (t) => t + (t === 1 ? " item" : " items");
    return (t, l) => (i(), f("section", hv, [
      l[2] || (l[2] = n("h3", { class: "work-row-title" }, "Items in changed states", -1)),
      (i(!0), f(Y, null, se(e.removed, ({ process: o, state: r, count: c }) => (i(), f("label", {
        key: o.id + "/" + r.id,
        class: "work-stack work-tight"
      }, [
        W(" Move " + E(a(c)) + " from " + E(s(ve)(r)) + " to ", 1),
        k(s(fe), {
          disabled: e.disabled,
          "model-value": o.map?.[r.id],
          "aria-label": "Move items from " + s(ve)(r) + " to",
          placeholder: "Choose a state",
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          options: o.states.map((g) => ({ label: s(ve)(g), value: g.id })),
          "onUpdate:modelValue": (g) => t.$emit("destination", o, r.id, g)
        }, null, 8, ["disabled", "model-value", "aria-label", "options", "onUpdate:modelValue"])
      ]))), 128)),
      e.renamed.length ? (i(), f("div", bv, [
        (i(!0), f(Y, null, se(e.renamed, ({ process: o, state: r, count: c, name: g }) => (i(), f("p", {
          key: o.id + "/" + r.id
        }, [
          W(E(s(ve)(r)) + " becomes ", 1),
          n("strong", null, E(g), 1),
          W(" for " + E(a(c)) + ". ", 1)
        ]))), 128)),
        n("label", yv, [
          k(s(Rt), {
            binary: "",
            "model-value": e.confirmed,
            disabled: e.disabled,
            "onUpdate:modelValue": l[0] || (l[0] = (o) => t.$emit("update:confirmed", o))
          }, null, 8, ["model-value", "disabled"]),
          l[1] || (l[1] = W(" Keep these items in their renamed states ", -1))
        ])
      ])) : A("", !0)
    ]));
  }
}), wv = {
  class: "work-stack",
  "aria-label": "Links editor"
}, $v = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Vv = { class: "work-definition-meta work-muted work-small" }, xv = { class: "work-settings-grid" }, Cv = { class: "work-stack work-tight" }, Sv = {
  key: 0,
  class: "work-stack work-tight"
}, Tv = { class: "work-stack work-tight" }, Iv = { class: "work-row" }, Dv = {
  key: 0,
  class: "work-muted work-small"
}, Uv = {
  key: 1,
  class: "work-stack work-tight"
}, Av = { class: "work-settings-grid" }, Ev = {
  key: 0,
  class: "work-chips"
}, Ov = { class: "work-stack work-tight" }, Rv = { class: "work-relation-preview work-small" }, Pv = {
  key: 0,
  class: "work-muted"
}, Nv = {
  key: 0,
  class: "kx-empty"
}, Mv = /* @__PURE__ */ ge({
  __name: "RelationsEditor",
  props: {
    draft: {},
    guardRemoval: { type: Function }
  },
  setup(e) {
    const a = e, t = F(() => a.draft.relation_types ?? []), l = F(() => (a.draft.item_types ?? []).map((y) => ({ value: y.id, label: y.title || Oe(y.id) })));
    function o(y, p, w) {
      w.length ? y[p] = w : delete y[p];
    }
    function r(y, p) {
      if (!/^[a-z][a-z0-9_]{0,39}$/.test(p)) return "Start with a lowercase letter and use only lowercase letters, numbers or underscores.";
      if (y.to_types?.includes(p)) return "This ID is already in use.";
    }
    function c(y, p) {
      o(y, "to_types", [...y.to_types ?? [], p]);
    }
    function g(y) {
      return (y.to_types ?? []).filter((p) => l.value.some((w) => w.value === p));
    }
    function b(y) {
      return (y.to_types ?? []).filter((p) => !l.value.some((w) => w.value === p));
    }
    const v = B(""), h = B(!1);
    function d(y) {
      const p = y.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""), w = (/^[a-z]/.test(p) ? p : "link_" + (p || "new")).slice(0, 40);
      let I = w, x = 2;
      for (; t.value.some((O) => O.id === I); ) {
        const O = "_" + x++;
        I = w.slice(0, 40 - O.length) + O;
      }
      return I;
    }
    function m(y) {
      (a.draft.relation_types ??= []).push({ id: d(y), outward: y, inward: y, cardinality: "many" });
    }
    async function u(y) {
      if (!h.value) {
        h.value = !0, v.value = "";
        try {
          const p = await a.guardRemoval?.("relation_types", y);
          p ? v.value = p : Ta(a.draft, "relation_types", y);
        } finally {
          h.value = !1;
        }
      }
    }
    return (y, p) => (i(), f("section", wv, [
      v.value ? (i(), f("p", $v, E(v.value), 1)) : A("", !0),
      k(Ya, {
        columns: "relations",
        count: t.value.length
      }, {
        default: j(() => [
          (i(!0), f(Y, null, se(t.value, (w, I) => (i(), K(Ja, {
            "route-section": "links",
            "route-id": w.id,
            title: w.outward || s(Oe)(w.id),
            kind: w.symmetric ? "Same both ways" : "Different each way",
            key: I,
            class: "work-stack"
          }, xa({
            actions: j(() => [
              k(s(Z), {
                severity: "secondary",
                text: "",
                disabled: h.value,
                onClick: (x) => u(w.id),
                "aria-label": "Remove link type",
                size: "small"
              }, {
                default: j(() => [
                  k(s(ce), {
                    icon: "tabler:trash",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            default: j(() => [
              n("div", xv, [
                n("label", Cv, [
                  p[0] || (p[0] = W("Shown on this item ", -1)),
                  k(s(Ie), {
                    modelValue: w.outward,
                    "onUpdate:modelValue": (x) => w.outward = x,
                    "aria-label": "Shown on this item"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                w.symmetric ? A("", !0) : (i(), f("label", Sv, [
                  p[1] || (p[1] = W("Shown on the other item ", -1)),
                  k(s(Ie), {
                    modelValue: w.inward,
                    "onUpdate:modelValue": (x) => w.inward = x,
                    "aria-label": "Shown on the other item"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])),
                n("label", Tv, [
                  p[2] || (p[2] = W("Links allowed ", -1)),
                  k(s(fe), {
                    "model-value": w.cardinality ?? "many",
                    "onUpdate:modelValue": (x) => w.cardinality = x,
                    "aria-label": "Links allowed",
                    appendTo: "self",
                    optionLabel: "label",
                    optionValue: "value",
                    optionDisabled: "disabled",
                    options: [{ label: "One link", value: "one", disabled: !1 }, { label: "Many links", value: "many", disabled: !1 }]
                  }, null, 8, ["model-value", "onUpdate:modelValue"])
                ]),
                n("label", Iv, [
                  k(s(Rt), {
                    modelValue: w.symmetric,
                    "onUpdate:modelValue": (x) => w.symmetric = x,
                    disabled: !!(w.from_types?.length || w.to_types?.length),
                    "aria-label": "Same meaning in both directions",
                    binary: ""
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                  p[3] || (p[3] = W("Same meaning in both directions ", -1))
                ])
              ]),
              w.from_types?.length || w.to_types?.length ? (i(), f("p", Dv, " Clear the source and target types to use the same meaning in both directions. ")) : A("", !0),
              w.symmetric ? A("", !0) : (i(), f("div", Uv, [
                p[5] || (p[5] = n("p", { class: "work-muted work-small" }, "Leave either end empty to allow any item type there.", -1)),
                n("div", Av, [
                  k(pt, {
                    label: "Source item types",
                    options: l.value,
                    "model-value": w.from_types,
                    "onUpdate:modelValue": (x) => o(w, "from_types", x)
                  }, null, 8, ["options", "model-value", "onUpdate:modelValue"]),
                  k(pt, {
                    label: "Target item types",
                    options: l.value,
                    "model-value": g(w),
                    "onUpdate:modelValue": (x) => o(w, "to_types", [...x, ...b(w)])
                  }, null, 8, ["options", "model-value", "onUpdate:modelValue"])
                ]),
                k(Me, {
                  class: "work-disclosure",
                  label: "Peer board target types"
                }, {
                  default: j(() => [
                    p[4] || (p[4] = n("p", { class: "work-muted work-small" }, "Enter a type ID to allow that type from a peer board.", -1)),
                    b(w).length ? (i(), f("div", Ev, [
                      (i(!0), f(Y, null, se(b(w), (x) => (i(), K(s(Z), {
                        key: x,
                        severity: "secondary",
                        text: "",
                        size: "small",
                        label: x + " ×",
                        "aria-label": "Remove target type " + x,
                        onClick: (O) => o(w, "to_types", w.to_types?.filter((R) => R !== x) ?? [])
                      }, null, 8, ["label", "aria-label", "onClick"]))), 128))
                    ])) : A("", !0),
                    k(Ca, {
                      action: "Add target type",
                      label: "Target type ID",
                      maxlength: 40,
                      validate: (x) => r(w, x),
                      onAdd: (x) => c(w, x)
                    }, null, 8, ["validate", "onAdd"])
                  ]),
                  _: 2
                }, 1024)
              ])),
              k(Me, {
                class: "work-disclosure",
                label: "Advanced link settings"
              }, {
                default: j(() => [
                  n("label", Ov, [
                    p[6] || (p[6] = W("Identifier ", -1)),
                    k(s(Ie), {
                      modelValue: w.id,
                      "onUpdate:modelValue": (x) => w.id = x,
                      required: "",
                      pattern: "[a-z][a-z0-9_]*",
                      "aria-label": "Relation ID"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                _: 2
              }, 1024),
              n("p", Rv, [
                p[7] || (p[7] = n("strong", null, "This item", -1)),
                W(" " + E(w.outward || "relates to") + " ", 1),
                p[8] || (p[8] = n("strong", null, "another item", -1)),
                !w.symmetric && w.inward && w.inward !== w.outward ? (i(), f("span", Pv, " · reverse: " + E(w.inward), 1)) : A("", !0)
              ])
            ]),
            _: 2
          }, [
            !w.symmetric && w.inward && w.inward !== w.outward ? {
              name: "usage",
              fn: j(() => [
                n("span", Vv, E(w.inward), 1)
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["route-id", "title", "kind"]))), 128)),
          t.value.length ? A("", !0) : (i(), f("p", Nv, "No link types yet. Add one to connect related work.")),
          k(Ca, {
            action: "Add link type",
            label: "Link name",
            onAdd: m
          })
        ]),
        _: 1
      }, 8, ["count"])
    ]));
  }
}), Fv = ["aria-labelledby"], Lv = {
  key: 0,
  class: "kx-settings-group-head"
}, Bv = ["id"], zv = {
  key: 0,
  class: "kx-settings-group-count"
}, jv = { class: "kx-settings-group-list" }, Sl = /* @__PURE__ */ ge({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    const a = gt();
    return (t, l) => (i(), f("section", {
      class: "kx-settings-group",
      "aria-labelledby": e.title ? s(a) : void 0
    }, [
      e.title ? (i(), f("div", Lv, [
        n("h2", {
          id: s(a),
          class: "kx-settings-group-title"
        }, E(e.title), 9, Bv),
        e.count !== void 0 ? (i(), f("span", zv, E(e.count), 1)) : A("", !0)
      ])) : A("", !0),
      n("div", jv, [
        Be(t.$slots, "default")
      ])
    ], 8, Fv));
  }
}), qv = { class: "kx-settings-item-head" }, Wv = { class: "kx-settings-item-main" }, Gv = { class: "kx-settings-item-line" }, Kv = { class: "kx-settings-item-title" }, Hv = {
  key: 0,
  class: "kx-settings-item-desc"
}, Jv = {
  key: 1,
  class: "kx-settings-item-meta"
}, Yv = { class: "kx-settings-item-actions" }, Xv = ["aria-expanded", "aria-controls", "aria-label"], Zv = ["id", "inert"], Qv = { class: "kx-settings-item-clip" }, _v = { class: "kx-settings-item-body" }, Tl = /* @__PURE__ */ ge({
  __name: "SettingsItem",
  props: /* @__PURE__ */ Wl({
    title: {},
    description: {},
    expandLabel: {},
    keepMounted: { type: Boolean }
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(e) {
    const a = e, t = ql(e, "open"), l = Eo(), o = gt(), r = B(t.value);
    return ye(t, (c) => {
      c && (r.value = !0);
    }), (c, g) => (i(), f("article", {
      class: dt(["kx-settings-item", { "kx-settings-item-open": t.value && s(l).default }])
    }, [
      n("div", qv, [
        n("div", Wv, [
          n("div", Gv, [
            n("h3", Kv, E(e.title), 1),
            Be(c.$slots, "status")
          ]),
          e.description ? (i(), f("p", Hv, E(e.description), 1)) : A("", !0),
          s(l).meta ? (i(), f("p", Jv, [
            Be(c.$slots, "meta")
          ])) : A("", !0)
        ]),
        n("div", Yv, [
          s(l).default ? (i(), f("button", {
            key: 0,
            type: "button",
            class: "kx-settings-item-expand",
            "aria-expanded": t.value,
            "aria-controls": s(o),
            "aria-label": (e.expandLabel || "Details") + " " + e.title,
            onClick: g[0] || (g[0] = (b) => t.value = !t.value)
          }, [
            n("span", null, E(e.expandLabel || "Details"), 1),
            k(s(ce), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            })
          ], 8, Xv)) : A("", !0),
          Be(c.$slots, "actions")
        ])
      ]),
      s(l).default ? (i(), K(Gl, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: j(() => [
          r.value || a.keepMounted ? vt((i(), f("div", {
            key: 0,
            id: s(o),
            inert: !t.value,
            class: "kx-settings-item-panel"
          }, [
            n("div", Qv, [
              n("div", _v, [
                Be(c.$slots, "default")
              ])
            ])
          ], 8, Zv)), [
            [Vt, t.value]
          ]) : A("", !0)
        ]),
        _: 3
      })) : A("", !0)
    ], 2));
  }
});
function ao(e) {
  return typeof e.error == "string" ? e.error : e.error?.message;
}
function ef(e, a) {
  const t = ao(e);
  return e.parked ? "Stopped: " + (t ?? "Projection is parked") : t ? "Degraded: " + t : e.bootstrapping ? "Initializing" : e.last_seq >= a ? "Up to date" : "Catching up";
}
function tf(e, a) {
  const t = a?.lifecycle.error, l = a?.problem ?? e.problem;
  if (e.installed === !1)
    return { kind: "missing", status: "Not installed", cause: "This board still references a plugin that is no longer installed." };
  if (l?.code === "plugin_config_invalid" || t?.code === "plugin_config_invalid")
    return { kind: "configuration", status: "Needs configuration", cause: l?.message ?? t?.message };
  if (l) return { kind: "manifest", status: "Unavailable", cause: l.message };
  if (t?.source === "schema_provider")
    return { kind: "provider", status: "Setup failed", cause: "The plugin could not prepare its fields: " + t.message };
  if (t?.code === "plugin_projection_gap")
    return { kind: "history", status: "Needs attention", cause: t.message, floor: t.floor };
  if (a?.lifecycle.state === "failed")
    return { kind: "setup", status: "Setup failed", cause: t?.message ?? "Work could not prepare the plugin attachment." };
  const o = Object.values(a?.projections ?? {});
  if (o.some((r) => r.parked)) return { kind: "reset", status: "Stopped" };
  if (o.some(ao)) return { kind: "degraded", status: "Needs attention" };
}
function af(e, a, t) {
  const l = /* @__PURE__ */ new Map();
  for (const r of e) {
    const c = a(r)?.trim() ?? "", g = l.get(c);
    g ? g.push(r) : l.set(c, [r]);
  }
  const o = [...l].map(([r, c]) => ({
    title: r,
    rows: [...c.filter(t), ...c.filter((g) => !t(g))]
  }));
  return o.length === 1 && o[0].title === "" ? o : o.map((r) => r.title ? r : { ...r, title: "Other" }).sort((r, c) => r.title === "Other" ? 1 : c.title === "Other" ? -1 : r.title.localeCompare(c.title));
}
function Il(e) {
  return e.length < 2 ? e[0] ?? "" : e.slice(0, -1).join(", ") + " and " + e[e.length - 1];
}
const lf = {
  class: "work-stack work-plugins",
  "aria-label": "Plugins editor"
}, of = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, nf = {
  key: 1,
  class: "work-notice",
  role: "status"
}, sf = {
  key: 2,
  class: "work-muted work-small",
  role: "status"
}, rf = {
  key: 3,
  class: "kx-loading"
}, df = { class: "work-stack work-tight" }, uf = { key: 0 }, cf = { key: 0 }, vf = { key: 1 }, ff = { key: 2 }, mf = {
  key: 3,
  class: "work-block work-error"
}, pf = { class: "work-stack work-tight" }, gf = { key: 0 }, hf = { key: 1 }, bf = { key: 2 }, yf = {
  key: 3,
  class: "work-small"
}, kf = {
  key: 4,
  class: "work-small"
}, wf = {
  key: 5,
  class: "work-small"
}, $f = { class: "work-row" }, Vf = ["aria-label"], xf = ["disabled", "schema", "config", "choices", "onConfigChanged", "onValidityChanged", "onVnodeBeforeUnmount"], Cf = {
  key: 1,
  role: "alert",
  class: "kx-err"
}, Sf = {
  key: 2,
  role: "status",
  class: "work-muted work-small"
}, Tf = { class: "work-row" }, If = {
  key: 2,
  class: "work-stack work-tight"
}, Df = {
  key: 3,
  class: "work-muted work-small"
}, Uf = { class: "work-stack work-tight" }, Af = { key: 0 }, Ef = { key: 1 }, Of = { key: 2 }, Rf = { key: 3 }, Io = /* @__PURE__ */ ge({
  __name: "PluginsEditor",
  props: {
    boardId: {},
    draft: {},
    schema: {},
    options: {},
    configs: {},
    disabled: { type: Boolean },
    activationLocked: { type: Boolean },
    filters: {},
    pack: {}
  },
  emits: ["configured", "refresh", "review", "upgrade", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(""), r = B(""), c = B(""), g = B({}), b = tl(ll, void 0), v = B(/* @__PURE__ */ new Set()), h = B({}), d = zo("wc-schema-form"), m = B({}), u = { Enabled: "success", Available: "secondary", "Setting up": "info", "Update pending": "info", "Catching up": "info", "Turns on when applied": "info", "Turns off when applied": "info" }, y = F(() => t.options.map((U) => {
      const V = _(U.plugin), G = tf(U, V), D = ee(U.plugin), J = V?.active === !0, ne = D && v.value.has(U.plugin) ? "Needs configuration" : D !== J ? D ? "Turns on when applied" : "Turns off when applied" : G?.status ?? (J ? V.lifecycle.state === "stale" ? "Update pending" : V.lifecycle.state !== "ready" ? "Setting up" : M(V) ? "Catching up" : "Enabled" : "Available"), ke = u[ne] ?? (G?.kind === "missing" || G?.kind === "manifest" ? "danger" : "warn"), Ve = U.installed === !1 ? "Unavailable plugin" : U.title || "Unnamed plugin", He = D && te(U) && G?.kind !== "manifest" && G?.kind !== "missing", Ze = de(U.plugin).length > 0 && (D || J);
      return { plugin: U, current: V, issue: G, chosen: D, enabled: J, status: ne, severity: ke, title: Ve, configurable: He, filtered: Ze, needs: oe(U), usedBy: re(U.plugin) };
    })), p = F(() => af(y.value, (U) => U.plugin.category, (U) => U.enabled)), w = F(() => !!o.value || t.disabled), I = F(() => w.value || t.activationLocked), x = {}, O = F(() => JSON.stringify({
      board_item_types: (t.draft.item_types ?? []).map((U) => ({ value: U.id, label: U.title || Oe(U.id) }))
    }));
    ye(() => y.value.some((U) => U.configurable), (U) => {
      U && d.load();
    }, { immediate: !0 });
    const R = F(() => {
      const U = t.filters;
      return U ? (t.draft.scopes ?? []).filter((V) => !U.some((G) => G.id === V && t.options.some((D) => D.plugin === G.plugin))) : [];
    }), q = F(() => t.draft.plugins?.filter((U) => !t.options.some((V) => V.plugin === U.use)) ?? []), ae = F(() => !t.activationLocked && y.value.some((U) => U.chosen !== U.enabled));
    function X(U) {
      return t.options.find((V) => V.plugin === U)?.title || "Another plugin";
    }
    function oe(U) {
      return U.requires.map(X);
    }
    function re(U) {
      return [
        ...t.pack?.requires.includes(U) ? [t.pack.title] : [],
        ...t.options.filter((V) => V.requires.includes(U) && ee(V.plugin)).map((V) => V.title || "Another plugin")
      ];
    }
    function de(U) {
      return (t.filters ?? []).filter((V) => V.plugin === U);
    }
    function ue(U, V) {
      const G = new Set(de(U).map((ne) => ne.id)), D = t.draft.scopes ?? [], J = [...D.filter((ne) => !G.has(ne)), ...V];
      (J.length !== D.length || J.some((ne) => !D.includes(ne))) && (t.draft.scopes = J);
    }
    function te(U) {
      return !!U.config_schema && Hl(U.config_schema).length > 0;
    }
    function M(U) {
      return Object.values(U.projections).some((V) => !V.parked && (V.bootstrapping || V.last_seq < t.schema.as_of));
    }
    function _(U) {
      return t.schema.plugins?.find((V) => V.plugin === U);
    }
    function L(U) {
      return _(U)?.active === !0;
    }
    function ee(U) {
      return t.draft.plugins?.some((V) => V.use === U) === !0;
    }
    function he(U, V) {
      return g.value[U] ?? !!V;
    }
    function xe(U, V) {
      g.value[U] = V, b?.choose("plugins", U, V);
    }
    ye(() => b?.selected.value, (U, V) => {
      for (const [G, D] of [[V, !1], [U, !0]])
        G?.startsWith("plugins/") && (g.value[G.slice(8)] = D);
    }, { immediate: !0 });
    function Ue(U, V) {
      const G = t.draft.plugins ?? [];
      V && !ee(U) && (t.draft.plugins = [...G, { use: U }], t.options.some((D) => D.plugin === U && te(D)) && xe(U, !0)), V || (t.draft.plugins = G.filter((D) => D.use !== U), delete t.configs[U], v.value.delete(U), l("validity", U, !0), ue(U, []));
    }
    function Ae(U, V) {
      Ue(U, !1), l("review", V.currentTarget);
    }
    function Se(U) {
      return t.configs[U] ?? _(U)?.config ?? x;
    }
    function we(U, V) {
      c.value = "", t.configs[U] = V;
    }
    function S(U) {
      delete t.configs[U], h.value[U] = (h.value[U] ?? 0) + 1;
    }
    function C(U, V) {
      m.value[U.plugin] = ji(U.config_schema ?? {}, V.errors), T(U.plugin, V.valid);
    }
    function T(U, V) {
      V ? v.value.delete(U) : v.value.add(U), l("validity", U, V || !ee(U) || L(U) && !t.configs[U]);
    }
    function $(U) {
      for (const V of Object.values(_(U)?.projections ?? {})) {
        const G = ao(V);
        if (G) return G;
      }
    }
    async function P(U) {
      await Bo.confirm({
        header: "Reset background updates?",
        message: "The plugin rebuilds its data from current items or replays retained events.",
        acceptLabel: "Reset background updates",
        rejectLabel: "Cancel"
      }) && await N(U);
    }
    async function N(U) {
      if (!w.value) {
        o.value = U, r.value = "", c.value = "";
        try {
          await Jt.configure(t.boardId, U), c.value = "Plugin recovery started.", l("configured");
        } catch (V) {
          r.value = rt(V, "Could not recover the plugin.");
        } finally {
          o.value = "";
        }
      }
    }
    return (U, V) => (i(), f("section", lf, [
      r.value ? (i(), f("div", of, E(r.value), 1)) : A("", !0),
      c.value ? (i(), f("p", nf, E(c.value), 1)) : A("", !0),
      ae.value ? (i(), f("p", sf, "Plugin changes take effect after you review and apply them.")) : A("", !0),
      !e.options.length && !e.pack ? (i(), f("p", rf, "No installed plugins are visible to you.")) : A("", !0),
      e.pack ? (i(), K(Sl, {
        key: 4,
        title: "Pack",
        count: 1
      }, {
        default: j(() => [
          k(Tl, {
            title: e.pack.title,
            description: e.pack.description,
            "expand-label": "Details",
            open: he("pack", !1),
            "onUpdate:open": V[1] || (V[1] = (G) => g.value.pack = G)
          }, xa({
            status: j(() => [
              k(s(Xe), {
                class: "kx-tag-sm work-plugin-state",
                severity: e.pack.outdated ? "info" : "success",
                value: e.pack.outdated ? "Update available" : "Installed"
              }, null, 8, ["severity", "value"])
            ]),
            default: j(() => [
              V[7] || (V[7] = n("p", { class: "work-muted work-small" }, "The pack set up this board’s item types, workflow and views. Turning off a plugin it needs can remove parts of that setup.", -1)),
              k(Me, {
                class: "work-disclosure work-small",
                label: "Technical details"
              }, {
                default: j(() => [
                  n("dl", df, [
                    n("div", null, [
                      V[4] || (V[4] = n("dt", null, "Pack ID", -1)),
                      n("dd", null, [
                        n("code", null, E(e.pack.id), 1)
                      ])
                    ]),
                    e.pack.version ? (i(), f("div", uf, [
                      V[5] || (V[5] = n("dt", null, "Installed version", -1)),
                      n("dd", null, E(e.pack.version), 1)
                    ])) : A("", !0),
                    V[6] || (V[6] = n("div", null, [
                      n("dt", null, "Pack tools"),
                      n("dd", null, [
                        n("code", null, "WorkPackPlan"),
                        W(", "),
                        n("code", null, "WorkPackApply")
                      ])
                    ], -1))
                  ])
                ]),
                _: 1
              })
            ]),
            _: 2
          }, [
            e.pack.requires.length ? {
              name: "meta",
              fn: j(() => [
                W("Needs " + E(s(Il)(e.pack.requires.map(X))), 1)
              ]),
              key: "0"
            } : void 0,
            e.pack.outdated ? {
              name: "actions",
              fn: j(() => [
                k(s(Z), {
                  label: "Review update",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  disabled: !e.pack.canUpgrade,
                  title: e.pack.upgradeReason,
                  onClick: V[0] || (V[0] = (G) => l("upgrade"))
                }, null, 8, ["disabled", "title"])
              ]),
              key: "1"
            } : void 0
          ]), 1032, ["title", "description", "open"])
        ]),
        _: 1
      })) : A("", !0),
      (i(!0), f(Y, null, se(p.value, (G) => (i(), K(Sl, {
        key: G.title,
        title: G.title || void 0,
        count: G.title ? G.rows.length : void 0
      }, {
        default: j(() => [
          (i(!0), f(Y, null, se(G.rows, ({ plugin: D, current: J, issue: ne, chosen: ke, status: Ve, severity: He, title: Ze, configurable: It, filtered: Ft, needs: Qe, usedBy: Lt }) => (i(), K(Tl, {
            key: D.plugin,
            "data-plugin": D.plugin,
            title: Ze,
            description: D.description,
            "expand-label": It || Ft ? "Configure" : "Details",
            "keep-mounted": ke,
            open: he(D.plugin, ne),
            "onUpdate:open": ($e) => xe(D.plugin, $e)
          }, xa({
            status: j(() => [
              k(s(Xe), {
                class: "kx-tag-sm work-plugin-state",
                severity: He,
                value: Ve
              }, null, 8, ["severity", "value"])
            ]),
            default: j(() => [
              ne ? (i(), K(s(jo), {
                key: 0,
                class: "work-plugin-issue",
                severity: "warn",
                closable: !1
              }, {
                default: j(() => [
                  n("div", pf, [
                    ne.kind === "degraded" ? (i(), f("p", gf, E($(D.plugin) ?? "A background update reported an error."), 1)) : ne.kind === "reset" ? (i(), f("p", hf, "Background updates stopped" + E($(D.plugin) ? ": " + $(D.plugin) : "."), 1)) : "cause" in ne && ne.cause ? (i(), f("p", bf, E(ne.cause), 1)) : A("", !0),
                    ne.kind === "configuration" ? (i(), f("p", yf, "Update the settings below, then review and apply your changes.")) : A("", !0),
                    ne.kind === "history" && ne.floor !== void 0 ? (i(), f("p", kf, "Earliest retained event sequence is " + E(ne.floor) + ".", 1)) : A("", !0),
                    ne.kind === "history" ? (i(), f("p", wf, "Ask the plugin maintainer to review the event projection’s start sequence. The plugin needs a declaration that can run with the retained history.")) : A("", !0),
                    n("div", $f, [
                      ne.kind === "setup" && J?.active ? (i(), K(s(Z), {
                        key: 0,
                        label: "Retry setup",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: w.value,
                        onClick: ($e) => N(D.plugin)
                      }, null, 8, ["disabled", "onClick"])) : ne.kind === "provider" || ne.kind === "degraded" ? (i(), K(s(Z), {
                        key: 1,
                        label: "Check again",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: V[2] || (V[2] = ($e) => l("refresh"))
                      })) : ne.kind === "reset" ? (i(), K(s(Z), {
                        key: 2,
                        label: "Reset background updates",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: w.value,
                        onClick: ($e) => P(D.plugin)
                      }, null, 8, ["disabled", "onClick"])) : ne.kind === "missing" && ke ? (i(), K(s(Z), {
                        key: 3,
                        label: "Review references",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: I.value,
                        onClick: ($e) => Ae(D.plugin, $e)
                      }, null, 8, ["disabled", "onClick"])) : A("", !0)
                    ])
                  ])
                ]),
                _: 2
              }, 1024)) : A("", !0),
              It ? (i(), f("section", {
                key: 1,
                class: "work-stack work-plugin-config",
                "aria-label": Ze + " settings"
              }, [
                s(d).state.value === "ready" ? (i(), f("wc-schema-form", {
                  key: h.value[D.plugin],
                  class: "work-config-widget",
                  disabled: w.value || void 0,
                  schema: JSON.stringify(D.config_schema),
                  config: JSON.stringify(Se(D.plugin)),
                  choices: O.value,
                  onConfigChanged: ($e) => we(D.plugin, s(Ka)($e)),
                  onValidityChanged: ($e) => C(D, s(Ka)($e)),
                  onVnodeBeforeUnmount: ($e) => C(D, { valid: !0, errors: {} })
                }, null, 40, xf)) : s(d).state.value === "failed" ? (i(), f("p", Cf, [
                  V[8] || (V[8] = W("The configuration form is unavailable. ", -1)),
                  k(s(Z), {
                    label: "Reload configuration form",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: V[3] || (V[3] = ($e) => s(d).load())
                  })
                ])) : (i(), f("p", Sf, "The configuration form is loading.")),
                n("div", Tf, [
                  k(s(Z), {
                    label: "Restore saved settings",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    disabled: !!o.value || e.disabled,
                    onClick: ($e) => S(D.plugin)
                  }, null, 8, ["disabled", "onClick"])
                ])
              ], 8, Vf)) : A("", !0),
              Ft ? (i(), f("section", If, [
                V[9] || (V[9] = n("h4", null, "Filters", -1)),
                V[10] || (V[10] = n("p", { class: "work-muted work-small" }, "Choose which filters people can use to narrow down work on this board.", -1)),
                k(pt, {
                  label: "Available filters",
                  disabled: !!o.value || e.disabled || !ke,
                  options: de(D.plugin).map(($e) => ({ value: $e.id, label: $e.title })),
                  "model-value": e.draft.scopes?.filter(($e) => de(D.plugin).some((Dt) => Dt.id === $e)),
                  "onUpdate:modelValue": ($e) => ue(D.plugin, $e)
                }, null, 8, ["disabled", "options", "model-value", "onUpdate:modelValue"])
              ])) : A("", !0),
              !It && !Ft && !ne ? (i(), f("p", Df, E(ke ? "This plugin has no settings for this board." : "Turn the plugin on to use it on this board."), 1)) : A("", !0),
              k(Me, {
                class: "work-disclosure work-small",
                label: "Technical details"
              }, {
                default: j(() => [
                  n("dl", Uf, [
                    n("div", null, [
                      V[11] || (V[11] = n("dt", null, "Plugin ID", -1)),
                      n("dd", null, [
                        n("code", null, E(D.plugin), 1)
                      ])
                    ]),
                    (J?.interface_version ?? D.interface_version) != null ? (i(), f("div", Af, [
                      V[12] || (V[12] = n("dt", null, "Interface version", -1)),
                      n("dd", null, E(J?.interface_version ?? D.interface_version), 1)
                    ])) : A("", !0),
                    J?.version ? (i(), f("div", Ef, [
                      V[13] || (V[13] = n("dt", null, "Active schema version", -1)),
                      n("dd", null, E(J.version), 1)
                    ])) : A("", !0),
                    D.installed ? (i(), f("div", Of, [...V[14] || (V[14] = [
                      n("dt", null, "Configuration tool", -1),
                      n("dd", null, [
                        n("code", null, "WorkConfigurePlugin")
                      ], -1)
                    ])])) : A("", !0),
                    D.tools.length ? (i(), f("div", Rf, [
                      V[15] || (V[15] = n("dt", null, "Plugin tools", -1)),
                      n("dd", null, [
                        (i(!0), f(Y, null, se(D.tools, ($e) => (i(), f("code", {
                          key: $e,
                          class: "work-block"
                        }, E($e), 1))), 128))
                      ])
                    ])) : A("", !0),
                    (i(!0), f(Y, null, se(J?.projections, ($e, Dt) => (i(), f("div", { key: Dt }, [
                      n("dt", null, E(s(Oe)(Dt)), 1),
                      n("dd", null, E(s(ef)($e, e.schema.as_of)) + " · Indexed through " + E($e.last_seq) + " of " + E(e.schema.as_of) + " events.", 1)
                    ]))), 128))
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, [
            Qe.length || Lt.length || ke && m.value[D.plugin] ? {
              name: "meta",
              fn: j(() => [
                Qe.length ? (i(), f("span", cf, "Needs " + E(s(Il)(Qe)), 1)) : A("", !0),
                Qe.length && Lt.length ? (i(), f("span", vf, " · ")) : A("", !0),
                Lt.length ? (i(), f("span", ff, "Used by " + E(s(Il)(Lt)), 1)) : A("", !0),
                ke && m.value[D.plugin] ? (i(), f("span", mf, E(m.value[D.plugin]), 1)) : A("", !0)
              ]),
              key: "0"
            } : void 0,
            ne?.kind !== "missing" ? {
              name: "actions",
              fn: j(() => [
                k(s(lt), {
                  "model-value": ke,
                  "aria-label": "Enable " + Ze,
                  disabled: I.value || !!D.problem && !ke,
                  "onUpdate:modelValue": ($e) => Ue(D.plugin, $e)
                }, null, 8, ["model-value", "aria-label", "disabled", "onUpdate:modelValue"])
              ]),
              key: "1"
            } : void 0
          ]), 1032, ["data-plugin", "title", "description", "expand-label", "keep-mounted", "open", "onUpdate:open"]))), 128))
        ]),
        _: 2
      }, 1032, ["title", "count"]))), 128)),
      q.value.length ? (i(), K(Sl, {
        key: 5,
        title: "Unavailable",
        count: q.value.length
      }, {
        default: j(() => [
          (i(!0), f(Y, null, se(q.value, (G) => (i(), K(Tl, {
            key: G.use,
            title: "Unavailable plugin",
            description: "This board still references a plugin that is no longer installed."
          }, {
            status: j(() => [
              k(s(Xe), {
                class: "kx-tag-sm work-plugin-state",
                severity: "danger",
                value: "Not installed"
              })
            ]),
            actions: j(() => [
              k(s(Z), {
                label: "Review references",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: I.value,
                onClick: (D) => Ae(G.use, D)
              }, null, 8, ["disabled", "onClick"])
            ]),
            _: 2
          }, 1024))), 128))
        ]),
        _: 1
      }, 8, ["count"])) : A("", !0),
      R.value.length ? (i(), K(Me, {
        key: 6,
        class: "work-settings-card work-disclosure",
        label: "Unavailable query filters"
      }, {
        default: j(() => [
          V[16] || (V[16] = n("p", { class: "work-muted" }, "These filters came from a plugin that is unavailable. Remove one to stop using it on this board.", -1)),
          (i(!0), f(Y, null, se(R.value, (G, D) => (i(), K(s(Z), {
            key: G,
            label: "Remove unavailable filter " + (D + 1),
            severity: "secondary",
            text: "",
            onClick: (J) => e.draft.scopes = e.draft.scopes?.filter((ne) => ne !== G)
          }, null, 8, ["label", "onClick"]))), 128))
        ]),
        _: 1
      })) : A("", !0)
    ]));
  }
}), Pf = { class: "system-section-head" }, Nf = { class: "system-section-head-text" }, Mf = {
  key: 0,
  class: "kx-head-actions"
}, Ff = /* @__PURE__ */ ge({
  __name: "SettingsSectionHead",
  props: {
    title: {},
    description: {}
  },
  setup(e) {
    return (a, t) => (i(), f("header", Pf, [
      n("div", Nf, [
        n("h1", null, E(e.title), 1),
        n("p", null, E(e.description), 1)
      ]),
      a.$slots.actions ? (i(), f("div", Mf, [
        Be(a.$slots, "actions")
      ])) : A("", !0)
    ]));
  }
}), Lf = /* @__PURE__ */ ge({
  __name: "SettingsDraftActions",
  props: {
    busy: { type: Boolean },
    discardDisabled: { type: Boolean },
    reviewDisabled: { type: Boolean }
  },
  emits: ["discard", "review"],
  setup(e) {
    return (a, t) => (i(), f(Y, null, [
      k(s(Xe), {
        severity: "warn",
        value: "Unsaved changes"
      }),
      k(s(Z), {
        label: "Discard",
        type: "button",
        severity: "secondary",
        outlined: "",
        disabled: e.busy || e.discardDisabled,
        onClick: t[0] || (t[0] = (l) => a.$emit("discard"))
      }, {
        icon: j(() => [
          k(s(ce), {
            icon: "tabler:restore",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["disabled"]),
      k(s(Z), {
        label: "Review changes",
        type: "button",
        disabled: e.busy || e.reviewDisabled,
        loading: e.busy,
        onClick: t[1] || (t[1] = (l) => a.$emit("review", l.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
}), Bf = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, zf = ["config"], jf = /* @__PURE__ */ ge({
  __name: "BoardShare",
  props: {
    board: {},
    busy: { type: Boolean }
  },
  emits: ["shared"],
  setup(e) {
    const a = e, t = B(!1), l = B(!1), o = B("");
    async function r() {
      const g = a.board;
      if (!(a.busy || l.value)) {
        l.value = !0, o.value = "";
        try {
          const b = await Pt("kickside-share");
          if (a.board.board_id !== g.board_id) return;
          b ? t.value = !0 : o.value = "Sharing is unavailable. Try opening it again.";
        } finally {
          l.value = !1;
        }
      }
    }
    ye(() => a.board.board_id, () => {
      t.value = !1, o.value = "";
    });
    const c = F(() => {
      const g = encodeURIComponent(a.board.board_id);
      return JSON.stringify({
        resource_id: a.board.board_id,
        title: a.board.title,
        access_url: "/api/v1/component-access/grants/" + g,
        share_url: "/api/v1/component-access/share/" + g
      });
    });
    return (g, b) => (i(), f(Y, null, [
      k(s(Z), {
        label: "Share board",
        severity: "secondary",
        outlined: "",
        loading: l.value,
        disabled: e.busy,
        onClick: r
      }, {
        icon: j(() => [
          k(s(ce), {
            icon: "tabler:share",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["loading", "disabled"]),
      o.value ? (i(), f("p", Bf, E(o.value), 1)) : A("", !0),
      t.value ? (i(), f("kickside-share", {
        key: 1,
        config: c.value,
        onClose: b[0] || (b[0] = (v) => t.value = !1),
        onChanged: b[1] || (b[1] = (v) => g.$emit("shared"))
      }, null, 40, zf)) : A("", !0)
    ], 64));
  }
}), qf = {
  class: "work-stack",
  "aria-label": "Board visibility"
}, Wf = { class: "work-stack work-tight" }, Gf = {
  key: 0,
  class: "work-settings-list"
}, Kf = { class: "work-row-main" }, Hf = { class: "work-small work-muted" }, Jf = { class: "work-row-control" }, Yf = { class: "work-row" }, Xf = /* @__PURE__ */ ge({
  __name: "VisibilityEditor",
  props: {
    draft: {},
    boardId: {}
  },
  emits: ["validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => t.draft.visibility), r = F(() => (t.draft.fields ?? []).filter((y) => y.form === "text" && (!y.cardinality || y.cardinality === "one") && y.type !== "rollup" && y.index !== "number" && y.config?.case !== "insensitive")), c = F(() => r.value.find((y) => y.code === o.value?.field)?.type !== "option");
    function g(y) {
      if (o.value?.levels.some((p) => p.id === y)) return "This level is already in use.";
    }
    function b(y) {
      o.value?.levels.push({ id: y, holders: [] });
    }
    function v(y) {
      if (!y) {
        delete t.draft.visibility;
        return;
      }
      const p = r.value.find((w) => w.code === y);
      t.draft.visibility = { field: y, levels: (p?.options ?? []).map((w) => ({ id: w.id, holders: [] })) };
    }
    function h(y, p) {
      const w = o.value?.levels.find((I) => I.id === y);
      w && (w.holders = p ?? []);
    }
    function d(y) {
      if (!y || typeof y != "object" || Array.isArray(y)) return !1;
      const p = Object.entries(y);
      if (p.length !== 1) return !1;
      const [w, I] = p[0];
      return ["group", "user", "service", "field"].includes(w) && typeof I == "string" && I.length > 0;
    }
    function m(y) {
      return !!y && typeof y == "object" && "field" in y && typeof y.field == "string" && (!("bypass" in y) || y.bypass === "admin") && "levels" in y && Array.isArray(y.levels) && y.levels.every((p) => !!p && typeof p == "object" && "id" in p && typeof p.id == "string" && p.id.length > 0 && "holders" in p && Array.isArray(p.holders) && p.holders.every(d));
    }
    function u(y) {
      if (y !== void 0 && !m(y)) return "Enter a field and levels with valid holder rules. Omit bypass or set it to admin.";
      t.draft.visibility = y;
    }
    return (y, p) => (i(), f("section", qf, [
      p[6] || (p[6] = n("h3", { class: "work-group-title" }, "Board visibility", -1)),
      p[7] || (p[7] = n("p", { class: "work-small work-muted" }, "Restrict items by their visibility level. People still need access to the board.", -1)),
      n("label", Wf, [
        p[4] || (p[4] = W("Visibility field ", -1)),
        k(s(fe), {
          "aria-label": "Visibility field",
          "model-value": o.value?.field ?? "",
          placeholder: "No additional restriction",
          options: [{ label: "No additional restriction", value: "" }, ...r.value.map((w) => ({ label: s(Ke)(w), value: w.code }))],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": v
        }, null, 8, ["model-value", "options"])
      ]),
      o.value ? (i(), f(Y, { key: 0 }, [
        o.value.levels.length ? (i(), f("div", Gf, [
          (i(!0), f(Y, null, se(o.value.levels, (w, I) => (i(), f("div", {
            key: w.id,
            class: "work-settings-row"
          }, [
            n("div", Kf, [
              n("strong", null, E(r.value.find((x) => x.code === o.value.field)?.options?.find((x) => x.id === w.id)?.label || w.id), 1),
              n("p", Hf, "Level " + E(I + 1), 1)
            ]),
            n("div", Jf, [
              k(El, {
                "board-id": e.boardId,
                label: "Who can see these items",
                "model-value": w.holders,
                "onUpdate:modelValue": (x) => h(w.id, x),
                onValidity: p[0] || (p[0] = (x) => l("validity", x))
              }, null, 8, ["board-id", "model-value", "onUpdate:modelValue"])
            ])
          ]))), 128))
        ])) : A("", !0),
        c.value ? (i(), K(Ca, {
          key: o.value.field,
          action: "Add level",
          label: "New visibility level",
          validate: g,
          onAdd: b
        })) : A("", !0),
        n("label", Yf, [
          k(s(lt), {
            "model-value": o.value.bypass === "admin",
            "onUpdate:modelValue": p[1] || (p[1] = (w) => w ? o.value.bypass = "admin" : delete o.value.bypass)
          }, null, 8, ["model-value"]),
          p[5] || (p[5] = W(" Board administrators can see every level ", -1))
        ]),
        k(s(Z), {
          label: "Remove visibility restriction",
          severity: "secondary",
          text: "",
          onClick: p[2] || (p[2] = (w) => delete e.draft.visibility)
        })
      ], 64)) : A("", !0),
      k(Mt, {
        label: "Visibility rules",
        "model-value": o.value,
        shape: "object",
        example: { field: "visibility", levels: [{ id: "internal", holders: [] }], bypass: "admin" },
        commit: u,
        onValidity: p[3] || (p[3] = (w) => l("validity", w))
      }, null, 8, ["model-value"])
    ]));
  }
}), Zf = { class: "work-ia-section" }, Qf = {
  class: "work-settings-list",
  "aria-labelledby": "work-sharing-title"
}, _f = { class: "work-settings-row" }, em = { class: "work-row-main" }, tm = {
  key: 0,
  class: "work-muted work-small"
}, am = {
  key: 0,
  class: "work-member-preview",
  "aria-label": "People and groups with direct access"
}, lm = { class: "work-spacer" }, om = {
  key: 1,
  class: "work-settings-row kx-err",
  role: "alert"
}, im = {
  key: 2,
  class: "work-settings-row work-muted work-small"
}, nm = {
  key: 3,
  class: "work-settings-row work-muted"
}, sm = {
  key: 4,
  class: "work-settings-row"
}, rm = {
  key: 5,
  class: "work-settings-row work-muted",
  role: "status"
}, dm = /* @__PURE__ */ ge({
  __name: "BoardAccessSettings",
  props: {
    boardId: {},
    draft: {},
    active: { type: Boolean },
    board: {},
    busy: { type: Boolean }
  },
  emits: ["validity"],
  setup(e) {
    const a = e, t = B(), l = B([]), o = F(() => t.value?.filter((p) => p.subject_type === "group").length ?? 0), r = F(() => (t.value?.length ?? 0) - o.value), c = F(() => [...t.value ?? []].sort((p, w) => +!!w.owner - +!!p.owner || w.access_mask - p.access_mask).slice(0, 6).map((p) => ({ ...p, permissions: d(p) }))), g = F(() => c.value.map((p) => ({ id: p.subject_id, kind: p.subject_type }))), { error: b, label: v } = Lo(() => a.boardId, g);
    function h(p) {
      return p.full_name || v({ id: p.subject_id, kind: p.subject_type, email: p.email });
    }
    function d(p) {
      return p.owner ? "Owner" : l.value.filter((w) => (p.access_mask & w.bit) === w.bit).map((w) => w.label).join(", ");
    }
    const m = B(!1), u = ia();
    async function y() {
      const p = u();
      m.value = !1;
      try {
        const [{ data: w }, I] = await Promise.all([
          Al.get("/api/v1/component-access/grants/" + encodeURIComponent(a.boardId)),
          Al.get("/api/v1/components/access-model")
        ]);
        if (!p()) return;
        if (!w?.success || !Array.isArray(w.access)) throw new Error("Grants unavailable");
        const x = w.access;
        t.value = x.filter((O) => O.subject_type === "user" || O.subject_type === "group"), l.value = I.data?.success && Array.isArray(I.data.capabilities) ? I.data.capabilities : [];
      } catch {
        p() && (t.value = void 0, m.value = !0);
      }
    }
    return Kl(() => u()), ye(() => [a.active, a.boardId], () => {
      a.active && y();
    }, { immediate: !0 }), (p, w) => (i(), f("section", Zf, [
      n("section", Qf, [
        n("div", _f, [
          n("div", em, [
            w[1] || (w[1] = n("h3", {
              id: "work-sharing-title",
              class: "work-row-title"
            }, "Members and sharing", -1)),
            t.value ? (i(), f("p", tm, E(r.value) + " " + E(r.value === 1 ? "person" : "people") + " and " + E(o.value) + " " + E(o.value === 1 ? "group" : "groups") + " with direct access", 1)) : A("", !0)
          ]),
          e.board ? (i(), K(jf, {
            key: 0,
            board: e.board,
            busy: e.busy,
            onShared: y
          }, null, 8, ["board", "busy"])) : A("", !0)
        ]),
        c.value.length ? (i(), f("ul", am, [
          (i(!0), f(Y, null, se(c.value, (I) => (i(), f("li", {
            key: I.subject_type + I.subject_id,
            class: "work-settings-row"
          }, [
            k(s(ce), {
              icon: I.subject_type === "group" ? "tabler:users" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            n("strong", lm, E(h(I)), 1),
            I.permissions ? (i(), K(s(Xe), {
              key: 0,
              class: "kx-tag-sm",
              severity: "secondary",
              value: I.permissions
            }, null, 8, ["value"])) : A("", !0)
          ]))), 128))
        ])) : A("", !0),
        s(b) ? (i(), f("p", om, E(s(b)), 1)) : A("", !0),
        t.value && t.value.length > c.value.length ? (i(), f("p", im, " See all " + E(t.value.length) + " people and groups under Share board. ", 1)) : t.value && !t.value.length ? (i(), f("p", nm, "No direct grants yet.")) : m.value ? (i(), f("div", sm, [
          w[2] || (w[2] = n("p", {
            class: "work-spacer work-muted",
            role: "alert"
          }, "Member summary is unavailable.", -1)),
          k(s(Z), {
            label: "Reload members",
            severity: "secondary",
            text: "",
            onClick: y
          })
        ])) : t.value ? A("", !0) : (i(), f("p", rm, "Loading members…"))
      ]),
      k(Me, {
        class: "work-disclosure work-visibility-disclosure",
        label: e.draft.visibility ? "Advanced · Item visibility rules set" : "Advanced · Item visibility"
      }, {
        default: j(() => [
          k(Xf, {
            "board-id": e.boardId,
            draft: e.draft,
            onValidity: w[0] || (w[0] = (I) => p.$emit("validity", I))
          }, null, 8, ["board-id", "draft"])
        ]),
        _: 1
      }, 8, ["label"])
    ]));
  }
}), um = { class: "work-settings-row" }, cm = ["for"], vm = { class: "work-settings-row" }, fm = { class: "work-row-main" }, mm = ["id"], pm = { class: "work-settings-grid" }, gm = { class: "work-stack work-tight" }, hm = { class: "work-stack work-tight" }, bm = ["value", "inert"], ym = {
  key: 1,
  class: "work-muted work-small"
}, km = {
  key: 0,
  class: "work-settings-row"
}, wm = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, $m = {
  key: 1,
  class: "work-muted work-small",
  role: "status"
}, Vm = {
  key: 1,
  class: "work-board-identity work-stack work-tight"
}, xm = { class: "work-stack work-tight" }, Cm = { class: "work-stack work-tight" }, Sm = { class: "work-stack work-tight" }, Tm = ["value", "inert"], Im = {
  key: 1,
  class: "work-muted work-small"
}, Dm = { class: "work-row" }, Um = { class: "work-row" }, Am = { class: "work-row work-board-title" }, Em = {
  key: 1,
  class: "work-identity-actions"
}, Om = ["title"], Rm = {
  key: 2,
  class: "kx-err work-inline",
  role: "alert"
}, Pm = {
  key: 3,
  class: "work-muted work-small",
  role: "status"
}, Nm = /* @__PURE__ */ ge({
  __name: "BoardIdentity",
  props: {
    board: {},
    boardApps: {},
    compact: { type: Boolean },
    detail: { type: Boolean },
    subtitle: {}
  },
  emits: ["saved", "dirty-change"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(!1), r = B(!1), c = B(""), g = B(""), b = B(""), v = B(""), h = B(!1), d = B(!1), m = B(""), u = B(""), y = F(() => t.board?.access?.admin === !0), p = gt(), w = gt(), I = B({ title: "", description: "", icon: "", app: "" }), x = F(() => [
      { id: "", title: "Default app" },
      ...t.boardApps ?? [],
      ...t.board?.ui_app && !t.boardApps?.some((M) => M.id === t.board?.ui_app) ? [{ id: t.board.ui_app, title: t.boardApps ? "Unavailable app" : "Configured board app", disabled: !0 }] : []
    ]), O = F(() => x.value.find((M) => M.id === v.value)?.title), R = F(() => !!t.boardApps?.length || !!t.board?.ui_app), q = F(() => ({
      title: t.board?.title ?? "",
      icon: t.board?.icon ?? "",
      description: t.board?.description ?? "",
      app: t.board?.ui_app ?? ""
    }));
    function ae() {
      I.value = q.value, c.value = q.value.title, b.value = q.value.icon, g.value = q.value.description, v.value = q.value.app;
    }
    function X() {
      Pt("wc-icon-picker").then((M) => h.value = M);
    }
    function oe() {
      ae(), m.value = "", u.value = "", o.value = !0, X();
    }
    const re = F(() => {
      const M = {};
      return c.value.trim() !== I.value.title && (M.title = c.value.trim()), g.value !== I.value.description && (M.description = g.value), b.value !== I.value.icon && (M.icon = b.value), v.value !== I.value.app && (M.ui_app = v.value), M;
    }), de = F(() => (t.detail || o.value) && Object.keys(re.value).length > 0);
    ye(q, () => {
      t.detail && !de.value && ae();
    }, { immediate: !0 }), ye(r, (M) => {
      M && X();
    }), ye(y, (M) => {
      M || ue();
    }), ye(de, (M) => l("dirty-change", M));
    function ue() {
      o.value = !1, m.value = "", u.value = "", ae();
    }
    async function te() {
      if (!y.value || !t.board || d.value || !c.value.trim()) return;
      const M = re.value;
      if (!Object.keys(M).length) {
        o.value = !1, u.value = "Nothing changed.";
        return;
      }
      d.value = !0, m.value = "";
      try {
        const _ = await Et.updateBoard(t.board.board_id, M);
        c.value = c.value.trim(), I.value = { title: c.value, description: g.value, icon: b.value, app: v.value }, o.value = !1, u.value = _.status === "unchanged" ? "Nothing changed." : "Board saved.", l("saved");
      } catch (_) {
        m.value = rt(_, "Could not save the board.");
      } finally {
        d.value = !1;
      }
    }
    return (M, _) => e.detail ? (i(), f("form", {
      key: 0,
      class: "work-board-identity",
      "aria-label": "Edit board details",
      onSubmit: Pe(te, ["prevent"])
    }, [
      n("div", um, [
        n("label", {
          for: s(p),
          class: "work-row-main work-row-title"
        }, "Board name", 8, cm),
        k(s(Ie), {
          id: s(p),
          modelValue: c.value,
          "onUpdate:modelValue": _[0] || (_[0] = (L) => c.value = L),
          required: "",
          disabled: d.value || !y.value
        }, null, 8, ["id", "modelValue", "disabled"])
      ]),
      n("div", vm, [
        n("div", fm, [
          n("h3", {
            class: "work-row-title",
            id: s(w)
          }, "Board app", 8, mm),
          _[9] || (_[9] = n("p", { class: "work-muted work-small" }, "Opens the board from Work navigation.", -1))
        ]),
        k(s(fe), {
          modelValue: v.value,
          "onUpdate:modelValue": _[1] || (_[1] = (L) => v.value = L),
          "aria-labelledby": s(w),
          options: x.value,
          placeholder: O.value,
          optionLabel: "title",
          optionValue: "id",
          optionDisabled: "disabled",
          appendTo: "self",
          disabled: d.value || !y.value || !R.value
        }, null, 8, ["modelValue", "aria-labelledby", "options", "placeholder", "disabled"])
      ]),
      Be(M.$slots, "default"),
      k(Me, {
        open: r.value,
        "onUpdate:open": _[4] || (_[4] = (L) => r.value = L),
        class: "work-board-appearance",
        label: "Board description and icon"
      }, {
        default: j(() => [
          n("div", pm, [
            n("label", gm, [
              _[10] || (_[10] = W("Description", -1)),
              k(s(sa), {
                modelValue: g.value,
                "onUpdate:modelValue": _[2] || (_[2] = (L) => g.value = L),
                rows: "1",
                disabled: d.value || !y.value
              }, null, 8, ["modelValue", "disabled"])
            ]),
            n("div", hm, [
              _[11] || (_[11] = n("span", null, "Board icon", -1)),
              h.value ? (i(), f("wc-icon-picker", {
                key: 0,
                value: b.value,
                fallback: "tabler:layout-kanban",
                inert: d.value || !y.value || void 0,
                onSelect: _[3] || (_[3] = (L) => b.value = L.detail)
              }, null, 40, bm)) : (i(), f("p", ym, "The icon picker is unavailable."))
            ])
          ])
        ]),
        _: 1
      }, 8, ["open"]),
      de.value || m.value || u.value ? (i(), f("div", km, [
        m.value ? (i(), f("p", wm, E(m.value), 1)) : u.value && !de.value ? (i(), f("p", $m, E(u.value), 1)) : A("", !0),
        de.value ? (i(), f(Y, { key: 2 }, [
          k(s(Z), {
            label: "Save board details",
            type: "submit",
            size: "small",
            disabled: !c.value.trim() || d.value || !y.value,
            loading: d.value
          }, null, 8, ["disabled", "loading"]),
          k(s(Z), {
            label: "Cancel",
            type: "button",
            severity: "secondary",
            text: "",
            size: "small",
            disabled: d.value,
            onClick: ue
          }, null, 8, ["disabled"])
        ], 64)) : A("", !0)
      ])) : A("", !0)
    ], 32)) : (i(), f("div", Vm, [
      o.value ? (i(), f("form", {
        key: 0,
        class: "work-identity-edit",
        "aria-label": "Edit board",
        onClick: _[8] || (_[8] = Pe(() => {
        }, ["stop"])),
        onSubmit: Pe(te, ["prevent"])
      }, [
        n("label", xm, [
          _[12] || (_[12] = W("Title", -1)),
          k(s(Ie), {
            modelValue: c.value,
            "onUpdate:modelValue": _[5] || (_[5] = (L) => c.value = L),
            required: "",
            autofocus: "",
            disabled: d.value
          }, null, 8, ["modelValue", "disabled"])
        ]),
        n("label", Cm, [
          _[13] || (_[13] = W("Description", -1)),
          k(s(sa), {
            modelValue: g.value,
            "onUpdate:modelValue": _[6] || (_[6] = (L) => g.value = L),
            rows: "1",
            disabled: d.value
          }, null, 8, ["modelValue", "disabled"])
        ]),
        n("div", Sm, [
          _[14] || (_[14] = n("span", null, "Board icon", -1)),
          h.value ? (i(), f("wc-icon-picker", {
            key: 0,
            value: b.value,
            fallback: "tabler:layout-kanban",
            inert: d.value || void 0,
            onSelect: _[7] || (_[7] = (L) => b.value = L.detail)
          }, null, 40, Tm)) : (i(), f("p", Im, "The icon picker is unavailable."))
        ]),
        n("div", Dm, [
          k(s(Z), {
            label: "Save",
            severity: "secondary",
            type: "submit",
            disabled: !c.value.trim() || d.value,
            loading: d.value,
            outlined: ""
          }, {
            icon: j(() => [
              k(s(ce), {
                icon: "tabler:device-floppy",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled", "loading"]),
          k(s(Z), {
            label: "Cancel",
            severity: "secondary",
            disabled: d.value,
            onClick: ue,
            outlined: ""
          }, {
            icon: j(() => [
              k(s(ce), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 32)) : (i(), f(Y, { key: 1 }, [
        n("div", Um, [
          n("div", Am, [
            e.board?.icon ? (i(), K(s(ce), {
              key: 0,
              icon: e.board.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : A("", !0),
            (i(), K(Va(e.compact ? "h2" : "h1"), {
              class: dt(e.compact ? "kx-card-name" : "kx-title")
            }, {
              default: j(() => [
                W(E(e.board?.title || "Untitled board"), 1)
              ]),
              _: 1
            }, 8, ["class"]))
          ]),
          e.compact ? Be(M.$slots, "title-end", {}, void 0, void 0, 0) : A("", !0),
          e.compact ? (i(), f("span", Em, [
            y.value ? (i(), K(s(Z), {
              key: 0,
              severity: "secondary",
              text: "",
              size: "small",
              onClick: Pe(oe, ["stop"]),
              "aria-label": "Edit board"
            }, {
              default: j(() => [
                k(s(ce), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })) : A("", !0),
            Be(M.$slots, "actions")
          ])) : y.value ? (i(), K(s(Z), {
            key: 2,
            severity: "secondary",
            text: "",
            size: "small",
            onClick: Pe(oe, ["stop"]),
            "aria-label": "Edit board"
          }, {
            default: j(() => [
              k(s(ce), {
                icon: "tabler:pencil",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : A("", !0),
          e.compact ? A("", !0) : Be(M.$slots, "title-end", {}, void 0, void 0, 3)
        ]),
        !e.compact && (e.subtitle || e.board?.description) ? (i(), f("p", {
          key: 0,
          class: "kx-head-sub",
          title: e.subtitle || e.board?.description
        }, E(e.subtitle || e.board?.description), 9, Om)) : A("", !0)
      ], 64)),
      m.value ? (i(), f("p", Rm, E(m.value), 1)) : A("", !0),
      u.value ? (i(), f("p", Pm, E(u.value), 1)) : A("", !0)
    ]));
  }
}), Mm = { class: "work-ia-section work-ia-general" }, Fm = {
  class: "work-settings-list work-board-details",
  "aria-label": "Board details"
}, Lm = {
  key: 0,
  class: "work-settings-row"
}, Bm = { class: "work-settings-row" }, zm = { class: "work-row-main" }, jm = ["for"], qm = { class: "work-muted work-small" }, Wm = {
  class: "work-board-summary work-row work-wrap work-small",
  "aria-label": "Board summary"
}, Gm = { class: "work-muted" }, Km = { key: 0 }, Hm = { key: 1 }, Jm = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Ym = {
  key: 0,
  class: "work-stack work-tight"
}, Xm = {
  key: 0,
  class: "work-stack work-tight"
}, Zm = {
  key: 1,
  class: "work-muted"
}, Qm = { class: "work-stack work-tight" }, _m = { class: "work-spacer" }, ep = /* @__PURE__ */ ge({
  __name: "GeneralSettings",
  props: {
    draft: {},
    schema: {},
    board: {},
    boardApps: {},
    active: { type: Boolean },
    draftForm: {},
    disabled: { type: Boolean },
    packTitle: {},
    outdated: { type: Boolean },
    upgradeReason: {},
    canUpgrade: { type: Boolean },
    canInstall: { type: Boolean },
    packError: {}
  },
  emits: ["upgrade", "install", "retry", "saved", "share", "dirty-change"],
  setup(e) {
    const a = e, t = gt(), l = {
      comments_per_item: "Comments per item",
      audit: "Change history",
      audit_days: "Change history retention",
      interval_days: "Time-in-state history retention",
      trash_days: "Trash retention",
      tombstone_days: "Deletion record retention"
    }, o = F(() => Object.keys(l).filter((u) => a.draft.policy?.[u] !== void 0));
    function r(u) {
      const y = a.draft.policy?.[u];
      return u === "audit" ? y === "off" ? "Off" : "Track field changes" : u === "comments_per_item" ? y : y === 0 ? u === "audit_days" || u === "interval_days" ? "365 days" : "Clean up immediately" : y === 1 ? "1 day" : y + " days";
    }
    const c = B(), g = B(!1);
    let b = "";
    ye([() => a.active, () => a.board?.board_id, () => a.schema.generation], async ([u, y, p], w, I) => {
      if (!u || !y || b === y + "/" + p) return;
      c.value = void 0, g.value = !1;
      let x = !0;
      I(() => x = !1);
      try {
        const O = await Promise.all(Array.from(
          { length: Math.min(3, Math.max(0, p - 1)) },
          (R, q) => Et.schema(y, p - q - 1)
        ));
        x && (c.value = O, b = y + "/" + p);
      } catch {
        x && (g.value = !0);
      }
    }, { immediate: !0 });
    function v(u) {
      return JSON.stringify(u, (y, p) => p && typeof p == "object" && !Array.isArray(p) ? Object.fromEntries(Object.entries(p).sort(([w], [I]) => w.localeCompare(I))) : p);
    }
    function h(u, y) {
      if (!y) return ["Initial board setup"];
      const p = u.declaration, w = y.declaration, I = [], x = [
        ["Fields", p.fields, w.fields],
        ["Item types", p.item_types, w.item_types],
        ["Workflow", p.processes, w.processes],
        ["Links", p.relation_types, w.relation_types],
        ["Plugins and filters", [p.plugins, p.scopes], [w.plugins, w.scopes]],
        ["Item visibility", p.visibility, w.visibility],
        ["Board rules", p.policy, w.policy],
        ["Starting pack", u.pack, y.pack],
        ["Item key prefix", u.key_prefix, y.key_prefix]
      ];
      if (v(p.fields) !== v(w.fields)) {
        const R = p.fields?.filter((q) => !w.fields?.some((ae) => ae.code === q.code)) ?? [];
        R.length === 1 && I.push("Added " + Ke(R[0]));
      }
      const O = x.filter(([, R, q]) => v(R) !== v(q)).map(([R]) => R).filter((R) => R !== "Fields" || !I.length);
      return O.length && I.push(O.join(", ") + " updated"), I.length ? I : ["Board setup updated"];
    }
    const d = B(!1), m = F(() => {
      if (!c.value || a.schema.generation < 1) return [];
      const u = [a.schema, ...c.value];
      return u.slice(0, 3).map((y, p) => h(y, u[p + 1]));
    });
    return (u, y) => (i(), f("section", Mm, [
      n("section", Fm, [
        e.board ? (i(), f("div", Lm, [
          y[8] || (y[8] = n("div", { class: "work-row-main" }, [
            n("h3", { class: "work-row-title" }, "Board access"),
            n("p", { class: "work-muted work-small" }, "Give people and groups access to this board.")
          ], -1)),
          n("div", null, [
            k(s(Z), {
              label: "Share board",
              type: "button",
              severity: "secondary",
              outlined: "",
              onClick: y[0] || (y[0] = (p) => u.$emit("share"))
            }, {
              icon: j(() => [
                k(s(ce), {
                  icon: "tabler:share",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })
          ])
        ])) : A("", !0),
        (i(), K(Nm, {
          key: e.board?.board_id,
          board: e.board,
          "board-apps": e.boardApps,
          detail: "",
          onDirtyChange: y[2] || (y[2] = (p) => u.$emit("dirty-change", p)),
          onSaved: y[3] || (y[3] = (p) => u.$emit("saved"))
        }, {
          default: j(() => [
            n("div", Bm, [
              n("div", zm, [
                n("label", {
                  class: "work-row-title",
                  for: s(t)
                }, "Item key prefix", 8, jm),
                n("p", qm, "Shown on items, for example " + E(e.draft.key_prefix || "WORK") + "-1.", 1)
              ]),
              k(s(Ie), {
                id: s(t),
                modelValue: e.draft.key_prefix,
                "onUpdate:modelValue": y[1] || (y[1] = (p) => e.draft.key_prefix = p),
                form: e.draftForm,
                disabled: e.disabled,
                "aria-label": "Item key prefix",
                required: "",
                pattern: "[A-Z][A-Z0-9]{1,9}",
                maxlength: "10"
              }, null, 8, ["id", "modelValue", "form", "disabled"])
            ])
          ]),
          _: 1
        }, 8, ["board", "board-apps"]))
      ]),
      n("section", Wm, [
        n("p", Gm, [
          e.board?.open_count !== void 0 && e.board.item_count !== void 0 ? (i(), f("span", Km, E(e.board.open_count) + " open · " + E(e.board.item_count) + " total · ", 1)) : A("", !0),
          W(" " + E(e.packTitle || "No pack installed"), 1),
          e.outdated ? (i(), f("span", Hm, " · Update available")) : A("", !0)
        ]),
        e.packError ? (i(), f("p", Jm, E(e.packError), 1)) : A("", !0),
        e.packError ? (i(), K(s(Z), {
          key: 1,
          label: "Reload packs",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: y[4] || (y[4] = (p) => u.$emit("retry"))
        })) : A("", !0),
        e.packTitle ? e.outdated ? (i(), K(s(Z), {
          key: 3,
          label: "Update pack",
          severity: "secondary",
          outlined: "",
          size: "small",
          disabled: !e.canUpgrade,
          title: e.upgradeReason,
          onClick: y[6] || (y[6] = (p) => u.$emit("upgrade"))
        }, null, 8, ["disabled", "title"])) : A("", !0) : (i(), K(s(Z), {
          key: 2,
          label: "Install pack",
          severity: "secondary",
          outlined: "",
          size: "small",
          disabled: !e.canInstall,
          onClick: y[5] || (y[5] = (p) => u.$emit("install"))
        }, null, 8, ["disabled"]))
      ]),
      e.schema.pack ? (i(), K(Me, {
        key: 0,
        open: d.value,
        "onUpdate:open": y[7] || (y[7] = (p) => d.value = p),
        class: "work-disclosure work-small",
        label: "Technical details"
      }, {
        default: j(() => [
          d.value ? (i(), f("dl", Ym, [
            n("div", null, [
              y[9] || (y[9] = n("dt", null, "Pack ID", -1)),
              n("dd", null, [
                n("code", null, E(e.schema.pack.id), 1)
              ])
            ]),
            n("div", null, [
              y[10] || (y[10] = n("dt", null, "Pack version", -1)),
              n("dd", null, E(e.schema.pack.version), 1)
            ]),
            y[11] || (y[11] = n("div", null, [
              n("dt", null, "Pack tools"),
              n("dd", null, [
                n("code", null, "WorkPackPlan"),
                W(", "),
                n("code", null, "WorkPackApply")
              ])
            ], -1))
          ])) : A("", !0)
        ]),
        _: 1
      }, 8, ["open"])) : A("", !0),
      k(Me, {
        class: "work-disclosure",
        label: "Recent setup changes"
      }, {
        default: j(() => [
          m.value.length ? (i(), f("ul", Xm, [
            (i(!0), f(Y, null, se(m.value, (p, w) => (i(), f("li", { key: w }, E(p.join(" · ")), 1))), 128))
          ])) : (i(), f("p", Zm, E(g.value ? "Recent changes are unavailable." : c.value ? "No setup changes yet." : "Loading recent changes…"), 1))
        ]),
        _: 1
      }),
      o.value.length ? (i(), K(Me, {
        key: 1,
        class: "work-settings-card work-disclosure",
        label: "Advanced · Existing board overrides"
      }, {
        default: j(() => [
          y[12] || (y[12] = n("p", { class: "work-muted" }, "Clear an override to use the Work application default.", -1)),
          n("ul", Qm, [
            (i(!0), f(Y, null, se(o.value, (p) => (i(), f("li", {
              key: p,
              class: "work-row work-wrap"
            }, [
              n("span", _m, E(l[p]) + " · " + E(r(p)), 1),
              k(s(Z), {
                label: "Use default for " + l[p].toLowerCase(),
                disabled: e.disabled,
                size: "small",
                text: "",
                onClick: (w) => delete e.draft.policy[p]
              }, null, 8, ["label", "disabled", "onClick"])
            ]))), 128))
          ])
        ]),
        _: 1
      })) : A("", !0)
    ]));
  }
}), We = (e, a) => `${e} → ${a}`, Do = (e, a) => {
  const t = e.fields?.find((l) => l.code === a);
  return t ? Ke(t) : "Untitled field";
}, Uo = {
  comments_per_item: "Comments per item",
  stage_timeout: "Default attempt timeout",
  stage_max_visits: "Default maximum visits",
  audit: "Audit trail",
  audit_days: "Audit history",
  trash_days: "Keep trashed items",
  tombstone_days: "Keep deletion records",
  interval_days: "Keep state history"
};
function Ao(e, a) {
  if (a === void 0) return "Application default";
  if (e === "audit") return Oe(String(a));
  if (e === "stage_timeout") {
    const t = ga(String(a));
    if (t) return `${t.amount.toLocaleString()} ${t.amount === 1 ? t.unit.slice(0, -1) : t.unit}`;
  }
  if (e.endsWith("_days")) {
    const t = a === 0 && (e === "audit_days" || e === "interval_days") ? 365 : a;
    return `${t} ${t === 1 ? "day" : "days"}`;
  }
  return String(a);
}
function tp(e, a) {
  const t = e.policy ?? {}, l = a.policy ?? {}, o = Object.keys(Uo).flatMap((g) => t[g] === l[g] ? [] : [`${Uo[g]} · ${We(Ao(g, t[g]), Ao(g, l[g]))}`]), r = (g) => g ? `${g.limit}${g.hard ? " (hard limit)" : ""}` : "No limit", c = /* @__PURE__ */ new Set([...Object.keys(t.wip ?? {}), ...Object.keys(l.wip ?? {})]);
  for (const g of c) {
    const b = r(t.wip?.[g]), v = r(l.wip?.[g]);
    if (b === v) continue;
    const h = (a.processes ?? []).flatMap((d) => d.states).find((d) => d.id === g) ?? (e.processes ?? []).flatMap((d) => d.states).find((d) => d.id === g);
    o.push(`${ve(h)} limit · ${We(b, v)}`);
  }
  return o;
}
function ap(e, a, t) {
  const l = e.visibility, o = a.visibility, r = [];
  l?.field !== o?.field && r.push(We(
    l ? Do(e, l.field) : "No additional restriction",
    o ? Do(a, o.field) : "No additional restriction"
  ));
  const c = l?.levels ?? [], g = o?.levels ?? [], b = new Set([...c, ...g].map((v) => v.id));
  for (const v of b) {
    const h = c.find((p) => p.id === v), d = g.find((p) => p.id === v);
    if (h && d && JSON.stringify(h.holders) === JSON.stringify(d.holders)) continue;
    const m = (p) => p.fields?.find((w) => w.code === p.visibility?.field)?.options?.find((w) => w.id === v)?.label, u = m(a) || m(e) || Oe(v), y = (p) => p ? p.holders.map(t).join(", ") || "No extra access" : "No level";
    r.push(`${u} · ${We(y(h), y(d))}`);
  }
  return l?.bypass !== o?.bypass && r.push(o?.bypass === "admin" ? "Board administrators can see every level." : "Visibility levels now apply to board administrators."), r;
}
const ha = {
  add: "Added",
  added: "Added",
  remove: "Removed",
  removed: "Removed",
  title: "Title",
  name: "Name",
  type: "Kind",
  form: "Stored value type",
  cardinality: "Values allowed",
  label: "Labels",
  index: "Search support",
  shape: "Settings changed",
  process: "Process",
  initial: "Starting state",
  migration: "Existing items",
  "options.add": "Choice added",
  "options.remove": "Choice removed",
  "options.change": "Choice updated",
  "state.add": "State added",
  "state.remove": "State removed",
  "state.map": "Move existing items",
  "state.kind": "State kind",
  "state.category": "State category",
  "state.change": "State settings updated",
  "state.name": "State name",
  "transition.add": "Transition added",
  "transition.remove": "Transition removed",
  "transition.change": "Transition settings updated",
  "transition.name": "Transition name",
  "views.remove": "Saved view removed",
  "automations.remove": "Automation removed",
  "automation.type": "Automation kind",
  invalid: "Invalid settings"
};
function lp(e, a, t) {
  const { what: l, detail: o, to: r } = e, g = `${t?.name || a?.name || "Untitled workflow"} · ${ha[l] ?? "Workflow changed"}`, b = l.startsWith("state.") ? a?.states.find((u) => u.id === o) : void 0, v = l.startsWith("state.") ? t?.states.find((u) => u.id === o) : void 0, h = l.startsWith("transition.") ? a?.transitions?.find((u) => u.id === o) : void 0, d = l.startsWith("transition.") ? t?.transitions?.find((u) => u.id === o) : void 0;
  let m = "";
  if (l === "state.map") m = We(ve(b), ve(t?.states.find((u) => u.id === r)));
  else if (l === "state.name") m = We(ve(b), ve(v));
  else if (l === "state.kind") m = `${ve(v)} · ${We(Ha(b?.kind), Ha(v?.kind))}`;
  else if (l === "state.category" && b && v) m = `${ve(v)} · ${We(Nt(b.category), Nt(v.category))}`;
  else if (v || b) m = ve(v ?? b);
  else if (l === "transition.name" && h && d) m = We(Ge(h), Ge(d));
  else if (d && h && d.to !== h.to) {
    const u = ve(a?.states.find((p) => p.id === h.to)), y = ve(t?.states.find((p) => p.id === d.to));
    return { title: g, details: [Ge(d), `Destination changes from ${u} to ${y}.`] };
  } else if (l === "transition.add" && d && t) {
    const u = d.from === "any" ? "Any state" : d.from.map((p) => ve(t.states.find((w) => w.id === p))).join(", "), y = ve(t.states.find((p) => p.id === d.to));
    return { title: g, details: [Ge(d), We(u, y), ...d.auto ? ["Runs automatically."] : []] };
  } else d ? m = Ge(d) : h ? m = Ge(h) : l === "initial" ? m = We(ve(a?.states.find((u) => u.id === a.initial)), ve(t?.states.find((u) => u.id === t.initial))) : l === "name" && (m = We(a?.name || "Untitled workflow", t?.name || "Untitled workflow"));
  return { title: g, details: m ? [m] : [] };
}
function op(e, a, t, l) {
  const { code: o, what: r, detail: c } = e;
  if (o === "schema" || r === "visibility.remove")
    return r === "policy" ? { title: "Board limits and defaults", details: tp(a, t) } : r.startsWith("visibility") ? { title: "Who can see items", details: ap(a, t, l) } : r === "key_prefix" ? { title: "Item key prefix", details: [We(a.key_prefix ?? "Default", t.key_prefix ?? "Default")] } : { title: { plugins: "Board plugins changed", scopes: "Saved query filters changed", "rollup.recompute": "Calculated totals will update" }[r] ?? "Board settings changed", details: [] };
  if (o.startsWith("process ")) {
    const d = o.slice(8);
    return lp(e, a.processes?.find((m) => m.id === d), t.processes?.find((m) => m.id === d));
  }
  if (o.startsWith("item_type ")) {
    const d = o.slice(10), m = a.item_types?.find((p) => p.id === d), u = t.item_types?.find((p) => p.id === d);
    return { title: `${u?.title || m?.title || "Item type"} · ${ha[r] ?? "Item type changed"}`, details: r === "title" ? [We(m?.title || "Untitled item type", u?.title || "Untitled item type")] : [] };
  }
  if (o.startsWith("relation ")) {
    const d = o.slice(9), m = a.relation_types?.find((p) => p.id === d), u = t.relation_types?.find((p) => p.id === d), y = r === "label" ? [We([m?.outward, m?.inward].filter(Boolean).join(" / "), [u?.outward, u?.inward].filter(Boolean).join(" / "))] : [];
    return { title: `${u?.outward || m?.outward || "Link type"} · ${ha[r] ?? "Link type changed"}`, details: y };
  }
  const g = t.fields?.find((d) => d.code === o), b = a.fields?.find((d) => g?.id !== void 0 ? d.id === g.id : d.code === (r.startsWith("renamed from ") ? r.slice(13) : o)), v = g ?? b;
  if (!v) return { title: ha[r] ?? "Board settings changed", details: [] };
  const h = `${Ke(v)} · ${r.startsWith("renamed from ") ? "Field key" : ha[r] ?? "Field settings changed"}`;
  if (r.startsWith("options.")) {
    const d = b?.options ?? [], m = g?.options ?? [], u = d.findIndex((O) => O.id === c), y = m.findIndex((O) => O.id === c), p = d[u], w = m[y], I = w?.label || p?.label || "Untitled choice", x = p && w && p.label !== w.label ? [] : [I];
    if (p && w) {
      p.label !== w.label && x.push(We(p.label || "Untitled choice", w.label || "Untitled choice")), p.category !== w.category && x.push(`Category · ${We(p.category ? Nt(p.category) : "None", w.category ? Nt(w.category) : "None")}`);
      const O = p.order ?? u + 1, R = w.order ?? y + 1;
      O !== R && x.push(`Order · ${We(O, R)}`), p.color !== w.color && x.push(`Color · ${We(p.color ?? "Default", w.color ?? "Default")}`);
    }
    return { title: h, details: x };
  }
  return r === "title" && b && g ? { title: h, details: [We(Ke(b), Ke(g))] } : { title: h, details: [] };
}
const ip = {
  key: 0,
  class: "work-settings-card work-schema-plan work-stack",
  "aria-label": "Schema review"
}, np = { key: 0 }, sp = { class: "work-row work-wrap" }, rp = { class: "work-muted" }, dp = {
  key: 0,
  class: "work-stack work-tight",
  "aria-label": "Plugin configuration"
}, up = {
  key: 1,
  class: "work-notice"
}, cp = {
  key: 2,
  class: "work-notice"
}, vp = {
  key: 3,
  class: "work-stack work-tight",
  "aria-label": "Reviewed Flow bindings"
}, fp = { key: 4 }, mp = {
  key: 5,
  class: "work-settings-table"
}, pp = { key: 0 }, gp = /* @__PURE__ */ ge({
  __name: "SchemaReview",
  props: {
    boardId: {},
    original: {},
    declaration: {},
    plan: {},
    generation: {},
    follows: {},
    configCount: {},
    packReview: { type: Boolean },
    plugins: {},
    pluginConfigs: {}
  },
  setup(e) {
    const a = e, t = {}, l = F(() => a.original ?? t), o = F(() => a.declaration ?? t), r = F(() => (a.plugins ?? []).flatMap((O) => {
      if (!O.config_schema) return [];
      const R = a.pluginConfigs?.[O.plugin], q = !l.value.plugins?.some((X) => X.use === O.plugin) && o.value.plugins?.some((X) => X.use === O.plugin);
      if (!R && !q) return [];
      const ae = Hl(O.config_schema).map((X) => {
        const oe = R?.[X.key], re = X.schema.items;
        if (Array.isArray(oe) && re && typeof re == "object" && re["x-choices"] === "board_item_types") {
          const de = oe.map((ue) => o.value.item_types?.find((te) => te.id === ue)?.title || Oe(String(ue)));
          return { title: X.title, value: de.join(", ") || "Uses default" };
        }
        return oe === void 0 ? { title: X.title, value: "Uses default" } : X.schema.writeOnly || X.schema.format === "password" || typeof oe == "object" ? { title: X.title, value: "Set" } : { title: X.title, value: typeof oe == "boolean" ? oe ? "On" : "Off" : String(oe) };
      });
      return ae.length ? [{ id: O.plugin, title: O.title || O.plugin, fields: ae }] : [];
    })), c = F(() => (o.value.processes ?? []).flatMap((O) => O.states.flatMap((R) => {
      const q = R.run?.flow_ref;
      return q ? [{ key: O.id + ":" + R.id, process: O.name || "Untitled process", state: ve(R), reference: q }] : [];
    }))), g = B(/* @__PURE__ */ new Map());
    ye(c, async (O, R, q) => {
      const ae = /* @__PURE__ */ new Map();
      g.value = ae;
      let X = !0;
      q(() => X = !1), await Promise.all([...new Set(O.map((oe) => oe.reference.id))].map(async (oe) => {
        try {
          const re = (await zl.title(oe))?.trim();
          X && re && !qi(re) && g.value.set(oe, re);
        } catch {
          X && g.value.set(oe, "Flow title unavailable");
        }
      }));
    }, { immediate: !0 });
    const b = F(() => [l.value, o.value].flatMap((O) => (O.visibility?.levels ?? []).flatMap((R) => R.holders.flatMap((q) => "group" in q ? [{ kind: "group", id: q.group }] : "user" in q ? [{ kind: "user", id: q.user }] : [])))), v = Lo(() => a.boardId ?? "", b);
    function h(O) {
      if ("user" in O) return v.label({ kind: "user", id: O.user });
      if ("group" in O) return v.label({ kind: "group", id: O.group });
      if ("field" in O) {
        const R = o.value.fields?.find((q) => q.code === O.field) ?? l.value.fields?.find((q) => q.code === O.field);
        return R ? Ke(R) : "People from a field";
      }
      return "Service";
    }
    const d = (O) => O.map((R) => {
      const q = op(R, l.value, o.value, h);
      if (R.what === "plugins") {
        const ae = new Set(l.value.plugins?.map((oe) => oe.use)), X = new Set(o.value.plugins?.map((oe) => oe.use));
        for (const oe of a.plugins ?? [])
          ae.has(oe.plugin) !== X.has(oe.plugin) && q.details.push((X.has(oe.plugin) ? "Enable " : "Turn off ") + (oe.title || "an available plugin"));
      }
      if (R.what === "plugin.config") {
        const ae = a.plugins?.find((X) => X.plugin === R.code);
        return { change: R, title: (ae?.title || "Plugin") + " settings changed", details: [] };
      }
      return { change: R, ...q };
    }), m = F(() => d(a.plan?.changes.filter((O) => O.class !== "refused" && O.what !== "field.remove") ?? [])), u = F(() => d(a.plan?.refused.filter((O) => O.what !== "field.remove") ?? [])), y = F(() => {
      const O = a.plan?.migration;
      return !O || !u.value.length ? O : u.value.every((R) => R.change.what === "options.remove") ? "Add a new field with the choices you want to keep. Copy existing values into it before removing the old field." : u.value.every((R) => R.change.what === "state.remove") ? "Choose where existing items should move before removing their state." : O;
    }), p = {
      unchanged: ["No changes", "secondary"],
      cosmetic: ["Labels or settings", "secondary"],
      additive: ["New definitions", "success"],
      semantic: ["Affects existing items", "warn"],
      refused: ["Blocked", "danger"],
      initial: ["First setup", "secondary"]
    }, w = (O) => p[O]?.[0] ?? "Review needed", I = (O) => p[O]?.[1] ?? "secondary";
    function x(O) {
      const { detail: R, ...q } = O;
      return al(O.what === "invalid" || O.what.startsWith("views.") || O.what.startsWith("automation") ? O : q);
    }
    return (O, R) => e.plan ? (i(), f("section", ip, [
      !e.plan.changes.length && !e.plan.refused.length && !e.configCount && !e.packReview ? (i(), f("p", np, "No changes to apply.")) : (i(), f(Y, { key: 1 }, [
        n("header", sp, [
          R[0] || (R[0] = n("h3", null, "Impact on this board", -1)),
          k(s(Xe), {
            class: "kx-tag-sm",
            severity: I(e.plan.class)
          }, {
            default: j(() => [
              W(E(w(e.plan.class)), 1)
            ]),
            _: 1
          }, 8, ["severity"])
        ]),
        n("p", rp, E(s(Wi)[e.plan.class] || "Review the changes below."), 1),
        r.value.length ? (i(), f("section", dp, [
          R[1] || (R[1] = n("h3", null, "Plugin configuration", -1)),
          (i(!0), f(Y, null, se(r.value, (q) => (i(), f("div", {
            key: q.id
          }, [
            n("strong", null, E(q.title), 1),
            (i(!0), f(Y, null, se(q.fields, (ae) => (i(), f("p", {
              key: ae.title
            }, E(ae.title) + " · " + E(ae.value), 1))), 128))
          ]))), 128))
        ])) : A("", !0),
        y.value ? (i(), f("p", up, E(y.value), 1)) : e.follows.length ? (i(), f("p", cp, "Existing items in " + E(e.follows.join(", ")) + " will follow the updated workflow.", 1)) : A("", !0),
        c.value.length ? (i(), f("section", vp, [
          R[2] || (R[2] = n("h3", null, "Flow bindings", -1)),
          (i(!0), f(Y, null, se(c.value, (q) => (i(), f("p", {
            key: q.key
          }, [
            W(E(q.process) + " / " + E(q.state) + " · ", 1),
            n("strong", null, E(g.value.get(q.reference.id) ?? "Published Flow") + " · v" + E(q.reference.version), 1)
          ]))), 128)),
          R[3] || (R[3] = n("p", { class: "work-muted work-small" }, "New entries use these exact published versions. Before replacing a binding, stop new entries, let existing runs and deliveries finish, pause the old launcher, save, then resume entries.", -1))
        ])) : A("", !0),
        Be(O.$slots, "default"),
        u.value.length ? (i(), f("h3", fp, "Blocked changes")) : A("", !0),
        (i(!0), f(Y, null, se(u.value, (q, ae) => (i(), K(s(jo), {
          key: ae,
          severity: "error",
          role: "alert"
        }, {
          default: j(() => [
            n("strong", null, E(q.title), 1),
            (i(!0), f(Y, null, se(q.details, (X, oe) => (i(), f("p", { key: oe }, E(X), 1))), 128)),
            n("p", null, E(x(q.change)), 1),
            k(Me, {
              class: "work-small",
              label: "Technical details"
            }, {
              default: j(() => [
                n("code", null, E(q.change.what), 1)
              ]),
              _: 2
            }, 1024)
          ]),
          _: 2
        }, 1024))), 128)),
        m.value.length ? (i(), f("table", mp, [
          R[4] || (R[4] = n("thead", null, [
            n("tr", null, [
              n("th", { scope: "col" }, "Change"),
              n("th", { scope: "col" }, "Impact")
            ])
          ], -1)),
          n("tbody", null, [
            (i(!0), f(Y, null, se(m.value, (q, ae) => (i(), f("tr", { key: ae }, [
              n("td", null, [
                n("strong", null, E(q.title), 1),
                (i(!0), f(Y, null, se(q.details, (X, oe) => (i(), f("p", { key: oe }, E(X), 1))), 128)),
                q.change.count ? (i(), f("p", pp, E(q.change.count) + " " + E(q.change.count === 1 ? "item" : "items"), 1)) : A("", !0)
              ]),
              n("td", null, [
                k(s(Xe), {
                  class: "kx-tag-sm",
                  severity: I(q.change.class)
                }, {
                  default: j(() => [
                    W(E(w(q.change.class)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ])
            ]))), 128))
          ])
        ])) : A("", !0)
      ], 64))
    ])) : A("", !0);
  }
}), hp = {
  class: "work-stack work-tight",
  "aria-label": "Pack resources"
}, bp = {
  key: 0,
  class: "work-muted work-small"
}, yp = {
  key: 0,
  class: "work-stack",
  "aria-label": "Pack conflicts"
}, kp = { class: "work-stack work-tight work-pack-review-field" }, wp = { class: "work-config-fields" }, $p = { class: "work-json-example" }, Vp = { class: "work-json-example" }, xp = {
  key: 1,
  class: "work-stack",
  "aria-label": "Pack state maps"
}, Cp = /* @__PURE__ */ ge({
  __name: "PackReview",
  props: {
    plan: {},
    request: {},
    original: {},
    plugins: {},
    disabled: { type: Boolean }
  },
  emits: ["change"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => [
      { label: "Saved views", entries: t.plan.views?.map((h) => ({ id: h.id, name: h.title || h.id })) },
      { label: "Automations", entries: t.plan.automations?.map((h) => ({ id: h.id, name: h.id })) },
      { label: "Traits", entries: t.plan.traits?.map((h) => ({ id: h, name: h })) },
      { label: "Required plugins", entries: t.plan.plugins?.map((h) => ({ id: h, name: t.plugins?.find((d) => d.plugin === h)?.title || h })) }
    ].filter((h) => h.entries?.length));
    function r(h) {
      return t.original.processes?.find((d) => d.id === h)?.name || Oe(h);
    }
    function c(h) {
      const [d, ...m] = h.split("."), u = m.join(".");
      return d === "processes" ? r(u) : d === "fields" ? t.original.fields?.find((y) => y.code === u)?.title || Oe(u) : d === "item_types" ? t.original.item_types?.find((y) => y.id === u)?.title || Oe(u) : Oe(d);
    }
    function g(h) {
      return JSON.stringify(h ?? null, null, 2);
    }
    function b(h, d) {
      (t.request.resolutions ??= {})[h] = d, l("change");
    }
    function v(h, d, m) {
      ((t.request.maps ??= {})[h] ??= {})[d] = m, l("change");
    }
    return (h, d) => (i(), f(Y, null, [
      n("section", hp, [
        d[1] || (d[1] = n("h3", null, "Pack resources", -1)),
        n("p", null, [
          d[0] || (d[0] = W("Target version ", -1)),
          n("strong", null, E(e.plan.version), 1)
        ]),
        o.value.length ? (i(), f("p", bp, "Resources included in this plan.")) : A("", !0),
        (i(!0), f(Y, null, se(o.value, (m) => (i(), f("div", {
          key: m.label
        }, [
          n("h4", null, E(m.label), 1),
          n("ul", null, [
            (i(!0), f(Y, null, se(m.entries, (u) => (i(), f("li", {
              key: u.id
            }, E(u.name), 1))), 128))
          ])
        ]))), 128))
      ]),
      e.plan.conflicts.length ? (i(), f("section", yp, [
        d[4] || (d[4] = n("h3", null, "Local edits conflict", -1)),
        d[5] || (d[5] = n("p", { class: "work-muted work-small" }, "Choose which declaration to keep for each conflict, then review again.", -1)),
        (i(!0), f(Y, null, se(e.plan.conflicts, (m) => (i(), f("div", {
          key: m.path,
          class: "work-stack work-tight"
        }, [
          n("label", kp, [
            W(E(c(m.path)), 1),
            k(s(fe), {
              "model-value": e.request.resolutions?.[m.path],
              "aria-label": "Resolution for " + c(m.path),
              disabled: e.disabled,
              appendTo: "self",
              placeholder: "Choose a resolution",
              optionLabel: "label",
              optionValue: "value",
              options: [{ label: "Keep local edits", value: "local" }, { label: "Use pack changes", value: "incoming" }],
              "onUpdate:modelValue": (u) => b(m.path, u)
            }, null, 8, ["model-value", "aria-label", "disabled", "onUpdate:modelValue"])
          ]),
          k(Me, {
            class: "work-json-disclosure",
            label: "Compare declarations"
          }, {
            default: j(() => [
              n("div", wp, [
                n("section", null, [
                  d[2] || (d[2] = n("h4", null, "Local edits", -1)),
                  n("pre", $p, E(g(m.local_value)), 1)
                ]),
                n("section", null, [
                  d[3] || (d[3] = n("h4", null, "Pack changes", -1)),
                  n("pre", Vp, E(g(m.incoming)), 1)
                ])
              ])
            ]),
            _: 2
          }, 1024)
        ]))), 128))
      ])) : A("", !0),
      Object.keys(e.plan.maps).length ? (i(), f("section", xp, [
        d[6] || (d[6] = n("h3", null, "Required state maps", -1)),
        d[7] || (d[7] = n("p", { class: "work-muted work-small" }, "Review the proposed destinations for existing items. Each destination is editable.", -1)),
        (i(!0), f(Y, null, se(e.plan.maps, (m, u) => (i(), f("div", {
          key: u,
          class: "work-stack"
        }, [
          n("h4", null, E(r(u)), 1),
          (i(!0), f(Y, null, se(m, (y, p) => (i(), f("label", {
            key: p,
            class: "work-stack work-tight work-pack-review-field"
          }, [
            W("Move items from " + E(s(ve)(e.original.processes?.find((w) => w.id === u)?.states.find((w) => w.id === p))), 1),
            k(s(fe), {
              "model-value": e.request.maps?.[u]?.[p],
              "aria-label": "Move items from " + s(ve)(e.original.processes?.find((w) => w.id === u)?.states.find((w) => w.id === p)),
              disabled: e.disabled,
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              options: e.plan.declaration.processes?.find((w) => w.id === u)?.states.map((w) => ({ label: s(ve)(w), value: w.id })) ?? [],
              "onUpdate:modelValue": (w) => v(u, p, w)
            }, null, 8, ["model-value", "aria-label", "disabled", "options", "onUpdate:modelValue"])
          ]))), 128))
        ]))), 128))
      ])) : A("", !0)
    ], 64));
  }
});
function Sp(e) {
  const { schema: a, configs: t, busy: l } = e, { packs: o, loading: r, error: c, load: g, reset: b } = Gi(), v = F(() => o.value.filter(Ki)), h = F(() => o.value.map(Hi)), d = B(!1), m = B(""), u = F(() => h.value.find((U) => U.id === m.value && !U.disabled)), y = B(), p = B(), w = B(), I = B(!1), x = B(""), O = B(), R = B(""), q = F(() => O.value?.result), ae = F(() => !!q.value && q.value.status !== "done"), X = F(() => !!y.value || e.schemaDirty()), oe = F(() => !l.value && !X.value && !e.migrationPending() && !ae.value), re = F(() => I.value ? p.value : void 0), de = F(() => !!re.value && !!w.value && JSON.stringify(w.value.request) === JSON.stringify(y.value)), ue = F(() => e.canReview() && !e.migrationPending() && !l.value && de.value && re.value?.class !== "refused" && !re.value?.refused.length && p.value?.conflicts.every((U) => !!y.value?.resolutions?.[U.path])), te = F(() => v.value.find((U) => U.id === y.value?.pack)?.plugins.filter((U) => !a.value?.plugins?.some((V) => V.plugin === U.plugin && V.active)).map((U) => ({ use: U.plugin })) ?? []), M = F(() => v.value.find((U) => U.id === a.value?.pack?.id)?.title || "Installed pack"), _ = F(() => v.value.find((U) => U.id === a.value?.pack?.id)), L = F(() => !c.value && !!a.value?.outdated && h.value.some((U) => U.id === a.value?.pack?.id && !U.disabled)), ee = F(() => c.value ? "Reload packs to check available upgrades." : ae.value ? "Finish the current pack installation before upgrading." : L.value ? X.value ? "Discard the current draft before upgrading." : e.migrationPending() ? "Finish the current migration before upgrading." : l.value ? "Wait for the current request to finish." : void 0 : "Install an available version of this pack to upgrade."), he = ia();
  function xe() {
    w.value = void 0;
  }
  function Ue() {
    he(), xe(), I.value = !1;
  }
  function Ae() {
    y.value = void 0, p.value = void 0, Ue();
  }
  function Se() {
    Ae(), b(), O.value = void 0, R.value = "";
  }
  function we() {
    x.value = "";
  }
  ye(t, (U) => {
    y.value && (Object.keys(U).length ? y.value.plugin_configs = aa(U) : delete y.value.plugin_configs);
  }, { deep: !0, flush: "sync" });
  async function S() {
    if (!y.value || l.value || !e.canReview()) return;
    const U = he(), V = aa(y.value), G = JSON.stringify(y.value);
    l.value = !0, we(), e.clearSaved();
    try {
      const D = await Ji(V, (J) => Jt.packPlan(e.boardId(), J));
      if (!U() || G !== JSON.stringify(y.value)) return;
      p.value = D.plan, I.value = !0, y.value = D.request, w.value = { request: aa(D.request), key: crypto.randomUUID() };
    } catch (D) {
      U() && (xe(), x.value = rt(D, "Could not review the pack."));
    } finally {
      l.value = !1;
    }
  }
  async function C() {
    if (!a.value?.pack || !oe.value || !L.value) return;
    const U = v.value.find((V) => V.id === a.value?.pack?.id);
    U && (y.value = fo(U, a.value.generation), e.openReview(), await S());
  }
  async function T() {
    const U = v.value.find((V) => V.id === m.value);
    !a.value || !U || !u.value || !oe.value || r.value || (y.value = fo(U, a.value.generation), d.value = !1, e.openReview(), await S());
  }
  async function $(U, V, G) {
    const D = e.boardId(), J = await Jt.packApply(D, U, V);
    e.boardId() === D && (O.value = { request: U, key: V, result: J, draft: G }, await e.applied(J.generation, G));
  }
  async function P() {
    if (!ue.value || !w.value) return !1;
    l.value = !0, we();
    try {
      return await $(aa(w.value.request), w.value.key, e.draftSnapshot()), !0;
    } catch (U) {
      return x.value = rt(U, "Could not apply the pack upgrade."), !1;
    } finally {
      l.value = !1;
    }
  }
  async function N() {
    const U = O.value;
    if (!(!U || !ae.value || l.value || !e.authorized())) {
      l.value = !0, R.value = "";
      try {
        await $(U.request, U.key, U.draft);
      } catch (V) {
        R.value = rt(V, "Could not continue the pack installation.");
      } finally {
        l.value = !1;
      }
    }
  }
  return {
    choices: h,
    loading: r,
    error: c,
    load: g,
    installing: d,
    installPack: m,
    installChoice: u,
    canManage: oe,
    title: M,
    installed: _,
    upgradeAvailable: L,
    upgradeReason: ee,
    request: y,
    preview: p,
    plan: re,
    reviewError: x,
    isReviewed: de,
    canApply: ue,
    plugins: te,
    result: q,
    inProgress: ae,
    operationError: R,
    install: T,
    upgrade: C,
    review: S,
    apply: P,
    continueInstallation: N,
    changed: xe,
    invalidate: Ue,
    clearReviewError: we,
    clear: Ae,
    reset: Se
  };
}
const Tp = { class: "work-section-layout" }, Ip = { class: "kx-main" }, Dp = ["aria-label"], Up = {
  key: 1,
  class: "kx-err work-alert-actions"
}, Ap = { role: "alert" }, Ep = {
  key: 2,
  class: "work-notice",
  role: "status"
}, Op = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, Rp = {
  key: 4,
  class: "work-notice",
  role: "alert"
}, Pp = {
  key: 5,
  class: "work-settings-body"
}, Np = {
  key: 0,
  class: "work-notice work-stack work-tight",
  "aria-label": "Pack installation"
}, Mp = {
  key: 0,
  role: "status"
}, Fp = {
  key: 1,
  role: "status"
}, Lp = { class: "work-small" }, Bp = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, zp = { key: 3 }, jp = {
  key: 1,
  class: "work-notice",
  role: "alert"
}, qp = {
  key: 2,
  class: "work-notice"
}, Wp = ["id"], Gp = ["disabled", "inert"], Kp = {
  key: 3,
  class: "work-ia-section"
}, Hp = {
  key: 0,
  class: "work-muted"
}, Jp = {
  key: 5,
  class: "work-ia-section"
}, Yp = { class: "work-review-layout" }, Xp = { class: "work-muted" }, Zp = ["aria-busy"], Qp = {
  key: 0,
  role: "status"
}, _p = {
  key: 1,
  role: "alert",
  class: "kx-err"
}, eg = {
  key: 2,
  role: "alert"
}, tg = { key: 7 }, ag = { class: "work-dialog-actions" }, lg = {
  key: 3,
  class: "work-muted",
  role: "status"
}, og = {
  key: 0,
  class: "work-muted",
  role: "status"
}, ig = {
  key: 1,
  class: "kx-err work-alert-actions"
}, ng = { role: "alert" }, sg = {
  key: 0,
  class: "work-pack-unavailable work-block"
}, rg = {
  key: 3,
  class: "work-muted"
}, dg = { class: "work-dialog-actions" }, ug = /* @__PURE__ */ ge({
  __name: "BoardSettings",
  props: {
    boardId: {},
    embedded: { type: Boolean },
    focusBack: { type: Boolean },
    route: {}
  },
  emits: ["dirty-change", "navigate"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = un(), r = gt(), c = B();
    let g, b = "";
    const v = () => JSON.stringify([ht.value, Ae.value, ie.request, [...$e.value]]), h = F(() => ({
      value: "all-boards",
      label: t.embedded ? "All boards" : "Back to board",
      icon: t.embedded ? "tabler:table" : "tabler:layout-kanban"
    })), d = B();
    ye(d, (H) => {
      t.focusBack && H?.$el.querySelector(".kx-settings-rail-item")?.focus();
    }, { flush: "post", once: !0 });
    const m = [
      { heading: "Board setup", items: [
        { value: "Item types", label: "Item types", icon: "tabler:list-details" },
        { value: "Fields", label: "Fields", icon: "tabler:forms" },
        { value: "Links", label: "Links", icon: "tabler:link" },
        { value: "Workflow", label: "Workflow", icon: "tabler:route" }
      ] },
      { heading: "Management", items: [
        { value: "Access", label: "Access", icon: "tabler:users" },
        { value: "Plugins", label: "Plugins", icon: "tabler:puzzle" }
      ] }
    ], u = B("General"), y = {
      General: "general",
      "Item types": "items",
      Fields: "fields",
      Links: "links",
      Workflow: "workflow",
      Access: "access",
      Plugins: "plugins"
    }, p = B("");
    function w(H, z = "") {
      u.value = H, p.value = z ? y[H] + "/" + z : "";
    }
    function I(H, z = "") {
      w(H, z), t.route !== void 0 && l("navigate", [y[H], ...z ? [encodeURIComponent(z)] : []].join("/"));
    }
    function x(H, z, Q) {
      if (t.route === void 0 || y[u.value] !== H || !Q && p.value !== H + "/" + z) return;
      const Ce = ee.value?.declaration;
      (H === "items" ? Ce?.item_types?.some((Ee) => Ee.id === z) : H === "fields" ? Ce?.fields?.some((Ee) => Ee.code === z) : H === "links" ? Ce?.relation_types?.some((Ee) => Ee.id === z) : H === "plugins" ? Se.value?.schema_options.plugins.some((Ee) => Ee.plugin === z) : H === "workflow" && Ce?.processes?.some((Ee) => Ee.states.some((Re) => Ee.id + ".state." + Re.id === z) || Ee.transitions?.some((Re) => Ee.id + ".transition." + Re.id === z))) && I(u.value, Q ? z : "");
    }
    Po(ll, { selected: p, choose: x });
    function O(H) {
      if (H === h.value.value) {
        bi();
        return;
      }
      (H === "General" || m.some((z) => z.items.some((Q) => Q.value === H))) && I(H);
    }
    async function R() {
      I("Access"), await mt(), c.value?.focus();
    }
    const q = {
      General: "Manage the board name, item key prefix and app.",
      "Item types": "Choose the fields, parent relationships and workflow for each kind of work.",
      Fields: "Choose what information people can capture on items.",
      Links: "Configure link types and how they appear on related items.",
      Workflow: "Select a state or transition to edit how work moves.",
      Access: "Who can use this board?",
      Plugins: "Choose which plugins this board uses."
    }, ae = B(""), X = B();
    function oe(H, z, Q) {
      Q.currentTarget instanceof HTMLElement && (X.value = { section: H, type: z, opener: Q.currentTarget }, H === "Fields" && (ae.value = z.id), I(H));
    }
    function re(H) {
      const z = X.value;
      if (!z) return;
      H !== void 0 && (z.type.process = H);
      const Q = z.type.id, Ce = ee.value?.declaration.item_types?.some((Je) => Je.id === Q);
      I("Item types", Ce ? Q : ""), X.value = void 0, z.section === "Fields" && mt(() => z.opener.focus());
    }
    const de = B(!1), ue = B(""), te = B();
    ye(u, (H) => {
      c.value?.scrollTo({ top: 0 }), X.value && H !== X.value.section && (X.value = void 0);
    });
    function M() {
      de.value = !1, ue.value = "", ie.clearReviewError(), Ea.value = !1, He.value = !1;
    }
    async function _(H) {
      dl.value && (!mi() || $e.value.size || (te.value = H, de.value = !0, Oa()));
    }
    const L = B(/* @__PURE__ */ new Set(["General"]));
    ye(u, (H) => L.value.add(H));
    const ee = B(), he = B(), xe = B(), Ue = B({}), Ae = B({}), Se = B(), we = B(!1), S = B(!0), C = B(!1), T = B(""), $ = B(""), P = F(() => Ue.value.processes ?? []), N = F(() => we.value && ee.value ? [
      { heading: xe.value?.title || "Board settings", items: [{ value: "General", label: "General", icon: "tabler:settings" }] },
      ...m
    ] : []), U = B(), V = B(!1), G = ia();
    async function D(H) {
      const z = G();
      V.value = !1;
      try {
        const Q = await Et.stateCounts(H);
        z() && (U.value = Q);
      } catch {
        z() && (V.value = !0, U.value = void 0);
      }
    }
    ye(u, (H) => {
      we.value && H === "Workflow" && D(t.boardId);
    });
    const J = B(), ne = B(), ke = B(""), Ve = B({}), He = B(!1), Ze = F(() => ie.request ? [] : Yi(J.value)), It = F(() => Ze.value.every((H) => H.resolution !== "keep") && (!Ze.value.some((H) => H.resolution === "drop") || He.value)), Ft = B([]), Qe = B(!1), Lt = B(0), $e = B(/* @__PURE__ */ new Set()), Dt = B(), lo = ia(), il = ia(), ht = F(() => ml(Ue.value, ee.value?.declaration ?? {})), oo = F(() => $e.value.size > 0 || !!ee.value && (JSON.stringify(ht.value) !== JSON.stringify(ml(ee.value.declaration, ee.value.declaration)) || Object.keys(Ae.value).length > 0)), Ua = F(() => !!he.value?.migration_error || xe.value?.status === "migrating"), $t = F(() => !!ee.value && !!he.value && ee.value.generation !== he.value.generation), nl = () => we.value && !$t.value && !$e.value.size, ie = Ii(Sp({
      boardId: () => t.boardId,
      schema: ee,
      configs: Ae,
      busy: C,
      schemaDirty: () => oo.value,
      migrationPending: () => Ua.value,
      canReview: nl,
      authorized: () => we.value,
      draftSnapshot: v,
      openReview: () => {
        te.value = void 0, de.value = !0;
      },
      clearSaved: () => {
        $.value = "";
      },
      applied: gi
    })), di = F(() => {
      const H = ee.value?.pack;
      if (H)
        return {
          id: H.id,
          version: H.version,
          title: ie.title,
          description: ie.installed?.description,
          requires: ie.installed?.requires ?? [],
          outdated: ee.value?.outdated,
          canUpgrade: ie.upgradeAvailable && ie.canManage,
          upgradeReason: ie.upgradeReason
        };
    }), Bt = F(() => ie.request ? ie.plan : J.value), sl = F(() => ie.request ? ie.reviewError : ue.value), rl = F(() => [...Ft.value, ...Bt.value?.refused ?? []]), Aa = F(() => !!ie.request || oo.value), dl = F(() => Aa.value && !(ie.inProgress && ie.request)), ul = B(!1), io = F(() => Aa.value || ul.value);
    ye(io, (H) => l("dirty-change", H), { immediate: !0, flush: "sync" });
    const ui = F(() => (!da.value.renamed.length || Ea.value) && nl() && !C.value && !Qe.value && !Ua.value && J.value && (J.value.changes.length > 0 || Object.keys(Ae.value).length > 0) && J.value.class !== "refused" && !J.value.refused.length && It.value && ne.value?.matches(ht.value, ee.value?.generation ?? -1, Ae.value, Ve.value)), no = F(() => ie.request ? ie.canApply : ui.value), so = F(() => ie.request ? ie.isReviewed : !!J.value), Ea = B(!1), da = F(() => {
      const H = ee.value?.declaration, z = [], Q = [];
      for (const Ce of P.value) {
        const Je = H?.item_types?.filter((Re) => Re.process === Ce.id) ?? [], Ee = H?.processes?.find((Re) => Re.id === Ce.id);
        for (const Re of Ee?.states ?? []) {
          const Yt = Ce.states.find((zt) => zt.id === Re.id);
          if (Yt && Yt.name === Re.name) continue;
          const fl = [...Bt.value?.refused ?? [], ...Bt.value?.changes ?? []].find((zt) => zt.code === "process " + Ce.id && zt.detail === Re.id && ["state.remove", "state.map"].includes(zt.what))?.count ?? Je.reduce((zt, ki) => zt + (U.value?.[ki.id]?.[Re.id] ?? 0), 0);
          fl && (Yt ? Q.push({ process: Ce, state: Re, name: ve(Yt), count: fl }) : z.push({ process: Ce, state: Re, count: fl }));
        }
      }
      return { removed: z, renamed: Q };
    });
    function ci(H, z, Q) {
      H.map = { ...H.map, [z]: Q }, Oa();
    }
    const ro = F(() => ie.preview?.declaration ?? ne.value?.declaration), vi = F(() => {
      const H = ro.value;
      return !Bt.value || !H ? [] : Xi(Bt.value, H).map((z) => H.processes?.find((Q) => Q.id === z)?.name || "Untitled process");
    });
    function bt() {
      Ft.value = [], il(), J.value = void 0, ne.value = void 0, ke.value = "", ie.invalidate();
    }
    ye([ht, Ae], () => {
      Ve.value = {}, He.value = !1, bt();
    }, { deep: !0, flush: "sync" });
    function fi(H, z) {
      Ve.value = { ...Ve.value, [H]: z }, He.value = !1, bt(), Oa();
    }
    ye(Aa, (H) => {
      H && ($.value = "");
    });
    function ua(H, z) {
      z ? $e.value.delete(H) : $e.value.add(H), bt();
    }
    function cl(H) {
      ie.clear(), X.value = void 0, Lt.value++, ee.value = H, Ue.value = aa(H.declaration), Ae.value = {}, $e.value.clear(), bt();
    }
    async function ut(H = !1) {
      const z = lo();
      try {
        const [Q, Ce, Je] = await Promise.all([Et.schema(t.boardId, void 0, !0).catch((Re) => {
          if (Re instanceof Dl && Re.details?.code === "board_schema_missing") return { generation: 0, declaration: {}, compiled: {}, key_prefix: "", as_of: 0 };
          throw Re;
        }), Et.options(t.boardId), Et.boards()]);
        if (!z()) return;
        if (we.value = Ce.access.admin, Se.value = Ce, xe.value = Je.find((Re) => Re.board_id === t.boardId), !we.value) {
          ee.value = void 0, Ue.value = {}, bt();
          return;
        }
        T.value = "";
        const Ee = Zi(Q);
        he.value = Ee, g !== void 0 && Ee.generation >= g ? (g = void 0, b === v() && cl(Ee), b = "") : (H || !ee.value || !Aa.value && Ee.generation !== ee.value.generation) && cl(Ee), $t.value && bt(), await ie.load(z), z() && u.value === "Workflow" && D(t.boardId);
      } catch (Q) {
        if (!z()) return;
        Q instanceof Dl && (Q.status === 403 || Q.kind?.toLowerCase() === "permission_denied") && (we.value = !1), bt(), T.value = rt(Q, "Could not load board settings.");
      } finally {
        z() && (S.value = !1);
      }
    }
    function mi() {
      for (const H of Array.from(Dt.value?.elements ?? []))
        if ((H instanceof HTMLInputElement || H instanceof HTMLSelectElement || H instanceof HTMLTextAreaElement) && !(H.form !== Dt.value || H.closest('[style*="display: none"]:not(.p-accordioncontent)')) && !H.reportValidity()) {
          const Q = H.closest('.p-accordioncontent[style*="display: none"]')?.closest(".kx-disclosure")?.querySelector('.kx-disclosure-toggle[aria-expanded="false"]');
          return Q && (Q.click(), mt(() => H.reportValidity())), !1;
        }
      return !0;
    }
    async function Oa() {
      if (ie.request) return ie.review();
      if (!ee.value || C.value || !nl()) return;
      const H = il(), z = mo(ht.value, ee.value.generation, Ae.value, Ve.value);
      C.value = !0, ue.value = "", $.value = "";
      try {
        const Q = (z.declaration.processes ?? []).some((Je) => ee.value?.declaration.processes?.find((Ee) => Ee.id === Je.id)?.states.some((Ee) => Je.states.some((Re) => Re.id === Ee.id && Re.name !== Ee.name))), [Ce] = await Promise.all([
          Jt.plan(t.boardId, z),
          Q ? D(t.boardId) : void 0
        ]);
        if (Q && V.value) {
          bt(), ue.value = "Could not check which items use the renamed states. Check the impact again.";
          return;
        }
        if (!H() || $e.value.size || !z.matches(ht.value, ee.value.generation, Ae.value, Ve.value)) return;
        J.value = Ce, ne.value = z, ke.value = crypto.randomUUID(), de.value = !0;
      } catch (Q) {
        H() && (bt(), ue.value = rt(Q, "Could not review changes."), Ft.value = Qi(Q, ht.value));
      } finally {
        C.value = !1;
      }
    }
    async function pi() {
      if (!no.value) return;
      if (ie.request) {
        await ie.apply() && M();
        return;
      }
      if (!ne.value) return;
      C.value = !0, ue.value = "", $.value = "";
      const H = v();
      try {
        g = (await Jt.apply(t.boardId, ne.value, ke.value)).generation, b = H, await ut(), $.value = "Board changes applied.", M();
      } catch (z) {
        ue.value = rt(z, "Could not apply the board changes.");
      } finally {
        C.value = !1;
      }
    }
    async function gi(H, z) {
      z === v() && (g = H, b = z), await ut();
    }
    async function hi() {
      if (!C.value) {
        C.value = !0, T.value = "";
        try {
          const H = await Jt.resume(t.boardId);
          $.value = H.resumed ? "Migration resumes." : "Migration is already running.", await ut();
        } catch (H) {
          T.value = rt(H, "Could not resume migration.");
        } finally {
          C.value = !1;
        }
      }
    }
    async function Ra(H, z) {
      if (!ee.value || !we.value || C.value || Qe.value) return "Wait for the current change to finish.";
      if ($t.value) return "Discard the stale draft before removing a definition.";
      const Q = ee.value.generation, Ce = JSON.stringify(ht.value), Je = aa(Ue.value);
      Ta(Je, H, z), Qe.value = !0;
      try {
        const Ee = await Jt.plan(t.boardId, mo(ml(Je, ee.value.declaration), Q, Ae.value));
        if (!we.value || $t.value || ee.value.generation !== Q || JSON.stringify(ht.value) !== Ce) return "The draft changes during the check. Try the removal again.";
        const Re = _i(Ee, H, z);
        if (Re) return Re;
        if (Ee.refused.some((Yt) => Yt.what !== "field.remove")) return "Resolve the blocked changes in your draft before removing this definition.";
      } catch (Ee) {
        return rt(Ee, "Could not check this removal.");
      } finally {
        Qe.value = !1;
      }
    }
    async function bi() {
      if (t.embedded) {
        o({ name: "boards" });
        return;
      }
      io.value && !await Bo.confirm({ header: "Discard changes?", message: "Your unsaved board settings will be discarded.", acceptLabel: "Discard", rejectLabel: "Keep editing" }) || o({ name: "board", board: t.boardId });
    }
    function yi() {
      g = void 0, he.value && cl(he.value), $.value = "", T.value = "", M();
    }
    ye(() => t.boardId, () => {
      ul.value = !1, g = void 0, ie.reset(), ee.value = void 0, he.value = void 0, xe.value = void 0, Ae.value = {}, $e.value.clear(), G(), U.value = void 0, ae.value = "", X.value = void 0, L.value = /* @__PURE__ */ new Set(["General"]), w("General"), M(), we.value = !1, S.value = !0, ut(!0);
    }), ye([() => t.route, () => t.boardId], ([H]) => {
      if (H === void 0) return;
      const [z, Q] = H.split("/"), Ce = Object.keys(y).find((Ee) => y[Ee] === z) ?? "General";
      let Je = "";
      try {
        Q && (Je = decodeURIComponent(Q));
      } catch {
      }
      Ce === "Fields" && Je && p.value !== "fields/" + Je && (ae.value = ""), w(Ce, Je), L.value.add(Ce);
    }, { immediate: !0 });
    let vl = () => {
    };
    return ye(() => t.boardId, (H) => {
      vl(), vl = en(`component.${H}`, () => {
        ut();
      });
    }, { immediate: !0 }), wi(ut), Kl(() => {
      vl(), lo(), il(), G(), ie.invalidate();
    }), (H, z) => (i(), f("section", {
      class: dt(["work-settings-shell work-ia", { "work-embedded": e.embedded }])
    }, [
      n("div", Tp, [
        k(dn, {
          ref_key: "rail",
          ref: d,
          label: "Board settings sections",
          value: u.value,
          groups: N.value,
          "leading-item": h.value,
          "onUpdate:value": O
        }, null, 8, ["value", "groups", "leading-item"]),
        n("div", Ip, [
          n("div", {
            ref_key: "pane",
            ref: c,
            class: "kx-main-scroll work-settings-content",
            role: "region",
            "aria-label": u.value,
            tabindex: "-1"
          }, [
            we.value && ee.value ? (i(), K(Ff, {
              key: 0,
              title: u.value,
              description: q[u.value]
            }, xa({ _: 2 }, [
              dl.value || u.value === "Plugins" ? {
                name: "actions",
                fn: j(() => [
                  u.value === "Plugins" ? (i(), K(s(Z), {
                    key: 0,
                    label: "Refresh status",
                    severity: "secondary",
                    outlined: "",
                    disabled: C.value || S.value,
                    onClick: z[0] || (z[0] = (Q) => ut())
                  }, {
                    icon: j(() => [
                      k(s(ce), {
                        icon: "tabler:refresh",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["disabled"])) : A("", !0),
                  dl.value ? (i(), K(Lf, {
                    key: 1,
                    busy: C.value,
                    "discard-disabled": Qe.value,
                    "review-disabled": Qe.value || Ua.value || $t.value || $e.value.size > 0,
                    onDiscard: yi,
                    onReview: _
                  }, null, 8, ["busy", "discard-disabled", "review-disabled"])) : A("", !0)
                ]),
                key: "0"
              } : void 0
            ]), 1032, ["title", "description"])) : A("", !0),
            T.value ? (i(), f("div", Up, [
              n("p", Ap, E(T.value), 1),
              k(s(Z), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                onClick: z[1] || (z[1] = (Q) => ut())
              })
            ])) : A("", !0),
            $.value ? (i(), f("p", Ep, E($.value), 1)) : A("", !0),
            S.value ? (i(), f("p", Op, "Loading board settings…")) : !we.value && !T.value ? (i(), f("p", Rp, "Ask a board administrator to grant you access to these settings.")) : A("", !0),
            we.value && ee.value ? (i(), f("div", Pp, [
              ie.result ? (i(), f("section", Np, [
                ie.inProgress ? (i(), f("p", Mp, [
                  z[28] || (z[28] = W("Pack installation status ", -1)),
                  n("strong", null, E(s(Oe)(ie.result.status)), 1)
                ])) : (i(), f("p", Fp, "Pack applied.")),
                n("p", Lp, [
                  z[29] || (z[29] = W("Operation ", -1)),
                  n("code", null, E(ie.result.operation_id), 1),
                  z[30] || (z[30] = W(" · Job ", -1)),
                  n("code", null, E(ie.result.job_id), 1)
                ]),
                ie.operationError ? (i(), f("p", Bp, E(ie.operationError), 1)) : A("", !0),
                ie.inProgress ? (i(), f("div", zp, [
                  k(s(Z), {
                    label: "Continue pack installation",
                    severity: "secondary",
                    outlined: "",
                    loading: C.value,
                    disabled: C.value,
                    onClick: ie.continueInstallation
                  }, null, 8, ["loading", "disabled", "onClick"])
                ])) : A("", !0)
              ])) : A("", !0),
              $t.value ? (i(), f("p", jp, "Someone saved new settings while you were editing. Discard this draft to load their changes.")) : A("", !0),
              Ua.value ? (i(), f("div", qp, [
                n("p", null, E(he.value?.migration_error ? "Updating existing items paused." : "Updating existing items…"), 1),
                he.value?.migration_error ? (i(), K(Me, {
                  key: 0,
                  label: "Technical details"
                }, {
                  default: j(() => [
                    W(E(he.value.migration_error), 1)
                  ]),
                  _: 1
                })) : A("", !0),
                he.value?.migration_error ? (i(), K(s(Z), {
                  key: 1,
                  label: "Resume updating items",
                  severity: "secondary",
                  disabled: C.value,
                  outlined: "",
                  onClick: hi
                }, null, 8, ["disabled"])) : A("", !0)
              ])) : A("", !0),
              vt(k(ep, {
                draft: Ue.value,
                schema: he.value ?? ee.value,
                board: xe.value,
                active: u.value === "General",
                "board-apps": Se.value?.schema_options.ui_apps,
                "draft-form": s(r),
                disabled: C.value || Qe.value,
                "pack-title": ee.value.pack ? ie.title : void 0,
                outdated: ee.value.outdated,
                "upgrade-reason": ie.upgradeReason,
                "can-upgrade": ie.upgradeAvailable && ie.canManage,
                "can-install": ie.canManage,
                "pack-error": ie.error,
                onUpgrade: ie.upgrade,
                onInstall: z[2] || (z[2] = (Q) => ie.installing = !0),
                onRetry: z[3] || (z[3] = (Q) => ie.load()),
                onDirtyChange: z[4] || (z[4] = (Q) => ul.value = Q),
                onSaved: z[5] || (z[5] = (Q) => ut()),
                onShare: R
              }, null, 8, ["draft", "schema", "board", "active", "board-apps", "draft-form", "disabled", "pack-title", "outdated", "upgrade-reason", "can-upgrade", "can-install", "pack-error", "onUpgrade"]), [
                [Vt, u.value === "General"]
              ]),
              n("form", {
                id: s(r),
                ref_key: "editor",
                ref: Dt,
                onSubmit: z[19] || (z[19] = Pe((Q) => _(), ["prevent"]))
              }, [
                (i(), f("fieldset", {
                  key: Lt.value,
                  class: "work-settings-fieldset",
                  disabled: C.value || Qe.value,
                  inert: C.value || Qe.value || void 0
                }, [
                  L.value.has("Item types") ? vt((i(), K($d, {
                    key: 0,
                    class: "work-ia-section",
                    draft: Ue.value,
                    "guard-removal": Ra,
                    issues: rl.value,
                    onCreateField: z[6] || (z[6] = (Q, Ce) => oe("Fields", Q, Ce)),
                    onCreateWorkflow: z[7] || (z[7] = (Q, Ce) => oe("Workflow", Q, Ce))
                  }, null, 8, ["draft", "issues"])), [
                    [Vt, u.value === "Item types"]
                  ]) : A("", !0),
                  L.value.has("Fields") ? vt((i(), K(nd, {
                    key: 1,
                    class: "work-ia-section",
                    "board-id": e.boardId,
                    "installed-types": Se.value?.schema_options.field_types,
                    draft: Ue.value,
                    compiled: ee.value.compiled,
                    "guard-removal": Ra,
                    issues: rl.value,
                    "item-type": ae.value,
                    "onUpdate:itemType": z[8] || (z[8] = (Q) => ae.value = Q),
                    "create-for-item-type": X.value?.section === "Fields",
                    onCreated: z[9] || (z[9] = (Q) => re()),
                    onCancelCreation: z[10] || (z[10] = (Q) => re()),
                    onValidity: z[11] || (z[11] = (Q, Ce) => ua("fields:" + Q, Ce))
                  }, null, 8, ["board-id", "installed-types", "draft", "compiled", "issues", "item-type", "create-for-item-type"])), [
                    [Vt, u.value === "Fields"]
                  ]) : A("", !0),
                  L.value.has("Links") ? vt((i(), K(Mv, {
                    key: 2,
                    class: "work-ia-section",
                    draft: Ue.value,
                    "guard-removal": Ra
                  }, null, 8, ["draft"])), [
                    [Vt, u.value === "Links"]
                  ]) : A("", !0),
                  L.value.has("Workflow") ? vt((i(), f("section", Kp, [
                    V.value ? (i(), f("p", Hp, [
                      z[31] || (z[31] = W("Item counts are unavailable. ", -1)),
                      k(s(Z), {
                        label: "Reload counts",
                        text: "",
                        onClick: z[12] || (z[12] = (Q) => D(e.boardId))
                      })
                    ])) : A("", !0),
                    k(gv, {
                      "board-id": e.boardId,
                      draft: Ue.value,
                      "guard-removal": Ra,
                      issues: rl.value,
                      counts: U.value,
                      "count-types": ee.value.declaration.item_types,
                      guards: Se.value?.schema_options.guards,
                      "create-for-item-type": X.value?.section === "Workflow",
                      "creation-opener": X.value?.opener,
                      onCreated: re,
                      onCancelCreation: z[13] || (z[13] = (Q) => re()),
                      onValidity: z[14] || (z[14] = (Q, Ce) => ua("process:" + Q, Ce))
                    }, null, 8, ["board-id", "draft", "issues", "counts", "count-types", "guards", "create-for-item-type", "creation-opener"])
                  ], 512)), [
                    [Vt, u.value === "Workflow"]
                  ]) : A("", !0),
                  L.value.has("Access") ? vt((i(), K(dm, {
                    key: 4,
                    active: u.value === "Access",
                    "board-id": e.boardId,
                    draft: Ue.value,
                    board: xe.value,
                    busy: C.value,
                    onValidity: z[15] || (z[15] = (Q) => ua("visibility", Q))
                  }, null, 8, ["active", "board-id", "draft", "board", "busy"])), [
                    [Vt, u.value === "Access"]
                  ]) : A("", !0),
                  L.value.has("Plugins") ? vt((i(), f("section", Jp, [
                    k(Io, {
                      "board-id": e.boardId,
                      draft: Ue.value,
                      schema: he.value ?? ee.value,
                      options: Se.value?.schema_options.plugins ?? [],
                      filters: Se.value?.schema_options.scopes,
                      configs: Ae.value,
                      disabled: C.value,
                      pack: di.value,
                      onConfigured: z[16] || (z[16] = (Q) => {
                        bt(), ut();
                      }),
                      onRefresh: z[17] || (z[17] = (Q) => ut()),
                      onReview: _,
                      onUpgrade: ie.upgrade,
                      onValidity: z[18] || (z[18] = (Q, Ce) => ua("plugin:" + Q, Ce))
                    }, null, 8, ["board-id", "draft", "schema", "options", "filters", "configs", "disabled", "pack", "onUpgrade"])
                  ], 512)), [
                    [Vt, u.value === "Plugins"]
                  ]) : A("", !0)
                ], 8, Gp))
              ], 40, Wp),
              k(Ul, {
                visible: de.value,
                label: "Review changes",
                busy: C.value,
                "return-focus": te.value,
                class: "work-review-sheet",
                onClose: M
              }, {
                default: j(() => [
                  n("div", Yp, [
                    n("header", null, [
                      z[32] || (z[32] = n("h2", null, "Review changes", -1)),
                      n("p", Xp, E(xe.value?.title), 1)
                    ]),
                    n("div", {
                      class: "work-review-content work-stack",
                      "aria-busy": C.value
                    }, [
                      C.value ? (i(), f("p", Qp, E(Bt.value ? "Applying or checking changes…" : "Checking the impact on your board…"), 1)) : A("", !0),
                      sl.value ? (i(), f("p", _p, E(sl.value), 1)) : A("", !0),
                      $t.value ? (i(), f("p", eg, "The board changed while you were editing. Close this review and discard the draft to load the latest settings.")) : A("", !0),
                      de.value && !ie.request && (da.value.removed.length || da.value.renamed.length) ? (i(), K(kv, {
                        key: 3,
                        removed: da.value.removed,
                        renamed: da.value.renamed,
                        disabled: C.value || Qe.value,
                        confirmed: Ea.value,
                        "onUpdate:confirmed": z[20] || (z[20] = (Q) => Ea.value = Q),
                        onDestination: ci
                      }, null, 8, ["removed", "renamed", "disabled", "confirmed"])) : A("", !0),
                      de.value && Ze.value.length ? (i(), K(wn, {
                        key: 4,
                        removals: Ze.value,
                        original: ee.value.declaration,
                        draft: ht.value,
                        choices: Ve.value,
                        disabled: C.value,
                        "drop-confirmed": He.value,
                        "onUpdate:dropConfirmed": z[21] || (z[21] = (Q) => He.value = Q),
                        onChoose: fi
                      }, null, 8, ["removals", "original", "draft", "choices", "disabled", "drop-confirmed"])) : A("", !0),
                      de.value && ie.request && ie.plugins.length ? (i(), K(Io, {
                        key: 5,
                        "board-id": e.boardId,
                        draft: { plugins: ie.plugins },
                        schema: he.value ?? ee.value,
                        options: Se.value?.schema_options.plugins.filter((Q) => ie.plugins.some((Ce) => Ce.use === Q.plugin)) ?? [],
                        configs: Ae.value,
                        disabled: C.value,
                        "activation-locked": "",
                        onValidity: z[22] || (z[22] = (Q, Ce) => ua("pack-plugin:" + Q, Ce))
                      }, null, 8, ["board-id", "draft", "schema", "options", "configs", "disabled"])) : A("", !0),
                      de.value ? (i(), K(gp, {
                        key: 6,
                        "board-id": e.boardId,
                        original: ee.value.declaration,
                        declaration: ro.value,
                        plan: Bt.value,
                        follows: vi.value,
                        "config-count": Object.keys(Ae.value).length,
                        "plugin-configs": ne.value?.plugin_configs,
                        "pack-review": !!ie.preview,
                        plugins: Se.value?.schema_options.plugins
                      }, {
                        default: j(() => [
                          ie.preview && ie.request ? (i(), K(Cp, {
                            key: 0,
                            plan: ie.preview,
                            request: ie.request,
                            original: ee.value.declaration,
                            plugins: Se.value?.schema_options.plugins,
                            disabled: C.value,
                            onChange: ie.changed
                          }, null, 8, ["plan", "request", "original", "plugins", "disabled", "onChange"])) : A("", !0)
                        ]),
                        _: 1
                      }, 8, ["board-id", "original", "declaration", "plan", "follows", "config-count", "plugin-configs", "pack-review", "plugins"])) : A("", !0),
                      !C.value && !so.value && !$t.value && !sl.value ? (i(), f("p", tg, "Check the impact again before applying.")) : A("", !0)
                    ], 8, Zp),
                    n("footer", ag, [
                      k(s(Z), {
                        label: "Keep editing",
                        severity: "secondary",
                        outlined: "",
                        disabled: C.value,
                        onClick: M
                      }, null, 8, ["disabled"]),
                      so.value ? (i(), K(s(Z), {
                        key: 1,
                        label: "Apply changes",
                        disabled: !no.value,
                        loading: C.value,
                        onClick: pi
                      }, null, 8, ["disabled", "loading"])) : (i(), K(s(Z), {
                        key: 0,
                        label: "Check impact",
                        disabled: C.value || $t.value || !!$e.value.size,
                        onClick: Oa
                      }, null, 8, ["disabled"]))
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["visible", "busy", "return-focus"]),
              Qe.value ? (i(), f("p", lg, "Checking what uses this setting…")) : A("", !0)
            ])) : A("", !0)
          ], 8, Dp)
        ])
      ]),
      we.value ? (i(), K(Ul, {
        key: 0,
        visible: ie.installing,
        label: "Install pack",
        busy: C.value,
        onClose: z[27] || (z[27] = (Q) => ie.installing = !1)
      }, {
        default: j(() => [
          ie.installing ? (i(), f("form", {
            key: 0,
            class: "work-dialog-box work-stack",
            onSubmit: z[26] || (z[26] = Pe(
              //@ts-ignore
              (...Q) => ie.install && ie.install(...Q),
              ["prevent"]
            ))
          }, [
            z[33] || (z[33] = n("h2", null, "Install a pack", -1)),
            z[34] || (z[34] = n("p", { class: "work-muted work-small" }, "Packs give an empty board a starting setup. Review checks whether this board is eligible.", -1)),
            ie.loading ? (i(), f("p", og, "Loading packs…")) : ie.error ? (i(), f("div", ig, [
              n("p", ng, E(ie.error), 1),
              k(s(Z), {
                label: "Reload packs",
                severity: "secondary",
                outlined: "",
                onClick: z[23] || (z[23] = (Q) => ie.load())
              })
            ])) : ie.choices.length ? (i(), K(s(Oi), {
              key: 2,
              modelValue: ie.installPack,
              "onUpdate:modelValue": z[24] || (z[24] = (Q) => ie.installPack = Q),
              "aria-label": "Pack to install",
              dataKey: "id",
              optionLabel: (Q) => [Q.title, Q.unavailable].filter(Boolean).join(". "),
              optionValue: "id",
              optionDisabled: "disabled",
              options: ie.choices
            }, {
              option: j(({ option: Q }) => [
                n("span", null, [
                  W(E(Q.title), 1),
                  Q.unavailable ? (i(), f("small", sg, E(Q.unavailable), 1)) : A("", !0)
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "optionLabel", "options"])) : (i(), f("p", rg, "No available packs were found.")),
            n("footer", dg, [
              k(s(Z), {
                label: "Cancel",
                severity: "secondary",
                outlined: "",
                onClick: z[25] || (z[25] = (Q) => ie.installing = !1)
              }),
              k(s(Z), {
                type: "submit",
                label: "Review pack",
                disabled: !ie.installChoice || !ie.canManage || ie.loading || !!ie.error
              }, null, 8, ["disabled"])
            ])
          ], 32)) : A("", !0)
        ]),
        _: 1
      }, 8, ["visible", "busy"])) : A("", !0)
    ], 2));
  }
}), cg = /* @__PURE__ */ ge({
  __name: "SettingsRoot",
  setup(e) {
    const a = $i(), t = Vi();
    return Po(Wo, (l) => {
      a.value.embedded && l.name === "boards" ? t("back-to-boards", {}) : t("navigate", { route: cn(l) });
    }), (l, o) => (i(), K(ug, {
      "board-id": s(a).boardId ?? "",
      embedded: s(a).embedded,
      "focus-back": s(a).focusBack,
      route: s(a).route,
      onNavigate: o[0] || (o[0] = (r) => s(t)("navigate", { route: r })),
      onDirtyChange: o[1] || (o[1] = (r) => s(t)("dirty-change", { dirty: r }))
    }, null, 8, ["board-id", "embedded", "focus-back", "route"]));
  }
}), Pg = { rootComponent: cg, plugins: [xi] };
export {
  Pg as config
};
