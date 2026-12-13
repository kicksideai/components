import { defineComponent as N, ref as y, openBlock as n, createElementBlock as a, createElementVNode as o, createVNode as u, unref as i, createTextVNode as O, Fragment as b, createCommentVNode as m, renderList as V, normalizeClass as I, toDisplayString as x } from "vue";
import { Icon as p } from "@iconify/vue";
import { api as w } from "@wippy-fe/proxy";
import { u as $, a as j } from "./wc-runtime-C_4MpFvn.js";
const R = () => $(), S = { class: "kx" }, W = { class: "kx-hero" }, B = { class: "kx-hero-inner" }, D = { class: "kx-hero-mark" }, F = { class: "kx-body" }, L = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, T = {
  key: 1,
  class: "kx-err"
}, H = {
  key: 2,
  class: "kx-empty"
}, K = {
  key: 0,
  class: "kx-note"
}, q = { class: "kx-grid" }, G = ["aria-label", "onClick"], J = { class: "kx-card-icon" }, M = { class: "kx-card-name" }, P = {
  key: 0,
  class: "kx-card-desc"
}, Q = { class: "kx-card-go" }, U = /* @__PURE__ */ N({
  __name: "dashboard",
  setup(X) {
    const C = R(), v = y([]), c = y("loading"), l = y({}), f = y("loading");
    let s = 0;
    const A = /^[a-z][a-z0-9]*-[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
    function E(e) {
      if (!e?.id || !e.label || e.hidden || typeof e.path != "string") return !1;
      const t = e.path.split(/[?#]/, 1)[0];
      return !t.startsWith("/") || t.startsWith("//") || t === "/" || e.path.includes("\\") || e.path.includes("://") ? !1 : e.render === "component" ? typeof e.component_tag == "string" && e.component_tag.length <= 80 && A.test(e.component_tag) : (!e.render || e.render === "surface") && t === "/system" && (e.surface || e.route_name) === "system";
    }
    function k(e) {
      return !!e && typeof e == "object" && !Object.keys(e).length;
    }
    async function _(e) {
      f.value = "loading";
      try {
        const { data: t } = await w.get("/api/v1/dashboard/overview");
        if (e !== s) return;
        if (t?.success !== !0) throw new Error("Overview unavailable");
        const r = t.surfaces;
        if (!Array.isArray(r) && !(t.count === 0 && k(r)))
          throw new Error("Invalid overview response");
        const h = {};
        for (const d of Array.isArray(r) ? r : [])
          typeof d?.id == "string" && typeof d.description == "string" && d.description && (h[d.id] = d.description);
        l.value = h, f.value = "ready";
      } catch {
        if (e !== s) return;
        l.value = {}, f.value = "error";
      }
    }
    async function g() {
      const e = ++s;
      c.value = "loading";
      try {
        const { data: t } = await w.get("/api/v1/nav/list");
        if (e !== s) return;
        if (t?.success !== !0) throw new Error("Navigation unavailable");
        const r = t.items;
        if (!Array.isArray(r) && !(t.count === 0 && k(r)))
          throw new Error("Invalid navigation response");
        v.value = Array.isArray(r) ? r.filter(E) : [], c.value = "ready";
      } catch {
        e === s && (c.value = "error");
        return;
      }
      v.value.length && await _(e);
    }
    function z(e) {
      C("navigate", { path: e.path, route_name: e.route_name, component_tag: e.component_tag, id: e.id });
    }
    return j(g), (e, t) => (n(), a("div", S, [
      o("header", W, [
        o("div", B, [
          o("div", D, [
            u(i(p), {
              icon: "tabler:sparkles",
              "aria-hidden": "true"
            })
          ]),
          t[1] || (t[1] = o("div", { class: "kx-hero-text" }, [
            o("h1", { class: "kx-hero-title" }, "Welcome to KickSide")
          ], -1))
        ])
      ]),
      o("div", F, [
        c.value === "loading" ? (n(), a("div", L, [
          u(i(p), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          t[2] || (t[2] = O(" Loading… ", -1))
        ])) : c.value === "error" ? (n(), a("div", T, [
          t[3] || (t[3] = o("p", { role: "alert" }, "Could not load workspace navigation.", -1)),
          o("button", {
            type: "button",
            class: "kx-retry",
            onClick: g
          }, "Retry")
        ])) : v.value.length ? (n(), a(b, { key: 3 }, [
          f.value === "error" ? (n(), a("div", K, [
            t[5] || (t[5] = o("p", { role: "status" }, "Feature descriptions are unavailable.", -1)),
            o("button", {
              type: "button",
              class: "kx-retry",
              onClick: t[0] || (t[0] = (r) => _(i(s)))
            }, "Retry")
          ])) : m("", !0),
          o("div", q, [
            (n(!0), a(b, null, V(v.value, (r) => (n(), a("button", {
              key: r.id,
              class: I(["kx-card", { "kx-card-described": l.value[r.id] }]),
              type: "button",
              "aria-label": `Open ${r.label}`,
              onClick: (h) => z(r)
            }, [
              o("span", J, [
                u(i(p), {
                  icon: r.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              o("span", M, x(r.label), 1),
              l.value[r.id] ? (n(), a("span", P, x(l.value[r.id]), 1)) : m("", !0),
              o("span", Q, [
                u(i(p), {
                  icon: "tabler:arrow-right",
                  "aria-hidden": "true"
                })
              ])
            ], 10, G))), 128))
          ])
        ], 64)) : (n(), a("div", H, [
          u(i(p), {
            icon: "tabler:layout-dashboard",
            class: "kx-empty-ico",
            "aria-hidden": "true"
          }),
          t[4] || (t[4] = o("div", { class: "kx-empty-title" }, "No features available to this account", -1))
        ]))
      ])
    ]));
  }
}), re = {
  rootComponent: U
};
export {
  re as mountConfig
};
//# sourceMappingURL=lazy-mount-DWNN8O5i.js.map
