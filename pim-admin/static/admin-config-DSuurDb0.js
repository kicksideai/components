import { u as be, a as ke, b as Ce, P as he } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as K, openBlock as u, createElementBlock as x, createElementVNode as m, normalizeClass as J, createVNode as d, unref as i, toDisplayString as P, renderSlot as _e, createTextVNode as V, createCommentVNode as k, createBlock as _, createSlots as ie, withCtx as y, ref as r, watch as O, withModifiers as se, useId as xe, computed as $e, onUnmounted as Se, Fragment as we, renderList as Ie, nextTick as ne } from "vue";
import { on as Te, host as oe } from "@wippy-fe/proxy";
import { _ as Ve, a as Ae, b as re, p as ue, c as ce, d as Re, e as je, r as De } from "./NativeDialog.vue_vue_type_script_setup_true_lang-Cq9w1-rE.js";
import S from "primevue/button";
import Ne from "primevue/iconfield";
import Ue from "primevue/inputicon";
import de from "primevue/inputtext";
import { Icon as A } from "@iconify/vue";
function E(n) {
  return !!n && typeof n == "object" && !Array.isArray(n);
}
function Be(n, p) {
  return n;
}
function Le(n, p, f) {
  const s = E(n) ? n : {}, c = [
    s,
    E(s.data) ? s.data : null,
    E(s.payload) ? s.payload : null,
    E(s.detail) ? s.detail : null
  ].filter(Boolean);
  for (const l of c) {
    if (l.event !== "component.meta.changed" && l.event !== "component.deleting" && l.event !== "component.deleted") continue;
    const g = String(l.component_id || ""), $ = String(s.topic || l.topic || "");
    if (!g && (!$.startsWith("component.") || $ === "component.")) continue;
    const C = g || p || $.slice(10);
    return l.event === "component.deleting" && typeof l.deletion_job_id == "string" && l.deletion_job_id ? { event: l.event, component_id: C, deletion_job_id: l.deletion_job_id } : l.event !== "component.meta.changed" ? { event: l.event, component_id: C } : {
      event: "component.meta.changed",
      component_id: C,
      meta: Be(E(l.meta) ? l.meta : {}),
      deleted: Array.isArray(l.deleted) ? l.deleted.map(String) : []
    };
  }
  return null;
}
function qe(n, p, f) {
  const s = Le(n, p);
  return s?.event === "component.meta.changed" ? s : null;
}
const Ee = ["role"], Pe = { class: "kx-empty-title" }, Me = {
  key: 0,
  class: "kx-empty-sub"
}, Fe = /* @__PURE__ */ K({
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
  setup(n) {
    return (p, f) => (u(), x("div", {
      class: "kx-empty",
      role: n.tone === "error" ? "alert" : void 0
    }, [
      m("div", {
        class: J(["kx-empty-ico", n.tone])
      }, [
        d(i(A), {
          icon: n.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      m("div", Pe, P(n.title), 1),
      n.hint || p.$slots.hint ? (u(), x("p", Me, [
        _e(p.$slots, "hint", {}, () => [
          V(P(n.hint), 1)
        ])
      ])) : k("", !0),
      n.cta ? (u(), _(i(S), {
        key: 1,
        label: n.cta,
        onClick: f[0] || (f[0] = (s) => p.$emit("cta"))
      }, ie({ _: 2 }, [
        n.ctaIcon ? {
          name: "icon",
          fn: y(({ class: s }) => [
            d(i(A), {
              icon: n.ctaIcon,
              class: J(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : k("", !0)
    ], 8, Ee));
  }
}), ze = { class: "pim-stack" }, Oe = { class: "dialog-actions" }, Ke = /* @__PURE__ */ K({
  __name: "CreateCatalog",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "created"],
  setup(n, { emit: p }) {
    const f = n, s = p, c = r(""), l = r(), g = r(!1);
    let $;
    O(() => f.visible, (w) => {
      if (w) {
        const e = crypto.getRandomValues(new Uint32Array(4));
        $ = Array.from(e, (h) => h.toString(16).padStart(8, "0")).join("");
      }
    }, { immediate: !0 });
    async function C() {
      const w = c.value.trim();
      if (!(!w || g.value)) {
        g.value = !0, l.value = void 0;
        try {
          const e = await ue.createCatalog(w, $);
          c.value = "", s("close"), s("created", e.catalog_id);
        } catch (e) {
          l.value = ce(e, "Could not create the catalog.");
        } finally {
          g.value = !1;
        }
      }
    }
    return (w, e) => (u(), _(Ve, {
      visible: n.visible,
      label: "Create catalog",
      busy: g.value,
      onClose: e[2] || (e[2] = (h) => s("close"))
    }, {
      default: y(() => [
        m("form", {
          class: "dialog-box",
          onSubmit: se(C, ["prevent"])
        }, [
          e[7] || (e[7] = m("h2", null, "Create catalog", -1)),
          e[8] || (e[8] = m("p", { class: "muted" }, "After creating it, set up the product families and fields it needs.", -1)),
          m("label", ze, [
            e[3] || (e[3] = m("span", { class: "small muted" }, "Catalog name", -1)),
            d(i(de), {
              modelValue: c.value,
              "onUpdate:modelValue": e[0] || (e[0] = (h) => c.value = h),
              autofocus: "",
              placeholder: "For example, Outdoor equipment"
            }, null, 8, ["modelValue"])
          ]),
          d(Ae, {
            class: "small pim-ia-disclosure",
            label: "Catalog pack technical details"
          }, {
            default: y(() => [...e[4] || (e[4] = [
              m("p", null, [
                V("To create a catalog with a UI app preset, pass the catalog pack registry ID as "),
                m("code", null, "pack"),
                V(" to "),
                m("code", null, "PIMCatalogCreate"),
                V(".")
              ], -1)
            ])]),
            _: 1
          }),
          l.value ? (u(), _(re, {
            key: 0,
            error: l.value
          }, null, 8, ["error"])) : k("", !0),
          m("div", Oe, [
            d(i(S), {
              severity: "secondary",
              outlined: "",
              disabled: g.value,
              onClick: e[1] || (e[1] = (h) => s("close"))
            }, {
              default: y(() => [
                d(i(A), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                e[5] || (e[5] = V(" Cancel", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            d(i(S), {
              type: "submit",
              disabled: g.value || !c.value.trim(),
              loading: g.value
            }, {
              default: y(() => [...e[6] || (e[6] = [
                V("Create catalog", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "loading"])
          ])
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "busy"]));
  }
}), Ge = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, He = ["aria-describedby", "aria-current", "onClick"], We = { class: "picker-name" }, Je = ["id"], Qe = {
  key: 3,
  class: "picker-message",
  role: "status"
}, Xe = ["route", "catalog-id", "focus-back"], Ye = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Ze = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, et = /* @__PURE__ */ K({
  __name: "AdminApp",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(n, { emit: p }) {
    const f = n, s = p, c = r(!1), l = r(!1), g = r(!1), $ = r(!1), C = r(!1), w = r(!1), e = r(""), h = r(""), Q = r(), X = r(), G = r();
    let R = !0;
    async function Y() {
      l.value = !0;
      try {
        c.value = await je("kickside-pim-catalog-settings");
      } finally {
        l.value = !1;
      }
    }
    Y();
    async function ve(a) {
      g.value = !1, H(a), L.value && (D.value = "", await ne()), await q();
    }
    const M = r("");
    O(C, (a) => s("dirty-change", a), { flush: "sync" });
    function Z(a) {
      f.route !== void 0 && a !== f.route && s("navigate", a);
    }
    function ee(a) {
      const t = e.value;
      !t || f.route === void 0 || (M.value = a, Z(a ? encodeURIComponent(t) + "/" + a : encodeURIComponent(t)));
    }
    function H(a, t = !0) {
      R = !1, w.value = t, t && Q.value?.focus({ preventScroll: !0 }), h.value = e.value = a, ee("overview");
    }
    O(() => f.route, (a) => {
      if (a === void 0) return;
      const [t, ...o] = a.split("/");
      let v;
      try {
        v = decodeURIComponent(t ?? "");
      } catch {
        return;
      }
      v && (R = !1), v !== e.value && (e.value = v, v && (h.value = v), w.value = !1, C.value = !1), M.value = o.join("/");
    }, { immediate: !0 });
    async function me() {
      if ($.value) return !1;
      if (!C.value) return !0;
      $.value = !0;
      try {
        return await oe.confirm({ header: "Discard unsaved changes?", message: "Leaving these settings will discard unsaved catalog and plugin changes.", acceptLabel: "Discard changes", rejectLabel: "Keep editing" });
      } finally {
        $.value = !1;
      }
    }
    async function te() {
      return await me() ? (C.value = !1, e.value = "", M.value = "", Z(""), await ne(), (X.value?.querySelector('[aria-current="true"]') ?? G.value?.querySelector("input"))?.focus(), !0) : !1;
    }
    function fe() {
      R = !1, g.value = !0;
    }
    const ae = xe(), b = r(), F = r(), j = r(!1), W = r(!1);
    function ge(a) {
      C.value = a.detail.dirty;
    }
    const D = r(""), L = $e(() => D.value.trim()), T = r(!0), I = r(), N = r(), U = De();
    let z;
    async function q(a, t = L.value || void 0) {
      if (a != null && T.value) return;
      clearTimeout(z);
      const o = U.begin();
      T.value = !0, I.value = void 0;
      try {
        const v = await ue.listCatalogs(a, t);
        if (!U.current(o)) return;
        j.value = v.can_create_catalog === !0, W.value = v.can_manage_defaults === !0;
        const le = v.catalogs.filter((B) => B.access.admin);
        if (b.value = a == null ? le : [...b.value ?? [], ...le], N.value = v.after, !t && N.value == null && (F.value = b.value.length, h.value && !b.value.some((B) => B.catalog_id === h.value) && (h.value = e.value = "", C.value = !1), R)) {
          R = !1;
          const B = b.value[0];
          b.value.length === 1 && B && H(B.catalog_id, !1);
        }
      } catch (v) {
        U.current(o) && (I.value = { error: ce(v, "Could not load catalogs."), after: a, text: t });
      } finally {
        U.current(o) && (T.value = !1);
      }
    }
    function pe() {
      const a = I.value;
      a && q(a.after, a.text);
    }
    O(L, () => {
      R = !1, U.begin(), clearTimeout(z), b.value = void 0, N.value = void 0, T.value = !0, I.value = void 0, z = setTimeout(() => {
        q();
      }, 250);
    });
    const ye = Te("component.meta.changed", (a) => {
      const t = qe(a);
      if (!t) return;
      const o = b.value?.find((v) => v.catalog_id === t.component_id);
      o && (typeof t.meta.title == "string" && (o.title = t.meta.title.trim() || "Catalog"), t.deleted.includes("title") && (o.title = "Catalog"));
    });
    return be(q), Se(() => {
      ye(), clearTimeout(z), U.begin();
    }), (a, t) => (u(), x("main", {
      class: J(["kx-shell kx-settings-shell pim-system", { "pim-catalog-selected": e.value && c.value }])
    }, [
      !e.value || !c.value ? (u(), _(Re, {
        key: 0,
        settings: "",
        class: "pim-catalog-picker",
        title: "Catalogs",
        count: F.value ?? b.value?.length
      }, ie({
        toolbar: y(() => [
          m("div", {
            ref_key: "searchField",
            ref: G,
            class: "picker-search"
          }, [
            d(i(Ne), null, {
              default: y(() => [
                d(i(Ue), null, {
                  default: y(() => [
                    d(i(A), {
                      icon: "tabler:search",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                d(i(de), {
                  type: "search",
                  modelValue: D.value,
                  "onUpdate:modelValue": t[1] || (t[1] = (o) => D.value = o),
                  class: "picker-search-input",
                  "aria-label": "Search catalogs",
                  placeholder: "Search catalogs…"
                }, null, 8, ["modelValue"]),
                D.value ? (u(), _(i(S), {
                  key: 0,
                  type: "button",
                  text: "",
                  severity: "secondary",
                  class: "picker-search-clear",
                  "aria-label": "Clear search",
                  onClick: t[2] || (t[2] = (o) => {
                    D.value = "", G.value?.querySelector("input")?.focus();
                  })
                }, {
                  icon: y(() => [
                    d(i(A), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : k("", !0)
              ]),
              _: 1
            })
          ], 512)
        ]),
        default: y(() => [
          I.value ? (u(), _(re, {
            key: 0,
            error: I.value.error
          }, {
            default: y(() => [
              d(i(S), {
                label: "Retry",
                type: "button",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: pe
              })
            ]),
            _: 1
          }, 8, ["error"])) : T.value ? (u(), x("p", Ge, P(L.value ? "Searching catalogs…" : "Loading catalogs…"), 1)) : k("", !0),
          b.value?.length ? (u(), x("ul", {
            key: 2,
            ref_key: "list",
            ref: X,
            class: "picker-list"
          }, [
            (u(!0), x(we, null, Ie(b.value, (o) => (u(), x("li", {
              key: o.catalog_id
            }, [
              m("button", {
                type: "button",
                class: "picker-row pim-catalog-row",
                "aria-describedby": i(ae) + "-" + o.catalog_id,
                "aria-current": h.value === o.catalog_id ? "true" : void 0,
                onClick: (v) => H(o.catalog_id)
              }, [
                m("span", We, P(o.title || "Untitled catalog"), 1),
                m("span", {
                  id: i(ae) + "-" + o.catalog_id,
                  class: "picker-row-description"
                }, P(typeof o.product_count == "number" ? o.product_count + (o.product_count === 1 ? " product" : " products") : "Product count unavailable"), 9, Je)
              ], 8, He)
            ]))), 128))
          ], 512)) : k("", !0),
          !I.value && !T.value && L.value && !b.value?.length && N.value == null ? (u(), x("p", Qe, "No catalogs match. Try another name.")) : k("", !0),
          N.value != null ? (u(), _(i(S), {
            key: 4,
            label: "Load more catalogs",
            type: "button",
            disabled: T.value || !!I.value,
            onClick: t[3] || (t[3] = (o) => q(N.value)),
            severity: "secondary",
            outlined: "",
            size: "small"
          }, null, 8, ["disabled"])) : k("", !0)
        ]),
        _: 2
      }, [
        j.value || W.value ? {
          name: "actions",
          fn: y(() => [
            j.value ? (u(), _(i(S), {
              key: 0,
              type: "button",
              text: "",
              "aria-label": "Create catalog",
              title: "Create catalog",
              onClick: fe
            }, {
              icon: y(() => [
                d(i(A), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })) : k("", !0),
            W.value ? (u(), _(i(S), {
              key: 1,
              type: "button",
              text: "",
              "aria-label": "Application defaults",
              title: "Application defaults",
              onClick: t[0] || (t[0] = (o) => i(oe).navigate("/system/settings"))
            }, {
              icon: y(() => [
                d(i(A), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })) : k("", !0)
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])) : k("", !0),
      m("section", {
        ref_key: "detail",
        ref: Q,
        class: "pim-system-main",
        "aria-label": "Catalog settings detail",
        tabindex: "-1"
      }, [
        e.value && c.value ? (u(), x("kickside-pim-catalog-settings", {
          route: f.route === void 0 ? void 0 : M.value,
          onNavigate: t[4] || (t[4] = se((o) => ee(o.detail.route), ["stop"])),
          key: e.value,
          "catalog-id": e.value,
          embedded: "true",
          "focus-back": String(w.value),
          onOpenCatalogPicker: te,
          onDirtyChange: ge
        }, null, 40, Xe)) : e.value && l.value ? (u(), x("p", Ye, "Loading catalog settings…")) : e.value ? (u(), x("p", Ze, [
          t[6] || (t[6] = V("Catalog settings are unavailable.", -1)),
          d(i(S), {
            label: "Back to catalogs",
            severity: "secondary",
            text: "",
            onClick: te
          }),
          d(i(S), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            onClick: Y
          })
        ])) : b.value && !I.value ? (u(), _(Fe, {
          key: 3,
          icon: "tabler:adjustments",
          title: F.value === 0 ? j.value ? "No catalogs yet" : "No catalogs available to administer" : "Choose a catalog",
          hint: F.value === 0 ? j.value ? "Create a catalog to set up families, fields, channels and access." : void 0 : "Select a catalog to manage its families, fields, channels and access."
        }, null, 8, ["title", "hint"])) : k("", !0)
      ], 512),
      j.value ? (u(), _(Ke, {
        key: 1,
        visible: g.value,
        onClose: t[5] || (t[5] = (o) => g.value = !1),
        onCreated: ve
      }, null, 8, ["visible"])) : k("", !0)
    ], 2));
  }
}), tt = /* @__PURE__ */ K({
  __name: "AdminRoot",
  setup(n) {
    const p = ke(), f = Ce();
    return (s, c) => (u(), _(et, {
      route: i(p).route,
      onNavigate: c[0] || (c[0] = (l) => i(f)("navigate", { route: l })),
      onDirtyChange: c[1] || (c[1] = (l) => i(f)("dirty-change", { dirty: l }))
    }, null, 8, ["route"]));
  }
}), dt = { rootComponent: tt, plugins: [he] };
export {
  dt as config
};
