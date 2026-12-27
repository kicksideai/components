import { u as re, P as ce } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as U, useId as te, openBlock as t, createElementBlock as l, unref as i, createElementVNode as u, toDisplayString as c, createCommentVNode as d, renderSlot as I, useModel as de, useSlots as ue, ref as h, watch as ve, normalizeClass as me, createVNode as o, createBlock as T, Transition as ye, withCtx as g, withDirectives as pe, vShow as fe, mergeModels as ge, onMounted as he, resolveDynamicComponent as ke, createTextVNode as x, shallowRef as K, computed as S, reactive as _e, createSlots as W, Fragment as Q, renderList as be } from "vue";
import { api as xe, loadByTagName as $e, host as we } from "@wippy-fe/proxy";
import { Icon as p } from "@iconify/vue";
import V from "primevue/button";
import Se from "primevue/select";
import X from "primevue/tag";
import { J as Te, K as Ce, A as Me, t as De, u as Ee, B as Be, _ as Ie, h as Ne, I as Y, i as Re, d as q, v as Le, E as Ve, g as Z } from "./systemTabs-B-2gIfxt.js";
const qe = ["aria-labelledby"], Ue = {
  key: 0,
  class: "kx-settings-group-head"
}, Ae = ["id"], Oe = {
  key: 0,
  class: "kx-settings-group-count"
}, Pe = { class: "kx-settings-group-list" }, z = /* @__PURE__ */ U({
  __name: "SettingsGroup",
  props: {
    title: {},
    count: {}
  },
  setup(n) {
    const b = te();
    return (r, k) => (t(), l("section", {
      class: "kx-settings-group",
      "aria-labelledby": n.title ? i(b) : void 0
    }, [
      n.title ? (t(), l("div", Ue, [
        u("h2", {
          id: i(b),
          class: "kx-settings-group-title"
        }, c(n.title), 9, Ae),
        n.count !== void 0 ? (t(), l("span", Oe, c(n.count), 1)) : d("", !0)
      ])) : d("", !0),
      u("div", Pe, [
        I(r.$slots, "default")
      ])
    ], 8, qe));
  }
}), ze = { class: "kx-settings-item-head" }, Fe = { class: "kx-settings-item-main" }, He = { class: "kx-settings-item-line" }, Je = { class: "kx-settings-item-title" }, je = {
  key: 0,
  class: "kx-settings-item-desc"
}, Ge = {
  key: 1,
  class: "kx-settings-item-meta"
}, Ke = { class: "kx-settings-item-actions" }, We = ["aria-expanded", "aria-controls", "aria-label"], Qe = ["id", "inert"], Xe = { class: "kx-settings-item-clip" }, Ye = { class: "kx-settings-item-body" }, ee = /* @__PURE__ */ U({
  __name: "SettingsItem",
  props: /* @__PURE__ */ ge({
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
    const b = n, r = de(n, "open"), k = ue(), f = te(), v = h(r.value);
    return ve(r, (_) => {
      _ && (v.value = !0);
    }), (_, C) => (t(), l("article", {
      class: me(["kx-settings-item", { "kx-settings-item-open": r.value && i(k).default }])
    }, [
      u("div", ze, [
        u("div", Fe, [
          u("div", He, [
            u("h3", Je, c(n.title), 1),
            I(_.$slots, "status")
          ]),
          n.description ? (t(), l("p", je, c(n.description), 1)) : d("", !0),
          i(k).meta ? (t(), l("p", Ge, [
            I(_.$slots, "meta")
          ])) : d("", !0)
        ]),
        u("div", Ke, [
          i(k).default ? (t(), l("button", {
            key: 0,
            type: "button",
            class: "kx-settings-item-expand",
            "aria-expanded": r.value,
            "aria-controls": i(f),
            "aria-label": (n.expandLabel || "Details") + " " + n.title,
            onClick: C[0] || (C[0] = (w) => r.value = !r.value)
          }, [
            u("span", null, c(n.expandLabel || "Details"), 1),
            o(i(p), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            })
          ], 8, We)) : d("", !0),
          I(_.$slots, "actions")
        ])
      ]),
      i(k).default ? (t(), T(ye, {
        key: 0,
        name: "kx-settings-item-motion"
      }, {
        default: g(() => [
          v.value || b.keepMounted ? pe((t(), l("div", {
            key: 0,
            id: i(f),
            inert: !r.value,
            class: "kx-settings-item-panel"
          }, [
            u("div", Xe, [
              u("div", Ye, [
                I(_.$slots, "default")
              ])
            ])
          ], 8, Qe)), [
            [fe, r.value]
          ]) : d("", !0)
        ]),
        _: 3
      })) : d("", !0)
    ], 2));
  }
});
async function Ze(n, b) {
  try {
    const { data: r } = await xe.put("/api/v1/settings", { namespace: "kickside.mail", key: "driver", value: n, expected_revision: b });
    if (r?.success) return;
    throw Te(r, "Delivery service");
  } catch (r) {
    throw Ce(r, "Delivery service");
  }
}
const et = (n) => n instanceof Me && n.status === 409, tt = {
  key: 0,
  class: "mail-provider-frame"
}, st = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, at = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, F = /* @__PURE__ */ U({
  __name: "SettingsProvider",
  props: {
    config: {},
    editor: { default: "kickside-settings-provider" }
  },
  emits: ["saved"],
  setup(n, { emit: b }) {
    const r = b, k = h(!!customElements.get(n.editor)), f = h("");
    return he(async () => {
      if (!k.value)
        try {
          await $e(n.editor, { timeoutMs: 8e3 }), k.value = !0;
        } catch (v) {
          f.value = v instanceof Error ? v.message : String(v);
        }
    }), (v, _) => k.value ? (t(), l("div", tt, [
      (t(), T(ke(n.editor), {
        class: "mail-provider",
        "^config": JSON.stringify(n.config),
        onSaved: _[0] || (_[0] = (C) => r("saved"))
      }, null, 40, ["^config"]))
    ])) : f.value ? (t(), l("p", st, "The " + c(n.config.title) + " settings could not be loaded. " + c(f.value), 1)) : (t(), l("p", at, [
      o(i(p), {
        icon: "tabler:loader-2",
        class: "spin",
        "aria-hidden": "true"
      }),
      x("Loading " + c(n.config.title) + " settings…", 1)
    ]));
  }
}), it = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, lt = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "alert"
}, nt = {
  key: 2,
  class: "kx-err mail-error",
  role: "alert"
}, ot = {
  key: 0,
  class: "kx-notice warn mail-block",
  role: "alert"
}, rt = {
  key: 1,
  class: "kx-notice warn mail-block",
  role: "status"
}, ct = {
  key: 2,
  class: "kx-notice info mail-block",
  role: "status"
}, dt = { class: "mail-setting-control" }, ut = {
  key: 0,
  class: "mail-kind"
}, vt = { key: 1 }, mt = { class: "mail-service-option" }, yt = { class: "mail-kind" }, pt = {
  key: 0,
  class: "mail-sub"
}, ft = {
  key: 0,
  class: "mail-field-error",
  role: "alert"
}, gt = {
  key: 0,
  class: "mail-test-result",
  role: "status"
}, ht = {
  key: 0,
  class: "kx-notice error mail-block"
}, kt = {
  key: 1,
  class: "kx-notice mail-block"
}, _t = {
  key: 2,
  class: "kx-notice info mail-block"
}, bt = {
  key: 3,
  class: "kx-notice error mail-block"
}, xt = { class: "mail-failure-body" }, $t = {
  key: 4,
  class: "kx-notice warn mail-block",
  role: "alert"
}, wt = /* @__PURE__ */ U({
  __name: "DeliverySettings",
  setup(n) {
    const b = h(!0), r = h(!1), k = De("mail"), f = h(""), v = K(), _ = h(), C = Z();
    async function w() {
      const e = C();
      try {
        const s = await Y.status();
        if (!e()) return;
        v.value = s, r.value = !1, f.value = "";
      } catch (s) {
        if (!e()) return;
        r.value = Re(s), f.value = r.value ? "" : q(s, "Delivery settings could not be loaded.");
      } finally {
        e() && (b.value = !1);
      }
    }
    function H(e = "") {
      Le(_.value, "/system/mail" + e);
    }
    const N = S(() => v.value?.transports ?? []), m = S(() => N.value.find((e) => e.id === v.value?.driver?.id)), se = S(() => N.value.map((e) => ({
      value: e.id,
      label: e.title,
      icon: e.icon,
      ready: e.ready,
      reason: e.reason
    }))), ae = S(() => {
      const e = m.value;
      return e ? e.ready ? e.description : e.reason ?? e.description : "Choose the service that delivers your email.";
    }), M = h(!1), R = h(""), D = h("");
    async function ie(e) {
      const s = v.value;
      if (!e || !s || e === s.driver?.id || M.value) return;
      const a = N.value.find(($) => $.id === e);
      if (a && !(s.driver && !await we.confirm({
        header: `Send email through ${a.title}?`,
        message: `Email sent after this goes through ${a.title} instead of ${s.driver.label}.`,
        acceptLabel: `Use ${a.title}`,
        rejectLabel: "Cancel"
      }))) {
        M.value = !0, R.value = D.value = "";
        try {
          await Ze(e, s.driver_revision), D.value = `Mail now sends through ${a.title}.`;
        } catch ($) {
          et($) ? D.value = "Someone changed the delivery service while you were here. It shows the current choice now." : R.value = q($, "The delivery service could not be changed.");
        } finally {
          await w(), M.value = !1;
        }
      }
    }
    const J = (e) => ({ namespace: e.settings_ns, title: e.title, icon: e.icon, help: e.description }), j = S(() => N.value.filter((e) => e.id !== m.value?.id)), A = _e({}), le = {
      namespace: "kickside.mail",
      title: "Sender",
      icon: "tabler:at",
      help: "Who recipients see the email from, where replies go, and how long Mail keeps the delivery log."
    }, y = K(), L = h(!1), E = h(""), B = h(""), ne = Z();
    async function O() {
      const e = y.value?.message_id;
      if (!e) return;
      const s = ne();
      try {
        const a = await Ve.get(e);
        s() && y.value?.message_id === e && (y.value = a, B.value = "");
      } catch (a) {
        s() && y.value?.message_id === e && (B.value = q(a, "The test email status could not be loaded."));
      }
    }
    re(async () => {
      await w(), y.value?.status === "queued" && await O();
    }), Ee("mail.activity", () => {
      y.value?.status === "queued" && O();
    });
    async function oe() {
      L.value = !0, E.value = B.value = "", y.value = void 0;
      try {
        const e = await Y.sendTest();
        y.value = { message_id: e.message_id, status: "queued" }, await O();
      } catch (e) {
        E.value = q(e, "The test email could not be sent.");
      } finally {
        L.value = !1, w();
      }
    }
    const P = S(() => {
      const e = y.value?.last_error;
      if (e)
        return Be(e.code, v.value?.driver?.label ?? "The service", "above") ?? { lead: "The service did not accept the test.", next: e.message };
    }), G = S(() => m.value ? "" : "Choose a service to send a test.");
    return (e, s) => (t(), l("section", {
      ref_key: "root",
      ref: _,
      class: "mail-delivery",
      "aria-label": "Mail delivery settings"
    }, [
      o(Ie, {
        title: "Mail",
        description: "How email leaves this workspace. Templates and their look are in System → Mail."
      }, W({ _: 2 }, [
        i(k) && !r.value ? {
          name: "actions",
          fn: g(() => [
            o(i(V), {
              label: "Templates",
              severity: "secondary",
              outlined: "",
              onClick: s[0] || (s[0] = (a) => H())
            }, {
              icon: g(() => [
                o(i(p), {
                  icon: "tabler:template",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            })
          ]),
          key: "0"
        } : void 0
      ]), 1024),
      b.value ? (t(), l("p", it, [
        o(i(p), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        s[6] || (s[6] = x("Loading delivery settings…", -1))
      ])) : r.value ? (t(), l("p", lt, [
        o(i(p), {
          icon: "tabler:lock",
          "aria-hidden": "true"
        }),
        s[7] || (s[7] = x("Ask an administrator to grant you access to mail delivery.", -1))
      ])) : f.value && !v.value ? (t(), l("div", nt, [
        u("span", null, c(f.value), 1),
        o(i(V), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          size: "small",
          onClick: s[1] || (s[1] = (a) => w())
        })
      ])) : v.value ? (t(), l(Q, { key: 3 }, [
        f.value ? (t(), l("p", ot, c(f.value), 1)) : d("", !0),
        !v.value.configured && v.value.reason ? (t(), l("p", rt, [
          o(i(p), {
            icon: "tabler:alert-triangle",
            "aria-hidden": "true"
          }),
          u("span", null, [
            s[8] || (s[8] = u("strong", null, "Mail is not set up yet.", -1)),
            x(" " + c(v.value.reason), 1)
          ])
        ])) : d("", !0),
        D.value ? (t(), l("p", ct, [
          o(i(p), {
            icon: "tabler:circle-check",
            "aria-hidden": "true"
          }),
          x(c(D.value), 1)
        ])) : d("", !0),
        o(z, {
          title: "Delivery service",
          class: "mail-service-group"
        }, {
          default: g(() => [
            o(ee, {
              title: "Service",
              description: ae.value
            }, W({
              actions: g(() => [
                u("span", dt, [
                  o(i(Se), {
                    "model-value": m.value?.id,
                    options: se.value,
                    "option-label": "label",
                    "option-value": "value",
                    "append-to": "self",
                    fluid: "",
                    placeholder: "Choose a service…",
                    "aria-label": "Service",
                    loading: M.value,
                    disabled: M.value,
                    "empty-message": "No delivery service is installed",
                    "onUpdate:modelValue": ie
                  }, {
                    value: g(({ value: a, placeholder: $ }) => [
                      a && m.value ? (t(), l("span", ut, [
                        o(i(p), {
                          icon: m.value.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        x(c(m.value.title), 1)
                      ])) : (t(), l("span", vt, c($), 1))
                    ]),
                    option: g(({ option: a }) => [
                      u("span", mt, [
                        u("span", yt, [
                          o(i(p), {
                            icon: a.icon,
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          x(c(a.label), 1)
                        ]),
                        o(i(X), {
                          severity: a.ready ? "success" : "warn",
                          value: a.ready ? "Ready" : "Needs setup",
                          class: "kx-tag-sm"
                        }, null, 8, ["severity", "value"]),
                        !a.ready && a.reason ? (t(), l("span", pt, c(a.reason), 1)) : d("", !0)
                      ])
                    ]),
                    _: 1
                  }, 8, ["model-value", "options", "loading", "disabled"]),
                  R.value ? (t(), l("small", ft, c(R.value), 1)) : d("", !0)
                ])
              ]),
              _: 2
            }, [
              m.value ? {
                name: "status",
                fn: g(() => [
                  o(i(X), {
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
        m.value ? (t(), T(F, {
          key: m.value.id + (m.value.ui_component ?? ""),
          editor: m.value.ui_component,
          config: J(m.value),
          onSaved: s[2] || (s[2] = (a) => w())
        }, null, 8, ["editor", "config"])) : d("", !0),
        j.value.length ? (t(), T(z, {
          key: 4,
          title: m.value ? "Other services" : "Services",
          class: "mail-other-services"
        }, {
          default: g(() => [
            (t(!0), l(Q, null, be(j.value, (a) => (t(), T(Ne, {
              key: a.id,
              open: A[a.id],
              "onUpdate:open": ($) => A[a.id] = $,
              label: a.title
            }, {
              default: g(() => [
                A[a.id] ? (t(), T(F, {
                  key: a.id + (a.ui_component ?? ""),
                  editor: a.ui_component,
                  config: J(a),
                  onSaved: s[3] || (s[3] = ($) => w())
                }, null, 8, ["editor", "config"])) : d("", !0)
              ]),
              _: 2
            }, 1032, ["open", "onUpdate:open", "label"]))), 128))
          ]),
          _: 1
        }, 8, ["title"])) : d("", !0),
        o(F, {
          config: le,
          onSaved: s[4] || (s[4] = (a) => w())
        }),
        o(z, { title: "Test" }, {
          default: g(() => [
            o(ee, {
              title: "Send a test email",
              description: G.value || "Sends a short message to you with the saved settings."
            }, {
              actions: g(() => [
                o(i(V), {
                  label: "Send test email",
                  severity: "secondary",
                  outlined: "",
                  loading: L.value,
                  disabled: !!G.value || L.value,
                  onClick: oe
                }, {
                  icon: g(() => [
                    o(i(p), {
                      icon: "tabler:send",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ]),
              _: 1
            }, 8, ["description"]),
            y.value || E.value ? (t(), l("div", gt, [
              E.value ? (t(), l("p", ht, [
                o(i(p), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                x(c(E.value), 1)
              ])) : y.value?.status === "queued" ? (t(), l("p", kt, [
                o(i(p), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                s[9] || (s[9] = x("Sending the test…", -1))
              ])) : y.value?.status === "sent" ? (t(), l("p", _t, [
                o(i(p), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                }),
                s[10] || (s[10] = x("The test was accepted for delivery. Check your inbox.", -1))
              ])) : y.value?.status === "failed" && P.value ? (t(), l("div", bt, [
                o(i(p), {
                  icon: "tabler:alert-triangle",
                  "aria-hidden": "true"
                }),
                u("div", xt, [
                  u("strong", null, c(P.value.lead), 1),
                  u("span", null, c(P.value.next), 1),
                  i(k) ? (t(), T(i(V), {
                    key: 0,
                    link: "",
                    size: "small",
                    class: "mail-inline-link",
                    label: "Open it in Activity",
                    onClick: s[5] || (s[5] = (a) => H("/activity/" + encodeURIComponent(y.value.message_id)))
                  })) : d("", !0)
                ])
              ])) : d("", !0),
              B.value ? (t(), l("p", $t, c(B.value), 1)) : d("", !0)
            ])) : d("", !0)
          ]),
          _: 1
        })
      ], 64)) : d("", !0)
    ], 512));
  }
}), Nt = { rootComponent: wt, plugins: [ce] };
export {
  Nt as config
};
