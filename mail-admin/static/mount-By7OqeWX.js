import { u as Je, a as kl, b as $l, P as wl } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ne, useId as fe, openBlock as l, createElementBlock as i, unref as a, normalizeClass as de, createElementVNode as t, createTextVNode as X, toDisplayString as b, createCommentVNode as C, renderSlot as qe, computed as B, ref as f, watch as ee, createBlock as P, resolveDynamicComponent as _l, normalizeProps as xl, guardReactiveProps as Cl, createSlots as ga, withCtx as E, Fragment as G, renderList as be, inject as Vl, reactive as Ha, createVNode as s, nextTick as He, onBeforeUnmount as ta, onUnmounted as sa, shallowRef as ke, withModifiers as Ce, useModel as Fa, mergeModels as va, defineAsyncComponent as ma, withDirectives as Sl, vShow as Tl, provide as Rl } from "vue";
import { loadByTagName as Ul, host as Be, api as Ll, on as Al } from "@wippy-fe/proxy";
import { Icon as N } from "@iconify/vue";
import { u as Le, l as se, d as ie, k as ge, b as ia, A as Il, e as $e, p as he, w as Ja, a as Te, _ as na, c as oa, f as ye, s as Wa, i as We, g as _e, h as Ka, j as ka, m as Ke, n as Ya, o as ra, q as jl, r as ua, t as Ga, v as fa, x as Za, y as Qa, z as Xa, B as El, C as el, D as al, E as la, F as Nl, G as Ml, H as zl, I as Ol } from "./systemTabs-B-2gIfxt.js";
import ze from "primevue/skeleton";
import D from "primevue/button";
import me from "primevue/column";
import $a from "primevue/datatable";
import wa from "primevue/iconfield";
import _a from "primevue/inputicon";
import ve from "primevue/inputtext";
import Ve from "primevue/selectbutton";
import Se from "primevue/dialog";
import Pl from "primevue/progressbar";
import Ue from "primevue/tag";
import xa from "primevue/select";
import Dl from "primevue/menu";
import ql from "primevue/checkbox";
import Bl from "primevue/inputnumber";
import ba from "primevue/textarea";
import ll from "primevue/drawer";
import Hl from "primevue/fileupload";
const Fl = ["aria-labelledby"], Jl = { class: "kx-railhead" }, Wl = ["id"], Kl = { key: 0 }, Yl = { class: "kx-railhead-acts" }, Gl = { class: "kx-rail-body" }, Zl = /* @__PURE__ */ ne({
  __name: "ListRail",
  props: {
    title: {},
    count: {},
    settings: { type: Boolean }
  },
  setup(e) {
    const r = fe();
    return (n, u) => (l(), i("aside", {
      class: de(["kx-rail", { "kx-settings-list-rail": e.settings }]),
      "aria-labelledby": a(r)
    }, [
      t("div", Jl, [
        t("span", {
          id: a(r),
          class: "kx-railhead-title"
        }, [
          X(b(e.title), 1),
          e.count !== void 0 ? (l(), i("b", Kl, b(e.count), 1)) : C("", !0)
        ], 8, Wl),
        t("div", Yl, [
          qe(n.$slots, "actions")
        ])
      ]),
      qe(n.$slots, "toolbar"),
      t("div", Gl, [
        qe(n.$slots, "default")
      ])
    ], 10, Fl));
  }
}), Ql = ["aria-label"], Xl = {
  key: 0,
  class: "kx-settings-rail-group"
}, et = ["aria-current", "onClick"], at = { class: "kx-settings-rail-label" }, lt = /* @__PURE__ */ ne({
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
    const r = e, n = B(() => r.leadingItem ? [{ items: [r.leadingItem] }, ...r.groups] : r.groups), u = f(), h = B(() => n.value.some((w) => w.items.some((c) => c.value === r.value)));
    ee([u, h, () => r.value], () => {
      u.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { flush: "post" });
    function d(w) {
      const c = [...w.currentTarget.querySelectorAll(".kx-settings-rail-item")], y = c.indexOf(w.target);
      if (y < 0) return;
      let k;
      switch (w.key) {
        case "ArrowDown":
        case "ArrowRight":
          k = (y + 1) % c.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          k = (y + c.length - 1) % c.length;
          break;
        case "Home":
          k = 0;
          break;
        case "End":
          k = c.length - 1;
          break;
        default:
          return;
      }
      w.preventDefault(), c[k]?.focus();
    }
    return (w, c) => (l(), P(_l(e.title ? Zl : "div"), xl(Cl(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), ga({
      default: E(() => [
        t("nav", {
          ref_key: "rail",
          ref: u,
          class: de(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: d
        }, [
          (l(!0), i(G, null, be(n.value, (y, k) => (l(), i("div", {
            key: y.items[0]?.value ?? k,
            class: de(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && k === 0 }])
          }, [
            y.heading ? (l(), i("div", Xl, b(y.heading), 1)) : C("", !0),
            (l(!0), i(G, null, be(y.items, (v) => (l(), i("button", {
              key: v.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": v.value === e.value ? "true" : void 0,
              onClick: (o) => w.$emit("update:value", v.value)
            }, [
              v.icon ? (l(), P(a(N), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: v.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : C("", !0),
              t("span", at, b(v.label), 1)
            ], 8, et))), 128))
          ], 2))), 128))
        ], 42, Ql)
      ]),
      _: 2
    }, [
      e.title && w.$slots.actions ? {
        name: "actions",
        fn: E(() => [
          qe(w.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), tl = Symbol("mail-admin");
function pe() {
  const e = Vl(tl);
  if (!e) throw new Error("Mail administration context is missing");
  return e;
}
function sl(e) {
  return e?.share_library === !0;
}
function il(e) {
  const { kind: r, name: n, title: u, description: h, state: d, revision: w, origin: c, origin_label: y, base: k, author: v, author_label: o, updated_at: $, used_by: g } = e, S = g && {
    messages: g.messages?.length,
    recent_sources: g.recent_senders?.length
  };
  return { kind: r, name: n, title: u, description: h, state: d, revision: w, origin: c, origin_label: y, base: k, author: v, author_label: o, updated_at: $, used_by: S };
}
const Me = 100, ya = 50;
function tt() {
  const e = Ha(/* @__PURE__ */ new Map()), r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), h = f(""), d = f(0);
  let w = !1;
  const c = (p, x) => `${p}/${x}`;
  function y(p) {
    for (const x of p) e.set(c(x.kind, x.name), x);
  }
  async function k(p, x) {
    const A = d.value;
    for (let q = 0; q < x.length; q += Me) {
      const ae = x.slice(q, q + Me);
      try {
        const te = await se.page({ kind: p, names: ae, limit: Me });
        if (A !== d.value) return;
        const H = new Map(te.items.map((L) => [L.name, L]));
        for (const L of ae) {
          const V = c(p, L);
          e.has(V) || e.set(V, H.get(L) ?? null);
        }
      } catch (te) {
        if (A !== d.value) return;
        for (const H of ae) u.set(c(p, H), A);
        h.value = ie(te, "Library references could not be loaded.");
      } finally {
        if (A === d.value) for (const te of ae) n.delete(c(p, te));
      }
    }
  }
  function v() {
    w = !1;
    const p = [...r.entries()];
    r.clear();
    for (const [x, A] of p) k(x, [...A]);
  }
  function o(p, x) {
    const A = c(p, x);
    if (u.get(A) === d.value || e.has(A) || n.has(A)) return;
    n.add(A);
    const q = r.get(p) ?? /* @__PURE__ */ new Set();
    q.add(x), r.set(p, q), w || (w = !0, queueMicrotask(v));
  }
  function $(p, x) {
    const A = e.get(c(p, x));
    return A === void 0 && o(p, x), A ?? void 0;
  }
  function g(p, x) {
    const A = e.get(c(p, x));
    if (A === void 0) {
      o(p, x);
      return;
    }
    return A !== null;
  }
  function S(p, x) {
    const A = e.get(c(p, x));
    if (A === void 0) {
      o(p, x);
      return;
    }
    return A?.title ?? x;
  }
  async function U(p, x, A) {
    const q = d.value, ae = await se.page({ kind: p, q: x || void 0, names: A, limit: ya });
    return q === d.value && y(ae.items), ae;
  }
  function T(p, x, A) {
    e.set(c(p, x), A ?? null);
  }
  function _() {
    d.value++, r.clear(), n.clear(), u.clear(), e.clear(), h.value = "";
  }
  return Le("mail.library", _), { find: $, exists: g, title: S, search: U, remember: y, patch: T, refresh: _, lookupError: h };
}
const st = ["role"], it = { class: "kx-empty-title" }, nt = {
  key: 0,
  class: "kx-empty-sub"
}, Ca = /* @__PURE__ */ ne({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(e) {
    return (r, n) => (l(), i("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      t("div", {
        class: de(["kx-empty-ico", e.tone])
      }, [
        s(a(N), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      t("div", it, b(e.title), 1),
      e.hint || r.$slots.hint ? (l(), i("p", nt, [
        qe(r.$slots, "hint", {}, () => [
          X(b(e.hint), 1)
        ])
      ])) : C("", !0),
      e.cta ? (l(), P(a(D), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (u) => r.$emit("cta"))
      }, ga({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: E(({ class: u }) => [
            s(a(N), {
              icon: e.ctaIcon,
              class: de(u),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : C("", !0)
    ], 8, st));
  }
}), Va = {
  message: "messages",
  base: "bases",
  part: "parts"
}, nl = Object.fromEntries(Object.entries(Va).map(([e, r]) => [r, e])), ot = ["content", "variables", "used-by", "history"];
function pa(e) {
  return Va[e];
}
function rt(e) {
  return nl[e];
}
function ol(e) {
  return e === "base" ? ["content", "used-by", "history"] : e === "part" ? ["content", "variables", "history"] : ot;
}
function je(e) {
  return e.name === "activity" ? e.message ? `activity/${encodeURIComponent(e.message)}` : e.template ? `activity/template/${encodeURIComponent(e.template)}` : "activity" : e.name === "library" ? e.section === "assets" && e.asset ? `assets/${encodeURIComponent(e.asset)}` : e.section === "all" ? "" : e.section : `${Va[e.kind]}/${encodeURIComponent(e.resource)}/${e.section}`;
}
function Oa(e) {
  const r = (e ?? "").replace(/^\/+|\/+$/g, "").split("/").filter(Boolean), [n, u, h] = r;
  if (!n) return { name: "library", section: "all" };
  try {
    if (n === "activity")
      return u === "template" && h ? { name: "activity", template: decodeURIComponent(h) } : u ? { name: "activity", message: decodeURIComponent(u) } : { name: "activity" };
    if (n === "assets") return u ? { name: "library", section: "assets", asset: decodeURIComponent(u) } : { name: "library", section: "assets" };
    const d = nl[n];
    if (!d) return { name: "library", section: "all" };
    if (!u) return { name: "library", section: n };
    const c = ol(d).find((y) => y === h) ?? "content";
    return { name: "resource", kind: d, resource: decodeURIComponent(u), section: c };
  } catch {
    return { name: "library", section: "all" };
  }
}
function ut() {
  let e = document.activeElement;
  for (; e?.shadowRoot?.activeElement; ) e = e.shadowRoot.activeElement;
  return e instanceof HTMLElement ? e : null;
}
function we(e) {
  let r = null;
  ee(e, (n) => {
    if (n) {
      r = ut();
      return;
    }
    const u = r;
    r = null, He(() => {
      u?.isConnected && u.focus();
    });
  });
}
const dt = ["config"], ct = { class: "kx-modal-head-icon" }, vt = {
  class: "kx-err mail-error",
  role: "alert"
}, Pa = "kickside-share", mt = /* @__PURE__ */ ne({
  __name: "LibrarySharing",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "changed"],
  setup(e, { emit: r }) {
    const n = e, u = r;
    we(() => n.visible);
    const h = f(!!customElements.get(Pa)), d = f(!1), w = f(""), c = JSON.stringify({
      resource_id: "mail-library",
      title: "Mail library",
      access_url: "/api/v1/mail/library-sharing",
      share_url: "/api/v1/mail/library-sharing"
    });
    async function y() {
      if (!(h.value || d.value)) {
        d.value = !0, w.value = "";
        try {
          await Ul(Pa, { timeoutMs: 8e3 }), h.value = !0;
        } catch (v) {
          w.value = v instanceof Error ? v.message : String(v);
        } finally {
          d.value = !1;
        }
      }
    }
    ee(() => n.visible, (v) => {
      if (!v) {
        w.value = "";
        return;
      }
      y();
    }, { immediate: !0 });
    const k = {
      header: { class: "mail-dialog-header" },
      content: { class: "mail-dialog-content" },
      footer: { class: "mail-dialog-footer" }
    };
    return (v, o) => e.visible && h.value ? (l(), i("kickside-share", {
      key: 0,
      config: a(c),
      onClose: o[0] || (o[0] = ($) => u("close")),
      onChanged: o[1] || (o[1] = ($) => u("changed"))
    }, null, 40, dt)) : e.visible && w.value ? (l(), P(a(Se), {
      key: 1,
      visible: !0,
      modal: "",
      draggable: !1,
      class: "mail-dialog",
      pt: k,
      "aria-label": "Share mail library",
      "onUpdate:visible": o[4] || (o[4] = ($) => {
        $ || u("close");
      })
    }, {
      header: E(() => [
        t("span", ct, [
          s(a(N), {
            icon: "tabler:user-share",
            "aria-hidden": "true"
          })
        ]),
        o[5] || (o[5] = t("span", { class: "kx-modal-head-text" }, [
          t("span", { class: "kx-modal-head-title" }, "Share mail library"),
          t("span", { class: "kx-modal-head-sub" }, "Sharing is unavailable right now.")
        ], -1))
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Close",
          onClick: o[3] || (o[3] = ($) => u("close"))
        })
      ]),
      default: E(() => [
        t("div", vt, [
          t("span", null, "Sharing could not be loaded. " + b(w.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            loading: d.value,
            onClick: o[2] || (o[2] = ($) => y())
          }, null, 8, ["loading"])
        ])
      ]),
      _: 1
    })) : C("", !0);
  }
}), ft = "default-src 'none'; img-src data:; style-src 'unsafe-inline'", bt = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${ft}"><base target="_blank">`;
function Sa(e, r) {
  let n = e;
  for (const [u, h] of Object.entries(r ?? {}))
    n = n.split("cid:" + u).join(h);
  return bt + n;
}
const yt = {
  class: "mail-problem",
  role: "alert"
}, pt = { class: "mail-problem-lead" }, ht = {
  key: 0,
  class: "mail-problem-detail"
}, gt = {
  key: 1,
  class: "mail-problem-involved"
}, kt = {
  key: 0,
  class: "mail-problem-self"
}, ha = /* @__PURE__ */ ne({
  __name: "ProblemNote",
  props: {
    problem: {},
    draft: {}
  },
  setup(e) {
    const r = e, { library: n, go: u } = pe(), h = { html: "HTML", text: "plain text", subject: "subject", variables: "variables", samples: "sample values" }, d = (v) => n.title(v.kind, v.name), w = (v) => !!v && !!r.draft && v.kind === r.draft.kind && v.name === r.draft.name, c = B(() => {
      const { resource: v, face: o, previewOf: $ } = r.problem, g = o ? h[o] : "";
      if (v && r.draft && r.draft.kind !== "message" && v.kind === "message" && v.name === $)
        return `${d(v) ?? "The message"} does not render with your changes.`;
      if (r.problem.tooLarge) {
        const S = !v || w(v) ? r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it" : d(v) ?? "a resource it uses";
        return `The ${g || "content"} of ${S} is larger than Mail can send. Keep each rendered face under ${ia(r.problem.tooLarge)}.`;
      }
      if (!v || w(v)) {
        const S = r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it";
        return g ? `The ${g} of ${S} does not render.` : `${S[0].toUpperCase()}${S.slice(1)} does not render.`;
      }
      return `${d(v) ?? "A resource it uses"} does not render${g ? ` (${g})` : ""}.`;
    }), y = B(() => r.problem.candidates ?? []);
    function k(v) {
      v.kind === "asset" ? u({ name: "library", section: "assets", asset: v.name }) : u({ name: "resource", kind: v.kind, resource: v.name, section: "content" });
    }
    return (v, o) => (l(), i("div", yt, [
      t("p", pt, [
        s(a(N), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, b(c.value), 1)
      ]),
      e.problem.tooLarge ? C("", !0) : (l(), i("code", ht, b(e.problem.engine ?? e.problem.message), 1)),
      y.value.length ? (l(), i("p", gt, [
        o[0] || (o[0] = t("span", { class: "mail-muted" }, "The render used these; one of them holds the problem:", -1)),
        (l(!0), i(G, null, be(y.value, ($) => (l(), i(G, {
          key: $.kind + $.name
        }, [
          w($) ? (l(), i("span", kt, "This " + b(a(ge)[$.kind].toLowerCase()), 1)) : d($) === void 0 ? (l(), P(a(ze), {
            key: 1,
            width: "6rem",
            height: "1rem"
          })) : (l(), P(a(D), {
            key: 2,
            link: "",
            size: "small",
            label: d($),
            class: "mail-inline-link",
            onClick: (g) => k($)
          }, null, 8, ["label", "onClick"]))
        ], 64))), 128))
      ])) : C("", !0)
    ]));
  }
}), Da = ["html", "text", "subject", "variables", "samples"];
function Pe(e) {
  return !!e && typeof e == "object" && typeof e.kind == "string" && typeof e.name == "string";
}
function Fe(e) {
  if (!(e instanceof Il)) return;
  const r = e.details ?? {}, n = $e(e);
  if (n === "mail_resource_in_use") {
    const k = Array.isArray(r.messages) ? r.messages.filter((o) => typeof o == "string") : [], v = r.dependent;
    return {
      message: e.message,
      dependents: k,
      references: Array.isArray(r.resources) ? r.resources.filter(Pe) : void 0,
      face: Da.find((o) => o === v?.face),
      resource: Pe(v?.resource) ? v.resource : void 0
    };
  }
  const u = Da.find((k) => k === r.face) ?? (n === "invalid_template_vars" ? "samples" : void 0);
  if (!u) return;
  const h = Array.isArray(r.dependent_messages) ? r.dependent_messages.filter((k) => typeof k == "string") : [], d = Array.isArray(r.errors) ? r.errors.flatMap((k) => {
    const v = k;
    return Pe(v.resource) && typeof v.message == "string" ? [{ name: v.resource.name, message: v.message }] : [];
  }) : [], w = Array.isArray(r.candidate_resources) ? r.candidate_resources.filter(Pe) : [], c = typeof r.engine_message == "string" ? r.engine_message : void 0, y = (n === "html_too_large" || n === "text_too_large") && typeof r.maximum == "number" ? r.maximum : void 0;
  return {
    message: e.message,
    engine: c,
    tooLarge: y,
    face: u,
    resource: Pe(r.resource) ? r.resource : void 0,
    dependents: h.length ? h : void 0,
    reasons: d.length ? d : void 0,
    candidates: w.length ? w : void 0
  };
}
const $t = {
  html: "HTML",
  text: "Plain text",
  subject: "Subject",
  variables: "Variables",
  samples: "Sample values"
}, wt = { class: "kx-modal-head-icon" }, _t = {
  key: 0,
  class: "mail-gallery-progress",
  role: "status"
}, xt = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Ct = {
  key: 2,
  class: "mail-muted"
}, Vt = ["data-name"], St = { class: "mail-gallery-title" }, Tt = { class: "mail-sub" }, Rt = {
  key: 0,
  class: "mail-gallery-warning",
  role: "status"
}, Ut = { class: "mail-gallery-frame" }, Lt = {
  key: 0,
  class: "mail-muted mail-gallery-wait"
}, At = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, It = {
  key: 2,
  class: "mail-gallery-problem"
}, jt = {
  key: 1,
  role: "alert"
}, Et = ["srcdoc", "title"], Nt = {
  key: 3,
  class: "mail-more"
}, Mt = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, zt = 3, Ot = /* @__PURE__ */ ne({
  __name: "PreviewGallery",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { go: h } = pe();
    we(() => n.visible);
    const d = f([]), w = f(), c = f(), y = f(!1), k = f("");
    let v = 0, o = [], $ = 0, g;
    async function S(z, R) {
      z.state = "loading";
      try {
        const m = await se.preview(z.name, []);
        if (R !== v) return;
        z.subject = m.subject, z.warning = m.warnings?.length ? m.warnings.map(Ja).join(" ") : void 0, z.document = m.html ? Sa(m.html, m.inline_assets) : "", z.state = "ready";
      } catch (m) {
        if (R !== v) return;
        z.problem = Fe(m), z.failure = z.problem ? "" : ie(m, "This message could not be rendered."), z.state = "failed";
      }
    }
    function U(z) {
      for (; z === v && $ < zt && o.length; ) {
        const R = o.shift();
        R.state === "waiting" && ($++, S(R, z).finally(() => {
          $--, U(z);
        }));
      }
    }
    function T(z) {
      z.state !== "waiting" || o.includes(z) || (o.push(z), U(v));
    }
    const _ = f();
    function p() {
      if (g?.disconnect(), typeof IntersectionObserver > "u" || !_.value) {
        for (const z of d.value) T(z);
        return;
      }
      g = new IntersectionObserver((z) => {
        for (const R of z) {
          if (!R.isIntersecting) continue;
          const m = d.value.find((F) => F.name === R.target.dataset.name);
          m && T(m);
        }
      }, { root: _.value.closest(".p-dialog-content"), rootMargin: "200px" });
      for (const z of _.value.querySelectorAll("[data-name]")) g.observe(z);
    }
    async function x(z) {
      y.value = !0, k.value = "";
      try {
        const R = await se.page({ kind: "message", cursor: w.value });
        if (z !== v) return;
        d.value = [...d.value, ...R.items.map((m) => Ha({ name: m.name, title: m.title, state: "waiting" }))], w.value = R.next_cursor, c.value = R.total, await He(), p();
      } catch (R) {
        z === v && (k.value = ie(R, "The messages could not be listed."));
      } finally {
        z === v && (y.value = !1);
      }
    }
    function A() {
      v++, o = [], g?.disconnect(), g = void 0;
    }
    function q() {
      A(), d.value = [], w.value = c.value = void 0, x(v);
    }
    function ae() {
      const z = ++v;
      o = [];
      for (const R of d.value) Object.assign(R, { state: "waiting", subject: void 0, document: void 0, warning: void 0, problem: void 0, failure: void 0 });
      He(() => {
        z === v && p();
      });
    }
    ee(() => n.visible, (z) => {
      z ? q() : A();
    }), ta(A);
    const te = B(() => d.value.filter((z) => z.state === "ready" || z.state === "failed").length), H = B(() => d.value.filter((z) => z.state === "failed").length), L = B(() => {
      if (!d.value.length) return "";
      const z = `${te.value} of ${he(c.value ?? d.value.length, "message")} rendered`;
      return H.value ? `${z}, ${H.value} with a problem.` : z + ".";
    });
    function V(z) {
      u("close"), h({ name: "resource", kind: "message", resource: z, section: "content" });
    }
    const O = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (z, R) => (l(), P(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-gallery",
      pt: O,
      "aria-label": "Preview all messages",
      "onUpdate:visible": R[1] || (R[1] = (m) => {
        m || u("close");
      })
    }, {
      header: E(() => [
        t("span", wt, [
          s(a(N), {
            icon: "tabler:layout-grid",
            "aria-hidden": "true"
          })
        ]),
        R[2] || (R[2] = t("span", { class: "kx-modal-head-text" }, [
          t("span", { class: "kx-modal-head-title" }, "All messages"),
          t("span", { class: "kx-modal-head-sub" }, "Each message with its sample values, through the current library.")
        ], -1))
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Render again",
          severity: "secondary",
          outlined: "",
          disabled: !d.value.length,
          onClick: ae
        }, {
          icon: E(() => [
            s(a(N), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: E(() => [
        d.value.length ? (l(), i("div", _t, [
          t("span", null, b(L.value), 1),
          s(a(Pl), {
            class: "mail-gallery-bar",
            value: Math.round(te.value / (c.value ?? d.value.length) * 100),
            "show-value": !1,
            "aria-hidden": "true"
          }, null, 8, ["value"])
        ])) : C("", !0),
        y.value && !d.value.length ? (l(), i("p", xt, [
          s(a(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          R[3] || (R[3] = X("Listing messages…", -1))
        ])) : !y.value && !k.value && !d.value.length ? (l(), i("p", Ct, "There are no messages yet.")) : C("", !0),
        t("ul", {
          ref_key: "list",
          ref: _,
          class: "mail-gallery"
        }, [
          (l(!0), i(G, null, be(d.value, (m) => (l(), i("li", {
            key: m.name,
            "data-name": m.name,
            class: de(["mail-gallery-tile", { "mail-gallery-failed": m.state === "failed" }])
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-gallery-open",
              "aria-label": "Open " + m.title,
              onClick: (F) => V(m.name)
            }, {
              default: E(() => [
                t("span", St, b(m.title), 1),
                t("span", Tt, b(m.subject ?? ""), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"]),
            m.warning ? (l(), i("p", Rt, [
              s(a(N), {
                icon: "tabler:scissors",
                "aria-hidden": "true"
              }),
              X(b(m.warning), 1)
            ])) : C("", !0),
            t("div", Ut, [
              m.state === "waiting" ? (l(), i("p", Lt, "Renders when shown.")) : m.state === "loading" ? (l(), i("p", At, [
                s(a(N), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                R[4] || (R[4] = X("Rendering…", -1))
              ])) : m.state === "failed" ? (l(), i("div", It, [
                m.problem ? (l(), P(ha, {
                  key: 0,
                  problem: m.problem,
                  draft: { kind: "message", name: m.name }
                }, null, 8, ["problem", "draft"])) : (l(), i("p", jt, b(m.failure), 1))
              ])) : (l(), i("iframe", {
                key: 3,
                sandbox: "",
                srcdoc: m.document,
                title: m.title + " preview",
                tabindex: "-1"
              }, null, 8, Et))
            ])
          ], 10, Vt))), 128))
        ], 512),
        w.value || k.value ? (l(), i("div", Nt, [
          k.value ? (l(), i("span", Mt, b(k.value), 1)) : C("", !0),
          s(a(D), {
            label: k.value ? "Retry" : "Show more messages",
            severity: "secondary",
            outlined: "",
            loading: y.value,
            onClick: R[0] || (R[0] = (m) => x(a(v)))
          }, null, 8, ["label", "loading"])
        ])) : C("", !0)
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Pt = { class: "mail-source" }, Dt = { key: 0 }, qt = { key: 1 }, Ta = /* @__PURE__ */ ne({
  __name: "ResourceSource",
  props: {
    resource: {}
  },
  setup(e) {
    return (r, n) => (l(), i("span", Pt, [
      e.resource.state === "created" ? (l(), i("span", Dt, b((e.resource.kind === "asset" ? "Uploaded by " : "Created by ") + a(Te)(e.resource.author_label, e.resource.author)), 1)) : (l(), i("span", qt, "Included with " + b(e.resource.origin_label), 1)),
      e.resource.state === "customized" ? (l(), P(a(Ue), {
        key: 2,
        severity: "info",
        value: e.resource.kind === "asset" ? "Replaced" : "Customized",
        class: "kx-tag-sm"
      }, null, 8, ["value"])) : C("", !0)
    ]));
  }
}), Bt = {
  key: 0,
  class: "kx-notice mail-block",
  role: "status"
}, Ht = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Ft = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Jt = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Wt = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, Kt = { class: "mail-toolbar" }, Yt = {
  class: "mail-count",
  role: "status"
}, Gt = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, Zt = {
  key: 0,
  class: "mail-sub"
}, Qt = { class: "mail-kind" }, Xt = { class: "mail-muted" }, es = {
  key: 2,
  class: "mail-more"
}, as = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, qa = /* @__PURE__ */ ne({
  __name: "LibraryPage",
  props: {
    section: {}
  },
  setup(e) {
    const r = e, { library: n, capabilities: u, go: h, create: d } = pe(), w = B(() => u.value?.edit_library === !0), c = B(() => sl(u.value)), y = B(() => rt(r.section)), k = f("all"), v = f(""), o = f("");
    let $;
    ee(v, (M) => {
      clearTimeout($), $ = setTimeout(() => {
        o.value = M.trim();
      }, 250);
    }), sa(() => {
      clearTimeout($);
    }), ee(() => r.section, () => {
      v.value = o.value = "", k.value = "all";
    });
    const g = ke([]), S = f(), U = f(), T = f(!0), _ = f(!1), p = f(!1), x = f(!1), A = f(""), q = f(""), ae = f(""), te = _e(), H = () => ({ kind: y.value, state: k.value === "all" ? void 0 : k.value, q: o.value || void 0 });
    async function L(M = !1) {
      const J = te();
      if (!w.value) {
        x.value = !0, T.value = !1;
        return;
      }
      T.value = !0;
      try {
        const Z = await se.page(H());
        if (!J()) return;
        g.value = Z.items, S.value = Z.next_cursor, U.value = Z.total, A.value = q.value = ae.value = "", x.value = !1, _.value = !0;
      } catch (Z) {
        if (!J()) return;
        x.value = We(Z), x.value && (g.value = [], S.value = U.value = void 0, _.value = !1, ae.value = q.value = "");
        const oe = x.value ? "" : ie(Z, "The mail library could not be loaded.");
        M && _.value && !x.value ? ae.value = oe : A.value = oe;
      } finally {
        J() && (T.value = !1);
      }
    }
    async function V() {
      if (T.value || !S.value || p.value) return;
      const M = te();
      p.value = !0, q.value = "";
      try {
        const J = await se.page({ ...H(), cursor: S.value });
        if (!M()) return;
        g.value = [...g.value, ...J.items], S.value = J.next_cursor, U.value = J.total;
      } catch (J) {
        M() && (q.value = ie(J, "More resources could not be loaded."));
      } finally {
        p.value = !1;
      }
    }
    ee([y, k, o, w], () => {
      L();
    }), Je(() => L(_.value)), Le("mail.library", () => {
      L(_.value);
    });
    const O = B(() => {
      switch (y.value) {
        case "message":
          return { title: "Messages", description: "What recipients read. Each message follows its base template." };
        case "base":
          return { title: "Base templates", description: "The frame around messages: the page, the header and the footer." };
        case "part":
          return { title: "Parts", description: "Reusable pieces that templates include, such as the header, footer and buttons." };
        default:
          return { title: "All resources", description: "Everything your email is made of. Messages follow the base templates and parts they use." };
      }
    }), z = [
      { label: "All", value: "all" },
      { label: "Customized", value: "customized" },
      { label: "Created here", value: "created" },
      { label: "Original", value: "original" }
    ], R = B(() => {
      const M = y.value ? ge[y.value].toLowerCase() : "resource", J = U.value ?? g.value.length;
      return g.value.length < J ? `${g.value.length} of ${he(J, M)}` : he(J, M);
    });
    function m(M) {
      const J = M.used_by;
      return M.kind === "base" || M.kind === "asset" ? J?.messages ? he(J.messages, "message") : "—" : M.kind === "message" ? J?.recent_sources ? he(J.recent_sources, "recent sender") : "—" : "";
    }
    function F(M) {
      return M.base ? n.title("base", M.base) : "";
    }
    function ce(M) {
      M.kind === "asset" ? h({ name: "library", section: "assets", asset: M.name }) : h({ name: "resource", kind: M.kind, resource: M.name, section: "content" });
    }
    const le = B(() => _.value && !A.value && y.value && !g.value.length && k.value === "all" && !o.value), I = f(!1), j = f(!1);
    function K() {
      w.value && (n.refresh(), L());
    }
    return (M, J) => (l(), i(G, null, [
      s(na, {
        title: O.value.title,
        description: O.value.description
      }, {
        actions: E(() => [
          c.value ? (l(), P(a(D), {
            key: 0,
            label: "Sharing",
            severity: "secondary",
            outlined: "",
            onClick: J[0] || (J[0] = (Z) => j.value = !0)
          }, {
            icon: E(() => [
              s(a(N), {
                icon: "tabler:user-share",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : C("", !0),
          !x.value && (!y.value || y.value === "message") ? (l(), P(a(D), {
            key: 1,
            label: "Preview all messages",
            severity: "secondary",
            outlined: "",
            onClick: J[1] || (J[1] = (Z) => I.value = !0)
          }, {
            icon: E(() => [
              s(a(N), {
                icon: "tabler:eye",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : C("", !0),
          x.value ? C("", !0) : (l(), P(a(D), {
            key: 2,
            label: y.value ? "New " + a(ge)[y.value].toLowerCase() : "New",
            onClick: J[2] || (J[2] = (Z) => a(d)({ kind: y.value }))
          }, {
            icon: E(() => [
              s(a(N), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["label"]))
        ]),
        _: 1
      }, 8, ["title", "description"]),
      x.value && c.value ? (l(), i("p", Bt, [
        s(a(N), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        J[11] || (J[11] = X("The mail templates are not shared with you. Use Sharing to choose who can view and edit them. ", -1))
      ])) : x.value ? (l(), i("p", Ht, [
        s(a(N), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        J[12] || (J[12] = X("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : A.value ? (l(), i("div", Ft, [
        t("span", null, b(A.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: J[3] || (J[3] = (Z) => L())
        })
      ])) : C("", !0),
      ae.value ? (l(), i("div", Jt, [
        t("span", null, b(ae.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: J[4] || (J[4] = (Z) => L(!0))
        })
      ])) : T.value && !_.value ? (l(), i("p", Wt, [
        s(a(N), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        J[13] || (J[13] = X("Loading mail library…", -1))
      ])) : le.value && y.value ? (l(), P(Ca, {
        key: 5,
        icon: a(ye)[y.value],
        title: "No " + a(oa)[y.value].toLowerCase() + " yet",
        hint: "Create a " + a(ge)[y.value].toLowerCase() + " from blank or from an existing one.",
        cta: "New " + a(ge)[y.value].toLowerCase(),
        "cta-icon": "tabler:plus",
        onCta: J[5] || (J[5] = (Z) => a(d)({ kind: y.value }))
      }, null, 8, ["icon", "title", "hint", "cta"])) : _.value ? (l(), i(G, { key: 6 }, [
        t("div", Kt, [
          s(a(Ve), {
            modelValue: k.value,
            "onUpdate:modelValue": J[6] || (J[6] = (Z) => k.value = Z),
            options: z,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Show resources"
          }, null, 8, ["modelValue"]),
          s(a(wa), { class: "mail-search" }, {
            default: E(() => [
              s(a(_a), null, {
                default: E(() => [
                  s(a(N), {
                    icon: T.value ? "tabler:loader-2" : "tabler:search",
                    class: de({ spin: T.value }),
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "class"])
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: v.value,
                "onUpdate:modelValue": J[7] || (J[7] = (Z) => v.value = Z),
                fluid: "",
                type: "search",
                maxlength: "1024",
                "aria-label": "Search " + O.value.title.toLowerCase(),
                placeholder: "Search names and content…"
              }, null, 8, ["modelValue", "aria-label"])
            ]),
            _: 1
          }),
          t("span", Yt, b(R.value), 1)
        ]),
        g.value.length ? (l(), P(a($a), {
          key: 1,
          value: g.value,
          "data-key": (Z) => Z.kind + "/" + Z.name,
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": O.value.title } },
          onRowClick: J[8] || (J[8] = (Z) => ce(Z.data))
        }, {
          default: E(() => [
            s(a(me), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: E(({ data: Z }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: Z.title,
                  onClick: Ce((oe) => ce(Z), ["stop"])
                }, null, 8, ["label", "onClick"]),
                Z.description ? (l(), i("span", Zt, b(Z.description), 1)) : C("", !0)
              ]),
              _: 1
            }),
            y.value ? C("", !0) : (l(), P(a(me), {
              key: 0,
              header: "Kind",
              "header-class": "mail-col-kind",
              "body-class": "mail-col-kind"
            }, {
              body: E(({ data: Z }) => [
                t("span", Qt, [
                  s(a(N), {
                    icon: a(ye)[Z.kind],
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  X(b(a(ge)[Z.kind]), 1)
                ])
              ]),
              _: 1
            })),
            y.value === "message" ? (l(), P(a(me), {
              key: 1,
              header: "Base template"
            }, {
              body: E(({ data: Z }) => [
                F(Z) === void 0 ? (l(), P(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i(G, { key: 1 }, [
                  X(b(F(Z)), 1)
                ], 64))
              ]),
              _: 1
            })) : C("", !0),
            s(a(me), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: E(({ data: Z }) => [
                s(Ta, { resource: Z }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            y.value !== "part" ? (l(), P(a(me), {
              key: 2,
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: E(({ data: Z }) => [
                X(b(m(Z)), 1)
              ]),
              _: 1
            })) : C("", !0),
            s(a(me), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: E(({ data: Z }) => [
                t("span", Xt, b(Z.state === "original" ? "—" : a(Wa)(Z.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value", "data-key", "pt"])) : (l(), i("p", Gt, "Nothing matches. Try another name or a word from the template.")),
        S.value ? (l(), i("div", es, [
          q.value ? (l(), i("span", as, b(q.value), 1)) : C("", !0),
          s(a(D), {
            label: q.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: p.value,
            disabled: T.value,
            onClick: V
          }, null, 8, ["label", "loading", "disabled"])
        ])) : C("", !0)
      ], 64)) : C("", !0),
      s(Ot, {
        visible: I.value,
        onClose: J[9] || (J[9] = (Z) => I.value = !1)
      }, null, 8, ["visible"]),
      c.value ? (l(), P(mt, {
        key: 7,
        visible: j.value,
        onClose: J[10] || (J[10] = (Z) => j.value = !1),
        onChanged: K
      }, null, 8, ["visible"])) : C("", !0)
    ], 64));
  }
}), ls = /* @__PURE__ */ ne({
  __name: "SettingsDraftActions",
  props: {
    busy: { type: Boolean },
    discardDisabled: { type: Boolean },
    reviewDisabled: { type: Boolean }
  },
  emits: ["discard", "review"],
  setup(e) {
    return (r, n) => (l(), i(G, null, [
      s(a(Ue), {
        severity: "warn",
        value: "Unsaved changes"
      }),
      s(a(D), {
        label: "Discard",
        type: "button",
        severity: "secondary",
        outlined: "",
        disabled: e.busy || e.discardDisabled,
        onClick: n[0] || (n[0] = (u) => r.$emit("discard"))
      }, {
        icon: E(() => [
          s(a(N), {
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
        onClick: n[1] || (n[1] = (u) => r.$emit("review", u.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
});
function ts(e) {
  return JSON.parse(JSON.stringify(e));
}
function xe(e) {
  const r = ts(e);
  return {
    kind: r.kind,
    name: r.name,
    title: r.title,
    description: r.description,
    html: r.html,
    text: r.text,
    base: r.base,
    subject: r.subject,
    schema: r.schema,
    samples: r.samples
  };
}
function ss(e, r) {
  return JSON.stringify(xe(e)) === JSON.stringify(xe(r));
}
function is(e, r, n, u, h) {
  const d = { type: "object", properties: {} };
  return e === "message" ? {
    kind: e,
    name: r,
    title: n,
    description: u,
    base: h,
    subject: n,
    schema: d,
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
    name: r,
    title: n,
    description: u,
    schema: d,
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
  } : { kind: e, name: r, title: n, description: u, schema: d, samples: {}, html: `<p>{{ site.title }}</p>
`, text: `{{ site.title }}
` };
}
function ns(e) {
  if (typeof e == "string") return JSON.stringify(e);
  if (typeof e == "number" || typeof e == "boolean") return String(e);
}
function os(e) {
  const r = [], n = e.samples;
  for (const [u, h] of Object.entries(e.schema.properties)) {
    const d = ns(n[u] ?? h.default ?? (h.type === "string" ? "" : null));
    d !== void 0 && r.push(`${JSON.stringify(u)}, ${d}`);
  }
  return r.length ? `{{ include "/part/${e.name}" map(${r.join(", ")}) }}` : `{{ include "/part/${e.name}" }}`;
}
function rl(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ assets.${e} }}` : `{{ assets[${JSON.stringify(e)}] }}`;
}
function rs(e, r, n) {
  return `<img src="${rl(e)}" alt="${r.replace(/"/g, "&quot;")}" style="display:block;border:0;max-width:100%;height:auto;">`;
}
const us = /* @__PURE__ */ new Set(["site", "sender", "message", "assets", "vars"]);
function ds(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) && !us.has(e) ? `{{ ${e} }}` : /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ vars.${e} }}` : `{{ vars[${JSON.stringify(e)}] }}`;
}
const cs = "{{ block body() }}{{ end }}", vs = { class: "mail-picker-search" }, ms = ["for"], fs = {
  key: 0,
  class: "mail-kind"
}, bs = { key: 1 }, ys = {
  key: 0,
  class: "mail-picker-more"
}, ps = {
  key: 1,
  class: "mail-picker-error"
}, hs = {
  key: 0,
  role: "alert"
}, gs = {
  key: 2,
  class: "mail-picker-more"
}, Ye = /* @__PURE__ */ ne({
  __name: "ResourcePicker",
  props: /* @__PURE__ */ va({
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
    const r = e, n = Fa(e, "modelValue"), { library: u } = pe(), h = f(""), d = ke([]), w = f(!1), c = f(!1), y = f(!1), k = f(""), v = fe(), o = _e();
    async function $() {
      const x = o();
      y.value = !0, k.value = "";
      try {
        const A = r.names?.slice(0, Me), q = A && !A.length ? { items: [] } : await u.search(r.kind, h.value || void 0, A);
        if (!x()) return;
        d.value = q.items, w.value = !!q.next_cursor || (r.names?.length ?? 0) > Me, c.value = !0, k.value = "";
      } catch (A) {
        x() && (k.value = ie(A, "The choices could not be loaded."));
      } finally {
        x() && (y.value = !1);
      }
    }
    let g;
    ee(h, () => {
      clearTimeout(g), g = setTimeout(() => {
        $();
      }, 250);
    }), ee(() => [r.kind, r.names?.join(",")], () => {
      c.value = !1, d.value = [], w.value = !1, k.value = "", $();
    }), ta(() => clearTimeout(g));
    function S() {
      !c.value && !y.value && $();
    }
    const U = B(() => `Loading ${oa[r.kind].toLowerCase()}…`), T = B(() => y.value || !c.value && !k.value ? U.value : k.value ? k.value : h.value ? "Nothing matches." : "Nothing to choose yet."), _ = B(() => {
      const x = d.value.filter((q) => q.name !== r.exclude).map((q) => ({ value: q.name, label: q.title })), A = n.value;
      return A && !x.some((q) => q.value === A) && !r.extra?.some((q) => q.value === A) && x.unshift({ value: A, label: u.title(r.kind, A) ?? A }), [...r.extra ?? [], ...x];
    }), p = B(() => {
      const x = n.value;
      return x ? r.extra?.find((A) => A.value === x)?.label ?? u.title(r.kind, x) : "";
    });
    return (x, A) => (l(), P(a(xa), {
      modelValue: n.value,
      "onUpdate:modelValue": A[3] || (A[3] = (q) => n.value = q),
      options: _.value,
      "option-label": "label",
      "option-value": "value",
      "append-to": "self",
      "input-id": e.inputId,
      placeholder: e.placeholder,
      "aria-label": e.label,
      disabled: e.disabled,
      "show-clear": e.showClear,
      fluid: e.fluid,
      "empty-message": T.value,
      onBeforeShow: S
    }, {
      header: E(() => [
        t("div", vs, [
          t("label", {
            class: "mail-sr-only",
            for: a(v)
          }, "Search " + b(e.label.toLowerCase()), 9, ms),
          s(a(ve), {
            id: a(v),
            modelValue: h.value,
            "onUpdate:modelValue": A[0] || (A[0] = (q) => h.value = q),
            type: "search",
            size: "small",
            fluid: "",
            placeholder: "Search…",
            onKeydown: A[1] || (A[1] = Ce(() => {
            }, ["stop"]))
          }, null, 8, ["id", "modelValue"])
        ])
      ]),
      value: E(({ value: q, placeholder: ae }) => [
        q ? (l(), i("span", fs, [
          s(a(N), {
            icon: a(ye)[e.kind],
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          X(b(p.value ?? ""), 1)
        ])) : (l(), i("span", bs, b(ae), 1))
      ]),
      footer: E(() => [
        y.value && _.value.length ? (l(), i("p", ys, b(U.value), 1)) : k.value ? (l(), i("div", ps, [
          _.value.length ? (l(), i("span", hs, b(k.value), 1)) : C("", !0),
          s(a(D), {
            type: "button",
            size: "small",
            text: "",
            label: "Retry",
            onClick: A[2] || (A[2] = Ce((q) => $(), ["stop"]))
          })
        ])) : w.value ? (l(), i("p", gs, "Showing the first matches. Search to find others.")) : C("", !0)
      ]),
      _: 1
    }, 8, ["modelValue", "options", "input-id", "placeholder", "aria-label", "disabled", "show-clear", "fluid", "empty-message"]));
  }
}), ks = {
  class: "mail-preview",
  "aria-label": "Preview"
}, $s = { class: "mail-preview-bar" }, ws = {
  key: 0,
  class: "mail-preview-with"
}, _s = ["for"], xs = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Cs = {
  key: 1,
  class: "mail-field-hint"
}, Vs = {
  key: 1,
  class: "mail-preview-busy",
  role: "status"
}, Ss = {
  key: 2,
  class: "mail-preview-envelope"
}, Ts = ["aria-busy"], Rs = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Us = {
  key: 1,
  class: "mail-muted mail-preview-empty"
}, Ls = ["srcdoc", "title"], As = {
  key: 1,
  class: "mail-preview-text"
}, Is = {
  key: 3,
  class: "mail-preview-foot mail-preview-problem",
  role: "status"
}, js = {
  key: 4,
  class: "mail-preview-foot mail-preview-problem",
  role: "alert"
}, Es = {
  key: 5,
  class: "mail-preview-foot"
}, Ns = /* @__PURE__ */ ne({
  __name: "PreviewPane",
  props: {
    draft: {},
    messages: {}
  },
  emits: ["problem"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: h, delivery: d } = pe(), w = { message: fe() }, c = f("email"), y = f("desktop"), k = [{ label: "Email", value: "email" }, { label: "Plain text", value: "text" }], v = [{ label: "Desktop", value: "desktop", icon: "tabler:device-desktop" }, { label: "Phone", value: "phone", icon: "tabler:device-mobile" }], o = f(""), $ = f(""), g = f("");
    async function S() {
      if (n.draft.kind === "message") return;
      const R = n.messages?.slice(0, Me);
      try {
        const m = R && !R.length ? void 0 : await h.search("message", void 0, R);
        $.value = m?.items[0]?.name ?? "", (!o.value || n.messages && !n.messages.includes(o.value)) && (o.value = $.value), g.value = "";
      } catch (m) {
        g.value = ie(m, "The messages could not be loaded.");
      }
    }
    ee(() => n.messages?.join(","), () => {
      S();
    }, { immediate: !0 });
    const U = B(() => n.draft.kind !== "message" && o.value && o.value === $.value ? "The first message in the library. Choose another to see it around different content." : ""), T = B(() => n.draft.kind === "message" ? n.draft.name : o.value), _ = ke(), p = f(!1), x = f(), A = f(""), q = _e();
    let ae, te = !1, H = !1;
    async function L() {
      const R = T.value;
      if (!R) return;
      if (te) {
        H = !0;
        return;
      }
      te = !0;
      const m = q();
      p.value = !0;
      try {
        const F = await se.preview(R, [n.draft]);
        if (!m()) return;
        _.value = F, x.value = void 0, A.value = "";
      } catch (F) {
        if (!m()) return;
        const ce = Fe(F);
        x.value = ce ? { ...ce, previewOf: R } : void 0, A.value = x.value ? "" : ie(F, "The preview could not be rendered.");
      } finally {
        te = !1, m() && (p.value = !1), H && (H = !1, L());
      }
    }
    function V() {
      clearTimeout(ae), ae = setTimeout(() => {
        L();
      }, 450);
    }
    ee(() => JSON.stringify(n.draft), V), ee(T, () => {
      _.value = void 0, L();
    }, { immediate: !0 }), ee(x, (R) => u("problem", R)), ta(() => clearTimeout(ae));
    const O = B(() => _.value?.html ? Sa(_.value.html, _.value.inline_assets) : ""), z = B(() => {
      const R = d.value?.from;
      return R ? R.name ? `${R.name} <${R.address}>` : R.address : "";
    });
    return (R, m) => (l(), i("section", ks, [
      t("div", $s, [
        s(a(Ve), {
          modelValue: c.value,
          "onUpdate:modelValue": m[0] || (m[0] = (F) => c.value = F),
          options: k,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview format"
        }, null, 8, ["modelValue"]),
        c.value === "email" ? (l(), P(a(Ve), {
          key: 0,
          modelValue: y.value,
          "onUpdate:modelValue": m[1] || (m[1] = (F) => y.value = F),
          options: v,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview width"
        }, {
          option: E(({ option: F }) => [
            s(a(N), {
              class: "mail-preview-format-icon",
              icon: F.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            X(b(F.label), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])) : C("", !0)
      ]),
      e.draft.kind !== "message" ? (l(), i("div", ws, [
        t("label", {
          for: w.message
        }, "Preview with", 8, _s),
        s(Ye, {
          class: "mail-preview-picker",
          modelValue: o.value,
          "onUpdate:modelValue": m[2] || (m[2] = (F) => o.value = F),
          kind: "message",
          label: "Preview with",
          "input-id": w.message,
          names: e.messages,
          placeholder: "Choose a message…"
        }, null, 8, ["modelValue", "input-id", "names"]),
        g.value ? (l(), i("small", xs, b(g.value), 1)) : U.value ? (l(), i("small", Cs, b(U.value), 1)) : C("", !0)
      ])) : C("", !0),
      p.value && _.value ? (l(), i("p", Vs, [
        s(a(N), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        m[3] || (m[3] = X("Updating the preview…", -1))
      ])) : C("", !0),
      _.value ? (l(), i("dl", Ss, [
        z.value ? (l(), i(G, { key: 0 }, [
          m[4] || (m[4] = t("dt", null, "From", -1)),
          t("dd", null, b(z.value), 1)
        ], 64)) : C("", !0),
        m[5] || (m[5] = t("dt", null, "Subject", -1)),
        t("dd", null, b(_.value.subject), 1)
      ])) : C("", !0),
      t("div", {
        class: de(["mail-preview-body", ["mail-preview-" + y.value, { "mail-preview-stale": x.value || A.value }]]),
        "aria-busy": p.value
      }, [
        !_.value && p.value ? (l(), i("p", Rs, [
          s(a(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[6] || (m[6] = X("Rendering preview…", -1))
        ])) : T.value ? _.value ? (l(), i(G, { key: 2 }, [
          c.value === "email" ? (l(), i("iframe", {
            key: 0,
            class: "mail-preview-frame",
            sandbox: "",
            srcdoc: O.value,
            title: "Email preview: " + (_.value.subject ?? "")
          }, null, 8, Ls)) : (l(), i("pre", As, b(_.value.text), 1))
        ], 64)) : C("", !0) : (l(), i("p", Us, "Choose a message to see this " + b(e.draft.kind === "base" ? "base template" : "part") + " around real content.", 1))
      ], 10, Ts),
      (l(!0), i(G, null, be(_.value?.warnings ?? [], (F) => (l(), i("p", {
        key: F.code,
        class: "mail-preview-foot mail-preview-warning",
        role: "status"
      }, [
        s(a(N), {
          icon: "tabler:scissors",
          "aria-hidden": "true"
        }),
        t("span", null, b(a(Ja)(F)), 1)
      ]))), 128)),
      x.value ? (l(), i("p", Is, [
        s(a(N), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, b(_.value ? "The preview shows the last version that rendered." : "Nothing to show until it renders.") + " The problem is shown beside the source.", 1)
      ])) : A.value ? (l(), i("p", js, [
        s(a(N), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, b(A.value), 1)
      ])) : (l(), i("p", Es, [
        s(a(N), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        X(" " + b(e.draft.kind === "message" ? "Filled with the sample values from Variables." : "Your unsaved version around a real message, filled with its sample values."), 1)
      ]))
    ]));
  }
}), Ms = { class: "kx-modal-head-icon" }, zs = { class: "kx-modal-head-text" }, Os = { class: "kx-modal-head-sub" }, Ps = { class: "mail-change-list" }, Ds = { class: "mail-muted" }, qs = { class: "mail-field" }, Bs = ["for"], Hs = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "alert"
}, Fs = { class: "mail-failure-body" }, Js = { class: "mail-dependents" }, Ws = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, Ks = /* @__PURE__ */ ne({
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
  setup(e, { emit: r }) {
    const n = e, u = r, { library: h, go: d } = pe(), w = f(""), c = fe();
    ee(() => n.visible, (o) => {
      o && (w.value = n.suggestedNote ?? "");
    }), we(() => n.visible);
    const y = B(() => {
      const o = n.saved, $ = n.draft, g = [];
      return (o.title !== $.title || o.description !== $.description) && g.push("Name and description"), o.base !== $.base && g.push(`Base template: ${h.title("base", $.base ?? "") ?? $.base}`), o.subject !== $.subject && g.push("Subject"), o.html !== $.html && g.push("HTML"), o.text !== $.text && g.push("Plain text"), (JSON.stringify(o.schema.properties) !== JSON.stringify($.schema.properties) || JSON.stringify(o.schema.required ?? []) !== JSON.stringify($.schema.required ?? [])) && g.push($.kind === "message" ? "Variables" : "Inputs"), JSON.stringify(o.samples) !== JSON.stringify($.samples) && g.push("Sample values"), g;
    }), k = B(() => n.draft.kind === "message" ? "Email sent after you save uses this version." : `Every message that uses this ${ge[n.draft.kind].toLowerCase()} changes when you save.`), v = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (o, $) => (l(), P(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !e.busy,
      "close-on-escape": !e.busy,
      class: "mail-dialog",
      pt: v,
      "aria-label": "Review changes",
      "onUpdate:visible": $[3] || ($[3] = (g) => {
        g || u("close");
      })
    }, {
      header: E(() => [
        t("span", Ms, [
          s(a(N), {
            icon: "tabler:checklist",
            "aria-hidden": "true"
          })
        ]),
        t("span", zs, [
          $[4] || ($[4] = t("span", { class: "kx-modal-head-title" }, "Review changes", -1)),
          t("span", Os, b(e.draft.title), 1)
        ])
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Keep editing",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: $[2] || ($[2] = (g) => u("close"))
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
          onSubmit: $[1] || ($[1] = Ce((g) => u("save", w.value.trim()), ["prevent"]))
        }, [
          t("div", null, [
            $[5] || ($[5] = t("p", { class: "mail-field-label" }, "Changed", -1)),
            t("ul", Ps, [
              (l(!0), i(G, null, be(y.value, (g) => (l(), i("li", { key: g }, b(g), 1))), 128))
            ])
          ]),
          t("p", Ds, b(k.value) + " The previous version stays in History.", 1),
          t("div", qs, [
            t("label", {
              class: "mail-field-label",
              for: a(c)
            }, "Note for History", 8, Bs),
            s(a(ve), {
              id: a(c),
              modelValue: w.value,
              "onUpdate:modelValue": $[0] || ($[0] = (g) => w.value = g),
              placeholder: "What changed and why…",
              disabled: e.busy
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          e.dependents ? (l(), i("div", Hs, [
            s(a(N), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("div", Fs, [
              t("strong", null, b(e.dependents.names.length === 1 ? "1 message would break" : e.dependents.names.length + " messages would break") + ".", 1),
              t("span", null, b(e.dependents.reason), 1),
              t("span", Js, [
                (l(!0), i(G, null, be(e.dependents.names, (g) => (l(), P(a(D), {
                  key: g,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: a(h).title("message", g) ?? g,
                  onClick: (S) => {
                    u("close"), a(d)({ name: "resource", kind: "message", resource: g, section: "content" });
                  }
                }, null, 8, ["label", "onClick"]))), 128))
              ])
            ])
          ])) : e.error ? (l(), i("p", Ws, b(e.error), 1)) : C("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), Ys = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Gs = { class: "kx-modal-head-icon" }, Zs = { class: "kx-modal-head-text" }, Qs = { class: "kx-modal-head-title" }, Xs = { class: "mail-field" }, ei = ["for"], ai = { class: "kx-modal-head-icon" }, li = { class: "kx-modal-head-text" }, ti = { class: "kx-modal-head-title" }, si = /* @__PURE__ */ ne({
  __name: "InsertMenu",
  props: {
    draft: {},
    face: {}
  },
  emits: ["insert"],
  setup(e, { expose: r, emit: n }) {
    const u = e, h = n, { library: d } = pe(), w = f(), c = f(""), y = f({});
    async function k(L) {
      try {
        const V = await d.search(L);
        y.value = { ...y.value, [L]: V };
      } catch (V) {
        c.value = ie(V, L === "part" ? "The parts could not be loaded." : "The images could not be loaded.");
      }
    }
    function v(L) {
      c.value = "", y.value = {}, k("part"), u.face === "html" && k("asset"), w.value?.toggle(L);
    }
    const o = f(), $ = f();
    we(() => !!o.value);
    function g(L) {
      $.value = void 0, o.value = L;
    }
    function S() {
      const L = o.value, V = $.value;
      o.value = void 0, !(!L || !V) && (L === "part" ? _(V) : q(V, d.title("asset", V) ?? V));
    }
    r({ toggle: v });
    const U = [
      { name: "site.title", label: "Workspace name" },
      { name: "site.url", label: "Workspace address" },
      { name: "sender.name", label: "Sender’s name" },
      { name: "message.subject", label: "Subject" }
    ], T = (L) => ({ label: L, disabled: !0, icon: "tabler:loader-2" });
    async function _(L) {
      c.value = "";
      try {
        h("insert", os(await se.get({ kind: "part", name: L })));
      } catch (V) {
        c.value = ie(V, "The part could not be read.");
      }
    }
    const p = f(), x = f(""), A = fe();
    we(() => !!p.value);
    async function q(L, V) {
      c.value = "";
      try {
        await se.get({ kind: "asset", name: L }), p.value = { name: L, title: V }, x.value = V;
      } catch (O) {
        c.value = ie(O, "The image could not be read.");
      }
    }
    function ae() {
      p.value && (h("insert", rs(p.value.name, x.value)), p.value = void 0);
    }
    const te = B(() => {
      const L = Object.entries(u.draft.schema.properties).map(([R]) => ({
        label: R,
        icon: "tabler:variable",
        command: () => h("insert", u.draft.kind === "part" ? `{{ .${R} }}` : ds(R))
      })), V = [{
        label: u.draft.kind === "part" ? "Inputs and values" : "Variables and values",
        items: [...L, ...U.map((R) => ({
          label: R.label,
          icon: "tabler:world",
          command: () => h("insert", `{{ ${R.name} }}`)
        }))]
      }], O = y.value.part, z = (O?.items ?? []).filter((R) => !(u.draft.kind === "part" && R.name === u.draft.name));
      if (V.push({ label: "Parts", items: O ? z.length ? [
        ...z.map((R) => ({ label: R.title, icon: ye.part, command: () => {
          _(R.name);
        } })),
        ...O.next_cursor ? [{ label: "Find another part…", icon: "tabler:search", command: () => g("part") }] : []
      ] : [{ label: "There are no parts to include yet.", disabled: !0 }] : [T("Loading parts…")] }), u.face === "html") {
        const R = y.value.asset, m = R?.items ?? [];
        V.push({ label: "Images", items: R ? m.length ? [
          ...m.map((F) => ({ label: F.title, icon: ye.asset, command: () => {
            q(F.name, F.title);
          } })),
          ...R.next_cursor ? [{ label: "Find another image…", icon: "tabler:search", command: () => g("asset") }] : []
        ] : [{ label: "There are no images yet. Upload one in Images.", disabled: !0 }] : [T("Loading images…")] });
      }
      return u.draft.kind === "base" && V.push({ label: "Layout", items: [{
        label: "Message body",
        icon: "tabler:layout-rows",
        command: () => h("insert", cs)
      }] }), V;
    }), H = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (L, V) => (l(), i(G, null, [
      s(a(Dl), {
        ref_key: "menu",
        ref: w,
        model: te.value,
        popup: "",
        "aria-label": "Insert into " + (e.face === "html" ? "HTML" : "plain text"),
        pt: { root: { style: "max-height: min(420px, 70vh); overflow-y: auto; min-width: 260px" } }
      }, {
        itemicon: E(({ item: O, class: z }) => [
          O.icon ? (l(), P(a(N), {
            key: 0,
            icon: O.icon,
            class: de(z),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"])) : C("", !0)
        ]),
        _: 1
      }, 8, ["model", "aria-label"]),
      c.value ? (l(), i("p", Ys, b(c.value), 1)) : C("", !0),
      s(a(Se), {
        visible: !!p.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: H,
        "aria-label": "Insert image",
        "onUpdate:visible": V[2] || (V[2] = (O) => {
          O || (p.value = void 0);
        })
      }, {
        header: E(() => [
          t("span", Gs, [
            s(a(N), {
              icon: "tabler:photo-plus",
              "aria-hidden": "true"
            })
          ]),
          t("span", Zs, [
            t("span", Qs, "Insert " + b(p.value?.title), 1),
            V[6] || (V[6] = t("span", { class: "kx-modal-head-sub" }, "Added at the cursor in HTML.", -1))
          ])
        ]),
        footer: E(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: V[1] || (V[1] = (O) => p.value = void 0)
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
            onSubmit: Ce(ae, ["prevent"])
          }, [
            t("div", Xs, [
              t("label", {
                class: "mail-field-label",
                for: a(A)
              }, "Alternative text", 8, ei),
              s(a(ve), {
                id: a(A),
                modelValue: x.value,
                "onUpdate:modelValue": V[0] || (V[0] = (O) => x.value = O),
                autofocus: ""
              }, null, 8, ["id", "modelValue"]),
              V[7] || (V[7] = t("small", { class: "mail-field-hint" }, "Shown when the image does not load, and read aloud by screen readers.", -1))
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible"]),
      s(a(Se), {
        visible: !!o.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: H,
        "aria-label": o.value === "part" ? "Find a part" : "Find an image",
        "onUpdate:visible": V[5] || (V[5] = (O) => {
          O || (o.value = void 0);
        })
      }, {
        header: E(() => [
          t("span", ai, [
            s(a(N), {
              icon: o.value === "part" ? a(ye).part : a(ye).asset,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          t("span", li, [
            t("span", ti, b(o.value === "part" ? "Insert a part" : "Insert an image"), 1),
            V[8] || (V[8] = t("span", { class: "kx-modal-head-sub" }, "Search the library, then insert at the cursor.", -1))
          ])
        ]),
        footer: E(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: V[4] || (V[4] = (O) => o.value = void 0)
          }),
          s(a(D), {
            label: "Insert",
            disabled: !$.value,
            onClick: S
          }, null, 8, ["disabled"])
        ]),
        default: E(() => [
          o.value ? (l(), P(Ye, {
            key: 0,
            modelValue: $.value,
            "onUpdate:modelValue": V[3] || (V[3] = (O) => $.value = O),
            kind: o.value,
            label: o.value === "part" ? "Part" : "Image",
            fluid: "",
            exclude: o.value === "part" && e.draft.kind === "part" ? e.draft.name : void 0,
            placeholder: "Choose…"
          }, null, 8, ["modelValue", "kind", "label", "exclude"])) : C("", !0)
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])
    ], 64));
  }
}), ii = ["disabled", "inert"], ni = { class: "mail-form" }, oi = { class: "mail-field" }, ri = ["for"], ui = { class: "mail-field" }, di = ["for"], ci = { class: "mail-field-hint" }, vi = { class: "mail-mono" }, mi = { class: "mail-field" }, fi = ["for"], bi = { class: "mail-base-row" }, yi = ["id"], pi = { class: "mail-code-frame mail-code-subject" }, hi = { class: "mail-face-bar" }, gi = { class: "mail-code-frame mail-code-body" }, ki = /* @__PURE__ */ ne({
  __name: "SourceEditor",
  props: {
    draft: {},
    problem: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const r = ma(() => import("./CodeEditor-CCN_mhSU.js")), n = e, { go: u } = pe(), h = { base: fe(), title: fe(), description: fe(), face: fe() }, d = f("html"), w = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], c = f(), y = f();
    function k($) {
      c.value?.insert($);
    }
    const v = B(() => {
      const $ = n.problem;
      if ($)
        return $.face === "html" || $.face === "text" || $.face === "subject" ? $.face : d.value;
    }), o = B(() => (n.draft.kind === "message" ? "Body" : "Source") + (d.value === "html" ? ", HTML" : ", plain text"));
    return ($, g) => (l(), i("fieldset", {
      class: "mail-source-column",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      s(Ka, { label: "Name and description" }, {
        default: E(() => [
          t("div", ni, [
            t("div", oi, [
              t("label", {
                class: "mail-field-label",
                for: h.title
              }, "Name", 8, ri),
              s(a(ve), {
                id: h.title,
                modelValue: e.draft.title,
                "onUpdate:modelValue": g[0] || (g[0] = (S) => e.draft.title = S)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", ui, [
              t("label", {
                class: "mail-field-label",
                for: h.description
              }, "Description", 8, di),
              s(a(ve), {
                id: h.description,
                modelValue: e.draft.description,
                "onUpdate:modelValue": g[1] || (g[1] = (S) => e.draft.description = S)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("p", ci, [
              g[9] || (g[9] = X("Reference ", -1)),
              t("span", vi, b(e.draft.name), 1),
              X(", used to " + b(e.draft.kind === "message" ? "send" : "include") + " it. It cannot change.", 1)
            ])
          ])
        ]),
        _: 1
      }),
      e.draft.kind === "message" ? (l(), i(G, { key: 0 }, [
        t("div", mi, [
          t("label", {
            class: "mail-field-label",
            for: h.base
          }, "Base template", 8, fi),
          t("div", bi, [
            s(Ye, {
              modelValue: e.draft.base,
              "onUpdate:modelValue": g[2] || (g[2] = (S) => e.draft.base = S),
              kind: "base",
              label: "Base template",
              "input-id": h.base,
              class: "mail-base-select"
            }, null, 8, ["modelValue", "input-id"]),
            e.draft.base ? (l(), P(a(D), {
              key: 0,
              text: "",
              label: "Open",
              severity: "secondary",
              onClick: g[3] || (g[3] = (S) => a(u)({ name: "resource", kind: "base", resource: e.draft.base, section: "content" }))
            })) : C("", !0)
          ])
        ]),
        t("div", {
          class: de(["mail-field", { "mail-field-invalid": v.value === "subject" }])
        }, [
          t("span", {
            id: h.face + "-subject",
            class: "mail-field-label"
          }, "Subject", 8, yi),
          t("div", pi, [
            s(a(r), {
              modelValue: e.draft.subject,
              "onUpdate:modelValue": g[4] || (g[4] = (S) => e.draft.subject = S),
              label: "Subject"
            }, null, 8, ["modelValue"])
          ]),
          e.problem && v.value === "subject" ? (l(), P(ha, {
            key: 0,
            problem: e.problem,
            draft: e.draft
          }, null, 8, ["problem", "draft"])) : C("", !0)
        ], 2)
      ], 64)) : C("", !0),
      t("div", {
        class: de(["mail-field", { "mail-field-invalid": e.problem && v.value !== "subject" }])
      }, [
        t("div", hi, [
          s(a(Ve), {
            modelValue: d.value,
            "onUpdate:modelValue": g[5] || (g[5] = (S) => d.value = S),
            options: w,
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
            onClick: g[6] || (g[6] = (S) => y.value?.toggle(S))
          }, {
            icon: E(() => [
              s(a(N), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        t("div", gi, [
          d.value === "html" ? (l(), P(a(r), {
            ref_key: "editor",
            ref: c,
            key: "html",
            modelValue: e.draft.html,
            "onUpdate:modelValue": g[7] || (g[7] = (S) => e.draft.html = S),
            label: o.value
          }, null, 8, ["modelValue", "label"])) : (l(), P(a(r), {
            ref_key: "editor",
            ref: c,
            key: "text",
            modelValue: e.draft.text,
            "onUpdate:modelValue": g[8] || (g[8] = (S) => e.draft.text = S),
            label: o.value
          }, null, 8, ["modelValue", "label"]))
        ]),
        e.problem && v.value !== "subject" ? (l(), P(ha, {
          key: 0,
          problem: e.problem,
          draft: e.draft
        }, null, 8, ["problem", "draft"])) : C("", !0)
      ], 2),
      s(si, {
        ref_key: "inserter",
        ref: y,
        draft: e.draft,
        face: d.value,
        onInsert: k
      }, null, 8, ["draft", "face"])
    ], 8, ii));
  }
}), $i = { class: "mail-value-field" }, wi = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Ba = /* @__PURE__ */ ne({
  __name: "ValueField",
  props: /* @__PURE__ */ va({
    type: {},
    itemType: {},
    label: {},
    disabled: { type: Boolean }
  }, {
    modelValue: { type: [null, Boolean, Number, String, Array, Object] },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ va(["invalid"], ["update:modelValue"]),
  setup(e, { emit: r }) {
    const n = e, u = Fa(e, "modelValue"), h = r, d = (_) => _ === null || ["string", "number", "boolean"].includes(typeof _), w = (_) => _ === void 0 || Array.isArray(_) && _.every(d), c = (_) => _ === void 0 || !!_ && typeof _ == "object" && !Array.isArray(_) && Object.values(_).every((p) => typeof p == "string"), y = f(!1);
    ee(() => n.type, () => {
      y.value = !1;
    });
    const k = B(() => y.value ? "written" : n.type === "array" ? w(u.value) ? "list" : "written" : n.type === "object" ? c(u.value) ? "record" : "written" : n.type), v = B({
      get: () => Array.isArray(u.value) ? u.value.map((_) => _ === null ? "" : String(_)).join(`
`) : "",
      set: (_) => {
        const p = _.split(`
`).map((A) => A.trim()).filter(Boolean), x = n.itemType === "number" || n.itemType === "integer";
        u.value = p.length ? p.map((A) => x && A !== "" && !Number.isNaN(Number(A)) ? Number(A) : A) : void 0;
      }
    }), o = f([]);
    ee(u, (_) => {
      if (k.value !== "record") return;
      const p = _ ?? {};
      JSON.stringify(Object.fromEntries(o.value.filter((x) => x.key).map((x) => [x.key, x.value]))) !== JSON.stringify(p) && (o.value = Object.entries(p).map(([x, A]) => ({ key: x, value: A })));
    }, { immediate: !0 });
    function $() {
      const _ = o.value.filter((p) => p.key.trim());
      u.value = _.length ? Object.fromEntries(_.map((p) => [p.key.trim(), p.value])) : void 0;
    }
    const g = f(""), S = f("");
    ee([u, k], () => {
      k.value === "written" && !S.value && (g.value = u.value === void 0 ? "" : JSON.stringify(u.value, null, 2));
    }, { immediate: !0 });
    function U(_) {
      if (g.value = _, !_.trim()) {
        S.value = "", u.value = void 0;
        return;
      }
      try {
        const p = JSON.parse(_), x = n.type === "array" ? Array.isArray(p) : !!p && typeof p == "object" && !Array.isArray(p);
        S.value = x ? "" : n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.', x && (u.value = p);
      } catch {
        S.value = n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.';
      }
    }
    ee(S, (_) => h("invalid", _), { immediate: !0 });
    const T = [{ label: "Yes", value: !0 }, { label: "No", value: !1 }];
    return (_, p) => (l(), i("div", $i, [
      k.value === "string" ? (l(), P(a(ve), {
        key: 0,
        "model-value": typeof u.value == "string" ? u.value : "",
        "aria-label": e.label,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": p[0] || (p[0] = (x) => u.value = x || void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : k.value === "number" || k.value === "integer" ? (l(), P(a(Bl), {
        key: 1,
        "model-value": typeof u.value == "number" ? u.value : null,
        "aria-label": e.label,
        "max-fraction-digits": k.value === "integer" ? 0 : 6,
        "use-grouping": !1,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": p[1] || (p[1] = (x) => u.value = x ?? void 0)
      }, null, 8, ["model-value", "aria-label", "max-fraction-digits", "disabled"])) : k.value === "boolean" ? (l(), P(a(Ve), {
        key: 2,
        "model-value": typeof u.value == "boolean" ? u.value : null,
        options: T,
        "option-label": "label",
        "option-value": "value",
        "aria-label": e.label,
        disabled: e.disabled,
        "onUpdate:modelValue": p[2] || (p[2] = (x) => u.value = typeof x == "boolean" ? x : void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : k.value === "list" ? (l(), P(a(ba), {
        key: 3,
        modelValue: v.value,
        "onUpdate:modelValue": p[3] || (p[3] = (x) => v.value = x),
        "aria-label": e.label,
        rows: "3",
        "auto-resize": "",
        disabled: e.disabled,
        fluid: "",
        placeholder: "One item per line"
      }, null, 8, ["modelValue", "aria-label", "disabled"])) : k.value === "record" ? (l(), i(G, { key: 4 }, [
        (l(!0), i(G, null, be(o.value, (x, A) => (l(), i("div", {
          key: A,
          class: "mail-value-entry"
        }, [
          s(a(ve), {
            modelValue: x.key,
            "onUpdate:modelValue": [(q) => x.key = q, $],
            "aria-label": e.label + ", name " + (A + 1),
            placeholder: "Name",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(ve), {
            modelValue: x.value,
            "onUpdate:modelValue": [(q) => x.value = q, $],
            "aria-label": e.label + ", value " + (A + 1),
            placeholder: "Value",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(D), {
            text: "",
            severity: "secondary",
            size: "small",
            "aria-label": "Remove " + (x.key || "entry"),
            disabled: e.disabled,
            onClick: (q) => {
              o.value.splice(A, 1), $();
            }
          }, {
            icon: E(() => [
              s(a(N), {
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
          onClick: p[4] || (p[4] = (x) => o.value.push({ key: "", value: "" }))
        }, {
          icon: E(() => [
            s(a(N), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64)) : (l(), i(G, { key: 5 }, [
        s(a(ba), {
          "model-value": g.value,
          "aria-label": e.label,
          rows: "3",
          "auto-resize": "",
          class: "mail-mono-input",
          invalid: !!S.value,
          disabled: e.disabled,
          fluid: "",
          "onUpdate:modelValue": U
        }, null, 8, ["model-value", "aria-label", "invalid", "disabled"]),
        S.value ? (l(), i("small", wi, b(S.value), 1)) : C("", !0)
      ], 64)),
      (e.type === "array" || e.type === "object") && k.value !== "written" ? (l(), P(a(D), {
        key: 6,
        link: "",
        size: "small",
        class: "mail-inline-link",
        label: "Write it as data",
        disabled: e.disabled,
        onClick: p[5] || (p[5] = (x) => y.value = !0)
      }, null, 8, ["disabled"])) : C("", !0)
    ]));
  }
}), _i = ["disabled", "inert"], xi = { class: "mail-sr-only" }, Ci = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Vi = {
  key: 1,
  class: "mail-muted"
}, Si = ["aria-label"], Ti = { class: "mail-variable-grid" }, Ri = { class: "mail-field" }, Ui = { class: "mail-field" }, Li = { class: "mail-field" }, Ai = ["id"], Ii = { class: "mail-variable-check" }, ji = { class: "mail-field" }, Ei = { class: "mail-variable-values" }, Ni = {
  key: 0,
  class: "mail-field"
}, Mi = { class: "mail-field" }, zi = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Oi = /* @__PURE__ */ ne({
  __name: "VariablesEditor",
  props: {
    draft: {},
    label: {},
    problem: {},
    disabled: { type: Boolean }
  },
  emits: ["invalid"],
  setup(e, { emit: r }) {
    const n = e, u = r, h = [
      { value: "string", label: "Text" },
      { value: "number", label: "Number" },
      { value: "integer", label: "Whole number" },
      { value: "boolean", label: "Yes or no" },
      { value: "array", label: "List" },
      { value: "object", label: "Record" }
    ];
    let d = 0;
    function w(S) {
      const U = new Set(S.schema.required ?? []);
      return Object.entries(S.schema.properties).map(([T, _]) => {
        const p = _.items;
        return {
          id: d++,
          name: T,
          schema: _,
          title: typeof _.title == "string" ? _.title : "",
          type: h.some((x) => x.value === _.type) ? _.type : "string",
          itemType: typeof p?.type == "string" ? p.type : void 0,
          required: U.has(T),
          description: typeof _.description == "string" ? _.description : "",
          sample: S.samples[T],
          fallback: _.default,
          valueErrors: { sample: "", fallback: "" }
        };
      });
    }
    const c = f([]);
    c.value = w(n.draft), ee(() => n.draft, (S) => {
      c.value = w(S);
    });
    function y(S, U) {
      if (U === void 0) return !0;
      switch (S.type) {
        case "string":
          return typeof U == "string";
        case "number":
          return typeof U == "number";
        case "integer":
          return typeof U == "number" && Number.isInteger(U);
        case "boolean":
          return typeof U == "boolean";
        case "array":
          return Array.isArray(U);
        default:
          return !!U && typeof U == "object" && !Array.isArray(U);
      }
    }
    function k(S, U) {
      S.type = U, y(S, S.sample) || (S.sample = void 0), y(S, S.fallback) || (S.fallback = void 0);
    }
    const v = B(() => c.value.map((S) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(S.name) ? c.value.some((U) => U !== S && U.name === S.name) ? "Another one has this name." : S.valueErrors.sample || S.valueErrors.fallback || "" : "Use letters, digits and underscores, starting with a letter."));
    ee(v, (S) => u("invalid", S.some(Boolean)), { immediate: !0 }), ee(c, (S) => {
      if (v.value.some(Boolean)) return;
      const U = {}, T = {};
      for (const p of S) {
        const x = { ...p.schema, type: p.type };
        for (const [A, q] of [["title", p.title], ["description", p.description]])
          q ? x[A] = q : delete x[A];
        p.fallback !== void 0 ? x.default = p.fallback : delete x.default, U[p.name] = x, p.sample !== void 0 && (T[p.name] = p.sample);
      }
      const _ = S.filter((p) => p.required).map((p) => p.name);
      n.draft.schema = { ...n.draft.schema, properties: U, required: _.length ? _ : void 0 }, n.draft.samples = T;
    }, { deep: !0 });
    function o() {
      let S = c.value.length + 1;
      for (; c.value.some((U) => U.name === `value_${S}`); ) S++;
      c.value.push({
        id: d++,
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
    const $ = B(() => n.draft.kind === "part"), g = B(() => n.problem && (n.problem.face === "variables" || n.problem.face === "samples") ? `${$t[n.problem.face]}: ${n.problem.engine ?? n.problem.message}` : "");
    return (S, U) => (l(), i("fieldset", {
      class: "mail-variables",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      t("legend", xi, b(e.label), 1),
      g.value ? (l(), i("p", Ci, b(g.value), 1)) : C("", !0),
      c.value.length ? (l(), i("ul", {
        key: 2,
        class: "mail-variable-list",
        "aria-label": e.label
      }, [
        (l(!0), i(G, null, be(c.value, (T, _) => (l(), i("li", {
          key: T.id,
          class: de(["mail-variable-card", { "mail-variable-invalid": v.value[_] }])
        }, [
          t("div", Ti, [
            t("label", Ri, [
              U[0] || (U[0] = t("span", { class: "mail-field-label" }, "Name in templates", -1)),
              s(a(ve), {
                modelValue: T.name,
                "onUpdate:modelValue": (p) => T.name = p,
                class: "mail-mono-input",
                invalid: !!v.value[_] && !T.valueErrors.sample && !T.valueErrors.fallback
              }, null, 8, ["modelValue", "onUpdate:modelValue", "invalid"])
            ]),
            t("label", Ui, [
              U[1] || (U[1] = t("span", { class: "mail-field-label" }, "Label", -1)),
              s(a(ve), {
                modelValue: T.title,
                "onUpdate:modelValue": (p) => T.title = p,
                placeholder: T.name
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            t("div", Li, [
              t("span", {
                id: "type-" + T.id,
                class: "mail-field-label"
              }, "Type", 8, Ai),
              s(a(xa), {
                "model-value": T.type,
                options: h,
                "option-label": "label",
                "option-value": "value",
                "append-to": "self",
                "aria-labelledby": "type-" + T.id,
                "onUpdate:modelValue": (p) => k(T, p)
              }, null, 8, ["model-value", "aria-labelledby", "onUpdate:modelValue"])
            ]),
            t("label", Ii, [
              s(a(ql), {
                modelValue: T.required,
                "onUpdate:modelValue": (p) => T.required = p,
                binary: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              U[2] || (U[2] = t("span", null, "Required", -1))
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-variable-remove",
              "aria-label": "Remove " + T.name,
              title: "Remove " + T.name,
              onClick: (p) => c.value.splice(_, 1)
            }, {
              icon: E(() => [
                s(a(N), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "onClick"])
          ]),
          t("label", ji, [
            U[3] || (U[3] = t("span", { class: "mail-field-label" }, "Description", -1)),
            s(a(ve), {
              modelValue: T.description,
              "onUpdate:modelValue": (p) => T.description = p,
              placeholder: "What senders put here"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          t("div", Ei, [
            $.value ? (l(), i("div", Ni, [
              U[4] || (U[4] = t("span", { class: "mail-field-label" }, "Default", -1)),
              s(Ba, {
                modelValue: T.fallback,
                "onUpdate:modelValue": (p) => T.fallback = p,
                type: T.type,
                "item-type": T.itemType,
                label: "Default of " + T.name,
                onInvalid: (p) => T.valueErrors.fallback = p
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])) : C("", !0),
            t("div", Mi, [
              U[5] || (U[5] = t("span", { class: "mail-field-label" }, "Sample value", -1)),
              s(Ba, {
                modelValue: T.sample,
                "onUpdate:modelValue": (p) => T.sample = p,
                type: T.type,
                "item-type": T.itemType,
                label: "Sample value of " + T.name,
                onInvalid: (p) => T.valueErrors.sample = p
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])
          ]),
          v.value[_] ? (l(), i("small", zi, b(T.name) + ": " + b(v.value[_]), 1)) : C("", !0)
        ], 2))), 128))
      ], 8, Si)) : (l(), i("p", Vi, b(e.draft.title) + " takes no " + b(e.label.toLowerCase()) + " yet.", 1)),
      t("div", null, [
        s(a(D), {
          label: $.value ? "Add input" : "Add variable",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: o
        }, {
          icon: E(() => [
            s(a(N), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label"])
      ])
    ], 8, _i));
  }
}), Pi = { class: "kx-modal-head-icon" }, Di = {
  key: 0,
  class: "kx-modal-head-text"
}, qi = { class: "kx-modal-head-title" }, Bi = {
  key: 0,
  class: "kx-modal-head-sub"
}, Hi = {
  key: 1,
  class: "kx-modal-head-sub"
}, Fi = {
  key: 0,
  class: "mail-form"
}, Ji = { class: "mail-face-bar" }, Wi = {
  key: 0,
  class: "mail-version-subject"
}, Ki = { class: "mail-mono-block" }, Yi = {
  key: 1,
  class: "mail-code-frame mail-code-version"
}, Gi = /* @__PURE__ */ ne({
  __name: "VersionDialog",
  props: {
    revision: {},
    current: {},
    compare: { type: Boolean },
    busy: { type: Boolean },
    included: { type: Boolean }
  },
  emits: ["close", "restore", "reset"],
  setup(e, { emit: r }) {
    const n = ma(() => import("./CodeEditor-CCN_mhSU.js")), u = ma(() => import("./DiffView-CWHbdsJf.js")), h = e, d = r;
    we(() => !!h.revision);
    const w = f("version"), c = f("html");
    ee(() => h.revision, (U) => {
      U && (w.value = h.compare ? "compare" : "version", c.value = "html");
    });
    const y = [{ label: "This version", value: "version" }, { label: "Compare with current", value: "compare" }], k = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], v = B(() => !h.included && h.revision?.version === h.current.revision), o = B(() => {
      const U = h.revision;
      return U ? h.included || U.state === "original" && U.action === "reset" ? `${h.current.title}: the version included with ${h.current.origin_label}` : `${h.current.title}, version ${U.version}` : "";
    }), $ = B(() => h.revision ? c.value === "html" ? h.revision.content.html : h.revision.content.text : ""), g = B(() => c.value === "html" ? h.current.html : h.current.text), S = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (U, T) => (l(), P(a(Se), {
      visible: !!e.revision,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-wide",
      pt: S,
      "aria-label": o.value,
      closable: !1,
      "close-on-escape": !e.busy,
      "onUpdate:visible": T[5] || (T[5] = (_) => {
        _ || d("close");
      })
    }, {
      header: E(() => [
        t("span", Pi, [
          s(a(N), {
            icon: "tabler:history",
            "aria-hidden": "true"
          })
        ]),
        e.revision ? (l(), i("span", Di, [
          t("span", qi, b(o.value), 1),
          e.included ? (l(), i("span", Bi, "Compare it with your customized version, or reset to it.")) : (l(), i("span", Hi, b(a(ka)[e.revision.action]) + " by " + b(a(Te)(e.revision.author_label, e.revision.author)) + " · " + b(a(Ke)(e.revision.created_at)), 1))
        ])) : C("", !0)
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Close",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: T[2] || (T[2] = (_) => d("close"))
        }, null, 8, ["disabled"]),
        e.revision && e.included ? (l(), P(a(D), {
          key: 0,
          label: "Reset to original",
          loading: e.busy,
          onClick: T[3] || (T[3] = (_) => d("reset"))
        }, {
          icon: E(() => [
            s(a(N), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : e.revision && !v.value ? (l(), P(a(D), {
          key: 1,
          label: "Restore this version",
          loading: e.busy,
          onClick: T[4] || (T[4] = (_) => d("restore", e.revision))
        }, {
          icon: E(() => [
            s(a(N), {
              icon: "tabler:restore",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : C("", !0)
      ]),
      default: E(() => [
        e.revision ? (l(), i("div", Fi, [
          t("div", Ji, [
            v.value ? C("", !0) : (l(), P(a(Ve), {
              key: 0,
              modelValue: w.value,
              "onUpdate:modelValue": T[0] || (T[0] = (_) => w.value = _),
              options: y,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Show"
            }, null, 8, ["modelValue"])),
            s(a(Ve), {
              modelValue: c.value,
              "onUpdate:modelValue": T[1] || (T[1] = (_) => c.value = _),
              options: k,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Format"
            }, null, 8, ["modelValue"])
          ]),
          e.revision.content.subject !== void 0 && w.value === "version" ? (l(), i("p", Wi, [
            T[6] || (T[6] = t("span", { class: "mail-muted" }, "Subject", -1)),
            T[7] || (T[7] = X()),
            t("span", Ki, b(e.revision.content.subject), 1)
          ])) : C("", !0),
          w.value === "version" ? (l(), i("div", Yi, [
            (l(), P(a(n), {
              key: c.value,
              "model-value": $.value,
              label: o.value + (c.value === "html" ? ", HTML" : ", plain text"),
              "read-only": ""
            }, null, 8, ["model-value", "label"]))
          ])) : (l(), P(a(u), {
            key: "diff-" + c.value,
            before: $.value,
            after: g.value,
            "before-label": e.included || e.revision.state === "original" && e.revision.action === "reset" ? "Included version" : "Version " + e.revision.version,
            "after-label": "Current version"
          }, null, 8, ["before", "after", "before-label"]))
        ])) : C("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label", "close-on-escape"]));
  }
}), Zi = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, Qi = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Xi = {
  key: 2,
  class: "mail-muted",
  role: "status"
}, en = {
  key: 3,
  class: "mail-history"
}, an = { class: "mail-history-head" }, ln = { class: "mail-history-main" }, tn = { class: "mail-history-title" }, sn = { class: "mail-sub" }, nn = {
  key: 0,
  class: "mail-history-note"
}, on = {
  key: 0,
  class: "mail-history-actions"
}, rn = {
  key: 4,
  class: "mail-more"
}, un = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, dn = /* @__PURE__ */ ne({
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
    return (r, n) => (l(), i(G, null, [
      e.error ? (l(), i("div", Zi, [
        t("span", null, b(e.error), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: n[0] || (n[0] = (u) => r.$emit("retry"))
        })
      ])) : e.loading && !e.revisions.length ? (l(), i("p", Qi, [
        s(a(N), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        n[2] || (n[2] = X("Loading history…", -1))
      ])) : e.revisions.length ? (l(), i("ol", en, [
        (l(!0), i(G, null, be(e.revisions, (u) => (l(), i("li", {
          key: u.seq,
          class: "mail-history-row"
        }, [
          t("div", an, [
            t("div", ln, [
              t("span", tn, [
                X(" Version " + b(u.version) + " · " + b(a(ka)[u.action]) + b(u.restored_from ? " from version " + u.restored_from : "") + " ", 1),
                u.version === e.resource.revision ? (l(), P(a(Ue), {
                  key: 0,
                  severity: "success",
                  value: "Current",
                  class: "kx-tag-sm"
                })) : C("", !0)
              ]),
              t("span", sn, b(a(Te)(u.author_label, u.author)) + " · " + b(a(Ke)(u.created_at)), 1),
              u.note ? (l(), i("span", nn, b(u.note), 1)) : C("", !0)
            ]),
            a(Ya)(u) ? (l(), i("div", on, [
              s(a(D), {
                label: "Show this version",
                disabled: e.busy !== void 0,
                severity: "secondary",
                text: "",
                size: "small",
                onClick: (h) => r.$emit("show", u)
              }, {
                icon: E(() => [
                  s(a(N), {
                    icon: "tabler:eye",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "onClick"]),
              u.version !== e.resource.revision ? (l(), P(a(D), {
                key: 0,
                label: "Restore",
                severity: "secondary",
                outlined: "",
                size: "small",
                loading: e.busy === u.seq,
                disabled: e.busy !== void 0,
                onClick: (h) => r.$emit("restore", u)
              }, {
                icon: E(() => [
                  s(a(N), {
                    icon: "tabler:restore",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["loading", "disabled", "onClick"])) : C("", !0)
            ])) : C("", !0)
          ])
        ]))), 128))
      ])) : (l(), i("p", Xi, b(e.resource.title) + " has not been changed yet. Each saved change is kept here, newest first. ", 1)),
      e.more && e.revisions.length ? (l(), i("div", rn, [
        e.moreError ? (l(), i("span", un, b(e.moreError), 1)) : C("", !0),
        s(a(D), {
          label: e.moreError ? "Retry" : "Show older versions",
          severity: "secondary",
          outlined: "",
          loading: e.loading,
          onClick: n[1] || (n[1] = (u) => r.$emit("more"))
        }, null, 8, ["label", "loading"])
      ])) : C("", !0)
    ], 64));
  }
});
function cn(e, r, n, u) {
  const h = u?.used_by?.messages?.length ?? 0, d = u?.used_by?.recent_senders?.find((y) => y.origin);
  return {
    content: {
      message: { title: "Message", description: "What recipients read." + (d?.origin ? ` Sent recently by “${ra(d.origin)}”.` : "") },
      base: { title: "Layout", description: h ? `The frame around the ${he(h, "message")} that ${h === 1 ? "uses" : "use"} ${n}.` : `The frame around messages that use ${n}.` },
      part: { title: "Content", description: `Shown wherever ${n} is included.` }
    }[e],
    variables: e === "message" ? { title: "Variables", description: "The values a sender provides, with the samples used for previews and tests." } : { title: "Inputs", description: `The values passed to ${n} where it is included, with their defaults.` },
    "used-by": {
      title: "Used by",
      description: e === "message" ? `Who sends ${n}.` : e === "base" ? `Messages that use ${n}.` : `Templates that include ${n}.`
    },
    history: { title: "History", description: `Every saved version of ${n}, newest first.` }
  }[r];
}
function vn(e) {
  return e?.state !== "customized" ? "" : `Customized by ${Te(e.author_label, e.author)} ${jl(e.updated_at)} from the version included with ${e.origin_label}.`;
}
function mn(e) {
  if (!e?.original) return;
  const { kind: r, name: n, title: u, description: h } = e;
  return {
    kind: r,
    name: n,
    seq: 0,
    version: 0,
    action: "reset",
    state: "original",
    author: "",
    created_at: 0,
    content: { kind: r, name: n, title: u, description: h, ...e.original }
  };
}
function fn(e) {
  const r = ke([]), n = f(!1), u = f(""), h = f(""), d = f(), w = _e();
  async function c() {
    const k = w();
    n.value = !0;
    try {
      const v = await se.history(e.value);
      if (!k()) return;
      r.value = v.items, d.value = v.next_cursor, u.value = h.value = "";
    } catch (v) {
      if (!k()) return;
      u.value = ua(v) ? "" : ie(v, "History could not be loaded.");
    } finally {
      k() && (n.value = !1);
    }
  }
  async function y() {
    const k = d.value;
    if (!k || n.value) return;
    const v = w();
    n.value = !0;
    try {
      const o = await se.history(e.value, k);
      if (!v()) return;
      const $ = new Set(r.value.map((g) => g.seq));
      r.value = [...r.value, ...o.items.filter((g) => !$.has(g.seq))], d.value = o.next_cursor, h.value = "";
    } catch (o) {
      v() && (h.value = ie(o, "Older versions could not be loaded."));
    } finally {
      v() && (n.value = !1);
    }
  }
  return { revisions: r, historyLoading: n, historyError: u, historyMoreError: h, historyCursor: d, loadHistory: c, loadOlderHistory: y };
}
const bn = { class: "kx-modal-head-icon mail-head-warn" }, yn = { class: "kx-modal-head-text" }, pn = { class: "kx-modal-head-title" }, hn = { class: "mail-dialog-text" }, gn = {
  key: 0,
  class: "mail-list"
}, ul = /* @__PURE__ */ ne({
  __name: "RefusalDialog",
  props: {
    refusal: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e;
    we(() => !!n.refusal);
    const u = r, h = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    function d(w) {
      u("close"), w();
    }
    return (w, c) => (l(), P(a(Se), {
      visible: !!e.refusal,
      modal: "",
      draggable: !1,
      closable: !1,
      "close-on-escape": "",
      class: "mail-dialog",
      pt: h,
      role: "alertdialog",
      "aria-label": e.refusal?.header,
      "onUpdate:visible": c[1] || (c[1] = (y) => {
        y || u("close");
      })
    }, {
      header: E(() => [
        t("span", bn, [
          s(a(N), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          })
        ]),
        t("span", yn, [
          t("span", pn, b(e.refusal?.header), 1)
        ])
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Close",
          autofocus: "",
          onClick: c[0] || (c[0] = (y) => u("close"))
        })
      ]),
      default: E(() => [
        t("p", hn, b(e.refusal?.message), 1),
        e.refusal?.links.length ? (l(), i("ul", gn, [
          (l(!0), i(G, null, be(e.refusal.links, (y) => (l(), i("li", {
            key: y.label
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (k) => d(y.open)
            }, {
              default: E(() => [
                s(a(N), {
                  icon: y.icon ?? "tabler:mail",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                t("span", null, b(y.label), 1)
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : C("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label"]));
  }
}), kn = { class: "mail-stack" }, $n = {
  key: 0,
  class: "mail-group",
  "aria-labelledby": "used-by-messages"
}, wn = {
  key: 0,
  class: "mail-muted"
}, _n = {
  key: 1,
  class: "mail-list"
}, xn = { key: 1 }, Cn = {
  key: 1,
  class: "mail-group",
  "aria-labelledby": "used-by-recent"
}, Vn = { class: "mail-group-head" }, Sn = {
  key: 0,
  class: "mail-muted"
}, Tn = {
  key: 1,
  class: "mail-list"
}, Rn = { class: "mail-list-main" }, Un = {
  key: 0,
  class: "mail-sub"
}, Ln = { class: "mail-muted" }, An = /* @__PURE__ */ ne({
  __name: "UsedBy",
  props: {
    resource: {}
  },
  setup(e) {
    const r = e, { library: n, go: u, capabilities: h } = pe(), d = B(() => (r.resource.used_by?.messages ?? []).map((c) => ({
      name: c,
      title: n.title("message", c)
    }))), w = B(() => r.resource.used_by?.recent_senders ?? []);
    return (c, y) => (l(), i("div", kn, [
      e.resource.kind === "base" || e.resource.kind === "asset" ? (l(), i("section", $n, [
        y[1] || (y[1] = t("h2", {
          id: "used-by-messages",
          class: "mail-label"
        }, "Messages", -1)),
        d.value.length ? (l(), i("ul", _n, [
          (l(!0), i(G, null, be(d.value, (k) => (l(), i("li", {
            key: k.name
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (v) => a(u)({ name: "resource", kind: "message", resource: k.name, section: "content" })
            }, {
              default: E(() => [
                s(a(N), {
                  icon: a(ye).message,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                k.title === void 0 ? (l(), P(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i("span", xn, b(k.title), 1))
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : (l(), i("p", wn, "No messages " + b(e.resource.kind === "asset" ? "show" : "use") + " " + b(e.resource.title) + ".", 1))
      ])) : e.resource.kind === "message" ? (l(), i("section", Cn, [
        t("div", Vn, [
          y[2] || (y[2] = t("h2", {
            id: "used-by-recent",
            class: "mail-label"
          }, "Sent in the last 30 days", -1)),
          a(h)?.administer_delivery ? (l(), P(a(D), {
            key: 0,
            link: "",
            size: "small",
            class: "mail-inline-link",
            label: "Open in Activity",
            onClick: y[0] || (y[0] = (k) => a(u)({ name: "activity", template: e.resource.name }))
          })) : C("", !0)
        ]),
        w.value.length ? (l(), i("ul", Tn, [
          (l(!0), i(G, null, be(w.value, (k) => (l(), i("li", {
            key: k.sender + (k.origin?.id ?? ""),
            class: "mail-list-row"
          }, [
            s(a(N), {
              icon: k.origin ? "tabler:bolt" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            t("span", Rn, [
              t("span", null, b(a(Te)(k.sender_label, k.sender)), 1),
              k.origin ? (l(), i("span", Un, b(a(ra)(k.origin)), 1)) : C("", !0)
            ]),
            t("span", Ln, b(a(he)(k.count, "message")), 1)
          ]))), 128))
        ])) : (l(), i("p", Sn, "Nobody has sent " + b(e.resource.title) + " recently.", 1))
      ])) : C("", !0)
    ]));
  }
}), In = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, jn = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, En = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Nn = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Mn = {
  key: 1,
  class: "mail-muted mail-blocked",
  role: "status"
}, zn = {
  key: 2,
  class: "mail-muted mail-blocked",
  role: "status"
}, On = {
  key: 3,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Pn = {
  key: 4,
  class: "kx-err mail-error",
  role: "alert"
}, Dn = {
  key: 5,
  class: "kx-notice info mail-block",
  role: "status"
}, qn = {
  key: 6,
  class: "kx-notice mail-customized"
}, Bn = { class: "mail-customized-text" }, Hn = { class: "mail-editor-layout" }, Fn = /* @__PURE__ */ ne({
  __name: "ResourcePage",
  props: {
    kind: {},
    name: {},
    section: {}
  },
  setup(e) {
    const r = e, { library: n, capabilities: u, delivery: h, go: d, create: w, setDirty: c, setTitle: y } = pe(), k = Ga("settings"), v = B(() => ({ kind: r.kind, name: r.name })), o = ke(), $ = f(), g = f(!0), S = f(!1), U = f(!1), T = f(""), _ = f(), p = _e(), x = B(() => !!$.value && !!o.value && !ss($.value, o.value));
    ee(x, (Y) => c(Y), { immediate: !0 }), ta(() => c(!1));
    async function A(Y = {}) {
      const W = p();
      try {
        const Q = await se.get(v.value);
        if (!W()) return;
        const re = Y.keepDraft && x.value;
        if (re && o.value && Q.revision !== o.value.revision) {
          _.value = { revision: Q.revision, by: Te(Q.author_label, Q.author) || "Someone" };
          return;
        }
        o.value = Q, re || ($.value = xe(Q), q.value = void 0), y(Q.title), _.value = void 0, S.value = U.value = !1, T.value = "";
      } catch (Q) {
        if (!W()) return;
        S.value = ua(Q), U.value = We(Q), T.value = S.value || U.value ? "" : ie(Q, "This resource could not be loaded."), S.value && (o.value = void 0, $.value = void 0);
      } finally {
        W() && (g.value = !1);
      }
    }
    const q = f(), { revisions: ae, historyLoading: te, historyError: H, historyMoreError: L, historyCursor: V, loadHistory: O, loadOlderHistory: z } = fn(v);
    async function R() {
      await Promise.all([A({ keepDraft: !0 }), O()]);
    }
    Je(R), Le("mail.library", () => {
      R();
    });
    const m = f(), F = f(""), ce = f(!1), le = f(""), I = f(), j = B(() => o.value?.title ?? r.name), K = B(() => cn(r.kind, r.section, j.value, o.value)), M = B(() => vn(o.value)), J = B(() => mn(o.value)), Z = f(), oe = f(), Ae = f(!1), Ge = B(() => oe.value ?? Z.value);
    ee(() => JSON.stringify($.value), () => {
      oe.value = void 0;
    });
    const vl = B(() => !!Ge.value || Ae.value || !!_.value), Ra = B(() => _.value ? "Discard your changes to load the newer version first." : Ae.value ? "Fix the variables first." : Ge.value ? "Fix the error first." : ""), Ua = f(!1);
    function da(Y, W) {
      Ua.value = ["invalid_config", "from_name_invalid"].includes($e(Y) ?? ""), ce.value = ["mail_revision_conflict", "mail_preview_stale"].includes($e(Y) ?? ""), ce.value && R(), F.value = ie(Y, W);
    }
    function La() {
      if (!o.value) return;
      const Y = !!_.value;
      $.value = xe(o.value), _.value = void 0, oe.value = void 0, q.value = void 0, Y && A();
    }
    const Ie = f(!1), Ze = f(""), Qe = f();
    function ml() {
      Ze.value = "", Qe.value = void 0, Ie.value = !0;
    }
    async function fl(Y) {
      const W = o.value, Q = $.value;
      if (!(!W || !Q || m.value !== void 0)) {
        m.value = "save", Ze.value = F.value = le.value = "", Qe.value = void 0;
        try {
          const re = q.value, ue = re && JSON.stringify(Q) === JSON.stringify({ ...xe(re.content), kind: W.kind, name: W.name }), Re = ue ? await se.restore(v.value, re.seq, W.revision, Y || void 0) : await se.update(Q, W.revision, Y || void 0);
          o.value = { ...W, ...Re }, $.value = xe(o.value), Ie.value = !1, le.value = ue ? `Version ${re.version} from ${Ke(re.created_at)} is now in effect.` : `Saved ${Re.title}.${r.kind === "message" ? "" : " Every message that uses it has the change."}`, q.value = void 0, await R();
        } catch (re) {
          const ue = Fe(re), Re = ue?.resource?.kind === Q.kind && ue.resource.name === Q.name;
          ue?.dependents?.length && !Re ? Qe.value = { names: ue.dependents, reason: ue.reasons?.[0]?.message ?? ue.message } : ue ? (oe.value = ue, Ie.value = !1) : ["mail_revision_conflict", "mail_preview_stale"].includes($e(re) ?? "") ? (Ie.value = !1, await A({ keepDraft: !0 })) : Ze.value = ie(re, `${Q.title} could not be saved.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    async function bl() {
      const Y = o.value;
      if (!(!Y || m.value !== void 0)) {
        m.value = "test", F.value = le.value = "";
        try {
          await se.sendTest(Y.name), le.value = u.value?.administer_delivery ? "The test is queued for delivery to you with the sample values. Activity shows when it is delivered." : "The test is queued for delivery to you with the sample values.";
        } catch (W) {
          da(W, "The test could not be sent.");
        } finally {
          m.value = void 0;
        }
      }
    }
    const Xe = B(() => x.value ? "Save your changes to send a test." : u.value?.send ? h.value && !h.value.configured ? "Mail delivery is not set up yet, so a test cannot be sent." : "" : "Ask an administrator for permission to send mail.");
    async function Aa() {
      const Y = o.value;
      if (!(!Y || m.value !== void 0 || !await Be.confirm({
        header: `Reset ${Y.title} to the original?`,
        message: `Your changes are replaced by the version included with ${Y.origin_label}. They stay in History, so you can restore them.`,
        acceptLabel: "Reset to original",
        rejectLabel: "Cancel"
      }))) {
        m.value = "reset", F.value = le.value = "", ce.value = !1;
        try {
          o.value = await se.reset(v.value, Y.revision), $.value = xe(o.value), le.value = `${Y.title} is back to the original. Your changes are in History.`, await R();
        } catch (Q) {
          da(Q, `${Y.title} could not be reset.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    const Oe = f(), Ia = f(!1), ja = f(!1);
    function Ea(Y, W = !1, Q = !1) {
      Ia.value = W, ja.value = Q, Oe.value = Y;
    }
    async function Na(Y) {
      const W = v.value;
      m.value = Y.seq, F.value = "";
      try {
        const Q = await se.revision(W, Y.seq);
        if (v.value.kind === W.kind && v.value.name === W.name) return Q;
      } catch (Q) {
        v.value.kind === W.kind && v.value.name === W.name && (F.value = ie(Q, "This version could not be loaded."));
      } finally {
        m.value === Y.seq && (m.value = void 0);
      }
    }
    async function yl(Y) {
      const W = await Na(Y);
      W && Ea(W);
    }
    async function Ma(Y) {
      const W = o.value;
      if (!W || m.value !== void 0 || x.value && !await Be.confirm({
        header: `Replace your unsaved changes with version ${Y.version}?`,
        message: "Your unsaved changes to this resource are discarded. The saved version stays as it is until you save.",
        acceptLabel: "Load this version",
        rejectLabel: "Keep my changes"
      })) return;
      const Q = "content" in Y ? Y : await Na(Y);
      if (!Q) return;
      $.value = { ...xe(Q.content), kind: W.kind, name: W.name }, q.value = Q, Oe.value = void 0, F.value = "";
      const re = `Version ${Q.version} is loaded as your draft. Review and save to restore it.`;
      r.section === "content" ? le.value = re : (ca = re, d({ name: "resource", kind: r.kind, resource: r.name, section: "content" }));
    }
    function za(Y, W, Q) {
      const re = Y.kind === "base" ? "use" : "include";
      I.value = {
        header: `${Y.title} is in use`,
        get message() {
          const ue = W.map((Re) => n.title("message", Re) ?? Re);
          return `${he(W.length, "message")} ${W.length === 1 ? re + "s" : re} it: ${ue.join(", ")}. Remove it from ${W.length === 1 ? "that message" : "them"} first.`;
        },
        links: W.map((ue) => ({ get label() {
          return n.title("message", ue) ?? ue;
        }, open: () => d({ name: "resource", kind: "message", resource: ue, section: "content" }) }))
      };
    }
    async function pl() {
      const Y = o.value;
      if (!Y || Y.state !== "created" || m.value !== void 0) return;
      const W = Y.used_by?.messages ?? [];
      if (Y.kind === "base" && W.length) {
        za(Y, W);
        return;
      }
      if (await Be.confirm({
        header: `Delete ${Y.title}?`,
        message: Y.kind === "base" ? "It is not used anywhere. You can't undo this." : "You can't undo this.",
        acceptLabel: `Delete ${ge[Y.kind].toLowerCase()}`,
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) {
        m.value = "delete", F.value = le.value = "";
        try {
          await se.remove(v.value, Y.revision), c(!1), d({ name: "library", section: pa(r.kind) });
        } catch (re) {
          const ue = Fe(re);
          ue?.dependents?.length ? za(Y, ue.dependents) : da(re, `${Y.title} could not be deleted.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    function hl() {
      const Y = o.value;
      Y && w({ kind: r.kind, from: { kind: Y.kind, name: Y.name } });
    }
    const gl = B(() => r.kind === "base" ? o.value?.used_by?.messages : void 0), ea = B(() => m.value === "save");
    A(), ee(() => r.section, (Y) => {
      Y === "history" && !ae.value.length && O();
    }, { immediate: !0 });
    let ca = "";
    return ee(() => r.section, () => {
      le.value = ca, ca = "", F.value = "";
    }), (Y, W) => (l(), i(G, null, [
      S.value ? (l(), P(Ca, {
        key: 0,
        icon: "tabler:file-off",
        title: "This resource no longer exists",
        hint: "It was deleted while you were away.",
        cta: "All " + a(oa)[e.kind].toLowerCase(),
        "cta-icon": "tabler:table",
        onCta: W[0] || (W[0] = (Q) => a(d)({ name: "library", section: a(pa)(e.kind) }))
      }, null, 8, ["cta"])) : U.value ? (l(), i("p", In, [
        s(a(N), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        W[11] || (W[11] = X("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : (l(), i(G, { key: 2 }, [
        s(na, {
          title: K.value.title,
          description: K.value.description
        }, ga({ _: 2 }, [
          o.value ? {
            name: "actions",
            fn: E(() => [
              x.value ? (l(), P(ls, {
                key: 0,
                busy: ea.value,
                "review-disabled": vl.value,
                onDiscard: La,
                onReview: ml
              }, null, 8, ["busy", "review-disabled"])) : (l(), i(G, { key: 1 }, [
                e.kind === "message" ? (l(), P(a(D), {
                  key: 0,
                  label: "Send test to me",
                  severity: "secondary",
                  outlined: "",
                  loading: m.value === "test",
                  disabled: !!Xe.value || m.value !== void 0,
                  title: Xe.value || void 0,
                  onClick: bl
                }, {
                  icon: E(() => [
                    s(a(N), {
                      icon: "tabler:send",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled", "title"])) : C("", !0),
                s(a(D), {
                  label: "Duplicate",
                  severity: "secondary",
                  outlined: "",
                  disabled: m.value !== void 0,
                  onClick: hl
                }, {
                  icon: E(() => [
                    s(a(N), {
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
                  onClick: pl
                }, {
                  icon: E(() => [
                    s(a(N), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : C("", !0)
              ], 64))
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["title", "description"]),
        T.value ? (l(), i("div", jn, [
          t("span", null, b(T.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: W[1] || (W[1] = (Q) => R())
          })
        ])) : g.value ? (l(), i("p", En, [
          s(a(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          X("Loading " + b(j.value) + "…", 1)
        ])) : C("", !0),
        o.value && $.value ? (l(), i(G, { key: 2 }, [
          _.value ? (l(), i("p", Nn, [
            s(a(N), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("span", null, [
              X(b(_.value.by) + " saved " + b(o.value.title) + " while you were editing. Discard your changes to load theirs, or compare first. ", 1),
              s(a(D), {
                link: "",
                size: "small",
                class: "mail-inline-link",
                label: "Discard and load",
                onClick: La
              })
            ])
          ])) : C("", !0),
          x.value && Ra.value && !_.value ? (l(), i("p", Mn, b(Ra.value), 1)) : e.kind === "message" && !x.value && Xe.value ? (l(), i("p", zn, [
            X(b(Xe.value) + " ", 1),
            a(u)?.administer_delivery && a(k) && a(h) && !a(h).configured ? (l(), P(a(D), {
              key: 0,
              link: "",
              size: "small",
              class: "mail-inline-link",
              label: "Open delivery settings",
              onClick: W[2] || (W[2] = (Q) => a(fa)(Q.currentTarget, "/system/settings/mail"))
            })) : C("", !0)
          ])) : C("", !0),
          F.value && ce.value ? (l(), i("p", On, [
            s(a(N), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            X(b(F.value), 1)
          ])) : F.value ? (l(), i("p", Pn, [
            t("span", null, b(F.value), 1),
            Ua.value && a(u)?.administer_delivery && a(k) ? (l(), P(a(D), {
              key: 0,
              label: "Open delivery settings",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: W[3] || (W[3] = (Q) => a(fa)(Q.currentTarget, "/system/settings/mail"))
            })) : C("", !0)
          ])) : C("", !0),
          le.value ? (l(), i("p", Dn, [
            s(a(N), {
              icon: "tabler:circle-check",
              "aria-hidden": "true"
            }),
            X(b(le.value), 1)
          ])) : C("", !0),
          M.value && e.section === "content" ? (l(), i("div", qn, [
            s(a(N), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            t("span", Bn, [
              X(b(M.value), 1),
              x.value ? (l(), i(G, { key: 0 }, [
                X(" Save or discard your changes to reset it.")
              ], 64)) : C("", !0)
            ]),
            J.value ? (l(), P(a(D), {
              key: 0,
              label: "Compare with original",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: W[4] || (W[4] = (Q) => Ea(J.value, !0, !0))
            }, {
              icon: E(() => [
                s(a(N), {
                  icon: "tabler:arrows-diff",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })) : C("", !0),
            s(a(D), {
              label: "Reset to original",
              severity: "secondary",
              outlined: "",
              size: "small",
              loading: m.value === "reset",
              disabled: m.value !== void 0 || x.value,
              onClick: Aa
            }, {
              icon: E(() => [
                s(a(N), {
                  icon: "tabler:arrow-back-up",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["loading", "disabled"])
          ])) : C("", !0),
          Sl(t("div", Hn, [
            s(ki, {
              draft: $.value,
              problem: Ge.value,
              disabled: ea.value
            }, null, 8, ["draft", "problem", "disabled"]),
            s(Ns, {
              draft: $.value,
              messages: gl.value,
              onProblem: W[5] || (W[5] = (Q) => Z.value = Q)
            }, null, 8, ["draft", "messages"])
          ], 512), [
            [Tl, e.section === "content"]
          ]),
          e.section === "variables" ? (l(), P(Oi, {
            key: 7,
            draft: $.value,
            label: K.value.title,
            problem: Ge.value,
            disabled: ea.value,
            onInvalid: W[6] || (W[6] = (Q) => Ae.value = Q)
          }, null, 8, ["draft", "label", "problem", "disabled"])) : e.section === "used-by" ? (l(), P(An, {
            key: 8,
            resource: o.value
          }, null, 8, ["resource"])) : e.section === "history" ? (l(), P(dn, {
            key: 9,
            resource: o.value,
            revisions: a(ae),
            loading: a(te),
            error: a(H),
            busy: typeof m.value == "number" ? m.value : m.value ? -1 : void 0,
            more: !!a(V),
            "more-error": a(L),
            onShow: yl,
            onRestore: Ma,
            onRetry: a(O),
            onMore: a(z)
          }, null, 8, ["resource", "revisions", "loading", "error", "busy", "more", "more-error", "onRetry", "onMore"])) : C("", !0)
        ], 64)) : C("", !0)
      ], 64)),
      o.value && $.value ? (l(), P(Ks, {
        key: 3,
        visible: Ie.value,
        saved: a(xe)(o.value),
        draft: $.value,
        busy: ea.value,
        error: Ze.value,
        dependents: Qe.value,
        "suggested-note": q.value ? `Restore version ${q.value.version}` : void 0,
        onClose: W[7] || (W[7] = (Q) => Ie.value = !1),
        onSave: fl
      }, null, 8, ["visible", "saved", "draft", "busy", "error", "dependents", "suggested-note"])) : C("", !0),
      o.value ? (l(), P(Gi, {
        key: 4,
        revision: Oe.value,
        current: o.value,
        compare: Ia.value,
        included: ja.value,
        busy: typeof m.value == "number" || m.value === "reset",
        onClose: W[8] || (W[8] = (Q) => Oe.value = void 0),
        onRestore: Ma,
        onReset: W[9] || (W[9] = (Q) => {
          Oe.value = void 0, Aa();
        })
      }, null, 8, ["revision", "current", "compare", "included", "busy"])) : C("", !0),
      s(ul, {
        refusal: I.value,
        onClose: W[10] || (W[10] = (Q) => I.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), Ee = /* @__PURE__ */ new Map();
function Jn(e, r) {
  const n = JSON.stringify([e, r]);
  let u = Ee.get(n);
  if (!u) {
    const d = Promise.resolve(Ll.get(`/api/v1/mail/library/asset/${encodeURIComponent(e)}/content`, { responseType: "blob" })).then((c) => c.data instanceof Blob ? URL.createObjectURL(c.data) : void 0, () => {
    });
    u = { readers: 0, url: d }, Ee.set(n, u);
    const w = u;
    d.then((c) => {
      !c && Ee.get(n) === w && Ee.delete(n);
    });
  }
  const h = u;
  return h.readers++, {
    url: h.url,
    release() {
      --h.readers > 0 || (Ee.get(n) === h && Ee.delete(n), h.url.then((d) => {
        d && URL.revokeObjectURL(d);
      }));
    }
  };
}
const Wn = ["src", "alt"], Kn = {
  key: 0,
  "aria-hidden": "true"
}, dl = /* @__PURE__ */ ne({
  __name: "AssetTile",
  props: {
    name: {},
    revision: {},
    asset: {},
    large: { type: Boolean },
    alt: {}
  },
  setup(e) {
    const r = e, n = f();
    ee(() => [r.name, r.revision], async ([h, d], w, c) => {
      n.value = void 0;
      const y = Jn(h, d);
      let k = !0;
      c(() => {
        k = !1, y.release();
      });
      const v = await y.url;
      k && (n.value = v);
    }, { immediate: !0 });
    const u = B(() => r.asset?.content_type?.replace(/^image\//, "").replace("jpeg", "jpg").toUpperCase() ?? "");
    return (h, d) => (l(), i("span", {
      class: de(["mail-asset-tile", { "mail-asset-tile-large": e.large }])
    }, [
      n.value ? (l(), i("img", {
        key: 0,
        src: n.value,
        alt: e.alt ?? ""
      }, null, 8, Wn)) : (l(), i(G, { key: 1 }, [
        s(a(N), {
          icon: "tabler:photo",
          "aria-hidden": "true"
        }),
        u.value ? (l(), i("span", Kn, b(u.value), 1)) : C("", !0)
      ], 64))
    ], 2));
  }
});
function De(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Yn(e, r) {
  return e;
}
function Gn(e, r, n) {
  if (r !== void 0 && !r) return null;
  const u = De(e) ? e : {}, h = [
    u,
    De(u.data) ? u.data : null,
    De(u.payload) ? u.payload : null,
    De(u.detail) ? u.detail : null
  ].filter(Boolean);
  for (const d of h) {
    if (d.event !== "component.meta.changed" && d.event !== "component.deleting" && d.event !== "component.deleted") continue;
    const w = String(d.component_id || ""), c = String(u.topic || d.topic || "");
    if (r === void 0) {
      if (!w && (!c.startsWith("component.") || c === "component.")) continue;
    } else if (w && w !== r || !w && c !== `component.${r}`) continue;
    const y = w || r || c.slice(10);
    return d.event === "component.deleting" && typeof d.deletion_job_id == "string" && d.deletion_job_id ? { event: d.event, component_id: y, deletion_job_id: d.deletion_job_id } : d.event !== "component.meta.changed" ? { event: d.event, component_id: y } : {
      event: "component.meta.changed",
      component_id: y,
      meta: Yn(De(d.meta) ? d.meta : {}),
      deleted: Array.isArray(d.deleted) ? d.deleted.map(String) : []
    };
  }
  return null;
}
function Zn(e, r, n) {
  const u = Gn(e, r);
  return u?.event === "component.meta.changed" ? u : null;
}
function Qn(e, r, n) {
  if (!e) return null;
  const u = Al(`component.${e}`, (h) => {
    const d = Zn(h, e);
    d && r(d);
  });
  return typeof u == "function" ? u : null;
}
class aa extends Error {
}
function Xn(e, r) {
  return new Promise((n, u) => {
    let h = null, d = !1, w = !1, c = !1;
    const y = (o) => {
      c || (c = !0, h?.(), r.removeEventListener("abort", k), o ? u(o) : n());
    }, k = () => y(new aa("cancelled"));
    if (r.aborted) {
      k();
      return;
    }
    r.addEventListener("abort", k);
    async function v() {
      if (!c) {
        if (d) {
          w = !0;
          return;
        }
        d = !0;
        try {
          const o = await Za.state(e);
          o.status === "completed" ? y() : o.status === "error" ? y(new aa(o.error ?? "")) : h || (h = Qn(o.component_id, () => {
            v();
          }), h ? w = !0 : y(new aa("")));
        } catch (o) {
          y(o);
        } finally {
          d = !1, w && !c && (w = !1, v());
        }
      }
    }
    v();
  });
}
const eo = { class: "kx-modal-head-icon" }, ao = { class: "kx-modal-head-text" }, lo = { class: "kx-modal-head-title" }, to = { class: "kx-modal-head-sub" }, so = ["disabled", "inert"], io = ["for"], no = { class: "mail-muted" }, oo = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, ro = {
  key: 0,
  class: "mail-field"
}, uo = ["for"], co = ["for"], vo = ["id"], mo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, fo = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, bo = 1024 * 1024, cl = /* @__PURE__ */ ne({
  __name: "UploadAsset",
  props: {
    visible: { type: Boolean },
    replace: {}
  },
  emits: ["close", "done"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: h, go: d } = pe(), w = { file: fe(), title: fe(), name: fe() };
    we(() => n.visible);
    const c = ["image/png", "image/jpeg", "image/gif"], y = f(), k = f(""), v = f(""), o = f(!1), $ = f(!1), g = f();
    let S = new AbortController();
    sa(() => {
      S.abort();
    });
    const U = f(""), T = f(""), _ = f("");
    ee(() => n.visible, (H) => {
      if (!H) {
        S.abort();
        return;
      }
      S = new AbortController(), y.value = void 0, k.value = n.replace?.title ?? "", v.value = n.replace?.name ?? "", o.value = !1, U.value = T.value = _.value = "";
    }), ee(k, (H) => {
      !n.replace && !o.value && (v.value = Qa(H));
    });
    function p(H) {
      const L = Array.isArray(H.files) ? H.files[0] : H.files;
      if (T.value = "", y.value = void 0, !!L) {
        if (!c.includes(L.type)) {
          T.value = "Use a PNG, JPEG or GIF image.";
          return;
        }
        if (L.size > bo) {
          T.value = "Images must be 1 MB or smaller.";
          return;
        }
        y.value = L, !n.replace && !k.value && (k.value = L.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
      }
    }
    function x() {
      return _.value = "", n.replace ? !0 : (v.value || (_.value = "Enter a reference."), !_.value);
    }
    async function A() {
      if ($.value || !y.value || !k.value.trim() || !x()) return;
      $.value = !0, U.value = "";
      const H = S;
      try {
        g.value = "upload";
        const L = await Za.add(y.value), V = { name: v.value, upload_id: L, title: k.value.trim() }, O = () => n.replace ? se.replaceAsset(V, n.replace.revision) : se.addAsset(V);
        g.value = "save";
        let z;
        try {
          z = await O();
        } catch (R) {
          if ($e(R) !== "upload_still_processing") throw R;
          g.value = "process", await Xn(L, H.signal), g.value = "save", z = await O();
        }
        h.patch("asset", z.name, il(z)), u("done", z), u("close"), n.replace || d({ name: "library", section: "assets", asset: z.name });
      } catch (L) {
        if (H.signal.aborted) return;
        L instanceof aa ? U.value = "The image could not be processed. Try another file, or upload it again." : $e(L) === "mail_revision_conflict" && !n.replace ? _.value = `An image named ${v.value} already exists. Choose another name or replace ${v.value}.` : $e(L) === "invalid_mail_resource" && !n.replace ? _.value = Xa : U.value = ie(L, "The image could not be uploaded.");
      } finally {
        $.value = !1, g.value = void 0;
      }
    }
    const q = B(() => g.value === "upload" ? "Uploading the image…" : g.value === "process" ? "Processing the image…" : g.value === "save" ? "Adding it to the library…" : ""), ae = B(() => n.replace ? `Replace ${n.replace.title}` : "Upload image"), te = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (H, L) => (l(), P(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !$.value || g.value === "process",
      "close-on-escape": !$.value || g.value === "process",
      class: "mail-dialog",
      pt: te,
      "aria-label": ae.value,
      "onUpdate:visible": L[4] || (L[4] = (V) => {
        V || u("close");
      })
    }, {
      header: E(() => [
        t("span", eo, [
          s(a(N), {
            icon: "tabler:photo-up",
            "aria-hidden": "true"
          })
        ]),
        t("span", ao, [
          t("span", lo, b(ae.value), 1),
          t("span", to, b(e.replace ? "Every template that shows it changes at once." : "PNG, JPEG or GIF, up to 1 MB."), 1)
        ])
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: $.value && g.value !== "process",
          onClick: L[3] || (L[3] = (V) => u("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: e.replace ? "Replace image" : "Upload image",
          type: "submit",
          form: "mail-upload",
          loading: $.value,
          disabled: !y.value || !e.replace && !k.value.trim()
        }, null, 8, ["label", "loading", "disabled"])
      ]),
      default: E(() => [
        t("form", {
          id: "mail-upload",
          class: "mail-form",
          onSubmit: Ce(A, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: $.value,
            inert: $.value || void 0
          }, [
            t("div", {
              class: de(["mail-field", { "mail-field-invalid": T.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: w.file
              }, "Image", 8, io),
              s(a(Hl), {
                mode: "basic",
                auto: !1,
                "custom-upload": "",
                accept: "image/png,image/jpeg,image/gif",
                "choose-label": y.value ? "Choose another file" : "Choose file",
                class: "mail-file-row",
                pt: { input: { id: w.file, "aria-label": "Image file" } },
                onSelect: p
              }, {
                chooseicon: E(() => [
                  s(a(N), {
                    icon: "tabler:file-upload",
                    "aria-hidden": "true"
                  })
                ]),
                filelabel: E(() => [
                  t("span", no, b(y.value ? `${y.value.name} · ${a(ia)(y.value.size)}` : "No file chosen"), 1)
                ]),
                _: 1
              }, 8, ["choose-label", "pt"]),
              T.value ? (l(), i("small", oo, b(T.value), 1)) : C("", !0)
            ], 2),
            e.replace ? C("", !0) : (l(), i("div", ro, [
              t("label", {
                class: "mail-field-label",
                for: w.title
              }, "Name", 8, uo),
              s(a(ve), {
                id: w.title,
                modelValue: k.value,
                "onUpdate:modelValue": L[0] || (L[0] = (V) => k.value = V)
              }, null, 8, ["id", "modelValue"])
            ])),
            e.replace ? C("", !0) : (l(), i("div", {
              key: 1,
              class: de(["mail-field", { "mail-field-invalid": _.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: w.name
              }, "Reference", 8, co),
              s(a(ve), {
                id: w.name,
                modelValue: v.value,
                "onUpdate:modelValue": L[1] || (L[1] = (V) => v.value = V),
                class: "mail-mono-input",
                invalid: !!_.value,
                "aria-describedby": w.name + "-hint",
                onInput: L[2] || (L[2] = (V) => o.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: w.name + "-hint",
                class: de(_.value ? "mail-field-error" : "mail-field-hint")
              }, b(_.value || "Templates show it with this name. It cannot change later."), 11, vo)
            ], 2))
          ], 8, so),
          q.value ? (l(), i("p", mo, [
            s(a(N), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            X(b(q.value), 1)
          ])) : C("", !0),
          U.value ? (l(), i("p", fo, b(U.value), 1)) : C("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), yo = { class: "mail-drawer-head" }, po = { class: "mail-drawer-title" }, ho = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, go = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, ko = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, $o = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, wo = {
  key: 1,
  class: "kx-notice info mail-block",
  role: "status"
}, _o = { class: "mail-asset-actions" }, xo = { class: "mail-asset-hero" }, Co = { class: "mail-facts mail-card" }, Vo = { class: "mail-reference" }, So = { class: "mail-mono-block" }, To = {
  class: "mail-group",
  "aria-labelledby": "asset-shown"
}, Ro = {
  key: 0,
  class: "mail-muted"
}, Uo = { class: "mail-list" }, Lo = { key: 1 }, Ao = {
  key: 0,
  class: "mail-asset-context"
}, Io = ["srcdoc", "title"], jo = {
  class: "mail-group",
  "aria-labelledby": "asset-history"
}, Eo = {
  key: 0,
  class: "mail-muted"
}, No = {
  key: 1,
  class: "mail-history"
}, Mo = { class: "mail-history-head" }, zo = { class: "mail-history-main" }, Oo = { class: "mail-history-title" }, Po = { class: "mail-sub" }, Do = {
  key: 2,
  class: "mail-more"
}, qo = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Bo = /* @__PURE__ */ ne({
  __name: "AssetDrawer",
  props: {
    name: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: h, go: d } = pe();
    we(() => !!n.name);
    const w = f();
    ee(() => !!n.name, (le) => {
      le && He(() => w.value?.focus());
    }, { immediate: !0 });
    const c = ke(), y = ke([]), k = ke(), v = f(""), o = f(!1), $ = f(!1), g = f(""), S = f(""), U = f(""), T = f(), _ = f(!1), p = f(!1), x = f(!1), A = f(), q = _e(), ae = f(), te = f(!1), H = f("");
    async function L() {
      const le = n.name, I = ae.value;
      if (!(!le || !I || te.value)) {
        te.value = !0;
        try {
          const j = await se.history({ kind: "asset", name: le }, I);
          if (n.name !== le) return;
          const K = new Set(y.value.map((M) => M.seq));
          y.value = [...y.value, ...j.items.filter((M) => !K.has(M.seq))], ae.value = j.next_cursor, H.value = "";
        } catch (j) {
          H.value = ie(j, "Older versions could not be loaded.");
        } finally {
          te.value = !1;
        }
      }
    }
    async function V() {
      const le = n.name, I = q();
      if (!le) {
        c.value = void 0;
        return;
      }
      o.value = !0;
      try {
        const [j, K] = await Promise.all([se.get({ kind: "asset", name: le }), se.history({ kind: "asset", name: le })]);
        if (!I()) return;
        c.value = j, y.value = K.items, ae.value = K.next_cursor, $.value = !1, g.value = "";
        const M = j.used_by?.messages?.[0];
        v.value = M ?? "";
        const J = M ? await se.preview(M, []) : void 0;
        I() && (k.value = J);
      } catch (j) {
        if (!I()) return;
        $.value = ua(j), g.value = $.value ? "" : ie(j, "This image could not be loaded.");
      } finally {
        I() && (o.value = !1);
      }
    }
    ee(() => n.name, () => {
      _.value = p.value = !1, U.value = S.value = "", V();
    }, { immediate: !0 }), Le("mail.library", () => {
      n.name && V();
    });
    const O = B(() => (c.value?.used_by?.messages ?? []).map((le) => ({ name: le, title: h.title("message", le) })));
    async function z() {
      if (c.value)
        try {
          await navigator.clipboard.writeText(window.location.href), p.value = !0;
        } catch {
          p.value = !1;
        }
    }
    const R = B(() => c.value ? rl(c.value.name) : "");
    async function m() {
      try {
        await navigator.clipboard.writeText(R.value), _.value = !0;
      } catch {
        _.value = !1;
      }
    }
    async function F(le, I) {
      const j = c.value;
      if (!j || T.value !== void 0) return;
      if (le === "delete" && O.value.length) {
        A.value = {
          header: `${j.title} is in use`,
          message: `${he(O.value.length, "message")} ${O.value.length === 1 ? "shows" : "show"} it: ${O.value.map((M) => M.title ?? M.name).join(", ")}. Remove it from ${O.value.length === 1 ? "that message" : "them"} first.`,
          links: O.value.map((M) => ({ label: M.title ?? M.name, open: () => d({ name: "resource", kind: "message", resource: M.name, section: "content" }) }))
        };
        return;
      }
      const K = {
        reset: { header: `Reset ${j.title} to the original?`, message: `The image included with ${j.origin_label} is shown again everywhere. Your image stays in History.`, accept: "Reset to original" },
        delete: { header: `Delete ${j.title}?`, message: "No message shows it. You can't undo this.", accept: "Delete image" },
        restore: { header: `Restore version ${I?.version} of ${j.title}?`, message: "Every template that shows it changes at once. The current image stays in History.", accept: "Restore this version" }
      }[le];
      if (await Be.confirm({ header: K.header, message: K.message, acceptLabel: K.accept, rejectLabel: "Cancel", ...le === "delete" ? { acceptClass: "p-button-danger" } : {} })) {
        T.value = I ? I.seq : le, S.value = U.value = "";
        try {
          if (le === "delete") {
            await se.remove({ kind: "asset", name: j.name }, j.revision), u("close");
            return;
          }
          c.value = le === "reset" ? await se.reset({ kind: "asset", name: j.name }, j.revision) : await se.restore({ kind: "asset", name: j.name }, I.seq, j.revision), U.value = le === "reset" ? `${j.title} is back to the original.` : `Version ${I.version} is shown again everywhere.`, await V();
        } catch (M) {
          const J = Fe(M);
          if (J?.dependents?.length || J?.references?.length) {
            const Z = [...(J.references ?? []).filter((oe) => oe.kind !== "asset")];
            for (const oe of J.dependents ?? []) Z.some((Ae) => Ae.kind === "message" && Ae.name === oe) || Z.push({ kind: "message", name: oe });
            A.value = {
              header: `${j.title} is in use`,
              message: `${he(Z.length, "template")} ${Z.length === 1 ? "names" : "name"} ${j.title}, in the current version or one kept in History. Remove it from ${Z.length === 1 ? "that template" : "them"} first.`,
              links: Z.map((oe) => ({
                get label() {
                  return h.title(oe.kind, oe.name) ?? oe.name;
                },
                icon: ye[oe.kind],
                open: () => d(oe.kind === "asset" ? { name: "library", section: "assets", asset: oe.name } : { name: "resource", kind: oe.kind, resource: oe.name, section: "content" })
              }))
            };
          } else
            S.value = $e(M) === "mail_revision_conflict" ? "Someone changed this image while you were looking at it. The latest version is shown now; try again." : ie(M, "The image could not be changed."), $e(M) === "mail_revision_conflict" && V();
        } finally {
          T.value = void 0;
        }
      }
    }
    const ce = B(() => k.value?.html ? Sa(k.value.html, k.value.inline_assets) : "");
    return (le, I) => (l(), i(G, null, [
      s(a(ll), {
        visible: !!e.name,
        position: "right",
        modal: !0,
        dismissable: T.value === void 0,
        "show-close-icon": !1,
        class: "mail-drawer",
        pt: { root: { style: "width: min(560px, 92vw)" } },
        "aria-label": "Image details",
        "onUpdate:visible": I[5] || (I[5] = (j) => {
          j || u("close");
        })
      }, {
        default: E(() => [
          t("div", {
            ref_key: "drawer",
            ref: w,
            class: "mail-drawer-body",
            tabindex: "-1"
          }, [
            t("header", yo, [
              t("div", po, [
                c.value?.state === "customized" ? (l(), P(a(Ue), {
                  key: 0,
                  severity: "info",
                  value: "Replaced",
                  class: "kx-tag-sm"
                })) : C("", !0),
                t("h2", null, b(c.value?.title ?? "Image"), 1)
              ]),
              s(a(D), {
                text: "",
                severity: "secondary",
                disabled: !c.value,
                "aria-label": p.value ? "Link copied" : "Copy link",
                title: p.value ? "Link copied" : "Copy link",
                onClick: z
              }, {
                icon: E(() => [
                  s(a(N), {
                    icon: p.value ? "tabler:check" : "tabler:link",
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
                disabled: T.value !== void 0,
                onClick: I[0] || (I[0] = (j) => u("close"))
              }, {
                icon: E(() => [
                  s(a(N), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            o.value && !c.value ? (l(), i("p", ho, [
              s(a(N), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              I[9] || (I[9] = X("Loading image…", -1))
            ])) : $.value ? (l(), i("p", go, [
              s(a(N), {
                icon: "tabler:photo-off",
                "aria-hidden": "true"
              }),
              I[10] || (I[10] = X("This image no longer exists. It was deleted while you were away.", -1))
            ])) : g.value ? (l(), i("div", ko, [
              t("span", null, b(g.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: I[1] || (I[1] = (j) => V())
              })
            ])) : C("", !0),
            c.value ? (l(), i(G, { key: 3 }, [
              S.value ? (l(), i("p", $o, [
                s(a(N), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                X(b(S.value), 1)
              ])) : C("", !0),
              U.value ? (l(), i("p", wo, [
                s(a(N), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                X(b(U.value), 1)
              ])) : C("", !0),
              t("div", _o, [
                s(a(D), {
                  label: "Replace",
                  disabled: T.value !== void 0,
                  onClick: I[2] || (I[2] = (j) => x.value = !0)
                }, {
                  icon: E(() => [
                    s(a(N), {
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
                  loading: T.value === "reset",
                  disabled: T.value !== void 0,
                  onClick: I[3] || (I[3] = (j) => F("reset"))
                }, {
                  icon: E(() => [
                    s(a(N), {
                      icon: "tabler:arrow-back-up",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : C("", !0),
                c.value.state === "created" ? (l(), P(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: T.value === "delete",
                  disabled: T.value !== void 0,
                  onClick: I[4] || (I[4] = (j) => F("delete"))
                }, {
                  icon: E(() => [
                    s(a(N), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : C("", !0)
              ]),
              t("div", xo, [
                s(dl, {
                  name: c.value.name,
                  revision: c.value.revision,
                  asset: c.value.asset,
                  large: "",
                  alt: c.value.title
                }, null, 8, ["name", "revision", "asset", "alt"])
              ]),
              t("dl", Co, [
                I[11] || (I[11] = t("dt", null, "Reference", -1)),
                t("dd", Vo, [
                  t("span", So, b(R.value), 1),
                  s(a(D), {
                    text: "",
                    severity: "secondary",
                    size: "small",
                    "aria-label": _.value ? "Reference copied" : "Copy reference",
                    title: _.value ? "Reference copied" : "Copy reference",
                    onClick: m
                  }, {
                    icon: E(() => [
                      s(a(N), {
                        icon: _.value ? "tabler:check" : "tabler:copy",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "title"])
                ]),
                I[12] || (I[12] = t("dt", null, "File", -1)),
                t("dd", null, b(c.value.asset?.filename) + " · " + b(a(ia)(c.value.asset?.size)), 1),
                I[13] || (I[13] = t("dt", null, "Source", -1)),
                t("dd", null, [
                  s(Ta, { resource: c.value }, null, 8, ["resource"])
                ])
              ]),
              t("section", To, [
                I[14] || (I[14] = t("h3", {
                  id: "asset-shown",
                  class: "mail-label"
                }, "Shown in", -1)),
                O.value.length ? (l(), i(G, { key: 1 }, [
                  t("ul", Uo, [
                    (l(!0), i(G, null, be(O.value, (j) => (l(), i("li", {
                      key: j.name
                    }, [
                      s(a(D), {
                        text: "",
                        severity: "secondary",
                        class: "mail-row-link",
                        onClick: (K) => a(d)({ name: "resource", kind: "message", resource: j.name, section: "content" })
                      }, {
                        default: E(() => [
                          s(a(N), {
                            icon: a(ye).message,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          j.title === void 0 ? (l(), P(a(ze), {
                            key: 0,
                            width: "8rem",
                            height: "1rem"
                          })) : (l(), i("span", Lo, b(j.title), 1))
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]))), 128))
                  ]),
                  ce.value ? (l(), i("div", Ao, [
                    t("iframe", {
                      sandbox: "",
                      srcdoc: ce.value,
                      title: "How " + c.value.title + " looks in " + (a(h).title("message", v.value) ?? "")
                    }, null, 8, Io)
                  ])) : C("", !0)
                ], 64)) : (l(), i("p", Ro, "No message shows " + b(c.value.title) + " with its sample values.", 1))
              ]),
              t("section", jo, [
                I[15] || (I[15] = t("h3", {
                  id: "asset-history",
                  class: "mail-label"
                }, "History", -1)),
                y.value.length ? (l(), i("ol", No, [
                  (l(!0), i(G, null, be(y.value, (j) => (l(), i("li", {
                    key: j.seq,
                    class: "mail-history-row"
                  }, [
                    t("div", Mo, [
                      t("div", zo, [
                        t("span", Oo, [
                          X("Version " + b(j.version) + " · " + b(a(ka)[j.action]) + " ", 1),
                          j.version === c.value.revision ? (l(), P(a(Ue), {
                            key: 0,
                            severity: "success",
                            value: "Current",
                            class: "kx-tag-sm"
                          })) : C("", !0)
                        ]),
                        t("span", Po, b(a(Te)(j.author_label, j.author)) + " · " + b(a(Ke)(j.created_at)), 1)
                      ]),
                      a(Ya)(j) && j.version !== c.value.revision ? (l(), P(a(D), {
                        key: 0,
                        label: "Restore",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        loading: T.value === j.seq,
                        disabled: T.value !== void 0,
                        onClick: (K) => F("restore", j)
                      }, {
                        icon: E(() => [
                          s(a(N), {
                            icon: "tabler:restore",
                            "aria-hidden": "true"
                          })
                        ]),
                        _: 1
                      }, 8, ["loading", "disabled", "onClick"])) : C("", !0)
                    ])
                  ]))), 128))
                ])) : (l(), i("p", Eo, b(c.value.title) + " has not been replaced.", 1)),
                ae.value ? (l(), i("div", Do, [
                  H.value ? (l(), i("span", qo, b(H.value), 1)) : C("", !0),
                  s(a(D), {
                    label: H.value ? "Retry" : "Show older versions",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    loading: te.value,
                    onClick: L
                  }, null, 8, ["label", "loading"])
                ])) : C("", !0)
              ])
            ], 64)) : C("", !0)
          ], 512)
        ]),
        _: 1
      }, 8, ["visible", "dismissable"]),
      c.value ? (l(), P(cl, {
        key: 0,
        visible: x.value,
        replace: c.value,
        onClose: I[6] || (I[6] = (j) => x.value = !1),
        onDone: I[7] || (I[7] = (j) => V())
      }, null, 8, ["visible", "replace"])) : C("", !0),
      s(ul, {
        refusal: A.value,
        onClose: I[8] || (I[8] = (j) => A.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), Ho = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Fo = {
  key: 1,
  class: "kx-err mail-error",
  role: "alert"
}, Jo = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Wo = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, Ko = { class: "mail-toolbar" }, Yo = {
  class: "mail-count",
  role: "status"
}, Go = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, Zo = { class: "mail-sub" }, Qo = { class: "mail-mono-block" }, Xo = { class: "mail-muted" }, er = { class: "mail-muted" }, ar = {
  key: 2,
  class: "mail-more"
}, lr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, tr = /* @__PURE__ */ ne({
  __name: "AssetsPage",
  props: {
    asset: {}
  },
  setup(e) {
    const r = e, { go: n, upload: u } = pe(), h = f(""), d = f("");
    let w;
    ee(h, (H) => {
      clearTimeout(w), w = setTimeout(() => {
        d.value = H.trim();
      }, 250);
    }), sa(() => {
      clearTimeout(w);
    });
    const c = ke([]), y = f(), k = f(), v = f(!0), o = f(!1), $ = f(!1), g = f(!1), S = f(""), U = f(""), T = f(""), _ = _e();
    async function p(H = !1) {
      const L = _();
      v.value = !0;
      try {
        const V = await se.page({ kind: "asset", q: d.value || void 0, limit: ya });
        if (!L()) return;
        c.value = V.items, y.value = V.next_cursor, k.value = V.total, S.value = U.value = T.value = "", $.value = !1, o.value = !0;
      } catch (V) {
        if (!L()) return;
        $.value = We(V);
        const O = $.value ? "" : ie(V, "Images could not be loaded.");
        H && o.value && !$.value ? U.value = O : S.value = O;
      } finally {
        L() && (v.value = !1);
      }
    }
    async function x() {
      if (v.value || !y.value || g.value) return;
      const H = _();
      g.value = !0;
      try {
        const L = await se.page({ kind: "asset", q: d.value || void 0, limit: ya, cursor: y.value });
        if (!H()) return;
        const V = new Set(c.value.map((O) => O.name));
        c.value = [...c.value, ...L.items.filter((O) => !V.has(O.name))], y.value = L.next_cursor, T.value = "";
      } catch (L) {
        H() && (T.value = ie(L, "More images could not be loaded."));
      } finally {
        g.value = !1;
      }
    }
    ee(d, () => {
      p();
    }), Je(() => p(o.value)), Le("mail.library", () => {
      p(o.value);
    });
    function A(H) {
      const L = H.used_by?.messages;
      return L ? he(L, "message") : "—";
    }
    const q = B(() => {
      const H = k.value ?? c.value.length;
      return c.value.length < H ? `${c.value.length} of ${he(H, "image")}` : he(H, "image");
    });
    function ae(H) {
      const L = H.asset;
      return L ? ia(L.size) : "";
    }
    function te(H) {
      n({ name: "library", section: "assets", asset: H.name });
    }
    return (H, L) => (l(), i(G, null, [
      s(na, {
        title: "Images",
        description: "Images that templates show inline. Replace one and every template that uses it changes."
      }, {
        actions: E(() => [
          s(a(D), {
            label: "Upload image",
            onClick: L[0] || (L[0] = (V) => a(u)())
          }, {
            icon: E(() => [
              s(a(N), {
                icon: "tabler:upload",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      $.value ? (l(), i("p", Ho, [
        s(a(N), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        L[7] || (L[7] = X("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : S.value ? (l(), i("div", Fo, [
        t("span", null, b(S.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: L[1] || (L[1] = (V) => p())
        })
      ])) : C("", !0),
      U.value ? (l(), i("div", Jo, [
        t("span", null, b(U.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: L[2] || (L[2] = (V) => p(!0))
        })
      ])) : v.value && !o.value ? (l(), i("p", Wo, [
        s(a(N), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        L[8] || (L[8] = X("Loading images…", -1))
      ])) : o.value && !c.value.length && !d.value ? (l(), P(Ca, {
        key: 4,
        icon: "tabler:photo",
        title: "No images yet",
        hint: "Upload a logo or picture to show it in email. Replace it later and every template changes.",
        cta: "Upload image",
        "cta-icon": "tabler:upload",
        onCta: L[3] || (L[3] = (V) => a(u)())
      })) : o.value ? (l(), i(G, { key: 5 }, [
        t("div", Ko, [
          s(a(wa), { class: "mail-search" }, {
            default: E(() => [
              s(a(_a), null, {
                default: E(() => [
                  s(a(N), {
                    icon: "tabler:search",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: h.value,
                "onUpdate:modelValue": L[4] || (L[4] = (V) => h.value = V),
                fluid: "",
                type: "search",
                "aria-label": "Search images",
                placeholder: "Search images…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          t("span", Yo, b(q.value), 1)
        ]),
        c.value.length ? (l(), P(a($a), {
          key: 1,
          value: c.value,
          "data-key": "name",
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": "Images" } },
          onRowClick: L[5] || (L[5] = (V) => te(V.data))
        }, {
          default: E(() => [
            s(a(me), {
              header: "Image",
              "header-class": "mail-col-thumb",
              "body-class": "mail-col-thumb"
            }, {
              body: E(({ data: V }) => [
                s(dl, {
                  name: V.name,
                  revision: V.revision,
                  asset: V.asset
                }, null, 8, ["name", "revision", "asset"])
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: E(({ data: V }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: V.title,
                  onClick: Ce((O) => te(V), ["stop"])
                }, null, 8, ["label", "onClick"]),
                t("span", Zo, [
                  t("span", Qo, b(V.name), 1),
                  V.asset?.filename ? (l(), i(G, { key: 0 }, [
                    X(" · " + b(V.asset.filename), 1)
                  ], 64)) : C("", !0)
                ])
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Size",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: E(({ data: V }) => [
                t("span", Xo, b(ae(V)), 1)
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: E(({ data: V }) => [
                t("span", null, b(A(V)), 1)
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: E(({ data: V }) => [
                s(Ta, { resource: V }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: E(({ data: V }) => [
                t("span", er, b(V.state === "original" ? "—" : a(Wa)(V.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : (l(), i("p", Go, "Nothing matches. Try another name.")),
        y.value ? (l(), i("div", ar, [
          T.value ? (l(), i("span", lr, b(T.value), 1)) : C("", !0),
          s(a(D), {
            label: T.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: g.value,
            disabled: v.value,
            onClick: x
          }, null, 8, ["label", "loading", "disabled"])
        ])) : C("", !0)
      ], 64)) : C("", !0),
      s(Bo, {
        name: r.asset,
        onClose: L[6] || (L[6] = (V) => a(n)({ name: "library", section: "assets" }))
      }, null, 8, ["name"])
    ], 64));
  }
}), sr = { class: "kx-modal-head-icon" }, ir = { class: "kx-modal-head-text" }, nr = { class: "kx-modal-head-title" }, or = { class: "kx-modal-head-sub" }, rr = ["id"], ur = ["disabled", "inert"], dr = {
  key: 0,
  class: "mail-field"
}, cr = {
  key: 1,
  class: "mail-field"
}, vr = ["for"], mr = { class: "mail-field" }, fr = ["for"], br = ["for"], yr = ["id"], pr = { class: "mail-field" }, hr = ["for"], gr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ne = "\0blank", kr = /* @__PURE__ */ ne({
  __name: "CreateResource",
  props: {
    visible: { type: Boolean },
    intent: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: h, go: d } = pe(), w = f("message"), c = f(""), y = f(""), k = f(""), v = f(""), o = f(!1), $ = f(!1), g = f(""), S = f(""), U = { title: fe(), reference: fe(), description: fe(), source: fe(), hint: fe() }, T = ["message", "base", "part"].map((V) => ({ value: V, label: ge[V] })), _ = B(() => !!n.intent.from), p = [{ value: Ne, label: "Blank" }], x = B(() => !!c.value);
    function A(V) {
      if (c.value = V ?? "", !V || V === Ne) return;
      const O = h.find(w.value, V);
      O && (v.value = O.description, n.intent.from && (y.value = `${O.title} copy`, o.value = !1));
    }
    ee(() => n.visible, async (V) => {
      if (V)
        if (w.value = n.intent.from?.kind ?? n.intent.kind ?? "message", y.value = k.value = v.value = c.value = "", g.value = S.value = "", o.value = !1, n.intent.from) {
          const O = n.intent.from;
          c.value = O.name;
          try {
            await h.search(O.kind, void 0, [O.name]);
          } catch (z) {
            g.value = ie(z, "The resource to copy could not be read.");
          }
          n.visible && A(O.name);
        } else
          c.value = Ne;
    }, { immediate: !0 }), ee(w, () => {
      n.intent.from || (c.value = Ne, v.value = "");
    }), we(() => n.visible), ee(y, (V) => {
      o.value || (k.value = Qa(V));
    });
    const q = B(() => w.value === "message" ? "Workflows, automations and agents use this to send the message. It cannot change later." : "Templates use this to include it. It cannot change later.");
    function ae() {
      return S.value = "", k.value || (S.value = "Enter a reference."), !S.value;
    }
    async function te() {
      if (!($.value || !y.value.trim() || !x.value || !ae())) {
        $.value = !0, g.value = "";
        try {
          const V = c.value === Ne ? await se.create(is(w.value, k.value, y.value.trim(), v.value.trim())) : await se.copy({
            kind: w.value,
            name: k.value,
            title: y.value.trim(),
            description: v.value.trim(),
            from: { kind: w.value, name: c.value }
          });
          h.patch(V.kind, V.name, il(V)), u("close"), d({ name: "resource", kind: V.kind, resource: V.name, section: "content" });
        } catch (V) {
          $e(V) === "mail_revision_conflict" ? S.value = `A ${ge[w.value].toLowerCase()} with this reference already exists. Choose another.` : $e(V) === "invalid_mail_resource" ? S.value = Xa : g.value = ie(V, "The resource could not be created.");
        } finally {
          $.value = !1;
        }
      }
    }
    const H = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } }, L = B(() => n.intent.from ? `Duplicate ${h.title(n.intent.from.kind, n.intent.from.name) ?? ""}`.trim() : `New ${ge[w.value].toLowerCase()}`);
    return (V, O) => (l(), P(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !$.value,
      "close-on-escape": !$.value,
      class: "mail-dialog",
      pt: H,
      "aria-label": L.value,
      "onUpdate:visible": O[6] || (O[6] = (z) => {
        z || u("close");
      })
    }, {
      header: E(() => [
        t("span", sr, [
          s(a(N), {
            icon: a(ye)[w.value],
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        t("span", ir, [
          t("span", nr, b(L.value), 1),
          t("span", or, b(c.value === Ne ? "It starts empty and opens in the editor." : "It starts as a copy and is yours to change."), 1)
        ])
      ]),
      footer: E(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: $.value,
          onClick: O[5] || (O[5] = (z) => u("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Create " + a(ge)[w.value].toLowerCase(),
          type: "submit",
          form: U.hint,
          loading: $.value,
          disabled: !y.value.trim() || !x.value
        }, null, 8, ["label", "form", "loading", "disabled"])
      ]),
      default: E(() => [
        t("form", {
          id: U.hint,
          class: "mail-form",
          onSubmit: Ce(te, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: $.value,
            inert: $.value || void 0
          }, [
            _.value ? C("", !0) : (l(), i("div", dr, [
              O[7] || (O[7] = t("span", { class: "mail-field-label" }, "Kind", -1)),
              s(a(Ve), {
                modelValue: w.value,
                "onUpdate:modelValue": O[0] || (O[0] = (z) => w.value = z),
                options: a(T),
                "option-label": "label",
                "option-value": "value",
                "allow-empty": !1,
                "aria-label": "Kind"
              }, null, 8, ["modelValue", "options"])
            ])),
            _.value ? C("", !0) : (l(), i("div", cr, [
              t("label", {
                class: "mail-field-label",
                for: U.source
              }, "Start from", 8, vr),
              s(Ye, {
                "model-value": c.value,
                kind: w.value,
                label: "Start from",
                "input-id": U.source,
                extra: p,
                placeholder: "Choose a resource…",
                "onUpdate:modelValue": A
              }, null, 8, ["model-value", "kind", "input-id"])
            ])),
            t("div", mr, [
              t("label", {
                class: "mail-field-label",
                for: U.title
              }, "Name", 8, fr),
              s(a(ve), {
                id: U.title,
                modelValue: y.value,
                "onUpdate:modelValue": O[1] || (O[1] = (z) => y.value = z),
                autofocus: "",
                required: ""
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", {
              class: de(["mail-field", { "mail-field-invalid": S.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: U.reference
              }, "Reference", 8, br),
              s(a(ve), {
                id: U.reference,
                modelValue: k.value,
                "onUpdate:modelValue": O[2] || (O[2] = (z) => k.value = z),
                class: "mail-mono-input",
                invalid: !!S.value,
                "aria-describedby": U.reference + "-hint",
                onInput: O[3] || (O[3] = (z) => o.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: U.reference + "-hint",
                class: de(S.value ? "mail-field-error" : "mail-field-hint")
              }, b(S.value || q.value), 11, yr)
            ], 2),
            t("div", pr, [
              t("label", {
                class: "mail-field-label",
                for: U.description
              }, "Description", 8, hr),
              s(a(ba), {
                id: U.description,
                modelValue: v.value,
                "onUpdate:modelValue": O[4] || (O[4] = (z) => v.value = z),
                rows: "2",
                "auto-resize": ""
              }, null, 8, ["id", "modelValue"])
            ])
          ], 8, ur),
          g.value ? (l(), i("p", gr, b(g.value), 1)) : C("", !0)
        ], 40, rr)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), $r = { class: "mail-drawer-head" }, wr = { class: "mail-drawer-title" }, _r = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, xr = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Cr = {
  key: 2,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Vr = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Sr = {
  key: 0,
  class: "kx-notice error mail-failure"
}, Tr = { class: "mail-failure-body" }, Rr = { key: 0 }, Ur = { key: 1 }, Lr = {
  key: 2,
  class: "mail-failure-done",
  role: "status"
}, Ar = {
  key: 3,
  class: "mail-sub"
}, Ir = {
  key: 4,
  class: "mail-field-error",
  role: "alert"
}, jr = {
  key: 5,
  class: "mail-failure-actions"
}, Er = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Nr = { class: "mail-facts mail-card" }, Mr = { key: 2 }, zr = {
  key: 0,
  class: "mail-sub"
}, Or = {
  class: "mail-group",
  "aria-labelledby": "message-history"
}, Pr = { class: "mail-timeline" }, Dr = { class: "mail-muted" }, qr = { class: "mail-facts" }, Br = { class: "mail-mono-block" }, Hr = /* @__PURE__ */ ne({
  __name: "MessageDrawer",
  props: {
    messageId: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: h, go: d, capabilities: w, delivery: c } = pe(), y = Ga("settings");
    we(() => !!n.messageId);
    const k = f();
    ee(() => !!n.messageId, (R) => {
      R && He(() => k.value?.focus());
    }, { immediate: !0 });
    const v = B(() => {
      const R = o.value?.last_error;
      if (!R) return;
      const m = c.value?.driver && c.value.driver.id === o.value?.driver_id ? c.value.driver.label : "The delivery service";
      return (w.value?.administer_delivery ? El(R.code, m) : void 0) ?? { lead: "", next: R.message };
    }), o = ke(), $ = f(!1), g = f(!1), S = f(!1), U = f(""), T = f(""), _ = f(!1), p = f(), x = f(!1), A = _e();
    async function q() {
      const R = n.messageId, m = A();
      if (!R) {
        o.value = void 0;
        return;
      }
      $.value = !0;
      try {
        const F = await la.get(R);
        if (!m()) return;
        o.value = F, U.value = "", g.value = S.value = !1;
      } catch (F) {
        if (!m()) return;
        o.value = void 0, g.value = ua(F), S.value = We(F), U.value = g.value || S.value ? "" : ie(F, "This message could not be loaded.");
      } finally {
        m() && ($.value = !1);
      }
    }
    ee(() => n.messageId, (R) => {
      p.value = void 0, T.value = "", x.value = !1, R !== o.value?.message_id && (o.value = void 0), q();
    }, { immediate: !0 }), Le("mail.activity", () => {
      n.messageId && q();
    });
    async function ae() {
      const R = o.value;
      if (!(!R || _.value)) {
        _.value = !0, T.value = "";
        try {
          p.value = await la.resend(R.message_id);
        } catch (m) {
          T.value = ie(m, "The message could not be sent again.");
        } finally {
          _.value = !1;
        }
      }
    }
    async function te() {
      if (o.value)
        try {
          await navigator.clipboard.writeText(window.location.href), x.value = !0;
        } catch {
          x.value = !1;
        }
    }
    const H = B(() => {
      const R = o.value?.template;
      return R ? w.value?.edit_library ? h.title("message", R) : R : "";
    }), L = B(() => w.value?.edit_library && !!o.value?.template && h.exists("message", o.value.template) === !0), V = B(() => {
      const R = o.value;
      if (!R) return [];
      const m = [{ label: "Accepted for delivery", at: R.created_at }];
      return R.status === "queued" && R.next_attempt_at && m.push({ label: R.attempts ? `Attempt ${R.attempts} did not go through; trying again` : "Next delivery attempt", at: R.next_attempt_at }), R.sent_at ? m.push({ label: R.attempts > 1 ? `Sent after ${R.attempts} attempts` : "Sent", at: R.sent_at }) : R.status === "failed" && R.finished_at && m.push({ label: R.attempts > 1 ? `Failed after ${R.attempts} attempts` : "Failed", at: R.finished_at }), m;
    }), O = B(() => (o.value?.attachments ?? []).map((R) => R.filename || "Attachment")), z = B(() => {
      const R = o.value;
      return R ? [
        { label: "Message ID", value: R.message_id },
        { label: "Delivery service", value: w.value?.administer_delivery ? R.driver_id : void 0 },
        { label: "Service message ID", value: R.provider_message_id },
        { label: "Error code", value: R.last_error?.code },
        { label: "Service response", value: R.last_error?.provider_detail }
      ].filter((m) => !!m.value) : [];
    });
    return (R, m) => (l(), P(a(ll), {
      visible: !!e.messageId,
      position: "right",
      modal: !0,
      dismissable: !_.value,
      "close-on-escape": !_.value,
      "show-close-icon": !1,
      class: "mail-drawer",
      pt: { root: { style: "width: min(560px, 92vw)" } },
      "aria-label": "Message details",
      "onUpdate:visible": m[6] || (m[6] = (F) => {
        F || u("close");
      })
    }, {
      default: E(() => [
        t("div", {
          ref_key: "drawer",
          ref: k,
          class: "mail-drawer-body",
          tabindex: "-1"
        }, [
          t("header", $r, [
            t("div", wr, [
              o.value ? (l(), P(a(Ue), {
                key: 0,
                severity: a(al)[o.value.status],
                value: a(el)[o.value.status],
                class: "kx-tag-sm"
              }, null, 8, ["severity", "value"])) : C("", !0),
              t("h2", null, b(o.value?.subject ?? "Message"), 1)
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              disabled: !o.value,
              "aria-label": x.value ? "Link copied" : "Copy link",
              title: x.value ? "Link copied" : "Copy link",
              onClick: te
            }, {
              icon: E(() => [
                s(a(N), {
                  icon: x.value ? "tabler:check" : "tabler:link",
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
              disabled: _.value,
              onClick: m[0] || (m[0] = (F) => u("close"))
            }, {
              icon: E(() => [
                s(a(N), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ]),
          $.value && !o.value ? (l(), i("p", _r, [
            s(a(N), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            m[7] || (m[7] = X("Loading message…", -1))
          ])) : g.value ? (l(), i("p", xr, [
            s(a(N), {
              icon: "tabler:mail-off",
              "aria-hidden": "true"
            }),
            m[8] || (m[8] = X("This message is no longer in Activity.", -1))
          ])) : S.value ? (l(), i("p", Cr, [
            s(a(N), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            m[9] || (m[9] = X("Ask an administrator to grant you access to mail delivery.", -1))
          ])) : U.value ? (l(), i("div", Vr, [
            t("span", null, b(U.value), 1),
            s(a(D), {
              label: "Retry",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: m[1] || (m[1] = (F) => q())
            })
          ])) : C("", !0),
          o.value ? (l(), i(G, { key: 4 }, [
            o.value.status === "failed" ? (l(), i("div", Sr, [
              s(a(N), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              t("div", Tr, [
                m[11] || (m[11] = t("strong", null, "This message was not delivered.", -1)),
                v.value?.lead ? (l(), i("span", Rr, b(v.value.lead), 1)) : C("", !0),
                v.value ? (l(), i("span", Ur, b(v.value.next), 1)) : C("", !0),
                p.value ? (l(), i("p", Lr, [
                  m[10] || (m[10] = X(" Sent again as a new message. ", -1)),
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open the new message",
                    onClick: m[2] || (m[2] = (F) => a(d)({ name: "activity", message: p.value.message_id }))
                  })
                ])) : o.value.can_resend ? C("", !0) : (l(), i("p", Ar, "It cannot be sent again because its content was not kept.")),
                T.value ? (l(), i("p", Ir, b(T.value), 1)) : C("", !0),
                p.value ? C("", !0) : (l(), i("div", jr, [
                  a(w)?.send && o.value.can_resend ? (l(), P(a(D), {
                    key: 0,
                    label: "Send again",
                    loading: _.value,
                    onClick: ae
                  }, {
                    icon: E(() => [
                      s(a(N), {
                        icon: "tabler:send",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["loading"])) : C("", !0),
                  a(w)?.administer_delivery && a(y) ? (l(), P(a(D), {
                    key: 1,
                    label: "Open delivery settings",
                    severity: "secondary",
                    outlined: "",
                    onClick: m[3] || (m[3] = (F) => a(fa)(F.currentTarget, "/system/settings/mail"))
                  })) : C("", !0)
                ]))
              ])
            ])) : o.value.status === "queued" ? (l(), i("p", Er, [
              s(a(N), {
                icon: "tabler:clock",
                "aria-hidden": "true"
              }),
              m[12] || (m[12] = X("Waiting to be delivered. ", -1))
            ])) : C("", !0),
            t("dl", Nr, [
              m[18] || (m[18] = t("dt", null, "To", -1)),
              t("dd", null, b(o.value.to.join(", ")), 1),
              o.value.cc?.length ? (l(), i(G, { key: 0 }, [
                m[13] || (m[13] = t("dt", null, "Cc", -1)),
                t("dd", null, b(o.value.cc.join(", ")), 1)
              ], 64)) : C("", !0),
              o.value.bcc?.length ? (l(), i(G, { key: 1 }, [
                m[14] || (m[14] = t("dt", null, "Bcc", -1)),
                t("dd", null, b(o.value.bcc.join(", ")), 1)
              ], 64)) : C("", !0),
              o.value.reply_to ? (l(), i(G, { key: 2 }, [
                m[15] || (m[15] = t("dt", null, "Reply-to", -1)),
                t("dd", null, b(o.value.reply_to), 1)
              ], 64)) : C("", !0),
              m[19] || (m[19] = t("dt", null, "Template", -1)),
              t("dd", null, [
                H.value === void 0 ? (l(), P(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : L.value ? (l(), P(a(D), {
                  key: 1,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: H.value,
                  onClick: m[4] || (m[4] = (F) => a(d)({ name: "resource", kind: "message", resource: o.value.template, section: "content" }))
                }, null, 8, ["label"])) : (l(), i("span", Mr, b(H.value || "Written directly"), 1))
              ]),
              m[20] || (m[20] = t("dt", null, "Sent by", -1)),
              t("dd", null, [
                X(b(a(Te)(o.value.sender_label, o.value.sender)), 1),
                o.value.origin ? (l(), i("span", zr, b(a(ra)(o.value.origin)), 1)) : C("", !0)
              ]),
              O.value.length ? (l(), i(G, { key: 3 }, [
                m[16] || (m[16] = t("dt", null, "Attachments", -1)),
                t("dd", null, b(O.value.join(", ")), 1)
              ], 64)) : C("", !0),
              o.value.resend_of ? (l(), i(G, { key: 4 }, [
                m[17] || (m[17] = t("dt", null, "Sent again from", -1)),
                t("dd", null, [
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "The original message",
                    onClick: m[5] || (m[5] = (F) => a(d)({ name: "activity", message: o.value.resend_of }))
                  })
                ])
              ], 64)) : C("", !0)
            ]),
            t("section", Or, [
              m[21] || (m[21] = t("h3", {
                id: "message-history",
                class: "mail-label"
              }, "History", -1)),
              t("ol", Pr, [
                (l(!0), i(G, null, be(V.value, (F) => (l(), i("li", {
                  key: F.label
                }, [
                  t("span", null, b(F.label), 1),
                  t("span", Dr, b(a(Ke)(F.at)), 1)
                ]))), 128))
              ])
            ]),
            z.value.length ? (l(), P(Ka, {
              key: 2,
              label: "Technical details"
            }, {
              default: E(() => [
                t("dl", qr, [
                  (l(!0), i(G, null, be(z.value, (F) => (l(), i(G, {
                    key: F.label
                  }, [
                    t("dt", null, b(F.label), 1),
                    t("dd", Br, b(F.value), 1)
                  ], 64))), 128))
                ])
              ]),
              _: 1
            })) : C("", !0)
          ], 64)) : C("", !0)
        ], 512)
      ]),
      _: 1
    }, 8, ["visible", "dismissable", "close-on-escape"]));
  }
}), Fr = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Jr = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "status"
}, Wr = { class: "mail-health-text" }, Kr = { class: "mail-toolbar" }, Yr = {
  key: 1,
  class: "mail-count",
  role: "status"
}, Gr = {
  key: 1,
  class: "mail-muted mail-search-window",
  role: "status"
}, Zr = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Qr = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Xr = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, eu = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, au = { class: "mail-sub" }, lu = {
  key: 0,
  class: "mail-sub"
}, tu = { class: "mail-muted" }, su = {
  key: 2,
  class: "mail-more"
}, iu = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, nu = /* @__PURE__ */ ne({
  __name: "ActivityPage",
  props: {
    message: {},
    template: {}
  },
  setup(e) {
    const r = e, { library: n, go: u, capabilities: h } = pe(), d = f("all"), w = f(r.template ?? null), c = f(30), y = f(""), k = f("");
    let v;
    ee(y, (j) => {
      clearTimeout(v), v = setTimeout(() => {
        k.value = j.trim();
      }, 250);
    }), sa(() => {
      clearTimeout(v);
    }), ee(() => r.template, (j) => {
      j !== void 0 && (w.value = j);
    });
    const o = [
      { label: "All", value: "all" },
      { label: "Pending", value: "queued" },
      { label: "Sent", value: "sent" },
      { label: "Failed", value: "failed" }
    ], $ = [{ label: "Last 24 hours", value: 1 }, { label: "Last 7 days", value: 7 }, { label: "Last 30 days", value: 30 }], g = ke([]), S = f(), U = f(!0), T = f(!1), _ = f(!1), p = f(!1), x = f(""), A = f(""), q = f(""), ae = _e();
    function te(j) {
      return {
        status: d.value === "all" ? void 0 : d.value,
        message: w.value || void 0,
        since: Date.now() - c.value * 24 * 60 * 60 * 1e3,
        q: k.value || void 0,
        cursor: j
      };
    }
    async function H(j = !1) {
      const K = ae();
      U.value = !0;
      try {
        const M = await la.list(te());
        if (!K()) return;
        g.value = M.items, S.value = M.next_cursor, V.value = M.total, O.value = !!M.total_is_lower_bound, z.value = M.failed_today ?? 0, x.value = A.value = q.value = "", p.value = !1, T.value = !0;
      } catch (M) {
        if (!K()) return;
        p.value = We(M);
        const J = p.value ? "" : ie(M, "Activity could not be loaded.");
        j && T.value && !p.value ? q.value = J : x.value = J;
      } finally {
        K() && (U.value = !1);
      }
    }
    async function L() {
      if (U.value || !S.value || _.value) return;
      const j = ae();
      _.value = !0, A.value = "";
      try {
        const K = await la.list(te(S.value));
        if (!j()) return;
        const M = new Set(g.value.map((J) => J.message_id));
        g.value = [...g.value, ...K.items.filter((J) => !M.has(J.message_id))], S.value = K.next_cursor;
      } catch (K) {
        j() && (A.value = ie(K, "More activity could not be loaded."));
      } finally {
        _.value = !1;
      }
    }
    const V = f(), O = f(!1), z = f(0);
    ee([d, w, c, k], () => {
      H();
    }), Je(() => H(T.value)), Le("mail.activity", () => {
      H(T.value);
    });
    const R = B(() => {
      const j = V.value ?? g.value.length;
      return O.value ? `${j.toLocaleString()}+ messages` : he(j, "message");
    }), m = B(() => O.value && !!k.value), F = B(() => z.value ? `${he(z.value, "message")} failed today.` : "");
    function ce(j) {
      return j ? h.value?.edit_library ? n.title("message", j) : j : "—";
    }
    function le(j) {
      u({ name: "activity", message: j.message_id });
    }
    function I() {
      u({ name: "activity", template: w.value || void 0 });
    }
    return (j, K) => (l(), i(G, null, [
      s(na, {
        title: "Activity",
        description: "Every email sent from this workspace in the last 30 days."
      }),
      p.value ? (l(), i("p", Fr, [
        s(a(N), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        K[8] || (K[8] = X("Ask an administrator to grant you access to mail delivery. ", -1))
      ])) : (l(), i(G, { key: 1 }, [
        F.value ? (l(), i("p", Jr, [
          s(a(N), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          t("span", Wr, [
            t("strong", null, b(F.value), 1),
            X(" " + b(d.value === "failed" ? "" : "Open one to see why, then send it again."), 1)
          ]),
          d.value !== "failed" ? (l(), P(a(D), {
            key: 0,
            label: "Show failed",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: K[0] || (K[0] = (M) => d.value = "failed")
          })) : C("", !0)
        ])) : C("", !0),
        t("div", Kr, [
          s(a(Ve), {
            modelValue: d.value,
            "onUpdate:modelValue": K[1] || (K[1] = (M) => d.value = M),
            options: o,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Status"
          }, null, 8, ["modelValue"]),
          a(h)?.edit_library ? (l(), P(Ye, {
            key: 0,
            modelValue: w.value,
            "onUpdate:modelValue": K[2] || (K[2] = (M) => w.value = M),
            kind: "message",
            label: "Message",
            class: "mail-filter",
            placeholder: "All messages",
            "show-clear": ""
          }, null, 8, ["modelValue"])) : C("", !0),
          s(a(xa), {
            modelValue: c.value,
            "onUpdate:modelValue": K[3] || (K[3] = (M) => c.value = M),
            options: $,
            "option-label": "label",
            "option-value": "value",
            "append-to": "self",
            "aria-label": "Period",
            class: "mail-filter"
          }, null, 8, ["modelValue"]),
          s(a(wa), { class: "mail-search" }, {
            default: E(() => [
              s(a(_a), null, {
                default: E(() => [
                  s(a(N), {
                    icon: "tabler:search",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: y.value,
                "onUpdate:modelValue": K[4] || (K[4] = (M) => y.value = M),
                fluid: "",
                type: "search",
                maxlength: "256",
                "aria-label": "Search subject or recipient",
                placeholder: "Search subject or recipient…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          T.value ? (l(), i("span", Yr, b(R.value), 1)) : C("", !0)
        ]),
        m.value ? (l(), i("p", Gr, " Search looks through the newest 10,000 messages that match the other filters. Narrow the period or the message to search further back. ")) : C("", !0),
        x.value ? (l(), i("div", Zr, [
          t("span", null, b(x.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: K[5] || (K[5] = (M) => H())
          })
        ])) : C("", !0),
        q.value ? (l(), i("div", Qr, [
          t("span", null, b(q.value) + " The list shows what was loaded before.", 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: K[6] || (K[6] = (M) => H(!0))
          })
        ])) : U.value && !T.value ? (l(), i("p", Xr, [
          s(a(N), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          K[9] || (K[9] = X("Loading activity…", -1))
        ])) : T.value ? (l(), i(G, { key: 5 }, [
          g.value.length ? (l(), P(a($a), {
            key: 1,
            value: g.value,
            "data-key": "message_id",
            class: "mail-table",
            "row-hover": "",
            pt: { table: { "aria-label": "Sent messages" } },
            onRowClick: K[7] || (K[7] = (M) => le(M.data))
          }, {
            default: E(() => [
              s(a(me), {
                header: "Status",
                "header-class": "mail-col-status",
                "body-class": "mail-col-status"
              }, {
                body: E(({ data: M }) => [
                  s(a(Ue), {
                    severity: a(al)[M.status],
                    value: a(el)[M.status],
                    class: "kx-tag-sm"
                  }, null, 8, ["severity", "value"])
                ]),
                _: 1
              }),
              s(a(me), { header: "Message" }, {
                body: E(({ data: M }) => [
                  s(a(D), {
                    link: "",
                    class: "mail-name",
                    label: M.subject,
                    onClick: Ce((J) => le(M), ["stop"])
                  }, null, 8, ["label", "onClick"]),
                  t("span", au, b(a(Nl)(M.to)), 1)
                ]),
                _: 1
              }),
              s(a(me), { header: "Template" }, {
                body: E(({ data: M }) => [
                  ce(M.template) === void 0 ? (l(), P(a(ze), {
                    key: 0,
                    width: "8rem",
                    height: "1rem"
                  })) : (l(), i(G, { key: 1 }, [
                    X(b(ce(M.template)), 1)
                  ], 64))
                ]),
                _: 1
              }),
              s(a(me), { header: "Sent by" }, {
                body: E(({ data: M }) => [
                  t("span", null, b(a(Te)(M.sender_label, M.sender)), 1),
                  M.origin ? (l(), i("span", lu, b(a(ra)(M.origin)), 1)) : C("", !0)
                ]),
                _: 1
              }),
              s(a(me), {
                header: "When",
                "header-class": "mail-col-when",
                "body-class": "mail-col-when"
              }, {
                body: E(({ data: M }) => [
                  t("span", tu, b(a(Ml)(M.created_at)), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["value"])) : (l(), i("p", eu, b(k.value ? "Nothing matches. Try another subject or recipient." : "No email was sent in this period."), 1)),
          S.value ? (l(), i("div", su, [
            A.value ? (l(), i("span", iu, b(A.value), 1)) : C("", !0),
            s(a(D), {
              label: A.value ? "Retry" : "Show more",
              severity: "secondary",
              outlined: "",
              loading: _.value,
              disabled: U.value,
              onClick: L
            }, null, 8, ["label", "loading", "disabled"])
          ])) : C("", !0)
        ], 64)) : C("", !0)
      ], 64)),
      s(Hr, {
        "message-id": e.message,
        onClose: I
      }, null, 8, ["message-id"])
    ], 64));
  }
}), ou = { class: "kx-shell kx-settings-shell mail-admin" }, ru = { class: "kx-main" }, uu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, du = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, cu = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, vu = /* @__PURE__ */ ne({
  __name: "MailAdmin",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(e, { emit: r }) {
    const n = e, u = r, h = ke(Oa(n.route ?? "")), d = B(() => h.value), w = f(!1);
    ee(w, (I) => u("dirty-change", I), { flush: "sync" });
    let c = !1;
    async function y() {
      if (!w.value) return !0;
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
    function k(I, j) {
      return I.name === "resource" && j.name === "resource" && I.kind === j.kind && I.resource === j.resource;
    }
    async function v(I) {
      const j = je(I);
      !k(d.value, I) && !await y() || (k(d.value, I) || (w.value = !1), h.value = I, n.route !== void 0 && j !== n.route && u("navigate", j));
    }
    ee(() => n.route, async (I, j) => {
      if (I === void 0) return;
      const K = Oa(I);
      if (je(K) !== je(h.value)) {
        if (!k(h.value, K) && w.value) {
          if (!await y()) {
            j !== void 0 && n.route === I && u("navigate", je(h.value));
            return;
          }
          w.value = !1;
        }
        n.route === I && (h.value = K);
      }
    });
    const o = tt(), { lookupError: $ } = o, g = f(), S = f(), U = f(""), T = _e();
    async function _() {
      const I = T();
      U.value = "";
      try {
        const j = await zl.capabilities();
        if (!I()) return;
        if (g.value = j, !j.administer_delivery) {
          S.value = void 0;
          return;
        }
        const K = await Ol.status();
        I() && (S.value = K);
      } catch (j) {
        I() && (U.value = ie(j, "Mail access and delivery settings could not be loaded."));
      }
    }
    Je(async () => {
      o.refresh(), await _();
    });
    const p = f(!1), x = f(!1), A = f({});
    function q(I) {
      A.value = I, p.value = !0;
    }
    Rl(tl, {
      library: o,
      capabilities: g,
      delivery: S,
      go: (I) => {
        v(I);
      },
      create: q,
      upload: () => {
        x.value = !0;
      },
      setDirty: (I) => {
        w.value = I;
      },
      setTitle: (I) => {
        R.value = I;
      }
    });
    const ae = {
      content: (I) => I === "message" ? "Message" : I === "base" ? "Layout" : "Content",
      variables: (I) => I === "message" ? "Variables" : "Inputs",
      "used-by": () => "Used by",
      history: () => "History"
    }, te = {
      content: (I) => ye[I],
      variables: () => "tabler:variable",
      "used-by": () => "tabler:link",
      history: () => "tabler:history"
    }, H = B(() => g.value?.edit_library === !0), L = B(() => H.value || sl(g.value)), V = B(() => g.value?.administer_delivery === !0);
    ee([d, H, L, V], ([I, j, K, M]) => {
      j || M && I.name === "activity" || (K && (I.name !== "library" || I.section !== "all") ? v({ name: "library", section: "all" }) : !K && M && v({ name: "activity" }));
    });
    const O = B(() => [
      ...H.value ? [{ heading: "Library", items: [
        { value: "messages", label: "Messages", icon: ye.message },
        { value: "bases", label: "Base templates", icon: ye.base },
        { value: "parts", label: "Parts", icon: ye.part },
        { value: "assets", label: "Images", icon: ye.asset }
      ] }] : [],
      ...V.value ? [{ heading: "Delivery", items: [{ value: "activity", label: "Activity", icon: "tabler:activity" }] }] : []
    ]), z = { value: "all", label: "All resources", icon: "tabler:table" }, R = f("");
    ee(() => je(d.value), () => {
      R.value = "";
    });
    const m = B(() => {
      const I = d.value;
      if (!(!H.value || I.name !== "resource"))
        return {
          leading: { value: "all", label: "All " + oa[I.kind].toLowerCase(), icon: "tabler:table" },
          groups: [{ heading: R.value || " ", items: ol(I.kind).map((j) => ({
            value: j,
            label: ae[j](I.kind),
            icon: te[j](I.kind)
          })) }]
        };
    }), F = B(() => {
      const I = d.value;
      return I.name === "resource" ? I.section : I.name === "activity" ? "activity" : I.section;
    });
    function ce(I) {
      const j = d.value;
      if (j.name === "resource") {
        v(I === "all" ? { name: "library", section: pa(j.kind) } : { ...j, section: I });
        return;
      }
      v(I === "activity" ? { name: "activity" } : { name: "library", section: I });
    }
    const le = f();
    return ee(() => je(d.value), () => {
      le.value?.scrollTo({ top: 0 });
    }), (I, j) => (l(), i("main", ou, [
      s(lt, {
        label: "Mail sections",
        title: "Mail",
        value: F.value,
        groups: m.value ? m.value.groups : O.value,
        "leading-item": m.value?.leading ?? (L.value ? z : void 0),
        "onUpdate:value": ce
      }, null, 8, ["value", "groups", "leading-item"]),
      t("div", ru, [
        t("div", {
          ref_key: "main",
          ref: le,
          class: de(["kx-main-scroll mail-main", { "mail-main-wide": d.value.name === "resource" && d.value.section === "content" }])
        }, [
          U.value ? (l(), i("p", uu, b(U.value), 1)) : C("", !0),
          a($) ? (l(), i("p", du, b(a($)), 1)) : C("", !0),
          d.value.name === "activity" ? (l(), i(G, { key: 2 }, [
            V.value ? (l(), P(nu, {
              key: 0,
              message: d.value.message,
              template: d.value.template
            }, null, 8, ["message", "template"])) : g.value ? (l(), i("p", cu, "Ask an administrator to grant you access to mail delivery.")) : C("", !0)
          ], 64)) : L.value && !H.value ? (l(), P(qa, {
            key: 3,
            section: "all"
          })) : L.value ? (l(), i(G, { key: 4 }, [
            d.value.name === "resource" ? (l(), P(Fn, {
              key: d.value.kind + "/" + d.value.resource,
              kind: d.value.kind,
              name: d.value.resource,
              section: d.value.section
            }, null, 8, ["kind", "name", "section"])) : d.value.section === "assets" ? (l(), P(tr, {
              key: 1,
              asset: d.value.asset
            }, null, 8, ["asset"])) : (l(), P(qa, {
              key: 2,
              section: d.value.section
            }, null, 8, ["section"]))
          ], 64)) : C("", !0)
        ], 2)
      ]),
      H.value ? (l(), i(G, { key: 0 }, [
        s(kr, {
          visible: p.value,
          intent: A.value,
          onClose: j[0] || (j[0] = (K) => p.value = !1)
        }, null, 8, ["visible", "intent"]),
        s(cl, {
          visible: x.value,
          onClose: j[1] || (j[1] = (K) => x.value = !1)
        }, null, 8, ["visible"])
      ], 64)) : C("", !0)
    ]));
  }
}), mu = /* @__PURE__ */ ne({
  __name: "MailAdminRoot",
  setup(e) {
    const r = kl(), n = $l();
    return (u, h) => (l(), P(vu, {
      route: a(r).route,
      onNavigate: h[0] || (h[0] = (d) => a(n)("navigate", { route: d })),
      onDirtyChange: h[1] || (h[1] = (d) => a(n)("dirty-change", { dirty: d }))
    }, null, 8, ["route"]));
  }
}), Mu = { rootComponent: mu, plugins: [wl] };
export {
  Mu as config
};
