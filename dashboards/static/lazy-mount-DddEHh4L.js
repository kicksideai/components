import { defineComponent as Ie, ref as u, computed as w, watch as I, onMounted as ke, onUnmounted as Z, nextTick as ye, openBlock as o, createElementBlock as l, Fragment as H, createElementVNode as d, createVNode as F, unref as O, toDisplayString as $, normalizeClass as _e, createCommentVNode as y, withKeys as He, withModifiers as Oe, createTextVNode as xe } from "vue";
import { Icon as U } from "@iconify/vue";
import { loadByTagName as Ce, on as Ae, api as we } from "@wippy-fe/proxy";
import { u as ze, a as Be, b as Ve } from "./wc-runtime-BU752mQI.js";
const Fe = () => ze(), Ue = "dashboard-page-view", qe = "dash-refresh-request", Te = "kickside.dashboards.pages:", Q = (c, n = "") => `/api/v1/kickside-dashboards/pages/${encodeURIComponent(c)}${n}`, Ge = 2e3, Ke = "kickside-dashboard-page", We = "kickside.dashboards:nav_provider";
function je(c, n, b) {
  if (c) return c;
  const v = (n || "").replace(/\/+$/, ""), a = (b || "").replace(/^\/+/, "");
  return a ? `${v}/${a}` : n || "";
}
function Ye(c, n, b) {
  const v = (n || b || "").split(/[?#]/, 1)[0].replace(/\/+$/, "");
  let a = null, g = -1;
  for (const r of Array.isArray(c) ? c : []) {
    if (r?.render !== "component" || r.provider !== We || r.component_tag !== Ke || r.hidden === !0 || typeof r.path != "string" || !r.path.startsWith("/") || typeof r.id != "string" || !/^kickside\.dashboards\.pages:[a-z][a-z0-9_]*$/.test(r.id)) continue;
    const h = r.path.replace(/\/+$/, "");
    h.length <= g || v !== h && !v.startsWith(`${h}/`) || (a = { id: r.id, subPath: v.slice(h.length) }, g = h.length);
  }
  return a;
}
function Je(c, n) {
  let b = 0, v = null;
  return {
    async load(a, g) {
      const r = ++b;
      n(v, !0);
      try {
        const h = await c();
        r === b && (v = Ye(h, a, g), n(v, !1));
      } catch {
        r === b && (v = null, n(null, !1));
      }
    },
    dispose() {
      b++;
    }
  };
}
const Ze = '.board{font-family:var(--kx-font-body, "Inter", system-ui, sans-serif)}.board .frame.frame__card{box-shadow:none;border-radius:14px}.board .frame__card .frame__meta{font-size:12px;color:var(--p-text-muted-color)}.board .frame__card ::part(title){letter-spacing:-.01em}', q = "kickside-share";
function Qe(c, n) {
  return {
    resource_id: c,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(c)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(c)}`,
    title: n.trim() || "Dashboard"
  };
}
async function Xe(c, n, b, v) {
  if (c.innerHTML = "", !customElements.get(q))
    try {
      await Ce(q, { timeoutMs: 8e3 });
    } catch {
    }
  if (!customElements.get(q)) return null;
  const a = document.createElement(q);
  a.setAttribute("config", JSON.stringify(Qe(n, b))), a.style.display = "block";
  let g = null, r = !1, h = !1;
  const D = () => {
    h || (h = !0, g?.disconnect(), v());
  }, T = () => {
    !!a.shadowRoot?.querySelector('[role="dialog"]') ? r = !0 : r && D();
  };
  return a.addEventListener("close", D), c.appendChild(a), queueMicrotask(() => {
    a.shadowRoot && (g = new MutationObserver(T), g.observe(a.shadowRoot, { childList: !0, subtree: !0 }), T());
  }), a;
}
const et = { class: "dashboard-surface" }, tt = {
  key: 0,
  role: "status"
}, at = { class: "kx-head" }, st = { class: "kx-head-icon" }, nt = { class: "kx-head-text" }, ot = { class: "kx-title" }, lt = ["aria-expanded"], it = {
  key: 0,
  class: "kx-status-dot"
}, ut = ["title"], rt = {
  class: "kx-sr-only",
  role: "status"
}, ct = { class: "kx-head-actions" }, dt = ["disabled"], vt = ["disabled"], ft = {
  key: 2,
  class: "deleting",
  role: "status"
}, ht = ["disabled"], bt = ["onKeydown"], pt = {
  id: "confirm-title",
  class: "confirm-title"
}, gt = { id: "confirm-text" }, mt = { class: "confirm-actions" }, kt = ["disabled"], yt = ["disabled"], _t = {
  key: 1,
  class: "notice",
  role: "alert"
}, xt = ["page-id", "sub-path", "host-css"], wt = {
  key: 2,
  role: "alert"
}, Tt = {
  key: 3,
  title: "Loading dashboard"
}, Ct = {
  key: 4,
  role: "status"
}, St = 2, $t = /* @__PURE__ */ Ie({
  __name: "dashboard-page",
  setup(c) {
    const n = Fe(), b = Be(), v = u(null), a = w(() => v.value?.id ?? null), g = u(!0), r = u(!1), h = u(!1), D = u(null), T = u(null), _ = w(() => a.value?.startsWith(Te) ? a.value.slice(Te.length) : null), X = Je(async () => {
      const { data: e } = await we.get("/api/v1/nav/list");
      if (!e.success) throw new Error("Navigation unavailable");
      return e.items;
    }, (e, t) => {
      v.value = e, g.value = t;
    }), A = () => X.load(je(n.value.path, n.value.basePath, n.value.route), n.value.basePath || "");
    function Se(e) {
      const t = e.detail;
      t && t.pageId === _.value && (T.value = t);
    }
    I(a, () => {
      T.value = null, S.value = null, G.value = "";
    });
    const S = u(null), G = u(""), ee = (e) => `${e} ${e === 1 ? "tile" : "tiles"} could not be refreshed`;
    function $e(e) {
      const t = e.detail;
      if (!t || typeof t != "object") return;
      const s = new Date(String(t.updated_at));
      if (Number.isNaN(s.getTime())) return;
      const f = Number(t.failed);
      K.value = Date.now(), S.value = { at: s, live: t.live === !0, failed: Number.isFinite(f) && f > 0 ? Math.floor(f) : 0 };
    }
    const te = w(() => S.value?.failed ?? 0), ae = w(() => S.value?.live ?? !1), K = u(Date.now());
    function Pe(e) {
      const t = Math.floor(Math.max(0, e) / 6e4);
      return t < 1 ? "just now" : t < 60 ? `${t} min ago` : `${Math.floor(t / 60)} h ago`;
    }
    const se = w(() => {
      const e = S.value;
      return e ? `${e.live ? "Live · updated" : "Updated"} ${Pe(K.value - e.at.getTime())}${e.failed > 0 ? ` · ${ee(e.failed)}` : ""}` : "";
    }), De = w(() => S.value?.at.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23", timeZoneName: "shortOffset" }) ?? "");
    let E;
    function ne() {
      K.value = Date.now();
    }
    function oe() {
      E === void 0 && document.visibilityState !== "hidden" && (E = setInterval(ne, 15e3));
    }
    function le() {
      E !== void 0 && (clearInterval(E), E = void 0);
    }
    function ie() {
      document.visibilityState === "hidden" ? le() : (ne(), oe());
    }
    ke(() => {
      oe(), document.addEventListener("visibilitychange", ie);
    }), Z(() => {
      le(), document.removeEventListener("visibilitychange", ie);
    }), I([ae, te, () => S.value !== null], ([e, t, s]) => {
      G.value = s ? `${e ? "Live" : "Not live"}${t > 0 ? `. ${ee(t)}` : ""}` : "";
    });
    const ue = w(() => T.value?.title || "Dashboard"), z = w(() => T.value?.subtitle || ""), Ee = w(() => T.value?.state === "ready"), W = u(null), re = u(!1), C = u(!1);
    let B = null;
    function ce() {
      const e = W.value;
      e && !C.value && (re.value = e.scrollHeight > e.clientHeight + 1);
    }
    I([W, z], async ([e]) => {
      C.value = !1, B?.disconnect(), await ye(), ce(), e && typeof ResizeObserver < "u" && (B = new ResizeObserver(ce), B.observe(e));
    }), Z(() => B?.disconnect());
    function Me() {
      D.value?.dispatchEvent(new Event(qe));
    }
    const i = u(null), m = u(null), k = u(""), M = u(!1), x = u(!1), j = u(!1), p = u(null), de = u(null);
    let Y = 0, P = 0, R;
    async function J(e, t) {
      try {
        const s = await we[e](t);
        return { status: s.status ?? 200, data: s.data };
      } catch (s) {
        const f = s?.response;
        return { status: f?.status ?? 0, data: f?.data };
      }
    }
    let V = 0;
    function L() {
      R !== void 0 && (clearInterval(R), R = void 0);
    }
    function ve() {
      L(), i.value = null, m.value = null, j.value = !0, A();
    }
    function fe() {
      if (!(!!i.value?.deleting && !i.value.delete_failed)) {
        L();
        return;
      }
      R === void 0 && (R = setInterval(N, Ge));
    }
    async function N() {
      const e = _.value, t = ++Y;
      if (!e) {
        i.value = null, L();
        return;
      }
      const s = await J("get", Q(e, "/actions"));
      if (t === Y) {
        if (s.status === 200 && s.data?.success)
          V = 0, i.value = s.data;
        else {
          const f = !!i.value?.deleting;
          if (s.status === 404 && f) {
            if (V += 1, V >= St) {
              ve();
              return;
            }
          } else (s.status === 404 || !f) && (i.value = null);
        }
        fe();
      }
    }
    I(_, () => {
      L(), P++, x.value = !1, p.value && (p.value.innerHTML = ""), V = 0, i.value = null, m.value = null, k.value = "", j.value = !1, N();
    }, { immediate: !0 });
    async function he(e) {
      k.value = "", m.value = e, await ye(), de.value?.focus();
    }
    function be() {
      m.value = null;
    }
    async function pe() {
      const e = _.value;
      if (!e || x.value || !p.value) return;
      const t = ++P;
      m.value = null, k.value = "", x.value = !0;
      const s = await J("post", Q(e, "/share"));
      if (!(t !== P || e !== _.value)) {
        if (s.status === 200 && s.data?.success && s.data.component_id && p.value) {
          let f = null;
          try {
            f = await Xe(p.value, s.data.component_id, ue.value, () => {
              t === P && Re();
            });
          } catch {
            f = null;
          }
          if (t !== P || e !== _.value) {
            f?.remove(), p.value && (p.value.innerHTML = "");
            return;
          }
          f || (x.value = !1, k.value = "The Share dialog could not load. Try again.");
          return;
        }
        x.value = !1, s.status === 404 ? (k.value = "This dashboard is no longer available to you.", N()) : k.value = "Sharing could not start. Try again.";
      }
    }
    function Re() {
      x.value = !1, p.value && (p.value.innerHTML = ""), N();
    }
    function Le() {
      i.value?.claim ? he("claim") : pe();
    }
    async function ge() {
      const e = _.value;
      if (!e || M.value) return;
      M.value = !0, k.value = "";
      const t = await J("delete", Q(e));
      M.value = !1, t.status === 202 || t.status === 200 ? (m.value = null, i.value && (i.value = { ...i.value, deleting: !0, delete_failed: !1 }), fe()) : t.status === 404 ? ve() : t.status === 403 ? (m.value = null, k.value = "You may not delete this dashboard.", N()) : k.value = "The dashboard could not be deleted. Try again.";
    }
    function Ne(e) {
      const t = e.currentTarget.getAttribute("sub-path") ?? "";
      b("navigate", t.replace(/^\/+/, ""));
    }
    let me;
    return ke(() => {
      me = Ae("nav.changed", A), Ce(Ue).then(() => {
        r.value = !0;
      }, () => {
        h.value = !0;
      });
    }), Ve(A), I(() => [n.value.path, n.value.basePath, n.value.route], A), Z(() => {
      me?.(), X.dispose(), L(), Y++, P++, x.value = !1, p.value && (p.value.innerHTML = "");
    }), (e, t) => (o(), l("div", et, [
      j.value ? (o(), l("p", tt, "This dashboard was deleted.")) : a.value && _.value && r.value ? (o(), l(H, { key: 1 }, [
        d("header", at, [
          d("div", st, [
            F(O(U), {
              icon: "tabler:layout-dashboard",
              "aria-hidden": "true"
            })
          ]),
          d("div", nt, [
            d("h1", ot, $(ue.value), 1),
            z.value ? (o(), l("p", {
              key: 0,
              ref_key: "subtitleEl",
              ref: W,
              class: _e(["kx-head-sub", { collapsed: !C.value }])
            }, $(z.value), 3)) : y("", !0),
            z.value && (re.value || C.value) ? (o(), l("button", {
              key: 1,
              type: "button",
              class: "kx-sub-more kx-focus-halo",
              "aria-expanded": C.value,
              onClick: t[0] || (t[0] = (s) => C.value = !C.value)
            }, $(C.value ? "Less" : "More"), 9, lt)) : y("", !0),
            d("p", {
              class: _e(["kx-head-status", { warn: te.value > 0 }]),
              "aria-hidden": "true"
            }, [
              se.value ? (o(), l(H, { key: 0 }, [
                ae.value ? (o(), l("span", it)) : y("", !0),
                d("span", { title: De.value }, $(se.value), 9, ut)
              ], 64)) : y("", !0)
            ], 2),
            d("span", rt, $(G.value), 1)
          ]),
          d("div", ct, [
            d("button", {
              type: "button",
              class: "kx-btn kx-btn-ghost kx-focus-halo",
              "aria-label": "Refresh",
              title: "Refresh",
              disabled: !Ee.value,
              onClick: Me
            }, [
              F(O(U), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              t[2] || (t[2] = d("span", { class: "kx-btn-label" }, "Refresh", -1))
            ], 8, dt),
            i.value?.can_share && !i.value.deleting ? (o(), l("button", {
              key: 0,
              type: "button",
              class: "kx-btn kx-btn-ghost kx-focus-halo",
              "data-action": "share",
              "aria-label": "Share",
              title: "Share",
              disabled: x.value,
              onClick: Le
            }, [
              F(O(U), {
                icon: "tabler:share-3",
                "aria-hidden": "true"
              }),
              t[3] || (t[3] = d("span", { class: "kx-btn-label" }, "Share", -1))
            ], 8, vt)) : y("", !0),
            i.value?.can_delete && !i.value.deleting ? (o(), l("button", {
              key: 1,
              type: "button",
              class: "kx-btn kx-btn-ghost kx-btn-icon kx-focus-halo",
              "data-action": "delete",
              "aria-label": "Delete dashboard",
              title: "Delete dashboard",
              onClick: t[1] || (t[1] = (s) => he("delete"))
            }, [
              F(O(U), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              })
            ])) : y("", !0),
            i.value?.deleting && !i.value.delete_failed ? (o(), l("span", ft, "Deleting…")) : y("", !0),
            i.value?.deleting && i.value.delete_failed ? (o(), l(H, { key: 3 }, [
              t[4] || (t[4] = d("span", {
                class: "deleting",
                role: "status"
              }, "Deletion failed.", -1)),
              i.value.can_delete ? (o(), l("button", {
                key: 0,
                type: "button",
                class: "kx-btn kx-btn-ghost kx-focus-halo",
                "data-action": "retry",
                disabled: M.value,
                onClick: ge
              }, "Retry deletion", 8, ht)) : y("", !0)
            ], 64)) : y("", !0)
          ])
        ]),
        m.value ? (o(), l("section", {
          key: 0,
          class: "confirm",
          role: "alertdialog",
          "aria-labelledby": "confirm-title",
          "aria-describedby": "confirm-text",
          onKeydown: He(Oe(be, ["stop"]), ["esc"])
        }, [
          d("h2", pt, $(m.value === "delete" ? "Delete this dashboard?" : "Take this dashboard and share it?"), 1),
          d("p", gt, [
            m.value === "delete" ? (o(), l(H, { key: 0 }, [
              xe("The dashboard is removed for you and for everyone it is shared with. You cannot undo this.")
            ], 64)) : (o(), l(H, { key: 1 }, [
              xe("This dashboard was made before sharing existed. If you continue, you become its owner. From then on only the people you share it with can open it.")
            ], 64))
          ]),
          d("div", mt, [
            d("button", {
              ref_key: "cancelButton",
              ref: de,
              type: "button",
              class: "kx-btn kx-btn-ghost kx-focus-halo",
              "data-action": "cancel",
              onClick: be
            }, "Cancel", 512),
            m.value === "delete" ? (o(), l("button", {
              key: 0,
              type: "button",
              class: "kx-btn kx-btn-danger kx-focus-halo",
              "data-action": "confirm-delete",
              disabled: M.value,
              onClick: ge
            }, "Delete dashboard", 8, kt)) : (o(), l("button", {
              key: 1,
              type: "button",
              class: "kx-btn kx-btn-primary kx-focus-halo",
              "data-action": "confirm-claim",
              disabled: x.value,
              onClick: pe
            }, "Continue to Share", 8, yt))
          ])
        ], 40, bt)) : y("", !0),
        k.value ? (o(), l("p", _t, $(k.value), 1)) : y("", !0),
        d("div", {
          ref_key: "shareHost",
          ref: p,
          class: "share-host"
        }, null, 512),
        (o(), l("dashboard-page-view", {
          ref_key: "view",
          ref: D,
          key: a.value,
          "page-id": _.value,
          "sub-path": v.value?.subPath,
          "host-css": O(Ze),
          "host-header": "",
          onPageState: Se,
          onDashboardStatus: $e,
          onInspectExit: Ne
        }, null, 40, xt))
      ], 64)) : a.value && h.value ? (o(), l("p", wt, "The dashboard could not be loaded.")) : a.value || g.value ? (o(), l("wippy-loading", Tt)) : (o(), l("p", Ct, "Page not found or not available."))
    ]));
  }
}), Rt = { rootComponent: $t };
export {
  Rt as mountConfig
};
