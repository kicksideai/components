import { u as We, a as wl, b as _l, P as xl } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ie, useId as fe, openBlock as l, createElementBlock as i, unref as a, normalizeClass as ue, createElementVNode as t, createTextVNode as G, toDisplayString as p, createCommentVNode as C, renderSlot as Be, computed as H, createBlock as O, resolveDynamicComponent as Cl, normalizeProps as Vl, guardReactiveProps as Sl, createSlots as ka, withCtx as M, Fragment as K, renderList as ce, inject as Tl, reactive as Wa, ref as b, createVNode as s, watch as Q, nextTick as He, shallowRef as ke, withModifiers as Se, onBeforeUnmount as sa, useModel as Ka, mergeModels as va, defineAsyncComponent as ma, withDirectives as Rl, vShow as jl, provide as Ul } from "vue";
import { loadByTagName as Ll, host as Me, api as Al, on as Il } from "@wippy-fe/proxy";
import { Icon as z } from "@iconify/vue";
import { u as Le, l as se, d as te, s as aa, p as El, a as _e, k as ge, b as ia, A as Nl, e as $e, c as he, w as Ya, f as Te, _ as na, g as $a, h as be, i as Ga, j as Ke, m as Za, n as wa, o as Ye, q as Qa, r as oa, t as Ml, v as ra, x as fa, y as Xa, z as el, B as al, C as Pl, D as ll, E as tl, F as ta, G as zl, H as Ol, I as Dl, J as ql } from "./navigation-o6pcWRFP.js";
import ze from "primevue/skeleton";
import D from "primevue/button";
import me from "primevue/column";
import _a from "primevue/datatable";
import xa from "primevue/iconfield";
import Ca from "primevue/inputicon";
import de from "primevue/inputtext";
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
const Kl = ["aria-labelledby"], Yl = { class: "kx-railhead" }, Gl = ["id"], Zl = { key: 0 }, Ql = { class: "kx-railhead-acts" }, Xl = { class: "kx-rail-body" }, et = /* @__PURE__ */ ie({
  __name: "ListRail",
  props: {
    title: {},
    count: {},
    settings: { type: Boolean }
  },
  setup(e) {
    const r = fe();
    return (n, u) => (l(), i("aside", {
      class: ue(["kx-rail", { "kx-settings-list-rail": e.settings }]),
      "aria-labelledby": a(r)
    }, [
      t("div", Yl, [
        t("span", {
          id: a(r),
          class: "kx-railhead-title"
        }, [
          G(p(e.title), 1),
          e.count !== void 0 ? (l(), i("b", Zl, p(e.count), 1)) : C("", !0)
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
}, tt = ["aria-current", "onClick"], st = { class: "kx-settings-rail-label" }, it = /* @__PURE__ */ ie({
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
    const r = e, n = H(() => r.leadingItem ? [{ items: [r.leadingItem] }, ...r.groups] : r.groups);
    function u(y) {
      const d = [...y.currentTarget.querySelectorAll(".kx-settings-rail-item")], V = d.indexOf(y.target);
      if (V < 0) return;
      let v;
      switch (y.key) {
        case "ArrowDown":
        case "ArrowRight":
          v = (V + 1) % d.length;
          break;
        case "ArrowUp":
        case "ArrowLeft":
          v = (V + d.length - 1) % d.length;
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
      y.preventDefault(), d[v]?.focus();
    }
    return (y, d) => (l(), O(Cl(e.title ? et : "div"), Vl(Sl(e.title ? { title: e.title, count: e.count, settings: !0 } : { class: "kx-settings-rail-standalone" })), ka({
      default: M(() => [
        t("nav", {
          class: ue(["kx-settings-rail", { "kx-settings-rail-framed": e.title }]),
          "aria-label": e.label,
          onKeydown: u
        }, [
          (l(!0), i(K, null, ce(n.value, (V, v) => (l(), i("div", {
            key: V.items[0]?.value ?? v,
            class: ue(["kx-settings-rail-section", { "kx-settings-rail-leading": e.leadingItem && v === 0 }])
          }, [
            V.heading ? (l(), i("div", lt, p(V.heading), 1)) : C("", !0),
            (l(!0), i(K, null, ce(V.items, (k) => (l(), i("button", {
              key: k.value,
              type: "button",
              class: "kx-settings-rail-item",
              "aria-current": k.value === e.value ? "true" : void 0,
              onClick: (x) => y.$emit("update:value", k.value)
            }, [
              k.icon ? (l(), O(a(z), {
                key: 0,
                class: "kx-settings-rail-icon",
                icon: k.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : C("", !0),
              t("span", st, p(k.label), 1)
            ], 8, tt))), 128))
          ], 2))), 128))
        ], 42, at)
      ]),
      _: 2
    }, [
      e.title && y.$slots.actions ? {
        name: "actions",
        fn: M(() => [
          Be(y.$slots, "actions")
        ]),
        key: "0"
      } : void 0
    ]), 1040));
  }
}), il = Symbol("mail-admin");
function ye() {
  const e = Tl(il);
  if (!e) throw new Error("Mail administration context is missing");
  return e;
}
const za = 1, ya = 2, nt = { view: za, edit: za | ya }, ot = { view: "Can view", edit: "Can edit" }, Oa = ["view", "edit"].map((e) => ({ value: e, label: ot[e] })), rt = { user: "Person", group: "Role" }, ut = { user: "Unknown person", group: "Unknown role" };
function dt(e) {
  return (e & ya) === ya ? "edit" : "view";
}
function Da(e, r) {
  return { subject: { subject_id: e.subject_id, subject_type: e.subject_type }, access_mask: nt[r] };
}
function ct(e) {
  return { subject: { subject_id: e.subject_id, subject_type: e.subject_type } };
}
function nl(e) {
  return e?.share_library === !0;
}
function vt(e, r) {
  const n = new Map(r.map((u) => [u.type + ":" + u.id, u]));
  return e.map((u) => {
    const y = n.get(u.subject_type + ":" + u.subject_id), d = y?.label.trim() ? y.label : "";
    return {
      subject_id: u.subject_id,
      subject_type: u.subject_type,
      level: dt(u.access_mask),
      label: d || ut[u.subject_type],
      detail: y?.sublabel || rt[u.subject_type],
      known: !!d
    };
  }).sort((u, y) => +(y.level === "edit") - +(u.level === "edit") || u.label.localeCompare(y.label));
}
function mt(e) {
  if (!e || typeof e != "object") return;
  const r = e, n = typeof r.principal_id == "string" ? r.principal_id : r.id, u = r.type;
  if (!(typeof n != "string" || !n || u !== "user" && u !== "group"))
    return { id: n, type: u, label: typeof r.label == "string" ? r.label : "" };
}
function ol(e) {
  const { kind: r, name: n, title: u, description: y, state: d, revision: V, origin: v, origin_label: k, base: x, author: o, author_label: w, updated_at: T, used_by: _ } = e, S = _ && {
    messages: _.messages?.length,
    recent_sources: _.recent_senders?.length
  };
  return { kind: r, name: n, title: u, description: y, state: d, revision: V, origin: v, origin_label: k, base: x, author: o, author_label: w, updated_at: T, used_by: S };
}
const Pe = 100, pa = 50;
function ft() {
  const e = Wa(/* @__PURE__ */ new Map()), r = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), y = b(""), d = b(0);
  let V = !1;
  const v = (c, R) => `${c}/${R}`;
  function k(c) {
    for (const R of c) e.set(v(R.kind, R.name), R);
  }
  async function x(c, R) {
    const P = d.value;
    for (let Y = 0; Y < R.length; Y += Pe) {
      const X = R.slice(Y, Y + Pe);
      try {
        const ee = await se.page({ kind: c, names: X, limit: Pe });
        if (P !== d.value) return;
        const B = new Map(ee.items.map((L) => [L.name, L]));
        for (const L of X) {
          const f = v(c, L);
          e.has(f) || e.set(f, B.get(L) ?? null);
        }
      } catch (ee) {
        if (P !== d.value) return;
        for (const B of X) u.set(v(c, B), P);
        y.value = te(ee, "Library references could not be loaded.");
      } finally {
        if (P === d.value) for (const ee of X) n.delete(v(c, ee));
      }
    }
  }
  function o() {
    V = !1;
    const c = [...r.entries()];
    r.clear();
    for (const [R, P] of c) x(R, [...P]);
  }
  function w(c, R) {
    const P = v(c, R);
    if (u.get(P) === d.value || e.has(P) || n.has(P)) return;
    n.add(P);
    const Y = r.get(c) ?? /* @__PURE__ */ new Set();
    Y.add(R), r.set(c, Y), V || (V = !0, queueMicrotask(o));
  }
  function T(c, R) {
    const P = e.get(v(c, R));
    return P === void 0 && w(c, R), P ?? void 0;
  }
  function _(c, R) {
    const P = e.get(v(c, R));
    if (P === void 0) {
      w(c, R);
      return;
    }
    return P !== null;
  }
  function S(c, R) {
    const P = e.get(v(c, R));
    if (P === void 0) {
      w(c, R);
      return;
    }
    return P?.title ?? R;
  }
  async function j(c, R, P) {
    const Y = d.value, X = await se.page({ kind: c, q: R || void 0, names: P, limit: pa });
    return Y === d.value && k(X.items), X;
  }
  function $(c, R, P) {
    e.set(v(c, R), P ?? null);
  }
  function g() {
    d.value++, r.clear(), n.clear(), u.clear(), e.clear(), y.value = "";
  }
  return Le("mail.library", g), { find: T, exists: _, title: S, search: j, remember: k, patch: $, refresh: g, lookupError: y };
}
const bt = { class: "kx-empty" }, yt = { class: "kx-empty-ico" }, pt = { class: "kx-empty-title" }, ht = {
  key: 0,
  class: "kx-empty-sub"
}, ua = /* @__PURE__ */ ie({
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
      t("div", pt, p(e.title), 1),
      e.hint || r.$slots.hint ? (l(), i("p", ht, [
        Be(r.$slots, "hint", {}, () => [
          G(p(e.hint), 1)
        ])
      ])) : C("", !0),
      e.cta ? (l(), O(a(D), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (u) => r.$emit("cta"))
      }, ka({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: M(({ class: u }) => [
            s(a(z), {
              icon: e.ctaIcon,
              class: ue(u),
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
function ha(e) {
  return Va[e];
}
function kt(e) {
  return rl[e];
}
function ul(e) {
  return e === "base" ? ["content", "used-by", "history"] : e === "part" ? ["content", "variables", "history"] : gt;
}
function Ie(e) {
  return e.name === "activity" ? e.message ? `activity/${encodeURIComponent(e.message)}` : e.template ? `activity/template/${encodeURIComponent(e.template)}` : "activity" : e.name === "library" ? e.section === "assets" && e.asset ? `assets/${encodeURIComponent(e.asset)}` : e.section === "all" ? "" : e.section : `${Va[e.kind]}/${encodeURIComponent(e.resource)}/${e.section}`;
}
function qa(e) {
  const r = (e ?? "").replace(/^\/+|\/+$/g, "").split("/").filter(Boolean), [n, u, y] = r;
  if (!n) return { name: "library", section: "all" };
  try {
    if (n === "activity")
      return u === "template" && y ? { name: "activity", template: decodeURIComponent(y) } : u ? { name: "activity", message: decodeURIComponent(u) } : { name: "activity" };
    if (n === "assets") return u ? { name: "library", section: "assets", asset: decodeURIComponent(u) } : { name: "library", section: "assets" };
    const d = rl[n];
    if (!d) return { name: "library", section: "all" };
    if (!u) return { name: "library", section: n };
    const v = ul(d).find((k) => k === y) ?? "content";
    return { name: "resource", kind: d, resource: decodeURIComponent(u), section: v };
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
  Q(e, (n) => {
    if (n) {
      r = $t();
      return;
    }
    const u = r;
    r = null, He(() => {
      u?.isConnected && u.focus();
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
}, At = {
  key: 2,
  class: "mail-list",
  "aria-label": "People and roles with access"
}, It = { class: "mail-list-main" }, Et = { class: "mail-share-name" }, Nt = { class: "mail-sub" }, Ba = "wc-principal-picker", Mt = /* @__PURE__ */ ie({
  __name: "LibrarySharing",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r;
    we(() => n.visible);
    const y = b(!!customElements.get(Ba)), d = b("");
    async function V() {
      if (!y.value) {
        d.value = "";
        try {
          await Ll(Ba, { timeoutMs: 8e3 }), y.value = !0;
        } catch (f) {
          d.value = f instanceof Error ? f.message : String(f);
        }
      }
    }
    const v = ke([]), k = b(!1), x = b(!1), o = b(""), w = b(""), T = b(""), _ = _e();
    async function S() {
      const f = _();
      k.value = !0, o.value = "";
      try {
        const { access: A } = await aa.list();
        let h = [], m = "";
        if (A.length)
          try {
            h = await El.resolve(A.map((U) => ({ type: U.subject_type, id: U.subject_id })));
          } catch (U) {
            m = te(U, "The names of the people and roles could not be loaded.");
          }
        if (!f()) return;
        v.value = vt(A, h), w.value = m, x.value = !0;
      } catch (A) {
        f() && (o.value = te(A, "Who has access to the mail library could not be loaded."));
      } finally {
        f() && (k.value = !1);
      }
    }
    const j = b(), $ = b("view"), g = b(0), c = b(""), R = (f) => f.subject_type + ":" + f.subject_id;
    Q(() => n.visible, (f) => {
      f && (j.value = void 0, $.value = "view", T.value = w.value = "", g.value++, V(), S());
    }, { immediate: !0 });
    function P(f) {
      j.value = mt(f.detail);
    }
    async function Y(f, A, h) {
      c.value = h, T.value = "";
      try {
        return await f(), await S(), !0;
      } catch (m) {
        return T.value = te(m, A), !1;
      } finally {
        c.value = "";
      }
    }
    async function X() {
      const f = j.value;
      !f || c.value || !await Y(
        () => aa.share(Da({ subject_id: f.id, subject_type: f.type }, $.value)),
        "The mail library could not be shared.",
        "new"
      ) || (j.value = void 0, $.value = "view", g.value++);
    }
    function ee(f, A) {
      A === f.level || c.value || Y(() => aa.share(Da(f, A)), "The access could not be changed.", R(f));
    }
    async function B(f) {
      c.value || await Me.confirm({
        header: "Remove access",
        message: `Remove ${f.label}’s access to the mail library?`,
        acceptLabel: "Remove access",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger",
        defaultFocus: "reject"
      }) && n.visible && await Y(() => aa.revoke(ct(f)), "The access could not be removed.", R(f));
    }
    const L = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (f, A) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !c.value,
      "close-on-escape": !c.value,
      class: "mail-dialog mail-share-dialog",
      pt: L,
      "aria-label": "Share mail library",
      "onUpdate:visible": A[3] || (A[3] = (h) => {
        h || u("close");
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
          disabled: !!c.value,
          onClick: A[2] || (A[2] = (h) => u("close"))
        }, null, 8, ["disabled"])
      ]),
      default: M(() => [
        t("div", _t, [
          t("div", xt, [
            t("div", Ct, [
              y.value ? (l(), i("wc-principal-picker", {
                key: g.value,
                kinds: "user,group",
                placeholder: "Choose a person or role…",
                onConfigChanged: Se(P, ["stop"])
              }, null, 32)) : d.value ? (l(), i("p", Vt, "The person and role picker could not be loaded. " + p(d.value), 1)) : (l(), i("p", St, [
                s(a(z), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                A[5] || (A[5] = G("Loading…", -1))
              ]))
            ]),
            s(a(Fe), {
              modelValue: $.value,
              "onUpdate:modelValue": A[0] || (A[0] = (h) => $.value = h),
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
              disabled: !j.value || !!c.value,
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
          ]),
          A[8] || (A[8] = t("p", { class: "mail-field-hint" }, "To edit, people also need the Edit mail library permission in Security.", -1)),
          T.value ? (l(), i("p", Tt, p(T.value), 1)) : C("", !0),
          t("section", Rt, [
            A[7] || (A[7] = t("h3", {
              id: "mail-share-list-head",
              class: "mail-label"
            }, "People and roles with access", -1)),
            o.value ? (l(), i("div", jt, [
              t("span", null, p(o.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: A[1] || (A[1] = (h) => S())
              })
            ])) : k.value && !x.value ? (l(), i("p", Ut, [
              s(a(z), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              A[6] || (A[6] = G("Loading who has access…", -1))
            ])) : x.value ? (l(), i(K, { key: 2 }, [
              w.value ? (l(), i("p", Lt, p(w.value), 1)) : C("", !0),
              v.value.length ? (l(), i("ul", At, [
                (l(!0), i(K, null, ce(v.value, (h) => (l(), i("li", {
                  key: R(h),
                  class: "mail-list-row"
                }, [
                  s(a(z), {
                    icon: h.subject_type === "group" ? "tabler:users-group" : "tabler:user",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  t("span", It, [
                    t("span", Et, p(h.label), 1),
                    t("span", Nt, p(h.detail), 1)
                  ]),
                  s(a(Fe), {
                    "model-value": h.level,
                    options: a(Oa),
                    "option-label": "label",
                    "option-value": "value",
                    "append-to": "self",
                    "aria-label": "Access for " + h.label,
                    class: "mail-share-level",
                    disabled: !!c.value,
                    loading: c.value === R(h),
                    "onUpdate:modelValue": (m) => ee(h, m)
                  }, null, 8, ["model-value", "options", "aria-label", "disabled", "loading", "onUpdate:modelValue"]),
                  s(a(D), {
                    text: "",
                    severity: "secondary",
                    size: "small",
                    "aria-label": "Remove " + h.label,
                    title: "Remove access",
                    disabled: !!c.value,
                    onClick: (m) => B(h)
                  }, {
                    icon: M(() => [
                      s(a(z), {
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
            ], 64)) : C("", !0)
          ])
        ])
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), Pt = "default-src 'none'; img-src data:; style-src 'unsafe-inline'", zt = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${Pt}"><base target="_blank">`;
function Sa(e, r) {
  let n = e;
  for (const [u, y] of Object.entries(r ?? {}))
    n = n.split("cid:" + u).join(y);
  return zt + n;
}
const Ot = {
  class: "mail-problem",
  role: "alert"
}, Dt = { class: "mail-problem-lead" }, qt = {
  key: 0,
  class: "mail-problem-detail"
}, Bt = {
  key: 1,
  class: "mail-problem-involved"
}, Ht = {
  key: 0,
  class: "mail-problem-self"
}, ga = /* @__PURE__ */ ie({
  __name: "ProblemNote",
  props: {
    problem: {},
    draft: {}
  },
  setup(e) {
    const r = e, { library: n, go: u } = ye(), y = { html: "HTML", text: "plain text", subject: "subject", variables: "variables", samples: "sample values" }, d = (o) => n.title(o.kind, o.name), V = (o) => !!o && !!r.draft && o.kind === r.draft.kind && o.name === r.draft.name, v = H(() => {
      const { resource: o, face: w, previewOf: T } = r.problem, _ = w ? y[w] : "";
      if (o && r.draft && r.draft.kind !== "message" && o.kind === "message" && o.name === T)
        return `${d(o) ?? "The message"} does not render with your changes.`;
      if (r.problem.tooLarge) {
        const S = !o || V(o) ? r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it" : d(o) ?? "a resource it uses";
        return `The ${_ || "content"} of ${S} is larger than Mail can send. Keep each rendered face under ${ia(r.problem.tooLarge)}.`;
      }
      if (!o || V(o)) {
        const S = r.draft ? `this ${ge[r.draft.kind].toLowerCase()}` : "it";
        return _ ? `The ${_} of ${S} does not render.` : `${S[0].toUpperCase()}${S.slice(1)} does not render.`;
      }
      return `${d(o) ?? "A resource it uses"} does not render${_ ? ` (${_})` : ""}.`;
    }), k = H(() => r.problem.candidates ?? []);
    function x(o) {
      o.kind === "asset" ? u({ name: "library", section: "assets", asset: o.name }) : u({ name: "resource", kind: o.kind, resource: o.name, section: "content" });
    }
    return (o, w) => (l(), i("div", Ot, [
      t("p", Dt, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, p(v.value), 1)
      ]),
      e.problem.tooLarge ? C("", !0) : (l(), i("code", qt, p(e.problem.engine ?? e.problem.message), 1)),
      k.value.length ? (l(), i("p", Bt, [
        w[0] || (w[0] = t("span", { class: "mail-muted" }, "The render used these; one of them holds the problem:", -1)),
        (l(!0), i(K, null, ce(k.value, (T) => (l(), i(K, {
          key: T.kind + T.name
        }, [
          V(T) ? (l(), i("span", Ht, "This " + p(a(ge)[T.kind].toLowerCase()), 1)) : d(T) === void 0 ? (l(), O(a(ze), {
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
    const x = Array.isArray(r.messages) ? r.messages.filter((w) => typeof w == "string") : [], o = r.dependent;
    return {
      message: e.message,
      dependents: x,
      references: Array.isArray(r.resources) ? r.resources.filter(De) : void 0,
      face: Ha.find((w) => w === o?.face),
      resource: De(o?.resource) ? o.resource : void 0
    };
  }
  const u = Ha.find((x) => x === r.face) ?? (n === "invalid_template_vars" ? "samples" : void 0);
  if (!u) return;
  const y = Array.isArray(r.dependent_messages) ? r.dependent_messages.filter((x) => typeof x == "string") : [], d = Array.isArray(r.errors) ? r.errors.flatMap((x) => {
    const o = x;
    return De(o.resource) && typeof o.message == "string" ? [{ name: o.resource.name, message: o.message }] : [];
  }) : [], V = Array.isArray(r.candidate_resources) ? r.candidate_resources.filter(De) : [], v = typeof r.engine_message == "string" ? r.engine_message : void 0, k = (n === "html_too_large" || n === "text_too_large") && typeof r.maximum == "number" ? r.maximum : void 0;
  return {
    message: e.message,
    engine: v,
    tooLarge: k,
    face: u,
    resource: De(r.resource) ? r.resource : void 0,
    dependents: y.length ? y : void 0,
    reasons: d.length ? d : void 0,
    candidates: V.length ? V : void 0
  };
}
const Ft = {
  html: "HTML",
  text: "Plain text",
  subject: "Subject",
  variables: "Variables",
  samples: "Sample values"
}, Jt = { class: "kx-modal-head-icon" }, Wt = {
  key: 0,
  class: "mail-gallery-progress",
  role: "status"
}, Kt = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Yt = {
  key: 2,
  class: "mail-muted"
}, Gt = ["data-name"], Zt = { class: "mail-gallery-title" }, Qt = { class: "mail-sub" }, Xt = {
  key: 0,
  class: "mail-gallery-warning",
  role: "status"
}, es = { class: "mail-gallery-frame" }, as = {
  key: 0,
  class: "mail-muted mail-gallery-wait"
}, ls = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, ts = {
  key: 2,
  class: "mail-gallery-problem"
}, ss = {
  key: 1,
  role: "alert"
}, is = ["srcdoc", "title"], ns = {
  key: 3,
  class: "mail-more"
}, os = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, rs = 3, us = /* @__PURE__ */ ie({
  __name: "PreviewGallery",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { go: y } = ye();
    we(() => n.visible);
    const d = b([]), V = b(), v = b(), k = b(!1), x = b("");
    let o = 0, w = [], T = 0, _;
    async function S(h, m) {
      h.state = "loading";
      try {
        const U = await se.preview(h.name, []);
        if (m !== o) return;
        h.subject = U.subject, h.warning = U.warnings?.length ? U.warnings.map(Ya).join(" ") : void 0, h.document = U.html ? Sa(U.html, U.inline_assets) : "", h.state = "ready";
      } catch (U) {
        if (m !== o) return;
        h.problem = Je(U), h.failure = h.problem ? "" : te(U, "This message could not be rendered."), h.state = "failed";
      }
    }
    function j(h) {
      for (; h === o && T < rs && w.length; ) {
        const m = w.shift();
        m.state === "waiting" && (T++, S(m, h).finally(() => {
          T--, j(h);
        }));
      }
    }
    function $(h) {
      h.state !== "waiting" || w.includes(h) || (w.push(h), j(o));
    }
    const g = b();
    function c() {
      if (_?.disconnect(), typeof IntersectionObserver > "u" || !g.value) {
        for (const h of d.value) $(h);
        return;
      }
      _ = new IntersectionObserver((h) => {
        for (const m of h) {
          if (!m.isIntersecting) continue;
          const U = d.value.find((ae) => ae.name === m.target.dataset.name);
          U && $(U);
        }
      }, { root: g.value.closest(".p-dialog-content"), rootMargin: "200px" });
      for (const h of g.value.querySelectorAll("[data-name]")) _.observe(h);
    }
    async function R(h) {
      k.value = !0, x.value = "";
      try {
        const m = await se.page({ kind: "message", cursor: V.value });
        if (h !== o) return;
        d.value = [...d.value, ...m.items.map((U) => Wa({ name: U.name, title: U.title, state: "waiting" }))], V.value = m.next_cursor, v.value = m.total, await He(), c();
      } catch (m) {
        h === o && (x.value = te(m, "The messages could not be listed."));
      } finally {
        h === o && (k.value = !1);
      }
    }
    function P() {
      o++, w = [], _?.disconnect(), _ = void 0;
    }
    function Y() {
      P(), d.value = [], V.value = v.value = void 0, R(o);
    }
    function X() {
      const h = ++o;
      w = [];
      for (const m of d.value) Object.assign(m, { state: "waiting", subject: void 0, document: void 0, warning: void 0, problem: void 0, failure: void 0 });
      He(() => {
        h === o && c();
      });
    }
    Q(() => n.visible, (h) => {
      h ? Y() : P();
    }), sa(P);
    const ee = H(() => d.value.filter((h) => h.state === "ready" || h.state === "failed").length), B = H(() => d.value.filter((h) => h.state === "failed").length), L = H(() => {
      if (!d.value.length) return "";
      const h = `${ee.value} of ${he(v.value ?? d.value.length, "message")} rendered`;
      return B.value ? `${h}, ${B.value} with a problem.` : h + ".";
    });
    function f(h) {
      u("close"), y({ name: "resource", kind: "message", resource: h, section: "content" });
    }
    const A = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (h, m) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      class: "mail-dialog mail-dialog-gallery",
      pt: A,
      "aria-label": "Preview all messages",
      "onUpdate:visible": m[1] || (m[1] = (U) => {
        U || u("close");
      })
    }, {
      header: M(() => [
        t("span", Jt, [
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
          disabled: !d.value.length,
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
        d.value.length ? (l(), i("div", Wt, [
          t("span", null, p(L.value), 1),
          s(a(Bl), {
            class: "mail-gallery-bar",
            value: Math.round(ee.value / (v.value ?? d.value.length) * 100),
            "show-value": !1,
            "aria-hidden": "true"
          }, null, 8, ["value"])
        ])) : C("", !0),
        k.value && !d.value.length ? (l(), i("p", Kt, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[3] || (m[3] = G("Listing messages…", -1))
        ])) : !k.value && !x.value && !d.value.length ? (l(), i("p", Yt, "There are no messages yet.")) : C("", !0),
        t("ul", {
          ref_key: "list",
          ref: g,
          class: "mail-gallery"
        }, [
          (l(!0), i(K, null, ce(d.value, (U) => (l(), i("li", {
            key: U.name,
            "data-name": U.name,
            class: ue(["mail-gallery-tile", { "mail-gallery-failed": U.state === "failed" }])
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-gallery-open",
              "aria-label": "Open " + U.title,
              onClick: (ae) => f(U.name)
            }, {
              default: M(() => [
                t("span", Zt, p(U.title), 1),
                t("span", Qt, p(U.subject ?? ""), 1)
              ]),
              _: 2
            }, 1032, ["aria-label", "onClick"]),
            U.warning ? (l(), i("p", Xt, [
              s(a(z), {
                icon: "tabler:scissors",
                "aria-hidden": "true"
              }),
              G(p(U.warning), 1)
            ])) : C("", !0),
            t("div", es, [
              U.state === "waiting" ? (l(), i("p", as, "Renders when shown.")) : U.state === "loading" ? (l(), i("p", ls, [
                s(a(z), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                m[4] || (m[4] = G("Rendering…", -1))
              ])) : U.state === "failed" ? (l(), i("div", ts, [
                U.problem ? (l(), O(ga, {
                  key: 0,
                  problem: U.problem,
                  draft: { kind: "message", name: U.name }
                }, null, 8, ["problem", "draft"])) : (l(), i("p", ss, p(U.failure), 1))
              ])) : (l(), i("iframe", {
                key: 3,
                sandbox: "",
                srcdoc: U.document,
                title: U.title + " preview",
                tabindex: "-1"
              }, null, 8, is))
            ])
          ], 10, Gt))), 128))
        ], 512),
        V.value || x.value ? (l(), i("div", ns, [
          x.value ? (l(), i("span", os, p(x.value), 1)) : C("", !0),
          s(a(D), {
            label: x.value ? "Retry" : "Show more messages",
            severity: "secondary",
            outlined: "",
            loading: k.value,
            onClick: m[0] || (m[0] = (U) => R(a(o)))
          }, null, 8, ["label", "loading"])
        ])) : C("", !0)
      ]),
      _: 1
    }, 8, ["visible"]));
  }
}), ds = { class: "mail-source" }, cs = { key: 0 }, vs = { key: 1 }, Ta = /* @__PURE__ */ ie({
  __name: "ResourceSource",
  props: {
    resource: {}
  },
  setup(e) {
    return (r, n) => (l(), i("span", ds, [
      e.resource.state === "created" ? (l(), i("span", cs, p((e.resource.kind === "asset" ? "Uploaded by " : "Created by ") + a(Te)(e.resource.author_label, e.resource.author)), 1)) : (l(), i("span", vs, "Included with " + p(e.resource.origin_label), 1)),
      e.resource.state === "customized" ? (l(), O(a(Ue), {
        key: 2,
        severity: "info",
        value: e.resource.kind === "asset" ? "Replaced" : "Customized",
        class: "kx-tag-sm"
      }, null, 8, ["value"])) : C("", !0)
    ]));
  }
}), ms = {
  key: 0,
  class: "kx-notice mail-block",
  role: "status"
}, fs = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, bs = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, ys = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, ps = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, hs = { class: "mail-toolbar" }, gs = {
  class: "mail-count",
  role: "status"
}, ks = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, $s = {
  key: 0,
  class: "mail-sub"
}, ws = { class: "mail-kind" }, _s = { class: "mail-muted" }, xs = {
  key: 2,
  class: "mail-more"
}, Cs = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Fa = /* @__PURE__ */ ie({
  __name: "LibraryPage",
  props: {
    section: {}
  },
  setup(e) {
    const r = e, { library: n, capabilities: u, go: y, create: d } = ye(), V = H(() => u.value?.edit_library === !0), v = H(() => nl(u.value)), k = H(() => kt(r.section)), x = b("all"), o = b(""), w = b("");
    let T;
    Q(o, (q) => {
      clearTimeout(T), T = setTimeout(() => {
        w.value = q.trim();
      }, 250);
    }), Q(() => r.section, () => {
      o.value = w.value = "", x.value = "all";
    });
    const _ = ke([]), S = b(), j = b(), $ = b(!0), g = b(!1), c = b(!1), R = b(!1), P = b(""), Y = b(""), X = b(""), ee = _e(), B = () => ({ kind: k.value, state: x.value === "all" ? void 0 : x.value, q: w.value || void 0 });
    async function L(q = !1) {
      const I = ee();
      if (!V.value) {
        R.value = !0, $.value = !1;
        return;
      }
      $.value = !0;
      try {
        const J = await se.page(B());
        if (!I()) return;
        _.value = J.items, S.value = J.next_cursor, j.value = J.total, P.value = Y.value = X.value = "", R.value = !1, g.value = !0;
      } catch (J) {
        if (!I()) return;
        R.value = Ke(J);
        const pe = R.value ? "" : te(J, "The mail library could not be loaded.");
        q && g.value && !R.value ? X.value = pe : P.value = pe;
      } finally {
        I() && ($.value = !1);
      }
    }
    async function f() {
      if ($.value || !S.value || c.value) return;
      const q = ee();
      c.value = !0, Y.value = "";
      try {
        const I = await se.page({ ...B(), cursor: S.value });
        if (!q()) return;
        _.value = [..._.value, ...I.items], S.value = I.next_cursor, j.value = I.total;
      } catch (I) {
        q() && (Y.value = te(I, "More resources could not be loaded."));
      } finally {
        c.value = !1;
      }
    }
    Q([k, x, w, V], () => {
      L();
    }), We(() => L(g.value)), Le("mail.library", () => {
      L(g.value);
    });
    const A = H(() => {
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
    ], m = H(() => {
      const q = k.value ? ge[k.value].toLowerCase() : "resource", I = j.value ?? _.value.length;
      return _.value.length < I ? `${_.value.length} of ${he(I, q)}` : he(I, q);
    });
    function U(q) {
      const I = q.used_by;
      return q.kind === "base" || q.kind === "asset" ? I?.messages ? he(I.messages, "message") : "—" : q.kind === "message" ? I?.recent_sources ? he(I.recent_sources, "recent sender") : "—" : "";
    }
    function ae(q) {
      return q.base ? n.title("base", q.base) : "";
    }
    function ne(q) {
      q.kind === "asset" ? y({ name: "library", section: "assets", asset: q.name }) : y({ name: "resource", kind: q.kind, resource: q.name, section: "content" });
    }
    const le = H(() => g.value && !P.value && k.value && !_.value.length && x.value === "all" && !w.value), N = b(!1), E = b(!1);
    return (q, I) => (l(), i(K, null, [
      s(na, {
        title: A.value.title,
        description: A.value.description
      }, {
        actions: M(() => [
          v.value ? (l(), O(a(D), {
            key: 0,
            label: "Sharing",
            severity: "secondary",
            outlined: "",
            onClick: I[0] || (I[0] = (J) => E.value = !0)
          }, {
            icon: M(() => [
              s(a(z), {
                icon: "tabler:user-share",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : C("", !0),
          !R.value && (!k.value || k.value === "message") ? (l(), O(a(D), {
            key: 1,
            label: "Preview all messages",
            severity: "secondary",
            outlined: "",
            onClick: I[1] || (I[1] = (J) => N.value = !0)
          }, {
            icon: M(() => [
              s(a(z), {
                icon: "tabler:eye",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })) : C("", !0),
          R.value ? C("", !0) : (l(), O(a(D), {
            key: 2,
            label: k.value ? "New " + a(ge)[k.value].toLowerCase() : "New",
            onClick: I[2] || (I[2] = (J) => a(d)({ kind: k.value }))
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
      R.value && v.value ? (l(), i("p", ms, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        I[11] || (I[11] = G("The mail templates are not shared with you. Use Sharing to choose who can view and edit them. ", -1))
      ])) : R.value ? (l(), i("p", fs, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        I[12] || (I[12] = G("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : P.value ? (l(), i("div", bs, [
        t("span", null, p(P.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: I[3] || (I[3] = (J) => L())
        })
      ])) : C("", !0),
      X.value ? (l(), i("div", ys, [
        t("span", null, p(X.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: I[4] || (I[4] = (J) => L(!0))
        })
      ])) : $.value && !g.value ? (l(), i("p", ps, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        I[13] || (I[13] = G("Loading mail library…", -1))
      ])) : le.value && k.value ? (l(), O(ua, {
        key: 5,
        icon: a(be)[k.value],
        title: "No " + a($a)[k.value].toLowerCase() + " yet",
        hint: "Create a " + a(ge)[k.value].toLowerCase() + " from blank or from an existing one.",
        cta: "New " + a(ge)[k.value].toLowerCase(),
        "cta-icon": "tabler:plus",
        onCta: I[5] || (I[5] = (J) => a(d)({ kind: k.value }))
      }, null, 8, ["icon", "title", "hint", "cta"])) : g.value ? (l(), i(K, { key: 6 }, [
        t("div", hs, [
          s(a(Ce), {
            modelValue: x.value,
            "onUpdate:modelValue": I[6] || (I[6] = (J) => x.value = J),
            options: h,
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
                    icon: $.value ? "tabler:loader-2" : "tabler:search",
                    class: ue({ spin: $.value }),
                    "aria-hidden": "true"
                  }, null, 8, ["icon", "class"])
                ]),
                _: 1
              }),
              s(a(de), {
                modelValue: o.value,
                "onUpdate:modelValue": I[7] || (I[7] = (J) => o.value = J),
                fluid: "",
                type: "search",
                maxlength: "1024",
                "aria-label": "Search " + A.value.title.toLowerCase(),
                placeholder: "Search names and content…"
              }, null, 8, ["modelValue", "aria-label"])
            ]),
            _: 1
          }),
          t("span", gs, p(m.value), 1)
        ]),
        _.value.length ? (l(), O(a(_a), {
          key: 1,
          value: _.value,
          "data-key": (J) => J.kind + "/" + J.name,
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": A.value.title } },
          onRowClick: I[8] || (I[8] = (J) => ne(J.data))
        }, {
          default: M(() => [
            s(a(me), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: M(({ data: J }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: J.title,
                  onClick: Se((pe) => ne(J), ["stop"])
                }, null, 8, ["label", "onClick"]),
                J.description ? (l(), i("span", $s, p(J.description), 1)) : C("", !0)
              ]),
              _: 1
            }),
            k.value ? C("", !0) : (l(), O(a(me), {
              key: 0,
              header: "Kind",
              "header-class": "mail-col-kind",
              "body-class": "mail-col-kind"
            }, {
              body: M(({ data: J }) => [
                t("span", ws, [
                  s(a(z), {
                    icon: a(be)[J.kind],
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  G(p(a(ge)[J.kind]), 1)
                ])
              ]),
              _: 1
            })),
            k.value === "message" ? (l(), O(a(me), {
              key: 1,
              header: "Base template"
            }, {
              body: M(({ data: J }) => [
                ae(J) === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i(K, { key: 1 }, [
                  G(p(ae(J)), 1)
                ], 64))
              ]),
              _: 1
            })) : C("", !0),
            s(a(me), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: M(({ data: J }) => [
                s(Ta, { resource: J }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            k.value !== "part" ? (l(), O(a(me), {
              key: 2,
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: M(({ data: J }) => [
                G(p(U(J)), 1)
              ]),
              _: 1
            })) : C("", !0),
            s(a(me), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: M(({ data: J }) => [
                t("span", _s, p(J.state === "original" ? "—" : a(Ga)(J.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value", "data-key", "pt"])) : (l(), i("p", ks, "Nothing matches. Try another name or a word from the template.")),
        S.value ? (l(), i("div", xs, [
          Y.value ? (l(), i("span", Cs, p(Y.value), 1)) : C("", !0),
          s(a(D), {
            label: Y.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: c.value,
            disabled: $.value,
            onClick: f
          }, null, 8, ["label", "loading", "disabled"])
        ])) : C("", !0)
      ], 64)) : C("", !0),
      s(us, {
        visible: N.value,
        onClose: I[9] || (I[9] = (J) => N.value = !1)
      }, null, 8, ["visible"]),
      v.value ? (l(), O(Mt, {
        key: 7,
        visible: E.value,
        onClose: I[10] || (I[10] = (J) => E.value = !1)
      }, null, 8, ["visible"])) : C("", !0)
    ], 64));
  }
}), Vs = /* @__PURE__ */ ie({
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
function Ss(e) {
  return JSON.parse(JSON.stringify(e));
}
function xe(e) {
  const r = Ss(e);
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
function Ts(e, r) {
  return JSON.stringify(xe(e)) === JSON.stringify(xe(r));
}
function Rs(e, r, n, u, y) {
  const d = { type: "object", properties: {} };
  return e === "message" ? {
    kind: e,
    name: r,
    title: n,
    description: u,
    base: y,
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
function js(e) {
  if (typeof e == "string") return JSON.stringify(e);
  if (typeof e == "number" || typeof e == "boolean") return String(e);
}
function Us(e) {
  const r = [], n = e.samples;
  for (const [u, y] of Object.entries(e.schema.properties)) {
    const d = js(n[u] ?? y.default ?? (y.type === "string" ? "" : null));
    d !== void 0 && r.push(`${JSON.stringify(u)}, ${d}`);
  }
  return r.length ? `{{ include "/part/${e.name}" map(${r.join(", ")}) }}` : `{{ include "/part/${e.name}" }}`;
}
function dl(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ assets.${e} }}` : `{{ assets[${JSON.stringify(e)}] }}`;
}
function Ls(e, r, n) {
  return `<img src="${dl(e)}" alt="${r.replace(/"/g, "&quot;")}" style="display:block;border:0;max-width:100%;height:auto;">`;
}
const As = /* @__PURE__ */ new Set(["site", "sender", "message", "assets", "vars"]);
function Is(e) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) && !As.has(e) ? `{{ ${e} }}` : /^[A-Za-z_][A-Za-z0-9_]*$/.test(e) ? `{{ vars.${e} }}` : `{{ vars[${JSON.stringify(e)}] }}`;
}
const Es = "{{ block body() }}{{ end }}", Ns = { class: "mail-picker-search" }, Ms = ["for"], Ps = {
  key: 0,
  class: "mail-kind"
}, zs = { key: 1 }, Os = {
  key: 0,
  class: "mail-picker-more"
}, Ge = /* @__PURE__ */ ie({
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
    const r = e, n = Ka(e, "modelValue"), { library: u } = ye(), y = b(""), d = ke([]), V = b(!1), v = b(!1), k = b(""), x = fe(), o = _e();
    async function w() {
      const $ = o();
      v.value = !0;
      try {
        const g = r.names?.slice(0, Pe), c = g && !g.length ? { items: [] } : await u.search(r.kind, y.value || void 0, g);
        if (!$()) return;
        d.value = c.items, V.value = !!c.next_cursor || (r.names?.length ?? 0) > Pe, k.value = "";
      } catch (g) {
        $() && (k.value = te(g, "The choices could not be loaded."));
      } finally {
        $() && (v.value = !1);
      }
    }
    let T;
    Q(y, () => {
      clearTimeout(T), T = setTimeout(() => {
        w();
      }, 250);
    }), Q(() => [r.kind, r.names?.join(",")], () => {
      w();
    }), sa(() => clearTimeout(T));
    function _() {
      !d.value.length && !v.value && w();
    }
    const S = H(() => {
      const $ = d.value.filter((c) => c.name !== r.exclude).map((c) => ({ value: c.name, label: c.title })), g = n.value;
      return g && !$.some((c) => c.value === g) && !r.extra?.some((c) => c.value === g) && $.unshift({ value: g, label: u.title(r.kind, g) ?? g }), [...r.extra ?? [], ...$];
    }), j = H(() => {
      const $ = n.value;
      return $ ? r.extra?.find((g) => g.value === $)?.label ?? u.title(r.kind, $) : "";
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
      "empty-message": k.value || (y.value ? "Nothing matches." : "Nothing to choose yet."),
      onShow: _
    }, {
      header: M(() => [
        t("div", Ns, [
          t("label", {
            class: "mail-sr-only",
            for: a(x)
          }, "Search " + p(e.label.toLowerCase()), 9, Ms),
          s(a(de), {
            id: a(x),
            modelValue: y.value,
            "onUpdate:modelValue": g[0] || (g[0] = (c) => y.value = c),
            type: "search",
            size: "small",
            fluid: "",
            placeholder: "Search…",
            onKeydown: g[1] || (g[1] = Se(() => {
            }, ["stop"]))
          }, null, 8, ["id", "modelValue"])
        ])
      ]),
      value: M(({ value: c, placeholder: R }) => [
        c ? (l(), i("span", Ps, [
          s(a(z), {
            icon: a(be)[e.kind],
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          G(p(j.value ?? ""), 1)
        ])) : (l(), i("span", zs, p(R), 1))
      ]),
      footer: M(() => [
        V.value ? (l(), i("p", Os, "Showing the first matches. Search to find others.")) : C("", !0)
      ]),
      _: 1
    }, 8, ["modelValue", "options", "input-id", "placeholder", "aria-label", "disabled", "show-clear", "fluid", "loading", "empty-message"]));
  }
}), Ds = {
  class: "mail-preview",
  "aria-label": "Preview"
}, qs = { class: "mail-preview-bar" }, Bs = {
  key: 0,
  class: "mail-preview-with"
}, Hs = ["for"], Fs = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Js = {
  key: 1,
  class: "mail-field-hint"
}, Ws = {
  key: 1,
  class: "mail-preview-busy",
  role: "status"
}, Ks = {
  key: 2,
  class: "mail-preview-envelope"
}, Ys = ["aria-busy"], Gs = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Zs = {
  key: 1,
  class: "mail-muted mail-preview-empty"
}, Qs = ["srcdoc", "title"], Xs = {
  key: 1,
  class: "mail-preview-text"
}, ei = {
  key: 3,
  class: "mail-preview-foot mail-preview-problem",
  role: "status"
}, ai = {
  key: 4,
  class: "mail-preview-foot mail-preview-problem",
  role: "alert"
}, li = {
  key: 5,
  class: "mail-preview-foot"
}, ti = /* @__PURE__ */ ie({
  __name: "PreviewPane",
  props: {
    draft: {},
    messages: {}
  },
  emits: ["problem"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: y, delivery: d } = ye(), V = { message: fe() }, v = b("email"), k = b("desktop"), x = [{ label: "Email", value: "email" }, { label: "Plain text", value: "text" }], o = [{ label: "Desktop", value: "desktop", icon: "tabler:device-desktop" }, { label: "Phone", value: "phone", icon: "tabler:device-mobile" }], w = b(""), T = b(""), _ = b("");
    async function S() {
      if (n.draft.kind === "message") return;
      const m = n.messages?.slice(0, Pe);
      try {
        const U = m && !m.length ? void 0 : await y.search("message", void 0, m);
        T.value = U?.items[0]?.name ?? "", (!w.value || n.messages && !n.messages.includes(w.value)) && (w.value = T.value), _.value = "";
      } catch (U) {
        _.value = te(U, "The messages could not be loaded.");
      }
    }
    Q(() => n.messages?.join(","), () => {
      S();
    }, { immediate: !0 });
    const j = H(() => n.draft.kind !== "message" && w.value && w.value === T.value ? "The first message in the library. Choose another to see it around different content." : ""), $ = H(() => n.draft.kind === "message" ? n.draft.name : w.value), g = ke(), c = b(!1), R = b(), P = b(""), Y = _e();
    let X, ee = !1, B = !1;
    async function L() {
      const m = $.value;
      if (!m) return;
      if (ee) {
        B = !0;
        return;
      }
      ee = !0;
      const U = Y();
      c.value = !0;
      try {
        const ae = await se.preview(m, [n.draft]);
        if (!U()) return;
        g.value = ae, R.value = void 0, P.value = "";
      } catch (ae) {
        if (!U()) return;
        const ne = Je(ae);
        R.value = ne ? { ...ne, previewOf: m } : void 0, P.value = R.value ? "" : te(ae, "The preview could not be rendered.");
      } finally {
        ee = !1, U() && (c.value = !1), B && (B = !1, L());
      }
    }
    function f() {
      clearTimeout(X), X = setTimeout(() => {
        L();
      }, 450);
    }
    Q(() => JSON.stringify(n.draft), f), Q($, () => {
      g.value = void 0, L();
    }, { immediate: !0 }), Q(R, (m) => u("problem", m)), sa(() => clearTimeout(X));
    const A = H(() => g.value?.html ? Sa(g.value.html, g.value.inline_assets) : ""), h = H(() => {
      const m = d.value?.from;
      return m ? m.name ? `${m.name} <${m.address}>` : m.address : "";
    });
    return (m, U) => (l(), i("section", Ds, [
      t("div", qs, [
        s(a(Ce), {
          modelValue: v.value,
          "onUpdate:modelValue": U[0] || (U[0] = (ae) => v.value = ae),
          options: x,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview format"
        }, null, 8, ["modelValue"]),
        v.value === "email" ? (l(), O(a(Ce), {
          key: 0,
          modelValue: k.value,
          "onUpdate:modelValue": U[1] || (U[1] = (ae) => k.value = ae),
          options: o,
          "option-label": "label",
          "option-value": "value",
          "allow-empty": !1,
          "aria-label": "Preview width"
        }, {
          option: M(({ option: ae }) => [
            s(a(z), {
              class: "mail-preview-format-icon",
              icon: ae.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            G(p(ae.label), 1)
          ]),
          _: 1
        }, 8, ["modelValue"])) : C("", !0)
      ]),
      e.draft.kind !== "message" ? (l(), i("div", Bs, [
        t("label", {
          for: V.message
        }, "Preview with", 8, Hs),
        s(Ge, {
          class: "mail-preview-picker",
          modelValue: w.value,
          "onUpdate:modelValue": U[2] || (U[2] = (ae) => w.value = ae),
          kind: "message",
          label: "Preview with",
          "input-id": V.message,
          names: e.messages,
          placeholder: "Choose a message…"
        }, null, 8, ["modelValue", "input-id", "names"]),
        _.value ? (l(), i("small", Fs, p(_.value), 1)) : j.value ? (l(), i("small", Js, p(j.value), 1)) : C("", !0)
      ])) : C("", !0),
      c.value && g.value ? (l(), i("p", Ws, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        U[3] || (U[3] = G("Updating the preview…", -1))
      ])) : C("", !0),
      g.value ? (l(), i("dl", Ks, [
        h.value ? (l(), i(K, { key: 0 }, [
          U[4] || (U[4] = t("dt", null, "From", -1)),
          t("dd", null, p(h.value), 1)
        ], 64)) : C("", !0),
        U[5] || (U[5] = t("dt", null, "Subject", -1)),
        t("dd", null, p(g.value.subject), 1)
      ])) : C("", !0),
      t("div", {
        class: ue(["mail-preview-body", ["mail-preview-" + k.value, { "mail-preview-stale": R.value || P.value }]]),
        "aria-busy": c.value
      }, [
        !g.value && c.value ? (l(), i("p", Gs, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          U[6] || (U[6] = G("Rendering preview…", -1))
        ])) : $.value ? g.value ? (l(), i(K, { key: 2 }, [
          v.value === "email" ? (l(), i("iframe", {
            key: 0,
            class: "mail-preview-frame",
            sandbox: "",
            srcdoc: A.value,
            title: "Email preview: " + (g.value.subject ?? "")
          }, null, 8, Qs)) : (l(), i("pre", Xs, p(g.value.text), 1))
        ], 64)) : C("", !0) : (l(), i("p", Zs, "Choose a message to see this " + p(e.draft.kind === "base" ? "base template" : "part") + " around real content.", 1))
      ], 10, Ys),
      (l(!0), i(K, null, ce(g.value?.warnings ?? [], (ae) => (l(), i("p", {
        key: ae.code,
        class: "mail-preview-foot mail-preview-warning",
        role: "status"
      }, [
        s(a(z), {
          icon: "tabler:scissors",
          "aria-hidden": "true"
        }),
        t("span", null, p(a(Ya)(ae)), 1)
      ]))), 128)),
      R.value ? (l(), i("p", ei, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, p(g.value ? "The preview shows the last version that rendered." : "Nothing to show until it renders.") + " The problem is shown beside the source.", 1)
      ])) : P.value ? (l(), i("p", ai, [
        s(a(z), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        t("span", null, p(P.value), 1)
      ])) : (l(), i("p", li, [
        s(a(z), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        G(" " + p(e.draft.kind === "message" ? "Filled with the sample values from Variables." : "Your unsaved version around a real message, filled with its sample values."), 1)
      ]))
    ]));
  }
}), si = { class: "kx-modal-head-icon" }, ii = { class: "kx-modal-head-text" }, ni = { class: "kx-modal-head-sub" }, oi = { class: "mail-change-list" }, ri = { class: "mail-muted" }, ui = { class: "mail-field" }, di = ["for"], ci = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "alert"
}, vi = { class: "mail-failure-body" }, mi = { class: "mail-dependents" }, fi = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, bi = /* @__PURE__ */ ie({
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
    const n = e, u = r, { library: y, go: d } = ye(), V = b(""), v = fe();
    Q(() => n.visible, (w) => {
      w && (V.value = n.suggestedNote ?? "");
    }), we(() => n.visible);
    const k = H(() => {
      const w = n.saved, T = n.draft, _ = [];
      return (w.title !== T.title || w.description !== T.description) && _.push("Name and description"), w.base !== T.base && _.push(`Base template: ${y.title("base", T.base ?? "") ?? T.base}`), w.subject !== T.subject && _.push("Subject"), w.html !== T.html && _.push("HTML"), w.text !== T.text && _.push("Plain text"), (JSON.stringify(w.schema.properties) !== JSON.stringify(T.schema.properties) || JSON.stringify(w.schema.required ?? []) !== JSON.stringify(T.schema.required ?? [])) && _.push(T.kind === "message" ? "Variables" : "Inputs"), JSON.stringify(w.samples) !== JSON.stringify(T.samples) && _.push("Sample values"), _;
    }), x = H(() => n.draft.kind === "message" ? "Email sent after you save uses this version." : `Every message that uses this ${ge[n.draft.kind].toLowerCase()} changes when you save.`), o = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (w, T) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !e.busy,
      "close-on-escape": !e.busy,
      class: "mail-dialog",
      pt: o,
      "aria-label": "Review changes",
      "onUpdate:visible": T[3] || (T[3] = (_) => {
        _ || u("close");
      })
    }, {
      header: M(() => [
        t("span", si, [
          s(a(z), {
            icon: "tabler:checklist",
            "aria-hidden": "true"
          })
        ]),
        t("span", ii, [
          T[4] || (T[4] = t("span", { class: "kx-modal-head-title" }, "Review changes", -1)),
          t("span", ni, p(e.draft.title), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Keep editing",
          severity: "secondary",
          outlined: "",
          disabled: e.busy,
          onClick: T[2] || (T[2] = (_) => u("close"))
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
          onSubmit: T[1] || (T[1] = Se((_) => u("save", V.value.trim()), ["prevent"]))
        }, [
          t("div", null, [
            T[5] || (T[5] = t("p", { class: "mail-field-label" }, "Changed", -1)),
            t("ul", oi, [
              (l(!0), i(K, null, ce(k.value, (_) => (l(), i("li", { key: _ }, p(_), 1))), 128))
            ])
          ]),
          t("p", ri, p(x.value) + " The previous version stays in History.", 1),
          t("div", ui, [
            t("label", {
              class: "mail-field-label",
              for: a(v)
            }, "Note for History", 8, di),
            s(a(de), {
              id: a(v),
              modelValue: V.value,
              "onUpdate:modelValue": T[0] || (T[0] = (_) => V.value = _),
              placeholder: "What changed and why…",
              disabled: e.busy
            }, null, 8, ["id", "modelValue", "disabled"])
          ]),
          e.dependents ? (l(), i("div", ci, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("div", vi, [
              t("strong", null, p(e.dependents.names.length === 1 ? "1 message would break" : e.dependents.names.length + " messages would break") + ".", 1),
              t("span", null, p(e.dependents.reason), 1),
              t("span", mi, [
                (l(!0), i(K, null, ce(e.dependents.names, (_) => (l(), O(a(D), {
                  key: _,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: a(y).title("message", _) ?? _,
                  onClick: (S) => {
                    u("close"), a(d)({ name: "resource", kind: "message", resource: _, section: "content" });
                  }
                }, null, 8, ["label", "onClick"]))), 128))
              ])
            ])
          ])) : e.error ? (l(), i("p", fi, p(e.error), 1)) : C("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape"]));
  }
}), yi = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, pi = { class: "kx-modal-head-icon" }, hi = { class: "kx-modal-head-text" }, gi = { class: "kx-modal-head-title" }, ki = { class: "mail-field" }, $i = ["for"], wi = { class: "kx-modal-head-icon" }, _i = { class: "kx-modal-head-text" }, xi = { class: "kx-modal-head-title" }, Ci = /* @__PURE__ */ ie({
  __name: "InsertMenu",
  props: {
    draft: {},
    face: {}
  },
  emits: ["insert"],
  setup(e, { expose: r, emit: n }) {
    const u = e, y = n, { library: d } = ye(), V = b(), v = b(""), k = b({});
    async function x(L) {
      try {
        const f = await d.search(L);
        k.value = { ...k.value, [L]: f };
      } catch (f) {
        v.value = te(f, L === "part" ? "The parts could not be loaded." : "The images could not be loaded.");
      }
    }
    function o(L) {
      v.value = "", k.value = {}, x("part"), u.face === "html" && x("asset"), V.value?.toggle(L);
    }
    const w = b(), T = b();
    we(() => !!w.value);
    function _(L) {
      T.value = void 0, w.value = L;
    }
    function S() {
      const L = w.value, f = T.value;
      w.value = void 0, !(!L || !f) && (L === "part" ? g(f) : Y(f, d.title("asset", f) ?? f));
    }
    r({ toggle: o });
    const j = [
      { name: "site.title", label: "Workspace name" },
      { name: "site.url", label: "Workspace address" },
      { name: "sender.name", label: "Sender’s name" },
      { name: "message.subject", label: "Subject" }
    ], $ = (L) => ({ label: L, disabled: !0, icon: "tabler:loader-2" });
    async function g(L) {
      v.value = "";
      try {
        y("insert", Us(await se.get({ kind: "part", name: L })));
      } catch (f) {
        v.value = te(f, "The part could not be read.");
      }
    }
    const c = b(), R = b(""), P = fe();
    we(() => !!c.value);
    async function Y(L, f) {
      v.value = "";
      try {
        await se.get({ kind: "asset", name: L }), c.value = { name: L, title: f }, R.value = f;
      } catch (A) {
        v.value = te(A, "The image could not be read.");
      }
    }
    function X() {
      c.value && (y("insert", Ls(c.value.name, R.value)), c.value = void 0);
    }
    const ee = H(() => {
      const L = Object.entries(u.draft.schema.properties).map(([m]) => ({
        label: m,
        icon: "tabler:variable",
        command: () => y("insert", u.draft.kind === "part" ? `{{ .${m} }}` : Is(m))
      })), f = [{
        label: u.draft.kind === "part" ? "Inputs and values" : "Variables and values",
        items: [...L, ...j.map((m) => ({
          label: m.label,
          icon: "tabler:world",
          command: () => y("insert", `{{ ${m.name} }}`)
        }))]
      }], A = k.value.part, h = (A?.items ?? []).filter((m) => !(u.draft.kind === "part" && m.name === u.draft.name));
      if (f.push({ label: "Parts", items: A ? h.length ? [
        ...h.map((m) => ({ label: m.title, icon: be.part, command: () => {
          g(m.name);
        } })),
        ...A.next_cursor ? [{ label: "Find another part…", icon: "tabler:search", command: () => _("part") }] : []
      ] : [{ label: "There are no parts to include yet.", disabled: !0 }] : [$("Loading parts…")] }), u.face === "html") {
        const m = k.value.asset, U = m?.items ?? [];
        f.push({ label: "Images", items: m ? U.length ? [
          ...U.map((ae) => ({ label: ae.title, icon: be.asset, command: () => {
            Y(ae.name, ae.title);
          } })),
          ...m.next_cursor ? [{ label: "Find another image…", icon: "tabler:search", command: () => _("asset") }] : []
        ] : [{ label: "There are no images yet. Upload one in Images.", disabled: !0 }] : [$("Loading images…")] });
      }
      return u.draft.kind === "base" && f.push({ label: "Layout", items: [{
        label: "Message body",
        icon: "tabler:layout-rows",
        command: () => y("insert", Es)
      }] }), f;
    }), B = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (L, f) => (l(), i(K, null, [
      s(a(Hl), {
        ref_key: "menu",
        ref: V,
        model: ee.value,
        popup: "",
        "aria-label": "Insert into " + (e.face === "html" ? "HTML" : "plain text"),
        pt: { root: { style: "max-height: min(420px, 70vh); overflow-y: auto; min-width: 260px" } }
      }, {
        itemicon: M(({ item: A, class: h }) => [
          A.icon ? (l(), O(a(z), {
            key: 0,
            icon: A.icon,
            class: ue(h),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"])) : C("", !0)
        ]),
        _: 1
      }, 8, ["model", "aria-label"]),
      v.value ? (l(), i("p", yi, p(v.value), 1)) : C("", !0),
      s(a(Ve), {
        visible: !!c.value,
        modal: "",
        draggable: !1,
        class: "mail-dialog",
        pt: B,
        "aria-label": "Insert image",
        "onUpdate:visible": f[2] || (f[2] = (A) => {
          A || (c.value = void 0);
        })
      }, {
        header: M(() => [
          t("span", pi, [
            s(a(z), {
              icon: "tabler:photo-plus",
              "aria-hidden": "true"
            })
          ]),
          t("span", hi, [
            t("span", gi, "Insert " + p(c.value?.title), 1),
            f[6] || (f[6] = t("span", { class: "kx-modal-head-sub" }, "Added at the cursor in HTML.", -1))
          ])
        ]),
        footer: M(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: f[1] || (f[1] = (A) => c.value = void 0)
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
            onSubmit: Se(X, ["prevent"])
          }, [
            t("div", ki, [
              t("label", {
                class: "mail-field-label",
                for: a(P)
              }, "Alternative text", 8, $i),
              s(a(de), {
                id: a(P),
                modelValue: R.value,
                "onUpdate:modelValue": f[0] || (f[0] = (A) => R.value = A),
                autofocus: ""
              }, null, 8, ["id", "modelValue"]),
              f[7] || (f[7] = t("small", { class: "mail-field-hint" }, "Shown when the image does not load, and read aloud by screen readers.", -1))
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
        pt: B,
        "aria-label": w.value === "part" ? "Find a part" : "Find an image",
        "onUpdate:visible": f[5] || (f[5] = (A) => {
          A || (w.value = void 0);
        })
      }, {
        header: M(() => [
          t("span", wi, [
            s(a(z), {
              icon: w.value === "part" ? a(be).part : a(be).asset,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          t("span", _i, [
            t("span", xi, p(w.value === "part" ? "Insert a part" : "Insert an image"), 1),
            f[8] || (f[8] = t("span", { class: "kx-modal-head-sub" }, "Search the library, then insert at the cursor.", -1))
          ])
        ]),
        footer: M(() => [
          s(a(D), {
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: f[4] || (f[4] = (A) => w.value = void 0)
          }),
          s(a(D), {
            label: "Insert",
            disabled: !T.value,
            onClick: S
          }, null, 8, ["disabled"])
        ]),
        default: M(() => [
          w.value ? (l(), O(Ge, {
            key: 0,
            modelValue: T.value,
            "onUpdate:modelValue": f[3] || (f[3] = (A) => T.value = A),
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
}), Vi = ["disabled", "inert"], Si = { class: "mail-form" }, Ti = { class: "mail-field" }, Ri = ["for"], ji = { class: "mail-field" }, Ui = ["for"], Li = { class: "mail-field-hint" }, Ai = { class: "mail-mono" }, Ii = { class: "mail-field" }, Ei = ["for"], Ni = { class: "mail-base-row" }, Mi = ["id"], Pi = { class: "mail-code-frame mail-code-subject" }, zi = { class: "mail-face-bar" }, Oi = { class: "mail-code-frame mail-code-body" }, Di = /* @__PURE__ */ ie({
  __name: "SourceEditor",
  props: {
    draft: {},
    problem: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const r = ma(() => import("./CodeEditor-CCN_mhSU.js")), n = e, { go: u } = ye(), y = { base: fe(), title: fe(), description: fe(), face: fe() }, d = b("html"), V = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], v = b(), k = b();
    function x(T) {
      v.value?.insert(T);
    }
    const o = H(() => {
      const T = n.problem;
      if (T)
        return T.face === "html" || T.face === "text" || T.face === "subject" ? T.face : d.value;
    }), w = H(() => (n.draft.kind === "message" ? "Body" : "Source") + (d.value === "html" ? ", HTML" : ", plain text"));
    return (T, _) => (l(), i("fieldset", {
      class: "mail-source-column",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      s(Za, { label: "Name and description" }, {
        default: M(() => [
          t("div", Si, [
            t("div", Ti, [
              t("label", {
                class: "mail-field-label",
                for: y.title
              }, "Name", 8, Ri),
              s(a(de), {
                id: y.title,
                modelValue: e.draft.title,
                "onUpdate:modelValue": _[0] || (_[0] = (S) => e.draft.title = S)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", ji, [
              t("label", {
                class: "mail-field-label",
                for: y.description
              }, "Description", 8, Ui),
              s(a(de), {
                id: y.description,
                modelValue: e.draft.description,
                "onUpdate:modelValue": _[1] || (_[1] = (S) => e.draft.description = S)
              }, null, 8, ["id", "modelValue"])
            ]),
            t("p", Li, [
              _[9] || (_[9] = G("Reference ", -1)),
              t("span", Ai, p(e.draft.name), 1),
              G(", used to " + p(e.draft.kind === "message" ? "send" : "include") + " it. It cannot change.", 1)
            ])
          ])
        ]),
        _: 1
      }),
      e.draft.kind === "message" ? (l(), i(K, { key: 0 }, [
        t("div", Ii, [
          t("label", {
            class: "mail-field-label",
            for: y.base
          }, "Base template", 8, Ei),
          t("div", Ni, [
            s(Ge, {
              modelValue: e.draft.base,
              "onUpdate:modelValue": _[2] || (_[2] = (S) => e.draft.base = S),
              kind: "base",
              label: "Base template",
              "input-id": y.base,
              class: "mail-base-select"
            }, null, 8, ["modelValue", "input-id"]),
            e.draft.base ? (l(), O(a(D), {
              key: 0,
              text: "",
              label: "Open",
              severity: "secondary",
              onClick: _[3] || (_[3] = (S) => a(u)({ name: "resource", kind: "base", resource: e.draft.base, section: "content" }))
            })) : C("", !0)
          ])
        ]),
        t("div", {
          class: ue(["mail-field", { "mail-field-invalid": o.value === "subject" }])
        }, [
          t("span", {
            id: y.face + "-subject",
            class: "mail-field-label"
          }, "Subject", 8, Mi),
          t("div", Pi, [
            s(a(r), {
              modelValue: e.draft.subject,
              "onUpdate:modelValue": _[4] || (_[4] = (S) => e.draft.subject = S),
              label: "Subject"
            }, null, 8, ["modelValue"])
          ]),
          e.problem && o.value === "subject" ? (l(), O(ga, {
            key: 0,
            problem: e.problem,
            draft: e.draft
          }, null, 8, ["problem", "draft"])) : C("", !0)
        ], 2)
      ], 64)) : C("", !0),
      t("div", {
        class: ue(["mail-field", { "mail-field-invalid": e.problem && o.value !== "subject" }])
      }, [
        t("div", zi, [
          s(a(Ce), {
            modelValue: d.value,
            "onUpdate:modelValue": _[5] || (_[5] = (S) => d.value = S),
            options: V,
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
            icon: M(() => [
              s(a(z), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        t("div", Oi, [
          d.value === "html" ? (l(), O(a(r), {
            ref_key: "editor",
            ref: v,
            key: "html",
            modelValue: e.draft.html,
            "onUpdate:modelValue": _[7] || (_[7] = (S) => e.draft.html = S),
            label: w.value
          }, null, 8, ["modelValue", "label"])) : (l(), O(a(r), {
            ref_key: "editor",
            ref: v,
            key: "text",
            modelValue: e.draft.text,
            "onUpdate:modelValue": _[8] || (_[8] = (S) => e.draft.text = S),
            label: w.value
          }, null, 8, ["modelValue", "label"]))
        ]),
        e.problem && o.value !== "subject" ? (l(), O(ga, {
          key: 0,
          problem: e.problem,
          draft: e.draft
        }, null, 8, ["problem", "draft"])) : C("", !0)
      ], 2),
      s(Ci, {
        ref_key: "inserter",
        ref: k,
        draft: e.draft,
        face: d.value,
        onInsert: x
      }, null, 8, ["draft", "face"])
    ], 8, Vi));
  }
}), qi = { class: "mail-value-field" }, Bi = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, Ja = /* @__PURE__ */ ie({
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
    const n = e, u = Ka(e, "modelValue"), y = r, d = (g) => g === null || ["string", "number", "boolean"].includes(typeof g), V = (g) => g === void 0 || Array.isArray(g) && g.every(d), v = (g) => g === void 0 || !!g && typeof g == "object" && !Array.isArray(g) && Object.values(g).every((c) => typeof c == "string"), k = b(!1);
    Q(() => n.type, () => {
      k.value = !1;
    });
    const x = H(() => k.value ? "written" : n.type === "array" ? V(u.value) ? "list" : "written" : n.type === "object" ? v(u.value) ? "record" : "written" : n.type), o = H({
      get: () => Array.isArray(u.value) ? u.value.map((g) => g === null ? "" : String(g)).join(`
`) : "",
      set: (g) => {
        const c = g.split(`
`).map((P) => P.trim()).filter(Boolean), R = n.itemType === "number" || n.itemType === "integer";
        u.value = c.length ? c.map((P) => R && P !== "" && !Number.isNaN(Number(P)) ? Number(P) : P) : void 0;
      }
    }), w = b([]);
    Q(u, (g) => {
      if (x.value !== "record") return;
      const c = g ?? {};
      JSON.stringify(Object.fromEntries(w.value.filter((R) => R.key).map((R) => [R.key, R.value]))) !== JSON.stringify(c) && (w.value = Object.entries(c).map(([R, P]) => ({ key: R, value: P })));
    }, { immediate: !0 });
    function T() {
      const g = w.value.filter((c) => c.key.trim());
      u.value = g.length ? Object.fromEntries(g.map((c) => [c.key.trim(), c.value])) : void 0;
    }
    const _ = b(""), S = b("");
    Q([u, x], () => {
      x.value === "written" && !S.value && (_.value = u.value === void 0 ? "" : JSON.stringify(u.value, null, 2));
    }, { immediate: !0 });
    function j(g) {
      if (_.value = g, !g.trim()) {
        S.value = "", u.value = void 0;
        return;
      }
      try {
        const c = JSON.parse(g), R = n.type === "array" ? Array.isArray(c) : !!c && typeof c == "object" && !Array.isArray(c);
        S.value = R ? "" : n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.', R && (u.value = c);
      } catch {
        S.value = n.type === "array" ? 'Write a list, for example ["a", "b"].' : 'Write a record, for example {"key": "value"}.';
      }
    }
    Q(S, (g) => y("invalid", g), { immediate: !0 });
    const $ = [{ label: "Yes", value: !0 }, { label: "No", value: !1 }];
    return (g, c) => (l(), i("div", qi, [
      x.value === "string" ? (l(), O(a(de), {
        key: 0,
        "model-value": typeof u.value == "string" ? u.value : "",
        "aria-label": e.label,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": c[0] || (c[0] = (R) => u.value = R || void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : x.value === "number" || x.value === "integer" ? (l(), O(a(Jl), {
        key: 1,
        "model-value": typeof u.value == "number" ? u.value : null,
        "aria-label": e.label,
        "max-fraction-digits": x.value === "integer" ? 0 : 6,
        "use-grouping": !1,
        disabled: e.disabled,
        fluid: "",
        "onUpdate:modelValue": c[1] || (c[1] = (R) => u.value = R ?? void 0)
      }, null, 8, ["model-value", "aria-label", "max-fraction-digits", "disabled"])) : x.value === "boolean" ? (l(), O(a(Ce), {
        key: 2,
        "model-value": typeof u.value == "boolean" ? u.value : null,
        options: $,
        "option-label": "label",
        "option-value": "value",
        "aria-label": e.label,
        disabled: e.disabled,
        "onUpdate:modelValue": c[2] || (c[2] = (R) => u.value = typeof R == "boolean" ? R : void 0)
      }, null, 8, ["model-value", "aria-label", "disabled"])) : x.value === "list" ? (l(), O(a(ba), {
        key: 3,
        modelValue: o.value,
        "onUpdate:modelValue": c[3] || (c[3] = (R) => o.value = R),
        "aria-label": e.label,
        rows: "3",
        "auto-resize": "",
        disabled: e.disabled,
        fluid: "",
        placeholder: "One item per line"
      }, null, 8, ["modelValue", "aria-label", "disabled"])) : x.value === "record" ? (l(), i(K, { key: 4 }, [
        (l(!0), i(K, null, ce(w.value, (R, P) => (l(), i("div", {
          key: P,
          class: "mail-value-entry"
        }, [
          s(a(de), {
            modelValue: R.key,
            "onUpdate:modelValue": [(Y) => R.key = Y, T],
            "aria-label": e.label + ", name " + (P + 1),
            placeholder: "Name",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(de), {
            modelValue: R.value,
            "onUpdate:modelValue": [(Y) => R.value = Y, T],
            "aria-label": e.label + ", value " + (P + 1),
            placeholder: "Value",
            disabled: e.disabled
          }, null, 8, ["modelValue", "onUpdate:modelValue", "aria-label", "disabled"]),
          s(a(D), {
            text: "",
            severity: "secondary",
            size: "small",
            "aria-label": "Remove " + (R.key || "entry"),
            disabled: e.disabled,
            onClick: (Y) => {
              w.value.splice(P, 1), T();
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
          onClick: c[4] || (c[4] = (R) => w.value.push({ key: "", value: "" }))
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
        s(a(ba), {
          "model-value": _.value,
          "aria-label": e.label,
          rows: "3",
          "auto-resize": "",
          class: "mail-mono-input",
          invalid: !!S.value,
          disabled: e.disabled,
          fluid: "",
          "onUpdate:modelValue": j
        }, null, 8, ["model-value", "aria-label", "invalid", "disabled"]),
        S.value ? (l(), i("small", Bi, p(S.value), 1)) : C("", !0)
      ], 64)),
      (e.type === "array" || e.type === "object") && x.value !== "written" ? (l(), O(a(D), {
        key: 6,
        link: "",
        size: "small",
        class: "mail-inline-link",
        label: "Write it as data",
        disabled: e.disabled,
        onClick: c[5] || (c[5] = (R) => k.value = !0)
      }, null, 8, ["disabled"])) : C("", !0)
    ]));
  }
}), Hi = ["disabled", "inert"], Fi = { class: "mail-sr-only" }, Ji = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Wi = {
  key: 1,
  class: "mail-muted"
}, Ki = ["aria-label"], Yi = { class: "mail-variable-grid" }, Gi = { class: "mail-field" }, Zi = { class: "mail-field" }, Qi = { class: "mail-field" }, Xi = ["id"], en = { class: "mail-variable-check" }, an = { class: "mail-field" }, ln = { class: "mail-variable-values" }, tn = {
  key: 0,
  class: "mail-field"
}, sn = { class: "mail-field" }, nn = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, on = /* @__PURE__ */ ie({
  __name: "VariablesEditor",
  props: {
    draft: {},
    label: {},
    problem: {},
    disabled: { type: Boolean }
  },
  emits: ["invalid"],
  setup(e, { emit: r }) {
    const n = e, u = r, y = [
      { value: "string", label: "Text" },
      { value: "number", label: "Number" },
      { value: "integer", label: "Whole number" },
      { value: "boolean", label: "Yes or no" },
      { value: "array", label: "List" },
      { value: "object", label: "Record" }
    ];
    let d = 0;
    function V(S) {
      const j = new Set(S.schema.required ?? []);
      return Object.entries(S.schema.properties).map(([$, g]) => {
        const c = g.items;
        return {
          id: d++,
          name: $,
          schema: g,
          title: typeof g.title == "string" ? g.title : "",
          type: y.some((R) => R.value === g.type) ? g.type : "string",
          itemType: typeof c?.type == "string" ? c.type : void 0,
          required: j.has($),
          description: typeof g.description == "string" ? g.description : "",
          sample: S.samples[$],
          fallback: g.default,
          valueErrors: { sample: "", fallback: "" }
        };
      });
    }
    const v = b([]);
    v.value = V(n.draft), Q(() => n.draft, (S) => {
      v.value = V(S);
    });
    function k(S, j) {
      if (j === void 0) return !0;
      switch (S.type) {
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
    function x(S, j) {
      S.type = j, k(S, S.sample) || (S.sample = void 0), k(S, S.fallback) || (S.fallback = void 0);
    }
    const o = H(() => v.value.map((S) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(S.name) ? v.value.some((j) => j !== S && j.name === S.name) ? "Another one has this name." : S.valueErrors.sample || S.valueErrors.fallback || "" : "Use letters, digits and underscores, starting with a letter."));
    Q(o, (S) => u("invalid", S.some(Boolean)), { immediate: !0 }), Q(v, (S) => {
      if (o.value.some(Boolean)) return;
      const j = {}, $ = {};
      for (const c of S) {
        const R = { ...c.schema, type: c.type };
        for (const [P, Y] of [["title", c.title], ["description", c.description]])
          Y ? R[P] = Y : delete R[P];
        c.fallback !== void 0 ? R.default = c.fallback : delete R.default, j[c.name] = R, c.sample !== void 0 && ($[c.name] = c.sample);
      }
      const g = S.filter((c) => c.required).map((c) => c.name);
      n.draft.schema = { ...n.draft.schema, properties: j, required: g.length ? g : void 0 }, n.draft.samples = $;
    }, { deep: !0 });
    function w() {
      let S = v.value.length + 1;
      for (; v.value.some((j) => j.name === `value_${S}`); ) S++;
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
    const T = H(() => n.draft.kind === "part"), _ = H(() => n.problem && (n.problem.face === "variables" || n.problem.face === "samples") ? `${Ft[n.problem.face]}: ${n.problem.engine ?? n.problem.message}` : "");
    return (S, j) => (l(), i("fieldset", {
      class: "mail-variables",
      disabled: e.disabled,
      inert: e.disabled || void 0
    }, [
      t("legend", Fi, p(e.label), 1),
      _.value ? (l(), i("p", Ji, p(_.value), 1)) : C("", !0),
      v.value.length ? (l(), i("ul", {
        key: 2,
        class: "mail-variable-list",
        "aria-label": e.label
      }, [
        (l(!0), i(K, null, ce(v.value, ($, g) => (l(), i("li", {
          key: $.id,
          class: ue(["mail-variable-card", { "mail-variable-invalid": o.value[g] }])
        }, [
          t("div", Yi, [
            t("label", Gi, [
              j[0] || (j[0] = t("span", { class: "mail-field-label" }, "Name in templates", -1)),
              s(a(de), {
                modelValue: $.name,
                "onUpdate:modelValue": (c) => $.name = c,
                class: "mail-mono-input",
                invalid: !!o.value[g] && !$.valueErrors.sample && !$.valueErrors.fallback
              }, null, 8, ["modelValue", "onUpdate:modelValue", "invalid"])
            ]),
            t("label", Zi, [
              j[1] || (j[1] = t("span", { class: "mail-field-label" }, "Label", -1)),
              s(a(de), {
                modelValue: $.title,
                "onUpdate:modelValue": (c) => $.title = c,
                placeholder: $.name
              }, null, 8, ["modelValue", "onUpdate:modelValue", "placeholder"])
            ]),
            t("div", Qi, [
              t("span", {
                id: "type-" + $.id,
                class: "mail-field-label"
              }, "Type", 8, Xi),
              s(a(Fe), {
                "model-value": $.type,
                options: y,
                "option-label": "label",
                "option-value": "value",
                "append-to": "self",
                "aria-labelledby": "type-" + $.id,
                "onUpdate:modelValue": (c) => x($, c)
              }, null, 8, ["model-value", "aria-labelledby", "onUpdate:modelValue"])
            ]),
            t("label", en, [
              s(a(Fl), {
                modelValue: $.required,
                "onUpdate:modelValue": (c) => $.required = c,
                binary: ""
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              j[2] || (j[2] = t("span", null, "Required", -1))
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-variable-remove",
              "aria-label": "Remove " + $.name,
              title: "Remove " + $.name,
              onClick: (c) => v.value.splice(g, 1)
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
          t("label", an, [
            j[3] || (j[3] = t("span", { class: "mail-field-label" }, "Description", -1)),
            s(a(de), {
              modelValue: $.description,
              "onUpdate:modelValue": (c) => $.description = c,
              placeholder: "What senders put here"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])
          ]),
          t("div", ln, [
            T.value ? (l(), i("div", tn, [
              j[4] || (j[4] = t("span", { class: "mail-field-label" }, "Default", -1)),
              s(Ja, {
                modelValue: $.fallback,
                "onUpdate:modelValue": (c) => $.fallback = c,
                type: $.type,
                "item-type": $.itemType,
                label: "Default of " + $.name,
                onInvalid: (c) => $.valueErrors.fallback = c
              }, null, 8, ["modelValue", "onUpdate:modelValue", "type", "item-type", "label", "onInvalid"])
            ])) : C("", !0),
            t("div", sn, [
              j[5] || (j[5] = t("span", { class: "mail-field-label" }, "Sample value", -1)),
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
          o.value[g] ? (l(), i("small", nn, p($.name) + ": " + p(o.value[g]), 1)) : C("", !0)
        ], 2))), 128))
      ], 8, Ki)) : (l(), i("p", Wi, p(e.draft.title) + " takes no " + p(e.label.toLowerCase()) + " yet.", 1)),
      t("div", null, [
        s(a(D), {
          label: T.value ? "Add input" : "Add variable",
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
    ], 8, Hi));
  }
}), rn = { class: "kx-modal-head-icon" }, un = {
  key: 0,
  class: "kx-modal-head-text"
}, dn = { class: "kx-modal-head-title" }, cn = {
  key: 0,
  class: "kx-modal-head-sub"
}, vn = {
  key: 1,
  class: "kx-modal-head-sub"
}, mn = {
  key: 0,
  class: "mail-form"
}, fn = { class: "mail-face-bar" }, bn = {
  key: 0,
  class: "mail-version-subject"
}, yn = { class: "mail-mono-block" }, pn = {
  key: 1,
  class: "mail-code-frame mail-code-version"
}, hn = /* @__PURE__ */ ie({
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
    const n = ma(() => import("./CodeEditor-CCN_mhSU.js")), u = ma(() => import("./DiffView-CWHbdsJf.js")), y = e, d = r;
    we(() => !!y.revision);
    const V = b("version"), v = b("html");
    Q(() => y.revision, (j) => {
      j && (V.value = y.compare ? "compare" : "version", v.value = "html");
    });
    const k = [{ label: "This version", value: "version" }, { label: "Compare with current", value: "compare" }], x = [{ label: "HTML", value: "html" }, { label: "Plain text", value: "text" }], o = H(() => !y.included && y.revision?.version === y.current.revision), w = H(() => {
      const j = y.revision;
      return j ? y.included || j.state === "original" && j.action === "reset" ? `${y.current.title}: the version included with ${y.current.origin_label}` : `${y.current.title}, version ${j.version}` : "";
    }), T = H(() => y.revision ? v.value === "html" ? y.revision.content.html : y.revision.content.text : ""), _ = H(() => v.value === "html" ? y.current.html : y.current.text), S = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (j, $) => (l(), O(a(Ve), {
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
      header: M(() => [
        t("span", rn, [
          s(a(z), {
            icon: "tabler:history",
            "aria-hidden": "true"
          })
        ]),
        e.revision ? (l(), i("span", un, [
          t("span", dn, p(w.value), 1),
          e.included ? (l(), i("span", cn, "Compare it with your customized version, or reset to it.")) : (l(), i("span", vn, p(a(wa)[e.revision.action]) + " by " + p(a(Te)(e.revision.author_label, e.revision.author)) + " · " + p(a(Ye)(e.revision.created_at)), 1))
        ])) : C("", !0)
      ]),
      footer: M(() => [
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
          onClick: $[4] || ($[4] = (g) => d("restore", e.revision))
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
        e.revision ? (l(), i("div", mn, [
          t("div", fn, [
            o.value ? C("", !0) : (l(), O(a(Ce), {
              key: 0,
              modelValue: V.value,
              "onUpdate:modelValue": $[0] || ($[0] = (g) => V.value = g),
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
          e.revision.content.subject !== void 0 && V.value === "version" ? (l(), i("p", bn, [
            $[6] || ($[6] = t("span", { class: "mail-muted" }, "Subject", -1)),
            $[7] || ($[7] = G()),
            t("span", yn, p(e.revision.content.subject), 1)
          ])) : C("", !0),
          V.value === "version" ? (l(), i("div", pn, [
            (l(), O(a(n), {
              key: v.value,
              "model-value": T.value,
              label: w.value + (v.value === "html" ? ", HTML" : ", plain text"),
              "read-only": ""
            }, null, 8, ["model-value", "label"]))
          ])) : (l(), O(a(u), {
            key: "diff-" + v.value,
            before: T.value,
            after: _.value,
            "before-label": e.included || e.revision.state === "original" && e.revision.action === "reset" ? "Included version" : "Version " + e.revision.version,
            "after-label": "Current version"
          }, null, 8, ["before", "after", "before-label"]))
        ])) : C("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label", "close-on-escape"]));
  }
}), gn = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, kn = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, $n = {
  key: 2,
  class: "mail-muted",
  role: "status"
}, wn = {
  key: 3,
  class: "mail-history"
}, _n = { class: "mail-history-head" }, xn = { class: "mail-history-main" }, Cn = { class: "mail-history-title" }, Vn = { class: "mail-sub" }, Sn = {
  key: 0,
  class: "mail-history-note"
}, Tn = {
  key: 0,
  class: "mail-history-actions"
}, Rn = {
  key: 4,
  class: "mail-more"
}, jn = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Un = /* @__PURE__ */ ie({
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
      e.error ? (l(), i("div", gn, [
        t("span", null, p(e.error), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: n[0] || (n[0] = (u) => r.$emit("retry"))
        })
      ])) : e.loading && !e.revisions.length ? (l(), i("p", kn, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        n[2] || (n[2] = G("Loading history…", -1))
      ])) : e.revisions.length ? (l(), i("ol", wn, [
        (l(!0), i(K, null, ce(e.revisions, (u) => (l(), i("li", {
          key: u.seq,
          class: "mail-history-row"
        }, [
          t("div", _n, [
            t("div", xn, [
              t("span", Cn, [
                G(" Version " + p(u.version) + " · " + p(a(wa)[u.action]) + p(u.restored_from ? " from version " + u.restored_from : "") + " ", 1),
                u.version === e.resource.revision ? (l(), O(a(Ue), {
                  key: 0,
                  severity: "success",
                  value: "Current",
                  class: "kx-tag-sm"
                })) : C("", !0)
              ]),
              t("span", Vn, p(a(Te)(u.author_label, u.author)) + " · " + p(a(Ye)(u.created_at)), 1),
              u.note ? (l(), i("span", Sn, p(u.note), 1)) : C("", !0)
            ]),
            a(Qa)(u) ? (l(), i("div", Tn, [
              s(a(D), {
                label: "Show this version",
                disabled: e.busy !== void 0,
                severity: "secondary",
                text: "",
                size: "small",
                onClick: (y) => r.$emit("show", u)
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
                onClick: (y) => r.$emit("restore", u)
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
      ])) : (l(), i("p", $n, p(e.resource.title) + " has not been changed yet. Each saved change is kept here, newest first. ", 1)),
      e.more && e.revisions.length ? (l(), i("div", Rn, [
        e.moreError ? (l(), i("span", jn, p(e.moreError), 1)) : C("", !0),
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
function Ln(e, r, n, u) {
  const y = u?.used_by?.messages?.length ?? 0, d = u?.used_by?.recent_senders?.find((k) => k.origin);
  return {
    content: {
      message: { title: "Message", description: "What recipients read." + (d?.origin ? ` Sent recently by “${oa(d.origin)}”.` : "") },
      base: { title: "Layout", description: y ? `The frame around the ${he(y, "message")} that ${y === 1 ? "uses" : "use"} ${n}.` : `The frame around messages that use ${n}.` },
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
function An(e) {
  return e?.state !== "customized" ? "" : `Customized by ${Te(e.author_label, e.author)} ${Ml(e.updated_at)} from the version included with ${e.origin_label}.`;
}
function In(e) {
  if (!e?.original) return;
  const { kind: r, name: n, title: u, description: y } = e;
  return {
    kind: r,
    name: n,
    seq: 0,
    version: 0,
    action: "reset",
    state: "original",
    author: "",
    created_at: 0,
    content: { kind: r, name: n, title: u, description: y, ...e.original }
  };
}
function En(e) {
  const r = ke([]), n = b(!1), u = b(""), y = b(""), d = b(), V = _e();
  async function v() {
    const x = V();
    n.value = !0;
    try {
      const o = await se.history(e.value);
      if (!x()) return;
      r.value = o.items, d.value = o.next_cursor, u.value = y.value = "";
    } catch (o) {
      if (!x()) return;
      u.value = ra(o) ? "" : te(o, "History could not be loaded.");
    } finally {
      x() && (n.value = !1);
    }
  }
  async function k() {
    const x = d.value;
    if (!x || n.value) return;
    const o = V();
    n.value = !0;
    try {
      const w = await se.history(e.value, x);
      if (!o()) return;
      const T = new Set(r.value.map((_) => _.seq));
      r.value = [...r.value, ...w.items.filter((_) => !T.has(_.seq))], d.value = w.next_cursor, y.value = "";
    } catch (w) {
      o() && (y.value = te(w, "Older versions could not be loaded."));
    } finally {
      o() && (n.value = !1);
    }
  }
  return { revisions: r, historyLoading: n, historyError: u, historyMoreError: y, historyCursor: d, loadHistory: v, loadOlderHistory: k };
}
const Nn = { class: "kx-modal-head-icon mail-head-warn" }, Mn = { class: "kx-modal-head-text" }, Pn = { class: "kx-modal-head-title" }, zn = { class: "mail-dialog-text" }, On = {
  key: 0,
  class: "mail-list"
}, cl = /* @__PURE__ */ ie({
  __name: "RefusalDialog",
  props: {
    refusal: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e;
    we(() => !!n.refusal);
    const u = r, y = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    function d(V) {
      u("close"), V();
    }
    return (V, v) => (l(), O(a(Ve), {
      visible: !!e.refusal,
      modal: "",
      draggable: !1,
      closable: !1,
      "close-on-escape": "",
      class: "mail-dialog",
      pt: y,
      role: "alertdialog",
      "aria-label": e.refusal?.header,
      "onUpdate:visible": v[1] || (v[1] = (k) => {
        k || u("close");
      })
    }, {
      header: M(() => [
        t("span", Nn, [
          s(a(z), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          })
        ]),
        t("span", Mn, [
          t("span", Pn, p(e.refusal?.header), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Close",
          autofocus: "",
          onClick: v[0] || (v[0] = (k) => u("close"))
        })
      ]),
      default: M(() => [
        t("p", zn, p(e.refusal?.message), 1),
        e.refusal?.links.length ? (l(), i("ul", On, [
          (l(!0), i(K, null, ce(e.refusal.links, (k) => (l(), i("li", {
            key: k.label
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (x) => d(k.open)
            }, {
              default: M(() => [
                s(a(z), {
                  icon: k.icon ?? "tabler:mail",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                t("span", null, p(k.label), 1)
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : C("", !0)
      ]),
      _: 1
    }, 8, ["visible", "aria-label"]));
  }
}), Dn = { class: "mail-stack" }, qn = {
  key: 0,
  class: "mail-group",
  "aria-labelledby": "used-by-messages"
}, Bn = {
  key: 0,
  class: "mail-muted"
}, Hn = {
  key: 1,
  class: "mail-list"
}, Fn = { key: 1 }, Jn = {
  key: 1,
  class: "mail-group",
  "aria-labelledby": "used-by-recent"
}, Wn = { class: "mail-group-head" }, Kn = {
  key: 0,
  class: "mail-muted"
}, Yn = {
  key: 1,
  class: "mail-list"
}, Gn = { class: "mail-list-main" }, Zn = {
  key: 0,
  class: "mail-sub"
}, Qn = { class: "mail-muted" }, Xn = /* @__PURE__ */ ie({
  __name: "UsedBy",
  props: {
    resource: {}
  },
  setup(e) {
    const r = e, { library: n, go: u, capabilities: y } = ye(), d = H(() => (r.resource.used_by?.messages ?? []).map((v) => ({
      name: v,
      title: n.title("message", v)
    }))), V = H(() => r.resource.used_by?.recent_senders ?? []);
    return (v, k) => (l(), i("div", Dn, [
      e.resource.kind === "base" || e.resource.kind === "asset" ? (l(), i("section", qn, [
        k[1] || (k[1] = t("h2", {
          id: "used-by-messages",
          class: "mail-label"
        }, "Messages", -1)),
        d.value.length ? (l(), i("ul", Hn, [
          (l(!0), i(K, null, ce(d.value, (x) => (l(), i("li", {
            key: x.name
          }, [
            s(a(D), {
              text: "",
              severity: "secondary",
              class: "mail-row-link",
              onClick: (o) => a(u)({ name: "resource", kind: "message", resource: x.name, section: "content" })
            }, {
              default: M(() => [
                s(a(z), {
                  icon: a(be).message,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                x.title === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : (l(), i("span", Fn, p(x.title), 1))
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]))), 128))
        ])) : (l(), i("p", Bn, "No messages " + p(e.resource.kind === "asset" ? "show" : "use") + " " + p(e.resource.title) + ".", 1))
      ])) : e.resource.kind === "message" ? (l(), i("section", Jn, [
        t("div", Wn, [
          k[2] || (k[2] = t("h2", {
            id: "used-by-recent",
            class: "mail-label"
          }, "Sent in the last 30 days", -1)),
          a(y)?.administer_delivery ? (l(), O(a(D), {
            key: 0,
            link: "",
            size: "small",
            class: "mail-inline-link",
            label: "Open in Activity",
            onClick: k[0] || (k[0] = (x) => a(u)({ name: "activity", template: e.resource.name }))
          })) : C("", !0)
        ]),
        V.value.length ? (l(), i("ul", Yn, [
          (l(!0), i(K, null, ce(V.value, (x) => (l(), i("li", {
            key: x.sender + (x.origin?.id ?? ""),
            class: "mail-list-row"
          }, [
            s(a(z), {
              icon: x.origin ? "tabler:bolt" : "tabler:user",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            t("span", Gn, [
              t("span", null, p(a(Te)(x.sender_label, x.sender)), 1),
              x.origin ? (l(), i("span", Zn, p(a(oa)(x.origin)), 1)) : C("", !0)
            ]),
            t("span", Qn, p(a(he)(x.count, "message")), 1)
          ]))), 128))
        ])) : (l(), i("p", Kn, "Nobody has sent " + p(e.resource.title) + " recently.", 1))
      ])) : C("", !0)
    ]));
  }
}), eo = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, ao = {
  key: 0,
  class: "kx-err mail-error",
  role: "alert"
}, lo = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, to = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, so = {
  key: 1,
  class: "mail-muted mail-blocked",
  role: "status"
}, io = {
  key: 2,
  class: "mail-muted mail-blocked",
  role: "status"
}, no = {
  key: 3,
  class: "kx-notice warn mail-block",
  role: "alert"
}, oo = {
  key: 4,
  class: "kx-err mail-error",
  role: "alert"
}, ro = {
  key: 5,
  class: "kx-notice info mail-block",
  role: "status"
}, uo = {
  key: 6,
  class: "kx-notice mail-customized"
}, co = { class: "mail-customized-text" }, vo = { class: "mail-editor-layout" }, mo = /* @__PURE__ */ ie({
  __name: "ResourcePage",
  props: {
    kind: {},
    name: {},
    section: {}
  },
  setup(e) {
    const r = e, { library: n, capabilities: u, delivery: y, go: d, create: V, setDirty: v, setTitle: k } = ye(), x = H(() => ({ kind: r.kind, name: r.name })), o = ke(), w = b(), T = b(!0), _ = b(!1), S = b(!1), j = b(""), $ = b(), g = _e(), c = H(() => !!w.value && !!o.value && !Ts(w.value, o.value));
    Q(c, (W) => v(W), { immediate: !0 }), sa(() => v(!1));
    async function R(W = {}) {
      const F = g();
      try {
        const Z = await se.get(x.value);
        if (!F()) return;
        const oe = W.keepDraft && c.value;
        if (oe && o.value && Z.revision !== o.value.revision) {
          $.value = { revision: Z.revision, by: Te(Z.author_label, Z.author) || "Someone" };
          return;
        }
        o.value = Z, oe || (w.value = xe(Z), P.value = void 0), k(Z.title), $.value = void 0, _.value = S.value = !1, j.value = "";
      } catch (Z) {
        if (!F()) return;
        _.value = ra(Z), S.value = Ke(Z), j.value = _.value || S.value ? "" : te(Z, "This resource could not be loaded."), _.value && (o.value = void 0, w.value = void 0);
      } finally {
        F() && (T.value = !1);
      }
    }
    const P = b(), { revisions: Y, historyLoading: X, historyError: ee, historyMoreError: B, historyCursor: L, loadHistory: f, loadOlderHistory: A } = En(x);
    async function h() {
      await Promise.all([R({ keepDraft: !0 }), f()]);
    }
    We(h), Le("mail.library", () => {
      h();
    });
    const m = b(), U = b(""), ae = b(!1), ne = b(""), le = b(), N = H(() => o.value?.title ?? r.name), E = H(() => Ln(r.kind, r.section, N.value, o.value)), q = H(() => An(o.value)), I = H(() => In(o.value)), J = b(), pe = b(), ve = b(!1), Re = H(() => pe.value ?? J.value);
    Q(() => JSON.stringify(w.value), () => {
      pe.value = void 0;
    });
    const fl = H(() => !!Re.value || ve.value || !!$.value), Ra = H(() => $.value ? "Discard your changes to load the newer version first." : ve.value ? "Fix the variables first." : Re.value ? "Fix the error first." : ""), ja = b(!1);
    function da(W, F) {
      ja.value = ["invalid_config", "from_name_invalid"].includes($e(W) ?? ""), ae.value = ["mail_revision_conflict", "mail_preview_stale"].includes($e(W) ?? ""), ae.value && h(), U.value = te(W, F);
    }
    function Ua() {
      if (!o.value) return;
      const W = !!$.value;
      w.value = xe(o.value), $.value = void 0, pe.value = void 0, P.value = void 0, W && R();
    }
    const Ae = b(!1), Ze = b(""), Qe = b();
    function bl() {
      Ze.value = "", Qe.value = void 0, Ae.value = !0;
    }
    async function yl(W) {
      const F = o.value, Z = w.value;
      if (!(!F || !Z || m.value !== void 0)) {
        m.value = "save", Ze.value = U.value = ne.value = "", Qe.value = void 0;
        try {
          const oe = P.value, re = oe && JSON.stringify(Z) === JSON.stringify({ ...xe(oe.content), kind: F.kind, name: F.name }), je = re ? await se.restore(x.value, oe.seq, F.revision, W || void 0) : await se.update(Z, F.revision, W || void 0);
          o.value = { ...F, ...je }, w.value = xe(o.value), Ae.value = !1, ne.value = re ? `Version ${oe.version} from ${Ye(oe.created_at)} is now in effect.` : `Saved ${je.title}.${r.kind === "message" ? "" : " Every message that uses it has the change."}`, P.value = void 0, await h();
        } catch (oe) {
          const re = Je(oe), je = re?.resource?.kind === Z.kind && re.resource.name === Z.name;
          re?.dependents?.length && !je ? Qe.value = { names: re.dependents, reason: re.reasons?.[0]?.message ?? re.message } : re ? (pe.value = re, Ae.value = !1) : ["mail_revision_conflict", "mail_preview_stale"].includes($e(oe) ?? "") ? (Ae.value = !1, await R({ keepDraft: !0 })) : Ze.value = te(oe, `${Z.title} could not be saved.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    async function pl() {
      const W = o.value;
      if (!(!W || m.value !== void 0)) {
        m.value = "test", U.value = ne.value = "";
        try {
          await se.sendTest(W.name), ne.value = u.value?.administer_delivery ? "The test is queued for delivery to you with the sample values. Activity shows when it is delivered." : "The test is queued for delivery to you with the sample values.";
        } catch (F) {
          da(F, "The test could not be sent.");
        } finally {
          m.value = void 0;
        }
      }
    }
    const Xe = H(() => c.value ? "Save your changes to send a test." : u.value?.send ? y.value && !y.value.configured ? "Mail delivery is not set up yet, so a test cannot be sent." : "" : "Ask an administrator for permission to send mail.");
    async function La() {
      const W = o.value;
      if (!(!W || m.value !== void 0 || !await Me.confirm({
        header: `Reset ${W.title} to the original?`,
        message: `Your changes are replaced by the version included with ${W.origin_label}. They stay in History, so you can restore them.`,
        acceptLabel: "Reset to original",
        rejectLabel: "Cancel"
      }))) {
        m.value = "reset", U.value = ne.value = "", ae.value = !1;
        try {
          o.value = await se.reset(x.value, W.revision), w.value = xe(o.value), ne.value = `${W.title} is back to the original. Your changes are in History.`, await h();
        } catch (Z) {
          da(Z, `${W.title} could not be reset.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    const Oe = b(), Aa = b(!1), Ia = b(!1);
    function Ea(W, F = !1, Z = !1) {
      Aa.value = F, Ia.value = Z, Oe.value = W;
    }
    async function Na(W) {
      const F = x.value;
      m.value = W.seq, U.value = "";
      try {
        const Z = await se.revision(F, W.seq);
        if (x.value.kind === F.kind && x.value.name === F.name) return Z;
      } catch (Z) {
        x.value.kind === F.kind && x.value.name === F.name && (U.value = te(Z, "This version could not be loaded."));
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
      if (!F || m.value !== void 0 || c.value && !await Me.confirm({
        header: `Replace your unsaved changes with version ${W.version}?`,
        message: "Your unsaved changes to this resource are discarded. The saved version stays as it is until you save.",
        acceptLabel: "Load this version",
        rejectLabel: "Keep my changes"
      })) return;
      const Z = "content" in W ? W : await Na(W);
      if (!Z) return;
      w.value = { ...xe(Z.content), kind: F.kind, name: F.name }, P.value = Z, Oe.value = void 0, U.value = "";
      const oe = `Version ${Z.version} is loaded as your draft. Review and save to restore it.`;
      r.section === "content" ? ne.value = oe : (ca = oe, d({ name: "resource", kind: r.kind, resource: r.name, section: "content" }));
    }
    function Pa(W, F, Z) {
      const oe = W.kind === "base" ? "use" : "include";
      le.value = {
        header: `${W.title} is in use`,
        get message() {
          const re = F.map((je) => n.title("message", je) ?? je);
          return `${he(F.length, "message")} ${F.length === 1 ? oe + "s" : oe} it: ${re.join(", ")}. Remove it from ${F.length === 1 ? "that message" : "them"} first.`;
        },
        links: F.map((re) => ({ get label() {
          return n.title("message", re) ?? re;
        }, open: () => d({ name: "resource", kind: "message", resource: re, section: "content" }) }))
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
        m.value = "delete", U.value = ne.value = "";
        try {
          await se.remove(x.value, W.revision), v(!1), d({ name: "library", section: ha(r.kind) });
        } catch (oe) {
          const re = Je(oe);
          re?.dependents?.length ? Pa(W, re.dependents) : da(oe, `${W.title} could not be deleted.`);
        } finally {
          m.value = void 0;
        }
      }
    }
    function kl() {
      const W = o.value;
      W && V({ kind: r.kind, from: { kind: W.kind, name: W.name } });
    }
    const $l = H(() => r.kind === "base" ? o.value?.used_by?.messages : void 0), ea = H(() => m.value === "save");
    R(), Q(() => r.section, (W) => {
      W === "history" && !Y.value.length && f();
    }, { immediate: !0 });
    let ca = "";
    return Q(() => r.section, () => {
      ne.value = ca, ca = "", U.value = "";
    }), (W, F) => (l(), i(K, null, [
      _.value ? (l(), O(ua, {
        key: 0,
        icon: "tabler:file-off",
        title: "This resource no longer exists",
        hint: "It was deleted while you were away.",
        cta: "All " + a($a)[e.kind].toLowerCase(),
        "cta-icon": "tabler:table",
        onCta: F[0] || (F[0] = (Z) => a(d)({ name: "library", section: a(ha)(e.kind) }))
      }, null, 8, ["cta"])) : S.value ? (l(), i("p", eo, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        F[11] || (F[11] = G("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : (l(), i(K, { key: 2 }, [
        s(na, {
          title: E.value.title,
          description: E.value.description
        }, ka({ _: 2 }, [
          o.value ? {
            name: "actions",
            fn: M(() => [
              c.value ? (l(), O(Vs, {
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
        j.value ? (l(), i("div", ao, [
          t("span", null, p(j.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: F[1] || (F[1] = (Z) => h())
          })
        ])) : T.value ? (l(), i("p", lo, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          G("Loading " + p(N.value) + "…", 1)
        ])) : C("", !0),
        o.value && w.value ? (l(), i(K, { key: 2 }, [
          $.value ? (l(), i("p", to, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            t("span", null, [
              G(p($.value.by) + " saved " + p(o.value.title) + " while you were editing. Discard your changes to load theirs, or compare first. ", 1),
              s(a(D), {
                link: "",
                size: "small",
                class: "mail-inline-link",
                label: "Discard and load",
                onClick: Ua
              })
            ])
          ])) : C("", !0),
          c.value && Ra.value && !$.value ? (l(), i("p", so, p(Ra.value), 1)) : e.kind === "message" && !c.value && Xe.value ? (l(), i("p", io, [
            G(p(Xe.value) + " ", 1),
            a(u)?.administer_delivery && a(y) && !a(y).configured ? (l(), O(a(D), {
              key: 0,
              link: "",
              size: "small",
              class: "mail-inline-link",
              label: "Open delivery settings",
              onClick: F[2] || (F[2] = (Z) => a(fa)(Z.currentTarget, "/system/settings/mail"))
            })) : C("", !0)
          ])) : C("", !0),
          U.value && ae.value ? (l(), i("p", no, [
            s(a(z), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            G(p(U.value), 1)
          ])) : U.value ? (l(), i("p", oo, [
            t("span", null, p(U.value), 1),
            ja.value && a(u)?.administer_delivery ? (l(), O(a(D), {
              key: 0,
              label: "Open delivery settings",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: F[3] || (F[3] = (Z) => a(fa)(Z.currentTarget, "/system/settings/mail"))
            })) : C("", !0)
          ])) : C("", !0),
          ne.value ? (l(), i("p", ro, [
            s(a(z), {
              icon: "tabler:circle-check",
              "aria-hidden": "true"
            }),
            G(p(ne.value), 1)
          ])) : C("", !0),
          q.value && e.section === "content" ? (l(), i("div", uo, [
            s(a(z), {
              icon: "tabler:pencil",
              "aria-hidden": "true"
            }),
            t("span", co, [
              G(p(q.value), 1),
              c.value ? (l(), i(K, { key: 0 }, [
                G(" Save or discard your changes to reset it.")
              ], 64)) : C("", !0)
            ]),
            I.value ? (l(), O(a(D), {
              key: 0,
              label: "Compare with original",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: F[4] || (F[4] = (Z) => Ea(I.value, !0, !0))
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
              disabled: m.value !== void 0 || c.value,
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
          Rl(t("div", vo, [
            s(Di, {
              draft: w.value,
              problem: Re.value,
              disabled: ea.value
            }, null, 8, ["draft", "problem", "disabled"]),
            s(ti, {
              draft: w.value,
              messages: $l.value,
              onProblem: F[5] || (F[5] = (Z) => J.value = Z)
            }, null, 8, ["draft", "messages"])
          ], 512), [
            [jl, e.section === "content"]
          ]),
          e.section === "variables" ? (l(), O(on, {
            key: 7,
            draft: w.value,
            label: E.value.title,
            problem: Re.value,
            disabled: ea.value,
            onInvalid: F[6] || (F[6] = (Z) => ve.value = Z)
          }, null, 8, ["draft", "label", "problem", "disabled"])) : e.section === "used-by" ? (l(), O(Xn, {
            key: 8,
            resource: o.value
          }, null, 8, ["resource"])) : e.section === "history" ? (l(), O(Un, {
            key: 9,
            resource: o.value,
            revisions: a(Y),
            loading: a(X),
            error: a(ee),
            busy: typeof m.value == "number" ? m.value : m.value ? -1 : void 0,
            more: !!a(L),
            "more-error": a(B),
            onShow: hl,
            onRestore: Ma,
            onRetry: a(f),
            onMore: a(A)
          }, null, 8, ["resource", "revisions", "loading", "error", "busy", "more", "more-error", "onRetry", "onMore"])) : C("", !0)
        ], 64)) : C("", !0)
      ], 64)),
      o.value && w.value ? (l(), O(bi, {
        key: 3,
        visible: Ae.value,
        saved: a(xe)(o.value),
        draft: w.value,
        busy: ea.value,
        error: Ze.value,
        dependents: Qe.value,
        "suggested-note": P.value ? `Restore version ${P.value.version}` : void 0,
        onClose: F[7] || (F[7] = (Z) => Ae.value = !1),
        onSave: yl
      }, null, 8, ["visible", "saved", "draft", "busy", "error", "dependents", "suggested-note"])) : C("", !0),
      o.value ? (l(), O(hn, {
        key: 4,
        revision: Oe.value,
        current: o.value,
        compare: Aa.value,
        included: Ia.value,
        busy: typeof m.value == "number" || m.value === "reset",
        onClose: F[8] || (F[8] = (Z) => Oe.value = void 0),
        onRestore: Ma,
        onReset: F[9] || (F[9] = (Z) => {
          Oe.value = void 0, La();
        })
      }, null, 8, ["revision", "current", "compare", "included", "busy"])) : C("", !0),
      s(cl, {
        refusal: le.value,
        onClose: F[10] || (F[10] = (Z) => le.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), Ee = /* @__PURE__ */ new Map();
function fo(e, r) {
  const n = JSON.stringify([e, r]);
  let u = Ee.get(n);
  if (!u) {
    const d = Promise.resolve(Al.get(`/api/v1/mail/library/asset/${encodeURIComponent(e)}/content`, { responseType: "blob" })).then((v) => v.data instanceof Blob ? URL.createObjectURL(v.data) : void 0, () => {
    });
    u = { readers: 0, url: d }, Ee.set(n, u);
    const V = u;
    d.then((v) => {
      !v && Ee.get(n) === V && Ee.delete(n);
    });
  }
  const y = u;
  return y.readers++, {
    url: y.url,
    release() {
      --y.readers > 0 || (Ee.get(n) === y && Ee.delete(n), y.url.then((d) => {
        d && URL.revokeObjectURL(d);
      }));
    }
  };
}
const bo = ["src", "alt"], yo = {
  key: 0,
  "aria-hidden": "true"
}, vl = /* @__PURE__ */ ie({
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
    Q(() => [r.name, r.revision], async ([y, d], V, v) => {
      n.value = void 0;
      const k = fo(y, d);
      let x = !0;
      v(() => {
        x = !1, k.release();
      });
      const o = await k.url;
      x && (n.value = o);
    }, { immediate: !0 });
    const u = H(() => r.asset?.content_type?.replace(/^image\//, "").replace("jpeg", "jpg").toUpperCase() ?? "");
    return (y, d) => (l(), i("span", {
      class: ue(["mail-asset-tile", { "mail-asset-tile-large": e.large }])
    }, [
      n.value ? (l(), i("img", {
        key: 0,
        src: n.value,
        alt: e.alt ?? ""
      }, null, 8, bo)) : (l(), i(K, { key: 1 }, [
        s(a(z), {
          icon: "tabler:photo",
          "aria-hidden": "true"
        }),
        u.value ? (l(), i("span", yo, p(u.value), 1)) : C("", !0)
      ], 64))
    ], 2));
  }
});
function qe(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function po(e, r) {
  return e;
}
function ho(e, r, n) {
  if (r !== void 0 && !r) return null;
  const u = qe(e) ? e : {}, y = [
    u,
    qe(u.data) ? u.data : null,
    qe(u.payload) ? u.payload : null,
    qe(u.detail) ? u.detail : null
  ].filter(Boolean);
  for (const d of y) {
    if (d.event !== "component.meta.changed" && d.event !== "component.deleting" && d.event !== "component.deleted") continue;
    const V = String(d.component_id || ""), v = String(u.topic || d.topic || "");
    if (r === void 0) {
      if (!V && (!v.startsWith("component.") || v === "component.")) continue;
    } else if (V && V !== r || !V && v !== `component.${r}`) continue;
    const k = V || r || v.slice(10);
    return d.event === "component.deleting" && typeof d.deletion_job_id == "string" && d.deletion_job_id ? { event: d.event, component_id: k, deletion_job_id: d.deletion_job_id } : d.event !== "component.meta.changed" ? { event: d.event, component_id: k } : {
      event: "component.meta.changed",
      component_id: k,
      meta: po(qe(d.meta) ? d.meta : {}),
      deleted: Array.isArray(d.deleted) ? d.deleted.map(String) : []
    };
  }
  return null;
}
function go(e, r, n) {
  const u = ho(e, r);
  return u?.event === "component.meta.changed" ? u : null;
}
function ko(e, r, n) {
  if (!e) return null;
  const u = Il(`component.${e}`, (y) => {
    const d = go(y, e);
    d && r(d);
  });
  return typeof u == "function" ? u : null;
}
class la extends Error {
}
function $o(e, r) {
  return new Promise((n, u) => {
    let y = null, d = !1, V = !1, v = !1;
    const k = (w) => {
      v || (v = !0, y?.(), r.removeEventListener("abort", x), w ? u(w) : n());
    }, x = () => k(new la("cancelled"));
    if (r.aborted) {
      x();
      return;
    }
    r.addEventListener("abort", x);
    async function o() {
      if (!v) {
        if (d) {
          V = !0;
          return;
        }
        d = !0;
        try {
          const w = await Xa.state(e);
          w.status === "completed" ? k() : w.status === "error" ? k(new la(w.error ?? "")) : y || (y = ko(w.component_id, () => {
            o();
          }), y ? V = !0 : k(new la("")));
        } catch (w) {
          k(w);
        } finally {
          d = !1, V && !v && (V = !1, o());
        }
      }
    }
    o();
  });
}
const wo = { class: "kx-modal-head-icon" }, _o = { class: "kx-modal-head-text" }, xo = { class: "kx-modal-head-title" }, Co = { class: "kx-modal-head-sub" }, Vo = ["disabled", "inert"], So = ["for"], To = { class: "mail-muted" }, Ro = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, jo = {
  key: 0,
  class: "mail-field"
}, Uo = ["for"], Lo = ["for"], Ao = ["id"], Io = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Eo = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, No = 1024 * 1024, ml = /* @__PURE__ */ ie({
  __name: "UploadAsset",
  props: {
    visible: { type: Boolean },
    replace: {}
  },
  emits: ["close", "done"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: y, go: d } = ye(), V = { file: fe(), title: fe(), name: fe() };
    we(() => n.visible);
    const v = ["image/png", "image/jpeg", "image/gif"], k = b(), x = b(""), o = b(""), w = b(!1), T = b(!1), _ = b();
    let S = new AbortController();
    const j = b(""), $ = b(""), g = b("");
    Q(() => n.visible, (B) => {
      if (!B) {
        S.abort();
        return;
      }
      S = new AbortController(), k.value = void 0, x.value = n.replace?.title ?? "", o.value = n.replace?.name ?? "", w.value = !1, j.value = $.value = g.value = "";
    }), Q(x, (B) => {
      !n.replace && !w.value && (o.value = el(B));
    });
    function c(B) {
      const L = Array.isArray(B.files) ? B.files[0] : B.files;
      if ($.value = "", k.value = void 0, !!L) {
        if (!v.includes(L.type)) {
          $.value = "Use a PNG, JPEG or GIF image.";
          return;
        }
        if (L.size > No) {
          $.value = "Images must be 1 MB or smaller.";
          return;
        }
        k.value = L, !n.replace && !x.value && (x.value = L.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
      }
    }
    function R() {
      return g.value = "", n.replace ? !0 : (o.value || (g.value = "Enter a reference."), !g.value);
    }
    async function P() {
      if (T.value || !k.value || !x.value.trim() || !R()) return;
      T.value = !0, j.value = "";
      const B = S;
      try {
        _.value = "upload";
        const L = await Xa.add(k.value), f = { name: o.value, upload_id: L, title: x.value.trim() }, A = () => n.replace ? se.replaceAsset(f, n.replace.revision) : se.addAsset(f);
        _.value = "save";
        let h;
        try {
          h = await A();
        } catch (m) {
          if ($e(m) !== "upload_still_processing") throw m;
          _.value = "process", await $o(L, B.signal), _.value = "save", h = await A();
        }
        y.patch("asset", h.name, ol(h)), u("done", h), u("close"), n.replace || d({ name: "library", section: "assets", asset: h.name });
      } catch (L) {
        if (B.signal.aborted) return;
        L instanceof la ? j.value = "The image could not be processed. Try another file, or upload it again." : $e(L) === "mail_revision_conflict" && !n.replace ? g.value = `An image named ${o.value} already exists. Choose another name or replace ${o.value}.` : $e(L) === "invalid_mail_resource" && !n.replace ? g.value = al : j.value = te(L, "The image could not be uploaded.");
      } finally {
        T.value = !1, _.value = void 0;
      }
    }
    const Y = H(() => _.value === "upload" ? "Uploading the image…" : _.value === "process" ? "Processing the image…" : _.value === "save" ? "Adding it to the library…" : ""), X = H(() => n.replace ? `Replace ${n.replace.title}` : "Upload image"), ee = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } };
    return (B, L) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !T.value || _.value === "process",
      "close-on-escape": !T.value || _.value === "process",
      class: "mail-dialog",
      pt: ee,
      "aria-label": X.value,
      "onUpdate:visible": L[4] || (L[4] = (f) => {
        f || u("close");
      })
    }, {
      header: M(() => [
        t("span", wo, [
          s(a(z), {
            icon: "tabler:photo-up",
            "aria-hidden": "true"
          })
        ]),
        t("span", _o, [
          t("span", xo, p(X.value), 1),
          t("span", Co, p(e.replace ? "Every template that shows it changes at once." : "PNG, JPEG or GIF, up to 1 MB."), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: T.value && _.value !== "process",
          onClick: L[3] || (L[3] = (f) => u("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: e.replace ? "Replace image" : "Upload image",
          type: "submit",
          form: "mail-upload",
          loading: T.value,
          disabled: !k.value || !e.replace && !x.value.trim()
        }, null, 8, ["label", "loading", "disabled"])
      ]),
      default: M(() => [
        t("form", {
          id: "mail-upload",
          class: "mail-form",
          onSubmit: Se(P, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: T.value,
            inert: T.value || void 0
          }, [
            t("div", {
              class: ue(["mail-field", { "mail-field-invalid": $.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: V.file
              }, "Image", 8, So),
              s(a(Wl), {
                mode: "basic",
                auto: !1,
                "custom-upload": "",
                accept: "image/png,image/jpeg,image/gif",
                "choose-label": k.value ? "Choose another file" : "Choose file",
                class: "mail-file-row",
                pt: { input: { id: V.file, "aria-label": "Image file" } },
                onSelect: c
              }, {
                chooseicon: M(() => [
                  s(a(z), {
                    icon: "tabler:file-upload",
                    "aria-hidden": "true"
                  })
                ]),
                filelabel: M(() => [
                  t("span", To, p(k.value ? `${k.value.name} · ${a(ia)(k.value.size)}` : "No file chosen"), 1)
                ]),
                _: 1
              }, 8, ["choose-label", "pt"]),
              $.value ? (l(), i("small", Ro, p($.value), 1)) : C("", !0)
            ], 2),
            e.replace ? C("", !0) : (l(), i("div", jo, [
              t("label", {
                class: "mail-field-label",
                for: V.title
              }, "Name", 8, Uo),
              s(a(de), {
                id: V.title,
                modelValue: x.value,
                "onUpdate:modelValue": L[0] || (L[0] = (f) => x.value = f)
              }, null, 8, ["id", "modelValue"])
            ])),
            e.replace ? C("", !0) : (l(), i("div", {
              key: 1,
              class: ue(["mail-field", { "mail-field-invalid": g.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: V.name
              }, "Reference", 8, Lo),
              s(a(de), {
                id: V.name,
                modelValue: o.value,
                "onUpdate:modelValue": L[1] || (L[1] = (f) => o.value = f),
                class: "mail-mono-input",
                invalid: !!g.value,
                "aria-describedby": V.name + "-hint",
                onInput: L[2] || (L[2] = (f) => w.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: V.name + "-hint",
                class: ue(g.value ? "mail-field-error" : "mail-field-hint")
              }, p(g.value || "Templates show it with this name. It cannot change later."), 11, Ao)
            ], 2))
          ], 8, Vo),
          Y.value ? (l(), i("p", Io, [
            s(a(z), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            G(p(Y.value), 1)
          ])) : C("", !0),
          j.value ? (l(), i("p", Eo, p(j.value), 1)) : C("", !0)
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), Mo = { class: "mail-drawer-head" }, Po = { class: "mail-drawer-title" }, zo = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Oo = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Do = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, qo = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Bo = {
  key: 1,
  class: "kx-notice info mail-block",
  role: "status"
}, Ho = { class: "mail-asset-actions" }, Fo = { class: "mail-asset-hero" }, Jo = { class: "mail-facts mail-card" }, Wo = { class: "mail-reference" }, Ko = { class: "mail-mono-block" }, Yo = {
  class: "mail-group",
  "aria-labelledby": "asset-shown"
}, Go = {
  key: 0,
  class: "mail-muted"
}, Zo = { class: "mail-list" }, Qo = { key: 1 }, Xo = {
  key: 0,
  class: "mail-asset-context"
}, er = ["srcdoc", "title"], ar = {
  class: "mail-group",
  "aria-labelledby": "asset-history"
}, lr = {
  key: 0,
  class: "mail-muted"
}, tr = {
  key: 1,
  class: "mail-history"
}, sr = { class: "mail-history-head" }, ir = { class: "mail-history-main" }, nr = { class: "mail-history-title" }, or = { class: "mail-sub" }, rr = {
  key: 2,
  class: "mail-more"
}, ur = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, dr = /* @__PURE__ */ ie({
  __name: "AssetDrawer",
  props: {
    name: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: y, go: d } = ye();
    we(() => !!n.name);
    const V = b();
    Q(() => !!n.name, (le) => {
      le && He(() => V.value?.focus());
    }, { immediate: !0 });
    const v = ke(), k = ke([]), x = ke(), o = b(""), w = b(!1), T = b(!1), _ = b(""), S = b(""), j = b(""), $ = b(), g = b(!1), c = b(!1), R = b(!1), P = b(), Y = _e(), X = b(), ee = b(!1), B = b("");
    async function L() {
      const le = n.name, N = X.value;
      if (!(!le || !N || ee.value)) {
        ee.value = !0;
        try {
          const E = await se.history({ kind: "asset", name: le }, N);
          if (n.name !== le) return;
          const q = new Set(k.value.map((I) => I.seq));
          k.value = [...k.value, ...E.items.filter((I) => !q.has(I.seq))], X.value = E.next_cursor, B.value = "";
        } catch (E) {
          B.value = te(E, "Older versions could not be loaded.");
        } finally {
          ee.value = !1;
        }
      }
    }
    async function f() {
      const le = n.name, N = Y();
      if (!le) {
        v.value = void 0;
        return;
      }
      w.value = !0;
      try {
        const [E, q] = await Promise.all([se.get({ kind: "asset", name: le }), se.history({ kind: "asset", name: le })]);
        if (!N()) return;
        v.value = E, k.value = q.items, X.value = q.next_cursor, T.value = !1, _.value = "";
        const I = E.used_by?.messages?.[0];
        o.value = I ?? "";
        const J = I ? await se.preview(I, []) : void 0;
        N() && (x.value = J);
      } catch (E) {
        if (!N()) return;
        T.value = ra(E), _.value = T.value ? "" : te(E, "This image could not be loaded.");
      } finally {
        N() && (w.value = !1);
      }
    }
    Q(() => n.name, () => {
      g.value = c.value = !1, j.value = S.value = "", f();
    }, { immediate: !0 }), Le("mail.library", () => {
      n.name && f();
    });
    const A = H(() => (v.value?.used_by?.messages ?? []).map((le) => ({ name: le, title: y.title("message", le) })));
    async function h() {
      if (v.value)
        try {
          await navigator.clipboard.writeText(window.location.href), c.value = !0;
        } catch {
          c.value = !1;
        }
    }
    const m = H(() => v.value ? dl(v.value.name) : "");
    async function U() {
      try {
        await navigator.clipboard.writeText(m.value), g.value = !0;
      } catch {
        g.value = !1;
      }
    }
    async function ae(le, N) {
      const E = v.value;
      if (!E || $.value !== void 0) return;
      if (le === "delete" && A.value.length) {
        P.value = {
          header: `${E.title} is in use`,
          message: `${he(A.value.length, "message")} ${A.value.length === 1 ? "shows" : "show"} it: ${A.value.map((I) => I.title ?? I.name).join(", ")}. Remove it from ${A.value.length === 1 ? "that message" : "them"} first.`,
          links: A.value.map((I) => ({ label: I.title ?? I.name, open: () => d({ name: "resource", kind: "message", resource: I.name, section: "content" }) }))
        };
        return;
      }
      const q = {
        reset: { header: `Reset ${E.title} to the original?`, message: `The image included with ${E.origin_label} is shown again everywhere. Your image stays in History.`, accept: "Reset to original" },
        delete: { header: `Delete ${E.title}?`, message: "No message shows it. You can't undo this.", accept: "Delete image" },
        restore: { header: `Restore version ${N?.version} of ${E.title}?`, message: "Every template that shows it changes at once. The current image stays in History.", accept: "Restore this version" }
      }[le];
      if (await Me.confirm({ header: q.header, message: q.message, acceptLabel: q.accept, rejectLabel: "Cancel", ...le === "delete" ? { acceptClass: "p-button-danger" } : {} })) {
        $.value = N ? N.seq : le, S.value = j.value = "";
        try {
          if (le === "delete") {
            await se.remove({ kind: "asset", name: E.name }, E.revision), u("close");
            return;
          }
          v.value = le === "reset" ? await se.reset({ kind: "asset", name: E.name }, E.revision) : await se.restore({ kind: "asset", name: E.name }, N.seq, E.revision), j.value = le === "reset" ? `${E.title} is back to the original.` : `Version ${N.version} is shown again everywhere.`, await f();
        } catch (I) {
          const J = Je(I);
          if (J?.dependents?.length || J?.references?.length) {
            const pe = [...(J.references ?? []).filter((ve) => ve.kind !== "asset")];
            for (const ve of J.dependents ?? []) pe.some((Re) => Re.kind === "message" && Re.name === ve) || pe.push({ kind: "message", name: ve });
            P.value = {
              header: `${E.title} is in use`,
              message: `${he(pe.length, "template")} ${pe.length === 1 ? "names" : "name"} ${E.title}, in the current version or one kept in History. Remove it from ${pe.length === 1 ? "that template" : "them"} first.`,
              links: pe.map((ve) => ({
                get label() {
                  return y.title(ve.kind, ve.name) ?? ve.name;
                },
                icon: be[ve.kind],
                open: () => d(ve.kind === "asset" ? { name: "library", section: "assets", asset: ve.name } : { name: "resource", kind: ve.kind, resource: ve.name, section: "content" })
              }))
            };
          } else
            S.value = $e(I) === "mail_revision_conflict" ? "Someone changed this image while you were looking at it. The latest version is shown now; try again." : te(I, "The image could not be changed."), $e(I) === "mail_revision_conflict" && f();
        } finally {
          $.value = void 0;
        }
      }
    }
    const ne = H(() => x.value?.html ? Sa(x.value.html, x.value.inline_assets) : "");
    return (le, N) => (l(), i(K, null, [
      s(a(sl), {
        visible: !!e.name,
        position: "right",
        modal: !0,
        dismissable: $.value === void 0,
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
            ref: V,
            class: "mail-drawer-body",
            tabindex: "-1"
          }, [
            t("header", Mo, [
              t("div", Po, [
                v.value?.state === "customized" ? (l(), O(a(Ue), {
                  key: 0,
                  severity: "info",
                  value: "Replaced",
                  class: "kx-tag-sm"
                })) : C("", !0),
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
                icon: M(() => [
                  s(a(z), {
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
            w.value && !v.value ? (l(), i("p", zo, [
              s(a(z), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              N[9] || (N[9] = G("Loading image…", -1))
            ])) : T.value ? (l(), i("p", Oo, [
              s(a(z), {
                icon: "tabler:photo-off",
                "aria-hidden": "true"
              }),
              N[10] || (N[10] = G("This image no longer exists. It was deleted while you were away.", -1))
            ])) : _.value ? (l(), i("div", Do, [
              t("span", null, p(_.value), 1),
              s(a(D), {
                label: "Retry",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: N[1] || (N[1] = (E) => f())
              })
            ])) : C("", !0),
            v.value ? (l(), i(K, { key: 3 }, [
              S.value ? (l(), i("p", qo, [
                s(a(z), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                G(p(S.value), 1)
              ])) : C("", !0),
              j.value ? (l(), i("p", Bo, [
                s(a(z), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                G(p(j.value), 1)
              ])) : C("", !0),
              t("div", Ho, [
                s(a(D), {
                  label: "Replace",
                  disabled: $.value !== void 0,
                  onClick: N[2] || (N[2] = (E) => R.value = !0)
                }, {
                  icon: M(() => [
                    s(a(z), {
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
                  onClick: N[3] || (N[3] = (E) => ae("reset"))
                }, {
                  icon: M(() => [
                    s(a(z), {
                      icon: "tabler:arrow-back-up",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])) : C("", !0),
                v.value.state === "created" ? (l(), O(a(D), {
                  key: 1,
                  label: "Delete",
                  severity: "danger",
                  outlined: "",
                  loading: $.value === "delete",
                  disabled: $.value !== void 0,
                  onClick: N[4] || (N[4] = (E) => ae("delete"))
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
              t("div", Fo, [
                s(vl, {
                  name: v.value.name,
                  revision: v.value.revision,
                  asset: v.value.asset,
                  large: "",
                  alt: v.value.title
                }, null, 8, ["name", "revision", "asset", "alt"])
              ]),
              t("dl", Jo, [
                N[11] || (N[11] = t("dt", null, "Reference", -1)),
                t("dd", Wo, [
                  t("span", Ko, p(m.value), 1),
                  s(a(D), {
                    text: "",
                    severity: "secondary",
                    size: "small",
                    "aria-label": g.value ? "Reference copied" : "Copy reference",
                    title: g.value ? "Reference copied" : "Copy reference",
                    onClick: U
                  }, {
                    icon: M(() => [
                      s(a(z), {
                        icon: g.value ? "tabler:check" : "tabler:copy",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "title"])
                ]),
                N[12] || (N[12] = t("dt", null, "File", -1)),
                t("dd", null, p(v.value.asset?.filename) + " · " + p(a(ia)(v.value.asset?.size)), 1),
                N[13] || (N[13] = t("dt", null, "Source", -1)),
                t("dd", null, [
                  s(Ta, { resource: v.value }, null, 8, ["resource"])
                ])
              ]),
              t("section", Yo, [
                N[14] || (N[14] = t("h3", {
                  id: "asset-shown",
                  class: "mail-label"
                }, "Shown in", -1)),
                A.value.length ? (l(), i(K, { key: 1 }, [
                  t("ul", Zo, [
                    (l(!0), i(K, null, ce(A.value, (E) => (l(), i("li", {
                      key: E.name
                    }, [
                      s(a(D), {
                        text: "",
                        severity: "secondary",
                        class: "mail-row-link",
                        onClick: (q) => a(d)({ name: "resource", kind: "message", resource: E.name, section: "content" })
                      }, {
                        default: M(() => [
                          s(a(z), {
                            icon: a(be).message,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          E.title === void 0 ? (l(), O(a(ze), {
                            key: 0,
                            width: "8rem",
                            height: "1rem"
                          })) : (l(), i("span", Qo, p(E.title), 1))
                        ]),
                        _: 2
                      }, 1032, ["onClick"])
                    ]))), 128))
                  ]),
                  ne.value ? (l(), i("div", Xo, [
                    t("iframe", {
                      sandbox: "",
                      srcdoc: ne.value,
                      title: "How " + v.value.title + " looks in " + (a(y).title("message", o.value) ?? "")
                    }, null, 8, er)
                  ])) : C("", !0)
                ], 64)) : (l(), i("p", Go, "No message shows " + p(v.value.title) + " with its sample values.", 1))
              ]),
              t("section", ar, [
                N[15] || (N[15] = t("h3", {
                  id: "asset-history",
                  class: "mail-label"
                }, "History", -1)),
                k.value.length ? (l(), i("ol", tr, [
                  (l(!0), i(K, null, ce(k.value, (E) => (l(), i("li", {
                    key: E.seq,
                    class: "mail-history-row"
                  }, [
                    t("div", sr, [
                      t("div", ir, [
                        t("span", nr, [
                          G("Version " + p(E.version) + " · " + p(a(wa)[E.action]) + " ", 1),
                          E.version === v.value.revision ? (l(), O(a(Ue), {
                            key: 0,
                            severity: "success",
                            value: "Current",
                            class: "kx-tag-sm"
                          })) : C("", !0)
                        ]),
                        t("span", or, p(a(Te)(E.author_label, E.author)) + " · " + p(a(Ye)(E.created_at)), 1)
                      ]),
                      a(Qa)(E) && E.version !== v.value.revision ? (l(), O(a(D), {
                        key: 0,
                        label: "Restore",
                        severity: "secondary",
                        outlined: "",
                        size: "small",
                        loading: $.value === E.seq,
                        disabled: $.value !== void 0,
                        onClick: (q) => ae("restore", E)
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
                ])) : (l(), i("p", lr, p(v.value.title) + " has not been replaced.", 1)),
                X.value ? (l(), i("div", rr, [
                  B.value ? (l(), i("span", ur, p(B.value), 1)) : C("", !0),
                  s(a(D), {
                    label: B.value ? "Retry" : "Show older versions",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    loading: ee.value,
                    onClick: L
                  }, null, 8, ["label", "loading"])
                ])) : C("", !0)
              ])
            ], 64)) : C("", !0)
          ], 512)
        ]),
        _: 1
      }, 8, ["visible", "dismissable"]),
      v.value ? (l(), O(ml, {
        key: 0,
        visible: R.value,
        replace: v.value,
        onClose: N[6] || (N[6] = (E) => R.value = !1),
        onDone: N[7] || (N[7] = (E) => f())
      }, null, 8, ["visible", "replace"])) : C("", !0),
      s(cl, {
        refusal: P.value,
        onClose: N[8] || (N[8] = (E) => P.value = void 0)
      }, null, 8, ["refusal"])
    ], 64));
  }
}), cr = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, vr = {
  key: 1,
  class: "kx-err mail-error",
  role: "alert"
}, mr = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, fr = {
  key: 3,
  class: "kx-loading",
  role: "status"
}, br = { class: "mail-toolbar" }, yr = {
  class: "mail-count",
  role: "status"
}, pr = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, hr = { class: "mail-sub" }, gr = { class: "mail-mono-block" }, kr = { class: "mail-muted" }, $r = { class: "mail-muted" }, wr = {
  key: 2,
  class: "mail-more"
}, _r = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, xr = /* @__PURE__ */ ie({
  __name: "AssetsPage",
  props: {
    asset: {}
  },
  setup(e) {
    const r = e, { go: n, upload: u } = ye(), y = b(""), d = b("");
    let V;
    Q(y, (B) => {
      clearTimeout(V), V = setTimeout(() => {
        d.value = B.trim();
      }, 250);
    });
    const v = ke([]), k = b(), x = b(), o = b(!0), w = b(!1), T = b(!1), _ = b(!1), S = b(""), j = b(""), $ = b(""), g = _e();
    async function c(B = !1) {
      const L = g();
      o.value = !0;
      try {
        const f = await se.page({ kind: "asset", q: d.value || void 0, limit: pa });
        if (!L()) return;
        v.value = f.items, k.value = f.next_cursor, x.value = f.total, S.value = j.value = $.value = "", T.value = !1, w.value = !0;
      } catch (f) {
        if (!L()) return;
        T.value = Ke(f);
        const A = T.value ? "" : te(f, "Images could not be loaded.");
        B && w.value && !T.value ? j.value = A : S.value = A;
      } finally {
        L() && (o.value = !1);
      }
    }
    async function R() {
      if (o.value || !k.value || _.value) return;
      const B = g();
      _.value = !0;
      try {
        const L = await se.page({ kind: "asset", q: d.value || void 0, limit: pa, cursor: k.value });
        if (!B()) return;
        const f = new Set(v.value.map((A) => A.name));
        v.value = [...v.value, ...L.items.filter((A) => !f.has(A.name))], k.value = L.next_cursor, $.value = "";
      } catch (L) {
        B() && ($.value = te(L, "More images could not be loaded."));
      } finally {
        _.value = !1;
      }
    }
    Q(d, () => {
      c();
    }), We(() => c(w.value)), Le("mail.library", () => {
      c(w.value);
    });
    function P(B) {
      const L = B.used_by?.messages;
      return L ? he(L, "message") : "—";
    }
    const Y = H(() => {
      const B = x.value ?? v.value.length;
      return v.value.length < B ? `${v.value.length} of ${he(B, "image")}` : he(B, "image");
    });
    function X(B) {
      const L = B.asset;
      return L ? ia(L.size) : "";
    }
    function ee(B) {
      n({ name: "library", section: "assets", asset: B.name });
    }
    return (B, L) => (l(), i(K, null, [
      s(na, {
        title: "Images",
        description: "Images that templates show inline. Replace one and every template that uses it changes."
      }, {
        actions: M(() => [
          s(a(D), {
            label: "Upload image",
            onClick: L[0] || (L[0] = (f) => a(u)())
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
      T.value ? (l(), i("p", cr, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        L[7] || (L[7] = G("Ask an administrator to grant you access to the mail library. ", -1))
      ])) : S.value ? (l(), i("div", vr, [
        t("span", null, p(S.value), 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: L[1] || (L[1] = (f) => c())
        })
      ])) : C("", !0),
      j.value ? (l(), i("div", mr, [
        t("span", null, p(j.value) + " The list shows what was loaded before.", 1),
        s(a(D), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: L[2] || (L[2] = (f) => c(!0))
        })
      ])) : o.value && !w.value ? (l(), i("p", fr, [
        s(a(z), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        L[8] || (L[8] = G("Loading images…", -1))
      ])) : w.value && !v.value.length && !d.value ? (l(), O(ua, {
        key: 4,
        icon: "tabler:photo",
        title: "No images yet",
        hint: "Upload a logo or picture to show it in email. Replace it later and every template changes.",
        cta: "Upload image",
        "cta-icon": "tabler:upload",
        onCta: L[3] || (L[3] = (f) => a(u)())
      })) : w.value ? (l(), i(K, { key: 5 }, [
        t("div", br, [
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
              s(a(de), {
                modelValue: y.value,
                "onUpdate:modelValue": L[4] || (L[4] = (f) => y.value = f),
                fluid: "",
                type: "search",
                "aria-label": "Search images",
                placeholder: "Search images…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          t("span", yr, p(Y.value), 1)
        ]),
        v.value.length ? (l(), O(a(_a), {
          key: 1,
          value: v.value,
          "data-key": "name",
          class: "mail-table",
          "row-hover": "",
          pt: { table: { "aria-label": "Images" } },
          onRowClick: L[5] || (L[5] = (f) => ee(f.data))
        }, {
          default: M(() => [
            s(a(me), {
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
            s(a(me), {
              header: "Name",
              "header-class": "mail-col-name",
              "body-class": "mail-col-name"
            }, {
              body: M(({ data: f }) => [
                s(a(D), {
                  link: "",
                  class: "mail-name",
                  label: f.title,
                  onClick: Se((A) => ee(f), ["stop"])
                }, null, 8, ["label", "onClick"]),
                t("span", hr, [
                  t("span", gr, p(f.name), 1),
                  f.asset?.filename ? (l(), i(K, { key: 0 }, [
                    G(" · " + p(f.asset.filename), 1)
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
              body: M(({ data: f }) => [
                t("span", kr, p(X(f)), 1)
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Used by",
              "header-class": "mail-col-used",
              "body-class": "mail-col-used"
            }, {
              body: M(({ data: f }) => [
                t("span", null, p(P(f)), 1)
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Source",
              "header-class": "mail-col-source",
              "body-class": "mail-col-source"
            }, {
              body: M(({ data: f }) => [
                s(Ta, { resource: f }, null, 8, ["resource"])
              ]),
              _: 1
            }),
            s(a(me), {
              header: "Updated",
              "header-class": "mail-col-updated",
              "body-class": "mail-col-updated"
            }, {
              body: M(({ data: f }) => [
                t("span", $r, p(f.state === "original" ? "—" : a(Ga)(f.updated_at)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])) : (l(), i("p", pr, "Nothing matches. Try another name.")),
        k.value ? (l(), i("div", wr, [
          $.value ? (l(), i("span", _r, p($.value), 1)) : C("", !0),
          s(a(D), {
            label: $.value ? "Retry" : "Show more",
            severity: "secondary",
            outlined: "",
            loading: _.value,
            disabled: o.value,
            onClick: R
          }, null, 8, ["label", "loading", "disabled"])
        ])) : C("", !0)
      ], 64)) : C("", !0),
      s(dr, {
        name: r.asset,
        onClose: L[6] || (L[6] = (f) => a(n)({ name: "library", section: "assets" }))
      }, null, 8, ["name"])
    ], 64));
  }
}), Cr = { class: "kx-modal-head-icon" }, Vr = { class: "kx-modal-head-text" }, Sr = { class: "kx-modal-head-title" }, Tr = { class: "kx-modal-head-sub" }, Rr = ["id"], jr = ["disabled", "inert"], Ur = {
  key: 0,
  class: "mail-field"
}, Lr = {
  key: 1,
  class: "mail-field"
}, Ar = ["for"], Ir = { class: "mail-field" }, Er = ["for"], Nr = ["for"], Mr = ["id"], Pr = { class: "mail-field" }, zr = ["for"], Or = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Ne = "\0blank", Dr = /* @__PURE__ */ ie({
  __name: "CreateResource",
  props: {
    visible: { type: Boolean },
    intent: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: y, go: d } = ye(), V = b("message"), v = b(""), k = b(""), x = b(""), o = b(""), w = b(!1), T = b(!1), _ = b(""), S = b(""), j = { title: fe(), reference: fe(), description: fe(), source: fe(), hint: fe() }, $ = ["message", "base", "part"].map((f) => ({ value: f, label: ge[f] })), g = H(() => !!n.intent.from), c = [{ value: Ne, label: "Blank" }], R = H(() => !!v.value);
    function P(f) {
      if (v.value = f ?? "", !f || f === Ne) return;
      const A = y.find(V.value, f);
      A && (o.value = A.description, n.intent.from && (k.value = `${A.title} copy`, w.value = !1));
    }
    Q(() => n.visible, async (f) => {
      if (f)
        if (V.value = n.intent.from?.kind ?? n.intent.kind ?? "message", k.value = x.value = o.value = v.value = "", _.value = S.value = "", w.value = !1, n.intent.from) {
          const A = n.intent.from;
          v.value = A.name;
          try {
            await y.search(A.kind, void 0, [A.name]);
          } catch (h) {
            _.value = te(h, "The resource to copy could not be read.");
          }
          n.visible && P(A.name);
        } else
          v.value = Ne;
    }, { immediate: !0 }), Q(V, () => {
      n.intent.from || (v.value = Ne, o.value = "");
    }), we(() => n.visible), Q(k, (f) => {
      w.value || (x.value = el(f));
    });
    const Y = H(() => V.value === "message" ? "Workflows, automations and agents use this to send the message. It cannot change later." : "Templates use this to include it. It cannot change later.");
    function X() {
      return S.value = "", x.value || (S.value = "Enter a reference."), !S.value;
    }
    async function ee() {
      if (!(T.value || !k.value.trim() || !R.value || !X())) {
        T.value = !0, _.value = "";
        try {
          const f = v.value === Ne ? await se.create(Rs(V.value, x.value, k.value.trim(), o.value.trim())) : await se.copy({
            kind: V.value,
            name: x.value,
            title: k.value.trim(),
            description: o.value.trim(),
            from: { kind: V.value, name: v.value }
          });
          y.patch(f.kind, f.name, ol(f)), u("close"), d({ name: "resource", kind: f.kind, resource: f.name, section: "content" });
        } catch (f) {
          $e(f) === "mail_revision_conflict" ? S.value = `A ${ge[V.value].toLowerCase()} with this reference already exists. Choose another.` : $e(f) === "invalid_mail_resource" ? S.value = al : _.value = te(f, "The resource could not be created.");
        } finally {
          T.value = !1;
        }
      }
    }
    const B = { header: { class: "mail-dialog-header" }, content: { class: "mail-dialog-content" }, footer: { class: "mail-dialog-footer" } }, L = H(() => n.intent.from ? `Duplicate ${y.title(n.intent.from.kind, n.intent.from.name) ?? ""}`.trim() : `New ${ge[V.value].toLowerCase()}`);
    return (f, A) => (l(), O(a(Ve), {
      visible: e.visible,
      modal: "",
      draggable: !1,
      closable: !T.value,
      "close-on-escape": !T.value,
      class: "mail-dialog",
      pt: B,
      "aria-label": L.value,
      "onUpdate:visible": A[6] || (A[6] = (h) => {
        h || u("close");
      })
    }, {
      header: M(() => [
        t("span", Cr, [
          s(a(z), {
            icon: a(be)[V.value],
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        t("span", Vr, [
          t("span", Sr, p(L.value), 1),
          t("span", Tr, p(v.value === Ne ? "It starts empty and opens in the editor." : "It starts as a copy and is yours to change."), 1)
        ])
      ]),
      footer: M(() => [
        s(a(D), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: T.value,
          onClick: A[5] || (A[5] = (h) => u("close"))
        }, null, 8, ["disabled"]),
        s(a(D), {
          label: "Create " + a(ge)[V.value].toLowerCase(),
          type: "submit",
          form: j.hint,
          loading: T.value,
          disabled: !k.value.trim() || !R.value
        }, null, 8, ["label", "form", "loading", "disabled"])
      ]),
      default: M(() => [
        t("form", {
          id: j.hint,
          class: "mail-form",
          onSubmit: Se(ee, ["prevent"])
        }, [
          t("fieldset", {
            class: "mail-fieldset",
            disabled: T.value,
            inert: T.value || void 0
          }, [
            g.value ? C("", !0) : (l(), i("div", Ur, [
              A[7] || (A[7] = t("span", { class: "mail-field-label" }, "Kind", -1)),
              s(a(Ce), {
                modelValue: V.value,
                "onUpdate:modelValue": A[0] || (A[0] = (h) => V.value = h),
                options: a($),
                "option-label": "label",
                "option-value": "value",
                "allow-empty": !1,
                "aria-label": "Kind"
              }, null, 8, ["modelValue", "options"])
            ])),
            g.value ? C("", !0) : (l(), i("div", Lr, [
              t("label", {
                class: "mail-field-label",
                for: j.source
              }, "Start from", 8, Ar),
              s(Ge, {
                "model-value": v.value,
                kind: V.value,
                label: "Start from",
                "input-id": j.source,
                extra: c,
                placeholder: "Choose a resource…",
                "onUpdate:modelValue": P
              }, null, 8, ["model-value", "kind", "input-id"])
            ])),
            t("div", Ir, [
              t("label", {
                class: "mail-field-label",
                for: j.title
              }, "Name", 8, Er),
              s(a(de), {
                id: j.title,
                modelValue: k.value,
                "onUpdate:modelValue": A[1] || (A[1] = (h) => k.value = h),
                autofocus: "",
                required: ""
              }, null, 8, ["id", "modelValue"])
            ]),
            t("div", {
              class: ue(["mail-field", { "mail-field-invalid": S.value }])
            }, [
              t("label", {
                class: "mail-field-label",
                for: j.reference
              }, "Reference", 8, Nr),
              s(a(de), {
                id: j.reference,
                modelValue: x.value,
                "onUpdate:modelValue": A[2] || (A[2] = (h) => x.value = h),
                class: "mail-mono-input",
                invalid: !!S.value,
                "aria-describedby": j.reference + "-hint",
                onInput: A[3] || (A[3] = (h) => w.value = !0)
              }, null, 8, ["id", "modelValue", "invalid", "aria-describedby"]),
              t("small", {
                id: j.reference + "-hint",
                class: ue(S.value ? "mail-field-error" : "mail-field-hint")
              }, p(S.value || Y.value), 11, Mr)
            ], 2),
            t("div", Pr, [
              t("label", {
                class: "mail-field-label",
                for: j.description
              }, "Description", 8, zr),
              s(a(ba), {
                id: j.description,
                modelValue: o.value,
                "onUpdate:modelValue": A[4] || (A[4] = (h) => o.value = h),
                rows: "2",
                "auto-resize": ""
              }, null, 8, ["id", "modelValue"])
            ])
          ], 8, jr),
          _.value ? (l(), i("p", Or, p(_.value), 1)) : C("", !0)
        ], 40, Rr)
      ]),
      _: 1
    }, 8, ["visible", "closable", "close-on-escape", "aria-label"]));
  }
}), qr = { class: "mail-drawer-head" }, Br = { class: "mail-drawer-title" }, Hr = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, Fr = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, Jr = {
  key: 2,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Wr = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, Kr = {
  key: 0,
  class: "kx-notice error mail-failure"
}, Yr = { class: "mail-failure-body" }, Gr = { key: 0 }, Zr = { key: 1 }, Qr = {
  key: 2,
  class: "mail-failure-done",
  role: "status"
}, Xr = {
  key: 3,
  class: "mail-sub"
}, eu = {
  key: 4,
  class: "mail-field-error",
  role: "alert"
}, au = {
  key: 5,
  class: "mail-failure-actions"
}, lu = {
  key: 1,
  class: "kx-notice mail-block",
  role: "status"
}, tu = { class: "mail-facts mail-card" }, su = { key: 2 }, iu = {
  key: 0,
  class: "mail-sub"
}, nu = {
  class: "mail-group",
  "aria-labelledby": "message-history"
}, ou = { class: "mail-timeline" }, ru = { class: "mail-muted" }, uu = { class: "mail-facts" }, du = { class: "mail-mono-block" }, cu = /* @__PURE__ */ ie({
  __name: "MessageDrawer",
  props: {
    messageId: {}
  },
  emits: ["close"],
  setup(e, { emit: r }) {
    const n = e, u = r, { library: y, go: d, capabilities: V, delivery: v } = ye();
    we(() => !!n.messageId);
    const k = b();
    Q(() => !!n.messageId, (h) => {
      h && He(() => k.value?.focus());
    }, { immediate: !0 });
    const x = H(() => {
      const h = o.value?.last_error;
      if (!h) return;
      const m = v.value?.driver && v.value.driver.id === o.value?.driver_id ? v.value.driver.label : "The delivery service";
      return (V.value?.administer_delivery ? Pl(h.code, m) : void 0) ?? { lead: "", next: h.message };
    }), o = ke(), w = b(!1), T = b(!1), _ = b(!1), S = b(""), j = b(""), $ = b(!1), g = b(), c = b(!1), R = _e();
    async function P() {
      const h = n.messageId, m = R();
      if (!h) {
        o.value = void 0;
        return;
      }
      w.value = !0;
      try {
        const U = await ta.get(h);
        if (!m()) return;
        o.value = U, S.value = "", T.value = _.value = !1;
      } catch (U) {
        if (!m()) return;
        o.value = void 0, T.value = ra(U), _.value = Ke(U), S.value = T.value || _.value ? "" : te(U, "This message could not be loaded.");
      } finally {
        m() && (w.value = !1);
      }
    }
    Q(() => n.messageId, (h) => {
      g.value = void 0, j.value = "", c.value = !1, h !== o.value?.message_id && (o.value = void 0), P();
    }, { immediate: !0 }), Le("mail.activity", () => {
      n.messageId && P();
    });
    async function Y() {
      const h = o.value;
      if (!(!h || $.value)) {
        $.value = !0, j.value = "";
        try {
          g.value = await ta.resend(h.message_id);
        } catch (m) {
          j.value = te(m, "The message could not be sent again.");
        } finally {
          $.value = !1;
        }
      }
    }
    async function X() {
      if (o.value)
        try {
          await navigator.clipboard.writeText(window.location.href), c.value = !0;
        } catch {
          c.value = !1;
        }
    }
    const ee = H(() => {
      const h = o.value?.template;
      return h ? V.value?.edit_library ? y.title("message", h) : h : "";
    }), B = H(() => V.value?.edit_library && !!o.value?.template && y.exists("message", o.value.template) === !0), L = H(() => {
      const h = o.value;
      if (!h) return [];
      const m = [{ label: "Accepted for delivery", at: h.created_at }];
      return h.status === "queued" && h.next_attempt_at && m.push({ label: h.attempts ? `Attempt ${h.attempts} did not go through; trying again` : "Next delivery attempt", at: h.next_attempt_at }), h.sent_at ? m.push({ label: h.attempts > 1 ? `Sent after ${h.attempts} attempts` : "Sent", at: h.sent_at }) : h.status === "failed" && h.finished_at && m.push({ label: h.attempts > 1 ? `Failed after ${h.attempts} attempts` : "Failed", at: h.finished_at }), m;
    }), f = H(() => (o.value?.attachments ?? []).map((h) => h.filename || "Attachment")), A = H(() => {
      const h = o.value;
      return h ? [
        { label: "Message ID", value: h.message_id },
        { label: "Delivery service", value: V.value?.administer_delivery ? h.driver_id : void 0 },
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
      "onUpdate:visible": m[6] || (m[6] = (U) => {
        U || u("close");
      })
    }, {
      default: M(() => [
        t("div", {
          ref_key: "drawer",
          ref: k,
          class: "mail-drawer-body",
          tabindex: "-1"
        }, [
          t("header", qr, [
            t("div", Br, [
              o.value ? (l(), O(a(Ue), {
                key: 0,
                severity: a(tl)[o.value.status],
                value: a(ll)[o.value.status],
                class: "kx-tag-sm"
              }, null, 8, ["severity", "value"])) : C("", !0),
              t("h2", null, p(o.value?.subject ?? "Message"), 1)
            ]),
            s(a(D), {
              text: "",
              severity: "secondary",
              disabled: !o.value,
              "aria-label": c.value ? "Link copied" : "Copy link",
              title: c.value ? "Link copied" : "Copy link",
              onClick: X
            }, {
              icon: M(() => [
                s(a(z), {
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
              onClick: m[0] || (m[0] = (U) => u("close"))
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
          w.value && !o.value ? (l(), i("p", Hr, [
            s(a(z), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            m[7] || (m[7] = G("Loading message…", -1))
          ])) : T.value ? (l(), i("p", Fr, [
            s(a(z), {
              icon: "tabler:mail-off",
              "aria-hidden": "true"
            }),
            m[8] || (m[8] = G("This message is no longer in Activity.", -1))
          ])) : _.value ? (l(), i("p", Jr, [
            s(a(z), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            m[9] || (m[9] = G("Ask an administrator to grant you access to mail delivery.", -1))
          ])) : S.value ? (l(), i("div", Wr, [
            t("span", null, p(S.value), 1),
            s(a(D), {
              label: "Retry",
              severity: "secondary",
              outlined: "",
              size: "small",
              onClick: m[1] || (m[1] = (U) => P())
            })
          ])) : C("", !0),
          o.value ? (l(), i(K, { key: 4 }, [
            o.value.status === "failed" ? (l(), i("div", Kr, [
              s(a(z), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              t("div", Yr, [
                m[11] || (m[11] = t("strong", null, "This message was not delivered.", -1)),
                x.value?.lead ? (l(), i("span", Gr, p(x.value.lead), 1)) : C("", !0),
                x.value ? (l(), i("span", Zr, p(x.value.next), 1)) : C("", !0),
                g.value ? (l(), i("p", Qr, [
                  m[10] || (m[10] = G(" Sent again as a new message. ", -1)),
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open the new message",
                    onClick: m[2] || (m[2] = (U) => a(d)({ name: "activity", message: g.value.message_id }))
                  })
                ])) : o.value.can_resend ? C("", !0) : (l(), i("p", Xr, "It cannot be sent again because its content was not kept.")),
                j.value ? (l(), i("p", eu, p(j.value), 1)) : C("", !0),
                g.value ? C("", !0) : (l(), i("div", au, [
                  a(V)?.send && o.value.can_resend ? (l(), O(a(D), {
                    key: 0,
                    label: "Send again",
                    loading: $.value,
                    onClick: Y
                  }, {
                    icon: M(() => [
                      s(a(z), {
                        icon: "tabler:send",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["loading"])) : C("", !0),
                  a(V)?.administer_delivery ? (l(), O(a(D), {
                    key: 1,
                    label: "Open delivery settings",
                    severity: "secondary",
                    outlined: "",
                    onClick: m[3] || (m[3] = (U) => a(fa)(U.currentTarget, "/system/settings/mail"))
                  })) : C("", !0)
                ]))
              ])
            ])) : o.value.status === "queued" ? (l(), i("p", lu, [
              s(a(z), {
                icon: "tabler:clock",
                "aria-hidden": "true"
              }),
              m[12] || (m[12] = G("Waiting to be delivered. ", -1))
            ])) : C("", !0),
            t("dl", tu, [
              m[18] || (m[18] = t("dt", null, "To", -1)),
              t("dd", null, p(o.value.to.join(", ")), 1),
              o.value.cc?.length ? (l(), i(K, { key: 0 }, [
                m[13] || (m[13] = t("dt", null, "Cc", -1)),
                t("dd", null, p(o.value.cc.join(", ")), 1)
              ], 64)) : C("", !0),
              o.value.bcc?.length ? (l(), i(K, { key: 1 }, [
                m[14] || (m[14] = t("dt", null, "Bcc", -1)),
                t("dd", null, p(o.value.bcc.join(", ")), 1)
              ], 64)) : C("", !0),
              o.value.reply_to ? (l(), i(K, { key: 2 }, [
                m[15] || (m[15] = t("dt", null, "Reply-to", -1)),
                t("dd", null, p(o.value.reply_to), 1)
              ], 64)) : C("", !0),
              m[19] || (m[19] = t("dt", null, "Template", -1)),
              t("dd", null, [
                ee.value === void 0 ? (l(), O(a(ze), {
                  key: 0,
                  width: "8rem",
                  height: "1rem"
                })) : B.value ? (l(), O(a(D), {
                  key: 1,
                  link: "",
                  size: "small",
                  class: "mail-inline-link",
                  label: ee.value,
                  onClick: m[4] || (m[4] = (U) => a(d)({ name: "resource", kind: "message", resource: o.value.template, section: "content" }))
                }, null, 8, ["label"])) : (l(), i("span", su, p(ee.value || "Written directly"), 1))
              ]),
              m[20] || (m[20] = t("dt", null, "Sent by", -1)),
              t("dd", null, [
                G(p(a(Te)(o.value.sender_label, o.value.sender)), 1),
                o.value.origin ? (l(), i("span", iu, p(a(oa)(o.value.origin)), 1)) : C("", !0)
              ]),
              f.value.length ? (l(), i(K, { key: 3 }, [
                m[16] || (m[16] = t("dt", null, "Attachments", -1)),
                t("dd", null, p(f.value.join(", ")), 1)
              ], 64)) : C("", !0),
              o.value.resend_of ? (l(), i(K, { key: 4 }, [
                m[17] || (m[17] = t("dt", null, "Sent again from", -1)),
                t("dd", null, [
                  s(a(D), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "The original message",
                    onClick: m[5] || (m[5] = (U) => a(d)({ name: "activity", message: o.value.resend_of }))
                  })
                ])
              ], 64)) : C("", !0)
            ]),
            t("section", nu, [
              m[21] || (m[21] = t("h3", {
                id: "message-history",
                class: "mail-label"
              }, "History", -1)),
              t("ol", ou, [
                (l(!0), i(K, null, ce(L.value, (U) => (l(), i("li", {
                  key: U.label
                }, [
                  t("span", null, p(U.label), 1),
                  t("span", ru, p(a(Ye)(U.at)), 1)
                ]))), 128))
              ])
            ]),
            A.value.length ? (l(), O(Za, {
              key: 2,
              label: "Technical details"
            }, {
              default: M(() => [
                t("dl", uu, [
                  (l(!0), i(K, null, ce(A.value, (U) => (l(), i(K, {
                    key: U.label
                  }, [
                    t("dt", null, p(U.label), 1),
                    t("dd", du, p(U.value), 1)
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
}), vu = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, mu = {
  key: 0,
  class: "kx-notice error mail-block",
  role: "status"
}, fu = { class: "mail-health-text" }, bu = { class: "mail-toolbar" }, yu = {
  key: 1,
  class: "mail-count",
  role: "status"
}, pu = {
  key: 1,
  class: "mail-muted mail-search-window",
  role: "status"
}, hu = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, gu = {
  key: 3,
  class: "kx-err mail-error",
  role: "alert"
}, ku = {
  key: 4,
  class: "kx-loading",
  role: "status"
}, $u = {
  key: 0,
  class: "mail-muted mail-nomatch",
  role: "status"
}, wu = { class: "mail-sub" }, _u = {
  key: 0,
  class: "mail-sub"
}, xu = { class: "mail-muted" }, Cu = {
  key: 2,
  class: "mail-more"
}, Vu = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, Su = /* @__PURE__ */ ie({
  __name: "ActivityPage",
  props: {
    message: {},
    template: {}
  },
  setup(e) {
    const r = e, { library: n, go: u, capabilities: y } = ye(), d = b("all"), V = b(r.template ?? null), v = b(30), k = b(""), x = b("");
    let o;
    Q(k, (E) => {
      clearTimeout(o), o = setTimeout(() => {
        x.value = E.trim();
      }, 250);
    }), Q(() => r.template, (E) => {
      E !== void 0 && (V.value = E);
    });
    const w = [
      { label: "All", value: "all" },
      { label: "Pending", value: "queued" },
      { label: "Sent", value: "sent" },
      { label: "Failed", value: "failed" }
    ], T = [{ label: "Last 24 hours", value: 1 }, { label: "Last 7 days", value: 7 }, { label: "Last 30 days", value: 30 }], _ = ke([]), S = b(), j = b(!0), $ = b(!1), g = b(!1), c = b(!1), R = b(""), P = b(""), Y = b(""), X = _e();
    function ee(E) {
      return {
        status: d.value === "all" ? void 0 : d.value,
        message: V.value || void 0,
        since: Date.now() - v.value * 24 * 60 * 60 * 1e3,
        q: x.value || void 0,
        cursor: E
      };
    }
    async function B(E = !1) {
      const q = X();
      j.value = !0;
      try {
        const I = await ta.list(ee());
        if (!q()) return;
        _.value = I.items, S.value = I.next_cursor, f.value = I.total, A.value = !!I.total_is_lower_bound, h.value = I.failed_today ?? 0, R.value = P.value = Y.value = "", c.value = !1, $.value = !0;
      } catch (I) {
        if (!q()) return;
        c.value = Ke(I);
        const J = c.value ? "" : te(I, "Activity could not be loaded.");
        E && $.value && !c.value ? Y.value = J : R.value = J;
      } finally {
        q() && (j.value = !1);
      }
    }
    async function L() {
      if (j.value || !S.value || g.value) return;
      const E = X();
      g.value = !0, P.value = "";
      try {
        const q = await ta.list(ee(S.value));
        if (!E()) return;
        const I = new Set(_.value.map((J) => J.message_id));
        _.value = [..._.value, ...q.items.filter((J) => !I.has(J.message_id))], S.value = q.next_cursor;
      } catch (q) {
        E() && (P.value = te(q, "More activity could not be loaded."));
      } finally {
        g.value = !1;
      }
    }
    const f = b(), A = b(!1), h = b(0);
    Q([d, V, v, x], () => {
      B();
    }), We(() => B($.value)), Le("mail.activity", () => {
      B($.value);
    });
    const m = H(() => {
      const E = f.value ?? _.value.length;
      return A.value ? `${E.toLocaleString()}+ messages` : he(E, "message");
    }), U = H(() => A.value && !!x.value), ae = H(() => h.value ? `${he(h.value, "message")} failed today.` : "");
    function ne(E) {
      return E ? y.value?.edit_library ? n.title("message", E) : E : "—";
    }
    function le(E) {
      u({ name: "activity", message: E.message_id });
    }
    function N() {
      u({ name: "activity", template: V.value || void 0 });
    }
    return (E, q) => (l(), i(K, null, [
      s(na, {
        title: "Activity",
        description: "Every email sent from this workspace in the last 30 days."
      }),
      c.value ? (l(), i("p", vu, [
        s(a(z), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        q[8] || (q[8] = G("Ask an administrator to grant you access to mail delivery. ", -1))
      ])) : (l(), i(K, { key: 1 }, [
        ae.value ? (l(), i("p", mu, [
          s(a(z), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          t("span", fu, [
            t("strong", null, p(ae.value), 1),
            G(" " + p(d.value === "failed" ? "" : "Open one to see why, then send it again."), 1)
          ]),
          d.value !== "failed" ? (l(), O(a(D), {
            key: 0,
            label: "Show failed",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: q[0] || (q[0] = (I) => d.value = "failed")
          })) : C("", !0)
        ])) : C("", !0),
        t("div", bu, [
          s(a(Ce), {
            modelValue: d.value,
            "onUpdate:modelValue": q[1] || (q[1] = (I) => d.value = I),
            options: w,
            "option-label": "label",
            "option-value": "value",
            "allow-empty": !1,
            "aria-label": "Status"
          }, null, 8, ["modelValue"]),
          a(y)?.edit_library ? (l(), O(Ge, {
            key: 0,
            modelValue: V.value,
            "onUpdate:modelValue": q[2] || (q[2] = (I) => V.value = I),
            kind: "message",
            label: "Message",
            class: "mail-filter",
            placeholder: "All messages",
            "show-clear": ""
          }, null, 8, ["modelValue"])) : C("", !0),
          s(a(Fe), {
            modelValue: v.value,
            "onUpdate:modelValue": q[3] || (q[3] = (I) => v.value = I),
            options: T,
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
              s(a(de), {
                modelValue: k.value,
                "onUpdate:modelValue": q[4] || (q[4] = (I) => k.value = I),
                fluid: "",
                type: "search",
                maxlength: "256",
                "aria-label": "Search subject or recipient",
                placeholder: "Search subject or recipient…"
              }, null, 8, ["modelValue"])
            ]),
            _: 1
          }),
          $.value ? (l(), i("span", yu, p(m.value), 1)) : C("", !0)
        ]),
        U.value ? (l(), i("p", pu, " Search looks through the newest 10,000 messages that match the other filters. Narrow the period or the message to search further back. ")) : C("", !0),
        R.value ? (l(), i("div", hu, [
          t("span", null, p(R.value), 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: q[5] || (q[5] = (I) => B())
          })
        ])) : C("", !0),
        Y.value ? (l(), i("div", gu, [
          t("span", null, p(Y.value) + " The list shows what was loaded before.", 1),
          s(a(D), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            size: "small",
            onClick: q[6] || (q[6] = (I) => B(!0))
          })
        ])) : j.value && !$.value ? (l(), i("p", ku, [
          s(a(z), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          q[9] || (q[9] = G("Loading activity…", -1))
        ])) : $.value ? (l(), i(K, { key: 5 }, [
          _.value.length ? (l(), O(a(_a), {
            key: 1,
            value: _.value,
            "data-key": "message_id",
            class: "mail-table",
            "row-hover": "",
            pt: { table: { "aria-label": "Sent messages" } },
            onRowClick: q[7] || (q[7] = (I) => le(I.data))
          }, {
            default: M(() => [
              s(a(me), {
                header: "Status",
                "header-class": "mail-col-status",
                "body-class": "mail-col-status"
              }, {
                body: M(({ data: I }) => [
                  s(a(Ue), {
                    severity: a(tl)[I.status],
                    value: a(ll)[I.status],
                    class: "kx-tag-sm"
                  }, null, 8, ["severity", "value"])
                ]),
                _: 1
              }),
              s(a(me), { header: "Message" }, {
                body: M(({ data: I }) => [
                  s(a(D), {
                    link: "",
                    class: "mail-name",
                    label: I.subject,
                    onClick: Se((J) => le(I), ["stop"])
                  }, null, 8, ["label", "onClick"]),
                  t("span", wu, p(a(zl)(I.to)), 1)
                ]),
                _: 1
              }),
              s(a(me), { header: "Template" }, {
                body: M(({ data: I }) => [
                  ne(I.template) === void 0 ? (l(), O(a(ze), {
                    key: 0,
                    width: "8rem",
                    height: "1rem"
                  })) : (l(), i(K, { key: 1 }, [
                    G(p(ne(I.template)), 1)
                  ], 64))
                ]),
                _: 1
              }),
              s(a(me), { header: "Sent by" }, {
                body: M(({ data: I }) => [
                  t("span", null, p(a(Te)(I.sender_label, I.sender)), 1),
                  I.origin ? (l(), i("span", _u, p(a(oa)(I.origin)), 1)) : C("", !0)
                ]),
                _: 1
              }),
              s(a(me), {
                header: "When",
                "header-class": "mail-col-when",
                "body-class": "mail-col-when"
              }, {
                body: M(({ data: I }) => [
                  t("span", xu, p(a(Ol)(I.created_at)), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["value"])) : (l(), i("p", $u, p(x.value ? "Nothing matches. Try another subject or recipient." : "No email was sent in this period."), 1)),
          S.value ? (l(), i("div", Cu, [
            P.value ? (l(), i("span", Vu, p(P.value), 1)) : C("", !0),
            s(a(D), {
              label: P.value ? "Retry" : "Show more",
              severity: "secondary",
              outlined: "",
              loading: g.value,
              disabled: j.value,
              onClick: L
            }, null, 8, ["label", "loading", "disabled"])
          ])) : C("", !0)
        ], 64)) : C("", !0)
      ], 64)),
      s(cu, {
        "message-id": e.message,
        onClose: N
      }, null, 8, ["message-id"])
    ], 64));
  }
}), Tu = { class: "kx-shell kx-settings-shell mail-admin" }, Ru = { class: "kx-main" }, ju = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Uu = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Lu = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Au = /* @__PURE__ */ ie({
  __name: "MailAdmin",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(e, { emit: r }) {
    const n = e, u = r, y = ke(qa(n.route ?? "")), d = H(() => y.value), V = b(!1);
    Q(V, (N) => u("dirty-change", N), { flush: "sync" });
    let v = !1;
    async function k() {
      if (!V.value) return !0;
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
    function x(N, E) {
      return N.name === "resource" && E.name === "resource" && N.kind === E.kind && N.resource === E.resource;
    }
    async function o(N) {
      const E = Ie(N);
      !x(d.value, N) && !await k() || (x(d.value, N) || (V.value = !1), y.value = N, n.route !== void 0 && E !== n.route && u("navigate", E));
    }
    Q(() => n.route, async (N, E) => {
      if (N === void 0) return;
      const q = qa(N);
      if (Ie(q) !== Ie(y.value)) {
        if (!x(y.value, q) && V.value) {
          if (!await k()) {
            E !== void 0 && n.route === N && u("navigate", Ie(y.value));
            return;
          }
          V.value = !1;
        }
        n.route === N && (y.value = q);
      }
    });
    const w = ft(), { lookupError: T } = w, _ = b(), S = b(), j = b(""), $ = _e();
    async function g() {
      const N = $();
      j.value = "";
      try {
        const E = await Dl.capabilities();
        if (!N()) return;
        if (_.value = E, !E.administer_delivery) {
          S.value = void 0;
          return;
        }
        const q = await ql.status();
        N() && (S.value = q);
      } catch (E) {
        N() && (j.value = te(E, "Mail access and delivery settings could not be loaded."));
      }
    }
    We(async () => {
      w.refresh(), await g();
    });
    const c = b(!1), R = b(!1), P = b({});
    function Y(N) {
      P.value = N, c.value = !0;
    }
    Ul(il, {
      library: w,
      capabilities: _,
      delivery: S,
      go: (N) => {
        o(N);
      },
      create: Y,
      upload: () => {
        R.value = !0;
      },
      setDirty: (N) => {
        V.value = N;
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
    }, ee = {
      content: (N) => be[N],
      variables: () => "tabler:variable",
      "used-by": () => "tabler:link",
      history: () => "tabler:history"
    }, B = H(() => _.value?.edit_library === !0), L = H(() => B.value || nl(_.value)), f = H(() => _.value?.administer_delivery === !0);
    Q([d, B, L, f], ([N, E, q, I]) => {
      E || I && N.name === "activity" || (q && (N.name !== "library" || N.section !== "all") ? o({ name: "library", section: "all" }) : !q && I && o({ name: "activity" }));
    });
    const A = H(() => [
      ...B.value ? [{ heading: "Library", items: [
        { value: "messages", label: "Messages", icon: be.message },
        { value: "bases", label: "Base templates", icon: be.base },
        { value: "parts", label: "Parts", icon: be.part },
        { value: "assets", label: "Images", icon: be.asset }
      ] }] : [],
      ...f.value ? [{ heading: "Delivery", items: [{ value: "activity", label: "Activity", icon: "tabler:activity" }] }] : []
    ]), h = { value: "all", label: "All resources", icon: "tabler:table" }, m = b("");
    Q(() => Ie(d.value), () => {
      m.value = "";
    });
    const U = H(() => {
      const N = d.value;
      if (!(!B.value || N.name !== "resource"))
        return {
          leading: { value: "all", label: "All " + $a[N.kind].toLowerCase(), icon: "tabler:table" },
          groups: [{ heading: m.value || " ", items: ul(N.kind).map((E) => ({
            value: E,
            label: X[E](N.kind),
            icon: ee[E](N.kind)
          })) }]
        };
    }), ae = H(() => {
      const N = d.value;
      return N.name === "resource" ? N.section : N.name === "activity" ? "activity" : N.section;
    });
    function ne(N) {
      const E = d.value;
      if (E.name === "resource") {
        o(N === "all" ? { name: "library", section: ha(E.kind) } : { ...E, section: N });
        return;
      }
      o(N === "activity" ? { name: "activity" } : { name: "library", section: N });
    }
    const le = b();
    return Q(() => Ie(d.value), () => {
      le.value?.scrollTo({ top: 0 });
    }), (N, E) => (l(), i("main", Tu, [
      s(it, {
        label: "Mail sections",
        title: "Mail",
        value: ae.value,
        groups: U.value ? U.value.groups : A.value,
        "leading-item": U.value?.leading ?? (L.value ? h : void 0),
        "onUpdate:value": ne
      }, null, 8, ["value", "groups", "leading-item"]),
      t("div", Ru, [
        t("div", {
          ref_key: "main",
          ref: le,
          class: ue(["kx-main-scroll mail-main", { "mail-main-wide": d.value.name === "resource" && d.value.section === "content" }])
        }, [
          j.value ? (l(), i("p", ju, p(j.value), 1)) : C("", !0),
          a(T) ? (l(), i("p", Uu, p(a(T)), 1)) : C("", !0),
          d.value.name === "activity" ? (l(), i(K, { key: 2 }, [
            f.value ? (l(), O(Su, {
              key: 0,
              message: d.value.message,
              template: d.value.template
            }, null, 8, ["message", "template"])) : _.value ? (l(), i("p", Lu, "Ask an administrator to grant you access to mail delivery.")) : C("", !0)
          ], 64)) : L.value && !B.value ? (l(), O(Fa, {
            key: 3,
            section: "all"
          })) : L.value ? (l(), i(K, { key: 4 }, [
            d.value.name === "resource" ? (l(), O(mo, {
              key: d.value.kind + "/" + d.value.resource,
              kind: d.value.kind,
              name: d.value.resource,
              section: d.value.section
            }, null, 8, ["kind", "name", "section"])) : d.value.section === "assets" ? (l(), O(xr, {
              key: 1,
              asset: d.value.asset
            }, null, 8, ["asset"])) : (l(), O(Fa, {
              key: 2,
              section: d.value.section
            }, null, 8, ["section"]))
          ], 64)) : C("", !0)
        ], 2)
      ]),
      B.value ? (l(), i(K, { key: 0 }, [
        s(Dr, {
          visible: c.value,
          intent: P.value,
          onClose: E[0] || (E[0] = (q) => c.value = !1)
        }, null, 8, ["visible", "intent"]),
        s(ml, {
          visible: R.value,
          onClose: E[1] || (E[1] = (q) => R.value = !1)
        }, null, 8, ["visible"])
      ], 64)) : C("", !0)
    ]));
  }
}), Iu = /* @__PURE__ */ ie({
  __name: "MailAdminRoot",
  setup(e) {
    const r = wl(), n = _l();
    return (u, y) => (l(), O(Au, {
      route: a(r).route,
      onNavigate: y[0] || (y[0] = (d) => a(n)("navigate", { route: d })),
      onDirtyChange: y[1] || (y[1] = (d) => a(n)("dirty-change", { dirty: d }))
    }, null, 8, ["route"]));
  }
}), sd = { rootComponent: Iu, plugins: [xl] };
export {
  sd as config
};
