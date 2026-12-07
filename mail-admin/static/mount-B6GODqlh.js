import { u as Je, a as fl, b as bl, P as yl } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ie, useId as me, openBlock as l, createElementBlock as i, unref as a, normalizeClass as re, createElementVNode as t, createTextVNode as Z, toDisplayString as f, createCommentVNode as V, renderSlot as qe, computed as B, createBlock as P, resolveDynamicComponent as pl, normalizeProps as hl, guardReactiveProps as gl, createSlots as ya, withCtx as E, Fragment as W, renderList as fe, inject as kl, reactive as Pa, ref as b, createVNode as s, watch as Q, nextTick as He, onBeforeUnmount as la, shallowRef as ge, withModifiers as Te, useModel as Da, mergeModels as ua, defineAsyncComponent as da, withDirectives as $l, vShow as wl, provide as _l } from "vue";
import { host as Be, api as xl, on as Cl } from "@wippy-fe/proxy";
import { Icon as z } from "@iconify/vue";
import { u as Ae, l as te, d as se, k as he, b as ta, A as Vl, e as $e, p as pe, w as qa, a as Ve, _ as sa, c as pa, f as be, s as Ba, i as We, g as _e, h as Ha, j as ha, m as Ke, n as Fa, o as ia, q as Sl, r as na, t as ca, v as Ja, x as Wa, y as Ka, z as Tl, B as Ya, C as Ga, D as aa, E as Rl, F as Ul, G as Ll, H as Al } from "./navigation-CXEuq3bk.js";
import ze from "primevue/skeleton";
import D from "primevue/button";
import ve from "primevue/column";
import ga from "primevue/datatable";
import ka from "primevue/iconfield";
import $a from "primevue/inputicon";
import ue from "primevue/inputtext";
import Ce from "primevue/selectbutton";
import Se from "primevue/dialog";
import Il from "primevue/progressbar";
import Le from "primevue/tag";
import wa from "primevue/select";
import jl from "primevue/menu";
import El from "primevue/checkbox";
import Nl from "primevue/inputnumber";
import va from "primevue/textarea";
import Za from "primevue/drawer";
import Ml from "primevue/fileupload";
const zl = ["aria-labelledby"], Ol = { class: "kx-railhead" }, Pl = ["id"], Dl = { key: 0 }, ql = { class: "kx-railhead-acts" }, Bl = { class: "kx-rail-body" }, Hl = /* @__PURE__ */ ie({
  __name: "ListRail",
  props: {
    title: {},
    count: {},
    settings: { type: Boolean }
  },
  setup(e) {
    const u = me();
    return (n, d) => (l(), i("aside", {
      class: re(["kx-rail", { "kx-settings-list-rail": e.settings }]),
      "aria-labelledby": a(u)
    }, [
      t("div", Ol, [
        t("span", {
          id: a(u),
          class: "kx-railhead-title"
        }, [
          Z(f(e.title), 1),
          e.count !== void 0 ? (l(), i("b", Dl, f(e.count), 1)) : V("", !0)
        ], 8, Pl),
        t("div", ql, [
          qe(n.$slots, "actions")
        ])
      ]),
      qe(n.$slots, "toolbar"),
      t("div", Bl, [
        qe(n.$slots, "default")
      ])
    ], 10, zl));
  }
}), Fl = ["aria-label"], Jl = {
  key: 0,
  class: "kx-settings-rail-group"
}, Wl = ["aria-current", "onClick"], Kl = { class: "kx-settings-rail-label" }, Yl = /* @__PURE__ */ ie({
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
    const u = e, n = B(() => u.leadingItem ? [{ items: [u.leadingItem] }, ...u.groups] : u.groups);
    function d(y) {
      const r = [...y.currentTarget.querySelectorAll(".kx-settings-rail-item")], $ = r.indexOf(y.target);
      if ($ < 0) return;
      let c;
      switch (y.key) {
        case "ArrowDown":
        case "ArrowRight":
          c = ($ + 1) % r.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          c = ($ + r.length - 1) % r.length;
          break;
        case "Home":
          c = 0;
          break;
        case "End":
          c = r.length - 1;
          break;
        default:
          return;
      }
      y.preventDefault(), r[c]?.focus();
    }
    return (y, r) => (l(), P(pl(e.title ? Hl : "div"), hl(gl(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), ya({
      default: E(() => [
        t("nav", {
          class: re(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: d
        }, [
          (l(!0), i(W, null, fe(n.value, ($, c) => (l(), i("div", {
            key: $.items[0]?.value ?? c,
            class: re(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && c === 0 }])
          }, [
            $.heading ? (l(), i("div", Jl, f($.heading), 1)) : V("", !0),
            (l(!0), i(W, null, fe($.items, (x) => (l(), i("button", {
              key: x.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": x.value === e.value ? "true" : void 0,
              onClick: (C) => y.$emit("update:value", x.value)
            }, [
              x.icon ? (l(), P(a(z), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: x.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : V("", !0),
              t("span", Kl, f(x.label), 1)
            ], 8, Wl))), 128))
          ], 2))), 128))
        ], 42, Fl)
      ]),
      _: 2
    }, [
      e.title && y.$slots.actions ? {
        name: "actions",
        fn: E(() => [
          qe(y.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), Qa = Symbol("mail-admin");
function ye() {
  const e = kl(Qa);
  if (!e) throw new Error("Mail administration context is missing");
  return e;
}
function Xa(e) {
  const { kind: u, name: n, title: d, description: y, state: r, revision: $, origin: c, origin_label: x, base: C, author: o, author_label: h, updated_at: T, used_by: g } = e, S = g && {
    messages: g.messages?.length,
    recent_sources: g.recent_senders?.length
  };
  return { kind: u, name: n, title: d, description: y, state: r, revision: $, origin: c, origin_label: x, base: C, author: o, author_label: h, updated_at: T, used_by: S };
}
const Me = 100, ma = 50;
function Gl() {
  const e = Pa(/* @__PURE__ */ new Map()), u = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map(), y = b(""), r = b(0);
  let $ = !1;
  const c = (v, A) => `${v}/${A}`;
  function x(v) {
    for (const A of v) e.set(c(A.kind, A.name), A);
  }
  async function C(v, A) {
    const M = r.value;
    for (let K = 0; K < A.length; K += Me) {
      const ee = A.slice(K, K + Me);
      try {
        const le = await te.page({ kind: v, names: ee, limit: Me });
        if (M !== r.value) return;
        const q = new Map(le.items.map((j) => [j.name, j]));
        for (const j of ee) {
          const _ = c(v, j);
          e.has(_) || e.set(_, q.get(j) ?? null);
        }
      } catch (le) {
        if (M !== r.value) return;
        for (const q of ee) d.set(c(v, q), M);
        y.value = se(le, "Library references could not be loaded.");
      } finally {
        if (M === r.value) for (const le of ee) n.delete(c(v, le));
      }
    }
  }
  function o() {
    $ = !1;
    const v = [...u.entries()];
    u.clear();
    for (const [A, M] of v) C(A, [...M]);
  }
  function h(v, A) {
    const M = c(v, A);
    if (d.get(M) === r.value || e.has(M) || n.has(M)) return;
    n.add(M);
    const K = u.get(v) ?? /* @__PURE__ */ new Set();
    K.add(A), u.set(v, K), $ || ($ = !0, queueMicrotask(o));
  }
  function T(v, A) {
    const M = e.get(c(v, A));
    return M === void 0 && h(v, A), M ?? void 0;
  }
  function g(v, A) {
    const M = e.get(c(v, A));
    if (M === void 0) {
      h(v, A);
      return;
    }
    return M !== null;
  }
  function S(v, A) {
    const M = e.get(c(v, A));
    if (M === void 0) {
      h(v, A);
      return;
    }
    return M?.title ?? A;
  }
  async function L(v, A, M) {
    const K = r.value, ee = await te.page({ kind: v, q: A || void 0, names: M, limit: ma });
    return K === r.value && x(ee.items), ee;
  }
  function k(v, A, M) {
    e.set(c(v, A), M ?? null);
  }
  function p() {
    r.value++, u.clear(), n.clear(), d.clear(), e.clear(), y.value = "";
  }
  return Ae("mail.library", p), { find: T, exists: g, title: S, search: L, remember: x, patch: k, refresh: p, lookupError: y };
}
const Zl = { class: "kx-empty" }, Ql = { class: "kx-empty-ico" }, Xl = { class: "kx-empty-title" }, et = {
  key: 0,
  class: "kx-empty-sub"
}, _a = /* @__PURE__ */ ie({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(e) {
    return (u, n) => (l(), i("div", Zl, [
      t("div", Ql, [
        s(a(z), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      t("div", Xl, f(e.title), 1),
      e.hint || u.$slots.hint ? (l(), i("p", et, [
        qe(u.$slots, "hint", {}, () => [
          Z(f(e.hint), 1)
        ])
      ])) : V("", !0),
      e.cta ? (l(), P(a(D), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (d) => u.$emit("cta"))
      }, ya({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: E(({ class: d }) => [
            s(a(z), {
              icon: e.ctaIcon,
              class: re(d),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : V("", !0)
    ]));
  }
}), xa = {
  message: "messages",
  base: "bases",
  part: "parts"
}, el = Object.fromEntries(Object.entries(xa).map(([e, u]) => [u, e])), at = ["content", "variables", "used-by", "history"];
function fa(e) {
  return xa[e];
}
function lt(e) {
  return el[e];
}
function al(e) {
  return e === "base" ? ["content", "used-by", "history"] : e === "part" ? ["content", "variables", "history"] : at;
}
function je(e) {
  return e.name === "activity" ? e.message ? `activity/${encodeURIComponent(e.message)}` : e.template ? `activity/template/${encodeURIComponent(e.template)}` : "activity" : e.name === "library" ? e.section === "assets" && e.asset ? `assets/${encodeURIComponent(e.asset)}` : e.section === "all" ? "" : e.section : `${xa[e.kind]}/${encodeURIComponent(e.resource)}/${e.section}`;
}
function Ma(e) {
  const u = (e ?? "").replace(/^\/+|\/+$/g, "").split("/").filter(Boolean), [n, d, y] = u;
  if (!n) return { name: "library", section: "all" };
  try {
    if (n === "activity")
      return d === "template" && y ? { name: "activity", template: decodeURIComponent(y) } : d ? { name: "activity", message: decodeURIComponent(d) } : { name: "activity" };
    if (n === "assets") return d ? { name: "library", section: "assets", asset: decodeURIComponent(d) } : { name: "library", section: "assets" };
    const r = el[n];
    if (!r) return { name: "library", section: "all" };
    if (!d) return { name: "library", section: n };
    const c = al(r).find((x) => x === y) ?? "content";
    return { name: "resource", kind: r, resource: decodeURIComponent(d), section: c };
  } catch {
    return { name: "library", section: "all" };
  }
}
const tt = "default-src 'none'; img-src data:; style-src 'unsafe-inline'", st = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${tt}"><base target="_blank">`;
function Ca(e, u) {
  let n = e;
  for (const [d, y] of Object.entries(u ?? {}))
    n = n.split("cid:" + d).join(y);
  return st + n;
}
function it() {
  let e = document.activeElement;
  for (; e?.shadowRoot?.activeElement; ) e = e.shadowRoot.activeElement;
  return e instanceof HTMLElement ? e : null;
}
function we(e) {
  let u = null;
  Q(e, (n) => {
    if (n) {
      u = it();
      return;
    }
    const d = u;
    u = null, He(() => {
      d?.isConnected && d.focus();
    });
  });
}
const nt = {
  class: "mail-problem",
  role: "alert"
}, ot = { class: "mail-problem-lead" }, rt = {
  key: 0,
  class: "mail-problem-detail"
}, ut = {
  key: 1,
  class: "mail-problem-involved"
}, dt = {
  key: 0,
  class: "mail-problem-self"
}, ba = /* @__PURE__ */ ie({
  __name: "ProblemNote",
  props: {
    problem: {},
    draft: {}
  },
  setup(e) {
    const u = e, { library: n, go: d } = ye(), y = { html: "HTML", text: "plain text", subject: "subject", variables: "variables", samples: "sample values" }, r = (o) => n.title(o.kind, o.name), $ = (o) => !!o && !!u.draft && o.kind === u.draft.kind && o.name === u.draft.name, c = B(() => {
      const { resource: o, face: h, previewOf: T } = u.problem, g = h ? y[h] : "";
      if (o && u.draft && u.draft.kind !== "message" && o.kind === "message" && o.name === T)
        return `${r(o) ?? "The message"} does not render with your changes.`;
      if (u.problem.tooLarge) {
        const S = !o || $(o) ? u.draft ? `this ${he[u.draft.kind].toLowerCase()}` : "it" : r(o) ?? "a resource it uses";
        return `The ${g || "content"} of ${S} is larger than Mail can send. Keep each rendered face under ${ta(u.problem.tooLarge)}.`;
      }
      if (!o || $(o)) {
        const S = u.draft ? `this ${he[u.draft.kind].toLowerCase()}` : "it";
        return g ? `The ${g} of ${S} does not render.` : `${S[0].toUpperCase()}${S.slice(1)} does not render.`;
      }
      return `${r(o) ?? "A resource it uses"} does not render${g ? ` (${g})` : ""}.`;
    }), x = B(() => u.problem.candidates ?? []);
    function C(o) {
      o.kind === "asset" ? d({ name: "library", section: "assets", asset: o.name }) : d({ name: "resource", kind: o.kind, resource: o.name, section: "content" });
    }
    return (o, h) => (l(), i("div", nt, [
      t("p", ot, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, f(c.value), 1)
      ]),
      e.problem.tooLarge ? V("", !0) : (l(), i("code", rt, f(e.problem.engine ?? e.problem.message), 1)),
      x.value.length ? (l(), i("p", ut, [
        h[0] || (h[0] = t("span", { class: "mail-muted" }, "The render used these; one of them holds the problem:", -1)),
        (l(!0), i(W, null, fe(x.value, (T) => (l(), i(W, {
          key: T.kind + T.name
        }, [
          $(T) ? (l(), i("span", dt, "This " + f(a(he)[T.kind].toLowerCase()), 1)) : r(T) === void 0 ? (l(), P(a(ze), {
            key: 1,
            width: "6rem",
            height: "1rem"
          })) : (l(), P(a(D), {
            key: 2,
            link: "",
            size: "small",
            label: r(T),
            class: "mail-inline-link",
            onClick: (g) => C(T)
          }, null, 8, ["label", "onClick"]))
        ], 64))), 128))
      ])) : V("", !0)
    ]));
  }
}), za = ["html", "text", "subject", "variables", "samples"];
function Pe(e) {
  return !!e && typeof e == "object" && typeof e.kind == "string" && typeof e.name == "string";
}
function Fe(e) {
  if (!(e instanceof Vl)) return;
  const u = e.details ?? {}, n = $e(e);
  if (n === "mail_resource_in_use") {
    const C = Array.isArray(u.messages) ? u.messages.filter((h) => typeof h == "string") : [], o = u.dependent;
    return {
      message: e.message,
      dependents: C,
      references: Array.isArray(u.resources) ? u.resources.filter(Pe) : void 0,
      face: za.find((h) => h === o?.face),
      resource: Pe(o?.resource) ? o.resource : void 0
    };
  }
  const d = za.find((C) => C === u.face) ?? (n === "invalid_template_vars" ? "samples" : void 0);
  if (!d) return;
  const y = Array.isArray(u.dependent_messages) ? u.dependent_messages.filter((C) => typeof C == "string") : [], r = Array.isArray(u.errors) ? u.errors.flatMap((C) => {
    const o = C;
    return Pe(o.resource) && typeof o.message == "string" ? [{ name: o.resource.name, message: o.message }] : [];
  }) : [], $ = Array.isArray(u.candidate_resources) ? u.candidate_resources.filter(Pe) : [], c = typeof u.engine_message == "string" ? u.engine_message : void 0, x = (n === "html_too_large" || n === "text_too_large") && typeof u.maximum == "number" ? u.maximum : void 0;
  return {
    message: e.message,
    engine: c,
    tooLarge: x,
    face: d,
    resource: Pe(u.resource) ? u.resource : void 0,
    dependents: y.length ? y : void 0,
    reasons: r.length ? r : void 0,
    candidates: $.length ? $ : void 0
  };
}
const ct = {
  html: "HTML",
  text: "Plain text",
  subject: "Subject",
  variables: "Variables",
  samples: "Sample values"
}, vt = { class: "kx-modal-head-icon" }, mt = {
  key: 0,
  class: "mail-gallery-progress",
  role: "status"
}, ft = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, bt = {
  key: 2,
  class: "mail-muted"
}, yt = ["data-name"], pt = { class: "mail-gallery-title" }, ht = { class: "mail-sub" }, gt = {
  key: 0,
  class: "mail-gallery-warning",
  role: "status"
}, kt = { class: "mail-gallery-frame" }, $t = {
  key: 0,
  class: "mail-muted mail-gallery-wait"
}, wt = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, _t = {
  key: 2,
  class: "mail-gallery-problem"
}, xt = {
  key: 1,
  role: "alert"
}, Ct = ["srcdoc", "title"], Vt = {
  key: 3,
  class: "mail-more"
}, St = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Tt = 3, Rt = /* @__PURE__ */ ie({
  __name: "PreviewGallery",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close"],
  setup(e, { emit: u }) {
    const n = e, d = u, { go: y } = ye();
    we(() => n.visible);
    const r = b([]), $ = b(), c = b(), x = b(!1), C = b("");
    let o = 0, h = [], T = 0, g;
    async function S(w, m) {
      w.state = "loading";
      try {
        const I = await te.preview(w.name, []);
        if (m !== o) return;
        w.subject = I.subject, w.warning = I.warnings?.length ? I.warnings.map(qa).join(" ") : void 0, w.document = I.html ? Ca(I.html, I.inline_assets) : "", w.state = "ready";
      } catch (I) {
        if (m !== o) return;
        w.problem = Fe(I), w.failure = w.problem ? "" : se(I, "This message could not be rendered."), w.state = "failed";
      }
    }
    function L(w) {
      for (; w === o && T < Tt && h.length; ) {
        const m = h.shift();
        m.state === "waiting" && (T++, S(m, w).finally(() => {
          T--, L(w);
        }));
      }
    }
    function k(w) {
      w.state !== "waiting" || h.includes(w) || (h.push(w), L(o));
    }
    const p = b();
    function v() {
      if (g?.disconnect(), typeof IntersectionObserver > "u" || !p.value) {
        for (const w of r.value) k(w);
        return;
      }
      g = new IntersectionObserver((w) => {
        for (const m of w) {
          if (!m.isIntersecting) continue;
          const I = r.value.find((ae) => ae.name === m.target.dataset.name);
          I && k(I);
        }
      }, { root: p.value.closest(".p-dialog-content"), rootMargin: "200px" });
      for (const w of p.value.querySelectorAll("[data-name]")) g.observe(w);
    }
    async function A(w) {
      x.value = !0, C.value = "";
      try {
        const m = await te.page({ kind: "message", cursor: $.value });
        if (w !== o) return;
        r.value = [...r.value, ...m.items.map((I) => Pa({ name: I.name, title: I.title, state: "waiting" }))], $.value = m.next_cursor, c.value = m.total, await He(), v();
      } catch (m) {
        w === o && (C.value = se(m, "The messages could not be listed."));
      } finally {
        w === o && (x.value = !1);
      }
    }
    function M() {
      o++, h = [], g?.disconnect(), g = void 0;
    }
    function K() {
      M(), r.value = [], $.value = c.value = void 0, A(o);
    }
    function ee() {
      const w = ++o;
      h = [];
      for (const m of r.value) Object.assign(m, { state: "waiting", subject: void 0, document: void 0, warning: void 0, problem: void 0, failure: void 0 });
      He(() => {
        w === o && v();
      });
    }
    Q(() => n.visible, (w) => {
      w ? K() : M();
    }), la(M);
    const le = B(() => r.value.filter((w) => w.state === "ready" || w.state === "failed").length), q = B(() => r.value.filter((w) => w.state === "failed").length), j = B(() => {
      if (!r.value.length) return "";
      const w = `${le.value} of ${pe(c.value ?? r.value.length, "message")} rendered`;
      return q.value ? `${w}, ${q.value} with a problem.` : w + ".";
    });
    function _(w) {
      d("close"), y({ name: "resource", kind: "message", resource: w, section: "content" });
    }
    const O = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (w, m) => (l(), P(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-gallery",
      pt: O,
      "aria-label": "Preview all messages",
      "onUpdate:visible": m[1] || (m[1] = (I) => {
        I || d("close");
      })
    }, {
      header: E(() => [
        t("span", vt, [
          s(a(z), {
            icon: "tabler:layout-grid",
            "aria-hidden": "true"
          })
        ]),
        m[2] || (m[2] = t("span", { class: "kx-modal-head-text" }, [
          t("span", { class: "kx-modal-head-title" }, "All messages"),
          t("span", { class: "kx-modal-head-sub" }, "Each message with its sample values, through the current library.")
        ], -1))
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Render again",
          severity: "secondary",
          outlined: "",
          disabled: !r.value.length,
          onClick: ee
        }, {
          icon: E(() => [
            s(a(z), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: E(() => [
        r.value.length ? (l(), i("div", mt, [
          t("span", null, f(j.value), 1),
          s(a(Il), {
            class: "mail-gallery-bar",
            value: Math.round(le.value / (c.value ?? r.value.length) * 100),
            "show-value": !1,
            "aria-hidden": "true"
          }, null, 8, ["value"])
        ])) : V("", !0),
        x.value && !r.value.length ? (l(), i("p", ft, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[3] || (m[3] = Z("Listing messages…", -1))
        ])) : !x.value && !C.value && !r.value.length ? (l(), i("p", bt, "There are no messages yet.")) : V("", !0),
        t("ul", {
          ref_key: "list",
          ref: p,
          class: "mail-gallery"
        }, [
          (l(!0), i(W, null, fe(r.value, (I) => (l(), i("li", {
            key: I.name,
            "data-name": I.name,
            class: re(["mail-gallery-tile", { "mail-gallery-failed": I.state === "failed" }])
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-gallery-open",
              "aria-label": "Open " + I.title,
              onClick: (ae) => _(I.name)
            }, {
              default: E(() => [
                t("span", pt, f(I.title), 1),
                t("span", ht, f(I.subject ?? ""), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"]),
            I.warning ? (l(), i("p", gt, [
              s(a(z), {
                icon: "tabler:scissors",
                "aria-hidden": "true"
              }),
              Z(f(I.warning), 1)
            ])) : V("", !0),
            t("div", kt, [
              I.state === "waiting" ? (l(), i("p", $t, "Renders when shown.")) : I.state === "loading" ? (l(), i("p", wt, [
                s(a(z), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                m[4] || (m[4] = Z("Rendering…", -1))
              ])) : I.state === "failed" ? (l(), i("div", _t, [
                I.problem ? (l(), P(ba, {
                  key: 0,
                  problem: I.problem,
                  draft: { kind: "message", name: I.name }
                }, null, 8, ["problem", "draft"])) : (l(), i("p", xt, f(I.failure), 1))
              ])) : (l(), i("iframe", {
                key: 3,
                sandbox: "",
                srcdoc: I.document,
                title: I.title + " preview",
                tabindex: "-1"
              }, null, 8, Ct))
            ])
          ], 10, yt))), 128))
        ], 512),
        $.value || C.value ? (l(), i("div", Vt, [
          C.value ? (l(), i("span", St, f(C.value), 1)) : V("", !0),
          s(a(D), {
            label: C.value ? "Retry" : "Show more messages",
            severity: "secondary",
            outlined: "",
            loading: x.value,
            onClick: m[0] || (m[0] = (I) => A(a(o)))
          }, null, 8, ["label", "loading"])
        ])) : V("", !0)
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Ut = { class: "mail-source" }, Lt = { key: 0 }, At = { key: 1 }, Va = /* @__PURE__ */ ie({
  __name: "ResourceSource",
  props: {
    resource: {}
  },
  setup(e) {
    return (u, n) => (l(), i("span", Ut, [
      e.resource.state === "created" ? (l(), i("span", Lt, f((e.resource.kind === "asset" ? "Uploaded by " : "Created by ") + a(Ve)(e.resource.author_label, e.resource.author)), 1)) : (l(), i("span", At, "Included with " + f(e.resource.origin_label), 1)),
      e.resource.state === "customized" ? (l(), P(a(Le), {
        key: 2,
        severity: "info",
        value: e.resource.kind === "asset" ? "Replaced" : "Customized",
        class: "kx-tag-sm"
      }, null, 8, ["value"])) : V("", !0)
    ]));
  }
}), It = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, jt = {
  key: 1,
  class: "kx-err mail-error",
  role: "alert"
}, Et = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Nt = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, Mt = { class: "mail-toolbar" }, zt = {
  class: "mail-count",
  role: "status"
}, Ot = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, Pt = {
  key: 0,
  class: "mail-sub"
}, Dt = { class: "mail-kind" }, qt = { class: "mail-muted" }, Bt = {
  key: 2,
  class: "mail-more"
}, Ht = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ft = /* @__PURE__ */ ie({
  __name: "LibraryPage",
  props: {
    section: {}
  },
  setup(e) {
    const u = e, { library: n, go: d, create: y } = ye(), r = B(() => lt(u.section)), $ = b("all"), c = b(""), x = b("");
    let C;
    Q(c, (G) => {
      clearTimeout(C), C = setTimeout(() => {
        x.value = G.trim();
      }, 250);
    }), Q(() => u.section, () => {
      c.value = x.value = "", $.value = "all";
    });
    const o = ge([]), h = b(), T = b(), g = b(!0), S = b(!1), L = b(!1), k = b(!1), p = b(""), v = b(""), A = b(""), M = _e(), K = () => ({ kind: r.value, state: $.value === "all" ? void 0 : $.value, q: x.value || void 0 });
    async function ee(G = !1) {
      const R = M();
      g.value = !0;
      try {
        const U = await te.page(K());
        if (!R()) return;
        o.value = U.items, h.value = U.next_cursor, T.value = U.total, p.value = v.value = A.value = "", k.value = !1, S.value = !0;
      } catch (U) {
        if (!R()) return;
        k.value = We(U);
        const N = k.value ? "" : se(U, "The mail library could not be loaded.");
        G && S.value && !k.value ? A.value = N : p.value = N;
      } finally {
        R() && (g.value = !1);
      }
    }
    async function le() {
      if (g.value || !h.value || L.value) return;
      const G = M();
      L.value = !0, v.value = "";
      try {
        const R = await te.page({ ...K(), cursor: h.value });
        if (!G()) return;
        o.value = [...o.value, ...R.items], h.value = R.next_cursor, T.value = R.total;
      } catch (R) {
        G() && (v.value = se(R, "More resources could not be loaded."));
      } finally {
        L.value = !1;
      }
    }
    Q([r, $, x], () => {
      ee();
    }), Je(() => ee(S.value)), Ae("mail.library", () => {
      ee(S.value);
    });
    const q = B(() => {
      switch (r.value) {
        case "message":
          return { title: "Messages", description: "What recipients read. Each message follows its base template." };
        case "base":
          return { title: "Base templates", description: "The frame around messages: the page, the header and the footer." };
        case "part":
          return { title: "Parts", description: "Reusable pieces that templates include, such as the header, footer and buttons." };
        default:
          return { title: "All resources", description: "Everything your email is made of. Messages follow the base templates and parts they use." };
      }
    }), j = [
      { label: "All", value: "all" },
      { label: "Customized", value: "customized" },
      { label: "Created here", value: "created" },
      { label: "Original", value: "original" }
    ], _ = B(() => {
      const G = r.value ? he[r.value].toLowerCase() : "resource", R = T.value ?? o.value.length;
      return o.value.length < R ? `${o.value.length} of ${pe(R, G)}` : pe(R, G);
    });
    function O(G) {
      const R = G.used_by;
      return G.kind === "base" || G.kind === "asset" ? R?.messages ? pe(R.messages, "message") : "—" : G.kind === "message" ? R?.recent_sources ? pe(R.recent_sources, "recent sender") : "—" : "";
    }
    function w(G) {
      return G.base ? n.title("base", G.base) : "";
    }
    function m(G) {
      G.kind === "asset" ? d({ name: "library", section: "assets", asset: G.name }) : d({ name: "resource", kind: G.kind, resource: G.name, section: "content" });
    }
    const I = B(() => S.value && !p.value && r.value && !o.value.length && $.value === "all" && !x.value), ae = b(!1);
    return (G, R) => (l(), i(W, null, [
      s(sa, {
        title: q.value.title,
        description: q.value.description
      }, {
        actions: E(() => [
          !r.value || r.value === "message" ? (l(), P(a(D), {
            key: 0,
            label: "Preview all messages",
            severity: "secondary",
            outlined: "",
            onClick: R[0] || (R[0] = (U) => ae.value = !0)
          }, {
            icon: E(() => [
              s(a(z), {
                icon: "tabler:eye",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : V("", !0),
          s(a(D), {
            label: r.value ? "New " + a(he)[r.value].toLowerCase() : "New",
            onClick: R[1] || (R[1] = (U) => a(y)({ kind: r.value }))
          }, {
            icon: E(() => [
              s(a(z), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["label"])
        ]),
        _: 1
      }, 8, ["title", "description"]),
      k.value ? (l(), i("p", It, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        R[9] || (R[9] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : p.value ? (l(), i("div", jt, [
        t("span", null, f(p.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: R[2] || (R[2] = (U) => ee())
        })
      ])) : V("", !0),
      A.value ? (l(), i("div", Et, [
        t("span", null, f(A.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: R[3] || (R[3] = (U) => ee(!0))
        })
      ])) : g.value && !S.value ? (l(), i("p", Nt, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        R[10] || (R[10] = Z("Loading mail library…", -1))
      ])) : I.value && r.value ? (l(), P(_a, {
        key: 4,
        icon: a(be)[r.value],
        title: "No " + a(pa)[r.value].toLowerCase() + " yet",
        hint: "Create a " + a(he)[r.value].toLowerCase() + " from blank or from an existing one.",
        cta: "New " + a(he)[r.value].toLowerCase(),
        "cta-icon": "tabler:plus",
        onCta: R[4] || (R[4] = (U) => a(y)({ kind: r.value }))
      }, null, 8, ["icon", "title", "hint", "cta"])) : S.value ? (l(), i(W, { key: 5 }, [
        t("div", Mt, [
          s(a(Ce), {
            modelValue: $.value,
            "onUpdate:modelValue": R[5] || (R[5] = (U) => $.value = U),
            options: j,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Show resources"
          }, null, 8, ["modelValue"]),
          s(a(ka), { class: "mail-search" }, {
            default: E(() => [
              s(a($a), null, {
                default: E(() => [
                  s(a(z), {
                    icon: g.value ? "tabler:loader-2" : "tabler:search",
                    class: re({ spin: g.value }),
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "class"])
                ]),
                _: 1
              }),
              s(a(ue), {
                modelValue: c.value,
                "onUpdate:modelValue": R[6] || (R[6] = (U) => c.value = U),
                fluid: "",
                type: "search",
                maxlength: "1024",
                "aria-label": "Search " + q.value.title.toLowerCase(),
                placeholder: "Search names and content…"
              }, null, 8, ["modelValue", "aria-label"])
            ]),
            _: 1
          }),
          t("span", zt, f(_.value), 1)
        ]),
        o.value.length ? (l(), P(a(ga), {
          key: 1,
          value: o.value,
          "data-key": (U) => U.kind + "/" + U.name,
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": q.value.title } },
          onRowClick: R[7] || (R[7] = (U) => m(U.data))
        }, {
          default: E(() => [
            s(a(ve), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: E(({ data: U }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: U.title,
                  onClick: Te((N) => m(U), ["stop"])
                }, null, 8, ["label", "onClick"]),
                U.description ? (l(), i("span", Pt, f(U.description), 1)) : V("", !0)
              ]),
              _: 1
            }),
            r.value ? V("", !0) : (l(), P(a(ve), {
              key: 0,
              header: "Kind",
              "header-class": "mail-col-kind",
              "body-class": "mail-col-kind"
            }, {
              body: E(({ data: U }) => [
                t("span", Dt, [
                  s(a(z), {
                    icon: a(be)[U.kind],
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  Z(f(a(he)[U.kind]), 1)
                ])
              ]),
              _: 1
            })),
            r.value === "message" ? (l(), P(a(ve), {
              key: 1,
              header: "Base template"
            }, {
              body: E(({ data: U }) => [
                w(U) === void 0 ? (l(), P(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i(W, { key: 1 }, [
                  Z(f(w(U)), 1)
                ], 64))
              ]),
              _: 1
            })) : V("", !0),
            s(a(ve), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: E(({ data: U }) => [
                s(Va, { resource: U }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            r.value !== "part" ? (l(), P(a(ve), {
              key: 2,
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: E(({ data: U }) => [
                Z(f(O(U)), 1)
              ]),
              _: 1
            })) : V("", !0),
            s(a(ve), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: E(({ data: U }) => [
                t("span", qt, f(U.state === "original" ? "—" : a(Ba)(U.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value", "data-key", "pt"])) : (l(), i("p", Ot, "Nothing matches. Try another name or a word from the template.")),
        h.value ? (l(), i("div", Bt, [
          v.value ? (l(), i("span", Ht, f(v.value), 1)) : V("", !0),
          s(a(D), {
            label: v.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: L.value,
            disabled: g.value,
            onClick: le
          }, null, 8, ["label", "loading", "disabled"])
        ])) : V("", !0)
      ], 64)) : V("", !0),
      s(Rt, {
        visible: ae.value,
        onClose: R[8] || (R[8] = (U) => ae.value = !1)
      }, null, 8, ["visible"])
    ], 64));
  }
}), Jt = /* @__PURE__ */ ie({
  __name: "SettingsDraftActions",
  props: {
    busy: { type: Boolean },
    discardDisabled: { type: Boolean },
    reviewDisabled: { type: Boolean }
  },
  emits: ["discard", "review"],
  setup(e) {
    return (u, n) => (l(), i(W, null, [
      s(a(Le), {
        severity: "warn",
        value: "Unsaved changes"
      }),
      s(a(D), {
        label: "Discard",
        type: "button",
        severity: "secondary",
        outlined: "",
        disabled: e.busy || e.discardDisabled,
        onClick: n[0] || (n[0] = (d) => u.$emit("discard"))
      }, {
        icon: E(() => [
          s(a(z), {
            icon: "tabler:restore",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["disabled"]),
      s(a(D), {
        label: "Review changes",
        type: "button",
        disabled: e.busy || e.reviewDisabled,
        loading: e.busy,
        onClick: n[1] || (n[1] = (d) => u.$emit("review", d.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
});
function Wt(e) {
  return JSON.parse(JSON.stringify(e));
}
function xe(e) {
  const u = Wt(e);
  return {
    kind: u.kind,
    name: u.name,
    title: u.title,
    description: u.description,
    html: u.html,
    text: u.text,
    base: u.base,
    subject: u.subject,
    schema: u.schema,
    samples: u.samples
  };
}
function Kt(e, u) {
  return JSON.stringify(xe(e)) === JSON.stringify(xe(u));
}
function Yt(e, u, n, d, y) {
  const r = { type: "object", properties: {} };
  return e === "message" ? {
    kind: e,
    name: u,
    title: n,
    description: d,
    base: y,
    subject: n,
    schema: r,
    samples: {},
    html: `{{ block body() }}
  <p>Write your message here.</p>
{{ end }}
`,
    text: `{{ block body() }}
Write your message here.
{{ end }}
`
  } : e === "base" ? {
    kind: e,
    name: u,
    title: n,
    description: d,
    schema: r,
    samples: {},
    html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>{{ message.subject }}</title>
</head>
<body>
  {{ block body() }}{{ end }}
</body>
</html>
`,
    text: `{{ block body() }}{{ end }}
`
  } : { kind: e, name: u, title: n, description: d, schema: r, samples: {}, html: `<p>{{ site.title }}</p>
`, text: `{{ site.title }}
` };
}
function Gt(e) {
  if (typeof e == "string") return JSON.stringify(e);
  if (typeof e == "number" || typeof e == "boolean") return String(e);
}
function Zt(e) {
  const u = [], n = e.samples;
  for (const [d, y] of Object.entries(e.schema.properties)) {
    const r = Gt(n[d] ?? y.default ?? (y.type === "string" ? "" : null));
    r !== void 0 && u.push(`${JSON.stringify(d)}, ${r}`);
  }
  return u.length ? `{{ include "/part/${e.name}" map(${u.join(", ")}) }}` : `{{ include "/part/${e.name}" }}`;
}
function ll(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ assets.${e} }}` : `{{ assets[${JSON.stringify(e)}] }}`;
}
function Qt(e, u, n) {
  return `<img src="${ll(e)}" alt="${u.replace(/"/g, "&quot;")}" style="display:block;border:0;max-width:100%;height:auto;">`;
}
const Xt = /* @__PURE__ */ new Set(["site", "sender", "message", "assets", "vars"]);
function es(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) && !Xt.has(e) ? `{{ ${e} }}` : /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ vars.${e} }}` : `{{ vars[${JSON.stringify(e)}] }}`;
}
const as = "{{ block body() }}{{ end }}", ls = { class: "mail-picker-search" }, ts = ["for"], ss = {
  key: 0,
  class: "mail-kind"
}, is = { key: 1 }, ns = {
  key: 0,
  class: "mail-picker-more"
}, Ye = /* @__PURE__ */ ie({
  __name: "ResourcePicker",
  props: /* @__PURE__ */ ua({
    kind: {},
    label: {},
    placeholder: {},
    names: {},
    exclude: {},
    extra: {},
    disabled: { type: Boolean },
    showClear: { type: Boolean },
    fluid: { type: Boolean },
    inputId: {}
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const u = e, n = Da(e, "modelValue"), { library: d } = ye(), y = b(""), r = ge([]), $ = b(!1), c = b(!1), x = b(""), C = me(), o = _e();
    async function h() {
      const k = o();
      c.value = !0;
      try {
        const p = u.names?.slice(0, Me), v = p && !p.length ? { items: [] } : await d.search(u.kind, y.value || void 0, p);
        if (!k()) return;
        r.value = v.items, $.value = !!v.next_cursor || (u.names?.length ?? 0) > Me, x.value = "";
      } catch (p) {
        k() && (x.value = se(p, "The choices could not be loaded."));
      } finally {
        k() && (c.value = !1);
      }
    }
    let T;
    Q(y, () => {
      clearTimeout(T), T = setTimeout(() => {
        h();
      }, 250);
    }), Q(() => [u.kind, u.names?.join(",")], () => {
      h();
    }), la(() => clearTimeout(T));
    function g() {
      !r.value.length && !c.value && h();
    }
    const S = B(() => {
      const k = r.value.filter((v) => v.name !== u.exclude).map((v) => ({ value: v.name, label: v.title })), p = n.value;
      return p && !k.some((v) => v.value === p) && !u.extra?.some((v) => v.value === p) && k.unshift({ value: p, label: d.title(u.kind, p) ?? p }), [...u.extra ?? [], ...k];
    }), L = B(() => {
      const k = n.value;
      return k ? u.extra?.find((p) => p.value === k)?.label ?? d.title(u.kind, k) : "";
    });
    return (k, p) => (l(), P(a(wa), {
      modelValue: n.value,
      "onUpdate:modelValue": p[2] || (p[2] = (v) => n.value = v),
      options: S.value,
      "option-label": "label",
      "option-value": "value",
      "append-to": "self",
      "input-id": e.inputId,
      placeholder: e.placeholder,
      "aria-label": e.label,
      disabled: e.disabled,
      "show-clear": e.showClear,
      fluid: e.fluid,
      loading: c.value,
      "empty-message": x.value || (y.value ? "Nothing matches." : "Nothing to choose yet."),
      onShow: g
    }, {
      header: E(() => [
        t("div", ls, [
          t("label", {
            class: "mail-sr-only",
            for: a(C)
          }, "Search " + f(e.label.toLowerCase()), 9, ts),
          s(a(ue), {
            id: a(C),
            modelValue: y.value,
            "onUpdate:modelValue": p[0] || (p[0] = (v) => y.value = v),
            type: "search",
            size: "small",
            fluid: "",
            placeholder: "Search…",
            onKeydown: p[1] || (p[1] = Te(() => {
            }, ["stop"]))
          }, null, 8, ["id", "modelValue"])
        ])
      ]),
      value: E(({ value: v, placeholder: A }) => [
        v ? (l(), i("span", ss, [
          s(a(z), {
            icon: a(be)[e.kind],
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Z(f(L.value ?? ""), 1)
        ])) : (l(), i("span", is, f(A), 1))
      ]),
      footer: E(() => [
        $.value ? (l(), i("p", ns, "Showing the first matches. Search to find others.")) : V("", !0)
      ]),
      _: 1
    }, 8, ["modelValue", "options", "input-id", "placeholder", "aria-label", "disabled", "show-clear", "fluid", "loading", "empty-message"]));
  }
}), os = {
  class: "mail-preview",
  "aria-label": "Preview"
}, rs = { class: "mail-preview-bar" }, us = {
  key: 0,
  class: "mail-preview-with"
}, ds = ["for"], cs = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, vs = {
  key: 1,
  class: "mail-field-hint"
}, ms = {
  key: 1,
  class: "mail-preview-busy",
  role: "status"
}, fs = {
  key: 2,
  class: "mail-preview-envelope"
}, bs = ["aria-busy"], ys = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, ps = {
  key: 1,
  class: "mail-muted mail-preview-empty"
}, hs = ["srcdoc", "title"], gs = {
  key: 1,
  class: "mail-preview-text"
}, ks = {
  key: 3,
  class: "mail-preview-foot mail-preview-problem",
  role: "status"
}, $s = {
  key: 4,
  class: "mail-preview-foot mail-preview-problem",
  role: "alert"
}, ws = {
  key: 5,
  class: "mail-preview-foot"
}, _s = /* @__PURE__ */ ie({
  __name: "PreviewPane",
  props: {
    draft: {},
    messages: {}
  },
  emits: ["problem"],
  setup(e, { emit: u }) {
    const n = e, d = u, { library: y, delivery: r } = ye(), $ = { message: me() }, c = b("email"), x = b("desktop"), C = [{ label: "Email", value: "email" }, { label: "Plain text", value: "text" }], o = [{ label: "Desktop", value: "desktop", icon: "tabler:device-desktop" }, { label: "Phone", value: "phone", icon: "tabler:device-mobile" }], h = b(""), T = b(""), g = b("");
    async function S() {
      if (n.draft.kind === "message") return;
      const m = n.messages?.slice(0, Me);
      try {
        const I = m && !m.length ? void 0 : await y.search("message", void 0, m);
        T.value = I?.items[0]?.name ?? "", (!h.value || n.messages && !n.messages.includes(h.value)) && (h.value = T.value), g.value = "";
      } catch (I) {
        g.value = se(I, "The messages could not be loaded.");
      }
    }
    Q(() => n.messages?.join(","), () => {
      S();
    }, { immediate: !0 });
    const L = B(() => n.draft.kind !== "message" && h.value && h.value === T.value ? "The first message in the library. Choose another to see it around different content." : ""), k = B(() => n.draft.kind === "message" ? n.draft.name : h.value), p = ge(), v = b(!1), A = b(), M = b(""), K = _e();
    let ee, le = !1, q = !1;
    async function j() {
      const m = k.value;
      if (!m) return;
      if (le) {
        q = !0;
        return;
      }
      le = !0;
      const I = K();
      v.value = !0;
      try {
        const ae = await te.preview(m, [n.draft]);
        if (!I()) return;
        p.value = ae, A.value = void 0, M.value = "";
      } catch (ae) {
        if (!I()) return;
        const G = Fe(ae);
        A.value = G ? { ...G, previewOf: m } : void 0, M.value = A.value ? "" : se(ae, "The preview could not be rendered.");
      } finally {
        le = !1, I() && (v.value = !1), q && (q = !1, j());
      }
    }
    function _() {
      clearTimeout(ee), ee = setTimeout(() => {
        j();
      }, 450);
    }
    Q(() => JSON.stringify(n.draft), _), Q(k, () => {
      p.value = void 0, j();
    }, { immediate: !0 }), Q(A, (m) => d("problem", m)), la(() => clearTimeout(ee));
    const O = B(() => p.value?.html ? Ca(p.value.html, p.value.inline_assets) : ""), w = B(() => {
      const m = r.value?.from;
      return m ? m.name ? `${m.name} <${m.address}>` : m.address : "";
    });
    return (m, I) => (l(), i("section", os, [
      t("div", rs, [
        s(a(Ce), {
          modelValue: c.value,
          "onUpdate:modelValue": I[0] || (I[0] = (ae) => c.value = ae),
          options: C,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview format"
        }, null, 8, ["modelValue"]),
        c.value === "email" ? (l(), P(a(Ce), {
          key: 0,
          modelValue: x.value,
          "onUpdate:modelValue": I[1] || (I[1] = (ae) => x.value = ae),
          options: o,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview width"
        }, {
          option: E(({ option: ae }) => [
            s(a(z), {
              class: "mail-preview-format-icon",
              icon: ae.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            Z(f(ae.label), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])) : V("", !0)
      ]),
      e.draft.kind !== "message" ? (l(), i("div", us, [
        t("label", {
          for: $.message
        }, "Preview with", 8, ds),
        s(Ye, {
          class: "mail-preview-picker",
          modelValue: h.value,
          "onUpdate:modelValue": I[2] || (I[2] = (ae) => h.value = ae),
          kind: "message",
          label: "Preview with",
          "input-id": $.message,
          names: e.messages,
          placeholder: "Choose a message…"
        }, null, 8, ["modelValue", "input-id", "names"]),
        g.value ? (l(), i("small", cs, f(g.value), 1)) : L.value ? (l(), i("small", vs, f(L.value), 1)) : V("", !0)
      ])) : V("", !0),
      v.value && p.value ? (l(), i("p", ms, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        I[3] || (I[3] = Z("Updating the preview…", -1))
      ])) : V("", !0),
      p.value ? (l(), i("dl", fs, [
        w.value ? (l(), i(W, { key: 0 }, [
          I[4] || (I[4] = t("dt", null, "From", -1)),
          t("dd", null, f(w.value), 1)
        ], 64)) : V("", !0),
        I[5] || (I[5] = t("dt", null, "Subject", -1)),
        t("dd", null, f(p.value.subject), 1)
      ])) : V("", !0),
      t("div", {
        class: re(["mail-preview-body", ["mail-preview-" + x.value, { "mail-preview-stale": A.value || M.value }]]),
        "aria-busy": v.value
      }, [
        !p.value && v.value ? (l(), i("p", ys, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          I[6] || (I[6] = Z("Rendering preview…", -1))
        ])) : k.value ? p.value ? (l(), i(W, { key: 2 }, [
          c.value === "email" ? (l(), i("iframe", {
            key: 0,
            class: "mail-preview-frame",
            sandbox: "",
            srcdoc: O.value,
            title: "Email preview: " + (p.value.subject ?? "")
          }, null, 8, hs)) : (l(), i("pre", gs, f(p.value.text), 1))
        ], 64)) : V("", !0) : (l(), i("p", ps, "Choose a message to see this " + f(e.draft.kind === "base" ? "base template" : "part") + " around real content.", 1))
      ], 10, bs),
      (l(!0), i(W, null, fe(p.value?.warnings ?? [], (ae) => (l(), i("p", {
        key: ae.code,
        class: "mail-preview-foot mail-preview-warning",
        role: "status"
      }, [
        s(a(z), {
          icon: "tabler:scissors",
          "aria-hidden": "true"
        }),
        t("span", null, f(a(qa)(ae)), 1)
      ]))), 128)),
      A.value ? (l(), i("p", ks, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, f(p.value ? "The preview shows the last version that rendered." : "Nothing to show until it renders.") + " The problem is shown beside the source.", 1)
      ])) : M.value ? (l(), i("p", $s, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, f(M.value), 1)
      ])) : (l(), i("p", ws, [
        s(a(z), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        Z(" " + f(e.draft.kind === "message" ? "Filled with the sample values from Variables." : "Your unsaved version around a real message, filled with its sample values."), 1)
      ]))
    ]));
  }
}), xs = { class: "kx-modal-head-icon" }, Cs = { class: "kx-modal-head-text" }, Vs = { class: "kx-modal-head-sub" }, Ss = { class: "mail-change-list" }, Ts = { class: "mail-muted" }, Rs = { class: "mail-field" }, Us = ["for"], Ls = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "alert"
}, As = { class: "mail-failure-body" }, Is = { class: "mail-dependents" }, js = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, Es = /* @__PURE__ */ ie({
  __name: "ReviewDialog",
  props: {
    visible: { type: Boolean },
    saved: {},
    draft: {},
    busy: { type: Boolean },
    error: {},
    dependents: {},
    suggestedNote: {}
  },
  emits: ["close", "save"],
  setup(e, { emit: u }) {
    const n = e, d = u, { library: y, go: r } = ye(), $ = b(""), c = me();
    Q(() => n.visible, (h) => {
      h && ($.value = n.suggestedNote ?? "");
    }), we(() => n.visible);
    const x = B(() => {
      const h = n.saved, T = n.draft, g = [];
      return (h.title !== T.title || h.description !== T.description) && g.push("Name and description"), h.base !== T.base && g.push(`Base template: ${y.title("base", T.base ?? "") ?? T.base}`), h.subject !== T.subject && g.push("Subject"), h.html !== T.html && g.push("HTML"), h.text !== T.text && g.push("Plain text"), (JSON.stringify(h.schema.properties) !== JSON.stringify(T.schema.properties) || JSON.stringify(h.schema.required ?? []) !== JSON.stringify(T.schema.required ?? [])) && g.push(T.kind === "message" ? "Variables" : "Inputs"), JSON.stringify(h.samples) !== JSON.stringify(T.samples) && g.push("Sample values"), g;
    }), C = B(() => n.draft.kind === "message" ? "Email sent after you save uses this version." : `Every message that uses this ${he[n.draft.kind].toLowerCase()} changes when you save.`), o = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (h, T) => (l(), P(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !e.busy,
      "close-on-escape": !e.busy,
      class: "mail-dialog",
      pt: o,
      "aria-label": "Review changes",
      "onUpdate:visible": T[3] || (T[3] = (g) => {
        g || d("close");
      })
    }, {
      header: E(() => [
        t("span", xs, [
          s(a(z), {
            icon: "tabler:checklist",
            "aria-hidden": "true"
          })
        ]),
        t("span", Cs, [
          T[4] || (T[4] = t("span", { class: "kx-modal-head-title" }, "Review changes", -1)),
          t("span", Vs, f(e.draft.title), 1)
        ])
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Keep editing",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: T[2] || (T[2] = (g) => d("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Save",
          type: "submit",
          form: "mail-review",
          loading: e.busy,
          disabled: !!e.dependents
        }, null, 8, ["loading", "disabled"])
      ]),
      default: E(() => [
        t("form", {
          id: "mail-review",
          class: "mail-form",
          onSubmit: T[1] || (T[1] = Te((g) => d("save", $.value.trim()), ["prevent"]))
        }, [
          t("div", null, [
            T[5] || (T[5] = t("p", { class: "mail-field-label" }, "Changed", -1)),
            t("ul", Ss, [
              (l(!0), i(W, null, fe(x.value, (g) => (l(), i("li", { key: g }, f(g), 1))), 128))
            ])
          ]),
          t("p", Ts, f(C.value) + " The previous version stays in History.", 1),
          t("div", Rs, [
            t("label", {
              class: "mail-field-label",
              for: a(c)
            }, "Note for History", 8, Us),
            s(a(ue), {
              id: a(c),
              modelValue: $.value,
              "onUpdate:modelValue": T[0] || (T[0] = (g) => $.value = g),
              placeholder: "What changed and why…",
              disabled: e.busy
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          e.dependents ? (l(), i("div", Ls, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("div", As, [
              t("strong", null, f(e.dependents.names.length === 1 ? "1 message would break" : e.dependents.names.length + " messages would break") + ".", 1),
              t("span", null, f(e.dependents.reason), 1),
              t("span", Is, [
                (l(!0), i(W, null, fe(e.dependents.names, (g) => (l(), P(a(D), {
                  key: g,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: a(y).title("message", g) ?? g,
                  onClick: (S) => {
                    d("close"), a(r)({ name: "resource", kind: "message", resource: g, section: "content" });
                  }
                }, null, 8, ["label", "onClick"]))), 128))
              ])
            ])
          ])) : e.error ? (l(), i("p", js, f(e.error), 1)) : V("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), Ns = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ms = { class: "kx-modal-head-icon" }, zs = { class: "kx-modal-head-text" }, Os = { class: "kx-modal-head-title" }, Ps = { class: "mail-field" }, Ds = ["for"], qs = { class: "kx-modal-head-icon" }, Bs = { class: "kx-modal-head-text" }, Hs = { class: "kx-modal-head-title" }, Fs = /* @__PURE__ */ ie({
  __name: "InsertMenu",
  props: {
    draft: {},
    face: {}
  },
  emits: ["insert"],
  setup(e, { expose: u, emit: n }) {
    const d = e, y = n, { library: r } = ye(), $ = b(), c = b(""), x = b({});
    async function C(j) {
      try {
        const _ = await r.search(j);
        x.value = { ...x.value, [j]: _ };
      } catch (_) {
        c.value = se(_, j === "part" ? "The parts could not be loaded." : "The images could not be loaded.");
      }
    }
    function o(j) {
      c.value = "", x.value = {}, C("part"), d.face === "html" && C("asset"), $.value?.toggle(j);
    }
    const h = b(), T = b();
    we(() => !!h.value);
    function g(j) {
      T.value = void 0, h.value = j;
    }
    function S() {
      const j = h.value, _ = T.value;
      h.value = void 0, !(!j || !_) && (j === "part" ? p(_) : K(_, r.title("asset", _) ?? _));
    }
    u({ toggle: o });
    const L = [
      { name: "site.title", label: "Workspace name" },
      { name: "site.url", label: "Workspace address" },
      { name: "sender.name", label: "Sender’s name" },
      { name: "message.subject", label: "Subject" }
    ], k = (j) => ({ label: j, disabled: !0, icon: "tabler:loader-2" });
    async function p(j) {
      c.value = "";
      try {
        y("insert", Zt(await te.get({ kind: "part", name: j })));
      } catch (_) {
        c.value = se(_, "The part could not be read.");
      }
    }
    const v = b(), A = b(""), M = me();
    we(() => !!v.value);
    async function K(j, _) {
      c.value = "";
      try {
        await te.get({ kind: "asset", name: j }), v.value = { name: j, title: _ }, A.value = _;
      } catch (O) {
        c.value = se(O, "The image could not be read.");
      }
    }
    function ee() {
      v.value && (y("insert", Qt(v.value.name, A.value)), v.value = void 0);
    }
    const le = B(() => {
      const j = Object.entries(d.draft.schema.properties).map(([m]) => ({
        label: m,
        icon: "tabler:variable",
        command: () => y("insert", d.draft.kind === "part" ? `{{ .${m} }}` : es(m))
      })), _ = [{
        label: d.draft.kind === "part" ? "Inputs and values" : "Variables and values",
        items: [...j, ...L.map((m) => ({
          label: m.label,
          icon: "tabler:world",
          command: () => y("insert", `{{ ${m.name} }}`)
        }))]
      }], O = x.value.part, w = (O?.items ?? []).filter((m) => !(d.draft.kind === "part" && m.name === d.draft.name));
      if (_.push({ label: "Parts", items: O ? w.length ? [
        ...w.map((m) => ({ label: m.title, icon: be.part, command: () => {
          p(m.name);
        } })),
        ...O.next_cursor ? [{ label: "Find another part…", icon: "tabler:search", command: () => g("part") }] : []
      ] : [{ label: "There are no parts to include yet.", disabled: !0 }] : [k("Loading parts…")] }), d.face === "html") {
        const m = x.value.asset, I = m?.items ?? [];
        _.push({ label: "Images", items: m ? I.length ? [
          ...I.map((ae) => ({ label: ae.title, icon: be.asset, command: () => {
            K(ae.name, ae.title);
          } })),
          ...m.next_cursor ? [{ label: "Find another image…", icon: "tabler:search", command: () => g("asset") }] : []
        ] : [{ label: "There are no images yet. Upload one in Images.", disabled: !0 }] : [k("Loading images…")] });
      }
      return d.draft.kind === "base" && _.push({ label: "Layout", items: [{
        label: "Message body",
        icon: "tabler:layout-rows",
        command: () => y("insert", as)
      }] }), _;
    }), q = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (j, _) => (l(), i(W, null, [
      s(a(jl), {
        ref_key: "menu",
        ref: $,
        model: le.value,
        popup: "",
        "aria-label": "Insert into " + (e.face === "html" ? "HTML" : "plain text"),
        pt: { root: { style: "max-height: min(420px, 70vh); overflow-y: auto; min-width: 260px" } }
      }, {
        itemicon: E(({ item: O, class: w }) => [
          O.icon ? (l(), P(a(z), {
            key: 0,
            icon: O.icon,
            class: re(w),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"])) : V("", !0)
        ]),
        _: 1
      }, 8, ["model", "aria-label"]),
      c.value ? (l(), i("p", Ns, f(c.value), 1)) : V("", !0),
      s(a(Se), {
        visible: !!v.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: q,
        "aria-label": "Insert image",
        "onUpdate:visible": _[2] || (_[2] = (O) => {
          O || (v.value = void 0);
        })
      }, {
        header: E(() => [
          t("span", Ms, [
            s(a(z), {
              icon: "tabler:photo-plus",
              "aria-hidden": "true"
            })
          ]),
          t("span", zs, [
            t("span", Os, "Insert " + f(v.value?.title), 1),
            _[6] || (_[6] = t("span", { class: "kx-modal-head-sub" }, "Added at the cursor in HTML.", -1))
          ])
        ]),
        footer: E(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: _[1] || (_[1] = (O) => v.value = void 0)
          }),
          s(a(D), {
            label: "Insert image",
            type: "submit",
            form: "mail-insert-image"
          })
        ]),
        default: E(() => [
          t("form", {
            id: "mail-insert-image",
            class: "mail-form",
            onSubmit: Te(ee, ["prevent"])
          }, [
            t("div", Ps, [
              t("label", {
                class: "mail-field-label",
                for: a(M)
              }, "Alternative text", 8, Ds),
              s(a(ue), {
                id: a(M),
                modelValue: A.value,
                "onUpdate:modelValue": _[0] || (_[0] = (O) => A.value = O),
                autofocus: ""
              }, null, 8, ["id", "modelValue"]),
              _[7] || (_[7] = t("small", { class: "mail-field-hint" }, "Shown when the image does not load, and read aloud by screen readers.", -1))
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible"]),
      s(a(Se), {
        visible: !!h.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: q,
        "aria-label": h.value === "part" ? "Find a part" : "Find an image",
        "onUpdate:visible": _[5] || (_[5] = (O) => {
          O || (h.value = void 0);
        })
      }, {
        header: E(() => [
          t("span", qs, [
            s(a(z), {
              icon: h.value === "part" ? a(be).part : a(be).asset,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          t("span", Bs, [
            t("span", Hs, f(h.value === "part" ? "Insert a part" : "Insert an image"), 1),
            _[8] || (_[8] = t("span", { class: "kx-modal-head-sub" }, "Search the library, then insert at the cursor.", -1))
          ])
        ]),
        footer: E(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: _[4] || (_[4] = (O) => h.value = void 0)
          }),
          s(a(D), {
            label: "Insert",
            disabled: !T.value,
            onClick: S
          }, null, 8, ["disabled"])
        ]),
        default: E(() => [
          h.value ? (l(), P(Ye, {
            key: 0,
            modelValue: T.value,
            "onUpdate:modelValue": _[3] || (_[3] = (O) => T.value = O),
            kind: h.value,
            label: h.value === "part" ? "Part" : "Image",
            fluid: "",
            exclude: h.value === "part" && e.draft.kind === "part" ? e.draft.name : void 0,
            placeholder: "Choose…"
          }, null, 8, ["modelValue", "kind", "label", "exclude"])) : V("", !0)
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])
    ], 64));
  }
}), Js = ["disabled", "inert"], Ws = { class: "mail-form" }, Ks = { class: "mail-field" }, Ys = ["for"], Gs = { class: "mail-field" }, Zs = ["for"], Qs = { class: "mail-field-hint" }, Xs = { class: "mail-mono" }, ei = { class: "mail-field" }, ai = ["for"], li = { class: "mail-base-row" }, ti = ["id"], si = { class: "mail-code-frame mail-code-subject" }, ii = { class: "mail-face-bar" }, ni = { class: "mail-code-frame mail-code-body" }, oi = /* @__PURE__ */ ie({
  __name: "SourceEditor",
  props: {
    draft: {},
    problem: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const u = da(() => import("./CodeEditor-CCN_mhSU.js")), n = e, { go: d } = ye(), y = { base: me(), title: me(), description: me(), face: me() }, r = b("html"), $ = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], c = b(), x = b();
    function C(T) {
      c.value?.insert(T);
    }
    const o = B(() => {
      const T = n.problem;
      if (T)
        return T.face === "html" || T.face === "text" || T.face === "subject" ? T.face : r.value;
    }), h = B(() => (n.draft.kind === "message" ? "Body" : "Source") + (r.value === "html" ? ", HTML" : ", plain text"));
    return (T, g) => (l(), i("fieldset", {
      class: "mail-source-column",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      s(Ha, { label: "Name and description" }, {
        default: E(() => [
          t("div", Ws, [
            t("div", Ks, [
              t("label", {
                class: "mail-field-label",
                for: y.title
              }, "Name", 8, Ys),
              s(a(ue), {
                id: y.title,
                modelValue: e.draft.title,
                "onUpdate:modelValue": g[0] || (g[0] = (S) => e.draft.title = S)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", Gs, [
              t("label", {
                class: "mail-field-label",
                for: y.description
              }, "Description", 8, Zs),
              s(a(ue), {
                id: y.description,
                modelValue: e.draft.description,
                "onUpdate:modelValue": g[1] || (g[1] = (S) => e.draft.description = S)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("p", Qs, [
              g[9] || (g[9] = Z("Reference ", -1)),
              t("span", Xs, f(e.draft.name), 1),
              Z(", used to " + f(e.draft.kind === "message" ? "send" : "include") + " it. It cannot change.", 1)
            ])
          ])
        ]),
        _: 1
      }),
      e.draft.kind === "message" ? (l(), i(W, { key: 0 }, [
        t("div", ei, [
          t("label", {
            class: "mail-field-label",
            for: y.base
          }, "Base template", 8, ai),
          t("div", li, [
            s(Ye, {
              modelValue: e.draft.base,
              "onUpdate:modelValue": g[2] || (g[2] = (S) => e.draft.base = S),
              kind: "base",
              label: "Base template",
              "input-id": y.base,
              class: "mail-base-select"
            }, null, 8, ["modelValue", "input-id"]),
            e.draft.base ? (l(), P(a(D), {
              key: 0,
              text: "",
              label: "Open",
              severity: "secondary",
              onClick: g[3] || (g[3] = (S) => a(d)({ name: "resource", kind: "base", resource: e.draft.base, section: "content" }))
            })) : V("", !0)
          ])
        ]),
        t("div", {
          class: re(["mail-field", { "mail-field-invalid": o.value === "subject" }])
        }, [
          t("span", {
            id: y.face + "-subject",
            class: "mail-field-label"
          }, "Subject", 8, ti),
          t("div", si, [
            s(a(u), {
              modelValue: e.draft.subject,
              "onUpdate:modelValue": g[4] || (g[4] = (S) => e.draft.subject = S),
              label: "Subject"
            }, null, 8, ["modelValue"])
          ]),
          e.problem && o.value === "subject" ? (l(), P(ba, {
            key: 0,
            problem: e.problem,
            draft: e.draft
          }, null, 8, ["problem", "draft"])) : V("", !0)
        ], 2)
      ], 64)) : V("", !0),
      t("div", {
        class: re(["mail-field", { "mail-field-invalid": e.problem && o.value !== "subject" }])
      }, [
        t("div", ii, [
          s(a(Ce), {
            modelValue: r.value,
            "onUpdate:modelValue": g[5] || (g[5] = (S) => r.value = S),
            options: $,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": (e.draft.kind === "message" ? "Body" : "Source") + " format"
          }, null, 8, ["modelValue", "aria-label"]),
          s(a(D), {
            label: "Insert",
            severity: "secondary",
            outlined: "",
            size: "small",
            "aria-haspopup": "true",
            onClick: g[6] || (g[6] = (S) => x.value?.toggle(S))
          }, {
            icon: E(() => [
              s(a(z), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        t("div", ni, [
          r.value === "html" ? (l(), P(a(u), {
            ref_key: "editor",
            ref: c,
            key: "html",
            modelValue: e.draft.html,
            "onUpdate:modelValue": g[7] || (g[7] = (S) => e.draft.html = S),
            label: h.value
          }, null, 8, ["modelValue", "label"])) : (l(), P(a(u), {
            ref_key: "editor",
            ref: c,
            key: "text",
            modelValue: e.draft.text,
            "onUpdate:modelValue": g[8] || (g[8] = (S) => e.draft.text = S),
            label: h.value
          }, null, 8, ["modelValue", "label"]))
        ]),
        e.problem && o.value !== "subject" ? (l(), P(ba, {
          key: 0,
          problem: e.problem,
          draft: e.draft
        }, null, 8, ["problem", "draft"])) : V("", !0)
      ], 2),
      s(Fs, {
        ref_key: "inserter",
        ref: x,
        draft: e.draft,
        face: r.value,
        onInsert: C
      }, null, 8, ["draft", "face"])
    ], 8, Js));
  }
}), ri = { class: "mail-value-field" }, ui = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Oa = /* @__PURE__ */ ie({
  __name: "ValueField",
  props: /* @__PURE__ */ ua({
    type: {},
    itemType: {},
    label: {},
    disabled: { type: Boolean }
  }, {
    modelValue: { type: [null, Boolean, Number, String, Array, Object] },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ua(["invalid"], ["update:modelValue"]),
  setup(e, { emit: u }) {
    const n = e, d = Da(e, "modelValue"), y = u, r = (p) => p === null || ["string", "number", "boolean"].includes(typeof p), $ = (p) => p === void 0 || Array.isArray(p) && p.every(r), c = (p) => p === void 0 || !!p && typeof p == "object" && !Array.isArray(p) && Object.values(p).every((v) => typeof v == "string"), x = b(!1);
    Q(() => n.type, () => {
      x.value = !1;
    });
    const C = B(() => x.value ? "written" : n.type === "array" ? $(d.value) ? "list" : "written" : n.type === "object" ? c(d.value) ? "record" : "written" : n.type), o = B({
      get: () => Array.isArray(d.value) ? d.value.map((p) => p === null ? "" : String(p)).join(`
`) : "",
      set: (p) => {
        const v = p.split(`
`).map((M) => M.trim()).filter(Boolean), A = n.itemType === "number" || n.itemType === "integer";
        d.value = v.length ? v.map((M) => A && M !== "" && !Number.isNaN(Number(M)) ? Number(M) : M) : void 0;
      }
    }), h = b([]);
    Q(d, (p) => {
      if (C.value !== "record") return;
      const v = p ?? {};
      JSON.stringify(Object.fromEntries(h.value.filter((A) => A.key).map((A) => [A.key, A.value]))) !== JSON.stringify(v) && (h.value = Object.entries(v).map(([A, M]) => ({ key: A, value: M })));
    }, { immediate: !0 });
    function T() {
      const p = h.value.filter((v) => v.key.trim());
      d.value = p.length ? Object.fromEntries(p.map((v) => [v.key.trim(), v.value])) : void 0;
    }
    const g = b(""), S = b("");
    Q([d, C], () => {
      C.value === "written" && !S.value && (g.value = d.value === void 0 ? "" : JSON.stringify(d.value, null, 2));
    }, { immediate: !0 });
    function L(p) {
      if (g.value = p, !p.trim()) {
        S.value = "", d.value = void 0;
        return;
      }
      try {
        const v = JSON.parse(p), A = n.type === "array" ? Array.isArray(v) : !!v && typeof v == "object" && !Array.isArray(v);
        S.value = A ? "" : n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.', A && (d.value = v);
      } catch {
        S.value = n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.';
      }
    }
    Q(S, (p) => y("invalid", p), { immediate: !0 });
    const k = [{ label: "Yes", value: !0 }, { label: "No", value: !1 }];
    return (p, v) => (l(), i("div", ri, [
      C.value === "string" ? (l(), P(a(ue), {
        key: 0,
        "model-value": typeof d.value == "string" ? d.value : "",
        "aria-label": e.label,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": v[0] || (v[0] = (A) => d.value = A || void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : C.value === "number" || C.value === "integer" ? (l(), P(a(Nl), {
        key: 1,
        "model-value": typeof d.value == "number" ? d.value : null,
        "aria-label": e.label,
        "max-fraction-digits": C.value === "integer" ? 0 : 6,
        "use-grouping": !1,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": v[1] || (v[1] = (A) => d.value = A ?? void 0)
      }, null, 8, ["model-value", "aria-label", "max-fraction-digits", "disabled"])) : C.value === "boolean" ? (l(), P(a(Ce), {
        key: 2,
        "model-value": typeof d.value == "boolean" ? d.value : null,
        options: k,
        "option-label": "label",
        "option-value": "value",
        "aria-label": e.label,
        disabled: e.disabled,
        "onUpdate:modelValue": v[2] || (v[2] = (A) => d.value = typeof A == "boolean" ? A : void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : C.value === "list" ? (l(), P(a(va), {
        key: 3,
        modelValue: o.value,
        "onUpdate:modelValue": v[3] || (v[3] = (A) => o.value = A),
        "aria-label": e.label,
        rows: "3",
        "auto-resize": "",
        disabled: e.disabled,
        fluid: "",
        placeholder: "One item per line"
      }, null, 8, ["modelValue", "aria-label", "disabled"])) : C.value === "record" ? (l(), i(W, { key: 4 }, [
        (l(!0), i(W, null, fe(h.value, (A, M) => (l(), i("div", {
          key: M,
          class: "mail-value-entry"
        }, [
          s(a(ue), {
            modelValue: A.key,
            "onUpdate:modelValue": [(K) => A.key = K, T],
            "aria-label": e.label + ", name " + (M + 1),
            placeholder: "Name",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(ue), {
            modelValue: A.value,
            "onUpdate:modelValue": [(K) => A.value = K, T],
            "aria-label": e.label + ", value " + (M + 1),
            placeholder: "Value",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(D), {
            text: "",
            severity: "secondary",
            size: "small",
            "aria-label": "Remove " + (A.key || "entry"),
            disabled: e.disabled,
            onClick: (K) => {
              h.value.splice(M, 1), T();
            }
          }, {
            icon: E(() => [
              s(a(z), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "disabled", "onClick"])
        ]))), 128)),
        s(a(D), {
          label: "Add a name and value",
          severity: "secondary",
          text: "",
          size: "small",
          disabled: e.disabled,
          onClick: v[4] || (v[4] = (A) => h.value.push({ key: "", value: "" }))
        }, {
          icon: E(() => [
            s(a(z), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64)) : (l(), i(W, { key: 5 }, [
        s(a(va), {
          "model-value": g.value,
          "aria-label": e.label,
          rows: "3",
          "auto-resize": "",
          class: "mail-mono-input",
          invalid: !!S.value,
          disabled: e.disabled,
          fluid: "",
          "onUpdate:modelValue": L
        }, null, 8, ["model-value", "aria-label", "invalid", "disabled"]),
        S.value ? (l(), i("small", ui, f(S.value), 1)) : V("", !0)
      ], 64)),
      (e.type === "array" || e.type === "object") && C.value !== "written" ? (l(), P(a(D), {
        key: 6,
        link: "",
        size: "small",
        class: "mail-inline-link",
        label: "Write it as data",
        disabled: e.disabled,
        onClick: v[5] || (v[5] = (A) => x.value = !0)
      }, null, 8, ["disabled"])) : V("", !0)
    ]));
  }
}), di = ["disabled", "inert"], ci = { class: "mail-sr-only" }, vi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, mi = {
  key: 1,
  class: "mail-muted"
}, fi = ["aria-label"], bi = { class: "mail-variable-grid" }, yi = { class: "mail-field" }, pi = { class: "mail-field" }, hi = { class: "mail-field" }, gi = ["id"], ki = { class: "mail-variable-check" }, $i = { class: "mail-field" }, wi = { class: "mail-variable-values" }, _i = {
  key: 0,
  class: "mail-field"
}, xi = { class: "mail-field" }, Ci = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Vi = /* @__PURE__ */ ie({
  __name: "VariablesEditor",
  props: {
    draft: {},
    label: {},
    problem: {},
    disabled: { type: Boolean }
  },
  emits: ["invalid"],
  setup(e, { emit: u }) {
    const n = e, d = u, y = [
      { value: "string", label: "Text" },
      { value: "number", label: "Number" },
      { value: "integer", label: "Whole number" },
      { value: "boolean", label: "Yes or no" },
      { value: "array", label: "List" },
      { value: "object", label: "Record" }
    ];
    let r = 0;
    function $(S) {
      const L = new Set(S.schema.required ?? []);
      return Object.entries(S.schema.properties).map(([k, p]) => {
        const v = p.items;
        return {
          id: r++,
          name: k,
          schema: p,
          title: typeof p.title == "string" ? p.title : "",
          type: y.some((A) => A.value === p.type) ? p.type : "string",
          itemType: typeof v?.type == "string" ? v.type : void 0,
          required: L.has(k),
          description: typeof p.description == "string" ? p.description : "",
          sample: S.samples[k],
          fallback: p.default,
          valueErrors: { sample: "", fallback: "" }
        };
      });
    }
    const c = b([]);
    c.value = $(n.draft), Q(() => n.draft, (S) => {
      c.value = $(S);
    });
    function x(S, L) {
      if (L === void 0) return !0;
      switch (S.type) {
        case "string":
          return typeof L == "string";
        case "number":
          return typeof L == "number";
        case "integer":
          return typeof L == "number" && Number.isInteger(L);
        case "boolean":
          return typeof L == "boolean";
        case "array":
          return Array.isArray(L);
        default:
          return !!L && typeof L == "object" && !Array.isArray(L);
      }
    }
    function C(S, L) {
      S.type = L, x(S, S.sample) || (S.sample = void 0), x(S, S.fallback) || (S.fallback = void 0);
    }
    const o = B(() => c.value.map((S) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(S.name) ? c.value.some((L) => L !== S && L.name === S.name) ? "Another one has this name." : S.valueErrors.sample || S.valueErrors.fallback || "" : "Use letters, digits and underscores, starting with a letter."));
    Q(o, (S) => d("invalid", S.some(Boolean)), { immediate: !0 }), Q(c, (S) => {
      if (o.value.some(Boolean)) return;
      const L = {}, k = {};
      for (const v of S) {
        const A = { ...v.schema, type: v.type };
        for (const [M, K] of [["title", v.title], ["description", v.description]])
          K ? A[M] = K : delete A[M];
        v.fallback !== void 0 ? A.default = v.fallback : delete A.default, L[v.name] = A, v.sample !== void 0 && (k[v.name] = v.sample);
      }
      const p = S.filter((v) => v.required).map((v) => v.name);
      n.draft.schema = { ...n.draft.schema, properties: L, required: p.length ? p : void 0 }, n.draft.samples = k;
    }, { deep: !0 });
    function h() {
      let S = c.value.length + 1;
      for (; c.value.some((L) => L.name === `value_${S}`); ) S++;
      c.value.push({
        id: r++,
        name: `value_${S}`,
        title: "",
        type: "string",
        required: !1,
        description: "",
        sample: void 0,
        fallback: void 0,
        schema: {},
        valueErrors: { sample: "", fallback: "" }
      });
    }
    const T = B(() => n.draft.kind === "part"), g = B(() => n.problem && (n.problem.face === "variables" || n.problem.face === "samples") ? `${ct[n.problem.face]}: ${n.problem.engine ?? n.problem.message}` : "");
    return (S, L) => (l(), i("fieldset", {
      class: "mail-variables",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      t("legend", ci, f(e.label), 1),
      g.value ? (l(), i("p", vi, f(g.value), 1)) : V("", !0),
      c.value.length ? (l(), i("ul", {
        key: 2,
        class: "mail-variable-list",
        "aria-label": e.label
      }, [
        (l(!0), i(W, null, fe(c.value, (k, p) => (l(), i("li", {
          key: k.id,
          class: re(["mail-variable-card", { "mail-variable-invalid": o.value[p] }])
        }, [
          t("div", bi, [
            t("label", yi, [
              L[0] || (L[0] = t("span", { class: "mail-field-label" }, "Name in templates", -1)),
              s(a(ue), {
                modelValue: k.name,
                "onUpdate:modelValue": (v) => k.name = v,
                class: "mail-mono-input",
                invalid: !!o.value[p] && !k.valueErrors.sample && !k.valueErrors.fallback
              }, null, 8, ["modelValue", "onUpdate:modelValue", "invalid"])
            ]),
            t("label", pi, [
              L[1] || (L[1] = t("span", { class: "mail-field-label" }, "Label", -1)),
              s(a(ue), {
                modelValue: k.title,
                "onUpdate:modelValue": (v) => k.title = v,
                placeholder: k.name
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            t("div", hi, [
              t("span", {
                id: "type-" + k.id,
                class: "mail-field-label"
              }, "Type", 8, gi),
              s(a(wa), {
                "model-value": k.type,
                options: y,
                "option-label": "label",
                "option-value": "value",
                "append-to": "self",
                "aria-labelledby": "type-" + k.id,
                "onUpdate:modelValue": (v) => C(k, v)
              }, null, 8, ["model-value", "aria-labelledby", "onUpdate:modelValue"])
            ]),
            t("label", ki, [
              s(a(El), {
                modelValue: k.required,
                "onUpdate:modelValue": (v) => k.required = v,
                binary: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              L[2] || (L[2] = t("span", null, "Required", -1))
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-variable-remove",
              "aria-label": "Remove " + k.name,
              title: "Remove " + k.name,
              onClick: (v) => c.value.splice(p, 1)
            }, {
              icon: E(() => [
                s(a(z), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "onClick"])
          ]),
          t("label", $i, [
            L[3] || (L[3] = t("span", { class: "mail-field-label" }, "Description", -1)),
            s(a(ue), {
              modelValue: k.description,
              "onUpdate:modelValue": (v) => k.description = v,
              placeholder: "What senders put here"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          t("div", wi, [
            T.value ? (l(), i("div", _i, [
              L[4] || (L[4] = t("span", { class: "mail-field-label" }, "Default", -1)),
              s(Oa, {
                modelValue: k.fallback,
                "onUpdate:modelValue": (v) => k.fallback = v,
                type: k.type,
                "item-type": k.itemType,
                label: "Default of " + k.name,
                onInvalid: (v) => k.valueErrors.fallback = v
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])) : V("", !0),
            t("div", xi, [
              L[5] || (L[5] = t("span", { class: "mail-field-label" }, "Sample value", -1)),
              s(Oa, {
                modelValue: k.sample,
                "onUpdate:modelValue": (v) => k.sample = v,
                type: k.type,
                "item-type": k.itemType,
                label: "Sample value of " + k.name,
                onInvalid: (v) => k.valueErrors.sample = v
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])
          ]),
          o.value[p] ? (l(), i("small", Ci, f(k.name) + ": " + f(o.value[p]), 1)) : V("", !0)
        ], 2))), 128))
      ], 8, fi)) : (l(), i("p", mi, f(e.draft.title) + " takes no " + f(e.label.toLowerCase()) + " yet.", 1)),
      t("div", null, [
        s(a(D), {
          label: T.value ? "Add input" : "Add variable",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: h
        }, {
          icon: E(() => [
            s(a(z), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label"])
      ])
    ], 8, di));
  }
}), Si = { class: "kx-modal-head-icon" }, Ti = {
  key: 0,
  class: "kx-modal-head-text"
}, Ri = { class: "kx-modal-head-title" }, Ui = {
  key: 0,
  class: "kx-modal-head-sub"
}, Li = {
  key: 1,
  class: "kx-modal-head-sub"
}, Ai = {
  key: 0,
  class: "mail-form"
}, Ii = { class: "mail-face-bar" }, ji = {
  key: 0,
  class: "mail-version-subject"
}, Ei = { class: "mail-mono-block" }, Ni = {
  key: 1,
  class: "mail-code-frame mail-code-version"
}, Mi = /* @__PURE__ */ ie({
  __name: "VersionDialog",
  props: {
    revision: {},
    current: {},
    compare: { type: Boolean },
    busy: { type: Boolean },
    included: { type: Boolean }
  },
  emits: ["close", "restore", "reset"],
  setup(e, { emit: u }) {
    const n = da(() => import("./CodeEditor-CCN_mhSU.js")), d = da(() => import("./DiffView-CWHbdsJf.js")), y = e, r = u;
    we(() => !!y.revision);
    const $ = b("version"), c = b("html");
    Q(() => y.revision, (L) => {
      L && ($.value = y.compare ? "compare" : "version", c.value = "html");
    });
    const x = [{ label: "This version", value: "version" }, { label: "Compare with current", value: "compare" }], C = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], o = B(() => !y.included && y.revision?.version === y.current.revision), h = B(() => {
      const L = y.revision;
      return L ? y.included || L.state === "original" && L.action === "reset" ? `${y.current.title}: the version included with ${y.current.origin_label}` : `${y.current.title}, version ${L.version}` : "";
    }), T = B(() => y.revision ? c.value === "html" ? y.revision.content.html : y.revision.content.text : ""), g = B(() => c.value === "html" ? y.current.html : y.current.text), S = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (L, k) => (l(), P(a(Se), {
      visible: !!e.revision,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-wide",
      pt: S,
      "aria-label": h.value,
      closable: !1,
      "close-on-escape": !e.busy,
      "onUpdate:visible": k[5] || (k[5] = (p) => {
        p || r("close");
      })
    }, {
      header: E(() => [
        t("span", Si, [
          s(a(z), {
            icon: "tabler:history",
            "aria-hidden": "true"
          })
        ]),
        e.revision ? (l(), i("span", Ti, [
          t("span", Ri, f(h.value), 1),
          e.included ? (l(), i("span", Ui, "Compare it with your customized version, or reset to it.")) : (l(), i("span", Li, f(a(ha)[e.revision.action]) + " by " + f(a(Ve)(e.revision.author_label, e.revision.author)) + " · " + f(a(Ke)(e.revision.created_at)), 1))
        ])) : V("", !0)
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Close",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: k[2] || (k[2] = (p) => r("close"))
        }, null, 8, ["disabled"]),
        e.revision && e.included ? (l(), P(a(D), {
          key: 0,
          label: "Reset to original",
          loading: e.busy,
          onClick: k[3] || (k[3] = (p) => r("reset"))
        }, {
          icon: E(() => [
            s(a(z), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : e.revision && !o.value ? (l(), P(a(D), {
          key: 1,
          label: "Restore this version",
          loading: e.busy,
          onClick: k[4] || (k[4] = (p) => r("restore", e.revision))
        }, {
          icon: E(() => [
            s(a(z), {
              icon: "tabler:restore",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : V("", !0)
      ]),
      default: E(() => [
        e.revision ? (l(), i("div", Ai, [
          t("div", Ii, [
            o.value ? V("", !0) : (l(), P(a(Ce), {
              key: 0,
              modelValue: $.value,
              "onUpdate:modelValue": k[0] || (k[0] = (p) => $.value = p),
              options: x,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Show"
            }, null, 8, ["modelValue"])),
            s(a(Ce), {
              modelValue: c.value,
              "onUpdate:modelValue": k[1] || (k[1] = (p) => c.value = p),
              options: C,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Format"
            }, null, 8, ["modelValue"])
          ]),
          e.revision.content.subject !== void 0 && $.value === "version" ? (l(), i("p", ji, [
            k[6] || (k[6] = t("span", { class: "mail-muted" }, "Subject", -1)),
            k[7] || (k[7] = Z()),
            t("span", Ei, f(e.revision.content.subject), 1)
          ])) : V("", !0),
          $.value === "version" ? (l(), i("div", Ni, [
            (l(), P(a(n), {
              key: c.value,
              "model-value": T.value,
              label: h.value + (c.value === "html" ? ", HTML" : ", plain text"),
              "read-only": ""
            }, null, 8, ["model-value", "label"]))
          ])) : (l(), P(a(d), {
            key: "diff-" + c.value,
            before: T.value,
            after: g.value,
            "before-label": e.included || e.revision.state === "original" && e.revision.action === "reset" ? "Included version" : "Version " + e.revision.version,
            "after-label": "Current version"
          }, null, 8, ["before", "after", "before-label"]))
        ])) : V("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label", "close-on-escape"]));
  }
}), zi = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, Oi = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Pi = {
  key: 2,
  class: "mail-muted",
  role: "status"
}, Di = {
  key: 3,
  class: "mail-history"
}, qi = { class: "mail-history-head" }, Bi = { class: "mail-history-main" }, Hi = { class: "mail-history-title" }, Fi = { class: "mail-sub" }, Ji = {
  key: 0,
  class: "mail-history-note"
}, Wi = {
  key: 0,
  class: "mail-history-actions"
}, Ki = {
  key: 4,
  class: "mail-more"
}, Yi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Gi = /* @__PURE__ */ ie({
  __name: "HistoryList",
  props: {
    resource: {},
    revisions: {},
    loading: { type: Boolean },
    error: {},
    busy: {},
    more: { type: Boolean },
    moreError: {}
  },
  emits: ["show", "restore", "retry", "more"],
  setup(e) {
    return (u, n) => (l(), i(W, null, [
      e.error ? (l(), i("div", zi, [
        t("span", null, f(e.error), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: n[0] || (n[0] = (d) => u.$emit("retry"))
        })
      ])) : e.loading && !e.revisions.length ? (l(), i("p", Oi, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        n[2] || (n[2] = Z("Loading history…", -1))
      ])) : e.revisions.length ? (l(), i("ol", Di, [
        (l(!0), i(W, null, fe(e.revisions, (d) => (l(), i("li", {
          key: d.seq,
          class: "mail-history-row"
        }, [
          t("div", qi, [
            t("div", Bi, [
              t("span", Hi, [
                Z(" Version " + f(d.version) + " · " + f(a(ha)[d.action]) + f(d.restored_from ? " from version " + d.restored_from : "") + " ", 1),
                d.version === e.resource.revision ? (l(), P(a(Le), {
                  key: 0,
                  severity: "success",
                  value: "Current",
                  class: "kx-tag-sm"
                })) : V("", !0)
              ]),
              t("span", Fi, f(a(Ve)(d.author_label, d.author)) + " · " + f(a(Ke)(d.created_at)), 1),
              d.note ? (l(), i("span", Ji, f(d.note), 1)) : V("", !0)
            ]),
            a(Fa)(d) ? (l(), i("div", Wi, [
              s(a(D), {
                label: "Show this version",
                disabled: e.busy !== void 0,
                severity: "secondary",
                text: "",
                size: "small",
                onClick: (y) => u.$emit("show", d)
              }, {
                icon: E(() => [
                  s(a(z), {
                    icon: "tabler:eye",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "onClick"]),
              d.version !== e.resource.revision ? (l(), P(a(D), {
                key: 0,
                label: "Restore",
                severity: "secondary",
                outlined: "",
                size: "small",
                loading: e.busy === d.seq,
                disabled: e.busy !== void 0,
                onClick: (y) => u.$emit("restore", d)
              }, {
                icon: E(() => [
                  s(a(z), {
                    icon: "tabler:restore",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["loading", "disabled", "onClick"])) : V("", !0)
            ])) : V("", !0)
          ])
        ]))), 128))
      ])) : (l(), i("p", Pi, f(e.resource.title) + " has not been changed yet. Each saved change is kept here, newest first. ", 1)),
      e.more && e.revisions.length ? (l(), i("div", Ki, [
        e.moreError ? (l(), i("span", Yi, f(e.moreError), 1)) : V("", !0),
        s(a(D), {
          label: e.moreError ? "Retry" : "Show older versions",
          severity: "secondary",
          outlined: "",
          loading: e.loading,
          onClick: n[1] || (n[1] = (d) => u.$emit("more"))
        }, null, 8, ["label", "loading"])
      ])) : V("", !0)
    ], 64));
  }
});
function Zi(e, u, n, d) {
  const y = d?.used_by?.messages?.length ?? 0, r = d?.used_by?.recent_senders?.find((x) => x.origin);
  return {
    content: {
      message: { title: "Message", description: "What recipients read." + (r?.origin ? ` Sent recently by “${ia(r.origin)}”.` : "") },
      base: { title: "Layout", description: y ? `The frame around the ${pe(y, "message")} that ${y === 1 ? "uses" : "use"} ${n}.` : `The frame around messages that use ${n}.` },
      part: { title: "Content", description: `Shown wherever ${n} is included.` }
    }[e],
    variables: e === "message" ? { title: "Variables", description: "The values a sender provides, with the samples used for previews and tests." } : { title: "Inputs", description: `The values passed to ${n} where it is included, with their defaults.` },
    "used-by": {
      title: "Used by",
      description: e === "message" ? `Who sends ${n}.` : e === "base" ? `Messages that use ${n}.` : `Templates that include ${n}.`
    },
    history: { title: "History", description: `Every saved version of ${n}, newest first.` }
  }[u];
}
function Qi(e) {
  return e?.state !== "customized" ? "" : `Customized by ${Ve(e.author_label, e.author)} ${Sl(e.updated_at)} from the version included with ${e.origin_label}.`;
}
function Xi(e) {
  if (!e?.original) return;
  const { kind: u, name: n, title: d, description: y } = e;
  return {
    kind: u,
    name: n,
    seq: 0,
    version: 0,
    action: "reset",
    state: "original",
    author: "",
    created_at: 0,
    content: { kind: u, name: n, title: d, description: y, ...e.original }
  };
}
function en(e) {
  const u = ge([]), n = b(!1), d = b(""), y = b(""), r = b(), $ = _e();
  async function c() {
    const C = $();
    n.value = !0;
    try {
      const o = await te.history(e.value);
      if (!C()) return;
      u.value = o.items, r.value = o.next_cursor, d.value = y.value = "";
    } catch (o) {
      if (!C()) return;
      d.value = na(o) ? "" : se(o, "History could not be loaded.");
    } finally {
      C() && (n.value = !1);
    }
  }
  async function x() {
    const C = r.value;
    if (!C || n.value) return;
    const o = $();
    n.value = !0;
    try {
      const h = await te.history(e.value, C);
      if (!o()) return;
      const T = new Set(u.value.map((g) => g.seq));
      u.value = [...u.value, ...h.items.filter((g) => !T.has(g.seq))], r.value = h.next_cursor, y.value = "";
    } catch (h) {
      o() && (y.value = se(h, "Older versions could not be loaded."));
    } finally {
      o() && (n.value = !1);
    }
  }
  return { revisions: u, historyLoading: n, historyError: d, historyMoreError: y, historyCursor: r, loadHistory: c, loadOlderHistory: x };
}
const an = { class: "kx-modal-head-icon mail-head-warn" }, ln = { class: "kx-modal-head-text" }, tn = { class: "kx-modal-head-title" }, sn = { class: "mail-dialog-text" }, nn = {
  key: 0,
  class: "mail-list"
}, tl = /* @__PURE__ */ ie({
  __name: "RefusalDialog",
  props: {
    refusal: {}
  },
  emits: ["close"],
  setup(e, { emit: u }) {
    const n = e;
    we(() => !!n.refusal);
    const d = u, y = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    function r($) {
      d("close"), $();
    }
    return ($, c) => (l(), P(a(Se), {
      visible: !!e.refusal,
      modal: "",
      draggable: !1,
      closable: !1,
      "close-on-escape": "",
      class: "mail-dialog",
      pt: y,
      role: "alertdialog",
      "aria-label": e.refusal?.header,
      "onUpdate:visible": c[1] || (c[1] = (x) => {
        x || d("close");
      })
    }, {
      header: E(() => [
        t("span", an, [
          s(a(z), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          })
        ]),
        t("span", ln, [
          t("span", tn, f(e.refusal?.header), 1)
        ])
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Close",
          autofocus: "",
          onClick: c[0] || (c[0] = (x) => d("close"))
        })
      ]),
      default: E(() => [
        t("p", sn, f(e.refusal?.message), 1),
        e.refusal?.links.length ? (l(), i("ul", nn, [
          (l(!0), i(W, null, fe(e.refusal.links, (x) => (l(), i("li", {
            key: x.label
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (C) => r(x.open)
            }, {
              default: E(() => [
                s(a(z), {
                  icon: x.icon ?? "tabler:mail",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                t("span", null, f(x.label), 1)
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : V("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label"]));
  }
}), on = { class: "mail-stack" }, rn = {
  key: 0,
  class: "mail-group",
  "aria-labelledby": "used-by-messages"
}, un = {
  key: 0,
  class: "mail-muted"
}, dn = {
  key: 1,
  class: "mail-list"
}, cn = { key: 1 }, vn = {
  key: 1,
  class: "mail-group",
  "aria-labelledby": "used-by-recent"
}, mn = { class: "mail-group-head" }, fn = {
  key: 0,
  class: "mail-muted"
}, bn = {
  key: 1,
  class: "mail-list"
}, yn = { class: "mail-list-main" }, pn = {
  key: 0,
  class: "mail-sub"
}, hn = { class: "mail-muted" }, gn = /* @__PURE__ */ ie({
  __name: "UsedBy",
  props: {
    resource: {}
  },
  setup(e) {
    const u = e, { library: n, go: d, capabilities: y } = ye(), r = B(() => (u.resource.used_by?.messages ?? []).map((c) => ({
      name: c,
      title: n.title("message", c)
    }))), $ = B(() => u.resource.used_by?.recent_senders ?? []);
    return (c, x) => (l(), i("div", on, [
      e.resource.kind === "base" || e.resource.kind === "asset" ? (l(), i("section", rn, [
        x[1] || (x[1] = t("h2", {
          id: "used-by-messages",
          class: "mail-label"
        }, "Messages", -1)),
        r.value.length ? (l(), i("ul", dn, [
          (l(!0), i(W, null, fe(r.value, (C) => (l(), i("li", {
            key: C.name
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (o) => a(d)({ name: "resource", kind: "message", resource: C.name, section: "content" })
            }, {
              default: E(() => [
                s(a(z), {
                  icon: a(be).message,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                C.title === void 0 ? (l(), P(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i("span", cn, f(C.title), 1))
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : (l(), i("p", un, "No messages " + f(e.resource.kind === "asset" ? "show" : "use") + " " + f(e.resource.title) + ".", 1))
      ])) : e.resource.kind === "message" ? (l(), i("section", vn, [
        t("div", mn, [
          x[2] || (x[2] = t("h2", {
            id: "used-by-recent",
            class: "mail-label"
          }, "Sent in the last 30 days", -1)),
          a(y)?.administer_delivery ? (l(), P(a(D), {
            key: 0,
            link: "",
            size: "small",
            class: "mail-inline-link",
            label: "Open in Activity",
            onClick: x[0] || (x[0] = (C) => a(d)({ name: "activity", template: e.resource.name }))
          })) : V("", !0)
        ]),
        $.value.length ? (l(), i("ul", bn, [
          (l(!0), i(W, null, fe($.value, (C) => (l(), i("li", {
            key: C.sender + (C.origin?.id ?? ""),
            class: "mail-list-row"
          }, [
            s(a(z), {
              icon: C.origin ? "tabler:bolt" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            t("span", yn, [
              t("span", null, f(a(Ve)(C.sender_label, C.sender)), 1),
              C.origin ? (l(), i("span", pn, f(a(ia)(C.origin)), 1)) : V("", !0)
            ]),
            t("span", hn, f(a(pe)(C.count, "message")), 1)
          ]))), 128))
        ])) : (l(), i("p", fn, "Nobody has sent " + f(e.resource.title) + " recently.", 1))
      ])) : V("", !0)
    ]));
  }
}), kn = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, $n = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, wn = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, _n = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, xn = {
  key: 1,
  class: "mail-muted mail-blocked",
  role: "status"
}, Cn = {
  key: 2,
  class: "mail-muted mail-blocked",
  role: "status"
}, Vn = {
  key: 3,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Sn = {
  key: 4,
  class: "kx-err mail-error",
  role: "alert"
}, Tn = {
  key: 5,
  class: "kx-notice info mail-block",
  role: "status"
}, Rn = {
  key: 6,
  class: "kx-notice mail-customized"
}, Un = { class: "mail-customized-text" }, Ln = { class: "mail-editor-layout" }, An = /* @__PURE__ */ ie({
  __name: "ResourcePage",
  props: {
    kind: {},
    name: {},
    section: {}
  },
  setup(e) {
    const u = e, { library: n, capabilities: d, delivery: y, go: r, create: $, setDirty: c, setTitle: x } = ye(), C = B(() => ({ kind: u.kind, name: u.name })), o = ge(), h = b(), T = b(!0), g = b(!1), S = b(!1), L = b(""), k = b(), p = _e(), v = B(() => !!h.value && !!o.value && !Kt(h.value, o.value));
    Q(v, (J) => c(J), { immediate: !0 }), la(() => c(!1));
    async function A(J = {}) {
      const H = p();
      try {
        const Y = await te.get(C.value);
        if (!H()) return;
        const ne = J.keepDraft && v.value;
        if (ne && o.value && Y.revision !== o.value.revision) {
          k.value = { revision: Y.revision, by: Ve(Y.author_label, Y.author) || "Someone" };
          return;
        }
        o.value = Y, ne || (h.value = xe(Y), M.value = void 0), x(Y.title), k.value = void 0, g.value = S.value = !1, L.value = "";
      } catch (Y) {
        if (!H()) return;
        g.value = na(Y), S.value = We(Y), L.value = g.value || S.value ? "" : se(Y, "This resource could not be loaded."), g.value && (o.value = void 0, h.value = void 0);
      } finally {
        H() && (T.value = !1);
      }
    }
    const M = b(), { revisions: K, historyLoading: ee, historyError: le, historyMoreError: q, historyCursor: j, loadHistory: _, loadOlderHistory: O } = en(C);
    async function w() {
      await Promise.all([A({ keepDraft: !0 }), _()]);
    }
    Je(w), Ae("mail.library", () => {
      w();
    });
    const m = b(), I = b(""), ae = b(!1), G = b(""), R = b(), U = B(() => o.value?.title ?? u.name), N = B(() => Zi(u.kind, u.section, U.value, o.value)), X = B(() => Qi(o.value)), F = B(() => Xi(o.value)), de = b(), ke = b(), ce = b(!1), Re = B(() => ke.value ?? de.value);
    Q(() => JSON.stringify(h.value), () => {
      ke.value = void 0;
    });
    const nl = B(() => !!Re.value || ce.value || !!k.value), Sa = B(() => k.value ? "Discard your changes to load the newer version first." : ce.value ? "Fix the variables first." : Re.value ? "Fix the error first." : ""), Ta = b(!1);
    function oa(J, H) {
      Ta.value = ["invalid_config", "from_name_invalid"].includes($e(J) ?? ""), ae.value = ["mail_revision_conflict", "mail_preview_stale"].includes($e(J) ?? ""), ae.value && w(), I.value = se(J, H);
    }
    function Ra() {
      if (!o.value) return;
      const J = !!k.value;
      h.value = xe(o.value), k.value = void 0, ke.value = void 0, M.value = void 0, J && A();
    }
    const Ie = b(!1), Ge = b(""), Ze = b();
    function ol() {
      Ge.value = "", Ze.value = void 0, Ie.value = !0;
    }
    async function rl(J) {
      const H = o.value, Y = h.value;
      if (!(!H || !Y || m.value !== void 0)) {
        m.value = "save", Ge.value = I.value = G.value = "", Ze.value = void 0;
        try {
          const ne = M.value, oe = ne && JSON.stringify(Y) === JSON.stringify({ ...xe(ne.content), kind: H.kind, name: H.name }), Ue = oe ? await te.restore(C.value, ne.seq, H.revision, J || void 0) : await te.update(Y, H.revision, J || void 0);
          o.value = { ...H, ...Ue }, h.value = xe(o.value), Ie.value = !1, G.value = oe ? `Version ${ne.version} from ${Ke(ne.created_at)} is now in effect.` : `Saved ${Ue.title}.${u.kind === "message" ? "" : " Every message that uses it has the change."}`, M.value = void 0, await w();
        } catch (ne) {
          const oe = Fe(ne), Ue = oe?.resource?.kind === Y.kind && oe.resource.name === Y.name;
          oe?.dependents?.length && !Ue ? Ze.value = { names: oe.dependents, reason: oe.reasons?.[0]?.message ?? oe.message } : oe ? (ke.value = oe, Ie.value = !1) : ["mail_revision_conflict", "mail_preview_stale"].includes($e(ne) ?? "") ? (Ie.value = !1, await A({ keepDraft: !0 })) : Ge.value = se(ne, `${Y.title} could not be saved.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    async function ul() {
      const J = o.value;
      if (!(!J || m.value !== void 0)) {
        m.value = "test", I.value = G.value = "";
        try {
          await te.sendTest(J.name), G.value = d.value?.administer_delivery ? "The test is queued for delivery to you with the sample values. Activity shows when it is delivered." : "The test is queued for delivery to you with the sample values.";
        } catch (H) {
          oa(H, "The test could not be sent.");
        } finally {
          m.value = void 0;
        }
      }
    }
    const Qe = B(() => v.value ? "Save your changes to send a test." : d.value?.send ? y.value && !y.value.configured ? "Mail delivery is not set up yet, so a test cannot be sent." : "" : "Ask an administrator for permission to send mail.");
    async function Ua() {
      const J = o.value;
      if (!(!J || m.value !== void 0 || !await Be.confirm({
        header: `Reset ${J.title} to the original?`,
        message: `Your changes are replaced by the version included with ${J.origin_label}. They stay in History, so you can restore them.`,
        acceptLabel: "Reset to original",
        rejectLabel: "Cancel"
      }))) {
        m.value = "reset", I.value = G.value = "", ae.value = !1;
        try {
          o.value = await te.reset(C.value, J.revision), h.value = xe(o.value), G.value = `${J.title} is back to the original. Your changes are in History.`, await w();
        } catch (Y) {
          oa(Y, `${J.title} could not be reset.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    const Oe = b(), La = b(!1), Aa = b(!1);
    function Ia(J, H = !1, Y = !1) {
      La.value = H, Aa.value = Y, Oe.value = J;
    }
    async function ja(J) {
      const H = C.value;
      m.value = J.seq, I.value = "";
      try {
        const Y = await te.revision(H, J.seq);
        if (C.value.kind === H.kind && C.value.name === H.name) return Y;
      } catch (Y) {
        C.value.kind === H.kind && C.value.name === H.name && (I.value = se(Y, "This version could not be loaded."));
      } finally {
        m.value === J.seq && (m.value = void 0);
      }
    }
    async function dl(J) {
      const H = await ja(J);
      H && Ia(H);
    }
    async function Ea(J) {
      const H = o.value;
      if (!H || m.value !== void 0 || v.value && !await Be.confirm({
        header: `Replace your unsaved changes with version ${J.version}?`,
        message: "Your unsaved changes to this resource are discarded. The saved version stays as it is until you save.",
        acceptLabel: "Load this version",
        rejectLabel: "Keep my changes"
      })) return;
      const Y = "content" in J ? J : await ja(J);
      if (!Y) return;
      h.value = { ...xe(Y.content), kind: H.kind, name: H.name }, M.value = Y, Oe.value = void 0, I.value = "";
      const ne = `Version ${Y.version} is loaded as your draft. Review and save to restore it.`;
      u.section === "content" ? G.value = ne : (ra = ne, r({ name: "resource", kind: u.kind, resource: u.name, section: "content" }));
    }
    function Na(J, H, Y) {
      const ne = J.kind === "base" ? "use" : "include";
      R.value = {
        header: `${J.title} is in use`,
        get message() {
          const oe = H.map((Ue) => n.title("message", Ue) ?? Ue);
          return `${pe(H.length, "message")} ${H.length === 1 ? ne + "s" : ne} it: ${oe.join(", ")}. Remove it from ${H.length === 1 ? "that message" : "them"} first.`;
        },
        links: H.map((oe) => ({ get label() {
          return n.title("message", oe) ?? oe;
        }, open: () => r({ name: "resource", kind: "message", resource: oe, section: "content" }) }))
      };
    }
    async function cl() {
      const J = o.value;
      if (!J || J.state !== "created" || m.value !== void 0) return;
      const H = J.used_by?.messages ?? [];
      if (J.kind === "base" && H.length) {
        Na(J, H);
        return;
      }
      if (await Be.confirm({
        header: `Delete ${J.title}?`,
        message: J.kind === "base" ? "It is not used anywhere. You can't undo this." : "You can't undo this.",
        acceptLabel: `Delete ${he[J.kind].toLowerCase()}`,
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) {
        m.value = "delete", I.value = G.value = "";
        try {
          await te.remove(C.value, J.revision), c(!1), r({ name: "library", section: fa(u.kind) });
        } catch (ne) {
          const oe = Fe(ne);
          oe?.dependents?.length ? Na(J, oe.dependents) : oa(ne, `${J.title} could not be deleted.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    function vl() {
      const J = o.value;
      J && $({ kind: u.kind, from: { kind: J.kind, name: J.name } });
    }
    const ml = B(() => u.kind === "base" ? o.value?.used_by?.messages : void 0), Xe = B(() => m.value === "save");
    A(), Q(() => u.section, (J) => {
      J === "history" && !K.value.length && _();
    }, { immediate: !0 });
    let ra = "";
    return Q(() => u.section, () => {
      G.value = ra, ra = "", I.value = "";
    }), (J, H) => (l(), i(W, null, [
      g.value ? (l(), P(_a, {
        key: 0,
        icon: "tabler:file-off",
        title: "This resource no longer exists",
        hint: "It was deleted while you were away.",
        cta: "All " + a(pa)[e.kind].toLowerCase(),
        "cta-icon": "tabler:table",
        onCta: H[0] || (H[0] = (Y) => a(r)({ name: "library", section: a(fa)(e.kind) }))
      }, null, 8, ["cta"])) : S.value ? (l(), i("p", kn, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        H[11] || (H[11] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : (l(), i(W, { key: 2 }, [
        s(sa, {
          title: N.value.title,
          description: N.value.description
        }, ya({ _: 2 }, [
          o.value ? {
            name: "actions",
            fn: E(() => [
              v.value ? (l(), P(Jt, {
                key: 0,
                busy: Xe.value,
                "review-disabled": nl.value,
                onDiscard: Ra,
                onReview: ol
              }, null, 8, ["busy", "review-disabled"])) : (l(), i(W, { key: 1 }, [
                e.kind === "message" ? (l(), P(a(D), {
                  key: 0,
                  label: "Send test to me",
                  severity: "secondary",
                  outlined: "",
                  loading: m.value === "test",
                  disabled: !!Qe.value || m.value !== void 0,
                  title: Qe.value || void 0,
                  onClick: ul
                }, {
                  icon: E(() => [
                    s(a(z), {
                      icon: "tabler:send",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled", "title"])) : V("", !0),
                s(a(D), {
                  label: "Duplicate",
                  severity: "secondary",
                  outlined: "",
                  disabled: m.value !== void 0,
                  onClick: vl
                }, {
                  icon: E(() => [
                    s(a(z), {
                      icon: "tabler:copy",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                o.value.state === "created" ? (l(), P(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: m.value === "delete",
                  disabled: m.value !== void 0,
                  onClick: cl
                }, {
                  icon: E(() => [
                    s(a(z), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : V("", !0)
              ], 64))
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["title", "description"]),
        L.value ? (l(), i("div", $n, [
          t("span", null, f(L.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: H[1] || (H[1] = (Y) => w())
          })
        ])) : T.value ? (l(), i("p", wn, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          Z("Loading " + f(U.value) + "…", 1)
        ])) : V("", !0),
        o.value && h.value ? (l(), i(W, { key: 2 }, [
          k.value ? (l(), i("p", _n, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("span", null, [
              Z(f(k.value.by) + " saved " + f(o.value.title) + " while you were editing. Discard your changes to load theirs, or compare first. ", 1),
              s(a(D), {
                link: "",
                size: "small",
                class: "mail-inline-link",
                label: "Discard and load",
                onClick: Ra
              })
            ])
          ])) : V("", !0),
          v.value && Sa.value && !k.value ? (l(), i("p", xn, f(Sa.value), 1)) : e.kind === "message" && !v.value && Qe.value ? (l(), i("p", Cn, [
            Z(f(Qe.value) + " ", 1),
            a(d)?.administer_delivery && a(y) && !a(y).configured ? (l(), P(a(D), {
              key: 0,
              link: "",
              size: "small",
              class: "mail-inline-link",
              label: "Open delivery settings",
              onClick: H[2] || (H[2] = (Y) => a(ca)(Y.currentTarget, "/system/settings/mail"))
            })) : V("", !0)
          ])) : V("", !0),
          I.value && ae.value ? (l(), i("p", Vn, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            Z(f(I.value), 1)
          ])) : I.value ? (l(), i("p", Sn, [
            t("span", null, f(I.value), 1),
            Ta.value && a(d)?.administer_delivery ? (l(), P(a(D), {
              key: 0,
              label: "Open delivery settings",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: H[3] || (H[3] = (Y) => a(ca)(Y.currentTarget, "/system/settings/mail"))
            })) : V("", !0)
          ])) : V("", !0),
          G.value ? (l(), i("p", Tn, [
            s(a(z), {
              icon: "tabler:circle-check",
              "aria-hidden": "true"
            }),
            Z(f(G.value), 1)
          ])) : V("", !0),
          X.value && e.section === "content" ? (l(), i("div", Rn, [
            s(a(z), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            t("span", Un, [
              Z(f(X.value), 1),
              v.value ? (l(), i(W, { key: 0 }, [
                Z(" Save or discard your changes to reset it.")
              ], 64)) : V("", !0)
            ]),
            F.value ? (l(), P(a(D), {
              key: 0,
              label: "Compare with original",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: H[4] || (H[4] = (Y) => Ia(F.value, !0, !0))
            }, {
              icon: E(() => [
                s(a(z), {
                  icon: "tabler:arrows-diff",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })) : V("", !0),
            s(a(D), {
              label: "Reset to original",
              severity: "secondary",
              outlined: "",
              size: "small",
              loading: m.value === "reset",
              disabled: m.value !== void 0 || v.value,
              onClick: Ua
            }, {
              icon: E(() => [
                s(a(z), {
                  icon: "tabler:arrow-back-up",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["loading", "disabled"])
          ])) : V("", !0),
          $l(t("div", Ln, [
            s(oi, {
              draft: h.value,
              problem: Re.value,
              disabled: Xe.value
            }, null, 8, ["draft", "problem", "disabled"]),
            s(_s, {
              draft: h.value,
              messages: ml.value,
              onProblem: H[5] || (H[5] = (Y) => de.value = Y)
            }, null, 8, ["draft", "messages"])
          ], 512), [
            [wl, e.section === "content"]
          ]),
          e.section === "variables" ? (l(), P(Vi, {
            key: 7,
            draft: h.value,
            label: N.value.title,
            problem: Re.value,
            disabled: Xe.value,
            onInvalid: H[6] || (H[6] = (Y) => ce.value = Y)
          }, null, 8, ["draft", "label", "problem", "disabled"])) : e.section === "used-by" ? (l(), P(gn, {
            key: 8,
            resource: o.value
          }, null, 8, ["resource"])) : e.section === "history" ? (l(), P(Gi, {
            key: 9,
            resource: o.value,
            revisions: a(K),
            loading: a(ee),
            error: a(le),
            busy: typeof m.value == "number" ? m.value : m.value ? -1 : void 0,
            more: !!a(j),
            "more-error": a(q),
            onShow: dl,
            onRestore: Ea,
            onRetry: a(_),
            onMore: a(O)
          }, null, 8, ["resource", "revisions", "loading", "error", "busy", "more", "more-error", "onRetry", "onMore"])) : V("", !0)
        ], 64)) : V("", !0)
      ], 64)),
      o.value && h.value ? (l(), P(Es, {
        key: 3,
        visible: Ie.value,
        saved: a(xe)(o.value),
        draft: h.value,
        busy: Xe.value,
        error: Ge.value,
        dependents: Ze.value,
        "suggested-note": M.value ? `Restore version ${M.value.version}` : void 0,
        onClose: H[7] || (H[7] = (Y) => Ie.value = !1),
        onSave: rl
      }, null, 8, ["visible", "saved", "draft", "busy", "error", "dependents", "suggested-note"])) : V("", !0),
      o.value ? (l(), P(Mi, {
        key: 4,
        revision: Oe.value,
        current: o.value,
        compare: La.value,
        included: Aa.value,
        busy: typeof m.value == "number" || m.value === "reset",
        onClose: H[8] || (H[8] = (Y) => Oe.value = void 0),
        onRestore: Ea,
        onReset: H[9] || (H[9] = (Y) => {
          Oe.value = void 0, Ua();
        })
      }, null, 8, ["revision", "current", "compare", "included", "busy"])) : V("", !0),
      s(tl, {
        refusal: R.value,
        onClose: H[10] || (H[10] = (Y) => R.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), Ee = /* @__PURE__ */ new Map();
function In(e, u) {
  const n = JSON.stringify([e, u]);
  let d = Ee.get(n);
  if (!d) {
    const r = Promise.resolve(xl.get(`/api/v1/mail/library/asset/${encodeURIComponent(e)}/content`, { responseType: "blob" })).then((c) => c.data instanceof Blob ? URL.createObjectURL(c.data) : void 0, () => {
    });
    d = { readers: 0, url: r }, Ee.set(n, d);
    const $ = d;
    r.then((c) => {
      !c && Ee.get(n) === $ && Ee.delete(n);
    });
  }
  const y = d;
  return y.readers++, {
    url: y.url,
    release() {
      --y.readers > 0 || (Ee.get(n) === y && Ee.delete(n), y.url.then((r) => {
        r && URL.revokeObjectURL(r);
      }));
    }
  };
}
const jn = ["src", "alt"], En = {
  key: 0,
  "aria-hidden": "true"
}, sl = /* @__PURE__ */ ie({
  __name: "AssetTile",
  props: {
    name: {},
    revision: {},
    asset: {},
    large: { type: Boolean },
    alt: {}
  },
  setup(e) {
    const u = e, n = b();
    Q(() => [u.name, u.revision], async ([y, r], $, c) => {
      n.value = void 0;
      const x = In(y, r);
      let C = !0;
      c(() => {
        C = !1, x.release();
      });
      const o = await x.url;
      C && (n.value = o);
    }, { immediate: !0 });
    const d = B(() => u.asset?.content_type?.replace(/^image\//, "").replace("jpeg", "jpg").toUpperCase() ?? "");
    return (y, r) => (l(), i("span", {
      class: re(["mail-asset-tile", { "mail-asset-tile-large": e.large }])
    }, [
      n.value ? (l(), i("img", {
        key: 0,
        src: n.value,
        alt: e.alt ?? ""
      }, null, 8, jn)) : (l(), i(W, { key: 1 }, [
        s(a(z), {
          icon: "tabler:photo",
          "aria-hidden": "true"
        }),
        d.value ? (l(), i("span", En, f(d.value), 1)) : V("", !0)
      ], 64))
    ], 2));
  }
});
function De(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Nn(e, u) {
  return e;
}
function Mn(e, u, n) {
  if (u !== void 0 && !u) return null;
  const d = De(e) ? e : {}, y = [
    d,
    De(d.data) ? d.data : null,
    De(d.payload) ? d.payload : null,
    De(d.detail) ? d.detail : null
  ].filter(Boolean);
  for (const r of y) {
    if (r.event !== "component.meta.changed" && r.event !== "component.deleting" && r.event !== "component.deleted") continue;
    const $ = String(r.component_id || ""), c = String(d.topic || r.topic || "");
    if (u === void 0) {
      if (!$ && (!c.startsWith("component.") || c === "component.")) continue;
    } else if ($ && $ !== u || !$ && c !== `component.${u}`) continue;
    const x = $ || u || c.slice(10);
    return r.event === "component.deleting" && typeof r.deletion_job_id == "string" && r.deletion_job_id ? { event: r.event, component_id: x, deletion_job_id: r.deletion_job_id } : r.event !== "component.meta.changed" ? { event: r.event, component_id: x } : {
      event: "component.meta.changed",
      component_id: x,
      meta: Nn(De(r.meta) ? r.meta : {}),
      deleted: Array.isArray(r.deleted) ? r.deleted.map(String) : []
    };
  }
  return null;
}
function zn(e, u, n) {
  const d = Mn(e, u);
  return d?.event === "component.meta.changed" ? d : null;
}
function On(e, u, n) {
  if (!e) return null;
  const d = Cl(`component.${e}`, (y) => {
    const r = zn(y, e);
    r && u(r);
  });
  return typeof d == "function" ? d : null;
}
class ea extends Error {
}
function Pn(e, u) {
  return new Promise((n, d) => {
    let y = null, r = !1, $ = !1, c = !1;
    const x = (h) => {
      c || (c = !0, y?.(), u.removeEventListener("abort", C), h ? d(h) : n());
    }, C = () => x(new ea("cancelled"));
    if (u.aborted) {
      C();
      return;
    }
    u.addEventListener("abort", C);
    async function o() {
      if (!c) {
        if (r) {
          $ = !0;
          return;
        }
        r = !0;
        try {
          const h = await Ja.state(e);
          h.status === "completed" ? x() : h.status === "error" ? x(new ea(h.error ?? "")) : y || (y = On(h.component_id, () => {
            o();
          }), y ? $ = !0 : x(new ea("")));
        } catch (h) {
          x(h);
        } finally {
          r = !1, $ && !c && ($ = !1, o());
        }
      }
    }
    o();
  });
}
const Dn = { class: "kx-modal-head-icon" }, qn = { class: "kx-modal-head-text" }, Bn = { class: "kx-modal-head-title" }, Hn = { class: "kx-modal-head-sub" }, Fn = ["disabled", "inert"], Jn = ["for"], Wn = { class: "mail-muted" }, Kn = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Yn = {
  key: 0,
  class: "mail-field"
}, Gn = ["for"], Zn = ["for"], Qn = ["id"], Xn = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, eo = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, ao = 1024 * 1024, il = /* @__PURE__ */ ie({
  __name: "UploadAsset",
  props: {
    visible: { type: Boolean },
    replace: {}
  },
  emits: ["close", "done"],
  setup(e, { emit: u }) {
    const n = e, d = u, { library: y, go: r } = ye(), $ = { file: me(), title: me(), name: me() };
    we(() => n.visible);
    const c = ["image/png", "image/jpeg", "image/gif"], x = b(), C = b(""), o = b(""), h = b(!1), T = b(!1), g = b();
    let S = new AbortController();
    const L = b(""), k = b(""), p = b("");
    Q(() => n.visible, (q) => {
      if (!q) {
        S.abort();
        return;
      }
      S = new AbortController(), x.value = void 0, C.value = n.replace?.title ?? "", o.value = n.replace?.name ?? "", h.value = !1, L.value = k.value = p.value = "";
    }), Q(C, (q) => {
      !n.replace && !h.value && (o.value = Wa(q));
    });
    function v(q) {
      const j = Array.isArray(q.files) ? q.files[0] : q.files;
      if (k.value = "", x.value = void 0, !!j) {
        if (!c.includes(j.type)) {
          k.value = "Use a PNG, JPEG or GIF image.";
          return;
        }
        if (j.size > ao) {
          k.value = "Images must be 1 MB or smaller.";
          return;
        }
        x.value = j, !n.replace && !C.value && (C.value = j.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
      }
    }
    function A() {
      return p.value = "", n.replace ? !0 : (o.value || (p.value = "Enter a reference."), !p.value);
    }
    async function M() {
      if (T.value || !x.value || !C.value.trim() || !A()) return;
      T.value = !0, L.value = "";
      const q = S;
      try {
        g.value = "upload";
        const j = await Ja.add(x.value), _ = { name: o.value, upload_id: j, title: C.value.trim() }, O = () => n.replace ? te.replaceAsset(_, n.replace.revision) : te.addAsset(_);
        g.value = "save";
        let w;
        try {
          w = await O();
        } catch (m) {
          if ($e(m) !== "upload_still_processing") throw m;
          g.value = "process", await Pn(j, q.signal), g.value = "save", w = await O();
        }
        y.patch("asset", w.name, Xa(w)), d("done", w), d("close"), n.replace || r({ name: "library", section: "assets", asset: w.name });
      } catch (j) {
        if (q.signal.aborted) return;
        j instanceof ea ? L.value = "The image could not be processed. Try another file, or upload it again." : $e(j) === "mail_revision_conflict" && !n.replace ? p.value = `An image named ${o.value} already exists. Choose another name or replace ${o.value}.` : $e(j) === "invalid_mail_resource" && !n.replace ? p.value = Ka : L.value = se(j, "The image could not be uploaded.");
      } finally {
        T.value = !1, g.value = void 0;
      }
    }
    const K = B(() => g.value === "upload" ? "Uploading the image…" : g.value === "process" ? "Processing the image…" : g.value === "save" ? "Adding it to the library…" : ""), ee = B(() => n.replace ? `Replace ${n.replace.title}` : "Upload image"), le = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (q, j) => (l(), P(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !T.value || g.value === "process",
      "close-on-escape": !T.value || g.value === "process",
      class: "mail-dialog",
      pt: le,
      "aria-label": ee.value,
      "onUpdate:visible": j[4] || (j[4] = (_) => {
        _ || d("close");
      })
    }, {
      header: E(() => [
        t("span", Dn, [
          s(a(z), {
            icon: "tabler:photo-up",
            "aria-hidden": "true"
          })
        ]),
        t("span", qn, [
          t("span", Bn, f(ee.value), 1),
          t("span", Hn, f(e.replace ? "Every template that shows it changes at once." : "PNG, JPEG or GIF, up to 1 MB."), 1)
        ])
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: T.value && g.value !== "process",
          onClick: j[3] || (j[3] = (_) => d("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: e.replace ? "Replace image" : "Upload image",
          type: "submit",
          form: "mail-upload",
          loading: T.value,
          disabled: !x.value || !e.replace && !C.value.trim()
        }, null, 8, ["label", "loading", "disabled"])
      ]),
      default: E(() => [
        t("form", {
          id: "mail-upload",
          class: "mail-form",
          onSubmit: Te(M, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: T.value,
            inert: T.value || void 0
          }, [
            t("div", {
              class: re(["mail-field", { "mail-field-invalid": k.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: $.file
              }, "Image", 8, Jn),
              s(a(Ml), {
                mode: "basic",
                auto: !1,
                "custom-upload": "",
                accept: "image/png,image/jpeg,image/gif",
                "choose-label": x.value ? "Choose another file" : "Choose file",
                class: "mail-file-row",
                pt: { input: { id: $.file, "aria-label": "Image file" } },
                onSelect: v
              }, {
                chooseicon: E(() => [
                  s(a(z), {
                    icon: "tabler:file-upload",
                    "aria-hidden": "true"
                  })
                ]),
                filelabel: E(() => [
                  t("span", Wn, f(x.value ? `${x.value.name} · ${a(ta)(x.value.size)}` : "No file chosen"), 1)
                ]),
                _: 1
              }, 8, ["choose-label", "pt"]),
              k.value ? (l(), i("small", Kn, f(k.value), 1)) : V("", !0)
            ], 2),
            e.replace ? V("", !0) : (l(), i("div", Yn, [
              t("label", {
                class: "mail-field-label",
                for: $.title
              }, "Name", 8, Gn),
              s(a(ue), {
                id: $.title,
                modelValue: C.value,
                "onUpdate:modelValue": j[0] || (j[0] = (_) => C.value = _)
              }, null, 8, ["id", "modelValue"])
            ])),
            e.replace ? V("", !0) : (l(), i("div", {
              key: 1,
              class: re(["mail-field", { "mail-field-invalid": p.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: $.name
              }, "Reference", 8, Zn),
              s(a(ue), {
                id: $.name,
                modelValue: o.value,
                "onUpdate:modelValue": j[1] || (j[1] = (_) => o.value = _),
                class: "mail-mono-input",
                invalid: !!p.value,
                "aria-describedby": $.name + "-hint",
                onInput: j[2] || (j[2] = (_) => h.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: $.name + "-hint",
                class: re(p.value ? "mail-field-error" : "mail-field-hint")
              }, f(p.value || "Templates show it with this name. It cannot change later."), 11, Qn)
            ], 2))
          ], 8, Fn),
          K.value ? (l(), i("p", Xn, [
            s(a(z), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            Z(f(K.value), 1)
          ])) : V("", !0),
          L.value ? (l(), i("p", eo, f(L.value), 1)) : V("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), lo = { class: "mail-drawer-head" }, to = { class: "mail-drawer-title" }, so = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, io = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, no = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, oo = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, ro = {
  key: 1,
  class: "kx-notice info mail-block",
  role: "status"
}, uo = { class: "mail-asset-actions" }, co = { class: "mail-asset-hero" }, vo = { class: "mail-facts mail-card" }, mo = { class: "mail-reference" }, fo = { class: "mail-mono-block" }, bo = {
  class: "mail-group",
  "aria-labelledby": "asset-shown"
}, yo = {
  key: 0,
  class: "mail-muted"
}, po = { class: "mail-list" }, ho = { key: 1 }, go = {
  key: 0,
  class: "mail-asset-context"
}, ko = ["srcdoc", "title"], $o = {
  class: "mail-group",
  "aria-labelledby": "asset-history"
}, wo = {
  key: 0,
  class: "mail-muted"
}, _o = {
  key: 1,
  class: "mail-history"
}, xo = { class: "mail-history-head" }, Co = { class: "mail-history-main" }, Vo = { class: "mail-history-title" }, So = { class: "mail-sub" }, To = {
  key: 2,
  class: "mail-more"
}, Ro = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Uo = /* @__PURE__ */ ie({
  __name: "AssetDrawer",
  props: {
    name: {}
  },
  emits: ["close"],
  setup(e, { emit: u }) {
    const n = e, d = u, { library: y, go: r } = ye();
    we(() => !!n.name);
    const $ = b();
    Q(() => !!n.name, (R) => {
      R && He(() => $.value?.focus());
    }, { immediate: !0 });
    const c = ge(), x = ge([]), C = ge(), o = b(""), h = b(!1), T = b(!1), g = b(""), S = b(""), L = b(""), k = b(), p = b(!1), v = b(!1), A = b(!1), M = b(), K = _e(), ee = b(), le = b(!1), q = b("");
    async function j() {
      const R = n.name, U = ee.value;
      if (!(!R || !U || le.value)) {
        le.value = !0;
        try {
          const N = await te.history({ kind: "asset", name: R }, U);
          if (n.name !== R) return;
          const X = new Set(x.value.map((F) => F.seq));
          x.value = [...x.value, ...N.items.filter((F) => !X.has(F.seq))], ee.value = N.next_cursor, q.value = "";
        } catch (N) {
          q.value = se(N, "Older versions could not be loaded.");
        } finally {
          le.value = !1;
        }
      }
    }
    async function _() {
      const R = n.name, U = K();
      if (!R) {
        c.value = void 0;
        return;
      }
      h.value = !0;
      try {
        const [N, X] = await Promise.all([te.get({ kind: "asset", name: R }), te.history({ kind: "asset", name: R })]);
        if (!U()) return;
        c.value = N, x.value = X.items, ee.value = X.next_cursor, T.value = !1, g.value = "";
        const F = N.used_by?.messages?.[0];
        o.value = F ?? "";
        const de = F ? await te.preview(F, []) : void 0;
        U() && (C.value = de);
      } catch (N) {
        if (!U()) return;
        T.value = na(N), g.value = T.value ? "" : se(N, "This image could not be loaded.");
      } finally {
        U() && (h.value = !1);
      }
    }
    Q(() => n.name, () => {
      p.value = v.value = !1, L.value = S.value = "", _();
    }, { immediate: !0 }), Ae("mail.library", () => {
      n.name && _();
    });
    const O = B(() => (c.value?.used_by?.messages ?? []).map((R) => ({ name: R, title: y.title("message", R) })));
    async function w() {
      if (c.value)
        try {
          await navigator.clipboard.writeText(window.location.href), v.value = !0;
        } catch {
          v.value = !1;
        }
    }
    const m = B(() => c.value ? ll(c.value.name) : "");
    async function I() {
      try {
        await navigator.clipboard.writeText(m.value), p.value = !0;
      } catch {
        p.value = !1;
      }
    }
    async function ae(R, U) {
      const N = c.value;
      if (!N || k.value !== void 0) return;
      if (R === "delete" && O.value.length) {
        M.value = {
          header: `${N.title} is in use`,
          message: `${pe(O.value.length, "message")} ${O.value.length === 1 ? "shows" : "show"} it: ${O.value.map((F) => F.title ?? F.name).join(", ")}. Remove it from ${O.value.length === 1 ? "that message" : "them"} first.`,
          links: O.value.map((F) => ({ label: F.title ?? F.name, open: () => r({ name: "resource", kind: "message", resource: F.name, section: "content" }) }))
        };
        return;
      }
      const X = {
        reset: { header: `Reset ${N.title} to the original?`, message: `The image included with ${N.origin_label} is shown again everywhere. Your image stays in History.`, accept: "Reset to original" },
        delete: { header: `Delete ${N.title}?`, message: "No message shows it. You can't undo this.", accept: "Delete image" },
        restore: { header: `Restore version ${U?.version} of ${N.title}?`, message: "Every template that shows it changes at once. The current image stays in History.", accept: "Restore this version" }
      }[R];
      if (await Be.confirm({ header: X.header, message: X.message, acceptLabel: X.accept, rejectLabel: "Cancel", ...R === "delete" ? { acceptClass: "p-button-danger" } : {} })) {
        k.value = U ? U.seq : R, S.value = L.value = "";
        try {
          if (R === "delete") {
            await te.remove({ kind: "asset", name: N.name }, N.revision), d("close");
            return;
          }
          c.value = R === "reset" ? await te.reset({ kind: "asset", name: N.name }, N.revision) : await te.restore({ kind: "asset", name: N.name }, U.seq, N.revision), L.value = R === "reset" ? `${N.title} is back to the original.` : `Version ${U.version} is shown again everywhere.`, await _();
        } catch (F) {
          const de = Fe(F);
          if (de?.dependents?.length || de?.references?.length) {
            const ke = [...(de.references ?? []).filter((ce) => ce.kind !== "asset")];
            for (const ce of de.dependents ?? []) ke.some((Re) => Re.kind === "message" && Re.name === ce) || ke.push({ kind: "message", name: ce });
            M.value = {
              header: `${N.title} is in use`,
              message: `${pe(ke.length, "template")} ${ke.length === 1 ? "names" : "name"} ${N.title}, in the current version or one kept in History. Remove it from ${ke.length === 1 ? "that template" : "them"} first.`,
              links: ke.map((ce) => ({
                get label() {
                  return y.title(ce.kind, ce.name) ?? ce.name;
                },
                icon: be[ce.kind],
                open: () => r(ce.kind === "asset" ? { name: "library", section: "assets", asset: ce.name } : { name: "resource", kind: ce.kind, resource: ce.name, section: "content" })
              }))
            };
          } else
            S.value = $e(F) === "mail_revision_conflict" ? "Someone changed this image while you were looking at it. The latest version is shown now; try again." : se(F, "The image could not be changed."), $e(F) === "mail_revision_conflict" && _();
        } finally {
          k.value = void 0;
        }
      }
    }
    const G = B(() => C.value?.html ? Ca(C.value.html, C.value.inline_assets) : "");
    return (R, U) => (l(), i(W, null, [
      s(a(Za), {
        visible: !!e.name,
        position: "right",
        modal: !0,
        dismissable: k.value === void 0,
        "show-close-icon": !1,
        class: "mail-drawer",
        pt: { root: { style: "width: min(560px, 92vw)" } },
        "aria-label": "Image details",
        "onUpdate:visible": U[5] || (U[5] = (N) => {
          N || d("close");
        })
      }, {
        default: E(() => [
          t("div", {
            ref_key: "drawer",
            ref: $,
            class: "mail-drawer-body",
            tabindex: "-1"
          }, [
            t("header", lo, [
              t("div", to, [
                c.value?.state === "customized" ? (l(), P(a(Le), {
                  key: 0,
                  severity: "info",
                  value: "Replaced",
                  class: "kx-tag-sm"
                })) : V("", !0),
                t("h2", null, f(c.value?.title ?? "Image"), 1)
              ]),
              s(a(D), {
                text: "",
                severity: "secondary",
                disabled: !c.value,
                "aria-label": v.value ? "Link copied" : "Copy link",
                title: v.value ? "Link copied" : "Copy link",
                onClick: w
              }, {
                icon: E(() => [
                  s(a(z), {
                    icon: v.value ? "tabler:check" : "tabler:link",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                _: 1
              }, 8, ["disabled", "aria-label", "title"]),
              s(a(D), {
                text: "",
                severity: "secondary",
                "aria-label": "Close",
                title: "Close",
                disabled: k.value !== void 0,
                onClick: U[0] || (U[0] = (N) => d("close"))
              }, {
                icon: E(() => [
                  s(a(z), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            h.value && !c.value ? (l(), i("p", so, [
              s(a(z), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              U[9] || (U[9] = Z("Loading image…", -1))
            ])) : T.value ? (l(), i("p", io, [
              s(a(z), {
                icon: "tabler:photo-off",
                "aria-hidden": "true"
              }),
              U[10] || (U[10] = Z("This image no longer exists. It was deleted while you were away.", -1))
            ])) : g.value ? (l(), i("div", no, [
              t("span", null, f(g.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: U[1] || (U[1] = (N) => _())
              })
            ])) : V("", !0),
            c.value ? (l(), i(W, { key: 3 }, [
              S.value ? (l(), i("p", oo, [
                s(a(z), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                Z(f(S.value), 1)
              ])) : V("", !0),
              L.value ? (l(), i("p", ro, [
                s(a(z), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                Z(f(L.value), 1)
              ])) : V("", !0),
              t("div", uo, [
                s(a(D), {
                  label: "Replace",
                  disabled: k.value !== void 0,
                  onClick: U[2] || (U[2] = (N) => A.value = !0)
                }, {
                  icon: E(() => [
                    s(a(z), {
                      icon: "tabler:replace",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                c.value.state === "customized" ? (l(), P(a(D), {
                  key: 0,
                  label: "Reset to original",
                  severity: "secondary",
                  outlined: "",
                  loading: k.value === "reset",
                  disabled: k.value !== void 0,
                  onClick: U[3] || (U[3] = (N) => ae("reset"))
                }, {
                  icon: E(() => [
                    s(a(z), {
                      icon: "tabler:arrow-back-up",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : V("", !0),
                c.value.state === "created" ? (l(), P(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: k.value === "delete",
                  disabled: k.value !== void 0,
                  onClick: U[4] || (U[4] = (N) => ae("delete"))
                }, {
                  icon: E(() => [
                    s(a(z), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : V("", !0)
              ]),
              t("div", co, [
                s(sl, {
                  name: c.value.name,
                  revision: c.value.revision,
                  asset: c.value.asset,
                  large: "",
                  alt: c.value.title
                }, null, 8, ["name", "revision", "asset", "alt"])
              ]),
              t("dl", vo, [
                U[11] || (U[11] = t("dt", null, "Reference", -1)),
                t("dd", mo, [
                  t("span", fo, f(m.value), 1),
                  s(a(D), {
                    text: "",
                    severity: "secondary",
                    size: "small",
                    "aria-label": p.value ? "Reference copied" : "Copy reference",
                    title: p.value ? "Reference copied" : "Copy reference",
                    onClick: I
                  }, {
                    icon: E(() => [
                      s(a(z), {
                        icon: p.value ? "tabler:check" : "tabler:copy",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "title"])
                ]),
                U[12] || (U[12] = t("dt", null, "File", -1)),
                t("dd", null, f(c.value.asset?.filename) + " · " + f(a(ta)(c.value.asset?.size)), 1),
                U[13] || (U[13] = t("dt", null, "Source", -1)),
                t("dd", null, [
                  s(Va, { resource: c.value }, null, 8, ["resource"])
                ])
              ]),
              t("section", bo, [
                U[14] || (U[14] = t("h3", {
                  id: "asset-shown",
                  class: "mail-label"
                }, "Shown in", -1)),
                O.value.length ? (l(), i(W, { key: 1 }, [
                  t("ul", po, [
                    (l(!0), i(W, null, fe(O.value, (N) => (l(), i("li", {
                      key: N.name
                    }, [
                      s(a(D), {
                        text: "",
                        severity: "secondary",
                        class: "mail-row-link",
                        onClick: (X) => a(r)({ name: "resource", kind: "message", resource: N.name, section: "content" })
                      }, {
                        default: E(() => [
                          s(a(z), {
                            icon: a(be).message,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          N.title === void 0 ? (l(), P(a(ze), {
                            key: 0,
                            width: "8rem",
                            height: "1rem"
                          })) : (l(), i("span", ho, f(N.title), 1))
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]))), 128))
                  ]),
                  G.value ? (l(), i("div", go, [
                    t("iframe", {
                      sandbox: "",
                      srcdoc: G.value,
                      title: "How " + c.value.title + " looks in " + (a(y).title("message", o.value) ?? "")
                    }, null, 8, ko)
                  ])) : V("", !0)
                ], 64)) : (l(), i("p", yo, "No message shows " + f(c.value.title) + " with its sample values.", 1))
              ]),
              t("section", $o, [
                U[15] || (U[15] = t("h3", {
                  id: "asset-history",
                  class: "mail-label"
                }, "History", -1)),
                x.value.length ? (l(), i("ol", _o, [
                  (l(!0), i(W, null, fe(x.value, (N) => (l(), i("li", {
                    key: N.seq,
                    class: "mail-history-row"
                  }, [
                    t("div", xo, [
                      t("div", Co, [
                        t("span", Vo, [
                          Z("Version " + f(N.version) + " · " + f(a(ha)[N.action]) + " ", 1),
                          N.version === c.value.revision ? (l(), P(a(Le), {
                            key: 0,
                            severity: "success",
                            value: "Current",
                            class: "kx-tag-sm"
                          })) : V("", !0)
                        ]),
                        t("span", So, f(a(Ve)(N.author_label, N.author)) + " · " + f(a(Ke)(N.created_at)), 1)
                      ]),
                      a(Fa)(N) && N.version !== c.value.revision ? (l(), P(a(D), {
                        key: 0,
                        label: "Restore",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        loading: k.value === N.seq,
                        disabled: k.value !== void 0,
                        onClick: (X) => ae("restore", N)
                      }, {
                        icon: E(() => [
                          s(a(z), {
                            icon: "tabler:restore",
                            "aria-hidden": "true"
                          })
                        ]),
                        _: 1
                      }, 8, ["loading", "disabled", "onClick"])) : V("", !0)
                    ])
                  ]))), 128))
                ])) : (l(), i("p", wo, f(c.value.title) + " has not been replaced.", 1)),
                ee.value ? (l(), i("div", To, [
                  q.value ? (l(), i("span", Ro, f(q.value), 1)) : V("", !0),
                  s(a(D), {
                    label: q.value ? "Retry" : "Show older versions",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    loading: le.value,
                    onClick: j
                  }, null, 8, ["label", "loading"])
                ])) : V("", !0)
              ])
            ], 64)) : V("", !0)
          ], 512)
        ]),
        _: 1
      }, 8, ["visible", "dismissable"]),
      c.value ? (l(), P(il, {
        key: 0,
        visible: A.value,
        replace: c.value,
        onClose: U[6] || (U[6] = (N) => A.value = !1),
        onDone: U[7] || (U[7] = (N) => _())
      }, null, 8, ["visible", "replace"])) : V("", !0),
      s(tl, {
        refusal: M.value,
        onClose: U[8] || (U[8] = (N) => M.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), Lo = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Ao = {
  key: 1,
  class: "kx-err mail-error",
  role: "alert"
}, Io = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, jo = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, Eo = { class: "mail-toolbar" }, No = {
  class: "mail-count",
  role: "status"
}, Mo = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, zo = { class: "mail-sub" }, Oo = { class: "mail-mono-block" }, Po = { class: "mail-muted" }, Do = { class: "mail-muted" }, qo = {
  key: 2,
  class: "mail-more"
}, Bo = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ho = /* @__PURE__ */ ie({
  __name: "AssetsPage",
  props: {
    asset: {}
  },
  setup(e) {
    const u = e, { go: n, upload: d } = ye(), y = b(""), r = b("");
    let $;
    Q(y, (q) => {
      clearTimeout($), $ = setTimeout(() => {
        r.value = q.trim();
      }, 250);
    });
    const c = ge([]), x = b(), C = b(), o = b(!0), h = b(!1), T = b(!1), g = b(!1), S = b(""), L = b(""), k = b(""), p = _e();
    async function v(q = !1) {
      const j = p();
      o.value = !0;
      try {
        const _ = await te.page({ kind: "asset", q: r.value || void 0, limit: ma });
        if (!j()) return;
        c.value = _.items, x.value = _.next_cursor, C.value = _.total, S.value = L.value = k.value = "", T.value = !1, h.value = !0;
      } catch (_) {
        if (!j()) return;
        T.value = We(_);
        const O = T.value ? "" : se(_, "Images could not be loaded.");
        q && h.value && !T.value ? L.value = O : S.value = O;
      } finally {
        j() && (o.value = !1);
      }
    }
    async function A() {
      if (o.value || !x.value || g.value) return;
      const q = p();
      g.value = !0;
      try {
        const j = await te.page({ kind: "asset", q: r.value || void 0, limit: ma, cursor: x.value });
        if (!q()) return;
        const _ = new Set(c.value.map((O) => O.name));
        c.value = [...c.value, ...j.items.filter((O) => !_.has(O.name))], x.value = j.next_cursor, k.value = "";
      } catch (j) {
        q() && (k.value = se(j, "More images could not be loaded."));
      } finally {
        g.value = !1;
      }
    }
    Q(r, () => {
      v();
    }), Je(() => v(h.value)), Ae("mail.library", () => {
      v(h.value);
    });
    function M(q) {
      const j = q.used_by?.messages;
      return j ? pe(j, "message") : "—";
    }
    const K = B(() => {
      const q = C.value ?? c.value.length;
      return c.value.length < q ? `${c.value.length} of ${pe(q, "image")}` : pe(q, "image");
    });
    function ee(q) {
      const j = q.asset;
      return j ? ta(j.size) : "";
    }
    function le(q) {
      n({ name: "library", section: "assets", asset: q.name });
    }
    return (q, j) => (l(), i(W, null, [
      s(sa, {
        title: "Images",
        description: "Images that templates show inline. Replace one and every template that uses it changes."
      }, {
        actions: E(() => [
          s(a(D), {
            label: "Upload image",
            onClick: j[0] || (j[0] = (_) => a(d)())
          }, {
            icon: E(() => [
              s(a(z), {
                icon: "tabler:upload",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      T.value ? (l(), i("p", Lo, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        j[7] || (j[7] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : S.value ? (l(), i("div", Ao, [
        t("span", null, f(S.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: j[1] || (j[1] = (_) => v())
        })
      ])) : V("", !0),
      L.value ? (l(), i("div", Io, [
        t("span", null, f(L.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: j[2] || (j[2] = (_) => v(!0))
        })
      ])) : o.value && !h.value ? (l(), i("p", jo, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        j[8] || (j[8] = Z("Loading images…", -1))
      ])) : h.value && !c.value.length && !r.value ? (l(), P(_a, {
        key: 4,
        icon: "tabler:photo",
        title: "No images yet",
        hint: "Upload a logo or picture to show it in email. Replace it later and every template changes.",
        cta: "Upload image",
        "cta-icon": "tabler:upload",
        onCta: j[3] || (j[3] = (_) => a(d)())
      })) : h.value ? (l(), i(W, { key: 5 }, [
        t("div", Eo, [
          s(a(ka), { class: "mail-search" }, {
            default: E(() => [
              s(a($a), null, {
                default: E(() => [
                  s(a(z), {
                    icon: "tabler:search",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }),
              s(a(ue), {
                modelValue: y.value,
                "onUpdate:modelValue": j[4] || (j[4] = (_) => y.value = _),
                fluid: "",
                type: "search",
                "aria-label": "Search images",
                placeholder: "Search images…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          t("span", No, f(K.value), 1)
        ]),
        c.value.length ? (l(), P(a(ga), {
          key: 1,
          value: c.value,
          "data-key": "name",
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": "Images" } },
          onRowClick: j[5] || (j[5] = (_) => le(_.data))
        }, {
          default: E(() => [
            s(a(ve), {
              header: "Image",
              "header-class": "mail-col-thumb",
              "body-class": "mail-col-thumb"
            }, {
              body: E(({ data: _ }) => [
                s(sl, {
                  name: _.name,
                  revision: _.revision,
                  asset: _.asset
                }, null, 8, ["name", "revision", "asset"])
              ]),
              _: 1
            }),
            s(a(ve), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: E(({ data: _ }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: _.title,
                  onClick: Te((O) => le(_), ["stop"])
                }, null, 8, ["label", "onClick"]),
                t("span", zo, [
                  t("span", Oo, f(_.name), 1),
                  _.asset?.filename ? (l(), i(W, { key: 0 }, [
                    Z(" · " + f(_.asset.filename), 1)
                  ], 64)) : V("", !0)
                ])
              ]),
              _: 1
            }),
            s(a(ve), {
              header: "Size",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: E(({ data: _ }) => [
                t("span", Po, f(ee(_)), 1)
              ]),
              _: 1
            }),
            s(a(ve), {
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: E(({ data: _ }) => [
                t("span", null, f(M(_)), 1)
              ]),
              _: 1
            }),
            s(a(ve), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: E(({ data: _ }) => [
                s(Va, { resource: _ }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            s(a(ve), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: E(({ data: _ }) => [
                t("span", Do, f(_.state === "original" ? "—" : a(Ba)(_.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : (l(), i("p", Mo, "Nothing matches. Try another name.")),
        x.value ? (l(), i("div", qo, [
          k.value ? (l(), i("span", Bo, f(k.value), 1)) : V("", !0),
          s(a(D), {
            label: k.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: g.value,
            disabled: o.value,
            onClick: A
          }, null, 8, ["label", "loading", "disabled"])
        ])) : V("", !0)
      ], 64)) : V("", !0),
      s(Uo, {
        name: u.asset,
        onClose: j[6] || (j[6] = (_) => a(n)({ name: "library", section: "assets" }))
      }, null, 8, ["name"])
    ], 64));
  }
}), Fo = { class: "kx-modal-head-icon" }, Jo = { class: "kx-modal-head-text" }, Wo = { class: "kx-modal-head-title" }, Ko = { class: "kx-modal-head-sub" }, Yo = ["id"], Go = ["disabled", "inert"], Zo = {
  key: 0,
  class: "mail-field"
}, Qo = {
  key: 1,
  class: "mail-field"
}, Xo = ["for"], er = { class: "mail-field" }, ar = ["for"], lr = ["for"], tr = ["id"], sr = { class: "mail-field" }, ir = ["for"], nr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ne = "\0blank", or = /* @__PURE__ */ ie({
  __name: "CreateResource",
  props: {
    visible: { type: Boolean },
    intent: {}
  },
  emits: ["close"],
  setup(e, { emit: u }) {
    const n = e, d = u, { library: y, go: r } = ye(), $ = b("message"), c = b(""), x = b(""), C = b(""), o = b(""), h = b(!1), T = b(!1), g = b(""), S = b(""), L = { title: me(), reference: me(), description: me(), source: me(), hint: me() }, k = ["message", "base", "part"].map((_) => ({ value: _, label: he[_] })), p = B(() => !!n.intent.from), v = [{ value: Ne, label: "Blank" }], A = B(() => !!c.value);
    function M(_) {
      if (c.value = _ ?? "", !_ || _ === Ne) return;
      const O = y.find($.value, _);
      O && (o.value = O.description, n.intent.from && (x.value = `${O.title} copy`, h.value = !1));
    }
    Q(() => n.visible, async (_) => {
      if (_)
        if ($.value = n.intent.from?.kind ?? n.intent.kind ?? "message", x.value = C.value = o.value = c.value = "", g.value = S.value = "", h.value = !1, n.intent.from) {
          const O = n.intent.from;
          c.value = O.name;
          try {
            await y.search(O.kind, void 0, [O.name]);
          } catch (w) {
            g.value = se(w, "The resource to copy could not be read.");
          }
          n.visible && M(O.name);
        } else
          c.value = Ne;
    }, { immediate: !0 }), Q($, () => {
      n.intent.from || (c.value = Ne, o.value = "");
    }), we(() => n.visible), Q(x, (_) => {
      h.value || (C.value = Wa(_));
    });
    const K = B(() => $.value === "message" ? "Workflows, automations and agents use this to send the message. It cannot change later." : "Templates use this to include it. It cannot change later.");
    function ee() {
      return S.value = "", C.value || (S.value = "Enter a reference."), !S.value;
    }
    async function le() {
      if (!(T.value || !x.value.trim() || !A.value || !ee())) {
        T.value = !0, g.value = "";
        try {
          const _ = c.value === Ne ? await te.create(Yt($.value, C.value, x.value.trim(), o.value.trim())) : await te.copy({
            kind: $.value,
            name: C.value,
            title: x.value.trim(),
            description: o.value.trim(),
            from: { kind: $.value, name: c.value }
          });
          y.patch(_.kind, _.name, Xa(_)), d("close"), r({ name: "resource", kind: _.kind, resource: _.name, section: "content" });
        } catch (_) {
          $e(_) === "mail_revision_conflict" ? S.value = `A ${he[$.value].toLowerCase()} with this reference already exists. Choose another.` : $e(_) === "invalid_mail_resource" ? S.value = Ka : g.value = se(_, "The resource could not be created.");
        } finally {
          T.value = !1;
        }
      }
    }
    const q = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } }, j = B(() => n.intent.from ? `Duplicate ${y.title(n.intent.from.kind, n.intent.from.name) ?? ""}`.trim() : `New ${he[$.value].toLowerCase()}`);
    return (_, O) => (l(), P(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !T.value,
      "close-on-escape": !T.value,
      class: "mail-dialog",
      pt: q,
      "aria-label": j.value,
      "onUpdate:visible": O[6] || (O[6] = (w) => {
        w || d("close");
      })
    }, {
      header: E(() => [
        t("span", Fo, [
          s(a(z), {
            icon: a(be)[$.value],
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        t("span", Jo, [
          t("span", Wo, f(j.value), 1),
          t("span", Ko, f(c.value === Ne ? "It starts empty and opens in the editor." : "It starts as a copy and is yours to change."), 1)
        ])
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: T.value,
          onClick: O[5] || (O[5] = (w) => d("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Create " + a(he)[$.value].toLowerCase(),
          type: "submit",
          form: L.hint,
          loading: T.value,
          disabled: !x.value.trim() || !A.value
        }, null, 8, ["label", "form", "loading", "disabled"])
      ]),
      default: E(() => [
        t("form", {
          id: L.hint,
          class: "mail-form",
          onSubmit: Te(le, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: T.value,
            inert: T.value || void 0
          }, [
            p.value ? V("", !0) : (l(), i("div", Zo, [
              O[7] || (O[7] = t("span", { class: "mail-field-label" }, "Kind", -1)),
              s(a(Ce), {
                modelValue: $.value,
                "onUpdate:modelValue": O[0] || (O[0] = (w) => $.value = w),
                options: a(k),
                "option-label": "label",
                "option-value": "value",
                "allow-empty": !1,
                "aria-label": "Kind"
              }, null, 8, ["modelValue", "options"])
            ])),
            p.value ? V("", !0) : (l(), i("div", Qo, [
              t("label", {
                class: "mail-field-label",
                for: L.source
              }, "Start from", 8, Xo),
              s(Ye, {
                "model-value": c.value,
                kind: $.value,
                label: "Start from",
                "input-id": L.source,
                extra: v,
                placeholder: "Choose a resource…",
                "onUpdate:modelValue": M
              }, null, 8, ["model-value", "kind", "input-id"])
            ])),
            t("div", er, [
              t("label", {
                class: "mail-field-label",
                for: L.title
              }, "Name", 8, ar),
              s(a(ue), {
                id: L.title,
                modelValue: x.value,
                "onUpdate:modelValue": O[1] || (O[1] = (w) => x.value = w),
                autofocus: "",
                required: ""
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", {
              class: re(["mail-field", { "mail-field-invalid": S.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: L.reference
              }, "Reference", 8, lr),
              s(a(ue), {
                id: L.reference,
                modelValue: C.value,
                "onUpdate:modelValue": O[2] || (O[2] = (w) => C.value = w),
                class: "mail-mono-input",
                invalid: !!S.value,
                "aria-describedby": L.reference + "-hint",
                onInput: O[3] || (O[3] = (w) => h.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: L.reference + "-hint",
                class: re(S.value ? "mail-field-error" : "mail-field-hint")
              }, f(S.value || K.value), 11, tr)
            ], 2),
            t("div", sr, [
              t("label", {
                class: "mail-field-label",
                for: L.description
              }, "Description", 8, ir),
              s(a(va), {
                id: L.description,
                modelValue: o.value,
                "onUpdate:modelValue": O[4] || (O[4] = (w) => o.value = w),
                rows: "2",
                "auto-resize": ""
              }, null, 8, ["id", "modelValue"])
            ])
          ], 8, Go),
          g.value ? (l(), i("p", nr, f(g.value), 1)) : V("", !0)
        ], 40, Yo)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), rr = { class: "mail-drawer-head" }, ur = { class: "mail-drawer-title" }, dr = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, cr = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, vr = {
  key: 2,
  class: "kx-notice warn mail-block",
  role: "alert"
}, mr = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, fr = {
  key: 0,
  class: "kx-notice error mail-failure"
}, br = { class: "mail-failure-body" }, yr = { key: 0 }, pr = { key: 1 }, hr = {
  key: 2,
  class: "mail-failure-done",
  role: "status"
}, gr = {
  key: 3,
  class: "mail-sub"
}, kr = {
  key: 4,
  class: "mail-field-error",
  role: "alert"
}, $r = {
  key: 5,
  class: "mail-failure-actions"
}, wr = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, _r = { class: "mail-facts mail-card" }, xr = { key: 2 }, Cr = {
  key: 0,
  class: "mail-sub"
}, Vr = {
  class: "mail-group",
  "aria-labelledby": "message-history"
}, Sr = { class: "mail-timeline" }, Tr = { class: "mail-muted" }, Rr = { class: "mail-facts" }, Ur = { class: "mail-mono-block" }, Lr = /* @__PURE__ */ ie({
  __name: "MessageDrawer",
  props: {
    messageId: {}
  },
  emits: ["close"],
  setup(e, { emit: u }) {
    const n = e, d = u, { library: y, go: r, capabilities: $, delivery: c } = ye();
    we(() => !!n.messageId);
    const x = b();
    Q(() => !!n.messageId, (w) => {
      w && He(() => x.value?.focus());
    }, { immediate: !0 });
    const C = B(() => {
      const w = o.value?.last_error;
      if (!w) return;
      const m = c.value?.driver && c.value.driver.id === o.value?.driver_id ? c.value.driver.label : "The delivery service";
      return ($.value?.administer_delivery ? Tl(w.code, m) : void 0) ?? { lead: "", next: w.message };
    }), o = ge(), h = b(!1), T = b(!1), g = b(!1), S = b(""), L = b(""), k = b(!1), p = b(), v = b(!1), A = _e();
    async function M() {
      const w = n.messageId, m = A();
      if (!w) {
        o.value = void 0;
        return;
      }
      h.value = !0;
      try {
        const I = await aa.get(w);
        if (!m()) return;
        o.value = I, S.value = "", T.value = g.value = !1;
      } catch (I) {
        if (!m()) return;
        o.value = void 0, T.value = na(I), g.value = We(I), S.value = T.value || g.value ? "" : se(I, "This message could not be loaded.");
      } finally {
        m() && (h.value = !1);
      }
    }
    Q(() => n.messageId, (w) => {
      p.value = void 0, L.value = "", v.value = !1, w !== o.value?.message_id && (o.value = void 0), M();
    }, { immediate: !0 }), Ae("mail.activity", () => {
      n.messageId && M();
    });
    async function K() {
      const w = o.value;
      if (!(!w || k.value)) {
        k.value = !0, L.value = "";
        try {
          p.value = await aa.resend(w.message_id);
        } catch (m) {
          L.value = se(m, "The message could not be sent again.");
        } finally {
          k.value = !1;
        }
      }
    }
    async function ee() {
      if (o.value)
        try {
          await navigator.clipboard.writeText(window.location.href), v.value = !0;
        } catch {
          v.value = !1;
        }
    }
    const le = B(() => {
      const w = o.value?.template;
      return w ? $.value?.edit_library ? y.title("message", w) : w : "";
    }), q = B(() => $.value?.edit_library && !!o.value?.template && y.exists("message", o.value.template) === !0), j = B(() => {
      const w = o.value;
      if (!w) return [];
      const m = [{ label: "Accepted for delivery", at: w.created_at }];
      return w.status === "queued" && w.next_attempt_at && m.push({ label: w.attempts ? `Attempt ${w.attempts} did not go through; trying again` : "Next delivery attempt", at: w.next_attempt_at }), w.sent_at ? m.push({ label: w.attempts > 1 ? `Sent after ${w.attempts} attempts` : "Sent", at: w.sent_at }) : w.status === "failed" && w.finished_at && m.push({ label: w.attempts > 1 ? `Failed after ${w.attempts} attempts` : "Failed", at: w.finished_at }), m;
    }), _ = B(() => (o.value?.attachments ?? []).map((w) => w.filename || "Attachment")), O = B(() => {
      const w = o.value;
      return w ? [
        { label: "Message ID", value: w.message_id },
        { label: "Delivery service", value: $.value?.administer_delivery ? w.driver_id : void 0 },
        { label: "Service message ID", value: w.provider_message_id },
        { label: "Error code", value: w.last_error?.code },
        { label: "Service response", value: w.last_error?.provider_detail }
      ].filter((m) => !!m.value) : [];
    });
    return (w, m) => (l(), P(a(Za), {
      visible: !!e.messageId,
      position: "right",
      modal: !0,
      dismissable: !k.value,
      "close-on-escape": !k.value,
      "show-close-icon": !1,
      class: "mail-drawer",
      pt: { root: { style: "width: min(560px, 92vw)" } },
      "aria-label": "Message details",
      "onUpdate:visible": m[6] || (m[6] = (I) => {
        I || d("close");
      })
    }, {
      default: E(() => [
        t("div", {
          ref_key: "drawer",
          ref: x,
          class: "mail-drawer-body",
          tabindex: "-1"
        }, [
          t("header", rr, [
            t("div", ur, [
              o.value ? (l(), P(a(Le), {
                key: 0,
                severity: a(Ga)[o.value.status],
                value: a(Ya)[o.value.status],
                class: "kx-tag-sm"
              }, null, 8, ["severity", "value"])) : V("", !0),
              t("h2", null, f(o.value?.subject ?? "Message"), 1)
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              disabled: !o.value,
              "aria-label": v.value ? "Link copied" : "Copy link",
              title: v.value ? "Link copied" : "Copy link",
              onClick: ee
            }, {
              icon: E(() => [
                s(a(z), {
                  icon: v.value ? "tabler:check" : "tabler:link",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "title"]),
            s(a(D), {
              text: "",
              severity: "secondary",
              "aria-label": "Close",
              title: "Close",
              disabled: k.value,
              onClick: m[0] || (m[0] = (I) => d("close"))
            }, {
              icon: E(() => [
                s(a(z), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ]),
          h.value && !o.value ? (l(), i("p", dr, [
            s(a(z), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            m[7] || (m[7] = Z("Loading message…", -1))
          ])) : T.value ? (l(), i("p", cr, [
            s(a(z), {
              icon: "tabler:mail-off",
              "aria-hidden": "true"
            }),
            m[8] || (m[8] = Z("This message is no longer in Activity.", -1))
          ])) : g.value ? (l(), i("p", vr, [
            s(a(z), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            m[9] || (m[9] = Z("Ask an administrator to grant you access to mail delivery.", -1))
          ])) : S.value ? (l(), i("div", mr, [
            t("span", null, f(S.value), 1),
            s(a(D), {
              label: "Retry",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: m[1] || (m[1] = (I) => M())
            })
          ])) : V("", !0),
          o.value ? (l(), i(W, { key: 4 }, [
            o.value.status === "failed" ? (l(), i("div", fr, [
              s(a(z), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              t("div", br, [
                m[11] || (m[11] = t("strong", null, "This message was not delivered.", -1)),
                C.value?.lead ? (l(), i("span", yr, f(C.value.lead), 1)) : V("", !0),
                C.value ? (l(), i("span", pr, f(C.value.next), 1)) : V("", !0),
                p.value ? (l(), i("p", hr, [
                  m[10] || (m[10] = Z(" Sent again as a new message. ", -1)),
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open the new message",
                    onClick: m[2] || (m[2] = (I) => a(r)({ name: "activity", message: p.value.message_id }))
                  })
                ])) : o.value.can_resend ? V("", !0) : (l(), i("p", gr, "It cannot be sent again because its content was not kept.")),
                L.value ? (l(), i("p", kr, f(L.value), 1)) : V("", !0),
                p.value ? V("", !0) : (l(), i("div", $r, [
                  a($)?.send && o.value.can_resend ? (l(), P(a(D), {
                    key: 0,
                    label: "Send again",
                    loading: k.value,
                    onClick: K
                  }, {
                    icon: E(() => [
                      s(a(z), {
                        icon: "tabler:send",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["loading"])) : V("", !0),
                  a($)?.administer_delivery ? (l(), P(a(D), {
                    key: 1,
                    label: "Open delivery settings",
                    severity: "secondary",
                    outlined: "",
                    onClick: m[3] || (m[3] = (I) => a(ca)(I.currentTarget, "/system/settings/mail"))
                  })) : V("", !0)
                ]))
              ])
            ])) : o.value.status === "queued" ? (l(), i("p", wr, [
              s(a(z), {
                icon: "tabler:clock",
                "aria-hidden": "true"
              }),
              m[12] || (m[12] = Z("Waiting to be delivered. ", -1))
            ])) : V("", !0),
            t("dl", _r, [
              m[18] || (m[18] = t("dt", null, "To", -1)),
              t("dd", null, f(o.value.to.join(", ")), 1),
              o.value.cc?.length ? (l(), i(W, { key: 0 }, [
                m[13] || (m[13] = t("dt", null, "Cc", -1)),
                t("dd", null, f(o.value.cc.join(", ")), 1)
              ], 64)) : V("", !0),
              o.value.bcc?.length ? (l(), i(W, { key: 1 }, [
                m[14] || (m[14] = t("dt", null, "Bcc", -1)),
                t("dd", null, f(o.value.bcc.join(", ")), 1)
              ], 64)) : V("", !0),
              o.value.reply_to ? (l(), i(W, { key: 2 }, [
                m[15] || (m[15] = t("dt", null, "Reply-to", -1)),
                t("dd", null, f(o.value.reply_to), 1)
              ], 64)) : V("", !0),
              m[19] || (m[19] = t("dt", null, "Template", -1)),
              t("dd", null, [
                le.value === void 0 ? (l(), P(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : q.value ? (l(), P(a(D), {
                  key: 1,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: le.value,
                  onClick: m[4] || (m[4] = (I) => a(r)({ name: "resource", kind: "message", resource: o.value.template, section: "content" }))
                }, null, 8, ["label"])) : (l(), i("span", xr, f(le.value || "Written directly"), 1))
              ]),
              m[20] || (m[20] = t("dt", null, "Sent by", -1)),
              t("dd", null, [
                Z(f(a(Ve)(o.value.sender_label, o.value.sender)), 1),
                o.value.origin ? (l(), i("span", Cr, f(a(ia)(o.value.origin)), 1)) : V("", !0)
              ]),
              _.value.length ? (l(), i(W, { key: 3 }, [
                m[16] || (m[16] = t("dt", null, "Attachments", -1)),
                t("dd", null, f(_.value.join(", ")), 1)
              ], 64)) : V("", !0),
              o.value.resend_of ? (l(), i(W, { key: 4 }, [
                m[17] || (m[17] = t("dt", null, "Sent again from", -1)),
                t("dd", null, [
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "The original message",
                    onClick: m[5] || (m[5] = (I) => a(r)({ name: "activity", message: o.value.resend_of }))
                  })
                ])
              ], 64)) : V("", !0)
            ]),
            t("section", Vr, [
              m[21] || (m[21] = t("h3", {
                id: "message-history",
                class: "mail-label"
              }, "History", -1)),
              t("ol", Sr, [
                (l(!0), i(W, null, fe(j.value, (I) => (l(), i("li", {
                  key: I.label
                }, [
                  t("span", null, f(I.label), 1),
                  t("span", Tr, f(a(Ke)(I.at)), 1)
                ]))), 128))
              ])
            ]),
            O.value.length ? (l(), P(Ha, {
              key: 2,
              label: "Technical details"
            }, {
              default: E(() => [
                t("dl", Rr, [
                  (l(!0), i(W, null, fe(O.value, (I) => (l(), i(W, {
                    key: I.label
                  }, [
                    t("dt", null, f(I.label), 1),
                    t("dd", Ur, f(I.value), 1)
                  ], 64))), 128))
                ])
              ]),
              _: 1
            })) : V("", !0)
          ], 64)) : V("", !0)
        ], 512)
      ]),
      _: 1
    }, 8, ["visible", "dismissable", "close-on-escape"]));
  }
}), Ar = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Ir = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "status"
}, jr = { class: "mail-health-text" }, Er = { class: "mail-toolbar" }, Nr = {
  key: 1,
  class: "mail-count",
  role: "status"
}, Mr = {
  key: 1,
  class: "mail-muted mail-search-window",
  role: "status"
}, zr = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Or = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Pr = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, Dr = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, qr = { class: "mail-sub" }, Br = {
  key: 0,
  class: "mail-sub"
}, Hr = { class: "mail-muted" }, Fr = {
  key: 2,
  class: "mail-more"
}, Jr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Wr = /* @__PURE__ */ ie({
  __name: "ActivityPage",
  props: {
    message: {},
    template: {}
  },
  setup(e) {
    const u = e, { library: n, go: d, capabilities: y } = ye(), r = b("all"), $ = b(u.template ?? null), c = b(30), x = b(""), C = b("");
    let o;
    Q(x, (N) => {
      clearTimeout(o), o = setTimeout(() => {
        C.value = N.trim();
      }, 250);
    }), Q(() => u.template, (N) => {
      N !== void 0 && ($.value = N);
    });
    const h = [
      { label: "All", value: "all" },
      { label: "Pending", value: "queued" },
      { label: "Sent", value: "sent" },
      { label: "Failed", value: "failed" }
    ], T = [{ label: "Last 24 hours", value: 1 }, { label: "Last 7 days", value: 7 }, { label: "Last 30 days", value: 30 }], g = ge([]), S = b(), L = b(!0), k = b(!1), p = b(!1), v = b(!1), A = b(""), M = b(""), K = b(""), ee = _e();
    function le(N) {
      return {
        status: r.value === "all" ? void 0 : r.value,
        message: $.value || void 0,
        since: Date.now() - c.value * 24 * 60 * 60 * 1e3,
        q: C.value || void 0,
        cursor: N
      };
    }
    async function q(N = !1) {
      const X = ee();
      L.value = !0;
      try {
        const F = await aa.list(le());
        if (!X()) return;
        g.value = F.items, S.value = F.next_cursor, _.value = F.total, O.value = !!F.total_is_lower_bound, w.value = F.failed_today ?? 0, A.value = M.value = K.value = "", v.value = !1, k.value = !0;
      } catch (F) {
        if (!X()) return;
        v.value = We(F);
        const de = v.value ? "" : se(F, "Activity could not be loaded.");
        N && k.value && !v.value ? K.value = de : A.value = de;
      } finally {
        X() && (L.value = !1);
      }
    }
    async function j() {
      if (L.value || !S.value || p.value) return;
      const N = ee();
      p.value = !0, M.value = "";
      try {
        const X = await aa.list(le(S.value));
        if (!N()) return;
        const F = new Set(g.value.map((de) => de.message_id));
        g.value = [...g.value, ...X.items.filter((de) => !F.has(de.message_id))], S.value = X.next_cursor;
      } catch (X) {
        N() && (M.value = se(X, "More activity could not be loaded."));
      } finally {
        p.value = !1;
      }
    }
    const _ = b(), O = b(!1), w = b(0);
    Q([r, $, c, C], () => {
      q();
    }), Je(() => q(k.value)), Ae("mail.activity", () => {
      q(k.value);
    });
    const m = B(() => {
      const N = _.value ?? g.value.length;
      return O.value ? `${N.toLocaleString()}+ messages` : pe(N, "message");
    }), I = B(() => O.value && !!C.value), ae = B(() => w.value ? `${pe(w.value, "message")} failed today.` : "");
    function G(N) {
      return N ? y.value?.edit_library ? n.title("message", N) : N : "—";
    }
    function R(N) {
      d({ name: "activity", message: N.message_id });
    }
    function U() {
      d({ name: "activity", template: $.value || void 0 });
    }
    return (N, X) => (l(), i(W, null, [
      s(sa, {
        title: "Activity",
        description: "Every email sent from this workspace in the last 30 days."
      }),
      v.value ? (l(), i("p", Ar, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        X[8] || (X[8] = Z("Ask an administrator to grant you access to mail delivery. ", -1))
      ])) : (l(), i(W, { key: 1 }, [
        ae.value ? (l(), i("p", Ir, [
          s(a(z), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          t("span", jr, [
            t("strong", null, f(ae.value), 1),
            Z(" " + f(r.value === "failed" ? "" : "Open one to see why, then send it again."), 1)
          ]),
          r.value !== "failed" ? (l(), P(a(D), {
            key: 0,
            label: "Show failed",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: X[0] || (X[0] = (F) => r.value = "failed")
          })) : V("", !0)
        ])) : V("", !0),
        t("div", Er, [
          s(a(Ce), {
            modelValue: r.value,
            "onUpdate:modelValue": X[1] || (X[1] = (F) => r.value = F),
            options: h,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Status"
          }, null, 8, ["modelValue"]),
          a(y)?.edit_library ? (l(), P(Ye, {
            key: 0,
            modelValue: $.value,
            "onUpdate:modelValue": X[2] || (X[2] = (F) => $.value = F),
            kind: "message",
            label: "Message",
            class: "mail-filter",
            placeholder: "All messages",
            "show-clear": ""
          }, null, 8, ["modelValue"])) : V("", !0),
          s(a(wa), {
            modelValue: c.value,
            "onUpdate:modelValue": X[3] || (X[3] = (F) => c.value = F),
            options: T,
            "option-label": "label",
            "option-value": "value",
            "append-to": "self",
            "aria-label": "Period",
            class: "mail-filter"
          }, null, 8, ["modelValue"]),
          s(a(ka), { class: "mail-search" }, {
            default: E(() => [
              s(a($a), null, {
                default: E(() => [
                  s(a(z), {
                    icon: "tabler:search",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }),
              s(a(ue), {
                modelValue: x.value,
                "onUpdate:modelValue": X[4] || (X[4] = (F) => x.value = F),
                fluid: "",
                type: "search",
                maxlength: "256",
                "aria-label": "Search subject or recipient",
                placeholder: "Search subject or recipient…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          k.value ? (l(), i("span", Nr, f(m.value), 1)) : V("", !0)
        ]),
        I.value ? (l(), i("p", Mr, " Search looks through the newest 10,000 messages that match the other filters. Narrow the period or the message to search further back. ")) : V("", !0),
        A.value ? (l(), i("div", zr, [
          t("span", null, f(A.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: X[5] || (X[5] = (F) => q())
          })
        ])) : V("", !0),
        K.value ? (l(), i("div", Or, [
          t("span", null, f(K.value) + " The list shows what was loaded before.", 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: X[6] || (X[6] = (F) => q(!0))
          })
        ])) : L.value && !k.value ? (l(), i("p", Pr, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          X[9] || (X[9] = Z("Loading activity…", -1))
        ])) : k.value ? (l(), i(W, { key: 5 }, [
          g.value.length ? (l(), P(a(ga), {
            key: 1,
            value: g.value,
            "data-key": "message_id",
            class: "mail-table",
            "row-hover": "",
            pt: { table: { "aria-label": "Sent messages" } },
            onRowClick: X[7] || (X[7] = (F) => R(F.data))
          }, {
            default: E(() => [
              s(a(ve), {
                header: "Status",
                "header-class": "mail-col-status",
                "body-class": "mail-col-status"
              }, {
                body: E(({ data: F }) => [
                  s(a(Le), {
                    severity: a(Ga)[F.status],
                    value: a(Ya)[F.status],
                    class: "kx-tag-sm"
                  }, null, 8, ["severity", "value"])
                ]),
                _: 1
              }),
              s(a(ve), { header: "Message" }, {
                body: E(({ data: F }) => [
                  s(a(D), {
                    link: "",
                    class: "mail-name",
                    label: F.subject,
                    onClick: Te((de) => R(F), ["stop"])
                  }, null, 8, ["label", "onClick"]),
                  t("span", qr, f(a(Rl)(F.to)), 1)
                ]),
                _: 1
              }),
              s(a(ve), { header: "Template" }, {
                body: E(({ data: F }) => [
                  G(F.template) === void 0 ? (l(), P(a(ze), {
                    key: 0,
                    width: "8rem",
                    height: "1rem"
                  })) : (l(), i(W, { key: 1 }, [
                    Z(f(G(F.template)), 1)
                  ], 64))
                ]),
                _: 1
              }),
              s(a(ve), { header: "Sent by" }, {
                body: E(({ data: F }) => [
                  t("span", null, f(a(Ve)(F.sender_label, F.sender)), 1),
                  F.origin ? (l(), i("span", Br, f(a(ia)(F.origin)), 1)) : V("", !0)
                ]),
                _: 1
              }),
              s(a(ve), {
                header: "When",
                "header-class": "mail-col-when",
                "body-class": "mail-col-when"
              }, {
                body: E(({ data: F }) => [
                  t("span", Hr, f(a(Ul)(F.created_at)), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["value"])) : (l(), i("p", Dr, f(C.value ? "Nothing matches. Try another subject or recipient." : "No email was sent in this period."), 1)),
          S.value ? (l(), i("div", Fr, [
            M.value ? (l(), i("span", Jr, f(M.value), 1)) : V("", !0),
            s(a(D), {
              label: M.value ? "Retry" : "Show more",
              severity: "secondary",
              outlined: "",
              loading: p.value,
              disabled: L.value,
              onClick: j
            }, null, 8, ["label", "loading", "disabled"])
          ])) : V("", !0)
        ], 64)) : V("", !0)
      ], 64)),
      s(Lr, {
        "message-id": e.message,
        onClose: U
      }, null, 8, ["message-id"])
    ], 64));
  }
}), Kr = { class: "kx-shell kx-settings-shell mail-admin" }, Yr = { class: "kx-main" }, Gr = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Zr = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Qr = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Xr = /* @__PURE__ */ ie({
  __name: "MailAdmin",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(e, { emit: u }) {
    const n = e, d = u, y = ge(Ma(n.route ?? "")), r = B(() => y.value), $ = b(!1);
    Q($, (R) => d("dirty-change", R), { flush: "sync" });
    let c = !1;
    async function x() {
      if (!$.value) return !0;
      if (c) return !1;
      c = !0;
      try {
        return await Be.confirm({
          header: "Discard unsaved changes?",
          message: "Your changes to this resource are not saved yet.",
          acceptLabel: "Discard changes",
          rejectLabel: "Keep editing",
          acceptClass: "p-button-danger"
        });
      } finally {
        c = !1;
      }
    }
    function C(R, U) {
      return R.name === "resource" && U.name === "resource" && R.kind === U.kind && R.resource === U.resource;
    }
    async function o(R) {
      const U = je(R);
      !C(r.value, R) && !await x() || (C(r.value, R) || ($.value = !1), y.value = R, n.route !== void 0 && U !== n.route && d("navigate", U));
    }
    Q(() => n.route, async (R, U) => {
      if (R === void 0) return;
      const N = Ma(R);
      if (je(N) !== je(y.value)) {
        if (!C(y.value, N) && $.value) {
          if (!await x()) {
            U !== void 0 && n.route === R && d("navigate", je(y.value));
            return;
          }
          $.value = !1;
        }
        n.route === R && (y.value = N);
      }
    });
    const h = Gl(), { lookupError: T } = h, g = b(), S = b(), L = b(""), k = _e();
    async function p() {
      const R = k();
      L.value = "";
      try {
        const U = await Ll.capabilities();
        if (!R()) return;
        if (g.value = U, !U.administer_delivery) {
          S.value = void 0;
          return;
        }
        const N = await Al.status();
        R() && (S.value = N);
      } catch (U) {
        R() && (L.value = se(U, "Mail access and delivery settings could not be loaded."));
      }
    }
    Je(async () => {
      h.refresh(), await p();
    });
    const v = b(!1), A = b(!1), M = b({});
    function K(R) {
      M.value = R, v.value = !0;
    }
    _l(Qa, {
      library: h,
      capabilities: g,
      delivery: S,
      go: (R) => {
        o(R);
      },
      create: K,
      upload: () => {
        A.value = !0;
      },
      setDirty: (R) => {
        $.value = R;
      },
      setTitle: (R) => {
        w.value = R;
      }
    });
    const ee = {
      content: (R) => R === "message" ? "Message" : R === "base" ? "Layout" : "Content",
      variables: (R) => R === "message" ? "Variables" : "Inputs",
      "used-by": () => "Used by",
      history: () => "History"
    }, le = {
      content: (R) => be[R],
      variables: () => "tabler:variable",
      "used-by": () => "tabler:link",
      history: () => "tabler:history"
    }, q = B(() => g.value?.edit_library === !0), j = B(() => g.value?.administer_delivery === !0);
    Q([r, q, j], ([R, U, N]) => {
      !U && N && R.name !== "activity" && o({ name: "activity" });
    });
    const _ = B(() => [
      ...q.value ? [{ heading: "Library", items: [
        { value: "messages", label: "Messages", icon: be.message },
        { value: "bases", label: "Base templates", icon: be.base },
        { value: "parts", label: "Parts", icon: be.part },
        { value: "assets", label: "Images", icon: be.asset }
      ] }] : [],
      ...j.value ? [{ heading: "Delivery", items: [{ value: "activity", label: "Activity", icon: "tabler:activity" }] }] : []
    ]), O = { value: "all", label: "All resources", icon: "tabler:table" }, w = b("");
    Q(() => je(r.value), () => {
      w.value = "";
    });
    const m = B(() => {
      const R = r.value;
      if (!(!q.value || R.name !== "resource"))
        return {
          leading: { value: "all", label: "All " + pa[R.kind].toLowerCase(), icon: "tabler:table" },
          groups: [{ heading: w.value || " ", items: al(R.kind).map((U) => ({
            value: U,
            label: ee[U](R.kind),
            icon: le[U](R.kind)
          })) }]
        };
    }), I = B(() => {
      const R = r.value;
      return R.name === "resource" ? R.section : R.name === "activity" ? "activity" : R.section;
    });
    function ae(R) {
      const U = r.value;
      if (U.name === "resource") {
        o(R === "all" ? { name: "library", section: fa(U.kind) } : { ...U, section: R });
        return;
      }
      o(R === "activity" ? { name: "activity" } : { name: "library", section: R });
    }
    const G = b();
    return Q(() => je(r.value), () => {
      G.value?.scrollTo({ top: 0 });
    }), (R, U) => (l(), i("main", Kr, [
      s(Yl, {
        label: "Mail sections",
        title: "Mail",
        value: I.value,
        groups: m.value ? m.value.groups : _.value,
        "leading-item": m.value?.leading ?? (q.value ? O : void 0),
        "onUpdate:value": ae
      }, null, 8, ["value", "groups", "leading-item"]),
      t("div", Yr, [
        t("div", {
          ref_key: "main",
          ref: G,
          class: re(["kx-main-scroll mail-main", { "mail-main-wide": r.value.name === "resource" && r.value.section === "content" }])
        }, [
          L.value ? (l(), i("p", Gr, f(L.value), 1)) : V("", !0),
          a(T) ? (l(), i("p", Zr, f(a(T)), 1)) : V("", !0),
          r.value.name === "activity" ? (l(), i(W, { key: 2 }, [
            j.value ? (l(), P(Wr, {
              key: 0,
              message: r.value.message,
              template: r.value.template
            }, null, 8, ["message", "template"])) : g.value ? (l(), i("p", Qr, "Ask an administrator to grant you access to mail delivery.")) : V("", !0)
          ], 64)) : q.value ? (l(), i(W, { key: 3 }, [
            r.value.name === "resource" ? (l(), P(An, {
              key: r.value.kind + "/" + r.value.resource,
              kind: r.value.kind,
              name: r.value.resource,
              section: r.value.section
            }, null, 8, ["kind", "name", "section"])) : r.value.section === "assets" ? (l(), P(Ho, {
              key: 1,
              asset: r.value.asset
            }, null, 8, ["asset"])) : (l(), P(Ft, {
              key: 2,
              section: r.value.section
            }, null, 8, ["section"]))
          ], 64)) : V("", !0)
        ], 2)
      ]),
      q.value ? (l(), i(W, { key: 0 }, [
        s(or, {
          visible: v.value,
          intent: M.value,
          onClose: U[0] || (U[0] = (N) => v.value = !1)
        }, null, 8, ["visible", "intent"]),
        s(il, {
          visible: A.value,
          onClose: U[1] || (U[1] = (N) => A.value = !1)
        }, null, 8, ["visible"])
      ], 64)) : V("", !0)
    ]));
  }
}), eu = /* @__PURE__ */ ie({
  __name: "MailAdminRoot",
  setup(e) {
    const u = fl(), n = bl();
    return (d, y) => (l(), P(Xr, {
      route: a(u).route,
      onNavigate: y[0] || (y[0] = (r) => a(n)("navigate", { route: r })),
      onDirtyChange: y[1] || (y[1] = (r) => a(n)("dirty-change", { dirty: r }))
    }, null, 8, ["route"]));
  }
}), xu = { rootComponent: eu, plugins: [yl] };
export {
  xu as config
};
