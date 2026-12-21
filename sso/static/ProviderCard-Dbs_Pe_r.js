import { defineComponent as Y, computed as v, useId as Z, reactive as J, ref as P, watch as ee, openBlock as o, createElementBlock as l, createElementVNode as n, createVNode as B, unref as r, createTextVNode as g, toDisplayString as c, createCommentVNode as p, normalizeClass as S, Fragment as j, renderList as te } from "vue";
import { Icon as C } from "@iconify/vue";
import { api as ae } from "@wippy-fe/proxy";
import { u as se, a as ne } from "./wc-runtime-CuuaQDIp.js";
import { t as I, h } from "./setting-text-BvP_1zj-.js";
const oe = {
  key: 0,
  class: "ap"
}, le = { class: "ap-body" }, ie = { class: "ap-bar" }, re = {
  key: 0,
  class: "ap-msg-inline ap-err"
}, ce = {
  key: 1,
  class: "ap-saved"
}, ue = ["disabled"], de = ["disabled"], pe = { class: "ap-cards" }, ve = { class: "ap-card" }, ye = { class: "ap-h" }, be = {
  key: 0,
  class: "ap-sub"
}, ke = ["href"], _e = { class: "ap-toggle-row" }, he = { class: "ap-toggle-text" }, ge = ["id"], me = ["aria-labelledby", "aria-checked", "title"], fe = {
  key: 0,
  class: "ap-toggle-row"
}, we = { class: "ap-toggle-text" }, Be = ["id"], Se = ["id"], Ce = {
  key: 1,
  class: "ap-hint ap-hint-err"
}, xe = ["aria-labelledby", "aria-describedby", "aria-checked", "title", "onClick"], je = ["for"], Ie = ["id", "aria-describedby", "placeholder", "value", "onInput"], De = ["id", "aria-describedby", "type", "placeholder", "value", "onInput"], Ne = ["id"], Ee = ["id"], Oe = {
  key: 4,
  class: "ap-hint ap-hint-err"
}, $e = ["for"], Fe = ["id", "aria-describedby", "value"], Te = ["id"], Pe = /* @__PURE__ */ Y({
  __name: "ProviderCard",
  setup(Ve) {
    const z = se(), K = ne(), k = v(() => z.value.config || null), m = v(() => k.value?.ui || {}), D = v(() => k.value?.namespace || ""), f = v(() => k.value?.fields || []), q = v(() => {
      const e = {};
      for (const a of f.value) e[a.key] = a;
      return e;
    });
    function N(e) {
      return q.value[e];
    }
    const G = Z(), i = (e, a) => `${G}-${e.key}-${a}`, x = (e) => [h(e) && i(e, "hint"), $(e) && i(e, "notice")].filter(Boolean).join(" ") || void 0, E = v(() => N("enabled") ?? { key: "enabled", value_type: "bool" });
    function _(e) {
      return e.value_type === "bool" ? "bool" : e.value_type === "secret" ? "secret" : e.schema?.kind === "string_list" || e.value_type === "json" ? "list" : "text";
    }
    const s = J({}), u = J({}), y = P(!1), O = P(!1);
    function $(e) {
      const a = e.schema?.notice;
      return a?.when.includes(String(s[e.key] ?? "").trim().toLowerCase()) ? a.text : "";
    }
    function V(e) {
      return Array.isArray(e) ? e.map(String).filter(Boolean) : typeof e == "string" ? e.split(/[\s,]+/).map((a) => a.trim()).filter(Boolean) : [];
    }
    function F() {
      for (const e of f.value)
        switch (_(e)) {
          case "bool":
            s[e.key] = !!e.value;
            break;
          case "secret":
            s[e.key] = "";
            break;
          case "list":
            s[e.key] = V(e.value).join(" ");
            break;
          default:
            s[e.key] = String(e.value ?? "");
        }
    }
    ee(k, F, { immediate: !0 });
    function T(e) {
      switch (_(e)) {
        case "bool":
          return !!s[e.key];
        case "secret":
          return String(s[e.key] ?? "").length ? s[e.key] : void 0;
        case "list": {
          const a = String(s[e.key] ?? "").split(/[\s,]+/).map((t) => t.trim()).filter(Boolean);
          return e.value_type === "json" ? a : a.join(" ");
        }
        default:
          return String(s[e.key] ?? "");
      }
    }
    function M(e) {
      switch (_(e)) {
        case "bool":
          return !!e.value;
        case "list": {
          const a = V(e.value);
          return e.value_type === "json" ? a : a.join(" ");
        }
        default:
          return String(e.value ?? "");
      }
    }
    function L(e) {
      const a = T(e);
      return a === void 0 ? !1 : _(e) === "secret" ? !0 : JSON.stringify(a) !== JSON.stringify(M(e));
    }
    const w = v({
      get: () => !!s.enabled,
      set: (e) => {
        s.enabled = e;
      }
    }), R = { issuer: 0, client_id: 1, client_secret: 2, tenant: 3, allow_unverified_email: 4 }, Q = v(() => f.value.filter((e) => e.key !== "enabled" && e.key !== "scopes").sort((e, a) => (R[e.key] ?? 9) - (R[a.key] ?? 9))), b = v(() => N("scopes"));
    function U() {
      const e = String(s.client_id ?? "").trim().length > 0, t = !!N("client_secret")?.has_value || String(s.client_secret ?? "").length > 0;
      return e && t;
    }
    const A = v(() => f.value.some(L));
    function H(e) {
      if (e && typeof e == "object" && typeof e.message == "string")
        return e.message;
    }
    function W(e) {
      const a = e && typeof e == "object" ? e.response : void 0;
      return H(a?.data) || (e instanceof Error ? e.message : "") || "save failed";
    }
    async function X() {
      if (!D.value || y.value) return;
      y.value = !0;
      const e = [...f.value].sort((t, d) => (t.key === "enabled" ? 1 : 0) - (d.key === "enabled" ? 1 : 0));
      let a = !1;
      for (const t of e)
        if (L(t)) {
          delete u[t.key];
          try {
            const { data: d } = await ae.put("/api/v1/settings", { namespace: D.value, key: t.key, value: T(t) });
            d?.success ? (a = !0, _(t) === "secret" ? t.has_value = !0 : t.value = T(t)) : u[t.key] = H(d) || "save failed";
          } catch (d) {
            u[t.key] = W(d);
          }
        }
      y.value = !1, a && (F(), O.value = !0, setTimeout(() => {
        O.value = !1;
      }, 2e3), K("config-changed", { namespace: D.value, enabled: !!s.enabled, configured: U() }));
    }
    return (e, a) => k.value ? (o(), l("div", oe, [
      n("div", le, [
        n("header", ie, [
          u.enabled ? (o(), l("span", re, [
            B(r(C), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            g(" " + c(u.enabled), 1)
          ])) : O.value ? (o(), l("span", ce, [
            B(r(C), {
              icon: "tabler:check",
              "aria-hidden": "true"
            }),
            a[2] || (a[2] = g(" Saved", -1))
          ])) : p("", !0),
          n("button", {
            class: "ap-btn ap-btn-ghost",
            disabled: !A.value || y.value,
            onClick: F
          }, "Discard", 8, ue),
          n("button", {
            class: "ap-btn ap-btn-primary",
            disabled: !A.value || y.value,
            onClick: X
          }, [
            B(r(C), {
              icon: y.value ? "tabler:loader-2" : "tabler:device-floppy",
              class: S(y.value && "spin"),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            g(" " + c(y.value ? "Saving…" : "Save"), 1)
          ], 8, de)
        ]),
        n("div", pe, [
          n("section", ve, [
            n("header", ye, [
              B(r(C), {
                icon: k.value.icon || "tabler:plug",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              g(" " + c(k.value.label), 1)
            ]),
            m.value.intro ? (o(), l("p", be, [
              g(c(m.value.intro) + " ", 1),
              m.value.docs_url ? (o(), l("a", {
                key: 0,
                href: m.value.docs_url,
                target: "_blank",
                rel: "noopener",
                class: "ap-link"
              }, [
                g(c(m.value.docs_label || "Docs") + " ", 1),
                B(r(C), {
                  icon: "tabler:external-link",
                  "aria-hidden": "true"
                })
              ], 8, ke)) : p("", !0)
            ])) : p("", !0),
            n("div", _e, [
              n("div", he, [
                n("span", {
                  id: i(E.value, "title"),
                  class: "ap-toggle-name"
                }, c(r(I)(E.value)), 9, ge),
                a[3] || (a[3] = n("span", { class: "ap-toggle-desc" }, "Turn on once the details below are set.", -1))
              ]),
              n("button", {
                type: "button",
                class: S(["ks-switch", { on: w.value }]),
                role: "switch",
                "aria-labelledby": i(E.value, "title"),
                "aria-checked": w.value,
                title: w.value ? "Enabled" : "Disabled",
                onClick: a[0] || (a[0] = (t) => w.value = !w.value)
              }, [...a[4] || (a[4] = [
                n("span", { class: "ks-switch-knob" }, null, -1)
              ])], 10, me)
            ]),
            (o(!0), l(j, null, te(Q.value, (t) => (o(), l(j, {
              key: t.key
            }, [
              _(t) === "bool" ? (o(), l("div", fe, [
                n("div", we, [
                  n("span", {
                    id: i(t, "title"),
                    class: "ap-toggle-name"
                  }, c(r(I)(t)), 9, Be),
                  r(h)(t) ? (o(), l("span", {
                    key: 0,
                    id: i(t, "hint"),
                    class: "ap-toggle-desc"
                  }, c(r(h)(t)), 9, Se)) : p("", !0),
                  u[t.key] ? (o(), l("span", Ce, c(u[t.key]), 1)) : p("", !0)
                ]),
                n("button", {
                  type: "button",
                  class: S(["ks-switch", { on: !!s[t.key] }]),
                  role: "switch",
                  "aria-labelledby": i(t, "title"),
                  "aria-describedby": x(t),
                  "aria-checked": !!s[t.key],
                  title: s[t.key] ? "Enabled" : "Disabled",
                  onClick: (d) => s[t.key] = !s[t.key]
                }, [...a[5] || (a[5] = [
                  n("span", { class: "ks-switch-knob" }, null, -1)
                ])], 10, xe)
              ])) : (o(), l(j, { key: 1 }, [
                n("label", {
                  for: i(t, "input"),
                  class: "ap-blabel"
                }, c(r(I)(t)), 9, je),
                _(t) === "secret" ? (o(), l("input", {
                  key: 0,
                  id: i(t, "input"),
                  "aria-describedby": x(t),
                  type: "password",
                  autocomplete: "off",
                  class: S(["ap-binput", { "ap-binput-invalid": u[t.key] }]),
                  placeholder: t.has_value ? "•••••••• set — leave blank to keep" : "Not set",
                  value: s[t.key],
                  onInput: (d) => s[t.key] = d.target.value
                }, null, 42, Ie)) : (o(), l("input", {
                  key: 1,
                  id: i(t, "input"),
                  "aria-describedby": x(t),
                  class: S(["ap-binput", { "ap-binput-invalid": u[t.key] }]),
                  type: t.key === "issuer" ? "url" : "text",
                  placeholder: t.key === "issuer" ? "https://issuer.example.com" : "",
                  value: s[t.key],
                  onInput: (d) => s[t.key] = d.target.value
                }, null, 42, De)),
                r(h)(t) ? (o(), l("p", {
                  key: 2,
                  id: i(t, "hint"),
                  class: "ap-hint"
                }, c(r(h)(t)), 9, Ne)) : p("", !0),
                $(t) ? (o(), l("p", {
                  key: 3,
                  id: i(t, "notice"),
                  class: "ap-note",
                  role: "status"
                }, c($(t)), 9, Ee)) : p("", !0),
                u[t.key] ? (o(), l("p", Oe, c(u[t.key]), 1)) : p("", !0)
              ], 64))
            ], 64))), 128)),
            b.value ? (o(), l(j, { key: 1 }, [
              n("label", {
                for: i(b.value, "input"),
                class: "ap-blabel"
              }, c(r(I)(b.value)), 9, $e),
              n("input", {
                id: i(b.value, "input"),
                "aria-describedby": x(b.value),
                class: "ap-binput",
                placeholder: "space or comma separated (optional)",
                value: s.scopes,
                onInput: a[1] || (a[1] = (t) => s.scopes = t.target.value)
              }, null, 40, Fe),
              r(h)(b.value) ? (o(), l("p", {
                key: 0,
                id: i(b.value, "hint"),
                class: "ap-hint"
              }, c(r(h)(b.value)), 9, Te)) : p("", !0)
            ], 64)) : p("", !0)
          ])
        ])
      ])
    ])) : p("", !0);
  }
});
export {
  Pe as default
};
//# sourceMappingURL=ProviderCard-Dbs_Pe_r.js.map
