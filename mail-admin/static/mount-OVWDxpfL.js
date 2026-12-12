import { u as We, a as wl, b as _l, P as xl } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ne, useId as be, openBlock as l, createElementBlock as i, unref as a, normalizeClass as ce, createElementVNode as t, createTextVNode as Z, toDisplayString as y, createCommentVNode as V, renderSlot as Be, computed as B, createBlock as O, resolveDynamicComponent as Cl, normalizeProps as Vl, guardReactiveProps as Sl, createSlots as ka, withCtx as N, Fragment as K, renderList as me, inject as Tl, reactive as Wa, ref as b, createVNode as s, watch as X, nextTick as He, shallowRef as ke, withModifiers as Se, onBeforeUnmount as sa, useModel as Ka, mergeModels as va, defineAsyncComponent as ma, withDirectives as Rl, vShow as jl, provide as Ul } from "vue";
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
          e.count !== void 0 ? (l(), i("b", Zl, y(e.count), 1)) : V("", !0)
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
      const c = [...p.currentTarget.querySelectorAll(".kx-settings-rail-item")], _ = c.indexOf(p.target);
      if (_ < 0) return;
      let u;
      switch (p.key) {
        case "ArrowDown":
        case "ArrowRight":
          u = (_ + 1) % c.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          u = (_ + c.length - 1) % c.length;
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
    return (p, c) => (l(), O(Cl(e.title ? et : "div"), Vl(Sl(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), ka({
      default: N(() => [
        t("nav", {
          class: ce(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: d
        }, [
          (l(!0), i(K, null, me(n.value, (_, u) => (l(), i("div", {
            key: _.items[0]?.value ?? u,
            class: ce(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && u === 0 }])
          }, [
            _.heading ? (l(), i("div", lt, y(_.heading), 1)) : V("", !0),
            (l(!0), i(K, null, me(_.items, (h) => (l(), i("button", {
              key: h.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": h.value === e.value ? "true" : void 0,
              onClick: (C) => p.$emit("update:value", h.value)
            }, [
              h.icon ? (l(), O(a(P), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: h.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : V("", !0),
              t("span", st, y(h.label), 1)
            ], 8, tt))), 128))
          ], 2))), 128))
        ], 42, at)
      ]),
      _: 2
    }, [
      e.title && p.$slots.actions ? {
        name: "actions",
        fn: N(() => [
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
const za = 1, ya = 2, nt = { view: za, edit: za | ya }, ot = { view: "Can view", edit: "Can edit" }, Oa = ["view", "edit"].map((e) => ({ value: e, label: ot[e] })), rt = { user: "Unknown person", group: "Unknown role" };
function ut(e) {
  return (e & ya) === ya ? "edit" : "view";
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
  const n = new Map(r.map((_) => [_.type + ":" + _.id, _])), d = { user: 0, group: 0 }, p = e.map((_) => {
    const { subject_type: u, subject_id: h } = _, C = n.get(u + ":" + h), o = C?.label.trim(), $ = u === "user" && C?.sublabel?.includes("@") ? C.sublabel : void 0, S = !!o && (o !== h || o === $);
    return S || d[u]++, {
      subject_id: h,
      subject_type: u,
      level: ut(_.access_mask),
      known: S,
      label: S ? o : rt[u],
      detail: u === "group" ? ct(C?.member_count) : $ || "Person"
    };
  }).sort((_, u) => +(u.level === "edit") - +(_.level === "edit") || Number(u.known) - Number(_.known) || _.label.localeCompare(u.label) || _.subject_id.localeCompare(u.subject_id)), c = { user: 0, group: 0 };
  for (const _ of p)
    !_.known && d[_.subject_type] > 1 && (_.label += ` ${++c[_.subject_type]}`);
  return p;
}
function mt(e) {
  if (!e || typeof e != "object") return;
  const r = e, n = typeof r.principal_id == "string" ? r.principal_id : r.id, d = r.type;
  if (!(typeof n != "string" || !n || d !== "user" && d !== "group"))
    return { id: n, type: d, label: typeof r.label == "string" ? r.label : "" };
}
function ol(e) {
  const { kind: r, name: n, title: d, description: p, state: c, revision: _, origin: u, origin_label: h, base: C, author: o, author_label: $, updated_at: S, used_by: x } = e, T = x && {
    messages: x.messages?.length,
    recent_sources: x.recent_senders?.length
  };
  return { kind: r, name: n, title: d, description: p, state: c, revision: _, origin: u, origin_label: h, base: C, author: o, author_label: $, updated_at: S, used_by: T };
}
const Pe = 100, pa = 50;
function ft() {
  const e = Wa(/* @__PURE__ */ new Map()), r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map(), p = b(""), c = b(0);
  let _ = !1;
  const u = (v, R) => `${v}/${R}`;
  function h(v) {
    for (const R of v) e.set(u(R.kind, R.name), R);
  }
  async function C(v, R) {
    const M = c.value;
    for (let J = 0; J < R.length; J += Pe) {
      const ee = R.slice(J, J + Pe);
      try {
        const ae = await ie.page({ kind: v, names: ee, limit: Pe });
        if (M !== c.value) return;
        const q = new Map(ae.items.map((U) => [U.name, U]));
        for (const U of ee) {
          const f = u(v, U);
          e.has(f) || e.set(f, q.get(U) ?? null);
        }
      } catch (ae) {
        if (M !== c.value) return;
        for (const q of ee) d.set(u(v, q), M);
        p.value = se(ae, "Library references could not be loaded.");
      } finally {
        if (M === c.value) for (const ae of ee) n.delete(u(v, ae));
      }
    }
  }
  function o() {
    _ = !1;
    const v = [...r.entries()];
    r.clear();
    for (const [R, M] of v) C(R, [...M]);
  }
  function $(v, R) {
    const M = u(v, R);
    if (d.get(M) === c.value || e.has(M) || n.has(M)) return;
    n.add(M);
    const J = r.get(v) ?? /* @__PURE__ */ new Set();
    J.add(R), r.set(v, J), _ || (_ = !0, queueMicrotask(o));
  }
  function S(v, R) {
    const M = e.get(u(v, R));
    return M === void 0 && $(v, R), M ?? void 0;
  }
  function x(v, R) {
    const M = e.get(u(v, R));
    if (M === void 0) {
      $(v, R);
      return;
    }
    return M !== null;
  }
  function T(v, R) {
    const M = e.get(u(v, R));
    if (M === void 0) {
      $(v, R);
      return;
    }
    return M?.title ?? R;
  }
  async function j(v, R, M) {
    const J = c.value, ee = await ie.page({ kind: v, q: R || void 0, names: M, limit: pa });
    return J === c.value && h(ee.items), ee;
  }
  function w(v, R, M) {
    e.set(u(v, R), M ?? null);
  }
  function g() {
    c.value++, r.clear(), n.clear(), d.clear(), e.clear(), p.value = "";
  }
  return Le("mail.library", g), { find: S, exists: x, title: T, search: j, remember: h, patch: w, refresh: g, lookupError: p };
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
    return (r, n) => (l(), i("div", bt, [
      t("div", yt, [
        s(a(P), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      t("div", pt, y(e.title), 1),
      e.hint || r.$slots.hint ? (l(), i("p", ht, [
        Be(r.$slots, "hint", {}, () => [
          Z(y(e.hint), 1)
        ])
      ])) : V("", !0),
      e.cta ? (l(), O(a(D), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (d) => r.$emit("cta"))
      }, ka({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: N(({ class: d }) => [
            s(a(P), {
              icon: e.ctaIcon,
              class: ce(d),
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
}, rl = Object.fromEntries(Object.entries(Va).map(([e, r]) => [r, e])), gt = ["content", "variables", "used-by", "history"];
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
  X(e, (n) => {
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
}, Et = { class: "mail-share-person" }, Nt = { class: "mail-list-main" }, Mt = { class: "mail-share-name" }, Pt = { class: "mail-sub" }, zt = { class: "mail-share-controls" }, Ba = "wc-principal-picker", Ot = /* @__PURE__ */ ne({
  __name: "LibrarySharing",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "changed"],
  setup(e, { emit: r }) {
    const n = e, d = r;
    we(() => n.visible);
    const p = b(!!customElements.get(Ba)), c = b("");
    async function _() {
      if (!p.value) {
        c.value = "";
        try {
          await Ll(Ba, { timeoutMs: 8e3 }), p.value = !0;
        } catch (f) {
          c.value = f instanceof Error ? f.message : String(f);
        }
      }
    }
    const u = ke([]), h = b(!1), C = b(!1), o = b(""), $ = b(""), S = b(""), x = _e();
    async function T() {
      const f = x();
      h.value = !0, o.value = "";
      try {
        const { access: I } = await aa.list();
        let k = [], m = "";
        if (I.length)
          try {
            k = await El.resolve(I.map((L) => ({ type: L.subject_type, id: L.subject_id })));
          } catch (L) {
            m = se(L, "The names of the people and roles could not be loaded.");
          }
        if (!f()) return;
        u.value = vt(I, k), $.value = m, C.value = !0;
      } catch (I) {
        f() && (o.value = se(I, "Who has access to the mail library could not be loaded."));
      } finally {
        f() && (h.value = !1);
      }
    }
    const j = b(), w = b("view"), g = b(0), v = b(""), R = (f) => f.subject_type + ":" + f.subject_id;
    X(() => n.visible, (f) => {
      f && (j.value = void 0, w.value = "view", S.value = $.value = "", g.value++, _(), T());
    }, { immediate: !0 });
    function M(f) {
      j.value = mt(f.detail);
    }
    async function J(f, I, k) {
      v.value = k, S.value = "";
      try {
        return await f(), d("changed"), await T(), !0;
      } catch (m) {
        return S.value = se(m, I), !1;
      } finally {
        v.value = "";
      }
    }
    async function ee() {
      const f = j.value;
      !f || v.value || !await J(
        () => aa.share(Da({ subject_id: f.id, subject_type: f.type }, w.value)),
        "The mail library could not be shared.",
        "new"
      ) || (j.value = void 0, w.value = "view", g.value++);
    }
    function ae(f, I) {
      I === f.level || v.value || J(() => aa.share(Da(f, I)), "The access could not be changed.", R(f));
    }
    async function q(f) {
      v.value || await Me.confirm({
        header: "Remove access",
        message: `Remove ${f.label}’s access to the mail library?`,
        acceptLabel: "Remove access",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger",
        defaultFocus: "reject"
      }) && n.visible && await J(() => aa.revoke(dt(f)), "The access could not be removed.", R(f));
    }
    const U = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (f, I) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !v.value,
      "close-on-escape": !v.value,
      class: "mail-dialog mail-share-dialog",
      pt: U,
      "aria-label": "Share mail library",
      "onUpdate:visible": I[3] || (I[3] = (k) => {
        k || d("close");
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
          disabled: !!v.value,
          onClick: I[2] || (I[2] = (k) => d("close"))
        }, null, 8, ["disabled"])
      ]),
      default: N(() => [
        t("div", _t, [
          t("div", xt, [
            t("div", Ct, [
              p.value ? (l(), i("wc-principal-picker", {
                key: g.value,
                kinds: "user,group",
                placeholder: "Choose a person or role…",
                onConfigChanged: Se(M, ["stop"])
              }, null, 32)) : c.value ? (l(), i("p", Vt, "The person and role picker could not be loaded. " + y(c.value), 1)) : (l(), i("p", St, [
                s(a(P), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                I[5] || (I[5] = Z("Loading…", -1))
              ]))
            ]),
            t("div", Tt, [
              s(a(Fe), {
                modelValue: w.value,
                "onUpdate:modelValue": I[0] || (I[0] = (k) => w.value = k),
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
            ])
          ]),
          I[8] || (I[8] = t("p", { class: "mail-field-hint" }, "To edit, people also need the Edit mail library permission in Security.", -1)),
          S.value ? (l(), i("p", Rt, y(S.value), 1)) : V("", !0),
          t("section", jt, [
            I[7] || (I[7] = t("h3", {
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
                onClick: I[1] || (I[1] = (k) => T())
              })
            ])) : h.value && !C.value ? (l(), i("p", Lt, [
              s(a(P), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              I[6] || (I[6] = Z("Loading who has access…", -1))
            ])) : C.value ? (l(), i(K, { key: 2 }, [
              $.value ? (l(), i("p", It, y($.value), 1)) : V("", !0),
              u.value.length ? (l(), i("ul", At, [
                (l(!0), i(K, null, me(u.value, (k) => (l(), i("li", {
                  key: R(k),
                  class: "mail-list-row"
                }, [
                  t("div", Et, [
                    s(a(P), {
                      icon: k.subject_type === "group" ? "tabler:users-group" : "tabler:user",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    t("span", Nt, [
                      t("span", Mt, y(k.label), 1),
                      t("span", Pt, y(k.detail), 1)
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
                      loading: v.value === R(k),
                      "onUpdate:modelValue": (m) => ae(k, m)
                    }, null, 8, ["model-value", "options", "aria-label", "disabled", "loading", "onUpdate:modelValue"]),
                    s(a(D), {
                      text: "",
                      severity: "secondary",
                      size: "small",
                      "aria-label": "Remove " + k.label,
                      title: "Remove access",
                      disabled: !!v.value,
                      onClick: (m) => q(k)
                    }, {
                      icon: N(() => [
                        s(a(P), {
                          icon: "tabler:x",
                          "aria-hidden": "true"
                        })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])
                  ])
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
}, ga = /* @__PURE__ */ ne({
  __name: "ProblemNote",
  props: {
    problem: {},
    draft: {}
  },
  setup(e) {
    const r = e, { library: n, go: d } = pe(), p = { html: "HTML", text: "plain text", subject: "subject", variables: "variables", samples: "sample values" }, c = (o) => n.title(o.kind, o.name), _ = (o) => !!o && !!r.draft && o.kind === r.draft.kind && o.name === r.draft.name, u = B(() => {
      const { resource: o, face: $, previewOf: S } = r.problem, x = $ ? p[$] : "";
      if (o && r.draft && r.draft.kind !== "message" && o.kind === "message" && o.name === S)
        return `${c(o) ?? "The message"} does not render with your changes.`;
      if (r.problem.tooLarge) {
        const T = !o || _(o) ? r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it" : c(o) ?? "a resource it uses";
        return `The ${x || "content"} of ${T} is larger than Mail can send. Keep each rendered face under ${ia(r.problem.tooLarge)}.`;
      }
      if (!o || _(o)) {
        const T = r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it";
        return x ? `The ${x} of ${T} does not render.` : `${T[0].toUpperCase()}${T.slice(1)} does not render.`;
      }
      return `${c(o) ?? "A resource it uses"} does not render${x ? ` (${x})` : ""}.`;
    }), h = B(() => r.problem.candidates ?? []);
    function C(o) {
      o.kind === "asset" ? d({ name: "library", section: "assets", asset: o.name }) : d({ name: "resource", kind: o.kind, resource: o.name, section: "content" });
    }
    return (o, $) => (l(), i("div", Bt, [
      t("p", Ht, [
        s(a(P), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, y(u.value), 1)
      ]),
      e.problem.tooLarge ? V("", !0) : (l(), i("code", Ft, y(e.problem.engine ?? e.problem.message), 1)),
      h.value.length ? (l(), i("p", Jt, [
        $[0] || ($[0] = t("span", { class: "mail-muted" }, "The render used these; one of them holds the problem:", -1)),
        (l(!0), i(K, null, me(h.value, (S) => (l(), i(K, {
          key: S.kind + S.name
        }, [
          _(S) ? (l(), i("span", Wt, "This " + y(a(ge)[S.kind].toLowerCase()), 1)) : c(S) === void 0 ? (l(), O(a(ze), {
            key: 1,
            width: "6rem",
            height: "1rem"
          })) : (l(), O(a(D), {
            key: 2,
            link: "",
            size: "small",
            label: c(S),
            class: "mail-inline-link",
            onClick: (x) => C(S)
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
  const r = e.details ?? {}, n = $e(e);
  if (n === "mail_resource_in_use") {
    const C = Array.isArray(r.messages) ? r.messages.filter(($) => typeof $ == "string") : [], o = r.dependent;
    return {
      message: e.message,
      dependents: C,
      references: Array.isArray(r.resources) ? r.resources.filter(De) : void 0,
      face: Ha.find(($) => $ === o?.face),
      resource: De(o?.resource) ? o.resource : void 0
    };
  }
  const d = Ha.find((C) => C === r.face) ?? (n === "invalid_template_vars" ? "samples" : void 0);
  if (!d) return;
  const p = Array.isArray(r.dependent_messages) ? r.dependent_messages.filter((C) => typeof C == "string") : [], c = Array.isArray(r.errors) ? r.errors.flatMap((C) => {
    const o = C;
    return De(o.resource) && typeof o.message == "string" ? [{ name: o.resource.name, message: o.message }] : [];
  }) : [], _ = Array.isArray(r.candidate_resources) ? r.candidate_resources.filter(De) : [], u = typeof r.engine_message == "string" ? r.engine_message : void 0, h = (n === "html_too_large" || n === "text_too_large") && typeof r.maximum == "number" ? r.maximum : void 0;
  return {
    message: e.message,
    engine: u,
    tooLarge: h,
    face: d,
    resource: De(r.resource) ? r.resource : void 0,
    dependents: p.length ? p : void 0,
    reasons: c.length ? c : void 0,
    candidates: _.length ? _ : void 0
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
    const c = b([]), _ = b(), u = b(), h = b(!1), C = b("");
    let o = 0, $ = [], S = 0, x;
    async function T(k, m) {
      k.state = "loading";
      try {
        const L = await ie.preview(k.name, []);
        if (m !== o) return;
        k.subject = L.subject, k.warning = L.warnings?.length ? L.warnings.map(Ya).join(" ") : void 0, k.document = L.html ? Sa(L.html, L.inline_assets) : "", k.state = "ready";
      } catch (L) {
        if (m !== o) return;
        k.problem = Je(L), k.failure = k.problem ? "" : se(L, "This message could not be rendered."), k.state = "failed";
      }
    }
    function j(k) {
      for (; k === o && S < cs && $.length; ) {
        const m = $.shift();
        m.state === "waiting" && (S++, T(m, k).finally(() => {
          S--, j(k);
        }));
      }
    }
    function w(k) {
      k.state !== "waiting" || $.includes(k) || ($.push(k), j(o));
    }
    const g = b();
    function v() {
      if (x?.disconnect(), typeof IntersectionObserver > "u" || !g.value) {
        for (const k of c.value) w(k);
        return;
      }
      x = new IntersectionObserver((k) => {
        for (const m of k) {
          if (!m.isIntersecting) continue;
          const L = c.value.find((le) => le.name === m.target.dataset.name);
          L && w(L);
        }
      }, { root: g.value.closest(".p-dialog-content"), rootMargin: "200px" });
      for (const k of g.value.querySelectorAll("[data-name]")) x.observe(k);
    }
    async function R(k) {
      h.value = !0, C.value = "";
      try {
        const m = await ie.page({ kind: "message", cursor: _.value });
        if (k !== o) return;
        c.value = [...c.value, ...m.items.map((L) => Wa({ name: L.name, title: L.title, state: "waiting" }))], _.value = m.next_cursor, u.value = m.total, await He(), v();
      } catch (m) {
        k === o && (C.value = se(m, "The messages could not be listed."));
      } finally {
        k === o && (h.value = !1);
      }
    }
    function M() {
      o++, $ = [], x?.disconnect(), x = void 0;
    }
    function J() {
      M(), c.value = [], _.value = u.value = void 0, R(o);
    }
    function ee() {
      const k = ++o;
      $ = [];
      for (const m of c.value) Object.assign(m, { state: "waiting", subject: void 0, document: void 0, warning: void 0, problem: void 0, failure: void 0 });
      He(() => {
        k === o && v();
      });
    }
    X(() => n.visible, (k) => {
      k ? J() : M();
    }), sa(M);
    const ae = B(() => c.value.filter((k) => k.state === "ready" || k.state === "failed").length), q = B(() => c.value.filter((k) => k.state === "failed").length), U = B(() => {
      if (!c.value.length) return "";
      const k = `${ae.value} of ${he(u.value ?? c.value.length, "message")} rendered`;
      return q.value ? `${k}, ${q.value} with a problem.` : k + ".";
    });
    function f(k) {
      d("close"), p({ name: "resource", kind: "message", resource: k, section: "content" });
    }
    const I = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (k, m) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-gallery",
      pt: I,
      "aria-label": "Preview all messages",
      "onUpdate:visible": m[1] || (m[1] = (L) => {
        L || d("close");
      })
    }, {
      header: N(() => [
        t("span", Yt, [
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
          disabled: !c.value.length,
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
        c.value.length ? (l(), i("div", Gt, [
          t("span", null, y(U.value), 1),
          s(a(Bl), {
            class: "mail-gallery-bar",
            value: Math.round(ae.value / (u.value ?? c.value.length) * 100),
            "show-value": !1,
            "aria-hidden": "true"
          }, null, 8, ["value"])
        ])) : V("", !0),
        h.value && !c.value.length ? (l(), i("p", Zt, [
          s(a(P), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[3] || (m[3] = Z("Listing messages…", -1))
        ])) : !h.value && !C.value && !c.value.length ? (l(), i("p", Qt, "There are no messages yet.")) : V("", !0),
        t("ul", {
          ref_key: "list",
          ref: g,
          class: "mail-gallery"
        }, [
          (l(!0), i(K, null, me(c.value, (L) => (l(), i("li", {
            key: L.name,
            "data-name": L.name,
            class: ce(["mail-gallery-tile", { "mail-gallery-failed": L.state === "failed" }])
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-gallery-open",
              "aria-label": "Open " + L.title,
              onClick: (le) => f(L.name)
            }, {
              default: N(() => [
                t("span", es, y(L.title), 1),
                t("span", as, y(L.subject ?? ""), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"]),
            L.warning ? (l(), i("p", ls, [
              s(a(P), {
                icon: "tabler:scissors",
                "aria-hidden": "true"
              }),
              Z(y(L.warning), 1)
            ])) : V("", !0),
            t("div", ts, [
              L.state === "waiting" ? (l(), i("p", ss, "Renders when shown.")) : L.state === "loading" ? (l(), i("p", is, [
                s(a(P), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                m[4] || (m[4] = Z("Rendering…", -1))
              ])) : L.state === "failed" ? (l(), i("div", ns, [
                L.problem ? (l(), O(ga, {
                  key: 0,
                  problem: L.problem,
                  draft: { kind: "message", name: L.name }
                }, null, 8, ["problem", "draft"])) : (l(), i("p", os, y(L.failure), 1))
              ])) : (l(), i("iframe", {
                key: 3,
                sandbox: "",
                srcdoc: L.document,
                title: L.title + " preview",
                tabindex: "-1"
              }, null, 8, rs))
            ])
          ], 10, Xt))), 128))
        ], 512),
        _.value || C.value ? (l(), i("div", us, [
          C.value ? (l(), i("span", ds, y(C.value), 1)) : V("", !0),
          s(a(D), {
            label: C.value ? "Retry" : "Show more messages",
            severity: "secondary",
            outlined: "",
            loading: h.value,
            onClick: m[0] || (m[0] = (L) => R(a(o)))
          }, null, 8, ["label", "loading"])
        ])) : V("", !0)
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
      }, null, 8, ["value"])) : V("", !0)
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
    const r = e, { library: n, capabilities: d, go: p, create: c } = pe(), _ = B(() => d.value?.edit_library === !0), u = B(() => nl(d.value)), h = B(() => kt(r.section)), C = b("all"), o = b(""), $ = b("");
    let S;
    X(o, (z) => {
      clearTimeout(S), S = setTimeout(() => {
        $.value = z.trim();
      }, 250);
    }), X(() => r.section, () => {
      o.value = $.value = "", C.value = "all";
    });
    const x = ke([]), T = b(), j = b(), w = b(!0), g = b(!1), v = b(!1), R = b(!1), M = b(""), J = b(""), ee = b(""), ae = _e(), q = () => ({ kind: h.value, state: C.value === "all" ? void 0 : C.value, q: $.value || void 0 });
    async function U(z = !1) {
      const H = ae();
      if (!_.value) {
        R.value = !0, w.value = !1;
        return;
      }
      w.value = !0;
      try {
        const G = await ie.page(q());
        if (!H()) return;
        x.value = G.items, T.value = G.next_cursor, j.value = G.total, M.value = J.value = ee.value = "", R.value = !1, g.value = !0;
      } catch (G) {
        if (!H()) return;
        R.value = Ke(G), R.value && (x.value = [], T.value = j.value = void 0, g.value = !1, ee.value = J.value = "");
        const re = R.value ? "" : se(G, "The mail library could not be loaded.");
        z && g.value && !R.value ? ee.value = re : M.value = re;
      } finally {
        H() && (w.value = !1);
      }
    }
    async function f() {
      if (w.value || !T.value || v.value) return;
      const z = ae();
      v.value = !0, J.value = "";
      try {
        const H = await ie.page({ ...q(), cursor: T.value });
        if (!z()) return;
        x.value = [...x.value, ...H.items], T.value = H.next_cursor, j.value = H.total;
      } catch (H) {
        z() && (J.value = se(H, "More resources could not be loaded."));
      } finally {
        v.value = !1;
      }
    }
    X([h, C, $, _], () => {
      U();
    }), We(() => U(g.value)), Le("mail.library", () => {
      U(g.value);
    });
    const I = B(() => {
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
      const z = h.value ? ge[h.value].toLowerCase() : "resource", H = j.value ?? x.value.length;
      return x.value.length < H ? `${x.value.length} of ${he(H, z)}` : he(H, z);
    });
    function L(z) {
      const H = z.used_by;
      return z.kind === "base" || z.kind === "asset" ? H?.messages ? he(H.messages, "message") : "—" : z.kind === "message" ? H?.recent_sources ? he(H.recent_sources, "recent sender") : "—" : "";
    }
    function le(z) {
      return z.base ? n.title("base", z.base) : "";
    }
    function oe(z) {
      z.kind === "asset" ? p({ name: "library", section: "assets", asset: z.name }) : p({ name: "resource", kind: z.kind, resource: z.name, section: "content" });
    }
    const te = B(() => g.value && !M.value && h.value && !x.value.length && C.value === "all" && !$.value), E = b(!1), A = b(!1);
    function Y() {
      _.value && (n.refresh(), U());
    }
    return (z, H) => (l(), i(K, null, [
      s(na, {
        title: I.value.title,
        description: I.value.description
      }, {
        actions: N(() => [
          u.value ? (l(), O(a(D), {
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
          !R.value && (!h.value || h.value === "message") ? (l(), O(a(D), {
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
          R.value ? V("", !0) : (l(), O(a(D), {
            key: 2,
            label: h.value ? "New " + a(ge)[h.value].toLowerCase() : "New",
            onClick: H[2] || (H[2] = (G) => a(c)({ kind: h.value }))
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
      R.value && u.value ? (l(), i("p", ys, [
        s(a(P), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        H[11] || (H[11] = Z("The mail templates are not shared with you. Use Sharing to choose who can view and edit them. ", -1))
      ])) : R.value ? (l(), i("p", ps, [
        s(a(P), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        H[12] || (H[12] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : M.value ? (l(), i("div", hs, [
        t("span", null, y(M.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: H[3] || (H[3] = (G) => U())
        })
      ])) : V("", !0),
      ee.value ? (l(), i("div", gs, [
        t("span", null, y(ee.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: H[4] || (H[4] = (G) => U(!0))
        })
      ])) : w.value && !g.value ? (l(), i("p", ks, [
        s(a(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        H[13] || (H[13] = Z("Loading mail library…", -1))
      ])) : te.value && h.value ? (l(), O(ua, {
        key: 5,
        icon: a(ye)[h.value],
        title: "No " + a($a)[h.value].toLowerCase() + " yet",
        hint: "Create a " + a(ge)[h.value].toLowerCase() + " from blank or from an existing one.",
        cta: "New " + a(ge)[h.value].toLowerCase(),
        "cta-icon": "tabler:plus",
        onCta: H[5] || (H[5] = (G) => a(c)({ kind: h.value }))
      }, null, 8, ["icon", "title", "hint", "cta"])) : g.value ? (l(), i(K, { key: 6 }, [
        t("div", $s, [
          s(a(Ce), {
            modelValue: C.value,
            "onUpdate:modelValue": H[6] || (H[6] = (G) => C.value = G),
            options: k,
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
                    icon: w.value ? "tabler:loader-2" : "tabler:search",
                    class: ce({ spin: w.value }),
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "class"])
                ]),
                _: 1
              }),
              s(a(ve), {
                modelValue: o.value,
                "onUpdate:modelValue": H[7] || (H[7] = (G) => o.value = G),
                fluid: "",
                type: "search",
                maxlength: "1024",
                "aria-label": "Search " + I.value.title.toLowerCase(),
                placeholder: "Search names and content…"
              }, null, 8, ["modelValue", "aria-label"])
            ]),
            _: 1
          }),
          t("span", ws, y(m.value), 1)
        ]),
        x.value.length ? (l(), O(a(_a), {
          key: 1,
          value: x.value,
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
                G.description ? (l(), i("span", xs, y(G.description), 1)) : V("", !0)
              ]),
              _: 1
            }),
            h.value ? V("", !0) : (l(), O(a(fe), {
              key: 0,
              header: "Kind",
              "header-class": "mail-col-kind",
              "body-class": "mail-col-kind"
            }, {
              body: N(({ data: G }) => [
                t("span", Cs, [
                  s(a(P), {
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
              body: N(({ data: G }) => [
                le(G) === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i(K, { key: 1 }, [
                  Z(y(le(G)), 1)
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
            h.value !== "part" ? (l(), O(a(fe), {
              key: 2,
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: N(({ data: G }) => [
                Z(y(L(G)), 1)
              ]),
              _: 1
            })) : V("", !0),
            s(a(fe), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: N(({ data: G }) => [
                t("span", Vs, y(G.state === "original" ? "—" : a(Ga)(G.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value", "data-key", "pt"])) : (l(), i("p", _s, "Nothing matches. Try another name or a word from the template.")),
        T.value ? (l(), i("div", Ss, [
          J.value ? (l(), i("span", Ts, y(J.value), 1)) : V("", !0),
          s(a(D), {
            label: J.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: v.value,
            disabled: w.value,
            onClick: f
          }, null, 8, ["label", "loading", "disabled"])
        ])) : V("", !0)
      ], 64)) : V("", !0),
      s(vs, {
        visible: E.value,
        onClose: H[9] || (H[9] = (G) => E.value = !1)
      }, null, 8, ["visible"]),
      u.value ? (l(), O(Ot, {
        key: 7,
        visible: A.value,
        onClose: H[10] || (H[10] = (G) => A.value = !1),
        onChanged: Y
      }, null, 8, ["visible"])) : V("", !0)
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
        onClick: n[1] || (n[1] = (d) => r.$emit("review", d.currentTarget))
      }, null, 8, ["disabled", "loading"])
    ], 64));
  }
});
function js(e) {
  return JSON.parse(JSON.stringify(e));
}
function xe(e) {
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
  return JSON.stringify(xe(e)) === JSON.stringify(xe(r));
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
const Ps = "{{ block body() }}{{ end }}", zs = { class: "mail-picker-search" }, Os = ["for"], Ds = {
  key: 0,
  class: "mail-kind"
}, qs = { key: 1 }, Bs = {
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
    const r = e, n = Ka(e, "modelValue"), { library: d } = pe(), p = b(""), c = ke([]), _ = b(!1), u = b(!1), h = b(""), C = be(), o = _e();
    async function $() {
      const w = o();
      u.value = !0;
      try {
        const g = r.names?.slice(0, Pe), v = g && !g.length ? { items: [] } : await d.search(r.kind, p.value || void 0, g);
        if (!w()) return;
        c.value = v.items, _.value = !!v.next_cursor || (r.names?.length ?? 0) > Pe, h.value = "";
      } catch (g) {
        w() && (h.value = se(g, "The choices could not be loaded."));
      } finally {
        w() && (u.value = !1);
      }
    }
    let S;
    X(p, () => {
      clearTimeout(S), S = setTimeout(() => {
        $();
      }, 250);
    }), X(() => [r.kind, r.names?.join(",")], () => {
      $();
    }), sa(() => clearTimeout(S));
    function x() {
      !c.value.length && !u.value && $();
    }
    const T = B(() => {
      const w = c.value.filter((v) => v.name !== r.exclude).map((v) => ({ value: v.name, label: v.title })), g = n.value;
      return g && !w.some((v) => v.value === g) && !r.extra?.some((v) => v.value === g) && w.unshift({ value: g, label: d.title(r.kind, g) ?? g }), [...r.extra ?? [], ...w];
    }), j = B(() => {
      const w = n.value;
      return w ? r.extra?.find((g) => g.value === w)?.label ?? d.title(r.kind, w) : "";
    });
    return (w, g) => (l(), O(a(Fe), {
      modelValue: n.value,
      "onUpdate:modelValue": g[2] || (g[2] = (v) => n.value = v),
      options: T.value,
      "option-label": "label",
      "option-value": "value",
      "append-to": "self",
      "input-id": e.inputId,
      placeholder: e.placeholder,
      "aria-label": e.label,
      disabled: e.disabled,
      "show-clear": e.showClear,
      fluid: e.fluid,
      loading: u.value,
      "empty-message": h.value || (p.value ? "Nothing matches." : "Nothing to choose yet."),
      onShow: x
    }, {
      header: N(() => [
        t("div", zs, [
          t("label", {
            class: "mail-sr-only",
            for: a(C)
          }, "Search " + y(e.label.toLowerCase()), 9, Os),
          s(a(ve), {
            id: a(C),
            modelValue: p.value,
            "onUpdate:modelValue": g[0] || (g[0] = (v) => p.value = v),
            type: "search",
            size: "small",
            fluid: "",
            placeholder: "Search…",
            onKeydown: g[1] || (g[1] = Se(() => {
            }, ["stop"]))
          }, null, 8, ["id", "modelValue"])
        ])
      ]),
      value: N(({ value: v, placeholder: R }) => [
        v ? (l(), i("span", Ds, [
          s(a(P), {
            icon: a(ye)[e.kind],
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          Z(y(j.value ?? ""), 1)
        ])) : (l(), i("span", qs, y(R), 1))
      ]),
      footer: N(() => [
        _.value ? (l(), i("p", Bs, "Showing the first matches. Search to find others.")) : V("", !0)
      ]),
      _: 1
    }, 8, ["modelValue", "options", "input-id", "placeholder", "aria-label", "disabled", "show-clear", "fluid", "loading", "empty-message"]));
  }
}), Hs = {
  class: "mail-preview",
  "aria-label": "Preview"
}, Fs = { class: "mail-preview-bar" }, Js = {
  key: 0,
  class: "mail-preview-with"
}, Ws = ["for"], Ks = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ys = {
  key: 1,
  class: "mail-field-hint"
}, Gs = {
  key: 1,
  class: "mail-preview-busy",
  role: "status"
}, Zs = {
  key: 2,
  class: "mail-preview-envelope"
}, Qs = ["aria-busy"], Xs = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, ei = {
  key: 1,
  class: "mail-muted mail-preview-empty"
}, ai = ["srcdoc", "title"], li = {
  key: 1,
  class: "mail-preview-text"
}, ti = {
  key: 3,
  class: "mail-preview-foot mail-preview-problem",
  role: "status"
}, si = {
  key: 4,
  class: "mail-preview-foot mail-preview-problem",
  role: "alert"
}, ii = {
  key: 5,
  class: "mail-preview-foot"
}, ni = /* @__PURE__ */ ne({
  __name: "PreviewPane",
  props: {
    draft: {},
    messages: {}
  },
  emits: ["problem"],
  setup(e, { emit: r }) {
    const n = e, d = r, { library: p, delivery: c } = pe(), _ = { message: be() }, u = b("email"), h = b("desktop"), C = [{ label: "Email", value: "email" }, { label: "Plain text", value: "text" }], o = [{ label: "Desktop", value: "desktop", icon: "tabler:device-desktop" }, { label: "Phone", value: "phone", icon: "tabler:device-mobile" }], $ = b(""), S = b(""), x = b("");
    async function T() {
      if (n.draft.kind === "message") return;
      const m = n.messages?.slice(0, Pe);
      try {
        const L = m && !m.length ? void 0 : await p.search("message", void 0, m);
        S.value = L?.items[0]?.name ?? "", (!$.value || n.messages && !n.messages.includes($.value)) && ($.value = S.value), x.value = "";
      } catch (L) {
        x.value = se(L, "The messages could not be loaded.");
      }
    }
    X(() => n.messages?.join(","), () => {
      T();
    }, { immediate: !0 });
    const j = B(() => n.draft.kind !== "message" && $.value && $.value === S.value ? "The first message in the library. Choose another to see it around different content." : ""), w = B(() => n.draft.kind === "message" ? n.draft.name : $.value), g = ke(), v = b(!1), R = b(), M = b(""), J = _e();
    let ee, ae = !1, q = !1;
    async function U() {
      const m = w.value;
      if (!m) return;
      if (ae) {
        q = !0;
        return;
      }
      ae = !0;
      const L = J();
      v.value = !0;
      try {
        const le = await ie.preview(m, [n.draft]);
        if (!L()) return;
        g.value = le, R.value = void 0, M.value = "";
      } catch (le) {
        if (!L()) return;
        const oe = Je(le);
        R.value = oe ? { ...oe, previewOf: m } : void 0, M.value = R.value ? "" : se(le, "The preview could not be rendered.");
      } finally {
        ae = !1, L() && (v.value = !1), q && (q = !1, U());
      }
    }
    function f() {
      clearTimeout(ee), ee = setTimeout(() => {
        U();
      }, 450);
    }
    X(() => JSON.stringify(n.draft), f), X(w, () => {
      g.value = void 0, U();
    }, { immediate: !0 }), X(R, (m) => d("problem", m)), sa(() => clearTimeout(ee));
    const I = B(() => g.value?.html ? Sa(g.value.html, g.value.inline_assets) : ""), k = B(() => {
      const m = c.value?.from;
      return m ? m.name ? `${m.name} <${m.address}>` : m.address : "";
    });
    return (m, L) => (l(), i("section", Hs, [
      t("div", Fs, [
        s(a(Ce), {
          modelValue: u.value,
          "onUpdate:modelValue": L[0] || (L[0] = (le) => u.value = le),
          options: C,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview format"
        }, null, 8, ["modelValue"]),
        u.value === "email" ? (l(), O(a(Ce), {
          key: 0,
          modelValue: h.value,
          "onUpdate:modelValue": L[1] || (L[1] = (le) => h.value = le),
          options: o,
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
            Z(y(le.label), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])) : V("", !0)
      ]),
      e.draft.kind !== "message" ? (l(), i("div", Js, [
        t("label", {
          for: _.message
        }, "Preview with", 8, Ws),
        s(Ge, {
          class: "mail-preview-picker",
          modelValue: $.value,
          "onUpdate:modelValue": L[2] || (L[2] = (le) => $.value = le),
          kind: "message",
          label: "Preview with",
          "input-id": _.message,
          names: e.messages,
          placeholder: "Choose a message…"
        }, null, 8, ["modelValue", "input-id", "names"]),
        x.value ? (l(), i("small", Ks, y(x.value), 1)) : j.value ? (l(), i("small", Ys, y(j.value), 1)) : V("", !0)
      ])) : V("", !0),
      v.value && g.value ? (l(), i("p", Gs, [
        s(a(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        L[3] || (L[3] = Z("Updating the preview…", -1))
      ])) : V("", !0),
      g.value ? (l(), i("dl", Zs, [
        k.value ? (l(), i(K, { key: 0 }, [
          L[4] || (L[4] = t("dt", null, "From", -1)),
          t("dd", null, y(k.value), 1)
        ], 64)) : V("", !0),
        L[5] || (L[5] = t("dt", null, "Subject", -1)),
        t("dd", null, y(g.value.subject), 1)
      ])) : V("", !0),
      t("div", {
        class: ce(["mail-preview-body", ["mail-preview-" + h.value, { "mail-preview-stale": R.value || M.value }]]),
        "aria-busy": v.value
      }, [
        !g.value && v.value ? (l(), i("p", Xs, [
          s(a(P), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          L[6] || (L[6] = Z("Rendering preview…", -1))
        ])) : w.value ? g.value ? (l(), i(K, { key: 2 }, [
          u.value === "email" ? (l(), i("iframe", {
            key: 0,
            class: "mail-preview-frame",
            sandbox: "",
            srcdoc: I.value,
            title: "Email preview: " + (g.value.subject ?? "")
          }, null, 8, ai)) : (l(), i("pre", li, y(g.value.text), 1))
        ], 64)) : V("", !0) : (l(), i("p", ei, "Choose a message to see this " + y(e.draft.kind === "base" ? "base template" : "part") + " around real content.", 1))
      ], 10, Qs),
      (l(!0), i(K, null, me(g.value?.warnings ?? [], (le) => (l(), i("p", {
        key: le.code,
        class: "mail-preview-foot mail-preview-warning",
        role: "status"
      }, [
        s(a(P), {
          icon: "tabler:scissors",
          "aria-hidden": "true"
        }),
        t("span", null, y(a(Ya)(le)), 1)
      ]))), 128)),
      R.value ? (l(), i("p", ti, [
        s(a(P), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, y(g.value ? "The preview shows the last version that rendered." : "Nothing to show until it renders.") + " The problem is shown beside the source.", 1)
      ])) : M.value ? (l(), i("p", si, [
        s(a(P), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, y(M.value), 1)
      ])) : (l(), i("p", ii, [
        s(a(P), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        Z(" " + y(e.draft.kind === "message" ? "Filled with the sample values from Variables." : "Your unsaved version around a real message, filled with its sample values."), 1)
      ]))
    ]));
  }
}), oi = { class: "kx-modal-head-icon" }, ri = { class: "kx-modal-head-text" }, ui = { class: "kx-modal-head-sub" }, di = { class: "mail-change-list" }, ci = { class: "mail-muted" }, vi = { class: "mail-field" }, mi = ["for"], fi = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "alert"
}, bi = { class: "mail-failure-body" }, yi = { class: "mail-dependents" }, pi = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, hi = /* @__PURE__ */ ne({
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
    const n = e, d = r, { library: p, go: c } = pe(), _ = b(""), u = be();
    X(() => n.visible, ($) => {
      $ && (_.value = n.suggestedNote ?? "");
    }), we(() => n.visible);
    const h = B(() => {
      const $ = n.saved, S = n.draft, x = [];
      return ($.title !== S.title || $.description !== S.description) && x.push("Name and description"), $.base !== S.base && x.push(`Base template: ${p.title("base", S.base ?? "") ?? S.base}`), $.subject !== S.subject && x.push("Subject"), $.html !== S.html && x.push("HTML"), $.text !== S.text && x.push("Plain text"), (JSON.stringify($.schema.properties) !== JSON.stringify(S.schema.properties) || JSON.stringify($.schema.required ?? []) !== JSON.stringify(S.schema.required ?? [])) && x.push(S.kind === "message" ? "Variables" : "Inputs"), JSON.stringify($.samples) !== JSON.stringify(S.samples) && x.push("Sample values"), x;
    }), C = B(() => n.draft.kind === "message" ? "Email sent after you save uses this version." : `Every message that uses this ${ge[n.draft.kind].toLowerCase()} changes when you save.`), o = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return ($, S) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !e.busy,
      "close-on-escape": !e.busy,
      class: "mail-dialog",
      pt: o,
      "aria-label": "Review changes",
      "onUpdate:visible": S[3] || (S[3] = (x) => {
        x || d("close");
      })
    }, {
      header: N(() => [
        t("span", oi, [
          s(a(P), {
            icon: "tabler:checklist",
            "aria-hidden": "true"
          })
        ]),
        t("span", ri, [
          S[4] || (S[4] = t("span", { class: "kx-modal-head-title" }, "Review changes", -1)),
          t("span", ui, y(e.draft.title), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Keep editing",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: S[2] || (S[2] = (x) => d("close"))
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
          onSubmit: S[1] || (S[1] = Se((x) => d("save", _.value.trim()), ["prevent"]))
        }, [
          t("div", null, [
            S[5] || (S[5] = t("p", { class: "mail-field-label" }, "Changed", -1)),
            t("ul", di, [
              (l(!0), i(K, null, me(h.value, (x) => (l(), i("li", { key: x }, y(x), 1))), 128))
            ])
          ]),
          t("p", ci, y(C.value) + " The previous version stays in History.", 1),
          t("div", vi, [
            t("label", {
              class: "mail-field-label",
              for: a(u)
            }, "Note for History", 8, mi),
            s(a(ve), {
              id: a(u),
              modelValue: _.value,
              "onUpdate:modelValue": S[0] || (S[0] = (x) => _.value = x),
              placeholder: "What changed and why…",
              disabled: e.busy
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          e.dependents ? (l(), i("div", fi, [
            s(a(P), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("div", bi, [
              t("strong", null, y(e.dependents.names.length === 1 ? "1 message would break" : e.dependents.names.length + " messages would break") + ".", 1),
              t("span", null, y(e.dependents.reason), 1),
              t("span", yi, [
                (l(!0), i(K, null, me(e.dependents.names, (x) => (l(), O(a(D), {
                  key: x,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: a(p).title("message", x) ?? x,
                  onClick: (T) => {
                    d("close"), a(c)({ name: "resource", kind: "message", resource: x, section: "content" });
                  }
                }, null, 8, ["label", "onClick"]))), 128))
              ])
            ])
          ])) : e.error ? (l(), i("p", pi, y(e.error), 1)) : V("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), gi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ki = { class: "kx-modal-head-icon" }, $i = { class: "kx-modal-head-text" }, wi = { class: "kx-modal-head-title" }, _i = { class: "mail-field" }, xi = ["for"], Ci = { class: "kx-modal-head-icon" }, Vi = { class: "kx-modal-head-text" }, Si = { class: "kx-modal-head-title" }, Ti = /* @__PURE__ */ ne({
  __name: "InsertMenu",
  props: {
    draft: {},
    face: {}
  },
  emits: ["insert"],
  setup(e, { expose: r, emit: n }) {
    const d = e, p = n, { library: c } = pe(), _ = b(), u = b(""), h = b({});
    async function C(U) {
      try {
        const f = await c.search(U);
        h.value = { ...h.value, [U]: f };
      } catch (f) {
        u.value = se(f, U === "part" ? "The parts could not be loaded." : "The images could not be loaded.");
      }
    }
    function o(U) {
      u.value = "", h.value = {}, C("part"), d.face === "html" && C("asset"), _.value?.toggle(U);
    }
    const $ = b(), S = b();
    we(() => !!$.value);
    function x(U) {
      S.value = void 0, $.value = U;
    }
    function T() {
      const U = $.value, f = S.value;
      $.value = void 0, !(!U || !f) && (U === "part" ? g(f) : J(f, c.title("asset", f) ?? f));
    }
    r({ toggle: o });
    const j = [
      { name: "site.title", label: "Workspace name" },
      { name: "site.url", label: "Workspace address" },
      { name: "sender.name", label: "Sender’s name" },
      { name: "message.subject", label: "Subject" }
    ], w = (U) => ({ label: U, disabled: !0, icon: "tabler:loader-2" });
    async function g(U) {
      u.value = "";
      try {
        p("insert", As(await ie.get({ kind: "part", name: U })));
      } catch (f) {
        u.value = se(f, "The part could not be read.");
      }
    }
    const v = b(), R = b(""), M = be();
    we(() => !!v.value);
    async function J(U, f) {
      u.value = "";
      try {
        await ie.get({ kind: "asset", name: U }), v.value = { name: U, title: f }, R.value = f;
      } catch (I) {
        u.value = se(I, "The image could not be read.");
      }
    }
    function ee() {
      v.value && (p("insert", Es(v.value.name, R.value)), v.value = void 0);
    }
    const ae = B(() => {
      const U = Object.entries(d.draft.schema.properties).map(([m]) => ({
        label: m,
        icon: "tabler:variable",
        command: () => p("insert", d.draft.kind === "part" ? `{{ .${m} }}` : Ms(m))
      })), f = [{
        label: d.draft.kind === "part" ? "Inputs and values" : "Variables and values",
        items: [...U, ...j.map((m) => ({
          label: m.label,
          icon: "tabler:world",
          command: () => p("insert", `{{ ${m.name} }}`)
        }))]
      }], I = h.value.part, k = (I?.items ?? []).filter((m) => !(d.draft.kind === "part" && m.name === d.draft.name));
      if (f.push({ label: "Parts", items: I ? k.length ? [
        ...k.map((m) => ({ label: m.title, icon: ye.part, command: () => {
          g(m.name);
        } })),
        ...I.next_cursor ? [{ label: "Find another part…", icon: "tabler:search", command: () => x("part") }] : []
      ] : [{ label: "There are no parts to include yet.", disabled: !0 }] : [w("Loading parts…")] }), d.face === "html") {
        const m = h.value.asset, L = m?.items ?? [];
        f.push({ label: "Images", items: m ? L.length ? [
          ...L.map((le) => ({ label: le.title, icon: ye.asset, command: () => {
            J(le.name, le.title);
          } })),
          ...m.next_cursor ? [{ label: "Find another image…", icon: "tabler:search", command: () => x("asset") }] : []
        ] : [{ label: "There are no images yet. Upload one in Images.", disabled: !0 }] : [w("Loading images…")] });
      }
      return d.draft.kind === "base" && f.push({ label: "Layout", items: [{
        label: "Message body",
        icon: "tabler:layout-rows",
        command: () => p("insert", Ps)
      }] }), f;
    }), q = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (U, f) => (l(), i(K, null, [
      s(a(Hl), {
        ref_key: "menu",
        ref: _,
        model: ae.value,
        popup: "",
        "aria-label": "Insert into " + (e.face === "html" ? "HTML" : "plain text"),
        pt: { root: { style: "max-height: min(420px, 70vh); overflow-y: auto; min-width: 260px" } }
      }, {
        itemicon: N(({ item: I, class: k }) => [
          I.icon ? (l(), O(a(P), {
            key: 0,
            icon: I.icon,
            class: ce(k),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"])) : V("", !0)
        ]),
        _: 1
      }, 8, ["model", "aria-label"]),
      u.value ? (l(), i("p", gi, y(u.value), 1)) : V("", !0),
      s(a(Ve), {
        visible: !!v.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: q,
        "aria-label": "Insert image",
        "onUpdate:visible": f[2] || (f[2] = (I) => {
          I || (v.value = void 0);
        })
      }, {
        header: N(() => [
          t("span", ki, [
            s(a(P), {
              icon: "tabler:photo-plus",
              "aria-hidden": "true"
            })
          ]),
          t("span", $i, [
            t("span", wi, "Insert " + y(v.value?.title), 1),
            f[6] || (f[6] = t("span", { class: "kx-modal-head-sub" }, "Added at the cursor in HTML.", -1))
          ])
        ]),
        footer: N(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: f[1] || (f[1] = (I) => v.value = void 0)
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
            t("div", _i, [
              t("label", {
                class: "mail-field-label",
                for: a(M)
              }, "Alternative text", 8, xi),
              s(a(ve), {
                id: a(M),
                modelValue: R.value,
                "onUpdate:modelValue": f[0] || (f[0] = (I) => R.value = I),
                autofocus: ""
              }, null, 8, ["id", "modelValue"]),
              f[7] || (f[7] = t("small", { class: "mail-field-hint" }, "Shown when the image does not load, and read aloud by screen readers.", -1))
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible"]),
      s(a(Ve), {
        visible: !!$.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: q,
        "aria-label": $.value === "part" ? "Find a part" : "Find an image",
        "onUpdate:visible": f[5] || (f[5] = (I) => {
          I || ($.value = void 0);
        })
      }, {
        header: N(() => [
          t("span", Ci, [
            s(a(P), {
              icon: $.value === "part" ? a(ye).part : a(ye).asset,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          t("span", Vi, [
            t("span", Si, y($.value === "part" ? "Insert a part" : "Insert an image"), 1),
            f[8] || (f[8] = t("span", { class: "kx-modal-head-sub" }, "Search the library, then insert at the cursor.", -1))
          ])
        ]),
        footer: N(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: f[4] || (f[4] = (I) => $.value = void 0)
          }),
          s(a(D), {
            label: "Insert",
            disabled: !S.value,
            onClick: T
          }, null, 8, ["disabled"])
        ]),
        default: N(() => [
          $.value ? (l(), O(Ge, {
            key: 0,
            modelValue: S.value,
            "onUpdate:modelValue": f[3] || (f[3] = (I) => S.value = I),
            kind: $.value,
            label: $.value === "part" ? "Part" : "Image",
            fluid: "",
            exclude: $.value === "part" && e.draft.kind === "part" ? e.draft.name : void 0,
            placeholder: "Choose…"
          }, null, 8, ["modelValue", "kind", "label", "exclude"])) : V("", !0)
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])
    ], 64));
  }
}), Ri = ["disabled", "inert"], ji = { class: "mail-form" }, Ui = { class: "mail-field" }, Li = ["for"], Ii = { class: "mail-field" }, Ai = ["for"], Ei = { class: "mail-field-hint" }, Ni = { class: "mail-mono" }, Mi = { class: "mail-field" }, Pi = ["for"], zi = { class: "mail-base-row" }, Oi = ["id"], Di = { class: "mail-code-frame mail-code-subject" }, qi = { class: "mail-face-bar" }, Bi = { class: "mail-code-frame mail-code-body" }, Hi = /* @__PURE__ */ ne({
  __name: "SourceEditor",
  props: {
    draft: {},
    problem: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const r = ma(() => import("./CodeEditor-CCN_mhSU.js")), n = e, { go: d } = pe(), p = { base: be(), title: be(), description: be(), face: be() }, c = b("html"), _ = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], u = b(), h = b();
    function C(S) {
      u.value?.insert(S);
    }
    const o = B(() => {
      const S = n.problem;
      if (S)
        return S.face === "html" || S.face === "text" || S.face === "subject" ? S.face : c.value;
    }), $ = B(() => (n.draft.kind === "message" ? "Body" : "Source") + (c.value === "html" ? ", HTML" : ", plain text"));
    return (S, x) => (l(), i("fieldset", {
      class: "mail-source-column",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      s(Za, { label: "Name and description" }, {
        default: N(() => [
          t("div", ji, [
            t("div", Ui, [
              t("label", {
                class: "mail-field-label",
                for: p.title
              }, "Name", 8, Li),
              s(a(ve), {
                id: p.title,
                modelValue: e.draft.title,
                "onUpdate:modelValue": x[0] || (x[0] = (T) => e.draft.title = T)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", Ii, [
              t("label", {
                class: "mail-field-label",
                for: p.description
              }, "Description", 8, Ai),
              s(a(ve), {
                id: p.description,
                modelValue: e.draft.description,
                "onUpdate:modelValue": x[1] || (x[1] = (T) => e.draft.description = T)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("p", Ei, [
              x[9] || (x[9] = Z("Reference ", -1)),
              t("span", Ni, y(e.draft.name), 1),
              Z(", used to " + y(e.draft.kind === "message" ? "send" : "include") + " it. It cannot change.", 1)
            ])
          ])
        ]),
        _: 1
      }),
      e.draft.kind === "message" ? (l(), i(K, { key: 0 }, [
        t("div", Mi, [
          t("label", {
            class: "mail-field-label",
            for: p.base
          }, "Base template", 8, Pi),
          t("div", zi, [
            s(Ge, {
              modelValue: e.draft.base,
              "onUpdate:modelValue": x[2] || (x[2] = (T) => e.draft.base = T),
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
              onClick: x[3] || (x[3] = (T) => a(d)({ name: "resource", kind: "base", resource: e.draft.base, section: "content" }))
            })) : V("", !0)
          ])
        ]),
        t("div", {
          class: ce(["mail-field", { "mail-field-invalid": o.value === "subject" }])
        }, [
          t("span", {
            id: p.face + "-subject",
            class: "mail-field-label"
          }, "Subject", 8, Oi),
          t("div", Di, [
            s(a(r), {
              modelValue: e.draft.subject,
              "onUpdate:modelValue": x[4] || (x[4] = (T) => e.draft.subject = T),
              label: "Subject"
            }, null, 8, ["modelValue"])
          ]),
          e.problem && o.value === "subject" ? (l(), O(ga, {
            key: 0,
            problem: e.problem,
            draft: e.draft
          }, null, 8, ["problem", "draft"])) : V("", !0)
        ], 2)
      ], 64)) : V("", !0),
      t("div", {
        class: ce(["mail-field", { "mail-field-invalid": e.problem && o.value !== "subject" }])
      }, [
        t("div", qi, [
          s(a(Ce), {
            modelValue: c.value,
            "onUpdate:modelValue": x[5] || (x[5] = (T) => c.value = T),
            options: _,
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
            onClick: x[6] || (x[6] = (T) => h.value?.toggle(T))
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
        t("div", Bi, [
          c.value === "html" ? (l(), O(a(r), {
            ref_key: "editor",
            ref: u,
            key: "html",
            modelValue: e.draft.html,
            "onUpdate:modelValue": x[7] || (x[7] = (T) => e.draft.html = T),
            label: $.value
          }, null, 8, ["modelValue", "label"])) : (l(), O(a(r), {
            ref_key: "editor",
            ref: u,
            key: "text",
            modelValue: e.draft.text,
            "onUpdate:modelValue": x[8] || (x[8] = (T) => e.draft.text = T),
            label: $.value
          }, null, 8, ["modelValue", "label"]))
        ]),
        e.problem && o.value !== "subject" ? (l(), O(ga, {
          key: 0,
          problem: e.problem,
          draft: e.draft
        }, null, 8, ["problem", "draft"])) : V("", !0)
      ], 2),
      s(Ti, {
        ref_key: "inserter",
        ref: h,
        draft: e.draft,
        face: c.value,
        onInsert: C
      }, null, 8, ["draft", "face"])
    ], 8, Ri));
  }
}), Fi = { class: "mail-value-field" }, Ji = {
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
  setup(e, { emit: r }) {
    const n = e, d = Ka(e, "modelValue"), p = r, c = (g) => g === null || ["string", "number", "boolean"].includes(typeof g), _ = (g) => g === void 0 || Array.isArray(g) && g.every(c), u = (g) => g === void 0 || !!g && typeof g == "object" && !Array.isArray(g) && Object.values(g).every((v) => typeof v == "string"), h = b(!1);
    X(() => n.type, () => {
      h.value = !1;
    });
    const C = B(() => h.value ? "written" : n.type === "array" ? _(d.value) ? "list" : "written" : n.type === "object" ? u(d.value) ? "record" : "written" : n.type), o = B({
      get: () => Array.isArray(d.value) ? d.value.map((g) => g === null ? "" : String(g)).join(`
`) : "",
      set: (g) => {
        const v = g.split(`
`).map((M) => M.trim()).filter(Boolean), R = n.itemType === "number" || n.itemType === "integer";
        d.value = v.length ? v.map((M) => R && M !== "" && !Number.isNaN(Number(M)) ? Number(M) : M) : void 0;
      }
    }), $ = b([]);
    X(d, (g) => {
      if (C.value !== "record") return;
      const v = g ?? {};
      JSON.stringify(Object.fromEntries($.value.filter((R) => R.key).map((R) => [R.key, R.value]))) !== JSON.stringify(v) && ($.value = Object.entries(v).map(([R, M]) => ({ key: R, value: M })));
    }, { immediate: !0 });
    function S() {
      const g = $.value.filter((v) => v.key.trim());
      d.value = g.length ? Object.fromEntries(g.map((v) => [v.key.trim(), v.value])) : void 0;
    }
    const x = b(""), T = b("");
    X([d, C], () => {
      C.value === "written" && !T.value && (x.value = d.value === void 0 ? "" : JSON.stringify(d.value, null, 2));
    }, { immediate: !0 });
    function j(g) {
      if (x.value = g, !g.trim()) {
        T.value = "", d.value = void 0;
        return;
      }
      try {
        const v = JSON.parse(g), R = n.type === "array" ? Array.isArray(v) : !!v && typeof v == "object" && !Array.isArray(v);
        T.value = R ? "" : n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.', R && (d.value = v);
      } catch {
        T.value = n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.';
      }
    }
    X(T, (g) => p("invalid", g), { immediate: !0 });
    const w = [{ label: "Yes", value: !0 }, { label: "No", value: !1 }];
    return (g, v) => (l(), i("div", Fi, [
      C.value === "string" ? (l(), O(a(ve), {
        key: 0,
        "model-value": typeof d.value == "string" ? d.value : "",
        "aria-label": e.label,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": v[0] || (v[0] = (R) => d.value = R || void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : C.value === "number" || C.value === "integer" ? (l(), O(a(Jl), {
        key: 1,
        "model-value": typeof d.value == "number" ? d.value : null,
        "aria-label": e.label,
        "max-fraction-digits": C.value === "integer" ? 0 : 6,
        "use-grouping": !1,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": v[1] || (v[1] = (R) => d.value = R ?? void 0)
      }, null, 8, ["model-value", "aria-label", "max-fraction-digits", "disabled"])) : C.value === "boolean" ? (l(), O(a(Ce), {
        key: 2,
        "model-value": typeof d.value == "boolean" ? d.value : null,
        options: w,
        "option-label": "label",
        "option-value": "value",
        "aria-label": e.label,
        disabled: e.disabled,
        "onUpdate:modelValue": v[2] || (v[2] = (R) => d.value = typeof R == "boolean" ? R : void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : C.value === "list" ? (l(), O(a(ba), {
        key: 3,
        modelValue: o.value,
        "onUpdate:modelValue": v[3] || (v[3] = (R) => o.value = R),
        "aria-label": e.label,
        rows: "3",
        "auto-resize": "",
        disabled: e.disabled,
        fluid: "",
        placeholder: "One item per line"
      }, null, 8, ["modelValue", "aria-label", "disabled"])) : C.value === "record" ? (l(), i(K, { key: 4 }, [
        (l(!0), i(K, null, me($.value, (R, M) => (l(), i("div", {
          key: M,
          class: "mail-value-entry"
        }, [
          s(a(ve), {
            modelValue: R.key,
            "onUpdate:modelValue": [(J) => R.key = J, S],
            "aria-label": e.label + ", name " + (M + 1),
            placeholder: "Name",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(ve), {
            modelValue: R.value,
            "onUpdate:modelValue": [(J) => R.value = J, S],
            "aria-label": e.label + ", value " + (M + 1),
            placeholder: "Value",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(D), {
            text: "",
            severity: "secondary",
            size: "small",
            "aria-label": "Remove " + (R.key || "entry"),
            disabled: e.disabled,
            onClick: (J) => {
              $.value.splice(M, 1), S();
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
          onClick: v[4] || (v[4] = (R) => $.value.push({ key: "", value: "" }))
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
          "model-value": x.value,
          "aria-label": e.label,
          rows: "3",
          "auto-resize": "",
          class: "mail-mono-input",
          invalid: !!T.value,
          disabled: e.disabled,
          fluid: "",
          "onUpdate:modelValue": j
        }, null, 8, ["model-value", "aria-label", "invalid", "disabled"]),
        T.value ? (l(), i("small", Ji, y(T.value), 1)) : V("", !0)
      ], 64)),
      (e.type === "array" || e.type === "object") && C.value !== "written" ? (l(), O(a(D), {
        key: 6,
        link: "",
        size: "small",
        class: "mail-inline-link",
        label: "Write it as data",
        disabled: e.disabled,
        onClick: v[5] || (v[5] = (R) => h.value = !0)
      }, null, 8, ["disabled"])) : V("", !0)
    ]));
  }
}), Wi = ["disabled", "inert"], Ki = { class: "mail-sr-only" }, Yi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Gi = {
  key: 1,
  class: "mail-muted"
}, Zi = ["aria-label"], Qi = { class: "mail-variable-grid" }, Xi = { class: "mail-field" }, en = { class: "mail-field" }, an = { class: "mail-field" }, ln = ["id"], tn = { class: "mail-variable-check" }, sn = { class: "mail-field" }, nn = { class: "mail-variable-values" }, on = {
  key: 0,
  class: "mail-field"
}, rn = { class: "mail-field" }, un = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, dn = /* @__PURE__ */ ne({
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
    function _(T) {
      const j = new Set(T.schema.required ?? []);
      return Object.entries(T.schema.properties).map(([w, g]) => {
        const v = g.items;
        return {
          id: c++,
          name: w,
          schema: g,
          title: typeof g.title == "string" ? g.title : "",
          type: p.some((R) => R.value === g.type) ? g.type : "string",
          itemType: typeof v?.type == "string" ? v.type : void 0,
          required: j.has(w),
          description: typeof g.description == "string" ? g.description : "",
          sample: T.samples[w],
          fallback: g.default,
          valueErrors: { sample: "", fallback: "" }
        };
      });
    }
    const u = b([]);
    u.value = _(n.draft), X(() => n.draft, (T) => {
      u.value = _(T);
    });
    function h(T, j) {
      if (j === void 0) return !0;
      switch (T.type) {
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
    function C(T, j) {
      T.type = j, h(T, T.sample) || (T.sample = void 0), h(T, T.fallback) || (T.fallback = void 0);
    }
    const o = B(() => u.value.map((T) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(T.name) ? u.value.some((j) => j !== T && j.name === T.name) ? "Another one has this name." : T.valueErrors.sample || T.valueErrors.fallback || "" : "Use letters, digits and underscores, starting with a letter."));
    X(o, (T) => d("invalid", T.some(Boolean)), { immediate: !0 }), X(u, (T) => {
      if (o.value.some(Boolean)) return;
      const j = {}, w = {};
      for (const v of T) {
        const R = { ...v.schema, type: v.type };
        for (const [M, J] of [["title", v.title], ["description", v.description]])
          J ? R[M] = J : delete R[M];
        v.fallback !== void 0 ? R.default = v.fallback : delete R.default, j[v.name] = R, v.sample !== void 0 && (w[v.name] = v.sample);
      }
      const g = T.filter((v) => v.required).map((v) => v.name);
      n.draft.schema = { ...n.draft.schema, properties: j, required: g.length ? g : void 0 }, n.draft.samples = w;
    }, { deep: !0 });
    function $() {
      let T = u.value.length + 1;
      for (; u.value.some((j) => j.name === `value_${T}`); ) T++;
      u.value.push({
        id: c++,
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
    const S = B(() => n.draft.kind === "part"), x = B(() => n.problem && (n.problem.face === "variables" || n.problem.face === "samples") ? `${Kt[n.problem.face]}: ${n.problem.engine ?? n.problem.message}` : "");
    return (T, j) => (l(), i("fieldset", {
      class: "mail-variables",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      t("legend", Ki, y(e.label), 1),
      x.value ? (l(), i("p", Yi, y(x.value), 1)) : V("", !0),
      u.value.length ? (l(), i("ul", {
        key: 2,
        class: "mail-variable-list",
        "aria-label": e.label
      }, [
        (l(!0), i(K, null, me(u.value, (w, g) => (l(), i("li", {
          key: w.id,
          class: ce(["mail-variable-card", { "mail-variable-invalid": o.value[g] }])
        }, [
          t("div", Qi, [
            t("label", Xi, [
              j[0] || (j[0] = t("span", { class: "mail-field-label" }, "Name in templates", -1)),
              s(a(ve), {
                modelValue: w.name,
                "onUpdate:modelValue": (v) => w.name = v,
                class: "mail-mono-input",
                invalid: !!o.value[g] && !w.valueErrors.sample && !w.valueErrors.fallback
              }, null, 8, ["modelValue", "onUpdate:modelValue", "invalid"])
            ]),
            t("label", en, [
              j[1] || (j[1] = t("span", { class: "mail-field-label" }, "Label", -1)),
              s(a(ve), {
                modelValue: w.title,
                "onUpdate:modelValue": (v) => w.title = v,
                placeholder: w.name
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            t("div", an, [
              t("span", {
                id: "type-" + w.id,
                class: "mail-field-label"
              }, "Type", 8, ln),
              s(a(Fe), {
                "model-value": w.type,
                options: p,
                "option-label": "label",
                "option-value": "value",
                "append-to": "self",
                "aria-labelledby": "type-" + w.id,
                "onUpdate:modelValue": (v) => C(w, v)
              }, null, 8, ["model-value", "aria-labelledby", "onUpdate:modelValue"])
            ]),
            t("label", tn, [
              s(a(Fl), {
                modelValue: w.required,
                "onUpdate:modelValue": (v) => w.required = v,
                binary: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j[2] || (j[2] = t("span", null, "Required", -1))
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-variable-remove",
              "aria-label": "Remove " + w.name,
              title: "Remove " + w.name,
              onClick: (v) => u.value.splice(g, 1)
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
          t("label", sn, [
            j[3] || (j[3] = t("span", { class: "mail-field-label" }, "Description", -1)),
            s(a(ve), {
              modelValue: w.description,
              "onUpdate:modelValue": (v) => w.description = v,
              placeholder: "What senders put here"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          t("div", nn, [
            S.value ? (l(), i("div", on, [
              j[4] || (j[4] = t("span", { class: "mail-field-label" }, "Default", -1)),
              s(Ja, {
                modelValue: w.fallback,
                "onUpdate:modelValue": (v) => w.fallback = v,
                type: w.type,
                "item-type": w.itemType,
                label: "Default of " + w.name,
                onInvalid: (v) => w.valueErrors.fallback = v
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])) : V("", !0),
            t("div", rn, [
              j[5] || (j[5] = t("span", { class: "mail-field-label" }, "Sample value", -1)),
              s(Ja, {
                modelValue: w.sample,
                "onUpdate:modelValue": (v) => w.sample = v,
                type: w.type,
                "item-type": w.itemType,
                label: "Sample value of " + w.name,
                onInvalid: (v) => w.valueErrors.sample = v
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])
          ]),
          o.value[g] ? (l(), i("small", un, y(w.name) + ": " + y(o.value[g]), 1)) : V("", !0)
        ], 2))), 128))
      ], 8, Zi)) : (l(), i("p", Gi, y(e.draft.title) + " takes no " + y(e.label.toLowerCase()) + " yet.", 1)),
      t("div", null, [
        s(a(D), {
          label: S.value ? "Add input" : "Add variable",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: $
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
    ], 8, Wi));
  }
}), cn = { class: "kx-modal-head-icon" }, vn = {
  key: 0,
  class: "kx-modal-head-text"
}, mn = { class: "kx-modal-head-title" }, fn = {
  key: 0,
  class: "kx-modal-head-sub"
}, bn = {
  key: 1,
  class: "kx-modal-head-sub"
}, yn = {
  key: 0,
  class: "mail-form"
}, pn = { class: "mail-face-bar" }, hn = {
  key: 0,
  class: "mail-version-subject"
}, gn = { class: "mail-mono-block" }, kn = {
  key: 1,
  class: "mail-code-frame mail-code-version"
}, $n = /* @__PURE__ */ ne({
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
    const n = ma(() => import("./CodeEditor-CCN_mhSU.js")), d = ma(() => import("./DiffView-CWHbdsJf.js")), p = e, c = r;
    we(() => !!p.revision);
    const _ = b("version"), u = b("html");
    X(() => p.revision, (j) => {
      j && (_.value = p.compare ? "compare" : "version", u.value = "html");
    });
    const h = [{ label: "This version", value: "version" }, { label: "Compare with current", value: "compare" }], C = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], o = B(() => !p.included && p.revision?.version === p.current.revision), $ = B(() => {
      const j = p.revision;
      return j ? p.included || j.state === "original" && j.action === "reset" ? `${p.current.title}: the version included with ${p.current.origin_label}` : `${p.current.title}, version ${j.version}` : "";
    }), S = B(() => p.revision ? u.value === "html" ? p.revision.content.html : p.revision.content.text : ""), x = B(() => u.value === "html" ? p.current.html : p.current.text), T = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (j, w) => (l(), O(a(Ve), {
      visible: !!e.revision,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-wide",
      pt: T,
      "aria-label": $.value,
      closable: !1,
      "close-on-escape": !e.busy,
      "onUpdate:visible": w[5] || (w[5] = (g) => {
        g || c("close");
      })
    }, {
      header: N(() => [
        t("span", cn, [
          s(a(P), {
            icon: "tabler:history",
            "aria-hidden": "true"
          })
        ]),
        e.revision ? (l(), i("span", vn, [
          t("span", mn, y($.value), 1),
          e.included ? (l(), i("span", fn, "Compare it with your customized version, or reset to it.")) : (l(), i("span", bn, y(a(wa)[e.revision.action]) + " by " + y(a(Te)(e.revision.author_label, e.revision.author)) + " · " + y(a(Ye)(e.revision.created_at)), 1))
        ])) : V("", !0)
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Close",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: w[2] || (w[2] = (g) => c("close"))
        }, null, 8, ["disabled"]),
        e.revision && e.included ? (l(), O(a(D), {
          key: 0,
          label: "Reset to original",
          loading: e.busy,
          onClick: w[3] || (w[3] = (g) => c("reset"))
        }, {
          icon: N(() => [
            s(a(P), {
              icon: "tabler:arrow-back-up",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading"])) : e.revision && !o.value ? (l(), O(a(D), {
          key: 1,
          label: "Restore this version",
          loading: e.busy,
          onClick: w[4] || (w[4] = (g) => c("restore", e.revision))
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
        e.revision ? (l(), i("div", yn, [
          t("div", pn, [
            o.value ? V("", !0) : (l(), O(a(Ce), {
              key: 0,
              modelValue: _.value,
              "onUpdate:modelValue": w[0] || (w[0] = (g) => _.value = g),
              options: h,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Show"
            }, null, 8, ["modelValue"])),
            s(a(Ce), {
              modelValue: u.value,
              "onUpdate:modelValue": w[1] || (w[1] = (g) => u.value = g),
              options: C,
              "option-label": "label",
              "option-value": "value",
              "allow-empty": !1,
              "aria-label": "Format"
            }, null, 8, ["modelValue"])
          ]),
          e.revision.content.subject !== void 0 && _.value === "version" ? (l(), i("p", hn, [
            w[6] || (w[6] = t("span", { class: "mail-muted" }, "Subject", -1)),
            w[7] || (w[7] = Z()),
            t("span", gn, y(e.revision.content.subject), 1)
          ])) : V("", !0),
          _.value === "version" ? (l(), i("div", kn, [
            (l(), O(a(n), {
              key: u.value,
              "model-value": S.value,
              label: $.value + (u.value === "html" ? ", HTML" : ", plain text"),
              "read-only": ""
            }, null, 8, ["model-value", "label"]))
          ])) : (l(), O(a(d), {
            key: "diff-" + u.value,
            before: S.value,
            after: x.value,
            "before-label": e.included || e.revision.state === "original" && e.revision.action === "reset" ? "Included version" : "Version " + e.revision.version,
            "after-label": "Current version"
          }, null, 8, ["before", "after", "before-label"]))
        ])) : V("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label", "close-on-escape"]));
  }
}), wn = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, _n = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, xn = {
  key: 2,
  class: "mail-muted",
  role: "status"
}, Cn = {
  key: 3,
  class: "mail-history"
}, Vn = { class: "mail-history-head" }, Sn = { class: "mail-history-main" }, Tn = { class: "mail-history-title" }, Rn = { class: "mail-sub" }, jn = {
  key: 0,
  class: "mail-history-note"
}, Un = {
  key: 0,
  class: "mail-history-actions"
}, Ln = {
  key: 4,
  class: "mail-more"
}, In = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, An = /* @__PURE__ */ ne({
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
      e.error ? (l(), i("div", wn, [
        t("span", null, y(e.error), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: n[0] || (n[0] = (d) => r.$emit("retry"))
        })
      ])) : e.loading && !e.revisions.length ? (l(), i("p", _n, [
        s(a(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        n[2] || (n[2] = Z("Loading history…", -1))
      ])) : e.revisions.length ? (l(), i("ol", Cn, [
        (l(!0), i(K, null, me(e.revisions, (d) => (l(), i("li", {
          key: d.seq,
          class: "mail-history-row"
        }, [
          t("div", Vn, [
            t("div", Sn, [
              t("span", Tn, [
                Z(" Version " + y(d.version) + " · " + y(a(wa)[d.action]) + y(d.restored_from ? " from version " + d.restored_from : "") + " ", 1),
                d.version === e.resource.revision ? (l(), O(a(Ue), {
                  key: 0,
                  severity: "success",
                  value: "Current",
                  class: "kx-tag-sm"
                })) : V("", !0)
              ]),
              t("span", Rn, y(a(Te)(d.author_label, d.author)) + " · " + y(a(Ye)(d.created_at)), 1),
              d.note ? (l(), i("span", jn, y(d.note), 1)) : V("", !0)
            ]),
            a(Qa)(d) ? (l(), i("div", Un, [
              s(a(D), {
                label: "Show this version",
                disabled: e.busy !== void 0,
                severity: "secondary",
                text: "",
                size: "small",
                onClick: (p) => r.$emit("show", d)
              }, {
                icon: N(() => [
                  s(a(P), {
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
      ])) : (l(), i("p", xn, y(e.resource.title) + " has not been changed yet. Each saved change is kept here, newest first. ", 1)),
      e.more && e.revisions.length ? (l(), i("div", Ln, [
        e.moreError ? (l(), i("span", In, y(e.moreError), 1)) : V("", !0),
        s(a(D), {
          label: e.moreError ? "Retry" : "Show older versions",
          severity: "secondary",
          outlined: "",
          loading: e.loading,
          onClick: n[1] || (n[1] = (d) => r.$emit("more"))
        }, null, 8, ["label", "loading"])
      ])) : V("", !0)
    ], 64));
  }
});
function En(e, r, n, d) {
  const p = d?.used_by?.messages?.length ?? 0, c = d?.used_by?.recent_senders?.find((h) => h.origin);
  return {
    content: {
      message: { title: "Message", description: "What recipients read." + (c?.origin ? ` Sent recently by “${oa(c.origin)}”.` : "") },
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
function Nn(e) {
  return e?.state !== "customized" ? "" : `Customized by ${Te(e.author_label, e.author)} ${Ml(e.updated_at)} from the version included with ${e.origin_label}.`;
}
function Mn(e) {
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
function Pn(e) {
  const r = ke([]), n = b(!1), d = b(""), p = b(""), c = b(), _ = _e();
  async function u() {
    const C = _();
    n.value = !0;
    try {
      const o = await ie.history(e.value);
      if (!C()) return;
      r.value = o.items, c.value = o.next_cursor, d.value = p.value = "";
    } catch (o) {
      if (!C()) return;
      d.value = ra(o) ? "" : se(o, "History could not be loaded.");
    } finally {
      C() && (n.value = !1);
    }
  }
  async function h() {
    const C = c.value;
    if (!C || n.value) return;
    const o = _();
    n.value = !0;
    try {
      const $ = await ie.history(e.value, C);
      if (!o()) return;
      const S = new Set(r.value.map((x) => x.seq));
      r.value = [...r.value, ...$.items.filter((x) => !S.has(x.seq))], c.value = $.next_cursor, p.value = "";
    } catch ($) {
      o() && (p.value = se($, "Older versions could not be loaded."));
    } finally {
      o() && (n.value = !1);
    }
  }
  return { revisions: r, historyLoading: n, historyError: d, historyMoreError: p, historyCursor: c, loadHistory: u, loadOlderHistory: h };
}
const zn = { class: "kx-modal-head-icon mail-head-warn" }, On = { class: "kx-modal-head-text" }, Dn = { class: "kx-modal-head-title" }, qn = { class: "mail-dialog-text" }, Bn = {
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
    function c(_) {
      d("close"), _();
    }
    return (_, u) => (l(), O(a(Ve), {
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
      header: N(() => [
        t("span", zn, [
          s(a(P), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          })
        ]),
        t("span", On, [
          t("span", Dn, y(e.refusal?.header), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Close",
          autofocus: "",
          onClick: u[0] || (u[0] = (h) => d("close"))
        })
      ]),
      default: N(() => [
        t("p", qn, y(e.refusal?.message), 1),
        e.refusal?.links.length ? (l(), i("ul", Bn, [
          (l(!0), i(K, null, me(e.refusal.links, (h) => (l(), i("li", {
            key: h.label
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (C) => c(h.open)
            }, {
              default: N(() => [
                s(a(P), {
                  icon: h.icon ?? "tabler:mail",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                t("span", null, y(h.label), 1)
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : V("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label"]));
  }
}), Hn = { class: "mail-stack" }, Fn = {
  key: 0,
  class: "mail-group",
  "aria-labelledby": "used-by-messages"
}, Jn = {
  key: 0,
  class: "mail-muted"
}, Wn = {
  key: 1,
  class: "mail-list"
}, Kn = { key: 1 }, Yn = {
  key: 1,
  class: "mail-group",
  "aria-labelledby": "used-by-recent"
}, Gn = { class: "mail-group-head" }, Zn = {
  key: 0,
  class: "mail-muted"
}, Qn = {
  key: 1,
  class: "mail-list"
}, Xn = { class: "mail-list-main" }, eo = {
  key: 0,
  class: "mail-sub"
}, ao = { class: "mail-muted" }, lo = /* @__PURE__ */ ne({
  __name: "UsedBy",
  props: {
    resource: {}
  },
  setup(e) {
    const r = e, { library: n, go: d, capabilities: p } = pe(), c = B(() => (r.resource.used_by?.messages ?? []).map((u) => ({
      name: u,
      title: n.title("message", u)
    }))), _ = B(() => r.resource.used_by?.recent_senders ?? []);
    return (u, h) => (l(), i("div", Hn, [
      e.resource.kind === "base" || e.resource.kind === "asset" ? (l(), i("section", Fn, [
        h[1] || (h[1] = t("h2", {
          id: "used-by-messages",
          class: "mail-label"
        }, "Messages", -1)),
        c.value.length ? (l(), i("ul", Wn, [
          (l(!0), i(K, null, me(c.value, (C) => (l(), i("li", {
            key: C.name
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (o) => a(d)({ name: "resource", kind: "message", resource: C.name, section: "content" })
            }, {
              default: N(() => [
                s(a(P), {
                  icon: a(ye).message,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                C.title === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i("span", Kn, y(C.title), 1))
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : (l(), i("p", Jn, "No messages " + y(e.resource.kind === "asset" ? "show" : "use") + " " + y(e.resource.title) + ".", 1))
      ])) : e.resource.kind === "message" ? (l(), i("section", Yn, [
        t("div", Gn, [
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
            onClick: h[0] || (h[0] = (C) => a(d)({ name: "activity", template: e.resource.name }))
          })) : V("", !0)
        ]),
        _.value.length ? (l(), i("ul", Qn, [
          (l(!0), i(K, null, me(_.value, (C) => (l(), i("li", {
            key: C.sender + (C.origin?.id ?? ""),
            class: "mail-list-row"
          }, [
            s(a(P), {
              icon: C.origin ? "tabler:bolt" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            t("span", Xn, [
              t("span", null, y(a(Te)(C.sender_label, C.sender)), 1),
              C.origin ? (l(), i("span", eo, y(a(oa)(C.origin)), 1)) : V("", !0)
            ]),
            t("span", ao, y(a(he)(C.count, "message")), 1)
          ]))), 128))
        ])) : (l(), i("p", Zn, "Nobody has sent " + y(e.resource.title) + " recently.", 1))
      ])) : V("", !0)
    ]));
  }
}), to = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, so = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, io = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, no = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, oo = {
  key: 1,
  class: "mail-muted mail-blocked",
  role: "status"
}, ro = {
  key: 2,
  class: "mail-muted mail-blocked",
  role: "status"
}, uo = {
  key: 3,
  class: "kx-notice warn mail-block",
  role: "alert"
}, co = {
  key: 4,
  class: "kx-err mail-error",
  role: "alert"
}, vo = {
  key: 5,
  class: "kx-notice info mail-block",
  role: "status"
}, mo = {
  key: 6,
  class: "kx-notice mail-customized"
}, fo = { class: "mail-customized-text" }, bo = { class: "mail-editor-layout" }, yo = /* @__PURE__ */ ne({
  __name: "ResourcePage",
  props: {
    kind: {},
    name: {},
    section: {}
  },
  setup(e) {
    const r = e, { library: n, capabilities: d, delivery: p, go: c, create: _, setDirty: u, setTitle: h } = pe(), C = B(() => ({ kind: r.kind, name: r.name })), o = ke(), $ = b(), S = b(!0), x = b(!1), T = b(!1), j = b(""), w = b(), g = _e(), v = B(() => !!$.value && !!o.value && !Us($.value, o.value));
    X(v, (W) => u(W), { immediate: !0 }), sa(() => u(!1));
    async function R(W = {}) {
      const F = g();
      try {
        const Q = await ie.get(C.value);
        if (!F()) return;
        const ue = W.keepDraft && v.value;
        if (ue && o.value && Q.revision !== o.value.revision) {
          w.value = { revision: Q.revision, by: Te(Q.author_label, Q.author) || "Someone" };
          return;
        }
        o.value = Q, ue || ($.value = xe(Q), M.value = void 0), h(Q.title), w.value = void 0, x.value = T.value = !1, j.value = "";
      } catch (Q) {
        if (!F()) return;
        x.value = ra(Q), T.value = Ke(Q), j.value = x.value || T.value ? "" : se(Q, "This resource could not be loaded."), x.value && (o.value = void 0, $.value = void 0);
      } finally {
        F() && (S.value = !1);
      }
    }
    const M = b(), { revisions: J, historyLoading: ee, historyError: ae, historyMoreError: q, historyCursor: U, loadHistory: f, loadOlderHistory: I } = Pn(C);
    async function k() {
      await Promise.all([R({ keepDraft: !0 }), f()]);
    }
    We(k), Le("mail.library", () => {
      k();
    });
    const m = b(), L = b(""), le = b(!1), oe = b(""), te = b(), E = B(() => o.value?.title ?? r.name), A = B(() => En(r.kind, r.section, E.value, o.value)), Y = B(() => Nn(o.value)), z = B(() => Mn(o.value)), H = b(), G = b(), re = b(!1), Re = B(() => G.value ?? H.value);
    X(() => JSON.stringify($.value), () => {
      G.value = void 0;
    });
    const fl = B(() => !!Re.value || re.value || !!w.value), Ra = B(() => w.value ? "Discard your changes to load the newer version first." : re.value ? "Fix the variables first." : Re.value ? "Fix the error first." : ""), ja = b(!1);
    function da(W, F) {
      ja.value = ["invalid_config", "from_name_invalid"].includes($e(W) ?? ""), le.value = ["mail_revision_conflict", "mail_preview_stale"].includes($e(W) ?? ""), le.value && k(), L.value = se(W, F);
    }
    function Ua() {
      if (!o.value) return;
      const W = !!w.value;
      $.value = xe(o.value), w.value = void 0, G.value = void 0, M.value = void 0, W && R();
    }
    const Ie = b(!1), Ze = b(""), Qe = b();
    function bl() {
      Ze.value = "", Qe.value = void 0, Ie.value = !0;
    }
    async function yl(W) {
      const F = o.value, Q = $.value;
      if (!(!F || !Q || m.value !== void 0)) {
        m.value = "save", Ze.value = L.value = oe.value = "", Qe.value = void 0;
        try {
          const ue = M.value, de = ue && JSON.stringify(Q) === JSON.stringify({ ...xe(ue.content), kind: F.kind, name: F.name }), je = de ? await ie.restore(C.value, ue.seq, F.revision, W || void 0) : await ie.update(Q, F.revision, W || void 0);
          o.value = { ...F, ...je }, $.value = xe(o.value), Ie.value = !1, oe.value = de ? `Version ${ue.version} from ${Ye(ue.created_at)} is now in effect.` : `Saved ${je.title}.${r.kind === "message" ? "" : " Every message that uses it has the change."}`, M.value = void 0, await k();
        } catch (ue) {
          const de = Je(ue), je = de?.resource?.kind === Q.kind && de.resource.name === Q.name;
          de?.dependents?.length && !je ? Qe.value = { names: de.dependents, reason: de.reasons?.[0]?.message ?? de.message } : de ? (G.value = de, Ie.value = !1) : ["mail_revision_conflict", "mail_preview_stale"].includes($e(ue) ?? "") ? (Ie.value = !1, await R({ keepDraft: !0 })) : Ze.value = se(ue, `${Q.title} could not be saved.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    async function pl() {
      const W = o.value;
      if (!(!W || m.value !== void 0)) {
        m.value = "test", L.value = oe.value = "";
        try {
          await ie.sendTest(W.name), oe.value = d.value?.administer_delivery ? "The test is queued for delivery to you with the sample values. Activity shows when it is delivered." : "The test is queued for delivery to you with the sample values.";
        } catch (F) {
          da(F, "The test could not be sent.");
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
        m.value = "reset", L.value = oe.value = "", le.value = !1;
        try {
          o.value = await ie.reset(C.value, W.revision), $.value = xe(o.value), oe.value = `${W.title} is back to the original. Your changes are in History.`, await k();
        } catch (Q) {
          da(Q, `${W.title} could not be reset.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    const Oe = b(), Ia = b(!1), Aa = b(!1);
    function Ea(W, F = !1, Q = !1) {
      Ia.value = F, Aa.value = Q, Oe.value = W;
    }
    async function Na(W) {
      const F = C.value;
      m.value = W.seq, L.value = "";
      try {
        const Q = await ie.revision(F, W.seq);
        if (C.value.kind === F.kind && C.value.name === F.name) return Q;
      } catch (Q) {
        C.value.kind === F.kind && C.value.name === F.name && (L.value = se(Q, "This version could not be loaded."));
      } finally {
        m.value === W.seq && (m.value = void 0);
      }
    }
    async function hl(W) {
      const F = await Na(W);
      F && Ea(F);
    }
    async function Ma(W) {
      const F = o.value;
      if (!F || m.value !== void 0 || v.value && !await Me.confirm({
        header: `Replace your unsaved changes with version ${W.version}?`,
        message: "Your unsaved changes to this resource are discarded. The saved version stays as it is until you save.",
        acceptLabel: "Load this version",
        rejectLabel: "Keep my changes"
      })) return;
      const Q = "content" in W ? W : await Na(W);
      if (!Q) return;
      $.value = { ...xe(Q.content), kind: F.kind, name: F.name }, M.value = Q, Oe.value = void 0, L.value = "";
      const ue = `Version ${Q.version} is loaded as your draft. Review and save to restore it.`;
      r.section === "content" ? oe.value = ue : (ca = ue, c({ name: "resource", kind: r.kind, resource: r.name, section: "content" }));
    }
    function Pa(W, F, Q) {
      const ue = W.kind === "base" ? "use" : "include";
      te.value = {
        header: `${W.title} is in use`,
        get message() {
          const de = F.map((je) => n.title("message", je) ?? je);
          return `${he(F.length, "message")} ${F.length === 1 ? ue + "s" : ue} it: ${de.join(", ")}. Remove it from ${F.length === 1 ? "that message" : "them"} first.`;
        },
        links: F.map((de) => ({ get label() {
          return n.title("message", de) ?? de;
        }, open: () => c({ name: "resource", kind: "message", resource: de, section: "content" }) }))
      };
    }
    async function gl() {
      const W = o.value;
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
          await ie.remove(C.value, W.revision), u(!1), c({ name: "library", section: ha(r.kind) });
        } catch (ue) {
          const de = Je(ue);
          de?.dependents?.length ? Pa(W, de.dependents) : da(ue, `${W.title} could not be deleted.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    function kl() {
      const W = o.value;
      W && _({ kind: r.kind, from: { kind: W.kind, name: W.name } });
    }
    const $l = B(() => r.kind === "base" ? o.value?.used_by?.messages : void 0), ea = B(() => m.value === "save");
    R(), X(() => r.section, (W) => {
      W === "history" && !J.value.length && f();
    }, { immediate: !0 });
    let ca = "";
    return X(() => r.section, () => {
      oe.value = ca, ca = "", L.value = "";
    }), (W, F) => (l(), i(K, null, [
      x.value ? (l(), O(ua, {
        key: 0,
        icon: "tabler:file-off",
        title: "This resource no longer exists",
        hint: "It was deleted while you were away.",
        cta: "All " + a($a)[e.kind].toLowerCase(),
        "cta-icon": "tabler:table",
        onCta: F[0] || (F[0] = (Q) => a(c)({ name: "library", section: a(ha)(e.kind) }))
      }, null, 8, ["cta"])) : T.value ? (l(), i("p", to, [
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
          o.value ? {
            name: "actions",
            fn: N(() => [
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
                o.value.state === "created" ? (l(), O(a(D), {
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
        j.value ? (l(), i("div", so, [
          t("span", null, y(j.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: F[1] || (F[1] = (Q) => k())
          })
        ])) : S.value ? (l(), i("p", io, [
          s(a(P), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          Z("Loading " + y(E.value) + "…", 1)
        ])) : V("", !0),
        o.value && $.value ? (l(), i(K, { key: 2 }, [
          w.value ? (l(), i("p", no, [
            s(a(P), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("span", null, [
              Z(y(w.value.by) + " saved " + y(o.value.title) + " while you were editing. Discard your changes to load theirs, or compare first. ", 1),
              s(a(D), {
                link: "",
                size: "small",
                class: "mail-inline-link",
                label: "Discard and load",
                onClick: Ua
              })
            ])
          ])) : V("", !0),
          v.value && Ra.value && !w.value ? (l(), i("p", oo, y(Ra.value), 1)) : e.kind === "message" && !v.value && Xe.value ? (l(), i("p", ro, [
            Z(y(Xe.value) + " ", 1),
            a(d)?.administer_delivery && a(p) && !a(p).configured ? (l(), O(a(D), {
              key: 0,
              link: "",
              size: "small",
              class: "mail-inline-link",
              label: "Open delivery settings",
              onClick: F[2] || (F[2] = (Q) => a(fa)(Q.currentTarget, "/system/settings/mail"))
            })) : V("", !0)
          ])) : V("", !0),
          L.value && le.value ? (l(), i("p", uo, [
            s(a(P), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            Z(y(L.value), 1)
          ])) : L.value ? (l(), i("p", co, [
            t("span", null, y(L.value), 1),
            ja.value && a(d)?.administer_delivery ? (l(), O(a(D), {
              key: 0,
              label: "Open delivery settings",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: F[3] || (F[3] = (Q) => a(fa)(Q.currentTarget, "/system/settings/mail"))
            })) : V("", !0)
          ])) : V("", !0),
          oe.value ? (l(), i("p", vo, [
            s(a(P), {
              icon: "tabler:circle-check",
              "aria-hidden": "true"
            }),
            Z(y(oe.value), 1)
          ])) : V("", !0),
          Y.value && e.section === "content" ? (l(), i("div", mo, [
            s(a(P), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            t("span", fo, [
              Z(y(Y.value), 1),
              v.value ? (l(), i(K, { key: 0 }, [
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
              disabled: m.value !== void 0 || v.value,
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
          Rl(t("div", bo, [
            s(Hi, {
              draft: $.value,
              problem: Re.value,
              disabled: ea.value
            }, null, 8, ["draft", "problem", "disabled"]),
            s(ni, {
              draft: $.value,
              messages: $l.value,
              onProblem: F[5] || (F[5] = (Q) => H.value = Q)
            }, null, 8, ["draft", "messages"])
          ], 512), [
            [jl, e.section === "content"]
          ]),
          e.section === "variables" ? (l(), O(dn, {
            key: 7,
            draft: $.value,
            label: A.value.title,
            problem: Re.value,
            disabled: ea.value,
            onInvalid: F[6] || (F[6] = (Q) => re.value = Q)
          }, null, 8, ["draft", "label", "problem", "disabled"])) : e.section === "used-by" ? (l(), O(lo, {
            key: 8,
            resource: o.value
          }, null, 8, ["resource"])) : e.section === "history" ? (l(), O(An, {
            key: 9,
            resource: o.value,
            revisions: a(J),
            loading: a(ee),
            error: a(ae),
            busy: typeof m.value == "number" ? m.value : m.value ? -1 : void 0,
            more: !!a(U),
            "more-error": a(q),
            onShow: hl,
            onRestore: Ma,
            onRetry: a(f),
            onMore: a(I)
          }, null, 8, ["resource", "revisions", "loading", "error", "busy", "more", "more-error", "onRetry", "onMore"])) : V("", !0)
        ], 64)) : V("", !0)
      ], 64)),
      o.value && $.value ? (l(), O(hi, {
        key: 3,
        visible: Ie.value,
        saved: a(xe)(o.value),
        draft: $.value,
        busy: ea.value,
        error: Ze.value,
        dependents: Qe.value,
        "suggested-note": M.value ? `Restore version ${M.value.version}` : void 0,
        onClose: F[7] || (F[7] = (Q) => Ie.value = !1),
        onSave: yl
      }, null, 8, ["visible", "saved", "draft", "busy", "error", "dependents", "suggested-note"])) : V("", !0),
      o.value ? (l(), O($n, {
        key: 4,
        revision: Oe.value,
        current: o.value,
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
function po(e, r) {
  const n = JSON.stringify([e, r]);
  let d = Ee.get(n);
  if (!d) {
    const c = Promise.resolve(Il.get(`/api/v1/mail/library/asset/${encodeURIComponent(e)}/content`, { responseType: "blob" })).then((u) => u.data instanceof Blob ? URL.createObjectURL(u.data) : void 0, () => {
    });
    d = { readers: 0, url: c }, Ee.set(n, d);
    const _ = d;
    c.then((u) => {
      !u && Ee.get(n) === _ && Ee.delete(n);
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
const ho = ["src", "alt"], go = {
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
    X(() => [r.name, r.revision], async ([p, c], _, u) => {
      n.value = void 0;
      const h = po(p, c);
      let C = !0;
      u(() => {
        C = !1, h.release();
      });
      const o = await h.url;
      C && (n.value = o);
    }, { immediate: !0 });
    const d = B(() => r.asset?.content_type?.replace(/^image\//, "").replace("jpeg", "jpg").toUpperCase() ?? "");
    return (p, c) => (l(), i("span", {
      class: ce(["mail-asset-tile", { "mail-asset-tile-large": e.large }])
    }, [
      n.value ? (l(), i("img", {
        key: 0,
        src: n.value,
        alt: e.alt ?? ""
      }, null, 8, ho)) : (l(), i(K, { key: 1 }, [
        s(a(P), {
          icon: "tabler:photo",
          "aria-hidden": "true"
        }),
        d.value ? (l(), i("span", go, y(d.value), 1)) : V("", !0)
      ], 64))
    ], 2));
  }
});
function qe(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function ko(e, r) {
  return e;
}
function $o(e, r, n) {
  if (r !== void 0 && !r) return null;
  const d = qe(e) ? e : {}, p = [
    d,
    qe(d.data) ? d.data : null,
    qe(d.payload) ? d.payload : null,
    qe(d.detail) ? d.detail : null
  ].filter(Boolean);
  for (const c of p) {
    if (c.event !== "component.meta.changed" && c.event !== "component.deleting" && c.event !== "component.deleted") continue;
    const _ = String(c.component_id || ""), u = String(d.topic || c.topic || "");
    if (r === void 0) {
      if (!_ && (!u.startsWith("component.") || u === "component.")) continue;
    } else if (_ && _ !== r || !_ && u !== `component.${r}`) continue;
    const h = _ || r || u.slice(10);
    return c.event === "component.deleting" && typeof c.deletion_job_id == "string" && c.deletion_job_id ? { event: c.event, component_id: h, deletion_job_id: c.deletion_job_id } : c.event !== "component.meta.changed" ? { event: c.event, component_id: h } : {
      event: "component.meta.changed",
      component_id: h,
      meta: ko(qe(c.meta) ? c.meta : {}),
      deleted: Array.isArray(c.deleted) ? c.deleted.map(String) : []
    };
  }
  return null;
}
function wo(e, r, n) {
  const d = $o(e, r);
  return d?.event === "component.meta.changed" ? d : null;
}
function _o(e, r, n) {
  if (!e) return null;
  const d = Al(`component.${e}`, (p) => {
    const c = wo(p, e);
    c && r(c);
  });
  return typeof d == "function" ? d : null;
}
class la extends Error {
}
function xo(e, r) {
  return new Promise((n, d) => {
    let p = null, c = !1, _ = !1, u = !1;
    const h = ($) => {
      u || (u = !0, p?.(), r.removeEventListener("abort", C), $ ? d($) : n());
    }, C = () => h(new la("cancelled"));
    if (r.aborted) {
      C();
      return;
    }
    r.addEventListener("abort", C);
    async function o() {
      if (!u) {
        if (c) {
          _ = !0;
          return;
        }
        c = !0;
        try {
          const $ = await Xa.state(e);
          $.status === "completed" ? h() : $.status === "error" ? h(new la($.error ?? "")) : p || (p = _o($.component_id, () => {
            o();
          }), p ? _ = !0 : h(new la("")));
        } catch ($) {
          h($);
        } finally {
          c = !1, _ && !u && (_ = !1, o());
        }
      }
    }
    o();
  });
}
const Co = { class: "kx-modal-head-icon" }, Vo = { class: "kx-modal-head-text" }, So = { class: "kx-modal-head-title" }, To = { class: "kx-modal-head-sub" }, Ro = ["disabled", "inert"], jo = ["for"], Uo = { class: "mail-muted" }, Lo = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Io = {
  key: 0,
  class: "mail-field"
}, Ao = ["for"], Eo = ["for"], No = ["id"], Mo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Po = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, zo = 1024 * 1024, ml = /* @__PURE__ */ ne({
  __name: "UploadAsset",
  props: {
    visible: { type: Boolean },
    replace: {}
  },
  emits: ["close", "done"],
  setup(e, { emit: r }) {
    const n = e, d = r, { library: p, go: c } = pe(), _ = { file: be(), title: be(), name: be() };
    we(() => n.visible);
    const u = ["image/png", "image/jpeg", "image/gif"], h = b(), C = b(""), o = b(""), $ = b(!1), S = b(!1), x = b();
    let T = new AbortController();
    const j = b(""), w = b(""), g = b("");
    X(() => n.visible, (q) => {
      if (!q) {
        T.abort();
        return;
      }
      T = new AbortController(), h.value = void 0, C.value = n.replace?.title ?? "", o.value = n.replace?.name ?? "", $.value = !1, j.value = w.value = g.value = "";
    }), X(C, (q) => {
      !n.replace && !$.value && (o.value = el(q));
    });
    function v(q) {
      const U = Array.isArray(q.files) ? q.files[0] : q.files;
      if (w.value = "", h.value = void 0, !!U) {
        if (!u.includes(U.type)) {
          w.value = "Use a PNG, JPEG or GIF image.";
          return;
        }
        if (U.size > zo) {
          w.value = "Images must be 1 MB or smaller.";
          return;
        }
        h.value = U, !n.replace && !C.value && (C.value = U.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
      }
    }
    function R() {
      return g.value = "", n.replace ? !0 : (o.value || (g.value = "Enter a reference."), !g.value);
    }
    async function M() {
      if (S.value || !h.value || !C.value.trim() || !R()) return;
      S.value = !0, j.value = "";
      const q = T;
      try {
        x.value = "upload";
        const U = await Xa.add(h.value), f = { name: o.value, upload_id: U, title: C.value.trim() }, I = () => n.replace ? ie.replaceAsset(f, n.replace.revision) : ie.addAsset(f);
        x.value = "save";
        let k;
        try {
          k = await I();
        } catch (m) {
          if ($e(m) !== "upload_still_processing") throw m;
          x.value = "process", await xo(U, q.signal), x.value = "save", k = await I();
        }
        p.patch("asset", k.name, ol(k)), d("done", k), d("close"), n.replace || c({ name: "library", section: "assets", asset: k.name });
      } catch (U) {
        if (q.signal.aborted) return;
        U instanceof la ? j.value = "The image could not be processed. Try another file, or upload it again." : $e(U) === "mail_revision_conflict" && !n.replace ? g.value = `An image named ${o.value} already exists. Choose another name or replace ${o.value}.` : $e(U) === "invalid_mail_resource" && !n.replace ? g.value = al : j.value = se(U, "The image could not be uploaded.");
      } finally {
        S.value = !1, x.value = void 0;
      }
    }
    const J = B(() => x.value === "upload" ? "Uploading the image…" : x.value === "process" ? "Processing the image…" : x.value === "save" ? "Adding it to the library…" : ""), ee = B(() => n.replace ? `Replace ${n.replace.title}` : "Upload image"), ae = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (q, U) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !S.value || x.value === "process",
      "close-on-escape": !S.value || x.value === "process",
      class: "mail-dialog",
      pt: ae,
      "aria-label": ee.value,
      "onUpdate:visible": U[4] || (U[4] = (f) => {
        f || d("close");
      })
    }, {
      header: N(() => [
        t("span", Co, [
          s(a(P), {
            icon: "tabler:photo-up",
            "aria-hidden": "true"
          })
        ]),
        t("span", Vo, [
          t("span", So, y(ee.value), 1),
          t("span", To, y(e.replace ? "Every template that shows it changes at once." : "PNG, JPEG or GIF, up to 1 MB."), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: S.value && x.value !== "process",
          onClick: U[3] || (U[3] = (f) => d("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: e.replace ? "Replace image" : "Upload image",
          type: "submit",
          form: "mail-upload",
          loading: S.value,
          disabled: !h.value || !e.replace && !C.value.trim()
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
            disabled: S.value,
            inert: S.value || void 0
          }, [
            t("div", {
              class: ce(["mail-field", { "mail-field-invalid": w.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: _.file
              }, "Image", 8, jo),
              s(a(Wl), {
                mode: "basic",
                auto: !1,
                "custom-upload": "",
                accept: "image/png,image/jpeg,image/gif",
                "choose-label": h.value ? "Choose another file" : "Choose file",
                class: "mail-file-row",
                pt: { input: { id: _.file, "aria-label": "Image file" } },
                onSelect: v
              }, {
                chooseicon: N(() => [
                  s(a(P), {
                    icon: "tabler:file-upload",
                    "aria-hidden": "true"
                  })
                ]),
                filelabel: N(() => [
                  t("span", Uo, y(h.value ? `${h.value.name} · ${a(ia)(h.value.size)}` : "No file chosen"), 1)
                ]),
                _: 1
              }, 8, ["choose-label", "pt"]),
              w.value ? (l(), i("small", Lo, y(w.value), 1)) : V("", !0)
            ], 2),
            e.replace ? V("", !0) : (l(), i("div", Io, [
              t("label", {
                class: "mail-field-label",
                for: _.title
              }, "Name", 8, Ao),
              s(a(ve), {
                id: _.title,
                modelValue: C.value,
                "onUpdate:modelValue": U[0] || (U[0] = (f) => C.value = f)
              }, null, 8, ["id", "modelValue"])
            ])),
            e.replace ? V("", !0) : (l(), i("div", {
              key: 1,
              class: ce(["mail-field", { "mail-field-invalid": g.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: _.name
              }, "Reference", 8, Eo),
              s(a(ve), {
                id: _.name,
                modelValue: o.value,
                "onUpdate:modelValue": U[1] || (U[1] = (f) => o.value = f),
                class: "mail-mono-input",
                invalid: !!g.value,
                "aria-describedby": _.name + "-hint",
                onInput: U[2] || (U[2] = (f) => $.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: _.name + "-hint",
                class: ce(g.value ? "mail-field-error" : "mail-field-hint")
              }, y(g.value || "Templates show it with this name. It cannot change later."), 11, No)
            ], 2))
          ], 8, Ro),
          J.value ? (l(), i("p", Mo, [
            s(a(P), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            Z(y(J.value), 1)
          ])) : V("", !0),
          j.value ? (l(), i("p", Po, y(j.value), 1)) : V("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), Oo = { class: "mail-drawer-head" }, Do = { class: "mail-drawer-title" }, qo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Bo = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Ho = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, Fo = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Jo = {
  key: 1,
  class: "kx-notice info mail-block",
  role: "status"
}, Wo = { class: "mail-asset-actions" }, Ko = { class: "mail-asset-hero" }, Yo = { class: "mail-facts mail-card" }, Go = { class: "mail-reference" }, Zo = { class: "mail-mono-block" }, Qo = {
  class: "mail-group",
  "aria-labelledby": "asset-shown"
}, Xo = {
  key: 0,
  class: "mail-muted"
}, er = { class: "mail-list" }, ar = { key: 1 }, lr = {
  key: 0,
  class: "mail-asset-context"
}, tr = ["srcdoc", "title"], sr = {
  class: "mail-group",
  "aria-labelledby": "asset-history"
}, ir = {
  key: 0,
  class: "mail-muted"
}, nr = {
  key: 1,
  class: "mail-history"
}, or = { class: "mail-history-head" }, rr = { class: "mail-history-main" }, ur = { class: "mail-history-title" }, dr = { class: "mail-sub" }, cr = {
  key: 2,
  class: "mail-more"
}, vr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, mr = /* @__PURE__ */ ne({
  __name: "AssetDrawer",
  props: {
    name: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, d = r, { library: p, go: c } = pe();
    we(() => !!n.name);
    const _ = b();
    X(() => !!n.name, (te) => {
      te && He(() => _.value?.focus());
    }, { immediate: !0 });
    const u = ke(), h = ke([]), C = ke(), o = b(""), $ = b(!1), S = b(!1), x = b(""), T = b(""), j = b(""), w = b(), g = b(!1), v = b(!1), R = b(!1), M = b(), J = _e(), ee = b(), ae = b(!1), q = b("");
    async function U() {
      const te = n.name, E = ee.value;
      if (!(!te || !E || ae.value)) {
        ae.value = !0;
        try {
          const A = await ie.history({ kind: "asset", name: te }, E);
          if (n.name !== te) return;
          const Y = new Set(h.value.map((z) => z.seq));
          h.value = [...h.value, ...A.items.filter((z) => !Y.has(z.seq))], ee.value = A.next_cursor, q.value = "";
        } catch (A) {
          q.value = se(A, "Older versions could not be loaded.");
        } finally {
          ae.value = !1;
        }
      }
    }
    async function f() {
      const te = n.name, E = J();
      if (!te) {
        u.value = void 0;
        return;
      }
      $.value = !0;
      try {
        const [A, Y] = await Promise.all([ie.get({ kind: "asset", name: te }), ie.history({ kind: "asset", name: te })]);
        if (!E()) return;
        u.value = A, h.value = Y.items, ee.value = Y.next_cursor, S.value = !1, x.value = "";
        const z = A.used_by?.messages?.[0];
        o.value = z ?? "";
        const H = z ? await ie.preview(z, []) : void 0;
        E() && (C.value = H);
      } catch (A) {
        if (!E()) return;
        S.value = ra(A), x.value = S.value ? "" : se(A, "This image could not be loaded.");
      } finally {
        E() && ($.value = !1);
      }
    }
    X(() => n.name, () => {
      g.value = v.value = !1, j.value = T.value = "", f();
    }, { immediate: !0 }), Le("mail.library", () => {
      n.name && f();
    });
    const I = B(() => (u.value?.used_by?.messages ?? []).map((te) => ({ name: te, title: p.title("message", te) })));
    async function k() {
      if (u.value)
        try {
          await navigator.clipboard.writeText(window.location.href), v.value = !0;
        } catch {
          v.value = !1;
        }
    }
    const m = B(() => u.value ? dl(u.value.name) : "");
    async function L() {
      try {
        await navigator.clipboard.writeText(m.value), g.value = !0;
      } catch {
        g.value = !1;
      }
    }
    async function le(te, E) {
      const A = u.value;
      if (!A || w.value !== void 0) return;
      if (te === "delete" && I.value.length) {
        M.value = {
          header: `${A.title} is in use`,
          message: `${he(I.value.length, "message")} ${I.value.length === 1 ? "shows" : "show"} it: ${I.value.map((z) => z.title ?? z.name).join(", ")}. Remove it from ${I.value.length === 1 ? "that message" : "them"} first.`,
          links: I.value.map((z) => ({ label: z.title ?? z.name, open: () => c({ name: "resource", kind: "message", resource: z.name, section: "content" }) }))
        };
        return;
      }
      const Y = {
        reset: { header: `Reset ${A.title} to the original?`, message: `The image included with ${A.origin_label} is shown again everywhere. Your image stays in History.`, accept: "Reset to original" },
        delete: { header: `Delete ${A.title}?`, message: "No message shows it. You can't undo this.", accept: "Delete image" },
        restore: { header: `Restore version ${E?.version} of ${A.title}?`, message: "Every template that shows it changes at once. The current image stays in History.", accept: "Restore this version" }
      }[te];
      if (await Me.confirm({ header: Y.header, message: Y.message, acceptLabel: Y.accept, rejectLabel: "Cancel", ...te === "delete" ? { acceptClass: "p-button-danger" } : {} })) {
        w.value = E ? E.seq : te, T.value = j.value = "";
        try {
          if (te === "delete") {
            await ie.remove({ kind: "asset", name: A.name }, A.revision), d("close");
            return;
          }
          u.value = te === "reset" ? await ie.reset({ kind: "asset", name: A.name }, A.revision) : await ie.restore({ kind: "asset", name: A.name }, E.seq, A.revision), j.value = te === "reset" ? `${A.title} is back to the original.` : `Version ${E.version} is shown again everywhere.`, await f();
        } catch (z) {
          const H = Je(z);
          if (H?.dependents?.length || H?.references?.length) {
            const G = [...(H.references ?? []).filter((re) => re.kind !== "asset")];
            for (const re of H.dependents ?? []) G.some((Re) => Re.kind === "message" && Re.name === re) || G.push({ kind: "message", name: re });
            M.value = {
              header: `${A.title} is in use`,
              message: `${he(G.length, "template")} ${G.length === 1 ? "names" : "name"} ${A.title}, in the current version or one kept in History. Remove it from ${G.length === 1 ? "that template" : "them"} first.`,
              links: G.map((re) => ({
                get label() {
                  return p.title(re.kind, re.name) ?? re.name;
                },
                icon: ye[re.kind],
                open: () => c(re.kind === "asset" ? { name: "library", section: "assets", asset: re.name } : { name: "resource", kind: re.kind, resource: re.name, section: "content" })
              }))
            };
          } else
            T.value = $e(z) === "mail_revision_conflict" ? "Someone changed this image while you were looking at it. The latest version is shown now; try again." : se(z, "The image could not be changed."), $e(z) === "mail_revision_conflict" && f();
        } finally {
          w.value = void 0;
        }
      }
    }
    const oe = B(() => C.value?.html ? Sa(C.value.html, C.value.inline_assets) : "");
    return (te, E) => (l(), i(K, null, [
      s(a(sl), {
        visible: !!e.name,
        position: "right",
        modal: !0,
        dismissable: w.value === void 0,
        "show-close-icon": !1,
        class: "mail-drawer",
        pt: { root: { style: "width: min(560px, 92vw)" } },
        "aria-label": "Image details",
        "onUpdate:visible": E[5] || (E[5] = (A) => {
          A || d("close");
        })
      }, {
        default: N(() => [
          t("div", {
            ref_key: "drawer",
            ref: _,
            class: "mail-drawer-body",
            tabindex: "-1"
          }, [
            t("header", Oo, [
              t("div", Do, [
                u.value?.state === "customized" ? (l(), O(a(Ue), {
                  key: 0,
                  severity: "info",
                  value: "Replaced",
                  class: "kx-tag-sm"
                })) : V("", !0),
                t("h2", null, y(u.value?.title ?? "Image"), 1)
              ]),
              s(a(D), {
                text: "",
                severity: "secondary",
                disabled: !u.value,
                "aria-label": v.value ? "Link copied" : "Copy link",
                title: v.value ? "Link copied" : "Copy link",
                onClick: k
              }, {
                icon: N(() => [
                  s(a(P), {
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
                disabled: w.value !== void 0,
                onClick: E[0] || (E[0] = (A) => d("close"))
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
            $.value && !u.value ? (l(), i("p", qo, [
              s(a(P), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              E[9] || (E[9] = Z("Loading image…", -1))
            ])) : S.value ? (l(), i("p", Bo, [
              s(a(P), {
                icon: "tabler:photo-off",
                "aria-hidden": "true"
              }),
              E[10] || (E[10] = Z("This image no longer exists. It was deleted while you were away.", -1))
            ])) : x.value ? (l(), i("div", Ho, [
              t("span", null, y(x.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: E[1] || (E[1] = (A) => f())
              })
            ])) : V("", !0),
            u.value ? (l(), i(K, { key: 3 }, [
              T.value ? (l(), i("p", Fo, [
                s(a(P), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                Z(y(T.value), 1)
              ])) : V("", !0),
              j.value ? (l(), i("p", Jo, [
                s(a(P), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                Z(y(j.value), 1)
              ])) : V("", !0),
              t("div", Wo, [
                s(a(D), {
                  label: "Replace",
                  disabled: w.value !== void 0,
                  onClick: E[2] || (E[2] = (A) => R.value = !0)
                }, {
                  icon: N(() => [
                    s(a(P), {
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
                  loading: w.value === "reset",
                  disabled: w.value !== void 0,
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
                u.value.state === "created" ? (l(), O(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: w.value === "delete",
                  disabled: w.value !== void 0,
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
              t("div", Ko, [
                s(vl, {
                  name: u.value.name,
                  revision: u.value.revision,
                  asset: u.value.asset,
                  large: "",
                  alt: u.value.title
                }, null, 8, ["name", "revision", "asset", "alt"])
              ]),
              t("dl", Yo, [
                E[11] || (E[11] = t("dt", null, "Reference", -1)),
                t("dd", Go, [
                  t("span", Zo, y(m.value), 1),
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
                t("dd", null, y(u.value.asset?.filename) + " · " + y(a(ia)(u.value.asset?.size)), 1),
                E[13] || (E[13] = t("dt", null, "Source", -1)),
                t("dd", null, [
                  s(Ta, { resource: u.value }, null, 8, ["resource"])
                ])
              ]),
              t("section", Qo, [
                E[14] || (E[14] = t("h3", {
                  id: "asset-shown",
                  class: "mail-label"
                }, "Shown in", -1)),
                I.value.length ? (l(), i(K, { key: 1 }, [
                  t("ul", er, [
                    (l(!0), i(K, null, me(I.value, (A) => (l(), i("li", {
                      key: A.name
                    }, [
                      s(a(D), {
                        text: "",
                        severity: "secondary",
                        class: "mail-row-link",
                        onClick: (Y) => a(c)({ name: "resource", kind: "message", resource: A.name, section: "content" })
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
                          })) : (l(), i("span", ar, y(A.title), 1))
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]))), 128))
                  ]),
                  oe.value ? (l(), i("div", lr, [
                    t("iframe", {
                      sandbox: "",
                      srcdoc: oe.value,
                      title: "How " + u.value.title + " looks in " + (a(p).title("message", o.value) ?? "")
                    }, null, 8, tr)
                  ])) : V("", !0)
                ], 64)) : (l(), i("p", Xo, "No message shows " + y(u.value.title) + " with its sample values.", 1))
              ]),
              t("section", sr, [
                E[15] || (E[15] = t("h3", {
                  id: "asset-history",
                  class: "mail-label"
                }, "History", -1)),
                h.value.length ? (l(), i("ol", nr, [
                  (l(!0), i(K, null, me(h.value, (A) => (l(), i("li", {
                    key: A.seq,
                    class: "mail-history-row"
                  }, [
                    t("div", or, [
                      t("div", rr, [
                        t("span", ur, [
                          Z("Version " + y(A.version) + " · " + y(a(wa)[A.action]) + " ", 1),
                          A.version === u.value.revision ? (l(), O(a(Ue), {
                            key: 0,
                            severity: "success",
                            value: "Current",
                            class: "kx-tag-sm"
                          })) : V("", !0)
                        ]),
                        t("span", dr, y(a(Te)(A.author_label, A.author)) + " · " + y(a(Ye)(A.created_at)), 1)
                      ]),
                      a(Qa)(A) && A.version !== u.value.revision ? (l(), O(a(D), {
                        key: 0,
                        label: "Restore",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        loading: w.value === A.seq,
                        disabled: w.value !== void 0,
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
                ])) : (l(), i("p", ir, y(u.value.title) + " has not been replaced.", 1)),
                ee.value ? (l(), i("div", cr, [
                  q.value ? (l(), i("span", vr, y(q.value), 1)) : V("", !0),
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
      u.value ? (l(), O(ml, {
        key: 0,
        visible: R.value,
        replace: u.value,
        onClose: E[6] || (E[6] = (A) => R.value = !1),
        onDone: E[7] || (E[7] = (A) => f())
      }, null, 8, ["visible", "replace"])) : V("", !0),
      s(cl, {
        refusal: M.value,
        onClose: E[8] || (E[8] = (A) => M.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), fr = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, br = {
  key: 1,
  class: "kx-err mail-error",
  role: "alert"
}, yr = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, pr = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, hr = { class: "mail-toolbar" }, gr = {
  class: "mail-count",
  role: "status"
}, kr = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, $r = { class: "mail-sub" }, wr = { class: "mail-mono-block" }, _r = { class: "mail-muted" }, xr = { class: "mail-muted" }, Cr = {
  key: 2,
  class: "mail-more"
}, Vr = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Sr = /* @__PURE__ */ ne({
  __name: "AssetsPage",
  props: {
    asset: {}
  },
  setup(e) {
    const r = e, { go: n, upload: d } = pe(), p = b(""), c = b("");
    let _;
    X(p, (q) => {
      clearTimeout(_), _ = setTimeout(() => {
        c.value = q.trim();
      }, 250);
    });
    const u = ke([]), h = b(), C = b(), o = b(!0), $ = b(!1), S = b(!1), x = b(!1), T = b(""), j = b(""), w = b(""), g = _e();
    async function v(q = !1) {
      const U = g();
      o.value = !0;
      try {
        const f = await ie.page({ kind: "asset", q: c.value || void 0, limit: pa });
        if (!U()) return;
        u.value = f.items, h.value = f.next_cursor, C.value = f.total, T.value = j.value = w.value = "", S.value = !1, $.value = !0;
      } catch (f) {
        if (!U()) return;
        S.value = Ke(f);
        const I = S.value ? "" : se(f, "Images could not be loaded.");
        q && $.value && !S.value ? j.value = I : T.value = I;
      } finally {
        U() && (o.value = !1);
      }
    }
    async function R() {
      if (o.value || !h.value || x.value) return;
      const q = g();
      x.value = !0;
      try {
        const U = await ie.page({ kind: "asset", q: c.value || void 0, limit: pa, cursor: h.value });
        if (!q()) return;
        const f = new Set(u.value.map((I) => I.name));
        u.value = [...u.value, ...U.items.filter((I) => !f.has(I.name))], h.value = U.next_cursor, w.value = "";
      } catch (U) {
        q() && (w.value = se(U, "More images could not be loaded."));
      } finally {
        x.value = !1;
      }
    }
    X(c, () => {
      v();
    }), We(() => v($.value)), Le("mail.library", () => {
      v($.value);
    });
    function M(q) {
      const U = q.used_by?.messages;
      return U ? he(U, "message") : "—";
    }
    const J = B(() => {
      const q = C.value ?? u.value.length;
      return u.value.length < q ? `${u.value.length} of ${he(q, "image")}` : he(q, "image");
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
            onClick: U[0] || (U[0] = (f) => a(d)())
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
      S.value ? (l(), i("p", fr, [
        s(a(P), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        U[7] || (U[7] = Z("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : T.value ? (l(), i("div", br, [
        t("span", null, y(T.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: U[1] || (U[1] = (f) => v())
        })
      ])) : V("", !0),
      j.value ? (l(), i("div", yr, [
        t("span", null, y(j.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: U[2] || (U[2] = (f) => v(!0))
        })
      ])) : o.value && !$.value ? (l(), i("p", pr, [
        s(a(P), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        U[8] || (U[8] = Z("Loading images…", -1))
      ])) : $.value && !u.value.length && !c.value ? (l(), O(ua, {
        key: 4,
        icon: "tabler:photo",
        title: "No images yet",
        hint: "Upload a logo or picture to show it in email. Replace it later and every template changes.",
        cta: "Upload image",
        "cta-icon": "tabler:upload",
        onCta: U[3] || (U[3] = (f) => a(d)())
      })) : $.value ? (l(), i(K, { key: 5 }, [
        t("div", hr, [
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
                modelValue: p.value,
                "onUpdate:modelValue": U[4] || (U[4] = (f) => p.value = f),
                fluid: "",
                type: "search",
                "aria-label": "Search images",
                placeholder: "Search images…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          t("span", gr, y(J.value), 1)
        ]),
        u.value.length ? (l(), O(a(_a), {
          key: 1,
          value: u.value,
          "data-key": "name",
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": "Images" } },
          onRowClick: U[5] || (U[5] = (f) => ae(f.data))
        }, {
          default: N(() => [
            s(a(fe), {
              header: "Image",
              "header-class": "mail-col-thumb",
              "body-class": "mail-col-thumb"
            }, {
              body: N(({ data: f }) => [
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
              body: N(({ data: f }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: f.title,
                  onClick: Se((I) => ae(f), ["stop"])
                }, null, 8, ["label", "onClick"]),
                t("span", $r, [
                  t("span", wr, y(f.name), 1),
                  f.asset?.filename ? (l(), i(K, { key: 0 }, [
                    Z(" · " + y(f.asset.filename), 1)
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
              body: N(({ data: f }) => [
                t("span", _r, y(ee(f)), 1)
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: N(({ data: f }) => [
                t("span", null, y(M(f)), 1)
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: N(({ data: f }) => [
                s(Ta, { resource: f }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            s(a(fe), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: N(({ data: f }) => [
                t("span", xr, y(f.state === "original" ? "—" : a(Ga)(f.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : (l(), i("p", kr, "Nothing matches. Try another name.")),
        h.value ? (l(), i("div", Cr, [
          w.value ? (l(), i("span", Vr, y(w.value), 1)) : V("", !0),
          s(a(D), {
            label: w.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: x.value,
            disabled: o.value,
            onClick: R
          }, null, 8, ["label", "loading", "disabled"])
        ])) : V("", !0)
      ], 64)) : V("", !0),
      s(mr, {
        name: r.asset,
        onClose: U[6] || (U[6] = (f) => a(n)({ name: "library", section: "assets" }))
      }, null, 8, ["name"])
    ], 64));
  }
}), Tr = { class: "kx-modal-head-icon" }, Rr = { class: "kx-modal-head-text" }, jr = { class: "kx-modal-head-title" }, Ur = { class: "kx-modal-head-sub" }, Lr = ["id"], Ir = ["disabled", "inert"], Ar = {
  key: 0,
  class: "mail-field"
}, Er = {
  key: 1,
  class: "mail-field"
}, Nr = ["for"], Mr = { class: "mail-field" }, Pr = ["for"], zr = ["for"], Or = ["id"], Dr = { class: "mail-field" }, qr = ["for"], Br = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ne = "\0blank", Hr = /* @__PURE__ */ ne({
  __name: "CreateResource",
  props: {
    visible: { type: Boolean },
    intent: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, d = r, { library: p, go: c } = pe(), _ = b("message"), u = b(""), h = b(""), C = b(""), o = b(""), $ = b(!1), S = b(!1), x = b(""), T = b(""), j = { title: be(), reference: be(), description: be(), source: be(), hint: be() }, w = ["message", "base", "part"].map((f) => ({ value: f, label: ge[f] })), g = B(() => !!n.intent.from), v = [{ value: Ne, label: "Blank" }], R = B(() => !!u.value);
    function M(f) {
      if (u.value = f ?? "", !f || f === Ne) return;
      const I = p.find(_.value, f);
      I && (o.value = I.description, n.intent.from && (h.value = `${I.title} copy`, $.value = !1));
    }
    X(() => n.visible, async (f) => {
      if (f)
        if (_.value = n.intent.from?.kind ?? n.intent.kind ?? "message", h.value = C.value = o.value = u.value = "", x.value = T.value = "", $.value = !1, n.intent.from) {
          const I = n.intent.from;
          u.value = I.name;
          try {
            await p.search(I.kind, void 0, [I.name]);
          } catch (k) {
            x.value = se(k, "The resource to copy could not be read.");
          }
          n.visible && M(I.name);
        } else
          u.value = Ne;
    }, { immediate: !0 }), X(_, () => {
      n.intent.from || (u.value = Ne, o.value = "");
    }), we(() => n.visible), X(h, (f) => {
      $.value || (C.value = el(f));
    });
    const J = B(() => _.value === "message" ? "Workflows, automations and agents use this to send the message. It cannot change later." : "Templates use this to include it. It cannot change later.");
    function ee() {
      return T.value = "", C.value || (T.value = "Enter a reference."), !T.value;
    }
    async function ae() {
      if (!(S.value || !h.value.trim() || !R.value || !ee())) {
        S.value = !0, x.value = "";
        try {
          const f = u.value === Ne ? await ie.create(Ls(_.value, C.value, h.value.trim(), o.value.trim())) : await ie.copy({
            kind: _.value,
            name: C.value,
            title: h.value.trim(),
            description: o.value.trim(),
            from: { kind: _.value, name: u.value }
          });
          p.patch(f.kind, f.name, ol(f)), d("close"), c({ name: "resource", kind: f.kind, resource: f.name, section: "content" });
        } catch (f) {
          $e(f) === "mail_revision_conflict" ? T.value = `A ${ge[_.value].toLowerCase()} with this reference already exists. Choose another.` : $e(f) === "invalid_mail_resource" ? T.value = al : x.value = se(f, "The resource could not be created.");
        } finally {
          S.value = !1;
        }
      }
    }
    const q = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } }, U = B(() => n.intent.from ? `Duplicate ${p.title(n.intent.from.kind, n.intent.from.name) ?? ""}`.trim() : `New ${ge[_.value].toLowerCase()}`);
    return (f, I) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !S.value,
      "close-on-escape": !S.value,
      class: "mail-dialog",
      pt: q,
      "aria-label": U.value,
      "onUpdate:visible": I[6] || (I[6] = (k) => {
        k || d("close");
      })
    }, {
      header: N(() => [
        t("span", Tr, [
          s(a(P), {
            icon: a(ye)[_.value],
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        t("span", Rr, [
          t("span", jr, y(U.value), 1),
          t("span", Ur, y(u.value === Ne ? "It starts empty and opens in the editor." : "It starts as a copy and is yours to change."), 1)
        ])
      ]),
      footer: N(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: S.value,
          onClick: I[5] || (I[5] = (k) => d("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Create " + a(ge)[_.value].toLowerCase(),
          type: "submit",
          form: j.hint,
          loading: S.value,
          disabled: !h.value.trim() || !R.value
        }, null, 8, ["label", "form", "loading", "disabled"])
      ]),
      default: N(() => [
        t("form", {
          id: j.hint,
          class: "mail-form",
          onSubmit: Se(ae, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: S.value,
            inert: S.value || void 0
          }, [
            g.value ? V("", !0) : (l(), i("div", Ar, [
              I[7] || (I[7] = t("span", { class: "mail-field-label" }, "Kind", -1)),
              s(a(Ce), {
                modelValue: _.value,
                "onUpdate:modelValue": I[0] || (I[0] = (k) => _.value = k),
                options: a(w),
                "option-label": "label",
                "option-value": "value",
                "allow-empty": !1,
                "aria-label": "Kind"
              }, null, 8, ["modelValue", "options"])
            ])),
            g.value ? V("", !0) : (l(), i("div", Er, [
              t("label", {
                class: "mail-field-label",
                for: j.source
              }, "Start from", 8, Nr),
              s(Ge, {
                "model-value": u.value,
                kind: _.value,
                label: "Start from",
                "input-id": j.source,
                extra: v,
                placeholder: "Choose a resource…",
                "onUpdate:modelValue": M
              }, null, 8, ["model-value", "kind", "input-id"])
            ])),
            t("div", Mr, [
              t("label", {
                class: "mail-field-label",
                for: j.title
              }, "Name", 8, Pr),
              s(a(ve), {
                id: j.title,
                modelValue: h.value,
                "onUpdate:modelValue": I[1] || (I[1] = (k) => h.value = k),
                autofocus: "",
                required: ""
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", {
              class: ce(["mail-field", { "mail-field-invalid": T.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: j.reference
              }, "Reference", 8, zr),
              s(a(ve), {
                id: j.reference,
                modelValue: C.value,
                "onUpdate:modelValue": I[2] || (I[2] = (k) => C.value = k),
                class: "mail-mono-input",
                invalid: !!T.value,
                "aria-describedby": j.reference + "-hint",
                onInput: I[3] || (I[3] = (k) => $.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: j.reference + "-hint",
                class: ce(T.value ? "mail-field-error" : "mail-field-hint")
              }, y(T.value || J.value), 11, Or)
            ], 2),
            t("div", Dr, [
              t("label", {
                class: "mail-field-label",
                for: j.description
              }, "Description", 8, qr),
              s(a(ba), {
                id: j.description,
                modelValue: o.value,
                "onUpdate:modelValue": I[4] || (I[4] = (k) => o.value = k),
                rows: "2",
                "auto-resize": ""
              }, null, 8, ["id", "modelValue"])
            ])
          ], 8, Ir),
          x.value ? (l(), i("p", Br, y(x.value), 1)) : V("", !0)
        ], 40, Lr)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), Fr = { class: "mail-drawer-head" }, Jr = { class: "mail-drawer-title" }, Wr = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Kr = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Yr = {
  key: 2,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Gr = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Zr = {
  key: 0,
  class: "kx-notice error mail-failure"
}, Qr = { class: "mail-failure-body" }, Xr = { key: 0 }, eu = { key: 1 }, au = {
  key: 2,
  class: "mail-failure-done",
  role: "status"
}, lu = {
  key: 3,
  class: "mail-sub"
}, tu = {
  key: 4,
  class: "mail-field-error",
  role: "alert"
}, su = {
  key: 5,
  class: "mail-failure-actions"
}, iu = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, nu = { class: "mail-facts mail-card" }, ou = { key: 2 }, ru = {
  key: 0,
  class: "mail-sub"
}, uu = {
  class: "mail-group",
  "aria-labelledby": "message-history"
}, du = { class: "mail-timeline" }, cu = { class: "mail-muted" }, vu = { class: "mail-facts" }, mu = { class: "mail-mono-block" }, fu = /* @__PURE__ */ ne({
  __name: "MessageDrawer",
  props: {
    messageId: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, d = r, { library: p, go: c, capabilities: _, delivery: u } = pe();
    we(() => !!n.messageId);
    const h = b();
    X(() => !!n.messageId, (k) => {
      k && He(() => h.value?.focus());
    }, { immediate: !0 });
    const C = B(() => {
      const k = o.value?.last_error;
      if (!k) return;
      const m = u.value?.driver && u.value.driver.id === o.value?.driver_id ? u.value.driver.label : "The delivery service";
      return (_.value?.administer_delivery ? Pl(k.code, m) : void 0) ?? { lead: "", next: k.message };
    }), o = ke(), $ = b(!1), S = b(!1), x = b(!1), T = b(""), j = b(""), w = b(!1), g = b(), v = b(!1), R = _e();
    async function M() {
      const k = n.messageId, m = R();
      if (!k) {
        o.value = void 0;
        return;
      }
      $.value = !0;
      try {
        const L = await ta.get(k);
        if (!m()) return;
        o.value = L, T.value = "", S.value = x.value = !1;
      } catch (L) {
        if (!m()) return;
        o.value = void 0, S.value = ra(L), x.value = Ke(L), T.value = S.value || x.value ? "" : se(L, "This message could not be loaded.");
      } finally {
        m() && ($.value = !1);
      }
    }
    X(() => n.messageId, (k) => {
      g.value = void 0, j.value = "", v.value = !1, k !== o.value?.message_id && (o.value = void 0), M();
    }, { immediate: !0 }), Le("mail.activity", () => {
      n.messageId && M();
    });
    async function J() {
      const k = o.value;
      if (!(!k || w.value)) {
        w.value = !0, j.value = "";
        try {
          g.value = await ta.resend(k.message_id);
        } catch (m) {
          j.value = se(m, "The message could not be sent again.");
        } finally {
          w.value = !1;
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
    const ae = B(() => {
      const k = o.value?.template;
      return k ? _.value?.edit_library ? p.title("message", k) : k : "";
    }), q = B(() => _.value?.edit_library && !!o.value?.template && p.exists("message", o.value.template) === !0), U = B(() => {
      const k = o.value;
      if (!k) return [];
      const m = [{ label: "Accepted for delivery", at: k.created_at }];
      return k.status === "queued" && k.next_attempt_at && m.push({ label: k.attempts ? `Attempt ${k.attempts} did not go through; trying again` : "Next delivery attempt", at: k.next_attempt_at }), k.sent_at ? m.push({ label: k.attempts > 1 ? `Sent after ${k.attempts} attempts` : "Sent", at: k.sent_at }) : k.status === "failed" && k.finished_at && m.push({ label: k.attempts > 1 ? `Failed after ${k.attempts} attempts` : "Failed", at: k.finished_at }), m;
    }), f = B(() => (o.value?.attachments ?? []).map((k) => k.filename || "Attachment")), I = B(() => {
      const k = o.value;
      return k ? [
        { label: "Message ID", value: k.message_id },
        { label: "Delivery service", value: _.value?.administer_delivery ? k.driver_id : void 0 },
        { label: "Service message ID", value: k.provider_message_id },
        { label: "Error code", value: k.last_error?.code },
        { label: "Service response", value: k.last_error?.provider_detail }
      ].filter((m) => !!m.value) : [];
    });
    return (k, m) => (l(), O(a(sl), {
      visible: !!e.messageId,
      position: "right",
      modal: !0,
      dismissable: !w.value,
      "close-on-escape": !w.value,
      "show-close-icon": !1,
      class: "mail-drawer",
      pt: { root: { style: "width: min(560px, 92vw)" } },
      "aria-label": "Message details",
      "onUpdate:visible": m[6] || (m[6] = (L) => {
        L || d("close");
      })
    }, {
      default: N(() => [
        t("div", {
          ref_key: "drawer",
          ref: h,
          class: "mail-drawer-body",
          tabindex: "-1"
        }, [
          t("header", Fr, [
            t("div", Jr, [
              o.value ? (l(), O(a(Ue), {
                key: 0,
                severity: a(tl)[o.value.status],
                value: a(ll)[o.value.status],
                class: "kx-tag-sm"
              }, null, 8, ["severity", "value"])) : V("", !0),
              t("h2", null, y(o.value?.subject ?? "Message"), 1)
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              disabled: !o.value,
              "aria-label": v.value ? "Link copied" : "Copy link",
              title: v.value ? "Link copied" : "Copy link",
              onClick: ee
            }, {
              icon: N(() => [
                s(a(P), {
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
              disabled: w.value,
              onClick: m[0] || (m[0] = (L) => d("close"))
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
          $.value && !o.value ? (l(), i("p", Wr, [
            s(a(P), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            m[7] || (m[7] = Z("Loading message…", -1))
          ])) : S.value ? (l(), i("p", Kr, [
            s(a(P), {
              icon: "tabler:mail-off",
              "aria-hidden": "true"
            }),
            m[8] || (m[8] = Z("This message is no longer in Activity.", -1))
          ])) : x.value ? (l(), i("p", Yr, [
            s(a(P), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            m[9] || (m[9] = Z("Ask an administrator to grant you access to mail delivery.", -1))
          ])) : T.value ? (l(), i("div", Gr, [
            t("span", null, y(T.value), 1),
            s(a(D), {
              label: "Retry",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: m[1] || (m[1] = (L) => M())
            })
          ])) : V("", !0),
          o.value ? (l(), i(K, { key: 4 }, [
            o.value.status === "failed" ? (l(), i("div", Zr, [
              s(a(P), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              t("div", Qr, [
                m[11] || (m[11] = t("strong", null, "This message was not delivered.", -1)),
                C.value?.lead ? (l(), i("span", Xr, y(C.value.lead), 1)) : V("", !0),
                C.value ? (l(), i("span", eu, y(C.value.next), 1)) : V("", !0),
                g.value ? (l(), i("p", au, [
                  m[10] || (m[10] = Z(" Sent again as a new message. ", -1)),
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open the new message",
                    onClick: m[2] || (m[2] = (L) => a(c)({ name: "activity", message: g.value.message_id }))
                  })
                ])) : o.value.can_resend ? V("", !0) : (l(), i("p", lu, "It cannot be sent again because its content was not kept.")),
                j.value ? (l(), i("p", tu, y(j.value), 1)) : V("", !0),
                g.value ? V("", !0) : (l(), i("div", su, [
                  a(_)?.send && o.value.can_resend ? (l(), O(a(D), {
                    key: 0,
                    label: "Send again",
                    loading: w.value,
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
                  a(_)?.administer_delivery ? (l(), O(a(D), {
                    key: 1,
                    label: "Open delivery settings",
                    severity: "secondary",
                    outlined: "",
                    onClick: m[3] || (m[3] = (L) => a(fa)(L.currentTarget, "/system/settings/mail"))
                  })) : V("", !0)
                ]))
              ])
            ])) : o.value.status === "queued" ? (l(), i("p", iu, [
              s(a(P), {
                icon: "tabler:clock",
                "aria-hidden": "true"
              }),
              m[12] || (m[12] = Z("Waiting to be delivered. ", -1))
            ])) : V("", !0),
            t("dl", nu, [
              m[18] || (m[18] = t("dt", null, "To", -1)),
              t("dd", null, y(o.value.to.join(", ")), 1),
              o.value.cc?.length ? (l(), i(K, { key: 0 }, [
                m[13] || (m[13] = t("dt", null, "Cc", -1)),
                t("dd", null, y(o.value.cc.join(", ")), 1)
              ], 64)) : V("", !0),
              o.value.bcc?.length ? (l(), i(K, { key: 1 }, [
                m[14] || (m[14] = t("dt", null, "Bcc", -1)),
                t("dd", null, y(o.value.bcc.join(", ")), 1)
              ], 64)) : V("", !0),
              o.value.reply_to ? (l(), i(K, { key: 2 }, [
                m[15] || (m[15] = t("dt", null, "Reply-to", -1)),
                t("dd", null, y(o.value.reply_to), 1)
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
                  onClick: m[4] || (m[4] = (L) => a(c)({ name: "resource", kind: "message", resource: o.value.template, section: "content" }))
                }, null, 8, ["label"])) : (l(), i("span", ou, y(ae.value || "Written directly"), 1))
              ]),
              m[20] || (m[20] = t("dt", null, "Sent by", -1)),
              t("dd", null, [
                Z(y(a(Te)(o.value.sender_label, o.value.sender)), 1),
                o.value.origin ? (l(), i("span", ru, y(a(oa)(o.value.origin)), 1)) : V("", !0)
              ]),
              f.value.length ? (l(), i(K, { key: 3 }, [
                m[16] || (m[16] = t("dt", null, "Attachments", -1)),
                t("dd", null, y(f.value.join(", ")), 1)
              ], 64)) : V("", !0),
              o.value.resend_of ? (l(), i(K, { key: 4 }, [
                m[17] || (m[17] = t("dt", null, "Sent again from", -1)),
                t("dd", null, [
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "The original message",
                    onClick: m[5] || (m[5] = (L) => a(c)({ name: "activity", message: o.value.resend_of }))
                  })
                ])
              ], 64)) : V("", !0)
            ]),
            t("section", uu, [
              m[21] || (m[21] = t("h3", {
                id: "message-history",
                class: "mail-label"
              }, "History", -1)),
              t("ol", du, [
                (l(!0), i(K, null, me(U.value, (L) => (l(), i("li", {
                  key: L.label
                }, [
                  t("span", null, y(L.label), 1),
                  t("span", cu, y(a(Ye)(L.at)), 1)
                ]))), 128))
              ])
            ]),
            I.value.length ? (l(), O(Za, {
              key: 2,
              label: "Technical details"
            }, {
              default: N(() => [
                t("dl", vu, [
                  (l(!0), i(K, null, me(I.value, (L) => (l(), i(K, {
                    key: L.label
                  }, [
                    t("dt", null, y(L.label), 1),
                    t("dd", mu, y(L.value), 1)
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
}), bu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, yu = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "status"
}, pu = { class: "mail-health-text" }, hu = { class: "mail-toolbar" }, gu = {
  key: 1,
  class: "mail-count",
  role: "status"
}, ku = {
  key: 1,
  class: "mail-muted mail-search-window",
  role: "status"
}, $u = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, wu = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, _u = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, xu = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, Cu = { class: "mail-sub" }, Vu = {
  key: 0,
  class: "mail-sub"
}, Su = { class: "mail-muted" }, Tu = {
  key: 2,
  class: "mail-more"
}, Ru = {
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
    const r = e, { library: n, go: d, capabilities: p } = pe(), c = b("all"), _ = b(r.template ?? null), u = b(30), h = b(""), C = b("");
    let o;
    X(h, (A) => {
      clearTimeout(o), o = setTimeout(() => {
        C.value = A.trim();
      }, 250);
    }), X(() => r.template, (A) => {
      A !== void 0 && (_.value = A);
    });
    const $ = [
      { label: "All", value: "all" },
      { label: "Pending", value: "queued" },
      { label: "Sent", value: "sent" },
      { label: "Failed", value: "failed" }
    ], S = [{ label: "Last 24 hours", value: 1 }, { label: "Last 7 days", value: 7 }, { label: "Last 30 days", value: 30 }], x = ke([]), T = b(), j = b(!0), w = b(!1), g = b(!1), v = b(!1), R = b(""), M = b(""), J = b(""), ee = _e();
    function ae(A) {
      return {
        status: c.value === "all" ? void 0 : c.value,
        message: _.value || void 0,
        since: Date.now() - u.value * 24 * 60 * 60 * 1e3,
        q: C.value || void 0,
        cursor: A
      };
    }
    async function q(A = !1) {
      const Y = ee();
      j.value = !0;
      try {
        const z = await ta.list(ae());
        if (!Y()) return;
        x.value = z.items, T.value = z.next_cursor, f.value = z.total, I.value = !!z.total_is_lower_bound, k.value = z.failed_today ?? 0, R.value = M.value = J.value = "", v.value = !1, w.value = !0;
      } catch (z) {
        if (!Y()) return;
        v.value = Ke(z);
        const H = v.value ? "" : se(z, "Activity could not be loaded.");
        A && w.value && !v.value ? J.value = H : R.value = H;
      } finally {
        Y() && (j.value = !1);
      }
    }
    async function U() {
      if (j.value || !T.value || g.value) return;
      const A = ee();
      g.value = !0, M.value = "";
      try {
        const Y = await ta.list(ae(T.value));
        if (!A()) return;
        const z = new Set(x.value.map((H) => H.message_id));
        x.value = [...x.value, ...Y.items.filter((H) => !z.has(H.message_id))], T.value = Y.next_cursor;
      } catch (Y) {
        A() && (M.value = se(Y, "More activity could not be loaded."));
      } finally {
        g.value = !1;
      }
    }
    const f = b(), I = b(!1), k = b(0);
    X([c, _, u, C], () => {
      q();
    }), We(() => q(w.value)), Le("mail.activity", () => {
      q(w.value);
    });
    const m = B(() => {
      const A = f.value ?? x.value.length;
      return I.value ? `${A.toLocaleString()}+ messages` : he(A, "message");
    }), L = B(() => I.value && !!C.value), le = B(() => k.value ? `${he(k.value, "message")} failed today.` : "");
    function oe(A) {
      return A ? p.value?.edit_library ? n.title("message", A) : A : "—";
    }
    function te(A) {
      d({ name: "activity", message: A.message_id });
    }
    function E() {
      d({ name: "activity", template: _.value || void 0 });
    }
    return (A, Y) => (l(), i(K, null, [
      s(na, {
        title: "Activity",
        description: "Every email sent from this workspace in the last 30 days."
      }),
      v.value ? (l(), i("p", bu, [
        s(a(P), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        Y[8] || (Y[8] = Z("Ask an administrator to grant you access to mail delivery. ", -1))
      ])) : (l(), i(K, { key: 1 }, [
        le.value ? (l(), i("p", yu, [
          s(a(P), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          t("span", pu, [
            t("strong", null, y(le.value), 1),
            Z(" " + y(c.value === "failed" ? "" : "Open one to see why, then send it again."), 1)
          ]),
          c.value !== "failed" ? (l(), O(a(D), {
            key: 0,
            label: "Show failed",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[0] || (Y[0] = (z) => c.value = "failed")
          })) : V("", !0)
        ])) : V("", !0),
        t("div", hu, [
          s(a(Ce), {
            modelValue: c.value,
            "onUpdate:modelValue": Y[1] || (Y[1] = (z) => c.value = z),
            options: $,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Status"
          }, null, 8, ["modelValue"]),
          a(p)?.edit_library ? (l(), O(Ge, {
            key: 0,
            modelValue: _.value,
            "onUpdate:modelValue": Y[2] || (Y[2] = (z) => _.value = z),
            kind: "message",
            label: "Message",
            class: "mail-filter",
            placeholder: "All messages",
            "show-clear": ""
          }, null, 8, ["modelValue"])) : V("", !0),
          s(a(Fe), {
            modelValue: u.value,
            "onUpdate:modelValue": Y[3] || (Y[3] = (z) => u.value = z),
            options: S,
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
                modelValue: h.value,
                "onUpdate:modelValue": Y[4] || (Y[4] = (z) => h.value = z),
                fluid: "",
                type: "search",
                maxlength: "256",
                "aria-label": "Search subject or recipient",
                placeholder: "Search subject or recipient…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          w.value ? (l(), i("span", gu, y(m.value), 1)) : V("", !0)
        ]),
        L.value ? (l(), i("p", ku, " Search looks through the newest 10,000 messages that match the other filters. Narrow the period or the message to search further back. ")) : V("", !0),
        R.value ? (l(), i("div", $u, [
          t("span", null, y(R.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[5] || (Y[5] = (z) => q())
          })
        ])) : V("", !0),
        J.value ? (l(), i("div", wu, [
          t("span", null, y(J.value) + " The list shows what was loaded before.", 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: Y[6] || (Y[6] = (z) => q(!0))
          })
        ])) : j.value && !w.value ? (l(), i("p", _u, [
          s(a(P), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          Y[9] || (Y[9] = Z("Loading activity…", -1))
        ])) : w.value ? (l(), i(K, { key: 5 }, [
          x.value.length ? (l(), O(a(_a), {
            key: 1,
            value: x.value,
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
                  t("span", Cu, y(a(zl)(z.to)), 1)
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
                    Z(y(oe(z.template)), 1)
                  ], 64))
                ]),
                _: 1
              }),
              s(a(fe), { header: "Sent by" }, {
                body: N(({ data: z }) => [
                  t("span", null, y(a(Te)(z.sender_label, z.sender)), 1),
                  z.origin ? (l(), i("span", Vu, y(a(oa)(z.origin)), 1)) : V("", !0)
                ]),
                _: 1
              }),
              s(a(fe), {
                header: "When",
                "header-class": "mail-col-when",
                "body-class": "mail-col-when"
              }, {
                body: N(({ data: z }) => [
                  t("span", Su, y(a(Ol)(z.created_at)), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["value"])) : (l(), i("p", xu, y(C.value ? "Nothing matches. Try another subject or recipient." : "No email was sent in this period."), 1)),
          T.value ? (l(), i("div", Tu, [
            M.value ? (l(), i("span", Ru, y(M.value), 1)) : V("", !0),
            s(a(D), {
              label: M.value ? "Retry" : "Show more",
              severity: "secondary",
              outlined: "",
              loading: g.value,
              disabled: j.value,
              onClick: U
            }, null, 8, ["label", "loading", "disabled"])
          ])) : V("", !0)
        ], 64)) : V("", !0)
      ], 64)),
      s(fu, {
        "message-id": e.message,
        onClose: E
      }, null, 8, ["message-id"])
    ], 64));
  }
}), Uu = { class: "kx-shell kx-settings-shell mail-admin" }, Lu = { class: "kx-main" }, Iu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Au = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Eu = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Nu = /* @__PURE__ */ ne({
  __name: "MailAdmin",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(e, { emit: r }) {
    const n = e, d = r, p = ke(qa(n.route ?? "")), c = B(() => p.value), _ = b(!1);
    X(_, (E) => d("dirty-change", E), { flush: "sync" });
    let u = !1;
    async function h() {
      if (!_.value) return !0;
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
    function C(E, A) {
      return E.name === "resource" && A.name === "resource" && E.kind === A.kind && E.resource === A.resource;
    }
    async function o(E) {
      const A = Ae(E);
      !C(c.value, E) && !await h() || (C(c.value, E) || (_.value = !1), p.value = E, n.route !== void 0 && A !== n.route && d("navigate", A));
    }
    X(() => n.route, async (E, A) => {
      if (E === void 0) return;
      const Y = qa(E);
      if (Ae(Y) !== Ae(p.value)) {
        if (!C(p.value, Y) && _.value) {
          if (!await h()) {
            A !== void 0 && n.route === E && d("navigate", Ae(p.value));
            return;
          }
          _.value = !1;
        }
        n.route === E && (p.value = Y);
      }
    });
    const $ = ft(), { lookupError: S } = $, x = b(), T = b(), j = b(""), w = _e();
    async function g() {
      const E = w();
      j.value = "";
      try {
        const A = await Dl.capabilities();
        if (!E()) return;
        if (x.value = A, !A.administer_delivery) {
          T.value = void 0;
          return;
        }
        const Y = await ql.status();
        E() && (T.value = Y);
      } catch (A) {
        E() && (j.value = se(A, "Mail access and delivery settings could not be loaded."));
      }
    }
    We(async () => {
      $.refresh(), await g();
    });
    const v = b(!1), R = b(!1), M = b({});
    function J(E) {
      M.value = E, v.value = !0;
    }
    Ul(il, {
      library: $,
      capabilities: x,
      delivery: T,
      go: (E) => {
        o(E);
      },
      create: J,
      upload: () => {
        R.value = !0;
      },
      setDirty: (E) => {
        _.value = E;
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
    }, q = B(() => x.value?.edit_library === !0), U = B(() => q.value || nl(x.value)), f = B(() => x.value?.administer_delivery === !0);
    X([c, q, U, f], ([E, A, Y, z]) => {
      A || z && E.name === "activity" || (Y && (E.name !== "library" || E.section !== "all") ? o({ name: "library", section: "all" }) : !Y && z && o({ name: "activity" }));
    });
    const I = B(() => [
      ...q.value ? [{ heading: "Library", items: [
        { value: "messages", label: "Messages", icon: ye.message },
        { value: "bases", label: "Base templates", icon: ye.base },
        { value: "parts", label: "Parts", icon: ye.part },
        { value: "assets", label: "Images", icon: ye.asset }
      ] }] : [],
      ...f.value ? [{ heading: "Delivery", items: [{ value: "activity", label: "Activity", icon: "tabler:activity" }] }] : []
    ]), k = { value: "all", label: "All resources", icon: "tabler:table" }, m = b("");
    X(() => Ae(c.value), () => {
      m.value = "";
    });
    const L = B(() => {
      const E = c.value;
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
      const E = c.value;
      return E.name === "resource" ? E.section : E.name === "activity" ? "activity" : E.section;
    });
    function oe(E) {
      const A = c.value;
      if (A.name === "resource") {
        o(E === "all" ? { name: "library", section: ha(A.kind) } : { ...A, section: E });
        return;
      }
      o(E === "activity" ? { name: "activity" } : { name: "library", section: E });
    }
    const te = b();
    return X(() => Ae(c.value), () => {
      te.value?.scrollTo({ top: 0 });
    }), (E, A) => (l(), i("main", Uu, [
      s(it, {
        label: "Mail sections",
        title: "Mail",
        value: le.value,
        groups: L.value ? L.value.groups : I.value,
        "leading-item": L.value?.leading ?? (U.value ? k : void 0),
        "onUpdate:value": oe
      }, null, 8, ["value", "groups", "leading-item"]),
      t("div", Lu, [
        t("div", {
          ref_key: "main",
          ref: te,
          class: ce(["kx-main-scroll mail-main", { "mail-main-wide": c.value.name === "resource" && c.value.section === "content" }])
        }, [
          j.value ? (l(), i("p", Iu, y(j.value), 1)) : V("", !0),
          a(S) ? (l(), i("p", Au, y(a(S)), 1)) : V("", !0),
          c.value.name === "activity" ? (l(), i(K, { key: 2 }, [
            f.value ? (l(), O(ju, {
              key: 0,
              message: c.value.message,
              template: c.value.template
            }, null, 8, ["message", "template"])) : x.value ? (l(), i("p", Eu, "Ask an administrator to grant you access to mail delivery.")) : V("", !0)
          ], 64)) : U.value && !q.value ? (l(), O(Fa, {
            key: 3,
            section: "all"
          })) : U.value ? (l(), i(K, { key: 4 }, [
            c.value.name === "resource" ? (l(), O(yo, {
              key: c.value.kind + "/" + c.value.resource,
              kind: c.value.kind,
              name: c.value.resource,
              section: c.value.section
            }, null, 8, ["kind", "name", "section"])) : c.value.section === "assets" ? (l(), O(Sr, {
              key: 1,
              asset: c.value.asset
            }, null, 8, ["asset"])) : (l(), O(Fa, {
              key: 2,
              section: c.value.section
            }, null, 8, ["section"]))
          ], 64)) : V("", !0)
        ], 2)
      ]),
      q.value ? (l(), i(K, { key: 0 }, [
        s(Hr, {
          visible: v.value,
          intent: M.value,
          onClose: A[0] || (A[0] = (Y) => v.value = !1)
        }, null, 8, ["visible", "intent"]),
        s(ml, {
          visible: R.value,
          onClose: A[1] || (A[1] = (Y) => R.value = !1)
        }, null, 8, ["visible"])
      ], 64)) : V("", !0)
    ]));
  }
}), Mu = /* @__PURE__ */ ne({
  __name: "MailAdminRoot",
  setup(e) {
    const r = wl(), n = _l();
    return (d, p) => (l(), O(Nu, {
      route: a(r).route,
      onNavigate: p[0] || (p[0] = (c) => a(n)("navigate", { route: c })),
      onDirtyChange: p[1] || (p[1] = (c) => a(n)("dirty-change", { dirty: c }))
    }, null, 8, ["route"]));
  }
}), od = { rootComponent: Mu, plugins: [xl] };
export {
  od as config
};
