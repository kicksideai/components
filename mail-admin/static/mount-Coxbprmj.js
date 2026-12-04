import { a as ce, u as ue, P as de } from "./wc-runtime-BpDdIfjm.js";
import { defineComponent as U, useId as se, openBlock as t, createElementBlock as i, unref as l, createElementVNode as d, toDisplayString as c, createCommentVNode as u, renderSlot as N, useModel as ve, useSlots as me, ref as f, watch as pe, normalizeClass as he, createVNode as o, createBlock as S, Transition as ge, withCtx as y, withDirectives as ye, vShow as fe, mergeModels as ke, onMounted as _e, resolveDynamicComponent as be, createTextVNode as b, shallowRef as Q, computed as $, reactive as xe, Fragment as X, createSlots as $e, renderList as we } from "vue";
import { api as Se, loadByTagName as Ce, host as Te } from "@wippy-fe/proxy";
import { Icon as h } from "@iconify/vue";
import q from "primevue/button";
import Me from "primevue/select";
import Y from "primevue/tag";
import { I as De, J as Ee, A as Ie, u as Ne, z as Re, _ as Be, h as Le, H as Z, i as Ve, d as P, t as qe, D as Pe, g as ee } from "./navigation-DC1TuBvs.js";
const Ue = ["aria-labelledby"], ze = {
  key: 0,
  class: "kx-settings-group-head"
}, Ae = ["id"], Oe = {
  key: 0,
  class: "kx-settings-group-count"
}, Fe = { class: "kx-settings-group-list" }, F = /* @__PURE__ */ U({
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
      n.title ? (t(), i("div", ze, [
        d("h2", {
          id: l(k),
          class: "kx-settings-group-title"
        }, c(n.title), 9, Ae),
        n.count !== void 0 ? (t(), i("span", Oe, c(n.count), 1)) : u("", !0)
      ])) : u("", !0),
      d("div", Fe, [
        N(r.$slots, "default")
      ])
    ], 8, Ue));
  }
}), He = { class: "kx-settings-item-head" }, Je = { class: "kx-settings-item-main" }, je = { class: "kx-settings-item-line" }, Ge = { class: "kx-settings-item-title" }, We = {
  key: 0,
  class: "kx-settings-item-desc"
}, Ke = {
  key: 1,
  class: "kx-settings-item-meta"
}, Qe = { class: "kx-settings-item-actions" }, Xe = ["aria-expanded", "aria-controls", "aria-label"], Ye = ["id", "inert"], Ze = { class: "kx-settings-item-clip" }, et = { class: "kx-settings-item-body" }, te = /* @__PURE__ */ U({
  __name: "SettingsItem",
  props: /* @__PURE__ */ ke({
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
    const k = n, r = ve(n, "open"), v = me(), _ = se(), g = f(r.value);
    return pe(r, (x) => {
      x && (g.value = !0);
    }), (x, R) => (t(), i("article", {
      class: he(["kx-settings-item", { "kx-settings-item-open": r.value && l(v).default }])
    }, [
      d("div", He, [
        d("div", Je, [
          d("div", je, [
            d("h3", Ge, c(n.title), 1),
            N(x.$slots, "status")
          ]),
          n.description ? (t(), i("p", We, c(n.description), 1)) : u("", !0),
          l(v).meta ? (t(), i("p", Ke, [
            N(x.$slots, "meta")
          ])) : u("", !0)
        ]),
        d("div", Qe, [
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
          ], 8, Xe)) : u("", !0),
          N(x.$slots, "actions")
        ])
      ]),
      l(v).default ? (t(), S(ge, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: y(() => [
          g.value || k.keepMounted ? ye((t(), i("div", {
            key: 0,
            id: l(_),
            inert: !r.value,
            class: "kx-settings-item-panel"
          }, [
            d("div", Ze, [
              d("div", et, [
                N(x.$slots, "default")
              ])
            ])
          ], 8, Ye)), [
            [fe, r.value]
          ]) : u("", !0)
        ]),
        _: 3
      })) : u("", !0)
    ], 2));
  }
});
async function tt(n, k) {
  try {
    const { data: r } = await Se.put("/api/v1/settings", { namespace: "kickside.mail", key: "driver", value: n, expected_revision: k });
    if (r?.success) return;
    throw De(r, "Delivery service");
  } catch (r) {
    throw Ee(r, "Delivery service");
  }
}
const st = (n) => n instanceof Ie && n.status === 409, at = {
  key: 0,
  class: "mail-provider-frame"
}, it = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, lt = {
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
    const k = f(!!customElements.get(n.editor)), r = f("");
    return _e(async () => {
      if (!k.value)
        try {
          await Ce(n.editor, { timeoutMs: 8e3 }), k.value = !0;
        } catch (v) {
          r.value = v instanceof Error ? v.message : String(v);
        }
    }), (v, _) => k.value ? (t(), i("div", at, [
      (t(), S(be(n.editor), {
        class: "mail-provider",
        "^config": JSON.stringify(n.config)
      }, null, 8, ["^config"]))
    ])) : r.value ? (t(), i("p", it, "The " + c(n.config.title) + " settings could not be loaded. " + c(r.value), 1)) : (t(), i("p", lt, [
      o(l(h), {
        icon: "tabler:loader-2",
        class: "spin",
        "aria-hidden": "true"
      }),
      b("Loading " + c(n.config.title) + " settings…", 1)
    ]));
  }
}), nt = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, ot = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, rt = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, ct = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, ut = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "status"
}, dt = {
  key: 2,
  class: "kx-notice info mail-block",
  role: "status"
}, vt = { class: "mail-setting-control" }, mt = {
  key: 0,
  class: "mail-kind"
}, pt = { key: 1 }, ht = { class: "mail-service-option" }, gt = { class: "mail-kind" }, yt = {
  key: 0,
  class: "mail-sub"
}, ft = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, kt = {
  key: 0,
  class: "mail-test-result",
  role: "status"
}, _t = {
  key: 0,
  class: "kx-notice error mail-block"
}, bt = {
  key: 1,
  class: "kx-notice mail-block"
}, xt = {
  key: 2,
  class: "kx-notice info mail-block"
}, $t = {
  key: 3,
  class: "kx-notice error mail-block"
}, wt = { class: "mail-failure-body" }, St = {
  key: 4,
  class: "kx-notice warn mail-block",
  role: "alert"
}, Ct = /* @__PURE__ */ U({
  __name: "DeliverySettings",
  setup(n) {
    const k = ce(), r = f(!0), v = f(!1), _ = f(""), g = Q(), x = f(), R = ee();
    async function C() {
      const e = R();
      try {
        const a = await Z.status();
        if (!e()) return;
        g.value = a, v.value = !1, _.value = "";
      } catch (a) {
        if (!e()) return;
        v.value = Ve(a), _.value = v.value ? "" : P(a, "Delivery settings could not be loaded.");
      } finally {
        e() && (r.value = !1);
      }
    }
    function J(e = "") {
      qe(x.value, "/system/mail" + e);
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
    }), T = f(!1), L = f(""), M = f("");
    async function le(e) {
      const a = g.value;
      if (!e || !a || e === a.driver?.id || T.value) return;
      const s = B.value.find((w) => w.id === e);
      if (s && !(a.driver && !await Te.confirm({
        header: `Send email through ${s.title}?`,
        message: `Email sent after this goes through ${s.title} instead of ${a.driver.label}.`,
        acceptLabel: `Use ${s.title}`,
        rejectLabel: "Cancel"
      }))) {
        T.value = !0, L.value = M.value = "";
        try {
          await tt(e, a.driver_revision), M.value = `Mail now sends through ${s.title}.`;
        } catch (w) {
          st(w) ? M.value = "Someone changed the delivery service while you were here. It shows the current choice now." : L.value = P(w, "The delivery service could not be changed.");
        } finally {
          await C(), T.value = !1;
        }
      }
    }
    const j = (e) => ({ namespace: e.settings_ns, title: e.title, icon: e.icon, help: e.description }), G = $(() => new Set(k.value.config?.namespaces)), D = $(() => m.value && G.value.has(m.value.settings_ns) ? m.value : void 0), W = $(() => B.value.filter((e) => e.id !== m.value?.id && G.value.has(e.settings_ns))), z = xe({}), ne = {
      namespace: "kickside.mail",
      title: "Sender",
      icon: "tabler:at",
      help: "Who recipients see the email from, where replies go, and how long Mail keeps the delivery log."
    }, p = Q(), V = f(!1), E = f(""), I = f(""), oe = ee();
    async function A() {
      const e = p.value?.message_id;
      if (!e) return;
      const a = oe();
      try {
        const s = await Pe.get(e);
        a() && p.value?.message_id === e && (p.value = s, I.value = "");
      } catch (s) {
        a() && p.value?.message_id === e && (I.value = P(s, "The test email status could not be loaded."));
      }
    }
    ue(async () => {
      await C(), p.value?.status === "queued" && await A();
    }), Ne("mail.activity", () => {
      p.value?.status === "queued" && A();
    });
    async function re() {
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
        return Re(e.code, g.value?.driver?.label ?? "The service", "above") ?? { lead: "The service did not accept the test.", next: e.message };
    }), K = $(() => m.value ? "" : "Choose a service to send a test.");
    return (e, a) => (t(), i("section", {
      ref_key: "root",
      ref: x,
      class: "mail-delivery",
      "aria-label": "Mail delivery settings"
    }, [
      o(Be, {
        title: "Mail",
        description: "How email leaves this workspace. Templates and their look are in System → Mail."
      }, {
        actions: y(() => [
          o(l(q), {
            label: "Templates",
            severity: "secondary",
            outlined: "",
            onClick: a[0] || (a[0] = (s) => J())
          }, {
            icon: y(() => [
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
      r.value ? (t(), i("p", nt, [
        o(l(h), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        a[3] || (a[3] = b("Loading delivery settings…", -1))
      ])) : v.value ? (t(), i("p", ot, [
        o(l(h), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        a[4] || (a[4] = b("Ask an administrator to grant you access to mail delivery.", -1))
      ])) : _.value && !g.value ? (t(), i("div", rt, [
        d("span", null, c(_.value), 1),
        o(l(q), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: a[1] || (a[1] = (s) => C())
        })
      ])) : g.value ? (t(), i(X, { key: 3 }, [
        _.value ? (t(), i("p", ct, c(_.value), 1)) : u("", !0),
        !g.value.configured && g.value.reason ? (t(), i("p", ut, [
          o(l(h), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          d("span", null, [
            a[5] || (a[5] = d("strong", null, "Mail is not set up yet.", -1)),
            b(" " + c(g.value.reason), 1)
          ])
        ])) : u("", !0),
        M.value ? (t(), i("p", dt, [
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
          default: y(() => [
            o(te, {
              title: "Service",
              description: ie.value
            }, $e({
              actions: y(() => [
                d("span", vt, [
                  o(l(Me), {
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
                    value: y(({ value: s, placeholder: w }) => [
                      s && m.value ? (t(), i("span", mt, [
                        o(l(h), {
                          icon: m.value.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        b(c(m.value.title), 1)
                      ])) : (t(), i("span", pt, c(w), 1))
                    ]),
                    option: y(({ option: s }) => [
                      d("span", ht, [
                        d("span", gt, [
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
                  L.value ? (t(), i("small", ft, c(L.value), 1)) : u("", !0)
                ])
              ]),
              _: 2
            }, [
              m.value ? {
                name: "status",
                fn: y(() => [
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
          default: y(() => [
            (t(!0), i(X, null, we(W.value, (s) => (t(), S(Le, {
              key: s.id,
              open: z[s.id],
              "onUpdate:open": (w) => z[s.id] = w,
              label: s.title
            }, {
              default: y(() => [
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
        o(H, { config: ne }),
        o(F, { title: "Test" }, {
          default: y(() => [
            o(te, {
              title: "Send a test email",
              description: K.value || "Sends a short message to you with the saved settings."
            }, {
              actions: y(() => [
                o(l(q), {
                  label: "Send test email",
                  severity: "secondary",
                  outlined: "",
                  loading: V.value,
                  disabled: !!K.value || V.value,
                  onClick: re
                }, {
                  icon: y(() => [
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
            p.value || E.value ? (t(), i("div", kt, [
              E.value ? (t(), i("p", _t, [
                o(l(h), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                b(c(E.value), 1)
              ])) : p.value?.status === "queued" ? (t(), i("p", bt, [
                o(l(h), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                a[6] || (a[6] = b("Sending the test…", -1))
              ])) : p.value?.status === "sent" ? (t(), i("p", xt, [
                o(l(h), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                a[7] || (a[7] = b("The test was accepted for delivery. Check your inbox.", -1))
              ])) : p.value?.status === "failed" && O.value ? (t(), i("div", $t, [
                o(l(h), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                d("div", wt, [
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
              I.value ? (t(), i("p", St, c(I.value), 1)) : u("", !0)
            ])) : u("", !0)
          ]),
          _: 1
        })
      ], 64)) : u("", !0)
    ], 512));
  }
}), Lt = { rootComponent: Ct, plugins: [de] };
export {
  Lt as config
};
