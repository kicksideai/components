import { defineComponent as Fe, ref as K, watch as bt, onBeforeUnmount as mn, openBlock as y, createBlock as X, Transition as ui, withCtx as Ke, createElementBlock as w, withModifiers as oe, normalizeClass as ae, renderSlot as St, createCommentVNode as E, nextTick as Ut, createElementVNode as p, createVNode as q, unref as B, createTextVNode as P, toDisplayString as N, onMounted as fi, normalizeStyle as di, Fragment as j, renderList as H, h as Re, computed as ne, onUnmounted as hi, withKeys as pi, resolveDynamicComponent as Je, withDirectives as ee, vShow as Qs, vModelCheckbox as Ws, vModelText as Ne, vModelSelect as ds } from "vue";
import { Icon as Ie } from "@iconify/vue";
import { api as Xs } from "@wippy-fe/proxy";
const Es = /* @__PURE__ */ Fe({
  __name: "KxOverlay",
  props: {
    open: { type: Boolean },
    kind: {},
    dismissible: { type: Boolean, default: !0 }
  },
  emits: ["close"],
  setup(s, { emit: e }) {
    const t = s, n = e, i = K(null);
    let l = null;
    const o = /* @__PURE__ */ new Map();
    function a(m) {
      const v = m.getRootNode(), d = v instanceof ShadowRoot ? v.activeElement : document.activeElement;
      return d instanceof HTMLElement ? d : null;
    }
    function r(m) {
      let v = m;
      for (; v; ) {
        const d = v.parentNode;
        if (!(d instanceof HTMLElement || d instanceof ShadowRoot)) break;
        for (const b of Array.from(d.children))
          b instanceof HTMLElement && b !== v && !o.has(b) && (o.set(b, b.inert), b.inert = !0);
        v = d instanceof ShadowRoot ? d.host : d;
      }
    }
    function f() {
      for (const [m, v] of o) m.inert = v;
      o.clear();
    }
    function k() {
      return i.value ? Array.from(i.value.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')) : [];
    }
    function h(m) {
      if (m.key !== "Escape" && m.key !== "Tab") return;
      if (m.stopPropagation(), m.key === "Escape") {
        t.dismissible && (m.preventDefault(), n("close"));
        return;
      }
      const v = k();
      if (!v.length) {
        m.preventDefault();
        return;
      }
      const d = i.value ? a(i.value) : null, b = v.indexOf(d || v[0]);
      m.preventDefault();
      const $ = m.shiftKey ? (b > 0 ? b : v.length) - 1 : (b + 1) % v.length;
      v[$].focus();
    }
    async function g(m) {
      if (m) {
        if (await Ut(), !i.value) return;
        l = a(i.value), r(i.value), (i.value.querySelector("[data-overlay-initial]") || k()[0] || i.value).focus();
        return;
      }
      f();
      const v = l;
      l = null, await Ut(), v?.focus();
    }
    return bt(() => t.open, (m) => {
      g(m);
    }, { immediate: !0 }), mn(() => {
      f(), l?.focus(), l = null;
    }), (m, v) => (y(), X(ui, {
      name: s.kind === "drawer" ? "kx-drawer" : "kx-modal"
    }, {
      default: Ke(() => [
        s.open ? (y(), w("div", {
          key: 0,
          ref_key: "overlay",
          ref: i,
          class: ae(s.kind === "drawer" ? "kx-drawer-mask" : "kx-modal-mask"),
          tabindex: "-1",
          onKeydown: h,
          onClick: v[0] || (v[0] = oe((d) => s.dismissible && n("close"), ["self"]))
        }, [
          St(m.$slots, "default")
        ], 34)) : E("", !0)
      ]),
      _: 3
    }, 8, ["name"]));
  }
}), mi = ["aria-label"], gi = { class: "kx-drawer-h" }, yi = { class: "kx-drawer-title" }, vi = { class: "kx-drawer-b" }, bi = {
  key: 0,
  class: "kx-drawer-f"
}, ki = /* @__PURE__ */ Fe({
  __name: "KxDrawer",
  props: {
    open: { type: Boolean },
    title: {},
    icon: {},
    wide: { type: Boolean },
    back: { type: Boolean }
  },
  emits: ["close", "back"],
  setup(s, { emit: e }) {
    const t = e;
    return (n, i) => (y(), X(Es, {
      open: s.open,
      kind: "drawer",
      onClose: i[2] || (i[2] = (l) => t("close"))
    }, {
      default: Ke(() => [
        p("aside", {
          class: ae(["kx-drawer", { wide: s.wide }]),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": s.title
        }, [
          p("div", gi, [
            p("span", yi, [
              s.back ? (y(), w("button", {
                key: 0,
                type: "button",
                class: "kx-iconbtn",
                "aria-label": "Back",
                title: "Back",
                onClick: i[0] || (i[0] = (l) => t("back"))
              }, [
                q(B(Ie), {
                  icon: "tabler:chevron-left",
                  "aria-hidden": "true"
                })
              ])) : E("", !0),
              s.icon ? (y(), X(B(Ie), {
                key: 1,
                icon: s.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : E("", !0),
              P(N(s.title), 1)
            ]),
            p("button", {
              type: "button",
              class: "kx-iconbtn",
              "data-overlay-initial": "",
              "aria-label": "Close",
              title: "Close",
              onClick: i[1] || (i[1] = (l) => t("close"))
            }, [
              q(B(Ie), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])
          ]),
          p("div", vi, [
            St(n.$slots, "default")
          ]),
          n.$slots.footer ? (y(), w("div", bi, [
            St(n.$slots, "footer")
          ])) : E("", !0)
        ], 10, mi)
      ]),
      _: 3
    }, 8, ["open"]));
  }
}), wi = ["aria-label"], Si = { class: "kx-modal-h" }, Ni = { class: "kx-modal-h-ico" }, Ci = { class: "kx-modal-h-text" }, Ai = { class: "kx-modal-h-title" }, $i = {
  key: 0,
  class: "kx-modal-h-sub"
}, Ii = ["disabled"], Oi = { class: "kx-modal-body" }, Li = { class: "kx-modal-foot" }, Ei = ["disabled"], Ti = ["disabled"], xi = /* @__PURE__ */ Fe({
  __name: "KxConfirm",
  props: {
    open: { type: Boolean },
    title: {},
    subtitle: {},
    icon: { default: "tabler:alert-circle" },
    danger: { type: Boolean },
    busy: { type: Boolean },
    confirmLabel: { default: "Confirm" },
    cancelLabel: { default: "Cancel" }
  },
  emits: ["confirm", "cancel"],
  setup(s, { emit: e }) {
    const t = e;
    return (n, i) => (y(), X(Es, {
      open: s.open,
      kind: "dialog",
      dismissible: !s.busy,
      onClose: i[3] || (i[3] = (l) => t("cancel"))
    }, {
      default: Ke(() => [
        p("div", {
          class: ae(["kx-modal", { danger: s.danger }]),
          role: "alertdialog",
          "aria-modal": "true",
          "aria-label": s.title
        }, [
          p("div", Si, [
            p("span", Ni, [
              q(B(Ie), {
                icon: s.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            p("span", Ci, [
              p("span", Ai, N(s.title), 1),
              s.subtitle ? (y(), w("span", $i, N(s.subtitle), 1)) : E("", !0)
            ]),
            p("button", {
              type: "button",
              class: "kx-iconbtn",
              "data-overlay-initial": "",
              "aria-label": "Close",
              title: "Close",
              disabled: s.busy,
              onClick: i[0] || (i[0] = (l) => t("cancel"))
            }, [
              q(B(Ie), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ], 8, Ii)
          ]),
          p("div", Oi, [
            St(n.$slots, "default")
          ]),
          p("div", Li, [
            p("button", {
              type: "button",
              class: "kx-btn kx-btn-ghost",
              disabled: s.busy,
              onClick: i[1] || (i[1] = (l) => t("cancel"))
            }, N(s.cancelLabel), 9, Ei),
            p("button", {
              type: "button",
              class: ae(["kx-btn", s.danger ? "kx-btn-danger" : "kx-btn-primary"]),
              disabled: s.busy,
              onClick: i[2] || (i[2] = (l) => t("confirm"))
            }, [
              s.busy ? (y(), X(B(Ie), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : E("", !0),
              P(N(s.confirmLabel), 1)
            ], 10, Ti)
          ])
        ], 10, wi)
      ]),
      _: 3
    }, 8, ["open", "dismissible"]));
  }
}), Mi = ["disabled", "onClick"], _i = /* @__PURE__ */ Fe({
  __name: "KxContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(s, { emit: e }) {
    const t = s, n = e, i = K(null), l = K(null), o = K({ left: "0px", top: "0px", visibility: "hidden" });
    let a = null;
    function r() {
      const m = i.value?.getBoundingClientRect(), v = l.value?.getBoundingClientRect();
      if (!m || !v) return;
      const d = Math.max(0, Math.min(t.x - m.left, m.width - v.width)), b = Math.max(0, Math.min(t.y - m.top, m.height - v.height));
      o.value = { left: `${d}px`, top: `${b}px`, visibility: "visible" };
    }
    function f() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function k(m) {
      const v = f();
      if (!v.length) return;
      const d = v.indexOf(document.activeElement), b = m === "first" ? 0 : m === "last" ? v.length - 1 : (d + m + v.length) % v.length;
      v[b]?.focus();
    }
    function h(m) {
      m.key === "ArrowDown" ? (m.preventDefault(), k(1)) : m.key === "ArrowUp" ? (m.preventDefault(), k(-1)) : m.key === "Home" ? (m.preventDefault(), k("first")) : m.key === "End" ? (m.preventDefault(), k("last")) : m.key === "Escape" ? (m.preventDefault(), m.stopPropagation(), n("close")) : m.key === "Tab" && (m.preventDefault(), k(m.shiftKey ? -1 : 1));
    }
    function g(m) {
      m.action(), n("close");
    }
    return bt(() => [t.x, t.y], () => {
      Ut(r);
    }), fi(() => {
      a = document.activeElement instanceof HTMLElement ? document.activeElement : null, Ut(() => {
        r(), k("first");
      }), window.addEventListener("resize", r);
    }), mn(() => {
      window.removeEventListener("resize", r), a?.focus?.();
    }), (m, v) => (y(), w("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: v[2] || (v[2] = (d) => n("close")),
      onContextmenu: v[3] || (v[3] = oe((d) => n("close"), ["prevent"]))
    }, [
      p("div", {
        ref_key: "panel",
        ref: l,
        class: "kx-ctx",
        role: "menu",
        style: di(o.value),
        onClick: v[0] || (v[0] = oe(() => {
        }, ["stop"])),
        onContextmenu: v[1] || (v[1] = oe(() => {
        }, ["prevent", "stop"])),
        onKeydown: h
      }, [
        (y(!0), w(j, null, H(s.items, (d, b) => (y(), w("button", {
          key: b,
          type: "button",
          role: "menuitem",
          class: ae(["kx-ctx-item", { danger: d.danger }]),
          disabled: d.disabled,
          onClick: ($) => g(d)
        }, N(d.label), 11, Mi))), 128))
      ], 36)
    ], 544));
  }
}), Bi = { class: "kx-search" }, Di = ["aria-label", "value", "placeholder"], Pi = /* @__PURE__ */ Fe({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(s, { emit: e }) {
    const t = e;
    return (n, i) => (y(), w("div", Bi, [
      q(B(Ie), {
        icon: "tabler:search",
        class: "kx-search-ico",
        "aria-hidden": "true"
      }),
      p("input", {
        class: "kx-search-input",
        type: "search",
        "aria-label": s.placeholder || "Search",
        value: s.modelValue,
        placeholder: s.placeholder || "Search",
        onInput: i[0] || (i[0] = (l) => t("update:modelValue", l.target.value))
      }, null, 40, Di),
      s.modelValue ? (y(), w("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: i[1] || (i[1] = (l) => t("update:modelValue", ""))
      }, [
        q(B(Ie), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : E("", !0)
    ]));
  }
}), ji = { class: "kx-formfield" }, Ki = { class: "kx-formfield-label" }, Ri = {
  key: 0,
  class: "kx-formfield-help"
}, qi = /* @__PURE__ */ Fe({
  __name: "KxFormField",
  props: {
    label: {},
    help: {}
  },
  setup(s) {
    return (e, t) => (y(), w("label", ji, [
      p("span", Ki, N(s.label), 1),
      St(e.$slots, "default"),
      s.help ? (y(), w("small", Ri, N(s.help), 1)) : E("", !0)
    ]));
  }
});
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vi = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Mt = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ui = ({ size: s, strokeWidth: e = 2, absoluteStrokeWidth: t, color: n, iconNode: i, name: l, class: o, ...a }, { slots: r }) => Re(
  "svg",
  {
    ...Mt,
    width: s || Mt.width,
    height: s || Mt.height,
    stroke: n || Mt.stroke,
    "stroke-width": t ? Number(e) * 24 / Number(s) : e,
    class: ["lucide", `lucide-${Vi(l ?? "icon")}`],
    ...a
  },
  [...i.map((f) => Re(...f)), ...r.default ? [r.default()] : []]
);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const J = (s, e) => (t, { slots: n }) => Re(
  Ui,
  {
    ...t,
    iconNode: e,
    name: s
  },
  n
);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fi = J("ActivityIcon", [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zi = J("ArrowDownIcon", [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hi = J("ArrowUpDownIcon", [
  ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
  ["path", { d: "M17 20V4", key: "1ejh1v" }],
  ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
  ["path", { d: "M7 4v16", key: "1glfcx" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ji = J("ArrowUpIcon", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hs = J("BoxIcon", [
  [
    "path",
    {
      d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
      key: "hh9hay"
    }
  ],
  ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
  ["path", { d: "M12 22V12", key: "d0xqtd" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ps = J("BoxesIcon", [
  [
    "path",
    {
      d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",
      key: "lc1i9w"
    }
  ],
  ["path", { d: "m7 16.5-4.74-2.85", key: "1o9zyk" }],
  ["path", { d: "m7 16.5 5-3", key: "va8pkn" }],
  ["path", { d: "M7 16.5v5.17", key: "jnp8gn" }],
  [
    "path",
    {
      d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",
      key: "8zsnat"
    }
  ],
  ["path", { d: "m17 16.5-5-3", key: "8arw3v" }],
  ["path", { d: "m17 16.5 4.74-2.85", key: "8rfmw" }],
  ["path", { d: "M17 16.5v5.17", key: "k6z78m" }],
  [
    "path",
    {
      d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",
      key: "1xygjf"
    }
  ],
  ["path", { d: "M12 8 7.26 5.15", key: "1vbdud" }],
  ["path", { d: "m12 8 4.74-2.85", key: "3rx089" }],
  ["path", { d: "M12 13.5V8", key: "1io7kd" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zs = J("CheckIcon", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ms = J("ChevronRightIcon", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yi = J("ChevronsUpDownIcon", [
  ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
  ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gi = J("CpuIcon", [
  ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2", key: "14l7u7" }],
  ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1", key: "5aljv4" }],
  ["path", { d: "M15 2v2", key: "13l42r" }],
  ["path", { d: "M15 20v2", key: "15mkzm" }],
  ["path", { d: "M2 15h2", key: "1gxd5l" }],
  ["path", { d: "M2 9h2", key: "1bbxkp" }],
  ["path", { d: "M20 15h2", key: "19e6y8" }],
  ["path", { d: "M20 9h2", key: "19tzq7" }],
  ["path", { d: "M9 2v2", key: "165o2o" }],
  ["path", { d: "M9 20v2", key: "i2bqo8" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qi = J("DatabaseIcon", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _t = J("DownloadIcon", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const en = J("EllipsisIcon", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wi = J("LayersIcon", [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xi = J("NetworkIcon", [
  ["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1", key: "4q2zg0" }],
  ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1", key: "8cvhb9" }],
  ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1", key: "1egb70" }],
  ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3", key: "1jsf9p" }],
  ["path", { d: "M12 12V8", key: "2874zd" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zi = J("PlusIcon", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gs = J("RefreshCwIcon", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const el = J("ScrollTextIcon", [
  ["path", { d: "M15 12h-5", key: "r7krc0" }],
  ["path", { d: "M15 8h-5", key: "1khuty" }],
  ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4", key: "zz82l3" }],
  [
    "path",
    {
      d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
      key: "1ph1d7"
    }
  ]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ys = J("ServerIcon", [
  ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
  ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
  ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
  ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tl = J("SlidersHorizontalIcon", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sl = J("TerminalIcon", [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
]);
/**
 * @license lucide-vue-next v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tn = J("XIcon", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), he = '<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>', pe = '</title><path d="', me = '"/></svg>', nl = { title: "Alpine Linux", slug: "alpinelinux", get svg() {
  return he + "Alpine Linux" + pe + this.path + me;
}, path: "M5.998 1.607L0 12l5.998 10.393h12.004L24 12 18.002 1.607H5.998zM9.965 7.12L12.66 9.9l1.598 1.595.002-.002 2.41 2.363c-.2.14-.386.252-.563.344a3.756 3.756 0 01-.496.217 2.702 2.702 0 01-.425.111c-.131.023-.25.034-.358.034-.13 0-.242-.014-.338-.034a1.317 1.317 0 01-.24-.072.95.95 0 01-.2-.113l-1.062-1.092-3.039-3.041-1.1 1.053-3.07 3.072a.974.974 0 01-.2.111 1.274 1.274 0 01-.237.073c-.096.02-.209.033-.338.033-.108 0-.227-.009-.358-.031a2.7 2.7 0 01-.425-.114 3.748 3.748 0 01-.496-.217 5.228 5.228 0 01-.563-.343l6.803-6.727zm4.72.785l4.579 4.598 1.382 1.353a5.24 5.24 0 01-.564.344 3.73 3.73 0 01-.494.217 2.697 2.697 0 01-.426.111c-.13.023-.251.034-.36.034-.129 0-.241-.014-.337-.034a1.285 1.285 0 01-.385-.146c-.033-.02-.05-.036-.053-.04l-1.232-1.218-2.111-2.111-.334.334L12.79 9.8l1.896-1.897zm-5.966 4.12v2.529a2.128 2.128 0 01-.356-.035 2.765 2.765 0 01-.422-.116 3.708 3.708 0 01-.488-.214 5.217 5.217 0 01-.555-.34l1.82-1.825Z", source: "https://alpinelinux.org", hex: "0D597F" }, il = { title: "Elasticsearch", slug: "elasticsearch", get svg() {
  return he + "Elasticsearch" + pe + this.path + me;
}, path: "M13.394 0C8.683 0 4.609 2.716 2.644 6.667h15.641a4.77 4.77 0 0 0 3.073-1.11c.446-.375.864-.785 1.247-1.243l.001-.002A11.974 11.974 0 0 0 13.394 0zM1.804 8.889a12.009 12.009 0 0 0 0 6.222h14.7a3.111 3.111 0 1 0 0-6.222zm.84 8.444C4.61 21.283 8.684 24 13.395 24c3.701 0 7.011-1.677 9.212-4.312l-.001-.002a9.958 9.958 0 0 0-1.247-1.243 4.77 4.77 0 0 0-3.073-1.11z", source: "https://www.elastic.co/brand", hex: "005571" }, ll = { title: "Grafana", slug: "grafana", get svg() {
  return he + "Grafana" + pe + this.path + me;
}, path: "M23.02 10.59a8.578 8.578 0 0 0-.862-3.034 8.911 8.911 0 0 0-1.789-2.445c.337-1.342-.413-2.505-.413-2.505-1.292-.08-2.113.4-2.416.62-.052-.02-.102-.044-.154-.064-.22-.089-.446-.172-.677-.247-.231-.073-.47-.14-.711-.197a9.867 9.867 0 0 0-.875-.161C14.557.753 12.94 0 12.94 0c-1.804 1.145-2.147 2.744-2.147 2.744l-.018.093c-.098.029-.2.057-.298.088-.138.042-.275.094-.413.143-.138.055-.275.107-.41.166a8.869 8.869 0 0 0-1.557.87l-.063-.029c-2.497-.955-4.716.195-4.716.195-.203 2.658.996 4.33 1.235 4.636a11.608 11.608 0 0 0-.607 2.635C1.636 12.677.953 15.014.953 15.014c1.926 2.214 4.171 2.351 4.171 2.351.003-.002.006-.002.006-.005.285.509.615.994.986 1.446.156.19.32.371.488.548-.704 2.009.099 3.68.099 3.68 2.144.08 3.553-.937 3.849-1.173a9.784 9.784 0 0 0 3.164.501h.08l.055-.003.107-.002.103-.005.003.002c1.01 1.44 2.788 1.646 2.788 1.646 1.264-1.332 1.337-2.653 1.337-2.94v-.058c0-.02-.003-.039-.003-.06.265-.187.52-.387.758-.6a7.875 7.875 0 0 0 1.415-1.7c1.43.083 2.437-.885 2.437-.885-.236-1.49-1.085-2.216-1.264-2.354l-.018-.013-.016-.013a.217.217 0 0 1-.031-.02c.008-.092.016-.18.02-.27.011-.162.016-.323.016-.48v-.253l-.005-.098-.008-.135a1.891 1.891 0 0 0-.01-.13c-.003-.042-.008-.083-.013-.125l-.016-.124-.018-.122a6.215 6.215 0 0 0-2.032-3.73 6.015 6.015 0 0 0-3.222-1.46 6.292 6.292 0 0 0-.85-.048l-.107.002h-.063l-.044.003-.104.008a4.777 4.777 0 0 0-3.335 1.695c-.332.4-.592.84-.768 1.297a4.594 4.594 0 0 0-.312 1.817l.003.091c.005.055.007.11.013.164a3.615 3.615 0 0 0 .698 1.82 3.53 3.53 0 0 0 1.827 1.282c.33.098.66.14.971.137.039 0 .078 0 .114-.002l.063-.003c.02 0 .041-.003.062-.003.034-.002.065-.007.099-.01.007 0 .018-.003.028-.003l.031-.005.06-.008a1.18 1.18 0 0 0 .112-.02c.036-.008.072-.013.109-.024a2.634 2.634 0 0 0 .914-.415c.028-.02.056-.041.085-.065a.248.248 0 0 0 .039-.35.244.244 0 0 0-.309-.06l-.078.042c-.09.044-.184.083-.283.116a2.476 2.476 0 0 1-.475.096c-.028.003-.054.006-.083.006l-.083.002c-.026 0-.054 0-.08-.002l-.102-.006h-.012l-.024.006c-.016-.003-.031-.003-.044-.006-.031-.002-.06-.007-.091-.01a2.59 2.59 0 0 1-.724-.213 2.557 2.557 0 0 1-.667-.438 2.52 2.52 0 0 1-.805-1.475 2.306 2.306 0 0 1-.029-.444l.006-.122v-.023l.002-.031c.003-.021.003-.04.005-.06a3.163 3.163 0 0 1 1.352-2.29 3.12 3.12 0 0 1 .937-.43 2.946 2.946 0 0 1 .776-.101h.06l.07.002.045.003h.026l.07.005a4.041 4.041 0 0 1 1.635.49 3.94 3.94 0 0 1 1.602 1.662 3.77 3.77 0 0 1 .397 1.414l.005.076.003.075c.002.026.002.05.002.075 0 .024.003.052 0 .07v.065l-.002.073-.008.174a6.195 6.195 0 0 1-.08.639 5.1 5.1 0 0 1-.267.927 5.31 5.31 0 0 1-.624 1.13 5.052 5.052 0 0 1-3.237 2.014 4.82 4.82 0 0 1-.649.066l-.039.003h-.287a6.607 6.607 0 0 1-1.716-.265 6.776 6.776 0 0 1-3.4-2.274 6.75 6.75 0 0 1-.746-1.15 6.616 6.616 0 0 1-.714-2.596l-.005-.083-.002-.02v-.056l-.003-.073v-.096l-.003-.104v-.07l.003-.163c.008-.22.026-.45.054-.678a8.707 8.707 0 0 1 .28-1.355c.128-.444.286-.872.473-1.277a7.04 7.04 0 0 1 1.456-2.1 5.925 5.925 0 0 1 .953-.763c.169-.111.343-.213.524-.306.089-.05.182-.091.273-.135.047-.02.093-.042.138-.062a7.177 7.177 0 0 1 .714-.267l.145-.045c.049-.015.098-.026.148-.041.098-.029.197-.052.296-.076.049-.013.1-.02.15-.033l.15-.032.151-.028.076-.013.075-.01.153-.024c.057-.01.114-.013.171-.023l.169-.021c.036-.003.073-.008.106-.01l.073-.008.036-.003.042-.002c.057-.003.114-.008.171-.01l.086-.006h.023l.037-.003.145-.007a7.999 7.999 0 0 1 1.708.125 7.917 7.917 0 0 1 2.048.68 8.253 8.253 0 0 1 1.672 1.09l.09.077.089.078c.06.052.114.107.171.159.057.052.112.106.166.16.052.055.107.107.159.164a8.671 8.671 0 0 1 1.41 1.978c.012.026.028.052.04.078l.04.078.075.156c.023.051.05.1.07.153l.065.15a8.848 8.848 0 0 1 .45 1.34.19.19 0 0 0 .201.142.186.186 0 0 0 .172-.184c.01-.246.002-.532-.024-.856z", source: "https://grafana.com", hex: "F46800" }, ol = { title: "MinIO", slug: "minio", get svg() {
  return he + "MinIO" + pe + this.path + me;
}, path: "M13.2072.006c-.6216-.0478-1.2.1943-1.6211.582a2.15 2.15 0 0 0-.0938 3.0352l3.4082 3.5507a3.042 3.042 0 0 1-.664 4.6875l-.463.2383V7.2853a15.4198 15.4198 0 0 0-8.0174 10.4862v.0176l6.5487-3.3281v7.621L13.7794 24V13.6817l.8965-.4629a4.4432 4.4432 0 0 0 1.2207-7.0292l-3.371-3.5254a.7489.7489 0 0 1 .037-1.0547.7522.7522 0 0 1 1.0567.0371l.4668.4863-.006.0059 4.0704 4.2441a.0566.0566 0 0 0 .082 0 .06.06 0 0 0 0-.0703l-3.1406-5.1425-.1484.1425.1484-.1445C14.4945.3926 13.8287.0538 13.2072.006Zm-.9024 9.8652v2.9941l-4.1523 2.1484a13.9787 13.9787 0 0 1 2.7676-3.9277 14.1784 14.1784 0 0 1 1.3847-1.2148z", source: "https://min.io", hex: "C72E49", guidelines: "https://min.io/logo" }, al = { title: "NGINX", slug: "nginx", get svg() {
  return he + "NGINX" + pe + this.path + me;
}, path: "M12 0L1.605 6v12L12 24l10.395-6V6L12 0zm6 16.59c0 .705-.646 1.29-1.529 1.29-.631 0-1.351-.255-1.801-.81l-6-7.141v6.66c0 .721-.57 1.29-1.274 1.29H7.32c-.721 0-1.29-.6-1.29-1.29V7.41c0-.705.63-1.29 1.5-1.29.646 0 1.38.255 1.83.81l5.97 7.141V7.41c0-.721.6-1.29 1.29-1.29h.075c.72 0 1.29.6 1.29 1.29v9.18H18z", source: "https://www.nginx.com/press/", hex: "009639", guidelines: "https://www.nginx.com/press/" }, rl = { title: "Node.js", slug: "nodedotjs", get svg() {
  return he + "Node.js" + pe + this.path + me;
}, path: "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z", source: "https://nodejs.org/en/about/branding", hex: "5FA04E", guidelines: "https://nodejs.org/en/about/branding" }, cl = { title: "PostgreSQL", slug: "postgresql", get svg() {
  return he + "PostgreSQL" + pe + this.path + me;
}, path: "M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z", source: "https://wiki.postgresql.org/wiki/Logo", hex: "4169E1", guidelines: "https://www.postgresql.org/about/policies/trademarks/" }, ul = { title: "Prometheus", slug: "prometheus", get svg() {
  return he + "Prometheus" + pe + this.path + me;
}, path: "M12 0C5.373 0 0 5.372 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12c0-6.628-5.373-12-12-12zm0 22.46c-1.885 0-3.414-1.26-3.414-2.814h6.828c0 1.553-1.528 2.813-3.414 2.813zm5.64-3.745H6.36v-2.046h11.28v2.046zm-.04-3.098H6.391c-.037-.043-.075-.086-.111-.13-1.155-1.401-1.427-2.133-1.69-2.879-.005-.025 1.4.287 2.395.511 0 0 .513.119 1.262.255-.72-.843-1.147-1.915-1.147-3.01 0-2.406 1.845-4.508 1.18-6.207.648.053 1.34 1.367 1.387 3.422.689-.951.977-2.69.977-3.755 0-1.103.727-2.385 1.454-2.429-.648 1.069.168 1.984.894 4.256.272.854.237 2.29.447 3.201.07-1.892.395-4.652 1.595-5.605-.529 1.2.079 2.702.494 3.424.671 1.164 1.078 2.047 1.078 3.716a4.642 4.642 0 01-1.11 2.996c.792-.149 1.34-.283 1.34-.283l2.573-.502s-.374 1.538-1.81 3.019z", source: "https://prometheus.io", hex: "E6522C" }, fl = { title: "Python", slug: "python", get svg() {
  return he + "Python" + pe + this.path + me;
}, path: "M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z", source: "https://www.python.org/community/logos/", hex: "3776AB", guidelines: "https://www.python.org/community/logos/" }, dl = { title: "RabbitMQ", slug: "rabbitmq", get svg() {
  return he + "RabbitMQ" + pe + this.path + me;
}, path: "M23.035 9.601h-7.677a.956.956 0 01-.962-.962V.962a.956.956 0 00-.962-.956H10.56a.956.956 0 00-.962.956V8.64a.956.956 0 01-.962.962H5.762a.956.956 0 01-.961-.962V.962A.956.956 0 003.839 0H.959a.956.956 0 00-.956.962v22.076A.956.956 0 00.965 24h22.07a.956.956 0 00.962-.962V10.58a.956.956 0 00-.962-.98zm-3.86 8.152a1.437 1.437 0 01-1.437 1.443h-1.924a1.437 1.437 0 01-1.436-1.443v-1.917a1.437 1.437 0 011.436-1.443h1.924a1.437 1.437 0 011.437 1.443z", source: "https://www.rabbitmq.com", hex: "FF6600", guidelines: "https://www.rabbitmq.com/trademark-guidelines.html" }, hl = { title: "Redis", slug: "redis", get svg() {
  return he + "Redis" + pe + this.path + me;
}, path: "M22.71 13.145c-1.66 2.092-3.452 4.483-7.038 4.483-3.203 0-4.397-2.825-4.48-5.12.701 1.484 2.073 2.685 4.214 2.63 4.117-.133 6.94-3.852 6.94-7.239 0-4.05-3.022-6.972-8.268-6.972-3.752 0-8.4 1.428-11.455 3.685C2.59 6.937 3.885 9.958 4.35 9.626c2.648-1.904 4.748-3.13 6.784-3.744C8.12 9.244.886 17.05 0 18.425c.1 1.261 1.66 4.648 2.424 4.648.232 0 .431-.133.664-.365a100.49 100.49 0 0 0 5.54-6.765c.222 3.104 1.748 6.898 6.014 6.898 3.819 0 7.604-2.756 9.33-8.965.2-.764-.73-1.361-1.261-.73zm-4.349-5.013c0 1.959-1.926 2.922-3.685 2.922-.941 0-1.664-.247-2.235-.568 1.051-1.592 2.092-3.225 3.21-4.973 1.972.334 2.71 1.43 2.71 2.619z", source: "https://redis.io/brand-guidelines", hex: "FF4438", guidelines: "https://redis.io/brand-guidelines" }, Ts = Symbol.for("yaml.alias"), Cs = Symbol.for("yaml.document"), Oe = Symbol.for("yaml.map"), gn = Symbol.for("yaml.pair"), ve = Symbol.for("yaml.scalar"), lt = Symbol.for("yaml.seq"), ue = Symbol.for("yaml.node.type"), ot = (s) => !!s && typeof s == "object" && s[ue] === Ts, Jt = (s) => !!s && typeof s == "object" && s[ue] === Cs, At = (s) => !!s && typeof s == "object" && s[ue] === Oe, Q = (s) => !!s && typeof s == "object" && s[ue] === gn, U = (s) => !!s && typeof s == "object" && s[ue] === ve, $t = (s) => !!s && typeof s == "object" && s[ue] === lt;
function Y(s) {
  if (s && typeof s == "object")
    switch (s[ue]) {
      case Oe:
      case lt:
        return !0;
    }
  return !1;
}
function G(s) {
  if (s && typeof s == "object")
    switch (s[ue]) {
      case Ts:
      case Oe:
      case ve:
      case lt:
        return !0;
    }
  return !1;
}
const yn = (s) => (U(s) || Y(s)) && !!s.anchor, je = Symbol("break visit"), pl = Symbol("skip children"), kt = Symbol("remove node");
function at(s, e) {
  const t = ml(e);
  Jt(s) ? Xe(null, s.contents, t, Object.freeze([s])) === kt && (s.contents = null) : Xe(null, s, t, Object.freeze([]));
}
at.BREAK = je;
at.SKIP = pl;
at.REMOVE = kt;
function Xe(s, e, t, n) {
  const i = gl(s, e, t, n);
  if (G(i) || Q(i))
    return yl(s, n, i), Xe(s, i, t, n);
  if (typeof i != "symbol") {
    if (Y(e)) {
      n = Object.freeze(n.concat(e));
      for (let l = 0; l < e.items.length; ++l) {
        const o = Xe(l, e.items[l], t, n);
        if (typeof o == "number")
          l = o - 1;
        else {
          if (o === je)
            return je;
          o === kt && (e.items.splice(l, 1), l -= 1);
        }
      }
    } else if (Q(e)) {
      n = Object.freeze(n.concat(e));
      const l = Xe("key", e.key, t, n);
      if (l === je)
        return je;
      l === kt && (e.key = null);
      const o = Xe("value", e.value, t, n);
      if (o === je)
        return je;
      o === kt && (e.value = null);
    }
  }
  return i;
}
function ml(s) {
  return typeof s == "object" && (s.Collection || s.Node || s.Value) ? Object.assign({
    Alias: s.Node,
    Map: s.Node,
    Scalar: s.Node,
    Seq: s.Node
  }, s.Value && {
    Map: s.Value,
    Scalar: s.Value,
    Seq: s.Value
  }, s.Collection && {
    Map: s.Collection,
    Seq: s.Collection
  }, s) : s;
}
function gl(s, e, t, n) {
  if (typeof t == "function")
    return t(s, e, n);
  if (At(e))
    return t.Map?.(s, e, n);
  if ($t(e))
    return t.Seq?.(s, e, n);
  if (Q(e))
    return t.Pair?.(s, e, n);
  if (U(e))
    return t.Scalar?.(s, e, n);
  if (ot(e))
    return t.Alias?.(s, e, n);
}
function yl(s, e, t) {
  const n = e[e.length - 1];
  if (Y(n))
    n.items[s] = t;
  else if (Q(n))
    s === "key" ? n.key = t : n.value = t;
  else if (Jt(n))
    n.contents = t;
  else {
    const i = ot(n) ? "alias" : "scalar";
    throw new Error(`Cannot replace node with ${i} parent`);
  }
}
const vl = {
  "!": "%21",
  ",": "%2C",
  "[": "%5B",
  "]": "%5D",
  "{": "%7B",
  "}": "%7D"
}, bl = (s) => s.replace(/[!,[\]{}]/g, (e) => vl[e]);
class te {
  constructor(e, t) {
    this.docStart = null, this.docEnd = !1, this.yaml = Object.assign({}, te.defaultYaml, e), this.tags = Object.assign({}, te.defaultTags, t);
  }
  clone() {
    const e = new te(this.yaml, this.tags);
    return e.docStart = this.docStart, e;
  }
  /**
   * During parsing, get a Directives instance for the current document and
   * update the stream state according to the current version's spec.
   */
  atDocument() {
    const e = new te(this.yaml, this.tags);
    switch (this.yaml.version) {
      case "1.1":
        this.atNextDocument = !0;
        break;
      case "1.2":
        this.atNextDocument = !1, this.yaml = {
          explicit: te.defaultYaml.explicit,
          version: "1.2"
        }, this.tags = Object.assign({}, te.defaultTags);
        break;
    }
    return e;
  }
  /**
   * @param onError - May be called even if the action was successful
   * @returns `true` on success
   */
  add(e, t) {
    this.atNextDocument && (this.yaml = { explicit: te.defaultYaml.explicit, version: "1.1" }, this.tags = Object.assign({}, te.defaultTags), this.atNextDocument = !1);
    const n = e.trim().split(/[ \t]+/), i = n.shift();
    switch (i) {
      case "%TAG": {
        if (n.length !== 2 && (t(0, "%TAG directive should contain exactly two parts"), n.length < 2))
          return !1;
        const [l, o] = n;
        return this.tags[l] = o, !0;
      }
      case "%YAML": {
        if (this.yaml.explicit = !0, n.length !== 1)
          return t(0, "%YAML directive should contain exactly one part"), !1;
        const [l] = n;
        if (l === "1.1" || l === "1.2")
          return this.yaml.version = l, !0;
        {
          const o = /^\d+\.\d+$/.test(l);
          return t(6, `Unsupported YAML version ${l}`, o), !1;
        }
      }
      default:
        return t(0, `Unknown directive ${i}`, !0), !1;
    }
  }
  /**
   * Resolves a tag, matching handles to those defined in %TAG directives.
   *
   * @returns Resolved tag, which may also be the non-specific tag `'!'` or a
   *   `'!local'` tag, or `null` if unresolvable.
   */
  tagName(e, t) {
    if (e === "!")
      return "!";
    if (e[0] !== "!")
      return t(`Not a valid tag: ${e}`), null;
    if (e[1] === "<") {
      const o = e.slice(2, -1);
      return o === "!" || o === "!!" ? (t(`Verbatim tags aren't resolved, so ${e} is invalid.`), null) : (e[e.length - 1] !== ">" && t("Verbatim tags must end with a >"), o);
    }
    const [, n, i] = e.match(/^(.*!)([^!]*)$/s);
    i || t(`The ${e} tag has no suffix`);
    const l = this.tags[n];
    if (l)
      try {
        return l + decodeURIComponent(i);
      } catch (o) {
        return t(String(o)), null;
      }
    return n === "!" ? e : (t(`Could not resolve tag: ${e}`), null);
  }
  /**
   * Given a fully resolved tag, returns its printable string form,
   * taking into account current tag prefixes and defaults.
   */
  tagString(e) {
    for (const [t, n] of Object.entries(this.tags))
      if (e.startsWith(n))
        return t + bl(e.substring(n.length));
    return e[0] === "!" ? e : `!<${e}>`;
  }
  toString(e) {
    const t = this.yaml.explicit ? [`%YAML ${this.yaml.version || "1.2"}`] : [], n = Object.entries(this.tags);
    let i;
    if (e && n.length > 0 && G(e.contents)) {
      const l = {};
      at(e.contents, (o, a) => {
        G(a) && a.tag && (l[a.tag] = !0);
      }), i = Object.keys(l);
    } else
      i = [];
    for (const [l, o] of n)
      l === "!!" && o === "tag:yaml.org,2002:" || (!e || i.some((a) => a.startsWith(o))) && t.push(`%TAG ${l} ${o}`);
    return t.join(`
`);
  }
}
te.defaultYaml = { explicit: !1, version: "1.2" };
te.defaultTags = { "!!": "tag:yaml.org,2002:" };
function vn(s) {
  if (/[\x00-\x19\s,[\]{}]/.test(s)) {
    const t = `Anchor must not contain whitespace or control characters: ${JSON.stringify(s)}`;
    throw new Error(t);
  }
  return !0;
}
function bn(s) {
  const e = /* @__PURE__ */ new Set();
  return at(s, {
    Value(t, n) {
      n.anchor && e.add(n.anchor);
    }
  }), e;
}
function kn(s, e) {
  for (let t = 1; ; ++t) {
    const n = `${s}${t}`;
    if (!e.has(n))
      return n;
  }
}
function kl(s, e) {
  const t = [], n = /* @__PURE__ */ new Map();
  let i = null;
  return {
    onAnchor: (l) => {
      t.push(l), i ?? (i = bn(s));
      const o = kn(e, i);
      return i.add(o), o;
    },
    /**
     * With circular references, the source node is only resolved after all
     * of its child nodes are. This is why anchors are set only after all of
     * the nodes have been created.
     */
    setAnchors: () => {
      for (const l of t) {
        const o = n.get(l);
        if (typeof o == "object" && o.anchor && (U(o.node) || Y(o.node)))
          o.node.anchor = o.anchor;
        else {
          const a = new Error("Failed to resolve repeated object (this should not happen)");
          throw a.source = l, a;
        }
      }
    },
    sourceObjects: n
  };
}
function Ze(s, e, t, n) {
  if (n && typeof n == "object")
    if (Array.isArray(n))
      for (let i = 0, l = n.length; i < l; ++i) {
        const o = n[i], a = Ze(s, n, String(i), o);
        a === void 0 ? delete n[i] : a !== o && (n[i] = a);
      }
    else if (n instanceof Map)
      for (const i of Array.from(n.keys())) {
        const l = n.get(i), o = Ze(s, n, i, l);
        o === void 0 ? n.delete(i) : o !== l && n.set(i, o);
      }
    else if (n instanceof Set)
      for (const i of Array.from(n)) {
        const l = Ze(s, n, i, i);
        l === void 0 ? n.delete(i) : l !== i && (n.delete(i), n.add(l));
      }
    else
      for (const [i, l] of Object.entries(n)) {
        const o = Ze(s, n, i, l);
        o === void 0 ? delete n[i] : o !== l && (n[i] = o);
      }
  return s.call(e, t, n);
}
function ce(s, e, t) {
  if (Array.isArray(s))
    return s.map((n, i) => ce(n, String(i), t));
  if (s && typeof s.toJSON == "function") {
    if (!t || !yn(s))
      return s.toJSON(e, t);
    const n = { aliasCount: 0, count: 1, res: void 0 };
    t.anchors.set(s, n), t.onCreate = (l) => {
      n.res = l, delete t.onCreate;
    };
    const i = s.toJSON(e, t);
    return t.onCreate && t.onCreate(i), i;
  }
  return typeof s == "bigint" && !t?.keep ? Number(s) : s;
}
class xs {
  constructor(e) {
    Object.defineProperty(this, ue, { value: e });
  }
  /** Create a copy of this node.  */
  clone() {
    const e = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    return this.range && (e.range = this.range.slice()), e;
  }
  /** A plain JavaScript representation of this node. */
  toJS(e, { mapAsMap: t, maxAliasCount: n, onAnchor: i, reviver: l } = {}) {
    if (!Jt(e))
      throw new TypeError("A document argument is required");
    const o = {
      anchors: /* @__PURE__ */ new Map(),
      doc: e,
      keep: !0,
      mapAsMap: t === !0,
      mapKeyWarned: !1,
      maxAliasCount: typeof n == "number" ? n : 100
    }, a = ce(this, "", o);
    if (typeof i == "function")
      for (const { count: r, res: f } of o.anchors.values())
        i(f, r);
    return typeof l == "function" ? Ze(l, { "": a }, "", a) : a;
  }
}
class Ms extends xs {
  constructor(e) {
    super(Ts), this.source = e, Object.defineProperty(this, "tag", {
      set() {
        throw new Error("Alias nodes cannot have tags");
      }
    });
  }
  /**
   * Resolve the value of this alias within `doc`, finding the last
   * instance of the `source` anchor before this node.
   */
  resolve(e, t) {
    if (t?.maxAliasCount === 0)
      throw new ReferenceError("Alias resolution is disabled");
    let n;
    t?.aliasResolveCache ? n = t.aliasResolveCache : (n = [], at(e, {
      Node: (l, o) => {
        (ot(o) || yn(o)) && n.push(o);
      }
    }), t && (t.aliasResolveCache = n));
    let i;
    for (const l of n) {
      if (l === this)
        break;
      l.anchor === this.source && (i = l);
    }
    if (i && t) {
      const { anchors: l, doc: o, maxAliasCount: a } = t;
      let r = l.get(i);
      if (r || (ce(i, null, t), r = l.get(i)), r?.res === void 0) {
        const f = "This should not happen: Alias anchor was not resolved?";
        throw new ReferenceError(f);
      }
      if (a >= 0 && (r.count += 1, r.aliasCount === 0 && (r.aliasCount = Rt(o, i, l)), r.count * r.aliasCount > a)) {
        const f = "Excessive alias count indicates a resource exhaustion attack";
        throw new ReferenceError(f);
      }
    }
    return i;
  }
  toJSON(e, t) {
    if (!t)
      return { source: this.source };
    const n = this.resolve(t.doc, t);
    if (!n) {
      const i = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
      throw new ReferenceError(i);
    }
    return t.anchors.get(n).res;
  }
  toString(e, t, n) {
    const i = `*${this.source}`;
    if (e) {
      if (vn(this.source), e.options.verifyAliasOrder && !e.anchors.has(this.source)) {
        const l = `Unresolved alias (the anchor must be set before the alias): ${this.source}`;
        throw new Error(l);
      }
      if (e.implicitKey)
        return `${i} `;
    }
    return i;
  }
}
function Rt(s, e, t) {
  if (ot(e)) {
    const n = e.resolve(s), i = t && n && t.get(n);
    return i ? i.count * i.aliasCount : 0;
  } else if (Y(e)) {
    let n = 0;
    for (const i of e.items) {
      const l = Rt(s, i, t);
      l > n && (n = l);
    }
    return n;
  } else if (Q(e)) {
    const n = Rt(s, e.key, t), i = Rt(s, e.value, t);
    return Math.max(n, i);
  }
  return 1;
}
const wn = (s) => !s || typeof s != "function" && typeof s != "object";
class _ extends xs {
  constructor(e) {
    super(ve), this.value = e;
  }
  toJSON(e, t) {
    return t?.keep ? this.value : ce(this.value, e, t);
  }
  toString() {
    return String(this.value);
  }
}
_.BLOCK_FOLDED = "BLOCK_FOLDED";
_.BLOCK_LITERAL = "BLOCK_LITERAL";
_.PLAIN = "PLAIN";
_.QUOTE_DOUBLE = "QUOTE_DOUBLE";
_.QUOTE_SINGLE = "QUOTE_SINGLE";
const wl = "tag:yaml.org,2002:";
function Sl(s, e, t) {
  if (e) {
    const n = t.filter((l) => l.tag === e), i = n.find((l) => !l.format) ?? n[0];
    if (!i)
      throw new Error(`Tag ${e} not found`);
    return i;
  }
  return t.find((n) => n.identify?.(s) && !n.format);
}
function Nt(s, e, t) {
  if (Jt(s) && (s = s.contents), G(s))
    return s;
  if (Q(s)) {
    const h = t.schema[Oe].createNode?.(t.schema, null, t);
    return h.items.push(s), h;
  }
  (s instanceof String || s instanceof Number || s instanceof Boolean || typeof BigInt < "u" && s instanceof BigInt) && (s = s.valueOf());
  const { aliasDuplicateObjects: n, onAnchor: i, onTagObj: l, schema: o, sourceObjects: a } = t;
  let r;
  if (n && s && typeof s == "object") {
    if (r = a.get(s), r)
      return r.anchor ?? (r.anchor = i(s)), new Ms(r.anchor);
    r = { anchor: null, node: null }, a.set(s, r);
  }
  e?.startsWith("!!") && (e = wl + e.slice(2));
  let f = Sl(s, e, o.tags);
  if (!f) {
    if (s && typeof s.toJSON == "function" && (s = s.toJSON()), !s || typeof s != "object") {
      const h = new _(s);
      return r && (r.node = h), h;
    }
    f = s instanceof Map ? o[Oe] : Symbol.iterator in Object(s) ? o[lt] : o[Oe];
  }
  l && (l(f), delete t.onTagObj);
  const k = f?.createNode ? f.createNode(t.schema, s, t) : typeof f?.nodeClass?.from == "function" ? f.nodeClass.from(t.schema, s, t) : new _(s);
  return e ? k.tag = e : f.default || (k.tag = f.tag), r && (r.node = k), k;
}
function Ft(s, e, t) {
  let n = t;
  for (let i = e.length - 1; i >= 0; --i) {
    const l = e[i];
    if (typeof l == "number" && Number.isInteger(l) && l >= 0) {
      const o = [];
      o[l] = n, n = o;
    } else
      n = /* @__PURE__ */ new Map([[l, n]]);
  }
  return Nt(n, void 0, {
    aliasDuplicateObjects: !1,
    keepUndefined: !1,
    onAnchor: () => {
      throw new Error("This should not happen, please report a bug.");
    },
    schema: s,
    sourceObjects: /* @__PURE__ */ new Map()
  });
}
const yt = (s) => s == null || typeof s == "object" && !!s[Symbol.iterator]().next().done;
class Sn extends xs {
  constructor(e, t) {
    super(e), Object.defineProperty(this, "schema", {
      value: t,
      configurable: !0,
      enumerable: !1,
      writable: !0
    });
  }
  /**
   * Create a copy of this collection.
   *
   * @param schema - If defined, overwrites the original's schema
   */
  clone(e) {
    const t = Object.create(Object.getPrototypeOf(this), Object.getOwnPropertyDescriptors(this));
    return e && (t.schema = e), t.items = t.items.map((n) => G(n) || Q(n) ? n.clone(e) : n), this.range && (t.range = this.range.slice()), t;
  }
  /**
   * Adds a value to the collection. For `!!map` and `!!omap` the value must
   * be a Pair instance or a `{ key, value }` object, which may not have a key
   * that already exists in the map.
   */
  addIn(e, t) {
    if (yt(e))
      this.add(t);
    else {
      const [n, ...i] = e, l = this.get(n, !0);
      if (Y(l))
        l.addIn(i, t);
      else if (l === void 0 && this.schema)
        this.set(n, Ft(this.schema, i, t));
      else
        throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`);
    }
  }
  /**
   * Removes a value from the collection.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(e) {
    const [t, ...n] = e;
    if (n.length === 0)
      return this.delete(t);
    const i = this.get(t, !0);
    if (Y(i))
      return i.deleteIn(n);
    throw new Error(`Expected YAML collection at ${t}. Remaining path: ${n}`);
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(e, t) {
    const [n, ...i] = e, l = this.get(n, !0);
    return i.length === 0 ? !t && U(l) ? l.value : l : Y(l) ? l.getIn(i, t) : void 0;
  }
  hasAllNullValues(e) {
    return this.items.every((t) => {
      if (!Q(t))
        return !1;
      const n = t.value;
      return n == null || e && U(n) && n.value == null && !n.commentBefore && !n.comment && !n.tag;
    });
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   */
  hasIn(e) {
    const [t, ...n] = e;
    if (n.length === 0)
      return this.has(t);
    const i = this.get(t, !0);
    return Y(i) ? i.hasIn(n) : !1;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(e, t) {
    const [n, ...i] = e;
    if (i.length === 0)
      this.set(n, t);
    else {
      const l = this.get(n, !0);
      if (Y(l))
        l.setIn(i, t);
      else if (l === void 0 && this.schema)
        this.set(n, Ft(this.schema, i, t));
      else
        throw new Error(`Expected YAML collection at ${n}. Remaining path: ${i}`);
    }
  }
}
const Nl = (s) => s.replace(/^(?!$)(?: $)?/gm, "#");
function ke(s, e) {
  return /^\n+$/.test(s) ? s.substring(1) : e ? s.replace(/^(?! *$)/gm, e) : s;
}
const qe = (s, e, t) => s.endsWith(`
`) ? ke(t, e) : t.includes(`
`) ? `
` + ke(t, e) : (s.endsWith(" ") ? "" : " ") + t, Nn = "flow", As = "block", qt = "quoted";
function Yt(s, e, t = "flow", { indentAtStart: n, lineWidth: i = 80, minContentWidth: l = 20, onFold: o, onOverflow: a } = {}) {
  if (!i || i < 0)
    return s;
  i < l && (l = 0);
  const r = Math.max(1 + l, 1 + i - e.length);
  if (s.length <= r)
    return s;
  const f = [], k = {};
  let h = i - e.length;
  typeof n == "number" && (n > i - Math.max(2, l) ? f.push(0) : h = i - n);
  let g, m, v = !1, d = -1, b = -1, $ = -1;
  t === As && (d = sn(s, d, e.length), d !== -1 && (h = d + r));
  for (let L; L = s[d += 1]; ) {
    if (t === qt && L === "\\") {
      switch (b = d, s[d + 1]) {
        case "x":
          d += 3;
          break;
        case "u":
          d += 5;
          break;
        case "U":
          d += 9;
          break;
        default:
          d += 1;
      }
      $ = d;
    }
    if (L === `
`)
      t === As && (d = sn(s, d, e.length)), h = d + e.length + r, g = void 0;
    else {
      if (L === " " && m && m !== " " && m !== `
` && m !== "	") {
        const T = s[d + 1];
        T && T !== " " && T !== `
` && T !== "	" && (g = d);
      }
      if (d >= h)
        if (g)
          f.push(g), h = g + r, g = void 0;
        else if (t === qt) {
          for (; m === " " || m === "	"; )
            m = L, L = s[d += 1], v = !0;
          const T = d > $ + 1 ? d - 2 : b - 1;
          if (k[T])
            return s;
          f.push(T), k[T] = !0, h = T + r, g = void 0;
        } else
          v = !0;
    }
    m = L;
  }
  if (v && a && a(), f.length === 0)
    return s;
  o && o();
  let O = s.slice(0, f[0]);
  for (let L = 0; L < f.length; ++L) {
    const T = f[L], M = f[L + 1] || s.length;
    T === 0 ? O = `
${e}${s.slice(0, M)}` : (t === qt && k[T] && (O += `${s[T]}\\`), O += `
${e}${s.slice(T + 1, M)}`);
  }
  return O;
}
function sn(s, e, t) {
  let n = e, i = e + 1, l = s[i];
  for (; l === " " || l === "	"; )
    if (e < i + t)
      l = s[++e];
    else {
      do
        l = s[++e];
      while (l && l !== `
`);
      n = e, i = e + 1, l = s[i];
    }
  return n;
}
const Gt = (s, e) => ({
  indentAtStart: e ? s.indent.length : s.indentAtStart,
  lineWidth: s.options.lineWidth,
  minContentWidth: s.options.minContentWidth
}), Qt = (s) => /^(%|---|\.\.\.)/m.test(s);
function Cl(s, e, t) {
  if (!e || e < 0)
    return !1;
  const n = e - t, i = s.length;
  if (i <= n)
    return !1;
  for (let l = 0, o = 0; l < i; ++l)
    if (s[l] === `
`) {
      if (l - o > n)
        return !0;
      if (o = l + 1, i - o <= n)
        return !1;
    }
  return !0;
}
function wt(s, e) {
  const t = JSON.stringify(s);
  if (e.options.doubleQuotedAsJSON)
    return t;
  const { implicitKey: n } = e, i = e.options.doubleQuotedMinMultiLineLength, l = e.indent || (Qt(s) ? "  " : "");
  let o = "", a = 0;
  for (let r = 0, f = t[r]; f; f = t[++r])
    if (f === " " && t[r + 1] === "\\" && t[r + 2] === "n" && (o += t.slice(a, r) + "\\ ", r += 1, a = r, f = "\\"), f === "\\")
      switch (t[r + 1]) {
        case "u":
          {
            o += t.slice(a, r);
            const k = t.substr(r + 2, 4);
            switch (k) {
              case "0000":
                o += "\\0";
                break;
              case "0007":
                o += "\\a";
                break;
              case "000b":
                o += "\\v";
                break;
              case "001b":
                o += "\\e";
                break;
              case "0085":
                o += "\\N";
                break;
              case "00a0":
                o += "\\_";
                break;
              case "2028":
                o += "\\L";
                break;
              case "2029":
                o += "\\P";
                break;
              default:
                k.substr(0, 2) === "00" ? o += "\\x" + k.substr(2) : o += t.substr(r, 6);
            }
            r += 5, a = r + 1;
          }
          break;
        case "n":
          if (n || t[r + 2] === '"' || t.length < i)
            r += 1;
          else {
            for (o += t.slice(a, r) + `

`; t[r + 2] === "\\" && t[r + 3] === "n" && t[r + 4] !== '"'; )
              o += `
`, r += 2;
            o += l, t[r + 2] === " " && (o += "\\"), r += 1, a = r + 1;
          }
          break;
        default:
          r += 1;
      }
  return o = a ? o + t.slice(a) : t, n ? o : Yt(o, l, qt, Gt(e, !1));
}
function $s(s, e) {
  if (e.options.singleQuote === !1 || e.implicitKey && s.includes(`
`) || /[ \t]\n|\n[ \t]/.test(s))
    return wt(s, e);
  const t = e.indent || (Qt(s) ? "  " : ""), n = "'" + s.replace(/'/g, "''").replace(/\n+/g, `$&
${t}`) + "'";
  return e.implicitKey ? n : Yt(n, t, Nn, Gt(e, !1));
}
function et(s, e) {
  const { singleQuote: t } = e.options;
  let n;
  if (t === !1)
    n = wt;
  else {
    const i = s.includes('"'), l = s.includes("'");
    i && !l ? n = $s : l && !i ? n = wt : n = t ? $s : wt;
  }
  return n(s, e);
}
let Is;
try {
  Is = new RegExp(`(^|(?<!
))
+(?!
|$)`, "g");
} catch {
  Is = /\n+(?!\n|$)/g;
}
function Vt({ comment: s, type: e, value: t }, n, i, l) {
  const { blockQuote: o, commentString: a, lineWidth: r } = n.options;
  if (!o || /\n[\t ]+$/.test(t))
    return et(t, n);
  const f = n.indent || (n.forceBlockIndent || Qt(t) ? "  " : ""), k = o === "literal" ? !0 : o === "folded" || e === _.BLOCK_FOLDED ? !1 : e === _.BLOCK_LITERAL ? !0 : !Cl(t, r, f.length);
  if (!t)
    return k ? `|
` : `>
`;
  let h, g;
  for (g = t.length; g > 0; --g) {
    const M = t[g - 1];
    if (M !== `
` && M !== "	" && M !== " ")
      break;
  }
  let m = t.substring(g);
  const v = m.indexOf(`
`);
  v === -1 ? h = "-" : t === m || v !== m.length - 1 ? (h = "+", l && l()) : h = "", m && (t = t.slice(0, -m.length), m[m.length - 1] === `
` && (m = m.slice(0, -1)), m = m.replace(Is, `$&${f}`));
  let d = !1, b, $ = -1;
  for (b = 0; b < t.length; ++b) {
    const M = t[b];
    if (M === " ")
      d = !0;
    else if (M === `
`)
      $ = b;
    else
      break;
  }
  let O = t.substring(0, $ < b ? $ + 1 : b);
  O && (t = t.substring(O.length), O = O.replace(/\n+/g, `$&${f}`));
  let T = (d ? f ? "2" : "1" : "") + h;
  if (s && (T += " " + a(s.replace(/ ?[\r\n]+/g, " ")), i && i()), !k) {
    const M = t.replace(/\n+/g, `
$&`).replace(/(?:^|\n)([\t ].*)(?:([\n\t ]*)\n(?![\n\t ]))?/g, "$1$2").replace(/\n+/g, `$&${f}`);
    let x = !1;
    const R = Gt(n, !0);
    o !== "folded" && e !== _.BLOCK_FOLDED && (R.onOverflow = () => {
      x = !0;
    });
    const I = Yt(`${O}${M}${m}`, f, As, R);
    if (!x)
      return `>${T}
${f}${I}`;
  }
  return t = t.replace(/\n+/g, `$&${f}`), `|${T}
${f}${O}${t}${m}`;
}
function Al(s, e, t, n) {
  const { type: i, value: l } = s, { actualString: o, implicitKey: a, indent: r, indentStep: f, inFlow: k } = e;
  if (a && l.includes(`
`) || k && /[[\]{},]/.test(l))
    return et(l, e);
  if (/^[\n\t ,[\]{}#&*!|>'"%@`]|^[?-]$|^[?-][ \t]|[\n:][ \t]|[ \t]\n|[\n\t ]#|[\n\t :]$/.test(l))
    return a || k || !l.includes(`
`) ? et(l, e) : Vt(s, e, t, n);
  if (!a && !k && i !== _.PLAIN && l.includes(`
`))
    return Vt(s, e, t, n);
  if (Qt(l)) {
    if (r === "")
      return e.forceBlockIndent = !0, Vt(s, e, t, n);
    if (a && r === f)
      return et(l, e);
  }
  const h = l.replace(/\n+/g, `$&
${r}`);
  if (o) {
    const g = (d) => d.default && d.tag !== "tag:yaml.org,2002:str" && d.test?.test(h), { compat: m, tags: v } = e.doc.schema;
    if (v.some(g) || m?.some(g))
      return et(l, e);
  }
  return a ? h : Yt(h, r, Nn, Gt(e, !1));
}
function _s(s, e, t, n) {
  const { implicitKey: i, inFlow: l } = e, o = typeof s.value == "string" ? s : Object.assign({}, s, { value: String(s.value) });
  let { type: a } = s;
  a !== _.QUOTE_DOUBLE && /[\x00-\x08\x0b-\x1f\x7f-\x9f\u{D800}-\u{DFFF}]/u.test(o.value) && (a = _.QUOTE_DOUBLE);
  const r = (k) => {
    switch (k) {
      case _.BLOCK_FOLDED:
      case _.BLOCK_LITERAL:
        return i || l ? et(o.value, e) : Vt(o, e, t, n);
      case _.QUOTE_DOUBLE:
        return wt(o.value, e);
      case _.QUOTE_SINGLE:
        return $s(o.value, e);
      case _.PLAIN:
        return Al(o, e, t, n);
      default:
        return null;
    }
  };
  let f = r(a);
  if (f === null) {
    const { defaultKeyType: k, defaultStringType: h } = e.options, g = i && k || h;
    if (f = r(g), f === null)
      throw new Error(`Unsupported default string type ${g}`);
  }
  return f;
}
function Cn(s, e) {
  const t = Object.assign({
    blockQuote: !0,
    commentString: Nl,
    defaultKeyType: null,
    defaultStringType: "PLAIN",
    directives: null,
    doubleQuotedAsJSON: !1,
    doubleQuotedMinMultiLineLength: 40,
    falseStr: "false",
    flowCollectionPadding: !0,
    indentSeq: !0,
    lineWidth: 80,
    minContentWidth: 20,
    nullStr: "null",
    simpleKeys: !1,
    singleQuote: null,
    trailingComma: !1,
    trueStr: "true",
    verifyAliasOrder: !0
  }, s.schema.toStringOptions, e);
  let n;
  switch (t.collectionStyle) {
    case "block":
      n = !1;
      break;
    case "flow":
      n = !0;
      break;
    default:
      n = null;
  }
  return {
    anchors: /* @__PURE__ */ new Set(),
    doc: s,
    flowCollectionPadding: t.flowCollectionPadding ? " " : "",
    indent: "",
    indentStep: typeof t.indent == "number" ? " ".repeat(t.indent) : "  ",
    inFlow: n,
    options: t
  };
}
function $l(s, e) {
  if (e.tag) {
    const i = s.filter((l) => l.tag === e.tag);
    if (i.length > 0)
      return i.find((l) => l.format === e.format) ?? i[0];
  }
  let t, n;
  if (U(e)) {
    n = e.value;
    let i = s.filter((l) => l.identify?.(n));
    if (i.length > 1) {
      const l = i.filter((o) => o.test);
      l.length > 0 && (i = l);
    }
    t = i.find((l) => l.format === e.format) ?? i.find((l) => !l.format);
  } else
    n = e, t = s.find((i) => i.nodeClass && n instanceof i.nodeClass);
  if (!t) {
    const i = n?.constructor?.name ?? (n === null ? "null" : typeof n);
    throw new Error(`Tag not resolved for ${i} value`);
  }
  return t;
}
function Il(s, e, { anchors: t, doc: n }) {
  if (!n.directives)
    return "";
  const i = [], l = (U(s) || Y(s)) && s.anchor;
  l && vn(l) && (t.add(l), i.push(`&${l}`));
  const o = s.tag ?? (e.default ? null : e.tag);
  return o && i.push(n.directives.tagString(o)), i.join(" ");
}
function nt(s, e, t, n) {
  if (Q(s))
    return s.toString(e, t, n);
  if (ot(s)) {
    if (e.doc.directives)
      return s.toString(e);
    if (e.resolvedAliases?.has(s))
      throw new TypeError("Cannot stringify circular structure without alias nodes");
    e.resolvedAliases ? e.resolvedAliases.add(s) : e.resolvedAliases = /* @__PURE__ */ new Set([s]), s = s.resolve(e.doc);
  }
  let i;
  const l = G(s) ? s : e.doc.createNode(s, { onTagObj: (r) => i = r });
  i ?? (i = $l(e.doc.schema.tags, l));
  const o = Il(l, i, e);
  o.length > 0 && (e.indentAtStart = (e.indentAtStart ?? 0) + o.length + 1);
  const a = typeof i.stringify == "function" ? i.stringify(l, e, t, n) : U(l) ? _s(l, e, t, n) : l.toString(e, t, n);
  return o ? U(l) || a[0] === "{" || a[0] === "[" ? `${o} ${a}` : `${o}
${e.indent}${a}` : a;
}
function Ol({ key: s, value: e }, t, n, i) {
  const { allNullValues: l, doc: o, indent: a, indentStep: r, options: { commentString: f, indentSeq: k, simpleKeys: h } } = t;
  let g = G(s) && s.comment || null;
  if (h) {
    if (g)
      throw new Error("With simple keys, key nodes cannot have comments");
    if (Y(s) || !G(s) && typeof s == "object") {
      const R = "With simple keys, collection cannot be used as a key value";
      throw new Error(R);
    }
  }
  let m = !h && (!s || g && e == null && !t.inFlow || Y(s) || (U(s) ? s.type === _.BLOCK_FOLDED || s.type === _.BLOCK_LITERAL : typeof s == "object"));
  t = Object.assign({}, t, {
    allNullValues: !1,
    implicitKey: !m && (h || !l),
    indent: a + r
  });
  let v = !1, d = !1, b = nt(s, t, () => v = !0, () => d = !0);
  if (!m && !t.inFlow && b.length > 1024) {
    if (h)
      throw new Error("With simple keys, single line scalar must not span more than 1024 characters");
    m = !0;
  }
  if (t.inFlow) {
    if (l || e == null)
      return v && n && n(), b === "" ? "?" : m ? `? ${b}` : b;
  } else if (l && !h || e == null && m)
    return b = `? ${b}`, g && !v ? b += qe(b, t.indent, f(g)) : d && i && i(), b;
  v && (g = null), m ? (g && (b += qe(b, t.indent, f(g))), b = `? ${b}
${a}:`) : (b = `${b}:`, g && (b += qe(b, t.indent, f(g))));
  let $, O, L;
  G(e) ? ($ = !!e.spaceBefore, O = e.commentBefore, L = e.comment) : ($ = !1, O = null, L = null, e && typeof e == "object" && (e = o.createNode(e))), t.implicitKey = !1, !m && !g && U(e) && (t.indentAtStart = b.length + 1), d = !1, !k && r.length >= 2 && !t.inFlow && !m && $t(e) && !e.flow && !e.tag && !e.anchor && (t.indent = t.indent.substring(2));
  let T = !1;
  const M = nt(e, t, () => T = !0, () => d = !0);
  let x = " ";
  if (g || $ || O) {
    if (x = $ ? `
` : "", O) {
      const R = f(O);
      x += `
${ke(R, t.indent)}`;
    }
    M === "" && !t.inFlow ? x === `
` && L && (x = `

`) : x += `
${t.indent}`;
  } else if (!m && Y(e)) {
    const R = M[0], I = M.indexOf(`
`), V = I !== -1, ie = t.inFlow ?? e.flow ?? e.items.length === 0;
    if (V || !ie) {
      let ye = !1;
      if (V && (R === "&" || R === "!")) {
        let A = M.indexOf(" ");
        R === "&" && A !== -1 && A < I && M[A + 1] === "!" && (A = M.indexOf(" ", A + 1)), (A === -1 || I < A) && (ye = !0);
      }
      ye || (x = `
${t.indent}`);
    }
  } else (M === "" || M[0] === `
`) && (x = "");
  return b += x + M, t.inFlow ? T && n && n() : L && !T ? b += qe(b, t.indent, f(L)) : d && i && i(), b;
}
function An(s, e) {
  (s === "debug" || s === "warn") && console.warn(e);
}
const Bt = "<<", we = {
  identify: (s) => s === Bt || typeof s == "symbol" && s.description === Bt,
  default: "key",
  tag: "tag:yaml.org,2002:merge",
  test: /^<<$/,
  resolve: () => Object.assign(new _(Symbol(Bt)), {
    addToJSMap: $n
  }),
  stringify: () => Bt
}, Ll = (s, e) => (we.identify(e) || U(e) && (!e.type || e.type === _.PLAIN) && we.identify(e.value)) && s?.doc.schema.tags.some((t) => t.tag === we.tag && t.default);
function $n(s, e, t) {
  const n = In(s, t);
  if ($t(n))
    for (const i of n.items)
      vs(s, e, i);
  else if (Array.isArray(n))
    for (const i of n)
      vs(s, e, i);
  else
    vs(s, e, n);
}
function vs(s, e, t) {
  const n = In(s, t);
  if (!At(n))
    throw new Error("Merge sources must be maps or map aliases");
  const i = n.toJSON(null, s, Map);
  for (const [l, o] of i)
    e instanceof Map ? e.has(l) || e.set(l, o) : e instanceof Set ? e.add(l) : Object.prototype.hasOwnProperty.call(e, l) || Object.defineProperty(e, l, {
      value: o,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  return e;
}
function In(s, e) {
  return s && ot(e) ? e.resolve(s.doc, s) : e;
}
function On(s, e, { key: t, value: n }) {
  if (G(t) && t.addToJSMap)
    t.addToJSMap(s, e, n);
  else if (Ll(s, t))
    $n(s, e, n);
  else {
    const i = ce(t, "", s);
    if (e instanceof Map)
      e.set(i, ce(n, i, s));
    else if (e instanceof Set)
      e.add(i);
    else {
      const l = El(t, i, s), o = ce(n, l, s);
      l in e ? Object.defineProperty(e, l, {
        value: o,
        writable: !0,
        enumerable: !0,
        configurable: !0
      }) : e[l] = o;
    }
  }
  return e;
}
function El(s, e, t) {
  if (e === null)
    return "";
  if (typeof e != "object")
    return String(e);
  if (G(s) && t?.doc) {
    const n = Cn(t.doc, {});
    n.anchors = /* @__PURE__ */ new Set();
    for (const l of t.anchors.keys())
      n.anchors.add(l.anchor);
    n.inFlow = !0, n.inStringifyKey = !0;
    const i = s.toString(n);
    if (!t.mapKeyWarned) {
      let l = JSON.stringify(i);
      l.length > 40 && (l = l.substring(0, 36) + '..."'), An(t.doc.options.logLevel, `Keys with collection values will be stringified due to JS Object restrictions: ${l}. Set mapAsMap: true to use object keys.`), t.mapKeyWarned = !0;
    }
    return i;
  }
  return JSON.stringify(e);
}
function Bs(s, e, t) {
  const n = Nt(s, void 0, t), i = Nt(e, void 0, t);
  return new se(n, i);
}
class se {
  constructor(e, t = null) {
    Object.defineProperty(this, ue, { value: gn }), this.key = e, this.value = t;
  }
  clone(e) {
    let { key: t, value: n } = this;
    return G(t) && (t = t.clone(e)), G(n) && (n = n.clone(e)), new se(t, n);
  }
  toJSON(e, t) {
    const n = t?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    return On(t, n, this);
  }
  toString(e, t, n) {
    return e?.doc ? Ol(this, e, t, n) : JSON.stringify(this);
  }
}
function Ln(s, e, t) {
  return (e.inFlow ?? s.flow ? xl : Tl)(s, e, t);
}
function Tl({ comment: s, items: e }, t, { blockItemPrefix: n, flowChars: i, itemIndent: l, onChompKeep: o, onComment: a }) {
  const { indent: r, options: { commentString: f } } = t, k = Object.assign({}, t, { indent: l, type: null });
  let h = !1;
  const g = [];
  for (let v = 0; v < e.length; ++v) {
    const d = e[v];
    let b = null;
    if (G(d))
      !h && d.spaceBefore && g.push(""), zt(t, g, d.commentBefore, h), d.comment && (b = d.comment);
    else if (Q(d)) {
      const O = G(d.key) ? d.key : null;
      O && (!h && O.spaceBefore && g.push(""), zt(t, g, O.commentBefore, h));
    }
    h = !1;
    let $ = nt(d, k, () => b = null, () => h = !0);
    b && ($ += qe($, l, f(b))), h && b && (h = !1), g.push(n + $);
  }
  let m;
  if (g.length === 0)
    m = i.start + i.end;
  else {
    m = g[0];
    for (let v = 1; v < g.length; ++v) {
      const d = g[v];
      m += d ? `
${r}${d}` : `
`;
    }
  }
  return s ? (m += `
` + ke(f(s), r), a && a()) : h && o && o(), m;
}
function xl({ items: s }, e, { flowChars: t, itemIndent: n }) {
  const { indent: i, indentStep: l, flowCollectionPadding: o, options: { commentString: a } } = e;
  n += l;
  const r = Object.assign({}, e, {
    indent: n,
    inFlow: !0,
    type: null
  });
  let f = !1, k = 0;
  const h = [];
  for (let v = 0; v < s.length; ++v) {
    const d = s[v];
    let b = null;
    if (G(d))
      d.spaceBefore && h.push(""), zt(e, h, d.commentBefore, !1), d.comment && (b = d.comment);
    else if (Q(d)) {
      const O = G(d.key) ? d.key : null;
      O && (O.spaceBefore && h.push(""), zt(e, h, O.commentBefore, !1), O.comment && (f = !0));
      const L = G(d.value) ? d.value : null;
      L ? (L.comment && (b = L.comment), L.commentBefore && (f = !0)) : d.value == null && O?.comment && (b = O.comment);
    }
    b && (f = !0);
    let $ = nt(d, r, () => b = null);
    f || (f = h.length > k || $.includes(`
`)), v < s.length - 1 ? $ += "," : e.options.trailingComma && (e.options.lineWidth > 0 && (f || (f = h.reduce((O, L) => O + L.length + 2, 2) + ($.length + 2) > e.options.lineWidth)), f && ($ += ",")), b && ($ += qe($, n, a(b))), h.push($), k = h.length;
  }
  const { start: g, end: m } = t;
  if (h.length === 0)
    return g + m;
  if (!f) {
    const v = h.reduce((d, b) => d + b.length + 2, 2);
    f = e.options.lineWidth > 0 && v > e.options.lineWidth;
  }
  if (f) {
    let v = g;
    for (const d of h)
      v += d ? `
${l}${i}${d}` : `
`;
    return `${v}
${i}${m}`;
  } else
    return `${g}${o}${h.join(" ")}${o}${m}`;
}
function zt({ indent: s, options: { commentString: e } }, t, n, i) {
  if (n && i && (n = n.replace(/^\n+/, "")), n) {
    const l = ke(e(n), s);
    t.push(l.trimStart());
  }
}
function Ve(s, e) {
  const t = U(e) ? e.value : e;
  for (const n of s)
    if (Q(n) && (n.key === e || n.key === t || U(n.key) && n.key.value === t))
      return n;
}
class re extends Sn {
  static get tagName() {
    return "tag:yaml.org,2002:map";
  }
  constructor(e) {
    super(Oe, e), this.items = [];
  }
  /**
   * A generic collection parsing method that can be extended
   * to other node classes that inherit from YAMLMap
   */
  static from(e, t, n) {
    const { keepUndefined: i, replacer: l } = n, o = new this(e), a = (r, f) => {
      if (typeof l == "function")
        f = l.call(t, r, f);
      else if (Array.isArray(l) && !l.includes(r))
        return;
      (f !== void 0 || i) && o.items.push(Bs(r, f, n));
    };
    if (t instanceof Map)
      for (const [r, f] of t)
        a(r, f);
    else if (t && typeof t == "object")
      for (const r of Object.keys(t))
        a(r, t[r]);
    return typeof e.sortMapEntries == "function" && o.items.sort(e.sortMapEntries), o;
  }
  /**
   * Adds a value to the collection.
   *
   * @param overwrite - If not set `true`, using a key that is already in the
   *   collection will throw. Otherwise, overwrites the previous value.
   */
  add(e, t) {
    let n;
    Q(e) ? n = e : !e || typeof e != "object" || !("key" in e) ? n = new se(e, e?.value) : n = new se(e.key, e.value);
    const i = Ve(this.items, n.key), l = this.schema?.sortMapEntries;
    if (i) {
      if (!t)
        throw new Error(`Key ${n.key} already set`);
      U(i.value) && wn(n.value) ? i.value.value = n.value : i.value = n.value;
    } else if (l) {
      const o = this.items.findIndex((a) => l(n, a) < 0);
      o === -1 ? this.items.push(n) : this.items.splice(o, 0, n);
    } else
      this.items.push(n);
  }
  delete(e) {
    const t = Ve(this.items, e);
    return t ? this.items.splice(this.items.indexOf(t), 1).length > 0 : !1;
  }
  get(e, t) {
    const i = Ve(this.items, e)?.value;
    return (!t && U(i) ? i.value : i) ?? void 0;
  }
  has(e) {
    return !!Ve(this.items, e);
  }
  set(e, t) {
    this.add(new se(e, t), !0);
  }
  /**
   * @param ctx - Conversion context, originally set in Document#toJS()
   * @param {Class} Type - If set, forces the returned collection type
   * @returns Instance of Type, Map, or Object
   */
  toJSON(e, t, n) {
    const i = n ? new n() : t?.mapAsMap ? /* @__PURE__ */ new Map() : {};
    t?.onCreate && t.onCreate(i);
    for (const l of this.items)
      On(t, i, l);
    return i;
  }
  toString(e, t, n) {
    if (!e)
      return JSON.stringify(this);
    for (const i of this.items)
      if (!Q(i))
        throw new Error(`Map items must all be pairs; found ${JSON.stringify(i)} instead`);
    return !e.allNullValues && this.hasAllNullValues(!1) && (e = Object.assign({}, e, { allNullValues: !0 })), Ln(this, e, {
      blockItemPrefix: "",
      flowChars: { start: "{", end: "}" },
      itemIndent: e.indent || "",
      onChompKeep: n,
      onComment: t
    });
  }
}
const rt = {
  collection: "map",
  default: !0,
  nodeClass: re,
  tag: "tag:yaml.org,2002:map",
  resolve(s, e) {
    return At(s) || e("Expected a mapping for this tag"), s;
  },
  createNode: (s, e, t) => re.from(s, e, t)
};
class Ue extends Sn {
  static get tagName() {
    return "tag:yaml.org,2002:seq";
  }
  constructor(e) {
    super(lt, e), this.items = [];
  }
  add(e) {
    this.items.push(e);
  }
  /**
   * Removes a value from the collection.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   *
   * @returns `true` if the item was found and removed.
   */
  delete(e) {
    const t = Dt(e);
    return typeof t != "number" ? !1 : this.items.splice(t, 1).length > 0;
  }
  get(e, t) {
    const n = Dt(e);
    if (typeof n != "number")
      return;
    const i = this.items[n];
    return !t && U(i) ? i.value : i;
  }
  /**
   * Checks if the collection includes a value with the key `key`.
   *
   * `key` must contain a representation of an integer for this to succeed.
   * It may be wrapped in a `Scalar`.
   */
  has(e) {
    const t = Dt(e);
    return typeof t == "number" && t < this.items.length;
  }
  /**
   * Sets a value in this collection. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   *
   * If `key` does not contain a representation of an integer, this will throw.
   * It may be wrapped in a `Scalar`.
   */
  set(e, t) {
    const n = Dt(e);
    if (typeof n != "number")
      throw new Error(`Expected a valid index, not ${e}.`);
    const i = this.items[n];
    U(i) && wn(t) ? i.value = t : this.items[n] = t;
  }
  toJSON(e, t) {
    const n = [];
    t?.onCreate && t.onCreate(n);
    let i = 0;
    for (const l of this.items)
      n.push(ce(l, String(i++), t));
    return n;
  }
  toString(e, t, n) {
    return e ? Ln(this, e, {
      blockItemPrefix: "- ",
      flowChars: { start: "[", end: "]" },
      itemIndent: (e.indent || "") + "  ",
      onChompKeep: n,
      onComment: t
    }) : JSON.stringify(this);
  }
  static from(e, t, n) {
    const { replacer: i } = n, l = new this(e);
    if (t && Symbol.iterator in Object(t)) {
      let o = 0;
      for (let a of t) {
        if (typeof i == "function") {
          const r = t instanceof Set ? a : String(o++);
          a = i.call(t, r, a);
        }
        l.items.push(Nt(a, void 0, n));
      }
    }
    return l;
  }
}
function Dt(s) {
  let e = U(s) ? s.value : s;
  return e && typeof e == "string" && (e = Number(e)), typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : null;
}
const ct = {
  collection: "seq",
  default: !0,
  nodeClass: Ue,
  tag: "tag:yaml.org,2002:seq",
  resolve(s, e) {
    return $t(s) || e("Expected a sequence for this tag"), s;
  },
  createNode: (s, e, t) => Ue.from(s, e, t)
}, Wt = {
  identify: (s) => typeof s == "string",
  default: !0,
  tag: "tag:yaml.org,2002:str",
  resolve: (s) => s,
  stringify(s, e, t, n) {
    return e = Object.assign({ actualString: !0 }, e), _s(s, e, t, n);
  }
}, Xt = {
  identify: (s) => s == null,
  createNode: () => new _(null),
  default: !0,
  tag: "tag:yaml.org,2002:null",
  test: /^(?:~|[Nn]ull|NULL)?$/,
  resolve: () => new _(null),
  stringify: ({ source: s }, e) => typeof s == "string" && Xt.test.test(s) ? s : e.options.nullStr
}, Ds = {
  identify: (s) => typeof s == "boolean",
  default: !0,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:[Tt]rue|TRUE|[Ff]alse|FALSE)$/,
  resolve: (s) => new _(s[0] === "t" || s[0] === "T"),
  stringify({ source: s, value: e }, t) {
    if (s && Ds.test.test(s)) {
      const n = s[0] === "t" || s[0] === "T";
      if (e === n)
        return s;
    }
    return e ? t.options.trueStr : t.options.falseStr;
  }
};
function ge({ format: s, minFractionDigits: e, tag: t, value: n }) {
  if (typeof n == "bigint")
    return String(n);
  const i = typeof n == "number" ? n : Number(n);
  if (!isFinite(i))
    return isNaN(i) ? ".nan" : i < 0 ? "-.inf" : ".inf";
  let l = Object.is(n, -0) ? "-0" : JSON.stringify(n);
  if (!s && e && (!t || t === "tag:yaml.org,2002:float") && /^-?\d/.test(l) && !l.includes("e")) {
    let o = l.indexOf(".");
    o < 0 && (o = l.length, l += ".");
    let a = e - (l.length - o - 1);
    for (; a-- > 0; )
      l += "0";
  }
  return l;
}
const En = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (s) => s.slice(-3).toLowerCase() === "nan" ? NaN : s[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: ge
}, Tn = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)[eE][-+]?[0-9]+$/,
  resolve: (s) => parseFloat(s),
  stringify(s) {
    const e = Number(s.value);
    return isFinite(e) ? e.toExponential() : ge(s);
  }
}, xn = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:\.[0-9]+|[0-9]+\.[0-9]*)$/,
  resolve(s) {
    const e = new _(parseFloat(s)), t = s.indexOf(".");
    return t !== -1 && s[s.length - 1] === "0" && (e.minFractionDigits = s.length - t - 1), e;
  },
  stringify: ge
}, Zt = (s) => typeof s == "bigint" || Number.isInteger(s), Ps = (s, e, t, { intAsBigInt: n }) => n ? BigInt(s) : parseInt(s.substring(e), t);
function Mn(s, e, t) {
  const { value: n } = s;
  return Zt(n) && n >= 0 ? t + n.toString(e) : ge(s);
}
const _n = {
  identify: (s) => Zt(s) && s >= 0,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^0o[0-7]+$/,
  resolve: (s, e, t) => Ps(s, 2, 8, t),
  stringify: (s) => Mn(s, 8, "0o")
}, Bn = {
  identify: Zt,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9]+$/,
  resolve: (s, e, t) => Ps(s, 0, 10, t),
  stringify: ge
}, Dn = {
  identify: (s) => Zt(s) && s >= 0,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^0x[0-9a-fA-F]+$/,
  resolve: (s, e, t) => Ps(s, 2, 16, t),
  stringify: (s) => Mn(s, 16, "0x")
}, Ml = [
  rt,
  ct,
  Wt,
  Xt,
  Ds,
  _n,
  Bn,
  Dn,
  En,
  Tn,
  xn
];
function nn(s) {
  return typeof s == "bigint" || Number.isInteger(s);
}
const Pt = ({ value: s }) => JSON.stringify(s), _l = [
  {
    identify: (s) => typeof s == "string",
    default: !0,
    tag: "tag:yaml.org,2002:str",
    resolve: (s) => s,
    stringify: Pt
  },
  {
    identify: (s) => s == null,
    createNode: () => new _(null),
    default: !0,
    tag: "tag:yaml.org,2002:null",
    test: /^null$/,
    resolve: () => null,
    stringify: Pt
  },
  {
    identify: (s) => typeof s == "boolean",
    default: !0,
    tag: "tag:yaml.org,2002:bool",
    test: /^true$|^false$/,
    resolve: (s) => s === "true",
    stringify: Pt
  },
  {
    identify: nn,
    default: !0,
    tag: "tag:yaml.org,2002:int",
    test: /^-?(?:0|[1-9][0-9]*)$/,
    resolve: (s, e, { intAsBigInt: t }) => t ? BigInt(s) : parseInt(s, 10),
    stringify: ({ value: s }) => nn(s) ? s.toString() : JSON.stringify(s)
  },
  {
    identify: (s) => typeof s == "number",
    default: !0,
    tag: "tag:yaml.org,2002:float",
    test: /^-?(?:0|[1-9][0-9]*)(?:\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$/,
    resolve: (s) => parseFloat(s),
    stringify: Pt
  }
], Bl = {
  default: !0,
  tag: "",
  test: /^/,
  resolve(s, e) {
    return e(`Unresolved plain scalar ${JSON.stringify(s)}`), s;
  }
}, Dl = [rt, ct].concat(_l, Bl), js = {
  identify: (s) => s instanceof Uint8Array,
  // Buffer inherits from Uint8Array
  default: !1,
  tag: "tag:yaml.org,2002:binary",
  /**
   * Returns a Buffer in node and an Uint8Array in browsers
   *
   * To use the resulting buffer as an image, you'll want to do something like:
   *
   *   const blob = new Blob([buffer], { type: 'image/jpeg' })
   *   document.querySelector('#photo').src = URL.createObjectURL(blob)
   */
  resolve(s, e) {
    if (typeof atob == "function") {
      const t = atob(s.replace(/[\n\r]/g, "")), n = new Uint8Array(t.length);
      for (let i = 0; i < t.length; ++i)
        n[i] = t.charCodeAt(i);
      return n;
    } else
      return e("This environment does not support reading binary tags; either Buffer or atob is required"), s;
  },
  stringify({ comment: s, type: e, value: t }, n, i, l) {
    if (!t)
      return "";
    const o = t;
    let a;
    if (typeof btoa == "function") {
      let r = "";
      for (let f = 0; f < o.length; ++f)
        r += String.fromCharCode(o[f]);
      a = btoa(r);
    } else
      throw new Error("This environment does not support writing binary tags; either Buffer or btoa is required");
    if (e ?? (e = _.BLOCK_LITERAL), e !== _.QUOTE_DOUBLE) {
      const r = Math.max(n.options.lineWidth - n.indent.length, n.options.minContentWidth), f = Math.ceil(a.length / r), k = new Array(f);
      for (let h = 0, g = 0; h < f; ++h, g += r)
        k[h] = a.substr(g, r);
      a = k.join(e === _.BLOCK_LITERAL ? `
` : " ");
    }
    return _s({ comment: s, type: e, value: a }, n, i, l);
  }
};
function Pn(s, e) {
  if ($t(s))
    for (let t = 0; t < s.items.length; ++t) {
      let n = s.items[t];
      if (!Q(n)) {
        if (At(n)) {
          n.items.length > 1 && e("Each pair must have its own sequence indicator");
          const i = n.items[0] || new se(new _(null));
          if (n.commentBefore && (i.key.commentBefore = i.key.commentBefore ? `${n.commentBefore}
${i.key.commentBefore}` : n.commentBefore), n.comment) {
            const l = i.value ?? i.key;
            l.comment = l.comment ? `${n.comment}
${l.comment}` : n.comment;
          }
          n = i;
        }
        s.items[t] = Q(n) ? n : new se(n);
      }
    }
  else
    e("Expected a sequence for this tag");
  return s;
}
function jn(s, e, t) {
  const { replacer: n } = t, i = new Ue(s);
  i.tag = "tag:yaml.org,2002:pairs";
  let l = 0;
  if (e && Symbol.iterator in Object(e))
    for (let o of e) {
      typeof n == "function" && (o = n.call(e, String(l++), o));
      let a, r;
      if (Array.isArray(o))
        if (o.length === 2)
          a = o[0], r = o[1];
        else
          throw new TypeError(`Expected [key, value] tuple: ${o}`);
      else if (o && o instanceof Object) {
        const f = Object.keys(o);
        if (f.length === 1)
          a = f[0], r = o[a];
        else
          throw new TypeError(`Expected tuple with one key, not ${f.length} keys`);
      } else
        a = o;
      i.items.push(Bs(a, r, t));
    }
  return i;
}
const Ks = {
  collection: "seq",
  default: !1,
  tag: "tag:yaml.org,2002:pairs",
  resolve: Pn,
  createNode: jn
};
class tt extends Ue {
  constructor() {
    super(), this.add = re.prototype.add.bind(this), this.delete = re.prototype.delete.bind(this), this.get = re.prototype.get.bind(this), this.has = re.prototype.has.bind(this), this.set = re.prototype.set.bind(this), this.tag = tt.tag;
  }
  /**
   * If `ctx` is given, the return type is actually `Map<unknown, unknown>`,
   * but TypeScript won't allow widening the signature of a child method.
   */
  toJSON(e, t) {
    if (!t)
      return super.toJSON(e);
    const n = /* @__PURE__ */ new Map();
    t?.onCreate && t.onCreate(n);
    for (const i of this.items) {
      let l, o;
      if (Q(i) ? (l = ce(i.key, "", t), o = ce(i.value, l, t)) : l = ce(i, "", t), n.has(l))
        throw new Error("Ordered maps must not include duplicate keys");
      n.set(l, o);
    }
    return n;
  }
  static from(e, t, n) {
    const i = jn(e, t, n), l = new this();
    return l.items = i.items, l;
  }
}
tt.tag = "tag:yaml.org,2002:omap";
const Rs = {
  collection: "seq",
  identify: (s) => s instanceof Map,
  nodeClass: tt,
  default: !1,
  tag: "tag:yaml.org,2002:omap",
  resolve(s, e) {
    const t = Pn(s, e), n = [];
    for (const { key: i } of t.items)
      U(i) && (n.includes(i.value) ? e(`Ordered maps must not include duplicate keys: ${i.value}`) : n.push(i.value));
    return Object.assign(new tt(), t);
  },
  createNode: (s, e, t) => tt.from(s, e, t)
};
function Kn({ value: s, source: e }, t) {
  return e && (s ? Rn : qn).test.test(e) ? e : s ? t.options.trueStr : t.options.falseStr;
}
const Rn = {
  identify: (s) => s === !0,
  default: !0,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
  resolve: () => new _(!0),
  stringify: Kn
}, qn = {
  identify: (s) => s === !1,
  default: !0,
  tag: "tag:yaml.org,2002:bool",
  test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
  resolve: () => new _(!1),
  stringify: Kn
}, Pl = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
  resolve: (s) => s.slice(-3).toLowerCase() === "nan" ? NaN : s[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
  stringify: ge
}, jl = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  format: "EXP",
  test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
  resolve: (s) => parseFloat(s.replace(/_/g, "")),
  stringify(s) {
    const e = Number(s.value);
    return isFinite(e) ? e.toExponential() : ge(s);
  }
}, Kl = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
  resolve(s) {
    const e = new _(parseFloat(s.replace(/_/g, ""))), t = s.indexOf(".");
    if (t !== -1) {
      const n = s.substring(t + 1).replace(/_/g, "");
      n[n.length - 1] === "0" && (e.minFractionDigits = n.length);
    }
    return e;
  },
  stringify: ge
}, It = (s) => typeof s == "bigint" || Number.isInteger(s);
function es(s, e, t, { intAsBigInt: n }) {
  const i = s[0];
  if ((i === "-" || i === "+") && (e += 1), s = s.substring(e).replace(/_/g, ""), n) {
    switch (t) {
      case 2:
        s = `0b${s}`;
        break;
      case 8:
        s = `0o${s}`;
        break;
      case 16:
        s = `0x${s}`;
        break;
    }
    const o = BigInt(s);
    return i === "-" ? BigInt(-1) * o : o;
  }
  const l = parseInt(s, t);
  return i === "-" ? -1 * l : l;
}
function qs(s, e, t) {
  const { value: n } = s;
  if (It(n)) {
    const i = n.toString(e);
    return n < 0 ? "-" + t + i.substr(1) : t + i;
  }
  return ge(s);
}
const Rl = {
  identify: It,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "BIN",
  test: /^[-+]?0b[0-1_]+$/,
  resolve: (s, e, t) => es(s, 2, 2, t),
  stringify: (s) => qs(s, 2, "0b")
}, ql = {
  identify: It,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "OCT",
  test: /^[-+]?0[0-7_]+$/,
  resolve: (s, e, t) => es(s, 1, 8, t),
  stringify: (s) => qs(s, 8, "0")
}, Vl = {
  identify: It,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  test: /^[-+]?[0-9][0-9_]*$/,
  resolve: (s, e, t) => es(s, 0, 10, t),
  stringify: ge
}, Ul = {
  identify: It,
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "HEX",
  test: /^[-+]?0x[0-9a-fA-F_]+$/,
  resolve: (s, e, t) => es(s, 2, 16, t),
  stringify: (s) => qs(s, 16, "0x")
};
class st extends re {
  constructor(e) {
    super(e), this.tag = st.tag;
  }
  add(e) {
    let t;
    Q(e) ? t = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? t = new se(e.key, null) : t = new se(e, null), Ve(this.items, t.key) || this.items.push(t);
  }
  /**
   * If `keepPair` is `true`, returns the Pair matching `key`.
   * Otherwise, returns the value of that Pair's key.
   */
  get(e, t) {
    const n = Ve(this.items, e);
    return !t && Q(n) ? U(n.key) ? n.key.value : n.key : n;
  }
  set(e, t) {
    if (typeof t != "boolean")
      throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof t}`);
    const n = Ve(this.items, e);
    n && !t ? this.items.splice(this.items.indexOf(n), 1) : !n && t && this.items.push(new se(e));
  }
  toJSON(e, t) {
    return super.toJSON(e, t, Set);
  }
  toString(e, t, n) {
    if (!e)
      return JSON.stringify(this);
    if (this.hasAllNullValues(!0))
      return super.toString(Object.assign({}, e, { allNullValues: !0 }), t, n);
    throw new Error("Set items must all have null values");
  }
  static from(e, t, n) {
    const { replacer: i } = n, l = new this(e);
    if (t && Symbol.iterator in Object(t))
      for (let o of t)
        typeof i == "function" && (o = i.call(t, o, o)), l.items.push(Bs(o, null, n));
    return l;
  }
}
st.tag = "tag:yaml.org,2002:set";
const Vs = {
  collection: "map",
  identify: (s) => s instanceof Set,
  nodeClass: st,
  default: !1,
  tag: "tag:yaml.org,2002:set",
  createNode: (s, e, t) => st.from(s, e, t),
  resolve(s, e) {
    if (At(s)) {
      if (s.hasAllNullValues(!0))
        return Object.assign(new st(), s);
      e("Set items must all have null values");
    } else
      e("Expected a mapping for this tag");
    return s;
  }
};
function Us(s, e) {
  const t = s[0], n = t === "-" || t === "+" ? s.substring(1) : s, i = (o) => e ? BigInt(o) : Number(o), l = n.replace(/_/g, "").split(":").reduce((o, a) => o * i(60) + i(a), i(0));
  return t === "-" ? i(-1) * l : l;
}
function Vn(s) {
  let { value: e } = s, t = (o) => o;
  if (typeof e == "bigint")
    t = (o) => BigInt(o);
  else if (isNaN(e) || !isFinite(e))
    return ge(s);
  let n = "";
  e < 0 && (n = "-", e *= t(-1));
  const i = t(60), l = [e % i];
  return e < 60 ? l.unshift(0) : (e = (e - l[0]) / i, l.unshift(e % i), e >= 60 && (e = (e - l[0]) / i, l.unshift(e))), n + l.map((o) => String(o).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
const Un = {
  identify: (s) => typeof s == "bigint" || Number.isInteger(s),
  default: !0,
  tag: "tag:yaml.org,2002:int",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
  resolve: (s, e, { intAsBigInt: t }) => Us(s, t),
  stringify: Vn
}, Fn = {
  identify: (s) => typeof s == "number",
  default: !0,
  tag: "tag:yaml.org,2002:float",
  format: "TIME",
  test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
  resolve: (s) => Us(s, !1),
  stringify: Vn
}, ts = {
  identify: (s) => s instanceof Date,
  default: !0,
  tag: "tag:yaml.org,2002:timestamp",
  // If the time zone is omitted, the timestamp is assumed to be specified in UTC. The time part
  // may be omitted altogether, resulting in a date format. In such a case, the time part is
  // assumed to be 00:00:00Z (start of day, UTC).
  test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
  resolve(s) {
    const e = s.match(ts.test);
    if (!e)
      throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
    const [, t, n, i, l, o, a] = e.map(Number), r = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
    let f = Date.UTC(t, n - 1, i, l || 0, o || 0, a || 0, r);
    const k = e[8];
    if (k && k !== "Z") {
      let h = Us(k, !1);
      Math.abs(h) < 30 && (h *= 60), f -= 6e4 * h;
    }
    return new Date(f);
  },
  stringify: ({ value: s }) => s?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
}, ln = [
  rt,
  ct,
  Wt,
  Xt,
  Rn,
  qn,
  Rl,
  ql,
  Vl,
  Ul,
  Pl,
  jl,
  Kl,
  js,
  we,
  Rs,
  Ks,
  Vs,
  Un,
  Fn,
  ts
], on = /* @__PURE__ */ new Map([
  ["core", Ml],
  ["failsafe", [rt, ct, Wt]],
  ["json", Dl],
  ["yaml11", ln],
  ["yaml-1.1", ln]
]), an = {
  binary: js,
  bool: Ds,
  float: xn,
  floatExp: Tn,
  floatNaN: En,
  floatTime: Fn,
  int: Bn,
  intHex: Dn,
  intOct: _n,
  intTime: Un,
  map: rt,
  merge: we,
  null: Xt,
  omap: Rs,
  pairs: Ks,
  seq: ct,
  set: Vs,
  timestamp: ts
}, Fl = {
  "tag:yaml.org,2002:binary": js,
  "tag:yaml.org,2002:merge": we,
  "tag:yaml.org,2002:omap": Rs,
  "tag:yaml.org,2002:pairs": Ks,
  "tag:yaml.org,2002:set": Vs,
  "tag:yaml.org,2002:timestamp": ts
};
function bs(s, e, t) {
  const n = on.get(e);
  if (n && !s)
    return t && !n.includes(we) ? n.concat(we) : n.slice();
  let i = n;
  if (!i)
    if (Array.isArray(s))
      i = [];
    else {
      const l = Array.from(on.keys()).filter((o) => o !== "yaml11").map((o) => JSON.stringify(o)).join(", ");
      throw new Error(`Unknown schema "${e}"; use one of ${l} or define customTags array`);
    }
  if (Array.isArray(s))
    for (const l of s)
      i = i.concat(l);
  else typeof s == "function" && (i = s(i.slice()));
  return t && (i = i.concat(we)), i.reduce((l, o) => {
    const a = typeof o == "string" ? an[o] : o;
    if (!a) {
      const r = JSON.stringify(o), f = Object.keys(an).map((k) => JSON.stringify(k)).join(", ");
      throw new Error(`Unknown custom tag ${r}; use one of ${f}`);
    }
    return l.includes(a) || l.push(a), l;
  }, []);
}
const zl = (s, e) => s.key < e.key ? -1 : s.key > e.key ? 1 : 0;
class Fs {
  constructor({ compat: e, customTags: t, merge: n, resolveKnownTags: i, schema: l, sortMapEntries: o, toStringDefaults: a }) {
    this.compat = Array.isArray(e) ? bs(e, "compat") : e ? bs(null, e) : null, this.name = typeof l == "string" && l || "core", this.knownTags = i ? Fl : {}, this.tags = bs(t, this.name, n), this.toStringOptions = a ?? null, Object.defineProperty(this, Oe, { value: rt }), Object.defineProperty(this, ve, { value: Wt }), Object.defineProperty(this, lt, { value: ct }), this.sortMapEntries = typeof o == "function" ? o : o === !0 ? zl : null;
  }
  clone() {
    const e = Object.create(Fs.prototype, Object.getOwnPropertyDescriptors(this));
    return e.tags = this.tags.slice(), e;
  }
}
function Hl(s, e) {
  const t = [];
  let n = e.directives === !0;
  if (e.directives !== !1 && s.directives) {
    const r = s.directives.toString(s);
    r ? (t.push(r), n = !0) : s.directives.docStart && (n = !0);
  }
  n && t.push("---");
  const i = Cn(s, e), { commentString: l } = i.options;
  if (s.commentBefore) {
    t.length !== 1 && t.unshift("");
    const r = l(s.commentBefore);
    t.unshift(ke(r, ""));
  }
  let o = !1, a = null;
  if (s.contents) {
    if (G(s.contents)) {
      if (s.contents.spaceBefore && n && t.push(""), s.contents.commentBefore) {
        const k = l(s.contents.commentBefore);
        t.push(ke(k, ""));
      }
      i.forceBlockIndent = !!s.comment, a = s.contents.comment;
    }
    const r = a ? void 0 : () => o = !0;
    let f = nt(s.contents, i, () => a = null, r);
    a && (f += qe(f, "", l(a))), (f[0] === "|" || f[0] === ">") && t[t.length - 1] === "---" ? t[t.length - 1] = `--- ${f}` : t.push(f);
  } else
    t.push(nt(s.contents, i));
  if (s.directives?.docEnd)
    if (s.comment) {
      const r = l(s.comment);
      r.includes(`
`) ? (t.push("..."), t.push(ke(r, ""))) : t.push(`... ${r}`);
    } else
      t.push("...");
  else {
    let r = s.comment;
    r && o && (r = r.replace(/^\n+/, "")), r && ((!o || a) && t[t.length - 1] !== "" && t.push(""), t.push(ke(l(r), "")));
  }
  return t.join(`
`) + `
`;
}
class ss {
  constructor(e, t, n) {
    this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, ue, { value: Cs });
    let i = null;
    typeof t == "function" || Array.isArray(t) ? i = t : n === void 0 && t && (n = t, t = void 0);
    const l = Object.assign({
      intAsBigInt: !1,
      keepSourceTokens: !1,
      logLevel: "warn",
      prettyErrors: !0,
      strict: !0,
      stringKeys: !1,
      uniqueKeys: !0,
      version: "1.2"
    }, n);
    this.options = l;
    let { version: o } = l;
    n?._directives ? (this.directives = n._directives.atDocument(), this.directives.yaml.explicit && (o = this.directives.yaml.version)) : this.directives = new te({ version: o }), this.setSchema(o, n), this.contents = e === void 0 ? null : this.createNode(e, i, n);
  }
  /**
   * Create a deep copy of this Document and its contents.
   *
   * Custom Node values that inherit from `Object` still refer to their original instances.
   */
  clone() {
    const e = Object.create(ss.prototype, {
      [ue]: { value: Cs }
    });
    return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = G(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
  }
  /** Adds a value to the document. */
  add(e) {
    Ye(this.contents) && this.contents.add(e);
  }
  /** Adds a value to the document. */
  addIn(e, t) {
    Ye(this.contents) && this.contents.addIn(e, t);
  }
  /**
   * Create a new `Alias` node, ensuring that the target `node` has the required anchor.
   *
   * If `node` already has an anchor, `name` is ignored.
   * Otherwise, the `node.anchor` value will be set to `name`,
   * or if an anchor with that name is already present in the document,
   * `name` will be used as a prefix for a new unique anchor.
   * If `name` is undefined, the generated anchor will use 'a' as a prefix.
   */
  createAlias(e, t) {
    if (!e.anchor) {
      const n = bn(this);
      e.anchor = // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      !t || n.has(t) ? kn(t || "a", n) : t;
    }
    return new Ms(e.anchor);
  }
  createNode(e, t, n) {
    let i;
    if (typeof t == "function")
      e = t.call({ "": e }, "", e), i = t;
    else if (Array.isArray(t)) {
      const b = (O) => typeof O == "number" || O instanceof String || O instanceof Number, $ = t.filter(b).map(String);
      $.length > 0 && (t = t.concat($)), i = t;
    } else n === void 0 && t && (n = t, t = void 0);
    const { aliasDuplicateObjects: l, anchorPrefix: o, flow: a, keepUndefined: r, onTagObj: f, tag: k } = n ?? {}, { onAnchor: h, setAnchors: g, sourceObjects: m } = kl(
      this,
      // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing
      o || "a"
    ), v = {
      aliasDuplicateObjects: l ?? !0,
      keepUndefined: r ?? !1,
      onAnchor: h,
      onTagObj: f,
      replacer: i,
      schema: this.schema,
      sourceObjects: m
    }, d = Nt(e, k, v);
    return a && Y(d) && (d.flow = !0), g(), d;
  }
  /**
   * Convert a key and a value into a `Pair` using the current schema,
   * recursively wrapping all values as `Scalar` or `Collection` nodes.
   */
  createPair(e, t, n = {}) {
    const i = this.createNode(e, null, n), l = this.createNode(t, null, n);
    return new se(i, l);
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  delete(e) {
    return Ye(this.contents) ? this.contents.delete(e) : !1;
  }
  /**
   * Removes a value from the document.
   * @returns `true` if the item was found and removed.
   */
  deleteIn(e) {
    return yt(e) ? this.contents == null ? !1 : (this.contents = null, !0) : Ye(this.contents) ? this.contents.deleteIn(e) : !1;
  }
  /**
   * Returns item at `key`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  get(e, t) {
    return Y(this.contents) ? this.contents.get(e, t) : void 0;
  }
  /**
   * Returns item at `path`, or `undefined` if not found. By default unwraps
   * scalar values from their surrounding node; to disable set `keepScalar` to
   * `true` (collections are always returned intact).
   */
  getIn(e, t) {
    return yt(e) ? !t && U(this.contents) ? this.contents.value : this.contents : Y(this.contents) ? this.contents.getIn(e, t) : void 0;
  }
  /**
   * Checks if the document includes a value with the key `key`.
   */
  has(e) {
    return Y(this.contents) ? this.contents.has(e) : !1;
  }
  /**
   * Checks if the document includes a value at `path`.
   */
  hasIn(e) {
    return yt(e) ? this.contents !== void 0 : Y(this.contents) ? this.contents.hasIn(e) : !1;
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  set(e, t) {
    this.contents == null ? this.contents = Ft(this.schema, [e], t) : Ye(this.contents) && this.contents.set(e, t);
  }
  /**
   * Sets a value in this document. For `!!set`, `value` needs to be a
   * boolean to add/remove the item from the set.
   */
  setIn(e, t) {
    yt(e) ? this.contents = t : this.contents == null ? this.contents = Ft(this.schema, Array.from(e), t) : Ye(this.contents) && this.contents.setIn(e, t);
  }
  /**
   * Change the YAML version and schema used by the document.
   * A `null` version disables support for directives, explicit tags, anchors, and aliases.
   * It also requires the `schema` option to be given as a `Schema` instance value.
   *
   * Overrides all previously set schema options.
   */
  setSchema(e, t = {}) {
    typeof e == "number" && (e = String(e));
    let n;
    switch (e) {
      case "1.1":
        this.directives ? this.directives.yaml.version = "1.1" : this.directives = new te({ version: "1.1" }), n = { resolveKnownTags: !1, schema: "yaml-1.1" };
        break;
      case "1.2":
      case "next":
        this.directives ? this.directives.yaml.version = e : this.directives = new te({ version: e }), n = { resolveKnownTags: !0, schema: "core" };
        break;
      case null:
        this.directives && delete this.directives, n = null;
        break;
      default: {
        const i = JSON.stringify(e);
        throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${i}`);
      }
    }
    if (t.schema instanceof Object)
      this.schema = t.schema;
    else if (n)
      this.schema = new Fs(Object.assign(n, t));
    else
      throw new Error("With a null YAML version, the { schema: Schema } option is required");
  }
  // json & jsonArg are only used from toJSON()
  toJS({ json: e, jsonArg: t, mapAsMap: n, maxAliasCount: i, onAnchor: l, reviver: o } = {}) {
    const a = {
      anchors: /* @__PURE__ */ new Map(),
      doc: this,
      keep: !e,
      mapAsMap: n === !0,
      mapKeyWarned: !1,
      maxAliasCount: typeof i == "number" ? i : 100
    }, r = ce(this.contents, t ?? "", a);
    if (typeof l == "function")
      for (const { count: f, res: k } of a.anchors.values())
        l(k, f);
    return typeof o == "function" ? Ze(o, { "": r }, "", r) : r;
  }
  /**
   * A JSON representation of the document `contents`.
   *
   * @param jsonArg Used by `JSON.stringify` to indicate the array index or
   *   property name.
   */
  toJSON(e, t) {
    return this.toJS({ json: !0, jsonArg: e, mapAsMap: !1, onAnchor: t });
  }
  /** A YAML representation of the document. */
  toString(e = {}) {
    if (this.errors.length > 0)
      throw new Error("Document with errors cannot be stringified");
    if ("indent" in e && (!Number.isInteger(e.indent) || Number(e.indent) <= 0)) {
      const t = JSON.stringify(e.indent);
      throw new Error(`"indent" option must be a positive integer, not ${t}`);
    }
    return Hl(this, e);
  }
}
function Ye(s) {
  if (Y(s))
    return !0;
  throw new Error("Expected a YAML collection as document contents");
}
class zn extends Error {
  constructor(e, t, n, i) {
    super(), this.name = e, this.code = n, this.message = i, this.pos = t;
  }
}
class vt extends zn {
  constructor(e, t, n) {
    super("YAMLParseError", e, t, n);
  }
}
class Jl extends zn {
  constructor(e, t, n) {
    super("YAMLWarning", e, t, n);
  }
}
const rn = (s, e) => (t) => {
  if (t.pos[0] === -1)
    return;
  t.linePos = t.pos.map((a) => e.linePos(a));
  const { line: n, col: i } = t.linePos[0];
  t.message += ` at line ${n}, column ${i}`;
  let l = i - 1, o = s.substring(e.lineStarts[n - 1], e.lineStarts[n]).replace(/[\n\r]+$/, "");
  if (l >= 60 && o.length > 80) {
    const a = Math.min(l - 39, o.length - 79);
    o = "…" + o.substring(a), l -= a - 1;
  }
  if (o.length > 80 && (o = o.substring(0, 79) + "…"), n > 1 && /^ *$/.test(o.substring(0, l))) {
    let a = s.substring(e.lineStarts[n - 2], e.lineStarts[n - 1]);
    a.length > 80 && (a = a.substring(0, 79) + `…
`), o = a + o;
  }
  if (/[^ ]/.test(o)) {
    let a = 1;
    const r = t.linePos[1];
    r?.line === n && r.col > i && (a = Math.max(1, Math.min(r.col - i, 80 - l)));
    const f = " ".repeat(l) + "^".repeat(a);
    t.message += `:

${o}
${f}
`;
  }
};
function it(s, { flow: e, indicator: t, next: n, offset: i, onError: l, parentIndent: o, startOnNewline: a }) {
  let r = !1, f = a, k = a, h = "", g = "", m = !1, v = !1, d = null, b = null, $ = null, O = null, L = null, T = null, M = null;
  for (const I of s)
    switch (v && (I.type !== "space" && I.type !== "newline" && I.type !== "comma" && l(I.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), v = !1), d && (f && I.type !== "comment" && I.type !== "newline" && l(d, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), d = null), I.type) {
      case "space":
        !e && (t !== "doc-start" || n?.type !== "flow-collection") && I.source.includes("	") && (d = I), k = !0;
        break;
      case "comment": {
        k || l(I, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const V = I.source.substring(1) || " ";
        h ? h += g + V : h = V, g = "", f = !1;
        break;
      }
      case "newline":
        f ? h ? h += I.source : (!T || t !== "seq-item-ind") && (r = !0) : g += I.source, f = !0, m = !0, (b || $) && (O = I), k = !0;
        break;
      case "anchor":
        b && l(I, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), I.source.endsWith(":") && l(I.offset + I.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", !0), b = I, M ?? (M = I.offset), f = !1, k = !1, v = !0;
        break;
      case "tag": {
        $ && l(I, "MULTIPLE_TAGS", "A node can have at most one tag"), $ = I, M ?? (M = I.offset), f = !1, k = !1, v = !0;
        break;
      }
      case t:
        (b || $) && l(I, "BAD_PROP_ORDER", `Anchors and tags must be after the ${I.source} indicator`), T && l(I, "UNEXPECTED_TOKEN", `Unexpected ${I.source} in ${e ?? "collection"}`), T = I, f = t === "seq-item-ind" || t === "explicit-key-ind", k = !1;
        break;
      case "comma":
        if (e) {
          L && l(I, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), L = I, f = !1, k = !1;
          break;
        }
      // else fallthrough
      default:
        l(I, "UNEXPECTED_TOKEN", `Unexpected ${I.type} token`), f = !1, k = !1;
    }
  const x = s[s.length - 1], R = x ? x.offset + x.source.length : i;
  return v && n && n.type !== "space" && n.type !== "newline" && n.type !== "comma" && (n.type !== "scalar" || n.source !== "") && l(n.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), d && (f && d.indent <= o || n?.type === "block-map" || n?.type === "block-seq") && l(d, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
    comma: L,
    found: T,
    spaceBefore: r,
    comment: h,
    hasNewline: m,
    anchor: b,
    tag: $,
    newlineAfterProp: O,
    end: R,
    start: M ?? R
  };
}
function Ct(s) {
  if (!s)
    return null;
  switch (s.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (s.source.includes(`
`))
        return !0;
      if (s.end) {
        for (const e of s.end)
          if (e.type === "newline")
            return !0;
      }
      return !1;
    case "flow-collection":
      for (const e of s.items) {
        for (const t of e.start)
          if (t.type === "newline")
            return !0;
        if (e.sep) {
          for (const t of e.sep)
            if (t.type === "newline")
              return !0;
        }
        if (Ct(e.key) || Ct(e.value))
          return !0;
      }
      return !1;
    default:
      return !0;
  }
}
function Os(s, e, t) {
  if (e?.type === "flow-collection") {
    const n = e.end[0];
    n.indent === s && (n.source === "]" || n.source === "}") && Ct(e) && t(n, "BAD_INDENT", "Flow end indicator should be more indented than parent", !0);
  }
}
function Hn(s, e, t) {
  const { uniqueKeys: n } = s.options;
  if (n === !1)
    return !1;
  const i = typeof n == "function" ? n : (l, o) => l === o || U(l) && U(o) && l.value === o.value;
  return e.some((l) => i(l.key, t));
}
const cn = "All mapping items must start at the same column";
function Yl({ composeNode: s, composeEmptyNode: e }, t, n, i, l) {
  const o = l?.nodeClass ?? re, a = new o(t.schema);
  t.atRoot && (t.atRoot = !1);
  let r = n.offset, f = null;
  for (const k of n.items) {
    const { start: h, key: g, sep: m, value: v } = k, d = it(h, {
      indicator: "explicit-key-ind",
      next: g ?? m?.[0],
      offset: r,
      onError: i,
      parentIndent: n.indent,
      startOnNewline: !0
    }), b = !d.found;
    if (b) {
      if (g && (g.type === "block-seq" ? i(r, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in g && g.indent !== n.indent && i(r, "BAD_INDENT", cn)), !d.anchor && !d.tag && !m) {
        f = d.end, d.comment && (a.comment ? a.comment += `
` + d.comment : a.comment = d.comment);
        continue;
      }
      (d.newlineAfterProp || Ct(g)) && i(g ?? h[h.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
    } else d.found?.indent !== n.indent && i(r, "BAD_INDENT", cn);
    t.atKey = !0;
    const $ = d.end, O = g ? s(t, g, d, i) : e(t, $, h, null, d, i);
    t.schema.compat && Os(n.indent, g, i), t.atKey = !1, Hn(t, a.items, O) && i($, "DUPLICATE_KEY", "Map keys must be unique");
    const L = it(m ?? [], {
      indicator: "map-value-ind",
      next: v,
      offset: O.range[2],
      onError: i,
      parentIndent: n.indent,
      startOnNewline: !g || g.type === "block-scalar"
    });
    if (r = L.end, L.found) {
      b && (v?.type === "block-map" && !L.hasNewline && i(r, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), t.options.strict && d.start < L.found.offset - 1024 && i(O.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
      const T = v ? s(t, v, L, i) : e(t, r, m, null, L, i);
      t.schema.compat && Os(n.indent, v, i), r = T.range[2];
      const M = new se(O, T);
      t.options.keepSourceTokens && (M.srcToken = k), a.items.push(M);
    } else {
      b && i(O.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), L.comment && (O.comment ? O.comment += `
` + L.comment : O.comment = L.comment);
      const T = new se(O);
      t.options.keepSourceTokens && (T.srcToken = k), a.items.push(T);
    }
  }
  return f && f < r && i(f, "IMPOSSIBLE", "Map comment with trailing content"), a.range = [n.offset, r, f ?? r], a;
}
function Gl({ composeNode: s, composeEmptyNode: e }, t, n, i, l) {
  const o = l?.nodeClass ?? Ue, a = new o(t.schema);
  t.atRoot && (t.atRoot = !1), t.atKey && (t.atKey = !1);
  let r = n.offset, f = null;
  for (const { start: k, value: h } of n.items) {
    const g = it(k, {
      indicator: "seq-item-ind",
      next: h,
      offset: r,
      onError: i,
      parentIndent: n.indent,
      startOnNewline: !0
    });
    if (!g.found)
      if (g.anchor || g.tag || h)
        h?.type === "block-seq" ? i(g.end, "BAD_INDENT", "All sequence items must start at the same column") : i(r, "MISSING_CHAR", "Sequence item without - indicator");
      else {
        f = g.end, g.comment && (a.comment = g.comment);
        continue;
      }
    const m = h ? s(t, h, g, i) : e(t, g.end, k, null, g, i);
    t.schema.compat && Os(n.indent, h, i), r = m.range[2], a.items.push(m);
  }
  return a.range = [n.offset, r, f ?? r], a;
}
function Ot(s, e, t, n) {
  let i = "";
  if (s) {
    let l = !1, o = "";
    for (const a of s) {
      const { source: r, type: f } = a;
      switch (f) {
        case "space":
          l = !0;
          break;
        case "comment": {
          t && !l && n(a, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
          const k = r.substring(1) || " ";
          i ? i += o + k : i = k, o = "";
          break;
        }
        case "newline":
          i && (o += r), l = !0;
          break;
        default:
          n(a, "UNEXPECTED_TOKEN", `Unexpected ${f} at node end`);
      }
      e += r.length;
    }
  }
  return { comment: i, offset: e };
}
const ks = "Block collections are not allowed within flow collections", ws = (s) => s && (s.type === "block-map" || s.type === "block-seq");
function Ql({ composeNode: s, composeEmptyNode: e }, t, n, i, l) {
  const o = n.start.source === "{", a = o ? "flow map" : "flow sequence", r = l?.nodeClass ?? (o ? re : Ue), f = new r(t.schema);
  f.flow = !0;
  const k = t.atRoot;
  k && (t.atRoot = !1), t.atKey && (t.atKey = !1);
  let h = n.offset + n.start.source.length;
  for (let b = 0; b < n.items.length; ++b) {
    const $ = n.items[b], { start: O, key: L, sep: T, value: M } = $, x = it(O, {
      flow: a,
      indicator: "explicit-key-ind",
      next: L ?? T?.[0],
      offset: h,
      onError: i,
      parentIndent: n.indent,
      startOnNewline: !1
    });
    if (!x.found) {
      if (!x.anchor && !x.tag && !T && !M) {
        b === 0 && x.comma ? i(x.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${a}`) : b < n.items.length - 1 && i(x.start, "UNEXPECTED_TOKEN", `Unexpected empty item in ${a}`), x.comment && (f.comment ? f.comment += `
` + x.comment : f.comment = x.comment), h = x.end;
        continue;
      }
      !o && t.options.strict && Ct(L) && i(
        L,
        // checked by containsNewline()
        "MULTILINE_IMPLICIT_KEY",
        "Implicit keys of flow sequence pairs need to be on a single line"
      );
    }
    if (b === 0)
      x.comma && i(x.comma, "UNEXPECTED_TOKEN", `Unexpected , in ${a}`);
    else if (x.comma || i(x.start, "MISSING_CHAR", `Missing , between ${a} items`), x.comment) {
      let R = "";
      e: for (const I of O)
        switch (I.type) {
          case "comma":
          case "space":
            break;
          case "comment":
            R = I.source.substring(1);
            break e;
          default:
            break e;
        }
      if (R) {
        let I = f.items[f.items.length - 1];
        Q(I) && (I = I.value ?? I.key), I.comment ? I.comment += `
` + R : I.comment = R, x.comment = x.comment.substring(R.length + 1);
      }
    }
    if (!o && !T && !x.found) {
      const R = M ? s(t, M, x, i) : e(t, x.end, T, null, x, i);
      f.items.push(R), h = R.range[2], ws(M) && i(R.range, "BLOCK_IN_FLOW", ks);
    } else {
      t.atKey = !0;
      const R = x.end, I = L ? s(t, L, x, i) : e(t, R, O, null, x, i);
      ws(L) && i(I.range, "BLOCK_IN_FLOW", ks), t.atKey = !1;
      const V = it(T ?? [], {
        flow: a,
        indicator: "map-value-ind",
        next: M,
        offset: I.range[2],
        onError: i,
        parentIndent: n.indent,
        startOnNewline: !1
      });
      if (V.found) {
        if (!o && !x.found && t.options.strict) {
          if (T)
            for (const A of T) {
              if (A === V.found)
                break;
              if (A.type === "newline") {
                i(A, "MULTILINE_IMPLICIT_KEY", "Implicit keys of flow sequence pairs need to be on a single line");
                break;
              }
            }
          x.start < V.found.offset - 1024 && i(V.found, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit flow sequence key");
        }
      } else M && ("source" in M && M.source?.[0] === ":" ? i(M, "MISSING_CHAR", `Missing space after : in ${a}`) : i(V.start, "MISSING_CHAR", `Missing , or : between ${a} items`));
      const ie = M ? s(t, M, V, i) : V.found ? e(t, V.end, T, null, V, i) : null;
      ie ? ws(M) && i(ie.range, "BLOCK_IN_FLOW", ks) : V.comment && (I.comment ? I.comment += `
` + V.comment : I.comment = V.comment);
      const ye = new se(I, ie);
      if (t.options.keepSourceTokens && (ye.srcToken = $), o) {
        const A = f;
        Hn(t, A.items, I) && i(R, "DUPLICATE_KEY", "Map keys must be unique"), A.items.push(ye);
      } else {
        const A = new re(t.schema);
        A.flow = !0, A.items.push(ye);
        const Le = (ie ?? I).range;
        A.range = [I.range[0], Le[1], Le[2]], f.items.push(A);
      }
      h = ie ? ie.range[2] : V.end;
    }
  }
  const g = o ? "}" : "]", [m, ...v] = n.end;
  let d = h;
  if (m?.source === g)
    d = m.offset + m.source.length;
  else {
    const b = a[0].toUpperCase() + a.substring(1), $ = k ? `${b} must end with a ${g}` : `${b} in block collection must be sufficiently indented and end with a ${g}`;
    i(h, k ? "MISSING_CHAR" : "BAD_INDENT", $), m && m.source.length !== 1 && v.unshift(m);
  }
  if (v.length > 0) {
    const b = Ot(v, d, t.options.strict, i);
    b.comment && (f.comment ? f.comment += `
` + b.comment : f.comment = b.comment), f.range = [n.offset, d, b.offset];
  } else
    f.range = [n.offset, d, d];
  return f;
}
function Ss(s, e, t, n, i, l) {
  const o = t.type === "block-map" ? Yl(s, e, t, n, l) : t.type === "block-seq" ? Gl(s, e, t, n, l) : Ql(s, e, t, n, l), a = o.constructor;
  return i === "!" || i === a.tagName ? (o.tag = a.tagName, o) : (i && (o.tag = i), o);
}
function Wl(s, e, t, n, i) {
  const l = n.tag, o = l ? e.directives.tagName(l.source, (g) => i(l, "TAG_RESOLVE_FAILED", g)) : null;
  if (t.type === "block-seq") {
    const { anchor: g, newlineAfterProp: m } = n, v = g && l ? g.offset > l.offset ? g : l : g ?? l;
    v && (!m || m.offset < v.offset) && i(v, "MISSING_CHAR", "Missing newline after block sequence props");
  }
  const a = t.type === "block-map" ? "map" : t.type === "block-seq" ? "seq" : t.start.source === "{" ? "map" : "seq";
  if (!l || !o || o === "!" || o === re.tagName && a === "map" || o === Ue.tagName && a === "seq")
    return Ss(s, e, t, i, o);
  let r = e.schema.tags.find((g) => g.tag === o && g.collection === a);
  if (!r) {
    const g = e.schema.knownTags[o];
    if (g?.collection === a)
      e.schema.tags.push(Object.assign({}, g, { default: !1 })), r = g;
    else
      return g ? i(l, "BAD_COLLECTION_TYPE", `${g.tag} used for ${a} collection, but expects ${g.collection ?? "scalar"}`, !0) : i(l, "TAG_RESOLVE_FAILED", `Unresolved tag: ${o}`, !0), Ss(s, e, t, i, o);
  }
  const f = Ss(s, e, t, i, o, r), k = r.resolve?.(f, (g) => i(l, "TAG_RESOLVE_FAILED", g), e.options) ?? f, h = G(k) ? k : new _(k);
  return h.range = f.range, h.tag = o, r?.format && (h.format = r.format), h;
}
function Xl(s, e, t) {
  const n = e.offset, i = Zl(e, s.options.strict, t);
  if (!i)
    return { value: "", type: null, comment: "", range: [n, n, n] };
  const l = i.mode === ">" ? _.BLOCK_FOLDED : _.BLOCK_LITERAL, o = e.source ? eo(e.source) : [];
  let a = o.length;
  for (let d = o.length - 1; d >= 0; --d) {
    const b = o[d][1];
    if (b === "" || b === "\r")
      a = d;
    else
      break;
  }
  if (a === 0) {
    const d = i.chomp === "+" && o.length > 0 ? `
`.repeat(Math.max(1, o.length - 1)) : "";
    let b = n + i.length;
    return e.source && (b += e.source.length), { value: d, type: l, comment: i.comment, range: [n, b, b] };
  }
  let r = e.indent + i.indent, f = e.offset + i.length, k = 0;
  for (let d = 0; d < a; ++d) {
    const [b, $] = o[d];
    if ($ === "" || $ === "\r")
      i.indent === 0 && b.length > r && (r = b.length);
    else {
      b.length < r && t(f + b.length, "MISSING_CHAR", "Block scalars with more-indented leading empty lines must use an explicit indentation indicator"), i.indent === 0 && (r = b.length), k = d, r === 0 && !s.atRoot && t(f, "BAD_INDENT", "Block scalar values in collections must be indented");
      break;
    }
    f += b.length + $.length + 1;
  }
  for (let d = o.length - 1; d >= a; --d)
    o[d][0].length > r && (a = d + 1);
  let h = "", g = "", m = !1;
  for (let d = 0; d < k; ++d)
    h += o[d][0].slice(r) + `
`;
  for (let d = k; d < a; ++d) {
    let [b, $] = o[d];
    f += b.length + $.length + 1;
    const O = $[$.length - 1] === "\r";
    if (O && ($ = $.slice(0, -1)), $ && b.length < r) {
      const T = `Block scalar lines must not be less indented than their ${i.indent ? "explicit indentation indicator" : "first line"}`;
      t(f - $.length - (O ? 2 : 1), "BAD_INDENT", T), b = "";
    }
    l === _.BLOCK_LITERAL ? (h += g + b.slice(r) + $, g = `
`) : b.length > r || $[0] === "	" ? (g === " " ? g = `
` : !m && g === `
` && (g = `

`), h += g + b.slice(r) + $, g = `
`, m = !0) : $ === "" ? g === `
` ? h += `
` : g = `
` : (h += g + $, g = " ", m = !1);
  }
  switch (i.chomp) {
    case "-":
      break;
    case "+":
      for (let d = a; d < o.length; ++d)
        h += `
` + o[d][0].slice(r);
      h[h.length - 1] !== `
` && (h += `
`);
      break;
    default:
      h += `
`;
  }
  const v = n + i.length + e.source.length;
  return { value: h, type: l, comment: i.comment, range: [n, v, v] };
}
function Zl({ offset: s, props: e }, t, n) {
  if (e[0].type !== "block-scalar-header")
    return n(e[0], "IMPOSSIBLE", "Block scalar header not found"), null;
  const { source: i } = e[0], l = i[0];
  let o = 0, a = "", r = -1;
  for (let g = 1; g < i.length; ++g) {
    const m = i[g];
    if (!a && (m === "-" || m === "+"))
      a = m;
    else {
      const v = Number(m);
      !o && v ? o = v : r === -1 && (r = s + g);
    }
  }
  r !== -1 && n(r, "UNEXPECTED_TOKEN", `Block scalar header includes extra characters: ${i}`);
  let f = !1, k = "", h = i.length;
  for (let g = 1; g < e.length; ++g) {
    const m = e[g];
    switch (m.type) {
      case "space":
        f = !0;
      // fallthrough
      case "newline":
        h += m.source.length;
        break;
      case "comment":
        t && !f && n(m, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters"), h += m.source.length, k = m.source.substring(1);
        break;
      case "error":
        n(m, "UNEXPECTED_TOKEN", m.message), h += m.source.length;
        break;
      /* istanbul ignore next should not happen */
      default: {
        const v = `Unexpected token in block scalar header: ${m.type}`;
        n(m, "UNEXPECTED_TOKEN", v);
        const d = m.source;
        d && typeof d == "string" && (h += d.length);
      }
    }
  }
  return { mode: l, indent: o, chomp: a, comment: k, length: h };
}
function eo(s) {
  const e = s.split(/\n( *)/), t = e[0], n = t.match(/^( *)/), l = [n?.[1] ? [n[1], t.slice(n[1].length)] : ["", t]];
  for (let o = 1; o < e.length; o += 2)
    l.push([e[o], e[o + 1]]);
  return l;
}
function to(s, e, t) {
  const { offset: n, type: i, source: l, end: o } = s;
  let a, r;
  const f = (g, m, v) => t(n + g, m, v);
  switch (i) {
    case "scalar":
      a = _.PLAIN, r = so(l, f);
      break;
    case "single-quoted-scalar":
      a = _.QUOTE_SINGLE, r = no(l, f);
      break;
    case "double-quoted-scalar":
      a = _.QUOTE_DOUBLE, r = io(l, f);
      break;
    /* istanbul ignore next should not happen */
    default:
      return t(s, "UNEXPECTED_TOKEN", `Expected a flow scalar value, but found: ${i}`), {
        value: "",
        type: null,
        comment: "",
        range: [n, n + l.length, n + l.length]
      };
  }
  const k = n + l.length, h = Ot(o, k, e, t);
  return {
    value: r,
    type: a,
    comment: h.comment,
    range: [n, k, h.offset]
  };
}
function so(s, e) {
  let t = "";
  switch (s[0]) {
    /* istanbul ignore next should not happen */
    case "	":
      t = "a tab character";
      break;
    case ",":
      t = "flow indicator character ,";
      break;
    case "%":
      t = "directive indicator character %";
      break;
    case "|":
    case ">": {
      t = `block scalar indicator ${s[0]}`;
      break;
    }
    case "@":
    case "`": {
      t = `reserved character ${s[0]}`;
      break;
    }
  }
  return t && e(0, "BAD_SCALAR_START", `Plain value cannot start with ${t}`), Jn(s);
}
function no(s, e) {
  return (s[s.length - 1] !== "'" || s.length === 1) && e(s.length, "MISSING_CHAR", "Missing closing 'quote"), Jn(s.slice(1, -1)).replace(/''/g, "'");
}
function Jn(s) {
  const e = /(.*?)\r?\n/sy;
  let t = e.exec(s);
  if (!t)
    return s;
  let n, i;
  try {
    n = new RegExp("(?<![ 	])[ 	]+$"), i = new RegExp("^[ 	]+|(?<![ 	])[ 	]+$", "g");
  } catch {
    n = /[ \t]+$/, i = /^[ \t]+|[ \t]+$/g;
  }
  let l = t[1].replace(n, ""), o = " ", a = e.lastIndex;
  for (; t = e.exec(s); ) {
    const f = t[1].replace(i, "");
    f === "" ? o === `
` ? l += o : o = `
` : (l += o + f, o = " "), a = e.lastIndex;
  }
  const r = /[ \t]*(.*)/sy;
  return r.lastIndex = a, t = r.exec(s), l + o + (t?.[1] ?? "");
}
function io(s, e) {
  let t = "";
  for (let n = 1; n < s.length - 1; ++n) {
    const i = s[n];
    if (!(i === "\r" && s[n + 1] === `
`))
      if (i === `
`) {
        const { fold: l, offset: o } = lo(s, n);
        t += l, n = o;
      } else if (i === "\\") {
        let l = s[++n];
        const o = oo[l];
        if (o)
          t += o;
        else if (l === `
`)
          for (l = s[n + 1]; l === " " || l === "	"; )
            l = s[++n + 1];
        else if (l === "\r" && s[n + 1] === `
`)
          for (l = s[++n + 1]; l === " " || l === "	"; )
            l = s[++n + 1];
        else if (l === "x" || l === "u" || l === "U") {
          const a = l === "x" ? 2 : l === "u" ? 4 : 8;
          t += ao(s, n + 1, a, e), n += a;
        } else {
          const a = s.substr(n - 1, 2);
          e(n - 1, "BAD_DQ_ESCAPE", `Invalid escape sequence ${a}`), t += a;
        }
      } else if (i === " " || i === "	") {
        const l = n;
        let o = s[n + 1];
        for (; o === " " || o === "	"; )
          o = s[++n + 1];
        o !== `
` && !(o === "\r" && s[n + 2] === `
`) && (t += n > l ? s.slice(l, n + 1) : i);
      } else
        t += i;
  }
  return (s[s.length - 1] !== '"' || s.length === 1) && e(s.length, "MISSING_CHAR", 'Missing closing "quote'), t;
}
function lo(s, e) {
  let t = "", n = s[e + 1];
  for (; (n === " " || n === "	" || n === `
` || n === "\r") && !(n === "\r" && s[e + 2] !== `
`); )
    n === `
` && (t += `
`), e += 1, n = s[e + 1];
  return t || (t = " "), { fold: t, offset: e };
}
const oo = {
  0: "\0",
  // null character
  a: "\x07",
  // bell character
  b: "\b",
  // backspace
  e: "\x1B",
  // escape character
  f: "\f",
  // form feed
  n: `
`,
  // line feed
  r: "\r",
  // carriage return
  t: "	",
  // horizontal tab
  v: "\v",
  // vertical tab
  N: "",
  // Unicode next line
  _: " ",
  // Unicode non-breaking space
  L: "\u2028",
  // Unicode line separator
  P: "\u2029",
  // Unicode paragraph separator
  " ": " ",
  '"': '"',
  "/": "/",
  "\\": "\\",
  "	": "	"
};
function ao(s, e, t, n) {
  const i = s.substr(e, t), o = i.length === t && /^[0-9a-fA-F]+$/.test(i) ? parseInt(i, 16) : NaN;
  try {
    return String.fromCodePoint(o);
  } catch {
    const a = s.substr(e - 2, t + 2);
    return n(e - 2, "BAD_DQ_ESCAPE", `Invalid escape sequence ${a}`), a;
  }
}
function Yn(s, e, t, n) {
  const { value: i, type: l, comment: o, range: a } = e.type === "block-scalar" ? Xl(s, e, n) : to(e, s.options.strict, n), r = t ? s.directives.tagName(t.source, (h) => n(t, "TAG_RESOLVE_FAILED", h)) : null;
  let f;
  s.options.stringKeys && s.atKey ? f = s.schema[ve] : r ? f = ro(s.schema, i, r, t, n) : e.type === "scalar" ? f = co(s, i, e, n) : f = s.schema[ve];
  let k;
  try {
    const h = f.resolve(i, (g) => n(t ?? e, "TAG_RESOLVE_FAILED", g), s.options);
    k = U(h) ? h : new _(h);
  } catch (h) {
    const g = h instanceof Error ? h.message : String(h);
    n(t ?? e, "TAG_RESOLVE_FAILED", g), k = new _(i);
  }
  return k.range = a, k.source = i, l && (k.type = l), r && (k.tag = r), f.format && (k.format = f.format), o && (k.comment = o), k;
}
function ro(s, e, t, n, i) {
  if (t === "!")
    return s[ve];
  const l = [];
  for (const a of s.tags)
    if (!a.collection && a.tag === t)
      if (a.default && a.test)
        l.push(a);
      else
        return a;
  for (const a of l)
    if (a.test?.test(e))
      return a;
  const o = s.knownTags[t];
  return o && !o.collection ? (s.tags.push(Object.assign({}, o, { default: !1, test: void 0 })), o) : (i(n, "TAG_RESOLVE_FAILED", `Unresolved tag: ${t}`, t !== "tag:yaml.org,2002:str"), s[ve]);
}
function co({ atKey: s, directives: e, schema: t }, n, i, l) {
  const o = t.tags.find((a) => (a.default === !0 || s && a.default === "key") && a.test?.test(n)) || t[ve];
  if (t.compat) {
    const a = t.compat.find((r) => r.default && r.test?.test(n)) ?? t[ve];
    if (o.tag !== a.tag) {
      const r = e.tagString(o.tag), f = e.tagString(a.tag), k = `Value may be parsed as either ${r} or ${f}`;
      l(i, "TAG_RESOLVE_FAILED", k, !0);
    }
  }
  return o;
}
function uo(s, e, t) {
  if (e) {
    t ?? (t = e.length);
    for (let n = t - 1; n >= 0; --n) {
      let i = e[n];
      switch (i.type) {
        case "space":
        case "comment":
        case "newline":
          s -= i.source.length;
          continue;
      }
      for (i = e[++n]; i?.type === "space"; )
        s += i.source.length, i = e[++n];
      break;
    }
  }
  return s;
}
const fo = { composeNode: Gn, composeEmptyNode: zs };
function Gn(s, e, t, n) {
  const i = s.atKey, { spaceBefore: l, comment: o, anchor: a, tag: r } = t;
  let f, k = !0;
  switch (e.type) {
    case "alias":
      f = ho(s, e, n), (a || r) && n(e, "ALIAS_PROPS", "An alias node must not specify any properties");
      break;
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "block-scalar":
      f = Yn(s, e, r, n), a && (f.anchor = a.source.substring(1));
      break;
    case "block-map":
    case "block-seq":
    case "flow-collection":
      try {
        f = Wl(fo, s, e, t, n), a && (f.anchor = a.source.substring(1));
      } catch (h) {
        const g = h instanceof Error ? h.message : String(h);
        n(e, "RESOURCE_EXHAUSTION", g);
      }
      break;
    default: {
      const h = e.type === "error" ? e.message : `Unsupported token (type: ${e.type})`;
      n(e, "UNEXPECTED_TOKEN", h), k = !1;
    }
  }
  return f ?? (f = zs(s, e.offset, void 0, null, t, n)), a && f.anchor === "" && n(a, "BAD_ALIAS", "Anchor cannot be an empty string"), i && s.options.stringKeys && (!U(f) || typeof f.value != "string" || f.tag && f.tag !== "tag:yaml.org,2002:str") && n(r ?? e, "NON_STRING_KEY", "With stringKeys, all keys must be strings"), l && (f.spaceBefore = !0), o && (e.type === "scalar" && e.source === "" ? f.comment = o : f.commentBefore = o), s.options.keepSourceTokens && k && (f.srcToken = e), f;
}
function zs(s, e, t, n, { spaceBefore: i, comment: l, anchor: o, tag: a, end: r }, f) {
  const k = {
    type: "scalar",
    offset: uo(e, t, n),
    indent: -1,
    source: ""
  }, h = Yn(s, k, a, f);
  return o && (h.anchor = o.source.substring(1), h.anchor === "" && f(o, "BAD_ALIAS", "Anchor cannot be an empty string")), i && (h.spaceBefore = !0), l && (h.comment = l, h.range[2] = r), h;
}
function ho({ options: s }, { offset: e, source: t, end: n }, i) {
  const l = new Ms(t.substring(1));
  l.source === "" && i(e, "BAD_ALIAS", "Alias cannot be an empty string"), l.source.endsWith(":") && i(e + t.length - 1, "BAD_ALIAS", "Alias ending in : is ambiguous", !0);
  const o = e + t.length, a = Ot(n, o, s.strict, i);
  return l.range = [e, o, a.offset], a.comment && (l.comment = a.comment), l;
}
function po(s, e, { offset: t, start: n, value: i, end: l }, o) {
  const a = Object.assign({ _directives: e }, s), r = new ss(void 0, a), f = {
    atKey: !1,
    atRoot: !0,
    directives: r.directives,
    options: r.options,
    schema: r.schema
  }, k = it(n, {
    indicator: "doc-start",
    next: i ?? l?.[0],
    offset: t,
    onError: o,
    parentIndent: 0,
    startOnNewline: !0
  });
  k.found && (r.directives.docStart = !0, i && (i.type === "block-map" || i.type === "block-seq") && !k.hasNewline && o(k.end, "MISSING_CHAR", "Block collection cannot start on same line with directives-end marker")), r.contents = i ? Gn(f, i, k, o) : zs(f, k.end, n, null, k, o);
  const h = r.contents.range[2], g = Ot(l, h, !1, o);
  return g.comment && (r.comment = g.comment), r.range = [t, h, g.offset], r;
}
function gt(s) {
  if (typeof s == "number")
    return [s, s + 1];
  if (Array.isArray(s))
    return s.length === 2 ? s : [s[0], s[1]];
  const { offset: e, source: t } = s;
  return [e, e + (typeof t == "string" ? t.length : 1)];
}
function un(s) {
  let e = "", t = !1, n = !1;
  for (let i = 0; i < s.length; ++i) {
    const l = s[i];
    switch (l[0]) {
      case "#":
        e += (e === "" ? "" : n ? `

` : `
`) + (l.substring(1) || " "), t = !0, n = !1;
        break;
      case "%":
        s[i + 1]?.[0] !== "#" && (i += 1), t = !1;
        break;
      default:
        t || (n = !0), t = !1;
    }
  }
  return { comment: e, afterEmptyLine: n };
}
class mo {
  constructor(e = {}) {
    this.doc = null, this.atDirectives = !1, this.prelude = [], this.errors = [], this.warnings = [], this.onError = (t, n, i, l) => {
      const o = gt(t);
      l ? this.warnings.push(new Jl(o, n, i)) : this.errors.push(new vt(o, n, i));
    }, this.directives = new te({ version: e.version || "1.2" }), this.options = e;
  }
  decorate(e, t) {
    const { comment: n, afterEmptyLine: i } = un(this.prelude);
    if (n) {
      const l = e.contents;
      if (t)
        e.comment = e.comment ? `${e.comment}
${n}` : n;
      else if (i || e.directives.docStart || !l)
        e.commentBefore = n;
      else if (Y(l) && !l.flow && l.items.length > 0) {
        let o = l.items[0];
        Q(o) && (o = o.key);
        const a = o.commentBefore;
        o.commentBefore = a ? `${n}
${a}` : n;
      } else {
        const o = l.commentBefore;
        l.commentBefore = o ? `${n}
${o}` : n;
      }
    }
    if (t) {
      for (let l = 0; l < this.errors.length; ++l)
        e.errors.push(this.errors[l]);
      for (let l = 0; l < this.warnings.length; ++l)
        e.warnings.push(this.warnings[l]);
    } else
      e.errors = this.errors, e.warnings = this.warnings;
    this.prelude = [], this.errors = [], this.warnings = [];
  }
  /**
   * Current stream status information.
   *
   * Mostly useful at the end of input for an empty stream.
   */
  streamInfo() {
    return {
      comment: un(this.prelude).comment,
      directives: this.directives,
      errors: this.errors,
      warnings: this.warnings
    };
  }
  /**
   * Compose tokens into documents.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *compose(e, t = !1, n = -1) {
    for (const i of e)
      yield* this.next(i);
    yield* this.end(t, n);
  }
  /** Advance the composer by one CST token. */
  *next(e) {
    switch (e.type) {
      case "directive":
        this.directives.add(e.source, (t, n, i) => {
          const l = gt(e);
          l[0] += t, this.onError(l, "BAD_DIRECTIVE", n, i);
        }), this.prelude.push(e.source), this.atDirectives = !0;
        break;
      case "document": {
        const t = po(this.options, this.directives, e, this.onError);
        this.atDirectives && !t.directives.docStart && this.onError(e, "MISSING_CHAR", "Missing directives-end/doc-start indicator line"), this.decorate(t, !1), this.doc && (yield this.doc), this.doc = t, this.atDirectives = !1;
        break;
      }
      case "byte-order-mark":
      case "space":
        break;
      case "comment":
      case "newline":
        this.prelude.push(e.source);
        break;
      case "error": {
        const t = e.source ? `${e.message}: ${JSON.stringify(e.source)}` : e.message, n = new vt(gt(e), "UNEXPECTED_TOKEN", t);
        this.atDirectives || !this.doc ? this.errors.push(n) : this.doc.errors.push(n);
        break;
      }
      case "doc-end": {
        if (!this.doc) {
          const n = "Unexpected doc-end without preceding document";
          this.errors.push(new vt(gt(e), "UNEXPECTED_TOKEN", n));
          break;
        }
        this.doc.directives.docEnd = !0;
        const t = Ot(e.end, e.offset + e.source.length, this.doc.options.strict, this.onError);
        if (this.decorate(this.doc, !0), t.comment) {
          const n = this.doc.comment;
          this.doc.comment = n ? `${n}
${t.comment}` : t.comment;
        }
        this.doc.range[2] = t.offset;
        break;
      }
      default:
        this.errors.push(new vt(gt(e), "UNEXPECTED_TOKEN", `Unsupported token ${e.type}`));
    }
  }
  /**
   * Call at end of input to yield any remaining document.
   *
   * @param forceDoc - If the stream contains no document, still emit a final document including any comments and directives that would be applied to a subsequent document.
   * @param endOffset - Should be set if `forceDoc` is also set, to set the document range end and to indicate errors correctly.
   */
  *end(e = !1, t = -1) {
    if (this.doc)
      this.decorate(this.doc, !0), yield this.doc, this.doc = null;
    else if (e) {
      const n = Object.assign({ _directives: this.directives }, this.options), i = new ss(void 0, n);
      this.atDirectives && this.onError(t, "MISSING_CHAR", "Missing directives-end indicator line"), i.range = [0, t, t], this.decorate(i, !1), yield i;
    }
  }
}
const Qn = "\uFEFF", Wn = "", Xn = "", Ls = "";
function go(s) {
  switch (s) {
    case Qn:
      return "byte-order-mark";
    case Wn:
      return "doc-mode";
    case Xn:
      return "flow-error-end";
    case Ls:
      return "scalar";
    case "---":
      return "doc-start";
    case "...":
      return "doc-end";
    case "":
    case `
`:
    case `\r
`:
      return "newline";
    case "-":
      return "seq-item-ind";
    case "?":
      return "explicit-key-ind";
    case ":":
      return "map-value-ind";
    case "{":
      return "flow-map-start";
    case "}":
      return "flow-map-end";
    case "[":
      return "flow-seq-start";
    case "]":
      return "flow-seq-end";
    case ",":
      return "comma";
  }
  switch (s[0]) {
    case " ":
    case "	":
      return "space";
    case "#":
      return "comment";
    case "%":
      return "directive-line";
    case "*":
      return "alias";
    case "&":
      return "anchor";
    case "!":
      return "tag";
    case "'":
      return "single-quoted-scalar";
    case '"':
      return "double-quoted-scalar";
    case "|":
    case ">":
      return "block-scalar-header";
  }
  return null;
}
function de(s) {
  switch (s) {
    case void 0:
    case " ":
    case `
`:
    case "\r":
    case "	":
      return !0;
    default:
      return !1;
  }
}
const fn = new Set("0123456789ABCDEFabcdef"), yo = new Set("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-#;/?:@&=+$_.!~*'()"), jt = new Set(",[]{}"), vo = new Set(` ,[]{}
\r	`), Ns = (s) => !s || vo.has(s);
class bo {
  constructor() {
    this.atEnd = !1, this.blockScalarIndent = -1, this.blockScalarKeep = !1, this.buffer = "", this.flowKey = !1, this.flowLevel = 0, this.indentNext = 0, this.indentValue = 0, this.lineEndPos = null, this.next = null, this.pos = 0;
  }
  /**
   * Generate YAML tokens from the `source` string. If `incomplete`,
   * a part of the last line may be left as a buffer for the next call.
   *
   * @returns A generator of lexical tokens
   */
  *lex(e, t = !1) {
    if (e) {
      if (typeof e != "string")
        throw TypeError("source is not a string");
      this.buffer = this.buffer ? this.buffer + e : e, this.lineEndPos = null;
    }
    this.atEnd = !t;
    let n = this.next ?? "stream";
    for (; n && (t || this.hasChars(1)); )
      n = yield* this.parseNext(n);
  }
  atLineEnd() {
    let e = this.pos, t = this.buffer[e];
    for (; t === " " || t === "	"; )
      t = this.buffer[++e];
    return !t || t === "#" || t === `
` ? !0 : t === "\r" ? this.buffer[e + 1] === `
` : !1;
  }
  charAt(e) {
    return this.buffer[this.pos + e];
  }
  continueScalar(e) {
    let t = this.buffer[e];
    if (this.indentNext > 0) {
      let n = 0;
      for (; t === " "; )
        t = this.buffer[++n + e];
      if (t === "\r") {
        const i = this.buffer[n + e + 1];
        if (i === `
` || !i && !this.atEnd)
          return e + n + 1;
      }
      return t === `
` || n >= this.indentNext || !t && !this.atEnd ? e + n : -1;
    }
    if (t === "-" || t === ".") {
      const n = this.buffer.substr(e, 3);
      if ((n === "---" || n === "...") && de(this.buffer[e + 3]))
        return -1;
    }
    return e;
  }
  getLine() {
    let e = this.lineEndPos;
    return (typeof e != "number" || e !== -1 && e < this.pos) && (e = this.buffer.indexOf(`
`, this.pos), this.lineEndPos = e), e === -1 ? this.atEnd ? this.buffer.substring(this.pos) : null : (this.buffer[e - 1] === "\r" && (e -= 1), this.buffer.substring(this.pos, e));
  }
  hasChars(e) {
    return this.pos + e <= this.buffer.length;
  }
  setNext(e) {
    return this.buffer = this.buffer.substring(this.pos), this.pos = 0, this.lineEndPos = null, this.next = e, null;
  }
  peek(e) {
    return this.buffer.substr(this.pos, e);
  }
  *parseNext(e) {
    switch (e) {
      case "stream":
        return yield* this.parseStream();
      case "line-start":
        return yield* this.parseLineStart();
      case "block-start":
        return yield* this.parseBlockStart();
      case "doc":
        return yield* this.parseDocument();
      case "flow":
        return yield* this.parseFlowCollection();
      case "quoted-scalar":
        return yield* this.parseQuotedScalar();
      case "block-scalar":
        return yield* this.parseBlockScalar();
      case "plain-scalar":
        return yield* this.parsePlainScalar();
    }
  }
  *parseStream() {
    let e = this.getLine();
    if (e === null)
      return this.setNext("stream");
    if (e[0] === Qn && (yield* this.pushCount(1), e = e.substring(1)), e[0] === "%") {
      let t = e.length, n = e.indexOf("#");
      for (; n !== -1; ) {
        const l = e[n - 1];
        if (l === " " || l === "	") {
          t = n - 1;
          break;
        } else
          n = e.indexOf("#", n + 1);
      }
      for (; ; ) {
        const l = e[t - 1];
        if (l === " " || l === "	")
          t -= 1;
        else
          break;
      }
      const i = (yield* this.pushCount(t)) + (yield* this.pushSpaces(!0));
      return yield* this.pushCount(e.length - i), this.pushNewline(), "stream";
    }
    if (this.atLineEnd()) {
      const t = yield* this.pushSpaces(!0);
      return yield* this.pushCount(e.length - t), yield* this.pushNewline(), "stream";
    }
    return yield Wn, yield* this.parseLineStart();
  }
  *parseLineStart() {
    const e = this.charAt(0);
    if (!e && !this.atEnd)
      return this.setNext("line-start");
    if (e === "-" || e === ".") {
      if (!this.atEnd && !this.hasChars(4))
        return this.setNext("line-start");
      const t = this.peek(3);
      if ((t === "---" || t === "...") && de(this.charAt(3)))
        return yield* this.pushCount(3), this.indentValue = 0, this.indentNext = 0, t === "---" ? "doc" : "stream";
    }
    return this.indentValue = yield* this.pushSpaces(!1), this.indentNext > this.indentValue && !de(this.charAt(1)) && (this.indentNext = this.indentValue), yield* this.parseBlockStart();
  }
  *parseBlockStart() {
    const [e, t] = this.peek(2);
    if (!t && !this.atEnd)
      return this.setNext("block-start");
    if ((e === "-" || e === "?" || e === ":") && de(t)) {
      const n = (yield* this.pushCount(1)) + (yield* this.pushSpaces(!0));
      return this.indentNext = this.indentValue + 1, this.indentValue += n, "block-start";
    }
    return "doc";
  }
  *parseDocument() {
    yield* this.pushSpaces(!0);
    const e = this.getLine();
    if (e === null)
      return this.setNext("doc");
    let t = yield* this.pushIndicators();
    switch (e[t]) {
      case "#":
        yield* this.pushCount(e.length - t);
      // fallthrough
      case void 0:
        return yield* this.pushNewline(), yield* this.parseLineStart();
      case "{":
      case "[":
        return yield* this.pushCount(1), this.flowKey = !1, this.flowLevel = 1, "flow";
      case "}":
      case "]":
        return yield* this.pushCount(1), "doc";
      case "*":
        return yield* this.pushUntil(Ns), "doc";
      case '"':
      case "'":
        return yield* this.parseQuotedScalar();
      case "|":
      case ">":
        return t += yield* this.parseBlockScalarHeader(), t += yield* this.pushSpaces(!0), yield* this.pushCount(e.length - t), yield* this.pushNewline(), yield* this.parseBlockScalar();
      default:
        return yield* this.parsePlainScalar();
    }
  }
  *parseFlowCollection() {
    let e, t, n = -1;
    do
      e = yield* this.pushNewline(), e > 0 ? (t = yield* this.pushSpaces(!1), this.indentValue = n = t) : t = 0, t += yield* this.pushSpaces(!0);
    while (e + t > 0);
    const i = this.getLine();
    if (i === null)
      return this.setNext("flow");
    if ((n !== -1 && n < this.indentNext && i[0] !== "#" || n === 0 && (i.startsWith("---") || i.startsWith("...")) && de(i[3])) && !(n === this.indentNext - 1 && this.flowLevel === 1 && (i[0] === "]" || i[0] === "}")))
      return this.flowLevel = 0, yield Xn, yield* this.parseLineStart();
    let l = 0;
    for (; i[l] === ","; )
      l += yield* this.pushCount(1), l += yield* this.pushSpaces(!0), this.flowKey = !1;
    switch (l += yield* this.pushIndicators(), i[l]) {
      case void 0:
        return "flow";
      case "#":
        return yield* this.pushCount(i.length - l), "flow";
      case "{":
      case "[":
        return yield* this.pushCount(1), this.flowKey = !1, this.flowLevel += 1, "flow";
      case "}":
      case "]":
        return yield* this.pushCount(1), this.flowKey = !0, this.flowLevel -= 1, this.flowLevel ? "flow" : "doc";
      case "*":
        return yield* this.pushUntil(Ns), "flow";
      case '"':
      case "'":
        return this.flowKey = !0, yield* this.parseQuotedScalar();
      case ":": {
        const o = this.charAt(1);
        if (this.flowKey || de(o) || o === ",")
          return this.flowKey = !1, yield* this.pushCount(1), yield* this.pushSpaces(!0), "flow";
      }
      // fallthrough
      default:
        return this.flowKey = !1, yield* this.parsePlainScalar();
    }
  }
  *parseQuotedScalar() {
    const e = this.charAt(0);
    let t = this.buffer.indexOf(e, this.pos + 1);
    if (e === "'")
      for (; t !== -1 && this.buffer[t + 1] === "'"; )
        t = this.buffer.indexOf("'", t + 2);
    else
      for (; t !== -1; ) {
        let l = 0;
        for (; this.buffer[t - 1 - l] === "\\"; )
          l += 1;
        if (l % 2 === 0)
          break;
        t = this.buffer.indexOf('"', t + 1);
      }
    const n = this.buffer.substring(0, t);
    let i = n.indexOf(`
`, this.pos);
    if (i !== -1) {
      for (; i !== -1; ) {
        const l = this.continueScalar(i + 1);
        if (l === -1)
          break;
        i = n.indexOf(`
`, l);
      }
      i !== -1 && (t = i - (n[i - 1] === "\r" ? 2 : 1));
    }
    if (t === -1) {
      if (!this.atEnd)
        return this.setNext("quoted-scalar");
      t = this.buffer.length;
    }
    return yield* this.pushToIndex(t + 1, !1), this.flowLevel ? "flow" : "doc";
  }
  *parseBlockScalarHeader() {
    this.blockScalarIndent = -1, this.blockScalarKeep = !1;
    let e = this.pos;
    for (; ; ) {
      const t = this.buffer[++e];
      if (t === "+")
        this.blockScalarKeep = !0;
      else if (t > "0" && t <= "9")
        this.blockScalarIndent = Number(t) - 1;
      else if (t !== "-")
        break;
    }
    return yield* this.pushUntil((t) => de(t) || t === "#");
  }
  *parseBlockScalar() {
    let e = this.pos - 1, t = 0, n;
    e: for (let l = this.pos; n = this.buffer[l]; ++l)
      switch (n) {
        case " ":
          t += 1;
          break;
        case `
`:
          e = l, t = 0;
          break;
        case "\r": {
          const o = this.buffer[l + 1];
          if (!o && !this.atEnd)
            return this.setNext("block-scalar");
          if (o === `
`)
            break;
        }
        // fallthrough
        default:
          break e;
      }
    if (!n && !this.atEnd)
      return this.setNext("block-scalar");
    if (t >= this.indentNext) {
      this.blockScalarIndent === -1 ? this.indentNext = t : this.indentNext = this.blockScalarIndent + (this.indentNext === 0 ? 1 : this.indentNext);
      do {
        const l = this.continueScalar(e + 1);
        if (l === -1)
          break;
        e = this.buffer.indexOf(`
`, l);
      } while (e !== -1);
      if (e === -1) {
        if (!this.atEnd)
          return this.setNext("block-scalar");
        e = this.buffer.length;
      }
    }
    let i = e + 1;
    for (n = this.buffer[i]; n === " "; )
      n = this.buffer[++i];
    if (n === "	") {
      for (; n === "	" || n === " " || n === "\r" || n === `
`; )
        n = this.buffer[++i];
      e = i - 1;
    } else if (!this.blockScalarKeep)
      do {
        let l = e - 1, o = this.buffer[l];
        o === "\r" && (o = this.buffer[--l]);
        const a = l;
        for (; o === " "; )
          o = this.buffer[--l];
        if (o === `
` && l >= this.pos && l + 1 + t > a)
          e = l;
        else
          break;
      } while (!0);
    return yield Ls, yield* this.pushToIndex(e + 1, !0), yield* this.parseLineStart();
  }
  *parsePlainScalar() {
    const e = this.flowLevel > 0;
    let t = this.pos - 1, n = this.pos - 1, i;
    for (; i = this.buffer[++n]; )
      if (i === ":") {
        const l = this.buffer[n + 1];
        if (de(l) || e && jt.has(l))
          break;
        t = n;
      } else if (de(i)) {
        let l = this.buffer[n + 1];
        if (i === "\r" && (l === `
` ? (n += 1, i = `
`, l = this.buffer[n + 1]) : t = n), l === "#" || e && jt.has(l))
          break;
        if (i === `
`) {
          const o = this.continueScalar(n + 1);
          if (o === -1)
            break;
          n = Math.max(n, o - 2);
        }
      } else {
        if (e && jt.has(i))
          break;
        t = n;
      }
    return !i && !this.atEnd ? this.setNext("plain-scalar") : (yield Ls, yield* this.pushToIndex(t + 1, !0), e ? "flow" : "doc");
  }
  *pushCount(e) {
    return e > 0 ? (yield this.buffer.substr(this.pos, e), this.pos += e, e) : 0;
  }
  *pushToIndex(e, t) {
    const n = this.buffer.slice(this.pos, e);
    return n ? (yield n, this.pos += n.length, n.length) : (t && (yield ""), 0);
  }
  *pushIndicators() {
    let e = 0;
    e: for (; ; ) {
      switch (this.charAt(0)) {
        case "!":
          e += yield* this.pushTag(), e += yield* this.pushSpaces(!0);
          continue e;
        case "&":
          e += yield* this.pushUntil(Ns), e += yield* this.pushSpaces(!0);
          continue e;
        case "-":
        // this is an error
        case "?":
        // this is an error outside flow collections
        case ":": {
          const t = this.flowLevel > 0, n = this.charAt(1);
          if (de(n) || t && jt.has(n)) {
            t ? this.flowKey && (this.flowKey = !1) : this.indentNext = this.indentValue + 1, e += yield* this.pushCount(1), e += yield* this.pushSpaces(!0);
            continue e;
          }
        }
      }
      break e;
    }
    return e;
  }
  *pushTag() {
    if (this.charAt(1) === "<") {
      let e = this.pos + 2, t = this.buffer[e];
      for (; !de(t) && t !== ">"; )
        t = this.buffer[++e];
      return yield* this.pushToIndex(t === ">" ? e + 1 : e, !1);
    } else {
      let e = this.pos + 1, t = this.buffer[e];
      for (; t; )
        if (yo.has(t))
          t = this.buffer[++e];
        else if (t === "%" && fn.has(this.buffer[e + 1]) && fn.has(this.buffer[e + 2]))
          t = this.buffer[e += 3];
        else
          break;
      return yield* this.pushToIndex(e, !1);
    }
  }
  *pushNewline() {
    const e = this.buffer[this.pos];
    return e === `
` ? yield* this.pushCount(1) : e === "\r" && this.charAt(1) === `
` ? yield* this.pushCount(2) : 0;
  }
  *pushSpaces(e) {
    let t = this.pos - 1, n;
    do
      n = this.buffer[++t];
    while (n === " " || e && n === "	");
    const i = t - this.pos;
    return i > 0 && (yield this.buffer.substr(this.pos, i), this.pos = t), i;
  }
  *pushUntil(e) {
    let t = this.pos, n = this.buffer[t];
    for (; !e(n); )
      n = this.buffer[++t];
    return yield* this.pushToIndex(t, !1);
  }
}
class ko {
  constructor() {
    this.lineStarts = [], this.addNewLine = (e) => this.lineStarts.push(e), this.linePos = (e) => {
      let t = 0, n = this.lineStarts.length;
      for (; t < n; ) {
        const l = t + n >> 1;
        this.lineStarts[l] < e ? t = l + 1 : n = l;
      }
      if (this.lineStarts[t] === e)
        return { line: t + 1, col: 1 };
      if (t === 0)
        return { line: 0, col: e };
      const i = this.lineStarts[t - 1];
      return { line: t, col: e - i + 1 };
    };
  }
}
function $e(s, e) {
  for (let t = 0; t < s.length; ++t)
    if (s[t].type === e)
      return !0;
  return !1;
}
function dn(s) {
  for (let e = 0; e < s.length; ++e)
    switch (s[e].type) {
      case "space":
      case "comment":
      case "newline":
        break;
      default:
        return e;
    }
  return -1;
}
function Zn(s) {
  switch (s?.type) {
    case "alias":
    case "scalar":
    case "single-quoted-scalar":
    case "double-quoted-scalar":
    case "flow-collection":
      return !0;
    default:
      return !1;
  }
}
function Kt(s) {
  switch (s.type) {
    case "document":
      return s.start;
    case "block-map": {
      const e = s.items[s.items.length - 1];
      return e.sep ?? e.start;
    }
    case "block-seq":
      return s.items[s.items.length - 1].start;
    /* istanbul ignore next should not happen */
    default:
      return [];
  }
}
function Ge(s) {
  if (s.length === 0)
    return [];
  let e = s.length;
  e: for (; --e >= 0; )
    switch (s[e].type) {
      case "doc-start":
      case "explicit-key-ind":
      case "map-value-ind":
      case "seq-item-ind":
      case "newline":
        break e;
    }
  for (; s[++e]?.type === "space"; )
    ;
  return s.splice(e, s.length);
}
function Ht(s, e) {
  if (e.length < 1e5)
    Array.prototype.push.apply(s, e);
  else
    for (let t = 0; t < e.length; ++t)
      s.push(e[t]);
}
function hn(s) {
  if (s.start.type === "flow-seq-start")
    for (const e of s.items)
      e.sep && !e.value && !$e(e.start, "explicit-key-ind") && !$e(e.sep, "map-value-ind") && (e.key && (e.value = e.key), delete e.key, Zn(e.value) ? e.value.end ? Ht(e.value.end, e.sep) : e.value.end = e.sep : Ht(e.start, e.sep), delete e.sep);
}
class wo {
  /**
   * @param onNewLine - If defined, called separately with the start position of
   *   each new line (in `parse()`, including the start of input).
   */
  constructor(e) {
    this.atNewLine = !0, this.atScalar = !1, this.indent = 0, this.offset = 0, this.onKeyLine = !1, this.stack = [], this.source = "", this.type = "", this.lexer = new bo(), this.onNewLine = e;
  }
  /**
   * Parse `source` as a YAML stream.
   * If `incomplete`, a part of the last line may be left as a buffer for the next call.
   *
   * Errors are not thrown, but yielded as `{ type: 'error', message }` tokens.
   *
   * @returns A generator of tokens representing each directive, document, and other structure.
   */
  *parse(e, t = !1) {
    this.onNewLine && this.offset === 0 && this.onNewLine(0);
    for (const n of this.lexer.lex(e, t))
      yield* this.next(n);
    t || (yield* this.end());
  }
  /**
   * Advance the parser by the `source` of one lexical token.
   */
  *next(e) {
    if (this.source = e, this.atScalar) {
      this.atScalar = !1, yield* this.step(), this.offset += e.length;
      return;
    }
    const t = go(e);
    if (t)
      if (t === "scalar")
        this.atNewLine = !1, this.atScalar = !0, this.type = "scalar";
      else {
        switch (this.type = t, yield* this.step(), t) {
          case "newline":
            this.atNewLine = !0, this.indent = 0, this.onNewLine && this.onNewLine(this.offset + e.length);
            break;
          case "space":
            this.atNewLine && e[0] === " " && (this.indent += e.length);
            break;
          case "explicit-key-ind":
          case "map-value-ind":
          case "seq-item-ind":
            this.atNewLine && (this.indent += e.length);
            break;
          case "doc-mode":
          case "flow-error-end":
            return;
          default:
            this.atNewLine = !1;
        }
        this.offset += e.length;
      }
    else {
      const n = `Not a YAML token: ${e}`;
      yield* this.pop({ type: "error", offset: this.offset, message: n, source: e }), this.offset += e.length;
    }
  }
  /** Call at end of input to push out any remaining constructions */
  *end() {
    for (; this.stack.length > 0; )
      yield* this.pop();
  }
  get sourceToken() {
    return {
      type: this.type,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
  }
  *step() {
    const e = this.peek(1);
    if (this.type === "doc-end" && e?.type !== "doc-end") {
      for (; this.stack.length > 0; )
        yield* this.pop();
      this.stack.push({
        type: "doc-end",
        offset: this.offset,
        source: this.source
      });
      return;
    }
    if (!e)
      return yield* this.stream();
    switch (e.type) {
      case "document":
        return yield* this.document(e);
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return yield* this.scalar(e);
      case "block-scalar":
        return yield* this.blockScalar(e);
      case "block-map":
        return yield* this.blockMap(e);
      case "block-seq":
        return yield* this.blockSequence(e);
      case "flow-collection":
        return yield* this.flowCollection(e);
      case "doc-end":
        return yield* this.documentEnd(e);
    }
    yield* this.pop();
  }
  peek(e) {
    return this.stack[this.stack.length - e];
  }
  *pop(e) {
    const t = e ?? this.stack.pop();
    if (!t)
      yield { type: "error", offset: this.offset, source: "", message: "Tried to pop an empty stack" };
    else if (this.stack.length === 0)
      yield t;
    else {
      const n = this.peek(1);
      switch (t.type === "block-scalar" ? t.indent = "indent" in n ? n.indent : 0 : t.type === "flow-collection" && n.type === "document" && (t.indent = 0), t.type === "flow-collection" && hn(t), n.type) {
        case "document":
          n.value = t;
          break;
        case "block-scalar":
          n.props.push(t);
          break;
        case "block-map": {
          const i = n.items[n.items.length - 1];
          if (i.value) {
            n.items.push({ start: [], key: t, sep: [] }), this.onKeyLine = !0;
            return;
          } else if (i.sep)
            i.value = t;
          else {
            Object.assign(i, { key: t, sep: [] }), this.onKeyLine = !i.explicitKey;
            return;
          }
          break;
        }
        case "block-seq": {
          const i = n.items[n.items.length - 1];
          i.value ? n.items.push({ start: [], value: t }) : i.value = t;
          break;
        }
        case "flow-collection": {
          const i = n.items[n.items.length - 1];
          !i || i.value ? n.items.push({ start: [], key: t, sep: [] }) : i.sep ? i.value = t : Object.assign(i, { key: t, sep: [] });
          return;
        }
        /* istanbul ignore next should not happen */
        default:
          yield* this.pop(), yield* this.pop(t);
      }
      if ((n.type === "document" || n.type === "block-map" || n.type === "block-seq") && (t.type === "block-map" || t.type === "block-seq")) {
        const i = t.items[t.items.length - 1];
        i && !i.sep && !i.value && i.start.length > 0 && dn(i.start) === -1 && (t.indent === 0 || i.start.every((l) => l.type !== "comment" || l.indent < t.indent)) && (n.type === "document" ? n.end = i.start : n.items.push({ start: i.start }), t.items.splice(-1, 1));
      }
    }
  }
  *stream() {
    switch (this.type) {
      case "directive-line":
        yield { type: "directive", offset: this.offset, source: this.source };
        return;
      case "byte-order-mark":
      case "space":
      case "comment":
      case "newline":
        yield this.sourceToken;
        return;
      case "doc-mode":
      case "doc-start": {
        const e = {
          type: "document",
          offset: this.offset,
          start: []
        };
        this.type === "doc-start" && e.start.push(this.sourceToken), this.stack.push(e);
        return;
      }
    }
    yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML stream`,
      source: this.source
    };
  }
  *document(e) {
    if (e.value)
      return yield* this.lineEnd(e);
    switch (this.type) {
      case "doc-start": {
        dn(e.start) !== -1 ? (yield* this.pop(), yield* this.step()) : e.start.push(this.sourceToken);
        return;
      }
      case "anchor":
      case "tag":
      case "space":
      case "comment":
      case "newline":
        e.start.push(this.sourceToken);
        return;
    }
    const t = this.startBlockValue(e);
    t ? this.stack.push(t) : yield {
      type: "error",
      offset: this.offset,
      message: `Unexpected ${this.type} token in YAML document`,
      source: this.source
    };
  }
  *scalar(e) {
    if (this.type === "map-value-ind") {
      const t = Kt(this.peek(2)), n = Ge(t);
      let i;
      e.end ? (i = e.end, i.push(this.sourceToken), delete e.end) : i = [this.sourceToken];
      const l = {
        type: "block-map",
        offset: e.offset,
        indent: e.indent,
        items: [{ start: n, key: e, sep: i }]
      };
      this.onKeyLine = !0, this.stack[this.stack.length - 1] = l;
    } else
      yield* this.lineEnd(e);
  }
  *blockScalar(e) {
    switch (this.type) {
      case "space":
      case "comment":
      case "newline":
        e.props.push(this.sourceToken);
        return;
      case "scalar":
        if (e.source = this.source, this.atNewLine = !0, this.indent = 0, this.onNewLine) {
          let t = this.source.indexOf(`
`) + 1;
          for (; t !== 0; )
            this.onNewLine(this.offset + t), t = this.source.indexOf(`
`, t) + 1;
        }
        yield* this.pop();
        break;
      /* istanbul ignore next should not happen */
      default:
        yield* this.pop(), yield* this.step();
    }
  }
  *blockMap(e) {
    const t = e.items[e.items.length - 1];
    switch (this.type) {
      case "newline":
        if (this.onKeyLine = !1, t.value) {
          const n = "end" in t.value ? t.value.end : void 0;
          (Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment" ? n?.push(this.sourceToken) : e.items.push({ start: [this.sourceToken] });
        } else t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (t.value)
          e.items.push({ start: [this.sourceToken] });
        else if (t.sep)
          t.sep.push(this.sourceToken);
        else {
          if (this.atIndentedComment(t.start, e.indent)) {
            const i = e.items[e.items.length - 2]?.value?.end;
            if (Array.isArray(i)) {
              Ht(i, t.start), i.push(this.sourceToken), e.items.pop();
              return;
            }
          }
          t.start.push(this.sourceToken);
        }
        return;
    }
    if (this.indent >= e.indent) {
      const n = !this.onKeyLine && this.indent === e.indent, i = n && (t.sep || t.explicitKey) && this.type !== "seq-item-ind";
      let l = [];
      if (i && t.sep && !t.value) {
        const o = [];
        for (let a = 0; a < t.sep.length; ++a) {
          const r = t.sep[a];
          switch (r.type) {
            case "newline":
              o.push(a);
              break;
            case "space":
              break;
            case "comment":
              r.indent > e.indent && (o.length = 0);
              break;
            default:
              o.length = 0;
          }
        }
        o.length >= 2 && (l = t.sep.splice(o[1]));
      }
      switch (this.type) {
        case "anchor":
        case "tag":
          i || t.value ? (l.push(this.sourceToken), e.items.push({ start: l }), this.onKeyLine = !0) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
          return;
        case "explicit-key-ind":
          !t.sep && !t.explicitKey ? (t.start.push(this.sourceToken), t.explicitKey = !0) : i || t.value ? (l.push(this.sourceToken), e.items.push({ start: l, explicitKey: !0 })) : this.stack.push({
            type: "block-map",
            offset: this.offset,
            indent: this.indent,
            items: [{ start: [this.sourceToken], explicitKey: !0 }]
          }), this.onKeyLine = !0;
          return;
        case "map-value-ind":
          if (t.explicitKey)
            if (t.sep)
              if (t.value)
                e.items.push({ start: [], key: null, sep: [this.sourceToken] });
              else if ($e(t.sep, "map-value-ind"))
                this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: l, key: null, sep: [this.sourceToken] }]
                });
              else if (Zn(t.key) && !$e(t.sep, "newline")) {
                const o = Ge(t.start), a = t.key, r = t.sep;
                r.push(this.sourceToken), delete t.key, delete t.sep, this.stack.push({
                  type: "block-map",
                  offset: this.offset,
                  indent: this.indent,
                  items: [{ start: o, key: a, sep: r }]
                });
              } else l.length > 0 ? t.sep = t.sep.concat(l, this.sourceToken) : t.sep.push(this.sourceToken);
            else if ($e(t.start, "newline"))
              Object.assign(t, { key: null, sep: [this.sourceToken] });
            else {
              const o = Ge(t.start);
              this.stack.push({
                type: "block-map",
                offset: this.offset,
                indent: this.indent,
                items: [{ start: o, key: null, sep: [this.sourceToken] }]
              });
            }
          else
            t.sep ? t.value || i ? e.items.push({ start: l, key: null, sep: [this.sourceToken] }) : $e(t.sep, "map-value-ind") ? this.stack.push({
              type: "block-map",
              offset: this.offset,
              indent: this.indent,
              items: [{ start: [], key: null, sep: [this.sourceToken] }]
            }) : t.sep.push(this.sourceToken) : Object.assign(t, { key: null, sep: [this.sourceToken] });
          this.onKeyLine = !0;
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const o = this.flowScalar(this.type);
          i || t.value ? (e.items.push({ start: l, key: o, sep: [] }), this.onKeyLine = !0) : t.sep ? this.stack.push(o) : (Object.assign(t, { key: o, sep: [] }), this.onKeyLine = !0);
          return;
        }
        default: {
          const o = this.startBlockValue(e);
          if (o) {
            if (o.type === "block-seq") {
              if (!t.explicitKey && t.sep && !$e(t.sep, "newline")) {
                yield* this.pop({
                  type: "error",
                  offset: this.offset,
                  message: "Unexpected block-seq-ind on same line with key",
                  source: this.source
                });
                return;
              }
            } else n && e.items.push({ start: l });
            this.stack.push(o);
            return;
          }
        }
      }
    }
    yield* this.pop(), yield* this.step();
  }
  *blockSequence(e) {
    const t = e.items[e.items.length - 1];
    switch (this.type) {
      case "newline":
        if (t.value) {
          const n = "end" in t.value ? t.value.end : void 0;
          (Array.isArray(n) ? n[n.length - 1] : void 0)?.type === "comment" ? n?.push(this.sourceToken) : e.items.push({ start: [this.sourceToken] });
        } else
          t.start.push(this.sourceToken);
        return;
      case "space":
      case "comment":
        if (t.value)
          e.items.push({ start: [this.sourceToken] });
        else {
          if (this.atIndentedComment(t.start, e.indent)) {
            const i = e.items[e.items.length - 2]?.value?.end;
            if (Array.isArray(i)) {
              Ht(i, t.start), i.push(this.sourceToken), e.items.pop();
              return;
            }
          }
          t.start.push(this.sourceToken);
        }
        return;
      case "anchor":
      case "tag":
        if (t.value || this.indent <= e.indent)
          break;
        t.start.push(this.sourceToken);
        return;
      case "seq-item-ind":
        if (this.indent !== e.indent)
          break;
        t.value || $e(t.start, "seq-item-ind") ? e.items.push({ start: [this.sourceToken] }) : t.start.push(this.sourceToken);
        return;
    }
    if (this.indent > e.indent) {
      const n = this.startBlockValue(e);
      if (n) {
        this.stack.push(n);
        return;
      }
    }
    yield* this.pop(), yield* this.step();
  }
  *flowCollection(e) {
    const t = e.items[e.items.length - 1];
    if (this.type === "flow-error-end") {
      let n;
      do
        yield* this.pop(), n = this.peek(1);
      while (n?.type === "flow-collection");
    } else if (e.end.length === 0) {
      switch (this.type) {
        case "comma":
        case "explicit-key-ind":
          !t || t.sep ? e.items.push({ start: [this.sourceToken] }) : t.start.push(this.sourceToken);
          return;
        case "map-value-ind":
          !t || t.value ? e.items.push({ start: [], key: null, sep: [this.sourceToken] }) : t.sep ? t.sep.push(this.sourceToken) : Object.assign(t, { key: null, sep: [this.sourceToken] });
          return;
        case "space":
        case "comment":
        case "newline":
        case "anchor":
        case "tag":
          !t || t.value ? e.items.push({ start: [this.sourceToken] }) : t.sep ? t.sep.push(this.sourceToken) : t.start.push(this.sourceToken);
          return;
        case "alias":
        case "scalar":
        case "single-quoted-scalar":
        case "double-quoted-scalar": {
          const i = this.flowScalar(this.type);
          !t || t.value ? e.items.push({ start: [], key: i, sep: [] }) : t.sep ? this.stack.push(i) : Object.assign(t, { key: i, sep: [] });
          return;
        }
        case "flow-map-end":
        case "flow-seq-end":
          e.end.push(this.sourceToken);
          return;
      }
      const n = this.startBlockValue(e);
      n ? this.stack.push(n) : (yield* this.pop(), yield* this.step());
    } else {
      const n = this.peek(2);
      if (n.type === "block-map" && (this.type === "map-value-ind" && n.indent === e.indent || this.type === "newline" && !n.items[n.items.length - 1].sep))
        yield* this.pop(), yield* this.step();
      else if (this.type === "map-value-ind" && n.type !== "flow-collection") {
        const i = Kt(n), l = Ge(i);
        hn(e);
        const o = e.end.splice(1, e.end.length);
        o.push(this.sourceToken);
        const a = {
          type: "block-map",
          offset: e.offset,
          indent: e.indent,
          items: [{ start: l, key: e, sep: o }]
        };
        this.onKeyLine = !0, this.stack[this.stack.length - 1] = a;
      } else
        yield* this.lineEnd(e);
    }
  }
  flowScalar(e) {
    if (this.onNewLine) {
      let t = this.source.indexOf(`
`) + 1;
      for (; t !== 0; )
        this.onNewLine(this.offset + t), t = this.source.indexOf(`
`, t) + 1;
    }
    return {
      type: e,
      offset: this.offset,
      indent: this.indent,
      source: this.source
    };
  }
  startBlockValue(e) {
    switch (this.type) {
      case "alias":
      case "scalar":
      case "single-quoted-scalar":
      case "double-quoted-scalar":
        return this.flowScalar(this.type);
      case "block-scalar-header":
        return {
          type: "block-scalar",
          offset: this.offset,
          indent: this.indent,
          props: [this.sourceToken],
          source: ""
        };
      case "flow-map-start":
      case "flow-seq-start":
        return {
          type: "flow-collection",
          offset: this.offset,
          indent: this.indent,
          start: this.sourceToken,
          items: [],
          end: []
        };
      case "seq-item-ind":
        return {
          type: "block-seq",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: [this.sourceToken] }]
        };
      case "explicit-key-ind": {
        this.onKeyLine = !0;
        const t = Kt(e), n = Ge(t);
        return n.push(this.sourceToken), {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: n, explicitKey: !0 }]
        };
      }
      case "map-value-ind": {
        this.onKeyLine = !0;
        const t = Kt(e), n = Ge(t);
        return {
          type: "block-map",
          offset: this.offset,
          indent: this.indent,
          items: [{ start: n, key: null, sep: [this.sourceToken] }]
        };
      }
    }
    return null;
  }
  atIndentedComment(e, t) {
    return this.type !== "comment" || this.indent <= t ? !1 : e.every((n) => n.type === "newline" || n.type === "space");
  }
  *documentEnd(e) {
    this.type !== "doc-mode" && (e.end ? e.end.push(this.sourceToken) : e.end = [this.sourceToken], this.type === "newline" && (yield* this.pop()));
  }
  *lineEnd(e) {
    switch (this.type) {
      case "comma":
      case "doc-start":
      case "doc-end":
      case "flow-seq-end":
      case "flow-map-end":
      case "map-value-ind":
        yield* this.pop(), yield* this.step();
        break;
      case "newline":
        this.onKeyLine = !1;
      // fallthrough
      case "space":
      case "comment":
      default:
        e.end ? e.end.push(this.sourceToken) : e.end = [this.sourceToken], this.type === "newline" && (yield* this.pop());
    }
  }
}
function So(s) {
  const e = s.prettyErrors !== !1;
  return { lineCounter: s.lineCounter || e && new ko() || null, prettyErrors: e };
}
function No(s, e = {}) {
  const { lineCounter: t, prettyErrors: n } = So(e), i = new wo(t?.addNewLine), l = new mo(e);
  let o = null;
  for (const a of l.compose(i.parse(s), !0, s.length))
    if (!o)
      o = a;
    else if (o.options.logLevel !== "silent") {
      o.errors.push(new vt(a.range.slice(0, 2), "MULTIPLE_DOCS", "Source contains multiple documents; please use YAML.parseAllDocuments()"));
      break;
    }
  return n && t && (o.errors.forEach(rn(s, t)), o.warnings.forEach(rn(s, t))), o;
}
function Co(s, e, t) {
  let n;
  typeof e == "function" ? n = e : t === void 0 && e && typeof e == "object" && (t = e);
  const i = No(s, t);
  if (!i)
    return null;
  if (i.warnings.forEach((l) => An(i.options.logLevel, l)), i.errors.length > 0) {
    if (i.options.logLevel !== "silent")
      throw i.errors[0];
    i.errors = [];
  }
  return i.toJS(Object.assign({ reviver: n }, t));
}
const Ce = (s) => Array.isArray(s) ? s : [];
function Qe(s) {
  if (s == null) return "—";
  const e = Math.max(
    0,
    Math.min(4, Math.floor(Math.log(Math.max(s, 1)) / Math.log(1024)))
  );
  return +(s / 1024 ** e).toFixed(2) + " " + ["B", "KiB", "MiB", "GiB", "TiB"][e];
}
function We(s) {
  return s instanceof Error ? s.message : "The engine request failed.";
}
async function Ae(s, e = "", t = {}) {
  try {
    if (["hosts", "inventory", "stats", "inspect"].includes(s)) {
      const i = new URLSearchParams({
        action: s,
        host: e,
        id: String(t.id ?? "")
      });
      return (await Xs.get("/api/v1/docker/inventory?" + i)).data;
    }
    const n = s === "logs" || s === "exec" ? s : ["Start", "Stop", "Restart", "Pause", "Resume"].includes(s) ? "operate" : "manage";
    return (await Xs.post("/api/v1/docker/" + n, { ...t, host: e, action: s })).data;
  } catch (n) {
    const i = n;
    throw i.response?.status === 403 ? Error(
      "Permission denied. Ask an administrator to review your Docker permissions."
    ) : Error(
      i.response?.data?.message || "Could not complete the Docker request. Refresh to check the current state."
    );
  }
}
function pn(s) {
  const e = Co(s, { maxAliasCount: 0 });
  if (!e?.services || Object.keys(e).length !== 1 || Array.isArray(e.services))
    throw Error("Provide only a services section.");
  const t = Object.entries(e.services);
  if (!t.length || t.length > 20)
    throw Error("Specify between 1 and 20 services.");
  return t.map(([n, i]) => {
    if (typeof i?.image != "string" || Object.keys(i).some((l) => !["image", "ports"].includes(l)) || i.ports !== void 0 && (!Array.isArray(i.ports) || !i.ports.every((l) => typeof l == "string" && /^\d+:\d+$/.test(l))))
      throw Error(
        "Each service requires an image and supports optional host:container port pairs only."
      );
    return { name: n, image: i.image, ports: i.ports?.join(",") || "" };
  });
}
const Ao = ["aria-busy", "onKeydown"], $o = ["inert"], Io = { class: "kx-head" }, Oo = { class: "kx-head-icon" }, Lo = { class: "kx-head-text" }, Eo = { class: "kx-head-sub" }, To = { class: "kx-head-actions" }, xo = {
  key: 0,
  class: "rel host"
}, Mo = ["title", "aria-expanded"], _o = {
  key: 0,
  class: "popup"
}, Bo = ["onClick"], Do = ["title", "aria-label"], Po = ["disabled"], jo = {
  key: 2,
  class: "rel"
}, Ko = {
  key: 0,
  class: "popup right"
}, Ro = {
  key: 0,
  class: "empty",
  role: "status"
}, qo = {
  key: 1,
  class: "empty",
  role: "alert"
}, Vo = {
  key: 2,
  class: "empty"
}, Uo = {
  class: "resources",
  "aria-label": "Docker resources"
}, Fo = ["aria-pressed", "onClick"], zo = {
  key: 0,
  class: "charts"
}, Ho = { class: "metric" }, Jo = { class: "numbers" }, Yo = { class: "tablebox" }, Go = { class: "tools" }, Qo = {
  key: 0,
  class: "tabs"
}, Wo = ["onClick"], Xo = {
  key: 1,
  class: "rel"
}, Zo = {
  key: 0,
  class: "popup right"
}, ea = ["onClick"], ta = {
  key: 0,
  class: "bulk"
}, sa = ["onClick"], na = {
  key: 0,
  class: "containers"
}, ia = ["checked", "indeterminate"], la = ["onClick"], oa = ["onClick"], aa = ["aria-label", "value"], ra = { class: "name" }, ca = ["title"], ua = ["title"], fa = {
  key: 0,
  class: "ports"
}, da = { key: 0 }, ha = ["onClick"], pa = ["disabled", "onClick"], ma = ["onClick"], ga = { key: 1 }, ya = ["onClick"], va = { class: "name" }, ba = { class: "text" }, ka = {
  key: 1,
  class: "empty"
}, wa = ["inert"], Sa = { class: "bar" }, Na = { key: 0 }, Ca = ["onClick"], Aa = {
  key: 0,
  role: "alert",
  class: "danger"
}, $a = {
  key: 1,
  role: "status"
}, Ia = { class: "tabs" }, Oa = ["onClick"], La = {
  key: 0,
  class: "bar"
}, Ea = { class: "pair" }, Ta = { class: "bar" }, xa = ["disabled"], Ma = ["disabled"], _a = { class: "log-options" }, Ba = { key: 0 }, Da = { key: 0 }, Pa = ["disabled"], ja = { class: "bar" }, Ka = { class: "pair" }, Ra = {
  key: 0,
  class: "bar"
}, qa = ["onClick"], Va = {
  key: 1,
  class: "bar"
}, Ua = ["disabled"], Fa = { key: 2 }, za = ["onClick"], Ha = ["inert", "aria-label"], Ja = { class: "title" }, Ya = { class: "pair" }, Ga = {
  key: 1,
  class: "failure-list",
  role: "alert"
}, Qa = { class: "bar" }, Wa = ["pattern", "placeholder"], Xa = { id: "images" }, Za = { class: "two" }, er = { class: "two" }, tr = ["disabled"], sr = { key: 1 }, nr = {
  key: 0,
  class: "danger"
}, ir = {
  key: 1,
  class: "plan"
}, lr = {
  key: 0,
  class: "kx-notice warn"
}, or = { key: 3 }, ar = { key: 4 }, rr = {
  key: 5,
  class: "danger",
  role: "alert"
}, cr = { class: "end" }, ur = ["disabled"], fr = {
  key: 1,
  class: "toast",
  role: "status"
}, dr = {
  key: 2,
  class: "toast",
  role: "status"
}, gr = /* @__PURE__ */ Fe({
  __name: "App",
  setup(s) {
    const e = [
      al,
      rl,
      cl,
      hl,
      ll,
      fl,
      ul,
      dl,
      ol,
      nl,
      il
    ];
    function t({ image: S }) {
      const c = [
        "nginx",
        "node",
        "postgres",
        "redis",
        "grafana",
        "python",
        "prom",
        "rabbitmq",
        "minio",
        "alpine",
        "elasticsearch"
      ].indexOf(S.split("/").pop()?.split(/[:@]/)[0] ?? ""), u = e[c];
      return Re(
        "span",
        { class: "logo" },
        u ? Re(
          "svg",
          { viewBox: "0 0 24 24", width: 21, height: 21, fill: "#" + u.hex },
          [Re("path", { d: u.path })]
        ) : Re(hs)
      );
    }
    const n = {
      Containers: hs,
      Stacks: Wi,
      Images: ps,
      Volumes: Qi,
      Networks: Xi
    }, i = {
      Containers: "Create container",
      Stacks: "Deploy stack",
      Images: "Pull image",
      Volumes: "Create volume",
      Networks: "Create network"
    }, l = K([]), o = K(""), a = K({
      logs: !1,
      operate: !1,
      manage: !1,
      exec: !1
    }), r = () => ({
      rows: [],
      Images: [],
      Volumes: [],
      Networks: [],
      info: {}
    }), f = K(r()), k = K({}), h = ne(() => ({
      ...f.value,
      Activity: k.value["host:" + o.value] || []
    })), g = ne(() => h.value.rows), m = K(!0), v = K(!1), d = K(""), b = K(""), $ = K(!1), O = K(""), L = K({}), T = K(!1), M = ne(() => [
      "Overview",
      ...a.value.logs ? ["Logs"] : [],
      ...a.value.exec ? ["Terminal"] : [],
      "Inspect"
    ]);
    let x = 0, R = 0;
    function I(S, c) {
      const u = "host:" + o.value;
      k.value[u] = [
        {
          name: S,
          action: c,
          id: crypto.randomUUID(),
          time: (/* @__PURE__ */ new Date()).toLocaleTimeString()
        },
        ...k.value[u] || []
      ].slice(0, 100);
    }
    async function V(S = o.value) {
      const c = ++x;
      d.value = "", m.value = !0, fe.value = [], D.value = null, W.value = "";
      try {
        const u = await Ae(
          "hosts"
        );
        if (x !== c) return;
        if (a.value = u.rights, l.value = Ce(u.hosts), o.value = l.value.includes(S) ? S : l.value[0] || "", !o.value) {
          f.value = r();
          return;
        }
        const C = await Ae("inventory", o.value);
        if (x !== c) return;
        f.value = {
          rows: Ce(C.rows),
          Networks: Ce(C.Networks),
          Volumes: Ce(C.Volumes),
          Images: Ce(C.Images),
          info: C.info
        };
      } catch (u) {
        x === c && (d.value = We(u), f.value = r());
      } finally {
        x === c && (m.value = !1);
      }
    }
    async function ie() {
      const S = D.value, c = ++R;
      if (le.value !== "Logs" && (O.value = ""), L.value = {}, ht.value = null, b.value = "", $.value = !1, !S?.image) return;
      const u = le.value === "Logs", C = le.value === "Inspect";
      if (!(!C && !u && (le.value !== "Overview" || S.state !== "Running"))) {
        $.value = !0;
        try {
          const Z = { id: S.id };
          if (C) {
            const Pe = await Ae(
              "inspect",
              o.value,
              Z
            );
            R === c && (ht.value = Pe);
          } else if (u) {
            const Pe = await Ae(
              "logs",
              o.value,
              Z
            );
            R === c && (O.value = Pe.text);
          } else {
            const Pe = await Ae("stats", o.value, Z);
            R === c && (L.value = Pe);
          }
        } catch (Z) {
          c === R && (T.value = !1, O.value = "", b.value = We(Z));
        } finally {
          c === R && ($.value = !1);
        }
      }
    }
    const ye = ne(
      () => O.value.split(`
`).filter((S) => S.toLowerCase().includes(ft.value.toLowerCase())).join(`
`)
    ), A = K("Containers"), Le = K(""), ut = K("All"), Ee = K(""), Te = K(""), Lt = K(1), fe = K([]), W = K(""), Et = K(""), D = K(null), le = K("Overview"), F = K(""), z = K(cs()), xe = K(""), ft = K(""), dt = K([]), Me = K(""), ze = K({ label: "", description: "", run: () => {
    } }), He = K(null), ns = K(""), ht = K(null);
    bt(D, (S) => {
      S || (dt.value = [], Me.value = "", ft.value = "");
    }), bt([D, le], () => {
      T.value = !1, O.value = "", ie();
    }), bt(T, (S, c, u) => {
      if (!S) return;
      const C = window.setInterval(() => {
        !document.hidden && !$.value && !v.value && !F.value && le.value === "Logs" && D.value && ie();
      }, 5e3);
      u(() => window.clearInterval(C));
    }), hi(() => {
      x++, R++, clearTimeout(is);
    });
    let is;
    function ls(S) {
      Et.value = S, clearTimeout(is), is = setTimeout(() => Et.value = "", 2700);
    }
    function pt(S) {
      A.value = S, D.value = null, Le.value = "", ut.value = "All", Ee.value = "", Te.value = "", fe.value = [], W.value = "";
    }
    function mt(S, c = "Overview") {
      D.value = S, le.value = c, dt.value = [], Me.value = "", ft.value = "", W.value = "";
    }
    function os(S) {
      W.value = W.value === S ? "" : S;
    }
    function ei(S, c) {
      const C = S.currentTarget.getBoundingClientRect();
      W.value = "", He.value = { x: C.left, y: C.bottom, row: c };
    }
    const Hs = ne(
      () => [
        ...new Set(g.value.map((S) => S.stack).filter((S) => !!S))
      ].map((S) => ({
        name: S,
        id: S
      }))
    ), as = ne(
      () => A.value === "Containers" ? g.value : A.value === "Stacks" ? Hs.value : h.value[A.value] || []
    ), be = ne(
      () => as.value.filter(
        (S) => (ut.value === "All" || S.state === ut.value) && (!Ee.value || Ee.value === S.stack) && [S.name, S.image, S.id, S.ports, S.stack].join(" ").toLowerCase().includes(Le.value.toLowerCase())
      ).sort(
        (S, c) => Te.value ? Lt.value * String(S[Te.value]).localeCompare(
          String(c[Te.value]),
          "en",
          {
            numeric: !0
          }
        ) : 0
      )
    );
    function ti(S) {
      Lt.value = Te.value === S ? -Lt.value : 1, Te.value = S;
    }
    const _e = ne(
      () => be.value.filter((S) => fe.value.includes(S.id))
    ), si = ne(() => {
      const S = /* @__PURE__ */ new Map();
      for (const c of g.value) {
        const u = A.value === "Images" ? [c.imageID] : A.value === "Stacks" ? [c.stack] : A.value === "Networks" ? Ce(c.networks ?? []) : Ce(c.volumes ?? []);
        for (const C of u)
          if (C) {
            const Z = S.get(C);
            Z ? Z.push(c) : S.set(C, [c]);
          }
      }
      return S;
    }), Be = (S) => si.value.get(A.value === "Images" ? S.id : S.name) ?? [], ni = ne(() => [
      {
        label: "Containers running",
        icon: hs,
        value: g.value.filter((S) => S.state === "Running").length,
        context: "of " + g.value.length
      },
      {
        label: "Local images",
        icon: ps,
        value: h.value.Images.length,
        context: ""
      },
      {
        label: "Engine capacity",
        icon: Gi,
        value: h.value.info.CPUs + " CPUs",
        context: Qe(Number(h.value.info.Memory))
      }
    ]);
    function Js(S, c, u) {
      ze.value = { label: S, description: c, run: u }, F.value = "Confirm";
    }
    function Tt(S, c) {
      return S === "Remove" ? a.value.manage && ["Stopped", "Created", "Dead"].includes(c.state || "") : a.value.operate ? S === "Start" ? ["Stopped", "Created"].includes(c.state || "") : S === "Resume" ? c.state === "Paused" : c.state === "Running" : !1;
    }
    const Se = ne(() => [
      ...a.value.operate ? ["Start", "Stop", "Restart", "Pause", "Resume"] : [],
      ...a.value.manage ? ["Remove"] : []
    ]), rs = (S) => Se.value.filter((c) => S.some((u) => Tt(c, u))), ii = ne(() => {
      const S = He.value?.row;
      return S ? rs([S]).map((c) => ({
        label: c,
        danger: c === "Remove",
        action: () => xt(c, [S])
      })) : [];
    }), Ys = ne(
      () => a.value.logs || a.value.exec || Se.value.length > 0
    );
    async function Gs(S, c) {
      if (v.value) return;
      v.value = !0;
      const u = [];
      try {
        for (const [C, Z] of c.entries()) {
          ns.value = S + " · " + (C + 1) + " of " + c.length;
          try {
            await Ae(S, o.value, { id: Z.id }), I(Z.name, S);
          } catch (Pe) {
            u.push(Z.name + " — " + We(Pe)), I(Z.name, S + " failed");
          }
        }
        ns.value = "", await V(), u.length ? (F.value = "Operation failed", xe.value = u.join(`
`)) : ls(S + " completed · " + c.length);
      } finally {
        v.value = !1;
      }
    }
    function xt(S, c) {
      W.value = "";
      const u = c.filter((C) => Tt(S, C));
      if (!u.length) return ls("No eligible containers");
      Js(
        S,
        c.length === 1 ? S + " " + u[0].name + " on " + o.value + "?" : S + " " + u.length + " of " + c.length + " containers on " + o.value + "? " + u.map((C) => C.name).join(", "),
        () => Gs(S, u)
      );
    }
    function li(S) {
      const c = {
        Images: "removeImage",
        Networks: "removeNetwork",
        Volumes: "removeVolume"
      }[A.value];
      c && Js(
        "Remove",
        "Remove " + S.name + " from " + o.value + "? This cannot be undone.",
        () => Gs(c, [S])
      );
    }
    function cs(S = "") {
      return {
        name: "",
        image: S,
        network: "bridge",
        ports: "",
        volume: "",
        mount: "/data",
        policy: "unless-stopped",
        env: "",
        stack: "",
        yaml: `services:
  web:
    image: nginx:alpine
    ports:
      - "8088:80"
  cache:
    image: redis:7-alpine`
      };
    }
    function us(S = "") {
      xe.value = "", z.value = cs(S), F.value = i[A.value];
    }
    const De = ne(() => {
      if (A.value !== "Stacks" || F.value !== i.Stacks) return null;
      try {
        const S = pn(z.value.yaml || ""), c = new Set(
          h.value.Images.flatMap((C) => [
            C.name,
            ...Ce(C.tags ?? [])
          ])
        ), u = [
          ...new Set(
            S.map((C) => C.image).filter(
              (C) => !c.has(C) && !c.has(C + ":latest")
            )
          )
        ];
        return { items: S, missing: u, error: "" };
      } catch (S) {
        return { items: [], missing: [], error: We(S) };
      }
    });
    async function oi() {
      if (v.value) return;
      const S = z.value, c = {
        Containers: "create",
        Stacks: "compose",
        Images: "pull",
        Volumes: "createVolume",
        Networks: "createNetwork"
      }[A.value];
      v.value = !0, xe.value = "";
      try {
        const u = A.value === "Containers" ? { ...S, yaml: void 0 } : A.value === "Stacks" ? { name: S.name, services: pn(S.yaml || "") } : { name: S.name };
        await Ae(c, o.value, u), I(S.name, c), F.value = "", z.value = cs(), await V(), ls(S.name + " added");
      } catch (u) {
        xe.value = We(u), I(S.name, c + " failed");
      } finally {
        v.value = !1;
      }
    }
    async function ai() {
      const S = D.value, c = Me.value.trim();
      if (!(!c || !S || v.value)) {
        v.value = !0, Me.value = "", b.value = "";
        try {
          const u = await Ae(
            "exec",
            o.value,
            { id: S.id, command: c }
          );
          dt.value = [
            ...dt.value,
            "$ " + c,
            u.text,
            "Exit " + u.code
          ].slice(-30), I(S.name, "Command · exit " + u.code);
        } catch (u) {
          b.value = We(u), I(S.name, "Command failed");
        } finally {
          v.value = !1;
        }
      }
    }
    function fs(S, c) {
      const u = document.createElement("a");
      u.href = URL.createObjectURL(new Blob([S])), u.download = c, u.click(), setTimeout(() => URL.revokeObjectURL(u.href), 1e3);
    }
    function ri(S) {
      pt("Containers"), us(S);
    }
    function ci() {
      v.value || (F.value ? F.value = "" : W.value ? W.value = "" : D.value = null);
    }
    return V(), (S, c) => (y(), w("div", {
      class: "shell",
      "aria-busy": v.value || m.value,
      onClick: c[43] || (c[43] = (u) => W.value = ""),
      onKeydown: pi(oe(ci, ["stop"]), ["esc"])
    }, [
      p("main", {
        onScroll: c[18] || (c[18] = (u) => W.value = ""),
        inert: v.value && !D.value && !F.value
      }, [
        p("div", Io, [
          p("div", Oo, [
            q(B(ps))
          ]),
          p("div", Lo, [
            c[44] || (c[44] = p("h1", { class: "kx-title" }, "Docker", -1)),
            p("div", Eo, N(m.value ? "Loading engines…" : o.value ? a.value.manage ? "Resource management" : a.value.operate ? "Container operations" : "Engine inventory" : "No engine selected"), 1)
          ]),
          p("div", To, [
            l.value.length ? (y(), w("div", xo, [
              p("button", {
                class: "kx-btn kx-btn-ghost",
                title: "Switch engine · " + o.value,
                "aria-expanded": W.value === "host",
                onClick: c[0] || (c[0] = oe((u) => os("host"), ["stop"]))
              }, [
                q(B(ys)),
                p("span", null, N(o.value), 1),
                q(B(Yi))
              ], 8, Mo),
              W.value === "host" ? (y(), w("div", _o, [
                (y(!0), w(j, null, H(l.value, (u) => (y(), w("button", {
                  onClick: (C) => {
                    pt(A.value), V(u);
                  }
                }, [
                  P(N(u), 1),
                  o.value === u ? (y(), X(B(Zs), { key: 0 })) : E("", !0)
                ], 8, Bo))), 256))
              ])) : E("", !0)
            ])) : E("", !0),
            o.value && !d.value && !m.value && a.value.manage ? (y(), w("button", {
              key: 1,
              class: "kx-btn kx-btn-primary",
              title: i[A.value],
              "aria-label": i[A.value],
              onClick: c[1] || (c[1] = (u) => us())
            }, [
              (y(), X(Je(A.value === "Images" ? B(_t) : B(Zi)))),
              P(N(i[A.value]), 1)
            ], 8, Do)) : E("", !0),
            p("button", {
              class: "kx-iconbtn",
              title: "Refresh inventory",
              disabled: m.value,
              onClick: c[2] || (c[2] = (u) => V())
            }, [
              q(B(gs))
            ], 8, Po),
            o.value && !d.value && !m.value ? (y(), w("div", jo, [
              p("button", {
                class: "kx-iconbtn",
                title: "Host options",
                "aria-label": "Host options",
                onClick: c[3] || (c[3] = oe((u) => os("options"), ["stop"]))
              }, [
                q(B(en))
              ]),
              W.value === "options" ? (y(), w("div", Ko, [
                p("button", {
                  onClick: c[4] || (c[4] = (u) => F.value = "Host details")
                }, [
                  q(B(ys)),
                  c[45] || (c[45] = P("Host details", -1))
                ]),
                p("button", {
                  onClick: c[5] || (c[5] = (u) => F.value = "Activity")
                }, [
                  q(B(Fi)),
                  c[46] || (c[46] = P("Activity", -1))
                ])
              ])) : E("", !0)
            ])) : E("", !0)
          ])
        ]),
        m.value ? (y(), w("div", Ro, " Loading Docker inventory… ")) : d.value ? (y(), w("div", qo, [
          P(N(d.value), 1),
          p("button", {
            class: "link",
            onClick: c[6] || (c[6] = (u) => V())
          }, "Retry")
        ])) : o.value ? (y(), w(j, { key: 3 }, [
          p("div", Uo, [
            (y(), w(j, null, H(n, (u, C) => p("button", {
              "aria-pressed": A.value === C,
              onClick: (Z) => pt(C)
            }, [
              (y(), X(Je(u))),
              P(N(C), 1)
            ], 8, Fo)), 64))
          ]),
          p("section", null, [
            A.value === "Containers" ? (y(), w("div", zo, [
              (y(!0), w(j, null, H(ni.value, (u) => (y(), w("article", {
                key: u.label
              }, [
                p("div", Ho, [
                  (y(), X(Je(u.icon))),
                  P(N(u.label), 1)
                ]),
                p("div", Jo, [
                  P(N(u.value) + " ", 1),
                  p("small", null, N(u.context), 1)
                ])
              ]))), 128))
            ])) : E("", !0),
            p("article", Yo, [
              p("div", Go, [
                A.value === "Containers" ? (y(), w("div", Qo, [
                  (y(), w(j, null, H(["All", "Running", "Stopped", "Paused"], (u) => p("button", {
                    class: ae({ current: ut.value === u }),
                    onClick: (C) => {
                      ut.value = u, fe.value = [];
                    }
                  }, [
                    u !== "All" ? (y(), w("i", {
                      key: 0,
                      class: ae(u)
                    }, null, 2)) : E("", !0),
                    P(N(u), 1),
                    p("small", null, N(u === "All" ? g.value.length : g.value.filter((C) => C.state === u).length), 1)
                  ], 10, Wo)), 64))
                ])) : E("", !0),
                c[50] || (c[50] = p("div", { class: "spacer" }, null, -1)),
                q(Pi, {
                  class: "search",
                  modelValue: Le.value,
                  "onUpdate:modelValue": [
                    c[7] || (c[7] = (u) => Le.value = u),
                    c[8] || (c[8] = (u) => fe.value = [])
                  ],
                  placeholder: "Search " + A.value.toLowerCase() + "…"
                }, null, 8, ["modelValue", "placeholder"]),
                A.value === "Containers" ? (y(), w("div", Xo, [
                  p("button", {
                    class: ae(["kx-btn kx-btn-ghost", { active: Ee.value }]),
                    onClick: c[9] || (c[9] = oe((u) => os("filter"), ["stop"]))
                  }, [
                    q(B(tl)),
                    P(N(Ee.value || "Filter"), 1)
                  ], 2),
                  W.value === "filter" ? (y(), w("div", Zo, [
                    c[49] || (c[49] = p("label", null, "Stack", -1)),
                    (y(!0), w(j, null, H(["", ...Hs.value.map((u) => u.name)], (u) => (y(), w("button", {
                      onClick: (C) => {
                        Ee.value = u, fe.value = [];
                      }
                    }, [
                      P(N(u || "All stacks"), 1),
                      Ee.value === u ? (y(), X(B(Zs), { key: 0 })) : E("", !0)
                    ], 8, ea))), 256))
                  ])) : E("", !0)
                ])) : E("", !0)
              ]),
              _e.value.length ? (y(), w("div", ta, [
                p("b", null, N(_e.value.length) + " selected", 1),
                (y(!0), w(j, null, H(rs(_e.value), (u) => (y(), w("button", {
                  onClick: (C) => xt(u, _e.value)
                }, N(u), 9, sa))), 256)),
                p("button", {
                  onClick: c[10] || (c[10] = (u) => fe.value = []),
                  title: "Clear selection"
                }, [
                  q(B(tn))
                ])
              ])) : E("", !0),
              p("div", {
                class: "scroll",
                onScroll: c[15] || (c[15] = (u) => W.value = "")
              }, [
                A.value === "Containers" ? (y(), w("table", na, [
                  p("thead", null, [
                    p("tr", null, [
                      ee(p("th", null, [
                        Se.value.length ? (y(), w("input", {
                          key: 0,
                          "aria-label": "Select all",
                          type: "checkbox",
                          checked: !!be.value.length && _e.value.length === be.value.length,
                          indeterminate: _e.value.length > 0 && _e.value.length < be.value.length,
                          onChange: c[11] || (c[11] = (u) => fe.value = u.target.checked ? be.value.map((C) => C.id) : [])
                        }, null, 40, ia)) : E("", !0)
                      ], 512), [
                        [Qs, Se.value.length]
                      ]),
                      (y(), w(j, null, H({
                        name: "Name",
                        state: "Status",
                        image: "Image",
                        ports: "Ports",
                        stack: "Stack",
                        age: "Status detail"
                      }, (u, C) => p("th", null, [
                        p("button", {
                          onClick: (Z) => ti(C)
                        }, [
                          P(N(u), 1),
                          C !== "ports" ? (y(), X(Je(
                            Te.value === C ? Lt.value === 1 ? B(Ji) : B(zi) : B(Hi)
                          ), { key: 0 })) : E("", !0)
                        ], 8, la)
                      ])), 64)),
                      p("th", null, N(Ys.value ? "Actions" : ""), 1)
                    ])
                  ]),
                  p("tbody", null, [
                    (y(!0), w(j, null, H(be.value, (u) => (y(), w("tr", {
                      key: u.id,
                      onClick: (C) => mt(u),
                      class: ae({ picked: fe.value.includes(u.id) })
                    }, [
                      ee(p("td", {
                        onClick: c[13] || (c[13] = oe(() => {
                        }, ["stop"]))
                      }, [
                        Se.value.length ? ee((y(), w("input", {
                          key: 0,
                          type: "checkbox",
                          "aria-label": "Select " + u.name,
                          value: u.id,
                          "onUpdate:modelValue": c[12] || (c[12] = (C) => fe.value = C)
                        }, null, 8, aa)), [
                          [Ws, fe.value]
                        ]) : E("", !0)
                      ], 512), [
                        [Qs, Se.value.length]
                      ]),
                      p("td", null, [
                        p("div", ra, [
                          q(t, {
                            image: u.image ?? u.name
                          }, null, 8, ["image"]),
                          p("div", null, [
                            p("button", {
                              class: "text",
                              title: u.name
                            }, N(u.name), 9, ca),
                            p("code", null, N(u.id.slice(0, 12)), 1)
                          ])
                        ])
                      ]),
                      p("td", null, [
                        p("span", {
                          class: ae(["badge", u.state])
                        }, [
                          c[51] || (c[51] = p("i", null, null, -1)),
                          P(N(u.state), 1)
                        ], 2)
                      ]),
                      p("td", null, [
                        p("span", {
                          class: "clip",
                          title: u.image
                        }, N(u.image), 9, ua)
                      ]),
                      p("td", null, [
                        u.ports ? (y(), w("span", fa, [
                          P(N(u.ports.split(",")[0]), 1),
                          u.ports?.includes(",") ? (y(), w("small", da, " +" + N(u.ports.split(",").length - 1), 1)) : E("", !0)
                        ])) : (y(), w(j, { key: 1 }, [
                          P("—")
                        ], 64))
                      ]),
                      p("td", null, N(u.stack || "—"), 1),
                      p("td", null, N(u.age), 1),
                      p("td", null, [
                        Ys.value ? (y(), w("div", {
                          key: 1,
                          class: "icons",
                          onClick: c[14] || (c[14] = oe(() => {
                          }, ["stop"]))
                        }, [
                          a.value.logs ? (y(), w("button", {
                            key: 0,
                            title: "Logs",
                            onClick: (C) => mt(u, "Logs")
                          }, [
                            q(B(el))
                          ], 8, ha)) : E("", !0),
                          a.value.exec ? (y(), w("button", {
                            key: 1,
                            disabled: u.state !== "Running",
                            title: "Terminal",
                            onClick: (C) => mt(u, "Terminal")
                          }, [
                            q(B(sl))
                          ], 8, pa)) : E("", !0),
                          Se.value.some((C) => Tt(C, u)) ? (y(), w("button", {
                            key: 2,
                            title: "Container actions",
                            onClick: (C) => ei(C, u)
                          }, [
                            q(B(en))
                          ], 8, ma)) : E("", !0)
                        ])) : (y(), X(B(ms), {
                          key: 0,
                          "aria-hidden": "true"
                        }))
                      ])
                    ], 10, oa))), 128))
                  ])
                ])) : (y(), w("table", ga, [
                  p("thead", null, [
                    p("tr", null, [
                      c[52] || (c[52] = p("th", null, "Name", -1)),
                      p("th", null, N(A.value === "Stacks" ? "Status" : A.value === "Networks" ? "Subnet" : A.value === "Volumes" ? "Driver" : "Size"), 1),
                      c[53] || (c[53] = p("th", null, "Containers", -1)),
                      c[54] || (c[54] = p("th", null, null, -1))
                    ])
                  ]),
                  p("tbody", null, [
                    (y(!0), w(j, null, H(be.value, (u) => (y(), w("tr", {
                      onClick: (C) => mt(u)
                    }, [
                      p("td", null, [
                        p("div", va, [
                          A.value === "Images" ? (y(), X(t, {
                            key: 0,
                            image: u.name
                          }, null, 8, ["image"])) : (y(), X(Je(n[A.value]), { key: 1 })),
                          p("button", ba, N(u.name), 1)
                        ])
                      ]),
                      p("td", null, N(A.value === "Stacks" ? Be(u).filter((C) => C.state === "Running").length + " running" : A.value === "Volumes" ? u.driver : A.value === "Networks" ? u.subnet || "—" : B(Qe)(u.size)), 1),
                      p("td", null, N(Be(u).length), 1),
                      p("td", null, [
                        q(B(ms))
                      ])
                    ], 8, ya))), 256))
                  ])
                ]))
              ], 32),
              be.value.length ? E("", !0) : (y(), w("div", ka, [
                as.value.length ? (y(), w(j, { key: 0 }, [
                  P("No matching " + N(A.value.toLowerCase()), 1),
                  p("button", {
                    class: "link",
                    onClick: c[16] || (c[16] = (u) => pt(A.value))
                  }, " Clear filters ")
                ], 64)) : (y(), w(j, { key: 1 }, [
                  (y(), X(Je(n[A.value]))),
                  p("strong", null, "No " + N(A.value.toLowerCase()) + " on " + N(o.value), 1),
                  a.value.manage ? (y(), w("button", {
                    key: 0,
                    class: "kx-btn kx-btn-ghost",
                    onClick: c[17] || (c[17] = (u) => us())
                  }, N(i[A.value]), 1)) : E("", !0)
                ], 64))
              ])),
              p("footer", null, " Showing " + N(be.value.length) + " of " + N(as.value.length) + " " + N(A.value.toLowerCase()), 1)
            ])
          ])
        ], 64)) : (y(), w("div", Vo, [
          q(B(ys)),
          c[47] || (c[47] = p("strong", null, "No Docker engines configured", -1)),
          c[48] || (c[48] = P("Ask your administrator to connect an engine. ", -1))
        ]))
      ], 40, $o),
      He.value ? (y(), X(_i, {
        key: 0,
        x: He.value.x,
        y: He.value.y,
        items: ii.value,
        onClose: c[19] || (c[19] = (u) => He.value = null)
      }, null, 8, ["x", "y", "items"])) : E("", !0),
      q(ki, {
        open: !!D.value,
        title: D.value?.name ?? "",
        onClose: c[27] || (c[27] = (u) => !v.value && (D.value = null))
      }, {
        default: Ke(() => [
          D.value ? (y(), w("div", {
            key: 0,
            class: "drawer",
            inert: v.value
          }, [
            D.value.image ? (y(), w(j, { key: 0 }, [
              p("div", Sa, [
                p("span", {
                  class: ae(["badge", D.value.state])
                }, [
                  c[55] || (c[55] = p("i", null, null, -1)),
                  P(N(D.value.state), 1)
                ], 2),
                D.value.age?.toLowerCase() !== D.value.state?.toLowerCase() ? (y(), w("span", Na, N(D.value.age), 1)) : E("", !0),
                c[56] || (c[56] = p("div", { class: "spacer" }, null, -1)),
                (y(!0), w(j, null, H(Se.value, (u) => (y(), w(j, null, [
                  Tt(u, D.value) ? (y(), w("button", {
                    key: 0,
                    class: "kx-btn kx-btn-ghost",
                    onClick: (C) => xt(u, [D.value])
                  }, N(u), 9, Ca)) : E("", !0)
                ], 64))), 256))
              ]),
              b.value ? (y(), w("p", Aa, N(b.value), 1)) : E("", !0),
              $.value && !O.value ? (y(), w("p", $a, "Loading…")) : E("", !0),
              p("div", Ia, [
                (y(!0), w(j, null, H(M.value, (u) => (y(), w("button", {
                  class: ae({ current: le.value === u }),
                  onClick: (C) => le.value = u
                }, N(u), 11, Oa))), 256))
              ]),
              le.value === "Overview" ? (y(), w(j, { key: 2 }, [
                D.value.state === "Running" ? (y(), w("div", La, [
                  P(" CPU " + N(L.value.cpu == null ? "—" : L.value.cpu.toFixed(1) + "%") + " · Memory " + N(B(Qe)(L.value.mem)) + " / " + N(B(Qe)(L.value.limit)), 1),
                  p("button", {
                    title: "Refresh statistics",
                    onClick: ie
                  }, [
                    q(B(gs))
                  ])
                ])) : E("", !0),
                (y(!0), w(j, null, H({
                  "Container ID": D.value.id,
                  Image: D.value.image,
                  Stack: D.value.stack,
                  Ports: D.value.ports,
                  Network: D.value.network,
                  Volumes: D.value.volume
                }, (u, C) => (y(), w("div", Ea, [
                  P(N(C), 1),
                  p("b", null, N(u || "—"), 1)
                ]))), 256))
              ], 64)) : E("", !0),
              le.value === "Logs" ? (y(), w(j, { key: 3 }, [
                p("div", Ta, [
                  ee(p("input", {
                    "aria-label": "Filter logs",
                    "onUpdate:modelValue": c[20] || (c[20] = (u) => ft.value = u),
                    placeholder: "Filter logs…",
                    type: "search"
                  }, null, 512), [
                    [Ne, ft.value]
                  ]),
                  p("button", {
                    class: "kx-btn kx-btn-ghost",
                    title: "Refresh logs",
                    disabled: $.value,
                    onClick: ie
                  }, [
                    q(B(gs))
                  ], 8, xa),
                  p("button", {
                    title: "Download logs",
                    disabled: !ye.value,
                    onClick: c[21] || (c[21] = (u) => fs(ye.value, D.value.name + ".log"))
                  }, [
                    q(B(_t))
                  ], 8, Ma)
                ]),
                p("div", _a, [
                  c[58] || (c[58] = p("span", null, "Last 200 lines", -1)),
                  p("label", null, [
                    ee(p("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": c[22] || (c[22] = (u) => T.value = u)
                    }, null, 512), [
                      [Ws, T.value]
                    ]),
                    c[57] || (c[57] = P(" Refresh every 5 seconds", -1))
                  ])
                ]),
                !b.value && (!$.value || O.value) ? (y(), w("pre", Ba, N(ye.value || (O.value ? "No matching lines" : "No log output")), 1)) : E("", !0)
              ], 64)) : E("", !0),
              le.value === "Terminal" ? (y(), w(j, { key: 4 }, [
                D.value.state !== "Running" ? (y(), w("p", Da, " Start the container to run commands. ")) : (y(), w(j, { key: 1 }, [
                  c[60] || (c[60] = p("p", null, " Runs a single shell command inside the selected container. Output is limited. A timeout does not stop the process. ", -1)),
                  p("form", {
                    class: "console",
                    onSubmit: oe(ai, ["prevent"])
                  }, [
                    p("pre", null, N(dt.value.join(`
`)), 1),
                    p("label", null, [
                      c[59] || (c[59] = P("$ ", -1)),
                      ee(p("input", {
                        "aria-label": "Command",
                        maxlength: "4096",
                        autocomplete: "off",
                        "onUpdate:modelValue": c[23] || (c[23] = (u) => Me.value = u)
                      }, null, 512), [
                        [Ne, Me.value]
                      ]),
                      p("button", {
                        type: "submit",
                        disabled: !Me.value.trim()
                      }, " Run ", 8, Pa)
                    ])
                  ], 32)
                ], 64))
              ], 64)) : E("", !0),
              le.value === "Inspect" && ht.value ? (y(), w(j, { key: 5 }, [
                p("div", ja, [
                  c[62] || (c[62] = p("span", null, "Engine details · sensitive fields omitted", -1)),
                  p("button", {
                    class: "link",
                    onClick: c[24] || (c[24] = (u) => fs(
                      JSON.stringify(ht.value, null, 2),
                      D.value.name + ".json"
                    ))
                  }, [
                    q(B(_t)),
                    c[61] || (c[61] = P("Export ", -1))
                  ])
                ]),
                p("pre", null, N(JSON.stringify(ht.value, null, 2)), 1)
              ], 64)) : E("", !0)
            ], 64)) : (y(), w(j, { key: 1 }, [
              (y(!0), w(j, null, H(D.value, (u, C) => (y(), w("div", Ka, [
                P(N(C), 1),
                p("b", null, N(C === "size" ? B(Qe)(Number(u)) : u), 1)
              ]))), 256)),
              A.value === "Stacks" ? (y(), w("div", Ra, [
                (y(!0), w(j, null, H(rs(Be(D.value)), (u) => (y(), w("button", {
                  class: "kx-btn kx-btn-ghost",
                  onClick: (C) => xt(u, Be(D.value))
                }, N(u), 9, qa))), 256))
              ])) : (y(), w("div", Va, [
                a.value.manage && A.value === "Images" ? (y(), w("button", {
                  key: 0,
                  class: "kx-btn kx-btn-primary",
                  onClick: c[25] || (c[25] = (u) => ri(D.value.name))
                }, " Run image")) : E("", !0),
                a.value.manage ? (y(), w("button", {
                  key: 1,
                  class: "kx-btn kx-btn-ghost danger",
                  disabled: !!Be(D.value).length || A.value === "Networks" && ["bridge", "host", "none"].includes(D.value.name),
                  onClick: c[26] || (c[26] = (u) => li(D.value))
                }, " Remove ", 8, Ua)) : E("", !0)
              ])),
              c[64] || (c[64] = p("h3", null, "Connected containers", -1)),
              Be(D.value).length ? E("", !0) : (y(), w("p", Fa, "No connected containers")),
              (y(!0), w(j, null, H(Be(D.value), (u) => (y(), w("button", {
                class: "pair",
                onClick: (C) => {
                  pt("Containers"), mt(u);
                }
              }, [
                q(t, {
                  image: u.image ?? u.name
                }, null, 8, ["image"]),
                P(N(u.name) + " ", 1),
                c[63] || (c[63] = p("div", { class: "spacer" }, null, -1)),
                P(" " + N(u.state), 1),
                q(B(ms))
              ], 8, za))), 256))
            ], 64))
          ], 8, wa)) : E("", !0)
        ]),
        _: 1
      }, 8, ["open", "title"]),
      q(xi, {
        open: F.value === "Confirm",
        title: ze.value.label,
        "confirm-label": ze.value.label,
        danger: ze.value.label === "Remove",
        busy: v.value,
        onCancel: c[28] || (c[28] = (u) => F.value = ""),
        onConfirm: c[29] || (c[29] = (u) => {
          F.value = "", ze.value.run();
        })
      }, {
        default: Ke(() => [
          P(N(ze.value.description), 1)
        ]),
        _: 1
      }, 8, ["open", "title", "confirm-label", "danger", "busy"]),
      q(Es, {
        open: !!F.value && F.value !== "Confirm",
        kind: "dialog",
        dismissible: !v.value,
        onClose: c[42] || (c[42] = (u) => F.value = "")
      }, {
        default: Ke(() => [
          p("div", {
            class: "dialog",
            inert: v.value,
            role: "dialog",
            "aria-modal": "true",
            "aria-label": F.value
          }, [
            p("div", Ja, [
              p("h2", null, N(F.value), 1),
              c[65] || (c[65] = p("div", { class: "spacer" }, null, -1)),
              p("button", {
                title: "Close dialog",
                onClick: c[30] || (c[30] = (u) => F.value = "")
              }, [
                q(B(tn))
              ])
            ]),
            F.value === "Host details" ? (y(!0), w(j, { key: 0 }, H(h.value.info, (u, C) => (y(), w("div", Ya, [
              P(N(C), 1),
              p("b", null, N(C === "Memory" ? B(Qe)(Number(u)) : u), 1)
            ]))), 256)) : F.value === "Operation failed" ? (y(), w("p", Ga, N(xe.value), 1)) : F.value === "Activity" ? (y(), w(j, { key: 2 }, [
              p("div", Qa, [
                p("b", null, N(o.value), 1),
                c[67] || (c[67] = p("div", { class: "spacer" }, null, -1)),
                p("button", {
                  class: "kx-btn kx-btn-ghost",
                  onClick: c[31] || (c[31] = (u) => fs(JSON.stringify(h.value.Activity, null, 2), "events.json"))
                }, [
                  q(B(_t)),
                  c[66] || (c[66] = P("Export ", -1))
                ])
              ]),
              p("p", null, N(h.value.Activity.length ? "Operations from this session only." : "No operations in this session."), 1),
              (y(!0), w(j, null, H(h.value.Activity, (u) => (y(), w("div", {
                key: u.id,
                class: "pair"
              }, [
                p("b", null, N(u.name), 1),
                P(N(u.action) + " · " + N(u.time), 1)
              ]))), 128))
            ], 64)) : (y(), w("form", {
              key: 3,
              onSubmit: oe(oi, ["prevent"])
            }, [
              p("p", null, "Target engine · " + N(o.value), 1),
              p("label", null, [
                P(N(A.value === "Images" ? "Image reference" : "Name"), 1),
                ee(p("input", {
                  required: "",
                  "data-overlay-initial": "",
                  "onUpdate:modelValue": c[32] || (c[32] = (u) => z.value.name = u),
                  pattern: A.value === "Images" ? "[a-zA-Z0-9._/:\\-]+" : "[a-zA-Z0-9._\\-]+",
                  placeholder: A.value === "Images" ? "nginx:alpine" : "my-service"
                }, null, 8, Wa), [
                  [
                    Ne,
                    z.value.name,
                    void 0,
                    { trim: !0 }
                  ]
                ])
              ]),
              A.value === "Containers" ? (y(), w(j, { key: 0 }, [
                p("label", null, [
                  c[68] || (c[68] = P("Image", -1)),
                  ee(p("input", {
                    "aria-label": "Image",
                    required: "",
                    "onUpdate:modelValue": c[33] || (c[33] = (u) => z.value.image = u),
                    list: "images",
                    placeholder: "nginx:alpine"
                  }, null, 512), [
                    [
                      Ne,
                      z.value.image,
                      void 0,
                      { trim: !0 }
                    ]
                  ]),
                  p("datalist", Xa, [
                    (y(!0), w(j, null, H(h.value.Images, (u) => (y(), w("option", null, N(u.name), 1))), 256))
                  ])
                ]),
                q(qi, {
                  label: "Port mappings",
                  help: "Local TCP only. Enter host:container pairs separated by commas."
                }, {
                  default: Ke(() => [
                    ee(p("input", {
                      "onUpdate:modelValue": c[34] || (c[34] = (u) => z.value.ports = u),
                      placeholder: "8088:80, 8443:443"
                    }, null, 512), [
                      [
                        Ne,
                        z.value.ports,
                        void 0,
                        { trim: !0 }
                      ]
                    ])
                  ]),
                  _: 1
                }),
                p("div", Za, [
                  p("label", null, [
                    c[69] || (c[69] = P("Network", -1)),
                    ee(p("select", {
                      "onUpdate:modelValue": c[35] || (c[35] = (u) => z.value.network = u)
                    }, [
                      (y(!0), w(j, null, H(h.value.Networks.filter((u) => u.name !== "host"), (u) => (y(), w("option", null, N(u.name), 1))), 256))
                    ], 512), [
                      [ds, z.value.network]
                    ])
                  ]),
                  p("label", null, [
                    c[70] || (c[70] = P("Restart policy", -1)),
                    ee(p("select", {
                      "onUpdate:modelValue": c[36] || (c[36] = (u) => z.value.policy = u)
                    }, [
                      (y(), w(j, null, H([
                        "unless-stopped",
                        "always",
                        "on-failure",
                        "no"
                      ], (u) => p("option", null, N(u), 1)), 64))
                    ], 512), [
                      [ds, z.value.policy]
                    ])
                  ])
                ]),
                p("div", er, [
                  p("label", null, [
                    c[72] || (c[72] = P("Volume", -1)),
                    ee(p("select", {
                      "onUpdate:modelValue": c[37] || (c[37] = (u) => z.value.volume = u)
                    }, [
                      c[71] || (c[71] = p("option", { value: "" }, "None", -1)),
                      (y(!0), w(j, null, H(h.value.Volumes, (u) => (y(), w("option", null, N(u.name), 1))), 256))
                    ], 512), [
                      [ds, z.value.volume]
                    ])
                  ]),
                  p("label", null, [
                    c[73] || (c[73] = P("Mount path", -1)),
                    ee(p("input", {
                      disabled: !z.value.volume,
                      "onUpdate:modelValue": c[38] || (c[38] = (u) => z.value.mount = u),
                      required: "",
                      pattern: "/.*"
                    }, null, 8, tr), [
                      [Ne, z.value.mount]
                    ])
                  ])
                ]),
                p("label", null, [
                  c[74] || (c[74] = P("Environment variables", -1)),
                  ee(p("textarea", {
                    "onUpdate:modelValue": c[39] || (c[39] = (u) => z.value.env = u),
                    placeholder: "KEY=value"
                  }, null, 512), [
                    [Ne, z.value.env]
                  ])
                ])
              ], 64)) : E("", !0),
              A.value === "Stacks" ? (y(), w("label", sr, [
                c[75] || (c[75] = P("Compose YAML · image and ports only", -1)),
                ee(p("textarea", {
                  rows: "11",
                  "onUpdate:modelValue": c[40] || (c[40] = (u) => z.value.yaml = u),
                  required: ""
                }, null, 512), [
                  [Ne, z.value.yaml]
                ])
              ])) : E("", !0),
              De.value ? (y(), w(j, { key: 2 }, [
                De.value.error ? (y(), w("p", nr, N(De.value.error), 1)) : (y(), w("div", ir, [
                  c[76] || (c[76] = p("strong", null, "Deployment preview", -1)),
                  (y(!0), w(j, null, H(De.value.items, (u) => (y(), w("div", {
                    key: u.name,
                    class: "pair"
                  }, [
                    P(N(u.name), 1),
                    p("b", null, N(u.image) + N(u.ports ? " · " + u.ports : ""), 1)
                  ]))), 128)),
                  De.value.missing.length ? (y(), w("p", lr, " Check local images before deploying. Pull any missing images in Images. Unmatched references · " + N(De.value.missing.join(", ")), 1)) : E("", !0)
                ]))
              ], 64)) : E("", !0),
              A.value === "Networks" ? (y(), w("p", or, " Creates a bridge network with an engine-assigned subnet. ")) : E("", !0),
              A.value === "Volumes" ? (y(), w("p", ar, "Uses the local volume driver.")) : E("", !0),
              xe.value ? (y(), w("p", rr, N(xe.value), 1)) : E("", !0),
              p("div", cr, [
                p("button", {
                  type: "button",
                  class: "kx-btn kx-btn-ghost",
                  onClick: c[41] || (c[41] = (u) => F.value = "")
                }, " Cancel"),
                p("button", {
                  class: "kx-btn kx-btn-primary",
                  disabled: !!De.value?.error
                }, N(F.value), 9, ur)
              ])
            ], 32))
          ], 8, Ha)
        ]),
        _: 1
      }, 8, ["open", "dismissible"]),
      v.value ? (y(), w("div", fr, N(ns.value || "Waiting for the engine…"), 1)) : Et.value ? (y(), w("div", dr, N(Et.value), 1)) : E("", !0)
    ], 40, Ao));
  }
});
export {
  gr as default
};
