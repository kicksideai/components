import { u as Je, a as pl, b as hl, P as gl } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ne, useId as fe, openBlock as l, createElementBlock as i, unref as a, normalizeClass as ce, createElementVNode as t, createTextVNode as Q, toDisplayString as b, createCommentVNode as _, renderSlot as qe, computed as q, ref as f, watch as X, createBlock as O, resolveDynamicComponent as kl, normalizeProps as $l, guardReactiveProps as wl, createSlots as pa, withCtx as N, Fragment as Y, renderList as be, inject as _l, reactive as qa, createVNode as s, nextTick as He, onBeforeUnmount as la, shallowRef as ke, withModifiers as Ce, useModel as Ba, mergeModels as da, defineAsyncComponent as ca, withDirectives as xl, vShow as Cl, provide as Vl } from "vue";
import { loadByTagName as Sl, host as Be, api as Tl, on as Rl } from "@wippy-fe/proxy";
import { Icon as M } from "@iconify/vue";
import { u as Ae, l as se, d as ie, k as ge, b as ta, A as Ul, e as $e, p as he, w as Ha, a as Te, _ as sa, c as ia, f as ye, s as Fa, i as We, g as _e, h as Ja, j as ha, m as Ke, n as Wa, o as na, q as Ll, r as oa, t as va, v as Ka, x as Ya, y as Ga, z as Al, B as Za, C as Qa, D as aa, E as Il, F as jl, G as El, H as Nl } from "./navigation-BLQtAWcr.js";
import ze from "primevue/skeleton";
import D from "primevue/button";
import me from "primevue/column";
import ga from "primevue/datatable";
import ka from "primevue/iconfield";
import $a from "primevue/inputicon";
import ve from "primevue/inputtext";
import Ve from "primevue/selectbutton";
import Se from "primevue/dialog";
import Ml from "primevue/progressbar";
import Le from "primevue/tag";
import wa from "primevue/select";
import zl from "primevue/menu";
import Ol from "primevue/checkbox";
import Pl from "primevue/inputnumber";
import ma from "primevue/textarea";
import Xa from "primevue/drawer";
import Dl from "primevue/fileupload";
const ql = ["aria-labelledby"], Bl = { class: "kx-railhead" }, Hl = ["id"], Fl = { key: 0 }, Jl = { class: "kx-railhead-acts" }, Wl = { class: "kx-rail-body" }, Kl = /* @__PURE__ */ ne({
  __name: "ListRail",
  props: {
    title: {},
    count: {},
    settings: { type: Boolean }
  },
  setup(e) {
    const r = fe();
    return (o, u) => (l(), i("aside", {
      class: ce(["kx-rail", { "kx-settings-list-rail": e.settings }]),
      "aria-labelledby": a(r)
    }, [
      t("div", Bl, [
        t("span", {
          id: a(r),
          class: "kx-railhead-title"
        }, [
          Q(b(e.title), 1),
          e.count !== void 0 ? (l(), i("b", Fl, b(e.count), 1)) : _("", !0)
        ], 8, Hl),
        t("div", Jl, [
          qe(o.$slots, "actions")
        ])
      ]),
      qe(o.$slots, "toolbar"),
      t("div", Wl, [
        qe(o.$slots, "default")
      ])
    ], 10, ql));
  }
}), Yl = ["aria-label"], Gl = {
  key: 0,
  class: "kx-settings-rail-group"
}, Zl = ["aria-current", "onClick"], Ql = { class: "kx-settings-rail-label" }, Xl = /* @__PURE__ */ ne({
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
    const r = e, o = q(() => r.leadingItem ? [{ items: [r.leadingItem] }, ...r.groups] : r.groups), u = f(), k = q(() => o.value.some(($) => $.items.some((c) => c.value === r.value)));
    X([u, k, () => r.value], () => {
      u.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { flush: "post" });
    function d($) {
      const c = [...$.currentTarget.querySelectorAll(".kx-settings-rail-item")], p = c.indexOf($.target);
      if (p < 0) return;
      let h;
      switch ($.key) {
        case "ArrowDown":
        case "ArrowRight":
          h = (p + 1) % c.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          h = (p + c.length - 1) % c.length;
          break;
        case "Home":
          h = 0;
          break;
        case "End":
          h = c.length - 1;
          break;
        default:
          return;
      }
      $.preventDefault(), c[h]?.focus();
    }
    return ($, c) => (l(), O(kl(e.title ? Kl : "div"), $l(wl(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), pa({
      default: N(() => [
        t("nav", {
          ref_key: "rail",
          ref: u,
          class: ce(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: d
        }, [
          (l(!0), i(Y, null, be(o.value, (p, h) => (l(), i("div", {
            key: p.items[0]?.value ?? h,
            class: ce(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && h === 0 }])
          }, [
            p.heading ? (l(), i("div", Gl, b(p.heading), 1)) : _("", !0),
            (l(!0), i(Y, null, be(p.items, (n) => (l(), i("button", {
              key: n.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": n.value === e.value ? "true" : void 0,
              onClick: (y) => $.$emit("update:value", n.value)
            }, [
              n.icon ? (l(), O(a(M), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: n.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : _("", !0),
              t("span", Ql, b(n.label), 1)
            ], 8, Zl))), 128))
          ], 2))), 128))
        ], 42, Yl)
      ]),
      _: 2
    }, [
      e.title && $.$slots.actions ? {
        name: "actions",
        fn: N(() => [
          qe($.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), el = Symbol("mail-admin");
function pe() {
  const e = _l(el);
  if (!e) throw new Error("Mail administration context is missing");
  return e;
}
function al(e) {
  return e?.share_library === !0;
}
function ll(e) {
  const { kind: r, name: o, title: u, description: k, state: d, revision: $, origin: c, origin_label: p, base: h, author: n, author_label: y, updated_at: S, used_by: g } = e, T = g && {
    messages: g.messages?.length,
    recent_sources: g.recent_senders?.length
  };
  return { kind: r, name: o, title: u, description: k, state: d, revision: $, origin: c, origin_label: p, base: h, author: n, author_label: y, updated_at: S, used_by: T };
}
const Me = 100, fa = 50;
function et() {
  const e = qa(/* @__PURE__ */ new Map()), r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), k = f(""), d = f(0);
  let $ = !1;
  const c = (v, R) => `${v}/${R}`;
  function p(v) {
    for (const R of v) e.set(c(R.kind, R.name), R);
  }
  async function h(v, R) {
    const U = d.value;
    for (let B = 0; B < R.length; B += Me) {
      const ee = R.slice(B, B + Me);
      try {
        const ae = await se.page({ kind: v, names: ee, limit: Me });
        if (U !== d.value) return;
        const H = new Map(ae.items.map((A) => [A.name, A]));
        for (const A of ee) {
          const w = c(v, A);
          e.has(w) || e.set(w, H.get(A) ?? null);
        }
      } catch (ae) {
        if (U !== d.value) return;
        for (const H of ee) u.set(c(v, H), U);
        k.value = ie(ae, "Library references could not be loaded.");
      } finally {
        if (U === d.value) for (const ae of ee) o.delete(c(v, ae));
      }
    }
  }
  function n() {
    $ = !1;
    const v = [...r.entries()];
    r.clear();
    for (const [R, U] of v) h(R, [...U]);
  }
  function y(v, R) {
    const U = c(v, R);
    if (u.get(U) === d.value || e.has(U) || o.has(U)) return;
    o.add(U);
    const B = r.get(v) ?? /* @__PURE__ */ new Set();
    B.add(R), r.set(v, B), $ || ($ = !0, queueMicrotask(n));
  }
  function S(v, R) {
    const U = e.get(c(v, R));
    return U === void 0 && y(v, R), U ?? void 0;
  }
  function g(v, R) {
    const U = e.get(c(v, R));
    if (U === void 0) {
      y(v, R);
      return;
    }
    return U !== null;
  }
  function T(v, R) {
    const U = e.get(c(v, R));
    if (U === void 0) {
      y(v, R);
      return;
    }
    return U?.title ?? R;
  }
  async function L(v, R, U) {
    const B = d.value, ee = await se.page({ kind: v, q: R || void 0, names: U, limit: fa });
    return B === d.value && p(ee.items), ee;
  }
  function x(v, R, U) {
    e.set(c(v, R), U ?? null);
  }
  function C() {
    d.value++, r.clear(), o.clear(), u.clear(), e.clear(), k.value = "";
  }
  return Ae("mail.library", C), { find: S, exists: g, title: T, search: L, remember: p, patch: x, refresh: C, lookupError: k };
}
const at = ["role"], lt = { class: "kx-empty-title" }, tt = {
  key: 0,
  class: "kx-empty-sub"
}, _a = /* @__PURE__ */ ne({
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
    return (r, o) => (l(), i("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      t("div", {
        class: ce(["kx-empty-ico", e.tone])
      }, [
        s(a(M), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      t("div", lt, b(e.title), 1),
      e.hint || r.$slots.hint ? (l(), i("p", tt, [
        qe(r.$slots, "hint", {}, () => [
          Q(b(e.hint), 1)
        ])
      ])) : _("", !0),
      e.cta ? (l(), O(a(D), {
        key: 1,
        label: e.cta,
        onClick: o[0] || (o[0] = (u) => r.$emit("cta"))
      }, pa({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: N(({ class: u }) => [
            s(a(M), {
              icon: e.ctaIcon,
              class: ce(u),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : _("", !0)
    ], 8, at));
  }
}), xa = {
  message: "messages",
  base: "bases",
  part: "parts"
}, tl = Object.fromEntries(Object.entries(xa).map(([e, r]) => [r, e])), st = ["content", "variables", "used-by", "history"];
function ba(e) {
  return xa[e];
}
function it(e) {
  return tl[e];
}
function sl(e) {
  return e === "base" ? ["content", "used-by", "history"] : e === "part" ? ["content", "variables", "history"] : st;
}
function je(e) {
  return e.name === "activity" ? e.message ? `activity/${encodeURIComponent(e.message)}` : e.template ? `activity/template/${encodeURIComponent(e.template)}` : "activity" : e.name === "library" ? e.section === "assets" && e.asset ? `assets/${encodeURIComponent(e.asset)}` : e.section === "all" ? "" : e.section : `${xa[e.kind]}/${encodeURIComponent(e.resource)}/${e.section}`;
}
function Ma(e) {
  const r = (e ?? "").replace(/^\/+|\/+$/g, "").split("/").filter(Boolean), [o, u, k] = r;
  if (!o) return { name: "library", section: "all" };
  try {
    if (o === "activity")
      return u === "template" && k ? { name: "activity", template: decodeURIComponent(k) } : u ? { name: "activity", message: decodeURIComponent(u) } : { name: "activity" };
    if (o === "assets") return u ? { name: "library", section: "assets", asset: decodeURIComponent(u) } : { name: "library", section: "assets" };
    const d = tl[o];
    if (!d) return { name: "library", section: "all" };
    if (!u) return { name: "library", section: o };
    const c = sl(d).find((p) => p === k) ?? "content";
    return { name: "resource", kind: d, resource: decodeURIComponent(u), section: c };
  } catch {
    return { name: "library", section: "all" };
  }
}
function nt() {
  let e = document.activeElement;
  for (; e?.shadowRoot?.activeElement; ) e = e.shadowRoot.activeElement;
  return e instanceof HTMLElement ? e : null;
}
function we(e) {
  let r = null;
  X(e, (o) => {
    if (o) {
      r = nt();
      return;
    }
    const u = r;
    r = null, He(() => {
      u?.isConnected && u.focus();
    });
  });
}
const ot = ["config"], rt = { class: "kx-modal-head-icon" }, ut = {
  class: "kx-err mail-error",
  role: "alert"
}, za = "kickside-share", dt = /* @__PURE__ */ ne({
  __name: "LibrarySharing",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "changed"],
  setup(e, { emit: r }) {
    const o = e, u = r;
    we(() => o.visible);
    const k = f(!!customElements.get(za)), d = f(!1), $ = f(""), c = JSON.stringify({
      resource_id: "mail-library",
      title: "Mail library",
      access_url: "/api/v1/mail/library-sharing",
      share_url: "/api/v1/mail/library-sharing"
    });
    async function p() {
      if (!(k.value || d.value)) {
        d.value = !0, $.value = "";
        try {
          await Sl(za, { timeoutMs: 8e3 }), k.value = !0;
        } catch (n) {
          $.value = n instanceof Error ? n.message : String(n);
        } finally {
          d.value = !1;
        }
      }
    }
    X(() => o.visible, (n) => {
      if (!n) {
        $.value = "";
        return;
      }
      p();
    }, { immediate: !0 });
    const h = {
      header: { class: "mail-dialog-header" },
      content: { class: "mail-dialog-content" },
      footer: { class: "mail-dialog-footer" }
    };
    return (n, y) => e.visible && k.value ? (l(), i("kickside-share", {
      key: 0,
      config: a(c),
      onClose: y[0] || (y[0] = (S) => u("close")),
      onChanged: y[1] || (y[1] = (S) => u("changed"))
    }, null, 40, ot)) : e.visible && $.value ? (l(), O(a(Se), {
      key: 1,
      visible: !0,
      modal: "",
      draggable: !1,
      class: "mail-dialog",
      pt: h,
      "aria-label": "Share mail library",
      "onUpdate:visible": y[4] || (y[4] = (S) => {
        S || u("close");
      })
    }, {
      header: N(() => [
        t("span", rt, [
          s(a(M), {
            icon: "tabler:user-share",
            "aria-hidden": "true"
          })
        ]),
        y[5] || (y[5] = t("span", { class: "kx-modal-head-text" }, [
          t("span", { class: "kx-modal-head-title" }, "Share mail library"),
          t("span", { class: "kx-modal-head-sub" }, "Sharing is unavailable right now.")
        ], -1))
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Close",
          onClick: y[3] || (y[3] = (S) => u("close"))
        })
      ]),
      default: N(() => [
        t("div", ut, [
          t("span", null, "Sharing could not be loaded. " + b($.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            loading: d.value,
            onClick: y[2] || (y[2] = (S) => p())
          }, null, 8, ["loading"])
        ])
      ]),
      _: 1
    })) : _("", !0);
  }
}), ct = "default-src 'none'; img-src data:; style-src 'unsafe-inline'", vt = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${ct}"><base target="_blank">`;
function Ca(e, r) {
  let o = e;
  for (const [u, k] of Object.entries(r ?? {}))
    o = o.split("cid:" + u).join(k);
  return vt + o;
}
const mt = {
  class: "mail-problem",
  role: "alert"
}, ft = { class: "mail-problem-lead" }, bt = {
  key: 0,
  class: "mail-problem-detail"
}, yt = {
  key: 1,
  class: "mail-problem-involved"
}, pt = {
  key: 0,
  class: "mail-problem-self"
}, ya = /* @__PURE__ */ ne({
  __name: "ProblemNote",
  props: {
    problem: {},
    draft: {}
  },
  setup(e) {
    const r = e, { library: o, go: u } = pe(), k = { html: "HTML", text: "plain text", subject: "subject", variables: "variables", samples: "sample values" }, d = (n) => o.title(n.kind, n.name), $ = (n) => !!n && !!r.draft && n.kind === r.draft.kind && n.name === r.draft.name, c = q(() => {
      const { resource: n, face: y, previewOf: S } = r.problem, g = y ? k[y] : "";
      if (n && r.draft && r.draft.kind !== "message" && n.kind === "message" && n.name === S)
        return `${d(n) ?? "The message"} does not render with your changes.`;
      if (r.problem.tooLarge) {
        const T = !n || $(n) ? r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it" : d(n) ?? "a resource it uses";
        return `The ${g || "content"} of ${T} is larger than Mail can send. Keep each rendered face under ${ta(r.problem.tooLarge)}.`;
      }
      if (!n || $(n)) {
        const T = r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it";
        return g ? `The ${g} of ${T} does not render.` : `${T[0].toUpperCase()}${T.slice(1)} does not render.`;
      }
      return `${d(n) ?? "A resource it uses"} does not render${g ? ` (${g})` : ""}.`;
    }), p = q(() => r.problem.candidates ?? []);
    function h(n) {
      n.kind === "asset" ? u({ name: "library", section: "assets", asset: n.name }) : u({ name: "resource", kind: n.kind, resource: n.name, section: "content" });
    }
    return (n, y) => (l(), i("div", mt, [
      t("p", ft, [
        s(a(M), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, b(c.value), 1)
      ]),
      e.problem.tooLarge ? _("", !0) : (l(), i("code", bt, b(e.problem.engine ?? e.problem.message), 1)),
      p.value.length ? (l(), i("p", yt, [
        y[0] || (y[0] = t("span", { class: "mail-muted" }, "The render used these; one of them holds the problem:", -1)),
        (l(!0), i(Y, null, be(p.value, (S) => (l(), i(Y, {
          key: S.kind + S.name
        }, [
          $(S) ? (l(), i("span", pt, "This " + b(a(ge)[S.kind].toLowerCase()), 1)) : d(S) === void 0 ? (l(), O(a(ze), {
            key: 1,
            width: "6rem",
            height: "1rem"
          })) : (l(), O(a(D), {
            key: 2,
            link: "",
            size: "small",
            label: d(S),
            class: "mail-inline-link",
            onClick: (g) => h(S)
          }, null, 8, ["label", "onClick"]))
        ], 64))), 128))
      ])) : _("", !0)
    ]));
  }
}), Oa = ["html", "text", "subject", "variables", "samples"];
function Pe(e) {
  return !!e && typeof e == "object" && typeof e.kind == "string" && typeof e.name == "string";
}
function Fe(e) {
  if (!(e instanceof Ul)) return;
  const r = e.details ?? {}, o = $e(e);
  if (o === "mail_resource_in_use") {
    const h = Array.isArray(r.messages) ? r.messages.filter((y) => typeof y == "string") : [], n = r.dependent;
    return {
      message: e.message,
      dependents: h,
      references: Array.isArray(r.resources) ? r.resources.filter(Pe) : void 0,
      face: Oa.find((y) => y === n?.face),
      resource: Pe(n?.resource) ? n.resource : void 0
    };
  }
  const u = Oa.find((h) => h === r.face) ?? (o === "invalid_template_vars" ? "samples" : void 0);
  if (!u) return;
  const k = Array.isArray(r.dependent_messages) ? r.dependent_messages.filter((h) => typeof h == "string") : [], d = Array.isArray(r.errors) ? r.errors.flatMap((h) => {
    const n = h;
    return Pe(n.resource) && typeof n.message == "string" ? [{ name: n.resource.name, message: n.message }] : [];
  }) : [], $ = Array.isArray(r.candidate_resources) ? r.candidate_resources.filter(Pe) : [], c = typeof r.engine_message == "string" ? r.engine_message : void 0, p = (o === "html_too_large" || o === "text_too_large") && typeof r.maximum == "number" ? r.maximum : void 0;
  return {
    message: e.message,
    engine: c,
    tooLarge: p,
    face: u,
    resource: Pe(r.resource) ? r.resource : void 0,
    dependents: k.length ? k : void 0,
    reasons: d.length ? d : void 0,
    candidates: $.length ? $ : void 0
  };
}
const ht = {
  html: "HTML",
  text: "Plain text",
  subject: "Subject",
  variables: "Variables",
  samples: "Sample values"
}, gt = { class: "kx-modal-head-icon" }, kt = {
  key: 0,
  class: "mail-gallery-progress",
  role: "status"
}, $t = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, wt = {
  key: 2,
  class: "mail-muted"
}, _t = ["data-name"], xt = { class: "mail-gallery-title" }, Ct = { class: "mail-sub" }, Vt = {
  key: 0,
  class: "mail-gallery-warning",
  role: "status"
}, St = { class: "mail-gallery-frame" }, Tt = {
  key: 0,
  class: "mail-muted mail-gallery-wait"
}, Rt = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Ut = {
  key: 2,
  class: "mail-gallery-problem"
}, Lt = {
  key: 1,
  role: "alert"
}, At = ["srcdoc", "title"], It = {
  key: 3,
  class: "mail-more"
}, jt = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Et = 3, Nt = /* @__PURE__ */ ne({
  __name: "PreviewGallery",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const o = e, u = r, { go: k } = pe();
    we(() => o.visible);
    const d = f([]), $ = f(), c = f(), p = f(!1), h = f("");
    let n = 0, y = [], S = 0, g;
    async function T(V, m) {
      V.state = "loading";
      try {
        const j = await se.preview(V.name, []);
        if (m !== n) return;
        V.subject = j.subject, V.warning = j.warnings?.length ? j.warnings.map(Ha).join(" ") : void 0, V.document = j.html ? Ca(j.html, j.inline_assets) : "", V.state = "ready";
      } catch (j) {
        if (m !== n) return;
        V.problem = Fe(j), V.failure = V.problem ? "" : ie(j, "This message could not be rendered."), V.state = "failed";
      }
    }
    function L(V) {
      for (; V === n && S < Et && y.length; ) {
        const m = y.shift();
        m.state === "waiting" && (S++, T(m, V).finally(() => {
          S--, L(V);
        }));
      }
    }
    function x(V) {
      V.state !== "waiting" || y.includes(V) || (y.push(V), L(n));
    }
    const C = f();
    function v() {
      if (g?.disconnect(), typeof IntersectionObserver > "u" || !C.value) {
        for (const V of d.value) x(V);
        return;
      }
      g = new IntersectionObserver((V) => {
        for (const m of V) {
          if (!m.isIntersecting) continue;
          const j = d.value.find((le) => le.name === m.target.dataset.name);
          j && x(j);
        }
      }, { root: C.value.closest(".p-dialog-content"), rootMargin: "200px" });
      for (const V of C.value.querySelectorAll("[data-name]")) g.observe(V);
    }
    async function R(V) {
      p.value = !0, h.value = "";
      try {
        const m = await se.page({ kind: "message", cursor: $.value });
        if (V !== n) return;
        d.value = [...d.value, ...m.items.map((j) => qa({ name: j.name, title: j.title, state: "waiting" }))], $.value = m.next_cursor, c.value = m.total, await He(), v();
      } catch (m) {
        V === n && (h.value = ie(m, "The messages could not be listed."));
      } finally {
        V === n && (p.value = !1);
      }
    }
    function U() {
      n++, y = [], g?.disconnect(), g = void 0;
    }
    function B() {
      U(), d.value = [], $.value = c.value = void 0, R(n);
    }
    function ee() {
      const V = ++n;
      y = [];
      for (const m of d.value) Object.assign(m, { state: "waiting", subject: void 0, document: void 0, warning: void 0, problem: void 0, failure: void 0 });
      He(() => {
        V === n && v();
      });
    }
    X(() => o.visible, (V) => {
      V ? B() : U();
    }), la(U);
    const ae = q(() => d.value.filter((V) => V.state === "ready" || V.state === "failed").length), H = q(() => d.value.filter((V) => V.state === "failed").length), A = q(() => {
      if (!d.value.length) return "";
      const V = `${ae.value} of ${he(c.value ?? d.value.length, "message")} rendered`;
      return H.value ? `${V}, ${H.value} with a problem.` : V + ".";
    });
    function w(V) {
      u("close"), k({ name: "resource", kind: "message", resource: V, section: "content" });
    }
    const P = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (V, m) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-gallery",
      pt: P,
      "aria-label": "Preview all messages",
      "onUpdate:visible": m[1] || (m[1] = (j) => {
        j || u("close");
      })
    }, {
      header: N(() => [
        t("span", gt, [
          s(a(M), {
            icon: "tabler:layout-grid",
            "aria-hidden": "true"
          })
        ]),
        m[2] || (m[2] = t("span", { class: "kx-modal-head-text" }, [
          t("span", { class: "kx-modal-head-title" }, "All messages"),
          t("span", { class: "kx-modal-head-sub" }, "Each message with its sample values, through the current library.")
        ], -1))
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Render again",
          severity: "secondary",
          outlined: "",
          disabled: !d.value.length,
          onClick: ee
        }, {
          icon: N(() => [
            s(a(M), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: N(() => [
        d.value.length ? (l(), i("div", kt, [
          t("span", null, b(A.value), 1),
          s(a(Ml), {
            class: "mail-gallery-bar",
            value: Math.round(ae.value / (c.value ?? d.value.length) * 100),
            "show-value": !1,
            "aria-hidden": "true"
          }, null, 8, ["value"])
        ])) : _("", !0),
        p.value && !d.value.length ? (l(), i("p", $t, [
          s(a(M), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[3] || (m[3] = Q("Listing messages…", -1))
        ])) : !p.value && !h.value && !d.value.length ? (l(), i("p", wt, "There are no messages yet.")) : _("", !0),
        t("ul", {
          ref_key: "list",
          ref: C,
          class: "mail-gallery"
        }, [
          (l(!0), i(Y, null, be(d.value, (j) => (l(), i("li", {
            key: j.name,
            "data-name": j.name,
            class: ce(["mail-gallery-tile", { "mail-gallery-failed": j.state === "failed" }])
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-gallery-open",
              "aria-label": "Open " + j.title,
              onClick: (le) => w(j.name)
            }, {
              default: N(() => [
                t("span", xt, b(j.title), 1),
                t("span", Ct, b(j.subject ?? ""), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"]),
            j.warning ? (l(), i("p", Vt, [
              s(a(M), {
                icon: "tabler:scissors",
                "aria-hidden": "true"
              }),
              Q(b(j.warning), 1)
            ])) : _("", !0),
            t("div", St, [
              j.state === "waiting" ? (l(), i("p", Tt, "Renders when shown.")) : j.state === "loading" ? (l(), i("p", Rt, [
                s(a(M), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                m[4] || (m[4] = Q("Rendering…", -1))
              ])) : j.state === "failed" ? (l(), i("div", Ut, [
                j.problem ? (l(), O(ya, {
                  key: 0,
                  problem: j.problem,
                  draft: { kind: "message", name: j.name }
                }, null, 8, ["problem", "draft"])) : (l(), i("p", Lt, b(j.failure), 1))
              ])) : (l(), i("iframe", {
                key: 3,
                sandbox: "",
                srcdoc: j.document,
                title: j.title + " preview",
                tabindex: "-1"
              }, null, 8, At))
            ])
          ], 10, _t))), 128))
        ], 512),
        $.value || h.value ? (l(), i("div", It, [
          h.value ? (l(), i("span", jt, b(h.value), 1)) : _("", !0),
          s(a(D), {
            label: h.value ? "Retry" : "Show more messages",
            severity: "secondary",
            outlined: "",
            loading: p.value,
            onClick: m[0] || (m[0] = (j) => R(a(n)))
          }, null, 8, ["label", "loading"])
        ])) : _("", !0)
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), Mt = { class: "mail-source" }, zt = { key: 0 }, Ot = { key: 1 }, Va = /* @__PURE__ */ ne({
  __name: "ResourceSource",
  props: {
    resource: {}
  },
  setup(e) {
    return (r, o) => (l(), i("span", Mt, [
      e.resource.state === "created" ? (l(), i("span", zt, b((e.resource.kind === "asset" ? "Uploaded by " : "Created by ") + a(Te)(e.resource.author_label, e.resource.author)), 1)) : (l(), i("span", Ot, "Included with " + b(e.resource.origin_label), 1)),
      e.resource.state === "customized" ? (l(), O(a(Le), {
        key: 2,
        severity: "info",
        value: e.resource.kind === "asset" ? "Replaced" : "Customized",
        class: "kx-tag-sm"
      }, null, 8, ["value"])) : _("", !0)
    ]));
  }
}), Pt = {
  key: 0,
  class: "kx-notice mail-block",
  role: "status"
}, Dt = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, qt = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Bt = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Ht = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, Ft = { class: "mail-toolbar" }, Jt = {
  class: "mail-count",
  role: "status"
}, Wt = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, Kt = {
  key: 0,
  class: "mail-sub"
}, Yt = { class: "mail-kind" }, Gt = { class: "mail-muted" }, Zt = {
  key: 2,
  class: "mail-more"
}, Qt = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Pa = /* @__PURE__ */ ne({
  __name: "LibraryPage",
  props: {
    section: {}
  },
  setup(e) {
    const r = e, { library: o, capabilities: u, go: k, create: d } = pe(), $ = q(() => u.value?.edit_library === !0), c = q(() => al(u.value)), p = q(() => it(r.section)), h = f("all"), n = f(""), y = f("");
    let S;
    X(n, (z) => {
      clearTimeout(S), S = setTimeout(() => {
        y.value = z.trim();
      }, 250);
    }), X(() => r.section, () => {
      n.value = y.value = "", h.value = "all";
    });
    const g = ke([]), T = f(), L = f(), x = f(!0), C = f(!1), v = f(!1), R = f(!1), U = f(""), B = f(""), ee = f(""), ae = _e(), H = () => ({ kind: p.value, state: h.value === "all" ? void 0 : h.value, q: y.value || void 0 });
    async function A(z = !1) {
      const F = ae();
      if (!$.value) {
        R.value = !0, x.value = !1;
        return;
      }
      x.value = !0;
      try {
        const G = await se.page(H());
        if (!F()) return;
        g.value = G.items, T.value = G.next_cursor, L.value = G.total, U.value = B.value = ee.value = "", R.value = !1, C.value = !0;
      } catch (G) {
        if (!F()) return;
        R.value = We(G), R.value && (g.value = [], T.value = L.value = void 0, C.value = !1, ee.value = B.value = "");
        const re = R.value ? "" : ie(G, "The mail library could not be loaded.");
        z && C.value && !R.value ? ee.value = re : U.value = re;
      } finally {
        F() && (x.value = !1);
      }
    }
    async function w() {
      if (x.value || !T.value || v.value) return;
      const z = ae();
      v.value = !0, B.value = "";
      try {
        const F = await se.page({ ...H(), cursor: T.value });
        if (!z()) return;
        g.value = [...g.value, ...F.items], T.value = F.next_cursor, L.value = F.total;
      } catch (F) {
        z() && (B.value = ie(F, "More resources could not be loaded."));
      } finally {
        v.value = !1;
      }
    }
    X([p, h, y, $], () => {
      A();
    }), Je(() => A(C.value)), Ae("mail.library", () => {
      A(C.value);
    });
    const P = q(() => {
      switch (p.value) {
        case "message":
          return { title: "Messages", description: "What recipients read. Each message follows its base template." };
        case "base":
          return { title: "Base templates", description: "The frame around messages: the page, the header and the footer." };
        case "part":
          return { title: "Parts", description: "Reusable pieces that templates include, such as the header, footer and buttons." };
        default:
          return { title: "All resources", description: "Everything your email is made of. Messages follow the base templates and parts they use." };
      }
    }), V = [
      { label: "All", value: "all" },
      { label: "Customized", value: "customized" },
      { label: "Created here", value: "created" },
      { label: "Original", value: "original" }
    ], m = q(() => {
      const z = p.value ? ge[p.value].toLowerCase() : "resource", F = L.value ?? g.value.length;
      return g.value.length < F ? `${g.value.length} of ${he(F, z)}` : he(F, z);
    });
    function j(z) {
      const F = z.used_by;
      return z.kind === "base" || z.kind === "asset" ? F?.messages ? he(F.messages, "message") : "—" : z.kind === "message" ? F?.recent_sources ? he(F.recent_sources, "recent sender") : "—" : "";
    }
    function le(z) {
      return z.base ? o.title("base", z.base) : "";
    }
    function oe(z) {
      z.kind === "asset" ? k({ name: "library", section: "assets", asset: z.name }) : k({ name: "resource", kind: z.kind, resource: z.name, section: "content" });
    }
    const te = q(() => C.value && !U.value && p.value && !g.value.length && h.value === "all" && !y.value), E = f(!1), I = f(!1);
    function K() {
      $.value && (o.refresh(), A());
    }
    return (z, F) => (l(), i(Y, null, [
      s(sa, {
        title: P.value.title,
        description: P.value.description
      }, {
        actions: N(() => [
          c.value ? (l(), O(a(D), {
            key: 0,
            label: "Sharing",
            severity: "secondary",
            outlined: "",
            onClick: F[0] || (F[0] = (G) => I.value = !0)
          }, {
            icon: N(() => [
              s(a(M), {
                icon: "tabler:user-share",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : _("", !0),
          !R.value && (!p.value || p.value === "message") ? (l(), O(a(D), {
            key: 1,
            label: "Preview all messages",
            severity: "secondary",
            outlined: "",
            onClick: F[1] || (F[1] = (G) => E.value = !0)
          }, {
            icon: N(() => [
              s(a(M), {
                icon: "tabler:eye",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : _("", !0),
          R.value ? _("", !0) : (l(), O(a(D), {
            key: 2,
            label: p.value ? "New " + a(ge)[p.value].toLowerCase() : "New",
            onClick: F[2] || (F[2] = (G) => a(d)({ kind: p.value }))
          }, {
            icon: N(() => [
              s(a(M), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["label"]))
        ]),
        _: 1
      }, 8, ["title", "description"]),
      R.value && c.value ? (l(), i("p", Pt, [
        s(a(M), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        F[11] || (F[11] = Q("The mail templates are not shared with you. Use Sharing to choose who can view and edit them. ", -1))
      ])) : R.value ? (l(), i("p", Dt, [
        s(a(M), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        F[12] || (F[12] = Q("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : U.value ? (l(), i("div", qt, [
        t("span", null, b(U.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: F[3] || (F[3] = (G) => A())
        })
      ])) : _("", !0),
      ee.value ? (l(), i("div", Bt, [
        t("span", null, b(ee.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: F[4] || (F[4] = (G) => A(!0))
        })
      ])) : x.value && !C.value ? (l(), i("p", Ht, [
        s(a(M), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        F[13] || (F[13] = Q("Loading mail library…", -1))
      ])) : te.value && p.value ? (l(), O(_a, {
        key: 5,
        icon: a(ye)[p.value],
        title: "No " + a(ia)[p.value].toLowerCase() + " yet",
        hint: "Create a " + a(ge)[p.value].toLowerCase() + " from blank or from an existing one.",
        cta: "New " + a(ge)[p.value].toLowerCase(),
        "cta-icon": "tabler:plus",
        onCta: F[5] || (F[5] = (G) => a(d)({ kind: p.value }))
      }, null, 8, ["icon", "title", "hint", "cta"])) : C.value ? (l(), i(Y, { key: 6 }, [
        t("div", Ft, [
          s(a(Ve), {
            modelValue: h.value,
            "onUpdate:modelValue": F[6] || (F[6] = (G) => h.value = G),
            options: V,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Show resources"
          }, null, 8, ["modelValue"]),
          s(a(ka), { class: "mail-search" }, {
            default: N(() => [
              s(a($a), null, {
                default: N(() => [
                  s(a(M), {
                    icon: x.value ? "tabler:loader-2" : "tabler:search",
                    class: ce({ spin: x.value }),
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "class"])
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: n.value,
                "onUpdate:modelValue": F[7] || (F[7] = (G) => n.value = G),
                fluid: "",
                type: "search",
                maxlength: "1024",
                "aria-label": "Search " + P.value.title.toLowerCase(),
                placeholder: "Search names and content…"
              }, null, 8, ["modelValue", "aria-label"])
            ]),
            _: 1
          }),
          t("span", Jt, b(m.value), 1)
        ]),
        g.value.length ? (l(), O(a(ga), {
          key: 1,
          value: g.value,
          "data-key": (G) => G.kind + "/" + G.name,
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": P.value.title } },
          onRowClick: F[8] || (F[8] = (G) => oe(G.data))
        }, {
          default: N(() => [
            s(a(me), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: N(({ data: G }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: G.title,
                  onClick: Ce((re) => oe(G), ["stop"])
                }, null, 8, ["label", "onClick"]),
                G.description ? (l(), i("span", Kt, b(G.description), 1)) : _("", !0)
              ]),
              _: 1
            }),
            p.value ? _("", !0) : (l(), O(a(me), {
              key: 0,
              header: "Kind",
              "header-class": "mail-col-kind",
              "body-class": "mail-col-kind"
            }, {
              body: N(({ data: G }) => [
                t("span", Yt, [
                  s(a(M), {
                    icon: a(ye)[G.kind],
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  Q(b(a(ge)[G.kind]), 1)
                ])
              ]),
              _: 1
            })),
            p.value === "message" ? (l(), O(a(me), {
              key: 1,
              header: "Base template"
            }, {
              body: N(({ data: G }) => [
                le(G) === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i(Y, { key: 1 }, [
                  Q(b(le(G)), 1)
                ], 64))
              ]),
              _: 1
            })) : _("", !0),
            s(a(me), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: N(({ data: G }) => [
                s(Va, { resource: G }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            p.value !== "part" ? (l(), O(a(me), {
              key: 2,
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: N(({ data: G }) => [
                Q(b(j(G)), 1)
              ]),
              _: 1
            })) : _("", !0),
            s(a(me), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: N(({ data: G }) => [
                t("span", Gt, b(G.state === "original" ? "—" : a(Fa)(G.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value", "data-key", "pt"])) : (l(), i("p", Wt, "Nothing matches. Try another name or a word from the template.")),
        T.value ? (l(), i("div", Zt, [
          B.value ? (l(), i("span", Qt, b(B.value), 1)) : _("", !0),
          s(a(D), {
            label: B.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: v.value,
            disabled: x.value,
            onClick: w
          }, null, 8, ["label", "loading", "disabled"])
        ])) : _("", !0)
      ], 64)) : _("", !0),
      s(Nt, {
        visible: E.value,
        onClose: F[9] || (F[9] = (G) => E.value = !1)
      }, null, 8, ["visible"]),
      c.value ? (l(), O(dt, {
        key: 7,
        visible: I.value,
        onClose: F[10] || (F[10] = (G) => I.value = !1),
        onChanged: K
      }, null, 8, ["visible"])) : _("", !0)
    ], 64));
  }
}), Xt = /* @__PURE__ */ ne({
  __name: "SettingsDraftActions",
  props: {
    busy: { type: Boolean },
    discardDisabled: { type: Boolean },
    reviewDisabled: { type: Boolean }
  },
  emits: ["discard", "review"],
  setup(e) {
    return (r, o) => (l(), i(Y, null, [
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
        onClick: o[0] || (o[0] = (u) => r.$emit("discard"))
      }, {
        icon: N(() => [
          s(a(M), {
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
        onClick: o[1] || (o[1] = (u) => r.$emit("review", u.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
});
function es(e) {
  return JSON.parse(JSON.stringify(e));
}
function xe(e) {
  const r = es(e);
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
function as(e, r) {
  return JSON.stringify(xe(e)) === JSON.stringify(xe(r));
}
function ls(e, r, o, u, k) {
  const d = { type: "object", properties: {} };
  return e === "message" ? {
    kind: e,
    name: r,
    title: o,
    description: u,
    base: k,
    subject: o,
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
    title: o,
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
  } : { kind: e, name: r, title: o, description: u, schema: d, samples: {}, html: `<p>{{ site.title }}</p>
`, text: `{{ site.title }}
` };
}
function ts(e) {
  if (typeof e == "string") return JSON.stringify(e);
  if (typeof e == "number" || typeof e == "boolean") return String(e);
}
function ss(e) {
  const r = [], o = e.samples;
  for (const [u, k] of Object.entries(e.schema.properties)) {
    const d = ts(o[u] ?? k.default ?? (k.type === "string" ? "" : null));
    d !== void 0 && r.push(`${JSON.stringify(u)}, ${d}`);
  }
  return r.length ? `{{ include "/part/${e.name}" map(${r.join(", ")}) }}` : `{{ include "/part/${e.name}" }}`;
}
function il(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ assets.${e} }}` : `{{ assets[${JSON.stringify(e)}] }}`;
}
function is(e, r, o) {
  return `<img src="${il(e)}" alt="${r.replace(/"/g, "&quot;")}" style="display:block;border:0;max-width:100%;height:auto;">`;
}
const ns = /* @__PURE__ */ new Set(["site", "sender", "message", "assets", "vars"]);
function os(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) && !ns.has(e) ? `{{ ${e} }}` : /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ vars.${e} }}` : `{{ vars[${JSON.stringify(e)}] }}`;
}
const rs = "{{ block body() }}{{ end }}", us = { class: "mail-picker-search" }, ds = ["for"], cs = {
  key: 0,
  class: "mail-kind"
}, vs = { key: 1 }, ms = {
  key: 0,
  class: "mail-picker-more"
}, fs = {
  key: 1,
  class: "mail-picker-error"
}, bs = {
  key: 0,
  role: "alert"
}, ys = {
  key: 2,
  class: "mail-picker-more"
}, Ye = /* @__PURE__ */ ne({
  __name: "ResourcePicker",
  props: /* @__PURE__ */ da({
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
    const r = e, o = Ba(e, "modelValue"), { library: u } = pe(), k = f(""), d = ke([]), $ = f(!1), c = f(!1), p = f(!1), h = f(""), n = fe(), y = _e();
    async function S() {
      const R = y();
      p.value = !0, h.value = "";
      try {
        const U = r.names?.slice(0, Me), B = U && !U.length ? { items: [] } : await u.search(r.kind, k.value || void 0, U);
        if (!R()) return;
        d.value = B.items, $.value = !!B.next_cursor || (r.names?.length ?? 0) > Me, c.value = !0, h.value = "";
      } catch (U) {
        R() && (h.value = ie(U, "The choices could not be loaded."));
      } finally {
        R() && (p.value = !1);
      }
    }
    let g;
    X(k, () => {
      clearTimeout(g), g = setTimeout(() => {
        S();
      }, 250);
    }), X(() => [r.kind, r.names?.join(",")], () => {
      c.value = !1, d.value = [], $.value = !1, h.value = "", S();
    }), la(() => clearTimeout(g));
    function T() {
      !c.value && !p.value && S();
    }
    const L = q(() => `Loading ${ia[r.kind].toLowerCase()}…`), x = q(() => p.value || !c.value && !h.value ? L.value : h.value ? h.value : k.value ? "Nothing matches." : "Nothing to choose yet."), C = q(() => {
      const R = d.value.filter((B) => B.name !== r.exclude).map((B) => ({ value: B.name, label: B.title })), U = o.value;
      return U && !R.some((B) => B.value === U) && !r.extra?.some((B) => B.value === U) && R.unshift({ value: U, label: u.title(r.kind, U) ?? U }), [...r.extra ?? [], ...R];
    }), v = q(() => {
      const R = o.value;
      return R ? r.extra?.find((U) => U.value === R)?.label ?? u.title(r.kind, R) : "";
    });
    return (R, U) => (l(), O(a(wa), {
      modelValue: o.value,
      "onUpdate:modelValue": U[3] || (U[3] = (B) => o.value = B),
      options: C.value,
      "option-label": "label",
      "option-value": "value",
      "append-to": "self",
      "input-id": e.inputId,
      placeholder: e.placeholder,
      "aria-label": e.label,
      disabled: e.disabled,
      "show-clear": e.showClear,
      fluid: e.fluid,
      "empty-message": x.value,
      onBeforeShow: T
    }, {
      header: N(() => [
        t("div", us, [
          t("label", {
            class: "mail-sr-only",
            for: a(n)
          }, "Search " + b(e.label.toLowerCase()), 9, ds),
          s(a(ve), {
            id: a(n),
            modelValue: k.value,
            "onUpdate:modelValue": U[0] || (U[0] = (B) => k.value = B),
            type: "search",
            size: "small",
            fluid: "",
            placeholder: "Search…",
            onKeydown: U[1] || (U[1] = Ce(() => {
            }, ["stop"]))
          }, null, 8, ["id", "modelValue"])
        ])
      ]),
      value: N(({ value: B, placeholder: ee }) => [
        B ? (l(), i("span", cs, [
          s(a(M), {
            icon: a(ye)[e.kind],
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Q(b(v.value ?? ""), 1)
        ])) : (l(), i("span", vs, b(ee), 1))
      ]),
      footer: N(() => [
        p.value && C.value.length ? (l(), i("p", ms, b(L.value), 1)) : h.value ? (l(), i("div", fs, [
          C.value.length ? (l(), i("span", bs, b(h.value), 1)) : _("", !0),
          s(a(D), {
            type: "button",
            size: "small",
            text: "",
            label: "Retry",
            onClick: U[2] || (U[2] = Ce((B) => S(), ["stop"]))
          })
        ])) : $.value ? (l(), i("p", ys, "Showing the first matches. Search to find others.")) : _("", !0)
      ]),
      _: 1
    }, 8, ["modelValue", "options", "input-id", "placeholder", "aria-label", "disabled", "show-clear", "fluid", "empty-message"]));
  }
}), ps = {
  class: "mail-preview",
  "aria-label": "Preview"
}, hs = { class: "mail-preview-bar" }, gs = {
  key: 0,
  class: "mail-preview-with"
}, ks = ["for"], $s = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ws = {
  key: 1,
  class: "mail-field-hint"
}, _s = {
  key: 1,
  class: "mail-preview-busy",
  role: "status"
}, xs = {
  key: 2,
  class: "mail-preview-envelope"
}, Cs = ["aria-busy"], Vs = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Ss = {
  key: 1,
  class: "mail-muted mail-preview-empty"
}, Ts = ["srcdoc", "title"], Rs = {
  key: 1,
  class: "mail-preview-text"
}, Us = {
  key: 3,
  class: "mail-preview-foot mail-preview-problem",
  role: "status"
}, Ls = {
  key: 4,
  class: "mail-preview-foot mail-preview-problem",
  role: "alert"
}, As = {
  key: 5,
  class: "mail-preview-foot"
}, Is = /* @__PURE__ */ ne({
  __name: "PreviewPane",
  props: {
    draft: {},
    messages: {}
  },
  emits: ["problem"],
  setup(e, { emit: r }) {
    const o = e, u = r, { library: k, delivery: d } = pe(), $ = { message: fe() }, c = f("email"), p = f("desktop"), h = [{ label: "Email", value: "email" }, { label: "Plain text", value: "text" }], n = [{ label: "Desktop", value: "desktop", icon: "tabler:device-desktop" }, { label: "Phone", value: "phone", icon: "tabler:device-mobile" }], y = f(""), S = f(""), g = f("");
    async function T() {
      if (o.draft.kind === "message") return;
      const m = o.messages?.slice(0, Me);
      try {
        const j = m && !m.length ? void 0 : await k.search("message", void 0, m);
        S.value = j?.items[0]?.name ?? "", (!y.value || o.messages && !o.messages.includes(y.value)) && (y.value = S.value), g.value = "";
      } catch (j) {
        g.value = ie(j, "The messages could not be loaded.");
      }
    }
    X(() => o.messages?.join(","), () => {
      T();
    }, { immediate: !0 });
    const L = q(() => o.draft.kind !== "message" && y.value && y.value === S.value ? "The first message in the library. Choose another to see it around different content." : ""), x = q(() => o.draft.kind === "message" ? o.draft.name : y.value), C = ke(), v = f(!1), R = f(), U = f(""), B = _e();
    let ee, ae = !1, H = !1;
    async function A() {
      const m = x.value;
      if (!m) return;
      if (ae) {
        H = !0;
        return;
      }
      ae = !0;
      const j = B();
      v.value = !0;
      try {
        const le = await se.preview(m, [o.draft]);
        if (!j()) return;
        C.value = le, R.value = void 0, U.value = "";
      } catch (le) {
        if (!j()) return;
        const oe = Fe(le);
        R.value = oe ? { ...oe, previewOf: m } : void 0, U.value = R.value ? "" : ie(le, "The preview could not be rendered.");
      } finally {
        ae = !1, j() && (v.value = !1), H && (H = !1, A());
      }
    }
    function w() {
      clearTimeout(ee), ee = setTimeout(() => {
        A();
      }, 450);
    }
    X(() => JSON.stringify(o.draft), w), X(x, () => {
      C.value = void 0, A();
    }, { immediate: !0 }), X(R, (m) => u("problem", m)), la(() => clearTimeout(ee));
    const P = q(() => C.value?.html ? Ca(C.value.html, C.value.inline_assets) : ""), V = q(() => {
      const m = d.value?.from;
      return m ? m.name ? `${m.name} <${m.address}>` : m.address : "";
    });
    return (m, j) => (l(), i("section", ps, [
      t("div", hs, [
        s(a(Ve), {
          modelValue: c.value,
          "onUpdate:modelValue": j[0] || (j[0] = (le) => c.value = le),
          options: h,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview format"
        }, null, 8, ["modelValue"]),
        c.value === "email" ? (l(), O(a(Ve), {
          key: 0,
          modelValue: p.value,
          "onUpdate:modelValue": j[1] || (j[1] = (le) => p.value = le),
          options: n,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview width"
        }, {
          option: N(({ option: le }) => [
            s(a(M), {
              class: "mail-preview-format-icon",
              icon: le.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            Q(b(le.label), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])) : _("", !0)
      ]),
      e.draft.kind !== "message" ? (l(), i("div", gs, [
        t("label", {
          for: $.message
        }, "Preview with", 8, ks),
        s(Ye, {
          class: "mail-preview-picker",
          modelValue: y.value,
          "onUpdate:modelValue": j[2] || (j[2] = (le) => y.value = le),
          kind: "message",
          label: "Preview with",
          "input-id": $.message,
          names: e.messages,
          placeholder: "Choose a message…"
        }, null, 8, ["modelValue", "input-id", "names"]),
        g.value ? (l(), i("small", $s, b(g.value), 1)) : L.value ? (l(), i("small", ws, b(L.value), 1)) : _("", !0)
      ])) : _("", !0),
      v.value && C.value ? (l(), i("p", _s, [
        s(a(M), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        j[3] || (j[3] = Q("Updating the preview…", -1))
      ])) : _("", !0),
      C.value ? (l(), i("dl", xs, [
        V.value ? (l(), i(Y, { key: 0 }, [
          j[4] || (j[4] = t("dt", null, "From", -1)),
          t("dd", null, b(V.value), 1)
        ], 64)) : _("", !0),
        j[5] || (j[5] = t("dt", null, "Subject", -1)),
        t("dd", null, b(C.value.subject), 1)
      ])) : _("", !0),
      t("div", {
        class: ce(["mail-preview-body", ["mail-preview-" + p.value, { "mail-preview-stale": R.value || U.value }]]),
        "aria-busy": v.value
      }, [
        !C.value && v.value ? (l(), i("p", Vs, [
          s(a(M), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          j[6] || (j[6] = Q("Rendering preview…", -1))
        ])) : x.value ? C.value ? (l(), i(Y, { key: 2 }, [
          c.value === "email" ? (l(), i("iframe", {
            key: 0,
            class: "mail-preview-frame",
            sandbox: "",
            srcdoc: P.value,
            title: "Email preview: " + (C.value.subject ?? "")
          }, null, 8, Ts)) : (l(), i("pre", Rs, b(C.value.text), 1))
        ], 64)) : _("", !0) : (l(), i("p", Ss, "Choose a message to see this " + b(e.draft.kind === "base" ? "base template" : "part") + " around real content.", 1))
      ], 10, Cs),
      (l(!0), i(Y, null, be(C.value?.warnings ?? [], (le) => (l(), i("p", {
        key: le.code,
        class: "mail-preview-foot mail-preview-warning",
        role: "status"
      }, [
        s(a(M), {
          icon: "tabler:scissors",
          "aria-hidden": "true"
        }),
        t("span", null, b(a(Ha)(le)), 1)
      ]))), 128)),
      R.value ? (l(), i("p", Us, [
        s(a(M), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, b(C.value ? "The preview shows the last version that rendered." : "Nothing to show until it renders.") + " The problem is shown beside the source.", 1)
      ])) : U.value ? (l(), i("p", Ls, [
        s(a(M), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, b(U.value), 1)
      ])) : (l(), i("p", As, [
        s(a(M), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        Q(" " + b(e.draft.kind === "message" ? "Filled with the sample values from Variables." : "Your unsaved version around a real message, filled with its sample values."), 1)
      ]))
    ]));
  }
}), js = { class: "kx-modal-head-icon" }, Es = { class: "kx-modal-head-text" }, Ns = { class: "kx-modal-head-sub" }, Ms = { class: "mail-change-list" }, zs = { class: "mail-muted" }, Os = { class: "mail-field" }, Ps = ["for"], Ds = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "alert"
}, qs = { class: "mail-failure-body" }, Bs = { class: "mail-dependents" }, Hs = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, Fs = /* @__PURE__ */ ne({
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
    const o = e, u = r, { library: k, go: d } = pe(), $ = f(""), c = fe();
    X(() => o.visible, (y) => {
      y && ($.value = o.suggestedNote ?? "");
    }), we(() => o.visible);
    const p = q(() => {
      const y = o.saved, S = o.draft, g = [];
      return (y.title !== S.title || y.description !== S.description) && g.push("Name and description"), y.base !== S.base && g.push(`Base template: ${k.title("base", S.base ?? "") ?? S.base}`), y.subject !== S.subject && g.push("Subject"), y.html !== S.html && g.push("HTML"), y.text !== S.text && g.push("Plain text"), (JSON.stringify(y.schema.properties) !== JSON.stringify(S.schema.properties) || JSON.stringify(y.schema.required ?? []) !== JSON.stringify(S.schema.required ?? [])) && g.push(S.kind === "message" ? "Variables" : "Inputs"), JSON.stringify(y.samples) !== JSON.stringify(S.samples) && g.push("Sample values"), g;
    }), h = q(() => o.draft.kind === "message" ? "Email sent after you save uses this version." : `Every message that uses this ${ge[o.draft.kind].toLowerCase()} changes when you save.`), n = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (y, S) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !e.busy,
      "close-on-escape": !e.busy,
      class: "mail-dialog",
      pt: n,
      "aria-label": "Review changes",
      "onUpdate:visible": S[3] || (S[3] = (g) => {
        g || u("close");
      })
    }, {
      header: N(() => [
        t("span", js, [
          s(a(M), {
            icon: "tabler:checklist",
            "aria-hidden": "true"
          })
        ]),
        t("span", Es, [
          S[4] || (S[4] = t("span", { class: "kx-modal-head-title" }, "Review changes", -1)),
          t("span", Ns, b(e.draft.title), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Keep editing",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: S[2] || (S[2] = (g) => u("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Save",
          type: "submit",
          form: "mail-review",
          loading: e.busy,
          disabled: !!e.dependents
        }, null, 8, ["loading", "disabled"])
      ]),
      default: N(() => [
        t("form", {
          id: "mail-review",
          class: "mail-form",
          onSubmit: S[1] || (S[1] = Ce((g) => u("save", $.value.trim()), ["prevent"]))
        }, [
          t("div", null, [
            S[5] || (S[5] = t("p", { class: "mail-field-label" }, "Changed", -1)),
            t("ul", Ms, [
              (l(!0), i(Y, null, be(p.value, (g) => (l(), i("li", { key: g }, b(g), 1))), 128))
            ])
          ]),
          t("p", zs, b(h.value) + " The previous version stays in History.", 1),
          t("div", Os, [
            t("label", {
              class: "mail-field-label",
              for: a(c)
            }, "Note for History", 8, Ps),
            s(a(ve), {
              id: a(c),
              modelValue: $.value,
              "onUpdate:modelValue": S[0] || (S[0] = (g) => $.value = g),
              placeholder: "What changed and why…",
              disabled: e.busy
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          e.dependents ? (l(), i("div", Ds, [
            s(a(M), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("div", qs, [
              t("strong", null, b(e.dependents.names.length === 1 ? "1 message would break" : e.dependents.names.length + " messages would break") + ".", 1),
              t("span", null, b(e.dependents.reason), 1),
              t("span", Bs, [
                (l(!0), i(Y, null, be(e.dependents.names, (g) => (l(), O(a(D), {
                  key: g,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: a(k).title("message", g) ?? g,
                  onClick: (T) => {
                    u("close"), a(d)({ name: "resource", kind: "message", resource: g, section: "content" });
                  }
                }, null, 8, ["label", "onClick"]))), 128))
              ])
            ])
          ])) : e.error ? (l(), i("p", Hs, b(e.error), 1)) : _("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), Js = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ws = { class: "kx-modal-head-icon" }, Ks = { class: "kx-modal-head-text" }, Ys = { class: "kx-modal-head-title" }, Gs = { class: "mail-field" }, Zs = ["for"], Qs = { class: "kx-modal-head-icon" }, Xs = { class: "kx-modal-head-text" }, ei = { class: "kx-modal-head-title" }, ai = /* @__PURE__ */ ne({
  __name: "InsertMenu",
  props: {
    draft: {},
    face: {}
  },
  emits: ["insert"],
  setup(e, { expose: r, emit: o }) {
    const u = e, k = o, { library: d } = pe(), $ = f(), c = f(""), p = f({});
    async function h(A) {
      try {
        const w = await d.search(A);
        p.value = { ...p.value, [A]: w };
      } catch (w) {
        c.value = ie(w, A === "part" ? "The parts could not be loaded." : "The images could not be loaded.");
      }
    }
    function n(A) {
      c.value = "", p.value = {}, h("part"), u.face === "html" && h("asset"), $.value?.toggle(A);
    }
    const y = f(), S = f();
    we(() => !!y.value);
    function g(A) {
      S.value = void 0, y.value = A;
    }
    function T() {
      const A = y.value, w = S.value;
      y.value = void 0, !(!A || !w) && (A === "part" ? C(w) : B(w, d.title("asset", w) ?? w));
    }
    r({ toggle: n });
    const L = [
      { name: "site.title", label: "Workspace name" },
      { name: "site.url", label: "Workspace address" },
      { name: "sender.name", label: "Sender’s name" },
      { name: "message.subject", label: "Subject" }
    ], x = (A) => ({ label: A, disabled: !0, icon: "tabler:loader-2" });
    async function C(A) {
      c.value = "";
      try {
        k("insert", ss(await se.get({ kind: "part", name: A })));
      } catch (w) {
        c.value = ie(w, "The part could not be read.");
      }
    }
    const v = f(), R = f(""), U = fe();
    we(() => !!v.value);
    async function B(A, w) {
      c.value = "";
      try {
        await se.get({ kind: "asset", name: A }), v.value = { name: A, title: w }, R.value = w;
      } catch (P) {
        c.value = ie(P, "The image could not be read.");
      }
    }
    function ee() {
      v.value && (k("insert", is(v.value.name, R.value)), v.value = void 0);
    }
    const ae = q(() => {
      const A = Object.entries(u.draft.schema.properties).map(([m]) => ({
        label: m,
        icon: "tabler:variable",
        command: () => k("insert", u.draft.kind === "part" ? `{{ .${m} }}` : os(m))
      })), w = [{
        label: u.draft.kind === "part" ? "Inputs and values" : "Variables and values",
        items: [...A, ...L.map((m) => ({
          label: m.label,
          icon: "tabler:world",
          command: () => k("insert", `{{ ${m.name} }}`)
        }))]
      }], P = p.value.part, V = (P?.items ?? []).filter((m) => !(u.draft.kind === "part" && m.name === u.draft.name));
      if (w.push({ label: "Parts", items: P ? V.length ? [
        ...V.map((m) => ({ label: m.title, icon: ye.part, command: () => {
          C(m.name);
        } })),
        ...P.next_cursor ? [{ label: "Find another part…", icon: "tabler:search", command: () => g("part") }] : []
      ] : [{ label: "There are no parts to include yet.", disabled: !0 }] : [x("Loading parts…")] }), u.face === "html") {
        const m = p.value.asset, j = m?.items ?? [];
        w.push({ label: "Images", items: m ? j.length ? [
          ...j.map((le) => ({ label: le.title, icon: ye.asset, command: () => {
            B(le.name, le.title);
          } })),
          ...m.next_cursor ? [{ label: "Find another image…", icon: "tabler:search", command: () => g("asset") }] : []
        ] : [{ label: "There are no images yet. Upload one in Images.", disabled: !0 }] : [x("Loading images…")] });
      }
      return u.draft.kind === "base" && w.push({ label: "Layout", items: [{
        label: "Message body",
        icon: "tabler:layout-rows",
        command: () => k("insert", rs)
      }] }), w;
    }), H = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (A, w) => (l(), i(Y, null, [
      s(a(zl), {
        ref_key: "menu",
        ref: $,
        model: ae.value,
        popup: "",
        "aria-label": "Insert into " + (e.face === "html" ? "HTML" : "plain text"),
        pt: { root: { style: "max-height: min(420px, 70vh); overflow-y: auto; min-width: 260px" } }
      }, {
        itemicon: N(({ item: P, class: V }) => [
          P.icon ? (l(), O(a(M), {
            key: 0,
            icon: P.icon,
            class: ce(V),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"])) : _("", !0)
        ]),
        _: 1
      }, 8, ["model", "aria-label"]),
      c.value ? (l(), i("p", Js, b(c.value), 1)) : _("", !0),
      s(a(Se), {
        visible: !!v.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: H,
        "aria-label": "Insert image",
        "onUpdate:visible": w[2] || (w[2] = (P) => {
          P || (v.value = void 0);
        })
      }, {
        header: N(() => [
          t("span", Ws, [
            s(a(M), {
              icon: "tabler:photo-plus",
              "aria-hidden": "true"
            })
          ]),
          t("span", Ks, [
            t("span", Ys, "Insert " + b(v.value?.title), 1),
            w[6] || (w[6] = t("span", { class: "kx-modal-head-sub" }, "Added at the cursor in HTML.", -1))
          ])
        ]),
        footer: N(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: w[1] || (w[1] = (P) => v.value = void 0)
          }),
          s(a(D), {
            label: "Insert image",
            type: "submit",
            form: "mail-insert-image"
          })
        ]),
        default: N(() => [
          t("form", {
            id: "mail-insert-image",
            class: "mail-form",
            onSubmit: Ce(ee, ["prevent"])
          }, [
            t("div", Gs, [
              t("label", {
                class: "mail-field-label",
                for: a(U)
              }, "Alternative text", 8, Zs),
              s(a(ve), {
                id: a(U),
                modelValue: R.value,
                "onUpdate:modelValue": w[0] || (w[0] = (P) => R.value = P),
                autofocus: ""
              }, null, 8, ["id", "modelValue"]),
              w[7] || (w[7] = t("small", { class: "mail-field-hint" }, "Shown when the image does not load, and read aloud by screen readers.", -1))
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible"]),
      s(a(Se), {
        visible: !!y.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: H,
        "aria-label": y.value === "part" ? "Find a part" : "Find an image",
        "onUpdate:visible": w[5] || (w[5] = (P) => {
          P || (y.value = void 0);
        })
      }, {
        header: N(() => [
          t("span", Qs, [
            s(a(M), {
              icon: y.value === "part" ? a(ye).part : a(ye).asset,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          t("span", Xs, [
            t("span", ei, b(y.value === "part" ? "Insert a part" : "Insert an image"), 1),
            w[8] || (w[8] = t("span", { class: "kx-modal-head-sub" }, "Search the library, then insert at the cursor.", -1))
          ])
        ]),
        footer: N(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: w[4] || (w[4] = (P) => y.value = void 0)
          }),
          s(a(D), {
            label: "Insert",
            disabled: !S.value,
            onClick: T
          }, null, 8, ["disabled"])
        ]),
        default: N(() => [
          y.value ? (l(), O(Ye, {
            key: 0,
            modelValue: S.value,
            "onUpdate:modelValue": w[3] || (w[3] = (P) => S.value = P),
            kind: y.value,
            label: y.value === "part" ? "Part" : "Image",
            fluid: "",
            exclude: y.value === "part" && e.draft.kind === "part" ? e.draft.name : void 0,
            placeholder: "Choose…"
          }, null, 8, ["modelValue", "kind", "label", "exclude"])) : _("", !0)
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])
    ], 64));
  }
}), li = ["disabled", "inert"], ti = { class: "mail-form" }, si = { class: "mail-field" }, ii = ["for"], ni = { class: "mail-field" }, oi = ["for"], ri = { class: "mail-field-hint" }, ui = { class: "mail-mono" }, di = { class: "mail-field" }, ci = ["for"], vi = { class: "mail-base-row" }, mi = ["id"], fi = { class: "mail-code-frame mail-code-subject" }, bi = { class: "mail-face-bar" }, yi = { class: "mail-code-frame mail-code-body" }, pi = /* @__PURE__ */ ne({
  __name: "SourceEditor",
  props: {
    draft: {},
    problem: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const r = ca(() => import("./CodeEditor-CCN_mhSU.js")), o = e, { go: u } = pe(), k = { base: fe(), title: fe(), description: fe(), face: fe() }, d = f("html"), $ = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], c = f(), p = f();
    function h(S) {
      c.value?.insert(S);
    }
    const n = q(() => {
      const S = o.problem;
      if (S)
        return S.face === "html" || S.face === "text" || S.face === "subject" ? S.face : d.value;
    }), y = q(() => (o.draft.kind === "message" ? "Body" : "Source") + (d.value === "html" ? ", HTML" : ", plain text"));
    return (S, g) => (l(), i("fieldset", {
      class: "mail-source-column",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      s(Ja, { label: "Name and description" }, {
        default: N(() => [
          t("div", ti, [
            t("div", si, [
              t("label", {
                class: "mail-field-label",
                for: k.title
              }, "Name", 8, ii),
              s(a(ve), {
                id: k.title,
                modelValue: e.draft.title,
                "onUpdate:modelValue": g[0] || (g[0] = (T) => e.draft.title = T)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", ni, [
              t("label", {
                class: "mail-field-label",
                for: k.description
              }, "Description", 8, oi),
              s(a(ve), {
                id: k.description,
                modelValue: e.draft.description,
                "onUpdate:modelValue": g[1] || (g[1] = (T) => e.draft.description = T)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("p", ri, [
              g[9] || (g[9] = Q("Reference ", -1)),
              t("span", ui, b(e.draft.name), 1),
              Q(", used to " + b(e.draft.kind === "message" ? "send" : "include") + " it. It cannot change.", 1)
            ])
          ])
        ]),
        _: 1
      }),
      e.draft.kind === "message" ? (l(), i(Y, { key: 0 }, [
        t("div", di, [
          t("label", {
            class: "mail-field-label",
            for: k.base
          }, "Base template", 8, ci),
          t("div", vi, [
            s(Ye, {
              modelValue: e.draft.base,
              "onUpdate:modelValue": g[2] || (g[2] = (T) => e.draft.base = T),
              kind: "base",
              label: "Base template",
              "input-id": k.base,
              class: "mail-base-select"
            }, null, 8, ["modelValue", "input-id"]),
            e.draft.base ? (l(), O(a(D), {
              key: 0,
              text: "",
              label: "Open",
              severity: "secondary",
              onClick: g[3] || (g[3] = (T) => a(u)({ name: "resource", kind: "base", resource: e.draft.base, section: "content" }))
            })) : _("", !0)
          ])
        ]),
        t("div", {
          class: ce(["mail-field", { "mail-field-invalid": n.value === "subject" }])
        }, [
          t("span", {
            id: k.face + "-subject",
            class: "mail-field-label"
          }, "Subject", 8, mi),
          t("div", fi, [
            s(a(r), {
              modelValue: e.draft.subject,
              "onUpdate:modelValue": g[4] || (g[4] = (T) => e.draft.subject = T),
              label: "Subject"
            }, null, 8, ["modelValue"])
          ]),
          e.problem && n.value === "subject" ? (l(), O(ya, {
            key: 0,
            problem: e.problem,
            draft: e.draft
          }, null, 8, ["problem", "draft"])) : _("", !0)
        ], 2)
      ], 64)) : _("", !0),
      t("div", {
        class: ce(["mail-field", { "mail-field-invalid": e.problem && n.value !== "subject" }])
      }, [
        t("div", bi, [
          s(a(Ve), {
            modelValue: d.value,
            "onUpdate:modelValue": g[5] || (g[5] = (T) => d.value = T),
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
            onClick: g[6] || (g[6] = (T) => p.value?.toggle(T))
          }, {
            icon: N(() => [
              s(a(M), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        t("div", yi, [
          d.value === "html" ? (l(), O(a(r), {
            ref_key: "editor",
            ref: c,
            key: "html",
            modelValue: e.draft.html,
            "onUpdate:modelValue": g[7] || (g[7] = (T) => e.draft.html = T),
            label: y.value
          }, null, 8, ["modelValue", "label"])) : (l(), O(a(r), {
            ref_key: "editor",
            ref: c,
            key: "text",
            modelValue: e.draft.text,
            "onUpdate:modelValue": g[8] || (g[8] = (T) => e.draft.text = T),
            label: y.value
          }, null, 8, ["modelValue", "label"]))
        ]),
        e.problem && n.value !== "subject" ? (l(), O(ya, {
          key: 0,
          problem: e.problem,
          draft: e.draft
        }, null, 8, ["problem", "draft"])) : _("", !0)
      ], 2),
      s(ai, {
        ref_key: "inserter",
        ref: p,
        draft: e.draft,
        face: d.value,
        onInsert: h
      }, null, 8, ["draft", "face"])
    ], 8, li));
  }
}), hi = { class: "mail-value-field" }, gi = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Da = /* @__PURE__ */ ne({
  __name: "ValueField",
  props: /* @__PURE__ */ da({
    type: {},
    itemType: {},
    label: {},
    disabled: { type: Boolean }
  }, {
    modelValue: { type: [null, Boolean, Number, String, Array, Object] },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ da(["invalid"], ["update:modelValue"]),
  setup(e, { emit: r }) {
    const o = e, u = Ba(e, "modelValue"), k = r, d = (C) => C === null || ["string", "number", "boolean"].includes(typeof C), $ = (C) => C === void 0 || Array.isArray(C) && C.every(d), c = (C) => C === void 0 || !!C && typeof C == "object" && !Array.isArray(C) && Object.values(C).every((v) => typeof v == "string"), p = f(!1);
    X(() => o.type, () => {
      p.value = !1;
    });
    const h = q(() => p.value ? "written" : o.type === "array" ? $(u.value) ? "list" : "written" : o.type === "object" ? c(u.value) ? "record" : "written" : o.type), n = q({
      get: () => Array.isArray(u.value) ? u.value.map((C) => C === null ? "" : String(C)).join(`
`) : "",
      set: (C) => {
        const v = C.split(`
`).map((U) => U.trim()).filter(Boolean), R = o.itemType === "number" || o.itemType === "integer";
        u.value = v.length ? v.map((U) => R && U !== "" && !Number.isNaN(Number(U)) ? Number(U) : U) : void 0;
      }
    }), y = f([]);
    X(u, (C) => {
      if (h.value !== "record") return;
      const v = C ?? {};
      JSON.stringify(Object.fromEntries(y.value.filter((R) => R.key).map((R) => [R.key, R.value]))) !== JSON.stringify(v) && (y.value = Object.entries(v).map(([R, U]) => ({ key: R, value: U })));
    }, { immediate: !0 });
    function S() {
      const C = y.value.filter((v) => v.key.trim());
      u.value = C.length ? Object.fromEntries(C.map((v) => [v.key.trim(), v.value])) : void 0;
    }
    const g = f(""), T = f("");
    X([u, h], () => {
      h.value === "written" && !T.value && (g.value = u.value === void 0 ? "" : JSON.stringify(u.value, null, 2));
    }, { immediate: !0 });
    function L(C) {
      if (g.value = C, !C.trim()) {
        T.value = "", u.value = void 0;
        return;
      }
      try {
        const v = JSON.parse(C), R = o.type === "array" ? Array.isArray(v) : !!v && typeof v == "object" && !Array.isArray(v);
        T.value = R ? "" : o.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.', R && (u.value = v);
      } catch {
        T.value = o.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.';
      }
    }
    X(T, (C) => k("invalid", C), { immediate: !0 });
    const x = [{ label: "Yes", value: !0 }, { label: "No", value: !1 }];
    return (C, v) => (l(), i("div", hi, [
      h.value === "string" ? (l(), O(a(ve), {
        key: 0,
        "model-value": typeof u.value == "string" ? u.value : "",
        "aria-label": e.label,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": v[0] || (v[0] = (R) => u.value = R || void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : h.value === "number" || h.value === "integer" ? (l(), O(a(Pl), {
        key: 1,
        "model-value": typeof u.value == "number" ? u.value : null,
        "aria-label": e.label,
        "max-fraction-digits": h.value === "integer" ? 0 : 6,
        "use-grouping": !1,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": v[1] || (v[1] = (R) => u.value = R ?? void 0)
      }, null, 8, ["model-value", "aria-label", "max-fraction-digits", "disabled"])) : h.value === "boolean" ? (l(), O(a(Ve), {
        key: 2,
        "model-value": typeof u.value == "boolean" ? u.value : null,
        options: x,
        "option-label": "label",
        "option-value": "value",
        "aria-label": e.label,
        disabled: e.disabled,
        "onUpdate:modelValue": v[2] || (v[2] = (R) => u.value = typeof R == "boolean" ? R : void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : h.value === "list" ? (l(), O(a(ma), {
        key: 3,
        modelValue: n.value,
        "onUpdate:modelValue": v[3] || (v[3] = (R) => n.value = R),
        "aria-label": e.label,
        rows: "3",
        "auto-resize": "",
        disabled: e.disabled,
        fluid: "",
        placeholder: "One item per line"
      }, null, 8, ["modelValue", "aria-label", "disabled"])) : h.value === "record" ? (l(), i(Y, { key: 4 }, [
        (l(!0), i(Y, null, be(y.value, (R, U) => (l(), i("div", {
          key: U,
          class: "mail-value-entry"
        }, [
          s(a(ve), {
            modelValue: R.key,
            "onUpdate:modelValue": [(B) => R.key = B, S],
            "aria-label": e.label + ", name " + (U + 1),
            placeholder: "Name",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(ve), {
            modelValue: R.value,
            "onUpdate:modelValue": [(B) => R.value = B, S],
            "aria-label": e.label + ", value " + (U + 1),
            placeholder: "Value",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(D), {
            text: "",
            severity: "secondary",
            size: "small",
            "aria-label": "Remove " + (R.key || "entry"),
            disabled: e.disabled,
            onClick: (B) => {
              y.value.splice(U, 1), S();
            }
          }, {
            icon: N(() => [
              s(a(M), {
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
          onClick: v[4] || (v[4] = (R) => y.value.push({ key: "", value: "" }))
        }, {
          icon: N(() => [
            s(a(M), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64)) : (l(), i(Y, { key: 5 }, [
        s(a(ma), {
          "model-value": g.value,
          "aria-label": e.label,
          rows: "3",
          "auto-resize": "",
          class: "mail-mono-input",
          invalid: !!T.value,
          disabled: e.disabled,
          fluid: "",
          "onUpdate:modelValue": L
        }, null, 8, ["model-value", "aria-label", "invalid", "disabled"]),
        T.value ? (l(), i("small", gi, b(T.value), 1)) : _("", !0)
      ], 64)),
      (e.type === "array" || e.type === "object") && h.value !== "written" ? (l(), O(a(D), {
        key: 6,
        link: "",
        size: "small",
        class: "mail-inline-link",
        label: "Write it as data",
        disabled: e.disabled,
        onClick: v[5] || (v[5] = (R) => p.value = !0)
      }, null, 8, ["disabled"])) : _("", !0)
    ]));
  }
}), ki = ["disabled", "inert"], $i = { class: "mail-sr-only" }, wi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, _i = {
  key: 1,
  class: "mail-muted"
}, xi = ["aria-label"], Ci = { class: "mail-variable-grid" }, Vi = { class: "mail-field" }, Si = { class: "mail-field" }, Ti = { class: "mail-field" }, Ri = ["id"], Ui = { class: "mail-variable-check" }, Li = { class: "mail-field" }, Ai = { class: "mail-variable-values" }, Ii = {
  key: 0,
  class: "mail-field"
}, ji = { class: "mail-field" }, Ei = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Ni = /* @__PURE__ */ ne({
  __name: "VariablesEditor",
  props: {
    draft: {},
    label: {},
    problem: {},
    disabled: { type: Boolean }
  },
  emits: ["invalid"],
  setup(e, { emit: r }) {
    const o = e, u = r, k = [
      { value: "string", label: "Text" },
      { value: "number", label: "Number" },
      { value: "integer", label: "Whole number" },
      { value: "boolean", label: "Yes or no" },
      { value: "array", label: "List" },
      { value: "object", label: "Record" }
    ];
    let d = 0;
    function $(T) {
      const L = new Set(T.schema.required ?? []);
      return Object.entries(T.schema.properties).map(([x, C]) => {
        const v = C.items;
        return {
          id: d++,
          name: x,
          schema: C,
          title: typeof C.title == "string" ? C.title : "",
          type: k.some((R) => R.value === C.type) ? C.type : "string",
          itemType: typeof v?.type == "string" ? v.type : void 0,
          required: L.has(x),
          description: typeof C.description == "string" ? C.description : "",
          sample: T.samples[x],
          fallback: C.default,
          valueErrors: { sample: "", fallback: "" }
        };
      });
    }
    const c = f([]);
    c.value = $(o.draft), X(() => o.draft, (T) => {
      c.value = $(T);
    });
    function p(T, L) {
      if (L === void 0) return !0;
      switch (T.type) {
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
    function h(T, L) {
      T.type = L, p(T, T.sample) || (T.sample = void 0), p(T, T.fallback) || (T.fallback = void 0);
    }
    const n = q(() => c.value.map((T) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(T.name) ? c.value.some((L) => L !== T && L.name === T.name) ? "Another one has this name." : T.valueErrors.sample || T.valueErrors.fallback || "" : "Use letters, digits and underscores, starting with a letter."));
    X(n, (T) => u("invalid", T.some(Boolean)), { immediate: !0 }), X(c, (T) => {
      if (n.value.some(Boolean)) return;
      const L = {}, x = {};
      for (const v of T) {
        const R = { ...v.schema, type: v.type };
        for (const [U, B] of [["title", v.title], ["description", v.description]])
          B ? R[U] = B : delete R[U];
        v.fallback !== void 0 ? R.default = v.fallback : delete R.default, L[v.name] = R, v.sample !== void 0 && (x[v.name] = v.sample);
      }
      const C = T.filter((v) => v.required).map((v) => v.name);
      o.draft.schema = { ...o.draft.schema, properties: L, required: C.length ? C : void 0 }, o.draft.samples = x;
    }, { deep: !0 });
    function y() {
      let T = c.value.length + 1;
      for (; c.value.some((L) => L.name === `value_${T}`); ) T++;
      c.value.push({
        id: d++,
        name: `value_${T}`,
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
    const S = q(() => o.draft.kind === "part"), g = q(() => o.problem && (o.problem.face === "variables" || o.problem.face === "samples") ? `${ht[o.problem.face]}: ${o.problem.engine ?? o.problem.message}` : "");
    return (T, L) => (l(), i("fieldset", {
      class: "mail-variables",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      t("legend", $i, b(e.label), 1),
      g.value ? (l(), i("p", wi, b(g.value), 1)) : _("", !0),
      c.value.length ? (l(), i("ul", {
        key: 2,
        class: "mail-variable-list",
        "aria-label": e.label
      }, [
        (l(!0), i(Y, null, be(c.value, (x, C) => (l(), i("li", {
          key: x.id,
          class: ce(["mail-variable-card", { "mail-variable-invalid": n.value[C] }])
        }, [
          t("div", Ci, [
            t("label", Vi, [
              L[0] || (L[0] = t("span", { class: "mail-field-label" }, "Name in templates", -1)),
              s(a(ve), {
                modelValue: x.name,
                "onUpdate:modelValue": (v) => x.name = v,
                class: "mail-mono-input",
                invalid: !!n.value[C] && !x.valueErrors.sample && !x.valueErrors.fallback
              }, null, 8, ["modelValue", "onUpdate:modelValue", "invalid"])
            ]),
            t("label", Si, [
              L[1] || (L[1] = t("span", { class: "mail-field-label" }, "Label", -1)),
              s(a(ve), {
                modelValue: x.title,
                "onUpdate:modelValue": (v) => x.title = v,
                placeholder: x.name
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            t("div", Ti, [
              t("span", {
                id: "type-" + x.id,
                class: "mail-field-label"
              }, "Type", 8, Ri),
              s(a(wa), {
                "model-value": x.type,
                options: k,
                "option-label": "label",
                "option-value": "value",
                "append-to": "self",
                "aria-labelledby": "type-" + x.id,
                "onUpdate:modelValue": (v) => h(x, v)
              }, null, 8, ["model-value", "aria-labelledby", "onUpdate:modelValue"])
            ]),
            t("label", Ui, [
              s(a(Ol), {
                modelValue: x.required,
                "onUpdate:modelValue": (v) => x.required = v,
                binary: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              L[2] || (L[2] = t("span", null, "Required", -1))
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-variable-remove",
              "aria-label": "Remove " + x.name,
              title: "Remove " + x.name,
              onClick: (v) => c.value.splice(C, 1)
            }, {
              icon: N(() => [
                s(a(M), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "onClick"])
          ]),
          t("label", Li, [
            L[3] || (L[3] = t("span", { class: "mail-field-label" }, "Description", -1)),
            s(a(ve), {
              modelValue: x.description,
              "onUpdate:modelValue": (v) => x.description = v,
              placeholder: "What senders put here"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          t("div", Ai, [
            S.value ? (l(), i("div", Ii, [
              L[4] || (L[4] = t("span", { class: "mail-field-label" }, "Default", -1)),
              s(Da, {
                modelValue: x.fallback,
                "onUpdate:modelValue": (v) => x.fallback = v,
                type: x.type,
                "item-type": x.itemType,
                label: "Default of " + x.name,
                onInvalid: (v) => x.valueErrors.fallback = v
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])) : _("", !0),
            t("div", ji, [
              L[5] || (L[5] = t("span", { class: "mail-field-label" }, "Sample value", -1)),
              s(Da, {
                modelValue: x.sample,
                "onUpdate:modelValue": (v) => x.sample = v,
                type: x.type,
                "item-type": x.itemType,
                label: "Sample value of " + x.name,
                onInvalid: (v) => x.valueErrors.sample = v
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])
          ]),
          n.value[C] ? (l(), i("small", Ei, b(x.name) + ": " + b(n.value[C]), 1)) : _("", !0)
        ], 2))), 128))
      ], 8, xi)) : (l(), i("p", _i, b(e.draft.title) + " takes no " + b(e.label.toLowerCase()) + " yet.", 1)),
      t("div", null, [
        s(a(D), {
          label: S.value ? "Add input" : "Add variable",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: y
        }, {
          icon: N(() => [
            s(a(M), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label"])
      ])
    ], 8, ki));
  }
}), Mi = { class: "kx-modal-head-icon" }, zi = {
  key: 0,
  class: "kx-modal-head-text"
}, Oi = { class: "kx-modal-head-title" }, Pi = {
  key: 0,
  class: "kx-modal-head-sub"
}, Di = {
  key: 1,
  class: "kx-modal-head-sub"
}, qi = {
  key: 0,
  class: "mail-form"
}, Bi = { class: "mail-face-bar" }, Hi = {
  key: 0,
  class: "mail-version-subject"
}, Fi = { class: "mail-mono-block" }, Ji = {
  key: 1,
  class: "mail-code-frame mail-code-version"
}, Wi = /* @__PURE__ */ ne({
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
    const o = ca(() => import("./CodeEditor-CCN_mhSU.js")), u = ca(() => import("./DiffView-CWHbdsJf.js")), k = e, d = r;
    we(() => !!k.revision);
    const $ = f("version"), c = f("html");
    X(() => k.revision, (L) => {
      L && ($.value = k.compare ? "compare" : "version", c.value = "html");
    });
    const p = [{ label: "This version", value: "version" }, { label: "Compare with current", value: "compare" }], h = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], n = q(() => !k.included && k.revision?.version === k.current.revision), y = q(() => {
      const L = k.revision;
      return L ? k.included || L.state === "original" && L.action === "reset" ? `${k.current.title}: the version included with ${k.current.origin_label}` : `${k.current.title}, version ${L.version}` : "";
    }), S = q(() => k.revision ? c.value === "html" ? k.revision.content.html : k.revision.content.text : ""), g = q(() => c.value === "html" ? k.current.html : k.current.text), T = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (L, x) => (l(), O(a(Se), {
      visible: !!e.revision,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-wide",
      pt: T,
      "aria-label": y.value,
      closable: !1,
      "close-on-escape": !e.busy,
      "onUpdate:visible": x[5] || (x[5] = (C) => {
        C || d("close");
      })
    }, {
      header: N(() => [
        t("span", Mi, [
          s(a(M), {
            icon: "tabler:history",
            "aria-hidden": "true"
          })
        ]),
        e.revision ? (l(), i("span", zi, [
          t("span", Oi, b(y.value), 1),
          e.included ? (l(), i("span", Pi, "Compare it with your customized version, or reset to it.")) : (l(), i("span", Di, b(a(ha)[e.revision.action]) + " by " + b(a(Te)(e.revision.author_label, e.revision.author)) + " · " + b(a(Ke)(e.revision.created_at)), 1))
        ])) : _("", !0)
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Close",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: x[2] || (x[2] = (C) => d("close"))
        }, null, 8, ["disabled"]),
        e.revision && e.included ? (l(), O(a(D), {
          key: 0,
          label: "Reset to original",
          loading: e.busy,
          onClick: x[3] || (x[3] = (C) => d("reset"))
        }, {
          icon: N(() => [
            s(a(M), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : e.revision && !n.value ? (l(), O(a(D), {
          key: 1,
          label: "Restore this version",
          loading: e.busy,
          onClick: x[4] || (x[4] = (C) => d("restore", e.revision))
        }, {
          icon: N(() => [
            s(a(M), {
              icon: "tabler:restore",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : _("", !0)
      ]),
      default: N(() => [
        e.revision ? (l(), i("div", qi, [
          t("div", Bi, [
            n.value ? _("", !0) : (l(), O(a(Ve), {
              key: 0,
              modelValue: $.value,
              "onUpdate:modelValue": x[0] || (x[0] = (C) => $.value = C),
              options: p,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Show"
            }, null, 8, ["modelValue"])),
            s(a(Ve), {
              modelValue: c.value,
              "onUpdate:modelValue": x[1] || (x[1] = (C) => c.value = C),
              options: h,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Format"
            }, null, 8, ["modelValue"])
          ]),
          e.revision.content.subject !== void 0 && $.value === "version" ? (l(), i("p", Hi, [
            x[6] || (x[6] = t("span", { class: "mail-muted" }, "Subject", -1)),
            x[7] || (x[7] = Q()),
            t("span", Fi, b(e.revision.content.subject), 1)
          ])) : _("", !0),
          $.value === "version" ? (l(), i("div", Ji, [
            (l(), O(a(o), {
              key: c.value,
              "model-value": S.value,
              label: y.value + (c.value === "html" ? ", HTML" : ", plain text"),
              "read-only": ""
            }, null, 8, ["model-value", "label"]))
          ])) : (l(), O(a(u), {
            key: "diff-" + c.value,
            before: S.value,
            after: g.value,
            "before-label": e.included || e.revision.state === "original" && e.revision.action === "reset" ? "Included version" : "Version " + e.revision.version,
            "after-label": "Current version"
          }, null, 8, ["before", "after", "before-label"]))
        ])) : _("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label", "close-on-escape"]));
  }
}), Ki = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, Yi = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Gi = {
  key: 2,
  class: "mail-muted",
  role: "status"
}, Zi = {
  key: 3,
  class: "mail-history"
}, Qi = { class: "mail-history-head" }, Xi = { class: "mail-history-main" }, en = { class: "mail-history-title" }, an = { class: "mail-sub" }, ln = {
  key: 0,
  class: "mail-history-note"
}, tn = {
  key: 0,
  class: "mail-history-actions"
}, sn = {
  key: 4,
  class: "mail-more"
}, nn = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, on = /* @__PURE__ */ ne({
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
    return (r, o) => (l(), i(Y, null, [
      e.error ? (l(), i("div", Ki, [
        t("span", null, b(e.error), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: o[0] || (o[0] = (u) => r.$emit("retry"))
        })
      ])) : e.loading && !e.revisions.length ? (l(), i("p", Yi, [
        s(a(M), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        o[2] || (o[2] = Q("Loading history…", -1))
      ])) : e.revisions.length ? (l(), i("ol", Zi, [
        (l(!0), i(Y, null, be(e.revisions, (u) => (l(), i("li", {
          key: u.seq,
          class: "mail-history-row"
        }, [
          t("div", Qi, [
            t("div", Xi, [
              t("span", en, [
                Q(" Version " + b(u.version) + " · " + b(a(ha)[u.action]) + b(u.restored_from ? " from version " + u.restored_from : "") + " ", 1),
                u.version === e.resource.revision ? (l(), O(a(Le), {
                  key: 0,
                  severity: "success",
                  value: "Current",
                  class: "kx-tag-sm"
                })) : _("", !0)
              ]),
              t("span", an, b(a(Te)(u.author_label, u.author)) + " · " + b(a(Ke)(u.created_at)), 1),
              u.note ? (l(), i("span", ln, b(u.note), 1)) : _("", !0)
            ]),
            a(Wa)(u) ? (l(), i("div", tn, [
              s(a(D), {
                label: "Show this version",
                disabled: e.busy !== void 0,
                severity: "secondary",
                text: "",
                size: "small",
                onClick: (k) => r.$emit("show", u)
              }, {
                icon: N(() => [
                  s(a(M), {
                    icon: "tabler:eye",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "onClick"]),
              u.version !== e.resource.revision ? (l(), O(a(D), {
                key: 0,
                label: "Restore",
                severity: "secondary",
                outlined: "",
                size: "small",
                loading: e.busy === u.seq,
                disabled: e.busy !== void 0,
                onClick: (k) => r.$emit("restore", u)
              }, {
                icon: N(() => [
                  s(a(M), {
                    icon: "tabler:restore",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["loading", "disabled", "onClick"])) : _("", !0)
            ])) : _("", !0)
          ])
        ]))), 128))
      ])) : (l(), i("p", Gi, b(e.resource.title) + " has not been changed yet. Each saved change is kept here, newest first. ", 1)),
      e.more && e.revisions.length ? (l(), i("div", sn, [
        e.moreError ? (l(), i("span", nn, b(e.moreError), 1)) : _("", !0),
        s(a(D), {
          label: e.moreError ? "Retry" : "Show older versions",
          severity: "secondary",
          outlined: "",
          loading: e.loading,
          onClick: o[1] || (o[1] = (u) => r.$emit("more"))
        }, null, 8, ["label", "loading"])
      ])) : _("", !0)
    ], 64));
  }
});
function rn(e, r, o, u) {
  const k = u?.used_by?.messages?.length ?? 0, d = u?.used_by?.recent_senders?.find((p) => p.origin);
  return {
    content: {
      message: { title: "Message", description: "What recipients read." + (d?.origin ? ` Sent recently by “${na(d.origin)}”.` : "") },
      base: { title: "Layout", description: k ? `The frame around the ${he(k, "message")} that ${k === 1 ? "uses" : "use"} ${o}.` : `The frame around messages that use ${o}.` },
      part: { title: "Content", description: `Shown wherever ${o} is included.` }
    }[e],
    variables: e === "message" ? { title: "Variables", description: "The values a sender provides, with the samples used for previews and tests." } : { title: "Inputs", description: `The values passed to ${o} where it is included, with their defaults.` },
    "used-by": {
      title: "Used by",
      description: e === "message" ? `Who sends ${o}.` : e === "base" ? `Messages that use ${o}.` : `Templates that include ${o}.`
    },
    history: { title: "History", description: `Every saved version of ${o}, newest first.` }
  }[r];
}
function un(e) {
  return e?.state !== "customized" ? "" : `Customized by ${Te(e.author_label, e.author)} ${Ll(e.updated_at)} from the version included with ${e.origin_label}.`;
}
function dn(e) {
  if (!e?.original) return;
  const { kind: r, name: o, title: u, description: k } = e;
  return {
    kind: r,
    name: o,
    seq: 0,
    version: 0,
    action: "reset",
    state: "original",
    author: "",
    created_at: 0,
    content: { kind: r, name: o, title: u, description: k, ...e.original }
  };
}
function cn(e) {
  const r = ke([]), o = f(!1), u = f(""), k = f(""), d = f(), $ = _e();
  async function c() {
    const h = $();
    o.value = !0;
    try {
      const n = await se.history(e.value);
      if (!h()) return;
      r.value = n.items, d.value = n.next_cursor, u.value = k.value = "";
    } catch (n) {
      if (!h()) return;
      u.value = oa(n) ? "" : ie(n, "History could not be loaded.");
    } finally {
      h() && (o.value = !1);
    }
  }
  async function p() {
    const h = d.value;
    if (!h || o.value) return;
    const n = $();
    o.value = !0;
    try {
      const y = await se.history(e.value, h);
      if (!n()) return;
      const S = new Set(r.value.map((g) => g.seq));
      r.value = [...r.value, ...y.items.filter((g) => !S.has(g.seq))], d.value = y.next_cursor, k.value = "";
    } catch (y) {
      n() && (k.value = ie(y, "Older versions could not be loaded."));
    } finally {
      n() && (o.value = !1);
    }
  }
  return { revisions: r, historyLoading: o, historyError: u, historyMoreError: k, historyCursor: d, loadHistory: c, loadOlderHistory: p };
}
const vn = { class: "kx-modal-head-icon mail-head-warn" }, mn = { class: "kx-modal-head-text" }, fn = { class: "kx-modal-head-title" }, bn = { class: "mail-dialog-text" }, yn = {
  key: 0,
  class: "mail-list"
}, nl = /* @__PURE__ */ ne({
  __name: "RefusalDialog",
  props: {
    refusal: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const o = e;
    we(() => !!o.refusal);
    const u = r, k = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    function d($) {
      u("close"), $();
    }
    return ($, c) => (l(), O(a(Se), {
      visible: !!e.refusal,
      modal: "",
      draggable: !1,
      closable: !1,
      "close-on-escape": "",
      class: "mail-dialog",
      pt: k,
      role: "alertdialog",
      "aria-label": e.refusal?.header,
      "onUpdate:visible": c[1] || (c[1] = (p) => {
        p || u("close");
      })
    }, {
      header: N(() => [
        t("span", vn, [
          s(a(M), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          })
        ]),
        t("span", mn, [
          t("span", fn, b(e.refusal?.header), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Close",
          autofocus: "",
          onClick: c[0] || (c[0] = (p) => u("close"))
        })
      ]),
      default: N(() => [
        t("p", bn, b(e.refusal?.message), 1),
        e.refusal?.links.length ? (l(), i("ul", yn, [
          (l(!0), i(Y, null, be(e.refusal.links, (p) => (l(), i("li", {
            key: p.label
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (h) => d(p.open)
            }, {
              default: N(() => [
                s(a(M), {
                  icon: p.icon ?? "tabler:mail",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                t("span", null, b(p.label), 1)
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : _("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label"]));
  }
}), pn = { class: "mail-stack" }, hn = {
  key: 0,
  class: "mail-group",
  "aria-labelledby": "used-by-messages"
}, gn = {
  key: 0,
  class: "mail-muted"
}, kn = {
  key: 1,
  class: "mail-list"
}, $n = { key: 1 }, wn = {
  key: 1,
  class: "mail-group",
  "aria-labelledby": "used-by-recent"
}, _n = { class: "mail-group-head" }, xn = {
  key: 0,
  class: "mail-muted"
}, Cn = {
  key: 1,
  class: "mail-list"
}, Vn = { class: "mail-list-main" }, Sn = {
  key: 0,
  class: "mail-sub"
}, Tn = { class: "mail-muted" }, Rn = /* @__PURE__ */ ne({
  __name: "UsedBy",
  props: {
    resource: {}
  },
  setup(e) {
    const r = e, { library: o, go: u, capabilities: k } = pe(), d = q(() => (r.resource.used_by?.messages ?? []).map((c) => ({
      name: c,
      title: o.title("message", c)
    }))), $ = q(() => r.resource.used_by?.recent_senders ?? []);
    return (c, p) => (l(), i("div", pn, [
      e.resource.kind === "base" || e.resource.kind === "asset" ? (l(), i("section", hn, [
        p[1] || (p[1] = t("h2", {
          id: "used-by-messages",
          class: "mail-label"
        }, "Messages", -1)),
        d.value.length ? (l(), i("ul", kn, [
          (l(!0), i(Y, null, be(d.value, (h) => (l(), i("li", {
            key: h.name
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (n) => a(u)({ name: "resource", kind: "message", resource: h.name, section: "content" })
            }, {
              default: N(() => [
                s(a(M), {
                  icon: a(ye).message,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                h.title === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i("span", $n, b(h.title), 1))
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : (l(), i("p", gn, "No messages " + b(e.resource.kind === "asset" ? "show" : "use") + " " + b(e.resource.title) + ".", 1))
      ])) : e.resource.kind === "message" ? (l(), i("section", wn, [
        t("div", _n, [
          p[2] || (p[2] = t("h2", {
            id: "used-by-recent",
            class: "mail-label"
          }, "Sent in the last 30 days", -1)),
          a(k)?.administer_delivery ? (l(), O(a(D), {
            key: 0,
            link: "",
            size: "small",
            class: "mail-inline-link",
            label: "Open in Activity",
            onClick: p[0] || (p[0] = (h) => a(u)({ name: "activity", template: e.resource.name }))
          })) : _("", !0)
        ]),
        $.value.length ? (l(), i("ul", Cn, [
          (l(!0), i(Y, null, be($.value, (h) => (l(), i("li", {
            key: h.sender + (h.origin?.id ?? ""),
            class: "mail-list-row"
          }, [
            s(a(M), {
              icon: h.origin ? "tabler:bolt" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            t("span", Vn, [
              t("span", null, b(a(Te)(h.sender_label, h.sender)), 1),
              h.origin ? (l(), i("span", Sn, b(a(na)(h.origin)), 1)) : _("", !0)
            ]),
            t("span", Tn, b(a(he)(h.count, "message")), 1)
          ]))), 128))
        ])) : (l(), i("p", xn, "Nobody has sent " + b(e.resource.title) + " recently.", 1))
      ])) : _("", !0)
    ]));
  }
}), Un = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Ln = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, An = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, In = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, jn = {
  key: 1,
  class: "mail-muted mail-blocked",
  role: "status"
}, En = {
  key: 2,
  class: "mail-muted mail-blocked",
  role: "status"
}, Nn = {
  key: 3,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Mn = {
  key: 4,
  class: "kx-err mail-error",
  role: "alert"
}, zn = {
  key: 5,
  class: "kx-notice info mail-block",
  role: "status"
}, On = {
  key: 6,
  class: "kx-notice mail-customized"
}, Pn = { class: "mail-customized-text" }, Dn = { class: "mail-editor-layout" }, qn = /* @__PURE__ */ ne({
  __name: "ResourcePage",
  props: {
    kind: {},
    name: {},
    section: {}
  },
  setup(e) {
    const r = e, { library: o, capabilities: u, delivery: k, go: d, create: $, setDirty: c, setTitle: p } = pe(), h = q(() => ({ kind: r.kind, name: r.name })), n = ke(), y = f(), S = f(!0), g = f(!1), T = f(!1), L = f(""), x = f(), C = _e(), v = q(() => !!y.value && !!n.value && !as(y.value, n.value));
    X(v, (W) => c(W), { immediate: !0 }), la(() => c(!1));
    async function R(W = {}) {
      const J = C();
      try {
        const Z = await se.get(h.value);
        if (!J()) return;
        const ue = W.keepDraft && v.value;
        if (ue && n.value && Z.revision !== n.value.revision) {
          x.value = { revision: Z.revision, by: Te(Z.author_label, Z.author) || "Someone" };
          return;
        }
        n.value = Z, ue || (y.value = xe(Z), U.value = void 0), p(Z.title), x.value = void 0, g.value = T.value = !1, L.value = "";
      } catch (Z) {
        if (!J()) return;
        g.value = oa(Z), T.value = We(Z), L.value = g.value || T.value ? "" : ie(Z, "This resource could not be loaded."), g.value && (n.value = void 0, y.value = void 0);
      } finally {
        J() && (S.value = !1);
      }
    }
    const U = f(), { revisions: B, historyLoading: ee, historyError: ae, historyMoreError: H, historyCursor: A, loadHistory: w, loadOlderHistory: P } = cn(h);
    async function V() {
      await Promise.all([R({ keepDraft: !0 }), w()]);
    }
    Je(V), Ae("mail.library", () => {
      V();
    });
    const m = f(), j = f(""), le = f(!1), oe = f(""), te = f(), E = q(() => n.value?.title ?? r.name), I = q(() => rn(r.kind, r.section, E.value, n.value)), K = q(() => un(n.value)), z = q(() => dn(n.value)), F = f(), G = f(), re = f(!1), Re = q(() => G.value ?? F.value);
    X(() => JSON.stringify(y.value), () => {
      G.value = void 0;
    });
    const ul = q(() => !!Re.value || re.value || !!x.value), Sa = q(() => x.value ? "Discard your changes to load the newer version first." : re.value ? "Fix the variables first." : Re.value ? "Fix the error first." : ""), Ta = f(!1);
    function ra(W, J) {
      Ta.value = ["invalid_config", "from_name_invalid"].includes($e(W) ?? ""), le.value = ["mail_revision_conflict", "mail_preview_stale"].includes($e(W) ?? ""), le.value && V(), j.value = ie(W, J);
    }
    function Ra() {
      if (!n.value) return;
      const W = !!x.value;
      y.value = xe(n.value), x.value = void 0, G.value = void 0, U.value = void 0, W && R();
    }
    const Ie = f(!1), Ge = f(""), Ze = f();
    function dl() {
      Ge.value = "", Ze.value = void 0, Ie.value = !0;
    }
    async function cl(W) {
      const J = n.value, Z = y.value;
      if (!(!J || !Z || m.value !== void 0)) {
        m.value = "save", Ge.value = j.value = oe.value = "", Ze.value = void 0;
        try {
          const ue = U.value, de = ue && JSON.stringify(Z) === JSON.stringify({ ...xe(ue.content), kind: J.kind, name: J.name }), Ue = de ? await se.restore(h.value, ue.seq, J.revision, W || void 0) : await se.update(Z, J.revision, W || void 0);
          n.value = { ...J, ...Ue }, y.value = xe(n.value), Ie.value = !1, oe.value = de ? `Version ${ue.version} from ${Ke(ue.created_at)} is now in effect.` : `Saved ${Ue.title}.${r.kind === "message" ? "" : " Every message that uses it has the change."}`, U.value = void 0, await V();
        } catch (ue) {
          const de = Fe(ue), Ue = de?.resource?.kind === Z.kind && de.resource.name === Z.name;
          de?.dependents?.length && !Ue ? Ze.value = { names: de.dependents, reason: de.reasons?.[0]?.message ?? de.message } : de ? (G.value = de, Ie.value = !1) : ["mail_revision_conflict", "mail_preview_stale"].includes($e(ue) ?? "") ? (Ie.value = !1, await R({ keepDraft: !0 })) : Ge.value = ie(ue, `${Z.title} could not be saved.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    async function vl() {
      const W = n.value;
      if (!(!W || m.value !== void 0)) {
        m.value = "test", j.value = oe.value = "";
        try {
          await se.sendTest(W.name), oe.value = u.value?.administer_delivery ? "The test is queued for delivery to you with the sample values. Activity shows when it is delivered." : "The test is queued for delivery to you with the sample values.";
        } catch (J) {
          ra(J, "The test could not be sent.");
        } finally {
          m.value = void 0;
        }
      }
    }
    const Qe = q(() => v.value ? "Save your changes to send a test." : u.value?.send ? k.value && !k.value.configured ? "Mail delivery is not set up yet, so a test cannot be sent." : "" : "Ask an administrator for permission to send mail.");
    async function Ua() {
      const W = n.value;
      if (!(!W || m.value !== void 0 || !await Be.confirm({
        header: `Reset ${W.title} to the original?`,
        message: `Your changes are replaced by the version included with ${W.origin_label}. They stay in History, so you can restore them.`,
        acceptLabel: "Reset to original",
        rejectLabel: "Cancel"
      }))) {
        m.value = "reset", j.value = oe.value = "", le.value = !1;
        try {
          n.value = await se.reset(h.value, W.revision), y.value = xe(n.value), oe.value = `${W.title} is back to the original. Your changes are in History.`, await V();
        } catch (Z) {
          ra(Z, `${W.title} could not be reset.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    const Oe = f(), La = f(!1), Aa = f(!1);
    function Ia(W, J = !1, Z = !1) {
      La.value = J, Aa.value = Z, Oe.value = W;
    }
    async function ja(W) {
      const J = h.value;
      m.value = W.seq, j.value = "";
      try {
        const Z = await se.revision(J, W.seq);
        if (h.value.kind === J.kind && h.value.name === J.name) return Z;
      } catch (Z) {
        h.value.kind === J.kind && h.value.name === J.name && (j.value = ie(Z, "This version could not be loaded."));
      } finally {
        m.value === W.seq && (m.value = void 0);
      }
    }
    async function ml(W) {
      const J = await ja(W);
      J && Ia(J);
    }
    async function Ea(W) {
      const J = n.value;
      if (!J || m.value !== void 0 || v.value && !await Be.confirm({
        header: `Replace your unsaved changes with version ${W.version}?`,
        message: "Your unsaved changes to this resource are discarded. The saved version stays as it is until you save.",
        acceptLabel: "Load this version",
        rejectLabel: "Keep my changes"
      })) return;
      const Z = "content" in W ? W : await ja(W);
      if (!Z) return;
      y.value = { ...xe(Z.content), kind: J.kind, name: J.name }, U.value = Z, Oe.value = void 0, j.value = "";
      const ue = `Version ${Z.version} is loaded as your draft. Review and save to restore it.`;
      r.section === "content" ? oe.value = ue : (ua = ue, d({ name: "resource", kind: r.kind, resource: r.name, section: "content" }));
    }
    function Na(W, J, Z) {
      const ue = W.kind === "base" ? "use" : "include";
      te.value = {
        header: `${W.title} is in use`,
        get message() {
          const de = J.map((Ue) => o.title("message", Ue) ?? Ue);
          return `${he(J.length, "message")} ${J.length === 1 ? ue + "s" : ue} it: ${de.join(", ")}. Remove it from ${J.length === 1 ? "that message" : "them"} first.`;
        },
        links: J.map((de) => ({ get label() {
          return o.title("message", de) ?? de;
        }, open: () => d({ name: "resource", kind: "message", resource: de, section: "content" }) }))
      };
    }
    async function fl() {
      const W = n.value;
      if (!W || W.state !== "created" || m.value !== void 0) return;
      const J = W.used_by?.messages ?? [];
      if (W.kind === "base" && J.length) {
        Na(W, J);
        return;
      }
      if (await Be.confirm({
        header: `Delete ${W.title}?`,
        message: W.kind === "base" ? "It is not used anywhere. You can't undo this." : "You can't undo this.",
        acceptLabel: `Delete ${ge[W.kind].toLowerCase()}`,
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) {
        m.value = "delete", j.value = oe.value = "";
        try {
          await se.remove(h.value, W.revision), c(!1), d({ name: "library", section: ba(r.kind) });
        } catch (ue) {
          const de = Fe(ue);
          de?.dependents?.length ? Na(W, de.dependents) : ra(ue, `${W.title} could not be deleted.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    function bl() {
      const W = n.value;
      W && $({ kind: r.kind, from: { kind: W.kind, name: W.name } });
    }
    const yl = q(() => r.kind === "base" ? n.value?.used_by?.messages : void 0), Xe = q(() => m.value === "save");
    R(), X(() => r.section, (W) => {
      W === "history" && !B.value.length && w();
    }, { immediate: !0 });
    let ua = "";
    return X(() => r.section, () => {
      oe.value = ua, ua = "", j.value = "";
    }), (W, J) => (l(), i(Y, null, [
      g.value ? (l(), O(_a, {
        key: 0,
        icon: "tabler:file-off",
        title: "This resource no longer exists",
        hint: "It was deleted while you were away.",
        cta: "All " + a(ia)[e.kind].toLowerCase(),
        "cta-icon": "tabler:table",
        onCta: J[0] || (J[0] = (Z) => a(d)({ name: "library", section: a(ba)(e.kind) }))
      }, null, 8, ["cta"])) : T.value ? (l(), i("p", Un, [
        s(a(M), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        J[11] || (J[11] = Q("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : (l(), i(Y, { key: 2 }, [
        s(sa, {
          title: I.value.title,
          description: I.value.description
        }, pa({ _: 2 }, [
          n.value ? {
            name: "actions",
            fn: N(() => [
              v.value ? (l(), O(Xt, {
                key: 0,
                busy: Xe.value,
                "review-disabled": ul.value,
                onDiscard: Ra,
                onReview: dl
              }, null, 8, ["busy", "review-disabled"])) : (l(), i(Y, { key: 1 }, [
                e.kind === "message" ? (l(), O(a(D), {
                  key: 0,
                  label: "Send test to me",
                  severity: "secondary",
                  outlined: "",
                  loading: m.value === "test",
                  disabled: !!Qe.value || m.value !== void 0,
                  title: Qe.value || void 0,
                  onClick: vl
                }, {
                  icon: N(() => [
                    s(a(M), {
                      icon: "tabler:send",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled", "title"])) : _("", !0),
                s(a(D), {
                  label: "Duplicate",
                  severity: "secondary",
                  outlined: "",
                  disabled: m.value !== void 0,
                  onClick: bl
                }, {
                  icon: N(() => [
                    s(a(M), {
                      icon: "tabler:copy",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                n.value.state === "created" ? (l(), O(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: m.value === "delete",
                  disabled: m.value !== void 0,
                  onClick: fl
                }, {
                  icon: N(() => [
                    s(a(M), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : _("", !0)
              ], 64))
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["title", "description"]),
        L.value ? (l(), i("div", Ln, [
          t("span", null, b(L.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: J[1] || (J[1] = (Z) => V())
          })
        ])) : S.value ? (l(), i("p", An, [
          s(a(M), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          Q("Loading " + b(E.value) + "…", 1)
        ])) : _("", !0),
        n.value && y.value ? (l(), i(Y, { key: 2 }, [
          x.value ? (l(), i("p", In, [
            s(a(M), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("span", null, [
              Q(b(x.value.by) + " saved " + b(n.value.title) + " while you were editing. Discard your changes to load theirs, or compare first. ", 1),
              s(a(D), {
                link: "",
                size: "small",
                class: "mail-inline-link",
                label: "Discard and load",
                onClick: Ra
              })
            ])
          ])) : _("", !0),
          v.value && Sa.value && !x.value ? (l(), i("p", jn, b(Sa.value), 1)) : e.kind === "message" && !v.value && Qe.value ? (l(), i("p", En, [
            Q(b(Qe.value) + " ", 1),
            a(u)?.administer_delivery && a(k) && !a(k).configured ? (l(), O(a(D), {
              key: 0,
              link: "",
              size: "small",
              class: "mail-inline-link",
              label: "Open delivery settings",
              onClick: J[2] || (J[2] = (Z) => a(va)(Z.currentTarget, "/system/settings/mail"))
            })) : _("", !0)
          ])) : _("", !0),
          j.value && le.value ? (l(), i("p", Nn, [
            s(a(M), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            Q(b(j.value), 1)
          ])) : j.value ? (l(), i("p", Mn, [
            t("span", null, b(j.value), 1),
            Ta.value && a(u)?.administer_delivery ? (l(), O(a(D), {
              key: 0,
              label: "Open delivery settings",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: J[3] || (J[3] = (Z) => a(va)(Z.currentTarget, "/system/settings/mail"))
            })) : _("", !0)
          ])) : _("", !0),
          oe.value ? (l(), i("p", zn, [
            s(a(M), {
              icon: "tabler:circle-check",
              "aria-hidden": "true"
            }),
            Q(b(oe.value), 1)
          ])) : _("", !0),
          K.value && e.section === "content" ? (l(), i("div", On, [
            s(a(M), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            t("span", Pn, [
              Q(b(K.value), 1),
              v.value ? (l(), i(Y, { key: 0 }, [
                Q(" Save or discard your changes to reset it.")
              ], 64)) : _("", !0)
            ]),
            z.value ? (l(), O(a(D), {
              key: 0,
              label: "Compare with original",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: J[4] || (J[4] = (Z) => Ia(z.value, !0, !0))
            }, {
              icon: N(() => [
                s(a(M), {
                  icon: "tabler:arrows-diff",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })) : _("", !0),
            s(a(D), {
              label: "Reset to original",
              severity: "secondary",
              outlined: "",
              size: "small",
              loading: m.value === "reset",
              disabled: m.value !== void 0 || v.value,
              onClick: Ua
            }, {
              icon: N(() => [
                s(a(M), {
                  icon: "tabler:arrow-back-up",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["loading", "disabled"])
          ])) : _("", !0),
          xl(t("div", Dn, [
            s(pi, {
              draft: y.value,
              problem: Re.value,
              disabled: Xe.value
            }, null, 8, ["draft", "problem", "disabled"]),
            s(Is, {
              draft: y.value,
              messages: yl.value,
              onProblem: J[5] || (J[5] = (Z) => F.value = Z)
            }, null, 8, ["draft", "messages"])
          ], 512), [
            [Cl, e.section === "content"]
          ]),
          e.section === "variables" ? (l(), O(Ni, {
            key: 7,
            draft: y.value,
            label: I.value.title,
            problem: Re.value,
            disabled: Xe.value,
            onInvalid: J[6] || (J[6] = (Z) => re.value = Z)
          }, null, 8, ["draft", "label", "problem", "disabled"])) : e.section === "used-by" ? (l(), O(Rn, {
            key: 8,
            resource: n.value
          }, null, 8, ["resource"])) : e.section === "history" ? (l(), O(on, {
            key: 9,
            resource: n.value,
            revisions: a(B),
            loading: a(ee),
            error: a(ae),
            busy: typeof m.value == "number" ? m.value : m.value ? -1 : void 0,
            more: !!a(A),
            "more-error": a(H),
            onShow: ml,
            onRestore: Ea,
            onRetry: a(w),
            onMore: a(P)
          }, null, 8, ["resource", "revisions", "loading", "error", "busy", "more", "more-error", "onRetry", "onMore"])) : _("", !0)
        ], 64)) : _("", !0)
      ], 64)),
      n.value && y.value ? (l(), O(Fs, {
        key: 3,
        visible: Ie.value,
        saved: a(xe)(n.value),
        draft: y.value,
        busy: Xe.value,
        error: Ge.value,
        dependents: Ze.value,
        "suggested-note": U.value ? `Restore version ${U.value.version}` : void 0,
        onClose: J[7] || (J[7] = (Z) => Ie.value = !1),
        onSave: cl
      }, null, 8, ["visible", "saved", "draft", "busy", "error", "dependents", "suggested-note"])) : _("", !0),
      n.value ? (l(), O(Wi, {
        key: 4,
        revision: Oe.value,
        current: n.value,
        compare: La.value,
        included: Aa.value,
        busy: typeof m.value == "number" || m.value === "reset",
        onClose: J[8] || (J[8] = (Z) => Oe.value = void 0),
        onRestore: Ea,
        onReset: J[9] || (J[9] = (Z) => {
          Oe.value = void 0, Ua();
        })
      }, null, 8, ["revision", "current", "compare", "included", "busy"])) : _("", !0),
      s(nl, {
        refusal: te.value,
        onClose: J[10] || (J[10] = (Z) => te.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), Ee = /* @__PURE__ */ new Map();
function Bn(e, r) {
  const o = JSON.stringify([e, r]);
  let u = Ee.get(o);
  if (!u) {
    const d = Promise.resolve(Tl.get(`/api/v1/mail/library/asset/${encodeURIComponent(e)}/content`, { responseType: "blob" })).then((c) => c.data instanceof Blob ? URL.createObjectURL(c.data) : void 0, () => {
    });
    u = { readers: 0, url: d }, Ee.set(o, u);
    const $ = u;
    d.then((c) => {
      !c && Ee.get(o) === $ && Ee.delete(o);
    });
  }
  const k = u;
  return k.readers++, {
    url: k.url,
    release() {
      --k.readers > 0 || (Ee.get(o) === k && Ee.delete(o), k.url.then((d) => {
        d && URL.revokeObjectURL(d);
      }));
    }
  };
}
const Hn = ["src", "alt"], Fn = {
  key: 0,
  "aria-hidden": "true"
}, ol = /* @__PURE__ */ ne({
  __name: "AssetTile",
  props: {
    name: {},
    revision: {},
    asset: {},
    large: { type: Boolean },
    alt: {}
  },
  setup(e) {
    const r = e, o = f();
    X(() => [r.name, r.revision], async ([k, d], $, c) => {
      o.value = void 0;
      const p = Bn(k, d);
      let h = !0;
      c(() => {
        h = !1, p.release();
      });
      const n = await p.url;
      h && (o.value = n);
    }, { immediate: !0 });
    const u = q(() => r.asset?.content_type?.replace(/^image\//, "").replace("jpeg", "jpg").toUpperCase() ?? "");
    return (k, d) => (l(), i("span", {
      class: ce(["mail-asset-tile", { "mail-asset-tile-large": e.large }])
    }, [
      o.value ? (l(), i("img", {
        key: 0,
        src: o.value,
        alt: e.alt ?? ""
      }, null, 8, Hn)) : (l(), i(Y, { key: 1 }, [
        s(a(M), {
          icon: "tabler:photo",
          "aria-hidden": "true"
        }),
        u.value ? (l(), i("span", Fn, b(u.value), 1)) : _("", !0)
      ], 64))
    ], 2));
  }
});
function De(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Jn(e, r) {
  return e;
}
function Wn(e, r, o) {
  if (r !== void 0 && !r) return null;
  const u = De(e) ? e : {}, k = [
    u,
    De(u.data) ? u.data : null,
    De(u.payload) ? u.payload : null,
    De(u.detail) ? u.detail : null
  ].filter(Boolean);
  for (const d of k) {
    if (d.event !== "component.meta.changed" && d.event !== "component.deleting" && d.event !== "component.deleted") continue;
    const $ = String(d.component_id || ""), c = String(u.topic || d.topic || "");
    if (r === void 0) {
      if (!$ && (!c.startsWith("component.") || c === "component.")) continue;
    } else if ($ && $ !== r || !$ && c !== `component.${r}`) continue;
    const p = $ || r || c.slice(10);
    return d.event === "component.deleting" && typeof d.deletion_job_id == "string" && d.deletion_job_id ? { event: d.event, component_id: p, deletion_job_id: d.deletion_job_id } : d.event !== "component.meta.changed" ? { event: d.event, component_id: p } : {
      event: "component.meta.changed",
      component_id: p,
      meta: Jn(De(d.meta) ? d.meta : {}),
      deleted: Array.isArray(d.deleted) ? d.deleted.map(String) : []
    };
  }
  return null;
}
function Kn(e, r, o) {
  const u = Wn(e, r);
  return u?.event === "component.meta.changed" ? u : null;
}
function Yn(e, r, o) {
  if (!e) return null;
  const u = Rl(`component.${e}`, (k) => {
    const d = Kn(k, e);
    d && r(d);
  });
  return typeof u == "function" ? u : null;
}
class ea extends Error {
}
function Gn(e, r) {
  return new Promise((o, u) => {
    let k = null, d = !1, $ = !1, c = !1;
    const p = (y) => {
      c || (c = !0, k?.(), r.removeEventListener("abort", h), y ? u(y) : o());
    }, h = () => p(new ea("cancelled"));
    if (r.aborted) {
      h();
      return;
    }
    r.addEventListener("abort", h);
    async function n() {
      if (!c) {
        if (d) {
          $ = !0;
          return;
        }
        d = !0;
        try {
          const y = await Ka.state(e);
          y.status === "completed" ? p() : y.status === "error" ? p(new ea(y.error ?? "")) : k || (k = Yn(y.component_id, () => {
            n();
          }), k ? $ = !0 : p(new ea("")));
        } catch (y) {
          p(y);
        } finally {
          d = !1, $ && !c && ($ = !1, n());
        }
      }
    }
    n();
  });
}
const Zn = { class: "kx-modal-head-icon" }, Qn = { class: "kx-modal-head-text" }, Xn = { class: "kx-modal-head-title" }, eo = { class: "kx-modal-head-sub" }, ao = ["disabled", "inert"], lo = ["for"], to = { class: "mail-muted" }, so = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, io = {
  key: 0,
  class: "mail-field"
}, no = ["for"], oo = ["for"], ro = ["id"], uo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, co = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, vo = 1024 * 1024, rl = /* @__PURE__ */ ne({
  __name: "UploadAsset",
  props: {
    visible: { type: Boolean },
    replace: {}
  },
  emits: ["close", "done"],
  setup(e, { emit: r }) {
    const o = e, u = r, { library: k, go: d } = pe(), $ = { file: fe(), title: fe(), name: fe() };
    we(() => o.visible);
    const c = ["image/png", "image/jpeg", "image/gif"], p = f(), h = f(""), n = f(""), y = f(!1), S = f(!1), g = f();
    let T = new AbortController();
    const L = f(""), x = f(""), C = f("");
    X(() => o.visible, (H) => {
      if (!H) {
        T.abort();
        return;
      }
      T = new AbortController(), p.value = void 0, h.value = o.replace?.title ?? "", n.value = o.replace?.name ?? "", y.value = !1, L.value = x.value = C.value = "";
    }), X(h, (H) => {
      !o.replace && !y.value && (n.value = Ya(H));
    });
    function v(H) {
      const A = Array.isArray(H.files) ? H.files[0] : H.files;
      if (x.value = "", p.value = void 0, !!A) {
        if (!c.includes(A.type)) {
          x.value = "Use a PNG, JPEG or GIF image.";
          return;
        }
        if (A.size > vo) {
          x.value = "Images must be 1 MB or smaller.";
          return;
        }
        p.value = A, !o.replace && !h.value && (h.value = A.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
      }
    }
    function R() {
      return C.value = "", o.replace ? !0 : (n.value || (C.value = "Enter a reference."), !C.value);
    }
    async function U() {
      if (S.value || !p.value || !h.value.trim() || !R()) return;
      S.value = !0, L.value = "";
      const H = T;
      try {
        g.value = "upload";
        const A = await Ka.add(p.value), w = { name: n.value, upload_id: A, title: h.value.trim() }, P = () => o.replace ? se.replaceAsset(w, o.replace.revision) : se.addAsset(w);
        g.value = "save";
        let V;
        try {
          V = await P();
        } catch (m) {
          if ($e(m) !== "upload_still_processing") throw m;
          g.value = "process", await Gn(A, H.signal), g.value = "save", V = await P();
        }
        k.patch("asset", V.name, ll(V)), u("done", V), u("close"), o.replace || d({ name: "library", section: "assets", asset: V.name });
      } catch (A) {
        if (H.signal.aborted) return;
        A instanceof ea ? L.value = "The image could not be processed. Try another file, or upload it again." : $e(A) === "mail_revision_conflict" && !o.replace ? C.value = `An image named ${n.value} already exists. Choose another name or replace ${n.value}.` : $e(A) === "invalid_mail_resource" && !o.replace ? C.value = Ga : L.value = ie(A, "The image could not be uploaded.");
      } finally {
        S.value = !1, g.value = void 0;
      }
    }
    const B = q(() => g.value === "upload" ? "Uploading the image…" : g.value === "process" ? "Processing the image…" : g.value === "save" ? "Adding it to the library…" : ""), ee = q(() => o.replace ? `Replace ${o.replace.title}` : "Upload image"), ae = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (H, A) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !S.value || g.value === "process",
      "close-on-escape": !S.value || g.value === "process",
      class: "mail-dialog",
      pt: ae,
      "aria-label": ee.value,
      "onUpdate:visible": A[4] || (A[4] = (w) => {
        w || u("close");
      })
    }, {
      header: N(() => [
        t("span", Zn, [
          s(a(M), {
            icon: "tabler:photo-up",
            "aria-hidden": "true"
          })
        ]),
        t("span", Qn, [
          t("span", Xn, b(ee.value), 1),
          t("span", eo, b(e.replace ? "Every template that shows it changes at once." : "PNG, JPEG or GIF, up to 1 MB."), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: S.value && g.value !== "process",
          onClick: A[3] || (A[3] = (w) => u("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: e.replace ? "Replace image" : "Upload image",
          type: "submit",
          form: "mail-upload",
          loading: S.value,
          disabled: !p.value || !e.replace && !h.value.trim()
        }, null, 8, ["label", "loading", "disabled"])
      ]),
      default: N(() => [
        t("form", {
          id: "mail-upload",
          class: "mail-form",
          onSubmit: Ce(U, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: S.value,
            inert: S.value || void 0
          }, [
            t("div", {
              class: ce(["mail-field", { "mail-field-invalid": x.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: $.file
              }, "Image", 8, lo),
              s(a(Dl), {
                mode: "basic",
                auto: !1,
                "custom-upload": "",
                accept: "image/png,image/jpeg,image/gif",
                "choose-label": p.value ? "Choose another file" : "Choose file",
                class: "mail-file-row",
                pt: { input: { id: $.file, "aria-label": "Image file" } },
                onSelect: v
              }, {
                chooseicon: N(() => [
                  s(a(M), {
                    icon: "tabler:file-upload",
                    "aria-hidden": "true"
                  })
                ]),
                filelabel: N(() => [
                  t("span", to, b(p.value ? `${p.value.name} · ${a(ta)(p.value.size)}` : "No file chosen"), 1)
                ]),
                _: 1
              }, 8, ["choose-label", "pt"]),
              x.value ? (l(), i("small", so, b(x.value), 1)) : _("", !0)
            ], 2),
            e.replace ? _("", !0) : (l(), i("div", io, [
              t("label", {
                class: "mail-field-label",
                for: $.title
              }, "Name", 8, no),
              s(a(ve), {
                id: $.title,
                modelValue: h.value,
                "onUpdate:modelValue": A[0] || (A[0] = (w) => h.value = w)
              }, null, 8, ["id", "modelValue"])
            ])),
            e.replace ? _("", !0) : (l(), i("div", {
              key: 1,
              class: ce(["mail-field", { "mail-field-invalid": C.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: $.name
              }, "Reference", 8, oo),
              s(a(ve), {
                id: $.name,
                modelValue: n.value,
                "onUpdate:modelValue": A[1] || (A[1] = (w) => n.value = w),
                class: "mail-mono-input",
                invalid: !!C.value,
                "aria-describedby": $.name + "-hint",
                onInput: A[2] || (A[2] = (w) => y.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: $.name + "-hint",
                class: ce(C.value ? "mail-field-error" : "mail-field-hint")
              }, b(C.value || "Templates show it with this name. It cannot change later."), 11, ro)
            ], 2))
          ], 8, ao),
          B.value ? (l(), i("p", uo, [
            s(a(M), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            Q(b(B.value), 1)
          ])) : _("", !0),
          L.value ? (l(), i("p", co, b(L.value), 1)) : _("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), mo = { class: "mail-drawer-head" }, fo = { class: "mail-drawer-title" }, bo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, yo = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, po = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, ho = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, go = {
  key: 1,
  class: "kx-notice info mail-block",
  role: "status"
}, ko = { class: "mail-asset-actions" }, $o = { class: "mail-asset-hero" }, wo = { class: "mail-facts mail-card" }, _o = { class: "mail-reference" }, xo = { class: "mail-mono-block" }, Co = {
  class: "mail-group",
  "aria-labelledby": "asset-shown"
}, Vo = {
  key: 0,
  class: "mail-muted"
}, So = { class: "mail-list" }, To = { key: 1 }, Ro = {
  key: 0,
  class: "mail-asset-context"
}, Uo = ["srcdoc", "title"], Lo = {
  class: "mail-group",
  "aria-labelledby": "asset-history"
}, Ao = {
  key: 0,
  class: "mail-muted"
}, Io = {
  key: 1,
  class: "mail-history"
}, jo = { class: "mail-history-head" }, Eo = { class: "mail-history-main" }, No = { class: "mail-history-title" }, Mo = { class: "mail-sub" }, zo = {
  key: 2,
  class: "mail-more"
}, Oo = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Po = /* @__PURE__ */ ne({
  __name: "AssetDrawer",
  props: {
    name: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const o = e, u = r, { library: k, go: d } = pe();
    we(() => !!o.name);
    const $ = f();
    X(() => !!o.name, (te) => {
      te && He(() => $.value?.focus());
    }, { immediate: !0 });
    const c = ke(), p = ke([]), h = ke(), n = f(""), y = f(!1), S = f(!1), g = f(""), T = f(""), L = f(""), x = f(), C = f(!1), v = f(!1), R = f(!1), U = f(), B = _e(), ee = f(), ae = f(!1), H = f("");
    async function A() {
      const te = o.name, E = ee.value;
      if (!(!te || !E || ae.value)) {
        ae.value = !0;
        try {
          const I = await se.history({ kind: "asset", name: te }, E);
          if (o.name !== te) return;
          const K = new Set(p.value.map((z) => z.seq));
          p.value = [...p.value, ...I.items.filter((z) => !K.has(z.seq))], ee.value = I.next_cursor, H.value = "";
        } catch (I) {
          H.value = ie(I, "Older versions could not be loaded.");
        } finally {
          ae.value = !1;
        }
      }
    }
    async function w() {
      const te = o.name, E = B();
      if (!te) {
        c.value = void 0;
        return;
      }
      y.value = !0;
      try {
        const [I, K] = await Promise.all([se.get({ kind: "asset", name: te }), se.history({ kind: "asset", name: te })]);
        if (!E()) return;
        c.value = I, p.value = K.items, ee.value = K.next_cursor, S.value = !1, g.value = "";
        const z = I.used_by?.messages?.[0];
        n.value = z ?? "";
        const F = z ? await se.preview(z, []) : void 0;
        E() && (h.value = F);
      } catch (I) {
        if (!E()) return;
        S.value = oa(I), g.value = S.value ? "" : ie(I, "This image could not be loaded.");
      } finally {
        E() && (y.value = !1);
      }
    }
    X(() => o.name, () => {
      C.value = v.value = !1, L.value = T.value = "", w();
    }, { immediate: !0 }), Ae("mail.library", () => {
      o.name && w();
    });
    const P = q(() => (c.value?.used_by?.messages ?? []).map((te) => ({ name: te, title: k.title("message", te) })));
    async function V() {
      if (c.value)
        try {
          await navigator.clipboard.writeText(window.location.href), v.value = !0;
        } catch {
          v.value = !1;
        }
    }
    const m = q(() => c.value ? il(c.value.name) : "");
    async function j() {
      try {
        await navigator.clipboard.writeText(m.value), C.value = !0;
      } catch {
        C.value = !1;
      }
    }
    async function le(te, E) {
      const I = c.value;
      if (!I || x.value !== void 0) return;
      if (te === "delete" && P.value.length) {
        U.value = {
          header: `${I.title} is in use`,
          message: `${he(P.value.length, "message")} ${P.value.length === 1 ? "shows" : "show"} it: ${P.value.map((z) => z.title ?? z.name).join(", ")}. Remove it from ${P.value.length === 1 ? "that message" : "them"} first.`,
          links: P.value.map((z) => ({ label: z.title ?? z.name, open: () => d({ name: "resource", kind: "message", resource: z.name, section: "content" }) }))
        };
        return;
      }
      const K = {
        reset: { header: `Reset ${I.title} to the original?`, message: `The image included with ${I.origin_label} is shown again everywhere. Your image stays in History.`, accept: "Reset to original" },
        delete: { header: `Delete ${I.title}?`, message: "No message shows it. You can't undo this.", accept: "Delete image" },
        restore: { header: `Restore version ${E?.version} of ${I.title}?`, message: "Every template that shows it changes at once. The current image stays in History.", accept: "Restore this version" }
      }[te];
      if (await Be.confirm({ header: K.header, message: K.message, acceptLabel: K.accept, rejectLabel: "Cancel", ...te === "delete" ? { acceptClass: "p-button-danger" } : {} })) {
        x.value = E ? E.seq : te, T.value = L.value = "";
        try {
          if (te === "delete") {
            await se.remove({ kind: "asset", name: I.name }, I.revision), u("close");
            return;
          }
          c.value = te === "reset" ? await se.reset({ kind: "asset", name: I.name }, I.revision) : await se.restore({ kind: "asset", name: I.name }, E.seq, I.revision), L.value = te === "reset" ? `${I.title} is back to the original.` : `Version ${E.version} is shown again everywhere.`, await w();
        } catch (z) {
          const F = Fe(z);
          if (F?.dependents?.length || F?.references?.length) {
            const G = [...(F.references ?? []).filter((re) => re.kind !== "asset")];
            for (const re of F.dependents ?? []) G.some((Re) => Re.kind === "message" && Re.name === re) || G.push({ kind: "message", name: re });
            U.value = {
              header: `${I.title} is in use`,
              message: `${he(G.length, "template")} ${G.length === 1 ? "names" : "name"} ${I.title}, in the current version or one kept in History. Remove it from ${G.length === 1 ? "that template" : "them"} first.`,
              links: G.map((re) => ({
                get label() {
                  return k.title(re.kind, re.name) ?? re.name;
                },
                icon: ye[re.kind],
                open: () => d(re.kind === "asset" ? { name: "library", section: "assets", asset: re.name } : { name: "resource", kind: re.kind, resource: re.name, section: "content" })
              }))
            };
          } else
            T.value = $e(z) === "mail_revision_conflict" ? "Someone changed this image while you were looking at it. The latest version is shown now; try again." : ie(z, "The image could not be changed."), $e(z) === "mail_revision_conflict" && w();
        } finally {
          x.value = void 0;
        }
      }
    }
    const oe = q(() => h.value?.html ? Ca(h.value.html, h.value.inline_assets) : "");
    return (te, E) => (l(), i(Y, null, [
      s(a(Xa), {
        visible: !!e.name,
        position: "right",
        modal: !0,
        dismissable: x.value === void 0,
        "show-close-icon": !1,
        class: "mail-drawer",
        pt: { root: { style: "width: min(560px, 92vw)" } },
        "aria-label": "Image details",
        "onUpdate:visible": E[5] || (E[5] = (I) => {
          I || u("close");
        })
      }, {
        default: N(() => [
          t("div", {
            ref_key: "drawer",
            ref: $,
            class: "mail-drawer-body",
            tabindex: "-1"
          }, [
            t("header", mo, [
              t("div", fo, [
                c.value?.state === "customized" ? (l(), O(a(Le), {
                  key: 0,
                  severity: "info",
                  value: "Replaced",
                  class: "kx-tag-sm"
                })) : _("", !0),
                t("h2", null, b(c.value?.title ?? "Image"), 1)
              ]),
              s(a(D), {
                text: "",
                severity: "secondary",
                disabled: !c.value,
                "aria-label": v.value ? "Link copied" : "Copy link",
                title: v.value ? "Link copied" : "Copy link",
                onClick: V
              }, {
                icon: N(() => [
                  s(a(M), {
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
                disabled: x.value !== void 0,
                onClick: E[0] || (E[0] = (I) => u("close"))
              }, {
                icon: N(() => [
                  s(a(M), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            y.value && !c.value ? (l(), i("p", bo, [
              s(a(M), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              E[9] || (E[9] = Q("Loading image…", -1))
            ])) : S.value ? (l(), i("p", yo, [
              s(a(M), {
                icon: "tabler:photo-off",
                "aria-hidden": "true"
              }),
              E[10] || (E[10] = Q("This image no longer exists. It was deleted while you were away.", -1))
            ])) : g.value ? (l(), i("div", po, [
              t("span", null, b(g.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: E[1] || (E[1] = (I) => w())
              })
            ])) : _("", !0),
            c.value ? (l(), i(Y, { key: 3 }, [
              T.value ? (l(), i("p", ho, [
                s(a(M), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                Q(b(T.value), 1)
              ])) : _("", !0),
              L.value ? (l(), i("p", go, [
                s(a(M), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                Q(b(L.value), 1)
              ])) : _("", !0),
              t("div", ko, [
                s(a(D), {
                  label: "Replace",
                  disabled: x.value !== void 0,
                  onClick: E[2] || (E[2] = (I) => R.value = !0)
                }, {
                  icon: N(() => [
                    s(a(M), {
                      icon: "tabler:replace",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                c.value.state === "customized" ? (l(), O(a(D), {
                  key: 0,
                  label: "Reset to original",
                  severity: "secondary",
                  outlined: "",
                  loading: x.value === "reset",
                  disabled: x.value !== void 0,
                  onClick: E[3] || (E[3] = (I) => le("reset"))
                }, {
                  icon: N(() => [
                    s(a(M), {
                      icon: "tabler:arrow-back-up",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : _("", !0),
                c.value.state === "created" ? (l(), O(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: x.value === "delete",
                  disabled: x.value !== void 0,
                  onClick: E[4] || (E[4] = (I) => le("delete"))
                }, {
                  icon: N(() => [
                    s(a(M), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : _("", !0)
              ]),
              t("div", $o, [
                s(ol, {
                  name: c.value.name,
                  revision: c.value.revision,
                  asset: c.value.asset,
                  large: "",
                  alt: c.value.title
                }, null, 8, ["name", "revision", "asset", "alt"])
              ]),
              t("dl", wo, [
                E[11] || (E[11] = t("dt", null, "Reference", -1)),
                t("dd", _o, [
                  t("span", xo, b(m.value), 1),
                  s(a(D), {
                    text: "",
                    severity: "secondary",
                    size: "small",
                    "aria-label": C.value ? "Reference copied" : "Copy reference",
                    title: C.value ? "Reference copied" : "Copy reference",
                    onClick: j
                  }, {
                    icon: N(() => [
                      s(a(M), {
                        icon: C.value ? "tabler:check" : "tabler:copy",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "title"])
                ]),
                E[12] || (E[12] = t("dt", null, "File", -1)),
                t("dd", null, b(c.value.asset?.filename) + " · " + b(a(ta)(c.value.asset?.size)), 1),
                E[13] || (E[13] = t("dt", null, "Source", -1)),
                t("dd", null, [
                  s(Va, { resource: c.value }, null, 8, ["resource"])
                ])
              ]),
              t("section", Co, [
                E[14] || (E[14] = t("h3", {
                  id: "asset-shown",
                  class: "mail-label"
                }, "Shown in", -1)),
                P.value.length ? (l(), i(Y, { key: 1 }, [
                  t("ul", So, [
                    (l(!0), i(Y, null, be(P.value, (I) => (l(), i("li", {
                      key: I.name
                    }, [
                      s(a(D), {
                        text: "",
                        severity: "secondary",
                        class: "mail-row-link",
                        onClick: (K) => a(d)({ name: "resource", kind: "message", resource: I.name, section: "content" })
                      }, {
                        default: N(() => [
                          s(a(M), {
                            icon: a(ye).message,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          I.title === void 0 ? (l(), O(a(ze), {
                            key: 0,
                            width: "8rem",
                            height: "1rem"
                          })) : (l(), i("span", To, b(I.title), 1))
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]))), 128))
                  ]),
                  oe.value ? (l(), i("div", Ro, [
                    t("iframe", {
                      sandbox: "",
                      srcdoc: oe.value,
                      title: "How " + c.value.title + " looks in " + (a(k).title("message", n.value) ?? "")
                    }, null, 8, Uo)
                  ])) : _("", !0)
                ], 64)) : (l(), i("p", Vo, "No message shows " + b(c.value.title) + " with its sample values.", 1))
              ]),
              t("section", Lo, [
                E[15] || (E[15] = t("h3", {
                  id: "asset-history",
                  class: "mail-label"
                }, "History", -1)),
                p.value.length ? (l(), i("ol", Io, [
                  (l(!0), i(Y, null, be(p.value, (I) => (l(), i("li", {
                    key: I.seq,
                    class: "mail-history-row"
                  }, [
                    t("div", jo, [
                      t("div", Eo, [
                        t("span", No, [
                          Q("Version " + b(I.version) + " · " + b(a(ha)[I.action]) + " ", 1),
                          I.version === c.value.revision ? (l(), O(a(Le), {
                            key: 0,
                            severity: "success",
                            value: "Current",
                            class: "kx-tag-sm"
                          })) : _("", !0)
                        ]),
                        t("span", Mo, b(a(Te)(I.author_label, I.author)) + " · " + b(a(Ke)(I.created_at)), 1)
                      ]),
                      a(Wa)(I) && I.version !== c.value.revision ? (l(), O(a(D), {
                        key: 0,
                        label: "Restore",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        loading: x.value === I.seq,
                        disabled: x.value !== void 0,
                        onClick: (K) => le("restore", I)
                      }, {
                        icon: N(() => [
                          s(a(M), {
                            icon: "tabler:restore",
                            "aria-hidden": "true"
                          })
                        ]),
                        _: 1
                      }, 8, ["loading", "disabled", "onClick"])) : _("", !0)
                    ])
                  ]))), 128))
                ])) : (l(), i("p", Ao, b(c.value.title) + " has not been replaced.", 1)),
                ee.value ? (l(), i("div", zo, [
                  H.value ? (l(), i("span", Oo, b(H.value), 1)) : _("", !0),
                  s(a(D), {
                    label: H.value ? "Retry" : "Show older versions",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    loading: ae.value,
                    onClick: A
                  }, null, 8, ["label", "loading"])
                ])) : _("", !0)
              ])
            ], 64)) : _("", !0)
          ], 512)
        ]),
        _: 1
      }, 8, ["visible", "dismissable"]),
      c.value ? (l(), O(rl, {
        key: 0,
        visible: R.value,
        replace: c.value,
        onClose: E[6] || (E[6] = (I) => R.value = !1),
        onDone: E[7] || (E[7] = (I) => w())
      }, null, 8, ["visible", "replace"])) : _("", !0),
      s(nl, {
        refusal: U.value,
        onClose: E[8] || (E[8] = (I) => U.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), Do = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, qo = {
  key: 1,
  class: "kx-err mail-error",
  role: "alert"
}, Bo = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Ho = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, Fo = { class: "mail-toolbar" }, Jo = {
  class: "mail-count",
  role: "status"
}, Wo = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, Ko = { class: "mail-sub" }, Yo = { class: "mail-mono-block" }, Go = { class: "mail-muted" }, Zo = { class: "mail-muted" }, Qo = {
  key: 2,
  class: "mail-more"
}, Xo = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, er = /* @__PURE__ */ ne({
  __name: "AssetsPage",
  props: {
    asset: {}
  },
  setup(e) {
    const r = e, { go: o, upload: u } = pe(), k = f(""), d = f("");
    let $;
    X(k, (H) => {
      clearTimeout($), $ = setTimeout(() => {
        d.value = H.trim();
      }, 250);
    });
    const c = ke([]), p = f(), h = f(), n = f(!0), y = f(!1), S = f(!1), g = f(!1), T = f(""), L = f(""), x = f(""), C = _e();
    async function v(H = !1) {
      const A = C();
      n.value = !0;
      try {
        const w = await se.page({ kind: "asset", q: d.value || void 0, limit: fa });
        if (!A()) return;
        c.value = w.items, p.value = w.next_cursor, h.value = w.total, T.value = L.value = x.value = "", S.value = !1, y.value = !0;
      } catch (w) {
        if (!A()) return;
        S.value = We(w);
        const P = S.value ? "" : ie(w, "Images could not be loaded.");
        H && y.value && !S.value ? L.value = P : T.value = P;
      } finally {
        A() && (n.value = !1);
      }
    }
    async function R() {
      if (n.value || !p.value || g.value) return;
      const H = C();
      g.value = !0;
      try {
        const A = await se.page({ kind: "asset", q: d.value || void 0, limit: fa, cursor: p.value });
        if (!H()) return;
        const w = new Set(c.value.map((P) => P.name));
        c.value = [...c.value, ...A.items.filter((P) => !w.has(P.name))], p.value = A.next_cursor, x.value = "";
      } catch (A) {
        H() && (x.value = ie(A, "More images could not be loaded."));
      } finally {
        g.value = !1;
      }
    }
    X(d, () => {
      v();
    }), Je(() => v(y.value)), Ae("mail.library", () => {
      v(y.value);
    });
    function U(H) {
      const A = H.used_by?.messages;
      return A ? he(A, "message") : "—";
    }
    const B = q(() => {
      const H = h.value ?? c.value.length;
      return c.value.length < H ? `${c.value.length} of ${he(H, "image")}` : he(H, "image");
    });
    function ee(H) {
      const A = H.asset;
      return A ? ta(A.size) : "";
    }
    function ae(H) {
      o({ name: "library", section: "assets", asset: H.name });
    }
    return (H, A) => (l(), i(Y, null, [
      s(sa, {
        title: "Images",
        description: "Images that templates show inline. Replace one and every template that uses it changes."
      }, {
        actions: N(() => [
          s(a(D), {
            label: "Upload image",
            onClick: A[0] || (A[0] = (w) => a(u)())
          }, {
            icon: N(() => [
              s(a(M), {
                icon: "tabler:upload",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      S.value ? (l(), i("p", Do, [
        s(a(M), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        A[7] || (A[7] = Q("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : T.value ? (l(), i("div", qo, [
        t("span", null, b(T.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: A[1] || (A[1] = (w) => v())
        })
      ])) : _("", !0),
      L.value ? (l(), i("div", Bo, [
        t("span", null, b(L.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: A[2] || (A[2] = (w) => v(!0))
        })
      ])) : n.value && !y.value ? (l(), i("p", Ho, [
        s(a(M), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        A[8] || (A[8] = Q("Loading images…", -1))
      ])) : y.value && !c.value.length && !d.value ? (l(), O(_a, {
        key: 4,
        icon: "tabler:photo",
        title: "No images yet",
        hint: "Upload a logo or picture to show it in email. Replace it later and every template changes.",
        cta: "Upload image",
        "cta-icon": "tabler:upload",
        onCta: A[3] || (A[3] = (w) => a(u)())
      })) : y.value ? (l(), i(Y, { key: 5 }, [
        t("div", Fo, [
          s(a(ka), { class: "mail-search" }, {
            default: N(() => [
              s(a($a), null, {
                default: N(() => [
                  s(a(M), {
                    icon: "tabler:search",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: k.value,
                "onUpdate:modelValue": A[4] || (A[4] = (w) => k.value = w),
                fluid: "",
                type: "search",
                "aria-label": "Search images",
                placeholder: "Search images…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          t("span", Jo, b(B.value), 1)
        ]),
        c.value.length ? (l(), O(a(ga), {
          key: 1,
          value: c.value,
          "data-key": "name",
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": "Images" } },
          onRowClick: A[5] || (A[5] = (w) => ae(w.data))
        }, {
          default: N(() => [
            s(a(me), {
              header: "Image",
              "header-class": "mail-col-thumb",
              "body-class": "mail-col-thumb"
            }, {
              body: N(({ data: w }) => [
                s(ol, {
                  name: w.name,
                  revision: w.revision,
                  asset: w.asset
                }, null, 8, ["name", "revision", "asset"])
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: N(({ data: w }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: w.title,
                  onClick: Ce((P) => ae(w), ["stop"])
                }, null, 8, ["label", "onClick"]),
                t("span", Ko, [
                  t("span", Yo, b(w.name), 1),
                  w.asset?.filename ? (l(), i(Y, { key: 0 }, [
                    Q(" · " + b(w.asset.filename), 1)
                  ], 64)) : _("", !0)
                ])
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Size",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: N(({ data: w }) => [
                t("span", Go, b(ee(w)), 1)
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: N(({ data: w }) => [
                t("span", null, b(U(w)), 1)
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: N(({ data: w }) => [
                s(Va, { resource: w }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: N(({ data: w }) => [
                t("span", Zo, b(w.state === "original" ? "—" : a(Fa)(w.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : (l(), i("p", Wo, "Nothing matches. Try another name.")),
        p.value ? (l(), i("div", Qo, [
          x.value ? (l(), i("span", Xo, b(x.value), 1)) : _("", !0),
          s(a(D), {
            label: x.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: g.value,
            disabled: n.value,
            onClick: R
          }, null, 8, ["label", "loading", "disabled"])
        ])) : _("", !0)
      ], 64)) : _("", !0),
      s(Po, {
        name: r.asset,
        onClose: A[6] || (A[6] = (w) => a(o)({ name: "library", section: "assets" }))
      }, null, 8, ["name"])
    ], 64));
  }
}), ar = { class: "kx-modal-head-icon" }, lr = { class: "kx-modal-head-text" }, tr = { class: "kx-modal-head-title" }, sr = { class: "kx-modal-head-sub" }, ir = ["id"], nr = ["disabled", "inert"], or = {
  key: 0,
  class: "mail-field"
}, rr = {
  key: 1,
  class: "mail-field"
}, ur = ["for"], dr = { class: "mail-field" }, cr = ["for"], vr = ["for"], mr = ["id"], fr = { class: "mail-field" }, br = ["for"], yr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ne = "\0blank", pr = /* @__PURE__ */ ne({
  __name: "CreateResource",
  props: {
    visible: { type: Boolean },
    intent: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const o = e, u = r, { library: k, go: d } = pe(), $ = f("message"), c = f(""), p = f(""), h = f(""), n = f(""), y = f(!1), S = f(!1), g = f(""), T = f(""), L = { title: fe(), reference: fe(), description: fe(), source: fe(), hint: fe() }, x = ["message", "base", "part"].map((w) => ({ value: w, label: ge[w] })), C = q(() => !!o.intent.from), v = [{ value: Ne, label: "Blank" }], R = q(() => !!c.value);
    function U(w) {
      if (c.value = w ?? "", !w || w === Ne) return;
      const P = k.find($.value, w);
      P && (n.value = P.description, o.intent.from && (p.value = `${P.title} copy`, y.value = !1));
    }
    X(() => o.visible, async (w) => {
      if (w)
        if ($.value = o.intent.from?.kind ?? o.intent.kind ?? "message", p.value = h.value = n.value = c.value = "", g.value = T.value = "", y.value = !1, o.intent.from) {
          const P = o.intent.from;
          c.value = P.name;
          try {
            await k.search(P.kind, void 0, [P.name]);
          } catch (V) {
            g.value = ie(V, "The resource to copy could not be read.");
          }
          o.visible && U(P.name);
        } else
          c.value = Ne;
    }, { immediate: !0 }), X($, () => {
      o.intent.from || (c.value = Ne, n.value = "");
    }), we(() => o.visible), X(p, (w) => {
      y.value || (h.value = Ya(w));
    });
    const B = q(() => $.value === "message" ? "Workflows, automations and agents use this to send the message. It cannot change later." : "Templates use this to include it. It cannot change later.");
    function ee() {
      return T.value = "", h.value || (T.value = "Enter a reference."), !T.value;
    }
    async function ae() {
      if (!(S.value || !p.value.trim() || !R.value || !ee())) {
        S.value = !0, g.value = "";
        try {
          const w = c.value === Ne ? await se.create(ls($.value, h.value, p.value.trim(), n.value.trim())) : await se.copy({
            kind: $.value,
            name: h.value,
            title: p.value.trim(),
            description: n.value.trim(),
            from: { kind: $.value, name: c.value }
          });
          k.patch(w.kind, w.name, ll(w)), u("close"), d({ name: "resource", kind: w.kind, resource: w.name, section: "content" });
        } catch (w) {
          $e(w) === "mail_revision_conflict" ? T.value = `A ${ge[$.value].toLowerCase()} with this reference already exists. Choose another.` : $e(w) === "invalid_mail_resource" ? T.value = Ga : g.value = ie(w, "The resource could not be created.");
        } finally {
          S.value = !1;
        }
      }
    }
    const H = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } }, A = q(() => o.intent.from ? `Duplicate ${k.title(o.intent.from.kind, o.intent.from.name) ?? ""}`.trim() : `New ${ge[$.value].toLowerCase()}`);
    return (w, P) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !S.value,
      "close-on-escape": !S.value,
      class: "mail-dialog",
      pt: H,
      "aria-label": A.value,
      "onUpdate:visible": P[6] || (P[6] = (V) => {
        V || u("close");
      })
    }, {
      header: N(() => [
        t("span", ar, [
          s(a(M), {
            icon: a(ye)[$.value],
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        t("span", lr, [
          t("span", tr, b(A.value), 1),
          t("span", sr, b(c.value === Ne ? "It starts empty and opens in the editor." : "It starts as a copy and is yours to change."), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: S.value,
          onClick: P[5] || (P[5] = (V) => u("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Create " + a(ge)[$.value].toLowerCase(),
          type: "submit",
          form: L.hint,
          loading: S.value,
          disabled: !p.value.trim() || !R.value
        }, null, 8, ["label", "form", "loading", "disabled"])
      ]),
      default: N(() => [
        t("form", {
          id: L.hint,
          class: "mail-form",
          onSubmit: Ce(ae, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: S.value,
            inert: S.value || void 0
          }, [
            C.value ? _("", !0) : (l(), i("div", or, [
              P[7] || (P[7] = t("span", { class: "mail-field-label" }, "Kind", -1)),
              s(a(Ve), {
                modelValue: $.value,
                "onUpdate:modelValue": P[0] || (P[0] = (V) => $.value = V),
                options: a(x),
                "option-label": "label",
                "option-value": "value",
                "allow-empty": !1,
                "aria-label": "Kind"
              }, null, 8, ["modelValue", "options"])
            ])),
            C.value ? _("", !0) : (l(), i("div", rr, [
              t("label", {
                class: "mail-field-label",
                for: L.source
              }, "Start from", 8, ur),
              s(Ye, {
                "model-value": c.value,
                kind: $.value,
                label: "Start from",
                "input-id": L.source,
                extra: v,
                placeholder: "Choose a resource…",
                "onUpdate:modelValue": U
              }, null, 8, ["model-value", "kind", "input-id"])
            ])),
            t("div", dr, [
              t("label", {
                class: "mail-field-label",
                for: L.title
              }, "Name", 8, cr),
              s(a(ve), {
                id: L.title,
                modelValue: p.value,
                "onUpdate:modelValue": P[1] || (P[1] = (V) => p.value = V),
                autofocus: "",
                required: ""
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", {
              class: ce(["mail-field", { "mail-field-invalid": T.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: L.reference
              }, "Reference", 8, vr),
              s(a(ve), {
                id: L.reference,
                modelValue: h.value,
                "onUpdate:modelValue": P[2] || (P[2] = (V) => h.value = V),
                class: "mail-mono-input",
                invalid: !!T.value,
                "aria-describedby": L.reference + "-hint",
                onInput: P[3] || (P[3] = (V) => y.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: L.reference + "-hint",
                class: ce(T.value ? "mail-field-error" : "mail-field-hint")
              }, b(T.value || B.value), 11, mr)
            ], 2),
            t("div", fr, [
              t("label", {
                class: "mail-field-label",
                for: L.description
              }, "Description", 8, br),
              s(a(ma), {
                id: L.description,
                modelValue: n.value,
                "onUpdate:modelValue": P[4] || (P[4] = (V) => n.value = V),
                rows: "2",
                "auto-resize": ""
              }, null, 8, ["id", "modelValue"])
            ])
          ], 8, nr),
          g.value ? (l(), i("p", yr, b(g.value), 1)) : _("", !0)
        ], 40, ir)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), hr = { class: "mail-drawer-head" }, gr = { class: "mail-drawer-title" }, kr = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, $r = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, wr = {
  key: 2,
  class: "kx-notice warn mail-block",
  role: "alert"
}, _r = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, xr = {
  key: 0,
  class: "kx-notice error mail-failure"
}, Cr = { class: "mail-failure-body" }, Vr = { key: 0 }, Sr = { key: 1 }, Tr = {
  key: 2,
  class: "mail-failure-done",
  role: "status"
}, Rr = {
  key: 3,
  class: "mail-sub"
}, Ur = {
  key: 4,
  class: "mail-field-error",
  role: "alert"
}, Lr = {
  key: 5,
  class: "mail-failure-actions"
}, Ar = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Ir = { class: "mail-facts mail-card" }, jr = { key: 2 }, Er = {
  key: 0,
  class: "mail-sub"
}, Nr = {
  class: "mail-group",
  "aria-labelledby": "message-history"
}, Mr = { class: "mail-timeline" }, zr = { class: "mail-muted" }, Or = { class: "mail-facts" }, Pr = { class: "mail-mono-block" }, Dr = /* @__PURE__ */ ne({
  __name: "MessageDrawer",
  props: {
    messageId: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const o = e, u = r, { library: k, go: d, capabilities: $, delivery: c } = pe();
    we(() => !!o.messageId);
    const p = f();
    X(() => !!o.messageId, (V) => {
      V && He(() => p.value?.focus());
    }, { immediate: !0 });
    const h = q(() => {
      const V = n.value?.last_error;
      if (!V) return;
      const m = c.value?.driver && c.value.driver.id === n.value?.driver_id ? c.value.driver.label : "The delivery service";
      return ($.value?.administer_delivery ? Al(V.code, m) : void 0) ?? { lead: "", next: V.message };
    }), n = ke(), y = f(!1), S = f(!1), g = f(!1), T = f(""), L = f(""), x = f(!1), C = f(), v = f(!1), R = _e();
    async function U() {
      const V = o.messageId, m = R();
      if (!V) {
        n.value = void 0;
        return;
      }
      y.value = !0;
      try {
        const j = await aa.get(V);
        if (!m()) return;
        n.value = j, T.value = "", S.value = g.value = !1;
      } catch (j) {
        if (!m()) return;
        n.value = void 0, S.value = oa(j), g.value = We(j), T.value = S.value || g.value ? "" : ie(j, "This message could not be loaded.");
      } finally {
        m() && (y.value = !1);
      }
    }
    X(() => o.messageId, (V) => {
      C.value = void 0, L.value = "", v.value = !1, V !== n.value?.message_id && (n.value = void 0), U();
    }, { immediate: !0 }), Ae("mail.activity", () => {
      o.messageId && U();
    });
    async function B() {
      const V = n.value;
      if (!(!V || x.value)) {
        x.value = !0, L.value = "";
        try {
          C.value = await aa.resend(V.message_id);
        } catch (m) {
          L.value = ie(m, "The message could not be sent again.");
        } finally {
          x.value = !1;
        }
      }
    }
    async function ee() {
      if (n.value)
        try {
          await navigator.clipboard.writeText(window.location.href), v.value = !0;
        } catch {
          v.value = !1;
        }
    }
    const ae = q(() => {
      const V = n.value?.template;
      return V ? $.value?.edit_library ? k.title("message", V) : V : "";
    }), H = q(() => $.value?.edit_library && !!n.value?.template && k.exists("message", n.value.template) === !0), A = q(() => {
      const V = n.value;
      if (!V) return [];
      const m = [{ label: "Accepted for delivery", at: V.created_at }];
      return V.status === "queued" && V.next_attempt_at && m.push({ label: V.attempts ? `Attempt ${V.attempts} did not go through; trying again` : "Next delivery attempt", at: V.next_attempt_at }), V.sent_at ? m.push({ label: V.attempts > 1 ? `Sent after ${V.attempts} attempts` : "Sent", at: V.sent_at }) : V.status === "failed" && V.finished_at && m.push({ label: V.attempts > 1 ? `Failed after ${V.attempts} attempts` : "Failed", at: V.finished_at }), m;
    }), w = q(() => (n.value?.attachments ?? []).map((V) => V.filename || "Attachment")), P = q(() => {
      const V = n.value;
      return V ? [
        { label: "Message ID", value: V.message_id },
        { label: "Delivery service", value: $.value?.administer_delivery ? V.driver_id : void 0 },
        { label: "Service message ID", value: V.provider_message_id },
        { label: "Error code", value: V.last_error?.code },
        { label: "Service response", value: V.last_error?.provider_detail }
      ].filter((m) => !!m.value) : [];
    });
    return (V, m) => (l(), O(a(Xa), {
      visible: !!e.messageId,
      position: "right",
      modal: !0,
      dismissable: !x.value,
      "close-on-escape": !x.value,
      "show-close-icon": !1,
      class: "mail-drawer",
      pt: { root: { style: "width: min(560px, 92vw)" } },
      "aria-label": "Message details",
      "onUpdate:visible": m[6] || (m[6] = (j) => {
        j || u("close");
      })
    }, {
      default: N(() => [
        t("div", {
          ref_key: "drawer",
          ref: p,
          class: "mail-drawer-body",
          tabindex: "-1"
        }, [
          t("header", hr, [
            t("div", gr, [
              n.value ? (l(), O(a(Le), {
                key: 0,
                severity: a(Qa)[n.value.status],
                value: a(Za)[n.value.status],
                class: "kx-tag-sm"
              }, null, 8, ["severity", "value"])) : _("", !0),
              t("h2", null, b(n.value?.subject ?? "Message"), 1)
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              disabled: !n.value,
              "aria-label": v.value ? "Link copied" : "Copy link",
              title: v.value ? "Link copied" : "Copy link",
              onClick: ee
            }, {
              icon: N(() => [
                s(a(M), {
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
              disabled: x.value,
              onClick: m[0] || (m[0] = (j) => u("close"))
            }, {
              icon: N(() => [
                s(a(M), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ]),
          y.value && !n.value ? (l(), i("p", kr, [
            s(a(M), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            m[7] || (m[7] = Q("Loading message…", -1))
          ])) : S.value ? (l(), i("p", $r, [
            s(a(M), {
              icon: "tabler:mail-off",
              "aria-hidden": "true"
            }),
            m[8] || (m[8] = Q("This message is no longer in Activity.", -1))
          ])) : g.value ? (l(), i("p", wr, [
            s(a(M), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            m[9] || (m[9] = Q("Ask an administrator to grant you access to mail delivery.", -1))
          ])) : T.value ? (l(), i("div", _r, [
            t("span", null, b(T.value), 1),
            s(a(D), {
              label: "Retry",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: m[1] || (m[1] = (j) => U())
            })
          ])) : _("", !0),
          n.value ? (l(), i(Y, { key: 4 }, [
            n.value.status === "failed" ? (l(), i("div", xr, [
              s(a(M), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              t("div", Cr, [
                m[11] || (m[11] = t("strong", null, "This message was not delivered.", -1)),
                h.value?.lead ? (l(), i("span", Vr, b(h.value.lead), 1)) : _("", !0),
                h.value ? (l(), i("span", Sr, b(h.value.next), 1)) : _("", !0),
                C.value ? (l(), i("p", Tr, [
                  m[10] || (m[10] = Q(" Sent again as a new message. ", -1)),
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open the new message",
                    onClick: m[2] || (m[2] = (j) => a(d)({ name: "activity", message: C.value.message_id }))
                  })
                ])) : n.value.can_resend ? _("", !0) : (l(), i("p", Rr, "It cannot be sent again because its content was not kept.")),
                L.value ? (l(), i("p", Ur, b(L.value), 1)) : _("", !0),
                C.value ? _("", !0) : (l(), i("div", Lr, [
                  a($)?.send && n.value.can_resend ? (l(), O(a(D), {
                    key: 0,
                    label: "Send again",
                    loading: x.value,
                    onClick: B
                  }, {
                    icon: N(() => [
                      s(a(M), {
                        icon: "tabler:send",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["loading"])) : _("", !0),
                  a($)?.administer_delivery ? (l(), O(a(D), {
                    key: 1,
                    label: "Open delivery settings",
                    severity: "secondary",
                    outlined: "",
                    onClick: m[3] || (m[3] = (j) => a(va)(j.currentTarget, "/system/settings/mail"))
                  })) : _("", !0)
                ]))
              ])
            ])) : n.value.status === "queued" ? (l(), i("p", Ar, [
              s(a(M), {
                icon: "tabler:clock",
                "aria-hidden": "true"
              }),
              m[12] || (m[12] = Q("Waiting to be delivered. ", -1))
            ])) : _("", !0),
            t("dl", Ir, [
              m[18] || (m[18] = t("dt", null, "To", -1)),
              t("dd", null, b(n.value.to.join(", ")), 1),
              n.value.cc?.length ? (l(), i(Y, { key: 0 }, [
                m[13] || (m[13] = t("dt", null, "Cc", -1)),
                t("dd", null, b(n.value.cc.join(", ")), 1)
              ], 64)) : _("", !0),
              n.value.bcc?.length ? (l(), i(Y, { key: 1 }, [
                m[14] || (m[14] = t("dt", null, "Bcc", -1)),
                t("dd", null, b(n.value.bcc.join(", ")), 1)
              ], 64)) : _("", !0),
              n.value.reply_to ? (l(), i(Y, { key: 2 }, [
                m[15] || (m[15] = t("dt", null, "Reply-to", -1)),
                t("dd", null, b(n.value.reply_to), 1)
              ], 64)) : _("", !0),
              m[19] || (m[19] = t("dt", null, "Template", -1)),
              t("dd", null, [
                ae.value === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : H.value ? (l(), O(a(D), {
                  key: 1,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: ae.value,
                  onClick: m[4] || (m[4] = (j) => a(d)({ name: "resource", kind: "message", resource: n.value.template, section: "content" }))
                }, null, 8, ["label"])) : (l(), i("span", jr, b(ae.value || "Written directly"), 1))
              ]),
              m[20] || (m[20] = t("dt", null, "Sent by", -1)),
              t("dd", null, [
                Q(b(a(Te)(n.value.sender_label, n.value.sender)), 1),
                n.value.origin ? (l(), i("span", Er, b(a(na)(n.value.origin)), 1)) : _("", !0)
              ]),
              w.value.length ? (l(), i(Y, { key: 3 }, [
                m[16] || (m[16] = t("dt", null, "Attachments", -1)),
                t("dd", null, b(w.value.join(", ")), 1)
              ], 64)) : _("", !0),
              n.value.resend_of ? (l(), i(Y, { key: 4 }, [
                m[17] || (m[17] = t("dt", null, "Sent again from", -1)),
                t("dd", null, [
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "The original message",
                    onClick: m[5] || (m[5] = (j) => a(d)({ name: "activity", message: n.value.resend_of }))
                  })
                ])
              ], 64)) : _("", !0)
            ]),
            t("section", Nr, [
              m[21] || (m[21] = t("h3", {
                id: "message-history",
                class: "mail-label"
              }, "History", -1)),
              t("ol", Mr, [
                (l(!0), i(Y, null, be(A.value, (j) => (l(), i("li", {
                  key: j.label
                }, [
                  t("span", null, b(j.label), 1),
                  t("span", zr, b(a(Ke)(j.at)), 1)
                ]))), 128))
              ])
            ]),
            P.value.length ? (l(), O(Ja, {
              key: 2,
              label: "Technical details"
            }, {
              default: N(() => [
                t("dl", Or, [
                  (l(!0), i(Y, null, be(P.value, (j) => (l(), i(Y, {
                    key: j.label
                  }, [
                    t("dt", null, b(j.label), 1),
                    t("dd", Pr, b(j.value), 1)
                  ], 64))), 128))
                ])
              ]),
              _: 1
            })) : _("", !0)
          ], 64)) : _("", !0)
        ], 512)
      ]),
      _: 1
    }, 8, ["visible", "dismissable", "close-on-escape"]));
  }
}), qr = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Br = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "status"
}, Hr = { class: "mail-health-text" }, Fr = { class: "mail-toolbar" }, Jr = {
  key: 1,
  class: "mail-count",
  role: "status"
}, Wr = {
  key: 1,
  class: "mail-muted mail-search-window",
  role: "status"
}, Kr = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Yr = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Gr = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, Zr = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, Qr = { class: "mail-sub" }, Xr = {
  key: 0,
  class: "mail-sub"
}, eu = { class: "mail-muted" }, au = {
  key: 2,
  class: "mail-more"
}, lu = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, tu = /* @__PURE__ */ ne({
  __name: "ActivityPage",
  props: {
    message: {},
    template: {}
  },
  setup(e) {
    const r = e, { library: o, go: u, capabilities: k } = pe(), d = f("all"), $ = f(r.template ?? null), c = f(30), p = f(""), h = f("");
    let n;
    X(p, (I) => {
      clearTimeout(n), n = setTimeout(() => {
        h.value = I.trim();
      }, 250);
    }), X(() => r.template, (I) => {
      I !== void 0 && ($.value = I);
    });
    const y = [
      { label: "All", value: "all" },
      { label: "Pending", value: "queued" },
      { label: "Sent", value: "sent" },
      { label: "Failed", value: "failed" }
    ], S = [{ label: "Last 24 hours", value: 1 }, { label: "Last 7 days", value: 7 }, { label: "Last 30 days", value: 30 }], g = ke([]), T = f(), L = f(!0), x = f(!1), C = f(!1), v = f(!1), R = f(""), U = f(""), B = f(""), ee = _e();
    function ae(I) {
      return {
        status: d.value === "all" ? void 0 : d.value,
        message: $.value || void 0,
        since: Date.now() - c.value * 24 * 60 * 60 * 1e3,
        q: h.value || void 0,
        cursor: I
      };
    }
    async function H(I = !1) {
      const K = ee();
      L.value = !0;
      try {
        const z = await aa.list(ae());
        if (!K()) return;
        g.value = z.items, T.value = z.next_cursor, w.value = z.total, P.value = !!z.total_is_lower_bound, V.value = z.failed_today ?? 0, R.value = U.value = B.value = "", v.value = !1, x.value = !0;
      } catch (z) {
        if (!K()) return;
        v.value = We(z);
        const F = v.value ? "" : ie(z, "Activity could not be loaded.");
        I && x.value && !v.value ? B.value = F : R.value = F;
      } finally {
        K() && (L.value = !1);
      }
    }
    async function A() {
      if (L.value || !T.value || C.value) return;
      const I = ee();
      C.value = !0, U.value = "";
      try {
        const K = await aa.list(ae(T.value));
        if (!I()) return;
        const z = new Set(g.value.map((F) => F.message_id));
        g.value = [...g.value, ...K.items.filter((F) => !z.has(F.message_id))], T.value = K.next_cursor;
      } catch (K) {
        I() && (U.value = ie(K, "More activity could not be loaded."));
      } finally {
        C.value = !1;
      }
    }
    const w = f(), P = f(!1), V = f(0);
    X([d, $, c, h], () => {
      H();
    }), Je(() => H(x.value)), Ae("mail.activity", () => {
      H(x.value);
    });
    const m = q(() => {
      const I = w.value ?? g.value.length;
      return P.value ? `${I.toLocaleString()}+ messages` : he(I, "message");
    }), j = q(() => P.value && !!h.value), le = q(() => V.value ? `${he(V.value, "message")} failed today.` : "");
    function oe(I) {
      return I ? k.value?.edit_library ? o.title("message", I) : I : "—";
    }
    function te(I) {
      u({ name: "activity", message: I.message_id });
    }
    function E() {
      u({ name: "activity", template: $.value || void 0 });
    }
    return (I, K) => (l(), i(Y, null, [
      s(sa, {
        title: "Activity",
        description: "Every email sent from this workspace in the last 30 days."
      }),
      v.value ? (l(), i("p", qr, [
        s(a(M), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        K[8] || (K[8] = Q("Ask an administrator to grant you access to mail delivery. ", -1))
      ])) : (l(), i(Y, { key: 1 }, [
        le.value ? (l(), i("p", Br, [
          s(a(M), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          t("span", Hr, [
            t("strong", null, b(le.value), 1),
            Q(" " + b(d.value === "failed" ? "" : "Open one to see why, then send it again."), 1)
          ]),
          d.value !== "failed" ? (l(), O(a(D), {
            key: 0,
            label: "Show failed",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: K[0] || (K[0] = (z) => d.value = "failed")
          })) : _("", !0)
        ])) : _("", !0),
        t("div", Fr, [
          s(a(Ve), {
            modelValue: d.value,
            "onUpdate:modelValue": K[1] || (K[1] = (z) => d.value = z),
            options: y,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Status"
          }, null, 8, ["modelValue"]),
          a(k)?.edit_library ? (l(), O(Ye, {
            key: 0,
            modelValue: $.value,
            "onUpdate:modelValue": K[2] || (K[2] = (z) => $.value = z),
            kind: "message",
            label: "Message",
            class: "mail-filter",
            placeholder: "All messages",
            "show-clear": ""
          }, null, 8, ["modelValue"])) : _("", !0),
          s(a(wa), {
            modelValue: c.value,
            "onUpdate:modelValue": K[3] || (K[3] = (z) => c.value = z),
            options: S,
            "option-label": "label",
            "option-value": "value",
            "append-to": "self",
            "aria-label": "Period",
            class: "mail-filter"
          }, null, 8, ["modelValue"]),
          s(a(ka), { class: "mail-search" }, {
            default: N(() => [
              s(a($a), null, {
                default: N(() => [
                  s(a(M), {
                    icon: "tabler:search",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: p.value,
                "onUpdate:modelValue": K[4] || (K[4] = (z) => p.value = z),
                fluid: "",
                type: "search",
                maxlength: "256",
                "aria-label": "Search subject or recipient",
                placeholder: "Search subject or recipient…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          x.value ? (l(), i("span", Jr, b(m.value), 1)) : _("", !0)
        ]),
        j.value ? (l(), i("p", Wr, " Search looks through the newest 10,000 messages that match the other filters. Narrow the period or the message to search further back. ")) : _("", !0),
        R.value ? (l(), i("div", Kr, [
          t("span", null, b(R.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: K[5] || (K[5] = (z) => H())
          })
        ])) : _("", !0),
        B.value ? (l(), i("div", Yr, [
          t("span", null, b(B.value) + " The list shows what was loaded before.", 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: K[6] || (K[6] = (z) => H(!0))
          })
        ])) : L.value && !x.value ? (l(), i("p", Gr, [
          s(a(M), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          K[9] || (K[9] = Q("Loading activity…", -1))
        ])) : x.value ? (l(), i(Y, { key: 5 }, [
          g.value.length ? (l(), O(a(ga), {
            key: 1,
            value: g.value,
            "data-key": "message_id",
            class: "mail-table",
            "row-hover": "",
            pt: { table: { "aria-label": "Sent messages" } },
            onRowClick: K[7] || (K[7] = (z) => te(z.data))
          }, {
            default: N(() => [
              s(a(me), {
                header: "Status",
                "header-class": "mail-col-status",
                "body-class": "mail-col-status"
              }, {
                body: N(({ data: z }) => [
                  s(a(Le), {
                    severity: a(Qa)[z.status],
                    value: a(Za)[z.status],
                    class: "kx-tag-sm"
                  }, null, 8, ["severity", "value"])
                ]),
                _: 1
              }),
              s(a(me), { header: "Message" }, {
                body: N(({ data: z }) => [
                  s(a(D), {
                    link: "",
                    class: "mail-name",
                    label: z.subject,
                    onClick: Ce((F) => te(z), ["stop"])
                  }, null, 8, ["label", "onClick"]),
                  t("span", Qr, b(a(Il)(z.to)), 1)
                ]),
                _: 1
              }),
              s(a(me), { header: "Template" }, {
                body: N(({ data: z }) => [
                  oe(z.template) === void 0 ? (l(), O(a(ze), {
                    key: 0,
                    width: "8rem",
                    height: "1rem"
                  })) : (l(), i(Y, { key: 1 }, [
                    Q(b(oe(z.template)), 1)
                  ], 64))
                ]),
                _: 1
              }),
              s(a(me), { header: "Sent by" }, {
                body: N(({ data: z }) => [
                  t("span", null, b(a(Te)(z.sender_label, z.sender)), 1),
                  z.origin ? (l(), i("span", Xr, b(a(na)(z.origin)), 1)) : _("", !0)
                ]),
                _: 1
              }),
              s(a(me), {
                header: "When",
                "header-class": "mail-col-when",
                "body-class": "mail-col-when"
              }, {
                body: N(({ data: z }) => [
                  t("span", eu, b(a(jl)(z.created_at)), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["value"])) : (l(), i("p", Zr, b(h.value ? "Nothing matches. Try another subject or recipient." : "No email was sent in this period."), 1)),
          T.value ? (l(), i("div", au, [
            U.value ? (l(), i("span", lu, b(U.value), 1)) : _("", !0),
            s(a(D), {
              label: U.value ? "Retry" : "Show more",
              severity: "secondary",
              outlined: "",
              loading: C.value,
              disabled: L.value,
              onClick: A
            }, null, 8, ["label", "loading", "disabled"])
          ])) : _("", !0)
        ], 64)) : _("", !0)
      ], 64)),
      s(Dr, {
        "message-id": e.message,
        onClose: E
      }, null, 8, ["message-id"])
    ], 64));
  }
}), su = { class: "kx-shell kx-settings-shell mail-admin" }, iu = { class: "kx-main" }, nu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, ou = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, ru = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, uu = /* @__PURE__ */ ne({
  __name: "MailAdmin",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(e, { emit: r }) {
    const o = e, u = r, k = ke(Ma(o.route ?? "")), d = q(() => k.value), $ = f(!1);
    X($, (E) => u("dirty-change", E), { flush: "sync" });
    let c = !1;
    async function p() {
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
    function h(E, I) {
      return E.name === "resource" && I.name === "resource" && E.kind === I.kind && E.resource === I.resource;
    }
    async function n(E) {
      const I = je(E);
      !h(d.value, E) && !await p() || (h(d.value, E) || ($.value = !1), k.value = E, o.route !== void 0 && I !== o.route && u("navigate", I));
    }
    X(() => o.route, async (E, I) => {
      if (E === void 0) return;
      const K = Ma(E);
      if (je(K) !== je(k.value)) {
        if (!h(k.value, K) && $.value) {
          if (!await p()) {
            I !== void 0 && o.route === E && u("navigate", je(k.value));
            return;
          }
          $.value = !1;
        }
        o.route === E && (k.value = K);
      }
    });
    const y = et(), { lookupError: S } = y, g = f(), T = f(), L = f(""), x = _e();
    async function C() {
      const E = x();
      L.value = "";
      try {
        const I = await El.capabilities();
        if (!E()) return;
        if (g.value = I, !I.administer_delivery) {
          T.value = void 0;
          return;
        }
        const K = await Nl.status();
        E() && (T.value = K);
      } catch (I) {
        E() && (L.value = ie(I, "Mail access and delivery settings could not be loaded."));
      }
    }
    Je(async () => {
      y.refresh(), await C();
    });
    const v = f(!1), R = f(!1), U = f({});
    function B(E) {
      U.value = E, v.value = !0;
    }
    Vl(el, {
      library: y,
      capabilities: g,
      delivery: T,
      go: (E) => {
        n(E);
      },
      create: B,
      upload: () => {
        R.value = !0;
      },
      setDirty: (E) => {
        $.value = E;
      },
      setTitle: (E) => {
        m.value = E;
      }
    });
    const ee = {
      content: (E) => E === "message" ? "Message" : E === "base" ? "Layout" : "Content",
      variables: (E) => E === "message" ? "Variables" : "Inputs",
      "used-by": () => "Used by",
      history: () => "History"
    }, ae = {
      content: (E) => ye[E],
      variables: () => "tabler:variable",
      "used-by": () => "tabler:link",
      history: () => "tabler:history"
    }, H = q(() => g.value?.edit_library === !0), A = q(() => H.value || al(g.value)), w = q(() => g.value?.administer_delivery === !0);
    X([d, H, A, w], ([E, I, K, z]) => {
      I || z && E.name === "activity" || (K && (E.name !== "library" || E.section !== "all") ? n({ name: "library", section: "all" }) : !K && z && n({ name: "activity" }));
    });
    const P = q(() => [
      ...H.value ? [{ heading: "Library", items: [
        { value: "messages", label: "Messages", icon: ye.message },
        { value: "bases", label: "Base templates", icon: ye.base },
        { value: "parts", label: "Parts", icon: ye.part },
        { value: "assets", label: "Images", icon: ye.asset }
      ] }] : [],
      ...w.value ? [{ heading: "Delivery", items: [{ value: "activity", label: "Activity", icon: "tabler:activity" }] }] : []
    ]), V = { value: "all", label: "All resources", icon: "tabler:table" }, m = f("");
    X(() => je(d.value), () => {
      m.value = "";
    });
    const j = q(() => {
      const E = d.value;
      if (!(!H.value || E.name !== "resource"))
        return {
          leading: { value: "all", label: "All " + ia[E.kind].toLowerCase(), icon: "tabler:table" },
          groups: [{ heading: m.value || " ", items: sl(E.kind).map((I) => ({
            value: I,
            label: ee[I](E.kind),
            icon: ae[I](E.kind)
          })) }]
        };
    }), le = q(() => {
      const E = d.value;
      return E.name === "resource" ? E.section : E.name === "activity" ? "activity" : E.section;
    });
    function oe(E) {
      const I = d.value;
      if (I.name === "resource") {
        n(E === "all" ? { name: "library", section: ba(I.kind) } : { ...I, section: E });
        return;
      }
      n(E === "activity" ? { name: "activity" } : { name: "library", section: E });
    }
    const te = f();
    return X(() => je(d.value), () => {
      te.value?.scrollTo({ top: 0 });
    }), (E, I) => (l(), i("main", su, [
      s(Xl, {
        label: "Mail sections",
        title: "Mail",
        value: le.value,
        groups: j.value ? j.value.groups : P.value,
        "leading-item": j.value?.leading ?? (A.value ? V : void 0),
        "onUpdate:value": oe
      }, null, 8, ["value", "groups", "leading-item"]),
      t("div", iu, [
        t("div", {
          ref_key: "main",
          ref: te,
          class: ce(["kx-main-scroll mail-main", { "mail-main-wide": d.value.name === "resource" && d.value.section === "content" }])
        }, [
          L.value ? (l(), i("p", nu, b(L.value), 1)) : _("", !0),
          a(S) ? (l(), i("p", ou, b(a(S)), 1)) : _("", !0),
          d.value.name === "activity" ? (l(), i(Y, { key: 2 }, [
            w.value ? (l(), O(tu, {
              key: 0,
              message: d.value.message,
              template: d.value.template
            }, null, 8, ["message", "template"])) : g.value ? (l(), i("p", ru, "Ask an administrator to grant you access to mail delivery.")) : _("", !0)
          ], 64)) : A.value && !H.value ? (l(), O(Pa, {
            key: 3,
            section: "all"
          })) : A.value ? (l(), i(Y, { key: 4 }, [
            d.value.name === "resource" ? (l(), O(qn, {
              key: d.value.kind + "/" + d.value.resource,
              kind: d.value.kind,
              name: d.value.resource,
              section: d.value.section
            }, null, 8, ["kind", "name", "section"])) : d.value.section === "assets" ? (l(), O(er, {
              key: 1,
              asset: d.value.asset
            }, null, 8, ["asset"])) : (l(), O(Pa, {
              key: 2,
              section: d.value.section
            }, null, 8, ["section"]))
          ], 64)) : _("", !0)
        ], 2)
      ]),
      H.value ? (l(), i(Y, { key: 0 }, [
        s(pr, {
          visible: v.value,
          intent: U.value,
          onClose: I[0] || (I[0] = (K) => v.value = !1)
        }, null, 8, ["visible", "intent"]),
        s(rl, {
          visible: R.value,
          onClose: I[1] || (I[1] = (K) => R.value = !1)
        }, null, 8, ["visible"])
      ], 64)) : _("", !0)
    ]));
  }
}), du = /* @__PURE__ */ ne({
  __name: "MailAdminRoot",
  setup(e) {
    const r = pl(), o = hl();
    return (u, k) => (l(), O(uu, {
      route: a(r).route,
      onNavigate: k[0] || (k[0] = (d) => a(o)("navigate", { route: d })),
      onDirtyChange: k[1] || (k[1] = (d) => a(o)("dirty-change", { dirty: d }))
    }, null, 8, ["route"]));
  }
}), ju = { rootComponent: du, plugins: [gl] };
export {
  ju as config
};
