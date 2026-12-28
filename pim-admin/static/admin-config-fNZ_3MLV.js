import { u as he, a as Ce, b as $e, P as Se } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as oe, openBlock as u, createElementBlock as y, createElementVNode as f, normalizeClass as se, createVNode as p, unref as l, toDisplayString as N, renderSlot as xe, createTextVNode as ee, createCommentVNode as m, createBlock as V, createSlots as fe, withCtx as $, ref as r, useId as re, computed as Z, watch as te, withModifiers as ge, onUnmounted as Ve, Fragment as we, renderList as Ie, nextTick as pe } from "vue";
import { on as Te, host as me } from "@wippy-fe/proxy";
import { _ as Ae, a as ue, r as ye, p as ce, b as de, c as Pe, e as Ue } from "./NativeDialog.vue_vue_type_script_setup_true_lang-DXForKKf.js";
import I from "primevue/button";
import Re from "primevue/iconfield";
import Le from "primevue/inputicon";
import be from "primevue/inputtext";
import { Icon as F } from "@iconify/vue";
import De from "primevue/select";
import Ee from "primevue/selectbutton";
import Ne from "primevue/toggleswitch";
function Y(c) {
  return !!c && typeof c == "object" && !Array.isArray(c);
}
function je(c, S) {
  return c;
}
function qe(c, S, _) {
  const v = Y(c) ? c : {}, g = [
    v,
    Y(v.data) ? v.data : null,
    Y(v.payload) ? v.payload : null,
    Y(v.detail) ? v.detail : null
  ].filter(Boolean);
  for (const i of g) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const h = String(i.component_id || ""), x = String(v.topic || i.topic || "");
    if (!h && (!x.startsWith("component.") || x === "component.")) continue;
    const b = h || S || x.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: b, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: b } : {
      event: "component.meta.changed",
      component_id: b,
      meta: je(Y(i.meta) ? i.meta : {}),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function Be(c, S, _) {
  const v = qe(c, S);
  return v?.event === "component.meta.changed" ? v : null;
}
const Fe = ["role"], Me = { class: "kx-empty-title" }, Oe = {
  key: 0,
  class: "kx-empty-sub"
}, ze = /* @__PURE__ */ oe({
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
  setup(c) {
    return (S, _) => (u(), y("div", {
      class: "kx-empty",
      role: c.tone === "error" ? "alert" : void 0
    }, [
      f("div", {
        class: se(["kx-empty-ico", c.tone])
      }, [
        p(l(F), {
          icon: c.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      f("div", Me, N(c.title), 1),
      c.hint || S.$slots.hint ? (u(), y("p", Oe, [
        xe(S.$slots, "hint", {}, () => [
          ee(N(c.hint), 1)
        ])
      ])) : m("", !0),
      c.cta ? (u(), V(l(I), {
        key: 1,
        label: c.cta,
        onClick: _[0] || (_[0] = (v) => S.$emit("cta"))
      }, fe({ _: 2 }, [
        c.ctaIcon ? {
          name: "icon",
          fn: $(({ class: v }) => [
            p(l(F), {
              icon: c.ctaIcon,
              class: se(v),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : m("", !0)
    ], 8, Fe));
  }
}), Ke = ["for"], Ge = {
  key: 0,
  class: "muted small",
  role: "status"
}, He = {
  key: 2,
  class: "pim-stack tight"
}, Je = { class: "pim-pack-choice" }, We = { class: "pim-pack-choice-head" }, Qe = {
  key: 0,
  class: "muted small"
}, Xe = { class: "muted small" }, Ye = {
  key: 0,
  class: "pim-pack-unavailable"
}, Ze = {
  key: 3,
  class: "row small"
}, et = {
  key: 4,
  class: "pim-stack tight"
}, tt = ["id"], at = { class: "dialog-actions" }, lt = /* @__PURE__ */ oe({
  __name: "CreateCatalog",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "created"],
  setup(c, { emit: S }) {
    const _ = c, v = S, g = r(""), i = r(""), h = r(""), x = r(!0), b = r(), P = r(), d = r(!1), w = r(!1), j = r([]), q = r([]), O = re(), U = re(), B = ye();
    let J = "", R = "";
    function W() {
      const a = crypto.getRandomValues(new Uint32Array(4));
      return Array.from(a, (e) => e.toString(16).padStart(8, "0")).join("");
    }
    function ae(a) {
      const e = a.plugins?.find((A) => A.problem && A.installed)?.problem, o = a.plugins?.some((A) => !A.installed), D = a.problem ?? e, T = D ? `${D.message} (${D.code})` : o ? "A required plugin is unavailable." : void 0;
      return {
        id: a.id,
        title: a.title || "Unnamed pack",
        version: a.version || "",
        description: a.description || (a.has_declaration ? "Includes a starter catalog schema." : "Uses a catalog app preset."),
        icon: a.icon || (T ? "tabler:package-off" : "tabler:package"),
        ui_app: a.ui_app,
        has_starter: a.has_starter === !0,
        disabled: !!T,
        unavailable: T
      };
    }
    const z = Z(() => [
      {
        id: "",
        title: "Empty catalog",
        version: "",
        description: "Set up families, fields and channels after creating the catalog.",
        icon: "tabler:packages",
        ui_app: void 0,
        has_starter: !1,
        disabled: !1,
        unavailable: void 0
      },
      ...j.value.map(ae)
    ]), L = Z(() => z.value.find((a) => a.id === i.value)), le = Z(() => [
      { id: "", title: "Default Products UI" },
      ...q.value.map((a) => ({ id: a.id, title: a.title }))
    ]), ie = Z(() => !!g.value.trim() && !!L.value && !L.value.disabled);
    async function Q() {
      const a = B.begin();
      w.value = !0, P.value = void 0;
      try {
        const e = await ce.listPacks();
        if (!B.current(a)) return;
        j.value = e.packs ?? [], q.value = e.ui_apps ?? [];
      } catch (e) {
        B.current(a) && (P.value = de(e, "Could not load catalog packs."));
      } finally {
        B.current(a) && (w.value = !1);
      }
    }
    te(i, (a) => {
      const e = j.value.find((o) => o.id === a);
      h.value = e?.ui_app && q.value.some((o) => o.id === e.ui_app) ? e.ui_app : "", x.value = !0;
    }), te(() => _.visible, (a) => {
      B.begin(), a && (J = W(), R = "", g.value = "", i.value = "", h.value = "", x.value = !0, b.value = void 0, P.value = void 0, j.value = [], q.value = [], Q());
    }, { immediate: !0 });
    async function C() {
      const a = g.value.trim();
      if (!a || !ie.value || d.value) return;
      const e = {};
      i.value && (e.pack = i.value, L.value?.version && (e.version = L.value.version), L.value?.has_starter && (e.starter = x.value)), h.value && h.value !== L.value?.ui_app && (e.ui_app = h.value);
      const o = JSON.stringify([a, e]);
      R && R !== o && (J = W()), R = o, d.value = !0, b.value = void 0;
      try {
        const D = await ce.createCatalog(a, J, void 0, {}, e);
        g.value = "", v("close"), v("created", D.catalog_id);
      } catch (D) {
        b.value = de(D, "Could not create the catalog.");
      } finally {
        d.value = !1;
      }
    }
    return (a, e) => (u(), V(Ae, {
      visible: c.visible,
      label: "Create catalog",
      busy: d.value,
      onClose: e[6] || (e[6] = (o) => v("close"))
    }, {
      default: $(() => [
        f("form", {
          class: "dialog-box",
          onSubmit: ge(C, ["prevent"])
        }, [
          e[12] || (e[12] = f("h2", null, "Create catalog", -1)),
          e[13] || (e[13] = f("p", { class: "muted" }, "After creating it, set up the product families and fields it needs.", -1)),
          f("label", {
            class: "pim-stack",
            for: l(O)
          }, [
            e[7] || (e[7] = f("span", { class: "small muted" }, "Catalog name", -1)),
            p(l(be), {
              id: l(O),
              modelValue: g.value,
              "onUpdate:modelValue": e[0] || (e[0] = (o) => g.value = o),
              autofocus: "",
              placeholder: "For example, Outdoor equipment",
              disabled: d.value
            }, null, 8, ["id", "modelValue", "disabled"])
          ], 8, Ke),
          w.value ? (u(), y("p", Ge, "Loading packs…")) : m("", !0),
          P.value ? (u(), V(ue, {
            key: 1,
            error: P.value
          }, {
            default: $(() => [
              p(l(I), {
                type: "button",
                label: "Reload packs",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: d.value || w.value,
                onClick: e[1] || (e[1] = (o) => Q())
              }, null, 8, ["disabled"])
            ]),
            _: 1
          }, 8, ["error"])) : m("", !0),
          j.value.length ? (u(), y("div", He, [
            e[8] || (e[8] = f("span", { class: "small muted" }, "Catalog pack", -1)),
            p(l(Ee), {
              modelValue: i.value,
              "onUpdate:modelValue": e[2] || (e[2] = (o) => i.value = o),
              class: "pim-pack-choices",
              options: z.value,
              optionLabel: "title",
              optionValue: "id",
              optionDisabled: "disabled",
              allowEmpty: !1,
              disabled: d.value,
              "aria-label": "Catalog pack"
            }, {
              option: $(({ option: o }) => [
                f("span", Je, [
                  f("span", We, [
                    p(l(F), {
                      icon: o.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    f("strong", null, N(o.title), 1),
                    o.version ? (u(), y("span", Qe, N(o.version), 1)) : m("", !0)
                  ]),
                  f("span", Xe, N(o.description), 1),
                  o.disabled ? (u(), y("span", Ye, N(o.unavailable), 1)) : m("", !0)
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "options", "disabled"])
          ])) : m("", !0),
          i.value && L.value?.has_starter ? (u(), y("label", Ze, [
            p(l(Ne), {
              modelValue: x.value,
              "onUpdate:modelValue": e[3] || (e[3] = (o) => x.value = o),
              disabled: d.value,
              "aria-label": "Include starter items"
            }, null, 8, ["modelValue", "disabled"]),
            e[9] || (e[9] = ee(" Include starter items ", -1))
          ])) : m("", !0),
          q.value.length ? (u(), y("div", et, [
            f("label", {
              id: l(U),
              class: "small muted"
            }, "Catalog app", 8, tt),
            p(l(De), {
              modelValue: h.value,
              "onUpdate:modelValue": e[4] || (e[4] = (o) => h.value = o),
              "aria-labelledby": l(U),
              options: le.value,
              optionLabel: "title",
              optionValue: "id",
              appendTo: "self",
              disabled: d.value
            }, null, 8, ["modelValue", "aria-labelledby", "options", "disabled"])
          ])) : m("", !0),
          b.value ? (u(), V(ue, {
            key: 5,
            error: b.value
          }, null, 8, ["error"])) : m("", !0),
          f("div", at, [
            p(l(I), {
              type: "button",
              severity: "secondary",
              outlined: "",
              disabled: d.value,
              onClick: e[5] || (e[5] = (o) => v("close"))
            }, {
              default: $(() => [
                p(l(F), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                e[10] || (e[10] = ee(" Cancel ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            p(l(I), {
              type: "submit",
              disabled: d.value || !ie.value,
              loading: d.value
            }, {
              default: $(() => [...e[11] || (e[11] = [
                ee("Create catalog", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "loading"])
          ])
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "busy"]));
  }
}), it = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, nt = ["aria-describedby", "aria-current", "onClick"], ot = { class: "picker-name" }, st = ["id"], rt = {
  key: 3,
  class: "picker-message",
  role: "status"
}, ut = ["route", "catalog-id", "focus-back"], ct = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, dt = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, vt = /* @__PURE__ */ oe({
  __name: "AdminApp",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(c, { emit: S }) {
    const _ = c, v = S, g = r(!1), i = r(!1), h = r(!1), x = r(!1), b = r(!1), P = r(!1), d = r(""), w = r(""), j = r(), q = r(), O = r();
    let U = !0;
    async function B() {
      i.value = !0;
      try {
        g.value = await Ue("kickside-pim-catalog-settings");
      } finally {
        i.value = !1;
      }
    }
    B();
    async function J(s) {
      h.value = !1, z(s), A.value && (T.value = "", await pe()), await X();
    }
    const R = r("");
    te(b, (s) => v("dirty-change", s), { flush: "sync" });
    function W(s) {
      _.route !== void 0 && s !== _.route && v("navigate", s);
    }
    function ae(s) {
      const t = d.value;
      !t || _.route === void 0 || (R.value = s, W(s ? encodeURIComponent(t) + "/" + s : encodeURIComponent(t)));
    }
    function z(s, t = !0) {
      U = !1, P.value = t, t && j.value?.focus({ preventScroll: !0 }), w.value = d.value = s, ae("overview");
    }
    te(() => _.route, (s) => {
      if (s === void 0) return;
      const [t, ...n] = s.split("/");
      let k;
      try {
        k = decodeURIComponent(t ?? "");
      } catch {
        return;
      }
      k && (U = !1), k !== d.value && (d.value = k, k && (w.value = k), P.value = !1, b.value = !1), R.value = n.join("/");
    }, { immediate: !0 });
    async function L() {
      if (x.value) return !1;
      if (!b.value) return !0;
      x.value = !0;
      try {
        return await me.confirm({ header: "Discard unsaved changes?", message: "Leaving these settings will discard unsaved catalog and plugin changes.", acceptLabel: "Discard changes", rejectLabel: "Keep editing" });
      } finally {
        x.value = !1;
      }
    }
    async function le() {
      return await L() ? (b.value = !1, d.value = "", R.value = "", W(""), await pe(), (q.value?.querySelector('[aria-current="true"]') ?? O.value?.querySelector("input"))?.focus(), !0) : !1;
    }
    function ie() {
      U = !1, h.value = !0;
    }
    const Q = re(), C = r(), a = r(), e = r(!1), o = r(!1);
    function D(s) {
      b.value = s.detail.dirty;
    }
    const T = r(""), A = Z(() => T.value.trim()), M = r(!0), E = r(), K = r(), G = ye();
    let ne;
    async function X(s, t = A.value || void 0) {
      if (s != null && M.value) return;
      clearTimeout(ne);
      const n = G.begin();
      M.value = !0, E.value = void 0;
      try {
        const k = await ce.listCatalogs(s, t);
        if (!G.current(n)) return;
        e.value = k.can_create_catalog === !0, o.value = k.can_manage_defaults === !0;
        const ve = k.catalogs.filter((H) => H.access.admin);
        if (C.value = s == null ? ve : [...C.value ?? [], ...ve], K.value = k.after, !t && K.value == null && (a.value = C.value.length, w.value && !C.value.some((H) => H.catalog_id === w.value) && (w.value = d.value = "", b.value = !1), U)) {
          U = !1;
          const H = C.value[0];
          C.value.length === 1 && H && z(H.catalog_id, !1);
        }
      } catch (k) {
        G.current(n) && (E.value = { error: de(k, "Could not load catalogs."), after: s, text: t });
      } finally {
        G.current(n) && (M.value = !1);
      }
    }
    function ke() {
      const s = E.value;
      s && X(s.after, s.text);
    }
    te(A, () => {
      U = !1, G.begin(), clearTimeout(ne), C.value = void 0, K.value = void 0, M.value = !0, E.value = void 0, ne = setTimeout(() => {
        X();
      }, 250);
    });
    const _e = Te("component.meta.changed", (s) => {
      const t = Be(s);
      if (!t) return;
      const n = C.value?.find((k) => k.catalog_id === t.component_id);
      n && (typeof t.meta.title == "string" && (n.title = t.meta.title.trim() || "Catalog"), t.deleted.includes("title") && (n.title = "Catalog"), typeof t.meta.description == "string" && (n.description = t.meta.description.trim() || void 0), t.deleted.includes("description") && (n.description = void 0), typeof t.meta.icon == "string" && (n.icon = t.meta.icon.trim() || void 0), t.deleted.includes("icon") && (n.icon = void 0), typeof t.meta.pim_ui_app == "string" && (n.ui_app = t.meta.pim_ui_app || void 0), t.deleted.includes("pim_ui_app") && (n.ui_app = void 0));
    });
    return he(X), Ve(() => {
      _e(), clearTimeout(ne), G.begin();
    }), (s, t) => (u(), y("main", {
      class: se(["kx-shell kx-settings-shell pim-system", { "pim-catalog-selected": d.value && g.value }])
    }, [
      !d.value || !g.value ? (u(), V(Pe, {
        key: 0,
        settings: "",
        class: "pim-catalog-picker",
        title: "Catalogs",
        count: a.value ?? C.value?.length
      }, fe({
        toolbar: $(() => [
          f("div", {
            ref_key: "searchField",
            ref: O,
            class: "picker-search"
          }, [
            p(l(Re), null, {
              default: $(() => [
                p(l(Le), null, {
                  default: $(() => [
                    p(l(F), {
                      icon: "tabler:search",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                p(l(be), {
                  type: "search",
                  modelValue: T.value,
                  "onUpdate:modelValue": t[1] || (t[1] = (n) => T.value = n),
                  class: "picker-search-input",
                  "aria-label": "Search catalogs",
                  placeholder: "Search catalogs…"
                }, null, 8, ["modelValue"]),
                T.value ? (u(), V(l(I), {
                  key: 0,
                  type: "button",
                  text: "",
                  severity: "secondary",
                  class: "picker-search-clear",
                  "aria-label": "Clear search",
                  onClick: t[2] || (t[2] = (n) => {
                    T.value = "", O.value?.querySelector("input")?.focus();
                  })
                }, {
                  icon: $(() => [
                    p(l(F), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : m("", !0)
              ]),
              _: 1
            })
          ], 512)
        ]),
        default: $(() => [
          E.value ? (u(), V(ue, {
            key: 0,
            error: E.value.error
          }, {
            default: $(() => [
              p(l(I), {
                label: "Retry",
                type: "button",
                severity: "secondary",
                outlined: "",
                size: "small",
                onClick: ke
              })
            ]),
            _: 1
          }, 8, ["error"])) : M.value ? (u(), y("p", it, N(A.value ? "Searching catalogs…" : "Loading catalogs…"), 1)) : m("", !0),
          C.value?.length ? (u(), y("ul", {
            key: 2,
            ref_key: "list",
            ref: q,
            class: "picker-list"
          }, [
            (u(!0), y(we, null, Ie(C.value, (n) => (u(), y("li", {
              key: n.catalog_id
            }, [
              f("button", {
                type: "button",
                class: "picker-row pim-catalog-row",
                "aria-describedby": l(Q) + "-" + n.catalog_id,
                "aria-current": w.value === n.catalog_id ? "true" : void 0,
                onClick: (k) => z(n.catalog_id)
              }, [
                f("span", ot, N(n.title || "Untitled catalog"), 1),
                f("span", {
                  id: l(Q) + "-" + n.catalog_id,
                  class: "picker-row-description"
                }, N(typeof n.product_count == "number" ? n.product_count + (n.product_count === 1 ? " product" : " products") : "Product count unavailable"), 9, st)
              ], 8, nt)
            ]))), 128))
          ], 512)) : m("", !0),
          !E.value && !M.value && A.value && !C.value?.length && K.value == null ? (u(), y("p", rt, "No catalogs match. Try another name.")) : m("", !0),
          K.value != null ? (u(), V(l(I), {
            key: 4,
            label: "Load more catalogs",
            type: "button",
            disabled: M.value || !!E.value,
            onClick: t[3] || (t[3] = (n) => X(K.value)),
            severity: "secondary",
            outlined: "",
            size: "small"
          }, null, 8, ["disabled"])) : m("", !0)
        ]),
        _: 2
      }, [
        e.value || o.value ? {
          name: "actions",
          fn: $(() => [
            e.value ? (u(), V(l(I), {
              key: 0,
              type: "button",
              text: "",
              "aria-label": "Create catalog",
              title: "Create catalog",
              onClick: ie
            }, {
              icon: $(() => [
                p(l(F), {
                  icon: "tabler:plus",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })) : m("", !0),
            o.value ? (u(), V(l(I), {
              key: 1,
              type: "button",
              text: "",
              "aria-label": "Application defaults",
              title: "Application defaults",
              onClick: t[0] || (t[0] = (n) => l(me).navigate("/system/settings"))
            }, {
              icon: $(() => [
                p(l(F), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })) : m("", !0)
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["count"])) : m("", !0),
      f("section", {
        ref_key: "detail",
        ref: j,
        class: "pim-system-main",
        "aria-label": "Catalog settings detail",
        tabindex: "-1"
      }, [
        d.value && g.value ? (u(), y("kickside-pim-catalog-settings", {
          route: _.route === void 0 ? void 0 : R.value,
          onNavigate: t[4] || (t[4] = ge((n) => ae(n.detail.route), ["stop"])),
          key: d.value,
          "catalog-id": d.value,
          embedded: "true",
          "focus-back": String(P.value),
          onOpenCatalogPicker: le,
          onDirtyChange: D
        }, null, 40, ut)) : d.value && i.value ? (u(), y("p", ct, "Loading catalog settings…")) : d.value ? (u(), y("p", dt, [
          t[6] || (t[6] = ee("Catalog settings are unavailable.", -1)),
          p(l(I), {
            label: "Back to catalogs",
            severity: "secondary",
            text: "",
            onClick: le
          }),
          p(l(I), {
            label: "Retry",
            severity: "secondary",
            outlined: "",
            onClick: B
          })
        ])) : C.value && !E.value ? (u(), V(ze, {
          key: 3,
          icon: "tabler:adjustments",
          title: a.value === 0 ? e.value ? "No catalogs yet" : "No catalogs available to administer" : "Choose a catalog",
          hint: a.value === 0 ? e.value ? "Create a catalog to set up families, fields, channels and access." : void 0 : "Select a catalog to manage its families, fields, channels and access."
        }, null, 8, ["title", "hint"])) : m("", !0)
      ], 512),
      e.value ? (u(), V(lt, {
        key: 1,
        visible: h.value,
        onClose: t[5] || (t[5] = (n) => h.value = !1),
        onCreated: J
      }, null, 8, ["visible"])) : m("", !0)
    ], 2));
  }
}), pt = /* @__PURE__ */ oe({
  __name: "AdminRoot",
  setup(c) {
    const S = Ce(), _ = $e();
    return (v, g) => (u(), V(vt, {
      route: l(S).route,
      onNavigate: g[0] || (g[0] = (i) => l(_)("navigate", { route: i })),
      onDirtyChange: g[1] || (g[1] = (i) => l(_)("dirty-change", { dirty: i }))
    }, null, 8, ["route"]));
  }
}), Vt = { rootComponent: pt, plugins: [Se] };
export {
  Vt as config
};
