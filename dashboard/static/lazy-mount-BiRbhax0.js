import { defineComponent as V, ref as p, openBlock as a, createElementBlock as s, createElementVNode as o, createVNode as v, unref as l, createTextVNode as j, Fragment as x, createCommentVNode as w, renderList as I, normalizeClass as $, toDisplayString as C } from "vue";
import { Icon as f } from "@iconify/vue";
import { api as E } from "@wippy-fe/proxy";
import { u as R, a as S } from "./wc-runtime-C_4MpFvn.js";
const T = () => R(), W = { class: "kx" }, B = { class: "kx-hero" }, D = { class: "kx-hero-inner" }, F = { class: "kx-hero-mark" }, L = { class: "kx-body" }, H = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, K = {
  key: 1,
  class: "kx-err"
}, M = {
  key: 2,
  class: "kx-empty"
}, q = {
  key: 0,
  class: "kx-note"
}, G = { class: "kx-grid" }, J = ["aria-label", "onClick"], P = { class: "kx-card-icon" }, Q = { class: "kx-card-name" }, U = {
  key: 0,
  class: "kx-card-desc"
}, X = { class: "kx-card-go" }, Y = /* @__PURE__ */ V({
  __name: "dashboard",
  setup(Z) {
    const A = T(), d = p([]), u = p("loading"), h = p({}), g = p({}), y = p("loading");
    let i = 0;
    const z = /^[a-z][a-z0-9]*-[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
    function N(t) {
      if (!t?.id || !t.label || t.hidden || typeof t.path != "string") return !1;
      const e = t.path.split(/[?#]/, 1)[0];
      return !e.startsWith("/") || e.startsWith("//") || e === "/" || t.path.includes("\\") || t.path.includes("://") ? !1 : t.render === "component" ? typeof t.component_tag == "string" && t.component_tag.length <= 80 && z.test(t.component_tag) : (!t.render || t.render === "surface") && e === "/system" && (t.surface || t.route_name) === "system";
    }
    function _(t) {
      return !!t && typeof t == "object" && !Object.keys(t).length;
    }
    async function b(t) {
      y.value = "loading";
      try {
        const { data: e } = await E.get("/api/v1/dashboard/overview");
        if (t !== i) return;
        if (e?.success !== !0) throw new Error("Overview unavailable");
        const r = e.surfaces;
        if (!Array.isArray(r) && !(e.count === 0 && _(r)))
          throw new Error("Invalid overview response");
        const c = {};
        for (const n of Array.isArray(r) ? r : [])
          typeof n?.id == "string" && typeof n.description == "string" && n.description && (c[n.id] = n.description);
        h.value = c, y.value = "ready";
      } catch {
        if (t !== i) return;
        h.value = {}, y.value = "error";
      }
    }
    async function m() {
      const t = ++i;
      u.value = "loading";
      try {
        const { data: e } = await E.get("/api/v1/nav/list");
        if (t !== i) return;
        if (e?.success !== !0) throw new Error("Navigation unavailable");
        const r = e.items;
        if (!Array.isArray(r) && !(e.count === 0 && _(r)))
          throw new Error("Invalid navigation response");
        d.value = Array.isArray(r) ? r.filter(N) : [], g.value = Object.fromEntries(d.value.flatMap((c) => {
          const n = c.description;
          return typeof n == "string" && n ? [[c.id, n]] : [];
        })), u.value = "ready";
      } catch {
        t === i && (u.value = "error");
        return;
      }
      d.value.length && await b(t);
    }
    function k(t) {
      return h.value[t.id] || g.value[t.id] || "";
    }
    function O(t) {
      A("navigate", { path: t.path, route_name: t.route_name, component_tag: t.component_tag, id: t.id });
    }
    return S(m), (t, e) => (a(), s("div", W, [
      o("header", B, [
        o("div", D, [
          o("div", F, [
            v(l(f), {
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })
          ]),
          e[1] || (e[1] = o("div", { class: "kx-hero-text" }, [
            o("h1", { class: "kx-hero-title" }, "Welcome to KickSide")
          ], -1))
        ])
      ]),
      o("div", L, [
        u.value === "loading" ? (a(), s("div", H, [
          v(l(f), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          e[2] || (e[2] = j(" Loading… ", -1))
        ])) : u.value === "error" ? (a(), s("div", K, [
          e[3] || (e[3] = o("p", { role: "alert" }, "Could not load workspace navigation.", -1)),
          o("button", {
            type: "button",
            class: "kx-retry",
            onClick: m
          }, "Retry")
        ])) : d.value.length ? (a(), s(x, { key: 3 }, [
          y.value === "error" ? (a(), s("div", q, [
            e[5] || (e[5] = o("p", { role: "status" }, "Feature descriptions are unavailable.", -1)),
            o("button", {
              type: "button",
              class: "kx-retry",
              onClick: e[0] || (e[0] = (r) => b(l(i)))
            }, "Retry")
          ])) : w("", !0),
          o("div", G, [
            (a(!0), s(x, null, I(d.value, (r) => (a(), s("button", {
              key: r.id,
              class: $(["kx-card", { "kx-card-described": k(r) }]),
              type: "button",
              "aria-label": `Open ${r.label}`,
              onClick: (c) => O(r)
            }, [
              o("span", P, [
                v(l(f), {
                  icon: r.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              o("span", Q, C(r.label), 1),
              k(r) ? (a(), s("span", U, C(k(r)), 1)) : w("", !0),
              o("span", X, [
                v(l(f), {
                  icon: "tabler:arrow-right",
                  "aria-hidden": "true"
                })
              ])
            ], 10, J))), 128))
          ])
        ], 64)) : (a(), s("div", M, [
          v(l(f), {
            icon: "tabler:layout-dashboard",
            class: "kx-empty-ico",
            "aria-hidden": "true"
          }),
          e[4] || (e[4] = o("div", { class: "kx-empty-title" }, "No features available to this account", -1))
        ]))
      ])
    ]));
  }
}), nt = {
  rootComponent: Y
};
export {
  nt as mountConfig
};
//# sourceMappingURL=lazy-mount-BiRbhax0.js.map
