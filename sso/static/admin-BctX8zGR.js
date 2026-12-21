import { defineComponent as oe, ref as w, onMounted as le, watch as ye, onBeforeUnmount as be, openBlock as s, createElementBlock as o, toDisplayString as d, computed as v, reactive as J, createCommentVNode as g, createVNode as h, unref as y, createTextVNode as R, Fragment as b, renderList as E, createBlock as te, createElementVNode as r, normalizeClass as $ } from "vue";
import { Icon as k } from "@iconify/vue";
import { loadByTagName as ke, api as Y } from "@wippy-fe/proxy";
import { u as we } from "./wc-runtime-CuuaQDIp.js";
const Ce = { class: "ks-wcmount" }, Se = {
  key: 0,
  class: "ks-wcmount-fail"
}, ae = /* @__PURE__ */ oe({
  __name: "WcMount",
  props: {
    tag: {},
    config: {}
  },
  emits: ["change"],
  setup(x, { emit: I }) {
    const u = x, D = I, L = w(null), m = w(!1);
    let p = null;
    function N(_) {
      D("change", _.detail);
    }
    async function G(_) {
      if (!customElements.get(_))
        try {
          await ke(_, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function f() {
      if (m.value = !1, !!L.value) {
        if (p && (p.removeEventListener("config-changed", N), p = null), L.value.innerHTML = "", !u.tag) {
          m.value = !0;
          return;
        }
        try {
          await G(u.tag), p = document.createElement(u.tag);
          try {
            p.setAttribute("config", JSON.stringify(u.config || {}));
          } catch {
          }
          p.addEventListener("config-changed", N), p.style.display = "block", L.value.appendChild(p), m.value = !customElements.get(u.tag);
        } catch {
          m.value = !0;
        }
      }
    }
    return le(f), ye(() => u.tag, f), be(() => {
      p && p.removeEventListener("config-changed", N);
    }), (_, j) => (s(), o("div", Ce, [
      m.value ? (s(), o("div", Se, "Provider card “" + d(x.tag) + "” is not available.", 1)) : (s(), o("div", {
        key: 1,
        ref_key: "host",
        ref: L
      }, null, 512))
    ]));
  }
}), Ee = { class: "ap" }, Le = {
  key: 0,
  class: "ap-providers"
}, Ae = {
  key: 0,
  class: "ap-msg ap-err"
}, Be = {
  key: 1,
  class: "ap-loading"
}, Pe = {
  key: 1,
  class: "ap-body"
}, Ne = {
  key: 0,
  class: "ap-bar"
}, Ge = {
  key: 0,
  class: "ap-saved"
}, Oe = ["disabled"], Re = ["disabled"], je = {
  key: 1,
  class: "ap-msg ap-err"
}, Te = {
  key: 2,
  class: "ap-loading"
}, $e = {
  key: 3,
  class: "ap-cards"
}, xe = { class: "ap-card" }, Ie = { class: "ap-h" }, De = {
  key: 0,
  class: "ap-toggle-row"
}, Ue = { class: "ap-toggle-text" }, Me = {
  key: 0,
  class: "ap-toggle-desc"
}, Ke = ["aria-checked"], Ve = { class: "pv-group-title" }, Fe = {
  key: 0,
  class: "ap-toggle-row"
}, Je = { class: "ap-toggle-text" }, Ye = { class: "ap-toggle-name" }, ze = ["aria-checked", "onClick"], He = { class: "ap-blabel" }, We = ["value", "onChange"], qe = ["value"], Qe = {
  key: 1,
  class: "ks-map"
}, Xe = ["value", "onInput"], Ze = ["value", "onChange"], et = ["value"], tt = ["onClick"], at = ["onClick"], nt = ["placeholder", "value", "onInput"], st = {
  key: 3,
  class: "ap-hint ap-hint-err"
}, ot = "kickside.sso", ne = "kickside-sso-provider", lt = "enabled", se = "Group sync", pt = /* @__PURE__ */ oe({
  __name: "admin",
  setup(x) {
    const I = [
      "enabled",
      "auto_provision",
      "allowed_email_domains",
      "default_group",
      "group_claim_name",
      "group_mapping",
      "post_login_redirect_allowlist"
    ];
    function u(e, t) {
      return `${e}|${t}`;
    }
    const D = we(), L = v(() => D.value?.config || {}), m = v(() => {
      const e = L.value.provider;
      return typeof e == "string" && e.length ? e : "";
    }), p = v(() => !m.value && L.value.scope === "global"), N = v(() => !!m.value), G = w(!0), f = w(""), _ = w(ot), j = w([]), T = w([]), U = w([]), l = J({}), O = J({}), M = J({}), A = w(""), ie = v(() => {
      const e = {};
      for (const t of T.value) e[u(t.namespace, t.key)] = t;
      return e;
    });
    function c(e) {
      return ie.value[e];
    }
    const K = v(() => I.map((e) => u(_.value, e)).filter((e) => !!c(e))), z = v(() => j.value.filter((e) => e.id === m.value)), re = [
      { title: "Provisioning", icon: "tabler:user-plus", keys: ["auto_provision", "allowed_email_domains", "default_group"] },
      { title: se, icon: "tabler:users-group", keys: ["group_claim_name", "group_mapping"] },
      { title: "Redirects", icon: "tabler:route", keys: ["post_login_redirect_allowlist"] }
    ], B = v(() => u(_.value, lt)), ce = v(() => re.map((e) => ({ ...e, ids: e.keys.map((t) => u(_.value, t)).filter((t) => !!c(t)) })).filter((e) => e.ids.length)), ue = v(() => j.value.filter((e) => e.group_mapping_applies === !1)), H = v(() => K.value.some((e) => {
      const t = c(e);
      return t && Q(t);
    })), pe = v(() => K.value.some((e) => M[e]));
    function C(e) {
      if (e.value_type === "bool") return "bool";
      if (e.value_type === "secret") return "secret";
      const t = e.schema?.kind;
      return t === "string_list" ? "list" : t === "group_ref" ? "group" : t === "mapping" ? "mapping" : "text";
    }
    function W(e) {
      return Array.isArray(e) ? e.map((t) => String(t)).filter(Boolean) : typeof e == "string" ? e.split(/[\s,]+/).map((t) => t.trim()).filter(Boolean) : [];
    }
    function de(e) {
      return e && typeof e == "object" && !Array.isArray(e) ? Object.entries(e).map(([t, n]) => ({ k: t, v: String(n ?? "") })) : [];
    }
    function V(e) {
      const t = u(e.namespace, e.key);
      switch (C(e)) {
        case "bool":
          l[t] = !!e.value;
          break;
        case "secret":
          l[t] = "";
          break;
        case "list":
          l[t] = W(e.value).join(" ");
          break;
        case "mapping":
          l[t] = de(e.value);
          break;
        default:
          l[t] = String(e.value ?? "");
      }
    }
    function q(e) {
      const t = u(e.namespace, e.key);
      switch (C(e)) {
        case "bool":
          return !!l[t];
        case "secret":
          return String(l[t] ?? "").length ? l[t] : void 0;
        case "list": {
          const n = String(l[t] ?? "").split(/[\s,]+/).map((a) => a.trim()).filter(Boolean);
          return e.value_type === "json" ? n : n.join(" ");
        }
        case "mapping": {
          const n = {};
          for (const a of l[t]) {
            const i = a.k.trim();
            i && (n[i] = a.v);
          }
          return n;
        }
        default:
          return String(l[t] ?? "");
      }
    }
    function ve(e) {
      switch (C(e)) {
        case "bool":
          return !!e.value;
        case "list": {
          const t = W(e.value);
          return e.value_type === "json" ? t : t.join(" ");
        }
        case "mapping":
          return e.value && typeof e.value == "object" ? e.value : {};
        default:
          return String(e.value ?? "");
      }
    }
    function Q(e) {
      const t = q(e);
      return t === void 0 ? !1 : C(e) === "secret" ? !0 : JSON.stringify(t) !== JSON.stringify(ve(e));
    }
    function ge(e) {
      l[e].push({ k: "", v: "" });
    }
    function fe(e, t) {
      l[e].splice(t, 1);
    }
    function X(e) {
      const t = e.fields.map((n) => {
        const a = c(u(e.namespace, n));
        return {
          key: n,
          value_type: a?.value_type ?? "string",
          value: a?.value,
          has_value: a?.has_value,
          description: a?.description,
          schema: a?.schema ?? null
        };
      });
      return { namespace: e.namespace, label: e.label, icon: e.icon, engine: e.engine, ui: e.ui ?? null, fields: t };
    }
    async function F() {
      const { data: e } = await Y.get("/api/v1/sso/providers");
      if (!e?.success) throw new Error(e?.error || "failed to load providers");
      typeof e.global_namespace == "string" && (_.value = e.global_namespace);
      const t = e.settings || {};
      return T.value = Object.values(t).map((n) => ({
        namespace: n.namespace,
        key: n.key,
        value_type: n.value_type,
        schema: n.schema ?? null,
        description: n.description,
        has_value: n.has_value,
        value: n.value
      })), e.providers;
    }
    async function Z() {
      G.value = !0, f.value = "";
      try {
        const [e, t] = await Promise.all([
          F(),
          Y.get("/api/v1/users/assignable-scopes").catch(() => ({ data: { success: !1 } }))
        ]);
        j.value = e;
        const n = t.data?.success ? t.data.scopes : [];
        U.value = n.map((a) => ({ id: a.id, label: a.label || a.id }));
        for (const a of T.value) V(a);
      } catch (e) {
        f.value = e instanceof Error ? e.message : String(e);
      } finally {
        G.value = !1;
      }
    }
    function _e(e) {
      return e?.response?.data?.error || e?.message || "save failed";
    }
    async function me(e, t) {
      A.value = t, f.value = "";
      const n = [];
      try {
        for (const a of e) {
          const i = c(a);
          if (!(!i || !Q(i))) {
            delete O[a];
            try {
              const { data: P } = await Y.put("/api/v1/settings", { namespace: i.namespace, key: i.key, value: q(i) });
              P?.success ? (n.push(a), M[a] = !0) : O[a] = P?.error || "save failed";
            } catch (P) {
              O[a] = _e(P);
            }
          }
        }
        if (n.length) {
          j.value = await F();
          for (const a of n) {
            const i = c(a);
            i && V(i);
          }
          setTimeout(() => {
            for (const a of n) delete M[a];
          }, 2500);
        }
      } finally {
        A.value = "";
      }
    }
    async function he() {
      await me(K.value, "global");
    }
    async function ee() {
      try {
        await F();
        for (const e of T.value) V(e);
      } catch {
      }
    }
    return le(Z), (e, t) => (s(), o("div", Ee, [
      N.value && !p.value ? (s(), o("div", Le, [
        f.value ? (s(), o("div", Ae, d(f.value), 1)) : g("", !0),
        G.value ? (s(), o("div", Be, [
          h(y(k), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          t[1] || (t[1] = R(" Loading…", -1))
        ])) : g("", !0),
        (s(!0), o(b, null, E(z.value, (n) => (s(), te(ae, {
          key: n.id,
          tag: n.ui_component || ne,
          config: X(n),
          onChange: ee
        }, null, 8, ["tag", "config"]))), 128))
      ])) : (s(), o("div", Pe, [
        p.value ? (s(), o("header", Ne, [
          pe.value ? (s(), o("span", Ge, [
            h(y(k), {
              icon: "tabler:check",
              "aria-hidden": "true"
            }),
            t[2] || (t[2] = R(" Saved", -1))
          ])) : g("", !0),
          r("button", {
            class: "ap-btn ap-btn-ghost",
            disabled: !H.value || A.value === "global",
            onClick: Z
          }, "Discard", 8, Oe),
          r("button", {
            class: "ap-btn ap-btn-primary",
            disabled: !H.value || A.value === "global",
            onClick: he
          }, [
            h(y(k), {
              icon: A.value === "global" ? "tabler:loader-2" : "tabler:device-floppy",
              class: $(A.value === "global" && "spin"),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            R(" " + d(A.value === "global" ? "Saving…" : "Save"), 1)
          ], 8, Re)
        ])) : g("", !0),
        f.value ? (s(), o("div", je, d(f.value), 1)) : g("", !0),
        G.value ? (s(), o("div", Te, [
          h(y(k), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          t[3] || (t[3] = R(" Loading…", -1))
        ])) : p.value ? (s(), o("div", $e, [
          r("section", xe, [
            r("header", Ie, [
              h(y(k), {
                icon: "tabler:shield-lock",
                "aria-hidden": "true"
              }),
              t[4] || (t[4] = R(" Single sign-on", -1))
            ]),
            c(B.value) ? (s(), o("div", De, [
              r("div", Ue, [
                t[5] || (t[5] = r("span", { class: "ap-toggle-name" }, "Enabled", -1)),
                c(B.value).description ? (s(), o("span", Me, d(c(B.value).description), 1)) : g("", !0)
              ]),
              r("button", {
                type: "button",
                class: $(["ks-switch", { on: l[B.value] }]),
                role: "switch",
                "aria-checked": !!l[B.value],
                onClick: t[0] || (t[0] = (n) => l[B.value] = !l[B.value])
              }, [...t[6] || (t[6] = [
                r("span", { class: "ks-switch-knob" }, null, -1)
              ])], 10, Ke)
            ])) : g("", !0),
            (s(!0), o(b, null, E(ce.value, (n) => (s(), o("div", {
              key: n.title,
              class: "pv-group"
            }, [
              r("h3", Ve, [
                h(y(k), {
                  icon: n.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                R(" " + d(n.title), 1)
              ]),
              n.title === se ? (s(!0), o(b, { key: 0 }, E(ue.value, (a) => (s(), o("p", {
                key: a.id,
                class: "ap-note"
              }, " The group mapping does not apply to " + d(a.label) + " with its current tenant setting. Set your own tenant in the " + d(a.label) + " settings to use it. Groups people already have stay until you change them in Users. ", 1))), 128)) : g("", !0),
              (s(!0), o(b, null, E(n.ids, (a) => (s(), o("div", {
                key: a,
                class: "pv-field"
              }, [
                C(c(a)) === "bool" ? (s(), o("div", Fe, [
                  r("div", Je, [
                    r("span", Ye, d(c(a).description || c(a).key), 1)
                  ]),
                  r("button", {
                    type: "button",
                    class: $(["ks-switch", { on: l[a] }]),
                    role: "switch",
                    "aria-checked": !!l[a],
                    onClick: (i) => l[a] = !l[a]
                  }, [...t[7] || (t[7] = [
                    r("span", { class: "ks-switch-knob" }, null, -1)
                  ])], 10, ze)
                ])) : (s(), o(b, { key: 1 }, [
                  r("label", He, d(c(a).description || c(a).key), 1),
                  C(c(a)) === "group" ? (s(), o("select", {
                    key: 0,
                    class: "ap-binput",
                    value: l[a],
                    onChange: (i) => l[a] = i.target.value
                  }, [
                    t[8] || (t[8] = r("option", { value: "" }, "— none —", -1)),
                    (s(!0), o(b, null, E(U.value, (i) => (s(), o("option", {
                      key: i.id,
                      value: i.id
                    }, d(i.label), 9, qe))), 128))
                  ], 40, We)) : C(c(a)) === "mapping" ? (s(), o("div", Qe, [
                    (s(!0), o(b, null, E(l[a], (i, P) => (s(), o("div", {
                      key: P,
                      class: "ks-map-row"
                    }, [
                      r("input", {
                        class: "ap-binput",
                        placeholder: "IdP group",
                        value: i.k,
                        onInput: (S) => i.k = S.target.value
                      }, null, 40, Xe),
                      h(y(k), {
                        icon: "tabler:arrow-right",
                        class: "ks-map-arrow",
                        "aria-hidden": "true"
                      }),
                      r("select", {
                        class: "ap-binput",
                        value: i.v,
                        onChange: (S) => i.v = S.target.value
                      }, [
                        t[9] || (t[9] = r("option", { value: "" }, "— select group —", -1)),
                        (s(!0), o(b, null, E(U.value, (S) => (s(), o("option", {
                          key: S.id,
                          value: S.id
                        }, d(S.label), 9, et))), 128))
                      ], 40, Ze),
                      r("button", {
                        type: "button",
                        class: "ap-icon-btn",
                        title: "Remove",
                        "aria-label": "Remove mapping",
                        onClick: (S) => fe(a, P)
                      }, [
                        h(y(k), {
                          icon: "tabler:trash",
                          "aria-hidden": "true"
                        })
                      ], 8, tt)
                    ]))), 128)),
                    r("button", {
                      type: "button",
                      class: "ap-icon-btn ks-map-add",
                      title: "Add mapping",
                      "aria-label": "Add mapping",
                      onClick: (i) => ge(a)
                    }, [
                      h(y(k), {
                        icon: "tabler:plus",
                        "aria-hidden": "true"
                      })
                    ], 8, at)
                  ])) : (s(), o("input", {
                    key: 2,
                    type: "text",
                    class: $(["ap-binput", { "ap-binput-invalid": O[a] }]),
                    placeholder: C(c(a)) === "list" ? "space or comma separated" : "",
                    value: l[a],
                    onInput: (i) => l[a] = i.target.value
                  }, null, 42, nt)),
                  O[a] ? (s(), o("p", st, d(O[a]), 1)) : g("", !0)
                ], 64))
              ]))), 128))
            ]))), 128))
          ]),
          N.value ? (s(!0), o(b, { key: 0 }, E(z.value, (n) => (s(), te(ae, {
            key: n.id,
            tag: n.ui_component || ne,
            config: X(n),
            onChange: ee
          }, null, 8, ["tag", "config"]))), 128)) : g("", !0)
        ])) : g("", !0)
      ]))
    ]));
  }
});
export {
  pt as default
};
//# sourceMappingURL=admin-BctX8zGR.js.map
