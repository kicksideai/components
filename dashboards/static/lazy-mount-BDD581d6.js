import { defineComponent as Me, ref as u, computed as y, watch as M, onMounted as me, onUnmounted as J, nextTick as ke, openBlock as n, createElementBlock as o, Fragment as L, createElementVNode as d, createVNode as V, unref as H, toDisplayString as S, normalizeClass as ye, createCommentVNode as m, withKeys as Le, withModifiers as He, createTextVNode as _e } from "vue";
import { Icon as F } from "@iconify/vue";
import { loadByTagName as Te, on as Oe, api as xe } from "@wippy-fe/proxy";
import { u as Ae, a as ze, b as Be } from "./wc-runtime-BU752mQI.js";
const Ve = () => Ae(), Fe = "dashboard-page-view", Ue = "dash-refresh-request", we = "kickside.dashboards.pages:", Z = (c, s = "") => `/api/v1/kickside-dashboards/pages/${encodeURIComponent(c)}${s}`, qe = 2e3, Ge = "kickside-dashboard-page", Ke = "kickside.dashboards:nav_provider";
function We(c, s, f) {
  if (c) return c;
  const v = (s || "").replace(/\/+$/, ""), a = (f || "").replace(/^\/+/, "");
  return a ? `${v}/${a}` : s || "";
}
function je(c, s, f) {
  const v = (s || f || "").split(/[?#]/, 1)[0].replace(/\/+$/, "");
  let a = null, b = -1;
  for (const r of Array.isArray(c) ? c : []) {
    if (r?.render !== "component" || r.provider !== Ke || r.component_tag !== Ge || r.hidden === !0 || typeof r.path != "string" || !r.path.startsWith("/") || typeof r.id != "string" || !/^kickside\.dashboards\.pages:[a-z][a-z0-9_]*$/.test(r.id)) continue;
    const h = r.path.replace(/\/+$/, "");
    h.length <= b || v !== h && !v.startsWith(`${h}/`) || (a = { id: r.id, subPath: v.slice(h.length) }, b = h.length);
  }
  return a;
}
function Ye(c, s) {
  let f = 0, v = null;
  return {
    async load(a, b) {
      const r = ++f;
      s(v, !0);
      try {
        const h = await c();
        r === f && (v = je(h, a, b), s(v, !1));
      } catch {
        r === f && (v = null, s(null, !1));
      }
    },
    dispose() {
      f++;
    }
  };
}
const Je = '.board{font-family:var(--kx-font-body, "Inter", system-ui, sans-serif)}.board .frame.frame__card{box-shadow:none;border-radius:14px}.board .frame__card .frame__meta{font-size:12px;color:var(--p-text-muted-color)}.board .frame__card ::part(title){letter-spacing:-.01em}', U = "kickside-share";
function Ze(c, s) {
  return {
    resource_id: c,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(c)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(c)}`,
    title: s.trim() || "Dashboard"
  };
}
async function Qe(c, s, f, v) {
  if (c.innerHTML = "", !customElements.get(U))
    try {
      await Te(U, { timeoutMs: 8e3 });
    } catch {
    }
  if (!customElements.get(U)) return null;
  const a = document.createElement(U);
  a.setAttribute("config", JSON.stringify(Ze(s, f))), a.style.display = "block";
  let b = null, r = !1, h = !1;
  const P = () => {
    h || (h = !0, b?.disconnect(), v());
  }, _ = () => {
    !!a.shadowRoot?.querySelector('[role="dialog"]') ? r = !0 : r && P();
  };
  return a.addEventListener("close", P), c.appendChild(a), queueMicrotask(() => {
    a.shadowRoot && (b = new MutationObserver(_), b.observe(a.shadowRoot, { childList: !0, subtree: !0 }), _());
  }), a;
}
const Xe = { class: "dashboard-surface" }, et = {
  key: 0,
  role: "status"
}, tt = { class: "kx-head" }, at = { class: "kx-head-icon" }, st = { class: "kx-head-text" }, nt = { class: "kx-title" }, ot = ["aria-expanded"], lt = {
  key: 0,
  class: "kx-status-dot"
}, it = ["title"], ut = {
  class: "kx-sr-only",
  role: "status"
}, rt = { class: "kx-head-actions" }, ct = ["disabled"], dt = ["disabled"], vt = {
  key: 2,
  class: "deleting",
  role: "status"
}, ht = ["disabled"], ft = ["onKeydown"], bt = {
  id: "confirm-title",
  class: "confirm-title"
}, pt = { id: "confirm-text" }, gt = { class: "confirm-actions" }, mt = ["disabled"], kt = ["disabled"], yt = {
  key: 1,
  class: "notice",
  role: "alert"
}, _t = ["page-id", "sub-path", "host-css"], xt = {
  key: 2,
  role: "alert"
}, wt = {
  key: 3,
  title: "Loading dashboard"
}, Tt = {
  key: 4,
  role: "status"
}, Ct = 2, St = /* @__PURE__ */ Me({
  __name: "dashboard-page",
  setup(c) {
    const s = Ve(), f = ze(), v = u(null), a = y(() => v.value?.id ?? null), b = u(!0), r = u(!1), h = u(!1), P = u(null), _ = u(null), x = y(() => a.value?.startsWith(we) ? a.value.slice(we.length) : null), Q = Ye(async () => {
      const { data: t } = await xe.get("/api/v1/nav/list");
      if (!t.success) throw new Error("Navigation unavailable");
      return t.items;
    }, (t, e) => {
      v.value = t, b.value = e;
    }), O = () => Q.load(We(s.value.path, s.value.basePath, s.value.route), s.value.basePath || "");
    function Ce(t) {
      const e = t.detail;
      e && e.pageId === x.value && (_.value = e);
    }
    M(a, () => {
      _.value = null, T.value = null, q.value = "";
    });
    const T = u(null), q = u(""), X = (t) => `${t} ${t === 1 ? "tile" : "tiles"} could not be refreshed`;
    function Se(t) {
      const e = t.detail;
      if (!e || typeof e != "object") return;
      const i = new Date(String(e.updated_at));
      if (Number.isNaN(i.getTime())) return;
      const k = Number(e.failed);
      G.value = Date.now(), T.value = { at: i, live: e.live === !0, failed: Number.isFinite(k) && k > 0 ? Math.floor(k) : 0 };
    }
    const ee = y(() => T.value?.failed ?? 0), te = y(() => T.value?.live ?? !1), G = u(Date.now());
    function $e(t) {
      const e = Math.floor(Math.max(0, t) / 6e4);
      return e < 1 ? "just now" : e < 60 ? `${e} min ago` : `${Math.floor(e / 60)} h ago`;
    }
    const ae = y(() => {
      const t = T.value;
      return t ? `${t.live ? "Live · updated" : "Updated"} ${$e(G.value - t.at.getTime())}${t.failed > 0 ? ` · ${X(t.failed)}` : ""}` : "";
    }), Pe = y(() => T.value?.at.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23", timeZoneName: "shortOffset" }) ?? "");
    let D;
    function se() {
      G.value = Date.now();
    }
    function ne() {
      D === void 0 && document.visibilityState !== "hidden" && (D = setInterval(se, 15e3));
    }
    function oe() {
      D !== void 0 && (clearInterval(D), D = void 0);
    }
    function le() {
      document.visibilityState === "hidden" ? oe() : (se(), ne());
    }
    me(() => {
      ne(), document.addEventListener("visibilitychange", le);
    }), J(() => {
      oe(), document.removeEventListener("visibilitychange", le);
    }), M([te, ee, () => T.value !== null], ([t, e, i]) => {
      q.value = i ? `${t ? "Live" : "Not live"}${e > 0 ? `. ${X(e)}` : ""}` : "";
    });
    const ie = y(() => _.value?.title || "Dashboard"), A = y(() => _.value?.subtitle || ""), De = y(() => _.value?.state === "ready"), K = u(null), ue = u(!1), w = u(!1);
    let z = null;
    function re() {
      const t = K.value;
      t && !w.value && (ue.value = t.scrollHeight > t.clientHeight + 1);
    }
    M([K, A], async ([t]) => {
      w.value = !1, z?.disconnect(), await ke(), re(), t && typeof ResizeObserver < "u" && (z = new ResizeObserver(re), z.observe(t));
    }), J(() => z?.disconnect());
    function Ee() {
      P.value?.dispatchEvent(new Event(Ue));
    }
    const l = u(null), p = u(null), g = u(""), E = u(!1), C = u(!1), W = u(!1), $ = u(null), ce = u(null);
    let j = 0, R;
    async function Y(t, e) {
      try {
        const i = await xe[t](e);
        return { status: i.status ?? 200, data: i.data };
      } catch (i) {
        const k = i?.response;
        return { status: k?.status ?? 0, data: k?.data };
      }
    }
    let B = 0;
    function N() {
      R !== void 0 && (clearInterval(R), R = void 0);
    }
    function de() {
      N(), l.value = null, p.value = null, W.value = !0, O();
    }
    function ve() {
      if (!(!!l.value?.deleting && !l.value.delete_failed)) {
        N();
        return;
      }
      R === void 0 && (R = setInterval(I, qe));
    }
    async function I() {
      const t = x.value, e = ++j;
      if (!t) {
        l.value = null, N();
        return;
      }
      const i = await Y("get", Z(t, "/actions"));
      if (e === j) {
        if (i.status === 200 && i.data?.success)
          B = 0, l.value = i.data;
        else {
          const k = !!l.value?.deleting;
          if (i.status === 404 && k) {
            if (B += 1, B >= Ct) {
              de();
              return;
            }
          } else (i.status === 404 || !k) && (l.value = null);
        }
        ve();
      }
    }
    M(x, () => {
      N(), B = 0, l.value = null, p.value = null, g.value = "", W.value = !1, I();
    }, { immediate: !0 });
    async function he(t) {
      g.value = "", p.value = t, await ke(), ce.value?.focus();
    }
    function fe() {
      p.value = null;
    }
    async function be() {
      const t = x.value;
      if (!t || C.value || !$.value) return;
      p.value = null, g.value = "", C.value = !0;
      const e = await Y("post", Z(t, "/share"));
      if (e.status === 200 && e.data?.success && e.data.component_id && $.value) {
        let i = null;
        try {
          i = await Qe($.value, e.data.component_id, ie.value, Re);
        } catch {
          i = null;
        }
        i || (C.value = !1, g.value = "The Share dialog could not load. Try again.");
        return;
      }
      C.value = !1, e.status === 404 ? (g.value = "This dashboard is no longer available to you.", I()) : g.value = "Sharing could not start. Try again.";
    }
    function Re() {
      C.value = !1, $.value && ($.value.innerHTML = ""), I();
    }
    function Ne() {
      l.value?.claim ? he("claim") : be();
    }
    async function pe() {
      const t = x.value;
      if (!t || E.value) return;
      E.value = !0, g.value = "";
      const e = await Y("delete", Z(t));
      E.value = !1, e.status === 202 || e.status === 200 ? (p.value = null, l.value && (l.value = { ...l.value, deleting: !0, delete_failed: !1 }), ve()) : e.status === 404 ? de() : e.status === 403 ? (p.value = null, g.value = "You may not delete this dashboard.", I()) : g.value = "The dashboard could not be deleted. Try again.";
    }
    function Ie(t) {
      const e = t.currentTarget.getAttribute("sub-path") ?? "";
      f("navigate", e.replace(/^\/+/, ""));
    }
    let ge;
    return me(() => {
      ge = Oe("nav.changed", O), Te(Fe).then(() => {
        r.value = !0;
      }, () => {
        h.value = !0;
      });
    }), Be(O), M(() => [s.value.path, s.value.basePath, s.value.route], O), J(() => {
      ge?.(), Q.dispose(), N(), j++;
    }), (t, e) => (n(), o("div", Xe, [
      W.value ? (n(), o("p", et, "This dashboard was deleted.")) : a.value && x.value && r.value ? (n(), o(L, { key: 1 }, [
        d("header", tt, [
          d("div", at, [
            V(H(F), {
              icon: "tabler:layout-dashboard",
              "aria-hidden": "true"
            })
          ]),
          d("div", st, [
            d("h1", nt, S(ie.value), 1),
            A.value ? (n(), o("p", {
              key: 0,
              ref_key: "subtitleEl",
              ref: K,
              class: ye(["kx-head-sub", { collapsed: !w.value }])
            }, S(A.value), 3)) : m("", !0),
            A.value && (ue.value || w.value) ? (n(), o("button", {
              key: 1,
              type: "button",
              class: "kx-sub-more kx-focus-halo",
              "aria-expanded": w.value,
              onClick: e[0] || (e[0] = (i) => w.value = !w.value)
            }, S(w.value ? "Less" : "More"), 9, ot)) : m("", !0),
            d("p", {
              class: ye(["kx-head-status", { warn: ee.value > 0 }]),
              "aria-hidden": "true"
            }, [
              ae.value ? (n(), o(L, { key: 0 }, [
                te.value ? (n(), o("span", lt)) : m("", !0),
                d("span", { title: Pe.value }, S(ae.value), 9, it)
              ], 64)) : m("", !0)
            ], 2),
            d("span", ut, S(q.value), 1)
          ]),
          d("div", rt, [
            d("button", {
              type: "button",
              class: "kx-btn kx-btn-ghost kx-focus-halo",
              "aria-label": "Refresh",
              title: "Refresh",
              disabled: !De.value,
              onClick: Ee
            }, [
              V(H(F), {
                icon: "tabler:refresh",
                "aria-hidden": "true"
              }),
              e[2] || (e[2] = d("span", { class: "kx-btn-label" }, "Refresh", -1))
            ], 8, ct),
            l.value?.can_share && !l.value.deleting ? (n(), o("button", {
              key: 0,
              type: "button",
              class: "kx-btn kx-btn-ghost kx-focus-halo",
              "data-action": "share",
              "aria-label": "Share",
              title: "Share",
              disabled: C.value,
              onClick: Ne
            }, [
              V(H(F), {
                icon: "tabler:share-3",
                "aria-hidden": "true"
              }),
              e[3] || (e[3] = d("span", { class: "kx-btn-label" }, "Share", -1))
            ], 8, dt)) : m("", !0),
            l.value?.can_delete && !l.value.deleting ? (n(), o("button", {
              key: 1,
              type: "button",
              class: "kx-btn kx-btn-ghost kx-btn-icon kx-focus-halo",
              "data-action": "delete",
              "aria-label": "Delete dashboard",
              title: "Delete dashboard",
              onClick: e[1] || (e[1] = (i) => he("delete"))
            }, [
              V(H(F), {
                icon: "tabler:trash",
                "aria-hidden": "true"
              })
            ])) : m("", !0),
            l.value?.deleting && !l.value.delete_failed ? (n(), o("span", vt, "Deleting…")) : m("", !0),
            l.value?.deleting && l.value.delete_failed ? (n(), o(L, { key: 3 }, [
              e[4] || (e[4] = d("span", {
                class: "deleting",
                role: "status"
              }, "Deletion failed.", -1)),
              l.value.can_delete ? (n(), o("button", {
                key: 0,
                type: "button",
                class: "kx-btn kx-btn-ghost kx-focus-halo",
                "data-action": "retry",
                disabled: E.value,
                onClick: pe
              }, "Retry deletion", 8, ht)) : m("", !0)
            ], 64)) : m("", !0)
          ])
        ]),
        p.value ? (n(), o("section", {
          key: 0,
          class: "confirm",
          role: "alertdialog",
          "aria-labelledby": "confirm-title",
          "aria-describedby": "confirm-text",
          onKeydown: Le(He(fe, ["stop"]), ["esc"])
        }, [
          d("h2", bt, S(p.value === "delete" ? "Delete this dashboard?" : "Take this dashboard and share it?"), 1),
          d("p", pt, [
            p.value === "delete" ? (n(), o(L, { key: 0 }, [
              _e("The dashboard is removed for you and for everyone it is shared with. You cannot undo this.")
            ], 64)) : (n(), o(L, { key: 1 }, [
              _e("This dashboard was made before sharing existed. If you continue, you become its owner. From then on only the people you share it with can open it.")
            ], 64))
          ]),
          d("div", gt, [
            d("button", {
              ref_key: "cancelButton",
              ref: ce,
              type: "button",
              class: "kx-btn kx-btn-ghost kx-focus-halo",
              "data-action": "cancel",
              onClick: fe
            }, "Cancel", 512),
            p.value === "delete" ? (n(), o("button", {
              key: 0,
              type: "button",
              class: "kx-btn kx-btn-danger kx-focus-halo",
              "data-action": "confirm-delete",
              disabled: E.value,
              onClick: pe
            }, "Delete dashboard", 8, mt)) : (n(), o("button", {
              key: 1,
              type: "button",
              class: "kx-btn kx-btn-primary kx-focus-halo",
              "data-action": "confirm-claim",
              disabled: C.value,
              onClick: be
            }, "Continue to Share", 8, kt))
          ])
        ], 40, ft)) : m("", !0),
        g.value ? (n(), o("p", yt, S(g.value), 1)) : m("", !0),
        d("div", {
          ref_key: "shareHost",
          ref: $,
          class: "share-host"
        }, null, 512),
        (n(), o("dashboard-page-view", {
          ref_key: "view",
          ref: P,
          key: a.value,
          "page-id": x.value,
          "sub-path": v.value?.subPath,
          "host-css": H(Je),
          "host-header": "",
          onPageState: Ce,
          onDashboardStatus: Se,
          onInspectExit: Ie
        }, null, 40, _t))
      ], 64)) : a.value && h.value ? (n(), o("p", xt, "The dashboard could not be loaded.")) : a.value || b.value ? (n(), o("wippy-loading", wt)) : (n(), o("p", Tt, "Page not found or not available."))
    ]));
  }
}), Rt = { rootComponent: St };
export {
  Rt as mountConfig
};
