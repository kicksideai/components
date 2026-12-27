import { u as ue, a as ve, b as fe, P as me } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as ae, openBlock as t, createElementBlock as o, createElementVNode as n, normalizeClass as le, createVNode as d, unref as e, toDisplayString as f, renderSlot as ke, createTextVNode as A, createCommentVNode as h, createBlock as P, createSlots as be, withCtx as B, Fragment as E, ref as u, computed as Z, watch as F, withModifiers as de, renderList as se, onUnmounted as pe, useId as ye, isRef as ge, nextTick as he } from "vue";
import { on as we, host as re } from "@wippy-fe/proxy";
import I from "primevue/button";
import _e from "primevue/iconfield";
import Ce from "primevue/inputicon";
import oe from "primevue/inputtext";
import { u as $e, a as xe, c as Se, p as Ve, _ as Be, e as ne, w as ie, f as ce, l as Ie, b as W, d as Le } from "./usePackDiscovery-FybHp_Cg.js";
import { Icon as R } from "@iconify/vue";
import Ue from "primevue/selectbutton";
import De from "primevue/toggleswitch";
import Te from "primevue/textarea";
import { u as Ae, e as Re } from "./mount-BIPmh404.js";
import { u as Ne } from "./systemTabs-DnwCaUPH.js";
const qe = ["role"], Oe = { class: "kx-empty-title" }, Pe = {
  key: 0,
  class: "kx-empty-sub"
}, Ee = /* @__PURE__ */ ae({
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
    return (_, m) => (t(), o("div", {
      class: "kx-empty",
      role: v.tone === "error" ? "alert" : void 0
    }, [
      n("div", {
        class: le(["kx-empty-ico", v.tone])
      }, [
        d(e(R), {
          icon: v.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      n("div", Oe, f(v.title), 1),
      v.hint || _.$slots.hint ? (t(), o("p", Pe, [
        ke(_.$slots, "hint", {}, () => [
          A(f(v.hint), 1)
        ])
      ])) : h("", !0),
      v.cta ? (t(), P(e(I), {
        key: 1,
        label: v.cta,
        onClick: m[0] || (m[0] = (C) => _.$emit("cta"))
      }, be({ _: 2 }, [
        v.ctaIcon ? {
          name: "icon",
          fn: B(({ class: C }) => [
            d(e(R), {
              icon: v.ctaIcon,
              class: le(C),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : h("", !0)
    ], 8, qe));
  }
}), Fe = /* @__PURE__ */ ae({
  __name: "SettingsDirectoryActions",
  props: {
    createLabel: {}
  },
  emits: ["create", "defaults"],
  setup(v) {
    return (_, m) => (t(), o(E, null, [
      d(e(I), {
        type: "button",
        text: "",
        "aria-label": v.createLabel,
        title: v.createLabel,
        onClick: m[0] || (m[0] = (C) => _.$emit("create"))
      }, {
        icon: B(() => [
          d(e(R), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      }, 8, ["aria-label", "title"]),
      d(e(I), {
        type: "button",
        text: "",
        "aria-label": "Application defaults",
        title: "Application defaults",
        onClick: m[1] || (m[1] = (C) => _.$emit("defaults"))
      }, {
        icon: B(() => [
          d(e(R), {
            icon: "tabler:settings",
            "aria-hidden": "true"
          })
        ]),
        _: 1
      })
    ], 64));
  }
}), ze = { class: "work-stack work-tight" }, Ke = { class: "work-muted work-small" }, je = { class: "work-muted work-small" }, Je = { class: "work-stack work-tight" }, Me = { class: "work-stack work-tight" }, We = { class: "work-stack work-tight" }, Ze = { class: "work-muted work-small" }, Ge = {
  key: 0,
  class: "work-muted",
  role: "status"
}, He = {
  key: 1,
  class: "kx-err work-alert-actions"
}, Ye = { role: "alert" }, Qe = { class: "work-pack-choice" }, Xe = { class: "work-row" }, ea = {
  key: 0,
  class: "work-muted work-small"
}, aa = { class: "work-muted work-small" }, ta = {
  key: 0,
  class: "work-pack-unavailable"
}, la = {
  key: 2,
  class: "work-row work-small"
}, sa = ["disabled"], oa = ["disabled", "schema", "config", "choices", "onConfigChanged", "onValidityChanged"], ia = {
  key: 1,
  role: "alert",
  class: "kx-err"
}, ra = {
  key: 2,
  role: "status",
  class: "work-muted work-small"
}, na = { class: "work-settings-card work-stack work-tight" }, ua = {
  key: 0,
  class: "work-muted work-small"
}, da = { class: "work-mono work-muted" }, ca = { class: "work-muted work-small" }, va = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, fa = { class: "work-dialog-actions" }, ma = /* @__PURE__ */ ae({
  __name: "CreateBoard",
  props: {
    visible: { type: Boolean }
  },
  emits: ["close", "created"],
  setup(v, { emit: _ }) {
    const m = v, C = _, w = u(""), k = u(""), S = u("WORK"), $ = u(""), V = u(!1), l = u(1), i = u(!1), x = u(""), { packs: U, loading: G, error: H, load: Y, reset: Q } = $e(), b = u(""), N = u({}), D = u(/* @__PURE__ */ new Set()), q = {}, z = Z(() => {
      const p = U.value.find((a) => a.id === $.value);
      return !p || !xe(p) ? [] : p.plugins.flatMap((a) => a.config_schema && Se(a.config_schema).length ? [{ id: a.plugin, title: a.title || "Required plugin", schema: a.config_schema }] : []);
    }), O = Ae("wc-schema-form"), M = u(/* @__PURE__ */ new Set());
    F(z, (p) => {
      M.value = new Set(p.map((a) => a.id)), p.length && O.load();
    }, { immediate: !0 }), F($, () => {
      N.value = {}, D.value.clear();
    });
    function te(p, a) {
      M.value.delete(p), a.valid ? D.value.delete(p) : D.value.add(p);
    }
    let K = crypto.randomUUID(), L = "";
    const j = Z(() => [{ id: "", title: "Empty board", description: "Set up the fields and process in Board settings.", icon: "tabler:square", version: "", disabled: !1 }, ...U.value.map(Ve)]), J = Z(() => j.value.find((p) => p.id === $.value)), X = Z(() => !!w.value.trim() && /^[A-Z][A-Z0-9]{1,9}$/.test(S.value) && !!J.value && !J.value.disabled && !D.value.size && (l.value === 1 || !M.value.size));
    F(() => m.visible, (p) => {
      Q(), p && (b.value = "", N.value = {}, D.value.clear(), l.value = 1, x.value = "", w.value = "", k.value = "", S.value = "WORK", $.value = "", V.value = !1, K = crypto.randomUUID(), L = "", Y());
    }, { immediate: !0 });
    async function ee() {
      if (!X.value || i.value) return;
      if (l.value === 1) {
        l.value = 2;
        return;
      }
      i.value = !0, x.value = "";
      const p = $.value ? { pack: $.value, version: J.value?.version, starter: V.value, ...Object.keys(N.value).length ? { plugin_configs: N.value } : {} } : {}, a = { key_prefix: S.value }, s = JSON.stringify([w.value.trim(), k.value, a, p]);
      L && L !== s && (K = crypto.randomUUID()), L = s;
      try {
        if (!b.value) {
          const T = await ie.createBoard(w.value.trim(), a, K, p);
          b.value = T.board_id;
        }
        k.value && await ie.updateBoard(b.value, { description: k.value }), C("created", b.value), C("close");
      } catch (T) {
        x.value = (b.value ? "Board created. Description was not saved. " : "") + ce(T, "Could not save the board.");
      } finally {
        i.value = !1;
      }
    }
    return (p, a) => (t(), P(Be, {
      visible: v.visible,
      label: "New board",
      busy: i.value,
      onClose: a[8] || (a[8] = (s) => C("close"))
    }, {
      default: B(() => [
        n("form", {
          class: "work-dialog-box",
          onSubmit: de(ee, ["prevent"])
        }, [
          n("header", ze, [
            n("span", Ke, "Step " + f(l.value) + " of 2", 1),
            n("h2", null, f(l.value === 1 ? "Name your board" : "Choose a pack"), 1),
            n("p", je, f(l.value === 1 ? "Give this work a home and a recognizable item key." : "Packs give your board a starting process and settings you can edit later."), 1)
          ]),
          l.value === 1 ? (t(), o(E, { key: 0 }, [
            n("label", Je, [
              a[9] || (a[9] = A("Title", -1)),
              d(e(oe), {
                id: "board-title",
                modelValue: w.value,
                "onUpdate:modelValue": a[0] || (a[0] = (s) => w.value = s),
                autofocus: "",
                required: "",
                disabled: i.value || !!b.value,
                placeholder: "Team delivery"
              }, null, 8, ["modelValue", "disabled"])
            ]),
            n("label", Me, [
              a[10] || (a[10] = A("Description", -1)),
              d(e(Te), {
                id: "board-description",
                modelValue: k.value,
                "onUpdate:modelValue": a[1] || (a[1] = (s) => k.value = s),
                rows: "3",
                disabled: i.value || !!b.value,
                placeholder: "What does this board help the team deliver?"
              }, null, 8, ["modelValue", "disabled"])
            ]),
            n("label", We, [
              a[11] || (a[11] = A("Item key prefix", -1)),
              d(e(oe), {
                id: "board-prefix",
                modelValue: S.value,
                "onUpdate:modelValue": a[2] || (a[2] = (s) => S.value = s),
                required: "",
                pattern: "[A-Z][A-Z0-9]{1,9}",
                maxlength: "10",
                disabled: i.value || !!b.value
              }, null, 8, ["modelValue", "disabled"])
            ]),
            n("p", Ze, " Keys look like " + f(S.value || "WORK") + "-1. The prefix must be unique in this installation. ", 1)
          ], 64)) : (t(), o(E, { key: 1 }, [
            e(G) ? (t(), o("p", Ge, "Loading packs…")) : h("", !0),
            e(H) ? (t(), o("div", He, [
              n("p", Ye, f(e(H)), 1),
              d(e(I), {
                label: "Reload packs",
                severity: "secondary",
                outlined: "",
                onClick: a[3] || (a[3] = (s) => e(Y)())
              })
            ])) : h("", !0),
            d(e(Ue), {
              modelValue: $.value,
              "onUpdate:modelValue": a[4] || (a[4] = (s) => $.value = s),
              class: "work-pack-choices",
              options: j.value,
              optionLabel: "title",
              optionValue: "id",
              optionDisabled: "disabled",
              allowEmpty: !1,
              disabled: i.value || !!b.value,
              "aria-label": "Board pack"
            }, {
              option: B(({ option: s }) => [
                n("span", Qe, [
                  n("span", Xe, [
                    d(e(R), {
                      icon: s.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    n("strong", null, f(s.title), 1),
                    s.version ? (t(), o("span", ea, f(s.version), 1)) : h("", !0)
                  ]),
                  n("span", aa, f(s.description), 1),
                  s.disabled ? (t(), o("span", ta, f(s.unavailable), 1)) : h("", !0)
                ])
              ]),
              _: 1
            }, 8, ["modelValue", "options", "disabled"]),
            $.value ? (t(), o("label", la, [
              d(e(De), {
                modelValue: V.value,
                "onUpdate:modelValue": a[5] || (a[5] = (s) => V.value = s),
                disabled: i.value || !!b.value,
                "aria-label": "Include starter items"
              }, null, 8, ["modelValue", "disabled"]),
              a[12] || (a[12] = A("Include starter items", -1))
            ])) : h("", !0),
            z.value.length ? (t(), o("fieldset", {
              key: 3,
              disabled: i.value || !!b.value,
              class: "work-settings-fieldset work-stack"
            }, [
              (t(!0), o(E, null, se(z.value, (s) => (t(), o("section", {
                key: $.value + ":" + s.id,
                class: "work-settings-card work-stack work-tight"
              }, [
                n("h3", null, f(s.title), 1),
                e(O).state.value === "ready" ? (t(), o("wc-schema-form", {
                  key: 0,
                  class: "work-config-widget",
                  disabled: i.value || !!b.value || void 0,
                  schema: JSON.stringify(s.schema),
                  config: JSON.stringify(N.value[s.id] ?? q),
                  choices: JSON.stringify({ board_item_types: [] }),
                  onConfigChanged: (T) => N.value[s.id] = e(ne)(T),
                  onValidityChanged: (T) => te(s.id, e(ne)(T))
                }, null, 40, oa)) : e(O).state.value === "failed" ? (t(), o("p", ia, [
                  a[13] || (a[13] = A("The configuration form is unavailable. ", -1)),
                  d(e(I), {
                    label: "Reload configuration form",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    onClick: a[6] || (a[6] = (T) => e(O).load())
                  })
                ])) : (t(), o("p", ra, "The configuration form is loading."))
              ]))), 128))
            ], 8, sa)) : h("", !0),
            n("div", na, [
              n("strong", null, f(w.value), 1),
              k.value ? (t(), o("p", ua, f(k.value), 1)) : h("", !0),
              n("span", da, f(S.value) + "-1", 1),
              n("p", ca, f(J.value?.title), 1)
            ])
          ], 64)),
          x.value ? (t(), o("p", va, f(x.value), 1)) : h("", !0),
          n("footer", fa, [
            d(e(I), {
              label: l.value === 1 ? "Cancel" : "Back",
              severity: "secondary",
              disabled: i.value || !!b.value,
              onClick: a[7] || (a[7] = (s) => l.value === 1 ? C("close") : l.value = 1),
              outlined: ""
            }, null, 8, ["label", "disabled"]),
            d(e(I), {
              type: "submit",
              label: l.value === 1 ? "Continue" : b.value ? "Save description" : "Create board",
              loading: i.value,
              disabled: !X.value || i.value
            }, null, 8, ["label", "loading", "disabled"])
          ])
        ], 32)
      ]),
      _: 1
    }, 8, ["visible", "busy"]));
  }
});
function ka() {
  const v = u([]), _ = u(!0), m = u(""), C = u(""), w = u(!1), k = Z(() => v.value.filter((l) => `${l.title} ${l.description ?? ""} ${l.key_prefix ?? ""}`.toLocaleLowerCase().includes(C.value.trim().toLocaleLowerCase()))), S = Ie();
  async function $(l = !1) {
    const i = S();
    l && (_.value = !0, m.value = "");
    try {
      const x = await ie.boards();
      if (!i()) return;
      v.value = x, w.value = !0, m.value = "";
    } catch (x) {
      i() && (m.value = ce(x, "Could not load boards."));
    } finally {
      i() && (_.value = !1);
    }
  }
  const V = /* @__PURE__ */ new Map();
  return F(v, (l) => {
    for (const [i, x] of V) l.some((U) => U.board_id === i) || (x(), V.delete(i));
    for (const i of l) V.has(i.board_id) || V.set(i.board_id, we(`component.${i.board_id}`, () => {
      $();
    }));
  }), ue($), pe(() => {
    S();
    for (const l of V.values()) l();
  }), { boards: v, loading: _, error: m, search: C, visibleBoards: k, hasLoaded: w, load: $ };
}
const ba = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, pa = {
  key: 1,
  class: "kx-err work-alert-actions"
}, ya = { role: "alert" }, ga = {
  key: 0,
  class: "picker-group"
}, ha = { class: "picker-list" }, wa = ["aria-label", "aria-describedby", "aria-current", "disabled", "onClick"], _a = { class: "picker-name" }, Ca = ["id"], $a = {
  key: 3,
  class: "picker-message",
  role: "status"
}, xa = ["route", "board-id", "focus-back"], Sa = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, Va = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, Ba = /* @__PURE__ */ ae({
  __name: "AdminApp",
  props: {
    route: {}
  },
  emits: ["navigate", "dirty-change"],
  setup(v, { emit: _ }) {
    const m = v, C = _, w = Ne("settings"), k = u(!1), S = u(!1);
    async function $() {
      if (S.value) return !1;
      if (!k.value) return !0;
      S.value = !0;
      try {
        return await re.confirm({ header: "Discard changes?", message: "Your unsaved board settings will be discarded.", acceptLabel: "Discard", rejectLabel: "Keep editing" });
      } finally {
        S.value = !1;
      }
    }
    const V = u(!1), l = u(""), i = u(""), x = u(!1), U = u(!1), G = u(!0), H = u(), Y = u(), Q = u(), { boards: b, loading: N, error: D, search: q, visibleBoards: z, hasLoaded: O, load: M } = ka(), te = ye(), K = Z(() => [
      { heading: "Available", boards: z.value.filter((c) => W(c.access)) },
      { heading: "Admin access required", boards: z.value.filter((c) => !W(c.access)) }
    ].filter((c) => c.boards.length));
    let L = !0;
    F(q, () => {
      L = !1;
    });
    const j = u("");
    F(k, (c) => C("dirty-change", c), { flush: "sync" });
    function J(c) {
      m.route !== void 0 && c !== m.route && C("navigate", c);
    }
    function X(c) {
      const r = l.value;
      !r || m.route === void 0 || (j.value = c, J(c ? encodeURIComponent(r) + "/" + c : encodeURIComponent(r)));
    }
    function ee(c, r = !0) {
      L = !1, V.value = r, r && H.value?.focus({ preventScroll: !0 }), i.value = l.value = c, X("general");
    }
    F(() => m.route, (c) => {
      if (c === void 0) return;
      const [r, ...g] = c.split("/");
      let y;
      try {
        y = decodeURIComponent(r ?? "");
      } catch {
        return;
      }
      y && (L = !1), y !== l.value && (l.value = y, y && (i.value = y), V.value = !1, k.value = !1), j.value = g.join("/");
    }, { immediate: !0 });
    async function p() {
      return await $() ? (k.value = !1, l.value = "", j.value = "", J(""), await he(), (Y.value?.querySelector('[aria-current="true"]') ?? Q.value?.querySelector("input"))?.focus(), !0) : !1;
    }
    function a() {
      L = !1, x.value = !0;
    }
    F(b, (c) => {
      if (i.value && !c.some((g) => g.board_id === i.value && W(g.access)) && (i.value = l.value = "", k.value = !1), !L) return;
      L = !1;
      const r = c[0];
      c.length === 1 && r && W(r.access) && ee(r.board_id, !1);
    });
    async function s() {
      G.value = !0;
      try {
        U.value = await Re("kickside-work-board-settings");
      } finally {
        G.value = !1;
      }
    }
    ue(async () => {
      U.value || await s();
    });
    async function T(c) {
      x.value = !1, await M(), ee(c);
    }
    return (c, r) => (t(), o("main", {
      class: le(["kx-shell kx-settings-shell work-admin-shell", { "work-board-selected": l.value && U.value }])
    }, [
      !l.value || !U.value ? (t(), P(Le, {
        key: 0,
        settings: "",
        class: "work-board-directory",
        title: "Boards",
        count: e(O) ? e(b).length : void 0
      }, {
        actions: B(() => [
          e(w) ? (t(), P(Fe, {
            key: 0,
            "create-label": "Create board",
            onCreate: a,
            onDefaults: r[0] || (r[0] = (g) => e(re).navigate("/system/settings"))
          })) : (t(), P(e(I), {
            key: 1,
            type: "button",
            text: "",
            "aria-label": "Create board",
            title: "Create board",
            onClick: a
          }, {
            icon: B(() => [
              d(e(R), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }))
        ]),
        toolbar: B(() => [
          n("div", {
            ref_key: "searchField",
            ref: Q,
            class: "picker-search"
          }, [
            d(e(_e), null, {
              default: B(() => [
                d(e(Ce), null, {
                  default: B(() => [
                    d(e(R), {
                      icon: "tabler:search",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }),
                d(e(oe), {
                  type: "search",
                  modelValue: e(q),
                  "onUpdate:modelValue": r[1] || (r[1] = (g) => ge(q) ? q.value = g : null),
                  class: "picker-search-input",
                  "aria-label": "Search boards",
                  placeholder: "Search boards…"
                }, null, 8, ["modelValue"]),
                e(q) ? (t(), P(e(I), {
                  key: 0,
                  type: "button",
                  text: "",
                  severity: "secondary",
                  class: "picker-search-clear",
                  "aria-label": "Clear search",
                  onClick: r[2] || (r[2] = (g) => {
                    q.value = "", Q.value?.querySelector("input")?.focus();
                  })
                }, {
                  icon: B(() => [
                    d(e(R), {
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
        default: B(() => [
          e(N) ? (t(), o("p", ba, "Loading boards…")) : e(D) ? (t(), o("div", pa, [
            n("p", ya, f(e(D)), 1),
            d(e(I), {
              label: "Retry",
              severity: "secondary",
              outlined: "",
              onClick: r[3] || (r[3] = (g) => e(M)(!0))
            }, {
              icon: B(() => [
                d(e(R), {
                  icon: "tabler:refresh",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })
          ])) : h("", !0),
          K.value.length ? (t(), o("ul", {
            key: 2,
            ref_key: "list",
            ref: Y,
            class: "picker-list"
          }, [
            (t(!0), o(E, null, se(K.value, (g) => (t(), o("li", {
              key: g.heading
            }, [
              K.value.length > 1 || g.heading !== "Available" ? (t(), o("h2", ga, f(g.heading), 1)) : h("", !0),
              n("ul", ha, [
                (t(!0), o(E, null, se(g.boards, (y) => (t(), o("li", {
                  key: y.board_id
                }, [
                  n("button", {
                    type: "button",
                    class: "picker-row work-rail-row",
                    "aria-label": "Settings for " + (y.title || "Untitled board"),
                    "aria-describedby": e(te) + "-" + y.board_id,
                    "aria-current": i.value === y.board_id ? "true" : void 0,
                    disabled: !e(W)(y.access),
                    onClick: (La) => ee(y.board_id)
                  }, [
                    n("span", _a, f(y.title || "Untitled board"), 1),
                    n("span", {
                      id: e(te) + "-" + y.board_id,
                      class: "work-sr-only"
                    }, [
                      y.key_prefix ? (t(), o(E, { key: 0 }, [
                        A(f(y.key_prefix) + " · ", 1)
                      ], 64)) : h("", !0),
                      A(f(y.open_count ?? 0) + "/" + f(y.item_count ?? 0) + " open", 1),
                      e(W)(y.access) ? h("", !0) : (t(), o(E, { key: 1 }, [
                        A(" · Admin access required")
                      ], 64))
                    ], 8, Ca)
                  ], 8, wa)
                ]))), 128))
              ])
            ]))), 128))
          ], 512)) : h("", !0),
          e(O) && !e(N) && !e(D) && !e(z).length ? (t(), o("p", $a, f(e(b).length ? "No boards match. Try another name or key." : "Create a board or ask a board administrator to grant you access."), 1)) : h("", !0)
        ]),
        _: 1
      }, 8, ["count"])) : h("", !0),
      n("section", {
        ref_key: "detail",
        ref: H,
        class: "work-admin-main",
        "aria-label": "Board settings detail",
        tabindex: "-1"
      }, [
        l.value && U.value ? (t(), o("kickside-work-board-settings", {
          route: m.route === void 0 ? void 0 : j.value,
          onNavigate: r[4] || (r[4] = de((g) => X(g.detail.route), ["stop"])),
          key: l.value,
          "board-id": l.value,
          embedded: "true",
          "focus-back": String(V.value),
          onBackToBoards: p,
          onDirtyChange: r[5] || (r[5] = (g) => k.value = g.detail.dirty)
        }, null, 40, xa)) : l.value && G.value ? (t(), o("p", Sa, "Loading board settings…")) : l.value ? (t(), o("p", Va, [
          r[7] || (r[7] = A("Board settings are unavailable.", -1)),
          d(e(I), {
            label: "Back to boards",
            severity: "secondary",
            text: "",
            onClick: p
          }),
          d(e(I), {
            label: "Reload settings",
            severity: "secondary",
            outlined: "",
            onClick: s
          }, {
            icon: B(() => [
              d(e(R), { icon: "tabler:refresh" })
            ]),
            _: 1
          })
        ])) : e(O) && !e(D) ? (t(), P(Ee, {
          key: 3,
          icon: "tabler:adjustments",
          title: e(b).length ? "Choose a board" : "No boards yet",
          hint: e(b).length ? "Select a board to manage its items, workflow, access and plugins." : "Create a board to set up its items, workflow, access and plugins."
        }, null, 8, ["title", "hint"])) : h("", !0)
      ], 512),
      d(ma, {
        visible: x.value,
        onClose: r[6] || (r[6] = (g) => x.value = !1),
        onCreated: T
      }, null, 8, ["visible"])
    ], 2));
  }
}), Ia = /* @__PURE__ */ ae({
  __name: "AdminRoot",
  setup(v) {
    const _ = ve(), m = fe();
    return (C, w) => (t(), P(Ba, {
      route: e(_).route,
      onNavigate: w[0] || (w[0] = (k) => e(m)("navigate", { route: k })),
      onDirtyChange: w[1] || (w[1] = (k) => e(m)("dirty-change", { dirty: k }))
    }, null, 8, ["route"]));
  }
}), Ja = { rootComponent: Ia, plugins: [me] };
export {
  Ja as config
};
