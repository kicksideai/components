import { u as ne, P as oe } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as q, useId as Z, openBlock as s, createElementBlock as i, unref as l, createElementVNode as u, toDisplayString as c, createCommentVNode as d, renderSlot as I, useModel as re, useSlots as ce, ref as h, watch as de, normalizeClass as ue, createVNode as o, createBlock as C, Transition as ve, withCtx as g, withDirectives as me, vShow as pe, mergeModels as ye, onMounted as fe, resolveDynamicComponent as ge, createTextVNode as $, shallowRef as G, computed as S, reactive as he, Fragment as W, createSlots as ke, renderList as _e } from "vue";
import { api as be, loadByTagName as xe, host as $e } from "@wippy-fe/proxy";
import { Icon as f } from "@iconify/vue";
import L from "primevue/button";
import we from "primevue/select";
import K from "primevue/tag";
import { I as Se, J as Ce, A as Te, u as Me, z as De, _ as Ee, h as Ie, H as Q, i as Ne, d as V, t as Re, D as Be, g as X } from "./navigation-BLQtAWcr.js";
const Le = ["aria-labelledby"], Ve = {
  key: 0,
  class: "kx-settings-group-head"
}, qe = ["id"], Ue = {
  key: 0,
  class: "kx-settings-group-count"
}, ze = { class: "kx-settings-group-list" }, P = /* @__PURE__ */ q({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(n) {
    const k = Z();
    return (r, m) => (s(), i("section", {
      class: "kx-settings-group",
      "aria-labelledby": n.title ? l(k) : void 0
    }, [
      n.title ? (s(), i("div", Ve, [
        u("h2", {
          id: l(k),
          class: "kx-settings-group-title"
        }, c(n.title), 9, qe),
        n.count !== void 0 ? (s(), i("span", Ue, c(n.count), 1)) : d("", !0)
      ])) : d("", !0),
      u("div", ze, [
        I(r.$slots, "default")
      ])
    ], 8, Le));
  }
}), Ae = { class: "kx-settings-item-head" }, Oe = { class: "kx-settings-item-main" }, Pe = { class: "kx-settings-item-line" }, Fe = { class: "kx-settings-item-title" }, He = {
  key: 0,
  class: "kx-settings-item-desc"
}, Je = {
  key: 1,
  class: "kx-settings-item-meta"
}, je = { class: "kx-settings-item-actions" }, Ge = ["aria-expanded", "aria-controls", "aria-label"], We = ["id", "inert"], Ke = { class: "kx-settings-item-clip" }, Qe = { class: "kx-settings-item-body" }, Y = /* @__PURE__ */ q({
  __name: "SettingsItem",
  props: /* @__PURE__ */ ye({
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
    const k = n, r = re(n, "open"), m = ce(), v = Z(), x = h(r.value);
    return de(r, (_) => {
      _ && (x.value = !0);
    }), (_, b) => (s(), i("article", {
      class: ue(["kx-settings-item", { "kx-settings-item-open": r.value && l(m).default }])
    }, [
      u("div", Ae, [
        u("div", Oe, [
          u("div", Pe, [
            u("h3", Fe, c(n.title), 1),
            I(_.$slots, "status")
          ]),
          n.description ? (s(), i("p", He, c(n.description), 1)) : d("", !0),
          l(m).meta ? (s(), i("p", Je, [
            I(_.$slots, "meta")
          ])) : d("", !0)
        ]),
        u("div", je, [
          l(m).default ? (s(), i("button", {
            key: 0,
            type: "button",
            class: "kx-settings-item-expand",
            "aria-expanded": r.value,
            "aria-controls": l(v),
            "aria-label": (n.expandLabel || "Details") + " " + n.title,
            onClick: b[0] || (b[0] = (U) => r.value = !r.value)
          }, [
            u("span", null, c(n.expandLabel || "Details"), 1),
            o(l(f), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            })
          ], 8, Ge)) : d("", !0),
          I(_.$slots, "actions")
        ])
      ]),
      l(m).default ? (s(), C(ve, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: g(() => [
          x.value || k.keepMounted ? me((s(), i("div", {
            key: 0,
            id: l(v),
            inert: !r.value,
            class: "kx-settings-item-panel"
          }, [
            u("div", Ke, [
              u("div", Qe, [
                I(_.$slots, "default")
              ])
            ])
          ], 8, We)), [
            [pe, r.value]
          ]) : d("", !0)
        ]),
        _: 3
      })) : d("", !0)
    ], 2));
  }
});
async function Xe(n, k) {
  try {
    const { data: r } = await be.put("/api/v1/settings", { namespace: "kickside.mail", key: "driver", value: n, expected_revision: k });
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
}, F = /* @__PURE__ */ q({
  __name: "SettingsProvider",
  props: {
    config: {},
    editor: { default: "kickside-settings-provider" }
  },
  emits: ["saved"],
  setup(n, { emit: k }) {
    const r = k, m = h(!!customElements.get(n.editor)), v = h("");
    return fe(async () => {
      if (!m.value)
        try {
          await xe(n.editor, { timeoutMs: 8e3 }), m.value = !0;
        } catch (x) {
          v.value = x instanceof Error ? x.message : String(x);
        }
    }), (x, _) => m.value ? (s(), i("div", Ze, [
      (s(), C(ge(n.editor), {
        class: "mail-provider",
        "^config": JSON.stringify(n.config),
        onSaved: _[0] || (_[0] = (b) => r("saved"))
      }, null, 40, ["^config"]))
    ])) : v.value ? (s(), i("p", et, "The " + c(n.config.title) + " settings could not be loaded. " + c(v.value), 1)) : (s(), i("p", tt, [
      o(l(f), {
        icon: "tabler:loader-2",
        class: "spin",
        "aria-hidden": "true"
      }),
      $("Loading " + c(n.config.title) + " settings…", 1)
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
}, dt = { key: 1 }, ut = { class: "mail-service-option" }, vt = { class: "mail-kind" }, mt = {
  key: 0,
  class: "mail-sub"
}, pt = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, yt = {
  key: 0,
  class: "mail-test-result",
  role: "status"
}, ft = {
  key: 0,
  class: "kx-notice error mail-block"
}, gt = {
  key: 1,
  class: "kx-notice mail-block"
}, ht = {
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
    const k = h(!0), r = h(!1), m = h(""), v = G(), x = h(), _ = X();
    async function b() {
      const e = _();
      try {
        const t = await Q.status();
        if (!e()) return;
        v.value = t, r.value = !1, m.value = "";
      } catch (t) {
        if (!e()) return;
        r.value = Ne(t), m.value = r.value ? "" : V(t, "Delivery settings could not be loaded.");
      } finally {
        e() && (k.value = !1);
      }
    }
    function U(e = "") {
      Re(x.value, "/system/mail" + e);
    }
    const N = S(() => v.value?.transports ?? []), p = S(() => N.value.find((e) => e.id === v.value?.driver?.id)), ee = S(() => N.value.map((e) => ({
      value: e.id,
      label: e.title,
      icon: e.icon,
      ready: e.ready,
      reason: e.reason
    }))), te = S(() => {
      const e = p.value;
      return e ? e.ready ? e.description : e.reason ?? e.description : "Choose the service that delivers your email.";
    }), T = h(!1), R = h(""), M = h("");
    async function se(e) {
      const t = v.value;
      if (!e || !t || e === t.driver?.id || T.value) return;
      const a = N.value.find((w) => w.id === e);
      if (a && !(t.driver && !await $e.confirm({
        header: `Send email through ${a.title}?`,
        message: `Email sent after this goes through ${a.title} instead of ${t.driver.label}.`,
        acceptLabel: `Use ${a.title}`,
        rejectLabel: "Cancel"
      }))) {
        T.value = !0, R.value = M.value = "";
        try {
          await Xe(e, t.driver_revision), M.value = `Mail now sends through ${a.title}.`;
        } catch (w) {
          Ye(w) ? M.value = "Someone changed the delivery service while you were here. It shows the current choice now." : R.value = V(w, "The delivery service could not be changed.");
        } finally {
          await b(), T.value = !1;
        }
      }
    }
    const H = (e) => ({ namespace: e.settings_ns, title: e.title, icon: e.icon, help: e.description }), J = S(() => N.value.filter((e) => e.id !== p.value?.id)), z = he({}), ae = {
      namespace: "kickside.mail",
      title: "Sender",
      icon: "tabler:at",
      help: "Who recipients see the email from, where replies go, and how long Mail keeps the delivery log."
    }, y = G(), B = h(!1), D = h(""), E = h(""), ie = X();
    async function A() {
      const e = y.value?.message_id;
      if (!e) return;
      const t = ie();
      try {
        const a = await Be.get(e);
        t() && y.value?.message_id === e && (y.value = a, E.value = "");
      } catch (a) {
        t() && y.value?.message_id === e && (E.value = V(a, "The test email status could not be loaded."));
      }
    }
    ne(async () => {
      await b(), y.value?.status === "queued" && await A();
    }), Me("mail.activity", () => {
      y.value?.status === "queued" && A();
    });
    async function le() {
      B.value = !0, D.value = E.value = "", y.value = void 0;
      try {
        const e = await Q.sendTest();
        y.value = { message_id: e.message_id, status: "queued" }, await A();
      } catch (e) {
        D.value = V(e, "The test email could not be sent.");
      } finally {
        B.value = !1, b();
      }
    }
    const O = S(() => {
      const e = y.value?.last_error;
      if (e)
        return De(e.code, v.value?.driver?.label ?? "The service", "above") ?? { lead: "The service did not accept the test.", next: e.message };
    }), j = S(() => p.value ? "" : "Choose a service to send a test.");
    return (e, t) => (s(), i("section", {
      ref_key: "root",
      ref: x,
      class: "mail-delivery",
      "aria-label": "Mail delivery settings"
    }, [
      o(Ee, {
        title: "Mail",
        description: "How email leaves this workspace. Templates and their look are in System → Mail."
      }, {
        actions: g(() => [
          o(l(L), {
            label: "Templates",
            severity: "secondary",
            outlined: "",
            onClick: t[0] || (t[0] = (a) => U())
          }, {
            icon: g(() => [
              o(l(f), {
                icon: "tabler:template",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      k.value ? (s(), i("p", st, [
        o(l(f), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        t[6] || (t[6] = $("Loading delivery settings…", -1))
      ])) : r.value ? (s(), i("p", at, [
        o(l(f), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        t[7] || (t[7] = $("Ask an administrator to grant you access to mail delivery.", -1))
      ])) : m.value && !v.value ? (s(), i("div", it, [
        u("span", null, c(m.value), 1),
        o(l(L), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: t[1] || (t[1] = (a) => b())
        })
      ])) : v.value ? (s(), i(W, { key: 3 }, [
        m.value ? (s(), i("p", lt, c(m.value), 1)) : d("", !0),
        !v.value.configured && v.value.reason ? (s(), i("p", nt, [
          o(l(f), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          u("span", null, [
            t[8] || (t[8] = u("strong", null, "Mail is not set up yet.", -1)),
            $(" " + c(v.value.reason), 1)
          ])
        ])) : d("", !0),
        M.value ? (s(), i("p", ot, [
          o(l(f), {
            icon: "tabler:circle-check",
            "aria-hidden": "true"
          }),
          $(c(M.value), 1)
        ])) : d("", !0),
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
                u("span", rt, [
                  o(l(we), {
                    "model-value": p.value?.id,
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
                    value: g(({ value: a, placeholder: w }) => [
                      a && p.value ? (s(), i("span", ct, [
                        o(l(f), {
                          icon: p.value.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        $(c(p.value.title), 1)
                      ])) : (s(), i("span", dt, c(w), 1))
                    ]),
                    option: g(({ option: a }) => [
                      u("span", ut, [
                        u("span", vt, [
                          o(l(f), {
                            icon: a.icon,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          $(c(a.label), 1)
                        ]),
                        o(l(K), {
                          severity: a.ready ? "success" : "warn",
                          value: a.ready ? "Ready" : "Needs setup",
                          class: "kx-tag-sm"
                        }, null, 8, ["severity", "value"]),
                        !a.ready && a.reason ? (s(), i("span", mt, c(a.reason), 1)) : d("", !0)
                      ])
                    ]),
                    _: 1
                  }, 8, ["model-value", "options", "loading", "disabled"]),
                  R.value ? (s(), i("small", pt, c(R.value), 1)) : d("", !0)
                ])
              ]),
              _: 2
            }, [
              p.value ? {
                name: "status",
                fn: g(() => [
                  o(l(K), {
                    severity: p.value.ready ? "success" : "warn",
                    value: p.value.ready ? "Ready" : "Needs setup",
                    class: "kx-tag-sm"
                  }, null, 8, ["severity", "value"])
                ]),
                key: "0"
              } : void 0
            ]), 1032, ["description"])
          ]),
          _: 1
        }),
        p.value ? (s(), C(F, {
          key: p.value.id + (p.value.ui_component ?? ""),
          editor: p.value.ui_component,
          config: H(p.value),
          onSaved: t[2] || (t[2] = (a) => b())
        }, null, 8, ["editor", "config"])) : d("", !0),
        J.value.length ? (s(), C(P, {
          key: 4,
          title: p.value ? "Other services" : "Services",
          class: "mail-other-services"
        }, {
          default: g(() => [
            (s(!0), i(W, null, _e(J.value, (a) => (s(), C(Ie, {
              key: a.id,
              open: z[a.id],
              "onUpdate:open": (w) => z[a.id] = w,
              label: a.title
            }, {
              default: g(() => [
                z[a.id] ? (s(), C(F, {
                  key: a.id + (a.ui_component ?? ""),
                  editor: a.ui_component,
                  config: H(a),
                  onSaved: t[3] || (t[3] = (w) => b())
                }, null, 8, ["editor", "config"])) : d("", !0)
              ]),
              _: 2
            }, 1032, ["open", "onUpdate:open", "label"]))), 128))
          ]),
          _: 1
        }, 8, ["title"])) : d("", !0),
        o(F, {
          config: ae,
          onSaved: t[4] || (t[4] = (a) => b())
        }),
        o(P, { title: "Test" }, {
          default: g(() => [
            o(Y, {
              title: "Send a test email",
              description: j.value || "Sends a short message to you with the saved settings."
            }, {
              actions: g(() => [
                o(l(L), {
                  label: "Send test email",
                  severity: "secondary",
                  outlined: "",
                  loading: B.value,
                  disabled: !!j.value || B.value,
                  onClick: le
                }, {
                  icon: g(() => [
                    o(l(f), {
                      icon: "tabler:send",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ]),
              _: 1
            }, 8, ["description"]),
            y.value || D.value ? (s(), i("div", yt, [
              D.value ? (s(), i("p", ft, [
                o(l(f), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                $(c(D.value), 1)
              ])) : y.value?.status === "queued" ? (s(), i("p", gt, [
                o(l(f), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                t[9] || (t[9] = $("Sending the test…", -1))
              ])) : y.value?.status === "sent" ? (s(), i("p", ht, [
                o(l(f), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                t[10] || (t[10] = $("The test was accepted for delivery. Check your inbox.", -1))
              ])) : y.value?.status === "failed" && O.value ? (s(), i("div", kt, [
                o(l(f), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                u("div", _t, [
                  u("strong", null, c(O.value.lead), 1),
                  u("span", null, c(O.value.next), 1),
                  o(l(L), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open it in Activity",
                    onClick: t[5] || (t[5] = (a) => U("/activity/" + encodeURIComponent(y.value.message_id)))
                  })
                ])
              ])) : d("", !0),
              E.value ? (s(), i("p", bt, c(E.value), 1)) : d("", !0)
            ])) : d("", !0)
          ]),
          _: 1
        })
      ], 64)) : d("", !0)
    ], 512));
  }
}), It = { rootComponent: xt, plugins: [oe] };
export {
  It as config
};
