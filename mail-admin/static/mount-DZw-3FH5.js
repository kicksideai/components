import { u as We, a as wl, b as _l, P as xl } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ne, useId as be, openBlock as l, createElementBlock as i, unref as a, normalizeClass as ce, createElementVNode as t, createTextVNode as Z, toDisplayString as y, createCommentVNode as C, renderSlot as Be, computed as B, createBlock as O, resolveDynamicComponent as Cl, normalizeProps as Vl, guardReactiveProps as Sl, createSlots as $a, withCtx as M, Fragment as K, renderList as me, inject as Tl, reactive as Wa, ref as b, createVNode as s, watch as ee, nextTick as He, shallowRef as ke, withModifiers as xe, onBeforeUnmount as sa, useModel as Ka, mergeModels as ma, defineAsyncComponent as fa, withDirectives as Rl, vShow as jl, provide as Ul } from "vue";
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
    return (n, d) => (l(), i("aside", {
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
    const r = e, n = B(() => r.leadingItem ? [{ items: [r.leadingItem] }, ...r.groups] : r.groups);
    function d(p) {
      const c = [...p.currentTarget.querySelectorAll(".kx-settings-rail-item")], $ = c.indexOf(p.target);
      if ($ < 0) return;
      let u;
      switch (p.key) {
        case "ArrowDown":
        case "ArrowRight":
          u = ($ + 1) % c.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          u = ($ + c.length - 1) % c.length;
          break;
        case "Home":
          u = 0;
          break;
        case "End":
          u = c.length - 1;
          break;
        default:
          return;
      }
      p.preventDefault(), c[u]?.focus();
    }
    return (p, c) => (l(), O(Cl(e.title ? et : "div"), Vl(Sl(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), $a({
      default: M(() => [
        t("nav", {
          class: ce(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: d
        }, [
          (l(!0), i(K, null, me(n.value, ($, u) => (l(), i("div", {
            key: $.items[0]?.value ?? u,
            class: ce(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && u === 0 }])
          }, [
            $.heading ? (l(), i("div", lt, y($.heading), 1)) : C("", !0),
            (l(!0), i(K, null, me($.items, (h) => (l(), i("button", {
              key: h.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": h.value === e.value ? "true" : void 0,
              onClick: (k) => p.$emit("update:value", h.value)
            }, [
              h.icon ? (l(), O(a(z), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : C("", !0),
              t("span", st, y(h.label), 1)
            ], 8, tt))), 128))
          ], 2))), 128))
        ], 42, at)
      ]),
      _: 2
    }, [
      e.title && p.$slots.actions ? {
        name: "actions",
        fn: M(() => [
          Be(p.$slots, "actions")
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
  const n = new Map(r.map(($) => [$.type + ":" + $.id, $])), d = { user: 0, group: 0 }, p = e.map(($) => {
    const { subject_type: u, subject_id: h } = $, k = n.get(u + ":" + h), o = k?.label.trim(), _ = u === "user" && k?.sublabel?.includes("@") ? k.sublabel : void 0, S = !!o && (o !== h || o === _);
    return S || d[u]++, {
      subject_id: h,
      subject_type: u,
      level: ut($.access_mask),
      known: S,
      label: S ? o : rt[u],
      detail: u === "group" ? ct(k?.member_count) : _ || "Person"
    };
  }).sort(($, u) => +(u.level === "edit") - +($.level === "edit") || Number(u.known) - Number($.known) || $.label.localeCompare(u.label) || $.subject_id.localeCompare(u.subject_id)), c = { user: 0, group: 0 };
  for (const $ of p)
    !$.known && d[$.subject_type] > 1 && ($.label += ` ${++c[$.subject_type]}`);
  return p;
}
function mt(e) {
  if (!e || typeof e != "object") return;
  const r = e, n = typeof r.principal_id == "string" ? r.principal_id : r.id, d = r.type;
  if (!(typeof n != "string" || !n || d !== "user" && d !== "group"))
    return { id: n, type: d, label: typeof r.label == "string" ? r.label : "" };
}
function ol(e) {
  const { kind: r, name: n, title: d, description: p, state: c, revision: $, origin: u, origin_label: h, base: k, author: o, author_label: _, updated_at: S, used_by: w } = e, R = w && {
    messages: w.messages?.length,
    recent_sources: w.recent_senders?.length
  };
  return { kind: r, name: n, title: d, description: p, state: c, revision: $, origin: u, origin_label: h, base: k, author: o, author_label: _, updated_at: S, used_by: R };
}
const ze = 100, ha = 50;
function ft() {
  const e = Wa(/* @__PURE__ */ new Map()), r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map(), p = b(""), c = b(0);
  let $ = !1;
  const u = (v, T) => `${v}/${T}`;
  function h(v) {
    for (const T of v) e.set(u(T.kind, T.name), T);
  }
  async function k(v, T) {
    const U = c.value;
    for (let q = 0; q < T.length; q += ze) {
      const X = T.slice(q, q + ze);
      try {
        const ae = await ie.page({ kind: v, names: X, limit: ze });
        if (U !== c.value) return;
        const H = new Map(ae.items.map((L) => [L.name, L]));
        for (const L of X) {
          const f = u(v, L);
          e.has(f) || e.set(f, H.get(L) ?? null);
        }
      } catch (ae) {
        if (U !== c.value) return;
        for (const H of X) d.set(u(v, H), U);
        p.value = se(ae, "Library references could not be loaded.");
      } finally {
        if (U === c.value) for (const ae of X) n.delete(u(v, ae));
      }
    }
  }
  function o() {
    $ = !1;
    const v = [...r.entries()];
    r.clear();
    for (const [T, U] of v) k(T, [...U]);
  }
  function _(v, T) {
    const U = u(v, T);
    if (d.get(U) === c.value || e.has(U) || n.has(U)) return;
    n.add(U);
    const q = r.get(v) ?? /* @__PURE__ */ new Set();
    q.add(T), r.set(v, q), $ || ($ = !0, queueMicrotask(o));
  }
  function S(v, T) {
    const U = e.get(u(v, T));
    return U === void 0 && _(v, T), U ?? void 0;
  }
  function w(v, T) {
    const U = e.get(u(v, T));
    if (U === void 0) {
      _(v, T);
      return;
    }
    return U !== null;
  }
  function R(v, T) {
    const U = e.get(u(v, T));
    if (U === void 0) {
      _(v, T);
      return;
    }
    return U?.title ?? T;
  }
  async function j(v, T, U) {
    const q = c.value, X = await ie.page({ kind: v, q: T || void 0, names: U, limit: ha });
    return q === c.value && h(X.items), X;
  }
  function x(v, T, U) {
    e.set(u(v, T), U ?? null);
  }
  function V() {
    c.value++, r.clear(), n.clear(), d.clear(), e.clear(), p.value = "";
  }
  return Le("mail.library", V), { find: S, exists: w, title: R, search: j, remember: h, patch: x, refresh: V, lookupError: p };
}
const bt = { class: "kx-empty" }, yt = { class: "kx-empty-ico" }, pt = { class: "kx-empty-title" }, ht = {
  key: 0,
  class: "kx-empty-sub"
}, da = /* @__PURE__ */ ne({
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
    return (r, n) => (l(), i("div", bt, [
      t("div", yt, [
        s(a(z), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      t("div", pt, y(e.title), 1),
      e.hint || r.$slots.hint ? (l(), i("p", ht, [
        Be(r.$slots, "hint", {}, () => [
          Z(y(e.hint), 1)
        ])
      ])) : C("", !0),
      e.cta ? (l(), O(a(D), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (d) => r.$emit("cta"))
      }, $a({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: M(({ class: d }) => [
            s(a(z), {
              icon: e.ctaIcon,
              class: ce(d),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : C("", !0)
    ]));
  }
}), Va = {
  message: "messages",
  base: "bases",
  part: "parts"
}, rl = Object.fromEntries(Object.entries(Va).map(([e, r]) => [r, e])), gt = ["content", "variables", "used-by", "history"];
function ga(e) {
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
  const r = (e ?? "").replace(/^\/+|\/+$/g, "").split("/").filter(Boolean), [n, d, p] = r;
  if (!n) return { name: "library", section: "all" };
  try {
    if (n === "activity")
      return d === "template" && p ? { name: "activity", template: decodeURIComponent(p) } : d ? { name: "activity", message: decodeURIComponent(d) } : { name: "activity" };
    if (n === "assets") return d ? { name: "library", section: "assets", asset: decodeURIComponent(d) } : { name: "library", section: "assets" };
    const c = rl[n];
    if (!c) return { name: "library", section: "all" };
    if (!d) return { name: "library", section: n };
    const u = ul(c).find((h) => h === p) ?? "content";
    return { name: "resource", kind: c, resource: decodeURIComponent(d), section: u };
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
  let r = null;
  ee(e, (n) => {
    if (n) {
      r = $t();
      return;
    }
    const d = r;
    r = null, He(() => {
      d?.isConnected && d.focus();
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
}, Tt = { class: "mail-share-controls" }, Rt = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, jt = {
  class: "mail-group",
  "aria-labelledby": "mail-share-list-head"
}, Ut = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, Lt = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, It = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, At = {
  key: 2,
  class: "mail-list",
  "aria-label": "People and roles with access"
}, Et = { class: "mail-share-person" }, Nt = { class: "mail-list-main" }, Mt = { class: "mail-share-name" }, zt = { class: "mail-sub" }, Pt = { class: "mail-share-controls" }, Ba = "wc-principal-picker", Ot = /* @__PURE__ */ ne({
  __name: "LibrarySharing",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "changed"],
  setup(e, { emit: r }) {
    const n = e, d = r;
    we(() => n.visible);
    const p = b(!!customElements.get(Ba)), c = b("");
    async function $() {
      if (!p.value) {
        c.value = "";
        try {
          await Ll(Ba, { timeoutMs: 8e3 }), p.value = !0;
        } catch (f) {
          c.value = f instanceof Error ? f.message : String(f);
        }
      }
    }
    const u = ke([]), h = b(!1), k = b(!1), o = b(""), _ = b(""), S = b(""), w = _e();
    async function R() {
      const f = w();
      h.value = !0, o.value = "";
      try {
        const { access: A } = await aa.list();
        let g = [], m = "";
        if (A.length)
          try {
            g = await El.resolve(A.map((I) => ({ type: I.subject_type, id: I.subject_id })));
          } catch (I) {
            m = se(I, "The names of the people and roles could not be loaded.");
          }
        if (!f()) return;
        u.value = vt(A, g), _.value = m, k.value = !0;
      } catch (A) {
        f() && (o.value = se(A, "Who has access to the mail library could not be loaded."));
      } finally {
        f() && (h.value = !1);
      }
    }
    const j = b(), x = b("view"), V = b(0), v = b(""), T = (f) => f.subject_type + ":" + f.subject_id;
    ee(() => n.visible, (f) => {
      f && (j.value = void 0, x.value = "view", S.value = _.value = "", V.value++, $(), R());
    }, { immediate: !0 });
    function U(f) {
      j.value = mt(f.detail);
    }
    async function q(f, A, g) {
      v.value = g, S.value = "";
      try {
        return await f(), d("changed"), await R(), !0;
      } catch (m) {
        return S.value = se(m, A), !1;
      } finally {
        v.value = "";
      }
    }
    async function X() {
      const f = j.value;
      !f || v.value || !await q(
        () => aa.share(Da({ subject_id: f.id, subject_type: f.type }, x.value)),
        "The mail library could not be shared.",
        "new"
      ) || (j.value = void 0, x.value = "view", V.value++);
    }
    function ae(f, A) {
      A === f.level || v.value || q(() => aa.share(Da(f, A)), "The access could not be changed.", T(f));
    }
    async function H(f) {
      v.value || await Me.confirm({
        header: "Remove access",
        message: `Remove ${f.label}’s access to the mail library?`,
        acceptLabel: "Remove access",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger",
        defaultFocus: "reject"
      }) && n.visible && await q(() => aa.revoke(dt(f)), "The access could not be removed.", T(f));
    }
    const L = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (f, A) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !v.value,
      "close-on-escape": !v.value,
      class: "mail-dialog mail-share-dialog",
      pt: L,
      "aria-label": "Share mail library",
      "onUpdate:visible": A[3] || (A[3] = (g) => {
        g || d("close");
      })
    }, {
      header: M(() => [
        t("span", wt, [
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
          onClick: A[2] || (A[2] = (g) => d("close"))
        }, null, 8, ["disabled"])
      ]),
      default: M(() => [
        t("div", _t, [
          t("div", xt, [
            t("div", Ct, [
              p.value ? (l(), i("wc-principal-picker", {
                key: V.value,
                kinds: "user,group",
                placeholder: "Choose a person or role…",
                onConfigChanged: xe(U, ["stop"])
              }, null, 32)) : c.value ? (l(), i("p", Vt, "The person and role picker could not be loaded. " + y(c.value), 1)) : (l(), i("p", St, [
                s(a(z), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                A[5] || (A[5] = Z("Loading…", -1))
              ]))
            ]),
            t("div", Tt, [
              s(a(Fe), {
                modelValue: x.value,
                "onUpdate:modelValue": A[0] || (A[0] = (g) => x.value = g),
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
          S.value ? (l(), i("p", Rt, y(S.value), 1)) : C("", !0),
          t("section", jt, [
            A[7] || (A[7] = t("h3", {
              id: "mail-share-list-head",
              class: "mail-label"
            }, "People and roles with access", -1)),
            o.value ? (l(), i("div", Ut, [
              t("span", null, y(o.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: A[1] || (A[1] = (g) => R())
              })
            ])) : h.value && !k.value ? (l(), i("p", Lt, [
              s(a(z), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              A[6] || (A[6] = Z("Loading who has access…", -1))
            ])) : k.value ? (l(), i(K, { key: 2 }, [
              _.value ? (l(), i("p", It, y(_.value), 1)) : C("", !0),
              u.value.length ? (l(), i("ul", At, [
                (l(!0), i(K, null, me(u.value, (g) => (l(), i("li", {
                  key: T(g),
                  class: "mail-list-row"
                }, [
                  t("div", Et, [
                    s(a(z), {
                      icon: g.subject_type === "group" ? "tabler:users-group" : "tabler:user",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    t("span", Nt, [
                      t("span", Mt, y(g.label), 1),
                      t("span", zt, y(g.detail), 1)
                    ])
                  ]),
                  t("div", Pt, [
                    s(a(Fe), {
                      "model-value": g.level,
                      options: a(Oa),
                      "option-label": "label",
                      "option-value": "value",
                      "append-to": "self",
                      "aria-label": "Access for " + g.label,
                      class: "mail-share-level",
                      disabled: !!v.value,
                      loading: v.value === T(g),
                      "onUpdate:modelValue": (m) => ae(g, m)
                    }, null, 8, ["model-value", "options", "aria-label", "disabled", "loading", "onUpdate:modelValue"]),
                    s(a(D), {
                      text: "",
                      severity: "secondary",
                      size: "small",
                      "aria-label": "Remove " + g.label,
                      title: "Remove access",
                      disabled: !!v.value,
                      onClick: (m) => H(g)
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
}), Dt = "default-src 'none'; img-src data:; style-src 'unsafe-inline'", qt = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${Dt}"><base target="_blank">`;
function Sa(e, r) {
  let n = e;
  for (const [d, p] of Object.entries(r ?? {}))
    n = n.split("cid:" + d).join(p);
  return qt + n;
}
const Bt = {
  class: "mail-problem",
  role: "alert"
}, Ht = { class: "mail-problem-lead" }, Ft = {
  key: 0,
  class: "mail-problem-detail"
}, Jt = {
  key: 1,
  class: "mail-problem-involved"
}, Wt = {
  key: 0,
  class: "mail-problem-self"
}, ka = /* @__PURE__ */ ne({
  __name: "ProblemNote",
  props: {
    problem: {},
    draft: {}
  },
  setup(e) {
    const r = e, { library: n, go: d } = pe(), p = { html: "HTML", text: "plain text", subject: "subject", variables: "variables", samples: "sample values" }, c = (o) => n.title(o.kind, o.name), $ = (o) => !!o && !!r.draft && o.kind === r.draft.kind && o.name === r.draft.name, u = B(() => {
      const { resource: o, face: _, previewOf: S } = r.problem, w = _ ? p[_] : "";
      if (o && r.draft && r.draft.kind !== "message" && o.kind === "message" && o.name === S)
        return `${c(o) ?? "The message"} does not render with your changes.`;
      if (r.problem.tooLarge) {
        const R = !o || $(o) ? r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it" : c(o) ?? "a resource it uses";
        return `The ${w || "content"} of ${R} is larger than Mail can send. Keep each rendered face under ${ia(r.problem.tooLarge)}.`;
      }
      if (!o || $(o)) {
        const R = r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it";
        return w ? `The ${w} of ${R} does not render.` : `${R[0].toUpperCase()}${R.slice(1)} does not render.`;
      }
      return `${c(o) ?? "A resource it uses"} does not render${w ? ` (${w})` : ""}.`;
    }), h = B(() => r.problem.candidates ?? []);
    function k(o) {
      o.kind === "asset" ? d({ name: "library", section: "assets", asset: o.name }) : d({ name: "resource", kind: o.kind, resource: o.name, section: "content" });
    }
    return (o, _) => (l(), i("div", Bt, [
      t("p", Ht, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, y(u.value), 1)
      ]),
      e.problem.tooLarge ? C("", !0) : (l(), i("code", Ft, y(e.problem.engine ?? e.problem.message), 1)),
      h.value.length ? (l(), i("p", Jt, [
        _[0] || (_[0] = t("span", { class: "mail-muted" }, "The render used these; one of them holds the problem:", -1)),
        (l(!0), i(K, null, me(h.value, (S) => (l(), i(K, {
          key: S.kind + S.name
        }, [
          $(S) ? (l(), i("span", Wt, "This " + y(a(ge)[S.kind].toLowerCase()), 1)) : c(S) === void 0 ? (l(), O(a(Pe), {
            key: 1,
            width: "6rem",
            height: "1rem"
          })) : (l(), O(a(D), {
            key: 2,
            link: "",
            size: "small",
            label: c(S),
            class: "mail-inline-link",
            onClick: (w) => k(S)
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
    const k = Array.isArray(r.messages) ? r.messages.filter((_) => typeof _ == "string") : [], o = r.dependent;
    return {
      message: e.message,
      dependents: k,
      references: Array.isArray(r.resources) ? r.resources.filter(De) : void 0,
      face: Ha.find((_) => _ === o?.face),
      resource: De(o?.resource) ? o.resource : void 0
    };
  }
  const d = Ha.find((k) => k === r.face) ?? (n === "invalid_template_vars" ? "samples" : void 0);
  if (!d) return;
  const p = Array.isArray(r.dependent_messages) ? r.dependent_messages.filter((k) => typeof k == "string") : [], c = Array.isArray(r.errors) ? r.errors.flatMap((k) => {
    const o = k;
    return De(o.resource) && typeof o.message == "string" ? [{ name: o.resource.name, message: o.message }] : [];
  }) : [], $ = Array.isArray(r.candidate_resources) ? r.candidate_resources.filter(De) : [], u = typeof r.engine_message == "string" ? r.engine_message : void 0, h = (n === "html_too_large" || n === "text_too_large") && typeof r.maximum == "number" ? r.maximum : void 0;
  return {
    message: e.message,
    engine: u,
    tooLarge: h,
    face: d,
    resource: De(r.resource) ? r.resource : void 0,
    dependents: p.length ? p : void 0,
    reasons: c.length ? c : void 0,
    candidates: $.length ? $ : void 0
  };
}
const Kt = {
  html: "HTML",
  text: "Plain text",
  subject: "Subject",
  variables: "Variables",
  samples: "Sample values"
}, Yt = { class: "kx-modal-head-icon" }, Gt = {
  key: 0,
  class: "mail-gallery-progress",
  role: "status"
}, Zt = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Qt = {
  key: 2,
  class: "mail-muted"
}, Xt = ["data-name"], es = { class: "mail-gallery-title" }, as = { class: "mail-sub" }, ls = {
  key: 0,
  class: "mail-gallery-warning",
  role: "status"
}, ts = { class: "mail-gallery-frame" }, ss = {
  key: 0,
  class: "mail-muted mail-gallery-wait"
}, is = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, ns = {
  key: 2,
  class: "mail-gallery-problem"
}, os = {
  key: 1,
  role: "alert"
}, rs = ["srcdoc", "title"], us = {
  key: 3,
  class: "mail-more"
}, ds = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, cs = 3, vs = /* @__PURE__ */ ne({
  __name: "PreviewGallery",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, d = r, { go: p } = pe();
    we(() => n.visible);
    const c = b([]), $ = b(), u = b(), h = b(!1), k = b("");
    let o = 0, _ = [], S = 0, w;
    async function R(g, m) {
      g.state = "loading";
      try {
        const I = await ie.preview(g.name, []);
        if (m !== o) return;
        g.subject = I.subject, g.warning = I.warnings?.length ? I.warnings.map(Ya).join(" ") : void 0, g.document = I.html ? Sa(I.html, I.inline_assets) : "", g.state = "ready";
      } catch (I) {
        if (m !== o) return;
        g.problem = Je(I), g.failure = g.problem ? "" : se(I, "This message could not be rendered."), g.state = "failed";
      }
    }
    function j(g) {
      for (; g === o && S < cs && _.length; ) {
        const m = _.shift();
        m.state === "waiting" && (S++, R(m, g).finally(() => {
          S--, j(g);
        }));
      }
    }
    function x(g) {
      g.state !== "waiting" || _.includes(g) || (_.push(g), j(o));
    }
    const V = b();
    function v() {
      if (w?.disconnect(), typeof IntersectionObserver > "u" || !V.value) {
        for (const g of c.value) x(g);
        return;
      }
      w = new IntersectionObserver((g) => {
        for (const m of g) {
          if (!m.isIntersecting) continue;
          const I = c.value.find((le) => le.name === m.target.dataset.name);
          I && x(I);
        }
      }, { root: V.value.closest(".p-dialog-content"), rootMargin: "200px" });
      for (const g of V.value.querySelectorAll("[data-name]")) w.observe(g);
    }
    async function T(g) {
      h.value = !0, k.value = "";
      try {
        const m = await ie.page({ kind: "message", cursor: $.value });
        if (g !== o) return;
        c.value = [...c.value, ...m.items.map((I) => Wa({ name: I.name, title: I.title, state: "waiting" }))], $.value = m.next_cursor, u.value = m.total, await He(), v();
      } catch (m) {
        g === o && (k.value = se(m, "The messages could not be listed."));
      } finally {
        g === o && (h.value = !1);
      }
    }
    function U() {
      o++, _ = [], w?.disconnect(), w = void 0;
    }
    function q() {
      U(), c.value = [], $.value = u.value = void 0, T(o);
    }
    function X() {
      const g = ++o;
      _ = [];
      for (const m of c.value) Object.assign(m, { state: "waiting", subject: void 0, document: void 0, warning: void 0, problem: void 0, failure: void 0 });
      He(() => {
        g === o && v();
      });
    }
    ee(() => n.visible, (g) => {
      g ? q() : U();
    }), sa(U);
    const ae = B(() => c.value.filter((g) => g.state === "ready" || g.state === "failed").length), H = B(() => c.value.filter((g) => g.state === "failed").length), L = B(() => {
      if (!c.value.length) return "";
      const g = `${ae.value} of ${he(u.value ?? c.value.length, "message")} rendered`;
      return H.value ? `${g}, ${H.value} with a problem.` : g + ".";
    });
    function f(g) {
      d("close"), p({ name: "resource", kind: "message", resource: g, section: "content" });
    }
    const A = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (g, m) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-gallery",
      pt: A,
      "aria-label": "Preview all messages",
      "onUpdate:visible": m[1] || (m[1] = (I) => {
        I || d("close");
      })
    }, {
      header: M(() => [
        t("span", Yt, [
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
        c.value.length ? (l(), i("div", Gt, [
          t("span", null, y(L.value), 1),
          s(a(Bl), {
            class: "mail-gallery-bar",
            value: Math.round(ae.value / (u.value ?? c.value.length) * 100),
            "show-value": !1,
            "aria-hidden": "true"
          }, null, 8, ["value"])
        ])) : C("", !0),
        h.value && !c.value.length ? (l(), i("p", Zt, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[3] || (m[3] = Z("Listing messages…", -1))
        ])) : !h.value && !k.value && !c.value.length ? (l(), i("p", Qt, "There are no messages yet.")) : C("", !0),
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
              onClick: (le) => f(I.name)
            }, {
              default: M(() => [
                t("span", es, y(I.title), 1),
                t("span", as, y(I.subject ?? ""), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"]),
            I.warning ? (l(), i("p", ls, [
              s(a(z), {
                icon: "tabler:scissors",
                "aria-hidden": "true"
              }),
              Z(y(I.warning), 1)
            ])) : C("", !0),
            t("div", ts, [
              I.state === "waiting" ? (l(), i("p", ss, "Renders when shown.")) : I.state === "loading" ? (l(), i("p", is, [
                s(a(z), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                m[4] || (m[4] = Z("Rendering…", -1))
              ])) : I.state === "failed" ? (l(), i("div", ns, [
                I.problem ? (l(), O(ka, {
                  key: 0,
                  problem: I.problem,
                  draft: { kind: "message", name: I.name }
                }, null, 8, ["problem", "draft"])) : (l(), i("p", os, y(I.failure), 1))
              ])) : (l(), i("iframe", {
                key: 3,
                sandbox: "",
                srcdoc: I.document,
                title: I.title + " preview",
                tabindex: "-1"
              }, null, 8, rs))
            ])
          ], 10, Xt))), 128))
        ], 512),
        $.value || k.value ? (l(), i("div", us, [
          k.value ? (l(), i("span", ds, y(k.value), 1)) : C("", !0),
          s(a(D), {
            label: k.value ? "Retry" : "Show more messages",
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
}), ms = { class: "mail-source" }, fs = { key: 0 }, bs = { key: 1 }, Ta = /* @__PURE__ */ ne({
  __name: "ResourceSource",
  props: {
    resource: {}
  },
  setup(e) {
    return (r, n) => (l(), i("span", ms, [
      e.resource.state === "created" ? (l(), i("span", fs, y((e.resource.kind === "asset" ? "Uploaded by " : "Created by ") + a(Te)(e.resource.author_label, e.resource.author)), 1)) : (l(), i("span", bs, "Included with " + y(e.resource.origin_label), 1)),
      e.resource.state === "customized" ? (l(), O(a(Ue), {
        key: 2,
        severity: "info",
        value: e.resource.kind === "asset" ? "Replaced" : "Customized",
        class: "kx-tag-sm"
      }, null, 8, ["value"])) : C("", !0)
    ]));
  }
}), ys = {
  key: 0,
  class: "kx-notice mail-block",
  role: "status"
}, ps = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, hs = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, gs = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, ks = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, $s = { class: "mail-toolbar" }, ws = {
  class: "mail-count",
  role: "status"
}, _s = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, xs = {
  key: 0,
  class: "mail-sub"
}, Cs = { class: "mail-kind" }, Vs = { class: "mail-muted" }, Ss = {
  key: 2,
  class: "mail-more"
}, Ts = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Fa = /* @__PURE__ */ ne({
  __name: "LibraryPage",
  props: {
    section: {}
  },
  setup(e) {
    const r = e, { library: n, capabilities: d, go: p, create: c } = pe(), $ = B(() => d.value?.edit_library === !0), u = B(() => nl(d.value)), h = B(() => kt(r.section)), k = b("all"), o = b(""), _ = b("");
    let S;
    ee(o, (P) => {
      clearTimeout(S), S = setTimeout(() => {
        _.value = P.trim();
      }, 250);
    }), ee(() => r.section, () => {
      o.value = _.value = "", k.value = "all";
    });
    const w = ke([]), R = b(), j = b(), x = b(!0), V = b(!1), v = b(!1), T = b(!1), U = b(""), q = b(""), X = b(""), ae = _e(), H = () => ({ kind: h.value, state: k.value === "all" ? void 0 : k.value, q: _.value || void 0 });
    async function L(P = !1) {
      const F = ae();
      if (!$.value) {
        T.value = !0, x.value = !1;
        return;
      }
      x.value = !0;
      try {
        const G = await ie.page(H());
        if (!F()) return;
        w.value = G.items, R.value = G.next_cursor, j.value = G.total, U.value = q.value = X.value = "", T.value = !1, V.value = !0;
      } catch (G) {
        if (!F()) return;
        T.value = Ke(G), T.value && (w.value = [], R.value = j.value = void 0, V.value = !1, X.value = q.value = "");
        const re = T.value ? "" : se(G, "The mail library could not be loaded.");
        P && V.value && !T.value ? X.value = re : U.value = re;
      } finally {
        F() && (x.value = !1);
      }
    }
    async function f() {
      if (x.value || !R.value || v.value) return;
      const P = ae();
      v.value = !0, q.value = "";
      try {
        const F = await ie.page({ ...H(), cursor: R.value });
        if (!P()) return;
        w.value = [...w.value, ...F.items], R.value = F.next_cursor, j.value = F.total;
      } catch (F) {
        P() && (q.value = se(F, "More resources could not be loaded."));
      } finally {
        v.value = !1;
      }
    }
    ee([h, k, _, $], () => {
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
    }), g = [
      { label: "All", value: "all" },
      { label: "Customized", value: "customized" },
      { label: "Created here", value: "created" },
      { label: "Original", value: "original" }
    ], m = B(() => {
      const P = h.value ? ge[h.value].toLowerCase() : "resource", F = j.value ?? w.value.length;
      return w.value.length < F ? `${w.value.length} of ${he(F, P)}` : he(F, P);
    });
    function I(P) {
      const F = P.used_by;
      return P.kind === "base" || P.kind === "asset" ? F?.messages ? he(F.messages, "message") : "—" : P.kind === "message" ? F?.recent_sources ? he(F.recent_sources, "recent sender") : "—" : "";
    }
    function le(P) {
      return P.base ? n.title("base", P.base) : "";
    }
    function oe(P) {
      P.kind === "asset" ? p({ name: "library", section: "assets", asset: P.name }) : p({ name: "resource", kind: P.kind, resource: P.name, section: "content" });
    }
    const te = B(() => V.value && !U.value && h.value && !w.value.length && k.value === "all" && !_.value), N = b(!1), E = b(!1);
    function Y() {
      $.value && (n.refresh(), L());
    }
    return (P, F) => (l(), i(K, null, [
      s(na, {
        title: A.value.title,
        description: A.value.description
      }, {
        actions: M(() => [
          u.value ? (l(), O(a(D), {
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
      T.value && u.value ? (l(), i("p", ys, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        F[11] || (F[11] = Z("The mail templates are not shared with you. Use Sharing to choose who can view and edit them. ", -1))
      ])) : T.value ? (l(), i("p", ps, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        F[12] || (F[12] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : U.value ? (l(), i("div", hs, [
        t("span", null, y(U.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: F[3] || (F[3] = (G) => L())
        })
      ])) : C("", !0),
      X.value ? (l(), i("div", gs, [
        t("span", null, y(X.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: F[4] || (F[4] = (G) => L(!0))
        })
      ])) : x.value && !V.value ? (l(), i("p", ks, [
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
        t("div", $s, [
          s(a(Ve), {
            modelValue: k.value,
            "onUpdate:modelValue": F[6] || (F[6] = (G) => k.value = G),
            options: g,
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
          t("span", ws, y(m.value), 1)
        ]),
        w.value.length ? (l(), O(a(_a), {
          key: 1,
          value: w.value,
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
                G.description ? (l(), i("span", xs, y(G.description), 1)) : C("", !0)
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
                t("span", Cs, [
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
                t("span", Vs, y(G.state === "original" ? "—" : a(Ga)(G.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value", "data-key", "pt"])) : (l(), i("p", _s, "Nothing matches. Try another name or a word from the template.")),
        R.value ? (l(), i("div", Ss, [
          q.value ? (l(), i("span", Ts, y(q.value), 1)) : C("", !0),
          s(a(D), {
            label: q.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: v.value,
            disabled: x.value,
            onClick: f
          }, null, 8, ["label", "loading", "disabled"])
        ])) : C("", !0)
      ], 64)) : C("", !0),
      s(vs, {
        visible: N.value,
        onClose: F[9] || (F[9] = (G) => N.value = !1)
      }, null, 8, ["visible"]),
      u.value ? (l(), O(Ot, {
        key: 7,
        visible: E.value,
        onClose: F[10] || (F[10] = (G) => E.value = !1),
        onChanged: Y
      }, null, 8, ["visible"])) : C("", !0)
    ], 64));
  }
}), Rs = /* @__PURE__ */ ne({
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
        onClick: n[0] || (n[0] = (d) => r.$emit("discard"))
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
        onClick: n[1] || (n[1] = (d) => r.$emit("review", d.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
});
function js(e) {
  return JSON.parse(JSON.stringify(e));
}
function Ce(e) {
  const r = js(e);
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
function Us(e, r) {
  return JSON.stringify(Ce(e)) === JSON.stringify(Ce(r));
}
function Ls(e, r, n, d, p) {
  const c = { type: "object", properties: {} };
  return e === "message" ? {
    kind: e,
    name: r,
    title: n,
    description: d,
    base: p,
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
    description: d,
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
  } : { kind: e, name: r, title: n, description: d, schema: c, samples: {}, html: `<p>{{ site.title }}</p>
`, text: `{{ site.title }}
` };
}
function Is(e) {
  if (typeof e == "string") return JSON.stringify(e);
  if (typeof e == "number" || typeof e == "boolean") return String(e);
}
function As(e) {
  const r = [], n = e.samples;
  for (const [d, p] of Object.entries(e.schema.properties)) {
    const c = Is(n[d] ?? p.default ?? (p.type === "string" ? "" : null));
    c !== void 0 && r.push(`${JSON.stringify(d)}, ${c}`);
  }
  return r.length ? `{{ include "/part/${e.name}" map(${r.join(", ")}) }}` : `{{ include "/part/${e.name}" }}`;
}
function dl(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ assets.${e} }}` : `{{ assets[${JSON.stringify(e)}] }}`;
}
function Es(e, r, n) {
  return `<img src="${dl(e)}" alt="${r.replace(/"/g, "&quot;")}" style="display:block;border:0;max-width:100%;height:auto;">`;
}
const Ns = /* @__PURE__ */ new Set(["site", "sender", "message", "assets", "vars"]);
function Ms(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) && !Ns.has(e) ? `{{ ${e} }}` : /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ vars.${e} }}` : `{{ vars[${JSON.stringify(e)}] }}`;
}
const zs = "{{ block body() }}{{ end }}", Ps = { class: "mail-picker-search" }, Os = ["for"], Ds = {
  key: 0,
  class: "mail-kind"
}, qs = { key: 1 }, Bs = {
  key: 0,
  class: "mail-picker-more"
}, Hs = {
  key: 1,
  class: "mail-picker-error"
}, Fs = {
  key: 0,
  role: "alert"
}, Js = {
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
    const r = e, n = Ka(e, "modelValue"), { library: d } = pe(), p = b(""), c = ke([]), $ = b(!1), u = b(!1), h = b(!1), k = b(""), o = be(), _ = _e();
    async function S() {
      const T = _();
      h.value = !0, k.value = "";
      try {
        const U = r.names?.slice(0, ze), q = U && !U.length ? { items: [] } : await d.search(r.kind, p.value || void 0, U);
        if (!T()) return;
        c.value = q.items, $.value = !!q.next_cursor || (r.names?.length ?? 0) > ze, u.value = !0, k.value = "";
      } catch (U) {
        T() && (k.value = se(U, "The choices could not be loaded."));
      } finally {
        T() && (h.value = !1);
      }
    }
    let w;
    ee(p, () => {
      clearTimeout(w), w = setTimeout(() => {
        S();
      }, 250);
    }), ee(() => [r.kind, r.names?.join(",")], () => {
      u.value = !1, c.value = [], $.value = !1, k.value = "", S();
    }), sa(() => clearTimeout(w));
    function R() {
      !u.value && !h.value && S();
    }
    const j = B(() => `Loading ${oa[r.kind].toLowerCase()}…`), x = B(() => h.value || !u.value && !k.value ? j.value : k.value ? k.value : p.value ? "Nothing matches." : "Nothing to choose yet."), V = B(() => {
      const T = c.value.filter((q) => q.name !== r.exclude).map((q) => ({ value: q.name, label: q.title })), U = n.value;
      return U && !T.some((q) => q.value === U) && !r.extra?.some((q) => q.value === U) && T.unshift({ value: U, label: d.title(r.kind, U) ?? U }), [...r.extra ?? [], ...T];
    }), v = B(() => {
      const T = n.value;
      return T ? r.extra?.find((U) => U.value === T)?.label ?? d.title(r.kind, T) : "";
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
        t("div", Ps, [
          t("label", {
            class: "mail-sr-only",
            for: a(o)
          }, "Search " + y(e.label.toLowerCase()), 9, Os),
          s(a(ve), {
            id: a(o),
            modelValue: p.value,
            "onUpdate:modelValue": U[0] || (U[0] = (q) => p.value = q),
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
        q ? (l(), i("span", Ds, [
          s(a(z), {
            icon: a(ye)[e.kind],
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Z(y(v.value ?? ""), 1)
        ])) : (l(), i("span", qs, y(X), 1))
      ]),
      footer: M(() => [
        h.value && V.value.length ? (l(), i("p", Bs, y(j.value), 1)) : k.value ? (l(), i("div", Hs, [
          V.value.length ? (l(), i("span", Fs, y(k.value), 1)) : C("", !0),
          s(a(D), {
            type: "button",
            size: "small",
            text: "",
            label: "Retry",
            onClick: U[2] || (U[2] = xe((q) => S(), ["stop"]))
          })
        ])) : $.value ? (l(), i("p", Js, "Showing the first matches. Search to find others.")) : C("", !0)
      ]),
      _: 1
    }, 8, ["modelValue", "options", "input-id", "placeholder", "aria-label", "disabled", "show-clear", "fluid", "empty-message"]));
  }
}), Ws = {
  class: "mail-preview",
  "aria-label": "Preview"
}, Ks = { class: "mail-preview-bar" }, Ys = {
  key: 0,
  class: "mail-preview-with"
}, Gs = ["for"], Zs = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Qs = {
  key: 1,
  class: "mail-field-hint"
}, Xs = {
  key: 1,
  class: "mail-preview-busy",
  role: "status"
}, ei = {
  key: 2,
  class: "mail-preview-envelope"
}, ai = ["aria-busy"], li = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, ti = {
  key: 1,
  class: "mail-muted mail-preview-empty"
}, si = ["srcdoc", "title"], ii = {
  key: 1,
  class: "mail-preview-text"
}, ni = {
  key: 3,
  class: "mail-preview-foot mail-preview-problem",
  role: "status"
}, oi = {
  key: 4,
  class: "mail-preview-foot mail-preview-problem",
  role: "alert"
}, ri = {
  key: 5,
  class: "mail-preview-foot"
}, ui = /* @__PURE__ */ ne({
  __name: "PreviewPane",
  props: {
    draft: {},
    messages: {}
  },
  emits: ["problem"],
  setup(e, { emit: r }) {
    const n = e, d = r, { library: p, delivery: c } = pe(), $ = { message: be() }, u = b("email"), h = b("desktop"), k = [{ label: "Email", value: "email" }, { label: "Plain text", value: "text" }], o = [{ label: "Desktop", value: "desktop", icon: "tabler:device-desktop" }, { label: "Phone", value: "phone", icon: "tabler:device-mobile" }], _ = b(""), S = b(""), w = b("");
    async function R() {
      if (n.draft.kind === "message") return;
      const m = n.messages?.slice(0, ze);
      try {
        const I = m && !m.length ? void 0 : await p.search("message", void 0, m);
        S.value = I?.items[0]?.name ?? "", (!_.value || n.messages && !n.messages.includes(_.value)) && (_.value = S.value), w.value = "";
      } catch (I) {
        w.value = se(I, "The messages could not be loaded.");
      }
    }
    ee(() => n.messages?.join(","), () => {
      R();
    }, { immediate: !0 });
    const j = B(() => n.draft.kind !== "message" && _.value && _.value === S.value ? "The first message in the library. Choose another to see it around different content." : ""), x = B(() => n.draft.kind === "message" ? n.draft.name : _.value), V = ke(), v = b(!1), T = b(), U = b(""), q = _e();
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
    function f() {
      clearTimeout(X), X = setTimeout(() => {
        L();
      }, 450);
    }
    ee(() => JSON.stringify(n.draft), f), ee(x, () => {
      V.value = void 0, L();
    }, { immediate: !0 }), ee(T, (m) => d("problem", m)), sa(() => clearTimeout(X));
    const A = B(() => V.value?.html ? Sa(V.value.html, V.value.inline_assets) : ""), g = B(() => {
      const m = c.value?.from;
      return m ? m.name ? `${m.name} <${m.address}>` : m.address : "";
    });
    return (m, I) => (l(), i("section", Ws, [
      t("div", Ks, [
        s(a(Ve), {
          modelValue: u.value,
          "onUpdate:modelValue": I[0] || (I[0] = (le) => u.value = le),
          options: k,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview format"
        }, null, 8, ["modelValue"]),
        u.value === "email" ? (l(), O(a(Ve), {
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
      e.draft.kind !== "message" ? (l(), i("div", Ys, [
        t("label", {
          for: $.message
        }, "Preview with", 8, Gs),
        s(Ge, {
          class: "mail-preview-picker",
          modelValue: _.value,
          "onUpdate:modelValue": I[2] || (I[2] = (le) => _.value = le),
          kind: "message",
          label: "Preview with",
          "input-id": $.message,
          names: e.messages,
          placeholder: "Choose a message…"
        }, null, 8, ["modelValue", "input-id", "names"]),
        w.value ? (l(), i("small", Zs, y(w.value), 1)) : j.value ? (l(), i("small", Qs, y(j.value), 1)) : C("", !0)
      ])) : C("", !0),
      v.value && V.value ? (l(), i("p", Xs, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        I[3] || (I[3] = Z("Updating the preview…", -1))
      ])) : C("", !0),
      V.value ? (l(), i("dl", ei, [
        g.value ? (l(), i(K, { key: 0 }, [
          I[4] || (I[4] = t("dt", null, "From", -1)),
          t("dd", null, y(g.value), 1)
        ], 64)) : C("", !0),
        I[5] || (I[5] = t("dt", null, "Subject", -1)),
        t("dd", null, y(V.value.subject), 1)
      ])) : C("", !0),
      t("div", {
        class: ce(["mail-preview-body", ["mail-preview-" + h.value, { "mail-preview-stale": T.value || U.value }]]),
        "aria-busy": v.value
      }, [
        !V.value && v.value ? (l(), i("p", li, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          I[6] || (I[6] = Z("Rendering preview…", -1))
        ])) : x.value ? V.value ? (l(), i(K, { key: 2 }, [
          u.value === "email" ? (l(), i("iframe", {
            key: 0,
            class: "mail-preview-frame",
            sandbox: "",
            srcdoc: A.value,
            title: "Email preview: " + (V.value.subject ?? "")
          }, null, 8, si)) : (l(), i("pre", ii, y(V.value.text), 1))
        ], 64)) : C("", !0) : (l(), i("p", ti, "Choose a message to see this " + y(e.draft.kind === "base" ? "base template" : "part") + " around real content.", 1))
      ], 10, ai),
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
      T.value ? (l(), i("p", ni, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, y(V.value ? "The preview shows the last version that rendered." : "Nothing to show until it renders.") + " The problem is shown beside the source.", 1)
      ])) : U.value ? (l(), i("p", oi, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, y(U.value), 1)
      ])) : (l(), i("p", ri, [
        s(a(z), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        Z(" " + y(e.draft.kind === "message" ? "Filled with the sample values from Variables." : "Your unsaved version around a real message, filled with its sample values."), 1)
      ]))
    ]));
  }
}), di = { class: "kx-modal-head-icon" }, ci = { class: "kx-modal-head-text" }, vi = { class: "kx-modal-head-sub" }, mi = { class: "mail-change-list" }, fi = { class: "mail-muted" }, bi = { class: "mail-field" }, yi = ["for"], pi = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "alert"
}, hi = { class: "mail-failure-body" }, gi = { class: "mail-dependents" }, ki = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, $i = /* @__PURE__ */ ne({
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
    const n = e, d = r, { library: p, go: c } = pe(), $ = b(""), u = be();
    ee(() => n.visible, (_) => {
      _ && ($.value = n.suggestedNote ?? "");
    }), we(() => n.visible);
    const h = B(() => {
      const _ = n.saved, S = n.draft, w = [];
      return (_.title !== S.title || _.description !== S.description) && w.push("Name and description"), _.base !== S.base && w.push(`Base template: ${p.title("base", S.base ?? "") ?? S.base}`), _.subject !== S.subject && w.push("Subject"), _.html !== S.html && w.push("HTML"), _.text !== S.text && w.push("Plain text"), (JSON.stringify(_.schema.properties) !== JSON.stringify(S.schema.properties) || JSON.stringify(_.schema.required ?? []) !== JSON.stringify(S.schema.required ?? [])) && w.push(S.kind === "message" ? "Variables" : "Inputs"), JSON.stringify(_.samples) !== JSON.stringify(S.samples) && w.push("Sample values"), w;
    }), k = B(() => n.draft.kind === "message" ? "Email sent after you save uses this version." : `Every message that uses this ${ge[n.draft.kind].toLowerCase()} changes when you save.`), o = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (_, S) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !e.busy,
      "close-on-escape": !e.busy,
      class: "mail-dialog",
      pt: o,
      "aria-label": "Review changes",
      "onUpdate:visible": S[3] || (S[3] = (w) => {
        w || d("close");
      })
    }, {
      header: M(() => [
        t("span", di, [
          s(a(z), {
            icon: "tabler:checklist",
            "aria-hidden": "true"
          })
        ]),
        t("span", ci, [
          S[4] || (S[4] = t("span", { class: "kx-modal-head-title" }, "Review changes", -1)),
          t("span", vi, y(e.draft.title), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Keep editing",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: S[2] || (S[2] = (w) => d("close"))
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
          onSubmit: S[1] || (S[1] = xe((w) => d("save", $.value.trim()), ["prevent"]))
        }, [
          t("div", null, [
            S[5] || (S[5] = t("p", { class: "mail-field-label" }, "Changed", -1)),
            t("ul", mi, [
              (l(!0), i(K, null, me(h.value, (w) => (l(), i("li", { key: w }, y(w), 1))), 128))
            ])
          ]),
          t("p", fi, y(k.value) + " The previous version stays in History.", 1),
          t("div", bi, [
            t("label", {
              class: "mail-field-label",
              for: a(u)
            }, "Note for History", 8, yi),
            s(a(ve), {
              id: a(u),
              modelValue: $.value,
              "onUpdate:modelValue": S[0] || (S[0] = (w) => $.value = w),
              placeholder: "What changed and why…",
              disabled: e.busy
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          e.dependents ? (l(), i("div", pi, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("div", hi, [
              t("strong", null, y(e.dependents.names.length === 1 ? "1 message would break" : e.dependents.names.length + " messages would break") + ".", 1),
              t("span", null, y(e.dependents.reason), 1),
              t("span", gi, [
                (l(!0), i(K, null, me(e.dependents.names, (w) => (l(), O(a(D), {
                  key: w,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: a(p).title("message", w) ?? w,
                  onClick: (R) => {
                    d("close"), a(c)({ name: "resource", kind: "message", resource: w, section: "content" });
                  }
                }, null, 8, ["label", "onClick"]))), 128))
              ])
            ])
          ])) : e.error ? (l(), i("p", ki, y(e.error), 1)) : C("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), wi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, _i = { class: "kx-modal-head-icon" }, xi = { class: "kx-modal-head-text" }, Ci = { class: "kx-modal-head-title" }, Vi = { class: "mail-field" }, Si = ["for"], Ti = { class: "kx-modal-head-icon" }, Ri = { class: "kx-modal-head-text" }, ji = { class: "kx-modal-head-title" }, Ui = /* @__PURE__ */ ne({
  __name: "InsertMenu",
  props: {
    draft: {},
    face: {}
  },
  emits: ["insert"],
  setup(e, { expose: r, emit: n }) {
    const d = e, p = n, { library: c } = pe(), $ = b(), u = b(""), h = b({});
    async function k(L) {
      try {
        const f = await c.search(L);
        h.value = { ...h.value, [L]: f };
      } catch (f) {
        u.value = se(f, L === "part" ? "The parts could not be loaded." : "The images could not be loaded.");
      }
    }
    function o(L) {
      u.value = "", h.value = {}, k("part"), d.face === "html" && k("asset"), $.value?.toggle(L);
    }
    const _ = b(), S = b();
    we(() => !!_.value);
    function w(L) {
      S.value = void 0, _.value = L;
    }
    function R() {
      const L = _.value, f = S.value;
      _.value = void 0, !(!L || !f) && (L === "part" ? V(f) : q(f, c.title("asset", f) ?? f));
    }
    r({ toggle: o });
    const j = [
      { name: "site.title", label: "Workspace name" },
      { name: "site.url", label: "Workspace address" },
      { name: "sender.name", label: "Sender’s name" },
      { name: "message.subject", label: "Subject" }
    ], x = (L) => ({ label: L, disabled: !0, icon: "tabler:loader-2" });
    async function V(L) {
      u.value = "";
      try {
        p("insert", As(await ie.get({ kind: "part", name: L })));
      } catch (f) {
        u.value = se(f, "The part could not be read.");
      }
    }
    const v = b(), T = b(""), U = be();
    we(() => !!v.value);
    async function q(L, f) {
      u.value = "";
      try {
        await ie.get({ kind: "asset", name: L }), v.value = { name: L, title: f }, T.value = f;
      } catch (A) {
        u.value = se(A, "The image could not be read.");
      }
    }
    function X() {
      v.value && (p("insert", Es(v.value.name, T.value)), v.value = void 0);
    }
    const ae = B(() => {
      const L = Object.entries(d.draft.schema.properties).map(([m]) => ({
        label: m,
        icon: "tabler:variable",
        command: () => p("insert", d.draft.kind === "part" ? `{{ .${m} }}` : Ms(m))
      })), f = [{
        label: d.draft.kind === "part" ? "Inputs and values" : "Variables and values",
        items: [...L, ...j.map((m) => ({
          label: m.label,
          icon: "tabler:world",
          command: () => p("insert", `{{ ${m.name} }}`)
        }))]
      }], A = h.value.part, g = (A?.items ?? []).filter((m) => !(d.draft.kind === "part" && m.name === d.draft.name));
      if (f.push({ label: "Parts", items: A ? g.length ? [
        ...g.map((m) => ({ label: m.title, icon: ye.part, command: () => {
          V(m.name);
        } })),
        ...A.next_cursor ? [{ label: "Find another part…", icon: "tabler:search", command: () => w("part") }] : []
      ] : [{ label: "There are no parts to include yet.", disabled: !0 }] : [x("Loading parts…")] }), d.face === "html") {
        const m = h.value.asset, I = m?.items ?? [];
        f.push({ label: "Images", items: m ? I.length ? [
          ...I.map((le) => ({ label: le.title, icon: ye.asset, command: () => {
            q(le.name, le.title);
          } })),
          ...m.next_cursor ? [{ label: "Find another image…", icon: "tabler:search", command: () => w("asset") }] : []
        ] : [{ label: "There are no images yet. Upload one in Images.", disabled: !0 }] : [x("Loading images…")] });
      }
      return d.draft.kind === "base" && f.push({ label: "Layout", items: [{
        label: "Message body",
        icon: "tabler:layout-rows",
        command: () => p("insert", zs)
      }] }), f;
    }), H = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (L, f) => (l(), i(K, null, [
      s(a(Hl), {
        ref_key: "menu",
        ref: $,
        model: ae.value,
        popup: "",
        "aria-label": "Insert into " + (e.face === "html" ? "HTML" : "plain text"),
        pt: { root: { style: "max-height: min(420px, 70vh); overflow-y: auto; min-width: 260px" } }
      }, {
        itemicon: M(({ item: A, class: g }) => [
          A.icon ? (l(), O(a(z), {
            key: 0,
            icon: A.icon,
            class: ce(g),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"])) : C("", !0)
        ]),
        _: 1
      }, 8, ["model", "aria-label"]),
      u.value ? (l(), i("p", wi, y(u.value), 1)) : C("", !0),
      s(a(Se), {
        visible: !!v.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: H,
        "aria-label": "Insert image",
        "onUpdate:visible": f[2] || (f[2] = (A) => {
          A || (v.value = void 0);
        })
      }, {
        header: M(() => [
          t("span", _i, [
            s(a(z), {
              icon: "tabler:photo-plus",
              "aria-hidden": "true"
            })
          ]),
          t("span", xi, [
            t("span", Ci, "Insert " + y(v.value?.title), 1),
            f[6] || (f[6] = t("span", { class: "kx-modal-head-sub" }, "Added at the cursor in HTML.", -1))
          ])
        ]),
        footer: M(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: f[1] || (f[1] = (A) => v.value = void 0)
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
            t("div", Vi, [
              t("label", {
                class: "mail-field-label",
                for: a(U)
              }, "Alternative text", 8, Si),
              s(a(ve), {
                id: a(U),
                modelValue: T.value,
                "onUpdate:modelValue": f[0] || (f[0] = (A) => T.value = A),
                autofocus: ""
              }, null, 8, ["id", "modelValue"]),
              f[7] || (f[7] = t("small", { class: "mail-field-hint" }, "Shown when the image does not load, and read aloud by screen readers.", -1))
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible"]),
      s(a(Se), {
        visible: !!_.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: H,
        "aria-label": _.value === "part" ? "Find a part" : "Find an image",
        "onUpdate:visible": f[5] || (f[5] = (A) => {
          A || (_.value = void 0);
        })
      }, {
        header: M(() => [
          t("span", Ti, [
            s(a(z), {
              icon: _.value === "part" ? a(ye).part : a(ye).asset,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          t("span", Ri, [
            t("span", ji, y(_.value === "part" ? "Insert a part" : "Insert an image"), 1),
            f[8] || (f[8] = t("span", { class: "kx-modal-head-sub" }, "Search the library, then insert at the cursor.", -1))
          ])
        ]),
        footer: M(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: f[4] || (f[4] = (A) => _.value = void 0)
          }),
          s(a(D), {
            label: "Insert",
            disabled: !S.value,
            onClick: R
          }, null, 8, ["disabled"])
        ]),
        default: M(() => [
          _.value ? (l(), O(Ge, {
            key: 0,
            modelValue: S.value,
            "onUpdate:modelValue": f[3] || (f[3] = (A) => S.value = A),
            kind: _.value,
            label: _.value === "part" ? "Part" : "Image",
            fluid: "",
            exclude: _.value === "part" && e.draft.kind === "part" ? e.draft.name : void 0,
            placeholder: "Choose…"
          }, null, 8, ["modelValue", "kind", "label", "exclude"])) : C("", !0)
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])
    ], 64));
  }
}), Li = ["disabled", "inert"], Ii = { class: "mail-form" }, Ai = { class: "mail-field" }, Ei = ["for"], Ni = { class: "mail-field" }, Mi = ["for"], zi = { class: "mail-field-hint" }, Pi = { class: "mail-mono" }, Oi = { class: "mail-field" }, Di = ["for"], qi = { class: "mail-base-row" }, Bi = ["id"], Hi = { class: "mail-code-frame mail-code-subject" }, Fi = { class: "mail-face-bar" }, Ji = { class: "mail-code-frame mail-code-body" }, Wi = /* @__PURE__ */ ne({
  __name: "SourceEditor",
  props: {
    draft: {},
    problem: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const r = fa(() => import("./CodeEditor-CCN_mhSU.js")), n = e, { go: d } = pe(), p = { base: be(), title: be(), description: be(), face: be() }, c = b("html"), $ = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], u = b(), h = b();
    function k(S) {
      u.value?.insert(S);
    }
    const o = B(() => {
      const S = n.problem;
      if (S)
        return S.face === "html" || S.face === "text" || S.face === "subject" ? S.face : c.value;
    }), _ = B(() => (n.draft.kind === "message" ? "Body" : "Source") + (c.value === "html" ? ", HTML" : ", plain text"));
    return (S, w) => (l(), i("fieldset", {
      class: "mail-source-column",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      s(Za, { label: "Name and description" }, {
        default: M(() => [
          t("div", Ii, [
            t("div", Ai, [
              t("label", {
                class: "mail-field-label",
                for: p.title
              }, "Name", 8, Ei),
              s(a(ve), {
                id: p.title,
                modelValue: e.draft.title,
                "onUpdate:modelValue": w[0] || (w[0] = (R) => e.draft.title = R)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", Ni, [
              t("label", {
                class: "mail-field-label",
                for: p.description
              }, "Description", 8, Mi),
              s(a(ve), {
                id: p.description,
                modelValue: e.draft.description,
                "onUpdate:modelValue": w[1] || (w[1] = (R) => e.draft.description = R)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("p", zi, [
              w[9] || (w[9] = Z("Reference ", -1)),
              t("span", Pi, y(e.draft.name), 1),
              Z(", used to " + y(e.draft.kind === "message" ? "send" : "include") + " it. It cannot change.", 1)
            ])
          ])
        ]),
        _: 1
      }),
      e.draft.kind === "message" ? (l(), i(K, { key: 0 }, [
        t("div", Oi, [
          t("label", {
            class: "mail-field-label",
            for: p.base
          }, "Base template", 8, Di),
          t("div", qi, [
            s(Ge, {
              modelValue: e.draft.base,
              "onUpdate:modelValue": w[2] || (w[2] = (R) => e.draft.base = R),
              kind: "base",
              label: "Base template",
              "input-id": p.base,
              class: "mail-base-select"
            }, null, 8, ["modelValue", "input-id"]),
            e.draft.base ? (l(), O(a(D), {
              key: 0,
              text: "",
              label: "Open",
              severity: "secondary",
              onClick: w[3] || (w[3] = (R) => a(d)({ name: "resource", kind: "base", resource: e.draft.base, section: "content" }))
            })) : C("", !0)
          ])
        ]),
        t("div", {
          class: ce(["mail-field", { "mail-field-invalid": o.value === "subject" }])
        }, [
          t("span", {
            id: p.face + "-subject",
            class: "mail-field-label"
          }, "Subject", 8, Bi),
          t("div", Hi, [
            s(a(r), {
              modelValue: e.draft.subject,
              "onUpdate:modelValue": w[4] || (w[4] = (R) => e.draft.subject = R),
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
        t("div", Fi, [
          s(a(Ve), {
            modelValue: c.value,
            "onUpdate:modelValue": w[5] || (w[5] = (R) => c.value = R),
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
            onClick: w[6] || (w[6] = (R) => h.value?.toggle(R))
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
        t("div", Ji, [
          c.value === "html" ? (l(), O(a(r), {
            ref_key: "editor",
            ref: u,
            key: "html",
            modelValue: e.draft.html,
            "onUpdate:modelValue": w[7] || (w[7] = (R) => e.draft.html = R),
            label: _.value
          }, null, 8, ["modelValue", "label"])) : (l(), O(a(r), {
            ref_key: "editor",
            ref: u,
            key: "text",
            modelValue: e.draft.text,
            "onUpdate:modelValue": w[8] || (w[8] = (R) => e.draft.text = R),
            label: _.value
          }, null, 8, ["modelValue", "label"]))
        ]),
        e.problem && o.value !== "subject" ? (l(), O(ka, {
          key: 0,
          problem: e.problem,
          draft: e.draft
        }, null, 8, ["problem", "draft"])) : C("", !0)
      ], 2),
      s(Ui, {
        ref_key: "inserter",
        ref: h,
        draft: e.draft,
        face: c.value,
        onInsert: k
      }, null, 8, ["draft", "face"])
    ], 8, Li));
  }
}), Ki = { class: "mail-value-field" }, Yi = {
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
    const n = e, d = Ka(e, "modelValue"), p = r, c = (V) => V === null || ["string", "number", "boolean"].includes(typeof V), $ = (V) => V === void 0 || Array.isArray(V) && V.every(c), u = (V) => V === void 0 || !!V && typeof V == "object" && !Array.isArray(V) && Object.values(V).every((v) => typeof v == "string"), h = b(!1);
    ee(() => n.type, () => {
      h.value = !1;
    });
    const k = B(() => h.value ? "written" : n.type === "array" ? $(d.value) ? "list" : "written" : n.type === "object" ? u(d.value) ? "record" : "written" : n.type), o = B({
      get: () => Array.isArray(d.value) ? d.value.map((V) => V === null ? "" : String(V)).join(`
`) : "",
      set: (V) => {
        const v = V.split(`
`).map((U) => U.trim()).filter(Boolean), T = n.itemType === "number" || n.itemType === "integer";
        d.value = v.length ? v.map((U) => T && U !== "" && !Number.isNaN(Number(U)) ? Number(U) : U) : void 0;
      }
    }), _ = b([]);
    ee(d, (V) => {
      if (k.value !== "record") return;
      const v = V ?? {};
      JSON.stringify(Object.fromEntries(_.value.filter((T) => T.key).map((T) => [T.key, T.value]))) !== JSON.stringify(v) && (_.value = Object.entries(v).map(([T, U]) => ({ key: T, value: U })));
    }, { immediate: !0 });
    function S() {
      const V = _.value.filter((v) => v.key.trim());
      d.value = V.length ? Object.fromEntries(V.map((v) => [v.key.trim(), v.value])) : void 0;
    }
    const w = b(""), R = b("");
    ee([d, k], () => {
      k.value === "written" && !R.value && (w.value = d.value === void 0 ? "" : JSON.stringify(d.value, null, 2));
    }, { immediate: !0 });
    function j(V) {
      if (w.value = V, !V.trim()) {
        R.value = "", d.value = void 0;
        return;
      }
      try {
        const v = JSON.parse(V), T = n.type === "array" ? Array.isArray(v) : !!v && typeof v == "object" && !Array.isArray(v);
        R.value = T ? "" : n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.', T && (d.value = v);
      } catch {
        R.value = n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.';
      }
    }
    ee(R, (V) => p("invalid", V), { immediate: !0 });
    const x = [{ label: "Yes", value: !0 }, { label: "No", value: !1 }];
    return (V, v) => (l(), i("div", Ki, [
      k.value === "string" ? (l(), O(a(ve), {
        key: 0,
        "model-value": typeof d.value == "string" ? d.value : "",
        "aria-label": e.label,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": v[0] || (v[0] = (T) => d.value = T || void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : k.value === "number" || k.value === "integer" ? (l(), O(a(Jl), {
        key: 1,
        "model-value": typeof d.value == "number" ? d.value : null,
        "aria-label": e.label,
        "max-fraction-digits": k.value === "integer" ? 0 : 6,
        "use-grouping": !1,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": v[1] || (v[1] = (T) => d.value = T ?? void 0)
      }, null, 8, ["model-value", "aria-label", "max-fraction-digits", "disabled"])) : k.value === "boolean" ? (l(), O(a(Ve), {
        key: 2,
        "model-value": typeof d.value == "boolean" ? d.value : null,
        options: x,
        "option-label": "label",
        "option-value": "value",
        "aria-label": e.label,
        disabled: e.disabled,
        "onUpdate:modelValue": v[2] || (v[2] = (T) => d.value = typeof T == "boolean" ? T : void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : k.value === "list" ? (l(), O(a(ya), {
        key: 3,
        modelValue: o.value,
        "onUpdate:modelValue": v[3] || (v[3] = (T) => o.value = T),
        "aria-label": e.label,
        rows: "3",
        "auto-resize": "",
        disabled: e.disabled,
        fluid: "",
        placeholder: "One item per line"
      }, null, 8, ["modelValue", "aria-label", "disabled"])) : k.value === "record" ? (l(), i(K, { key: 4 }, [
        (l(!0), i(K, null, me(_.value, (T, U) => (l(), i("div", {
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
              _.value.splice(U, 1), S();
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
          onClick: v[4] || (v[4] = (T) => _.value.push({ key: "", value: "" }))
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
          "model-value": w.value,
          "aria-label": e.label,
          rows: "3",
          "auto-resize": "",
          class: "mail-mono-input",
          invalid: !!R.value,
          disabled: e.disabled,
          fluid: "",
          "onUpdate:modelValue": j
        }, null, 8, ["model-value", "aria-label", "invalid", "disabled"]),
        R.value ? (l(), i("small", Yi, y(R.value), 1)) : C("", !0)
      ], 64)),
      (e.type === "array" || e.type === "object") && k.value !== "written" ? (l(), O(a(D), {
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
}), Gi = ["disabled", "inert"], Zi = { class: "mail-sr-only" }, Qi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Xi = {
  key: 1,
  class: "mail-muted"
}, en = ["aria-label"], an = { class: "mail-variable-grid" }, ln = { class: "mail-field" }, tn = { class: "mail-field" }, sn = { class: "mail-field" }, nn = ["id"], on = { class: "mail-variable-check" }, rn = { class: "mail-field" }, un = { class: "mail-variable-values" }, dn = {
  key: 0,
  class: "mail-field"
}, cn = { class: "mail-field" }, vn = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, mn = /* @__PURE__ */ ne({
  __name: "VariablesEditor",
  props: {
    draft: {},
    label: {},
    problem: {},
    disabled: { type: Boolean }
  },
  emits: ["invalid"],
  setup(e, { emit: r }) {
    const n = e, d = r, p = [
      { value: "string", label: "Text" },
      { value: "number", label: "Number" },
      { value: "integer", label: "Whole number" },
      { value: "boolean", label: "Yes or no" },
      { value: "array", label: "List" },
      { value: "object", label: "Record" }
    ];
    let c = 0;
    function $(R) {
      const j = new Set(R.schema.required ?? []);
      return Object.entries(R.schema.properties).map(([x, V]) => {
        const v = V.items;
        return {
          id: c++,
          name: x,
          schema: V,
          title: typeof V.title == "string" ? V.title : "",
          type: p.some((T) => T.value === V.type) ? V.type : "string",
          itemType: typeof v?.type == "string" ? v.type : void 0,
          required: j.has(x),
          description: typeof V.description == "string" ? V.description : "",
          sample: R.samples[x],
          fallback: V.default,
          valueErrors: { sample: "", fallback: "" }
        };
      });
    }
    const u = b([]);
    u.value = $(n.draft), ee(() => n.draft, (R) => {
      u.value = $(R);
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
    function k(R, j) {
      R.type = j, h(R, R.sample) || (R.sample = void 0), h(R, R.fallback) || (R.fallback = void 0);
    }
    const o = B(() => u.value.map((R) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(R.name) ? u.value.some((j) => j !== R && j.name === R.name) ? "Another one has this name." : R.valueErrors.sample || R.valueErrors.fallback || "" : "Use letters, digits and underscores, starting with a letter."));
    ee(o, (R) => d("invalid", R.some(Boolean)), { immediate: !0 }), ee(u, (R) => {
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
    function _() {
      let R = u.value.length + 1;
      for (; u.value.some((j) => j.name === `value_${R}`); ) R++;
      u.value.push({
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
    const S = B(() => n.draft.kind === "part"), w = B(() => n.problem && (n.problem.face === "variables" || n.problem.face === "samples") ? `${Kt[n.problem.face]}: ${n.problem.engine ?? n.problem.message}` : "");
    return (R, j) => (l(), i("fieldset", {
      class: "mail-variables",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      t("legend", Zi, y(e.label), 1),
      w.value ? (l(), i("p", Qi, y(w.value), 1)) : C("", !0),
      u.value.length ? (l(), i("ul", {
        key: 2,
        class: "mail-variable-list",
        "aria-label": e.label
      }, [
        (l(!0), i(K, null, me(u.value, (x, V) => (l(), i("li", {
          key: x.id,
          class: ce(["mail-variable-card", { "mail-variable-invalid": o.value[V] }])
        }, [
          t("div", an, [
            t("label", ln, [
              j[0] || (j[0] = t("span", { class: "mail-field-label" }, "Name in templates", -1)),
              s(a(ve), {
                modelValue: x.name,
                "onUpdate:modelValue": (v) => x.name = v,
                class: "mail-mono-input",
                invalid: !!o.value[V] && !x.valueErrors.sample && !x.valueErrors.fallback
              }, null, 8, ["modelValue", "onUpdate:modelValue", "invalid"])
            ]),
            t("label", tn, [
              j[1] || (j[1] = t("span", { class: "mail-field-label" }, "Label", -1)),
              s(a(ve), {
                modelValue: x.title,
                "onUpdate:modelValue": (v) => x.title = v,
                placeholder: x.name
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            t("div", sn, [
              t("span", {
                id: "type-" + x.id,
                class: "mail-field-label"
              }, "Type", 8, nn),
              s(a(Fe), {
                "model-value": x.type,
                options: p,
                "option-label": "label",
                "option-value": "value",
                "append-to": "self",
                "aria-labelledby": "type-" + x.id,
                "onUpdate:modelValue": (v) => k(x, v)
              }, null, 8, ["model-value", "aria-labelledby", "onUpdate:modelValue"])
            ]),
            t("label", on, [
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
              onClick: (v) => u.value.splice(V, 1)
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
          t("label", rn, [
            j[3] || (j[3] = t("span", { class: "mail-field-label" }, "Description", -1)),
            s(a(ve), {
              modelValue: x.description,
              "onUpdate:modelValue": (v) => x.description = v,
              placeholder: "What senders put here"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          t("div", un, [
            S.value ? (l(), i("div", dn, [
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
            t("div", cn, [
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
          o.value[V] ? (l(), i("small", vn, y(x.name) + ": " + y(o.value[V]), 1)) : C("", !0)
        ], 2))), 128))
      ], 8, en)) : (l(), i("p", Xi, y(e.draft.title) + " takes no " + y(e.label.toLowerCase()) + " yet.", 1)),
      t("div", null, [
        s(a(D), {
          label: S.value ? "Add input" : "Add variable",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: _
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
    ], 8, Gi));
  }
}), fn = { class: "kx-modal-head-icon" }, bn = {
  key: 0,
  class: "kx-modal-head-text"
}, yn = { class: "kx-modal-head-title" }, pn = {
  key: 0,
  class: "kx-modal-head-sub"
}, hn = {
  key: 1,
  class: "kx-modal-head-sub"
}, gn = {
  key: 0,
  class: "mail-form"
}, kn = { class: "mail-face-bar" }, $n = {
  key: 0,
  class: "mail-version-subject"
}, wn = { class: "mail-mono-block" }, _n = {
  key: 1,
  class: "mail-code-frame mail-code-version"
}, xn = /* @__PURE__ */ ne({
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
    const n = fa(() => import("./CodeEditor-CCN_mhSU.js")), d = fa(() => import("./DiffView-CWHbdsJf.js")), p = e, c = r;
    we(() => !!p.revision);
    const $ = b("version"), u = b("html");
    ee(() => p.revision, (j) => {
      j && ($.value = p.compare ? "compare" : "version", u.value = "html");
    });
    const h = [{ label: "This version", value: "version" }, { label: "Compare with current", value: "compare" }], k = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], o = B(() => !p.included && p.revision?.version === p.current.revision), _ = B(() => {
      const j = p.revision;
      return j ? p.included || j.state === "original" && j.action === "reset" ? `${p.current.title}: the version included with ${p.current.origin_label}` : `${p.current.title}, version ${j.version}` : "";
    }), S = B(() => p.revision ? u.value === "html" ? p.revision.content.html : p.revision.content.text : ""), w = B(() => u.value === "html" ? p.current.html : p.current.text), R = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (j, x) => (l(), O(a(Se), {
      visible: !!e.revision,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-wide",
      pt: R,
      "aria-label": _.value,
      closable: !1,
      "close-on-escape": !e.busy,
      "onUpdate:visible": x[5] || (x[5] = (V) => {
        V || c("close");
      })
    }, {
      header: M(() => [
        t("span", fn, [
          s(a(z), {
            icon: "tabler:history",
            "aria-hidden": "true"
          })
        ]),
        e.revision ? (l(), i("span", bn, [
          t("span", yn, y(_.value), 1),
          e.included ? (l(), i("span", pn, "Compare it with your customized version, or reset to it.")) : (l(), i("span", hn, y(a(wa)[e.revision.action]) + " by " + y(a(Te)(e.revision.author_label, e.revision.author)) + " · " + y(a(Ye)(e.revision.created_at)), 1))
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
        e.revision ? (l(), i("div", gn, [
          t("div", kn, [
            o.value ? C("", !0) : (l(), O(a(Ve), {
              key: 0,
              modelValue: $.value,
              "onUpdate:modelValue": x[0] || (x[0] = (V) => $.value = V),
              options: h,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Show"
            }, null, 8, ["modelValue"])),
            s(a(Ve), {
              modelValue: u.value,
              "onUpdate:modelValue": x[1] || (x[1] = (V) => u.value = V),
              options: k,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Format"
            }, null, 8, ["modelValue"])
          ]),
          e.revision.content.subject !== void 0 && $.value === "version" ? (l(), i("p", $n, [
            x[6] || (x[6] = t("span", { class: "mail-muted" }, "Subject", -1)),
            x[7] || (x[7] = Z()),
            t("span", wn, y(e.revision.content.subject), 1)
          ])) : C("", !0),
          $.value === "version" ? (l(), i("div", _n, [
            (l(), O(a(n), {
              key: u.value,
              "model-value": S.value,
              label: _.value + (u.value === "html" ? ", HTML" : ", plain text"),
              "read-only": ""
            }, null, 8, ["model-value", "label"]))
          ])) : (l(), O(a(d), {
            key: "diff-" + u.value,
            before: S.value,
            after: w.value,
            "before-label": e.included || e.revision.state === "original" && e.revision.action === "reset" ? "Included version" : "Version " + e.revision.version,
            "after-label": "Current version"
          }, null, 8, ["before", "after", "before-label"]))
        ])) : C("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label", "close-on-escape"]));
  }
}), Cn = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, Vn = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Sn = {
  key: 2,
  class: "mail-muted",
  role: "status"
}, Tn = {
  key: 3,
  class: "mail-history"
}, Rn = { class: "mail-history-head" }, jn = { class: "mail-history-main" }, Un = { class: "mail-history-title" }, Ln = { class: "mail-sub" }, In = {
  key: 0,
  class: "mail-history-note"
}, An = {
  key: 0,
  class: "mail-history-actions"
}, En = {
  key: 4,
  class: "mail-more"
}, Nn = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Mn = /* @__PURE__ */ ne({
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
      e.error ? (l(), i("div", Cn, [
        t("span", null, y(e.error), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: n[0] || (n[0] = (d) => r.$emit("retry"))
        })
      ])) : e.loading && !e.revisions.length ? (l(), i("p", Vn, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        n[2] || (n[2] = Z("Loading history…", -1))
      ])) : e.revisions.length ? (l(), i("ol", Tn, [
        (l(!0), i(K, null, me(e.revisions, (d) => (l(), i("li", {
          key: d.seq,
          class: "mail-history-row"
        }, [
          t("div", Rn, [
            t("div", jn, [
              t("span", Un, [
                Z(" Version " + y(d.version) + " · " + y(a(wa)[d.action]) + y(d.restored_from ? " from version " + d.restored_from : "") + " ", 1),
                d.version === e.resource.revision ? (l(), O(a(Ue), {
                  key: 0,
                  severity: "success",
                  value: "Current",
                  class: "kx-tag-sm"
                })) : C("", !0)
              ]),
              t("span", Ln, y(a(Te)(d.author_label, d.author)) + " · " + y(a(Ye)(d.created_at)), 1),
              d.note ? (l(), i("span", In, y(d.note), 1)) : C("", !0)
            ]),
            a(Qa)(d) ? (l(), i("div", An, [
              s(a(D), {
                label: "Show this version",
                disabled: e.busy !== void 0,
                severity: "secondary",
                text: "",
                size: "small",
                onClick: (p) => r.$emit("show", d)
              }, {
                icon: M(() => [
                  s(a(z), {
                    icon: "tabler:eye",
                    "aria-hidden": "true"
                  })
                ]),
                _: 1
              }, 8, ["disabled", "onClick"]),
              d.version !== e.resource.revision ? (l(), O(a(D), {
                key: 0,
                label: "Restore",
                severity: "secondary",
                outlined: "",
                size: "small",
                loading: e.busy === d.seq,
                disabled: e.busy !== void 0,
                onClick: (p) => r.$emit("restore", d)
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
      ])) : (l(), i("p", Sn, y(e.resource.title) + " has not been changed yet. Each saved change is kept here, newest first. ", 1)),
      e.more && e.revisions.length ? (l(), i("div", En, [
        e.moreError ? (l(), i("span", Nn, y(e.moreError), 1)) : C("", !0),
        s(a(D), {
          label: e.moreError ? "Retry" : "Show older versions",
          severity: "secondary",
          outlined: "",
          loading: e.loading,
          onClick: n[1] || (n[1] = (d) => r.$emit("more"))
        }, null, 8, ["label", "loading"])
      ])) : C("", !0)
    ], 64));
  }
});
function zn(e, r, n, d) {
  const p = d?.used_by?.messages?.length ?? 0, c = d?.used_by?.recent_senders?.find((h) => h.origin);
  return {
    content: {
      message: { title: "Message", description: "What recipients read." + (c?.origin ? ` Sent recently by “${ra(c.origin)}”.` : "") },
      base: { title: "Layout", description: p ? `The frame around the ${he(p, "message")} that ${p === 1 ? "uses" : "use"} ${n}.` : `The frame around messages that use ${n}.` },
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
function Pn(e) {
  return e?.state !== "customized" ? "" : `Customized by ${Te(e.author_label, e.author)} ${Ml(e.updated_at)} from the version included with ${e.origin_label}.`;
}
function On(e) {
  if (!e?.original) return;
  const { kind: r, name: n, title: d, description: p } = e;
  return {
    kind: r,
    name: n,
    seq: 0,
    version: 0,
    action: "reset",
    state: "original",
    author: "",
    created_at: 0,
    content: { kind: r, name: n, title: d, description: p, ...e.original }
  };
}
function Dn(e) {
  const r = ke([]), n = b(!1), d = b(""), p = b(""), c = b(), $ = _e();
  async function u() {
    const k = $();
    n.value = !0;
    try {
      const o = await ie.history(e.value);
      if (!k()) return;
      r.value = o.items, c.value = o.next_cursor, d.value = p.value = "";
    } catch (o) {
      if (!k()) return;
      d.value = ua(o) ? "" : se(o, "History could not be loaded.");
    } finally {
      k() && (n.value = !1);
    }
  }
  async function h() {
    const k = c.value;
    if (!k || n.value) return;
    const o = $();
    n.value = !0;
    try {
      const _ = await ie.history(e.value, k);
      if (!o()) return;
      const S = new Set(r.value.map((w) => w.seq));
      r.value = [...r.value, ..._.items.filter((w) => !S.has(w.seq))], c.value = _.next_cursor, p.value = "";
    } catch (_) {
      o() && (p.value = se(_, "Older versions could not be loaded."));
    } finally {
      o() && (n.value = !1);
    }
  }
  return { revisions: r, historyLoading: n, historyError: d, historyMoreError: p, historyCursor: c, loadHistory: u, loadOlderHistory: h };
}
const qn = { class: "kx-modal-head-icon mail-head-warn" }, Bn = { class: "kx-modal-head-text" }, Hn = { class: "kx-modal-head-title" }, Fn = { class: "mail-dialog-text" }, Jn = {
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
    const d = r, p = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    function c($) {
      d("close"), $();
    }
    return ($, u) => (l(), O(a(Se), {
      visible: !!e.refusal,
      modal: "",
      draggable: !1,
      closable: !1,
      "close-on-escape": "",
      class: "mail-dialog",
      pt: p,
      role: "alertdialog",
      "aria-label": e.refusal?.header,
      "onUpdate:visible": u[1] || (u[1] = (h) => {
        h || d("close");
      })
    }, {
      header: M(() => [
        t("span", qn, [
          s(a(z), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          })
        ]),
        t("span", Bn, [
          t("span", Hn, y(e.refusal?.header), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Close",
          autofocus: "",
          onClick: u[0] || (u[0] = (h) => d("close"))
        })
      ]),
      default: M(() => [
        t("p", Fn, y(e.refusal?.message), 1),
        e.refusal?.links.length ? (l(), i("ul", Jn, [
          (l(!0), i(K, null, me(e.refusal.links, (h) => (l(), i("li", {
            key: h.label
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (k) => c(h.open)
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
}), Wn = { class: "mail-stack" }, Kn = {
  key: 0,
  class: "mail-group",
  "aria-labelledby": "used-by-messages"
}, Yn = {
  key: 0,
  class: "mail-muted"
}, Gn = {
  key: 1,
  class: "mail-list"
}, Zn = { key: 1 }, Qn = {
  key: 1,
  class: "mail-group",
  "aria-labelledby": "used-by-recent"
}, Xn = { class: "mail-group-head" }, eo = {
  key: 0,
  class: "mail-muted"
}, ao = {
  key: 1,
  class: "mail-list"
}, lo = { class: "mail-list-main" }, to = {
  key: 0,
  class: "mail-sub"
}, so = { class: "mail-muted" }, io = /* @__PURE__ */ ne({
  __name: "UsedBy",
  props: {
    resource: {}
  },
  setup(e) {
    const r = e, { library: n, go: d, capabilities: p } = pe(), c = B(() => (r.resource.used_by?.messages ?? []).map((u) => ({
      name: u,
      title: n.title("message", u)
    }))), $ = B(() => r.resource.used_by?.recent_senders ?? []);
    return (u, h) => (l(), i("div", Wn, [
      e.resource.kind === "base" || e.resource.kind === "asset" ? (l(), i("section", Kn, [
        h[1] || (h[1] = t("h2", {
          id: "used-by-messages",
          class: "mail-label"
        }, "Messages", -1)),
        c.value.length ? (l(), i("ul", Gn, [
          (l(!0), i(K, null, me(c.value, (k) => (l(), i("li", {
            key: k.name
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (o) => a(d)({ name: "resource", kind: "message", resource: k.name, section: "content" })
            }, {
              default: M(() => [
                s(a(z), {
                  icon: a(ye).message,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                k.title === void 0 ? (l(), O(a(Pe), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i("span", Zn, y(k.title), 1))
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : (l(), i("p", Yn, "No messages " + y(e.resource.kind === "asset" ? "show" : "use") + " " + y(e.resource.title) + ".", 1))
      ])) : e.resource.kind === "message" ? (l(), i("section", Qn, [
        t("div", Xn, [
          h[2] || (h[2] = t("h2", {
            id: "used-by-recent",
            class: "mail-label"
          }, "Sent in the last 30 days", -1)),
          a(p)?.administer_delivery ? (l(), O(a(D), {
            key: 0,
            link: "",
            size: "small",
            class: "mail-inline-link",
            label: "Open in Activity",
            onClick: h[0] || (h[0] = (k) => a(d)({ name: "activity", template: e.resource.name }))
          })) : C("", !0)
        ]),
        $.value.length ? (l(), i("ul", ao, [
          (l(!0), i(K, null, me($.value, (k) => (l(), i("li", {
            key: k.sender + (k.origin?.id ?? ""),
            class: "mail-list-row"
          }, [
            s(a(z), {
              icon: k.origin ? "tabler:bolt" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            t("span", lo, [
              t("span", null, y(a(Te)(k.sender_label, k.sender)), 1),
              k.origin ? (l(), i("span", to, y(a(ra)(k.origin)), 1)) : C("", !0)
            ]),
            t("span", so, y(a(he)(k.count, "message")), 1)
          ]))), 128))
        ])) : (l(), i("p", eo, "Nobody has sent " + y(e.resource.title) + " recently.", 1))
      ])) : C("", !0)
    ]));
  }
}), no = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, oo = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, ro = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, uo = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, co = {
  key: 1,
  class: "mail-muted mail-blocked",
  role: "status"
}, vo = {
  key: 2,
  class: "mail-muted mail-blocked",
  role: "status"
}, mo = {
  key: 3,
  class: "kx-notice warn mail-block",
  role: "alert"
}, fo = {
  key: 4,
  class: "kx-err mail-error",
  role: "alert"
}, bo = {
  key: 5,
  class: "kx-notice info mail-block",
  role: "status"
}, yo = {
  key: 6,
  class: "kx-notice mail-customized"
}, po = { class: "mail-customized-text" }, ho = { class: "mail-editor-layout" }, go = /* @__PURE__ */ ne({
  __name: "ResourcePage",
  props: {
    kind: {},
    name: {},
    section: {}
  },
  setup(e) {
    const r = e, { library: n, capabilities: d, delivery: p, go: c, create: $, setDirty: u, setTitle: h } = pe(), k = B(() => ({ kind: r.kind, name: r.name })), o = ke(), _ = b(), S = b(!0), w = b(!1), R = b(!1), j = b(""), x = b(), V = _e(), v = B(() => !!_.value && !!o.value && !Us(_.value, o.value));
    ee(v, (W) => u(W), { immediate: !0 }), sa(() => u(!1));
    async function T(W = {}) {
      const J = V();
      try {
        const Q = await ie.get(k.value);
        if (!J()) return;
        const ue = W.keepDraft && v.value;
        if (ue && o.value && Q.revision !== o.value.revision) {
          x.value = { revision: Q.revision, by: Te(Q.author_label, Q.author) || "Someone" };
          return;
        }
        o.value = Q, ue || (_.value = Ce(Q), U.value = void 0), h(Q.title), x.value = void 0, w.value = R.value = !1, j.value = "";
      } catch (Q) {
        if (!J()) return;
        w.value = ua(Q), R.value = Ke(Q), j.value = w.value || R.value ? "" : se(Q, "This resource could not be loaded."), w.value && (o.value = void 0, _.value = void 0);
      } finally {
        J() && (S.value = !1);
      }
    }
    const U = b(), { revisions: q, historyLoading: X, historyError: ae, historyMoreError: H, historyCursor: L, loadHistory: f, loadOlderHistory: A } = Dn(k);
    async function g() {
      await Promise.all([T({ keepDraft: !0 }), f()]);
    }
    We(g), Le("mail.library", () => {
      g();
    });
    const m = b(), I = b(""), le = b(!1), oe = b(""), te = b(), N = B(() => o.value?.title ?? r.name), E = B(() => zn(r.kind, r.section, N.value, o.value)), Y = B(() => Pn(o.value)), P = B(() => On(o.value)), F = b(), G = b(), re = b(!1), Re = B(() => G.value ?? F.value);
    ee(() => JSON.stringify(_.value), () => {
      G.value = void 0;
    });
    const fl = B(() => !!Re.value || re.value || !!x.value), Ra = B(() => x.value ? "Discard your changes to load the newer version first." : re.value ? "Fix the variables first." : Re.value ? "Fix the error first." : ""), ja = b(!1);
    function ca(W, J) {
      ja.value = ["invalid_config", "from_name_invalid"].includes($e(W) ?? ""), le.value = ["mail_revision_conflict", "mail_preview_stale"].includes($e(W) ?? ""), le.value && g(), I.value = se(W, J);
    }
    function Ua() {
      if (!o.value) return;
      const W = !!x.value;
      _.value = Ce(o.value), x.value = void 0, G.value = void 0, U.value = void 0, W && T();
    }
    const Ie = b(!1), Ze = b(""), Qe = b();
    function bl() {
      Ze.value = "", Qe.value = void 0, Ie.value = !0;
    }
    async function yl(W) {
      const J = o.value, Q = _.value;
      if (!(!J || !Q || m.value !== void 0)) {
        m.value = "save", Ze.value = I.value = oe.value = "", Qe.value = void 0;
        try {
          const ue = U.value, de = ue && JSON.stringify(Q) === JSON.stringify({ ...Ce(ue.content), kind: J.kind, name: J.name }), je = de ? await ie.restore(k.value, ue.seq, J.revision, W || void 0) : await ie.update(Q, J.revision, W || void 0);
          o.value = { ...J, ...je }, _.value = Ce(o.value), Ie.value = !1, oe.value = de ? `Version ${ue.version} from ${Ye(ue.created_at)} is now in effect.` : `Saved ${je.title}.${r.kind === "message" ? "" : " Every message that uses it has the change."}`, U.value = void 0, await g();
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
          await ie.sendTest(W.name), oe.value = d.value?.administer_delivery ? "The test is queued for delivery to you with the sample values. Activity shows when it is delivered." : "The test is queued for delivery to you with the sample values.";
        } catch (J) {
          ca(J, "The test could not be sent.");
        } finally {
          m.value = void 0;
        }
      }
    }
    const Xe = B(() => v.value ? "Save your changes to send a test." : d.value?.send ? p.value && !p.value.configured ? "Mail delivery is not set up yet, so a test cannot be sent." : "" : "Ask an administrator for permission to send mail.");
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
          o.value = await ie.reset(k.value, W.revision), _.value = Ce(o.value), oe.value = `${W.title} is back to the original. Your changes are in History.`, await g();
        } catch (Q) {
          ca(Q, `${W.title} could not be reset.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    const Oe = b(), Ia = b(!1), Aa = b(!1);
    function Ea(W, J = !1, Q = !1) {
      Ia.value = J, Aa.value = Q, Oe.value = W;
    }
    async function Na(W) {
      const J = k.value;
      m.value = W.seq, I.value = "";
      try {
        const Q = await ie.revision(J, W.seq);
        if (k.value.kind === J.kind && k.value.name === J.name) return Q;
      } catch (Q) {
        k.value.kind === J.kind && k.value.name === J.name && (I.value = se(Q, "This version could not be loaded."));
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
      _.value = { ...Ce(Q.content), kind: J.kind, name: J.name }, U.value = Q, Oe.value = void 0, I.value = "";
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
          await ie.remove(k.value, W.revision), u(!1), c({ name: "library", section: ga(r.kind) });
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
      W && $({ kind: r.kind, from: { kind: W.kind, name: W.name } });
    }
    const $l = B(() => r.kind === "base" ? o.value?.used_by?.messages : void 0), ea = B(() => m.value === "save");
    T(), ee(() => r.section, (W) => {
      W === "history" && !q.value.length && f();
    }, { immediate: !0 });
    let va = "";
    return ee(() => r.section, () => {
      oe.value = va, va = "", I.value = "";
    }), (W, J) => (l(), i(K, null, [
      w.value ? (l(), O(da, {
        key: 0,
        icon: "tabler:file-off",
        title: "This resource no longer exists",
        hint: "It was deleted while you were away.",
        cta: "All " + a(oa)[e.kind].toLowerCase(),
        "cta-icon": "tabler:table",
        onCta: J[0] || (J[0] = (Q) => a(c)({ name: "library", section: a(ga)(e.kind) }))
      }, null, 8, ["cta"])) : R.value ? (l(), i("p", no, [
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
              v.value ? (l(), O(Rs, {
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
        j.value ? (l(), i("div", oo, [
          t("span", null, y(j.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: J[1] || (J[1] = (Q) => g())
          })
        ])) : S.value ? (l(), i("p", ro, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          Z("Loading " + y(N.value) + "…", 1)
        ])) : C("", !0),
        o.value && _.value ? (l(), i(K, { key: 2 }, [
          x.value ? (l(), i("p", uo, [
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
          v.value && Ra.value && !x.value ? (l(), i("p", co, y(Ra.value), 1)) : e.kind === "message" && !v.value && Xe.value ? (l(), i("p", vo, [
            Z(y(Xe.value) + " ", 1),
            a(d)?.administer_delivery && a(p) && !a(p).configured ? (l(), O(a(D), {
              key: 0,
              link: "",
              size: "small",
              class: "mail-inline-link",
              label: "Open delivery settings",
              onClick: J[2] || (J[2] = (Q) => a(ba)(Q.currentTarget, "/system/settings/mail"))
            })) : C("", !0)
          ])) : C("", !0),
          I.value && le.value ? (l(), i("p", mo, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            Z(y(I.value), 1)
          ])) : I.value ? (l(), i("p", fo, [
            t("span", null, y(I.value), 1),
            ja.value && a(d)?.administer_delivery ? (l(), O(a(D), {
              key: 0,
              label: "Open delivery settings",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: J[3] || (J[3] = (Q) => a(ba)(Q.currentTarget, "/system/settings/mail"))
            })) : C("", !0)
          ])) : C("", !0),
          oe.value ? (l(), i("p", bo, [
            s(a(z), {
              icon: "tabler:circle-check",
              "aria-hidden": "true"
            }),
            Z(y(oe.value), 1)
          ])) : C("", !0),
          Y.value && e.section === "content" ? (l(), i("div", yo, [
            s(a(z), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            t("span", po, [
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
          Rl(t("div", ho, [
            s(Wi, {
              draft: _.value,
              problem: Re.value,
              disabled: ea.value
            }, null, 8, ["draft", "problem", "disabled"]),
            s(ui, {
              draft: _.value,
              messages: $l.value,
              onProblem: J[5] || (J[5] = (Q) => F.value = Q)
            }, null, 8, ["draft", "messages"])
          ], 512), [
            [jl, e.section === "content"]
          ]),
          e.section === "variables" ? (l(), O(mn, {
            key: 7,
            draft: _.value,
            label: E.value.title,
            problem: Re.value,
            disabled: ea.value,
            onInvalid: J[6] || (J[6] = (Q) => re.value = Q)
          }, null, 8, ["draft", "label", "problem", "disabled"])) : e.section === "used-by" ? (l(), O(io, {
            key: 8,
            resource: o.value
          }, null, 8, ["resource"])) : e.section === "history" ? (l(), O(Mn, {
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
            onRetry: a(f),
            onMore: a(A)
          }, null, 8, ["resource", "revisions", "loading", "error", "busy", "more", "more-error", "onRetry", "onMore"])) : C("", !0)
        ], 64)) : C("", !0)
      ], 64)),
      o.value && _.value ? (l(), O($i, {
        key: 3,
        visible: Ie.value,
        saved: a(Ce)(o.value),
        draft: _.value,
        busy: ea.value,
        error: Ze.value,
        dependents: Qe.value,
        "suggested-note": U.value ? `Restore version ${U.value.version}` : void 0,
        onClose: J[7] || (J[7] = (Q) => Ie.value = !1),
        onSave: yl
      }, null, 8, ["visible", "saved", "draft", "busy", "error", "dependents", "suggested-note"])) : C("", !0),
      o.value ? (l(), O(xn, {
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
function ko(e, r) {
  const n = JSON.stringify([e, r]);
  let d = Ee.get(n);
  if (!d) {
    const c = Promise.resolve(Il.get(`/api/v1/mail/library/asset/${encodeURIComponent(e)}/content`, { responseType: "blob" })).then((u) => u.data instanceof Blob ? URL.createObjectURL(u.data) : void 0, () => {
    });
    d = { readers: 0, url: c }, Ee.set(n, d);
    const $ = d;
    c.then((u) => {
      !u && Ee.get(n) === $ && Ee.delete(n);
    });
  }
  const p = d;
  return p.readers++, {
    url: p.url,
    release() {
      --p.readers > 0 || (Ee.get(n) === p && Ee.delete(n), p.url.then((c) => {
        c && URL.revokeObjectURL(c);
      }));
    }
  };
}
const $o = ["src", "alt"], wo = {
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
    const r = e, n = b();
    ee(() => [r.name, r.revision], async ([p, c], $, u) => {
      n.value = void 0;
      const h = ko(p, c);
      let k = !0;
      u(() => {
        k = !1, h.release();
      });
      const o = await h.url;
      k && (n.value = o);
    }, { immediate: !0 });
    const d = B(() => r.asset?.content_type?.replace(/^image\//, "").replace("jpeg", "jpg").toUpperCase() ?? "");
    return (p, c) => (l(), i("span", {
      class: ce(["mail-asset-tile", { "mail-asset-tile-large": e.large }])
    }, [
      n.value ? (l(), i("img", {
        key: 0,
        src: n.value,
        alt: e.alt ?? ""
      }, null, 8, $o)) : (l(), i(K, { key: 1 }, [
        s(a(z), {
          icon: "tabler:photo",
          "aria-hidden": "true"
        }),
        d.value ? (l(), i("span", wo, y(d.value), 1)) : C("", !0)
      ], 64))
    ], 2));
  }
});
function qe(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function _o(e, r) {
  return e;
}
function xo(e, r, n) {
  if (r !== void 0 && !r) return null;
  const d = qe(e) ? e : {}, p = [
    d,
    qe(d.data) ? d.data : null,
    qe(d.payload) ? d.payload : null,
    qe(d.detail) ? d.detail : null
  ].filter(Boolean);
  for (const c of p) {
    if (c.event !== "component.meta.changed" && c.event !== "component.deleting" && c.event !== "component.deleted") continue;
    const $ = String(c.component_id || ""), u = String(d.topic || c.topic || "");
    if (r === void 0) {
      if (!$ && (!u.startsWith("component.") || u === "component.")) continue;
    } else if ($ && $ !== r || !$ && u !== `component.${r}`) continue;
    const h = $ || r || u.slice(10);
    return c.event === "component.deleting" && typeof c.deletion_job_id == "string" && c.deletion_job_id ? { event: c.event, component_id: h, deletion_job_id: c.deletion_job_id } : c.event !== "component.meta.changed" ? { event: c.event, component_id: h } : {
      event: "component.meta.changed",
      component_id: h,
      meta: _o(qe(c.meta) ? c.meta : {}),
      deleted: Array.isArray(c.deleted) ? c.deleted.map(String) : []
    };
  }
  return null;
}
function Co(e, r, n) {
  const d = xo(e, r);
  return d?.event === "component.meta.changed" ? d : null;
}
function Vo(e, r, n) {
  if (!e) return null;
  const d = Al(`component.${e}`, (p) => {
    const c = Co(p, e);
    c && r(c);
  });
  return typeof d == "function" ? d : null;
}
class la extends Error {
}
function So(e, r) {
  return new Promise((n, d) => {
    let p = null, c = !1, $ = !1, u = !1;
    const h = (_) => {
      u || (u = !0, p?.(), r.removeEventListener("abort", k), _ ? d(_) : n());
    }, k = () => h(new la("cancelled"));
    if (r.aborted) {
      k();
      return;
    }
    r.addEventListener("abort", k);
    async function o() {
      if (!u) {
        if (c) {
          $ = !0;
          return;
        }
        c = !0;
        try {
          const _ = await Xa.state(e);
          _.status === "completed" ? h() : _.status === "error" ? h(new la(_.error ?? "")) : p || (p = Vo(_.component_id, () => {
            o();
          }), p ? $ = !0 : h(new la("")));
        } catch (_) {
          h(_);
        } finally {
          c = !1, $ && !u && ($ = !1, o());
        }
      }
    }
    o();
  });
}
const To = { class: "kx-modal-head-icon" }, Ro = { class: "kx-modal-head-text" }, jo = { class: "kx-modal-head-title" }, Uo = { class: "kx-modal-head-sub" }, Lo = ["disabled", "inert"], Io = ["for"], Ao = { class: "mail-muted" }, Eo = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, No = {
  key: 0,
  class: "mail-field"
}, Mo = ["for"], zo = ["for"], Po = ["id"], Oo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Do = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, qo = 1024 * 1024, ml = /* @__PURE__ */ ne({
  __name: "UploadAsset",
  props: {
    visible: { type: Boolean },
    replace: {}
  },
  emits: ["close", "done"],
  setup(e, { emit: r }) {
    const n = e, d = r, { library: p, go: c } = pe(), $ = { file: be(), title: be(), name: be() };
    we(() => n.visible);
    const u = ["image/png", "image/jpeg", "image/gif"], h = b(), k = b(""), o = b(""), _ = b(!1), S = b(!1), w = b();
    let R = new AbortController();
    const j = b(""), x = b(""), V = b("");
    ee(() => n.visible, (H) => {
      if (!H) {
        R.abort();
        return;
      }
      R = new AbortController(), h.value = void 0, k.value = n.replace?.title ?? "", o.value = n.replace?.name ?? "", _.value = !1, j.value = x.value = V.value = "";
    }), ee(k, (H) => {
      !n.replace && !_.value && (o.value = el(H));
    });
    function v(H) {
      const L = Array.isArray(H.files) ? H.files[0] : H.files;
      if (x.value = "", h.value = void 0, !!L) {
        if (!u.includes(L.type)) {
          x.value = "Use a PNG, JPEG or GIF image.";
          return;
        }
        if (L.size > qo) {
          x.value = "Images must be 1 MB or smaller.";
          return;
        }
        h.value = L, !n.replace && !k.value && (k.value = L.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
      }
    }
    function T() {
      return V.value = "", n.replace ? !0 : (o.value || (V.value = "Enter a reference."), !V.value);
    }
    async function U() {
      if (S.value || !h.value || !k.value.trim() || !T()) return;
      S.value = !0, j.value = "";
      const H = R;
      try {
        w.value = "upload";
        const L = await Xa.add(h.value), f = { name: o.value, upload_id: L, title: k.value.trim() }, A = () => n.replace ? ie.replaceAsset(f, n.replace.revision) : ie.addAsset(f);
        w.value = "save";
        let g;
        try {
          g = await A();
        } catch (m) {
          if ($e(m) !== "upload_still_processing") throw m;
          w.value = "process", await So(L, H.signal), w.value = "save", g = await A();
        }
        p.patch("asset", g.name, ol(g)), d("done", g), d("close"), n.replace || c({ name: "library", section: "assets", asset: g.name });
      } catch (L) {
        if (H.signal.aborted) return;
        L instanceof la ? j.value = "The image could not be processed. Try another file, or upload it again." : $e(L) === "mail_revision_conflict" && !n.replace ? V.value = `An image named ${o.value} already exists. Choose another name or replace ${o.value}.` : $e(L) === "invalid_mail_resource" && !n.replace ? V.value = al : j.value = se(L, "The image could not be uploaded.");
      } finally {
        S.value = !1, w.value = void 0;
      }
    }
    const q = B(() => w.value === "upload" ? "Uploading the image…" : w.value === "process" ? "Processing the image…" : w.value === "save" ? "Adding it to the library…" : ""), X = B(() => n.replace ? `Replace ${n.replace.title}` : "Upload image"), ae = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (H, L) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !S.value || w.value === "process",
      "close-on-escape": !S.value || w.value === "process",
      class: "mail-dialog",
      pt: ae,
      "aria-label": X.value,
      "onUpdate:visible": L[4] || (L[4] = (f) => {
        f || d("close");
      })
    }, {
      header: M(() => [
        t("span", To, [
          s(a(z), {
            icon: "tabler:photo-up",
            "aria-hidden": "true"
          })
        ]),
        t("span", Ro, [
          t("span", jo, y(X.value), 1),
          t("span", Uo, y(e.replace ? "Every template that shows it changes at once." : "PNG, JPEG or GIF, up to 1 MB."), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: S.value && w.value !== "process",
          onClick: L[3] || (L[3] = (f) => d("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: e.replace ? "Replace image" : "Upload image",
          type: "submit",
          form: "mail-upload",
          loading: S.value,
          disabled: !h.value || !e.replace && !k.value.trim()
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
                for: $.file
              }, "Image", 8, Io),
              s(a(Wl), {
                mode: "basic",
                auto: !1,
                "custom-upload": "",
                accept: "image/png,image/jpeg,image/gif",
                "choose-label": h.value ? "Choose another file" : "Choose file",
                class: "mail-file-row",
                pt: { input: { id: $.file, "aria-label": "Image file" } },
                onSelect: v
              }, {
                chooseicon: M(() => [
                  s(a(z), {
                    icon: "tabler:file-upload",
                    "aria-hidden": "true"
                  })
                ]),
                filelabel: M(() => [
                  t("span", Ao, y(h.value ? `${h.value.name} · ${a(ia)(h.value.size)}` : "No file chosen"), 1)
                ]),
                _: 1
              }, 8, ["choose-label", "pt"]),
              x.value ? (l(), i("small", Eo, y(x.value), 1)) : C("", !0)
            ], 2),
            e.replace ? C("", !0) : (l(), i("div", No, [
              t("label", {
                class: "mail-field-label",
                for: $.title
              }, "Name", 8, Mo),
              s(a(ve), {
                id: $.title,
                modelValue: k.value,
                "onUpdate:modelValue": L[0] || (L[0] = (f) => k.value = f)
              }, null, 8, ["id", "modelValue"])
            ])),
            e.replace ? C("", !0) : (l(), i("div", {
              key: 1,
              class: ce(["mail-field", { "mail-field-invalid": V.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: $.name
              }, "Reference", 8, zo),
              s(a(ve), {
                id: $.name,
                modelValue: o.value,
                "onUpdate:modelValue": L[1] || (L[1] = (f) => o.value = f),
                class: "mail-mono-input",
                invalid: !!V.value,
                "aria-describedby": $.name + "-hint",
                onInput: L[2] || (L[2] = (f) => _.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: $.name + "-hint",
                class: ce(V.value ? "mail-field-error" : "mail-field-hint")
              }, y(V.value || "Templates show it with this name. It cannot change later."), 11, Po)
            ], 2))
          ], 8, Lo),
          q.value ? (l(), i("p", Oo, [
            s(a(z), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            Z(y(q.value), 1)
          ])) : C("", !0),
          j.value ? (l(), i("p", Do, y(j.value), 1)) : C("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), Bo = { class: "mail-drawer-head" }, Ho = { class: "mail-drawer-title" }, Fo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Jo = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Wo = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Ko = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Yo = {
  key: 1,
  class: "kx-notice info mail-block",
  role: "status"
}, Go = { class: "mail-asset-actions" }, Zo = { class: "mail-asset-hero" }, Qo = { class: "mail-facts mail-card" }, Xo = { class: "mail-reference" }, er = { class: "mail-mono-block" }, ar = {
  class: "mail-group",
  "aria-labelledby": "asset-shown"
}, lr = {
  key: 0,
  class: "mail-muted"
}, tr = { class: "mail-list" }, sr = { key: 1 }, ir = {
  key: 0,
  class: "mail-asset-context"
}, nr = ["srcdoc", "title"], or = {
  class: "mail-group",
  "aria-labelledby": "asset-history"
}, rr = {
  key: 0,
  class: "mail-muted"
}, ur = {
  key: 1,
  class: "mail-history"
}, dr = { class: "mail-history-head" }, cr = { class: "mail-history-main" }, vr = { class: "mail-history-title" }, mr = { class: "mail-sub" }, fr = {
  key: 2,
  class: "mail-more"
}, br = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, yr = /* @__PURE__ */ ne({
  __name: "AssetDrawer",
  props: {
    name: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, d = r, { library: p, go: c } = pe();
    we(() => !!n.name);
    const $ = b();
    ee(() => !!n.name, (te) => {
      te && He(() => $.value?.focus());
    }, { immediate: !0 });
    const u = ke(), h = ke([]), k = ke(), o = b(""), _ = b(!1), S = b(!1), w = b(""), R = b(""), j = b(""), x = b(), V = b(!1), v = b(!1), T = b(!1), U = b(), q = _e(), X = b(), ae = b(!1), H = b("");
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
    async function f() {
      const te = n.name, N = q();
      if (!te) {
        u.value = void 0;
        return;
      }
      _.value = !0;
      try {
        const [E, Y] = await Promise.all([ie.get({ kind: "asset", name: te }), ie.history({ kind: "asset", name: te })]);
        if (!N()) return;
        u.value = E, h.value = Y.items, X.value = Y.next_cursor, S.value = !1, w.value = "";
        const P = E.used_by?.messages?.[0];
        o.value = P ?? "";
        const F = P ? await ie.preview(P, []) : void 0;
        N() && (k.value = F);
      } catch (E) {
        if (!N()) return;
        S.value = ua(E), w.value = S.value ? "" : se(E, "This image could not be loaded.");
      } finally {
        N() && (_.value = !1);
      }
    }
    ee(() => n.name, () => {
      V.value = v.value = !1, j.value = R.value = "", f();
    }, { immediate: !0 }), Le("mail.library", () => {
      n.name && f();
    });
    const A = B(() => (u.value?.used_by?.messages ?? []).map((te) => ({ name: te, title: p.title("message", te) })));
    async function g() {
      if (u.value)
        try {
          await navigator.clipboard.writeText(window.location.href), v.value = !0;
        } catch {
          v.value = !1;
        }
    }
    const m = B(() => u.value ? dl(u.value.name) : "");
    async function I() {
      try {
        await navigator.clipboard.writeText(m.value), V.value = !0;
      } catch {
        V.value = !1;
      }
    }
    async function le(te, N) {
      const E = u.value;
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
            await ie.remove({ kind: "asset", name: E.name }, E.revision), d("close");
            return;
          }
          u.value = te === "reset" ? await ie.reset({ kind: "asset", name: E.name }, E.revision) : await ie.restore({ kind: "asset", name: E.name }, N.seq, E.revision), j.value = te === "reset" ? `${E.title} is back to the original.` : `Version ${N.version} is shown again everywhere.`, await f();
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
                  return p.title(re.kind, re.name) ?? re.name;
                },
                icon: ye[re.kind],
                open: () => c(re.kind === "asset" ? { name: "library", section: "assets", asset: re.name } : { name: "resource", kind: re.kind, resource: re.name, section: "content" })
              }))
            };
          } else
            R.value = $e(P) === "mail_revision_conflict" ? "Someone changed this image while you were looking at it. The latest version is shown now; try again." : se(P, "The image could not be changed."), $e(P) === "mail_revision_conflict" && f();
        } finally {
          x.value = void 0;
        }
      }
    }
    const oe = B(() => k.value?.html ? Sa(k.value.html, k.value.inline_assets) : "");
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
          E || d("close");
        })
      }, {
        default: M(() => [
          t("div", {
            ref_key: "drawer",
            ref: $,
            class: "mail-drawer-body",
            tabindex: "-1"
          }, [
            t("header", Bo, [
              t("div", Ho, [
                u.value?.state === "customized" ? (l(), O(a(Ue), {
                  key: 0,
                  severity: "info",
                  value: "Replaced",
                  class: "kx-tag-sm"
                })) : C("", !0),
                t("h2", null, y(u.value?.title ?? "Image"), 1)
              ]),
              s(a(D), {
                text: "",
                severity: "secondary",
                disabled: !u.value,
                "aria-label": v.value ? "Link copied" : "Copy link",
                title: v.value ? "Link copied" : "Copy link",
                onClick: g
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
                onClick: N[0] || (N[0] = (E) => d("close"))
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
            _.value && !u.value ? (l(), i("p", Fo, [
              s(a(z), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              N[9] || (N[9] = Z("Loading image…", -1))
            ])) : S.value ? (l(), i("p", Jo, [
              s(a(z), {
                icon: "tabler:photo-off",
                "aria-hidden": "true"
              }),
              N[10] || (N[10] = Z("This image no longer exists. It was deleted while you were away.", -1))
            ])) : w.value ? (l(), i("div", Wo, [
              t("span", null, y(w.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: N[1] || (N[1] = (E) => f())
              })
            ])) : C("", !0),
            u.value ? (l(), i(K, { key: 3 }, [
              R.value ? (l(), i("p", Ko, [
                s(a(z), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                Z(y(R.value), 1)
              ])) : C("", !0),
              j.value ? (l(), i("p", Yo, [
                s(a(z), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                Z(y(j.value), 1)
              ])) : C("", !0),
              t("div", Go, [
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
                u.value.state === "customized" ? (l(), O(a(D), {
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
                u.value.state === "created" ? (l(), O(a(D), {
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
              t("div", Zo, [
                s(vl, {
                  name: u.value.name,
                  revision: u.value.revision,
                  asset: u.value.asset,
                  large: "",
                  alt: u.value.title
                }, null, 8, ["name", "revision", "asset", "alt"])
              ]),
              t("dl", Qo, [
                N[11] || (N[11] = t("dt", null, "Reference", -1)),
                t("dd", Xo, [
                  t("span", er, y(m.value), 1),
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
                t("dd", null, y(u.value.asset?.filename) + " · " + y(a(ia)(u.value.asset?.size)), 1),
                N[13] || (N[13] = t("dt", null, "Source", -1)),
                t("dd", null, [
                  s(Ta, { resource: u.value }, null, 8, ["resource"])
                ])
              ]),
              t("section", ar, [
                N[14] || (N[14] = t("h3", {
                  id: "asset-shown",
                  class: "mail-label"
                }, "Shown in", -1)),
                A.value.length ? (l(), i(K, { key: 1 }, [
                  t("ul", tr, [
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
                          })) : (l(), i("span", sr, y(E.title), 1))
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]))), 128))
                  ]),
                  oe.value ? (l(), i("div", ir, [
                    t("iframe", {
                      sandbox: "",
                      srcdoc: oe.value,
                      title: "How " + u.value.title + " looks in " + (a(p).title("message", o.value) ?? "")
                    }, null, 8, nr)
                  ])) : C("", !0)
                ], 64)) : (l(), i("p", lr, "No message shows " + y(u.value.title) + " with its sample values.", 1))
              ]),
              t("section", or, [
                N[15] || (N[15] = t("h3", {
                  id: "asset-history",
                  class: "mail-label"
                }, "History", -1)),
                h.value.length ? (l(), i("ol", ur, [
                  (l(!0), i(K, null, me(h.value, (E) => (l(), i("li", {
                    key: E.seq,
                    class: "mail-history-row"
                  }, [
                    t("div", dr, [
                      t("div", cr, [
                        t("span", vr, [
                          Z("Version " + y(E.version) + " · " + y(a(wa)[E.action]) + " ", 1),
                          E.version === u.value.revision ? (l(), O(a(Ue), {
                            key: 0,
                            severity: "success",
                            value: "Current",
                            class: "kx-tag-sm"
                          })) : C("", !0)
                        ]),
                        t("span", mr, y(a(Te)(E.author_label, E.author)) + " · " + y(a(Ye)(E.created_at)), 1)
                      ]),
                      a(Qa)(E) && E.version !== u.value.revision ? (l(), O(a(D), {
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
                ])) : (l(), i("p", rr, y(u.value.title) + " has not been replaced.", 1)),
                X.value ? (l(), i("div", fr, [
                  H.value ? (l(), i("span", br, y(H.value), 1)) : C("", !0),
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
      u.value ? (l(), O(ml, {
        key: 0,
        visible: T.value,
        replace: u.value,
        onClose: N[6] || (N[6] = (E) => T.value = !1),
        onDone: N[7] || (N[7] = (E) => f())
      }, null, 8, ["visible", "replace"])) : C("", !0),
      s(cl, {
        refusal: U.value,
        onClose: N[8] || (N[8] = (E) => U.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), pr = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, hr = {
  key: 1,
  class: "kx-err mail-error",
  role: "alert"
}, gr = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, kr = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, $r = { class: "mail-toolbar" }, wr = {
  class: "mail-count",
  role: "status"
}, _r = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, xr = { class: "mail-sub" }, Cr = { class: "mail-mono-block" }, Vr = { class: "mail-muted" }, Sr = { class: "mail-muted" }, Tr = {
  key: 2,
  class: "mail-more"
}, Rr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, jr = /* @__PURE__ */ ne({
  __name: "AssetsPage",
  props: {
    asset: {}
  },
  setup(e) {
    const r = e, { go: n, upload: d } = pe(), p = b(""), c = b("");
    let $;
    ee(p, (H) => {
      clearTimeout($), $ = setTimeout(() => {
        c.value = H.trim();
      }, 250);
    });
    const u = ke([]), h = b(), k = b(), o = b(!0), _ = b(!1), S = b(!1), w = b(!1), R = b(""), j = b(""), x = b(""), V = _e();
    async function v(H = !1) {
      const L = V();
      o.value = !0;
      try {
        const f = await ie.page({ kind: "asset", q: c.value || void 0, limit: ha });
        if (!L()) return;
        u.value = f.items, h.value = f.next_cursor, k.value = f.total, R.value = j.value = x.value = "", S.value = !1, _.value = !0;
      } catch (f) {
        if (!L()) return;
        S.value = Ke(f);
        const A = S.value ? "" : se(f, "Images could not be loaded.");
        H && _.value && !S.value ? j.value = A : R.value = A;
      } finally {
        L() && (o.value = !1);
      }
    }
    async function T() {
      if (o.value || !h.value || w.value) return;
      const H = V();
      w.value = !0;
      try {
        const L = await ie.page({ kind: "asset", q: c.value || void 0, limit: ha, cursor: h.value });
        if (!H()) return;
        const f = new Set(u.value.map((A) => A.name));
        u.value = [...u.value, ...L.items.filter((A) => !f.has(A.name))], h.value = L.next_cursor, x.value = "";
      } catch (L) {
        H() && (x.value = se(L, "More images could not be loaded."));
      } finally {
        w.value = !1;
      }
    }
    ee(c, () => {
      v();
    }), We(() => v(_.value)), Le("mail.library", () => {
      v(_.value);
    });
    function U(H) {
      const L = H.used_by?.messages;
      return L ? he(L, "message") : "—";
    }
    const q = B(() => {
      const H = k.value ?? u.value.length;
      return u.value.length < H ? `${u.value.length} of ${he(H, "image")}` : he(H, "image");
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
            onClick: L[0] || (L[0] = (f) => a(d)())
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
      S.value ? (l(), i("p", pr, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        L[7] || (L[7] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : R.value ? (l(), i("div", hr, [
        t("span", null, y(R.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: L[1] || (L[1] = (f) => v())
        })
      ])) : C("", !0),
      j.value ? (l(), i("div", gr, [
        t("span", null, y(j.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: L[2] || (L[2] = (f) => v(!0))
        })
      ])) : o.value && !_.value ? (l(), i("p", kr, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        L[8] || (L[8] = Z("Loading images…", -1))
      ])) : _.value && !u.value.length && !c.value ? (l(), O(da, {
        key: 4,
        icon: "tabler:photo",
        title: "No images yet",
        hint: "Upload a logo or picture to show it in email. Replace it later and every template changes.",
        cta: "Upload image",
        "cta-icon": "tabler:upload",
        onCta: L[3] || (L[3] = (f) => a(d)())
      })) : _.value ? (l(), i(K, { key: 5 }, [
        t("div", $r, [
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
                modelValue: p.value,
                "onUpdate:modelValue": L[4] || (L[4] = (f) => p.value = f),
                fluid: "",
                type: "search",
                "aria-label": "Search images",
                placeholder: "Search images…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          t("span", wr, y(q.value), 1)
        ]),
        u.value.length ? (l(), O(a(_a), {
          key: 1,
          value: u.value,
          "data-key": "name",
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": "Images" } },
          onRowClick: L[5] || (L[5] = (f) => ae(f.data))
        }, {
          default: M(() => [
            s(a(fe), {
              header: "Image",
              "header-class": "mail-col-thumb",
              "body-class": "mail-col-thumb"
            }, {
              body: M(({ data: f }) => [
                s(vl, {
                  name: f.name,
                  revision: f.revision,
                  asset: f.asset
                }, null, 8, ["name", "revision", "asset"])
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: M(({ data: f }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: f.title,
                  onClick: xe((A) => ae(f), ["stop"])
                }, null, 8, ["label", "onClick"]),
                t("span", xr, [
                  t("span", Cr, y(f.name), 1),
                  f.asset?.filename ? (l(), i(K, { key: 0 }, [
                    Z(" · " + y(f.asset.filename), 1)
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
              body: M(({ data: f }) => [
                t("span", Vr, y(X(f)), 1)
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: M(({ data: f }) => [
                t("span", null, y(U(f)), 1)
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: M(({ data: f }) => [
                s(Ta, { resource: f }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: M(({ data: f }) => [
                t("span", Sr, y(f.state === "original" ? "—" : a(Ga)(f.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : (l(), i("p", _r, "Nothing matches. Try another name.")),
        h.value ? (l(), i("div", Tr, [
          x.value ? (l(), i("span", Rr, y(x.value), 1)) : C("", !0),
          s(a(D), {
            label: x.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: w.value,
            disabled: o.value,
            onClick: T
          }, null, 8, ["label", "loading", "disabled"])
        ])) : C("", !0)
      ], 64)) : C("", !0),
      s(yr, {
        name: r.asset,
        onClose: L[6] || (L[6] = (f) => a(n)({ name: "library", section: "assets" }))
      }, null, 8, ["name"])
    ], 64));
  }
}), Ur = { class: "kx-modal-head-icon" }, Lr = { class: "kx-modal-head-text" }, Ir = { class: "kx-modal-head-title" }, Ar = { class: "kx-modal-head-sub" }, Er = ["id"], Nr = ["disabled", "inert"], Mr = {
  key: 0,
  class: "mail-field"
}, zr = {
  key: 1,
  class: "mail-field"
}, Pr = ["for"], Or = { class: "mail-field" }, Dr = ["for"], qr = ["for"], Br = ["id"], Hr = { class: "mail-field" }, Fr = ["for"], Jr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ne = "\0blank", Wr = /* @__PURE__ */ ne({
  __name: "CreateResource",
  props: {
    visible: { type: Boolean },
    intent: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, d = r, { library: p, go: c } = pe(), $ = b("message"), u = b(""), h = b(""), k = b(""), o = b(""), _ = b(!1), S = b(!1), w = b(""), R = b(""), j = { title: be(), reference: be(), description: be(), source: be(), hint: be() }, x = ["message", "base", "part"].map((f) => ({ value: f, label: ge[f] })), V = B(() => !!n.intent.from), v = [{ value: Ne, label: "Blank" }], T = B(() => !!u.value);
    function U(f) {
      if (u.value = f ?? "", !f || f === Ne) return;
      const A = p.find($.value, f);
      A && (o.value = A.description, n.intent.from && (h.value = `${A.title} copy`, _.value = !1));
    }
    ee(() => n.visible, async (f) => {
      if (f)
        if ($.value = n.intent.from?.kind ?? n.intent.kind ?? "message", h.value = k.value = o.value = u.value = "", w.value = R.value = "", _.value = !1, n.intent.from) {
          const A = n.intent.from;
          u.value = A.name;
          try {
            await p.search(A.kind, void 0, [A.name]);
          } catch (g) {
            w.value = se(g, "The resource to copy could not be read.");
          }
          n.visible && U(A.name);
        } else
          u.value = Ne;
    }, { immediate: !0 }), ee($, () => {
      n.intent.from || (u.value = Ne, o.value = "");
    }), we(() => n.visible), ee(h, (f) => {
      _.value || (k.value = el(f));
    });
    const q = B(() => $.value === "message" ? "Workflows, automations and agents use this to send the message. It cannot change later." : "Templates use this to include it. It cannot change later.");
    function X() {
      return R.value = "", k.value || (R.value = "Enter a reference."), !R.value;
    }
    async function ae() {
      if (!(S.value || !h.value.trim() || !T.value || !X())) {
        S.value = !0, w.value = "";
        try {
          const f = u.value === Ne ? await ie.create(Ls($.value, k.value, h.value.trim(), o.value.trim())) : await ie.copy({
            kind: $.value,
            name: k.value,
            title: h.value.trim(),
            description: o.value.trim(),
            from: { kind: $.value, name: u.value }
          });
          p.patch(f.kind, f.name, ol(f)), d("close"), c({ name: "resource", kind: f.kind, resource: f.name, section: "content" });
        } catch (f) {
          $e(f) === "mail_revision_conflict" ? R.value = `A ${ge[$.value].toLowerCase()} with this reference already exists. Choose another.` : $e(f) === "invalid_mail_resource" ? R.value = al : w.value = se(f, "The resource could not be created.");
        } finally {
          S.value = !1;
        }
      }
    }
    const H = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } }, L = B(() => n.intent.from ? `Duplicate ${p.title(n.intent.from.kind, n.intent.from.name) ?? ""}`.trim() : `New ${ge[$.value].toLowerCase()}`);
    return (f, A) => (l(), O(a(Se), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !S.value,
      "close-on-escape": !S.value,
      class: "mail-dialog",
      pt: H,
      "aria-label": L.value,
      "onUpdate:visible": A[6] || (A[6] = (g) => {
        g || d("close");
      })
    }, {
      header: M(() => [
        t("span", Ur, [
          s(a(z), {
            icon: a(ye)[$.value],
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        t("span", Lr, [
          t("span", Ir, y(L.value), 1),
          t("span", Ar, y(u.value === Ne ? "It starts empty and opens in the editor." : "It starts as a copy and is yours to change."), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: S.value,
          onClick: A[5] || (A[5] = (g) => d("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Create " + a(ge)[$.value].toLowerCase(),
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
            V.value ? C("", !0) : (l(), i("div", Mr, [
              A[7] || (A[7] = t("span", { class: "mail-field-label" }, "Kind", -1)),
              s(a(Ve), {
                modelValue: $.value,
                "onUpdate:modelValue": A[0] || (A[0] = (g) => $.value = g),
                options: a(x),
                "option-label": "label",
                "option-value": "value",
                "allow-empty": !1,
                "aria-label": "Kind"
              }, null, 8, ["modelValue", "options"])
            ])),
            V.value ? C("", !0) : (l(), i("div", zr, [
              t("label", {
                class: "mail-field-label",
                for: j.source
              }, "Start from", 8, Pr),
              s(Ge, {
                "model-value": u.value,
                kind: $.value,
                label: "Start from",
                "input-id": j.source,
                extra: v,
                placeholder: "Choose a resource…",
                "onUpdate:modelValue": U
              }, null, 8, ["model-value", "kind", "input-id"])
            ])),
            t("div", Or, [
              t("label", {
                class: "mail-field-label",
                for: j.title
              }, "Name", 8, Dr),
              s(a(ve), {
                id: j.title,
                modelValue: h.value,
                "onUpdate:modelValue": A[1] || (A[1] = (g) => h.value = g),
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
              }, "Reference", 8, qr),
              s(a(ve), {
                id: j.reference,
                modelValue: k.value,
                "onUpdate:modelValue": A[2] || (A[2] = (g) => k.value = g),
                class: "mail-mono-input",
                invalid: !!R.value,
                "aria-describedby": j.reference + "-hint",
                onInput: A[3] || (A[3] = (g) => _.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: j.reference + "-hint",
                class: ce(R.value ? "mail-field-error" : "mail-field-hint")
              }, y(R.value || q.value), 11, Br)
            ], 2),
            t("div", Hr, [
              t("label", {
                class: "mail-field-label",
                for: j.description
              }, "Description", 8, Fr),
              s(a(ya), {
                id: j.description,
                modelValue: o.value,
                "onUpdate:modelValue": A[4] || (A[4] = (g) => o.value = g),
                rows: "2",
                "auto-resize": ""
              }, null, 8, ["id", "modelValue"])
            ])
          ], 8, Nr),
          w.value ? (l(), i("p", Jr, y(w.value), 1)) : C("", !0)
        ], 40, Er)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), Kr = { class: "mail-drawer-head" }, Yr = { class: "mail-drawer-title" }, Gr = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Zr = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Qr = {
  key: 2,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Xr = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, eu = {
  key: 0,
  class: "kx-notice error mail-failure"
}, au = { class: "mail-failure-body" }, lu = { key: 0 }, tu = { key: 1 }, su = {
  key: 2,
  class: "mail-failure-done",
  role: "status"
}, iu = {
  key: 3,
  class: "mail-sub"
}, nu = {
  key: 4,
  class: "mail-field-error",
  role: "alert"
}, ou = {
  key: 5,
  class: "mail-failure-actions"
}, ru = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, uu = { class: "mail-facts mail-card" }, du = { key: 2 }, cu = {
  key: 0,
  class: "mail-sub"
}, vu = {
  class: "mail-group",
  "aria-labelledby": "message-history"
}, mu = { class: "mail-timeline" }, fu = { class: "mail-muted" }, bu = { class: "mail-facts" }, yu = { class: "mail-mono-block" }, pu = /* @__PURE__ */ ne({
  __name: "MessageDrawer",
  props: {
    messageId: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, d = r, { library: p, go: c, capabilities: $, delivery: u } = pe();
    we(() => !!n.messageId);
    const h = b();
    ee(() => !!n.messageId, (g) => {
      g && He(() => h.value?.focus());
    }, { immediate: !0 });
    const k = B(() => {
      const g = o.value?.last_error;
      if (!g) return;
      const m = u.value?.driver && u.value.driver.id === o.value?.driver_id ? u.value.driver.label : "The delivery service";
      return ($.value?.administer_delivery ? zl(g.code, m) : void 0) ?? { lead: "", next: g.message };
    }), o = ke(), _ = b(!1), S = b(!1), w = b(!1), R = b(""), j = b(""), x = b(!1), V = b(), v = b(!1), T = _e();
    async function U() {
      const g = n.messageId, m = T();
      if (!g) {
        o.value = void 0;
        return;
      }
      _.value = !0;
      try {
        const I = await ta.get(g);
        if (!m()) return;
        o.value = I, R.value = "", S.value = w.value = !1;
      } catch (I) {
        if (!m()) return;
        o.value = void 0, S.value = ua(I), w.value = Ke(I), R.value = S.value || w.value ? "" : se(I, "This message could not be loaded.");
      } finally {
        m() && (_.value = !1);
      }
    }
    ee(() => n.messageId, (g) => {
      V.value = void 0, j.value = "", v.value = !1, g !== o.value?.message_id && (o.value = void 0), U();
    }, { immediate: !0 }), Le("mail.activity", () => {
      n.messageId && U();
    });
    async function q() {
      const g = o.value;
      if (!(!g || x.value)) {
        x.value = !0, j.value = "";
        try {
          V.value = await ta.resend(g.message_id);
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
      const g = o.value?.template;
      return g ? $.value?.edit_library ? p.title("message", g) : g : "";
    }), H = B(() => $.value?.edit_library && !!o.value?.template && p.exists("message", o.value.template) === !0), L = B(() => {
      const g = o.value;
      if (!g) return [];
      const m = [{ label: "Accepted for delivery", at: g.created_at }];
      return g.status === "queued" && g.next_attempt_at && m.push({ label: g.attempts ? `Attempt ${g.attempts} did not go through; trying again` : "Next delivery attempt", at: g.next_attempt_at }), g.sent_at ? m.push({ label: g.attempts > 1 ? `Sent after ${g.attempts} attempts` : "Sent", at: g.sent_at }) : g.status === "failed" && g.finished_at && m.push({ label: g.attempts > 1 ? `Failed after ${g.attempts} attempts` : "Failed", at: g.finished_at }), m;
    }), f = B(() => (o.value?.attachments ?? []).map((g) => g.filename || "Attachment")), A = B(() => {
      const g = o.value;
      return g ? [
        { label: "Message ID", value: g.message_id },
        { label: "Delivery service", value: $.value?.administer_delivery ? g.driver_id : void 0 },
        { label: "Service message ID", value: g.provider_message_id },
        { label: "Error code", value: g.last_error?.code },
        { label: "Service response", value: g.last_error?.provider_detail }
      ].filter((m) => !!m.value) : [];
    });
    return (g, m) => (l(), O(a(sl), {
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
        I || d("close");
      })
    }, {
      default: M(() => [
        t("div", {
          ref_key: "drawer",
          ref: h,
          class: "mail-drawer-body",
          tabindex: "-1"
        }, [
          t("header", Kr, [
            t("div", Yr, [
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
              onClick: m[0] || (m[0] = (I) => d("close"))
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
          _.value && !o.value ? (l(), i("p", Gr, [
            s(a(z), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            m[7] || (m[7] = Z("Loading message…", -1))
          ])) : S.value ? (l(), i("p", Zr, [
            s(a(z), {
              icon: "tabler:mail-off",
              "aria-hidden": "true"
            }),
            m[8] || (m[8] = Z("This message is no longer in Activity.", -1))
          ])) : w.value ? (l(), i("p", Qr, [
            s(a(z), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            m[9] || (m[9] = Z("Ask an administrator to grant you access to mail delivery.", -1))
          ])) : R.value ? (l(), i("div", Xr, [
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
            o.value.status === "failed" ? (l(), i("div", eu, [
              s(a(z), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              t("div", au, [
                m[11] || (m[11] = t("strong", null, "This message was not delivered.", -1)),
                k.value?.lead ? (l(), i("span", lu, y(k.value.lead), 1)) : C("", !0),
                k.value ? (l(), i("span", tu, y(k.value.next), 1)) : C("", !0),
                V.value ? (l(), i("p", su, [
                  m[10] || (m[10] = Z(" Sent again as a new message. ", -1)),
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open the new message",
                    onClick: m[2] || (m[2] = (I) => a(c)({ name: "activity", message: V.value.message_id }))
                  })
                ])) : o.value.can_resend ? C("", !0) : (l(), i("p", iu, "It cannot be sent again because its content was not kept.")),
                j.value ? (l(), i("p", nu, y(j.value), 1)) : C("", !0),
                V.value ? C("", !0) : (l(), i("div", ou, [
                  a($)?.send && o.value.can_resend ? (l(), O(a(D), {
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
                  a($)?.administer_delivery ? (l(), O(a(D), {
                    key: 1,
                    label: "Open delivery settings",
                    severity: "secondary",
                    outlined: "",
                    onClick: m[3] || (m[3] = (I) => a(ba)(I.currentTarget, "/system/settings/mail"))
                  })) : C("", !0)
                ]))
              ])
            ])) : o.value.status === "queued" ? (l(), i("p", ru, [
              s(a(z), {
                icon: "tabler:clock",
                "aria-hidden": "true"
              }),
              m[12] || (m[12] = Z("Waiting to be delivered. ", -1))
            ])) : C("", !0),
            t("dl", uu, [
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
                }, null, 8, ["label"])) : (l(), i("span", du, y(ae.value || "Written directly"), 1))
              ]),
              m[20] || (m[20] = t("dt", null, "Sent by", -1)),
              t("dd", null, [
                Z(y(a(Te)(o.value.sender_label, o.value.sender)), 1),
                o.value.origin ? (l(), i("span", cu, y(a(ra)(o.value.origin)), 1)) : C("", !0)
              ]),
              f.value.length ? (l(), i(K, { key: 3 }, [
                m[16] || (m[16] = t("dt", null, "Attachments", -1)),
                t("dd", null, y(f.value.join(", ")), 1)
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
            t("section", vu, [
              m[21] || (m[21] = t("h3", {
                id: "message-history",
                class: "mail-label"
              }, "History", -1)),
              t("ol", mu, [
                (l(!0), i(K, null, me(L.value, (I) => (l(), i("li", {
                  key: I.label
                }, [
                  t("span", null, y(I.label), 1),
                  t("span", fu, y(a(Ye)(I.at)), 1)
                ]))), 128))
              ])
            ]),
            A.value.length ? (l(), O(Za, {
              key: 2,
              label: "Technical details"
            }, {
              default: M(() => [
                t("dl", bu, [
                  (l(!0), i(K, null, me(A.value, (I) => (l(), i(K, {
                    key: I.label
                  }, [
                    t("dt", null, y(I.label), 1),
                    t("dd", yu, y(I.value), 1)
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
}), hu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, gu = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "status"
}, ku = { class: "mail-health-text" }, $u = { class: "mail-toolbar" }, wu = {
  key: 1,
  class: "mail-count",
  role: "status"
}, _u = {
  key: 1,
  class: "mail-muted mail-search-window",
  role: "status"
}, xu = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Cu = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Vu = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, Su = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, Tu = { class: "mail-sub" }, Ru = {
  key: 0,
  class: "mail-sub"
}, ju = { class: "mail-muted" }, Uu = {
  key: 2,
  class: "mail-more"
}, Lu = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Iu = /* @__PURE__ */ ne({
  __name: "ActivityPage",
  props: {
    message: {},
    template: {}
  },
  setup(e) {
    const r = e, { library: n, go: d, capabilities: p } = pe(), c = b("all"), $ = b(r.template ?? null), u = b(30), h = b(""), k = b("");
    let o;
    ee(h, (E) => {
      clearTimeout(o), o = setTimeout(() => {
        k.value = E.trim();
      }, 250);
    }), ee(() => r.template, (E) => {
      E !== void 0 && ($.value = E);
    });
    const _ = [
      { label: "All", value: "all" },
      { label: "Pending", value: "queued" },
      { label: "Sent", value: "sent" },
      { label: "Failed", value: "failed" }
    ], S = [{ label: "Last 24 hours", value: 1 }, { label: "Last 7 days", value: 7 }, { label: "Last 30 days", value: 30 }], w = ke([]), R = b(), j = b(!0), x = b(!1), V = b(!1), v = b(!1), T = b(""), U = b(""), q = b(""), X = _e();
    function ae(E) {
      return {
        status: c.value === "all" ? void 0 : c.value,
        message: $.value || void 0,
        since: Date.now() - u.value * 24 * 60 * 60 * 1e3,
        q: k.value || void 0,
        cursor: E
      };
    }
    async function H(E = !1) {
      const Y = X();
      j.value = !0;
      try {
        const P = await ta.list(ae());
        if (!Y()) return;
        w.value = P.items, R.value = P.next_cursor, f.value = P.total, A.value = !!P.total_is_lower_bound, g.value = P.failed_today ?? 0, T.value = U.value = q.value = "", v.value = !1, x.value = !0;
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
        const P = new Set(w.value.map((F) => F.message_id));
        w.value = [...w.value, ...Y.items.filter((F) => !P.has(F.message_id))], R.value = Y.next_cursor;
      } catch (Y) {
        E() && (U.value = se(Y, "More activity could not be loaded."));
      } finally {
        V.value = !1;
      }
    }
    const f = b(), A = b(!1), g = b(0);
    ee([c, $, u, k], () => {
      H();
    }), We(() => H(x.value)), Le("mail.activity", () => {
      H(x.value);
    });
    const m = B(() => {
      const E = f.value ?? w.value.length;
      return A.value ? `${E.toLocaleString()}+ messages` : he(E, "message");
    }), I = B(() => A.value && !!k.value), le = B(() => g.value ? `${he(g.value, "message")} failed today.` : "");
    function oe(E) {
      return E ? p.value?.edit_library ? n.title("message", E) : E : "—";
    }
    function te(E) {
      d({ name: "activity", message: E.message_id });
    }
    function N() {
      d({ name: "activity", template: $.value || void 0 });
    }
    return (E, Y) => (l(), i(K, null, [
      s(na, {
        title: "Activity",
        description: "Every email sent from this workspace in the last 30 days."
      }),
      v.value ? (l(), i("p", hu, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        Y[8] || (Y[8] = Z("Ask an administrator to grant you access to mail delivery. ", -1))
      ])) : (l(), i(K, { key: 1 }, [
        le.value ? (l(), i("p", gu, [
          s(a(z), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          t("span", ku, [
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
        t("div", $u, [
          s(a(Ve), {
            modelValue: c.value,
            "onUpdate:modelValue": Y[1] || (Y[1] = (P) => c.value = P),
            options: _,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Status"
          }, null, 8, ["modelValue"]),
          a(p)?.edit_library ? (l(), O(Ge, {
            key: 0,
            modelValue: $.value,
            "onUpdate:modelValue": Y[2] || (Y[2] = (P) => $.value = P),
            kind: "message",
            label: "Message",
            class: "mail-filter",
            placeholder: "All messages",
            "show-clear": ""
          }, null, 8, ["modelValue"])) : C("", !0),
          s(a(Fe), {
            modelValue: u.value,
            "onUpdate:modelValue": Y[3] || (Y[3] = (P) => u.value = P),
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
          x.value ? (l(), i("span", wu, y(m.value), 1)) : C("", !0)
        ]),
        I.value ? (l(), i("p", _u, " Search looks through the newest 10,000 messages that match the other filters. Narrow the period or the message to search further back. ")) : C("", !0),
        T.value ? (l(), i("div", xu, [
          t("span", null, y(T.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[5] || (Y[5] = (P) => H())
          })
        ])) : C("", !0),
        q.value ? (l(), i("div", Cu, [
          t("span", null, y(q.value) + " The list shows what was loaded before.", 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[6] || (Y[6] = (P) => H(!0))
          })
        ])) : j.value && !x.value ? (l(), i("p", Vu, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          Y[9] || (Y[9] = Z("Loading activity…", -1))
        ])) : x.value ? (l(), i(K, { key: 5 }, [
          w.value.length ? (l(), O(a(_a), {
            key: 1,
            value: w.value,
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
                  t("span", Tu, y(a(Pl)(P.to)), 1)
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
                  P.origin ? (l(), i("span", Ru, y(a(ra)(P.origin)), 1)) : C("", !0)
                ]),
                _: 1
              }),
              s(a(fe), {
                header: "When",
                "header-class": "mail-col-when",
                "body-class": "mail-col-when"
              }, {
                body: M(({ data: P }) => [
                  t("span", ju, y(a(Ol)(P.created_at)), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["value"])) : (l(), i("p", Su, y(k.value ? "Nothing matches. Try another subject or recipient." : "No email was sent in this period."), 1)),
          R.value ? (l(), i("div", Uu, [
            U.value ? (l(), i("span", Lu, y(U.value), 1)) : C("", !0),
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
      s(pu, {
        "message-id": e.message,
        onClose: N
      }, null, 8, ["message-id"])
    ], 64));
  }
}), Au = { class: "kx-shell kx-settings-shell mail-admin" }, Eu = { class: "kx-main" }, Nu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Mu = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, zu = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Pu = /* @__PURE__ */ ne({
  __name: "MailAdmin",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(e, { emit: r }) {
    const n = e, d = r, p = ke(qa(n.route ?? "")), c = B(() => p.value), $ = b(!1);
    ee($, (N) => d("dirty-change", N), { flush: "sync" });
    let u = !1;
    async function h() {
      if (!$.value) return !0;
      if (u) return !1;
      u = !0;
      try {
        return await Me.confirm({
          header: "Discard unsaved changes?",
          message: "Your changes to this resource are not saved yet.",
          acceptLabel: "Discard changes",
          rejectLabel: "Keep editing",
          acceptClass: "p-button-danger"
        });
      } finally {
        u = !1;
      }
    }
    function k(N, E) {
      return N.name === "resource" && E.name === "resource" && N.kind === E.kind && N.resource === E.resource;
    }
    async function o(N) {
      const E = Ae(N);
      !k(c.value, N) && !await h() || (k(c.value, N) || ($.value = !1), p.value = N, n.route !== void 0 && E !== n.route && d("navigate", E));
    }
    ee(() => n.route, async (N, E) => {
      if (N === void 0) return;
      const Y = qa(N);
      if (Ae(Y) !== Ae(p.value)) {
        if (!k(p.value, Y) && $.value) {
          if (!await h()) {
            E !== void 0 && n.route === N && d("navigate", Ae(p.value));
            return;
          }
          $.value = !1;
        }
        n.route === N && (p.value = Y);
      }
    });
    const _ = ft(), { lookupError: S } = _, w = b(), R = b(), j = b(""), x = _e();
    async function V() {
      const N = x();
      j.value = "";
      try {
        const E = await Dl.capabilities();
        if (!N()) return;
        if (w.value = E, !E.administer_delivery) {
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
      _.refresh(), await V();
    });
    const v = b(!1), T = b(!1), U = b({});
    function q(N) {
      U.value = N, v.value = !0;
    }
    Ul(il, {
      library: _,
      capabilities: w,
      delivery: R,
      go: (N) => {
        o(N);
      },
      create: q,
      upload: () => {
        T.value = !0;
      },
      setDirty: (N) => {
        $.value = N;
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
    }, H = B(() => w.value?.edit_library === !0), L = B(() => H.value || nl(w.value)), f = B(() => w.value?.administer_delivery === !0);
    ee([c, H, L, f], ([N, E, Y, P]) => {
      E || P && N.name === "activity" || (Y && (N.name !== "library" || N.section !== "all") ? o({ name: "library", section: "all" }) : !Y && P && o({ name: "activity" }));
    });
    const A = B(() => [
      ...H.value ? [{ heading: "Library", items: [
        { value: "messages", label: "Messages", icon: ye.message },
        { value: "bases", label: "Base templates", icon: ye.base },
        { value: "parts", label: "Parts", icon: ye.part },
        { value: "assets", label: "Images", icon: ye.asset }
      ] }] : [],
      ...f.value ? [{ heading: "Delivery", items: [{ value: "activity", label: "Activity", icon: "tabler:activity" }] }] : []
    ]), g = { value: "all", label: "All resources", icon: "tabler:table" }, m = b("");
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
    const te = b();
    return ee(() => Ae(c.value), () => {
      te.value?.scrollTo({ top: 0 });
    }), (N, E) => (l(), i("main", Au, [
      s(it, {
        label: "Mail sections",
        title: "Mail",
        value: le.value,
        groups: I.value ? I.value.groups : A.value,
        "leading-item": I.value?.leading ?? (L.value ? g : void 0),
        "onUpdate:value": oe
      }, null, 8, ["value", "groups", "leading-item"]),
      t("div", Eu, [
        t("div", {
          ref_key: "main",
          ref: te,
          class: ce(["kx-main-scroll mail-main", { "mail-main-wide": c.value.name === "resource" && c.value.section === "content" }])
        }, [
          j.value ? (l(), i("p", Nu, y(j.value), 1)) : C("", !0),
          a(S) ? (l(), i("p", Mu, y(a(S)), 1)) : C("", !0),
          c.value.name === "activity" ? (l(), i(K, { key: 2 }, [
            f.value ? (l(), O(Iu, {
              key: 0,
              message: c.value.message,
              template: c.value.template
            }, null, 8, ["message", "template"])) : w.value ? (l(), i("p", zu, "Ask an administrator to grant you access to mail delivery.")) : C("", !0)
          ], 64)) : L.value && !H.value ? (l(), O(Fa, {
            key: 3,
            section: "all"
          })) : L.value ? (l(), i(K, { key: 4 }, [
            c.value.name === "resource" ? (l(), O(go, {
              key: c.value.kind + "/" + c.value.resource,
              kind: c.value.kind,
              name: c.value.resource,
              section: c.value.section
            }, null, 8, ["kind", "name", "section"])) : c.value.section === "assets" ? (l(), O(jr, {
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
        s(Wr, {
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
}), Ou = /* @__PURE__ */ ne({
  __name: "MailAdminRoot",
  setup(e) {
    const r = wl(), n = _l();
    return (d, p) => (l(), O(Pu, {
      route: a(r).route,
      onNavigate: p[0] || (p[0] = (c) => a(n)("navigate", { route: c })),
      onDirtyChange: p[1] || (p[1] = (c) => a(n)("dirty-change", { dirty: c }))
    }, null, 8, ["route"]));
  }
}), dd = { rootComponent: Ou, plugins: [xl] };
export {
  dd as config
};
