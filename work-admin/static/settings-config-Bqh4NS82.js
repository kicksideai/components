import { u as wi, a as $i, b as Vi, P as xi } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as he, useModel as Wl, openBlock as n, createBlock as K, unref as r, withCtx as j, createVNode as b, createTextVNode as G, toDisplayString as A, renderSlot as ze, mergeModels as Gl, computed as F, ref as z, watch as ke, resolveDynamicComponent as Va, normalizeProps as Ci, guardReactiveProps as Si, createSlots as xa, createElementVNode as s, normalizeClass as ut, createElementBlock as f, Fragment as Y, renderList as se, createCommentVNode as U, inject as al, useId as bt, useSlots as Eo, Transition as Kl, withDirectives as mt, vShow as Ct, onBeforeUnmount as Vt, onMounted as Sa, onUnmounted as Hl, resolveComponent as Oo, withKeys as qe, withModifiers as Ne, nextTick as gt, normalizeStyle as Ti, watchEffect as Ro, provide as Po, reactive as Ii } from "vue";
import Di from "primevue/accordion";
import Ui from "primevue/accordioncontent";
import Ai from "primevue/accordionheader";
import Ei from "primevue/accordionpanel";
import Oi from "primevue/listbox";
import { m as za, g as uo, s as me, h as Ri, t as Ke, d as Pi, i as Xt, j as Ee, k as Je, n as Kt, r as co, w as Ot, f as dt, l as ia, o as nt, q as No, v as Mo, x as Mt, y as Fo, c as Jl, z as ll, e as Ha, A as Ta, B as Ni, C as Ja, D as Ul, E as Mi, F as ta, G as Fi, H as Li, _ as Al, I as vo, J as Bi, K as zi, L as Lo, M as ji, N as qi, u as Wi, a as Gi, p as Ki, O as aa, P as Hi, Q as fo, R as Ji, S as pl, T as Yi, U as Xi, V as mo, W as Zi, X as Qi } from "./usePackDiscovery-FybHp_Cg.js";
import Z from "primevue/button";
import { Icon as ue } from "@iconify/vue";
import { api as El, host as Bo, on as _i } from "@wippy-fe/proxy";
import Pt from "primevue/checkbox";
import en from "primevue/radiobutton";
import Ze from "primevue/tag";
import lt from "primevue/toggleswitch";
import sa from "primevue/textarea";
import Te from "primevue/inputtext";
import fe from "primevue/select";
import St from "primevue/inputnumber";
import { e as Nt, u as zo } from "./mount-BIPmh404.js";
import Yl from "primevue/selectbutton";
import jo from "primevue/message";
const gl = (e, a) => e.x > a.x && e.x < a.x + a.width && e.y > a.y && e.y < a.y + a.height;
function tn(e, a, t) {
  return e.x === a.x ? e.x > t.x && e.x < t.x + t.width && Math.max(e.y, a.y) > t.y && Math.min(e.y, a.y) < t.y + t.height : e.y > t.y && e.y < t.y + t.height && Math.max(e.x, a.x) > t.x && Math.min(e.x, a.x) < t.x + t.width;
}
function qt(e, a, t) {
  const l = [.../* @__PURE__ */ new Set([e.x, a.x, ...t.flatMap((S) => [S.x, S.x + S.width])])].sort((S, w) => S - w), o = [.../* @__PURE__ */ new Set([e.y, a.y, ...t.flatMap((S) => [S.y, S.y + S.height])])].sort((S, w) => S - w);
  l.unshift(l[0] - 24), l.push(l.at(-1) + 24), o.unshift(o[0] - 24), o.push(o.at(-1) + 24);
  const d = l.length, v = o.indexOf(a.y) * d + l.indexOf(a.x), m = o.indexOf(e.y) * d + l.indexOf(e.x), g = (S) => ({ x: l[S % d], y: o[Math.floor(S / d)] }), i = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), u = [];
  function I(S) {
    u.push(S);
    let w = u.length - 1;
    for (; w; ) {
      const O = w - 1 >> 1;
      if (u[O].priority <= S.priority) break;
      u[w] = u[O], w = O;
    }
    u[w] = S;
  }
  function h() {
    const S = u[0], w = u.pop();
    if (u.length) {
      let O = 0;
      for (; O * 2 + 1 < u.length; ) {
        let R = O * 2 + 1;
        if (R + 1 < u.length && u[R + 1].priority < u[R].priority && R++, w.priority <= u[R].priority) break;
        u[O] = u[R], O = R;
      }
      u[O] = w;
    }
    return S;
  }
  const y = (S) => Math.abs(S.x - a.x) + Math.abs(S.y - a.y);
  for (const S of [0, 1]) {
    const w = m * 2 + S;
    i.set(w, 0), I({ key: w, cost: 0, priority: y(e) });
  }
  const p = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map();
  for (; u.length; ) {
    const S = h(), w = Math.floor(S.key / 2), O = S.key % 2;
    if (S.cost !== i.get(S.key)) continue;
    if (w === v) {
      const X = [];
      let ie = S.key;
      for (; ie !== void 0; )
        X.push(g(Math.floor(ie / 2))), ie = c.get(ie);
      return qo(X.reverse());
    }
    const R = g(w), q = w % d, le = Math.floor(w / d);
    for (const [X, ie] of [[q > 0 ? w - 1 : -1, 0], [q + 1 < d ? w + 1 : -1, 0], [le > 0 ? w - d : -1, 1], [le + 1 < o.length ? w + d : -1, 1]]) {
      if (X < 0) continue;
      const re = g(X);
      if (p.has(X) || p.set(X, !t.some((M) => gl(re, M))), !p.get(X)) continue;
      const de = `${Math.min(w, X)}:${Math.max(w, X)}`;
      if (k.has(de) || k.set(de, !t.some((M) => tn(R, re, M))), !k.get(de)) continue;
      const ce = S.cost + Math.abs(R.x - re.x) + Math.abs(R.y - re.y) + (O === ie ? 0 : 18), te = X * 2 + ie;
      ce >= (i.get(te) ?? 1 / 0) || (i.set(te, ce), c.set(te, S.key), I({ key: te, cost: ce, priority: ce + y(re) }));
    }
  }
  throw new Error("Process map has no collision-free route between its ports: " + JSON.stringify({ start: e, end: a, startInside: t.filter((S) => gl(e, S)), endInside: t.filter((S) => gl(a, S)) }));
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
    for (let d = 0; d < o.length; d += a) {
      const v = o.slice(d, d + a);
      l && l.length + v.length + 1 > a && (t.push(l), l = ""), l = l ? l + " " + v : v;
    }
  return [...t, l].filter(Boolean);
}
function Na(e) {
  if (e = qo(e), !e.length) return "";
  let a = `M ${e[0].x} ${e[0].y}`;
  for (let l = 1; l < e.length - 1; l++) {
    const o = e[l - 1], d = e[l], v = e[l + 1], m = Math.hypot(d.x - o.x, d.y - o.y), g = Math.hypot(v.x - d.x, v.y - d.y), i = Math.min(8, m / 3, g / 3);
    i && (a += ` L ${d.x + (o.x - d.x) * i / m} ${d.y + (o.y - d.y) * i / m} Q ${d.x} ${d.y} ${d.x + (v.x - d.x) * i / g} ${d.y + (v.y - d.y) * i / g}`);
  }
  const t = e.at(-1);
  return a + ` L ${t.x} ${t.y}`;
}
function an(e, a = {}, t = { width: 1400, height: 480 }) {
  const l = t.direction ?? (t.width < 750 || za(e).length > 8 ? "TB" : "LR"), o = t.direction === "LR" && za(e).length > 6, d = new uo.graphlib.Graph({ multigraph: !0 });
  d.setGraph({ rankdir: l, ranker: "network-simplex", acyclicer: "greedy", nodesep: 32, edgesep: 32, ranksep: 24, marginx: 32, marginy: 32 }), d.setDefaultEdgeLabel(() => ({}));
  const v = za(e), m = new Map(v.map((C, V) => [C.id, V])), g = e.states.map((C) => {
    const V = (e.transitions ?? []).filter((D) => D.from === "any" && D.to === C.id), N = la(me(C), o ? 13 : 28), x = la(Ri(C, e), o ? 13 : 28), P = V.flatMap((D) => la(Ke(D) + " works from any state")), E = a.policy?.wip?.[C.id]?.limit, T = E === void 0 ? 0 : ca(" · limit " + E), $ = Math.max(o ? 122 : 168, ...N.map((D) => ca(D) + 58), ...x.map((D, J) => ca(D) + 32 + (J === x.length - 1 ? T : 0)), ...P.map((D) => ca(D) + 32)), L = Math.max(80, 42 + N.length * 18 + x.length * 16 + P.length * 18);
    return d.setNode(C.id, { width: $ + (l === "LR" ? 36 : 0), height: L + (l === "TB" ? 36 : 0) }), { state: C, x: 0, y: 0, width: $, height: L, title: N, caption: x, badges: V, row: m.has(C.id) ? 0 : 1 };
  }), i = new Set(g.map((C) => C.state.id)), c = (e.transitions ?? []).flatMap((C) => C.from === "any" ? [] : C.from.filter((V) => i.has(V) && i.has(C.to)).map((V) => {
    const N = `${C.id}-${V}`, x = la(Ke(C), o ? 12 : 28), P = Math.max(o ? 60 : 72, ...x.map((T) => ca(T) + 24)), E = Math.max(24, x.length * 16 + 10);
    return { transition: C, from: V, key: N, lines: x, width: P, height: E };
  })), u = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Set(), h = new Set(c.filter((C) => C.from === C.transition.to || C.transition.to === e.initial || ["completed", "canceled"].includes(g.find((V) => V.state.id === C.from).state.category)).map((C) => C.key));
  function y(C) {
    if (!I.has(C)) {
      u.add(C);
      for (const V of c.filter((N) => N.from === C))
        h.has(V.key) || (u.has(V.transition.to) ? h.add(V.key) : y(V.transition.to));
      u.delete(C), I.add(C);
    }
  }
  y(e.initial);
  for (const C of g) y(C.state.id);
  for (const C of c) if (!h.has(C.key)) {
    const V = m.get(C.from), N = m.get(C.transition.to);
    d.setEdge(C.from, C.transition.to, { width: C.width, height: C.height, labelpos: "c", weight: V !== void 0 && N === V + 1 ? 100 : 1 }, C.key);
  }
  for (const C of e.transitions ?? []) if (C.from === "any" && i.has(e.initial) && i.has(C.to) && !m.has(C.to)) {
    const V = e.states.find((N) => N.id === C.to);
    d.setEdge(e.initial, C.to, { minlen: ["completed", "canceled"].includes(V.category) ? Math.max(1, v.length - 1) : 1 }, `any:${C.id}`);
  }
  const p = e.states.flatMap((C) => (C.regions ?? []).filter((V) => i.has(V.initial)).map((V, N) => {
    const x = `lane:${C.id}:${N}`;
    return d.setEdge(C.id, V.initial, {}, x), { state: C, region: V, key: x };
  }));
  if (!g.length) return { nodes: g, edges: [], parallels: [], main: v, direction: l, width: 320, height: 160 };
  uo.layout(d);
  for (const C of g) Object.assign(C, { x: d.node(C.state.id).x, y: d.node(C.state.id).y });
  const k = l === "TB", S = c.filter((C) => !h.has(C.key)).map((C) => d.edge({ v: C.from, w: C.transition.to, name: C.key })), w = [...g, ...S], O = Math.max(...w.map((C) => C.x + C.width / 2)), R = Math.max(...w.map((C) => C.y + C.height / 2)), q = (C) => g.find((V) => V.state.id === C), le = c.filter((C) => h.has(C.key)).sort((C, V) => {
    const N = k ? "y" : "x";
    return Math.abs(q(C.from)[N] - q(C.transition.to)[N]) - Math.abs(q(V.from)[N] - q(V.transition.to)[N]);
  }), X = /* @__PURE__ */ new Map(), ie = Math.max(0, ...le.map((C) => C.width));
  let re = R + 32;
  for (const [C, V] of le.entries()) {
    const N = q(V.from), x = q(V.transition.to), P = k ? O + 16 + ie + 28 + C * 18 : re + V.height / 2, E = k ? O + 16 + ie / 2 : (N.x + x.x) / 2;
    let T = k ? N.y + N.height / 2 + 18 : P;
    if (k) for (const $ of [...X.values()].sort((L, D) => L.y - D.y))
      T + V.height / 2 + 10 > $.y - $.height / 2 - 10 && T - V.height / 2 - 10 < $.y + $.height / 2 + 10 && (T = $.y + $.height / 2 + 24 + V.height / 2);
    X.set(V.key, { x: E, y: T, corridor: P, height: V.height }), re = P + V.height / 2 + 24;
  }
  const de = c.map((C) => ({ ...C, ...X.get(C.key) ?? d.edge({ v: C.from, w: C.transition.to, name: C.key }) })), ce = (C, V) => ({ x: C.x - C.width / 2 - V, y: C.y - C.height / 2 - V, width: C.width + V * 2, height: C.height + V * 2 }), te = [...g.map((C) => ce(C, 12)), ...de.map((C) => ce(C, 10))], M = (C, V) => ({
    start: k ? { x: C.x, y: C.y + C.height / 2 } : { x: C.x + C.width / 2, y: C.y },
    end: k ? { x: V.x, y: V.y - V.height / 2 } : { x: V.x - V.width / 2, y: V.y }
  }), Q = (C, V) => k ? { x: C.x, y: C.y + V } : { x: C.x + V, y: C.y }, B = de.map((C) => {
    const V = g.find((Ae) => Ae.state.id === C.from), N = g.find((Ae) => Ae.state.id === C.transition.to), { start: x, end: P } = M(V, N), E = h.has(C.key), T = Q(x, 18), $ = Q(P, -18), L = (E || !k ? C.width : C.height) / 2 + 10, D = E ? { x: C.x + (k ? -L : L), y: C.y } : Q(C, -L), J = E ? { x: C.x + (k ? L : -L), y: C.y } : Q(C, L);
    let ne;
    if (E) {
      const { corridor: Ae } = X.get(C.key), Re = k ? { x: Ae, y: C.y } : { x: T.x, y: Ae }, He = k ? { x: Ae, y: $.y } : { x: $.x, y: Ae };
      ne = k ? [
        [x, ...qt(T, D, te)],
        [J, Re, He, ...qt(He, $, te), P]
      ] : [
        [x, ...qt(T, Re, te), D],
        [J, ...qt(He, $, te), P]
      ];
    } else ne = [
      [x, ...qt(T, D, te)],
      [...qt(J, $, te), P]
    ];
    const ve = E ? "return" : m.get(C.transition.to) === (m.get(C.from) ?? -2) + 1 ? "main" : "forward";
    return { ...C, points: ne.flat(), segments: ne, path: ne.map(Na).join(" "), type: ve, targetOffset: 0 };
  }), ee = p.map((C) => {
    const V = g.find((T) => T.state.id === C.state.id), N = g.find((T) => T.state.id === C.region.initial), { start: x, end: P } = M(V, N), E = [x, ...qt(Q(x, 18), Q(P, -18), te), P];
    return { state: C.state, key: C.key, points: E, path: Na(E) };
  }), be = [...g.flatMap((C) => [{ x: C.x - C.width / 2, y: C.y - C.height / 2 }, { x: C.x + C.width / 2, y: C.y + C.height / 2 }]), ...B.flatMap((C) => [...C.points, { x: C.x - C.width / 2, y: C.y - C.height / 2 }, { x: C.x + C.width / 2, y: C.y + C.height / 2 }]), ...ee.flatMap((C) => C.points)], Ve = 32 - Math.min(...be.map((C) => C.x)), De = 32 - Math.min(...be.map((C) => C.y)), Ue = Math.max(...be.map((C) => C.x)) + Ve + 32, Ce = Math.max(...be.map((C) => C.y)) + De + 32, $e = (C) => ({ x: C.x + Ve, y: C.y + De });
  for (const C of g) Object.assign(C, $e(C));
  for (const C of B)
    Object.assign(C, $e(C)), C.segments = C.segments.map((V) => V.map($e)), C.points = C.segments.flat(), C.path = C.segments.map(Na).join(" ");
  for (const C of ee)
    C.points = C.points.map($e), C.path = Na(C.points);
  return { nodes: g, edges: B, parallels: ee, main: v, direction: l, width: Ue, height: Ce };
}
const Fe = /* @__PURE__ */ he({
  __name: "Disclosure",
  props: /* @__PURE__ */ Gl({
    label: {}
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(e) {
    const a = Wl(e, "open");
    return (t, l) => (n(), K(r(Di), {
      class: "kx-disclosure",
      value: a.value ? "content" : void 0,
      "onUpdate:value": l[0] || (l[0] = (o) => a.value = o === "content")
    }, {
      default: j(() => [
        b(r(Ei), {
          class: "kx-disclosure-panel",
          value: "content"
        }, {
          default: j(() => [
            b(r(Ai), { class: "kx-disclosure-toggle" }, {
              default: j(() => [
                G(A(e.label), 1)
              ]),
              _: 1
            }),
            b(r(Ui), { pt: {
              transition: { name: "kx-disclosure-motion" },
              contentWrapper: { class: "kx-disclosure-content" }
            } }, {
              default: j(() => [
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
}), ln = ["aria-label"], on = {
  key: 0,
  class: "kx-settings-rail-group"
}, nn = ["aria-current", "onClick"], sn = { class: "kx-settings-rail-label" }, rn = /* @__PURE__ */ he({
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
    const a = e, t = F(() => a.leadingItem ? [{ items: [a.leadingItem] }, ...a.groups] : a.groups), l = z(), o = F(() => t.value.some((v) => v.items.some((m) => m.value === a.value)));
    ke([l, o, () => a.value], () => {
      l.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { flush: "post" });
    function d(v) {
      const m = [...v.currentTarget.querySelectorAll(".kx-settings-rail-item")], g = m.indexOf(v.target);
      if (g < 0) return;
      let i;
      switch (v.key) {
        case "ArrowDown":
        case "ArrowRight":
          i = (g + 1) % m.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          i = (g + m.length - 1) % m.length;
          break;
        case "Home":
          i = 0;
          break;
        case "End":
          i = m.length - 1;
          break;
        default:
          return;
      }
      v.preventDefault(), m[i]?.focus();
    }
    return (v, m) => (n(), K(Va(e.title ? Pi : "div"), Ci(Si(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), xa({
      default: j(() => [
        s("nav", {
          ref_key: "rail",
          ref: l,
          class: ut(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: d
        }, [
          (n(!0), f(Y, null, se(t.value, (g, i) => (n(), f("div", {
            key: g.items[0]?.value ?? i,
            class: ut(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && i === 0 }])
          }, [
            g.heading ? (n(), f("div", on, A(g.heading), 1)) : U("", !0),
            (n(!0), f(Y, null, se(g.items, (c) => (n(), f("button", {
              key: c.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": c.value === e.value ? "true" : void 0,
              onClick: (u) => v.$emit("update:value", c.value)
            }, [
              c.icon ? (n(), K(r(ue), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: c.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : U("", !0),
              s("span", sn, A(c.label), 1)
            ], 8, nn))), 128))
          ], 2))), 128))
        ], 42, ln)
      ]),
      _: 2
    }, [
      e.title && v.$slots.actions ? {
        name: "actions",
        fn: j(() => [
          ze(v.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), Wo = Symbol("work-navigation");
function dn() {
  return al(Wo, () => {
  });
}
function un(e) {
  if (e.name === "boards") return "";
  const a = encodeURIComponent(e.board);
  return e.name === "settings" ? `${a}/settings` : a;
}
const Zt = (e) => `/api/v1/work/boards/${encodeURIComponent(e)}`, po = (e) => ({
  declaration: e.declaration,
  expected_generation: e.expected_generation,
  plugin_configs: e.plugin_configs,
  ...Object.keys(e.resolutions).length ? { resolutions: e.resolutions } : {}
}), Yt = {
  packPlan: (e, a) => Xt(`${Zt(e)}/pack_plan`, a, "Pack plan"),
  packApply: (e, a, t) => Xt(`${Zt(e)}/pack_apply`, { ...a, key: t }, "Apply pack"),
  plan: (e, a) => Xt(`${Zt(e)}/plan_schema`, po(a), "Schema plan"),
  apply: (e, a, t) => Xt(`${Zt(e)}/apply_schema`, { ...po(a), key: t }, "Apply schema"),
  resume: (e) => Xt(`${Zt(e)}/resume_migration`, {}, "Resume migration"),
  configure: (e, a, t) => Xt(`${Zt(e)}/configure_plugin`, { plugin: a, ...t === void 0 ? {} : { config: t } }, "Configure plugin")
}, cn = {
  class: "work-settings-card work-stack",
  "aria-label": "Fields with saved values"
}, vn = ["disabled"], fn = { key: 0 }, mn = { class: "work-small" }, pn = ["aria-label"], gn = { class: "work-muted work-small" }, hn = { key: 0 }, bn = {
  key: 0,
  class: "work-row work-field-removal-confirm"
}, yn = {
  key: 1,
  class: "work-muted work-small",
  role: "status"
}, kn = /* @__PURE__ */ he({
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
    const t = e, l = a, o = bt(), d = [
      { value: "keep", label: "Keep the field" },
      { value: "archive", label: "Archive the values" },
      { value: "drop", label: "Delete the values" }
    ], v = F(() => t.removals.map((u) => {
      const I = t.original.fields?.find((k) => k.code === u.code) ?? t.draft.fields?.find((k) => k.code === u.code), h = u.item_type ? t.original.item_types?.find((k) => k.id === u.item_type) : void 0, y = u.item_type ? h?.title || Ee(u.item_type) : "", p = t.choices[u.path ?? ""] ?? "keep";
      return { change: u, path: u.path ?? "", field: I ? Je(I) : Ee(u.code), typeTitle: y, choice: p };
    })), m = F(() => v.value.filter((u) => u.choice === "drop")), g = F(() => v.value.some((u) => u.choice === "keep")), i = (u) => u === void 0 ? "Items" : u === 1 ? "1 item" : u.toLocaleString() + " items";
    function c(u, I) {
      return u === "archive" ? I ? `${I} items stop showing the field. Saved values stay stored and return if the field is added back.` : "The field is removed. Saved values stay stored and return if the field is added back." : u === "drop" ? "Saved values are deleted. Audit history follows the board’s retention settings." : "Nothing changes for this field. To apply the rest of the draft, choose Archive or Delete.";
    }
    return (u, I) => (n(), f("section", cn, [
      I[4] || (I[4] = s("h3", { class: "work-row-title" }, "Fields with saved values", -1)),
      I[5] || (I[5] = s("p", { class: "work-muted work-small" }, "This draft removes fields that items still use. Choose what happens to their values.", -1)),
      (n(!0), f(Y, null, se(v.value, (h, y) => (n(), f("fieldset", {
        key: h.path,
        class: "work-field-removal work-stack work-tight",
        disabled: e.disabled
      }, [
        s("legend", null, [
          s("strong", null, A(h.field), 1),
          h.typeTitle ? (n(), f("span", fn, " · " + A(h.typeTitle), 1)) : U("", !0)
        ]),
        s("p", mn, A(i(h.change.count)) + " on this board " + A(h.change.count === 1 ? "holds a value" : "hold values") + " in this field" + A(h.typeTitle ? "; " + h.typeTitle + " items lose it." : "."), 1),
        s("div", {
          class: "work-row work-wrap",
          role: "radiogroup",
          "aria-label": "What happens to " + h.field + " values"
        }, [
          (n(), f(Y, null, se(d, (p) => s("label", {
            key: p.value,
            class: "work-row work-field-removal-choice"
          }, [
            b(r(en), {
              "input-id": r(o) + "-" + y + "-" + p.value,
              name: r(o) + "-" + y,
              value: p.value,
              "model-value": h.choice,
              "onUpdate:modelValue": (k) => l("choose", h.path, k)
            }, null, 8, ["input-id", "name", "value", "model-value", "onUpdate:modelValue"]),
            s("span", null, A(p.label), 1)
          ])), 64))
        ], 8, pn),
        s("p", gn, A(c(h.choice, h.typeTitle)), 1),
        b(Fe, {
          class: "work-small",
          label: "Technical details"
        }, {
          default: j(() => [
            s("p", null, [
              I[2] || (I[2] = G("Field ", -1)),
              s("code", null, A(h.change.code), 1),
              h.change.item_type ? (n(), f("span", hn, [
                I[1] || (I[1] = G(" · item type ", -1)),
                s("code", null, A(h.change.item_type), 1)
              ])) : U("", !0)
            ]),
            s("p", null, [
              I[3] || (I[3] = G("Resolution path ", -1)),
              s("code", null, A(h.path), 1)
            ])
          ]),
          _: 2
        }, 1024)
      ], 8, vn))), 128)),
      m.value.length ? (n(), f("label", bn, [
        b(r(Pt), {
          binary: "",
          "model-value": e.dropConfirmed,
          disabled: e.disabled,
          "onUpdate:modelValue": I[0] || (I[0] = (h) => l("update:dropConfirmed", h))
        }, null, 8, ["model-value", "disabled"]),
        s("span", null, "Delete the saved values in " + A(m.value.map((h) => h.field).join(", ")) + ". This cannot be undone.", 1)
      ])) : U("", !0),
      g.value ? (n(), f("p", yn, "Fields set to Keep block this draft. Discard the draft to keep everything as it is.")) : U("", !0)
    ]));
  }
}), Xl = /* @__PURE__ */ he({
  __name: "ContentAction",
  props: {
    as: { default: "button" },
    disabled: { type: Boolean },
    role: { default: "button" }
  },
  emits: ["activate"],
  setup(e, { emit: a }) {
    const t = e, l = a;
    function o(v) {
      if (t.disabled || v.defaultPrevented) return;
      const m = v.target;
      if (m instanceof Element && m !== v.currentTarget) {
        const g = m.closest('[data-work-action], button, a, input, textarea, [role="combobox"], [role="checkbox"], [role="switch"], details');
        if (g && g !== v.currentTarget) return;
      }
      l("activate", v);
    }
    function d(v) {
      v.target !== v.currentTarget || !["Enter", " "].includes(v.key) || (v.preventDefault(), t.disabled || l("activate", v));
    }
    return (v, m) => (n(), K(Va(e.as), {
      "data-work-action": "",
      class: "work-content-action",
      type: e.as === "button" ? "button" : void 0,
      role: e.role,
      tabindex: e.disabled ? -1 : 0,
      disabled: e.as === "button" ? e.disabled : void 0,
      "aria-disabled": e.disabled || void 0,
      onClick: o,
      onKeydown: d
    }, {
      default: j(() => [
        ze(v.$slots, "default")
      ]),
      _: 3
    }, 40, ["type", "role", "tabindex", "disabled", "aria-disabled"]));
  }
}), ol = Symbol("section row"), wn = { class: "work-definition" }, $n = {
  key: 0,
  class: "work-definition-handle"
}, Vn = { class: "work-definition-lead" }, xn = ["title"], Cn = {
  key: 0,
  class: "work-definition-description"
}, Sn = { class: "work-definition-details" }, Tn = { class: "work-definition-code" }, In = ["title"], Dn = { class: "work-definition-kind" }, Un = {
  key: 0,
  class: "work-definition-kind-label"
}, An = { class: "work-definition-kind-value" }, En = { class: "work-definition-flags" }, On = { class: "work-definition-usage" }, Rn = { class: "work-definition-actions" }, Pn = ["inert"], Ya = /* @__PURE__ */ he({
  __name: "DefinitionRow",
  props: /* @__PURE__ */ Gl({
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
    const a = e, t = Wl(e, "open");
    a.initialOpen && (t.value = !0);
    const l = Eo(), o = al(ol, void 0);
    function d(m) {
      return !!a.routeSection && !!a.routeId && m === a.routeSection + "/" + a.routeId;
    }
    ke(() => o?.selected.value, (m, g) => {
      d(m) ? t.value = !0 : d(g) && (t.value = !1);
    }, { immediate: !0 });
    function v() {
      t.value = !t.value, a.routeSection && a.routeId && o?.choose(a.routeSection, a.routeId, t.value);
    }
    return (m, g) => (n(), f("article", wn, [
      s("header", {
        class: ut(["work-definition-head", { "work-definition-has-handle": r(l).handle }])
      }, [
        r(l).handle ? (n(), f("div", $n, [
          ze(m.$slots, "handle")
        ])) : U("", !0),
        s("div", Vn, [
          b(Xl, {
            class: "work-definition-toggle",
            "aria-expanded": t.value,
            onActivate: v
          }, {
            default: j(() => [
              b(r(ue), {
                icon: "tabler:chevron-right",
                "aria-hidden": "true"
              }),
              s("span", {
                class: "work-row-title",
                title: e.title
              }, A(e.title), 9, xn)
            ]),
            _: 1
          }, 8, ["aria-expanded"]),
          e.description ? (n(), f("p", Cn, A(e.description), 1)) : U("", !0)
        ]),
        s("div", Sn, [
          s("span", Tn, [
            e.code ? (n(), f("code", {
              key: 0,
              class: "work-mono",
              title: e.code
            }, A(e.code), 9, In)) : U("", !0)
          ]),
          s("span", Dn, [
            e.kind ? (n(), K(r(Ze), {
              key: 0,
              severity: "secondary"
            }, {
              default: j(() => [
                e.kindLabel ? (n(), f("span", Un, A(e.kindLabel) + ":", 1)) : U("", !0),
                s("span", An, A(e.kind), 1)
              ]),
              _: 1
            })) : U("", !0),
            ze(m.$slots, "status")
          ]),
          s("span", En, [
            ze(m.$slots, "flags")
          ]),
          s("div", On, [
            ze(m.$slots, "usage")
          ])
        ]),
        s("div", Rn, [
          ze(m.$slots, "actions")
        ])
      ], 2),
      b(Kl, {
        name: "work-panel",
        persisted: ""
      }, {
        default: j(() => [
          mt(s("div", {
            inert: !t.value,
            class: "work-definition-body work-stack"
          }, [
            ze(m.$slots, "default")
          ], 8, Pn), [
            [Ct, t.value]
          ])
        ]),
        _: 3
      })
    ]));
  }
}), Nn = { class: "work-definition-scroll" }, Mn = {
  key: 0,
  class: "work-definition-columns",
  "aria-hidden": "true"
}, Fn = { key: 0 }, Ln = { class: "work-definition-usage" }, Xa = /* @__PURE__ */ he({
  __name: "DefinitionList",
  props: {
    count: {},
    columns: {}
  },
  setup(e) {
    return (a, t) => (n(), f("div", Nn, [
      s("div", {
        class: ut(["work-field-builder", "work-definitions-" + e.columns])
      }, [
        e.count > 3 && e.columns !== "plugins" ? (n(), f("div", Mn, [
          t[0] || (t[0] = s("span", null, null, -1)),
          t[1] || (t[1] = s("span", null, "Name", -1)),
          t[2] || (t[2] = s("span", { class: "work-definition-code" }, "Identifier", -1)),
          s("span", null, A(e.columns === "types" ? "Workflow" : "Kind"), 1),
          e.columns === "fields" ? (n(), f("span", Fn, "Details")) : U("", !0),
          s("span", Ln, A(e.columns === "fields" ? "Used by" : "Details"), 1),
          t[3] || (t[3] = s("span", null, null, -1))
        ])) : U("", !0),
        ze(a.$slots, "default")
      ], 2)
    ]));
  }
}), Bn = { class: "work-stack work-tight" }, zn = {
  key: 0,
  class: "work-small work-muted"
}, jn = {
  key: 1,
  role: "alert",
  class: "work-error"
}, qn = { class: "work-json-example" }, Ft = /* @__PURE__ */ he({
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
    const t = e, l = a, o = z(""), d = z("");
    ke(() => t.modelValue, (m) => {
      o.value = m === void 0 ? "" : JSON.stringify(m, null, 2), d.value = "", l("validity", !0);
    }, { immediate: !0 }), Vt(() => l("validity", !0));
    function v(m) {
      o.value = m;
      try {
        const g = m.trim() ? JSON.parse(m) : void 0;
        if (g !== void 0 && t.shape === "object" && (!g || typeof g != "object" || Array.isArray(g))) throw new Error("Enter a JSON object.");
        if (g !== void 0 && t.shape === "array" && !Array.isArray(g)) throw new Error("Enter a JSON array.");
        if (t.commit) {
          const i = t.commit(g);
          if (i) throw new Error(i);
        } else l("update:modelValue", g);
        d.value = "", l("validity", !0);
      } catch (g) {
        d.value = g instanceof Error ? g.message : "Invalid JSON.", l("validity", !1);
      }
    }
    return (m, g) => (n(), K(Fe, {
      class: "work-json-disclosure",
      label: `Edit as JSON · ${e.label}`
    }, {
      default: j(() => [
        s("label", Bn, [
          s("span", null, A(e.label), 1),
          e.hint ? (n(), f("span", zn, A(e.hint), 1)) : U("", !0),
          b(r(sa), {
            class: "work-json-input",
            rows: "3",
            "aria-label": e.label,
            value: o.value,
            "aria-invalid": !!d.value,
            onInput: g[0] || (g[0] = (i) => v(i.target.value))
          }, null, 8, ["aria-label", "value", "aria-invalid"]),
          d.value ? (n(), f("span", jn, A(d.value), 1)) : U("", !0)
        ]),
        g[1] || (g[1] = s("p", { class: "work-small work-muted" }, "Example", -1)),
        s("pre", qn, A(JSON.stringify(e.example ?? (e.shape === "array" ? [] : {}), null, 2)), 1)
      ]),
      _: 1
    }, 8, ["label"]));
  }
}), Wn = [
  { code: "key", form: "text", index: "key" },
  { code: "type", form: "text", index: "key" },
  { code: "state", form: "text", index: "key" },
  { code: "category", form: "text", index: "key" },
  { code: "rank", form: "text", index: "key" },
  { code: "parent", form: "text", index: "key" },
  { code: "created_at", form: "time", index: "key" },
  { code: "updated_at", form: "time", index: "key" }
];
function Gn(e) {
  const a = e.compiled.processes?.flatMap((t) => t.states.map((l) => ({ id: l.id, label: l.name }))) ?? [];
  return [...Wn.filter((t) => t.code !== "rank").map((t) => t.code === "state" ? { ...t, type: "option", options: a } : t.code === "category" ? { ...t, type: "option", options: ["triage", "backlog", "unstarted", "started", "completed", "canceled"].map((l) => ({ id: l })) } : t), ...(e.compiled.fields ?? []).filter((t) => t.index && t.index !== "none")];
}
function Kn(e) {
  if (e?.cardinality && e.cardinality !== "one") return ["has", "in", "nin", "is_null", ...e.type === "principal" ? ["member_of"] : []];
  const a = ["eq", "neq", "in", "nin", "is_null", ...e?.type === "principal" ? ["member_of"] : []];
  return e && (["int", "number", "dec", "time", "quantity"].includes(e.form ?? "") || e.index === "number") && a.push("lt", "lte", "gt", "gte", "between"), e?.form === "text" && e.type !== "option" && a.push("contains", "starts_with"), a;
}
const Hn = { class: "work-field-control" }, Jn = ["id"], Yn = {
  key: 1,
  class: "work-stack work-tight"
}, Xn = { class: "work-chips" }, Zn = {
  key: 5,
  class: "work-row"
}, Qn = ["inert"], _n = ["value"], es = {
  key: 1,
  class: "work-muted"
}, ts = ["inert"], as = ["value"], ls = {
  key: 1,
  class: "work-muted"
}, os = {
  key: 11,
  class: "work-stack work-tight"
}, is = {
  class: "work-stack work-tight",
  "aria-label": "Matching items"
}, ns = { class: "work-mono" }, ss = {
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
    const t = e, l = a, o = F(() => t.inputId ?? `field-${t.field.code}`), d = F(() => !!t.field.cardinality && t.field.cardinality !== "one"), v = F(() => Array.isArray(t.modelValue) ? t.modelValue : []), m = F(() => t.modelValue == null ? "" : typeof t.modelValue == "object" ? Kt(t.modelValue) : String(t.modelValue)), g = F(() => {
      const C = t.modelValue;
      return C && typeof C == "object" && "ref" in C && Array.isArray(C.ref) ? String(C.ref[1] ?? "") : "";
    }), i = F(() => t.disabled || co(t.field)), c = z(!1), u = z(!1), I = z(!1), h = z(""), y = z(""), p = z([]), k = ia(), S = z([]);
    let w = 0, O;
    const R = /* @__PURE__ */ new Set();
    ke(v, (C) => {
      S.value = O ?? C.map((V, N) => S.value[N] ?? w++), O = void 0;
    }, { immediate: !0 });
    function q(C) {
      l("update:modelValue", C);
    }
    function le(C, V) {
      const N = [...v.value];
      N[C] = V, q(N);
    }
    function X(C, V) {
      V ? R.delete(C) : R.add(C), l("validity", !R.size);
    }
    function ie(C) {
      R.delete(S.value[C]), l("validity", !R.size), O = S.value.filter((V, N) => N !== C), q(v.value.filter((V, N) => N !== C));
    }
    function re() {
      O = [...S.value, w++], q([...v.value, t.field.form === "bool" ? !1 : t.field.form === "record" ? {} : ""]);
    }
    function de(C) {
      const V = C.detail, N = V?.principal_id ?? V?.id;
      q(N ? { kind: V.type ?? "user", id: N } : void 0);
    }
    function ce(C) {
      const V = C.detail;
      q(V?.thread_id ? { ref: ["component", V.thread_id] } : void 0);
    }
    const te = z("");
    let M = "";
    ke(() => t.modelValue, (C) => {
      const V = JSON.stringify(C ?? {}, null, 2);
      V !== M && (M = V, te.value = V, h.value = "", l("validity", !0));
    }, { immediate: !0 });
    function Q(C) {
      te.value = C;
      try {
        const V = JSON.parse(C);
        if (!V || typeof V != "object" || Array.isArray(V)) throw new Error("Enter a JSON object.");
        if (t.field.type === "rich_text" && !("type" in V && typeof V.type == "string")) throw new Error("The document needs a type.");
        M = JSON.stringify(V, null, 2), h.value = "", l("validity", !0), q(V);
      } catch (V) {
        h.value = V instanceof Error ? V.message : "Invalid JSON.", l("validity", !1);
      }
    }
    function B(C) {
      if (!C) {
        l("validity", !0), q(void 0);
        return;
      }
      const V = Number.isFinite(Number(C)) && (t.field.form !== "int" || Number.isSafeInteger(Number(C)));
      l("validity", V), V && q(t.field.form === "int" ? Number(C) : C);
    }
    const ee = F(() => t.field.config?.format === "date");
    function be(C) {
      q(C ? ee.value ? C : new Date(C).toISOString() : void 0);
    }
    const Ve = F(() => {
      if (typeof t.modelValue != "string") return "";
      if (ee.value) return t.modelValue.slice(0, 10);
      const C = new Date(t.modelValue);
      return Number.isNaN(C.getTime()) ? "" : new Date(C.getTime() - C.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
    });
    function De(C) {
      q(C.detail?.ref);
    }
    function Ue(C) {
      q(C.detail?.value);
    }
    let Ce;
    ke(y, () => {
      const C = k();
      if (clearTimeout(Ce), !y.value.trim()) {
        p.value = [];
        return;
      }
      Ce = setTimeout(async () => {
        try {
          const V = y.value.trim(), N = /^[A-Z][A-Z0-9]{1,9}-[0-9]+$/.test(V) ? [(await Ot.item(t.boardId, { key: V })).item] : (await Ot.query(t.boardId, { where: { field: "title", op: "contains", value: V }, limit: 8 })).items;
          C() && (p.value = N, h.value = "");
        } catch (V) {
          C() && (h.value = dt(V, "Could not search items."));
        }
      }, 200);
    });
    function $e(C) {
      q({ board: t.boardId, item: C.id }), y.value = "", p.value = [];
    }
    Sa(async () => {
      t.field.type === "principal" ? c.value = await Nt("wc-principal-picker") : t.field.config?.target === "component" && (c.value = await Nt("wc-component-picker"));
    });
    for (const [C, V] of [[() => t.editorTag, I], [() => t.linkTag, u]])
      ke(C, async (N, x, P) => {
        let E = !0;
        if (P(() => {
          E = !1;
        }), V.value = !1, N) {
          const T = await Nt(N);
          E && (V.value = T);
        }
      }, { immediate: !0 });
    return Hl(() => {
      clearTimeout(Ce), k();
    }), (C, V) => {
      const N = Oo("FieldControl", !0);
      return n(), f("div", Hn, [
        r(co)(e.field) ? (n(), f("output", {
          key: 0,
          id: o.value,
          class: "work-read-value"
        }, A(r(Kt)(e.modelValue, e.field)), 9, Jn)) : d.value ? (n(), f("div", Yn, [
          s("div", Xn, [
            (n(!0), f(Y, null, se(v.value, (x, P) => (n(), K(r(Ze), {
              key: S.value[P],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: j(() => [
                G(A(r(Kt)(x, e.field)) + " ", 1),
                b(r(Z), {
                  type: "button",
                  class: "work-icon-button",
                  disabled: i.value,
                  "aria-label": "Remove value " + (P + 1),
                  onClick: (E) => ie(P),
                  severity: "secondary",
                  text: "",
                  size: "small"
                }, {
                  default: j(() => [
                    b(r(ue), {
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
          (n(!0), f(Y, null, se(v.value, (x, P) => (n(), f("div", {
            key: S.value[P],
            class: "work-stack work-tight"
          }, [
            b(N, {
              "board-id": e.boardId,
              field: { ...e.field, cardinality: "one" },
              "model-value": x,
              "input-id": o.value + "-" + S.value[P],
              disabled: i.value,
              "editor-tag": e.editorTag,
              "link-tag": e.linkTag,
              "onUpdate:modelValue": (E) => le(P, E),
              onValidity: (E) => X(S.value[P], E)
            }, null, 8, ["board-id", "field", "model-value", "input-id", "disabled", "editor-tag", "link-tag", "onUpdate:modelValue", "onValidity"])
          ]))), 128)),
          b(r(Z), {
            label: "Add value",
            severity: "secondary",
            size: "small",
            disabled: i.value,
            onClick: re,
            outlined: ""
          }, {
            icon: j(() => [
              b(r(ue), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag && I.value ? (n(), K(Va(e.editorTag), {
          key: 2,
          "board-id": e.boardId,
          value: JSON.stringify(e.modelValue ?? null),
          config: JSON.stringify(e.field.config ?? {}),
          readonly: i.value || void 0,
          onChange: Ue
        }, null, 40, ["board-id", "value", "config", "readonly"])) : e.linkTag && u.value ? (n(), K(Va(e.linkTag), {
          key: 3,
          "board-id": e.boardId,
          kind: e.field.config?.target ?? e.field.type,
          value: JSON.stringify(e.modelValue ?? null),
          readonly: i.value || void 0,
          onChange: De
        }, null, 40, ["board-id", "kind", "value", "readonly"])) : e.field.type === "option" ? (n(), K(r(fe), {
          key: 4,
          placeholder: "Not set",
          inputId: o.value,
          "model-value": e.modelValue ?? "",
          disabled: i.value,
          "onUpdate:modelValue": V[0] || (V[0] = (x) => q(x || void 0)),
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          optionDisabled: "disabled",
          options: [{ label: "Not set", value: "", disabled: !1 }, ...(e.field.options ?? []).map((x) => ({ label: x.label ?? x.id, value: x.id, disabled: !1 }))]
        }, null, 8, ["inputId", "model-value", "disabled", "options"])) : e.field.form === "bool" ? (n(), f("label", Zn, [
          b(r(Pt), {
            inputId: o.value,
            "model-value": e.modelValue === !0,
            disabled: i.value,
            "onUpdate:modelValue": V[1] || (V[1] = (x) => q(x)),
            binary: ""
          }, null, 8, ["inputId", "model-value", "disabled"]),
          G(A(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : e.field.form === "int" ? (n(), K(r(St), {
          key: 6,
          inputId: o.value,
          "model-value": m.value === "" ? null : Number(m.value),
          disabled: i.value,
          "onUpdate:modelValue": V[2] || (V[2] = (x) => B(x == null ? "" : String(x))),
          useGrouping: !1
        }, null, 8, ["inputId", "model-value", "disabled"])) : e.field.form === "dec" ? (n(), K(r(Te), {
          key: 7,
          id: o.value,
          inputmode: "decimal",
          "model-value": m.value,
          disabled: i.value,
          "onUpdate:modelValue": V[3] || (V[3] = (x) => B(x ?? ""))
        }, null, 8, ["id", "model-value", "disabled"])) : e.field.form === "time" ? (n(), K(r(Te), {
          key: 8,
          id: o.value,
          type: ee.value ? "date" : "datetime-local",
          value: Ve.value,
          disabled: i.value,
          onInput: V[4] || (V[4] = (x) => be(x.target.value))
        }, null, 8, ["id", "type", "value", "disabled"])) : e.field.type === "principal" ? (n(), f("div", {
          key: 9,
          inert: i.value || void 0,
          class: "work-stack work-tight"
        }, [
          c.value ? (n(), f("wc-principal-picker", {
            key: 0,
            value: JSON.stringify(e.modelValue ?? {}),
            kinds: "user,group",
            onConfigChanged: de
          }, null, 40, _n)) : (n(), f("span", es, A(r(Kt)(e.modelValue, e.field)) + " · Person picker is unavailable.", 1))
        ], 8, Qn)) : e.field.config?.target === "component" ? (n(), f("div", {
          key: 10,
          inert: i.value || void 0
        }, [
          c.value ? (n(), f("wc-component-picker", {
            key: 0,
            value: JSON.stringify({ thread_id: g.value }),
            onChange: ce
          }, null, 40, as)) : (n(), f("span", ls, "Component picker is unavailable."))
        ], 8, ts)) : e.field.type === "item" ? (n(), f("div", os, [
          b(r(Ze), {
            class: "kx-tag-sm",
            severity: "secondary"
          }, {
            default: j(() => [
              G(A(r(Kt)(e.modelValue, e.field)), 1)
            ]),
            _: 1
          }),
          b(r(Te), {
            id: o.value,
            modelValue: y.value,
            "onUpdate:modelValue": V[5] || (V[5] = (x) => y.value = x),
            disabled: i.value,
            placeholder: "Search a title or enter an item key",
            "aria-label": "Search items"
          }, null, 8, ["id", "modelValue", "disabled"]),
          s("div", is, [
            (n(!0), f(Y, null, se(p.value, (x) => (n(), K(Xl, {
              key: x.id,
              class: "work-match-item",
              disabled: i.value,
              onActivate: (P) => $e(x)
            }, {
              default: j(() => [
                s("code", ns, A(x.key), 1),
                s("span", null, A(r(Kt)(x.values.title)), 1)
              ]),
              _: 2
            }, 1032, ["disabled", "onActivate"]))), 128))
          ]),
          e.modelValue ? (n(), K(r(Z), {
            key: 0,
            label: "Clear reference",
            severity: "secondary",
            size: "small",
            disabled: i.value,
            onClick: V[6] || (V[6] = (x) => q(void 0)),
            outlined: ""
          }, {
            icon: j(() => [
              b(r(ue), {
                icon: "tabler:list-check",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])) : U("", !0)
        ])) : e.field.form === "record" || e.field.type === "rich_text" || e.field.form === "quantity" || e.field.form === "ref" ? (n(), K(r(sa), {
          key: 12,
          id: o.value,
          "model-value": te.value,
          rows: "3",
          disabled: i.value,
          "aria-invalid": !!h.value,
          "onUpdate:modelValue": V[7] || (V[7] = (x) => Q(x ?? ""))
        }, null, 8, ["id", "model-value", "disabled", "aria-invalid"])) : e.field.code === "description" ? (n(), K(r(sa), {
          key: 13,
          id: o.value,
          "model-value": m.value,
          rows: "4",
          disabled: i.value,
          "onUpdate:modelValue": V[8] || (V[8] = (x) => q(x))
        }, null, 8, ["id", "model-value", "disabled"])) : (n(), K(r(Te), {
          key: 14,
          id: o.value,
          "model-value": m.value,
          disabled: i.value,
          "onUpdate:modelValue": V[9] || (V[9] = (x) => q(x))
        }, null, 8, ["id", "model-value", "disabled"])),
        h.value ? (n(), f("span", ss, A(h.value), 1)) : U("", !0)
      ]);
    };
  }
}), rs = { class: "work-stack work-tight work-operand-control" }, ds = { class: "work-row work-small" }, us = {
  key: 1,
  class: "work-muted work-small"
}, cs = {
  key: 2,
  class: "work-stack work-tight"
}, vs = { class: "work-small" }, fs = {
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
    const t = e, l = a, o = F(() => "$actor" in nt(t.modelValue) ? "actor" : "$now" in nt(t.modelValue) ? "now" : "literal"), d = z(""), v = z("");
    ke(() => t.modelValue, (i) => {
      d.value = JSON.stringify(i ?? []), v.value = "";
    }, { immediate: !0 });
    function m(i) {
      l("update:modelValue", i === "actor" ? { $actor: "id" } : i === "now" ? { $now: "P0D" } : void 0), l("validity", !0);
    }
    function g(i) {
      d.value = i;
      try {
        const c = JSON.parse(i);
        if (!Array.isArray(c)) throw new Error("Enter a JSON list.");
        v.value = "", l("validity", !0), l("update:modelValue", c);
      } catch (c) {
        v.value = c instanceof Error ? c.message : "Invalid values.", l("validity", !1);
      }
    }
    return (i, c) => (n(), f("div", rs, [
      s("label", ds, [
        G(A(e.label), 1),
        b(r(fe), {
          "aria-label": e.label + " operand",
          "model-value": o.value,
          disabled: e.disabled,
          "onUpdate:modelValue": c[0] || (c[0] = (u) => m(u)),
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          optionDisabled: "disabled",
          options: [{ label: "Value", value: "literal", disabled: !1 }, { label: "Current actor ($actor)", value: "actor", disabled: !1 }, { label: "Current time ($now)", value: "now", disabled: !1 }]
        }, null, 8, ["aria-label", "model-value", "disabled"])
      ]),
      o.value === "now" ? (n(), K(r(Te), {
        key: 0,
        "aria-label": e.label + " time offset",
        value: r(nt)(e.modelValue).$now,
        disabled: e.disabled,
        placeholder: "-P7D",
        onInput: c[1] || (c[1] = (u) => l("update:modelValue", { $now: u.target.value }))
      }, null, 8, ["aria-label", "value", "disabled"])) : o.value === "actor" ? (n(), f("span", us, "The signed-in actor’s id")) : e.multiple ? (n(), f("div", cs, [
        s("label", vs, [
          c[5] || (c[5] = G("Values as JSON (operands may appear in the list)", -1)),
          b(r(sa), {
            class: "work-mono",
            "aria-label": e.label + " values",
            value: d.value,
            disabled: e.disabled,
            rows: "2",
            onInput: c[2] || (c[2] = (u) => g(u.target.value))
          }, null, 8, ["aria-label", "value", "disabled"])
        ]),
        v.value ? (n(), f("p", fs, A(v.value), 1)) : U("", !0)
      ])) : (n(), K(Go, {
        key: 3,
        "board-id": e.boardId,
        field: { ...e.field, cardinality: "one" },
        "model-value": e.modelValue,
        disabled: e.disabled,
        "input-id": e.label.replace(/[^a-z0-9]/gi, "-"),
        "onUpdate:modelValue": c[3] || (c[3] = (u) => l("update:modelValue", u)),
        onValidity: c[4] || (c[4] = (u) => l("validity", u))
      }, null, 8, ["board-id", "field", "model-value", "disabled", "input-id"]))
    ]));
  }
}), ms = ["disabled"], ps = { class: "work-small work-mono" }, gs = { class: "work-row work-small" }, hs = { class: "work-row work-wrap" }, bs = { key: 3 }, ys = { class: "work-row work-wrap" }, ks = { class: "work-row" }, ws = { class: "work-row" }, $s = { class: "work-row" }, Vs = {
  key: 3,
  class: "work-row work-wrap"
}, xs = { class: "work-row work-wrap" }, Cs = /* @__PURE__ */ he({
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
    const t = e, l = a, o = F(() => t.path ?? "where"), d = F(() => t.depth ?? 1), v = F(() => ["and", "or", "not", "history", "match", "rel", "children"].find((te) => te in t.modelValue) ?? "field"), m = F(() => Gn(t.schema)), g = F(() => m.value.find((te) => te.code === t.modelValue.field) ?? { code: "value", form: "text" }), i = F(() => nt(t.modelValue.history)), c = F(() => m.value.find((te) => te.code === i.value.field) ?? { code: "history", form: "text" }), u = F(() => Array.isArray(t.modelValue[v.value]) ? t.modelValue[v.value] : []), I = {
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
    }, h = {
      field: "Field value",
      and: "All conditions",
      or: "Any condition",
      not: "Condition is false",
      history: "Value history",
      rel: "Linked items",
      children: "Child items",
      match: "Search text"
    }, y = () => ({ field: "category", op: "eq", value: "unstarted" }), p = z(/* @__PURE__ */ new Set());
    function k(te, M) {
      M ? p.value.delete(te) : p.value.add(te), l("validity", p.value.size === 0);
    }
    ke(v, () => {
      p.value.clear(), l("validity", !0);
    });
    function S(te) {
      const M = /* @__PURE__ */ new Set();
      for (const Q of p.value) {
        const B = Number(Q);
        !Number.isNaN(B) && B !== te && M.add(String(B > te ? B - 1 : B));
      }
      p.value = M, l("validity", M.size === 0), O({ [v.value]: u.value.filter((Q, B) => B !== te) });
    }
    function w(te) {
      l("update:modelValue", te);
    }
    function O(te) {
      w({ ...t.modelValue, ...te });
    }
    function R(te) {
      w(te === "field" ? y() : te === "and" || te === "or" ? { [te]: [y()] } : te === "not" ? { not: y() } : te === "history" ? { history: { field: "state", changed: !0 } } : te === "match" ? { match: "" } : te === "children" ? { children: !0, q: "some", where: y() } : { rel: t.schema.compiled.relation_types?.[0]?.id ?? "", dir: "outward", q: "some", where: y() });
    }
    function q(te, M) {
      O({ [v.value]: u.value.map((Q, B) => B === te ? M : Q) });
    }
    function le(te, M) {
      const Q = { ...i.value };
      M === void 0 ? (delete Q[te], k(te, !0)) : Q[te] = M, O({ history: Q });
    }
    function X(te) {
      p.value.clear(), l("validity", !0);
      const M = { ...i.value };
      delete M.was, delete M.changed, delete M.from, delete M.to, M[te] = te === "changed" ? !0 : "", O({ history: M });
    }
    const ie = { code: "actor", form: "text" }, re = { code: "at", form: "time" }, de = F(() => Array.isArray(i.value.during) ? i.value.during : []);
    function ce(te, M) {
      const Q = [...de.value];
      Q[te] = M, le("during", Q);
    }
    return (te, M) => {
      const Q = Oo("FilterNode", !0);
      return n(), f("fieldset", {
        class: "work-filter-node",
        disabled: e.disabled
      }, [
        s("legend", ps, A(o.value), 1),
        s("label", gs, [
          M[21] || (M[21] = G("Condition", -1)),
          b(r(fe), {
            "aria-label": o.value + " condition",
            "model-value": v.value,
            "onUpdate:modelValue": M[0] || (M[0] = (B) => R(B)),
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            optionDisabled: "disabled",
            options: Object.entries(h).map(([B, ee]) => ({ label: ee, value: B, disabled: d.value >= 6 && ["and", "or", "not", "rel", "children"].includes(B) }))
          }, null, 8, ["aria-label", "model-value", "options"])
        ]),
        v.value === "and" || v.value === "or" ? (n(), f(Y, { key: 0 }, [
          (n(!0), f(Y, null, se(u.value, (B, ee) => (n(), f("div", {
            key: ee,
            class: "work-stack work-tight"
          }, [
            b(Q, {
              "board-id": e.boardId,
              schema: e.schema,
              "model-value": B,
              path: o.value + "." + v.value + "[" + ee + "]",
              depth: d.value + 1,
              "onUpdate:modelValue": (be) => q(ee, be),
              onValidity: (be) => k(String(ee), be)
            }, null, 8, ["board-id", "schema", "model-value", "path", "depth", "onUpdate:modelValue", "onValidity"]),
            b(r(Z), {
              label: "Remove condition",
              size: "small",
              severity: "secondary",
              onClick: (be) => S(ee),
              outlined: ""
            }, {
              icon: j(() => [
                b(r(ue), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["onClick"])
          ]))), 128)),
          b(r(Z), {
            label: "Add condition",
            size: "small",
            severity: "secondary",
            disabled: d.value >= 6,
            onClick: M[1] || (M[1] = (B) => O({ [v.value]: [...u.value, y()] })),
            outlined: ""
          }, {
            icon: j(() => [
              b(r(ue), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 64)) : v.value === "not" ? (n(), K(Q, {
          key: 1,
          "board-id": e.boardId,
          schema: e.schema,
          "model-value": r(nt)(e.modelValue.not),
          path: o.value + ".not",
          depth: d.value + 1,
          "onUpdate:modelValue": M[2] || (M[2] = (B) => O({ not: B })),
          onValidity: M[3] || (M[3] = (B) => k("nested", B))
        }, null, 8, ["board-id", "schema", "model-value", "path", "depth"])) : v.value === "field" ? (n(), f(Y, { key: 2 }, [
          s("div", hs, [
            s("label", null, [
              M[22] || (M[22] = G("Field", -1)),
              b(r(fe), {
                "aria-label": o.value + " field",
                "model-value": e.modelValue.field,
                "onUpdate:modelValue": M[4] || (M[4] = (B) => O({ field: B, op: "eq", value: void 0 })),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                optionDisabled: "disabled",
                options: [...(m.value ?? []).map((B) => ({ label: r(Je)(B), value: B.code, disabled: !1 }))]
              }, null, 8, ["aria-label", "model-value", "options"])
            ]),
            s("label", null, [
              M[23] || (M[23] = G("Comparison", -1)),
              b(r(fe), {
                "aria-label": o.value + " operator",
                "model-value": e.modelValue.op,
                "onUpdate:modelValue": M[5] || (M[5] = (B) => O({ op: B, value: B === "is_null" ? !0 : void 0 })),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: r(Kn)(g.value).map((B) => ({ value: B, label: I[B] }))
              }, null, 8, ["aria-label", "model-value", "options"])
            ])
          ]),
          b(va, {
            "board-id": e.boardId,
            field: e.modelValue.op === "is_null" ? { code: "null", form: "bool" } : g.value,
            "model-value": e.modelValue.value,
            multiple: ["in", "nin", "between"].includes(String(e.modelValue.op)),
            label: o.value + " value",
            "onUpdate:modelValue": M[6] || (M[6] = (B) => O({ value: B })),
            onValidity: M[7] || (M[7] = (B) => k("value", B))
          }, null, 8, ["board-id", "field", "model-value", "multiple", "label"])
        ], 64)) : v.value === "match" ? (n(), f("label", bs, [
          M[24] || (M[24] = G("Search", -1)),
          b(r(Te), {
            "aria-label": o.value + " search",
            value: e.modelValue.match,
            onInput: M[8] || (M[8] = (B) => O({ match: B.target.value }))
          }, null, 8, ["aria-label", "value"])
        ])) : v.value === "history" ? (n(), f(Y, { key: 4 }, [
          s("div", ys, [
            s("label", null, [
              M[25] || (M[25] = G("Field", -1)),
              b(r(fe), {
                "aria-label": o.value + " history field",
                "model-value": i.value.field,
                "onUpdate:modelValue": M[9] || (M[9] = (B) => le("field", B)),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                optionDisabled: "disabled",
                options: [...(m.value ?? []).map((B) => ({ label: r(Je)(B), value: B.code, disabled: !1 }))]
              }, null, 8, ["aria-label", "model-value", "options"])
            ]),
            s("label", null, [
              M[26] || (M[26] = G("History", -1)),
              b(r(fe), {
                "aria-label": o.value + " history mode",
                "model-value": i.value.changed ? "changed" : "was",
                "onUpdate:modelValue": M[10] || (M[10] = (B) => X(B)),
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                optionDisabled: "disabled",
                options: [{ label: "Changed", value: "changed", disabled: !1 }, { label: "Was", value: "was", disabled: !1 }]
              }, null, 8, ["aria-label", "model-value"])
            ])
          ]),
          i.value.changed ? (n(), f(Y, { key: 0 }, se(["from", "to"], (B) => s("div", { key: B }, [
            s("label", ks, [
              b(r(Pt), {
                "model-value": B in i.value,
                "aria-label": "Constrain " + B,
                "onUpdate:modelValue": (ee) => le(B, ee ? "" : void 0),
                binary: ""
              }, null, 8, ["model-value", "aria-label", "onUpdate:modelValue"]),
              G(A(B), 1)
            ]),
            B in i.value ? (n(), K(va, {
              key: 0,
              "board-id": e.boardId,
              field: c.value,
              "model-value": i.value[B],
              label: o.value + " history " + B,
              "onUpdate:modelValue": (ee) => le(B, ee),
              onValidity: (ee) => k(B, ee)
            }, null, 8, ["board-id", "field", "model-value", "label", "onUpdate:modelValue", "onValidity"])) : U("", !0)
          ])), 64)) : (n(), K(va, {
            key: 1,
            "board-id": e.boardId,
            field: c.value,
            "model-value": i.value.was,
            label: o.value + " history was",
            "onUpdate:modelValue": M[11] || (M[11] = (B) => le("was", B)),
            onValidity: M[12] || (M[12] = (B) => k("was", B))
          }, null, 8, ["board-id", "field", "model-value", "label"])),
          s("label", ws, [
            b(r(Pt), {
              "model-value": "by" in i.value,
              "aria-label": "Constrain actor",
              "onUpdate:modelValue": M[13] || (M[13] = (B) => le("by", B ? { $actor: "id" } : void 0)),
              binary: ""
            }, null, 8, ["model-value"]),
            M[27] || (M[27] = G("By actor", -1))
          ]),
          "by" in i.value ? (n(), K(va, {
            key: 2,
            "board-id": e.boardId,
            field: ie,
            "model-value": i.value.by,
            label: o.value + " history by",
            "onUpdate:modelValue": M[14] || (M[14] = (B) => le("by", B))
          }, null, 8, ["board-id", "model-value", "label"])) : U("", !0),
          s("label", $s, [
            b(r(Pt), {
              "model-value": "during" in i.value,
              "aria-label": "Constrain time window",
              "onUpdate:modelValue": M[15] || (M[15] = (B) => le("during", B ? [{ $now: "-P30D" }, { $now: "P0D" }] : void 0)),
              binary: ""
            }, null, 8, ["model-value"]),
            M[28] || (M[28] = G("During", -1))
          ]),
          "during" in i.value ? (n(), f("div", Vs, [
            (n(), f(Y, null, se(["start", "end"], (B, ee) => b(va, {
              key: B,
              "board-id": e.boardId,
              field: re,
              "model-value": de.value[ee],
              label: o.value + " during " + B,
              "onUpdate:modelValue": (be) => ce(ee, be)
            }, null, 8, ["board-id", "model-value", "label", "onUpdate:modelValue"])), 64))
          ])) : U("", !0)
        ], 64)) : (n(), f(Y, { key: 5 }, [
          s("div", xs, [
            v.value === "rel" ? (n(), f(Y, { key: 0 }, [
              s("label", null, [
                M[29] || (M[29] = G("Relation", -1)),
                b(r(fe), {
                  "model-value": e.modelValue.rel,
                  "onUpdate:modelValue": M[16] || (M[16] = (B) => O({ rel: B })),
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  optionDisabled: "disabled",
                  options: [...(e.schema.compiled.relation_types ?? []).map((B) => ({ label: B.outward ?? B.id, value: B.id, disabled: !1 }))]
                }, null, 8, ["model-value", "options"])
              ]),
              s("label", null, [
                M[30] || (M[30] = G("Direction", -1)),
                b(r(fe), {
                  "model-value": e.modelValue.dir,
                  "onUpdate:modelValue": M[17] || (M[17] = (B) => O({ dir: B })),
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  optionDisabled: "disabled",
                  options: [{ label: "Outward", value: "outward", disabled: !1 }, { label: "Inward", value: "inward", disabled: !1 }]
                }, null, 8, ["model-value"])
              ])
            ], 64)) : U("", !0),
            s("label", null, [
              M[31] || (M[31] = G("Quantifier", -1)),
              b(r(fe), {
                "model-value": e.modelValue.q,
                "onUpdate:modelValue": M[18] || (M[18] = (B) => O({ q: B })),
                appendTo: "self",
                options: ["some", "every", "none"]
              }, null, 8, ["model-value"])
            ])
          ]),
          b(Q, {
            "board-id": e.boardId,
            schema: e.schema,
            "model-value": r(nt)(e.modelValue.where),
            path: o.value + ".where",
            depth: d.value + 1,
            "onUpdate:modelValue": M[19] || (M[19] = (B) => O({ where: B })),
            onValidity: M[20] || (M[20] = (B) => k("nested", B))
          }, null, 8, ["board-id", "schema", "model-value", "path", "depth"])
        ], 64))
      ], 8, ms);
    };
  }
}), Ss = { class: "work-stack work-tight" }, Ts = { class: "work-row work-small" }, Zl = /* @__PURE__ */ he({
  __name: "ConditionEditor",
  props: {
    modelValue: {},
    draft: {},
    boardId: {},
    label: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => ({ declaration: t.draft, compiled: t.draft, generation: 0, as_of: 0, key_prefix: "" })), d = /* @__PURE__ */ new Set();
    function v(g, i) {
      i ? d.delete(g) : d.add(g), l("validity", !d.size);
    }
    function m(g) {
      l("update:modelValue", g ? { field: t.draft.fields?.[0]?.code ?? "state", op: "eq" } : void 0), g || (d.clear(), l("validity", !0));
    }
    return Vt(() => l("validity", !0)), (g, i) => (n(), f("section", Ss, [
      s("label", Ts, [
        b(r(lt), {
          "model-value": e.modelValue != null,
          "aria-label": e.label,
          "onUpdate:modelValue": m
        }, null, 8, ["model-value", "aria-label"]),
        G(A(e.label), 1)
      ]),
      e.modelValue != null ? (n(), K(Cs, {
        key: 0,
        schema: o.value,
        "board-id": e.boardId ?? "",
        "model-value": r(nt)(e.modelValue),
        path: e.label,
        "onUpdate:modelValue": i[0] || (i[0] = (c) => l("update:modelValue", c)),
        onValidity: i[1] || (i[1] = (c) => v("structured", c))
      }, null, 8, ["schema", "board-id", "model-value", "path"])) : U("", !0),
      e.modelValue != null ? (n(), K(Ft, {
        key: 1,
        label: e.label + " predicate",
        "model-value": e.modelValue,
        hint: "Use any predicate accepted by Work, including installed or deeply nested forms.",
        "onUpdate:modelValue": i[2] || (i[2] = (c) => l("update:modelValue", c)),
        onValidity: i[3] || (i[3] = (c) => v("raw", c))
      }, null, 8, ["label", "model-value"])) : U("", !0)
    ]));
  }
}), Is = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Ds = ["aria-label"], Us = { class: "work-field-label" }, As = {
  key: 0,
  class: "work-chips"
}, Es = ["kinds"], Os = {
  key: 2,
  class: "work-muted work-small"
}, Ql = /* @__PURE__ */ he({
  __name: "PrincipalsPicker",
  props: {
    modelValue: {},
    label: {},
    kinds: {},
    boardId: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = z(!1), d = z(0), v = F(() => t.modelValue ?? []), { principalLabel: m, rememberPrincipal: g, nameError: i } = No(() => t.boardId ?? "", () => v.value);
    Sa(async () => {
      o.value = await Nt("wc-principal-picker");
    });
    function c(u) {
      const I = u.detail, h = I?.principal_id ?? I?.id;
      if (!h) return;
      const y = { kind: I.type ?? "user", id: h };
      I.label && g(y, I.label), v.value.some((p) => p.id === h && p.kind === y.kind) || l("update:modelValue", [...v.value, y]), d.value++;
    }
    return (u, I) => (n(), f(Y, null, [
      r(i) ? (n(), f("p", Is, A(r(i)), 1)) : U("", !0),
      s("section", {
        class: "work-stack work-tight work-principals-picker",
        "aria-label": e.label
      }, [
        s("h4", Us, A(e.label), 1),
        v.value.length ? (n(), f("div", As, [
          (n(!0), f(Y, null, se(v.value, (h, y) => (n(), K(r(Ze), {
            key: h.kind + h.id,
            severity: "secondary",
            class: "kx-tag-sm"
          }, {
            default: j(() => [
              G(A(r(m)(h)), 1),
              b(r(Z), {
                text: "",
                severity: "secondary",
                size: "small",
                "aria-label": "Remove " + r(m)(h),
                onClick: (p) => l("update:modelValue", v.value.filter((k, S) => S !== y))
              }, {
                default: j(() => [
                  b(r(ue), { icon: "tabler:x" })
                ]),
                _: 1
              }, 8, ["aria-label", "onClick"])
            ]),
            _: 2
          }, 1024))), 128))
        ])) : U("", !0),
        o.value ? (n(), f("wc-principal-picker", {
          key: d.value,
          kinds: e.kinds ?? "user,group",
          onConfigChanged: c
        }, null, 40, Es)) : (n(), f("p", Os, "People and group picker is unavailable."))
      ], 8, Ds)
    ], 64));
  }
}), Rs = { class: "work-stack work-tight" }, Ol = /* @__PURE__ */ he({
  __name: "HoldersPicker",
  props: {
    modelValue: {},
    label: {},
    boardId: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => (t.modelValue ?? []).flatMap((v) => "user" in v ? [{ kind: "user", id: v.user }] : "group" in v ? [{ kind: "group", id: v.group }] : []));
    function d(v) {
      const m = [...(t.modelValue ?? []).filter((g) => "field" in g || "service" in g), ...v.map((g) => g.kind === "group" ? { group: g.id } : { user: g.id })];
      l("update:modelValue", m.length ? m : void 0);
    }
    return (v, m) => (n(), f("div", Rs, [
      b(Ql, {
        "board-id": e.boardId,
        label: e.label,
        "model-value": o.value,
        "onUpdate:modelValue": d
      }, null, 8, ["board-id", "label", "model-value"]),
      b(Ft, {
        label: e.label + " rules",
        "model-value": e.modelValue,
        shape: "array",
        example: [{ group: "selected-group" }],
        "onUpdate:modelValue": m[0] || (m[0] = (g) => l("update:modelValue", g)),
        onValidity: m[1] || (m[1] = (g) => l("validity", g))
      }, null, 8, ["label", "model-value"])
    ]));
  }
}), Ps = ["disabled"], Ns = { class: "work-chips" }, Ms = {
  key: 1,
  class: "work-muted work-small"
}, ht = /* @__PURE__ */ he({
  __name: "ChipPicker",
  props: {
    label: {},
    options: {},
    modelValue: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = z(""), d = F(() => t.options.map((g) => typeof g == "string" ? { value: g } : g)), v = F(() => d.value.filter((g) => (g.label ?? Ee(g.value)).toLocaleLowerCase().includes(o.value.toLocaleLowerCase())));
    function m(g) {
      if (t.disabled) return;
      const i = t.modelValue ?? [];
      l("update:modelValue", i.includes(g) ? i.filter((c) => c !== g) : [...i, g]);
    }
    return (g, i) => (n(), f("fieldset", {
      class: "work-chip-picker",
      disabled: e.disabled
    }, [
      s("legend", null, A(e.label), 1),
      e.options.length > 10 ? (n(), K(r(Te), {
        key: 0,
        modelValue: o.value,
        "onUpdate:modelValue": i[0] || (i[0] = (c) => o.value = c),
        type: "search",
        "aria-label": "Find " + e.label.toLowerCase(),
        placeholder: "Find a choice…"
      }, null, 8, ["modelValue", "aria-label"])) : U("", !0),
      s("div", Ns, [
        b(r(Yl), {
          "model-value": e.modelValue ?? [],
          options: v.value.map((c) => ({ value: c.value, label: c.label ?? r(Ee)(c.value) })),
          optionLabel: "label",
          optionValue: "value",
          multiple: "",
          disabled: e.disabled,
          "aria-label": e.label,
          "onUpdate:modelValue": i[1] || (i[1] = (c) => l("update:modelValue", c ?? []))
        }, null, 8, ["model-value", "options", "disabled", "aria-label"]),
        (n(!0), f(Y, null, se(e.modelValue?.filter((c) => !d.value.some((u) => u.value === c)) ?? [], (c) => (n(), K(r(Z), {
          severity: "secondary",
          text: "",
          size: "small",
          key: c,
          type: "button",
          class: "work-choice work-unavailable",
          "aria-label": "Remove unavailable " + c,
          onClick: (u) => m(c)
        }, {
          default: j(() => [
            G(A(r(Ee)(c)) + " · unavailable ×", 1)
          ]),
          _: 2
        }, 1032, ["aria-label", "onClick"]))), 128))
      ]),
      e.options.length ? U("", !0) : (n(), f("span", Ms, "No choices declared."))
    ], 8, Ps));
  }
}), Fs = ["onKeydown"], Ls = { class: "work-stack work-tight" }, Bs = { class: "work-row work-wrap" }, zs = ["id"], Ca = /* @__PURE__ */ he({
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
    const t = e, l = a, o = z(), d = z(!1), v = z(""), m = bt(), g = F(() => v.value.trim()), i = F(() => g.value ? t.validate?.(g.value) : void 0);
    async function c() {
      l("open"), d.value = !0, await gt(), o.value?.querySelector("input")?.focus();
    }
    async function u() {
      v.value = "", d.value = !1, await gt(), o.value?.querySelector("button")?.focus();
    }
    function I() {
      !g.value || i.value || (l("add", g.value), u());
    }
    function h() {
      l("cancel"), u();
    }
    return ke(() => t.openOnEntry, (y, p) => {
      y ? c() : p && d.value && u();
    }, { immediate: !0 }), (y, p) => (n(), f("div", {
      ref_key: "row",
      ref: o,
      class: "work-add-definition"
    }, [
      d.value ? (n(), f("div", {
        key: 1,
        class: "work-add-editor",
        onKeydown: qe(Ne(h, ["stop", "prevent"]), ["esc"])
      }, [
        s("label", Ls, [
          G(A(e.label) + " ", 1),
          b(r(Te), {
            modelValue: v.value,
            "onUpdate:modelValue": p[0] || (p[0] = (k) => v.value = k),
            "aria-label": e.label,
            maxlength: e.maxlength,
            invalid: !!i.value,
            "aria-describedby": i.value ? r(m) : void 0,
            onKeydown: qe(Ne(I, ["stop", "prevent"]), ["enter"])
          }, null, 8, ["modelValue", "aria-label", "maxlength", "invalid", "aria-describedby", "onKeydown"])
        ]),
        ze(y.$slots, "default"),
        s("div", Bs, [
          b(r(Z), {
            type: "button",
            label: e.action,
            size: e.regular ? void 0 : "small",
            disabled: !g.value || !!i.value,
            onClick: I
          }, null, 8, ["label", "size", "disabled"]),
          b(r(Z), {
            type: "button",
            label: "Cancel",
            text: "",
            severity: "secondary",
            size: e.regular ? void 0 : "small",
            onClick: h
          }, null, 8, ["size"])
        ]),
        i.value ? (n(), f("p", {
          key: 0,
          id: r(m),
          class: "work-error work-small",
          role: "status"
        }, A(i.value), 9, zs)) : U("", !0)
      ], 40, Fs)) : (n(), K(r(Z), {
        key: 0,
        type: "button",
        label: e.action,
        "aria-expanded": "false",
        severity: "secondary",
        outlined: "",
        size: e.regular ? void 0 : "small",
        onClick: c
      }, {
        icon: j(() => [
          b(r(ue), {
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
function js(e, a, t) {
  return (a = Ks(a)) in e ? Object.defineProperty(e, a, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[a] = t, e;
}
function It() {
  return It = Object.assign ? Object.assign.bind() : function(e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var l in t) ({}).hasOwnProperty.call(t, l) && (e[l] = t[l]);
    }
    return e;
  }, It.apply(null, arguments);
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
function $t(e) {
  for (var a = 1; a < arguments.length; a++) {
    var t = arguments[a] != null ? arguments[a] : {};
    a % 2 ? go(Object(t), !0).forEach(function(l) {
      js(e, l, t[l]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : go(Object(t)).forEach(function(l) {
      Object.defineProperty(e, l, Object.getOwnPropertyDescriptor(t, l));
    });
  }
  return e;
}
function qs(e, a) {
  if (e == null) return {};
  var t, l, o = Ws(e, a);
  if (Object.getOwnPropertySymbols) {
    var d = Object.getOwnPropertySymbols(e);
    for (l = 0; l < d.length; l++) t = d[l], a.indexOf(t) === -1 && {}.propertyIsEnumerable.call(e, t) && (o[t] = e[t]);
  }
  return o;
}
function Ws(e, a) {
  if (e == null) return {};
  var t = {};
  for (var l in e) if ({}.hasOwnProperty.call(e, l)) {
    if (a.indexOf(l) !== -1) continue;
    t[l] = e[l];
  }
  return t;
}
function Gs(e, a) {
  if (typeof e != "object" || !e) return e;
  var t = e[Symbol.toPrimitive];
  if (t !== void 0) {
    var l = t.call(e, a);
    if (typeof l != "object") return l;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
function Ks(e) {
  var a = Gs(e, "string");
  return typeof a == "symbol" ? a : a + "";
}
function Rl(e) {
  "@babel/helpers - typeof";
  return Rl = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(a) {
    return typeof a;
  } : function(a) {
    return a && typeof Symbol == "function" && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : typeof a;
  }, Rl(e);
}
var Hs = "1.15.7";
function Tt(e) {
  if (typeof window < "u" && window.navigator)
    return !!/* @__PURE__ */ navigator.userAgent.match(e);
}
var Dt = Tt(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), Ia = Tt(/Edge/i), ho = Tt(/firefox/i), ba = Tt(/safari/i) && !Tt(/chrome/i) && !Tt(/android/i), _l = Tt(/iP(ad|od|hone)/i), Ko = Tt(/chrome/i) && Tt(/android/i), Ho = {
  capture: !1,
  passive: !1
};
function Ie(e, a, t) {
  e.addEventListener(a, t, !Dt && Ho);
}
function Se(e, a, t) {
  e.removeEventListener(a, t, !Dt && Ho);
}
function Za(e, a) {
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
function pt(e, a, t, l) {
  if (e) {
    t = t || document;
    do {
      if (a != null && (a[0] === ">" ? e.parentNode === t && Za(e, a) : Za(e, a)) || l && e === t)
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
    var l = e.getElementsByTagName(a), o = 0, d = l.length;
    if (t)
      for (; o < d; o++)
        t(l[o], o);
    return l;
  }
  return [];
}
function wt() {
  var e = document.scrollingElement;
  return e || document.documentElement;
}
function We(e, a, t, l, o) {
  if (!(!e.getBoundingClientRect && e !== window)) {
    var d, v, m, g, i, c, u;
    if (e !== window && e.parentNode && e !== wt() ? (d = e.getBoundingClientRect(), v = d.top, m = d.left, g = d.bottom, i = d.right, c = d.height, u = d.width) : (v = 0, m = 0, g = window.innerHeight, i = window.innerWidth, c = window.innerHeight, u = window.innerWidth), (a || t) && e !== window && (o = o || e.parentNode, !Dt))
      do
        if (o && o.getBoundingClientRect && (pe(o, "transform") !== "none" || t && pe(o, "position") !== "static")) {
          var I = o.getBoundingClientRect();
          v -= I.top + parseInt(pe(o, "border-top-width")), m -= I.left + parseInt(pe(o, "border-left-width")), g = v + d.height, i = m + d.width;
          break;
        }
      while (o = o.parentNode);
    if (l && e !== window) {
      var h = na(o || e), y = h && h.a, p = h && h.d;
      h && (v /= p, m /= y, u /= y, c /= p, g = v + c, i = m + u);
    }
    return {
      top: v,
      left: m,
      bottom: g,
      right: i,
      width: u,
      height: c
    };
  }
}
function yo(e, a, t) {
  for (var l = Rt(e, !0), o = We(e)[a]; l; ) {
    var d = We(l)[t], v = void 0;
    if (v = o >= d, !v) return l;
    if (l === wt()) break;
    l = Rt(l, !1);
  }
  return !1;
}
function ra(e, a, t, l) {
  for (var o = 0, d = 0, v = e.children; d < v.length; ) {
    if (v[d].style.display !== "none" && v[d] !== ge.ghost && (l || v[d] !== ge.dragged) && pt(v[d], t.draggable, e, !1)) {
      if (o === a)
        return v[d];
      o++;
    }
    d++;
  }
  return null;
}
function eo(e, a) {
  for (var t = e.lastElementChild; t && (t === ge.ghost || pe(t, "display") === "none" || a && !Za(t, a)); )
    t = t.previousElementSibling;
  return t || null;
}
function rt(e, a) {
  var t = 0;
  if (!e || !e.parentNode)
    return -1;
  for (; e = e.previousElementSibling; )
    e.nodeName.toUpperCase() !== "TEMPLATE" && e !== ge.clone && (!a || Za(e, a)) && t++;
  return t;
}
function ko(e) {
  var a = 0, t = 0, l = wt();
  if (e)
    do {
      var o = na(e), d = o.a, v = o.d;
      a += e.scrollLeft * d, t += e.scrollTop * v;
    } while (e !== l && (e = e.parentNode));
  return [a, t];
}
function Js(e, a) {
  for (var t in e)
    if (e.hasOwnProperty(t)) {
      for (var l in a)
        if (a.hasOwnProperty(l) && a[l] === e[t][l]) return Number(t);
    }
  return -1;
}
function Rt(e, a) {
  if (!e || !e.getBoundingClientRect) return wt();
  var t = e, l = !1;
  do
    if (t.clientWidth < t.scrollWidth || t.clientHeight < t.scrollHeight) {
      var o = pe(t);
      if (t.clientWidth < t.scrollWidth && (o.overflowX == "auto" || o.overflowX == "scroll") || t.clientHeight < t.scrollHeight && (o.overflowY == "auto" || o.overflowY == "scroll")) {
        if (!t.getBoundingClientRect || t === document.body) return wt();
        if (l || a) return t;
        l = !0;
      }
    }
  while (t = t.parentNode);
  return wt();
}
function Ys(e, a) {
  if (e && a)
    for (var t in a)
      a.hasOwnProperty(t) && (e[t] = a[t]);
  return e;
}
function hl(e, a) {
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
function Xs() {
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
    var d, v, m, g;
    if (!(!pt(o, a.draggable, e, !1) || o.animated || o === t)) {
      var i = We(o);
      l.left = Math.min((d = l.left) !== null && d !== void 0 ? d : 1 / 0, i.left), l.top = Math.min((v = l.top) !== null && v !== void 0 ? v : 1 / 0, i.top), l.right = Math.max((m = l.right) !== null && m !== void 0 ? m : -1 / 0, i.right), l.bottom = Math.max((g = l.bottom) !== null && g !== void 0 ? g : -1 / 0, i.bottom);
    }
  }), l.width = l.right - l.left, l.height = l.bottom - l.top, l.x = l.left, l.y = l.top, l;
}
var at = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
function Zs() {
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
            var d = $t({}, e[e.length - 1].rect);
            if (o.thisAnimationDuration) {
              var v = na(o, !0);
              v && (d.top -= v.f, d.left -= v.e);
            }
            o.fromRect = d;
          }
        });
      }
    },
    addAnimationState: function(l) {
      e.push(l);
    },
    removeAnimationState: function(l) {
      e.splice(Js(e, {
        target: l
      }), 1);
    },
    animateAll: function(l) {
      var o = this;
      if (!this.options.animation) {
        clearTimeout(a), typeof l == "function" && l();
        return;
      }
      var d = !1, v = 0;
      e.forEach(function(m) {
        var g = 0, i = m.target, c = i.fromRect, u = We(i), I = i.prevFromRect, h = i.prevToRect, y = m.rect, p = na(i, !0);
        p && (u.top -= p.f, u.left -= p.e), i.toRect = u, i.thisAnimationDuration && hl(I, u) && !hl(c, u) && // Make sure animatingRect is on line between toRect & fromRect
        (y.top - u.top) / (y.left - u.left) === (c.top - u.top) / (c.left - u.left) && (g = _s(y, I, h, o.options)), hl(u, c) || (i.prevFromRect = c, i.prevToRect = u, g || (g = o.options.animation), o.animate(i, y, u, g)), g && (d = !0, v = Math.max(v, g), clearTimeout(i.animationResetTimer), i.animationResetTimer = setTimeout(function() {
          i.animationTime = 0, i.prevFromRect = null, i.fromRect = null, i.prevToRect = null, i.thisAnimationDuration = null;
        }, g), i.thisAnimationDuration = g);
      }), clearTimeout(a), d ? a = setTimeout(function() {
        typeof l == "function" && l();
      }, v) : typeof l == "function" && l(), e = [];
    },
    animate: function(l, o, d, v) {
      if (v) {
        pe(l, "transition", ""), pe(l, "transform", "");
        var m = na(this.el), g = m && m.a, i = m && m.d, c = (o.left - d.left) / (g || 1), u = (o.top - d.top) / (i || 1);
        l.animatingX = !!c, l.animatingY = !!u, pe(l, "transform", "translate3d(" + c + "px," + u + "px,0)"), this.forRepaintDummy = Qs(l), pe(l, "transition", "transform " + v + "ms" + (this.options.easing ? " " + this.options.easing : "")), pe(l, "transform", "translate3d(0,0,0)"), typeof l.animated == "number" && clearTimeout(l.animated), l.animated = setTimeout(function() {
          pe(l, "transition", ""), pe(l, "transform", ""), l.animated = !1, l.animatingX = !1, l.animatingY = !1;
        }, v);
      }
    }
  };
}
function Qs(e) {
  return e.offsetWidth;
}
function _s(e, a, t, l) {
  return Math.sqrt(Math.pow(a.top - e.top, 2) + Math.pow(a.left - e.left, 2)) / Math.sqrt(Math.pow(a.top - t.top, 2) + Math.pow(a.left - t.left, 2)) * l.animation;
}
var Qt = [], bl = {
  initializeByDefault: !0
}, Da = {
  mount: function(a) {
    for (var t in bl)
      bl.hasOwnProperty(t) && !(t in a) && (a[t] = bl[t]);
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
    var d = a + "Global";
    Qt.forEach(function(v) {
      t[v.pluginName] && (t[v.pluginName][d] && t[v.pluginName][d]($t({
        sortable: t
      }, l)), t.options[v.pluginName] && t[v.pluginName][a] && t[v.pluginName][a]($t({
        sortable: t
      }, l)));
    });
  },
  initializePlugins: function(a, t, l, o) {
    Qt.forEach(function(m) {
      var g = m.pluginName;
      if (!(!a.options[g] && !m.initializeByDefault)) {
        var i = new m(a, t, a.options);
        i.sortable = a, i.options = a.options, a[g] = i, It(l, i.defaults);
      }
    });
    for (var d in a.options)
      if (a.options.hasOwnProperty(d)) {
        var v = this.modifyOption(a, d, a.options[d]);
        typeof v < "u" && (a.options[d] = v);
      }
  },
  getEventProperties: function(a, t) {
    var l = {};
    return Qt.forEach(function(o) {
      typeof o.eventProperties == "function" && It(l, o.eventProperties.call(t[o.pluginName], a));
    }), l;
  },
  modifyOption: function(a, t, l) {
    var o;
    return Qt.forEach(function(d) {
      a[d.pluginName] && d.optionListeners && typeof d.optionListeners[t] == "function" && (o = d.optionListeners[t].call(a[d.pluginName], l));
    }), o;
  }
};
function er(e) {
  var a = e.sortable, t = e.rootEl, l = e.name, o = e.targetEl, d = e.cloneEl, v = e.toEl, m = e.fromEl, g = e.oldIndex, i = e.newIndex, c = e.oldDraggableIndex, u = e.newDraggableIndex, I = e.originalEvent, h = e.putSortable, y = e.extraEventProperties;
  if (a = a || t && t[at], !!a) {
    var p, k = a.options, S = "on" + l.charAt(0).toUpperCase() + l.substr(1);
    window.CustomEvent && !Dt && !Ia ? p = new CustomEvent(l, {
      bubbles: !0,
      cancelable: !0
    }) : (p = document.createEvent("Event"), p.initEvent(l, !0, !0)), p.to = v || t, p.from = m || t, p.item = o || t, p.clone = d, p.oldIndex = g, p.newIndex = i, p.oldDraggableIndex = c, p.newDraggableIndex = u, p.originalEvent = I, p.pullMode = h ? h.lastPutMode : void 0;
    var w = $t($t({}, y), Da.getEventProperties(l, a));
    for (var O in w)
      p[O] = w[O];
    t && t.dispatchEvent(p), k[S] && k[S].call(a, p);
  }
}
var tr = ["evt"], tt = function(a, t) {
  var l = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, o = l.evt, d = qs(l, tr);
  Da.pluginEvent.bind(ge)(a, t, $t({
    dragEl: ae,
    parentEl: Be,
    ghostEl: ye,
    rootEl: Me,
    nextEl: Ht,
    lastDownEl: ja,
    cloneEl: Le,
    cloneHidden: Et,
    dragStarted: fa,
    putSortable: Xe,
    activeSortable: ge.active,
    originalEvent: o,
    oldIndex: oa,
    oldDraggableIndex: ka,
    newIndex: it,
    newDraggableIndex: At,
    hideGhostForTarget: li,
    unhideGhostForTarget: oi,
    cloneNowHidden: function() {
      Et = !0;
    },
    cloneNowShown: function() {
      Et = !1;
    },
    dispatchSortableEvent: function(m) {
      et({
        sortable: t,
        name: m,
        originalEvent: o
      });
    }
  }, d));
};
function et(e) {
  er($t({
    putSortable: Xe,
    cloneEl: Le,
    targetEl: ae,
    rootEl: Me,
    oldIndex: oa,
    oldDraggableIndex: ka,
    newIndex: it,
    newDraggableIndex: At
  }, e));
}
var ae, Be, ye, Me, Ht, ja, Le, Et, oa, it, ka, At, Ma, Xe, ea = !1, Qa = !1, _a = [], Wt, ft, yl, kl, wo, $o, fa, _t, wa, $a = !1, Fa = !1, qa, _e, wl = [], Pl = !1, el = [], il = typeof document < "u", La = _l, Vo = Ia || Dt ? "cssFloat" : "float", ar = il && !Ko && !_l && "draggable" in document.createElement("div"), ei = (function() {
  if (il) {
    if (Dt)
      return !1;
    var e = document.createElement("x");
    return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
  }
})(), ti = function(a, t) {
  var l = pe(a), o = parseInt(l.width) - parseInt(l.paddingLeft) - parseInt(l.paddingRight) - parseInt(l.borderLeftWidth) - parseInt(l.borderRightWidth), d = ra(a, 0, t), v = ra(a, 1, t), m = d && pe(d), g = v && pe(v), i = m && parseInt(m.marginLeft) + parseInt(m.marginRight) + We(d).width, c = g && parseInt(g.marginLeft) + parseInt(g.marginRight) + We(v).width;
  if (l.display === "flex")
    return l.flexDirection === "column" || l.flexDirection === "column-reverse" ? "vertical" : "horizontal";
  if (l.display === "grid")
    return l.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
  if (d && m.float && m.float !== "none") {
    var u = m.float === "left" ? "left" : "right";
    return v && (g.clear === "both" || g.clear === u) ? "vertical" : "horizontal";
  }
  return d && (m.display === "block" || m.display === "flex" || m.display === "table" || m.display === "grid" || i >= o && l[Vo] === "none" || v && l[Vo] === "none" && i + c > o) ? "vertical" : "horizontal";
}, lr = function(a, t, l) {
  var o = l ? a.left : a.top, d = l ? a.right : a.bottom, v = l ? a.width : a.height, m = l ? t.left : t.top, g = l ? t.right : t.bottom, i = l ? t.width : t.height;
  return o === m || d === g || o + v / 2 === m + i / 2;
}, or = function(a, t) {
  var l;
  return _a.some(function(o) {
    var d = o[at].options.emptyInsertThreshold;
    if (!(!d || eo(o))) {
      var v = We(o), m = a >= v.left - d && a <= v.right + d, g = t >= v.top - d && t <= v.bottom + d;
      if (m && g)
        return l = o;
    }
  }), l;
}, ai = function(a) {
  function t(d, v) {
    return function(m, g, i, c) {
      var u = m.options.group.name && g.options.group.name && m.options.group.name === g.options.group.name;
      if (d == null && (v || u))
        return !0;
      if (d == null || d === !1)
        return !1;
      if (v && d === "clone")
        return d;
      if (typeof d == "function")
        return t(d(m, g, i, c), v)(m, g, i, c);
      var I = (v ? m : g).options.group.name;
      return d === !0 || typeof d == "string" && d === I || d.join && d.indexOf(I) > -1;
    };
  }
  var l = {}, o = a.group;
  (!o || Rl(o) != "object") && (o = {
    name: o
  }), l.name = o.name, l.checkPull = t(o.pull, !0), l.checkPut = t(o.put), l.revertClone = o.revertClone, a.group = l;
}, li = function() {
  !ei && ye && pe(ye, "display", "none");
}, oi = function() {
  !ei && ye && pe(ye, "display", "");
};
il && !Ko && document.addEventListener("click", function(e) {
  if (Qa)
    return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), Qa = !1, !1;
}, !0);
var Gt = function(a) {
  if (ae) {
    a = a.touches ? a.touches[0] : a;
    var t = or(a.clientX, a.clientY);
    if (t) {
      var l = {};
      for (var o in a)
        a.hasOwnProperty(o) && (l[o] = a[o]);
      l.target = l.rootEl = t, l.preventDefault = void 0, l.stopPropagation = void 0, t[at]._onDragOver(l);
    }
  }
}, ir = function(a) {
  ae && ae.parentNode[at]._isOutsideThisEl(a.target);
};
function ge(e, a) {
  if (!(e && e.nodeType && e.nodeType === 1))
    throw "Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(e));
  this.el = e, this.options = a = It({}, a), e[at] = this;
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
    setData: function(v, m) {
      v.setData("Text", m.textContent);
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
    supportPointer: ge.supportPointer !== !1 && "PointerEvent" in window && (!ba || _l),
    emptyInsertThreshold: 5
  };
  Da.initializePlugins(this, e, t);
  for (var l in t)
    !(l in a) && (a[l] = t[l]);
  ai(a);
  for (var o in this)
    o.charAt(0) === "_" && typeof this[o] == "function" && (this[o] = this[o].bind(this));
  this.nativeDraggable = a.forceFallback ? !1 : ar, this.nativeDraggable && (this.options.touchStartThreshold = 1), a.supportPointer ? Ie(e, "pointerdown", this._onTapStart) : (Ie(e, "mousedown", this._onTapStart), Ie(e, "touchstart", this._onTapStart)), this.nativeDraggable && (Ie(e, "dragover", this), Ie(e, "dragenter", this)), _a.push(this.el), a.store && a.store.get && this.sort(a.store.get(this) || []), It(this, Zs());
}
ge.prototype = /** @lends Sortable.prototype */
{
  constructor: ge,
  _isOutsideThisEl: function(a) {
    !this.el.contains(a) && a !== this.el && (_t = null);
  },
  _getDirection: function(a, t) {
    return typeof this.options.direction == "function" ? this.options.direction.call(this, a, t, ae) : this.options.direction;
  },
  _onTapStart: function(a) {
    if (a.cancelable) {
      var t = this, l = this.el, o = this.options, d = o.preventOnFilter, v = a.type, m = a.touches && a.touches[0] || a.pointerType && a.pointerType === "touch" && a, g = (m || a).target, i = a.target.shadowRoot && (a.path && a.path[0] || a.composedPath && a.composedPath()[0]) || g, c = o.filter;
      if (fr(l), !ae && !(/mousedown|pointerdown/.test(v) && a.button !== 0 || o.disabled) && !i.isContentEditable && !(!this.nativeDraggable && ba && g && g.tagName.toUpperCase() === "SELECT") && (g = pt(g, o.draggable, l, !1), !(g && g.animated) && ja !== g)) {
        if (oa = rt(g), ka = rt(g, o.draggable), typeof c == "function") {
          if (c.call(this, a, g, this)) {
            et({
              sortable: t,
              rootEl: i,
              name: "filter",
              targetEl: g,
              toEl: l,
              fromEl: l
            }), tt("filter", t, {
              evt: a
            }), d && a.preventDefault();
            return;
          }
        } else if (c && (c = c.split(",").some(function(u) {
          if (u = pt(i, u.trim(), l, !1), u)
            return et({
              sortable: t,
              rootEl: u,
              name: "filter",
              targetEl: g,
              fromEl: l,
              toEl: l
            }), tt("filter", t, {
              evt: a
            }), !0;
        }), c)) {
          d && a.preventDefault();
          return;
        }
        o.handle && !pt(i, o.handle, l, !1) || this._prepareDragStart(a, m, g);
      }
    }
  },
  _prepareDragStart: function(a, t, l) {
    var o = this, d = o.el, v = o.options, m = d.ownerDocument, g;
    if (l && !ae && l.parentNode === d) {
      var i = We(l);
      if (Me = d, ae = l, Be = ae.parentNode, Ht = ae.nextSibling, ja = l, Ma = v.group, ge.dragged = ae, Wt = {
        target: ae,
        clientX: (t || a).clientX,
        clientY: (t || a).clientY
      }, wo = Wt.clientX - i.left, $o = Wt.clientY - i.top, this._lastX = (t || a).clientX, this._lastY = (t || a).clientY, ae.style["will-change"] = "all", g = function() {
        if (tt("delayEnded", o, {
          evt: a
        }), ge.eventCanceled) {
          o._onDrop();
          return;
        }
        o._disableDelayedDragEvents(), !ho && o.nativeDraggable && (ae.draggable = !0), o._triggerDragStart(a, t), et({
          sortable: o,
          name: "choose",
          originalEvent: a
        }), ot(ae, v.chosenClass, !0);
      }, v.ignore.split(",").forEach(function(c) {
        Yo(ae, c.trim(), $l);
      }), Ie(m, "dragover", Gt), Ie(m, "mousemove", Gt), Ie(m, "touchmove", Gt), v.supportPointer ? (Ie(m, "pointerup", o._onDrop), !this.nativeDraggable && Ie(m, "pointercancel", o._onDrop)) : (Ie(m, "mouseup", o._onDrop), Ie(m, "touchend", o._onDrop), Ie(m, "touchcancel", o._onDrop)), ho && this.nativeDraggable && (this.options.touchStartThreshold = 4, ae.draggable = !0), tt("delayStart", this, {
        evt: a
      }), v.delay && (!v.delayOnTouchOnly || t) && (!this.nativeDraggable || !(Ia || Dt))) {
        if (ge.eventCanceled) {
          this._onDrop();
          return;
        }
        v.supportPointer ? (Ie(m, "pointerup", o._disableDelayedDrag), Ie(m, "pointercancel", o._disableDelayedDrag)) : (Ie(m, "mouseup", o._disableDelayedDrag), Ie(m, "touchend", o._disableDelayedDrag), Ie(m, "touchcancel", o._disableDelayedDrag)), Ie(m, "mousemove", o._delayedDragTouchMoveHandler), Ie(m, "touchmove", o._delayedDragTouchMoveHandler), v.supportPointer && Ie(m, "pointermove", o._delayedDragTouchMoveHandler), o._dragStartTimer = setTimeout(g, v.delay);
      } else
        g();
    }
  },
  _delayedDragTouchMoveHandler: function(a) {
    var t = a.touches ? a.touches[0] : a;
    Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
  },
  _disableDelayedDrag: function() {
    ae && $l(ae), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
  },
  _disableDelayedDragEvents: function() {
    var a = this.el.ownerDocument;
    Se(a, "mouseup", this._disableDelayedDrag), Se(a, "touchend", this._disableDelayedDrag), Se(a, "touchcancel", this._disableDelayedDrag), Se(a, "pointerup", this._disableDelayedDrag), Se(a, "pointercancel", this._disableDelayedDrag), Se(a, "mousemove", this._delayedDragTouchMoveHandler), Se(a, "touchmove", this._delayedDragTouchMoveHandler), Se(a, "pointermove", this._delayedDragTouchMoveHandler);
  },
  _triggerDragStart: function(a, t) {
    t = t || a.pointerType == "touch" && a, !this.nativeDraggable || t ? this.options.supportPointer ? Ie(document, "pointermove", this._onTouchMove) : t ? Ie(document, "touchmove", this._onTouchMove) : Ie(document, "mousemove", this._onTouchMove) : (Ie(ae, "dragend", this), Ie(Me, "dragstart", this._onDragStart));
    try {
      document.selection ? Wa(function() {
        document.selection.empty();
      }) : window.getSelection().removeAllRanges();
    } catch {
    }
  },
  _dragStarted: function(a, t) {
    if (ea = !1, Me && ae) {
      tt("dragStarted", this, {
        evt: t
      }), this.nativeDraggable && Ie(document, "dragover", ir);
      var l = this.options;
      !a && ot(ae, l.dragClass, !1), ot(ae, l.ghostClass, !0), ge.active = this, a && this._appendGhost(), et({
        sortable: this,
        name: "start",
        originalEvent: t
      });
    } else
      this._nulling();
  },
  _emulateDragOver: function() {
    if (ft) {
      this._lastX = ft.clientX, this._lastY = ft.clientY, li();
      for (var a = document.elementFromPoint(ft.clientX, ft.clientY), t = a; a && a.shadowRoot && (a = a.shadowRoot.elementFromPoint(ft.clientX, ft.clientY), a !== t); )
        t = a;
      if (ae.parentNode[at]._isOutsideThisEl(a), t)
        do {
          if (t[at]) {
            var l = void 0;
            if (l = t[at]._onDragOver({
              clientX: ft.clientX,
              clientY: ft.clientY,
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
    if (Wt) {
      var t = this.options, l = t.fallbackTolerance, o = t.fallbackOffset, d = a.touches ? a.touches[0] : a, v = ye && na(ye, !0), m = ye && v && v.a, g = ye && v && v.d, i = La && _e && ko(_e), c = (d.clientX - Wt.clientX + o.x) / (m || 1) + (i ? i[0] - wl[0] : 0) / (m || 1), u = (d.clientY - Wt.clientY + o.y) / (g || 1) + (i ? i[1] - wl[1] : 0) / (g || 1);
      if (!ge.active && !ea) {
        if (l && Math.max(Math.abs(d.clientX - this._lastX), Math.abs(d.clientY - this._lastY)) < l)
          return;
        this._onDragStart(a, !0);
      }
      if (ye) {
        v ? (v.e += c - (yl || 0), v.f += u - (kl || 0)) : v = {
          a: 1,
          b: 0,
          c: 0,
          d: 1,
          e: c,
          f: u
        };
        var I = "matrix(".concat(v.a, ",").concat(v.b, ",").concat(v.c, ",").concat(v.d, ",").concat(v.e, ",").concat(v.f, ")");
        pe(ye, "webkitTransform", I), pe(ye, "mozTransform", I), pe(ye, "msTransform", I), pe(ye, "transform", I), yl = c, kl = u, ft = d;
      }
      a.cancelable && a.preventDefault();
    }
  },
  _appendGhost: function() {
    if (!ye) {
      var a = this.options.fallbackOnBody ? document.body : Me, t = We(ae, !0, La, !0, a), l = this.options;
      if (La) {
        for (_e = a; pe(_e, "position") === "static" && pe(_e, "transform") === "none" && _e !== document; )
          _e = _e.parentNode;
        _e !== document.body && _e !== document.documentElement ? (_e === document && (_e = wt()), t.top += _e.scrollTop, t.left += _e.scrollLeft) : _e = wt(), wl = ko(_e);
      }
      ye = ae.cloneNode(!0), ot(ye, l.ghostClass, !1), ot(ye, l.fallbackClass, !0), ot(ye, l.dragClass, !0), pe(ye, "transition", ""), pe(ye, "transform", ""), pe(ye, "box-sizing", "border-box"), pe(ye, "margin", 0), pe(ye, "top", t.top), pe(ye, "left", t.left), pe(ye, "width", t.width), pe(ye, "height", t.height), pe(ye, "opacity", "0.8"), pe(ye, "position", La ? "absolute" : "fixed"), pe(ye, "zIndex", "100000"), pe(ye, "pointerEvents", "none"), ge.ghost = ye, a.appendChild(ye), pe(ye, "transform-origin", wo / parseInt(ye.style.width) * 100 + "% " + $o / parseInt(ye.style.height) * 100 + "%");
    }
  },
  _onDragStart: function(a, t) {
    var l = this, o = a.dataTransfer, d = l.options;
    if (tt("dragStart", this, {
      evt: a
    }), ge.eventCanceled) {
      this._onDrop();
      return;
    }
    tt("setupClone", this), ge.eventCanceled || (Le = Qo(ae), Le.removeAttribute("id"), Le.draggable = !1, Le.style["will-change"] = "", this._hideClone(), ot(Le, this.options.chosenClass, !1), ge.clone = Le), l.cloneId = Wa(function() {
      tt("clone", l), !ge.eventCanceled && (l.options.removeCloneOnHide || Me.insertBefore(Le, ae), l._hideClone(), et({
        sortable: l,
        name: "clone"
      }));
    }), !t && ot(ae, d.dragClass, !0), t ? (Qa = !0, l._loopId = setInterval(l._emulateDragOver, 50)) : (Se(document, "mouseup", l._onDrop), Se(document, "touchend", l._onDrop), Se(document, "touchcancel", l._onDrop), o && (o.effectAllowed = "move", d.setData && d.setData.call(l, o, ae)), Ie(document, "drop", l), pe(ae, "transform", "translateZ(0)")), ea = !0, l._dragStartId = Wa(l._dragStarted.bind(l, t, a)), Ie(document, "selectstart", l), fa = !0, window.getSelection().removeAllRanges(), ba && pe(document.body, "user-select", "none");
  },
  // Returns true - if no further action is needed (either inserted or another condition)
  _onDragOver: function(a) {
    var t = this.el, l = a.target, o, d, v, m = this.options, g = m.group, i = ge.active, c = Ma === g, u = m.sort, I = Xe || i, h, y = this, p = !1;
    if (Pl) return;
    function k(Ve, De) {
      tt(Ve, y, $t({
        evt: a,
        isOwner: c,
        axis: h ? "vertical" : "horizontal",
        revert: v,
        dragRect: o,
        targetRect: d,
        canSort: u,
        fromSortable: I,
        target: l,
        completed: w,
        onMove: function(Ce, $e) {
          return Ba(Me, t, ae, o, Ce, We(Ce), a, $e);
        },
        changed: O
      }, De));
    }
    function S() {
      k("dragOverAnimationCapture"), y.captureAnimationState(), y !== I && I.captureAnimationState();
    }
    function w(Ve) {
      return k("dragOverCompleted", {
        insertion: Ve
      }), Ve && (c ? i._hideClone() : i._showClone(y), y !== I && (ot(ae, Xe ? Xe.options.ghostClass : i.options.ghostClass, !1), ot(ae, m.ghostClass, !0)), Xe !== y && y !== ge.active ? Xe = y : y === ge.active && Xe && (Xe = null), I === y && (y._ignoreWhileAnimating = l), y.animateAll(function() {
        k("dragOverAnimationComplete"), y._ignoreWhileAnimating = null;
      }), y !== I && (I.animateAll(), I._ignoreWhileAnimating = null)), (l === ae && !ae.animated || l === t && !l.animated) && (_t = null), !m.dragoverBubble && !a.rootEl && l !== document && (ae.parentNode[at]._isOutsideThisEl(a.target), !Ve && Gt(a)), !m.dragoverBubble && a.stopPropagation && a.stopPropagation(), p = !0;
    }
    function O() {
      it = rt(ae), At = rt(ae, m.draggable), et({
        sortable: y,
        name: "change",
        toEl: t,
        newIndex: it,
        newDraggableIndex: At,
        originalEvent: a
      });
    }
    if (a.preventDefault !== void 0 && a.cancelable && a.preventDefault(), l = pt(l, m.draggable, t, !0), k("dragOver"), ge.eventCanceled) return p;
    if (ae.contains(a.target) || l.animated && l.animatingX && l.animatingY || y._ignoreWhileAnimating === l)
      return w(!1);
    if (Qa = !1, i && !m.disabled && (c ? u || (v = Be !== Me) : Xe === this || (this.lastPutMode = Ma.checkPull(this, i, ae, a)) && g.checkPut(this, i, ae, a))) {
      if (h = this._getDirection(a, l) === "vertical", o = We(ae), k("dragOverValid"), ge.eventCanceled) return p;
      if (v)
        return Be = Me, S(), this._hideClone(), k("revert"), ge.eventCanceled || (Ht ? Me.insertBefore(ae, Ht) : Me.appendChild(ae)), w(!0);
      var R = eo(t, m.draggable);
      if (!R || dr(a, h, this) && !R.animated) {
        if (R === ae)
          return w(!1);
        if (R && t === a.target && (l = R), l && (d = We(l)), Ba(Me, t, ae, o, l, d, a, !!l) !== !1)
          return S(), R && R.nextSibling ? t.insertBefore(ae, R.nextSibling) : t.appendChild(ae), Be = t, O(), w(!0);
      } else if (R && rr(a, h, this)) {
        var q = ra(t, 0, m, !0);
        if (q === ae)
          return w(!1);
        if (l = q, d = We(l), Ba(Me, t, ae, o, l, d, a, !1) !== !1)
          return S(), t.insertBefore(ae, q), Be = t, O(), w(!0);
      } else if (l.parentNode === t) {
        d = We(l);
        var le = 0, X, ie = ae.parentNode !== t, re = !lr(ae.animated && ae.toRect || o, l.animated && l.toRect || d, h), de = h ? "top" : "left", ce = yo(l, "top", "top") || yo(ae, "top", "top"), te = ce ? ce.scrollTop : void 0;
        _t !== l && (X = d[de], $a = !1, Fa = !re && m.invertSwap || ie), le = ur(a, l, d, h, re ? 1 : m.swapThreshold, m.invertedSwapThreshold == null ? m.swapThreshold : m.invertedSwapThreshold, Fa, _t === l);
        var M;
        if (le !== 0) {
          var Q = rt(ae);
          do
            Q -= le, M = Be.children[Q];
          while (M && (pe(M, "display") === "none" || M === ye));
        }
        if (le === 0 || M === l)
          return w(!1);
        _t = l, wa = le;
        var B = l.nextElementSibling, ee = !1;
        ee = le === 1;
        var be = Ba(Me, t, ae, o, l, d, a, ee);
        if (be !== !1)
          return (be === 1 || be === -1) && (ee = be === 1), Pl = !0, setTimeout(sr, 30), S(), ee && !B ? t.appendChild(ae) : l.parentNode.insertBefore(ae, ee ? B : l), ce && Zo(ce, 0, te - ce.scrollTop), Be = ae.parentNode, X !== void 0 && !Fa && (qa = Math.abs(X - We(l)[de])), O(), w(!0);
      }
      if (t.contains(ae))
        return w(!1);
    }
    return !1;
  },
  _ignoreWhileAnimating: null,
  _offMoveEvents: function() {
    Se(document, "mousemove", this._onTouchMove), Se(document, "touchmove", this._onTouchMove), Se(document, "pointermove", this._onTouchMove), Se(document, "dragover", Gt), Se(document, "mousemove", Gt), Se(document, "touchmove", Gt);
  },
  _offUpEvents: function() {
    var a = this.el.ownerDocument;
    Se(a, "mouseup", this._onDrop), Se(a, "touchend", this._onDrop), Se(a, "pointerup", this._onDrop), Se(a, "pointercancel", this._onDrop), Se(a, "touchcancel", this._onDrop), Se(document, "selectstart", this);
  },
  _onDrop: function(a) {
    var t = this.el, l = this.options;
    if (it = rt(ae), At = rt(ae, l.draggable), tt("drop", this, {
      evt: a
    }), Be = ae && ae.parentNode, it = rt(ae), At = rt(ae, l.draggable), ge.eventCanceled) {
      this._nulling();
      return;
    }
    ea = !1, Fa = !1, $a = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), Nl(this.cloneId), Nl(this._dragStartId), this.nativeDraggable && (Se(document, "drop", this), Se(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), ba && pe(document.body, "user-select", ""), pe(ae, "transform", ""), a && (fa && (a.cancelable && a.preventDefault(), !l.dropBubble && a.stopPropagation()), ye && ye.parentNode && ye.parentNode.removeChild(ye), (Me === Be || Xe && Xe.lastPutMode !== "clone") && Le && Le.parentNode && Le.parentNode.removeChild(Le), ae && (this.nativeDraggable && Se(ae, "dragend", this), $l(ae), ae.style["will-change"] = "", fa && !ea && ot(ae, Xe ? Xe.options.ghostClass : this.options.ghostClass, !1), ot(ae, this.options.chosenClass, !1), et({
      sortable: this,
      name: "unchoose",
      toEl: Be,
      newIndex: null,
      newDraggableIndex: null,
      originalEvent: a
    }), Me !== Be ? (it >= 0 && (et({
      rootEl: Be,
      name: "add",
      toEl: Be,
      fromEl: Me,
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
      fromEl: Me,
      originalEvent: a
    }), et({
      sortable: this,
      name: "sort",
      toEl: Be,
      originalEvent: a
    })), Xe && Xe.save()) : it !== oa && it >= 0 && (et({
      sortable: this,
      name: "update",
      toEl: Be,
      originalEvent: a
    }), et({
      sortable: this,
      name: "sort",
      toEl: Be,
      originalEvent: a
    })), ge.active && ((it == null || it === -1) && (it = oa, At = ka), et({
      sortable: this,
      name: "end",
      toEl: Be,
      originalEvent: a
    }), this.save()))), this._nulling();
  },
  _nulling: function() {
    tt("nulling", this), Me = ae = Be = ye = Ht = Le = ja = Et = Wt = ft = fa = it = At = oa = ka = _t = wa = Xe = Ma = ge.dragged = ge.ghost = ge.clone = ge.active = null;
    var a = this.el;
    el.forEach(function(t) {
      a.contains(t) && (t.checked = !0);
    }), el.length = yl = kl = 0;
  },
  handleEvent: function(a) {
    switch (a.type) {
      case "drop":
      case "dragend":
        this._onDrop(a);
        break;
      case "dragenter":
      case "dragover":
        ae && (this._onDragOver(a), nr(a));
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
    for (var a = [], t, l = this.el.children, o = 0, d = l.length, v = this.options; o < d; o++)
      t = l[o], pt(t, v.draggable, this.el, !1) && a.push(t.getAttribute(v.dataIdAttr) || vr(t));
    return a;
  },
  /**
   * Sorts the elements according to the array.
   * @param  {String[]}  order  order of the items
   */
  sort: function(a, t) {
    var l = {}, o = this.el;
    this.toArray().forEach(function(d, v) {
      var m = o.children[v];
      pt(m, this.options.draggable, o, !1) && (l[d] = m);
    }, this), t && this.captureAnimationState(), a.forEach(function(d) {
      l[d] && (o.removeChild(l[d]), o.appendChild(l[d]));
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
    return pt(a, t || this.options.draggable, this.el, !1);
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
    a[at] = null, Se(a, "mousedown", this._onTapStart), Se(a, "touchstart", this._onTapStart), Se(a, "pointerdown", this._onTapStart), this.nativeDraggable && (Se(a, "dragover", this), Se(a, "dragenter", this)), Array.prototype.forEach.call(a.querySelectorAll("[draggable]"), function(t) {
      t.removeAttribute("draggable");
    }), this._onDrop(), this._disableDelayedDragEvents(), _a.splice(_a.indexOf(this.el), 1), this.el = a = null;
  },
  _hideClone: function() {
    if (!Et) {
      if (tt("hideClone", this), ge.eventCanceled) return;
      pe(Le, "display", "none"), this.options.removeCloneOnHide && Le.parentNode && Le.parentNode.removeChild(Le), Et = !0;
    }
  },
  _showClone: function(a) {
    if (a.lastPutMode !== "clone") {
      this._hideClone();
      return;
    }
    if (Et) {
      if (tt("showClone", this), ge.eventCanceled) return;
      ae.parentNode == Me && !this.options.group.revertClone ? Me.insertBefore(Le, ae) : Ht ? Me.insertBefore(Le, Ht) : Me.appendChild(Le), this.options.group.revertClone && this.animate(ae, Le), pe(Le, "display", ""), Et = !1;
    }
  }
};
function nr(e) {
  e.dataTransfer && (e.dataTransfer.dropEffect = "move"), e.cancelable && e.preventDefault();
}
function Ba(e, a, t, l, o, d, v, m) {
  var g, i = e[at], c = i.options.onMove, u;
  return window.CustomEvent && !Dt && !Ia ? g = new CustomEvent("move", {
    bubbles: !0,
    cancelable: !0
  }) : (g = document.createEvent("Event"), g.initEvent("move", !0, !0)), g.to = a, g.from = e, g.dragged = t, g.draggedRect = l, g.related = o || a, g.relatedRect = d || We(a), g.willInsertAfter = m, g.originalEvent = v, e.dispatchEvent(g), c && (u = c.call(i, g, v)), u;
}
function $l(e) {
  e.draggable = !1;
}
function sr() {
  Pl = !1;
}
function rr(e, a, t) {
  var l = We(ra(t.el, 0, t.options, !0)), o = _o(t.el, t.options, ye), d = 10;
  return a ? e.clientX < o.left - d || e.clientY < l.top && e.clientX < l.right : e.clientY < o.top - d || e.clientY < l.bottom && e.clientX < l.left;
}
function dr(e, a, t) {
  var l = We(eo(t.el, t.options.draggable)), o = _o(t.el, t.options, ye), d = 10;
  return a ? e.clientX > o.right + d || e.clientY > l.bottom && e.clientX > l.left : e.clientY > o.bottom + d || e.clientX > l.right && e.clientY > l.top;
}
function ur(e, a, t, l, o, d, v, m) {
  var g = l ? e.clientY : e.clientX, i = l ? t.height : t.width, c = l ? t.top : t.left, u = l ? t.bottom : t.right, I = !1;
  if (!v) {
    if (m && qa < i * o) {
      if (!$a && (wa === 1 ? g > c + i * d / 2 : g < u - i * d / 2) && ($a = !0), $a)
        I = !0;
      else if (wa === 1 ? g < c + qa : g > u - qa)
        return -wa;
    } else if (g > c + i * (1 - o) / 2 && g < u - i * (1 - o) / 2)
      return cr(a);
  }
  return I = I || v, I && (g < c + i * d / 2 || g > u - i * d / 2) ? g > c + i / 2 ? 1 : -1 : 0;
}
function cr(e) {
  return rt(ae) < rt(e) ? 1 : -1;
}
function vr(e) {
  for (var a = e.tagName + e.className + e.src + e.href + e.textContent, t = a.length, l = 0; t--; )
    l += a.charCodeAt(t);
  return l.toString(36);
}
function fr(e) {
  el.length = 0;
  for (var a = e.getElementsByTagName("input"), t = a.length; t--; ) {
    var l = a[t];
    l.checked && el.push(l);
  }
}
function Wa(e) {
  return setTimeout(e, 0);
}
function Nl(e) {
  return clearTimeout(e);
}
il && Ie(document, "touchmove", function(e) {
  (ge.active || ea) && e.cancelable && e.preventDefault();
});
ge.utils = {
  on: Ie,
  off: Se,
  css: pe,
  find: Yo,
  is: function(a, t) {
    return !!pt(a, t, a, !1);
  },
  extend: Ys,
  throttle: Xo,
  closest: pt,
  toggleClass: ot,
  clone: Qo,
  index: rt,
  nextTick: Wa,
  cancelNextTick: Nl,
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
    l.utils && (ge.utils = $t($t({}, ge.utils), l.utils)), Da.mount(l);
  });
};
ge.create = function(e, a) {
  return new ge(e, a);
};
ge.version = Hs;
var je = [], ma, Ml, Fl = !1, Vl, xl, tl, pa;
function mr() {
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
      this.sortable.nativeDraggable ? Se(document, "dragover", this._handleAutoScroll) : (Se(document, "pointermove", this._handleFallbackAutoScroll), Se(document, "touchmove", this._handleFallbackAutoScroll), Se(document, "mousemove", this._handleFallbackAutoScroll)), xo(), Ga(), Xs();
    },
    nulling: function() {
      tl = Ml = ma = Fl = pa = Vl = xl = null, je.length = 0;
    },
    _handleFallbackAutoScroll: function(t) {
      this._handleAutoScroll(t, !0);
    },
    _handleAutoScroll: function(t, l) {
      var o = this, d = (t.touches ? t.touches[0] : t).clientX, v = (t.touches ? t.touches[0] : t).clientY, m = document.elementFromPoint(d, v);
      if (tl = t, l || this.options.forceAutoScrollFallback || Ia || Dt || ba) {
        Cl(t, this.options, m, l);
        var g = Rt(m, !0);
        Fl && (!pa || d !== Vl || v !== xl) && (pa && xo(), pa = setInterval(function() {
          var i = Rt(document.elementFromPoint(d, v), !0);
          i !== g && (g = i, Ga()), Cl(t, o.options, i, l);
        }, 10), Vl = d, xl = v);
      } else {
        if (!this.options.bubbleScroll || Rt(m, !0) === wt()) {
          Ga();
          return;
        }
        Cl(t, this.options, Rt(m, !1), !1);
      }
    }
  }, It(e, {
    pluginName: "scroll",
    initializeByDefault: !0
  });
}
function Ga() {
  je.forEach(function(e) {
    clearInterval(e.pid);
  }), je = [];
}
function xo() {
  clearInterval(pa);
}
var Cl = Xo(function(e, a, t, l) {
  if (a.scroll) {
    var o = (e.touches ? e.touches[0] : e).clientX, d = (e.touches ? e.touches[0] : e).clientY, v = a.scrollSensitivity, m = a.scrollSpeed, g = wt(), i = !1, c;
    Ml !== t && (Ml = t, Ga(), ma = a.scroll, c = a.scrollFn, ma === !0 && (ma = Rt(t, !0)));
    var u = 0, I = ma;
    do {
      var h = I, y = We(h), p = y.top, k = y.bottom, S = y.left, w = y.right, O = y.width, R = y.height, q = void 0, le = void 0, X = h.scrollWidth, ie = h.scrollHeight, re = pe(h), de = h.scrollLeft, ce = h.scrollTop;
      h === g ? (q = O < X && (re.overflowX === "auto" || re.overflowX === "scroll" || re.overflowX === "visible"), le = R < ie && (re.overflowY === "auto" || re.overflowY === "scroll" || re.overflowY === "visible")) : (q = O < X && (re.overflowX === "auto" || re.overflowX === "scroll"), le = R < ie && (re.overflowY === "auto" || re.overflowY === "scroll"));
      var te = q && (Math.abs(w - o) <= v && de + O < X) - (Math.abs(S - o) <= v && !!de), M = le && (Math.abs(k - d) <= v && ce + R < ie) - (Math.abs(p - d) <= v && !!ce);
      if (!je[u])
        for (var Q = 0; Q <= u; Q++)
          je[Q] || (je[Q] = {});
      (je[u].vx != te || je[u].vy != M || je[u].el !== h) && (je[u].el = h, je[u].vx = te, je[u].vy = M, clearInterval(je[u].pid), (te != 0 || M != 0) && (i = !0, je[u].pid = setInterval(function() {
        l && this.layer === 0 && ge.active._onTouchMove(tl);
        var B = je[this.layer].vy ? je[this.layer].vy * m : 0, ee = je[this.layer].vx ? je[this.layer].vx * m : 0;
        typeof c == "function" && c.call(ge.dragged.parentNode[at], ee, B, e, tl, je[this.layer].el) !== "continue" || Zo(je[this.layer].el, ee, B);
      }.bind({
        layer: u
      }), 24))), u++;
    } while (a.bubbleScroll && I !== g && (I = Rt(I, !1)));
    Fl = i;
  }
}, 30), ii = function(a) {
  var t = a.originalEvent, l = a.putSortable, o = a.dragEl, d = a.activeSortable, v = a.dispatchSortableEvent, m = a.hideGhostForTarget, g = a.unhideGhostForTarget;
  if (t) {
    var i = l || d;
    m();
    var c = t.changedTouches && t.changedTouches.length ? t.changedTouches[0] : t, u = document.elementFromPoint(c.clientX, c.clientY);
    g(), i && !i.el.contains(u) && (v("spill"), this.onSpill({
      dragEl: o,
      putSortable: l
    }));
  }
};
function to() {
}
to.prototype = {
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
It(to, {
  pluginName: "revertOnSpill"
});
function ao() {
}
ao.prototype = {
  onSpill: function(a) {
    var t = a.dragEl, l = a.putSortable, o = l || this.sortable;
    o.captureAnimationState(), t.parentNode && t.parentNode.removeChild(t), o.animateAll();
  },
  drop: ii
};
It(ao, {
  pluginName: "removeOnSpill"
});
ge.mount(new mr());
ge.mount(ao, to);
function pr(e, a) {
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
  return Vt(() => {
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
        onEnd(d) {
          const v = d.oldDraggableIndex, m = d.newDraggableIndex;
          pr(d, ".work-reorder-entry"), v !== void 0 && m !== void 0 && v !== m && e(v, m);
        }
      }));
    },
    unmounted: t
  };
}
const gr = { class: "work-stack work-tight work-option-builder" }, hr = { class: "work-stack work-tight" }, br = { class: "work-stack work-tight work-small" }, yr = { class: "work-stack work-tight work-small" }, kr = { class: "work-stack work-tight" }, wr = { class: "work-stack work-tight work-small" }, $r = { class: "work-row" }, Vr = { class: "work-stack work-tight work-small" }, xr = { class: "work-row" }, Cr = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, Sr = { class: "work-add-option" }, Tr = {
  key: 0,
  class: "work-muted work-small"
}, Ir = /* @__PURE__ */ he({
  __name: "OptionsEditor",
  props: {
    field: {}
  },
  emits: ["validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = "options:" + bt(), d = F(() => t.field.options ?? []), v = F(() => d.value.every((u, I) => !!u.id && d.value.findIndex((h) => h.id === u.id) === I));
    ke(v, (u) => l("validity", u, o), { immediate: !0 }), Vt(() => l("validity", !0, o));
    function m(u, I) {
      Fo(d.value, u, I - u), d.value.forEach((h, y) => h.order = y);
    }
    const g = ni(m), i = ["primary", "success", "info", "warn", "danger", "secondary"];
    function c() {
      let u = d.value.length + 1;
      for (; d.value.some((I) => I.id === `option_${u}`); ) u++;
      (t.field.options ??= []).push({ id: `option_${u}`, label: "New option", order: d.value.length });
    }
    return (u, I) => (n(), f("section", gr, [
      I[4] || (I[4] = s("header", { class: "work-row" }, [
        s("h4", null, "Options"),
        s("span", { class: "work-muted work-small" }, "Renaming a choice keeps it selected on existing items."),
        s("span", { class: "work-spacer" })
      ], -1)),
      mt((n(), f("div", hr, [
        (n(!0), f(Y, null, se(d.value, (h, y) => (n(), f("div", {
          key: y,
          class: "work-option-row work-reorder-entry"
        }, [
          b(r(Z), {
            type: "button",
            class: "work-icon-button work-reorder-handle",
            "aria-label": "Drag option; arrow keys reorder",
            onKeydown: [
              qe(Ne((p) => m(y, y - 1), ["prevent"]), ["up"]),
              qe(Ne((p) => m(y, y + 1), ["prevent"]), ["down"])
            ],
            severity: "secondary",
            text: "",
            size: "small"
          }, {
            default: j(() => [
              b(r(ue), {
                icon: "tabler:grip-vertical",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["onKeydown"]),
          s("label", br, [
            I[0] || (I[0] = G("Label", -1)),
            b(r(Te), {
              modelValue: h.label,
              "onUpdate:modelValue": (p) => h.label = p,
              "aria-label": "Option label"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          b(Fe, {
            class: "work-disclosure",
            label: "Advanced"
          }, {
            default: j(() => [
              s("label", yr, [
                I[1] || (I[1] = G("Integration identifier", -1)),
                b(r(Te), {
                  modelValue: h.id,
                  "onUpdate:modelValue": (p) => h.id = p,
                  class: "work-option-code",
                  required: "",
                  "aria-label": "Option ID"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ])
            ]),
            _: 2
          }, 1024),
          s("div", kr, [
            s("label", wr, [
              I[2] || (I[2] = G("Color", -1)),
              s("span", $r, [
                s("span", {
                  class: ut(["work-color-swatch", "work-swatch-" + (h.color || "secondary")]),
                  "aria-hidden": "true"
                }, null, 2),
                b(r(fe), {
                  modelValue: h.color,
                  "onUpdate:modelValue": (p) => h.color = p,
                  "aria-label": "Option color",
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  optionDisabled: "disabled",
                  options: [{ label: "Default", value: void 0, disabled: !1 }, ...(i ?? []).map((p) => ({ label: p, value: p, disabled: !1 }))]
                }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
              ])
            ]),
            s("label", Vr, [
              I[3] || (I[3] = G("Category", -1)),
              b(r(fe), {
                "model-value": h.category,
                "aria-label": "Option category",
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                showClear: "",
                options: ["triage", "backlog", ...r(Mo)].map((p) => ({ label: r(Mt)(p), value: p })),
                "onUpdate:modelValue": (p) => h.category = p || void 0
              }, null, 8, ["model-value", "options", "onUpdate:modelValue"])
            ])
          ]),
          s("div", xr, [
            b(r(Z), {
              "aria-label": "Option earlier",
              severity: "secondary",
              size: "small",
              disabled: y === 0,
              onClick: (p) => m(y, y - 1),
              text: ""
            }, {
              default: j(() => [
                b(r(ue), {
                  icon: "tabler:arrow-up",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled", "onClick"]),
            b(r(Z), {
              "aria-label": "Option later",
              severity: "secondary",
              size: "small",
              disabled: y === d.value.length - 1,
              onClick: (p) => m(y, y + 1),
              text: ""
            }, {
              default: j(() => [
                b(r(ue), {
                  icon: "tabler:arrow-down",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled", "onClick"]),
            b(r(Z), {
              label: "Remove",
              "aria-label": "Remove option",
              severity: "secondary",
              text: "",
              size: "small",
              onClick: (p) => d.value.splice(y, 1)
            }, {
              icon: j(() => [
                b(r(ue), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["onClick"])
          ])
        ]))), 128)),
        v.value ? U("", !0) : (n(), f("p", Cr, "Each choice needs a unique integration identifier.")),
        s("div", Sr, [
          b(r(Z), {
            label: "Add option",
            severity: "secondary",
            size: "small",
            onClick: c,
            outlined: ""
          }, {
            icon: j(() => [
              b(r(ue), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ])
      ])), [
        [r(g)]
      ]),
      d.value.length ? U("", !0) : (n(), f("p", Tr, "Add the choices people can select for this field."))
    ]));
  }
}), Dr = {
  class: "work-stack",
  "aria-label": "Fields editor"
}, Ur = { class: "work-form-actions work-wrap" }, Ar = { class: "work-stack work-tight" }, Er = {
  key: 0,
  class: "work-settings-card work-muted"
}, Or = ["aria-label", "onKeydown"], Rr = { class: "work-muted work-small" }, Pr = {
  key: 0,
  class: "work-error work-small",
  role: "alert"
}, Nr = { class: "work-settings-grid work-field-properties" }, Mr = { class: "work-stack work-tight" }, Fr = { class: "work-stack work-tight" }, Lr = { class: "work-stack work-tight" }, Br = {
  key: 1,
  class: "work-stack work-tight"
}, zr = ["schema", "config", "onConfigChanged", "onValidityChanged", "onVnodeBeforeUnmount"], jr = {
  key: 1,
  role: "alert",
  class: "kx-err"
}, qr = {
  key: 2,
  role: "status",
  class: "work-muted work-small"
}, Wr = {
  key: 4,
  class: "work-stack work-tight"
}, Gr = {
  key: 5,
  class: "work-stack work-tight"
}, Kr = { class: "work-stack work-tight" }, Hr = { class: "work-stack work-tight" }, Jr = { class: "work-stack work-tight" }, Yr = { class: "work-stack work-tight" }, Xr = { class: "work-stack" }, Zr = { class: "work-stack work-tight" }, Qr = { class: "work-stack work-tight" }, _r = { class: "work-stack work-tight work-field-history" }, ed = { class: "work-settings-list" }, td = { class: "work-settings-row" }, ad = { class: "work-settings-row" }, ld = { class: "work-stack" }, od = { class: "work-stack" }, id = /* @__PURE__ */ he({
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
    const t = e, l = a, o = F(() => t.draft.fields ?? []), d = z("text"), v = z([]), m = F(() => (t.draft.item_types ?? []).map((V) => ({ value: V.id, label: V.title || Ee(V.id) }))), g = F(() => t.draft.item_types?.find((V) => V.id === t.itemType)), i = F(() => (t.compiled?.fields ?? []).filter((V) => V.plugin)), c = F(() => new Set(i.value.map((V) => V.code))), u = F(() => o.value.map((V, N) => ({ field: V, index: N })).filter(({ field: V }) => !c.value.has(V.code) && (!g.value || g.value.fields.includes(V.code)))), I = F(() => {
      const V = t.compiled?.item_types?.find((N) => N.id === g.value?.id);
      return i.value.filter((N) => !V || V.fields.includes(N.code));
    }), h = z(""), y = z({}), p = ni((V, N) => {
      const x = u.value[V]?.index, P = u.value[N]?.index;
      x !== void 0 && P !== void 0 && Ve(x, P - x);
    });
    function k(V) {
      return (t.draft.item_types ?? []).filter((N) => N.fields.includes(V)).map((N) => N.title || Ee(N.id));
    }
    async function S(V) {
      if (!h.value) {
        h.value = V.code;
        try {
          const N = await t.guardRemoval?.("fields", V.code);
          y.value[V.code] = N ?? "", N || Ta(t.draft, "fields", V.code);
        } finally {
          h.value = "";
        }
      }
    }
    const w = Object.entries({ text: "Text", int: "Whole number", dec: "Decimal number", quantity: "Measurement", bool: "Yes or no", time: "Date or time", ref: "Reference", record: "Structured data", option: "Choice", principal: "Person or group", item: "Work item", rank: "Order", rich_text: "Formatted text", formula: "Formula", rollup: "Related item calculation", counter: "Counter" }).map(([V, N]) => ({ value: V, label: N })), O = [{ label: "None", value: "none" }, { label: "Exact matches", value: "key" }, { label: "Numeric ranges", value: "number" }], R = ["int", "dec", "quantity"], q = F(() => new Map(t.installedTypes?.filter((V) => !w.some((N) => N.value === V.id)).map((V) => [V.id, V]))), le = F(() => [...w, ...Array.from(q.value.values(), (V) => ({ value: V.id, label: V.title }))]), X = {}, ie = zo("wc-schema-form");
    ke(() => o.value.some((V) => ce(V)), (V) => {
      V && ie.load();
    }, { immediate: !0 });
    function re(V) {
      return V.type && V.type !== "value" ? V.type : V.form ?? "text";
    }
    function de(V) {
      return V.type ? q.value.get(V.type) : void 0;
    }
    function ce(V) {
      const N = de(V)?.config_schema;
      return N && Jl(N).length ? N : void 0;
    }
    function te(V) {
      const N = de(V);
      return !!N?.config_schema || ["dec", "quantity", "ref", "time", "record"].includes(N?.form ?? V.form ?? "") || !!V.config;
    }
    function M(V) {
      const N = de(V), x = N?.form ?? V.form ?? "text";
      return O.filter(({ value: P }) => P === "none" || (!N?.indexes || N.indexes.includes(P)) && x !== "record" && (P !== "number" || R.includes(x) || V.type === "option"));
    }
    function Q(V) {
      V.index && !M(V).some((N) => N.value === V.index) && delete V.index;
    }
    function B(V, N) {
      const x = q.value.get(N);
      if (x) {
        if (x.id === V.type) return;
        V.type = x.id, V.form = x.form, delete V.options, delete V.config, Q(V);
        return;
      }
      de(V) && delete V.config;
      const P = { option: "text", principal: "ref", item: "ref", rank: "text", rich_text: "text", formula: "int", rollup: "int", counter: "int" };
      P[N] ? (V.type = N, V.form = P[N]) : (delete V.type, V.form = N), N !== "option" ? delete V.options : V.options ??= [], N === "rich_text" && (V.config = { format: "json" }), Q(V);
    }
    function ee(V, N) {
      V.form = N, Q(V);
    }
    function be(V, N) {
      const x = { ...V.config };
      N ? x.item_type = N : delete x.item_type, V.config = Object.keys(x).length ? x : void 0;
    }
    function Ve(V, N) {
      Fo(o.value, V, N);
      for (const x of t.draft.item_types ?? []) {
        const P = new Set(x.fields), E = o.value.filter((T) => !c.value.has(T.code) && P.has(T.code)).map((T) => T.code);
        x.fields = [...E, ...x.fields.filter((T) => !E.includes(T))];
      }
    }
    function De(V, N, x) {
      const P = o.value.find((T) => T.code === V.code), E = { ...P?.access, [N]: x };
      !E.read && !E.write ? t.draft.fields = o.value.filter((T) => T.code !== V.code) : P ? P.access = E : (t.draft.fields ??= []).push({ id: V.id, code: V.code, access: E });
    }
    function Ue(V, N) {
      try {
        Ni(t.draft, V, N.value), delete y.value[V.code];
      } catch (x) {
        y.value[V.code] = x.message, N.value = V.code;
      }
    }
    function Ce() {
      d.value = "text", v.value = g.value ? [g.value.id] : [];
    }
    function $e(V) {
      const N = V.normalize("NFKD").replace(/\p{Mark}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""), x = (/^[a-z]/.test(N) ? N : `field_${N || "new"}`).slice(0, 40);
      let P = x, E = 2;
      for (; c.value.has(P) || o.value.some(($) => $.code === P); ) {
        const $ = "_" + E++;
        P = x.slice(0, 40 - $.length) + $;
      }
      const T = { code: P, title: V, form: "text", cardinality: "one" };
      B(T, d.value), (t.draft.fields ??= []).push(T);
      for (const $ of t.draft.item_types ?? []) v.value.includes($.id) && $.fields.push(P);
      g.value && !v.value.includes(g.value.id) && l("update:itemType", ""), C.value = P, l("created");
    }
    const C = z("");
    return (V, N) => (n(), f("section", Dr, [
      s("div", Ur, [
        b(r(fe), {
          "model-value": g.value?.id ?? "",
          "aria-label": "Filter fields by item type",
          placeholder: "All item types",
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          options: [{ value: "", label: "All item types" }, ...m.value],
          "onUpdate:modelValue": N[0] || (N[0] = (x) => l("update:itemType", x))
        }, null, 8, ["model-value", "options"]),
        b(Ca, {
          action: "Add field",
          label: "Field name",
          maxlength: 255,
          regular: "",
          "open-on-entry": e.createForItemType,
          onOpen: Ce,
          onAdd: $e,
          onCancel: N[3] || (N[3] = (x) => l("cancel-creation"))
        }, {
          default: j(() => [
            s("label", Ar, [
              N[6] || (N[6] = G("Kind", -1)),
              b(r(fe), {
                modelValue: d.value,
                "onUpdate:modelValue": N[1] || (N[1] = (x) => d.value = x),
                "aria-label": "New field kind",
                appendTo: "self",
                options: le.value,
                optionLabel: "label",
                optionValue: "value"
              }, null, 8, ["modelValue", "options"])
            ]),
            m.value.length ? (n(), K(ht, {
              key: 0,
              label: "Show on item types",
              options: m.value,
              modelValue: v.value,
              "onUpdate:modelValue": N[2] || (N[2] = (x) => v.value = x)
            }, null, 8, ["options", "modelValue"])) : U("", !0)
          ]),
          _: 1
        }, 8, ["open-on-entry"])
      ]),
      !u.value.length && !I.value.length ? (n(), f("p", Er, "No fields here yet. Add a field to capture information.")) : U("", !0),
      mt((n(), K(Xa, {
        columns: "fields",
        count: u.value.length
      }, {
        default: j(() => [
          (n(!0), f(Y, null, se(u.value, ({ field: x, index: P }) => (n(), K(Ya, {
            "route-section": "fields",
            "route-id": x.code,
            title: r(Je)(x),
            "initial-open": C.value === x.code,
            kind: de(x)?.title || r(w).find((E) => E.value === re(x))?.label || r(Ee)(re(x)),
            key: x.id ?? P,
            class: "work-field-row work-reorder-entry work-stack"
          }, {
            handle: j(() => [
              s("button", {
                type: "button",
                class: "kx-iconbtn kx-focus-outline work-reorder-handle",
                "aria-label": "Drag " + r(Je)(x) + " or use the arrow keys to reorder",
                onKeydown: [
                  qe(Ne((E) => Ve(P, -1), ["prevent"]), ["up"]),
                  qe(Ne((E) => Ve(P, 1), ["prevent"]), ["down"])
                ]
              }, [
                b(r(ue), {
                  icon: "tabler:grip-vertical",
                  "aria-hidden": "true"
                })
              ], 40, Or)
            ]),
            flags: j(() => [
              x.track ? (n(), K(r(Ze), {
                key: 0,
                class: "kx-tag-sm",
                severity: "secondary",
                value: "Tracked"
              })) : U("", !0),
              x.intervals ? (n(), K(r(Ze), {
                key: 1,
                class: "kx-tag-sm",
                severity: "secondary",
                value: "Intervals"
              })) : U("", !0)
            ]),
            usage: j(() => [
              s("span", Rr, A(k(x.code).length ? k(x.code).join(", ") : "Unused"), 1)
            ]),
            actions: j(() => [
              b(r(Z), {
                "aria-label": "Move " + r(Je)(x) + " earlier",
                severity: "secondary",
                disabled: P === 0,
                onClick: (E) => Ve(P, -1),
                text: "",
                size: "small"
              }, {
                default: j(() => [
                  b(r(ue), {
                    icon: "tabler:arrow-up",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"]),
              b(r(Z), {
                "aria-label": "Move " + r(Je)(x) + " later",
                severity: "secondary",
                disabled: P === o.value.length - 1,
                onClick: (E) => Ve(P, 1),
                text: "",
                size: "small"
              }, {
                default: j(() => [
                  b(r(ue), {
                    icon: "tabler:arrow-down",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "disabled", "onClick"])
            ]),
            default: j(() => [
              y.value[x.code] ? (n(), f("p", Pr, A(y.value[x.code]), 1)) : U("", !0),
              (n(!0), f(Y, null, se(e.issues?.filter((E) => E.code === x.code) ?? [], (E) => (n(), f("p", {
                key: E.what,
                class: "work-error work-small",
                role: "alert"
              }, A(r(ll)(E)), 1))), 128)),
              s("div", Nr, [
                s("label", Mr, [
                  N[7] || (N[7] = G("Title", -1)),
                  b(r(Te), {
                    modelValue: x.title,
                    "onUpdate:modelValue": (E) => x.title = E,
                    "aria-label": "Field title",
                    maxlength: "255",
                    placeholder: r(Je)(x)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                s("label", Fr, [
                  N[8] || (N[8] = G("Kind", -1)),
                  b(r(fe), {
                    "aria-label": "Kind",
                    "model-value": re(x),
                    "onUpdate:modelValue": (E) => B(x, E),
                    appendTo: "self",
                    options: le.value,
                    optionLabel: "label",
                    optionValue: "value"
                  }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
                ]),
                s("label", Lr, [
                  N[9] || (N[9] = G("Values allowed", -1)),
                  b(r(fe), {
                    "aria-label": "Values allowed",
                    "model-value": x.cardinality ?? "one",
                    "onUpdate:modelValue": (E) => x.cardinality = E,
                    appendTo: "self",
                    options: [{ label: "One value", value: "one" }, { label: "Multiple unique values", value: "set" }, { label: "Ordered values", value: "list" }],
                    optionLabel: "label",
                    optionValue: "value"
                  }, null, 8, ["model-value", "onUpdate:modelValue"])
                ])
              ]),
              x.type === "item" ? (n(), f("label", Br, [
                N[10] || (N[10] = G("Which items can be referenced? ", -1)),
                b(r(fe), {
                  "model-value": x.config?.item_type ?? "",
                  "aria-label": "Reference target",
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  options: [{ value: "", label: "Any item type" }, ...m.value],
                  "onUpdate:modelValue": (E) => be(x, E)
                }, null, 8, ["model-value", "options", "onUpdate:modelValue"]),
                N[11] || (N[11] = s("span", { class: "work-muted work-small" }, "A reference stores the selected item as a value. To show a named relationship on both items, use Links.", -1))
              ])) : U("", !0),
              ce(x) ? (n(), f(Y, { key: 2 }, [
                r(ie).state.value === "ready" ? (n(), f("wc-schema-form", {
                  key: x.type,
                  class: "work-config-widget",
                  schema: JSON.stringify(ce(x)),
                  config: JSON.stringify(x.config ?? X),
                  onConfigChanged: (E) => x.config = r(Ha)(E),
                  onValidityChanged: (E) => l("validity", "config-" + P, r(Ha)(E).valid),
                  onVnodeBeforeUnmount: (E) => l("validity", "config-" + P, !0)
                }, null, 40, zr)) : r(ie).state.value === "failed" ? (n(), f("p", jr, [
                  N[12] || (N[12] = G("The configuration form is unavailable. ", -1)),
                  b(r(Z), {
                    label: "Reload configuration form",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: N[4] || (N[4] = (E) => r(ie).load())
                  })
                ])) : (n(), f("p", qr, "The configuration form is loading."))
              ], 64)) : U("", !0),
              x.type === "option" ? (n(), K(Ir, {
                key: 3,
                field: x,
                onValidity: N[5] || (N[5] = (E, T) => l("validity", T, E))
              }, null, 8, ["field"])) : U("", !0),
              x.type === "formula" || x.type === "rollup" ? (n(), f("label", Wr, [
                N[13] || (N[13] = G("Result type", -1)),
                b(r(fe), {
                  "model-value": x.form,
                  "onUpdate:modelValue": (E) => ee(x, E),
                  "aria-label": "Result type",
                  options: r(w).slice(0, 8),
                  optionLabel: "label",
                  optionValue: "value",
                  appendTo: "self"
                }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
              ])) : U("", !0),
              x.type === "formula" ? (n(), f("label", Gr, [
                N[14] || (N[14] = G("Expression", -1)),
                b(r(Te), {
                  modelValue: x.expression,
                  "onUpdate:modelValue": (E) => x.expression = E,
                  "aria-label": "Expression"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ])) : U("", !0),
              x.type === "rollup" ? (n(), f(Y, { key: 6 }, [
                s("label", Kr, [
                  N[15] || (N[15] = G("Of", -1)),
                  b(r(Te), {
                    modelValue: x.of,
                    "onUpdate:modelValue": (E) => x.of = E,
                    "aria-label": "Related items"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                s("label", Hr, [
                  N[16] || (N[16] = G("Function", -1)),
                  b(r(Te), {
                    modelValue: x.fn,
                    "onUpdate:modelValue": (E) => x.fn = E,
                    "aria-label": "Calculation"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                s("label", Jr, [
                  N[17] || (N[17] = G("Field", -1)),
                  b(r(Te), {
                    modelValue: x.field,
                    "onUpdate:modelValue": (E) => x.field = E,
                    "aria-label": "Calculated field"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                s("label", Yr, [
                  N[18] || (N[18] = G("Order by", -1)),
                  b(r(fe), {
                    "model-value": x.by,
                    "aria-label": "Rollup order",
                    options: ["rank", "time"],
                    showClear: "",
                    appendTo: "self",
                    "onUpdate:modelValue": (E) => x.by = E || void 0
                  }, null, 8, ["model-value", "onUpdate:modelValue"])
                ]),
                b(Zl, {
                  modelValue: x.where,
                  "onUpdate:modelValue": (E) => x.where = E,
                  draft: e.draft,
                  "board-id": e.boardId,
                  label: "Include related items when",
                  onValidity: (E) => l("validity", "rollup-" + P, E)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "draft", "board-id", "onValidity"])
              ], 64)) : U("", !0),
              b(Fe, {
                class: "work-disclosure",
                label: "Advanced field settings"
              }, {
                default: j(() => [
                  s("div", Xr, [
                    s("label", Zr, [
                      N[19] || (N[19] = G("Field identifier for integrations", -1)),
                      b(r(Te), {
                        value: x.code,
                        "aria-label": "Field code",
                        required: "",
                        pattern: "[a-z][a-z0-9_]*",
                        onInput: (E) => Ue(x, E.target)
                      }, null, 8, ["value", "onInput"])
                    ]),
                    s("label", Qr, [
                      N[20] || (N[20] = G("Allow filters to use", -1)),
                      b(r(fe), {
                        "aria-label": "Allow filters to use",
                        "model-value": x.index ?? "none",
                        "onUpdate:modelValue": (E) => x.index = E,
                        appendTo: "self",
                        options: M(x),
                        optionLabel: "label",
                        optionValue: "value"
                      }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
                    ]),
                    s("section", _r, [
                      N[23] || (N[23] = s("h4", { class: "work-group-title" }, "History", -1)),
                      s("div", ed, [
                        s("div", td, [
                          N[21] || (N[21] = s("div", { class: "work-row-main" }, [
                            s("strong", null, "Track changes"),
                            s("p", { class: "work-muted work-small" }, "Record each value change in the item history.")
                          ], -1)),
                          b(r(lt), {
                            modelValue: x.track,
                            "onUpdate:modelValue": (E) => x.track = E,
                            "aria-label": "Track changes"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ]),
                        s("div", ad, [
                          N[22] || (N[22] = s("div", { class: "work-row-main" }, [
                            s("strong", null, "Track intervals"),
                            s("p", { class: "work-muted work-small" }, "Measure how long each value stays in effect.")
                          ], -1)),
                          b(r(lt), {
                            modelValue: x.intervals,
                            "onUpdate:modelValue": (E) => x.intervals = E,
                            "aria-label": "Track intervals"
                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                        ])
                      ])
                    ]),
                    !ce(x) && te(x) ? (n(), K(Ft, {
                      key: 0,
                      label: "Field configuration",
                      "model-value": x.config,
                      shape: "object",
                      "onUpdate:modelValue": (E) => x.config = E,
                      onValidity: (E) => l("validity", "config-" + P, E)
                    }, null, 8, ["model-value", "onUpdate:modelValue", "onValidity"])) : U("", !0),
                    s("section", ld, [
                      N[24] || (N[24] = s("h4", { class: "work-group-title" }, "Access", -1)),
                      (n(), f(Y, null, se(["read", "write"], (E) => b(Ol, {
                        "board-id": e.boardId,
                        key: E,
                        label: E === "read" ? "Who can read" : "Who can edit",
                        "model-value": x.access?.[E],
                        "onUpdate:modelValue": (T) => x.access = { ...x.access, [E]: T },
                        onValidity: (T) => l("validity", "access-" + P + E, T)
                      }, null, 8, ["board-id", "label", "model-value", "onUpdate:modelValue", "onValidity"])), 64))
                    ]),
                    b(r(Z), {
                      label: "Remove field",
                      severity: "danger",
                      text: "",
                      disabled: !!h.value,
                      onClick: (E) => S(x)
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
        [r(p)]
      ]),
      I.value.length ? (n(), K(Xa, {
        key: 1,
        columns: "fields",
        count: I.value.length
      }, {
        default: j(() => [
          (n(!0), f(Y, null, se(I.value, (x) => (n(), K(Ya, {
            key: x.code,
            "route-section": "fields",
            "route-id": x.code,
            title: r(Je)(x),
            kind: "Plugin field"
          }, {
            default: j(() => [
              s("section", od, [
                N[25] || (N[25] = s("h4", { class: "work-group-title" }, "Board access", -1)),
                (n(), f(Y, null, se(["read", "write"], (P) => b(Ol, {
                  key: P,
                  "board-id": e.boardId,
                  label: P === "read" ? "Who can read" : "Who can edit",
                  "model-value": o.value.find((E) => E.code === x.code)?.access?.[P],
                  "onUpdate:modelValue": (E) => De(x, P, E),
                  onValidity: (E) => l("validity", "plugin-access-" + x.code + P, E)
                }, null, 8, ["board-id", "label", "model-value", "onUpdate:modelValue", "onValidity"])), 64))
              ])
            ]),
            _: 2
          }, 1032, ["route-id", "title"]))), 128))
        ]),
        _: 1
      }, 8, ["count"])) : U("", !0)
    ]));
  }
}), nd = {
  class: "work-stack",
  "aria-label": "Item types editor"
}, sd = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, rd = { class: "work-definition-meta" }, dd = { class: "work-settings-grid" }, ud = { class: "work-stack work-tight" }, cd = { class: "work-stack work-tight" }, vd = {
  key: 0,
  class: "work-stack work-tight"
}, fd = { key: 1 }, md = { class: "work-stack work-tight" }, pd = { class: "work-stack" }, gd = { class: "work-stack work-tight" }, hd = {
  key: 0,
  class: "work-row work-wrap"
}, bd = { class: "work-stack work-tight" }, yd = {
  key: 1,
  class: "work-stack work-tight work-small"
}, kd = {
  key: 0,
  class: "kx-empty"
}, wd = /* @__PURE__ */ he({
  __name: "TypesEditor",
  props: {
    draft: {},
    guardRemoval: { type: Function },
    issues: {}
  },
  emits: ["create-field", "create-workflow"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => t.draft.item_types ?? []), d = z(""), v = z(""), m = z("");
    function g(k) {
      const S = k.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""), w = /^[a-z]/.test(S) ? S : "type_" + (S || "new");
      let O = w.slice(0, 40), R = 2;
      for (; o.value.some((q) => q.id === O); ) {
        const q = "_" + R++;
        O = w.slice(0, 40 - q.length) + q;
      }
      return O;
    }
    function i(k) {
      const S = g(k);
      (t.draft.item_types ??= []).push({ id: S, title: k, process: t.draft.processes?.[0]?.id ?? "", fields: [] }), d.value = S;
    }
    function c(k, S) {
      const w = k.id;
      k.id = S;
      for (const O of o.value) O.parent_types && (O.parent_types = O.parent_types.map((R) => R === w ? S : R));
    }
    function u(k, S) {
      k.fields = S, k.inherit && (k.inherit = k.inherit.filter((w) => S.includes(w)));
    }
    function I(k) {
      return (k.parent_types ?? []).filter((S) => typeof S == "string");
    }
    function h(k, S, w) {
      k.parent_types = w && S.length ? [...S, !1] : S;
    }
    function y(k) {
      return o.value.filter((S) => S.id !== k.id && S.parent_types?.includes(k.id)).map((S) => S.title || Ee(S.id));
    }
    async function p(k) {
      if (!m.value) {
        if (y(k).length) {
          v.value = `${k.title || Ee(k.id)} is a parent type for ${y(k).join(", ")}. Remove those parent selections first.`;
          return;
        }
        m.value = k.id, v.value = "";
        try {
          const S = await t.guardRemoval?.("item_types", k.id);
          S ? v.value = S : Ta(t.draft, "item_types", k.id);
        } finally {
          m.value = "";
        }
      }
    }
    return (k, S) => (n(), f("section", nd, [
      v.value ? (n(), f("p", sd, A(v.value), 1)) : U("", !0),
      b(Xa, {
        columns: "types",
        count: o.value.length
      }, {
        default: j(() => [
          (n(!0), f(Y, null, se(o.value, (w, O) => (n(), K(Ya, {
            "route-section": "items",
            "route-id": w.id,
            "initial-open": d.value === w.id,
            title: w.title || r(Ee)(w.id),
            "kind-label": "Workflow",
            kind: e.draft.processes?.find((R) => R.id === w.process)?.name || r(Ee)(w.process),
            key: O,
            class: "work-type-card"
          }, {
            usage: j(() => [
              s("span", rd, [
                b(r(Ze), {
                  class: "kx-tag-sm",
                  severity: "secondary"
                }, {
                  default: j(() => [
                    G(A(w.fields.length) + " " + A(w.fields.length === 1 ? "field" : "fields"), 1)
                  ]),
                  _: 2
                }, 1024),
                y(w).length ? (n(), K(r(Ze), {
                  key: 0,
                  class: "kx-tag-sm",
                  severity: "secondary"
                }, {
                  default: j(() => [
                    G("Parent of " + A(y(w).join(", ")), 1)
                  ]),
                  _: 2
                }, 1024)) : U("", !0)
              ])
            ]),
            default: j(() => [
              (n(!0), f(Y, null, se(e.issues?.filter((R) => R.code === "item_type " + w.id) ?? [], (R) => (n(), f("p", {
                key: R.what,
                class: "work-error work-small",
                role: "alert"
              }, A(r(ll)(R)), 1))), 128)),
              s("div", dd, [
                s("label", ud, [
                  S[0] || (S[0] = G("Title", -1)),
                  b(r(Te), {
                    modelValue: w.title,
                    "onUpdate:modelValue": (R) => w.title = R,
                    placeholder: r(Ee)(w.id)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
                ]),
                s("div", cd, [
                  e.draft.processes?.length ? (n(), f("label", vd, [
                    S[1] || (S[1] = G(" Workflow ", -1)),
                    b(r(fe), {
                      modelValue: w.process,
                      "onUpdate:modelValue": (R) => w.process = R,
                      "aria-label": "Workflow",
                      required: "",
                      appendTo: "self",
                      optionLabel: "label",
                      optionValue: "value",
                      options: e.draft.processes.map((R) => ({ label: R.name || r(Ee)(R.id), value: R.id }))
                    }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
                  ])) : (n(), f("span", fd, "Workflow")),
                  s("div", null, [
                    b(r(Z), {
                      label: "Create a workflow",
                      type: "button",
                      text: "",
                      size: "small",
                      onClick: (R) => l("create-workflow", w, R)
                    }, null, 8, ["onClick"])
                  ])
                ])
              ]),
              s("div", md, [
                b(ht, {
                  label: "Fields",
                  options: (e.draft.fields ?? []).map((R) => ({ value: R.code, label: r(Je)(R) })),
                  "model-value": w.fields,
                  "onUpdate:modelValue": (R) => u(w, R)
                }, null, 8, ["options", "model-value", "onUpdate:modelValue"]),
                s("div", null, [
                  b(r(Z), {
                    label: "Create a field",
                    type: "button",
                    text: "",
                    size: "small",
                    onClick: (R) => l("create-field", w, R)
                  }, null, 8, ["onClick"])
                ])
              ]),
              b(Fe, {
                class: "work-disclosure",
                label: "Advanced item type settings"
              }, {
                default: j(() => [
                  s("div", pd, [
                    s("label", gd, [
                      S[2] || (S[2] = G("Identifier", -1)),
                      b(r(Te), {
                        value: w.id,
                        onChange: (R) => c(w, R.target.value),
                        required: "",
                        pattern: "[a-z][a-z0-9_]*"
                      }, null, 8, ["value", "onChange"])
                    ]),
                    S[6] || (S[6] = G()),
                    b(ht, {
                      label: "Parent types",
                      options: o.value.map((R) => ({ value: R.id, label: R.title || r(Ee)(R.id) })),
                      "model-value": I(w),
                      "onUpdate:modelValue": (R) => h(w, R, !!w.parent_types?.includes(!1))
                    }, null, 8, ["options", "model-value", "onUpdate:modelValue"]),
                    I(w).length ? (n(), f("label", hd, [
                      b(r(lt), {
                        "model-value": !!w.parent_types?.includes(!1),
                        "aria-label": "Allow top-level items",
                        "onUpdate:modelValue": (R) => h(w, I(w), R)
                      }, null, 8, ["model-value", "onUpdate:modelValue"]),
                      S[3] || (S[3] = G("Allow top-level items", -1))
                    ])) : U("", !0),
                    s("div", bd, [
                      b(ht, {
                        label: "Inherit from parent",
                        options: w.fields.map((R) => ({ value: R, label: r(Je)(e.draft.fields?.find((q) => q.code === R) ?? { code: R }) })),
                        modelValue: w.inherit,
                        "onUpdate:modelValue": (R) => w.inherit = R
                      }, null, 8, ["options", "modelValue", "onUpdate:modelValue"]),
                      S[4] || (S[4] = s("p", { class: "work-muted work-small" }, "These fields resolve from the parent when this item has no own value.", -1))
                    ]),
                    I(w).length ? (n(), f("label", yd, [
                      S[5] || (S[5] = G("When the parent moves", -1)),
                      b(r(fe), {
                        modelValue: w.move_children,
                        "onUpdate:modelValue": (R) => w.move_children = R,
                        "aria-label": "When the parent moves",
                        appendTo: "self",
                        optionLabel: "label",
                        optionValue: "value",
                        optionDisabled: "disabled",
                        options: [{ label: "Default", value: void 0, disabled: !1 }, { label: "Move children", value: "move", disabled: !1 }, { label: "Refuse while children exist", value: "refuse", disabled: !1 }]
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])
                    ])) : U("", !0),
                    b(r(Z), {
                      label: "Remove type",
                      severity: "danger",
                      text: "",
                      disabled: !!m.value,
                      onClick: (R) => p(w)
                    }, null, 8, ["disabled", "onClick"])
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, 1032, ["route-id", "initial-open", "title", "kind"]))), 128)),
          o.value.length ? U("", !0) : (n(), f("p", kd, "Add a type for the work people create, such as a delivery task or customer request.")),
          b(Ca, {
            action: "Add item type",
            label: "Item type name",
            onAdd: i
          })
        ]),
        _: 1
      }, 8, ["count"])
    ]));
  }
}), $d = ".work-process-canvas>svg{height:480px;width:100%}.work-process-canvas:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset)}.work-state-card{fill:var(--p-content-background);stroke:var(--p-content-border-color);stroke-width:1.5}.work-graph-node.work-selected .work-state-card{stroke:var(--p-primary-color);stroke-width:2.5;fill:color-mix(in srgb,var(--p-primary-color) 6%,var(--p-content-background))}.work-graph-node:focus-visible .work-state-card{stroke:var(--p-focus-ring-color);stroke-width:var(--p-focus-ring-width)}.work-process-canvas .work-edge-label{font-size:12px;fill:var(--p-text-color)}.work-process-canvas .work-edge-label-bg{fill:var(--p-content-background);stroke:var(--p-content-border-color);stroke-width:1}.work-edge-line{stroke:var(--p-primary-color);stroke-width:1.5}.work-edge-return .work-edge-line{stroke:var(--p-text-muted-color);stroke-dasharray:5 4}.work-graph-arrow{fill:context-stroke}.work-lane-line{fill:none;stroke:var(--p-text-muted-color);stroke-width:1.5;stroke-dasharray:2 4}.work-node-connector{fill:var(--p-content-background);stroke:var(--p-primary-color);stroke-width:1.5}.work-node-connector:hover,.work-node-connector:focus-visible,.work-node-connector[aria-pressed=true]{fill:var(--p-primary-color)}.work-any-transition:focus-visible text,.work-any-transition[aria-pressed=true] text{fill:var(--p-primary-color);text-decoration:underline}.work-process-legend{position:static;flex-wrap:wrap;padding:10px 16px;border-top:1px solid var(--p-content-border-color);background:var(--p-content-background)}@media(max-width:700px){.work-process-canvas>svg{height:420px}}.work-process-more{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:8px 16px;border-top:1px solid var(--p-content-border-color);background:var(--p-content-background);color:var(--p-text-muted-color);font-size:12px}.work-process-canvas .work-graph-edge.work-selected .work-edge-label-bg{fill:var(--p-primary-color);stroke:var(--p-primary-color)}.work-process-canvas .work-graph-edge.work-selected .work-edge-label{fill:var(--p-primary-contrast-color)}", Co = /* @__PURE__ */ new WeakSet();
function Vd(e) {
  const a = e.getRootNode();
  if (a instanceof ShadowRoot && !Co.has(a)) {
    const t = e.ownerDocument.createElement("style");
    t.textContent = $d, a.append(t), Co.add(a);
  }
}
const si = 0.8;
function xd(e, a, t) {
  const l = Math.min(1, a.width / e.width, a.height / e.height);
  if (l >= si) return { zoom: l, pan: { x: (e.width - a.width / l) / 2, y: (e.height - a.height / l) / 2 } };
  const o = e.nodes.find((v) => v.state.id === t) ?? e.nodes[0], d = Math.min(1, a.width / ((o?.width ?? 190) + 64));
  return { zoom: d, pan: o ? { x: e.direction === "TB" ? o.x - a.width / d / 2 : o.x - o.width / 2 - 32, y: e.direction === "TB" ? o.y - o.height / 2 - 32 : o.y - a.height / d / 2 } : { x: 0, y: 0 } };
}
const Cd = ["onKeydown"], Sd = {
  key: 0,
  class: "work-process-instruction",
  role: "status"
}, Td = ["viewBox"], Id = ["id"], Dd = ["d", "marker-end"], Ud = ["aria-label", "aria-pressed", "aria-keyshortcuts", "onKeydown", "onFocus", "onClick"], Ad = ["d"], Ed = ["d", "marker-end"], Od = ["x", "y", "width", "height"], Rd = ["x", "y"], Pd = ["x", "dy"], Nd = ["aria-label", "aria-pressed", "onClick", "onKeydown", "onFocus", "onPointerup"], Md = ["x", "y", "width", "height"], Fd = ["cx", "cy"], Ld = ["x", "y"], Bd = ["x", "dy"], zd = ["x", "y"], jd = ["x", "dy"], qd = {
  key: 0,
  class: "work-limit-text"
}, Wd = ["aria-label", "aria-pressed", "aria-keyshortcuts", "onFocus", "onKeydown", "onClick"], Gd = ["x", "y"], Kd = ["x", "dy"], Hd = ["cx", "cy", "aria-label", "aria-pressed", "onFocus", "onPointerdown", "onClick", "onKeydown"], Jd = ["d"], Yd = {
  key: 1,
  class: "work-process-more",
  role: "status"
}, Xd = { class: "work-process-legend" }, Zd = /* @__PURE__ */ he({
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
    const l = e, o = t, d = bt().replace(/:/g, "_"), v = z(""), m = z(), g = z();
    let i;
    const c = z(900), u = z(!1), I = F(() => c.value < 700 ? 420 : 480), h = F(() => an(l.process, l.draft, {
      width: c.value,
      height: I.value,
      direction: l.fitOnOpen ? "TB" : void 0
    })), y = z(1), p = z({ x: 0, y: 0 }), k = z({ x: 0, y: 0 }), S = F(() => {
      const $ = Math.min(1, c.value / h.value.width);
      return l.fitOnOpen ? Math.max(si, $) : $;
    }), w = F(() => ({
      width: c.value,
      height: u.value ? Math.max(I.value, Math.ceil(h.value.height * S.value)) : I.value
    })), O = F(() => h.value.nodes.filter(($) => $.x - $.width / 2 >= p.value.x && $.x + $.width / 2 <= p.value.x + w.value.width / y.value && $.y - $.height / 2 >= p.value.y && $.y + $.height / 2 <= p.value.y + w.value.height / y.value).length);
    function R() {
      u.value = !1;
      const $ = xd(h.value, w.value, l.process.initial);
      y.value = $.zoom, p.value = $.pan;
    }
    const q = F(() => `${p.value.x} ${p.value.y} ${w.value.width / y.value} ${w.value.height / y.value}`), le = F(() => h.value.nodes.find(($) => $.state.id === v.value));
    function X() {
      u.value = !0, y.value = S.value;
      const $ = w.value.width / y.value, L = h.value.nodes.find((D) => D.state.id === l.process.initial);
      p.value = {
        x: h.value.width > $ && L ? L.x - $ / 2 : (h.value.width - $) / 2,
        y: 0
      };
    }
    function ie($) {
      l.fitOnOpen && (u.value = !1);
      const L = Math.max(0.02, Math.min(3, y.value * $)), D = 1 / y.value - 1 / L;
      p.value = { x: p.value.x + w.value.width * D / 2, y: p.value.y + w.value.height * D / 2 }, y.value = L;
    }
    function re($) {
      const L = w.value.width / y.value, D = w.value.height / y.value;
      ($.x - $.width / 2 < p.value.x || $.x + $.width / 2 > p.value.x + L || $.y - $.height / 2 < p.value.y || $.y + $.height / 2 > p.value.y + D) && (p.value = { x: $.x - L / 2, y: $.y - D / 2 });
    }
    function de() {
      const $ = h.value.nodes.find((L) => L.state === l.selectedState) ?? h.value.edges.find((L) => L.transition === l.selectedTransition);
      if (!$) {
        l.fitOnOpen && u.value && X();
        return;
      }
      re($);
    }
    ke([h, () => l.selectedState, () => l.selectedTransition], de, { flush: "post" });
    function ce() {
      l.fitOnOpen ? X() : R();
    }
    ke(() => l.process.id, () => {
      De(), ce();
    }, { flush: "post" });
    function te($) {
      if ($.target !== m.value) return;
      ($.key === "+" || $.key === "=") && ($.preventDefault(), ie(1.2)), $.key === "-" && ($.preventDefault(), ie(1 / 1.2)), $.key === "0" && ($.preventDefault(), X());
      const L = 60 / y.value;
      $.key.startsWith("Arrow") && ($.preventDefault(), p.value = { x: p.value.x + ($.key === "ArrowRight" ? L : $.key === "ArrowLeft" ? -L : 0), y: p.value.y + ($.key === "ArrowDown" ? L : $.key === "ArrowUp" ? -L : 0) });
    }
    function M($, L) {
      const D = L.currentTarget;
      if (!v.value) o("state", $, D);
      else if (v.value !== $.id) {
        const J = v.value;
        v.value = "", o("connect", J, $.id, D);
      }
    }
    function Q($) {
      v.value = $.state.id, k.value = { x: h.value.direction === "TB" ? $.x : $.x + $.width / 2, y: h.value.direction === "TB" ? $.y + $.height / 2 : $.y };
    }
    function B($, L) {
      if ($.pointerType === "touch" || $.button !== 0) return;
      i = $.pointerId, Q(L);
      const D = $.currentTarget;
      D.hasPointerCapture?.($.pointerId) && D.releasePointerCapture($.pointerId);
    }
    function ee($, L) {
      i === $.pointerId && (i = void 0, !(!v.value || v.value === L.id) && M(L, $));
    }
    function be($, L) {
      if (($.key === "Enter" || $.key === " ") && ($.preventDefault(), M(L, $)), ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes($.key)) {
        $.preventDefault();
        const D = Array.from(g.value?.querySelectorAll(".work-graph-node") ?? []), J = h.value.nodes.findIndex((ve) => ve.state === L), ne = ["ArrowRight", "ArrowDown"].includes($.key) ? 1 : -1;
        D[(J + ne + D.length) % D.length]?.focus();
      }
    }
    function Ve($, L) {
      l.selectedTransition === L && o("removeTransition", $);
    }
    function De() {
      v.value = "", i = void 0, Ce.clear(), $e = 0;
    }
    function Ue() {
      De(), o("clear");
    }
    const Ce = /* @__PURE__ */ new Map();
    let $e = 0;
    function C($) {
      if (!$.target.closest('[role="button"]') && (Ce.set($.pointerId, { x: $.clientX, y: $.clientY }), m.value?.setPointerCapture?.($.pointerId), Ce.size === 2)) {
        const [L, D] = [...Ce.values()];
        $e = Math.hypot(L.x - D.x, L.y - D.y);
      }
    }
    function V($) {
      const L = g.value?.getBoundingClientRect();
      if (!L?.width) return;
      if (i === $.pointerId && v.value) {
        k.value = { x: p.value.x + ($.clientX - L.left) * w.value.width / y.value / L.width, y: p.value.y + ($.clientY - L.top) * w.value.height / y.value / L.height };
        return;
      }
      const D = Ce.get($.pointerId);
      if (D)
        if (Ce.set($.pointerId, { x: $.clientX, y: $.clientY }), Ce.size === 2) {
          const [J, ne] = [...Ce.values()], ve = Math.hypot(J.x - ne.x, J.y - ne.y);
          $e && ie(ve / $e), $e = ve;
        } else p.value = { x: p.value.x - ($.clientX - D.x) * w.value.width / y.value / L.width, y: p.value.y - ($.clientY - D.y) * w.value.height / y.value / L.height };
    }
    function N($) {
      i === $.pointerId && (v.value = "", i = void 0);
    }
    function x($) {
      Ce.delete($.pointerId), $e = 0, N($);
    }
    function P($) {
      $.ctrlKey && ($.preventDefault(), ie(Math.exp(-$.deltaY * 0.01)));
    }
    let E;
    Sa(() => {
      if (m.value && Vd(m.value), typeof ResizeObserver < "u" && g.value) {
        let $ = !0;
        E = new ResizeObserver(() => {
          const L = g.value?.getBoundingClientRect();
          if (!L?.width || !L.height) return;
          const D = w.value.width;
          c.value = L.width, ($ || Math.abs(L.width - D) > 1) && ($ ? ce() : u.value ? X() : R(), $ = !1), de();
        }), E.observe(g.value);
      }
    }), Vt(() => E?.disconnect()), a({ fit: X, focus: () => m.value?.focus(), zoomIn: () => ie(1.2), zoomOut: () => ie(1 / 1.2) });
    function T($) {
      return $.category === "completed" ? "check" : $.category === "canceled" ? "x" : $.id === l.process.initial ? "arrow-bar-to-right" : { gate: "shield-check", automated: "bolt", parallel: "arrows-split" }[$.kind ?? ""] ?? "user";
    }
    return ($, L) => (n(), f("section", {
      ref_key: "canvas",
      ref: m,
      class: ut(["work-process-canvas", { "work-process-scrollable": e.fitOnOpen && u.value }]),
      "aria-label": "Process map",
      tabindex: "0",
      onKeydown: [
        te,
        qe(Ne(Ue, ["stop"]), ["esc"])
      ],
      onPointerdown: C,
      onPointermove: V,
      onPointerup: x,
      onPointerleave: N,
      onPointercancel: De,
      onWheel: P
    }, [
      v.value ? (n(), f("p", Sd, "Choose the next stop. Escape cancels.")) : U("", !0),
      (n(), f("svg", {
        ref_key: "svg",
        ref: g,
        style: Ti({ height: w.value.height + "px" }),
        viewBox: q.value,
        role: "group",
        "aria-label": "States and transitions"
      }, [
        s("defs", null, [
          s("marker", {
            id: r(d) + "-arrow",
            viewBox: "0 0 8 8",
            refX: "7",
            refY: "4",
            markerWidth: "6",
            markerHeight: "6",
            orient: "auto"
          }, [...L[1] || (L[1] = [
            s("path", {
              d: "M0 0 L8 4 L0 8 z",
              class: "work-graph-arrow"
            }, null, -1)
          ])], 8, Id)
        ]),
        (n(!0), f(Y, null, se(h.value.parallels, (D) => (n(), f("path", {
          key: D.key,
          d: D.path,
          class: "work-lane-line",
          "marker-end": `url(#${r(d)}-arrow)`
        }, [
          s("title", null, "Parallel lane from " + A(r(me)(D.state)), 1)
        ], 8, Dd))), 128)),
        (n(!0), f(Y, null, se(h.value.edges, (D) => (n(), f("g", {
          key: D.key,
          class: ut(["work-graph-edge", ["work-edge-" + D.type, { "work-selected": e.selectedTransition === D.transition }]]),
          role: "button",
          tabindex: "0",
          "aria-label": "Edit transition " + r(Ke)(D.transition),
          "aria-pressed": e.selectedTransition === D.transition,
          "aria-keyshortcuts": e.selectedTransition === D.transition ? "Delete Backspace" : void 0,
          onKeydown: [
            qe((J) => Ve(J, D.transition), ["delete"]),
            qe((J) => Ve(J, D.transition), ["backspace"]),
            qe(Ne((J) => o("transition", D.transition, J.currentTarget), ["prevent"]), ["enter"]),
            qe(Ne((J) => o("transition", D.transition, J.currentTarget), ["prevent"]), ["space"])
          ],
          onFocus: (J) => re(D),
          onClick: (J) => o("transition", D.transition, J.currentTarget)
        }, [
          s("path", {
            d: D.path,
            class: "work-edge-hit"
          }, null, 8, Ad),
          s("path", {
            d: D.path,
            class: "work-edge-line",
            "marker-end": `url(#${r(d)}-arrow)`
          }, null, 8, Ed),
          s("rect", {
            x: D.x - D.width / 2,
            y: D.y - D.height / 2,
            width: D.width,
            height: D.height,
            rx: "6",
            class: "work-edge-label-bg"
          }, null, 8, Od),
          s("text", {
            x: D.x,
            y: D.y - (D.lines.length - 1) * 8 + 4,
            class: "work-edge-label",
            "text-anchor": "middle"
          }, [
            (n(!0), f(Y, null, se(D.lines, (J, ne) => (n(), f("tspan", {
              key: ne,
              x: D.x,
              dy: ne ? 16 : 0
            }, A(J), 9, Pd))), 128))
          ], 8, Rd)
        ], 42, Ud))), 128)),
        (n(!0), f(Y, null, se(h.value.nodes, (D) => (n(), f("g", {
          key: D.state.id,
          class: ut(["work-graph-node", ["work-stop-" + D.state.category, { "work-selected": e.selectedState === D.state }]]),
          role: "button",
          tabindex: "0",
          "aria-label": "Edit state " + r(me)(D.state),
          "aria-pressed": e.selectedState === D.state,
          onClick: (J) => M(D.state, J),
          onKeydown: (J) => be(J, D.state),
          onFocus: (J) => re(D),
          onPointerup: (J) => ee(J, D.state)
        }, [
          s("rect", {
            x: D.x - D.width / 2,
            y: D.y - D.height / 2,
            width: D.width,
            height: D.height,
            rx: "10",
            class: "work-state-card"
          }, null, 8, Md),
          s("circle", {
            cx: D.x - D.width / 2 + 22,
            cy: D.y - D.height / 2 + 25,
            r: "10",
            class: "work-stop-ring"
          }, null, 8, Fd),
          b(r(ue), {
            icon: "tabler:" + T(D.state),
            x: D.x - D.width / 2 + 15,
            y: D.y - D.height / 2 + 18,
            width: "14",
            height: "14",
            class: "work-stop-icon",
            "aria-hidden": "true"
          }, null, 8, ["icon", "x", "y"]),
          s("text", {
            x: D.x - D.width / 2 + 42,
            y: D.y - D.height / 2 + 29,
            class: "work-node-name"
          }, [
            (n(!0), f(Y, null, se(D.title, (J, ne) => (n(), f("tspan", {
              key: ne,
              x: D.x - D.width / 2 + 42,
              dy: ne ? 18 : 0
            }, A(J), 9, Bd))), 128))
          ], 8, Ld),
          s("text", {
            x: D.x - D.width / 2 + 16,
            y: D.y - D.height / 2 + 33 + D.title.length * 18,
            class: "work-node-meta"
          }, [
            (n(!0), f(Y, null, se(D.caption, (J, ne) => (n(), f("tspan", {
              key: ne,
              x: D.x - D.width / 2 + 16,
              dy: ne ? 16 : 0
            }, A(J), 9, jd))), 128)),
            e.draft.policy?.wip?.[D.state.id] ? (n(), f("tspan", qd, " · limit " + A(e.draft.policy.wip[D.state.id].limit), 1)) : U("", !0)
          ], 8, zd),
          (n(!0), f(Y, null, se(D.badges, (J, ne) => (n(), f("g", {
            key: J.id,
            class: "work-any-transition",
            role: "button",
            tabindex: "0",
            "aria-label": "Edit transition " + r(Ke)(J),
            "aria-pressed": e.selectedTransition === J,
            "aria-keyshortcuts": e.selectedTransition === J ? "Delete Backspace" : void 0,
            onFocus: (ve) => re(D),
            onKeydown: [
              qe((ve) => Ve(ve, J), ["delete"]),
              qe((ve) => Ve(ve, J), ["backspace"]),
              qe(Ne((ve) => o("transition", J, ve.currentTarget), ["stop", "prevent"]), ["enter"]),
              qe(Ne((ve) => o("transition", J, ve.currentTarget), ["stop", "prevent"]), ["space"])
            ],
            onClick: Ne((ve) => o("transition", J, ve.currentTarget), ["stop"])
          }, [
            s("text", {
              x: D.x - D.width / 2 + 16,
              y: D.y - D.height / 2 + 33 + D.title.length * 18 + D.caption.length * 16 + D.badges.slice(0, ne).reduce((ve, Ae) => ve + r(la)(r(Ke)(Ae) + " works from any state").length * 18, 0),
              class: "work-node-meta"
            }, [
              (n(!0), f(Y, null, se(r(la)(r(Ke)(J) + " works from any state"), (ve, Ae) => (n(), f("tspan", {
                key: Ae,
                x: D.x - D.width / 2 + 16,
                dy: Ae ? 18 : 0
              }, A(ve), 9, Kd))), 128))
            ], 8, Gd)
          ], 40, Wd))), 128)),
          ["completed", "canceled"].includes(D.state.category) ? U("", !0) : (n(), f("circle", {
            key: 0,
            cx: h.value.direction === "TB" ? D.x : D.x + D.width / 2,
            cy: h.value.direction === "TB" ? D.y + D.height / 2 : D.y,
            r: "9",
            class: "work-node-connector",
            role: "button",
            tabindex: "0",
            "aria-label": "Connect from " + r(me)(D.state),
            "aria-pressed": v.value === D.state.id,
            onFocus: (J) => re(D),
            onPointerdown: Ne((J) => B(J, D), ["stop"]),
            onClick: Ne((J) => Q(D), ["stop"]),
            onKeydown: [
              qe(Ne((J) => Q(D), ["stop", "prevent"]), ["enter"]),
              qe(Ne((J) => Q(D), ["stop", "prevent"]), ["space"])
            ]
          }, null, 40, Hd))
        ], 42, Nd))), 128)),
        le.value ? (n(), f("path", {
          key: 0,
          d: `M ${h.value.direction === "TB" ? le.value.x : le.value.x + le.value.width / 2} ${h.value.direction === "TB" ? le.value.y + le.value.height / 2 : le.value.y} L ${k.value.x} ${k.value.y}`,
          class: "work-connect-ghost"
        }, null, 8, Jd)) : U("", !0)
      ], 12, Td)),
      O.value < e.process.states.length ? (n(), f("div", Yd, [
        s("span", null, A(O.value) + " of " + A(e.process.states.length) + " states in view · Pan to see more", 1),
        u.value ? U("", !0) : (n(), K(r(Z), {
          key: 0,
          label: "Fit map",
          size: "small",
          text: "",
          onClick: L[0] || (L[0] = (D) => X())
        }))
      ])) : U("", !0),
      s("div", Xd, [
        s("span", null, A(e.process.states.length) + " states · " + A(Math.round(y.value * 100)) + "%", 1),
        L[2] || (L[2] = s("span", null, [
          s("i"),
          G("Transition")
        ], -1)),
        L[3] || (L[3] = s("span", null, [
          s("i", { class: "work-return-key" }),
          G("Return / loop")
        ], -1)),
        L[4] || (L[4] = s("span", null, "Drag to pan · Ctrl + scroll to zoom · Fit to reset the view", -1))
      ])
    ], 42, Cd));
  }
}), Ll = new Intl.ListFormat("en", { type: "conjunction" }), Qd = new Intl.ListFormat("en", { type: "disjunction" }), _d = {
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
}, eu = { some: "At least one", every: "Every", none: "No" };
function Bl(e, a) {
  const t = a.fields?.find((l) => l.code === e);
  return t ? Je(t) : Ee(e);
}
function zl(e, a, t) {
  return Array.isArray(e) ? Ll.format(e.map((l) => zl(l, a, t))) : a === "category" && typeof e == "string" ? Mt(e) : a === "state" && typeof e == "string" ? t.processes?.flatMap((l) => l.states).find((l) => l.id === e)?.name || Ee(e) : "$actor" in nt(e) ? "the person moving the item" : "$now" in nt(e) ? "the current time" : Kt(e, t.fields?.find((l) => l.code === a));
}
function tu(e) {
  const a = nt(e.where);
  if (!(e.rel !== "blocks" || e.dir !== "inward" || a.field !== "category" || a.op !== "nin" || !Array.isArray(a.value) || a.value.length !== 2 || !a.value.includes("completed") || !a.value.includes("canceled"))) {
    if (e.q === "none") return "Requires all blockers to be resolved.";
    if (e.q === "some") return "Requires an open blocker.";
  }
}
function Ka(e, a) {
  const t = nt(e), l = (d) => d.map((v) => Ka(v, a)), o = a.relation_types?.find((d) => d.id === t.rel);
  if (Array.isArray(t.and) && t.and.length) return `(${Ll.format(l(t.and))})`;
  if (Array.isArray(t.or) && t.or.length) return `(${Qd.format(l(t.or))})`;
  if (t.not) return `this condition is false (${Ka(t.not, a)})`;
  if (typeof t.match == "string" && t.match.trim()) return `the item matches “${t.match}”`;
  if (typeof t.rel == "string" || t.children) {
    const d = t.dir === "inward" && !o?.symmetric ? o?.inward : o?.outward, v = t.children ? "child item" : `item linked as “${d || Ee(String(t.rel))}”`;
    return `${eu[String(t.q)] ?? "At least one"} ${v} matches (${Ka(t.where, a)})`;
  }
  if (t.history) {
    const d = nt(t.history);
    if (typeof d.field != "string") return "a value history condition";
    const v = Bl(d.field, a), m = (i) => zl(i, String(d.field), a), g = Array.isArray(d.during) ? ` during ${Ll.format(d.during.map((i) => String(i)))}` : "";
    if (d.changed === !0) {
      const i = d.from === void 0 ? "" : ` from ${m(d.from)}`, c = d.to === void 0 ? "" : ` to ${m(d.to)}`;
      return `${v} changed${i}${c}${g}`;
    }
    return d.was !== void 0 ? `${v} was ${m(d.was)}${g}` : `a change in the history of ${v}${g}`;
  }
  if (typeof t.field == "string") {
    const d = Bl(t.field, a);
    if (t.op === "is_null") return `${d} is ${t.value === !1 ? "filled" : "empty"}`;
    if (t.op === "is_state") {
      const m = { absent: "has never been filled", cleared: "was cleared", provided: "has a value" }[String(t.value)];
      if (m) return `${d} ${m}`;
    }
    const v = _d[String(t.op)];
    return v && t.value !== void 0 ? `${d} ${v} ${zl(t.value, t.field, a)}` : `a condition on ${d}`;
  }
  return "a custom condition";
}
function au(e, a, t, l = []) {
  const o = [], d = a.states.find((m) => m.id === e.to), v = [.../* @__PURE__ */ new Set([...e.require ?? [], ...d?.require ?? []])];
  v.length && o.push(`Required: ${v.map((m) => Bl(m, t)).join(", ")}`), e.when != null && o.push(tu(nt(e.when)) ?? `Only when ${Ka(e.when, t)}`);
  for (const m of e.guards ?? []) {
    const g = l.find((i) => i.id === m);
    o.push(g ? `Requires the “${g.title}” check to pass` : "Requires an unavailable check to pass");
  }
  return o;
}
const lu = {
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
    const a = e, t = F(() => au(a.transition, a.process, a.draft, a.guards));
    return (l, o) => t.value.length ? (n(), f("div", lu, [
      (n(!0), f(Y, null, se(t.value, (d, v) => (n(), f("p", { key: v }, A(d), 1))), 128))
    ])) : U("", !0);
  }
}), ou = {
  class: "work-process-list work-stack",
  "aria-label": "Process list"
}, iu = { class: "work-table-scroll" }, nu = {
  class: "work-settings-table work-process-table",
  role: "table",
  "aria-label": "States"
}, su = { role: "rowgroup" }, ru = ["aria-selected"], du = { role: "cell" }, uu = {
  key: 0,
  class: "work-muted work-small"
}, cu = { role: "cell" }, vu = { role: "cell" }, fu = {
  role: "cell",
  class: "work-process-list-actions"
}, mu = { class: "work-table-scroll" }, pu = {
  class: "work-settings-table work-process-table",
  role: "table",
  "aria-label": "Transitions"
}, gu = { role: "rowgroup" }, hu = ["aria-selected"], bu = { role: "cell" }, yu = { role: "cell" }, ku = { role: "cell" }, wu = {
  role: "cell",
  class: "work-process-list-actions"
}, $u = /* @__PURE__ */ he({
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
    return (a, t) => (n(), f("section", ou, [
      t[6] || (t[6] = s("h3", null, "States", -1)),
      s("div", iu, [
        s("table", nu, [
          t[2] || (t[2] = s("thead", { role: "rowgroup" }, [
            s("tr", { role: "row" }, [
              s("th", {
                role: "columnheader",
                scope: "col"
              }, "Name"),
              s("th", {
                role: "columnheader",
                scope: "col"
              }, "Phase"),
              s("th", {
                role: "columnheader",
                scope: "col"
              }, "Kind"),
              s("th", {
                role: "columnheader",
                scope: "col"
              }, "Actions")
            ])
          ], -1)),
          s("tbody", su, [
            (n(!0), f(Y, null, se(e.process.states, (l) => (n(), f("tr", {
              key: l.id,
              "aria-selected": e.selectedState === l,
              role: "row"
            }, [
              s("td", du, [
                b(r(Te), {
                  modelValue: l.name,
                  "onUpdate:modelValue": (o) => l.name = o,
                  "aria-label": "Name of " + r(me)(l)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label"]),
                e.counts ? (n(), f("p", uu, A(e.counts[l.id] ?? 0) + " here", 1)) : U("", !0)
              ]),
              s("td", cu, [
                t[0] || (t[0] = s("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "Phase", -1)),
                G(A(r(Mt)(l.category)), 1)
              ]),
              s("td", vu, [
                t[1] || (t[1] = s("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "Kind", -1)),
                b(r(Ze), { severity: "secondary" }, {
                  default: j(() => [
                    G(A(r(Ja)(l.kind)), 1)
                  ]),
                  _: 2
                }, 1024)
              ]),
              s("td", fu, [
                b(r(Z), {
                  size: "small",
                  text: "",
                  severity: "secondary",
                  "aria-label": "Edit state " + r(me)(l),
                  onClick: (o) => a.$emit("state", l, o.currentTarget)
                }, {
                  default: j(() => [
                    b(r(ue), { icon: "tabler:pencil" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]),
                b(r(Z), {
                  size: "small",
                  text: "",
                  severity: "danger",
                  "aria-label": "Remove state " + r(me)(l),
                  onClick: (o) => a.$emit("removeState", l)
                }, {
                  default: j(() => [
                    b(r(ue), { icon: "tabler:trash" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])
              ])
            ], 8, ru))), 128))
          ])
        ])
      ]),
      t[7] || (t[7] = s("h3", null, "Transitions", -1)),
      s("div", mu, [
        s("table", pu, [
          t[5] || (t[5] = s("thead", { role: "rowgroup" }, [
            s("tr", { role: "row" }, [
              s("th", {
                role: "columnheader",
                scope: "col"
              }, "Name"),
              s("th", {
                role: "columnheader",
                scope: "col"
              }, "From"),
              s("th", {
                role: "columnheader",
                scope: "col"
              }, "To"),
              s("th", {
                role: "columnheader",
                scope: "col"
              }, "Actions")
            ])
          ], -1)),
          s("tbody", gu, [
            (n(!0), f(Y, null, se(e.process.transitions ?? [], (l) => (n(), f("tr", {
              key: l.id,
              "aria-selected": e.selectedTransition === l,
              role: "row"
            }, [
              s("td", bu, [
                b(r(Te), {
                  modelValue: l.name,
                  "onUpdate:modelValue": (o) => l.name = o,
                  placeholder: r(Ke)(l),
                  "aria-label": "Name of " + r(Ke)(l)
                }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder", "aria-label"]),
                b(ri, {
                  transition: l,
                  process: e.process,
                  draft: e.draft,
                  guards: e.guards
                }, null, 8, ["transition", "process", "draft", "guards"])
              ]),
              s("td", yu, [
                t[3] || (t[3] = s("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "From", -1)),
                G(" " + A(l.from === "any" ? "Any state" : l.from.map((o) => r(me)(e.process.states.find((d) => d.id === o))).join(", ")), 1)
              ]),
              s("td", ku, [
                t[4] || (t[4] = s("span", {
                  class: "work-process-cell-label",
                  "aria-hidden": "true"
                }, "To", -1)),
                G(A(r(me)(e.process.states.find((o) => o.id === l.to))), 1)
              ]),
              s("td", wu, [
                b(r(Z), {
                  size: "small",
                  text: "",
                  severity: "secondary",
                  "aria-label": "Edit transition " + r(Ke)(l),
                  onClick: (o) => a.$emit("transition", l, o.currentTarget)
                }, {
                  default: j(() => [
                    b(r(ue), { icon: "tabler:pencil" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"]),
                b(r(Z), {
                  size: "small",
                  text: "",
                  severity: "danger",
                  "aria-label": "Remove transition " + r(Ke)(l),
                  onClick: (o) => a.$emit("removeTransition", l)
                }, {
                  default: j(() => [
                    b(r(ue), { icon: "tabler:trash" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])
              ])
            ], 8, hu))), 128))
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
    const a = e, t = F(() => a.draft.policy?.wip?.[a.state]);
    function l(d) {
      if (d === null) {
        a.draft.policy?.wip && delete a.draft.policy.wip[a.state];
        return;
      }
      const v = a.draft.policy ??= {}, m = v.wip ??= {};
      m[a.state] = { ...m[a.state], limit: d };
    }
    function o(d) {
      t.value && (t.value.hard = d);
    }
    return (d, v) => e.hard ? (n(), K(r(lt), {
      key: 0,
      "aria-label": e.label,
      disabled: !t.value,
      "model-value": t.value?.hard ?? !1,
      "onUpdate:modelValue": o
    }, null, 8, ["aria-label", "disabled", "model-value"])) : (n(), K(r(St), {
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
async function Sl(e, a) {
  try {
    const { data: t } = await El.get(e, a ? { params: a } : void 0);
    if (!t?.success) {
      const l = t?.message || (typeof t?.error == "string" ? t.error : t?.error?.message) || "Could not read published Flow.";
      throw new Ul({ message: l, details: t?.details }, "Published Flow");
    }
    return t;
  } catch (t) {
    throw Mi(t, "Published Flow");
  }
}
const To = (e) => `/api/v1/workflows/${encodeURIComponent(e)}/versions`, jl = {
  title: async (e) => (await Sl("/api/v1/workflows/published", { id: e })).item?.title,
  versions: async (e) => (await Sl(To(e))).versions ?? [],
  check: async (e) => {
    if ((await Sl(`${To(e.id)}/${e.version}`)).version?.version !== e.version) throw new Error("The published version is unavailable.");
  }
}, Vu = {
  class: "work-stack work-tight",
  "aria-label": "Stage Flow"
}, xu = {
  key: 0,
  class: "work-muted work-small"
}, Cu = {
  key: 1,
  class: "kx-err work-alert-actions"
}, Su = { role: "alert" }, Tu = ["schema", "config", "title"], Iu = {
  key: 3,
  class: "kx-err",
  role: "alert"
}, Du = {
  key: 4,
  class: "work-stack work-tight"
}, Uu = ["value", "aria-busy", "disabled"], Au = {
  value: "",
  disabled: ""
}, Eu = ["value"], Ou = {
  key: 5,
  class: "work-muted work-small",
  role: "status"
}, Ru = /* @__PURE__ */ he({
  __name: "StageFlow",
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = z(!1), d = z(""), v = z([]), m = z(!1), g = z(""), i = z(!1), c = F(() => d.value || t.modelValue?.id), u = JSON.stringify({ properties: { flow_ref: { title: "Published Flow", picker: "wc-workflow-picker" } } }), I = F(() => JSON.stringify(t.modelValue ? { flow_ref: t.modelValue } : {}));
    let h = 0;
    async function y() {
      o.value = await Nt("wc-workflow-picker");
    }
    y();
    async function p() {
      const O = ++h, R = c.value, q = t.modelValue;
      if (m.value = !!R, g.value = "", v.value = [], !!R)
        try {
          const [le] = await Promise.all([jl.versions(R), !i.value && q ? jl.check(q) : Promise.resolve()]);
          if (O !== h) return;
          if (v.value = le.filter((X) => Number.isInteger(X.version) && X.version > 0), !i.value && q && !v.value.some((X) => X.version === q.version)) throw new Error("The published version is unavailable.");
        } catch (le) {
          O === h && (g.value = dt(le, "Could not read published Flow."));
        } finally {
          O === h && (m.value = !1);
        }
    }
    ke([c, () => t.modelValue?.version, i], p, { immediate: !0 }), ke(i, (O) => l("validity", !O), { immediate: !0 });
    function k(O) {
      const R = O.detail?.flow_ref;
      R?.kind !== "flow" || !R.id || (i.value = !0, d.value = R.id);
    }
    function S(O) {
      !c.value || !v.value.some((R) => R.version === O) || (l("update:modelValue", { kind: "flow", id: c.value, version: O }), i.value = !1, d.value = "");
    }
    function w() {
      l("update:modelValue", void 0), i.value = !1, d.value = "";
    }
    return Vt(() => {
      h++, l("validity", !0);
    }), (O, R) => (n(), f("section", Vu, [
      R[4] || (R[4] = s("h4", { class: "work-field-label" }, "What runs", -1)),
      e.modelValue ? U("", !0) : (n(), f("p", xu, "No Flow bound. This stage keeps its existing external execution contract.")),
      g.value ? (n(), f("div", Cu, [
        s("p", Su, [
          G(A(i.value ? "Flow versions unavailable" : "Flow binding unavailable"), 1),
          !i.value && e.modelValue ? (n(), f(Y, { key: 0 }, [
            G(" (v" + A(e.modelValue.version) + ")", 1)
          ], 64)) : U("", !0),
          G(". " + A(g.value), 1)
        ]),
        b(r(Z), {
          label: "Reload Flow",
          severity: "secondary",
          text: "",
          onClick: p
        })
      ])) : U("", !0),
      o.value ? (n(), f("wc-workflow-picker", {
        key: 2,
        schema: r(u),
        config: I.value,
        title: e.modelValue?.id,
        onChange: k
      }, null, 40, Tu)) : (n(), f("p", Iu, [
        R[2] || (R[2] = G("Published Flow picker unavailable.", -1)),
        b(r(Z), {
          label: "Reload Flow picker",
          text: "",
          severity: "secondary",
          onClick: y
        })
      ])),
      c.value ? (n(), f("label", Du, [
        R[3] || (R[3] = G(" Published version ", -1)),
        s("select", {
          class: "p-inputtext work-flow-version",
          value: i.value ? "" : e.modelValue?.version,
          "aria-busy": m.value,
          disabled: m.value || !!g.value,
          onChange: R[0] || (R[0] = (q) => S(Number(q.target.value)))
        }, [
          s("option", Au, A(m.value ? "Loading versions…" : "Choose a published version"), 1),
          (n(!0), f(Y, null, se(v.value, (q) => (n(), f("option", {
            key: q.version,
            value: q.version
          }, "v" + A(q.version), 9, Eu))), 128))
        ], 40, Uu)
      ])) : U("", !0),
      i.value ? (n(), f("p", Ou, "Choose a published version to finish selecting the Flow.")) : U("", !0),
      e.modelValue || i.value ? (n(), K(r(Z), {
        key: 6,
        label: i.value ? "Cancel Flow selection" : "Remove Flow binding",
        "aria-label": i.value ? "Cancel Flow selection" : "Remove Flow binding",
        severity: "secondary",
        text: "",
        onClick: R[1] || (R[1] = (q) => i.value ? (i.value = !1, d.value = "") : w())
      }, null, 8, ["label", "aria-label"])) : U("", !0)
    ]));
  }
}), ql = { seconds: 1, minutes: 60, hours: 3600, days: 86400 };
function ga(e, a) {
  const t = /^P(\d+)W$/.exec(e), l = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+\.?\d*)S)?)?$/.exec(e);
  if (!t && (!l || e === "P" || e.endsWith("T"))) return;
  const o = t ? Number(t[1]) * 604800 : Number(l[1] ?? 0) * 86400 + Number(l[2] ?? 0) * 3600 + Number(l[3] ?? 0) * 60 + Number(l[4] ?? 0);
  if (!Number.isFinite(o) || o <= 0) return;
  const d = a ?? (o % 86400 === 0 ? "days" : o % 3600 === 0 ? "hours" : o < 60 ? "seconds" : "minutes");
  return { amount: o / ql[d], unit: d };
}
function Pu(e, a) {
  if (e == null) return;
  if (!Number.isFinite(e * ql[a]) || e <= 0) throw new Error("Enter a positive duration.");
  const t = (o) => o.toLocaleString("en-US", { useGrouping: !1, maximumSignificantDigits: 21 });
  if (!Number.isInteger(e)) return `PT${t(e * ql[a])}S`;
  const l = { seconds: "S", minutes: "M", hours: "H", days: "D" }[a];
  return (a === "days" ? "P" : "PT") + t(e) + l;
}
const Nu = { class: "work-stack work-tight" }, Mu = {
  key: 0,
  class: "work-error",
  role: "alert"
}, Jt = /* @__PURE__ */ he({
  __name: "DurationControl",
  props: {
    modelValue: {},
    label: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = "duration:" + bt(), d = z(), v = z(""), m = F(() => t.modelValue ? ga(t.modelValue) : void 0), g = F(() => d.value ?? m.value?.unit ?? "days");
    ke(() => t.modelValue, (S) => {
      v.value = "", l("validity", !S || !!m.value, o);
    }, { immediate: !0 });
    const i = F(() => t.modelValue ? ga(t.modelValue, g.value)?.amount ?? null : null);
    function c(S) {
      try {
        const w = Pu(S, g.value);
        v.value = "", l("update:modelValue", w), l("validity", !0, o);
      } catch (w) {
        v.value = w.message, l("validity", !1, o);
      }
    }
    let u;
    function I(S) {
      S.target instanceof HTMLInputElement && (u = S.target.value);
    }
    function h(S) {
      if (u === void 0) return;
      const w = u;
      u = void 0, p(S, w);
    }
    function y(S) {
      u = void 0;
      const w = S.originalEvent?.target instanceof HTMLInputElement ? S.originalEvent.target.value : S.formattedValue;
      p(S.value, w);
    }
    function p(S, w) {
      if (w.trim() && (typeof S != "number" || !Number.isFinite(S))) {
        v.value = "Enter a positive duration.", l("validity", !1, o);
        return;
      }
      d.value = g.value, c(typeof S == "number" ? S : null);
    }
    function k(S) {
      const w = i.value;
      d.value = S, !(t.modelValue && !m.value) && c(w);
    }
    return Vt(() => l("validity", !0, o)), (S, w) => (n(), f("label", Nu, [
      G(A(e.label), 1),
      s("span", {
        class: "work-duration-control",
        style: { "max-width": "360px" },
        onInputCapture: I
      }, [
        b(r(St), {
          "model-value": i.value,
          "aria-label": e.label,
          min: 0,
          "aria-invalid": !!v.value || !!e.modelValue && !r(ga)(e.modelValue),
          disabled: e.disabled,
          useGrouping: !1,
          "max-fraction-digits": g.value === "seconds" ? 20 : 3,
          onInput: y,
          "onUpdate:modelValue": h
        }, null, 8, ["model-value", "aria-label", "aria-invalid", "disabled", "max-fraction-digits"]),
        b(r(fe), {
          "model-value": g.value,
          "aria-label": e.label + " unit",
          disabled: e.disabled,
          options: [{ label: "Seconds", value: "seconds" }, { label: "Minutes", value: "minutes" }, { label: "Hours", value: "hours" }, { label: "Days", value: "days" }],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": w[0] || (w[0] = (O) => k(O))
        }, null, 8, ["model-value", "aria-label", "disabled"])
      ], 32),
      v.value || e.modelValue && !r(ga)(e.modelValue) ? (n(), f("span", Mu, A(v.value || `Unsupported duration: ${e.modelValue}`), 1)) : U("", !0)
    ]));
  }
}), Fu = { class: "work-stack" }, Lu = { class: "work-settings-grid" }, Bu = { class: "work-stack work-tight" }, zu = { class: "work-stack work-tight" }, ju = {
  key: 1,
  class: "work-stack work-tight"
}, qu = { class: "work-stack work-tight" }, Wu = { class: "work-settings-grid" }, Gu = { class: "work-row" }, Ku = { class: "work-stack work-tight" }, Hu = {
  key: 0,
  class: "work-stack work-tight"
}, Ju = /* @__PURE__ */ he({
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
    function d() {
      const i = t.state.timers ?? (t.state.timers = []);
      i.push({ id: ta("timer", i), after: "P1D", then: { emit: "reminder" } });
    }
    function v(i, c) {
      delete i.after, delete i.at_field, c === "after" ? i.after = "P1D" : i.at_field = "";
    }
    function m(i, c, u) {
      u ? i[c] = u : (delete i[c], delete i.table);
    }
    function g(i, c) {
      i.then = c === "emit" ? { emit: "" } : { transition: "" };
    }
    return (i, c) => (n(), f("section", Fu, [
      c[8] || (c[8] = s("h4", null, "Timers", -1)),
      (n(!0), f(Y, null, se(o(), (u, I) => (n(), f("article", {
        key: u.id,
        class: "work-settings-card work-stack"
      }, [
        s("div", Lu, [
          s("label", Bu, [
            c[2] || (c[2] = G("Timer ID", -1)),
            b(r(Te), {
              modelValue: u.id,
              "onUpdate:modelValue": (h) => u.id = h,
              required: "",
              pattern: "[a-z][a-z0-9_]*"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          s("label", zu, [
            c[3] || (c[3] = G("Deadline", -1)),
            b(r(fe), {
              "model-value": u.at_field !== void 0 ? "at_field" : "after",
              "onUpdate:modelValue": (h) => v(u, h),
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
          u.after !== void 0 ? (n(), K(Jt, {
            key: 0,
            modelValue: u.after,
            "onUpdate:modelValue": (h) => u.after = h,
            label: "After",
            onValidity: c[0] || (c[0] = (h, y) => l("validity", y, h))
          }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (n(), f("label", ju, [
            c[4] || (c[4] = G("At field", -1)),
            b(r(fe), {
              modelValue: u.at_field,
              "onUpdate:modelValue": (h) => u.at_field = h,
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              optionDisabled: "disabled",
              options: [
                ...(e.draft.fields?.filter((h) => h.form === "time") ?? []).map((h) => ({
                  label: h.code,
                  value: h.code,
                  disabled: !1
                }))
              ]
            }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
          ])),
          s("label", qu, [
            c[5] || (c[5] = G("Duration by field", -1)),
            b(r(fe), {
              "model-value": u.by ?? "",
              "onUpdate:modelValue": (h) => m(u, "by", h),
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              optionDisabled: "disabled",
              options: [
                { label: "Fixed duration", value: "", disabled: !1 },
                ...(e.draft.fields ?? []).map((h) => ({
                  label: h.code,
                  value: h.code,
                  disabled: !1
                }))
              ]
            }, null, 8, ["model-value", "onUpdate:modelValue", "options"])
          ])
        ]),
        u.by ? (n(), K(Ft, {
          key: 0,
          label: "Duration table",
          hint: "Map field values to ISO durations.",
          "model-value": u.table,
          shape: "object",
          "onUpdate:modelValue": (h) => u.table = h,
          onValidity: (h) => l("validity", "table-" + I, h)
        }, null, 8, ["model-value", "onUpdate:modelValue", "onValidity"])) : U("", !0),
        s("div", Wu, [
          b(Jt, {
            modelValue: u.repeat,
            "onUpdate:modelValue": (h) => u.repeat = h,
            label: "Repeat every",
            onValidity: c[1] || (c[1] = (h, y) => l("validity", y, h)),
            disabled: u.interrupting
          }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
          s("label", Gu, [
            b(r(Pt), {
              modelValue: u.interrupting,
              "onUpdate:modelValue": [(h) => u.interrupting = h, (h) => u.interrupting && delete u.repeat],
              binary: ""
            }, null, 8, ["modelValue", "onUpdate:modelValue"]),
            c[6] || (c[6] = G("Interrupting", -1))
          ]),
          s("label", Ku, [
            c[7] || (c[7] = G("Then", -1)),
            b(r(fe), {
              "model-value": u.then?.transition !== void 0 ? "transition" : "emit",
              "onUpdate:modelValue": (h) => g(u, h),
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
          u.then ? (n(), f("label", Hu, [
            G(A(u.then.transition !== void 0 ? "Transition ID" : "Event name"), 1),
            u.then.transition !== void 0 ? (n(), K(r(Te), {
              key: 0,
              modelValue: u.then.transition,
              "onUpdate:modelValue": (h) => u.then.transition = h
            }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (n(), K(r(Te), {
              key: 1,
              modelValue: u.then.emit,
              "onUpdate:modelValue": (h) => u.then.emit = h
            }, null, 8, ["modelValue", "onUpdate:modelValue"]))
          ])) : U("", !0)
        ]),
        b(r(Z), {
          severity: "secondary",
          onClick: (h) => o().splice(I, 1),
          "aria-label": "Remove timer",
          text: "",
          size: "small"
        }, {
          default: j(() => [
            b(r(ue), {
              icon: "tabler:trash",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["onClick"])
      ]))), 128)),
      b(r(Z), {
        label: "Add timer",
        severity: "secondary",
        onClick: d,
        outlined: ""
      }, {
        icon: j(() => [
          b(r(ue), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      })
    ]));
  }
}), Yu = ["aria-label"], Xu = { class: "work-stack work-tight" }, Zu = {
  key: 0,
  class: "work-stack work-tight"
}, Qu = /* @__PURE__ */ he({
  __name: "PrincipalSourceEditor",
  props: {
    modelValue: {},
    draft: {},
    boardId: {},
    label: {}
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => Array.isArray(t.modelValue) ? "principals" : "field" in t.modelValue ? "field" : "group"), d = F(() => Array.isArray(t.modelValue) ? t.modelValue : "group" in t.modelValue && t.modelValue.group ? [{ kind: "group", id: t.modelValue.group }] : []);
    function v(g) {
      l("update:modelValue", g === "field" ? { field: "" } : g === "group" ? { group: "" } : []);
    }
    function m(g) {
      l("update:modelValue", o.value === "group" ? { group: g.at(-1)?.id ?? "" } : g);
    }
    return Ro(() => l("validity", Array.isArray(t.modelValue) ? t.modelValue.length > 0 : "field" in t.modelValue ? !!t.modelValue.field : !!t.modelValue.group)), Vt(() => l("validity", !0)), (g, i) => (n(), f("section", {
      class: "work-stack work-tight",
      "aria-label": e.label
    }, [
      s("label", Xu, [
        G(A(e.label) + " source", 1),
        b(r(fe), {
          "model-value": o.value,
          "aria-label": e.label + " source",
          options: [{ label: "Group", value: "group" }, { label: "People and groups", value: "principals" }, { label: "Principal field", value: "field" }],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": v
        }, null, 8, ["model-value", "aria-label"])
      ]),
      "field" in e.modelValue ? (n(), f("label", Zu, [
        i[1] || (i[1] = G("Principal field", -1)),
        b(r(fe), {
          "model-value": e.modelValue.field,
          "aria-label": e.label + " field",
          options: e.draft.fields?.filter((c) => c.type === "principal").map((c) => ({ label: c.title || c.code, value: c.code })) ?? [],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": i[0] || (i[0] = (c) => l("update:modelValue", { field: c }))
        }, null, 8, ["model-value", "aria-label", "options"])
      ])) : (n(), K(Ql, {
        key: 1,
        "board-id": e.boardId,
        label: e.label,
        kinds: o.value === "group" ? "group" : "user,group,service",
        "model-value": d.value,
        "onUpdate:modelValue": m
      }, null, 8, ["board-id", "label", "kinds", "model-value"]))
    ], 8, Yu));
  }
}), _u = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, ec = {
  class: "work-stack work-tight",
  "aria-label": "Approval sources"
}, tc = { class: "work-stack work-tight" }, ac = {
  key: 0,
  class: "work-stack work-tight"
}, lc = ["kinds", "placeholder", "value"], oc = {
  key: 2,
  class: "work-muted work-small",
  role: "status"
}, ic = {
  key: 3,
  class: "work-chips"
}, nc = {
  key: 4,
  class: "work-error work-small",
  role: "alert"
}, sc = {
  key: 5,
  class: "work-muted work-small"
}, rc = { class: "work-row" }, dc = { class: "work-row work-small" }, uc = /* @__PURE__ */ he({
  __name: "ApproversEditor",
  props: {
    approvals: {},
    boardId: {}
  },
  emits: ["validity"],
  setup(e, { emit: a }) {
    const t = e, l = a, { principalLabel: o, rememberPrincipal: d, nameError: v } = No(() => t.boardId ?? "", () => {
      const p = t.approvals.from;
      return Array.isArray(p) ? Fi(p) : "group" in p && p.group ? [{ kind: "group", id: p.group }] : [];
    }), m = z(), g = F(() => Array.isArray(t.approvals.from) ? "principals" : "field" in t.approvals.from ? "field" : "group"), i = F(() => {
      const p = t.approvals.from;
      return "group" in p && p.group ? JSON.stringify({ type: "group", principal_id: p.group }) : "{}";
    }), c = [
      { label: "Group members", value: "group" },
      { label: "People and groups", value: "principals" },
      { label: "Principal field", value: "field" }
    ], u = F(() => Array.isArray(t.approvals.from) ? t.approvals.from.some((p) => p.kind === "group") || t.approvals.from.length >= t.approvals.min : "field" in t.approvals.from ? !!t.approvals.from.field : !!t.approvals.from.group);
    Ro(() => l("validity", Number.isSafeInteger(t.approvals.min) && t.approvals.min > 0 && u.value)), Vt(() => l("validity", !0)), Sa(async () => {
      m.value = await Nt("wc-principal-picker");
    });
    function I(p) {
      t.approvals.from = p === "group" ? { group: "" } : p === "field" ? { field: "" } : [];
    }
    function h(p) {
      const k = p.detail, S = k?.principal_id ?? k?.id;
      if (g.value === "group") {
        t.approvals.from = { group: S ?? "" };
        return;
      }
      if (!S || !Array.isArray(t.approvals.from)) return;
      const w = { kind: k.type ?? k.kind ?? "user", id: S };
      k.label && d(w, k.label), t.approvals.from.some((O) => O.id === S && O.kind === w.kind) || t.approvals.from.push(w);
    }
    function y(p) {
      Array.isArray(t.approvals.from) && t.approvals.from.splice(p, 1);
    }
    return (p, k) => (n(), f(Y, null, [
      r(v) ? (n(), f("p", _u, A(r(v)), 1)) : U("", !0),
      s("section", ec, [
        s("label", tc, [
          k[4] || (k[4] = G("Approval source ", -1)),
          b(r(fe), {
            "model-value": g.value,
            "aria-label": "Approval source",
            "onUpdate:modelValue": k[0] || (k[0] = (S) => I(S)),
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            options: c
          }, null, 8, ["model-value"])
        ]),
        "field" in e.approvals.from ? (n(), f("label", ac, [
          k[5] || (k[5] = G("Principal field", -1)),
          b(r(Te), {
            modelValue: e.approvals.from.field,
            "onUpdate:modelValue": k[1] || (k[1] = (S) => e.approvals.from.field = S),
            "aria-label": "Principal field"
          }, null, 8, ["modelValue"])
        ])) : m.value ? (n(), f("wc-principal-picker", {
          key: g.value,
          kinds: g.value === "group" ? "group" : "user,group",
          placeholder: g.value === "group" ? "Select a group…" : "Select a person or group…",
          value: i.value,
          onConfigChanged: h
        }, null, 40, lc)) : (n(), f("p", oc, A(m.value === !1 ? "The principal picker is unavailable." : "Loading approver picker…"), 1)),
        Array.isArray(e.approvals.from) ? (n(), f("div", ic, [
          (n(!0), f(Y, null, se(e.approvals.from, (S, w) => (n(), K(r(Ze), {
            key: S.kind + ":" + S.id,
            class: "kx-tag-sm",
            severity: "secondary"
          }, {
            default: j(() => [
              G(A(r(o)(S)), 1),
              b(r(Z), {
                "aria-label": "Remove approver " + (w + 1),
                text: "",
                severity: "secondary",
                size: "small",
                onClick: (O) => y(w)
              }, {
                default: j(() => [
                  b(r(ue), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["aria-label", "onClick"])
            ]),
            _: 2
          }, 1024))), 128))
        ])) : U("", !0),
        Array.isArray(e.approvals.from) && !u.value ? (n(), f("p", nc, "Select at least " + A(e.approvals.min) + " distinct principals, or lower the minimum.", 1)) : "group" in e.approvals.from && !e.approvals.from.group ? (n(), f("p", sc, "Choose the group that can approve this state.")) : U("", !0),
        s("label", rc, [
          k[6] || (k[6] = s("span", { class: "work-spacer" }, "Approvals needed", -1)),
          b(r(St), {
            modelValue: e.approvals.min,
            "onUpdate:modelValue": k[2] || (k[2] = (S) => e.approvals.min = S),
            min: 1,
            required: "",
            useGrouping: !1
          }, null, 8, ["modelValue"])
        ]),
        s("label", dc, [
          k[7] || (k[7] = s("span", { class: "work-spacer" }, "The person who moves the item here cannot approve this visit", -1)),
          b(r(lt), {
            modelValue: e.approvals.prevent_self,
            "onUpdate:modelValue": k[3] || (k[3] = (S) => e.approvals.prevent_self = S),
            "aria-label": "The person who moves the item here cannot approve this visit"
          }, null, 8, ["modelValue"])
        ])
      ])
    ], 64));
  }
}), cc = {
  class: "work-state-settings work-stack",
  "aria-label": "State settings"
}, vc = { class: "work-process-kind" }, fc = {
  key: 0,
  class: "work-muted"
}, mc = { class: "work-stack" }, pc = { class: "work-row" }, gc = { class: "work-row" }, hc = { class: "work-row" }, bc = { class: "work-stack work-tight" }, yc = { class: "work-row" }, kc = { class: "work-stack work-tight" }, wc = { class: "work-row" }, $c = { class: "work-row" }, Vc = { class: "work-stack work-tight" }, xc = { class: "work-stack" }, Cc = { class: "work-row" }, Sc = { class: "work-row" }, Tc = { class: "work-stack work-tight" }, Ic = { class: "work-stack work-tight" }, Dc = {
  key: 0,
  class: "work-row"
}, Uc = { class: "work-stack" }, Ac = { class: "work-stack work-tight" }, Ec = { class: "work-row" }, Oc = /* @__PURE__ */ he({
  __name: "StateSettings",
  props: {
    state: {},
    process: {},
    draft: {},
    boardId: {},
    kindLocked: { type: Boolean }
  },
  emits: ["validity", "kind"],
  setup(e, { emit: a }) {
    const t = e, l = a, o = F(() => (t.process.transitions ?? []).filter((g) => g.from === "any" || g.from.includes(t.state.id))), d = [{ value: "human", icon: "user" }, { value: "gate", icon: "shield-check" }, { value: "automated", icon: "bolt" }, { value: "parallel", icon: "arrows-split" }];
    function v(g) {
      if (t.kindLocked) return;
      const i = t.state;
      i.kind = g, delete i.run, delete i.release_when, delete i.regions, delete i.join, delete i.due, (g === "automated" || g === "gate") && delete i.awaiting, g === "automated" && (i.run = { stage: i.id, retry: { max: 1, backoff: "PT1M" } }), g === "gate" && (i.release_when = { approvals: { min: 1, from: { group: "" }, prevent_self: !0 } }), g === "parallel" && (i.regions = [{ id: "region_1", initial: t.process.states.find((c) => c.id !== i.id)?.id ?? "" }], i.join = "all"), l("kind", g);
    }
    function m(g) {
      t.state.run && (g ? t.state.run.on_fail = g : delete t.state.run.on_fail);
    }
    return (g, i) => (n(), f("section", cc, [
      i[57] || (i[57] = s("h4", { class: "work-process-group" }, "Who moves the item on", -1)),
      b(r(Yl), {
        class: "work-process-kinds",
        "model-value": e.state.kind ?? "human",
        options: d.map((c) => ({
          ...c,
          label: r(Ja)(c.value)
        })),
        optionLabel: "label",
        optionValue: "value",
        optionDisabled: "disabled",
        "allow-empty": !1,
        disabled: e.kindLocked,
        "aria-label": "Who moves the item on",
        "onUpdate:modelValue": v
      }, {
        option: j(({ option: c }) => [
          s("span", vc, [
            b(r(ue), {
              icon: "tabler:" + c.icon
            }, null, 8, ["icon"]),
            s("span", null, A(c.label), 1)
          ])
        ]),
        _: 1
      }, 8, ["model-value", "options", "disabled"]),
      e.kindLocked ? (n(), f("small", fc, "Existing states cannot change kind. Add a new state instead.")) : U("", !0),
      e.state.kind === "gate" && e.state.release_when ? (n(), f(Y, { key: 1 }, [
        i[35] || (i[35] = s("h4", { class: "work-process-group" }, "Approval", -1)),
        e.state.release_when.approvals ? (n(), K(uc, {
          key: 0,
          "board-id": e.boardId,
          approvals: e.state.release_when.approvals,
          onValidity: i[0] || (i[0] = (c) => l("validity", "approvers", c))
        }, null, 8, ["board-id", "approvals"])) : U("", !0),
        b(Fe, {
          class: "work-process-options",
          label: "Release options"
        }, {
          default: j(() => [
            s("div", mc, [
              s("label", pc, [
                i[34] || (i[34] = s("span", { class: "work-spacer" }, "Require approvals", -1)),
                b(r(lt), {
                  "model-value": !!e.state.release_when.approvals,
                  "aria-label": "Require approvals",
                  "onUpdate:modelValue": i[1] || (i[1] = (c) => e.state.release_when.approvals = c ? { min: 1, from: { group: "" }, prevent_self: !0 } : void 0)
                }, null, 8, ["model-value"])
              ]),
              b(Jt, {
                modelValue: e.state.release_when.wait,
                "onUpdate:modelValue": i[2] || (i[2] = (c) => e.state.release_when.wait = c),
                label: "Wait before release",
                onValidity: i[3] || (i[3] = (c, u) => l("validity", u, c))
              }, null, 8, ["modelValue"]),
              b(Zl, {
                label: "Release when",
                draft: e.draft,
                "board-id": e.boardId,
                modelValue: e.state.release_when.when,
                "onUpdate:modelValue": i[4] || (i[4] = (c) => e.state.release_when.when = c),
                onValidity: i[5] || (i[5] = (c) => l("validity", "release", c))
              }, null, 8, ["draft", "board-id", "modelValue"])
            ])
          ]),
          _: 1
        })
      ], 64)) : U("", !0),
      i[58] || (i[58] = s("h4", { class: "work-process-group" }, "Limit", -1)),
      s("label", gc, [
        i[36] || (i[36] = s("span", { class: "work-spacer" }, "Items allowed here", -1)),
        b(So, {
          draft: e.draft,
          state: e.state.id,
          label: "Items allowed here"
        }, null, 8, ["draft", "state"])
      ]),
      s("label", hc, [
        i[37] || (i[37] = s("span", { class: "work-spacer" }, [
          G("Refuse moves over the limit"),
          s("small", { class: "work-muted work-block" }, "Off only warns")
        ], -1)),
        b(So, {
          draft: e.draft,
          state: e.state.id,
          label: "Refuse moves over the limit",
          hard: ""
        }, null, 8, ["draft", "state"])
      ]),
      i[59] || (i[59] = s("h4", { class: "work-process-group" }, "Required on entry", -1)),
      b(ht, {
        label: "Required fields",
        options: e.draft.fields?.map((c) => ({ value: c.code, label: c.title || c.code })) ?? [],
        modelValue: e.state.require,
        "onUpdate:modelValue": i[6] || (i[6] = (c) => e.state.require = c)
      }, null, 8, ["options", "modelValue"]),
      !e.state.kind || e.state.kind === "human" ? (n(), K(Jt, {
        key: 2,
        modelValue: e.state.due,
        "onUpdate:modelValue": i[7] || (i[7] = (c) => e.state.due = c),
        label: "Time allowed in this state",
        onValidity: i[8] || (i[8] = (c, u) => l("validity", u, c))
      }, null, 8, ["modelValue"])) : U("", !0),
      e.state.kind === "automated" && e.state.run ? (n(), f(Y, { key: 3 }, [
        i[46] || (i[46] = s("h4", { class: "work-process-group" }, "Automation", -1)),
        s("label", bc, [
          i[38] || (i[38] = G("Run label", -1)),
          b(r(Te), {
            modelValue: e.state.run.stage,
            "onUpdate:modelValue": i[9] || (i[9] = (c) => e.state.run.stage = c),
            "aria-label": "Run label",
            required: ""
          }, null, 8, ["modelValue"])
        ]),
        b(Ru, {
          modelValue: e.state.run.flow_ref,
          "onUpdate:modelValue": i[10] || (i[10] = (c) => e.state.run.flow_ref = c),
          onValidity: i[11] || (i[11] = (c) => l("validity", "flow", c))
        }, null, 8, ["modelValue"]),
        b(Jt, {
          modelValue: e.state.run.timeout,
          "onUpdate:modelValue": i[12] || (i[12] = (c) => e.state.run.timeout = c),
          label: "Attempt timeout",
          onValidity: i[13] || (i[13] = (c, u) => l("validity", u, c))
        }, null, 8, ["modelValue"]),
        i[47] || (i[47] = s("small", { class: "work-muted" }, "Blank uses the board timeout, or one hour.", -1)),
        s("label", yc, [
          i[39] || (i[39] = s("span", { class: "work-spacer" }, "Maximum visits", -1)),
          b(r(St), {
            "model-value": e.state.run.max_visits ?? null,
            "aria-label": "Maximum visits",
            min: 1,
            useGrouping: !1,
            placeholder: "Board default",
            "onUpdate:modelValue": i[14] || (i[14] = (c) => e.state.run.max_visits = c ?? void 0)
          }, null, 8, ["model-value"])
        ]),
        s("label", kc, [
          i[40] || (i[40] = G("When visits are exhausted", -1)),
          b(r(fe), {
            "model-value": e.state.run.on_exhausted,
            "aria-label": "When visits are exhausted",
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            showClear: "",
            options: (e.process.transitions ?? []).filter((c) => !c.auto).map((c) => ({ label: r(Ke)(c), value: c.id })),
            "onUpdate:modelValue": i[15] || (i[15] = (c) => e.state.run.on_exhausted = c || void 0)
          }, null, 8, ["model-value", "options"])
        ]),
        i[48] || (i[48] = s("small", { class: "work-muted" }, "Blank records a failed run and stops automation. A route must leave every incoming state or be global.", -1)),
        s("label", wc, [
          i[41] || (i[41] = s("span", { class: "work-spacer" }, "Retry if it fails", -1)),
          b(r(lt), {
            "model-value": !!e.state.run.retry,
            "aria-label": "Retry if it fails",
            "onUpdate:modelValue": i[16] || (i[16] = (c) => e.state.run.retry = c ? { max: 1, backoff: "PT1M" } : void 0)
          }, null, 8, ["model-value"])
        ]),
        e.state.run.retry ? (n(), f(Y, { key: 0 }, [
          s("label", $c, [
            i[42] || (i[42] = s("span", { class: "work-spacer" }, "Maximum attempts", -1)),
            b(r(St), {
              modelValue: e.state.run.retry.max,
              "onUpdate:modelValue": i[17] || (i[17] = (c) => e.state.run.retry.max = c),
              min: 1,
              useGrouping: !1
            }, null, 8, ["modelValue"])
          ]),
          b(Jt, {
            modelValue: e.state.run.retry.backoff,
            "onUpdate:modelValue": i[18] || (i[18] = (c) => e.state.run.retry.backoff = c),
            label: "Wait between attempts",
            onValidity: i[19] || (i[19] = (c, u) => l("validity", u, c))
          }, null, 8, ["modelValue"])
        ], 64)) : U("", !0),
        (n(), f(Y, null, se([{ key: "on_pass", label: "On success" }, { key: "on_cancel", label: "On cancellation" }], (c) => s("label", {
          key: c.key,
          class: "work-stack work-tight"
        }, [
          G(A(c.label), 1),
          b(r(fe), {
            "model-value": e.state.run[c.key],
            "aria-label": c.label,
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            showClear: "",
            options: o.value.map((u) => ({ label: r(Ke)(u), value: u.id })),
            "onUpdate:modelValue": (u) => e.state.run[c.key] = u || void 0
          }, null, 8, ["model-value", "aria-label", "options", "onUpdate:modelValue"])
        ])), 64)),
        s("label", Vc, [
          i[43] || (i[43] = G("If it fails, go to", -1)),
          b(r(fe), {
            "aria-label": "If it fails, go to",
            "model-value": e.state.run.on_fail,
            "onUpdate:modelValue": m,
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            showClear: "",
            options: o.value.map((c) => ({
              label: r(Ke)(c) + " → " + r(me)(e.process.states.find((u) => u.id === c.to)),
              value: c.id
            }))
          }, null, 8, ["model-value", "options"])
        ]),
        b(Fe, {
          class: "work-disclosure",
          label: "Board automation defaults"
        }, {
          default: j(() => [
            s("div", xc, [
              i[45] || (i[45] = s("p", { class: "work-muted" }, "These values apply to automated states without their own limit.", -1)),
              b(Jt, {
                "model-value": e.draft.policy?.stage_timeout,
                label: "Default attempt timeout",
                "onUpdate:modelValue": i[20] || (i[20] = (c) => (e.draft.policy ??= {}).stage_timeout = c),
                onValidity: i[21] || (i[21] = (c, u) => l("validity", u, c))
              }, null, 8, ["model-value"]),
              s("label", Cc, [
                i[44] || (i[44] = s("span", { class: "work-spacer" }, "Default maximum visits", -1)),
                b(r(St), {
                  "model-value": e.draft.policy?.stage_max_visits ?? null,
                  "aria-label": "Default maximum visits",
                  min: 1,
                  useGrouping: !1,
                  placeholder: "5",
                  "onUpdate:modelValue": i[22] || (i[22] = (c) => (e.draft.policy ??= {}).stage_max_visits = c ?? void 0)
                }, null, 8, ["model-value"])
              ])
            ])
          ]),
          _: 1
        })
      ], 64)) : U("", !0),
      e.state.kind === "parallel" && e.state.regions ? (n(), f(Y, { key: 4 }, [
        i[53] || (i[53] = s("h4", { class: "work-process-group" }, "Lanes", -1)),
        (n(!0), f(Y, null, se(e.state.regions, (c, u) => (n(), f("div", {
          key: u,
          class: "work-process-value work-stack work-tight"
        }, [
          s("div", Sc, [
            s("span", null, "Lane " + A(u + 1), 1),
            i[49] || (i[49] = s("span", { class: "work-spacer" }, null, -1)),
            b(r(Z), {
              severity: "danger",
              text: "",
              size: "small",
              "aria-label": "Remove lane",
              onClick: (I) => e.state.regions.splice(u, 1)
            }, {
              default: j(() => [
                b(r(ue), { icon: "tabler:trash" })
              ]),
              _: 1
            }, 8, ["onClick"])
          ]),
          s("label", Tc, [
            i[50] || (i[50] = G("Starts at", -1)),
            b(r(fe), {
              "aria-label": "Lane starts at",
              modelValue: c.initial,
              "onUpdate:modelValue": (I) => c.initial = I,
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              options: e.process.states.filter((I) => I.id !== e.state.id).map((I) => ({ label: r(me)(I), value: I.id }))
            }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
          ])
        ]))), 128)),
        b(r(Z), {
          label: "Add lane",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: i[23] || (i[23] = (c) => e.state.regions.push({
            id: r(ta)("region", e.state.regions),
            initial: e.process.states.find((u) => u.id !== e.state.id)?.id ?? ""
          }))
        }, {
          icon: j(() => [
            b(r(ue), { icon: "tabler:plus" })
          ]),
          _: 1
        }),
        s("label", Ic, [
          i[51] || (i[51] = G("Finish rule", -1)),
          b(r(fe), {
            "model-value": typeof e.state.join == "number" ? "count" : e.state.join ?? "all",
            appendTo: "self",
            options: [
              { label: "All must pass", value: "all" },
              { label: "Any may pass", value: "any" },
              { label: "A number must pass", value: "count" }
            ],
            optionLabel: "label",
            optionValue: "value",
            "onUpdate:modelValue": i[24] || (i[24] = (c) => e.state.join = c === "count" ? 1 : c)
          }, null, 8, ["model-value"])
        ]),
        typeof e.state.join == "number" ? (n(), f("label", Dc, [
          i[52] || (i[52] = s("span", { class: "work-spacer" }, "Lanes needed", -1)),
          b(r(St), {
            modelValue: e.state.join,
            "onUpdate:modelValue": i[25] || (i[25] = (c) => e.state.join = c),
            min: 1,
            max: e.state.regions.length,
            useGrouping: !1
          }, null, 8, ["modelValue", "max"])
        ])) : U("", !0)
      ], 64)) : U("", !0),
      b(Fe, {
        class: "work-disclosure",
        label: "Advanced state settings"
      }, {
        default: j(() => [
          s("div", Uc, [
            i[56] || (i[56] = s("h4", { class: "work-process-group" }, "Assignment and conditions", -1)),
            s("label", Ac, [
              i[54] || (i[54] = G("Stage label", -1)),
              b(r(Te), {
                "model-value": e.state.stage,
                "aria-label": "Stage label",
                "onUpdate:modelValue": i[26] || (i[26] = (c) => e.state.stage = c || void 0)
              }, null, 8, ["model-value"])
            ]),
            !e.state.kind || e.state.kind === "human" || e.state.kind === "parallel" ? (n(), f(Y, { key: 0 }, [
              s("label", Ec, [
                b(r(lt), {
                  "model-value": !!e.state.awaiting,
                  "aria-label": "Awaiting people",
                  "onUpdate:modelValue": i[27] || (i[27] = (c) => e.state.awaiting = c ? { group: "" } : void 0)
                }, null, 8, ["model-value"]),
                i[55] || (i[55] = G("Awaiting people", -1))
              ]),
              e.state.awaiting ? (n(), K(Qu, {
                key: 0,
                modelValue: e.state.awaiting,
                "onUpdate:modelValue": i[28] || (i[28] = (c) => e.state.awaiting = c),
                draft: e.draft,
                "board-id": e.boardId,
                label: "Awaiting",
                onValidity: i[29] || (i[29] = (c) => l("validity", "awaiting", c))
              }, null, 8, ["modelValue", "draft", "board-id"])) : U("", !0)
            ], 64)) : U("", !0),
            b(Ql, {
              "board-id": e.boardId,
              modelValue: e.state.assign,
              "onUpdate:modelValue": i[30] || (i[30] = (c) => e.state.assign = c),
              label: "Assign to"
            }, null, 8, ["board-id", "modelValue"]),
            b(Ft, {
              label: "State checks",
              example: ["installed-check"],
              "model-value": e.state.invariants,
              shape: "array",
              "onUpdate:modelValue": i[31] || (i[31] = (c) => e.state.invariants = c),
              onValidity: i[32] || (i[32] = (c) => l("validity", "invariants", c))
            }, null, 8, ["model-value"]),
            b(Ju, {
              state: e.state,
              draft: e.draft,
              onValidity: i[33] || (i[33] = (c, u) => l("validity", "timer-" + c, u))
            }, null, 8, ["state", "draft"])
          ])
        ]),
        _: 1
      })
    ]));
  }
}), Rc = { class: "work-stack work-transition-settings" }, Pc = { class: "work-stack work-tight" }, Nc = { class: "work-row" }, Mc = { key: 0 }, Fc = { class: "work-stack" }, Lc = { class: "work-row" }, Bc = { class: "work-row" }, zc = { class: "work-stack work-tight" }, jc = { class: "work-row" }, qc = { class: "work-stack work-tight" }, Wc = { class: "work-stack work-tight" }, Gc = /* @__PURE__ */ he({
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
    function d(i, c) {
      const u = t.transition.set?.[i];
      !u || !t.transition.set || (t.transition.set[i] = { field: u.field, ...c === "clear" ? { clear: !0 } : c === "copy" ? { copy: "" } : { value: "" } });
    }
    function v(i) {
      return !i || typeof i != "object" || !("field" in i) || typeof i.field != "string" ? !1 : "clear" in i ? i.clear === !0 && !("copy" in i) && !("value" in i) : "copy" in i ? typeof i.copy == "string" && !("value" in i) : "value" in i;
    }
    function m(i) {
      if (i !== void 0 && (!Array.isArray(i) || !i.every(v)))
        return "Each effect needs a field and exactly one of value, clear (true), or copy (a source field).";
      t.transition.set = i;
    }
    function g(i) {
      if (i !== void 0 && (!Array.isArray(i) || !i.every((c) => typeof c == "string")))
        return "Enter guard IDs as strings.";
      t.transition.guards = i;
    }
    return (i, c) => (n(), f("div", Rc, [
      s("label", Pc, [
        c[13] || (c[13] = G("To state", -1)),
        b(r(fe), {
          modelValue: e.transition.to,
          "onUpdate:modelValue": c[0] || (c[0] = (u) => e.transition.to = u),
          "aria-label": "To state",
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          options: e.process.states.map((u) => ({ label: r(me)(u), value: u.id }))
        }, null, 8, ["modelValue", "options"])
      ]),
      s("label", Nc, [
        c[14] || (c[14] = s("span", { class: "work-spacer" }, "Works from any state", -1)),
        b(r(lt), {
          "model-value": e.transition.from === "any",
          "aria-label": "Works from any state",
          "onUpdate:modelValue": c[1] || (c[1] = (u) => e.transition.from = u ? "any" : [])
        }, null, 8, ["model-value"])
      ]),
      e.transition.from !== "any" ? (n(), K(ht, {
        key: 0,
        label: "From states",
        options: e.process.states.map((u) => ({ value: u.id, label: r(me)(u) })),
        modelValue: e.transition.from,
        "onUpdate:modelValue": c[2] || (c[2] = (u) => e.transition.from = u)
      }, null, 8, ["options", "modelValue"])) : U("", !0),
      c[22] || (c[22] = s("h4", { class: "work-process-group" }, "Must be filled", -1)),
      b(ht, {
        label: "Required fields",
        options: e.draft.fields?.map((u) => ({ value: u.code, label: u.title || u.code })) ?? [],
        modelValue: e.transition.require,
        "onUpdate:modelValue": c[3] || (c[3] = (u) => e.transition.require = u)
      }, null, 8, ["options", "modelValue"]),
      c[23] || (c[23] = s("h4", { class: "work-process-group" }, "Only when", -1)),
      b(Zl, {
        label: "Allow this transition when",
        draft: e.draft,
        "board-id": e.boardId,
        "model-value": e.transition.when,
        "onUpdate:modelValue": c[4] || (c[4] = (u) => e.transition.when = u),
        onValidity: c[5] || (c[5] = (u) => l("validity", "when", u))
      }, null, 8, ["draft", "board-id", "model-value"]),
      e.guards?.length || e.transition.guards?.length ? (n(), K(ht, {
        key: 1,
        label: "Installed checks",
        options: [...(e.guards ?? []).map((u) => ({ value: u.id, label: u.title })), ...(e.transition.guards ?? []).filter((u) => !e.guards?.some((I) => I.id === u)).map((u) => ({ value: u, label: e.guards ? "Unavailable check" : "Configured check" }))],
        modelValue: e.transition.guards,
        "onUpdate:modelValue": c[6] || (c[6] = (u) => e.transition.guards = u)
      }, null, 8, ["options", "modelValue"])) : U("", !0),
      (n(!0), f(Y, null, se(e.guards?.filter((u) => e.transition.guards?.includes(u.id)) ?? [], (u) => (n(), f("p", {
        key: u.id,
        class: "work-muted work-small"
      }, [
        G(A(u.description || u.title + " can stop this transition.") + " ", 1),
        u.reads?.length ? (n(), f("span", Mc, " Checks " + A(u.reads.map((I) => e.draft.fields?.find((h) => h.code === I)?.title || "a configured field").join(", ")) + ".", 1)) : U("", !0)
      ]))), 128)),
      b(Fe, {
        class: "work-disclosure",
        label: "Advanced transition settings"
      }, {
        default: j(() => [
          s("div", Fc, [
            s("label", Lc, [
              c[15] || (c[15] = s("span", { class: "work-spacer" }, "Happens automatically", -1)),
              b(r(lt), {
                "model-value": e.transition.auto,
                "onUpdate:modelValue": c[7] || (c[7] = (u) => {
                  e.transition.auto = u, u || delete e.transition.default;
                }),
                "aria-label": "Automatic transition"
              }, null, 8, ["model-value"])
            ]),
            s("label", Bc, [
              c[16] || (c[16] = s("span", { class: "work-spacer" }, "Default automatic transition", -1)),
              b(r(lt), {
                modelValue: e.transition.default,
                "onUpdate:modelValue": c[8] || (c[8] = (u) => e.transition.default = u),
                disabled: !e.transition.auto,
                "aria-label": "Default transition"
              }, null, 8, ["modelValue", "disabled"])
            ]),
            c[21] || (c[21] = s("h4", { class: "work-process-group" }, "Also sets", -1)),
            (n(!0), f(Y, null, se(e.transition.set ?? [], (u, I) => (n(), f("div", {
              key: I,
              class: "work-process-value work-stack work-tight"
            }, [
              s("label", zc, [
                c[17] || (c[17] = G("Field", -1)),
                b(r(fe), {
                  modelValue: u.field,
                  "onUpdate:modelValue": (h) => u.field = h,
                  appendTo: "self",
                  optionLabel: "label",
                  optionValue: "value",
                  options: e.draft.fields?.map((h) => ({ value: h.code, label: h.title || h.code })) ?? []
                }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
              ]),
              s("div", jc, [
                b(r(fe), {
                  "model-value": u.clear ? "clear" : u.copy !== void 0 ? "copy" : "value",
                  "aria-label": "Value action",
                  appendTo: "self",
                  options: [
                    { label: "Set value", value: "value" },
                    { label: "Clear value", value: "clear" },
                    { label: "Copy field", value: "copy" }
                  ],
                  optionLabel: "label",
                  optionValue: "value",
                  "onUpdate:modelValue": (h) => d(I, h)
                }, null, 8, ["model-value", "onUpdate:modelValue"]),
                b(r(Z), {
                  text: "",
                  severity: "danger",
                  "aria-label": "Remove value " + (I + 1),
                  onClick: (h) => e.transition.set?.splice(I, 1)
                }, {
                  default: j(() => [
                    b(r(ue), { icon: "tabler:trash" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])
              ]),
              u.copy !== void 0 ? (n(), K(r(fe), {
                key: 0,
                modelValue: u.copy,
                "onUpdate:modelValue": (h) => u.copy = h,
                "aria-label": "Copy from field",
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: e.draft.fields?.map((h) => ({ value: h.code, label: h.title || h.code })) ?? []
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])) : u.clear ? U("", !0) : (n(!0), f(Y, { key: 1 }, se(e.draft.fields?.filter((h) => h.code === u.field) ?? [], (h) => (n(), K(Go, {
                key: h.code,
                "board-id": e.boardId ?? "",
                field: h,
                modelValue: u.value,
                "onUpdate:modelValue": (y) => u.value = y,
                onValidity: (y) => l("validity", "effect-" + I, y)
              }, null, 8, ["board-id", "field", "modelValue", "onUpdate:modelValue", "onValidity"]))), 128))
            ]))), 128)),
            b(r(Z), {
              label: "Add value",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: o
            }, {
              icon: j(() => [
                b(r(ue), { icon: "tabler:plus" })
              ]),
              _: 1
            }),
            s("label", qc, [
              c[18] || (c[18] = G("Offer to people", -1)),
              b(r(fe), {
                "model-value": e.transition.people,
                "aria-label": "Offer to people",
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: [{ label: "Work default", value: void 0 }, { label: "Offer explicitly", value: !0 }, { label: "Process engine only", value: !1 }],
                "onUpdate:modelValue": c[9] || (c[9] = (u) => e.transition.people = u)
              }, null, 8, ["model-value"]),
              c[19] || (c[19] = s("span", { class: "work-muted work-small" }, "Work default can hide a stage route from the list while still allowing it by name. Process engine only reserves the route for the engine and board administrators using force.", -1))
            ]),
            s("label", Wc, [
              c[20] || (c[20] = G("Evaluation order", -1)),
              b(r(St), {
                "model-value": e.transition.order ?? null,
                "aria-label": "Transition order",
                min: 0,
                useGrouping: !1,
                "onUpdate:modelValue": c[10] || (c[10] = (u) => e.transition.order = u ?? void 0)
              }, null, 8, ["model-value"])
            ]),
            b(Ft, {
              label: "Set values",
              "model-value": e.transition.set,
              shape: "array",
              commit: m,
              onValidity: c[11] || (c[11] = (u) => l("validity", "set", u))
            }, null, 8, ["model-value"]),
            b(Ft, {
              label: "Guards",
              "model-value": e.transition.guards,
              shape: "array",
              commit: g,
              onValidity: c[12] || (c[12] = (u) => l("validity", "guards", u))
            }, null, 8, ["model-value"])
          ])
        ]),
        _: 1
      })
    ]));
  }
}), Kc = ["aria-label", "aria-keyshortcuts", "onKeydown"], Hc = { class: "work-row" }, Jc = {
  key: 0,
  class: "work-stack work-tight"
}, Yc = { class: "work-process-meaning" }, Xc = {
  key: 1,
  class: "work-muted"
}, Zc = { class: "work-stack work-tight" }, Qc = { class: "work-next-transition work-stack work-tight" }, _c = { class: "work-stack work-tight" }, ev = { class: "work-row work-wrap" }, tv = { class: "work-process-inspector-foot" }, av = { class: "work-row work-transition-actions" }, lv = { class: "work-process-meaning" }, ov = {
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
    kindLocked: { type: Boolean },
    insertedRoute: {},
    processCounts: {}
  },
  emits: ["close", "focus-editor", "validity", "kind", "connect", "remove-state", "remove-transition"],
  setup(e, { expose: a, emit: t }) {
    const l = e, o = t, d = z(), v = z(!1), m = z(!1), g = z("");
    let i;
    function c() {
      i = void 0, v.value = !1, m.value = !1, g.value = "";
    }
    async function u(k) {
      c(), i = k, await gt(), d.value && (d.value.scrollTop = 0, d.value.focus({ preventScroll: !0 }), (d.value.closest(".work-settings-shell")?.clientWidth ?? 1 / 0) <= 700 && d.value.scrollIntoView?.({ block: "nearest" }));
    }
    async function I() {
      const k = i;
      o("close"), await gt(), k?.isConnected ? k.focus() : o("focus-editor");
    }
    async function h() {
      v.value = !0, await gt(), d.value?.querySelector('[aria-label="State name"]')?.focus();
    }
    async function y(k) {
      g.value = "", m.value = k, await gt();
      const S = k ? '[role="combobox"]' : "button", w = d.value?.querySelector(".work-next-transition " + S);
      k && d.value?.querySelector(".work-next-transition")?.scrollIntoView?.({ block: "nearest" }), w?.focus();
    }
    function p(k) {
      !l.selectedTransition || k.defaultPrevented || k.repeat || (k.preventDefault(), o("remove-transition", l.selectedTransition));
    }
    return a({ open: u, close: I, reset: c, editName: h, removeByShortcut: p }), (k, S) => (n(), K(Kl, { name: "work-panel" }, {
      default: j(() => [
        e.selectedState || e.selectedTransition ? (n(), f("aside", {
          key: 0,
          ref_key: "panel",
          ref: d,
          class: "work-process-sideform",
          tabindex: "-1",
          "aria-label": e.selectedState ? "State inspector" : "Transition inspector",
          "aria-keyshortcuts": e.selectedTransition ? "Delete Backspace" : void 0,
          onKeydown: [
            qe(Ne(p, ["self"]), ["delete"]),
            qe(Ne(p, ["self"]), ["backspace"])
          ]
        }, [
          (n(!0), f(Y, null, se(e.selectedState ? [e.selectedState] : [], (w) => (n(), f(Y, {
            key: w.id
          }, [
            s("header", Hc, [
              v.value ? (n(), K(r(Te), {
                key: 1,
                modelValue: w.name,
                "onUpdate:modelValue": (O) => w.name = O,
                class: "work-process-name",
                "aria-label": "State name",
                onBlur: S[0] || (S[0] = (O) => v.value = !1)
              }, null, 8, ["modelValue", "onUpdate:modelValue"])) : (n(), K(Xl, {
                key: 0,
                class: "work-process-state-title",
                "aria-label": "Rename state",
                onActivate: h
              }, {
                default: j(() => [
                  s("span", null, A(r(me)(w)), 1)
                ]),
                _: 2
              }, 1024)),
              b(r(Z), {
                severity: "secondary",
                text: "",
                size: "small",
                "aria-label": "Close state editor",
                onClick: I
              }, {
                default: j(() => [
                  b(r(ue), { icon: "tabler:x" })
                ]),
                _: 1
              })
            ]),
            e.insertedRoute ? (n(), f("div", Jc, [
              S[4] || (S[4] = s("p", { class: "work-field-label" }, "New route", -1)),
              s("p", null, A(e.insertedRoute), 1)
            ])) : U("", !0),
            s("p", Yc, A(r(Li)(w, e.draft)), 1),
            e.processCounts ? (n(), f("p", Xc, A(e.processCounts[w.id] ?? 0) + " " + A(e.processCounts[w.id] === 1 ? "item" : "items") + " currently here", 1)) : U("", !0),
            b(Oc, {
              state: w,
              process: e.process,
              draft: e.draft,
              "board-id": e.boardId,
              "kind-locked": e.kindLocked,
              onKind: (O) => o("kind", w, O),
              onValidity: (O, R) => o("validity", O.includes("duration:") ? O : e.process.id + ":" + w.id + ":" + O, R)
            }, null, 8, ["state", "process", "draft", "board-id", "kind-locked", "onKind", "onValidity"]),
            s("label", Zc, [
              S[5] || (S[5] = G("Phase", -1)),
              b(r(fe), {
                "aria-label": "Phase",
                modelValue: w.category,
                "onUpdate:modelValue": (O) => w.category = O,
                appendTo: "self",
                optionLabel: "label",
                optionValue: "value",
                options: ["triage", "backlog", ...r(Mo)].map((O) => ({ label: r(Mt)(O), value: O }))
              }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])
            ]),
            s("div", Qc, [
              m.value ? (n(), f(Y, { key: 1 }, [
                s("label", _c, [
                  S[6] || (S[6] = G("Next state", -1)),
                  b(r(fe), {
                    modelValue: g.value,
                    "onUpdate:modelValue": S[2] || (S[2] = (O) => g.value = O),
                    "aria-label": "Next state",
                    placeholder: "Choose the next state",
                    appendTo: "self",
                    optionLabel: "label",
                    optionValue: "value",
                    options: e.process.states.filter((O) => O.id !== w.id).map((O) => ({ label: r(me)(O), value: O.id }))
                  }, null, 8, ["modelValue", "options"])
                ]),
                s("div", ev, [
                  b(r(Z), {
                    label: "Add transition",
                    size: "small",
                    disabled: !g.value,
                    onClick: (O) => o("connect", w.id, g.value, r(i))
                  }, null, 8, ["disabled", "onClick"]),
                  b(r(Z), {
                    label: "Cancel",
                    severity: "secondary",
                    text: "",
                    size: "small",
                    onClick: S[3] || (S[3] = (O) => y(!1))
                  })
                ])
              ], 64)) : (n(), K(r(Z), {
                key: 0,
                label: "Add transition",
                severity: "secondary",
                outlined: "",
                size: "small",
                "aria-expanded": "false",
                disabled: e.process.states.length < 2,
                onClick: S[1] || (S[1] = (O) => y(!0))
              }, {
                icon: j(() => [
                  b(r(ue), {
                    icon: "tabler:plus",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled"]))
            ]),
            s("footer", tv, [
              b(r(Z), {
                label: "Remove state",
                severity: "danger",
                text: "",
                size: "small",
                onClick: (O) => o("remove-state", w)
              }, {
                icon: j(() => [
                  b(r(ue), { icon: "tabler:trash" })
                ]),
                _: 1
              }, 8, ["onClick"])
            ])
          ], 64))), 128)),
          (n(!0), f(Y, null, se(e.selectedTransition ? [e.selectedTransition] : [], (w) => (n(), f(Y, {
            key: w.id
          }, [
            s("header", av, [
              S[7] || (S[7] = s("h3", null, "Transition", -1)),
              b(r(Z), {
                type: "button",
                label: "Remove transition",
                severity: "danger",
                text: "",
                size: "small",
                onClick: (O) => o("remove-transition", w)
              }, {
                icon: j(() => [
                  b(r(ue), { icon: "tabler:trash" })
                ]),
                _: 1
              }, 8, ["onClick"]),
              b(r(Z), {
                severity: "secondary",
                text: "",
                size: "small",
                "aria-label": "Close transition editor",
                onClick: I
              }, {
                default: j(() => [
                  b(r(ue), { icon: "tabler:x" })
                ]),
                _: 1
              })
            ]),
            s("p", lv, A(w.from === "any" ? "Any state" : w.from.map((O) => r(me)(e.process.states.find((R) => R.id === O))).join(", ")) + " → " + A(r(me)(e.process.states.find((O) => O.id === w.to))), 1),
            b(ri, {
              transition: w,
              process: e.process,
              draft: e.draft,
              guards: e.guards
            }, null, 8, ["transition", "process", "draft", "guards"]),
            e.error ? (n(), f("p", ov, A(e.error), 1)) : U("", !0),
            s("label", iv, [
              S[8] || (S[8] = G("Name", -1)),
              b(r(Te), {
                modelValue: w.name,
                "onUpdate:modelValue": (O) => w.name = O,
                placeholder: r(Ke)(w),
                "aria-label": "Transition name"
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            b(Gc, {
              transition: w,
              process: e.process,
              draft: e.draft,
              "board-id": e.boardId,
              guards: e.guards,
              onValidity: (O, R) => o("validity", e.process.id + ":transition-" + w.id + ":" + O, R)
            }, null, 8, ["transition", "process", "draft", "board-id", "guards", "onValidity"])
          ], 64))), 128))
        ], 40, Kc)) : U("", !0)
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
    original: {},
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
    const t = e, l = a, o = al(ol, void 0), d = F(() => t.draft.processes ?? []), v = z(!1), m = z(""), g = z(""), i = z(""), c = z("Map");
    ke(() => t.createForItemType, (x, P) => {
      !x && !P || (m.value = "", v.value = !!x);
    }, { immediate: !0 });
    const u = z(), I = z(), h = z(), y = z(), p = z(), k = z(), S = /* @__PURE__ */ new WeakMap(), w = F(() => d.value.find((x) => x.id === g.value) ?? d.value[0]), O = F(() => {
      const x = u.value, P = w.value;
      return !x || !P || !t.original ? !1 : t.original.processes?.find((E) => E.id === P.id)?.states.some((E) => E.id === x.id) ?? !1;
    }), R = F(() => {
      const x = u.value, P = w.value, E = x && S.get(x);
      if (!x || !P || !E) return;
      const { entry: T, continuation: $ } = E;
      if (!P.transitions?.includes(T) || T.to !== x.id) return;
      const L = [
        T.from === "any" ? "Any state" : T.from.map((D) => me(P.states.find((J) => J.id === D))).join(", "),
        me(x)
      ];
      return $ && P.transitions.includes($) && ($.from === "any" || $.from.includes(x.id)) && L.push(me(P.states.find((D) => D.id === $.to))), L.join(" → ");
    }), q = z(!1);
    function le(x) {
      q.value = !0, c.value = x;
    }
    function X() {
      !q.value && y.value?.clientWidth && (c.value = y.value.clientWidth < 480 && (w.value?.states.length ?? 0) > 6 ? "List" : "Map");
    }
    let ie;
    Sa(() => {
      X(), y.value && typeof ResizeObserver < "u" && (ie = new ResizeObserver(X), ie.observe(y.value));
    }), Vt(() => ie?.disconnect()), ke(w, () => {
      q.value = !1, X();
    });
    function re() {
      p.value?.reset(), u.value = void 0, I.value = void 0, i.value = "";
    }
    function de() {
      const x = o?.selected.value;
      x?.startsWith("workflow/") && o?.choose("workflow", x.slice(9), !1), re();
    }
    function ce() {
      c.value === "Map" ? h.value?.focus() : k.value?.focus();
    }
    function te(x, P) {
      u.value = x, I.value = void 0, i.value = "", w.value && o?.choose("workflow", w.value.id + ".state." + x.id, !0), p.value?.open(P);
    }
    function M(x, P) {
      I.value = x, u.value = void 0, i.value = "", w.value && o?.choose("workflow", w.value.id + ".transition." + x.id, !0), p.value?.open(P);
    }
    ke([w, c], re), ke([() => o?.selected.value, d], async ([x], P) => {
      if (!x?.startsWith("workflow/")) {
        P?.[0]?.startsWith("workflow/") && re();
        return;
      }
      const [E, T, $] = x.slice(9).split("."), L = d.value.find((ne) => ne.id === E);
      if (!L || w.value !== L && (g.value = L.id, await gt(), o?.selected.value !== x))
        return;
      const D = T === "state" ? L.states.find((ne) => ne.id === $) : void 0, J = T === "transition" ? L.transitions?.find((ne) => ne.id === $) : void 0;
      D === u.value && J === I.value || (re(), u.value = D, I.value = J);
    }, { immediate: !0, flush: "post" });
    const Q = F(() => {
      if (!t.counts || !w.value) return;
      const x = t.countTypes?.filter((P) => P.process === w.value?.id) ?? [];
      return Object.fromEntries(w.value.states.map((P) => [
        P.id,
        x.reduce((E, T) => E + (t.counts?.[T.id]?.[P.id] ?? 0), 0)
      ]));
    }), B = F(() => (t.guards ?? []).filter((x) => t.draft.plugins?.some((P) => P.use === x.plugin))), ee = F(() => Object.keys(t.draft.policy?.wip ?? {}).filter((x) => !d.value.some((P) => P.states.some((E) => E.id === x))));
    function be() {
      const x = m.value.trim();
      if (!x) return;
      const P = x.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "process", E = (/^[a-z]/.test(P) ? P : "process_" + P).slice(0, 40), T = d.value.some(($) => $.id === E) ? ta(E, d.value) : E;
      (t.draft.processes ??= []).push({ id: T, name: x, initial: "todo", states: [{ id: "todo", name: "To do", category: "unstarted" }], transitions: [] }), g.value = T, m.value = "", v.value = !1, l("created", T);
    }
    function Ve() {
      v.value = !1, l("cancel-creation");
    }
    async function De(x, P) {
      const E = { id: ta("state", x.states), name: "New state", category: "started" }, T = za(x), $ = T.at(-1), L = u.value ?? ($?.category === "completed" ? T.at(-2) : $), D = L ? x.states.indexOf(L) : -1, J = L ? D + 1 : x.states.length, ne = L && x.transitions?.filter((Re) => Re.from !== "any" && Re.from.length === 1 && Re.from[0] === L.id && !vo(x, Re).length), ve = ne?.find((Re) => Re.default) ?? ne?.find((Re) => x.states.findIndex((He) => He.id === Re.to) > D);
      x.states.splice(J, 0, E);
      const Ae = x.states[J];
      if (L && L.category !== "completed" && L.category !== "canceled") {
        const Re = x.transitions ??= [], He = ve?.auto === !0 && ve.default === !0, Lt = {
          id: ta("transition", Re),
          name: "Continue",
          from: [ve ? Ae.id : L.id],
          to: ve?.to ?? Ae.id,
          ...He ? { auto: !0, default: !0 } : {}
        };
        ve && (ve.to = Ae.id), Re.push(Lt);
        const yt = Re[Re.length - 1];
        S.set(Ae, { entry: ve ?? yt, continuation: ve ? yt : void 0, automatic: He });
      }
      te(Ae, P), await p.value?.editName();
    }
    function Ue(x, P) {
      const E = S.get(x), T = E?.continuation;
      !T || E.automatic || T.from === "any" || T.from.length !== 1 || T.from[0] !== x.id || (P === "gate" ? (T.auto = !0, T.default = !0) : (delete T.auto, delete T.default));
    }
    function Ce(x, P, E) {
      const T = w.value;
      if (!T || !P || x === P) return;
      const $ = T.transitions ??= [], L = `to_${P}`;
      let D = L.slice(0, 40), J = 2;
      for (; $.some((ve) => ve.id === D); ) {
        const ve = `_${J++}`;
        D = L.slice(0, 40 - ve.length) + ve;
      }
      const ne = { id: D, name: `To ${me(T.states.find((ve) => ve.id === P)).toLowerCase()}`, from: [x], to: P };
      $.push(ne), M(ne, E);
    }
    function $e(x, P) {
      const E = u.value ?? x.states.find((L) => L.id === x.initial) ?? x.states[0], T = x.states.find((L) => L.id !== E?.id);
      if (!E || !T) return;
      const $ = { id: ta("transition", x.transitions ?? []), name: "To " + me(T), from: [E.id], to: T.id };
      (x.transitions ??= []).push($), M($, P);
    }
    async function C(x) {
      const P = w.value, E = P?.transitions?.indexOf(x) ?? -1;
      if (!P || E < 0) return;
      const T = vo(P, x);
      if (T.length) {
        i.value = `Used by ${T.join(", ")}. Update those references first.`;
        return;
      }
      P.transitions.splice(E, 1), re(), await gt(), ce();
    }
    function V(x, P) {
      const E = Bi(x, P);
      if (E.length) {
        i.value = `${me(P)} is used by ${E.join(", ")}. Update these references first.`;
        return;
      }
      x.states.splice(x.states.indexOf(P), 1), p.value?.close();
    }
    async function N(x) {
      const P = t.draft.item_types?.filter((T) => T.process === x.id).map((T) => T.title || "Untitled item type") ?? [];
      if (P.length) {
        i.value = `Used by ${P.join(", ")}. Choose a different workflow for those item types first.`;
        return;
      }
      const E = await t.guardRemoval?.("processes", x.id);
      if (E) {
        i.value = E;
        return;
      }
      Ta(t.draft, "processes", x.id), g.value = "", re();
    }
    return (x, P) => (n(), f("section", {
      ref_key: "editor",
      ref: y,
      class: "work-process-editor work-stack",
      "aria-label": "Workflow editor",
      onKeydown: P[17] || (P[17] = qe((E) => (u.value || I.value) && p.value?.close(), ["esc"]))
    }, [
      i.value && !I.value ? (n(), f("p", sv, A(i.value), 1)) : U("", !0),
      (n(!0), f(Y, null, se(e.issues?.filter((E) => E.code === "process " + w.value?.id) ?? [], (E) => (n(), f("p", {
        key: E.what + E.detail,
        class: "work-error work-small",
        role: "alert"
      }, A(r(ll)(E)) + " · " + A(E.what), 1))), 128)),
      w.value ? (n(), f("div", {
        key: 1,
        class: ut(["work-process-builder", { "work-process-inspecting": u.value || I.value }])
      }, [
        s("div", {
          ref_key: "tools",
          ref: k,
          class: "work-process-controls",
          role: "toolbar",
          "aria-label": "Workflow tools",
          tabindex: "-1"
        }, [
          d.value.length > 1 ? (n(), K(r(fe), {
            key: 0,
            "model-value": w.value.id,
            "aria-label": "Workflow",
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            options: d.value.map((E) => ({ label: E.name || "Untitled workflow", value: E.id })),
            "onUpdate:modelValue": P[0] || (P[0] = (E) => g.value = E)
          }, null, 8, ["model-value", "options"])) : (n(), f("strong", rv, A(w.value.name || "Untitled workflow"), 1)),
          b(r(Z), {
            label: "Add state",
            severity: "secondary",
            outlined: "",
            onClick: P[1] || (P[1] = (E) => De(w.value, E.currentTarget))
          }, {
            icon: j(() => [
              b(r(ue), { icon: "tabler:plus" })
            ]),
            _: 1
          }),
          b(r(Z), {
            label: "Add transition",
            severity: "secondary",
            outlined: "",
            disabled: w.value.states.length < 2,
            onClick: P[2] || (P[2] = (E) => $e(w.value, E.currentTarget))
          }, null, 8, ["disabled"]),
          b(r(fe), {
            modelValue: w.value.initial,
            "onUpdate:modelValue": P[3] || (P[3] = (E) => w.value.initial = E),
            "aria-label": "Starts in " + r(me)(w.value.states.find((E) => E.id === w.value.initial)),
            appendTo: "self",
            optionLabel: "label",
            optionValue: "value",
            options: w.value.states.map((E) => ({ label: r(me)(E), value: E.id }))
          }, {
            value: j(() => [
              s("span", dv, "Starts in " + A(r(me)(w.value.states.find((E) => E.id === w.value.initial))), 1)
            ]),
            _: 1
          }, 8, ["modelValue", "aria-label", "options"]),
          P[18] || (P[18] = s("span", { class: "work-spacer" }, null, -1)),
          c.value === "Map" ? (n(), f("div", uv, [
            b(r(Z), {
              label: "Fit",
              title: "Fit the map to a readable width",
              text: "",
              severity: "secondary",
              size: "small",
              onClick: P[4] || (P[4] = (E) => h.value?.fit())
            }, {
              icon: j(() => [
                b(r(ue), { icon: "tabler:arrows-maximize" })
              ]),
              _: 1
            }),
            c.value === "Map" ? (n(), K(r(Z), {
              key: 0,
              "aria-label": "Zoom out",
              title: "Zoom out",
              text: "",
              severity: "secondary",
              size: "small",
              onClick: P[5] || (P[5] = (E) => h.value?.zoomOut())
            }, {
              default: j(() => [
                b(r(ue), { icon: "tabler:minus" })
              ]),
              _: 1
            })) : U("", !0),
            c.value === "Map" ? (n(), K(r(Z), {
              key: 1,
              "aria-label": "Zoom in",
              title: "Zoom in",
              text: "",
              severity: "secondary",
              size: "small",
              onClick: P[6] || (P[6] = (E) => h.value?.zoomIn())
            }, {
              default: j(() => [
                b(r(ue), { icon: "tabler:plus" })
              ]),
              _: 1
            })) : U("", !0)
          ])) : U("", !0),
          b(r(Yl), {
            "model-value": c.value,
            "onUpdate:modelValue": le,
            options: ["Map", "List"],
            "allow-empty": !1,
            "aria-label": "Workflow layout"
          }, null, 8, ["model-value"]),
          b(r(Z), {
            label: "New process",
            "aria-label": "New process",
            text: "",
            severity: "secondary",
            onClick: P[7] || (P[7] = (E) => v.value = !0)
          }, {
            icon: j(() => [
              b(r(ue), { icon: "tabler:plus" })
            ]),
            _: 1
          })
        ], 512),
        c.value === "Map" ? (n(), K(Zd, {
          key: 0,
          ref_key: "graph",
          ref: h,
          process: w.value,
          draft: e.draft,
          "fit-on-open": "",
          "selected-state": u.value,
          "selected-transition": I.value,
          onState: te,
          onTransition: M,
          onRemoveTransition: P[8] || (P[8] = (E) => p.value?.removeByShortcut(E)),
          onConnect: Ce,
          onClear: P[9] || (P[9] = (E) => p.value?.close())
        }, null, 8, ["process", "draft", "selected-state", "selected-transition"])) : (n(), K($u, {
          key: 1,
          process: w.value,
          draft: e.draft,
          guards: B.value,
          "selected-state": u.value,
          "selected-transition": I.value,
          counts: Q.value,
          onState: te,
          onTransition: M,
          onRemoveState: P[10] || (P[10] = (E) => V(w.value, E)),
          onRemoveTransition: C
        }, null, 8, ["process", "draft", "guards", "selected-state", "selected-transition", "counts"])),
        b(nv, {
          ref_key: "inspector",
          ref: p,
          process: w.value,
          draft: e.draft,
          "board-id": e.boardId,
          guards: B.value,
          error: i.value,
          "selected-state": u.value,
          "selected-transition": I.value,
          "kind-locked": O.value,
          "inserted-route": R.value,
          "process-counts": Q.value,
          onClose: de,
          onFocusEditor: ce,
          onKind: Ue,
          onConnect: Ce,
          onRemoveState: P[11] || (P[11] = (E) => V(w.value, E)),
          onRemoveTransition: C,
          onValidity: P[12] || (P[12] = (E, T) => l("validity", E, T))
        }, null, 8, ["process", "draft", "board-id", "guards", "error", "selected-state", "selected-transition", "kind-locked", "inserted-route", "process-counts"])
      ], 2)) : (n(), K(r(Z), {
        key: 2,
        label: "New process",
        severity: "secondary",
        outlined: "",
        onClick: P[13] || (P[13] = (E) => v.value = !0)
      }, {
        icon: j(() => [
          b(r(ue), { icon: "tabler:plus" })
        ]),
        _: 1
      })),
      w.value ? (n(), K(Fe, {
        key: 3,
        class: "work-disclosure",
        label: "Advanced workflow settings"
      }, {
        default: j(() => [
          s("div", cv, [
            b(Fe, {
              class: "work-small",
              label: "Technical details"
            }, {
              default: j(() => [...P[19] || (P[19] = [
                s("p", null, [
                  G("Workflow definitions are "),
                  s("code", null, "processes"),
                  G(" in "),
                  s("code", null, "WorkGetSchema"),
                  G(" and "),
                  s("code", null, "WorkApplySchema"),
                  G(".")
                ], -1)
              ])]),
              _: 1
            }),
            s("label", vv, [
              P[20] || (P[20] = G("Workflow name", -1)),
              b(r(Te), {
                modelValue: w.value.name,
                "onUpdate:modelValue": P[14] || (P[14] = (E) => w.value.name = E),
                "aria-label": "Workflow name"
              }, null, 8, ["modelValue"])
            ]),
            ee.value.length ? (n(), f("p", fv, "Some item limits belong to removed states.")) : U("", !0),
            (n(!0), f(Y, null, se(ee.value, (E, T) => (n(), K(r(Z), {
              key: E,
              label: "Clear limit for removed state " + (T + 1),
              severity: "secondary",
              text: "",
              onClick: ($) => delete e.draft.policy.wip[E]
            }, null, 8, ["label", "onClick"]))), 128)),
            b(r(Z), {
              label: "Remove workflow",
              severity: "danger",
              text: "",
              size: "small",
              onClick: P[15] || (P[15] = (E) => N(w.value))
            })
          ])
        ]),
        _: 1
      })) : U("", !0),
      b(Al, {
        visible: v.value,
        "return-focus": e.creationOpener,
        label: "New process",
        onClose: Ve
      }, {
        default: j(() => [
          s("form", {
            class: "work-dialog-box",
            "aria-label": "New process",
            onSubmit: Ne(be, ["stop", "prevent"])
          }, [
            P[22] || (P[22] = s("h2", null, "New process", -1)),
            s("label", mv, [
              P[21] || (P[21] = G("Name", -1)),
              b(r(Te), {
                modelValue: m.value,
                "onUpdate:modelValue": P[16] || (P[16] = (E) => m.value = E),
                "aria-label": "New process name",
                autofocus: "",
                required: ""
              }, null, 8, ["modelValue"])
            ]),
            s("div", pv, [
              b(r(Z), {
                label: "Cancel",
                severity: "secondary",
                outlined: "",
                onClick: Ve
              }),
              b(r(Z), {
                label: "Create process",
                type: "submit",
                disabled: !m.value.trim()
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
    return (t, l) => (n(), f("section", hv, [
      l[2] || (l[2] = s("h3", { class: "work-row-title" }, "Items in changed states", -1)),
      (n(!0), f(Y, null, se(e.removed, ({ process: o, state: d, count: v }) => (n(), f("label", {
        key: o.id + "/" + d.id,
        class: "work-stack work-tight"
      }, [
        G(" Move " + A(a(v)) + " from " + A(r(me)(d)) + " to ", 1),
        b(r(fe), {
          disabled: e.disabled,
          "model-value": o.map?.[d.id],
          "aria-label": "Move items from " + r(me)(d) + " to",
          placeholder: "Choose a state",
          appendTo: "self",
          optionLabel: "label",
          optionValue: "value",
          options: o.states.map((m) => ({ label: r(me)(m), value: m.id })),
          "onUpdate:modelValue": (m) => t.$emit("destination", o, d.id, m)
        }, null, 8, ["disabled", "model-value", "aria-label", "options", "onUpdate:modelValue"])
      ]))), 128)),
      e.renamed.length ? (n(), f("div", bv, [
        (n(!0), f(Y, null, se(e.renamed, ({ process: o, state: d, count: v, name: m }) => (n(), f("p", {
          key: o.id + "/" + d.id
        }, [
          G(A(r(me)(d)) + " becomes ", 1),
          s("strong", null, A(m), 1),
          G(" for " + A(a(v)) + ". ", 1)
        ]))), 128)),
        s("label", yv, [
          b(r(Pt), {
            binary: "",
            "model-value": e.confirmed,
            disabled: e.disabled,
            "onUpdate:modelValue": l[0] || (l[0] = (o) => t.$emit("update:confirmed", o))
          }, null, 8, ["model-value", "disabled"]),
          l[1] || (l[1] = G(" Keep these items in their renamed states ", -1))
        ])
      ])) : U("", !0)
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
    const a = e, t = F(() => a.draft.relation_types ?? []), l = F(() => (a.draft.item_types ?? []).map((y) => ({ value: y.id, label: y.title || Ee(y.id) })));
    function o(y, p, k) {
      k.length ? y[p] = k : delete y[p];
    }
    function d(y, p) {
      if (!/^[a-z][a-z0-9_]{0,39}$/.test(p)) return "Start with a lowercase letter and use only lowercase letters, numbers or underscores.";
      if (y.to_types?.includes(p)) return "This ID is already in use.";
    }
    function v(y, p) {
      o(y, "to_types", [...y.to_types ?? [], p]);
    }
    function m(y) {
      return (y.to_types ?? []).filter((p) => l.value.some((k) => k.value === p));
    }
    function g(y) {
      return (y.to_types ?? []).filter((p) => !l.value.some((k) => k.value === p));
    }
    const i = z(""), c = z(!1);
    function u(y) {
      const p = y.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""), k = (/^[a-z]/.test(p) ? p : "link_" + (p || "new")).slice(0, 40);
      let S = k, w = 2;
      for (; t.value.some((O) => O.id === S); ) {
        const O = "_" + w++;
        S = k.slice(0, 40 - O.length) + O;
      }
      return S;
    }
    function I(y) {
      (a.draft.relation_types ??= []).push({ id: u(y), outward: y, inward: y, cardinality: "many" });
    }
    async function h(y) {
      if (!c.value) {
        c.value = !0, i.value = "";
        try {
          const p = await a.guardRemoval?.("relation_types", y);
          p ? i.value = p : Ta(a.draft, "relation_types", y);
        } finally {
          c.value = !1;
        }
      }
    }
    return (y, p) => (n(), f("section", wv, [
      i.value ? (n(), f("p", $v, A(i.value), 1)) : U("", !0),
      b(Xa, {
        columns: "relations",
        count: t.value.length
      }, {
        default: j(() => [
          (n(!0), f(Y, null, se(t.value, (k, S) => (n(), K(Ya, {
            "route-section": "links",
            "route-id": k.id,
            title: k.outward || r(Ee)(k.id),
            kind: k.symmetric ? "Same both ways" : "Different each way",
            key: S,
            class: "work-stack"
          }, xa({
            actions: j(() => [
              b(r(Z), {
                severity: "secondary",
                text: "",
                disabled: c.value,
                onClick: (w) => h(k.id),
                "aria-label": "Remove link type",
                size: "small"
              }, {
                default: j(() => [
                  b(r(ue), {
                    icon: "tabler:trash",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "onClick"])
            ]),
            default: j(() => [
              s("div", xv, [
                s("label", Cv, [
                  p[0] || (p[0] = G("Shown on this item ", -1)),
                  b(r(Te), {
                    modelValue: k.outward,
                    "onUpdate:modelValue": (w) => k.outward = w,
                    "aria-label": "Shown on this item"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ]),
                k.symmetric ? U("", !0) : (n(), f("label", Sv, [
                  p[1] || (p[1] = G("Shown on the other item ", -1)),
                  b(r(Te), {
                    modelValue: k.inward,
                    "onUpdate:modelValue": (w) => k.inward = w,
                    "aria-label": "Shown on the other item"
                  }, null, 8, ["modelValue", "onUpdate:modelValue"])
                ])),
                s("label", Tv, [
                  p[2] || (p[2] = G("Links allowed ", -1)),
                  b(r(fe), {
                    "model-value": k.cardinality ?? "many",
                    "onUpdate:modelValue": (w) => k.cardinality = w,
                    "aria-label": "Links allowed",
                    appendTo: "self",
                    optionLabel: "label",
                    optionValue: "value",
                    optionDisabled: "disabled",
                    options: [{ label: "One link", value: "one", disabled: !1 }, { label: "Many links", value: "many", disabled: !1 }]
                  }, null, 8, ["model-value", "onUpdate:modelValue"])
                ]),
                s("label", Iv, [
                  b(r(Pt), {
                    modelValue: k.symmetric,
                    "onUpdate:modelValue": (w) => k.symmetric = w,
                    disabled: !!(k.from_types?.length || k.to_types?.length),
                    "aria-label": "Same meaning in both directions",
                    binary: ""
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled"]),
                  p[3] || (p[3] = G("Same meaning in both directions ", -1))
                ])
              ]),
              k.from_types?.length || k.to_types?.length ? (n(), f("p", Dv, " Clear the source and target types to use the same meaning in both directions. ")) : U("", !0),
              k.symmetric ? U("", !0) : (n(), f("div", Uv, [
                p[5] || (p[5] = s("p", { class: "work-muted work-small" }, "Leave either end empty to allow any item type there.", -1)),
                s("div", Av, [
                  b(ht, {
                    label: "Source item types",
                    options: l.value,
                    "model-value": k.from_types,
                    "onUpdate:modelValue": (w) => o(k, "from_types", w)
                  }, null, 8, ["options", "model-value", "onUpdate:modelValue"]),
                  b(ht, {
                    label: "Target item types",
                    options: l.value,
                    "model-value": m(k),
                    "onUpdate:modelValue": (w) => o(k, "to_types", [...w, ...g(k)])
                  }, null, 8, ["options", "model-value", "onUpdate:modelValue"])
                ]),
                b(Fe, {
                  class: "work-disclosure",
                  label: "Peer board target types"
                }, {
                  default: j(() => [
                    p[4] || (p[4] = s("p", { class: "work-muted work-small" }, "Enter a type ID to allow that type from a peer board.", -1)),
                    g(k).length ? (n(), f("div", Ev, [
                      (n(!0), f(Y, null, se(g(k), (w) => (n(), K(r(Z), {
                        key: w,
                        severity: "secondary",
                        text: "",
                        size: "small",
                        label: w + " ×",
                        "aria-label": "Remove target type " + w,
                        onClick: (O) => o(k, "to_types", k.to_types?.filter((R) => R !== w) ?? [])
                      }, null, 8, ["label", "aria-label", "onClick"]))), 128))
                    ])) : U("", !0),
                    b(Ca, {
                      action: "Add target type",
                      label: "Target type ID",
                      maxlength: 40,
                      validate: (w) => d(k, w),
                      onAdd: (w) => v(k, w)
                    }, null, 8, ["validate", "onAdd"])
                  ]),
                  _: 2
                }, 1024)
              ])),
              b(Fe, {
                class: "work-disclosure",
                label: "Advanced link settings"
              }, {
                default: j(() => [
                  s("label", Ov, [
                    p[6] || (p[6] = G("Identifier ", -1)),
                    b(r(Te), {
                      modelValue: k.id,
                      "onUpdate:modelValue": (w) => k.id = w,
                      required: "",
                      pattern: "[a-z][a-z0-9_]*",
                      "aria-label": "Relation ID"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ])
                ]),
                _: 2
              }, 1024),
              s("p", Rv, [
                p[7] || (p[7] = s("strong", null, "This item", -1)),
                G(" " + A(k.outward || "relates to") + " ", 1),
                p[8] || (p[8] = s("strong", null, "another item", -1)),
                !k.symmetric && k.inward && k.inward !== k.outward ? (n(), f("span", Pv, " · reverse: " + A(k.inward), 1)) : U("", !0)
              ])
            ]),
            _: 2
          }, [
            !k.symmetric && k.inward && k.inward !== k.outward ? {
              name: "usage",
              fn: j(() => [
                s("span", Vv, A(k.inward), 1)
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["route-id", "title", "kind"]))), 128)),
          t.value.length ? U("", !0) : (n(), f("p", Nv, "No link types yet. Add one to connect related work.")),
          b(Ca, {
            action: "Add link type",
            label: "Link name",
            onAdd: I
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
}, jv = { class: "kx-settings-group-list" }, Tl = /* @__PURE__ */ he({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    const a = bt();
    return (t, l) => (n(), f("section", {
      class: "kx-settings-group",
      "aria-labelledby": e.title ? r(a) : void 0
    }, [
      e.title ? (n(), f("div", Lv, [
        s("h2", {
          id: r(a),
          class: "kx-settings-group-title"
        }, A(e.title), 9, Bv),
        e.count !== void 0 ? (n(), f("span", zv, A(e.count), 1)) : U("", !0)
      ])) : U("", !0),
      s("div", jv, [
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
}, Yv = { class: "kx-settings-item-actions" }, Xv = ["aria-expanded", "aria-controls", "aria-label"], Zv = ["id", "inert"], Qv = { class: "kx-settings-item-clip" }, _v = { class: "kx-settings-item-body" }, Il = /* @__PURE__ */ he({
  __name: "SettingsItem",
  props: /* @__PURE__ */ Gl({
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
    const a = e, t = Wl(e, "open"), l = Eo(), o = bt(), d = z(t.value);
    return ke(t, (v) => {
      v && (d.value = !0);
    }), (v, m) => (n(), f("article", {
      class: ut(["kx-settings-item", { "kx-settings-item-open": t.value && r(l).default }])
    }, [
      s("div", qv, [
        s("div", Wv, [
          s("div", Gv, [
            s("h3", Kv, A(e.title), 1),
            ze(v.$slots, "status")
          ]),
          e.description ? (n(), f("p", Hv, A(e.description), 1)) : U("", !0),
          r(l).meta ? (n(), f("p", Jv, [
            ze(v.$slots, "meta")
          ])) : U("", !0)
        ]),
        s("div", Yv, [
          r(l).default ? (n(), f("button", {
            key: 0,
            type: "button",
            class: "kx-settings-item-expand",
            "aria-expanded": t.value,
            "aria-controls": r(o),
            "aria-label": (e.expandLabel || "Details") + " " + e.title,
            onClick: m[0] || (m[0] = (g) => t.value = !t.value)
          }, [
            s("span", null, A(e.expandLabel || "Details"), 1),
            b(r(ue), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            })
          ], 8, Xv)) : U("", !0),
          ze(v.$slots, "actions")
        ])
      ]),
      r(l).default ? (n(), K(Kl, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: j(() => [
          d.value || a.keepMounted ? mt((n(), f("div", {
            key: 0,
            id: r(o),
            inert: !t.value,
            class: "kx-settings-item-panel"
          }, [
            s("div", Qv, [
              s("div", _v, [
                ze(v.$slots, "default")
              ])
            ])
          ], 8, Zv)), [
            [Ct, t.value]
          ]) : U("", !0)
        ]),
        _: 3
      })) : U("", !0)
    ], 2));
  }
});
function lo(e) {
  return typeof e.error == "string" ? e.error : e.error?.message;
}
function ef(e, a) {
  const t = lo(e);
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
  if (o.some((d) => d.parked)) return { kind: "reset", status: "Stopped" };
  if (o.some(lo)) return { kind: "degraded", status: "Needs attention" };
}
function af(e, a, t) {
  const l = /* @__PURE__ */ new Map();
  for (const d of e) {
    const v = a(d)?.trim() ?? "", m = l.get(v);
    m ? m.push(d) : l.set(v, [d]);
  }
  const o = [...l].map(([d, v]) => ({
    title: d,
    rows: [...v.filter(t), ...v.filter((m) => !t(m))]
  }));
  return o.length === 1 && o[0].title === "" ? o : o.map((d) => d.title ? d : { ...d, title: "Other" }).sort((d, v) => d.title === "Other" ? 1 : v.title === "Other" ? -1 : d.title.localeCompare(v.title));
}
function Dl(e) {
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
  class: "work-notice work-notice-done",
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
    const t = e, l = a, o = z(""), d = z(""), v = z(""), m = z({}), g = al(ol, void 0), i = z(/* @__PURE__ */ new Set()), c = z({}), u = zo("wc-schema-form"), I = z({}), h = { Enabled: "success", Available: "secondary", "Setting up": "info", "Update pending": "info", "Catching up": "info", "Turns on when applied": "info", "Turns off when applied": "info" }, y = F(() => t.options.map((T) => {
      const $ = Q(T.plugin), L = tf(T, $), D = ee(T.plugin), J = $?.active === !0, ne = D && i.value.has(T.plugin) ? "Needs configuration" : D !== J ? D ? "Turns on when applied" : "Turns off when applied" : L?.status ?? (J ? $.lifecycle.state === "stale" ? "Update pending" : $.lifecycle.state !== "ready" ? "Setting up" : M($) ? "Catching up" : "Enabled" : "Available"), ve = h[ne] ?? (L?.kind === "missing" || L?.kind === "manifest" ? "danger" : "warn"), Ae = T.installed === !1 ? "Unavailable plugin" : T.title || "Unnamed plugin", Re = D && te(T) && L?.kind !== "manifest" && L?.kind !== "missing", He = de(T.plugin).length > 0 && (D || J);
      return { plugin: T, current: $, issue: L, chosen: D, enabled: J, status: ne, severity: ve, title: Ae, configurable: Re, filtered: He, needs: ie(T), usedBy: re(T.plugin) };
    })), p = F(() => af(y.value, (T) => T.plugin.category, (T) => T.enabled)), k = F(() => !!o.value || t.disabled), S = F(() => k.value || t.activationLocked), w = {}, O = F(() => JSON.stringify({
      board_item_types: (t.draft.item_types ?? []).map((T) => ({ value: T.id, label: T.title || Ee(T.id) }))
    }));
    ke(() => y.value.some((T) => T.configurable), (T) => {
      T && u.load();
    }, { immediate: !0 });
    const R = F(() => {
      const T = t.filters;
      return T ? (t.draft.scopes ?? []).filter(($) => !T.some((L) => L.id === $ && t.options.some((D) => D.plugin === L.plugin))) : [];
    }), q = F(() => t.draft.plugins?.filter((T) => !t.options.some(($) => $.plugin === T.use)) ?? []), le = F(() => !t.activationLocked && y.value.some((T) => T.chosen !== T.enabled));
    function X(T) {
      return t.options.find(($) => $.plugin === T)?.title || "Another plugin";
    }
    function ie(T) {
      return T.requires.map(X);
    }
    function re(T) {
      return [
        ...t.pack?.requires.includes(T) ? [t.pack.title] : [],
        ...t.options.filter(($) => $.requires.includes(T) && ee($.plugin)).map(($) => $.title || "Another plugin")
      ];
    }
    function de(T) {
      return (t.filters ?? []).filter(($) => $.plugin === T);
    }
    function ce(T, $) {
      const L = new Set(de(T).map((ne) => ne.id)), D = t.draft.scopes ?? [], J = [...D.filter((ne) => !L.has(ne)), ...$];
      (J.length !== D.length || J.some((ne) => !D.includes(ne))) && (t.draft.scopes = J);
    }
    function te(T) {
      return !!T.config_schema && Jl(T.config_schema).length > 0;
    }
    function M(T) {
      return Object.values(T.projections).some(($) => !$.parked && ($.bootstrapping || $.last_seq < t.schema.as_of));
    }
    function Q(T) {
      return t.schema.plugins?.find(($) => $.plugin === T);
    }
    function B(T) {
      return Q(T)?.active === !0;
    }
    function ee(T) {
      return t.draft.plugins?.some(($) => $.use === T) === !0;
    }
    function be(T, $) {
      return m.value[T] ?? !!$;
    }
    function Ve(T, $) {
      m.value[T] = $, g?.choose("plugins", T, $);
    }
    ke(() => g?.selected.value, (T, $) => {
      for (const [L, D] of [[$, !1], [T, !0]])
        L?.startsWith("plugins/") && (m.value[L.slice(8)] = D);
    }, { immediate: !0 });
    function De(T, $) {
      const L = t.draft.plugins ?? [];
      $ && !ee(T) && (t.draft.plugins = [...L, { use: T }], t.options.some((D) => D.plugin === T && te(D)) && Ve(T, !0)), $ || (t.draft.plugins = L.filter((D) => D.use !== T), delete t.configs[T], i.value.delete(T), l("validity", T, !0), ce(T, []));
    }
    function Ue(T, $) {
      De(T, !1), l("review", $.currentTarget);
    }
    function Ce(T) {
      return t.configs[T] ?? Q(T)?.config ?? w;
    }
    function $e(T, $) {
      v.value = "", t.configs[T] = $;
    }
    function C(T) {
      delete t.configs[T], c.value[T] = (c.value[T] ?? 0) + 1;
    }
    function V(T, $) {
      I.value[T.plugin] = zi(T.config_schema ?? {}, $.errors), N(T.plugin, $.valid);
    }
    function N(T, $) {
      $ ? i.value.delete(T) : i.value.add(T), l("validity", T, $ || !ee(T) || B(T) && !t.configs[T]);
    }
    function x(T) {
      for (const $ of Object.values(Q(T)?.projections ?? {})) {
        const L = lo($);
        if (L) return L;
      }
    }
    async function P(T) {
      await Bo.confirm({
        header: "Reset background updates?",
        message: "The plugin rebuilds its data from current items or replays retained events.",
        acceptLabel: "Reset background updates",
        rejectLabel: "Cancel"
      }) && await E(T);
    }
    async function E(T) {
      if (!k.value) {
        o.value = T, d.value = "", v.value = "";
        try {
          await Yt.configure(t.boardId, T), v.value = "Plugin recovery started.", l("configured");
        } catch ($) {
          d.value = dt($, "Could not recover the plugin.");
        } finally {
          o.value = "";
        }
      }
    }
    return (T, $) => (n(), f("section", lf, [
      d.value ? (n(), f("div", of, A(d.value), 1)) : U("", !0),
      v.value ? (n(), f("p", nf, A(v.value), 1)) : U("", !0),
      le.value ? (n(), f("p", sf, "Plugin changes take effect after you review and apply them.")) : U("", !0),
      !e.options.length && !e.pack ? (n(), f("p", rf, "No installed plugins are visible to you.")) : U("", !0),
      e.pack ? (n(), K(Tl, {
        key: 4,
        title: "Pack",
        count: 1
      }, {
        default: j(() => [
          b(Il, {
            title: e.pack.title,
            description: e.pack.description,
            "expand-label": "Details",
            open: be("pack", !1),
            "onUpdate:open": $[1] || ($[1] = (L) => m.value.pack = L)
          }, xa({
            status: j(() => [
              b(r(Ze), {
                class: "kx-tag-sm work-plugin-state",
                severity: e.pack.outdated ? "info" : "success",
                value: e.pack.outdated ? "Update available" : "Installed"
              }, null, 8, ["severity", "value"])
            ]),
            default: j(() => [
              $[7] || ($[7] = s("p", { class: "work-muted work-small" }, "The pack set up this board’s item types, workflow and views. Turning off a plugin it needs can remove parts of that setup.", -1)),
              b(Fe, {
                class: "work-disclosure work-small",
                label: "Technical details"
              }, {
                default: j(() => [
                  s("dl", df, [
                    s("div", null, [
                      $[4] || ($[4] = s("dt", null, "Pack ID", -1)),
                      s("dd", null, [
                        s("code", null, A(e.pack.id), 1)
                      ])
                    ]),
                    e.pack.version ? (n(), f("div", uf, [
                      $[5] || ($[5] = s("dt", null, "Installed version", -1)),
                      s("dd", null, A(e.pack.version), 1)
                    ])) : U("", !0),
                    $[6] || ($[6] = s("div", null, [
                      s("dt", null, "Pack tools"),
                      s("dd", null, [
                        s("code", null, "WorkPackPlan"),
                        G(", "),
                        s("code", null, "WorkPackApply")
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
                G("Needs " + A(r(Dl)(e.pack.requires.map(X))), 1)
              ]),
              key: "0"
            } : void 0,
            e.pack.outdated ? {
              name: "actions",
              fn: j(() => [
                b(r(Z), {
                  label: "Review update",
                  severity: "secondary",
                  outlined: "",
                  size: "small",
                  disabled: !e.pack.canUpgrade,
                  title: e.pack.upgradeReason,
                  onClick: $[0] || ($[0] = (L) => l("upgrade"))
                }, null, 8, ["disabled", "title"])
              ]),
              key: "1"
            } : void 0
          ]), 1032, ["title", "description", "open"])
        ]),
        _: 1
      })) : U("", !0),
      (n(!0), f(Y, null, se(p.value, (L) => (n(), K(Tl, {
        key: L.title,
        title: L.title || void 0,
        count: L.title ? L.rows.length : void 0
      }, {
        default: j(() => [
          (n(!0), f(Y, null, se(L.rows, ({ plugin: D, current: J, issue: ne, chosen: ve, status: Ae, severity: Re, title: He, configurable: Lt, filtered: yt, needs: Qe, usedBy: Bt }) => (n(), K(Il, {
            key: D.plugin,
            "data-plugin": D.plugin,
            title: He,
            description: D.description,
            "expand-label": Lt || yt ? "Configure" : "Details",
            "keep-mounted": ve,
            open: be(D.plugin, ne),
            "onUpdate:open": (xe) => Ve(D.plugin, xe)
          }, xa({
            status: j(() => [
              b(r(Ze), {
                class: "kx-tag-sm work-plugin-state",
                severity: Re,
                value: Ae
              }, null, 8, ["severity", "value"])
            ]),
            default: j(() => [
              ne ? (n(), K(r(jo), {
                key: 0,
                class: "work-plugin-issue",
                severity: "warn",
                closable: !1
              }, {
                default: j(() => [
                  s("div", pf, [
                    ne.kind === "degraded" ? (n(), f("p", gf, A(x(D.plugin) ?? "A background update reported an error."), 1)) : ne.kind === "reset" ? (n(), f("p", hf, "Background updates stopped" + A(x(D.plugin) ? ": " + x(D.plugin) : "."), 1)) : "cause" in ne && ne.cause ? (n(), f("p", bf, A(ne.cause), 1)) : U("", !0),
                    ne.kind === "configuration" ? (n(), f("p", yf, "Update the settings below, then review and apply your changes.")) : U("", !0),
                    ne.kind === "history" && ne.floor !== void 0 ? (n(), f("p", kf, "Earliest retained event sequence is " + A(ne.floor) + ".", 1)) : U("", !0),
                    ne.kind === "history" ? (n(), f("p", wf, "Ask the plugin maintainer to review the event projection’s start sequence. The plugin needs a declaration that can run with the retained history.")) : U("", !0),
                    s("div", $f, [
                      ne.kind === "setup" && J?.active ? (n(), K(r(Z), {
                        key: 0,
                        label: "Retry setup",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: k.value,
                        onClick: (xe) => E(D.plugin)
                      }, null, 8, ["disabled", "onClick"])) : ne.kind === "provider" || ne.kind === "degraded" ? (n(), K(r(Z), {
                        key: 1,
                        label: "Check again",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        onClick: $[2] || ($[2] = (xe) => l("refresh"))
                      })) : ne.kind === "reset" ? (n(), K(r(Z), {
                        key: 2,
                        label: "Reset background updates",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: k.value,
                        onClick: (xe) => P(D.plugin)
                      }, null, 8, ["disabled", "onClick"])) : ne.kind === "missing" && ve ? (n(), K(r(Z), {
                        key: 3,
                        label: "Review references",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        disabled: S.value,
                        onClick: (xe) => Ue(D.plugin, xe)
                      }, null, 8, ["disabled", "onClick"])) : U("", !0)
                    ])
                  ])
                ]),
                _: 2
              }, 1024)) : U("", !0),
              Lt ? (n(), f("section", {
                key: 1,
                class: "work-stack work-plugin-config",
                "aria-label": He + " settings"
              }, [
                r(u).state.value === "ready" ? (n(), f("wc-schema-form", {
                  key: c.value[D.plugin],
                  class: "work-config-widget",
                  disabled: k.value || void 0,
                  schema: JSON.stringify(D.config_schema),
                  config: JSON.stringify(Ce(D.plugin)),
                  choices: O.value,
                  onConfigChanged: (xe) => $e(D.plugin, r(Ha)(xe)),
                  onValidityChanged: (xe) => V(D, r(Ha)(xe)),
                  onVnodeBeforeUnmount: (xe) => V(D, { valid: !0, errors: {} })
                }, null, 40, xf)) : r(u).state.value === "failed" ? (n(), f("p", Cf, [
                  $[8] || ($[8] = G("The configuration form is unavailable. ", -1)),
                  b(r(Z), {
                    label: "Reload configuration form",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: $[3] || ($[3] = (xe) => r(u).load())
                  })
                ])) : (n(), f("p", Sf, "The configuration form is loading.")),
                s("div", Tf, [
                  b(r(Z), {
                    label: "Restore saved settings",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    disabled: !!o.value || e.disabled,
                    onClick: (xe) => C(D.plugin)
                  }, null, 8, ["disabled", "onClick"])
                ])
              ], 8, Vf)) : U("", !0),
              yt ? (n(), f("section", If, [
                $[9] || ($[9] = s("h4", null, "Filters", -1)),
                $[10] || ($[10] = s("p", { class: "work-muted work-small" }, "Choose which filters people can use to narrow down work on this board.", -1)),
                b(ht, {
                  label: "Available filters",
                  disabled: !!o.value || e.disabled || !ve,
                  options: de(D.plugin).map((xe) => ({ value: xe.id, label: xe.title })),
                  "model-value": e.draft.scopes?.filter((xe) => de(D.plugin).some((Ut) => Ut.id === xe)),
                  "onUpdate:modelValue": (xe) => ce(D.plugin, xe)
                }, null, 8, ["disabled", "options", "model-value", "onUpdate:modelValue"])
              ])) : U("", !0),
              !Lt && !yt && !ne ? (n(), f("p", Df, A(ve ? "This plugin has no settings for this board." : "Turn the plugin on to use it on this board."), 1)) : U("", !0),
              b(Fe, {
                class: "work-disclosure work-small",
                label: "Technical details"
              }, {
                default: j(() => [
                  s("dl", Uf, [
                    s("div", null, [
                      $[11] || ($[11] = s("dt", null, "Plugin ID", -1)),
                      s("dd", null, [
                        s("code", null, A(D.plugin), 1)
                      ])
                    ]),
                    (J?.interface_version ?? D.interface_version) != null ? (n(), f("div", Af, [
                      $[12] || ($[12] = s("dt", null, "Interface version", -1)),
                      s("dd", null, A(J?.interface_version ?? D.interface_version), 1)
                    ])) : U("", !0),
                    J?.version ? (n(), f("div", Ef, [
                      $[13] || ($[13] = s("dt", null, "Active schema version", -1)),
                      s("dd", null, A(J.version), 1)
                    ])) : U("", !0),
                    D.installed ? (n(), f("div", Of, [...$[14] || ($[14] = [
                      s("dt", null, "Configuration tool", -1),
                      s("dd", null, [
                        s("code", null, "WorkConfigurePlugin")
                      ], -1)
                    ])])) : U("", !0),
                    D.tools.length ? (n(), f("div", Rf, [
                      $[15] || ($[15] = s("dt", null, "Plugin tools", -1)),
                      s("dd", null, [
                        (n(!0), f(Y, null, se(D.tools, (xe) => (n(), f("code", {
                          key: xe,
                          class: "work-block"
                        }, A(xe), 1))), 128))
                      ])
                    ])) : U("", !0),
                    (n(!0), f(Y, null, se(J?.projections, (xe, Ut) => (n(), f("div", { key: Ut }, [
                      s("dt", null, A(r(Ee)(Ut)), 1),
                      s("dd", null, A(r(ef)(xe, e.schema.as_of)) + " · Indexed through " + A(xe.last_seq) + " of " + A(e.schema.as_of) + " events.", 1)
                    ]))), 128))
                  ])
                ]),
                _: 2
              }, 1024)
            ]),
            _: 2
          }, [
            Qe.length || Bt.length || ve && I.value[D.plugin] ? {
              name: "meta",
              fn: j(() => [
                Qe.length ? (n(), f("span", cf, "Needs " + A(r(Dl)(Qe)), 1)) : U("", !0),
                Qe.length && Bt.length ? (n(), f("span", vf, " · ")) : U("", !0),
                Bt.length ? (n(), f("span", ff, "Used by " + A(r(Dl)(Bt)), 1)) : U("", !0),
                ve && I.value[D.plugin] ? (n(), f("span", mf, A(I.value[D.plugin]), 1)) : U("", !0)
              ]),
              key: "0"
            } : void 0,
            ne?.kind !== "missing" ? {
              name: "actions",
              fn: j(() => [
                b(r(lt), {
                  "model-value": ve,
                  "aria-label": "Enable " + He,
                  disabled: S.value || !!D.problem && !ve,
                  "onUpdate:modelValue": (xe) => De(D.plugin, xe)
                }, null, 8, ["model-value", "aria-label", "disabled", "onUpdate:modelValue"])
              ]),
              key: "1"
            } : void 0
          ]), 1032, ["data-plugin", "title", "description", "expand-label", "keep-mounted", "open", "onUpdate:open"]))), 128))
        ]),
        _: 2
      }, 1032, ["title", "count"]))), 128)),
      q.value.length ? (n(), K(Tl, {
        key: 5,
        title: "Unavailable",
        count: q.value.length
      }, {
        default: j(() => [
          (n(!0), f(Y, null, se(q.value, (L) => (n(), K(Il, {
            key: L.use,
            title: "Unavailable plugin",
            description: "This board still references a plugin that is no longer installed."
          }, {
            status: j(() => [
              b(r(Ze), {
                class: "kx-tag-sm work-plugin-state",
                severity: "danger",
                value: "Not installed"
              })
            ]),
            actions: j(() => [
              b(r(Z), {
                label: "Review references",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: S.value,
                onClick: (D) => Ue(L.use, D)
              }, null, 8, ["disabled", "onClick"])
            ]),
            _: 2
          }, 1024))), 128))
        ]),
        _: 1
      }, 8, ["count"])) : U("", !0),
      R.value.length ? (n(), K(Fe, {
        key: 6,
        class: "work-settings-card work-disclosure",
        label: "Unavailable query filters"
      }, {
        default: j(() => [
          $[16] || ($[16] = s("p", { class: "work-muted" }, "These filters came from a plugin that is unavailable. Remove one to stop using it on this board.", -1)),
          (n(!0), f(Y, null, se(R.value, (L, D) => (n(), K(r(Z), {
            key: L,
            label: "Remove unavailable filter " + (D + 1),
            severity: "secondary",
            text: "",
            onClick: (J) => e.draft.scopes = e.draft.scopes?.filter((ne) => ne !== L)
          }, null, 8, ["label", "onClick"]))), 128))
        ]),
        _: 1
      })) : U("", !0)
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
    return (a, t) => (n(), f("header", Pf, [
      s("div", Nf, [
        s("h1", null, A(e.title), 1),
        s("p", null, A(e.description), 1)
      ]),
      a.$slots.actions ? (n(), f("div", Mf, [
        ze(a.$slots, "actions")
      ])) : U("", !0)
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
    return (a, t) => (n(), f(Y, null, [
      b(r(Ze), {
        severity: "warn",
        value: "Unsaved changes"
      }),
      b(r(Z), {
        label: "Discard",
        type: "button",
        severity: "secondary",
        outlined: "",
        disabled: e.busy || e.discardDisabled,
        onClick: t[0] || (t[0] = (l) => a.$emit("discard"))
      }, {
        icon: j(() => [
          b(r(ue), {
            icon: "tabler:restore",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["disabled"]),
      b(r(Z), {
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
    const a = e, t = z(!1), l = z(!1), o = z("");
    async function d() {
      const m = a.board;
      if (!(a.busy || l.value)) {
        l.value = !0, o.value = "";
        try {
          const g = await Nt("kickside-share");
          if (a.board.board_id !== m.board_id) return;
          g ? t.value = !0 : o.value = "Sharing is unavailable. Try opening it again.";
        } finally {
          l.value = !1;
        }
      }
    }
    ke(() => a.board.board_id, () => {
      t.value = !1, o.value = "";
    });
    const v = F(() => {
      const m = encodeURIComponent(a.board.board_id);
      return JSON.stringify({
        resource_id: a.board.board_id,
        title: a.board.title,
        access_url: "/api/v1/component-access/grants/" + m,
        share_url: "/api/v1/component-access/share/" + m
      });
    });
    return (m, g) => (n(), f(Y, null, [
      b(r(Z), {
        label: "Share board",
        severity: "secondary",
        outlined: "",
        loading: l.value,
        disabled: e.busy,
        onClick: d
      }, {
        icon: j(() => [
          b(r(ue), {
            icon: "tabler:share",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["loading", "disabled"]),
      o.value ? (n(), f("p", Bf, A(o.value), 1)) : U("", !0),
      t.value ? (n(), f("kickside-share", {
        key: 1,
        config: v.value,
        onClose: g[0] || (g[0] = (i) => t.value = !1),
        onChanged: g[1] || (g[1] = (i) => m.$emit("shared"))
      }, null, 40, zf)) : U("", !0)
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
    const t = e, l = a, o = F(() => t.draft.visibility), d = F(() => (t.draft.fields ?? []).filter((y) => y.form === "text" && (!y.cardinality || y.cardinality === "one") && y.type !== "rollup" && y.index !== "number" && y.config?.case !== "insensitive")), v = F(() => d.value.find((y) => y.code === o.value?.field)?.type !== "option");
    function m(y) {
      if (o.value?.levels.some((p) => p.id === y)) return "This level is already in use.";
    }
    function g(y) {
      o.value?.levels.push({ id: y, holders: [] });
    }
    function i(y) {
      if (!y) {
        delete t.draft.visibility;
        return;
      }
      const p = d.value.find((k) => k.code === y);
      t.draft.visibility = { field: y, levels: (p?.options ?? []).map((k) => ({ id: k.id, holders: [] })) };
    }
    function c(y, p) {
      const k = o.value?.levels.find((S) => S.id === y);
      k && (k.holders = p ?? []);
    }
    function u(y) {
      if (!y || typeof y != "object" || Array.isArray(y)) return !1;
      const p = Object.entries(y);
      if (p.length !== 1) return !1;
      const [k, S] = p[0];
      return ["group", "user", "service", "field"].includes(k) && typeof S == "string" && S.length > 0;
    }
    function I(y) {
      return !!y && typeof y == "object" && "field" in y && typeof y.field == "string" && (!("bypass" in y) || y.bypass === "admin") && "levels" in y && Array.isArray(y.levels) && y.levels.every((p) => !!p && typeof p == "object" && "id" in p && typeof p.id == "string" && p.id.length > 0 && "holders" in p && Array.isArray(p.holders) && p.holders.every(u));
    }
    function h(y) {
      if (y !== void 0 && !I(y)) return "Enter a field and levels with valid holder rules. Omit bypass or set it to admin.";
      t.draft.visibility = y;
    }
    return (y, p) => (n(), f("section", qf, [
      p[6] || (p[6] = s("h3", { class: "work-group-title" }, "Board visibility", -1)),
      p[7] || (p[7] = s("p", { class: "work-small work-muted" }, "Restrict items by their visibility level. People still need access to the board.", -1)),
      s("label", Wf, [
        p[4] || (p[4] = G("Visibility field ", -1)),
        b(r(fe), {
          "aria-label": "Visibility field",
          "model-value": o.value?.field ?? "",
          placeholder: "No additional restriction",
          options: [{ label: "No additional restriction", value: "" }, ...d.value.map((k) => ({ label: r(Je)(k), value: k.code }))],
          optionLabel: "label",
          optionValue: "value",
          appendTo: "self",
          "onUpdate:modelValue": i
        }, null, 8, ["model-value", "options"])
      ]),
      o.value ? (n(), f(Y, { key: 0 }, [
        o.value.levels.length ? (n(), f("div", Gf, [
          (n(!0), f(Y, null, se(o.value.levels, (k, S) => (n(), f("div", {
            key: k.id,
            class: "work-settings-row"
          }, [
            s("div", Kf, [
              s("strong", null, A(d.value.find((w) => w.code === o.value.field)?.options?.find((w) => w.id === k.id)?.label || k.id), 1),
              s("p", Hf, "Level " + A(S + 1), 1)
            ]),
            s("div", Jf, [
              b(Ol, {
                "board-id": e.boardId,
                label: "Who can see these items",
                "model-value": k.holders,
                "onUpdate:modelValue": (w) => c(k.id, w),
                onValidity: p[0] || (p[0] = (w) => l("validity", w))
              }, null, 8, ["board-id", "model-value", "onUpdate:modelValue"])
            ])
          ]))), 128))
        ])) : U("", !0),
        v.value ? (n(), K(Ca, {
          key: o.value.field,
          action: "Add level",
          label: "New visibility level",
          validate: m,
          onAdd: g
        })) : U("", !0),
        s("label", Yf, [
          b(r(lt), {
            "model-value": o.value.bypass === "admin",
            "onUpdate:modelValue": p[1] || (p[1] = (k) => k ? o.value.bypass = "admin" : delete o.value.bypass)
          }, null, 8, ["model-value"]),
          p[5] || (p[5] = G(" Board administrators can see every level ", -1))
        ]),
        b(r(Z), {
          label: "Remove visibility restriction",
          severity: "secondary",
          text: "",
          onClick: p[2] || (p[2] = (k) => delete e.draft.visibility)
        })
      ], 64)) : U("", !0),
      b(Ft, {
        label: "Visibility rules",
        "model-value": o.value,
        shape: "object",
        example: { field: "visibility", levels: [{ id: "internal", holders: [] }], bypass: "admin" },
        commit: h,
        onValidity: p[3] || (p[3] = (k) => l("validity", k))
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
    const a = e, t = z(), l = z([]), o = F(() => t.value?.filter((p) => p.subject_type === "group").length ?? 0), d = F(() => (t.value?.length ?? 0) - o.value), v = F(() => [...t.value ?? []].sort((p, k) => +!!k.owner - +!!p.owner || k.access_mask - p.access_mask).slice(0, 6).map((p) => ({ ...p, permissions: u(p) }))), m = F(() => v.value.map((p) => ({ id: p.subject_id, kind: p.subject_type }))), { error: g, label: i } = Lo(() => a.boardId, m);
    function c(p) {
      return p.full_name || i({ id: p.subject_id, kind: p.subject_type, email: p.email });
    }
    function u(p) {
      return p.owner ? "Owner" : l.value.filter((k) => (p.access_mask & k.bit) === k.bit).map((k) => k.label).join(", ");
    }
    const I = z(!1), h = ia();
    async function y() {
      const p = h();
      I.value = !1;
      try {
        const [{ data: k }, S] = await Promise.all([
          El.get("/api/v1/component-access/grants/" + encodeURIComponent(a.boardId)),
          El.get("/api/v1/components/access-model")
        ]);
        if (!p()) return;
        if (!k?.success || !Array.isArray(k.access)) throw new Error("Grants unavailable");
        const w = k.access;
        t.value = w.filter((O) => O.subject_type === "user" || O.subject_type === "group"), l.value = S.data?.success && Array.isArray(S.data.capabilities) ? S.data.capabilities : [];
      } catch {
        p() && (t.value = void 0, I.value = !0);
      }
    }
    return Hl(() => h()), ke(() => [a.active, a.boardId], () => {
      a.active && y();
    }, { immediate: !0 }), (p, k) => (n(), f("section", Zf, [
      s("section", Qf, [
        s("div", _f, [
          s("div", em, [
            k[1] || (k[1] = s("h3", {
              id: "work-sharing-title",
              class: "work-row-title"
            }, "Members and sharing", -1)),
            t.value ? (n(), f("p", tm, A(d.value) + " " + A(d.value === 1 ? "person" : "people") + " and " + A(o.value) + " " + A(o.value === 1 ? "group" : "groups") + " with direct access", 1)) : U("", !0)
          ]),
          e.board ? (n(), K(jf, {
            key: 0,
            board: e.board,
            busy: e.busy,
            onShared: y
          }, null, 8, ["board", "busy"])) : U("", !0)
        ]),
        v.value.length ? (n(), f("ul", am, [
          (n(!0), f(Y, null, se(v.value, (S) => (n(), f("li", {
            key: S.subject_type + S.subject_id,
            class: "work-settings-row"
          }, [
            b(r(ue), {
              icon: S.subject_type === "group" ? "tabler:users" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            s("strong", lm, A(c(S)), 1),
            S.permissions ? (n(), K(r(Ze), {
              key: 0,
              class: "kx-tag-sm",
              severity: "secondary",
              value: S.permissions
            }, null, 8, ["value"])) : U("", !0)
          ]))), 128))
        ])) : U("", !0),
        r(g) ? (n(), f("p", om, A(r(g)), 1)) : U("", !0),
        t.value && t.value.length > v.value.length ? (n(), f("p", im, " See all " + A(t.value.length) + " people and groups under Share board. ", 1)) : t.value && !t.value.length ? (n(), f("p", nm, "No direct grants yet.")) : I.value ? (n(), f("div", sm, [
          k[2] || (k[2] = s("p", {
            class: "work-spacer work-muted",
            role: "alert"
          }, "Member summary is unavailable.", -1)),
          b(r(Z), {
            label: "Reload members",
            severity: "secondary",
            text: "",
            onClick: y
          })
        ])) : t.value ? U("", !0) : (n(), f("p", rm, "Loading members…"))
      ]),
      b(Fe, {
        class: "work-disclosure work-visibility-disclosure",
        label: e.draft.visibility ? "Advanced · Item visibility rules set" : "Advanced · Item visibility"
      }, {
        default: j(() => [
          b(Xf, {
            "board-id": e.boardId,
            draft: e.draft,
            onValidity: k[0] || (k[0] = (S) => p.$emit("validity", S))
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
    const t = e, l = a, o = z(!1), d = z(!1), v = z(""), m = z(""), g = z(""), i = z(""), c = z(!1), u = z(!1), I = z(""), h = z(""), y = F(() => t.board?.access?.admin === !0), p = bt(), k = bt(), S = z({ title: "", description: "", icon: "", app: "" }), w = F(() => [
      { id: "", title: "Default app" },
      ...t.boardApps ?? [],
      ...t.board?.ui_app && !t.boardApps?.some((M) => M.id === t.board?.ui_app) ? [{ id: t.board.ui_app, title: t.boardApps ? "Unavailable app" : "Configured board app", disabled: !0 }] : []
    ]), O = F(() => w.value.find((M) => M.id === i.value)?.title), R = F(() => !!t.boardApps?.length || !!t.board?.ui_app), q = F(() => ({
      title: t.board?.title ?? "",
      icon: t.board?.icon ?? "",
      description: t.board?.description ?? "",
      app: t.board?.ui_app ?? ""
    }));
    function le() {
      S.value = q.value, v.value = q.value.title, g.value = q.value.icon, m.value = q.value.description, i.value = q.value.app;
    }
    function X() {
      Nt("wc-icon-picker").then((M) => c.value = M);
    }
    function ie() {
      le(), I.value = "", h.value = "", o.value = !0, X();
    }
    const re = F(() => {
      const M = {};
      return v.value.trim() !== S.value.title && (M.title = v.value.trim()), m.value !== S.value.description && (M.description = m.value), g.value !== S.value.icon && (M.icon = g.value), i.value !== S.value.app && (M.ui_app = i.value), M;
    }), de = F(() => (t.detail || o.value) && Object.keys(re.value).length > 0);
    ke(q, () => {
      t.detail && !de.value && le();
    }, { immediate: !0 }), ke(d, (M) => {
      M && X();
    }), ke(y, (M) => {
      M || ce();
    }), ke(de, (M) => l("dirty-change", M));
    function ce() {
      o.value = !1, I.value = "", h.value = "", le();
    }
    async function te() {
      if (!y.value || !t.board || u.value || !v.value.trim()) return;
      const M = re.value;
      if (!Object.keys(M).length) {
        o.value = !1, h.value = "Nothing changed.";
        return;
      }
      u.value = !0, I.value = "";
      try {
        const Q = await Ot.updateBoard(t.board.board_id, M);
        v.value = v.value.trim(), S.value = { title: v.value, description: m.value, icon: g.value, app: i.value }, o.value = !1, h.value = Q.status === "unchanged" ? "Nothing changed." : "Board saved.", l("saved");
      } catch (Q) {
        I.value = dt(Q, "Could not save the board.");
      } finally {
        u.value = !1;
      }
    }
    return (M, Q) => e.detail ? (n(), f("form", {
      key: 0,
      class: "work-board-identity",
      "aria-label": "Edit board details",
      onSubmit: Ne(te, ["prevent"])
    }, [
      s("div", um, [
        s("label", {
          for: r(p),
          class: "work-row-main work-row-title"
        }, "Board name", 8, cm),
        b(r(Te), {
          id: r(p),
          modelValue: v.value,
          "onUpdate:modelValue": Q[0] || (Q[0] = (B) => v.value = B),
          required: "",
          disabled: u.value || !y.value
        }, null, 8, ["id", "modelValue", "disabled"])
      ]),
      s("div", vm, [
        s("div", fm, [
          s("h3", {
            class: "work-row-title",
            id: r(k)
          }, "Board app", 8, mm),
          Q[9] || (Q[9] = s("p", { class: "work-muted work-small" }, "Opens the board from Work navigation.", -1))
        ]),
        b(r(fe), {
          modelValue: i.value,
          "onUpdate:modelValue": Q[1] || (Q[1] = (B) => i.value = B),
          "aria-labelledby": r(k),
          options: w.value,
          placeholder: O.value,
          optionLabel: "title",
          optionValue: "id",
          optionDisabled: "disabled",
          appendTo: "self",
          disabled: u.value || !y.value || !R.value
        }, null, 8, ["modelValue", "aria-labelledby", "options", "placeholder", "disabled"])
      ]),
      ze(M.$slots, "default"),
      b(Fe, {
        open: d.value,
        "onUpdate:open": Q[4] || (Q[4] = (B) => d.value = B),
        class: "work-board-appearance",
        label: "Board description and icon"
      }, {
        default: j(() => [
          s("div", pm, [
            s("label", gm, [
              Q[10] || (Q[10] = G("Description", -1)),
              b(r(sa), {
                modelValue: m.value,
                "onUpdate:modelValue": Q[2] || (Q[2] = (B) => m.value = B),
                rows: "1",
                disabled: u.value || !y.value
              }, null, 8, ["modelValue", "disabled"])
            ]),
            s("div", hm, [
              Q[11] || (Q[11] = s("span", null, "Board icon", -1)),
              c.value ? (n(), f("wc-icon-picker", {
                key: 0,
                value: g.value,
                fallback: "tabler:layout-kanban",
                inert: u.value || !y.value || void 0,
                onSelect: Q[3] || (Q[3] = (B) => g.value = B.detail)
              }, null, 40, bm)) : (n(), f("p", ym, "The icon picker is unavailable."))
            ])
          ])
        ]),
        _: 1
      }, 8, ["open"]),
      de.value || I.value || h.value ? (n(), f("div", km, [
        I.value ? (n(), f("p", wm, A(I.value), 1)) : h.value && !de.value ? (n(), f("p", $m, A(h.value), 1)) : U("", !0),
        de.value ? (n(), f(Y, { key: 2 }, [
          b(r(Z), {
            label: "Save board details",
            type: "submit",
            size: "small",
            disabled: !v.value.trim() || u.value || !y.value,
            loading: u.value
          }, null, 8, ["disabled", "loading"]),
          b(r(Z), {
            label: "Cancel",
            type: "button",
            severity: "secondary",
            text: "",
            size: "small",
            disabled: u.value,
            onClick: ce
          }, null, 8, ["disabled"])
        ], 64)) : U("", !0)
      ])) : U("", !0)
    ], 32)) : (n(), f("div", Vm, [
      o.value ? (n(), f("form", {
        key: 0,
        class: "work-identity-edit",
        "aria-label": "Edit board",
        onClick: Q[8] || (Q[8] = Ne(() => {
        }, ["stop"])),
        onSubmit: Ne(te, ["prevent"])
      }, [
        s("label", xm, [
          Q[12] || (Q[12] = G("Title", -1)),
          b(r(Te), {
            modelValue: v.value,
            "onUpdate:modelValue": Q[5] || (Q[5] = (B) => v.value = B),
            required: "",
            autofocus: "",
            disabled: u.value
          }, null, 8, ["modelValue", "disabled"])
        ]),
        s("label", Cm, [
          Q[13] || (Q[13] = G("Description", -1)),
          b(r(sa), {
            modelValue: m.value,
            "onUpdate:modelValue": Q[6] || (Q[6] = (B) => m.value = B),
            rows: "1",
            disabled: u.value
          }, null, 8, ["modelValue", "disabled"])
        ]),
        s("div", Sm, [
          Q[14] || (Q[14] = s("span", null, "Board icon", -1)),
          c.value ? (n(), f("wc-icon-picker", {
            key: 0,
            value: g.value,
            fallback: "tabler:layout-kanban",
            inert: u.value || void 0,
            onSelect: Q[7] || (Q[7] = (B) => g.value = B.detail)
          }, null, 40, Tm)) : (n(), f("p", Im, "The icon picker is unavailable."))
        ]),
        s("div", Dm, [
          b(r(Z), {
            label: "Save",
            severity: "secondary",
            type: "submit",
            disabled: !v.value.trim() || u.value,
            loading: u.value,
            outlined: ""
          }, {
            icon: j(() => [
              b(r(ue), {
                icon: "tabler:device-floppy",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled", "loading"]),
          b(r(Z), {
            label: "Cancel",
            severity: "secondary",
            disabled: u.value,
            onClick: ce,
            outlined: ""
          }, {
            icon: j(() => [
              b(r(ue), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["disabled"])
        ])
      ], 32)) : (n(), f(Y, { key: 1 }, [
        s("div", Um, [
          s("div", Am, [
            e.board?.icon ? (n(), K(r(ue), {
              key: 0,
              icon: e.board.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : U("", !0),
            (n(), K(Va(e.compact ? "h2" : "h1"), {
              class: ut(e.compact ? "kx-card-name" : "kx-title")
            }, {
              default: j(() => [
                G(A(e.board?.title || "Untitled board"), 1)
              ]),
              _: 1
            }, 8, ["class"]))
          ]),
          e.compact ? ze(M.$slots, "title-end", {}, void 0, void 0, 0) : U("", !0),
          e.compact ? (n(), f("span", Em, [
            y.value ? (n(), K(r(Z), {
              key: 0,
              severity: "secondary",
              text: "",
              size: "small",
              onClick: Ne(ie, ["stop"]),
              "aria-label": "Edit board"
            }, {
              default: j(() => [
                b(r(ue), {
                  icon: "tabler:pencil",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })) : U("", !0),
            ze(M.$slots, "actions")
          ])) : y.value ? (n(), K(r(Z), {
            key: 2,
            severity: "secondary",
            text: "",
            size: "small",
            onClick: Ne(ie, ["stop"]),
            "aria-label": "Edit board"
          }, {
            default: j(() => [
              b(r(ue), {
                icon: "tabler:pencil",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : U("", !0),
          e.compact ? U("", !0) : ze(M.$slots, "title-end", {}, void 0, void 0, 3)
        ]),
        !e.compact && (e.subtitle || e.board?.description) ? (n(), f("p", {
          key: 0,
          class: "kx-head-sub",
          title: e.subtitle || e.board?.description
        }, A(e.subtitle || e.board?.description), 9, Om)) : U("", !0)
      ], 64)),
      I.value ? (n(), f("p", Rm, A(I.value), 1)) : U("", !0),
      h.value ? (n(), f("p", Pm, A(h.value), 1)) : U("", !0)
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
    const a = e, t = bt(), l = {
      comments_per_item: "Comments per item",
      audit: "Change history",
      audit_days: "Change history retention",
      interval_days: "Time-in-state history retention",
      trash_days: "Trash retention",
      tombstone_days: "Deletion record retention"
    }, o = F(() => Object.keys(l).filter((h) => a.draft.policy?.[h] !== void 0));
    function d(h) {
      const y = a.draft.policy?.[h];
      return h === "audit" ? y === "off" ? "Off" : "Track field changes" : h === "comments_per_item" ? y : y === 0 ? h === "audit_days" || h === "interval_days" ? "365 days" : "Clean up immediately" : y === 1 ? "1 day" : y + " days";
    }
    const v = z(), m = z(!1);
    let g = "";
    ke([() => a.active, () => a.board?.board_id, () => a.schema.generation], async ([h, y, p], k, S) => {
      if (!h || !y || g === y + "/" + p) return;
      v.value = void 0, m.value = !1;
      let w = !0;
      S(() => w = !1);
      try {
        const O = await Promise.all(Array.from(
          { length: Math.min(3, Math.max(0, p - 1)) },
          (R, q) => Ot.schema(y, p - q - 1)
        ));
        w && (v.value = O, g = y + "/" + p);
      } catch {
        w && (m.value = !0);
      }
    }, { immediate: !0 });
    function i(h) {
      return JSON.stringify(h, (y, p) => p && typeof p == "object" && !Array.isArray(p) ? Object.fromEntries(Object.entries(p).sort(([k], [S]) => k.localeCompare(S))) : p);
    }
    function c(h, y) {
      if (!y) return ["Initial board setup"];
      const p = h.declaration, k = y.declaration, S = [], w = [
        ["Fields", p.fields, k.fields],
        ["Item types", p.item_types, k.item_types],
        ["Workflow", p.processes, k.processes],
        ["Links", p.relation_types, k.relation_types],
        ["Plugins and filters", [p.plugins, p.scopes], [k.plugins, k.scopes]],
        ["Item visibility", p.visibility, k.visibility],
        ["Board rules", p.policy, k.policy],
        ["Starting pack", h.pack, y.pack],
        ["Item key prefix", h.key_prefix, y.key_prefix]
      ];
      if (i(p.fields) !== i(k.fields)) {
        const R = p.fields?.filter((q) => !k.fields?.some((le) => le.code === q.code)) ?? [];
        R.length === 1 && S.push("Added " + Je(R[0]));
      }
      const O = w.filter(([, R, q]) => i(R) !== i(q)).map(([R]) => R).filter((R) => R !== "Fields" || !S.length);
      return O.length && S.push(O.join(", ") + " updated"), S.length ? S : ["Board setup updated"];
    }
    const u = z(!1), I = F(() => {
      if (!v.value || a.schema.generation < 1) return [];
      const h = [a.schema, ...v.value];
      return h.slice(0, 3).map((y, p) => c(y, h[p + 1]));
    });
    return (h, y) => (n(), f("section", Mm, [
      s("section", Fm, [
        e.board ? (n(), f("div", Lm, [
          y[8] || (y[8] = s("div", { class: "work-row-main" }, [
            s("h3", { class: "work-row-title" }, "Board access"),
            s("p", { class: "work-muted work-small" }, "Give people and groups access to this board.")
          ], -1)),
          s("div", null, [
            b(r(Z), {
              label: "Share board",
              type: "button",
              severity: "secondary",
              outlined: "",
              onClick: y[0] || (y[0] = (p) => h.$emit("share"))
            }, {
              icon: j(() => [
                b(r(ue), {
                  icon: "tabler:share",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })
          ])
        ])) : U("", !0),
        (n(), K(Nm, {
          key: e.board?.board_id,
          board: e.board,
          "board-apps": e.boardApps,
          detail: "",
          onDirtyChange: y[2] || (y[2] = (p) => h.$emit("dirty-change", p)),
          onSaved: y[3] || (y[3] = (p) => h.$emit("saved"))
        }, {
          default: j(() => [
            s("div", Bm, [
              s("div", zm, [
                s("label", {
                  class: "work-row-title",
                  for: r(t)
                }, "Item key prefix", 8, jm),
                s("p", qm, "Shown on items, for example " + A(e.draft.key_prefix || "WORK") + "-1.", 1)
              ]),
              b(r(Te), {
                id: r(t),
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
      s("section", Wm, [
        s("p", Gm, [
          e.board?.open_count !== void 0 && e.board.item_count !== void 0 ? (n(), f("span", Km, A(e.board.open_count) + " open · " + A(e.board.item_count) + " total · ", 1)) : U("", !0),
          G(" " + A(e.packTitle || "No pack installed"), 1),
          e.outdated ? (n(), f("span", Hm, " · Update available")) : U("", !0)
        ]),
        e.packError ? (n(), f("p", Jm, A(e.packError), 1)) : U("", !0),
        e.packError ? (n(), K(r(Z), {
          key: 1,
          label: "Reload packs",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: y[4] || (y[4] = (p) => h.$emit("retry"))
        })) : U("", !0),
        e.packTitle ? e.outdated ? (n(), K(r(Z), {
          key: 3,
          label: "Update pack",
          severity: "secondary",
          outlined: "",
          size: "small",
          disabled: !e.canUpgrade,
          title: e.upgradeReason,
          onClick: y[6] || (y[6] = (p) => h.$emit("upgrade"))
        }, null, 8, ["disabled", "title"])) : U("", !0) : (n(), K(r(Z), {
          key: 2,
          label: "Install pack",
          severity: "secondary",
          outlined: "",
          size: "small",
          disabled: !e.canInstall,
          onClick: y[5] || (y[5] = (p) => h.$emit("install"))
        }, null, 8, ["disabled"]))
      ]),
      e.schema.pack ? (n(), K(Fe, {
        key: 0,
        open: u.value,
        "onUpdate:open": y[7] || (y[7] = (p) => u.value = p),
        class: "work-disclosure work-small",
        label: "Technical details"
      }, {
        default: j(() => [
          u.value ? (n(), f("dl", Ym, [
            s("div", null, [
              y[9] || (y[9] = s("dt", null, "Pack ID", -1)),
              s("dd", null, [
                s("code", null, A(e.schema.pack.id), 1)
              ])
            ]),
            s("div", null, [
              y[10] || (y[10] = s("dt", null, "Pack version", -1)),
              s("dd", null, A(e.schema.pack.version), 1)
            ]),
            y[11] || (y[11] = s("div", null, [
              s("dt", null, "Pack tools"),
              s("dd", null, [
                s("code", null, "WorkPackPlan"),
                G(", "),
                s("code", null, "WorkPackApply")
              ])
            ], -1))
          ])) : U("", !0)
        ]),
        _: 1
      }, 8, ["open"])) : U("", !0),
      b(Fe, {
        class: "work-disclosure",
        label: "Recent setup changes"
      }, {
        default: j(() => [
          I.value.length ? (n(), f("ul", Xm, [
            (n(!0), f(Y, null, se(I.value, (p, k) => (n(), f("li", { key: k }, A(p.join(" · ")), 1))), 128))
          ])) : (n(), f("p", Zm, A(m.value ? "Recent changes are unavailable." : v.value ? "No setup changes yet." : "Loading recent changes…"), 1))
        ]),
        _: 1
      }),
      o.value.length ? (n(), K(Fe, {
        key: 1,
        class: "work-settings-card work-disclosure",
        label: "Advanced · Existing board overrides"
      }, {
        default: j(() => [
          y[12] || (y[12] = s("p", { class: "work-muted" }, "Clear an override to use the Work application default.", -1)),
          s("ul", Qm, [
            (n(!0), f(Y, null, se(o.value, (p) => (n(), f("li", {
              key: p,
              class: "work-row work-wrap"
            }, [
              s("span", _m, A(l[p]) + " · " + A(d(p)), 1),
              b(r(Z), {
                label: "Use default for " + l[p].toLowerCase(),
                disabled: e.disabled,
                size: "small",
                text: "",
                onClick: (k) => delete e.draft.policy[p]
              }, null, 8, ["label", "disabled", "onClick"])
            ]))), 128))
          ])
        ]),
        _: 1
      })) : U("", !0)
    ]));
  }
}), Ge = (e, a) => `${e} → ${a}`, Do = (e, a) => {
  const t = e.fields?.find((l) => l.code === a);
  return t ? Je(t) : "Untitled field";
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
  const t = e.policy ?? {}, l = a.policy ?? {}, o = Object.keys(Uo).flatMap((m) => t[m] === l[m] ? [] : [`${Uo[m]} · ${Ge(Ao(m, t[m]), Ao(m, l[m]))}`]), d = (m) => m ? `${m.limit}${m.hard ? " (hard limit)" : ""}` : "No limit", v = /* @__PURE__ */ new Set([...Object.keys(t.wip ?? {}), ...Object.keys(l.wip ?? {})]);
  for (const m of v) {
    const g = d(t.wip?.[m]), i = d(l.wip?.[m]);
    if (g === i) continue;
    const c = (a.processes ?? []).flatMap((u) => u.states).find((u) => u.id === m) ?? (e.processes ?? []).flatMap((u) => u.states).find((u) => u.id === m);
    o.push(`${me(c)} limit · ${Ge(g, i)}`);
  }
  return o;
}
function ap(e, a, t) {
  const l = e.visibility, o = a.visibility, d = [];
  l?.field !== o?.field && d.push(Ge(
    l ? Do(e, l.field) : "No additional restriction",
    o ? Do(a, o.field) : "No additional restriction"
  ));
  const v = l?.levels ?? [], m = o?.levels ?? [], g = new Set([...v, ...m].map((i) => i.id));
  for (const i of g) {
    const c = v.find((p) => p.id === i), u = m.find((p) => p.id === i);
    if (c && u && JSON.stringify(c.holders) === JSON.stringify(u.holders)) continue;
    const I = (p) => p.fields?.find((k) => k.code === p.visibility?.field)?.options?.find((k) => k.id === i)?.label, h = I(a) || I(e) || Ee(i), y = (p) => p ? p.holders.map(t).join(", ") || "No extra access" : "No level";
    d.push(`${h} · ${Ge(y(c), y(u))}`);
  }
  return l?.bypass !== o?.bypass && d.push(o?.bypass === "admin" ? "Board administrators can see every level." : "Visibility levels now apply to board administrators."), d;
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
  const { what: l, detail: o, to: d } = e, m = `${t?.name || a?.name || "Untitled workflow"} · ${ha[l] ?? "Workflow changed"}`, g = l.startsWith("state.") ? a?.states.find((h) => h.id === o) : void 0, i = l.startsWith("state.") ? t?.states.find((h) => h.id === o) : void 0, c = l.startsWith("transition.") ? a?.transitions?.find((h) => h.id === o) : void 0, u = l.startsWith("transition.") ? t?.transitions?.find((h) => h.id === o) : void 0;
  let I = "";
  if (l === "state.map") I = Ge(me(g), me(t?.states.find((h) => h.id === d)));
  else if (l === "state.name") I = Ge(me(g), me(i));
  else if (l === "state.kind") I = `${me(i)} · ${Ge(Ja(g?.kind), Ja(i?.kind))}`;
  else if (l === "state.category" && g && i) I = `${me(i)} · ${Ge(Mt(g.category), Mt(i.category))}`;
  else if (i || g) I = me(i ?? g);
  else if (l === "transition.name" && c && u) I = Ge(Ke(c), Ke(u));
  else if (u && c && u.to !== c.to) {
    const h = me(a?.states.find((p) => p.id === c.to)), y = me(t?.states.find((p) => p.id === u.to));
    return { title: m, details: [Ke(u), `Destination changes from ${h} to ${y}.`] };
  } else if (l === "transition.add" && u && t) {
    const h = u.from === "any" ? "Any state" : u.from.map((p) => me(t.states.find((k) => k.id === p))).join(", "), y = me(t.states.find((p) => p.id === u.to));
    return { title: m, details: [Ke(u), Ge(h, y), ...u.auto ? ["Runs automatically."] : []] };
  } else u ? I = Ke(u) : c ? I = Ke(c) : l === "initial" ? I = Ge(me(a?.states.find((h) => h.id === a.initial)), me(t?.states.find((h) => h.id === t.initial))) : l === "name" && (I = Ge(a?.name || "Untitled workflow", t?.name || "Untitled workflow"));
  return { title: m, details: I ? [I] : [] };
}
function op(e, a, t, l) {
  const { code: o, what: d, detail: v } = e;
  if (o === "schema" || d === "visibility.remove")
    return d === "policy" ? { title: "Board limits and defaults", details: tp(a, t) } : d.startsWith("visibility") ? { title: "Who can see items", details: ap(a, t, l) } : d === "key_prefix" ? { title: "Item key prefix", details: [Ge(a.key_prefix ?? "Default", t.key_prefix ?? "Default")] } : { title: { plugins: "Board plugins changed", scopes: "Saved query filters changed", "rollup.recompute": "Calculated totals will update" }[d] ?? "Board settings changed", details: [] };
  if (o.startsWith("process ")) {
    const u = o.slice(8);
    return lp(e, a.processes?.find((I) => I.id === u), t.processes?.find((I) => I.id === u));
  }
  if (o.startsWith("item_type ")) {
    const u = o.slice(10), I = a.item_types?.find((p) => p.id === u), h = t.item_types?.find((p) => p.id === u);
    return { title: `${h?.title || I?.title || "Item type"} · ${ha[d] ?? "Item type changed"}`, details: d === "title" ? [Ge(I?.title || "Untitled item type", h?.title || "Untitled item type")] : [] };
  }
  if (o.startsWith("relation ")) {
    const u = o.slice(9), I = a.relation_types?.find((p) => p.id === u), h = t.relation_types?.find((p) => p.id === u), y = d === "label" ? [Ge([I?.outward, I?.inward].filter(Boolean).join(" / "), [h?.outward, h?.inward].filter(Boolean).join(" / "))] : [];
    return { title: `${h?.outward || I?.outward || "Link type"} · ${ha[d] ?? "Link type changed"}`, details: y };
  }
  const m = t.fields?.find((u) => u.code === o), g = a.fields?.find((u) => m?.id !== void 0 ? u.id === m.id : u.code === (d.startsWith("renamed from ") ? d.slice(13) : o)), i = m ?? g;
  if (!i) return { title: ha[d] ?? "Board settings changed", details: [] };
  const c = `${Je(i)} · ${d.startsWith("renamed from ") ? "Field key" : ha[d] ?? "Field settings changed"}`;
  if (d.startsWith("options.")) {
    const u = g?.options ?? [], I = m?.options ?? [], h = u.findIndex((O) => O.id === v), y = I.findIndex((O) => O.id === v), p = u[h], k = I[y], S = k?.label || p?.label || "Untitled choice", w = p && k && p.label !== k.label ? [] : [S];
    if (p && k) {
      p.label !== k.label && w.push(Ge(p.label || "Untitled choice", k.label || "Untitled choice")), p.category !== k.category && w.push(`Category · ${Ge(p.category ? Mt(p.category) : "None", k.category ? Mt(k.category) : "None")}`);
      const O = p.order ?? h + 1, R = k.order ?? y + 1;
      O !== R && w.push(`Order · ${Ge(O, R)}`), p.color !== k.color && w.push(`Color · ${Ge(p.color ?? "Default", k.color ?? "Default")}`);
    }
    return { title: c, details: w };
  }
  return d === "title" && g && m ? { title: c, details: [Ge(Je(g), Je(m))] } : { title: c, details: [] };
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
    const a = e, t = {}, l = F(() => a.original ?? t), o = F(() => a.declaration ?? t), d = F(() => (a.plugins ?? []).flatMap((O) => {
      if (!O.config_schema) return [];
      const R = a.pluginConfigs?.[O.plugin], q = !l.value.plugins?.some((X) => X.use === O.plugin) && o.value.plugins?.some((X) => X.use === O.plugin);
      if (!R && !q) return [];
      const le = Jl(O.config_schema).map((X) => {
        const ie = R?.[X.key], re = X.schema.items;
        if (Array.isArray(ie) && re && typeof re == "object" && re["x-choices"] === "board_item_types") {
          const de = ie.map((ce) => o.value.item_types?.find((te) => te.id === ce)?.title || Ee(String(ce)));
          return { title: X.title, value: de.join(", ") || "Uses default" };
        }
        return ie === void 0 ? { title: X.title, value: "Uses default" } : X.schema.writeOnly || X.schema.format === "password" || typeof ie == "object" ? { title: X.title, value: "Set" } : { title: X.title, value: typeof ie == "boolean" ? ie ? "On" : "Off" : String(ie) };
      });
      return le.length ? [{ id: O.plugin, title: O.title || O.plugin, fields: le }] : [];
    })), v = F(() => (o.value.processes ?? []).flatMap((O) => O.states.flatMap((R) => {
      const q = R.run?.flow_ref;
      return q ? [{ key: O.id + ":" + R.id, process: O.name || "Untitled process", state: me(R), reference: q }] : [];
    }))), m = z(/* @__PURE__ */ new Map());
    ke(v, async (O, R, q) => {
      const le = /* @__PURE__ */ new Map();
      m.value = le;
      let X = !0;
      q(() => X = !1), await Promise.all([...new Set(O.map((ie) => ie.reference.id))].map(async (ie) => {
        try {
          const re = (await jl.title(ie))?.trim();
          X && re && !ji(re) && m.value.set(ie, re);
        } catch {
          X && m.value.set(ie, "Flow title unavailable");
        }
      }));
    }, { immediate: !0 });
    const g = F(() => [l.value, o.value].flatMap((O) => (O.visibility?.levels ?? []).flatMap((R) => R.holders.flatMap((q) => "group" in q ? [{ kind: "group", id: q.group }] : "user" in q ? [{ kind: "user", id: q.user }] : [])))), i = Lo(() => a.boardId ?? "", g);
    function c(O) {
      if ("user" in O) return i.label({ kind: "user", id: O.user });
      if ("group" in O) return i.label({ kind: "group", id: O.group });
      if ("field" in O) {
        const R = o.value.fields?.find((q) => q.code === O.field) ?? l.value.fields?.find((q) => q.code === O.field);
        return R ? Je(R) : "People from a field";
      }
      return "Service";
    }
    const u = (O) => O.map((R) => {
      const q = op(R, l.value, o.value, c);
      if (R.what === "plugins") {
        const le = new Set(l.value.plugins?.map((ie) => ie.use)), X = new Set(o.value.plugins?.map((ie) => ie.use));
        for (const ie of a.plugins ?? [])
          le.has(ie.plugin) !== X.has(ie.plugin) && q.details.push((X.has(ie.plugin) ? "Enable " : "Turn off ") + (ie.title || "an available plugin"));
      }
      if (R.what === "plugin.config") {
        const le = a.plugins?.find((X) => X.plugin === R.code);
        return { change: R, title: (le?.title || "Plugin") + " settings changed", details: [] };
      }
      return { change: R, ...q };
    }), I = F(() => u(a.plan?.changes.filter((O) => O.class !== "refused" && O.what !== "field.remove") ?? [])), h = F(() => u(a.plan?.refused.filter((O) => O.what !== "field.remove") ?? [])), y = F(() => {
      const O = a.plan?.migration;
      return !O || !h.value.length ? O : h.value.every((R) => R.change.what === "options.remove") ? "Add a new field with the choices you want to keep. Copy existing values into it before removing the old field." : h.value.every((R) => R.change.what === "state.remove") ? "Choose where existing items should move before removing their state." : O;
    }), p = {
      unchanged: ["No changes", "secondary"],
      cosmetic: ["Labels or settings", "secondary"],
      additive: ["New definitions", "success"],
      semantic: ["Affects existing items", "warn"],
      refused: ["Blocked", "danger"],
      initial: ["First setup", "secondary"]
    }, k = (O) => p[O]?.[0] ?? "Review needed", S = (O) => p[O]?.[1] ?? "secondary";
    function w(O) {
      const { detail: R, ...q } = O;
      return ll(O.what === "invalid" || O.what.startsWith("views.") || O.what.startsWith("automation") ? O : q);
    }
    return (O, R) => e.plan ? (n(), f("section", ip, [
      !e.plan.changes.length && !e.plan.refused.length && !e.configCount && !e.packReview ? (n(), f("p", np, "No changes to apply.")) : (n(), f(Y, { key: 1 }, [
        s("header", sp, [
          R[0] || (R[0] = s("h3", null, "Impact on this board", -1)),
          b(r(Ze), {
            class: "kx-tag-sm",
            severity: S(e.plan.class)
          }, {
            default: j(() => [
              G(A(k(e.plan.class)), 1)
            ]),
            _: 1
          }, 8, ["severity"])
        ]),
        s("p", rp, A(r(qi)[e.plan.class] || "Review the changes below."), 1),
        d.value.length ? (n(), f("section", dp, [
          R[1] || (R[1] = s("h3", null, "Plugin configuration", -1)),
          (n(!0), f(Y, null, se(d.value, (q) => (n(), f("div", {
            key: q.id
          }, [
            s("strong", null, A(q.title), 1),
            (n(!0), f(Y, null, se(q.fields, (le) => (n(), f("p", {
              key: le.title
            }, A(le.title) + " · " + A(le.value), 1))), 128))
          ]))), 128))
        ])) : U("", !0),
        y.value ? (n(), f("p", up, A(y.value), 1)) : e.follows.length ? (n(), f("p", cp, "Existing items in " + A(e.follows.join(", ")) + " will follow the updated workflow.", 1)) : U("", !0),
        v.value.length ? (n(), f("section", vp, [
          R[2] || (R[2] = s("h3", null, "Flow bindings", -1)),
          (n(!0), f(Y, null, se(v.value, (q) => (n(), f("p", {
            key: q.key
          }, [
            G(A(q.process) + " / " + A(q.state) + " · ", 1),
            s("strong", null, A(m.value.get(q.reference.id) ?? "Published Flow") + " · v" + A(q.reference.version), 1)
          ]))), 128)),
          R[3] || (R[3] = s("p", { class: "work-muted work-small" }, "New entries use these exact published versions. Before replacing a binding, stop new entries, let existing runs and deliveries finish, pause the old launcher, save, then resume entries.", -1))
        ])) : U("", !0),
        ze(O.$slots, "default"),
        h.value.length ? (n(), f("h3", fp, "Blocked changes")) : U("", !0),
        (n(!0), f(Y, null, se(h.value, (q, le) => (n(), K(r(jo), {
          key: le,
          severity: "error",
          role: "alert"
        }, {
          default: j(() => [
            s("strong", null, A(q.title), 1),
            (n(!0), f(Y, null, se(q.details, (X, ie) => (n(), f("p", { key: ie }, A(X), 1))), 128)),
            s("p", null, A(w(q.change)), 1),
            b(Fe, {
              class: "work-small",
              label: "Technical details"
            }, {
              default: j(() => [
                s("code", null, A(q.change.what), 1)
              ]),
              _: 2
            }, 1024)
          ]),
          _: 2
        }, 1024))), 128)),
        I.value.length ? (n(), f("table", mp, [
          R[4] || (R[4] = s("thead", null, [
            s("tr", null, [
              s("th", { scope: "col" }, "Change"),
              s("th", { scope: "col" }, "Impact")
            ])
          ], -1)),
          s("tbody", null, [
            (n(!0), f(Y, null, se(I.value, (q, le) => (n(), f("tr", { key: le }, [
              s("td", null, [
                s("strong", null, A(q.title), 1),
                (n(!0), f(Y, null, se(q.details, (X, ie) => (n(), f("p", { key: ie }, A(X), 1))), 128)),
                q.change.count ? (n(), f("p", pp, A(q.change.count) + " " + A(q.change.count === 1 ? "item" : "items"), 1)) : U("", !0)
              ]),
              s("td", null, [
                b(r(Ze), {
                  class: "kx-tag-sm",
                  severity: S(q.change.class)
                }, {
                  default: j(() => [
                    G(A(k(q.change.class)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ])
            ]))), 128))
          ])
        ])) : U("", !0)
      ], 64))
    ])) : U("", !0);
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
    const t = e, l = a, o = F(() => [
      { label: "Saved views", entries: t.plan.views?.map((c) => ({ id: c.id, name: c.title || c.id })) },
      { label: "Automations", entries: t.plan.automations?.map((c) => ({ id: c.id, name: c.id })) },
      { label: "Traits", entries: t.plan.traits?.map((c) => ({ id: c, name: c })) },
      { label: "Required plugins", entries: t.plan.plugins?.map((c) => ({ id: c, name: t.plugins?.find((u) => u.plugin === c)?.title || c })) }
    ].filter((c) => c.entries?.length));
    function d(c) {
      return t.original.processes?.find((u) => u.id === c)?.name || Ee(c);
    }
    function v(c) {
      const [u, ...I] = c.split("."), h = I.join(".");
      return u === "processes" ? d(h) : u === "fields" ? t.original.fields?.find((y) => y.code === h)?.title || Ee(h) : u === "item_types" ? t.original.item_types?.find((y) => y.id === h)?.title || Ee(h) : Ee(u);
    }
    function m(c) {
      return JSON.stringify(c ?? null, null, 2);
    }
    function g(c, u) {
      (t.request.resolutions ??= {})[c] = u, l("change");
    }
    function i(c, u, I) {
      ((t.request.maps ??= {})[c] ??= {})[u] = I, l("change");
    }
    return (c, u) => (n(), f(Y, null, [
      s("section", hp, [
        u[1] || (u[1] = s("h3", null, "Pack resources", -1)),
        s("p", null, [
          u[0] || (u[0] = G("Target version ", -1)),
          s("strong", null, A(e.plan.version), 1)
        ]),
        o.value.length ? (n(), f("p", bp, "Resources included in this plan.")) : U("", !0),
        (n(!0), f(Y, null, se(o.value, (I) => (n(), f("div", {
          key: I.label
        }, [
          s("h4", null, A(I.label), 1),
          s("ul", null, [
            (n(!0), f(Y, null, se(I.entries, (h) => (n(), f("li", {
              key: h.id
            }, A(h.name), 1))), 128))
          ])
        ]))), 128))
      ]),
      e.plan.conflicts.length ? (n(), f("section", yp, [
        u[4] || (u[4] = s("h3", null, "Local edits conflict", -1)),
        u[5] || (u[5] = s("p", { class: "work-muted work-small" }, "Choose which declaration to keep for each conflict, then review again.", -1)),
        (n(!0), f(Y, null, se(e.plan.conflicts, (I) => (n(), f("div", {
          key: I.path,
          class: "work-stack work-tight"
        }, [
          s("label", kp, [
            G(A(v(I.path)), 1),
            b(r(fe), {
              "model-value": e.request.resolutions?.[I.path],
              "aria-label": "Resolution for " + v(I.path),
              disabled: e.disabled,
              appendTo: "self",
              placeholder: "Choose a resolution",
              optionLabel: "label",
              optionValue: "value",
              options: [{ label: "Keep local edits", value: "local" }, { label: "Use pack changes", value: "incoming" }],
              "onUpdate:modelValue": (h) => g(I.path, h)
            }, null, 8, ["model-value", "aria-label", "disabled", "onUpdate:modelValue"])
          ]),
          b(Fe, {
            class: "work-json-disclosure",
            label: "Compare declarations"
          }, {
            default: j(() => [
              s("div", wp, [
                s("section", null, [
                  u[2] || (u[2] = s("h4", null, "Local edits", -1)),
                  s("pre", $p, A(m(I.local_value)), 1)
                ]),
                s("section", null, [
                  u[3] || (u[3] = s("h4", null, "Pack changes", -1)),
                  s("pre", Vp, A(m(I.incoming)), 1)
                ])
              ])
            ]),
            _: 2
          }, 1024)
        ]))), 128))
      ])) : U("", !0),
      Object.keys(e.plan.maps).length ? (n(), f("section", xp, [
        u[6] || (u[6] = s("h3", null, "Required state maps", -1)),
        u[7] || (u[7] = s("p", { class: "work-muted work-small" }, "Review the proposed destinations for existing items. Each destination is editable.", -1)),
        (n(!0), f(Y, null, se(e.plan.maps, (I, h) => (n(), f("div", {
          key: h,
          class: "work-stack"
        }, [
          s("h4", null, A(d(h)), 1),
          (n(!0), f(Y, null, se(I, (y, p) => (n(), f("label", {
            key: p,
            class: "work-stack work-tight work-pack-review-field"
          }, [
            G("Move items from " + A(r(me)(e.original.processes?.find((k) => k.id === h)?.states.find((k) => k.id === p))), 1),
            b(r(fe), {
              "model-value": e.request.maps?.[h]?.[p],
              "aria-label": "Move items from " + r(me)(e.original.processes?.find((k) => k.id === h)?.states.find((k) => k.id === p)),
              disabled: e.disabled,
              appendTo: "self",
              optionLabel: "label",
              optionValue: "value",
              options: e.plan.declaration.processes?.find((k) => k.id === h)?.states.map((k) => ({ label: r(me)(k), value: k.id })) ?? [],
              "onUpdate:modelValue": (k) => i(h, p, k)
            }, null, 8, ["model-value", "aria-label", "disabled", "options", "onUpdate:modelValue"])
          ]))), 128))
        ]))), 128))
      ])) : U("", !0)
    ], 64));
  }
});
function Sp(e) {
  const { schema: a, configs: t, busy: l } = e, { packs: o, loading: d, error: v, load: m, reset: g } = Wi(), i = F(() => o.value.filter(Gi)), c = F(() => o.value.map(Ki)), u = z(!1), I = z(""), h = F(() => c.value.find((T) => T.id === I.value && !T.disabled)), y = z(), p = z(), k = z(), S = z(!1), w = z(""), O = z(), R = z(""), q = F(() => O.value?.result), le = F(() => !!q.value && q.value.status !== "done"), X = F(() => !!y.value || e.schemaDirty()), ie = F(() => !l.value && !X.value && !e.migrationPending() && !le.value), re = F(() => S.value ? p.value : void 0), de = F(() => !!re.value && !!k.value && JSON.stringify(k.value.request) === JSON.stringify(y.value)), ce = F(() => e.canReview() && !e.migrationPending() && !l.value && de.value && re.value?.class !== "refused" && !re.value?.refused.length && p.value?.conflicts.every((T) => !!y.value?.resolutions?.[T.path])), te = F(() => i.value.find((T) => T.id === y.value?.pack)?.plugins.filter((T) => !a.value?.plugins?.some(($) => $.plugin === T.plugin && $.active)).map((T) => ({ use: T.plugin })) ?? []), M = F(() => i.value.find((T) => T.id === a.value?.pack?.id)?.title || "Installed pack"), Q = F(() => i.value.find((T) => T.id === a.value?.pack?.id)), B = F(() => !v.value && !!a.value?.outdated && c.value.some((T) => T.id === a.value?.pack?.id && !T.disabled)), ee = F(() => v.value ? "Reload packs to check available upgrades." : le.value ? "Finish the current pack installation before upgrading." : B.value ? X.value ? "Discard the current draft before upgrading." : e.migrationPending() ? "Finish the current migration before upgrading." : l.value ? "Wait for the current request to finish." : void 0 : "Install an available version of this pack to upgrade."), be = ia();
  function Ve() {
    k.value = void 0;
  }
  function De() {
    be(), Ve(), S.value = !1;
  }
  function Ue() {
    y.value = void 0, p.value = void 0, De();
  }
  function Ce() {
    Ue(), g(), O.value = void 0, R.value = "";
  }
  function $e() {
    w.value = "";
  }
  ke(t, (T) => {
    y.value && (Object.keys(T).length ? y.value.plugin_configs = aa(T) : delete y.value.plugin_configs);
  }, { deep: !0, flush: "sync" });
  async function C() {
    if (!y.value || l.value || !e.canReview()) return;
    const T = be(), $ = aa(y.value), L = JSON.stringify(y.value);
    l.value = !0, $e(), e.clearSaved();
    try {
      const D = await Hi($, (J) => Yt.packPlan(e.boardId(), J));
      if (!T() || L !== JSON.stringify(y.value)) return;
      p.value = D.plan, S.value = !0, y.value = D.request, k.value = { request: aa(D.request), key: crypto.randomUUID() };
    } catch (D) {
      T() && (Ve(), w.value = dt(D, "Could not review the pack."));
    } finally {
      l.value = !1;
    }
  }
  async function V() {
    if (!a.value?.pack || !ie.value || !B.value) return;
    const T = i.value.find(($) => $.id === a.value?.pack?.id);
    T && (y.value = fo(T, a.value.generation), e.openReview(), await C());
  }
  async function N() {
    const T = i.value.find(($) => $.id === I.value);
    !a.value || !T || !h.value || !ie.value || d.value || (y.value = fo(T, a.value.generation), u.value = !1, e.openReview(), await C());
  }
  async function x(T, $, L) {
    const D = e.boardId(), J = await Yt.packApply(D, T, $);
    e.boardId() === D && (O.value = { request: T, key: $, result: J, draft: L }, await e.applied(J.generation, L));
  }
  async function P() {
    if (!ce.value || !k.value) return !1;
    l.value = !0, $e();
    try {
      return await x(aa(k.value.request), k.value.key, e.draftSnapshot()), !0;
    } catch (T) {
      return w.value = dt(T, "Could not apply the pack upgrade."), !1;
    } finally {
      l.value = !1;
    }
  }
  async function E() {
    const T = O.value;
    if (!(!T || !le.value || l.value || !e.authorized())) {
      l.value = !0, R.value = "";
      try {
        await x(T.request, T.key, T.draft);
      } catch ($) {
        R.value = dt($, "Could not continue the pack installation.");
      } finally {
        l.value = !1;
      }
    }
  }
  return {
    choices: c,
    loading: d,
    error: v,
    load: m,
    installing: u,
    installPack: I,
    installChoice: h,
    canManage: ie,
    title: M,
    installed: Q,
    upgradeAvailable: B,
    upgradeReason: ee,
    request: y,
    preview: p,
    plan: re,
    reviewError: w,
    isReviewed: de,
    canApply: ce,
    plugins: te,
    result: q,
    inProgress: le,
    operationError: R,
    install: N,
    upgrade: V,
    review: C,
    apply: P,
    continueInstallation: E,
    changed: Ve,
    invalidate: De,
    clearReviewError: $e,
    clear: Ue,
    reset: Ce
  };
}
const Tp = { class: "work-section-layout" }, Ip = { class: "kx-main" }, Dp = ["aria-label"], Up = {
  key: 1,
  class: "kx-err work-alert-actions"
}, Ap = { role: "alert" }, Ep = {
  key: 2,
  class: "work-notice work-notice-done",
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
    const t = e, l = a, o = dn(), d = bt(), v = z();
    let m, g = "";
    const i = () => JSON.stringify([kt.value, Ue.value, oe.request, [...xe.value]]), c = F(() => ({
      value: "all-boards",
      label: t.embedded ? "All boards" : "Back to board",
      icon: t.embedded ? "tabler:table" : "tabler:layout-kanban"
    })), u = z();
    ke(u, (H) => {
      t.focusBack && H?.$el.querySelector(".kx-settings-rail-item")?.focus();
    }, { flush: "post", once: !0 });
    const I = [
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
    ], h = z("General"), y = {
      General: "general",
      "Item types": "items",
      Fields: "fields",
      Links: "links",
      Workflow: "workflow",
      Access: "access",
      Plugins: "plugins"
    }, p = z("");
    function k(H, W = "") {
      h.value = H, p.value = W ? y[H] + "/" + W : "";
    }
    function S(H, W = "") {
      k(H, W), t.route !== void 0 && l("navigate", [y[H], ...W ? [encodeURIComponent(W)] : []].join("/"));
    }
    function w(H, W, _) {
      if (t.route === void 0 || y[h.value] !== H || !_ && p.value !== H + "/" + W) return;
      const we = ee.value?.declaration;
      (H === "items" ? we?.item_types?.some((Oe) => Oe.id === W) : H === "fields" ? we?.fields?.some((Oe) => Oe.code === W) : H === "links" ? we?.relation_types?.some((Oe) => Oe.id === W) : H === "plugins" ? Ce.value?.schema_options.plugins.some((Oe) => Oe.plugin === W) : H === "workflow" && we?.processes?.some((Oe) => Oe.states.some((Pe) => Oe.id + ".state." + Pe.id === W) || Oe.transitions?.some((Pe) => Oe.id + ".transition." + Pe.id === W))) && S(h.value, _ ? W : "");
    }
    Po(ol, { selected: p, choose: w });
    function O(H) {
      if (H === c.value.value) {
        bi();
        return;
      }
      (H === "General" || I.some((W) => W.items.some((_) => _.value === H))) && S(H);
    }
    async function R() {
      S("Access"), await gt(), v.value?.focus();
    }
    const q = {
      General: "Manage the board name, item key prefix and app.",
      "Item types": "Choose the fields, parent relationships and workflow for each kind of work.",
      Fields: "Choose what information people can capture on items.",
      Links: "Configure link types and how they appear on related items.",
      Workflow: "Select a state or transition to edit how work moves.",
      Access: "Who can use this board?",
      Plugins: "Choose which plugins this board uses."
    }, le = z(""), X = z();
    function ie(H, W, _) {
      _.currentTarget instanceof HTMLElement && (X.value = { section: H, type: W, opener: _.currentTarget }, H === "Fields" && (le.value = W.id), S(H));
    }
    function re(H) {
      const W = X.value;
      if (!W) return;
      H !== void 0 && (W.type.process = H);
      const _ = W.type.id, we = ee.value?.declaration.item_types?.some((Ye) => Ye.id === _);
      S("Item types", we ? _ : ""), X.value = void 0, W.section === "Fields" && gt(() => W.opener.focus());
    }
    const de = z(!1), ce = z(""), te = z();
    ke(h, (H) => {
      v.value?.scrollTo({ top: 0 }), X.value && H !== X.value.section && (X.value = void 0);
    });
    function M() {
      de.value = !1, ce.value = "", oe.clearReviewError(), Oa.value = !1, Re.value = !1;
    }
    async function Q(H) {
      ul.value && (!mi() || xe.value.size || (te.value = H, de.value = !0, Ra()));
    }
    const B = z(/* @__PURE__ */ new Set(["General"]));
    ke(h, (H) => B.value.add(H));
    const ee = z(), be = z(), Ve = z(), De = z({}), Ue = z({}), Ce = z(), $e = z(!1), C = z(!0), V = z(!1), N = z(""), x = z(""), P = F(() => De.value.processes ?? []), E = F(() => $e.value && ee.value ? [
      { heading: Ve.value?.title || "Board settings", items: [{ value: "General", label: "General", icon: "tabler:settings" }] },
      ...I
    ] : []), T = z(), $ = z(!1), L = ia();
    async function D(H) {
      if (!H) return;
      const W = L();
      $.value = !1;
      try {
        const _ = await Ot.stateCounts(H);
        W() && (T.value = _);
      } catch {
        W() && ($.value = !0, T.value = void 0);
      }
    }
    ke(h, (H) => {
      $e.value && H === "Workflow" && D(t.boardId);
    });
    const J = z(), ne = z(), ve = z(""), Ae = z({}), Re = z(!1), He = F(() => oe.request ? [] : Ji(J.value)), Lt = F(() => He.value.every((H) => H.resolution !== "keep") && (!He.value.some((H) => H.resolution === "drop") || Re.value)), yt = z([]), Qe = z(!1), Bt = z(0), xe = z(/* @__PURE__ */ new Set()), Ut = z(), Ua = ia(), nl = ia(), kt = F(() => pl(De.value, ee.value?.declaration ?? {})), oo = F(() => xe.value.size > 0 || !!ee.value && (JSON.stringify(kt.value) !== JSON.stringify(pl(ee.value.declaration, ee.value.declaration)) || Object.keys(Ue.value).length > 0)), Aa = F(() => !!be.value?.migration_error || Ve.value?.status === "migrating"), xt = F(() => !!ee.value && !!be.value && ee.value.generation !== be.value.generation), sl = () => $e.value && !xt.value && !xe.value.size, oe = Ii(Sp({
      boardId: () => t.boardId,
      schema: ee,
      configs: Ue,
      busy: V,
      schemaDirty: () => oo.value,
      migrationPending: () => Aa.value,
      canReview: sl,
      authorized: () => $e.value,
      draftSnapshot: i,
      openReview: () => {
        te.value = void 0, de.value = !0;
      },
      clearSaved: () => {
        x.value = "";
      },
      applied: gi
    })), di = F(() => {
      const H = ee.value?.pack;
      if (H)
        return {
          id: H.id,
          version: H.version,
          title: oe.title,
          description: oe.installed?.description,
          requires: oe.installed?.requires ?? [],
          outdated: ee.value?.outdated,
          canUpgrade: oe.upgradeAvailable && oe.canManage,
          upgradeReason: oe.upgradeReason
        };
    }), zt = F(() => oe.request ? oe.plan : J.value), rl = F(() => oe.request ? oe.reviewError : ce.value), dl = F(() => [...yt.value, ...zt.value?.refused ?? []]), Ea = F(() => !!oe.request || oo.value), ul = F(() => Ea.value && !(oe.inProgress && oe.request)), cl = z(!1), io = F(() => Ea.value || cl.value);
    ke(io, (H) => l("dirty-change", H), { immediate: !0, flush: "sync" });
    const ui = F(() => (!da.value.renamed.length || Oa.value) && sl() && !V.value && !Qe.value && !Aa.value && J.value && (J.value.changes.length > 0 || Object.keys(Ue.value).length > 0) && J.value.class !== "refused" && !J.value.refused.length && Lt.value && ne.value?.matches(kt.value, ee.value?.generation ?? -1, Ue.value, Ae.value)), no = F(() => oe.request ? oe.canApply : ui.value), so = F(() => oe.request ? oe.isReviewed : !!J.value), Oa = z(!1), da = F(() => {
      const H = ee.value?.declaration, W = [], _ = [];
      for (const we of P.value) {
        const Ye = H?.item_types?.filter((Pe) => Pe.process === we.id) ?? [], Oe = H?.processes?.find((Pe) => Pe.id === we.id);
        for (const Pe of Oe?.states ?? []) {
          const st = we.states.find((jt) => jt.id === Pe.id);
          if (st && st.name === Pe.name) continue;
          const ml = [...zt.value?.refused ?? [], ...zt.value?.changes ?? []].find((jt) => jt.code === "process " + we.id && jt.detail === Pe.id && ["state.remove", "state.map"].includes(jt.what))?.count ?? Ye.reduce((jt, ki) => jt + (T.value?.[ki.id]?.[Pe.id] ?? 0), 0);
          ml && (st ? _.push({ process: we, state: Pe, name: me(st), count: ml }) : W.push({ process: we, state: Pe, count: ml }));
        }
      }
      return { removed: W, renamed: _ };
    });
    function ci(H, W, _) {
      H.map = { ...H.map, [W]: _ }, Ra();
    }
    const ro = F(() => oe.preview?.declaration ?? ne.value?.declaration), vi = F(() => {
      const H = ro.value;
      return !zt.value || !H ? [] : Yi(zt.value, H).map((W) => H.processes?.find((_) => _.id === W)?.name || "Untitled process");
    });
    function ct() {
      yt.value = [], nl(), J.value = void 0, ne.value = void 0, ve.value = "", oe.invalidate();
    }
    ke([kt, Ue], () => {
      Ae.value = {}, Re.value = !1, ct();
    }, { deep: !0, flush: "sync" });
    function fi(H, W) {
      Ae.value = { ...Ae.value, [H]: W }, Re.value = !1, ct(), Ra();
    }
    ke(Ea, (H) => {
      H && (x.value = "");
    });
    function ua(H, W) {
      W ? xe.value.delete(H) : xe.value.add(H), ct();
    }
    function vl(H) {
      oe.clear(), X.value = void 0, Bt.value++, ee.value = H, De.value = aa(H.declaration), Ue.value = {}, xe.value.clear(), ct();
    }
    async function vt(H = !1) {
      const W = t.boardId;
      if (!W) {
        Ua(), $e.value = !1, ee.value = void 0, be.value = void 0, Ve.value = void 0, De.value = {}, Ue.value = {}, N.value = "", C.value = !1, ct();
        return;
      }
      const _ = Ua();
      try {
        const [we, Ye, Oe] = await Promise.all([Ot.schema(W, void 0, !0).catch((st) => {
          if (st instanceof Ul && st.details?.code === "board_schema_missing") return { generation: 0, declaration: {}, compiled: {}, key_prefix: "", as_of: 0 };
          throw st;
        }), Ot.options(W), Ot.boards()]);
        if (!_()) return;
        if ($e.value = Ye.access.admin, Ce.value = Ye, Ve.value = Oe.find((st) => st.board_id === W), !$e.value) {
          ee.value = void 0, De.value = {}, ct();
          return;
        }
        N.value = "";
        const Pe = Xi(we);
        be.value = Pe, m !== void 0 && Pe.generation >= m ? (m = void 0, g === i() && vl(Pe), g = "") : (H || !ee.value || !Ea.value && Pe.generation !== ee.value.generation) && vl(Pe), xt.value && ct(), await oe.load(_), _() && h.value === "Workflow" && D(t.boardId);
      } catch (we) {
        if (!_()) return;
        we instanceof Ul && (we.status === 403 || we.kind?.toLowerCase() === "permission_denied") && ($e.value = !1), ct(), N.value = dt(we, "Could not load board settings.");
      } finally {
        _() && (C.value = !1);
      }
    }
    function mi() {
      for (const H of Array.from(Ut.value?.elements ?? []))
        if ((H instanceof HTMLInputElement || H instanceof HTMLSelectElement || H instanceof HTMLTextAreaElement) && !(H.form !== Ut.value || H.closest('[style*="display: none"]:not(.p-accordioncontent)')) && !H.reportValidity()) {
          const _ = H.closest('.p-accordioncontent[style*="display: none"]')?.closest(".kx-disclosure")?.querySelector('.kx-disclosure-toggle[aria-expanded="false"]');
          return _ && (_.click(), gt(() => H.reportValidity())), !1;
        }
      return !0;
    }
    async function Ra() {
      if (oe.request) return oe.review();
      if (!ee.value || V.value || !sl()) return;
      const H = nl(), W = mo(kt.value, ee.value.generation, Ue.value, Ae.value);
      V.value = !0, ce.value = "", x.value = "";
      try {
        const _ = (W.declaration.processes ?? []).some((Ye) => ee.value?.declaration.processes?.find((Oe) => Oe.id === Ye.id)?.states.some((Oe) => Ye.states.some((Pe) => Pe.id === Oe.id && Pe.name !== Oe.name))), [we] = await Promise.all([
          Yt.plan(t.boardId, W),
          _ ? D(t.boardId) : void 0
        ]);
        if (_ && $.value) {
          ct(), ce.value = "Could not check which items use the renamed states. Check the impact again.";
          return;
        }
        if (!H() || xe.value.size || !W.matches(kt.value, ee.value.generation, Ue.value, Ae.value)) return;
        J.value = we, ne.value = W, ve.value = crypto.randomUUID(), de.value = !0;
      } catch (_) {
        H() && (ct(), ce.value = dt(_, "Could not review changes."), yt.value = Zi(_, kt.value));
      } finally {
        V.value = !1;
      }
    }
    async function pi() {
      if (!no.value) return;
      if (oe.request) {
        await oe.apply() && M();
        return;
      }
      if (!ne.value) return;
      V.value = !0, ce.value = "", x.value = "";
      const H = i();
      try {
        m = (await Yt.apply(t.boardId, ne.value, ve.value)).generation, g = H, await vt(), x.value = "Board changes applied.", M();
      } catch (W) {
        ce.value = dt(W, "Could not apply the board changes.");
      } finally {
        V.value = !1;
      }
    }
    async function gi(H, W) {
      W === i() && (m = H, g = W), await vt();
    }
    async function hi() {
      if (!V.value) {
        V.value = !0, N.value = "";
        try {
          const H = await Yt.resume(t.boardId);
          x.value = H.resumed ? "Migration resumes." : "Migration is already running.", await vt();
        } catch (H) {
          N.value = dt(H, "Could not resume migration.");
        } finally {
          V.value = !1;
        }
      }
    }
    async function Pa(H, W) {
      if (!ee.value || !$e.value || V.value || Qe.value) return "Wait for the current change to finish.";
      if (xt.value) return "Discard the stale draft before removing a definition.";
      const _ = ee.value.generation, we = JSON.stringify(kt.value), Ye = aa(De.value);
      Ta(Ye, H, W), Qe.value = !0;
      try {
        const Oe = await Yt.plan(t.boardId, mo(pl(Ye, ee.value.declaration), _, Ue.value));
        if (!$e.value || xt.value || ee.value.generation !== _ || JSON.stringify(kt.value) !== we) return "The draft changes during the check. Try the removal again.";
        const Pe = Qi(Oe, H, W);
        if (Pe) return Pe;
        if (Oe.refused.some((st) => st.what !== "field.remove")) return "Resolve the blocked changes in your draft before removing this definition.";
      } catch (Oe) {
        return dt(Oe, "Could not check this removal.");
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
      m = void 0, be.value && vl(be.value), x.value = "", N.value = "", M();
    }
    ke(() => t.boardId, (H) => {
      if (cl.value = !1, m = void 0, oe.reset(), ee.value = void 0, be.value = void 0, Ve.value = void 0, Ue.value = {}, xe.value.clear(), L(), T.value = void 0, le.value = "", X.value = void 0, B.value = /* @__PURE__ */ new Set(["General"]), k("General"), M(), $e.value = !1, !H) {
        Ua(), N.value = "", C.value = !1;
        return;
      }
      C.value = !0, vt(!0);
    }), ke([() => t.route, () => t.boardId], ([H]) => {
      if (H === void 0) return;
      const [W, _] = H.split("/"), we = Object.keys(y).find((Oe) => y[Oe] === W) ?? "General";
      let Ye = "";
      try {
        _ && (Ye = decodeURIComponent(_));
      } catch {
      }
      we === "Fields" && Ye && p.value !== "fields/" + Ye && (le.value = ""), k(we, Ye), B.value.add(we);
    }, { immediate: !0 });
    let fl = () => {
    };
    return ke(() => t.boardId, (H) => {
      fl(), fl = H ? _i(`component.${H}`, () => {
        vt();
      }) : () => {
      };
    }, { immediate: !0 }), wi(vt), Hl(() => {
      fl(), Ua(), nl(), L(), oe.invalidate();
    }), (H, W) => (n(), f("section", {
      class: ut(["work-settings-shell work-ia", { "work-embedded": e.embedded }])
    }, [
      s("div", Tp, [
        b(rn, {
          ref_key: "rail",
          ref: u,
          label: "Board settings sections",
          value: h.value,
          groups: E.value,
          "leading-item": c.value,
          "onUpdate:value": O
        }, null, 8, ["value", "groups", "leading-item"]),
        s("div", Ip, [
          s("div", {
            ref_key: "pane",
            ref: v,
            class: "kx-main-scroll work-settings-content",
            role: "region",
            "aria-label": h.value,
            tabindex: "-1"
          }, [
            $e.value && ee.value ? (n(), K(Ff, {
              key: 0,
              title: h.value,
              description: q[h.value]
            }, xa({ _: 2 }, [
              ul.value || h.value === "Plugins" ? {
                name: "actions",
                fn: j(() => [
                  h.value === "Plugins" ? (n(), K(r(Z), {
                    key: 0,
                    label: "Refresh status",
                    severity: "secondary",
                    outlined: "",
                    disabled: V.value || C.value,
                    onClick: W[0] || (W[0] = (_) => vt())
                  }, {
                    icon: j(() => [
                      b(r(ue), {
                        icon: "tabler:refresh",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["disabled"])) : U("", !0),
                  ul.value ? (n(), K(Lf, {
                    key: 1,
                    busy: V.value,
                    "discard-disabled": Qe.value,
                    "review-disabled": Qe.value || Aa.value || xt.value || xe.value.size > 0,
                    onDiscard: yi,
                    onReview: Q
                  }, null, 8, ["busy", "discard-disabled", "review-disabled"])) : U("", !0)
                ]),
                key: "0"
              } : void 0
            ]), 1032, ["title", "description"])) : U("", !0),
            N.value ? (n(), f("div", Up, [
              s("p", Ap, A(N.value), 1),
              b(r(Z), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                onClick: W[1] || (W[1] = (_) => vt())
              })
            ])) : U("", !0),
            x.value ? (n(), f("p", Ep, A(x.value), 1)) : U("", !0),
            C.value ? (n(), f("p", Op, "Loading board settings…")) : !$e.value && !N.value ? (n(), f("p", Rp, "Ask a board administrator to grant you access to these settings.")) : U("", !0),
            $e.value && ee.value ? (n(), f("div", Pp, [
              oe.result ? (n(), f("section", Np, [
                oe.inProgress ? (n(), f("p", Mp, [
                  W[28] || (W[28] = G("Pack installation status ", -1)),
                  s("strong", null, A(r(Ee)(oe.result.status)), 1)
                ])) : (n(), f("p", Fp, "Pack applied.")),
                s("p", Lp, [
                  W[29] || (W[29] = G("Operation ", -1)),
                  s("code", null, A(oe.result.operation_id), 1),
                  W[30] || (W[30] = G(" · Job ", -1)),
                  s("code", null, A(oe.result.job_id), 1)
                ]),
                oe.operationError ? (n(), f("p", Bp, A(oe.operationError), 1)) : U("", !0),
                oe.inProgress ? (n(), f("div", zp, [
                  b(r(Z), {
                    label: "Continue pack installation",
                    severity: "secondary",
                    outlined: "",
                    loading: V.value,
                    disabled: V.value,
                    onClick: oe.continueInstallation
                  }, null, 8, ["loading", "disabled", "onClick"])
                ])) : U("", !0)
              ])) : U("", !0),
              xt.value ? (n(), f("p", jp, "Someone saved new settings while you were editing. Discard this draft to load their changes.")) : U("", !0),
              Aa.value ? (n(), f("div", qp, [
                s("p", null, A(be.value?.migration_error ? "Updating existing items paused." : "Updating existing items…"), 1),
                be.value?.migration_error ? (n(), K(Fe, {
                  key: 0,
                  label: "Technical details"
                }, {
                  default: j(() => [
                    G(A(be.value.migration_error), 1)
                  ]),
                  _: 1
                })) : U("", !0),
                be.value?.migration_error ? (n(), K(r(Z), {
                  key: 1,
                  label: "Resume updating items",
                  severity: "secondary",
                  disabled: V.value,
                  outlined: "",
                  onClick: hi
                }, null, 8, ["disabled"])) : U("", !0)
              ])) : U("", !0),
              mt(b(ep, {
                draft: De.value,
                schema: be.value ?? ee.value,
                board: Ve.value,
                active: h.value === "General",
                "board-apps": Ce.value?.schema_options.ui_apps,
                "draft-form": r(d),
                disabled: V.value || Qe.value,
                "pack-title": ee.value.pack ? oe.title : void 0,
                outdated: ee.value.outdated,
                "upgrade-reason": oe.upgradeReason,
                "can-upgrade": oe.upgradeAvailable && oe.canManage,
                "can-install": oe.canManage,
                "pack-error": oe.error,
                onUpgrade: oe.upgrade,
                onInstall: W[2] || (W[2] = (_) => oe.installing = !0),
                onRetry: W[3] || (W[3] = (_) => oe.load()),
                onDirtyChange: W[4] || (W[4] = (_) => cl.value = _),
                onSaved: W[5] || (W[5] = (_) => vt()),
                onShare: R
              }, null, 8, ["draft", "schema", "board", "active", "board-apps", "draft-form", "disabled", "pack-title", "outdated", "upgrade-reason", "can-upgrade", "can-install", "pack-error", "onUpgrade"]), [
                [Ct, h.value === "General"]
              ]),
              s("form", {
                id: r(d),
                ref_key: "editor",
                ref: Ut,
                onSubmit: W[19] || (W[19] = Ne((_) => Q(), ["prevent"]))
              }, [
                (n(), f("fieldset", {
                  key: Bt.value,
                  class: "work-settings-fieldset",
                  disabled: V.value || Qe.value,
                  inert: V.value || Qe.value || void 0
                }, [
                  B.value.has("Item types") ? mt((n(), K(wd, {
                    key: 0,
                    class: "work-ia-section",
                    draft: De.value,
                    "guard-removal": Pa,
                    issues: dl.value,
                    onCreateField: W[6] || (W[6] = (_, we) => ie("Fields", _, we)),
                    onCreateWorkflow: W[7] || (W[7] = (_, we) => ie("Workflow", _, we))
                  }, null, 8, ["draft", "issues"])), [
                    [Ct, h.value === "Item types"]
                  ]) : U("", !0),
                  B.value.has("Fields") ? mt((n(), K(id, {
                    key: 1,
                    class: "work-ia-section",
                    "board-id": e.boardId,
                    "installed-types": Ce.value?.schema_options.field_types,
                    draft: De.value,
                    compiled: ee.value.compiled,
                    "guard-removal": Pa,
                    issues: dl.value,
                    "item-type": le.value,
                    "onUpdate:itemType": W[8] || (W[8] = (_) => le.value = _),
                    "create-for-item-type": X.value?.section === "Fields",
                    onCreated: W[9] || (W[9] = (_) => re()),
                    onCancelCreation: W[10] || (W[10] = (_) => re()),
                    onValidity: W[11] || (W[11] = (_, we) => ua("fields:" + _, we))
                  }, null, 8, ["board-id", "installed-types", "draft", "compiled", "issues", "item-type", "create-for-item-type"])), [
                    [Ct, h.value === "Fields"]
                  ]) : U("", !0),
                  B.value.has("Links") ? mt((n(), K(Mv, {
                    key: 2,
                    class: "work-ia-section",
                    draft: De.value,
                    "guard-removal": Pa
                  }, null, 8, ["draft"])), [
                    [Ct, h.value === "Links"]
                  ]) : U("", !0),
                  B.value.has("Workflow") ? mt((n(), f("section", Kp, [
                    $.value ? (n(), f("p", Hp, [
                      W[31] || (W[31] = G("Item counts are unavailable. ", -1)),
                      b(r(Z), {
                        label: "Reload counts",
                        text: "",
                        onClick: W[12] || (W[12] = (_) => D(e.boardId))
                      })
                    ])) : U("", !0),
                    b(gv, {
                      "board-id": e.boardId,
                      draft: De.value,
                      original: ee.value.declaration,
                      "guard-removal": Pa,
                      issues: dl.value,
                      counts: T.value,
                      "count-types": ee.value.declaration.item_types,
                      guards: Ce.value?.schema_options.guards,
                      "create-for-item-type": X.value?.section === "Workflow",
                      "creation-opener": X.value?.opener,
                      onCreated: re,
                      onCancelCreation: W[13] || (W[13] = (_) => re()),
                      onValidity: W[14] || (W[14] = (_, we) => ua("process:" + _, we))
                    }, null, 8, ["board-id", "draft", "original", "issues", "counts", "count-types", "guards", "create-for-item-type", "creation-opener"])
                  ], 512)), [
                    [Ct, h.value === "Workflow"]
                  ]) : U("", !0),
                  B.value.has("Access") ? mt((n(), K(dm, {
                    key: 4,
                    active: h.value === "Access",
                    "board-id": e.boardId,
                    draft: De.value,
                    board: Ve.value,
                    busy: V.value,
                    onValidity: W[15] || (W[15] = (_) => ua("visibility", _))
                  }, null, 8, ["active", "board-id", "draft", "board", "busy"])), [
                    [Ct, h.value === "Access"]
                  ]) : U("", !0),
                  B.value.has("Plugins") ? mt((n(), f("section", Jp, [
                    b(Io, {
                      "board-id": e.boardId,
                      draft: De.value,
                      schema: be.value ?? ee.value,
                      options: Ce.value?.schema_options.plugins ?? [],
                      filters: Ce.value?.schema_options.scopes,
                      configs: Ue.value,
                      disabled: V.value,
                      pack: di.value,
                      onConfigured: W[16] || (W[16] = (_) => {
                        ct(), vt();
                      }),
                      onRefresh: W[17] || (W[17] = (_) => vt()),
                      onReview: Q,
                      onUpgrade: oe.upgrade,
                      onValidity: W[18] || (W[18] = (_, we) => ua("plugin:" + _, we))
                    }, null, 8, ["board-id", "draft", "schema", "options", "filters", "configs", "disabled", "pack", "onUpgrade"])
                  ], 512)), [
                    [Ct, h.value === "Plugins"]
                  ]) : U("", !0)
                ], 8, Gp))
              ], 40, Wp),
              b(Al, {
                visible: de.value,
                label: "Review changes",
                busy: V.value,
                "return-focus": te.value,
                class: "work-review-sheet",
                onClose: M
              }, {
                default: j(() => [
                  s("div", Yp, [
                    s("header", null, [
                      W[32] || (W[32] = s("h2", null, "Review changes", -1)),
                      s("p", Xp, A(Ve.value?.title), 1)
                    ]),
                    s("div", {
                      class: "work-review-content work-stack",
                      "aria-busy": V.value
                    }, [
                      V.value ? (n(), f("p", Qp, A(zt.value ? "Applying or checking changes…" : "Checking the impact on your board…"), 1)) : U("", !0),
                      rl.value ? (n(), f("p", _p, A(rl.value), 1)) : U("", !0),
                      xt.value ? (n(), f("p", eg, "The board changed while you were editing. Close this review and discard the draft to load the latest settings.")) : U("", !0),
                      de.value && !oe.request && (da.value.removed.length || da.value.renamed.length) ? (n(), K(kv, {
                        key: 3,
                        removed: da.value.removed,
                        renamed: da.value.renamed,
                        disabled: V.value || Qe.value,
                        confirmed: Oa.value,
                        "onUpdate:confirmed": W[20] || (W[20] = (_) => Oa.value = _),
                        onDestination: ci
                      }, null, 8, ["removed", "renamed", "disabled", "confirmed"])) : U("", !0),
                      de.value && He.value.length ? (n(), K(kn, {
                        key: 4,
                        removals: He.value,
                        original: ee.value.declaration,
                        draft: kt.value,
                        choices: Ae.value,
                        disabled: V.value,
                        "drop-confirmed": Re.value,
                        "onUpdate:dropConfirmed": W[21] || (W[21] = (_) => Re.value = _),
                        onChoose: fi
                      }, null, 8, ["removals", "original", "draft", "choices", "disabled", "drop-confirmed"])) : U("", !0),
                      de.value && oe.request && oe.plugins.length ? (n(), K(Io, {
                        key: 5,
                        "board-id": e.boardId,
                        draft: { plugins: oe.plugins },
                        schema: be.value ?? ee.value,
                        options: Ce.value?.schema_options.plugins.filter((_) => oe.plugins.some((we) => we.use === _.plugin)) ?? [],
                        configs: Ue.value,
                        disabled: V.value,
                        "activation-locked": "",
                        onValidity: W[22] || (W[22] = (_, we) => ua("pack-plugin:" + _, we))
                      }, null, 8, ["board-id", "draft", "schema", "options", "configs", "disabled"])) : U("", !0),
                      de.value ? (n(), K(gp, {
                        key: 6,
                        "board-id": e.boardId,
                        original: ee.value.declaration,
                        declaration: ro.value,
                        plan: zt.value,
                        follows: vi.value,
                        "config-count": Object.keys(Ue.value).length,
                        "plugin-configs": ne.value?.plugin_configs,
                        "pack-review": !!oe.preview,
                        plugins: Ce.value?.schema_options.plugins
                      }, {
                        default: j(() => [
                          oe.preview && oe.request ? (n(), K(Cp, {
                            key: 0,
                            plan: oe.preview,
                            request: oe.request,
                            original: ee.value.declaration,
                            plugins: Ce.value?.schema_options.plugins,
                            disabled: V.value,
                            onChange: oe.changed
                          }, null, 8, ["plan", "request", "original", "plugins", "disabled", "onChange"])) : U("", !0)
                        ]),
                        _: 1
                      }, 8, ["board-id", "original", "declaration", "plan", "follows", "config-count", "plugin-configs", "pack-review", "plugins"])) : U("", !0),
                      !V.value && !so.value && !xt.value && !rl.value ? (n(), f("p", tg, "Check the impact again before applying.")) : U("", !0)
                    ], 8, Zp),
                    s("footer", ag, [
                      b(r(Z), {
                        label: "Keep editing",
                        severity: "secondary",
                        outlined: "",
                        disabled: V.value,
                        onClick: M
                      }, null, 8, ["disabled"]),
                      so.value ? (n(), K(r(Z), {
                        key: 1,
                        label: "Apply changes",
                        disabled: !no.value,
                        loading: V.value,
                        onClick: pi
                      }, null, 8, ["disabled", "loading"])) : (n(), K(r(Z), {
                        key: 0,
                        label: "Check impact",
                        disabled: V.value || xt.value || !!xe.value.size,
                        onClick: Ra
                      }, null, 8, ["disabled"]))
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["visible", "busy", "return-focus"]),
              Qe.value ? (n(), f("p", lg, "Checking what uses this setting…")) : U("", !0)
            ])) : U("", !0)
          ], 8, Dp)
        ])
      ]),
      $e.value ? (n(), K(Al, {
        key: 0,
        visible: oe.installing,
        label: "Install pack",
        busy: V.value,
        onClose: W[27] || (W[27] = (_) => oe.installing = !1)
      }, {
        default: j(() => [
          oe.installing ? (n(), f("form", {
            key: 0,
            class: "work-dialog-box work-stack",
            onSubmit: W[26] || (W[26] = Ne(
              //@ts-ignore
              (..._) => oe.install && oe.install(..._),
              ["prevent"]
            ))
          }, [
            W[33] || (W[33] = s("h2", null, "Install a pack", -1)),
            W[34] || (W[34] = s("p", { class: "work-muted work-small" }, "Packs give an empty board a starting setup. Review checks whether this board is eligible.", -1)),
            oe.loading ? (n(), f("p", og, "Loading packs…")) : oe.error ? (n(), f("div", ig, [
              s("p", ng, A(oe.error), 1),
              b(r(Z), {
                label: "Reload packs",
                severity: "secondary",
                outlined: "",
                onClick: W[23] || (W[23] = (_) => oe.load())
              })
            ])) : oe.choices.length ? (n(), K(r(Oi), {
              key: 2,
              modelValue: oe.installPack,
              "onUpdate:modelValue": W[24] || (W[24] = (_) => oe.installPack = _),
              "aria-label": "Pack to install",
              dataKey: "id",
              optionLabel: (_) => [_.title, _.unavailable].filter(Boolean).join(". "),
              optionValue: "id",
              optionDisabled: "disabled",
              options: oe.choices
            }, {
              option: j(({ option: _ }) => [
                s("span", null, [
                  G(A(_.title), 1),
                  _.unavailable ? (n(), f("small", sg, A(_.unavailable), 1)) : U("", !0)
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "optionLabel", "options"])) : (n(), f("p", rg, "No available packs were found.")),
            s("footer", dg, [
              b(r(Z), {
                label: "Cancel",
                severity: "secondary",
                outlined: "",
                onClick: W[25] || (W[25] = (_) => oe.installing = !1)
              }),
              b(r(Z), {
                type: "submit",
                label: "Review pack",
                disabled: !oe.installChoice || !oe.canManage || oe.loading || !!oe.error
              }, null, 8, ["disabled"])
            ])
          ], 32)) : U("", !0)
        ]),
        _: 1
      }, 8, ["visible", "busy"])) : U("", !0)
    ], 2));
  }
}), cg = /* @__PURE__ */ he({
  __name: "SettingsRoot",
  setup(e) {
    const a = $i(), t = Vi();
    return Po(Wo, (l) => {
      a.value.embedded && l.name === "boards" ? t("back-to-boards", {}) : t("navigate", { route: un(l) });
    }), (l, o) => r(a).boardId ? (n(), K(ug, {
      key: 0,
      "board-id": r(a).boardId,
      embedded: r(a).embedded,
      "focus-back": r(a).focusBack,
      route: r(a).route,
      onNavigate: o[0] || (o[0] = (d) => r(t)("navigate", { route: d })),
      onDirtyChange: o[1] || (o[1] = (d) => r(t)("dirty-change", { dirty: d }))
    }, null, 8, ["board-id", "embedded", "focus-back", "route"])) : U("", !0);
  }
}), Pg = { rootComponent: cg, plugins: [xi] };
export {
  Pg as config
};
