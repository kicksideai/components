import { u as ne, a as ce, b as ve, P as fe } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as X, openBlock as t, createElementBlock as s, createElementVNode as u, normalizeClass as te, createVNode as c, unref as e, toDisplayString as m, renderSlot as me, createTextVNode as A, createCommentVNode as h, createBlock as Z, createSlots as ke, withCtx as V, Fragment as q, ref as d, computed as W, watch as O, withModifiers as ue, renderList as le, onUnmounted as be, useId as pe, isRef as ye, nextTick as ge } from "vue";
import { on as he, host as ie } from "@wippy-fe/proxy";
import U from "primevue/button";
import we from "primevue/iconfield";
import _e from "primevue/inputicon";
import se from "primevue/inputtext";
import { u as Ce, a as $e, c as xe, p as Se, _ as Ve, e as re, w as oe, f as de, l as Be, b as M, d as Ie } from "./usePackDiscovery-DnedO5nT.js";
import { Icon as T } from "@iconify/vue";
import Le from "primevue/selectbutton";
import Ue from "primevue/toggleswitch";
import De from "primevue/textarea";
import { u as Ae, e as Re } from "./mount-BIPmh404.js";
const Te = ["role"], Ne = { class: "kx-empty-title" }, qe = {
  key: 0,
  class: "kx-empty-sub"
}, Oe = /* @__PURE__ */ X({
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
  setup(v) {
    return (x, k) => (t(), s("div", {
      class: "kx-empty",
      role: v.tone === "error" ? "alert" : void 0
    }, [
      u("div", {
        class: te(["kx-empty-ico", v.tone])
      }, [
        c(e(T), {
          icon: v.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      u("div", Ne, m(v.title), 1),
      v.hint || x.$slots.hint ? (t(), s("p", qe, [
        me(x.$slots, "hint", {}, () => [
          A(m(v.hint), 1)
        ])
      ])) : h("", !0),
      v.cta ? (t(), Z(e(U), {
        key: 1,
        label: v.cta,
        onClick: k[0] || (k[0] = (S) => x.$emit("cta"))
      }, ke({ _: 2 }, [
        v.ctaIcon ? {
          name: "icon",
          fn: V(({ class: S }) => [
            c(e(T), {
              icon: v.ctaIcon,
              class: te(S),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : h("", !0)
    ], 8, Te));
  }
}), Pe = /* @__PURE__ */ X({
  __name: "SettingsDirectoryActions",
  props: {
    createLabel: {}
  },
  emits: ["create", "defaults"],
  setup(v) {
    return (x, k) => (t(), s(q, null, [
      c(e(U), {
        type: "button",
        text: "",
        "aria-label": v.createLabel,
        title: v.createLabel,
        onClick: k[0] || (k[0] = (S) => x.$emit("create"))
      }, {
        icon: V(() => [
          c(e(T), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["aria-label", "title"]),
      c(e(U), {
        type: "button",
        text: "",
        "aria-label": "Application defaults",
        title: "Application defaults",
        onClick: k[1] || (k[1] = (S) => x.$emit("defaults"))
      }, {
        icon: V(() => [
          c(e(T), {
            icon: "tabler:settings",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      })
    ], 64));
  }
}), Ee = { class: "work-stack work-tight" }, Fe = { class: "work-muted work-small" }, ze = { class: "work-muted work-small" }, Ke = { class: "work-stack work-tight" }, je = { class: "work-stack work-tight" }, Je = { class: "work-stack work-tight" }, Me = { class: "work-muted work-small" }, We = {
  key: 0,
  class: "work-muted",
  role: "status"
}, Ze = {
  key: 1,
  class: "kx-err work-alert-actions"
}, Ge = { role: "alert" }, He = { class: "work-pack-choice" }, Ye = { class: "work-row" }, Qe = {
  key: 0,
  class: "work-muted work-small"
}, Xe = { class: "work-muted work-small" }, ea = {
  key: 0,
  class: "work-pack-unavailable"
}, aa = {
  key: 2,
  class: "work-row work-small"
}, ta = ["disabled"], la = ["disabled", "schema", "config", "choices", "onConfigChanged", "onValidityChanged"], sa = {
  key: 1,
  role: "alert",
  class: "kx-err"
}, oa = {
  key: 2,
  role: "status",
  class: "work-muted work-small"
}, ia = { class: "work-settings-card work-stack work-tight" }, ra = {
  key: 0,
  class: "work-muted work-small"
}, na = { class: "work-mono work-muted" }, ua = { class: "work-muted work-small" }, da = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, ca = { class: "work-dialog-actions" }, va = /* @__PURE__ */ X({
  __name: "CreateBoard",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "created"],
  setup(v, { emit: x }) {
    const k = v, S = x, b = d(""), w = d(""), B = d("WORK"), _ = d(""), f = d(!1), i = d(1), r = d(!1), $ = d(""), { packs: N, loading: ee, error: G, load: K, reset: P } = Ce(), C = d(""), L = d({}), I = d(/* @__PURE__ */ new Set()), H = {}, E = W(() => {
      const p = N.value.find((a) => a.id === _.value);
      return !p || !$e(p) ? [] : p.plugins.flatMap((a) => a.config_schema && xe(a.config_schema).length ? [{ id: a.plugin, title: a.title || "Required plugin", schema: a.config_schema }] : []);
    }), F = Ae("wc-schema-form"), j = d(/* @__PURE__ */ new Set());
    O(E, (p) => {
      j.value = new Set(p.map((a) => a.id)), p.length && F.load();
    }, { immediate: !0 }), O(_, () => {
      L.value = {}, I.value.clear();
    });
    function Y(p, a) {
      j.value.delete(p), a.valid ? I.value.delete(p) : I.value.add(p);
    }
    let D = crypto.randomUUID(), R = "";
    const Q = W(() => [{ id: "", title: "Empty board", description: "Set up the fields and process in Board settings.", icon: "tabler:square", version: "", disabled: !1 }, ...N.value.map(Se)]), z = W(() => Q.value.find((p) => p.id === _.value)), J = W(() => !!b.value.trim() && /^[A-Z][A-Z0-9]{1,9}$/.test(B.value) && !!z.value && !z.value.disabled && !I.value.size && (i.value === 1 || !j.value.size));
    O(() => k.visible, (p) => {
      P(), p && (C.value = "", L.value = {}, I.value.clear(), i.value = 1, $.value = "", b.value = "", w.value = "", B.value = "WORK", _.value = "", f.value = !1, D = crypto.randomUUID(), R = "", K());
    }, { immediate: !0 });
    async function ae() {
      if (!J.value || r.value) return;
      if (i.value === 1) {
        i.value = 2;
        return;
      }
      r.value = !0, $.value = "";
      const p = _.value ? { pack: _.value, version: z.value?.version, starter: f.value, ...Object.keys(L.value).length ? { plugin_configs: L.value } : {} } : {}, a = { key_prefix: B.value }, o = JSON.stringify([b.value.trim(), w.value, a, p]);
      R && R !== o && (D = crypto.randomUUID()), R = o;
      try {
        if (!C.value) {
          const l = await oe.createBoard(b.value.trim(), a, D, p);
          C.value = l.board_id;
        }
        w.value && await oe.updateBoard(C.value, { description: w.value }), S("created", C.value), S("close");
      } catch (l) {
        $.value = (C.value ? "Board created. Description was not saved. " : "") + de(l, "Could not save the board.");
      } finally {
        r.value = !1;
      }
    }
    return (p, a) => (t(), Z(Ve, {
      visible: v.visible,
      label: "New board",
      busy: r.value,
      onClose: a[8] || (a[8] = (o) => S("close"))
    }, {
      default: V(() => [
        u("form", {
          class: "work-dialog-box",
          onSubmit: ue(ae, ["prevent"])
        }, [
          u("header", Ee, [
            u("span", Fe, "Step " + m(i.value) + " of 2", 1),
            u("h2", null, m(i.value === 1 ? "Name your board" : "Choose a pack"), 1),
            u("p", ze, m(i.value === 1 ? "Give this work a home and a recognizable item key." : "Packs give your board a starting process and settings you can edit later."), 1)
          ]),
          i.value === 1 ? (t(), s(q, { key: 0 }, [
            u("label", Ke, [
              a[9] || (a[9] = A("Title", -1)),
              c(e(se), {
                id: "board-title",
                modelValue: b.value,
                "onUpdate:modelValue": a[0] || (a[0] = (o) => b.value = o),
                autofocus: "",
                required: "",
                disabled: r.value || !!C.value,
                placeholder: "Team delivery"
              }, null, 8, ["modelValue", "disabled"])
            ]),
            u("label", je, [
              a[10] || (a[10] = A("Description", -1)),
              c(e(De), {
                id: "board-description",
                modelValue: w.value,
                "onUpdate:modelValue": a[1] || (a[1] = (o) => w.value = o),
                rows: "3",
                disabled: r.value || !!C.value,
                placeholder: "What does this board help the team deliver?"
              }, null, 8, ["modelValue", "disabled"])
            ]),
            u("label", Je, [
              a[11] || (a[11] = A("Item key prefix", -1)),
              c(e(se), {
                id: "board-prefix",
                modelValue: B.value,
                "onUpdate:modelValue": a[2] || (a[2] = (o) => B.value = o),
                required: "",
                pattern: "[A-Z][A-Z0-9]{1,9}",
                maxlength: "10",
                disabled: r.value || !!C.value
              }, null, 8, ["modelValue", "disabled"])
            ]),
            u("p", Me, " Keys look like " + m(B.value || "WORK") + "-1. The prefix must be unique in this installation. ", 1)
          ], 64)) : (t(), s(q, { key: 1 }, [
            e(ee) ? (t(), s("p", We, "Loading packs…")) : h("", !0),
            e(G) ? (t(), s("div", Ze, [
              u("p", Ge, m(e(G)), 1),
              c(e(U), {
                label: "Reload packs",
                severity: "secondary",
                outlined: "",
                onClick: a[3] || (a[3] = (o) => e(K)())
              })
            ])) : h("", !0),
            c(e(Le), {
              modelValue: _.value,
              "onUpdate:modelValue": a[4] || (a[4] = (o) => _.value = o),
              class: "work-pack-choices",
              options: Q.value,
              optionLabel: "title",
              optionValue: "id",
              optionDisabled: "disabled",
              allowEmpty: !1,
              disabled: r.value || !!C.value,
              "aria-label": "Board pack"
            }, {
              option: V(({ option: o }) => [
                u("span", He, [
                  u("span", Ye, [
                    c(e(T), {
                      icon: o.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("strong", null, m(o.title), 1),
                    o.version ? (t(), s("span", Qe, m(o.version), 1)) : h("", !0)
                  ]),
                  u("span", Xe, m(o.description), 1),
                  o.disabled ? (t(), s("span", ea, m(o.unavailable), 1)) : h("", !0)
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "options", "disabled"]),
            _.value ? (t(), s("label", aa, [
              c(e(Ue), {
                modelValue: f.value,
                "onUpdate:modelValue": a[5] || (a[5] = (o) => f.value = o),
                disabled: r.value || !!C.value,
                "aria-label": "Include starter items"
              }, null, 8, ["modelValue", "disabled"]),
              a[12] || (a[12] = A("Include starter items", -1))
            ])) : h("", !0),
            E.value.length ? (t(), s("fieldset", {
              key: 3,
              disabled: r.value || !!C.value,
              class: "work-settings-fieldset work-stack"
            }, [
              (t(!0), s(q, null, le(E.value, (o) => (t(), s("section", {
                key: _.value + ":" + o.id,
                class: "work-settings-card work-stack work-tight"
              }, [
                u("h3", null, m(o.title), 1),
                e(F).state.value === "ready" ? (t(), s("wc-schema-form", {
                  key: 0,
                  class: "work-config-widget",
                  disabled: r.value || !!C.value || void 0,
                  schema: JSON.stringify(o.schema),
                  config: JSON.stringify(L.value[o.id] ?? H),
                  choices: JSON.stringify({ board_item_types: [] }),
                  onConfigChanged: (l) => L.value[o.id] = e(re)(l),
                  onValidityChanged: (l) => Y(o.id, e(re)(l))
                }, null, 40, la)) : e(F).state.value === "failed" ? (t(), s("p", sa, [
                  a[13] || (a[13] = A("The configuration form is unavailable. ", -1)),
                  c(e(U), {
                    label: "Reload configuration form",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: a[6] || (a[6] = (l) => e(F).load())
                  })
                ])) : (t(), s("p", oa, "The configuration form is loading."))
              ]))), 128))
            ], 8, ta)) : h("", !0),
            u("div", ia, [
              u("strong", null, m(b.value), 1),
              w.value ? (t(), s("p", ra, m(w.value), 1)) : h("", !0),
              u("span", na, m(B.value) + "-1", 1),
              u("p", ua, m(z.value?.title), 1)
            ])
          ], 64)),
          $.value ? (t(), s("p", da, m($.value), 1)) : h("", !0),
          u("footer", ca, [
            c(e(U), {
              label: i.value === 1 ? "Cancel" : "Back",
              severity: "secondary",
              disabled: r.value || !!C.value,
              onClick: a[7] || (a[7] = (o) => i.value === 1 ? S("close") : i.value = 1),
              outlined: ""
            }, null, 8, ["label", "disabled"]),
            c(e(U), {
              type: "submit",
              label: i.value === 1 ? "Continue" : C.value ? "Save description" : "Create board",
              loading: r.value,
              disabled: !J.value || r.value
            }, null, 8, ["label", "loading", "disabled"])
          ])
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "busy"]));
  }
});
function fa() {
  const v = d([]), x = d(!0), k = d(""), S = d(""), b = d(!1), w = W(() => v.value.filter((i) => `${i.title} ${i.description ?? ""} ${i.key_prefix ?? ""}`.toLocaleLowerCase().includes(S.value.trim().toLocaleLowerCase()))), B = Be();
  async function _(i = !1) {
    const r = B();
    i && (x.value = !0, k.value = "");
    try {
      const $ = await oe.boards();
      if (!r()) return;
      v.value = $, b.value = !0, k.value = "";
    } catch ($) {
      r() && (k.value = de($, "Could not load boards."));
    } finally {
      r() && (x.value = !1);
    }
  }
  const f = /* @__PURE__ */ new Map();
  return O(v, (i) => {
    for (const [r, $] of f) i.some((N) => N.board_id === r) || ($(), f.delete(r));
    for (const r of i) f.has(r.board_id) || f.set(r.board_id, he(`component.${r.board_id}`, () => {
      _();
    }));
  }), ne(_), be(() => {
    B();
    for (const i of f.values()) i();
  }), { boards: v, loading: x, error: k, search: S, visibleBoards: w, hasLoaded: b, load: _ };
}
const ma = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, ka = {
  key: 1,
  class: "kx-err work-alert-actions"
}, ba = { role: "alert" }, pa = {
  key: 0,
  class: "picker-group"
}, ya = { class: "picker-list" }, ga = ["aria-label", "aria-describedby", "aria-current", "disabled", "onClick"], ha = { class: "picker-name" }, wa = ["id"], _a = {
  key: 3,
  class: "picker-message",
  role: "status"
}, Ca = ["route", "board-id", "focus-back"], $a = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, xa = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, Sa = /* @__PURE__ */ X({
  __name: "AdminApp",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(v, { emit: x }) {
    const k = v, S = x, b = d(!1), w = d(!1);
    async function B() {
      if (w.value) return !1;
      if (!b.value) return !0;
      w.value = !0;
      try {
        return await ie.confirm({ header: "Discard changes?", message: "Your unsaved board settings will be discarded.", acceptLabel: "Discard", rejectLabel: "Keep editing" });
      } finally {
        w.value = !1;
      }
    }
    const _ = d(!1), f = d(""), i = d(""), r = d(!1), $ = d(!1), N = d(!0), ee = d(), G = d(), K = d(), { boards: P, loading: C, error: L, search: I, visibleBoards: H, hasLoaded: E, load: F } = fa(), j = pe(), Y = W(() => [
      { heading: "Available", boards: H.value.filter((l) => M(l.access)) },
      { heading: "Admin access required", boards: H.value.filter((l) => !M(l.access)) }
    ].filter((l) => l.boards.length));
    let D = !0;
    O(I, () => {
      D = !1;
    });
    const R = d("");
    O(b, (l) => S("dirty-change", l), { flush: "sync" });
    function Q(l) {
      k.route !== void 0 && l !== k.route && S("navigate", l);
    }
    function z(l) {
      const n = f.value;
      !n || k.route === void 0 || (R.value = l, Q(l ? encodeURIComponent(n) + "/" + l : encodeURIComponent(n)));
    }
    function J(l, n = !0) {
      D = !1, _.value = n, n && ee.value?.focus({ preventScroll: !0 }), i.value = f.value = l, z("general");
    }
    O(() => k.route, (l) => {
      if (l === void 0) return;
      const [n, ...g] = l.split("/");
      let y;
      try {
        y = decodeURIComponent(n ?? "");
      } catch {
        return;
      }
      y && (D = !1), y !== f.value && (f.value = y, y && (i.value = y), _.value = !1, b.value = !1), R.value = g.join("/");
    }, { immediate: !0 });
    async function ae() {
      return await B() ? (b.value = !1, f.value = "", R.value = "", Q(""), await ge(), (G.value?.querySelector('[aria-current="true"]') ?? K.value?.querySelector("input"))?.focus(), !0) : !1;
    }
    function p() {
      D = !1, r.value = !0;
    }
    O(P, (l) => {
      if (i.value && !l.some((g) => g.board_id === i.value && M(g.access)) && (i.value = f.value = "", b.value = !1), !D) return;
      D = !1;
      const n = l[0];
      l.length === 1 && n && M(n.access) && J(n.board_id, !1);
    });
    async function a() {
      N.value = !0;
      try {
        $.value = await Re("kickside-work-board-settings");
      } finally {
        N.value = !1;
      }
    }
    ne(async () => {
      $.value || await a();
    });
    async function o(l) {
      r.value = !1, await F(), J(l);
    }
    return (l, n) => (t(), s("main", {
      class: te(["kx-shell kx-settings-shell work-admin-shell", { "work-board-selected": f.value && $.value }])
    }, [
      !f.value || !$.value ? (t(), Z(Ie, {
        key: 0,
        settings: "",
        class: "work-board-directory",
        title: "Boards",
        count: e(E) ? e(P).length : void 0
      }, {
        actions: V(() => [
          c(Pe, {
            "create-label": "Create board",
            onCreate: p,
            onDefaults: n[0] || (n[0] = (g) => e(ie).navigate("/system/settings"))
          })
        ]),
        toolbar: V(() => [
          u("div", {
            ref_key: "searchField",
            ref: K,
            class: "picker-search"
          }, [
            c(e(we), null, {
              default: V(() => [
                c(e(_e), null, {
                  default: V(() => [
                    c(e(T), {
                      icon: "tabler:search",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                c(e(se), {
                  type: "search",
                  modelValue: e(I),
                  "onUpdate:modelValue": n[1] || (n[1] = (g) => ye(I) ? I.value = g : null),
                  class: "picker-search-input",
                  "aria-label": "Search boards",
                  placeholder: "Search boards…"
                }, null, 8, ["modelValue"]),
                e(I) ? (t(), Z(e(U), {
                  key: 0,
                  type: "button",
                  text: "",
                  severity: "secondary",
                  class: "picker-search-clear",
                  "aria-label": "Clear search",
                  onClick: n[2] || (n[2] = (g) => {
                    I.value = "", K.value?.querySelector("input")?.focus();
                  })
                }, {
                  icon: V(() => [
                    c(e(T), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : h("", !0)
              ]),
              _: 1
            })
          ], 512)
        ]),
        default: V(() => [
          e(C) ? (t(), s("p", ma, "Loading boards…")) : e(L) ? (t(), s("div", ka, [
            u("p", ba, m(e(L)), 1),
            c(e(U), {
              label: "Retry",
              severity: "secondary",
              outlined: "",
              onClick: n[3] || (n[3] = (g) => e(F)(!0))
            }, {
              icon: V(() => [
                c(e(T), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })
          ])) : h("", !0),
          Y.value.length ? (t(), s("ul", {
            key: 2,
            ref_key: "list",
            ref: G,
            class: "picker-list"
          }, [
            (t(!0), s(q, null, le(Y.value, (g) => (t(), s("li", {
              key: g.heading
            }, [
              Y.value.length > 1 || g.heading !== "Available" ? (t(), s("h2", pa, m(g.heading), 1)) : h("", !0),
              u("ul", ya, [
                (t(!0), s(q, null, le(g.boards, (y) => (t(), s("li", {
                  key: y.board_id
                }, [
                  u("button", {
                    type: "button",
                    class: "picker-row work-rail-row",
                    "aria-label": "Settings for " + (y.title || "Untitled board"),
                    "aria-describedby": e(j) + "-" + y.board_id,
                    "aria-current": i.value === y.board_id ? "true" : void 0,
                    disabled: !e(M)(y.access),
                    onClick: (Ba) => J(y.board_id)
                  }, [
                    u("span", ha, m(y.title || "Untitled board"), 1),
                    u("span", {
                      id: e(j) + "-" + y.board_id,
                      class: "work-sr-only"
                    }, [
                      y.key_prefix ? (t(), s(q, { key: 0 }, [
                        A(m(y.key_prefix) + " · ", 1)
                      ], 64)) : h("", !0),
                      A(m(y.open_count ?? 0) + "/" + m(y.item_count ?? 0) + " open", 1),
                      e(M)(y.access) ? h("", !0) : (t(), s(q, { key: 1 }, [
                        A(" · Admin access required")
                      ], 64))
                    ], 8, wa)
                  ], 8, ga)
                ]))), 128))
              ])
            ]))), 128))
          ], 512)) : h("", !0),
          e(E) && !e(C) && !e(L) && !e(H).length ? (t(), s("p", _a, m(e(P).length ? "No boards match. Try another name or key." : "Create a board or ask a board administrator to grant you access."), 1)) : h("", !0)
        ]),
        _: 1
      }, 8, ["count"])) : h("", !0),
      u("section", {
        ref_key: "detail",
        ref: ee,
        class: "work-admin-main",
        "aria-label": "Board settings detail",
        tabindex: "-1"
      }, [
        f.value && $.value ? (t(), s("kickside-work-board-settings", {
          route: k.route === void 0 ? void 0 : R.value,
          onNavigate: n[4] || (n[4] = ue((g) => z(g.detail.route), ["stop"])),
          key: f.value,
          "board-id": f.value,
          embedded: "true",
          "focus-back": String(_.value),
          onBackToBoards: ae,
          onDirtyChange: n[5] || (n[5] = (g) => b.value = g.detail.dirty)
        }, null, 40, Ca)) : f.value && N.value ? (t(), s("p", $a, "Loading board settings…")) : f.value ? (t(), s("p", xa, [
          n[7] || (n[7] = A("Board settings are unavailable.", -1)),
          c(e(U), {
            label: "Back to boards",
            severity: "secondary",
            text: "",
            onClick: ae
          }),
          c(e(U), {
            label: "Reload settings",
            severity: "secondary",
            outlined: "",
            onClick: a
          }, {
            icon: V(() => [
              c(e(T), { icon: "tabler:refresh" })
            ]),
            _: 1
          })
        ])) : e(E) && !e(L) ? (t(), Z(Oe, {
          key: 3,
          icon: "tabler:adjustments",
          title: e(P).length ? "Choose a board" : "No boards yet",
          hint: e(P).length ? "Select a board to manage its items, workflow, access and plugins." : "Create a board to set up its items, workflow, access and plugins."
        }, null, 8, ["title", "hint"])) : h("", !0)
      ], 512),
      c(va, {
        visible: r.value,
        onClose: n[6] || (n[6] = (g) => r.value = !1),
        onCreated: o
      }, null, 8, ["visible"])
    ], 2));
  }
}), Va = /* @__PURE__ */ X({
  __name: "AdminRoot",
  setup(v) {
    const x = ce(), k = ve();
    return (S, b) => (t(), Z(Sa, {
      route: e(x).route,
      onNavigate: b[0] || (b[0] = (w) => e(k)("navigate", { route: w })),
      onDirtyChange: b[1] || (b[1] = (w) => e(k)("dirty-change", { dirty: w }))
    }, null, 8, ["route"]));
  }
}), za = { rootComponent: Va, plugins: [fe] };
export {
  za as config
};
