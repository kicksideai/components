import Sr from "primevue/config";
import $r from "primevue/contextmenu";
import Vr from "primevue/menu";
import Er from "primevue/portal";
import { renderSlot as it, createCommentVNode as T, h as zr, Teleport as Or, ref as w, inject as zt, onMounted as We, onUnmounted as Pe, watch as he, createApp as Tr, reactive as Ir, defineComponent as we, openBlock as l, createElementBlock as p, createElementVNode as h, normalizeClass as xe, createVNode as y, unref as c, toDisplayString as $, createTextVNode as j, createBlock as N, createSlots as rr, withCtx as L, computed as R, Fragment as P, renderList as q, withDirectives as Ar, vShow as Pr, resolveDynamicComponent as ge, withModifiers as ar, resolveComponent as Nr } from "vue";
import { addCollection as Lr, Icon as U } from "@iconify/vue";
import { config as Rt, addIcons as Rr, on as Ge, applyThemeMode as Ze, host as Ot, hostCss as jr, loadCss as Ur, api as dt, loadByTagName as Mr, define as Fr } from "@wippy-fe/proxy";
import { getActivePinia as Dr, createPinia as Br, setActivePinia as qr } from "pinia";
import ye from "primevue/inputtext";
import M from "primevue/button";
import Hr from "primevue/drawer";
import Jr from "primevue/dialog";
import De from "primevue/tag";
import jt from "primevue/checkbox";
import Be from "primevue/select";
import Wr from "primevue/message";
import Kr from "primevue/tabs";
import Yr from "primevue/tablist";
import Gr from "primevue/tab";
import Qr from "primevue/selectbutton";
import Zr from "primevue/autocomplete";
import Ut from "primevue/textarea";
import Xr from "primevue/toggleswitch";
import ea from "primevue/multiselect";
const ta = "data-wippy-overlay-layer";
function or() {
  return typeof window < "u" && typeof window.document < "u";
}
function ir() {
  return or() && typeof HTMLElement < "u" && "popover" in HTMLElement.prototype;
}
function ra() {
  return ir() && typeof CSS < "u" && typeof CSS.supports == "function" && CSS.supports("anchor-name: --a") && CSS.supports("position-area", "bottom span-right") && CSS.supports("position-try-fallbacks", "flip-block") && CSS.supports("min-width", "min(anchor-size(width), 100vw)") && CSS.supports("max-width", "stretch");
}
const aa = /\bp-(?:select|multiselect|treeselect|cascadeselect)-overlay\b/;
let oa = 0;
const nt = /* @__PURE__ */ new WeakMap();
function Mt(e, t) {
  const r = e.style;
  r.setProperty("position", "fixed", "important"), r.setProperty("inset", "auto", "important"), r.setProperty("margin", "0", "important"), r.setProperty("position-anchor", t), r.setProperty("position-area", "bottom span-right"), r.setProperty("position-try-fallbacks", "flip-block, flip-inline, flip-block flip-inline"), r.setProperty("min-width", "min(anchor-size(width), 100vw)", "important"), r.setProperty("max-width", "stretch", "important");
}
function ia(e, t) {
  if (!aa.test(e.className))
    return;
  const r = e.style.cssText;
  Mt(e, t), e.getAttribute("popover") !== "manual" && e.setAttribute("popover", "manual");
  try {
    e.matches(":popover-open") || e.showPopover();
  } catch {
  }
  if (!e.matches(":popover-open")) {
    e.removeAttribute("popover"), e.style.cssText = r;
    return;
  }
  if (!nt.has(e)) {
    const i = new MutationObserver(() => {
      const s = e.style;
      (s.top !== "auto" || s.left !== "auto" || s.margin !== "0px" || s.getPropertyPriority("top") !== "important" || s.getPropertyPriority("left") !== "important" || s.getPropertyPriority("margin") !== "important" || s.getPropertyPriority("min-width") !== "important" || s.maxWidth !== "stretch" || s.getPropertyPriority("max-width") !== "important") && Mt(e, t);
    });
    i.observe(e, { attributes: !0, attributeFilter: ["style"] }), nt.set(e, i);
  }
}
function Tt(e) {
  const t = nt.get(e);
  t && (t.disconnect(), nt.delete(e));
}
function na(e) {
  const t = e && typeof e.getRootNode == "function" ? e.getRootNode() : null;
  return t instanceof ShadowRoot ? t : null;
}
function kt(e) {
  e.style.top = "0px", e.style.left = "0px";
  const t = e.getBoundingClientRect();
  e.style.top = `${-window.scrollY - t.top}px`, e.style.left = `${-window.scrollX - t.left}px`;
}
const st = /* @__PURE__ */ new Set(), It = /* @__PURE__ */ new WeakMap();
let Ft = !1, wt = !1;
const Dt = ["w-theme-dark", "w-theme-light"], Xe = "data-wippy-theme-root", Ct = /* @__PURE__ */ new WeakMap();
function sa(e) {
  const t = [];
  let r = e ? e.parentNode : null;
  for (; r && r.nodeType === 1; )
    t.push(r), r = r.parentNode;
  return t;
}
function la(e, t, r) {
  const i = [...sa(t), r.host], s = () => {
    let u;
    for (const v of i) {
      if (Dt.some((g) => v.classList.contains(g))) {
        u = v;
        break;
      }
      if (v.hasAttribute(Xe))
        break;
    }
    for (const v of Dt)
      e.classList.toggle(v, !!(u && u.classList.contains(v)));
    u ? e.setAttribute(Xe, "") : e.removeAttribute(Xe);
  };
  s();
  const d = new MutationObserver(s);
  for (const u of i)
    d.observe(u, { attributes: !0, attributeFilter: ["class", Xe] });
  Ct.set(e, d);
}
function nr(e) {
  Ct.get(e)?.disconnect(), Ct.delete(e);
}
function ca() {
  wt = !1;
  for (const e of st) {
    if (!e.isConnected) {
      for (const t of Array.from(e.children))
        t instanceof HTMLElement && Tt(t);
      st.delete(e), It.get(e)?.disconnect(), nr(e);
      continue;
    }
    e.childElementCount > 0 && kt(e);
  }
}
function Bt() {
  wt || (wt = !0, requestAnimationFrame(ca));
}
function pa(e) {
  const t = document.createElement("div");
  t.setAttribute(ta, "");
  const r = ir();
  if (t.style.cssText = r ? "position:fixed;width:0 !important;height:0 !important;margin:0 !important;border:0 !important;padding:0 !important;background:transparent !important;color:inherit !important;overflow:visible !important;" : "position:fixed;top:0;left:0;width:0;height:0;", r && t.setAttribute("popover", "manual"), e.appendChild(t), r) {
    try {
      t.showPopover();
    } catch {
    }
    t.matches(":popover-open") || (t.removeAttribute("popover"), t.style.cssText = "position:fixed;top:0;left:0;width:0;height:0;");
  }
  kt(t);
  const i = new MutationObserver((s) => {
    const d = t.__wippyAnchorName;
    for (const u of s) {
      if (d)
        for (const v of Array.from(u.addedNodes))
          v instanceof HTMLElement && ia(v, d);
      for (const v of Array.from(u.removedNodes))
        v instanceof HTMLElement && Tt(v);
    }
    t.isConnected && t.childElementCount > 0 && kt(t);
  });
  return i.observe(t, { childList: !0 }), It.set(t, i), st.add(t), Ft || (Ft = !0, window.addEventListener("scroll", Bt, { capture: !0, passive: !0 }), window.addEventListener("resize", Bt, { passive: !0 })), t;
}
function qt(e) {
  if (!(!e.hostRoot || e.layer) && (e.layer = pa(e.hostRoot), la(e.layer, e.$el, e.hostRoot), ra())) {
    const t = e.$el ? e.$el.parentElement : null;
    t && (e.anchorName = `--wippy-a-${++oa}`, e.anchorTrigger = t, t.style.setProperty("anchor-name", e.anchorName), e.layer.__wippyAnchorName = e.anchorName);
  }
}
function Ht(e) {
  if (e.anchorTrigger && (e.anchorTrigger.style.removeProperty("anchor-name"), e.anchorTrigger = null), e.anchorName = null, e.layer) {
    for (const t of Array.from(e.layer.children))
      t instanceof HTMLElement && Tt(t);
    st.delete(e.layer), It.get(e.layer)?.disconnect(), nr(e.layer), e.layer.remove(), e.layer = null;
  }
}
let Jt = !1;
function da() {
  if (Jt)
    return;
  const e = Vr;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), i = this.container && !r.includes(this.container), s = !(this.target && r.includes(this.target));
      this.overlayVisible && i && s ? this.hide() : !this.popup && i && s && (this.focusedOptionIndex = -1);
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Jt = !0);
}
let Wt = !1;
function ua() {
  if (Wt)
    return;
  const e = $r;
  !e.methods || typeof e.methods.bindOutsideClickListener != "function" || (e.methods.bindOutsideClickListener = function() {
    this.outsideClickListener || (this.outsideClickListener = (t) => {
      const r = t.composedPath(), i = this.container && !r.includes(this.container), s = this.visible ? !(this.target && r.includes(this.target)) : !0;
      i && s && this.hide();
    }, document.addEventListener("click", this.outsideClickListener, !0));
  }, Wt = !0);
}
let Kt = !1;
function ma() {
  if (Kt)
    return;
  Kt = !0;
  const e = Er;
  e.computed = e.computed || {}, e.computed.inline = function() {
    return !!this.disabled || this.appendTo === "self";
  }, e.computed.resolvedTarget = function() {
    return this.appendTo == null || this.appendTo === "body" ? this.hostRoot ? this.layer : document.body : this.appendTo;
  }, e.data = function() {
    return { mounted: !1, hostRoot: null, layer: null, anchorName: null, anchorTrigger: null };
  }, e.mounted = function() {
    or() && (this.hostRoot = na(this.$el), this.mounted = !0, this.hostRoot && (this.inline || qt(this), this.$watch("inline", (t) => {
      t ? Ht(this) : qt(this);
    })));
  }, e.render = function() {
    return this.inline ? it(this.$slots, "default", { key: 0 }) : this.mounted ? zr(Or, { key: 1, to: this.resolvedTarget || document.body }, [
      it(this.$slots, "default")
    ]) : T("", !0);
  }, e.unmounted = function() {
    Ht(this);
  };
}
const va = {
  install: (e) => {
    da(), ua(), ma(), e.use(Sr, { theme: "none" });
  }
};
var _t = "data-wippy-visible";
function Yt(e) {
  const t = e.getAttribute(_t);
  return t === "true" ? !0 : t === "false" ? !1 : null;
}
var fa = Object.defineProperty, sr = (e) => {
  throw TypeError(e);
}, ha = (e, t, r) => t in e ? fa(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, J = (e, t, r) => ha(e, typeof t != "symbol" ? t + "" : t, r), lr = (e, t, r) => t.has(e) || sr("Cannot " + r), ga = (e, t, r) => (lr(e, t, "read from private field"), r ? r.call(e) : t.get(e)), xa = (e, t, r) => t.has(e) ? sr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), ba = (e, t, r, i) => (lr(e, t, "write to private field"), t.set(e, r), r), ya = [
  "themeConfigUrl",
  "primeVueCssUrl",
  "markdownCssUrl",
  "iframeCssUrl"
], ka = [
  ":where([data-wippy-theme-root]).w-theme-light",
  ":where([data-wippy-theme-root]).w-theme-dark"
].join(`,
`);
function Gt(e) {
  const t = e.startsWith("--") ? e : `--${e}`;
  return /^--[-\w\u0080-\uFFFF]+$/.test(t) ? t : null;
}
function wa(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (r)
      for (const [i, s] of Object.entries(r)) {
        if ((i === "@light" || i === "@dark") && s && typeof s == "object") {
          for (const [u, v] of Object.entries(s)) {
            const g = typeof v == "string" ? Gt(u) : null;
            g && t.add(g);
          }
          continue;
        }
        const d = typeof s == "string" ? Gt(i) : null;
        d && t.add(d);
      }
  return [...t].sort();
}
function Ca(e) {
  if (e.length === 0)
    return "";
  const t = e.map((r) => `  ${r}: inherit;`).join(`
`);
  return `${ka} {
${t}
}`;
}
function _a(e, t) {
  const r = Ca(t);
  r && cr(e, r, "@wippy-fe/css-variables-bridge");
}
function Sa(e, t) {
  const i = (t ?? ya).map(async (s) => {
    const d = jr[s];
    if (!d)
      return console.warn(`[wippy-fe/webcomponent-core] hostCss key "${s}" is undefined — skipping. Remove it from hostCssKeys if the CSS was removed.`), null;
    try {
      return await Ur(d);
    } catch (u) {
      return console.warn(`[wippy-fe/webcomponent-core] Failed to load hostCss "${s}" (${d}):`, u), null;
    }
  });
  return Promise.all(i).then((s) => {
    for (const d of s) {
      if (!d)
        continue;
      const u = document.createElement("style");
      u.textContent = d, u.setAttribute("role", "@wippy-fe/host-css"), e.appendChild(u);
    }
  });
}
function $a(e, t) {
  const r = document.createElement("style");
  r.textContent = t, e.appendChild(r);
}
function cr(e, t, r) {
  if (typeof CSSStyleSheet < "u" && "replaceSync" in CSSStyleSheet.prototype) {
    const s = new CSSStyleSheet();
    s.replaceSync(t), e.adoptedStyleSheets = [...e.adoptedStyleSheets, s];
    return;
  }
  const i = document.createElement("style");
  i.setAttribute("role", r), i.textContent = t, e.appendChild(i);
}
function Va(e, t) {
  cr(e, t, "@wippy-fe/custom-css");
}
function pr(e) {
  return e.__wippyHost ?? null;
}
function Ea(e) {
  return e.replace(/-([a-z])/g, (t, r) => r.toUpperCase());
}
function za(e, t, r) {
  switch (r.type) {
    case "string":
      return { value: t };
    case "number": {
      const i = Number.parseFloat(t);
      return Number.isNaN(i) ? { value: void 0, error: `Invalid ${e}: expected a number` } : { value: i };
    }
    case "integer": {
      const i = Number.parseInt(t, 10);
      return Number.isNaN(i) ? { value: void 0, error: `Invalid ${e}: expected an integer` } : { value: i };
    }
    case "boolean":
      return { value: t !== "false" };
    case "array":
    case "object":
      try {
        const i = JSON.parse(t);
        return r.type === "array" && !Array.isArray(i) ? { value: void 0, error: `Invalid ${e}: expected a JSON array` } : { value: i };
      } catch {
        return { value: void 0, error: `Invalid ${e}: must be valid JSON` };
      }
    default:
      return { value: t };
  }
}
function bt(e, t) {
  const r = {}, i = [];
  for (const [s, d] of Object.entries(t.properties)) {
    const u = e.getAttribute(s), v = Ea(s);
    if (u === null) {
      d.default !== void 0 && (r[v] = d.default);
      continue;
    }
    const g = za(s, u, d);
    g.error ? i.push(g.error) : r[v] = g.value;
  }
  return { props: r, errors: i };
}
var Oa = class {
  constructor(e, t) {
    J(this, "_props"), J(this, "_errors"), J(this, "_content"), J(this, "_hostVisibility"), J(this, "_propsListeners", /* @__PURE__ */ new Set()), J(this, "_contentListeners", /* @__PURE__ */ new Set()), J(this, "_hostVisibilityListeners", /* @__PURE__ */ new Set()), J(this, "_disposed", !1), J(this, "_emitToDom"), J(this, "props"), J(this, "events"), J(this, "content"), J(this, "hostVisibility"), this._props = e.props, this._errors = e.errors, this._content = e.content, this._hostVisibility = e.hostVisibility, this._emitToDom = t;
    const r = this;
    this.props = {
      get value() {
        return r._props;
      },
      get errors() {
        return r._errors;
      },
      subscribe(i, s) {
        return r._subscribeProps(i, s);
      }
    }, this.events = {
      emit(i, s) {
        r._disposed || r._emitToDom(i, s);
      }
    }, this.content = e.hasContent ? {
      get value() {
        return r._content;
      },
      subscribe(i, s) {
        return r._subscribeContent(i, s);
      }
    } : null, this.hostVisibility = {
      get value() {
        return r._hostVisibility;
      },
      subscribe(i, s) {
        return r._subscribeHostVisibility(i, s);
      }
    };
  }
  /** @internal */
  notifyProps(e, t) {
    if (!this._disposed) {
      this._props = e, this._errors = t;
      for (const r of this._propsListeners)
        r(e, t);
    }
  }
  /** @internal */
  notifyContent(e) {
    if (!this._disposed) {
      this._content = e;
      for (const t of this._contentListeners)
        t(e);
    }
  }
  /** @internal */
  notifyHostVisibility(e, t) {
    if (!(this._disposed || e === t)) {
      this._hostVisibility = e;
      for (const r of this._hostVisibilityListeners)
        r(e, t);
    }
  }
  /** @internal */
  dispose() {
    this._disposed || (this._disposed = !0, this._propsListeners.clear(), this._contentListeners.clear(), this._hostVisibilityListeners.clear());
  }
  _subscribeProps(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._propsListeners.add(e), t?.immediate && e(this._props, this._errors);
    const r = () => {
      this._propsListeners.delete(e), t?.signal?.removeEventListener("abort", r);
    };
    return t?.signal?.addEventListener("abort", r, { once: !0 }), r;
  }
  _subscribeContent(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._contentListeners.add(e), t?.immediate && e(this._content);
    const r = () => {
      this._contentListeners.delete(e), t?.signal?.removeEventListener("abort", r);
    };
    return t?.signal?.addEventListener("abort", r, { once: !0 }), r;
  }
  _subscribeHostVisibility(e, t) {
    if (this._disposed || t?.signal?.aborted)
      return () => {
      };
    this._hostVisibilityListeners.add(e), t?.immediate && e(this._hostVisibility, this._hostVisibility);
    const r = () => {
      this._hostVisibilityListeners.delete(e), t?.signal?.removeEventListener("abort", r);
    };
    return t?.signal?.addEventListener("abort", r, { once: !0 }), r;
  }
}, rt, Ta = class extends HTMLElement {
  constructor() {
    super(), J(this, "_internals"), J(this, "_contentObserver", null), J(this, "_initialized", !1), J(this, "_container", null), xa(this, rt, null), J(this, "_attachment", 0), J(this, "_reactive", null), J(this, "_lastProps", null), J(this, "_lastErrors", []), J(this, "_lastContent", null), J(this, "_themeUnsub", null), J(this, "_hostVisible", null), this._internals = this.attachInternals(), this._hostVisible = Yt(this);
  }
  /**
   * Override to provide the component's configuration.
   * Must be static because `observedAttributes` reads it before construction.
   *
   * Specify the generic to get typed `validateProps`:
   * ```ts
   * static get wippyConfig(): WippyElementConfig<MyProps> { ... }
   * ```
   */
  static get wippyConfig() {
    return { propsSchema: { properties: {} } };
  }
  /**
   * Derived from the props schema + any `extraObservedAttributes`.
   */
  static get observedAttributes() {
    const e = this.wippyConfig, t = Object.keys(e.propsSchema.properties), r = e.extraObservedAttributes ?? [];
    return [.../* @__PURE__ */ new Set([...t, ...r, _t])];
  }
  /**
   * Host-owned logical activity. `null` means no host manages this element.
   * It is not CSS visibility or viewport intersection.
   */
  get hostVisible() {
    return this._hostVisible;
  }
  /**
   * Panel-scoped `host` wrapper attached by the managed-layout shell's
   * content resolvers (`ComponentResolver` / `WebComponentPackageLoader`).
   *
   * Inside a managed-layout panel, this is a wrapper around the universal
   * `host` API where context-aware calls (`layout.broadcast / send / on`)
   * are routed through the panel-bound bus — so `sourcePanelId` is
   * attributed correctly without postMessage indirection. Layout
   * mutations and other host methods pass through unchanged.
   *
   * `null` outside a managed-layout context (compat shell, chat sidebar,
   * standalone playground). Subclass code that needs a host in those
   * cases can fall back to `import { host } from '@wippy-fe/proxy'`.
   */
  get host() {
    return pr(this);
  }
  /**
   * Emit a CustomEvent that bubbles and crosses shadow DOM boundaries.
   */
  emitEvent(e, t) {
    this.dispatchEvent(new CustomEvent(e, {
      bubbles: !0,
      composed: !0,
      detail: t
    }));
  }
  /**
   * Opt-in reactive adapter — framework-agnostic. Subscribe to prop
   * changes, content changes, or emit typed events from a non-Vue
   * consumer without re-rolling reactivity.
   *
   * ```ts
   * class MyEl extends WippyElement<{ count: number }, { tick: { n: number } }> {
   *   protected onMount() {
   *     const ctrl = new AbortController()
   *     this.reactive.props.subscribe(({ count }) => {
   *       this.shadowRoot!.querySelector('.n')!.textContent = String(count)
   *     }, { signal: ctrl.signal, immediate: true })
   *   }
   *   tick(n: number) { this.reactive.events.emit('tick', { n }) }
   * }
   * ```
   *
   * Allocation cost is zero unless this getter is touched. Disposed on
   * `disconnectedCallback`; a fresh adapter is allocated on the next
   * access after reconnect.
   */
  get reactive() {
    if (!this._reactive) {
      const e = this.constructor.wippyConfig, t = !!e.contentTemplate;
      let r, i;
      if (this._lastProps !== null)
        r = this._lastProps, i = this._lastErrors;
      else {
        const d = bt(this, e.propsSchema);
        e.validateProps && d.errors.push(...e.validateProps(d.props)), r = d.props, i = d.errors, this._lastProps = r, this._lastErrors = i;
      }
      const s = t ? this._lastContent ?? this._extractContent(e.contentTemplate) : null;
      t && this._lastContent === null && (this._lastContent = s), this._reactive = new Oa(
        { props: r, errors: i, content: s, hasContent: t, hostVisibility: this._hostVisible },
        this.emitEvent.bind(this)
      );
    }
    return this._reactive;
  }
  // ── Lifecycle ──────────────────────────────────────────────
  connectedCallback() {
    const e = ++this._attachment;
    this._internals.states.add("loading");
    try {
      const t = this.constructor.wippyConfig, r = this._initialized, i = ga(this, rt) ?? ba(this, rt, this.shadowRoot ?? this.attachShadow({ mode: t.shadowMode ?? "open" }));
      let s;
      if (this._container)
        s = this._container;
      else {
        if (this.onInit(i), e !== this._attachment)
          return;
        t.inlineCss && $a(i, t.inlineCss);
        try {
          const I = Rt?.theming, V = wa(
            I?.global?.cssVariables,
            I?.children?.cssVariables
          );
          _a(i, V);
        } catch {
        }
        if (t.customCss !== !1)
          try {
            const I = Rt?.theming, V = [I?.global?.customCSS, I?.children?.customCSS].filter(Boolean).join(`
`);
            V && Va(i, V);
          } catch {
          }
        (t.hostCssKeys === void 0 || t.hostCssKeys.length > 0) && Sa(i, t.hostCssKeys), s = document.createElement("div"), s.setAttribute("data-wippy-theme-root", "");
        const C = t.containerClasses ?? [];
        C.length > 0 && s.classList.add(...C), i.appendChild(s), this._container = s, Rr(Lr);
      }
      this._applyTheme(), this._themeUnsub || (this._themeUnsub = Ge("@theme", (C) => this._applyTheme(C)));
      const { props: d, errors: u } = bt(this, t.propsSchema);
      t.validateProps && u.push(...t.validateProps(d));
      const v = d;
      this._lastProps = v, this._lastErrors = u;
      let g = null;
      if (t.contentTemplate && (g = this._extractContent(t.contentTemplate), this._lastContent = g, this._contentObserver = new MutationObserver(() => {
        const C = this._extractContent(t.contentTemplate);
        this._lastContent = C, this._reactive?.notifyContent(C), this.onContentChanged(C);
      }), this._contentObserver.observe(this, {
        childList: !0,
        characterData: !0,
        subtree: !0
      })), this.onMount(i, s, v, u, g, r), e !== this._attachment)
        return;
      this._internals.states.delete("loading"), this._internals.states.add("ready"), r || (this._initialized = !0), this.onReady(), e === this._attachment && this.emitEvent("load");
    } catch (t) {
      if (e !== this._attachment || (this.onError(t), e !== this._attachment))
        return;
      this._internals.states.delete("loading"), this._internals.states.add("error"), this.emitEvent("error", {
        message: t instanceof Error ? t.message : String(t),
        error: t
      });
    }
  }
  /**
   * Applies a forced theme mode to this host element AND the shadow container.
   * The container class drives in-shadow selectors (Tailwind `dark:` utilities,
   * `.w-theme-dark &`); the host-element class drives `:host(.w-theme-*)`
   * selectors. On `@theme` broadcasts the resolved `mode` is passed in directly
   * (don't re-read `getThemeMode()` — the proxy's config-vs-emit order isn't a
   * contract); on the initial connect it defaults to the host's current mode.
   * No-op for an older proxy without `getThemeMode` — `applyThemeMode` clamps
   * `undefined` to 'auto'.
   */
  _applyTheme(e = Ot.getThemeMode?.()) {
    Ze(e, this), this._container && Ze(e, this._container);
  }
  disconnectedCallback() {
    const e = ++this._attachment;
    this._themeUnsub && (this._themeUnsub(), this._themeUnsub = null), Ze("auto", this), this._container && Ze("auto", this._container), this._contentObserver && (this._contentObserver.disconnect(), this._contentObserver = null), this.onUnmount(), e === this._attachment && (this.emitEvent("unload"), e === this._attachment && (this._internals.states.clear(), this._reactive?.dispose(), this._reactive = null, this._lastProps = null, this._lastErrors = [], this._lastContent = null, delete this.__wippyHost, delete this.__wippyHostBus));
  }
  attributeChangedCallback(e, t, r) {
    if (t === r)
      return;
    if (e === _t) {
      const v = this._hostVisible, g = Yt(this);
      if (g === v)
        return;
      this._hostVisible = g, this.isConnected && this._initialized && (this._reactive?.notifyHostVisibility(g, v), this.onHostVisibilityChanged(g, v));
      return;
    }
    const i = this.constructor.wippyConfig, { props: s, errors: d } = bt(this, i.propsSchema);
    i.validateProps && d.push(...i.validateProps(s));
    const u = s;
    this._lastProps = u, this._lastErrors = d, this._reactive?.notifyProps(u, d), this.onPropsChanged(u, d);
  }
  // ── Hooks ──────────────────────────────────────────────────
  /** Called right after shadow DOM is attached, before CSS or container. */
  onInit(e) {
  }
  /** Called after internals state is set to ready, before the `load` event. */
  onReady() {
  }
  /** Called when connectedCallback throws. Default logs to console. */
  onError(e) {
    console.error(`${this.constructor.name} initialization failed:`, e);
  }
  /** Called when observed attributes change. Override to update framework state. */
  onPropsChanged(e, t) {
  }
  /**
   * Called when the host changes logical activity. `null` means unmanaged.
   * This does not imply a DOM remount or a CSS/viewport visibility change.
   */
  onHostVisibilityChanged(e, t) {
  }
  /**
   * Extract text from a child `<template data-type="...">` element.
   *
   * A template keeps its children in one of two places. Parsed HTML (page
   * markup, `innerHTML`) puts them in `template.content`, a DocumentFragment.
   * DOM APIs add them as the template element's own child nodes and leave
   * `template.content` empty: that is how a Vue SFC sets
   * `<template data-type="...">{{ text }}</template>`. The content fragment is
   * read first, then the element's own children. Only text is returned, never
   * markup, in both cases.
   */
  _extractContent(e) {
    const t = this.querySelector(`template[data-type="${e}"]`);
    return t ? t.content.textContent?.trim() || t.textContent?.trim() || "" : null;
  }
  /** Called when child `<template>` content changes. Override to update framework state. */
  onContentChanged(e) {
  }
};
rt = /* @__PURE__ */ new WeakMap();
function Ia(e) {
  return e.__wippyHostBus ?? null;
}
function Aa(e) {
  return e.dataset.wippyPanelId ?? null;
}
var Pa = Object.defineProperty, Na = (e, t, r) => t in e ? Pa(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, be = (e, t, r) => Na(e, typeof t != "symbol" ? t + "" : t, r);
function Qt(e, t, r) {
  const i = e.createElement("div"), s = r ? t.failed : t.loading;
  i.dataset.lazyState = r ? "failed" : "loading", i.setAttribute("role", r ? "alert" : "status"), i.setAttribute("aria-label", s), i.style.cssText = "display:grid;place-items:center;text-align:center;";
  const d = t.surface === "page";
  if (i.style.cssText += d ? "block-size:100%;min-block-size:0;" : "min-block-size:2rem;font-size:.875rem;", r)
    i.style.color = "var(--p-danger-500, currentColor)", i.textContent = !d && t.iconOnly ? "⚠" : s, !d && t.iconOnly && (i.title = s);
  else {
    const u = e.createElement("style");
    u.textContent = '@media (prefers-reduced-motion: no-preference) { [data-lazy-state="loading"] > [data-wippy-spinner] { animation: wippy-lazy-spin 1s linear infinite; } } @keyframes wippy-lazy-spin { to { transform: rotate(1turn); } }';
    const v = e.createElement("span");
    v.dataset.wippySpinner = "", v.setAttribute("aria-hidden", "true"), v.style.cssText = "display:block;box-sizing:border-box;inline-size:1em;block-size:1em;border:2px solid var(--p-surface-300, currentColor);border-top-color:var(--p-primary-color, currentColor);border-radius:50%;", v.style.fontSize = d ? "2rem" : "1em", i.append(u, v);
  }
  return i;
}
var dr = /* @__PURE__ */ Symbol("wippy:emit"), ur = /* @__PURE__ */ Symbol("wippy:props"), La = /* @__PURE__ */ Symbol("wippy:props_error"), Ra = /* @__PURE__ */ Symbol("wippy:content"), ja = /* @__PURE__ */ Symbol("wippy:panel-id"), Ua = /* @__PURE__ */ Symbol("wippy:layout-bus"), Ma = /* @__PURE__ */ Symbol("wippy:host"), mr = /* @__PURE__ */ Symbol("wippy:host-visibility");
function Fa() {
  const e = zt(ur);
  if (!e)
    throw new Error("useProps() must be called inside a WippyVueElement");
  return e;
}
function Da() {
  const e = zt(dr);
  if (!e)
    throw new Error("useEvents() must be called inside a WippyVueElement");
  return e;
}
function Ba() {
  const e = zt(mr);
  if (!e)
    throw new Error("useHostVisibility() must be called inside a WippyVueElement");
  return e;
}
function ut(e) {
  const t = Ba();
  let r = !1, i = null, s = !1;
  function d() {
    if (i)
      return s = !0, i;
    let u;
    try {
      u = Promise.resolve(e());
    } catch (g) {
      u = Promise.reject(g);
    }
    const v = u.finally(() => {
      if (i === v && (i = null, r && s))
        return s = !1, d();
    });
    return i = v, v;
  }
  return We(() => (r = !0, d())), Pe(() => {
    r = !1, s = !1;
  }), he(t, (u, v) => {
    if (r && v === !1 && u === !0)
      return d();
  }), t;
}
var et = /* @__PURE__ */ new WeakMap();
function Zt(e, t) {
  const r = et.get(e);
  if (r)
    return r;
  const i = Promise.resolve().then(t);
  return et.set(e, i), i.catch(() => {
    et.get(e) === i && et.delete(e);
  }), i;
}
var qa = class extends Ta {
  constructor() {
    super(...arguments), be(this, "_vueApp", null), be(this, "_mountingApp", !1), be(this, "_mountState", "idle"), be(this, "_feedback", null), be(this, "_propsRef", w({})), be(this, "_errorsRef", w([])), be(this, "_contentRef", w(null)), be(this, "_hostVisibilityRef", w(null)), be(this, "_bridgeAbort", null);
  }
  /**
   * Override to provide Vue-specific configuration.
   */
  static get vueConfig() {
    throw new Error("WippyVueElement subclass must override static get vueConfig()");
  }
  /** Prepare the implementation without creating a Vue or Pinia instance. */
  static async preloadImplementation() {
    const e = this.vueConfig;
    e.mountLifecycle && !e.rootComponent && e.lazyConfig && await Zt(this, e.lazyConfig);
  }
  /** Undefined on configurations that use only the legacy load event. */
  get wippyMountState() {
    return this.constructor.vueConfig.mountLifecycle ? this._mountState : void 0;
  }
  onMount(e, t, r, i, s, d) {
    const u = this.constructor, v = u.vueConfig, g = new AbortController();
    this._bridgeAbort = g;
    const C = () => !g.signal.aborted && this._bridgeAbort === g;
    this._mountState = "mounting", this._propsRef.value = r, this._errorsRef.value = i, this._contentRef.value = s ?? null, this._hostVisibilityRef.value = this.hostVisible;
    for (const V of i)
      if (this.emitEvent("invalid", { message: V }), !C())
        return;
    this.reactive.props.subscribe((V, A) => {
      this._propsRef.value = V, this._errorsRef.value = [...A];
      for (const b of A)
        this.emitEvent("invalid", { message: b });
    }, { signal: g.signal }), this.reactive.content && this.reactive.content.subscribe((V) => {
      this._contentRef.value = V;
    }, { signal: g.signal }), this.reactive.hostVisibility.subscribe((V) => {
      this._hostVisibilityRef.value = V;
    }, { signal: g.signal });
    const I = (V) => {
      if (!C())
        return;
      const A = Dr(), b = Tr(V.rootComponent);
      let z = !1, k = !1, E, _;
      this._mountingApp = !0;
      try {
        const ee = Br();
        if (V.piniaPlugins)
          for (const O of V.piniaPlugins)
            ee.use(O);
        b.use(ee);
        for (const O of V.plugins ?? [])
          b.use(O);
        if (b.provide(ur, this._propsRef), b.provide(La, this._errorsRef), b.provide(dr, this.emitEvent.bind(this)), b.provide(Ra, this._contentRef), b.provide(mr, this._hostVisibilityRef), b.provide(ja, Aa(this)), b.provide(Ua, Ia(this)), b.provide(Ma, pr(this)), V.providers?.(b, this), !C())
          return;
        if (_ = b.config.errorHandler, v.mountLifecycle && (b.config.errorHandler = (O, re, G) => {
          k || (E = O), k = !0, _?.(O, re, G);
        }), b.mount(t), z = !0, k)
          throw E;
        C() && (this._vueApp = b);
      } finally {
        v.mountLifecycle && z && (b.config.errorHandler = _);
        try {
          z && (k || !C()) && b.unmount();
        } finally {
          qr(A), this._mountingApp = !1;
        }
      }
      v.mountLifecycle && queueMicrotask(() => {
        C() && this.isConnected && (this._mountState = "mounted", this.dispatchEvent(new Event("wippy-mounted")));
      });
    };
    if (v.rootComponent) {
      if (this._mountingApp && v.mountLifecycle) {
        queueMicrotask(() => {
          try {
            I(v);
          } catch (V) {
            C() && (this._mountState = "failed", this.emitEvent("error", { message: V instanceof Error ? V.message : String(V), error: V }));
          }
        });
        return;
      }
      try {
        I(v);
      } catch (V) {
        if (C())
          throw this._mountState = "failed", V;
      }
    } else if (v.lazyConfig) {
      const V = t.ownerDocument, A = v.lazyUi;
      A?.surface === "page" && (t.style.blockSize = "100%", t.style.minBlockSize = "0");
      let b = !1, z, k;
      const E = () => {
        clearTimeout(z), clearTimeout(k), this._feedback?.remove(), this._feedback = null;
      };
      g.signal.addEventListener("abort", E, { once: !0 });
      const _ = () => {
        if (!C() || b)
          return;
        const G = A ? Qt(V, A, !1) : V.createElement("wippy-loading");
        G.setAttribute("no-bg", ""), this._feedback = G, t.appendChild(G);
      }, ee = (G) => {
        if (!C())
          return;
        b = !0, E(), this._mountState = "failed";
        const Q = A?.failed ?? (G instanceof Error ? G.message : String(G)), ie = A ? Qt(V, A, !0) : V.createElement("wippy-error");
        A || (ie.setAttribute("title", "Failed to load"), ie.setAttribute("message", Q)), this._feedback = ie, t.appendChild(ie), this.emitEvent("error", A ? { message: Q, error: G } : { message: Q });
      }, O = A?.delay ?? (A?.surface === "compact" ? 200 : 0);
      O > 0 ? z = setTimeout(_, O) : _(), A && (k = setTimeout(() => ee(new Error("The component did not load in time.")), A.timeout ?? 3e4)), (v.mountLifecycle ? Zt(u, v.lazyConfig) : v.lazyConfig()).then((G) => {
        !C() || b || (b = !0, E(), I(G));
      }, (G) => {
        b || ee(G);
      }).catch(ee);
    } else
      throw this._mountState = "failed", new Error("WippyVueElement vueConfig must provide rootComponent or lazyConfig");
  }
  onUnmount() {
    this._bridgeAbort?.abort(), this._bridgeAbort = null, this._mountState = "idle", this._feedback?.remove(), this._feedback = null;
    const e = this._vueApp;
    this._vueApp = null, e?.unmount();
  }
};
class Ke extends Error {
  constructor(t, r, i) {
    super(t.message ?? t.error ?? `${r} failed`), this.name = "ApiError", this.kind = t.kind, this.details = t.details, this.retryable = t.retryable, this.status = i;
  }
}
function at(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function vr(e, t, r) {
  return new Ke({
    message: typeof e.message == "string" ? e.message : void 0,
    error: typeof e.error == "string" ? e.error : void 0,
    kind: typeof e.kind == "string" ? e.kind : void 0,
    details: at(e.details) ? e.details : void 0,
    retryable: typeof e.retryable == "boolean" ? e.retryable : void 0
  }, t, r);
}
function fr(e, t) {
  if (e instanceof Ke) return e;
  if (at(e) && at(e.response) && at(e.response.data)) {
    const { data: r, status: i } = e.response;
    return vr(r, t, typeof i == "number" ? i : void 0);
  }
  return e instanceof Error ? e : new Ke({ kind: "UNAVAILABLE" }, t);
}
async function hr(e, t) {
  let r;
  try {
    r = (await e()).data;
  } catch (i) {
    throw fr(i, t);
  }
  if (r?.success === !0 && r.data !== void 0) return r.data;
  throw r?.success === !1 ? vr(r, t) : new Ke({ kind: "INTERNAL", message: `${t}: invalid response envelope`, details: { code: "response_envelope_invalid" } }, t);
}
const gr = "/api/v1/pim/catalogs", Ue = /* @__PURE__ */ new Map();
function Ae(e, t, r) {
  return hr(() => dt.get(e, { params: r }), t);
}
function Xt(e, t, r) {
  return hr(() => dt.post(e, t), r);
}
function ze(e) {
  return `${gr}/${encodeURIComponent(e)}`;
}
let er;
function Ha() {
  const e = er ?? dt.get("/api/v1/settings/tabs").then(
    ({ data: t }) => t?.success === !0 && Array.isArray(t.tabs) && t.tabs.some((r) => r.key === "pim"),
    () => !1
  );
  return er = e, e;
}
const W = {
  administration: Ha,
  catalogSummary: (e) => Ae(`${ze(e)}/summary`, "catalog summary"),
  listCatalogs: (e, t) => Ae(gr, "catalog list", {
    ...e == null ? {} : { after: String(e) },
    ...t ? { text: t } : {}
  }),
  schema: (e) => Ae(`${ze(e)}/schema`, "schema"),
  schemaOptions: (e) => Ae(`${ze(e)}/schema/options`, "schema options"),
  query: (e, t) => Xt(`${ze(e)}/query`, t, "query"),
  product: (e, t, r) => Ae(`${ze(e)}/product`, "product", { ...t.id ? { id: t.id } : { sku: t.sku ?? "" }, ...r ? { context: JSON.stringify(r) } : {} }),
  apply: (e, t) => Xt(`${ze(e)}/apply`, { items: t }, "apply"),
  termsPage: (e, t, r) => {
    const i = JSON.stringify([e, t, r]);
    let s = Ue.get(i);
    return s || (s = Ae(`${ze(e)}/terms`, "terms", { vocabulary: t, limit: "50", ...r ? { after: r } : {} }), Ue.set(i, s), s.catch(() => {
      Ue.get(i) === s && Ue.delete(i);
    })), s;
  },
  invalidateTerms: (e) => {
    for (const t of Ue.keys()) JSON.parse(t)[0] === e && Ue.delete(t);
  },
  history: (e, t) => Ae(`${ze(e)}/history`, "history", Object.fromEntries(Object.entries(t).filter(([, r]) => r !== void 0).map(([r, i]) => [r, String(i)]))),
  // The directory answers { success, principals } outside the data envelope.
  principalLabels: async (e) => {
    const t = [...new Set(e)].map((i) => ({ type: "user", id: i }));
    if (!t.length) return {};
    let r;
    try {
      r = (await dt.post("/api/v1/principals/resolve", { refs: t })).data;
    } catch (i) {
      throw fr(i, "People");
    }
    if (r?.success !== !0 || !Array.isArray(r.principals)) throw new Ke({ error: r?.error }, "People");
    return Object.fromEntries(r.principals.filter((i) => i.label && i.label !== i.id).map((i) => [i.id, i.label]));
  }
}, St = Ir({ view: { name: "catalogs" } }), ot = [];
function Ja(e) {
  const t = { navigate: e };
  return ot.push(t), () => {
    const r = ot.indexOf(t);
    r >= 0 && ot.splice(r, 1);
  };
}
function Wa(e) {
  switch (e.name) {
    case "catalogs":
      return "";
    case "catalog":
      return e.id;
    case "product":
      return `${e.id}/p/${e.product}`;
  }
}
function xr(e) {
  const t = e.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  return t.length === 0 ? { name: "catalogs" } : t.length === 1 ? { name: "catalog", id: t[0] } : t.length === 3 && t[1] === "p" ? { name: "product", id: t[0], product: t[2] } : { name: "catalog", id: t[0] };
}
function ke(e) {
  St.view = e, ot.at(-1)?.navigate(Wa(e));
}
function $t(e) {
  const t = e.detail?.route;
  typeof t == "string" && ke(xr(t));
}
function Vt(e, t = "overview") {
  Ot.navigate(`/system/pim/${encodeURIComponent(e)}/${t}`);
}
function br() {
  const e = w(!1);
  return W.administration().then((t) => {
    e.value = t;
  }), e;
}
const Ka = ["role"], Ya = { class: "kx-empty-title" }, Ga = {
  key: 0,
  class: "kx-empty-sub"
}, lt = /* @__PURE__ */ we({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, r) => (l(), p("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      h("div", {
        class: xe(["kx-empty-ico", e.tone])
      }, [
        y(c(U), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      h("div", Ya, $(e.title), 1),
      e.hint || t.$slots.hint ? (l(), p("p", Ga, [
        it(t.$slots, "hint", {}, () => [
          j($(e.hint), 1)
        ])
      ])) : T("", !0),
      e.cta ? (l(), N(c(M), {
        key: 1,
        label: e.cta,
        onClick: r[0] || (r[0] = (i) => t.$emit("cta"))
      }, rr({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: L(({ class: i }) => [
            y(c(U), {
              icon: e.ctaIcon,
              class: xe(i),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : T("", !0)
    ], 8, Ka));
  }
});
function Qe() {
  let e = 0;
  return () => {
    const t = ++e;
    return () => t === e;
  };
}
const Qa = { class: "kx-head" }, Za = { class: "kx-head-icon" }, Xa = { class: "kx-head-actions" }, eo = { class: "muted small" }, to = {
  key: 0,
  class: "kx-loading",
  role: "status"
}, ro = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, ao = {
  key: 3,
  class: "pim-entity-grid"
}, oo = { class: "pim-card-heading" }, io = { class: "pim-card-icon" }, no = ["title"], so = ["title"], lo = ["title"], co = {
  key: 4,
  class: "pim-more"
}, po = /* @__PURE__ */ we({
  __name: "Catalogs",
  setup(e) {
    const t = br(), r = w(""), i = w([]), s = w({}), d = w(!0), u = w(""), v = w(), g = Qe(), C = R(() => i.value.filter((k) => k.title.toLocaleLowerCase().includes(r.value.trim().toLocaleLowerCase())));
    function I(k, E, _ = E + "s") {
      return `${k.toLocaleString()} ${k === 1 ? E : _}`;
    }
    function V(k) {
      const E = s.value[k.catalog_id];
      if (E && "error" in E) return "Counts unavailable: " + E.error;
      const _ = k.product_count ?? E?.products;
      return [
        _ === void 0 ? "" : I(_, "product"),
        E ? I(E.attributes, "field") : "",
        E ? I(E.families, "family", "families") : ""
      ].filter(Boolean).join(" · ");
    }
    async function A(k) {
      try {
        const [E, _] = await Promise.all([
          W.schema(k.catalog_id),
          k.product_count === void 0 ? W.query(k.catalog_id, { limit: 1, count: !0, columns: [] }) : void 0
        ]);
        return [k.catalog_id, { attributes: Object.keys(E.attributes).length, families: Object.keys(E.families).filter((ee) => ee !== "generic").length, products: k.product_count ?? _?.total }];
      } catch (E) {
        return [k.catalog_id, { error: E instanceof Error ? E.message : "the catalog could not be read" }];
      }
    }
    async function b(k) {
      const E = g();
      d.value = !0, u.value = "";
      try {
        const _ = await W.listCatalogs(k), ee = await Promise.all(_.catalogs.map(A));
        if (!E()) return;
        i.value = k == null ? _.catalogs : [...i.value, ..._.catalogs], v.value = _.after, s.value = { ...k == null ? {} : s.value, ...Object.fromEntries(ee) };
      } catch (_) {
        E() && (u.value = _ instanceof Error ? _.message : "Could not load catalogs.");
      } finally {
        E() && (d.value = !1);
      }
    }
    const z = Ge("component.meta.changed", () => {
      b();
    });
    return ut(b), Pe(() => {
      z(), g();
    }), (k, E) => (l(), p(P, null, [
      h("header", Qa, [
        h("div", Za, [
          y(c(U), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        E[3] || (E[3] = h("div", { class: "kx-head-text" }, [
          h("h1", { class: "kx-title" }, "Products"),
          h("p", {
            class: "kx-head-sub",
            title: "Browse each catalog's products and edit their values."
          }, "Browse each catalog's products and edit their values.")
        ], -1)),
        h("div", Xa, [
          h("span", eo, $(I(i.value.length, "catalog")), 1),
          y(c(ye), {
            modelValue: r.value,
            "onUpdate:modelValue": E[0] || (E[0] = (_) => r.value = _),
            class: "search",
            type: "search",
            "aria-label": "Search catalogs",
            placeholder: "Search catalogs"
          }, null, 8, ["modelValue"])
        ])
      ]),
      d.value && !i.value.length ? (l(), p("div", to, "Loading…")) : u.value ? (l(), p("div", ro, [
        j($(u.value) + " ", 1),
        y(c(M), {
          type: "button",
          onClick: E[1] || (E[1] = (_) => b()),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            E[4] || (E[4] = j(" Retry", -1))
          ]),
          _: 1
        })
      ])) : i.value.length === 0 ? (l(), N(lt, {
        key: 2,
        icon: "tabler:packages",
        title: "No catalogs yet",
        hint: "An administrator creates catalogs in System → Catalogs."
      })) : (l(), p("div", ao, [
        (l(!0), p(P, null, q(C.value, (_) => (l(), p("article", {
          key: _.catalog_id,
          class: "kx-card pim-entity-card"
        }, [
          y(c(M), {
            unstyled: "",
            type: "button",
            class: "pim-interactive pim-card-open",
            "aria-label": "Open " + (_.title || "Untitled catalog"),
            onClick: (ee) => c(ke)({ name: "catalog", id: _.catalog_id })
          }, {
            default: L(() => [
              h("span", oo, [
                h("span", io, [
                  y(c(U), {
                    icon: "tabler:packages",
                    "aria-hidden": "true"
                  })
                ]),
                h("span", {
                  class: "kx-card-name pim-one-line",
                  title: _.title
                }, $(_.title || "Untitled catalog"), 9, no)
              ]),
              _.description ? (l(), p("span", {
                key: 0,
                class: "pim-card-desc pim-one-line",
                title: _.description
              }, $(_.description), 9, so)) : T("", !0),
              h("span", {
                class: "pim-card-meta pim-one-line",
                title: V(_)
              }, $(V(_) || "Counting…"), 9, lo)
            ]),
            _: 2
          }, 1032, ["aria-label", "onClick"]),
          _.access.admin && c(t) ? (l(), N(c(M), {
            key: 0,
            text: "",
            severity: "secondary",
            size: "small",
            class: "pim-card-settings",
            "aria-label": "Settings for " + (_.title || "Untitled catalog"),
            title: "Catalog settings",
            onClick: (ee) => c(Vt)(_.catalog_id)
          }, {
            default: L(() => [
              y(c(U), {
                icon: "tabler:settings",
                "aria-hidden": "true"
              })
            ]),
            _: 1
          }, 8, ["aria-label", "onClick"])) : T("", !0)
        ]))), 128)),
        C.value.length ? T("", !0) : (l(), N(lt, {
          key: 0,
          class: "pim-grid-empty",
          icon: "tabler:search",
          title: "No catalogs match your search"
        }))
      ])),
      v.value != null ? (l(), p("div", co, [
        y(c(M), {
          type: "button",
          disabled: d.value,
          onClick: E[2] || (E[2] = (_) => b(v.value)),
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:chevron-down",
              "aria-hidden": "true"
            }),
            E[5] || (E[5] = j(" Load more catalogs", -1))
          ]),
          _: 1
        }, 8, ["disabled"])
      ])) : T("", !0)
    ], 64));
  }
}), At = () => ({ panels: [], columns: [], actions: [], editors: {}, links: {} });
function uo(e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of Object.keys(e.attributes)) {
    const i = r.indexOf(".");
    i > 0 && t.add(r.slice(0, i));
  }
  return t;
}
function mo(e, t) {
  return (e.order ?? 100) - (t.order ?? 100) || e.tag.localeCompare(t.tag);
}
function yr(e) {
  const t = uo(e), r = e.plugins.filter((s) => s.active && !s.problem).flatMap((s) => s.placements ?? []).filter((s) => e.access[s.access] === !0).filter((s) => !s.aspects?.length || s.aspects.some((d) => t.has(d))).sort(mo), i = At();
  for (const s of r)
    switch (s.slot) {
      case "panel":
        i.panels.push(s);
        break;
      case "column":
        i.columns.push(s);
        break;
      case "action":
        i.actions.push(s);
        break;
      case "editor":
        s.type_ref && !(s.type_ref in i.editors) && (i.editors[s.type_ref] = s.tag);
        break;
      case "link":
        if (s.kind && (s.target === "picker" || s.target === "detail")) {
          const d = i.links[s.kind] ??= {};
          d[s.target] ??= s.tag;
        }
        break;
    }
  return i;
}
function vo(e) {
  return [.../* @__PURE__ */ new Set([
    ...e.panels.map((t) => t.tag),
    ...e.columns.map((t) => t.tag),
    ...e.actions.map((t) => t.tag),
    ...Object.values(e.editors),
    ...Object.values(e.links).flatMap((t) => [t.picker, t.detail]).filter((t) => !!t)
  ])];
}
const yt = /* @__PURE__ */ new Map();
function qe(e) {
  let t = yt.get(e);
  return t || (t = Promise.resolve().then(() => Mr(e)).then(() => !0, () => (yt.delete(e), !1)), yt.set(e, t)), t;
}
const fo = { class: "pim-stack tight" }, ho = ["schema", "config"], go = {
  key: 1,
  class: "muted small",
  role: "status"
}, xo = /* @__PURE__ */ we({
  __name: "ScopeFilterForm",
  props: {
    schema: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, i = t, s = w("pending");
    async function d() {
      s.value = "pending", s.value = await qe("wc-schema-form") ? "ready" : "failed";
    }
    We(d);
    function u(v) {
      const g = v.detail;
      g && typeof g == "object" && !Array.isArray(g) && i("update:modelValue", g);
    }
    return (v, g) => (l(), p("div", fo, [
      s.value === "ready" ? (l(), p("wc-schema-form", {
        key: 0,
        schema: JSON.stringify(r.schema),
        config: JSON.stringify(e.modelValue),
        onConfigChanged: u
      }, null, 40, ho)) : s.value === "pending" ? (l(), p("span", go, "Filters are loading.")) : (l(), N(c(Wr), {
        key: 2,
        role: "alert",
        severity: "error"
      }, {
        default: L(() => [
          g[2] || (g[2] = j("Filters could not be loaded. ", -1)),
          y(c(M), {
            type: "button",
            onClick: d,
            severity: "secondary",
            outlined: "",
            size: "small"
          }, {
            default: L(() => [...g[1] || (g[1] = [
              j("Retry", -1)
            ])]),
            _: 1
          })
        ]),
        _: 1
      })),
      y(c(M), {
        type: "button",
        class: "pim-filter-clear",
        disabled: !Object.keys(e.modelValue).length,
        onClick: g[0] || (g[0] = (C) => i("update:modelValue", {})),
        severity: "secondary",
        text: "",
        size: "small"
      }, {
        default: L(() => [
          y(c(U), {
            icon: "tabler:filter-off",
            "aria-hidden": "true"
          }),
          g[3] || (g[3] = j(" Clear filters", -1))
        ]),
        _: 1
      }, 8, ["disabled"])
    ]));
  }
});
function kr(e) {
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? e : t.toLocaleString(void 0, { dateStyle: "medium", timeStyle: "short" });
}
function bo(e, t) {
  if (!e) return "";
  if (!t) return kr(e);
  const r = /* @__PURE__ */ new Date(e.slice(0, 10) + "T00:00:00");
  return Number.isNaN(r.getTime()) ? e : r.toLocaleDateString(void 0, { dateStyle: "medium" });
}
function Pt(e, t) {
  return !e || /[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\b[\w.]+:[\w.-]+/i.test(e) ? t : e;
}
function Ye(e) {
  const t = Math.abs(e.m).toString(), r = e.m < 0 ? "-" : "";
  if (e.e >= 0) return r + t + "0".repeat(e.e);
  const i = -e.e, s = t.padStart(i + 1, "0");
  return r + s.slice(0, s.length - i) + "." + s.slice(s.length - i);
}
function tr(e) {
  return !!e && e.cardinality === "one" && (e.form === "int" || e.form === "dec" || e.form === "quantity");
}
function Et(e) {
  const t = e?.type.endsWith(":money") ? e.config?.currency : void 0;
  return typeof t == "string" ? t : "";
}
function yo(e, t) {
  const r = typeof t?.config?.scale == "number" ? t.config.scale : void 0, i = t?.type.endsWith(":money") ?? !1;
  if (!i && r === void 0) return Ye(e);
  const s = Math.max(0, -e.e), d = { ...r === void 0 ? {} : { minimumFractionDigits: r }, ...r === void 0 && !s ? {} : { maximumFractionDigits: Math.max(r ?? 0, s) } }, u = Number(Ye(e)), v = Et(t);
  return v ? /^[A-Za-z]{3}$/.test(v) ? new Intl.NumberFormat(void 0, { style: "currency", currency: v, ...d }).format(u) : new Intl.NumberFormat(void 0, d).format(u) + " " + v : new Intl.NumberFormat(void 0, { ...d, useGrouping: i }).format(u);
}
const ko = { active: "Active", draft: "Draft", archived: "Archived" };
function Me(e) {
  return ko[e] ?? Y(e);
}
function wr(e) {
  return e === "active" ? "success" : e === "draft" ? "warn" : "secondary";
}
function Y(e) {
  const r = (e.includes(".") ? e.slice(e.indexOf(".") + 1) : e).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  return r ? r[0].toUpperCase() + r.slice(1) : e;
}
function Nt(e) {
  const [t, r] = e.ref;
  return t === "term" ? r.slice(r.indexOf(":") + 1) : r;
}
function ct(e) {
  const t = e.config?.target;
  return typeof t == "string" ? t : e.form === "ref" ? e.vocabulary ? "term" : "product" : "";
}
function wo(e) {
  const t = e.config?.units ?? {}, r = e.config?.canonical, i = Object.keys(t);
  return typeof r == "string" && i.includes(r) ? [r, ...i.filter((s) => s !== r)] : i;
}
function Co(e, t) {
  return (e?.requirements ?? []).filter((r) => r.require.includes(t) || r.authored.includes(t)).map((r) => r.id);
}
function _o(e, t) {
  return Object.values(e.channels).filter((r) => r.requirements.some((i) => t.includes(i))).map((r) => r.id);
}
function tt(e) {
  return e.type.endsWith(":date");
}
function Fe(e, t) {
  return t == null ? [] : e.cardinality === "one" ? [t] : Array.isArray(t) ? t : [];
}
function pt(e, t, r) {
  if (e == null) return "";
  const i = (s) => {
    if (s == null) return "";
    if (typeof s == "object" && "ref" in s) {
      const d = s;
      if (d.ref[0] === "term") {
        const u = Nt(d), v = d.ref[1].slice(0, d.ref[1].indexOf(":")), g = t?.[v]?.find((C) => C.code === u);
        return g ? Cr(g) : u;
      }
      return "Linked " + Y(d.ref[0]).toLocaleLowerCase();
    }
    if (typeof s == "object" && "v" in s) {
      const d = s;
      return Ye(d.v) + " " + d.u;
    }
    return typeof s == "object" && "m" in s ? yo(s, r) : typeof s == "boolean" ? s ? "Yes" : "No" : typeof s == "object" ? JSON.stringify(s) : Pt(String(s), "Linked record");
  };
  return Array.isArray(e) ? e.map(i).join(", ") : i(e);
}
function Cr(e) {
  return e.labels.en ?? Object.values(e.labels)[0] ?? e.code;
}
function So(e, t, r, i, s) {
  const d = pt(t, s, i), u = pt(r, s, i);
  return !u && d ? `${e} cleared (was ${d})` : d ? `${e}: ${d} → ${u}` : `${e} set to ${u}`;
}
const $o = { class: "kx-head pim-head" }, Vo = { class: "kx-head-icon" }, Eo = { class: "kx-head-text" }, zo = ["title"], Oo = ["title"], To = { class: "kx-head-actions" }, Io = {
  class: "pim-toolbar",
  "aria-label": "Product filters"
}, Ao = { class: "pim-toolbar-end" }, Po = {
  id: "scope-filters",
  class: "pim-scope-filters-row"
}, No = { class: "small muted" }, Lo = {
  key: 0,
  class: "pim-selection"
}, Ro = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, jo = {
  key: 2,
  class: "kx-loading",
  role: "status"
}, Uo = {
  key: 3,
  class: "pim-table"
}, Mo = {
  key: 4,
  class: "pim-table"
}, Fo = { class: "pim-grid" }, Do = {
  key: 0,
  class: "pim-select-col"
}, Bo = ["aria-sort"], qo = {
  key: 0,
  class: "pim-select-col"
}, Ho = ["title"], Jo = ["title"], Wo = { class: "num muted" }, Ko = { class: "pim-table-foot" }, Yo = ["title"], Go = { class: "row pim-foot-pages" }, Qo = { class: "pim-stack tight" }, Zo = { class: "pim-stack tight" }, Xo = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ei = { class: "pim-dialog-actions" }, ti = /* @__PURE__ */ we({
  __name: "ProductsGrid",
  props: {
    catalogId: {},
    schema: {},
    slots: {},
    title: {}
  },
  setup(e) {
    const t = e, r = br();
    function i(n, o, a = o + "s") {
      return n + " " + (n === 1 ? o : a);
    }
    const s = R(() => [i(Object.keys(t.schema.attributes).length, "field"), i(Object.keys(t.schema.families).filter((n) => n !== "generic").length, "family", "families"), t.schema.rebuilding ? "Search is catching up" : ""].filter(Boolean).join(" · ")), d = w([]), u = w(), v = R(() => u.value === void 0 ? d.value.length + " on this page" : i(u.value, "product") + " · " + d.value.length + " on this page"), g = w(!0), C = w(""), I = w(""), V = w(""), A = w(""), b = w(!1), z = w(!1), k = w(""), E = w(""), _ = w(!1), ee = w([]), O = w(), re = w(), G = w(0), Q = w([]), ie = w([]), Z = w([]), ce = w({}), Oe = Qe(), D = R(() => d.value.map((n) => n.product_id)), pe = R(() => t.slots.actions.filter((n) => n.target === "selection")), Ce = R(() => Z.value.filter((n) => t.schema.declaration.scopes?.includes(n.id)));
    function Te(n) {
      return { type: "object", properties: Object.fromEntries(Object.entries(n.filters).flatMap(([o, a]) => a.ops.map((f) => [o + "." + f, {
        title: Y(o) + " " + f,
        ...f === "in" ? { type: "array", items: { type: a.type === "integer" ? "integer" : "string" } } : { type: a.type === "integer" ? "integer" : "string" }
      }]))) };
    }
    function de() {
      return Ce.value.flatMap((n) => {
        const o = {};
        for (const [a, f] of Object.entries(ce.value[n.id] ?? {})) {
          if (f === void 0 || f === "") continue;
          const [F, B] = a.split("."), K = n.filters[F];
          if (!K || !K.ops.includes(B)) throw new Error("Unsupported scope filter: " + a);
          const ae = B === "in" ? f : [f];
          if (!Array.isArray(ae) || !ae.length || ae.some((fe) => K.type === "integer" ? !Number.isSafeInteger(fe) : typeof fe != "string")) throw new Error("Invalid scope filter: " + a);
          (o[F] ??= {})[B] = f;
        }
        return Object.keys(o).length ? [{ id: n.id, where: o }] : [];
      });
    }
    function Ie(n, o) {
      ce.value = { ...ce.value, [n]: o }, oe();
    }
    function oe() {
      O.value = void 0, re.value = void 0, Q.value = [], Ee();
    }
    function _e() {
      O.value = re.value, Q.value = [], Ee();
    }
    function Se(n, o) {
      Q.value = o ? [...Q.value, n] : Q.value.filter((a) => a !== n);
    }
    const X = R(() => Object.keys(t.schema.families).filter((n) => n !== "generic").sort()), ue = [{ value: "", label: "Any status" }, { value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }], Ne = `pim.columns.${t.catalogId}`, ne = R(() => Object.keys(t.schema.attributes).sort()), Le = R(() => {
      const n = /* @__PURE__ */ new Map();
      for (const o of ne.value) {
        const a = o.slice(0, o.indexOf("."));
        n.set(a, [...n.get(a) ?? [], o]);
      }
      return [...n.entries()].map(([o, a]) => ({ aspect: o, codes: a }));
    });
    function Re() {
      return ne.value.filter((n) => t.schema.attributes[n].index !== "none").slice(0, 4);
    }
    function He() {
      try {
        const n = localStorage.getItem(Ne), o = n ? JSON.parse(n) : null;
        return Array.isArray(o) ? o.filter((a) => typeof a == "string" && a in t.schema.attributes) : null;
      } catch {
        return null;
      }
    }
    const se = w(He() ?? Re()), me = w(!1), ve = w({});
    function $e(n, o) {
      const a = se.value.filter((f) => f !== n);
      o && a.push(n), se.value = ne.value.filter((f) => a.includes(f)).slice(0, 12), m.value && !se.value.includes(m.value.field) && (m.value = void 0);
      try {
        localStorage.setItem(Ne, JSON.stringify(se.value));
      } catch {
      }
      oe();
    }
    const le = R(() => Object.fromEntries(t.schema.dimensions.map((n) => [n.name, n.members[0]])));
    function x(n) {
      const o = t.schema.attributes[n];
      if (!o || o.cardinality !== "one" || !["key", "number"].includes(o.index)) return !1;
      if (!o.scope.length) return !0;
      const a = t.schema.dimensions.filter((f) => o.scope.includes(f.name)).map((f) => f.name + "=" + le.value[f.name]).join(";");
      return o.index_contexts.includes(a);
    }
    const m = w();
    function H(n) {
      m.value = m.value?.field !== n ? { field: n, dir: "asc" } : m.value.dir === "asc" ? { field: n, dir: "desc" } : void 0, oe();
    }
    function S(n) {
      const o = t.schema.attributes[n].scope;
      return o.length ? { ctx: Object.fromEntries(o.map((a) => [a, le.value[a]])) } : {};
    }
    function te(n, o) {
      return pt(n.values?.[o], ve.value, t.schema.attributes[o]);
    }
    async function Ve() {
      const n = /* @__PURE__ */ new Set();
      for (const a of se.value) {
        const f = t.schema.attributes[a]?.vocabulary;
        f && n.add(f);
      }
      const o = await Promise.all([...n].filter((a) => !ve.value[a]).map(async (a) => [a, (await W.termsPage(t.catalogId, a)).terms]));
      o.length && (ve.value = { ...ve.value, ...Object.fromEntries(o) });
    }
    async function Ee() {
      const n = Oe();
      g.value = !0, C.value = "";
      try {
        const o = { limit: 100, count: !0, columns: se.value, context: le.value, ...O.value == null ? {} : { after: O.value } };
        I.value.trim() && (o.text = I.value.trim()), V.value && (o.family = V.value), A.value && (o.status = A.value), m.value && (o.sort = { ...m.value, ...S(m.value.field) });
        const a = de();
        a.length && (o.scopes = a);
        const [f] = await Promise.all([W.query(t.catalogId, o), Ve()]);
        if (!n()) return;
        d.value = f.items, re.value = f.after, G.value++, u.value = f.total;
      } catch (o) {
        n() && (C.value = o instanceof Error ? o.message : "Could not load products.");
      } finally {
        n() && (g.value = !1);
      }
    }
    async function je() {
      const n = k.value.trim();
      if (n) {
        _.value = !0, C.value = "";
        try {
          const a = (await W.apply(t.catalogId, [{ product: { sku: n }, create: E.value ? { family: E.value } : {} }])).outcomes[0];
          if (a?.outcome === "conflict") throw new Error("Another product has this SKU.");
          if (!a || a.outcome !== "created") throw new Error(a?.findings?.[0]?.message || `product ${a?.outcome ?? "not created"}`);
          z.value = !1, k.value = "", ke({ name: "product", id: t.catalogId, product: a.product_id });
        } catch (o) {
          C.value = o instanceof Error ? o.message : "Could not create the product.";
        } finally {
          _.value = !1;
        }
      }
    }
    async function mt() {
      const n = await Promise.all(t.slots.columns.map(async (o) => await qe(o.tag) ? o.tag : null));
      ee.value = n.filter((o) => o !== null), ie.value = (await Promise.all(pe.value.map(async (o) => await qe(o.tag) ? o.tag : null))).filter((o) => o !== null);
    }
    let Je;
    he(I, () => {
      Oe(), clearTimeout(Je), Je = setTimeout(oe, 250);
    }), he([V, A], oe), he(() => t.schema.schema_generation, () => {
      m.value && !x(m.value.field) && (m.value = void 0), oe();
    }), he(() => t.schema.access.write, (n) => {
      n || (z.value = !1);
    }), We(async () => {
      try {
        Z.value = (await W.schemaOptions(t.catalogId)).scopes;
      } catch (n) {
        C.value = n instanceof Error ? n.message : "Could not load scope filters.";
      }
      mt();
    });
    const vt = Ge(`component.${t.catalogId}`, () => {
      W.invalidateTerms(t.catalogId), ve.value = {}, Ee();
    });
    return ut(Ee), Pe(() => {
      vt(), clearTimeout(Je), Oe();
    }), (n, o) => (l(), p(P, null, [
      h("header", $o, [
        y(c(M), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: o[0] || (o[0] = (a) => c(ke)({ name: "catalogs" }))
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        h("div", Vo, [
          y(c(U), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        h("div", Eo, [
          h("h1", {
            class: "kx-title pim-one-line",
            title: e.title
          }, $(e.title || "Untitled catalog"), 9, zo),
          h("p", {
            class: "kx-head-sub",
            title: s.value
          }, $(s.value), 9, Oo)
        ]),
        h("div", To, [
          y(c(ye), {
            modelValue: I.value,
            "onUpdate:modelValue": o[1] || (o[1] = (a) => I.value = a),
            type: "search",
            placeholder: "Search",
            "aria-label": "Search products",
            class: "search"
          }, null, 8, ["modelValue"]),
          it(n.$slots, "default"),
          e.schema.access.write ? (l(), N(c(M), {
            key: 0,
            type: "button",
            class: "pim-primary",
            onClick: o[2] || (o[2] = (a) => z.value = !0)
          }, {
            default: L(() => [
              y(c(U), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              o[14] || (o[14] = j(" New product", -1))
            ]),
            _: 1
          })) : T("", !0)
        ])
      ]),
      h("div", Io, [
        y(c(Be), {
          modelValue: V.value,
          "onUpdate:modelValue": o[3] || (o[3] = (a) => V.value = a),
          "aria-label": "Family",
          placeholder: "Any family",
          options: [{ value: "", label: "Any family" }, ...X.value.map((a) => ({ value: a, label: c(Y)(a) }))],
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue", "options"]),
        y(c(Be), {
          modelValue: A.value,
          "onUpdate:modelValue": o[4] || (o[4] = (a) => A.value = a),
          "aria-label": "Status",
          placeholder: "Any status",
          options: ue,
          "option-label": "label",
          "option-value": "value",
          appendTo: "self"
        }, null, 8, ["modelValue"]),
        y(c(M), {
          severity: "secondary",
          outlined: "",
          "aria-expanded": me.value,
          onClick: o[5] || (o[5] = (a) => me.value = !me.value)
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:columns-3",
              "aria-hidden": "true"
            }),
            o[15] || (o[15] = j(" Columns", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"]),
        Ce.value.length ? (l(), N(c(M), {
          key: 0,
          type: "button",
          "aria-expanded": b.value,
          "aria-controls": "scope-filters",
          onClick: o[6] || (o[6] = (a) => b.value = !b.value),
          severity: "secondary",
          outlined: ""
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:filter",
              "aria-hidden": "true"
            }),
            o[16] || (o[16] = j(" Filters", -1))
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : T("", !0),
        h("span", Ao, [
          e.schema.access.admin && c(r) ? (l(), p(P, { key: 0 }, [
            y(c(M), {
              severity: "secondary",
              text: "",
              onClick: o[7] || (o[7] = (a) => c(Vt)(e.catalogId))
            }, {
              default: L(() => [
                y(c(U), {
                  icon: "tabler:settings",
                  "aria-hidden": "true"
                }),
                o[17] || (o[17] = j(" Settings", -1))
              ]),
              _: 1
            }),
            y(c(M), {
              severity: "secondary",
              text: "",
              onClick: o[8] || (o[8] = (a) => c(Vt)(e.catalogId, "form-layout"))
            }, {
              default: L(() => [
                y(c(U), {
                  icon: "tabler:layout",
                  "aria-hidden": "true"
                }),
                o[18] || (o[18] = j(" Form layout", -1))
              ]),
              _: 1
            })
          ], 64)) : T("", !0)
        ])
      ]),
      y(c(Hr), {
        visible: me.value,
        "onUpdate:visible": o[9] || (o[9] = (a) => me.value = a),
        header: "Columns",
        position: "right"
      }, {
        default: L(() => [
          (l(!0), p(P, null, q(Le.value, (a) => (l(), p("section", {
            key: a.aspect,
            class: "pim-column-group"
          }, [
            h("h3", null, $(c(Y)(a.aspect)), 1),
            (l(!0), p(P, null, q(a.codes, (f) => (l(), p("label", {
              key: f,
              class: "pim-column-option"
            }, [
              y(c(jt), {
                binary: "",
                "model-value": se.value.includes(f),
                "onUpdate:modelValue": (F) => $e(f, F)
              }, null, 8, ["model-value", "onUpdate:modelValue"]),
              j(" " + $(c(Y)(f)), 1)
            ]))), 128))
          ]))), 128))
        ]),
        _: 1
      }, 8, ["visible"]),
      Ar(h("div", Po, [
        (l(!0), p(P, null, q(Ce.value, (a) => (l(), p("section", {
          key: a.id,
          class: "pim-table pim-scope-filters"
        }, [
          h("h2", No, $(c(Pt)(a.title, "Scope")) + " filters", 1),
          y(xo, {
            schema: Te(a),
            "model-value": ce.value[a.id] ?? {},
            "onUpdate:modelValue": (f) => Ie(a.id, f)
          }, null, 8, ["schema", "model-value", "onUpdate:modelValue"])
        ]))), 128))
      ], 512), [
        [Pr, b.value]
      ]),
      Q.value.length ? (l(), p("div", Lo, [
        h("span", null, $(Q.value.length) + " selected", 1),
        (l(!0), p(P, null, q(pe.value.filter((a) => ie.value.includes(a.tag)), (a) => (l(), N(ge(a.tag), {
          key: a.tag,
          "catalog-id": e.catalogId,
          "product-ids": JSON.stringify(Q.value.filter((f) => D.value.includes(f))),
          target: "selection",
          onDone: Ee
        }, null, 40, ["catalog-id", "product-ids"]))), 128))
      ])) : T("", !0),
      C.value && !z.value ? (l(), p("div", Ro, $(C.value), 1)) : T("", !0),
      g.value ? (l(), p("div", jo, "Loading…")) : d.value.length === 0 ? (l(), p("div", Uo, [
        y(lt, {
          icon: "tabler:package-off",
          title: "No products match",
          hint: e.schema.access.write ? "Change the filters or create a product." : "Change the filters to see more products."
        }, null, 8, ["hint"])
      ])) : (l(), p("div", Mo, [
        h("table", Fo, [
          h("thead", null, [
            h("tr", null, [
              pe.value.length ? (l(), p("th", Do, [...o[19] || (o[19] = [
                h("span", { class: "pim-visually-hidden" }, "Select", -1)
              ])])) : T("", !0),
              o[20] || (o[20] = h("th", null, "SKU", -1)),
              (l(!0), p(P, null, q(se.value, (a) => (l(), p("th", {
                key: a,
                class: xe({ num: c(tr)(e.schema.attributes[a]) }),
                "aria-sort": m.value?.field === a ? m.value.dir === "asc" ? "ascending" : "descending" : void 0
              }, [
                x(a) ? (l(), N(c(M), {
                  key: 0,
                  unstyled: "",
                  type: "button",
                  class: "pim-sort kx-focus-outline",
                  title: "Sort by " + c(Y)(a),
                  onClick: (f) => H(a)
                }, {
                  default: L(() => [
                    h("span", null, $(c(Y)(a)), 1),
                    y(c(U), {
                      icon: m.value?.field !== a ? "tabler:arrows-sort" : m.value.dir === "asc" ? "tabler:sort-ascending" : "tabler:sort-descending",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  _: 2
                }, 1032, ["title", "onClick"])) : (l(), p(P, { key: 1 }, [
                  j($(c(Y)(a)), 1)
                ], 64))
              ], 10, Bo))), 128)),
              o[21] || (o[21] = h("th", null, "Family", -1)),
              o[22] || (o[22] = h("th", null, "Status", -1)),
              o[23] || (o[23] = h("th", { class: "num" }, "Version", -1)),
              (l(!0), p(P, null, q(e.slots.columns, (a) => (l(), p("th", {
                key: a.tag,
                class: "num"
              }, $(a.title), 1))), 128))
            ])
          ]),
          h("tbody", null, [
            (l(!0), p(P, null, q(d.value, (a) => (l(), p("tr", {
              key: a.product_id
            }, [
              pe.value.length ? (l(), p("td", qo, [
                y(c(jt), {
                  "aria-label": "Select " + a.sku,
                  "model-value": Q.value.includes(a.product_id),
                  "onUpdate:modelValue": (f) => Se(a.product_id, f),
                  binary: ""
                }, null, 8, ["aria-label", "model-value", "onUpdate:modelValue"])
              ])) : T("", !0),
              h("td", null, [
                y(c(M), {
                  link: "",
                  size: "small",
                  class: "pim-sku mono",
                  label: a.sku,
                  title: a.sku,
                  onClick: (f) => c(ke)({ name: "product", id: e.catalogId, product: a.product_id })
                }, null, 8, ["label", "title", "onClick"])
              ]),
              (l(!0), p(P, null, q(se.value, (f) => (l(), p("td", {
                key: f,
                class: xe({ muted: !te(a, f), num: c(tr)(e.schema.attributes[f]) }),
                title: te(a, f)
              }, $(te(a, f) || "—"), 11, Ho))), 128)),
              h("td", {
                title: c(Y)(a.family)
              }, $(c(Y)(a.family)), 9, Jo),
              h("td", null, [
                y(c(De), {
                  class: "kx-tag-sm",
                  severity: c(wr)(a.status)
                }, {
                  default: L(() => [
                    j($(c(Me)(a.status)), 1)
                  ]),
                  _: 2
                }, 1032, ["severity"])
              ]),
              h("td", Wo, "v" + $(a.version), 1),
              (l(!0), p(P, null, q(e.slots.columns, (f) => (l(), p("td", {
                key: f.tag,
                class: "num"
              }, [
                ee.value.includes(f.tag) ? (l(), N(ge(f.tag), {
                  key: 0,
                  "catalog-id": e.catalogId,
                  "product-ids": JSON.stringify(D.value),
                  "product-id": a.product_id,
                  revision: G.value
                }, null, 8, ["catalog-id", "product-ids", "product-id", "revision"])) : T("", !0)
              ]))), 128))
            ]))), 128))
          ])
        ]),
        h("div", Ko, [
          h("span", {
            class: "pim-foot-count",
            title: v.value
          }, $(v.value), 9, Yo),
          h("span", Go, [
            y(c(M), {
              type: "button",
              disabled: g.value || O.value === void 0,
              onClick: oe,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "First page"
            }, {
              default: L(() => [
                y(c(U), {
                  icon: "tabler:chevrons-left",
                  "aria-hidden": "true"
                }),
                o[24] || (o[24] = h("span", { class: "pim-foot-label" }, "First page", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            y(c(M), {
              type: "button",
              disabled: g.value || re.value == null,
              onClick: _e,
              severity: "secondary",
              text: "",
              size: "small",
              "aria-label": "Next page"
            }, {
              default: L(() => [
                o[25] || (o[25] = h("span", { class: "pim-foot-label" }, "Next page", -1)),
                y(c(U), {
                  icon: "tabler:chevron-right",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ])),
      y(c(Jr), {
        visible: z.value,
        modal: "",
        draggable: !1,
        closable: !_.value,
        "close-on-escape": !_.value,
        header: "New product",
        class: "pim-dialog",
        "append-to": "self",
        "onUpdate:visible": o[13] || (o[13] = (a) => z.value = a)
      }, {
        default: L(() => [
          h("form", {
            class: "pim-stack",
            onSubmit: ar(je, ["prevent"])
          }, [
            h("label", Qo, [
              o[26] || (o[26] = h("span", { class: "small muted" }, "SKU", -1)),
              y(c(ye), {
                modelValue: k.value,
                "onUpdate:modelValue": o[10] || (o[10] = (a) => k.value = a),
                autofocus: "",
                placeholder: "SKU-001"
              }, null, 8, ["modelValue"])
            ]),
            h("label", Zo, [
              o[27] || (o[27] = h("span", { class: "small muted" }, "Family", -1)),
              y(c(Be), {
                modelValue: E.value,
                "onUpdate:modelValue": o[11] || (o[11] = (a) => E.value = a),
                placeholder: "Generic",
                options: [{ value: "", label: "Generic" }, ...X.value.map((a) => ({ value: a, label: c(Y)(a) }))],
                "option-label": "label",
                "option-value": "value",
                appendTo: "self"
              }, null, 8, ["modelValue", "options"])
            ]),
            C.value ? (l(), p("div", Xo, $(C.value), 1)) : T("", !0),
            h("div", ei, [
              y(c(M), {
                type: "button",
                disabled: _.value,
                onClick: o[12] || (o[12] = (a) => z.value = !1),
                severity: "secondary",
                outlined: ""
              }, {
                default: L(() => [...o[28] || (o[28] = [
                  j("Cancel", -1)
                ])]),
                _: 1
              }, 8, ["disabled"]),
              y(c(M), {
                type: "submit",
                disabled: _.value || !k.value.trim()
              }, {
                default: L(() => [...o[29] || (o[29] = [
                  j("Create", -1)
                ])]),
                _: 1
              }, 8, ["disabled"])
            ])
          ], 32)
        ]),
        _: 1
      }, 8, ["visible", "closable", "close-on-escape"])
    ], 64));
  }
}), ri = { class: "kx-head" }, ai = { class: "kx-head-icon" }, oi = { class: "kx-head-text" }, ii = { class: "kx-title" }, ni = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, si = {
  key: 1,
  class: "kx-loading",
  role: "status"
}, li = /* @__PURE__ */ we({
  __name: "CatalogShell",
  props: {
    catalogId: {}
  },
  setup(e) {
    const t = e, r = w(null), i = w(At()), s = w(""), d = w(""), u = w([]), v = Qe(), g = R(() => i.value.actions.filter((A) => A.target === "catalog"));
    async function C(A) {
      const b = await Promise.all(g.value.map(async (z) => await qe(z.tag) ? z.tag : null));
      A() && (u.value = b.filter((z) => z !== null));
    }
    async function I() {
      const A = v();
      d.value = "";
      try {
        const [b, z] = await Promise.all([W.schema(t.catalogId), W.catalogSummary(t.catalogId)]);
        if (!A()) return;
        r.value = b, i.value = yr(b), s.value = z.title || "Untitled catalog", C(A);
      } catch (b) {
        A() && (d.value = b instanceof Error ? b.message : "Could not load the catalog.");
      }
    }
    const V = Ge(`component.${t.catalogId}`, () => {
      I();
    });
    return ut(I), Pe(() => {
      V(), v();
    }), (A, b) => r.value ? (l(), N(ti, {
      key: 0,
      "catalog-id": e.catalogId,
      schema: r.value,
      slots: i.value,
      title: s.value
    }, {
      default: L(() => [
        (l(!0), p(P, null, q(g.value, (z) => (l(), p(P, {
          key: z.tag
        }, [
          u.value.includes(z.tag) ? (l(), N(ge(z.tag), {
            key: 0,
            "catalog-id": e.catalogId,
            "product-ids": "[]",
            target: "catalog",
            onDone: I,
            onNavigate: c($t)
          }, null, 40, ["catalog-id", "onNavigate"])) : T("", !0)
        ], 64))), 128))
      ]),
      _: 1
    }, 8, ["catalog-id", "schema", "slots", "title"])) : (l(), p(P, { key: 1 }, [
      h("header", ri, [
        y(c(M), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to catalogs",
          onClick: b[0] || (b[0] = (z) => c(ke)({ name: "catalogs" }))
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        h("div", ai, [
          y(c(U), {
            icon: "tabler:packages",
            "aria-hidden": "true"
          })
        ]),
        h("div", oi, [
          h("h1", ii, $(s.value || "Catalog"), 1),
          b[1] || (b[1] = h("p", { class: "kx-head-sub" }, "Products", -1))
        ])
      ]),
      d.value ? (l(), p("div", ni, [
        j($(d.value) + " ", 1),
        y(c(M), {
          type: "button",
          onClick: I,
          severity: "secondary",
          outlined: "",
          size: "small"
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:refresh",
              "aria-hidden": "true"
            }),
            b[2] || (b[2] = j(" Retry", -1))
          ]),
          _: 1
        })
      ])) : (l(), p("div", si, "Loading…"))
    ], 64));
  }
}), ci = { class: "pim-stack tight" }, pi = {
  key: 2,
  class: "kx-err inline",
  role: "alert"
}, di = /* @__PURE__ */ we({
  __name: "TermPicker",
  props: {
    catalogId: {},
    attribute: {},
    modelValue: {},
    disabled: { type: Boolean },
    revision: {},
    inputId: {},
    label: {},
    readonly: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const r = e, i = t, s = w([]), d = w(), u = w(""), v = w(!1), g = Qe(), C = R(() => r.attribute.cardinality !== "one"), I = R(() => Fe(r.attribute, r.modelValue).map((b) => typeof b == "string" ? b : Nt(b))), V = R(() => {
      const b = s.value.filter((k) => !k.retired || I.value.includes(k.code)).map((k) => ({ value: k.code, label: Cr(k) })), z = new Set(b.map((k) => k.value));
      return [...I.value.filter((k) => !z.has(k)).map((k) => ({ value: k, label: k })), ...b];
    });
    async function A(b) {
      const z = g();
      u.value = "", v.value = !0;
      try {
        const k = await W.termsPage(r.catalogId, r.attribute.vocabulary, b);
        if (!z()) return;
        s.value = b ? [...s.value, ...k.terms] : k.terms, d.value = k.next;
      } catch (k) {
        z() && (u.value = k instanceof Error ? k.message : "Could not load the choices.");
      } finally {
        z() && (v.value = !1);
      }
    }
    return he(() => [r.catalogId, r.attribute.vocabulary, r.revision], () => {
      A();
    }, { immediate: !0 }), Pe(() => {
      g();
    }), (b, z) => (l(), p("div", ci, [
      e.readonly ? (l(), p("p", {
        key: 0,
        class: xe(["pim-read", { muted: !I.value.length }])
      }, $(V.value.filter((k) => I.value.includes(k.value)).map((k) => k.label).join(", ") || "Not set"), 3)) : (l(), N(ge(C.value ? c(ea) : c(Be)), {
        key: 1,
        "input-id": e.inputId,
        "aria-label": e.label,
        "model-value": C.value ? I.value : I.value[0],
        options: V.value,
        "option-label": "label",
        "option-value": "value",
        filter: "",
        "reset-filter-on-hide": "",
        "show-clear": "",
        "append-to": "self",
        display: C.value ? "chip" : void 0,
        placeholder: C.value ? "Choose" : "Not set",
        disabled: e.disabled,
        loading: v.value,
        "empty-message": "No choices yet",
        "empty-filter-message": "No match in the loaded choices",
        "onUpdate:modelValue": z[1] || (z[1] = (k) => i("update:modelValue", C.value ? k ?? [] : k ?? void 0))
      }, rr({ _: 2 }, [
        d.value ? {
          name: "footer",
          fn: L(() => [
            y(c(M), {
              type: "button",
              class: "pim-more-terms",
              label: "Load more choices",
              text: "",
              size: "small",
              loading: v.value,
              onClick: z[0] || (z[0] = ar((k) => A(d.value), ["stop"]))
            }, null, 8, ["loading"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["input-id", "aria-label", "model-value", "options", "display", "placeholder", "disabled", "loading"])),
      u.value ? (l(), p("div", pi, $(u.value), 1)) : T("", !0)
    ]));
  }
});
function ui(e, t, r) {
  return e + "|" + JSON.stringify(Object.fromEntries([...t].sort().map((i) => [i, r[i] ?? "*"])));
}
function mi(e) {
  const t = JSON.parse(e);
  if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("Enter a JSON object.");
  return t;
}
const vi = {
  key: 1,
  class: "pim-stack"
}, fi = {
  key: 3,
  class: "row"
}, hi = {
  key: 4,
  class: "pim-money"
}, gi = {
  class: "pim-currency",
  "aria-hidden": "true"
}, xi = {
  key: 6,
  class: "pim-quantity"
}, bi = {
  key: 9,
  class: "pim-media muted"
}, yi = {
  key: 10,
  class: "pim-picker"
}, ki = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, wi = {
  key: 1,
  class: "pim-chips"
}, Ci = {
  key: 2,
  class: "pim-read muted"
}, _i = ["inert"], Si = {
  key: 0,
  class: "pim-chips"
}, $i = ["value"], Vi = {
  key: 2,
  class: "muted small"
}, Ei = {
  key: 18,
  class: "kx-err inline",
  role: "alert"
}, zi = /* @__PURE__ */ we({
  __name: "FieldControl",
  props: {
    catalogId: {},
    revision: {},
    attribute: {},
    modelValue: {},
    editorTag: {},
    linkTag: {},
    detailTag: {},
    context: {},
    inputId: {},
    label: {},
    disabled: { type: Boolean },
    readonly: { type: Boolean }
  },
  emits: ["update:modelValue", "validity"],
  setup(e, { emit: t }) {
    const r = e, i = t, s = w(!1);
    We(async () => {
      ct(r.attribute) === "component" && (s.value = await qe("wc-component-picker"));
    });
    function d(x) {
      const H = x.detail?.thread_id;
      if (!H) {
        D(C.value ? X.value : void 0);
        return;
      }
      const S = { ref: ["component", H] };
      D(C.value ? [...X.value.filter((te) => te.ref[1] !== H), S] : S);
    }
    const u = R(() => r.attribute), v = R(() => ct(u.value)), g = R(() => Fe(u.value, r.modelValue).map((x) => typeof x == "string" ? x : Nt(x))), C = R(() => u.value.cardinality !== "one"), I = R(() => r.readonly && !r.editorTag && u.value.form !== "ref"), V = R(() => {
      const x = r.modelValue;
      return u.value.form === "time" ? Fe(u.value, x).map((m) => bo(String(m), tt(u.value))).join(", ") : pt(x, void 0, u.value);
    }), A = R(() => {
      const x = Fe(u.value, r.modelValue).length;
      return (x ? x + (x === 1 ? " file." : " files.") : "No file.") + " Agents and imports set it; it cannot be changed here.";
    }), b = R(() => r.inputId ?? "f-" + u.value.id), z = R(() => Array.isArray(r.modelValue) ? r.modelValue : []), k = w([]);
    let E = 0, _ = null;
    he(() => r.modelValue, () => {
      k.value = _?.length === z.value.length ? _ : z.value.map((x, m) => k.value[m] ?? E++), _ = null;
    }, { immediate: !0 });
    function ee(x, m) {
      const H = [...z.value];
      H[x] = m, D(H);
    }
    function O() {
      const x = u.value.form === "record" ? {} : u.value.form === "bool" ? !1 : u.value.form === "int" || u.value.form === "dec" ? 0 : "";
      _ = [...k.value, E++], D([...z.value, x]);
    }
    const re = /* @__PURE__ */ new Set();
    function G(x, m) {
      m ? re.delete(x) : re.add(x), i("validity", re.size === 0);
    }
    function Q(x) {
      re.delete(k.value[x]), i("validity", re.size === 0), _ = k.value.filter((m, H) => H !== x), D(z.value.filter((m, H) => H !== x));
    }
    const ie = w(""), Z = w("");
    let ce = "";
    he(() => r.modelValue, (x) => {
      const m = JSON.stringify(x ?? {}, null, 1);
      m !== ce && (ce = m, ie.value = m, Z.value = "", u.value.form === "record" && !C.value && i("validity", !0));
    }, { immediate: !0 });
    function Oe(x) {
      ie.value = x;
      try {
        const m = mi(x);
        ce = JSON.stringify(m, null, 1), Z.value = "", i("validity", !0), D(m);
      } catch (m) {
        Z.value = m instanceof Error ? m.message : "Enter a JSON object.", i("validity", !1);
      }
    }
    function D(x) {
      i("update:modelValue", x);
    }
    const pe = R(() => typeof r.modelValue == "string" ? r.modelValue : r.modelValue == null ? "" : String(r.modelValue)), Ce = R(() => {
      const x = r.modelValue;
      return x == null ? "" : typeof x == "string" || typeof x == "number" ? String(x) : Ye(x);
    }), Te = R(() => wo(u.value)), de = R(() => {
      const x = r.modelValue;
      if (x && typeof x == "object" && "v" in x) {
        const m = x;
        return { amount: Ye(m.v), unit: m.u };
      }
      if (typeof x == "string") {
        const [m, H] = x.split(/\s+/);
        return { amount: m ?? "", unit: H ?? Te.value[0] ?? "" };
      }
      return { amount: "", unit: Te.value[0] ?? "" };
    });
    function Ie(x, m) {
      D(x.trim() === "" ? void 0 : `${x.trim()} ${m}`);
    }
    const oe = w(""), _e = w([]), Se = w(""), X = R(() => Fe(u.value, r.modelValue).filter((x) => !!x && typeof x == "object" && "ref" in x)), ue = w({});
    async function Ne() {
      const x = typeof oe.value == "string" ? oe.value.trim() : "";
      if (!x) {
        _e.value = [];
        return;
      }
      try {
        _e.value = (await W.query(r.catalogId, { text: x, limit: 8 })).items;
      } catch (m) {
        Se.value = m instanceof Error ? m.message : "Could not search products.";
      }
    }
    function ne(x) {
      ue.value[x.product_id] = x.sku;
      const m = { ref: ["product", x.product_id] };
      D(C.value ? [...X.value.filter((H) => H.ref[1] !== x.product_id), m] : m), oe.value = "", _e.value = [];
    }
    function Le(x) {
      const m = X.value.filter((H) => H.ref[1] !== x);
      D(C.value ? m : void 0);
    }
    async function Re() {
      for (const x of X.value)
        if (!ue.value[x.ref[1]])
          try {
            ue.value[x.ref[1]] = (await W.product(r.catalogId, { id: x.ref[1] })).product.sku;
          } catch {
            ue.value[x.ref[1]] = x.ref[1];
          }
    }
    We(Re), he(X, Re);
    function He(x) {
      const m = x.split(",").map((S) => S.trim()).filter(Boolean);
      if (!m.length) return D(void 0);
      const H = m.map((S) => ({ ref: [v.value, S] }));
      D(C.value ? H : H[0]);
    }
    const se = R(() => typeof r.modelValue == "string" ? r.modelValue.slice(0, tt(u.value) ? 10 : 16) : "");
    function me(x) {
      if (!x) return D(void 0);
      D(tt(u.value) ? x : x + ":00Z");
    }
    const ve = R(() => JSON.stringify(r.modelValue ?? null)), $e = R(() => JSON.stringify(r.attribute.config ?? {}));
    function le(x) {
      const m = x.detail;
      D(m && typeof m == "object" && "value" in m ? m.value : m);
    }
    return (x, m) => {
      const H = Nr("FieldControl", !0);
      return l(), p(P, null, [
        I.value ? (l(), p("p", {
          key: 0,
          class: xe(["pim-read", { muted: !V.value }])
        }, $(V.value || "Not set"), 3)) : C.value && e.attribute.form !== "ref" && !e.editorTag ? (l(), p("div", vi, [
          (l(!0), p(P, null, q(z.value, (S, te) => (l(), p("div", {
            key: k.value[te],
            class: "row"
          }, [
            y(H, {
              "catalog-id": e.catalogId,
              attribute: { ...e.attribute, cardinality: "one" },
              "input-id": b.value + "-" + te,
              revision: e.revision,
              "model-value": S,
              disabled: e.disabled,
              context: e.context,
              "onUpdate:modelValue": (Ve) => ee(te, Ve),
              onValidity: (Ve) => G(k.value[te], Ve)
            }, null, 8, ["catalog-id", "attribute", "input-id", "revision", "model-value", "disabled", "context", "onUpdate:modelValue", "onValidity"]),
            y(c(M), {
              type: "button",
              disabled: e.disabled,
              "aria-label": "Remove value " + (te + 1),
              onClick: (Ve) => Q(te),
              severity: "secondary",
              outlined: ""
            }, {
              default: L(() => [
                y(c(U), {
                  icon: "tabler:x",
                  "aria-hidden": "true"
                }),
                m[12] || (m[12] = j(" Remove", -1))
              ]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])
          ]))), 128)),
          y(c(M), {
            type: "button",
            disabled: e.disabled,
            onClick: O,
            severity: "secondary",
            outlined: ""
          }, {
            default: L(() => [
              y(c(U), {
                icon: "tabler:plus",
                "aria-hidden": "true"
              }),
              m[13] || (m[13] = j(" Add value", -1))
            ]),
            _: 1
          }, 8, ["disabled"])
        ])) : e.editorTag ? (l(), N(ge(e.editorTag), {
          key: 2,
          "catalog-id": e.catalogId,
          value: ve.value,
          config: $e.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: le
        }, null, 40, ["catalog-id", "value", "config", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "bool" ? (l(), p("label", fi, [
          y(c(Xr), {
            "input-id": b.value,
            "model-value": e.modelValue === !0,
            disabled: e.disabled,
            "onUpdate:modelValue": m[0] || (m[0] = (S) => D(S))
          }, null, 8, ["input-id", "model-value", "disabled"]),
          h("span", null, $(e.modelValue === !0 ? "Yes" : e.modelValue === !1 ? "No" : "Not set"), 1)
        ])) : c(Et)(e.attribute) ? (l(), p("div", hi, [
          y(c(ye), {
            id: b.value,
            type: "text",
            inputmode: "decimal",
            value: Ce.value,
            disabled: e.disabled,
            onInput: m[1] || (m[1] = (S) => D(S.target.value === "" ? void 0 : S.target.value))
          }, null, 8, ["id", "value", "disabled"]),
          h("span", gi, $(c(Et)(e.attribute)), 1)
        ])) : e.attribute.form === "int" || e.attribute.form === "dec" ? (l(), N(c(ye), {
          key: 5,
          id: b.value,
          type: "text",
          inputmode: "decimal",
          value: Ce.value,
          disabled: e.disabled,
          onInput: m[2] || (m[2] = (S) => D(S.target.value === "" ? void 0 : S.target.value))
        }, null, 8, ["id", "value", "disabled"])) : e.attribute.form === "quantity" ? (l(), p("div", xi, [
          y(c(ye), {
            id: b.value,
            type: "text",
            inputmode: "decimal",
            value: de.value.amount,
            disabled: e.disabled,
            onInput: m[3] || (m[3] = (S) => Ie(S.target.value, de.value.unit))
          }, null, 8, ["id", "value", "disabled"]),
          y(c(Be), {
            "model-value": de.value.unit,
            disabled: e.disabled,
            "onUpdate:modelValue": m[4] || (m[4] = (S) => Ie(de.value.amount, S)),
            class: "unit",
            "aria-label": e.label && e.label + " unit",
            options: [...Te.value.map((S) => ({ value: S, label: String(S) }))],
            "option-label": "label",
            "option-value": "value",
            appendTo: "self"
          }, null, 8, ["model-value", "disabled", "aria-label", "options"])
        ])) : e.attribute.form === "time" ? (l(), N(c(ye), {
          key: 7,
          id: b.value,
          type: c(tt)(e.attribute) ? "date" : "datetime-local",
          value: se.value,
          disabled: e.disabled,
          onInput: m[5] || (m[5] = (S) => me(S.target.value))
        }, null, 8, ["id", "type", "value", "disabled"])) : e.attribute.form === "ref" && v.value === "term" ? (l(), N(di, {
          key: 8,
          readonly: e.readonly,
          "catalog-id": e.catalogId,
          attribute: e.attribute,
          "model-value": e.modelValue,
          disabled: e.disabled,
          revision: e.revision,
          "input-id": b.value,
          label: e.label,
          "onUpdate:modelValue": D
        }, null, 8, ["readonly", "catalog-id", "attribute", "model-value", "disabled", "revision", "input-id", "label"])) : e.attribute.form === "ref" && v.value === "asset" ? (l(), p("p", bi, [
          y(c(U), {
            icon: "tabler:photo",
            "aria-hidden": "true"
          }),
          h("span", null, $(A.value), 1)
        ])) : e.attribute.form === "ref" && v.value === "product" ? (l(), p("div", yi, [
          Se.value ? (l(), p("div", ki, $(Se.value), 1)) : T("", !0),
          X.value.length ? (l(), p("div", wi, [
            (l(!0), p(P, null, q(X.value, (S) => (l(), N(c(De), {
              key: S.ref[1],
              class: "kx-tag-sm mono",
              severity: "secondary"
            }, {
              default: L(() => [
                j($(ue.value[S.ref[1]] ?? "…"), 1),
                !e.disabled && !e.readonly ? (l(), N(c(M), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove " + (ue.value[S.ref[1]] ?? S.ref[1]),
                  onClick: (te) => Le(S.ref[1]),
                  size: "small",
                  text: "",
                  severity: "secondary"
                }, {
                  default: L(() => [
                    y(c(U), { icon: "tabler:x" })
                  ]),
                  _: 1
                }, 8, ["aria-label", "onClick"])) : T("", !0)
              ]),
              _: 2
            }, 1024))), 128))
          ])) : T("", !0),
          e.readonly && !X.value.length ? (l(), p("p", Ci, "Not set")) : T("", !0),
          !e.disabled && !e.readonly && (C.value || !X.value.length) ? (l(), N(c(Zr), {
            key: 3,
            "input-id": b.value,
            modelValue: oe.value,
            "onUpdate:modelValue": m[6] || (m[6] = (S) => oe.value = S),
            suggestions: _e.value,
            "option-label": "sku",
            appendTo: "self",
            placeholder: "Search products by SKU or text",
            delay: 200,
            onComplete: Ne,
            onItemSelect: m[7] || (m[7] = (S) => ne(S.value))
          }, null, 8, ["input-id", "modelValue", "suggestions"])) : T("", !0)
        ])) : e.readonly && e.attribute.form === "ref" && (v.value === "component" || e.linkTag) ? (l(), p("p", {
          key: 11,
          class: xe(["pim-read", { muted: !X.value.length }])
        }, [
          X.value.length ? e.detailTag ? (l(!0), p(P, { key: 1 }, q(X.value, (S) => (l(), N(ge(e.detailTag), {
            key: S.ref[1],
            "catalog-id": e.catalogId,
            kind: v.value,
            target: S.ref[1]
          }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : (l(), p(P, { key: 2 }, [
            j($(V.value), 1)
          ], 64)) : (l(), p(P, { key: 0 }, [
            j("Not set")
          ], 64))
        ], 2)) : e.attribute.form === "ref" && v.value === "component" && !e.linkTag ? (l(), p("div", {
          key: 12,
          class: "pim-stack",
          inert: e.disabled || void 0
        }, [
          C.value ? (l(), p("div", Si, [
            (l(!0), p(P, null, q(X.value, (S) => (l(), N(c(De), {
              key: S.ref[1],
              class: "kx-tag-sm",
              severity: "secondary"
            }, {
              default: L(() => [
                m[14] || (m[14] = j("Linked component", -1)),
                e.disabled ? T("", !0) : (l(), N(c(M), {
                  key: 0,
                  type: "button",
                  "aria-label": "Remove component",
                  onClick: (te) => Le(S.ref[1]),
                  text: "",
                  severity: "secondary",
                  size: "small"
                }, {
                  default: L(() => [
                    y(c(U), {
                      icon: "tabler:x",
                      "aria-hidden": "true"
                    })
                  ]),
                  _: 1
                }, 8, ["onClick"]))
              ]),
              _: 2
            }, 1024))), 128))
          ])) : T("", !0),
          s.value ? (l(), p("wc-component-picker", {
            key: 1,
            value: JSON.stringify({ thread_id: C.value ? "" : X.value[0]?.ref[1] ?? "" }),
            onChange: d
          }, null, 40, $i)) : (l(), p("span", Vi, "Component picker is loading."))
        ], 8, _i)) : e.attribute.form === "ref" && e.linkTag ? (l(), N(ge(e.linkTag), {
          key: 13,
          "catalog-id": e.catalogId,
          kind: v.value,
          value: ve.value,
          context: JSON.stringify(e.context ?? {}),
          cardinality: e.attribute.cardinality,
          label: e.label,
          readonly: e.disabled || void 0,
          onChange: le
        }, null, 40, ["catalog-id", "kind", "value", "context", "cardinality", "label", "readonly"])) : e.attribute.form === "ref" ? (l(), N(c(ye), {
          key: 14,
          id: b.value,
          value: g.value.join(", "),
          disabled: e.disabled,
          placeholder: v.value + " id",
          onInput: m[8] || (m[8] = (S) => He(S.target.value)),
          class: "mono"
        }, null, 8, ["id", "value", "disabled", "placeholder"])) : e.attribute.form === "record" ? (l(), N(c(Ut), {
          key: 15,
          id: b.value,
          rows: "3",
          value: ie.value,
          "aria-invalid": !!Z.value,
          disabled: e.disabled,
          onInput: m[9] || (m[9] = (S) => Oe(S.target.value)),
          class: "mono"
        }, null, 8, ["id", "value", "aria-invalid", "disabled"])) : e.attribute.type.endsWith(":rich_text") || e.attribute.type.endsWith(":text") && pe.value.length > 80 ? (l(), N(c(Ut), {
          key: 16,
          id: b.value,
          rows: "3",
          value: pe.value,
          disabled: e.disabled,
          onInput: m[10] || (m[10] = (S) => D(S.target.value))
        }, null, 8, ["id", "value", "disabled"])) : (l(), N(c(ye), {
          key: 17,
          id: b.value,
          class: xe({ mono: e.attribute.type.endsWith(":identifier") }),
          type: "text",
          value: pe.value,
          disabled: e.disabled,
          onInput: m[11] || (m[11] = (S) => D(S.target.value))
        }, null, 8, ["id", "class", "value", "disabled"])),
        Z.value ? (l(), p("span", Ei, $(Z.value), 1)) : T("", !0),
        e.attribute.form === "ref" && e.detailTag && !e.linkTag && !e.readonly ? (l(!0), p(P, { key: 19 }, q(c(Fe)(e.attribute, e.modelValue), (S) => (l(), N(ge(e.detailTag), {
          key: S.ref[1],
          "catalog-id": e.catalogId,
          kind: v.value,
          target: S.ref[1]
        }, null, 8, ["catalog-id", "kind", "target"]))), 128)) : T("", !0)
      ], 64);
    };
  }
}), Oi = { class: "kx-head pim-head" }, Ti = { class: "kx-head-icon" }, Ii = { class: "kx-head-text" }, Ai = { class: "pim-title-line" }, Pi = ["title"], Ni = { class: "mono" }, Li = { class: "kx-head-sub" }, Ri = { class: "kx-head-actions" }, ji = {
  key: 1,
  class: "muted small",
  role: "status"
}, Ui = { class: "pim-status-value" }, Mi = ["data-status"], Fi = {
  key: 0,
  class: "pim-toolbar",
  "aria-label": "Product sections"
}, Di = { class: "small muted" }, Bi = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, qi = {
  key: 2,
  class: "kx-loading"
}, Hi = {
  key: 0,
  class: "pim-lineage small muted"
}, Ji = { key: 0 }, Wi = { class: "form pim-product-form" }, Ki = ["data-aspect"], Yi = { class: "pim-aspect-head" }, Gi = { class: "pim-fields" }, Qi = { class: "pim-f-label" }, Zi = ["for"], Xi = ["title", "aria-label"], en = {
  key: 0,
  class: "pim-f-note on"
}, tn = {
  key: 1,
  class: "pim-f-note"
}, rn = {
  key: 0,
  class: "pim-extension-panel"
}, an = { class: "pim-stack" }, on = { class: "pim-table" }, nn = { class: "pim-group-head" }, sn = { class: "pim-card-body pad pim-stack history" }, ln = {
  key: 0,
  class: "kx-err",
  role: "alert"
}, cn = {
  key: 1,
  class: "muted small"
}, pn = {
  key: 2,
  class: "muted small",
  role: "status"
}, dn = ["title"], un = {
  key: 0,
  class: "muted small"
}, mn = { class: "muted small pim-history-by" }, vn = ["datetime"], fn = { class: "pim-table" }, hn = { class: "pim-group-head" }, gn = { class: "pim-card-body pad pim-stack" }, xn = {
  key: 0,
  class: "muted small"
}, bn = {
  key: 1,
  class: "muted small"
}, yn = { class: "muted small" }, kn = {
  key: 2,
  class: "small muted pim-findings"
}, wn = /* @__PURE__ */ we({
  __name: "ProductEditor",
  props: {
    catalogId: {},
    productId: {}
  },
  setup(e) {
    const t = e, r = w(null), i = w(null), s = w(At()), d = w([]), u = w(0), v = w({}), g = w(/* @__PURE__ */ new Map()), C = w(""), I = w(!1), V = w(!1), A = w(""), b = w(""), z = w(""), k = w(null), E = Qe(), _ = w(/* @__PURE__ */ new Set());
    function ee(n, o) {
      o ? _.value.delete(Z(n)) : _.value.add(Z(n));
    }
    const O = R(() => i.value?.product), re = R(() => {
      const n = i.value?.values["core.name"]?.value;
      return typeof n == "string" && n.trim() ? n : O.value?.sku || "Untitled product";
    }), G = R(() => r.value && O.value ? r.value.families[O.value.family] : void 0), Q = R(() => {
      if (!r.value || !O.value || !i.value) return [];
      const n = O.value.product_id, o = i.value.values, a = /* @__PURE__ */ new Map();
      for (const [K, ae] of Object.entries(r.value.attributes)) {
        if (o[K]?.owner !== n) continue;
        const fe = K.split(".")[0];
        a.has(fe) || a.set(fe, []), a.get(fe).push([K, ae]);
      }
      const f = /* @__PURE__ */ new Map();
      for (const K of r.value.declaration.aspects ?? []) {
        f.set(K.namespace, f.size);
        for (const ae of K.attributes ?? []) f.set(K.namespace + "." + ae.code, f.size);
      }
      const F = (K) => f.get(K) ?? Number.MAX_SAFE_INTEGER, B = (K, ae) => F(K) - F(ae) || K.localeCompare(ae);
      return [...a.entries()].sort(([K], [ae]) => B(K, ae)).map(([K, ae]) => ({ aspect: K, attributes: ae.sort(([fe], [ft]) => B(fe, ft)) }));
    }), ie = R(() => r.value?.dimensions ?? []);
    function Z(n) {
      return ui(n, r.value?.attributes[n]?.scope ?? [], v.value);
    }
    function ce(n) {
      const o = g.value.get(Z(n));
      return o ? o.clear ? void 0 : o.value : i.value?.values[n]?.value;
    }
    function Oe(n) {
      const o = i.value?.values[n];
      return !o || g.value.has(Z(n)) ? "" : o.state === "inherited" ? "inherited" : o.state === "fallback" ? "falls back" : o.state === "default" ? "default" : o.state === "cleared" ? "intentionally empty" : o.source ? "from " + o.source : "";
    }
    function D(n) {
      const o = i.value?.values[n];
      return !r.value?.access.write || !!o && o.state === "inherited";
    }
    function pe(n, o) {
      g.value.size || (k.value = O.value?.version ?? null), o === void 0 || o === "" ? g.value.set(Z(n), { clear: !0 }) : g.value.set(Z(n), { value: o }), g.value = new Map(g.value);
    }
    function Ce(n) {
      g.value.delete(Z(n)), g.value = new Map(g.value), _.value.delete(Z(n)), g.value.size || (k.value = null);
    }
    function Te() {
      g.value = /* @__PURE__ */ new Map(), _.value.clear(), k.value = null, ne();
    }
    function de(n) {
      if (!r.value) return [];
      const o = Co(G.value, n), a = _o(r.value, o);
      return a.length ? a : o;
    }
    function Ie(n, o) {
      const a = [], f = Oe(n);
      return f && a.push(f), o.cardinality !== "one" && !D(n) && a.push(o.cardinality === "set" ? "several" : "in order"), o.scope.length && a.push("per " + o.scope.join(" and ")), a.join(" · ");
    }
    const oe = ["active", "draft", "archived"].map((n) => ({ value: n, label: Me(n) })), _e = {
      product_has_variants: "This product has variants. Delete them first.",
      product_referenced: "Other products refer to this one. Remove those references first."
    };
    async function Se(n) {
      if (!O.value || I.value || g.value.size) return !1;
      I.value = !0, C.value = "";
      try {
        const a = (await W.apply(t.catalogId, [{ product: { id: O.value.product_id }, expect_version: O.value.version, ...n }])).outcomes[0];
        if (a?.outcome === "updated" || a?.outcome === "unchanged") return !0;
        if (a?.outcome === "conflict")
          return await ne(), C.value = "Someone else changed this product. It is reloaded; try again.", !1;
        const f = a?.findings?.[0];
        return C.value = f?.code && _e[f.code] || f?.message || "The catalog did not accept the change.", !1;
      } catch (o) {
        return C.value = o instanceof Error ? o.message : "Could not change the product.", !1;
      } finally {
        I.value = !1;
      }
    }
    async function X(n) {
      n !== O.value?.status && await Se({ status: n }) && await ne();
    }
    async function ue() {
      if (!O.value) return;
      await Ot.confirm({
        header: "Delete product",
        message: `${O.value.sku} “${re.value}” goes to the trash with its values and history, and leaves every channel it is published to. An agent can restore it until the catalog empties its trash.`,
        icon: "tabler:alert-triangle",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await Se({ delete: !0 }) && ke({ name: "catalog", id: t.catalogId });
    }
    async function Ne() {
      if (!(!O.value || !r.value || _.value.size)) {
        I.value = !0, C.value = "", A.value = "";
        try {
          const n = [], o = [];
          for (const [B, K] of g.value) {
            const [ae, fe] = B.split("|"), ft = r.value.attributes[ae], ht = { attr: ae }, Lt = JSON.parse(fe), gt = {};
            for (const xt of ft.scope) Lt[xt] && (gt[xt] = Lt[xt]);
            Object.keys(gt).length && (ht.ctx = gt), K.clear ? o.push(ht) : n.push({ ...ht, value: K.value });
          }
          const a = { product: { id: O.value.product_id }, expect_version: k.value ?? O.value.version };
          n.length && (a.set = n), o.length && (a.clear = o);
          const F = (await W.apply(t.catalogId, [a])).outcomes[0];
          if (F?.outcome === "conflict")
            throw new Error("Someone else changed this product. Your edits keep their original version; discard them to reload or reconcile them before saving.");
          if (!F || F.outcome !== "updated" && F.outcome !== "unchanged")
            throw new Error(F?.findings?.map((B) => B.message ?? B.code).join("; ") || F?.outcome || "not saved");
          g.value = /* @__PURE__ */ new Map(), k.value = null, A.value = F.outcome === "unchanged" ? "Nothing changed" : `Saved as version ${F.version}`, setTimeout(() => {
            g.value.size === 0 && (A.value = "");
          }, 4e3), await ne();
        } catch (n) {
          C.value = n instanceof Error ? n.message : "Could not save.";
        } finally {
          I.value = !1;
        }
      }
    }
    async function ne() {
      const n = E();
      V.value = !0;
      const o = { ...v.value };
      C.value = "";
      try {
        const a = await W.schema(t.catalogId);
        if (!n()) return;
        for (const B of a.dimensions) o[B.name] || (o[B.name] = B.members[0]);
        const f = await W.product(t.catalogId, { id: t.productId }, Object.keys(o).length ? o : void 0);
        if (!n()) return;
        v.value = o, r.value = a, i.value = f, s.value = yr(a), mt(), Ve(), z.value || (z.value = (await W.catalogSummary(t.catalogId)).title), !b.value && Q.value.length && (b.value = Q.value[0].aspect);
        const F = await Promise.all(vo(s.value).map(async (B) => await qe(B) ? B : null));
        if (!n()) return;
        d.value = F.filter((B) => B !== null);
      } catch (a) {
        if (!n()) return;
        C.value = a instanceof Error ? a.message : "Could not load the product.";
      } finally {
        n() && (V.value = !1);
      }
    }
    function Le(n) {
      const o = s.value.editors[n.type];
      return o && d.value.includes(o) ? o : void 0;
    }
    function Re(n) {
      const o = s.value.links[ct(n)]?.picker;
      return o && d.value.includes(o) ? o : void 0;
    }
    function He(n) {
      const o = s.value.links[ct(n)]?.detail;
      return o && d.value.includes(o) ? o : void 0;
    }
    function se(n, o) {
      v.value = { ...v.value, [n]: o }, ne();
    }
    const me = w(null);
    function ve(n) {
      b.value = n, me.value?.querySelector(`[data-aspect="${n}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const $e = R(() => Object.entries(i.value?.readiness ?? {})), le = w([]), x = w({}), m = w(""), H = w({});
    async function S() {
      const n = new Set(le.value.flatMap((a) => a.attribute && r.value?.attributes[a.attribute]?.vocabulary || [])), o = await Promise.all([...n].map(async (a) => [a, (await W.termsPage(t.catalogId, a)).terms]));
      H.value = Object.fromEntries(o);
    }
    const te = w("");
    async function Ve() {
      m.value = "", te.value = "";
      try {
        le.value = (await W.history(t.catalogId, { id: t.productId, limit: 12 })).entries;
      } catch (n) {
        m.value = n instanceof Error ? n.message : "Could not load history.";
        return;
      }
      try {
        await S();
      } catch {
      }
      try {
        x.value = await W.principalLabels(le.value.map((n) => n.actor));
      } catch (n) {
        te.value = n instanceof Error ? n.message : "Could not load names.";
      }
    }
    function Ee(n) {
      if (n.kind === "value" || n.attribute)
        return So(n.attribute ? Y(n.attribute) : "value", n.before, n.after, n.attribute ? r.value?.attributes[n.attribute] : void 0, H.value);
      switch (n.kind) {
        case "created":
          return "Created";
        case "released":
          return `Released v${String(n.after?.version ?? "")}`;
        case "withdrawn":
          return "Withdrawn";
        case "status":
          return `Status: ${Me(String(n.before ?? ""))} → ${Me(String(n.after ?? ""))}`;
        case "moved":
          return "Moved under another parent";
        default:
          return Y(n.kind);
      }
    }
    const je = w([]);
    async function mt() {
      const n = [];
      let o = O.value?.parent_id;
      for (; o; )
        try {
          const a = await W.product(t.catalogId, { id: o });
          n.unshift({ product_id: a.product.product_id, sku: a.product.sku }), o = a.product.parent_id;
        } catch {
          break;
        }
      je.value = n;
    }
    function Je(n) {
      const o = n.context ? ` for ${n.context.replace(/;/g, ", ").replace(/=/g, " ")}` : "", a = n.attribute ? Y(n.attribute) : "";
      return n.code === "missing" ? `${a} is missing${o}` : n.code === "not_authored" ? `${a} needs its own value${o}, not a fallback` : n.code === "check_unavailable" ? "A check could not run" : n.message ?? `${n.code ?? "finding"} ${a}${o}`;
    }
    const vt = Ge(`component.${t.catalogId}`, () => {
      W.invalidateTerms(t.catalogId), u.value++, g.value.size === 0 && ne();
    });
    return ut(ne), Pe(() => {
      vt(), E();
    }), (n, o) => (l(), p(P, null, [
      h("header", Oi, [
        y(c(M), {
          type: "button",
          text: "",
          severity: "secondary",
          size: "small",
          "aria-label": "Back to " + (z.value || "catalog"),
          onClick: o[0] || (o[0] = (a) => c(ke)({ name: "catalog", id: e.catalogId }))
        }, {
          default: L(() => [
            y(c(U), {
              icon: "tabler:arrow-left",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["aria-label"]),
        h("div", Ti, [
          y(c(U), {
            icon: "tabler:package",
            "aria-hidden": "true"
          })
        ]),
        h("div", Ii, [
          h("div", Ai, [
            h("h1", {
              class: "kx-title pim-one-line",
              title: re.value
            }, $(re.value), 9, Pi),
            O.value ? (l(), p(P, { key: 0 }, [
              h("code", Ni, $(O.value.sku), 1),
              y(c(De), {
                class: "kx-tag-sm",
                severity: "secondary",
                value: c(Y)(O.value.family)
              }, null, 8, ["value"]),
              r.value?.access.write ? T("", !0) : (l(), N(c(De), {
                key: 0,
                class: "kx-tag-sm",
                severity: c(wr)(O.value.status),
                value: c(Me)(O.value.status)
              }, null, 8, ["severity", "value"]))
            ], 64)) : T("", !0)
          ]),
          h("p", Li, $([z.value || "Catalog", O.value ? "Version " + O.value.version : ""].filter(Boolean).join(" · ")), 1)
        ]),
        h("div", Ri, [
          g.value.size ? (l(), N(c(De), {
            key: 0,
            class: "kx-tag-sm",
            severity: "warn",
            value: "Unsaved changes"
          })) : A.value ? (l(), p("span", ji, $(A.value), 1)) : T("", !0),
          (l(!0), p(P, null, q(s.value.actions.filter((a) => a.target === "product"), (a) => (l(), p(P, {
            key: a.tag
          }, [
            O.value && d.value.includes(a.tag) ? (l(), N(ge(a.tag), {
              key: 0,
              "catalog-id": e.catalogId,
              "product-ids": JSON.stringify([O.value.product_id]),
              target: "product",
              onNavigate: c($t)
            }, null, 40, ["catalog-id", "product-ids", "onNavigate"])) : T("", !0)
          ], 64))), 128)),
          O.value && r.value?.access.write ? (l(), p(P, { key: 2 }, [
            y(c(Be), {
              class: "pim-status",
              "aria-label": "Status",
              "model-value": O.value.status,
              options: c(oe),
              "option-label": "label",
              "option-value": "value",
              "append-to": "self",
              disabled: I.value || V.value || g.value.size > 0,
              title: g.value.size ? "Save or discard your changes first" : "Status",
              "onUpdate:modelValue": X
            }, {
              value: L(({ value: a }) => [
                h("span", Ui, [
                  h("span", {
                    class: "pim-dot",
                    "data-status": a,
                    "aria-hidden": "true"
                  }, null, 8, Mi),
                  j($(c(Me)(a)), 1)
                ])
              ]),
              _: 1
            }, 8, ["model-value", "options", "disabled", "title"]),
            y(c(M), {
              type: "button",
              severity: "secondary",
              text: "",
              "aria-label": "Delete product",
              title: g.value.size ? "Save or discard your changes first" : "Delete product",
              disabled: I.value || V.value || g.value.size > 0,
              onClick: ue
            }, {
              default: L(() => [
                y(c(U), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["title", "disabled"])
          ], 64)) : T("", !0),
          r.value?.access.write ? (l(), N(c(M), {
            key: 3,
            type: "button",
            disabled: !g.value.size || I.value,
            class: "pim-discard",
            onClick: Te,
            severity: "secondary",
            outlined: ""
          }, {
            default: L(() => [
              y(c(U), {
                icon: "tabler:restore",
                "aria-hidden": "true"
              }),
              o[2] || (o[2] = j(" Discard", -1))
            ]),
            _: 1
          }, 8, ["disabled"])) : T("", !0),
          r.value?.access.write ? (l(), N(c(M), {
            key: 4,
            type: "button",
            disabled: !g.value.size || I.value || V.value || _.value.size > 0,
            class: "pim-primary",
            onClick: Ne
          }, {
            default: L(() => [...o[3] || (o[3] = [
              j("Save", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])) : T("", !0)
        ])
      ]),
      O.value && r.value ? (l(), p("div", Fi, [
        y(c(Kr), {
          value: b.value,
          "onUpdate:value": o[1] || (o[1] = (a) => ve(String(a)))
        }, {
          default: L(() => [
            y(c(Yr), null, {
              default: L(() => [
                (l(!0), p(P, null, q(Q.value, (a) => (l(), N(c(Gr), {
                  key: a.aspect,
                  value: a.aspect
                }, {
                  default: L(() => [
                    j($(c(Y)(a.aspect)), 1)
                  ]),
                  _: 2
                }, 1032, ["value"]))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        (l(!0), p(P, null, q(ie.value, (a) => (l(), p("label", {
          key: a.name,
          class: "row"
        }, [
          h("span", Di, $(c(Y)(a.name)), 1),
          y(c(Qr), {
            "model-value": v.value[a.name],
            options: a.members,
            "allow-empty": !1,
            "aria-label": a.name,
            "onUpdate:modelValue": (f) => se(a.name, f)
          }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])
        ]))), 128))
      ])) : T("", !0),
      C.value ? (l(), p("div", Bi, $(C.value), 1)) : T("", !0),
      !O.value || !r.value ? (l(), p("div", qi, "Loading…")) : (l(), p(P, { key: 3 }, [
        je.value.length ? (l(), p("div", Hi, [
          o[4] || (o[4] = j(" Belongs to ", -1)),
          (l(!0), p(P, null, q(je.value, (a, f) => (l(), p(P, {
            key: a.product_id
          }, [
            y(c(M), {
              link: "",
              size: "small",
              class: "pim-sku mono",
              label: a.sku,
              onClick: (F) => c(ke)({ name: "product", id: e.catalogId, product: a.product_id })
            }, null, 8, ["label", "onClick"]),
            f < je.value.length - 1 ? (l(), p("span", Ji, " › ")) : T("", !0)
          ], 64))), 128))
        ])) : T("", !0),
        h("div", {
          ref_key: "editorEl",
          ref: me,
          class: "pim-editor"
        }, [
          h("section", Wi, [
            Q.value.length === 0 ? (l(), N(lt, {
              key: 0,
              icon: "tabler:forms",
              title: "No fields at this level",
              hint: "The family sets these fields on another level of the product."
            })) : T("", !0),
            (l(!0), p(P, null, q(Q.value, (a) => (l(), p("section", {
              key: a.aspect,
              class: "pim-aspect",
              "data-aspect": a.aspect
            }, [
              h("header", Yi, [
                h("h3", null, $(c(Y)(a.aspect)), 1)
              ]),
              h("div", Gi, [
                (l(!0), p(P, null, q(a.attributes, ([f, F]) => (l(), p("div", {
                  key: f,
                  class: xe(["pim-f", ["pim-w-" + F.width, { dirty: g.value.has(Z(f)), locked: D(f) }]])
                }, [
                  h("div", Qi, [
                    h("label", {
                      for: "f-" + F.id
                    }, [
                      j($(c(Y)(f)), 1),
                      de(f).length && r.value.access.write ? (l(), p("span", {
                        key: 0,
                        class: "pim-req",
                        title: "Required for " + de(f).join(", "),
                        "aria-label": "required for " + de(f).join(", ")
                      }, "*", 8, Xi)) : T("", !0)
                    ], 8, Zi),
                    g.value.has(Z(f)) ? (l(), p("span", en, "edited")) : Ie(f, F) ? (l(), p("span", tn, $(Ie(f, F)), 1)) : T("", !0),
                    g.value.has(Z(f)) ? (l(), N(c(M), {
                      key: 2,
                      type: "button",
                      "aria-label": "Revert " + c(Y)(f),
                      title: "Revert",
                      disabled: I.value,
                      onClick: (B) => Ce(f),
                      class: "revert",
                      text: "",
                      severity: "secondary",
                      size: "small"
                    }, {
                      default: L(() => [
                        y(c(U), { icon: "tabler:arrow-back-up" })
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : T("", !0)
                  ]),
                  y(zi, {
                    "catalog-id": e.catalogId,
                    revision: u.value,
                    attribute: F,
                    "model-value": ce(f),
                    "editor-tag": Le(F),
                    "link-tag": Re(F),
                    disabled: I.value || V.value,
                    readonly: D(f),
                    context: v.value,
                    "detail-tag": He(F),
                    label: c(Y)(f),
                    onValidity: (B) => ee(f, B),
                    "onUpdate:modelValue": (B) => pe(f, B)
                  }, null, 8, ["catalog-id", "revision", "attribute", "model-value", "editor-tag", "link-tag", "disabled", "readonly", "context", "detail-tag", "label", "onValidity", "onUpdate:modelValue"])
                ], 2))), 128))
              ])
            ], 8, Ki))), 128)),
            (l(!0), p(P, null, q(s.value.panels, (a) => (l(), p(P, {
              key: a.tag
            }, [
              d.value.includes(a.tag) ? (l(), p("section", rn, [
                (l(), N(ge(a.tag), {
                  "catalog-id": e.catalogId,
                  "product-id": O.value.product_id,
                  family: O.value.family,
                  onNavigate: c($t)
                }, null, 40, ["catalog-id", "product-id", "family", "onNavigate"]))
              ])) : T("", !0)
            ], 64))), 128))
          ]),
          h("aside", an, [
            h("div", on, [
              h("div", nn, [
                y(c(U), { icon: "tabler:history" }),
                o[5] || (o[5] = h("h3", null, "History", -1))
              ]),
              h("div", sn, [
                m.value ? (l(), p("div", ln, $(m.value), 1)) : le.value.length === 0 ? (l(), p("div", cn, "No changes recorded yet.")) : T("", !0),
                te.value ? (l(), p("div", pn, "Names unavailable: " + $(te.value), 1)) : T("", !0),
                (l(!0), p(P, null, q(le.value, (a) => (l(), p("div", {
                  key: a.seq + ":" + a.n,
                  class: "pim-history-row"
                }, [
                  h("div", {
                    title: Ee(a) + (a.ctx ? " · " + a.ctx : "")
                  }, [
                    j($(Ee(a)), 1),
                    a.ctx ? (l(), p("span", un, " · " + $(a.ctx), 1)) : T("", !0)
                  ], 8, dn),
                  h("div", mn, [
                    h("span", null, [
                      j($(x.value[a.actor] ?? c(Pt)(a.actor, "Person")), 1),
                      a.source ? (l(), p(P, { key: 0 }, [
                        j(" via " + $(a.source), 1)
                      ], 64)) : T("", !0)
                    ]),
                    h("time", {
                      datetime: a.at
                    }, $(c(kr)(a.at)), 9, vn)
                  ])
                ]))), 128))
              ])
            ]),
            h("div", fn, [
              h("div", hn, [
                y(c(U), { icon: "tabler:circle-check" }),
                o[6] || (o[6] = h("h3", null, "Readiness", -1))
              ]),
              h("div", gn, [
                O.value.is_item ? $e.value.length === 0 ? (l(), p("div", bn, "No requirement sets.")) : T("", !0) : (l(), p("div", xn, "Readiness is evaluated on items.")),
                (l(!0), p(P, null, q($e.value, ([a, f]) => (l(), p("div", {
                  key: a,
                  class: "row"
                }, [
                  h("span", {
                    class: xe(["pim-dot", f.length ? "bad" : "ok"])
                  }, null, 2),
                  h("span", null, $(c(Y)(a)), 1),
                  h("span", yn, $(f.length ? f.length + " to fix" : "Ready"), 1)
                ]))), 128)),
                $e.value.some(([, a]) => a.length) ? (l(), p("ul", kn, [
                  (l(!0), p(P, null, q($e.value, ([a, f]) => (l(), p(P, { key: a }, [
                    (l(!0), p(P, null, q(f, (F, B) => (l(), p("li", {
                      key: a + B
                    }, $(Je(F)), 1))), 128))
                  ], 64))), 128))
                ])) : T("", !0)
              ])
            ])
          ])
        ], 512)
      ], 64))
    ], 64));
  }
}), Cn = { class: "pim-page" }, _n = /* @__PURE__ */ we({
  __name: "PimApp",
  setup(e) {
    const t = Fa(), r = Da();
    function i(u) {
      return String(u ?? "").replace(/^\/+|\/+$/g, "");
    }
    he(() => t.value?.route, (u) => {
      const v = i(u);
      St.view = xr(v);
    }, { immediate: !0 });
    const s = Ja((u) => {
      r("navigate", { route: u });
    });
    Pe(s);
    const d = R(() => St.view);
    return (u, v) => (l(), p("div", Cn, [
      d.value.name === "catalogs" ? (l(), N(po, { key: 0 })) : d.value.name === "catalog" ? (l(), N(li, {
        key: d.value.id,
        "catalog-id": d.value.id
      }, null, 8, ["catalog-id"])) : (l(), N(wn, {
        key: d.value.id + d.value.product,
        "catalog-id": d.value.id,
        "product-id": d.value.product
      }, null, 8, ["catalog-id", "product-id"]))
    ]));
  }
}), Sn = `:root{--p-form-field-padding-x: .75rem;--p-form-field-padding-y: .5rem;--p-form-field-sm-padding-x: .625rem;--p-form-field-sm-padding-y: .375rem;--p-form-field-lg-padding-x: .875rem;--p-form-field-lg-padding-y: .625rem;--p-form-field-border-radius: .375rem;--p-form-field-transition-duration: .2s;--p-form-field-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), 0 1px 2px 0 rgba(18, 18, 23, .05);--p-focus-ring-width: 1px;--p-focus-ring-style: solid;--p-focus-ring-color: color-mix(in srgb, var(--p-primary-color) 100%, transparent);--p-focus-ring-offset: 2px;--p-toggleswitch-width: 2.5rem;--p-toggleswitch-height: 1.5rem;--p-toggleswitch-border-radius: 30px;--p-toggleswitch-gap: .25rem;--p-toggleswitch-border-width: 1px;--p-toggleswitch-transition-duration: .2s;--p-toggleswitch-slide-duration: .2s;--p-toggleswitch-handle-size: 1rem;--p-toggleswitch-handle-border-radius: 9999px}:root{color-scheme:light dark;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-secondary: #6f7385;--p-secondary-50: color-mix(in srgb, var(--p-secondary) 5%, white);--p-secondary-100: color-mix(in srgb, var(--p-secondary) 10%, white);--p-secondary-200: color-mix(in srgb, var(--p-secondary) 20%, white);--p-secondary-300: color-mix(in srgb, var(--p-secondary) 35%, white);--p-secondary-400: color-mix(in srgb, var(--p-secondary) 65%, white);--p-secondary-500: var(--p-secondary);--p-secondary-600: color-mix(in srgb, var(--p-secondary) 80%, black);--p-secondary-700: color-mix(in srgb, var(--p-secondary) 65%, black);--p-secondary-800: color-mix(in srgb, var(--p-secondary) 55%, black);--p-secondary-900: color-mix(in srgb, var(--p-secondary) 50%, black);--p-secondary-950: color-mix(in srgb, var(--p-secondary) 30%, black);--p-danger: rgb(239, 68, 68);--p-danger-50: color-mix(in srgb, var(--p-danger) 5%, white);--p-danger-100: color-mix(in srgb, var(--p-danger) 10%, white);--p-danger-200: color-mix(in srgb, var(--p-danger) 20%, white);--p-danger-300: color-mix(in srgb, var(--p-danger) 30%, white);--p-danger-400: color-mix(in srgb, var(--p-danger) 40%, white);--p-danger-500: var(--p-danger);--p-danger-600: color-mix(in srgb, var(--p-danger) 80%, black);--p-danger-700: color-mix(in srgb, var(--p-danger) 70%, black);--p-danger-800: color-mix(in srgb, var(--p-danger) 60%, black);--p-danger-900: color-mix(in srgb, var(--p-danger) 50%, black);--p-danger-950: color-mix(in srgb, var(--p-danger) 40%, black);--p-success: rgb(34, 197, 94);--p-success-50: color-mix(in srgb, var(--p-success) 5%, white);--p-success-100: color-mix(in srgb, var(--p-success) 10%, white);--p-success-200: color-mix(in srgb, var(--p-success) 20%, white);--p-success-300: color-mix(in srgb, var(--p-success) 30%, white);--p-success-400: color-mix(in srgb, var(--p-success) 40%, white);--p-success-500: var(--p-success);--p-success-600: color-mix(in srgb, var(--p-success) 80%, black);--p-success-700: color-mix(in srgb, var(--p-success) 70%, black);--p-success-800: color-mix(in srgb, var(--p-success) 60%, black);--p-success-900: color-mix(in srgb, var(--p-success) 50%, black);--p-success-950: color-mix(in srgb, var(--p-success) 40%, black);--p-warn: rgb(249, 115, 22);--p-warn-50: color-mix(in srgb, var(--p-warn) 5%, white);--p-warn-100: color-mix(in srgb, var(--p-warn) 10%, white);--p-warn-200: color-mix(in srgb, var(--p-warn) 20%, white);--p-warn-300: color-mix(in srgb, var(--p-warn) 30%, white);--p-warn-400: color-mix(in srgb, var(--p-warn) 40%, white);--p-warn-500: var(--p-warn);--p-warn-600: color-mix(in srgb, var(--p-warn) 80%, black);--p-warn-700: color-mix(in srgb, var(--p-warn) 70%, black);--p-warn-800: color-mix(in srgb, var(--p-warn) 60%, black);--p-warn-900: color-mix(in srgb, var(--p-warn) 50%, black);--p-warn-950: color-mix(in srgb, var(--p-warn) 40%, black);--p-info: rgb(14, 165, 233);--p-info-50: color-mix(in srgb, var(--p-info) 5%, white);--p-info-100: color-mix(in srgb, var(--p-info) 10%, white);--p-info-200: color-mix(in srgb, var(--p-info) 20%, white);--p-info-300: color-mix(in srgb, var(--p-info) 30%, white);--p-info-400: color-mix(in srgb, var(--p-info) 40%, white);--p-info-500: var(--p-info);--p-info-600: color-mix(in srgb, var(--p-info) 80%, black);--p-info-700: color-mix(in srgb, var(--p-info) 70%, black);--p-info-800: color-mix(in srgb, var(--p-info) 60%, black);--p-info-900: color-mix(in srgb, var(--p-info) 50%, black);--p-info-950: color-mix(in srgb, var(--p-info) 40%, black);--p-help: rgb(168, 85, 247);--p-help-50: color-mix(in srgb, var(--p-help) 5%, white);--p-help-100: color-mix(in srgb, var(--p-help) 10%, white);--p-help-200: color-mix(in srgb, var(--p-help) 20%, white);--p-help-300: color-mix(in srgb, var(--p-help) 30%, white);--p-help-400: color-mix(in srgb, var(--p-help) 40%, white);--p-help-500: var(--p-help);--p-help-600: color-mix(in srgb, var(--p-help) 80%, black);--p-help-700: color-mix(in srgb, var(--p-help) 70%, black);--p-help-800: color-mix(in srgb, var(--p-help) 60%, black);--p-help-900: color-mix(in srgb, var(--p-help) 50%, black);--p-help-950: color-mix(in srgb, var(--p-help) 40%, black);--p-accent: rgb(20, 184, 166);--p-accent-50: color-mix(in srgb, var(--p-accent) 5%, white);--p-accent-100: color-mix(in srgb, var(--p-accent) 10%, white);--p-accent-200: color-mix(in srgb, var(--p-accent) 20%, white);--p-accent-300: color-mix(in srgb, var(--p-accent) 30%, white);--p-accent-400: color-mix(in srgb, var(--p-accent) 40%, white);--p-accent-500: var(--p-accent);--p-accent-600: color-mix(in srgb, var(--p-accent) 80%, black);--p-accent-700: color-mix(in srgb, var(--p-accent) 70%, black);--p-accent-800: color-mix(in srgb, var(--p-accent) 60%, black);--p-accent-900: color-mix(in srgb, var(--p-accent) 50%, black);--p-accent-950: color-mix(in srgb, var(--p-accent) 40%, black);--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-content-border-radius: 6px;--p-font-heading-family: var(--v-font-family-head, Arial);--p-font-heading-scale: 1;--p-font-heading-line-height: 1.5;--p-font-heading-letter-spacing: normal;--p-font-heading-stretch: normal;--p-font-heading-variation-settings: normal;--p-font-body-scale: 1;--p-font-body-line-height: 1.5;--p-font-body-letter-spacing: normal;--p-font-body-stretch: normal;--p-font-body-variation-settings: normal;--p-font-mono-family: ui-monospace}:root{--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}@media(prefers-color-scheme:dark){:root:not(.w-theme-light){--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}}:root.w-theme-dark,.w-theme-dark{color-scheme:dark;--p-surface-D: #fff;--p-surface-0: #fff;--p-surface-50: #fafafa;--p-surface-100: #f4f4f5;--p-surface-200: #e4e4e7;--p-surface-300: #d4d4d8;--p-surface-400: #a1a1aa;--p-surface-500: #71717a;--p-surface-600: #545250;--p-surface-700: #403e3c;--p-surface-800: #2b2927;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #1c1a19;--p-surface-950: #0f0e0d;--p-primary: rgb(0, 125, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-400);--p-primary-contrast-color: var(--p-surface-900);--p-primary-hover-color: var(--p-primary-300);--p-primary-active-color: var(--p-primary-200);--p-secondary-color: var(--p-secondary-400);--p-secondary-contrast-color: var(--p-surface-900);--p-secondary-hover-color: var(--p-secondary-300);--p-secondary-active-color: var(--p-secondary-200);--p-danger-color: var(--p-danger-400);--p-danger-contrast-color: var(--p-surface-900);--p-danger-hover-color: var(--p-danger-300);--p-danger-active-color: var(--p-danger-200);--p-success-color: var(--p-success-400);--p-success-contrast-color: var(--p-surface-900);--p-success-hover-color: var(--p-success-300);--p-success-active-color: var(--p-success-200);--p-warn-color: var(--p-warn-400);--p-warn-contrast-color: var(--p-surface-900);--p-warn-hover-color: var(--p-warn-300);--p-warn-active-color: var(--p-warn-200);--p-info-color: var(--p-info-400);--p-info-contrast-color: var(--p-surface-900);--p-info-hover-color: var(--p-info-300);--p-info-active-color: var(--p-info-200);--p-help-color: var(--p-help-400);--p-help-contrast-color: var(--p-surface-900);--p-help-hover-color: var(--p-help-300);--p-help-active-color: var(--p-help-200);--p-accent-color: var(--p-accent-400);--p-accent-contrast-color: var(--p-surface-900);--p-accent-hover-color: var(--p-accent-300);--p-accent-active-color: var(--p-accent-200);--p-content-border-color: var(--p-surface-700);--p-content-hover-background: var(--p-surface-800);--p-content-hover-color: var(--p-surface-0);--p-highlight-background: color-mix(in srgb, var(--p-primary-400), transparent 84%);--p-highlight-color: rgba(255, 255, 255, 87%);--p-highlight-focus-background: color-mix(in srgb, var(--p-primary-400), transparent 76%);--p-highlight-focus-color: rgba(255, 255, 255, 87%);--p-content-background: var(--p-surface-900);--p-text-color: var(--p-surface-0);--p-text-hover-color: var(--p-surface-0);--p-text-muted-color: var(--p-surface-400);--p-text-hover-muted-color: var(--p-surface-300)}:root.w-theme-light,.w-theme-light{color-scheme:light;--p-surface-0: #ffffff;--p-surface-50: #fafafa;--p-surface-100: #f5f5f5;--p-surface-200: #e5e5e5;--p-surface-300: #d4d4d4;--p-surface-400: #a3a3a3;--p-surface-500: #737373;--p-surface-600: #525252;--p-surface-700: #404040;--p-surface-800: #262626;--p-surface-850: color-mix(in srgb, var(--p-surface-800) 50%, var(--p-surface-900));--p-surface-900: #171717;--p-surface-950: #0a0a0a;--p-primary: rgb(0, 95, 178);--p-primary-50: color-mix(in srgb, var(--p-primary) 5%, white);--p-primary-100: color-mix(in srgb, var(--p-primary) 10%, white);--p-primary-200: color-mix(in srgb, var(--p-primary) 20%, white);--p-primary-300: color-mix(in srgb, var(--p-primary) 30%, white);--p-primary-400: color-mix(in srgb, var(--p-primary) 40%, white);--p-primary-500: var(--p-primary);--p-primary-600: color-mix(in srgb, var(--p-primary) 80%, black);--p-primary-700: color-mix(in srgb, var(--p-primary) 70%, black);--p-primary-800: color-mix(in srgb, var(--p-primary) 60%, black);--p-primary-900: color-mix(in srgb, var(--p-primary) 50%, black);--p-primary-950: color-mix(in srgb, var(--p-primary) 40%, black);--p-primary-color: var(--p-primary-500);--p-primary-contrast-color: var(--p-surface-0);--p-primary-hover-color: var(--p-primary-600);--p-primary-active-color: var(--p-primary-700);--p-secondary-color: var(--p-secondary-500);--p-secondary-contrast-color: var(--p-surface-0);--p-secondary-hover-color: var(--p-secondary-600);--p-secondary-active-color: var(--p-secondary-700);--p-danger-color: var(--p-danger-500);--p-danger-contrast-color: var(--p-surface-0);--p-danger-hover-color: var(--p-danger-600);--p-danger-active-color: var(--p-danger-700);--p-success-color: var(--p-success-500);--p-success-contrast-color: var(--p-surface-0);--p-success-hover-color: var(--p-success-600);--p-success-active-color: var(--p-success-700);--p-warn-color: var(--p-warn-500);--p-warn-contrast-color: var(--p-surface-0);--p-warn-hover-color: var(--p-warn-600);--p-warn-active-color: var(--p-warn-700);--p-info-color: var(--p-info-500);--p-info-contrast-color: var(--p-surface-0);--p-info-hover-color: var(--p-info-600);--p-info-active-color: var(--p-info-700);--p-help-color: var(--p-help-500);--p-help-contrast-color: var(--p-surface-0);--p-help-hover-color: var(--p-help-600);--p-help-active-color: var(--p-help-700);--p-accent-color: var(--p-accent-500);--p-accent-contrast-color: var(--p-surface-0);--p-accent-hover-color: var(--p-accent-600);--p-accent-active-color: var(--p-accent-700);--p-content-border-color: var(--p-surface-200);--p-content-hover-background: var(--p-surface-100);--p-content-hover-color: var(--p-surface-800);--p-highlight-background: var(--p-primary-50);--p-highlight-color: var(--p-primary-700);--p-highlight-focus-background: var(--p-primary-100);--p-highlight-focus-color: var(--p-primary-800);--p-content-background: var(--p-surface-0);--p-text-color: var(--p-surface-700);--p-text-hover-color: var(--p-surface-800);--p-text-muted-color: var(--p-surface-500);--p-text-hover-muted-color: var(--p-surface-600)}:host,:root{--kx-surface-1: color-mix(in srgb, var(--p-content-background) 96%, var(--p-text-color) 4%);--kx-surface-2: color-mix(in srgb, var(--p-content-background) 92%, var(--p-text-color) 8%);--kx-surface-3: color-mix(in srgb, var(--p-content-background) 86%, var(--p-text-color) 14%);--kx-surface-4: color-mix(in srgb, var(--p-content-background) 78%, var(--p-text-color) 22%);--kx-border-strong: color-mix(in srgb, var(--p-content-border-color) 60%, var(--p-text-color) 40%);--kx-border-stronger: color-mix(in srgb, var(--p-content-border-color) 30%, var(--p-text-color) 70%);--kx-text-faint: color-mix(in srgb, var(--p-text-muted-color) 70%, var(--p-content-background) 30%);--kx-text-fainter: color-mix(in srgb, var(--p-text-muted-color) 45%, var(--p-content-background) 55%);--kx-wash-primary: color-mix(in srgb, var(--p-primary-color) 12%, var(--p-content-background) 88%);--kx-wash-success: color-mix(in srgb, var(--p-success-500) 12%, var(--p-content-background) 88%);--kx-wash-info: color-mix(in srgb, var(--p-info-500) 12%, var(--p-content-background) 88%);--kx-wash-warn: color-mix(in srgb, var(--p-warn-500) 12%, var(--p-content-background) 88%);--kx-wash-danger: color-mix(in srgb, var(--p-danger-500) 12%, var(--p-content-background) 88%);--kx-wash-help: color-mix(in srgb, var(--p-help-500) 12%, var(--p-content-background) 88%);--kx-font-heading: "Outfit", system-ui, sans-serif;--kx-font-body: "Inter", system-ui, sans-serif;--kx-radius-4: 4px;--kx-radius-6: 6px;--kx-radius-8: 8px;--kx-radius-10: 10px;--kx-radius-14: 14px;--kx-radius-16: 16px;--kx-radius-tag: var(--p-content-border-radius, 6px);--kx-control-height: 34px;--kx-control-height-sm: 30px;--kx-rail-width: 264px;--kx-reading-measure: 880px;--kx-row-height: 32px;--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .08);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .12);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .18);--kx-overlay-hover: color-mix(in srgb, var(--p-text-color) 7%, transparent);--kx-overlay-subtle: color-mix(in srgb, var(--p-text-color) 4%, transparent)}@media(prefers-color-scheme:dark){:host(:not(.w-theme-light)),:root:not(.w-theme-light){--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}}:host(.w-theme-dark),:root.w-theme-dark{--kx-shadow-sm: 0 1px 2px rgba(0, 0, 0, .35);--kx-shadow-md: 0 4px 24px rgba(0, 0, 0, .45);--kx-shadow-lg: 0 16px 60px rgba(0, 0, 0, .6)}.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color);outline-offset:var(--p-focus-ring-offset);box-shadow:none}.p-button.kx-focus-halo:focus-visible{border-color:var(--p-focus-ring-color)!important;outline:none!important;box-shadow:var(--p-focus-ring-shadow)!important}.p-button.kx-focus-outline:focus-visible{outline:var(--p-focus-ring-width) var(--p-focus-ring-style) var(--p-focus-ring-color)!important;outline-offset:var(--p-focus-ring-offset)!important;box-shadow:none!important}.kx-head{display:flex;align-items:center;gap:12px;padding:20px 24px 14px;flex-wrap:wrap}.kx-head-icon{width:40px;height:40px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-head-icon svg{width:22px;height:22px}.kx-head-text{flex:1 1 12rem;min-width:0}.kx-title{font-size:17px;font-weight:700;color:var(--p-text-color);margin:0}.kx-head-sub{font-size:13px;color:var(--p-text-muted-color);margin:2px 0 0}.kx-head-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}@media(max-width:767px){.kx-head{padding:12px 16px;gap:8px}.kx-head-icon,.kx-head-text{display:none}.kx-head-actions{flex:1 1 100%;margin-left:0}.kx-head-actions .kx-search{flex:1 1 140px;min-width:0;width:auto;max-width:none}.kx-head-actions .kx-count-muted{display:none}}.kx-shell{flex:1;min-height:0;display:grid;grid-template-columns:var(--kx-rail-width) minmax(0,1fr);background:var(--p-content-background)}.kx-rail{display:flex;flex-direction:column;min-height:0;border-right:1px solid var(--p-content-border-color);background:color-mix(in srgb,var(--p-text-color) 2.5%,var(--p-content-background))}.kx-rail-body{flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px}.kx-main{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden}.kx-main-scroll{flex:1;min-height:0;overflow-y:auto;padding:18px 28px 80px 24px;display:flex;flex-direction:column;gap:16px}@media(max-width:760px){.kx-shell{grid-template-columns:minmax(0,1fr);grid-auto-rows:auto minmax(0,1fr)}.kx-rail{max-height:40vh;border-right:none;border-bottom:1px solid var(--p-content-border-color)}.kx-main-scroll{padding:20px 22px 64px}}.kx-railhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 12px 10px;border-bottom:1px solid var(--p-content-border-color)}.kx-railhead-title{font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railhead-title b{color:var(--p-text-muted-color);margin-left:4px;font-variant-numeric:tabular-nums}.kx-railhead-acts{display:flex;align-items:center;gap:2px}.kx-railsec+.kx-railsec{border-top:1px solid var(--p-content-border-color)}.kx-railsec-h{display:flex;align-items:center;gap:6px;width:100%;padding:9px 12px 7px;background:none;border:none;cursor:pointer;font:inherit;font-size:10.5px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--p-text-muted-color)}.kx-railsec-h:hover{color:var(--p-text-muted-color)}.kx-railsec-chev{width:13px;height:13px;flex:none;transition:transform .15s ease}.kx-railsec:not(.closed) .kx-railsec-chev{transform:rotate(90deg)}.kx-railsec-ic{width:14px;height:14px;flex:none}.kx-railsec-t{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-railsec-h .count{margin-left:auto;color:var(--p-text-muted-color);font-variant-numeric:tabular-nums}.kx-railsec-b{padding:2px 0 8px}.kx-system-tabs.p-tabs{margin-bottom:0;flex:none;min-width:0;border-bottom:1px solid var(--p-content-border-color)}.kx-system-tabs .p-tablist-tab-list{padding-inline:var(--kickside-system-surface-gutter, 24px)}.kx-system-tab-count{padding-inline:6px;border-radius:999px;font-size:inherit;line-height:inherit;color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 8%,transparent);font-variant-numeric:tabular-nums}.kx-system-toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:58px;padding:12px var(--kickside-system-surface-gutter, 24px);color:var(--p-text-muted-color);font-size:12.5px}.kx-system-pane{flex:1;min-height:0;display:grid;grid-template-rows:auto minmax(0,1fr);overflow:auto}.kx-system-tools{grid-row:1;min-width:0}.kx-system-body{grid-row:2;min-width:0;min-height:0;overflow:auto}.kx-system-pane:has(>.kx-system-body>.kx-empty){grid-template-rows:minmax(120px,auto) minmax(0,1fr)}.kx-rail-nav{display:grid;grid-template-columns:minmax(0,1fr);gap:2px}.kx-rail-item{display:flex;align-items:center;gap:9px;width:100%;min-width:0;height:36px;padding:0 10px;border:1px solid transparent;border-radius:var(--kx-radius-8);cursor:pointer;color:var(--p-text-muted-color);background:transparent;font:inherit;font-size:13px;font-weight:550;text-align:left}.kx-rail-item svg{flex:none;width:17px;height:17px}.kx-rail-item>span{flex:1}.kx-rail-item:hover{color:var(--p-text-color);background:color-mix(in srgb,var(--p-text-color) 5%,transparent)}.kx-rail-item:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-rail-item.on{color:var(--p-text-color);border-color:var(--p-content-border-color);background:var(--p-content-background);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 8%,transparent);font-weight:650}.kx-rail-item.on svg{color:var(--p-primary-color)}.kx-iconbtn{width:28px;height:28px;flex:none;display:grid;place-items:center;cursor:pointer;border:1px solid transparent;border-radius:var(--kx-radius-8);background:transparent;color:var(--p-text-muted-color);transition:color .14s,background .14s,border-color .14s}.kx-iconbtn:hover:not(:disabled){color:var(--p-text-color);background:var(--kx-surface-2)}.kx-iconbtn.on{color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 14%,transparent)}.kx-iconbtn:disabled{opacity:.55;cursor:default}.kx-iconbtn svg{width:16px;height:16px}.kx-iconbtn.lg{width:var(--kx-control-height);height:var(--kx-control-height)}.kx-iconbtn.sm{width:var(--kx-control-height-sm);height:var(--kx-control-height-sm)}.kx-iconbtn.bordered{border-color:var(--p-content-border-color);background:var(--kx-surface-1);color:var(--p-text-muted-color)}.kx-iconbtn.bordered:hover:not(:disabled){border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-iconbtn.danger:hover:not(:disabled),.kx-iconbtn.danger.on{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:var(--kx-control-height);padding:0 14px;border-radius:var(--kx-radius-8);cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;border:1px solid transparent;transition:filter .15s,transform .15s,background .14s,border-color .14s,color .14s}.kx-btn svg{width:15px;height:15px}.kx-btn:disabled{opacity:.5;cursor:not-allowed}.kx-btn.sm{height:var(--kx-control-height-sm);padding:0 12px}.kx-btn-primary{background:var(--p-primary-color);color:var(--p-button-primary-color);border-color:var(--p-primary-color)}.kx-btn-primary:hover:not(:disabled){background:var(--p-primary-hover-color);color:var(--p-button-primary-hover-color);border-color:var(--p-primary-hover-color);transform:translateY(-1px)}.kx-btn-primary:active:not(:disabled){background:var(--p-primary-active-color);color:var(--p-button-primary-active-color);border-color:var(--p-primary-active-color);transform:translateY(0)}.kx-btn-ghost{background:transparent;color:var(--p-text-color);border-color:var(--p-content-border-color)}.kx-btn-ghost:hover:not(:disabled){background:var(--kx-surface-2);border-color:color-mix(in srgb,var(--p-text-color) 18%,transparent)}.kx-btn-soft{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color);border-color:color-mix(in srgb,var(--p-primary-color) 30%,transparent)}.kx-btn-soft:hover:not(:disabled){background:color-mix(in srgb,var(--p-primary-color) 18%,transparent)}.kx-btn-danger{background:var(--p-danger-600);color:var(--p-danger-contrast-color);border-color:var(--p-danger-600)}.kx-btn-danger:hover:not(:disabled){background:var(--p-danger-700);border-color:var(--p-danger-700)}.p-button:not(.p-button-icon-only):not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height)}.p-button.p-button-icon-only:not(.p-button-sm):not(.p-button-lg){height:var(--kx-control-height);width:var(--kx-control-height);padding:0}.p-button.p-button-sm:not(.p-button-icon-only){height:var(--kx-control-height-sm)}.p-button.p-button-icon-only.p-button-sm{height:var(--kx-control-height-sm);width:var(--kx-control-height-sm);padding:0}.kx-search{position:relative;display:flex;align-items:center}.kx-search-ico{position:absolute;left:10px;width:15px;height:15px;color:var(--p-text-muted-color);pointer-events:none}.kx-search-input{width:100%;height:var(--kx-control-height);padding:0 30px 0 31px;font:inherit;font-size:13px;color:var(--p-text-color);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);transition:border-color .14s,box-shadow .14s}.kx-search-input::placeholder{color:var(--p-text-muted-color)}.kx-search-input::-webkit-search-cancel-button{display:none}.kx-search-bar{width:220px;max-width:40vw}@media(max-width:640px){.kx-search-bar{flex:1 1 156px;width:auto;min-width:min(156px,100%);max-width:none}}.kx-search-input:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-search-clear{position:absolute;right:6px;width:22px;height:22px;border-radius:var(--kx-radius-8);display:grid;place-items:center;cursor:pointer;background:transparent;border:none;color:var(--p-text-muted-color)}.kx-search-clear:hover{color:var(--p-text-color);background:var(--kx-surface-2)}.kx-search-clear svg{width:14px;height:14px}.kx-chip{font-size:9.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;padding:2px 7px;border-radius:var(--kx-radius-6);background:var(--kx-surface-2);color:var(--p-text-muted-color);border:1px solid var(--p-content-border-color)}.kx-count{min-width:18px;height:16px;padding:0 5px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:color-mix(in srgb,var(--p-primary-color) 75%,var(--p-text-color))}.kx-btn-quiet{background:transparent;color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color));border-color:transparent}.kx-btn-quiet:hover:not(:disabled){background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);border-color:color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-tabs{display:flex;align-items:stretch;gap:2px;flex-wrap:wrap;width:100%;border-bottom:1px solid var(--p-content-border-color)}.kx-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 13px;margin-bottom:-1px;border:none;border-bottom:2px solid transparent;cursor:pointer;background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:13px;font-weight:600;transition:color .14s,border-color .14s}.kx-tab:hover{color:var(--p-text-color)}.kx-tab.on{color:var(--p-primary-color);border-bottom-color:var(--p-primary-color)}.kx-tab:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow);border-radius:var(--kx-radius-8)}.kx-tab svg{width:15px;height:15px}.kx-formfield{min-width:0;display:flex;flex-direction:column;gap:5px}.kx-formfield-label{color:var(--p-text-muted-color);font-size:11.5px;font-weight:680}.kx-formfield-help{color:var(--p-text-muted-color);font-size:11.5px;line-height:1.35}.kx-textinput{width:100%;min-width:0;height:var(--kx-control-height);padding:0 10px;border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background);color:var(--p-text-color);font:inherit;font-size:13px}.kx-textinput:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-textinput:read-only{color:var(--p-text-muted-color);background:var(--kx-overlay-subtle)}.kx-textinput:disabled{opacity:.6}.kx-textinput.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}textarea.kx-textinput{height:auto;min-height:120px;padding:9px 10px;line-height:1.45;resize:vertical}.kx-ctx-overlay{position:fixed;inset:0;z-index:1200}.kx-ctx{position:absolute;min-width:168px;padding:4px;display:flex;flex-direction:column;background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-10);box-shadow:0 10px 30px color-mix(in srgb,var(--p-text-color) 20%,transparent)}.kx-ctx-item{height:var(--kx-control-height-sm);padding:0 10px;border:0;border-radius:var(--kx-radius-6);text-align:start;background:transparent;color:var(--p-text-color);font:inherit;font-size:13px;cursor:pointer}.kx-ctx-item:hover:not(:disabled),.kx-ctx-item:focus-visible{background:var(--kx-surface-2);outline:none}.kx-ctx-item:disabled{color:var(--p-text-muted-color);cursor:default}.kx-ctx-item.danger{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-seg{display:inline-flex;padding:2px;gap:2px;border-radius:var(--kx-radius-8);background:var(--kx-surface-2);border:1px solid var(--p-content-border-color)}.kx-seg-opt{display:inline-flex;align-items:center;gap:6px;height:calc(var(--kx-control-height) - 8px);padding:0 12px;border:0;border-radius:var(--kx-radius-6);background:transparent;color:var(--p-text-muted-color);font:inherit;font-size:12.5px;font-weight:600;white-space:nowrap;cursor:pointer}.kx-seg-opt:hover{color:var(--p-text-color)}.kx-seg-opt.on{background:var(--p-content-background);color:var(--p-text-color);box-shadow:0 1px 2px color-mix(in srgb,var(--p-text-color) 14%,transparent)}.kx-seg-opt:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-seg-opt svg{width:15px;height:15px}.kx-seg-count{min-width:17px;height:17px;padding:0 4px;border-radius:var(--kx-radius-6);display:inline-flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:700;color:var(--p-primary-color);background:color-mix(in srgb,var(--p-primary-color) 16%,transparent)}.kx-nativeselect{appearance:none;height:var(--kx-control-height);padding:0 30px 0 10px;font:inherit;font-size:13px;color:var(--p-text-color);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-8);background:var(--p-content-background) url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%239aa0a6' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6 -6'/></svg>") no-repeat right 8px center / 16px}.kx-nativeselect:focus{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}.kx-nativeselect:disabled{opacity:.6}.kx-switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none}.kx-switch.disabled{opacity:.5;cursor:default}.kx-switch-track{position:relative;width:34px;height:20px;padding:0;border:0;border-radius:999px;cursor:inherit;background:color-mix(in srgb,var(--p-text-color) 22%,transparent);transition:background .14s}.kx-switch-track[aria-checked=true]{background:var(--p-primary-color)}.kx-switch-track:focus-visible{outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-switch-thumb{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:var(--p-content-background);transition:transform .14s}.kx-switch-track[aria-checked=true] .kx-switch-thumb{transform:translate(14px)}.kx-switch-label{font-size:13px;color:var(--p-text-color)}.kx-card{position:relative;display:flex;flex-direction:column;gap:9px;padding:13px;cursor:pointer;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background);transition:border-color .15s,box-shadow .15s,transform .15s}.kx-card:hover{border-color:color-mix(in srgb,var(--p-primary-color) 40%,var(--p-content-border-color));box-shadow:0 6px 20px color-mix(in srgb,var(--p-text-color) 8%,transparent);transform:translateY(-1px)}.kx-card-head{display:flex;align-items:center;gap:10px;min-width:0}.kx-card-id{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}.kx-card-name{font-size:14px;font-weight:700;letter-spacing:-.01em;color:var(--p-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-card-meta{display:flex;gap:6px}.kx-card-desc{font-size:12px;color:var(--p-text-muted-color);line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:17px}.kx-card-actions{position:absolute;top:9px;right:9px;display:flex;gap:3px;opacity:0;transition:opacity .12s;background:var(--p-content-background);border-radius:8px}.kx-card:hover .kx-card-actions,.kx-card:focus-within .kx-card-actions{opacity:1}.kx-card .p-button:not(:disabled):hover{transform:none}.kx-card:focus-visible{border-color:var(--p-focus-ring-color);outline:none;box-shadow:var(--p-focus-ring-shadow)}.kx-panel{display:flex;flex-direction:column;min-width:0;border:1px solid var(--p-content-border-color);border-radius:14px;background:var(--p-content-background)}.kx-panel-head{display:flex;align-items:center;gap:14px;min-height:54px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.kx-panel-id{min-width:0;flex:1}.kx-panel-title{margin:0;color:var(--p-text-color);font-size:13.5px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-hint{margin:2px 0 0;color:var(--p-text-muted-color);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-panel-acts{display:flex;align-items:center;gap:6px;flex:none}.kx-panel-body{padding:12px 16px 14px;min-width:0}.kx-modal-head-icon{width:38px;height:38px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);color:var(--p-primary-color)}.kx-modal-head-icon svg{width:20px;height:20px}.kx-modal-head-text{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.kx-modal-head-title{font-size:15.5px;font-weight:700;color:var(--p-text-color);line-height:1.2}.kx-modal-head-sub{font-size:12.5px;font-weight:400;color:var(--p-text-muted-color);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-notice{display:flex;align-items:flex-start;gap:9px;padding:11px 14px;border-radius:var(--kx-radius-14);font-size:13px;line-height:1.5;background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-notice svg{width:16px;height:16px;flex:none;margin-top:1px}.kx-notice.info svg{color:var(--p-primary-color)}.kx-notice.warn{background:color-mix(in srgb,var(--p-warn-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-warn-500) 30%,transparent)}.kx-notice.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-danger-500) 30%,transparent)}.kx-notice.help{background:color-mix(in srgb,var(--p-help-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-help-500) 30%,transparent)}.kx-notice.success{background:color-mix(in srgb,var(--p-success-500) 12%,transparent);color:var(--p-text-color);border:1px solid color-mix(in srgb,var(--p-success-500) 30%,transparent)}.kx-notice.success svg{color:var(--p-success-500)}.kx-notice-text{flex:1;min-width:0}.kx-notice.warn svg{color:var(--p-warn-500)}.kx-notice.error svg{color:var(--p-danger-500)}.kx-notice.help svg{color:var(--p-help-500)}.kx-notice-action{margin-left:8px;padding:2px 10px;border-radius:var(--kx-radius-8);font-size:12px;font-weight:600;cursor:pointer;background:transparent;color:inherit;border:1px solid currentColor}.kx-notice-action:hover:not(:disabled){background:color-mix(in srgb,currentColor 10%,transparent)}.kx-notice-action:disabled{opacity:.6;cursor:default}.kx-drawer-mask{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;overflow:clip;background:color-mix(in srgb,var(--p-text-color) 32%,transparent);backdrop-filter:blur(2px)}.kx-drawer{width:min(560px,100%);min-width:0;box-sizing:border-box;height:100%;display:flex;flex-direction:column;background:var(--p-content-background);border-left:1px solid var(--p-content-border-color);box-shadow:-16px 0 50px -12px color-mix(in srgb,var(--p-text-color) 40%,transparent)}.kx-drawer-h{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-bottom:1px solid var(--p-content-border-color);flex:none}.kx-drawer-title{display:inline-flex;align-items:center;gap:9px;font-size:15px;font-weight:700;color:var(--p-text-color)}.kx-drawer-title svg{width:18px;height:18px;color:var(--p-primary-color)}.kx-drawer-b{flex:1;min-height:0;overflow-y:auto;padding:20px 20px 36px}.kx-drawer-enter-active,.kx-drawer-leave-active{transition:opacity .22s ease}.kx-drawer-enter-active .kx-drawer,.kx-drawer-leave-active .kx-drawer{transition:transform .26s cubic-bezier(.4,0,.2,1)}.kx-drawer-enter-from,.kx-drawer-leave-to{opacity:0}.kx-drawer-enter-from .kx-drawer,.kx-drawer-leave-to .kx-drawer{transform:translate(100%)}.kx-modal-mask{position:fixed;inset:0;z-index:1100;display:grid;place-items:center;padding:20px;background:color-mix(in srgb,var(--p-text-color) 45%,transparent)}.kx-modal{width:min(460px,100%);background:var(--p-content-background);border:1px solid var(--p-content-border-color);border-radius:var(--kx-radius-14);overflow:hidden;box-shadow:0 20px 60px color-mix(in srgb,var(--p-text-color) 28%,transparent)}.kx-modal-h{display:flex;align-items:center;gap:11px;padding:14px 16px 4px}.kx-modal-h-ico{width:34px;height:34px;flex:none;display:grid;place-items:center;border-radius:var(--kx-radius-14);background:var(--kx-surface-2);color:var(--p-text-muted-color)}.kx-modal.danger .kx-modal-h-ico{background:color-mix(in srgb,var(--p-danger-500) 14%,transparent);color:var(--p-danger-500)}.kx-modal-h-ico svg{width:17px;height:17px}.kx-modal-h-text{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}.kx-modal-h-title{font-size:14px;font-weight:700;color:var(--p-text-color)}.kx-modal-h-sub{font-size:12px;color:var(--p-text-muted-color);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kx-modal-body{padding:8px 16px 14px;font-size:13px;line-height:1.55;color:var(--p-text-muted-color)}.kx-modal-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-modal-enter-active,.kx-modal-leave-active{transition:opacity .18s ease}.kx-modal-enter-from,.kx-modal-leave-to{opacity:0}.kx-drawer.wide{width:min(720px,100%)}.kx-drawer-f{flex:none;display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--p-content-border-color);background:var(--kx-surface-1)}.kx-empty{text-align:center;padding:44px 24px;display:flex;flex-direction:column;align-items:center;gap:8px}.kx-empty-ico{width:56px;height:56px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--p-primary-color) 12%,transparent);color:var(--p-primary-color);margin-bottom:4px}.kx-empty-ico svg{width:28px;height:28px}.kx-empty-title{font-size:15px;font-weight:700;color:var(--p-text-color);margin:0}.kx-empty-sub{font-size:13px;color:var(--p-text-muted-color);max-width:380px;margin:0}.kx-empty>.p-button{margin-top:6px}.kx-empty-actions{display:flex;gap:8px;margin-top:6px}.kx-loading{display:flex;align-items:center;gap:8px;color:var(--p-text-muted-color);font-size:13px;padding:24px}.kx-err{margin:0 20px 8px;padding:9px 12px;border-radius:10px;font-size:13px;background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-text-color)}.kx-err.inline{margin:12px 0 0}.kx-empty.kx-empty-spacious{padding:60px 24px;gap:9px}.kx-empty-spacious .kx-empty-ico{width:58px;height:58px;margin-bottom:5px}.kx-empty-spacious .kx-empty-ico svg{width:27px;height:27px}.kx-empty-spacious .kx-empty-title{font-size:14.5px}.kx-empty-spacious .kx-empty-sub{font-size:12.5px;max-width:360px;line-height:1.55}.kx-empty-ico.primary{background:color-mix(in srgb,var(--p-primary-color) 14%,transparent);border:1px solid color-mix(in srgb,var(--p-primary-color) 28%,transparent)}.kx-empty-ico.muted{background:var(--kx-surface-2);color:color-mix(in srgb,var(--p-text-color) 45%,transparent);border:1px solid var(--p-content-border-color)}.kx-empty>.kx-empty-cta{margin-top:8px;padding-inline:16px}.kx-loading.kx-loading-centered{flex:1;display:grid;place-items:center;padding:64px 20px}.kx-loading-inner{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:13px}.kx-loading-inner svg{width:24px;height:24px}.kx-empty-ico.error{background:color-mix(in srgb,var(--p-danger-500) 12%,transparent);color:var(--p-danger-500)}.kx-note{padding:10px 12px;color:var(--p-text-muted-color);font-size:12.5px;line-height:1.4}.kx-note.error{color:color-mix(in srgb,var(--p-danger-500) 65%,var(--p-text-color))}.kx-count-muted{font-size:12.5px;color:var(--p-text-muted-color);display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.kx-tag-sm,.kx-tag-sm.kx-tag-sm{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:var(--kx-radius-tag, 6px);font-size:10.5px;font-weight:600;line-height:1.5;white-space:nowrap}.kx-tag-sm svg,.kx-tag-sm.kx-tag-sm svg{width:12px;height:12px}.kx-tag-caps,.kx-tag-caps.kx-tag-caps{display:inline-flex;align-items:center;gap:3px;padding:2px 6px;border-radius:var(--kx-radius-tag, 6px);font-size:9px;font-weight:700;line-height:1.5;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.kx-tag-caps svg,.kx-tag-caps.kx-tag-caps svg{width:11px;height:11px}.kx-pill{max-width:190px}.kx-pill-dot{width:6px;height:6px;border-radius:50%;background:currentColor}*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}@supports (-moz-appearance:none){*{scrollbar-color:initial;scrollbar-width:initial}}:host{display:block;height:100%;min-height:0;container:pim-host / inline-size;color:var(--p-text-color);font-family:var(--kx-font-body);font-size:13px;line-height:1.45;--pim-gutter: var(--kickside-system-surface-gutter, 24px)}*,*:before,*:after{box-sizing:border-box}:host>div{height:100%;min-height:0}.muted{color:var(--p-text-muted-color)}.small{font-size:12px}.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11px}code.mono{padding:1px 6px;border-radius:6px;background:color-mix(in srgb,var(--p-text-color) 7%,transparent)}.pim-one-line{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-visually-hidden{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.row{display:flex;align-items:center;gap:10px;min-width:0}.pim-stack{display:grid;gap:14px;min-width:0}.pim-stack.tight{gap:6px}.pim-interactive{appearance:none;border:0;border-radius:0;background:transparent;color:inherit;font:inherit;letter-spacing:inherit;text-align:left;cursor:pointer;padding:0}.pim-sku.p-button{max-width:100%;padding:0;--p-button-sm-padding-x: 0;--p-button-sm-padding-y: 0}.pim-sku .p-button-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-page{height:100%;overflow-y:auto;padding-bottom:32px}.kx-head-text{flex:1;min-width:0}.kx-head-sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kx-head-actions .search{width:200px}.pim-title-line{display:flex;align-items:center;gap:8px;min-width:0}.pim-title-line>.kx-title{flex:0 1 auto}.pim-title-line>code,.pim-title-line>.p-tag{flex:none}.pim-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-toolbar .p-select{min-width:150px}.pim-toolbar-end{display:flex;gap:4px;margin-left:auto}.pim-page>.pim-table,.pim-page>.pim-editor,.pim-page>.kx-err,.pim-page>.kx-loading{margin:0 var(--pim-gutter) 20px}.pim-more{display:flex;justify-content:center;padding:0 var(--pim-gutter) 20px}.pim-entity-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding:4px var(--pim-gutter) 24px}.pim-entity-card{position:relative;padding:0;min-width:0}.pim-card-open{display:grid;gap:8px;width:100%;min-width:0;padding:16px}.pim-entity-card>.pim-card-settings{position:absolute;right:10px;top:12px}.pim-card-heading{display:flex;align-items:center;gap:12px;padding-right:32px;min-width:0}.pim-card-icon{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:10px;color:var(--p-primary-color);background:var(--kx-wash-primary)}.pim-card-desc,.pim-card-meta{font-size:12px;color:var(--p-text-muted-color)}.pim-grid-empty{grid-column:1 / -1}.pim-table{border:1px solid var(--p-content-border-color);border-radius:14px;overflow:auto;min-width:0}.pim-grid{width:100%;border-collapse:collapse}.pim-grid th{text-align:left;font-size:12px;font-weight:600;color:var(--p-text-muted-color);white-space:nowrap}.pim-grid th,.pim-grid td{height:44px;max-width:280px;padding:0 12px;border-bottom:1px solid var(--p-content-border-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}.pim-grid td{line-height:20px}.pim-grid td>*{vertical-align:middle}.pim-grid td>.p-tag{box-sizing:border-box;height:20px;vertical-align:top}.pim-grid tbody tr:hover{background:var(--kx-overlay-hover)}.pim-grid tr:last-child td{border-bottom:0}.pim-grid .num{text-align:right;font-variant-numeric:tabular-nums}.pim-grid .pim-select-col{width:44px}.pim-table-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px 6px 16px;border-top:1px solid var(--p-content-border-color);color:var(--p-text-muted-color);font-size:12px}.pim-foot-count{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-foot-pages{flex:none}.pim-foot-pages .p-button{gap:4px;white-space:nowrap}.pim-selection{display:flex;align-items:center;gap:10px;padding:0 var(--pim-gutter) 12px}.pim-column-group h3{margin:12px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-column-option{display:flex;align-items:center;gap:8px;padding:6px 0}.pim-scope-filters-row{padding:0 var(--pim-gutter) 12px}.pim-scope-filters{padding:16px;margin-bottom:12px}.pim-scope-filters h2{margin:0 0 12px}.pim-filter-clear{justify-self:start}.pim-dialog{width:min(480px,calc(100vw - 32px))}.pim-dialog-actions{display:flex;justify-content:flex-end;gap:8px}.kx-err.inline{margin:0}.pim-editor{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.pim-product-form{border:1px solid var(--p-content-border-color);border-radius:14px;min-width:0}.pim-aspect{padding:14px 20px 18px;border-top:1px solid var(--p-content-border-color)}.pim-aspect:first-child{border-top:0}.pim-aspect-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px}.pim-aspect-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-fields{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px 16px}.pim-f{grid-column:span 6;display:grid;gap:4px;align-content:start;min-width:0;position:relative}.pim-f.pim-w-full{grid-column:1 / -1}.pim-f.pim-w-half{grid-column:span 6}.pim-f.pim-w-third{grid-column:span 4}.pim-f.pim-w-quarter{grid-column:span 3}.pim-f-label{display:flex;align-items:center;gap:8px;min-width:0;min-height:22px;font-size:11.5px;line-height:17px}.pim-f-label label{font-weight:680;color:var(--p-text-muted-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pim-f-label .pim-req{margin-left:2px;color:var(--p-warn-700);font-weight:600;cursor:help}.pim-f-note{margin-left:auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:color-mix(in srgb,var(--p-text-muted-color) 80%,transparent)}.pim-f-note.on{color:var(--p-primary-color)}.pim-f.dirty:before{content:"";position:absolute;left:-10px;top:22px;bottom:0;width:2px;border-radius:2px;background:var(--p-primary-color)}.pim-f .p-inputtext,.pim-f .p-textarea,.pim-f .p-select,.pim-f .p-inputnumber,.pim-f .p-autocomplete{width:100%;min-width:0}.pim-quantity{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:8px}.pim-money{position:relative}.pim-money .p-inputtext{padding-inline-end:52px}.pim-currency{position:absolute;inset-block:0;inset-inline-end:12px;display:grid;place-items:center;font-size:12px;color:var(--p-text-muted-color);pointer-events:none}.pim-read{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:34px;margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.pim-media{display:flex;align-items:center;gap:8px;min-height:34px;margin:0}.pim-media svg{flex:none;width:16px;height:16px}.pim-picker{display:grid;gap:8px}.pim-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.pim-extension-panel{border-top:1px solid var(--p-content-border-color)}.pim-lineage{display:flex;align-items:center;gap:6px;padding:0 var(--pim-gutter) 12px}.pim-card-body{padding:10px 16px}.pim-card-body.pad{padding:14px 16px}.pim-group-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--p-content-border-color)}.pim-group-head h3{margin:0;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--p-text-muted-color)}.pim-group-head svg{width:16px;height:16px;color:var(--p-text-muted-color)}.pim-findings{margin:0;padding-left:16px}.pim-history-row{display:grid;gap:2px;padding:6px 0;border-bottom:1px solid var(--p-content-border-color);min-width:0}.pim-history-row>div{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pim-history-row>.pim-history-by{display:flex;gap:6px}.pim-history-by>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.pim-history-by>time{flex:none}.pim-history-by>time:before{content:"· "}.pim-history-row:last-child{border-bottom:0}.pim-dot{flex:none;width:10px;height:10px;border-radius:999px;background:color-mix(in srgb,var(--p-text-color) 16%,transparent)}.pim-dot[data-status=active]{background:var(--p-success-500)}.pim-dot[data-status=draft]{background:var(--p-warn-500)}.pim-status{min-width:128px}.pim-status-value{display:inline-flex;align-items:center;gap:8px}.pim-sort{display:inline-flex;align-items:center;gap:4px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;font:inherit;cursor:pointer}.pim-sort svg{width:14px;height:14px;opacity:.55}.pim-sort:hover,[aria-sort]>.pim-sort{color:var(--p-text-color)}[aria-sort]>.pim-sort svg{opacity:1}.pim-grid .num>.pim-sort{flex-direction:row-reverse}.pim-dot.ok{background:var(--p-success-500)}.pim-dot.bad{background:var(--p-danger-500)}@media(max-width:767px){.pim-head .kx-head-icon{display:none}.pim-head .kx-head-text{display:block;flex:1 1 0}.pim-head .kx-head-actions{display:contents}.pim-head:after{content:"";flex-basis:100%}.pim-head:after,.pim-head .pim-primary{order:1}.pim-head .kx-head-actions>:not(.pim-primary){order:2}.pim-head .pim-discard:disabled{display:none}.pim-head .kx-head-actions>.search{flex:1 1 0}.pim-toolbar{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:0}.pim-toolbar>*{flex:none}.pim-toolbar .p-select{min-width:124px}}@container pim-host (max-width: 1100px){.pim-editor{grid-template-columns:minmax(0,1fr)}.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:span 6}}@container pim-host (max-width: 720px){.pim-f,.pim-f.pim-w-half,.pim-f.pim-w-third,.pim-f.pim-w-quarter{grid-column:1 / -1}.kx-head-actions .search{flex:1 1 140px;width:auto;min-width:0}.pim-toolbar-end{margin-left:0}.pim-entity-grid{grid-template-columns:minmax(0,1fr)}.pim-foot-label{display:none}.pim-title-line{flex-wrap:wrap;row-gap:4px}.pim-title-line>.kx-title{flex:1 0 100%}.pim-aspect{padding-inline:14px}}`, $n = { props: { type: "object", properties: { route: { type: "string", default: "", description: "Address inside the pages: empty for the catalogs, a catalog id, or <catalog>/p/<product> for a product." } } } }, Vn = {
  wippy: $n
};
class _r extends qa {
  static get wippyConfig() {
    return {
      propsSchema: Vn.wippy.props,
      hostCssKeys: ["themeConfigUrl", "primeVueCssUrl"],
      inlineCss: Sn
    };
  }
  static get vueConfig() {
    return { rootComponent: _n, plugins: [va] };
  }
}
async function Zn() {
  return _r;
}
Fr(import.meta.url, _r);
export {
  Zn as webComponent
};
