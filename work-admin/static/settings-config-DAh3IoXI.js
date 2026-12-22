import { u as wi, a as $i, b as Vi, P as xi } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as he, useModel as ql, openBlock as i, createBlock as H, unref as s, withCtx as W, createVNode as k, createTextVNode as K, toDisplayString as U, renderSlot as ze, mergeModels as Wl, computed as B, ref as j, watch as we, resolveDynamicComponent as Va, normalizeProps as Ci, guardReactiveProps as Si, createSlots as xa, createElementVNode as n, normalizeClass as dt, createElementBlock as f, Fragment as X, renderList as se, createCommentVNode as D, inject as tl, useId as gt, useSlots as Eo, Transition as Gl, withDirectives as vt, vShow as Vt, onBeforeUnmount as wt, onMounted as Sa, onUnmounted as Kl, resolveComponent as Oo, withKeys as qe, withModifiers as Pe, nextTick as mt, normalizeStyle as Ti, watchEffect as Ro, provide as Po, reactive as Ii } from "vue";
import Di from "primevue/accordion";
import Ui from "primevue/accordioncontent";
import Ai from "primevue/accordionheader";
import Ei from "primevue/accordionpanel";
import Oi from "primevue/listbox";
import { m as Ba, g as uo, s as fe, h as Ri, t as Ke, d as Pi, i as Xt, j as Ee, k as He, n as Gt, r as co, w as Et, f as rt, l as ia, o as nt, q as No, v as Mo, x as Nt, y as Fo, c as Hl, z as al, e as Ka, A as Ta, B as Ni, C as Ha, D as Dl, E as Mi, F as ta, G as Fi, H as Li, I as Bi, _ as Ul, J as vo, K as zi, L as ji, M as Lo, N as qi, O as Wi, u as Gi, a as Ki, p as Hi, P as aa, Q as Ji, R as fo, S as Yi, T as ml, U as Xi, V as Zi, W as mo, X as Qi, Y as _i } from "./usePackDiscovery-DnedO5nT.js";
import Q from "primevue/button";
import { Icon as ve } from "@iconify/vue";
import { api as Al, host as Bo, on as en } from "@wippy-fe/proxy";
import Rt from "primevue/checkbox";
import tn from "primevue/radiobutton";
import Xe from "primevue/tag";
import lt from "primevue/toggleswitch";
import sa from "primevue/textarea";
import Se from "primevue/inputtext";
import me from "primevue/select";
import xt from "primevue/inputnumber";
import { e as Pt, u as zo } from "./mount-BIPmh404.js";
import Jl from "primevue/selectbutton";
import jo from "primevue/message";
const pl = (e, a) => e.x > a.x && e.x < a.x + a.width && e.y > a.y && e.y < a.y + a.height;
function an(e, a, t) {
  return e.x === a.x ? e.x > t.x && e.x < t.x + t.width && Math.max(e.y, a.y) > t.y && Math.min(e.y, a.y) < t.y + t.height : e.y > t.y && e.y < t.y + t.height && Math.max(e.x, a.x) > t.x && Math.min(e.x, a.x) < t.x + t.width;
}
function jt(e, a, t) {
  const l = [.../* @__PURE__ */ new Set([e.x, a.x, ...t.flatMap((T) => [T.x, T.x + T.width])])].sort((T, V) => T - V), o = [.../* @__PURE__ */ new Set([e.y, a.y, ...t.flatMap((T) => [T.y, T.y + T.height])])].sort((T, V) => T - V);
  l.unshift(l[0] - 24), l.push(l.at(-1) + 24), o.unshift(o[0] - 24), o.push(o.at(-1) + 24);
  const r = l.length, c = o.indexOf(a.y) * r + l.indexOf(a.x), g = o.indexOf(e.y) * r + l.indexOf(e.x), b = (T) => ({ x: l[T % r], y: o[Math.floor(T / r)] }), v = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), d = [];
  function m(T) {
    d.push(T);
    let V = d.length - 1;
    for (; V; ) {
      const A = V - 1 >> 1;
      if (d[A].priority <= T.priority) break;
      d[V] = d[A], V = A;
    }
    d[V] = T;
  }
  function u() {
    const T = d[0], V = d.pop();
    if (d.length) {
      let A = 0;
      for (; A * 2 + 1 < d.length; ) {
        let O = A * 2 + 1;
        if (O + 1 < d.length && d[O + 1].priority < d[O].priority && O++, V.priority <= d[O].priority) break;
        d[A] = d[O], A = O;
      }
      d[A] = V;
    }
    return T;
  }
  const y = (T) => Math.abs(T.x - a.x) + Math.abs(T.y - a.y);
  for (const T of [0, 1]) {
    const V = g * 2 + T;
    v.set(V, 0), m({ key: V, cost: 0, priority: y(e) });
  }
  const p = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map();
  for (; d.length; ) {
    const T = u(), V = Math.floor(T.key / 2), A = T.key % 2;
    if (T.cost !== v.get(T.key)) continue;
    if (V === c) {
      const Z = [];
      let ie = T.key;
      for (; ie !== void 0; )
        Z.push(b(Math.floor(ie / 2))), ie = h.get(ie);
      return qo(Z.reverse());
    }
    const O = b(V), G = V % r, le = Math.floor(V / r);
    for (const [Z, ie] of [[G > 0 ? V - 1 : -1, 0], [G + 1 < r ? V + 1 : -1, 0], [le > 0 ? V - r : -1, 1], [le + 1 < o.length ? V + r : -1, 1]]) {
      if (Z < 0) continue;
      const re = b(Z);
      if (p.has(Z) || p.set(Z, !t.some((L) => pl(re, L))), !p.get(Z)) continue;
      const de = `${Math.min(V, Z)}:${Math.max(V, Z)}`;
      if (w.has(de) || w.set(de, !t.some((L) => an(O, re, L))), !w.get(de)) continue;
      const ce = T.cost + Math.abs(O.x - re.x) + Math.abs(O.y - re.y) + (A === ie ? 0 : 18), ae = Z * 2 + ie;
      ce >= (v.get(ae) ?? 1 / 0) || (v.set(ae, ce), h.set(ae, T.key), m({ key: ae, cost: ce, priority: ce + y(re) }));
    }
  }
  throw new Error("Process map has no collision-free route between its ports: " + JSON.stringify({ start: e, end: a, startInside: t.filter((T) => pl(e, T)), endInside: t.filter((T) => pl(a, T)) }));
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
  const c = Ba(e), g = new Map(c.map((C, x) => [C.id, x])), b = e.states.map((C) => {
    const x = (e.transitions ?? []).filter((M) => M.from === "any" && M.to === C.id), S = la(fe(C), o ? 13 : 28), $ = la(Ri(C, e), o ? 13 : 28), N = x.flatMap((M) => la(Ke(M) + " works from any state")), F = a.policy?.wip?.[C.id]?.limit, I = F === void 0 ? 0 : ca(" · limit " + F), P = Math.max(o ? 122 : 168, ...S.map((M) => ca(M) + 58), ...$.map((M, R) => ca(M) + 32 + (R === $.length - 1 ? I : 0)), ...N.map((M) => ca(M) + 32)), E = Math.max(80, 42 + S.length * 18 + $.length * 16 + N.length * 18);
    return r.setNode(C.id, { width: P + (l === "LR" ? 36 : 0), height: E + (l === "TB" ? 36 : 0) }), { state: C, x: 0, y: 0, width: P, height: E, title: S, caption: $, badges: x, row: g.has(C.id) ? 0 : 1 };
  }), v = new Set(b.map((C) => C.state.id)), h = (e.transitions ?? []).flatMap((C) => C.from === "any" ? [] : C.from.filter((x) => v.has(x) && v.has(C.to)).map((x) => {
    const S = `${C.id}-${x}`, $ = la(Ke(C), o ? 12 : 28), N = Math.max(o ? 60 : 72, ...$.map((I) => ca(I) + 24)), F = Math.max(24, $.length * 16 + 10);
    return { transition: C, from: x, key: S, lines: $, width: N, height: F };
  })), d = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), u = new Set(h.filter((C) => C.from === C.transition.to || C.transition.to === e.initial || ["completed", "canceled"].includes(b.find((x) => x.state.id === C.from).state.category)).map((C) => C.key));
  function y(C) {
    if (!m.has(C)) {
      d.add(C);
      for (const x of h.filter((S) => S.from === C))
        u.has(x.key) || (d.has(x.transition.to) ? u.add(x.key) : y(x.transition.to));
      d.delete(C), m.add(C);
    }
  }
  y(e.initial);
  for (const C of b) y(C.state.id);
  for (const C of h) if (!u.has(C.key)) {
    const x = g.get(C.from), S = g.get(C.transition.to);
    r.setEdge(C.from, C.transition.to, { width: C.width, height: C.height, labelpos: "c", weight: x !== void 0 && S === x + 1 ? 100 : 1 }, C.key);
  }
  for (const C of e.transitions ?? []) if (C.from === "any" && v.has(e.initial) && v.has(C.to) && !g.has(C.to)) {
    const x = e.states.find((S) => S.id === C.to);
    r.setEdge(e.initial, C.to, { minlen: ["completed", "canceled"].includes(x.category) ? Math.max(1, c.length - 1) : 1 }, `any:${C.id}`);
  }
  const p = e.states.flatMap((C) => (C.regions ?? []).filter((x) => v.has(x.initial)).map((x, S) => {
    const $ = `lane:${C.id}:${S}`;
    return r.setEdge(C.id, x.initial, {}, $), { state: C, region: x, key: $ };
  }));
  if (!b.length) return { nodes: b, edges: [], parallels: [], main: c, direction: l, width: 320, height: 160 };
  uo.layout(r);
  for (const C of b) Object.assign(C, { x: r.node(C.state.id).x, y: r.node(C.state.id).y });
  const w = l === "TB", T = h.filter((C) => !u.has(C.key)).map((C) => r.edge({ v: C.from, w: C.transition.to, name: C.key })), V = [...b, ...T], A = Math.max(...V.map((C) => C.x + C.width / 2)), O = Math.max(...V.map((C) => C.y + C.height / 2)), G = (C) => b.find((x) => x.state.id === C), le = h.filter((C) => u.has(C.key)).sort((C, x) => {
    const S = w ? "y" : "x";
    return Math.abs(G(C.from)[S] - G(C.transition.to)[S]) - Math.abs(G(x.from)[S] - G(x.transition.to)[S]);
  }), Z = /* @__PURE__ */ new Map(), ie = Math.max(0, ...le.map((C) => C.width));
  let re = O + 32;
  for (const [C, x] of le.entries()) {
    const S = G(x.from), $ = G(x.transition.to), N = w ? A + 16 + ie + 28 + C * 18 : re + x.height / 2, F = w ? A + 16 + ie / 2 : (S.x + $.x) / 2;
    let I = w ? S.y + S.height / 2 + 18 : N;
    if (w) for (const P of [...Z.values()].sort((E, M) => E.y - M.y))
      I + x.height / 2 + 10 > P.y - P.height / 2 - 10 && I - x.height / 2 - 10 < P.y + P.height / 2 + 10 && (I = P.y + P.height / 2 + 24 + x.height / 2);
    Z.set(x.key, { x: F, y: I, corridor: N, height: x.height }), re = N + x.height / 2 + 24;
  }
  const de = h.map((C) => ({ ...C, ...Z.get(C.key) ?? r.edge({ v: C.from, w: C.transition.to, name: C.key }) })), ce = (C, x) => ({ x: C.x - C.width / 2 - x, y: C.y - C.height / 2 - x, width: C.width + x * 2, height: C.height + x * 2 }), ae = [...b.map((C) => ce(C, 12)), ...de.map((C) => ce(C, 10))], L = (C, x) => ({
    start: w ? { x: C.x, y: C.y + C.height / 2 } : { x: C.x + C.width / 2, y: C.y },
    end: w ? { x: x.x, y: x.y - x.height / 2 } : { x: x.x - x.width / 2, y: x.y }
  }), ee = (C, x) => w ? { x: C.x, y: C.y + x } : { x: C.x + x, y: C.y }, z = de.map((C) => {
    const x = b.find((ue) => ue.state.id === C.from), S = b.find((ue) => ue.state.id === C.transition.to), { start: $, end: N } = L(x, S), F = u.has(C.key), I = ee($, 18), P = ee(N, -18), E = (F || !w ? C.width : C.height) / 2 + 10, M = F ? { x: C.x + (w ? -E : E), y: C.y } : ee(C, -E), R = F ? { x: C.x + (w ? E : -E), y: C.y } : ee(C, E);
    let J;
    if (F) {
      const { corridor: ue } = Z.get(C.key), Fe = w ? { x: ue, y: C.y } : { x: I.x, y: ue }, Ze = w ? { x: ue, y: P.y } : { x: P.x, y: ue };
      J = w ? [
        [$, ...jt(I, M, ae)],
        [R, Fe, Ze, ...jt(Ze, P, ae), N]
      ] : [
        [$, ...jt(I, Fe, ae), M],
        [R, ...jt(Ze, P, ae), N]
      ];
    } else J = [
      [$, ...jt(I, M, ae)],
      [...jt(R, P, ae), N]
    ];
    const Ve = F ? "return" : g.get(C.transition.to) === (g.get(C.from) ?? -2) + 1 ? "main" : "forward";
    return { ...C, points: J.flat(), segments: J, path: J.map(Pa).join(" "), type: Ve, targetOffset: 0 };
  }), te = p.map((C) => {
    const x = b.find((I) => I.state.id === C.state.id), S = b.find((I) => I.state.id === C.region.initial), { start: $, end: N } = L(x, S), F = [$, ...jt(ee($, 18), ee(N, -18), ae), N];
    return { state: C.state, key: C.key, points: F, path: Pa(F) };
  }), be = [...b.flatMap((C) => [{ x: C.x - C.width / 2, y: C.y - C.height / 2 }, { x: C.x + C.width / 2, y: C.y + C.height / 2 }]), ...z.flatMap((C) => [...C.points, { x: C.x - C.width / 2, y: C.y - C.height / 2 }, { x: C.x + C.width / 2, y: C.y + C.height / 2 }]), ...te.flatMap((C) => C.points)], Te = 32 - Math.min(...be.map((C) => C.x)), De = 32 - Math.min(...be.map((C) => C.y)), Ue = Math.max(...be.map((C) => C.x)) + Te + 32, Oe = Math.max(...be.map((C) => C.y)) + De + 32, ye = (C) => ({ x: C.x + Te, y: C.y + De });
  for (const C of b) Object.assign(C, ye(C));
  for (const C of z)
    Object.assign(C, ye(C)), C.segments = C.segments.map((x) => x.map(ye)), C.points = C.segments.flat(), C.path = C.segments.map(Pa).join(" ");
  for (const C of te)
    C.points = C.points.map(ye), C.path = Pa(C.points);
  return { nodes: b, edges: z, parallels: te, main: c, direction: l, width: Ue, height: Oe };
}
const Me = /* @__PURE__ */ he({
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
    return (t, l) => (i(), H(s(Di), {
      class: "kx-disclosure",
      value: a.value ? "content" : void 0,
      "onUpdate:value": l[0] || (l[0] = (o) => a.value = o === "content")
    }, {
      default: W(() => [
        k(s(Ei), {
          class: "kx-disclosure-panel",
          value: "content"
        }, {
          default: W(() => [
            k(s(Ai), { class: "kx-disclosure-toggle" }, {
              default: W(() => [
                K(U(e.label), 1)
              ]),
              _: 1
            }),
            k(s(Ui), { pt: {
              transition: { name: "kx-disclosure-motion" },
              contentWrapper: { class: "kx-disclosure-content" }
            } }, {
              default: W(() => [
                ze(t.$slots, "default")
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
}, sn = ["aria-current", "onClick"], rn = { class: "kx-settings-rail-label" }, dn = /* @__PURE__ */ he({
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
    const a = e, t = B(() => a.leadingItem ? [{ items: [a.leadingItem] }, ...a.groups] : a.groups), l = j(), o = B(() => t.value.some((c) => c.items.some((g) => g.value === a.value)));
    we([l, o, () => a.value], () => {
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
    return (c, g) => (i(), H(Va(e.title ? Pi : "div"), Ci(Si(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), xa({
      default: W(() => [
        n("nav", {
          ref_key: "rail",
          ref: l,
          class: dt(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: r
        }, [
          (i(!0), f(X, null, se(t.value, (b, v) => (i(), f("div", {
            key: b.items[0]?.value ?? v,
            class: dt(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && v === 0 }])
          }, [
            b.heading ? (i(), f("div", nn, U(b.heading), 1)) : D("", !0),
            (i(!0), f(X, null, se(b.items, (h) => (i(), f("button", {
              key: h.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": h.value === e.value ? "true" : void 0,
              onClick: (d) => c.$emit("update:value", h.value)
            }, [
              h.icon ? (i(), H(s(ve), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : D("", !0),
              n("span", rn, U(h.label), 1)
            ], 8, sn))), 128))
          ], 2))), 128))
        ], 42, on)
      ]),
      _: 2
    }, [
      e.title && c.$slots.actions ? {
        name: "actions",
        fn: W(() => [
          ze(c.$slots, "actions")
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
}, wn = /* @__PURE__ */ he({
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
    ], c = B(() => t.removals.map((d) => {
      const m = t.original.fields?.find((w) => w.code === d.code) ?? t.draft.fields?.find((w) => w.code === d.code), u = d.item_type ? t.original.item_types?.find((w) => w.id === d.item_type) : void 0, y = d.item_type ? u?.title || Ee(d.item_type) : "", p = t.choices[d.path ?? ""] ?? "keep";
      return { change: d, path: d.path ?? "", field: m ? He(m) : Ee(d.code), typeTitle: y, choice: p };
    })), g = B(() => c.value.filter((d) => d.choice === "drop")), b = B(() => c.value.some((d) => d.choice === "keep")), v = (d) => d === void 0 ? "Items" : d === 1 ? "1 item" : d.toLocaleString() + " items";
    function h(d, m) {
      return d === "archive" ? m ? `${m} items stop showing the field. Saved values stay stored and return if the field is added back.` : "The field is removed. Saved values stay stored and return if the field is added back." : d === "drop" ? "Saved values are deleted. Audit history follows the board’s retention settings." : "Nothing changes for this field. To apply the rest of the draft, choose Archive or Delete.";
    }
    return (d, m) => (i(), f("section", vn, [
      m[4] || (m[4] = n("h3", { class: "work-row-title" }, "Fields with saved values", -1)),
      m[5] || (m[5] = n("p", { class: "work-muted work-small" }, "This draft removes fields that items still use. Choose what happens to their values.", -1)),
      (i(!0), f(X, null, se(c.value, (u, y) => (i(), f("fieldset", {
        key: u.path,
        class: "work-field-removal work-stack work-tight",
        disabled: e.disabled
      }, [
        n("legend", null, [
          n("strong", null, U(u.field), 1),
          u.typeTitle ? (i(), f("span", mn, " · " + U(u.typeTitle), 1)) : D("", !0)
        ]),
        n("p", pn, U(v(u.change.count)) + " on this board " + U(u.change.count === 1 ? "holds a value" : "hold values") + " in this field" + U(u.typeTitle ? "; " + u.typeTitle + " items lose it." : "."), 1),
        n("div", {
          class: "work-row work-wrap",
          role: "radiogroup",
          "aria-label": "What happens to " + u.field + " values"
        }, [
          (i(), f(X, null, se(r, (p) => n("label", {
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
            n("span", null, U(p.label), 1)
          ])), 64))
        ], 8, gn),
        n("p", hn, U(h(u.choice, u.typeTitle)), 1),
        k(Me, {
          class: "work-small",
          label: "Technical details"
        }, {
          default: W(() => [
            n("p", null, [
              m[2] || (m[2] = K("Field ", -1)),
              n("code", null, U(u.change.code), 1),
              u.change.item_type ? (i(), f("span", bn, [
                m[1] || (m[1] = K(" · item type ", -1)),
                n("code", null, U(u.change.item_type), 1)
              ])) : D("", !0)
            ]),
            n("p", null, [
              m[3] || (m[3] = K("Resolution path ", -1)),
              n("code", null, U(u.path), 1)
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
        n("span", null, "Delete the saved values in " + U(g.value.map((u) => u.field).join(", ")) + ". This cannot be undone.", 1)
      ])) : D("", !0),
      b.value ? (i(), f("p", kn, "Fields set to Keep block this draft. Discard the draft to keep everything as it is.")) : D("", !0)
    ]));
  }
}), Yl = /* @__PURE__ */ he({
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
    return (c, g) => (i(), H(Va(e.as), {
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
      default: W(() => [
        ze(c.$slots, "default")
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
}, En = { class: "work-definition-kind-value" }, On = { class: "work-definition-flags" }, Rn = { class: "work-definition-usage" }, Pn = { class: "work-definition-actions" }, Nn = ["inert"], Ja = /* @__PURE__ */ he({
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
    we(() => o?.selected.value, (g, b) => {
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
          ze(g.$slots, "handle")
        ])) : D("", !0),
        n("div", xn, [
          k(Yl, {
            class: "work-definition-toggle",
            "aria-expanded": t.value,
            onActivate: c
          }, {
            default: W(() => [
              k(s(ve), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              }),
              n("span", {
                class: "work-row-title",
                title: e.title
              }, U(e.title), 9, Cn)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          e.description ? (i(), f("p", Sn, U(e.description), 1)) : D("", !0)
        ]),
        n("div", Tn, [
          n("span", In, [
            e.code ? (i(), f("code", {
              key: 0,
              class: "work-mono",
              title: e.code
            }, U(e.code), 9, Dn)) : D("", !0)
          ]),
          n("span", Un, [
            e.kind ? (i(), H(s(Xe), {
              key: 0,
              severity: "secondary"
            }, {
              default: W(() => [
                e.kindLabel ? (i(), f("span", An, U(e.kindLabel) + ":", 1)) : D("", !0),
                n("span", En, U(e.kind), 1)
              ]),
              _: 1
            })) : D("", !0),
            ze(g.$slots, "status")
          ]),
          n("span", On, [
            ze(g.$slots, "flags")
          ]),
          n("div", Rn, [
            ze(g.$slots, "usage")
          ])
        ]),
        n("div", Pn, [
          ze(g.$slots, "actions")
        ])
      ], 2),
      k(Gl, {
        name: "work-panel",
        persisted: ""
      }, {
        default: W(() => [
          vt(n("div", {
            inert: !t.value,
            class: "work-definition-body work-stack"
          }, [
            ze(g.$slots, "default")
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
}, Ln = { key: 0 }, Bn = { class: "work-definition-usage" }, Ya = /* @__PURE__ */ he({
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
          n("span", null, U(e.columns === "types" ? "Workflow" : "Kind"), 1),
          e.columns === "fields" ? (i(), f("span", Ln, "Details")) : D("", !0),
          n("span", Bn, U(e.columns === "fields" ? "Used by" : "Details"), 1),
          t[3] || (t[3] = n("span", null, null, -1))
        ])) : D("", !0),
        ze(a.$slots, "default")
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
}, Wn = { class: "work-json-example" }, Mt = /* @__PURE__ */ he({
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
    const t = e, l = a, o = j(""), r = j("");
    we(() => t.modelValue, (g) => {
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
    return (g, b) => (i(), H(Me, {
      class: "work-json-disclosure",
      label: `Edit as JSON · ${e.label}`
    }, {
      default: W(() => [
        n("label", zn, [
          n("span", null, U(e.label), 1),
          e.hint ? (i(), f("span", jn, U(e.hint), 1)) : D("", !0),
          k(s(sa), {
            class: "work-json-input",
            rows: "3",
            "aria-label": e.label,
            value: o.value,
            "aria-invalid": !!r.value,
            onInput: b[0] || (b[0] = (v) => c(v.target.value))
          }, null, 8, ["aria-label", "value", "aria-invalid"]),
          r.value ? (i(), f("span", qn, U(r.value), 1)) : D("", !0)
        ]),
        b[1] || (b[1] = n("p", { class: "work-small work-muted" }, "Example", -1)),
        n("pre", Wn, U(JSON.stringify(e.example ?? (e.shape === "array" ? [] : {}), null, 2)), 1)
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
}, Go = /* @__PURE__ */ he({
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
    const t = e, l = a, o = B(() => t.inputId ?? `field-${t.field.code}`), r = B(() => !!t.field.cardinality && t.field.cardinality !== "one"), c = B(() => Array.isArray(t.modelValue) ? t.modelValue : []), g = B(() => t.modelValue == null ? "" : typeof t.modelValue == "object" ? Gt(t.modelValue) : String(t.modelValue)), b = B(() => {
      const C = t.modelValue;
      return C && typeof C == "object" && "ref" in C && Array.isArray(C.ref) ? String(C.ref[1] ?? "") : "";
    }), v = B(() => t.disabled || co(t.field)), h = j(!1), d = j(!1), m = j(!1), u = j(""), y = j(""), p = j([]), w = ia(), T = j([]);
    let V = 0, A;
    const O = /* @__PURE__ */ new Set();
    we(c, (C) => {
      T.value = A ?? C.map((x, S) => T.value[S] ?? V++), A = void 0;
    }, { immediate: !0 });
    function G(C) {
      l("update:modelValue", C);
    }
    function le(C, x) {
      const S = [...c.value];
      S[C] = x, G(S);
    }
    function Z(C, x) {
      x ? O.delete(C) : O.add(C), l("validity", !O.size);
    }
    function ie(C) {
      O.delete(T.value[C]), l("validity", !O.size), A = T.value.filter((x, S) => S !== C), G(c.value.filter((x, S) => S !== C));
    }
    function re() {
      A = [...T.value, V++], G([...c.value, t.field.form === "bool" ? !1 : t.field.form === "record" ? {} : ""]);
    }
    function de(C) {
      const x = C.detail, S = x?.principal_id ?? x?.id;
      G(S ? { kind: x.type ?? "user", id: S } : void 0);
    }
    function ce(C) {
      const x = C.detail;
      G(x?.thread_id ? { ref: ["component", x.thread_id] } : void 0);
    }
    const ae = j("");
    let L = "";
    we(() => t.modelValue, (C) => {
      const x = JSON.stringify(C ?? {}, null, 2);
      x !== L && (L = x, ae.value = x, u.value = "", l("validity", !0));
    }, { immediate: !0 });
    function ee(C) {
      ae.value = C;
      try {
        const x = JSON.parse(C);
        if (!x || typeof x != "object" || Array.isArray(x)) throw new Error("Enter a JSON object.");
        if (t.field.type === "rich_text" && !("type" in x && typeof x.type == "string")) throw new Error("The document needs a type.");
        L = JSON.stringify(x, null, 2), u.value = "", l("validity", !0), G(x);
      } catch (x) {
        u.value = x instanceof Error ? x.message : "Invalid JSON.", l("validity", !1);
      }
    }
    function z(C) {
      if (!C) {
        l("validity", !0), G(void 0);
        return;
      }
      const x = Number.isFinite(Number(C)) && (t.field.form !== "int" || Number.isSafeInteger(Number(C)));
      l("validity", x), x && G(t.field.form === "int" ? Number(C) : C);
    }
    const te = B(() => t.field.config?.format === "date");
    function be(C) {
      G(C ? te.value ? C : new Date(C).toISOString() : void 0);
    }
    const Te = B(() => {
      if (typeof t.modelValue != "string") return "";
      if (te.value) return t.modelValue.slice(0, 10);
      const C = new Date(t.modelValue);
      return Number.isNaN(C.getTime()) ? "" : new Date(C.getTime() - C.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    });
    function De(C) {
      G(C.detail?.ref);
    }
    function Ue(C) {
      G(C.detail?.value);
    }
    let Oe;
    we(y, () => {
      const C = w();
      if (clearTimeout(Oe), !y.value.trim()) {
        p.value = [];
        return;
      }
      Oe = setTimeout(async () => {
        try {
          const x = y.value.trim(), S = /^[A-Z][A-Z0-9]{1,9}-[0-9]+$/.test(x) ? [(await Et.item(t.boardId, { key: x })).item] : (await Et.query(t.boardId, { where: { field: "title", op: "contains", value: x }, limit: 8 })).items;
          C() && (p.value = S, u.value = "");
        } catch (x) {
          C() && (u.value = rt(x, "Could not search items."));
        }
      }, 200);
    });
    function ye(C) {
      G({ board: t.boardId, item: C.id }), y.value = "", p.value = [];
    }
    Sa(async () => {
      t.field.type === "principal" ? h.value = await Pt("wc-principal-picker") : t.field.config?.target === "component" && (h.value = await Pt("wc-component-picker"));
    });
    for (const [C, x] of [[() => t.editorTag, m], [() => t.linkTag, d]])
      we(C, async (S, $, N) => {
        let F = !0;
        if (N(() => {
          F = !1;
        }), x.value = !1, S) {
          const I = await Pt(S);
          F && (x.value = I);
        }
      }, { immediate: !0 });
    return Kl(() => {
      clearTimeout(Oe), w();
    }), (C, x) => {
      const S = Oo("FieldControl", !0);
      return i(), f("div", Jn, [
        s(co)(e.field) ? (i(), f("output", {
          key: 0,
          id: o.value,
          class: "work-read-value"
        }, U(s(Gt)(e.modelValue, e.field)), 9, Yn)) : r.value ? (i(), f("div", Xn, [
          n("div", Zn, [
            (i(!0), f(X, null, se(c.value, ($, N) => (i(), H(s(Xe), {
              key: T.value[N],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: W(() => [
                K(U(s(Gt)($, e.field)) + " ", 1),
                k(s(Q), {
                  type: "button",
                  class: "work-icon-button",
                  disabled: v.value,
                  "aria-label": "Remove value " + (N + 1),
                  onClick: (F) => ie(N),
                  severity: "secondary",
                  text: "",
                  size: "small"
                }, {
                  default: W(() => [
                    k(s(ve), {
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
          (i(!0), f(X, null, se(c.value, ($, N) => (i(), f("div", {
            key: T.value[N],
            class: "work-stack work-tight"
          }, [
            k(S, {
              "board-id": e.boardId,
              field: { ...e.field, cardinality: "one" },
              "model-value": $,
              "input-id": o.value + "-" + T.value[N],
              disabled: v.value,
              "editor-tag": e.editorTag,
              "link-tag": e.linkTag,
              "onUpdate:modelValue": (F) => le(N, F),
              onValidity: (F) => Z(T.value[N], F)
            }, null, 8, ["board-id", "field", "model-value", "input-id", "disabled", "editor-tag", "link-tag", "onUpdate:modelValue", "onValidity"])
          ]))), 128)),
          k(s(Q), {
            label: "Add value",
            severity: "secondary",
            size: "small",
            disabled: v.value,
            onClick: re,
            outlined: ""
          }, {
            icon: W(() => [
              k(s(ve), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag && m.value ? (i(), H(Va(e.editorTag), {
          key: 2,
          "board-id": e.boardId,
          value: JSON.stringify(e.modelValue ?? null),
          config: JSON.stringify(e.field.config ?? {}),
          readonly: v.value || void 0,
          onChange: Ue
        }, null, 40, ["board-id", "value", "config", "readonly"])) : e.linkTag && d.value ? (i(), H(Va(e.linkTag), {
          key: 3,
          "board-id": e.boardId,
          kind: e.field.config?.target ?? e.field.type,
          value: JSON.stringify(e.modelValue ?? null),
          readonly: v.value || void 0,
          onChange: De
        }, null, 40, ["board-id", "kind", "value", "readonly"])) : e.field.type === "option" ? (i(), H(s(me), {
          key: 4,
          placeholder: "Not set",
          inputId: o.value,
          "model-value": e.modelValue ?? "",
          disabled: v.value,
          "onUpdate:modelValue": x[0] || (x[0] = ($) => G($ || void 0)),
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
            "onUpdate:modelValue": x[1] || (x[1] = ($) => G($)),
            binary: ""
          }, null, 8, ["inputId", "model-value", "disabled"]),
          K(U(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : e.field.form === "int" ? (i(), H(s(xt), {
          key: 6,
          inputId: o.value,
          "model-value": g.value === "" ? null : Number(g.value),
          disabled: v.value,
          "onUpdate:modelValue": x[2] || (x[2] = ($) => z($ == null ? "" : String($))),
          useGrouping: !1
        }, null, 8, ["inputId", "model-value", "disabled"])) : e.field.form === "dec" ? (i(), H(s(Se), {
          key: 7,
          id: o.value,
          inputmode: "decimal",
          "model-value": g.value,
          disabled: v.value,
          "onUpdate:modelValue": x[3] || (x[3] = ($) => z($ ?? ""))
        }, null, 8, ["id", "model-value", "disabled"])) : e.field.form === "time" ? (i(), H(s(Se), {
          key: 8,
          id: o.value,
          type: te.value ? "date" : "datetime-local",
          value: Te.value,
          disabled: v.value,
          onInput: x[4] || (x[4] = ($) => be($.target.value))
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
          }, null, 40, es)) : (i(), f("span", ts, U(s(Gt)(e.modelValue, e.field)) + " · Person picker is unavailable.", 1))
        ], 8, _n)) : e.field.config?.target === "component" ? (i(), f("div", {
          key: 10,
          inert: v.value || void 0
        }, [
          h.value ? (i(), f("wc-component-picker", {
            key: 0,
            value: JSON.stringify({ thread_id: b.value }),
            onChange: ce
          }, null, 40, ls)) : (i(), f("span", os, "Component picker is unavailable."))
        ], 8, as)) : e.field.type === "item" ? (i(), f("div", is, [
          k(s(Xe), {
            class: "kx-tag-sm",
            severity: "secondary"
          }, {
            default: W(() => [
              K(U(s(Gt)(e.modelValue, e.field)), 1)
            ]),
            _: 1
          }),
          k(s(Se), {
            id: o.value,
            modelValue: y.value,
            "onUpdate:modelValue": x[5] || (x[5] = ($) => y.value = $),
            disabled: v.value,
            placeholder: "Search a title or enter an item key",
            "aria-label": "Search items"
          }, null, 8, ["id", "modelValue", "disabled"]),
          n("div", ns, [
            (i(!0), f(X, null, se(p.value, ($) => (i(), H(Yl, {
              key: $.id,
              class: "work-match-item",
              disabled: v.value,
              onActivate: (N) => ye($)
            }, {
              default: W(() => [
                n("code", ss, U($.key), 1),
                n("span", null, U(s(Gt)($.values.title)), 1)
              ]),
              _: 2
            }, 1032, ["disabled", "onActivate"]))), 128))
          ]),
          e.modelValue ? (i(), H(s(Q), {
            key: 0,
            label: "Clear reference",
            severity: "secondary",
            size: "small",
            disabled: v.value,
            onClick: x[6] || (x[6] = ($) => G(void 0)),
            outlined: ""
          }, {
            icon: W(() => [
              k(s(ve), {
                icon: "tabler:list-check",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])) : D("", !0)
        ])) : e.field.form === "record" || e.field.type === "rich_text" || e.field.form === "quantity" || e.field.form === "ref" ? (i(), H(s(sa), {
          key: 12,
          id: o.value,
          "model-value": ae.value,
          rows: "3",
          disabled: v.value,
          "aria-invalid": !!u.value,
          "onUpdate:modelValue": x[7] || (x[7] = ($) => ee($ ?? ""))
        }, null, 8, ["id", "model-value", "disabled", "aria-invalid"])) : e.field.code === "description" ? (i(), H(s(sa), {
          key: 13,
          id: o.value,
          "model-value": g.value,
          rows: "4",
          disabled: v.value,
          "onUpdate:modelValue": x[8] || (x[8] = ($) => G($))
        }, null, 8, ["id", "model-value", "disabled"])) : (i(), H(s(Se), {
          key: 14,
          id: o.value,
          "model-value": g.value,
          disabled: v.value,
          "onUpdate:modelValue": x[9] || (x[9] = ($) => G($))
        }, null, 8, ["id", "model-value", "disabled"])),
        u.value ? (i(), f("span", rs, U(u.value), 1)) : D("", !0)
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
}, va = /* @__PURE__ */ he({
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
    const t = e, l = a, o = B(() => "$actor" in nt(t.modelValue) ? "actor" : "$now" in nt(t.modelValue) ? "now" : "literal"), r = j(""), c = j("");
    we(() => t.modelValue, (v) => {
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
        K(U(e.label), 1),
        k(s(me), {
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
      o.value === "now" ? (i(), H(s(Se), {
        key: 0,
        "aria-label": e.label + " time offset",
        value: s(nt)(e.modelValue).$now,
        disabled: e.disabled,
        placeholder: "-P7D",
        onInput: h[1] || (h[1] = (d) => l("update:modelValue", { $now: d.target.value }))
      }, null, 8, ["aria-label", "value", "disabled"])) : o.value === "actor" ? (i(), f("span", cs, "The signed-in actor’s id")) : e.multiple ? (i(), f("div", vs, [
        n("label", fs, [
          h[5] || (h[5] = K("Values as JSON (operands may appear in the list)", -1)),
          k(s(sa), {
            class: "work-mono",
            "aria-label": e.label + " values",
            value: r.value,
            disabled: e.disabled,
            rows: "2",
            onInput: h[2] || (h[2] = (d) => b(d.target.value))
          }, null, 8, ["aria-label", "value", "disabled"])
        ]),
        c.value ? (i(), f("p", ms, U(c.value), 1)) : D("", !0)
      ])) : (i(), H(Go, {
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
}, Cs = { class: "work-row work-wrap" }, Ss = /* @__PURE__ */ he({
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
    const t = e, l = a, o = B(() => t.path ?? "where"), r = B(() => t.depth ?? 1), c = B(() => ["and", "or", "not", "history", "match", "rel", "children"].find((ae) => ae in t.modelValue) ?? "field"), g = B(() => Kn(t.schema)), b = B(() => g.value.find((ae) => ae.code === t.modelValue.field) ?? { code: "value", form: "text" }), v = B(() => nt(t.modelValue.history)), h = B(() => g.value.find((ae) => ae.code === v.value.field) ?? { code: "history", form: "text" }), d = B(() => Array.isArray(t.modelValue[c.value]) ? t.modelValue[c.value] : []), m = {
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
    }, y = () => ({ field: "category", op: "eq", value: "unstarted" }), p = j(/* @__PURE__ */ new Set());
    function w(ae, L) {
      L ? p.value.delete(ae) : p.value.add(ae), l("validity", p.value.size === 0);
    }
    we(c, () => {
      p.value.clear(), l("validity", !0);
    });
    function T(ae) {
      const L = /* @__PURE__ */ new Set();
      for (const ee of p.value) {
        const z = Number(ee);
        !Number.isNaN(z) && z !== ae && L.add(String(z > ae ? z - 1 : z));
      }
      p.value = L, l("validity", L.size === 0), A({ [c.value]: d.value.filter((ee, z) => z !== ae) });
    }
    function V(ae) {
      l("update:modelValue", ae);
    }
    function A(ae) {
      V({ ...t.modelValue, ...ae });
    }
    function O(ae) {
      V(ae === "field" ? y() : ae === "and" || ae === "or" ? { [ae]: [y()] } : ae === "not" ? { not: y() } : ae === "history" ? { history: { field: "state", changed: !0 } } : ae === "match" ? { match: "" } : ae === "children" ? { children: !0, q: "some", where: y() } : { rel: t.schema.compiled.relation_types?.[0]?.id ?? "", dir: "outward", q: "some", where: y() });
    }
    function G(ae, L) {
      A({ [c.value]: d.value.map((ee, z) => z === ae ? L : ee) });
    }
    function le(ae, L) {
      const ee = { ...v.value };
      L === void 0 ? (delete ee[ae], w(ae, !0)) : ee[ae] = L, A({ history: ee });
    }
    function Z(ae) {
      p.value.clear(), l("validity", !0);
      const L = { ...v.value };
      delete L.was, delete L.changed, delete L.from, delete L.to, L[ae] = ae === "changed" ? !0 : "", A({ history: L });
    }
    const ie = { code: "actor", form: "text" }, re = { code: "at", form: "time" }, de = B(() => Array.isArray(v.value.during) ? v.value.during : []);
    function ce(ae, L) {
      const ee = [...de.value];
      ee[ae] = L, le("during", ee);
    }
    return (ae, L) => {
      const ee = Oo("FilterNode", !0);
      return i(), f("fieldset", {
        class: "work-filter-node",
        disabled: e.disabled
      }, [
        n("legend", gs, U(o.value), 1),
        n("label", hs, [
          L[21] || (L[21] = K("Condition", -1)),
          k(s(me), {
            "aria-label": o.value + " condition",
            "model-value": c.value,
            "onUpdate:modelValue": L[0] || (L[0] = (z) => O(z)),
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            optionDisabled: "disabled",
            options: Object.entries(u).map(([z, te]) => ({ label: te, value: z, disabled: r.value >= 6 && ["and", "or", "not", "rel", "children"].includes(z) }))
          }, null, 8, ["aria-label", "model-value", "options"])
        ]),
        c.value === "and" || c.value === "or" ? (i(), f(X, { key: 0 }, [
          (i(!0), f(X, null, se(d.value, (z, te) => (i(), f("div", {
            key: te,
            class: "work-stack work-tight"
          }, [
            k(ee, {
              "board-id": e.boardId,
              schema: e.schema,
              "model-value": z,
              path: o.value + "." + c.value + "[" + te + "]",
              depth: r.value + 1,
              "onUpdate:modelValue": (be) => G(te, be),
              onValidity: (be) => w(String(te), be)
            }, null, 8, ["board-id", "schema", "model-value", "path", "depth", "onUpdate:modelValue", "onValidity"]),
            k(s(Q), {
              label: "Remove condition",
              size: "small",
              severity: "secondary",
              onClick: (be) => T(te),
              outlined: ""
            }, {
              icon: W(() => [
                k(s(ve), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["onClick"])
          ]))), 128)),
          k(s(Q), {
            label: "Add condition",
            size: "small",
            severity: "secondary",
            disabled: r.value >= 6,
            onClick: L[1] || (L[1] = (z) => A({ [c.value]: [...d.value, y()] })),
            outlined: ""
          }, {
            icon: W(() => [
              k(s(ve), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 64)) : c.value === "not" ? (i(), H(ee, {
          key: 1,
          "board-id": e.boardId,
          schema: e.schema,
          "model-value": s(nt)(e.modelValue.not),
          path: o.value + ".not",
          depth: r.value + 1,
          "onUpdate:modelValue": L[2] || (L[2] = (z) => A({ not: z })),
          onValidity: L[3] || (L[3] = (z) => w("nested", z))
        }, null, 8, ["board-id", "schema", "model-value", "path", "depth"])) : c.value === "field" ? (i(), f(X, { key: 2 }, [
          n("div", bs, [
            n("label", null, [
              L[22] || (L[22] = K("Field", -1)),
              k(s(me), {
                "aria-label": o.value + " field",
                "model-value": e.modelValue.field,
                "onUpdate:modelValue": L[4] || (L[4] = (z) => A({ field: z, op: "eq", value: void 0 })),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                optionDisabled: "disabled",
                options: [...(g.value ?? []).map((z) => ({ label: s(He)(z), value: z.code, disabled: !1 }))]
              }, null, 8, ["aria-label", "model-value", "options"])
            ]),
            n("label", null, [
              L[23] || (L[23] = K("Comparison", -1)),
              k(s(me), {
                "aria-label": o.value + " operator",
                "model-value": e.modelValue.op,
                "onUpdate:modelValue": L[5] || (L[5] = (z) => A({ op: z, value: z === "is_null" ? !0 : void 0 })),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: s(Hn)(b.value).map((z) => ({ value: z, label: m[z] }))
              }, null, 8, ["aria-label", "model-value", "options"])
            ])
          ]),
          k(va, {
            "board-id": e.boardId,
            field: e.modelValue.op === "is_null" ? { code: "null", form: "bool" } : b.value,
            "model-value": e.modelValue.value,
            multiple: ["in", "nin", "between"].includes(String(e.modelValue.op)),
            label: o.value + " value",
            "onUpdate:modelValue": L[6] || (L[6] = (z) => A({ value: z })),
            onValidity: L[7] || (L[7] = (z) => w("value", z))
          }, null, 8, ["board-id", "field", "model-value", "multiple", "label"])
        ], 64)) : c.value === "match" ? (i(), f("label", ys, [
          L[24] || (L[24] = K("Search", -1)),
          k(s(Se), {
            "aria-label": o.value + " search",
            value: e.modelValue.match,
            onInput: L[8] || (L[8] = (z) => A({ match: z.target.value }))
          }, null, 8, ["aria-label", "value"])
        ])) : c.value === "history" ? (i(), f(X, { key: 4 }, [
          n("div", ks, [
            n("label", null, [
              L[25] || (L[25] = K("Field", -1)),
              k(s(me), {
                "aria-label": o.value + " history field",
                "model-value": v.value.field,
                "onUpdate:modelValue": L[9] || (L[9] = (z) => le("field", z)),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                optionDisabled: "disabled",
                options: [...(g.value ?? []).map((z) => ({ label: s(He)(z), value: z.code, disabled: !1 }))]
              }, null, 8, ["aria-label", "model-value", "options"])
            ]),
            n("label", null, [
              L[26] || (L[26] = K("History", -1)),
              k(s(me), {
                "aria-label": o.value + " history mode",
                "model-value": v.value.changed ? "changed" : "was",
                "onUpdate:modelValue": L[10] || (L[10] = (z) => Z(z)),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                optionDisabled: "disabled",
                options: [{ label: "Changed", value: "changed", disabled: !1 }, { label: "Was", value: "was", disabled: !1 }]
              }, null, 8, ["aria-label", "model-value"])
            ])
          ]),
          v.value.changed ? (i(), f(X, { key: 0 }, se(["from", "to"], (z) => n("div", { key: z }, [
            n("label", ws, [
              k(s(Rt), {
                "model-value": z in v.value,
                "aria-label": "Constrain " + z,
                "onUpdate:modelValue": (te) => le(z, te ? "" : void 0),
                binary: ""
              }, null, 8, ["model-value", "aria-label", "onUpdate:modelValue"]),
              K(U(z), 1)
            ]),
            z in v.value ? (i(), H(va, {
              key: 0,
              "board-id": e.boardId,
              field: h.value,
              "model-value": v.value[z],
              label: o.value + " history " + z,
              "onUpdate:modelValue": (te) => le(z, te),
              onValidity: (te) => w(z, te)
            }, null, 8, ["board-id", "field", "model-value", "label", "onUpdate:modelValue", "onValidity"])) : D("", !0)
          ])), 64)) : (i(), H(va, {
            key: 1,
            "board-id": e.boardId,
            field: h.value,
            "model-value": v.value.was,
            label: o.value + " history was",
            "onUpdate:modelValue": L[11] || (L[11] = (z) => le("was", z)),
            onValidity: L[12] || (L[12] = (z) => w("was", z))
          }, null, 8, ["board-id", "field", "model-value", "label"])),
          n("label", $s, [
            k(s(Rt), {
              "model-value": "by" in v.value,
              "aria-label": "Constrain actor",
              "onUpdate:modelValue": L[13] || (L[13] = (z) => le("by", z ? { $actor: "id" } : void 0)),
              binary: ""
            }, null, 8, ["model-value"]),
            L[27] || (L[27] = K("By actor", -1))
          ]),
          "by" in v.value ? (i(), H(va, {
            key: 2,
            "board-id": e.boardId,
            field: ie,
            "model-value": v.value.by,
            label: o.value + " history by",
            "onUpdate:modelValue": L[14] || (L[14] = (z) => le("by", z))
          }, null, 8, ["board-id", "model-value", "label"])) : D("", !0),
          n("label", Vs, [
            k(s(Rt), {
              "model-value": "during" in v.value,
              "aria-label": "Constrain time window",
              "onUpdate:modelValue": L[15] || (L[15] = (z) => le("during", z ? [{ $now: "-P30D" }, { $now: "P0D" }] : void 0)),
              binary: ""
            }, null, 8, ["model-value"]),
            L[28] || (L[28] = K("During", -1))
          ]),
          "during" in v.value ? (i(), f("div", xs, [
            (i(), f(X, null, se(["start", "end"], (z, te) => k(va, {
              key: z,
              "board-id": e.boardId,
              field: re,
              "model-value": de.value[te],
              label: o.value + " during " + z,
              "onUpdate:modelValue": (be) => ce(te, be)
            }, null, 8, ["board-id", "model-value", "label", "onUpdate:modelValue"])), 64))
          ])) : D("", !0)
        ], 64)) : (i(), f(X, { key: 5 }, [
          n("div", Cs, [
            c.value === "rel" ? (i(), f(X, { key: 0 }, [
              n("label", null, [
                L[29] || (L[29] = K("Relation", -1)),
                k(s(me), {
                  "model-value": e.modelValue.rel,
                  "onUpdate:modelValue": L[16] || (L[16] = (z) => A({ rel: z })),
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  optionDisabled: "disabled",
                  options: [...(e.schema.compiled.relation_types ?? []).map((z) => ({ label: z.outward ?? z.id, value: z.id, disabled: !1 }))]
                }, null, 8, ["model-value", "options"])
              ]),
              n("label", null, [
                L[30] || (L[30] = K("Direction", -1)),
                k(s(me), {
                  "model-value": e.modelValue.dir,
                  "onUpdate:modelValue": L[17] || (L[17] = (z) => A({ dir: z })),
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  optionDisabled: "disabled",
                  options: [{ label: "Outward", value: "outward", disabled: !1 }, { label: "Inward", value: "inward", disabled: !1 }]
                }, null, 8, ["model-value"])
              ])
            ], 64)) : D("", !0),
            n("label", null, [
              L[31] || (L[31] = K("Quantifier", -1)),
              k(s(me), {
                "model-value": e.modelValue.q,
                "onUpdate:modelValue": L[18] || (L[18] = (z) => A({ q: z })),
                appendTo: "self",
                options: ["some", "every", "none"]
              }, null, 8, ["model-value"])
            ])
          ]),
          k(ee, {
            "board-id": e.boardId,
            schema: e.schema,
            "model-value": s(nt)(e.modelValue.where),
            path: o.value + ".where",
            depth: r.value + 1,
            "onUpdate:modelValue": L[19] || (L[19] = (z) => A({ where: z })),
            onValidity: L[20] || (L[20] = (z) => w("nested", z))
          }, null, 8, ["board-id", "schema", "model-value", "path", "depth"])
        ], 64))
      ], 8, ps);
    };
  }
}), Ts = { class: "work-stack work-tight" }, Is = { class: "work-row work-small" }, Xl = /* @__PURE__ */ he({
  __name: "ConditionEditor",
  props: {
    modelValue: {},
    draft: {},
    boardId: {},
    label: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(() => ({ declaration: t.draft, compiled: t.draft, generation: 0, as_of: 0, key_prefix: "" })), r = /* @__PURE__ */ new Set();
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
        K(U(e.label), 1)
      ]),
      e.modelValue != null ? (i(), H(Ss, {
        key: 0,
        schema: o.value,
        "board-id": e.boardId ?? "",
        "model-value": s(nt)(e.modelValue),
        path: e.label,
        "onUpdate:modelValue": v[0] || (v[0] = (h) => l("update:modelValue", h)),
        onValidity: v[1] || (v[1] = (h) => c("structured", h))
      }, null, 8, ["schema", "board-id", "model-value", "path"])) : D("", !0),
      e.modelValue != null ? (i(), H(Mt, {
        key: 1,
        label: e.label + " predicate",
        "model-value": e.modelValue,
        hint: "Use any predicate accepted by Work, including installed or deeply nested forms.",
        "onUpdate:modelValue": v[2] || (v[2] = (h) => l("update:modelValue", h)),
        onValidity: v[3] || (v[3] = (h) => c("raw", h))
      }, null, 8, ["label", "model-value"])) : D("", !0)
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
}, Zl = /* @__PURE__ */ he({
  __name: "PrincipalsPicker",
  props: {
    modelValue: {},
    label: {},
    kinds: {},
    boardId: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = j(!1), r = j(0), c = B(() => t.modelValue ?? []), { principalLabel: g, rememberPrincipal: b, nameError: v } = No(() => t.boardId ?? "", () => c.value);
    Sa(async () => {
      o.value = await Pt("wc-principal-picker");
    });
    function h(d) {
      const m = d.detail, u = m?.principal_id ?? m?.id;
      if (!u) return;
      const y = { kind: m.type ?? "user", id: u };
      m.label && b(y, m.label), c.value.some((p) => p.id === u && p.kind === y.kind) || l("update:modelValue", [...c.value, y]), r.value++;
    }
    return (d, m) => (i(), f(X, null, [
      s(v) ? (i(), f("p", Ds, U(s(v)), 1)) : D("", !0),
      n("section", {
        class: "work-stack work-tight work-principals-picker",
        "aria-label": e.label
      }, [
        n("h4", As, U(e.label), 1),
        c.value.length ? (i(), f("div", Es, [
          (i(!0), f(X, null, se(c.value, (u, y) => (i(), H(s(Xe), {
            key: u.kind + u.id,
            severity: "secondary",
            class: "kx-tag-sm"
          }, {
            default: W(() => [
              K(U(s(g)(u)), 1),
              k(s(Q), {
                text: "",
                severity: "secondary",
                size: "small",
                "aria-label": "Remove " + s(g)(u),
                onClick: (p) => l("update:modelValue", c.value.filter((w, T) => T !== y))
              }, {
                default: W(() => [
                  k(s(ve), { icon: "tabler:x" })
                ]),
                _: 1
              }, 8, ["aria-label", "onClick"])
            ]),
            _: 2
          }, 1024))), 128))
        ])) : D("", !0),
        o.value ? (i(), f("wc-principal-picker", {
          key: r.value,
          kinds: e.kinds ?? "user,group",
          onConfigChanged: h
        }, null, 40, Os)) : (i(), f("p", Rs, "People and group picker is unavailable."))
      ], 8, Us)
    ], 64));
  }
}), Ps = { class: "work-stack work-tight" }, El = /* @__PURE__ */ he({
  __name: "HoldersPicker",
  props: {
    modelValue: {},
    label: {},
    boardId: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(() => (t.modelValue ?? []).flatMap((c) => "user" in c ? [{ kind: "user", id: c.user }] : "group" in c ? [{ kind: "group", id: c.group }] : []));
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
}, pt = /* @__PURE__ */ he({
  __name: "ChipPicker",
  props: {
    label: {},
    options: {},
    modelValue: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = j(""), r = B(() => t.options.map((b) => typeof b == "string" ? { value: b } : b)), c = B(() => r.value.filter((b) => (b.label ?? Ee(b.value)).toLocaleLowerCase().includes(o.value.toLocaleLowerCase())));
    function g(b) {
      if (t.disabled) return;
      const v = t.modelValue ?? [];
      l("update:modelValue", v.includes(b) ? v.filter((h) => h !== b) : [...v, b]);
    }
    return (b, v) => (i(), f("fieldset", {
      class: "work-chip-picker",
      disabled: e.disabled
    }, [
      n("legend", null, U(e.label), 1),
      e.options.length > 10 ? (i(), H(s(Se), {
        key: 0,
        modelValue: o.value,
        "onUpdate:modelValue": v[0] || (v[0] = (h) => o.value = h),
        type: "search",
        "aria-label": "Find " + e.label.toLowerCase(),
        placeholder: "Find a choice…"
      }, null, 8, ["modelValue", "aria-label"])) : D("", !0),
      n("div", Ms, [
        k(s(Jl), {
          "model-value": e.modelValue ?? [],
          options: c.value.map((h) => ({ value: h.value, label: h.label ?? s(Ee)(h.value) })),
          optionLabel: "label",
          optionValue: "value",
          multiple: "",
          disabled: e.disabled,
          "aria-label": e.label,
          "onUpdate:modelValue": v[1] || (v[1] = (h) => l("update:modelValue", h ?? []))
        }, null, 8, ["model-value", "options", "disabled", "aria-label"]),
        (i(!0), f(X, null, se(e.modelValue?.filter((h) => !r.value.some((d) => d.value === h)) ?? [], (h) => (i(), H(s(Q), {
          severity: "secondary",
          text: "",
          size: "small",
          key: h,
          type: "button",
          class: "work-choice work-unavailable",
          "aria-label": "Remove unavailable " + h,
          onClick: (d) => g(h)
        }, {
          default: W(() => [
            K(U(s(Ee)(h)) + " · unavailable ×", 1)
          ]),
          _: 2
        }, 1032, ["aria-label", "onClick"]))), 128))
      ]),
      e.options.length ? D("", !0) : (i(), f("span", Fs, "No choices declared."))
    ], 8, Ns));
  }
}), Ls = ["onKeydown"], Bs = { class: "work-stack work-tight" }, zs = { class: "work-row work-wrap" }, js = ["id"], Ca = /* @__PURE__ */ he({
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
    const t = e, l = a, o = j(), r = j(!1), c = j(""), g = gt(), b = B(() => c.value.trim()), v = B(() => b.value ? t.validate?.(b.value) : void 0);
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
    return we(() => t.openOnEntry, (y, p) => {
      y ? h() : p && r.value && d();
    }, { immediate: !0 }), (y, p) => (i(), f("div", {
      ref_key: "row",
      ref: o,
      class: "work-add-definition"
    }, [
      r.value ? (i(), f("div", {
        key: 1,
        class: "work-add-editor",
        onKeydown: qe(Pe(u, ["stop", "prevent"]), ["esc"])
      }, [
        n("label", Bs, [
          K(U(e.label) + " ", 1),
          k(s(Se), {
            modelValue: c.value,
            "onUpdate:modelValue": p[0] || (p[0] = (w) => c.value = w),
            "aria-label": e.label,
            maxlength: e.maxlength,
            invalid: !!v.value,
            "aria-describedby": v.value ? s(g) : void 0,
            onKeydown: qe(Pe(m, ["stop", "prevent"]), ["enter"])
          }, null, 8, ["modelValue", "aria-label", "maxlength", "invalid", "aria-describedby", "onKeydown"])
        ]),
        ze(y.$slots, "default"),
        n("div", zs, [
          k(s(Q), {
            type: "button",
            label: e.action,
            size: e.regular ? void 0 : "small",
            disabled: !b.value || !!v.value,
            onClick: m
          }, null, 8, ["label", "size", "disabled"]),
          k(s(Q), {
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
        }, U(v.value), 9, js)) : D("", !0)
      ], 40, Ls)) : (i(), H(s(Q), {
        key: 0,
        type: "button",
        label: e.action,
        "aria-expanded": "false",
        severity: "secondary",
        outlined: "",
        size: e.regular ? void 0 : "small",
        onClick: h
      }, {
        icon: W(() => [
          k(s(ve), {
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
function Ie(e, a, t) {
  e.addEventListener(a, t, !Tt && Ho);
}
function Ce(e, a, t) {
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
function pe(e, a, t) {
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
      var l = pe(e, "transform");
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
function We(e, a, t, l, o) {
  if (!(!e.getBoundingClientRect && e !== window)) {
    var r, c, g, b, v, h, d;
    if (e !== window && e.parentNode && e !== yt() ? (r = e.getBoundingClientRect(), c = r.top, g = r.left, b = r.bottom, v = r.right, h = r.height, d = r.width) : (c = 0, g = 0, b = window.innerHeight, v = window.innerWidth, h = window.innerHeight, d = window.innerWidth), (a || t) && e !== window && (o = o || e.parentNode, !Tt))
      do
        if (o && o.getBoundingClientRect && (pe(o, "transform") !== "none" || t && pe(o, "position") !== "static")) {
          var m = o.getBoundingClientRect();
          c -= m.top + parseInt(pe(o, "border-top-width")), g -= m.left + parseInt(pe(o, "border-left-width")), b = c + r.height, v = g + r.width;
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
  for (var l = Ot(e, !0), o = We(e)[a]; l; ) {
    var r = We(l)[t], c = void 0;
    if (c = o >= r, !c) return l;
    if (l === yt()) break;
    l = Ot(l, !1);
  }
  return !1;
}
function ra(e, a, t, l) {
  for (var o = 0, r = 0, c = e.children; r < c.length; ) {
    if (c[r].style.display !== "none" && c[r] !== ge.ghost && (l || c[r] !== ge.dragged) && ft(c[r], t.draggable, e, !1)) {
      if (o === a)
        return c[r];
      o++;
    }
    r++;
  }
  return null;
}
function _l(e, a) {
  for (var t = e.lastElementChild; t && (t === ge.ghost || pe(t, "display") === "none" || a && !Xa(t, a)); )
    t = t.previousElementSibling;
  return t || null;
}
function st(e, a) {
  var t = 0;
  if (!e || !e.parentNode)
    return -1;
  for (; e = e.previousElementSibling; )
    e.nodeName.toUpperCase() !== "TEMPLATE" && e !== ge.clone && (!a || Xa(e, a)) && t++;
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
      var o = pe(t);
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
      var v = We(o);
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
          if (!(pe(o, "display") === "none" || o === ge.ghost)) {
            e.push({
              target: o,
              rect: We(o)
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
        var b = 0, v = g.target, h = v.fromRect, d = We(v), m = v.prevFromRect, u = v.prevToRect, y = g.rect, p = na(v, !0);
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
        pe(l, "transition", ""), pe(l, "transform", "");
        var g = na(this.el), b = g && g.a, v = g && g.d, h = (o.left - r.left) / (b || 1), d = (o.top - r.top) / (v || 1);
        l.animatingX = !!h, l.animatingY = !!d, pe(l, "transform", "translate3d(" + h + "px," + d + "px,0)"), this.forRepaintDummy = _s(l), pe(l, "transition", "transform " + c + "ms" + (this.options.easing ? " " + this.options.easing : "")), pe(l, "transform", "translate3d(0,0,0)"), typeof l.animated == "number" && clearTimeout(l.animated), l.animated = setTimeout(function() {
          pe(l, "transition", ""), pe(l, "transform", ""), l.animated = !1, l.animatingX = !1, l.animatingY = !1;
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
    var p, w = a.options, T = "on" + l.charAt(0).toUpperCase() + l.substr(1);
    window.CustomEvent && !Tt && !Ia ? p = new CustomEvent(l, {
      bubbles: !0,
      cancelable: !0
    }) : (p = document.createEvent("Event"), p.initEvent(l, !0, !0)), p.to = c || t, p.from = g || t, p.item = o || t, p.clone = r, p.oldIndex = b, p.newIndex = v, p.oldDraggableIndex = h, p.newDraggableIndex = d, p.originalEvent = m, p.pullMode = u ? u.lastPutMode : void 0;
    var V = kt(kt({}, y), Da.getEventProperties(l, a));
    for (var A in V)
      p[A] = V[A];
    t && t.dispatchEvent(p), w[T] && w[T].call(a, p);
  }
}
var ar = ["evt"], tt = function(a, t) {
  var l = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, o = l.evt, r = Ws(l, ar);
  Da.pluginEvent.bind(ge)(a, t, kt({
    dragEl: oe,
    parentEl: Be,
    ghostEl: ke,
    rootEl: Ne,
    nextEl: Kt,
    lastDownEl: za,
    cloneEl: Le,
    cloneHidden: At,
    dragStarted: fa,
    putSortable: Ye,
    activeSortable: ge.active,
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
    cloneEl: Le,
    targetEl: oe,
    rootEl: Ne,
    oldIndex: oa,
    oldDraggableIndex: ka,
    newIndex: it,
    newDraggableIndex: Ut
  }, e));
}
var oe, Be, ke, Ne, Kt, za, Le, At, oa, it, ka, Ut, Na, Ye, ea = !1, Za = !1, Qa = [], qt, ct, bl, yl, wo, $o, fa, _t, wa, $a = !1, Ma = !1, ja, _e, kl = [], Rl = !1, _a = [], ol = typeof document < "u", Fa = Ql, Vo = Ia || Tt ? "cssFloat" : "float", lr = ol && !Ko && !Ql && "draggable" in document.createElement("div"), ei = (function() {
  if (ol) {
    if (Tt)
      return !1;
    var e = document.createElement("x");
    return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
  }
})(), ti = function(a, t) {
  var l = pe(a), o = parseInt(l.width) - parseInt(l.paddingLeft) - parseInt(l.paddingRight) - parseInt(l.borderLeftWidth) - parseInt(l.borderRightWidth), r = ra(a, 0, t), c = ra(a, 1, t), g = r && pe(r), b = c && pe(c), v = g && parseInt(g.marginLeft) + parseInt(g.marginRight) + We(r).width, h = b && parseInt(b.marginLeft) + parseInt(b.marginRight) + We(c).width;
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
      var c = We(o), g = a >= c.left - r && a <= c.right + r, b = t >= c.top - r && t <= c.bottom + r;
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
  !ei && ke && pe(ke, "display", "none");
}, oi = function() {
  !ei && ke && pe(ke, "display", "");
};
ol && !Ko && document.addEventListener("click", function(e) {
  if (Za)
    return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), Za = !1, !1;
}, !0);
var Wt = function(a) {
  if (oe) {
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
  oe && oe.parentNode[at]._isOutsideThisEl(a.target);
};
function ge(e, a) {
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
    supportPointer: ge.supportPointer !== !1 && "PointerEvent" in window && (!ba || Ql),
    emptyInsertThreshold: 5
  };
  Da.initializePlugins(this, e, t);
  for (var l in t)
    !(l in a) && (a[l] = t[l]);
  ai(a);
  for (var o in this)
    o.charAt(0) === "_" && typeof this[o] == "function" && (this[o] = this[o].bind(this));
  this.nativeDraggable = a.forceFallback ? !1 : lr, this.nativeDraggable && (this.options.touchStartThreshold = 1), a.supportPointer ? Ie(e, "pointerdown", this._onTapStart) : (Ie(e, "mousedown", this._onTapStart), Ie(e, "touchstart", this._onTapStart)), this.nativeDraggable && (Ie(e, "dragover", this), Ie(e, "dragenter", this)), Qa.push(this.el), a.store && a.store.get && this.sort(a.store.get(this) || []), St(this, Qs());
}
ge.prototype = /** @lends Sortable.prototype */
{
  constructor: ge,
  _isOutsideThisEl: function(a) {
    !this.el.contains(a) && a !== this.el && (_t = null);
  },
  _getDirection: function(a, t) {
    return typeof this.options.direction == "function" ? this.options.direction.call(this, a, t, oe) : this.options.direction;
  },
  _onTapStart: function(a) {
    if (a.cancelable) {
      var t = this, l = this.el, o = this.options, r = o.preventOnFilter, c = a.type, g = a.touches && a.touches[0] || a.pointerType && a.pointerType === "touch" && a, b = (g || a).target, v = a.target.shadowRoot && (a.path && a.path[0] || a.composedPath && a.composedPath()[0]) || b, h = o.filter;
      if (mr(l), !oe && !(/mousedown|pointerdown/.test(c) && a.button !== 0 || o.disabled) && !v.isContentEditable && !(!this.nativeDraggable && ba && b && b.tagName.toUpperCase() === "SELECT") && (b = ft(b, o.draggable, l, !1), !(b && b.animated) && za !== b)) {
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
    if (l && !oe && l.parentNode === r) {
      var v = We(l);
      if (Ne = r, oe = l, Be = oe.parentNode, Kt = oe.nextSibling, za = l, Na = c.group, ge.dragged = oe, qt = {
        target: oe,
        clientX: (t || a).clientX,
        clientY: (t || a).clientY
      }, wo = qt.clientX - v.left, $o = qt.clientY - v.top, this._lastX = (t || a).clientX, this._lastY = (t || a).clientY, oe.style["will-change"] = "all", b = function() {
        if (tt("delayEnded", o, {
          evt: a
        }), ge.eventCanceled) {
          o._onDrop();
          return;
        }
        o._disableDelayedDragEvents(), !ho && o.nativeDraggable && (oe.draggable = !0), o._triggerDragStart(a, t), et({
          sortable: o,
          name: "choose",
          originalEvent: a
        }), ot(oe, c.chosenClass, !0);
      }, c.ignore.split(",").forEach(function(h) {
        Yo(oe, h.trim(), wl);
      }), Ie(g, "dragover", Wt), Ie(g, "mousemove", Wt), Ie(g, "touchmove", Wt), c.supportPointer ? (Ie(g, "pointerup", o._onDrop), !this.nativeDraggable && Ie(g, "pointercancel", o._onDrop)) : (Ie(g, "mouseup", o._onDrop), Ie(g, "touchend", o._onDrop), Ie(g, "touchcancel", o._onDrop)), ho && this.nativeDraggable && (this.options.touchStartThreshold = 4, oe.draggable = !0), tt("delayStart", this, {
        evt: a
      }), c.delay && (!c.delayOnTouchOnly || t) && (!this.nativeDraggable || !(Ia || Tt))) {
        if (ge.eventCanceled) {
          this._onDrop();
          return;
        }
        c.supportPointer ? (Ie(g, "pointerup", o._disableDelayedDrag), Ie(g, "pointercancel", o._disableDelayedDrag)) : (Ie(g, "mouseup", o._disableDelayedDrag), Ie(g, "touchend", o._disableDelayedDrag), Ie(g, "touchcancel", o._disableDelayedDrag)), Ie(g, "mousemove", o._delayedDragTouchMoveHandler), Ie(g, "touchmove", o._delayedDragTouchMoveHandler), c.supportPointer && Ie(g, "pointermove", o._delayedDragTouchMoveHandler), o._dragStartTimer = setTimeout(b, c.delay);
      } else
        b();
    }
  },
  _delayedDragTouchMoveHandler: function(a) {
    var t = a.touches ? a.touches[0] : a;
    Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
  },
  _disableDelayedDrag: function() {
    oe && wl(oe), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function() {
    var a = this.el.ownerDocument;
    Ce(a, "mouseup", this._disableDelayedDrag), Ce(a, "touchend", this._disableDelayedDrag), Ce(a, "touchcancel", this._disableDelayedDrag), Ce(a, "pointerup", this._disableDelayedDrag), Ce(a, "pointercancel", this._disableDelayedDrag), Ce(a, "mousemove", this._delayedDragTouchMoveHandler), Ce(a, "touchmove", this._delayedDragTouchMoveHandler), Ce(a, "pointermove", this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function(a, t) {
    t = t || a.pointerType == "touch" && a, !this.nativeDraggable || t ? this.options.supportPointer ? Ie(document, "pointermove", this._onTouchMove) : t ? Ie(document, "touchmove", this._onTouchMove) : Ie(document, "mousemove", this._onTouchMove) : (Ie(oe, "dragend", this), Ie(Ne, "dragstart", this._onDragStart));
    try {
      document.selection ? qa(function() {
        document.selection.empty();
      }) : window.getSelection().removeAllRanges();
    } catch {
    }
  },
  _dragStarted: function(a, t) {
    if (ea = !1, Ne && oe) {
      tt("dragStarted", this, {
        evt: t
      }), this.nativeDraggable && Ie(document, "dragover", nr);
      var l = this.options;
      !a && ot(oe, l.dragClass, !1), ot(oe, l.ghostClass, !0), ge.active = this, a && this._appendGhost(), et({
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
      if (oe.parentNode[at]._isOutsideThisEl(a), t)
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
      var t = this.options, l = t.fallbackTolerance, o = t.fallbackOffset, r = a.touches ? a.touches[0] : a, c = ke && na(ke, !0), g = ke && c && c.a, b = ke && c && c.d, v = Fa && _e && ko(_e), h = (r.clientX - qt.clientX + o.x) / (g || 1) + (v ? v[0] - kl[0] : 0) / (g || 1), d = (r.clientY - qt.clientY + o.y) / (b || 1) + (v ? v[1] - kl[1] : 0) / (b || 1);
      if (!ge.active && !ea) {
        if (l && Math.max(Math.abs(r.clientX - this._lastX), Math.abs(r.clientY - this._lastY)) < l)
          return;
        this._onDragStart(a, !0);
      }
      if (ke) {
        c ? (c.e += h - (bl || 0), c.f += d - (yl || 0)) : c = {
          a: 1,
          b: 0,
          c: 0,
          d: 1,
          e: h,
          f: d
        };
        var m = "matrix(".concat(c.a, ",").concat(c.b, ",").concat(c.c, ",").concat(c.d, ",").concat(c.e, ",").concat(c.f, ")");
        pe(ke, "webkitTransform", m), pe(ke, "mozTransform", m), pe(ke, "msTransform", m), pe(ke, "transform", m), bl = h, yl = d, ct = r;
      }
      a.cancelable && a.preventDefault();
    }
  },
  _appendGhost: function() {
    if (!ke) {
      var a = this.options.fallbackOnBody ? document.body : Ne, t = We(oe, !0, Fa, !0, a), l = this.options;
      if (Fa) {
        for (_e = a; pe(_e, "position") === "static" && pe(_e, "transform") === "none" && _e !== document; )
          _e = _e.parentNode;
        _e !== document.body && _e !== document.documentElement ? (_e === document && (_e = yt()), t.top += _e.scrollTop, t.left += _e.scrollLeft) : _e = yt(), kl = ko(_e);
      }
      ke = oe.cloneNode(!0), ot(ke, l.ghostClass, !1), ot(ke, l.fallbackClass, !0), ot(ke, l.dragClass, !0), pe(ke, "transition", ""), pe(ke, "transform", ""), pe(ke, "box-sizing", "border-box"), pe(ke, "margin", 0), pe(ke, "top", t.top), pe(ke, "left", t.left), pe(ke, "width", t.width), pe(ke, "height", t.height), pe(ke, "opacity", "0.8"), pe(ke, "position", Fa ? "absolute" : "fixed"), pe(ke, "zIndex", "100000"), pe(ke, "pointerEvents", "none"), ge.ghost = ke, a.appendChild(ke), pe(ke, "transform-origin", wo / parseInt(ke.style.width) * 100 + "% " + $o / parseInt(ke.style.height) * 100 + "%");
    }
  },
  _onDragStart: function(a, t) {
    var l = this, o = a.dataTransfer, r = l.options;
    if (tt("dragStart", this, {
      evt: a
    }), ge.eventCanceled) {
      this._onDrop();
      return;
    }
    tt("setupClone", this), ge.eventCanceled || (Le = Qo(oe), Le.removeAttribute("id"), Le.draggable = !1, Le.style["will-change"] = "", this._hideClone(), ot(Le, this.options.chosenClass, !1), ge.clone = Le), l.cloneId = qa(function() {
      tt("clone", l), !ge.eventCanceled && (l.options.removeCloneOnHide || Ne.insertBefore(Le, oe), l._hideClone(), et({
        sortable: l,
        name: "clone"
      }));
    }), !t && ot(oe, r.dragClass, !0), t ? (Za = !0, l._loopId = setInterval(l._emulateDragOver, 50)) : (Ce(document, "mouseup", l._onDrop), Ce(document, "touchend", l._onDrop), Ce(document, "touchcancel", l._onDrop), o && (o.effectAllowed = "move", r.setData && r.setData.call(l, o, oe)), Ie(document, "drop", l), pe(oe, "transform", "translateZ(0)")), ea = !0, l._dragStartId = qa(l._dragStarted.bind(l, t, a)), Ie(document, "selectstart", l), fa = !0, window.getSelection().removeAllRanges(), ba && pe(document.body, "user-select", "none");
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function(a) {
    var t = this.el, l = a.target, o, r, c, g = this.options, b = g.group, v = ge.active, h = Na === b, d = g.sort, m = Ye || v, u, y = this, p = !1;
    if (Rl) return;
    function w(Te, De) {
      tt(Te, y, kt({
        evt: a,
        isOwner: h,
        axis: u ? "vertical" : "horizontal",
        revert: c,
        dragRect: o,
        targetRect: r,
        canSort: d,
        fromSortable: m,
        target: l,
        completed: V,
        onMove: function(Oe, ye) {
          return La(Ne, t, oe, o, Oe, We(Oe), a, ye);
        },
        changed: A
      }, De));
    }
    function T() {
      w("dragOverAnimationCapture"), y.captureAnimationState(), y !== m && m.captureAnimationState();
    }
    function V(Te) {
      return w("dragOverCompleted", {
        insertion: Te
      }), Te && (h ? v._hideClone() : v._showClone(y), y !== m && (ot(oe, Ye ? Ye.options.ghostClass : v.options.ghostClass, !1), ot(oe, g.ghostClass, !0)), Ye !== y && y !== ge.active ? Ye = y : y === ge.active && Ye && (Ye = null), m === y && (y._ignoreWhileAnimating = l), y.animateAll(function() {
        w("dragOverAnimationComplete"), y._ignoreWhileAnimating = null;
      }), y !== m && (m.animateAll(), m._ignoreWhileAnimating = null)), (l === oe && !oe.animated || l === t && !l.animated) && (_t = null), !g.dragoverBubble && !a.rootEl && l !== document && (oe.parentNode[at]._isOutsideThisEl(a.target), !Te && Wt(a)), !g.dragoverBubble && a.stopPropagation && a.stopPropagation(), p = !0;
    }
    function A() {
      it = st(oe), Ut = st(oe, g.draggable), et({
        sortable: y,
        name: "change",
        toEl: t,
        newIndex: it,
        newDraggableIndex: Ut,
        originalEvent: a
      });
    }
    if (a.preventDefault !== void 0 && a.cancelable && a.preventDefault(), l = ft(l, g.draggable, t, !0), w("dragOver"), ge.eventCanceled) return p;
    if (oe.contains(a.target) || l.animated && l.animatingX && l.animatingY || y._ignoreWhileAnimating === l)
      return V(!1);
    if (Za = !1, v && !g.disabled && (h ? d || (c = Be !== Ne) : Ye === this || (this.lastPutMode = Na.checkPull(this, v, oe, a)) && b.checkPut(this, v, oe, a))) {
      if (u = this._getDirection(a, l) === "vertical", o = We(oe), w("dragOverValid"), ge.eventCanceled) return p;
      if (c)
        return Be = Ne, T(), this._hideClone(), w("revert"), ge.eventCanceled || (Kt ? Ne.insertBefore(oe, Kt) : Ne.appendChild(oe)), V(!0);
      var O = _l(t, g.draggable);
      if (!O || ur(a, u, this) && !O.animated) {
        if (O === oe)
          return V(!1);
        if (O && t === a.target && (l = O), l && (r = We(l)), La(Ne, t, oe, o, l, r, a, !!l) !== !1)
          return T(), O && O.nextSibling ? t.insertBefore(oe, O.nextSibling) : t.appendChild(oe), Be = t, A(), V(!0);
      } else if (O && dr(a, u, this)) {
        var G = ra(t, 0, g, !0);
        if (G === oe)
          return V(!1);
        if (l = G, r = We(l), La(Ne, t, oe, o, l, r, a, !1) !== !1)
          return T(), t.insertBefore(oe, G), Be = t, A(), V(!0);
      } else if (l.parentNode === t) {
        r = We(l);
        var le = 0, Z, ie = oe.parentNode !== t, re = !or(oe.animated && oe.toRect || o, l.animated && l.toRect || r, u), de = u ? "top" : "left", ce = yo(l, "top", "top") || yo(oe, "top", "top"), ae = ce ? ce.scrollTop : void 0;
        _t !== l && (Z = r[de], $a = !1, Ma = !re && g.invertSwap || ie), le = cr(a, l, r, u, re ? 1 : g.swapThreshold, g.invertedSwapThreshold == null ? g.swapThreshold : g.invertedSwapThreshold, Ma, _t === l);
        var L;
        if (le !== 0) {
          var ee = st(oe);
          do
            ee -= le, L = Be.children[ee];
          while (L && (pe(L, "display") === "none" || L === ke));
        }
        if (le === 0 || L === l)
          return V(!1);
        _t = l, wa = le;
        var z = l.nextElementSibling, te = !1;
        te = le === 1;
        var be = La(Ne, t, oe, o, l, r, a, te);
        if (be !== !1)
          return (be === 1 || be === -1) && (te = be === 1), Rl = !0, setTimeout(rr, 30), T(), te && !z ? t.appendChild(oe) : l.parentNode.insertBefore(oe, te ? z : l), ce && Zo(ce, 0, ae - ce.scrollTop), Be = oe.parentNode, Z !== void 0 && !Ma && (ja = Math.abs(Z - We(l)[de])), A(), V(!0);
      }
      if (t.contains(oe))
        return V(!1);
    }
    return !1;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function() {
    Ce(document, "mousemove", this._onTouchMove), Ce(document, "touchmove", this._onTouchMove), Ce(document, "pointermove", this._onTouchMove), Ce(document, "dragover", Wt), Ce(document, "mousemove", Wt), Ce(document, "touchmove", Wt);
  },
  _offUpEvents: function() {
    var a = this.el.ownerDocument;
    Ce(a, "mouseup", this._onDrop), Ce(a, "touchend", this._onDrop), Ce(a, "pointerup", this._onDrop), Ce(a, "pointercancel", this._onDrop), Ce(a, "touchcancel", this._onDrop), Ce(document, "selectstart", this);
  },
  _onDrop: function(a) {
    var t = this.el, l = this.options;
    if (it = st(oe), Ut = st(oe, l.draggable), tt("drop", this, {
      evt: a
    }), Be = oe && oe.parentNode, it = st(oe), Ut = st(oe, l.draggable), ge.eventCanceled) {
      this._nulling();
      return;
    }
    ea = !1, Ma = !1, $a = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), Pl(this.cloneId), Pl(this._dragStartId), this.nativeDraggable && (Ce(document, "drop", this), Ce(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), ba && pe(document.body, "user-select", ""), pe(oe, "transform", ""), a && (fa && (a.cancelable && a.preventDefault(), !l.dropBubble && a.stopPropagation()), ke && ke.parentNode && ke.parentNode.removeChild(ke), (Ne === Be || Ye && Ye.lastPutMode !== "clone") && Le && Le.parentNode && Le.parentNode.removeChild(Le), oe && (this.nativeDraggable && Ce(oe, "dragend", this), wl(oe), oe.style["will-change"] = "", fa && !ea && ot(oe, Ye ? Ye.options.ghostClass : this.options.ghostClass, !1), ot(oe, this.options.chosenClass, !1), et({
      sortable: this,
      name: "unchoose",
      toEl: Be,
      newIndex: null,
      newDraggableIndex: null,
      originalEvent: a
    }), Ne !== Be ? (it >= 0 && (et({
      rootEl: Be,
      name: "add",
      toEl: Be,
      fromEl: Ne,
      originalEvent: a
    }), et({
      sortable: this,
      name: "remove",
      toEl: Be,
      originalEvent: a
    }), et({
      rootEl: Be,
      name: "sort",
      toEl: Be,
      fromEl: Ne,
      originalEvent: a
    }), et({
      sortable: this,
      name: "sort",
      toEl: Be,
      originalEvent: a
    })), Ye && Ye.save()) : it !== oa && it >= 0 && (et({
      sortable: this,
      name: "update",
      toEl: Be,
      originalEvent: a
    }), et({
      sortable: this,
      name: "sort",
      toEl: Be,
      originalEvent: a
    })), ge.active && ((it == null || it === -1) && (it = oa, Ut = ka), et({
      sortable: this,
      name: "end",
      toEl: Be,
      originalEvent: a
    }), this.save()))), this._nulling();
  },
  _nulling: function() {
    tt("nulling", this), Ne = oe = Be = ke = Kt = Le = za = At = qt = ct = fa = it = Ut = oa = ka = _t = wa = Ye = Na = ge.dragged = ge.ghost = ge.clone = ge.active = null;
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
        oe && (this._onDragOver(a), sr(a));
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
    a[at] = null, Ce(a, "mousedown", this._onTapStart), Ce(a, "touchstart", this._onTapStart), Ce(a, "pointerdown", this._onTapStart), this.nativeDraggable && (Ce(a, "dragover", this), Ce(a, "dragenter", this)), Array.prototype.forEach.call(a.querySelectorAll("[draggable]"), function(t) {
      t.removeAttribute("draggable");
    }), this._onDrop(), this._disableDelayedDragEvents(), Qa.splice(Qa.indexOf(this.el), 1), this.el = a = null;
  },
  _hideClone: function() {
    if (!At) {
      if (tt("hideClone", this), ge.eventCanceled) return;
      pe(Le, "display", "none"), this.options.removeCloneOnHide && Le.parentNode && Le.parentNode.removeChild(Le), At = !0;
    }
  },
  _showClone: function(a) {
    if (a.lastPutMode !== "clone") {
      this._hideClone();
      return;
    }
    if (At) {
      if (tt("showClone", this), ge.eventCanceled) return;
      oe.parentNode == Ne && !this.options.group.revertClone ? Ne.insertBefore(Le, oe) : Kt ? Ne.insertBefore(Le, Kt) : Ne.appendChild(Le), this.options.group.revertClone && this.animate(oe, Le), pe(Le, "display", ""), At = !1;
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
  }) : (b = document.createEvent("Event"), b.initEvent("move", !0, !0)), b.to = a, b.from = e, b.dragged = t, b.draggedRect = l, b.related = o || a, b.relatedRect = r || We(a), b.willInsertAfter = g, b.originalEvent = c, e.dispatchEvent(b), h && (d = h.call(v, b, c)), d;
}
function wl(e) {
  e.draggable = !1;
}
function rr() {
  Rl = !1;
}
function dr(e, a, t) {
  var l = We(ra(t.el, 0, t.options, !0)), o = _o(t.el, t.options, ke), r = 10;
  return a ? e.clientX < o.left - r || e.clientY < l.top && e.clientX < l.right : e.clientY < o.top - r || e.clientY < l.bottom && e.clientX < l.left;
}
function ur(e, a, t) {
  var l = We(_l(t.el, t.options.draggable)), o = _o(t.el, t.options, ke), r = 10;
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
  return st(oe) < st(e) ? 1 : -1;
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
ol && Ie(document, "touchmove", function(e) {
  (ge.active || ea) && e.cancelable && e.preventDefault();
});
ge.utils = {
  on: Ie,
  off: Ce,
  css: pe,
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
ge.get = function(e) {
  return e[at];
};
ge.mount = function() {
  for (var e = arguments.length, a = new Array(e), t = 0; t < e; t++)
    a[t] = arguments[t];
  a[0].constructor === Array && (a = a[0]), a.forEach(function(l) {
    if (!l.prototype || !l.prototype.constructor)
      throw "Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(l));
    l.utils && (ge.utils = kt(kt({}, ge.utils), l.utils)), Da.mount(l);
  });
};
ge.create = function(e, a) {
  return new ge(e, a);
};
ge.version = Js;
var je = [], ma, Nl, Ml = !1, $l, Vl, el, pa;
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
      this.sortable.nativeDraggable ? Ie(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? Ie(document, "pointermove", this._handleFallbackAutoScroll) : l.touches ? Ie(document, "touchmove", this._handleFallbackAutoScroll) : Ie(document, "mousemove", this._handleFallbackAutoScroll);
    },
    dragOverCompleted: function(t) {
      var l = t.originalEvent;
      !this.options.dragOverBubble && !l.rootEl && this._handleAutoScroll(l);
    },
    drop: function() {
      this.sortable.nativeDraggable ? Ce(document, "dragover", this._handleAutoScroll) : (Ce(document, "pointermove", this._handleFallbackAutoScroll), Ce(document, "touchmove", this._handleFallbackAutoScroll), Ce(document, "mousemove", this._handleFallbackAutoScroll)), xo(), Wa(), Zs();
    },
    nulling: function() {
      el = Nl = ma = Ml = pa = $l = Vl = null, je.length = 0;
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
  je.forEach(function(e) {
    clearInterval(e.pid);
  }), je = [];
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
      var u = m, y = We(u), p = y.top, w = y.bottom, T = y.left, V = y.right, A = y.width, O = y.height, G = void 0, le = void 0, Z = u.scrollWidth, ie = u.scrollHeight, re = pe(u), de = u.scrollLeft, ce = u.scrollTop;
      u === b ? (G = A < Z && (re.overflowX === "auto" || re.overflowX === "scroll" || re.overflowX === "visible"), le = O < ie && (re.overflowY === "auto" || re.overflowY === "scroll" || re.overflowY === "visible")) : (G = A < Z && (re.overflowX === "auto" || re.overflowX === "scroll"), le = O < ie && (re.overflowY === "auto" || re.overflowY === "scroll"));
      var ae = G && (Math.abs(V - o) <= c && de + A < Z) - (Math.abs(T - o) <= c && !!de), L = le && (Math.abs(w - r) <= c && ce + O < ie) - (Math.abs(p - r) <= c && !!ce);
      if (!je[d])
        for (var ee = 0; ee <= d; ee++)
          je[ee] || (je[ee] = {});
      (je[d].vx != ae || je[d].vy != L || je[d].el !== u) && (je[d].el = u, je[d].vx = ae, je[d].vy = L, clearInterval(je[d].pid), (ae != 0 || L != 0) && (v = !0, je[d].pid = setInterval(function() {
        l && this.layer === 0 && ge.active._onTouchMove(el);
        var z = je[this.layer].vy ? je[this.layer].vy * g : 0, te = je[this.layer].vx ? je[this.layer].vx * g : 0;
        typeof h == "function" && h.call(ge.dragged.parentNode[at], te, z, e, el, je[this.layer].el) !== "continue" || Zo(je[this.layer].el, te, z);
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
ge.mount(new pr());
ge.mount(to, eo);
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
      a.set(l, new ge(o, {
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
}, Dr = /* @__PURE__ */ he({
  __name: "OptionsEditor",
  props: {
    field: {}
  },
  emits: ["validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = "options:" + gt(), r = B(() => t.field.options ?? []), c = B(() => r.value.every((d, m) => !!d.id && r.value.findIndex((u) => u.id === d.id) === m));
    we(c, (d) => l("validity", d, o), { immediate: !0 }), wt(() => l("validity", !0, o));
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
        (i(!0), f(X, null, se(r.value, (u, y) => (i(), f("div", {
          key: y,
          class: "work-option-row work-reorder-entry"
        }, [
          k(s(Q), {
            type: "button",
            class: "work-icon-button work-reorder-handle",
            "aria-label": "Drag option; arrow keys reorder",
            onKeydown: [
              qe(Pe((p) => g(y, y - 1), ["prevent"]), ["up"]),
              qe(Pe((p) => g(y, y + 1), ["prevent"]), ["down"])
            ],
            severity: "secondary",
            text: "",
            size: "small"
          }, {
            default: W(() => [
              k(s(ve), {
                icon: "tabler:grip-vertical",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["onKeydown"]),
          n("label", yr, [
            m[0] || (m[0] = K("Label", -1)),
            k(s(Se), {
              modelValue: u.label,
              "onUpdate:modelValue": (p) => u.label = p,
              "aria-label": "Option label"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          k(Me, {
            class: "work-disclosure",
            label: "Advanced"
          }, {
            default: W(() => [
              n("label", kr, [
                m[1] || (m[1] = K("Integration identifier", -1)),
                k(s(Se), {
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
              m[2] || (m[2] = K("Color", -1)),
              n("span", Vr, [
                n("span", {
                  class: dt(["work-color-swatch", "work-swatch-" + (u.color || "secondary")]),
                  "aria-hidden": "true"
                }, null, 2),
                k(s(me), {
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
              m[3] || (m[3] = K("Category", -1)),
              k(s(me), {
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
            k(s(Q), {
              "aria-label": "Option earlier",
              severity: "secondary",
              size: "small",
              disabled: y === 0,
              onClick: (p) => g(y, y - 1),
              text: ""
            }, {
              default: W(() => [
                k(s(ve), {
                  icon: "tabler:arrow-up",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled", "onClick"]),
            k(s(Q), {
              "aria-label": "Option later",
              severity: "secondary",
              size: "small",
              disabled: y === r.value.length - 1,
              onClick: (p) => g(y, y + 1),
              text: ""
            }, {
              default: W(() => [
                k(s(ve), {
                  icon: "tabler:arrow-down",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled", "onClick"]),
            k(s(Q), {
              label: "Remove",
              "aria-label": "Remove option",
              severity: "secondary",
              text: "",
              size: "small",
              onClick: (p) => r.value.splice(y, 1)
            }, {
              icon: W(() => [
                k(s(ve), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["onClick"])
          ])
        ]))), 128)),
        c.value ? D("", !0) : (i(), f("p", Sr, "Each choice needs a unique integration identifier.")),
        n("div", Tr, [
          k(s(Q), {
            label: "Add option",
            severity: "secondary",
            size: "small",
            onClick: h,
            outlined: ""
          }, {
            icon: W(() => [
              k(s(ve), {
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
      r.value.length ? D("", !0) : (i(), f("p", Ir, "Add the choices people can select for this field."))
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
}, Hr = { class: "work-stack work-tight" }, Jr = { class: "work-stack work-tight" }, Yr = { class: "work-stack work-tight" }, Xr = { class: "work-stack work-tight" }, Zr = { class: "work-stack" }, Qr = { class: "work-stack work-tight" }, _r = { class: "work-stack work-tight" }, ed = { class: "work-stack work-tight work-field-history" }, td = { class: "work-settings-list" }, ad = { class: "work-settings-row" }, ld = { class: "work-settings-row" }, od = { class: "work-stack" }, id = { class: "work-stack" }, nd = /* @__PURE__ */ he({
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
    const t = e, l = a, o = B(() => t.draft.fields ?? []), r = j("text"), c = j([]), g = B(() => (t.draft.item_types ?? []).map((x) => ({ value: x.id, label: x.title || Ee(x.id) }))), b = B(() => t.draft.item_types?.find((x) => x.id === t.itemType)), v = B(() => (t.compiled?.fields ?? []).filter((x) => x.plugin)), h = B(() => new Set(v.value.map((x) => x.code))), d = B(() => o.value.map((x, S) => ({ field: x, index: S })).filter(({ field: x }) => !h.value.has(x.code) && (!b.value || b.value.fields.includes(x.code)))), m = B(() => {
      const x = t.compiled?.item_types?.find((S) => S.id === b.value?.id);
      return v.value.filter((S) => !x || x.fields.includes(S.code));
    }), u = j(""), y = j({}), p = ni((x, S) => {
      const $ = d.value[x]?.index, N = d.value[S]?.index;
      $ !== void 0 && N !== void 0 && Te($, N - $);
    });
    function w(x) {
      return (t.draft.item_types ?? []).filter((S) => S.fields.includes(x)).map((S) => S.title || Ee(S.id));
    }
    async function T(x) {
      if (!u.value) {
        u.value = x.code;
        try {
          const S = await t.guardRemoval?.("fields", x.code);
          y.value[x.code] = S ?? "", S || Ta(t.draft, "fields", x.code);
        } finally {
          u.value = "";
        }
      }
    }
    const V = Object.entries({ text: "Text", int: "Whole number", dec: "Decimal number", quantity: "Measurement", bool: "Yes or no", time: "Date or time", ref: "Reference", record: "Structured data", option: "Choice", principal: "Person or group", item: "Work item", rank: "Order", rich_text: "Formatted text", formula: "Formula", rollup: "Related item calculation", counter: "Counter" }).map(([x, S]) => ({ value: x, label: S })), A = [{ label: "None", value: "none" }, { label: "Exact matches", value: "key" }, { label: "Numeric ranges", value: "number" }], O = ["int", "dec", "quantity"], G = B(() => new Map(t.installedTypes?.filter((x) => !V.some((S) => S.value === x.id)).map((x) => [x.id, x]))), le = B(() => [...V, ...Array.from(G.value.values(), (x) => ({ value: x.id, label: x.title }))]), Z = {}, ie = zo("wc-schema-form");
    we(() => o.value.some((x) => ce(x)), (x) => {
      x && ie.load();
    }, { immediate: !0 });
    function re(x) {
      return x.type && x.type !== "value" ? x.type : x.form ?? "text";
    }
    function de(x) {
      return x.type ? G.value.get(x.type) : void 0;
    }
    function ce(x) {
      const S = de(x)?.config_schema;
      return S && Hl(S).length ? S : void 0;
    }
    function ae(x) {
      const S = de(x);
      return !!S?.config_schema || ["dec", "quantity", "ref", "time", "record"].includes(S?.form ?? x.form ?? "") || !!x.config;
    }
    function L(x) {
      const S = de(x), $ = S?.form ?? x.form ?? "text";
      return A.filter(({ value: N }) => N === "none" || (!S?.indexes || S.indexes.includes(N)) && $ !== "record" && (N !== "number" || O.includes($) || x.type === "option"));
    }
    function ee(x) {
      x.index && !L(x).some((S) => S.value === x.index) && delete x.index;
    }
    function z(x, S) {
      const $ = G.value.get(S);
      if ($) {
        if ($.id === x.type) return;
        x.type = $.id, x.form = $.form, delete x.options, delete x.config, ee(x);
        return;
      }
      de(x) && delete x.config;
      const N = { option: "text", principal: "ref", item: "ref", rank: "text", rich_text: "text", formula: "int", rollup: "int", counter: "int" };
      N[S] ? (x.type = S, x.form = N[S]) : (delete x.type, x.form = S), S !== "option" ? delete x.options : x.options ??= [], S === "rich_text" && (x.config = { format: "json" }), ee(x);
    }
    function te(x, S) {
      x.form = S, ee(x);
    }
    function be(x, S) {
      const $ = { ...x.config };
      S ? $.item_type = S : delete $.item_type, x.config = Object.keys($).length ? $ : void 0;
    }
    function Te(x, S) {
      Fo(o.value, x, S);
      for (const $ of t.draft.item_types ?? []) {
        const N = new Set($.fields), F = o.value.filter((I) => !h.value.has(I.code) && N.has(I.code)).map((I) => I.code);
        $.fields = [...F, ...$.fields.filter((I) => !F.includes(I))];
      }
    }
    function De(x, S, $) {
      const N = o.value.find((I) => I.code === x.code), F = { ...N?.access, [S]: $ };
      !F.read && !F.write ? t.draft.fields = o.value.filter((I) => I.code !== x.code) : N ? N.access = F : (t.draft.fields ??= []).push({ id: x.id, code: x.code, access: F });
    }
    function Ue(x, S) {
      try {
        Ni(t.draft, x, S.value), delete y.value[x.code];
      } catch ($) {
        y.value[x.code] = $.message, S.value = x.code;
      }
    }
    function Oe() {
      r.value = "text", c.value = b.value ? [b.value.id] : [];
    }
    function ye(x) {
      const S = x.normalize("NFKD").replace(/\p{Mark}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""), $ = (/^[a-z]/.test(S) ? S : `field_${S || "new"}`).slice(0, 40);
      let N = $, F = 2;
      for (; h.value.has(N) || o.value.some((P) => P.code === N); ) {
        const P = "_" + F++;
        N = $.slice(0, 40 - P.length) + P;
      }
      const I = { code: N, title: x, form: "text", cardinality: "one" };
      z(I, r.value), (t.draft.fields ??= []).push(I);
      for (const P of t.draft.item_types ?? []) c.value.includes(P.id) && P.fields.push(N);
      b.value && !c.value.includes(b.value.id) && l("update:itemType", ""), C.value = N, l("created");
    }
    const C = j("");
    return (x, S) => (i(), f("section", Ur, [
      n("div", Ar, [
        k(s(me), {
          "model-value": b.value?.id ?? "",
          "aria-label": "Filter fields by item type",
          placeholder: "All item types",
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          options: [{ value: "", label: "All item types" }, ...g.value],
          "onUpdate:modelValue": S[0] || (S[0] = ($) => l("update:itemType", $))
        }, null, 8, ["model-value", "options"]),
        k(Ca, {
          action: "Add field",
          label: "Field name",
          maxlength: 255,
          regular: "",
          "open-on-entry": e.createForItemType,
          onOpen: Oe,
          onAdd: ye,
          onCancel: S[3] || (S[3] = ($) => l("cancel-creation"))
        }, {
          default: W(() => [
            n("label", Er, [
              S[6] || (S[6] = K("Kind", -1)),
              k(s(me), {
                modelValue: r.value,
                "onUpdate:modelValue": S[1] || (S[1] = ($) => r.value = $),
                "aria-label": "New field kind",
                appendTo: "self",
                options: le.value,
                optionLabel: "label",
                optionValue: "value"
              }, null, 8, ["modelValue", "options"])
            ]),
            g.value.length ? (i(), H(pt, {
              key: 0,
              label: "Show on item types",
              options: g.value,
              modelValue: c.value,
              "onUpdate:modelValue": S[2] || (S[2] = ($) => c.value = $)
            }, null, 8, ["options", "modelValue"])) : D("", !0)
          ]),
          _: 1
        }, 8, ["open-on-entry"])
      ]),
      !d.value.length && !m.value.length ? (i(), f("p", Or, "No fields here yet. Add a field to capture information.")) : D("", !0),
      vt((i(), H(Ya, {
        columns: "fields",
        count: d.value.length
      }, {
        default: W(() => [
          (i(!0), f(X, null, se(d.value, ({ field: $, index: N }) => (i(), H(Ja, {
            "route-section": "fields",
            "route-id": $.code,
            title: s(He)($),
            "initial-open": C.value === $.code,
            kind: de($)?.title || s(V).find((F) => F.value === re($))?.label || s(Ee)(re($)),
            key: $.id ?? N,
            class: "work-field-row work-reorder-entry work-stack"
          }, {
            handle: W(() => [
              n("button", {
                type: "button",
                class: "kx-iconbtn kx-focus-outline work-reorder-handle",
                "aria-label": "Drag " + s(He)($) + " or use the arrow keys to reorder",
                onKeydown: [
                  qe(Pe((F) => Te(N, -1), ["prevent"]), ["up"]),
                  qe(Pe((F) => Te(N, 1), ["prevent"]), ["down"])
                ]
              }, [
                k(s(ve), {
                  icon: "tabler:grip-vertical",
                  "aria-hidden": "true"
                })
              ], 40, Rr)
            ]),
            flags: W(() => [
              $.track ? (i(), H(s(Xe), {
                key: 0,
                class: "kx-tag-sm",
                severity: "secondary",
                value: "Tracked"
              })) : D("", !0),
              $.intervals ? (i(), H(s(Xe), {
                key: 1,
                class: "kx-tag-sm",
                severity: "secondary",
                value: "Intervals"
              })) : D("", !0)
            ]),
            usage: W(() => [
              n("span", Pr, U(w($.code).length ? w($.code).join(", ") : "Unused"), 1)
            ]),
            actions: W(() => [
              k(s(Q), {
                "aria-label": "Move " + s(He)($) + " earlier",
                severity: "secondary",
                disabled: N === 0,
                onClick: (F) => Te(N, -1),
                text: "",
                size: "small"
              }, {
                default: W(() => [
                  k(s(ve), {
                    icon: "tabler:arrow-up",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"]),
              k(s(Q), {
                "aria-label": "Move " + s(He)($) + " later",
                severity: "secondary",
                disabled: N === o.value.length - 1,
                onClick: (F) => Te(N, 1),
                text: "",
                size: "small"
              }, {
                default: W(() => [
                  k(s(ve), {
                    icon: "tabler:arrow-down",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"])
            ]),
            default: W(() => [
              y.value[$.code] ? (i(), f("p", Nr, U(y.value[$.code]), 1)) : D("", !0),
              (i(!0), f(X, null, se(e.issues?.filter((F) => F.code === $.code) ?? [], (F) => (i(), f("p", {
                key: F.what,
                class: "work-error work-small",
                role: "alert"
              }, U(s(al)(F)), 1))), 128)),
              n("div", Mr, [
                n("label", Fr, [
                  S[7] || (S[7] = K("Title", -1)),
                  k(s(Se), {
                    modelValue: $.title,
                    "onUpdate:modelValue": (F) => $.title = F,
                    "aria-label": "Field title",
                    maxlength: "255",
                    placeholder: s(He)($)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                n("label", Lr, [
                  S[8] || (S[8] = K("Kind", -1)),
                  k(s(me), {
                    "aria-label": "Kind",
                    "model-value": re($),
                    "onUpdate:modelValue": (F) => z($, F),
                    appendTo: "self",
                    options: le.value,
                    optionLabel: "label",
                    optionValue: "value"
                  }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
                ]),
                n("label", Br, [
                  S[9] || (S[9] = K("Values allowed", -1)),
                  k(s(me), {
                    "aria-label": "Values allowed",
                    "model-value": $.cardinality ?? "one",
                    "onUpdate:modelValue": (F) => $.cardinality = F,
                    appendTo: "self",
                    options: [{ label: "One value", value: "one" }, { label: "Multiple unique values", value: "set" }, { label: "Ordered values", value: "list" }],
                    optionLabel: "label",
                    optionValue: "value"
                  }, null, 8, ["model-value", "onUpdate:modelValue"])
                ])
              ]),
              $.type === "item" ? (i(), f("label", zr, [
                S[10] || (S[10] = K("Which items can be referenced? ", -1)),
                k(s(me), {
                  "model-value": $.config?.item_type ?? "",
                  "aria-label": "Reference target",
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  options: [{ value: "", label: "Any item type" }, ...g.value],
                  "onUpdate:modelValue": (F) => be($, F)
                }, null, 8, ["model-value", "options", "onUpdate:modelValue"]),
                S[11] || (S[11] = n("span", { class: "work-muted work-small" }, "A reference stores the selected item as a value. To show a named relationship on both items, use Links.", -1))
              ])) : D("", !0),
              ce($) ? (i(), f(X, { key: 2 }, [
                s(ie).state.value === "ready" ? (i(), f("wc-schema-form", {
                  key: $.type,
                  class: "work-config-widget",
                  schema: JSON.stringify(ce($)),
                  config: JSON.stringify($.config ?? Z),
                  onConfigChanged: (F) => $.config = s(Ka)(F),
                  onValidityChanged: (F) => l("validity", "config-" + N, s(Ka)(F).valid),
                  onVnodeBeforeUnmount: (F) => l("validity", "config-" + N, !0)
                }, null, 40, jr)) : s(ie).state.value === "failed" ? (i(), f("p", qr, [
                  S[12] || (S[12] = K("The configuration form is unavailable. ", -1)),
                  k(s(Q), {
                    label: "Reload configuration form",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: S[4] || (S[4] = (F) => s(ie).load())
                  })
                ])) : (i(), f("p", Wr, "The configuration form is loading."))
              ], 64)) : D("", !0),
              $.type === "option" ? (i(), H(Dr, {
                key: 3,
                field: $,
                onValidity: S[5] || (S[5] = (F, I) => l("validity", I, F))
              }, null, 8, ["field"])) : D("", !0),
              $.type === "formula" || $.type === "rollup" ? (i(), f("label", Gr, [
                S[13] || (S[13] = K("Result type", -1)),
                k(s(me), {
                  "model-value": $.form,
                  "onUpdate:modelValue": (F) => te($, F),
                  "aria-label": "Result type",
                  options: s(V).slice(0, 8),
                  optionLabel: "label",
                  optionValue: "value",
                  appendTo: "self"
                }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
              ])) : D("", !0),
              $.type === "formula" ? (i(), f("label", Kr, [
                S[14] || (S[14] = K("Expression", -1)),
                k(s(Se), {
                  modelValue: $.expression,
                  "onUpdate:modelValue": (F) => $.expression = F,
                  "aria-label": "Expression"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ])) : D("", !0),
              $.type === "rollup" ? (i(), f(X, { key: 6 }, [
                n("label", Hr, [
                  S[15] || (S[15] = K("Of", -1)),
                  k(s(Se), {
                    modelValue: $.of,
                    "onUpdate:modelValue": (F) => $.of = F,
                    "aria-label": "Related items"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                n("label", Jr, [
                  S[16] || (S[16] = K("Function", -1)),
                  k(s(Se), {
                    modelValue: $.fn,
                    "onUpdate:modelValue": (F) => $.fn = F,
                    "aria-label": "Calculation"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                n("label", Yr, [
                  S[17] || (S[17] = K("Field", -1)),
                  k(s(Se), {
                    modelValue: $.field,
                    "onUpdate:modelValue": (F) => $.field = F,
                    "aria-label": "Calculated field"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                n("label", Xr, [
                  S[18] || (S[18] = K("Order by", -1)),
                  k(s(me), {
                    "model-value": $.by,
                    "aria-label": "Rollup order",
                    options: ["rank", "time"],
                    showClear: "",
                    appendTo: "self",
                    "onUpdate:modelValue": (F) => $.by = F || void 0
                  }, null, 8, ["model-value", "onUpdate:modelValue"])
                ]),
                k(Xl, {
                  modelValue: $.where,
                  "onUpdate:modelValue": (F) => $.where = F,
                  draft: e.draft,
                  "board-id": e.boardId,
                  label: "Include related items when",
                  onValidity: (F) => l("validity", "rollup-" + N, F)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "draft", "board-id", "onValidity"])
              ], 64)) : D("", !0),
              k(Me, {
                class: "work-disclosure",
                label: "Advanced field settings"
              }, {
                default: W(() => [
                  n("div", Zr, [
                    n("label", Qr, [
                      S[19] || (S[19] = K("Field identifier for integrations", -1)),
                      k(s(Se), {
                        value: $.code,
                        "aria-label": "Field code",
                        required: "",
                        pattern: "[a-z][a-z0-9_]*",
                        onInput: (F) => Ue($, F.target)
                      }, null, 8, ["value", "onInput"])
                    ]),
                    n("label", _r, [
                      S[20] || (S[20] = K("Allow filters to use", -1)),
                      k(s(me), {
                        "aria-label": "Allow filters to use",
                        "model-value": $.index ?? "none",
                        "onUpdate:modelValue": (F) => $.index = F,
                        appendTo: "self",
                        options: L($),
                        optionLabel: "label",
                        optionValue: "value"
                      }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
                    ]),
                    n("section", ed, [
                      S[23] || (S[23] = n("h4", { class: "work-group-title" }, "History", -1)),
                      n("div", td, [
                        n("div", ad, [
                          S[21] || (S[21] = n("div", { class: "work-row-main" }, [
                            n("strong", null, "Track changes"),
                            n("p", { class: "work-muted work-small" }, "Record each value change in the item history.")
                          ], -1)),
                          k(s(lt), {
                            modelValue: $.track,
                            "onUpdate:modelValue": (F) => $.track = F,
                            "aria-label": "Track changes"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        n("div", ld, [
                          S[22] || (S[22] = n("div", { class: "work-row-main" }, [
                            n("strong", null, "Track intervals"),
                            n("p", { class: "work-muted work-small" }, "Measure how long each value stays in effect.")
                          ], -1)),
                          k(s(lt), {
                            modelValue: $.intervals,
                            "onUpdate:modelValue": (F) => $.intervals = F,
                            "aria-label": "Track intervals"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ])
                      ])
                    ]),
                    !ce($) && ae($) ? (i(), H(Mt, {
                      key: 0,
                      label: "Field configuration",
                      "model-value": $.config,
                      shape: "object",
                      "onUpdate:modelValue": (F) => $.config = F,
                      onValidity: (F) => l("validity", "config-" + N, F)
                    }, null, 8, ["model-value", "onUpdate:modelValue", "onValidity"])) : D("", !0),
                    n("section", od, [
                      S[24] || (S[24] = n("h4", { class: "work-group-title" }, "Access", -1)),
                      (i(), f(X, null, se(["read", "write"], (F) => k(El, {
                        "board-id": e.boardId,
                        key: F,
                        label: F === "read" ? "Who can read" : "Who can edit",
                        "model-value": $.access?.[F],
                        "onUpdate:modelValue": (I) => $.access = { ...$.access, [F]: I },
                        onValidity: (I) => l("validity", "access-" + N + F, I)
                      }, null, 8, ["board-id", "label", "model-value", "onUpdate:modelValue", "onValidity"])), 64))
                    ]),
                    k(s(Q), {
                      label: "Remove field",
                      severity: "danger",
                      text: "",
                      disabled: !!u.value,
                      onClick: (F) => T($)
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
      m.value.length ? (i(), H(Ya, {
        key: 1,
        columns: "fields",
        count: m.value.length
      }, {
        default: W(() => [
          (i(!0), f(X, null, se(m.value, ($) => (i(), H(Ja, {
            key: $.code,
            "route-section": "fields",
            "route-id": $.code,
            title: s(He)($),
            kind: "Plugin field"
          }, {
            default: W(() => [
              n("section", id, [
                S[25] || (S[25] = n("h4", { class: "work-group-title" }, "Board access", -1)),
                (i(), f(X, null, se(["read", "write"], (N) => k(El, {
                  key: N,
                  "board-id": e.boardId,
                  label: N === "read" ? "Who can read" : "Who can edit",
                  "model-value": o.value.find((F) => F.code === $.code)?.access?.[N],
                  "onUpdate:modelValue": (F) => De($, N, F),
                  onValidity: (F) => l("validity", "plugin-access-" + $.code + N, F)
                }, null, 8, ["board-id", "label", "model-value", "onUpdate:modelValue", "onValidity"])), 64))
              ])
            ]),
            _: 2
          }, 1032, ["route-id", "title"]))), 128))
        ]),
        _: 1
      }, 8, ["count"])) : D("", !0)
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
}, $d = /* @__PURE__ */ he({
  __name: "TypesEditor",
  props: {
    draft: {},
    guardRemoval: { type: Function },
    issues: {}
  },
  emits: ["create-field", "create-workflow"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(() => t.draft.item_types ?? []), r = j(""), c = j(""), g = j("");
    function b(w) {
      const T = w.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""), V = /^[a-z]/.test(T) ? T : "type_" + (T || "new");
      let A = V.slice(0, 40), O = 2;
      for (; o.value.some((G) => G.id === A); ) {
        const G = "_" + O++;
        A = V.slice(0, 40 - G.length) + G;
      }
      return A;
    }
    function v(w) {
      const T = b(w);
      (t.draft.item_types ??= []).push({ id: T, title: w, process: t.draft.processes?.[0]?.id ?? "", fields: [] }), r.value = T;
    }
    function h(w, T) {
      const V = w.id;
      w.id = T;
      for (const A of o.value) A.parent_types && (A.parent_types = A.parent_types.map((O) => O === V ? T : O));
    }
    function d(w, T) {
      w.fields = T, w.inherit && (w.inherit = w.inherit.filter((V) => T.includes(V)));
    }
    function m(w) {
      return (w.parent_types ?? []).filter((T) => typeof T == "string");
    }
    function u(w, T, V) {
      w.parent_types = V && T.length ? [...T, !1] : T;
    }
    function y(w) {
      return o.value.filter((T) => T.id !== w.id && T.parent_types?.includes(w.id)).map((T) => T.title || Ee(T.id));
    }
    async function p(w) {
      if (!g.value) {
        if (y(w).length) {
          c.value = `${w.title || Ee(w.id)} is a parent type for ${y(w).join(", ")}. Remove those parent selections first.`;
          return;
        }
        g.value = w.id, c.value = "";
        try {
          const T = await t.guardRemoval?.("item_types", w.id);
          T ? c.value = T : Ta(t.draft, "item_types", w.id);
        } finally {
          g.value = "";
        }
      }
    }
    return (w, T) => (i(), f("section", sd, [
      c.value ? (i(), f("p", rd, U(c.value), 1)) : D("", !0),
      k(Ya, {
        columns: "types",
        count: o.value.length
      }, {
        default: W(() => [
          (i(!0), f(X, null, se(o.value, (V, A) => (i(), H(Ja, {
            "route-section": "items",
            "route-id": V.id,
            "initial-open": r.value === V.id,
            title: V.title || s(Ee)(V.id),
            "kind-label": "Workflow",
            kind: e.draft.processes?.find((O) => O.id === V.process)?.name || s(Ee)(V.process),
            key: A,
            class: "work-type-card"
          }, {
            usage: W(() => [
              n("span", dd, [
                k(s(Xe), {
                  class: "kx-tag-sm",
                  severity: "secondary"
                }, {
                  default: W(() => [
                    K(U(V.fields.length) + " " + U(V.fields.length === 1 ? "field" : "fields"), 1)
                  ]),
                  _: 2
                }, 1024),
                y(V).length ? (i(), H(s(Xe), {
                  key: 0,
                  class: "kx-tag-sm",
                  severity: "secondary"
                }, {
                  default: W(() => [
                    K("Parent of " + U(y(V).join(", ")), 1)
                  ]),
                  _: 2
                }, 1024)) : D("", !0)
              ])
            ]),
            default: W(() => [
              (i(!0), f(X, null, se(e.issues?.filter((O) => O.code === "item_type " + V.id) ?? [], (O) => (i(), f("p", {
                key: O.what,
                class: "work-error work-small",
                role: "alert"
              }, U(s(al)(O)), 1))), 128)),
              n("div", ud, [
                n("label", cd, [
                  T[0] || (T[0] = K("Title", -1)),
                  k(s(Se), {
                    modelValue: V.title,
                    "onUpdate:modelValue": (O) => V.title = O,
                    placeholder: s(Ee)(V.id)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                n("div", vd, [
                  e.draft.processes?.length ? (i(), f("label", fd, [
                    T[1] || (T[1] = K(" Workflow ", -1)),
                    k(s(me), {
                      modelValue: V.process,
                      "onUpdate:modelValue": (O) => V.process = O,
                      "aria-label": "Workflow",
                      required: "",
                      appendTo: "self",
                      optionLabel: "label",
                      optionValue: "value",
                      options: e.draft.processes.map((O) => ({ label: O.name || s(Ee)(O.id), value: O.id }))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                  ])) : (i(), f("span", md, "Workflow")),
                  n("div", null, [
                    k(s(Q), {
                      label: "Create a workflow",
                      type: "button",
                      text: "",
                      size: "small",
                      onClick: (O) => l("create-workflow", V, O)
                    }, null, 8, ["onClick"])
                  ])
                ])
              ]),
              n("div", pd, [
                k(pt, {
                  label: "Fields",
                  options: (e.draft.fields ?? []).map((O) => ({ value: O.code, label: s(He)(O) })),
                  "model-value": V.fields,
                  "onUpdate:modelValue": (O) => d(V, O)
                }, null, 8, ["options", "model-value", "onUpdate:modelValue"]),
                n("div", null, [
                  k(s(Q), {
                    label: "Create a field",
                    type: "button",
                    text: "",
                    size: "small",
                    onClick: (O) => l("create-field", V, O)
                  }, null, 8, ["onClick"])
                ])
              ]),
              k(Me, {
                class: "work-disclosure",
                label: "Advanced item type settings"
              }, {
                default: W(() => [
                  n("div", gd, [
                    n("label", hd, [
                      T[2] || (T[2] = K("Identifier", -1)),
                      k(s(Se), {
                        value: V.id,
                        onChange: (O) => h(V, O.target.value),
                        required: "",
                        pattern: "[a-z][a-z0-9_]*"
                      }, null, 8, ["value", "onChange"])
                    ]),
                    T[6] || (T[6] = K()),
                    k(pt, {
                      label: "Parent types",
                      options: o.value.map((O) => ({ value: O.id, label: O.title || s(Ee)(O.id) })),
                      "model-value": m(V),
                      "onUpdate:modelValue": (O) => u(V, O, !!V.parent_types?.includes(!1))
                    }, null, 8, ["options", "model-value", "onUpdate:modelValue"]),
                    m(V).length ? (i(), f("label", bd, [
                      k(s(lt), {
                        "model-value": !!V.parent_types?.includes(!1),
                        "aria-label": "Allow top-level items",
                        "onUpdate:modelValue": (O) => u(V, m(V), O)
                      }, null, 8, ["model-value", "onUpdate:modelValue"]),
                      T[3] || (T[3] = K("Allow top-level items", -1))
                    ])) : D("", !0),
                    n("div", yd, [
                      k(pt, {
                        label: "Inherit from parent",
                        options: V.fields.map((O) => ({ value: O, label: s(He)(e.draft.fields?.find((G) => G.code === O) ?? { code: O }) })),
                        modelValue: V.inherit,
                        "onUpdate:modelValue": (O) => V.inherit = O
                      }, null, 8, ["options", "modelValue", "onUpdate:modelValue"]),
                      T[4] || (T[4] = n("p", { class: "work-muted work-small" }, "These fields resolve from the parent when this item has no own value.", -1))
                    ]),
                    m(V).length ? (i(), f("label", kd, [
                      T[5] || (T[5] = K("When the parent moves", -1)),
                      k(s(me), {
                        modelValue: V.move_children,
                        "onUpdate:modelValue": (O) => V.move_children = O,
                        "aria-label": "When the parent moves",
                        appendTo: "self",
                        optionLabel: "label",
                        optionValue: "value",
                        optionDisabled: "disabled",
                        options: [{ label: "Default", value: void 0, disabled: !1 }, { label: "Move children", value: "move", disabled: !1 }, { label: "Refuse while children exist", value: "refuse", disabled: !1 }]
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ])) : D("", !0),
                    k(s(Q), {
                      label: "Remove type",
                      severity: "danger",
                      text: "",
                      disabled: !!g.value,
                      onClick: (O) => p(V)
                    }, null, 8, ["disabled", "onClick"])
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, 1032, ["route-id", "initial-open", "title", "kind"]))), 128)),
          o.value.length ? D("", !0) : (i(), f("p", wd, "Add a type for the work people create, such as a delivery task or customer request.")),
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
}, Zd = { class: "work-process-legend" }, Qd = /* @__PURE__ */ he({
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
    const l = e, o = t, r = gt().replace(/:/g, "_"), c = j(""), g = j(), b = j();
    let v;
    const h = j(900), d = j(!1), m = B(() => h.value < 700 ? 420 : 480), u = B(() => ln(l.process, l.draft, {
      width: h.value,
      height: m.value,
      direction: l.fitOnOpen ? "TB" : void 0
    })), y = j(1), p = j({ x: 0, y: 0 }), w = j({ x: 0, y: 0 }), T = B(() => {
      const E = Math.min(1, h.value / u.value.width);
      return l.fitOnOpen ? Math.max(si, E) : E;
    }), V = B(() => ({
      width: h.value,
      height: d.value ? Math.max(m.value, Math.ceil(u.value.height * T.value)) : m.value
    })), A = B(() => u.value.nodes.filter((E) => E.x - E.width / 2 >= p.value.x && E.x + E.width / 2 <= p.value.x + V.value.width / y.value && E.y - E.height / 2 >= p.value.y && E.y + E.height / 2 <= p.value.y + V.value.height / y.value).length);
    function O() {
      d.value = !1;
      const E = Cd(u.value, V.value, l.process.initial);
      y.value = E.zoom, p.value = E.pan;
    }
    const G = B(() => `${p.value.x} ${p.value.y} ${V.value.width / y.value} ${V.value.height / y.value}`), le = B(() => u.value.nodes.find((E) => E.state.id === c.value));
    function Z() {
      d.value = !0, y.value = T.value;
      const E = V.value.width / y.value, M = u.value.nodes.find((R) => R.state.id === l.process.initial);
      p.value = {
        x: u.value.width > E && M ? M.x - E / 2 : (u.value.width - E) / 2,
        y: 0
      };
    }
    function ie(E) {
      l.fitOnOpen && (d.value = !1);
      const M = Math.max(0.02, Math.min(3, y.value * E)), R = 1 / y.value - 1 / M;
      p.value = { x: p.value.x + V.value.width * R / 2, y: p.value.y + V.value.height * R / 2 }, y.value = M;
    }
    function re(E) {
      const M = V.value.width / y.value, R = V.value.height / y.value;
      (E.x - E.width / 2 < p.value.x || E.x + E.width / 2 > p.value.x + M || E.y - E.height / 2 < p.value.y || E.y + E.height / 2 > p.value.y + R) && (p.value = { x: E.x - M / 2, y: E.y - R / 2 });
    }
    function de(E, M) {
      E.currentTarget.matches(":focus-visible") && re(M);
    }
    function ce() {
      const E = u.value.nodes.find((M) => M.state === l.selectedState) ?? u.value.edges.find((M) => M.transition === l.selectedTransition);
      if (!E) {
        l.fitOnOpen && d.value && Z();
        return;
      }
      re(E);
    }
    we([u, () => l.selectedState, () => l.selectedTransition], ce, { flush: "post" });
    function ae() {
      l.fitOnOpen ? Z() : O();
    }
    we(() => l.process.id, () => {
      Ue(), ae();
    }, { flush: "post" });
    function L(E) {
      if (E.target !== g.value) return;
      (E.key === "+" || E.key === "=") && (E.preventDefault(), ie(1.2)), E.key === "-" && (E.preventDefault(), ie(1 / 1.2)), E.key === "0" && (E.preventDefault(), Z());
      const M = 60 / y.value;
      E.key.startsWith("Arrow") && (E.preventDefault(), p.value = { x: p.value.x + (E.key === "ArrowRight" ? M : E.key === "ArrowLeft" ? -M : 0), y: p.value.y + (E.key === "ArrowDown" ? M : E.key === "ArrowUp" ? -M : 0) });
    }
    function ee(E, M) {
      const R = M.currentTarget;
      if (!c.value) o("state", E, R);
      else if (c.value !== E.id) {
        const J = c.value;
        c.value = "", o("connect", J, E.id, R);
      }
    }
    function z(E) {
      c.value = E.state.id, w.value = { x: u.value.direction === "TB" ? E.x : E.x + E.width / 2, y: u.value.direction === "TB" ? E.y + E.height / 2 : E.y };
    }
    function te(E, M) {
      if (E.pointerType === "touch" || E.button !== 0) return;
      v = E.pointerId, z(M);
      const R = E.currentTarget;
      R.hasPointerCapture?.(E.pointerId) && R.releasePointerCapture(E.pointerId);
    }
    function be(E, M) {
      v === E.pointerId && (v = void 0, !(!c.value || c.value === M.id) && ee(M, E));
    }
    function Te(E, M) {
      if ((E.key === "Enter" || E.key === " ") && (E.preventDefault(), ee(M, E)), ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(E.key)) {
        E.preventDefault();
        const R = Array.from(b.value?.querySelectorAll(".work-graph-node") ?? []), J = u.value.nodes.findIndex((ue) => ue.state === M), Ve = ["ArrowRight", "ArrowDown"].includes(E.key) ? 1 : -1;
        R[(J + Ve + R.length) % R.length]?.focus();
      }
    }
    function De(E, M) {
      l.selectedTransition === M && o("removeTransition", E);
    }
    function Ue() {
      c.value = "", v = void 0, ye.clear(), C = 0;
    }
    function Oe() {
      Ue(), o("clear");
    }
    const ye = /* @__PURE__ */ new Map();
    let C = 0;
    function x(E) {
      if (!E.target.closest('[role="button"]') && (ye.set(E.pointerId, { x: E.clientX, y: E.clientY }), g.value?.setPointerCapture?.(E.pointerId), ye.size === 2)) {
        const [M, R] = [...ye.values()];
        C = Math.hypot(M.x - R.x, M.y - R.y);
      }
    }
    function S(E) {
      const M = b.value?.getBoundingClientRect();
      if (!M?.width) return;
      if (v === E.pointerId && c.value) {
        w.value = { x: p.value.x + (E.clientX - M.left) * V.value.width / y.value / M.width, y: p.value.y + (E.clientY - M.top) * V.value.height / y.value / M.height };
        return;
      }
      const R = ye.get(E.pointerId);
      if (R)
        if (ye.set(E.pointerId, { x: E.clientX, y: E.clientY }), ye.size === 2) {
          const [J, Ve] = [...ye.values()], ue = Math.hypot(J.x - Ve.x, J.y - Ve.y);
          C && ie(ue / C), C = ue;
        } else p.value = { x: p.value.x - (E.clientX - R.x) * V.value.width / y.value / M.width, y: p.value.y - (E.clientY - R.y) * V.value.height / y.value / M.height };
    }
    function $(E) {
      v === E.pointerId && (c.value = "", v = void 0);
    }
    function N(E) {
      ye.delete(E.pointerId), C = 0, $(E);
    }
    function F(E) {
      E.ctrlKey && (E.preventDefault(), ie(Math.exp(-E.deltaY * 0.01)));
    }
    let I;
    Sa(() => {
      if (g.value && xd(g.value), typeof ResizeObserver < "u" && b.value) {
        let E = !0;
        I = new ResizeObserver(() => {
          const M = b.value?.getBoundingClientRect();
          if (!M?.width || !M.height) return;
          const R = V.value.width;
          h.value = M.width, (E || Math.abs(M.width - R) > 1) && (E ? ae() : d.value ? Z() : O(), E = !1), ce();
        }), I.observe(b.value);
      }
    }), wt(() => I?.disconnect()), a({ fit: Z, focus: () => g.value?.focus(), zoomIn: () => ie(1.2), zoomOut: () => ie(1 / 1.2) });
    function P(E) {
      return E.category === "completed" ? "check" : E.category === "canceled" ? "x" : E.id === l.process.initial ? "arrow-bar-to-right" : { gate: "shield-check", automated: "bolt", parallel: "arrows-split" }[E.kind ?? ""] ?? "user";
    }
    return (E, M) => (i(), f("section", {
      ref_key: "canvas",
      ref: g,
      class: dt(["work-process-canvas", { "work-process-scrollable": e.fitOnOpen && d.value }]),
      "aria-label": "Process map",
      tabindex: "0",
      onKeydown: [
        L,
        qe(Pe(Oe, ["stop"]), ["esc"])
      ],
      onPointerdown: x,
      onPointermove: S,
      onPointerup: N,
      onPointerleave: $,
      onPointercancel: Ue,
      onWheel: F
    }, [
      c.value ? (i(), f("p", Td, "Choose the next stop. Escape cancels.")) : D("", !0),
      (i(), f("svg", {
        ref_key: "svg",
        ref: b,
        style: Ti({ height: V.value.height + "px" }),
        viewBox: G.value,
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
          }, [...M[1] || (M[1] = [
            n("path", {
              d: "M0 0 L8 4 L0 8 z",
              class: "work-graph-arrow"
            }, null, -1)
          ])], 8, Dd)
        ]),
        (i(!0), f(X, null, se(u.value.parallels, (R) => (i(), f("path", {
          key: R.key,
          d: R.path,
          class: "work-lane-line",
          "marker-end": `url(#${s(r)}-arrow)`
        }, [
          n("title", null, "Parallel lane from " + U(s(fe)(R.state)), 1)
        ], 8, Ud))), 128)),
        (i(!0), f(X, null, se(u.value.edges, (R) => (i(), f("g", {
          key: R.key,
          class: dt(["work-graph-edge", ["work-edge-" + R.type, { "work-selected": e.selectedTransition === R.transition }]]),
          role: "button",
          tabindex: "0",
          "aria-label": "Edit transition " + s(Ke)(R.transition),
          "aria-pressed": e.selectedTransition === R.transition,
          "aria-keyshortcuts": e.selectedTransition === R.transition ? "Delete Backspace" : void 0,
          onKeydown: [
            qe((J) => De(J, R.transition), ["delete"]),
            qe((J) => De(J, R.transition), ["backspace"]),
            qe(Pe((J) => o("transition", R.transition, J.currentTarget), ["prevent"]), ["enter"]),
            qe(Pe((J) => o("transition", R.transition, J.currentTarget), ["prevent"]), ["space"])
          ],
          onFocus: (J) => de(J, R),
          onClick: (J) => o("transition", R.transition, J.currentTarget)
        }, [
          n("path", {
            d: R.path,
            class: "work-edge-hit"
          }, null, 8, Ed),
          n("path", {
            d: R.path,
            class: "work-edge-line",
            "marker-end": `url(#${s(r)}-arrow)`
          }, null, 8, Od),
          n("rect", {
            x: R.x - R.width / 2,
            y: R.y - R.height / 2,
            width: R.width,
            height: R.height,
            rx: "6",
            class: "work-edge-label-bg"
          }, null, 8, Rd),
          n("text", {
            x: R.x,
            y: R.y - (R.lines.length - 1) * 8 + 4,
            class: "work-edge-label",
            "text-anchor": "middle"
          }, [
            (i(!0), f(X, null, se(R.lines, (J, Ve) => (i(), f("tspan", {
              key: Ve,
              x: R.x,
              dy: Ve ? 16 : 0
            }, U(J), 9, Nd))), 128))
          ], 8, Pd)
        ], 42, Ad))), 128)),
        (i(!0), f(X, null, se(u.value.nodes, (R) => (i(), f("g", {
          key: R.state.id,
          class: dt(["work-graph-node", ["work-stop-" + R.state.category, { "work-selected": e.selectedState === R.state }]]),
          role: "button",
          tabindex: "0",
          "aria-label": "Edit state " + s(fe)(R.state),
          "aria-pressed": e.selectedState === R.state,
          onClick: (J) => ee(R.state, J),
          onKeydown: (J) => Te(J, R.state),
          onFocus: (J) => de(J, R),
          onPointerup: (J) => be(J, R.state)
        }, [
          n("rect", {
            x: R.x - R.width / 2,
            y: R.y - R.height / 2,
            width: R.width,
            height: R.height,
            rx: "10",
            class: "work-state-card"
          }, null, 8, Fd),
          n("circle", {
            cx: R.x - R.width / 2 + 22,
            cy: R.y - R.height / 2 + 25,
            r: "10",
            class: "work-stop-ring"
          }, null, 8, Ld),
          k(s(ve), {
            icon: "tabler:" + P(R.state),
            x: R.x - R.width / 2 + 15,
            y: R.y - R.height / 2 + 18,
            width: "14",
            height: "14",
            class: "work-stop-icon",
            "aria-hidden": "true"
          }, null, 8, ["icon", "x", "y"]),
          n("text", {
            x: R.x - R.width / 2 + 42,
            y: R.y - R.height / 2 + 29,
            class: "work-node-name"
          }, [
            (i(!0), f(X, null, se(R.title, (J, Ve) => (i(), f("tspan", {
              key: Ve,
              x: R.x - R.width / 2 + 42,
              dy: Ve ? 18 : 0
            }, U(J), 9, zd))), 128))
          ], 8, Bd),
          n("text", {
            x: R.x - R.width / 2 + 16,
            y: R.y - R.height / 2 + 33 + R.title.length * 18,
            class: "work-node-meta"
          }, [
            (i(!0), f(X, null, se(R.caption, (J, Ve) => (i(), f("tspan", {
              key: Ve,
              x: R.x - R.width / 2 + 16,
              dy: Ve ? 16 : 0
            }, U(J), 9, qd))), 128)),
            e.draft.policy?.wip?.[R.state.id] ? (i(), f("tspan", Wd, " · limit " + U(e.draft.policy.wip[R.state.id].limit), 1)) : D("", !0)
          ], 8, jd),
          (i(!0), f(X, null, se(R.badges, (J, Ve) => (i(), f("g", {
            key: J.id,
            class: "work-any-transition",
            role: "button",
            tabindex: "0",
            "aria-label": "Edit transition " + s(Ke)(J),
            "aria-pressed": e.selectedTransition === J,
            "aria-keyshortcuts": e.selectedTransition === J ? "Delete Backspace" : void 0,
            onFocus: (ue) => de(ue, R),
            onKeydown: [
              qe((ue) => De(ue, J), ["delete"]),
              qe((ue) => De(ue, J), ["backspace"]),
              qe(Pe((ue) => o("transition", J, ue.currentTarget), ["stop", "prevent"]), ["enter"]),
              qe(Pe((ue) => o("transition", J, ue.currentTarget), ["stop", "prevent"]), ["space"])
            ],
            onClick: Pe((ue) => o("transition", J, ue.currentTarget), ["stop"])
          }, [
            n("text", {
              x: R.x - R.width / 2 + 16,
              y: R.y - R.height / 2 + 33 + R.title.length * 18 + R.caption.length * 16 + R.badges.slice(0, Ve).reduce((ue, Fe) => ue + s(la)(s(Ke)(Fe) + " works from any state").length * 18, 0),
              class: "work-node-meta"
            }, [
              (i(!0), f(X, null, se(s(la)(s(Ke)(J) + " works from any state"), (ue, Fe) => (i(), f("tspan", {
                key: Fe,
                x: R.x - R.width / 2 + 16,
                dy: Fe ? 18 : 0
              }, U(ue), 9, Hd))), 128))
            ], 8, Kd)
          ], 40, Gd))), 128)),
          ["completed", "canceled"].includes(R.state.category) ? D("", !0) : (i(), f("circle", {
            key: 0,
            cx: u.value.direction === "TB" ? R.x : R.x + R.width / 2,
            cy: u.value.direction === "TB" ? R.y + R.height / 2 : R.y,
            r: "9",
            class: "work-node-connector",
            role: "button",
            tabindex: "0",
            "aria-label": "Connect from " + s(fe)(R.state),
            "aria-pressed": c.value === R.state.id,
            onFocus: (J) => de(J, R),
            onPointerdown: Pe((J) => te(J, R), ["stop"]),
            onClick: Pe((J) => z(R), ["stop"]),
            onKeydown: [
              qe(Pe((J) => z(R), ["stop", "prevent"]), ["enter"]),
              qe(Pe((J) => z(R), ["stop", "prevent"]), ["space"])
            ]
          }, null, 40, Jd))
        ], 42, Md))), 128)),
        le.value ? (i(), f("path", {
          key: 0,
          d: `M ${u.value.direction === "TB" ? le.value.x : le.value.x + le.value.width / 2} ${u.value.direction === "TB" ? le.value.y + le.value.height / 2 : le.value.y} L ${w.value.x} ${w.value.y}`,
          class: "work-connect-ghost"
        }, null, 8, Yd)) : D("", !0)
      ], 12, Id)),
      A.value < e.process.states.length ? (i(), f("div", Xd, [
        n("span", null, U(A.value) + " of " + U(e.process.states.length) + " states in view · Pan to see more", 1),
        d.value ? D("", !0) : (i(), H(s(Q), {
          key: 0,
          label: "Fit map",
          size: "small",
          text: "",
          onClick: M[0] || (M[0] = (R) => Z())
        }))
      ])) : D("", !0),
      n("div", Zd, [
        n("span", null, U(e.process.states.length) + " states · " + U(Math.round(y.value * 100)) + "%", 1),
        M[2] || (M[2] = n("span", null, [
          n("i"),
          K("Transition")
        ], -1)),
        M[3] || (M[3] = n("span", null, [
          n("i", { class: "work-return-key" }),
          K("Return / loop")
        ], -1)),
        M[4] || (M[4] = n("span", null, "Drag to pan · Ctrl + scroll to zoom · Fit to reset the view", -1))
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
  return t ? He(t) : Ee(e);
}
function Bl(e, a, t) {
  return Array.isArray(e) ? Fl.format(e.map((l) => Bl(l, a, t))) : a === "category" && typeof e == "string" ? Nt(e) : a === "state" && typeof e == "string" ? t.processes?.flatMap((l) => l.states).find((l) => l.id === e)?.name || Ee(e) : "$actor" in nt(e) ? "the person moving the item" : "$now" in nt(e) ? "the current time" : Gt(e, t.fields?.find((l) => l.code === a));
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
    const r = t.dir === "inward" && !o?.symmetric ? o?.inward : o?.outward, c = t.children ? "child item" : `item linked as “${r || Ee(String(t.rel))}”`;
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
}, ri = /* @__PURE__ */ he({
  __name: "TransitionRules",
  props: {
    transition: {},
    process: {},
    draft: {},
    guards: {}
  },
  setup(e) {
    const a = e, t = B(() => lu(a.transition, a.process, a.draft, a.guards));
    return (l, o) => t.value.length ? (i(), f("div", ou, [
      (i(!0), f(X, null, se(t.value, (r, c) => (i(), f("p", { key: c }, U(r), 1))), 128))
    ])) : D("", !0);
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
}, Vu = /* @__PURE__ */ he({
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
            (i(!0), f(X, null, se(e.process.states, (l) => (i(), f("tr", {
              key: l.id,
              "aria-selected": e.selectedState === l,
              role: "row"
            }, [
              n("td", uu, [
                k(s(Se), {
                  modelValue: l.name,
                  "onUpdate:modelValue": (o) => l.name = o,
                  "aria-label": "Name of " + s(fe)(l)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label"]),
                e.counts ? (i(), f("p", cu, U(e.counts[l.id] ?? 0) + " here", 1)) : D("", !0)
              ]),
              n("td", vu, [
                t[0] || (t[0] = n("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "Phase", -1)),
                K(U(s(Nt)(l.category)), 1)
              ]),
              n("td", fu, [
                t[1] || (t[1] = n("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "Kind", -1)),
                k(s(Xe), { severity: "secondary" }, {
                  default: W(() => [
                    K(U(s(Ha)(l.kind)), 1)
                  ]),
                  _: 2
                }, 1024)
              ]),
              n("td", mu, [
                k(s(Q), {
                  size: "small",
                  text: "",
                  severity: "secondary",
                  "aria-label": "Edit state " + s(fe)(l),
                  onClick: (o) => a.$emit("state", l, o.currentTarget)
                }, {
                  default: W(() => [
                    k(s(ve), { icon: "tabler:pencil" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]),
                k(s(Q), {
                  size: "small",
                  text: "",
                  severity: "danger",
                  "aria-label": "Remove state " + s(fe)(l),
                  onClick: (o) => a.$emit("removeState", l)
                }, {
                  default: W(() => [
                    k(s(ve), { icon: "tabler:trash" })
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
            (i(!0), f(X, null, se(e.process.transitions ?? [], (l) => (i(), f("tr", {
              key: l.id,
              "aria-selected": e.selectedTransition === l,
              role: "row"
            }, [
              n("td", yu, [
                k(s(Se), {
                  modelValue: l.name,
                  "onUpdate:modelValue": (o) => l.name = o,
                  placeholder: s(Ke)(l),
                  "aria-label": "Name of " + s(Ke)(l)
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
                K(" " + U(l.from === "any" ? "Any state" : l.from.map((o) => s(fe)(e.process.states.find((r) => r.id === o))).join(", ")), 1)
              ]),
              n("td", wu, [
                t[4] || (t[4] = n("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "To", -1)),
                K(U(s(fe)(e.process.states.find((o) => o.id === l.to))), 1)
              ]),
              n("td", $u, [
                k(s(Q), {
                  size: "small",
                  text: "",
                  severity: "secondary",
                  "aria-label": "Edit transition " + s(Ke)(l),
                  onClick: (o) => a.$emit("transition", l, o.currentTarget)
                }, {
                  default: W(() => [
                    k(s(ve), { icon: "tabler:pencil" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]),
                k(s(Q), {
                  size: "small",
                  text: "",
                  severity: "danger",
                  "aria-label": "Remove transition " + s(Ke)(l),
                  onClick: (o) => a.$emit("removeTransition", l)
                }, {
                  default: W(() => [
                    k(s(ve), { icon: "tabler:trash" })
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
}), So = /* @__PURE__ */ he({
  __name: "CapacityControl",
  props: {
    draft: {},
    state: {},
    label: {},
    hard: { type: Boolean }
  },
  setup(e) {
    const a = e, t = B(() => a.draft.policy?.wip?.[a.state]);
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
    return (r, c) => e.hard ? (i(), H(s(lt), {
      key: 0,
      "aria-label": e.label,
      disabled: !t.value,
      "model-value": t.value?.hard ?? !1,
      "onUpdate:modelValue": o
    }, null, 8, ["aria-label", "disabled", "model-value"])) : (i(), H(s(xt), {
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
}, Pu = /* @__PURE__ */ he({
  __name: "StageFlow",
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = j(!1), r = j(""), c = j([]), g = j(!1), b = j(""), v = j(!1), h = B(() => r.value || t.modelValue?.id), d = JSON.stringify({ properties: { flow_ref: { title: "Published Flow", picker: "wc-workflow-picker" } } }), m = B(() => JSON.stringify(t.modelValue ? { flow_ref: t.modelValue } : {}));
    let u = 0;
    async function y() {
      o.value = await Pt("wc-workflow-picker");
    }
    y();
    async function p() {
      const A = ++u, O = h.value, G = t.modelValue;
      if (g.value = !!O, b.value = "", c.value = [], !!O)
        try {
          const [le] = await Promise.all([zl.versions(O), !v.value && G ? zl.check(G) : Promise.resolve()]);
          if (A !== u) return;
          if (c.value = le.filter((Z) => Number.isInteger(Z.version) && Z.version > 0), !v.value && G && !c.value.some((Z) => Z.version === G.version)) throw new Error("The published version is unavailable.");
        } catch (le) {
          A === u && (b.value = rt(le, "Could not read published Flow."));
        } finally {
          A === u && (g.value = !1);
        }
    }
    we([h, () => t.modelValue?.version, v], p, { immediate: !0 }), we(v, (A) => l("validity", !A), { immediate: !0 });
    function w(A) {
      const O = A.detail?.flow_ref;
      O?.kind !== "flow" || !O.id || (v.value = !0, r.value = O.id);
    }
    function T(A) {
      !h.value || !c.value.some((O) => O.version === A) || (l("update:modelValue", { kind: "flow", id: h.value, version: A }), v.value = !1, r.value = "");
    }
    function V() {
      l("update:modelValue", void 0), v.value = !1, r.value = "";
    }
    return wt(() => {
      u++, l("validity", !0);
    }), (A, O) => (i(), f("section", xu, [
      O[4] || (O[4] = n("h4", { class: "work-field-label" }, "What runs", -1)),
      e.modelValue ? D("", !0) : (i(), f("p", Cu, "No Flow bound. This stage keeps its existing external execution contract.")),
      b.value ? (i(), f("div", Su, [
        n("p", Tu, [
          K(U(v.value ? "Flow versions unavailable" : "Flow binding unavailable"), 1),
          !v.value && e.modelValue ? (i(), f(X, { key: 0 }, [
            K(" (v" + U(e.modelValue.version) + ")", 1)
          ], 64)) : D("", !0),
          K(". " + U(b.value), 1)
        ]),
        k(s(Q), {
          label: "Reload Flow",
          severity: "secondary",
          text: "",
          onClick: p
        })
      ])) : D("", !0),
      o.value ? (i(), f("wc-workflow-picker", {
        key: 2,
        schema: s(d),
        config: m.value,
        title: e.modelValue?.id,
        onChange: w
      }, null, 40, Iu)) : (i(), f("p", Du, [
        O[2] || (O[2] = K("Published Flow picker unavailable.", -1)),
        k(s(Q), {
          label: "Reload Flow picker",
          text: "",
          severity: "secondary",
          onClick: y
        })
      ])),
      h.value ? (i(), f("label", Uu, [
        O[3] || (O[3] = K(" Published version ", -1)),
        n("select", {
          class: "p-inputtext work-flow-version",
          value: v.value ? "" : e.modelValue?.version,
          "aria-busy": g.value,
          disabled: g.value || !!b.value,
          onChange: O[0] || (O[0] = (G) => T(Number(G.target.value)))
        }, [
          n("option", Eu, U(g.value ? "Loading versions…" : "Choose a published version"), 1),
          (i(!0), f(X, null, se(c.value, (G) => (i(), f("option", {
            key: G.version,
            value: G.version
          }, "v" + U(G.version), 9, Ou))), 128))
        ], 40, Au)
      ])) : D("", !0),
      v.value ? (i(), f("p", Ru, "Choose a published version to finish selecting the Flow.")) : D("", !0),
      e.modelValue || v.value ? (i(), H(s(Q), {
        key: 6,
        label: v.value ? "Cancel Flow selection" : "Remove Flow binding",
        "aria-label": v.value ? "Cancel Flow selection" : "Remove Flow binding",
        severity: "secondary",
        text: "",
        onClick: O[1] || (O[1] = (G) => v.value ? (v.value = !1, r.value = "") : V())
      }, null, 8, ["label", "aria-label"])) : D("", !0)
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
}, Ht = /* @__PURE__ */ he({
  __name: "DurationControl",
  props: {
    modelValue: {},
    label: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = "duration:" + gt(), r = j(), c = j(""), g = B(() => t.modelValue ? ga(t.modelValue) : void 0), b = B(() => r.value ?? g.value?.unit ?? "days");
    we(() => t.modelValue, (T) => {
      c.value = "", l("validity", !T || !!g.value, o);
    }, { immediate: !0 });
    const v = B(() => t.modelValue ? ga(t.modelValue, b.value)?.amount ?? null : null);
    function h(T) {
      try {
        const V = Nu(T, b.value);
        c.value = "", l("update:modelValue", V), l("validity", !0, o);
      } catch (V) {
        c.value = V.message, l("validity", !1, o);
      }
    }
    let d;
    function m(T) {
      T.target instanceof HTMLInputElement && (d = T.target.value);
    }
    function u(T) {
      if (d === void 0) return;
      const V = d;
      d = void 0, p(T, V);
    }
    function y(T) {
      d = void 0;
      const V = T.originalEvent?.target instanceof HTMLInputElement ? T.originalEvent.target.value : T.formattedValue;
      p(T.value, V);
    }
    function p(T, V) {
      if (V.trim() && (typeof T != "number" || !Number.isFinite(T))) {
        c.value = "Enter a positive duration.", l("validity", !1, o);
        return;
      }
      r.value = b.value, h(typeof T == "number" ? T : null);
    }
    function w(T) {
      const V = v.value;
      r.value = T, !(t.modelValue && !g.value) && h(V);
    }
    return wt(() => l("validity", !0, o)), (T, V) => (i(), f("label", Mu, [
      K(U(e.label), 1),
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
        k(s(me), {
          "model-value": b.value,
          "aria-label": e.label + " unit",
          disabled: e.disabled,
          options: [{ label: "Seconds", value: "seconds" }, { label: "Minutes", value: "minutes" }, { label: "Hours", value: "hours" }, { label: "Days", value: "days" }],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": V[0] || (V[0] = (A) => w(A))
        }, null, 8, ["model-value", "aria-label", "disabled"])
      ], 32),
      c.value || e.modelValue && !s(ga)(e.modelValue) ? (i(), f("span", Fu, U(c.value || `Unsupported duration: ${e.modelValue}`), 1)) : D("", !0)
    ]));
  }
}), Lu = { class: "work-stack" }, Bu = { class: "work-settings-grid" }, zu = { class: "work-stack work-tight" }, ju = { class: "work-stack work-tight" }, qu = {
  key: 1,
  class: "work-stack work-tight"
}, Wu = { class: "work-stack work-tight" }, Gu = { class: "work-settings-grid" }, Ku = { class: "work-row" }, Hu = { class: "work-stack work-tight" }, Ju = {
  key: 0,
  class: "work-stack work-tight"
}, Yu = /* @__PURE__ */ he({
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
      (i(!0), f(X, null, se(o(), (d, m) => (i(), f("article", {
        key: d.id,
        class: "work-settings-card work-stack"
      }, [
        n("div", Bu, [
          n("label", zu, [
            h[2] || (h[2] = K("Timer ID", -1)),
            k(s(Se), {
              modelValue: d.id,
              "onUpdate:modelValue": (u) => d.id = u,
              required: "",
              pattern: "[a-z][a-z0-9_]*"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          n("label", ju, [
            h[3] || (h[3] = K("Deadline", -1)),
            k(s(me), {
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
          d.after !== void 0 ? (i(), H(Ht, {
            key: 0,
            modelValue: d.after,
            "onUpdate:modelValue": (u) => d.after = u,
            label: "After",
            onValidity: h[0] || (h[0] = (u, y) => l("validity", y, u))
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (i(), f("label", qu, [
            h[4] || (h[4] = K("At field", -1)),
            k(s(me), {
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
            h[5] || (h[5] = K("Duration by field", -1)),
            k(s(me), {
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
        d.by ? (i(), H(Mt, {
          key: 0,
          label: "Duration table",
          hint: "Map field values to ISO durations.",
          "model-value": d.table,
          shape: "object",
          "onUpdate:modelValue": (u) => d.table = u,
          onValidity: (u) => l("validity", "table-" + m, u)
        }, null, 8, ["model-value", "onUpdate:modelValue", "onValidity"])) : D("", !0),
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
            h[6] || (h[6] = K("Interrupting", -1))
          ]),
          n("label", Hu, [
            h[7] || (h[7] = K("Then", -1)),
            k(s(me), {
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
            K(U(d.then.transition !== void 0 ? "Transition ID" : "Event name"), 1),
            d.then.transition !== void 0 ? (i(), H(s(Se), {
              key: 0,
              modelValue: d.then.transition,
              "onUpdate:modelValue": (u) => d.then.transition = u
            }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (i(), H(s(Se), {
              key: 1,
              modelValue: d.then.emit,
              "onUpdate:modelValue": (u) => d.then.emit = u
            }, null, 8, ["modelValue", "onUpdate:modelValue"]))
          ])) : D("", !0)
        ]),
        k(s(Q), {
          severity: "secondary",
          onClick: (u) => o().splice(m, 1),
          "aria-label": "Remove timer",
          text: "",
          size: "small"
        }, {
          default: W(() => [
            k(s(ve), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])
      ]))), 128)),
      k(s(Q), {
        label: "Add timer",
        severity: "secondary",
        onClick: r,
        outlined: ""
      }, {
        icon: W(() => [
          k(s(ve), {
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
}, _u = /* @__PURE__ */ he({
  __name: "PrincipalSourceEditor",
  props: {
    modelValue: {},
    draft: {},
    boardId: {},
    label: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(() => Array.isArray(t.modelValue) ? "principals" : "field" in t.modelValue ? "field" : "group"), r = B(() => Array.isArray(t.modelValue) ? t.modelValue : "group" in t.modelValue && t.modelValue.group ? [{ kind: "group", id: t.modelValue.group }] : []);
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
        K(U(e.label) + " source", 1),
        k(s(me), {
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
        v[1] || (v[1] = K("Principal field", -1)),
        k(s(me), {
          "model-value": e.modelValue.field,
          "aria-label": e.label + " field",
          options: e.draft.fields?.filter((h) => h.type === "principal").map((h) => ({ label: h.title || h.code, value: h.code })) ?? [],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": v[0] || (v[0] = (h) => l("update:modelValue", { field: h }))
        }, null, 8, ["model-value", "aria-label", "options"])
      ])) : (i(), H(Zl, {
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
}, dc = { class: "work-row" }, uc = { class: "work-row work-small" }, cc = /* @__PURE__ */ he({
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
    }), g = j(), b = B(() => Array.isArray(t.approvals.from) ? "principals" : "field" in t.approvals.from ? "field" : "group"), v = B(() => {
      const p = t.approvals.from;
      return "group" in p && p.group ? JSON.stringify({ type: "group", principal_id: p.group }) : "{}";
    }), h = [
      { label: "Group members", value: "group" },
      { label: "People and groups", value: "principals" },
      { label: "Principal field", value: "field" }
    ], d = B(() => Array.isArray(t.approvals.from) ? t.approvals.from.some((p) => p.kind === "group") || t.approvals.from.length >= t.approvals.min : "field" in t.approvals.from ? !!t.approvals.from.field : !!t.approvals.from.group);
    Ro(() => l("validity", Number.isSafeInteger(t.approvals.min) && t.approvals.min > 0 && d.value)), wt(() => l("validity", !0)), Sa(async () => {
      g.value = await Pt("wc-principal-picker");
    });
    function m(p) {
      t.approvals.from = p === "group" ? { group: "" } : p === "field" ? { field: "" } : [];
    }
    function u(p) {
      const w = p.detail, T = w?.principal_id ?? w?.id;
      if (b.value === "group") {
        t.approvals.from = { group: T ?? "" };
        return;
      }
      if (!T || !Array.isArray(t.approvals.from)) return;
      const V = { kind: w.type ?? w.kind ?? "user", id: T };
      w.label && r(V, w.label), t.approvals.from.some((A) => A.id === T && A.kind === V.kind) || t.approvals.from.push(V);
    }
    function y(p) {
      Array.isArray(t.approvals.from) && t.approvals.from.splice(p, 1);
    }
    return (p, w) => (i(), f(X, null, [
      s(c) ? (i(), f("p", ec, U(s(c)), 1)) : D("", !0),
      n("section", tc, [
        n("label", ac, [
          w[4] || (w[4] = K("Approval source ", -1)),
          k(s(me), {
            "model-value": b.value,
            "aria-label": "Approval source",
            "onUpdate:modelValue": w[0] || (w[0] = (T) => m(T)),
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            options: h
          }, null, 8, ["model-value"])
        ]),
        "field" in e.approvals.from ? (i(), f("label", lc, [
          w[5] || (w[5] = K("Principal field", -1)),
          k(s(Se), {
            modelValue: e.approvals.from.field,
            "onUpdate:modelValue": w[1] || (w[1] = (T) => e.approvals.from.field = T),
            "aria-label": "Principal field"
          }, null, 8, ["modelValue"])
        ])) : g.value ? (i(), f("wc-principal-picker", {
          key: b.value,
          kinds: b.value === "group" ? "group" : "user,group",
          placeholder: b.value === "group" ? "Select a group…" : "Select a person or group…",
          value: v.value,
          onConfigChanged: u
        }, null, 40, oc)) : (i(), f("p", ic, U(g.value === !1 ? "The principal picker is unavailable." : "Loading approver picker…"), 1)),
        Array.isArray(e.approvals.from) ? (i(), f("div", nc, [
          (i(!0), f(X, null, se(e.approvals.from, (T, V) => (i(), H(s(Xe), {
            key: T.kind + ":" + T.id,
            class: "kx-tag-sm",
            severity: "secondary"
          }, {
            default: W(() => [
              K(U(s(o)(T)), 1),
              k(s(Q), {
                "aria-label": "Remove approver " + (V + 1),
                text: "",
                severity: "secondary",
                size: "small",
                onClick: (A) => y(V)
              }, {
                default: W(() => [
                  k(s(ve), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "onClick"])
            ]),
            _: 2
          }, 1024))), 128))
        ])) : D("", !0),
        Array.isArray(e.approvals.from) && !d.value ? (i(), f("p", sc, "Select at least " + U(e.approvals.min) + " distinct principals, or lower the minimum.", 1)) : "group" in e.approvals.from && !e.approvals.from.group ? (i(), f("p", rc, "Choose the group that can approve this state.")) : D("", !0),
        n("label", dc, [
          w[6] || (w[6] = n("span", { class: "work-spacer" }, "Approvals needed", -1)),
          k(s(xt), {
            modelValue: e.approvals.min,
            "onUpdate:modelValue": w[2] || (w[2] = (T) => e.approvals.min = T),
            min: 1,
            required: "",
            useGrouping: !1
          }, null, 8, ["modelValue"])
        ]),
        n("label", uc, [
          w[7] || (w[7] = n("span", { class: "work-spacer" }, "The person who moves the item here cannot approve this visit", -1)),
          k(s(lt), {
            modelValue: e.approvals.prevent_self,
            "onUpdate:modelValue": w[3] || (w[3] = (T) => e.approvals.prevent_self = T),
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
}, Ac = { class: "work-stack" }, Ec = { class: "work-stack work-tight" }, Oc = { class: "work-row" }, Rc = /* @__PURE__ */ he({
  __name: "StateSettings",
  props: {
    state: {},
    process: {},
    draft: {},
    boardId: {}
  },
  emits: ["validity", "kind"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(() => (t.process.transitions ?? []).filter((d) => d.from === "any" || d.from.includes(t.state.id))), r = [{ value: "human", icon: "user" }, { value: "gate", icon: "shield-check" }, { value: "automated", icon: "bolt" }, { value: "parallel", icon: "arrows-split" }];
    function c(d) {
      const m = t.state;
      m.kind = d, delete m.run, delete m.release_when, delete m.regions, delete m.join, delete m.due, (d === "automated" || d === "gate") && delete m.awaiting, d === "automated" && (m.run = { stage: m.id, retry: { max: 1, backoff: "PT1M" } }), d === "gate" && (m.release_when = { approvals: { min: 1, from: { group: "" }, prevent_self: !0 } }), d === "parallel" && (m.regions = [{ id: "region_1", initial: t.process.states.find((u) => u.id !== m.id)?.id ?? "" }], m.join = "all"), l("kind", d);
    }
    const g = [
      { key: "on_pass", label: "If it succeeds, go to" },
      { key: "on_cancel", label: "If declined or canceled, go to" },
      { key: "on_fail", label: "If it fails, go to" }
    ], b = B(() => o.value.map((d) => ({ label: Ke(d) + " → " + fe(t.process.states.find((m) => m.id === d.to)), value: d.id }))), v = B(() => g.map((d) => ({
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
        option: W(({ option: u }) => [
          n("span", fc, [
            k(s(ve), {
              icon: "tabler:" + u.icon
            }, null, 8, ["icon"]),
            n("span", null, U(u.label), 1)
          ])
        ]),
        _: 1
      }, 8, ["model-value", "options"]),
      e.state.kind === "gate" && e.state.release_when ? (i(), f(X, { key: 0 }, [
        m[35] || (m[35] = n("h4", { class: "work-process-group" }, "Approval", -1)),
        e.state.release_when.approvals ? (i(), H(cc, {
          key: 0,
          "board-id": e.boardId,
          approvals: e.state.release_when.approvals,
          onValidity: m[0] || (m[0] = (u) => l("validity", "approvers", u))
        }, null, 8, ["board-id", "approvals"])) : D("", !0),
        k(Me, {
          class: "work-process-options",
          label: "Release options"
        }, {
          default: W(() => [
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
      ], 64)) : D("", !0),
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
          K("Refuse moves over the limit"),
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
      !e.state.kind || e.state.kind === "human" ? (i(), H(Ht, {
        key: 1,
        modelValue: e.state.due,
        "onUpdate:modelValue": m[7] || (m[7] = (u) => e.state.due = u),
        label: "Time allowed in this state",
        onValidity: m[8] || (m[8] = (u, y) => l("validity", y, u))
      }, null, 8, ["modelValue"])) : D("", !0),
      e.state.kind === "automated" && e.state.run ? (i(), f(X, { key: 2 }, [
        m[45] || (m[45] = n("h4", { class: "work-process-group" }, "Automation", -1)),
        n("label", bc, [
          m[38] || (m[38] = K("Run label", -1)),
          k(s(Se), {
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
          m[40] || (m[40] = K("When visits are exhausted", -1)),
          k(s(me), {
            "model-value": e.state.run.on_exhausted,
            "aria-label": "When visits are exhausted",
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            showClear: "",
            options: (e.process.transitions ?? []).filter((u) => !u.auto).map((u) => ({ label: s(Ke)(u), value: u.id })),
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
        e.state.run.retry ? (i(), f(X, { key: 0 }, [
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
        ], 64)) : D("", !0),
        (i(!0), f(X, null, se(v.value, (u) => (i(), f("div", {
          key: u.key,
          class: "work-stack work-tight"
        }, [
          n("label", Vc, [
            K(U(u.label), 1),
            k(s(me), {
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
          u.gap ? (i(), f("small", xc, U(u.gap), 1)) : D("", !0)
        ]))), 128)),
        k(Me, {
          class: "work-disclosure",
          label: "Board automation defaults"
        }, {
          default: W(() => [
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
      ], 64)) : D("", !0),
      e.state.kind === "parallel" && e.state.regions ? (i(), f(X, { key: 3 }, [
        m[52] || (m[52] = n("h4", { class: "work-process-group" }, "Lanes", -1)),
        (i(!0), f(X, null, se(e.state.regions, (u, y) => (i(), f("div", {
          key: y,
          class: "work-process-value work-stack work-tight"
        }, [
          n("div", Tc, [
            n("span", null, "Lane " + U(y + 1), 1),
            m[48] || (m[48] = n("span", { class: "work-spacer" }, null, -1)),
            k(s(Q), {
              severity: "danger",
              text: "",
              size: "small",
              "aria-label": "Remove lane",
              onClick: (p) => e.state.regions.splice(y, 1)
            }, {
              default: W(() => [
                k(s(ve), { icon: "tabler:trash" })
              ]),
              _: 1
            }, 8, ["onClick"])
          ]),
          n("label", Ic, [
            m[49] || (m[49] = K("Starts at", -1)),
            k(s(me), {
              "aria-label": "Lane starts at",
              modelValue: u.initial,
              "onUpdate:modelValue": (p) => u.initial = p,
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              options: e.process.states.filter((p) => p.id !== e.state.id).map((p) => ({ label: s(fe)(p), value: p.id }))
            }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
          ])
        ]))), 128)),
        k(s(Q), {
          label: "Add lane",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: m[23] || (m[23] = (u) => e.state.regions.push({
            id: s(ta)("region", e.state.regions),
            initial: e.process.states.find((y) => y.id !== e.state.id)?.id ?? ""
          }))
        }, {
          icon: W(() => [
            k(s(ve), { icon: "tabler:plus" })
          ]),
          _: 1
        }),
        n("label", Dc, [
          m[50] || (m[50] = K("Finish rule", -1)),
          k(s(me), {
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
        ])) : D("", !0)
      ], 64)) : D("", !0),
      k(Me, {
        class: "work-disclosure",
        label: "Advanced state settings"
      }, {
        default: W(() => [
          n("div", Ac, [
            m[55] || (m[55] = n("h4", { class: "work-process-group" }, "Assignment and conditions", -1)),
            n("label", Ec, [
              m[53] || (m[53] = K("Stage label", -1)),
              k(s(Se), {
                "model-value": e.state.stage,
                "aria-label": "Stage label",
                "onUpdate:modelValue": m[26] || (m[26] = (u) => e.state.stage = u || void 0)
              }, null, 8, ["model-value"])
            ]),
            !e.state.kind || e.state.kind === "human" || e.state.kind === "parallel" ? (i(), f(X, { key: 0 }, [
              n("label", Oc, [
                k(s(lt), {
                  "model-value": !!e.state.awaiting,
                  "aria-label": "Awaiting people",
                  "onUpdate:modelValue": m[27] || (m[27] = (u) => e.state.awaiting = u ? { group: "" } : void 0)
                }, null, 8, ["model-value"]),
                m[54] || (m[54] = K("Awaiting people", -1))
              ]),
              e.state.awaiting ? (i(), H(_u, {
                key: 0,
                modelValue: e.state.awaiting,
                "onUpdate:modelValue": m[28] || (m[28] = (u) => e.state.awaiting = u),
                draft: e.draft,
                "board-id": e.boardId,
                label: "Awaiting",
                onValidity: m[29] || (m[29] = (u) => l("validity", "awaiting", u))
              }, null, 8, ["modelValue", "draft", "board-id"])) : D("", !0)
            ], 64)) : D("", !0),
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
}), Pc = { class: "work-stack work-transition-settings" }, Nc = { class: "work-stack work-tight" }, Mc = { class: "work-row" }, Fc = { key: 0 }, Lc = { class: "work-stack" }, Bc = { class: "work-row" }, zc = { class: "work-row" }, jc = { class: "work-stack work-tight" }, qc = { class: "work-row" }, Wc = { class: "work-stack work-tight" }, Gc = { class: "work-stack work-tight" }, Kc = /* @__PURE__ */ he({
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
        h[13] || (h[13] = K("To state", -1)),
        k(s(me), {
          modelValue: e.transition.to,
          "onUpdate:modelValue": h[0] || (h[0] = (d) => e.transition.to = d),
          "aria-label": "To state",
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          options: e.process.states.map((d) => ({ label: s(fe)(d), value: d.id }))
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
      e.transition.from !== "any" ? (i(), H(pt, {
        key: 0,
        label: "From states",
        options: e.process.states.map((d) => ({ value: d.id, label: s(fe)(d) })),
        modelValue: e.transition.from,
        "onUpdate:modelValue": h[2] || (h[2] = (d) => e.transition.from = d)
      }, null, 8, ["options", "modelValue"])) : D("", !0),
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
      e.guards?.length || e.transition.guards?.length ? (i(), H(pt, {
        key: 1,
        label: "Installed checks",
        options: [...(e.guards ?? []).map((d) => ({ value: d.id, label: d.title })), ...(e.transition.guards ?? []).filter((d) => !e.guards?.some((m) => m.id === d)).map((d) => ({ value: d, label: e.guards ? "Unavailable check" : "Configured check" }))],
        modelValue: e.transition.guards,
        "onUpdate:modelValue": h[6] || (h[6] = (d) => e.transition.guards = d)
      }, null, 8, ["options", "modelValue"])) : D("", !0),
      (i(!0), f(X, null, se(e.guards?.filter((d) => e.transition.guards?.includes(d.id)) ?? [], (d) => (i(), f("p", {
        key: d.id,
        class: "work-muted work-small"
      }, [
        K(U(d.description || d.title + " can stop this transition.") + " ", 1),
        d.reads?.length ? (i(), f("span", Fc, " Checks " + U(d.reads.map((m) => e.draft.fields?.find((u) => u.code === m)?.title || "a configured field").join(", ")) + ".", 1)) : D("", !0)
      ]))), 128)),
      k(Me, {
        class: "work-disclosure",
        label: "Advanced transition settings"
      }, {
        default: W(() => [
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
            (i(!0), f(X, null, se(e.transition.set ?? [], (d, m) => (i(), f("div", {
              key: m,
              class: "work-process-value work-stack work-tight"
            }, [
              n("label", jc, [
                h[17] || (h[17] = K("Field", -1)),
                k(s(me), {
                  modelValue: d.field,
                  "onUpdate:modelValue": (u) => d.field = u,
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  options: e.draft.fields?.map((u) => ({ value: u.code, label: u.title || u.code })) ?? []
                }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
              ]),
              n("div", qc, [
                k(s(me), {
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
                k(s(Q), {
                  text: "",
                  severity: "danger",
                  "aria-label": "Remove value " + (m + 1),
                  onClick: (u) => e.transition.set?.splice(m, 1)
                }, {
                  default: W(() => [
                    k(s(ve), { icon: "tabler:trash" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])
              ]),
              d.copy !== void 0 ? (i(), H(s(me), {
                key: 0,
                modelValue: d.copy,
                "onUpdate:modelValue": (u) => d.copy = u,
                "aria-label": "Copy from field",
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: e.draft.fields?.map((u) => ({ value: u.code, label: u.title || u.code })) ?? []
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])) : d.clear ? D("", !0) : (i(!0), f(X, { key: 1 }, se(e.draft.fields?.filter((u) => u.code === d.field) ?? [], (u) => (i(), H(Go, {
                key: u.code,
                "board-id": e.boardId ?? "",
                field: u,
                modelValue: d.value,
                "onUpdate:modelValue": (y) => d.value = y,
                onValidity: (y) => l("validity", "effect-" + m, y)
              }, null, 8, ["board-id", "field", "modelValue", "onUpdate:modelValue", "onValidity"]))), 128))
            ]))), 128)),
            k(s(Q), {
              label: "Add value",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: o
            }, {
              icon: W(() => [
                k(s(ve), { icon: "tabler:plus" })
              ]),
              _: 1
            }),
            n("label", Wc, [
              h[18] || (h[18] = K("Offer to people", -1)),
              k(s(me), {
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
              h[20] || (h[20] = K("Evaluation order", -1)),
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
}, iv = { class: "work-stack work-tight" }, nv = /* @__PURE__ */ he({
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
    const l = e, o = t, r = j(), c = j(!1), g = j(!1), b = j("");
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
      const T = w ? '[role="combobox"]' : "button";
      r.value?.querySelector(".work-next-transition " + T)?.focus();
    }
    function p(w) {
      !l.selectedTransition || w.defaultPrevented || w.repeat || (w.preventDefault(), o("remove-transition", l.selectedTransition));
    }
    return a({ open: d, close: m, reset: h, editName: u, removeByShortcut: p }), (w, T) => (i(), H(Gl, { name: "work-panel" }, {
      default: W(() => [
        e.selectedState || e.selectedTransition ? (i(), f("aside", {
          key: 0,
          ref_key: "panel",
          ref: r,
          class: "work-process-sideform",
          tabindex: "-1",
          "aria-label": e.selectedState ? "State inspector" : "Transition inspector",
          "aria-keyshortcuts": e.selectedTransition ? "Delete Backspace" : void 0,
          onKeydown: [
            qe(Pe(p, ["self"]), ["delete"]),
            qe(Pe(p, ["self"]), ["backspace"])
          ]
        }, [
          (i(!0), f(X, null, se(e.selectedState ? [e.selectedState] : [], (V) => (i(), f(X, {
            key: V.id
          }, [
            n("header", Jc, [
              c.value ? (i(), H(s(Se), {
                key: 1,
                modelValue: V.name,
                "onUpdate:modelValue": (A) => V.name = A,
                class: "work-process-name",
                "aria-label": "State name",
                onBlur: T[0] || (T[0] = (A) => c.value = !1)
              }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (i(), H(Yl, {
                key: 0,
                class: "work-process-state-title",
                "aria-label": "Rename state",
                onActivate: u
              }, {
                default: W(() => [
                  n("span", null, U(s(fe)(V)), 1)
                ]),
                _: 2
              }, 1024)),
              k(s(Q), {
                severity: "secondary",
                text: "",
                size: "small",
                "aria-label": "Close state editor",
                onClick: m
              }, {
                default: W(() => [
                  k(s(ve), { icon: "tabler:x" })
                ]),
                _: 1
              })
            ]),
            e.insertedRoute ? (i(), f("div", Yc, [
              T[4] || (T[4] = n("p", { class: "work-field-label" }, "New route", -1)),
              n("p", null, U(e.insertedRoute), 1)
            ])) : D("", !0),
            n("p", Xc, U(s(Bi)(V, e.draft)), 1),
            e.processCounts ? (i(), f("p", Zc, U(e.processCounts[V.id] ?? 0) + " " + U(e.processCounts[V.id] === 1 ? "item" : "items") + " currently here", 1)) : D("", !0),
            k(Rc, {
              state: V,
              process: e.process,
              draft: e.draft,
              "board-id": e.boardId,
              onKind: (A) => o("kind", V, A),
              onValidity: (A, O) => o("validity", A.includes("duration:") ? A : e.process.id + ":" + V.id + ":" + A, O)
            }, null, 8, ["state", "process", "draft", "board-id", "onKind", "onValidity"]),
            n("label", Qc, [
              T[5] || (T[5] = K("Phase", -1)),
              k(s(me), {
                "aria-label": "Phase",
                modelValue: V.category,
                "onUpdate:modelValue": (A) => V.category = A,
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: ["triage", "backlog", ...s(Mo)].map((A) => ({ label: s(Nt)(A), value: A }))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
            ]),
            n("div", _c, [
              g.value ? (i(), f(X, { key: 1 }, [
                k(s(me), {
                  modelValue: b.value,
                  "onUpdate:modelValue": T[2] || (T[2] = (A) => b.value = A),
                  "aria-label": "Next state",
                  placeholder: "Choose the next state",
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  options: e.process.states.filter((A) => A !== V).map((A) => ({ label: s(fe)(A), value: A.id }))
                }, null, 8, ["modelValue", "options"]),
                n("div", ev, [
                  k(s(Q), {
                    label: "Add transition",
                    size: "small",
                    disabled: !b.value,
                    onClick: (A) => o("connect", V.id, b.value, s(v))
                  }, null, 8, ["disabled", "onClick"]),
                  k(s(Q), {
                    label: "Cancel",
                    severity: "secondary",
                    text: "",
                    size: "small",
                    onClick: T[3] || (T[3] = (A) => y(!1))
                  })
                ])
              ], 64)) : (i(), H(s(Q), {
                key: 0,
                label: "Add transition",
                severity: "secondary",
                outlined: "",
                size: "small",
                "aria-expanded": "false",
                disabled: e.process.states.length < 2,
                onClick: T[1] || (T[1] = (A) => y(!0))
              }, {
                icon: W(() => [
                  k(s(ve), {
                    icon: "tabler:plus",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled"]))
            ]),
            n("footer", tv, [
              k(s(Q), {
                label: "Remove state",
                severity: "danger",
                text: "",
                size: "small",
                onClick: (A) => o("remove-state", V)
              }, {
                icon: W(() => [
                  k(s(ve), { icon: "tabler:trash" })
                ]),
                _: 1
              }, 8, ["onClick"])
            ])
          ], 64))), 128)),
          (i(!0), f(X, null, se(e.selectedTransition ? [e.selectedTransition] : [], (V) => (i(), f(X, {
            key: V.id
          }, [
            n("header", av, [
              T[6] || (T[6] = n("h3", null, "Transition", -1)),
              k(s(Q), {
                type: "button",
                label: "Remove transition",
                severity: "danger",
                text: "",
                size: "small",
                onClick: (A) => o("remove-transition", V)
              }, {
                icon: W(() => [
                  k(s(ve), { icon: "tabler:trash" })
                ]),
                _: 1
              }, 8, ["onClick"]),
              k(s(Q), {
                severity: "secondary",
                text: "",
                size: "small",
                "aria-label": "Close transition editor",
                onClick: m
              }, {
                default: W(() => [
                  k(s(ve), { icon: "tabler:x" })
                ]),
                _: 1
              })
            ]),
            n("p", lv, U(V.from === "any" ? "Any state" : V.from.map((A) => s(fe)(e.process.states.find((O) => O.id === A))).join(", ")) + " → " + U(s(fe)(e.process.states.find((A) => A.id === V.to))), 1),
            k(ri, {
              transition: V,
              process: e.process,
              draft: e.draft,
              guards: e.guards
            }, null, 8, ["transition", "process", "draft", "guards"]),
            e.error ? (i(), f("p", ov, U(e.error), 1)) : D("", !0),
            n("label", iv, [
              T[7] || (T[7] = K("Name", -1)),
              k(s(Se), {
                modelValue: V.name,
                "onUpdate:modelValue": (A) => V.name = A,
                placeholder: s(Ke)(V),
                "aria-label": "Transition name"
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            k(Kc, {
              transition: V,
              process: e.process,
              draft: e.draft,
              "board-id": e.boardId,
              guards: e.guards,
              onValidity: (A, O) => o("validity", e.process.id + ":transition-" + V.id + ":" + A, O)
            }, null, 8, ["transition", "process", "draft", "board-id", "guards", "onValidity"])
          ], 64))), 128))
        ], 40, Hc)) : D("", !0)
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
}, mv = { class: "work-stack work-tight" }, pv = { class: "work-dialog-actions" }, gv = /* @__PURE__ */ he({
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
    const t = e, l = a, o = tl(ll, void 0), r = B(() => t.draft.processes ?? []), c = j(!1), g = j(""), b = j(""), v = j(""), h = j("Map");
    we(() => t.createForItemType, (S, $) => {
      !S && !$ || (g.value = "", c.value = !!S);
    }, { immediate: !0 });
    const d = j(), m = j(), u = j(), y = j(), p = j(), w = j(), T = /* @__PURE__ */ new WeakMap(), V = B(() => r.value.find((S) => S.id === b.value) ?? r.value[0]), A = B(() => {
      const S = d.value, $ = V.value, N = S && T.get(S);
      if (!S || !$ || !N) return;
      const { entry: F, continuation: I } = N;
      if (!$.transitions?.includes(F) || F.to !== S.id) return;
      const P = [
        F.from === "any" ? "Any state" : F.from.map((E) => fe($.states.find((M) => M.id === E))).join(", "),
        fe(S)
      ];
      return I && $.transitions.includes(I) && (I.from === "any" || I.from.includes(S.id)) && P.push(fe($.states.find((E) => E.id === I.to))), P.join(" → ");
    }), O = j(!1);
    function G(S) {
      O.value = !0, h.value = S;
    }
    function le() {
      !O.value && y.value?.clientWidth && (h.value = y.value.clientWidth < 480 && (V.value?.states.length ?? 0) > 6 ? "List" : "Map");
    }
    let Z;
    Sa(() => {
      le(), y.value && typeof ResizeObserver < "u" && (Z = new ResizeObserver(le), Z.observe(y.value));
    }), wt(() => Z?.disconnect()), we(V, () => {
      O.value = !1, le();
    });
    function ie() {
      p.value?.reset(), d.value = void 0, m.value = void 0, v.value = "";
    }
    function re() {
      const S = o?.selected.value;
      S?.startsWith("workflow/") && o?.choose("workflow", S.slice(9), !1), ie();
    }
    function de() {
      h.value === "Map" ? u.value?.focus() : w.value?.focus();
    }
    function ce(S, $) {
      d.value = S, m.value = void 0, v.value = "", V.value && o?.choose("workflow", V.value.id + ".state." + S.id, !0), p.value?.open($);
    }
    function ae(S, $) {
      m.value = S, d.value = void 0, v.value = "", V.value && o?.choose("workflow", V.value.id + ".transition." + S.id, !0), p.value?.open($);
    }
    we([V, h], ie), we([() => o?.selected.value, r], async ([S], $) => {
      if (!S?.startsWith("workflow/")) {
        $?.[0]?.startsWith("workflow/") && ie();
        return;
      }
      const [N, F, I] = S.slice(9).split("."), P = r.value.find((R) => R.id === N);
      if (!P || V.value !== P && (b.value = P.id, await mt(), o?.selected.value !== S))
        return;
      const E = F === "state" ? P.states.find((R) => R.id === I) : void 0, M = F === "transition" ? P.transitions?.find((R) => R.id === I) : void 0;
      E === d.value && M === m.value || (ie(), d.value = E, m.value = M);
    }, { immediate: !0, flush: "post" });
    const L = B(() => {
      if (!t.counts || !V.value) return;
      const S = t.countTypes?.filter(($) => $.process === V.value?.id) ?? [];
      return Object.fromEntries(V.value.states.map(($) => [
        $.id,
        S.reduce((N, F) => N + (t.counts?.[F.id]?.[$.id] ?? 0), 0)
      ]));
    }), ee = B(() => (t.guards ?? []).filter((S) => t.draft.plugins?.some(($) => $.use === S.plugin))), z = B(() => Object.keys(t.draft.policy?.wip ?? {}).filter((S) => !r.value.some(($) => $.states.some((N) => N.id === S))));
    function te() {
      const S = g.value.trim();
      if (!S) return;
      const $ = S.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "process", N = (/^[a-z]/.test($) ? $ : "process_" + $).slice(0, 40), F = r.value.some((I) => I.id === N) ? ta(N, r.value) : N;
      (t.draft.processes ??= []).push({ id: F, name: S, initial: "todo", states: [{ id: "todo", name: "To do", category: "unstarted" }], transitions: [] }), b.value = F, g.value = "", c.value = !1, l("created", F);
    }
    function be() {
      c.value = !1, l("cancel-creation");
    }
    async function Te(S, $) {
      const N = { id: ta("state", S.states), name: "New state", category: "started" }, F = Ba(S), I = F.at(-1), P = d.value ?? (I?.category === "completed" ? F.at(-2) : I), E = P ? S.states.indexOf(P) : -1, M = P ? E + 1 : S.states.length, R = P && S.transitions?.filter((ue) => ue.from !== "any" && ue.from.length === 1 && ue.from[0] === P.id && !vo(S, ue).length), J = R?.find((ue) => ue.default) ?? R?.find((ue) => S.states.findIndex((Fe) => Fe.id === ue.to) > E);
      S.states.splice(M, 0, N);
      const Ve = S.states[M];
      if (P && P.category !== "completed" && P.category !== "canceled") {
        const ue = S.transitions ??= [], Fe = J?.auto === !0 && J.default === !0, Ze = {
          id: ta("transition", ue),
          name: "Continue",
          from: [J ? Ve.id : P.id],
          to: J?.to ?? Ve.id,
          ...Fe ? { auto: !0, default: !0 } : {}
        };
        J && (J.to = Ve.id), ue.push(Ze);
        const It = ue[ue.length - 1];
        T.set(Ve, { entry: J ?? It, continuation: J ? It : void 0, automatic: Fe });
      }
      ce(Ve, $), await p.value?.editName();
    }
    function De(S, $) {
      const N = T.get(S), F = N?.continuation;
      !F || N.automatic || F.from === "any" || F.from.length !== 1 || F.from[0] !== S.id || ($ === "gate" ? (F.auto = !0, F.default = !0) : (delete F.auto, delete F.default));
    }
    function Ue(S, $, N) {
      const F = V.value;
      if (!F || !$ || S === $) return;
      const I = F.transitions ??= [], P = `to_${$}`;
      let E = P.slice(0, 40), M = 2;
      for (; I.some((J) => J.id === E); ) {
        const J = `_${M++}`;
        E = P.slice(0, 40 - J.length) + J;
      }
      const R = { id: E, name: `To ${fe(F.states.find((J) => J.id === $)).toLowerCase()}`, from: [S], to: $ };
      I.push(R), ae(R, N);
    }
    function Oe(S, $) {
      const N = d.value ?? S.states.find((P) => P.id === S.initial) ?? S.states[0], F = S.states.find((P) => P.id !== N?.id);
      if (!N || !F) return;
      const I = { id: ta("transition", S.transitions ?? []), name: "To " + fe(F), from: [N.id], to: F.id };
      (S.transitions ??= []).push(I), ae(I, $);
    }
    async function ye(S) {
      const $ = V.value, N = $?.transitions?.indexOf(S) ?? -1;
      if (!$ || N < 0) return;
      const F = vo($, S);
      if (F.length) {
        v.value = `Used by ${F.join(", ")}. Update those references first.`;
        return;
      }
      $.transitions.splice(N, 1), ie(), await mt(), de();
    }
    function C(S, $) {
      const N = zi(S, $);
      if (N.length) {
        v.value = `${fe($)} is used by ${N.join(", ")}. Update these references first.`;
        return;
      }
      S.states.splice(S.states.indexOf($), 1), p.value?.close();
    }
    async function x(S) {
      const $ = t.draft.item_types?.filter((F) => F.process === S.id).map((F) => F.title || "Untitled item type") ?? [];
      if ($.length) {
        v.value = `Used by ${$.join(", ")}. Choose a different workflow for those item types first.`;
        return;
      }
      const N = await t.guardRemoval?.("processes", S.id);
      if (N) {
        v.value = N;
        return;
      }
      Ta(t.draft, "processes", S.id), b.value = "", ie();
    }
    return (S, $) => (i(), f("section", {
      ref_key: "editor",
      ref: y,
      class: "work-process-editor work-stack",
      "aria-label": "Workflow editor",
      onKeydown: $[17] || ($[17] = qe((N) => (d.value || m.value) && p.value?.close(), ["esc"]))
    }, [
      v.value && !m.value ? (i(), f("p", sv, U(v.value), 1)) : D("", !0),
      (i(!0), f(X, null, se(e.issues?.filter((N) => N.code === "process " + V.value?.id) ?? [], (N) => (i(), f("p", {
        key: N.what + N.detail,
        class: "work-error work-small",
        role: "alert"
      }, U(s(al)(N)) + " · " + U(N.what), 1))), 128)),
      V.value ? (i(), f("div", {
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
          r.value.length > 1 ? (i(), H(s(me), {
            key: 0,
            "model-value": V.value.id,
            "aria-label": "Workflow",
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            options: r.value.map((N) => ({ label: N.name || "Untitled workflow", value: N.id })),
            "onUpdate:modelValue": $[0] || ($[0] = (N) => b.value = N)
          }, null, 8, ["model-value", "options"])) : (i(), f("strong", rv, U(V.value.name || "Untitled workflow"), 1)),
          k(s(Q), {
            label: "Add state",
            severity: "secondary",
            outlined: "",
            onClick: $[1] || ($[1] = (N) => Te(V.value, N.currentTarget))
          }, {
            icon: W(() => [
              k(s(ve), { icon: "tabler:plus" })
            ]),
            _: 1
          }),
          k(s(Q), {
            label: "Add transition",
            severity: "secondary",
            outlined: "",
            disabled: V.value.states.length < 2,
            onClick: $[2] || ($[2] = (N) => Oe(V.value, N.currentTarget))
          }, null, 8, ["disabled"]),
          k(s(me), {
            modelValue: V.value.initial,
            "onUpdate:modelValue": $[3] || ($[3] = (N) => V.value.initial = N),
            "aria-label": "Starts in " + s(fe)(V.value.states.find((N) => N.id === V.value.initial)),
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            options: V.value.states.map((N) => ({ label: s(fe)(N), value: N.id }))
          }, {
            value: W(() => [
              n("span", dv, "Starts in " + U(s(fe)(V.value.states.find((N) => N.id === V.value.initial))), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "aria-label", "options"]),
          $[18] || ($[18] = n("span", { class: "work-spacer" }, null, -1)),
          h.value === "Map" ? (i(), f("div", uv, [
            k(s(Q), {
              label: "Fit",
              title: "Fit the map to a readable width",
              text: "",
              severity: "secondary",
              size: "small",
              onClick: $[4] || ($[4] = (N) => u.value?.fit())
            }, {
              icon: W(() => [
                k(s(ve), { icon: "tabler:arrows-maximize" })
              ]),
              _: 1
            }),
            h.value === "Map" ? (i(), H(s(Q), {
              key: 0,
              "aria-label": "Zoom out",
              title: "Zoom out",
              text: "",
              severity: "secondary",
              size: "small",
              onClick: $[5] || ($[5] = (N) => u.value?.zoomOut())
            }, {
              default: W(() => [
                k(s(ve), { icon: "tabler:minus" })
              ]),
              _: 1
            })) : D("", !0),
            h.value === "Map" ? (i(), H(s(Q), {
              key: 1,
              "aria-label": "Zoom in",
              title: "Zoom in",
              text: "",
              severity: "secondary",
              size: "small",
              onClick: $[6] || ($[6] = (N) => u.value?.zoomIn())
            }, {
              default: W(() => [
                k(s(ve), { icon: "tabler:plus" })
              ]),
              _: 1
            })) : D("", !0)
          ])) : D("", !0),
          k(s(Jl), {
            "model-value": h.value,
            "onUpdate:modelValue": G,
            options: ["Map", "List"],
            "allow-empty": !1,
            "aria-label": "Workflow layout"
          }, null, 8, ["model-value"]),
          k(s(Q), {
            label: "New process",
            "aria-label": "New process",
            text: "",
            severity: "secondary",
            onClick: $[7] || ($[7] = (N) => c.value = !0)
          }, {
            icon: W(() => [
              k(s(ve), { icon: "tabler:plus" })
            ]),
            _: 1
          })
        ], 512),
        h.value === "Map" ? (i(), H(Qd, {
          key: 0,
          ref_key: "graph",
          ref: u,
          process: V.value,
          draft: e.draft,
          "fit-on-open": "",
          "selected-state": d.value,
          "selected-transition": m.value,
          onState: ce,
          onTransition: ae,
          onRemoveTransition: $[8] || ($[8] = (N) => p.value?.removeByShortcut(N)),
          onConnect: Ue,
          onClear: $[9] || ($[9] = (N) => p.value?.close())
        }, null, 8, ["process", "draft", "selected-state", "selected-transition"])) : (i(), H(Vu, {
          key: 1,
          process: V.value,
          draft: e.draft,
          guards: ee.value,
          "selected-state": d.value,
          "selected-transition": m.value,
          counts: L.value,
          onState: ce,
          onTransition: ae,
          onRemoveState: $[10] || ($[10] = (N) => C(V.value, N)),
          onRemoveTransition: ye
        }, null, 8, ["process", "draft", "guards", "selected-state", "selected-transition", "counts"])),
        k(nv, {
          ref_key: "inspector",
          ref: p,
          process: V.value,
          draft: e.draft,
          "board-id": e.boardId,
          guards: ee.value,
          error: v.value,
          "selected-state": d.value,
          "selected-transition": m.value,
          "inserted-route": A.value,
          "process-counts": L.value,
          onClose: re,
          onFocusEditor: de,
          onKind: De,
          onConnect: Ue,
          onRemoveState: $[11] || ($[11] = (N) => C(V.value, N)),
          onRemoveTransition: ye,
          onValidity: $[12] || ($[12] = (N, F) => l("validity", N, F))
        }, null, 8, ["process", "draft", "board-id", "guards", "error", "selected-state", "selected-transition", "inserted-route", "process-counts"])
      ], 2)) : (i(), H(s(Q), {
        key: 2,
        label: "New process",
        severity: "secondary",
        outlined: "",
        onClick: $[13] || ($[13] = (N) => c.value = !0)
      }, {
        icon: W(() => [
          k(s(ve), { icon: "tabler:plus" })
        ]),
        _: 1
      })),
      V.value ? (i(), H(Me, {
        key: 3,
        class: "work-disclosure",
        label: "Advanced workflow settings"
      }, {
        default: W(() => [
          n("div", cv, [
            k(Me, {
              class: "work-small",
              label: "Technical details"
            }, {
              default: W(() => [...$[19] || ($[19] = [
                n("p", null, [
                  K("Workflow definitions are "),
                  n("code", null, "processes"),
                  K(" in "),
                  n("code", null, "WorkGetSchema"),
                  K(" and "),
                  n("code", null, "WorkApplySchema"),
                  K(".")
                ], -1)
              ])]),
              _: 1
            }),
            n("label", vv, [
              $[20] || ($[20] = K("Workflow name", -1)),
              k(s(Se), {
                modelValue: V.value.name,
                "onUpdate:modelValue": $[14] || ($[14] = (N) => V.value.name = N),
                "aria-label": "Workflow name"
              }, null, 8, ["modelValue"])
            ]),
            z.value.length ? (i(), f("p", fv, "Some item limits belong to removed states.")) : D("", !0),
            (i(!0), f(X, null, se(z.value, (N, F) => (i(), H(s(Q), {
              key: N,
              label: "Clear limit for removed state " + (F + 1),
              severity: "secondary",
              text: "",
              onClick: (I) => delete e.draft.policy.wip[N]
            }, null, 8, ["label", "onClick"]))), 128)),
            k(s(Q), {
              label: "Remove workflow",
              severity: "danger",
              text: "",
              size: "small",
              onClick: $[15] || ($[15] = (N) => x(V.value))
            })
          ])
        ]),
        _: 1
      })) : D("", !0),
      k(Ul, {
        visible: c.value,
        "return-focus": e.creationOpener,
        label: "New process",
        onClose: be
      }, {
        default: W(() => [
          n("form", {
            class: "work-dialog-box",
            "aria-label": "New process",
            onSubmit: Pe(te, ["stop", "prevent"])
          }, [
            $[22] || ($[22] = n("h2", null, "New process", -1)),
            n("label", mv, [
              $[21] || ($[21] = K("Name", -1)),
              k(s(Se), {
                modelValue: g.value,
                "onUpdate:modelValue": $[16] || ($[16] = (N) => g.value = N),
                "aria-label": "New process name",
                autofocus: "",
                required: ""
              }, null, 8, ["modelValue"])
            ]),
            n("div", pv, [
              k(s(Q), {
                label: "Cancel",
                severity: "secondary",
                outlined: "",
                onClick: be
              }),
              k(s(Q), {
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
}, yv = { class: "work-row" }, kv = /* @__PURE__ */ he({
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
      (i(!0), f(X, null, se(e.removed, ({ process: o, state: r, count: c }) => (i(), f("label", {
        key: o.id + "/" + r.id,
        class: "work-stack work-tight"
      }, [
        K(" Move " + U(a(c)) + " from " + U(s(fe)(r)) + " to ", 1),
        k(s(me), {
          disabled: e.disabled,
          "model-value": o.map?.[r.id],
          "aria-label": "Move items from " + s(fe)(r) + " to",
          placeholder: "Choose a state",
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          options: o.states.map((g) => ({ label: s(fe)(g), value: g.id })),
          "onUpdate:modelValue": (g) => t.$emit("destination", o, r.id, g)
        }, null, 8, ["disabled", "model-value", "aria-label", "options", "onUpdate:modelValue"])
      ]))), 128)),
      e.renamed.length ? (i(), f("div", bv, [
        (i(!0), f(X, null, se(e.renamed, ({ process: o, state: r, count: c, name: g }) => (i(), f("p", {
          key: o.id + "/" + r.id
        }, [
          K(U(s(fe)(r)) + " becomes ", 1),
          n("strong", null, U(g), 1),
          K(" for " + U(a(c)) + ". ", 1)
        ]))), 128)),
        n("label", yv, [
          k(s(Rt), {
            binary: "",
            "model-value": e.confirmed,
            disabled: e.disabled,
            "onUpdate:modelValue": l[0] || (l[0] = (o) => t.$emit("update:confirmed", o))
          }, null, 8, ["model-value", "disabled"]),
          l[1] || (l[1] = K(" Keep these items in their renamed states ", -1))
        ])
      ])) : D("", !0)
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
}, Mv = /* @__PURE__ */ he({
  __name: "RelationsEditor",
  props: {
    draft: {},
    guardRemoval: { type: Function }
  },
  setup(e) {
    const a = e, t = B(() => a.draft.relation_types ?? []), l = B(() => (a.draft.item_types ?? []).map((y) => ({ value: y.id, label: y.title || Ee(y.id) })));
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
    const v = j(""), h = j(!1);
    function d(y) {
      const p = y.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""), w = (/^[a-z]/.test(p) ? p : "link_" + (p || "new")).slice(0, 40);
      let T = w, V = 2;
      for (; t.value.some((A) => A.id === T); ) {
        const A = "_" + V++;
        T = w.slice(0, 40 - A.length) + A;
      }
      return T;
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
      v.value ? (i(), f("p", $v, U(v.value), 1)) : D("", !0),
      k(Ya, {
        columns: "relations",
        count: t.value.length
      }, {
        default: W(() => [
          (i(!0), f(X, null, se(t.value, (w, T) => (i(), H(Ja, {
            "route-section": "links",
            "route-id": w.id,
            title: w.outward || s(Ee)(w.id),
            kind: w.symmetric ? "Same both ways" : "Different each way",
            key: T,
            class: "work-stack"
          }, xa({
            actions: W(() => [
              k(s(Q), {
                severity: "secondary",
                text: "",
                disabled: h.value,
                onClick: (V) => u(w.id),
                "aria-label": "Remove link type",
                size: "small"
              }, {
                default: W(() => [
                  k(s(ve), {
                    icon: "tabler:trash",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            default: W(() => [
              n("div", xv, [
                n("label", Cv, [
                  p[0] || (p[0] = K("Shown on this item ", -1)),
                  k(s(Se), {
                    modelValue: w.outward,
                    "onUpdate:modelValue": (V) => w.outward = V,
                    "aria-label": "Shown on this item"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                w.symmetric ? D("", !0) : (i(), f("label", Sv, [
                  p[1] || (p[1] = K("Shown on the other item ", -1)),
                  k(s(Se), {
                    modelValue: w.inward,
                    "onUpdate:modelValue": (V) => w.inward = V,
                    "aria-label": "Shown on the other item"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])),
                n("label", Tv, [
                  p[2] || (p[2] = K("Links allowed ", -1)),
                  k(s(me), {
                    "model-value": w.cardinality ?? "many",
                    "onUpdate:modelValue": (V) => w.cardinality = V,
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
                    "onUpdate:modelValue": (V) => w.symmetric = V,
                    disabled: !!(w.from_types?.length || w.to_types?.length),
                    "aria-label": "Same meaning in both directions",
                    binary: ""
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                  p[3] || (p[3] = K("Same meaning in both directions ", -1))
                ])
              ]),
              w.from_types?.length || w.to_types?.length ? (i(), f("p", Dv, " Clear the source and target types to use the same meaning in both directions. ")) : D("", !0),
              w.symmetric ? D("", !0) : (i(), f("div", Uv, [
                p[5] || (p[5] = n("p", { class: "work-muted work-small" }, "Leave either end empty to allow any item type there.", -1)),
                n("div", Av, [
                  k(pt, {
                    label: "Source item types",
                    options: l.value,
                    "model-value": w.from_types,
                    "onUpdate:modelValue": (V) => o(w, "from_types", V)
                  }, null, 8, ["options", "model-value", "onUpdate:modelValue"]),
                  k(pt, {
                    label: "Target item types",
                    options: l.value,
                    "model-value": g(w),
                    "onUpdate:modelValue": (V) => o(w, "to_types", [...V, ...b(w)])
                  }, null, 8, ["options", "model-value", "onUpdate:modelValue"])
                ]),
                k(Me, {
                  class: "work-disclosure",
                  label: "Peer board target types"
                }, {
                  default: W(() => [
                    p[4] || (p[4] = n("p", { class: "work-muted work-small" }, "Enter a type ID to allow that type from a peer board.", -1)),
                    b(w).length ? (i(), f("div", Ev, [
                      (i(!0), f(X, null, se(b(w), (V) => (i(), H(s(Q), {
                        key: V,
                        severity: "secondary",
                        text: "",
                        size: "small",
                        label: V + " ×",
                        "aria-label": "Remove target type " + V,
                        onClick: (A) => o(w, "to_types", w.to_types?.filter((O) => O !== V) ?? [])
                      }, null, 8, ["label", "aria-label", "onClick"]))), 128))
                    ])) : D("", !0),
                    k(Ca, {
                      action: "Add target type",
                      label: "Target type ID",
                      maxlength: 40,
                      validate: (V) => r(w, V),
                      onAdd: (V) => c(w, V)
                    }, null, 8, ["validate", "onAdd"])
                  ]),
                  _: 2
                }, 1024)
              ])),
              k(Me, {
                class: "work-disclosure",
                label: "Advanced link settings"
              }, {
                default: W(() => [
                  n("label", Ov, [
                    p[6] || (p[6] = K("Identifier ", -1)),
                    k(s(Se), {
                      modelValue: w.id,
                      "onUpdate:modelValue": (V) => w.id = V,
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
                K(" " + U(w.outward || "relates to") + " ", 1),
                p[8] || (p[8] = n("strong", null, "another item", -1)),
                !w.symmetric && w.inward && w.inward !== w.outward ? (i(), f("span", Pv, " · reverse: " + U(w.inward), 1)) : D("", !0)
              ])
            ]),
            _: 2
          }, [
            !w.symmetric && w.inward && w.inward !== w.outward ? {
              name: "usage",
              fn: W(() => [
                n("span", Vv, U(w.inward), 1)
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["route-id", "title", "kind"]))), 128)),
          t.value.length ? D("", !0) : (i(), f("p", Nv, "No link types yet. Add one to connect related work.")),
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
}, jv = { class: "kx-settings-group-list" }, Sl = /* @__PURE__ */ he({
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
        }, U(e.title), 9, Bv),
        e.count !== void 0 ? (i(), f("span", zv, U(e.count), 1)) : D("", !0)
      ])) : D("", !0),
      n("div", jv, [
        ze(t.$slots, "default")
      ])
    ], 8, Fv));
  }
}), qv = { class: "kx-settings-item-head" }, Wv = { class: "kx-settings-item-main" }, Gv = { class: "kx-settings-item-line" }, Kv = { class: "kx-settings-item-title" }, Hv = {
  key: 0,
  class: "kx-settings-item-desc"
}, Jv = {
  key: 1,
  class: "kx-settings-item-meta"
}, Yv = { class: "kx-settings-item-actions" }, Xv = ["aria-expanded", "aria-controls", "aria-label"], Zv = ["id", "inert"], Qv = { class: "kx-settings-item-clip" }, _v = { class: "kx-settings-item-body" }, Tl = /* @__PURE__ */ he({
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
    const a = e, t = ql(e, "open"), l = Eo(), o = gt(), r = j(t.value);
    return we(t, (c) => {
      c && (r.value = !0);
    }), (c, g) => (i(), f("article", {
      class: dt(["kx-settings-item", { "kx-settings-item-open": t.value && s(l).default }])
    }, [
      n("div", qv, [
        n("div", Wv, [
          n("div", Gv, [
            n("h3", Kv, U(e.title), 1),
            ze(c.$slots, "status")
          ]),
          e.description ? (i(), f("p", Hv, U(e.description), 1)) : D("", !0),
          s(l).meta ? (i(), f("p", Jv, [
            ze(c.$slots, "meta")
          ])) : D("", !0)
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
            n("span", null, U(e.expandLabel || "Details"), 1),
            k(s(ve), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            })
          ], 8, Xv)) : D("", !0),
          ze(c.$slots, "actions")
        ])
      ]),
      s(l).default ? (i(), H(Gl, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: W(() => [
          r.value || a.keepMounted ? vt((i(), f("div", {
            key: 0,
            id: s(o),
            inert: !t.value,
            class: "kx-settings-item-panel"
          }, [
            n("div", Qv, [
              n("div", _v, [
                ze(c.$slots, "default")
              ])
            ])
          ], 8, Zv)), [
            [Vt, t.value]
          ]) : D("", !0)
        ]),
        _: 3
      })) : D("", !0)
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
}, Uf = { class: "work-stack work-tight" }, Af = { key: 0 }, Ef = { key: 1 }, Of = { key: 2 }, Rf = { key: 3 }, Io = /* @__PURE__ */ he({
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
    const t = e, l = a, o = j(""), r = j(""), c = j(""), g = j({}), b = tl(ll, void 0), v = j(/* @__PURE__ */ new Set()), h = j({}), d = zo("wc-schema-form"), m = j({}), u = { Enabled: "success", Available: "secondary", "Setting up": "info", "Update pending": "info", "Catching up": "info", "Turns on when applied": "info", "Turns off when applied": "info" }, y = B(() => t.options.map((I) => {
      const P = ee(I.plugin), E = tf(I, P), M = te(I.plugin), R = P?.active === !0, J = M && v.value.has(I.plugin) ? "Needs configuration" : M !== R ? M ? "Turns on when applied" : "Turns off when applied" : E?.status ?? (R ? P.lifecycle.state === "stale" ? "Update pending" : P.lifecycle.state !== "ready" ? "Setting up" : L(P) ? "Catching up" : "Enabled" : "Available"), Ve = u[J] ?? (E?.kind === "missing" || E?.kind === "manifest" ? "danger" : "warn"), ue = I.installed === !1 ? "Unavailable plugin" : I.title || "Unnamed plugin", Fe = M && ae(I) && E?.kind !== "manifest" && E?.kind !== "missing", Ze = de(I.plugin).length > 0 && (M || R);
      return { plugin: I, current: P, issue: E, chosen: M, enabled: R, status: J, severity: Ve, title: ue, configurable: Fe, filtered: Ze, needs: ie(I), usedBy: re(I.plugin) };
    })), p = B(() => af(y.value, (I) => I.plugin.category, (I) => I.enabled)), w = B(() => !!o.value || t.disabled), T = B(() => w.value || t.activationLocked), V = {}, A = B(() => JSON.stringify({
      board_item_types: (t.draft.item_types ?? []).map((I) => ({ value: I.id, label: I.title || Ee(I.id) }))
    }));
    we(() => y.value.some((I) => I.configurable), (I) => {
      I && d.load();
    }, { immediate: !0 });
    const O = B(() => {
      const I = t.filters;
      return I ? (t.draft.scopes ?? []).filter((P) => !I.some((E) => E.id === P && t.options.some((M) => M.plugin === E.plugin))) : [];
    }), G = B(() => t.draft.plugins?.filter((I) => !t.options.some((P) => P.plugin === I.use)) ?? []), le = B(() => !t.activationLocked && y.value.some((I) => I.chosen !== I.enabled));
    function Z(I) {
      return t.options.find((P) => P.plugin === I)?.title || "Another plugin";
    }
    function ie(I) {
      return I.requires.map(Z);
    }
    function re(I) {
      return [
        ...t.pack?.requires.includes(I) ? [t.pack.title] : [],
        ...t.options.filter((P) => P.requires.includes(I) && te(P.plugin)).map((P) => P.title || "Another plugin")
      ];
    }
    function de(I) {
      return (t.filters ?? []).filter((P) => P.plugin === I);
    }
    function ce(I, P) {
      const E = new Set(de(I).map((J) => J.id)), M = t.draft.scopes ?? [], R = [...M.filter((J) => !E.has(J)), ...P];
      (R.length !== M.length || R.some((J) => !M.includes(J))) && (t.draft.scopes = R);
    }
    function ae(I) {
      return !!I.config_schema && Hl(I.config_schema).length > 0;
    }
    function L(I) {
      return Object.values(I.projections).some((P) => !P.parked && (P.bootstrapping || P.last_seq < t.schema.as_of));
    }
    function ee(I) {
      return t.schema.plugins?.find((P) => P.plugin === I);
    }
    function z(I) {
      return ee(I)?.active === !0;
    }
    function te(I) {
      return t.draft.plugins?.some((P) => P.use === I) === !0;
    }
    function be(I, P) {
      return g.value[I] ?? !!P;
    }
    function Te(I, P) {
      g.value[I] = P, b?.choose("plugins", I, P);
    }
    we(() => b?.selected.value, (I, P) => {
      for (const [E, M] of [[P, !1], [I, !0]])
        E?.startsWith("plugins/") && (g.value[E.slice(8)] = M);
    }, { immediate: !0 });
    function De(I, P) {
      const E = t.draft.plugins ?? [];
      P && !te(I) && (t.draft.plugins = [...E, { use: I }], t.options.some((M) => M.plugin === I && ae(M)) && Te(I, !0)), P || (t.draft.plugins = E.filter((M) => M.use !== I), delete t.configs[I], v.value.delete(I), l("validity", I, !0), ce(I, []));
    }
    function Ue(I, P) {
      De(I, !1), l("review", P.currentTarget);
    }
    function Oe(I) {
      return t.configs[I] ?? ee(I)?.config ?? V;
    }
    function ye(I, P) {
      c.value = "", t.configs[I] = P;
    }
    function C(I) {
      delete t.configs[I], h.value[I] = (h.value[I] ?? 0) + 1;
    }
    function x(I, P) {
      m.value[I.plugin] = ji(I.config_schema ?? {}, P.errors), S(I.plugin, P.valid);
    }
    function S(I, P) {
      P ? v.value.delete(I) : v.value.add(I), l("validity", I, P || !te(I) || z(I) && !t.configs[I]);
    }
    function $(I) {
      for (const P of Object.values(ee(I)?.projections ?? {})) {
        const E = ao(P);
        if (E) return E;
      }
    }
    async function N(I) {
      await Bo.confirm({
        header: "Reset background updates?",
        message: "The plugin rebuilds its data from current items or replays retained events.",
        acceptLabel: "Reset background updates",
        rejectLabel: "Cancel"
      }) && await F(I);
    }
    async function F(I) {
      if (!w.value) {
        o.value = I, r.value = "", c.value = "";
        try {
          await Jt.configure(t.boardId, I), c.value = "Plugin recovery started.", l("configured");
        } catch (P) {
          r.value = rt(P, "Could not recover the plugin.");
        } finally {
          o.value = "";
        }
      }
    }
    return (I, P) => (i(), f("section", lf, [
      r.value ? (i(), f("div", of, U(r.value), 1)) : D("", !0),
      c.value ? (i(), f("p", nf, U(c.value), 1)) : D("", !0),
      le.value ? (i(), f("p", sf, "Plugin changes take effect after you review and apply them.")) : D("", !0),
      !e.options.length && !e.pack ? (i(), f("p", rf, "No installed plugins are visible to you.")) : D("", !0),
      e.pack ? (i(), H(Sl, {
        key: 4,
        title: "Pack",
        count: 1
      }, {
        default: W(() => [
          k(Tl, {
            title: e.pack.title,
            description: e.pack.description,
            "expand-label": "Details",
            open: be("pack", !1),
            "onUpdate:open": P[1] || (P[1] = (E) => g.value.pack = E)
          }, xa({
            status: W(() => [
              k(s(Xe), {
                class: "kx-tag-sm work-plugin-state",
                severity: e.pack.outdated ? "info" : "success",
                value: e.pack.outdated ? "Update available" : "Installed"
              }, null, 8, ["severity", "value"])
            ]),
            default: W(() => [
              P[7] || (P[7] = n("p", { class: "work-muted work-small" }, "The pack set up this board’s item types, workflow and views. Turning off a plugin it needs can remove parts of that setup.", -1)),
              k(Me, {
                class: "work-disclosure work-small",
                label: "Technical details"
              }, {
                default: W(() => [
                  n("dl", df, [
                    n("div", null, [
                      P[4] || (P[4] = n("dt", null, "Pack ID", -1)),
                      n("dd", null, [
                        n("code", null, U(e.pack.id), 1)
                      ])
                    ]),
                    e.pack.version ? (i(), f("div", uf, [
                      P[5] || (P[5] = n("dt", null, "Installed version", -1)),
                      n("dd", null, U(e.pack.version), 1)
                    ])) : D("", !0),
                    P[6] || (P[6] = n("div", null, [
                      n("dt", null, "Pack tools"),
                      n("dd", null, [
                        n("code", null, "WorkPackPlan"),
                        K(", "),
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
              fn: W(() => [
                K("Needs " + U(s(Il)(e.pack.requires.map(Z))), 1)
              ]),
              key: "0"
            } : void 0,
            e.pack.outdated ? {
              name: "actions",
              fn: W(() => [
                k(s(Q), {
                  label: "Review update",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  disabled: !e.pack.canUpgrade,
                  title: e.pack.upgradeReason,
                  onClick: P[0] || (P[0] = (E) => l("upgrade"))
                }, null, 8, ["disabled", "title"])
              ]),
              key: "1"
            } : void 0
          ]), 1032, ["title", "description", "open"])
        ]),
        _: 1
      })) : D("", !0),
      (i(!0), f(X, null, se(p.value, (E) => (i(), H(Sl, {
        key: E.title,
        title: E.title || void 0,
        count: E.title ? E.rows.length : void 0
      }, {
        default: W(() => [
          (i(!0), f(X, null, se(E.rows, ({ plugin: M, current: R, issue: J, chosen: Ve, status: ue, severity: Fe, title: Ze, configurable: It, filtered: Ft, needs: Qe, usedBy: Lt }) => (i(), H(Tl, {
            key: M.plugin,
            "data-plugin": M.plugin,
            title: Ze,
            description: M.description,
            "expand-label": It || Ft ? "Configure" : "Details",
            "keep-mounted": Ve,
            open: be(M.plugin, J),
            "onUpdate:open": ($e) => Te(M.plugin, $e)
          }, xa({
            status: W(() => [
              k(s(Xe), {
                class: "kx-tag-sm work-plugin-state",
                severity: Fe,
                value: ue
              }, null, 8, ["severity", "value"])
            ]),
            default: W(() => [
              J ? (i(), H(s(jo), {
                key: 0,
                class: "work-plugin-issue",
                severity: "warn",
                closable: !1
              }, {
                default: W(() => [
                  n("div", pf, [
                    J.kind === "degraded" ? (i(), f("p", gf, U($(M.plugin) ?? "A background update reported an error."), 1)) : J.kind === "reset" ? (i(), f("p", hf, "Background updates stopped" + U($(M.plugin) ? ": " + $(M.plugin) : "."), 1)) : "cause" in J && J.cause ? (i(), f("p", bf, U(J.cause), 1)) : D("", !0),
                    J.kind === "configuration" ? (i(), f("p", yf, "Update the settings below, then review and apply your changes.")) : D("", !0),
                    J.kind === "history" && J.floor !== void 0 ? (i(), f("p", kf, "Earliest retained event sequence is " + U(J.floor) + ".", 1)) : D("", !0),
                    J.kind === "history" ? (i(), f("p", wf, "Ask the plugin maintainer to review the event projection’s start sequence. The plugin needs a declaration that can run with the retained history.")) : D("", !0),
                    n("div", $f, [
                      J.kind === "setup" && R?.active ? (i(), H(s(Q), {
                        key: 0,
                        label: "Retry setup",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: w.value,
                        onClick: ($e) => F(M.plugin)
                      }, null, 8, ["disabled", "onClick"])) : J.kind === "provider" || J.kind === "degraded" ? (i(), H(s(Q), {
                        key: 1,
                        label: "Check again",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: P[2] || (P[2] = ($e) => l("refresh"))
                      })) : J.kind === "reset" ? (i(), H(s(Q), {
                        key: 2,
                        label: "Reset background updates",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: w.value,
                        onClick: ($e) => N(M.plugin)
                      }, null, 8, ["disabled", "onClick"])) : J.kind === "missing" && Ve ? (i(), H(s(Q), {
                        key: 3,
                        label: "Review references",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: T.value,
                        onClick: ($e) => Ue(M.plugin, $e)
                      }, null, 8, ["disabled", "onClick"])) : D("", !0)
                    ])
                  ])
                ]),
                _: 2
              }, 1024)) : D("", !0),
              It ? (i(), f("section", {
                key: 1,
                class: "work-stack work-plugin-config",
                "aria-label": Ze + " settings"
              }, [
                s(d).state.value === "ready" ? (i(), f("wc-schema-form", {
                  key: h.value[M.plugin],
                  class: "work-config-widget",
                  disabled: w.value || void 0,
                  schema: JSON.stringify(M.config_schema),
                  config: JSON.stringify(Oe(M.plugin)),
                  choices: A.value,
                  onConfigChanged: ($e) => ye(M.plugin, s(Ka)($e)),
                  onValidityChanged: ($e) => x(M, s(Ka)($e)),
                  onVnodeBeforeUnmount: ($e) => x(M, { valid: !0, errors: {} })
                }, null, 40, xf)) : s(d).state.value === "failed" ? (i(), f("p", Cf, [
                  P[8] || (P[8] = K("The configuration form is unavailable. ", -1)),
                  k(s(Q), {
                    label: "Reload configuration form",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: P[3] || (P[3] = ($e) => s(d).load())
                  })
                ])) : (i(), f("p", Sf, "The configuration form is loading.")),
                n("div", Tf, [
                  k(s(Q), {
                    label: "Restore saved settings",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    disabled: !!o.value || e.disabled,
                    onClick: ($e) => C(M.plugin)
                  }, null, 8, ["disabled", "onClick"])
                ])
              ], 8, Vf)) : D("", !0),
              Ft ? (i(), f("section", If, [
                P[9] || (P[9] = n("h4", null, "Filters", -1)),
                P[10] || (P[10] = n("p", { class: "work-muted work-small" }, "Choose which filters people can use to narrow down work on this board.", -1)),
                k(pt, {
                  label: "Available filters",
                  disabled: !!o.value || e.disabled || !Ve,
                  options: de(M.plugin).map(($e) => ({ value: $e.id, label: $e.title })),
                  "model-value": e.draft.scopes?.filter(($e) => de(M.plugin).some((Dt) => Dt.id === $e)),
                  "onUpdate:modelValue": ($e) => ce(M.plugin, $e)
                }, null, 8, ["disabled", "options", "model-value", "onUpdate:modelValue"])
              ])) : D("", !0),
              !It && !Ft && !J ? (i(), f("p", Df, U(Ve ? "This plugin has no settings for this board." : "Turn the plugin on to use it on this board."), 1)) : D("", !0),
              k(Me, {
                class: "work-disclosure work-small",
                label: "Technical details"
              }, {
                default: W(() => [
                  n("dl", Uf, [
                    n("div", null, [
                      P[11] || (P[11] = n("dt", null, "Plugin ID", -1)),
                      n("dd", null, [
                        n("code", null, U(M.plugin), 1)
                      ])
                    ]),
                    (R?.interface_version ?? M.interface_version) != null ? (i(), f("div", Af, [
                      P[12] || (P[12] = n("dt", null, "Interface version", -1)),
                      n("dd", null, U(R?.interface_version ?? M.interface_version), 1)
                    ])) : D("", !0),
                    R?.version ? (i(), f("div", Ef, [
                      P[13] || (P[13] = n("dt", null, "Active schema version", -1)),
                      n("dd", null, U(R.version), 1)
                    ])) : D("", !0),
                    M.installed ? (i(), f("div", Of, [...P[14] || (P[14] = [
                      n("dt", null, "Configuration tool", -1),
                      n("dd", null, [
                        n("code", null, "WorkConfigurePlugin")
                      ], -1)
                    ])])) : D("", !0),
                    M.tools.length ? (i(), f("div", Rf, [
                      P[15] || (P[15] = n("dt", null, "Plugin tools", -1)),
                      n("dd", null, [
                        (i(!0), f(X, null, se(M.tools, ($e) => (i(), f("code", {
                          key: $e,
                          class: "work-block"
                        }, U($e), 1))), 128))
                      ])
                    ])) : D("", !0),
                    (i(!0), f(X, null, se(R?.projections, ($e, Dt) => (i(), f("div", { key: Dt }, [
                      n("dt", null, U(s(Ee)(Dt)), 1),
                      n("dd", null, U(s(ef)($e, e.schema.as_of)) + " · Indexed through " + U($e.last_seq) + " of " + U(e.schema.as_of) + " events.", 1)
                    ]))), 128))
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, [
            Qe.length || Lt.length || Ve && m.value[M.plugin] ? {
              name: "meta",
              fn: W(() => [
                Qe.length ? (i(), f("span", cf, "Needs " + U(s(Il)(Qe)), 1)) : D("", !0),
                Qe.length && Lt.length ? (i(), f("span", vf, " · ")) : D("", !0),
                Lt.length ? (i(), f("span", ff, "Used by " + U(s(Il)(Lt)), 1)) : D("", !0),
                Ve && m.value[M.plugin] ? (i(), f("span", mf, U(m.value[M.plugin]), 1)) : D("", !0)
              ]),
              key: "0"
            } : void 0,
            J?.kind !== "missing" ? {
              name: "actions",
              fn: W(() => [
                k(s(lt), {
                  "model-value": Ve,
                  "aria-label": "Enable " + Ze,
                  disabled: T.value || !!M.problem && !Ve,
                  "onUpdate:modelValue": ($e) => De(M.plugin, $e)
                }, null, 8, ["model-value", "aria-label", "disabled", "onUpdate:modelValue"])
              ]),
              key: "1"
            } : void 0
          ]), 1032, ["data-plugin", "title", "description", "expand-label", "keep-mounted", "open", "onUpdate:open"]))), 128))
        ]),
        _: 2
      }, 1032, ["title", "count"]))), 128)),
      G.value.length ? (i(), H(Sl, {
        key: 5,
        title: "Unavailable",
        count: G.value.length
      }, {
        default: W(() => [
          (i(!0), f(X, null, se(G.value, (E) => (i(), H(Tl, {
            key: E.use,
            title: "Unavailable plugin",
            description: "This board still references a plugin that is no longer installed."
          }, {
            status: W(() => [
              k(s(Xe), {
                class: "kx-tag-sm work-plugin-state",
                severity: "danger",
                value: "Not installed"
              })
            ]),
            actions: W(() => [
              k(s(Q), {
                label: "Review references",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: T.value,
                onClick: (M) => Ue(E.use, M)
              }, null, 8, ["disabled", "onClick"])
            ]),
            _: 2
          }, 1024))), 128))
        ]),
        _: 1
      }, 8, ["count"])) : D("", !0),
      O.value.length ? (i(), H(Me, {
        key: 6,
        class: "work-settings-card work-disclosure",
        label: "Unavailable query filters"
      }, {
        default: W(() => [
          P[16] || (P[16] = n("p", { class: "work-muted" }, "These filters came from a plugin that is unavailable. Remove one to stop using it on this board.", -1)),
          (i(!0), f(X, null, se(O.value, (E, M) => (i(), H(s(Q), {
            key: E,
            label: "Remove unavailable filter " + (M + 1),
            severity: "secondary",
            text: "",
            onClick: (R) => e.draft.scopes = e.draft.scopes?.filter((J) => J !== E)
          }, null, 8, ["label", "onClick"]))), 128))
        ]),
        _: 1
      })) : D("", !0)
    ]));
  }
}), Pf = { class: "system-section-head" }, Nf = { class: "system-section-head-text" }, Mf = {
  key: 0,
  class: "kx-head-actions"
}, Ff = /* @__PURE__ */ he({
  __name: "SettingsSectionHead",
  props: {
    title: {},
    description: {}
  },
  setup(e) {
    return (a, t) => (i(), f("header", Pf, [
      n("div", Nf, [
        n("h1", null, U(e.title), 1),
        n("p", null, U(e.description), 1)
      ]),
      a.$slots.actions ? (i(), f("div", Mf, [
        ze(a.$slots, "actions")
      ])) : D("", !0)
    ]));
  }
}), Lf = /* @__PURE__ */ he({
  __name: "SettingsDraftActions",
  props: {
    busy: { type: Boolean },
    discardDisabled: { type: Boolean },
    reviewDisabled: { type: Boolean }
  },
  emits: ["discard", "review"],
  setup(e) {
    return (a, t) => (i(), f(X, null, [
      k(s(Xe), {
        severity: "warn",
        value: "Unsaved changes"
      }),
      k(s(Q), {
        label: "Discard",
        type: "button",
        severity: "secondary",
        outlined: "",
        disabled: e.busy || e.discardDisabled,
        onClick: t[0] || (t[0] = (l) => a.$emit("discard"))
      }, {
        icon: W(() => [
          k(s(ve), {
            icon: "tabler:restore",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["disabled"]),
      k(s(Q), {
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
}, zf = ["config"], jf = /* @__PURE__ */ he({
  __name: "BoardShare",
  props: {
    board: {},
    busy: { type: Boolean }
  },
  emits: ["shared"],
  setup(e) {
    const a = e, t = j(!1), l = j(!1), o = j("");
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
    we(() => a.board.board_id, () => {
      t.value = !1, o.value = "";
    });
    const c = B(() => {
      const g = encodeURIComponent(a.board.board_id);
      return JSON.stringify({
        resource_id: a.board.board_id,
        title: a.board.title,
        access_url: "/api/v1/component-access/grants/" + g,
        share_url: "/api/v1/component-access/share/" + g
      });
    });
    return (g, b) => (i(), f(X, null, [
      k(s(Q), {
        label: "Share board",
        severity: "secondary",
        outlined: "",
        loading: l.value,
        disabled: e.busy,
        onClick: r
      }, {
        icon: W(() => [
          k(s(ve), {
            icon: "tabler:share",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["loading", "disabled"]),
      o.value ? (i(), f("p", Bf, U(o.value), 1)) : D("", !0),
      t.value ? (i(), f("kickside-share", {
        key: 1,
        config: c.value,
        onClose: b[0] || (b[0] = (v) => t.value = !1),
        onChanged: b[1] || (b[1] = (v) => g.$emit("shared"))
      }, null, 40, zf)) : D("", !0)
    ], 64));
  }
}), qf = {
  class: "work-stack",
  "aria-label": "Board visibility"
}, Wf = { class: "work-stack work-tight" }, Gf = {
  key: 0,
  class: "work-settings-list"
}, Kf = { class: "work-row-main" }, Hf = { class: "work-small work-muted" }, Jf = { class: "work-row-control" }, Yf = { class: "work-row" }, Xf = /* @__PURE__ */ he({
  __name: "VisibilityEditor",
  props: {
    draft: {},
    boardId: {}
  },
  emits: ["validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = B(() => t.draft.visibility), r = B(() => (t.draft.fields ?? []).filter((y) => y.form === "text" && (!y.cardinality || y.cardinality === "one") && y.type !== "rollup" && y.index !== "number" && y.config?.case !== "insensitive")), c = B(() => r.value.find((y) => y.code === o.value?.field)?.type !== "option");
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
      const w = o.value?.levels.find((T) => T.id === y);
      w && (w.holders = p ?? []);
    }
    function d(y) {
      if (!y || typeof y != "object" || Array.isArray(y)) return !1;
      const p = Object.entries(y);
      if (p.length !== 1) return !1;
      const [w, T] = p[0];
      return ["group", "user", "service", "field"].includes(w) && typeof T == "string" && T.length > 0;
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
        p[4] || (p[4] = K("Visibility field ", -1)),
        k(s(me), {
          "aria-label": "Visibility field",
          "model-value": o.value?.field ?? "",
          placeholder: "No additional restriction",
          options: [{ label: "No additional restriction", value: "" }, ...r.value.map((w) => ({ label: s(He)(w), value: w.code }))],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": v
        }, null, 8, ["model-value", "options"])
      ]),
      o.value ? (i(), f(X, { key: 0 }, [
        o.value.levels.length ? (i(), f("div", Gf, [
          (i(!0), f(X, null, se(o.value.levels, (w, T) => (i(), f("div", {
            key: w.id,
            class: "work-settings-row"
          }, [
            n("div", Kf, [
              n("strong", null, U(r.value.find((V) => V.code === o.value.field)?.options?.find((V) => V.id === w.id)?.label || w.id), 1),
              n("p", Hf, "Level " + U(T + 1), 1)
            ]),
            n("div", Jf, [
              k(El, {
                "board-id": e.boardId,
                label: "Who can see these items",
                "model-value": w.holders,
                "onUpdate:modelValue": (V) => h(w.id, V),
                onValidity: p[0] || (p[0] = (V) => l("validity", V))
              }, null, 8, ["board-id", "model-value", "onUpdate:modelValue"])
            ])
          ]))), 128))
        ])) : D("", !0),
        c.value ? (i(), H(Ca, {
          key: o.value.field,
          action: "Add level",
          label: "New visibility level",
          validate: g,
          onAdd: b
        })) : D("", !0),
        n("label", Yf, [
          k(s(lt), {
            "model-value": o.value.bypass === "admin",
            "onUpdate:modelValue": p[1] || (p[1] = (w) => w ? o.value.bypass = "admin" : delete o.value.bypass)
          }, null, 8, ["model-value"]),
          p[5] || (p[5] = K(" Board administrators can see every level ", -1))
        ]),
        k(s(Q), {
          label: "Remove visibility restriction",
          severity: "secondary",
          text: "",
          onClick: p[2] || (p[2] = (w) => delete e.draft.visibility)
        })
      ], 64)) : D("", !0),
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
}, dm = /* @__PURE__ */ he({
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
    const a = e, t = j(), l = j([]), o = B(() => t.value?.filter((p) => p.subject_type === "group").length ?? 0), r = B(() => (t.value?.length ?? 0) - o.value), c = B(() => [...t.value ?? []].sort((p, w) => +!!w.owner - +!!p.owner || w.access_mask - p.access_mask).slice(0, 6).map((p) => ({ ...p, permissions: d(p) }))), g = B(() => c.value.map((p) => ({ id: p.subject_id, kind: p.subject_type }))), { error: b, label: v } = Lo(() => a.boardId, g);
    function h(p) {
      return p.full_name || v({ id: p.subject_id, kind: p.subject_type, email: p.email });
    }
    function d(p) {
      return p.owner ? "Owner" : l.value.filter((w) => (p.access_mask & w.bit) === w.bit).map((w) => w.label).join(", ");
    }
    const m = j(!1), u = ia();
    async function y() {
      const p = u();
      m.value = !1;
      try {
        const [{ data: w }, T] = await Promise.all([
          Al.get("/api/v1/component-access/grants/" + encodeURIComponent(a.boardId)),
          Al.get("/api/v1/components/access-model")
        ]);
        if (!p()) return;
        if (!w?.success || !Array.isArray(w.access)) throw new Error("Grants unavailable");
        const V = w.access;
        t.value = V.filter((A) => A.subject_type === "user" || A.subject_type === "group"), l.value = T.data?.success && Array.isArray(T.data.capabilities) ? T.data.capabilities : [];
      } catch {
        p() && (t.value = void 0, m.value = !0);
      }
    }
    return Kl(() => u()), we(() => [a.active, a.boardId], () => {
      a.active && y();
    }, { immediate: !0 }), (p, w) => (i(), f("section", Zf, [
      n("section", Qf, [
        n("div", _f, [
          n("div", em, [
            w[1] || (w[1] = n("h3", {
              id: "work-sharing-title",
              class: "work-row-title"
            }, "Members and sharing", -1)),
            t.value ? (i(), f("p", tm, U(r.value) + " " + U(r.value === 1 ? "person" : "people") + " and " + U(o.value) + " " + U(o.value === 1 ? "group" : "groups") + " with direct access", 1)) : D("", !0)
          ]),
          e.board ? (i(), H(jf, {
            key: 0,
            board: e.board,
            busy: e.busy,
            onShared: y
          }, null, 8, ["board", "busy"])) : D("", !0)
        ]),
        c.value.length ? (i(), f("ul", am, [
          (i(!0), f(X, null, se(c.value, (T) => (i(), f("li", {
            key: T.subject_type + T.subject_id,
            class: "work-settings-row"
          }, [
            k(s(ve), {
              icon: T.subject_type === "group" ? "tabler:users" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            n("strong", lm, U(h(T)), 1),
            T.permissions ? (i(), H(s(Xe), {
              key: 0,
              class: "kx-tag-sm",
              severity: "secondary",
              value: T.permissions
            }, null, 8, ["value"])) : D("", !0)
          ]))), 128))
        ])) : D("", !0),
        s(b) ? (i(), f("p", om, U(s(b)), 1)) : D("", !0),
        t.value && t.value.length > c.value.length ? (i(), f("p", im, " See all " + U(t.value.length) + " people and groups under Share board. ", 1)) : t.value && !t.value.length ? (i(), f("p", nm, "No direct grants yet.")) : m.value ? (i(), f("div", sm, [
          w[2] || (w[2] = n("p", {
            class: "work-spacer work-muted",
            role: "alert"
          }, "Member summary is unavailable.", -1)),
          k(s(Q), {
            label: "Reload members",
            severity: "secondary",
            text: "",
            onClick: y
          })
        ])) : t.value ? D("", !0) : (i(), f("p", rm, "Loading members…"))
      ]),
      k(Me, {
        class: "work-disclosure work-visibility-disclosure",
        label: e.draft.visibility ? "Advanced · Item visibility rules set" : "Advanced · Item visibility"
      }, {
        default: W(() => [
          k(Xf, {
            "board-id": e.boardId,
            draft: e.draft,
            onValidity: w[0] || (w[0] = (T) => p.$emit("validity", T))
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
}, Nm = /* @__PURE__ */ he({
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
    const t = e, l = a, o = j(!1), r = j(!1), c = j(""), g = j(""), b = j(""), v = j(""), h = j(!1), d = j(!1), m = j(""), u = j(""), y = B(() => t.board?.access?.admin === !0), p = gt(), w = gt(), T = j({ title: "", description: "", icon: "", app: "" }), V = B(() => [
      { id: "", title: "Default app" },
      ...t.boardApps ?? [],
      ...t.board?.ui_app && !t.boardApps?.some((L) => L.id === t.board?.ui_app) ? [{ id: t.board.ui_app, title: t.boardApps ? "Unavailable app" : "Configured board app", disabled: !0 }] : []
    ]), A = B(() => V.value.find((L) => L.id === v.value)?.title), O = B(() => !!t.boardApps?.length || !!t.board?.ui_app), G = B(() => ({
      title: t.board?.title ?? "",
      icon: t.board?.icon ?? "",
      description: t.board?.description ?? "",
      app: t.board?.ui_app ?? ""
    }));
    function le() {
      T.value = G.value, c.value = G.value.title, b.value = G.value.icon, g.value = G.value.description, v.value = G.value.app;
    }
    function Z() {
      Pt("wc-icon-picker").then((L) => h.value = L);
    }
    function ie() {
      le(), m.value = "", u.value = "", o.value = !0, Z();
    }
    const re = B(() => {
      const L = {};
      return c.value.trim() !== T.value.title && (L.title = c.value.trim()), g.value !== T.value.description && (L.description = g.value), b.value !== T.value.icon && (L.icon = b.value), v.value !== T.value.app && (L.ui_app = v.value), L;
    }), de = B(() => (t.detail || o.value) && Object.keys(re.value).length > 0);
    we(G, () => {
      t.detail && !de.value && le();
    }, { immediate: !0 }), we(r, (L) => {
      L && Z();
    }), we(y, (L) => {
      L || ce();
    }), we(de, (L) => l("dirty-change", L));
    function ce() {
      o.value = !1, m.value = "", u.value = "", le();
    }
    async function ae() {
      if (!y.value || !t.board || d.value || !c.value.trim()) return;
      const L = re.value;
      if (!Object.keys(L).length) {
        o.value = !1, u.value = "Nothing changed.";
        return;
      }
      d.value = !0, m.value = "";
      try {
        const ee = await Et.updateBoard(t.board.board_id, L);
        c.value = c.value.trim(), T.value = { title: c.value, description: g.value, icon: b.value, app: v.value }, o.value = !1, u.value = ee.status === "unchanged" ? "Nothing changed." : "Board saved.", l("saved");
      } catch (ee) {
        m.value = rt(ee, "Could not save the board.");
      } finally {
        d.value = !1;
      }
    }
    return (L, ee) => e.detail ? (i(), f("form", {
      key: 0,
      class: "work-board-identity",
      "aria-label": "Edit board details",
      onSubmit: Pe(ae, ["prevent"])
    }, [
      n("div", um, [
        n("label", {
          for: s(p),
          class: "work-row-main work-row-title"
        }, "Board name", 8, cm),
        k(s(Se), {
          id: s(p),
          modelValue: c.value,
          "onUpdate:modelValue": ee[0] || (ee[0] = (z) => c.value = z),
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
          ee[9] || (ee[9] = n("p", { class: "work-muted work-small" }, "Opens the board from Work navigation.", -1))
        ]),
        k(s(me), {
          modelValue: v.value,
          "onUpdate:modelValue": ee[1] || (ee[1] = (z) => v.value = z),
          "aria-labelledby": s(w),
          options: V.value,
          placeholder: A.value,
          optionLabel: "title",
          optionValue: "id",
          optionDisabled: "disabled",
          appendTo: "self",
          disabled: d.value || !y.value || !O.value
        }, null, 8, ["modelValue", "aria-labelledby", "options", "placeholder", "disabled"])
      ]),
      ze(L.$slots, "default"),
      k(Me, {
        open: r.value,
        "onUpdate:open": ee[4] || (ee[4] = (z) => r.value = z),
        class: "work-board-appearance",
        label: "Board description and icon"
      }, {
        default: W(() => [
          n("div", pm, [
            n("label", gm, [
              ee[10] || (ee[10] = K("Description", -1)),
              k(s(sa), {
                modelValue: g.value,
                "onUpdate:modelValue": ee[2] || (ee[2] = (z) => g.value = z),
                rows: "1",
                disabled: d.value || !y.value
              }, null, 8, ["modelValue", "disabled"])
            ]),
            n("div", hm, [
              ee[11] || (ee[11] = n("span", null, "Board icon", -1)),
              h.value ? (i(), f("wc-icon-picker", {
                key: 0,
                value: b.value,
                fallback: "tabler:layout-kanban",
                inert: d.value || !y.value || void 0,
                onSelect: ee[3] || (ee[3] = (z) => b.value = z.detail)
              }, null, 40, bm)) : (i(), f("p", ym, "The icon picker is unavailable."))
            ])
          ])
        ]),
        _: 1
      }, 8, ["open"]),
      de.value || m.value || u.value ? (i(), f("div", km, [
        m.value ? (i(), f("p", wm, U(m.value), 1)) : u.value && !de.value ? (i(), f("p", $m, U(u.value), 1)) : D("", !0),
        de.value ? (i(), f(X, { key: 2 }, [
          k(s(Q), {
            label: "Save board details",
            type: "submit",
            size: "small",
            disabled: !c.value.trim() || d.value || !y.value,
            loading: d.value
          }, null, 8, ["disabled", "loading"]),
          k(s(Q), {
            label: "Cancel",
            type: "button",
            severity: "secondary",
            text: "",
            size: "small",
            disabled: d.value,
            onClick: ce
          }, null, 8, ["disabled"])
        ], 64)) : D("", !0)
      ])) : D("", !0)
    ], 32)) : (i(), f("div", Vm, [
      o.value ? (i(), f("form", {
        key: 0,
        class: "work-identity-edit",
        "aria-label": "Edit board",
        onClick: ee[8] || (ee[8] = Pe(() => {
        }, ["stop"])),
        onSubmit: Pe(ae, ["prevent"])
      }, [
        n("label", xm, [
          ee[12] || (ee[12] = K("Title", -1)),
          k(s(Se), {
            modelValue: c.value,
            "onUpdate:modelValue": ee[5] || (ee[5] = (z) => c.value = z),
            required: "",
            autofocus: "",
            disabled: d.value
          }, null, 8, ["modelValue", "disabled"])
        ]),
        n("label", Cm, [
          ee[13] || (ee[13] = K("Description", -1)),
          k(s(sa), {
            modelValue: g.value,
            "onUpdate:modelValue": ee[6] || (ee[6] = (z) => g.value = z),
            rows: "1",
            disabled: d.value
          }, null, 8, ["modelValue", "disabled"])
        ]),
        n("div", Sm, [
          ee[14] || (ee[14] = n("span", null, "Board icon", -1)),
          h.value ? (i(), f("wc-icon-picker", {
            key: 0,
            value: b.value,
            fallback: "tabler:layout-kanban",
            inert: d.value || void 0,
            onSelect: ee[7] || (ee[7] = (z) => b.value = z.detail)
          }, null, 40, Tm)) : (i(), f("p", Im, "The icon picker is unavailable."))
        ]),
        n("div", Dm, [
          k(s(Q), {
            label: "Save",
            severity: "secondary",
            type: "submit",
            disabled: !c.value.trim() || d.value,
            loading: d.value,
            outlined: ""
          }, {
            icon: W(() => [
              k(s(ve), {
                icon: "tabler:device-floppy",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled", "loading"]),
          k(s(Q), {
            label: "Cancel",
            severity: "secondary",
            disabled: d.value,
            onClick: ce,
            outlined: ""
          }, {
            icon: W(() => [
              k(s(ve), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 32)) : (i(), f(X, { key: 1 }, [
        n("div", Um, [
          n("div", Am, [
            e.board?.icon ? (i(), H(s(ve), {
              key: 0,
              icon: e.board.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : D("", !0),
            (i(), H(Va(e.compact ? "h2" : "h1"), {
              class: dt(e.compact ? "kx-card-name" : "kx-title")
            }, {
              default: W(() => [
                K(U(e.board?.title || "Untitled board"), 1)
              ]),
              _: 1
            }, 8, ["class"]))
          ]),
          e.compact ? ze(L.$slots, "title-end", {}, void 0, void 0, 0) : D("", !0),
          e.compact ? (i(), f("span", Em, [
            y.value ? (i(), H(s(Q), {
              key: 0,
              severity: "secondary",
              text: "",
              size: "small",
              onClick: Pe(ie, ["stop"]),
              "aria-label": "Edit board"
            }, {
              default: W(() => [
                k(s(ve), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })) : D("", !0),
            ze(L.$slots, "actions")
          ])) : y.value ? (i(), H(s(Q), {
            key: 2,
            severity: "secondary",
            text: "",
            size: "small",
            onClick: Pe(ie, ["stop"]),
            "aria-label": "Edit board"
          }, {
            default: W(() => [
              k(s(ve), {
                icon: "tabler:pencil",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : D("", !0),
          e.compact ? D("", !0) : ze(L.$slots, "title-end", {}, void 0, void 0, 3)
        ]),
        !e.compact && (e.subtitle || e.board?.description) ? (i(), f("p", {
          key: 0,
          class: "kx-head-sub",
          title: e.subtitle || e.board?.description
        }, U(e.subtitle || e.board?.description), 9, Om)) : D("", !0)
      ], 64)),
      m.value ? (i(), f("p", Rm, U(m.value), 1)) : D("", !0),
      u.value ? (i(), f("p", Pm, U(u.value), 1)) : D("", !0)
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
}, Qm = { class: "work-stack work-tight" }, _m = { class: "work-spacer" }, ep = /* @__PURE__ */ he({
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
    }, o = B(() => Object.keys(l).filter((u) => a.draft.policy?.[u] !== void 0));
    function r(u) {
      const y = a.draft.policy?.[u];
      return u === "audit" ? y === "off" ? "Off" : "Track field changes" : u === "comments_per_item" ? y : y === 0 ? u === "audit_days" || u === "interval_days" ? "365 days" : "Clean up immediately" : y === 1 ? "1 day" : y + " days";
    }
    const c = j(), g = j(!1);
    let b = "";
    we([() => a.active, () => a.board?.board_id, () => a.schema.generation], async ([u, y, p], w, T) => {
      if (!u || !y || b === y + "/" + p) return;
      c.value = void 0, g.value = !1;
      let V = !0;
      T(() => V = !1);
      try {
        const A = await Promise.all(Array.from(
          { length: Math.min(3, Math.max(0, p - 1)) },
          (O, G) => Et.schema(y, p - G - 1)
        ));
        V && (c.value = A, b = y + "/" + p);
      } catch {
        V && (g.value = !0);
      }
    }, { immediate: !0 });
    function v(u) {
      return JSON.stringify(u, (y, p) => p && typeof p == "object" && !Array.isArray(p) ? Object.fromEntries(Object.entries(p).sort(([w], [T]) => w.localeCompare(T))) : p);
    }
    function h(u, y) {
      if (!y) return ["Initial board setup"];
      const p = u.declaration, w = y.declaration, T = [], V = [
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
        const O = p.fields?.filter((G) => !w.fields?.some((le) => le.code === G.code)) ?? [];
        O.length === 1 && T.push("Added " + He(O[0]));
      }
      const A = V.filter(([, O, G]) => v(O) !== v(G)).map(([O]) => O).filter((O) => O !== "Fields" || !T.length);
      return A.length && T.push(A.join(", ") + " updated"), T.length ? T : ["Board setup updated"];
    }
    const d = j(!1), m = B(() => {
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
            k(s(Q), {
              label: "Share board",
              type: "button",
              severity: "secondary",
              outlined: "",
              onClick: y[0] || (y[0] = (p) => u.$emit("share"))
            }, {
              icon: W(() => [
                k(s(ve), {
                  icon: "tabler:share",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })
          ])
        ])) : D("", !0),
        (i(), H(Nm, {
          key: e.board?.board_id,
          board: e.board,
          "board-apps": e.boardApps,
          detail: "",
          onDirtyChange: y[2] || (y[2] = (p) => u.$emit("dirty-change", p)),
          onSaved: y[3] || (y[3] = (p) => u.$emit("saved"))
        }, {
          default: W(() => [
            n("div", Bm, [
              n("div", zm, [
                n("label", {
                  class: "work-row-title",
                  for: s(t)
                }, "Item key prefix", 8, jm),
                n("p", qm, "Shown on items, for example " + U(e.draft.key_prefix || "WORK") + "-1.", 1)
              ]),
              k(s(Se), {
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
          e.board?.open_count !== void 0 && e.board.item_count !== void 0 ? (i(), f("span", Km, U(e.board.open_count) + " open · " + U(e.board.item_count) + " total · ", 1)) : D("", !0),
          K(" " + U(e.packTitle || "No pack installed"), 1),
          e.outdated ? (i(), f("span", Hm, " · Update available")) : D("", !0)
        ]),
        e.packError ? (i(), f("p", Jm, U(e.packError), 1)) : D("", !0),
        e.packError ? (i(), H(s(Q), {
          key: 1,
          label: "Reload packs",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: y[4] || (y[4] = (p) => u.$emit("retry"))
        })) : D("", !0),
        e.packTitle ? e.outdated ? (i(), H(s(Q), {
          key: 3,
          label: "Update pack",
          severity: "secondary",
          outlined: "",
          size: "small",
          disabled: !e.canUpgrade,
          title: e.upgradeReason,
          onClick: y[6] || (y[6] = (p) => u.$emit("upgrade"))
        }, null, 8, ["disabled", "title"])) : D("", !0) : (i(), H(s(Q), {
          key: 2,
          label: "Install pack",
          severity: "secondary",
          outlined: "",
          size: "small",
          disabled: !e.canInstall,
          onClick: y[5] || (y[5] = (p) => u.$emit("install"))
        }, null, 8, ["disabled"]))
      ]),
      e.schema.pack ? (i(), H(Me, {
        key: 0,
        open: d.value,
        "onUpdate:open": y[7] || (y[7] = (p) => d.value = p),
        class: "work-disclosure work-small",
        label: "Technical details"
      }, {
        default: W(() => [
          d.value ? (i(), f("dl", Ym, [
            n("div", null, [
              y[9] || (y[9] = n("dt", null, "Pack ID", -1)),
              n("dd", null, [
                n("code", null, U(e.schema.pack.id), 1)
              ])
            ]),
            n("div", null, [
              y[10] || (y[10] = n("dt", null, "Pack version", -1)),
              n("dd", null, U(e.schema.pack.version), 1)
            ]),
            y[11] || (y[11] = n("div", null, [
              n("dt", null, "Pack tools"),
              n("dd", null, [
                n("code", null, "WorkPackPlan"),
                K(", "),
                n("code", null, "WorkPackApply")
              ])
            ], -1))
          ])) : D("", !0)
        ]),
        _: 1
      }, 8, ["open"])) : D("", !0),
      k(Me, {
        class: "work-disclosure",
        label: "Recent setup changes"
      }, {
        default: W(() => [
          m.value.length ? (i(), f("ul", Xm, [
            (i(!0), f(X, null, se(m.value, (p, w) => (i(), f("li", { key: w }, U(p.join(" · ")), 1))), 128))
          ])) : (i(), f("p", Zm, U(g.value ? "Recent changes are unavailable." : c.value ? "No setup changes yet." : "Loading recent changes…"), 1))
        ]),
        _: 1
      }),
      o.value.length ? (i(), H(Me, {
        key: 1,
        class: "work-settings-card work-disclosure",
        label: "Advanced · Existing board overrides"
      }, {
        default: W(() => [
          y[12] || (y[12] = n("p", { class: "work-muted" }, "Clear an override to use the Work application default.", -1)),
          n("ul", Qm, [
            (i(!0), f(X, null, se(o.value, (p) => (i(), f("li", {
              key: p,
              class: "work-row work-wrap"
            }, [
              n("span", _m, U(l[p]) + " · " + U(r(p)), 1),
              k(s(Q), {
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
      })) : D("", !0)
    ]));
  }
}), Ge = (e, a) => `${e} → ${a}`, Do = (e, a) => {
  const t = e.fields?.find((l) => l.code === a);
  return t ? He(t) : "Untitled field";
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
  if (e === "audit") return Ee(String(a));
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
  const t = e.policy ?? {}, l = a.policy ?? {}, o = Object.keys(Uo).flatMap((g) => t[g] === l[g] ? [] : [`${Uo[g]} · ${Ge(Ao(g, t[g]), Ao(g, l[g]))}`]), r = (g) => g ? `${g.limit}${g.hard ? " (hard limit)" : ""}` : "No limit", c = /* @__PURE__ */ new Set([...Object.keys(t.wip ?? {}), ...Object.keys(l.wip ?? {})]);
  for (const g of c) {
    const b = r(t.wip?.[g]), v = r(l.wip?.[g]);
    if (b === v) continue;
    const h = (a.processes ?? []).flatMap((d) => d.states).find((d) => d.id === g) ?? (e.processes ?? []).flatMap((d) => d.states).find((d) => d.id === g);
    o.push(`${fe(h)} limit · ${Ge(b, v)}`);
  }
  return o;
}
function ap(e, a, t) {
  const l = e.visibility, o = a.visibility, r = [];
  l?.field !== o?.field && r.push(Ge(
    l ? Do(e, l.field) : "No additional restriction",
    o ? Do(a, o.field) : "No additional restriction"
  ));
  const c = l?.levels ?? [], g = o?.levels ?? [], b = new Set([...c, ...g].map((v) => v.id));
  for (const v of b) {
    const h = c.find((p) => p.id === v), d = g.find((p) => p.id === v);
    if (h && d && JSON.stringify(h.holders) === JSON.stringify(d.holders)) continue;
    const m = (p) => p.fields?.find((w) => w.code === p.visibility?.field)?.options?.find((w) => w.id === v)?.label, u = m(a) || m(e) || Ee(v), y = (p) => p ? p.holders.map(t).join(", ") || "No extra access" : "No level";
    r.push(`${u} · ${Ge(y(h), y(d))}`);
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
  if (l === "state.map") m = Ge(fe(b), fe(t?.states.find((u) => u.id === r)));
  else if (l === "state.name") m = Ge(fe(b), fe(v));
  else if (l === "state.kind") m = `${fe(v)} · ${Ge(Ha(b?.kind), Ha(v?.kind))}`;
  else if (l === "state.category" && b && v) m = `${fe(v)} · ${Ge(Nt(b.category), Nt(v.category))}`;
  else if (v || b) m = fe(v ?? b);
  else if (l === "transition.name" && h && d) m = Ge(Ke(h), Ke(d));
  else if (d && h && d.to !== h.to) {
    const u = fe(a?.states.find((p) => p.id === h.to)), y = fe(t?.states.find((p) => p.id === d.to));
    return { title: g, details: [Ke(d), `Destination changes from ${u} to ${y}.`] };
  } else if (l === "transition.add" && d && t) {
    const u = d.from === "any" ? "Any state" : d.from.map((p) => fe(t.states.find((w) => w.id === p))).join(", "), y = fe(t.states.find((p) => p.id === d.to));
    return { title: g, details: [Ke(d), Ge(u, y), ...d.auto ? ["Runs automatically."] : []] };
  } else d ? m = Ke(d) : h ? m = Ke(h) : l === "initial" ? m = Ge(fe(a?.states.find((u) => u.id === a.initial)), fe(t?.states.find((u) => u.id === t.initial))) : l === "name" && (m = Ge(a?.name || "Untitled workflow", t?.name || "Untitled workflow"));
  return { title: g, details: m ? [m] : [] };
}
function op(e, a, t, l) {
  const { code: o, what: r, detail: c } = e;
  if (o === "schema" || r === "visibility.remove")
    return r === "policy" ? { title: "Board limits and defaults", details: tp(a, t) } : r.startsWith("visibility") ? { title: "Who can see items", details: ap(a, t, l) } : r === "key_prefix" ? { title: "Item key prefix", details: [Ge(a.key_prefix ?? "Default", t.key_prefix ?? "Default")] } : { title: { plugins: "Board plugins changed", scopes: "Saved query filters changed", "rollup.recompute": "Calculated totals will update" }[r] ?? "Board settings changed", details: [] };
  if (o.startsWith("process ")) {
    const d = o.slice(8);
    return lp(e, a.processes?.find((m) => m.id === d), t.processes?.find((m) => m.id === d));
  }
  if (o.startsWith("item_type ")) {
    const d = o.slice(10), m = a.item_types?.find((p) => p.id === d), u = t.item_types?.find((p) => p.id === d);
    return { title: `${u?.title || m?.title || "Item type"} · ${ha[r] ?? "Item type changed"}`, details: r === "title" ? [Ge(m?.title || "Untitled item type", u?.title || "Untitled item type")] : [] };
  }
  if (o.startsWith("relation ")) {
    const d = o.slice(9), m = a.relation_types?.find((p) => p.id === d), u = t.relation_types?.find((p) => p.id === d), y = r === "label" ? [Ge([m?.outward, m?.inward].filter(Boolean).join(" / "), [u?.outward, u?.inward].filter(Boolean).join(" / "))] : [];
    return { title: `${u?.outward || m?.outward || "Link type"} · ${ha[r] ?? "Link type changed"}`, details: y };
  }
  const g = t.fields?.find((d) => d.code === o), b = a.fields?.find((d) => g?.id !== void 0 ? d.id === g.id : d.code === (r.startsWith("renamed from ") ? r.slice(13) : o)), v = g ?? b;
  if (!v) return { title: ha[r] ?? "Board settings changed", details: [] };
  const h = `${He(v)} · ${r.startsWith("renamed from ") ? "Field key" : ha[r] ?? "Field settings changed"}`;
  if (r.startsWith("options.")) {
    const d = b?.options ?? [], m = g?.options ?? [], u = d.findIndex((A) => A.id === c), y = m.findIndex((A) => A.id === c), p = d[u], w = m[y], T = w?.label || p?.label || "Untitled choice", V = p && w && p.label !== w.label ? [] : [T];
    if (p && w) {
      p.label !== w.label && V.push(Ge(p.label || "Untitled choice", w.label || "Untitled choice")), p.category !== w.category && V.push(`Category · ${Ge(p.category ? Nt(p.category) : "None", w.category ? Nt(w.category) : "None")}`);
      const A = p.order ?? u + 1, O = w.order ?? y + 1;
      A !== O && V.push(`Order · ${Ge(A, O)}`), p.color !== w.color && V.push(`Color · ${Ge(p.color ?? "Default", w.color ?? "Default")}`);
    }
    return { title: h, details: V };
  }
  return r === "title" && b && g ? { title: h, details: [Ge(He(b), He(g))] } : { title: h, details: [] };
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
}, pp = { key: 0 }, gp = /* @__PURE__ */ he({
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
    const a = e, t = {}, l = B(() => a.original ?? t), o = B(() => a.declaration ?? t), r = B(() => (a.plugins ?? []).flatMap((A) => {
      if (!A.config_schema) return [];
      const O = a.pluginConfigs?.[A.plugin], G = !l.value.plugins?.some((Z) => Z.use === A.plugin) && o.value.plugins?.some((Z) => Z.use === A.plugin);
      if (!O && !G) return [];
      const le = Hl(A.config_schema).map((Z) => {
        const ie = O?.[Z.key], re = Z.schema.items;
        if (Array.isArray(ie) && re && typeof re == "object" && re["x-choices"] === "board_item_types") {
          const de = ie.map((ce) => o.value.item_types?.find((ae) => ae.id === ce)?.title || Ee(String(ce)));
          return { title: Z.title, value: de.join(", ") || "Uses default" };
        }
        return ie === void 0 ? { title: Z.title, value: "Uses default" } : Z.schema.writeOnly || Z.schema.format === "password" || typeof ie == "object" ? { title: Z.title, value: "Set" } : { title: Z.title, value: typeof ie == "boolean" ? ie ? "On" : "Off" : String(ie) };
      });
      return le.length ? [{ id: A.plugin, title: A.title || A.plugin, fields: le }] : [];
    })), c = B(() => (o.value.processes ?? []).flatMap((A) => A.states.flatMap((O) => {
      const G = O.run?.flow_ref;
      return G ? [{ key: A.id + ":" + O.id, process: A.name || "Untitled process", state: fe(O), reference: G }] : [];
    }))), g = j(/* @__PURE__ */ new Map());
    we(c, async (A, O, G) => {
      const le = /* @__PURE__ */ new Map();
      g.value = le;
      let Z = !0;
      G(() => Z = !1), await Promise.all([...new Set(A.map((ie) => ie.reference.id))].map(async (ie) => {
        try {
          const re = (await zl.title(ie))?.trim();
          Z && re && !qi(re) && g.value.set(ie, re);
        } catch {
          Z && g.value.set(ie, "Flow title unavailable");
        }
      }));
    }, { immediate: !0 });
    const b = B(() => [l.value, o.value].flatMap((A) => (A.visibility?.levels ?? []).flatMap((O) => O.holders.flatMap((G) => "group" in G ? [{ kind: "group", id: G.group }] : "user" in G ? [{ kind: "user", id: G.user }] : [])))), v = Lo(() => a.boardId ?? "", b);
    function h(A) {
      if ("user" in A) return v.label({ kind: "user", id: A.user });
      if ("group" in A) return v.label({ kind: "group", id: A.group });
      if ("field" in A) {
        const O = o.value.fields?.find((G) => G.code === A.field) ?? l.value.fields?.find((G) => G.code === A.field);
        return O ? He(O) : "People from a field";
      }
      return "Service";
    }
    const d = (A) => A.map((O) => {
      const G = op(O, l.value, o.value, h);
      if (O.what === "plugins") {
        const le = new Set(l.value.plugins?.map((ie) => ie.use)), Z = new Set(o.value.plugins?.map((ie) => ie.use));
        for (const ie of a.plugins ?? [])
          le.has(ie.plugin) !== Z.has(ie.plugin) && G.details.push((Z.has(ie.plugin) ? "Enable " : "Turn off ") + (ie.title || "an available plugin"));
      }
      if (O.what === "plugin.config") {
        const le = a.plugins?.find((Z) => Z.plugin === O.code);
        return { change: O, title: (le?.title || "Plugin") + " settings changed", details: [] };
      }
      return { change: O, ...G };
    }), m = B(() => d(a.plan?.changes.filter((A) => A.class !== "refused" && A.what !== "field.remove") ?? [])), u = B(() => d(a.plan?.refused.filter((A) => A.what !== "field.remove") ?? [])), y = B(() => {
      const A = a.plan?.migration;
      return !A || !u.value.length ? A : u.value.every((O) => O.change.what === "options.remove") ? "Add a new field with the choices you want to keep. Copy existing values into it before removing the old field." : u.value.every((O) => O.change.what === "state.remove") ? "Choose where existing items should move before removing their state." : A;
    }), p = {
      unchanged: ["No changes", "secondary"],
      cosmetic: ["Labels or settings", "secondary"],
      additive: ["New definitions", "success"],
      semantic: ["Affects existing items", "warn"],
      refused: ["Blocked", "danger"],
      initial: ["First setup", "secondary"]
    }, w = (A) => p[A]?.[0] ?? "Review needed", T = (A) => p[A]?.[1] ?? "secondary";
    function V(A) {
      const { detail: O, ...G } = A;
      return al(A.what === "invalid" || A.what.startsWith("views.") || A.what.startsWith("automation") ? A : G);
    }
    return (A, O) => e.plan ? (i(), f("section", ip, [
      !e.plan.changes.length && !e.plan.refused.length && !e.configCount && !e.packReview ? (i(), f("p", np, "No changes to apply.")) : (i(), f(X, { key: 1 }, [
        n("header", sp, [
          O[0] || (O[0] = n("h3", null, "Impact on this board", -1)),
          k(s(Xe), {
            class: "kx-tag-sm",
            severity: T(e.plan.class)
          }, {
            default: W(() => [
              K(U(w(e.plan.class)), 1)
            ]),
            _: 1
          }, 8, ["severity"])
        ]),
        n("p", rp, U(s(Wi)[e.plan.class] || "Review the changes below."), 1),
        r.value.length ? (i(), f("section", dp, [
          O[1] || (O[1] = n("h3", null, "Plugin configuration", -1)),
          (i(!0), f(X, null, se(r.value, (G) => (i(), f("div", {
            key: G.id
          }, [
            n("strong", null, U(G.title), 1),
            (i(!0), f(X, null, se(G.fields, (le) => (i(), f("p", {
              key: le.title
            }, U(le.title) + " · " + U(le.value), 1))), 128))
          ]))), 128))
        ])) : D("", !0),
        y.value ? (i(), f("p", up, U(y.value), 1)) : e.follows.length ? (i(), f("p", cp, "Existing items in " + U(e.follows.join(", ")) + " will follow the updated workflow.", 1)) : D("", !0),
        c.value.length ? (i(), f("section", vp, [
          O[2] || (O[2] = n("h3", null, "Flow bindings", -1)),
          (i(!0), f(X, null, se(c.value, (G) => (i(), f("p", {
            key: G.key
          }, [
            K(U(G.process) + " / " + U(G.state) + " · ", 1),
            n("strong", null, U(g.value.get(G.reference.id) ?? "Published Flow") + " · v" + U(G.reference.version), 1)
          ]))), 128)),
          O[3] || (O[3] = n("p", { class: "work-muted work-small" }, "New entries use these exact published versions. Before replacing a binding, stop new entries, let existing runs and deliveries finish, pause the old launcher, save, then resume entries.", -1))
        ])) : D("", !0),
        ze(A.$slots, "default"),
        u.value.length ? (i(), f("h3", fp, "Blocked changes")) : D("", !0),
        (i(!0), f(X, null, se(u.value, (G, le) => (i(), H(s(jo), {
          key: le,
          severity: "error",
          role: "alert"
        }, {
          default: W(() => [
            n("strong", null, U(G.title), 1),
            (i(!0), f(X, null, se(G.details, (Z, ie) => (i(), f("p", { key: ie }, U(Z), 1))), 128)),
            n("p", null, U(V(G.change)), 1),
            k(Me, {
              class: "work-small",
              label: "Technical details"
            }, {
              default: W(() => [
                n("code", null, U(G.change.what), 1)
              ]),
              _: 2
            }, 1024)
          ]),
          _: 2
        }, 1024))), 128)),
        m.value.length ? (i(), f("table", mp, [
          O[4] || (O[4] = n("thead", null, [
            n("tr", null, [
              n("th", { scope: "col" }, "Change"),
              n("th", { scope: "col" }, "Impact")
            ])
          ], -1)),
          n("tbody", null, [
            (i(!0), f(X, null, se(m.value, (G, le) => (i(), f("tr", { key: le }, [
              n("td", null, [
                n("strong", null, U(G.title), 1),
                (i(!0), f(X, null, se(G.details, (Z, ie) => (i(), f("p", { key: ie }, U(Z), 1))), 128)),
                G.change.count ? (i(), f("p", pp, U(G.change.count) + " " + U(G.change.count === 1 ? "item" : "items"), 1)) : D("", !0)
              ]),
              n("td", null, [
                k(s(Xe), {
                  class: "kx-tag-sm",
                  severity: T(G.change.class)
                }, {
                  default: W(() => [
                    K(U(w(G.change.class)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ])
            ]))), 128))
          ])
        ])) : D("", !0)
      ], 64))
    ])) : D("", !0);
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
}, Cp = /* @__PURE__ */ he({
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
    const t = e, l = a, o = B(() => [
      { label: "Saved views", entries: t.plan.views?.map((h) => ({ id: h.id, name: h.title || h.id })) },
      { label: "Automations", entries: t.plan.automations?.map((h) => ({ id: h.id, name: h.id })) },
      { label: "Traits", entries: t.plan.traits?.map((h) => ({ id: h, name: h })) },
      { label: "Required plugins", entries: t.plan.plugins?.map((h) => ({ id: h, name: t.plugins?.find((d) => d.plugin === h)?.title || h })) }
    ].filter((h) => h.entries?.length));
    function r(h) {
      return t.original.processes?.find((d) => d.id === h)?.name || Ee(h);
    }
    function c(h) {
      const [d, ...m] = h.split("."), u = m.join(".");
      return d === "processes" ? r(u) : d === "fields" ? t.original.fields?.find((y) => y.code === u)?.title || Ee(u) : d === "item_types" ? t.original.item_types?.find((y) => y.id === u)?.title || Ee(u) : Ee(d);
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
    return (h, d) => (i(), f(X, null, [
      n("section", hp, [
        d[1] || (d[1] = n("h3", null, "Pack resources", -1)),
        n("p", null, [
          d[0] || (d[0] = K("Target version ", -1)),
          n("strong", null, U(e.plan.version), 1)
        ]),
        o.value.length ? (i(), f("p", bp, "Resources included in this plan.")) : D("", !0),
        (i(!0), f(X, null, se(o.value, (m) => (i(), f("div", {
          key: m.label
        }, [
          n("h4", null, U(m.label), 1),
          n("ul", null, [
            (i(!0), f(X, null, se(m.entries, (u) => (i(), f("li", {
              key: u.id
            }, U(u.name), 1))), 128))
          ])
        ]))), 128))
      ]),
      e.plan.conflicts.length ? (i(), f("section", yp, [
        d[4] || (d[4] = n("h3", null, "Local edits conflict", -1)),
        d[5] || (d[5] = n("p", { class: "work-muted work-small" }, "Choose which declaration to keep for each conflict, then review again.", -1)),
        (i(!0), f(X, null, se(e.plan.conflicts, (m) => (i(), f("div", {
          key: m.path,
          class: "work-stack work-tight"
        }, [
          n("label", kp, [
            K(U(c(m.path)), 1),
            k(s(me), {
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
            default: W(() => [
              n("div", wp, [
                n("section", null, [
                  d[2] || (d[2] = n("h4", null, "Local edits", -1)),
                  n("pre", $p, U(g(m.local_value)), 1)
                ]),
                n("section", null, [
                  d[3] || (d[3] = n("h4", null, "Pack changes", -1)),
                  n("pre", Vp, U(g(m.incoming)), 1)
                ])
              ])
            ]),
            _: 2
          }, 1024)
        ]))), 128))
      ])) : D("", !0),
      Object.keys(e.plan.maps).length ? (i(), f("section", xp, [
        d[6] || (d[6] = n("h3", null, "Required state maps", -1)),
        d[7] || (d[7] = n("p", { class: "work-muted work-small" }, "Review the proposed destinations for existing items. Each destination is editable.", -1)),
        (i(!0), f(X, null, se(e.plan.maps, (m, u) => (i(), f("div", {
          key: u,
          class: "work-stack"
        }, [
          n("h4", null, U(r(u)), 1),
          (i(!0), f(X, null, se(m, (y, p) => (i(), f("label", {
            key: p,
            class: "work-stack work-tight work-pack-review-field"
          }, [
            K("Move items from " + U(s(fe)(e.original.processes?.find((w) => w.id === u)?.states.find((w) => w.id === p))), 1),
            k(s(me), {
              "model-value": e.request.maps?.[u]?.[p],
              "aria-label": "Move items from " + s(fe)(e.original.processes?.find((w) => w.id === u)?.states.find((w) => w.id === p)),
              disabled: e.disabled,
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              options: e.plan.declaration.processes?.find((w) => w.id === u)?.states.map((w) => ({ label: s(fe)(w), value: w.id })) ?? [],
              "onUpdate:modelValue": (w) => v(u, p, w)
            }, null, 8, ["model-value", "aria-label", "disabled", "options", "onUpdate:modelValue"])
          ]))), 128))
        ]))), 128))
      ])) : D("", !0)
    ], 64));
  }
});
function Sp(e) {
  const { schema: a, configs: t, busy: l } = e, { packs: o, loading: r, error: c, load: g, reset: b } = Gi(), v = B(() => o.value.filter(Ki)), h = B(() => o.value.map(Hi)), d = j(!1), m = j(""), u = B(() => h.value.find((I) => I.id === m.value && !I.disabled)), y = j(), p = j(), w = j(), T = j(!1), V = j(""), A = j(), O = j(""), G = B(() => A.value?.result), le = B(() => !!G.value && G.value.status !== "done"), Z = B(() => !!y.value || e.schemaDirty()), ie = B(() => !l.value && !Z.value && !e.migrationPending() && !le.value), re = B(() => T.value ? p.value : void 0), de = B(() => !!re.value && !!w.value && JSON.stringify(w.value.request) === JSON.stringify(y.value)), ce = B(() => e.canReview() && !e.migrationPending() && !l.value && de.value && re.value?.class !== "refused" && !re.value?.refused.length && p.value?.conflicts.every((I) => !!y.value?.resolutions?.[I.path])), ae = B(() => v.value.find((I) => I.id === y.value?.pack)?.plugins.filter((I) => !a.value?.plugins?.some((P) => P.plugin === I.plugin && P.active)).map((I) => ({ use: I.plugin })) ?? []), L = B(() => v.value.find((I) => I.id === a.value?.pack?.id)?.title || "Installed pack"), ee = B(() => v.value.find((I) => I.id === a.value?.pack?.id)), z = B(() => !c.value && !!a.value?.outdated && h.value.some((I) => I.id === a.value?.pack?.id && !I.disabled)), te = B(() => c.value ? "Reload packs to check available upgrades." : le.value ? "Finish the current pack installation before upgrading." : z.value ? Z.value ? "Discard the current draft before upgrading." : e.migrationPending() ? "Finish the current migration before upgrading." : l.value ? "Wait for the current request to finish." : void 0 : "Install an available version of this pack to upgrade."), be = ia();
  function Te() {
    w.value = void 0;
  }
  function De() {
    be(), Te(), T.value = !1;
  }
  function Ue() {
    y.value = void 0, p.value = void 0, De();
  }
  function Oe() {
    Ue(), b(), A.value = void 0, O.value = "";
  }
  function ye() {
    V.value = "";
  }
  we(t, (I) => {
    y.value && (Object.keys(I).length ? y.value.plugin_configs = aa(I) : delete y.value.plugin_configs);
  }, { deep: !0, flush: "sync" });
  async function C() {
    if (!y.value || l.value || !e.canReview()) return;
    const I = be(), P = aa(y.value), E = JSON.stringify(y.value);
    l.value = !0, ye(), e.clearSaved();
    try {
      const M = await Ji(P, (R) => Jt.packPlan(e.boardId(), R));
      if (!I() || E !== JSON.stringify(y.value)) return;
      p.value = M.plan, T.value = !0, y.value = M.request, w.value = { request: aa(M.request), key: crypto.randomUUID() };
    } catch (M) {
      I() && (Te(), V.value = rt(M, "Could not review the pack."));
    } finally {
      l.value = !1;
    }
  }
  async function x() {
    if (!a.value?.pack || !ie.value || !z.value) return;
    const I = v.value.find((P) => P.id === a.value?.pack?.id);
    I && (y.value = fo(I, a.value.generation), e.openReview(), await C());
  }
  async function S() {
    const I = v.value.find((P) => P.id === m.value);
    !a.value || !I || !u.value || !ie.value || r.value || (y.value = fo(I, a.value.generation), d.value = !1, e.openReview(), await C());
  }
  async function $(I, P, E) {
    const M = e.boardId(), R = await Jt.packApply(M, I, P);
    e.boardId() === M && (A.value = { request: I, key: P, result: R, draft: E }, await e.applied(R.generation, E));
  }
  async function N() {
    if (!ce.value || !w.value) return !1;
    l.value = !0, ye();
    try {
      return await $(aa(w.value.request), w.value.key, e.draftSnapshot()), !0;
    } catch (I) {
      return V.value = rt(I, "Could not apply the pack upgrade."), !1;
    } finally {
      l.value = !1;
    }
  }
  async function F() {
    const I = A.value;
    if (!(!I || !le.value || l.value || !e.authorized())) {
      l.value = !0, O.value = "";
      try {
        await $(I.request, I.key, I.draft);
      } catch (P) {
        O.value = rt(P, "Could not continue the pack installation.");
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
    canManage: ie,
    title: L,
    installed: ee,
    upgradeAvailable: z,
    upgradeReason: te,
    request: y,
    preview: p,
    plan: re,
    reviewError: V,
    isReviewed: de,
    canApply: ce,
    plugins: ae,
    result: G,
    inProgress: le,
    operationError: O,
    install: S,
    upgrade: x,
    review: C,
    apply: N,
    continueInstallation: F,
    changed: Te,
    invalidate: De,
    clearReviewError: ye,
    clear: Ue,
    reset: Oe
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
}, dg = { class: "work-dialog-actions" }, ug = /* @__PURE__ */ he({
  __name: "BoardSettings",
  props: {
    boardId: {},
    embedded: { type: Boolean },
    focusBack: { type: Boolean },
    route: {}
  },
  emits: ["dirty-change", "navigate"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = un(), r = gt(), c = j();
    let g, b = "";
    const v = () => JSON.stringify([ht.value, Ue.value, ne.request, [...$e.value]]), h = B(() => ({
      value: "all-boards",
      label: t.embedded ? "All boards" : "Back to board",
      icon: t.embedded ? "tabler:table" : "tabler:layout-kanban"
    })), d = j();
    we(d, (Y) => {
      t.focusBack && Y?.$el.querySelector(".kx-settings-rail-item")?.focus();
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
    ], u = j("General"), y = {
      General: "general",
      "Item types": "items",
      Fields: "fields",
      Links: "links",
      Workflow: "workflow",
      Access: "access",
      Plugins: "plugins"
    }, p = j("");
    function w(Y, q = "") {
      u.value = Y, p.value = q ? y[Y] + "/" + q : "";
    }
    function T(Y, q = "") {
      w(Y, q), t.route !== void 0 && l("navigate", [y[Y], ...q ? [encodeURIComponent(q)] : []].join("/"));
    }
    function V(Y, q, _) {
      if (t.route === void 0 || y[u.value] !== Y || !_ && p.value !== Y + "/" + q) return;
      const xe = te.value?.declaration;
      (Y === "items" ? xe?.item_types?.some((Ae) => Ae.id === q) : Y === "fields" ? xe?.fields?.some((Ae) => Ae.code === q) : Y === "links" ? xe?.relation_types?.some((Ae) => Ae.id === q) : Y === "plugins" ? Oe.value?.schema_options.plugins.some((Ae) => Ae.plugin === q) : Y === "workflow" && xe?.processes?.some((Ae) => Ae.states.some((Re) => Ae.id + ".state." + Re.id === q) || Ae.transitions?.some((Re) => Ae.id + ".transition." + Re.id === q))) && T(u.value, _ ? q : "");
    }
    Po(ll, { selected: p, choose: V });
    function A(Y) {
      if (Y === h.value.value) {
        bi();
        return;
      }
      (Y === "General" || m.some((q) => q.items.some((_) => _.value === Y))) && T(Y);
    }
    async function O() {
      T("Access"), await mt(), c.value?.focus();
    }
    const G = {
      General: "Manage the board name, item key prefix and app.",
      "Item types": "Choose the fields, parent relationships and workflow for each kind of work.",
      Fields: "Choose what information people can capture on items.",
      Links: "Configure link types and how they appear on related items.",
      Workflow: "Select a state or transition to edit how work moves.",
      Access: "Who can use this board?",
      Plugins: "Choose which plugins this board uses."
    }, le = j(""), Z = j();
    function ie(Y, q, _) {
      _.currentTarget instanceof HTMLElement && (Z.value = { section: Y, type: q, opener: _.currentTarget }, Y === "Fields" && (le.value = q.id), T(Y));
    }
    function re(Y) {
      const q = Z.value;
      if (!q) return;
      Y !== void 0 && (q.type.process = Y);
      const _ = q.type.id, xe = te.value?.declaration.item_types?.some((Je) => Je.id === _);
      T("Item types", xe ? _ : ""), Z.value = void 0, q.section === "Fields" && mt(() => q.opener.focus());
    }
    const de = j(!1), ce = j(""), ae = j();
    we(u, (Y) => {
      c.value?.scrollTo({ top: 0 }), Z.value && Y !== Z.value.section && (Z.value = void 0);
    });
    function L() {
      de.value = !1, ce.value = "", ne.clearReviewError(), Ea.value = !1, Fe.value = !1;
    }
    async function ee(Y) {
      dl.value && (!mi() || $e.value.size || (ae.value = Y, de.value = !0, Oa()));
    }
    const z = j(/* @__PURE__ */ new Set(["General"]));
    we(u, (Y) => z.value.add(Y));
    const te = j(), be = j(), Te = j(), De = j({}), Ue = j({}), Oe = j(), ye = j(!1), C = j(!0), x = j(!1), S = j(""), $ = j(""), N = B(() => De.value.processes ?? []), F = B(() => ye.value && te.value ? [
      { heading: Te.value?.title || "Board settings", items: [{ value: "General", label: "General", icon: "tabler:settings" }] },
      ...m
    ] : []), I = j(), P = j(!1), E = ia();
    async function M(Y) {
      const q = E();
      P.value = !1;
      try {
        const _ = await Et.stateCounts(Y);
        q() && (I.value = _);
      } catch {
        q() && (P.value = !0, I.value = void 0);
      }
    }
    we(u, (Y) => {
      ye.value && Y === "Workflow" && M(t.boardId);
    });
    const R = j(), J = j(), Ve = j(""), ue = j({}), Fe = j(!1), Ze = B(() => ne.request ? [] : Yi(R.value)), It = B(() => Ze.value.every((Y) => Y.resolution !== "keep") && (!Ze.value.some((Y) => Y.resolution === "drop") || Fe.value)), Ft = j([]), Qe = j(!1), Lt = j(0), $e = j(/* @__PURE__ */ new Set()), Dt = j(), lo = ia(), il = ia(), ht = B(() => ml(De.value, te.value?.declaration ?? {})), oo = B(() => $e.value.size > 0 || !!te.value && (JSON.stringify(ht.value) !== JSON.stringify(ml(te.value.declaration, te.value.declaration)) || Object.keys(Ue.value).length > 0)), Ua = B(() => !!be.value?.migration_error || Te.value?.status === "migrating"), $t = B(() => !!te.value && !!be.value && te.value.generation !== be.value.generation), nl = () => ye.value && !$t.value && !$e.value.size, ne = Ii(Sp({
      boardId: () => t.boardId,
      schema: te,
      configs: Ue,
      busy: x,
      schemaDirty: () => oo.value,
      migrationPending: () => Ua.value,
      canReview: nl,
      authorized: () => ye.value,
      draftSnapshot: v,
      openReview: () => {
        ae.value = void 0, de.value = !0;
      },
      clearSaved: () => {
        $.value = "";
      },
      applied: gi
    })), di = B(() => {
      const Y = te.value?.pack;
      if (Y)
        return {
          id: Y.id,
          version: Y.version,
          title: ne.title,
          description: ne.installed?.description,
          requires: ne.installed?.requires ?? [],
          outdated: te.value?.outdated,
          canUpgrade: ne.upgradeAvailable && ne.canManage,
          upgradeReason: ne.upgradeReason
        };
    }), Bt = B(() => ne.request ? ne.plan : R.value), sl = B(() => ne.request ? ne.reviewError : ce.value), rl = B(() => [...Ft.value, ...Bt.value?.refused ?? []]), Aa = B(() => !!ne.request || oo.value), dl = B(() => Aa.value && !(ne.inProgress && ne.request)), ul = j(!1), io = B(() => Aa.value || ul.value);
    we(io, (Y) => l("dirty-change", Y), { immediate: !0, flush: "sync" });
    const ui = B(() => (!da.value.renamed.length || Ea.value) && nl() && !x.value && !Qe.value && !Ua.value && R.value && (R.value.changes.length > 0 || Object.keys(Ue.value).length > 0) && R.value.class !== "refused" && !R.value.refused.length && It.value && J.value?.matches(ht.value, te.value?.generation ?? -1, Ue.value, ue.value)), no = B(() => ne.request ? ne.canApply : ui.value), so = B(() => ne.request ? ne.isReviewed : !!R.value), Ea = j(!1), da = B(() => {
      const Y = te.value?.declaration, q = [], _ = [];
      for (const xe of N.value) {
        const Je = Y?.item_types?.filter((Re) => Re.process === xe.id) ?? [], Ae = Y?.processes?.find((Re) => Re.id === xe.id);
        for (const Re of Ae?.states ?? []) {
          const Yt = xe.states.find((zt) => zt.id === Re.id);
          if (Yt && Yt.name === Re.name) continue;
          const fl = [...Bt.value?.refused ?? [], ...Bt.value?.changes ?? []].find((zt) => zt.code === "process " + xe.id && zt.detail === Re.id && ["state.remove", "state.map"].includes(zt.what))?.count ?? Je.reduce((zt, ki) => zt + (I.value?.[ki.id]?.[Re.id] ?? 0), 0);
          fl && (Yt ? _.push({ process: xe, state: Re, name: fe(Yt), count: fl }) : q.push({ process: xe, state: Re, count: fl }));
        }
      }
      return { removed: q, renamed: _ };
    });
    function ci(Y, q, _) {
      Y.map = { ...Y.map, [q]: _ }, Oa();
    }
    const ro = B(() => ne.preview?.declaration ?? J.value?.declaration), vi = B(() => {
      const Y = ro.value;
      return !Bt.value || !Y ? [] : Xi(Bt.value, Y).map((q) => Y.processes?.find((_) => _.id === q)?.name || "Untitled process");
    });
    function bt() {
      Ft.value = [], il(), R.value = void 0, J.value = void 0, Ve.value = "", ne.invalidate();
    }
    we([ht, Ue], () => {
      ue.value = {}, Fe.value = !1, bt();
    }, { deep: !0, flush: "sync" });
    function fi(Y, q) {
      ue.value = { ...ue.value, [Y]: q }, Fe.value = !1, bt(), Oa();
    }
    we(Aa, (Y) => {
      Y && ($.value = "");
    });
    function ua(Y, q) {
      q ? $e.value.delete(Y) : $e.value.add(Y), bt();
    }
    function cl(Y) {
      ne.clear(), Z.value = void 0, Lt.value++, te.value = Y, De.value = aa(Y.declaration), Ue.value = {}, $e.value.clear(), bt();
    }
    async function ut(Y = !1) {
      const q = lo();
      try {
        const [_, xe, Je] = await Promise.all([Et.schema(t.boardId, void 0, !0).catch((Re) => {
          if (Re instanceof Dl && Re.details?.code === "board_schema_missing") return { generation: 0, declaration: {}, compiled: {}, key_prefix: "", as_of: 0 };
          throw Re;
        }), Et.options(t.boardId), Et.boards()]);
        if (!q()) return;
        if (ye.value = xe.access.admin, Oe.value = xe, Te.value = Je.find((Re) => Re.board_id === t.boardId), !ye.value) {
          te.value = void 0, De.value = {}, bt();
          return;
        }
        S.value = "";
        const Ae = Zi(_);
        be.value = Ae, g !== void 0 && Ae.generation >= g ? (g = void 0, b === v() && cl(Ae), b = "") : (Y || !te.value || !Aa.value && Ae.generation !== te.value.generation) && cl(Ae), $t.value && bt(), await ne.load(q), q() && u.value === "Workflow" && M(t.boardId);
      } catch (_) {
        if (!q()) return;
        _ instanceof Dl && (_.status === 403 || _.kind?.toLowerCase() === "permission_denied") && (ye.value = !1), bt(), S.value = rt(_, "Could not load board settings.");
      } finally {
        q() && (C.value = !1);
      }
    }
    function mi() {
      for (const Y of Array.from(Dt.value?.elements ?? []))
        if ((Y instanceof HTMLInputElement || Y instanceof HTMLSelectElement || Y instanceof HTMLTextAreaElement) && !(Y.form !== Dt.value || Y.closest('[style*="display: none"]:not(.p-accordioncontent)')) && !Y.reportValidity()) {
          const _ = Y.closest('.p-accordioncontent[style*="display: none"]')?.closest(".kx-disclosure")?.querySelector('.kx-disclosure-toggle[aria-expanded="false"]');
          return _ && (_.click(), mt(() => Y.reportValidity())), !1;
        }
      return !0;
    }
    async function Oa() {
      if (ne.request) return ne.review();
      if (!te.value || x.value || !nl()) return;
      const Y = il(), q = mo(ht.value, te.value.generation, Ue.value, ue.value);
      x.value = !0, ce.value = "", $.value = "";
      try {
        const _ = (q.declaration.processes ?? []).some((Je) => te.value?.declaration.processes?.find((Ae) => Ae.id === Je.id)?.states.some((Ae) => Je.states.some((Re) => Re.id === Ae.id && Re.name !== Ae.name))), [xe] = await Promise.all([
          Jt.plan(t.boardId, q),
          _ ? M(t.boardId) : void 0
        ]);
        if (_ && P.value) {
          bt(), ce.value = "Could not check which items use the renamed states. Check the impact again.";
          return;
        }
        if (!Y() || $e.value.size || !q.matches(ht.value, te.value.generation, Ue.value, ue.value)) return;
        R.value = xe, J.value = q, Ve.value = crypto.randomUUID(), de.value = !0;
      } catch (_) {
        Y() && (bt(), ce.value = rt(_, "Could not review changes."), Ft.value = Qi(_, ht.value));
      } finally {
        x.value = !1;
      }
    }
    async function pi() {
      if (!no.value) return;
      if (ne.request) {
        await ne.apply() && L();
        return;
      }
      if (!J.value) return;
      x.value = !0, ce.value = "", $.value = "";
      const Y = v();
      try {
        g = (await Jt.apply(t.boardId, J.value, Ve.value)).generation, b = Y, await ut(), $.value = "Board changes applied.", L();
      } catch (q) {
        ce.value = rt(q, "Could not apply the board changes.");
      } finally {
        x.value = !1;
      }
    }
    async function gi(Y, q) {
      q === v() && (g = Y, b = q), await ut();
    }
    async function hi() {
      if (!x.value) {
        x.value = !0, S.value = "";
        try {
          const Y = await Jt.resume(t.boardId);
          $.value = Y.resumed ? "Migration resumes." : "Migration is already running.", await ut();
        } catch (Y) {
          S.value = rt(Y, "Could not resume migration.");
        } finally {
          x.value = !1;
        }
      }
    }
    async function Ra(Y, q) {
      if (!te.value || !ye.value || x.value || Qe.value) return "Wait for the current change to finish.";
      if ($t.value) return "Discard the stale draft before removing a definition.";
      const _ = te.value.generation, xe = JSON.stringify(ht.value), Je = aa(De.value);
      Ta(Je, Y, q), Qe.value = !0;
      try {
        const Ae = await Jt.plan(t.boardId, mo(ml(Je, te.value.declaration), _, Ue.value));
        if (!ye.value || $t.value || te.value.generation !== _ || JSON.stringify(ht.value) !== xe) return "The draft changes during the check. Try the removal again.";
        const Re = _i(Ae, Y, q);
        if (Re) return Re;
        if (Ae.refused.some((Yt) => Yt.what !== "field.remove")) return "Resolve the blocked changes in your draft before removing this definition.";
      } catch (Ae) {
        return rt(Ae, "Could not check this removal.");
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
      g = void 0, be.value && cl(be.value), $.value = "", S.value = "", L();
    }
    we(() => t.boardId, () => {
      ul.value = !1, g = void 0, ne.reset(), te.value = void 0, be.value = void 0, Te.value = void 0, Ue.value = {}, $e.value.clear(), E(), I.value = void 0, le.value = "", Z.value = void 0, z.value = /* @__PURE__ */ new Set(["General"]), w("General"), L(), ye.value = !1, C.value = !0, ut(!0);
    }), we([() => t.route, () => t.boardId], ([Y]) => {
      if (Y === void 0) return;
      const [q, _] = Y.split("/"), xe = Object.keys(y).find((Ae) => y[Ae] === q) ?? "General";
      let Je = "";
      try {
        _ && (Je = decodeURIComponent(_));
      } catch {
      }
      xe === "Fields" && Je && p.value !== "fields/" + Je && (le.value = ""), w(xe, Je), z.value.add(xe);
    }, { immediate: !0 });
    let vl = () => {
    };
    return we(() => t.boardId, (Y) => {
      vl(), vl = en(`component.${Y}`, () => {
        ut();
      });
    }, { immediate: !0 }), wi(ut), Kl(() => {
      vl(), lo(), il(), E(), ne.invalidate();
    }), (Y, q) => (i(), f("section", {
      class: dt(["work-settings-shell work-ia", { "work-embedded": e.embedded }])
    }, [
      n("div", Tp, [
        k(dn, {
          ref_key: "rail",
          ref: d,
          label: "Board settings sections",
          value: u.value,
          groups: F.value,
          "leading-item": h.value,
          "onUpdate:value": A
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
            ye.value && te.value ? (i(), H(Ff, {
              key: 0,
              title: u.value,
              description: G[u.value]
            }, xa({ _: 2 }, [
              dl.value || u.value === "Plugins" ? {
                name: "actions",
                fn: W(() => [
                  u.value === "Plugins" ? (i(), H(s(Q), {
                    key: 0,
                    label: "Refresh status",
                    severity: "secondary",
                    outlined: "",
                    disabled: x.value || C.value,
                    onClick: q[0] || (q[0] = (_) => ut())
                  }, {
                    icon: W(() => [
                      k(s(ve), {
                        icon: "tabler:refresh",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["disabled"])) : D("", !0),
                  dl.value ? (i(), H(Lf, {
                    key: 1,
                    busy: x.value,
                    "discard-disabled": Qe.value,
                    "review-disabled": Qe.value || Ua.value || $t.value || $e.value.size > 0,
                    onDiscard: yi,
                    onReview: ee
                  }, null, 8, ["busy", "discard-disabled", "review-disabled"])) : D("", !0)
                ]),
                key: "0"
              } : void 0
            ]), 1032, ["title", "description"])) : D("", !0),
            S.value ? (i(), f("div", Up, [
              n("p", Ap, U(S.value), 1),
              k(s(Q), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                onClick: q[1] || (q[1] = (_) => ut())
              })
            ])) : D("", !0),
            $.value ? (i(), f("p", Ep, U($.value), 1)) : D("", !0),
            C.value ? (i(), f("p", Op, "Loading board settings…")) : !ye.value && !S.value ? (i(), f("p", Rp, "Ask a board administrator to grant you access to these settings.")) : D("", !0),
            ye.value && te.value ? (i(), f("div", Pp, [
              ne.result ? (i(), f("section", Np, [
                ne.inProgress ? (i(), f("p", Mp, [
                  q[28] || (q[28] = K("Pack installation status ", -1)),
                  n("strong", null, U(s(Ee)(ne.result.status)), 1)
                ])) : (i(), f("p", Fp, "Pack applied.")),
                n("p", Lp, [
                  q[29] || (q[29] = K("Operation ", -1)),
                  n("code", null, U(ne.result.operation_id), 1),
                  q[30] || (q[30] = K(" · Job ", -1)),
                  n("code", null, U(ne.result.job_id), 1)
                ]),
                ne.operationError ? (i(), f("p", Bp, U(ne.operationError), 1)) : D("", !0),
                ne.inProgress ? (i(), f("div", zp, [
                  k(s(Q), {
                    label: "Continue pack installation",
                    severity: "secondary",
                    outlined: "",
                    loading: x.value,
                    disabled: x.value,
                    onClick: ne.continueInstallation
                  }, null, 8, ["loading", "disabled", "onClick"])
                ])) : D("", !0)
              ])) : D("", !0),
              $t.value ? (i(), f("p", jp, "Someone saved new settings while you were editing. Discard this draft to load their changes.")) : D("", !0),
              Ua.value ? (i(), f("div", qp, [
                n("p", null, U(be.value?.migration_error ? "Updating existing items paused." : "Updating existing items…"), 1),
                be.value?.migration_error ? (i(), H(Me, {
                  key: 0,
                  label: "Technical details"
                }, {
                  default: W(() => [
                    K(U(be.value.migration_error), 1)
                  ]),
                  _: 1
                })) : D("", !0),
                be.value?.migration_error ? (i(), H(s(Q), {
                  key: 1,
                  label: "Resume updating items",
                  severity: "secondary",
                  disabled: x.value,
                  outlined: "",
                  onClick: hi
                }, null, 8, ["disabled"])) : D("", !0)
              ])) : D("", !0),
              vt(k(ep, {
                draft: De.value,
                schema: be.value ?? te.value,
                board: Te.value,
                active: u.value === "General",
                "board-apps": Oe.value?.schema_options.ui_apps,
                "draft-form": s(r),
                disabled: x.value || Qe.value,
                "pack-title": te.value.pack ? ne.title : void 0,
                outdated: te.value.outdated,
                "upgrade-reason": ne.upgradeReason,
                "can-upgrade": ne.upgradeAvailable && ne.canManage,
                "can-install": ne.canManage,
                "pack-error": ne.error,
                onUpgrade: ne.upgrade,
                onInstall: q[2] || (q[2] = (_) => ne.installing = !0),
                onRetry: q[3] || (q[3] = (_) => ne.load()),
                onDirtyChange: q[4] || (q[4] = (_) => ul.value = _),
                onSaved: q[5] || (q[5] = (_) => ut()),
                onShare: O
              }, null, 8, ["draft", "schema", "board", "active", "board-apps", "draft-form", "disabled", "pack-title", "outdated", "upgrade-reason", "can-upgrade", "can-install", "pack-error", "onUpgrade"]), [
                [Vt, u.value === "General"]
              ]),
              n("form", {
                id: s(r),
                ref_key: "editor",
                ref: Dt,
                onSubmit: q[19] || (q[19] = Pe((_) => ee(), ["prevent"]))
              }, [
                (i(), f("fieldset", {
                  key: Lt.value,
                  class: "work-settings-fieldset",
                  disabled: x.value || Qe.value,
                  inert: x.value || Qe.value || void 0
                }, [
                  z.value.has("Item types") ? vt((i(), H($d, {
                    key: 0,
                    class: "work-ia-section",
                    draft: De.value,
                    "guard-removal": Ra,
                    issues: rl.value,
                    onCreateField: q[6] || (q[6] = (_, xe) => ie("Fields", _, xe)),
                    onCreateWorkflow: q[7] || (q[7] = (_, xe) => ie("Workflow", _, xe))
                  }, null, 8, ["draft", "issues"])), [
                    [Vt, u.value === "Item types"]
                  ]) : D("", !0),
                  z.value.has("Fields") ? vt((i(), H(nd, {
                    key: 1,
                    class: "work-ia-section",
                    "board-id": e.boardId,
                    "installed-types": Oe.value?.schema_options.field_types,
                    draft: De.value,
                    compiled: te.value.compiled,
                    "guard-removal": Ra,
                    issues: rl.value,
                    "item-type": le.value,
                    "onUpdate:itemType": q[8] || (q[8] = (_) => le.value = _),
                    "create-for-item-type": Z.value?.section === "Fields",
                    onCreated: q[9] || (q[9] = (_) => re()),
                    onCancelCreation: q[10] || (q[10] = (_) => re()),
                    onValidity: q[11] || (q[11] = (_, xe) => ua("fields:" + _, xe))
                  }, null, 8, ["board-id", "installed-types", "draft", "compiled", "issues", "item-type", "create-for-item-type"])), [
                    [Vt, u.value === "Fields"]
                  ]) : D("", !0),
                  z.value.has("Links") ? vt((i(), H(Mv, {
                    key: 2,
                    class: "work-ia-section",
                    draft: De.value,
                    "guard-removal": Ra
                  }, null, 8, ["draft"])), [
                    [Vt, u.value === "Links"]
                  ]) : D("", !0),
                  z.value.has("Workflow") ? vt((i(), f("section", Kp, [
                    P.value ? (i(), f("p", Hp, [
                      q[31] || (q[31] = K("Item counts are unavailable. ", -1)),
                      k(s(Q), {
                        label: "Reload counts",
                        text: "",
                        onClick: q[12] || (q[12] = (_) => M(e.boardId))
                      })
                    ])) : D("", !0),
                    k(gv, {
                      "board-id": e.boardId,
                      draft: De.value,
                      "guard-removal": Ra,
                      issues: rl.value,
                      counts: I.value,
                      "count-types": te.value.declaration.item_types,
                      guards: Oe.value?.schema_options.guards,
                      "create-for-item-type": Z.value?.section === "Workflow",
                      "creation-opener": Z.value?.opener,
                      onCreated: re,
                      onCancelCreation: q[13] || (q[13] = (_) => re()),
                      onValidity: q[14] || (q[14] = (_, xe) => ua("process:" + _, xe))
                    }, null, 8, ["board-id", "draft", "issues", "counts", "count-types", "guards", "create-for-item-type", "creation-opener"])
                  ], 512)), [
                    [Vt, u.value === "Workflow"]
                  ]) : D("", !0),
                  z.value.has("Access") ? vt((i(), H(dm, {
                    key: 4,
                    active: u.value === "Access",
                    "board-id": e.boardId,
                    draft: De.value,
                    board: Te.value,
                    busy: x.value,
                    onValidity: q[15] || (q[15] = (_) => ua("visibility", _))
                  }, null, 8, ["active", "board-id", "draft", "board", "busy"])), [
                    [Vt, u.value === "Access"]
                  ]) : D("", !0),
                  z.value.has("Plugins") ? vt((i(), f("section", Jp, [
                    k(Io, {
                      "board-id": e.boardId,
                      draft: De.value,
                      schema: be.value ?? te.value,
                      options: Oe.value?.schema_options.plugins ?? [],
                      filters: Oe.value?.schema_options.scopes,
                      configs: Ue.value,
                      disabled: x.value,
                      pack: di.value,
                      onConfigured: q[16] || (q[16] = (_) => {
                        bt(), ut();
                      }),
                      onRefresh: q[17] || (q[17] = (_) => ut()),
                      onReview: ee,
                      onUpgrade: ne.upgrade,
                      onValidity: q[18] || (q[18] = (_, xe) => ua("plugin:" + _, xe))
                    }, null, 8, ["board-id", "draft", "schema", "options", "filters", "configs", "disabled", "pack", "onUpgrade"])
                  ], 512)), [
                    [Vt, u.value === "Plugins"]
                  ]) : D("", !0)
                ], 8, Gp))
              ], 40, Wp),
              k(Ul, {
                visible: de.value,
                label: "Review changes",
                busy: x.value,
                "return-focus": ae.value,
                class: "work-review-sheet",
                onClose: L
              }, {
                default: W(() => [
                  n("div", Yp, [
                    n("header", null, [
                      q[32] || (q[32] = n("h2", null, "Review changes", -1)),
                      n("p", Xp, U(Te.value?.title), 1)
                    ]),
                    n("div", {
                      class: "work-review-content work-stack",
                      "aria-busy": x.value
                    }, [
                      x.value ? (i(), f("p", Qp, U(Bt.value ? "Applying or checking changes…" : "Checking the impact on your board…"), 1)) : D("", !0),
                      sl.value ? (i(), f("p", _p, U(sl.value), 1)) : D("", !0),
                      $t.value ? (i(), f("p", eg, "The board changed while you were editing. Close this review and discard the draft to load the latest settings.")) : D("", !0),
                      de.value && !ne.request && (da.value.removed.length || da.value.renamed.length) ? (i(), H(kv, {
                        key: 3,
                        removed: da.value.removed,
                        renamed: da.value.renamed,
                        disabled: x.value || Qe.value,
                        confirmed: Ea.value,
                        "onUpdate:confirmed": q[20] || (q[20] = (_) => Ea.value = _),
                        onDestination: ci
                      }, null, 8, ["removed", "renamed", "disabled", "confirmed"])) : D("", !0),
                      de.value && Ze.value.length ? (i(), H(wn, {
                        key: 4,
                        removals: Ze.value,
                        original: te.value.declaration,
                        draft: ht.value,
                        choices: ue.value,
                        disabled: x.value,
                        "drop-confirmed": Fe.value,
                        "onUpdate:dropConfirmed": q[21] || (q[21] = (_) => Fe.value = _),
                        onChoose: fi
                      }, null, 8, ["removals", "original", "draft", "choices", "disabled", "drop-confirmed"])) : D("", !0),
                      de.value && ne.request && ne.plugins.length ? (i(), H(Io, {
                        key: 5,
                        "board-id": e.boardId,
                        draft: { plugins: ne.plugins },
                        schema: be.value ?? te.value,
                        options: Oe.value?.schema_options.plugins.filter((_) => ne.plugins.some((xe) => xe.use === _.plugin)) ?? [],
                        configs: Ue.value,
                        disabled: x.value,
                        "activation-locked": "",
                        onValidity: q[22] || (q[22] = (_, xe) => ua("pack-plugin:" + _, xe))
                      }, null, 8, ["board-id", "draft", "schema", "options", "configs", "disabled"])) : D("", !0),
                      de.value ? (i(), H(gp, {
                        key: 6,
                        "board-id": e.boardId,
                        original: te.value.declaration,
                        declaration: ro.value,
                        plan: Bt.value,
                        follows: vi.value,
                        "config-count": Object.keys(Ue.value).length,
                        "plugin-configs": J.value?.plugin_configs,
                        "pack-review": !!ne.preview,
                        plugins: Oe.value?.schema_options.plugins
                      }, {
                        default: W(() => [
                          ne.preview && ne.request ? (i(), H(Cp, {
                            key: 0,
                            plan: ne.preview,
                            request: ne.request,
                            original: te.value.declaration,
                            plugins: Oe.value?.schema_options.plugins,
                            disabled: x.value,
                            onChange: ne.changed
                          }, null, 8, ["plan", "request", "original", "plugins", "disabled", "onChange"])) : D("", !0)
                        ]),
                        _: 1
                      }, 8, ["board-id", "original", "declaration", "plan", "follows", "config-count", "plugin-configs", "pack-review", "plugins"])) : D("", !0),
                      !x.value && !so.value && !$t.value && !sl.value ? (i(), f("p", tg, "Check the impact again before applying.")) : D("", !0)
                    ], 8, Zp),
                    n("footer", ag, [
                      k(s(Q), {
                        label: "Keep editing",
                        severity: "secondary",
                        outlined: "",
                        disabled: x.value,
                        onClick: L
                      }, null, 8, ["disabled"]),
                      so.value ? (i(), H(s(Q), {
                        key: 1,
                        label: "Apply changes",
                        disabled: !no.value,
                        loading: x.value,
                        onClick: pi
                      }, null, 8, ["disabled", "loading"])) : (i(), H(s(Q), {
                        key: 0,
                        label: "Check impact",
                        disabled: x.value || $t.value || !!$e.value.size,
                        onClick: Oa
                      }, null, 8, ["disabled"]))
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["visible", "busy", "return-focus"]),
              Qe.value ? (i(), f("p", lg, "Checking what uses this setting…")) : D("", !0)
            ])) : D("", !0)
          ], 8, Dp)
        ])
      ]),
      ye.value ? (i(), H(Ul, {
        key: 0,
        visible: ne.installing,
        label: "Install pack",
        busy: x.value,
        onClose: q[27] || (q[27] = (_) => ne.installing = !1)
      }, {
        default: W(() => [
          ne.installing ? (i(), f("form", {
            key: 0,
            class: "work-dialog-box work-stack",
            onSubmit: q[26] || (q[26] = Pe(
              //@ts-ignore
              (..._) => ne.install && ne.install(..._),
              ["prevent"]
            ))
          }, [
            q[33] || (q[33] = n("h2", null, "Install a pack", -1)),
            q[34] || (q[34] = n("p", { class: "work-muted work-small" }, "Packs give an empty board a starting setup. Review checks whether this board is eligible.", -1)),
            ne.loading ? (i(), f("p", og, "Loading packs…")) : ne.error ? (i(), f("div", ig, [
              n("p", ng, U(ne.error), 1),
              k(s(Q), {
                label: "Reload packs",
                severity: "secondary",
                outlined: "",
                onClick: q[23] || (q[23] = (_) => ne.load())
              })
            ])) : ne.choices.length ? (i(), H(s(Oi), {
              key: 2,
              modelValue: ne.installPack,
              "onUpdate:modelValue": q[24] || (q[24] = (_) => ne.installPack = _),
              "aria-label": "Pack to install",
              dataKey: "id",
              optionLabel: (_) => [_.title, _.unavailable].filter(Boolean).join(". "),
              optionValue: "id",
              optionDisabled: "disabled",
              options: ne.choices
            }, {
              option: W(({ option: _ }) => [
                n("span", null, [
                  K(U(_.title), 1),
                  _.unavailable ? (i(), f("small", sg, U(_.unavailable), 1)) : D("", !0)
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "optionLabel", "options"])) : (i(), f("p", rg, "No available packs were found.")),
            n("footer", dg, [
              k(s(Q), {
                label: "Cancel",
                severity: "secondary",
                outlined: "",
                onClick: q[25] || (q[25] = (_) => ne.installing = !1)
              }),
              k(s(Q), {
                type: "submit",
                label: "Review pack",
                disabled: !ne.installChoice || !ne.canManage || ne.loading || !!ne.error
              }, null, 8, ["disabled"])
            ])
          ], 32)) : D("", !0)
        ]),
        _: 1
      }, 8, ["visible", "busy"])) : D("", !0)
    ], 2));
  }
}), cg = /* @__PURE__ */ he({
  __name: "SettingsRoot",
  setup(e) {
    const a = $i(), t = Vi();
    return Po(Wo, (l) => {
      a.value.embedded && l.name === "boards" ? t("back-to-boards", {}) : t("navigate", { route: cn(l) });
    }), (l, o) => (i(), H(ug, {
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
