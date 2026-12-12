import { u as ne, P as oe } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as q, useId as Z, openBlock as t, createElementBlock as i, unref as l, createElementVNode as d, toDisplayString as c, createCommentVNode as u, renderSlot as L, useModel as re, useSlots as ce, ref as k, watch as ue, normalizeClass as de, createVNode as o, createBlock as S, Transition as ve, withCtx as g, withDirectives as me, vShow as pe, mergeModels as he, onMounted as ye, resolveDynamicComponent as fe, createTextVNode as _, shallowRef as G, computed as w, reactive as ge, Fragment as K, createSlots as ke, renderList as _e } from "vue";
import { api as be, loadByTagName as xe, host as $e } from "@wippy-fe/proxy";
import { Icon as y } from "@iconify/vue";
import I from "primevue/button";
import we from "primevue/select";
import W from "primevue/tag";
import { K as Se, L as Ce, A as Te, u as Me, C as De, _ as Ee, m as Le, J as Q, j as Ne, d as V, x as Re, F as Be, a as X } from "./navigation-Cwa099jf.js";
const Ie = ["aria-labelledby"], Ve = {
  key: 0,
  class: "kx-settings-group-head"
}, qe = ["id"], Ue = {
  key: 0,
  class: "kx-settings-group-count"
}, Ae = { class: "kx-settings-group-list" }, P = /* @__PURE__ */ q({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(n) {
    const f = Z();
    return (r, v) => (t(), i("section", {
      class: "kx-settings-group",
      "aria-labelledby": n.title ? l(f) : void 0
    }, [
      n.title ? (t(), i("div", Ve, [
        d("h2", {
          id: l(f),
          class: "kx-settings-group-title"
        }, c(n.title), 9, qe),
        n.count !== void 0 ? (t(), i("span", Ue, c(n.count), 1)) : u("", !0)
      ])) : u("", !0),
      d("div", Ae, [
        L(r.$slots, "default")
      ])
    ], 8, Ie));
  }
}), Fe = { class: "kx-settings-item-head" }, Oe = { class: "kx-settings-item-main" }, Pe = { class: "kx-settings-item-line" }, ze = { class: "kx-settings-item-title" }, je = {
  key: 0,
  class: "kx-settings-item-desc"
}, He = {
  key: 1,
  class: "kx-settings-item-meta"
}, Je = { class: "kx-settings-item-actions" }, Ge = ["aria-expanded", "aria-controls", "aria-label"], Ke = ["id", "inert"], We = { class: "kx-settings-item-clip" }, Qe = { class: "kx-settings-item-body" }, Y = /* @__PURE__ */ q({
  __name: "SettingsItem",
  props: /* @__PURE__ */ he({
    title: {},
    description: {},
    expandLabel: {},
    keepMounted: { type: Boolean }
  }, {
    open: { type: Boolean, default: !1 },
    openModifiers: {}
  }),
  emits: ["update:open"],
  setup(n) {
    const f = n, r = re(n, "open"), v = ce(), p = Z(), C = k(r.value);
    return ue(r, (b) => {
      b && (C.value = !0);
    }), (b, $) => (t(), i("article", {
      class: de(["kx-settings-item", { "kx-settings-item-open": r.value && l(v).default }])
    }, [
      d("div", Fe, [
        d("div", Oe, [
          d("div", Pe, [
            d("h3", ze, c(n.title), 1),
            L(b.$slots, "status")
          ]),
          n.description ? (t(), i("p", je, c(n.description), 1)) : u("", !0),
          l(v).meta ? (t(), i("p", He, [
            L(b.$slots, "meta")
          ])) : u("", !0)
        ]),
        d("div", Je, [
          l(v).default ? (t(), i("button", {
            key: 0,
            type: "button",
            class: "kx-settings-item-expand",
            "aria-expanded": r.value,
            "aria-controls": l(p),
            "aria-label": (n.expandLabel || "Details") + " " + n.title,
            onClick: $[0] || ($[0] = (U) => r.value = !r.value)
          }, [
            d("span", null, c(n.expandLabel || "Details"), 1),
            o(l(y), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            })
          ], 8, Ge)) : u("", !0),
          L(b.$slots, "actions")
        ])
      ]),
      l(v).default ? (t(), S(ve, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: g(() => [
          C.value || f.keepMounted ? me((t(), i("div", {
            key: 0,
            id: l(p),
            inert: !r.value,
            class: "kx-settings-item-panel"
          }, [
            d("div", We, [
              d("div", Qe, [
                L(b.$slots, "default")
              ])
            ])
          ], 8, Ke)), [
            [pe, r.value]
          ]) : u("", !0)
        ]),
        _: 3
      })) : u("", !0)
    ], 2));
  }
});
async function Xe(n, f) {
  try {
    const { data: r } = await be.put("/api/v1/settings", { namespace: "kickside.mail", key: "driver", value: n, expected_revision: f });
    if (r?.success) return;
    throw Se(r, "Delivery service");
  } catch (r) {
    throw Ce(r, "Delivery service");
  }
}
const Ye = (n) => n instanceof Te && n.status === 409, Ze = {
  key: 0,
  class: "mail-provider-frame"
}, et = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, tt = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, z = /* @__PURE__ */ q({
  __name: "SettingsProvider",
  props: {
    config: {},
    editor: { default: "kickside-settings-provider" }
  },
  setup(n) {
    const f = k(!!customElements.get(n.editor)), r = k("");
    return ye(async () => {
      if (!f.value)
        try {
          await xe(n.editor, { timeoutMs: 8e3 }), f.value = !0;
        } catch (v) {
          r.value = v instanceof Error ? v.message : String(v);
        }
    }), (v, p) => f.value ? (t(), i("div", Ze, [
      (t(), S(fe(n.editor), {
        class: "mail-provider",
        "^config": JSON.stringify(n.config)
      }, null, 8, ["^config"]))
    ])) : r.value ? (t(), i("p", et, "The " + c(n.config.title) + " settings could not be loaded. " + c(r.value), 1)) : (t(), i("p", tt, [
      o(l(y), {
        icon: "tabler:loader-2",
        class: "spin",
        "aria-hidden": "true"
      }),
      _("Loading " + c(n.config.title) + " settings…", 1)
    ]));
  }
}), st = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, at = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, it = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, lt = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, nt = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "status"
}, ot = {
  key: 2,
  class: "kx-notice info mail-block",
  role: "status"
}, rt = { class: "mail-setting-control" }, ct = {
  key: 0,
  class: "mail-kind"
}, ut = { key: 1 }, dt = { class: "mail-service-option" }, vt = { class: "mail-kind" }, mt = {
  key: 0,
  class: "mail-sub"
}, pt = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, ht = {
  key: 0,
  class: "mail-test-result",
  role: "status"
}, yt = {
  key: 0,
  class: "kx-notice error mail-block"
}, ft = {
  key: 1,
  class: "kx-notice mail-block"
}, gt = {
  key: 2,
  class: "kx-notice info mail-block"
}, kt = {
  key: 3,
  class: "kx-notice error mail-block"
}, _t = { class: "mail-failure-body" }, bt = {
  key: 4,
  class: "kx-notice warn mail-block",
  role: "alert"
}, xt = /* @__PURE__ */ q({
  __name: "DeliverySettings",
  setup(n) {
    const f = k(!0), r = k(!1), v = k(""), p = G(), C = k(), b = X();
    async function $() {
      const e = b();
      try {
        const a = await Q.status();
        if (!e()) return;
        p.value = a, r.value = !1, v.value = "";
      } catch (a) {
        if (!e()) return;
        r.value = Ne(a), v.value = r.value ? "" : V(a, "Delivery settings could not be loaded.");
      } finally {
        e() && (f.value = !1);
      }
    }
    function U(e = "") {
      Re(C.value, "/system/mail" + e);
    }
    const N = w(() => p.value?.transports ?? []), m = w(() => N.value.find((e) => e.id === p.value?.driver?.id)), ee = w(() => N.value.map((e) => ({
      value: e.id,
      label: e.title,
      icon: e.icon,
      ready: e.ready,
      reason: e.reason
    }))), te = w(() => {
      const e = m.value;
      return e ? e.ready ? e.description : e.reason ?? e.description : "Choose the service that delivers your email.";
    }), T = k(!1), R = k(""), M = k("");
    async function se(e) {
      const a = p.value;
      if (!e || !a || e === a.driver?.id || T.value) return;
      const s = N.value.find((x) => x.id === e);
      if (s && !(a.driver && !await $e.confirm({
        header: `Send email through ${s.title}?`,
        message: `Email sent after this goes through ${s.title} instead of ${a.driver.label}.`,
        acceptLabel: `Use ${s.title}`,
        rejectLabel: "Cancel"
      }))) {
        T.value = !0, R.value = M.value = "";
        try {
          await Xe(e, a.driver_revision), M.value = `Mail now sends through ${s.title}.`;
        } catch (x) {
          Ye(x) ? M.value = "Someone changed the delivery service while you were here. It shows the current choice now." : R.value = V(x, "The delivery service could not be changed.");
        } finally {
          await $(), T.value = !1;
        }
      }
    }
    const j = (e) => ({ namespace: e.settings_ns, title: e.title, icon: e.icon, help: e.description }), H = w(() => N.value.filter((e) => e.id !== m.value?.id)), A = ge({}), ae = {
      namespace: "kickside.mail",
      title: "Sender",
      icon: "tabler:at",
      help: "Who recipients see the email from, where replies go, and how long Mail keeps the delivery log."
    }, h = G(), B = k(!1), D = k(""), E = k(""), ie = X();
    async function F() {
      const e = h.value?.message_id;
      if (!e) return;
      const a = ie();
      try {
        const s = await Be.get(e);
        a() && h.value?.message_id === e && (h.value = s, E.value = "");
      } catch (s) {
        a() && h.value?.message_id === e && (E.value = V(s, "The test email status could not be loaded."));
      }
    }
    ne(async () => {
      await $(), h.value?.status === "queued" && await F();
    }), Me("mail.activity", () => {
      h.value?.status === "queued" && F();
    });
    async function le() {
      B.value = !0, D.value = E.value = "", h.value = void 0;
      try {
        const e = await Q.sendTest();
        h.value = { message_id: e.message_id, status: "queued" }, await F();
      } catch (e) {
        D.value = V(e, "The test email could not be sent.");
      } finally {
        B.value = !1, $();
      }
    }
    const O = w(() => {
      const e = h.value?.last_error;
      if (e)
        return De(e.code, p.value?.driver?.label ?? "The service", "above") ?? { lead: "The service did not accept the test.", next: e.message };
    }), J = w(() => m.value ? "" : "Choose a service to send a test.");
    return (e, a) => (t(), i("section", {
      ref_key: "root",
      ref: C,
      class: "mail-delivery",
      "aria-label": "Mail delivery settings"
    }, [
      o(Ee, {
        title: "Mail",
        description: "How email leaves this workspace. Templates and their look are in System → Mail."
      }, {
        actions: g(() => [
          o(l(I), {
            label: "Templates",
            severity: "secondary",
            outlined: "",
            onClick: a[0] || (a[0] = (s) => U())
          }, {
            icon: g(() => [
              o(l(y), {
                icon: "tabler:template",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      f.value ? (t(), i("p", st, [
        o(l(y), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        a[3] || (a[3] = _("Loading delivery settings…", -1))
      ])) : r.value ? (t(), i("p", at, [
        o(l(y), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        a[4] || (a[4] = _("Ask an administrator to grant you access to mail delivery.", -1))
      ])) : v.value && !p.value ? (t(), i("div", it, [
        d("span", null, c(v.value), 1),
        o(l(I), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: a[1] || (a[1] = (s) => $())
        })
      ])) : p.value ? (t(), i(K, { key: 3 }, [
        v.value ? (t(), i("p", lt, c(v.value), 1)) : u("", !0),
        !p.value.configured && p.value.reason ? (t(), i("p", nt, [
          o(l(y), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          d("span", null, [
            a[5] || (a[5] = d("strong", null, "Mail is not set up yet.", -1)),
            _(" " + c(p.value.reason), 1)
          ])
        ])) : u("", !0),
        M.value ? (t(), i("p", ot, [
          o(l(y), {
            icon: "tabler:circle-check",
            "aria-hidden": "true"
          }),
          _(c(M.value), 1)
        ])) : u("", !0),
        o(P, {
          title: "Delivery service",
          class: "mail-service-group"
        }, {
          default: g(() => [
            o(Y, {
              title: "Service",
              description: te.value
            }, ke({
              actions: g(() => [
                d("span", rt, [
                  o(l(we), {
                    "model-value": m.value?.id,
                    options: ee.value,
                    "option-label": "label",
                    "option-value": "value",
                    "append-to": "self",
                    fluid: "",
                    placeholder: "Choose a service…",
                    "aria-label": "Service",
                    loading: T.value,
                    disabled: T.value,
                    "empty-message": "No delivery service is installed",
                    "onUpdate:modelValue": se
                  }, {
                    value: g(({ value: s, placeholder: x }) => [
                      s && m.value ? (t(), i("span", ct, [
                        o(l(y), {
                          icon: m.value.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        _(c(m.value.title), 1)
                      ])) : (t(), i("span", ut, c(x), 1))
                    ]),
                    option: g(({ option: s }) => [
                      d("span", dt, [
                        d("span", vt, [
                          o(l(y), {
                            icon: s.icon,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          _(c(s.label), 1)
                        ]),
                        o(l(W), {
                          severity: s.ready ? "success" : "warn",
                          value: s.ready ? "Ready" : "Needs setup",
                          class: "kx-tag-sm"
                        }, null, 8, ["severity", "value"]),
                        !s.ready && s.reason ? (t(), i("span", mt, c(s.reason), 1)) : u("", !0)
                      ])
                    ]),
                    _: 1
                  }, 8, ["model-value", "options", "loading", "disabled"]),
                  R.value ? (t(), i("small", pt, c(R.value), 1)) : u("", !0)
                ])
              ]),
              _: 2
            }, [
              m.value ? {
                name: "status",
                fn: g(() => [
                  o(l(W), {
                    severity: m.value.ready ? "success" : "warn",
                    value: m.value.ready ? "Ready" : "Needs setup",
                    class: "kx-tag-sm"
                  }, null, 8, ["severity", "value"])
                ]),
                key: "0"
              } : void 0
            ]), 1032, ["description"])
          ]),
          _: 1
        }),
        m.value ? (t(), S(z, {
          key: m.value.id + (m.value.ui_component ?? ""),
          editor: m.value.ui_component,
          config: j(m.value)
        }, null, 8, ["editor", "config"])) : u("", !0),
        H.value.length ? (t(), S(P, {
          key: 4,
          title: m.value ? "Other services" : "Services",
          class: "mail-other-services"
        }, {
          default: g(() => [
            (t(!0), i(K, null, _e(H.value, (s) => (t(), S(Le, {
              key: s.id,
              open: A[s.id],
              "onUpdate:open": (x) => A[s.id] = x,
              label: s.title
            }, {
              default: g(() => [
                A[s.id] ? (t(), S(z, {
                  key: s.id + (s.ui_component ?? ""),
                  editor: s.ui_component,
                  config: j(s)
                }, null, 8, ["editor", "config"])) : u("", !0)
              ]),
              _: 2
            }, 1032, ["open", "onUpdate:open", "label"]))), 128))
          ]),
          _: 1
        }, 8, ["title"])) : u("", !0),
        o(z, { config: ae }),
        o(P, { title: "Test" }, {
          default: g(() => [
            o(Y, {
              title: "Send a test email",
              description: J.value || "Sends a short message to you with the saved settings."
            }, {
              actions: g(() => [
                o(l(I), {
                  label: "Send test email",
                  severity: "secondary",
                  outlined: "",
                  loading: B.value,
                  disabled: !!J.value || B.value,
                  onClick: le
                }, {
                  icon: g(() => [
                    o(l(y), {
                      icon: "tabler:send",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ]),
              _: 1
            }, 8, ["description"]),
            h.value || D.value ? (t(), i("div", ht, [
              D.value ? (t(), i("p", yt, [
                o(l(y), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                _(c(D.value), 1)
              ])) : h.value?.status === "queued" ? (t(), i("p", ft, [
                o(l(y), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                a[6] || (a[6] = _("Sending the test…", -1))
              ])) : h.value?.status === "sent" ? (t(), i("p", gt, [
                o(l(y), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                a[7] || (a[7] = _("The test was accepted for delivery. Check your inbox.", -1))
              ])) : h.value?.status === "failed" && O.value ? (t(), i("div", kt, [
                o(l(y), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                d("div", _t, [
                  d("strong", null, c(O.value.lead), 1),
                  d("span", null, c(O.value.next), 1),
                  o(l(I), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open it in Activity",
                    onClick: a[2] || (a[2] = (s) => U("/activity/" + encodeURIComponent(h.value.message_id)))
                  })
                ])
              ])) : u("", !0),
              E.value ? (t(), i("p", bt, c(E.value), 1)) : u("", !0)
            ])) : u("", !0)
          ]),
          _: 1
        })
      ], 64)) : u("", !0)
    ], 512));
  }
}), Lt = { rootComponent: xt, plugins: [oe] };
export {
  Lt as config
};
