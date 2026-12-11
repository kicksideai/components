import { u as We, a as wl, b as _l, P as xl } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ne, useId as be, openBlock as l, createElementBlock as i, unref as a, normalizeClass as ce, createElementVNode as t, createTextVNode as Z, toDisplayString as p, createCommentVNode as V, renderSlot as Be, computed as B, createBlock as O, resolveDynamicComponent as Cl, normalizeProps as Vl, guardReactiveProps as Sl, createSlots as ka, withCtx as N, Fragment as K, renderList as me, inject as Tl, reactive as Wa, ref as y, createVNode as s, watch as X, nextTick as He, shallowRef as ke, withModifiers as Se, onBeforeUnmount as sa, useModel as Ka, mergeModels as va, defineAsyncComponent as ma, withDirectives as jl, vShow as Rl, provide as Ul } from "vue";
import { loadByTagName as Ll, host as Me, api as Il, on as Al } from "@wippy-fe/proxy";
import { Icon as P } from "@iconify/vue";
import { u as Le, l as ie, d as se, s as aa, p as El, a as _e, k as ge, b as ia, A as Nl, e as $e, c as he, w as Ya, f as Te, _ as na, g as $a, h as ye, i as Ga, j as Ke, m as Za, n as wa, o as Ye, q as Qa, r as oa, t as Ml, v as ra, x as fa, y as Xa, z as el, B as al, C as Pl, D as ll, E as tl, F as ta, G as zl, H as Ol, I as Dl, J as ql } from "./navigation-Cwa099jf.js";
import ze from "primevue/skeleton";
import D from "primevue/button";
import fe from "primevue/column";
import _a from "primevue/datatable";
import xa from "primevue/iconfield";
import Ca from "primevue/inputicon";
import ve from "primevue/inputtext";
import Ce from "primevue/selectbutton";
import Ve from "primevue/dialog";
import Fe from "primevue/select";
import Bl from "primevue/progressbar";
import Ue from "primevue/tag";
import Hl from "primevue/menu";
import Fl from "primevue/checkbox";
import Jl from "primevue/inputnumber";
import ba from "primevue/textarea";
import sl from "primevue/drawer";
import Wl from "primevue/fileupload";
const Kl = ["aria-labelledby"], Yl = { class: "kx-railhead" }, Gl = ["id"], Zl = { key: 0 }, Ql = { class: "kx-railhead-acts" }, Xl = { class: "kx-rail-body" }, et = /* @__PURE__ */ ne({
  __name: "ListRail",
  props: {
    title: {},
    count: {},
    settings: { type: Boolean }
  },
  setup(e) {
    const u = be();
    return (n, o) => (l(), i("aside", {
      class: ce(["kx-rail", { "kx-settings-list-rail": e.settings }]),
      "aria-labelledby": a(u)
    }, [
      t("div", Yl, [
        t("span", {
          id: a(u),
          class: "kx-railhead-title"
        }, [
          Z(p(e.title), 1),
          e.count !== void 0 ? (l(), i("b", Zl, p(e.count), 1)) : V("", !0)
        ], 8, Gl),
        t("div", Ql, [
          Be(n.$slots, "actions")
        ])
      ]),
      Be(n.$slots, "toolbar"),
      t("div", Xl, [
        Be(n.$slots, "default")
      ])
    ], 10, Kl));
  }
}), at = ["aria-label"], lt = {
  key: 0,
  class: "kx-settings-rail-group"
}, tt = ["aria-current", "onClick"], st = { class: "kx-settings-rail-label" }, it = /* @__PURE__ */ ne({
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
    function o(f) {
      const d = [...f.currentTarget.querySelectorAll(".kx-settings-rail-item")], C = d.indexOf(f.target);
      if (C < 0) return;
      let v;
      switch (f.key) {
        case "ArrowDown":
        case "ArrowRight":
          v = (C + 1) % d.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          v = (C + d.length - 1) % d.length;
          break;
        case "Home":
          v = 0;
          break;
        case "End":
          v = d.length - 1;
          break;
        default:
          return;
      }
      f.preventDefault(), d[v]?.focus();
    }
    return (f, d) => (l(), O(Cl(e.title ? et : "div"), Vl(Sl(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), ka({
      default: N(() => [
        t("nav", {
          class: ce(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: o
        }, [
          (l(!0), i(K, null, me(n.value, (C, v) => (l(), i("div", {
            key: C.items[0]?.value ?? v,
            class: ce(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && v === 0 }])
          }, [
            C.heading ? (l(), i("div", lt, p(C.heading), 1)) : V("", !0),
            (l(!0), i(K, null, me(C.items, (k) => (l(), i("button", {
              key: k.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": k.value === e.value ? "true" : void 0,
              onClick: (x) => f.$emit("update:value", k.value)
            }, [
              k.icon ? (l(), O(a(P), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: k.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : V("", !0),
              t("span", st, p(k.label), 1)
            ], 8, tt))), 128))
          ], 2))), 128))
        ], 42, at)
      ]),
      _: 2
    }, [
      e.title && f.$slots.actions ? {
        name: "actions",
        fn: N(() => [
          Be(f.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), il = Symbol("mail-admin");
function pe() {
  const e = Tl(il);
  if (!e) throw new Error("Mail administration context is missing");
  return e;
}
const za = 1, ya = 2, nt = { view: za, edit: za | ya }, ot = { view: "Can view", edit: "Can edit" }, Oa = ["view", "edit"].map((e) => ({ value: e, label: ot[e] })), rt = { user: "Person", group: "Role" }, ut = { user: "Unknown person", group: "Unknown role" };
function dt(e) {
  return (e & ya) === ya ? "edit" : "view";
}
function Da(e, u) {
  return { subject: { subject_id: e.subject_id, subject_type: e.subject_type }, access_mask: nt[u] };
}
function ct(e) {
  return { subject: { subject_id: e.subject_id, subject_type: e.subject_type } };
}
function nl(e) {
  return e?.share_library === !0;
}
function vt(e, u) {
  const n = new Map(u.map((o) => [o.type + ":" + o.id, o]));
  return e.map((o) => {
    const f = n.get(o.subject_type + ":" + o.subject_id), d = !!f?.label.trim(), C = f && d ? f.label : ut[o.subject_type];
    return {
      subject_id: o.subject_id,
      subject_type: o.subject_type,
      level: dt(o.access_mask),
      label: C,
      known: d,
      detail: f?.sublabel || rt[o.subject_type],
      title: d ? C : `${C} ${o.subject_id}`
    };
  }).sort((o, f) => +(f.level === "edit") - +(o.level === "edit") || Number(f.known) - Number(o.known) || o.label.localeCompare(f.label) || o.subject_id.localeCompare(f.subject_id));
}
function mt(e) {
  if (!e || typeof e != "object") return;
  const u = e, n = typeof u.principal_id == "string" ? u.principal_id : u.id, o = u.type;
  if (!(typeof n != "string" || !n || o !== "user" && o !== "group"))
    return { id: n, type: o, label: typeof u.label == "string" ? u.label : "" };
}
function ol(e) {
  const { kind: u, name: n, title: o, description: f, state: d, revision: C, origin: v, origin_label: k, base: x, author: r, author_label: w, updated_at: T, used_by: _ } = e, S = _ && {
    messages: _.messages?.length,
    recent_sources: _.recent_senders?.length
  };
  return { kind: u, name: n, title: o, description: f, state: d, revision: C, origin: v, origin_label: k, base: x, author: r, author_label: w, updated_at: T, used_by: S };
}
const Pe = 100, pa = 50;
function ft() {
  const e = Wa(/* @__PURE__ */ new Map()), u = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), f = y(""), d = y(0);
  let C = !1;
  const v = (c, j) => `${c}/${j}`;
  function k(c) {
    for (const j of c) e.set(v(j.kind, j.name), j);
  }
  async function x(c, j) {
    const M = d.value;
    for (let J = 0; J < j.length; J += Pe) {
      const ee = j.slice(J, J + Pe);
      try {
        const ae = await ie.page({ kind: c, names: ee, limit: Pe });
        if (M !== d.value) return;
        const q = new Map(ae.items.map((U) => [U.name, U]));
        for (const U of ee) {
          const b = v(c, U);
          e.has(b) || e.set(b, q.get(U) ?? null);
        }
      } catch (ae) {
        if (M !== d.value) return;
        for (const q of ee) o.set(v(c, q), M);
        f.value = se(ae, "Library references could not be loaded.");
      } finally {
        if (M === d.value) for (const ae of ee) n.delete(v(c, ae));
      }
    }
  }
  function r() {
    C = !1;
    const c = [...u.entries()];
    u.clear();
    for (const [j, M] of c) x(j, [...M]);
  }
  function w(c, j) {
    const M = v(c, j);
    if (o.get(M) === d.value || e.has(M) || n.has(M)) return;
    n.add(M);
    const J = u.get(c) ?? /* @__PURE__ */ new Set();
    J.add(j), u.set(c, J), C || (C = !0, queueMicrotask(r));
  }
  function T(c, j) {
    const M = e.get(v(c, j));
    return M === void 0 && w(c, j), M ?? void 0;
  }
  function _(c, j) {
    const M = e.get(v(c, j));
    if (M === void 0) {
      w(c, j);
      return;
    }
    return M !== null;
  }
  function S(c, j) {
    const M = e.get(v(c, j));
    if (M === void 0) {
      w(c, j);
      return;
    }
    return M?.title ?? j;
  }
  async function R(c, j, M) {
    const J = d.value, ee = await ie.page({ kind: c, q: j || void 0, names: M, limit: pa });
    return J === d.value && k(ee.items), ee;
  }
  function $(c, j, M) {
    e.set(v(c, j), M ?? null);
  }
  function g() {
    d.value++, u.clear(), n.clear(), o.clear(), e.clear(), f.value = "";
  }
  return Le("mail.library", g), { find: T, exists: _, title: S, search: R, remember: k, patch: $, refresh: g, lookupError: f };
}
const bt = { class: "kx-empty" }, yt = { class: "kx-empty-ico" }, pt = { class: "kx-empty-title" }, ht = {
  key: 0,
  class: "kx-empty-sub"
}, ua = /* @__PURE__ */ ne({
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
    return (u, n) => (l(), i("div", bt, [
      t("div", yt, [
        s(a(P), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      t("div", pt, p(e.title), 1),
      e.hint || u.$slots.hint ? (l(), i("p", ht, [
        Be(u.$slots, "hint", {}, () => [
          Z(p(e.hint), 1)
        ])
      ])) : V("", !0),
      e.cta ? (l(), O(a(D), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (o) => u.$emit("cta"))
      }, ka({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: N(({ class: o }) => [
            s(a(P), {
              icon: e.ctaIcon,
              class: ce(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : V("", !0)
    ]));
  }
}), Va = {
  message: "messages",
  base: "bases",
  part: "parts"
}, rl = Object.fromEntries(Object.entries(Va).map(([e, u]) => [u, e])), gt = ["content", "variables", "used-by", "history"];
function ha(e) {
  return Va[e];
}
function kt(e) {
  return rl[e];
}
function ul(e) {
  return e === "base" ? ["content", "used-by", "history"] : e === "part" ? ["content", "variables", "history"] : gt;
}
function Ae(e) {
  return e.name === "activity" ? e.message ? `activity/${encodeURIComponent(e.message)}` : e.template ? `activity/template/${encodeURIComponent(e.template)}` : "activity" : e.name === "library" ? e.section === "assets" && e.asset ? `assets/${encodeURIComponent(e.asset)}` : e.section === "all" ? "" : e.section : `${Va[e.kind]}/${encodeURIComponent(e.resource)}/${e.section}`;
}
function qa(e) {
  const u = (e ?? "").replace(/^\/+|\/+$/g, "").split("/").filter(Boolean), [n, o, f] = u;
  if (!n) return { name: "library", section: "all" };
  try {
    if (n === "activity")
      return o === "template" && f ? { name: "activity", template: decodeURIComponent(f) } : o ? { name: "activity", message: decodeURIComponent(o) } : { name: "activity" };
    if (n === "assets") return o ? { name: "library", section: "assets", asset: decodeURIComponent(o) } : { name: "library", section: "assets" };
    const d = rl[n];
    if (!d) return { name: "library", section: "all" };
    if (!o) return { name: "library", section: n };
    const v = ul(d).find((k) => k === f) ?? "content";
    return { name: "resource", kind: d, resource: decodeURIComponent(o), section: v };
  } catch {
    return { name: "library", section: "all" };
  }
}
function $t() {
  let e = document.activeElement;
  for (; e?.shadowRoot?.activeElement; ) e = e.shadowRoot.activeElement;
  return e instanceof HTMLElement ? e : null;
}
function we(e) {
  let u = null;
  X(e, (n) => {
    if (n) {
      u = $t();
      return;
    }
    const o = u;
    u = null, He(() => {
      o?.isConnected && o.focus();
    });
  });
}
const wt = { class: "kx-modal-head-icon" }, _t = { class: "mail-share" }, xt = { class: "mail-share-add" }, Ct = { class: "mail-share-pick" }, Vt = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, St = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, Tt = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, jt = {
  class: "mail-group",
  "aria-labelledby": "mail-share-list-head"
}, Rt = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, Ut = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Lt = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, It = {
  key: 2,
  class: "mail-list",
  "aria-label": "People and roles with access"
}, At = { class: "mail-list-main" }, Et = { class: "mail-share-name" }, Nt = {
  key: 0,
  class: "mail-sub"
}, Mt = {
  key: 1,
  class: "mail-sub"
}, Pt = { class: "mail-mono" }, Ba = "wc-principal-picker", zt = /* @__PURE__ */ ne({
  __name: "LibrarySharing",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "changed"],
  setup(e, { emit: u }) {
    const n = e, o = u;
    we(() => n.visible);
    const f = y(!!customElements.get(Ba)), d = y("");
    async function C() {
      if (!f.value) {
        d.value = "";
        try {
          await Ll(Ba, { timeoutMs: 8e3 }), f.value = !0;
        } catch (b) {
          d.value = b instanceof Error ? b.message : String(b);
        }
      }
    }
    const v = ke([]), k = y(!1), x = y(!1), r = y(""), w = y(""), T = y(""), _ = _e();
    async function S() {
      const b = _();
      k.value = !0, r.value = "";
      try {
        const { access: I } = await aa.list();
        let h = [], m = "";
        if (I.length)
          try {
            h = await El.resolve(I.map((L) => ({ type: L.subject_type, id: L.subject_id })));
          } catch (L) {
            m = se(L, "The names of the people and roles could not be loaded.");
          }
        if (!b()) return;
        v.value = vt(I, h), w.value = m, x.value = !0;
      } catch (I) {
        b() && (r.value = se(I, "Who has access to the mail library could not be loaded."));
      } finally {
        b() && (k.value = !1);
      }
    }
    const R = y(), $ = y("view"), g = y(0), c = y(""), j = (b) => b.subject_type + ":" + b.subject_id;
    X(() => n.visible, (b) => {
      b && (R.value = void 0, $.value = "view", T.value = w.value = "", g.value++, C(), S());
    }, { immediate: !0 });
    function M(b) {
      R.value = mt(b.detail);
    }
    async function J(b, I, h) {
      c.value = h, T.value = "";
      try {
        return await b(), o("changed"), await S(), !0;
      } catch (m) {
        return T.value = se(m, I), !1;
      } finally {
        c.value = "";
      }
    }
    async function ee() {
      const b = R.value;
      !b || c.value || !await J(
        () => aa.share(Da({ subject_id: b.id, subject_type: b.type }, $.value)),
        "The mail library could not be shared.",
        "new"
      ) || (R.value = void 0, $.value = "view", g.value++);
    }
    function ae(b, I) {
      I === b.level || c.value || J(() => aa.share(Da(b, I)), "The access could not be changed.", j(b));
    }
    async function q(b) {
      c.value || await Me.confirm({
        header: "Remove access",
        message: `Remove ${b.title}’s access to the mail library?`,
        acceptLabel: "Remove access",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger",
        defaultFocus: "reject"
      }) && n.visible && await J(() => aa.revoke(ct(b)), "The access could not be removed.", j(b));
    }
    const U = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (b, I) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !c.value,
      "close-on-escape": !c.value,
      class: "mail-dialog mail-share-dialog",
      pt: U,
      "aria-label": "Share mail library",
      "onUpdate:visible": I[3] || (I[3] = (h) => {
        h || o("close");
      })
    }, {
      header: N(() => [
        t("span", wt, [
          s(a(P), {
            icon: "tabler:user-share",
            "aria-hidden": "true"
          })
        ]),
        I[4] || (I[4] = t("span", { class: "kx-modal-head-text" }, [
          t("span", { class: "kx-modal-head-title" }, "Share mail library"),
          t("span", { class: "kx-modal-head-sub" }, "Choose who can view and edit the mail templates.")
        ], -1))
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Done",
          disabled: !!c.value,
          onClick: I[2] || (I[2] = (h) => o("close"))
        }, null, 8, ["disabled"])
      ]),
      default: N(() => [
        t("div", _t, [
          t("div", xt, [
            t("div", Ct, [
              f.value ? (l(), i("wc-principal-picker", {
                key: g.value,
                kinds: "user,group",
                placeholder: "Choose a person or role…",
                onConfigChanged: Se(M, ["stop"])
              }, null, 32)) : d.value ? (l(), i("p", Vt, "The person and role picker could not be loaded. " + p(d.value), 1)) : (l(), i("p", St, [
                s(a(P), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                I[5] || (I[5] = Z("Loading…", -1))
              ]))
            ]),
            s(a(Fe), {
              modelValue: $.value,
              "onUpdate:modelValue": I[0] || (I[0] = (h) => $.value = h),
              options: a(Oa),
              "option-label": "label",
              "option-value": "value",
              "append-to": "self",
              "aria-label": "Access for the new share",
              class: "mail-share-level",
              disabled: !!c.value
            }, null, 8, ["modelValue", "options", "disabled"]),
            s(a(D), {
              label: "Share",
              loading: c.value === "new",
              disabled: !R.value || !!c.value,
              onClick: ee
            }, {
              icon: N(() => [
                s(a(P), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["loading", "disabled"])
          ]),
          I[8] || (I[8] = t("p", { class: "mail-field-hint" }, "To edit, people also need the Edit mail library permission in Security.", -1)),
          T.value ? (l(), i("p", Tt, p(T.value), 1)) : V("", !0),
          t("section", jt, [
            I[7] || (I[7] = t("h3", {
              id: "mail-share-list-head",
              class: "mail-label"
            }, "People and roles with access", -1)),
            r.value ? (l(), i("div", Rt, [
              t("span", null, p(r.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: I[1] || (I[1] = (h) => S())
              })
            ])) : k.value && !x.value ? (l(), i("p", Ut, [
              s(a(P), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              I[6] || (I[6] = Z("Loading who has access…", -1))
            ])) : x.value ? (l(), i(K, { key: 2 }, [
              w.value ? (l(), i("p", Lt, p(w.value), 1)) : V("", !0),
              v.value.length ? (l(), i("ul", It, [
                (l(!0), i(K, null, me(v.value, (h) => (l(), i("li", {
                  key: j(h),
                  class: "mail-list-row"
                }, [
                  s(a(P), {
                    icon: h.subject_type === "group" ? "tabler:users-group" : "tabler:user",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  t("span", At, [
                    t("span", Et, p(h.label), 1),
                    h.known ? (l(), i("span", Nt, p(h.detail), 1)) : (l(), i("span", Mt, [
                      Z(p(h.detail) + " ID ", 1),
                      t("span", Pt, p(h.subject_id), 1)
                    ]))
                  ]),
                  s(a(Fe), {
                    "model-value": h.level,
                    options: a(Oa),
                    "option-label": "label",
                    "option-value": "value",
                    "append-to": "self",
                    "aria-label": "Access for " + h.title,
                    class: "mail-share-level",
                    disabled: !!c.value,
                    loading: c.value === j(h),
                    "onUpdate:modelValue": (m) => ae(h, m)
                  }, null, 8, ["model-value", "options", "aria-label", "disabled", "loading", "onUpdate:modelValue"]),
                  s(a(D), {
                    text: "",
                    severity: "secondary",
                    size: "small",
                    "aria-label": "Remove " + h.title,
                    title: "Remove access",
                    disabled: !!c.value,
                    onClick: (m) => q(h)
                  }, {
                    icon: N(() => [
                      s(a(P), {
                        icon: "tabler:x",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["aria-label", "disabled", "onClick"])
                ]))), 128))
              ])) : (l(), O(ua, {
                key: 1,
                icon: "tabler:lock",
                title: "Not shared with anyone yet",
                hint: "Choose a person or role above to let them view or edit the mail templates."
              }))
            ], 64)) : V("", !0)
          ])
        ])
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), Ot = "default-src 'none'; img-src data:; style-src 'unsafe-inline'", Dt = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${Ot}"><base target="_blank">`;
function Sa(e, u) {
  let n = e;
  for (const [o, f] of Object.entries(u ?? {}))
    n = n.split("cid:" + o).join(f);
  return Dt + n;
}
const qt = {
  class: "mail-problem",
  role: "alert"
}, Bt = { class: "mail-problem-lead" }, Ht = {
  key: 0,
  class: "mail-problem-detail"
}, Ft = {
  key: 1,
  class: "mail-problem-involved"
}, Jt = {
  key: 0,
  class: "mail-problem-self"
}, ga = /* @__PURE__ */ ne({
  __name: "ProblemNote",
  props: {
    problem: {},
    draft: {}
  },
  setup(e) {
    const u = e, { library: n, go: o } = pe(), f = { html: "HTML", text: "plain text", subject: "subject", variables: "variables", samples: "sample values" }, d = (r) => n.title(r.kind, r.name), C = (r) => !!r && !!u.draft && r.kind === u.draft.kind && r.name === u.draft.name, v = B(() => {
      const { resource: r, face: w, previewOf: T } = u.problem, _ = w ? f[w] : "";
      if (r && u.draft && u.draft.kind !== "message" && r.kind === "message" && r.name === T)
        return `${d(r) ?? "The message"} does not render with your changes.`;
      if (u.problem.tooLarge) {
        const S = !r || C(r) ? u.draft ? `this ${ge[u.draft.kind].toLowerCase()}` : "it" : d(r) ?? "a resource it uses";
        return `The ${_ || "content"} of ${S} is larger than Mail can send. Keep each rendered face under ${ia(u.problem.tooLarge)}.`;
      }
      if (!r || C(r)) {
        const S = u.draft ? `this ${ge[u.draft.kind].toLowerCase()}` : "it";
        return _ ? `The ${_} of ${S} does not render.` : `${S[0].toUpperCase()}${S.slice(1)} does not render.`;
      }
      return `${d(r) ?? "A resource it uses"} does not render${_ ? ` (${_})` : ""}.`;
    }), k = B(() => u.problem.candidates ?? []);
    function x(r) {
      r.kind === "asset" ? o({ name: "library", section: "assets", asset: r.name }) : o({ name: "resource", kind: r.kind, resource: r.name, section: "content" });
    }
    return (r, w) => (l(), i("div", qt, [
      t("p", Bt, [
        s(a(P), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, p(v.value), 1)
      ]),
      e.problem.tooLarge ? V("", !0) : (l(), i("code", Ht, p(e.problem.engine ?? e.problem.message), 1)),
      k.value.length ? (l(), i("p", Ft, [
        w[0] || (w[0] = t("span", { class: "mail-muted" }, "The render used these; one of them holds the problem:", -1)),
        (l(!0), i(K, null, me(k.value, (T) => (l(), i(K, {
          key: T.kind + T.name
        }, [
          C(T) ? (l(), i("span", Jt, "This " + p(a(ge)[T.kind].toLowerCase()), 1)) : d(T) === void 0 ? (l(), O(a(ze), {
            key: 1,
            width: "6rem",
            height: "1rem"
          })) : (l(), O(a(D), {
            key: 2,
            link: "",
            size: "small",
            label: d(T),
            class: "mail-inline-link",
            onClick: (_) => x(T)
          }, null, 8, ["label", "onClick"]))
        ], 64))), 128))
      ])) : V("", !0)
    ]));
  }
}), Ha = ["html", "text", "subject", "variables", "samples"];
function De(e) {
  return !!e && typeof e == "object" && typeof e.kind == "string" && typeof e.name == "string";
}
function Je(e) {
  if (!(e instanceof Nl)) return;
  const u = e.details ?? {}, n = $e(e);
  if (n === "mail_resource_in_use") {
    const x = Array.isArray(u.messages) ? u.messages.filter((w) => typeof w == "string") : [], r = u.dependent;
    return {
      message: e.message,
      dependents: x,
      references: Array.isArray(u.resources) ? u.resources.filter(De) : void 0,
      face: Ha.find((w) => w === r?.face),
      resource: De(r?.resource) ? r.resource : void 0
    };
  }
  const o = Ha.find((x) => x === u.face) ?? (n === "invalid_template_vars" ? "samples" : void 0);
  if (!o) return;
  const f = Array.isArray(u.dependent_messages) ? u.dependent_messages.filter((x) => typeof x == "string") : [], d = Array.isArray(u.errors) ? u.errors.flatMap((x) => {
    const r = x;
    return De(r.resource) && typeof r.message == "string" ? [{ name: r.resource.name, message: r.message }] : [];
  }) : [], C = Array.isArray(u.candidate_resources) ? u.candidate_resources.filter(De) : [], v = typeof u.engine_message == "string" ? u.engine_message : void 0, k = (n === "html_too_large" || n === "text_too_large") && typeof u.maximum == "number" ? u.maximum : void 0;
  return {
    message: e.message,
    engine: v,
    tooLarge: k,
    face: o,
    resource: De(u.resource) ? u.resource : void 0,
    dependents: f.length ? f : void 0,
    reasons: d.length ? d : void 0,
    candidates: C.length ? C : void 0
  };
}
const Wt = {
  html: "HTML",
  text: "Plain text",
  subject: "Subject",
  variables: "Variables",
  samples: "Sample values"
}, Kt = { class: "kx-modal-head-icon" }, Yt = {
  key: 0,
  class: "mail-gallery-progress",
  role: "status"
}, Gt = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Zt = {
  key: 2,
  class: "mail-muted"
}, Qt = ["data-name"], Xt = { class: "mail-gallery-title" }, es = { class: "mail-sub" }, as = {
  key: 0,
  class: "mail-gallery-warning",
  role: "status"
}, ls = { class: "mail-gallery-frame" }, ts = {
  key: 0,
  class: "mail-muted mail-gallery-wait"
}, ss = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, is = {
  key: 2,
  class: "mail-gallery-problem"
}, ns = {
  key: 1,
  role: "alert"
}, os = ["srcdoc", "title"], rs = {
  key: 3,
  class: "mail-more"
}, us = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ds = 3, cs = /* @__PURE__ */ ne({
  __name: "PreviewGallery",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close"],
  setup(e, { emit: u }) {
    const n = e, o = u, { go: f } = pe();
    we(() => n.visible);
    const d = y([]), C = y(), v = y(), k = y(!1), x = y("");
    let r = 0, w = [], T = 0, _;
    async function S(h, m) {
      h.state = "loading";
      try {
        const L = await ie.preview(h.name, []);
        if (m !== r) return;
        h.subject = L.subject, h.warning = L.warnings?.length ? L.warnings.map(Ya).join(" ") : void 0, h.document = L.html ? Sa(L.html, L.inline_assets) : "", h.state = "ready";
      } catch (L) {
        if (m !== r) return;
        h.problem = Je(L), h.failure = h.problem ? "" : se(L, "This message could not be rendered."), h.state = "failed";
      }
    }
    function R(h) {
      for (; h === r && T < ds && w.length; ) {
        const m = w.shift();
        m.state === "waiting" && (T++, S(m, h).finally(() => {
          T--, R(h);
        }));
      }
    }
    function $(h) {
      h.state !== "waiting" || w.includes(h) || (w.push(h), R(r));
    }
    const g = y();
    function c() {
      if (_?.disconnect(), typeof IntersectionObserver > "u" || !g.value) {
        for (const h of d.value) $(h);
        return;
      }
      _ = new IntersectionObserver((h) => {
        for (const m of h) {
          if (!m.isIntersecting) continue;
          const L = d.value.find((le) => le.name === m.target.dataset.name);
          L && $(L);
        }
      }, { root: g.value.closest(".p-dialog-content"), rootMargin: "200px" });
      for (const h of g.value.querySelectorAll("[data-name]")) _.observe(h);
    }
    async function j(h) {
      k.value = !0, x.value = "";
      try {
        const m = await ie.page({ kind: "message", cursor: C.value });
        if (h !== r) return;
        d.value = [...d.value, ...m.items.map((L) => Wa({ name: L.name, title: L.title, state: "waiting" }))], C.value = m.next_cursor, v.value = m.total, await He(), c();
      } catch (m) {
        h === r && (x.value = se(m, "The messages could not be listed."));
      } finally {
        h === r && (k.value = !1);
      }
    }
    function M() {
      r++, w = [], _?.disconnect(), _ = void 0;
    }
    function J() {
      M(), d.value = [], C.value = v.value = void 0, j(r);
    }
    function ee() {
      const h = ++r;
      w = [];
      for (const m of d.value) Object.assign(m, { state: "waiting", subject: void 0, document: void 0, warning: void 0, problem: void 0, failure: void 0 });
      He(() => {
        h === r && c();
      });
    }
    X(() => n.visible, (h) => {
      h ? J() : M();
    }), sa(M);
    const ae = B(() => d.value.filter((h) => h.state === "ready" || h.state === "failed").length), q = B(() => d.value.filter((h) => h.state === "failed").length), U = B(() => {
      if (!d.value.length) return "";
      const h = `${ae.value} of ${he(v.value ?? d.value.length, "message")} rendered`;
      return q.value ? `${h}, ${q.value} with a problem.` : h + ".";
    });
    function b(h) {
      o("close"), f({ name: "resource", kind: "message", resource: h, section: "content" });
    }
    const I = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (h, m) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-gallery",
      pt: I,
      "aria-label": "Preview all messages",
      "onUpdate:visible": m[1] || (m[1] = (L) => {
        L || o("close");
      })
    }, {
      header: N(() => [
        t("span", Kt, [
          s(a(P), {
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
            s(a(P), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: N(() => [
        d.value.length ? (l(), i("div", Yt, [
          t("span", null, p(U.value), 1),
          s(a(Bl), {
            class: "mail-gallery-bar",
            value: Math.round(ae.value / (v.value ?? d.value.length) * 100),
            "show-value": !1,
            "aria-hidden": "true"
          }, null, 8, ["value"])
        ])) : V("", !0),
        k.value && !d.value.length ? (l(), i("p", Gt, [
          s(a(P), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[3] || (m[3] = Z("Listing messages…", -1))
        ])) : !k.value && !x.value && !d.value.length ? (l(), i("p", Zt, "There are no messages yet.")) : V("", !0),
        t("ul", {
          ref_key: "list",
          ref: g,
          class: "mail-gallery"
        }, [
          (l(!0), i(K, null, me(d.value, (L) => (l(), i("li", {
            key: L.name,
            "data-name": L.name,
            class: ce(["mail-gallery-tile", { "mail-gallery-failed": L.state === "failed" }])
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-gallery-open",
              "aria-label": "Open " + L.title,
              onClick: (le) => b(L.name)
            }, {
              default: N(() => [
                t("span", Xt, p(L.title), 1),
                t("span", es, p(L.subject ?? ""), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"]),
            L.warning ? (l(), i("p", as, [
              s(a(P), {
                icon: "tabler:scissors",
                "aria-hidden": "true"
              }),
              Z(p(L.warning), 1)
            ])) : V("", !0),
            t("div", ls, [
              L.state === "waiting" ? (l(), i("p", ts, "Renders when shown.")) : L.state === "loading" ? (l(), i("p", ss, [
                s(a(P), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                m[4] || (m[4] = Z("Rendering…", -1))
              ])) : L.state === "failed" ? (l(), i("div", is, [
                L.problem ? (l(), O(ga, {
                  key: 0,
                  problem: L.problem,
                  draft: { kind: "message", name: L.name }
                }, null, 8, ["problem", "draft"])) : (l(), i("p", ns, p(L.failure), 1))
              ])) : (l(), i("iframe", {
                key: 3,
                sandbox: "",
                srcdoc: L.document,
                title: L.title + " preview",
                tabindex: "-1"
              }, null, 8, os))
            ])
          ], 10, Qt))), 128))
        ], 512),
        C.value || x.value ? (l(), i("div", rs, [
          x.value ? (l(), i("span", us, p(x.value), 1)) : V("", !0),
          s(a(D), {
            label: x.value ? "Retry" : "Show more messages",
            severity: "secondary",
            outlined: "",
            loading: k.value,
            onClick: m[0] || (m[0] = (L) => j(a(r)))
          }, null, 8, ["label", "loading"])
        ])) : V("", !0)
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), vs = { class: "mail-source" }, ms = { key: 0 }, fs = { key: 1 }, Ta = /* @__PURE__ */ ne({
  __name: "ResourceSource",
  props: {
    resource: {}
  },
  setup(e) {
    return (u, n) => (l(), i("span", vs, [
      e.resource.state === "created" ? (l(), i("span", ms, p((e.resource.kind === "asset" ? "Uploaded by " : "Created by ") + a(Te)(e.resource.author_label, e.resource.author)), 1)) : (l(), i("span", fs, "Included with " + p(e.resource.origin_label), 1)),
      e.resource.state === "customized" ? (l(), O(a(Ue), {
        key: 2,
        severity: "info",
        value: e.resource.kind === "asset" ? "Replaced" : "Customized",
        class: "kx-tag-sm"
      }, null, 8, ["value"])) : V("", !0)
    ]));
  }
}), bs = {
  key: 0,
  class: "kx-notice mail-block",
  role: "status"
}, ys = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, ps = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, hs = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, gs = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, ks = { class: "mail-toolbar" }, $s = {
  class: "mail-count",
  role: "status"
}, ws = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, _s = {
  key: 0,
  class: "mail-sub"
}, xs = { class: "mail-kind" }, Cs = { class: "mail-muted" }, Vs = {
  key: 2,
  class: "mail-more"
}, Ss = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Fa = /* @__PURE__ */ ne({
  __name: "LibraryPage",
  props: {
    section: {}
  },
  setup(e) {
    const u = e, { library: n, capabilities: o, go: f, create: d } = pe(), C = B(() => o.value?.edit_library === !0), v = B(() => nl(o.value)), k = B(() => kt(u.section)), x = y("all"), r = y(""), w = y("");
    let T;
    X(r, (z) => {
      clearTimeout(T), T = setTimeout(() => {
        w.value = z.trim();
      }, 250);
    }), X(() => u.section, () => {
      r.value = w.value = "", x.value = "all";
    });
    const _ = ke([]), S = y(), R = y(), $ = y(!0), g = y(!1), c = y(!1), j = y(!1), M = y(""), J = y(""), ee = y(""), ae = _e(), q = () => ({ kind: k.value, state: x.value === "all" ? void 0 : x.value, q: w.value || void 0 });
    async function U(z = !1) {
      const H = ae();
      if (!C.value) {
        j.value = !0, $.value = !1;
        return;
      }
      $.value = !0;
      try {
        const G = await ie.page(q());
        if (!H()) return;
        _.value = G.items, S.value = G.next_cursor, R.value = G.total, M.value = J.value = ee.value = "", j.value = !1, g.value = !0;
      } catch (G) {
        if (!H()) return;
        j.value = Ke(G), j.value && (_.value = [], S.value = R.value = void 0, g.value = !1, ee.value = J.value = "");
        const re = j.value ? "" : se(G, "The mail library could not be loaded.");
        z && g.value && !j.value ? ee.value = re : M.value = re;
      } finally {
        H() && ($.value = !1);
      }
    }
    async function b() {
      if ($.value || !S.value || c.value) return;
      const z = ae();
      c.value = !0, J.value = "";
      try {
        const H = await ie.page({ ...q(), cursor: S.value });
        if (!z()) return;
        _.value = [..._.value, ...H.items], S.value = H.next_cursor, R.value = H.total;
      } catch (H) {
        z() && (J.value = se(H, "More resources could not be loaded."));
      } finally {
        c.value = !1;
      }
    }
    X([k, x, w, C], () => {
      U();
    }), We(() => U(g.value)), Le("mail.library", () => {
      U(g.value);
    });
    const I = B(() => {
      switch (k.value) {
        case "message":
          return { title: "Messages", description: "What recipients read. Each message follows its base template." };
        case "base":
          return { title: "Base templates", description: "The frame around messages: the page, the header and the footer." };
        case "part":
          return { title: "Parts", description: "Reusable pieces that templates include, such as the header, footer and buttons." };
        default:
          return { title: "All resources", description: "Everything your email is made of. Messages follow the base templates and parts they use." };
      }
    }), h = [
      { label: "All", value: "all" },
      { label: "Customized", value: "customized" },
      { label: "Created here", value: "created" },
      { label: "Original", value: "original" }
    ], m = B(() => {
      const z = k.value ? ge[k.value].toLowerCase() : "resource", H = R.value ?? _.value.length;
      return _.value.length < H ? `${_.value.length} of ${he(H, z)}` : he(H, z);
    });
    function L(z) {
      const H = z.used_by;
      return z.kind === "base" || z.kind === "asset" ? H?.messages ? he(H.messages, "message") : "—" : z.kind === "message" ? H?.recent_sources ? he(H.recent_sources, "recent sender") : "—" : "";
    }
    function le(z) {
      return z.base ? n.title("base", z.base) : "";
    }
    function oe(z) {
      z.kind === "asset" ? f({ name: "library", section: "assets", asset: z.name }) : f({ name: "resource", kind: z.kind, resource: z.name, section: "content" });
    }
    const te = B(() => g.value && !M.value && k.value && !_.value.length && x.value === "all" && !w.value), E = y(!1), A = y(!1);
    function Y() {
      C.value && (n.refresh(), U());
    }
    return (z, H) => (l(), i(K, null, [
      s(na, {
        title: I.value.title,
        description: I.value.description
      }, {
        actions: N(() => [
          v.value ? (l(), O(a(D), {
            key: 0,
            label: "Sharing",
            severity: "secondary",
            outlined: "",
            onClick: H[0] || (H[0] = (G) => A.value = !0)
          }, {
            icon: N(() => [
              s(a(P), {
                icon: "tabler:user-share",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : V("", !0),
          !j.value && (!k.value || k.value === "message") ? (l(), O(a(D), {
            key: 1,
            label: "Preview all messages",
            severity: "secondary",
            outlined: "",
            onClick: H[1] || (H[1] = (G) => E.value = !0)
          }, {
            icon: N(() => [
              s(a(P), {
                icon: "tabler:eye",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : V("", !0),
          j.value ? V("", !0) : (l(), O(a(D), {
            key: 2,
            label: k.value ? "New " + a(ge)[k.value].toLowerCase() : "New",
            onClick: H[2] || (H[2] = (G) => a(d)({ kind: k.value }))
          }, {
            icon: N(() => [
              s(a(P), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["label"]))
        ]),
        _: 1
      }, 8, ["title", "description"]),
      j.value && v.value ? (l(), i("p", bs, [
        s(a(P), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        H[11] || (H[11] = Z("The mail templates are not shared with you. Use Sharing to choose who can view and edit them. ", -1))
      ])) : j.value ? (l(), i("p", ys, [
        s(a(P), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        H[12] || (H[12] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : M.value ? (l(), i("div", ps, [
        t("span", null, p(M.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: H[3] || (H[3] = (G) => U())
        })
      ])) : V("", !0),
      ee.value ? (l(), i("div", hs, [
        t("span", null, p(ee.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: H[4] || (H[4] = (G) => U(!0))
        })
      ])) : $.value && !g.value ? (l(), i("p", gs, [
        s(a(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        H[13] || (H[13] = Z("Loading mail library…", -1))
      ])) : te.value && k.value ? (l(), O(ua, {
        key: 5,
        icon: a(ye)[k.value],
        title: "No " + a($a)[k.value].toLowerCase() + " yet",
        hint: "Create a " + a(ge)[k.value].toLowerCase() + " from blank or from an existing one.",
        cta: "New " + a(ge)[k.value].toLowerCase(),
        "cta-icon": "tabler:plus",
        onCta: H[5] || (H[5] = (G) => a(d)({ kind: k.value }))
      }, null, 8, ["icon", "title", "hint", "cta"])) : g.value ? (l(), i(K, { key: 6 }, [
        t("div", ks, [
          s(a(Ce), {
            modelValue: x.value,
            "onUpdate:modelValue": H[6] || (H[6] = (G) => x.value = G),
            options: h,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Show resources"
          }, null, 8, ["modelValue"]),
          s(a(xa), { class: "mail-search" }, {
            default: N(() => [
              s(a(Ca), null, {
                default: N(() => [
                  s(a(P), {
                    icon: $.value ? "tabler:loader-2" : "tabler:search",
                    class: ce({ spin: $.value }),
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "class"])
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: r.value,
                "onUpdate:modelValue": H[7] || (H[7] = (G) => r.value = G),
                fluid: "",
                type: "search",
                maxlength: "1024",
                "aria-label": "Search " + I.value.title.toLowerCase(),
                placeholder: "Search names and content…"
              }, null, 8, ["modelValue", "aria-label"])
            ]),
            _: 1
          }),
          t("span", $s, p(m.value), 1)
        ]),
        _.value.length ? (l(), O(a(_a), {
          key: 1,
          value: _.value,
          "data-key": (G) => G.kind + "/" + G.name,
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": I.value.title } },
          onRowClick: H[8] || (H[8] = (G) => oe(G.data))
        }, {
          default: N(() => [
            s(a(fe), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: N(({ data: G }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: G.title,
                  onClick: Se((re) => oe(G), ["stop"])
                }, null, 8, ["label", "onClick"]),
                G.description ? (l(), i("span", _s, p(G.description), 1)) : V("", !0)
              ]),
              _: 1
            }),
            k.value ? V("", !0) : (l(), O(a(fe), {
              key: 0,
              header: "Kind",
              "header-class": "mail-col-kind",
              "body-class": "mail-col-kind"
            }, {
              body: N(({ data: G }) => [
                t("span", xs, [
                  s(a(P), {
                    icon: a(ye)[G.kind],
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  Z(p(a(ge)[G.kind]), 1)
                ])
              ]),
              _: 1
            })),
            k.value === "message" ? (l(), O(a(fe), {
              key: 1,
              header: "Base template"
            }, {
              body: N(({ data: G }) => [
                le(G) === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i(K, { key: 1 }, [
                  Z(p(le(G)), 1)
                ], 64))
              ]),
              _: 1
            })) : V("", !0),
            s(a(fe), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: N(({ data: G }) => [
                s(Ta, { resource: G }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            k.value !== "part" ? (l(), O(a(fe), {
              key: 2,
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: N(({ data: G }) => [
                Z(p(L(G)), 1)
              ]),
              _: 1
            })) : V("", !0),
            s(a(fe), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: N(({ data: G }) => [
                t("span", Cs, p(G.state === "original" ? "—" : a(Ga)(G.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value", "data-key", "pt"])) : (l(), i("p", ws, "Nothing matches. Try another name or a word from the template.")),
        S.value ? (l(), i("div", Vs, [
          J.value ? (l(), i("span", Ss, p(J.value), 1)) : V("", !0),
          s(a(D), {
            label: J.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: c.value,
            disabled: $.value,
            onClick: b
          }, null, 8, ["label", "loading", "disabled"])
        ])) : V("", !0)
      ], 64)) : V("", !0),
      s(cs, {
        visible: E.value,
        onClose: H[9] || (H[9] = (G) => E.value = !1)
      }, null, 8, ["visible"]),
      v.value ? (l(), O(zt, {
        key: 7,
        visible: A.value,
        onClose: H[10] || (H[10] = (G) => A.value = !1),
        onChanged: Y
      }, null, 8, ["visible"])) : V("", !0)
    ], 64));
  }
}), Ts = /* @__PURE__ */ ne({
  __name: "SettingsDraftActions",
  props: {
    busy: { type: Boolean },
    discardDisabled: { type: Boolean },
    reviewDisabled: { type: Boolean }
  },
  emits: ["discard", "review"],
  setup(e) {
    return (u, n) => (l(), i(K, null, [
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
        onClick: n[0] || (n[0] = (o) => u.$emit("discard"))
      }, {
        icon: N(() => [
          s(a(P), {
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
        onClick: n[1] || (n[1] = (o) => u.$emit("review", o.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
});
function js(e) {
  return JSON.parse(JSON.stringify(e));
}
function xe(e) {
  const u = js(e);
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
function Rs(e, u) {
  return JSON.stringify(xe(e)) === JSON.stringify(xe(u));
}
function Us(e, u, n, o, f) {
  const d = { type: "object", properties: {} };
  return e === "message" ? {
    kind: e,
    name: u,
    title: n,
    description: o,
    base: f,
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
    name: u,
    title: n,
    description: o,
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
  } : { kind: e, name: u, title: n, description: o, schema: d, samples: {}, html: `<p>{{ site.title }}</p>
`, text: `{{ site.title }}
` };
}
function Ls(e) {
  if (typeof e == "string") return JSON.stringify(e);
  if (typeof e == "number" || typeof e == "boolean") return String(e);
}
function Is(e) {
  const u = [], n = e.samples;
  for (const [o, f] of Object.entries(e.schema.properties)) {
    const d = Ls(n[o] ?? f.default ?? (f.type === "string" ? "" : null));
    d !== void 0 && u.push(`${JSON.stringify(o)}, ${d}`);
  }
  return u.length ? `{{ include "/part/${e.name}" map(${u.join(", ")}) }}` : `{{ include "/part/${e.name}" }}`;
}
function dl(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ assets.${e} }}` : `{{ assets[${JSON.stringify(e)}] }}`;
}
function As(e, u, n) {
  return `<img src="${dl(e)}" alt="${u.replace(/"/g, "&quot;")}" style="display:block;border:0;max-width:100%;height:auto;">`;
}
const Es = /* @__PURE__ */ new Set(["site", "sender", "message", "assets", "vars"]);
function Ns(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) && !Es.has(e) ? `{{ ${e} }}` : /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ vars.${e} }}` : `{{ vars[${JSON.stringify(e)}] }}`;
}
const Ms = "{{ block body() }}{{ end }}", Ps = { class: "mail-picker-search" }, zs = ["for"], Os = {
  key: 0,
  class: "mail-kind"
}, Ds = { key: 1 }, qs = {
  key: 0,
  class: "mail-picker-more"
}, Ge = /* @__PURE__ */ ne({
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
    const u = e, n = Ka(e, "modelValue"), { library: o } = pe(), f = y(""), d = ke([]), C = y(!1), v = y(!1), k = y(""), x = be(), r = _e();
    async function w() {
      const $ = r();
      v.value = !0;
      try {
        const g = u.names?.slice(0, Pe), c = g && !g.length ? { items: [] } : await o.search(u.kind, f.value || void 0, g);
        if (!$()) return;
        d.value = c.items, C.value = !!c.next_cursor || (u.names?.length ?? 0) > Pe, k.value = "";
      } catch (g) {
        $() && (k.value = se(g, "The choices could not be loaded."));
      } finally {
        $() && (v.value = !1);
      }
    }
    let T;
    X(f, () => {
      clearTimeout(T), T = setTimeout(() => {
        w();
      }, 250);
    }), X(() => [u.kind, u.names?.join(",")], () => {
      w();
    }), sa(() => clearTimeout(T));
    function _() {
      !d.value.length && !v.value && w();
    }
    const S = B(() => {
      const $ = d.value.filter((c) => c.name !== u.exclude).map((c) => ({ value: c.name, label: c.title })), g = n.value;
      return g && !$.some((c) => c.value === g) && !u.extra?.some((c) => c.value === g) && $.unshift({ value: g, label: o.title(u.kind, g) ?? g }), [...u.extra ?? [], ...$];
    }), R = B(() => {
      const $ = n.value;
      return $ ? u.extra?.find((g) => g.value === $)?.label ?? o.title(u.kind, $) : "";
    });
    return ($, g) => (l(), O(a(Fe), {
      modelValue: n.value,
      "onUpdate:modelValue": g[2] || (g[2] = (c) => n.value = c),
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
      loading: v.value,
      "empty-message": k.value || (f.value ? "Nothing matches." : "Nothing to choose yet."),
      onShow: _
    }, {
      header: N(() => [
        t("div", Ps, [
          t("label", {
            class: "mail-sr-only",
            for: a(x)
          }, "Search " + p(e.label.toLowerCase()), 9, zs),
          s(a(ve), {
            id: a(x),
            modelValue: f.value,
            "onUpdate:modelValue": g[0] || (g[0] = (c) => f.value = c),
            type: "search",
            size: "small",
            fluid: "",
            placeholder: "Search…",
            onKeydown: g[1] || (g[1] = Se(() => {
            }, ["stop"]))
          }, null, 8, ["id", "modelValue"])
        ])
      ]),
      value: N(({ value: c, placeholder: j }) => [
        c ? (l(), i("span", Os, [
          s(a(P), {
            icon: a(ye)[e.kind],
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Z(p(R.value ?? ""), 1)
        ])) : (l(), i("span", Ds, p(j), 1))
      ]),
      footer: N(() => [
        C.value ? (l(), i("p", qs, "Showing the first matches. Search to find others.")) : V("", !0)
      ]),
      _: 1
    }, 8, ["modelValue", "options", "input-id", "placeholder", "aria-label", "disabled", "show-clear", "fluid", "loading", "empty-message"]));
  }
}), Bs = {
  class: "mail-preview",
  "aria-label": "Preview"
}, Hs = { class: "mail-preview-bar" }, Fs = {
  key: 0,
  class: "mail-preview-with"
}, Js = ["for"], Ws = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ks = {
  key: 1,
  class: "mail-field-hint"
}, Ys = {
  key: 1,
  class: "mail-preview-busy",
  role: "status"
}, Gs = {
  key: 2,
  class: "mail-preview-envelope"
}, Zs = ["aria-busy"], Qs = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Xs = {
  key: 1,
  class: "mail-muted mail-preview-empty"
}, ei = ["srcdoc", "title"], ai = {
  key: 1,
  class: "mail-preview-text"
}, li = {
  key: 3,
  class: "mail-preview-foot mail-preview-problem",
  role: "status"
}, ti = {
  key: 4,
  class: "mail-preview-foot mail-preview-problem",
  role: "alert"
}, si = {
  key: 5,
  class: "mail-preview-foot"
}, ii = /* @__PURE__ */ ne({
  __name: "PreviewPane",
  props: {
    draft: {},
    messages: {}
  },
  emits: ["problem"],
  setup(e, { emit: u }) {
    const n = e, o = u, { library: f, delivery: d } = pe(), C = { message: be() }, v = y("email"), k = y("desktop"), x = [{ label: "Email", value: "email" }, { label: "Plain text", value: "text" }], r = [{ label: "Desktop", value: "desktop", icon: "tabler:device-desktop" }, { label: "Phone", value: "phone", icon: "tabler:device-mobile" }], w = y(""), T = y(""), _ = y("");
    async function S() {
      if (n.draft.kind === "message") return;
      const m = n.messages?.slice(0, Pe);
      try {
        const L = m && !m.length ? void 0 : await f.search("message", void 0, m);
        T.value = L?.items[0]?.name ?? "", (!w.value || n.messages && !n.messages.includes(w.value)) && (w.value = T.value), _.value = "";
      } catch (L) {
        _.value = se(L, "The messages could not be loaded.");
      }
    }
    X(() => n.messages?.join(","), () => {
      S();
    }, { immediate: !0 });
    const R = B(() => n.draft.kind !== "message" && w.value && w.value === T.value ? "The first message in the library. Choose another to see it around different content." : ""), $ = B(() => n.draft.kind === "message" ? n.draft.name : w.value), g = ke(), c = y(!1), j = y(), M = y(""), J = _e();
    let ee, ae = !1, q = !1;
    async function U() {
      const m = $.value;
      if (!m) return;
      if (ae) {
        q = !0;
        return;
      }
      ae = !0;
      const L = J();
      c.value = !0;
      try {
        const le = await ie.preview(m, [n.draft]);
        if (!L()) return;
        g.value = le, j.value = void 0, M.value = "";
      } catch (le) {
        if (!L()) return;
        const oe = Je(le);
        j.value = oe ? { ...oe, previewOf: m } : void 0, M.value = j.value ? "" : se(le, "The preview could not be rendered.");
      } finally {
        ae = !1, L() && (c.value = !1), q && (q = !1, U());
      }
    }
    function b() {
      clearTimeout(ee), ee = setTimeout(() => {
        U();
      }, 450);
    }
    X(() => JSON.stringify(n.draft), b), X($, () => {
      g.value = void 0, U();
    }, { immediate: !0 }), X(j, (m) => o("problem", m)), sa(() => clearTimeout(ee));
    const I = B(() => g.value?.html ? Sa(g.value.html, g.value.inline_assets) : ""), h = B(() => {
      const m = d.value?.from;
      return m ? m.name ? `${m.name} <${m.address}>` : m.address : "";
    });
    return (m, L) => (l(), i("section", Bs, [
      t("div", Hs, [
        s(a(Ce), {
          modelValue: v.value,
          "onUpdate:modelValue": L[0] || (L[0] = (le) => v.value = le),
          options: x,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview format"
        }, null, 8, ["modelValue"]),
        v.value === "email" ? (l(), O(a(Ce), {
          key: 0,
          modelValue: k.value,
          "onUpdate:modelValue": L[1] || (L[1] = (le) => k.value = le),
          options: r,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview width"
        }, {
          option: N(({ option: le }) => [
            s(a(P), {
              class: "mail-preview-format-icon",
              icon: le.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            Z(p(le.label), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])) : V("", !0)
      ]),
      e.draft.kind !== "message" ? (l(), i("div", Fs, [
        t("label", {
          for: C.message
        }, "Preview with", 8, Js),
        s(Ge, {
          class: "mail-preview-picker",
          modelValue: w.value,
          "onUpdate:modelValue": L[2] || (L[2] = (le) => w.value = le),
          kind: "message",
          label: "Preview with",
          "input-id": C.message,
          names: e.messages,
          placeholder: "Choose a message…"
        }, null, 8, ["modelValue", "input-id", "names"]),
        _.value ? (l(), i("small", Ws, p(_.value), 1)) : R.value ? (l(), i("small", Ks, p(R.value), 1)) : V("", !0)
      ])) : V("", !0),
      c.value && g.value ? (l(), i("p", Ys, [
        s(a(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        L[3] || (L[3] = Z("Updating the preview…", -1))
      ])) : V("", !0),
      g.value ? (l(), i("dl", Gs, [
        h.value ? (l(), i(K, { key: 0 }, [
          L[4] || (L[4] = t("dt", null, "From", -1)),
          t("dd", null, p(h.value), 1)
        ], 64)) : V("", !0),
        L[5] || (L[5] = t("dt", null, "Subject", -1)),
        t("dd", null, p(g.value.subject), 1)
      ])) : V("", !0),
      t("div", {
        class: ce(["mail-preview-body", ["mail-preview-" + k.value, { "mail-preview-stale": j.value || M.value }]]),
        "aria-busy": c.value
      }, [
        !g.value && c.value ? (l(), i("p", Qs, [
          s(a(P), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          L[6] || (L[6] = Z("Rendering preview…", -1))
        ])) : $.value ? g.value ? (l(), i(K, { key: 2 }, [
          v.value === "email" ? (l(), i("iframe", {
            key: 0,
            class: "mail-preview-frame",
            sandbox: "",
            srcdoc: I.value,
            title: "Email preview: " + (g.value.subject ?? "")
          }, null, 8, ei)) : (l(), i("pre", ai, p(g.value.text), 1))
        ], 64)) : V("", !0) : (l(), i("p", Xs, "Choose a message to see this " + p(e.draft.kind === "base" ? "base template" : "part") + " around real content.", 1))
      ], 10, Zs),
      (l(!0), i(K, null, me(g.value?.warnings ?? [], (le) => (l(), i("p", {
        key: le.code,
        class: "mail-preview-foot mail-preview-warning",
        role: "status"
      }, [
        s(a(P), {
          icon: "tabler:scissors",
          "aria-hidden": "true"
        }),
        t("span", null, p(a(Ya)(le)), 1)
      ]))), 128)),
      j.value ? (l(), i("p", li, [
        s(a(P), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, p(g.value ? "The preview shows the last version that rendered." : "Nothing to show until it renders.") + " The problem is shown beside the source.", 1)
      ])) : M.value ? (l(), i("p", ti, [
        s(a(P), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, p(M.value), 1)
      ])) : (l(), i("p", si, [
        s(a(P), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        Z(" " + p(e.draft.kind === "message" ? "Filled with the sample values from Variables." : "Your unsaved version around a real message, filled with its sample values."), 1)
      ]))
    ]));
  }
}), ni = { class: "kx-modal-head-icon" }, oi = { class: "kx-modal-head-text" }, ri = { class: "kx-modal-head-sub" }, ui = { class: "mail-change-list" }, di = { class: "mail-muted" }, ci = { class: "mail-field" }, vi = ["for"], mi = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "alert"
}, fi = { class: "mail-failure-body" }, bi = { class: "mail-dependents" }, yi = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, pi = /* @__PURE__ */ ne({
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
    const n = e, o = u, { library: f, go: d } = pe(), C = y(""), v = be();
    X(() => n.visible, (w) => {
      w && (C.value = n.suggestedNote ?? "");
    }), we(() => n.visible);
    const k = B(() => {
      const w = n.saved, T = n.draft, _ = [];
      return (w.title !== T.title || w.description !== T.description) && _.push("Name and description"), w.base !== T.base && _.push(`Base template: ${f.title("base", T.base ?? "") ?? T.base}`), w.subject !== T.subject && _.push("Subject"), w.html !== T.html && _.push("HTML"), w.text !== T.text && _.push("Plain text"), (JSON.stringify(w.schema.properties) !== JSON.stringify(T.schema.properties) || JSON.stringify(w.schema.required ?? []) !== JSON.stringify(T.schema.required ?? [])) && _.push(T.kind === "message" ? "Variables" : "Inputs"), JSON.stringify(w.samples) !== JSON.stringify(T.samples) && _.push("Sample values"), _;
    }), x = B(() => n.draft.kind === "message" ? "Email sent after you save uses this version." : `Every message that uses this ${ge[n.draft.kind].toLowerCase()} changes when you save.`), r = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (w, T) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !e.busy,
      "close-on-escape": !e.busy,
      class: "mail-dialog",
      pt: r,
      "aria-label": "Review changes",
      "onUpdate:visible": T[3] || (T[3] = (_) => {
        _ || o("close");
      })
    }, {
      header: N(() => [
        t("span", ni, [
          s(a(P), {
            icon: "tabler:checklist",
            "aria-hidden": "true"
          })
        ]),
        t("span", oi, [
          T[4] || (T[4] = t("span", { class: "kx-modal-head-title" }, "Review changes", -1)),
          t("span", ri, p(e.draft.title), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Keep editing",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: T[2] || (T[2] = (_) => o("close"))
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
          onSubmit: T[1] || (T[1] = Se((_) => o("save", C.value.trim()), ["prevent"]))
        }, [
          t("div", null, [
            T[5] || (T[5] = t("p", { class: "mail-field-label" }, "Changed", -1)),
            t("ul", ui, [
              (l(!0), i(K, null, me(k.value, (_) => (l(), i("li", { key: _ }, p(_), 1))), 128))
            ])
          ]),
          t("p", di, p(x.value) + " The previous version stays in History.", 1),
          t("div", ci, [
            t("label", {
              class: "mail-field-label",
              for: a(v)
            }, "Note for History", 8, vi),
            s(a(ve), {
              id: a(v),
              modelValue: C.value,
              "onUpdate:modelValue": T[0] || (T[0] = (_) => C.value = _),
              placeholder: "What changed and why…",
              disabled: e.busy
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          e.dependents ? (l(), i("div", mi, [
            s(a(P), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("div", fi, [
              t("strong", null, p(e.dependents.names.length === 1 ? "1 message would break" : e.dependents.names.length + " messages would break") + ".", 1),
              t("span", null, p(e.dependents.reason), 1),
              t("span", bi, [
                (l(!0), i(K, null, me(e.dependents.names, (_) => (l(), O(a(D), {
                  key: _,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: a(f).title("message", _) ?? _,
                  onClick: (S) => {
                    o("close"), a(d)({ name: "resource", kind: "message", resource: _, section: "content" });
                  }
                }, null, 8, ["label", "onClick"]))), 128))
              ])
            ])
          ])) : e.error ? (l(), i("p", yi, p(e.error), 1)) : V("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), hi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, gi = { class: "kx-modal-head-icon" }, ki = { class: "kx-modal-head-text" }, $i = { class: "kx-modal-head-title" }, wi = { class: "mail-field" }, _i = ["for"], xi = { class: "kx-modal-head-icon" }, Ci = { class: "kx-modal-head-text" }, Vi = { class: "kx-modal-head-title" }, Si = /* @__PURE__ */ ne({
  __name: "InsertMenu",
  props: {
    draft: {},
    face: {}
  },
  emits: ["insert"],
  setup(e, { expose: u, emit: n }) {
    const o = e, f = n, { library: d } = pe(), C = y(), v = y(""), k = y({});
    async function x(U) {
      try {
        const b = await d.search(U);
        k.value = { ...k.value, [U]: b };
      } catch (b) {
        v.value = se(b, U === "part" ? "The parts could not be loaded." : "The images could not be loaded.");
      }
    }
    function r(U) {
      v.value = "", k.value = {}, x("part"), o.face === "html" && x("asset"), C.value?.toggle(U);
    }
    const w = y(), T = y();
    we(() => !!w.value);
    function _(U) {
      T.value = void 0, w.value = U;
    }
    function S() {
      const U = w.value, b = T.value;
      w.value = void 0, !(!U || !b) && (U === "part" ? g(b) : J(b, d.title("asset", b) ?? b));
    }
    u({ toggle: r });
    const R = [
      { name: "site.title", label: "Workspace name" },
      { name: "site.url", label: "Workspace address" },
      { name: "sender.name", label: "Sender’s name" },
      { name: "message.subject", label: "Subject" }
    ], $ = (U) => ({ label: U, disabled: !0, icon: "tabler:loader-2" });
    async function g(U) {
      v.value = "";
      try {
        f("insert", Is(await ie.get({ kind: "part", name: U })));
      } catch (b) {
        v.value = se(b, "The part could not be read.");
      }
    }
    const c = y(), j = y(""), M = be();
    we(() => !!c.value);
    async function J(U, b) {
      v.value = "";
      try {
        await ie.get({ kind: "asset", name: U }), c.value = { name: U, title: b }, j.value = b;
      } catch (I) {
        v.value = se(I, "The image could not be read.");
      }
    }
    function ee() {
      c.value && (f("insert", As(c.value.name, j.value)), c.value = void 0);
    }
    const ae = B(() => {
      const U = Object.entries(o.draft.schema.properties).map(([m]) => ({
        label: m,
        icon: "tabler:variable",
        command: () => f("insert", o.draft.kind === "part" ? `{{ .${m} }}` : Ns(m))
      })), b = [{
        label: o.draft.kind === "part" ? "Inputs and values" : "Variables and values",
        items: [...U, ...R.map((m) => ({
          label: m.label,
          icon: "tabler:world",
          command: () => f("insert", `{{ ${m.name} }}`)
        }))]
      }], I = k.value.part, h = (I?.items ?? []).filter((m) => !(o.draft.kind === "part" && m.name === o.draft.name));
      if (b.push({ label: "Parts", items: I ? h.length ? [
        ...h.map((m) => ({ label: m.title, icon: ye.part, command: () => {
          g(m.name);
        } })),
        ...I.next_cursor ? [{ label: "Find another part…", icon: "tabler:search", command: () => _("part") }] : []
      ] : [{ label: "There are no parts to include yet.", disabled: !0 }] : [$("Loading parts…")] }), o.face === "html") {
        const m = k.value.asset, L = m?.items ?? [];
        b.push({ label: "Images", items: m ? L.length ? [
          ...L.map((le) => ({ label: le.title, icon: ye.asset, command: () => {
            J(le.name, le.title);
          } })),
          ...m.next_cursor ? [{ label: "Find another image…", icon: "tabler:search", command: () => _("asset") }] : []
        ] : [{ label: "There are no images yet. Upload one in Images.", disabled: !0 }] : [$("Loading images…")] });
      }
      return o.draft.kind === "base" && b.push({ label: "Layout", items: [{
        label: "Message body",
        icon: "tabler:layout-rows",
        command: () => f("insert", Ms)
      }] }), b;
    }), q = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (U, b) => (l(), i(K, null, [
      s(a(Hl), {
        ref_key: "menu",
        ref: C,
        model: ae.value,
        popup: "",
        "aria-label": "Insert into " + (e.face === "html" ? "HTML" : "plain text"),
        pt: { root: { style: "max-height: min(420px, 70vh); overflow-y: auto; min-width: 260px" } }
      }, {
        itemicon: N(({ item: I, class: h }) => [
          I.icon ? (l(), O(a(P), {
            key: 0,
            icon: I.icon,
            class: ce(h),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"])) : V("", !0)
        ]),
        _: 1
      }, 8, ["model", "aria-label"]),
      v.value ? (l(), i("p", hi, p(v.value), 1)) : V("", !0),
      s(a(Ve), {
        visible: !!c.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: q,
        "aria-label": "Insert image",
        "onUpdate:visible": b[2] || (b[2] = (I) => {
          I || (c.value = void 0);
        })
      }, {
        header: N(() => [
          t("span", gi, [
            s(a(P), {
              icon: "tabler:photo-plus",
              "aria-hidden": "true"
            })
          ]),
          t("span", ki, [
            t("span", $i, "Insert " + p(c.value?.title), 1),
            b[6] || (b[6] = t("span", { class: "kx-modal-head-sub" }, "Added at the cursor in HTML.", -1))
          ])
        ]),
        footer: N(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: b[1] || (b[1] = (I) => c.value = void 0)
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
            onSubmit: Se(ee, ["prevent"])
          }, [
            t("div", wi, [
              t("label", {
                class: "mail-field-label",
                for: a(M)
              }, "Alternative text", 8, _i),
              s(a(ve), {
                id: a(M),
                modelValue: j.value,
                "onUpdate:modelValue": b[0] || (b[0] = (I) => j.value = I),
                autofocus: ""
              }, null, 8, ["id", "modelValue"]),
              b[7] || (b[7] = t("small", { class: "mail-field-hint" }, "Shown when the image does not load, and read aloud by screen readers.", -1))
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible"]),
      s(a(Ve), {
        visible: !!w.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: q,
        "aria-label": w.value === "part" ? "Find a part" : "Find an image",
        "onUpdate:visible": b[5] || (b[5] = (I) => {
          I || (w.value = void 0);
        })
      }, {
        header: N(() => [
          t("span", xi, [
            s(a(P), {
              icon: w.value === "part" ? a(ye).part : a(ye).asset,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          t("span", Ci, [
            t("span", Vi, p(w.value === "part" ? "Insert a part" : "Insert an image"), 1),
            b[8] || (b[8] = t("span", { class: "kx-modal-head-sub" }, "Search the library, then insert at the cursor.", -1))
          ])
        ]),
        footer: N(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: b[4] || (b[4] = (I) => w.value = void 0)
          }),
          s(a(D), {
            label: "Insert",
            disabled: !T.value,
            onClick: S
          }, null, 8, ["disabled"])
        ]),
        default: N(() => [
          w.value ? (l(), O(Ge, {
            key: 0,
            modelValue: T.value,
            "onUpdate:modelValue": b[3] || (b[3] = (I) => T.value = I),
            kind: w.value,
            label: w.value === "part" ? "Part" : "Image",
            fluid: "",
            exclude: w.value === "part" && e.draft.kind === "part" ? e.draft.name : void 0,
            placeholder: "Choose…"
          }, null, 8, ["modelValue", "kind", "label", "exclude"])) : V("", !0)
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])
    ], 64));
  }
}), Ti = ["disabled", "inert"], ji = { class: "mail-form" }, Ri = { class: "mail-field" }, Ui = ["for"], Li = { class: "mail-field" }, Ii = ["for"], Ai = { class: "mail-field-hint" }, Ei = { class: "mail-mono" }, Ni = { class: "mail-field" }, Mi = ["for"], Pi = { class: "mail-base-row" }, zi = ["id"], Oi = { class: "mail-code-frame mail-code-subject" }, Di = { class: "mail-face-bar" }, qi = { class: "mail-code-frame mail-code-body" }, Bi = /* @__PURE__ */ ne({
  __name: "SourceEditor",
  props: {
    draft: {},
    problem: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const u = ma(() => import("./CodeEditor-CCN_mhSU.js")), n = e, { go: o } = pe(), f = { base: be(), title: be(), description: be(), face: be() }, d = y("html"), C = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], v = y(), k = y();
    function x(T) {
      v.value?.insert(T);
    }
    const r = B(() => {
      const T = n.problem;
      if (T)
        return T.face === "html" || T.face === "text" || T.face === "subject" ? T.face : d.value;
    }), w = B(() => (n.draft.kind === "message" ? "Body" : "Source") + (d.value === "html" ? ", HTML" : ", plain text"));
    return (T, _) => (l(), i("fieldset", {
      class: "mail-source-column",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      s(Za, { label: "Name and description" }, {
        default: N(() => [
          t("div", ji, [
            t("div", Ri, [
              t("label", {
                class: "mail-field-label",
                for: f.title
              }, "Name", 8, Ui),
              s(a(ve), {
                id: f.title,
                modelValue: e.draft.title,
                "onUpdate:modelValue": _[0] || (_[0] = (S) => e.draft.title = S)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", Li, [
              t("label", {
                class: "mail-field-label",
                for: f.description
              }, "Description", 8, Ii),
              s(a(ve), {
                id: f.description,
                modelValue: e.draft.description,
                "onUpdate:modelValue": _[1] || (_[1] = (S) => e.draft.description = S)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("p", Ai, [
              _[9] || (_[9] = Z("Reference ", -1)),
              t("span", Ei, p(e.draft.name), 1),
              Z(", used to " + p(e.draft.kind === "message" ? "send" : "include") + " it. It cannot change.", 1)
            ])
          ])
        ]),
        _: 1
      }),
      e.draft.kind === "message" ? (l(), i(K, { key: 0 }, [
        t("div", Ni, [
          t("label", {
            class: "mail-field-label",
            for: f.base
          }, "Base template", 8, Mi),
          t("div", Pi, [
            s(Ge, {
              modelValue: e.draft.base,
              "onUpdate:modelValue": _[2] || (_[2] = (S) => e.draft.base = S),
              kind: "base",
              label: "Base template",
              "input-id": f.base,
              class: "mail-base-select"
            }, null, 8, ["modelValue", "input-id"]),
            e.draft.base ? (l(), O(a(D), {
              key: 0,
              text: "",
              label: "Open",
              severity: "secondary",
              onClick: _[3] || (_[3] = (S) => a(o)({ name: "resource", kind: "base", resource: e.draft.base, section: "content" }))
            })) : V("", !0)
          ])
        ]),
        t("div", {
          class: ce(["mail-field", { "mail-field-invalid": r.value === "subject" }])
        }, [
          t("span", {
            id: f.face + "-subject",
            class: "mail-field-label"
          }, "Subject", 8, zi),
          t("div", Oi, [
            s(a(u), {
              modelValue: e.draft.subject,
              "onUpdate:modelValue": _[4] || (_[4] = (S) => e.draft.subject = S),
              label: "Subject"
            }, null, 8, ["modelValue"])
          ]),
          e.problem && r.value === "subject" ? (l(), O(ga, {
            key: 0,
            problem: e.problem,
            draft: e.draft
          }, null, 8, ["problem", "draft"])) : V("", !0)
        ], 2)
      ], 64)) : V("", !0),
      t("div", {
        class: ce(["mail-field", { "mail-field-invalid": e.problem && r.value !== "subject" }])
      }, [
        t("div", Di, [
          s(a(Ce), {
            modelValue: d.value,
            "onUpdate:modelValue": _[5] || (_[5] = (S) => d.value = S),
            options: C,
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
            onClick: _[6] || (_[6] = (S) => k.value?.toggle(S))
          }, {
            icon: N(() => [
              s(a(P), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        t("div", qi, [
          d.value === "html" ? (l(), O(a(u), {
            ref_key: "editor",
            ref: v,
            key: "html",
            modelValue: e.draft.html,
            "onUpdate:modelValue": _[7] || (_[7] = (S) => e.draft.html = S),
            label: w.value
          }, null, 8, ["modelValue", "label"])) : (l(), O(a(u), {
            ref_key: "editor",
            ref: v,
            key: "text",
            modelValue: e.draft.text,
            "onUpdate:modelValue": _[8] || (_[8] = (S) => e.draft.text = S),
            label: w.value
          }, null, 8, ["modelValue", "label"]))
        ]),
        e.problem && r.value !== "subject" ? (l(), O(ga, {
          key: 0,
          problem: e.problem,
          draft: e.draft
        }, null, 8, ["problem", "draft"])) : V("", !0)
      ], 2),
      s(Si, {
        ref_key: "inserter",
        ref: k,
        draft: e.draft,
        face: d.value,
        onInsert: x
      }, null, 8, ["draft", "face"])
    ], 8, Ti));
  }
}), Hi = { class: "mail-value-field" }, Fi = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Ja = /* @__PURE__ */ ne({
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
  setup(e, { emit: u }) {
    const n = e, o = Ka(e, "modelValue"), f = u, d = (g) => g === null || ["string", "number", "boolean"].includes(typeof g), C = (g) => g === void 0 || Array.isArray(g) && g.every(d), v = (g) => g === void 0 || !!g && typeof g == "object" && !Array.isArray(g) && Object.values(g).every((c) => typeof c == "string"), k = y(!1);
    X(() => n.type, () => {
      k.value = !1;
    });
    const x = B(() => k.value ? "written" : n.type === "array" ? C(o.value) ? "list" : "written" : n.type === "object" ? v(o.value) ? "record" : "written" : n.type), r = B({
      get: () => Array.isArray(o.value) ? o.value.map((g) => g === null ? "" : String(g)).join(`
`) : "",
      set: (g) => {
        const c = g.split(`
`).map((M) => M.trim()).filter(Boolean), j = n.itemType === "number" || n.itemType === "integer";
        o.value = c.length ? c.map((M) => j && M !== "" && !Number.isNaN(Number(M)) ? Number(M) : M) : void 0;
      }
    }), w = y([]);
    X(o, (g) => {
      if (x.value !== "record") return;
      const c = g ?? {};
      JSON.stringify(Object.fromEntries(w.value.filter((j) => j.key).map((j) => [j.key, j.value]))) !== JSON.stringify(c) && (w.value = Object.entries(c).map(([j, M]) => ({ key: j, value: M })));
    }, { immediate: !0 });
    function T() {
      const g = w.value.filter((c) => c.key.trim());
      o.value = g.length ? Object.fromEntries(g.map((c) => [c.key.trim(), c.value])) : void 0;
    }
    const _ = y(""), S = y("");
    X([o, x], () => {
      x.value === "written" && !S.value && (_.value = o.value === void 0 ? "" : JSON.stringify(o.value, null, 2));
    }, { immediate: !0 });
    function R(g) {
      if (_.value = g, !g.trim()) {
        S.value = "", o.value = void 0;
        return;
      }
      try {
        const c = JSON.parse(g), j = n.type === "array" ? Array.isArray(c) : !!c && typeof c == "object" && !Array.isArray(c);
        S.value = j ? "" : n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.', j && (o.value = c);
      } catch {
        S.value = n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.';
      }
    }
    X(S, (g) => f("invalid", g), { immediate: !0 });
    const $ = [{ label: "Yes", value: !0 }, { label: "No", value: !1 }];
    return (g, c) => (l(), i("div", Hi, [
      x.value === "string" ? (l(), O(a(ve), {
        key: 0,
        "model-value": typeof o.value == "string" ? o.value : "",
        "aria-label": e.label,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": c[0] || (c[0] = (j) => o.value = j || void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : x.value === "number" || x.value === "integer" ? (l(), O(a(Jl), {
        key: 1,
        "model-value": typeof o.value == "number" ? o.value : null,
        "aria-label": e.label,
        "max-fraction-digits": x.value === "integer" ? 0 : 6,
        "use-grouping": !1,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": c[1] || (c[1] = (j) => o.value = j ?? void 0)
      }, null, 8, ["model-value", "aria-label", "max-fraction-digits", "disabled"])) : x.value === "boolean" ? (l(), O(a(Ce), {
        key: 2,
        "model-value": typeof o.value == "boolean" ? o.value : null,
        options: $,
        "option-label": "label",
        "option-value": "value",
        "aria-label": e.label,
        disabled: e.disabled,
        "onUpdate:modelValue": c[2] || (c[2] = (j) => o.value = typeof j == "boolean" ? j : void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : x.value === "list" ? (l(), O(a(ba), {
        key: 3,
        modelValue: r.value,
        "onUpdate:modelValue": c[3] || (c[3] = (j) => r.value = j),
        "aria-label": e.label,
        rows: "3",
        "auto-resize": "",
        disabled: e.disabled,
        fluid: "",
        placeholder: "One item per line"
      }, null, 8, ["modelValue", "aria-label", "disabled"])) : x.value === "record" ? (l(), i(K, { key: 4 }, [
        (l(!0), i(K, null, me(w.value, (j, M) => (l(), i("div", {
          key: M,
          class: "mail-value-entry"
        }, [
          s(a(ve), {
            modelValue: j.key,
            "onUpdate:modelValue": [(J) => j.key = J, T],
            "aria-label": e.label + ", name " + (M + 1),
            placeholder: "Name",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(ve), {
            modelValue: j.value,
            "onUpdate:modelValue": [(J) => j.value = J, T],
            "aria-label": e.label + ", value " + (M + 1),
            placeholder: "Value",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(D), {
            text: "",
            severity: "secondary",
            size: "small",
            "aria-label": "Remove " + (j.key || "entry"),
            disabled: e.disabled,
            onClick: (J) => {
              w.value.splice(M, 1), T();
            }
          }, {
            icon: N(() => [
              s(a(P), {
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
          onClick: c[4] || (c[4] = (j) => w.value.push({ key: "", value: "" }))
        }, {
          icon: N(() => [
            s(a(P), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64)) : (l(), i(K, { key: 5 }, [
        s(a(ba), {
          "model-value": _.value,
          "aria-label": e.label,
          rows: "3",
          "auto-resize": "",
          class: "mail-mono-input",
          invalid: !!S.value,
          disabled: e.disabled,
          fluid: "",
          "onUpdate:modelValue": R
        }, null, 8, ["model-value", "aria-label", "invalid", "disabled"]),
        S.value ? (l(), i("small", Fi, p(S.value), 1)) : V("", !0)
      ], 64)),
      (e.type === "array" || e.type === "object") && x.value !== "written" ? (l(), O(a(D), {
        key: 6,
        link: "",
        size: "small",
        class: "mail-inline-link",
        label: "Write it as data",
        disabled: e.disabled,
        onClick: c[5] || (c[5] = (j) => k.value = !0)
      }, null, 8, ["disabled"])) : V("", !0)
    ]));
  }
}), Ji = ["disabled", "inert"], Wi = { class: "mail-sr-only" }, Ki = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Yi = {
  key: 1,
  class: "mail-muted"
}, Gi = ["aria-label"], Zi = { class: "mail-variable-grid" }, Qi = { class: "mail-field" }, Xi = { class: "mail-field" }, en = { class: "mail-field" }, an = ["id"], ln = { class: "mail-variable-check" }, tn = { class: "mail-field" }, sn = { class: "mail-variable-values" }, nn = {
  key: 0,
  class: "mail-field"
}, on = { class: "mail-field" }, rn = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, un = /* @__PURE__ */ ne({
  __name: "VariablesEditor",
  props: {
    draft: {},
    label: {},
    problem: {},
    disabled: { type: Boolean }
  },
  emits: ["invalid"],
  setup(e, { emit: u }) {
    const n = e, o = u, f = [
      { value: "string", label: "Text" },
      { value: "number", label: "Number" },
      { value: "integer", label: "Whole number" },
      { value: "boolean", label: "Yes or no" },
      { value: "array", label: "List" },
      { value: "object", label: "Record" }
    ];
    let d = 0;
    function C(S) {
      const R = new Set(S.schema.required ?? []);
      return Object.entries(S.schema.properties).map(([$, g]) => {
        const c = g.items;
        return {
          id: d++,
          name: $,
          schema: g,
          title: typeof g.title == "string" ? g.title : "",
          type: f.some((j) => j.value === g.type) ? g.type : "string",
          itemType: typeof c?.type == "string" ? c.type : void 0,
          required: R.has($),
          description: typeof g.description == "string" ? g.description : "",
          sample: S.samples[$],
          fallback: g.default,
          valueErrors: { sample: "", fallback: "" }
        };
      });
    }
    const v = y([]);
    v.value = C(n.draft), X(() => n.draft, (S) => {
      v.value = C(S);
    });
    function k(S, R) {
      if (R === void 0) return !0;
      switch (S.type) {
        case "string":
          return typeof R == "string";
        case "number":
          return typeof R == "number";
        case "integer":
          return typeof R == "number" && Number.isInteger(R);
        case "boolean":
          return typeof R == "boolean";
        case "array":
          return Array.isArray(R);
        default:
          return !!R && typeof R == "object" && !Array.isArray(R);
      }
    }
    function x(S, R) {
      S.type = R, k(S, S.sample) || (S.sample = void 0), k(S, S.fallback) || (S.fallback = void 0);
    }
    const r = B(() => v.value.map((S) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(S.name) ? v.value.some((R) => R !== S && R.name === S.name) ? "Another one has this name." : S.valueErrors.sample || S.valueErrors.fallback || "" : "Use letters, digits and underscores, starting with a letter."));
    X(r, (S) => o("invalid", S.some(Boolean)), { immediate: !0 }), X(v, (S) => {
      if (r.value.some(Boolean)) return;
      const R = {}, $ = {};
      for (const c of S) {
        const j = { ...c.schema, type: c.type };
        for (const [M, J] of [["title", c.title], ["description", c.description]])
          J ? j[M] = J : delete j[M];
        c.fallback !== void 0 ? j.default = c.fallback : delete j.default, R[c.name] = j, c.sample !== void 0 && ($[c.name] = c.sample);
      }
      const g = S.filter((c) => c.required).map((c) => c.name);
      n.draft.schema = { ...n.draft.schema, properties: R, required: g.length ? g : void 0 }, n.draft.samples = $;
    }, { deep: !0 });
    function w() {
      let S = v.value.length + 1;
      for (; v.value.some((R) => R.name === `value_${S}`); ) S++;
      v.value.push({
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
    const T = B(() => n.draft.kind === "part"), _ = B(() => n.problem && (n.problem.face === "variables" || n.problem.face === "samples") ? `${Wt[n.problem.face]}: ${n.problem.engine ?? n.problem.message}` : "");
    return (S, R) => (l(), i("fieldset", {
      class: "mail-variables",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      t("legend", Wi, p(e.label), 1),
      _.value ? (l(), i("p", Ki, p(_.value), 1)) : V("", !0),
      v.value.length ? (l(), i("ul", {
        key: 2,
        class: "mail-variable-list",
        "aria-label": e.label
      }, [
        (l(!0), i(K, null, me(v.value, ($, g) => (l(), i("li", {
          key: $.id,
          class: ce(["mail-variable-card", { "mail-variable-invalid": r.value[g] }])
        }, [
          t("div", Zi, [
            t("label", Qi, [
              R[0] || (R[0] = t("span", { class: "mail-field-label" }, "Name in templates", -1)),
              s(a(ve), {
                modelValue: $.name,
                "onUpdate:modelValue": (c) => $.name = c,
                class: "mail-mono-input",
                invalid: !!r.value[g] && !$.valueErrors.sample && !$.valueErrors.fallback
              }, null, 8, ["modelValue", "onUpdate:modelValue", "invalid"])
            ]),
            t("label", Xi, [
              R[1] || (R[1] = t("span", { class: "mail-field-label" }, "Label", -1)),
              s(a(ve), {
                modelValue: $.title,
                "onUpdate:modelValue": (c) => $.title = c,
                placeholder: $.name
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            t("div", en, [
              t("span", {
                id: "type-" + $.id,
                class: "mail-field-label"
              }, "Type", 8, an),
              s(a(Fe), {
                "model-value": $.type,
                options: f,
                "option-label": "label",
                "option-value": "value",
                "append-to": "self",
                "aria-labelledby": "type-" + $.id,
                "onUpdate:modelValue": (c) => x($, c)
              }, null, 8, ["model-value", "aria-labelledby", "onUpdate:modelValue"])
            ]),
            t("label", ln, [
              s(a(Fl), {
                modelValue: $.required,
                "onUpdate:modelValue": (c) => $.required = c,
                binary: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              R[2] || (R[2] = t("span", null, "Required", -1))
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-variable-remove",
              "aria-label": "Remove " + $.name,
              title: "Remove " + $.name,
              onClick: (c) => v.value.splice(g, 1)
            }, {
              icon: N(() => [
                s(a(P), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "onClick"])
          ]),
          t("label", tn, [
            R[3] || (R[3] = t("span", { class: "mail-field-label" }, "Description", -1)),
            s(a(ve), {
              modelValue: $.description,
              "onUpdate:modelValue": (c) => $.description = c,
              placeholder: "What senders put here"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          t("div", sn, [
            T.value ? (l(), i("div", nn, [
              R[4] || (R[4] = t("span", { class: "mail-field-label" }, "Default", -1)),
              s(Ja, {
                modelValue: $.fallback,
                "onUpdate:modelValue": (c) => $.fallback = c,
                type: $.type,
                "item-type": $.itemType,
                label: "Default of " + $.name,
                onInvalid: (c) => $.valueErrors.fallback = c
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])) : V("", !0),
            t("div", on, [
              R[5] || (R[5] = t("span", { class: "mail-field-label" }, "Sample value", -1)),
              s(Ja, {
                modelValue: $.sample,
                "onUpdate:modelValue": (c) => $.sample = c,
                type: $.type,
                "item-type": $.itemType,
                label: "Sample value of " + $.name,
                onInvalid: (c) => $.valueErrors.sample = c
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])
          ]),
          r.value[g] ? (l(), i("small", rn, p($.name) + ": " + p(r.value[g]), 1)) : V("", !0)
        ], 2))), 128))
      ], 8, Gi)) : (l(), i("p", Yi, p(e.draft.title) + " takes no " + p(e.label.toLowerCase()) + " yet.", 1)),
      t("div", null, [
        s(a(D), {
          label: T.value ? "Add input" : "Add variable",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: w
        }, {
          icon: N(() => [
            s(a(P), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label"])
      ])
    ], 8, Ji));
  }
}), dn = { class: "kx-modal-head-icon" }, cn = {
  key: 0,
  class: "kx-modal-head-text"
}, vn = { class: "kx-modal-head-title" }, mn = {
  key: 0,
  class: "kx-modal-head-sub"
}, fn = {
  key: 1,
  class: "kx-modal-head-sub"
}, bn = {
  key: 0,
  class: "mail-form"
}, yn = { class: "mail-face-bar" }, pn = {
  key: 0,
  class: "mail-version-subject"
}, hn = { class: "mail-mono-block" }, gn = {
  key: 1,
  class: "mail-code-frame mail-code-version"
}, kn = /* @__PURE__ */ ne({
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
    const n = ma(() => import("./CodeEditor-CCN_mhSU.js")), o = ma(() => import("./DiffView-CWHbdsJf.js")), f = e, d = u;
    we(() => !!f.revision);
    const C = y("version"), v = y("html");
    X(() => f.revision, (R) => {
      R && (C.value = f.compare ? "compare" : "version", v.value = "html");
    });
    const k = [{ label: "This version", value: "version" }, { label: "Compare with current", value: "compare" }], x = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], r = B(() => !f.included && f.revision?.version === f.current.revision), w = B(() => {
      const R = f.revision;
      return R ? f.included || R.state === "original" && R.action === "reset" ? `${f.current.title}: the version included with ${f.current.origin_label}` : `${f.current.title}, version ${R.version}` : "";
    }), T = B(() => f.revision ? v.value === "html" ? f.revision.content.html : f.revision.content.text : ""), _ = B(() => v.value === "html" ? f.current.html : f.current.text), S = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (R, $) => (l(), O(a(Ve), {
      visible: !!e.revision,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-wide",
      pt: S,
      "aria-label": w.value,
      closable: !1,
      "close-on-escape": !e.busy,
      "onUpdate:visible": $[5] || ($[5] = (g) => {
        g || d("close");
      })
    }, {
      header: N(() => [
        t("span", dn, [
          s(a(P), {
            icon: "tabler:history",
            "aria-hidden": "true"
          })
        ]),
        e.revision ? (l(), i("span", cn, [
          t("span", vn, p(w.value), 1),
          e.included ? (l(), i("span", mn, "Compare it with your customized version, or reset to it.")) : (l(), i("span", fn, p(a(wa)[e.revision.action]) + " by " + p(a(Te)(e.revision.author_label, e.revision.author)) + " · " + p(a(Ye)(e.revision.created_at)), 1))
        ])) : V("", !0)
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Close",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: $[2] || ($[2] = (g) => d("close"))
        }, null, 8, ["disabled"]),
        e.revision && e.included ? (l(), O(a(D), {
          key: 0,
          label: "Reset to original",
          loading: e.busy,
          onClick: $[3] || ($[3] = (g) => d("reset"))
        }, {
          icon: N(() => [
            s(a(P), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : e.revision && !r.value ? (l(), O(a(D), {
          key: 1,
          label: "Restore this version",
          loading: e.busy,
          onClick: $[4] || ($[4] = (g) => d("restore", e.revision))
        }, {
          icon: N(() => [
            s(a(P), {
              icon: "tabler:restore",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : V("", !0)
      ]),
      default: N(() => [
        e.revision ? (l(), i("div", bn, [
          t("div", yn, [
            r.value ? V("", !0) : (l(), O(a(Ce), {
              key: 0,
              modelValue: C.value,
              "onUpdate:modelValue": $[0] || ($[0] = (g) => C.value = g),
              options: k,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Show"
            }, null, 8, ["modelValue"])),
            s(a(Ce), {
              modelValue: v.value,
              "onUpdate:modelValue": $[1] || ($[1] = (g) => v.value = g),
              options: x,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Format"
            }, null, 8, ["modelValue"])
          ]),
          e.revision.content.subject !== void 0 && C.value === "version" ? (l(), i("p", pn, [
            $[6] || ($[6] = t("span", { class: "mail-muted" }, "Subject", -1)),
            $[7] || ($[7] = Z()),
            t("span", hn, p(e.revision.content.subject), 1)
          ])) : V("", !0),
          C.value === "version" ? (l(), i("div", gn, [
            (l(), O(a(n), {
              key: v.value,
              "model-value": T.value,
              label: w.value + (v.value === "html" ? ", HTML" : ", plain text"),
              "read-only": ""
            }, null, 8, ["model-value", "label"]))
          ])) : (l(), O(a(o), {
            key: "diff-" + v.value,
            before: T.value,
            after: _.value,
            "before-label": e.included || e.revision.state === "original" && e.revision.action === "reset" ? "Included version" : "Version " + e.revision.version,
            "after-label": "Current version"
          }, null, 8, ["before", "after", "before-label"]))
        ])) : V("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label", "close-on-escape"]));
  }
}), $n = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, wn = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, _n = {
  key: 2,
  class: "mail-muted",
  role: "status"
}, xn = {
  key: 3,
  class: "mail-history"
}, Cn = { class: "mail-history-head" }, Vn = { class: "mail-history-main" }, Sn = { class: "mail-history-title" }, Tn = { class: "mail-sub" }, jn = {
  key: 0,
  class: "mail-history-note"
}, Rn = {
  key: 0,
  class: "mail-history-actions"
}, Un = {
  key: 4,
  class: "mail-more"
}, Ln = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, In = /* @__PURE__ */ ne({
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
    return (u, n) => (l(), i(K, null, [
      e.error ? (l(), i("div", $n, [
        t("span", null, p(e.error), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: n[0] || (n[0] = (o) => u.$emit("retry"))
        })
      ])) : e.loading && !e.revisions.length ? (l(), i("p", wn, [
        s(a(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        n[2] || (n[2] = Z("Loading history…", -1))
      ])) : e.revisions.length ? (l(), i("ol", xn, [
        (l(!0), i(K, null, me(e.revisions, (o) => (l(), i("li", {
          key: o.seq,
          class: "mail-history-row"
        }, [
          t("div", Cn, [
            t("div", Vn, [
              t("span", Sn, [
                Z(" Version " + p(o.version) + " · " + p(a(wa)[o.action]) + p(o.restored_from ? " from version " + o.restored_from : "") + " ", 1),
                o.version === e.resource.revision ? (l(), O(a(Ue), {
                  key: 0,
                  severity: "success",
                  value: "Current",
                  class: "kx-tag-sm"
                })) : V("", !0)
              ]),
              t("span", Tn, p(a(Te)(o.author_label, o.author)) + " · " + p(a(Ye)(o.created_at)), 1),
              o.note ? (l(), i("span", jn, p(o.note), 1)) : V("", !0)
            ]),
            a(Qa)(o) ? (l(), i("div", Rn, [
              s(a(D), {
                label: "Show this version",
                disabled: e.busy !== void 0,
                severity: "secondary",
                text: "",
                size: "small",
                onClick: (f) => u.$emit("show", o)
              }, {
                icon: N(() => [
                  s(a(P), {
                    icon: "tabler:eye",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "onClick"]),
              o.version !== e.resource.revision ? (l(), O(a(D), {
                key: 0,
                label: "Restore",
                severity: "secondary",
                outlined: "",
                size: "small",
                loading: e.busy === o.seq,
                disabled: e.busy !== void 0,
                onClick: (f) => u.$emit("restore", o)
              }, {
                icon: N(() => [
                  s(a(P), {
                    icon: "tabler:restore",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["loading", "disabled", "onClick"])) : V("", !0)
            ])) : V("", !0)
          ])
        ]))), 128))
      ])) : (l(), i("p", _n, p(e.resource.title) + " has not been changed yet. Each saved change is kept here, newest first. ", 1)),
      e.more && e.revisions.length ? (l(), i("div", Un, [
        e.moreError ? (l(), i("span", Ln, p(e.moreError), 1)) : V("", !0),
        s(a(D), {
          label: e.moreError ? "Retry" : "Show older versions",
          severity: "secondary",
          outlined: "",
          loading: e.loading,
          onClick: n[1] || (n[1] = (o) => u.$emit("more"))
        }, null, 8, ["label", "loading"])
      ])) : V("", !0)
    ], 64));
  }
});
function An(e, u, n, o) {
  const f = o?.used_by?.messages?.length ?? 0, d = o?.used_by?.recent_senders?.find((k) => k.origin);
  return {
    content: {
      message: { title: "Message", description: "What recipients read." + (d?.origin ? ` Sent recently by “${oa(d.origin)}”.` : "") },
      base: { title: "Layout", description: f ? `The frame around the ${he(f, "message")} that ${f === 1 ? "uses" : "use"} ${n}.` : `The frame around messages that use ${n}.` },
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
function En(e) {
  return e?.state !== "customized" ? "" : `Customized by ${Te(e.author_label, e.author)} ${Ml(e.updated_at)} from the version included with ${e.origin_label}.`;
}
function Nn(e) {
  if (!e?.original) return;
  const { kind: u, name: n, title: o, description: f } = e;
  return {
    kind: u,
    name: n,
    seq: 0,
    version: 0,
    action: "reset",
    state: "original",
    author: "",
    created_at: 0,
    content: { kind: u, name: n, title: o, description: f, ...e.original }
  };
}
function Mn(e) {
  const u = ke([]), n = y(!1), o = y(""), f = y(""), d = y(), C = _e();
  async function v() {
    const x = C();
    n.value = !0;
    try {
      const r = await ie.history(e.value);
      if (!x()) return;
      u.value = r.items, d.value = r.next_cursor, o.value = f.value = "";
    } catch (r) {
      if (!x()) return;
      o.value = ra(r) ? "" : se(r, "History could not be loaded.");
    } finally {
      x() && (n.value = !1);
    }
  }
  async function k() {
    const x = d.value;
    if (!x || n.value) return;
    const r = C();
    n.value = !0;
    try {
      const w = await ie.history(e.value, x);
      if (!r()) return;
      const T = new Set(u.value.map((_) => _.seq));
      u.value = [...u.value, ...w.items.filter((_) => !T.has(_.seq))], d.value = w.next_cursor, f.value = "";
    } catch (w) {
      r() && (f.value = se(w, "Older versions could not be loaded."));
    } finally {
      r() && (n.value = !1);
    }
  }
  return { revisions: u, historyLoading: n, historyError: o, historyMoreError: f, historyCursor: d, loadHistory: v, loadOlderHistory: k };
}
const Pn = { class: "kx-modal-head-icon mail-head-warn" }, zn = { class: "kx-modal-head-text" }, On = { class: "kx-modal-head-title" }, Dn = { class: "mail-dialog-text" }, qn = {
  key: 0,
  class: "mail-list"
}, cl = /* @__PURE__ */ ne({
  __name: "RefusalDialog",
  props: {
    refusal: {}
  },
  emits: ["close"],
  setup(e, { emit: u }) {
    const n = e;
    we(() => !!n.refusal);
    const o = u, f = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    function d(C) {
      o("close"), C();
    }
    return (C, v) => (l(), O(a(Ve), {
      visible: !!e.refusal,
      modal: "",
      draggable: !1,
      closable: !1,
      "close-on-escape": "",
      class: "mail-dialog",
      pt: f,
      role: "alertdialog",
      "aria-label": e.refusal?.header,
      "onUpdate:visible": v[1] || (v[1] = (k) => {
        k || o("close");
      })
    }, {
      header: N(() => [
        t("span", Pn, [
          s(a(P), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          })
        ]),
        t("span", zn, [
          t("span", On, p(e.refusal?.header), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Close",
          autofocus: "",
          onClick: v[0] || (v[0] = (k) => o("close"))
        })
      ]),
      default: N(() => [
        t("p", Dn, p(e.refusal?.message), 1),
        e.refusal?.links.length ? (l(), i("ul", qn, [
          (l(!0), i(K, null, me(e.refusal.links, (k) => (l(), i("li", {
            key: k.label
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (x) => d(k.open)
            }, {
              default: N(() => [
                s(a(P), {
                  icon: k.icon ?? "tabler:mail",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                t("span", null, p(k.label), 1)
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : V("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label"]));
  }
}), Bn = { class: "mail-stack" }, Hn = {
  key: 0,
  class: "mail-group",
  "aria-labelledby": "used-by-messages"
}, Fn = {
  key: 0,
  class: "mail-muted"
}, Jn = {
  key: 1,
  class: "mail-list"
}, Wn = { key: 1 }, Kn = {
  key: 1,
  class: "mail-group",
  "aria-labelledby": "used-by-recent"
}, Yn = { class: "mail-group-head" }, Gn = {
  key: 0,
  class: "mail-muted"
}, Zn = {
  key: 1,
  class: "mail-list"
}, Qn = { class: "mail-list-main" }, Xn = {
  key: 0,
  class: "mail-sub"
}, eo = { class: "mail-muted" }, ao = /* @__PURE__ */ ne({
  __name: "UsedBy",
  props: {
    resource: {}
  },
  setup(e) {
    const u = e, { library: n, go: o, capabilities: f } = pe(), d = B(() => (u.resource.used_by?.messages ?? []).map((v) => ({
      name: v,
      title: n.title("message", v)
    }))), C = B(() => u.resource.used_by?.recent_senders ?? []);
    return (v, k) => (l(), i("div", Bn, [
      e.resource.kind === "base" || e.resource.kind === "asset" ? (l(), i("section", Hn, [
        k[1] || (k[1] = t("h2", {
          id: "used-by-messages",
          class: "mail-label"
        }, "Messages", -1)),
        d.value.length ? (l(), i("ul", Jn, [
          (l(!0), i(K, null, me(d.value, (x) => (l(), i("li", {
            key: x.name
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (r) => a(o)({ name: "resource", kind: "message", resource: x.name, section: "content" })
            }, {
              default: N(() => [
                s(a(P), {
                  icon: a(ye).message,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                x.title === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i("span", Wn, p(x.title), 1))
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : (l(), i("p", Fn, "No messages " + p(e.resource.kind === "asset" ? "show" : "use") + " " + p(e.resource.title) + ".", 1))
      ])) : e.resource.kind === "message" ? (l(), i("section", Kn, [
        t("div", Yn, [
          k[2] || (k[2] = t("h2", {
            id: "used-by-recent",
            class: "mail-label"
          }, "Sent in the last 30 days", -1)),
          a(f)?.administer_delivery ? (l(), O(a(D), {
            key: 0,
            link: "",
            size: "small",
            class: "mail-inline-link",
            label: "Open in Activity",
            onClick: k[0] || (k[0] = (x) => a(o)({ name: "activity", template: e.resource.name }))
          })) : V("", !0)
        ]),
        C.value.length ? (l(), i("ul", Zn, [
          (l(!0), i(K, null, me(C.value, (x) => (l(), i("li", {
            key: x.sender + (x.origin?.id ?? ""),
            class: "mail-list-row"
          }, [
            s(a(P), {
              icon: x.origin ? "tabler:bolt" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            t("span", Qn, [
              t("span", null, p(a(Te)(x.sender_label, x.sender)), 1),
              x.origin ? (l(), i("span", Xn, p(a(oa)(x.origin)), 1)) : V("", !0)
            ]),
            t("span", eo, p(a(he)(x.count, "message")), 1)
          ]))), 128))
        ])) : (l(), i("p", Gn, "Nobody has sent " + p(e.resource.title) + " recently.", 1))
      ])) : V("", !0)
    ]));
  }
}), lo = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, to = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, so = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, io = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, no = {
  key: 1,
  class: "mail-muted mail-blocked",
  role: "status"
}, oo = {
  key: 2,
  class: "mail-muted mail-blocked",
  role: "status"
}, ro = {
  key: 3,
  class: "kx-notice warn mail-block",
  role: "alert"
}, uo = {
  key: 4,
  class: "kx-err mail-error",
  role: "alert"
}, co = {
  key: 5,
  class: "kx-notice info mail-block",
  role: "status"
}, vo = {
  key: 6,
  class: "kx-notice mail-customized"
}, mo = { class: "mail-customized-text" }, fo = { class: "mail-editor-layout" }, bo = /* @__PURE__ */ ne({
  __name: "ResourcePage",
  props: {
    kind: {},
    name: {},
    section: {}
  },
  setup(e) {
    const u = e, { library: n, capabilities: o, delivery: f, go: d, create: C, setDirty: v, setTitle: k } = pe(), x = B(() => ({ kind: u.kind, name: u.name })), r = ke(), w = y(), T = y(!0), _ = y(!1), S = y(!1), R = y(""), $ = y(), g = _e(), c = B(() => !!w.value && !!r.value && !Rs(w.value, r.value));
    X(c, (W) => v(W), { immediate: !0 }), sa(() => v(!1));
    async function j(W = {}) {
      const F = g();
      try {
        const Q = await ie.get(x.value);
        if (!F()) return;
        const ue = W.keepDraft && c.value;
        if (ue && r.value && Q.revision !== r.value.revision) {
          $.value = { revision: Q.revision, by: Te(Q.author_label, Q.author) || "Someone" };
          return;
        }
        r.value = Q, ue || (w.value = xe(Q), M.value = void 0), k(Q.title), $.value = void 0, _.value = S.value = !1, R.value = "";
      } catch (Q) {
        if (!F()) return;
        _.value = ra(Q), S.value = Ke(Q), R.value = _.value || S.value ? "" : se(Q, "This resource could not be loaded."), _.value && (r.value = void 0, w.value = void 0);
      } finally {
        F() && (T.value = !1);
      }
    }
    const M = y(), { revisions: J, historyLoading: ee, historyError: ae, historyMoreError: q, historyCursor: U, loadHistory: b, loadOlderHistory: I } = Mn(x);
    async function h() {
      await Promise.all([j({ keepDraft: !0 }), b()]);
    }
    We(h), Le("mail.library", () => {
      h();
    });
    const m = y(), L = y(""), le = y(!1), oe = y(""), te = y(), E = B(() => r.value?.title ?? u.name), A = B(() => An(u.kind, u.section, E.value, r.value)), Y = B(() => En(r.value)), z = B(() => Nn(r.value)), H = y(), G = y(), re = y(!1), je = B(() => G.value ?? H.value);
    X(() => JSON.stringify(w.value), () => {
      G.value = void 0;
    });
    const fl = B(() => !!je.value || re.value || !!$.value), ja = B(() => $.value ? "Discard your changes to load the newer version first." : re.value ? "Fix the variables first." : je.value ? "Fix the error first." : ""), Ra = y(!1);
    function da(W, F) {
      Ra.value = ["invalid_config", "from_name_invalid"].includes($e(W) ?? ""), le.value = ["mail_revision_conflict", "mail_preview_stale"].includes($e(W) ?? ""), le.value && h(), L.value = se(W, F);
    }
    function Ua() {
      if (!r.value) return;
      const W = !!$.value;
      w.value = xe(r.value), $.value = void 0, G.value = void 0, M.value = void 0, W && j();
    }
    const Ie = y(!1), Ze = y(""), Qe = y();
    function bl() {
      Ze.value = "", Qe.value = void 0, Ie.value = !0;
    }
    async function yl(W) {
      const F = r.value, Q = w.value;
      if (!(!F || !Q || m.value !== void 0)) {
        m.value = "save", Ze.value = L.value = oe.value = "", Qe.value = void 0;
        try {
          const ue = M.value, de = ue && JSON.stringify(Q) === JSON.stringify({ ...xe(ue.content), kind: F.kind, name: F.name }), Re = de ? await ie.restore(x.value, ue.seq, F.revision, W || void 0) : await ie.update(Q, F.revision, W || void 0);
          r.value = { ...F, ...Re }, w.value = xe(r.value), Ie.value = !1, oe.value = de ? `Version ${ue.version} from ${Ye(ue.created_at)} is now in effect.` : `Saved ${Re.title}.${u.kind === "message" ? "" : " Every message that uses it has the change."}`, M.value = void 0, await h();
        } catch (ue) {
          const de = Je(ue), Re = de?.resource?.kind === Q.kind && de.resource.name === Q.name;
          de?.dependents?.length && !Re ? Qe.value = { names: de.dependents, reason: de.reasons?.[0]?.message ?? de.message } : de ? (G.value = de, Ie.value = !1) : ["mail_revision_conflict", "mail_preview_stale"].includes($e(ue) ?? "") ? (Ie.value = !1, await j({ keepDraft: !0 })) : Ze.value = se(ue, `${Q.title} could not be saved.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    async function pl() {
      const W = r.value;
      if (!(!W || m.value !== void 0)) {
        m.value = "test", L.value = oe.value = "";
        try {
          await ie.sendTest(W.name), oe.value = o.value?.administer_delivery ? "The test is queued for delivery to you with the sample values. Activity shows when it is delivered." : "The test is queued for delivery to you with the sample values.";
        } catch (F) {
          da(F, "The test could not be sent.");
        } finally {
          m.value = void 0;
        }
      }
    }
    const Xe = B(() => c.value ? "Save your changes to send a test." : o.value?.send ? f.value && !f.value.configured ? "Mail delivery is not set up yet, so a test cannot be sent." : "" : "Ask an administrator for permission to send mail.");
    async function La() {
      const W = r.value;
      if (!(!W || m.value !== void 0 || !await Me.confirm({
        header: `Reset ${W.title} to the original?`,
        message: `Your changes are replaced by the version included with ${W.origin_label}. They stay in History, so you can restore them.`,
        acceptLabel: "Reset to original",
        rejectLabel: "Cancel"
      }))) {
        m.value = "reset", L.value = oe.value = "", le.value = !1;
        try {
          r.value = await ie.reset(x.value, W.revision), w.value = xe(r.value), oe.value = `${W.title} is back to the original. Your changes are in History.`, await h();
        } catch (Q) {
          da(Q, `${W.title} could not be reset.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    const Oe = y(), Ia = y(!1), Aa = y(!1);
    function Ea(W, F = !1, Q = !1) {
      Ia.value = F, Aa.value = Q, Oe.value = W;
    }
    async function Na(W) {
      const F = x.value;
      m.value = W.seq, L.value = "";
      try {
        const Q = await ie.revision(F, W.seq);
        if (x.value.kind === F.kind && x.value.name === F.name) return Q;
      } catch (Q) {
        x.value.kind === F.kind && x.value.name === F.name && (L.value = se(Q, "This version could not be loaded."));
      } finally {
        m.value === W.seq && (m.value = void 0);
      }
    }
    async function hl(W) {
      const F = await Na(W);
      F && Ea(F);
    }
    async function Ma(W) {
      const F = r.value;
      if (!F || m.value !== void 0 || c.value && !await Me.confirm({
        header: `Replace your unsaved changes with version ${W.version}?`,
        message: "Your unsaved changes to this resource are discarded. The saved version stays as it is until you save.",
        acceptLabel: "Load this version",
        rejectLabel: "Keep my changes"
      })) return;
      const Q = "content" in W ? W : await Na(W);
      if (!Q) return;
      w.value = { ...xe(Q.content), kind: F.kind, name: F.name }, M.value = Q, Oe.value = void 0, L.value = "";
      const ue = `Version ${Q.version} is loaded as your draft. Review and save to restore it.`;
      u.section === "content" ? oe.value = ue : (ca = ue, d({ name: "resource", kind: u.kind, resource: u.name, section: "content" }));
    }
    function Pa(W, F, Q) {
      const ue = W.kind === "base" ? "use" : "include";
      te.value = {
        header: `${W.title} is in use`,
        get message() {
          const de = F.map((Re) => n.title("message", Re) ?? Re);
          return `${he(F.length, "message")} ${F.length === 1 ? ue + "s" : ue} it: ${de.join(", ")}. Remove it from ${F.length === 1 ? "that message" : "them"} first.`;
        },
        links: F.map((de) => ({ get label() {
          return n.title("message", de) ?? de;
        }, open: () => d({ name: "resource", kind: "message", resource: de, section: "content" }) }))
      };
    }
    async function gl() {
      const W = r.value;
      if (!W || W.state !== "created" || m.value !== void 0) return;
      const F = W.used_by?.messages ?? [];
      if (W.kind === "base" && F.length) {
        Pa(W, F);
        return;
      }
      if (await Me.confirm({
        header: `Delete ${W.title}?`,
        message: W.kind === "base" ? "It is not used anywhere. You can't undo this." : "You can't undo this.",
        acceptLabel: `Delete ${ge[W.kind].toLowerCase()}`,
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) {
        m.value = "delete", L.value = oe.value = "";
        try {
          await ie.remove(x.value, W.revision), v(!1), d({ name: "library", section: ha(u.kind) });
        } catch (ue) {
          const de = Je(ue);
          de?.dependents?.length ? Pa(W, de.dependents) : da(ue, `${W.title} could not be deleted.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    function kl() {
      const W = r.value;
      W && C({ kind: u.kind, from: { kind: W.kind, name: W.name } });
    }
    const $l = B(() => u.kind === "base" ? r.value?.used_by?.messages : void 0), ea = B(() => m.value === "save");
    j(), X(() => u.section, (W) => {
      W === "history" && !J.value.length && b();
    }, { immediate: !0 });
    let ca = "";
    return X(() => u.section, () => {
      oe.value = ca, ca = "", L.value = "";
    }), (W, F) => (l(), i(K, null, [
      _.value ? (l(), O(ua, {
        key: 0,
        icon: "tabler:file-off",
        title: "This resource no longer exists",
        hint: "It was deleted while you were away.",
        cta: "All " + a($a)[e.kind].toLowerCase(),
        "cta-icon": "tabler:table",
        onCta: F[0] || (F[0] = (Q) => a(d)({ name: "library", section: a(ha)(e.kind) }))
      }, null, 8, ["cta"])) : S.value ? (l(), i("p", lo, [
        s(a(P), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        F[11] || (F[11] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : (l(), i(K, { key: 2 }, [
        s(na, {
          title: A.value.title,
          description: A.value.description
        }, ka({ _: 2 }, [
          r.value ? {
            name: "actions",
            fn: N(() => [
              c.value ? (l(), O(Ts, {
                key: 0,
                busy: ea.value,
                "review-disabled": fl.value,
                onDiscard: Ua,
                onReview: bl
              }, null, 8, ["busy", "review-disabled"])) : (l(), i(K, { key: 1 }, [
                e.kind === "message" ? (l(), O(a(D), {
                  key: 0,
                  label: "Send test to me",
                  severity: "secondary",
                  outlined: "",
                  loading: m.value === "test",
                  disabled: !!Xe.value || m.value !== void 0,
                  title: Xe.value || void 0,
                  onClick: pl
                }, {
                  icon: N(() => [
                    s(a(P), {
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
                  onClick: kl
                }, {
                  icon: N(() => [
                    s(a(P), {
                      icon: "tabler:copy",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                r.value.state === "created" ? (l(), O(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: m.value === "delete",
                  disabled: m.value !== void 0,
                  onClick: gl
                }, {
                  icon: N(() => [
                    s(a(P), {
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
        R.value ? (l(), i("div", to, [
          t("span", null, p(R.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: F[1] || (F[1] = (Q) => h())
          })
        ])) : T.value ? (l(), i("p", so, [
          s(a(P), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          Z("Loading " + p(E.value) + "…", 1)
        ])) : V("", !0),
        r.value && w.value ? (l(), i(K, { key: 2 }, [
          $.value ? (l(), i("p", io, [
            s(a(P), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("span", null, [
              Z(p($.value.by) + " saved " + p(r.value.title) + " while you were editing. Discard your changes to load theirs, or compare first. ", 1),
              s(a(D), {
                link: "",
                size: "small",
                class: "mail-inline-link",
                label: "Discard and load",
                onClick: Ua
              })
            ])
          ])) : V("", !0),
          c.value && ja.value && !$.value ? (l(), i("p", no, p(ja.value), 1)) : e.kind === "message" && !c.value && Xe.value ? (l(), i("p", oo, [
            Z(p(Xe.value) + " ", 1),
            a(o)?.administer_delivery && a(f) && !a(f).configured ? (l(), O(a(D), {
              key: 0,
              link: "",
              size: "small",
              class: "mail-inline-link",
              label: "Open delivery settings",
              onClick: F[2] || (F[2] = (Q) => a(fa)(Q.currentTarget, "/system/settings/mail"))
            })) : V("", !0)
          ])) : V("", !0),
          L.value && le.value ? (l(), i("p", ro, [
            s(a(P), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            Z(p(L.value), 1)
          ])) : L.value ? (l(), i("p", uo, [
            t("span", null, p(L.value), 1),
            Ra.value && a(o)?.administer_delivery ? (l(), O(a(D), {
              key: 0,
              label: "Open delivery settings",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: F[3] || (F[3] = (Q) => a(fa)(Q.currentTarget, "/system/settings/mail"))
            })) : V("", !0)
          ])) : V("", !0),
          oe.value ? (l(), i("p", co, [
            s(a(P), {
              icon: "tabler:circle-check",
              "aria-hidden": "true"
            }),
            Z(p(oe.value), 1)
          ])) : V("", !0),
          Y.value && e.section === "content" ? (l(), i("div", vo, [
            s(a(P), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            t("span", mo, [
              Z(p(Y.value), 1),
              c.value ? (l(), i(K, { key: 0 }, [
                Z(" Save or discard your changes to reset it.")
              ], 64)) : V("", !0)
            ]),
            z.value ? (l(), O(a(D), {
              key: 0,
              label: "Compare with original",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: F[4] || (F[4] = (Q) => Ea(z.value, !0, !0))
            }, {
              icon: N(() => [
                s(a(P), {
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
              disabled: m.value !== void 0 || c.value,
              onClick: La
            }, {
              icon: N(() => [
                s(a(P), {
                  icon: "tabler:arrow-back-up",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["loading", "disabled"])
          ])) : V("", !0),
          jl(t("div", fo, [
            s(Bi, {
              draft: w.value,
              problem: je.value,
              disabled: ea.value
            }, null, 8, ["draft", "problem", "disabled"]),
            s(ii, {
              draft: w.value,
              messages: $l.value,
              onProblem: F[5] || (F[5] = (Q) => H.value = Q)
            }, null, 8, ["draft", "messages"])
          ], 512), [
            [Rl, e.section === "content"]
          ]),
          e.section === "variables" ? (l(), O(un, {
            key: 7,
            draft: w.value,
            label: A.value.title,
            problem: je.value,
            disabled: ea.value,
            onInvalid: F[6] || (F[6] = (Q) => re.value = Q)
          }, null, 8, ["draft", "label", "problem", "disabled"])) : e.section === "used-by" ? (l(), O(ao, {
            key: 8,
            resource: r.value
          }, null, 8, ["resource"])) : e.section === "history" ? (l(), O(In, {
            key: 9,
            resource: r.value,
            revisions: a(J),
            loading: a(ee),
            error: a(ae),
            busy: typeof m.value == "number" ? m.value : m.value ? -1 : void 0,
            more: !!a(U),
            "more-error": a(q),
            onShow: hl,
            onRestore: Ma,
            onRetry: a(b),
            onMore: a(I)
          }, null, 8, ["resource", "revisions", "loading", "error", "busy", "more", "more-error", "onRetry", "onMore"])) : V("", !0)
        ], 64)) : V("", !0)
      ], 64)),
      r.value && w.value ? (l(), O(pi, {
        key: 3,
        visible: Ie.value,
        saved: a(xe)(r.value),
        draft: w.value,
        busy: ea.value,
        error: Ze.value,
        dependents: Qe.value,
        "suggested-note": M.value ? `Restore version ${M.value.version}` : void 0,
        onClose: F[7] || (F[7] = (Q) => Ie.value = !1),
        onSave: yl
      }, null, 8, ["visible", "saved", "draft", "busy", "error", "dependents", "suggested-note"])) : V("", !0),
      r.value ? (l(), O(kn, {
        key: 4,
        revision: Oe.value,
        current: r.value,
        compare: Ia.value,
        included: Aa.value,
        busy: typeof m.value == "number" || m.value === "reset",
        onClose: F[8] || (F[8] = (Q) => Oe.value = void 0),
        onRestore: Ma,
        onReset: F[9] || (F[9] = (Q) => {
          Oe.value = void 0, La();
        })
      }, null, 8, ["revision", "current", "compare", "included", "busy"])) : V("", !0),
      s(cl, {
        refusal: te.value,
        onClose: F[10] || (F[10] = (Q) => te.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), Ee = /* @__PURE__ */ new Map();
function yo(e, u) {
  const n = JSON.stringify([e, u]);
  let o = Ee.get(n);
  if (!o) {
    const d = Promise.resolve(Il.get(`/api/v1/mail/library/asset/${encodeURIComponent(e)}/content`, { responseType: "blob" })).then((v) => v.data instanceof Blob ? URL.createObjectURL(v.data) : void 0, () => {
    });
    o = { readers: 0, url: d }, Ee.set(n, o);
    const C = o;
    d.then((v) => {
      !v && Ee.get(n) === C && Ee.delete(n);
    });
  }
  const f = o;
  return f.readers++, {
    url: f.url,
    release() {
      --f.readers > 0 || (Ee.get(n) === f && Ee.delete(n), f.url.then((d) => {
        d && URL.revokeObjectURL(d);
      }));
    }
  };
}
const po = ["src", "alt"], ho = {
  key: 0,
  "aria-hidden": "true"
}, vl = /* @__PURE__ */ ne({
  __name: "AssetTile",
  props: {
    name: {},
    revision: {},
    asset: {},
    large: { type: Boolean },
    alt: {}
  },
  setup(e) {
    const u = e, n = y();
    X(() => [u.name, u.revision], async ([f, d], C, v) => {
      n.value = void 0;
      const k = yo(f, d);
      let x = !0;
      v(() => {
        x = !1, k.release();
      });
      const r = await k.url;
      x && (n.value = r);
    }, { immediate: !0 });
    const o = B(() => u.asset?.content_type?.replace(/^image\//, "").replace("jpeg", "jpg").toUpperCase() ?? "");
    return (f, d) => (l(), i("span", {
      class: ce(["mail-asset-tile", { "mail-asset-tile-large": e.large }])
    }, [
      n.value ? (l(), i("img", {
        key: 0,
        src: n.value,
        alt: e.alt ?? ""
      }, null, 8, po)) : (l(), i(K, { key: 1 }, [
        s(a(P), {
          icon: "tabler:photo",
          "aria-hidden": "true"
        }),
        o.value ? (l(), i("span", ho, p(o.value), 1)) : V("", !0)
      ], 64))
    ], 2));
  }
});
function qe(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function go(e, u) {
  return e;
}
function ko(e, u, n) {
  if (u !== void 0 && !u) return null;
  const o = qe(e) ? e : {}, f = [
    o,
    qe(o.data) ? o.data : null,
    qe(o.payload) ? o.payload : null,
    qe(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const d of f) {
    if (d.event !== "component.meta.changed" && d.event !== "component.deleting" && d.event !== "component.deleted") continue;
    const C = String(d.component_id || ""), v = String(o.topic || d.topic || "");
    if (u === void 0) {
      if (!C && (!v.startsWith("component.") || v === "component.")) continue;
    } else if (C && C !== u || !C && v !== `component.${u}`) continue;
    const k = C || u || v.slice(10);
    return d.event === "component.deleting" && typeof d.deletion_job_id == "string" && d.deletion_job_id ? { event: d.event, component_id: k, deletion_job_id: d.deletion_job_id } : d.event !== "component.meta.changed" ? { event: d.event, component_id: k } : {
      event: "component.meta.changed",
      component_id: k,
      meta: go(qe(d.meta) ? d.meta : {}),
      deleted: Array.isArray(d.deleted) ? d.deleted.map(String) : []
    };
  }
  return null;
}
function $o(e, u, n) {
  const o = ko(e, u);
  return o?.event === "component.meta.changed" ? o : null;
}
function wo(e, u, n) {
  if (!e) return null;
  const o = Al(`component.${e}`, (f) => {
    const d = $o(f, e);
    d && u(d);
  });
  return typeof o == "function" ? o : null;
}
class la extends Error {
}
function _o(e, u) {
  return new Promise((n, o) => {
    let f = null, d = !1, C = !1, v = !1;
    const k = (w) => {
      v || (v = !0, f?.(), u.removeEventListener("abort", x), w ? o(w) : n());
    }, x = () => k(new la("cancelled"));
    if (u.aborted) {
      x();
      return;
    }
    u.addEventListener("abort", x);
    async function r() {
      if (!v) {
        if (d) {
          C = !0;
          return;
        }
        d = !0;
        try {
          const w = await Xa.state(e);
          w.status === "completed" ? k() : w.status === "error" ? k(new la(w.error ?? "")) : f || (f = wo(w.component_id, () => {
            r();
          }), f ? C = !0 : k(new la("")));
        } catch (w) {
          k(w);
        } finally {
          d = !1, C && !v && (C = !1, r());
        }
      }
    }
    r();
  });
}
const xo = { class: "kx-modal-head-icon" }, Co = { class: "kx-modal-head-text" }, Vo = { class: "kx-modal-head-title" }, So = { class: "kx-modal-head-sub" }, To = ["disabled", "inert"], jo = ["for"], Ro = { class: "mail-muted" }, Uo = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Lo = {
  key: 0,
  class: "mail-field"
}, Io = ["for"], Ao = ["for"], Eo = ["id"], No = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Mo = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, Po = 1024 * 1024, ml = /* @__PURE__ */ ne({
  __name: "UploadAsset",
  props: {
    visible: { type: Boolean },
    replace: {}
  },
  emits: ["close", "done"],
  setup(e, { emit: u }) {
    const n = e, o = u, { library: f, go: d } = pe(), C = { file: be(), title: be(), name: be() };
    we(() => n.visible);
    const v = ["image/png", "image/jpeg", "image/gif"], k = y(), x = y(""), r = y(""), w = y(!1), T = y(!1), _ = y();
    let S = new AbortController();
    const R = y(""), $ = y(""), g = y("");
    X(() => n.visible, (q) => {
      if (!q) {
        S.abort();
        return;
      }
      S = new AbortController(), k.value = void 0, x.value = n.replace?.title ?? "", r.value = n.replace?.name ?? "", w.value = !1, R.value = $.value = g.value = "";
    }), X(x, (q) => {
      !n.replace && !w.value && (r.value = el(q));
    });
    function c(q) {
      const U = Array.isArray(q.files) ? q.files[0] : q.files;
      if ($.value = "", k.value = void 0, !!U) {
        if (!v.includes(U.type)) {
          $.value = "Use a PNG, JPEG or GIF image.";
          return;
        }
        if (U.size > Po) {
          $.value = "Images must be 1 MB or smaller.";
          return;
        }
        k.value = U, !n.replace && !x.value && (x.value = U.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
      }
    }
    function j() {
      return g.value = "", n.replace ? !0 : (r.value || (g.value = "Enter a reference."), !g.value);
    }
    async function M() {
      if (T.value || !k.value || !x.value.trim() || !j()) return;
      T.value = !0, R.value = "";
      const q = S;
      try {
        _.value = "upload";
        const U = await Xa.add(k.value), b = { name: r.value, upload_id: U, title: x.value.trim() }, I = () => n.replace ? ie.replaceAsset(b, n.replace.revision) : ie.addAsset(b);
        _.value = "save";
        let h;
        try {
          h = await I();
        } catch (m) {
          if ($e(m) !== "upload_still_processing") throw m;
          _.value = "process", await _o(U, q.signal), _.value = "save", h = await I();
        }
        f.patch("asset", h.name, ol(h)), o("done", h), o("close"), n.replace || d({ name: "library", section: "assets", asset: h.name });
      } catch (U) {
        if (q.signal.aborted) return;
        U instanceof la ? R.value = "The image could not be processed. Try another file, or upload it again." : $e(U) === "mail_revision_conflict" && !n.replace ? g.value = `An image named ${r.value} already exists. Choose another name or replace ${r.value}.` : $e(U) === "invalid_mail_resource" && !n.replace ? g.value = al : R.value = se(U, "The image could not be uploaded.");
      } finally {
        T.value = !1, _.value = void 0;
      }
    }
    const J = B(() => _.value === "upload" ? "Uploading the image…" : _.value === "process" ? "Processing the image…" : _.value === "save" ? "Adding it to the library…" : ""), ee = B(() => n.replace ? `Replace ${n.replace.title}` : "Upload image"), ae = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (q, U) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !T.value || _.value === "process",
      "close-on-escape": !T.value || _.value === "process",
      class: "mail-dialog",
      pt: ae,
      "aria-label": ee.value,
      "onUpdate:visible": U[4] || (U[4] = (b) => {
        b || o("close");
      })
    }, {
      header: N(() => [
        t("span", xo, [
          s(a(P), {
            icon: "tabler:photo-up",
            "aria-hidden": "true"
          })
        ]),
        t("span", Co, [
          t("span", Vo, p(ee.value), 1),
          t("span", So, p(e.replace ? "Every template that shows it changes at once." : "PNG, JPEG or GIF, up to 1 MB."), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: T.value && _.value !== "process",
          onClick: U[3] || (U[3] = (b) => o("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: e.replace ? "Replace image" : "Upload image",
          type: "submit",
          form: "mail-upload",
          loading: T.value,
          disabled: !k.value || !e.replace && !x.value.trim()
        }, null, 8, ["label", "loading", "disabled"])
      ]),
      default: N(() => [
        t("form", {
          id: "mail-upload",
          class: "mail-form",
          onSubmit: Se(M, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: T.value,
            inert: T.value || void 0
          }, [
            t("div", {
              class: ce(["mail-field", { "mail-field-invalid": $.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: C.file
              }, "Image", 8, jo),
              s(a(Wl), {
                mode: "basic",
                auto: !1,
                "custom-upload": "",
                accept: "image/png,image/jpeg,image/gif",
                "choose-label": k.value ? "Choose another file" : "Choose file",
                class: "mail-file-row",
                pt: { input: { id: C.file, "aria-label": "Image file" } },
                onSelect: c
              }, {
                chooseicon: N(() => [
                  s(a(P), {
                    icon: "tabler:file-upload",
                    "aria-hidden": "true"
                  })
                ]),
                filelabel: N(() => [
                  t("span", Ro, p(k.value ? `${k.value.name} · ${a(ia)(k.value.size)}` : "No file chosen"), 1)
                ]),
                _: 1
              }, 8, ["choose-label", "pt"]),
              $.value ? (l(), i("small", Uo, p($.value), 1)) : V("", !0)
            ], 2),
            e.replace ? V("", !0) : (l(), i("div", Lo, [
              t("label", {
                class: "mail-field-label",
                for: C.title
              }, "Name", 8, Io),
              s(a(ve), {
                id: C.title,
                modelValue: x.value,
                "onUpdate:modelValue": U[0] || (U[0] = (b) => x.value = b)
              }, null, 8, ["id", "modelValue"])
            ])),
            e.replace ? V("", !0) : (l(), i("div", {
              key: 1,
              class: ce(["mail-field", { "mail-field-invalid": g.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: C.name
              }, "Reference", 8, Ao),
              s(a(ve), {
                id: C.name,
                modelValue: r.value,
                "onUpdate:modelValue": U[1] || (U[1] = (b) => r.value = b),
                class: "mail-mono-input",
                invalid: !!g.value,
                "aria-describedby": C.name + "-hint",
                onInput: U[2] || (U[2] = (b) => w.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: C.name + "-hint",
                class: ce(g.value ? "mail-field-error" : "mail-field-hint")
              }, p(g.value || "Templates show it with this name. It cannot change later."), 11, Eo)
            ], 2))
          ], 8, To),
          J.value ? (l(), i("p", No, [
            s(a(P), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            Z(p(J.value), 1)
          ])) : V("", !0),
          R.value ? (l(), i("p", Mo, p(R.value), 1)) : V("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), zo = { class: "mail-drawer-head" }, Oo = { class: "mail-drawer-title" }, Do = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, qo = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Bo = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Ho = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Fo = {
  key: 1,
  class: "kx-notice info mail-block",
  role: "status"
}, Jo = { class: "mail-asset-actions" }, Wo = { class: "mail-asset-hero" }, Ko = { class: "mail-facts mail-card" }, Yo = { class: "mail-reference" }, Go = { class: "mail-mono-block" }, Zo = {
  class: "mail-group",
  "aria-labelledby": "asset-shown"
}, Qo = {
  key: 0,
  class: "mail-muted"
}, Xo = { class: "mail-list" }, er = { key: 1 }, ar = {
  key: 0,
  class: "mail-asset-context"
}, lr = ["srcdoc", "title"], tr = {
  class: "mail-group",
  "aria-labelledby": "asset-history"
}, sr = {
  key: 0,
  class: "mail-muted"
}, ir = {
  key: 1,
  class: "mail-history"
}, nr = { class: "mail-history-head" }, or = { class: "mail-history-main" }, rr = { class: "mail-history-title" }, ur = { class: "mail-sub" }, dr = {
  key: 2,
  class: "mail-more"
}, cr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, vr = /* @__PURE__ */ ne({
  __name: "AssetDrawer",
  props: {
    name: {}
  },
  emits: ["close"],
  setup(e, { emit: u }) {
    const n = e, o = u, { library: f, go: d } = pe();
    we(() => !!n.name);
    const C = y();
    X(() => !!n.name, (te) => {
      te && He(() => C.value?.focus());
    }, { immediate: !0 });
    const v = ke(), k = ke([]), x = ke(), r = y(""), w = y(!1), T = y(!1), _ = y(""), S = y(""), R = y(""), $ = y(), g = y(!1), c = y(!1), j = y(!1), M = y(), J = _e(), ee = y(), ae = y(!1), q = y("");
    async function U() {
      const te = n.name, E = ee.value;
      if (!(!te || !E || ae.value)) {
        ae.value = !0;
        try {
          const A = await ie.history({ kind: "asset", name: te }, E);
          if (n.name !== te) return;
          const Y = new Set(k.value.map((z) => z.seq));
          k.value = [...k.value, ...A.items.filter((z) => !Y.has(z.seq))], ee.value = A.next_cursor, q.value = "";
        } catch (A) {
          q.value = se(A, "Older versions could not be loaded.");
        } finally {
          ae.value = !1;
        }
      }
    }
    async function b() {
      const te = n.name, E = J();
      if (!te) {
        v.value = void 0;
        return;
      }
      w.value = !0;
      try {
        const [A, Y] = await Promise.all([ie.get({ kind: "asset", name: te }), ie.history({ kind: "asset", name: te })]);
        if (!E()) return;
        v.value = A, k.value = Y.items, ee.value = Y.next_cursor, T.value = !1, _.value = "";
        const z = A.used_by?.messages?.[0];
        r.value = z ?? "";
        const H = z ? await ie.preview(z, []) : void 0;
        E() && (x.value = H);
      } catch (A) {
        if (!E()) return;
        T.value = ra(A), _.value = T.value ? "" : se(A, "This image could not be loaded.");
      } finally {
        E() && (w.value = !1);
      }
    }
    X(() => n.name, () => {
      g.value = c.value = !1, R.value = S.value = "", b();
    }, { immediate: !0 }), Le("mail.library", () => {
      n.name && b();
    });
    const I = B(() => (v.value?.used_by?.messages ?? []).map((te) => ({ name: te, title: f.title("message", te) })));
    async function h() {
      if (v.value)
        try {
          await navigator.clipboard.writeText(window.location.href), c.value = !0;
        } catch {
          c.value = !1;
        }
    }
    const m = B(() => v.value ? dl(v.value.name) : "");
    async function L() {
      try {
        await navigator.clipboard.writeText(m.value), g.value = !0;
      } catch {
        g.value = !1;
      }
    }
    async function le(te, E) {
      const A = v.value;
      if (!A || $.value !== void 0) return;
      if (te === "delete" && I.value.length) {
        M.value = {
          header: `${A.title} is in use`,
          message: `${he(I.value.length, "message")} ${I.value.length === 1 ? "shows" : "show"} it: ${I.value.map((z) => z.title ?? z.name).join(", ")}. Remove it from ${I.value.length === 1 ? "that message" : "them"} first.`,
          links: I.value.map((z) => ({ label: z.title ?? z.name, open: () => d({ name: "resource", kind: "message", resource: z.name, section: "content" }) }))
        };
        return;
      }
      const Y = {
        reset: { header: `Reset ${A.title} to the original?`, message: `The image included with ${A.origin_label} is shown again everywhere. Your image stays in History.`, accept: "Reset to original" },
        delete: { header: `Delete ${A.title}?`, message: "No message shows it. You can't undo this.", accept: "Delete image" },
        restore: { header: `Restore version ${E?.version} of ${A.title}?`, message: "Every template that shows it changes at once. The current image stays in History.", accept: "Restore this version" }
      }[te];
      if (await Me.confirm({ header: Y.header, message: Y.message, acceptLabel: Y.accept, rejectLabel: "Cancel", ...te === "delete" ? { acceptClass: "p-button-danger" } : {} })) {
        $.value = E ? E.seq : te, S.value = R.value = "";
        try {
          if (te === "delete") {
            await ie.remove({ kind: "asset", name: A.name }, A.revision), o("close");
            return;
          }
          v.value = te === "reset" ? await ie.reset({ kind: "asset", name: A.name }, A.revision) : await ie.restore({ kind: "asset", name: A.name }, E.seq, A.revision), R.value = te === "reset" ? `${A.title} is back to the original.` : `Version ${E.version} is shown again everywhere.`, await b();
        } catch (z) {
          const H = Je(z);
          if (H?.dependents?.length || H?.references?.length) {
            const G = [...(H.references ?? []).filter((re) => re.kind !== "asset")];
            for (const re of H.dependents ?? []) G.some((je) => je.kind === "message" && je.name === re) || G.push({ kind: "message", name: re });
            M.value = {
              header: `${A.title} is in use`,
              message: `${he(G.length, "template")} ${G.length === 1 ? "names" : "name"} ${A.title}, in the current version or one kept in History. Remove it from ${G.length === 1 ? "that template" : "them"} first.`,
              links: G.map((re) => ({
                get label() {
                  return f.title(re.kind, re.name) ?? re.name;
                },
                icon: ye[re.kind],
                open: () => d(re.kind === "asset" ? { name: "library", section: "assets", asset: re.name } : { name: "resource", kind: re.kind, resource: re.name, section: "content" })
              }))
            };
          } else
            S.value = $e(z) === "mail_revision_conflict" ? "Someone changed this image while you were looking at it. The latest version is shown now; try again." : se(z, "The image could not be changed."), $e(z) === "mail_revision_conflict" && b();
        } finally {
          $.value = void 0;
        }
      }
    }
    const oe = B(() => x.value?.html ? Sa(x.value.html, x.value.inline_assets) : "");
    return (te, E) => (l(), i(K, null, [
      s(a(sl), {
        visible: !!e.name,
        position: "right",
        modal: !0,
        dismissable: $.value === void 0,
        "show-close-icon": !1,
        class: "mail-drawer",
        pt: { root: { style: "width: min(560px, 92vw)" } },
        "aria-label": "Image details",
        "onUpdate:visible": E[5] || (E[5] = (A) => {
          A || o("close");
        })
      }, {
        default: N(() => [
          t("div", {
            ref_key: "drawer",
            ref: C,
            class: "mail-drawer-body",
            tabindex: "-1"
          }, [
            t("header", zo, [
              t("div", Oo, [
                v.value?.state === "customized" ? (l(), O(a(Ue), {
                  key: 0,
                  severity: "info",
                  value: "Replaced",
                  class: "kx-tag-sm"
                })) : V("", !0),
                t("h2", null, p(v.value?.title ?? "Image"), 1)
              ]),
              s(a(D), {
                text: "",
                severity: "secondary",
                disabled: !v.value,
                "aria-label": c.value ? "Link copied" : "Copy link",
                title: c.value ? "Link copied" : "Copy link",
                onClick: h
              }, {
                icon: N(() => [
                  s(a(P), {
                    icon: c.value ? "tabler:check" : "tabler:link",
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
                disabled: $.value !== void 0,
                onClick: E[0] || (E[0] = (A) => o("close"))
              }, {
                icon: N(() => [
                  s(a(P), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            w.value && !v.value ? (l(), i("p", Do, [
              s(a(P), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              E[9] || (E[9] = Z("Loading image…", -1))
            ])) : T.value ? (l(), i("p", qo, [
              s(a(P), {
                icon: "tabler:photo-off",
                "aria-hidden": "true"
              }),
              E[10] || (E[10] = Z("This image no longer exists. It was deleted while you were away.", -1))
            ])) : _.value ? (l(), i("div", Bo, [
              t("span", null, p(_.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: E[1] || (E[1] = (A) => b())
              })
            ])) : V("", !0),
            v.value ? (l(), i(K, { key: 3 }, [
              S.value ? (l(), i("p", Ho, [
                s(a(P), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                Z(p(S.value), 1)
              ])) : V("", !0),
              R.value ? (l(), i("p", Fo, [
                s(a(P), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                Z(p(R.value), 1)
              ])) : V("", !0),
              t("div", Jo, [
                s(a(D), {
                  label: "Replace",
                  disabled: $.value !== void 0,
                  onClick: E[2] || (E[2] = (A) => j.value = !0)
                }, {
                  icon: N(() => [
                    s(a(P), {
                      icon: "tabler:replace",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                v.value.state === "customized" ? (l(), O(a(D), {
                  key: 0,
                  label: "Reset to original",
                  severity: "secondary",
                  outlined: "",
                  loading: $.value === "reset",
                  disabled: $.value !== void 0,
                  onClick: E[3] || (E[3] = (A) => le("reset"))
                }, {
                  icon: N(() => [
                    s(a(P), {
                      icon: "tabler:arrow-back-up",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : V("", !0),
                v.value.state === "created" ? (l(), O(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: $.value === "delete",
                  disabled: $.value !== void 0,
                  onClick: E[4] || (E[4] = (A) => le("delete"))
                }, {
                  icon: N(() => [
                    s(a(P), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : V("", !0)
              ]),
              t("div", Wo, [
                s(vl, {
                  name: v.value.name,
                  revision: v.value.revision,
                  asset: v.value.asset,
                  large: "",
                  alt: v.value.title
                }, null, 8, ["name", "revision", "asset", "alt"])
              ]),
              t("dl", Ko, [
                E[11] || (E[11] = t("dt", null, "Reference", -1)),
                t("dd", Yo, [
                  t("span", Go, p(m.value), 1),
                  s(a(D), {
                    text: "",
                    severity: "secondary",
                    size: "small",
                    "aria-label": g.value ? "Reference copied" : "Copy reference",
                    title: g.value ? "Reference copied" : "Copy reference",
                    onClick: L
                  }, {
                    icon: N(() => [
                      s(a(P), {
                        icon: g.value ? "tabler:check" : "tabler:copy",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "title"])
                ]),
                E[12] || (E[12] = t("dt", null, "File", -1)),
                t("dd", null, p(v.value.asset?.filename) + " · " + p(a(ia)(v.value.asset?.size)), 1),
                E[13] || (E[13] = t("dt", null, "Source", -1)),
                t("dd", null, [
                  s(Ta, { resource: v.value }, null, 8, ["resource"])
                ])
              ]),
              t("section", Zo, [
                E[14] || (E[14] = t("h3", {
                  id: "asset-shown",
                  class: "mail-label"
                }, "Shown in", -1)),
                I.value.length ? (l(), i(K, { key: 1 }, [
                  t("ul", Xo, [
                    (l(!0), i(K, null, me(I.value, (A) => (l(), i("li", {
                      key: A.name
                    }, [
                      s(a(D), {
                        text: "",
                        severity: "secondary",
                        class: "mail-row-link",
                        onClick: (Y) => a(d)({ name: "resource", kind: "message", resource: A.name, section: "content" })
                      }, {
                        default: N(() => [
                          s(a(P), {
                            icon: a(ye).message,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          A.title === void 0 ? (l(), O(a(ze), {
                            key: 0,
                            width: "8rem",
                            height: "1rem"
                          })) : (l(), i("span", er, p(A.title), 1))
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]))), 128))
                  ]),
                  oe.value ? (l(), i("div", ar, [
                    t("iframe", {
                      sandbox: "",
                      srcdoc: oe.value,
                      title: "How " + v.value.title + " looks in " + (a(f).title("message", r.value) ?? "")
                    }, null, 8, lr)
                  ])) : V("", !0)
                ], 64)) : (l(), i("p", Qo, "No message shows " + p(v.value.title) + " with its sample values.", 1))
              ]),
              t("section", tr, [
                E[15] || (E[15] = t("h3", {
                  id: "asset-history",
                  class: "mail-label"
                }, "History", -1)),
                k.value.length ? (l(), i("ol", ir, [
                  (l(!0), i(K, null, me(k.value, (A) => (l(), i("li", {
                    key: A.seq,
                    class: "mail-history-row"
                  }, [
                    t("div", nr, [
                      t("div", or, [
                        t("span", rr, [
                          Z("Version " + p(A.version) + " · " + p(a(wa)[A.action]) + " ", 1),
                          A.version === v.value.revision ? (l(), O(a(Ue), {
                            key: 0,
                            severity: "success",
                            value: "Current",
                            class: "kx-tag-sm"
                          })) : V("", !0)
                        ]),
                        t("span", ur, p(a(Te)(A.author_label, A.author)) + " · " + p(a(Ye)(A.created_at)), 1)
                      ]),
                      a(Qa)(A) && A.version !== v.value.revision ? (l(), O(a(D), {
                        key: 0,
                        label: "Restore",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        loading: $.value === A.seq,
                        disabled: $.value !== void 0,
                        onClick: (Y) => le("restore", A)
                      }, {
                        icon: N(() => [
                          s(a(P), {
                            icon: "tabler:restore",
                            "aria-hidden": "true"
                          })
                        ]),
                        _: 1
                      }, 8, ["loading", "disabled", "onClick"])) : V("", !0)
                    ])
                  ]))), 128))
                ])) : (l(), i("p", sr, p(v.value.title) + " has not been replaced.", 1)),
                ee.value ? (l(), i("div", dr, [
                  q.value ? (l(), i("span", cr, p(q.value), 1)) : V("", !0),
                  s(a(D), {
                    label: q.value ? "Retry" : "Show older versions",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    loading: ae.value,
                    onClick: U
                  }, null, 8, ["label", "loading"])
                ])) : V("", !0)
              ])
            ], 64)) : V("", !0)
          ], 512)
        ]),
        _: 1
      }, 8, ["visible", "dismissable"]),
      v.value ? (l(), O(ml, {
        key: 0,
        visible: j.value,
        replace: v.value,
        onClose: E[6] || (E[6] = (A) => j.value = !1),
        onDone: E[7] || (E[7] = (A) => b())
      }, null, 8, ["visible", "replace"])) : V("", !0),
      s(cl, {
        refusal: M.value,
        onClose: E[8] || (E[8] = (A) => M.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), mr = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, fr = {
  key: 1,
  class: "kx-err mail-error",
  role: "alert"
}, br = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, yr = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, pr = { class: "mail-toolbar" }, hr = {
  class: "mail-count",
  role: "status"
}, gr = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, kr = { class: "mail-sub" }, $r = { class: "mail-mono-block" }, wr = { class: "mail-muted" }, _r = { class: "mail-muted" }, xr = {
  key: 2,
  class: "mail-more"
}, Cr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Vr = /* @__PURE__ */ ne({
  __name: "AssetsPage",
  props: {
    asset: {}
  },
  setup(e) {
    const u = e, { go: n, upload: o } = pe(), f = y(""), d = y("");
    let C;
    X(f, (q) => {
      clearTimeout(C), C = setTimeout(() => {
        d.value = q.trim();
      }, 250);
    });
    const v = ke([]), k = y(), x = y(), r = y(!0), w = y(!1), T = y(!1), _ = y(!1), S = y(""), R = y(""), $ = y(""), g = _e();
    async function c(q = !1) {
      const U = g();
      r.value = !0;
      try {
        const b = await ie.page({ kind: "asset", q: d.value || void 0, limit: pa });
        if (!U()) return;
        v.value = b.items, k.value = b.next_cursor, x.value = b.total, S.value = R.value = $.value = "", T.value = !1, w.value = !0;
      } catch (b) {
        if (!U()) return;
        T.value = Ke(b);
        const I = T.value ? "" : se(b, "Images could not be loaded.");
        q && w.value && !T.value ? R.value = I : S.value = I;
      } finally {
        U() && (r.value = !1);
      }
    }
    async function j() {
      if (r.value || !k.value || _.value) return;
      const q = g();
      _.value = !0;
      try {
        const U = await ie.page({ kind: "asset", q: d.value || void 0, limit: pa, cursor: k.value });
        if (!q()) return;
        const b = new Set(v.value.map((I) => I.name));
        v.value = [...v.value, ...U.items.filter((I) => !b.has(I.name))], k.value = U.next_cursor, $.value = "";
      } catch (U) {
        q() && ($.value = se(U, "More images could not be loaded."));
      } finally {
        _.value = !1;
      }
    }
    X(d, () => {
      c();
    }), We(() => c(w.value)), Le("mail.library", () => {
      c(w.value);
    });
    function M(q) {
      const U = q.used_by?.messages;
      return U ? he(U, "message") : "—";
    }
    const J = B(() => {
      const q = x.value ?? v.value.length;
      return v.value.length < q ? `${v.value.length} of ${he(q, "image")}` : he(q, "image");
    });
    function ee(q) {
      const U = q.asset;
      return U ? ia(U.size) : "";
    }
    function ae(q) {
      n({ name: "library", section: "assets", asset: q.name });
    }
    return (q, U) => (l(), i(K, null, [
      s(na, {
        title: "Images",
        description: "Images that templates show inline. Replace one and every template that uses it changes."
      }, {
        actions: N(() => [
          s(a(D), {
            label: "Upload image",
            onClick: U[0] || (U[0] = (b) => a(o)())
          }, {
            icon: N(() => [
              s(a(P), {
                icon: "tabler:upload",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      T.value ? (l(), i("p", mr, [
        s(a(P), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        U[7] || (U[7] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : S.value ? (l(), i("div", fr, [
        t("span", null, p(S.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: U[1] || (U[1] = (b) => c())
        })
      ])) : V("", !0),
      R.value ? (l(), i("div", br, [
        t("span", null, p(R.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: U[2] || (U[2] = (b) => c(!0))
        })
      ])) : r.value && !w.value ? (l(), i("p", yr, [
        s(a(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        U[8] || (U[8] = Z("Loading images…", -1))
      ])) : w.value && !v.value.length && !d.value ? (l(), O(ua, {
        key: 4,
        icon: "tabler:photo",
        title: "No images yet",
        hint: "Upload a logo or picture to show it in email. Replace it later and every template changes.",
        cta: "Upload image",
        "cta-icon": "tabler:upload",
        onCta: U[3] || (U[3] = (b) => a(o)())
      })) : w.value ? (l(), i(K, { key: 5 }, [
        t("div", pr, [
          s(a(xa), { class: "mail-search" }, {
            default: N(() => [
              s(a(Ca), null, {
                default: N(() => [
                  s(a(P), {
                    icon: "tabler:search",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: f.value,
                "onUpdate:modelValue": U[4] || (U[4] = (b) => f.value = b),
                fluid: "",
                type: "search",
                "aria-label": "Search images",
                placeholder: "Search images…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          t("span", hr, p(J.value), 1)
        ]),
        v.value.length ? (l(), O(a(_a), {
          key: 1,
          value: v.value,
          "data-key": "name",
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": "Images" } },
          onRowClick: U[5] || (U[5] = (b) => ae(b.data))
        }, {
          default: N(() => [
            s(a(fe), {
              header: "Image",
              "header-class": "mail-col-thumb",
              "body-class": "mail-col-thumb"
            }, {
              body: N(({ data: b }) => [
                s(vl, {
                  name: b.name,
                  revision: b.revision,
                  asset: b.asset
                }, null, 8, ["name", "revision", "asset"])
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: N(({ data: b }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: b.title,
                  onClick: Se((I) => ae(b), ["stop"])
                }, null, 8, ["label", "onClick"]),
                t("span", kr, [
                  t("span", $r, p(b.name), 1),
                  b.asset?.filename ? (l(), i(K, { key: 0 }, [
                    Z(" · " + p(b.asset.filename), 1)
                  ], 64)) : V("", !0)
                ])
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Size",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: N(({ data: b }) => [
                t("span", wr, p(ee(b)), 1)
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: N(({ data: b }) => [
                t("span", null, p(M(b)), 1)
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: N(({ data: b }) => [
                s(Ta, { resource: b }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: N(({ data: b }) => [
                t("span", _r, p(b.state === "original" ? "—" : a(Ga)(b.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : (l(), i("p", gr, "Nothing matches. Try another name.")),
        k.value ? (l(), i("div", xr, [
          $.value ? (l(), i("span", Cr, p($.value), 1)) : V("", !0),
          s(a(D), {
            label: $.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: _.value,
            disabled: r.value,
            onClick: j
          }, null, 8, ["label", "loading", "disabled"])
        ])) : V("", !0)
      ], 64)) : V("", !0),
      s(vr, {
        name: u.asset,
        onClose: U[6] || (U[6] = (b) => a(n)({ name: "library", section: "assets" }))
      }, null, 8, ["name"])
    ], 64));
  }
}), Sr = { class: "kx-modal-head-icon" }, Tr = { class: "kx-modal-head-text" }, jr = { class: "kx-modal-head-title" }, Rr = { class: "kx-modal-head-sub" }, Ur = ["id"], Lr = ["disabled", "inert"], Ir = {
  key: 0,
  class: "mail-field"
}, Ar = {
  key: 1,
  class: "mail-field"
}, Er = ["for"], Nr = { class: "mail-field" }, Mr = ["for"], Pr = ["for"], zr = ["id"], Or = { class: "mail-field" }, Dr = ["for"], qr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ne = "\0blank", Br = /* @__PURE__ */ ne({
  __name: "CreateResource",
  props: {
    visible: { type: Boolean },
    intent: {}
  },
  emits: ["close"],
  setup(e, { emit: u }) {
    const n = e, o = u, { library: f, go: d } = pe(), C = y("message"), v = y(""), k = y(""), x = y(""), r = y(""), w = y(!1), T = y(!1), _ = y(""), S = y(""), R = { title: be(), reference: be(), description: be(), source: be(), hint: be() }, $ = ["message", "base", "part"].map((b) => ({ value: b, label: ge[b] })), g = B(() => !!n.intent.from), c = [{ value: Ne, label: "Blank" }], j = B(() => !!v.value);
    function M(b) {
      if (v.value = b ?? "", !b || b === Ne) return;
      const I = f.find(C.value, b);
      I && (r.value = I.description, n.intent.from && (k.value = `${I.title} copy`, w.value = !1));
    }
    X(() => n.visible, async (b) => {
      if (b)
        if (C.value = n.intent.from?.kind ?? n.intent.kind ?? "message", k.value = x.value = r.value = v.value = "", _.value = S.value = "", w.value = !1, n.intent.from) {
          const I = n.intent.from;
          v.value = I.name;
          try {
            await f.search(I.kind, void 0, [I.name]);
          } catch (h) {
            _.value = se(h, "The resource to copy could not be read.");
          }
          n.visible && M(I.name);
        } else
          v.value = Ne;
    }, { immediate: !0 }), X(C, () => {
      n.intent.from || (v.value = Ne, r.value = "");
    }), we(() => n.visible), X(k, (b) => {
      w.value || (x.value = el(b));
    });
    const J = B(() => C.value === "message" ? "Workflows, automations and agents use this to send the message. It cannot change later." : "Templates use this to include it. It cannot change later.");
    function ee() {
      return S.value = "", x.value || (S.value = "Enter a reference."), !S.value;
    }
    async function ae() {
      if (!(T.value || !k.value.trim() || !j.value || !ee())) {
        T.value = !0, _.value = "";
        try {
          const b = v.value === Ne ? await ie.create(Us(C.value, x.value, k.value.trim(), r.value.trim())) : await ie.copy({
            kind: C.value,
            name: x.value,
            title: k.value.trim(),
            description: r.value.trim(),
            from: { kind: C.value, name: v.value }
          });
          f.patch(b.kind, b.name, ol(b)), o("close"), d({ name: "resource", kind: b.kind, resource: b.name, section: "content" });
        } catch (b) {
          $e(b) === "mail_revision_conflict" ? S.value = `A ${ge[C.value].toLowerCase()} with this reference already exists. Choose another.` : $e(b) === "invalid_mail_resource" ? S.value = al : _.value = se(b, "The resource could not be created.");
        } finally {
          T.value = !1;
        }
      }
    }
    const q = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } }, U = B(() => n.intent.from ? `Duplicate ${f.title(n.intent.from.kind, n.intent.from.name) ?? ""}`.trim() : `New ${ge[C.value].toLowerCase()}`);
    return (b, I) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !T.value,
      "close-on-escape": !T.value,
      class: "mail-dialog",
      pt: q,
      "aria-label": U.value,
      "onUpdate:visible": I[6] || (I[6] = (h) => {
        h || o("close");
      })
    }, {
      header: N(() => [
        t("span", Sr, [
          s(a(P), {
            icon: a(ye)[C.value],
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        t("span", Tr, [
          t("span", jr, p(U.value), 1),
          t("span", Rr, p(v.value === Ne ? "It starts empty and opens in the editor." : "It starts as a copy and is yours to change."), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: T.value,
          onClick: I[5] || (I[5] = (h) => o("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Create " + a(ge)[C.value].toLowerCase(),
          type: "submit",
          form: R.hint,
          loading: T.value,
          disabled: !k.value.trim() || !j.value
        }, null, 8, ["label", "form", "loading", "disabled"])
      ]),
      default: N(() => [
        t("form", {
          id: R.hint,
          class: "mail-form",
          onSubmit: Se(ae, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: T.value,
            inert: T.value || void 0
          }, [
            g.value ? V("", !0) : (l(), i("div", Ir, [
              I[7] || (I[7] = t("span", { class: "mail-field-label" }, "Kind", -1)),
              s(a(Ce), {
                modelValue: C.value,
                "onUpdate:modelValue": I[0] || (I[0] = (h) => C.value = h),
                options: a($),
                "option-label": "label",
                "option-value": "value",
                "allow-empty": !1,
                "aria-label": "Kind"
              }, null, 8, ["modelValue", "options"])
            ])),
            g.value ? V("", !0) : (l(), i("div", Ar, [
              t("label", {
                class: "mail-field-label",
                for: R.source
              }, "Start from", 8, Er),
              s(Ge, {
                "model-value": v.value,
                kind: C.value,
                label: "Start from",
                "input-id": R.source,
                extra: c,
                placeholder: "Choose a resource…",
                "onUpdate:modelValue": M
              }, null, 8, ["model-value", "kind", "input-id"])
            ])),
            t("div", Nr, [
              t("label", {
                class: "mail-field-label",
                for: R.title
              }, "Name", 8, Mr),
              s(a(ve), {
                id: R.title,
                modelValue: k.value,
                "onUpdate:modelValue": I[1] || (I[1] = (h) => k.value = h),
                autofocus: "",
                required: ""
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", {
              class: ce(["mail-field", { "mail-field-invalid": S.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: R.reference
              }, "Reference", 8, Pr),
              s(a(ve), {
                id: R.reference,
                modelValue: x.value,
                "onUpdate:modelValue": I[2] || (I[2] = (h) => x.value = h),
                class: "mail-mono-input",
                invalid: !!S.value,
                "aria-describedby": R.reference + "-hint",
                onInput: I[3] || (I[3] = (h) => w.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: R.reference + "-hint",
                class: ce(S.value ? "mail-field-error" : "mail-field-hint")
              }, p(S.value || J.value), 11, zr)
            ], 2),
            t("div", Or, [
              t("label", {
                class: "mail-field-label",
                for: R.description
              }, "Description", 8, Dr),
              s(a(ba), {
                id: R.description,
                modelValue: r.value,
                "onUpdate:modelValue": I[4] || (I[4] = (h) => r.value = h),
                rows: "2",
                "auto-resize": ""
              }, null, 8, ["id", "modelValue"])
            ])
          ], 8, Lr),
          _.value ? (l(), i("p", qr, p(_.value), 1)) : V("", !0)
        ], 40, Ur)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), Hr = { class: "mail-drawer-head" }, Fr = { class: "mail-drawer-title" }, Jr = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Wr = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Kr = {
  key: 2,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Yr = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Gr = {
  key: 0,
  class: "kx-notice error mail-failure"
}, Zr = { class: "mail-failure-body" }, Qr = { key: 0 }, Xr = { key: 1 }, eu = {
  key: 2,
  class: "mail-failure-done",
  role: "status"
}, au = {
  key: 3,
  class: "mail-sub"
}, lu = {
  key: 4,
  class: "mail-field-error",
  role: "alert"
}, tu = {
  key: 5,
  class: "mail-failure-actions"
}, su = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, iu = { class: "mail-facts mail-card" }, nu = { key: 2 }, ou = {
  key: 0,
  class: "mail-sub"
}, ru = {
  class: "mail-group",
  "aria-labelledby": "message-history"
}, uu = { class: "mail-timeline" }, du = { class: "mail-muted" }, cu = { class: "mail-facts" }, vu = { class: "mail-mono-block" }, mu = /* @__PURE__ */ ne({
  __name: "MessageDrawer",
  props: {
    messageId: {}
  },
  emits: ["close"],
  setup(e, { emit: u }) {
    const n = e, o = u, { library: f, go: d, capabilities: C, delivery: v } = pe();
    we(() => !!n.messageId);
    const k = y();
    X(() => !!n.messageId, (h) => {
      h && He(() => k.value?.focus());
    }, { immediate: !0 });
    const x = B(() => {
      const h = r.value?.last_error;
      if (!h) return;
      const m = v.value?.driver && v.value.driver.id === r.value?.driver_id ? v.value.driver.label : "The delivery service";
      return (C.value?.administer_delivery ? Pl(h.code, m) : void 0) ?? { lead: "", next: h.message };
    }), r = ke(), w = y(!1), T = y(!1), _ = y(!1), S = y(""), R = y(""), $ = y(!1), g = y(), c = y(!1), j = _e();
    async function M() {
      const h = n.messageId, m = j();
      if (!h) {
        r.value = void 0;
        return;
      }
      w.value = !0;
      try {
        const L = await ta.get(h);
        if (!m()) return;
        r.value = L, S.value = "", T.value = _.value = !1;
      } catch (L) {
        if (!m()) return;
        r.value = void 0, T.value = ra(L), _.value = Ke(L), S.value = T.value || _.value ? "" : se(L, "This message could not be loaded.");
      } finally {
        m() && (w.value = !1);
      }
    }
    X(() => n.messageId, (h) => {
      g.value = void 0, R.value = "", c.value = !1, h !== r.value?.message_id && (r.value = void 0), M();
    }, { immediate: !0 }), Le("mail.activity", () => {
      n.messageId && M();
    });
    async function J() {
      const h = r.value;
      if (!(!h || $.value)) {
        $.value = !0, R.value = "";
        try {
          g.value = await ta.resend(h.message_id);
        } catch (m) {
          R.value = se(m, "The message could not be sent again.");
        } finally {
          $.value = !1;
        }
      }
    }
    async function ee() {
      if (r.value)
        try {
          await navigator.clipboard.writeText(window.location.href), c.value = !0;
        } catch {
          c.value = !1;
        }
    }
    const ae = B(() => {
      const h = r.value?.template;
      return h ? C.value?.edit_library ? f.title("message", h) : h : "";
    }), q = B(() => C.value?.edit_library && !!r.value?.template && f.exists("message", r.value.template) === !0), U = B(() => {
      const h = r.value;
      if (!h) return [];
      const m = [{ label: "Accepted for delivery", at: h.created_at }];
      return h.status === "queued" && h.next_attempt_at && m.push({ label: h.attempts ? `Attempt ${h.attempts} did not go through; trying again` : "Next delivery attempt", at: h.next_attempt_at }), h.sent_at ? m.push({ label: h.attempts > 1 ? `Sent after ${h.attempts} attempts` : "Sent", at: h.sent_at }) : h.status === "failed" && h.finished_at && m.push({ label: h.attempts > 1 ? `Failed after ${h.attempts} attempts` : "Failed", at: h.finished_at }), m;
    }), b = B(() => (r.value?.attachments ?? []).map((h) => h.filename || "Attachment")), I = B(() => {
      const h = r.value;
      return h ? [
        { label: "Message ID", value: h.message_id },
        { label: "Delivery service", value: C.value?.administer_delivery ? h.driver_id : void 0 },
        { label: "Service message ID", value: h.provider_message_id },
        { label: "Error code", value: h.last_error?.code },
        { label: "Service response", value: h.last_error?.provider_detail }
      ].filter((m) => !!m.value) : [];
    });
    return (h, m) => (l(), O(a(sl), {
      visible: !!e.messageId,
      position: "right",
      modal: !0,
      dismissable: !$.value,
      "close-on-escape": !$.value,
      "show-close-icon": !1,
      class: "mail-drawer",
      pt: { root: { style: "width: min(560px, 92vw)" } },
      "aria-label": "Message details",
      "onUpdate:visible": m[6] || (m[6] = (L) => {
        L || o("close");
      })
    }, {
      default: N(() => [
        t("div", {
          ref_key: "drawer",
          ref: k,
          class: "mail-drawer-body",
          tabindex: "-1"
        }, [
          t("header", Hr, [
            t("div", Fr, [
              r.value ? (l(), O(a(Ue), {
                key: 0,
                severity: a(tl)[r.value.status],
                value: a(ll)[r.value.status],
                class: "kx-tag-sm"
              }, null, 8, ["severity", "value"])) : V("", !0),
              t("h2", null, p(r.value?.subject ?? "Message"), 1)
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              disabled: !r.value,
              "aria-label": c.value ? "Link copied" : "Copy link",
              title: c.value ? "Link copied" : "Copy link",
              onClick: ee
            }, {
              icon: N(() => [
                s(a(P), {
                  icon: c.value ? "tabler:check" : "tabler:link",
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
              disabled: $.value,
              onClick: m[0] || (m[0] = (L) => o("close"))
            }, {
              icon: N(() => [
                s(a(P), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ]),
          w.value && !r.value ? (l(), i("p", Jr, [
            s(a(P), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            m[7] || (m[7] = Z("Loading message…", -1))
          ])) : T.value ? (l(), i("p", Wr, [
            s(a(P), {
              icon: "tabler:mail-off",
              "aria-hidden": "true"
            }),
            m[8] || (m[8] = Z("This message is no longer in Activity.", -1))
          ])) : _.value ? (l(), i("p", Kr, [
            s(a(P), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            m[9] || (m[9] = Z("Ask an administrator to grant you access to mail delivery.", -1))
          ])) : S.value ? (l(), i("div", Yr, [
            t("span", null, p(S.value), 1),
            s(a(D), {
              label: "Retry",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: m[1] || (m[1] = (L) => M())
            })
          ])) : V("", !0),
          r.value ? (l(), i(K, { key: 4 }, [
            r.value.status === "failed" ? (l(), i("div", Gr, [
              s(a(P), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              t("div", Zr, [
                m[11] || (m[11] = t("strong", null, "This message was not delivered.", -1)),
                x.value?.lead ? (l(), i("span", Qr, p(x.value.lead), 1)) : V("", !0),
                x.value ? (l(), i("span", Xr, p(x.value.next), 1)) : V("", !0),
                g.value ? (l(), i("p", eu, [
                  m[10] || (m[10] = Z(" Sent again as a new message. ", -1)),
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open the new message",
                    onClick: m[2] || (m[2] = (L) => a(d)({ name: "activity", message: g.value.message_id }))
                  })
                ])) : r.value.can_resend ? V("", !0) : (l(), i("p", au, "It cannot be sent again because its content was not kept.")),
                R.value ? (l(), i("p", lu, p(R.value), 1)) : V("", !0),
                g.value ? V("", !0) : (l(), i("div", tu, [
                  a(C)?.send && r.value.can_resend ? (l(), O(a(D), {
                    key: 0,
                    label: "Send again",
                    loading: $.value,
                    onClick: J
                  }, {
                    icon: N(() => [
                      s(a(P), {
                        icon: "tabler:send",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["loading"])) : V("", !0),
                  a(C)?.administer_delivery ? (l(), O(a(D), {
                    key: 1,
                    label: "Open delivery settings",
                    severity: "secondary",
                    outlined: "",
                    onClick: m[3] || (m[3] = (L) => a(fa)(L.currentTarget, "/system/settings/mail"))
                  })) : V("", !0)
                ]))
              ])
            ])) : r.value.status === "queued" ? (l(), i("p", su, [
              s(a(P), {
                icon: "tabler:clock",
                "aria-hidden": "true"
              }),
              m[12] || (m[12] = Z("Waiting to be delivered. ", -1))
            ])) : V("", !0),
            t("dl", iu, [
              m[18] || (m[18] = t("dt", null, "To", -1)),
              t("dd", null, p(r.value.to.join(", ")), 1),
              r.value.cc?.length ? (l(), i(K, { key: 0 }, [
                m[13] || (m[13] = t("dt", null, "Cc", -1)),
                t("dd", null, p(r.value.cc.join(", ")), 1)
              ], 64)) : V("", !0),
              r.value.bcc?.length ? (l(), i(K, { key: 1 }, [
                m[14] || (m[14] = t("dt", null, "Bcc", -1)),
                t("dd", null, p(r.value.bcc.join(", ")), 1)
              ], 64)) : V("", !0),
              r.value.reply_to ? (l(), i(K, { key: 2 }, [
                m[15] || (m[15] = t("dt", null, "Reply-to", -1)),
                t("dd", null, p(r.value.reply_to), 1)
              ], 64)) : V("", !0),
              m[19] || (m[19] = t("dt", null, "Template", -1)),
              t("dd", null, [
                ae.value === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : q.value ? (l(), O(a(D), {
                  key: 1,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: ae.value,
                  onClick: m[4] || (m[4] = (L) => a(d)({ name: "resource", kind: "message", resource: r.value.template, section: "content" }))
                }, null, 8, ["label"])) : (l(), i("span", nu, p(ae.value || "Written directly"), 1))
              ]),
              m[20] || (m[20] = t("dt", null, "Sent by", -1)),
              t("dd", null, [
                Z(p(a(Te)(r.value.sender_label, r.value.sender)), 1),
                r.value.origin ? (l(), i("span", ou, p(a(oa)(r.value.origin)), 1)) : V("", !0)
              ]),
              b.value.length ? (l(), i(K, { key: 3 }, [
                m[16] || (m[16] = t("dt", null, "Attachments", -1)),
                t("dd", null, p(b.value.join(", ")), 1)
              ], 64)) : V("", !0),
              r.value.resend_of ? (l(), i(K, { key: 4 }, [
                m[17] || (m[17] = t("dt", null, "Sent again from", -1)),
                t("dd", null, [
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "The original message",
                    onClick: m[5] || (m[5] = (L) => a(d)({ name: "activity", message: r.value.resend_of }))
                  })
                ])
              ], 64)) : V("", !0)
            ]),
            t("section", ru, [
              m[21] || (m[21] = t("h3", {
                id: "message-history",
                class: "mail-label"
              }, "History", -1)),
              t("ol", uu, [
                (l(!0), i(K, null, me(U.value, (L) => (l(), i("li", {
                  key: L.label
                }, [
                  t("span", null, p(L.label), 1),
                  t("span", du, p(a(Ye)(L.at)), 1)
                ]))), 128))
              ])
            ]),
            I.value.length ? (l(), O(Za, {
              key: 2,
              label: "Technical details"
            }, {
              default: N(() => [
                t("dl", cu, [
                  (l(!0), i(K, null, me(I.value, (L) => (l(), i(K, {
                    key: L.label
                  }, [
                    t("dt", null, p(L.label), 1),
                    t("dd", vu, p(L.value), 1)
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
}), fu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, bu = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "status"
}, yu = { class: "mail-health-text" }, pu = { class: "mail-toolbar" }, hu = {
  key: 1,
  class: "mail-count",
  role: "status"
}, gu = {
  key: 1,
  class: "mail-muted mail-search-window",
  role: "status"
}, ku = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, $u = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, wu = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, _u = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, xu = { class: "mail-sub" }, Cu = {
  key: 0,
  class: "mail-sub"
}, Vu = { class: "mail-muted" }, Su = {
  key: 2,
  class: "mail-more"
}, Tu = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ju = /* @__PURE__ */ ne({
  __name: "ActivityPage",
  props: {
    message: {},
    template: {}
  },
  setup(e) {
    const u = e, { library: n, go: o, capabilities: f } = pe(), d = y("all"), C = y(u.template ?? null), v = y(30), k = y(""), x = y("");
    let r;
    X(k, (A) => {
      clearTimeout(r), r = setTimeout(() => {
        x.value = A.trim();
      }, 250);
    }), X(() => u.template, (A) => {
      A !== void 0 && (C.value = A);
    });
    const w = [
      { label: "All", value: "all" },
      { label: "Pending", value: "queued" },
      { label: "Sent", value: "sent" },
      { label: "Failed", value: "failed" }
    ], T = [{ label: "Last 24 hours", value: 1 }, { label: "Last 7 days", value: 7 }, { label: "Last 30 days", value: 30 }], _ = ke([]), S = y(), R = y(!0), $ = y(!1), g = y(!1), c = y(!1), j = y(""), M = y(""), J = y(""), ee = _e();
    function ae(A) {
      return {
        status: d.value === "all" ? void 0 : d.value,
        message: C.value || void 0,
        since: Date.now() - v.value * 24 * 60 * 60 * 1e3,
        q: x.value || void 0,
        cursor: A
      };
    }
    async function q(A = !1) {
      const Y = ee();
      R.value = !0;
      try {
        const z = await ta.list(ae());
        if (!Y()) return;
        _.value = z.items, S.value = z.next_cursor, b.value = z.total, I.value = !!z.total_is_lower_bound, h.value = z.failed_today ?? 0, j.value = M.value = J.value = "", c.value = !1, $.value = !0;
      } catch (z) {
        if (!Y()) return;
        c.value = Ke(z);
        const H = c.value ? "" : se(z, "Activity could not be loaded.");
        A && $.value && !c.value ? J.value = H : j.value = H;
      } finally {
        Y() && (R.value = !1);
      }
    }
    async function U() {
      if (R.value || !S.value || g.value) return;
      const A = ee();
      g.value = !0, M.value = "";
      try {
        const Y = await ta.list(ae(S.value));
        if (!A()) return;
        const z = new Set(_.value.map((H) => H.message_id));
        _.value = [..._.value, ...Y.items.filter((H) => !z.has(H.message_id))], S.value = Y.next_cursor;
      } catch (Y) {
        A() && (M.value = se(Y, "More activity could not be loaded."));
      } finally {
        g.value = !1;
      }
    }
    const b = y(), I = y(!1), h = y(0);
    X([d, C, v, x], () => {
      q();
    }), We(() => q($.value)), Le("mail.activity", () => {
      q($.value);
    });
    const m = B(() => {
      const A = b.value ?? _.value.length;
      return I.value ? `${A.toLocaleString()}+ messages` : he(A, "message");
    }), L = B(() => I.value && !!x.value), le = B(() => h.value ? `${he(h.value, "message")} failed today.` : "");
    function oe(A) {
      return A ? f.value?.edit_library ? n.title("message", A) : A : "—";
    }
    function te(A) {
      o({ name: "activity", message: A.message_id });
    }
    function E() {
      o({ name: "activity", template: C.value || void 0 });
    }
    return (A, Y) => (l(), i(K, null, [
      s(na, {
        title: "Activity",
        description: "Every email sent from this workspace in the last 30 days."
      }),
      c.value ? (l(), i("p", fu, [
        s(a(P), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        Y[8] || (Y[8] = Z("Ask an administrator to grant you access to mail delivery. ", -1))
      ])) : (l(), i(K, { key: 1 }, [
        le.value ? (l(), i("p", bu, [
          s(a(P), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          t("span", yu, [
            t("strong", null, p(le.value), 1),
            Z(" " + p(d.value === "failed" ? "" : "Open one to see why, then send it again."), 1)
          ]),
          d.value !== "failed" ? (l(), O(a(D), {
            key: 0,
            label: "Show failed",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[0] || (Y[0] = (z) => d.value = "failed")
          })) : V("", !0)
        ])) : V("", !0),
        t("div", pu, [
          s(a(Ce), {
            modelValue: d.value,
            "onUpdate:modelValue": Y[1] || (Y[1] = (z) => d.value = z),
            options: w,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Status"
          }, null, 8, ["modelValue"]),
          a(f)?.edit_library ? (l(), O(Ge, {
            key: 0,
            modelValue: C.value,
            "onUpdate:modelValue": Y[2] || (Y[2] = (z) => C.value = z),
            kind: "message",
            label: "Message",
            class: "mail-filter",
            placeholder: "All messages",
            "show-clear": ""
          }, null, 8, ["modelValue"])) : V("", !0),
          s(a(Fe), {
            modelValue: v.value,
            "onUpdate:modelValue": Y[3] || (Y[3] = (z) => v.value = z),
            options: T,
            "option-label": "label",
            "option-value": "value",
            "append-to": "self",
            "aria-label": "Period",
            class: "mail-filter"
          }, null, 8, ["modelValue"]),
          s(a(xa), { class: "mail-search" }, {
            default: N(() => [
              s(a(Ca), null, {
                default: N(() => [
                  s(a(P), {
                    icon: "tabler:search",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: k.value,
                "onUpdate:modelValue": Y[4] || (Y[4] = (z) => k.value = z),
                fluid: "",
                type: "search",
                maxlength: "256",
                "aria-label": "Search subject or recipient",
                placeholder: "Search subject or recipient…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          $.value ? (l(), i("span", hu, p(m.value), 1)) : V("", !0)
        ]),
        L.value ? (l(), i("p", gu, " Search looks through the newest 10,000 messages that match the other filters. Narrow the period or the message to search further back. ")) : V("", !0),
        j.value ? (l(), i("div", ku, [
          t("span", null, p(j.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[5] || (Y[5] = (z) => q())
          })
        ])) : V("", !0),
        J.value ? (l(), i("div", $u, [
          t("span", null, p(J.value) + " The list shows what was loaded before.", 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[6] || (Y[6] = (z) => q(!0))
          })
        ])) : R.value && !$.value ? (l(), i("p", wu, [
          s(a(P), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          Y[9] || (Y[9] = Z("Loading activity…", -1))
        ])) : $.value ? (l(), i(K, { key: 5 }, [
          _.value.length ? (l(), O(a(_a), {
            key: 1,
            value: _.value,
            "data-key": "message_id",
            class: "mail-table",
            "row-hover": "",
            pt: { table: { "aria-label": "Sent messages" } },
            onRowClick: Y[7] || (Y[7] = (z) => te(z.data))
          }, {
            default: N(() => [
              s(a(fe), {
                header: "Status",
                "header-class": "mail-col-status",
                "body-class": "mail-col-status"
              }, {
                body: N(({ data: z }) => [
                  s(a(Ue), {
                    severity: a(tl)[z.status],
                    value: a(ll)[z.status],
                    class: "kx-tag-sm"
                  }, null, 8, ["severity", "value"])
                ]),
                _: 1
              }),
              s(a(fe), { header: "Message" }, {
                body: N(({ data: z }) => [
                  s(a(D), {
                    link: "",
                    class: "mail-name",
                    label: z.subject,
                    onClick: Se((H) => te(z), ["stop"])
                  }, null, 8, ["label", "onClick"]),
                  t("span", xu, p(a(zl)(z.to)), 1)
                ]),
                _: 1
              }),
              s(a(fe), { header: "Template" }, {
                body: N(({ data: z }) => [
                  oe(z.template) === void 0 ? (l(), O(a(ze), {
                    key: 0,
                    width: "8rem",
                    height: "1rem"
                  })) : (l(), i(K, { key: 1 }, [
                    Z(p(oe(z.template)), 1)
                  ], 64))
                ]),
                _: 1
              }),
              s(a(fe), { header: "Sent by" }, {
                body: N(({ data: z }) => [
                  t("span", null, p(a(Te)(z.sender_label, z.sender)), 1),
                  z.origin ? (l(), i("span", Cu, p(a(oa)(z.origin)), 1)) : V("", !0)
                ]),
                _: 1
              }),
              s(a(fe), {
                header: "When",
                "header-class": "mail-col-when",
                "body-class": "mail-col-when"
              }, {
                body: N(({ data: z }) => [
                  t("span", Vu, p(a(Ol)(z.created_at)), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["value"])) : (l(), i("p", _u, p(x.value ? "Nothing matches. Try another subject or recipient." : "No email was sent in this period."), 1)),
          S.value ? (l(), i("div", Su, [
            M.value ? (l(), i("span", Tu, p(M.value), 1)) : V("", !0),
            s(a(D), {
              label: M.value ? "Retry" : "Show more",
              severity: "secondary",
              outlined: "",
              loading: g.value,
              disabled: R.value,
              onClick: U
            }, null, 8, ["label", "loading", "disabled"])
          ])) : V("", !0)
        ], 64)) : V("", !0)
      ], 64)),
      s(mu, {
        "message-id": e.message,
        onClose: E
      }, null, 8, ["message-id"])
    ], 64));
  }
}), Ru = { class: "kx-shell kx-settings-shell mail-admin" }, Uu = { class: "kx-main" }, Lu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Iu = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Au = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Eu = /* @__PURE__ */ ne({
  __name: "MailAdmin",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(e, { emit: u }) {
    const n = e, o = u, f = ke(qa(n.route ?? "")), d = B(() => f.value), C = y(!1);
    X(C, (E) => o("dirty-change", E), { flush: "sync" });
    let v = !1;
    async function k() {
      if (!C.value) return !0;
      if (v) return !1;
      v = !0;
      try {
        return await Me.confirm({
          header: "Discard unsaved changes?",
          message: "Your changes to this resource are not saved yet.",
          acceptLabel: "Discard changes",
          rejectLabel: "Keep editing",
          acceptClass: "p-button-danger"
        });
      } finally {
        v = !1;
      }
    }
    function x(E, A) {
      return E.name === "resource" && A.name === "resource" && E.kind === A.kind && E.resource === A.resource;
    }
    async function r(E) {
      const A = Ae(E);
      !x(d.value, E) && !await k() || (x(d.value, E) || (C.value = !1), f.value = E, n.route !== void 0 && A !== n.route && o("navigate", A));
    }
    X(() => n.route, async (E, A) => {
      if (E === void 0) return;
      const Y = qa(E);
      if (Ae(Y) !== Ae(f.value)) {
        if (!x(f.value, Y) && C.value) {
          if (!await k()) {
            A !== void 0 && n.route === E && o("navigate", Ae(f.value));
            return;
          }
          C.value = !1;
        }
        n.route === E && (f.value = Y);
      }
    });
    const w = ft(), { lookupError: T } = w, _ = y(), S = y(), R = y(""), $ = _e();
    async function g() {
      const E = $();
      R.value = "";
      try {
        const A = await Dl.capabilities();
        if (!E()) return;
        if (_.value = A, !A.administer_delivery) {
          S.value = void 0;
          return;
        }
        const Y = await ql.status();
        E() && (S.value = Y);
      } catch (A) {
        E() && (R.value = se(A, "Mail access and delivery settings could not be loaded."));
      }
    }
    We(async () => {
      w.refresh(), await g();
    });
    const c = y(!1), j = y(!1), M = y({});
    function J(E) {
      M.value = E, c.value = !0;
    }
    Ul(il, {
      library: w,
      capabilities: _,
      delivery: S,
      go: (E) => {
        r(E);
      },
      create: J,
      upload: () => {
        j.value = !0;
      },
      setDirty: (E) => {
        C.value = E;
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
    }, q = B(() => _.value?.edit_library === !0), U = B(() => q.value || nl(_.value)), b = B(() => _.value?.administer_delivery === !0);
    X([d, q, U, b], ([E, A, Y, z]) => {
      A || z && E.name === "activity" || (Y && (E.name !== "library" || E.section !== "all") ? r({ name: "library", section: "all" }) : !Y && z && r({ name: "activity" }));
    });
    const I = B(() => [
      ...q.value ? [{ heading: "Library", items: [
        { value: "messages", label: "Messages", icon: ye.message },
        { value: "bases", label: "Base templates", icon: ye.base },
        { value: "parts", label: "Parts", icon: ye.part },
        { value: "assets", label: "Images", icon: ye.asset }
      ] }] : [],
      ...b.value ? [{ heading: "Delivery", items: [{ value: "activity", label: "Activity", icon: "tabler:activity" }] }] : []
    ]), h = { value: "all", label: "All resources", icon: "tabler:table" }, m = y("");
    X(() => Ae(d.value), () => {
      m.value = "";
    });
    const L = B(() => {
      const E = d.value;
      if (!(!q.value || E.name !== "resource"))
        return {
          leading: { value: "all", label: "All " + $a[E.kind].toLowerCase(), icon: "tabler:table" },
          groups: [{ heading: m.value || " ", items: ul(E.kind).map((A) => ({
            value: A,
            label: ee[A](E.kind),
            icon: ae[A](E.kind)
          })) }]
        };
    }), le = B(() => {
      const E = d.value;
      return E.name === "resource" ? E.section : E.name === "activity" ? "activity" : E.section;
    });
    function oe(E) {
      const A = d.value;
      if (A.name === "resource") {
        r(E === "all" ? { name: "library", section: ha(A.kind) } : { ...A, section: E });
        return;
      }
      r(E === "activity" ? { name: "activity" } : { name: "library", section: E });
    }
    const te = y();
    return X(() => Ae(d.value), () => {
      te.value?.scrollTo({ top: 0 });
    }), (E, A) => (l(), i("main", Ru, [
      s(it, {
        label: "Mail sections",
        title: "Mail",
        value: le.value,
        groups: L.value ? L.value.groups : I.value,
        "leading-item": L.value?.leading ?? (U.value ? h : void 0),
        "onUpdate:value": oe
      }, null, 8, ["value", "groups", "leading-item"]),
      t("div", Uu, [
        t("div", {
          ref_key: "main",
          ref: te,
          class: ce(["kx-main-scroll mail-main", { "mail-main-wide": d.value.name === "resource" && d.value.section === "content" }])
        }, [
          R.value ? (l(), i("p", Lu, p(R.value), 1)) : V("", !0),
          a(T) ? (l(), i("p", Iu, p(a(T)), 1)) : V("", !0),
          d.value.name === "activity" ? (l(), i(K, { key: 2 }, [
            b.value ? (l(), O(ju, {
              key: 0,
              message: d.value.message,
              template: d.value.template
            }, null, 8, ["message", "template"])) : _.value ? (l(), i("p", Au, "Ask an administrator to grant you access to mail delivery.")) : V("", !0)
          ], 64)) : U.value && !q.value ? (l(), O(Fa, {
            key: 3,
            section: "all"
          })) : U.value ? (l(), i(K, { key: 4 }, [
            d.value.name === "resource" ? (l(), O(bo, {
              key: d.value.kind + "/" + d.value.resource,
              kind: d.value.kind,
              name: d.value.resource,
              section: d.value.section
            }, null, 8, ["kind", "name", "section"])) : d.value.section === "assets" ? (l(), O(Vr, {
              key: 1,
              asset: d.value.asset
            }, null, 8, ["asset"])) : (l(), O(Fa, {
              key: 2,
              section: d.value.section
            }, null, 8, ["section"]))
          ], 64)) : V("", !0)
        ], 2)
      ]),
      q.value ? (l(), i(K, { key: 0 }, [
        s(Br, {
          visible: c.value,
          intent: M.value,
          onClose: A[0] || (A[0] = (Y) => c.value = !1)
        }, null, 8, ["visible", "intent"]),
        s(ml, {
          visible: j.value,
          onClose: A[1] || (A[1] = (Y) => j.value = !1)
        }, null, 8, ["visible"])
      ], 64)) : V("", !0)
    ]));
  }
}), Nu = /* @__PURE__ */ ne({
  __name: "MailAdminRoot",
  setup(e) {
    const u = wl(), n = _l();
    return (o, f) => (l(), O(Eu, {
      route: a(u).route,
      onNavigate: f[0] || (f[0] = (d) => a(n)("navigate", { route: d })),
      onDirtyChange: f[1] || (f[1] = (d) => a(n)("dirty-change", { dirty: d }))
    }, null, 8, ["route"]));
  }
}), nd = { rootComponent: Nu, plugins: [xl] };
export {
  nd as config
};
