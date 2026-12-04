import { a as ue, u as de, P as ve } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as U, useId as se, openBlock as t, createElementBlock as i, unref as l, createElementVNode as d, toDisplayString as c, createCommentVNode as u, renderSlot as N, useModel as me, useSlots as pe, ref as y, watch as he, normalizeClass as ge, createVNode as o, createBlock as S, Transition as fe, withCtx as f, withDirectives as ye, vShow as ke, mergeModels as _e, onMounted as be, resolveDynamicComponent as xe, createTextVNode as b, shallowRef as Q, computed as $, reactive as $e, Fragment as X, createSlots as we, renderList as Se } from "vue";
import { api as Ce, loadByTagName as Te, host as Me } from "@wippy-fe/proxy";
import { Icon as h } from "@iconify/vue";
import q from "primevue/button";
import De from "primevue/select";
import Y from "primevue/tag";
import { I as Ee, J as Ie, A as Ne, u as Re, z as Be, _ as Le, h as Ve, H as Z, i as qe, d as P, t as Pe, D as Ue, g as ee } from "./navigation-DC1TuBvs.js";
const ze = ["aria-labelledby"], Ae = {
  key: 0,
  class: "kx-settings-group-head"
}, Oe = ["id"], Fe = {
  key: 0,
  class: "kx-settings-group-count"
}, He = { class: "kx-settings-group-list" }, F = /* @__PURE__ */ U({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(n) {
    const k = se();
    return (r, v) => (t(), i("section", {
      class: "kx-settings-group",
      "aria-labelledby": n.title ? l(k) : void 0
    }, [
      n.title ? (t(), i("div", Ae, [
        d("h2", {
          id: l(k),
          class: "kx-settings-group-title"
        }, c(n.title), 9, Oe),
        n.count !== void 0 ? (t(), i("span", Fe, c(n.count), 1)) : u("", !0)
      ])) : u("", !0),
      d("div", He, [
        N(r.$slots, "default")
      ])
    ], 8, ze));
  }
}), Je = { class: "kx-settings-item-head" }, je = { class: "kx-settings-item-main" }, Ge = { class: "kx-settings-item-line" }, We = { class: "kx-settings-item-title" }, Ke = {
  key: 0,
  class: "kx-settings-item-desc"
}, Qe = {
  key: 1,
  class: "kx-settings-item-meta"
}, Xe = { class: "kx-settings-item-actions" }, Ye = ["aria-expanded", "aria-controls", "aria-label"], Ze = ["id", "inert"], et = { class: "kx-settings-item-clip" }, tt = { class: "kx-settings-item-body" }, te = /* @__PURE__ */ U({
  __name: "SettingsItem",
  props: /* @__PURE__ */ _e({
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
    const k = n, r = me(n, "open"), v = pe(), _ = se(), g = y(r.value);
    return he(r, (x) => {
      x && (g.value = !0);
    }), (x, R) => (t(), i("article", {
      class: ge(["kx-settings-item", { "kx-settings-item-open": r.value && l(v).default }])
    }, [
      d("div", Je, [
        d("div", je, [
          d("div", Ge, [
            d("h3", We, c(n.title), 1),
            N(x.$slots, "status")
          ]),
          n.description ? (t(), i("p", Ke, c(n.description), 1)) : u("", !0),
          l(v).meta ? (t(), i("p", Qe, [
            N(x.$slots, "meta")
          ])) : u("", !0)
        ]),
        d("div", Xe, [
          l(v).default ? (t(), i("button", {
            key: 0,
            type: "button",
            class: "kx-settings-item-expand",
            "aria-expanded": r.value,
            "aria-controls": l(_),
            "aria-label": (n.expandLabel || "Details") + " " + n.title,
            onClick: R[0] || (R[0] = (C) => r.value = !r.value)
          }, [
            d("span", null, c(n.expandLabel || "Details"), 1),
            o(l(h), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            })
          ], 8, Ye)) : u("", !0),
          N(x.$slots, "actions")
        ])
      ]),
      l(v).default ? (t(), S(fe, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: f(() => [
          g.value || k.keepMounted ? ye((t(), i("div", {
            key: 0,
            id: l(_),
            inert: !r.value,
            class: "kx-settings-item-panel"
          }, [
            d("div", et, [
              d("div", tt, [
                N(x.$slots, "default")
              ])
            ])
          ], 8, Ze)), [
            [ke, r.value]
          ]) : u("", !0)
        ]),
        _: 3
      })) : u("", !0)
    ], 2));
  }
});
async function st(n, k) {
  try {
    const { data: r } = await Ce.put("/api/v1/settings", { namespace: "kickside.mail", key: "driver", value: n, expected_revision: k });
    if (r?.success) return;
    throw Ee(r, "Delivery service");
  } catch (r) {
    throw Ie(r, "Delivery service");
  }
}
const at = (n) => n instanceof Ne && n.status === 409, it = {
  key: 0,
  class: "mail-provider-frame"
}, lt = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, nt = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, H = /* @__PURE__ */ U({
  __name: "SettingsProvider",
  props: {
    config: {},
    editor: { default: "kickside-settings-provider" }
  },
  setup(n) {
    const k = y(!!customElements.get(n.editor)), r = y("");
    return be(async () => {
      if (!k.value)
        try {
          await Te(n.editor, { timeoutMs: 8e3 }), k.value = !0;
        } catch (v) {
          r.value = v instanceof Error ? v.message : String(v);
        }
    }), (v, _) => k.value ? (t(), i("div", it, [
      (t(), S(xe(n.editor), {
        class: "mail-provider",
        "^config": JSON.stringify(n.config)
      }, null, 8, ["^config"]))
    ])) : r.value ? (t(), i("p", lt, "The " + c(n.config.title) + " settings could not be loaded. " + c(r.value), 1)) : (t(), i("p", nt, [
      o(l(h), {
        icon: "tabler:loader-2",
        class: "spin",
        "aria-hidden": "true"
      }),
      b("Loading " + c(n.config.title) + " settings…", 1)
    ]));
  }
}), ot = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, rt = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, ct = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, ut = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, dt = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "status"
}, vt = {
  key: 2,
  class: "kx-notice info mail-block",
  role: "status"
}, mt = { class: "mail-setting-control" }, pt = {
  key: 0,
  class: "mail-kind"
}, ht = { key: 1 }, gt = { class: "mail-service-option" }, ft = { class: "mail-kind" }, yt = {
  key: 0,
  class: "mail-sub"
}, kt = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, _t = {
  key: 0,
  class: "mail-test-result",
  role: "status"
}, bt = {
  key: 0,
  class: "kx-notice error mail-block"
}, xt = {
  key: 1,
  class: "kx-notice mail-block"
}, $t = {
  key: 2,
  class: "kx-notice info mail-block"
}, wt = {
  key: 3,
  class: "kx-notice error mail-block"
}, St = { class: "mail-failure-body" }, Ct = {
  key: 4,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Tt = /* @__PURE__ */ U({
  __name: "DeliverySettings",
  setup(n) {
    const k = ue(), r = y(!0), v = y(!1), _ = y(""), g = Q(), x = y(), R = ee();
    async function C() {
      const e = R();
      try {
        const a = await Z.status();
        if (!e()) return;
        g.value = a, v.value = !1, _.value = "";
      } catch (a) {
        if (!e()) return;
        v.value = qe(a), _.value = v.value ? "" : P(a, "Delivery settings could not be loaded.");
      } finally {
        e() && (r.value = !1);
      }
    }
    function J(e = "") {
      Pe(x.value, "/system/mail" + e);
    }
    const B = $(() => g.value?.transports ?? []), m = $(() => B.value.find((e) => e.id === g.value?.driver?.id)), ae = $(() => B.value.map((e) => ({
      value: e.id,
      label: e.title,
      icon: e.icon,
      ready: e.ready,
      reason: e.reason
    }))), ie = $(() => {
      const e = m.value;
      return e ? e.ready ? e.description : e.reason ?? e.description : "Choose the service that delivers your email.";
    }), T = y(!1), L = y(""), M = y("");
    async function le(e) {
      const a = g.value;
      if (!e || !a || e === a.driver?.id || T.value) return;
      const s = B.value.find((w) => w.id === e);
      if (s && !(a.driver && !await Me.confirm({
        header: `Send email through ${s.title}?`,
        message: `Email sent after this goes through ${s.title} instead of ${a.driver.label}.`,
        acceptLabel: `Use ${s.title}`,
        rejectLabel: "Cancel"
      }))) {
        T.value = !0, L.value = M.value = "";
        try {
          await st(e, a.driver_revision), M.value = `Mail now sends through ${s.title}.`;
        } catch (w) {
          at(w) ? M.value = "Someone changed the delivery service while you were here. It shows the current choice now." : L.value = P(w, "The delivery service could not be changed.");
        } finally {
          await C(), T.value = !1;
        }
      }
    }
    const j = (e) => ({ namespace: e.settings_ns, title: e.title, icon: e.icon, help: e.description }), ne = $(() => new Set(k.value.config?.namespaces));
    function G(e) {
      return !!e.settings_ns && ne.value.has(e.settings_ns);
    }
    const D = $(() => m.value && G(m.value) ? m.value : void 0), W = $(() => B.value.filter(G).filter((e) => e.id !== m.value?.id)), z = $e({}), oe = {
      namespace: "kickside.mail",
      title: "Sender",
      icon: "tabler:at",
      help: "Who recipients see the email from, where replies go, and how long Mail keeps the delivery log."
    }, p = Q(), V = y(!1), E = y(""), I = y(""), re = ee();
    async function A() {
      const e = p.value?.message_id;
      if (!e) return;
      const a = re();
      try {
        const s = await Ue.get(e);
        a() && p.value?.message_id === e && (p.value = s, I.value = "");
      } catch (s) {
        a() && p.value?.message_id === e && (I.value = P(s, "The test email status could not be loaded."));
      }
    }
    de(async () => {
      await C(), p.value?.status === "queued" && await A();
    }), Re("mail.activity", () => {
      p.value?.status === "queued" && A();
    });
    async function ce() {
      V.value = !0, E.value = I.value = "", p.value = void 0;
      try {
        const e = await Z.sendTest();
        p.value = { message_id: e.message_id, status: "queued" }, await A();
      } catch (e) {
        E.value = P(e, "The test email could not be sent.");
      } finally {
        V.value = !1, C();
      }
    }
    const O = $(() => {
      const e = p.value?.last_error;
      if (e)
        return Be(e.code, g.value?.driver?.label ?? "The service", "above") ?? { lead: "The service did not accept the test.", next: e.message };
    }), K = $(() => m.value ? "" : "Choose a service to send a test.");
    return (e, a) => (t(), i("section", {
      ref_key: "root",
      ref: x,
      class: "mail-delivery",
      "aria-label": "Mail delivery settings"
    }, [
      o(Le, {
        title: "Mail",
        description: "How email leaves this workspace. Templates and their look are in System → Mail."
      }, {
        actions: f(() => [
          o(l(q), {
            label: "Templates",
            severity: "secondary",
            outlined: "",
            onClick: a[0] || (a[0] = (s) => J())
          }, {
            icon: f(() => [
              o(l(h), {
                icon: "tabler:template",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      }),
      r.value ? (t(), i("p", ot, [
        o(l(h), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        a[3] || (a[3] = b("Loading delivery settings…", -1))
      ])) : v.value ? (t(), i("p", rt, [
        o(l(h), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        a[4] || (a[4] = b("Ask an administrator to grant you access to mail delivery.", -1))
      ])) : _.value && !g.value ? (t(), i("div", ct, [
        d("span", null, c(_.value), 1),
        o(l(q), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: a[1] || (a[1] = (s) => C())
        })
      ])) : g.value ? (t(), i(X, { key: 3 }, [
        _.value ? (t(), i("p", ut, c(_.value), 1)) : u("", !0),
        !g.value.configured && g.value.reason ? (t(), i("p", dt, [
          o(l(h), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          d("span", null, [
            a[5] || (a[5] = d("strong", null, "Mail is not set up yet.", -1)),
            b(" " + c(g.value.reason), 1)
          ])
        ])) : u("", !0),
        M.value ? (t(), i("p", vt, [
          o(l(h), {
            icon: "tabler:circle-check",
            "aria-hidden": "true"
          }),
          b(c(M.value), 1)
        ])) : u("", !0),
        o(F, {
          title: "Delivery service",
          class: "mail-service-group"
        }, {
          default: f(() => [
            o(te, {
              title: "Service",
              description: ie.value
            }, we({
              actions: f(() => [
                d("span", mt, [
                  o(l(De), {
                    "model-value": m.value?.id,
                    options: ae.value,
                    "option-label": "label",
                    "option-value": "value",
                    "append-to": "self",
                    fluid: "",
                    placeholder: "Choose a service…",
                    "aria-label": "Service",
                    loading: T.value,
                    disabled: T.value,
                    "empty-message": "No delivery service is installed",
                    "onUpdate:modelValue": le
                  }, {
                    value: f(({ value: s, placeholder: w }) => [
                      s && m.value ? (t(), i("span", pt, [
                        o(l(h), {
                          icon: m.value.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        b(c(m.value.title), 1)
                      ])) : (t(), i("span", ht, c(w), 1))
                    ]),
                    option: f(({ option: s }) => [
                      d("span", gt, [
                        d("span", ft, [
                          o(l(h), {
                            icon: s.icon,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          b(c(s.label), 1)
                        ]),
                        o(l(Y), {
                          severity: s.ready ? "success" : "warn",
                          value: s.ready ? "Ready" : "Needs setup",
                          class: "kx-tag-sm"
                        }, null, 8, ["severity", "value"]),
                        !s.ready && s.reason ? (t(), i("span", yt, c(s.reason), 1)) : u("", !0)
                      ])
                    ]),
                    _: 1
                  }, 8, ["model-value", "options", "loading", "disabled"]),
                  L.value ? (t(), i("small", kt, c(L.value), 1)) : u("", !0)
                ])
              ]),
              _: 2
            }, [
              m.value ? {
                name: "status",
                fn: f(() => [
                  o(l(Y), {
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
        D.value ? (t(), S(H, {
          key: D.value.id + (D.value.ui_component ?? ""),
          editor: D.value.ui_component,
          config: j(D.value)
        }, null, 8, ["editor", "config"])) : u("", !0),
        W.value.length ? (t(), S(F, {
          key: 4,
          title: m.value ? "Other services" : "Services",
          class: "mail-other-services"
        }, {
          default: f(() => [
            (t(!0), i(X, null, Se(W.value, (s) => (t(), S(Ve, {
              key: s.id,
              open: z[s.id],
              "onUpdate:open": (w) => z[s.id] = w,
              label: s.title
            }, {
              default: f(() => [
                z[s.id] ? (t(), S(H, {
                  key: s.ui_component,
                  editor: s.ui_component,
                  config: j(s)
                }, null, 8, ["editor", "config"])) : u("", !0)
              ]),
              _: 2
            }, 1032, ["open", "onUpdate:open", "label"]))), 128))
          ]),
          _: 1
        }, 8, ["title"])) : u("", !0),
        o(H, { config: oe }),
        o(F, { title: "Test" }, {
          default: f(() => [
            o(te, {
              title: "Send a test email",
              description: K.value || "Sends a short message to you with the saved settings."
            }, {
              actions: f(() => [
                o(l(q), {
                  label: "Send test email",
                  severity: "secondary",
                  outlined: "",
                  loading: V.value,
                  disabled: !!K.value || V.value,
                  onClick: ce
                }, {
                  icon: f(() => [
                    o(l(h), {
                      icon: "tabler:send",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ]),
              _: 1
            }, 8, ["description"]),
            p.value || E.value ? (t(), i("div", _t, [
              E.value ? (t(), i("p", bt, [
                o(l(h), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                b(c(E.value), 1)
              ])) : p.value?.status === "queued" ? (t(), i("p", xt, [
                o(l(h), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                a[6] || (a[6] = b("Sending the test…", -1))
              ])) : p.value?.status === "sent" ? (t(), i("p", $t, [
                o(l(h), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                a[7] || (a[7] = b("The test was accepted for delivery. Check your inbox.", -1))
              ])) : p.value?.status === "failed" && O.value ? (t(), i("div", wt, [
                o(l(h), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                d("div", St, [
                  d("strong", null, c(O.value.lead), 1),
                  d("span", null, c(O.value.next), 1),
                  o(l(q), {
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open it in Activity",
                    onClick: a[2] || (a[2] = (s) => J("/activity/" + encodeURIComponent(p.value.message_id)))
                  })
                ])
              ])) : u("", !0),
              I.value ? (t(), i("p", Ct, c(I.value), 1)) : u("", !0)
            ])) : u("", !0)
          ]),
          _: 1
        })
      ], 64)) : u("", !0)
    ], 512));
  }
}), Vt = { rootComponent: Tt, plugins: [ve] };
export {
  Vt as config
};
