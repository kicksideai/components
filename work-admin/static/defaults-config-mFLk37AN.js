import { u, P as k } from "./wc-runtime-DvT3xAp0.js";
import { defineComponent as m, ref as n, openBlock as o, createElementBlock as s, createElementVNode as l, unref as t, createBlock as f, createCommentVNode as g, createTextVNode as y, createVNode as v } from "vue";
import { host as w } from "@wippy-fe/proxy";
import c from "primevue/button";
import { e as _ } from "./mount-BIPmh404.js";
import { u as b } from "./systemTabs-DnwCaUPH.js";
const V = {
  class: "work-stack work-pane",
  "aria-label": "Work application defaults"
}, h = { class: "work-row" }, x = ["config"], B = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, C = {
  key: 2,
  class: "kx-err",
  role: "alert"
}, N = /* @__PURE__ */ m({
  __name: "WorkDefaults",
  setup(W) {
    const r = n(!1), i = n(!0), d = b("work"), p = JSON.stringify({ namespace: "kickside.work", title: "Work application defaults", icon: "tabler:settings", help: "Defaults apply to boards without a policy override. Use board settings for items, workflows, access and plugins." });
    async function a() {
      i.value = !0, r.value = await _("kickside-settings-provider"), i.value = !1;
    }
    return u(a), (T, e) => (o(), s("section", V, [
      l("div", h, [
        e[1] || (e[1] = l("p", { class: "work-muted work-small work-spacer" }, "Manage individual boards in Work Admin.", -1)),
        t(d) ? (o(), f(t(c), {
          key: 0,
          label: "Board settings",
          severity: "secondary",
          outlined: "",
          onClick: e[0] || (e[0] = (P) => t(w).navigate("/system/work"))
        })) : g("", !0)
      ]),
      r.value ? (o(), s("kickside-settings-provider", {
        key: 0,
        config: t(p)
      }, null, 8, x)) : i.value ? (o(), s("p", B, "Loading application settings…")) : (o(), s("p", C, [
        e[2] || (e[2] = y("Application settings are unavailable.", -1)),
        v(t(c), {
          label: "Retry",
          severity: "secondary",
          outlined: "",
          onClick: a
        })
      ]))
    ]));
  }
}), J = { rootComponent: N, plugins: [k] };
export {
  J as config
};
