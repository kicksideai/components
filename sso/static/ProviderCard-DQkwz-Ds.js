import { defineComponent as ee, computed as v, useId as te, reactive as J, ref as P, watch as ae, openBlock as l, createElementBlock as i, createElementVNode as n, createVNode as m, unref as o, createTextVNode as g, toDisplayString as r, createCommentVNode as u, normalizeClass as F, Fragment as x, renderList as se, createBlock as z } from "vue";
import { Icon as B } from "@iconify/vue";
import { t as j, h as _, a as I } from "./setting-text-C01xGNxv.js";
import { api as le } from "@wippy-fe/proxy";
import { u as ne, a as oe } from "./wc-runtime-CuuaQDIp.js";
const ie = {
  key: 0,
  class: "ap"
}, re = { class: "ap-body" }, ce = { class: "ap-bar" }, de = {
  key: 0,
  class: "ap-msg-inline ap-err"
}, ue = {
  key: 1,
  class: "ap-saved"
}, pe = ["disabled"], ve = ["disabled"], ye = { class: "ap-cards" }, be = { class: "ap-card" }, ke = { class: "ap-h" }, he = {
  key: 0,
  class: "ap-sub"
}, _e = ["href"], me = { class: "ap-toggle-row" }, ge = { class: "ap-toggle-text" }, fe = ["id"], we = ["aria-labelledby", "aria-checked", "title"], Se = {
  key: 0,
  class: "ap-toggle-row"
}, Be = { class: "ap-toggle-text" }, Ce = ["id"], xe = ["id"], je = {
  key: 1,
  class: "ap-hint ap-hint-err"
}, Ve = ["aria-labelledby", "aria-describedby", "aria-checked", "title", "onClick"], De = ["for"], Ne = ["id"], Ee = {
  key: 3,
  class: "ap-hint ap-hint-err"
}, Oe = ["id"], Ue = ["for"], $e = ["id"], Fe = {
  key: 1,
  class: "ap-hint ap-hint-err"
}, Je = /* @__PURE__ */ ee({
  __name: "ProviderCard",
  setup(Ie) {
    const K = ne(), q = oe(), k = v(() => K.value.config || null), f = v(() => k.value?.ui || {}), V = v(() => k.value?.namespace || ""), w = v(() => k.value?.fields || []), G = v(() => {
      const e = {};
      for (const a of w.value) e[a.key] = a;
      return e;
    });
    function D(e) {
      return G.value[e];
    }
    const M = te(), c = (e, a) => `${M}-${e.key}-${a}`, C = (e) => [_(e) && c(e, "hint"), O(e) && c(e, "notice")].filter(Boolean).join(" ") || void 0, N = v(() => D("enabled") ?? { key: "enabled", value_type: "bool" });
    function h(e) {
      return e.value_type === "bool" ? "bool" : e.value_type === "secret" ? "secret" : e.schema?.kind === "string_list" || e.value_type === "json" ? "list" : "text";
    }
    const s = J({}), d = J({}), y = P(!1), E = P(!1);
    function O(e) {
      const a = e.schema?.notice;
      return a?.when.includes(String(s[e.key] ?? "").trim().toLowerCase()) ? a.text : "";
    }
    function T(e) {
      return Array.isArray(e) ? e.map(String).filter(Boolean) : typeof e == "string" ? e.split(/[\s,]+/).map((a) => a.trim()).filter(Boolean) : [];
    }
    function U() {
      for (const e of w.value)
        switch (h(e)) {
          case "bool":
            s[e.key] = !!e.value;
            break;
          case "secret":
            s[e.key] = "";
            break;
          case "list":
            s[e.key] = T(e.value).join(" ");
            break;
          default:
            s[e.key] = String(e.value ?? "");
        }
    }
    ae(k, U, { immediate: !0 });
    function $(e) {
      switch (h(e)) {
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
    function Q(e) {
      switch (h(e)) {
        case "bool":
          return !!e.value;
        case "list": {
          const a = T(e.value);
          return e.value_type === "json" ? a : a.join(" ");
        }
        default:
          return String(e.value ?? "");
      }
    }
    function L(e) {
      const a = $(e);
      return a === void 0 ? !1 : h(e) === "secret" ? !0 : JSON.stringify(a) !== JSON.stringify(Q(e));
    }
    const S = v({
      get: () => !!s.enabled,
      set: (e) => {
        s.enabled = e;
      }
    }), R = { issuer: 0, client_id: 1, client_secret: 2, tenant: 3, allow_unverified_email: 4 }, W = v(() => w.value.filter((e) => e.key !== "enabled" && e.key !== "scopes").sort((e, a) => (R[e.key] ?? 9) - (R[a.key] ?? 9))), b = v(() => D("scopes"));
    function X() {
      const e = String(s.client_id ?? "").trim().length > 0, t = !!D("client_secret")?.has_value || String(s.client_secret ?? "").length > 0;
      return e && t;
    }
    const A = v(() => w.value.some(L));
    function H(e) {
      if (e && typeof e == "object" && typeof e.message == "string")
        return e.message;
    }
    function Y(e) {
      const a = e && typeof e == "object" ? e.response : void 0;
      return H(a?.data) || (e instanceof Error ? e.message : "") || "save failed";
    }
    async function Z() {
      if (!V.value || y.value) return;
      y.value = !0;
      const e = [...w.value].sort((t, p) => (t.key === "enabled" ? 1 : 0) - (p.key === "enabled" ? 1 : 0));
      let a = !1;
      for (const t of e)
        if (L(t)) {
          delete d[t.key];
          try {
            const { data: p } = await le.put("/api/v1/settings", { namespace: V.value, key: t.key, value: $(t) });
            p?.success ? (a = !0, h(t) === "secret" ? t.has_value = !0 : t.value = $(t)) : d[t.key] = H(p) || "save failed";
          } catch (p) {
            d[t.key] = Y(p);
          }
        }
      y.value = !1, a && (U(), E.value = !0, setTimeout(() => {
        E.value = !1;
      }, 2e3), q("config-changed", { namespace: V.value, enabled: !!s.enabled, configured: X() }));
    }
    return (e, a) => k.value ? (l(), i("div", ie, [
      n("div", re, [
        n("header", ce, [
          d.enabled ? (l(), i("span", de, [
            m(o(B), {
              icon: "tabler:alert-triangle",
              "aria-hidden": "true"
            }),
            g(" " + r(d.enabled), 1)
          ])) : E.value ? (l(), i("span", ue, [
            m(o(B), {
              icon: "tabler:check",
              "aria-hidden": "true"
            }),
            a[2] || (a[2] = g(" Saved", -1))
          ])) : u("", !0),
          n("button", {
            class: "ap-btn ap-btn-ghost",
            disabled: !A.value || y.value,
            onClick: U
          }, "Discard", 8, pe),
          n("button", {
            class: "ap-btn ap-btn-primary",
            disabled: !A.value || y.value,
            onClick: Z
          }, [
            m(o(B), {
              icon: y.value ? "tabler:loader-2" : "tabler:device-floppy",
              class: F(y.value && "spin"),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            g(" " + r(y.value ? "Saving…" : "Save"), 1)
          ], 8, ve)
        ]),
        n("div", ye, [
          n("section", be, [
            n("header", ke, [
              m(o(B), {
                icon: k.value.icon || "tabler:plug",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              g(" " + r(k.value.label), 1)
            ]),
            f.value.intro ? (l(), i("p", he, [
              g(r(f.value.intro) + " ", 1),
              f.value.docs_url ? (l(), i("a", {
                key: 0,
                href: f.value.docs_url,
                target: "_blank",
                rel: "noopener",
                class: "ap-link"
              }, [
                g(r(f.value.docs_label || "Docs") + " ", 1),
                m(o(B), {
                  icon: "tabler:external-link",
                  "aria-hidden": "true"
                })
              ], 8, _e)) : u("", !0)
            ])) : u("", !0),
            n("div", me, [
              n("div", ge, [
                n("span", {
                  id: c(N.value, "title"),
                  class: "ap-toggle-name"
                }, r(o(j)(N.value)), 9, fe),
                a[3] || (a[3] = n("span", { class: "ap-toggle-desc" }, "Turn on once the details below are set.", -1))
              ]),
              n("button", {
                type: "button",
                class: F(["ks-switch", { on: S.value }]),
                role: "switch",
                "aria-labelledby": c(N.value, "title"),
                "aria-checked": S.value,
                title: S.value ? "Enabled" : "Disabled",
                onClick: a[0] || (a[0] = (t) => S.value = !S.value)
              }, [...a[4] || (a[4] = [
                n("span", { class: "ks-switch-knob" }, null, -1)
              ])], 10, we)
            ]),
            (l(!0), i(x, null, se(W.value, (t) => (l(), i(x, {
              key: t.key
            }, [
              h(t) === "bool" ? (l(), i("div", Se, [
                n("div", Be, [
                  n("span", {
                    id: c(t, "title"),
                    class: "ap-toggle-name"
                  }, r(o(j)(t)), 9, Ce),
                  o(_)(t) ? (l(), i("span", {
                    key: 0,
                    id: c(t, "hint"),
                    class: "ap-toggle-desc"
                  }, r(o(_)(t)), 9, xe)) : u("", !0),
                  d[t.key] ? (l(), i("span", je, r(d[t.key]), 1)) : u("", !0)
                ]),
                n("button", {
                  type: "button",
                  class: F(["ks-switch", { on: !!s[t.key] }]),
                  role: "switch",
                  "aria-labelledby": c(t, "title"),
                  "aria-describedby": C(t),
                  "aria-checked": !!s[t.key],
                  title: s[t.key] ? "Enabled" : "Disabled",
                  onClick: (p) => s[t.key] = !s[t.key]
                }, [...a[5] || (a[5] = [
                  n("span", { class: "ks-switch-knob" }, null, -1)
                ])], 10, Ve)
              ])) : (l(), i(x, { key: 1 }, [
                n("label", {
                  for: c(t, "input"),
                  class: "ap-blabel"
                }, r(o(j)(t)), 9, De),
                h(t) === "secret" ? (l(), z(o(I), {
                  key: 0,
                  id: c(t, "input"),
                  "aria-describedby": C(t),
                  type: "password",
                  autocomplete: "off",
                  fluid: "",
                  invalid: !!d[t.key],
                  placeholder: t.has_value ? "•••••••• set — leave blank to keep" : "Not set",
                  "model-value": String(s[t.key] ?? ""),
                  "onUpdate:modelValue": (p) => s[t.key] = p
                }, null, 8, ["id", "aria-describedby", "invalid", "placeholder", "model-value", "onUpdate:modelValue"])) : (l(), z(o(I), {
                  key: 1,
                  id: c(t, "input"),
                  "aria-describedby": C(t),
                  fluid: "",
                  invalid: !!d[t.key],
                  type: t.key === "issuer" ? "url" : "text",
                  placeholder: t.key === "issuer" ? "https://issuer.example.com" : "",
                  "model-value": String(s[t.key] ?? ""),
                  "onUpdate:modelValue": (p) => s[t.key] = p
                }, null, 8, ["id", "aria-describedby", "invalid", "type", "placeholder", "model-value", "onUpdate:modelValue"])),
                o(_)(t) ? (l(), i("p", {
                  key: 2,
                  id: c(t, "hint"),
                  class: "ap-hint"
                }, r(o(_)(t)), 9, Ne)) : u("", !0),
                d[t.key] ? (l(), i("p", Ee, r(d[t.key]), 1)) : u("", !0)
              ], 64)),
              O(t) ? (l(), i("p", {
                key: 2,
                id: c(t, "notice"),
                class: "ap-note",
                role: "status"
              }, r(O(t)), 9, Oe)) : u("", !0)
            ], 64))), 128)),
            b.value ? (l(), i(x, { key: 1 }, [
              n("label", {
                for: c(b.value, "input"),
                class: "ap-blabel"
              }, r(o(j)(b.value)), 9, Ue),
              m(o(I), {
                id: c(b.value, "input"),
                "aria-describedby": C(b.value),
                fluid: "",
                invalid: !!d.scopes,
                placeholder: "space or comma separated (optional)",
                "model-value": String(s.scopes ?? ""),
                "onUpdate:modelValue": a[1] || (a[1] = (t) => s.scopes = t)
              }, null, 8, ["id", "aria-describedby", "invalid", "model-value"]),
              o(_)(b.value) ? (l(), i("p", {
                key: 0,
                id: c(b.value, "hint"),
                class: "ap-hint"
              }, r(o(_)(b.value)), 9, $e)) : u("", !0),
              d.scopes ? (l(), i("p", Fe, r(d.scopes), 1)) : u("", !0)
            ], 64)) : u("", !0)
          ])
        ])
      ])
    ])) : u("", !0);
  }
});
export {
  Je as default
};
//# sourceMappingURL=ProviderCard-DQkwz-Ds.js.map
