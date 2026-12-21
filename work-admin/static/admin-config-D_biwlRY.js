import { u as ce, a as ke, b as pe, P as be } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ee, openBlock as l, createElementBlock as o, createElementVNode as n, normalizeClass as oe, createVNode as v, unref as a, toDisplayString as k, renderSlot as ye, createTextVNode as I, createCommentVNode as g, createBlock as H, createSlots as ge, withCtx as S, Fragment as P, ref as c, computed as O, watch as E, useId as ve, withModifiers as me, renderList as se, onUnmounted as he, isRef as we, nextTick as _e } from "vue";
import { on as Ce, host as ne } from "@wippy-fe/proxy";
import B from "primevue/button";
import $e from "primevue/iconfield";
import xe from "primevue/inputicon";
import ie from "primevue/inputtext";
import { u as Se, a as ue, c as Ve, p as Be, _ as Ie, e as de, w as re, f as fe, l as Le, b as G, d as Ue } from "./usePackDiscovery-Bu_0lf6J.js";
import { Icon as D } from "@iconify/vue";
import De from "primevue/select";
import Ae from "primevue/selectbutton";
import Re from "primevue/toggleswitch";
import Te from "primevue/textarea";
import { u as Ne, e as qe } from "./mount-BIPmh404.js";
const Oe = ["role"], Pe = { class: "kx-empty-title" }, Ee = {
  key: 0,
  class: "kx-empty-sub"
}, Fe = /* @__PURE__ */ ee({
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
  setup(m) {
    return (C, p) => (l(), o("div", {
      class: "kx-empty",
      role: m.tone === "error" ? "alert" : void 0
    }, [
      n("div", {
        class: oe(["kx-empty-ico", m.tone])
      }, [
        v(a(D), {
          icon: m.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      n("div", Pe, k(m.title), 1),
      m.hint || C.$slots.hint ? (l(), o("p", Ee, [
        ye(C.$slots, "hint", {}, () => [
          I(k(m.hint), 1)
        ])
      ])) : g("", !0),
      m.cta ? (l(), H(a(B), {
        key: 1,
        label: m.cta,
        onClick: p[0] || (p[0] = ($) => C.$emit("cta"))
      }, ge({ _: 2 }, [
        m.ctaIcon ? {
          name: "icon",
          fn: S(({ class: $ }) => [
            v(a(D), {
              icon: m.ctaIcon,
              class: oe($),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : g("", !0)
    ], 8, Oe));
  }
}), ze = /* @__PURE__ */ ee({
  __name: "SettingsDirectoryActions",
  props: {
    createLabel: {}
  },
  emits: ["create", "defaults"],
  setup(m) {
    return (C, p) => (l(), o(P, null, [
      v(a(B), {
        type: "button",
        text: "",
        "aria-label": m.createLabel,
        title: m.createLabel,
        onClick: p[0] || (p[0] = ($) => C.$emit("create"))
      }, {
        icon: S(() => [
          v(a(D), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["aria-label", "title"]),
      v(a(B), {
        type: "button",
        text: "",
        "aria-label": "Application defaults",
        title: "Application defaults",
        onClick: p[1] || (p[1] = ($) => C.$emit("defaults"))
      }, {
        icon: S(() => [
          v(a(D), {
            icon: "tabler:settings",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      })
    ], 64));
  }
}), Ke = { class: "work-stack work-tight" }, We = { class: "work-muted work-small" }, je = { class: "work-muted work-small" }, Je = { class: "work-stack work-tight" }, Me = { class: "work-stack work-tight" }, Ze = { class: "work-stack work-tight" }, Ge = { class: "work-muted work-small" }, He = {
  key: 0,
  class: "work-muted",
  role: "status"
}, Ye = {
  key: 1,
  class: "kx-err work-alert-actions"
}, Qe = { role: "alert" }, Xe = { class: "work-pack-choice" }, ea = { class: "work-row" }, aa = {
  key: 0,
  class: "work-muted work-small"
}, ta = { class: "work-muted work-small" }, la = {
  key: 0,
  class: "work-pack-unavailable"
}, oa = {
  key: 2,
  class: "work-row work-small"
}, sa = {
  key: 3,
  class: "work-stack work-tight"
}, ia = ["id"], ra = ["disabled"], na = ["disabled", "schema", "config", "choices", "onConfigChanged", "onValidityChanged"], ua = {
  key: 1,
  role: "alert",
  class: "kx-err"
}, da = {
  key: 2,
  role: "status",
  class: "work-muted work-small"
}, ca = { class: "work-settings-card work-stack work-tight" }, va = {
  key: 0,
  class: "work-muted work-small"
}, ma = { class: "work-mono work-muted" }, fa = { class: "work-muted work-small" }, ka = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, pa = { class: "work-dialog-actions" }, ba = /* @__PURE__ */ ee({
  __name: "CreateBoard",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "created"],
  setup(m, { emit: C }) {
    const p = m, $ = C, b = c(""), w = c(""), V = c("WORK"), h = c(""), f = c(!1), u = c(1), i = c(!1), _ = c(""), { packs: L, apps: F, loading: ae, error: J, load: A, reset: te } = Se(), y = c(""), x = c({}), U = c(/* @__PURE__ */ new Set()), Y = {}, M = O(() => {
      const t = L.value.find((e) => e.id === h.value);
      return !t || !ue(t) ? [] : t.plugins.flatMap((e) => e.config_schema && Ve(e.config_schema).length ? [{ id: e.plugin, title: e.title || "Required plugin", schema: e.config_schema }] : []);
    }), z = Ne("wc-schema-form"), K = c(/* @__PURE__ */ new Set());
    E(M, (t) => {
      K.value = new Set(t.map((e) => e.id)), t.length && z.load();
    }, { immediate: !0 }), E(h, () => {
      x.value = {}, U.value.clear();
    });
    function R(t, e) {
      K.value.delete(t), e.valid ? U.value.delete(t) : U.value.add(t);
    }
    let T = crypto.randomUUID(), W = "";
    const Q = O(() => [{ id: "", title: "Empty board", description: "Set up the fields and process in Board settings.", icon: "tabler:square", version: "", disabled: !1 }, ...L.value.map(Be)]), N = O(() => Q.value.find((t) => t.id === h.value)), Z = O(() => {
      const t = L.value.find((e) => e.id === h.value);
      return F.value.length > 0 && !(t && ue(t) && t.ui_app);
    }), X = c(), j = O(() => X.value ?? (F.value.length === 1 ? F.value[0].id : "")), le = ve(), d = O(() => !!b.value.trim() && /^[A-Z][A-Z0-9]{1,9}$/.test(V.value) && !!N.value && !N.value.disabled && !U.value.size && (u.value === 1 || !K.value.size && (!Z.value || !!j.value)));
    E(() => p.visible, (t) => {
      te(), t && (y.value = "", x.value = {}, U.value.clear(), u.value = 1, _.value = "", b.value = "", w.value = "", V.value = "WORK", h.value = "", f.value = !1, X.value = void 0, T = crypto.randomUUID(), W = "", A());
    }, { immediate: !0 });
    async function r() {
      if (!d.value || i.value) return;
      if (u.value === 1) {
        u.value = 2;
        return;
      }
      i.value = !0, _.value = "";
      const t = {
        ...h.value ? { pack: h.value, version: N.value?.version, starter: f.value, ...Object.keys(x.value).length ? { plugin_configs: x.value } : {} } : {},
        ...Z.value && j.value ? { ui_app: j.value } : {}
      }, e = { key_prefix: V.value }, s = JSON.stringify([b.value.trim(), w.value, e, t]);
      W && W !== s && (T = crypto.randomUUID()), W = s;
      try {
        if (!y.value) {
          const q = await re.createBoard(b.value.trim(), e, T, t);
          y.value = q.board_id;
        }
        w.value && await re.updateBoard(y.value, { description: w.value }), $("created", y.value), $("close");
      } catch (q) {
        _.value = (y.value ? "Board created. Description was not saved. " : "") + fe(q, "Could not save the board.");
      } finally {
        i.value = !1;
      }
    }
    return (t, e) => (l(), H(Ie, {
      visible: m.visible,
      label: "New board",
      busy: i.value,
      onClose: e[9] || (e[9] = (s) => $("close"))
    }, {
      default: S(() => [
        n("form", {
          class: "work-dialog-box",
          onSubmit: me(r, ["prevent"])
        }, [
          n("header", Ke, [
            n("span", We, "Step " + k(u.value) + " of 2", 1),
            n("h2", null, k(u.value === 1 ? "Name your board" : "Choose a pack"), 1),
            n("p", je, k(u.value === 1 ? "Give this work a home and a recognizable item key." : "Packs give your board a starting process and settings you can edit later."), 1)
          ]),
          u.value === 1 ? (l(), o(P, { key: 0 }, [
            n("label", Je, [
              e[10] || (e[10] = I("Title", -1)),
              v(a(ie), {
                id: "board-title",
                modelValue: b.value,
                "onUpdate:modelValue": e[0] || (e[0] = (s) => b.value = s),
                autofocus: "",
                required: "",
                disabled: i.value || !!y.value,
                placeholder: "Team delivery"
              }, null, 8, ["modelValue", "disabled"])
            ]),
            n("label", Me, [
              e[11] || (e[11] = I("Description", -1)),
              v(a(Te), {
                id: "board-description",
                modelValue: w.value,
                "onUpdate:modelValue": e[1] || (e[1] = (s) => w.value = s),
                rows: "3",
                disabled: i.value || !!y.value,
                placeholder: "What does this board help the team deliver?"
              }, null, 8, ["modelValue", "disabled"])
            ]),
            n("label", Ze, [
              e[12] || (e[12] = I("Item key prefix", -1)),
              v(a(ie), {
                id: "board-prefix",
                modelValue: V.value,
                "onUpdate:modelValue": e[2] || (e[2] = (s) => V.value = s),
                required: "",
                pattern: "[A-Z][A-Z0-9]{1,9}",
                maxlength: "10",
                disabled: i.value || !!y.value
              }, null, 8, ["modelValue", "disabled"])
            ]),
            n("p", Ge, " Keys look like " + k(V.value || "WORK") + "-1. The prefix must be unique in this installation. ", 1)
          ], 64)) : (l(), o(P, { key: 1 }, [
            a(ae) ? (l(), o("p", He, "Loading packs…")) : g("", !0),
            a(J) ? (l(), o("div", Ye, [
              n("p", Qe, k(a(J)), 1),
              v(a(B), {
                label: "Reload packs",
                severity: "secondary",
                outlined: "",
                onClick: e[3] || (e[3] = (s) => a(A)())
              })
            ])) : g("", !0),
            v(a(Ae), {
              modelValue: h.value,
              "onUpdate:modelValue": e[4] || (e[4] = (s) => h.value = s),
              class: "work-pack-choices",
              options: Q.value,
              optionLabel: "title",
              optionValue: "id",
              optionDisabled: "disabled",
              allowEmpty: !1,
              disabled: i.value || !!y.value,
              "aria-label": "Board pack"
            }, {
              option: S(({ option: s }) => [
                n("span", Xe, [
                  n("span", ea, [
                    v(a(D), {
                      icon: s.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    n("strong", null, k(s.title), 1),
                    s.version ? (l(), o("span", aa, k(s.version), 1)) : g("", !0)
                  ]),
                  n("span", ta, k(s.description), 1),
                  s.disabled ? (l(), o("span", la, k(s.unavailable), 1)) : g("", !0)
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "options", "disabled"]),
            h.value ? (l(), o("label", oa, [
              v(a(Re), {
                modelValue: f.value,
                "onUpdate:modelValue": e[5] || (e[5] = (s) => f.value = s),
                disabled: i.value || !!y.value,
                "aria-label": "Include starter items"
              }, null, 8, ["modelValue", "disabled"]),
              e[13] || (e[13] = I("Include starter items", -1))
            ])) : g("", !0),
            Z.value ? (l(), o("div", sa, [
              n("span", { id: a(le) }, "Board app", 8, ia),
              v(a(De), {
                "model-value": j.value,
                options: a(F),
                optionLabel: "title",
                optionValue: "id",
                placeholder: "Choose an app",
                "aria-labelledby": a(le),
                appendTo: "self",
                disabled: i.value || !!y.value,
                "onUpdate:modelValue": e[6] || (e[6] = (s) => X.value = s)
              }, null, 8, ["model-value", "options", "aria-labelledby", "disabled"]),
              e[14] || (e[14] = n("span", { class: "work-muted work-small" }, "Opens the board from Work navigation.", -1))
            ])) : g("", !0),
            M.value.length ? (l(), o("fieldset", {
              key: 4,
              disabled: i.value || !!y.value,
              class: "work-settings-fieldset work-stack"
            }, [
              (l(!0), o(P, null, se(M.value, (s) => (l(), o("section", {
                key: h.value + ":" + s.id,
                class: "work-settings-card work-stack work-tight"
              }, [
                n("h3", null, k(s.title), 1),
                a(z).state.value === "ready" ? (l(), o("wc-schema-form", {
                  key: 0,
                  class: "work-config-widget",
                  disabled: i.value || !!y.value || void 0,
                  schema: JSON.stringify(s.schema),
                  config: JSON.stringify(x.value[s.id] ?? Y),
                  choices: JSON.stringify({ board_item_types: [] }),
                  onConfigChanged: (q) => x.value[s.id] = a(de)(q),
                  onValidityChanged: (q) => R(s.id, a(de)(q))
                }, null, 40, na)) : a(z).state.value === "failed" ? (l(), o("p", ua, [
                  e[15] || (e[15] = I("The configuration form is unavailable. ", -1)),
                  v(a(B), {
                    label: "Reload configuration form",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: e[7] || (e[7] = (q) => a(z).load())
                  })
                ])) : (l(), o("p", da, "The configuration form is loading."))
              ]))), 128))
            ], 8, ra)) : g("", !0),
            n("div", ca, [
              n("strong", null, k(b.value), 1),
              w.value ? (l(), o("p", va, k(w.value), 1)) : g("", !0),
              n("span", ma, k(V.value) + "-1", 1),
              n("p", fa, k(N.value?.title), 1)
            ])
          ], 64)),
          _.value ? (l(), o("p", ka, k(_.value), 1)) : g("", !0),
          n("footer", pa, [
            v(a(B), {
              label: u.value === 1 ? "Cancel" : "Back",
              severity: "secondary",
              disabled: i.value || !!y.value,
              onClick: e[8] || (e[8] = (s) => u.value === 1 ? $("close") : u.value = 1),
              outlined: ""
            }, null, 8, ["label", "disabled"]),
            v(a(B), {
              type: "submit",
              label: u.value === 1 ? "Continue" : y.value ? "Save description" : "Create board",
              loading: i.value,
              disabled: !d.value || i.value
            }, null, 8, ["label", "loading", "disabled"])
          ])
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "busy"]));
  }
});
function ya() {
  const m = c([]), C = c(!0), p = c(""), $ = c(""), b = c(!1), w = O(() => m.value.filter((u) => `${u.title} ${u.description ?? ""} ${u.key_prefix ?? ""}`.toLocaleLowerCase().includes($.value.trim().toLocaleLowerCase()))), V = Le();
  async function h(u = !1) {
    const i = V();
    u && (C.value = !0, p.value = "");
    try {
      const _ = await re.boards();
      if (!i()) return;
      m.value = _, b.value = !0, p.value = "";
    } catch (_) {
      i() && (p.value = fe(_, "Could not load boards."));
    } finally {
      i() && (C.value = !1);
    }
  }
  const f = /* @__PURE__ */ new Map();
  return E(m, (u) => {
    for (const [i, _] of f) u.some((L) => L.board_id === i) || (_(), f.delete(i));
    for (const i of u) f.has(i.board_id) || f.set(i.board_id, Ce(`component.${i.board_id}`, () => {
      h();
    }));
  }), ce(h), he(() => {
    V();
    for (const u of f.values()) u();
  }), { boards: m, loading: C, error: p, search: $, visibleBoards: w, hasLoaded: b, load: h };
}
const ga = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, ha = {
  key: 1,
  class: "kx-err work-alert-actions"
}, wa = { role: "alert" }, _a = {
  key: 0,
  class: "picker-group"
}, Ca = { class: "picker-list" }, $a = ["aria-label", "aria-describedby", "aria-current", "disabled", "onClick"], xa = { class: "picker-name" }, Sa = ["id"], Va = {
  key: 3,
  class: "picker-message",
  role: "status"
}, Ba = ["route", "board-id", "focus-back"], Ia = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, La = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, Ua = /* @__PURE__ */ ee({
  __name: "AdminApp",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(m, { emit: C }) {
    const p = m, $ = C, b = c(!1), w = c(!1);
    async function V() {
      if (w.value) return !1;
      if (!b.value) return !0;
      w.value = !0;
      try {
        return await ne.confirm({ header: "Discard changes?", message: "Your unsaved board settings will be discarded.", acceptLabel: "Discard", rejectLabel: "Keep editing" });
      } finally {
        w.value = !1;
      }
    }
    const h = c(!1), f = c(""), u = c(""), i = c(!1), _ = c(!1), L = c(!0), F = c(), ae = c(), J = c(), { boards: A, loading: te, error: y, search: x, visibleBoards: U, hasLoaded: Y, load: M } = ya(), z = ve(), K = O(() => [
      { heading: "Available", boards: U.value.filter((d) => G(d.access)) },
      { heading: "Admin access required", boards: U.value.filter((d) => !G(d.access)) }
    ].filter((d) => d.boards.length));
    let R = !0;
    E(x, () => {
      R = !1;
    });
    const T = c("");
    E(b, (d) => $("dirty-change", d), { flush: "sync" });
    function W(d) {
      p.route !== void 0 && d !== p.route && $("navigate", d);
    }
    function Q(d) {
      const r = f.value;
      !r || p.route === void 0 || (T.value = d, W(d ? encodeURIComponent(r) + "/" + d : encodeURIComponent(r)));
    }
    function N(d, r = !0) {
      R = !1, h.value = r, r && F.value?.focus({ preventScroll: !0 }), u.value = f.value = d, Q("general");
    }
    E(() => p.route, (d) => {
      if (d === void 0) return;
      const [r, ...t] = d.split("/");
      let e;
      try {
        e = decodeURIComponent(r ?? "");
      } catch {
        return;
      }
      e && (R = !1), e !== f.value && (f.value = e, e && (u.value = e), h.value = !1, b.value = !1), T.value = t.join("/");
    }, { immediate: !0 });
    async function Z() {
      return await V() ? (b.value = !1, f.value = "", T.value = "", W(""), await _e(), (ae.value?.querySelector('[aria-current="true"]') ?? J.value?.querySelector("input"))?.focus(), !0) : !1;
    }
    function X() {
      R = !1, i.value = !0;
    }
    E(A, (d) => {
      if (u.value && !d.some((t) => t.board_id === u.value && G(t.access)) && (u.value = f.value = "", b.value = !1), !R) return;
      R = !1;
      const r = d[0];
      d.length === 1 && r && G(r.access) && N(r.board_id, !1);
    });
    async function j() {
      L.value = !0;
      try {
        _.value = await qe("kickside-work-board-settings");
      } finally {
        L.value = !1;
      }
    }
    ce(async () => {
      _.value || await j();
    });
    async function le(d) {
      i.value = !1, await M(), N(d);
    }
    return (d, r) => (l(), o("main", {
      class: oe(["kx-shell kx-settings-shell work-admin-shell", { "work-board-selected": f.value && _.value }])
    }, [
      !f.value || !_.value ? (l(), H(Ue, {
        key: 0,
        settings: "",
        class: "work-board-directory",
        title: "Boards",
        count: a(Y) ? a(A).length : void 0
      }, {
        actions: S(() => [
          v(ze, {
            "create-label": "Create board",
            onCreate: X,
            onDefaults: r[0] || (r[0] = (t) => a(ne).navigate("/system/settings"))
          })
        ]),
        toolbar: S(() => [
          n("div", {
            ref_key: "searchField",
            ref: J,
            class: "picker-search"
          }, [
            v(a($e), null, {
              default: S(() => [
                v(a(xe), null, {
                  default: S(() => [
                    v(a(D), {
                      icon: "tabler:search",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                v(a(ie), {
                  type: "search",
                  modelValue: a(x),
                  "onUpdate:modelValue": r[1] || (r[1] = (t) => we(x) ? x.value = t : null),
                  class: "picker-search-input",
                  "aria-label": "Search boards",
                  placeholder: "Search boards…"
                }, null, 8, ["modelValue"]),
                a(x) ? (l(), H(a(B), {
                  key: 0,
                  type: "button",
                  text: "",
                  severity: "secondary",
                  class: "picker-search-clear",
                  "aria-label": "Clear search",
                  onClick: r[2] || (r[2] = (t) => {
                    x.value = "", J.value?.querySelector("input")?.focus();
                  })
                }, {
                  icon: S(() => [
                    v(a(D), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                })) : g("", !0)
              ]),
              _: 1
            })
          ], 512)
        ]),
        default: S(() => [
          a(te) ? (l(), o("p", ga, "Loading boards…")) : a(y) ? (l(), o("div", ha, [
            n("p", wa, k(a(y)), 1),
            v(a(B), {
              label: "Retry",
              severity: "secondary",
              outlined: "",
              onClick: r[3] || (r[3] = (t) => a(M)(!0))
            }, {
              icon: S(() => [
                v(a(D), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })
          ])) : g("", !0),
          K.value.length ? (l(), o("ul", {
            key: 2,
            ref_key: "list",
            ref: ae,
            class: "picker-list"
          }, [
            (l(!0), o(P, null, se(K.value, (t) => (l(), o("li", {
              key: t.heading
            }, [
              K.value.length > 1 || t.heading !== "Available" ? (l(), o("h2", _a, k(t.heading), 1)) : g("", !0),
              n("ul", Ca, [
                (l(!0), o(P, null, se(t.boards, (e) => (l(), o("li", {
                  key: e.board_id
                }, [
                  n("button", {
                    type: "button",
                    class: "picker-row work-rail-row",
                    "aria-label": "Settings for " + (e.title || "Untitled board"),
                    "aria-describedby": a(z) + "-" + e.board_id,
                    "aria-current": u.value === e.board_id ? "true" : void 0,
                    disabled: !a(G)(e.access),
                    onClick: (s) => N(e.board_id)
                  }, [
                    n("span", xa, k(e.title || "Untitled board"), 1),
                    n("span", {
                      id: a(z) + "-" + e.board_id,
                      class: "work-sr-only"
                    }, [
                      e.key_prefix ? (l(), o(P, { key: 0 }, [
                        I(k(e.key_prefix) + " · ", 1)
                      ], 64)) : g("", !0),
                      I(k(e.open_count ?? 0) + "/" + k(e.item_count ?? 0) + " open", 1),
                      a(G)(e.access) ? g("", !0) : (l(), o(P, { key: 1 }, [
                        I(" · Admin access required")
                      ], 64))
                    ], 8, Sa)
                  ], 8, $a)
                ]))), 128))
              ])
            ]))), 128))
          ], 512)) : g("", !0),
          a(Y) && !a(te) && !a(y) && !a(U).length ? (l(), o("p", Va, k(a(A).length ? "No boards match. Try another name or key." : "Create a board or ask a board administrator to grant you access."), 1)) : g("", !0)
        ]),
        _: 1
      }, 8, ["count"])) : g("", !0),
      n("section", {
        ref_key: "detail",
        ref: F,
        class: "work-admin-main",
        "aria-label": "Board settings detail",
        tabindex: "-1"
      }, [
        f.value && _.value ? (l(), o("kickside-work-board-settings", {
          route: p.route === void 0 ? void 0 : T.value,
          onNavigate: r[4] || (r[4] = me((t) => Q(t.detail.route), ["stop"])),
          key: f.value,
          "board-id": f.value,
          embedded: "true",
          "focus-back": String(h.value),
          onBackToBoards: Z,
          onDirtyChange: r[5] || (r[5] = (t) => b.value = t.detail.dirty)
        }, null, 40, Ba)) : f.value && L.value ? (l(), o("p", Ia, "Loading board settings…")) : f.value ? (l(), o("p", La, [
          r[7] || (r[7] = I("Board settings are unavailable.", -1)),
          v(a(B), {
            label: "Back to boards",
            severity: "secondary",
            text: "",
            onClick: Z
          }),
          v(a(B), {
            label: "Reload settings",
            severity: "secondary",
            outlined: "",
            onClick: j
          }, {
            icon: S(() => [
              v(a(D), { icon: "tabler:refresh" })
            ]),
            _: 1
          })
        ])) : a(Y) && !a(y) ? (l(), H(Fe, {
          key: 3,
          icon: "tabler:adjustments",
          title: a(A).length ? "Choose a board" : "No boards yet",
          hint: a(A).length ? "Select a board to manage its items, workflow, access and plugins." : "Create a board to set up its items, workflow, access and plugins."
        }, null, 8, ["title", "hint"])) : g("", !0)
      ], 512),
      v(ba, {
        visible: i.value,
        onClose: r[6] || (r[6] = (t) => i.value = !1),
        onCreated: le
      }, null, 8, ["visible"])
    ], 2));
  }
}), Da = /* @__PURE__ */ ee({
  __name: "AdminRoot",
  setup(m) {
    const C = ke(), p = pe();
    return ($, b) => (l(), H(Ua, {
      route: a(C).route,
      onNavigate: b[0] || (b[0] = (w) => a(p)("navigate", { route: w })),
      onDirtyChange: b[1] || (b[1] = (w) => a(p)("dirty-change", { dirty: w }))
    }, null, 8, ["route"]));
  }
}), Ma = { rootComponent: Da, plugins: [be] };
export {
  Ma as config
};
