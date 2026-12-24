import { u as We, a as wl, b as _l, P as xl } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ne, useId as be, openBlock as l, createElementBlock as i, unref as a, normalizeClass as ce, createElementVNode as t, createTextVNode as Z, toDisplayString as y, createCommentVNode as C, renderSlot as Be, computed as B, ref as f, watch as ee, createBlock as O, resolveDynamicComponent as Cl, normalizeProps as Vl, guardReactiveProps as Sl, createSlots as $a, withCtx as M, Fragment as K, renderList as me, inject as Tl, reactive as Wa, createVNode as s, nextTick as He, shallowRef as ke, withModifiers as xe, onBeforeUnmount as sa, useModel as Ka, mergeModels as ma, defineAsyncComponent as fa, withDirectives as Rl, vShow as jl, provide as Ul } from "vue";
import { loadByTagName as Ll, host as Me, api as Il, on as Al } from "@wippy-fe/proxy";
import { Icon as z } from "@iconify/vue";
import { u as Le, l as ie, d as se, s as aa, p as El, a as _e, k as ge, b as ia, A as Nl, e as $e, c as he, w as Ya, f as Te, _ as na, g as oa, h as ye, i as Ga, j as Ke, m as Za, n as wa, o as Ye, q as Qa, r as ra, t as Ml, v as ua, x as ba, y as Xa, z as el, B as al, C as zl, D as ll, E as tl, F as ta, G as Pl, H as Ol, I as Dl, J as ql } from "./navigation-BQEOfuFz.js";
import Pe from "primevue/skeleton";
import D from "primevue/button";
import fe from "primevue/column";
import _a from "primevue/datatable";
import xa from "primevue/iconfield";
import Ca from "primevue/inputicon";
import ve from "primevue/inputtext";
import Ve from "primevue/selectbutton";
import Se from "primevue/dialog";
import Fe from "primevue/select";
import Bl from "primevue/progressbar";
import Ue from "primevue/tag";
import Hl from "primevue/menu";
import Fl from "primevue/checkbox";
import Jl from "primevue/inputnumber";
import ya from "primevue/textarea";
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
    const r = be();
    return (n, u) => (l(), i("aside", {
      class: ce(["kx-rail", { "kx-settings-list-rail": e.settings }]),
      "aria-labelledby": a(r)
    }, [
      t("div", Yl, [
        t("span", {
          id: a(r),
          class: "kx-railhead-title"
        }, [
          Z(y(e.title), 1),
          e.count !== void 0 ? (l(), i("b", Zl, y(e.count), 1)) : C("", !0)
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
    const r = e, n = B(() => r.leadingItem ? [{ items: [r.leadingItem] }, ...r.groups] : r.groups), u = f(), $ = B(() => n.value.some((g) => g.items.some((d) => d.value === r.value)));
    ee([u, $, () => r.value], () => {
      u.value?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }, { flush: "post" });
    function c(g) {
      const d = [...g.currentTarget.querySelectorAll(".kx-settings-rail-item")], h = d.indexOf(g.target);
      if (h < 0) return;
      let p;
      switch (g.key) {
        case "ArrowDown":
        case "ArrowRight":
          p = (h + 1) % d.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          p = (h + d.length - 1) % d.length;
          break;
        case "Home":
          p = 0;
          break;
        case "End":
          p = d.length - 1;
          break;
        default:
          return;
      }
      g.preventDefault(), d[p]?.focus();
    }
    return (g, d) => (l(), O(Cl(e.title ? et : "div"), Vl(Sl(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), $a({
      default: M(() => [
        t("nav", {
          ref_key: "rail",
          ref: u,
          class: ce(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: c
        }, [
          (l(!0), i(K, null, me(n.value, (h, p) => (l(), i("div", {
            key: h.items[0]?.value ?? p,
            class: ce(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && p === 0 }])
          }, [
            h.heading ? (l(), i("div", lt, y(h.heading), 1)) : C("", !0),
            (l(!0), i(K, null, me(h.items, (o) => (l(), i("button", {
              key: o.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": o.value === e.value ? "true" : void 0,
              onClick: (w) => g.$emit("update:value", o.value)
            }, [
              o.icon ? (l(), O(a(z), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: o.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : C("", !0),
              t("span", st, y(o.label), 1)
            ], 8, tt))), 128))
          ], 2))), 128))
        ], 42, at)
      ]),
      _: 2
    }, [
      e.title && g.$slots.actions ? {
        name: "actions",
        fn: M(() => [
          Be(g.$slots, "actions")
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
const Pa = 1, pa = 2, nt = { view: Pa, edit: Pa | pa }, ot = { view: "Can view", edit: "Can edit" }, Oa = ["view", "edit"].map((e) => ({ value: e, label: ot[e] })), rt = { user: "Unknown person", group: "Unknown role" };
function ut(e) {
  return (e & pa) === pa ? "edit" : "view";
}
function Da(e, r) {
  return { subject: { subject_id: e.subject_id, subject_type: e.subject_type }, access_mask: nt[r] };
}
function dt(e) {
  return { subject: { subject_id: e.subject_id, subject_type: e.subject_type } };
}
function nl(e) {
  return e?.share_library === !0;
}
function ct(e) {
  return e === void 0 || !Number.isInteger(e) || e < 0 ? "Role" : `Role · ${e} ${e === 1 ? "member" : "members"}`;
}
function vt(e, r) {
  const n = new Map(r.map((g) => [g.type + ":" + g.id, g])), u = { user: 0, group: 0 }, $ = e.map((g) => {
    const { subject_type: d, subject_id: h } = g, p = n.get(d + ":" + h), o = p?.label.trim(), w = d === "user" && p?.sublabel?.includes("@") ? p.sublabel : void 0, S = !!o && (o !== h || o === w);
    return S || u[d]++, {
      subject_id: h,
      subject_type: d,
      level: ut(g.access_mask),
      known: S,
      label: S ? o : rt[d],
      detail: d === "group" ? ct(p?.member_count) : w || "Person"
    };
  }).sort((g, d) => +(d.level === "edit") - +(g.level === "edit") || Number(d.known) - Number(g.known) || g.label.localeCompare(d.label) || g.subject_id.localeCompare(d.subject_id)), c = { user: 0, group: 0 };
  for (const g of $)
    !g.known && u[g.subject_type] > 1 && (g.label += ` ${++c[g.subject_type]}`);
  return $;
}
function mt(e) {
  if (!e || typeof e != "object") return;
  const r = e, n = typeof r.principal_id == "string" ? r.principal_id : r.id, u = r.type;
  if (!(typeof n != "string" || !n || u !== "user" && u !== "group"))
    return { id: n, type: u, label: typeof r.label == "string" ? r.label : "" };
}
function ol(e) {
  const { kind: r, name: n, title: u, description: $, state: c, revision: g, origin: d, origin_label: h, base: p, author: o, author_label: w, updated_at: S, used_by: _ } = e, R = _ && {
    messages: _.messages?.length,
    recent_sources: _.recent_senders?.length
  };
  return { kind: r, name: n, title: u, description: $, state: c, revision: g, origin: d, origin_label: h, base: p, author: o, author_label: w, updated_at: S, used_by: R };
}
const ze = 100, ha = 50;
function ft() {
  const e = Wa(/* @__PURE__ */ new Map()), r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), $ = f(""), c = f(0);
  let g = !1;
  const d = (v, T) => `${v}/${T}`;
  function h(v) {
    for (const T of v) e.set(d(T.kind, T.name), T);
  }
  async function p(v, T) {
    const U = c.value;
    for (let q = 0; q < T.length; q += ze) {
      const X = T.slice(q, q + ze);
      try {
        const ae = await ie.page({ kind: v, names: X, limit: ze });
        if (U !== c.value) return;
        const H = new Map(ae.items.map((L) => [L.name, L]));
        for (const L of X) {
          const b = d(v, L);
          e.has(b) || e.set(b, H.get(L) ?? null);
        }
      } catch (ae) {
        if (U !== c.value) return;
        for (const H of X) u.set(d(v, H), U);
        $.value = se(ae, "Library references could not be loaded.");
      } finally {
        if (U === c.value) for (const ae of X) n.delete(d(v, ae));
      }
    }
  }
  function o() {
    g = !1;
    const v = [...r.entries()];
    r.clear();
    for (const [T, U] of v) p(T, [...U]);
  }
  function w(v, T) {
    const U = d(v, T);
    if (u.get(U) === c.value || e.has(U) || n.has(U)) return;
    n.add(U);
    const q = r.get(v) ?? /* @__PURE__ */ new Set();
    q.add(T), r.set(v, q), g || (g = !0, queueMicrotask(o));
  }
  function S(v, T) {
    const U = e.get(d(v, T));
    return U === void 0 && w(v, T), U ?? void 0;
  }
  function _(v, T) {
    const U = e.get(d(v, T));
    if (U === void 0) {
      w(v, T);
      return;
    }
    return U !== null;
  }
  function R(v, T) {
    const U = e.get(d(v, T));
    if (U === void 0) {
      w(v, T);
      return;
    }
    return U?.title ?? T;
  }
  async function j(v, T, U) {
    const q = c.value, X = await ie.page({ kind: v, q: T || void 0, names: U, limit: ha });
    return q === c.value && h(X.items), X;
  }
  function x(v, T, U) {
    e.set(d(v, T), U ?? null);
  }
  function V() {
    c.value++, r.clear(), n.clear(), u.clear(), e.clear(), $.value = "";
  }
  return Le("mail.library", V), { find: S, exists: _, title: R, search: j, remember: h, patch: x, refresh: V, lookupError: $ };
}
const bt = ["role"], yt = { class: "kx-empty-title" }, pt = {
  key: 0,
  class: "kx-empty-sub"
}, da = /* @__PURE__ */ ne({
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
        class: ce(["kx-empty-ico", e.tone])
      }, [
        s(a(z), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      t("div", yt, y(e.title), 1),
      e.hint || r.$slots.hint ? (l(), i("p", pt, [
        Be(r.$slots, "hint", {}, () => [
          Z(y(e.hint), 1)
        ])
      ])) : C("", !0),
      e.cta ? (l(), O(a(D), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (u) => r.$emit("cta"))
      }, $a({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: M(({ class: u }) => [
            s(a(z), {
              icon: e.ctaIcon,
              class: ce(u),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : C("", !0)
    ], 8, bt));
  }
}), Va = {
  message: "messages",
  base: "bases",
  part: "parts"
}, rl = Object.fromEntries(Object.entries(Va).map(([e, r]) => [r, e])), ht = ["content", "variables", "used-by", "history"];
function ga(e) {
  return Va[e];
}
function gt(e) {
  return rl[e];
}
function ul(e) {
  return e === "base" ? ["content", "used-by", "history"] : e === "part" ? ["content", "variables", "history"] : ht;
}
function Ae(e) {
  return e.name === "activity" ? e.message ? `activity/${encodeURIComponent(e.message)}` : e.template ? `activity/template/${encodeURIComponent(e.template)}` : "activity" : e.name === "library" ? e.section === "assets" && e.asset ? `assets/${encodeURIComponent(e.asset)}` : e.section === "all" ? "" : e.section : `${Va[e.kind]}/${encodeURIComponent(e.resource)}/${e.section}`;
}
function qa(e) {
  const r = (e ?? "").replace(/^\/+|\/+$/g, "").split("/").filter(Boolean), [n, u, $] = r;
  if (!n) return { name: "library", section: "all" };
  try {
    if (n === "activity")
      return u === "template" && $ ? { name: "activity", template: decodeURIComponent($) } : u ? { name: "activity", message: decodeURIComponent(u) } : { name: "activity" };
    if (n === "assets") return u ? { name: "library", section: "assets", asset: decodeURIComponent(u) } : { name: "library", section: "assets" };
    const c = rl[n];
    if (!c) return { name: "library", section: "all" };
    if (!u) return { name: "library", section: n };
    const d = ul(c).find((h) => h === $) ?? "content";
    return { name: "resource", kind: c, resource: decodeURIComponent(u), section: d };
  } catch {
    return { name: "library", section: "all" };
  }
}
function kt() {
  let e = document.activeElement;
  for (; e?.shadowRoot?.activeElement; ) e = e.shadowRoot.activeElement;
  return e instanceof HTMLElement ? e : null;
}
function we(e) {
  let r = null;
  ee(e, (n) => {
    if (n) {
      r = kt();
      return;
    }
    const u = r;
    r = null, He(() => {
      u?.isConnected && u.focus();
    });
  });
}
const $t = { class: "kx-modal-head-icon" }, wt = { class: "mail-share" }, _t = { class: "mail-share-add" }, xt = { class: "mail-share-pick" }, Ct = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, Vt = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, St = { class: "mail-share-controls" }, Tt = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Rt = {
  class: "mail-group",
  "aria-labelledby": "mail-share-list-head"
}, jt = {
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
}, At = { class: "mail-share-person" }, Et = { class: "mail-list-main" }, Nt = { class: "mail-share-name" }, Mt = { class: "mail-sub" }, zt = { class: "mail-share-controls" }, Ba = "wc-principal-picker", Pt = /* @__PURE__ */ ne({
  __name: "LibrarySharing",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "changed"],
  setup(e, { emit: r }) {
    const n = e, u = r;
    we(() => n.visible);
    const $ = f(!!customElements.get(Ba)), c = f("");
    async function g() {
      if (!$.value) {
        c.value = "";
        try {
          await Ll(Ba, { timeoutMs: 8e3 }), $.value = !0;
        } catch (b) {
          c.value = b instanceof Error ? b.message : String(b);
        }
      }
    }
    const d = ke([]), h = f(!1), p = f(!1), o = f(""), w = f(""), S = f(""), _ = _e();
    async function R() {
      const b = _();
      h.value = !0, o.value = "";
      try {
        const { access: A } = await aa.list();
        let k = [], m = "";
        if (A.length)
          try {
            k = await El.resolve(A.map((I) => ({ type: I.subject_type, id: I.subject_id })));
          } catch (I) {
            m = se(I, "The names of the people and roles could not be loaded.");
          }
        if (!b()) return;
        d.value = vt(A, k), w.value = m, p.value = !0;
      } catch (A) {
        b() && (o.value = se(A, "Who has access to the mail library could not be loaded."));
      } finally {
        b() && (h.value = !1);
      }
    }
    const j = f(), x = f("view"), V = f(0), v = f(""), T = (b) => b.subject_type + ":" + b.subject_id;
    ee(() => n.visible, (b) => {
      b && (j.value = void 0, x.value = "view", S.value = w.value = "", V.value++, g(), R());
    }, { immediate: !0 });
    function U(b) {
      j.value = mt(b.detail);
    }
    async function q(b, A, k) {
      v.value = k, S.value = "";
      try {
        return await b(), u("changed"), await R(), !0;
      } catch (m) {
        return S.value = se(m, A), !1;
      } finally {
        v.value = "";
      }
    }
    async function X() {
      const b = j.value;
      !b || v.value || !await q(
        () => aa.share(Da({ subject_id: b.id, subject_type: b.type }, x.value)),
        "The mail library could not be shared.",
        "new"
      ) || (j.value = void 0, x.value = "view", V.value++);
    }
    function ae(b, A) {
      A === b.level || v.value || q(() => aa.share(Da(b, A)), "The access could not be changed.", T(b));
    }
    async function H(b) {
      v.value || await Me.confirm({
        header: "Remove access",
        message: `Remove ${b.label}’s access to the mail library?`,
        acceptLabel: "Remove access",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger",
        defaultFocus: "reject"
      }) && n.visible && await q(() => aa.revoke(dt(b)), "The access could not be removed.", T(b));
    }
    const L = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (b, A) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !v.value,
      "close-on-escape": !v.value,
      class: "mail-dialog mail-share-dialog",
      pt: L,
      "aria-label": "Share mail library",
      "onUpdate:visible": A[3] || (A[3] = (k) => {
        k || u("close");
      })
    }, {
      header: M(() => [
        t("span", $t, [
          s(a(z), {
            icon: "tabler:user-share",
            "aria-hidden": "true"
          })
        ]),
        A[4] || (A[4] = t("span", { class: "kx-modal-head-text" }, [
          t("span", { class: "kx-modal-head-title" }, "Share mail library"),
          t("span", { class: "kx-modal-head-sub" }, "Choose who can view and edit the mail templates.")
        ], -1))
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Done",
          disabled: !!v.value,
          onClick: A[2] || (A[2] = (k) => u("close"))
        }, null, 8, ["disabled"])
      ]),
      default: M(() => [
        t("div", wt, [
          t("div", _t, [
            t("div", xt, [
              $.value ? (l(), i("wc-principal-picker", {
                key: V.value,
                kinds: "user,group",
                placeholder: "Choose a person or role…",
                onConfigChanged: xe(U, ["stop"])
              }, null, 32)) : c.value ? (l(), i("p", Ct, "The person and role picker could not be loaded. " + y(c.value), 1)) : (l(), i("p", Vt, [
                s(a(z), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                A[5] || (A[5] = Z("Loading…", -1))
              ]))
            ]),
            t("div", St, [
              s(a(Fe), {
                modelValue: x.value,
                "onUpdate:modelValue": A[0] || (A[0] = (k) => x.value = k),
                options: a(Oa),
                "option-label": "label",
                "option-value": "value",
                "append-to": "self",
                "aria-label": "Access for the new share",
                class: "mail-share-level",
                disabled: !!v.value
              }, null, 8, ["modelValue", "options", "disabled"]),
              s(a(D), {
                label: "Share",
                loading: v.value === "new",
                disabled: !j.value || !!v.value,
                onClick: X
              }, {
                icon: M(() => [
                  s(a(z), {
                    icon: "tabler:plus",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["loading", "disabled"])
            ])
          ]),
          A[8] || (A[8] = t("p", { class: "mail-field-hint" }, "To edit, people also need the Edit mail library permission in Security.", -1)),
          S.value ? (l(), i("p", Tt, y(S.value), 1)) : C("", !0),
          t("section", Rt, [
            A[7] || (A[7] = t("h3", {
              id: "mail-share-list-head",
              class: "mail-label"
            }, "People and roles with access", -1)),
            o.value ? (l(), i("div", jt, [
              t("span", null, y(o.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: A[1] || (A[1] = (k) => R())
              })
            ])) : h.value && !p.value ? (l(), i("p", Ut, [
              s(a(z), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              A[6] || (A[6] = Z("Loading who has access…", -1))
            ])) : p.value ? (l(), i(K, { key: 2 }, [
              w.value ? (l(), i("p", Lt, y(w.value), 1)) : C("", !0),
              d.value.length ? (l(), i("ul", It, [
                (l(!0), i(K, null, me(d.value, (k) => (l(), i("li", {
                  key: T(k),
                  class: "mail-list-row"
                }, [
                  t("div", At, [
                    s(a(z), {
                      icon: k.subject_type === "group" ? "tabler:users-group" : "tabler:user",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    t("span", Et, [
                      t("span", Nt, y(k.label), 1),
                      t("span", Mt, y(k.detail), 1)
                    ])
                  ]),
                  t("div", zt, [
                    s(a(Fe), {
                      "model-value": k.level,
                      options: a(Oa),
                      "option-label": "label",
                      "option-value": "value",
                      "append-to": "self",
                      "aria-label": "Access for " + k.label,
                      class: "mail-share-level",
                      disabled: !!v.value,
                      loading: v.value === T(k),
                      "onUpdate:modelValue": (m) => ae(k, m)
                    }, null, 8, ["model-value", "options", "aria-label", "disabled", "loading", "onUpdate:modelValue"]),
                    s(a(D), {
                      text: "",
                      severity: "secondary",
                      size: "small",
                      "aria-label": "Remove " + k.label,
                      title: "Remove access",
                      disabled: !!v.value,
                      onClick: (m) => H(k)
                    }, {
                      icon: M(() => [
                        s(a(z), {
                          icon: "tabler:x",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])
                  ])
                ]))), 128))
              ])) : (l(), O(da, {
                key: 1,
                icon: "tabler:lock",
                title: "Not shared with anyone yet",
                hint: "Choose a person or role above to let them view or edit the mail templates."
              }))
            ], 64)) : C("", !0)
          ])
        ])
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), Ot = "default-src 'none'; img-src data:; style-src 'unsafe-inline'", Dt = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${Ot}"><base target="_blank">`;
function Sa(e, r) {
  let n = e;
  for (const [u, $] of Object.entries(r ?? {}))
    n = n.split("cid:" + u).join($);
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
}, ka = /* @__PURE__ */ ne({
  __name: "ProblemNote",
  props: {
    problem: {},
    draft: {}
  },
  setup(e) {
    const r = e, { library: n, go: u } = pe(), $ = { html: "HTML", text: "plain text", subject: "subject", variables: "variables", samples: "sample values" }, c = (o) => n.title(o.kind, o.name), g = (o) => !!o && !!r.draft && o.kind === r.draft.kind && o.name === r.draft.name, d = B(() => {
      const { resource: o, face: w, previewOf: S } = r.problem, _ = w ? $[w] : "";
      if (o && r.draft && r.draft.kind !== "message" && o.kind === "message" && o.name === S)
        return `${c(o) ?? "The message"} does not render with your changes.`;
      if (r.problem.tooLarge) {
        const R = !o || g(o) ? r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it" : c(o) ?? "a resource it uses";
        return `The ${_ || "content"} of ${R} is larger than Mail can send. Keep each rendered face under ${ia(r.problem.tooLarge)}.`;
      }
      if (!o || g(o)) {
        const R = r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it";
        return _ ? `The ${_} of ${R} does not render.` : `${R[0].toUpperCase()}${R.slice(1)} does not render.`;
      }
      return `${c(o) ?? "A resource it uses"} does not render${_ ? ` (${_})` : ""}.`;
    }), h = B(() => r.problem.candidates ?? []);
    function p(o) {
      o.kind === "asset" ? u({ name: "library", section: "assets", asset: o.name }) : u({ name: "resource", kind: o.kind, resource: o.name, section: "content" });
    }
    return (o, w) => (l(), i("div", qt, [
      t("p", Bt, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, y(d.value), 1)
      ]),
      e.problem.tooLarge ? C("", !0) : (l(), i("code", Ht, y(e.problem.engine ?? e.problem.message), 1)),
      h.value.length ? (l(), i("p", Ft, [
        w[0] || (w[0] = t("span", { class: "mail-muted" }, "The render used these; one of them holds the problem:", -1)),
        (l(!0), i(K, null, me(h.value, (S) => (l(), i(K, {
          key: S.kind + S.name
        }, [
          g(S) ? (l(), i("span", Jt, "This " + y(a(ge)[S.kind].toLowerCase()), 1)) : c(S) === void 0 ? (l(), O(a(Pe), {
            key: 1,
            width: "6rem",
            height: "1rem"
          })) : (l(), O(a(D), {
            key: 2,
            link: "",
            size: "small",
            label: c(S),
            class: "mail-inline-link",
            onClick: (_) => p(S)
          }, null, 8, ["label", "onClick"]))
        ], 64))), 128))
      ])) : C("", !0)
    ]));
  }
}), Ha = ["html", "text", "subject", "variables", "samples"];
function De(e) {
  return !!e && typeof e == "object" && typeof e.kind == "string" && typeof e.name == "string";
}
function Je(e) {
  if (!(e instanceof Nl)) return;
  const r = e.details ?? {}, n = $e(e);
  if (n === "mail_resource_in_use") {
    const p = Array.isArray(r.messages) ? r.messages.filter((w) => typeof w == "string") : [], o = r.dependent;
    return {
      message: e.message,
      dependents: p,
      references: Array.isArray(r.resources) ? r.resources.filter(De) : void 0,
      face: Ha.find((w) => w === o?.face),
      resource: De(o?.resource) ? o.resource : void 0
    };
  }
  const u = Ha.find((p) => p === r.face) ?? (n === "invalid_template_vars" ? "samples" : void 0);
  if (!u) return;
  const $ = Array.isArray(r.dependent_messages) ? r.dependent_messages.filter((p) => typeof p == "string") : [], c = Array.isArray(r.errors) ? r.errors.flatMap((p) => {
    const o = p;
    return De(o.resource) && typeof o.message == "string" ? [{ name: o.resource.name, message: o.message }] : [];
  }) : [], g = Array.isArray(r.candidate_resources) ? r.candidate_resources.filter(De) : [], d = typeof r.engine_message == "string" ? r.engine_message : void 0, h = (n === "html_too_large" || n === "text_too_large") && typeof r.maximum == "number" ? r.maximum : void 0;
  return {
    message: e.message,
    engine: d,
    tooLarge: h,
    face: u,
    resource: De(r.resource) ? r.resource : void 0,
    dependents: $.length ? $ : void 0,
    reasons: c.length ? c : void 0,
    candidates: g.length ? g : void 0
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
  setup(e, { emit: r }) {
    const n = e, u = r, { go: $ } = pe();
    we(() => n.visible);
    const c = f([]), g = f(), d = f(), h = f(!1), p = f("");
    let o = 0, w = [], S = 0, _;
    async function R(k, m) {
      k.state = "loading";
      try {
        const I = await ie.preview(k.name, []);
        if (m !== o) return;
        k.subject = I.subject, k.warning = I.warnings?.length ? I.warnings.map(Ya).join(" ") : void 0, k.document = I.html ? Sa(I.html, I.inline_assets) : "", k.state = "ready";
      } catch (I) {
        if (m !== o) return;
        k.problem = Je(I), k.failure = k.problem ? "" : se(I, "This message could not be rendered."), k.state = "failed";
      }
    }
    function j(k) {
      for (; k === o && S < ds && w.length; ) {
        const m = w.shift();
        m.state === "waiting" && (S++, R(m, k).finally(() => {
          S--, j(k);
        }));
      }
    }
    function x(k) {
      k.state !== "waiting" || w.includes(k) || (w.push(k), j(o));
    }
    const V = f();
    function v() {
      if (_?.disconnect(), typeof IntersectionObserver > "u" || !V.value) {
        for (const k of c.value) x(k);
        return;
      }
      _ = new IntersectionObserver((k) => {
        for (const m of k) {
          if (!m.isIntersecting) continue;
          const I = c.value.find((le) => le.name === m.target.dataset.name);
          I && x(I);
        }
      }, { root: V.value.closest(".p-dialog-content"), rootMargin: "200px" });
      for (const k of V.value.querySelectorAll("[data-name]")) _.observe(k);
    }
    async function T(k) {
      h.value = !0, p.value = "";
      try {
        const m = await ie.page({ kind: "message", cursor: g.value });
        if (k !== o) return;
        c.value = [...c.value, ...m.items.map((I) => Wa({ name: I.name, title: I.title, state: "waiting" }))], g.value = m.next_cursor, d.value = m.total, await He(), v();
      } catch (m) {
        k === o && (p.value = se(m, "The messages could not be listed."));
      } finally {
        k === o && (h.value = !1);
      }
    }
    function U() {
      o++, w = [], _?.disconnect(), _ = void 0;
    }
    function q() {
      U(), c.value = [], g.value = d.value = void 0, T(o);
    }
    function X() {
      const k = ++o;
      w = [];
      for (const m of c.value) Object.assign(m, { state: "waiting", subject: void 0, document: void 0, warning: void 0, problem: void 0, failure: void 0 });
      He(() => {
        k === o && v();
      });
    }
    ee(() => n.visible, (k) => {
      k ? q() : U();
    }), sa(U);
    const ae = B(() => c.value.filter((k) => k.state === "ready" || k.state === "failed").length), H = B(() => c.value.filter((k) => k.state === "failed").length), L = B(() => {
      if (!c.value.length) return "";
      const k = `${ae.value} of ${he(d.value ?? c.value.length, "message")} rendered`;
      return H.value ? `${k}, ${H.value} with a problem.` : k + ".";
    });
    function b(k) {
      u("close"), $({ name: "resource", kind: "message", resource: k, section: "content" });
    }
    const A = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (k, m) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-gallery",
      pt: A,
      "aria-label": "Preview all messages",
      "onUpdate:visible": m[1] || (m[1] = (I) => {
        I || u("close");
      })
    }, {
      header: M(() => [
        t("span", Kt, [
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
      footer: M(() => [
        s(a(D), {
          label: "Render again",
          severity: "secondary",
          outlined: "",
          disabled: !c.value.length,
          onClick: X
        }, {
          icon: M(() => [
            s(a(z), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: M(() => [
        c.value.length ? (l(), i("div", Yt, [
          t("span", null, y(L.value), 1),
          s(a(Bl), {
            class: "mail-gallery-bar",
            value: Math.round(ae.value / (d.value ?? c.value.length) * 100),
            "show-value": !1,
            "aria-hidden": "true"
          }, null, 8, ["value"])
        ])) : C("", !0),
        h.value && !c.value.length ? (l(), i("p", Gt, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[3] || (m[3] = Z("Listing messages…", -1))
        ])) : !h.value && !p.value && !c.value.length ? (l(), i("p", Zt, "There are no messages yet.")) : C("", !0),
        t("ul", {
          ref_key: "list",
          ref: V,
          class: "mail-gallery"
        }, [
          (l(!0), i(K, null, me(c.value, (I) => (l(), i("li", {
            key: I.name,
            "data-name": I.name,
            class: ce(["mail-gallery-tile", { "mail-gallery-failed": I.state === "failed" }])
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-gallery-open",
              "aria-label": "Open " + I.title,
              onClick: (le) => b(I.name)
            }, {
              default: M(() => [
                t("span", Xt, y(I.title), 1),
                t("span", es, y(I.subject ?? ""), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"]),
            I.warning ? (l(), i("p", as, [
              s(a(z), {
                icon: "tabler:scissors",
                "aria-hidden": "true"
              }),
              Z(y(I.warning), 1)
            ])) : C("", !0),
            t("div", ls, [
              I.state === "waiting" ? (l(), i("p", ts, "Renders when shown.")) : I.state === "loading" ? (l(), i("p", ss, [
                s(a(z), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                m[4] || (m[4] = Z("Rendering…", -1))
              ])) : I.state === "failed" ? (l(), i("div", is, [
                I.problem ? (l(), O(ka, {
                  key: 0,
                  problem: I.problem,
                  draft: { kind: "message", name: I.name }
                }, null, 8, ["problem", "draft"])) : (l(), i("p", ns, y(I.failure), 1))
              ])) : (l(), i("iframe", {
                key: 3,
                sandbox: "",
                srcdoc: I.document,
                title: I.title + " preview",
                tabindex: "-1"
              }, null, 8, os))
            ])
          ], 10, Qt))), 128))
        ], 512),
        g.value || p.value ? (l(), i("div", rs, [
          p.value ? (l(), i("span", us, y(p.value), 1)) : C("", !0),
          s(a(D), {
            label: p.value ? "Retry" : "Show more messages",
            severity: "secondary",
            outlined: "",
            loading: h.value,
            onClick: m[0] || (m[0] = (I) => T(a(o)))
          }, null, 8, ["label", "loading"])
        ])) : C("", !0)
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
    return (r, n) => (l(), i("span", vs, [
      e.resource.state === "created" ? (l(), i("span", ms, y((e.resource.kind === "asset" ? "Uploaded by " : "Created by ") + a(Te)(e.resource.author_label, e.resource.author)), 1)) : (l(), i("span", fs, "Included with " + y(e.resource.origin_label), 1)),
      e.resource.state === "customized" ? (l(), O(a(Ue), {
        key: 2,
        severity: "info",
        value: e.resource.kind === "asset" ? "Replaced" : "Customized",
        class: "kx-tag-sm"
      }, null, 8, ["value"])) : C("", !0)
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
    const r = e, { library: n, capabilities: u, go: $, create: c } = pe(), g = B(() => u.value?.edit_library === !0), d = B(() => nl(u.value)), h = B(() => gt(r.section)), p = f("all"), o = f(""), w = f("");
    let S;
    ee(o, (P) => {
      clearTimeout(S), S = setTimeout(() => {
        w.value = P.trim();
      }, 250);
    }), ee(() => r.section, () => {
      o.value = w.value = "", p.value = "all";
    });
    const _ = ke([]), R = f(), j = f(), x = f(!0), V = f(!1), v = f(!1), T = f(!1), U = f(""), q = f(""), X = f(""), ae = _e(), H = () => ({ kind: h.value, state: p.value === "all" ? void 0 : p.value, q: w.value || void 0 });
    async function L(P = !1) {
      const F = ae();
      if (!g.value) {
        T.value = !0, x.value = !1;
        return;
      }
      x.value = !0;
      try {
        const G = await ie.page(H());
        if (!F()) return;
        _.value = G.items, R.value = G.next_cursor, j.value = G.total, U.value = q.value = X.value = "", T.value = !1, V.value = !0;
      } catch (G) {
        if (!F()) return;
        T.value = Ke(G), T.value && (_.value = [], R.value = j.value = void 0, V.value = !1, X.value = q.value = "");
        const re = T.value ? "" : se(G, "The mail library could not be loaded.");
        P && V.value && !T.value ? X.value = re : U.value = re;
      } finally {
        F() && (x.value = !1);
      }
    }
    async function b() {
      if (x.value || !R.value || v.value) return;
      const P = ae();
      v.value = !0, q.value = "";
      try {
        const F = await ie.page({ ...H(), cursor: R.value });
        if (!P()) return;
        _.value = [..._.value, ...F.items], R.value = F.next_cursor, j.value = F.total;
      } catch (F) {
        P() && (q.value = se(F, "More resources could not be loaded."));
      } finally {
        v.value = !1;
      }
    }
    ee([h, p, w, g], () => {
      L();
    }), We(() => L(V.value)), Le("mail.library", () => {
      L(V.value);
    });
    const A = B(() => {
      switch (h.value) {
        case "message":
          return { title: "Messages", description: "What recipients read. Each message follows its base template." };
        case "base":
          return { title: "Base templates", description: "The frame around messages: the page, the header and the footer." };
        case "part":
          return { title: "Parts", description: "Reusable pieces that templates include, such as the header, footer and buttons." };
        default:
          return { title: "All resources", description: "Everything your email is made of. Messages follow the base templates and parts they use." };
      }
    }), k = [
      { label: "All", value: "all" },
      { label: "Customized", value: "customized" },
      { label: "Created here", value: "created" },
      { label: "Original", value: "original" }
    ], m = B(() => {
      const P = h.value ? ge[h.value].toLowerCase() : "resource", F = j.value ?? _.value.length;
      return _.value.length < F ? `${_.value.length} of ${he(F, P)}` : he(F, P);
    });
    function I(P) {
      const F = P.used_by;
      return P.kind === "base" || P.kind === "asset" ? F?.messages ? he(F.messages, "message") : "—" : P.kind === "message" ? F?.recent_sources ? he(F.recent_sources, "recent sender") : "—" : "";
    }
    function le(P) {
      return P.base ? n.title("base", P.base) : "";
    }
    function oe(P) {
      P.kind === "asset" ? $({ name: "library", section: "assets", asset: P.name }) : $({ name: "resource", kind: P.kind, resource: P.name, section: "content" });
    }
    const te = B(() => V.value && !U.value && h.value && !_.value.length && p.value === "all" && !w.value), N = f(!1), E = f(!1);
    function Y() {
      g.value && (n.refresh(), L());
    }
    return (P, F) => (l(), i(K, null, [
      s(na, {
        title: A.value.title,
        description: A.value.description
      }, {
        actions: M(() => [
          d.value ? (l(), O(a(D), {
            key: 0,
            label: "Sharing",
            severity: "secondary",
            outlined: "",
            onClick: F[0] || (F[0] = (G) => E.value = !0)
          }, {
            icon: M(() => [
              s(a(z), {
                icon: "tabler:user-share",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : C("", !0),
          !T.value && (!h.value || h.value === "message") ? (l(), O(a(D), {
            key: 1,
            label: "Preview all messages",
            severity: "secondary",
            outlined: "",
            onClick: F[1] || (F[1] = (G) => N.value = !0)
          }, {
            icon: M(() => [
              s(a(z), {
                icon: "tabler:eye",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : C("", !0),
          T.value ? C("", !0) : (l(), O(a(D), {
            key: 2,
            label: h.value ? "New " + a(ge)[h.value].toLowerCase() : "New",
            onClick: F[2] || (F[2] = (G) => a(c)({ kind: h.value }))
          }, {
            icon: M(() => [
              s(a(z), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["label"]))
        ]),
        _: 1
      }, 8, ["title", "description"]),
      T.value && d.value ? (l(), i("p", bs, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        F[11] || (F[11] = Z("The mail templates are not shared with you. Use Sharing to choose who can view and edit them. ", -1))
      ])) : T.value ? (l(), i("p", ys, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        F[12] || (F[12] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : U.value ? (l(), i("div", ps, [
        t("span", null, y(U.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: F[3] || (F[3] = (G) => L())
        })
      ])) : C("", !0),
      X.value ? (l(), i("div", hs, [
        t("span", null, y(X.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: F[4] || (F[4] = (G) => L(!0))
        })
      ])) : x.value && !V.value ? (l(), i("p", gs, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        F[13] || (F[13] = Z("Loading mail library…", -1))
      ])) : te.value && h.value ? (l(), O(da, {
        key: 5,
        icon: a(ye)[h.value],
        title: "No " + a(oa)[h.value].toLowerCase() + " yet",
        hint: "Create a " + a(ge)[h.value].toLowerCase() + " from blank or from an existing one.",
        cta: "New " + a(ge)[h.value].toLowerCase(),
        "cta-icon": "tabler:plus",
        onCta: F[5] || (F[5] = (G) => a(c)({ kind: h.value }))
      }, null, 8, ["icon", "title", "hint", "cta"])) : V.value ? (l(), i(K, { key: 6 }, [
        t("div", ks, [
          s(a(Ve), {
            modelValue: p.value,
            "onUpdate:modelValue": F[6] || (F[6] = (G) => p.value = G),
            options: k,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Show resources"
          }, null, 8, ["modelValue"]),
          s(a(xa), { class: "mail-search" }, {
            default: M(() => [
              s(a(Ca), null, {
                default: M(() => [
                  s(a(z), {
                    icon: x.value ? "tabler:loader-2" : "tabler:search",
                    class: ce({ spin: x.value }),
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "class"])
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: o.value,
                "onUpdate:modelValue": F[7] || (F[7] = (G) => o.value = G),
                fluid: "",
                type: "search",
                maxlength: "1024",
                "aria-label": "Search " + A.value.title.toLowerCase(),
                placeholder: "Search names and content…"
              }, null, 8, ["modelValue", "aria-label"])
            ]),
            _: 1
          }),
          t("span", $s, y(m.value), 1)
        ]),
        _.value.length ? (l(), O(a(_a), {
          key: 1,
          value: _.value,
          "data-key": (G) => G.kind + "/" + G.name,
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": A.value.title } },
          onRowClick: F[8] || (F[8] = (G) => oe(G.data))
        }, {
          default: M(() => [
            s(a(fe), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: M(({ data: G }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: G.title,
                  onClick: xe((re) => oe(G), ["stop"])
                }, null, 8, ["label", "onClick"]),
                G.description ? (l(), i("span", _s, y(G.description), 1)) : C("", !0)
              ]),
              _: 1
            }),
            h.value ? C("", !0) : (l(), O(a(fe), {
              key: 0,
              header: "Kind",
              "header-class": "mail-col-kind",
              "body-class": "mail-col-kind"
            }, {
              body: M(({ data: G }) => [
                t("span", xs, [
                  s(a(z), {
                    icon: a(ye)[G.kind],
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  Z(y(a(ge)[G.kind]), 1)
                ])
              ]),
              _: 1
            })),
            h.value === "message" ? (l(), O(a(fe), {
              key: 1,
              header: "Base template"
            }, {
              body: M(({ data: G }) => [
                le(G) === void 0 ? (l(), O(a(Pe), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i(K, { key: 1 }, [
                  Z(y(le(G)), 1)
                ], 64))
              ]),
              _: 1
            })) : C("", !0),
            s(a(fe), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: M(({ data: G }) => [
                s(Ta, { resource: G }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            h.value !== "part" ? (l(), O(a(fe), {
              key: 2,
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: M(({ data: G }) => [
                Z(y(I(G)), 1)
              ]),
              _: 1
            })) : C("", !0),
            s(a(fe), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: M(({ data: G }) => [
                t("span", Cs, y(G.state === "original" ? "—" : a(Ga)(G.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value", "data-key", "pt"])) : (l(), i("p", ws, "Nothing matches. Try another name or a word from the template.")),
        R.value ? (l(), i("div", Vs, [
          q.value ? (l(), i("span", Ss, y(q.value), 1)) : C("", !0),
          s(a(D), {
            label: q.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: v.value,
            disabled: x.value,
            onClick: b
          }, null, 8, ["label", "loading", "disabled"])
        ])) : C("", !0)
      ], 64)) : C("", !0),
      s(cs, {
        visible: N.value,
        onClose: F[9] || (F[9] = (G) => N.value = !1)
      }, null, 8, ["visible"]),
      d.value ? (l(), O(Pt, {
        key: 7,
        visible: E.value,
        onClose: F[10] || (F[10] = (G) => E.value = !1),
        onChanged: Y
      }, null, 8, ["visible"])) : C("", !0)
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
    return (r, n) => (l(), i(K, null, [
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
        icon: M(() => [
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
        onClick: n[1] || (n[1] = (u) => r.$emit("review", u.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
});
function Rs(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ce(e) {
  const r = Rs(e);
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
function js(e, r) {
  return JSON.stringify(Ce(e)) === JSON.stringify(Ce(r));
}
function Us(e, r, n, u, $) {
  const c = { type: "object", properties: {} };
  return e === "message" ? {
    kind: e,
    name: r,
    title: n,
    description: u,
    base: $,
    subject: n,
    schema: c,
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
    schema: c,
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
  } : { kind: e, name: r, title: n, description: u, schema: c, samples: {}, html: `<p>{{ site.title }}</p>
`, text: `{{ site.title }}
` };
}
function Ls(e) {
  if (typeof e == "string") return JSON.stringify(e);
  if (typeof e == "number" || typeof e == "boolean") return String(e);
}
function Is(e) {
  const r = [], n = e.samples;
  for (const [u, $] of Object.entries(e.schema.properties)) {
    const c = Ls(n[u] ?? $.default ?? ($.type === "string" ? "" : null));
    c !== void 0 && r.push(`${JSON.stringify(u)}, ${c}`);
  }
  return r.length ? `{{ include "/part/${e.name}" map(${r.join(", ")}) }}` : `{{ include "/part/${e.name}" }}`;
}
function dl(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ assets.${e} }}` : `{{ assets[${JSON.stringify(e)}] }}`;
}
function As(e, r, n) {
  return `<img src="${dl(e)}" alt="${r.replace(/"/g, "&quot;")}" style="display:block;border:0;max-width:100%;height:auto;">`;
}
const Es = /* @__PURE__ */ new Set(["site", "sender", "message", "assets", "vars"]);
function Ns(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) && !Es.has(e) ? `{{ ${e} }}` : /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ vars.${e} }}` : `{{ vars[${JSON.stringify(e)}] }}`;
}
const Ms = "{{ block body() }}{{ end }}", zs = { class: "mail-picker-search" }, Ps = ["for"], Os = {
  key: 0,
  class: "mail-kind"
}, Ds = { key: 1 }, qs = {
  key: 0,
  class: "mail-picker-more"
}, Bs = {
  key: 1,
  class: "mail-picker-error"
}, Hs = {
  key: 0,
  role: "alert"
}, Fs = {
  key: 2,
  class: "mail-picker-more"
}, Ge = /* @__PURE__ */ ne({
  __name: "ResourcePicker",
  props: /* @__PURE__ */ ma({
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
    const r = e, n = Ka(e, "modelValue"), { library: u } = pe(), $ = f(""), c = ke([]), g = f(!1), d = f(!1), h = f(!1), p = f(""), o = be(), w = _e();
    async function S() {
      const T = w();
      h.value = !0, p.value = "";
      try {
        const U = r.names?.slice(0, ze), q = U && !U.length ? { items: [] } : await u.search(r.kind, $.value || void 0, U);
        if (!T()) return;
        c.value = q.items, g.value = !!q.next_cursor || (r.names?.length ?? 0) > ze, d.value = !0, p.value = "";
      } catch (U) {
        T() && (p.value = se(U, "The choices could not be loaded."));
      } finally {
        T() && (h.value = !1);
      }
    }
    let _;
    ee($, () => {
      clearTimeout(_), _ = setTimeout(() => {
        S();
      }, 250);
    }), ee(() => [r.kind, r.names?.join(",")], () => {
      d.value = !1, c.value = [], g.value = !1, p.value = "", S();
    }), sa(() => clearTimeout(_));
    function R() {
      !d.value && !h.value && S();
    }
    const j = B(() => `Loading ${oa[r.kind].toLowerCase()}…`), x = B(() => h.value || !d.value && !p.value ? j.value : p.value ? p.value : $.value ? "Nothing matches." : "Nothing to choose yet."), V = B(() => {
      const T = c.value.filter((q) => q.name !== r.exclude).map((q) => ({ value: q.name, label: q.title })), U = n.value;
      return U && !T.some((q) => q.value === U) && !r.extra?.some((q) => q.value === U) && T.unshift({ value: U, label: u.title(r.kind, U) ?? U }), [...r.extra ?? [], ...T];
    }), v = B(() => {
      const T = n.value;
      return T ? r.extra?.find((U) => U.value === T)?.label ?? u.title(r.kind, T) : "";
    });
    return (T, U) => (l(), O(a(Fe), {
      modelValue: n.value,
      "onUpdate:modelValue": U[3] || (U[3] = (q) => n.value = q),
      options: V.value,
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
      onBeforeShow: R
    }, {
      header: M(() => [
        t("div", zs, [
          t("label", {
            class: "mail-sr-only",
            for: a(o)
          }, "Search " + y(e.label.toLowerCase()), 9, Ps),
          s(a(ve), {
            id: a(o),
            modelValue: $.value,
            "onUpdate:modelValue": U[0] || (U[0] = (q) => $.value = q),
            type: "search",
            size: "small",
            fluid: "",
            placeholder: "Search…",
            onKeydown: U[1] || (U[1] = xe(() => {
            }, ["stop"]))
          }, null, 8, ["id", "modelValue"])
        ])
      ]),
      value: M(({ value: q, placeholder: X }) => [
        q ? (l(), i("span", Os, [
          s(a(z), {
            icon: a(ye)[e.kind],
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Z(y(v.value ?? ""), 1)
        ])) : (l(), i("span", Ds, y(X), 1))
      ]),
      footer: M(() => [
        h.value && V.value.length ? (l(), i("p", qs, y(j.value), 1)) : p.value ? (l(), i("div", Bs, [
          V.value.length ? (l(), i("span", Hs, y(p.value), 1)) : C("", !0),
          s(a(D), {
            type: "button",
            size: "small",
            text: "",
            label: "Retry",
            onClick: U[2] || (U[2] = xe((q) => S(), ["stop"]))
          })
        ])) : g.value ? (l(), i("p", Fs, "Showing the first matches. Search to find others.")) : C("", !0)
      ]),
      _: 1
    }, 8, ["modelValue", "options", "input-id", "placeholder", "aria-label", "disabled", "show-clear", "fluid", "empty-message"]));
  }
}), Js = {
  class: "mail-preview",
  "aria-label": "Preview"
}, Ws = { class: "mail-preview-bar" }, Ks = {
  key: 0,
  class: "mail-preview-with"
}, Ys = ["for"], Gs = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Zs = {
  key: 1,
  class: "mail-field-hint"
}, Qs = {
  key: 1,
  class: "mail-preview-busy",
  role: "status"
}, Xs = {
  key: 2,
  class: "mail-preview-envelope"
}, ei = ["aria-busy"], ai = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, li = {
  key: 1,
  class: "mail-muted mail-preview-empty"
}, ti = ["srcdoc", "title"], si = {
  key: 1,
  class: "mail-preview-text"
}, ii = {
  key: 3,
  class: "mail-preview-foot mail-preview-problem",
  role: "status"
}, ni = {
  key: 4,
  class: "mail-preview-foot mail-preview-problem",
  role: "alert"
}, oi = {
  key: 5,
  class: "mail-preview-foot"
}, ri = /* @__PURE__ */ ne({
  __name: "PreviewPane",
  props: {
    draft: {},
    messages: {}
  },
  emits: ["problem"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: $, delivery: c } = pe(), g = { message: be() }, d = f("email"), h = f("desktop"), p = [{ label: "Email", value: "email" }, { label: "Plain text", value: "text" }], o = [{ label: "Desktop", value: "desktop", icon: "tabler:device-desktop" }, { label: "Phone", value: "phone", icon: "tabler:device-mobile" }], w = f(""), S = f(""), _ = f("");
    async function R() {
      if (n.draft.kind === "message") return;
      const m = n.messages?.slice(0, ze);
      try {
        const I = m && !m.length ? void 0 : await $.search("message", void 0, m);
        S.value = I?.items[0]?.name ?? "", (!w.value || n.messages && !n.messages.includes(w.value)) && (w.value = S.value), _.value = "";
      } catch (I) {
        _.value = se(I, "The messages could not be loaded.");
      }
    }
    ee(() => n.messages?.join(","), () => {
      R();
    }, { immediate: !0 });
    const j = B(() => n.draft.kind !== "message" && w.value && w.value === S.value ? "The first message in the library. Choose another to see it around different content." : ""), x = B(() => n.draft.kind === "message" ? n.draft.name : w.value), V = ke(), v = f(!1), T = f(), U = f(""), q = _e();
    let X, ae = !1, H = !1;
    async function L() {
      const m = x.value;
      if (!m) return;
      if (ae) {
        H = !0;
        return;
      }
      ae = !0;
      const I = q();
      v.value = !0;
      try {
        const le = await ie.preview(m, [n.draft]);
        if (!I()) return;
        V.value = le, T.value = void 0, U.value = "";
      } catch (le) {
        if (!I()) return;
        const oe = Je(le);
        T.value = oe ? { ...oe, previewOf: m } : void 0, U.value = T.value ? "" : se(le, "The preview could not be rendered.");
      } finally {
        ae = !1, I() && (v.value = !1), H && (H = !1, L());
      }
    }
    function b() {
      clearTimeout(X), X = setTimeout(() => {
        L();
      }, 450);
    }
    ee(() => JSON.stringify(n.draft), b), ee(x, () => {
      V.value = void 0, L();
    }, { immediate: !0 }), ee(T, (m) => u("problem", m)), sa(() => clearTimeout(X));
    const A = B(() => V.value?.html ? Sa(V.value.html, V.value.inline_assets) : ""), k = B(() => {
      const m = c.value?.from;
      return m ? m.name ? `${m.name} <${m.address}>` : m.address : "";
    });
    return (m, I) => (l(), i("section", Js, [
      t("div", Ws, [
        s(a(Ve), {
          modelValue: d.value,
          "onUpdate:modelValue": I[0] || (I[0] = (le) => d.value = le),
          options: p,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview format"
        }, null, 8, ["modelValue"]),
        d.value === "email" ? (l(), O(a(Ve), {
          key: 0,
          modelValue: h.value,
          "onUpdate:modelValue": I[1] || (I[1] = (le) => h.value = le),
          options: o,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview width"
        }, {
          option: M(({ option: le }) => [
            s(a(z), {
              class: "mail-preview-format-icon",
              icon: le.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            Z(y(le.label), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])) : C("", !0)
      ]),
      e.draft.kind !== "message" ? (l(), i("div", Ks, [
        t("label", {
          for: g.message
        }, "Preview with", 8, Ys),
        s(Ge, {
          class: "mail-preview-picker",
          modelValue: w.value,
          "onUpdate:modelValue": I[2] || (I[2] = (le) => w.value = le),
          kind: "message",
          label: "Preview with",
          "input-id": g.message,
          names: e.messages,
          placeholder: "Choose a message…"
        }, null, 8, ["modelValue", "input-id", "names"]),
        _.value ? (l(), i("small", Gs, y(_.value), 1)) : j.value ? (l(), i("small", Zs, y(j.value), 1)) : C("", !0)
      ])) : C("", !0),
      v.value && V.value ? (l(), i("p", Qs, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        I[3] || (I[3] = Z("Updating the preview…", -1))
      ])) : C("", !0),
      V.value ? (l(), i("dl", Xs, [
        k.value ? (l(), i(K, { key: 0 }, [
          I[4] || (I[4] = t("dt", null, "From", -1)),
          t("dd", null, y(k.value), 1)
        ], 64)) : C("", !0),
        I[5] || (I[5] = t("dt", null, "Subject", -1)),
        t("dd", null, y(V.value.subject), 1)
      ])) : C("", !0),
      t("div", {
        class: ce(["mail-preview-body", ["mail-preview-" + h.value, { "mail-preview-stale": T.value || U.value }]]),
        "aria-busy": v.value
      }, [
        !V.value && v.value ? (l(), i("p", ai, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          I[6] || (I[6] = Z("Rendering preview…", -1))
        ])) : x.value ? V.value ? (l(), i(K, { key: 2 }, [
          d.value === "email" ? (l(), i("iframe", {
            key: 0,
            class: "mail-preview-frame",
            sandbox: "",
            srcdoc: A.value,
            title: "Email preview: " + (V.value.subject ?? "")
          }, null, 8, ti)) : (l(), i("pre", si, y(V.value.text), 1))
        ], 64)) : C("", !0) : (l(), i("p", li, "Choose a message to see this " + y(e.draft.kind === "base" ? "base template" : "part") + " around real content.", 1))
      ], 10, ei),
      (l(!0), i(K, null, me(V.value?.warnings ?? [], (le) => (l(), i("p", {
        key: le.code,
        class: "mail-preview-foot mail-preview-warning",
        role: "status"
      }, [
        s(a(z), {
          icon: "tabler:scissors",
          "aria-hidden": "true"
        }),
        t("span", null, y(a(Ya)(le)), 1)
      ]))), 128)),
      T.value ? (l(), i("p", ii, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, y(V.value ? "The preview shows the last version that rendered." : "Nothing to show until it renders.") + " The problem is shown beside the source.", 1)
      ])) : U.value ? (l(), i("p", ni, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, y(U.value), 1)
      ])) : (l(), i("p", oi, [
        s(a(z), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        Z(" " + y(e.draft.kind === "message" ? "Filled with the sample values from Variables." : "Your unsaved version around a real message, filled with its sample values."), 1)
      ]))
    ]));
  }
}), ui = { class: "kx-modal-head-icon" }, di = { class: "kx-modal-head-text" }, ci = { class: "kx-modal-head-sub" }, vi = { class: "mail-change-list" }, mi = { class: "mail-muted" }, fi = { class: "mail-field" }, bi = ["for"], yi = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "alert"
}, pi = { class: "mail-failure-body" }, hi = { class: "mail-dependents" }, gi = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, ki = /* @__PURE__ */ ne({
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
    const n = e, u = r, { library: $, go: c } = pe(), g = f(""), d = be();
    ee(() => n.visible, (w) => {
      w && (g.value = n.suggestedNote ?? "");
    }), we(() => n.visible);
    const h = B(() => {
      const w = n.saved, S = n.draft, _ = [];
      return (w.title !== S.title || w.description !== S.description) && _.push("Name and description"), w.base !== S.base && _.push(`Base template: ${$.title("base", S.base ?? "") ?? S.base}`), w.subject !== S.subject && _.push("Subject"), w.html !== S.html && _.push("HTML"), w.text !== S.text && _.push("Plain text"), (JSON.stringify(w.schema.properties) !== JSON.stringify(S.schema.properties) || JSON.stringify(w.schema.required ?? []) !== JSON.stringify(S.schema.required ?? [])) && _.push(S.kind === "message" ? "Variables" : "Inputs"), JSON.stringify(w.samples) !== JSON.stringify(S.samples) && _.push("Sample values"), _;
    }), p = B(() => n.draft.kind === "message" ? "Email sent after you save uses this version." : `Every message that uses this ${ge[n.draft.kind].toLowerCase()} changes when you save.`), o = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (w, S) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !e.busy,
      "close-on-escape": !e.busy,
      class: "mail-dialog",
      pt: o,
      "aria-label": "Review changes",
      "onUpdate:visible": S[3] || (S[3] = (_) => {
        _ || u("close");
      })
    }, {
      header: M(() => [
        t("span", ui, [
          s(a(z), {
            icon: "tabler:checklist",
            "aria-hidden": "true"
          })
        ]),
        t("span", di, [
          S[4] || (S[4] = t("span", { class: "kx-modal-head-title" }, "Review changes", -1)),
          t("span", ci, y(e.draft.title), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Keep editing",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: S[2] || (S[2] = (_) => u("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Save",
          type: "submit",
          form: "mail-review",
          loading: e.busy,
          disabled: !!e.dependents
        }, null, 8, ["loading", "disabled"])
      ]),
      default: M(() => [
        t("form", {
          id: "mail-review",
          class: "mail-form",
          onSubmit: S[1] || (S[1] = xe((_) => u("save", g.value.trim()), ["prevent"]))
        }, [
          t("div", null, [
            S[5] || (S[5] = t("p", { class: "mail-field-label" }, "Changed", -1)),
            t("ul", vi, [
              (l(!0), i(K, null, me(h.value, (_) => (l(), i("li", { key: _ }, y(_), 1))), 128))
            ])
          ]),
          t("p", mi, y(p.value) + " The previous version stays in History.", 1),
          t("div", fi, [
            t("label", {
              class: "mail-field-label",
              for: a(d)
            }, "Note for History", 8, bi),
            s(a(ve), {
              id: a(d),
              modelValue: g.value,
              "onUpdate:modelValue": S[0] || (S[0] = (_) => g.value = _),
              placeholder: "What changed and why…",
              disabled: e.busy
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          e.dependents ? (l(), i("div", yi, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("div", pi, [
              t("strong", null, y(e.dependents.names.length === 1 ? "1 message would break" : e.dependents.names.length + " messages would break") + ".", 1),
              t("span", null, y(e.dependents.reason), 1),
              t("span", hi, [
                (l(!0), i(K, null, me(e.dependents.names, (_) => (l(), O(a(D), {
                  key: _,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: a($).title("message", _) ?? _,
                  onClick: (R) => {
                    u("close"), a(c)({ name: "resource", kind: "message", resource: _, section: "content" });
                  }
                }, null, 8, ["label", "onClick"]))), 128))
              ])
            ])
          ])) : e.error ? (l(), i("p", gi, y(e.error), 1)) : C("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), $i = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, wi = { class: "kx-modal-head-icon" }, _i = { class: "kx-modal-head-text" }, xi = { class: "kx-modal-head-title" }, Ci = { class: "mail-field" }, Vi = ["for"], Si = { class: "kx-modal-head-icon" }, Ti = { class: "kx-modal-head-text" }, Ri = { class: "kx-modal-head-title" }, ji = /* @__PURE__ */ ne({
  __name: "InsertMenu",
  props: {
    draft: {},
    face: {}
  },
  emits: ["insert"],
  setup(e, { expose: r, emit: n }) {
    const u = e, $ = n, { library: c } = pe(), g = f(), d = f(""), h = f({});
    async function p(L) {
      try {
        const b = await c.search(L);
        h.value = { ...h.value, [L]: b };
      } catch (b) {
        d.value = se(b, L === "part" ? "The parts could not be loaded." : "The images could not be loaded.");
      }
    }
    function o(L) {
      d.value = "", h.value = {}, p("part"), u.face === "html" && p("asset"), g.value?.toggle(L);
    }
    const w = f(), S = f();
    we(() => !!w.value);
    function _(L) {
      S.value = void 0, w.value = L;
    }
    function R() {
      const L = w.value, b = S.value;
      w.value = void 0, !(!L || !b) && (L === "part" ? V(b) : q(b, c.title("asset", b) ?? b));
    }
    r({ toggle: o });
    const j = [
      { name: "site.title", label: "Workspace name" },
      { name: "site.url", label: "Workspace address" },
      { name: "sender.name", label: "Sender’s name" },
      { name: "message.subject", label: "Subject" }
    ], x = (L) => ({ label: L, disabled: !0, icon: "tabler:loader-2" });
    async function V(L) {
      d.value = "";
      try {
        $("insert", Is(await ie.get({ kind: "part", name: L })));
      } catch (b) {
        d.value = se(b, "The part could not be read.");
      }
    }
    const v = f(), T = f(""), U = be();
    we(() => !!v.value);
    async function q(L, b) {
      d.value = "";
      try {
        await ie.get({ kind: "asset", name: L }), v.value = { name: L, title: b }, T.value = b;
      } catch (A) {
        d.value = se(A, "The image could not be read.");
      }
    }
    function X() {
      v.value && ($("insert", As(v.value.name, T.value)), v.value = void 0);
    }
    const ae = B(() => {
      const L = Object.entries(u.draft.schema.properties).map(([m]) => ({
        label: m,
        icon: "tabler:variable",
        command: () => $("insert", u.draft.kind === "part" ? `{{ .${m} }}` : Ns(m))
      })), b = [{
        label: u.draft.kind === "part" ? "Inputs and values" : "Variables and values",
        items: [...L, ...j.map((m) => ({
          label: m.label,
          icon: "tabler:world",
          command: () => $("insert", `{{ ${m.name} }}`)
        }))]
      }], A = h.value.part, k = (A?.items ?? []).filter((m) => !(u.draft.kind === "part" && m.name === u.draft.name));
      if (b.push({ label: "Parts", items: A ? k.length ? [
        ...k.map((m) => ({ label: m.title, icon: ye.part, command: () => {
          V(m.name);
        } })),
        ...A.next_cursor ? [{ label: "Find another part…", icon: "tabler:search", command: () => _("part") }] : []
      ] : [{ label: "There are no parts to include yet.", disabled: !0 }] : [x("Loading parts…")] }), u.face === "html") {
        const m = h.value.asset, I = m?.items ?? [];
        b.push({ label: "Images", items: m ? I.length ? [
          ...I.map((le) => ({ label: le.title, icon: ye.asset, command: () => {
            q(le.name, le.title);
          } })),
          ...m.next_cursor ? [{ label: "Find another image…", icon: "tabler:search", command: () => _("asset") }] : []
        ] : [{ label: "There are no images yet. Upload one in Images.", disabled: !0 }] : [x("Loading images…")] });
      }
      return u.draft.kind === "base" && b.push({ label: "Layout", items: [{
        label: "Message body",
        icon: "tabler:layout-rows",
        command: () => $("insert", Ms)
      }] }), b;
    }), H = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (L, b) => (l(), i(K, null, [
      s(a(Hl), {
        ref_key: "menu",
        ref: g,
        model: ae.value,
        popup: "",
        "aria-label": "Insert into " + (e.face === "html" ? "HTML" : "plain text"),
        pt: { root: { style: "max-height: min(420px, 70vh); overflow-y: auto; min-width: 260px" } }
      }, {
        itemicon: M(({ item: A, class: k }) => [
          A.icon ? (l(), O(a(z), {
            key: 0,
            icon: A.icon,
            class: ce(k),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"])) : C("", !0)
        ]),
        _: 1
      }, 8, ["model", "aria-label"]),
      d.value ? (l(), i("p", $i, y(d.value), 1)) : C("", !0),
      s(a(Se), {
        visible: !!v.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: H,
        "aria-label": "Insert image",
        "onUpdate:visible": b[2] || (b[2] = (A) => {
          A || (v.value = void 0);
        })
      }, {
        header: M(() => [
          t("span", wi, [
            s(a(z), {
              icon: "tabler:photo-plus",
              "aria-hidden": "true"
            })
          ]),
          t("span", _i, [
            t("span", xi, "Insert " + y(v.value?.title), 1),
            b[6] || (b[6] = t("span", { class: "kx-modal-head-sub" }, "Added at the cursor in HTML.", -1))
          ])
        ]),
        footer: M(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: b[1] || (b[1] = (A) => v.value = void 0)
          }),
          s(a(D), {
            label: "Insert image",
            type: "submit",
            form: "mail-insert-image"
          })
        ]),
        default: M(() => [
          t("form", {
            id: "mail-insert-image",
            class: "mail-form",
            onSubmit: xe(X, ["prevent"])
          }, [
            t("div", Ci, [
              t("label", {
                class: "mail-field-label",
                for: a(U)
              }, "Alternative text", 8, Vi),
              s(a(ve), {
                id: a(U),
                modelValue: T.value,
                "onUpdate:modelValue": b[0] || (b[0] = (A) => T.value = A),
                autofocus: ""
              }, null, 8, ["id", "modelValue"]),
              b[7] || (b[7] = t("small", { class: "mail-field-hint" }, "Shown when the image does not load, and read aloud by screen readers.", -1))
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible"]),
      s(a(Se), {
        visible: !!w.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: H,
        "aria-label": w.value === "part" ? "Find a part" : "Find an image",
        "onUpdate:visible": b[5] || (b[5] = (A) => {
          A || (w.value = void 0);
        })
      }, {
        header: M(() => [
          t("span", Si, [
            s(a(z), {
              icon: w.value === "part" ? a(ye).part : a(ye).asset,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          t("span", Ti, [
            t("span", Ri, y(w.value === "part" ? "Insert a part" : "Insert an image"), 1),
            b[8] || (b[8] = t("span", { class: "kx-modal-head-sub" }, "Search the library, then insert at the cursor.", -1))
          ])
        ]),
        footer: M(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: b[4] || (b[4] = (A) => w.value = void 0)
          }),
          s(a(D), {
            label: "Insert",
            disabled: !S.value,
            onClick: R
          }, null, 8, ["disabled"])
        ]),
        default: M(() => [
          w.value ? (l(), O(Ge, {
            key: 0,
            modelValue: S.value,
            "onUpdate:modelValue": b[3] || (b[3] = (A) => S.value = A),
            kind: w.value,
            label: w.value === "part" ? "Part" : "Image",
            fluid: "",
            exclude: w.value === "part" && e.draft.kind === "part" ? e.draft.name : void 0,
            placeholder: "Choose…"
          }, null, 8, ["modelValue", "kind", "label", "exclude"])) : C("", !0)
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])
    ], 64));
  }
}), Ui = ["disabled", "inert"], Li = { class: "mail-form" }, Ii = { class: "mail-field" }, Ai = ["for"], Ei = { class: "mail-field" }, Ni = ["for"], Mi = { class: "mail-field-hint" }, zi = { class: "mail-mono" }, Pi = { class: "mail-field" }, Oi = ["for"], Di = { class: "mail-base-row" }, qi = ["id"], Bi = { class: "mail-code-frame mail-code-subject" }, Hi = { class: "mail-face-bar" }, Fi = { class: "mail-code-frame mail-code-body" }, Ji = /* @__PURE__ */ ne({
  __name: "SourceEditor",
  props: {
    draft: {},
    problem: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const r = fa(() => import("./CodeEditor-CCN_mhSU.js")), n = e, { go: u } = pe(), $ = { base: be(), title: be(), description: be(), face: be() }, c = f("html"), g = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], d = f(), h = f();
    function p(S) {
      d.value?.insert(S);
    }
    const o = B(() => {
      const S = n.problem;
      if (S)
        return S.face === "html" || S.face === "text" || S.face === "subject" ? S.face : c.value;
    }), w = B(() => (n.draft.kind === "message" ? "Body" : "Source") + (c.value === "html" ? ", HTML" : ", plain text"));
    return (S, _) => (l(), i("fieldset", {
      class: "mail-source-column",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      s(Za, { label: "Name and description" }, {
        default: M(() => [
          t("div", Li, [
            t("div", Ii, [
              t("label", {
                class: "mail-field-label",
                for: $.title
              }, "Name", 8, Ai),
              s(a(ve), {
                id: $.title,
                modelValue: e.draft.title,
                "onUpdate:modelValue": _[0] || (_[0] = (R) => e.draft.title = R)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", Ei, [
              t("label", {
                class: "mail-field-label",
                for: $.description
              }, "Description", 8, Ni),
              s(a(ve), {
                id: $.description,
                modelValue: e.draft.description,
                "onUpdate:modelValue": _[1] || (_[1] = (R) => e.draft.description = R)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("p", Mi, [
              _[9] || (_[9] = Z("Reference ", -1)),
              t("span", zi, y(e.draft.name), 1),
              Z(", used to " + y(e.draft.kind === "message" ? "send" : "include") + " it. It cannot change.", 1)
            ])
          ])
        ]),
        _: 1
      }),
      e.draft.kind === "message" ? (l(), i(K, { key: 0 }, [
        t("div", Pi, [
          t("label", {
            class: "mail-field-label",
            for: $.base
          }, "Base template", 8, Oi),
          t("div", Di, [
            s(Ge, {
              modelValue: e.draft.base,
              "onUpdate:modelValue": _[2] || (_[2] = (R) => e.draft.base = R),
              kind: "base",
              label: "Base template",
              "input-id": $.base,
              class: "mail-base-select"
            }, null, 8, ["modelValue", "input-id"]),
            e.draft.base ? (l(), O(a(D), {
              key: 0,
              text: "",
              label: "Open",
              severity: "secondary",
              onClick: _[3] || (_[3] = (R) => a(u)({ name: "resource", kind: "base", resource: e.draft.base, section: "content" }))
            })) : C("", !0)
          ])
        ]),
        t("div", {
          class: ce(["mail-field", { "mail-field-invalid": o.value === "subject" }])
        }, [
          t("span", {
            id: $.face + "-subject",
            class: "mail-field-label"
          }, "Subject", 8, qi),
          t("div", Bi, [
            s(a(r), {
              modelValue: e.draft.subject,
              "onUpdate:modelValue": _[4] || (_[4] = (R) => e.draft.subject = R),
              label: "Subject"
            }, null, 8, ["modelValue"])
          ]),
          e.problem && o.value === "subject" ? (l(), O(ka, {
            key: 0,
            problem: e.problem,
            draft: e.draft
          }, null, 8, ["problem", "draft"])) : C("", !0)
        ], 2)
      ], 64)) : C("", !0),
      t("div", {
        class: ce(["mail-field", { "mail-field-invalid": e.problem && o.value !== "subject" }])
      }, [
        t("div", Hi, [
          s(a(Ve), {
            modelValue: c.value,
            "onUpdate:modelValue": _[5] || (_[5] = (R) => c.value = R),
            options: g,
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
            onClick: _[6] || (_[6] = (R) => h.value?.toggle(R))
          }, {
            icon: M(() => [
              s(a(z), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        t("div", Fi, [
          c.value === "html" ? (l(), O(a(r), {
            ref_key: "editor",
            ref: d,
            key: "html",
            modelValue: e.draft.html,
            "onUpdate:modelValue": _[7] || (_[7] = (R) => e.draft.html = R),
            label: w.value
          }, null, 8, ["modelValue", "label"])) : (l(), O(a(r), {
            ref_key: "editor",
            ref: d,
            key: "text",
            modelValue: e.draft.text,
            "onUpdate:modelValue": _[8] || (_[8] = (R) => e.draft.text = R),
            label: w.value
          }, null, 8, ["modelValue", "label"]))
        ]),
        e.problem && o.value !== "subject" ? (l(), O(ka, {
          key: 0,
          problem: e.problem,
          draft: e.draft
        }, null, 8, ["problem", "draft"])) : C("", !0)
      ], 2),
      s(ji, {
        ref_key: "inserter",
        ref: h,
        draft: e.draft,
        face: c.value,
        onInsert: p
      }, null, 8, ["draft", "face"])
    ], 8, Ui));
  }
}), Wi = { class: "mail-value-field" }, Ki = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Ja = /* @__PURE__ */ ne({
  __name: "ValueField",
  props: /* @__PURE__ */ ma({
    type: {},
    itemType: {},
    label: {},
    disabled: { type: Boolean }
  }, {
    modelValue: { type: [null, Boolean, Number, String, Array, Object] },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ ma(["invalid"], ["update:modelValue"]),
  setup(e, { emit: r }) {
    const n = e, u = Ka(e, "modelValue"), $ = r, c = (V) => V === null || ["string", "number", "boolean"].includes(typeof V), g = (V) => V === void 0 || Array.isArray(V) && V.every(c), d = (V) => V === void 0 || !!V && typeof V == "object" && !Array.isArray(V) && Object.values(V).every((v) => typeof v == "string"), h = f(!1);
    ee(() => n.type, () => {
      h.value = !1;
    });
    const p = B(() => h.value ? "written" : n.type === "array" ? g(u.value) ? "list" : "written" : n.type === "object" ? d(u.value) ? "record" : "written" : n.type), o = B({
      get: () => Array.isArray(u.value) ? u.value.map((V) => V === null ? "" : String(V)).join(`
`) : "",
      set: (V) => {
        const v = V.split(`
`).map((U) => U.trim()).filter(Boolean), T = n.itemType === "number" || n.itemType === "integer";
        u.value = v.length ? v.map((U) => T && U !== "" && !Number.isNaN(Number(U)) ? Number(U) : U) : void 0;
      }
    }), w = f([]);
    ee(u, (V) => {
      if (p.value !== "record") return;
      const v = V ?? {};
      JSON.stringify(Object.fromEntries(w.value.filter((T) => T.key).map((T) => [T.key, T.value]))) !== JSON.stringify(v) && (w.value = Object.entries(v).map(([T, U]) => ({ key: T, value: U })));
    }, { immediate: !0 });
    function S() {
      const V = w.value.filter((v) => v.key.trim());
      u.value = V.length ? Object.fromEntries(V.map((v) => [v.key.trim(), v.value])) : void 0;
    }
    const _ = f(""), R = f("");
    ee([u, p], () => {
      p.value === "written" && !R.value && (_.value = u.value === void 0 ? "" : JSON.stringify(u.value, null, 2));
    }, { immediate: !0 });
    function j(V) {
      if (_.value = V, !V.trim()) {
        R.value = "", u.value = void 0;
        return;
      }
      try {
        const v = JSON.parse(V), T = n.type === "array" ? Array.isArray(v) : !!v && typeof v == "object" && !Array.isArray(v);
        R.value = T ? "" : n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.', T && (u.value = v);
      } catch {
        R.value = n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.';
      }
    }
    ee(R, (V) => $("invalid", V), { immediate: !0 });
    const x = [{ label: "Yes", value: !0 }, { label: "No", value: !1 }];
    return (V, v) => (l(), i("div", Wi, [
      p.value === "string" ? (l(), O(a(ve), {
        key: 0,
        "model-value": typeof u.value == "string" ? u.value : "",
        "aria-label": e.label,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": v[0] || (v[0] = (T) => u.value = T || void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : p.value === "number" || p.value === "integer" ? (l(), O(a(Jl), {
        key: 1,
        "model-value": typeof u.value == "number" ? u.value : null,
        "aria-label": e.label,
        "max-fraction-digits": p.value === "integer" ? 0 : 6,
        "use-grouping": !1,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": v[1] || (v[1] = (T) => u.value = T ?? void 0)
      }, null, 8, ["model-value", "aria-label", "max-fraction-digits", "disabled"])) : p.value === "boolean" ? (l(), O(a(Ve), {
        key: 2,
        "model-value": typeof u.value == "boolean" ? u.value : null,
        options: x,
        "option-label": "label",
        "option-value": "value",
        "aria-label": e.label,
        disabled: e.disabled,
        "onUpdate:modelValue": v[2] || (v[2] = (T) => u.value = typeof T == "boolean" ? T : void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : p.value === "list" ? (l(), O(a(ya), {
        key: 3,
        modelValue: o.value,
        "onUpdate:modelValue": v[3] || (v[3] = (T) => o.value = T),
        "aria-label": e.label,
        rows: "3",
        "auto-resize": "",
        disabled: e.disabled,
        fluid: "",
        placeholder: "One item per line"
      }, null, 8, ["modelValue", "aria-label", "disabled"])) : p.value === "record" ? (l(), i(K, { key: 4 }, [
        (l(!0), i(K, null, me(w.value, (T, U) => (l(), i("div", {
          key: U,
          class: "mail-value-entry"
        }, [
          s(a(ve), {
            modelValue: T.key,
            "onUpdate:modelValue": [(q) => T.key = q, S],
            "aria-label": e.label + ", name " + (U + 1),
            placeholder: "Name",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(ve), {
            modelValue: T.value,
            "onUpdate:modelValue": [(q) => T.value = q, S],
            "aria-label": e.label + ", value " + (U + 1),
            placeholder: "Value",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(D), {
            text: "",
            severity: "secondary",
            size: "small",
            "aria-label": "Remove " + (T.key || "entry"),
            disabled: e.disabled,
            onClick: (q) => {
              w.value.splice(U, 1), S();
            }
          }, {
            icon: M(() => [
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
          onClick: v[4] || (v[4] = (T) => w.value.push({ key: "", value: "" }))
        }, {
          icon: M(() => [
            s(a(z), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 64)) : (l(), i(K, { key: 5 }, [
        s(a(ya), {
          "model-value": _.value,
          "aria-label": e.label,
          rows: "3",
          "auto-resize": "",
          class: "mail-mono-input",
          invalid: !!R.value,
          disabled: e.disabled,
          fluid: "",
          "onUpdate:modelValue": j
        }, null, 8, ["model-value", "aria-label", "invalid", "disabled"]),
        R.value ? (l(), i("small", Ki, y(R.value), 1)) : C("", !0)
      ], 64)),
      (e.type === "array" || e.type === "object") && p.value !== "written" ? (l(), O(a(D), {
        key: 6,
        link: "",
        size: "small",
        class: "mail-inline-link",
        label: "Write it as data",
        disabled: e.disabled,
        onClick: v[5] || (v[5] = (T) => h.value = !0)
      }, null, 8, ["disabled"])) : C("", !0)
    ]));
  }
}), Yi = ["disabled", "inert"], Gi = { class: "mail-sr-only" }, Zi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Qi = {
  key: 1,
  class: "mail-muted"
}, Xi = ["aria-label"], en = { class: "mail-variable-grid" }, an = { class: "mail-field" }, ln = { class: "mail-field" }, tn = { class: "mail-field" }, sn = ["id"], nn = { class: "mail-variable-check" }, on = { class: "mail-field" }, rn = { class: "mail-variable-values" }, un = {
  key: 0,
  class: "mail-field"
}, dn = { class: "mail-field" }, cn = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, vn = /* @__PURE__ */ ne({
  __name: "VariablesEditor",
  props: {
    draft: {},
    label: {},
    problem: {},
    disabled: { type: Boolean }
  },
  emits: ["invalid"],
  setup(e, { emit: r }) {
    const n = e, u = r, $ = [
      { value: "string", label: "Text" },
      { value: "number", label: "Number" },
      { value: "integer", label: "Whole number" },
      { value: "boolean", label: "Yes or no" },
      { value: "array", label: "List" },
      { value: "object", label: "Record" }
    ];
    let c = 0;
    function g(R) {
      const j = new Set(R.schema.required ?? []);
      return Object.entries(R.schema.properties).map(([x, V]) => {
        const v = V.items;
        return {
          id: c++,
          name: x,
          schema: V,
          title: typeof V.title == "string" ? V.title : "",
          type: $.some((T) => T.value === V.type) ? V.type : "string",
          itemType: typeof v?.type == "string" ? v.type : void 0,
          required: j.has(x),
          description: typeof V.description == "string" ? V.description : "",
          sample: R.samples[x],
          fallback: V.default,
          valueErrors: { sample: "", fallback: "" }
        };
      });
    }
    const d = f([]);
    d.value = g(n.draft), ee(() => n.draft, (R) => {
      d.value = g(R);
    });
    function h(R, j) {
      if (j === void 0) return !0;
      switch (R.type) {
        case "string":
          return typeof j == "string";
        case "number":
          return typeof j == "number";
        case "integer":
          return typeof j == "number" && Number.isInteger(j);
        case "boolean":
          return typeof j == "boolean";
        case "array":
          return Array.isArray(j);
        default:
          return !!j && typeof j == "object" && !Array.isArray(j);
      }
    }
    function p(R, j) {
      R.type = j, h(R, R.sample) || (R.sample = void 0), h(R, R.fallback) || (R.fallback = void 0);
    }
    const o = B(() => d.value.map((R) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(R.name) ? d.value.some((j) => j !== R && j.name === R.name) ? "Another one has this name." : R.valueErrors.sample || R.valueErrors.fallback || "" : "Use letters, digits and underscores, starting with a letter."));
    ee(o, (R) => u("invalid", R.some(Boolean)), { immediate: !0 }), ee(d, (R) => {
      if (o.value.some(Boolean)) return;
      const j = {}, x = {};
      for (const v of R) {
        const T = { ...v.schema, type: v.type };
        for (const [U, q] of [["title", v.title], ["description", v.description]])
          q ? T[U] = q : delete T[U];
        v.fallback !== void 0 ? T.default = v.fallback : delete T.default, j[v.name] = T, v.sample !== void 0 && (x[v.name] = v.sample);
      }
      const V = R.filter((v) => v.required).map((v) => v.name);
      n.draft.schema = { ...n.draft.schema, properties: j, required: V.length ? V : void 0 }, n.draft.samples = x;
    }, { deep: !0 });
    function w() {
      let R = d.value.length + 1;
      for (; d.value.some((j) => j.name === `value_${R}`); ) R++;
      d.value.push({
        id: c++,
        name: `value_${R}`,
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
    const S = B(() => n.draft.kind === "part"), _ = B(() => n.problem && (n.problem.face === "variables" || n.problem.face === "samples") ? `${Wt[n.problem.face]}: ${n.problem.engine ?? n.problem.message}` : "");
    return (R, j) => (l(), i("fieldset", {
      class: "mail-variables",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      t("legend", Gi, y(e.label), 1),
      _.value ? (l(), i("p", Zi, y(_.value), 1)) : C("", !0),
      d.value.length ? (l(), i("ul", {
        key: 2,
        class: "mail-variable-list",
        "aria-label": e.label
      }, [
        (l(!0), i(K, null, me(d.value, (x, V) => (l(), i("li", {
          key: x.id,
          class: ce(["mail-variable-card", { "mail-variable-invalid": o.value[V] }])
        }, [
          t("div", en, [
            t("label", an, [
              j[0] || (j[0] = t("span", { class: "mail-field-label" }, "Name in templates", -1)),
              s(a(ve), {
                modelValue: x.name,
                "onUpdate:modelValue": (v) => x.name = v,
                class: "mail-mono-input",
                invalid: !!o.value[V] && !x.valueErrors.sample && !x.valueErrors.fallback
              }, null, 8, ["modelValue", "onUpdate:modelValue", "invalid"])
            ]),
            t("label", ln, [
              j[1] || (j[1] = t("span", { class: "mail-field-label" }, "Label", -1)),
              s(a(ve), {
                modelValue: x.title,
                "onUpdate:modelValue": (v) => x.title = v,
                placeholder: x.name
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            t("div", tn, [
              t("span", {
                id: "type-" + x.id,
                class: "mail-field-label"
              }, "Type", 8, sn),
              s(a(Fe), {
                "model-value": x.type,
                options: $,
                "option-label": "label",
                "option-value": "value",
                "append-to": "self",
                "aria-labelledby": "type-" + x.id,
                "onUpdate:modelValue": (v) => p(x, v)
              }, null, 8, ["model-value", "aria-labelledby", "onUpdate:modelValue"])
            ]),
            t("label", nn, [
              s(a(Fl), {
                modelValue: x.required,
                "onUpdate:modelValue": (v) => x.required = v,
                binary: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j[2] || (j[2] = t("span", null, "Required", -1))
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-variable-remove",
              "aria-label": "Remove " + x.name,
              title: "Remove " + x.name,
              onClick: (v) => d.value.splice(V, 1)
            }, {
              icon: M(() => [
                s(a(z), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["aria-label", "title", "onClick"])
          ]),
          t("label", on, [
            j[3] || (j[3] = t("span", { class: "mail-field-label" }, "Description", -1)),
            s(a(ve), {
              modelValue: x.description,
              "onUpdate:modelValue": (v) => x.description = v,
              placeholder: "What senders put here"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          t("div", rn, [
            S.value ? (l(), i("div", un, [
              j[4] || (j[4] = t("span", { class: "mail-field-label" }, "Default", -1)),
              s(Ja, {
                modelValue: x.fallback,
                "onUpdate:modelValue": (v) => x.fallback = v,
                type: x.type,
                "item-type": x.itemType,
                label: "Default of " + x.name,
                onInvalid: (v) => x.valueErrors.fallback = v
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])) : C("", !0),
            t("div", dn, [
              j[5] || (j[5] = t("span", { class: "mail-field-label" }, "Sample value", -1)),
              s(Ja, {
                modelValue: x.sample,
                "onUpdate:modelValue": (v) => x.sample = v,
                type: x.type,
                "item-type": x.itemType,
                label: "Sample value of " + x.name,
                onInvalid: (v) => x.valueErrors.sample = v
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])
          ]),
          o.value[V] ? (l(), i("small", cn, y(x.name) + ": " + y(o.value[V]), 1)) : C("", !0)
        ], 2))), 128))
      ], 8, Xi)) : (l(), i("p", Qi, y(e.draft.title) + " takes no " + y(e.label.toLowerCase()) + " yet.", 1)),
      t("div", null, [
        s(a(D), {
          label: S.value ? "Add input" : "Add variable",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: w
        }, {
          icon: M(() => [
            s(a(z), {
              icon: "tabler:plus",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["label"])
      ])
    ], 8, Yi));
  }
}), mn = { class: "kx-modal-head-icon" }, fn = {
  key: 0,
  class: "kx-modal-head-text"
}, bn = { class: "kx-modal-head-title" }, yn = {
  key: 0,
  class: "kx-modal-head-sub"
}, pn = {
  key: 1,
  class: "kx-modal-head-sub"
}, hn = {
  key: 0,
  class: "mail-form"
}, gn = { class: "mail-face-bar" }, kn = {
  key: 0,
  class: "mail-version-subject"
}, $n = { class: "mail-mono-block" }, wn = {
  key: 1,
  class: "mail-code-frame mail-code-version"
}, _n = /* @__PURE__ */ ne({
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
    const n = fa(() => import("./CodeEditor-CCN_mhSU.js")), u = fa(() => import("./DiffView-CWHbdsJf.js")), $ = e, c = r;
    we(() => !!$.revision);
    const g = f("version"), d = f("html");
    ee(() => $.revision, (j) => {
      j && (g.value = $.compare ? "compare" : "version", d.value = "html");
    });
    const h = [{ label: "This version", value: "version" }, { label: "Compare with current", value: "compare" }], p = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], o = B(() => !$.included && $.revision?.version === $.current.revision), w = B(() => {
      const j = $.revision;
      return j ? $.included || j.state === "original" && j.action === "reset" ? `${$.current.title}: the version included with ${$.current.origin_label}` : `${$.current.title}, version ${j.version}` : "";
    }), S = B(() => $.revision ? d.value === "html" ? $.revision.content.html : $.revision.content.text : ""), _ = B(() => d.value === "html" ? $.current.html : $.current.text), R = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (j, x) => (l(), O(a(Se), {
      visible: !!e.revision,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-wide",
      pt: R,
      "aria-label": w.value,
      closable: !1,
      "close-on-escape": !e.busy,
      "onUpdate:visible": x[5] || (x[5] = (V) => {
        V || c("close");
      })
    }, {
      header: M(() => [
        t("span", mn, [
          s(a(z), {
            icon: "tabler:history",
            "aria-hidden": "true"
          })
        ]),
        e.revision ? (l(), i("span", fn, [
          t("span", bn, y(w.value), 1),
          e.included ? (l(), i("span", yn, "Compare it with your customized version, or reset to it.")) : (l(), i("span", pn, y(a(wa)[e.revision.action]) + " by " + y(a(Te)(e.revision.author_label, e.revision.author)) + " · " + y(a(Ye)(e.revision.created_at)), 1))
        ])) : C("", !0)
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Close",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: x[2] || (x[2] = (V) => c("close"))
        }, null, 8, ["disabled"]),
        e.revision && e.included ? (l(), O(a(D), {
          key: 0,
          label: "Reset to original",
          loading: e.busy,
          onClick: x[3] || (x[3] = (V) => c("reset"))
        }, {
          icon: M(() => [
            s(a(z), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : e.revision && !o.value ? (l(), O(a(D), {
          key: 1,
          label: "Restore this version",
          loading: e.busy,
          onClick: x[4] || (x[4] = (V) => c("restore", e.revision))
        }, {
          icon: M(() => [
            s(a(z), {
              icon: "tabler:restore",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : C("", !0)
      ]),
      default: M(() => [
        e.revision ? (l(), i("div", hn, [
          t("div", gn, [
            o.value ? C("", !0) : (l(), O(a(Ve), {
              key: 0,
              modelValue: g.value,
              "onUpdate:modelValue": x[0] || (x[0] = (V) => g.value = V),
              options: h,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Show"
            }, null, 8, ["modelValue"])),
            s(a(Ve), {
              modelValue: d.value,
              "onUpdate:modelValue": x[1] || (x[1] = (V) => d.value = V),
              options: p,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Format"
            }, null, 8, ["modelValue"])
          ]),
          e.revision.content.subject !== void 0 && g.value === "version" ? (l(), i("p", kn, [
            x[6] || (x[6] = t("span", { class: "mail-muted" }, "Subject", -1)),
            x[7] || (x[7] = Z()),
            t("span", $n, y(e.revision.content.subject), 1)
          ])) : C("", !0),
          g.value === "version" ? (l(), i("div", wn, [
            (l(), O(a(n), {
              key: d.value,
              "model-value": S.value,
              label: w.value + (d.value === "html" ? ", HTML" : ", plain text"),
              "read-only": ""
            }, null, 8, ["model-value", "label"]))
          ])) : (l(), O(a(u), {
            key: "diff-" + d.value,
            before: S.value,
            after: _.value,
            "before-label": e.included || e.revision.state === "original" && e.revision.action === "reset" ? "Included version" : "Version " + e.revision.version,
            "after-label": "Current version"
          }, null, 8, ["before", "after", "before-label"]))
        ])) : C("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label", "close-on-escape"]));
  }
}), xn = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, Cn = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Vn = {
  key: 2,
  class: "mail-muted",
  role: "status"
}, Sn = {
  key: 3,
  class: "mail-history"
}, Tn = { class: "mail-history-head" }, Rn = { class: "mail-history-main" }, jn = { class: "mail-history-title" }, Un = { class: "mail-sub" }, Ln = {
  key: 0,
  class: "mail-history-note"
}, In = {
  key: 0,
  class: "mail-history-actions"
}, An = {
  key: 4,
  class: "mail-more"
}, En = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Nn = /* @__PURE__ */ ne({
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
    return (r, n) => (l(), i(K, null, [
      e.error ? (l(), i("div", xn, [
        t("span", null, y(e.error), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: n[0] || (n[0] = (u) => r.$emit("retry"))
        })
      ])) : e.loading && !e.revisions.length ? (l(), i("p", Cn, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        n[2] || (n[2] = Z("Loading history…", -1))
      ])) : e.revisions.length ? (l(), i("ol", Sn, [
        (l(!0), i(K, null, me(e.revisions, (u) => (l(), i("li", {
          key: u.seq,
          class: "mail-history-row"
        }, [
          t("div", Tn, [
            t("div", Rn, [
              t("span", jn, [
                Z(" Version " + y(u.version) + " · " + y(a(wa)[u.action]) + y(u.restored_from ? " from version " + u.restored_from : "") + " ", 1),
                u.version === e.resource.revision ? (l(), O(a(Ue), {
                  key: 0,
                  severity: "success",
                  value: "Current",
                  class: "kx-tag-sm"
                })) : C("", !0)
              ]),
              t("span", Un, y(a(Te)(u.author_label, u.author)) + " · " + y(a(Ye)(u.created_at)), 1),
              u.note ? (l(), i("span", Ln, y(u.note), 1)) : C("", !0)
            ]),
            a(Qa)(u) ? (l(), i("div", In, [
              s(a(D), {
                label: "Show this version",
                disabled: e.busy !== void 0,
                severity: "secondary",
                text: "",
                size: "small",
                onClick: ($) => r.$emit("show", u)
              }, {
                icon: M(() => [
                  s(a(z), {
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
                onClick: ($) => r.$emit("restore", u)
              }, {
                icon: M(() => [
                  s(a(z), {
                    icon: "tabler:restore",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["loading", "disabled", "onClick"])) : C("", !0)
            ])) : C("", !0)
          ])
        ]))), 128))
      ])) : (l(), i("p", Vn, y(e.resource.title) + " has not been changed yet. Each saved change is kept here, newest first. ", 1)),
      e.more && e.revisions.length ? (l(), i("div", An, [
        e.moreError ? (l(), i("span", En, y(e.moreError), 1)) : C("", !0),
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
function Mn(e, r, n, u) {
  const $ = u?.used_by?.messages?.length ?? 0, c = u?.used_by?.recent_senders?.find((h) => h.origin);
  return {
    content: {
      message: { title: "Message", description: "What recipients read." + (c?.origin ? ` Sent recently by “${ra(c.origin)}”.` : "") },
      base: { title: "Layout", description: $ ? `The frame around the ${he($, "message")} that ${$ === 1 ? "uses" : "use"} ${n}.` : `The frame around messages that use ${n}.` },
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
function zn(e) {
  return e?.state !== "customized" ? "" : `Customized by ${Te(e.author_label, e.author)} ${Ml(e.updated_at)} from the version included with ${e.origin_label}.`;
}
function Pn(e) {
  if (!e?.original) return;
  const { kind: r, name: n, title: u, description: $ } = e;
  return {
    kind: r,
    name: n,
    seq: 0,
    version: 0,
    action: "reset",
    state: "original",
    author: "",
    created_at: 0,
    content: { kind: r, name: n, title: u, description: $, ...e.original }
  };
}
function On(e) {
  const r = ke([]), n = f(!1), u = f(""), $ = f(""), c = f(), g = _e();
  async function d() {
    const p = g();
    n.value = !0;
    try {
      const o = await ie.history(e.value);
      if (!p()) return;
      r.value = o.items, c.value = o.next_cursor, u.value = $.value = "";
    } catch (o) {
      if (!p()) return;
      u.value = ua(o) ? "" : se(o, "History could not be loaded.");
    } finally {
      p() && (n.value = !1);
    }
  }
  async function h() {
    const p = c.value;
    if (!p || n.value) return;
    const o = g();
    n.value = !0;
    try {
      const w = await ie.history(e.value, p);
      if (!o()) return;
      const S = new Set(r.value.map((_) => _.seq));
      r.value = [...r.value, ...w.items.filter((_) => !S.has(_.seq))], c.value = w.next_cursor, $.value = "";
    } catch (w) {
      o() && ($.value = se(w, "Older versions could not be loaded."));
    } finally {
      o() && (n.value = !1);
    }
  }
  return { revisions: r, historyLoading: n, historyError: u, historyMoreError: $, historyCursor: c, loadHistory: d, loadOlderHistory: h };
}
const Dn = { class: "kx-modal-head-icon mail-head-warn" }, qn = { class: "kx-modal-head-text" }, Bn = { class: "kx-modal-head-title" }, Hn = { class: "mail-dialog-text" }, Fn = {
  key: 0,
  class: "mail-list"
}, cl = /* @__PURE__ */ ne({
  __name: "RefusalDialog",
  props: {
    refusal: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e;
    we(() => !!n.refusal);
    const u = r, $ = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    function c(g) {
      u("close"), g();
    }
    return (g, d) => (l(), O(a(Se), {
      visible: !!e.refusal,
      modal: "",
      draggable: !1,
      closable: !1,
      "close-on-escape": "",
      class: "mail-dialog",
      pt: $,
      role: "alertdialog",
      "aria-label": e.refusal?.header,
      "onUpdate:visible": d[1] || (d[1] = (h) => {
        h || u("close");
      })
    }, {
      header: M(() => [
        t("span", Dn, [
          s(a(z), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          })
        ]),
        t("span", qn, [
          t("span", Bn, y(e.refusal?.header), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Close",
          autofocus: "",
          onClick: d[0] || (d[0] = (h) => u("close"))
        })
      ]),
      default: M(() => [
        t("p", Hn, y(e.refusal?.message), 1),
        e.refusal?.links.length ? (l(), i("ul", Fn, [
          (l(!0), i(K, null, me(e.refusal.links, (h) => (l(), i("li", {
            key: h.label
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (p) => c(h.open)
            }, {
              default: M(() => [
                s(a(z), {
                  icon: h.icon ?? "tabler:mail",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                t("span", null, y(h.label), 1)
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : C("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label"]));
  }
}), Jn = { class: "mail-stack" }, Wn = {
  key: 0,
  class: "mail-group",
  "aria-labelledby": "used-by-messages"
}, Kn = {
  key: 0,
  class: "mail-muted"
}, Yn = {
  key: 1,
  class: "mail-list"
}, Gn = { key: 1 }, Zn = {
  key: 1,
  class: "mail-group",
  "aria-labelledby": "used-by-recent"
}, Qn = { class: "mail-group-head" }, Xn = {
  key: 0,
  class: "mail-muted"
}, eo = {
  key: 1,
  class: "mail-list"
}, ao = { class: "mail-list-main" }, lo = {
  key: 0,
  class: "mail-sub"
}, to = { class: "mail-muted" }, so = /* @__PURE__ */ ne({
  __name: "UsedBy",
  props: {
    resource: {}
  },
  setup(e) {
    const r = e, { library: n, go: u, capabilities: $ } = pe(), c = B(() => (r.resource.used_by?.messages ?? []).map((d) => ({
      name: d,
      title: n.title("message", d)
    }))), g = B(() => r.resource.used_by?.recent_senders ?? []);
    return (d, h) => (l(), i("div", Jn, [
      e.resource.kind === "base" || e.resource.kind === "asset" ? (l(), i("section", Wn, [
        h[1] || (h[1] = t("h2", {
          id: "used-by-messages",
          class: "mail-label"
        }, "Messages", -1)),
        c.value.length ? (l(), i("ul", Yn, [
          (l(!0), i(K, null, me(c.value, (p) => (l(), i("li", {
            key: p.name
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (o) => a(u)({ name: "resource", kind: "message", resource: p.name, section: "content" })
            }, {
              default: M(() => [
                s(a(z), {
                  icon: a(ye).message,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                p.title === void 0 ? (l(), O(a(Pe), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i("span", Gn, y(p.title), 1))
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : (l(), i("p", Kn, "No messages " + y(e.resource.kind === "asset" ? "show" : "use") + " " + y(e.resource.title) + ".", 1))
      ])) : e.resource.kind === "message" ? (l(), i("section", Zn, [
        t("div", Qn, [
          h[2] || (h[2] = t("h2", {
            id: "used-by-recent",
            class: "mail-label"
          }, "Sent in the last 30 days", -1)),
          a($)?.administer_delivery ? (l(), O(a(D), {
            key: 0,
            link: "",
            size: "small",
            class: "mail-inline-link",
            label: "Open in Activity",
            onClick: h[0] || (h[0] = (p) => a(u)({ name: "activity", template: e.resource.name }))
          })) : C("", !0)
        ]),
        g.value.length ? (l(), i("ul", eo, [
          (l(!0), i(K, null, me(g.value, (p) => (l(), i("li", {
            key: p.sender + (p.origin?.id ?? ""),
            class: "mail-list-row"
          }, [
            s(a(z), {
              icon: p.origin ? "tabler:bolt" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            t("span", ao, [
              t("span", null, y(a(Te)(p.sender_label, p.sender)), 1),
              p.origin ? (l(), i("span", lo, y(a(ra)(p.origin)), 1)) : C("", !0)
            ]),
            t("span", to, y(a(he)(p.count, "message")), 1)
          ]))), 128))
        ])) : (l(), i("p", Xn, "Nobody has sent " + y(e.resource.title) + " recently.", 1))
      ])) : C("", !0)
    ]));
  }
}), io = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, no = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, oo = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, ro = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, uo = {
  key: 1,
  class: "mail-muted mail-blocked",
  role: "status"
}, co = {
  key: 2,
  class: "mail-muted mail-blocked",
  role: "status"
}, vo = {
  key: 3,
  class: "kx-notice warn mail-block",
  role: "alert"
}, mo = {
  key: 4,
  class: "kx-err mail-error",
  role: "alert"
}, fo = {
  key: 5,
  class: "kx-notice info mail-block",
  role: "status"
}, bo = {
  key: 6,
  class: "kx-notice mail-customized"
}, yo = { class: "mail-customized-text" }, po = { class: "mail-editor-layout" }, ho = /* @__PURE__ */ ne({
  __name: "ResourcePage",
  props: {
    kind: {},
    name: {},
    section: {}
  },
  setup(e) {
    const r = e, { library: n, capabilities: u, delivery: $, go: c, create: g, setDirty: d, setTitle: h } = pe(), p = B(() => ({ kind: r.kind, name: r.name })), o = ke(), w = f(), S = f(!0), _ = f(!1), R = f(!1), j = f(""), x = f(), V = _e(), v = B(() => !!w.value && !!o.value && !js(w.value, o.value));
    ee(v, (W) => d(W), { immediate: !0 }), sa(() => d(!1));
    async function T(W = {}) {
      const J = V();
      try {
        const Q = await ie.get(p.value);
        if (!J()) return;
        const ue = W.keepDraft && v.value;
        if (ue && o.value && Q.revision !== o.value.revision) {
          x.value = { revision: Q.revision, by: Te(Q.author_label, Q.author) || "Someone" };
          return;
        }
        o.value = Q, ue || (w.value = Ce(Q), U.value = void 0), h(Q.title), x.value = void 0, _.value = R.value = !1, j.value = "";
      } catch (Q) {
        if (!J()) return;
        _.value = ua(Q), R.value = Ke(Q), j.value = _.value || R.value ? "" : se(Q, "This resource could not be loaded."), _.value && (o.value = void 0, w.value = void 0);
      } finally {
        J() && (S.value = !1);
      }
    }
    const U = f(), { revisions: q, historyLoading: X, historyError: ae, historyMoreError: H, historyCursor: L, loadHistory: b, loadOlderHistory: A } = On(p);
    async function k() {
      await Promise.all([T({ keepDraft: !0 }), b()]);
    }
    We(k), Le("mail.library", () => {
      k();
    });
    const m = f(), I = f(""), le = f(!1), oe = f(""), te = f(), N = B(() => o.value?.title ?? r.name), E = B(() => Mn(r.kind, r.section, N.value, o.value)), Y = B(() => zn(o.value)), P = B(() => Pn(o.value)), F = f(), G = f(), re = f(!1), Re = B(() => G.value ?? F.value);
    ee(() => JSON.stringify(w.value), () => {
      G.value = void 0;
    });
    const fl = B(() => !!Re.value || re.value || !!x.value), Ra = B(() => x.value ? "Discard your changes to load the newer version first." : re.value ? "Fix the variables first." : Re.value ? "Fix the error first." : ""), ja = f(!1);
    function ca(W, J) {
      ja.value = ["invalid_config", "from_name_invalid"].includes($e(W) ?? ""), le.value = ["mail_revision_conflict", "mail_preview_stale"].includes($e(W) ?? ""), le.value && k(), I.value = se(W, J);
    }
    function Ua() {
      if (!o.value) return;
      const W = !!x.value;
      w.value = Ce(o.value), x.value = void 0, G.value = void 0, U.value = void 0, W && T();
    }
    const Ie = f(!1), Ze = f(""), Qe = f();
    function bl() {
      Ze.value = "", Qe.value = void 0, Ie.value = !0;
    }
    async function yl(W) {
      const J = o.value, Q = w.value;
      if (!(!J || !Q || m.value !== void 0)) {
        m.value = "save", Ze.value = I.value = oe.value = "", Qe.value = void 0;
        try {
          const ue = U.value, de = ue && JSON.stringify(Q) === JSON.stringify({ ...Ce(ue.content), kind: J.kind, name: J.name }), je = de ? await ie.restore(p.value, ue.seq, J.revision, W || void 0) : await ie.update(Q, J.revision, W || void 0);
          o.value = { ...J, ...je }, w.value = Ce(o.value), Ie.value = !1, oe.value = de ? `Version ${ue.version} from ${Ye(ue.created_at)} is now in effect.` : `Saved ${je.title}.${r.kind === "message" ? "" : " Every message that uses it has the change."}`, U.value = void 0, await k();
        } catch (ue) {
          const de = Je(ue), je = de?.resource?.kind === Q.kind && de.resource.name === Q.name;
          de?.dependents?.length && !je ? Qe.value = { names: de.dependents, reason: de.reasons?.[0]?.message ?? de.message } : de ? (G.value = de, Ie.value = !1) : ["mail_revision_conflict", "mail_preview_stale"].includes($e(ue) ?? "") ? (Ie.value = !1, await T({ keepDraft: !0 })) : Ze.value = se(ue, `${Q.title} could not be saved.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    async function pl() {
      const W = o.value;
      if (!(!W || m.value !== void 0)) {
        m.value = "test", I.value = oe.value = "";
        try {
          await ie.sendTest(W.name), oe.value = u.value?.administer_delivery ? "The test is queued for delivery to you with the sample values. Activity shows when it is delivered." : "The test is queued for delivery to you with the sample values.";
        } catch (J) {
          ca(J, "The test could not be sent.");
        } finally {
          m.value = void 0;
        }
      }
    }
    const Xe = B(() => v.value ? "Save your changes to send a test." : u.value?.send ? $.value && !$.value.configured ? "Mail delivery is not set up yet, so a test cannot be sent." : "" : "Ask an administrator for permission to send mail.");
    async function La() {
      const W = o.value;
      if (!(!W || m.value !== void 0 || !await Me.confirm({
        header: `Reset ${W.title} to the original?`,
        message: `Your changes are replaced by the version included with ${W.origin_label}. They stay in History, so you can restore them.`,
        acceptLabel: "Reset to original",
        rejectLabel: "Cancel"
      }))) {
        m.value = "reset", I.value = oe.value = "", le.value = !1;
        try {
          o.value = await ie.reset(p.value, W.revision), w.value = Ce(o.value), oe.value = `${W.title} is back to the original. Your changes are in History.`, await k();
        } catch (Q) {
          ca(Q, `${W.title} could not be reset.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    const Oe = f(), Ia = f(!1), Aa = f(!1);
    function Ea(W, J = !1, Q = !1) {
      Ia.value = J, Aa.value = Q, Oe.value = W;
    }
    async function Na(W) {
      const J = p.value;
      m.value = W.seq, I.value = "";
      try {
        const Q = await ie.revision(J, W.seq);
        if (p.value.kind === J.kind && p.value.name === J.name) return Q;
      } catch (Q) {
        p.value.kind === J.kind && p.value.name === J.name && (I.value = se(Q, "This version could not be loaded."));
      } finally {
        m.value === W.seq && (m.value = void 0);
      }
    }
    async function hl(W) {
      const J = await Na(W);
      J && Ea(J);
    }
    async function Ma(W) {
      const J = o.value;
      if (!J || m.value !== void 0 || v.value && !await Me.confirm({
        header: `Replace your unsaved changes with version ${W.version}?`,
        message: "Your unsaved changes to this resource are discarded. The saved version stays as it is until you save.",
        acceptLabel: "Load this version",
        rejectLabel: "Keep my changes"
      })) return;
      const Q = "content" in W ? W : await Na(W);
      if (!Q) return;
      w.value = { ...Ce(Q.content), kind: J.kind, name: J.name }, U.value = Q, Oe.value = void 0, I.value = "";
      const ue = `Version ${Q.version} is loaded as your draft. Review and save to restore it.`;
      r.section === "content" ? oe.value = ue : (va = ue, c({ name: "resource", kind: r.kind, resource: r.name, section: "content" }));
    }
    function za(W, J, Q) {
      const ue = W.kind === "base" ? "use" : "include";
      te.value = {
        header: `${W.title} is in use`,
        get message() {
          const de = J.map((je) => n.title("message", je) ?? je);
          return `${he(J.length, "message")} ${J.length === 1 ? ue + "s" : ue} it: ${de.join(", ")}. Remove it from ${J.length === 1 ? "that message" : "them"} first.`;
        },
        links: J.map((de) => ({ get label() {
          return n.title("message", de) ?? de;
        }, open: () => c({ name: "resource", kind: "message", resource: de, section: "content" }) }))
      };
    }
    async function gl() {
      const W = o.value;
      if (!W || W.state !== "created" || m.value !== void 0) return;
      const J = W.used_by?.messages ?? [];
      if (W.kind === "base" && J.length) {
        za(W, J);
        return;
      }
      if (await Me.confirm({
        header: `Delete ${W.title}?`,
        message: W.kind === "base" ? "It is not used anywhere. You can't undo this." : "You can't undo this.",
        acceptLabel: `Delete ${ge[W.kind].toLowerCase()}`,
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      })) {
        m.value = "delete", I.value = oe.value = "";
        try {
          await ie.remove(p.value, W.revision), d(!1), c({ name: "library", section: ga(r.kind) });
        } catch (ue) {
          const de = Je(ue);
          de?.dependents?.length ? za(W, de.dependents) : ca(ue, `${W.title} could not be deleted.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    function kl() {
      const W = o.value;
      W && g({ kind: r.kind, from: { kind: W.kind, name: W.name } });
    }
    const $l = B(() => r.kind === "base" ? o.value?.used_by?.messages : void 0), ea = B(() => m.value === "save");
    T(), ee(() => r.section, (W) => {
      W === "history" && !q.value.length && b();
    }, { immediate: !0 });
    let va = "";
    return ee(() => r.section, () => {
      oe.value = va, va = "", I.value = "";
    }), (W, J) => (l(), i(K, null, [
      _.value ? (l(), O(da, {
        key: 0,
        icon: "tabler:file-off",
        title: "This resource no longer exists",
        hint: "It was deleted while you were away.",
        cta: "All " + a(oa)[e.kind].toLowerCase(),
        "cta-icon": "tabler:table",
        onCta: J[0] || (J[0] = (Q) => a(c)({ name: "library", section: a(ga)(e.kind) }))
      }, null, 8, ["cta"])) : R.value ? (l(), i("p", io, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        J[11] || (J[11] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : (l(), i(K, { key: 2 }, [
        s(na, {
          title: E.value.title,
          description: E.value.description
        }, $a({ _: 2 }, [
          o.value ? {
            name: "actions",
            fn: M(() => [
              v.value ? (l(), O(Ts, {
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
                  icon: M(() => [
                    s(a(z), {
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
                  onClick: kl
                }, {
                  icon: M(() => [
                    s(a(z), {
                      icon: "tabler:copy",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                o.value.state === "created" ? (l(), O(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: m.value === "delete",
                  disabled: m.value !== void 0,
                  onClick: gl
                }, {
                  icon: M(() => [
                    s(a(z), {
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
        j.value ? (l(), i("div", no, [
          t("span", null, y(j.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: J[1] || (J[1] = (Q) => k())
          })
        ])) : S.value ? (l(), i("p", oo, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          Z("Loading " + y(N.value) + "…", 1)
        ])) : C("", !0),
        o.value && w.value ? (l(), i(K, { key: 2 }, [
          x.value ? (l(), i("p", ro, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("span", null, [
              Z(y(x.value.by) + " saved " + y(o.value.title) + " while you were editing. Discard your changes to load theirs, or compare first. ", 1),
              s(a(D), {
                link: "",
                size: "small",
                class: "mail-inline-link",
                label: "Discard and load",
                onClick: Ua
              })
            ])
          ])) : C("", !0),
          v.value && Ra.value && !x.value ? (l(), i("p", uo, y(Ra.value), 1)) : e.kind === "message" && !v.value && Xe.value ? (l(), i("p", co, [
            Z(y(Xe.value) + " ", 1),
            a(u)?.administer_delivery && a($) && !a($).configured ? (l(), O(a(D), {
              key: 0,
              link: "",
              size: "small",
              class: "mail-inline-link",
              label: "Open delivery settings",
              onClick: J[2] || (J[2] = (Q) => a(ba)(Q.currentTarget, "/system/settings/mail"))
            })) : C("", !0)
          ])) : C("", !0),
          I.value && le.value ? (l(), i("p", vo, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            Z(y(I.value), 1)
          ])) : I.value ? (l(), i("p", mo, [
            t("span", null, y(I.value), 1),
            ja.value && a(u)?.administer_delivery ? (l(), O(a(D), {
              key: 0,
              label: "Open delivery settings",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: J[3] || (J[3] = (Q) => a(ba)(Q.currentTarget, "/system/settings/mail"))
            })) : C("", !0)
          ])) : C("", !0),
          oe.value ? (l(), i("p", fo, [
            s(a(z), {
              icon: "tabler:circle-check",
              "aria-hidden": "true"
            }),
            Z(y(oe.value), 1)
          ])) : C("", !0),
          Y.value && e.section === "content" ? (l(), i("div", bo, [
            s(a(z), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            t("span", yo, [
              Z(y(Y.value), 1),
              v.value ? (l(), i(K, { key: 0 }, [
                Z(" Save or discard your changes to reset it.")
              ], 64)) : C("", !0)
            ]),
            P.value ? (l(), O(a(D), {
              key: 0,
              label: "Compare with original",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: J[4] || (J[4] = (Q) => Ea(P.value, !0, !0))
            }, {
              icon: M(() => [
                s(a(z), {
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
              disabled: m.value !== void 0 || v.value,
              onClick: La
            }, {
              icon: M(() => [
                s(a(z), {
                  icon: "tabler:arrow-back-up",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["loading", "disabled"])
          ])) : C("", !0),
          Rl(t("div", po, [
            s(Ji, {
              draft: w.value,
              problem: Re.value,
              disabled: ea.value
            }, null, 8, ["draft", "problem", "disabled"]),
            s(ri, {
              draft: w.value,
              messages: $l.value,
              onProblem: J[5] || (J[5] = (Q) => F.value = Q)
            }, null, 8, ["draft", "messages"])
          ], 512), [
            [jl, e.section === "content"]
          ]),
          e.section === "variables" ? (l(), O(vn, {
            key: 7,
            draft: w.value,
            label: E.value.title,
            problem: Re.value,
            disabled: ea.value,
            onInvalid: J[6] || (J[6] = (Q) => re.value = Q)
          }, null, 8, ["draft", "label", "problem", "disabled"])) : e.section === "used-by" ? (l(), O(so, {
            key: 8,
            resource: o.value
          }, null, 8, ["resource"])) : e.section === "history" ? (l(), O(Nn, {
            key: 9,
            resource: o.value,
            revisions: a(q),
            loading: a(X),
            error: a(ae),
            busy: typeof m.value == "number" ? m.value : m.value ? -1 : void 0,
            more: !!a(L),
            "more-error": a(H),
            onShow: hl,
            onRestore: Ma,
            onRetry: a(b),
            onMore: a(A)
          }, null, 8, ["resource", "revisions", "loading", "error", "busy", "more", "more-error", "onRetry", "onMore"])) : C("", !0)
        ], 64)) : C("", !0)
      ], 64)),
      o.value && w.value ? (l(), O(ki, {
        key: 3,
        visible: Ie.value,
        saved: a(Ce)(o.value),
        draft: w.value,
        busy: ea.value,
        error: Ze.value,
        dependents: Qe.value,
        "suggested-note": U.value ? `Restore version ${U.value.version}` : void 0,
        onClose: J[7] || (J[7] = (Q) => Ie.value = !1),
        onSave: yl
      }, null, 8, ["visible", "saved", "draft", "busy", "error", "dependents", "suggested-note"])) : C("", !0),
      o.value ? (l(), O(_n, {
        key: 4,
        revision: Oe.value,
        current: o.value,
        compare: Ia.value,
        included: Aa.value,
        busy: typeof m.value == "number" || m.value === "reset",
        onClose: J[8] || (J[8] = (Q) => Oe.value = void 0),
        onRestore: Ma,
        onReset: J[9] || (J[9] = (Q) => {
          Oe.value = void 0, La();
        })
      }, null, 8, ["revision", "current", "compare", "included", "busy"])) : C("", !0),
      s(cl, {
        refusal: te.value,
        onClose: J[10] || (J[10] = (Q) => te.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), Ee = /* @__PURE__ */ new Map();
function go(e, r) {
  const n = JSON.stringify([e, r]);
  let u = Ee.get(n);
  if (!u) {
    const c = Promise.resolve(Il.get(`/api/v1/mail/library/asset/${encodeURIComponent(e)}/content`, { responseType: "blob" })).then((d) => d.data instanceof Blob ? URL.createObjectURL(d.data) : void 0, () => {
    });
    u = { readers: 0, url: c }, Ee.set(n, u);
    const g = u;
    c.then((d) => {
      !d && Ee.get(n) === g && Ee.delete(n);
    });
  }
  const $ = u;
  return $.readers++, {
    url: $.url,
    release() {
      --$.readers > 0 || (Ee.get(n) === $ && Ee.delete(n), $.url.then((c) => {
        c && URL.revokeObjectURL(c);
      }));
    }
  };
}
const ko = ["src", "alt"], $o = {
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
    const r = e, n = f();
    ee(() => [r.name, r.revision], async ([$, c], g, d) => {
      n.value = void 0;
      const h = go($, c);
      let p = !0;
      d(() => {
        p = !1, h.release();
      });
      const o = await h.url;
      p && (n.value = o);
    }, { immediate: !0 });
    const u = B(() => r.asset?.content_type?.replace(/^image\//, "").replace("jpeg", "jpg").toUpperCase() ?? "");
    return ($, c) => (l(), i("span", {
      class: ce(["mail-asset-tile", { "mail-asset-tile-large": e.large }])
    }, [
      n.value ? (l(), i("img", {
        key: 0,
        src: n.value,
        alt: e.alt ?? ""
      }, null, 8, ko)) : (l(), i(K, { key: 1 }, [
        s(a(z), {
          icon: "tabler:photo",
          "aria-hidden": "true"
        }),
        u.value ? (l(), i("span", $o, y(u.value), 1)) : C("", !0)
      ], 64))
    ], 2));
  }
});
function qe(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function wo(e, r) {
  return e;
}
function _o(e, r, n) {
  if (r !== void 0 && !r) return null;
  const u = qe(e) ? e : {}, $ = [
    u,
    qe(u.data) ? u.data : null,
    qe(u.payload) ? u.payload : null,
    qe(u.detail) ? u.detail : null
  ].filter(Boolean);
  for (const c of $) {
    if (c.event !== "component.meta.changed" && c.event !== "component.deleting" && c.event !== "component.deleted") continue;
    const g = String(c.component_id || ""), d = String(u.topic || c.topic || "");
    if (r === void 0) {
      if (!g && (!d.startsWith("component.") || d === "component.")) continue;
    } else if (g && g !== r || !g && d !== `component.${r}`) continue;
    const h = g || r || d.slice(10);
    return c.event === "component.deleting" && typeof c.deletion_job_id == "string" && c.deletion_job_id ? { event: c.event, component_id: h, deletion_job_id: c.deletion_job_id } : c.event !== "component.meta.changed" ? { event: c.event, component_id: h } : {
      event: "component.meta.changed",
      component_id: h,
      meta: wo(qe(c.meta) ? c.meta : {}),
      deleted: Array.isArray(c.deleted) ? c.deleted.map(String) : []
    };
  }
  return null;
}
function xo(e, r, n) {
  const u = _o(e, r);
  return u?.event === "component.meta.changed" ? u : null;
}
function Co(e, r, n) {
  if (!e) return null;
  const u = Al(`component.${e}`, ($) => {
    const c = xo($, e);
    c && r(c);
  });
  return typeof u == "function" ? u : null;
}
class la extends Error {
}
function Vo(e, r) {
  return new Promise((n, u) => {
    let $ = null, c = !1, g = !1, d = !1;
    const h = (w) => {
      d || (d = !0, $?.(), r.removeEventListener("abort", p), w ? u(w) : n());
    }, p = () => h(new la("cancelled"));
    if (r.aborted) {
      p();
      return;
    }
    r.addEventListener("abort", p);
    async function o() {
      if (!d) {
        if (c) {
          g = !0;
          return;
        }
        c = !0;
        try {
          const w = await Xa.state(e);
          w.status === "completed" ? h() : w.status === "error" ? h(new la(w.error ?? "")) : $ || ($ = Co(w.component_id, () => {
            o();
          }), $ ? g = !0 : h(new la("")));
        } catch (w) {
          h(w);
        } finally {
          c = !1, g && !d && (g = !1, o());
        }
      }
    }
    o();
  });
}
const So = { class: "kx-modal-head-icon" }, To = { class: "kx-modal-head-text" }, Ro = { class: "kx-modal-head-title" }, jo = { class: "kx-modal-head-sub" }, Uo = ["disabled", "inert"], Lo = ["for"], Io = { class: "mail-muted" }, Ao = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Eo = {
  key: 0,
  class: "mail-field"
}, No = ["for"], Mo = ["for"], zo = ["id"], Po = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Oo = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, Do = 1024 * 1024, ml = /* @__PURE__ */ ne({
  __name: "UploadAsset",
  props: {
    visible: { type: Boolean },
    replace: {}
  },
  emits: ["close", "done"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: $, go: c } = pe(), g = { file: be(), title: be(), name: be() };
    we(() => n.visible);
    const d = ["image/png", "image/jpeg", "image/gif"], h = f(), p = f(""), o = f(""), w = f(!1), S = f(!1), _ = f();
    let R = new AbortController();
    const j = f(""), x = f(""), V = f("");
    ee(() => n.visible, (H) => {
      if (!H) {
        R.abort();
        return;
      }
      R = new AbortController(), h.value = void 0, p.value = n.replace?.title ?? "", o.value = n.replace?.name ?? "", w.value = !1, j.value = x.value = V.value = "";
    }), ee(p, (H) => {
      !n.replace && !w.value && (o.value = el(H));
    });
    function v(H) {
      const L = Array.isArray(H.files) ? H.files[0] : H.files;
      if (x.value = "", h.value = void 0, !!L) {
        if (!d.includes(L.type)) {
          x.value = "Use a PNG, JPEG or GIF image.";
          return;
        }
        if (L.size > Do) {
          x.value = "Images must be 1 MB or smaller.";
          return;
        }
        h.value = L, !n.replace && !p.value && (p.value = L.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
      }
    }
    function T() {
      return V.value = "", n.replace ? !0 : (o.value || (V.value = "Enter a reference."), !V.value);
    }
    async function U() {
      if (S.value || !h.value || !p.value.trim() || !T()) return;
      S.value = !0, j.value = "";
      const H = R;
      try {
        _.value = "upload";
        const L = await Xa.add(h.value), b = { name: o.value, upload_id: L, title: p.value.trim() }, A = () => n.replace ? ie.replaceAsset(b, n.replace.revision) : ie.addAsset(b);
        _.value = "save";
        let k;
        try {
          k = await A();
        } catch (m) {
          if ($e(m) !== "upload_still_processing") throw m;
          _.value = "process", await Vo(L, H.signal), _.value = "save", k = await A();
        }
        $.patch("asset", k.name, ol(k)), u("done", k), u("close"), n.replace || c({ name: "library", section: "assets", asset: k.name });
      } catch (L) {
        if (H.signal.aborted) return;
        L instanceof la ? j.value = "The image could not be processed. Try another file, or upload it again." : $e(L) === "mail_revision_conflict" && !n.replace ? V.value = `An image named ${o.value} already exists. Choose another name or replace ${o.value}.` : $e(L) === "invalid_mail_resource" && !n.replace ? V.value = al : j.value = se(L, "The image could not be uploaded.");
      } finally {
        S.value = !1, _.value = void 0;
      }
    }
    const q = B(() => _.value === "upload" ? "Uploading the image…" : _.value === "process" ? "Processing the image…" : _.value === "save" ? "Adding it to the library…" : ""), X = B(() => n.replace ? `Replace ${n.replace.title}` : "Upload image"), ae = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (H, L) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !S.value || _.value === "process",
      "close-on-escape": !S.value || _.value === "process",
      class: "mail-dialog",
      pt: ae,
      "aria-label": X.value,
      "onUpdate:visible": L[4] || (L[4] = (b) => {
        b || u("close");
      })
    }, {
      header: M(() => [
        t("span", So, [
          s(a(z), {
            icon: "tabler:photo-up",
            "aria-hidden": "true"
          })
        ]),
        t("span", To, [
          t("span", Ro, y(X.value), 1),
          t("span", jo, y(e.replace ? "Every template that shows it changes at once." : "PNG, JPEG or GIF, up to 1 MB."), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: S.value && _.value !== "process",
          onClick: L[3] || (L[3] = (b) => u("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: e.replace ? "Replace image" : "Upload image",
          type: "submit",
          form: "mail-upload",
          loading: S.value,
          disabled: !h.value || !e.replace && !p.value.trim()
        }, null, 8, ["label", "loading", "disabled"])
      ]),
      default: M(() => [
        t("form", {
          id: "mail-upload",
          class: "mail-form",
          onSubmit: xe(U, ["prevent"])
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
                for: g.file
              }, "Image", 8, Lo),
              s(a(Wl), {
                mode: "basic",
                auto: !1,
                "custom-upload": "",
                accept: "image/png,image/jpeg,image/gif",
                "choose-label": h.value ? "Choose another file" : "Choose file",
                class: "mail-file-row",
                pt: { input: { id: g.file, "aria-label": "Image file" } },
                onSelect: v
              }, {
                chooseicon: M(() => [
                  s(a(z), {
                    icon: "tabler:file-upload",
                    "aria-hidden": "true"
                  })
                ]),
                filelabel: M(() => [
                  t("span", Io, y(h.value ? `${h.value.name} · ${a(ia)(h.value.size)}` : "No file chosen"), 1)
                ]),
                _: 1
              }, 8, ["choose-label", "pt"]),
              x.value ? (l(), i("small", Ao, y(x.value), 1)) : C("", !0)
            ], 2),
            e.replace ? C("", !0) : (l(), i("div", Eo, [
              t("label", {
                class: "mail-field-label",
                for: g.title
              }, "Name", 8, No),
              s(a(ve), {
                id: g.title,
                modelValue: p.value,
                "onUpdate:modelValue": L[0] || (L[0] = (b) => p.value = b)
              }, null, 8, ["id", "modelValue"])
            ])),
            e.replace ? C("", !0) : (l(), i("div", {
              key: 1,
              class: ce(["mail-field", { "mail-field-invalid": V.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: g.name
              }, "Reference", 8, Mo),
              s(a(ve), {
                id: g.name,
                modelValue: o.value,
                "onUpdate:modelValue": L[1] || (L[1] = (b) => o.value = b),
                class: "mail-mono-input",
                invalid: !!V.value,
                "aria-describedby": g.name + "-hint",
                onInput: L[2] || (L[2] = (b) => w.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: g.name + "-hint",
                class: ce(V.value ? "mail-field-error" : "mail-field-hint")
              }, y(V.value || "Templates show it with this name. It cannot change later."), 11, zo)
            ], 2))
          ], 8, Uo),
          q.value ? (l(), i("p", Po, [
            s(a(z), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            Z(y(q.value), 1)
          ])) : C("", !0),
          j.value ? (l(), i("p", Oo, y(j.value), 1)) : C("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), qo = { class: "mail-drawer-head" }, Bo = { class: "mail-drawer-title" }, Ho = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Fo = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Jo = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Wo = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Ko = {
  key: 1,
  class: "kx-notice info mail-block",
  role: "status"
}, Yo = { class: "mail-asset-actions" }, Go = { class: "mail-asset-hero" }, Zo = { class: "mail-facts mail-card" }, Qo = { class: "mail-reference" }, Xo = { class: "mail-mono-block" }, er = {
  class: "mail-group",
  "aria-labelledby": "asset-shown"
}, ar = {
  key: 0,
  class: "mail-muted"
}, lr = { class: "mail-list" }, tr = { key: 1 }, sr = {
  key: 0,
  class: "mail-asset-context"
}, ir = ["srcdoc", "title"], nr = {
  class: "mail-group",
  "aria-labelledby": "asset-history"
}, or = {
  key: 0,
  class: "mail-muted"
}, rr = {
  key: 1,
  class: "mail-history"
}, ur = { class: "mail-history-head" }, dr = { class: "mail-history-main" }, cr = { class: "mail-history-title" }, vr = { class: "mail-sub" }, mr = {
  key: 2,
  class: "mail-more"
}, fr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, br = /* @__PURE__ */ ne({
  __name: "AssetDrawer",
  props: {
    name: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: $, go: c } = pe();
    we(() => !!n.name);
    const g = f();
    ee(() => !!n.name, (te) => {
      te && He(() => g.value?.focus());
    }, { immediate: !0 });
    const d = ke(), h = ke([]), p = ke(), o = f(""), w = f(!1), S = f(!1), _ = f(""), R = f(""), j = f(""), x = f(), V = f(!1), v = f(!1), T = f(!1), U = f(), q = _e(), X = f(), ae = f(!1), H = f("");
    async function L() {
      const te = n.name, N = X.value;
      if (!(!te || !N || ae.value)) {
        ae.value = !0;
        try {
          const E = await ie.history({ kind: "asset", name: te }, N);
          if (n.name !== te) return;
          const Y = new Set(h.value.map((P) => P.seq));
          h.value = [...h.value, ...E.items.filter((P) => !Y.has(P.seq))], X.value = E.next_cursor, H.value = "";
        } catch (E) {
          H.value = se(E, "Older versions could not be loaded.");
        } finally {
          ae.value = !1;
        }
      }
    }
    async function b() {
      const te = n.name, N = q();
      if (!te) {
        d.value = void 0;
        return;
      }
      w.value = !0;
      try {
        const [E, Y] = await Promise.all([ie.get({ kind: "asset", name: te }), ie.history({ kind: "asset", name: te })]);
        if (!N()) return;
        d.value = E, h.value = Y.items, X.value = Y.next_cursor, S.value = !1, _.value = "";
        const P = E.used_by?.messages?.[0];
        o.value = P ?? "";
        const F = P ? await ie.preview(P, []) : void 0;
        N() && (p.value = F);
      } catch (E) {
        if (!N()) return;
        S.value = ua(E), _.value = S.value ? "" : se(E, "This image could not be loaded.");
      } finally {
        N() && (w.value = !1);
      }
    }
    ee(() => n.name, () => {
      V.value = v.value = !1, j.value = R.value = "", b();
    }, { immediate: !0 }), Le("mail.library", () => {
      n.name && b();
    });
    const A = B(() => (d.value?.used_by?.messages ?? []).map((te) => ({ name: te, title: $.title("message", te) })));
    async function k() {
      if (d.value)
        try {
          await navigator.clipboard.writeText(window.location.href), v.value = !0;
        } catch {
          v.value = !1;
        }
    }
    const m = B(() => d.value ? dl(d.value.name) : "");
    async function I() {
      try {
        await navigator.clipboard.writeText(m.value), V.value = !0;
      } catch {
        V.value = !1;
      }
    }
    async function le(te, N) {
      const E = d.value;
      if (!E || x.value !== void 0) return;
      if (te === "delete" && A.value.length) {
        U.value = {
          header: `${E.title} is in use`,
          message: `${he(A.value.length, "message")} ${A.value.length === 1 ? "shows" : "show"} it: ${A.value.map((P) => P.title ?? P.name).join(", ")}. Remove it from ${A.value.length === 1 ? "that message" : "them"} first.`,
          links: A.value.map((P) => ({ label: P.title ?? P.name, open: () => c({ name: "resource", kind: "message", resource: P.name, section: "content" }) }))
        };
        return;
      }
      const Y = {
        reset: { header: `Reset ${E.title} to the original?`, message: `The image included with ${E.origin_label} is shown again everywhere. Your image stays in History.`, accept: "Reset to original" },
        delete: { header: `Delete ${E.title}?`, message: "No message shows it. You can't undo this.", accept: "Delete image" },
        restore: { header: `Restore version ${N?.version} of ${E.title}?`, message: "Every template that shows it changes at once. The current image stays in History.", accept: "Restore this version" }
      }[te];
      if (await Me.confirm({ header: Y.header, message: Y.message, acceptLabel: Y.accept, rejectLabel: "Cancel", ...te === "delete" ? { acceptClass: "p-button-danger" } : {} })) {
        x.value = N ? N.seq : te, R.value = j.value = "";
        try {
          if (te === "delete") {
            await ie.remove({ kind: "asset", name: E.name }, E.revision), u("close");
            return;
          }
          d.value = te === "reset" ? await ie.reset({ kind: "asset", name: E.name }, E.revision) : await ie.restore({ kind: "asset", name: E.name }, N.seq, E.revision), j.value = te === "reset" ? `${E.title} is back to the original.` : `Version ${N.version} is shown again everywhere.`, await b();
        } catch (P) {
          const F = Je(P);
          if (F?.dependents?.length || F?.references?.length) {
            const G = [...(F.references ?? []).filter((re) => re.kind !== "asset")];
            for (const re of F.dependents ?? []) G.some((Re) => Re.kind === "message" && Re.name === re) || G.push({ kind: "message", name: re });
            U.value = {
              header: `${E.title} is in use`,
              message: `${he(G.length, "template")} ${G.length === 1 ? "names" : "name"} ${E.title}, in the current version or one kept in History. Remove it from ${G.length === 1 ? "that template" : "them"} first.`,
              links: G.map((re) => ({
                get label() {
                  return $.title(re.kind, re.name) ?? re.name;
                },
                icon: ye[re.kind],
                open: () => c(re.kind === "asset" ? { name: "library", section: "assets", asset: re.name } : { name: "resource", kind: re.kind, resource: re.name, section: "content" })
              }))
            };
          } else
            R.value = $e(P) === "mail_revision_conflict" ? "Someone changed this image while you were looking at it. The latest version is shown now; try again." : se(P, "The image could not be changed."), $e(P) === "mail_revision_conflict" && b();
        } finally {
          x.value = void 0;
        }
      }
    }
    const oe = B(() => p.value?.html ? Sa(p.value.html, p.value.inline_assets) : "");
    return (te, N) => (l(), i(K, null, [
      s(a(sl), {
        visible: !!e.name,
        position: "right",
        modal: !0,
        dismissable: x.value === void 0,
        "show-close-icon": !1,
        class: "mail-drawer",
        pt: { root: { style: "width: min(560px, 92vw)" } },
        "aria-label": "Image details",
        "onUpdate:visible": N[5] || (N[5] = (E) => {
          E || u("close");
        })
      }, {
        default: M(() => [
          t("div", {
            ref_key: "drawer",
            ref: g,
            class: "mail-drawer-body",
            tabindex: "-1"
          }, [
            t("header", qo, [
              t("div", Bo, [
                d.value?.state === "customized" ? (l(), O(a(Ue), {
                  key: 0,
                  severity: "info",
                  value: "Replaced",
                  class: "kx-tag-sm"
                })) : C("", !0),
                t("h2", null, y(d.value?.title ?? "Image"), 1)
              ]),
              s(a(D), {
                text: "",
                severity: "secondary",
                disabled: !d.value,
                "aria-label": v.value ? "Link copied" : "Copy link",
                title: v.value ? "Link copied" : "Copy link",
                onClick: k
              }, {
                icon: M(() => [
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
                disabled: x.value !== void 0,
                onClick: N[0] || (N[0] = (E) => u("close"))
              }, {
                icon: M(() => [
                  s(a(z), {
                    icon: "tabler:x",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            w.value && !d.value ? (l(), i("p", Ho, [
              s(a(z), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              N[9] || (N[9] = Z("Loading image…", -1))
            ])) : S.value ? (l(), i("p", Fo, [
              s(a(z), {
                icon: "tabler:photo-off",
                "aria-hidden": "true"
              }),
              N[10] || (N[10] = Z("This image no longer exists. It was deleted while you were away.", -1))
            ])) : _.value ? (l(), i("div", Jo, [
              t("span", null, y(_.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: N[1] || (N[1] = (E) => b())
              })
            ])) : C("", !0),
            d.value ? (l(), i(K, { key: 3 }, [
              R.value ? (l(), i("p", Wo, [
                s(a(z), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                Z(y(R.value), 1)
              ])) : C("", !0),
              j.value ? (l(), i("p", Ko, [
                s(a(z), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                Z(y(j.value), 1)
              ])) : C("", !0),
              t("div", Yo, [
                s(a(D), {
                  label: "Replace",
                  disabled: x.value !== void 0,
                  onClick: N[2] || (N[2] = (E) => T.value = !0)
                }, {
                  icon: M(() => [
                    s(a(z), {
                      icon: "tabler:replace",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                d.value.state === "customized" ? (l(), O(a(D), {
                  key: 0,
                  label: "Reset to original",
                  severity: "secondary",
                  outlined: "",
                  loading: x.value === "reset",
                  disabled: x.value !== void 0,
                  onClick: N[3] || (N[3] = (E) => le("reset"))
                }, {
                  icon: M(() => [
                    s(a(z), {
                      icon: "tabler:arrow-back-up",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : C("", !0),
                d.value.state === "created" ? (l(), O(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: x.value === "delete",
                  disabled: x.value !== void 0,
                  onClick: N[4] || (N[4] = (E) => le("delete"))
                }, {
                  icon: M(() => [
                    s(a(z), {
                      icon: "tabler:trash",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : C("", !0)
              ]),
              t("div", Go, [
                s(vl, {
                  name: d.value.name,
                  revision: d.value.revision,
                  asset: d.value.asset,
                  large: "",
                  alt: d.value.title
                }, null, 8, ["name", "revision", "asset", "alt"])
              ]),
              t("dl", Zo, [
                N[11] || (N[11] = t("dt", null, "Reference", -1)),
                t("dd", Qo, [
                  t("span", Xo, y(m.value), 1),
                  s(a(D), {
                    text: "",
                    severity: "secondary",
                    size: "small",
                    "aria-label": V.value ? "Reference copied" : "Copy reference",
                    title: V.value ? "Reference copied" : "Copy reference",
                    onClick: I
                  }, {
                    icon: M(() => [
                      s(a(z), {
                        icon: V.value ? "tabler:check" : "tabler:copy",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "title"])
                ]),
                N[12] || (N[12] = t("dt", null, "File", -1)),
                t("dd", null, y(d.value.asset?.filename) + " · " + y(a(ia)(d.value.asset?.size)), 1),
                N[13] || (N[13] = t("dt", null, "Source", -1)),
                t("dd", null, [
                  s(Ta, { resource: d.value }, null, 8, ["resource"])
                ])
              ]),
              t("section", er, [
                N[14] || (N[14] = t("h3", {
                  id: "asset-shown",
                  class: "mail-label"
                }, "Shown in", -1)),
                A.value.length ? (l(), i(K, { key: 1 }, [
                  t("ul", lr, [
                    (l(!0), i(K, null, me(A.value, (E) => (l(), i("li", {
                      key: E.name
                    }, [
                      s(a(D), {
                        text: "",
                        severity: "secondary",
                        class: "mail-row-link",
                        onClick: (Y) => a(c)({ name: "resource", kind: "message", resource: E.name, section: "content" })
                      }, {
                        default: M(() => [
                          s(a(z), {
                            icon: a(ye).message,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          E.title === void 0 ? (l(), O(a(Pe), {
                            key: 0,
                            width: "8rem",
                            height: "1rem"
                          })) : (l(), i("span", tr, y(E.title), 1))
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]))), 128))
                  ]),
                  oe.value ? (l(), i("div", sr, [
                    t("iframe", {
                      sandbox: "",
                      srcdoc: oe.value,
                      title: "How " + d.value.title + " looks in " + (a($).title("message", o.value) ?? "")
                    }, null, 8, ir)
                  ])) : C("", !0)
                ], 64)) : (l(), i("p", ar, "No message shows " + y(d.value.title) + " with its sample values.", 1))
              ]),
              t("section", nr, [
                N[15] || (N[15] = t("h3", {
                  id: "asset-history",
                  class: "mail-label"
                }, "History", -1)),
                h.value.length ? (l(), i("ol", rr, [
                  (l(!0), i(K, null, me(h.value, (E) => (l(), i("li", {
                    key: E.seq,
                    class: "mail-history-row"
                  }, [
                    t("div", ur, [
                      t("div", dr, [
                        t("span", cr, [
                          Z("Version " + y(E.version) + " · " + y(a(wa)[E.action]) + " ", 1),
                          E.version === d.value.revision ? (l(), O(a(Ue), {
                            key: 0,
                            severity: "success",
                            value: "Current",
                            class: "kx-tag-sm"
                          })) : C("", !0)
                        ]),
                        t("span", vr, y(a(Te)(E.author_label, E.author)) + " · " + y(a(Ye)(E.created_at)), 1)
                      ]),
                      a(Qa)(E) && E.version !== d.value.revision ? (l(), O(a(D), {
                        key: 0,
                        label: "Restore",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        loading: x.value === E.seq,
                        disabled: x.value !== void 0,
                        onClick: (Y) => le("restore", E)
                      }, {
                        icon: M(() => [
                          s(a(z), {
                            icon: "tabler:restore",
                            "aria-hidden": "true"
                          })
                        ]),
                        _: 1
                      }, 8, ["loading", "disabled", "onClick"])) : C("", !0)
                    ])
                  ]))), 128))
                ])) : (l(), i("p", or, y(d.value.title) + " has not been replaced.", 1)),
                X.value ? (l(), i("div", mr, [
                  H.value ? (l(), i("span", fr, y(H.value), 1)) : C("", !0),
                  s(a(D), {
                    label: H.value ? "Retry" : "Show older versions",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    loading: ae.value,
                    onClick: L
                  }, null, 8, ["label", "loading"])
                ])) : C("", !0)
              ])
            ], 64)) : C("", !0)
          ], 512)
        ]),
        _: 1
      }, 8, ["visible", "dismissable"]),
      d.value ? (l(), O(ml, {
        key: 0,
        visible: T.value,
        replace: d.value,
        onClose: N[6] || (N[6] = (E) => T.value = !1),
        onDone: N[7] || (N[7] = (E) => b())
      }, null, 8, ["visible", "replace"])) : C("", !0),
      s(cl, {
        refusal: U.value,
        onClose: N[8] || (N[8] = (E) => U.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), yr = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, pr = {
  key: 1,
  class: "kx-err mail-error",
  role: "alert"
}, hr = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, gr = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, kr = { class: "mail-toolbar" }, $r = {
  class: "mail-count",
  role: "status"
}, wr = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, _r = { class: "mail-sub" }, xr = { class: "mail-mono-block" }, Cr = { class: "mail-muted" }, Vr = { class: "mail-muted" }, Sr = {
  key: 2,
  class: "mail-more"
}, Tr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Rr = /* @__PURE__ */ ne({
  __name: "AssetsPage",
  props: {
    asset: {}
  },
  setup(e) {
    const r = e, { go: n, upload: u } = pe(), $ = f(""), c = f("");
    let g;
    ee($, (H) => {
      clearTimeout(g), g = setTimeout(() => {
        c.value = H.trim();
      }, 250);
    });
    const d = ke([]), h = f(), p = f(), o = f(!0), w = f(!1), S = f(!1), _ = f(!1), R = f(""), j = f(""), x = f(""), V = _e();
    async function v(H = !1) {
      const L = V();
      o.value = !0;
      try {
        const b = await ie.page({ kind: "asset", q: c.value || void 0, limit: ha });
        if (!L()) return;
        d.value = b.items, h.value = b.next_cursor, p.value = b.total, R.value = j.value = x.value = "", S.value = !1, w.value = !0;
      } catch (b) {
        if (!L()) return;
        S.value = Ke(b);
        const A = S.value ? "" : se(b, "Images could not be loaded.");
        H && w.value && !S.value ? j.value = A : R.value = A;
      } finally {
        L() && (o.value = !1);
      }
    }
    async function T() {
      if (o.value || !h.value || _.value) return;
      const H = V();
      _.value = !0;
      try {
        const L = await ie.page({ kind: "asset", q: c.value || void 0, limit: ha, cursor: h.value });
        if (!H()) return;
        const b = new Set(d.value.map((A) => A.name));
        d.value = [...d.value, ...L.items.filter((A) => !b.has(A.name))], h.value = L.next_cursor, x.value = "";
      } catch (L) {
        H() && (x.value = se(L, "More images could not be loaded."));
      } finally {
        _.value = !1;
      }
    }
    ee(c, () => {
      v();
    }), We(() => v(w.value)), Le("mail.library", () => {
      v(w.value);
    });
    function U(H) {
      const L = H.used_by?.messages;
      return L ? he(L, "message") : "—";
    }
    const q = B(() => {
      const H = p.value ?? d.value.length;
      return d.value.length < H ? `${d.value.length} of ${he(H, "image")}` : he(H, "image");
    });
    function X(H) {
      const L = H.asset;
      return L ? ia(L.size) : "";
    }
    function ae(H) {
      n({ name: "library", section: "assets", asset: H.name });
    }
    return (H, L) => (l(), i(K, null, [
      s(na, {
        title: "Images",
        description: "Images that templates show inline. Replace one and every template that uses it changes."
      }, {
        actions: M(() => [
          s(a(D), {
            label: "Upload image",
            onClick: L[0] || (L[0] = (b) => a(u)())
          }, {
            icon: M(() => [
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
      S.value ? (l(), i("p", yr, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        L[7] || (L[7] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : R.value ? (l(), i("div", pr, [
        t("span", null, y(R.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: L[1] || (L[1] = (b) => v())
        })
      ])) : C("", !0),
      j.value ? (l(), i("div", hr, [
        t("span", null, y(j.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: L[2] || (L[2] = (b) => v(!0))
        })
      ])) : o.value && !w.value ? (l(), i("p", gr, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        L[8] || (L[8] = Z("Loading images…", -1))
      ])) : w.value && !d.value.length && !c.value ? (l(), O(da, {
        key: 4,
        icon: "tabler:photo",
        title: "No images yet",
        hint: "Upload a logo or picture to show it in email. Replace it later and every template changes.",
        cta: "Upload image",
        "cta-icon": "tabler:upload",
        onCta: L[3] || (L[3] = (b) => a(u)())
      })) : w.value ? (l(), i(K, { key: 5 }, [
        t("div", kr, [
          s(a(xa), { class: "mail-search" }, {
            default: M(() => [
              s(a(Ca), null, {
                default: M(() => [
                  s(a(z), {
                    icon: "tabler:search",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: $.value,
                "onUpdate:modelValue": L[4] || (L[4] = (b) => $.value = b),
                fluid: "",
                type: "search",
                "aria-label": "Search images",
                placeholder: "Search images…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          t("span", $r, y(q.value), 1)
        ]),
        d.value.length ? (l(), O(a(_a), {
          key: 1,
          value: d.value,
          "data-key": "name",
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": "Images" } },
          onRowClick: L[5] || (L[5] = (b) => ae(b.data))
        }, {
          default: M(() => [
            s(a(fe), {
              header: "Image",
              "header-class": "mail-col-thumb",
              "body-class": "mail-col-thumb"
            }, {
              body: M(({ data: b }) => [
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
              body: M(({ data: b }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: b.title,
                  onClick: xe((A) => ae(b), ["stop"])
                }, null, 8, ["label", "onClick"]),
                t("span", _r, [
                  t("span", xr, y(b.name), 1),
                  b.asset?.filename ? (l(), i(K, { key: 0 }, [
                    Z(" · " + y(b.asset.filename), 1)
                  ], 64)) : C("", !0)
                ])
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Size",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: M(({ data: b }) => [
                t("span", Cr, y(X(b)), 1)
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: M(({ data: b }) => [
                t("span", null, y(U(b)), 1)
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: M(({ data: b }) => [
                s(Ta, { resource: b }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: M(({ data: b }) => [
                t("span", Vr, y(b.state === "original" ? "—" : a(Ga)(b.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : (l(), i("p", wr, "Nothing matches. Try another name.")),
        h.value ? (l(), i("div", Sr, [
          x.value ? (l(), i("span", Tr, y(x.value), 1)) : C("", !0),
          s(a(D), {
            label: x.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: _.value,
            disabled: o.value,
            onClick: T
          }, null, 8, ["label", "loading", "disabled"])
        ])) : C("", !0)
      ], 64)) : C("", !0),
      s(br, {
        name: r.asset,
        onClose: L[6] || (L[6] = (b) => a(n)({ name: "library", section: "assets" }))
      }, null, 8, ["name"])
    ], 64));
  }
}), jr = { class: "kx-modal-head-icon" }, Ur = { class: "kx-modal-head-text" }, Lr = { class: "kx-modal-head-title" }, Ir = { class: "kx-modal-head-sub" }, Ar = ["id"], Er = ["disabled", "inert"], Nr = {
  key: 0,
  class: "mail-field"
}, Mr = {
  key: 1,
  class: "mail-field"
}, zr = ["for"], Pr = { class: "mail-field" }, Or = ["for"], Dr = ["for"], qr = ["id"], Br = { class: "mail-field" }, Hr = ["for"], Fr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ne = "\0blank", Jr = /* @__PURE__ */ ne({
  __name: "CreateResource",
  props: {
    visible: { type: Boolean },
    intent: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: $, go: c } = pe(), g = f("message"), d = f(""), h = f(""), p = f(""), o = f(""), w = f(!1), S = f(!1), _ = f(""), R = f(""), j = { title: be(), reference: be(), description: be(), source: be(), hint: be() }, x = ["message", "base", "part"].map((b) => ({ value: b, label: ge[b] })), V = B(() => !!n.intent.from), v = [{ value: Ne, label: "Blank" }], T = B(() => !!d.value);
    function U(b) {
      if (d.value = b ?? "", !b || b === Ne) return;
      const A = $.find(g.value, b);
      A && (o.value = A.description, n.intent.from && (h.value = `${A.title} copy`, w.value = !1));
    }
    ee(() => n.visible, async (b) => {
      if (b)
        if (g.value = n.intent.from?.kind ?? n.intent.kind ?? "message", h.value = p.value = o.value = d.value = "", _.value = R.value = "", w.value = !1, n.intent.from) {
          const A = n.intent.from;
          d.value = A.name;
          try {
            await $.search(A.kind, void 0, [A.name]);
          } catch (k) {
            _.value = se(k, "The resource to copy could not be read.");
          }
          n.visible && U(A.name);
        } else
          d.value = Ne;
    }, { immediate: !0 }), ee(g, () => {
      n.intent.from || (d.value = Ne, o.value = "");
    }), we(() => n.visible), ee(h, (b) => {
      w.value || (p.value = el(b));
    });
    const q = B(() => g.value === "message" ? "Workflows, automations and agents use this to send the message. It cannot change later." : "Templates use this to include it. It cannot change later.");
    function X() {
      return R.value = "", p.value || (R.value = "Enter a reference."), !R.value;
    }
    async function ae() {
      if (!(S.value || !h.value.trim() || !T.value || !X())) {
        S.value = !0, _.value = "";
        try {
          const b = d.value === Ne ? await ie.create(Us(g.value, p.value, h.value.trim(), o.value.trim())) : await ie.copy({
            kind: g.value,
            name: p.value,
            title: h.value.trim(),
            description: o.value.trim(),
            from: { kind: g.value, name: d.value }
          });
          $.patch(b.kind, b.name, ol(b)), u("close"), c({ name: "resource", kind: b.kind, resource: b.name, section: "content" });
        } catch (b) {
          $e(b) === "mail_revision_conflict" ? R.value = `A ${ge[g.value].toLowerCase()} with this reference already exists. Choose another.` : $e(b) === "invalid_mail_resource" ? R.value = al : _.value = se(b, "The resource could not be created.");
        } finally {
          S.value = !1;
        }
      }
    }
    const H = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } }, L = B(() => n.intent.from ? `Duplicate ${$.title(n.intent.from.kind, n.intent.from.name) ?? ""}`.trim() : `New ${ge[g.value].toLowerCase()}`);
    return (b, A) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !S.value,
      "close-on-escape": !S.value,
      class: "mail-dialog",
      pt: H,
      "aria-label": L.value,
      "onUpdate:visible": A[6] || (A[6] = (k) => {
        k || u("close");
      })
    }, {
      header: M(() => [
        t("span", jr, [
          s(a(z), {
            icon: a(ye)[g.value],
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        t("span", Ur, [
          t("span", Lr, y(L.value), 1),
          t("span", Ir, y(d.value === Ne ? "It starts empty and opens in the editor." : "It starts as a copy and is yours to change."), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: S.value,
          onClick: A[5] || (A[5] = (k) => u("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Create " + a(ge)[g.value].toLowerCase(),
          type: "submit",
          form: j.hint,
          loading: S.value,
          disabled: !h.value.trim() || !T.value
        }, null, 8, ["label", "form", "loading", "disabled"])
      ]),
      default: M(() => [
        t("form", {
          id: j.hint,
          class: "mail-form",
          onSubmit: xe(ae, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: S.value,
            inert: S.value || void 0
          }, [
            V.value ? C("", !0) : (l(), i("div", Nr, [
              A[7] || (A[7] = t("span", { class: "mail-field-label" }, "Kind", -1)),
              s(a(Ve), {
                modelValue: g.value,
                "onUpdate:modelValue": A[0] || (A[0] = (k) => g.value = k),
                options: a(x),
                "option-label": "label",
                "option-value": "value",
                "allow-empty": !1,
                "aria-label": "Kind"
              }, null, 8, ["modelValue", "options"])
            ])),
            V.value ? C("", !0) : (l(), i("div", Mr, [
              t("label", {
                class: "mail-field-label",
                for: j.source
              }, "Start from", 8, zr),
              s(Ge, {
                "model-value": d.value,
                kind: g.value,
                label: "Start from",
                "input-id": j.source,
                extra: v,
                placeholder: "Choose a resource…",
                "onUpdate:modelValue": U
              }, null, 8, ["model-value", "kind", "input-id"])
            ])),
            t("div", Pr, [
              t("label", {
                class: "mail-field-label",
                for: j.title
              }, "Name", 8, Or),
              s(a(ve), {
                id: j.title,
                modelValue: h.value,
                "onUpdate:modelValue": A[1] || (A[1] = (k) => h.value = k),
                autofocus: "",
                required: ""
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", {
              class: ce(["mail-field", { "mail-field-invalid": R.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: j.reference
              }, "Reference", 8, Dr),
              s(a(ve), {
                id: j.reference,
                modelValue: p.value,
                "onUpdate:modelValue": A[2] || (A[2] = (k) => p.value = k),
                class: "mail-mono-input",
                invalid: !!R.value,
                "aria-describedby": j.reference + "-hint",
                onInput: A[3] || (A[3] = (k) => w.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: j.reference + "-hint",
                class: ce(R.value ? "mail-field-error" : "mail-field-hint")
              }, y(R.value || q.value), 11, qr)
            ], 2),
            t("div", Br, [
              t("label", {
                class: "mail-field-label",
                for: j.description
              }, "Description", 8, Hr),
              s(a(ya), {
                id: j.description,
                modelValue: o.value,
                "onUpdate:modelValue": A[4] || (A[4] = (k) => o.value = k),
                rows: "2",
                "auto-resize": ""
              }, null, 8, ["id", "modelValue"])
            ])
          ], 8, Er),
          _.value ? (l(), i("p", Fr, y(_.value), 1)) : C("", !0)
        ], 40, Ar)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), Wr = { class: "mail-drawer-head" }, Kr = { class: "mail-drawer-title" }, Yr = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Gr = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Zr = {
  key: 2,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Qr = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Xr = {
  key: 0,
  class: "kx-notice error mail-failure"
}, eu = { class: "mail-failure-body" }, au = { key: 0 }, lu = { key: 1 }, tu = {
  key: 2,
  class: "mail-failure-done",
  role: "status"
}, su = {
  key: 3,
  class: "mail-sub"
}, iu = {
  key: 4,
  class: "mail-field-error",
  role: "alert"
}, nu = {
  key: 5,
  class: "mail-failure-actions"
}, ou = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, ru = { class: "mail-facts mail-card" }, uu = { key: 2 }, du = {
  key: 0,
  class: "mail-sub"
}, cu = {
  class: "mail-group",
  "aria-labelledby": "message-history"
}, vu = { class: "mail-timeline" }, mu = { class: "mail-muted" }, fu = { class: "mail-facts" }, bu = { class: "mail-mono-block" }, yu = /* @__PURE__ */ ne({
  __name: "MessageDrawer",
  props: {
    messageId: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: $, go: c, capabilities: g, delivery: d } = pe();
    we(() => !!n.messageId);
    const h = f();
    ee(() => !!n.messageId, (k) => {
      k && He(() => h.value?.focus());
    }, { immediate: !0 });
    const p = B(() => {
      const k = o.value?.last_error;
      if (!k) return;
      const m = d.value?.driver && d.value.driver.id === o.value?.driver_id ? d.value.driver.label : "The delivery service";
      return (g.value?.administer_delivery ? zl(k.code, m) : void 0) ?? { lead: "", next: k.message };
    }), o = ke(), w = f(!1), S = f(!1), _ = f(!1), R = f(""), j = f(""), x = f(!1), V = f(), v = f(!1), T = _e();
    async function U() {
      const k = n.messageId, m = T();
      if (!k) {
        o.value = void 0;
        return;
      }
      w.value = !0;
      try {
        const I = await ta.get(k);
        if (!m()) return;
        o.value = I, R.value = "", S.value = _.value = !1;
      } catch (I) {
        if (!m()) return;
        o.value = void 0, S.value = ua(I), _.value = Ke(I), R.value = S.value || _.value ? "" : se(I, "This message could not be loaded.");
      } finally {
        m() && (w.value = !1);
      }
    }
    ee(() => n.messageId, (k) => {
      V.value = void 0, j.value = "", v.value = !1, k !== o.value?.message_id && (o.value = void 0), U();
    }, { immediate: !0 }), Le("mail.activity", () => {
      n.messageId && U();
    });
    async function q() {
      const k = o.value;
      if (!(!k || x.value)) {
        x.value = !0, j.value = "";
        try {
          V.value = await ta.resend(k.message_id);
        } catch (m) {
          j.value = se(m, "The message could not be sent again.");
        } finally {
          x.value = !1;
        }
      }
    }
    async function X() {
      if (o.value)
        try {
          await navigator.clipboard.writeText(window.location.href), v.value = !0;
        } catch {
          v.value = !1;
        }
    }
    const ae = B(() => {
      const k = o.value?.template;
      return k ? g.value?.edit_library ? $.title("message", k) : k : "";
    }), H = B(() => g.value?.edit_library && !!o.value?.template && $.exists("message", o.value.template) === !0), L = B(() => {
      const k = o.value;
      if (!k) return [];
      const m = [{ label: "Accepted for delivery", at: k.created_at }];
      return k.status === "queued" && k.next_attempt_at && m.push({ label: k.attempts ? `Attempt ${k.attempts} did not go through; trying again` : "Next delivery attempt", at: k.next_attempt_at }), k.sent_at ? m.push({ label: k.attempts > 1 ? `Sent after ${k.attempts} attempts` : "Sent", at: k.sent_at }) : k.status === "failed" && k.finished_at && m.push({ label: k.attempts > 1 ? `Failed after ${k.attempts} attempts` : "Failed", at: k.finished_at }), m;
    }), b = B(() => (o.value?.attachments ?? []).map((k) => k.filename || "Attachment")), A = B(() => {
      const k = o.value;
      return k ? [
        { label: "Message ID", value: k.message_id },
        { label: "Delivery service", value: g.value?.administer_delivery ? k.driver_id : void 0 },
        { label: "Service message ID", value: k.provider_message_id },
        { label: "Error code", value: k.last_error?.code },
        { label: "Service response", value: k.last_error?.provider_detail }
      ].filter((m) => !!m.value) : [];
    });
    return (k, m) => (l(), O(a(sl), {
      visible: !!e.messageId,
      position: "right",
      modal: !0,
      dismissable: !x.value,
      "close-on-escape": !x.value,
      "show-close-icon": !1,
      class: "mail-drawer",
      pt: { root: { style: "width: min(560px, 92vw)" } },
      "aria-label": "Message details",
      "onUpdate:visible": m[6] || (m[6] = (I) => {
        I || u("close");
      })
    }, {
      default: M(() => [
        t("div", {
          ref_key: "drawer",
          ref: h,
          class: "mail-drawer-body",
          tabindex: "-1"
        }, [
          t("header", Wr, [
            t("div", Kr, [
              o.value ? (l(), O(a(Ue), {
                key: 0,
                severity: a(tl)[o.value.status],
                value: a(ll)[o.value.status],
                class: "kx-tag-sm"
              }, null, 8, ["severity", "value"])) : C("", !0),
              t("h2", null, y(o.value?.subject ?? "Message"), 1)
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              disabled: !o.value,
              "aria-label": v.value ? "Link copied" : "Copy link",
              title: v.value ? "Link copied" : "Copy link",
              onClick: X
            }, {
              icon: M(() => [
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
              disabled: x.value,
              onClick: m[0] || (m[0] = (I) => u("close"))
            }, {
              icon: M(() => [
                s(a(z), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ]),
          w.value && !o.value ? (l(), i("p", Yr, [
            s(a(z), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            m[7] || (m[7] = Z("Loading message…", -1))
          ])) : S.value ? (l(), i("p", Gr, [
            s(a(z), {
              icon: "tabler:mail-off",
              "aria-hidden": "true"
            }),
            m[8] || (m[8] = Z("This message is no longer in Activity.", -1))
          ])) : _.value ? (l(), i("p", Zr, [
            s(a(z), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            m[9] || (m[9] = Z("Ask an administrator to grant you access to mail delivery.", -1))
          ])) : R.value ? (l(), i("div", Qr, [
            t("span", null, y(R.value), 1),
            s(a(D), {
              label: "Retry",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: m[1] || (m[1] = (I) => U())
            })
          ])) : C("", !0),
          o.value ? (l(), i(K, { key: 4 }, [
            o.value.status === "failed" ? (l(), i("div", Xr, [
              s(a(z), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              t("div", eu, [
                m[11] || (m[11] = t("strong", null, "This message was not delivered.", -1)),
                p.value?.lead ? (l(), i("span", au, y(p.value.lead), 1)) : C("", !0),
                p.value ? (l(), i("span", lu, y(p.value.next), 1)) : C("", !0),
                V.value ? (l(), i("p", tu, [
                  m[10] || (m[10] = Z(" Sent again as a new message. ", -1)),
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open the new message",
                    onClick: m[2] || (m[2] = (I) => a(c)({ name: "activity", message: V.value.message_id }))
                  })
                ])) : o.value.can_resend ? C("", !0) : (l(), i("p", su, "It cannot be sent again because its content was not kept.")),
                j.value ? (l(), i("p", iu, y(j.value), 1)) : C("", !0),
                V.value ? C("", !0) : (l(), i("div", nu, [
                  a(g)?.send && o.value.can_resend ? (l(), O(a(D), {
                    key: 0,
                    label: "Send again",
                    loading: x.value,
                    onClick: q
                  }, {
                    icon: M(() => [
                      s(a(z), {
                        icon: "tabler:send",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["loading"])) : C("", !0),
                  a(g)?.administer_delivery ? (l(), O(a(D), {
                    key: 1,
                    label: "Open delivery settings",
                    severity: "secondary",
                    outlined: "",
                    onClick: m[3] || (m[3] = (I) => a(ba)(I.currentTarget, "/system/settings/mail"))
                  })) : C("", !0)
                ]))
              ])
            ])) : o.value.status === "queued" ? (l(), i("p", ou, [
              s(a(z), {
                icon: "tabler:clock",
                "aria-hidden": "true"
              }),
              m[12] || (m[12] = Z("Waiting to be delivered. ", -1))
            ])) : C("", !0),
            t("dl", ru, [
              m[18] || (m[18] = t("dt", null, "To", -1)),
              t("dd", null, y(o.value.to.join(", ")), 1),
              o.value.cc?.length ? (l(), i(K, { key: 0 }, [
                m[13] || (m[13] = t("dt", null, "Cc", -1)),
                t("dd", null, y(o.value.cc.join(", ")), 1)
              ], 64)) : C("", !0),
              o.value.bcc?.length ? (l(), i(K, { key: 1 }, [
                m[14] || (m[14] = t("dt", null, "Bcc", -1)),
                t("dd", null, y(o.value.bcc.join(", ")), 1)
              ], 64)) : C("", !0),
              o.value.reply_to ? (l(), i(K, { key: 2 }, [
                m[15] || (m[15] = t("dt", null, "Reply-to", -1)),
                t("dd", null, y(o.value.reply_to), 1)
              ], 64)) : C("", !0),
              m[19] || (m[19] = t("dt", null, "Template", -1)),
              t("dd", null, [
                ae.value === void 0 ? (l(), O(a(Pe), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : H.value ? (l(), O(a(D), {
                  key: 1,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: ae.value,
                  onClick: m[4] || (m[4] = (I) => a(c)({ name: "resource", kind: "message", resource: o.value.template, section: "content" }))
                }, null, 8, ["label"])) : (l(), i("span", uu, y(ae.value || "Written directly"), 1))
              ]),
              m[20] || (m[20] = t("dt", null, "Sent by", -1)),
              t("dd", null, [
                Z(y(a(Te)(o.value.sender_label, o.value.sender)), 1),
                o.value.origin ? (l(), i("span", du, y(a(ra)(o.value.origin)), 1)) : C("", !0)
              ]),
              b.value.length ? (l(), i(K, { key: 3 }, [
                m[16] || (m[16] = t("dt", null, "Attachments", -1)),
                t("dd", null, y(b.value.join(", ")), 1)
              ], 64)) : C("", !0),
              o.value.resend_of ? (l(), i(K, { key: 4 }, [
                m[17] || (m[17] = t("dt", null, "Sent again from", -1)),
                t("dd", null, [
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "The original message",
                    onClick: m[5] || (m[5] = (I) => a(c)({ name: "activity", message: o.value.resend_of }))
                  })
                ])
              ], 64)) : C("", !0)
            ]),
            t("section", cu, [
              m[21] || (m[21] = t("h3", {
                id: "message-history",
                class: "mail-label"
              }, "History", -1)),
              t("ol", vu, [
                (l(!0), i(K, null, me(L.value, (I) => (l(), i("li", {
                  key: I.label
                }, [
                  t("span", null, y(I.label), 1),
                  t("span", mu, y(a(Ye)(I.at)), 1)
                ]))), 128))
              ])
            ]),
            A.value.length ? (l(), O(Za, {
              key: 2,
              label: "Technical details"
            }, {
              default: M(() => [
                t("dl", fu, [
                  (l(!0), i(K, null, me(A.value, (I) => (l(), i(K, {
                    key: I.label
                  }, [
                    t("dt", null, y(I.label), 1),
                    t("dd", bu, y(I.value), 1)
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
}), pu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, hu = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "status"
}, gu = { class: "mail-health-text" }, ku = { class: "mail-toolbar" }, $u = {
  key: 1,
  class: "mail-count",
  role: "status"
}, wu = {
  key: 1,
  class: "mail-muted mail-search-window",
  role: "status"
}, _u = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, xu = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Cu = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, Vu = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, Su = { class: "mail-sub" }, Tu = {
  key: 0,
  class: "mail-sub"
}, Ru = { class: "mail-muted" }, ju = {
  key: 2,
  class: "mail-more"
}, Uu = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Lu = /* @__PURE__ */ ne({
  __name: "ActivityPage",
  props: {
    message: {},
    template: {}
  },
  setup(e) {
    const r = e, { library: n, go: u, capabilities: $ } = pe(), c = f("all"), g = f(r.template ?? null), d = f(30), h = f(""), p = f("");
    let o;
    ee(h, (E) => {
      clearTimeout(o), o = setTimeout(() => {
        p.value = E.trim();
      }, 250);
    }), ee(() => r.template, (E) => {
      E !== void 0 && (g.value = E);
    });
    const w = [
      { label: "All", value: "all" },
      { label: "Pending", value: "queued" },
      { label: "Sent", value: "sent" },
      { label: "Failed", value: "failed" }
    ], S = [{ label: "Last 24 hours", value: 1 }, { label: "Last 7 days", value: 7 }, { label: "Last 30 days", value: 30 }], _ = ke([]), R = f(), j = f(!0), x = f(!1), V = f(!1), v = f(!1), T = f(""), U = f(""), q = f(""), X = _e();
    function ae(E) {
      return {
        status: c.value === "all" ? void 0 : c.value,
        message: g.value || void 0,
        since: Date.now() - d.value * 24 * 60 * 60 * 1e3,
        q: p.value || void 0,
        cursor: E
      };
    }
    async function H(E = !1) {
      const Y = X();
      j.value = !0;
      try {
        const P = await ta.list(ae());
        if (!Y()) return;
        _.value = P.items, R.value = P.next_cursor, b.value = P.total, A.value = !!P.total_is_lower_bound, k.value = P.failed_today ?? 0, T.value = U.value = q.value = "", v.value = !1, x.value = !0;
      } catch (P) {
        if (!Y()) return;
        v.value = Ke(P);
        const F = v.value ? "" : se(P, "Activity could not be loaded.");
        E && x.value && !v.value ? q.value = F : T.value = F;
      } finally {
        Y() && (j.value = !1);
      }
    }
    async function L() {
      if (j.value || !R.value || V.value) return;
      const E = X();
      V.value = !0, U.value = "";
      try {
        const Y = await ta.list(ae(R.value));
        if (!E()) return;
        const P = new Set(_.value.map((F) => F.message_id));
        _.value = [..._.value, ...Y.items.filter((F) => !P.has(F.message_id))], R.value = Y.next_cursor;
      } catch (Y) {
        E() && (U.value = se(Y, "More activity could not be loaded."));
      } finally {
        V.value = !1;
      }
    }
    const b = f(), A = f(!1), k = f(0);
    ee([c, g, d, p], () => {
      H();
    }), We(() => H(x.value)), Le("mail.activity", () => {
      H(x.value);
    });
    const m = B(() => {
      const E = b.value ?? _.value.length;
      return A.value ? `${E.toLocaleString()}+ messages` : he(E, "message");
    }), I = B(() => A.value && !!p.value), le = B(() => k.value ? `${he(k.value, "message")} failed today.` : "");
    function oe(E) {
      return E ? $.value?.edit_library ? n.title("message", E) : E : "—";
    }
    function te(E) {
      u({ name: "activity", message: E.message_id });
    }
    function N() {
      u({ name: "activity", template: g.value || void 0 });
    }
    return (E, Y) => (l(), i(K, null, [
      s(na, {
        title: "Activity",
        description: "Every email sent from this workspace in the last 30 days."
      }),
      v.value ? (l(), i("p", pu, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        Y[8] || (Y[8] = Z("Ask an administrator to grant you access to mail delivery. ", -1))
      ])) : (l(), i(K, { key: 1 }, [
        le.value ? (l(), i("p", hu, [
          s(a(z), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          t("span", gu, [
            t("strong", null, y(le.value), 1),
            Z(" " + y(c.value === "failed" ? "" : "Open one to see why, then send it again."), 1)
          ]),
          c.value !== "failed" ? (l(), O(a(D), {
            key: 0,
            label: "Show failed",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[0] || (Y[0] = (P) => c.value = "failed")
          })) : C("", !0)
        ])) : C("", !0),
        t("div", ku, [
          s(a(Ve), {
            modelValue: c.value,
            "onUpdate:modelValue": Y[1] || (Y[1] = (P) => c.value = P),
            options: w,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Status"
          }, null, 8, ["modelValue"]),
          a($)?.edit_library ? (l(), O(Ge, {
            key: 0,
            modelValue: g.value,
            "onUpdate:modelValue": Y[2] || (Y[2] = (P) => g.value = P),
            kind: "message",
            label: "Message",
            class: "mail-filter",
            placeholder: "All messages",
            "show-clear": ""
          }, null, 8, ["modelValue"])) : C("", !0),
          s(a(Fe), {
            modelValue: d.value,
            "onUpdate:modelValue": Y[3] || (Y[3] = (P) => d.value = P),
            options: S,
            "option-label": "label",
            "option-value": "value",
            "append-to": "self",
            "aria-label": "Period",
            class: "mail-filter"
          }, null, 8, ["modelValue"]),
          s(a(xa), { class: "mail-search" }, {
            default: M(() => [
              s(a(Ca), null, {
                default: M(() => [
                  s(a(z), {
                    icon: "tabler:search",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: h.value,
                "onUpdate:modelValue": Y[4] || (Y[4] = (P) => h.value = P),
                fluid: "",
                type: "search",
                maxlength: "256",
                "aria-label": "Search subject or recipient",
                placeholder: "Search subject or recipient…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          x.value ? (l(), i("span", $u, y(m.value), 1)) : C("", !0)
        ]),
        I.value ? (l(), i("p", wu, " Search looks through the newest 10,000 messages that match the other filters. Narrow the period or the message to search further back. ")) : C("", !0),
        T.value ? (l(), i("div", _u, [
          t("span", null, y(T.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[5] || (Y[5] = (P) => H())
          })
        ])) : C("", !0),
        q.value ? (l(), i("div", xu, [
          t("span", null, y(q.value) + " The list shows what was loaded before.", 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[6] || (Y[6] = (P) => H(!0))
          })
        ])) : j.value && !x.value ? (l(), i("p", Cu, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          Y[9] || (Y[9] = Z("Loading activity…", -1))
        ])) : x.value ? (l(), i(K, { key: 5 }, [
          _.value.length ? (l(), O(a(_a), {
            key: 1,
            value: _.value,
            "data-key": "message_id",
            class: "mail-table",
            "row-hover": "",
            pt: { table: { "aria-label": "Sent messages" } },
            onRowClick: Y[7] || (Y[7] = (P) => te(P.data))
          }, {
            default: M(() => [
              s(a(fe), {
                header: "Status",
                "header-class": "mail-col-status",
                "body-class": "mail-col-status"
              }, {
                body: M(({ data: P }) => [
                  s(a(Ue), {
                    severity: a(tl)[P.status],
                    value: a(ll)[P.status],
                    class: "kx-tag-sm"
                  }, null, 8, ["severity", "value"])
                ]),
                _: 1
              }),
              s(a(fe), { header: "Message" }, {
                body: M(({ data: P }) => [
                  s(a(D), {
                    link: "",
                    class: "mail-name",
                    label: P.subject,
                    onClick: xe((F) => te(P), ["stop"])
                  }, null, 8, ["label", "onClick"]),
                  t("span", Su, y(a(Pl)(P.to)), 1)
                ]),
                _: 1
              }),
              s(a(fe), { header: "Template" }, {
                body: M(({ data: P }) => [
                  oe(P.template) === void 0 ? (l(), O(a(Pe), {
                    key: 0,
                    width: "8rem",
                    height: "1rem"
                  })) : (l(), i(K, { key: 1 }, [
                    Z(y(oe(P.template)), 1)
                  ], 64))
                ]),
                _: 1
              }),
              s(a(fe), { header: "Sent by" }, {
                body: M(({ data: P }) => [
                  t("span", null, y(a(Te)(P.sender_label, P.sender)), 1),
                  P.origin ? (l(), i("span", Tu, y(a(ra)(P.origin)), 1)) : C("", !0)
                ]),
                _: 1
              }),
              s(a(fe), {
                header: "When",
                "header-class": "mail-col-when",
                "body-class": "mail-col-when"
              }, {
                body: M(({ data: P }) => [
                  t("span", Ru, y(a(Ol)(P.created_at)), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["value"])) : (l(), i("p", Vu, y(p.value ? "Nothing matches. Try another subject or recipient." : "No email was sent in this period."), 1)),
          R.value ? (l(), i("div", ju, [
            U.value ? (l(), i("span", Uu, y(U.value), 1)) : C("", !0),
            s(a(D), {
              label: U.value ? "Retry" : "Show more",
              severity: "secondary",
              outlined: "",
              loading: V.value,
              disabled: j.value,
              onClick: L
            }, null, 8, ["label", "loading", "disabled"])
          ])) : C("", !0)
        ], 64)) : C("", !0)
      ], 64)),
      s(yu, {
        "message-id": e.message,
        onClose: N
      }, null, 8, ["message-id"])
    ], 64));
  }
}), Iu = { class: "kx-shell kx-settings-shell mail-admin" }, Au = { class: "kx-main" }, Eu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Nu = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Mu = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, zu = /* @__PURE__ */ ne({
  __name: "MailAdmin",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(e, { emit: r }) {
    const n = e, u = r, $ = ke(qa(n.route ?? "")), c = B(() => $.value), g = f(!1);
    ee(g, (N) => u("dirty-change", N), { flush: "sync" });
    let d = !1;
    async function h() {
      if (!g.value) return !0;
      if (d) return !1;
      d = !0;
      try {
        return await Me.confirm({
          header: "Discard unsaved changes?",
          message: "Your changes to this resource are not saved yet.",
          acceptLabel: "Discard changes",
          rejectLabel: "Keep editing",
          acceptClass: "p-button-danger"
        });
      } finally {
        d = !1;
      }
    }
    function p(N, E) {
      return N.name === "resource" && E.name === "resource" && N.kind === E.kind && N.resource === E.resource;
    }
    async function o(N) {
      const E = Ae(N);
      !p(c.value, N) && !await h() || (p(c.value, N) || (g.value = !1), $.value = N, n.route !== void 0 && E !== n.route && u("navigate", E));
    }
    ee(() => n.route, async (N, E) => {
      if (N === void 0) return;
      const Y = qa(N);
      if (Ae(Y) !== Ae($.value)) {
        if (!p($.value, Y) && g.value) {
          if (!await h()) {
            E !== void 0 && n.route === N && u("navigate", Ae($.value));
            return;
          }
          g.value = !1;
        }
        n.route === N && ($.value = Y);
      }
    });
    const w = ft(), { lookupError: S } = w, _ = f(), R = f(), j = f(""), x = _e();
    async function V() {
      const N = x();
      j.value = "";
      try {
        const E = await Dl.capabilities();
        if (!N()) return;
        if (_.value = E, !E.administer_delivery) {
          R.value = void 0;
          return;
        }
        const Y = await ql.status();
        N() && (R.value = Y);
      } catch (E) {
        N() && (j.value = se(E, "Mail access and delivery settings could not be loaded."));
      }
    }
    We(async () => {
      w.refresh(), await V();
    });
    const v = f(!1), T = f(!1), U = f({});
    function q(N) {
      U.value = N, v.value = !0;
    }
    Ul(il, {
      library: w,
      capabilities: _,
      delivery: R,
      go: (N) => {
        o(N);
      },
      create: q,
      upload: () => {
        T.value = !0;
      },
      setDirty: (N) => {
        g.value = N;
      },
      setTitle: (N) => {
        m.value = N;
      }
    });
    const X = {
      content: (N) => N === "message" ? "Message" : N === "base" ? "Layout" : "Content",
      variables: (N) => N === "message" ? "Variables" : "Inputs",
      "used-by": () => "Used by",
      history: () => "History"
    }, ae = {
      content: (N) => ye[N],
      variables: () => "tabler:variable",
      "used-by": () => "tabler:link",
      history: () => "tabler:history"
    }, H = B(() => _.value?.edit_library === !0), L = B(() => H.value || nl(_.value)), b = B(() => _.value?.administer_delivery === !0);
    ee([c, H, L, b], ([N, E, Y, P]) => {
      E || P && N.name === "activity" || (Y && (N.name !== "library" || N.section !== "all") ? o({ name: "library", section: "all" }) : !Y && P && o({ name: "activity" }));
    });
    const A = B(() => [
      ...H.value ? [{ heading: "Library", items: [
        { value: "messages", label: "Messages", icon: ye.message },
        { value: "bases", label: "Base templates", icon: ye.base },
        { value: "parts", label: "Parts", icon: ye.part },
        { value: "assets", label: "Images", icon: ye.asset }
      ] }] : [],
      ...b.value ? [{ heading: "Delivery", items: [{ value: "activity", label: "Activity", icon: "tabler:activity" }] }] : []
    ]), k = { value: "all", label: "All resources", icon: "tabler:table" }, m = f("");
    ee(() => Ae(c.value), () => {
      m.value = "";
    });
    const I = B(() => {
      const N = c.value;
      if (!(!H.value || N.name !== "resource"))
        return {
          leading: { value: "all", label: "All " + oa[N.kind].toLowerCase(), icon: "tabler:table" },
          groups: [{ heading: m.value || " ", items: ul(N.kind).map((E) => ({
            value: E,
            label: X[E](N.kind),
            icon: ae[E](N.kind)
          })) }]
        };
    }), le = B(() => {
      const N = c.value;
      return N.name === "resource" ? N.section : N.name === "activity" ? "activity" : N.section;
    });
    function oe(N) {
      const E = c.value;
      if (E.name === "resource") {
        o(N === "all" ? { name: "library", section: ga(E.kind) } : { ...E, section: N });
        return;
      }
      o(N === "activity" ? { name: "activity" } : { name: "library", section: N });
    }
    const te = f();
    return ee(() => Ae(c.value), () => {
      te.value?.scrollTo({ top: 0 });
    }), (N, E) => (l(), i("main", Iu, [
      s(it, {
        label: "Mail sections",
        title: "Mail",
        value: le.value,
        groups: I.value ? I.value.groups : A.value,
        "leading-item": I.value?.leading ?? (L.value ? k : void 0),
        "onUpdate:value": oe
      }, null, 8, ["value", "groups", "leading-item"]),
      t("div", Au, [
        t("div", {
          ref_key: "main",
          ref: te,
          class: ce(["kx-main-scroll mail-main", { "mail-main-wide": c.value.name === "resource" && c.value.section === "content" }])
        }, [
          j.value ? (l(), i("p", Eu, y(j.value), 1)) : C("", !0),
          a(S) ? (l(), i("p", Nu, y(a(S)), 1)) : C("", !0),
          c.value.name === "activity" ? (l(), i(K, { key: 2 }, [
            b.value ? (l(), O(Lu, {
              key: 0,
              message: c.value.message,
              template: c.value.template
            }, null, 8, ["message", "template"])) : _.value ? (l(), i("p", Mu, "Ask an administrator to grant you access to mail delivery.")) : C("", !0)
          ], 64)) : L.value && !H.value ? (l(), O(Fa, {
            key: 3,
            section: "all"
          })) : L.value ? (l(), i(K, { key: 4 }, [
            c.value.name === "resource" ? (l(), O(ho, {
              key: c.value.kind + "/" + c.value.resource,
              kind: c.value.kind,
              name: c.value.resource,
              section: c.value.section
            }, null, 8, ["kind", "name", "section"])) : c.value.section === "assets" ? (l(), O(Rr, {
              key: 1,
              asset: c.value.asset
            }, null, 8, ["asset"])) : (l(), O(Fa, {
              key: 2,
              section: c.value.section
            }, null, 8, ["section"]))
          ], 64)) : C("", !0)
        ], 2)
      ]),
      H.value ? (l(), i(K, { key: 0 }, [
        s(Jr, {
          visible: v.value,
          intent: U.value,
          onClose: E[0] || (E[0] = (Y) => v.value = !1)
        }, null, 8, ["visible", "intent"]),
        s(ml, {
          visible: T.value,
          onClose: E[1] || (E[1] = (Y) => T.value = !1)
        }, null, 8, ["visible"])
      ], 64)) : C("", !0)
    ]));
  }
}), Pu = /* @__PURE__ */ ne({
  __name: "MailAdminRoot",
  setup(e) {
    const r = wl(), n = _l();
    return (u, $) => (l(), O(zu, {
      route: a(r).route,
      onNavigate: $[0] || ($[0] = (c) => a(n)("navigate", { route: c })),
      onDirtyChange: $[1] || ($[1] = (c) => a(n)("dirty-change", { dirty: c }))
    }, null, 8, ["route"]));
  }
}), ud = { rootComponent: Pu, plugins: [xl] };
export {
  ud as config
};
